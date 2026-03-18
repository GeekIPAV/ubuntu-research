import { motion } from "framer-motion";
import { Target } from "lucide-react";

export default function AcademiaMission() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Target className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6">
          Missão e Visão
        </h1>

        <div className="space-y-10">
          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Missão</h2>
            <p className="text-foreground/90 leading-relaxed">
              Desenvolver competências pessoais e sociais em jovens e educadores, promovendo uma
              liderança servidora e ética, capaz de gerar impacto positivo nas comunidades. Através
              de uma metodologia própria, inspirada na filosofia Ubuntu, procuramos formar cidadãos
              conscientes, empáticos e comprometidos com o bem comum.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Visão</h2>
            <p className="text-foreground/90 leading-relaxed">
              Ser uma referência global na formação de líderes com consciência social, contribuindo
              para comunidades mais justas, solidárias e sustentáveis. Acreditamos que cada jovem
              tem o potencial de ser um agente de mudança positiva no mundo.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Objetivos Estratégicos</h2>
            <div className="grid gap-4">
              {[
                {
                  title: "Formação de Líderes",
                  desc: "Capacitar jovens com ferramentas de autoconhecimento, comunicação e resolução de conflitos.",
                },
                {
                  title: "Transformação Educativa",
                  desc: "Apoiar escolas e educadores na implementação de práticas pedagógicas centradas no aluno.",
                },
                {
                  title: "Investigação Científica",
                  desc: "Produzir e disseminar conhecimento sobre liderança, educação e desenvolvimento social.",
                },
                {
                  title: "Impacto Comunitário",
                  desc: "Promover projetos de intervenção social liderados por jovens nas suas comunidades.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="font-display text-sm font-semibold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
