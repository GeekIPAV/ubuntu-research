import { motion } from "framer-motion";
import { Target } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/hooks/use-site-content";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaMission() {
  const { t, save } = useSiteContent();
  const { tx } = useI18n();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Missão e Visão", "Mission & Vision")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Missão", "Mission") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Target className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <EditableText
          value={t("mission.title", tx("Missão e Visão", "Mission & Vision"))}
          onSave={(v) => save("mission.title", v)}
          as="h1"
          className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6"
        />

        <div className="space-y-10">
          <section>
            <EditableText
              value={t("mission.philosophy.title", tx("Filosofia Ubuntu", "Ubuntu Philosophy"))}
              onSave={(v) => save("mission.philosophy.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <EditableText
              value={t("mission.philosophy.text", tx(
                "A filosofia Ubuntu assenta no princípio da interdependência: \"Eu só posso ser pessoa através de outras pessoas.\" Esta visão reconhece que a nossa humanidade se constrói na relação com os outros e que o bem-estar individual está indissociavelmente ligado ao bem-estar coletivo.",
                "The Ubuntu philosophy is based on the principle of interdependence: \"I can only be a person through other people.\" This vision recognises that our humanity is built in relationship with others and that individual well-being is inseparably linked to collective well-being."
              ))}
              onSave={(v) => save("mission.philosophy.text", v)}
              as="p"
              multiline
              className="text-foreground/90 leading-relaxed"
            />
          </section>

          <section>
            <EditableText
              value={t("mission.mission.title", tx("Missão", "Mission"))}
              onSave={(v) => save("mission.mission.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <EditableText
              value={t("mission.mission.text", tx(
                "Contribuir para a descoberta do sentido e propósito das crianças, jovens e dos seus educadores e, por meio disso, para a capacitação de novas lideranças ao serviço da comunidade. Desenvolver competências socioemocionais com uma forte base experiencial e relacional, tendo a escola e o seu universo educativo como espaço privilegiado de atuação.",
                "To contribute to helping children, young people and their educators discover meaning and purpose, and through this, to develop new leaders in service of the community. Developing socio-emotional competencies with a strong experiential and relational foundation, with schools and the educational environment as the primary setting."
              ))}
              onSave={(v) => save("mission.mission.text", v)}
              as="p"
              multiline
              className="text-foreground/90 leading-relaxed"
            />
          </section>

          <section>
            <EditableText
              value={t("mission.objectives.title", tx("Objetivos", "Objectives"))}
              onSave={(v) => save("mission.objectives.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <div className="grid gap-4">
              {[
                {
                  key: "mission.obj.1",
                  title: tx("Capacitar Jovens e Educadores", "Empower Youth and Educators"),
                  items: [
                    { key: "mission.obj.1a", default: tx("Capacitar jovens enquanto agentes de transformação ao serviço das comunidades, promovendo o desenvolvimento integrado de competências, com enfoque nas capacidades para a liderança servidora.", "Empower young people as agents of change in service of communities, promoting integrated competency development with a focus on servant leadership.") },
                    { key: "mission.obj.1b", default: tx("Capacitar educadores que, reconhecendo o potencial de transformação do método Ubuntu, ajudem a disseminá-lo promovendo uma cultura de construção de pontes.", "Empower educators who, recognising the Ubuntu method's transformative potential, help disseminate it by promoting a culture of bridge-building.") },
                  ],
                },
                {
                  key: "mission.obj.2",
                  title: tx("Promover o Diálogo", "Promote Dialogue"),
                  items: [
                    { key: "mission.obj.2a", default: tx("Promover o diálogo entre e dentro das comunidades para a promoção da paz e construção da justiça, contribuindo para o desenvolvimento de sociedades mais inclusivas e resilientes.", "Promote dialogue between and within communities for peace and justice, contributing to more inclusive and resilient societies.") },
                  ],
                },
                {
                  key: "mission.obj.3",
                  title: tx("Desenvolver uma Ética do Cuidado", "Develop an Ethics of Care"),
                  items: [
                    { key: "mission.obj.3a", default: tx("Desenvolver a ética do cuidado, focada na empatia, atenção e responsabilidade, considerando três dimensões: eu, eu-outro, eu-mundo.", "Develop an ethics of care focused on empathy, attention and responsibility across three dimensions: self, self-other, self-world.") },
                  ],
                },
              ].map((group) => (
                <div key={group.key} className="rounded-xl border border-border bg-card p-5">
                  <EditableText
                    value={t(group.key + ".title", group.title)}
                    onSave={(v) => save(group.key + ".title", v)}
                    as="h3"
                    className="font-display text-sm font-semibold text-foreground mb-2"
                  />
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item.key} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                        <span className="text-primary mt-1 shrink-0">•</span>
                        <EditableText
                          value={t(item.key, item.default)}
                          onSave={(v) => save(item.key, v)}
                          as="span"
                          multiline
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <EditableText
              value={t("mission.ipav.title", tx("Promotor — IPAV", "Promoter — IPAV"))}
              onSave={(v) => save("mission.ipav.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-3"
            />
            <EditableText
              value={t("mission.ipav.text", tx(
                "A ALU é desenvolvida pelo IPAV — Instituto Padre António Vieira, uma instituição dedicada à promoção do desenvolvimento humano integral e ao serviço das comunidades mais vulneráveis.",
                "ULA is developed by IPAV — Instituto Padre António Vieira, an institution dedicated to promoting integral human development and serving the most vulnerable communities."
              ))}
              onSave={(v) => save("mission.ipav.text", v)}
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
