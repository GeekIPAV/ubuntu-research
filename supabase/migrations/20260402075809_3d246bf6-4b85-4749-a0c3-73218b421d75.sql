
ALTER TABLE public.profiles
  ADD COLUMN organization text NOT NULL DEFAULT '',
  ADD COLUMN birth_date date,
  ADD COLUMN country text NOT NULL DEFAULT '',
  ADD COLUMN city text NOT NULL DEFAULT '';
