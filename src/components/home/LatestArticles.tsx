import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useArticles } from "@/hooks/use-articles";
import { useI18n } from "@/hooks/use-i18n";
import { Skeleton } from "@/components/ui/skeleton";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};

export function LatestArticles() {
  const { data: articles, isLoading } = useArticles();
  const { lang } = useI18n();

  const latest = articles
    ?.sort((a, b) => b.id - a.id)
    .slice(0, 3);

  if (isLoading) {
    return (
      <div className="grid sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-40 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!latest?.length) return null;

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {latest.map((article) => (
        <motion.div key={article.id} {...fadeUp}>
          <Link
            to={`/artigo/${article.id}`}
            className="group block rounded-xl border border-border bg-card p-5 hover:border-primary/30 hover:shadow-sm transition-all duration-200"
          >
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.08em] text-muted-foreground font-medium mb-2">
              <span>Nº {article.issue}</span>
              <span>·</span>
              <span>{article.year}</span>
            </div>
            <h3 className="font-display text-[14px] font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-3">
              {article.title[lang]}
            </h3>
            <p className="text-[12px] text-muted-foreground mt-1.5 line-clamp-1">
              {article.authors.join(", ")}
            </p>
            <div className="flex items-center gap-1 mt-3 text-[11px] uppercase tracking-[0.08em] font-semibold text-muted-foreground group-hover:text-primary transition-colors">
              Ler artigo
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
