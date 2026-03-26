import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface Highlight {
  title: string;
  description: string;
}

interface RegionalHighlightsProps {
  title: string;
  subtitle: string;
  highlights: Highlight[];
  accentColor: string;
}

export function RegionalHighlights({ title, subtitle, highlights, accentColor }: RegionalHighlightsProps) {
  return (
    <section className="mb-12">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">Destaques</span>
        <h2 className="font-display text-2xl font-semibold text-foreground mt-1">{title}</h2>
        <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto">{subtitle}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((h, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-5 hover:shadow-md transition-shadow"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
              style={{ backgroundColor: accentColor + "20" }}
            >
              <Sparkles className="h-4 w-4" style={{ color: accentColor }} />
            </div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-2">{h.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{h.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
