CREATE TABLE public.component_permissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role app_role NOT NULL,
  component_key text NOT NULL,
  component_label_pt text NOT NULL DEFAULT '',
  component_label_en text NOT NULL DEFAULT '',
  component_group text NOT NULL DEFAULT 'geral',
  is_visible boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (role, component_key)
);

ALTER TABLE public.component_permissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated can read component permissions"
  ON public.component_permissions FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins can insert component permissions"
  ON public.component_permissions FOR INSERT TO authenticated
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update component permissions"
  ON public.component_permissions FOR UPDATE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete component permissions"
  ON public.component_permissions FOR DELETE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_component_permissions_updated_at
  BEFORE UPDATE ON public.component_permissions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed dashboard widgets
WITH widgets(component_key, label_pt, label_en, grp, visible_for) AS (
  VALUES
    ('dashboard.admin_global_stats', 'Estatísticas Globais', 'Global Statistics', 'dashboard', ARRAY['admin']),
    ('dashboard.admin_system_alerts', 'Alertas de Sistema', 'System Alerts', 'dashboard', ARRAY['admin']),
    ('dashboard.gestor_team_overview', 'Visão Geral da Equipa', 'Team Overview', 'dashboard', ARRAY['gestor','admin']),
    ('dashboard.gestor_pending_reviews', 'Revisões Pendentes', 'Pending Reviews', 'dashboard', ARRAY['gestor','admin']),
    ('dashboard.formador_my_classes', 'Minhas Turmas', 'My Classes', 'dashboard', ARRAY['formador','admin']),
    ('dashboard.formador_pending_evaluations', 'Avaliações Pendentes', 'Pending Evaluations', 'dashboard', ARRAY['formador','admin']),
    ('dashboard.participante_enrollment_status', 'Estado da Minha Inscrição', 'My Enrollment Status', 'dashboard', ARRAY['participante','admin']),
    ('dashboard.participante_my_certificates', 'Meus Certificados', 'My Certificates', 'dashboard', ARRAY['participante','admin']),
    ('dashboard.upcoming_events', 'Próximos Eventos', 'Upcoming Events', 'dashboard', ARRAY['participante','formador','gestor','admin'])
)
INSERT INTO public.component_permissions (role, component_key, component_label_pt, component_label_en, component_group, is_visible)
SELECT r::app_role, w.component_key, w.label_pt, w.label_en, w.grp,
       (r = ANY(w.visible_for))
FROM widgets w
CROSS JOIN unnest(ARRAY['admin','gestor','formador','participante']) AS r;