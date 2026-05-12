import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export interface DashboardWidget {
  widget_id: string;
  position: number;
}

/**
 * Cumulative dashboard widgets for the current user.
 * - Pulls templates for ALL of the user's roles (union, dedup).
 * - Per-user override positions in `user_widget_positions` win over template positions.
 */
export function useDashboardWidgets() {
  const qc = useQueryClient();
  const { roles, session } = useAuth();
  const userId = session?.user?.id;

  const query = useQuery({
    queryKey: ["dashboard-widgets", userId, roles.join(",")],
    enabled: !!userId && roles.length > 0,
    queryFn: async (): Promise<DashboardWidget[]> => {
      const [tplRes, overrideRes] = await Promise.all([
        supabase.from("dashboard_templates").select("widget_id, position").in("role", roles),
        supabase.from("user_widget_positions").select("widget_id, position").eq("user_id", userId!),
      ]);
      const overrides = new Map<string, number>(
        (overrideRes.data ?? []).map((o) => [o.widget_id, o.position]),
      );
      // dedup widget_ids; pick min template position; override wins
      const positions = new Map<string, number>();
      for (const t of tplRes.data ?? []) {
        const cur = positions.get(t.widget_id);
        if (cur === undefined || t.position < cur) positions.set(t.widget_id, t.position);
      }
      const merged: DashboardWidget[] = [];
      for (const [widget_id, pos] of positions.entries()) {
        merged.push({ widget_id, position: overrides.get(widget_id) ?? pos });
      }
      merged.sort((a, b) => a.position - b.position || a.widget_id.localeCompare(b.widget_id));
      return merged;
    },
  });

  const reorder = useMutation({
    mutationFn: async (orderedIds: string[]) => {
      if (!userId) return;
      const rows = orderedIds.map((widget_id, idx) => ({
        user_id: userId,
        widget_id,
        position: idx * 10,
      }));
      const { error } = await supabase
        .from("user_widget_positions")
        .upsert(rows, { onConflict: "user_id,widget_id" });
      if (error) throw error;
    },
    onMutate: async (orderedIds) => {
      await qc.cancelQueries({ queryKey: ["dashboard-widgets", userId, roles.join(",")] });
      const prev = qc.getQueryData<DashboardWidget[]>(["dashboard-widgets", userId, roles.join(",")]);
      qc.setQueryData<DashboardWidget[]>(
        ["dashboard-widgets", userId, roles.join(",")],
        orderedIds.map((widget_id, idx) => ({ widget_id, position: idx * 10 })),
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(["dashboard-widgets", userId, roles.join(",")], ctx.prev);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["dashboard-widgets", userId, roles.join(",")] });
    },
  });

  return {
    widgets: query.data ?? [],
    isLoading: query.isLoading,
    reorder: (ids: string[]) => reorder.mutate(ids),
  };
}
