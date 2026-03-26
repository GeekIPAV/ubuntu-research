import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaNonFormalEducation() {
  const { tx } = useI18n();

  const kolbSteps = [
    { num: "1", title: tx("Experiência", "Experience"), question: tx("O que aconteceu?", "What happened?"), objective: tx("Viver uma determinada experiência.", "Live a particular experience.") },
    { num: "2", title: tx("Reflexão", "Reflection"), question: tx("O que senti?", "What did I feel?"), objective: tx("Refletir e partilhar como se viveu a experiência.", "Reflect and share how the experience was lived.") },
    { num: "3", title: tx("Generalização", "Generalisation"), question: tx("Porque aconteceu?", "Why did it happen?"), objective: tx("Sistematizar e aprender a partir da experiência.", "Systematise and learn from the experience.") },
    { num: "4", title: tx("Aplicação", "Application"), question: tx("O que vou fazer?", "What will I do?"), objective: tx("Compreender as implicações práticas e a sua aplicabilidade para a vida.", "Understand the practical implications and applicability to life.") },
  ];

  const referenceModels = [
    { title: tx("Líderes Ubuntu", "Ubuntu Leaders"), desc: tx("Através de filmes, documentários ou testemunhos, promove-se o conhecimento da vida de líderes de projeção mundial: Nelson Mandela, Martin Luther King, Malala, Madre Teresa de Calcutá, Desmond Tutu, Mahatma Gandhi.", "Through films, documentaries or testimonies, knowledge of the lives of world-renowned leaders is promoted: Nelson Mandela, Martin Luther King, Malala, Mother Teresa, Desmond Tutu, Mahatma Gandhi.") },
    { title: tx("Líderes Comunitários", "Community Leaders"), desc: tx("A presença de líderes comunitários que, ao partilharem as suas histórias de vida, demonstram como é possível ser veículo de mudança.", "The presence of community leaders who, by sharing their life stories, demonstrate how one can be a vehicle for change.") },
    { title: tx("Participantes", "Participants"), desc: tx("Através do personal storytelling e de dinâmicas de reflexão, trabalha-se em cada participante a consciência de que o seu próprio caminho pode ser uma importante fonte de inspiração.", "Through personal storytelling and reflection dynamics, each participant develops the awareness that their own journey can be an important source of inspiration.") },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Educação Não-Formal", "Non-Formal Education")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Educação Não-Formal", "Non-Formal Education") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{tx("Metodologia", "Methodology")}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">{tx("Educação Não-Formal", "Non-Formal Education")}</h1>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 mb-10">
          <p className="text-sm italic text-foreground/80 leading-relaxed">{tx("\"Diga-me e eu esquecerei. Mostre-me e eu posso lembrar. Envolva-me e eu vou entender.\"", "\"Tell me and I will forget. Show me and I may remember. Involve me and I will understand.\"")}</p>
          <p className="text-xs text-muted-foreground mt-2">— {tx("Provérbio Chinês", "Chinese Proverb")}</p>
        </div>

        <div className="space-y-6 text-foreground/90 leading-relaxed mb-12">
          <p>{tx("A Academia de Líderes Ubuntu é um programa de educação não-formal que assume um modelo pedagógico centrado nos participantes, através de uma abordagem participativa e experiencial. Assente numa metodologia profundamente relacional, a educação não-formal está em total sintonia com os princípios da filosofia Ubuntu.", "The Ubuntu Leaders Academy is a non-formal education programme with a participant-centred pedagogical model, through a participatory and experiential approach. Based on a deeply relational methodology, non-formal education is in complete harmony with Ubuntu philosophy principles.")}</p>
          <p>{tx("Promovem-se as competências socioemocionais com impacto transversal na vida dos participantes. Valoriza-se a aprendizagem entre pares, os tempos de reflexão individual, os momentos de partilha, o respeito, a cooperação e o trabalho de equipa.", "Socio-emotional competencies with cross-cutting impact on participants' lives are promoted. Peer learning, individual reflection time, sharing moments, respect, cooperation and teamwork are valued.")}</p>
        </div>

        <h2 className="font-display text-xl font-semibold text-foreground mb-2">{tx("Aprendizagem Experiencial", "Experiential Learning")}</h2>
        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{tx("David Kolb teorizou o \"Ciclo de Aprendizagem Experiencial\", valorizando a aprendizagem que decorre da experiência.", "David Kolb theorised the \"Experiential Learning Cycle\", valuing learning that arises from experience.")}</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {kolbSteps.map((step, i) => (
            <motion.div key={step.num} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.07 }} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-sm font-bold">{step.num}</div>
                <h3 className="font-display text-sm font-semibold text-foreground">{step.title}</h3>
              </div>
              <p className="text-xs text-primary font-medium mb-1 italic">{step.question}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.objective}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="font-display text-xl font-semibold text-foreground mb-5">{tx("Aprendizagem por Modelos de Referência", "Learning through Role Models")}</h2>
        <div className="space-y-4">
          {referenceModels.map((model, i) => (
            <motion.div key={model.title} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: i * 0.08 }} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-display text-sm font-semibold text-foreground mb-1">{model.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{model.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
