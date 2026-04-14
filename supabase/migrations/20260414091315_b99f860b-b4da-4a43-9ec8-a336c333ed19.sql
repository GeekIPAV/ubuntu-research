
INSERT INTO storage.buckets (id, name, public)
VALUES ('library-covers', 'library-covers', true);

CREATE POLICY "Library covers are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'library-covers');

CREATE POLICY "Admins can upload library covers"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'library-covers' AND public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins can update library covers"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'library-covers' AND public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins can delete library covers"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'library-covers' AND public.has_role(auth.uid(), 'admin'::public.app_role));
