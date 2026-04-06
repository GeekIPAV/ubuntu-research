import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/hooks/use-i18n";
import { Search, BookOpen, Calendar, FileText, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchResult {
  type: "article" | "course" | "event";
  id: string | number;
  title: string;
  subtitle?: string;
  url: string;
}

export function GlobalSearch() {
  const { tx, lang } = useI18n();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (query.length < 2) { setResults([]); setOpen(false); return; }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => doSearch(query), 300);
    return () => clearTimeout(timerRef.current);
  }, [query, lang]);

  const doSearch = async (q: string) => {
    setLoading(true);
    const lower = q.toLowerCase();
    const titleField = lang === "pt" ? "title_pt" : "title_en";

    const [articlesRes, coursesRes, eventsRes] = await Promise.all([
      supabase.from("articles").select(`id, title_pt, title_en, authors`).or(`title_pt.ilike.%${q}%,title_en.ilike.%${q}%`).limit(5),
      supabase.from("courses").select(`id, title_pt, title_en`).eq("published", true).or(`title_pt.ilike.%${q}%,title_en.ilike.%${q}%`).limit(5),
      supabase.from("events").select(`id, title_pt, title_en, location`).or(`title_pt.ilike.%${q}%,title_en.ilike.%${q}%`).limit(5),
    ]);

    const r: SearchResult[] = [];
    (articlesRes.data ?? []).forEach(a => r.push({
      type: "article", id: a.id, title: lang === "pt" ? a.title_pt : a.title_en,
      subtitle: a.authors?.join(", "), url: `/artigo/${a.id}`,
    }));
    (coursesRes.data ?? []).forEach(c => r.push({
      type: "course", id: c.id, title: lang === "pt" ? c.title_pt : c.title_en, url: `/elearning/${c.id}`,
    }));
    (eventsRes.data ?? []).forEach(e => r.push({
      type: "event", id: e.id, title: lang === "pt" ? e.title_pt : e.title_en,
      subtitle: e.location, url: `/agenda/${e.id}`,
    }));

    setResults(r);
    setOpen(r.length > 0);
    setLoading(false);
  };

  const typeIcon = (t: string) => {
    switch (t) {
      case "article": return <FileText className="h-4 w-4 text-primary shrink-0" />;
      case "course": return <BookOpen className="h-4 w-4 text-primary shrink-0" />;
      case "event": return <Calendar className="h-4 w-4 text-primary shrink-0" />;
    }
  };

  const typeLabel = (t: string) => {
    switch (t) {
      case "article": return tx("Artigo", "Article");
      case "course": return tx("Curso", "Course");
      case "event": return tx("Evento", "Event");
    }
  };

  return (
    <div ref={ref} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={tx("Pesquisar artigos, cursos, eventos...", "Search articles, courses, events...")}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          className="pl-9 pr-8"
        />
        {query && (
          <button onClick={() => { setQuery(""); setOpen(false); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded">
            <X className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute z-50 top-full mt-1 w-full bg-popover border border-border rounded-xl shadow-lg max-h-80 overflow-y-auto">
          {results.map((r, i) => (
            <button
              key={`${r.type}-${r.id}`}
              onClick={() => { navigate(r.url); setOpen(false); setQuery(""); }}
              className="w-full text-left flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors border-b border-border last:border-0"
            >
              {typeIcon(r.type)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{r.title}</p>
                {r.subtitle && <p className="text-xs text-muted-foreground truncate">{r.subtitle}</p>}
              </div>
              <span className="text-[10px] uppercase text-muted-foreground px-1.5 py-0.5 rounded bg-muted shrink-0">{typeLabel(r.type)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
