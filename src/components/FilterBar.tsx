import { Search, X } from "lucide-react";
import { issuesMeta } from "@/data/articles";

export interface Filters {
  search: string;
  issue: number | null;
  resultType: string | null;
  language: string | null;
}

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

const resultTypes = [
  { value: "positive", label: "Resultado Positivo" },
  { value: "exploratory", label: "Exploratório" },
  { value: "reflective", label: "Reflexivo" },
];

const languages = [
  { value: "pt", label: "Português" },
  { value: "en", label: "English" },
];

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const hasFilters = filters.search || filters.issue || filters.resultType || filters.language;

  const clearAll = () =>
    onChange({ search: "", issue: null, resultType: null, language: null });

  return (
    <div className="space-y-3 mb-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Pesquisar por título, autor ou palavra-chave..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="w-full pl-10 pr-4 py-2.5 text-sm bg-surface-sunken border border-border rounded-[8px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-label mr-1">Filtros:</span>

        {/* Issue */}
        {issuesMeta.map((m) => (
          <button
            key={m.issue}
            onClick={() =>
              onChange({ ...filters, issue: filters.issue === m.issue ? null : m.issue })
            }
            className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${
              filters.issue === m.issue
                ? "bg-primary text-primary-foreground"
                : "metric-tag hover:bg-primary/10"
            }`}
          >
            n.º {m.issue} ({m.year})
          </button>
        ))}

        <div className="w-px h-4 bg-spine mx-1" />

        {/* Result type */}
        {resultTypes.map((rt) => (
          <button
            key={rt.value}
            onClick={() =>
              onChange({
                ...filters,
                resultType: filters.resultType === rt.value ? null : rt.value,
              })
            }
            className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${
              filters.resultType === rt.value
                ? "bg-primary text-primary-foreground"
                : "metric-tag hover:bg-primary/10"
            }`}
          >
            {rt.label}
          </button>
        ))}

        <div className="w-px h-4 bg-spine mx-1" />

        {/* Language */}
        {languages.map((lang) => (
          <button
            key={lang.value}
            onClick={() =>
              onChange({
                ...filters,
                language: filters.language === lang.value ? null : lang.value,
              })
            }
            className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${
              filters.language === lang.value
                ? "bg-primary text-primary-foreground"
                : "metric-tag hover:bg-primary/10"
            }`}
          >
            {lang.label}
          </button>
        ))}

        {hasFilters && (
          <button
            onClick={clearAll}
            className="text-xs px-2 py-1.5 rounded-md text-destructive hover:bg-destructive/10 transition-colors flex items-center gap-1 ml-1"
          >
            <X className="w-3 h-3" />
            Limpar
          </button>
        )}
      </div>
    </div>
  );
}
