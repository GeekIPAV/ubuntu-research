
-- Update role for santos.pedroaa@gmail.com to admin
UPDATE public.user_roles
SET role = 'admin'
WHERE user_id = (
  SELECT id FROM auth.users WHERE email = 'santos.pedroaa@gmail.com' LIMIT 1
);

-- If no role row exists, insert one
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'
FROM auth.users
WHERE email = 'santos.pedroaa@gmail.com'
AND NOT EXISTS (
  SELECT 1 FROM public.user_roles WHERE user_id = (SELECT id FROM auth.users WHERE email = 'santos.pedroaa@gmail.com')
);
