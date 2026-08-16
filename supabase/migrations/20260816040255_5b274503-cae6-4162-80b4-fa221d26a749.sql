CREATE TABLE public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  sector text not null,
  preferred_date date not null,
  preferred_time text not null,
  message text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
GRANT INSERT ON public.appointment_requests TO anon, authenticated;
GRANT ALL ON public.appointment_requests TO service_role;
ALTER TABLE public.appointment_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an appointment request"
ON public.appointment_requests FOR INSERT TO anon, authenticated
WITH CHECK (
  length(full_name) between 1 and 100
  AND length(email) between 3 and 255
  AND length(message) between 1 and 1000
);