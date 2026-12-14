-- Regain Physiotherapy & Rehab — appointment enquiry storage.
-- Run once against the production database: `npm run db:migrate` (uses DATABASE_URL).
-- Idempotent: safe to re-run.
--
-- Access model: this table is only ever read/written server-side by the Next.js API
-- using DATABASE_URL. It must NOT be exposed through any public/anon REST layer
-- (e.g. if using Supabase, keep RLS enabled with no anon policies).

CREATE TABLE IF NOT EXISTS enquiries (
  id              uuid PRIMARY KEY,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  patient_name    text        NOT NULL CHECK (char_length(patient_name) BETWEEN 2 AND 80),
  phone           text        NOT NULL CHECK (phone ~ '^[6-9][0-9]{9}$'),
  preferred_date  date        NOT NULL,
  preferred_time  time        NOT NULL,
  service         text        NOT NULL CHECK (char_length(service) <= 80),
  message         text        NOT NULL DEFAULT '' CHECK (char_length(message) <= 520),
  consent         boolean     NOT NULL CHECK (consent = true),
  status          text        NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'contacted', 'confirmed', 'completed', 'cancelled')),
  staff_note      text        NOT NULL DEFAULT '' CHECK (char_length(staff_note) <= 1000),
  ip_hash         text        NOT NULL,
  source_path     text        NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS enquiries_created_idx ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_status_idx  ON enquiries (status);
CREATE INDEX IF NOT EXISTS enquiries_ip_idx      ON enquiries (ip_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_phone_idx   ON enquiries (phone, created_at DESC);

-- Failed admin logins, for brute-force throttling (hashed IP only).
CREATE TABLE IF NOT EXISTS admin_login_attempts (
  id          bigserial PRIMARY KEY,
  ip_hash     text        NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS admin_login_attempts_idx ON admin_login_attempts (ip_hash, created_at DESC);
