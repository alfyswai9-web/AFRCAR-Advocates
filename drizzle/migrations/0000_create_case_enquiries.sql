CREATE TABLE public.case_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_slug text NOT NULL,
  case_title text NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  organisation text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.case_enquiries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.case_enquiries TO authenticated;
GRANT ALL ON public.case_enquiries TO service_role;
ALTER TABLE public.case_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a case enquiry" ON public.case_enquiries FOR INSERT TO anon, authenticated
WITH CHECK (status = 'new' AND length(full_name) BETWEEN 1 AND 100 AND length(email) BETWEEN 3 AND 255
 AND length(message) BETWEEN 1 AND 2000 AND length(case_slug) <= 200 AND length(case_title) <= 300
 AND (phone IS NULL OR length(phone) <= 30) AND (organisation IS NULL OR length(organisation) <= 150));
CREATE POLICY "Admins can view case enquiries" ON public.case_enquiries FOR SELECT TO authenticated USING (has_role(auth.uid(),'admin'));
CREATE POLICY "Admins can update case enquiries" ON public.case_enquiries FOR UPDATE TO authenticated USING (has_role(auth.uid(),'admin')) WITH CHECK (has_role(auth.uid(),'admin'));
CREATE POLICY "Admins can delete case enquiries" ON public.case_enquiries FOR DELETE TO authenticated USING (has_role(auth.uid(),'admin'));