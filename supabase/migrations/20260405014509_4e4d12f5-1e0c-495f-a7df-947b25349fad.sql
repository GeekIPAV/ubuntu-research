
ALTER TABLE public.courses
ADD COLUMN IF NOT EXISTS price_cents integer NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS stripe_price_id text;
