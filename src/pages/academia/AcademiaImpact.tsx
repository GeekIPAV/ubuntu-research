import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, GraduationCap, Globe, School } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/hooks/use-site-content";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaImpact() {
  const { t, save } = useSiteContent();
  const { tx } = useI18n();

  const globalStats = [
    { icon: Users, value: "+130 000", label: tx("Indivíduos alcançados", "Individuals reached") },
    { icon: GraduationCap, value: "+6 000", label: tx("Formadores qualificados", "Qualified trainers") },
    { icon: Globe, value: "190", label: tx("Países representados", "Countries represented") },
    { icon: School, value: "500+", label: tx("Escolas parceiras", "Partner schools") },
  ];

  const competencyGains = [
    { key: "impact.comp.1", skillPt: "Autoconfiança", skillEn: "Self-confidence", gain: 34 },
    { key: "impact.comp.2", skillPt: "Desenvolvimento pessoal e profissional", skillEn: "Personal & professional development", gain: 28 },
    { key: "impact.comp.3", skillPt: "Autoestima", skillEn: "Self-esteem", gain: 24 },
    { key: "impact.comp.4", skillPt: "Autoconhecimento", skillEn: "Self-awareness", gain: 22 },
  ];

  const qualitativeImpacts = [
    { key: "impact.qual.1", titlePt: "Transformação pessoal", titleEn: "Personal transformation", descPt: "Os participantes reportam mudanças profundas no autoconhecimento, autoconfiança e capacidade de lidar com a adversidade.", descEn: "Participants report profound changes in self-awareness, self-confidence and ability to cope with adversity." },
    { key: "impact.qual.2", titlePt: "Liderança servidora", titleEn: "Servant leadership", descPt: "Jovens capacitados desenvolvem projetos de impacto social nas suas comunidades.", descEn: "Empowered young people develop social impact projects in their communities." },
    { key: "impact.qual.3", titlePt: "Comunidades mais inclusivas", titleEn: "More inclusive communities", descPt: "A metodologia Ubuntu promove o diálogo intercultural e a resolução pacífica de conflitos.", descEn: "The Ubuntu methodology promotes intercultural dialogue and peaceful conflict resolution." },
    { key: "impact.qual.4", titlePt: "Transformação educativa", titleEn: "Educational transformation", descPt: "Educadores capacitados transformam as suas práticas pedagógicas.", descEn: "Trained educators transform their pedagogical practices." },
    { key: "impact.qual.5", titlePt: "Rede global de líderes", titleEn: "Global leadership network", descPt: "A Ubuntu Global Network conecta líderes de 35 países.", descEn: "The Ubuntu Global Network connects leaders from 35 countries." },
    { key: "impact.qual.6", titlePt: "Investigação científica", titleEn: "Scientific research", descPt: "O impacto é sustentado e documentado por investigação científica publicada na Revista Ubuntu.", descEn: "Impact is sustained and documented by scientific research published in the Ubuntu Journal." },
  ];

  const milestones = [
    { year: "2010", key: "impact.mile.1", defaultPt: "Fundação da Academia de Líderes Ubuntu pelo IPAV", defaultEn: "Founding of the Ubuntu Leaders Academy by IPAV" },
    { year: "2017", key: "impact.mile.2", defaultPt: "Distinção pela Comissão Europeia como boa prática de trabalho com jovens", defaultEn: "Distinction by the European Commission as best practice in youth work" },
    { year: "2019", key: "impact.mile.3", defaultPt: "Conferência no Parlamento Europeu e Prémio Ibero-americano OEI", defaultEn: "Conference at the European Parliament and OEI Ibero-American Award" },
    { year: "2022", key: "impact.mile.4", defaultPt: "Seleção pela OCDE/UE para a Better Entrepreneurship Policy Tool", defaultEn: "Selected by OECD/EU for the Better Entrepreneurship Policy Tool" },
    { year: "2023", key: "impact.mile.5", defaultPt: "Lançamento da Ubuntu: Revista de Ciências Sociais", defaultEn: "Launch of Ubuntu: Social Sciences Journal" },
    { year: "2025", key: "impact.mile.6", defaultPt: "Ubuntu Global Network com presença em 35 países e +130 000 pessoas alcançadas", defaultEn: "Ubuntu Global Network with presence in 35 countries and 130,000+ people reached" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Impacto", "Impact")} description={tx("Resultados e impacto da Academia de Líderes Ubuntu", "Results and impact of the Ubuntu Leaders Academy")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Impacto", "Impact") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Academia de Líderes Ubuntu</span>
        </div>

        <EditableText
          value={t("impact.title", tx("Impacto", "Impact"))}
          onSave={(v) => save("impact.title", v)}
          as="h1"
          className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-8"
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {globalStats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: i * 0.08 }} className="rounded-xl border border-border bg-card p-5 text-center">
              <stat.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <section className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-2 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            {tx("Impacto Quantitativo", "Quantitative Impact")}
          </h2>
          <EditableText
            value={t("impact.quant.desc", tx("Resultados medidos em estudos de impacto sobre as competências desenvolvidas pelos participantes.", "Results measured in impact studies on competencies developed by participants."))}
            onSave={(v) => save("impact.quant.desc", v)}
            as="p"
            multiline
            className="text-sm text-muted-foreground mb-6"
          />
          <div className="space-y-4">
            {competencyGains.map((c, i) => (
              <motion.div key={c.key} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-foreground">{tx(c.skillPt, c.skillEn)}</span>
                  <span className="text-sm font-bold text-primary">+{c.gain}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-muted">
                  <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${c.gain * 2.5}%` }} transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-display text-xl font-semibold text-foreground mb-4">{tx("Impacto Qualitativo", "Qualitative Impact")}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {qualitativeImpacts.map((item, i) => (
              <motion.div key={item.key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.06 }} className="rounded-xl border border-border bg-card p-5">
                <EditableText
                  value={t(item.key + ".title", tx(item.titlePt, item.titleEn))}
                  onSave={(v) => save(item.key + ".title", v)}
                  as="h3"
                  className="font-display text-sm font-semibold text-foreground mb-2"
                />
                <EditableText
                  value={t(item.key + ".desc", tx(item.descPt, item.descEn))}
                  onSave={(v) => save(item.key + ".desc", v)}
                  as="p"
                  multiline
                  className="text-xs text-muted-foreground leading-relaxed"
                />
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-foreground mb-6">{tx("Marcos Importantes", "Key Milestones")}</h2>
          <div className="relative">
            <div className="absolute left-[18px] top-0 bottom-0 w-px bg-border" />
            <div className="space-y-5">
              {milestones.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }} className="flex gap-4 items-start">
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background">
                    <span className="text-[10px] font-bold text-primary">{m.year}</span>
                  </div>
                  <EditableText
                    value={t(m.key, tx(m.defaultPt, m.defaultEn))}
                    onSave={(v) => save(m.key, v)}
                    as="p"
                    className="text-sm text-foreground/90 pt-1.5 leading-relaxed"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
