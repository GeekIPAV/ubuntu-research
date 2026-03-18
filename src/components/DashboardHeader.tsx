import { motion } from "framer-motion";
import { articles, issuesMeta } from "@/data/articles";

export function DashboardHeader() {
  const totalArticles = articles.length;
  const totalPages = issuesMeta.reduce((s, i) => s + i.pages, 0);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-border pb-6 mb-8"
    >
      <div className="flex items-baseline justify-between flex-wrap gap-4">
        <div>
          <span className="text-label mb-1 block">Dashboard de Conclusões Científicas</span>
          <h1 className="font-display text-2xl sm:text-3xl font-medium text-foreground tracking-tight">
            Ubuntu: Revista de Ciências Sociais e Humanas
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Conselho Científico da Academia de Líderes Ubuntu · n.º 1–3 · 2023–2025
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-right">
            <span className="text-label block">Edições</span>
            <span className="font-mono-data text-xl font-medium text-foreground">
              {String(issuesMeta.length).padStart(2, "0")}
            </span>
          </div>
          <div className="w-px h-8 bg-spine" />
          <div className="text-right">
            <span className="text-label block">Artigos</span>
            <span className="font-mono-data text-xl font-medium text-foreground">
              {String(totalArticles).padStart(2, "0")}
            </span>
          </div>
          <div className="w-px h-8 bg-spine" />
          <div className="text-right">
            <span className="text-label block">Páginas</span>
            <span className="font-mono-data text-xl font-medium text-foreground">{totalPages}</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
