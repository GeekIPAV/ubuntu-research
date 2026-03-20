import { motion } from "framer-motion";
import { ScrollText, Heart, Handshake, Eye, Shield, Sparkles, Users } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const values = [
  { icon: Heart, title: "Empatia", text: "Colocar-se no lugar do outro, reconhecendo as suas emoções, necessidades e perspetivas." },
  { icon: Handshake, title: "Cooperação", text: "Trabalhar em conjunto para objetivos comuns, valorizando a contribuição de cada pessoa." },
  { icon: Shield, title: "Responsabilidade", text: "Assumir o compromisso de agir de forma ética e orientada para o bem da comunidade." },
  { icon: Eye, title: "Respeito", text: "Reconhecer a dignidade inerente a cada ser humano, independentemente das diferenças." },
  { icon: Sparkles, title: "Excelência", text: "Procurar continuamente o melhor de si, com humildade e determinação." },
  { icon: Users, title: "Comunidade", text: "\"Eu sou porque nós somos\" — a consciência de que a nossa humanidade se constrói na relação com os outros." },
];

export default function AcademiaManifesto() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Manifesto Ubuntu" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Manifesto" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <ScrollText className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6">
          Manifesto Ubuntu
        </h1>

        {/* Filosofia */}
        <blockquote className="border-l-4 border-primary pl-6 my-8">
          <p className="text-xl italic text-foreground/90 leading-relaxed">
            "Eu só posso ser pessoa através de outras pessoas."
          </p>
          <footer className="mt-2 text-sm text-muted-foreground">— Provérbio Ubuntu</footer>
        </blockquote>

        <div className="space-y-10">
          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">A Filosofia Ubuntu</h2>
            <p className="text-foreground/90 leading-relaxed">
              A filosofia Ubuntu assenta no princípio da interdependência: a nossa humanidade constrói-se na
              relação com os outros e o bem-estar individual está indissociavelmente ligado ao bem-estar coletivo.
              Ubuntu é mais do que um conceito — é uma forma de estar no mundo, que reconhece a dignidade
              inerente a cada ser humano e a responsabilidade partilhada de construir comunidades mais justas.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Missão</h2>
            <p className="text-foreground/90 leading-relaxed">
              Contribuir para a descoberta do sentido e propósito das crianças, jovens e dos seus educadores e,
              por meio disso, para a capacitação de novas lideranças ao serviço da comunidade. Desenvolver
              competências socioemocionais com uma forte base experiencial e relacional, tendo a escola e o seu
              universo educativo como espaço privilegiado de atuação.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Visão</h2>
            <p className="text-foreground/90 leading-relaxed">
              Um mundo onde cada jovem descobre o seu propósito e se torna agente de transformação positiva
              na sua comunidade, construindo pontes entre culturas, gerações e perspetivas — inspirado pelo
              espírito Ubuntu de humanidade partilhada.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Os Nossos Valores</h2>
            <p className="text-foreground/90 leading-relaxed mb-6">
              Os valores Ubuntu são os pilares que orientam toda a ação da Academia. São vividos e praticados
              em cada momento do percurso formativo.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.07 }}
                  className="rounded-xl border border-border bg-card p-6 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-4">
                    <value.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.text}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Promotor — IPAV</h2>
            <p className="text-foreground/90 leading-relaxed">
              A Academia de Líderes Ubuntu é desenvolvida pelo <strong>IPAV — Instituto Padre António Vieira</strong>,
              uma instituição dedicada à promoção do desenvolvimento humano integral e ao serviço das comunidades
              mais vulneráveis.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
