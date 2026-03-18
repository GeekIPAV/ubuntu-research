export interface Article {
  id: number;
  title: string;
  subtitle: string;
  authors: string[];
  language: "pt" | "en";
  methodology: string;
  sampleType: string;
  pages: string;
  keyFindings: string[];
  conclusion: string;
  tags: string[];
  impactArea: string;
  resultType: "positive" | "exploratory" | "reflective";
}

export const articles: Article[] = [
  {
    id: 1,
    title: "Reflections on Ubuntu",
    subtitle: "Its potential as source of hope in challenging times",
    authors: ["Barbara Nussbaum"],
    language: "en",
    methodology: "Ensaio reflexivo",
    sampleType: "Revisão de literatura",
    pages: "09–41",
    keyFindings: [
      "O Ubuntu é cada vez mais relevante como paradigma emergente no séc. XXI, articulando-se com movimentos de sabedoria coletiva no Ocidente.",
      "Três mudanças globais sustentam a esperança: da separação para a unidade, do poder individual para o poder do grupo, e uma visão quântica da realidade.",
      "A ética Ubuntu como abordagem à ética oferece uma alternativa ao individualismo ocidental, centrada na dignidade e responsabilidade mútua.",
      "O trauma coletivo não processado é uma barreira fundamental para a realização do Ubuntu e necessita de processos de cura deliberados."
    ],
    conclusion: "O Ubuntu oferece uma fonte de esperança num mundo em policrise, ligando filosofia africana, sabedoria coletiva e a nova ciência para um paradigma sociético mais conectado e compassivo. A Europa, o Médio Oriente e os EUA precisam do Ubuntu tanto quanto a África.",
    tags: ["Filosofia", "Esperança", "Sabedoria Coletiva", "Ética"],
    impactArea: "Pensamento Global",
    resultType: "reflective",
  },
  {
    id: 2,
    title: "From Polarization to Peace",
    subtitle: "How Schools Can Cultivate Conscious Leaders for a More Connected and Compassionate World",
    authors: ["Lyndon Rego"],
    language: "en",
    methodology: "Ensaio argumentativo",
    sampleType: "Quadro conceptual",
    pages: "42–51",
    keyFindings: [
      "O desenvolvimento da liderança é um trabalho 'de dentro para fora': começa com autoconsciência e desenvolvimento interior.",
      "A liderança consciente assenta em três elementos: consciência, intenção e ação.",
      "As escolas são o contexto ideal para desenvolver líderes conscientes, alcançando jovens na idade formativa e de forma democratizada.",
      "A compaixão autêntica transforma interações potencialmente violentas de forma mais eficaz do que qualquer resposta combativa."
    ],
    conclusion: "Ao integrar o desenvolvimento da liderança consciente nas escolas, criamos a melhor oportunidade para um mundo mais pacífico e feliz. O caminho vai do autoconhecimento individual à construção coletiva de comunidades que geram bem-estar partilhado.",
    tags: ["Liderança", "Escolas", "Paz", "Consciência"],
    impactArea: "Educação",
    resultType: "reflective",
  },
  {
    id: 3,
    title: "Adaptação do Método Ubuntu à Educação Pré-Escolar",
    subtitle: "Estudo exploratório em estabelecimentos portugueses",
    authors: ["Coletivo da ESE de Santarém"],
    language: "pt",
    methodology: "Estudo exploratório qualitativo",
    sampleType: "3 Jardins de Infância",
    pages: "52–94",
    keyFindings: [
      "A Semana Ubuntu foi adaptada com sucesso à educação pré-escolar em três Jardins de Infância portugueses.",
      "A abordagem pedagógica transversal e integradora mostrou-se eficaz com crianças pequenas.",
      "Identificados pontos-chave para o aperfeiçoamento da metodologia e recursos Ubuntu nesta valência.",
      "O envolvimento institucional e das famílias é fulcral para a generalização e sustentabilidade do projeto."
    ],
    conclusion: "A metodologia Ubuntu pode ser eficazmente adaptada à educação pré-escolar, mas requer recursos específicos para esta faixa etária e um maior envolvimento das famílias e instituições para garantir a sua sustentabilidade e generalização.",
    tags: ["Pré-Escolar", "Adaptação", "Metodologia", "Famílias"],
    impactArea: "Educação Infantil",
    resultType: "exploratory",
  },
  {
    id: 4,
    title: "O Contributo Ubuntu",
    subtitle: "Na (res)significação e (re)valorização do papel docente",
    authors: ["Cândida Silva", "Elisabete Carvalho", "Helena Vieira", "Joana Oliveira"],
    language: "pt",
    methodology: "Estudo qualitativo",
    sampleType: "Docentes Ubuntu",
    pages: "95–120",
    keyFindings: [
      "A experiência Ubuntu promove uma reconfiguração do locus profissional dos docentes.",
      "Alteração significativa na forma como os docentes se percecionam e se relacionam com alunos e comunidade educativa.",
      "As Escolas Ubuntu possuem potencial para desenvolver competências socioemocionais nos alunos.",
      "Os docentes são desafiados a criar instrumentos de validação de competências socioemocionais e a refleti-las na avaliação."
    ],
    conclusion: "A experiência Ubuntu contribui para uma ressignificação profunda do papel docente, promovendo novas formas de relação pedagógica e desafiando os professores a integrarem competências socioemocionais na sua prática e avaliação.",
    tags: ["Docentes", "Identidade Profissional", "Competências Socioemocionais"],
    impactArea: "Desenvolvimento Docente",
    resultType: "positive",
  },
  {
    id: 5,
    title: "Ubuntu e Exercício Profissional Docente",
    subtitle: "O que mudou no Agrupamento de Escolas de Campo?",
    authors: ["Sandra Salgado", "Mónica Nogueira Soares", "Daniela Gonçalves"],
    language: "pt",
    methodology: "Estudo qualitativo",
    sampleType: "Docentes do AE de Campo",
    pages: "121–146",
    keyFindings: [
      "A experiência Ubuntu criou maior proximidade e coesão entre docentes.",
      "Os alunos passaram a pensar-se e comportar-se como agentes de mudança na comunidade.",
      "O Ubuntu é considerado 'um estilo de ser e de estar na profissão e na vida'.",
      "A metodologia dá recursos aos professores para desenvolver competências socioemocionais dos alunos."
    ],
    conclusion: "O Ubuntu transforma a prática docente nas três dimensões — pessoal, profissional e institucional — e os 'professores são costureiros de sonhos'. É necessário multiplicar estas experiências e expandir a ética de cuidado que lhes está subjacente.",
    tags: ["Prática Docente", "Coesão", "Agentes de Mudança"],
    impactArea: "Desenvolvimento Profissional",
    resultType: "positive",
  },
  {
    id: 6,
    title: "A Relação entre os Espaços Físicos",
    subtitle: "E as práticas nas Academias de Líderes Ubuntu",
    authors: ["Cassio Carvalho", "Alexandra Alegre", "Teresa Heitor", "Francisco Bastos"],
    language: "pt",
    methodology: "Observação direta + Entrevistas",
    sampleType: "Professores e Animadores Ubuntu",
    pages: "147–166",
    keyFindings: [
      "O espaço físico pode tornar-se parte integrante da identidade Ubuntu nas escolas.",
      "A combinação das dimensões espacial e comunicacional permite criar uma narrativa espacial Ubuntu.",
      "A narrativa espacial é um requisito importante para a expansão da vivência Ubuntu.",
      "Proposta de reflexão sobre como criar uma identidade espacial Ubuntu no espaço escolar."
    ],
    conclusion: "A criação de uma narrativa espacial Ubuntu no espaço escolar, combinando dimensões espaciais e comunicacionais, é fundamental para que o Ubuntu se torne uma vivência integrada e não apenas uma atividade pontual.",
    tags: ["Espaços Físicos", "Narrativa Espacial", "Identidade"],
    impactArea: "Arquitetura Escolar",
    resultType: "exploratory",
  },
  {
    id: 7,
    title: "A Construção de Agentes de Mudança através do Clube Ubuntu",
    subtitle: "Um estudo de caso no ensino secundário",
    authors: ["Ivânia Alexandre"],
    language: "pt",
    methodology: "Estudo de caso",
    sampleType: "Participantes do Clube Ubuntu",
    pages: "167–202",
    keyFindings: [
      "O Clube Ubuntu promove a ética do cuidado e a liderança servidora nos participantes.",
      "Os alunos demonstram maior abertura e expansão na forma de pensar.",
      "Construção de relações significativas e laços de confiança na comunidade escolar.",
      "Alargamento dos efeitos Ubuntu à comunidade envolvente da escola."
    ],
    conclusion: "O Clube Ubuntu é um espaço privilegiado para a construção de agentes de mudança, promovendo a liderança servidora, a união escolar em torno de projetos comuns e estendendo os seus efeitos positivos à comunidade.",
    tags: ["Clube Ubuntu", "Liderança Servidora", "Comunidade"],
    impactArea: "Ensino Secundário",
    resultType: "positive",
  },
  {
    id: 8,
    title: "A Experiência do Projeto da Academia de Líderes Ubuntu",
    subtitle: "Escolas no Agrupamento de Escolas Júlio Dinis (Grijó)",
    authors: ["Alexandra Oliveira", "Gabriela Longo"],
    language: "pt",
    methodology: "Estudo reflexivo",
    sampleType: "Clube Ubuntu semanal",
    pages: "203–228",
    keyFindings: [
      "A articulação com o projeto educativo da escola é requisito importante para o Clube Ubuntu não ser experiência isolada.",
      "A natureza colaborativa é essencial na construção da identidade e atividades do Clube.",
      "Desenvolvidos exemplos de ferramentas de trabalho para identidade, coesão e empreendedorismo social.",
      "A aprendizagem em serviço é um pilar central da experiência do Clube Ubuntu."
    ],
    conclusion: "O Clube Ubuntu necessita de articulação com o projeto educativo da escola e de uma construção colaborativa da sua identidade para não se tornar uma experiência isolada, podendo potenciar a coesão, o empreendedorismo social e a aprendizagem em serviço.",
    tags: ["Projeto Educativo", "Colaboração", "Empreendedorismo Social"],
    impactArea: "Gestão Escolar",
    resultType: "exploratory",
  },
  {
    id: 9,
    title: "Avaliação da Implementação do Programa das Academias de Líderes Ubuntu",
    subtitle: "Em escolas TEIP da área metropolitana de Lisboa",
    authors: ["António Castel-Branco"],
    language: "pt",
    methodology: "Avaliação de programa",
    sampleType: "Escolas TEIP – AML",
    pages: "229–258",
    keyFindings: [
      "O programa contribuiu para uma maior consciência social e atenção ao outro nos alunos.",
      "Verificou-se maior participação na escola e na comunidade por parte dos alunos.",
      "Desenvolvimento de maior competência relacional e atitude diferente perante a vida.",
      "Os resultados perduraram no tempo, não se circunscrevendo ao período das Semanas Ubuntu."
    ],
    conclusion: "O programa Ubuntu em escolas TEIP gerou resultados positivos e duradouros na consciência social, competência relacional e participação comunitária dos alunos, demonstrando que os efeitos transcendem o período formal das Semanas Ubuntu.",
    tags: ["TEIP", "Avaliação", "Resultados Duradouros", "Lisboa"],
    impactArea: "Política Educativa",
    resultType: "positive",
  },
];
