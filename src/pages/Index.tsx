import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { DashboardHeader } from "@/components/DashboardHeader";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleDetail } from "@/components/ArticleDetail";
import { FilterBar, type Filters, emptyFilters } from "@/components/FilterBar";
import { useI18n } from "@/hooks/use-i18n";
import { tx } from "@/lib/i18n-helpers";
import { useArticles } from "@/hooks/use-articles";
import { PageHead } from "@/components/PageHead";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen } from "lucide-react";

const Index = () => {
  const { t, lang } = useI18n();
  const { data: articles = [], isLoading } = useArticles();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [filters, setFilters] = useState<Filters>({ ...emptyFilters });

  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      if (filters.issue && a.issue !== filters.issue) return false;
      if (filters.resultType && a.resultType !== filters.resultType) return false;
      if (filters.language && a.language !== filters.language) return false;
      if (filters.methodology && tx(a.methodology, lang) !== filters.methodology) return false;
      if (filters.sampleType && tx(a.sampleType, lang) !== filters.sampleType) return false;
      if (filters.author && !a.authors.includes(filters.author)) return false;
      if (filters.impactArea && tx(a.impactArea, lang) !== filters.impactArea) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const haystack = [
          tx(a.title, lang), tx(a.subtitle, lang),
          ...a.authors, ...a.tags.map((tag) => tx(tag, lang)),
          tx(a.impactArea, lang), tx(a.methodology, lang), tx(a.sampleType, lang),
        ].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [filters, lang, articles]);

  const selectedArticle =
    filteredArticles.find((a) => a.id === selectedId) ?? filteredArticles[0] ?? null;

  return (
    <div className="bg-background">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardHeader />
        <FilterBar filters={filters} onChange={setFilters} />

        {isLoading ? (
          <div className="text-center py-20 text-muted-foreground">A carregar artigos...</div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-[380px] shrink-0 space-y-3 lg:max-h-[calc(100vh-380px)] lg:overflow-y-auto lg:pr-2">
              {filteredArticles.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-sm text-muted-foreground">{t("filter.noResults")}</p>
                </div>
              ) : (
                filteredArticles.map((article, i) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    index={i}
                    isSelected={selectedArticle?.id === article.id}
                    onClick={() => setSelectedId(article.id)}
                  />
                ))
              )}
            </div>
            <div className="flex-1 spine-line lg:pl-8 min-w-0">
              <ArticleDetail article={selectedArticle} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
