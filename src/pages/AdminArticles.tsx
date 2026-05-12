import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Save, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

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
      <label className="text-label">{label}</label>
      {value.map((item, i) => (
        <div key={i} className="flex gap-2">
          <input
            className="flex-1 px-2 py-1 text-sm bg-background border border-border rounded"
            value={item}
            onChange={(e) => {
              const n = [...value];
              n[i] = e.target.value;
              onChange(n);
            }}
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
    <div className="border border-border rounded-[12px] overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 bg-surface-sunken hover:bg-muted/50 transition-colors text-left"
      >
        <div>
          <span className="text-label mr-2">#{form.id}</span>
          <span className="font-display text-foreground font-medium">{form.title_pt}</span>
          <span className="text-xs text-muted-foreground ml-2">n.º {form.issue} · {form.year}</span>
        </div>
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {expanded && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEXT_FIELDS.map((key) => (
              <div key={key}>
                <label className="text-label">{FIELD_LABELS[key] || key}</label>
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

export default function AdminArticles() {
  const { data: articles, isLoading } = useQuery({
    queryKey: ["admin-articles"],
    queryFn: async () => {
      const { data, error } = await supabase.from("articles").select("*").order("id");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Voltar ao Dashboard
        </Link>

        <h1 className="font-display text-3xl font-medium text-foreground mb-2">Administração de Artigos</h1>
        <p className="text-muted-foreground text-sm mb-8">Edite manualmente qualquer campo dos artigos. As alterações são guardadas diretamente na base de dados.</p>

        {isLoading ? (
          <p className="text-muted-foreground">A carregar artigos...</p>
        ) : (
          <div className="space-y-3">
            {articles?.map((article) => (
              <ArticleEditor key={article.id} article={article} onSaved={() => {}} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
