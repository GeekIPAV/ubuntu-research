import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, AppRole } from "@/hooks/use-auth";

export interface RoutePermission {
  id: string;
  role: AppRole;
  route_path: string;
  route_label_pt: string;
  route_label_en: string;
  route_group: string;
  icon: string;
  is_granted: boolean;
  sort_order: number;
}

export function usePermissions() {
  const { role, session } = useAuth();

  const query = useQuery({
    queryKey: ["route-permissions", role],
    enabled: !!session && !!role,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("route_permissions")
        .select("*")
        .eq("role", role!)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as RoutePermission[];
    },
  });

  const granted = (query.data ?? []).filter((p) => p.is_granted);

  const isAdmin = role === "admin";

  const isAllowed = (path: string) => {
    if (isAdmin) return true;
    // exact match or sub-route (e.g., /elearning/123 allowed if /elearning is granted)
    return granted.some(
      (p) => path === p.route_path || path.startsWith(p.route_path + "/"),
    );
  };

  return {
    permissions: query.data ?? [],
    navItems: granted,
    isAllowed,
    isLoading: query.isLoading,
  };
}
