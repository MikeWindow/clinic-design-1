/*
# Create appointment_requests table

1. New Tables
- `appointment_requests`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `full_name` (text, not null) — patient's full name from the booking form
  - `phone` (text, not null) — contact phone number from the booking form
  - `preferred_date` (date, not null) — requested consultation date
  - `preferred_session` (text, not null) — "morning" or "evening"
  - `enquiry` (text, nullable) — optional message from the patient
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `appointment_requests`.
- Grant INSERT to `anon, authenticated` (public booking form, no sign-in).
- Grant SELECT to `service_role` only (clinic staff can read via admin tools; visitors cannot read submissions).
- Insert-only policy for anon + authenticated; no read, update, or delete policies for public roles.

3. Notes
- Single-tenant site with no sign-in screen, so policies target `anon, authenticated`.
- The form is a request, not a confirmed booking: confirmation is done by the clinic by phone.
*/

CREATE TABLE IF NOT EXISTS appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  preferred_date date NOT NULL,
  preferred_session text NOT NULL,
  enquiry text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE appointment_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON appointment_requests TO anon, authenticated;
GRANT SELECT ON appointment_requests TO service_role;

DROP POLICY IF EXISTS "anon can submit appointment request" ON appointment_requests;

CREATE POLICY "anon can submit appointment request"
ON appointment_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  full_name IS NOT NULL
  AND phone IS NOT NULL
  AND preferred_date IS NOT NULL
  AND preferred_session IN ('morning', 'evening')
);