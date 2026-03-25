import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const kolbSteps = [
  { num: "1", title: "Experiência", question: "O que aconteceu?", objective: "Viver uma determinada experiência." },
  { num: "2", title: "Reflexão", question: "O que senti?", objective: "Refletir e partilhar como se viveu a experiência (sentimentos, pensamentos, comportamentos)." },
  { num: "3", title: "Generalização", question: "Porque aconteceu?", objective: "Sistematizar e aprender a partir da experiência." },
  { num: "4", title: "Aplicação", question: "O que vou fazer?", objective: "Compreender as implicações práticas e a sua aplicabilidade para a vida." },
];

const referenceModels = [
  { title: "Líderes Ubuntu", desc: "Através de filmes, documentários ou testemunhos, promove-se o conhecimento da vida de líderes de projeção mundial: Nelson Mandela, Martin Luther King, Malala, Madre Teresa de Calcutá, Desmond Tutu, Mahatma Gandhi." },
  { title: "Líderes Comunitários", desc: "A presença de líderes comunitários que, ao partilharem as suas histórias de vida, demonstram como é possível ser veículo de mudança mesmo em contextos difíceis e exigentes." },
  { title: "Participantes", desc: "Através do personal storytelling e de dinâmicas de reflexão, trabalha-se em cada participante a consciência de que o seu próprio caminho pode ser uma importante fonte de inspiração para os outros." },
];

export default function AcademiaNonFormalEducation() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Educação Não-Formal" description="Metodologia de educação não-formal da Academia de Líderes Ubuntu." />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Educação Não-Formal" }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Metodologia
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Educação Não-Formal
        </h1>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 mb-10">
          <p className="text-sm italic text-foreground/80 leading-relaxed">
            "Diga-me e eu esquecerei. Mostre-me e eu posso lembrar. Envolva-me e eu vou entender."
          </p>
          <p className="text-xs text-muted-foreground mt-2">— Provérbio Chinês</p>
        </div>

        <div className="space-y-6 text-foreground/90 leading-relaxed mb-12">
          <p>
            A Academia de Líderes Ubuntu é um programa de educação não-formal que assume um modelo
            pedagógico centrado nos participantes, através de uma abordagem <strong>participativa e experiencial</strong>.
            Assente numa metodologia profundamente <strong>relacional</strong>, a educação não-formal está em total
            sintonia com os princípios da filosofia Ubuntu.
          </p>
          <p>
            Promovem-se as competências socioemocionais com impacto transversal na vida dos participantes.
            Durante a formação, valoriza-se a aprendizagem entre pares, os tempos de reflexão individual,
            os momentos de partilha, o respeito, a cooperação e o trabalho de equipa.
          </p>
          <p>
            O programa formativo é flexível, adaptável e está em constante avaliação, sempre com grande
            atenção e foco nos participantes e valorizando as <strong>aprendizagens para a vida</strong>.
            Assume uma abordagem não hierárquica entre animador e participante, devolvendo a cada um a
            responsabilidade e autonomia na construção do seu próprio processo formativo.
          </p>
        </div>

        {/* Aprendizagem Experiencial */}
        <h2 className="font-display text-xl font-semibold text-foreground mb-2">Aprendizagem Experiencial</h2>
        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
          David Kolb teorizou o "Ciclo de Aprendizagem Experiencial", valorizando a aprendizagem que
          decorre da experiência com a consequente atribuição de significado ao que é vivido.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {kolbSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.07 }}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-sm font-bold">
                  {step.num}
                </div>
                <h3 className="font-display text-sm font-semibold text-foreground">{step.title}</h3>
              </div>
              <p className="text-xs text-primary font-medium mb-1 italic">{step.question}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.objective}</p>
            </motion.div>
          ))}
        </div>

        {/* Modelos de Referência */}
        <h2 className="font-display text-xl font-semibold text-foreground mb-5">Aprendizagem por Modelos de Referência</h2>
        <p className="text-sm text-muted-foreground mb-5 leading-relaxed max-w-2xl">
          "Nada é tão contagioso como o exemplo" — Rochefoucauld. A ALU atribui grande relevância à
          aprendizagem por modelos de referência, acreditando no poder que um exemplo de vida pode ter.
        </p>
        <div className="space-y-4">
          {referenceModels.map((model, i) => (
            <motion.div
              key={model.title}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-display text-sm font-semibold text-foreground mb-1">{model.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{model.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
