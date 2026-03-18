import { useState } from "react";
import { articles } from "@/data/articles";
import { DashboardHeader } from "@/components/DashboardHeader";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleDetail } from "@/components/ArticleDetail";

const Index = () => {
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const selectedArticle = articles.find((a) => a.id === selectedId) ?? null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardHeader />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Article list - sidebar */}
          <div className="lg:w-[380px] shrink-0 space-y-3 lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto lg:pr-2">
            {articles.map((article, i) => (
              <ArticleCard
                key={article.id}
                article={article}
                index={i}
                isSelected={selectedId === article.id}
                onClick={() => setSelectedId(article.id)}
              />
            ))}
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
