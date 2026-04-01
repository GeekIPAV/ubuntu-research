import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/hooks/use-site-content";
import { useI18n } from "@/hooks/use-i18n";

const defaultFoundations = [
  {
    key: "foundations.1",
    titlePt: "Filosofia Ubuntu", titleEn: "Ubuntu Philosophy",
    contentPt: "Ubuntu significa \"Eu sou porque tu és\", ou seja, eu só posso ser pessoa através das outras pessoas. Esta palavra condensa uma filosofia de vida humanista, transversal e independente de qualquer país, cultura, religião ou afiliação política. Ubuntu está intimamente ligado à relação entre as pessoas e à sua interdependência, respondendo ao \"Penso, logo existo\" com \"Relaciono-me, logo existo\".",
    contentEn: "Ubuntu means \"I am because you are\" — I can only be a person through other people. This word encapsulates a humanist philosophy of life that is cross-cutting and independent of any country, culture, religion or political affiliation. Ubuntu is deeply connected to relationships between people and their interdependence, responding to \"I think, therefore I am\" with \"I relate, therefore I am.\"",
    quotePt: "Ubuntu é uma maneira de estar na vida. É uma palavra que condensa a verdadeira essência do que é ser Humano. A minha humanidade está intrinsecamente ligada à tua e, por isso, eu sou humano porque pertenço, participo e partilho de um sentido de comunidade.",
    quoteEn: "Ubuntu is a way of being. It is a word that captures the true essence of being Human. My humanity is intrinsically linked to yours, and so I am human because I belong, participate and share a sense of community.",
    author: "Desmond Tutu",
  },
  {
    key: "foundations.2",
    titlePt: "Ética do Cuidado", titleEn: "Ethics of Care",
    contentPt: "Vivemos no mundo da imersão digital, da velocidade e do efémero. Este caminho onde escasseia o rosto e a presença humana tem despertado uma maior necessidade de busca de um sentido e de um propósito para a vida de cada um. Na essência do \"Eu Sou porque Tu És\" está o cuidado, a atenção, a proteção, a relação, intrínsecos à essência do ser Humano. Cuidar de mim, cuidar do outro e cuidar do planeta leva ao sentido e ao propósito.",
    contentEn: "We live in a world of digital immersion, speed and the ephemeral. This path lacking human presence has awakened a greater need to search for meaning and purpose. At the heart of \"I Am because You Are\" lies care, attention, protection, relationship — intrinsic to being Human. Caring for myself, caring for others and caring for the planet leads to meaning and purpose.",
    quotePt: "No cuidado encontra-se o ethos fundamental do homem. No cuidado identificamos os princípios, os valores e as atitudes que fazem da vida algo bom de se viver e das ações, um desafio a aceitar.",
    quoteEn: "In care we find the fundamental ethos of humanity. In care we identify the principles, values and attitudes that make life worth living and actions a challenge to embrace.",
    author: "Leonardo Boff",
  },
  {
    key: "foundations.3",
    titlePt: "Construção de Pontes", titleEn: "Bridge Building",
    contentPt: "Num mundo cada vez mais fragmentado e extremado, onde o medo é tantas vezes o motor de decisões com consequências trágicas, urge criar uma cultura de pontes e capacitar um número crescente de construtores de pontes — pessoais, territoriais, geracionais, culturais, civilizacionais — que ajudem no caminho de um mundo mais coeso e solidário, mais digno e mais humano.",
    contentEn: "In an increasingly fragmented and extreme world, where fear often drives decisions with tragic consequences, there is an urgent need to create a culture of bridges and empower a growing number of bridge builders — personal, territorial, generational, cultural, civilisational — to help build a more cohesive, supportive, dignified and humane world.",
  },
  {
    key: "foundations.4",
    titlePt: "Liderança Servidora", titleEn: "Servant Leadership",
    contentPt: "A Academia de Líderes Ubuntu assenta na convicção de que todos podem ser líderes, porque todos, nas comunidades a que pertencem, podem servir. A Liderança Servidora, focada no bem comum, procura gerar consensos e mobilizar a vontade coletiva. O autoconhecimento, a autoconfiança, a resiliência, a empatia e o serviço são essenciais no percurso de crescimento de quem deseje ser líder servidor.",
    contentEn: "The Ubuntu Leaders Academy rests on the conviction that everyone can be a leader, because everyone can serve in their communities. Servant Leadership, focused on the common good, seeks to build consensus and mobilise collective will. Self-awareness, self-confidence, resilience, empathy and service are essential in the growth journey of those who wish to be servant leaders.",
    quotePt: "Todos podem ser grandes... porque todos podem servir. Não é necessário um diploma universitário para servir. Só é necessário um coração cheio de graça. Uma alma gerada pelo amor.",
    quoteEn: "Everybody can be great... because everybody can serve. You don't have to have a college degree to serve. You only need a heart full of grace. A soul generated by love.",
    author: "Martin Luther King",
  },
];

export default function AcademiaFoundations() {
  const { t, save } = useSiteContent();
  const { tx } = useI18n();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Fundamentos", "Foundations")} description={tx("Os fundamentos filosóficos da Academia de Líderes Ubuntu.", "The philosophical foundations of the Ubuntu Leaders Academy.")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Fundamentos", "Foundations") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Heart className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">O Ubuntu</span>
        </div>

        <EditableText
          value={t("foundations.title", tx("Fundamentos", "Foundations"))}
          onSave={(v) => save("foundations.title", v)}
          as="h1"
          className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4"
        />

        <EditableText
          value={t("foundations.intro", tx(
            "A Academia de Líderes Ubuntu funda as suas raízes na filosofia de vida Ubuntu, capacitando jovens e educadores para uma ética do cuidado, onde cada um se considere responsável por cuidar de si, dos outros e do planeta.",
            "The Ubuntu Leaders Academy is rooted in the Ubuntu philosophy of life, empowering young people and educators towards an ethics of care, where each person considers themselves responsible for caring for themselves, others and the planet."
          ))}
          onSave={(v) => save("foundations.intro", v)}
          as="p"
          multiline
          className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl"
        />

        <div className="space-y-6">
          {defaultFoundations.map((f, i) => (
            <motion.div
              key={f.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <EditableText
                value={t(f.key + ".title", tx(f.titlePt, f.titleEn))}
                onSave={(v) => save(f.key + ".title", v)}
                as="h2"
                className="font-display text-lg font-semibold text-foreground mb-3"
              />
              <EditableText
                value={t(f.key + ".content", tx(f.contentPt, f.contentEn))}
                onSave={(v) => save(f.key + ".content", v)}
                as="p"
                multiline
                className="text-sm text-muted-foreground leading-relaxed mb-4"
              />
              {f.quotePt && (
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                  <EditableText
                    value={t(f.key + ".quote", tx(f.quotePt, f.quoteEn ?? ""))}
                    onSave={(v) => save(f.key + ".quote", v)}
                    as="p"
                    multiline
                    className="text-sm italic text-foreground/80 leading-relaxed"
                  />
                  <p className="text-xs text-muted-foreground mt-2">— {f.author}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
