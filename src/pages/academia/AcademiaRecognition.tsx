import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const recognitions = [
  {
    year: "2017",
    org: "Comissão Europeia",
    title: "Boa Prática Europeia",
    desc: "Um dos 12 projetos de referência para as melhores práticas de trabalho com pessoas jovens, selecionado entre 114 projetos de 36 países.",
  },
  {
    year: "2019",
    org: "Parlamento Europeu",
    title: "Conferência no Parlamento Europeu",
    desc: '"Academia de Líderes Ubuntu — Liderança focada em Construir Pontes", realizada em Bruxelas em fevereiro de 2019, a convite dos eurodeputados Carlos Coelho e Carlos Zorrinho.',
  },
  {
    year: "2019",
    org: "OEI",
    title: "Prémio Ibero-americano Óscar Arnulfo Romero",
    desc: "Distinguida com o Prémio Ibero-americano de Educação em Direitos Humanos pela Organização de Estados Ibero-americanos (OEI) e a Fundação SM, com a colaboração do Ministério da Educação e da Comissão Nacional da UNESCO.",
  },
  {
    year: "2022",
    org: "OCDE / UE",
    title: "Better Entrepreneurship Policy Tool",
    desc: "Selecionada para a Better Entrepreneurship Policy Tool da OCDE/UE, pelo seu programa sobre empreendedorismo social Ubuntu.",
  },
  {
    year: "",
    org: "Virtual Educa",
    title: "Prémio José María Antón",
    desc: "Reconhecida pela Virtual Educa para Inovação Educacional com o prémio José María Antón.",
  },
  {
    year: "",
    org: "Fundação Calouste Gulbenkian",
    title: "Academia do Conhecimento",
    desc: "Reconhecida pela Fundação Calouste Gulbenkian como Academia de Conhecimento.",
  },
];

export default function AcademiaRecognition() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Reconhecimento" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Reconhecimento" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Award className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-8">
          Reconhecimento Internacional
        </h1>

        <div className="space-y-5">
          {recognitions.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                {item.year && (
                  <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {item.year}
                  </span>
                )}
                <span className="text-xs font-medium text-muted-foreground">{item.org}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
