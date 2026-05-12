import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { WidgetCard } from "./WidgetCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/hooks/use-i18n";
import { Users } from "lucide-react";

export function GestorTeamOverviewWidget() {
  const { tx } = useI18n();
  const { data, isLoading } = useQuery({
    queryKey: ["gestor-team-overview"],
    queryFn: async () => {
      const [enrollments, courses] = await Promise.all([
        supabase.from("course_enrollments").select("id", { count: "exact", head: true }),
        supabase.from("courses").select("id", { count: "exact", head: true }).eq("published", true),
      ]);
      return { enrollments: enrollments.count ?? 0, courses: courses.count ?? 0 };
    },
  });

  return (
    <WidgetCard title={tx("Visão Geral da Equipa", "Team Overview")} icon={<Users className="h-4 w-4" />}>
      {isLoading ? <Skeleton className="h-16" /> : (
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">{tx("Inscrições totais", "Total enrollments")}</span><span className="font-semibold">{data?.enrollments}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">{tx("Cursos publicados", "Published courses")}</span><span className="font-semibold">{data?.courses}</span></div>
        </div>
      )}
    </WidgetCard>
  );
}
