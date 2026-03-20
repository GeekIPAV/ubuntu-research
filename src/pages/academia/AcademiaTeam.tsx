import { motion } from "framer-motion";
import { Users, Mail, Linkedin } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const teamMembers = [
  {
    name: "Rui Marques",
    role: "Fundador e Presidente do IPAV",
    bio: "Criador da Academia de Líderes Ubuntu. Empreendedor social, autor e conferencista internacional. Reconhecido como Ashoka Fellow e Obama Leader Europe.",
  },
  {
    name: "Ana Moreira",
    role: "Coordenação Pedagógica",
    bio: "Responsável pelo desenvolvimento curricular e pela formação de educadores na metodologia Ubuntu.",
  },
  {
    name: "João Santos",
    role: "Coordenação de Projetos Internacionais",
    bio: "Coordena a implementação da metodologia Ubuntu em parceiros internacionais e a Ubuntu Global Network.",
  },
  {
    name: "Maria Costa",
    role: "Coordenação de Comunicação",
    bio: "Responsável pela comunicação institucional, publicações e relações com os media.",
  },
  {
    name: "Pedro Oliveira",
    role: "Coordenação de Monitorização e Avaliação",
    bio: "Acompanha os indicadores de impacto e a investigação científica associada ao projeto.",
  },
  {
    name: "Sofia Rodrigues",
    role: "Formadora e Facilitadora",
    bio: "Dinamiza sessões de capacitação de educadores e acompanha a implementação em escolas.",
  },
];

const values = [
  { title: "Colaboração", desc: "Trabalhamos em rede, dentro e fora da organização." },
  { title: "Inovação Social", desc: "Procuramos soluções criativas para desafios educativos." },
  { title: "Compromisso", desc: "Dedicação ao desenvolvimento integral de cada pessoa." },
  { title: "Diversidade", desc: "Valorizamos a pluralidade de perspetivas e culturas." },
];

export default function AcademiaTeam() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Equipa" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Equipa" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Users className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          A Nossa Equipa
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          A equipa do IPAV que desenvolve e coordena a Academia de Líderes Ubuntu é composta por
          profissionais multidisciplinares, unidos pela convicção de que a educação transforma vidas.
        </p>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-xl border border-border bg-card p-5 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-sm font-bold">
                  {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-foreground leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-xs text-primary font-medium">{member.role}</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed flex-1">{member.bio}</p>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 mb-10">
          <h2 className="font-display text-xl font-semibold text-foreground mb-4">
            O que nos une
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-lg bg-background/60 border border-border p-4">
                <h4 className="font-display text-sm font-semibold text-foreground mb-1">{v.title}</h4>
                <p className="text-xs text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-4 w-4" />
          <span>Contacto: info@ipav.pt · www.ipav.pt</span>
        </div>
      </motion.div>
    </div>
  );
}
