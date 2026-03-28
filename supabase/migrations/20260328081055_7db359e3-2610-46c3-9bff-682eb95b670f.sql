ALTER TABLE public.course_modules ADD COLUMN IF NOT EXISTS video_url text;

CREATE TABLE IF NOT EXISTS public.module_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id uuid NOT NULL REFERENCES public.course_modules(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  file_url text NOT NULL DEFAULT '',
  file_type text NOT NULL DEFAULT 'pdf',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.module_resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Module resources are publicly readable" ON public.module_resources FOR SELECT TO public USING (true);
CREATE POLICY "Module resources are publicly insertable" ON public.module_resources FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Module resources are publicly updatable" ON public.module_resources FOR UPDATE TO public USING (true);
CREATE POLICY "Module resources are publicly deletable" ON public.module_resources FOR DELETE TO public USING (true);

INSERT INTO storage.buckets (id, name, public) VALUES ('course-resources', 'course-resources', true) ON CONFLICT DO NOTHING;

CREATE POLICY "Public read access for course resources" ON storage.objects FOR SELECT TO public USING (bucket_id = 'course-resources');
CREATE POLICY "Public insert access for course resources" ON storage.objects FOR INSERT TO public WITH CHECK (bucket_id = 'course-resources');
CREATE POLICY "Public delete access for course resources" ON storage.objects FOR DELETE TO public USING (bucket_id = 'course-resources');