-- Allow public updates and inserts for admin (no auth for now)
CREATE POLICY "Articles are publicly updatable" ON public.articles FOR UPDATE USING (true);
CREATE POLICY "Articles are publicly insertable" ON public.articles FOR INSERT WITH CHECK (true);
CREATE POLICY "Articles are publicly deletable" ON public.articles FOR DELETE USING (true);
CREATE POLICY "Issues meta is publicly updatable" ON public.issues_meta FOR UPDATE USING (true);
CREATE POLICY "Issues meta is publicly insertable" ON public.issues_meta FOR INSERT WITH CHECK (true);