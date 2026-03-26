import { motion } from "framer-motion";
import { Users } from "lucide-react";

export function NetworkFellowship() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.45 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Users className="h-5 w-5 text-primary" />
        <h2 className="font-display text-2xl font-semibold text-foreground">Fellowship</h2>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <p className="text-sm text-foreground/80 leading-relaxed mb-4">
          UGN Fellows are <strong>organizations or leaders</strong> who locally promote and implement the Ubuntu Leaders Academy.
        </p>
        <p className="text-sm text-foreground/80 leading-relaxed mb-4">
          They operate under an <strong>accreditation model</strong> as certified institutions / leaders, ensuring proper use of the methodology, access to official content and certification of their actions.
        </p>
        <p className="text-sm text-foreground/80 leading-relaxed">
          This status enables Fellows to mobilize local funding and support for their Ubuntu initiatives, as well as contributing to the local, regional, and global budgets of the Ubuntu Global Network, reinforcing <strong>shared sustainability and collective growth</strong>.
        </p>
      </div>
    </motion.section>
  );
}
