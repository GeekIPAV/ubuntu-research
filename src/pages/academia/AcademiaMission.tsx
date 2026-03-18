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
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Filosofia Ubuntu</h2>
            <p className="text-foreground/90 leading-relaxed">
              A filosofia Ubuntu assenta no princípio da interdependência: <em>"Eu só posso ser pessoa
              através de outras pessoas."</em> Esta visão reconhece que a nossa humanidade se constrói
              na relação com os outros e que o bem-estar individual está indissociavelmente ligado
              ao bem-estar coletivo.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Missão</h2>
            <p className="text-foreground/90 leading-relaxed">
              Acompanhar, facilitar, enriquecer e consolidar o desenvolvimento de cada participante
              enquanto líder ao serviço da comunidade, promovendo competências humanas e técnicas
              relevantes para o seu percurso de vida. Capacitar jovens com elevado potencial de
              liderança, provenientes de meios desafiantes ou que neles queiram trabalhar.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Visão</h2>
            <p className="text-foreground/90 leading-relaxed">
              Ser uma referência global na formação de líderes com consciência social, contribuindo
              para comunidades mais justas, solidárias e sustentáveis. Fortalecer a esperança e a
              motivação para intervir na sociedade e transformar a realidade.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Objetivos</h2>
            <div className="grid gap-4">
              {[
                {
                  title: "Competências Socioemocionais",
                  desc: "Desenvolver autoconhecimento, autoconfiança, resiliência, empatia e sentido de serviço.",
                },
                {
                  title: "Sucesso Educativo",
                  desc: "Promover o sucesso educativo através do desenvolvimento das competências e atitudes Ubuntu.",
                },
                {
                  title: "Cidadania Ativa",
                  desc: "Promover a educação para a cidadania, baseada numa ética do cuidado e na resolução de conflitos.",
                },
                {
                  title: "Construir Pontes",
                  desc: "Estimular uma cultura de gestão e resolução de conflitos baseada na capacidade de construir pontes entre pessoas e comunidades.",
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

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Promotor — IPAV</h2>
            <p className="text-foreground/90 leading-relaxed">
              A ALU é promovida pelo <strong>IPAV — Instituto Padre António Vieira</strong>, uma
              instituição dedicada à promoção do desenvolvimento humano integral e ao serviço
              das comunidades mais vulneráveis.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
