import { motion } from "framer-motion";
import { Handshake } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const principles = [
  {
    title: "Capacitação",
    desc: "A Academia de Líderes Ubuntu aposta na capacitação, através do investimento em agentes locais capazes de replicar a formação nos seus contextos.",
  },
  {
    title: "Open Source",
    desc: "O modelo de cooperação está assente no princípio da partilha do método e dos materiais em open source de acesso livre e gratuito, mediante celebração de acordo de cooperação e exclusivamente para utilizações sem fins lucrativos.",
  },
  {
    title: "Wiki Ubuntu",
    desc: "Esta é uma proposta aberta, sempre disponível para receber os contributos de todos. Apesar de existir uma estrutura base do programa formativo, enraizada nos seus fundamentos e metodologias, acreditamos na importância de adaptar os conteúdos à cultura e especificidade do contexto, numa lógica wiki.",
  },
  {
    title: "Trabalho em Rede",
    desc: "Acreditamos na riqueza da cooperação, dando ênfase à construção de uma rede de parcerias entre organizações alinhadas com os princípios da Academia de Líderes Ubuntu.",
  },
];

const steps = [
  {
    num: "1",
    title: "Manifestação de Interesse",
    desc: "Uma entidade que deseje organizar a formação e se encontre em sintonia com a missão e os princípios da ALU, deverá manifestar o seu interesse ao IPAV através do site ou email.",
  },
  {
    num: "2",
    title: "Celebração do Protocolo de Cooperação",
    desc: "Mediante uma decisão conjunta positiva, deverá ser celebrado o protocolo de cooperação, contemplando planos de trabalho, financiamentos, parcerias e datas.",
  },
  {
    num: "3",
    title: "Preparação",
    desc: "A coordenação e gestão da formação será da responsabilidade da entidade anfitriã e dos parceiros locais mobilizados, com a assessoria técnica do IPAV.",
  },
  {
    num: "4",
    title: "Dinamização, Avaliação e Relatório",
    desc: "Cabe à equipa de animadores a adequação dos planos de sessão ao contexto, a aplicação dos inquéritos de avaliação e a elaboração de um relatório final.",
  },
  {
    num: "5",
    title: "Follow Up",
    desc: "Após a formação, a entidade responsável deverá acompanhar o processo de disseminação, mobilizando os animadores e dinamizando as parcerias necessárias.",
  },
  {
    num: "6",
    title: "Ubuntu Global Network",
    desc: "As instituições promotoras da Academia são convidadas a aderir à Ubuntu Global Network (UGN), uma rede mundial de organizações que desenvolvem a ALU.",
  },
];

export default function AcademiaCooperation() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Modelo de Cooperação" description="Modelo de cooperação da Academia de Líderes Ubuntu." />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Modelo de Cooperação" }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Handshake className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Modelo de Cooperação
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          Foi desenvolvido um modelo de cooperação que torna o projeto acessível a qualquer entidade
          que se sinta motivada a trabalhar através do método Ubuntu, em qualquer lugar do mundo.
        </p>

        {/* Princípios */}
        <h2 className="font-display text-xl font-semibold text-foreground mb-5">Princípios Orientadores</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.07 }}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-display text-sm font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Passos */}
        <h2 className="font-display text-xl font-semibold text-foreground mb-5">Passos do Modelo</h2>
        <div className="space-y-4 mb-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className="flex gap-5 rounded-xl border border-border bg-card p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-lg font-bold">
                {step.num}
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logística callout */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">Logística, Materiais e Recursos</h3>
          <p className="text-sm text-foreground/80 leading-relaxed mb-3">
            Para que a formação se possa realizar, a entidade responsável deverá planear a ação em
            articulação com o IPAV, tendo em conta:
          </p>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>Parcerias e divulgação</li>
            <li>Seleção de participantes</li>
            <li>Equipa de animadores Ubuntu</li>
            <li>Local de formação adequado</li>
            <li>Alimentação e recursos técnicos</li>
            <li>Certificados e kits Ubuntu</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
