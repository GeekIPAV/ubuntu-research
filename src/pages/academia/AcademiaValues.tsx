import { motion } from "framer-motion";
import { Heart, Handshake, Eye, Shield, Sparkles, Users } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/hooks/use-site-content";
import { useI18n } from "@/hooks/use-i18n";

const icons = [Heart, Handshake, Shield, Eye, Sparkles, Users];

const defaultValues = [
  { key: "values.1", icon: 0, titlePt: "Empatia", titleEn: "Empathy", descPt: "Colocar-se no lugar do outro, reconhecendo as suas emoções, necessidades e perspetivas.", descEn: "Putting oneself in another's place, recognising their emotions, needs and perspectives." },
  { key: "values.2", icon: 1, titlePt: "Cooperação", titleEn: "Cooperation", descPt: "Trabalhar em conjunto para objetivos comuns, valorizando a contribuição de cada pessoa.", descEn: "Working together towards common goals, valuing each person's contribution." },
  { key: "values.3", icon: 2, titlePt: "Responsabilidade", titleEn: "Responsibility", descPt: "Assumir o compromisso de agir de forma ética e orientada para o bem da comunidade.", descEn: "Committing to act ethically and for the good of the community." },
  { key: "values.4", icon: 3, titlePt: "Respeito", titleEn: "Respect", descPt: "Reconhecer a dignidade inerente a cada ser humano, independentemente das diferenças.", descEn: "Recognising the inherent dignity of every human being, regardless of differences." },
  { key: "values.5", icon: 4, titlePt: "Excelência", titleEn: "Excellence", descPt: "Procurar continuamente o melhor de si, com humildade e determinação.", descEn: "Continuously seeking the best in oneself, with humility and determination." },
  { key: "values.6", icon: 5, titlePt: "Comunidade", titleEn: "Community", descPt: "\"Eu sou porque nós somos\" — a consciência de que a nossa humanidade se constrói na relação com os outros.", descEn: "\"I am because we are\" — the awareness that our humanity is built in relationship with others." },
];

export default function AcademiaValues() {
  const { t, save } = useSiteContent();
  const { tx } = useI18n();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Valores", "Values")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Valores", "Values") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Heart className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <EditableText
          value={t("values.title", tx("Valores", "Values"))}
          onSave={(v) => save("values.title", v)}
          as="h1"
          className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4"
        />

        <EditableText
          value={t("values.intro", tx(
            "Os valores Ubuntu são os pilares que orientam toda a ação da Academia. Estes valores são vividos e praticados em cada momento do percurso formativo.",
            "Ubuntu values are the pillars that guide all the Academy's work. These values are lived and practised at every stage of the training journey."
          ))}
          onSave={(v) => save("values.intro", v)}
          as="p"
          multiline
          className="text-lg text-foreground/90 leading-relaxed mb-10"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {defaultValues.map((value, i) => {
            const Icon = icons[value.icon];
            return (
              <motion.div
                key={value.key}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                className="rounded-xl border border-border bg-card p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <EditableText
                  value={t(value.key + ".title", tx(value.titlePt, value.titleEn))}
                  onSave={(v) => save(value.key + ".title", v)}
                  as="h3"
                  className="font-display text-base font-semibold text-foreground mb-2"
                />
                <EditableText
                  value={t(value.key + ".desc", tx(value.descPt, value.descEn))}
                  onSave={(v) => save(value.key + ".desc", v)}
                  as="p"
                  multiline
                  className="text-sm text-muted-foreground leading-relaxed"
                />
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
