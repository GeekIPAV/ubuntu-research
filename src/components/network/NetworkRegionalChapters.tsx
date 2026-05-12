import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/hooks/use-i18n";

const chapters = [
  { name: { pt: "África", en: "Africa" }, url: "/rede/africa", color: "#E07B39" },
  { name: { pt: "América Latina", en: "Latin America" }, url: "/rede/latam", color: "#E8A838" },
  { name: { pt: "Europa", en: "Europe" }, url: "/rede/europa", color: "#3B82F6" },
  { name: { pt: "Ásia-Pacífico", en: "Asia-Pacific" }, url: "/rede/asia", color: "#10B981" },
  { name: { pt: "América do Norte", en: "North America" }, url: "/rede/america-do-norte", color: "#8B5CF6" },
];

export function NetworkRegionalChapters() {
  const { tx } = useI18n();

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
        <p className="text-sm text-foreground/80 leading-relaxed mb-6">
          {tx(
            "Os Regional Chapters desempenham um papel operacional central e indispensável. Autónomos na sua governação interna, são a ponte com os UGN Fellows, garantindo coerência e qualidade.",
            "Regional Chapters play a central and indispensable operational role. Being autonomous in their internal governance, they are the bridge with the UGN Fellows, ensuring coherence and quality."
          )}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {chapters.map((ch) => (
            <Link
              key={ch.url}
              to={ch.url}
              className="rounded-lg border border-border bg-muted/30 p-3 text-center hover:shadow-md transition-all group"
            >
              <div
                className="w-3 h-3 rounded-full mx-auto mb-2"
                style={{ backgroundColor: ch.color }}
              />
              <span className="font-display text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                {tx(ch.name.pt, ch.name.en)}
              </span>
              <span className="block text-[10px] text-muted-foreground mt-0.5">Chapter</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
