CREATE UNIQUE INDEX client_matters_enquiry_unique ON public.client_matters (enquiry_id) WHERE enquiry_id IS NOT NULL;

CREATE OR REPLACE FUNCTION public.create_enquiry_matter()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.client_matters (title, client_name, client_email, enquiry_id, status, created_at, updated_at)
  VALUES (NEW.case_title, NEW.full_name, lower(trim(NEW.email)), NEW.id, 'received', NEW.created_at, NEW.created_at)
  ON CONFLICT (enquiry_id) WHERE enquiry_id IS NOT NULL DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.create_enquiry_matter() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER case_enquiry_create_matter AFTER INSERT ON public.case_enquiries
FOR EACH ROW EXECUTE FUNCTION public.create_enquiry_matter();

CREATE OR REPLACE FUNCTION public.record_matter_timeline()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE label text;
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.matter_updates (matter_id, message, created_at)
    VALUES (NEW.id, 'Enquiry received. Your matter is awaiting review by our advocates.', NEW.created_at);
  ELSIF NEW.status IS DISTINCT FROM OLD.status THEN
    label := CASE NEW.status WHEN 'received' THEN 'Enquiry received' WHEN 'under_review' THEN 'Under review' WHEN 'in_progress' THEN 'In progress' WHEN 'awaiting_client' THEN 'Waiting for your input' WHEN 'closed' THEN 'Closed' ELSE NEW.status END;
    INSERT INTO public.matter_updates (matter_id, message) VALUES (NEW.id, 'Status changed to: ' || label);
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.record_matter_timeline() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER matter_record_timeline AFTER INSERT OR UPDATE OF status ON public.client_matters
FOR EACH ROW EXECUTE FUNCTION public.record_matter_timeline();

GRANT INSERT ON public.case_enquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.case_enquiries TO authenticated;
GRANT ALL ON public.case_enquiries TO service_role;