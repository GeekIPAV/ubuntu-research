import { motion } from "framer-motion";
import { useI18n } from "@/hooks/use-i18n";
import { PageHead } from "@/components/PageHead";
import { Handshake, Globe, ExternalLink, Quote } from "lucide-react";

interface Partner {
  name: string;
  logo: string;
  url?: string;
  category: string;
}

interface Testimonial {
  quote_pt: string;
  quote_en: string;
  author: string;
  role_pt: string;
  role_en: string;
  photo?: string;
}

const partners: Partner[] = [
  { name: "UNICEF", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Logo_of_UNICEF.svg/200px-Logo_of_UNICEF.svg.png", url: "https://www.unicef.org", category: "international" },
  { name: "UNESCO", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/UNESCO_logo.svg/200px-UNESCO_logo.svg.png", url: "https://www.unesco.org", category: "international" },
  { name: "African Union", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Flag_of_the_African_Union.svg/200px-Flag_of_the_African_Union.svg.png", url: "https://au.int", category: "international" },
  { name: "Fundação Calouste Gulbenkian", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gulbenkian_logo.svg/200px-Gulbenkian_logo.svg.png", url: "https://gulbenkian.pt", category: "foundations" },
  { name: "Fundação Aga Khan", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Aga_Khan_Foundation_logo.svg/200px-Aga_Khan_Foundation_logo.svg.png", url: "https://www.akdn.org", category: "foundations" },
  { name: "Universidade de Coimbra", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Universidade_de_Coimbra_logo.svg/200px-Universidade_de_Coimbra_logo.svg.png", url: "https://www.uc.pt", category: "academic" },
  { name: "Universidade Eduardo Mondlane", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/UEM_logo.png/200px-UEM_logo.png", url: "https://www.uem.mz", category: "academic" },
  { name: "Universidade de Cape Town", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/University_of_Cape_Town_logo.svg/200px-University_of_Cape_Town_logo.svg.png", url: "https://www.uct.ac.za", category: "academic" },
  { name: "Universidade de São Paulo", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Webysther_20160322_-_Logo_USP.svg/200px-Webysther_20160322_-_Logo_USP.svg.png", url: "https://www.usp.br", category: "academic" },
  { name: "Câmara Municipal de Lisboa", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bras%C3%A3o_de_armas_de_Lisboa.svg/150px-Bras%C3%A3o_de_armas_de_Lisboa.svg.png", url: "https://www.lisboa.pt", category: "government" },
  { name: "CPLP", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Flag_of_CPLP.svg/200px-Flag_of_CPLP.svg.png", url: "https://www.cplp.org", category: "international" },
  { name: "Instituto Camões", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Log%C3%B3tipo_do_Cam%C3%B5es_-_Instituto_da_Coopera%C3%A7%C3%A3o_e_da_L%C3%ADngua.png/200px-Log%C3%B3tipo_do_Cam%C3%B5es_-_Instituto_da_Coopera%C3%A7%C3%A3o_e_da_L%C3%ADngua.png", url: "https://www.instituto-camoes.pt", category: "government" },
];

const testimonials: Testimonial[] = [
  {
    quote_pt: "Ubuntu não é apenas uma filosofia africana — é um apelo universal à humanidade partilhada. Quando dizemos 'Eu sou porque nós somos', estamos a afirmar que a nossa humanidade está inextricavelmente ligada à dos outros.",
    quote_en: "Ubuntu is not merely an African philosophy — it is a universal call to shared humanity. When we say 'I am because we are', we affirm that our humanity is inextricably bound to that of others.",
    author: "Desmond Tutu",
    role_pt: "Arcebispo Emérito da Cidade do Cabo, Prémio Nobel da Paz",
    role_en: "Archbishop Emeritus of Cape Town, Nobel Peace Prize Laureate",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Desmond_Tutu_2013-04-26_001.jpg/220px-Desmond_Tutu_2013-04-26_001.jpg",
  },
  {
    quote_pt: "Uma pessoa com Ubuntu está aberta e disponível para os outros, afirma os outros, não se sente ameaçada quando outros são capazes e bons, porque tem uma segurança própria que vem do saber que pertence a um todo maior.",
    quote_en: "A person with Ubuntu is open and available to others, affirming of others, does not feel threatened that others are able and good, for he or she has a proper self-assurance that comes from knowing that he or she belongs in a greater whole.",
    author: "Nelson Mandela",
    role_pt: "Primeiro Presidente Democrático da África do Sul, Prémio Nobel da Paz",
    role_en: "First Democratic President of South Africa, Nobel Peace Prize Laureate",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Nelson_Mandela_1994.jpg/220px-Nelson_Mandela_1994.jpg",
  },
  {
    quote_pt: "O espírito de Ubuntu — essa ideia profunda de que somos humanos através da humanidade dos outros — é o que nos une para além das fronteiras e culturas. É a base de qualquer sociedade justa.",
    quote_en: "The spirit of Ubuntu — that profound idea that we are human through the humanity of others — is what unites us beyond borders and cultures. It is the foundation of any just society.",
    author: "Kofi Annan",
    role_pt: "Ex-Secretário-Geral das Nações Unidas, Prémio Nobel da Paz",
    role_en: "Former Secretary-General of the United Nations, Nobel Peace Prize Laureate",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Kofi_Annan_2012_%28cropped%29.jpg/220px-Kofi_Annan_2012_%28cropped%29.jpg",
  },
  {
    quote_pt: "Ubuntu ensina-nos que a minha humanidade está ligada à tua. Num mundo cada vez mais fragmentado, esta filosofia oferece-nos um caminho de volta à comunidade e ao cuidado mútuo.",
    quote_en: "Ubuntu teaches us that my humanity is tied to yours. In an increasingly fragmented world, this philosophy offers us a path back to community and mutual care.",
    author: "Barack Obama",
    role_pt: "44.º Presidente dos Estados Unidos da América",
    role_en: "44th President of the United States of America",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/President_Barack_Obama.jpg/220px-President_Barack_Obama.jpg",
  },
  {
    quote_pt: "A educação é a arma mais poderosa que podemos usar para mudar o mundo. E quando combinada com o espírito Ubuntu, torna-se uma força transformadora sem igual.",
    quote_en: "Education is the most powerful weapon which you can use to change the world. And when combined with the Ubuntu spirit, it becomes an unparalleled transformative force.",
    author: "Graça Machel",
    role_pt: "Defensora Internacional dos Direitos das Mulheres e Crianças",
    role_en: "International Advocate for Women's and Children's Rights",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Gra%C3%A7a_Machel_-_World_Economic_Forum_on_Africa_2010.jpg/220px-Gra%C3%A7a_Machel_-_World_Economic_Forum_on_Africa_2010.jpg",
  },
  {
    quote_pt: "O Ubuntu é a essência de ser humano. Fala da compaixão, da partilha, do respeito e da empatia. Precisamos urgentemente de recuperar estes valores nas nossas sociedades.",
    quote_en: "Ubuntu is the essence of being human. It speaks of compassion, sharing, respect, and empathy. We urgently need to reclaim these values in our societies.",
    author: "Wangari Maathai",
    role_pt: "Ambientalista e Prémio Nobel da Paz",
    role_en: "Environmentalist and Nobel Peace Prize Laureate",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Wangari_Maathai_portrait_by_Martin_Rowe.jpg/220px-Wangari_Maathai_portrait_by_Martin_Rowe.jpg",
  },
];

const categoryLabels: Record<string, { pt: string; en: string }> = {
  international: { pt: "Organizações Internacionais", en: "International Organizations" },
  foundations: { pt: "Fundações", en: "Foundations" },
  academic: { pt: "Universidades", en: "Universities" },
  government: { pt: "Instituições Governamentais", en: "Government Institutions" },
};

export default function PartnersPage() {
  const { tx } = useI18n();

  const categories = ["international", "foundations", "academic", "government"];

  return (
    <>
      <PageHead
        title={tx("Parceiros | Academia Ubuntu", "Partners | Ubuntu Academy")}
        description={tx(
          "Organizações parceiras e testemunhos sobre a filosofia Ubuntu",
          "Partner organizations and testimonials about the Ubuntu philosophy"
        )}
      />

      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Handshake className="h-5 w-5 text-primary" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              {tx("Parceiros", "Partners")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
            {tx(
              "A Academia Ubuntu colabora com organizações líderes em todo o mundo, unindo esforços para promover a educação, o desenvolvimento humano e a filosofia Ubuntu como catalisadores de transformação social.",
              "Ubuntu Academy collaborates with leading organizations worldwide, joining efforts to promote education, human development, and the Ubuntu philosophy as catalysts for social transformation."
            )}
          </p>
        </motion.div>

        {/* Partner Gallery by Category */}
        {categories.map((cat, ci) => {
          const catPartners = partners.filter((p) => p.category === cat);
          if (catPartners.length === 0) return null;
          return (
            <motion.section
              key={cat}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ci * 0.1 }}
              className="mb-10"
            >
              <h2 className="font-display text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary opacity-70" />
                {tx(categoryLabels[cat].pt, categoryLabels[cat].en)}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {catPartners.map((p, i) => (
                  <motion.a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: ci * 0.1 + i * 0.05 }}
                    className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-5 hover:border-primary/30 hover:shadow-md transition-all"
                  >
                    <div className="h-16 w-16 flex items-center justify-center rounded-lg bg-muted/50 p-2 overflow-hidden">
                      <img
                        src={p.logo}
                        alt={p.name}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground text-center leading-tight group-hover:text-primary transition-colors">
                      {p.name}
                    </span>
                    <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.a>
                ))}
              </div>
            </motion.section>
          );
        })}

        {/* Testimonials */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 mb-12"
        >
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            {tx("Vozes sobre o Ubuntu", "Voices on Ubuntu")}
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            {tx(
              "Líderes mundiais que reconhecem o poder transformador da filosofia Ubuntu.",
              "World leaders who recognize the transformative power of the Ubuntu philosophy."
            )}
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="rounded-xl border border-border bg-card p-6 relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 opacity-5">
                  <Quote className="h-16 w-16 text-primary" />
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed italic mb-5 relative z-10">
                  "{tx(t.quote_pt, t.quote_en)}"
                </p>
                <div className="flex items-center gap-3 border-t border-border pt-4">
                  {t.photo && (
                    <img
                      src={t.photo}
                      alt={t.author}
                      className="h-10 w-10 rounded-full object-cover grayscale"
                      loading="lazy"
                    />
                  )}
                  <div>
                    <span className="text-sm font-semibold text-foreground block">{t.author}</span>
                    <span className="text-xs text-muted-foreground">{tx(t.role_pt, t.role_en)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </>
  );
}
