import { motion } from "framer-motion";
import { Users, Mail } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const teamMembers = [
  { name: "Rui Nunes da Silva", role: "Presidente do IPAV" },
  { name: "Luís Sousa", role: "Diretor do Departamento Financeiro" },
  { name: "Sara Silva", role: "Gestora Eixo Laboratório de Inovação" },
  { name: "Tânia Neves", role: "Gestora Eixo Laboratório Otimização" },
  { name: "Pedro Amaro Santos", role: "Gestor Comunicação" },
  { name: "Maria Marques de Almeida", role: "Gestora Eixo Projetos" },
  { name: "Mónica Rocha e Melo", role: "Gestora Projetos Internacionais" },
  { name: "Luísa Vidal", role: "Assessora Comissão Executiva" },
  { name: "Maria João Guerra", role: "Gestora Eixo Científico e ULA@IMPACT" },
  { name: "Tcherno Baldé", role: "Gestor Projeto ALU Escolas" },
  { name: "Madalena Saldanha", role: "Gestora Projeto ALU Escolas e ALU Instituições Públicas" },
  { name: "Cláudia Duarte", role: "Gestora Projeto Ubuntu no Bairro — Gaia e Ubuntu nas Prisões" },
  { name: "Ana Jorge Teixeira", role: "Gestora Comunicação" },
  { name: "Tânia Couto", role: "Designer" },
  { name: "Diana Lucena", role: "Designer" },
  { name: "Pedro João", role: "Departamento Financeiro e Gestor Eixo Oportunidades" },
  { name: "Ricardo Chaves", role: "Departamento Financeiro" },
  { name: "Bárbara Alves", role: "Departamento Financeiro" },
  { name: "Dulce Lopes", role: "Gestora Projeto Ubuntu no Ensino Superior e Casas Acolhimento" },
  { name: "Patrícia Antunes", role: "Gestora Projeto ALU Escolas" },
  { name: "Isadora Lemos", role: "Gestora Projeto LISA" },
  { name: "Joana Silva", role: "Gestora Projeto Cuidadores Informais" },
  { name: "Fatucha Banora", role: "Equipa Laboratório de Otimização e Científico" },
  { name: "Rita Moura", role: "Gestora Projeto ALU Escolas" },
  { name: "Adul Djaló", role: "Equipa ALU Escolas e Ubuntu no Bairro — Alcochete" },
  { name: "Ana Gonçalves", role: "Equipa Científico e Ubuntu no Bairro — Milharado" },
  { name: "Bhoye Diallo", role: "Equipa ALU Escolas e ALU Instituições Públicas" },
  { name: "Manuel Ressano Garcia", role: "Equipa ALU Ensino Superior e Casas de Acolhimento" },
  { name: "Regina Guimarães", role: "Gestora do Projeto das Escolas Independentes do Norte" },
  { name: "Eduarda Guerreiro", role: "Equipa ALU Escolas" },
];

export default function AcademiaTeam() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Equipa" description="A equipa do IPAV que desenvolve a Academia de Líderes Ubuntu." />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Equipa" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Users className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Instituto Padre António Vieira
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          A Nossa Equipa
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          No IPAV, acreditamos que as pessoas são o coração de cada transformação social.
          Somos movidos pela paixão de criar um impacto positivo nas comunidades.
        </p>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="rounded-xl border border-border bg-card p-5 flex items-center gap-3"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-sm font-bold">
                {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold text-foreground leading-tight truncate">
                  {member.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h2 className="font-display text-lg font-semibold text-foreground mb-2">
            Colaborar com a nossa equipa
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Faça parte da nossa missão. Acreditamos que juntos podemos criar um impacto positivo
            e duradouro nas comunidades.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span>Contacto: info@ipav.pt · www.ipav.pt</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
