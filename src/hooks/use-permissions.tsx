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
  const { roles, session, isAdmin } = useAuth();

  const query = useQuery({
    queryKey: ["route-permissions", roles.join(",")],
    enabled: !!session && roles.length > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("route_permissions")
        .select("*")
        .in("role", roles)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as RoutePermission[];
    },
  });

  // Union: a route is granted if ANY of the user's roles grants it.
  const grantedPaths = new Set(
    (query.data ?? []).filter((p) => p.is_granted).map((p) => p.route_path),
  );
  const navItems = Array.from(grantedPaths)
    .map((path) => (query.data ?? []).find((p) => p.route_path === path && p.is_granted)!)
    .sort((a, b) => a.sort_order - b.sort_order);

  const isAllowed = (path: string) => {
    if (isAdmin) return true;
    return Array.from(grantedPaths).some(
      (p) => path === p || path.startsWith(p + "/"),
    );
  };

  return {
    permissions: query.data ?? [],
    navItems,
    isAllowed,
    isLoading: query.isLoading,
  };
}
