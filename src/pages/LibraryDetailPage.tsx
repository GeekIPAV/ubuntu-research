import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, ArrowLeft, ExternalLink, Calendar, Globe, Building2, Hash, Tag, Users, FileText, GraduationCap, BookMarked } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

const TYPE_LABELS: Record<string, { pt: string; en: string; icon: React.ReactNode }> = {
  book: { pt: "Livro", en: "Book", icon: <BookOpen className="w-4 h-4" /> },
  article: { pt: "Artigo", en: "Article", icon: <FileText className="w-4 h-4" /> },
  report: { pt: "Relatório", en: "Report", icon: <FileText className="w-4 h-4" /> },
  thesis: { pt: "Tese", en: "Thesis", icon: <GraduationCap className="w-4 h-4" /> },
  chapter: { pt: "Capítulo", en: "Chapter", icon: <BookMarked className="w-4 h-4" /> },
  manual: { pt: "Manual", en: "Manual", icon: <BookOpen className="w-4 h-4" /> },
  other: { pt: "Outro", en: "Other", icon: <FileText className="w-4 h-4" /> },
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

export default function LibraryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { tx, lang } = useI18n();

  const { data: item, isLoading } = useQuery({
    queryKey: ["library", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("library")
        .select("*")
        .eq("id", id!)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="h-8 w-48 bg-muted animate-pulse rounded mb-4" />
        <div className="h-12 w-96 bg-muted animate-pulse rounded mb-6" />
        <div className="h-64 bg-muted animate-pulse rounded-xl" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 text-center">
        <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
        <p className="text-muted-foreground">{tx("Publicação não encontrada.", "Publication not found.")}</p>
        <Link to="/biblioteca" className="text-sm text-primary hover:underline mt-4 inline-block">
          {tx("Voltar à Biblioteca", "Back to Library")}
        </Link>
      </div>
    );
  }

  const typeInfo = TYPE_LABELS[item.type] ?? TYPE_LABELS.other;
  const categoryInfo = CATEGORY_LABELS[item.category] ?? CATEGORY_LABELS.alu_publication;
  const description = lang === "pt" ? item.description_pt : item.description_en;
  const isAlu = item.category === "alu_publication";

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 page-enter">
      <PageHead title={item.title} description={description} />
      <PageBreadcrumb items={[
        { label: tx("Biblioteca", "Library"), href: "/biblioteca" },
        { label: item.title },
      ]} />

      <motion.div {...fadeUp}>
        {/* Back link */}
        <Link
          to="/biblioteca"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform duration-200" />
          {tx("Voltar à Biblioteca", "Back to Library")}
        </Link>

        {/* Main content */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Cover / Icon */}
          <div className="shrink-0">
            {item.cover_image_url ? (
              <div className="w-48 h-64 rounded-xl overflow-hidden shadow-lg border border-border">
                <img
                  src={item.cover_image_url}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className={cn(
                "w-48 h-64 rounded-xl flex flex-col items-center justify-center gap-3 border",
                isAlu ? "bg-primary/5 border-primary/20 text-primary" : "bg-accent/10 border-accent/20 text-accent-foreground"
              )}>
                <BookOpen className="w-12 h-12 opacity-40" />
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-50">
                  {lang === "pt" ? typeInfo.pt : typeInfo.en}
                </span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap mb-3">
              <span className={cn(
                "inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md",
                isAlu ? "bg-primary/10 text-primary" : "bg-accent/15 text-accent-foreground"
              )}>
                {typeInfo.icon}
                {lang === "pt" ? typeInfo.pt : typeInfo.en}
              </span>
              <span className={cn(
                "text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md",
                isAlu ? "bg-primary/5 text-primary/70" : "bg-accent/10 text-accent-foreground/70"
              )}>
                {lang === "pt" ? categoryInfo.pt : categoryInfo.en}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-tight leading-tight mb-3">
              {item.title}
            </h1>

            {/* Authors */}
            <div className="flex items-start gap-2 mb-4">
              <Users className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <p className="text-sm text-foreground/80">
                {item.authors.join(", ")}
              </p>
            </div>

            {/* Description */}
            {description && (
              <div className="mb-6">
                <p className="text-base text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
            )}

            {/* CTA Button */}
            {item.external_url && (
              <a
                href={item.external_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all duration-200 active:scale-[0.98] mb-6"
              >
                <ExternalLink className="w-4 h-4" />
                {tx("Aceder à Publicação", "Access Publication")}
              </a>
            )}
          </div>
        </div>

        {/* Metadata grid */}
        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <h2 className="text-label mb-4">{tx("Detalhes", "Details")}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-6">
            <MetaField
              icon={<Calendar className="w-4 h-4" />}
              label={tx("Ano", "Year")}
              value={String(item.year)}
            />
            <MetaField
              icon={<Globe className="w-4 h-4" />}
              label={tx("Idioma", "Language")}
              value={item.language === "pt" ? "Português" : item.language === "en" ? "English" : item.language}
            />
            {item.publisher && (
              <MetaField
                icon={<Building2 className="w-4 h-4" />}
                label={tx("Editora / Instituição", "Publisher / Institution")}
                value={item.publisher}
              />
            )}
            {item.isbn && (
              <MetaField
                icon={<Hash className="w-4 h-4" />}
                label="ISBN"
                value={item.isbn}
              />
            )}
          </div>

          {/* Tags */}
          {item.tags.length > 0 && (
            <div className="mt-5 pt-5 border-t border-border">
              <div className="flex items-center gap-2 mb-2">
                <Tag className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-label">{tx("Temas", "Topics")}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag: string, i: number) => (
                  <span key={i} className="metric-tag">{tag}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function MetaField({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="text-muted-foreground mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground/70 mb-0.5">{label}</p>
        <p className="text-sm text-foreground font-medium">{value}</p>
      </div>
    </div>
  );
}
