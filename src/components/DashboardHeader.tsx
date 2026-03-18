import { motion } from "framer-motion";

export function DashboardHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-border pb-6 mb-8"
    >
      <div className="flex items-baseline justify-between flex-wrap gap-4">
        <div>
          <span className="text-label mb-1 block">Synthesis Dashboard</span>
          <h1 className="font-display text-2xl sm:text-3xl font-medium text-foreground tracking-tight">
            Ubuntu: Revista de Ciências Sociais e Humanas
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            n.º 2 · 2024 · Conselho Científico da Academia de Líderes Ubuntu
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-right">
            <span className="text-label block">Artigos</span>
            <span className="font-mono-data text-xl font-medium text-foreground">09</span>
          </div>
          <div className="w-px h-8 bg-spine" />
          <div className="text-right">
            <span className="text-label block">Páginas</span>
            <span className="font-mono-data text-xl font-medium text-foreground">258</span>
          </div>
          <div className="w-px h-8 bg-spine" />
          <div className="text-right">
            <span className="text-label block">ISSN</span>
            <span className="font-mono-data text-sm font-medium text-foreground">2975-9072</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
