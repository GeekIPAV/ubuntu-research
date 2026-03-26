import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

interface Event {
  title: string;
  description: string;
  status: "past" | "upcoming";
}

interface RegionalAgendaProps {
  events: Event[];
  accentColor: string;
}

export function RegionalAgenda({ events, accentColor }: RegionalAgendaProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="h-5 w-5 text-primary" />
        <h2 className="font-display text-2xl font-semibold text-foreground">Agenda</h2>
      </div>
      <div className="space-y-3">
        {events.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-4"
          >
            <div
              className="w-2 h-2 rounded-full mt-1.5 shrink-0"
              style={{ backgroundColor: e.status === "upcoming" ? accentColor : "hsl(var(--muted-foreground))" }}
            />
            <div>
              <h3 className="text-sm font-semibold text-foreground">{e.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{e.description}</p>
              {e.status === "upcoming" && (
                <span
                  className="inline-block text-[10px] font-bold uppercase tracking-wider mt-2 px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: accentColor + "20", color: accentColor }}
                >
                  Em breve
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
