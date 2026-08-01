-- Stores service bookings, callback requests, advisor results and newsletter signups
CREATE TABLE IF NOT EXISTS public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  type text NOT NULL DEFAULT 'general',
  name text,
  phone text,
  email text,
  message text,
  vehicle_type text,
  service_type text,
  location text,
  advisor_answer text,
  newsletter_email text,
  status text NOT NULL DEFAULT 'new'
);

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Public can submit enquiries (no login on this site)
CREATE POLICY "insert_enquiries_anon"
  ON public.enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated (admin) can read; public cannot read others' submissions
CREATE POLICY "select_enquiries_authenticated"
  ON public.enquiries FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "update_enquiries_authenticated"
  ON public.enquiries FOR UPDATE
  TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "delete_enquiries_authenticated"
  ON public.enquiries FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON public.enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_status_idx ON public.enquiries (status);
