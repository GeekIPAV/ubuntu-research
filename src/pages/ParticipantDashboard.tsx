import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/hooks/use-i18n";
import { PageHead } from "@/components/PageHead";
import { BookOpen, Award, Calendar, ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CourseProgress {
  courseId: string;
  title: string;
  completed: number;
  total: number;
}

export default function ParticipantDashboard() {
  const { tx, lang } = useI18n();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [courses, setCourses] = useState<CourseProgress[]>([]);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const { data: { user: u } } = await supabase.auth.getUser();
    if (!u) { navigate("/login"); return; }
    setUser(u);

    const [enrollRes, coursesRes, modulesRes, lessonsRes, progressRes, certsRes, eventsRes] = await Promise.all([
      supabase.from("course_enrollments").select("course_id").eq("user_id", u.id),
      supabase.from("courses").select("id, title_pt, title_en"),
      supabase.from("course_modules").select("id, course_id"),
      supabase.from("module_lessons").select("id, module_id"),
      supabase.from("user_lesson_progress").select("lesson_id").eq("user_id", u.id),
      supabase.from("certificates").select("*").eq("user_id", u.id),
      supabase.from("events").select("*").gte("event_date", new Date().toISOString().slice(0, 10)).order("event_date").limit(5),
    ]);

    const enrolledIds = (enrollRes.data ?? []).map(e => e.course_id);
    const allCourses = coursesRes.data ?? [];
    const modules = modulesRes.data ?? [];
    const lessons = lessonsRes.data ?? [];
    const completedIds = new Set((progressRes.data ?? []).map(p => p.lesson_id));

    const courseProgress: CourseProgress[] = enrolledIds.map(cid => {
      const course = allCourses.find(c => c.id === cid);
      const moduleIds = modules.filter(m => m.course_id === cid).map(m => m.id);
      const lessonIds = lessons.filter(l => moduleIds.includes(l.module_id)).map(l => l.id);
      const completed = lessonIds.filter(id => completedIds.has(id)).length;
      return {
        courseId: cid,
        title: lang === "pt" ? (course?.title_pt || "") : (course?.title_en || ""),
        completed,
        total: lessonIds.length,
      };
    });

    setCourses(courseProgress);
    setCertificates(certsRes.data ?? []);
    setEvents(eventsRes.data ?? []);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="h-8 w-48 bg-muted animate-pulse rounded mb-6" />
        <div className="grid gap-4 grid-cols-3">
          {[1, 2, 3].map(i => <div key={i} className="h-24 bg-muted animate-pulse rounded-xl" />)}
        </div>
      </div>
    );
  }

  const completedCourses = courses.filter(c => c.total > 0 && c.completed >= c.total).length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title={tx("Meu Painel", "My Dashboard")} />
      <h1 className="font-display text-2xl font-bold text-foreground mb-8">{tx("Meu Painel", "My Dashboard")}</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div className="rounded-xl border border-border bg-card p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{courses.length}</p>
            <p className="text-sm text-muted-foreground">{tx("Cursos inscritos", "Enrolled courses")}</p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{completedCourses}</p>
            <p className="text-sm text-muted-foreground">{tx("Cursos concluídos", "Completed courses")}</p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-lg bg-amber-500/10 flex items-center justify-center">
            <Award className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{certificates.length}</p>
            <p className="text-sm text-muted-foreground">{tx("Certificados", "Certificates")}</p>
          </div>
        </div>
      </div>

      {/* Courses */}
      <h2 className="text-lg font-semibold text-foreground mb-4">{tx("Os Meus Cursos", "My Courses")}</h2>
      {courses.length === 0 ? (
        <div className="text-sm text-muted-foreground mb-8">
          {tx("Ainda não está inscrito em nenhum curso.", "You haven't enrolled in any courses yet.")}
          <Link to="/elearning" className="text-primary underline ml-1">{tx("Explorar cursos", "Browse courses")}</Link>
        </div>
      ) : (
        <div className="space-y-3 mb-10">
          {courses.map(c => {
            const pct = c.total > 0 ? Math.round((c.completed / c.total) * 100) : 0;
            const done = c.total > 0 && c.completed >= c.total;
            return (
              <Link key={c.courseId} to={`/elearning/${c.courseId}`} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-colors">
                <div className="flex-1">
                  <p className="font-medium text-foreground text-sm">{c.title}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="w-32 h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{c.completed}/{c.total}</span>
                    {done && <Badge className="bg-green-500/10 text-green-600 border-green-500/30 text-xs">{tx("Concluído", "Completed")}</Badge>}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            );
          })}
        </div>
      )}

      {/* Certificates */}
      {certificates.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-foreground mb-4">{tx("Certificados", "Certificates")}</h2>
          <div className="space-y-2 mb-10">
            {certificates.map(cert => (
              <div key={cert.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <Award className="h-5 w-5 text-amber-600" />
                <span className="text-sm text-foreground flex-1">{cert.course_id}</span>
                {cert.pdf_url && (
                  <a href={cert.pdf_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary underline">{tx("Descarregar", "Download")}</a>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Upcoming events */}
      {events.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-foreground mb-4">{tx("Próximos Eventos", "Upcoming Events")}</h2>
          <div className="space-y-2">
            {events.map(ev => (
              <Link key={ev.id} to={`/agenda/${ev.id}`} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-colors">
                <Calendar className="h-5 w-5 text-primary" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{lang === "pt" ? ev.title_pt : ev.title_en}</p>
                  <p className="text-xs text-muted-foreground">{new Date(ev.event_date).toLocaleDateString("pt-PT")} · {ev.location}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
