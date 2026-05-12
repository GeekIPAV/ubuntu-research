import { motion } from "framer-motion";
import { ScrollText, Heart, Handshake, Eye, Shield, Sparkles, Users } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/hooks/use-site-content";
import { useI18n } from "@/hooks/use-i18n";

const valueIcons = [Heart, Handshake, Shield, Eye, Sparkles, Users];
const defaultValues = [
  { key: "manifesto.val.1", icon: 0, titlePt: "Empatia", titleEn: "Empathy", textPt: "Colocar-se no lugar do outro, reconhecendo as suas emoções, necessidades e perspetivas.", textEn: "Putting oneself in another's place, recognising their emotions, needs and perspectives." },
  { key: "manifesto.val.2", icon: 1, titlePt: "Cooperação", titleEn: "Cooperation", textPt: "Trabalhar em conjunto para objetivos comuns, valorizando a contribuição de cada pessoa.", textEn: "Working together towards common goals, valuing each person's contribution." },
  { key: "manifesto.val.3", icon: 2, titlePt: "Responsabilidade", titleEn: "Responsibility", textPt: "Assumir o compromisso de agir de forma ética e orientada para o bem da comunidade.", textEn: "Committing to act ethically and for the good of the community." },
  { key: "manifesto.val.4", icon: 3, titlePt: "Respeito", titleEn: "Respect", textPt: "Reconhecer a dignidade inerente a cada ser humano, independentemente das diferenças.", textEn: "Recognising the inherent dignity of every human being, regardless of differences." },
  { key: "manifesto.val.5", icon: 4, titlePt: "Excelência", titleEn: "Excellence", textPt: "Procurar continuamente o melhor de si, com humildade e determinação.", textEn: "Continuously seeking the best in oneself, with humility and determination." },
  { key: "manifesto.val.6", icon: 5, titlePt: "Comunidade", titleEn: "Community", textPt: "\"Eu sou porque nós somos\" — a consciência de que a nossa humanidade se constrói na relação com os outros.", textEn: "\"I am because we are\" — the awareness that our humanity is built in relationship with others." },
];

export default function AcademiaManifesto() {
  const { t, save } = useSiteContent();
  const { tx } = useI18n();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Manifesto Ubuntu", "Ubuntu Manifesto")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: "Manifesto" }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <ScrollText className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Academia de Líderes Ubuntu</span>
        </div>

        <EditableText
          value={t("manifesto.title", tx("Manifesto Ubuntu", "Ubuntu Manifesto"))}
          onSave={(v) => save("manifesto.title", v)}
          as="h1"
          className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6"
        />

        <blockquote className="border-l-4 border-primary pl-6 my-8">
          <EditableText
            value={t("manifesto.quote", tx("\"Eu só posso ser pessoa através de outras pessoas.\"", "\"I can only be a person through other people.\""))}
            onSave={(v) => save("manifesto.quote", v)}
            as="p"
            className="text-xl italic text-foreground/90 leading-relaxed"
          />
          <footer className="mt-2 text-sm text-muted-foreground">— {tx("Provérbio Ubuntu", "Ubuntu Proverb")}</footer>
        </blockquote>

        <div className="space-y-10">
          <section>
            <EditableText
              value={t("manifesto.philosophy.title", tx("A Filosofia Ubuntu", "The Ubuntu Philosophy"))}
              onSave={(v) => save("manifesto.philosophy.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <EditableText
              value={t("manifesto.philosophy.text", tx(
                "A filosofia Ubuntu assenta no princípio da interdependência: a nossa humanidade constrói-se na relação com os outros e o bem-estar individual está indissociavelmente ligado ao bem-estar coletivo. Ubuntu é mais do que um conceito — é uma forma de estar no mundo, que reconhece a dignidade inerente a cada ser humano e a responsabilidade partilhada de construir comunidades mais justas.",
                "The Ubuntu philosophy is based on the principle of interdependence: our humanity is built in relationship with others and individual well-being is inseparably linked to collective well-being. Ubuntu is more than a concept — it is a way of being in the world that recognises the inherent dignity of every human being and the shared responsibility to build more just communities."
              ))}
              onSave={(v) => save("manifesto.philosophy.text", v)}
              as="p"
              multiline
              className="text-foreground/90 leading-relaxed"
            />
          </section>

          <section>
            <EditableText
              value={t("manifesto.mission.title", tx("Missão", "Mission"))}
              onSave={(v) => save("manifesto.mission.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <EditableText
              value={t("manifesto.mission.text", tx(
                "Contribuir para a descoberta do sentido e propósito das crianças, jovens e dos seus educadores e, por meio disso, para a capacitação de novas lideranças ao serviço da comunidade.",
                "To contribute to helping children, young people and their educators discover meaning and purpose, and through this, to develop new leaders in service of the community."
              ))}
              onSave={(v) => save("manifesto.mission.text", v)}
              as="p"
              multiline
              className="text-foreground/90 leading-relaxed"
            />
          </section>

          <section>
            <EditableText
              value={t("manifesto.vision.title", tx("Visão", "Vision"))}
              onSave={(v) => save("manifesto.vision.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <EditableText
              value={t("manifesto.vision.text", tx(
                "Um mundo onde cada jovem descobre o seu propósito e se torna agente de transformação positiva na sua comunidade, construindo pontes entre culturas, gerações e perspetivas — inspirado pelo espírito Ubuntu de humanidade partilhada.",
                "A world where every young person discovers their purpose and becomes an agent of positive change in their community, building bridges between cultures, generations and perspectives — inspired by the Ubuntu spirit of shared humanity."
              ))}
              onSave={(v) => save("manifesto.vision.text", v)}
              as="p"
              multiline
              className="text-foreground/90 leading-relaxed"
            />
          </section>

          <section>
            <EditableText
              value={t("manifesto.values.title", tx("Os Nossos Valores", "Our Values"))}
              onSave={(v) => save("manifesto.values.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <EditableText
              value={t("manifesto.values.intro", tx(
                "Os valores Ubuntu são os pilares que orientam toda a ação da Academia. São vividos e praticados em cada momento do percurso formativo.",
                "Ubuntu values are the pillars that guide all the Academy's work. They are lived and practised at every stage of the training journey."
              ))}
              onSave={(v) => save("manifesto.values.intro", v)}
              as="p"
              multiline
              className="text-foreground/90 leading-relaxed mb-6"
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {defaultValues.map((value, i) => {
                const Icon = valueIcons[value.icon];
                return (
                  <motion.div key={value.key} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: i * 0.07 }} className="rounded-xl border border-border bg-card p-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-4"><Icon className="h-5 w-5" /></div>
                    <EditableText
                      value={t(value.key + ".title", tx(value.titlePt, value.titleEn))}
                      onSave={(v) => save(value.key + ".title", v)}
                      as="h3"
                      className="font-display text-base font-semibold text-foreground mb-2"
                    />
                    <EditableText
                      value={t(value.key + ".text", tx(value.textPt, value.textEn))}
                      onSave={(v) => save(value.key + ".text", v)}
                      as="p"
                      multiline
                      className="text-sm text-muted-foreground leading-relaxed"
                    />
                  </motion.div>
                );
              })}
            </div>
          </section>

          <section>
            <EditableText
              value={t("manifesto.ipav.title", tx("Promotor — IPAV", "Promoter — IPAV"))}
              onSave={(v) => save("manifesto.ipav.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <EditableText
              value={t("manifesto.ipav.text", tx(
                "A Academia de Líderes Ubuntu é desenvolvida pelo IPAV — Instituto Padre António Vieira, uma instituição dedicada à promoção do desenvolvimento humano integral e ao serviço das comunidades mais vulneráveis.",
                "The Ubuntu Leaders Academy is developed by IPAV — Instituto Padre António Vieira, an institution dedicated to promoting integral human development and serving the most vulnerable communities."
              ))}
              onSave={(v) => save("manifesto.ipav.text", v)}
              as="p"
              multiline
              className="text-foreground/90 leading-relaxed"
            />
          </section>
        </div>
      </motion.div>
    </div>
  );
}
