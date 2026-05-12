import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { WidgetCard } from "./WidgetCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/hooks/use-i18n";
import { GraduationCap, ArrowRight } from "lucide-react";

export function FormadorMyClassesWidget() {
  const { tx, lang } = useI18n();
  const { data, isLoading } = useQuery({
    queryKey: ["formador-my-classes"],
    queryFn: async () => {
      const { data } = await supabase
        .from("courses")
        .select("id, title_pt, title_en")
        .eq("published", true)
        .limit(5);
      return data ?? [];
    },
  });

  return (
    <WidgetCard title={tx("Minhas Turmas", "My Classes")} icon={<GraduationCap className="h-4 w-4" />}>
      {isLoading ? <Skeleton className="h-20" /> : !data?.length ? (
        <p className="text-sm text-muted-foreground">{tx("Sem turmas atribuídas.", "No classes assigned.")}</p>
      ) : (
        <ul className="space-y-2">
          {data.map((c) => (
            <li key={c.id}>
              <Link to={`/elearning/${c.id}`} className="flex items-center justify-between text-sm text-foreground hover:text-primary">
                <span className="truncate">{lang === "pt" ? c.title_pt : c.title_en}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </WidgetCard>
  );
}
