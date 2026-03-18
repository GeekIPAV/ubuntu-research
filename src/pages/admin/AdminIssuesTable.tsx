import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Save } from "lucide-react";
import { toast } from "sonner";
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from "@/components/ui/table";

type IssueMeta = {
  issue: number;
  year: number;
  total_articles: number;
  pages: number;
  issn: string;
};

function IssueRow({ row }: { row: IssueMeta }) {
  const [form, setForm] = useState({ ...row });
  const [dirty, setDirty] = useState(false);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: IssueMeta) => {
      const { error } = await supabase
        .from("issues_meta")
        .update({
          year: data.year,
          total_articles: data.total_articles,
          pages: data.pages,
          issn: data.issn,
        })
        .eq("issue", row.issue);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-issues"] });
      toast.success(`Edição ${form.issue} guardada!`);
      setDirty(false);
    },
    onError: (e) => toast.error("Erro: " + e.message),
  });

  const update = (key: keyof IssueMeta, val: string) => {
    const numFields = ["year", "total_articles", "pages", "issue"];
    const parsed = numFields.includes(key) ? Number(val) : val;
    setForm((f) => ({ ...f, [key]: parsed }));
    setDirty(true);
  };

  return (
    <TableRow>
      <TableCell className="font-mono text-sm">{row.issue}</TableCell>
      <TableCell>
        <input className="w-20 px-2 py-1 text-sm bg-background border border-border rounded" value={form.year} onChange={(e) => update("year", e.target.value)} />
      </TableCell>
      <TableCell>
        <input className="w-16 px-2 py-1 text-sm bg-background border border-border rounded" value={form.total_articles} onChange={(e) => update("total_articles", e.target.value)} />
      </TableCell>
      <TableCell>
        <input className="w-16 px-2 py-1 text-sm bg-background border border-border rounded" value={form.pages} onChange={(e) => update("pages", e.target.value)} />
      </TableCell>
      <TableCell>
        <input className="w-32 px-2 py-1 text-sm bg-background border border-border rounded" value={form.issn} onChange={(e) => update("issn", e.target.value)} />
      </TableCell>
      <TableCell>
        {dirty && (
          <button
            onClick={() => mutation.mutate(form)}
            disabled={mutation.isPending}
            className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded text-xs font-medium hover:bg-primary/90 disabled:opacity-50"
          >
            <Save className="w-3 h-3" />
            {mutation.isPending ? "..." : "Guardar"}
          </button>
        )}
      </TableCell>
    </TableRow>
  );
}

export default function AdminIssuesTable() {
  const { data: issues, isLoading } = useQuery({
    queryKey: ["admin-issues"],
    queryFn: async () => {
      const { data, error } = await supabase.from("issues_meta").select("*").order("issue");
      if (error) throw error;
      return data as IssueMeta[];
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="font-display text-2xl font-medium text-foreground">Issues Meta</h2>
        <p className="text-sm text-muted-foreground">{issues?.length || 0} registos na tabela</p>
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-20">Edição</TableHead>
              <TableHead className="w-24">Ano</TableHead>
              <TableHead className="w-24">Total Artigos</TableHead>
              <TableHead className="w-24">Páginas</TableHead>
              <TableHead>ISSN</TableHead>
              <TableHead className="w-24"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">A carregar...</TableCell></TableRow>
            ) : issues?.map((row) => (
              <IssueRow key={row.issue} row={row} />
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
