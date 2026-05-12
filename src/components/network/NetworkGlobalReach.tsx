import { motion } from "framer-motion";

const stats = [
  { value: "+130 000", label: "Individuals reached" },
  { value: "+6 000", label: "Qualified trainers" },
  { value: "190", label: "Countries represented" },
  { value: "35", label: "Countries with partners" },
];

const regionData = [
  { region: "Europe (11)", countries: "Portugal, Spain, Germany, Belgium, Poland, Austria, Finland, Czechia, United Kingdom, Italy and Greece" },
  { region: "Africa (13)", countries: "Guinea-Bissau, Cape Verde, Senegal, São Tomé e Príncipe, Zimbabwe, Mozambique, South Africa, Kenya, Uganda, South Sudan, Nigeria, Zambia and Morocco" },
  { region: "América (8)", countries: "Brazil, Colombia, Peru, Venezuela, Argentina, Ecuador, Mexico and United States of America" },
  { region: "Asia & Middle East (4)", countries: "Jordan, East Timor, Philippines and Cambodia" },
];

const legendItems = [
  { color: "bg-amber-400", label: "Countries with local implementation partners (27)" },
  { color: "bg-orange-500", label: "Other countries where training sessions were held (4)" },
  { color: "bg-rose-500", label: "Missions in preparation (4)" },
  { color: "bg-blue-500", label: "Countries represented in online editions (76)" },
  { color: "bg-teal-200", label: "Countries represented at the \"Ubuntu United Nations\" (190)" },
];

export function NetworkGlobalReach() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
    >
      <h2 className="font-display text-2xl font-semibold text-foreground mb-6">Global Reach</h2>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center">
            <div className="font-display text-2xl font-bold text-primary">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-6">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${item.color} shrink-0`} />
            <span className="text-xs text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>

      {/* 35 countries */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">
          35 Countries with Implementation Partners
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {regionData.map((r) => (
            <div key={r.region} className="rounded-lg border border-border bg-muted/30 p-4">
              <h4 className="font-display text-sm font-semibold text-foreground mb-2">{r.region}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{r.countries}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
