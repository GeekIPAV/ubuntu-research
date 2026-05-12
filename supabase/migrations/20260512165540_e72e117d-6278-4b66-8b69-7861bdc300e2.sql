
-- Add required passport fields to profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS nif text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS phone text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS address text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS postal_code text NOT NULL DEFAULT '';

-- Notion mirror: programs (read-only from app perspective)
CREATE TABLE IF NOT EXISTS public.notion_programs (
  id text PRIMARY KEY,
  title_pt text NOT NULL DEFAULT '',
  title_en text NOT NULL DEFAULT '',
  description_pt text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  cover_url text,
  start_date date,
  end_date date,
  location text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'open',
  synced_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.notion_programs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Notion programs are readable by authenticated"
  ON public.notion_programs FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins manage notion programs"
  ON public.notion_programs FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Notion mirror: entities
CREATE TABLE IF NOT EXISTS public.notion_entities (
  id text PRIMARY KEY,
  name text NOT NULL DEFAULT '',
  type text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT '',
  logo_url text,
  synced_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.notion_entities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Notion entities are readable by authenticated"
  ON public.notion_entities FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins manage notion entities"
  ON public.notion_entities FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Enrollments
CREATE TABLE IF NOT EXISTS public.enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  notion_program_id text NOT NULL,
  notion_entity_id text,
  status text NOT NULL DEFAULT 'inscrito',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, notion_program_id)
);
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own enrollments"
  ON public.enrollments FOR SELECT TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Users create own enrollments"
  ON public.enrollments FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own enrollments"
  ON public.enrollments FOR DELETE TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Admins manage all enrollments"
  ON public.enrollments FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER enrollments_set_updated_at
  BEFORE UPDATE ON public.enrollments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER notion_programs_set_updated_at
  BEFORE UPDATE ON public.notion_programs
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER notion_entities_set_updated_at
  BEFORE UPDATE ON public.notion_entities
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_enrollments_user ON public.enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_program ON public.enrollments(notion_program_id);
