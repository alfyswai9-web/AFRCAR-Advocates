CREATE TABLE public.client_matters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL DEFAULT ('AFR-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,6))),
  title text NOT NULL,
  client_name text NOT NULL,
  client_email text NOT NULL,
  practice_area text,
  status text NOT NULL DEFAULT 'received',
  enquiry_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT client_matters_status_check CHECK (status IN ('received','under_review','in_progress','awaiting_client','closed'))
);
CREATE TABLE public.matter_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  matter_id uuid NOT NULL REFERENCES public.client_matters(id) ON DELETE CASCADE,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.matter_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  matter_id uuid NOT NULL REFERENCES public.client_matters(id) ON DELETE CASCADE,
  file_path text NOT NULL,
  file_name text NOT NULL,
  uploaded_by uuid NOT NULL,
  uploaded_by_firm boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.client_matters TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.matter_updates TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.matter_documents TO authenticated;
GRANT ALL ON public.client_matters, public.matter_updates, public.matter_documents TO service_role;

ALTER TABLE public.client_matters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matter_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matter_documents ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_matter_client(_matter_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.client_matters m
    JOIN auth.users u ON u.id = auth.uid()
    WHERE m.id = _matter_id
      AND u.email_confirmed_at IS NOT NULL
      AND lower(m.client_email) = lower(u.email)
  )
$$;
CREATE OR REPLACE FUNCTION public.can_access_matter(_matter_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_role(auth.uid(), 'admin') OR public.is_matter_client(_matter_id)
$$;

CREATE POLICY "Admins manage matters" ON public.client_matters FOR ALL TO authenticated
  USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Clients view their matters" ON public.client_matters FOR SELECT TO authenticated
  USING (public.is_matter_client(id));

CREATE POLICY "Admins manage updates" ON public.matter_updates FOR ALL TO authenticated
  USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Clients view their updates" ON public.matter_updates FOR SELECT TO authenticated
  USING (public.is_matter_client(matter_id));

CREATE POLICY "Admins manage documents" ON public.matter_documents FOR ALL TO authenticated
  USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Clients view their documents" ON public.matter_documents FOR SELECT TO authenticated
  USING (public.is_matter_client(matter_id));
CREATE POLICY "Clients add documents" ON public.matter_documents FOR INSERT TO authenticated
  WITH CHECK (public.is_matter_client(matter_id) AND uploaded_by = auth.uid() AND uploaded_by_firm = false
    AND length(file_name) <= 255 AND file_path LIKE matter_id::text || '/%');

CREATE TRIGGER client_matters_updated_at BEFORE UPDATE ON public.client_matters
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE POLICY "Matter docs read" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'matter-documents' AND public.can_access_matter(((storage.foldername(name))[1])::uuid));
CREATE POLICY "Matter docs upload" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'matter-documents' AND public.can_access_matter(((storage.foldername(name))[1])::uuid));
CREATE POLICY "Matter docs admin delete" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'matter-documents' AND public.has_role(auth.uid(),'admin'));