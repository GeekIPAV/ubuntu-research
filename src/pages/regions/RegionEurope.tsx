import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { RegionalHero } from "@/components/regional/RegionalHero";
import { RegionalHighlights } from "@/components/regional/RegionalHighlights";
import { RegionalStories } from "@/components/regional/RegionalStories";
import { RegionalTeam } from "@/components/regional/RegionalTeam";
import { useI18n } from "@/hooks/use-i18n";

const ACCENT = "#3B82F6";

export default function RegionEurope() {
  const { tx } = useI18n();
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title="Ubuntu na Europa" />
      <PageBreadcrumb items={[{ label: tx("Rede Global", "Global Network"), href: "/academia/rede" }, { label: tx("Europa", "Europe") }]} />

      <RegionalHero
        region={tx("Europa", "Europe")}
        subtitle={tx(
          "A sede da Academia Ubuntu. De Portugal à Bélgica, promovemos a liderança ética como ferramenta de transformação social europeia.",
          "The headquarters of Ubuntu Academy. From Portugal to Belgium, we promote ethical leadership as a tool for European social transformation."
        )}
        stats={[
          { value: "15000+", label: tx("Líderes formados", "Trained leaders") },
          { value: "40+", label: tx("Formadores", "Trainers") },
          { value: "10+", label: tx("Países", "Countries") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalHighlights
        title={tx("A sede do movimento", "Headquarters of the movement")}
        subtitle={tx(
          "Portugal como base operacional, com extensão a toda a Europa através de parcerias institucionais.",
          "Portugal as operational base, with extension across Europe through institutional partnerships."
        )}
        highlights={[
          { title: tx("Programa Nacional Portugal", "National Program Portugal"), description: tx("O maior e mais antigo programa Ubuntu, com presença em todo o território nacional.", "The largest and oldest Ubuntu program, with presence across the national territory.") },
          { title: tx("Parlamento Europeu", "European Parliament"), description: tx("Reconhecimento e apresentação do modelo Ubuntu nas instituições europeias.", "Recognition and presentation of the Ubuntu model in European institutions.") },
          { title: tx("Erasmus+ Ubuntu", "Erasmus+ Ubuntu"), description: tx("Projetos de mobilidade juvenil financiados pela Comissão Europeia.", "Youth mobility projects funded by the European Commission.") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalStories
        title={tx("Vozes da Europa", "Voices from Europe")}
        stories={[
          { quote: tx("Ubuntu mudou a forma como ensinamos liderança em Portugal.", "Ubuntu changed how we teach leadership in Portugal."), author: "Rui Marques", role: tx("Fundador, Portugal", "Founder, Portugal") },
          { quote: tx("O modelo Ubuntu é um exemplo de boas práticas para a União Europeia.", "The Ubuntu model is an example of good practices for the European Union."), author: "Sophie Berger", role: tx("Investigadora, Bélgica", "Researcher, Belgium") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalTeam
        members={[
          { name: "Rui Marques", role: tx("Fundador", "Founder"), country: "Portugal" },
          { name: "Ana Luísa Santos", role: tx("Diretora Executiva", "Executive Director"), country: "Portugal" },
          { name: "Miguel Rodrigues", role: tx("Formador Sénior", "Senior Trainer"), country: "Portugal" },
          { name: "Sophie Berger", role: tx("Investigadora", "Researcher"), country: tx("Bélgica", "Belgium") },
          { name: "Klaus Werner", role: tx("Formador", "Trainer"), country: tx("Alemanha", "Germany") },
        ]}
        accentColor={ACCENT}
      />
    </div>
  );
}
