import { motion } from "framer-motion";
import { FlaskConical, BookOpen, GraduationCap } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";

const councilMembers = [
  { name: "José Luís Gonçalves", institution: "Escola Superior de Educação de Paula Frassinetti" },
  { name: "Madalena Alarcão", institution: "Faculdade de Psicologia e Ciências de Educação da Universidade de Coimbra" },
  { name: "Susana Fonseca", institution: "ISCTE-UL" },
  { name: "Susana Caires", institution: "Universidade do Minho" },
  { name: "Patrícia Anzini", institution: "FCH-UCP Lisboa" },
  { name: "Maria Teresa Ribeiro", institution: "Faculdade de Psicologia da Universidade de Lisboa" },
  { name: "Mariana Reis Barbosa", institution: "Faculdade de Educação e Psicologia" },
  { name: "Júlio Gonçalves Santos", institution: "Escola Superior de Educação de Paula Frassinetti" },
  { name: "José Manuel Seruya", institution: "FCH-UCP Lisboa" },
  { name: "Joana Lobo Fernandes", institution: "Escola Superior de Educação de Coimbra" },
  { name: "João Pedro Gaspar", institution: "Faculdade de Psicologia e de Ciências da Educação da Universidade de Coimbra" },
  { name: "Joana Alexandre", institution: "Instituto Universitário de Lisboa — IUL" },
  { name: "Fernando Ilharco", institution: "Faculdade de Ciências Humanas da Universidade Católica Portuguesa" },
  { name: "Elsa Montenegro", institution: "Professora Auxiliar no Instituto Superior de Serviço Social do Porto" },
  { name: "Diana Prata", institution: "Laboratório de Neurociências Biomédicas da Universidade de Lisboa" },
  { name: "Ana Oliveira", institution: "Faculdade de Ciências Humanas da Universidade Católica Portuguesa — Lisboa" },
];

export default function AcademiaScientificCouncil() {
  const { tx } = useI18n();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Conselho Científico", "Scientific Council")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Conselho Científico", "Scientific Council") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <FlaskConical className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Academia de Líderes Ubuntu</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          {tx("Conselho Científico", "Scientific Council")}
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          {tx(
            `O Conselho Científico foi criado em 2019 e conta com ${councilMembers.length} investigadores e docentes do Ensino Superior. Este grupo tem como principais objetivos de trabalho o foco na área de investigação e a criação de publicações e materiais de referência, a partir da visão do ubuntu como um novo paradigma educacional.`,
            `The Scientific Council was established in 2019 and comprises ${councilMembers.length} researchers and higher education faculty. This group's main objectives are to focus on research and to create reference publications and materials, based on the vision of Ubuntu as a new educational paradigm.`
          )}
        </p>

        <h2 className="font-display text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-primary" />
          {tx("Membros do Conselho Científico", "Scientific Council Members")}
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {councilMembers.map((member, i) => (
            <motion.div key={member.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.04 }} className="rounded-xl border border-border bg-card p-5 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-sm font-bold mx-auto mb-3">
                {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <h3 className="font-display text-sm font-semibold text-foreground">{member.name}</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{member.institution}</p>
            </motion.div>
          ))}
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">{tx("Missão Científica", "Scientific Mission")}</h3>
          <p className="text-sm text-foreground/80 leading-relaxed">
            {tx(
              "O Conselho Científico tem como missão assegurar que a Academia de Líderes Ubuntu mantém os mais elevados padrões de qualidade na sua intervenção educativa, contribuindo para a produção de evidência científica sobre o impacto da educação socioemocional e da liderança servidora no desenvolvimento integral de crianças e jovens.",
              "The Scientific Council's mission is to ensure that the Ubuntu Leaders Academy maintains the highest quality standards in its educational intervention, contributing to the production of scientific evidence on the impact of socio-emotional education and servant leadership on the holistic development of children and young people."
            )}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
