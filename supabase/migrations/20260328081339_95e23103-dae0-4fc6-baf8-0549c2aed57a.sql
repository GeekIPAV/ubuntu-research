ALTER TABLE public.events 
  ADD COLUMN IF NOT EXISTS registration_url text,
  ADD COLUMN IF NOT EXISTS speakers jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS partners jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS agenda_items jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS cover_image_url text;