import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Database, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminHome() {
  const { data: articleCount } = useQuery({
    queryKey: ["admin-article-count"],
    queryFn: async () => {
      const { count, error } = await supabase.from("articles").select("*", { count: "exact", head: true });
      if (error) throw error;
      return count || 0;
    },
  });

  const { data: issueCount } = useQuery({
    queryKey: ["admin-issue-count"],
    queryFn: async () => {
      const { count, error } = await supabase.from("issues_meta").select("*", { count: "exact", head: true });
      if (error) throw error;
      return count || 0;
    },
  });

  const tables = [
    { name: "articles", label: "Articles", count: articleCount, icon: FileText, url: "/admin/articles" },
    { name: "issues_meta", label: "Issues Meta", count: issueCount, icon: Database, url: "/admin/issues" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="font-display text-2xl font-medium text-foreground">Base de Dados</h2>
        <p className="text-sm text-muted-foreground">Seleciona uma tabela para ver e editar os registos.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
        {tables.map((t) => (
          <Link
            key={t.name}
            to={t.url}
            className="flex items-center gap-4 p-5 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
          >
            <t.icon className="w-8 h-8 text-primary" />
            <div>
              <p className="font-medium text-foreground">{t.label}</p>
              <p className="text-sm text-muted-foreground">{t.count ?? "…"} registos</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
