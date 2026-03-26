CREATE TABLE public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_pt text NOT NULL DEFAULT '',
  title_en text NOT NULL DEFAULT '',
  description_pt text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  region text NOT NULL DEFAULT 'global',
  event_date date NOT NULL,
  end_date date,
  status text NOT NULL DEFAULT 'upcoming',
  external_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Events are publicly readable" ON public.events FOR SELECT TO public USING (true);
CREATE POLICY "Events are publicly insertable" ON public.events FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Events are publicly updatable" ON public.events FOR UPDATE TO public USING (true);
CREATE POLICY "Events are publicly deletable" ON public.events FOR DELETE TO public USING (true);

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON public.events FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();