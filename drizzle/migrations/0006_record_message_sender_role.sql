ALTER TABLE public.matter_messages ADD COLUMN sender_is_firm boolean NOT NULL DEFAULT false;
UPDATE public.matter_messages SET sender_is_firm = public.has_role(sender_id, 'admin');
CREATE FUNCTION public.set_message_sender_role() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ BEGIN NEW.sender_is_firm := public.has_role(NEW.sender_id, 'admin'); RETURN NEW; END; $$;
REVOKE EXECUTE ON FUNCTION public.set_message_sender_role() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.set_message_sender_role() TO service_role;
CREATE TRIGGER set_message_sender_role BEFORE INSERT ON public.matter_messages FOR EACH ROW EXECUTE FUNCTION public.set_message_sender_role();