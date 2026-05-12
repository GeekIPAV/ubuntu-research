import { WidgetCard } from "./WidgetCard";
import { useI18n } from "@/hooks/use-i18n";
import { ClipboardList } from "lucide-react";

export function FormadorPendingEvaluationsWidget() {
  const { tx } = useI18n();
  return (
    <WidgetCard title={tx("Avaliações Pendentes", "Pending Evaluations")} icon={<ClipboardList className="h-4 w-4" />}>
      <p className="text-sm text-muted-foreground">{tx("Sem avaliações pendentes.", "No pending evaluations.")}</p>
    </WidgetCard>
  );
}
