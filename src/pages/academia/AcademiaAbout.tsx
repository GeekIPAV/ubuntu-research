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
            A <strong>Academia de Líderes Ubuntu (ALU)</strong> é um programa de educação não-formal
            promovido pelo <strong>IPAV — Instituto Padre António Vieira</strong>, inspirado no conceito
            de educação para a interdependência — Ubuntu, <em>"Eu só posso ser pessoa através de outras pessoas."</em>
          </p>

          <p>
            O programa de capacitação é focado no desenvolvimento de cinco competências:
            autoconhecimento, autoconfiança e resiliência, empatia e serviço. Enquanto se concentra
            nesses cinco pilares, a ALU promove habilidades como trabalho em equipa, pensamento
            crítico e autorreflexivo, comunicação e resolução de problemas, encorajando e nutrindo
            o empoderamento pessoal dos participantes.
          </p>

          <p>
            A ALU é um projeto orientado para a capacitação de jovens com elevado potencial de liderança,
            provenientes de meios desafiantes ou que neles queiram trabalhar. Pretende-se acompanhar,
            facilitar, enriquecer e consolidar o desenvolvimento de cada participante enquanto líder
            ao serviço da comunidade, promovendo competências humanas e técnicas relevantes para o seu
            percurso de vida.
          </p>

          <div className="not-prose my-8">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">A ALU é:</h3>
            <div className="grid gap-3">
              {[
                "Um programa que desenvolve as competências socioemocionais e relacionais",
                "Um projeto que promove o sucesso educativo, através do desenvolvimento das competências e atitudes Ubuntu",
                "Uma intervenção que promove a educação para a cidadania, baseada numa ética do cuidado",
                "Uma cultura de gestão e resolução de conflitos estimulada pela capacidade de construir pontes",
                "Programa de educação não formal, inovador, testado em diversos contextos nacionais e internacionais",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    {i + 1}
                  </span>
                  <p className="text-sm text-foreground/90">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <p>
            A ALU é um projeto que valoriza a contribuição de cada pessoa, abraça a riqueza da diversidade,
            reconhece e respeita o valor de cada nova perspetiva. Reconhecendo o desejo compartilhado de
            construir um mundo melhor, fortalece a esperança e a motivação para intervir na sociedade e
            transformar a realidade.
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
