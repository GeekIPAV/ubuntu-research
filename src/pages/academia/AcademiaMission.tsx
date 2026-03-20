import { motion } from "framer-motion";
import { Target } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

export default function AcademiaMission() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Missão e Visão" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Missão" }]} />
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
              Contribuir para a descoberta do sentido e propósito das crianças, jovens e dos seus
              educadores e, por meio disso, para a capacitação de novas lideranças ao serviço da
              comunidade. Desenvolver competências socioemocionais com uma forte base experiencial
              e relacional, tendo a escola e o seu universo educativo como espaço privilegiado de atuação.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Objetivos</h2>
            <div className="grid gap-4">
              {[
                {
                  title: "Capacitar Jovens e Educadores",
                  items: [
                    "Capacitar jovens enquanto agentes de transformação ao serviço das comunidades, promovendo o desenvolvimento integrado de competências, com enfoque nas capacidades para a liderança servidora.",
                    "Capacitar educadores que, reconhecendo o potencial de transformação do método Ubuntu, ajudem a disseminá-lo promovendo uma cultura de construção de pontes.",
                  ],
                },
                {
                  title: "Promover o Diálogo",
                  items: [
                    "Promover o diálogo entre e dentro das comunidades para a promoção da paz e construção da justiça, contribuindo para o desenvolvimento de sociedades mais inclusivas e resilientes.",
                  ],
                },
                {
                  title: "Desenvolver uma Ética do Cuidado",
                  items: [
                    "Desenvolver a ética do cuidado, focada na empatia, atenção e responsabilidade, considerando três dimensões: eu, eu-outro, eu-mundo.",
                  ],
                },
              ].map((group) => (
                <div key={group.title} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-display text-sm font-semibold text-foreground mb-2">
                    {group.title}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                        <span className="text-primary mt-1 shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Promotor — IPAV</h2>
            <p className="text-foreground/90 leading-relaxed">
              A ALU é desenvolvida pelo <strong>IPAV — Instituto Padre António Vieira</strong>, uma
              instituição dedicada à promoção do desenvolvimento humano integral e ao serviço
              das comunidades mais vulneráveis.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
