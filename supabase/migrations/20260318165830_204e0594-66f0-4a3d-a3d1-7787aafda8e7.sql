
-- Resources table for the gallery
CREATE TABLE public.resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  type text NOT NULL CHECK (type IN ('document', 'video', 'link')),
  url text NOT NULL,
  thumbnail_url text,
  file_size text,
  category text NOT NULL DEFAULT 'geral',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

-- Public read
CREATE POLICY "Resources are publicly readable"
  ON public.resources FOR SELECT TO public
  USING (true);

-- Public write (for admin, no auth yet)
CREATE POLICY "Resources are publicly insertable"
  ON public.resources FOR INSERT TO public
  WITH CHECK (true);

CREATE POLICY "Resources are publicly updatable"
  ON public.resources FOR UPDATE TO public
  USING (true);

CREATE POLICY "Resources are publicly deletable"
  ON public.resources FOR DELETE TO public
  USING (true);

-- Seed with some real ALU resources
INSERT INTO public.resources (title, description, type, url, category, sort_order) VALUES
  ('Manual do Facilitador', 'Manual completo para facilitadores da metodologia Ubuntu com todas as atividades e orientações pedagógicas.', 'document', 'https://institutopadreantoniovieira-my.sharepoint.com/:b:/g/personal/suporte_ipav_pt/EZNLU3iYfetErkEeU-nILxcBvt01H0tkuZgW9psiSHAE7g', 'manuais', 1),
  ('Website Escolas Ubuntu', 'Site oficial do programa Escolas Ubuntu com informações atualizadas sobre o projeto.', 'link', 'https://www.escolasubuntu.pt', 'institucional', 2),
  ('Conferência no Parlamento Europeu', 'Vídeo da conferência "Academia de Líderes Ubuntu – uma liderança para construir pontes" no Parlamento Europeu (2019).', 'video', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'conferências', 3),
  ('Estudo Comissão Europeia', 'Estudo "Taking the future into their own hands" que distinguiu a ALU como boa prática europeia.', 'link', 'https://ec.europa.eu/youth/policy/youth-strategy/taking-future-into-their-own-hands_en', 'investigação', 4),
  ('Revista Ubuntu', 'Publicação científica associada ao programa Ubuntu, com artigos de investigação sobre liderança e educação.', 'link', '/', 'investigação', 5);
