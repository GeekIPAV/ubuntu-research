
CREATE TABLE public.route_permissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role app_role NOT NULL,
  route_path text NOT NULL,
  route_label_pt text NOT NULL DEFAULT '',
  route_label_en text NOT NULL DEFAULT '',
  route_group text NOT NULL DEFAULT 'geral',
  icon text NOT NULL DEFAULT 'Circle',
  is_granted boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (role, route_path)
);

ALTER TABLE public.route_permissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read route permissions"
  ON public.route_permissions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert route permissions"
  ON public.route_permissions FOR INSERT
  TO authenticated
  WITH CHECK (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update route permissions"
  ON public.route_permissions FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete route permissions"
  ON public.route_permissions FOR DELETE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_route_permissions_updated_at
  BEFORE UPDATE ON public.route_permissions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed routes for every role
DO $$
DECLARE
  r app_role;
  routes jsonb := '[
    {"path":"/dashboard","pt":"Dashboard","en":"Dashboard","group":"portal","icon":"LayoutDashboard","sort":10},
    {"path":"/perfil","pt":"Perfil","en":"Profile","group":"portal","icon":"User","sort":20},
    {"path":"/elearning","pt":"E-Learning","en":"E-Learning","group":"conhecimento","icon":"GraduationCap","sort":30},
    {"path":"/biblioteca","pt":"Biblioteca","en":"Library","group":"conhecimento","icon":"Library","sort":40},
    {"path":"/admin","pt":"Backoffice","en":"Backoffice","group":"admin","icon":"Shield","sort":90}
  ]';
  item jsonb;
  granted boolean;
BEGIN
  FOR r IN SELECT unnest(enum_range(NULL::app_role)) LOOP
    FOR item IN SELECT * FROM jsonb_array_elements(routes) LOOP
      granted := CASE
        WHEN item->>'path' = '/admin' THEN r IN ('admin','gestor')
        WHEN item->>'path' IN ('/dashboard','/perfil') THEN true
        WHEN item->>'path' = '/elearning' THEN r IN ('admin','gestor','formador','participante')
        WHEN item->>'path' = '/biblioteca' THEN true
        ELSE false
      END;
      INSERT INTO public.route_permissions
        (role, route_path, route_label_pt, route_label_en, route_group, icon, is_granted, sort_order)
      VALUES
        (r, item->>'path', item->>'pt', item->>'en', item->>'group', item->>'icon', granted, (item->>'sort')::int);
    END LOOP;
  END LOOP;
END $$;
