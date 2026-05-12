import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { WidgetCard } from "./WidgetCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/hooks/use-i18n";
import { Calendar, ArrowRight } from "lucide-react";

export function UpcomingEventsWidget() {
  const { tx, lang } = useI18n();
  const { data, isLoading } = useQuery({
    queryKey: ["upcoming-events"],
    queryFn: async () => {
      const { data } = await supabase
        .from("events")
        .select("*")
        .gte("event_date", new Date().toISOString().slice(0, 10))
        .order("event_date")
        .limit(5);
      return data ?? [];
    },
  });

  return (
    <WidgetCard title={tx("Próximos Eventos", "Upcoming Events")} icon={<Calendar className="h-4 w-4" />}>
      {isLoading ? <Skeleton className="h-20" /> : !data?.length ? (
        <p className="text-sm text-muted-foreground">{tx("Sem eventos agendados.", "No upcoming events.")}</p>
      ) : (
        <ul className="space-y-2">
          {data.map(ev => (
            <li key={ev.id}>
              <Link to={`/agenda/${ev.id}`} className="flex items-center justify-between text-sm hover:text-primary">
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">{lang === "pt" ? ev.title_pt : ev.title_en}</p>
                  <p className="text-xs text-muted-foreground">{new Date(ev.event_date).toLocaleDateString(lang === "pt" ? "pt-PT" : "en-GB")} · {ev.location}</p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 ml-2" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </WidgetCard>
  );
}
