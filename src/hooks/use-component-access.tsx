import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, AppRole } from "@/hooks/use-auth";

export interface ComponentPermission {
  id: string;
  role: AppRole;
  component_key: string;
  component_label_pt: string;
  component_label_en: string;
  component_group: string;
  is_visible: boolean;
}

export function useComponentAccess() {
  const { roles, session, isAdmin } = useAuth();

  const query = useQuery({
    queryKey: ["component-permissions", roles.join(",")],
    enabled: !!session && roles.length > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("component_permissions")
        .select("*")
        .in("role", roles);
      if (error) throw error;
      return (data ?? []) as ComponentPermission[];
    },
  });

  // Union: visible if ANY role allows it
  const visibleSet = new Set(
    (query.data ?? []).filter((p) => p.is_visible).map((p) => p.component_key),
  );

  const isVisible = (componentKey: string) => {
    if (isAdmin) return true;
    return visibleSet.has(componentKey);
  };

  return {
    permissions: query.data ?? [],
    isVisible,
    isLoading: query.isLoading,
  };
}
