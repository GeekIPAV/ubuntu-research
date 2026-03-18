import { motion } from "framer-motion";
import { GraduationCap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function AcademiaAbout() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6">
          Sobre a Academia
        </h1>

        <div className="prose prose-neutral max-w-none space-y-6 text-foreground/90">
          <p className="text-lg leading-relaxed">
            A <strong>Academia de Líderes Ubuntu</strong> é um programa de desenvolvimento de competências
            pessoais e sociais inspirado na filosofia africana Ubuntu — "Eu sou porque nós somos". Criada
            em Portugal, a Academia promove uma liderança servidora, ética e orientada para o bem comum.
          </p>

          <p>
            Desde a sua fundação, a Academia tem vindo a trabalhar com jovens, educadores e comunidades,
            fomentando valores como a empatia, a cooperação, a responsabilidade social e a cidadania ativa.
            O programa é reconhecido como uma boa prática educativa a nível nacional e internacional.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            {[
              { label: "Jovens impactados", value: "30 000+" },
              { label: "Escolas parceiras", value: "500+" },
              { label: "Países com implementação", value: "5" },
              { label: "Anos de atividade", value: "10+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card p-5 text-center"
              >
                <div className="font-display text-2xl font-semibold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <p>
            A Academia integra-se numa visão holística da educação, procurando formar líderes que sejam
            agentes de transformação social positiva nas suas comunidades. O trabalho é sustentado por
            investigação científica publicada na Revista Ubuntu.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/academia/missao"
            className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Missão e Visão <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/academia/metodologia"
            className="inline-flex items-center gap-2 rounded-lg border border-border text-foreground px-5 py-2.5 text-sm font-medium hover:bg-muted/50 transition-colors"
          >
            Conhecer a Metodologia
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
