import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { RegionalHero } from "@/components/regional/RegionalHero";
import { RegionalHighlights } from "@/components/regional/RegionalHighlights";
import { RegionalStories } from "@/components/regional/RegionalStories";
import { RegionalTeam } from "@/components/regional/RegionalTeam";
import { RegionalAgenda } from "@/components/regional/RegionalAgenda";
import { useI18n } from "@/hooks/use-i18n";

const ACCENT = "#E8A838";

export default function RegionLatam() {
  const { tx } = useI18n();
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title="Ubuntu na América Latina" />
      <PageBreadcrumb items={[{ label: tx("Rede Global", "Global Network"), href: "/academia/rede" }, { label: tx("América Latina", "Latin America") }]} />

      <RegionalHero
        region={tx("América Latina", "Latin America")}
        subtitle={tx(
          "Construindo pontes através do espírito Ubuntu em toda a América Latina, da Colômbia ao Brasil, da Argentina ao Equador.",
          "Building bridges through the spirit of Ubuntu across Latin America, from Colombia to Brazil, from Argentina to Ecuador."
        )}
        stats={[
          { value: "5000+", label: tx("Líderes formados", "Trained leaders") },
          { value: "16+", label: tx("Formadores", "Trainers") },
          { value: "7+", label: tx("Países", "Countries") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalHighlights
        title={tx("Criar mudança através do espírito Ubuntu", "Creating change through the spirit of Ubuntu")}
        subtitle={tx(
          "Os nossos projetos e iniciativas na América Latina promovem liderança ética e cidadania ativa.",
          "Our projects and initiatives in Latin America promote ethical leadership and active citizenship."
        )}
        highlights={[
          { title: tx("Ubuntu e Marte", "Ubuntu and Mars"), description: tx("Um projeto inovador que combina a filosofia Ubuntu com a exploração espacial e STEAM.", "An innovative project combining Ubuntu philosophy with space exploration and STEAM.") },
          { title: tx("Construir Pontes na Rede", "Building Bridges in Network"), description: tx("Programa de intercâmbio entre jovens líderes de diferentes países latino-americanos.", "Exchange program between young leaders from different Latin American countries.") },
          { title: tx("O Ciclo Ubuntu", "The Ubuntu Cycle"), description: tx("Implementação do modelo pedagógico Ubuntu adaptado ao contexto latino-americano.", "Implementation of the Ubuntu pedagogical model adapted to the Latin American context.") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalStories
        title={tx("Histórias de Sucesso", "Success Stories")}
        stories={[
          { quote: tx("Ubuntu é uma ferramenta poderosa para desbloquear a liderança no crescimento jovem.", "Ubuntu is a powerful tool to unlock leadership in youth growth."), author: "Maria González", role: tx("Facilitadora, Colômbia", "Facilitator, Colombia") },
          { quote: tx("O programa transformou a forma como encaramos a educação na nossa comunidade.", "The program transformed how we approach education in our community."), author: "Carlos Silva", role: tx("Diretor Educativo, Brasil", "Education Director, Brazil") },
          { quote: tx("Os valores Ubuntu criaram um impacto profundo nos nossos jovens líderes.", "Ubuntu values created a deep impact on our young leaders."), author: "Ana Martínez", role: tx("Coordenadora, Argentina", "Coordinator, Argentina") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalTeam
        members={[
          { name: "Mauro Jauréllio", role: tx("Coordenador Regional", "Regional Coordinator"), country: tx("Brasil", "Brazil") },
          { name: "Vanessa Haas", role: tx("Formadora", "Trainer"), country: tx("Brasil", "Brazil") },
          { name: "Diana Buitrago", role: tx("Formadora", "Trainer"), country: tx("Colômbia", "Colombia") },
          { name: "María Contreras", role: tx("Formadora", "Trainer"), country: tx("Argentina", "Argentina") },
          { name: "Francisco Reis", role: tx("Formador", "Trainer"), country: "Equador" },
          { name: "Lucía Fernández", role: tx("Formadora", "Trainer"), country: tx("Peru", "Peru") },
        ]}
        accentColor={ACCENT}
      />

      <RegionalAgenda
        events={[
          { title: tx("Encontro Nacional Ubuntu na Colômbia", "National Ubuntu Meeting in Colombia"), description: tx("Reunião de formadores e líderes do capítulo colombiano.", "Meeting of trainers and leaders of the Colombian chapter."), status: "past" },
          { title: tx("Formação Ubuntu com Cruz Vermelha", "Ubuntu Training with the Red Cross"), description: tx("Parceria com a Cruz Vermelha para formação em liderança ética.", "Partnership with the Red Cross for ethical leadership training."), status: "past" },
          { title: tx("Ubuntu no InterActed Peru", "Ubuntu at InterActed Peru"), description: tx("Novo programa piloto no Peru com foco em jovens em risco.", "New pilot program in Peru focusing on at-risk youth."), status: "upcoming" },
          { title: tx("Novas aventuras Ubuntu no Brasil", "New Ubuntu adventures in Brazil"), description: tx("Expansão do programa para novas regiões brasileiras.", "Expansion of the program to new Brazilian regions."), status: "upcoming" },
        ]}
        accentColor={ACCENT}
      />
    </div>
  );
}
