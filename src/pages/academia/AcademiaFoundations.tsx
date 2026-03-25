import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const foundations = [
  {
    title: "Filosofia Ubuntu",
    content: "Ubuntu significa \"Eu sou porque tu és\", ou seja, eu só posso ser pessoa através das outras pessoas. Esta palavra condensa uma filosofia de vida humanista, transversal e independente de qualquer país, cultura, religião ou afiliação política. Ubuntu está intimamente ligado à relação entre as pessoas e à sua interdependência, respondendo ao \"Penso, logo existo\" com \"Relaciono-me, logo existo\".",
    quote: "Ubuntu é uma maneira de estar na vida. É uma palavra que condensa a verdadeira essência do que é ser Humano. A minha humanidade está intrinsecamente ligada à tua e, por isso, eu sou humano porque pertenço, participo e partilho de um sentido de comunidade.",
    author: "Desmond Tutu",
  },
  {
    title: "Ética do Cuidado",
    content: "Vivemos no mundo da imersão digital, da velocidade e do efémero. Este caminho onde escasseia o rosto e a presença humana tem despertado uma maior necessidade de busca de um sentido e de um propósito para a vida de cada um. Na essência do \"Eu Sou porque Tu És\" está o cuidado, a atenção, a proteção, a relação, intrínsecos à essência do ser Humano. Cuidar de mim, cuidar do outro e cuidar do planeta leva ao sentido e ao propósito.",
    quote: "No cuidado encontra-se o ethos fundamental do homem. No cuidado identificamos os princípios, os valores e as atitudes que fazem da vida algo bom de se viver e das ações, um desafio a aceitar.",
    author: "Leonardo Boff",
  },
  {
    title: "Construção de Pontes",
    content: "Num mundo cada vez mais fragmentado e extremado, onde o medo é tantas vezes o motor de decisões com consequências trágicas, urge criar uma cultura de pontes e capacitar um número crescente de construtores de pontes — pessoais, territoriais, geracionais, culturais, civilizacionais — que ajudem no caminho de um mundo mais coeso e solidário, mais digno e mais humano.",
  },
  {
    title: "Liderança Servidora",
    content: "A Academia de Líderes Ubuntu assenta na convicção de que todos podem ser líderes, porque todos, nas comunidades a que pertencem, podem servir. A Liderança Servidora, focada no bem comum, procura gerar consensos e mobilizar a vontade coletiva. O autoconhecimento, a autoconfiança, a resiliência, a empatia e o serviço são essenciais no percurso de crescimento de quem deseje ser líder servidor.",
    quote: "Todos podem ser grandes... porque todos podem servir. Não é necessário um diploma universitário para servir. Só é necessário um coração cheio de graça. Uma alma gerada pelo amor.",
    author: "Martin Luther King",
  },
];

export default function AcademiaFoundations() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Fundamentos" description="Os fundamentos filosóficos da Academia de Líderes Ubuntu." />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Fundamentos" }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Heart className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            O Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Fundamentos
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          A Academia de Líderes Ubuntu funda as suas raízes na filosofia de vida Ubuntu,
          capacitando jovens e educadores para uma ética do cuidado, onde cada um se considere
          responsável por cuidar de si, dos outros e do planeta.
        </p>

        <div className="space-y-6">
          {foundations.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h2 className="font-display text-lg font-semibold text-foreground mb-3">{f.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{f.content}</p>
              {f.quote && (
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                  <p className="text-sm italic text-foreground/80 leading-relaxed">"{f.quote}"</p>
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
