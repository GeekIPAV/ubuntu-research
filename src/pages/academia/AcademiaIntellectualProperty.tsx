import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

export default function AcademiaIntellectualProperty() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead
        title="Propriedade Intelectual"
        description="Regulamento de propriedade intelectual da metodologia Ubuntu e dos produtos do IPAV."
      />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Propriedade Intelectual" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Regulamento
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6">
          Propriedade Intelectual
        </h1>

        <div className="space-y-6 text-foreground/90 leading-relaxed">
          <p>
            A metodologia Ubuntu e todos os produtos e terminologia através dela desenvolvidos são
            propriedade do <strong>IPAV</strong> e estão protegidos por direitos de autor.
          </p>

          <p>
            A utilização da metodologia, no todo ou em parte, bem como de qualquer elemento, produto
            ou terminologia dela decorrentes, terá que ser expressamente autorizada pela Direção do IPAV.
          </p>

          <p>
            Qualquer utilização não autorizada merecerá, da parte do IPAV, todos os procedimentos
            legais, civis e criminais, considerados adequados para repor a justiça.
          </p>

          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 mt-8">
            <h2 className="font-display text-lg font-semibold text-foreground mb-3">
              Condições e responsabilidade no uso de recursos pedagógicos
            </h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Os conteúdos pedagógicos disponibilizados durante os programas do IPAV apenas se
              destinam ao uso pedagógico e sob orientação do(s) formador(es) dos mesmos. Nesse
              contexto, para os efeitos legais aplicáveis, não poderá ser dado uso público aos
              conteúdos disponibilizados nos programas, disseminar ou difundir os mesmos sem
              autorização explícita por parte do IPAV, protegendo assim a identidade de cada
              interveniente, conforme Lei de Proteção de Dados (RGPD).
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
