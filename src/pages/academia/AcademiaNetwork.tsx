import { motion } from "framer-motion";
import { Globe, Mail, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const partners = [
  { region: "Europa (11)", countries: "Portugal, Espanha, Alemanha, Bélgica, Polónia, Áustria, Finlândia, Chéquia, Reino Unido, Itália e Grécia" },
  { region: "África (13)", countries: "Guiné-Bissau, Cabo Verde, Senegal, São Tomé e Príncipe, Zimbabué, Marrocos, Moçambique, Quénia e outros" },
  { region: "América (8)", countries: "Brasil, Colômbia, Peru, Venezuela, Argentina, Equador, México e Estados Unidos" },
  { region: "Ásia e Médio Oriente (4)", countries: "Jordânia, Timor-Leste, Filipinas e Camboja" },
];

const keyPartners = [
  "Anna Lindh Foundation",
  "World Bank",
  "Virtual Educa",
  "Comissão Europeia",
  "OCDE",
  "Fundação Calouste Gulbenkian",
  "Fundación SM",
  "Parlamento Europeu",
  "UPAEP",
  "German Cooperation",
  "Britvic",
];

const programs = [
  {
    title: "Ubuntu United Nations",
    desc: "Programa que reúne representantes de 190 países numa experiência de liderança Ubuntu à escala global. Os participantes vivem uma simulação das Nações Unidas com base nos valores Ubuntu.",
  },
  {
    title: "Escolas Ubuntu",
    desc: "Rede de escolas em Portugal e no mundo que implementam a metodologia Ubuntu nos seus contextos educativos, com formação de educadores, Semanas Ubuntu e Clubes Ubuntu.",
  },
  {
    title: "ALU Casas de Acolhimento",
    desc: "Programa dirigido a jovens em casas de acolhimento, proporcionando experiências transformadoras de desenvolvimento pessoal e social.",
  },
  {
    title: "Ubuntu Reconcilia",
    desc: "Programa focado na construção de pontes e resolução de conflitos, com seminários e formações específicas para educadores e comunidades.",
  },
  {
    title: "ALU Ensino Superior",
    desc: "Extensão da metodologia Ubuntu ao ensino superior, com a criação da Rede Nacional Ubuntu e Ensino Superior, envolvendo institutos politécnicos e universidades.",
  },
  {
    title: "Missões Internacionais",
    desc: "Missões de capacitação em países como Quénia, Zimbabué, Colômbia, Alemanha e Bruxelas, formando novos líderes e disseminadores da filosofia Ubuntu.",
  },
];

export default function AcademiaNetwork() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Rede Global" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Rede Global" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Globe className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          Ubuntu Global Network
        </h1>
        <p className="text-lg text-foreground/80 italic mb-8">
          "One human family. Branches of the same tree."
        </p>

        <div className="space-y-6 text-foreground/90">
          <p className="leading-relaxed">
            A <strong>Ubuntu Global Network</strong> é a rede internacional que conecta todos os
            parceiros de implementação da metodologia Ubuntu pelo mundo. Nascida a partir da
            Academia de Líderes Ubuntu, a rede promove a partilha de boas práticas, a formação
            conjunta e o reconhecimento mútuo entre organizações de diferentes continentes, unidas
            pela visão de um mundo onde reconhecemos a genuína alteridade de todas as pessoas.
          </p>

          {/* Impacto em números */}
          <div className="not-prose my-10">
            <h2 className="font-display text-xl font-semibold text-foreground mb-5">Alcance Global</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { value: "+130 000", label: "Indivíduos alcançados" },
                { value: "+6 000", label: "Formadores qualificados" },
                { value: "190", label: "Países representados" },
                { value: "35", label: "Países com parceiros" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center">
                  <div className="font-display text-2xl font-bold text-primary">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { value: "27", label: "Países com parceiros locais" },
                { value: "4", label: "Sessões de formação noutros países" },
                { value: "76", label: "Países em edições online" },
                { value: "4", label: "Missões em preparação" },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-border bg-muted/30 p-3 text-center">
                  <div className="font-display text-lg font-semibold text-foreground">{s.value}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Presença por região */}
          <div className="not-prose my-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">Presença por Região</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {partners.map((r) => (
                <div key={r.region} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-sm font-semibold text-foreground">{r.region}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{r.countries}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Programas */}
          <div className="not-prose my-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">Programas e Iniciativas</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {programs.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="font-display text-sm font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Parceiros */}
          <div className="not-prose my-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">Parceiros Internacionais</h2>
            <div className="flex flex-wrap gap-2">
              {keyPartners.map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 mt-8">
            <h3 className="font-display text-lg font-semibold text-foreground mb-3">Contactos</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:info@ubuntuleadersacademy.org"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <Mail className="h-4 w-4" /> info@ubuntuleadersacademy.org
              </a>
              <a
                href="https://www.ubuntuleadersacademy.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <ExternalLink className="h-4 w-4" /> www.ubuntuleadersacademy.org
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/academia/impacto"
            className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Ver Impacto Detalhado
          </Link>
          <Link
            to="/academia/reconhecimento"
            className="inline-flex items-center gap-2 rounded-lg border border-border text-foreground px-5 py-2.5 text-sm font-medium hover:bg-muted/50 transition-colors"
          >
            Reconhecimento Internacional
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
