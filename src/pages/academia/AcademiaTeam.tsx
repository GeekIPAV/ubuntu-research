import { motion } from "framer-motion";
import { Users } from "lucide-react";

const team = [
  {
    name: "Rui Marques",
    role: "Fundador e Presidente",
    bio: "Fundador da Academia de Líderes Ubuntu e impulsionador do movimento Ubuntu em Portugal.",
  },
  {
    name: "Equipa Pedagógica",
    role: "Formação e Desenvolvimento",
    bio: "Formadores certificados na metodologia Ubuntu, responsáveis pela capacitação de educadores e jovens em todo o país.",
  },
  {
    name: "Equipa de Investigação",
    role: "Investigação Científica",
    bio: "Investigadores dedicados à produção de conhecimento sobre liderança, educação e impacto social.",
  },
  {
    name: "Equipa de Comunicação",
    role: "Comunicação e Parcerias",
    bio: "Responsáveis pela divulgação do trabalho da Academia e pela gestão de parcerias institucionais.",
  },
];

export default function AcademiaTeam() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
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

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-8">
          Equipa
        </h1>

        <div className="grid sm:grid-cols-2 gap-5">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent-foreground font-display text-lg font-bold mb-4">
                {member.name.charAt(0)}
              </div>
              <h3 className="font-display text-base font-semibold text-foreground">
                {member.name}
              </h3>
              <p className="text-xs font-medium text-primary mt-0.5 mb-2">{member.role}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
