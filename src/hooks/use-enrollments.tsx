import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export type Enrollment = {
  id: string;
  user_id: string;
  notion_program_id: string;
  notion_entity_id: string | null;
  status: string;
  created_at: string;
};

export function useMyEnrollments() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: ["enrollments", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("enrollments" as any)
        .select("*")
        .eq("user_id", userId!);
      if (error) throw error;
      return (data ?? []) as unknown as Enrollment[];
    },
  });
}

export function useIsEnrolled(programId: string) {
  const { data } = useMyEnrollments();
  return !!data?.some((e) => e.notion_program_id === programId);
}

export function useEnroll() {
  const qc = useQueryClient();
  const { session } = useAuth();
  const userId = session?.user.id;

  return useMutation({
    mutationFn: async ({
      programId,
      entityId,
    }: {
      programId: string;
      entityId?: string | null;
    }) => {
      if (!userId) throw new Error("not_authenticated");
      const { error } = await supabase.from("enrollments" as any).insert({
        user_id: userId,
        notion_program_id: programId,
        notion_entity_id: entityId ?? null,
        status: "inscrito",
      });
      if (error) throw error;
    },
    onMutate: async ({ programId, entityId }) => {
      await qc.cancelQueries({ queryKey: ["enrollments", userId] });
      const previous = qc.getQueryData<Enrollment[]>(["enrollments", userId]);
      qc.setQueryData<Enrollment[]>(["enrollments", userId], (old = []) => [
        ...old,
        {
          id: `optimistic-${programId}`,
          user_id: userId!,
          notion_program_id: programId,
          notion_entity_id: entityId ?? null,
          status: "inscrito",
          created_at: new Date().toISOString(),
        },
      ]);
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(["enrollments", userId], ctx.previous);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["enrollments", userId] });
    },
  });
}
