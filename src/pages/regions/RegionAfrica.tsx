import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { RegionalHero } from "@/components/regional/RegionalHero";
import { RegionalHighlights } from "@/components/regional/RegionalHighlights";
import { RegionalStories } from "@/components/regional/RegionalStories";
import { RegionalTeam } from "@/components/regional/RegionalTeam";
import { RegionalAgenda } from "@/components/regional/RegionalAgenda";
import { useI18n } from "@/hooks/use-i18n";

const ACCENT = "#E07B39";

export default function RegionAfrica() {
  const { tx } = useI18n();
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title="Ubuntu em África" />
      <PageBreadcrumb items={[{ label: tx("Rede Global", "Global Network"), href: "/academia/rede" }, { label: tx("África", "Africa") }]} />

      <RegionalHero
        region={tx("África", "Africa")}
        subtitle={tx(
          "As raízes da filosofia Ubuntu. Da África Austral à África Oriental, promovemos liderança ética e transformação social.",
          "The roots of Ubuntu philosophy. From Southern to Eastern Africa, we promote ethical leadership and social transformation."
        )}
        stats={[
          { value: "8000+", label: tx("Líderes formados", "Trained leaders") },
          { value: "25+", label: tx("Formadores", "Trainers") },
          { value: "12+", label: tx("Países", "Countries") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalHighlights
        title={tx("O berço do Ubuntu", "The birthplace of Ubuntu")}
        subtitle={tx(
          "Projetos que honram as raízes africanas da filosofia Ubuntu, adaptados aos contextos locais.",
          "Projects that honor the African roots of Ubuntu philosophy, adapted to local contexts."
        )}
        highlights={[
          { title: tx("Ubuntu nas Escolas", "Ubuntu in Schools"), description: tx("Integração do modelo Ubuntu no currículo escolar em Moçambique e Angola.", "Integration of the Ubuntu model in the school curriculum in Mozambique and Angola.") },
          { title: tx("Formação de Formadores", "Train the Trainers"), description: tx("Programa intensivo para desenvolver capacidade local de facilitação.", "Intensive program to develop local facilitation capacity.") },
          { title: tx("Comunidades Ubuntu", "Ubuntu Communities"), description: tx("Redes comunitárias de líderes Ubuntu em contextos rurais e urbanos.", "Community networks of Ubuntu leaders in rural and urban contexts.") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalStories
        title={tx("Vozes de África", "Voices from Africa")}
        stories={[
          { quote: tx("Ubuntu trouxe de volta o sentido de comunidade que estávamos a perder.", "Ubuntu brought back the sense of community we were losing."), author: "Amara Diallo", role: tx("Líder Comunitário, Quénia", "Community Leader, Kenya") },
          { quote: tx("A metodologia Ubuntu transforma a relação entre educadores e jovens.", "Ubuntu methodology transforms the relationship between educators and youth."), author: "Fatima Nkosi", role: tx("Educadora, Moçambique", "Educator, Mozambique") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalTeam
        members={[
          { name: "João Piedade", role: tx("Coordenador Regional", "Regional Coordinator"), country: "Angola" },
          { name: "Celeste Mahanjane", role: tx("Formadora", "Trainer"), country: tx("Moçambique", "Mozambique") },
          { name: "David Ochieng", role: tx("Formador", "Trainer"), country: tx("Quénia", "Kenya") },
          { name: "Grace Mwangi", role: tx("Formadora", "Trainer"), country: tx("Quénia", "Kenya") },
          { name: "Paulo Mendes", role: tx("Formador", "Trainer"), country: tx("Cabo Verde", "Cape Verde") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalAgenda
        events={[
          { title: tx("Encontro Ubuntu em Maputo", "Ubuntu Meeting in Maputo"), description: tx("Reunião anual de formadores africanos.", "Annual meeting of African trainers."), status: "past" },
          { title: tx("Programa Piloto no Ruanda", "Pilot Program in Rwanda"), description: tx("Novo programa de liderança Ubuntu para jovens no Ruanda.", "New Ubuntu leadership program for youth in Rwanda."), status: "upcoming" },
        ]}
        accentColor={ACCENT}
      />
    </div>
  );
}
