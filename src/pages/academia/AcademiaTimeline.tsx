import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const timelineEvents = [
  {
    year: "2025",
    title: "ALU no World Bank Group",
    desc: "A metodologia Ubuntu é escolhida pela Vice-presidência de Ética e Justiça Interna do World Bank Group como metodologia de referência no processo interno de formação deste departamento.",
  },
  {
    year: "2023",
    title: "Casas de Acolhimento",
    desc: "A Academia de Líderes Ubuntu chega às Casas de Acolhimento, em parceria com o Instituto da Segurança Social, e à formação e qualificação profissional, através da capacitação de dirigentes e formadores do IEFP.",
  },
  {
    year: "2022",
    title: "600 participantes de 190 países no Ubuntu Nações Unidas",
    desc: "Depois de mais de 4 000 candidaturas, o projeto Ubuntu Nações Unidas atinge o objetivo de reunir líderes jovens de 190 países numa plataforma inovadora para construir diálogos de paz.",
  },
  {
    year: "2021",
    title: "Plano de Recuperação das Aprendizagens",
    desc: "O projeto ALU nas Escolas integra o Plano de Recuperação das Aprendizagens 21|23 Escola+, da Direção-Geral da Educação, tornando-se o primeiro projeto de educação da sociedade civil a integrar uma política pública e alcançar impacto sistémico.",
  },
  {
    year: "2020",
    title: "Academia de Líderes Ubuntu Digital",
    desc: "Nasce no contexto da pandemia COVID-19 com edições de participação global em português, espanhol e inglês. O e-Congresso Mundial de Líderes Ubuntu juntou mais de 500 jovens líderes de 31 países.",
  },
  {
    year: "2019",
    title: "Academia de Líderes Ubuntu Escolas",
    desc: "A ALU foi adaptada para as escolas, em parceria com a Direção-Geral de Educação e a Organização dos Estados Ibero-americanos, com o apoio de vários municípios (Lisboa, Sintra, Gaia, Odemira...) e do programa Cidadãos Ativ@s.",
  },
  {
    year: "2018",
    title: "Internacionalização",
    desc: "A Academia de Líderes Ubuntu espalha-se pelo mundo, da América do Sul à Ásia, ultrapassando os 10 000 participantes em 15 países através da capacitação de formadores e organizações.",
  },
  {
    year: "2015",
    title: "Academia Ubuntu na Guiné-Bissau",
    desc: "A Academia Ubuntu chega à Guiné-Bissau onde desenvolve um trabalho profundo de capacitação para a liderança e o empreendedorismo social com cerca de 70 jovens.",
  },
  {
    year: "2014",
    title: "Vidas Ubuntu",
    desc: "Programa de inclusão social através da metodologia storytelling, com particular atenção aos jovens provenientes de contextos vulneráveis.",
  },
  {
    year: "2011",
    title: "Incubadora Social Ubuntu",
    desc: "Projeto de inovação social que visou transformar ideias em projetos de empreendedorismo social, aberto aos participantes da 1.ª fase da Academia Ubuntu.",
  },
  {
    year: "2010",
    title: "Primeira Edição da Academia Ubuntu",
    desc: "Início da primeira Academia Ubuntu, para 50 jovens descendentes de comunidades migrantes dos bairros mais vulneráveis da região de Lisboa.",
  },
];

export default function AcademiaTimeline() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Timeline" description="Os principais marcos da Academia de Líderes Ubuntu." />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Timeline" }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Clock className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Timeline
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          Os principais marcos na jornada da Academia de Líderes Ubuntu, desde a sua fundação
          em 2010 até à expansão global.
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-border" />

          <div className="space-y-6">
            {timelineEvents.map((event, i) => (
              <motion.div
                key={`${event.year}-${event.title}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="relative flex gap-5 pl-0"
              >
                {/* Dot */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background font-display text-xs font-bold text-primary">
                  {event.year}
                </div>

                {/* Card */}
                <div className="flex-1 rounded-xl border border-border bg-card p-5 pb-4">
                  <h3 className="font-display text-sm font-semibold text-foreground mb-1">
                    {event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
