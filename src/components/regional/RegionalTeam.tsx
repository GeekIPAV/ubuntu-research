import { motion } from "framer-motion";
import { Users } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  country: string;
}

interface RegionalTeamProps {
  members: TeamMember[];
  accentColor: string;
}

export function RegionalTeam({ members, accentColor }: RegionalTeamProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 mb-6">
        <Users className="h-5 w-5 text-primary" />
        <h2 className="font-display text-2xl font-semibold text-foreground">Team Leaders</h2>
      </div>
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {members.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-4 text-center group hover:border-primary/30 transition-colors"
          >
            <div
              className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-sm font-bold"
              style={{ backgroundColor: accentColor + "22", color: accentColor }}
            >
              {m.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </div>
            <span className="text-sm font-semibold text-foreground block">{m.name}</span>
            <span className="text-xs text-muted-foreground">{m.role}</span>
            <span className="block text-[10px] uppercase tracking-wider text-muted-foreground/60 mt-1">{m.country}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
