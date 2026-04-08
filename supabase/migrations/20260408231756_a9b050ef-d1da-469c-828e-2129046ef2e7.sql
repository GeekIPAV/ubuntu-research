
CREATE TABLE public.library (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  authors TEXT[] NOT NULL DEFAULT '{}',
  description_pt TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  year INTEGER NOT NULL DEFAULT 2024,
  category TEXT NOT NULL DEFAULT 'alu_publication' CHECK (category IN ('alu_publication', 'external_study')),
  type TEXT NOT NULL DEFAULT 'book' CHECK (type IN ('book', 'article', 'report', 'thesis', 'chapter', 'manual', 'other')),
  publisher TEXT NOT NULL DEFAULT '',
  isbn TEXT,
  cover_image_url TEXT,
  external_url TEXT,
  language TEXT NOT NULL DEFAULT 'pt',
  tags TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.library ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Library items are publicly readable"
  ON public.library FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert library items"
  ON public.library FOR INSERT
  TO authenticated
  WITH CHECK (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update library items"
  ON public.library FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete library items"
  ON public.library FOR DELETE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_library_updated_at
  BEFORE UPDATE ON public.library
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_library_category ON public.library (category);
CREATE INDEX idx_library_year ON public.library (year);
CREATE INDEX idx_library_type ON public.library (type);
