import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Article, I18nText } from "@/data/articles";

type DbArticle = {
  id: number; issue: number; year: number;
  title_pt: string; title_en: string; subtitle_pt: string; subtitle_en: string;
  authors: string[]; affiliations: string[]; language: string;
  abstract_pt: string; abstract_en: string;
  objectives_pt: string[]; objectives_en: string[];
  methodology_pt: string; methodology_en: string;
  methodology_detail_pt: string; methodology_detail_en: string;
  sample_type_pt: string; sample_type_en: string;
  sample_detail_pt: string; sample_detail_en: string;
  instruments_pt: string[]; instruments_en: string[];
  pages: string;
  key_findings_pt: string[]; key_findings_en: string[];
  main_results_pt: string; main_results_en: string;
  limitations_pt: string; limitations_en: string;
  recommendations_pt: string; recommendations_en: string;
  conclusion_pt: string; conclusion_en: string;
  tags_pt: string[]; tags_en: string[];
  impact_area_pt: string; impact_area_en: string;
  result_type: string; references: string[];
};

function t(pt: string, en: string): I18nText { return { pt, en }; }
function ta(pts: string[], ens: string[]): I18nText[] {
  return pts.map((p, i) => ({ pt: p, en: ens[i] || p }));
}

function mapDbToArticle(d: DbArticle): Article {
  return {
    id: d.id, issue: d.issue, year: d.year,
    title: t(d.title_pt, d.title_en),
    subtitle: t(d.subtitle_pt, d.subtitle_en),
    authors: d.authors, affiliations: d.affiliations,
    language: d.language as "pt" | "en",
    abstract: t(d.abstract_pt, d.abstract_en),
    objectives: ta(d.objectives_pt, d.objectives_en),
    methodology: t(d.methodology_pt, d.methodology_en),
    methodologyDetail: t(d.methodology_detail_pt, d.methodology_detail_en),
    sampleType: t(d.sample_type_pt, d.sample_type_en),
    sampleDetail: t(d.sample_detail_pt, d.sample_detail_en),
    instruments: ta(d.instruments_pt, d.instruments_en),
    pages: d.pages,
    keyFindings: ta(d.key_findings_pt, d.key_findings_en),
    mainResults: t(d.main_results_pt, d.main_results_en),
    limitations: t(d.limitations_pt, d.limitations_en),
    recommendations: t(d.recommendations_pt, d.recommendations_en),
    conclusion: t(d.conclusion_pt, d.conclusion_en),
    tags: ta(d.tags_pt, d.tags_en),
    impactArea: t(d.impact_area_pt, d.impact_area_en),
    resultType: d.result_type as Article["resultType"],
    references: d.references,
  };
}

export function useArticles() {
  return useQuery({
    queryKey: ["articles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .order("id");
      if (error) throw error;
      return (data as DbArticle[]).map(mapDbToArticle);
    },
  });
}

export function useArticle(id: number) {
  return useQuery({
    queryKey: ["article", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return mapDbToArticle(data as DbArticle);
    },
    enabled: !!id,
  });
}
