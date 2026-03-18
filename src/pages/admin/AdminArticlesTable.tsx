import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Save, ChevronDown, ChevronUp, Search } from "lucide-react";
import { toast } from "sonner";
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";

type DbArticle = Record<string, any>;

const FIELD_LABELS: Record<string, string> = {
  title_pt: "Título (PT)", title_en: "Title (EN)",
  subtitle_pt: "Subtítulo (PT)", subtitle_en: "Subtitle (EN)",
  abstract_pt: "Resumo (PT)", abstract_en: "Abstract (EN)",
  methodology_pt: "Metodologia (PT)", methodology_en: "Methodology (EN)",
  methodology_detail_pt: "Detalhe Metodológico (PT)", methodology_detail_en: "Methodology Detail (EN)",
  sample_type_pt: "Tipo de Amostra (PT)", sample_type_en: "Sample Type (EN)",
  sample_detail_pt: "Detalhe da Amostra (PT)", sample_detail_en: "Sample Detail (EN)",
  main_results_pt: "Resultados Principais (PT)", main_results_en: "Main Results (EN)",
  limitations_pt: "Limitações (PT)", limitations_en: "Limitations (EN)",
  recommendations_pt: "Recomendações (PT)", recommendations_en: "Recommendations (EN)",
  conclusion_pt: "Conclusão (PT)", conclusion_en: "Conclusion (EN)",
  impact_area_pt: "Área de Impacto (PT)", impact_area_en: "Impact Area (EN)",
  pages: "Páginas", result_type: "Tipo de Resultado", language: "Língua Original",
  issue: "Edição", year: "Ano",
};

const ARRAY_LABELS: Record<string, string> = {
  authors: "Autores", affiliations: "Afiliações",
  objectives_pt: "Objetivos (PT)", objectives_en: "Objectives (EN)",
  instruments_pt: "Instrumentos (PT)", instruments_en: "Instruments (EN)",
  key_findings_pt: "Descobertas-Chave (PT)", key_findings_en: "Key Findings (EN)",
  tags_pt: "Tags (PT)", tags_en: "Tags (EN)",
  references: "Referências",
};

const TEXT_FIELDS = [
  "title_pt", "title_en", "subtitle_pt", "subtitle_en",
  "abstract_pt", "abstract_en",
  "methodology_pt", "methodology_en",
  "methodology_detail_pt", "methodology_detail_en",
  "sample_type_pt", "sample_type_en",
  "sample_detail_pt", "sample_detail_en",
  "main_results_pt", "main_results_en",
  "limitations_pt", "limitations_en",
  "recommendations_pt", "recommendations_en",
  "conclusion_pt", "conclusion_en",
  "impact_area_pt", "impact_area_en",
  "pages", "result_type", "language",
];

const ARRAY_FIELDS = [
  "authors", "affiliations",
  "objectives_pt", "objectives_en",
  "instruments_pt", "instruments_en",
  "key_findings_pt", "key_findings_en",
  "tags_pt", "tags_en",
  "references",
];

const LONG_FIELDS = ["abstract_pt", "abstract_en", "methodology_detail_pt", "methodology_detail_en", "sample_detail_pt", "sample_detail_en", "main_results_pt", "main_results_en", "conclusion_pt", "conclusion_en"];

function ArrayEditor({ value, onChange, label }: { value: string[]; onChange: (v: string[]) => void; label: string }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      {value.map((item, i) => (
        <div key={i} className="flex gap-2">
          <input
            className="flex-1 px-2 py-1 text-sm bg-background border border-border rounded"
            value={item}
            onChange={(e) => { const n = [...value]; n[i] = e.target.value; onChange(n); }}
          />
          <button onClick={() => onChange(value.filter((_, j) => j !== i))} className="text-destructive text-xs px-2">✕</button>
        </div>
      ))}
      <button onClick={() => onChange([...value, ""])} className="text-xs text-primary hover:underline">+ Adicionar</button>
    </div>
  );
}

function ArticleEditor({ article, onSaved }: { article: DbArticle; onSaved: () => void }) {
  const [form, setForm] = useState<DbArticle>({ ...article });
  const [expanded, setExpanded] = useState(false);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: DbArticle) => {
      const { created_at, updated_at, ...rest } = data;
      const { error } = await supabase.from("articles").update(rest).eq("id", data.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      toast.success(`Artigo ${form.id} guardado!`);
      onSaved();
    },
    onError: (e) => toast.error("Erro ao guardar: " + e.message),
  });

  const setField = (key: string, val: any) => setForm((f) => ({ ...f, [key]: val }));

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-muted-foreground">#{form.id}</span>
          <span className="font-medium text-foreground text-sm">{form.title_pt}</span>
          <span className="text-xs text-muted-foreground">n.º {form.issue} · {form.year}</span>
        </div>
        {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </button>

      {expanded && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEXT_FIELDS.map((key) => (
              <div key={key}>
                <label className="text-xs font-medium text-muted-foreground">{FIELD_LABELS[key] || key}</label>
                {LONG_FIELDS.includes(key) ? (
                  <textarea
                    className="w-full px-2 py-1 text-sm bg-background border border-border rounded min-h-[80px]"
                    value={form[key] || ""}
                    onChange={(e) => setField(key, e.target.value)}
                  />
                ) : (
                  <input
                    className="w-full px-2 py-1 text-sm bg-background border border-border rounded"
                    value={form[key] || ""}
                    onChange={(e) => setField(key, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {ARRAY_FIELDS.map((key) => (
              <ArrayEditor
                key={key}
                label={ARRAY_LABELS[key] || key}
                value={form[key] || []}
                onChange={(v) => setField(key, v)}
              />
            ))}
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
            <button
              onClick={() => mutation.mutate(form)}
              disabled={mutation.isPending}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {mutation.isPending ? "A guardar..." : "Guardar"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminArticlesTable() {
  const [search, setSearch] = useState("");
  const { data: articles, isLoading } = useQuery({
    queryKey: ["admin-articles"],
    queryFn: async () => {
      const { data, error } = await supabase.from("articles").select("*").order("id");
      if (error) throw error;
      return data;
    },
  });

  const filtered = articles?.filter((a) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      a.title_pt?.toLowerCase().includes(q) ||
      a.title_en?.toLowerCase().includes(q) ||
      a.authors?.some((au: string) => au.toLowerCase().includes(q)) ||
      String(a.id).includes(q)
    );
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="font-display text-2xl font-medium text-foreground">Articles</h2>
        <p className="text-sm text-muted-foreground">{articles?.length || 0} registos na tabela</p>
      </div>

      <div className="flex items-center gap-2 max-w-sm">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Pesquisar por título, autor ou ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9"
        />
      </div>

      {/* Summary table */}
      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">ID</TableHead>
              <TableHead>Título (PT)</TableHead>
              <TableHead className="w-32">Autores</TableHead>
              <TableHead className="w-20">Edição</TableHead>
              <TableHead className="w-16">Ano</TableHead>
              <TableHead className="w-24">Tipo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">A carregar...</TableCell></TableRow>
            ) : filtered?.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="font-mono text-xs">{a.id}</TableCell>
                <TableCell className="text-sm font-medium">{a.title_pt?.slice(0, 60)}{(a.title_pt?.length || 0) > 60 ? "…" : ""}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{a.authors?.slice(0, 2).join(", ")}{(a.authors?.length || 0) > 2 ? "…" : ""}</TableCell>
                <TableCell className="text-sm">{a.issue}</TableCell>
                <TableCell className="text-sm">{a.year}</TableCell>
                <TableCell className="text-xs">{a.result_type}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Expandable editors */}
      <div className="space-y-3">
        {filtered?.map((article) => (
          <ArticleEditor key={article.id} article={article} onSaved={() => {}} />
        ))}
      </div>
    </div>
  );
}
