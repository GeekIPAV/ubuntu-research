import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";

export function NetworkVision() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <h2 className="font-display text-2xl font-semibold text-foreground mb-6">Vision & Mission</h2>
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-3">
            <Eye className="h-5 w-5 text-primary" />
            <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wide">Vision</h3>
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed">
            Our vision is to <strong>build one human family living together in peace</strong>.
          </p>
          <p className="text-sm text-foreground/80 leading-relaxed mt-3">
            We envision a world where <strong>every person's dignity is honored</strong> through personal resilience, respect, community, and solidarity.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-5 w-5 text-primary" />
            <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wide">Mission</h3>
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed">
            Our mission is to transform society by <strong>empowering leaders</strong> who lead through <strong>empathy</strong> and <strong>service</strong>.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
