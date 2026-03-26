import { motion } from "framer-motion";
import { ScrollText, Heart, Handshake, Eye, Shield, Sparkles, Users } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaManifesto() {
  const { tx } = useI18n();

  const values = [
    { icon: Heart, title: tx("Empatia", "Empathy"), text: tx("Colocar-se no lugar do outro, reconhecendo as suas emoções, necessidades e perspetivas.", "Putting oneself in another's place, recognising their emotions, needs and perspectives.") },
    { icon: Handshake, title: tx("Cooperação", "Cooperation"), text: tx("Trabalhar em conjunto para objetivos comuns, valorizando a contribuição de cada pessoa.", "Working together towards common goals, valuing each person's contribution.") },
    { icon: Shield, title: tx("Responsabilidade", "Responsibility"), text: tx("Assumir o compromisso de agir de forma ética e orientada para o bem da comunidade.", "Committing to act ethically and for the good of the community.") },
    { icon: Eye, title: tx("Respeito", "Respect"), text: tx("Reconhecer a dignidade inerente a cada ser humano, independentemente das diferenças.", "Recognising the inherent dignity of every human being, regardless of differences.") },
    { icon: Sparkles, title: tx("Excelência", "Excellence"), text: tx("Procurar continuamente o melhor de si, com humildade e determinação.", "Continuously seeking the best in oneself, with humility and determination.") },
    { icon: Users, title: tx("Comunidade", "Community"), text: tx("\"Eu sou porque nós somos\" — a consciência de que a nossa humanidade se constrói na relação com os outros.", "\"I am because we are\" — the awareness that our humanity is built in relationship with others.") },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Manifesto Ubuntu", "Ubuntu Manifesto")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: "Manifesto" }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <ScrollText className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Academia de Líderes Ubuntu</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6">
          {tx("Manifesto Ubuntu", "Ubuntu Manifesto")}
        </h1>

        <blockquote className="border-l-4 border-primary pl-6 my-8">
          <p className="text-xl italic text-foreground/90 leading-relaxed">
            {tx("\"Eu só posso ser pessoa através de outras pessoas.\"", "\"I can only be a person through other people.\"")}
          </p>
          <footer className="mt-2 text-sm text-muted-foreground">— {tx("Provérbio Ubuntu", "Ubuntu Proverb")}</footer>
        </blockquote>

        <div className="space-y-10">
          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">{tx("A Filosofia Ubuntu", "The Ubuntu Philosophy")}</h2>
            <p className="text-foreground/90 leading-relaxed">
              {tx(
                "A filosofia Ubuntu assenta no princípio da interdependência: a nossa humanidade constrói-se na relação com os outros e o bem-estar individual está indissociavelmente ligado ao bem-estar coletivo. Ubuntu é mais do que um conceito — é uma forma de estar no mundo, que reconhece a dignidade inerente a cada ser humano e a responsabilidade partilhada de construir comunidades mais justas.",
                "The Ubuntu philosophy is based on the principle of interdependence: our humanity is built in relationship with others and individual well-being is inseparably linked to collective well-being. Ubuntu is more than a concept — it is a way of being in the world that recognises the inherent dignity of every human being and the shared responsibility to build more just communities."
              )}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">{tx("Missão", "Mission")}</h2>
            <p className="text-foreground/90 leading-relaxed">
              {tx(
                "Contribuir para a descoberta do sentido e propósito das crianças, jovens e dos seus educadores e, por meio disso, para a capacitação de novas lideranças ao serviço da comunidade.",
                "To contribute to helping children, young people and their educators discover meaning and purpose, and through this, to develop new leaders in service of the community."
              )}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">{tx("Visão", "Vision")}</h2>
            <p className="text-foreground/90 leading-relaxed">
              {tx(
                "Um mundo onde cada jovem descobre o seu propósito e se torna agente de transformação positiva na sua comunidade, construindo pontes entre culturas, gerações e perspetivas — inspirado pelo espírito Ubuntu de humanidade partilhada.",
                "A world where every young person discovers their purpose and becomes an agent of positive change in their community, building bridges between cultures, generations and perspectives — inspired by the Ubuntu spirit of shared humanity."
              )}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">{tx("Os Nossos Valores", "Our Values")}</h2>
            <p className="text-foreground/90 leading-relaxed mb-6">
              {tx(
                "Os valores Ubuntu são os pilares que orientam toda a ação da Academia. São vividos e praticados em cada momento do percurso formativo.",
                "Ubuntu values are the pillars that guide all the Academy's work. They are lived and practised at every stage of the training journey."
              )}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {values.map((value, i) => (
                <motion.div key={value.title} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: i * 0.07 }} className="rounded-xl border border-border bg-card p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-4"><value.icon className="h-5 w-5" /></div>
                  <h3 className="font-display text-base font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.text}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">{tx("Promotor — IPAV", "Promoter — IPAV")}</h2>
            <p className="text-foreground/90 leading-relaxed">
              {tx(
                <>A Academia de Líderes Ubuntu é desenvolvida pelo <strong>IPAV — Instituto Padre António Vieira</strong>, uma instituição dedicada à promoção do desenvolvimento humano integral e ao serviço das comunidades mais vulneráveis.</>,
                <>The Ubuntu Leaders Academy is developed by <strong>IPAV — Instituto Padre António Vieira</strong>, an institution dedicated to promoting integral human development and serving the most vulnerable communities.</>
              )}
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
