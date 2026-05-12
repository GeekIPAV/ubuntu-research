import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { WidgetCard } from "./WidgetCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/hooks/use-i18n";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ArrowRight } from "lucide-react";

interface CourseProgress { courseId: string; title: string; completed: number; total: number; }

export function ParticipanteEnrollmentWidget() {
  const { tx, lang } = useI18n();
  const { data, isLoading } = useQuery({
    queryKey: ["participante-enrollment"],
    queryFn: async (): Promise<CourseProgress[]> => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      const [enrollRes, coursesRes, modulesRes, lessonsRes, progressRes] = await Promise.all([
        supabase.from("course_enrollments").select("course_id").eq("user_id", user.id),
        supabase.from("courses").select("id, title_pt, title_en"),
        supabase.from("course_modules").select("id, course_id"),
        supabase.from("module_lessons").select("id, module_id"),
        supabase.from("user_lesson_progress").select("lesson_id").eq("user_id", user.id),
      ]);
      const enrolledIds = (enrollRes.data ?? []).map(e => e.course_id);
      const allCourses = coursesRes.data ?? [];
      const modules = modulesRes.data ?? [];
      const lessons = lessonsRes.data ?? [];
      const completedIds = new Set((progressRes.data ?? []).map(p => p.lesson_id));
      return enrolledIds.map(cid => {
        const course = allCourses.find(c => c.id === cid);
        const moduleIds = modules.filter(m => m.course_id === cid).map(m => m.id);
        const lessonIds = lessons.filter(l => moduleIds.includes(l.module_id)).map(l => l.id);
        const completed = lessonIds.filter(id => completedIds.has(id)).length;
        return { courseId: cid, title: lang === "pt" ? (course?.title_pt || "") : (course?.title_en || ""), completed, total: lessonIds.length };
      });
    },
  });

  return (
    <WidgetCard title={tx("Estado da Minha Inscrição", "My Enrollment Status")} icon={<BookOpen className="h-4 w-4" />}>
      {isLoading ? <Skeleton className="h-20" /> : !data?.length ? (
        <p className="text-sm text-muted-foreground">
          {tx("Ainda não está inscrito em nenhum curso.", "You haven't enrolled in any courses yet.")}{" "}
          <Link to="/elearning" className="text-primary underline">{tx("Explorar", "Browse")}</Link>
        </p>
      ) : (
        <div className="space-y-3">
          {data.map(c => {
            const pct = c.total > 0 ? Math.round((c.completed / c.total) * 100) : 0;
            const done = c.total > 0 && c.completed >= c.total;
            return (
              <Link key={c.courseId} to={`/elearning/${c.courseId}`} className="block">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium text-foreground truncate">{c.title}</span>
                  {done && <Badge className="bg-green-500/10 text-green-600 border-green-500/30 text-xs">{tx("Concluído", "Done")}</Badge>}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground tabular-nums">{c.completed}/{c.total}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </WidgetCard>
  );
}
