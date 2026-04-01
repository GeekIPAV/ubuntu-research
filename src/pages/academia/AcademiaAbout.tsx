import { motion } from "framer-motion";
import { GraduationCap, ArrowRight, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/hooks/use-site-content";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaAbout() {
  const { t, save } = useSiteContent();
  const { tx } = useI18n();

  const impactStats = [
    { label: tx("Indivíduos alcançados", "Individuals reached"), value: "+130 000" },
    { label: tx("Formadores qualificados", "Qualified trainers"), value: "+6 000" },
    { label: tx("Países alcançados", "Countries reached"), value: "190" },
    { label: tx("Países com parceiros locais", "Countries with local partners"), value: "35" },
  ];

  const regions = [
    { name: tx("Europa", "Europe"), count: 11, countriesPt: "Portugal, Espanha, Alemanha, Bélgica, Polónia, Áustria, Finlândia, Chéquia, Reino Unido, Itália e Grécia", countriesEn: "Portugal, Spain, Germany, Belgium, Poland, Austria, Finland, Czechia, United Kingdom, Italy and Greece" },
    { name: tx("África", "Africa"), count: 13, countriesPt: "Guiné-Bissau, Cabo Verde, Senegal, São Tomé e Príncipe, Zimbabué, Marrocos e outros", countriesEn: "Guinea-Bissau, Cape Verde, Senegal, São Tomé e Príncipe, Zimbabwe, Morocco and others" },
    { name: tx("América", "Americas"), count: 8, countriesPt: "Brasil, Colômbia, Peru, Venezuela, Argentina, Equador, México e Estados Unidos", countriesEn: "Brazil, Colombia, Peru, Venezuela, Argentina, Ecuador, Mexico and United States" },
    { name: tx("Ásia e Médio Oriente", "Asia & Middle East"), count: 4, countriesPt: "Jordânia, Timor-Leste, Filipinas e Camboja", countriesEn: "Jordan, East Timor, Philippines and Cambodia" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Sobre", "About")} description={tx("Sobre a Academia de Líderes Ubuntu", "About the Ubuntu Leaders Academy")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Sobre", "About") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <EditableText
          value={t("about.title", tx("Sobre a Academia", "About the Academy"))}
          onSave={(v) => save("about.title", v)}
          as="h1"
          className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6"
        />

        <div className="space-y-6 text-foreground/90">
          <EditableText
            value={t("about.intro", tx(
              "A Academia de Líderes Ubuntu (ALU) é um projeto de educação não-formal, desenvolvido pelo Instituto Padre António Vieira (IPAV), que visa o desenvolvimento de competências socioemocionais, com uma forte base experiencial e relacional. Inspira-se na filosofia Ubuntu — \"Eu só posso ser pessoa através de outras pessoas.\"",
              "The Ubuntu Leaders Academy (ULA) is a non-formal education project developed by the Instituto Padre António Vieira (IPAV), aimed at developing socio-emotional competencies through a strong experiential and relational approach. It is inspired by the Ubuntu philosophy — \"I can only be a person through other people.\""
            ))}
            onSave={(v) => save("about.intro", v)}
            as="p"
            multiline
            className="text-lg leading-relaxed"
          />

          <EditableText
            value={t("about.scope", tx(
              "Tem como espaço privilegiado de atuação a escola e o seu universo educativo, envolvendo crianças, jovens, educadores e a comunidade educativa. Contribui para a descoberta do sentido e propósito das crianças, jovens e dos seus educadores e, por meio disso, para a capacitação de novas lideranças ao serviço da comunidade.",
              "Its primary setting is schools and the educational environment, involving children, young people, educators and the educational community. It contributes to helping children, young people and their educators discover meaning and purpose, and through this, to developing new leaders in service of the community."
            ))}
            onSave={(v) => save("about.scope", v)}
            as="p"
            multiline
          />

          {/* Global Impact */}
          <div className="not-prose my-10">
            <h2 className="font-display text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              {tx("Impacto Global", "Global Impact")}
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

          {/* Reach by Region */}
          <div className="not-prose my-8">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              {tx("Alcance por Região", "Reach by Region")}
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {regions.map((region) => (
                <div key={region.name} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-sm font-semibold text-foreground">{region.name}</h4>
                    <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      {region.count} {tx("países", "countries")}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{tx(region.countriesPt, region.countriesEn)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Target audiences */}
          <div className="not-prose my-8">
            <EditableText
              value={t("about.audience.title", tx("Para quem?", "Who is it for?"))}
              onSave={(v) => save("about.audience.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-2"
            />
            <EditableText
              value={t("about.audience.desc", tx(
                "A ALU destina-se a vários públicos e idades. A abordagem é modelar e facilmente adaptável.",
                "ULA is designed for various audiences and ages. The approach is modular and easily adaptable."
              ))}
              onSave={(v) => save("about.audience.desc", v)}
              as="p"
              multiline
              className="text-sm text-muted-foreground mb-4"
            />
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { key: "about.aud.1", labelPt: "Crianças do 1.º Ciclo", labelEn: "Primary school children", descPt: "Atividades adaptadas ao desenvolvimento infantil", descEn: "Activities adapted to child development" },
                { key: "about.aud.2", labelPt: "Jovens do 3.º Ciclo e Secundário", labelEn: "Secondary school students", descPt: "Programa completo de liderança Ubuntu", descEn: "Complete Ubuntu leadership programme" },
                { key: "about.aud.3", labelPt: "Educadores", labelEn: "Educators", descPt: "Formação creditada na metodologia Ubuntu", descEn: "Accredited training in the Ubuntu methodology" },
                { key: "about.aud.4", labelPt: "Outros públicos", labelEn: "Other audiences", descPt: "Adultos, adultos privados de liberdade, jovens e adultos multidesafiados", descEn: "Adults, incarcerated adults, multi-challenged youth and adults" },
              ].map((item) => (
                <div key={item.key} className="rounded-xl border border-border bg-card p-4">
                  <EditableText
                    value={t(item.key + ".label", tx(item.labelPt, item.labelEn))}
                    onSave={(v) => save(item.key + ".label", v)}
                    as="h3"
                    className="font-display text-sm font-semibold text-foreground mb-1"
                  />
                  <EditableText
                    value={t(item.key + ".desc", tx(item.descPt, item.descEn))}
                    onSave={(v) => save(item.key + ".desc", v)}
                    as="p"
                    className="text-xs text-muted-foreground"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* School axes */}
          <div className="not-prose my-8">
            <EditableText
              value={t("about.axes.title", tx("Eixos de capacitação nas Escolas Ubuntu", "Training axes in Ubuntu Schools"))}
              onSave={(v) => save("about.axes.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-4"
            />
            <div className="grid gap-4">
              {[
                { key: "about.axis.1", num: "1", titlePt: "Capacitação de Educadores", titleEn: "Educator Training", descPt: "Módulos de capacitação na metodologia Ubuntu para educadores (professores, psicólogos, assistentes sociais, assistentes operacionais). A capacitação é acreditada para o 1.º Ciclo, 3.º Ciclo e Secundário.", descEn: "Ubuntu methodology training modules for educators (teachers, psychologists, social workers, operational staff). Training is accredited for primary and secondary levels." },
                { key: "about.axis.2", num: "2", titlePt: "Semana Ubuntu", titleEn: "Ubuntu Week", descPt: "Cinco dias intensivos, dinamizados pelos educadores capacitados com apoio da equipa do IPAV. Os educadores têm acesso ao manual do educador.", descEn: "Five intensive days led by trained educators with IPAV team support. Educators have access to the educator's manual." },
                { key: "about.axis.3", num: "3", titlePt: "Clubes Ubuntu", titleEn: "Ubuntu Clubs", descPt: "Criado após a Semana Ubuntu para manter a dinâmica da experiência vivida. O Clube tem apoio técnico da equipa IPAV e acesso a um manual com atividades propostas.", descEn: "Created after Ubuntu Week to maintain the momentum. The Club receives technical support from the IPAV team and access to a manual with proposed activities." },
              ].map((item) => (
                <div key={item.key} className="flex gap-5 rounded-xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-lg font-bold">{item.num}</div>
                  <div>
                    <EditableText
                      value={t(item.key + ".title", tx(item.titlePt, item.titleEn))}
                      onSave={(v) => save(item.key + ".title", v)}
                      as="h3"
                      className="font-display text-sm font-semibold text-foreground mb-1"
                    />
                    <EditableText
                      value={t(item.key + ".desc", tx(item.descPt, item.descEn))}
                      onSave={(v) => save(item.key + ".desc", v)}
                      as="p"
                      multiline
                      className="text-sm text-muted-foreground leading-relaxed"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ubuntu Global Network */}
          <div className="not-prose my-8 rounded-xl border border-primary/20 bg-primary/5 p-6">
            <EditableText
              value={t("about.ugn.title", "Ubuntu Global Network")}
              onSave={(v) => save("about.ugn.title", v)}
              as="h2"
              className="font-display text-xl font-semibold text-foreground mb-2"
            />
            <p className="text-sm text-foreground/80 leading-relaxed mb-3"><em>"One human family. Branches of the same tree."</em></p>
            <EditableText
              value={t("about.ugn.text", tx(
                "A Ubuntu Global Network é a rede internacional que liga todos os parceiros de implementação da metodologia Ubuntu pelo mundo. A rede promove a partilha de boas práticas, a formação conjunta e o reconhecimento mútuo entre organizações de diferentes continentes.",
                "The Ubuntu Global Network is the international network connecting all implementation partners of the Ubuntu methodology worldwide. The network promotes sharing best practices, joint training and mutual recognition between organisations from different continents."
              ))}
              onSave={(v) => save("about.ugn.text", v)}
              as="p"
              multiline
              className="text-sm text-muted-foreground leading-relaxed"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/academia/missao" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors">
            {tx("Missão e Visão", "Mission & Vision")} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/academia/metodologia" className="inline-flex items-center gap-2 rounded-lg border border-border text-foreground px-5 py-2.5 text-sm font-medium hover:bg-muted/50 transition-colors">
            {tx("Conhecer a Metodologia", "Discover the Methodology")}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
