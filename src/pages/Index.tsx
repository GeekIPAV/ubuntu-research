import { useState, useMemo } from "react";
import { articles } from "@/data/articles";
import { DashboardHeader } from "@/components/DashboardHeader";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleDetail } from "@/components/ArticleDetail";
import { FilterBar, type Filters } from "@/components/FilterBar";

const Index = () => {
  const [selectedId, setSelectedId] = useState<number | null>(articles[0]?.id ?? null);
  const [filters, setFilters] = useState<Filters>({
    search: "",
    issue: null,
    resultType: null,
    language: null,
  });

  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      if (filters.issue && a.issue !== filters.issue) return false;
      if (filters.resultType && a.resultType !== filters.resultType) return false;
      if (filters.language && a.language !== filters.language) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const haystack = [
          a.title,
          a.subtitle,
          ...a.authors,
          ...a.tags,
          a.impactArea,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [filters]);

  const selectedArticle =
    filteredArticles.find((a) => a.id === selectedId) ??
    filteredArticles[0] ??
    null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardHeader />
        <FilterBar filters={filters} onChange={setFilters} />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Article list - sidebar */}
          <div className="lg:w-[380px] shrink-0 space-y-3 lg:max-h-[calc(100vh-320px)] lg:overflow-y-auto lg:pr-2">
            {filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-sm text-muted-foreground">
                  Nenhum artigo encontrado com os filtros selecionados.
                </p>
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

          {/* Detail pane */}
          <div className="flex-1 spine-line lg:pl-8 min-w-0">
            <ArticleDetail article={selectedArticle} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
