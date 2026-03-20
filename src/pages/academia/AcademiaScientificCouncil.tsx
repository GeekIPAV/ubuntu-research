import { motion } from "framer-motion";
import { FlaskConical, BookOpen, GraduationCap } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const councilMembers = [
  {
    name: "José Luís Gonçalves",
    institution: "Escola Superior de Educação de Paula Frassinetti",
    area: "Educação Social e Pedagogia",
    bio: "Investigador na área da educação social, com foco em metodologias participativas e desenvolvimento comunitário. Coordena a linha de investigação associada à ALU na ESEPF.",
  },
  {
    name: "Madalena Alarcão",
    institution: "Faculdade de Psicologia e Ciências da Educação da Universidade de Coimbra",
    area: "Psicologia da Família e Sistémica",
    bio: "Professora Catedrática com vasta experiência em intervenção familiar e comunitária. Contribui para a validação dos instrumentos de avaliação de impacto da ALU.",
  },
  {
    name: "Susana Fonseca",
    institution: "ISCTE — Instituto Universitário de Lisboa",
    area: "Ciências Sociais e Avaliação de Impacto",
    bio: "Especialista em avaliação de programas sociais e políticas públicas. Acompanha a monitorização e avaliação do impacto da Academia de Líderes Ubuntu.",
  },
];

const researchAreas = [
  {
    title: "Competências Socioemocionais",
    desc: "Estudo do desenvolvimento de competências como empatia, autoconfiança, resiliência e liderança servidora em crianças e jovens.",
  },
  {
    title: "Avaliação de Impacto",
    desc: "Desenvolvimento e aplicação de instrumentos de medição do impacto da metodologia Ubuntu nos participantes e nas comunidades.",
  },
  {
    title: "Metodologias de Educação Não-Formal",
    desc: "Investigação sobre práticas pedagógicas experienciais e a sua eficácia em contextos educativos diversos.",
  },
  {
    title: "Liderança Servidora",
    desc: "Análise dos modelos de liderança ao serviço da comunidade e o seu papel na transformação social.",
  },
];

const publications = [
  "Gonçalves, J. L. et al. (2023). Ubuntu Leaders Academy: A model for socio-emotional education. Journal of Social Education.",
  "Alarcão, M. & Fonseca, S. (2022). Measuring impact in non-formal education: The Ubuntu case. European Journal of Education Studies.",
  "IPAV (2021). Relatório de Impacto da Academia de Líderes Ubuntu 2012–2021.",
  "Gonçalves, J. L. (2020). Educação Ubuntu: Metodologia e Prática. Edições IPAV.",
];

export default function AcademiaScientificCouncil() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Conselho Científico" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Conselho Científico" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <FlaskConical className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Conselho Científico
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          O Conselho Científico acompanha a Academia de Líderes Ubuntu, garantindo o rigor
          metodológico, a monitorização do impacto e a produção de conhecimento científico.
        </p>

        {/* Council members */}
        <div className="space-y-4 mb-12">
          {councilMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-sm font-bold mt-0.5">
                  {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary font-medium">{member.institution}</p>
                  <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground mt-1 mb-2">
                    {member.area}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Research areas */}
        <div className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            Áreas de Investigação
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {researchAreas.map((area) => (
              <div key={area.title} className="rounded-xl border border-border bg-card p-4">
                <h4 className="font-display text-sm font-semibold text-foreground mb-1">{area.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="mb-10">
          <h2 className="font-display text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Publicações de Referência
          </h2>
          <div className="space-y-2">
            {publications.map((pub, i) => (
              <div
                key={i}
                className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground leading-relaxed"
              >
                {pub}
              </div>
            ))}
          </div>
        </div>

        {/* Mission callout */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">Missão Científica</h3>
          <p className="text-sm text-foreground/80 leading-relaxed">
            O Conselho Científico tem como missão assegurar que a Academia de Líderes Ubuntu mantém
            os mais elevados padrões de qualidade na sua intervenção educativa, contribuindo para a
            produção de evidência científica sobre o impacto da educação socioemocional e da
            liderança servidora no desenvolvimento integral de crianças e jovens.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
