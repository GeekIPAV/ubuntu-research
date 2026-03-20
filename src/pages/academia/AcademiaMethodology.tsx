import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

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
    title: "Resiliência",
    desc: "O participante aprende a lidar com a adversidade, a recuperar de situações difíceis e a transformar desafios em oportunidades de crescimento pessoal.",
  },
  {
    number: "04",
    title: "Empatia",
    desc: "A empatia é cultivada através do reconhecimento da dignidade e do valor do outro. O jovem aprende a escutar ativamente e a valorizar a diversidade de perspetivas.",
  },
  {
    number: "05",
    title: "Serviço",
    desc: "O líder Ubuntu assume a responsabilidade de servir a sua comunidade, desenvolvendo e implementando projetos de impacto social positivo como culminar do seu percurso.",
  },
];

export default function AcademiaMethodology() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Metodologia" description="As 7 fases da metodologia Ubuntu" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Metodologia" }]} />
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

        <p className="text-lg text-foreground/90 leading-relaxed mb-4">
          A metodologia Ubuntu é um percurso de desenvolvimento de competências socioemocionais
          estruturado em cinco pilares progressivos. Cada pilar constrói sobre o anterior,
          conduzindo o jovem desde o autoconhecimento até ao serviço à comunidade.
        </p>

        <p className="text-foreground/80 leading-relaxed mb-10">
          A metodologia tem impactos importantes no incremento de competências socioemocionais,
          fundamentais no sucesso educativo. O programa é inovador e testado em diversos contextos
          nacionais e internacionais, nos vários ciclos formativos: básico, secundário e superior.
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
