import { motion } from "framer-motion";
import { Compass } from "lucide-react";

const phases = [
  {
    number: "01",
    title: "Autoconhecimento",
    desc: "O líder Ubuntu começa por se conhecer a si próprio — as suas forças, fragilidades, emoções e valores. Esta fase promove a introspeção e o desenvolvimento da inteligência emocional.",
  },
  {
    number: "02",
    title: "Autoconfiança",
    desc: "Com base no autoconhecimento, o jovem desenvolve confiança nas suas capacidades e aprende a expressar-se com autenticidade e assertividade.",
  },
  {
    number: "03",
    title: "Conhecer o Outro",
    desc: "A empatia é cultivada através do reconhecimento da dignidade e do valor do outro. O jovem aprende a escutar ativamente e a valorizar a diversidade.",
  },
  {
    number: "04",
    title: "Confiar no Outro",
    desc: "Relações de confiança são construídas através da cooperação, da vulnerabilidade partilhada e do respeito mútuo.",
  },
  {
    number: "05",
    title: "Servir o Outro",
    desc: "O líder Ubuntu assume a responsabilidade de servir a sua comunidade, desenvolvendo e implementando projetos de impacto social positivo.",
  },
];

export default function AcademiaMethodology() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Compass className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Metodologia Ubuntu
        </h1>

        <p className="text-lg text-foreground/90 leading-relaxed mb-10">
          A metodologia Ubuntu é um percurso de desenvolvimento pessoal e social estruturado em cinco
          fases progressivas. Cada fase constrói sobre a anterior, conduzindo o jovem desde o
          autoconhecimento até ao serviço à comunidade.
        </p>

        <div className="space-y-6">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-5 rounded-xl border border-border bg-card p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-lg font-bold">
                {phase.number}
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground mb-1">
                  {phase.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{phase.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
