CREATE TABLE public.matter_messages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 matter_id uuid NOT NULL REFERENCES public.client_matters(id) ON DELETE CASCADE,
 sender_id uuid NOT NULL,
 body text NOT NULL CHECK (length(trim(body)) BETWEEN 1 AND 4000),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.matter_messages TO authenticated;
GRANT ALL ON public.matter_messages TO service_role;
ALTER TABLE public.matter_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Matter participants read messages" ON public.matter_messages FOR SELECT TO authenticated USING (public.is_matter_client(matter_id) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Matter participants send as themselves" ON public.matter_messages FOR INSERT TO authenticated WITH CHECK (sender_id = (select auth.uid()) AND (public.is_matter_client(matter_id) OR (select public.has_role((select auth.uid()), 'admin'))));
CREATE INDEX matter_messages_matter_created_idx ON public.matter_messages (matter_id, created_at);
CREATE INDEX matter_messages_sender_idx ON public.matter_messages (sender_id);
CREATE TABLE public.matter_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 matter_id uuid NOT NULL REFERENCES public.client_matters(id) ON DELETE CASCADE,
 title text NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 200),
 kind text NOT NULL DEFAULT 'appointment' CHECK (kind IN ('appointment', 'court_date', 'deadline')),
 starts_at timestamptz NOT NULL,
 location text NOT NULL DEFAULT '' CHECK (length(location) <= 300),
 notes text NOT NULL DEFAULT '' CHECK (length(notes) <= 2000),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.matter_events TO authenticated;
GRANT ALL ON public.matter_events TO service_role;
ALTER TABLE public.matter_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Matter participants read dates" ON public.matter_events FOR SELECT TO authenticated USING (public.is_matter_client(matter_id) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins create dates" ON public.matter_events FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update dates" ON public.matter_events FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete dates" ON public.matter_events FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX matter_events_matter_starts_idx ON public.matter_events (matter_id, starts_at);
CREATE TABLE public.profiles (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 full_name text NOT NULL DEFAULT '' CHECK (length(full_name) <= 100),
 phone text NOT NULL DEFAULT '' CHECK (length(phone) <= 30)
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own contact details" ON public.profiles FOR SELECT TO authenticated USING (id = (select auth.uid()));
CREATE POLICY "Users create own contact details" ON public.profiles FOR INSERT TO authenticated WITH CHECK (id = (select auth.uid()));
CREATE POLICY "Users update own contact details" ON public.profiles FOR UPDATE TO authenticated USING (id = (select auth.uid())) WITH CHECK (id = (select auth.uid()));