import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaRecognition() {
  const { tx } = useI18n();

  const recognitions = [
    { year: "2017", org: tx("Comissão Europeia", "European Commission"), title: tx("Boa Prática Europeia", "European Best Practice"), desc: tx("Um dos 12 projetos de referência para as melhores práticas de trabalho com pessoas jovens, selecionado entre 114 projetos de 36 países.", "One of 12 reference projects for best practices in youth work, selected from 114 projects in 36 countries.") },
    { year: "2019", org: tx("Parlamento Europeu", "European Parliament"), title: tx("Conferência no Parlamento Europeu", "Conference at the European Parliament"), desc: tx("\"Academia de Líderes Ubuntu — Liderança focada em Construir Pontes\", realizada em Bruxelas em fevereiro de 2019.", "\"Ubuntu Leaders Academy — Leadership Focused on Building Bridges\", held in Brussels in February 2019.") },
    { year: "2019", org: "OEI", title: tx("Prémio Ibero-americano Óscar Arnulfo Romero", "Ibero-American Óscar Arnulfo Romero Award"), desc: tx("Distinguida com o Prémio Ibero-americano de Educação em Direitos Humanos pela OEI e a Fundação SM.", "Distinguished with the Ibero-American Human Rights Education Award by OEI and SM Foundation.") },
    { year: "2022", org: tx("OCDE / UE", "OECD / EU"), title: "Better Entrepreneurship Policy Tool", desc: tx("Selecionada para a Better Entrepreneurship Policy Tool da OCDE/UE, pelo seu programa sobre empreendedorismo social Ubuntu.", "Selected for the OECD/EU Better Entrepreneurship Policy Tool for its Ubuntu social entrepreneurship programme.") },
    { year: "", org: "Virtual Educa", title: tx("Prémio José María Antón", "José María Antón Award"), desc: tx("Reconhecida pela Virtual Educa para Inovação Educacional com o prémio José María Antón.", "Recognised by Virtual Educa for Educational Innovation with the José María Antón Award.") },
    { year: "", org: tx("Fundação Calouste Gulbenkian", "Calouste Gulbenkian Foundation"), title: tx("Academia do Conhecimento", "Knowledge Academy"), desc: tx("Reconhecida pela Fundação Calouste Gulbenkian como Academia de Conhecimento.", "Recognised by the Calouste Gulbenkian Foundation as Knowledge Academy.") },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Reconhecimento", "Recognition")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Reconhecimento", "Recognition") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Award className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Academia de Líderes Ubuntu</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-8">
          {tx("Reconhecimento Internacional", "International Recognition")}
        </h1>
        <div className="space-y-5">
          {recognitions.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                {item.year && <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">{item.year}</span>}
                <span className="text-xs font-medium text-muted-foreground">{item.org}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
