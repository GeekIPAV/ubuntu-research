import { motion } from "framer-motion";
import { Award } from "lucide-react";

const recognitions = [
  {
    year: "2017",
    title: "Boa Prática Europeia",
    desc: 'O estudo "Taking the future into their own hands", promovido pela Comissão Europeia, distinguiu a ALU como uma boa prática de trabalho com jovens. De 114 projetos de 36 países, a ALU foi destacada entre as 12 melhores práticas.',
  },
  {
    year: "2019",
    title: "Conferência no Parlamento Europeu",
    desc: 'Na consequência da distinção europeia, surgiu o convite dos eurodeputados Carlos Coelho e Carlos Zorrinho para a Conferência "Academia de Líderes Ubuntu – uma liderança para construir pontes", no Parlamento Europeu em Bruxelas.',
  },
  {
    year: "2019",
    title: "Prémio Ibero-americano Óscar Arnulfo Romero",
    desc: "A ALU foi distinguida com o Prémio Ibero-americano de Educação em Direitos Humanos pela Organização de Estados Ibero-americanos (OEI) e a Fundação SM, com a colaboração do Ministério da Educação e da Comissão Nacional da UNESCO.",
  },
];

export default function AcademiaRecognition() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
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
          Reconhecimento
        </h1>

        <div className="space-y-6">
          {recognitions.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  {item.year}
                </span>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
