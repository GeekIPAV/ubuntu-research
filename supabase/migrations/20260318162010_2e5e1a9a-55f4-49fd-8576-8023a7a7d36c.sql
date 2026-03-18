-- Create articles table
CREATE TABLE public.articles (
  id INTEGER PRIMARY KEY,
  issue INTEGER NOT NULL,
  year INTEGER NOT NULL,
  title_pt TEXT NOT NULL DEFAULT '',
  title_en TEXT NOT NULL DEFAULT '',
  subtitle_pt TEXT NOT NULL DEFAULT '',
  subtitle_en TEXT NOT NULL DEFAULT '',
  authors TEXT[] NOT NULL DEFAULT '{}',
  affiliations TEXT[] NOT NULL DEFAULT '{}',
  language TEXT NOT NULL CHECK (language IN ('pt', 'en')),
  abstract_pt TEXT NOT NULL DEFAULT '',
  abstract_en TEXT NOT NULL DEFAULT '',
  objectives_pt TEXT[] NOT NULL DEFAULT '{}',
  objectives_en TEXT[] NOT NULL DEFAULT '{}',
  methodology_pt TEXT NOT NULL DEFAULT '',
  methodology_en TEXT NOT NULL DEFAULT '',
  methodology_detail_pt TEXT NOT NULL DEFAULT '',
  methodology_detail_en TEXT NOT NULL DEFAULT '',
  sample_type_pt TEXT NOT NULL DEFAULT '',
  sample_type_en TEXT NOT NULL DEFAULT '',
  sample_detail_pt TEXT NOT NULL DEFAULT '',
  sample_detail_en TEXT NOT NULL DEFAULT '',
  instruments_pt TEXT[] NOT NULL DEFAULT '{}',
  instruments_en TEXT[] NOT NULL DEFAULT '{}',
  pages TEXT NOT NULL DEFAULT '',
  key_findings_pt TEXT[] NOT NULL DEFAULT '{}',
  key_findings_en TEXT[] NOT NULL DEFAULT '{}',
  main_results_pt TEXT NOT NULL DEFAULT '',
  main_results_en TEXT NOT NULL DEFAULT '',
  limitations_pt TEXT NOT NULL DEFAULT '',
  limitations_en TEXT NOT NULL DEFAULT '',
  recommendations_pt TEXT NOT NULL DEFAULT '',
  recommendations_en TEXT NOT NULL DEFAULT '',
  conclusion_pt TEXT NOT NULL DEFAULT '',
  conclusion_en TEXT NOT NULL DEFAULT '',
  tags_pt TEXT[] NOT NULL DEFAULT '{}',
  tags_en TEXT[] NOT NULL DEFAULT '{}',
  impact_area_pt TEXT NOT NULL DEFAULT '',
  impact_area_en TEXT NOT NULL DEFAULT '',
  result_type TEXT NOT NULL CHECK (result_type IN ('positive', 'exploratory', 'reflective')),
  "references" TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS (public read)
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Articles are publicly readable"
  ON public.articles FOR SELECT
  USING (true);

-- Timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_articles_updated_at
  BEFORE UPDATE ON public.articles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Issues meta table
CREATE TABLE public.issues_meta (
  issue INTEGER PRIMARY KEY,
  year INTEGER NOT NULL,
  total_articles INTEGER NOT NULL,
  pages INTEGER NOT NULL,
  issn TEXT NOT NULL
);

ALTER TABLE public.issues_meta ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Issues meta is publicly readable"
  ON public.issues_meta FOR SELECT
  USING (true);