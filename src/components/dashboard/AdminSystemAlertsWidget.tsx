import { WidgetCard } from "./WidgetCard";
import { useI18n } from "@/hooks/use-i18n";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function AdminSystemAlertsWidget() {
  const { tx } = useI18n();
  return (
    <WidgetCard title={tx("Alertas de Sistema", "System Alerts")} icon={<AlertTriangle className="h-4 w-4" />}>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <CheckCircle2 className="h-4 w-4 text-green-600" />
        {tx("Sem alertas críticos.", "No critical alerts.")}
      </div>
    </WidgetCard>
  );
}
