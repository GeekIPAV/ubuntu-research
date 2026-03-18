import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Article } from "@/data/articles";

interface ArticleCardProps {
  article: Article;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

const resultTypeLabel: Record<Article["resultType"], string> = {
  positive: "Resultado Positivo",
  exploratory: "Exploratório",
  reflective: "Reflexivo",
};

const resultTypeColor: Record<Article["resultType"], string> = {
  positive: "text-metric-positive",
  exploratory: "text-primary",
  reflective: "text-muted-foreground",
};

export function ArticleCard({ article, index, isSelected, onClick }: ArticleCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={`insight-card text-left w-full cursor-pointer ${
        isSelected ? "outline outline-2 outline-primary outline-offset-[-2px]" : ""
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-label">n.º {article.issue}</span>
          <span className="text-[9px] text-muted-foreground font-mono-data">{article.year}</span>
        </div>
        <span className={`text-label ${resultTypeColor[article.resultType]}`}>
          {resultTypeLabel[article.resultType]}
        </span>
      </div>

      <h3 className="font-display text-lg font-medium text-foreground leading-snug mt-1">
        {article.title}
      </h3>
      <p className="text-sm text-muted-foreground mt-1 leading-relaxed line-clamp-2">
        {article.subtitle}
      </p>
      <p className="text-xs text-muted-foreground mt-2">
        {article.authors.join(", ")}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {article.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="metric-tag">{tag}</span>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <div className="flex gap-4">
          <div className="flex flex-col">
            <span className="text-label">Metodologia</span>
            <span className="font-mono-data text-xs font-medium text-foreground mt-0.5 line-clamp-1">
              {article.methodology}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-label">Páginas</span>
            <span className="font-mono-data text-xs font-medium text-foreground mt-0.5">
              {article.pages}
            </span>
          </div>
        </div>
        <Link
          to={`/artigo/${article.id}`}
          className="text-xs text-primary hover:underline font-medium"
          onClick={(e) => e.stopPropagation()}
        >
          Ver detalhes →
        </Link>
      </div>
    </motion.button>
  );
}
