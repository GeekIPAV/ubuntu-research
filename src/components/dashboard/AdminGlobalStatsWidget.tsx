import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { WidgetCard } from "./WidgetCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/hooks/use-i18n";
import { BarChart3, BookOpen, FileText, Library } from "lucide-react";

export function AdminGlobalStatsWidget() {
  const { tx } = useI18n();
  const { data, isLoading } = useQuery({
    queryKey: ["admin-global-stats"],
    queryFn: async () => {
      const [users, courses, articles, library] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("courses").select("id", { count: "exact", head: true }),
        supabase.from("articles").select("id", { count: "exact", head: true }),
        supabase.from("library").select("id", { count: "exact", head: true }),
      ]);
      return {
        users: users.count ?? 0,
        courses: courses.count ?? 0,
        articles: articles.count ?? 0,
        library: library.count ?? 0,
      };
    },
  });

  return (
    <WidgetCard title={tx("Estatísticas Globais", "Global Statistics")} icon={<BarChart3 className="h-4 w-4" />}>
      {isLoading ? (
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-16" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <Stat icon={<BookOpen className="h-4 w-4" />} label={tx("Utilizadores", "Users")} value={data?.users ?? 0} />
          <Stat icon={<FileText className="h-4 w-4" />} label={tx("Cursos", "Courses")} value={data?.courses ?? 0} />
          <Stat icon={<FileText className="h-4 w-4" />} label={tx("Artigos", "Articles")} value={data?.articles ?? 0} />
          <Stat icon={<Library className="h-4 w-4" />} label={tx("Biblioteca", "Library")} value={data?.library ?? 0} />
        </div>
      )}
    </WidgetCard>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="rounded-lg bg-muted/40 p-3">
      <div className="flex items-center gap-1.5 text-muted-foreground mb-1">{icon}<span className="text-xs">{label}</span></div>
      <p className="font-display text-xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
