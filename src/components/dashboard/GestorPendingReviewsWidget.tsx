import { WidgetCard } from "./WidgetCard";
import { useI18n } from "@/hooks/use-i18n";
import { ClipboardCheck } from "lucide-react";

export function GestorPendingReviewsWidget() {
  const { tx } = useI18n();
  return (
    <WidgetCard title={tx("Revisões Pendentes", "Pending Reviews")} icon={<ClipboardCheck className="h-4 w-4" />}>
      <p className="text-sm text-muted-foreground">{tx("Sem revisões pendentes neste momento.", "No pending reviews at this time.")}</p>
    </WidgetCard>
  );
}
