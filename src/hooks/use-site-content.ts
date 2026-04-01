import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/hooks/use-i18n";
import { useCallback } from "react";

// Fetch all site content in one query (cached globally)
export function useSiteContentAll() {
  return useQuery({
    queryKey: ["site_content"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("content_key, content_pt, content_en");
      if (error) throw error;
      const map: Record<string, { pt: string; en: string }> = {};
      for (const row of data ?? []) {
        map[row.content_key] = { pt: row.content_pt, en: row.content_en };
      }
      return map;
    },
    staleTime: 60_000,
  });
}

export function useSiteContent() {
  const { lang } = useI18n();
  const { data: contentMap } = useSiteContentAll();
  const queryClient = useQueryClient();

  const saveMutation = useMutation({
    mutationFn: async ({ key, value, lang: l }: { key: string; value: string; lang: string }) => {
      // Try upsert
      const existing = contentMap?.[key];
      if (existing) {
        const updateData = l === "pt" ? { content_pt: value } : { content_en: value };
        const { error } = await supabase
          .from("site_content")
          .update(updateData)
          .eq("content_key", key);
        if (error) throw error;
      } else {
        const insertData = {
          content_key: key,
          content_pt: l === "pt" ? value : "",
          content_en: l === "en" ? value : "",
        };
        const { error } = await supabase.from("site_content").insert(insertData);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site_content"] });
    },
  });

  /** Get content for a key with fallback to default */
  const t = useCallback(
    (key: string, defaultValue: string): string => {
      if (!contentMap?.[key]) return defaultValue;
      return (lang === "pt" ? contentMap[key].pt : contentMap[key].en) || defaultValue;
    },
    [contentMap, lang]
  );

  /** Save edited content */
  const save = useCallback(
    (key: string, value: string) => {
      saveMutation.mutate({ key, value, lang });
    },
    [saveMutation, lang]
  );

  return { t, save, isLoading: saveMutation.isPending };
}
