import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/hooks/use-i18n";
import { useAuth } from "@/hooks/use-auth";
import { useComponentAccess } from "@/hooks/use-component-access";
import { PageHead } from "@/components/PageHead";
import { AccessControl } from "@/components/AccessControl";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { UserCircle } from "lucide-react";

import { AdminGlobalStatsWidget } from "@/components/dashboard/AdminGlobalStatsWidget";
import { AdminSystemAlertsWidget } from "@/components/dashboard/AdminSystemAlertsWidget";
import { GestorTeamOverviewWidget } from "@/components/dashboard/GestorTeamOverviewWidget";
import { GestorPendingReviewsWidget } from "@/components/dashboard/GestorPendingReviewsWidget";
import { FormadorMyClassesWidget } from "@/components/dashboard/FormadorMyClassesWidget";
import { FormadorPendingEvaluationsWidget } from "@/components/dashboard/FormadorPendingEvaluationsWidget";
import { ParticipanteEnrollmentWidget } from "@/components/dashboard/ParticipanteEnrollmentWidget";
import { ParticipanteCertificatesWidget } from "@/components/dashboard/ParticipanteCertificatesWidget";
import { UpcomingEventsWidget } from "@/components/dashboard/UpcomingEventsWidget";

const WIDGETS = [
  { key: "dashboard.admin_global_stats", Component: AdminGlobalStatsWidget },
  { key: "dashboard.admin_system_alerts", Component: AdminSystemAlertsWidget },
  { key: "dashboard.gestor_team_overview", Component: GestorTeamOverviewWidget },
  { key: "dashboard.gestor_pending_reviews", Component: GestorPendingReviewsWidget },
  { key: "dashboard.formador_my_classes", Component: FormadorMyClassesWidget },
  { key: "dashboard.formador_pending_evaluations", Component: FormadorPendingEvaluationsWidget },
  { key: "dashboard.participante_enrollment_status", Component: ParticipanteEnrollmentWidget },
  { key: "dashboard.participante_my_certificates", Component: ParticipanteCertificatesWidget },
  { key: "dashboard.upcoming_events", Component: UpcomingEventsWidget },
];

export default function DashboardPage() {
  const { tx } = useI18n();
  const { role, session } = useAuth();
  const { isVisible, isLoading } = useComponentAccess();
  const [name, setName] = useState<string>("");

  useEffect(() => {
    if (!session?.user) return;
    supabase.from("profiles").select("full_name").eq("id", session.user.id).single()
      .then(({ data }) => setName(data?.full_name ?? ""));
  }, [session?.user]);

  const visibleWidgets = WIDGETS.filter(w => isVisible(w.key));

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <PageHead title={tx("Painel", "Dashboard")} />

      <header className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">
          {tx("Olá", "Hello")}{name ? `, ${name.split(" ")[0]}` : ""}
        </h1>
        {role && (
          <p className="text-sm text-muted-foreground capitalize mt-1">{role}</p>
        )}
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
      ) : visibleWidgets.length === 0 ? (
        <div className="text-center py-16 border border-border rounded-xl bg-card">
          <UserCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-display text-lg font-semibold text-foreground mb-2">
            {tx("Bem-vindo ao seu portal", "Welcome to your portal")}
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            {tx("Ainda não tem componentes ativos no seu painel.", "You don't have any active widgets yet.")}
          </p>
          <Button asChild variant="outline" size="sm">
            <Link to="/perfil">{tx("Ir para o Perfil", "Go to Profile")}</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WIDGETS.map(({ key, Component }) => (
            <AccessControl key={key} componentKey={key}>
              <Component />
            </AccessControl>
          ))}
        </div>
      )}
    </div>
  );
}
