import { motion } from "framer-motion";
import { Compass } from "lucide-react";

const projects = [
  { country: "Portugal", period: "2021–2025", desc: "ULA in schools has been adopted as public policy in Portugal.", partner: "Escolas Ubuntu" },
  { country: "Mexico", period: "2025", desc: "ULA adopted and incorporated as a working methodology within the scope of University Social Responsibility and Corporate Leadership.", partner: "UPAEP" },
  { country: "Peru", period: "2025", desc: "ULA adopted and incorporated as a working methodology within the scope of University Social Responsibility and Corporate Leadership.", partner: "Universidad del Pacífico" },
  { country: "Brasil", period: "2025", desc: "Advanced mentoring programme for companies and executives.", partner: "Britvic" },
  { country: "Nigeria", period: "2025", desc: "Advanced mentoring programme for youth.", partner: "Africa Leadership Foundation" },
  { country: "Kenya", period: "2025", desc: "Ubuntu leadership mentoring programme for the prevention of radicalization among vulnerable youth.", partner: "" },
  { country: "Europe", period: "2025", desc: "Strengthening democratic resilience and Civic Education in Europe.", partner: "The Civics Innovation Hub" },
  { country: "Syria", period: "2025", desc: "Empowerment of young community leaders in Syria.", partner: "JRS" },
  { country: "Philippines", period: "2025", desc: "Providing support to a community of young social entrepreneurs on Roxas Island, in the development of community-resilience projects and school-nutrition initiatives.", partner: "" },
  { country: "Ecuador", period: "2025", desc: "Capacity-building for resilient communities in rural areas of Ecuador.", partner: "German Cooperation" },
  { country: "Southern Africa", period: "2021–2025", desc: "ULA methodology incorporated into the One Million Ubuntu Leaders project, developed by the NGO Miet Africa in partnership with the Ministries of Education of the SADC countries.", partner: "MIET Africa" },
  { country: "World Bank", period: "2025", desc: "Methodology used in the training programs of the Vice Presidency for Ethics and Internal Justice of the World Bank Group.", partner: "World Bank Group" },
  { country: "MARS 2030", period: "2022–2025", desc: "Methodology chosen for the project reflecting on the future of humanity on Mars.", partner: "Virtual Educa" },
  { country: "Corporate", period: "2022–2025", desc: "Methodology used to strengthen relations with the most isolated communities, within the scope of Corporate Social Responsibility.", partner: "CENS / Grupo EPM" },
];

export function NetworkUnveiledReach() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.55 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Compass className="h-5 w-5 text-primary" />
        <h2 className="font-display text-2xl font-semibold text-foreground">Unveiled Reach</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {projects.map((p, i) => (
          <motion.div
            key={`${p.country}-${i}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: i * 0.03 }}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-display text-xs font-semibold text-foreground">{p.country}</h4>
              <span className="text-[10px] text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">{p.period}</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">{p.desc}</p>
            {p.partner && (
              <span className="inline-block mt-2 text-[10px] text-foreground/60 border border-border rounded px-1.5 py-0.5">{p.partner}</span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
