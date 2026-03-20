import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, GraduationCap, Globe, School } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const globalStats = [
  { icon: Users, value: "+130 000", label: "Indivíduos alcançados", color: "text-primary" },
  { icon: GraduationCap, value: "+6 000", label: "Formadores qualificados", color: "text-primary" },
  { icon: Globe, value: "190", label: "Países representados", color: "text-primary" },
  { icon: School, value: "500+", label: "Escolas parceiras", color: "text-primary" },
];

const competencyGains = [
  { skill: "Autoconfiança", gain: 34 },
  { skill: "Desenvolvimento pessoal e profissional", gain: 28 },
  { skill: "Autoestima", gain: 24 },
  { skill: "Autoconhecimento", gain: 22 },
];

const qualitativeImpacts = [
  {
    title: "Transformação pessoal",
    desc: "Os participantes reportam mudanças profundas no autoconhecimento, autoconfiança e capacidade de lidar com a adversidade. A experiência Ubuntu é frequentemente descrita como um 'antes e depois' na vida dos jovens.",
  },
  {
    title: "Liderança servidora",
    desc: "Jovens capacitados desenvolvem projetos de impacto social nas suas comunidades, desde ações de voluntariado a iniciativas de empreendedorismo social, assumindo o papel de líderes ao serviço dos outros.",
  },
  {
    title: "Comunidades mais inclusivas",
    desc: "A metodologia Ubuntu promove o diálogo intercultural e a resolução pacífica de conflitos, contribuindo para comunidades mais coesas, resilientes e solidárias.",
  },
  {
    title: "Transformação educativa",
    desc: "Educadores capacitados transformam as suas práticas pedagógicas, criando ambientes de aprendizagem mais empáticos e centrados no desenvolvimento integral do aluno.",
  },
  {
    title: "Rede global de líderes",
    desc: "A Ubuntu Global Network conecta líderes de 35 países, criando uma rede de partilha de boas práticas e apoio mútuo que potencia o impacto local de cada parceiro.",
  },
  {
    title: "Investigação científica",
    desc: "O impacto é sustentado e documentado por investigação científica publicada na Revista Ubuntu, garantindo a validação e melhoria contínua da metodologia.",
  },
];

const milestones = [
  { year: "2010", event: "Fundação da Academia de Líderes Ubuntu pelo IPAV" },
  { year: "2017", event: "Distinção pela Comissão Europeia como boa prática de trabalho com jovens" },
  { year: "2019", event: "Conferência no Parlamento Europeu e Prémio Ibero-americano OEI" },
  { year: "2022", event: "Seleção pela OCDE/UE para a Better Entrepreneurship Policy Tool" },
  { year: "2022", event: "Prémio José María Antón pela Virtual Educa" },
  { year: "2022", event: "Lançamento da Rede Nacional Ubuntu e Ensino Superior" },
  { year: "2023", event: "Lançamento da Ubuntu: Revista de Ciências Sociais" },
  { year: "2023", event: "Expansão a novos países: Zimbabué, Quénia, Alemanha" },
  { year: "2025", event: "Ubuntu Global Network com presença em 35 países e +130 000 pessoas alcançadas" },
];

export default function AcademiaImpact() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Impacto" description="Resultados e impacto da Academia de Líderes Ubuntu" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Impacto" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-8">
          Impacto
        </h1>

        {/* Números globais */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {globalStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="rounded-xl border border-border bg-card p-5 text-center"
            >
              <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
              <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Impacto quantitativo */}
        <section className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-2 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Impacto Quantitativo
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Resultados medidos em estudos de impacto sobre as competências desenvolvidas pelos participantes.
          </p>
          <div className="space-y-4">
            {competencyGains.map((c, i) => (
              <motion.div
                key={c.skill}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-foreground">{c.skill}</span>
                  <span className="text-sm font-bold text-primary">+{c.gain}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${c.gain * 2.5}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Impacto qualitativo */}
        <section className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-4">Impacto Qualitativo</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {qualitativeImpacts.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="font-display text-sm font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Linha do tempo */}
        <section>
          <h2 className="font-display text-xl font-semibold text-foreground mb-6">Marcos Importantes</h2>
          <div className="relative">
            <div className="absolute left-[18px] top-0 bottom-0 w-px bg-border" />
            <div className="space-y-5">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex gap-4 items-start"
                >
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background">
                    <span className="text-[10px] font-bold text-primary">{m.year}</span>
                  </div>
                  <p className="text-sm text-foreground/90 pt-1.5 leading-relaxed">{m.event}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
