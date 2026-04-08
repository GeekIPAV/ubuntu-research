import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Search, Filter, ExternalLink, BookMarked, FileText, GraduationCap, ArrowUpRight } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type LibraryItem = {
  id: string;
  title: string;
  authors: string[];
  description_pt: string;
  description_en: string;
  year: number;
  category: string;
  type: string;
  publisher: string;
  isbn: string | null;
  cover_image_url: string | null;
  external_url: string | null;
  language: string;
  tags: string[];
  sort_order: number;
};

const TYPE_LABELS: Record<string, { pt: string; en: string; icon: React.ReactNode }> = {
  book: { pt: "Livro", en: "Book", icon: <BookOpen className="w-3.5 h-3.5" /> },
  article: { pt: "Artigo", en: "Article", icon: <FileText className="w-3.5 h-3.5" /> },
  report: { pt: "Relatório", en: "Report", icon: <FileText className="w-3.5 h-3.5" /> },
  thesis: { pt: "Tese", en: "Thesis", icon: <GraduationCap className="w-3.5 h-3.5" /> },
  chapter: { pt: "Capítulo", en: "Chapter", icon: <BookMarked className="w-3.5 h-3.5" /> },
  manual: { pt: "Manual", en: "Manual", icon: <BookOpen className="w-3.5 h-3.5" /> },
  other: { pt: "Outro", en: "Other", icon: <FileText className="w-3.5 h-3.5" /> },
};

const CATEGORY_LABELS: Record<string, { pt: string; en: string }> = {
  alu_publication: { pt: "Publicação ALU", en: "ALU Publication" },
  external_study: { pt: "Estudo Externo", en: "External Study" },
};

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};

export default function LibraryPage() {
  const { tx, lang } = useI18n();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [yearFilter, setYearFilter] = useState<string>("all");

  const { data: items, isLoading } = useQuery({
    queryKey: ["library"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("library")
        .select("*")
        .order("year", { ascending: false })
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data as LibraryItem[];
    },
  });

  const years = useMemo(() => {
    if (!items) return [];
    const set = new Set(items.map((i) => i.year));
    return Array.from(set).sort((a, b) => b - a);
  }, [items]);

  const types = useMemo(() => {
    if (!items) return [];
    const set = new Set(items.map((i) => i.type));
    return Array.from(set);
  }, [items]);

  const filtered = useMemo(() => {
    if (!items) return [];
    return items.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      if (yearFilter !== "all" && item.year !== Number(yearFilter)) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.authors.some((a) => a.toLowerCase().includes(q)) ||
          item.publisher.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [items, categoryFilter, typeFilter, yearFilter, search]);

  const aluItems = filtered.filter((i) => i.category === "alu_publication");
  const externalItems = filtered.filter((i) => i.category === "external_study");

  const showBothSections = categoryFilter === "all";

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 page-enter">
      <PageHead
        title={tx("Biblioteca", "Library")}
        description={tx("Biblioteca da Academia de Líderes Ubuntu", "Ubuntu Leaders Academy Library")}
      />
      <PageBreadcrumb items={[{ label: tx("Biblioteca", "Library") }]} />

      <motion.div {...fadeUp}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center icon-container">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {tx("Centro de Conhecimento", "Knowledge Centre")}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          {tx("Biblioteca", "Library")}
        </h1>
        <p className="text-base text-muted-foreground mb-8 max-w-2xl">
          {tx(
            "Explore os livros, estudos e publicações da Academia de Líderes Ubuntu e de parceiros e académicos que investigaram a metodologia Ubuntu.",
            "Explore books, studies and publications from the Ubuntu Leaders Academy and from partners and academics who have researched the Ubuntu methodology."
          )}
        </p>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tx("Pesquisar título, autor, editora...", "Search title, author, publisher...")}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-border bg-background focus:ring-2 focus:ring-primary/30 focus:border-primary/50 outline-none transition-all"
            />
          </div>

          {/* Category filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-sm px-3 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-primary/30 outline-none transition-all"
          >
            <option value="all">{tx("Todas as categorias", "All categories")}</option>
            <option value="alu_publication">{tx("Publicações ALU", "ALU Publications")}</option>
            <option value="external_study">{tx("Estudos Externos", "External Studies")}</option>
          </select>

          {/* Type filter */}
          {types.length > 0 && (
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="text-sm px-3 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-primary/30 outline-none transition-all"
            >
              <option value="all">{tx("Todos os tipos", "All types")}</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {lang === "pt" ? TYPE_LABELS[t]?.pt ?? t : TYPE_LABELS[t]?.en ?? t}
                </option>
              ))}
            </select>
          )}

          {/* Year filter */}
          {years.length > 0 && (
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="text-sm px-3 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-primary/30 outline-none transition-all"
            >
              <option value="all">{tx("Todos os anos", "All years")}</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          )}
        </div>

        {/* Results count */}
        <p className="text-xs text-muted-foreground mb-6">
          {filtered.length} {tx("resultado(s)", "result(s)")}
        </p>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-48 rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">
              {tx("Nenhum resultado encontrado.", "No results found.")}
            </p>
            {items && items.length === 0 && (
              <p className="text-sm text-muted-foreground/60 mt-2">
                {tx("A biblioteca ainda não tem itens. Adicione livros no backoffice.", "The library has no items yet. Add books in the backoffice.")}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-10">
            {/* ALU Publications Section */}
            {(showBothSections ? aluItems.length > 0 : categoryFilter === "alu_publication") && (
              <LibrarySection
                title={tx("Publicações da Academia de Líderes Ubuntu", "Ubuntu Leaders Academy Publications")}
                subtitle={tx(
                  "Livros, manuais e publicações escritas pela equipa da ALU.",
                  "Books, manuals and publications written by the ALU team."
                )}
                items={aluItems}
                lang={lang}
                tx={tx}
                accent="primary"
              />
            )}

            {/* External Studies Section */}
            {(showBothSections ? externalItems.length > 0 : categoryFilter === "external_study") && (
              <LibrarySection
                title={tx("Estudos e Investigações Externas", "External Studies & Research")}
                subtitle={tx(
                  "Livros, teses e artigos de parceiros e académicos sobre a metodologia Ubuntu.",
                  "Books, theses and articles by partners and academics about the Ubuntu methodology."
                )}
                items={externalItems}
                lang={lang}
                tx={tx}
                accent="accent"
              />
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}

function LibrarySection({
  title,
  subtitle,
  items,
  lang,
  tx,
  accent,
}: {
  title: string;
  subtitle: string;
  items: LibraryItem[];
  lang: string;
  tx: (pt: string, en: string) => string;
  accent: "primary" | "accent";
}) {
  if (items.length === 0) return null;

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 stagger-children">
        {items.map((item) => (
          <LibraryCard key={item.id} item={item} lang={lang} tx={tx} accent={accent} />
        ))}
      </div>
    </div>
  );
}

function LibraryCard({
  item,
  lang,
  tx,
  accent,
}: {
  item: LibraryItem;
  lang: string;
  tx: (pt: string, en: string) => string;
  accent: "primary" | "accent";
}) {
  const typeInfo = TYPE_LABELS[item.type] ?? TYPE_LABELS.other;
  const description = lang === "pt" ? item.description_pt : item.description_en;
  const accentClass = accent === "primary" ? "bg-primary/10 text-primary" : "bg-accent/15 text-accent-foreground";

  return (
    <Link to={`/biblioteca/${item.id}`} className="group rounded-xl border border-border bg-card p-5 card-hover flex gap-4 no-underline">
      {/* Cover or icon */}
      {item.cover_image_url ? (
        <div className="w-20 h-28 shrink-0 rounded-lg overflow-hidden bg-muted">
          <img
            src={item.cover_image_url}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className={cn("w-20 h-28 shrink-0 rounded-lg flex items-center justify-center", accentClass)}>
          <BookOpen className="w-8 h-8 opacity-60" />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <span className={cn("inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md", accentClass)}>
            {typeInfo.icon}
            {lang === "pt" ? typeInfo.pt : typeInfo.en}
          </span>
          <span className="text-[10px] font-mono-data text-muted-foreground">{item.year}</span>
          {item.language && (
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
              {item.language}
            </span>
          )}
        </div>

        <h3 className="font-display text-[15px] font-semibold text-foreground leading-snug group-hover:text-primary transition-colors duration-200 line-clamp-2">
          {item.title}
        </h3>

        <p className="text-xs text-muted-foreground mt-1">
          {item.authors.join(", ")}
        </p>

        {item.publisher && (
          <p className="text-[11px] text-muted-foreground/70 mt-0.5">
            {item.publisher}{item.isbn ? ` · ISBN: ${item.isbn}` : ""}
          </p>
        )}

        {description && (
          <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        {/* Tags */}
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {item.tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="metric-tag text-[10px]">{tag}</span>
            ))}
          </div>
        )}

        {/* External link */}
        {item.external_url && (
          <a
            href={item.external_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-primary font-medium mt-auto pt-2 link-underline"
          >
            {tx("Ver publicação", "View publication")}
            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </a>
        )}
      </div>
    </div>
  );
}
