CREATE TABLE public.dashboard_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role app_role NOT NULL,
  widget_id text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (role, widget_id)
);

ALTER TABLE public.dashboard_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated can read dashboard templates"
  ON public.dashboard_templates FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can insert dashboard templates"
  ON public.dashboard_templates FOR INSERT TO authenticated
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update dashboard templates"
  ON public.dashboard_templates FOR UPDATE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete dashboard templates"
  ON public.dashboard_templates FOR DELETE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_dashboard_templates_updated_at
  BEFORE UPDATE ON public.dashboard_templates
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.user_widget_positions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  widget_id text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, widget_id)
);

ALTER TABLE public.user_widget_positions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own widget positions"
  ON public.user_widget_positions FOR SELECT TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own widget positions"
  ON public.user_widget_positions FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own widget positions"
  ON public.user_widget_positions FOR UPDATE TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own widget positions"
  ON public.user_widget_positions FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

CREATE TRIGGER update_user_widget_positions_updated_at
  BEFORE UPDATE ON public.user_widget_positions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed templates from current visible component_permissions in dashboard group
INSERT INTO public.dashboard_templates (role, widget_id, position)
SELECT cp.role, cp.component_key,
       (row_number() OVER (PARTITION BY cp.role ORDER BY cp.component_key) - 1) * 10
FROM public.component_permissions cp
WHERE cp.component_group = 'dashboard' AND cp.is_visible = true
ON CONFLICT (role, widget_id) DO NOTHING;