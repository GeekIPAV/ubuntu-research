import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Event {
  id: string;
  title_pt: string;
  title_en: string;
  description_pt: string;
  description_en: string;
  location: string;
  region: string;
  event_date: string;
  end_date: string | null;
  status: string;
  external_url: string | null;
}

export function useEvents(region?: string) {
  return useQuery({
    queryKey: ["events", region],
    queryFn: async () => {
      let query = supabase
        .from("events")
        .select("*")
        .order("event_date", { ascending: true });

      if (region) {
        query = query.eq("region", region);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Event[];
    },
  });
}
