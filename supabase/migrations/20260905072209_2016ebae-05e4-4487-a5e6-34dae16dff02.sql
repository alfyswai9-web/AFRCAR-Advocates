-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- shared updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Testimonials
CREATE TABLE public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  role text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  category text NOT NULL,
  quote text NOT NULL,
  stars integer NOT NULL DEFAULT 5,
  full_story text[] NOT NULL DEFAULT '{}',
  author_about text NOT NULL DEFAULT '',
  author_organisation text NOT NULL DEFAULT '',
  author_industry text NOT NULL DEFAULT '',
  matter_service text NOT NULL DEFAULT '',
  matter_year text NOT NULL DEFAULT '',
  matter_outcome text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.testimonials TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;
GRANT ALL ON public.testimonials TO service_role;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view approved testimonials"
  ON public.testimonials FOR SELECT TO anon, authenticated
  USING (status = 'approved');

CREATE POLICY "Admins can view all testimonials"
  ON public.testimonials FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can submit a testimonial"
  ON public.testimonials FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'pending' AND length(name) BETWEEN 1 AND 100 AND length(quote) BETWEEN 1 AND 2000);

CREATE POLICY "Admins can update testimonials"
  ON public.testimonials FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete testimonials"
  ON public.testimonials FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Practice areas
CREATE TABLE public.practice_areas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  tagline text NOT NULL DEFAULT '',
  overview text NOT NULL DEFAULT '',
  key_services jsonb NOT NULL DEFAULT '[]'::jsonb,
  experience text[] NOT NULL DEFAULT '{}',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.practice_areas TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.practice_areas TO authenticated;
GRANT ALL ON public.practice_areas TO service_role;
ALTER TABLE public.practice_areas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view practice areas"
  ON public.practice_areas FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert practice areas"
  ON public.practice_areas FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update practice areas"
  ON public.practice_areas FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete practice areas"
  ON public.practice_areas FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_practice_areas_updated_at
  BEFORE UPDATE ON public.practice_areas
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Appointment requests: admin access
GRANT SELECT, UPDATE, DELETE ON public.appointment_requests TO authenticated;

CREATE POLICY "Admins can view appointment requests"
  ON public.appointment_requests FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update appointment requests"
  ON public.appointment_requests FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete appointment requests"
  ON public.appointment_requests FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));