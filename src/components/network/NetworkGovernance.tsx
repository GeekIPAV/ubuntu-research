import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const layers = [
  {
    title: "Board",
    desc: "Responsible for implementing the network's strategy and daily coordination. Meets every 2 weeks.",
  },
  {
    title: "Advisory Council",
    desc: "Composed by representatives of the whole network. Extends the Board's reach across the global community. Meets every month.",
  },
  {
    title: "Academic Circle",
    desc: "The main mission is the scientific validation and monitoring of the methodologies, ensuring academic credibility and rigor.",
  },
  {
    title: "Regional Chapters",
    desc: "Operate by geography, each organized and led by the country leaders within its region — Africa, Latam, Europe, Asia and North America.",
  },
];

export function NetworkGovernance() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Shield className="h-5 w-5 text-primary" />
        <h2 className="font-display text-2xl font-semibold text-foreground">Governance</h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {layers.map((l, i) => (
          <motion.div
            key={l.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold">
                {i + 1}
              </span>
              <h3 className="font-display text-sm font-semibold text-foreground">{l.title}</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{l.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
