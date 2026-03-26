import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { RegionalHero } from "@/components/regional/RegionalHero";
import { RegionalHighlights } from "@/components/regional/RegionalHighlights";
import { RegionalStories } from "@/components/regional/RegionalStories";
import { RegionalTeam } from "@/components/regional/RegionalTeam";
import { useI18n } from "@/hooks/use-i18n";

const ACCENT = "#10B981";

export default function RegionAsia() {
  const { tx } = useI18n();
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title="Ubuntu na Ásia-Pacífico" />
      <PageBreadcrumb items={[{ label: tx("Rede Global", "Global Network"), href: "/academia/rede" }, { label: tx("Ásia-Pacífico", "Asia-Pacific") }]} />

      <RegionalHero
        region={tx("Ásia-Pacífico", "Asia-Pacific")}
        subtitle={tx(
          "Expandindo o Ubuntu para novas fronteiras. Da Índia ao Timor-Leste, a filosofia Ubuntu encontra ressonância nas culturas asiáticas.",
          "Expanding Ubuntu to new frontiers. From India to Timor-Leste, Ubuntu philosophy finds resonance in Asian cultures."
        )}
        stats={[
          { value: "2000+", label: tx("Líderes formados", "Trained leaders") },
          { value: "8+", label: tx("Formadores", "Trainers") },
          { value: "4+", label: tx("Países", "Countries") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalHighlights
        title={tx("Ubuntu encontra o Oriente", "Ubuntu meets the East")}
        subtitle={tx(
          "A convergência entre a filosofia Ubuntu e os valores asiáticos de harmonia e comunidade.",
          "The convergence between Ubuntu philosophy and Asian values of harmony and community."
        )}
        highlights={[
          { title: tx("Timor-Leste", "Timor-Leste"), description: tx("Programa de formação de jovens líderes em parceria com organizações locais.", "Youth leadership training program in partnership with local organizations.") },
          { title: tx("Diálogo Inter-Cultural", "Inter-Cultural Dialogue"), description: tx("Encontros entre tradições Ubuntu e práticas de liderança asiáticas.", "Encounters between Ubuntu traditions and Asian leadership practices.") },
          { title: tx("Ubuntu Digital Ásia", "Ubuntu Digital Asia"), description: tx("Plataformas digitais de formação para alcançar comunidades remotas.", "Digital training platforms to reach remote communities.") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalStories
        title={tx("Vozes da Ásia-Pacífico", "Voices from Asia-Pacific")}
        stories={[
          { quote: tx("Ubuntu alinha-se perfeitamente com os nossos valores de comunidade e harmonia.", "Ubuntu aligns perfectly with our values of community and harmony."), author: "Priya Sharma", role: tx("Educadora, Índia", "Educator, India") },
          { quote: tx("Em Timor-Leste, Ubuntu deu voz aos jovens que antes não tinham espaço.", "In Timor-Leste, Ubuntu gave a voice to youth who previously had no space."), author: "José da Costa", role: tx("Facilitador, Timor-Leste", "Facilitator, Timor-Leste") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalTeam
        members={[
          { name: "José da Costa", role: tx("Coordenador", "Coordinator"), country: "Timor-Leste" },
          { name: "Priya Sharma", role: tx("Formadora", "Trainer"), country: tx("Índia", "India") },
          { name: "Anh Nguyen", role: tx("Formador", "Trainer"), country: "Vietnam" },
        ]}
        accentColor={ACCENT}
      />
    </div>
  );
}
