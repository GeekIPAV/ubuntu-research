import { motion } from "framer-motion";
import { Heart, Handshake, Eye, Shield, Sparkles, Users } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const values = [
  {
    icon: Heart,
    title: "Empatia",
    desc: "Colocar-se no lugar do outro, reconhecendo as suas emoções, necessidades e perspetivas.",
  },
  {
    icon: Handshake,
    title: "Cooperação",
    desc: "Trabalhar em conjunto para objetivos comuns, valorizando a contribuição de cada pessoa.",
  },
  {
    icon: Shield,
    title: "Responsabilidade",
    desc: "Assumir o compromisso de agir de forma ética e orientada para o bem da comunidade.",
  },
  {
    icon: Eye,
    title: "Respeito",
    desc: "Reconhecer a dignidade inerente a cada ser humano, independentemente das diferenças.",
  },
  {
    icon: Sparkles,
    title: "Excelência",
    desc: "Procurar continuamente o melhor de si, com humildade e determinação.",
  },
  {
    icon: Users,
    title: "Comunidade",
    desc: "\"Eu sou porque nós somos\" — a consciência de que a nossa humanidade se constrói na relação com os outros.",
  },
];

export default function AcademiaValues() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Valores" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Valores" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Heart className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Valores
        </h1>

        <p className="text-lg text-foreground/90 leading-relaxed mb-10">
          Os valores Ubuntu são os pilares que orientam toda a ação da Academia. Estes valores
          são vividos e praticados em cada momento do percurso formativo.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.07 }}
              className="rounded-xl border border-border bg-card p-6 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-4">
                <value.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
