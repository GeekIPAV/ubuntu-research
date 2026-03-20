import { motion } from "framer-motion";
import { GraduationCap, ArrowRight, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Link } from "react-router-dom";

const impactStats = [
  { label: "Indivíduos alcançados", value: "+130 000" },
  { label: "Formadores qualificados", value: "+6 000" },
  { label: "Países alcançados", value: "190" },
  { label: "Países com parceiros locais", value: "35" },
];

const regions = [
  { name: "Europa", count: 11, countries: "Portugal, Espanha, Alemanha, Bélgica, Polónia, Áustria, Finlândia, Chéquia, Reino Unido, Itália e Grécia" },
  { name: "África", count: 13, countries: "Guiné-Bissau, Cabo Verde, Senegal, São Tomé e Príncipe, Zimbabué, Marrocos e outros" },
  { name: "América", count: 8, countries: "Brasil, Colômbia, Peru, Venezuela, Argentina, Equador, México e Estados Unidos" },
  { name: "Ásia e Médio Oriente", count: 4, countries: "Jordânia, Timor-Leste, Filipinas e Camboja" },
];

export default function AcademiaAbout() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Sobre" description="Sobre a Academia de Líderes Ubuntu" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Sobre" }]} />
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
            A <strong>Academia de Líderes Ubuntu (ALU)</strong> é um projeto de educação não-formal,
            desenvolvido pelo <strong>Instituto Padre António Vieira (IPAV)</strong>, que visa o
            <strong> desenvolvimento de competências socioemocionais</strong>, com uma forte base
            experiencial e relacional. Inspira-se na filosofia Ubuntu — <em>"Eu só posso ser pessoa
            através de outras pessoas."</em>
          </p>

          <p>
            Tem como espaço privilegiado de atuação a escola e o seu universo educativo, envolvendo
            crianças, jovens, educadores e a comunidade educativa. Contribui para a descoberta do
            sentido e propósito das crianças, jovens e dos seus educadores e, por meio disso, para
            a capacitação de novas lideranças ao serviço da comunidade.
          </p>

          {/* Impacto Global */}
          <div className="not-prose my-10">
            <h2 className="font-display text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Impacto Global
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {impactStats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border bg-card p-4 text-center">
                  <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Alcance por Região */}
          <div className="not-prose my-8">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              Alcance por Região
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {regions.map((region) => (
                <div key={region.name} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-sm font-semibold text-foreground">{region.name}</h4>
                    <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      {region.count} países
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{region.countries}</p>
                </div>
              ))}
            </div>
          </div>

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
                  desc: "Criado após a Semana Ubuntu para manter a dinâmica da experiência vivida. O Clube tem apoio técnico da equipa IPAV e acesso a um manual com atividades propostas.",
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

          {/* Ubuntu Global Network */}
          <div className="not-prose my-8 rounded-xl border border-primary/20 bg-primary/5 p-6">
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">Ubuntu Global Network</h2>
            <p className="text-sm text-foreground/80 leading-relaxed mb-3">
              <em>"One human family. Branches of the same tree."</em>
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A Ubuntu Global Network é a rede internacional que liga todos os parceiros de implementação
              da metodologia Ubuntu pelo mundo. A rede promove a partilha de boas práticas, a formação
              conjunta e o reconhecimento mútuo entre organizações de diferentes continentes.
            </p>
            <p className="text-xs text-muted-foreground mt-3">
              Contacto: info@ubuntuleadersacademy.org · www.ubuntuleadersacademy.org
            </p>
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
