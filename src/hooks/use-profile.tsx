import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

export type Profile = {
  id: string;
  full_name: string;
  avatar_url: string | null;
  organization: string;
  birth_date: string | null;
  country: string;
  city: string;
  nif: string;
  phone: string;
  address: string;
  postal_code: string;
};

const REQUIRED_FIELDS: (keyof Profile)[] = [
  "full_name",
  "nif",
  "phone",
  "address",
  "postal_code",
  "country",
  "city",
];

export function useProfile() {
  const { session } = useAuth();
  const userId = session?.user.id;

  const query = useQuery({
    queryKey: ["profile", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId!)
        .single();
      if (error) throw error;
      return data as unknown as Profile;
    },
  });

  const missingFields = query.data
    ? REQUIRED_FIELDS.filter((f) => !String(query.data?.[f] ?? "").trim())
    : [];

  return {
    ...query,
    profile: query.data,
    isComplete: query.data ? missingFields.length === 0 : false,
    missingFields,
  };
}
