import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen, GraduationCap, Heart, Compass, BarChart3, Users, Globe, Award,
  ClipboardCheck, Newspaper, ArrowRight, FlaskConical, Clock, Handshake,
} from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { LatestArticles } from "@/components/home/LatestArticles";
import { WorldMap } from "@/components/home/WorldMap";
import { useI18n } from "@/hooks/use-i18n";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } },
};

export default function HomePage() {
  const { tx } = useI18n();

  const highlights = [
    { value: "+130 000", label: tx("Indivíduos alcançados", "Individuals reached") },
    { value: "+6 000", label: tx("Formadores qualificados", "Qualified trainers") },
    { value: "190", label: tx("Países representados", "Countries represented") },
    { value: "500+", label: tx("Escolas parceiras", "Partner schools") },
  ];

  const sections = [
    { title: tx("Publicações", "Publications"), desc: tx("Revista Ubuntu — artigos de ciências sociais e humanas com revisão por pares.", "Ubuntu Journal — peer-reviewed social and human sciences articles."), icon: BookOpen, href: "/publicacoes", accent: "bg-primary/8 text-primary" },
    { title: tx("Sobre a Academia", "About the Academy"), desc: tx("História, missão e visão da Academia de Líderes Ubuntu.", "History, mission and vision of the Ubuntu Leaders Academy."), icon: GraduationCap, href: "/academia", accent: "bg-primary/8 text-primary" },
    { title: tx("Fundamentos", "Foundations"), desc: tx("Filosofia Ubuntu, ética do cuidado e liderança servidora.", "Ubuntu philosophy, ethics of care and servant leadership."), icon: Heart, href: "/academia/fundamentos", accent: "bg-accent/15 text-accent-foreground" },
    { title: tx("Metodologia", "Methodology"), desc: tx("Abordagem pedagógica e modelo de educação não-formal.", "Pedagogical approach and non-formal education model."), icon: Compass, href: "/academia/metodologia", accent: "bg-accent/15 text-accent-foreground" },
    { title: tx("Impacto", "Impact"), desc: tx("Resultados quantitativos e qualitativos do programa Ubuntu.", "Quantitative and qualitative results of the Ubuntu programme."), icon: BarChart3, href: "/academia/impacto", accent: "bg-primary/8 text-primary" },
    { title: tx("Equipa", "Team"), desc: tx("Conheça as pessoas por detrás da Academia de Líderes Ubuntu.", "Meet the people behind the Ubuntu Leaders Academy."), icon: Users, href: "/academia/equipa", accent: "bg-accent/15 text-accent-foreground" },
    { title: tx("Conselho Científico", "Scientific Council"), desc: tx("Investigadores que asseguram o rigor da nossa produção.", "Researchers ensuring the rigour of our output."), icon: FlaskConical, href: "/academia/conselho-cientifico", accent: "bg-primary/8 text-primary" },
    { title: "Timeline", desc: tx("Marcos históricos da Academia desde a sua fundação em 2010.", "Historical milestones of the Academy since its founding in 2010."), icon: Clock, href: "/academia/timeline", accent: "bg-accent/15 text-accent-foreground" },
    { title: tx("Rede Global", "Global Network"), desc: tx("Parceiros e líderes Ubuntu em 35 países de 5 continentes.", "Partners and Ubuntu leaders in 35 countries across 5 continents."), icon: Globe, href: "/academia/rede", accent: "bg-primary/8 text-primary" },
    { title: tx("Cooperação", "Cooperation"), desc: tx("Modelo de cooperação internacional e parcerias estratégicas.", "International cooperation model and strategic partnerships."), icon: Handshake, href: "/academia/cooperacao", accent: "bg-accent/15 text-accent-foreground" },
    { title: tx("Reconhecimento", "Recognition"), desc: tx("Prémios e distinções internacionais da metodologia Ubuntu.", "International awards and distinctions for the Ubuntu methodology."), icon: Award, href: "/academia/reconhecimento", accent: "bg-primary/8 text-primary" },
    { title: tx("Avaliação", "Assessment"), desc: tx("Dashboard de avaliação do programa com dados analíticos.", "Programme assessment dashboard with analytical data."), icon: ClipboardCheck, href: "/avaliacao", accent: "bg-accent/15 text-accent-foreground" },
    { title: "Press Media Kit", desc: tx("Recursos para imprensa, factos-chave e contactos.", "Press resources, key facts and contacts."), icon: Newspaper, href: "/academia/press", accent: "bg-primary/8 text-primary" },
  ];

  return (
    <div className="bg-background">
      <PageHead
        title={tx("Ubuntu Research — Academia de Líderes Ubuntu", "Ubuntu Research — Ubuntu Leaders Academy")}
        description={tx("Portal académico e institucional da Academia de Líderes Ubuntu.", "Academic and institutional portal of the Ubuntu Leaders Academy.")}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
          <motion.div {...fadeUp}>
            <span className="text-label mb-3 block">{tx("Portal Académico & Institucional", "Academic & Institutional Portal")}</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground tracking-tight leading-[1.1] max-w-3xl">
              {tx("Academia de Líderes", "Ubuntu Leaders")}{" "}
              <span className="italic text-primary">Ubuntu</span>
              {tx("", " Academy")}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mt-5 max-w-2xl leading-relaxed">
              {tx(
                "Formação de líderes ao serviço das comunidades, através de uma metodologia reconhecida internacionalmente que une investigação científica e educação não-formal.",
                "Training leaders to serve communities through an internationally recognised methodology that combines scientific research and non-formal education."
              )}
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/publicacoes" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-all duration-200 active:scale-[0.98]">
                <BookOpen className="w-4 h-4" />
                {tx("Explorar Publicações", "Explore Publications")}
              </Link>
              <Link to="/academia" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted/60 transition-all duration-200 active:scale-[0.98] group">
                {tx("Sobre a Academia", "About the Academy")}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-border bg-surface-sunken">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-border" variants={stagger} initial="initial" animate="animate">
            {highlights.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="py-6 sm:py-8 px-4 text-center group">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">{stat.value}</div>
                <div className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground font-medium mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Latest articles */}
      <section className="max-w-5xl mx-auto px-6 py-14 sm:py-20 border-b border-border">
        <motion.div {...fadeUp}>
          <span className="text-label mb-2 block">{tx("Revista Ubuntu", "Ubuntu Journal")}</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-foreground tracking-tight mb-8">
            {tx("Últimas Publicações", "Latest Publications")}
          </h2>
        </motion.div>
        <LatestArticles />
        <div className="mt-6 text-center">
          <Link to="/publicacoes" className="inline-flex items-center gap-2 text-sm font-medium text-primary link-underline group">
            {tx("Ver todas as publicações", "View all publications")}
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </section>

      {/* World Map */}
      <section className="max-w-5xl mx-auto px-6 py-14 sm:py-20 border-b border-border">
        <motion.div {...fadeUp}>
          <span className="text-label mb-2 block">{tx("Presença Global", "Global Presence")}</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-foreground tracking-tight mb-2">
            {tx("Rede em 5 Continentes", "Network Across 5 Continents")}
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mb-8">
            {tx(
              "A metodologia Ubuntu está presente em mais de 35 países, com formadores qualificados e parceiros institucionais em todos os continentes.",
              "The Ubuntu methodology is present in over 35 countries, with qualified trainers and institutional partners on every continent."
            )}
          </p>
        </motion.div>
        <motion.div {...fadeUp}>
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6 card-hover">
            <WorldMap />
          </div>
        </motion.div>
      </section>

      {/* Section blocks */}
      <section className="max-w-5xl mx-auto px-6 py-14 sm:py-20">
        <motion.div {...fadeUp}>
          <span className="text-label mb-2 block">{tx("Explorar", "Explore")}</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-foreground tracking-tight mb-10">
            {tx("Áreas do Portal", "Portal Sections")}
          </h2>
        </motion.div>
        <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" variants={stagger} initial="initial" animate="animate">
          {sections.map((section) => (
            <motion.div key={section.href} variants={fadeUp}>
              <Link to={section.href} className="group block rounded-xl border border-border bg-card p-5 card-hover">
                <div className="flex items-start gap-3.5">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg icon-container ${section.accent}`}>
                    <section.icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] font-semibold text-foreground group-hover:text-primary transition-colors duration-200">{section.title}</h3>
                    <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed line-clamp-2">{section.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3.5 text-[11px] uppercase tracking-[0.08em] font-semibold text-muted-foreground group-hover:text-primary transition-colors duration-200">
                  {tx("Explorar", "Explore")}
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Quote / CTA */}
      <section className="border-t border-border bg-surface-sunken">
        <div className="max-w-3xl mx-auto px-6 py-16 sm:py-20 text-center">
          <motion.div {...fadeUp}>
            <blockquote className="font-display text-xl sm:text-2xl italic text-foreground leading-relaxed">
              {tx("\"Eu sou porque tu és\"", "\"I am because you are\"")}
            </blockquote>
            <p className="text-label mt-4">{tx("Filosofia Ubuntu", "Ubuntu Philosophy")}</p>
            <div className="flex justify-center gap-3 mt-8">
              <Link to="/academia/manifesto" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all duration-200 active:scale-[0.98]">
                {tx("Ler o Manifesto", "Read the Manifesto")}
              </Link>
              <Link to="/academia/impacto" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted/60 transition-all duration-200 active:scale-[0.98]">
                {tx("Ver Impacto", "View Impact")}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-muted-foreground">
          <span>© {new Date().getFullYear()} Academia de Líderes Ubuntu · IPAV</span>
          <span className="font-mono-data">ISSN 2975-9072</span>
        </div>
      </footer>
    </div>
  );
}
