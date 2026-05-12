import { ComponentType } from "react";
import { AdminGlobalStatsWidget } from "./AdminGlobalStatsWidget";
import { AdminSystemAlertsWidget } from "./AdminSystemAlertsWidget";
import { GestorTeamOverviewWidget } from "./GestorTeamOverviewWidget";
import { GestorPendingReviewsWidget } from "./GestorPendingReviewsWidget";
import { FormadorMyClassesWidget } from "./FormadorMyClassesWidget";
import { FormadorPendingEvaluationsWidget } from "./FormadorPendingEvaluationsWidget";
import { ParticipanteEnrollmentWidget } from "./ParticipanteEnrollmentWidget";
import { ParticipanteCertificatesWidget } from "./ParticipanteCertificatesWidget";
import { UpcomingEventsWidget } from "./UpcomingEventsWidget";

export interface WidgetMeta {
  id: string;
  label_pt: string;
  label_en: string;
  Component: ComponentType;
}

export const WIDGET_REGISTRY: WidgetMeta[] = [
  { id: "dashboard.admin_global_stats", label_pt: "Estatísticas Globais", label_en: "Global Statistics", Component: AdminGlobalStatsWidget },
  { id: "dashboard.admin_system_alerts", label_pt: "Alertas de Sistema", label_en: "System Alerts", Component: AdminSystemAlertsWidget },
  { id: "dashboard.gestor_team_overview", label_pt: "Visão Geral da Equipa", label_en: "Team Overview", Component: GestorTeamOverviewWidget },
  { id: "dashboard.gestor_pending_reviews", label_pt: "Revisões Pendentes", label_en: "Pending Reviews", Component: GestorPendingReviewsWidget },
  { id: "dashboard.formador_my_classes", label_pt: "Minhas Turmas", label_en: "My Classes", Component: FormadorMyClassesWidget },
  { id: "dashboard.formador_pending_evaluations", label_pt: "Avaliações Pendentes", label_en: "Pending Evaluations", Component: FormadorPendingEvaluationsWidget },
  { id: "dashboard.participante_enrollment_status", label_pt: "Estado da Minha Inscrição", label_en: "My Enrollment Status", Component: ParticipanteEnrollmentWidget },
  { id: "dashboard.participante_my_certificates", label_pt: "Meus Certificados", label_en: "My Certificates", Component: ParticipanteCertificatesWidget },
  { id: "dashboard.upcoming_events", label_pt: "Próximos Eventos", label_en: "Upcoming Events", Component: UpcomingEventsWidget },
];

export const WIDGET_MAP: Record<string, WidgetMeta> = WIDGET_REGISTRY.reduce(
  (acc, w) => ({ ...acc, [w.id]: w }),
  {},
);
