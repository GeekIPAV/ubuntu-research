import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Heart,
  Compass,
  BarChart3,
  Users,
  Globe,
  Award,
  ClipboardCheck,
  Newspaper,
  ArrowRight,
  FlaskConical,
  Clock,
  Handshake } from
"lucide-react";
import { PageHead } from "@/components/PageHead";
import { LatestArticles } from "@/components/home/LatestArticles";
import { WorldMap } from "@/components/home/WorldMap";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }
};

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } }
};

const highlights = [
{ value: "+130 000", label: "Indivíduos alcançados" },
{ value: "+6 000", label: "Formadores qualificados" },
{ value: "190", label: "Países representados" },
{ value: "500+", label: "Escolas parceiras" }];


const sections = [
{
  title: "Publicações",
  desc: "Revista Ubuntu — artigos de ciências sociais e humanas com revisão por pares.",
  icon: BookOpen,
  href: "/publicacoes",
  accent: "bg-primary/8 text-primary"
},
{
  title: "Sobre a Academia",
  desc: "História, missão e visão da Academia de Líderes Ubuntu.",
  icon: GraduationCap,
  href: "/academia",
  accent: "bg-primary/8 text-primary"
},
{
  title: "Fundamentos",
  desc: "Filosofia Ubuntu, ética do cuidado e liderança servidora.",
  icon: Heart,
  href: "/academia/fundamentos",
  accent: "bg-accent/15 text-accent-foreground"
},
{
  title: "Metodologia",
  desc: "Abordagem pedagógica e modelo de educação não-formal.",
  icon: Compass,
  href: "/academia/metodologia",
  accent: "bg-accent/15 text-accent-foreground"
},
{
  title: "Impacto",
  desc: "Resultados quantitativos e qualitativos do programa Ubuntu.",
  icon: BarChart3,
  href: "/academia/impacto",
  accent: "bg-primary/8 text-primary"
},
{
  title: "Equipa",
  desc: "Conheça as pessoas por detrás da Academia de Líderes Ubuntu.",
  icon: Users,
  href: "/academia/equipa",
  accent: "bg-accent/15 text-accent-foreground"
},
{
  title: "Conselho Científico",
  desc: "Investigadores que asseguram o rigor da nossa produção.",
  icon: FlaskConical,
  href: "/academia/conselho-cientifico",
  accent: "bg-primary/8 text-primary"
},
{
  title: "Timeline",
  desc: "Marcos históricos da Academia desde a sua fundação em 2010.",
  icon: Clock,
  href: "/academia/timeline",
  accent: "bg-accent/15 text-accent-foreground"
},
{
  title: "Rede Global",
  desc: "Parceiros e líderes Ubuntu em 35 países de 5 continentes.",
  icon: Globe,
  href: "/academia/rede",
  accent: "bg-primary/8 text-primary"
},
{
  title: "Cooperação",
  desc: "Modelo de cooperação internacional e parcerias estratégicas.",
  icon: Handshake,
  href: "/academia/cooperacao",
  accent: "bg-accent/15 text-accent-foreground"
},
{
  title: "Reconhecimento",
  desc: "Prémios e distinções internacionais da metodologia Ubuntu.",
  icon: Award,
  href: "/academia/reconhecimento",
  accent: "bg-primary/8 text-primary"
},
{
  title: "Avaliação",
  desc: "Dashboard de avaliação do programa com dados analíticos.",
  icon: ClipboardCheck,
  href: "/avaliacao",
  accent: "bg-accent/15 text-accent-foreground"
},
{
  title: "Press Media Kit",
  desc: "Recursos para imprensa, factos-chave e contactos.",
  icon: Newspaper,
  href: "/academia/press",
  accent: "bg-primary/8 text-primary"
}];


export default function HomePage() {
  return (
    <div className="bg-background">
      <PageHead
        title="Ubuntu Research — Academia de Líderes Ubuntu"
        description="Portal académico e institucional da Academia de Líderes Ubuntu. Publicações, metodologia, impacto e rede global." />
      

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
          <motion.div {...fadeUp}>
            <span className="text-label mb-3 block">Portal Académico & Institucional</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground tracking-tight leading-[1.1] max-w-3xl">
              Academia de Líderes{" "}
              <span className="italic text-primary">Ubuntu</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mt-5 max-w-2xl leading-relaxed">
              Formação de líderes ao serviço das comunidades, através de uma metodologia
              reconhecida internacionalmente que une investigação científica e educação não-formal.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                to="/publicacoes"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors">
                
                <BookOpen className="w-4 h-4" />
                Explorar Publicações
              </Link>
              <Link
                to="/academia"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted/60 transition-colors">
                
                Sobre a Academia
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-border bg-surface-sunken">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-border"
            variants={stagger}
            initial="initial"
            animate="animate">
            
            {highlights.map((stat) =>
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="py-6 sm:py-8 px-4 text-center">
              
                <div className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                  {stat.value}
                </div>
                <div className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground font-medium mt-1">
                  {stat.label}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Latest articles */}
      <section className="max-w-5xl mx-auto px-6 py-14 sm:py-20 border-b border-border">
        <motion.div {...fadeUp}>
          <span className="text-label mb-2 block">Revista Ubuntu</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-foreground tracking-tight mb-8">
            Últimas Publicações
          </h2>
        </motion.div>
        <LatestArticles />
        <div className="mt-6 text-center">
          <Link
            to="/publicacoes"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Ver todas as publicações
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* World Map */}
      <section className="max-w-5xl mx-auto px-6 py-14 sm:py-20 border-b border-border">
        <motion.div {...fadeUp}>
          <span className="text-label mb-2 block">Presença Global</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-foreground tracking-tight mb-2">
            Rede em 5 Continentes
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mb-8">
            A metodologia Ubuntu está presente em mais de 35 países, com formadores qualificados e parceiros institucionais em todos os continentes.
          </p>
        </motion.div>
        <motion.div {...fadeUp}>
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <WorldMap />
          </div>
        </motion.div>
      </section>

      {/* Section blocks */}
      <section className="max-w-5xl mx-auto px-6 py-14 sm:py-20">
        <motion.div {...fadeUp}>
          <span className="text-label mb-2 block">Explorar</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-foreground tracking-tight mb-10">
            Áreas do Portal
          </h2>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={stagger}
          initial="initial"
          animate="animate">
          
          {sections.map((section) =>
          <motion.div key={section.title} variants={fadeUp}>
              <Link
              to={section.href}
              className="group block rounded-xl border border-border bg-card p-5 hover:border-primary/30 hover:shadow-sm transition-all duration-200">
              
                <div className="flex items-start gap-3.5">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${section.accent}`}>
                    <section.icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] font-semibold text-foreground group-hover:text-primary transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                      {section.desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3.5 text-[11px] uppercase tracking-[0.08em] font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                  Explorar
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Quote / CTA */}
      <section className="border-t border-border bg-surface-sunken">
        <div className="max-w-3xl mx-auto px-6 py-16 sm:py-20 text-center">
          <motion.div {...fadeUp}>
            <blockquote className="font-display text-xl sm:text-2xl italic text-foreground leading-relaxed">"Eu sou porque tu és"

            </blockquote>
            <p className="text-label mt-4">Filosofia Ubuntu</p>
            <div className="flex justify-center gap-3 mt-8">
              <Link
                to="/academia/manifesto"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                
                Ler o Manifesto
              </Link>
              <Link
                to="/academia/impacto"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted/60 transition-colors">
                
                Ver Impacto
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
    </div>);

}