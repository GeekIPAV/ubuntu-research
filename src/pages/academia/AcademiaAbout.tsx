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

        <div className="space-y-6 text-foreground/90">
          <p className="text-lg leading-relaxed">
            A <strong>Academia de Líderes Ubuntu</strong> é um projeto de educação não-formal,
            desenvolvido pelo <strong>Instituto Padre António Vieira (IPAV)</strong>, que visa o
            <strong> desenvolvimento de competências socioemocionais</strong>, com uma forte base
            experiencial e relacional.
          </p>

          <p>
            Tem como espaço privilegiado de atuação a escola e o seu universo educativo, envolvendo
            crianças, jovens, educadores e a comunidade educativa. Contribui para a descoberta do
            sentido e propósito das crianças, jovens e dos seus educadores e, por meio disso, para
            a capacitação de novas lideranças ao serviço da comunidade.
          </p>

          {/* Públicos-alvo */}
          <div className="not-prose my-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">Para quem?</h2>
            <p className="text-sm text-muted-foreground mb-4">
              A ALU destina-se a vários públicos e idades. A abordagem é modelar e facilmente adaptável.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { label: "Crianças do 1.º Ciclo", desc: "Atividades adaptadas ao desenvolvimento infantil" },
                { label: "Jovens do 3.º Ciclo e Secundário", desc: "Programa completo de liderança Ubuntu" },
                { label: "Educadores", desc: "Formação creditada na metodologia Ubuntu" },
                { label: "Outros públicos", desc: "Adultos, adultos privados de liberdade, jovens e adultos multidesafiados" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-card p-4">
                  <h4 className="font-display text-sm font-semibold text-foreground mb-1">{item.label}</h4>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Eixos nas Escolas */}
          <div className="not-prose my-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              Eixos de capacitação nas Escolas Ubuntu
            </h2>
            <div className="grid gap-4">
              {[
                {
                  num: "1",
                  title: "Capacitação de Educadores",
                  desc: "Módulos de capacitação na metodologia Ubuntu para educadores (professores, psicólogos, assistentes sociais, assistentes operacionais). A capacitação é acreditada para o 1.º Ciclo, 3.º Ciclo e Secundário.",
                },
                {
                  num: "2",
                  title: "Semana Ubuntu",
                  desc: "Cinco dias intensivos, dinamizados pelos educadores capacitados com apoio da equipa do IPAV. Os educadores têm acesso ao manual do educador.",
                },
                {
                  num: "3",
                  title: "Clubes Ubuntu",
                  desc: "Criado após a Semana Ubuntu para manter a dinâmica da experiência vivida. O Clube tem apoio técnico da equipa IPAV e acesso a um manual com atividades propostas, mantendo o espírito Ubuntu na escola e na comunidade.",
                },
              ].map((item) => (
                <div key={item.num} className="flex gap-5 rounded-xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-lg font-bold">
                    {item.num}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conselho Científico */}
          <div className="not-prose my-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">Conselho Científico</h2>
            <p className="text-sm text-muted-foreground mb-4">
              A Academia de Líderes Ubuntu é monitorizada por uma equipa de Conselho Científico.
            </p>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { name: "José Luís Gonçalves", inst: "Escola Superior de Educação de Paula Frassinetti" },
                { name: "Madalena Alarcão", inst: "Faculdade de Psicologia e Ciências de Educação da Universidade de Coimbra" },
                { name: "Susana Fonseca", inst: "ISCTE-UL" },
              ].map((m) => (
                <div key={m.name} className="rounded-xl border border-border bg-card p-4 text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-sm font-bold mx-auto mb-3">
                    {m.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <h4 className="font-display text-sm font-semibold text-foreground">{m.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{m.inst}</p>
                </div>
              ))}
            </div>
          </div>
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
