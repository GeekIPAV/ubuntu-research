import { motion } from "framer-motion";
import { Users, Mail } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";

const teamMembers = [
  { name: "Rui Nunes da Silva", role: { pt: "Presidente do IPAV", en: "President of IPAV" } },
  { name: "Luís Sousa", role: { pt: "Diretor do Departamento Financeiro", en: "Director of Finance" } },
  { name: "Sara Silva", role: { pt: "Gestora Eixo Laboratório de Inovação", en: "Innovation Lab Manager" } },
  { name: "Tânia Neves", role: { pt: "Gestora Eixo Laboratório Otimização", en: "Optimisation Lab Manager" } },
  { name: "Pedro Amaro Santos", role: { pt: "Gestor Comunicação", en: "Communications Manager" } },
  { name: "Maria Marques de Almeida", role: { pt: "Gestora Eixo Projetos", en: "Projects Manager" } },
  { name: "Mónica Rocha e Melo", role: { pt: "Gestora Projetos Internacionais", en: "International Projects Manager" } },
  { name: "Luísa Vidal", role: { pt: "Assessora Comissão Executiva", en: "Executive Committee Advisor" } },
  { name: "Maria João Guerra", role: { pt: "Gestora Eixo Científico e ULA@IMPACT", en: "Scientific Manager & ULA@IMPACT" } },
  { name: "Tcherno Baldé", role: { pt: "Gestor Projeto ALU Escolas", en: "ULA Schools Project Manager" } },
  { name: "Madalena Saldanha", role: { pt: "Gestora Projeto ALU Escolas e ALU Instituições Públicas", en: "ULA Schools & Public Institutions Manager" } },
  { name: "Cláudia Duarte", role: { pt: "Gestora Projeto Ubuntu no Bairro — Gaia e Ubuntu nas Prisões", en: "Ubuntu in Neighbourhoods & Prisons Manager" } },
  { name: "Ana Jorge Teixeira", role: { pt: "Gestora Comunicação", en: "Communications Manager" } },
  { name: "Tânia Couto", role: { pt: "Designer", en: "Designer" } },
  { name: "Diana Lucena", role: { pt: "Designer", en: "Designer" } },
  { name: "Pedro João", role: { pt: "Departamento Financeiro e Gestor Eixo Oportunidades", en: "Finance & Opportunities Manager" } },
  { name: "Ricardo Chaves", role: { pt: "Departamento Financeiro", en: "Finance Department" } },
  { name: "Bárbara Alves", role: { pt: "Departamento Financeiro", en: "Finance Department" } },
  { name: "Dulce Lopes", role: { pt: "Gestora Projeto Ubuntu no Ensino Superior e Casas Acolhimento", en: "Higher Education & Care Homes Manager" } },
  { name: "Patrícia Antunes", role: { pt: "Gestora Projeto ALU Escolas", en: "ULA Schools Project Manager" } },
  { name: "Isadora Lemos", role: { pt: "Gestora Projeto LISA", en: "LISA Project Manager" } },
  { name: "Joana Silva", role: { pt: "Gestora Projeto Cuidadores Informais", en: "Informal Carers Project Manager" } },
  { name: "Fatucha Banora", role: { pt: "Equipa Laboratório de Otimização e Científico", en: "Optimisation & Scientific Lab Team" } },
  { name: "Rita Moura", role: { pt: "Gestora Projeto ALU Escolas", en: "ULA Schools Project Manager" } },
  { name: "Adul Djaló", role: { pt: "Equipa ALU Escolas e Ubuntu no Bairro — Alcochete", en: "ULA Schools & Ubuntu in Neighbourhoods Team" } },
  { name: "Ana Gonçalves", role: { pt: "Equipa Científico e Ubuntu no Bairro — Milharado", en: "Scientific & Ubuntu in Neighbourhoods Team" } },
  { name: "Bhoye Diallo", role: { pt: "Equipa ALU Escolas e ALU Instituições Públicas", en: "ULA Schools & Public Institutions Team" } },
  { name: "Manuel Ressano Garcia", role: { pt: "Equipa ALU Ensino Superior e Casas de Acolhimento", en: "Higher Education & Care Homes Team" } },
  { name: "Regina Guimarães", role: { pt: "Gestora do Projeto das Escolas Independentes do Norte", en: "Northern Independent Schools Project Manager" } },
  { name: "Eduarda Guerreiro", role: { pt: "Equipa ALU Escolas", en: "ULA Schools Team" } },
];

export default function AcademiaTeam() {
  const { lang, tx } = useI18n();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Equipa", "Team")} description={tx("A equipa do IPAV que desenvolve a Academia de Líderes Ubuntu.", "The IPAV team that develops the Ubuntu Leaders Academy.")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Equipa", "Team") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Users className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Instituto Padre António Vieira</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          {tx("A Nossa Equipa", "Our Team")}
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          {tx(
            "No IPAV, acreditamos que as pessoas são o coração de cada transformação social. Somos movidos pela paixão de criar um impacto positivo nas comunidades.",
            "At IPAV, we believe that people are at the heart of every social transformation. We are driven by a passion for creating positive impact in communities."
          )}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {teamMembers.map((member, i) => (
            <motion.div key={member.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.03 }} className="rounded-xl border border-border bg-card p-5 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-sm font-bold">
                {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold text-foreground leading-tight truncate">{member.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{member.role[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h2 className="font-display text-lg font-semibold text-foreground mb-2">
            {tx("Colaborar com a nossa equipa", "Collaborate with our team")}
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            {tx(
              "Faça parte da nossa missão. Acreditamos que juntos podemos criar um impacto positivo e duradouro nas comunidades.",
              "Join our mission. We believe that together we can create a positive and lasting impact in communities."
            )}
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span>{tx("Contacto", "Contact")}: info@ipav.pt · www.ipav.pt</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
