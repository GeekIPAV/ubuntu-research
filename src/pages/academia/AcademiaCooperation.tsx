import { motion } from "framer-motion";
import { Handshake } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";

export default function AcademiaCooperation() {
  const { tx } = useI18n();

  const principles = [
    { title: tx("Capacitação", "Capacity Building"), desc: tx("A Academia de Líderes Ubuntu aposta na capacitação, através do investimento em agentes locais capazes de replicar a formação nos seus contextos.", "The Ubuntu Leaders Academy invests in capacity building through local agents capable of replicating training in their contexts.") },
    { title: "Open Source", desc: tx("O modelo de cooperação está assente no princípio da partilha do método e dos materiais em open source de acesso livre e gratuito, mediante celebração de acordo de cooperação.", "The cooperation model is based on sharing the method and materials in open source, free of charge, upon signing a cooperation agreement.") },
    { title: "Wiki Ubuntu", desc: tx("Esta é uma proposta aberta, sempre disponível para receber os contributos de todos. Acreditamos na importância de adaptar os conteúdos à cultura e especificidade do contexto.", "This is an open proposal, always available for contributions. We believe in adapting content to the culture and specificity of each context.") },
    { title: tx("Trabalho em Rede", "Networking"), desc: tx("Acreditamos na riqueza da cooperação, dando ênfase à construção de uma rede de parcerias entre organizações alinhadas com os princípios da Academia.", "We believe in the richness of cooperation, emphasising building a network of partnerships between organisations aligned with the Academy's principles.") },
  ];

  const steps = [
    { num: "1", title: tx("Manifestação de Interesse", "Expression of Interest"), desc: tx("Uma entidade que deseje organizar a formação deverá manifestar o seu interesse ao IPAV através do site ou email.", "An organisation wishing to organise training should express their interest to IPAV via website or email.") },
    { num: "2", title: tx("Celebração do Protocolo de Cooperação", "Cooperation Protocol"), desc: tx("Mediante uma decisão conjunta positiva, deverá ser celebrado o protocolo de cooperação.", "Upon a positive joint decision, a cooperation protocol is signed.") },
    { num: "3", title: tx("Preparação", "Preparation"), desc: tx("A coordenação e gestão da formação será da responsabilidade da entidade anfitriã e dos parceiros locais.", "Coordination and management is the responsibility of the host entity and local partners.") },
    { num: "4", title: tx("Dinamização, Avaliação e Relatório", "Delivery, Assessment & Report"), desc: tx("Cabe à equipa de animadores a adequação dos planos de sessão ao contexto e a elaboração de um relatório final.", "The facilitation team adapts session plans to the context and produces a final report.") },
    { num: "5", title: "Follow Up", desc: tx("Após a formação, a entidade responsável deverá acompanhar o processo de disseminação.", "After training, the responsible entity should follow the dissemination process.") },
    { num: "6", title: "Ubuntu Global Network", desc: tx("As instituições promotoras são convidadas a aderir à Ubuntu Global Network (UGN).", "Promoting institutions are invited to join the Ubuntu Global Network (UGN).") },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={tx("Modelo de Cooperação", "Cooperation Model")} />
      <PageBreadcrumb items={[{ label: tx("Academia", "Academy"), href: "/academia" }, { label: tx("Cooperação", "Cooperation") }]} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Handshake className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Academia de Líderes Ubuntu</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">{tx("Modelo de Cooperação", "Cooperation Model")}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
          {tx(
            "Foi desenvolvido um modelo de cooperação que torna o projeto acessível a qualquer entidade que se sinta motivada a trabalhar através do método Ubuntu, em qualquer lugar do mundo.",
            "A cooperation model has been developed that makes the project accessible to any organisation motivated to work through the Ubuntu method, anywhere in the world."
          )}
        </p>

        <h2 className="font-display text-xl font-semibold text-foreground mb-5">{tx("Princípios Orientadores", "Guiding Principles")}</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {principles.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.07 }} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-display text-sm font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="font-display text-xl font-semibold text-foreground mb-5">{tx("Passos do Modelo", "Model Steps")}</h2>
        <div className="space-y-4 mb-12">
          {steps.map((step, i) => (
            <motion.div key={step.num} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: i * 0.06 }} className="flex gap-5 rounded-xl border border-border bg-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-lg font-bold">{step.num}</div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">{tx("Logística, Materiais e Recursos", "Logistics, Materials & Resources")}</h3>
          <p className="text-sm text-foreground/80 leading-relaxed mb-3">
            {tx("Para que a formação se possa realizar, a entidade responsável deverá planear a ação em articulação com o IPAV.", "For training to take place, the responsible entity must plan in coordination with IPAV.")}
          </p>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>{tx("Parcerias e divulgação", "Partnerships and outreach")}</li>
            <li>{tx("Seleção de participantes", "Participant selection")}</li>
            <li>{tx("Equipa de animadores Ubuntu", "Ubuntu facilitators team")}</li>
            <li>{tx("Local de formação adequado", "Suitable training venue")}</li>
            <li>{tx("Alimentação e recursos técnicos", "Catering and technical resources")}</li>
            <li>{tx("Certificados e kits Ubuntu", "Certificates and Ubuntu kits")}</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
