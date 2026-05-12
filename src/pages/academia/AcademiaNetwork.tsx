import { motion } from "framer-motion";
import { Globe, Mail, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { NetworkVision } from "@/components/network/NetworkVision";
import { NetworkGlobalReach } from "@/components/network/NetworkGlobalReach";
import { NetworkGovernance } from "@/components/network/NetworkGovernance";
import { NetworkBoard } from "@/components/network/NetworkBoard";
import { NetworkAdvisoryCouncil } from "@/components/network/NetworkAdvisoryCouncil";
import { NetworkAcademicCircle } from "@/components/network/NetworkAcademicCircle";
import { NetworkRegionalChapters } from "@/components/network/NetworkRegionalChapters";
import { NetworkFellowship } from "@/components/network/NetworkFellowship";
import { NetworkAwards } from "@/components/network/NetworkAwards";
import { NetworkUnveiledReach } from "@/components/network/NetworkUnveiledReach";

export default function AcademiaNetwork() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title="Ubuntu Global Network" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Ubuntu Global Network" }]} />
      
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Globe className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Ubuntu Global Network
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          Ubuntu Global Network
        </h1>
        <p className="text-lg text-foreground/80 italic mb-10">
          "I am because you are"
        </p>

        <div className="space-y-16">
          <NetworkVision />
          <NetworkGlobalReach />
          <NetworkGovernance />
          <NetworkBoard />
          <NetworkAdvisoryCouncil />
          <NetworkAcademicCircle />
          <NetworkRegionalChapters />
          <NetworkFellowship />
          <NetworkAwards />
          <NetworkUnveiledReach />
        </div>

        {/* Contacto */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 mt-16">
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
