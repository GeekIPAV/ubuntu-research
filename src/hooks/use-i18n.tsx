import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type Lang = "pt" | "en";

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  tx: <T extends ReactNode>(pt: T, en: T) => T;
}

const translations: Record<string, Record<Lang, string>> = {
  "dashboard.title": { pt: "Dashboard de Conclusões Científicas", en: "Scientific Conclusions Dashboard" },
  "dashboard.subtitle": { pt: "Conselho Científico da Academia de Líderes Ubuntu · n.º 1–3 · 2023–2025", en: "Scientific Council of the Ubuntu Leaders Academy · No. 1–3 · 2023–2025" },
  "dashboard.editions": { pt: "Edições", en: "Issues" },
  "dashboard.articles": { pt: "Artigos", en: "Articles" },
  "dashboard.pages": { pt: "Páginas", en: "Pages" },
  "filter.search": { pt: "Pesquisar por título, autor ou palavra-chave...", en: "Search by title, author or keyword..." },
  "filter.filters": { pt: "Filtros:", en: "Filters:" },
  "filter.clear": { pt: "Limpar", en: "Clear" },
  "filter.noResults": { pt: "Nenhum artigo encontrado com os filtros selecionados.", en: "No articles found with the selected filters." },
  "filter.methodology": { pt: "Metodologia", en: "Methodology" },
  "filter.sample": { pt: "Público-Alvo", en: "Target Audience" },
  "filter.author": { pt: "Autor", en: "Author" },
  "filter.impactArea": { pt: "Área de Impacto", en: "Impact Area" },
  "result.positive": { pt: "Resultado Positivo", en: "Positive Result" },
  "result.exploratory": { pt: "Exploratório", en: "Exploratory" },
  "result.reflective": { pt: "Reflexivo", en: "Reflective" },
  "detail.noSelection": { pt: "Nenhum artigo selecionado", en: "No article selected" },
  "detail.noSelectionHint": { pt: "Selecione um artigo na lista para ver os resultados e conclusões.", en: "Select an article from the list to see its results and conclusions." },
  "detail.methodology": { pt: "Metodologia", en: "Methodology" },
  "detail.methodologyDetail": { pt: "Detalhes Metodológicos", en: "Methodological Details" },
  "detail.sample": { pt: "Amostra", en: "Sample" },
  "detail.sampleDetail": { pt: "Descrição da Amostra", en: "Sample Description" },
  "detail.instruments": { pt: "Instrumentos", en: "Instruments" },
  "detail.pages": { pt: "Páginas", en: "Pages" },
  "detail.impactArea": { pt: "Área de Impacto", en: "Impact Area" },
  "detail.abstract": { pt: "Resumo", en: "Abstract" },
  "detail.objectives": { pt: "Objetivos", en: "Objectives" },
  "detail.keyFindings": { pt: "Resultados Principais", en: "Key Findings" },
  "detail.mainResults": { pt: "Resultados Detalhados", en: "Detailed Results" },
  "detail.conclusion": { pt: "Conclusão Sintetizada", en: "Synthesized Conclusion" },
  "detail.limitations": { pt: "Limitações", en: "Limitations" },
  "detail.recommendations": { pt: "Recomendações", en: "Recommendations" },
  "detail.keywords": { pt: "Palavras-Chave", en: "Keywords" },
  "detail.affiliations": { pt: "Afiliações", en: "Affiliations" },
  "detail.source": { pt: "Fonte", en: "Source" },
  "detail.references": { pt: "Referências Bibliográficas", en: "Bibliographic References" },
  "detail.viewFull": { pt: "Ver página completa do artigo →", en: "View full article page →" },
  "detail.viewDetails": { pt: "Ver detalhes →", en: "View details →" },
  "nav.back": { pt: "Voltar ao dashboard", en: "Back to dashboard" },
  "nav.previous": { pt: "Anterior", en: "Previous" },
  "nav.next": { pt: "Seguinte", en: "Next" },
  "nav.notFound": { pt: "Artigo não encontrado", en: "Article not found" },
  "lang.pt": { pt: "Português", en: "Portuguese" },
  "lang.en": { pt: "English", en: "English" },
};

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");

  const t = useCallback((key: string): string => {
    return translations[key]?.[lang] ?? key;
  }, [lang]);

  const tx = useCallback(<T extends ReactNode>(pt: T, en: T): T => {
    return lang === "pt" ? pt : en;
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t, tx }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
