import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaFormats() {
  const { tx } = useI18n();

  const formats = [
    { acronym: "ALUY", title: tx("Academia de Líderes Ubuntu Year", "Ubuntu Leaders Academy Year"), duration: tx("10 fins de semana residenciais", "10 residential weekends"), frequency: tx("Mensal", "Monthly"), participants: "60–70" },
    { acronym: "ALUSEM", title: tx("Academia de Líderes Ubuntu Semester", "Ubuntu Leaders Academy Semester"), duration: tx("6 fins de semana residenciais", "6 residential weekends"), frequency: tx("Mensal", "Monthly"), participants: "60–70" },
    { acronym: "ALUW", title: tx("Academia de Líderes Ubuntu Week", "Ubuntu Leaders Academy Week"), duration: tx("1 semana (5 dias)", "1 week (5 days)"), frequency: tx("Diária", "Daily"), participants: "30–40" },
    { acronym: "ALUD", title: tx("Academia de Líderes Ubuntu Day", "Ubuntu Leaders Academy Day"), duration: tx("1 dia", "1 day"), frequency: "—", participants: tx("Variável", "Variable") },
    { acronym: "FA+ALU", title: tx("Formação de Animadores e Academia de Líderes Ubuntu", "Facilitator Training & Ubuntu Leaders Academy"), duration: "2 + 5 " + tx("dias", "days"), frequency: "—", participants: "20 + 40" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Formatos", "Formats")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Formatos", "Formats") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <LayoutGrid className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Academia de Líderes Ubuntu</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">{tx("Formatos", "Formats")}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          {tx(
            "Este projeto pode adotar diferentes formatos, podendo variar na sua duração, periodicidade, público-alvo e unidades formativas.",
            "This project can adopt different formats, varying in duration, frequency, target audience and training units."
          )}
        </p>
        <div className="space-y-4">
          {formats.map((f, i) => (
            <motion.div key={f.acronym} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.07 }} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary font-display">{f.acronym}</span>
                <h3 className="font-display text-sm font-semibold text-foreground">{f.title}</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">{tx("Duração", "Duration")}</p>
                  <p className="text-sm text-foreground font-medium">{f.duration}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">{tx("Periodicidade", "Frequency")}</p>
                  <p className="text-sm text-foreground font-medium">{f.frequency}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">{tx("Participantes", "Participants")}</p>
                  <p className="text-sm text-foreground font-medium">{f.participants}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
