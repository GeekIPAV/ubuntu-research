import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export function NetworkRegionalChapters() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <MapPin className="h-5 w-5 text-primary" />
        <h2 className="font-display text-2xl font-semibold text-foreground">Regional Chapters</h2>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <p className="text-sm text-foreground/80 leading-relaxed mb-4">
          Regional Chapters play a central and indispensable <strong>operational role</strong>. Being <strong>autonomous in their internal governance</strong>, they are <strong>the bridge with the UGN Fellows</strong>, ensuring coherence and quality, and facilitating the <strong>flow of information</strong>, the exchange of <strong>best practices</strong>, and the <strong>consistent application of the Ubuntu methodology</strong>.
        </p>
        <p className="text-sm text-foreground/80 leading-relaxed mb-6">
          That's how UGN maintains a dynamic, responsive, and locally <strong>rooted presence</strong>, allowing initiatives to adapt to regional contexts while remaining faithful to the shared principles and standards of the methodology.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {["Africa", "Latam", "Europe", "Asia", "North America"].map((ch) => (
            <div key={ch} className="rounded-lg border border-border bg-muted/30 p-3 text-center">
              <span className="font-display text-sm font-semibold text-foreground">{ch}</span>
              <span className="block text-[10px] text-muted-foreground mt-0.5">Chapter</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
