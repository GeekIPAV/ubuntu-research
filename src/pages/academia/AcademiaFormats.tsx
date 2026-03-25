import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const formats = [
  {
    acronym: "ALUY",
    title: "Academia de Líderes Ubuntu Year",
    duration: "10 fins de semana residenciais",
    frequency: "Mensal",
    participants: "60–70",
  },
  {
    acronym: "ALUSEM",
    title: "Academia de Líderes Ubuntu Semester",
    duration: "6 fins de semana residenciais",
    frequency: "Mensal",
    participants: "60–70",
  },
  {
    acronym: "ALUW",
    title: "Academia de Líderes Ubuntu Week",
    duration: "1 semana (5 dias)",
    frequency: "Diária",
    participants: "30–40",
  },
  {
    acronym: "ALUD",
    title: "Academia de Líderes Ubuntu Day",
    duration: "1 dia",
    frequency: "—",
    participants: "Variável",
  },
  {
    acronym: "FA+ALU",
    title: "Formação de Animadores e Academia de Líderes Ubuntu",
    duration: "2 + 5 dias",
    frequency: "—",
    participants: "20 + 40",
  },
];

export default function AcademiaFormats() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Formatos" description="Os diferentes formatos da Academia de Líderes Ubuntu." />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Formatos" }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <LayoutGrid className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Formatos
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          Este projeto pode adotar diferentes formatos, podendo variar na sua duração, periodicidade,
          público-alvo e unidades formativas. Dado ser uma proposta modular, a escolha do formato
          dependerá da disponibilidade de tempo e recursos, das necessidades do contexto e dos
          objetivos estabelecidos.
        </p>

        <div className="space-y-4">
          {formats.map((f, i) => (
            <motion.div
              key={f.acronym}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.07 }}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary font-display">
                  {f.acronym}
                </span>
                <h3 className="font-display text-sm font-semibold text-foreground">{f.title}</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">Duração</p>
                  <p className="text-sm text-foreground font-medium">{f.duration}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">Periodicidade</p>
                  <p className="text-sm text-foreground font-medium">{f.frequency}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">Participantes</p>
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
