import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { RegionalHero } from "@/components/regional/RegionalHero";
import { RegionalHighlights } from "@/components/regional/RegionalHighlights";
import { RegionalStories } from "@/components/regional/RegionalStories";
import { RegionalTeam } from "@/components/regional/RegionalTeam";
import { useI18n } from "@/hooks/use-i18n";

const ACCENT = "#8B5CF6";

export default function RegionNorthAmerica() {
  const { tx } = useI18n();
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title="Ubuntu na América do Norte" />
      <PageBreadcrumb items={[{ label: tx("Rede Global", "Global Network"), href: "/academia/rede" }, { label: tx("América do Norte", "North America") }]} />

      <RegionalHero
        region={tx("América do Norte", "North America")}
        subtitle={tx(
          "Levando a filosofia Ubuntu às comunidades norte-americanas, com foco em diversidade e inclusão.",
          "Bringing Ubuntu philosophy to North American communities, focusing on diversity and inclusion."
        )}
        stats={[
          { value: "1500+", label: tx("Líderes formados", "Trained leaders") },
          { value: "6+", label: tx("Formadores", "Trainers") },
          { value: "3+", label: tx("Países", "Countries") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalHighlights
        title={tx("Ubuntu na América do Norte", "Ubuntu in North America")}
        subtitle={tx(
          "Projetos que promovem a liderança ética e a diversidade cultural no continente norte-americano.",
          "Projects that promote ethical leadership and cultural diversity on the North American continent."
        )}
        highlights={[
          { title: tx("Universidades Ubuntu", "Ubuntu Universities"), description: tx("Parcerias com universidades americanas para integrar o modelo Ubuntu no ensino superior.", "Partnerships with American universities to integrate the Ubuntu model in higher education.") },
          { title: tx("Comunidades Urbanas", "Urban Communities"), description: tx("Programas de liderança Ubuntu em comunidades urbanas diversas.", "Ubuntu leadership programs in diverse urban communities.") },
          { title: tx("Ubuntu & Tech", "Ubuntu & Tech"), description: tx("Iniciativas que cruzam liderança ética com inovação tecnológica.", "Initiatives that cross ethical leadership with technological innovation.") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalStories
        title={tx("Vozes da América do Norte", "Voices from North America")}
        stories={[
          { quote: tx("Ubuntu oferece um modelo de liderança que é urgentemente necessário na América.", "Ubuntu offers a leadership model that is urgently needed in America."), author: "James Wilson", role: tx("Professor Universitário, EUA", "University Professor, USA") },
          { quote: tx("A filosofia Ubuntu cria pontes entre culturas diferentes nos campus universitários.", "Ubuntu philosophy creates bridges between different cultures on university campuses."), author: "Sarah Chen", role: tx("Estudante, Canadá", "Student, Canada") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalTeam
        members={[
          { name: "James Wilson", role: tx("Coordenador", "Coordinator"), country: "EUA" },
          { name: "Sarah Chen", role: tx("Formadora", "Trainer"), country: tx("Canadá", "Canada") },
          { name: "Miguel Torres", role: tx("Formador", "Trainer"), country: tx("México", "Mexico") },
        ]}
        accentColor={ACCENT}
      />
    </div>
  );
}
