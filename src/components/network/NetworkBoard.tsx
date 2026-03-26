import { motion } from "framer-motion";

const boardMembers = [
  { name: "John Volmink", country: "South Africa", role: "Chairman — Founder of the Ubuntu Global Network" },
  { name: "Rym Ali", country: "Jordan", role: "President of the Anna Lindh Foundation" },
  { name: "Carmen Garcia", country: "Spain", role: "President of Fundación Tomillo" },
  { name: "Christian Klezl", country: "Austria", role: "Former Vice President and Managing Partner at IBM" },
  { name: "Rui Nunes da Silva", country: "Portugal", role: "President of IPAV" },
  { name: "Mónica Rocha e Melo", country: "Portugal", role: "Board Member" },
  { name: "Jessica Ramirez", country: "Colombia", role: "Board Member" },
];

export function NetworkBoard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <h2 className="font-display text-2xl font-semibold text-foreground mb-2">UGN Board</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Responsible for implementing the network's strategy and daily coordination. Frequency of meeting: <strong>every 2 weeks</strong>.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {boardMembers.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            className={`rounded-xl border bg-card p-4 text-center ${i === 0 ? "border-primary/40 bg-primary/5" : "border-border"}`}
          >
            <div className="w-12 h-12 rounded-full bg-muted mx-auto mb-3 flex items-center justify-center text-lg font-bold text-primary">
              {m.name.split(" ").map(n => n[0]).join("")}
            </div>
            <h4 className="font-display text-sm font-semibold text-foreground">{m.name}</h4>
            <p className="text-xs text-primary font-medium mt-0.5">{m.country}</p>
            {i === 0 && (
              <span className="inline-block mt-1 text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">Chairman</span>
            )}
            <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">{m.role}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
