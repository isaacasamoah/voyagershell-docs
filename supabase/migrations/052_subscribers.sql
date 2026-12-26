-- =============================================================================
-- Migration 052: subscribers
-- =============================================================================
-- Emails collected by the Sign up form on voyagershell.ai, for VoyagerShell
-- updates. POST /api/subscribe is the only writer, through the service role
-- key, which bypasses row level security.
--
-- Row level security is on and there are no policies, so the anon and
-- authenticated roles can neither read nor write a row. The email is stored
-- lowercase, so the unique constraint makes one address one row.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.subscribers (
  email      text PRIMARY KEY
             CHECK (email = lower(email) AND char_length(email) <= 254),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;
