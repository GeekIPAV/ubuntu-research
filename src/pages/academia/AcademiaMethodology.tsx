import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaMethodology() {
  const { tx } = useI18n();

  const phases = [
    { number: "01", title: tx("Autoconhecimento", "Self-awareness"), desc: tx("O líder Ubuntu começa por se conhecer a si próprio — as suas forças, fragilidades, emoções e valores. Esta fase promove a introspeção e o desenvolvimento da inteligência emocional.", "The Ubuntu leader begins by knowing themselves — their strengths, weaknesses, emotions and values. This phase promotes introspection and emotional intelligence development.") },
    { number: "02", title: tx("Autoconfiança", "Self-confidence"), desc: tx("Com base no autoconhecimento, o jovem desenvolve confiança nas suas capacidades e aprende a expressar-se com autenticidade e assertividade.", "Building on self-awareness, the young person develops confidence in their abilities and learns to express themselves with authenticity and assertiveness.") },
    { number: "03", title: tx("Resiliência", "Resilience"), desc: tx("O participante aprende a lidar com a adversidade, a recuperar de situações difíceis e a transformar desafios em oportunidades de crescimento pessoal.", "The participant learns to cope with adversity, recover from difficult situations and transform challenges into opportunities for personal growth.") },
    { number: "04", title: tx("Empatia", "Empathy"), desc: tx("A empatia é cultivada através do reconhecimento da dignidade e do valor do outro. O jovem aprende a escutar ativamente e a valorizar a diversidade de perspetivas.", "Empathy is cultivated through recognising the dignity and worth of others. Young people learn to listen actively and value diverse perspectives.") },
    { number: "05", title: tx("Serviço", "Service"), desc: tx("O líder Ubuntu assume a responsabilidade de servir a sua comunidade, desenvolvendo e implementando projetos de impacto social positivo como culminar do seu percurso.", "The Ubuntu leader takes on the responsibility of serving their community, developing and implementing positive social impact projects as the culmination of their journey.") },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Metodologia", "Methodology")} description={tx("As 5 fases da metodologia Ubuntu", "The 5 phases of the Ubuntu methodology")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Metodologia", "Methodology") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Compass className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Academia de Líderes Ubuntu</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">{tx("Metodologia Ubuntu", "Ubuntu Methodology")}</h1>
        <p className="text-lg text-foreground/90 leading-relaxed mb-4">
          {tx(
            "A metodologia Ubuntu é um percurso de desenvolvimento de competências socioemocionais estruturado em cinco pilares progressivos. Cada pilar constrói sobre o anterior, conduzindo o jovem desde o autoconhecimento até ao serviço à comunidade.",
            "The Ubuntu methodology is a journey of socio-emotional competency development structured in five progressive pillars. Each pillar builds on the previous one, guiding young people from self-awareness to community service."
          )}
        </p>
        <p className="text-foreground/80 leading-relaxed mb-10">
          {tx(
            "A metodologia tem impactos importantes no incremento de competências socioemocionais, fundamentais no sucesso educativo. O programa é inovador e testado em diversos contextos nacionais e internacionais.",
            "The methodology has significant impact on developing socio-emotional competencies, essential for educational success. The programme is innovative and tested in diverse national and international contexts."
          )}
        </p>
        <div className="space-y-6">
          {phases.map((phase, i) => (
            <motion.div key={phase.number} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex gap-5 rounded-xl border border-border bg-card p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-lg font-bold">{phase.number}</div>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground mb-1">{phase.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{phase.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
