import { motion } from "framer-motion";
import { Newspaper, MapPin, Users, GraduationCap, Globe, Calendar, Mail, ExternalLink, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

const facts = [
  { icon: Calendar, label: "Fundação", value: "2012" },
  { icon: MapPin, label: "Sede", value: "Lisboa, Portugal" },
  { icon: Globe, label: "Países", value: "15+" },
  { icon: Users, label: "Jovens impactados", value: "50 000+" },
  { icon: GraduationCap, label: "Educadores formados", value: "5 000+" },
];

const resources = [
  { title: "Logótipo ALU (PNG)", url: "#", type: "Imagem" },
  { title: "Logótipo IPAV (PNG)", url: "#", type: "Imagem" },
  { title: "Folha de factos 2024", url: "#", type: "PDF" },
  { title: "Fotografias institucionais", url: "#", type: "ZIP" },
];

export default function AcademiaPress() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title="Press Media Kit" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Press" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Newspaper className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Press &amp; Media Kit
        </h1>

        <p className="text-lg text-foreground/90 leading-relaxed mb-10">
          Recursos e informações para jornalistas, parceiros e comunicadores que pretendem divulgar
          o trabalho da Academia de Líderes Ubuntu.
        </p>

        {/* Factos-chave */}
        <section className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-5">Factos-Chave</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-border bg-card p-5 text-center"
              >
                <fact.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{fact.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{fact.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sobre */}
        <section className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-3">Sobre a ALU</h2>
          <div className="rounded-xl border border-border bg-card p-6 space-y-3">
            <p className="text-foreground/90 leading-relaxed">
              A <strong>Academia de Líderes Ubuntu (ALU)</strong> é um programa de desenvolvimento de
              competências socioemocionais e de liderança servidora, promovido pelo IPAV — Instituto Padre
              António Vieira. Desde 2012, a ALU tem vindo a capacitar jovens e educadores em mais de 15 países,
              utilizando a filosofia Ubuntu como base para a construção de comunidades mais inclusivas e resilientes.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              O programa é reconhecido internacionalmente, tendo recebido distinções como o
              <strong> Prémio UNESCO-Hamdan</strong> e o <strong>Falling Walls Award</strong>.
            </p>
          </div>
        </section>

        {/* Recursos para download */}
        <section className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-5">Recursos para Download</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {resources.map((res) => (
              <a
                key={res.title}
                href={res.url}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 hover:bg-accent/50 transition-colors group"
              >
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">{res.title}</p>
                  <p className="text-xs text-muted-foreground">{res.type}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Redes Sociais */}
        <section className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-5">Redes Sociais</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Facebook, label: "Facebook", url: "https://www.facebook.com/academialideresubuntu", handle: "@academialideresubuntu" },
              { icon: Instagram, label: "Instagram", url: "https://www.instagram.com/academialideresubuntu", handle: "@academialideresubuntu" },
              { icon: Youtube, label: "YouTube", url: "https://www.youtube.com/@academialideresubuntu", handle: "Academia de Líderes Ubuntu" },
              { icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/company/academia-de-lideres-ubuntu", handle: "Academia de Líderes Ubuntu" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 hover:bg-accent/50 transition-colors group"
              >
                <social.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">{social.label}</p>
                  <p className="text-xs text-muted-foreground">{social.handle}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Contacto de imprensa */}
        <section>
          <h2 className="font-display text-xl font-semibold text-foreground mb-3">Contacto de Imprensa</h2>
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-foreground font-medium">Gabinete de Comunicação — IPAV</p>
                <a
                  href="mailto:comunicacao@ipav.pt"
                  className="text-sm text-primary hover:underline"
                >
                  comunicacao@ipav.pt
                </a>
                <p className="text-sm text-muted-foreground mt-2">
                  Para pedidos de entrevista, informações adicionais ou utilização de imagens e logótipos,
                  entre em contacto através do email acima.
                </p>
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
