import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useCourses() {
  return useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .eq("published", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });
}

export function useCourse(id?: string) {
  return useQuery({
    queryKey: ["course", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .eq("id", id!)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}

export function useCourseModules(courseId?: string) {
  return useQuery({
    queryKey: ["course_modules", courseId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("course_modules")
        .select("*")
        .eq("course_id", courseId!)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
    enabled: !!courseId,
  });
}

export function useModuleLessons(moduleId?: string) {
  return useQuery({
    queryKey: ["module_lessons", moduleId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("module_lessons")
        .select("*")
        .eq("module_id", moduleId!)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
    enabled: !!moduleId,
  });
}

export function useModuleQuizzes(moduleId?: string) {
  return useQuery({
    queryKey: ["module_quizzes", moduleId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("module_quizzes")
        .select("*")
        .eq("module_id", moduleId!)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
    enabled: !!moduleId,
  });
}

export function useEnrollment(courseId?: string) {
  return useQuery({
    queryKey: ["enrollment", courseId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      const { data } = await supabase
        .from("course_enrollments")
        .select("*")
        .eq("course_id", courseId!)
        .eq("user_id", user.id)
        .maybeSingle();
      return data;
    },
    enabled: !!courseId,
  });
}

export function useEnroll() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (courseId: string) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase
        .from("course_enrollments")
        .insert({ user_id: user.id, course_id: courseId });
      if (error) throw error;
    },
    onSuccess: (_, courseId) => {
      qc.invalidateQueries({ queryKey: ["enrollment", courseId] });
    },
  });
}

export function useLessonProgress(courseId?: string) {
  return useQuery({
    queryKey: ["lesson_progress", courseId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      // Get all lesson ids for this course
      const { data: modules } = await supabase
        .from("course_modules")
        .select("id")
        .eq("course_id", courseId!);
      if (!modules?.length) return [];
      const moduleIds = modules.map((m) => m.id);
      const { data: lessons } = await supabase
        .from("module_lessons")
        .select("id")
        .in("module_id", moduleIds);
      if (!lessons?.length) return [];
      const lessonIds = lessons.map((l) => l.id);
      const { data } = await supabase
        .from("user_lesson_progress")
        .select("*")
        .eq("user_id", user.id)
        .in("lesson_id", lessonIds);
      return data ?? [];
    },
    enabled: !!courseId,
  });
}

export function useMarkLessonComplete() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ lessonId }: { lessonId: string; courseId: string }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase
        .from("user_lesson_progress")
        .insert({ user_id: user.id, lesson_id: lessonId });
      if (error && !error.message.includes("duplicate")) throw error;
    },
    onSuccess: (_, { courseId }) => {
      qc.invalidateQueries({ queryKey: ["lesson_progress", courseId] });
    },
  });
}

export function useSubmitQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ quizId, selectedOption, correct }: { quizId: string; selectedOption: number; correct: boolean }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase
        .from("user_quiz_results")
        .upsert({ user_id: user.id, quiz_id: quizId, selected_option: selectedOption, correct }, { onConflict: "user_id,quiz_id" });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["quiz_results"] });
    },
  });
}

export function useModuleResources(moduleId?: string) {
  return useQuery({
    queryKey: ["module_resources", moduleId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("module_resources")
        .select("*")
        .eq("module_id", moduleId!)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
    enabled: !!moduleId,
  });
}

export function useQuizResults(moduleId?: string) {
  return useQuery({
    queryKey: ["quiz_results", moduleId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      const { data: quizzes } = await supabase
        .from("module_quizzes")
        .select("id")
        .eq("module_id", moduleId!);
      if (!quizzes?.length) return [];
      const { data } = await supabase
        .from("user_quiz_results")
        .select("*")
        .eq("user_id", user.id)
        .in("quiz_id", quizzes.map((q) => q.id));
      return data ?? [];
    },
    enabled: !!moduleId,
  });
}
  return useQuery({
    queryKey: ["quiz_results", moduleId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      const { data: quizzes } = await supabase
        .from("module_quizzes")
        .select("id")
        .eq("module_id", moduleId!);
      if (!quizzes?.length) return [];
      const { data } = await supabase
        .from("user_quiz_results")
        .select("*")
        .eq("user_id", user.id)
        .in("quiz_id", quizzes.map((q) => q.id));
      return data ?? [];
    },
    enabled: !!moduleId,
  });
}
