import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap } from "lucide-react";

interface UserRow {
  userId: string;
  fullName: string;
  email: string;
  organization: string;
  courseName: string;
  courseId: string;
  completedLessons: number;
  totalLessons: number;
  status: "not_started" | "in_progress" | "completed";
}

export default function AdminAcademicReport() {
  const [rows, setRows] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterOrg, setFilterOrg] = useState("all");
  const [filterCourse, setFilterCourse] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const { data: session } = await supabase.auth.getSession();
      const token = session?.session?.access_token;

      // Parallel fetches
      const [usersRes, enrollmentsRes, coursesRes, modulesRes, lessonsRes, progressRes, profilesRes] = await Promise.all([
        fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/list-users`, {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        }).then(r => r.json()),
        supabase.from("course_enrollments").select("*"),
        supabase.from("courses").select("*"),
        supabase.from("course_modules").select("id, course_id"),
        supabase.from("module_lessons").select("id, module_id"),
        supabase.from("user_lesson_progress").select("user_id, lesson_id"),
        supabase.from("profiles").select("id, full_name, organization"),
      ]);

      const users = usersRes?.users ?? usersRes ?? [];
      const enrollments = enrollmentsRes.data ?? [];
      const courses = coursesRes.data ?? [];
      const modules = modulesRes.data ?? [];
      const lessons = lessonsRes.data ?? [];
      const progress = progressRes.data ?? [];
      const profiles = profilesRes.data ?? [];

      // Build lookup: courseId -> lesson ids
      const courseModuleMap = new Map<string, string[]>();
      modules.forEach((m: any) => {
        const arr = courseModuleMap.get(m.course_id) ?? [];
        arr.push(m.id);
        courseModuleMap.set(m.course_id, arr);
      });

      const courseLessonMap = new Map<string, string[]>();
      courses.forEach((c: any) => {
        const moduleIds = courseModuleMap.get(c.id) ?? [];
        const lessonIds = lessons.filter((l: any) => moduleIds.includes(l.module_id)).map((l: any) => l.id);
        courseLessonMap.set(c.id, lessonIds);
      });

      // Build user lookup
      const profileMap = new Map(profiles.map((p: any) => [p.id, p]));
      const userEmailMap = new Map(users.map((u: any) => [u.id, u.email]));

      // Build rows
      const result: UserRow[] = [];
      enrollments.forEach((e: any) => {
        const profile = profileMap.get(e.user_id);
        const course = courses.find((c: any) => c.id === e.course_id);
        if (!course) return;

        const lessonIds = courseLessonMap.get(e.course_id) ?? [];
        const totalLessons = lessonIds.length;
        const completedLessons = progress.filter((p: any) => p.user_id === e.user_id && lessonIds.includes(p.lesson_id)).length;

        let status: UserRow["status"] = "not_started";
        if (completedLessons > 0 && completedLessons >= totalLessons && totalLessons > 0) status = "completed";
        else if (completedLessons > 0) status = "in_progress";

        result.push({
          userId: e.user_id,
          fullName: profile?.full_name || "—",
          email: (userEmailMap.get(e.user_id) as string) || "—",
          organization: profile?.organization || "—",
          courseName: course.title_pt,
          courseId: e.course_id,
          completedLessons,
          totalLessons,
          status,
        });
      });

      setRows(result);
    } catch (err) {
      console.error("Error loading academic report:", err);
    } finally {
      setLoading(false);
    }
  };

  const organizations = useMemo(() => [...new Set(rows.map(r => r.organization).filter(Boolean))].sort() as string[], [rows]);
  const courseNames = useMemo(() => [...new Set(rows.map(r => r.courseName))].sort(), [rows]);

  const filtered = useMemo(() => {
    return rows.filter(r => {
      if (search && !r.fullName.toLowerCase().includes(search.toLowerCase()) && !r.email.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterOrg !== "all" && r.organization !== filterOrg) return false;
      if (filterCourse !== "all" && r.courseName !== filterCourse) return false;
      if (filterStatus !== "all" && r.status !== filterStatus) return false;
      return true;
    });
  }, [rows, search, filterOrg, filterCourse, filterStatus]);

  const statusLabel = (s: UserRow["status"]) => {
    switch (s) {
      case "completed": return "Concluído";
      case "in_progress": return "Em progresso";
      default: return "Não iniciado";
    }
  };

  const statusColor = (s: UserRow["status"]) => {
    switch (s) {
      case "completed": return "bg-green-500/10 text-green-600";
      case "in_progress": return "bg-primary/10 text-primary";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="p-6 max-w-6xl">
      <div className="flex items-center gap-3 mb-6">
        <GraduationCap className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold text-foreground">Relatório Académico</h1>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <Input
          placeholder="Pesquisar por nome ou email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-64"
        />
        <Select value={filterOrg} onValueChange={setFilterOrg}>
          <SelectTrigger className="w-48"><SelectValue placeholder="Organização" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as organizações</SelectItem>
            {organizations.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterCourse} onValueChange={setFilterCourse}>
          <SelectTrigger className="w-48"><SelectValue placeholder="Curso" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os cursos</SelectItem>
            {courseNames.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Estado" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os estados</SelectItem>
            <SelectItem value="not_started">Não iniciado</SelectItem>
            <SelectItem value="in_progress">Em progresso</SelectItem>
            <SelectItem value="completed">Concluído</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="text-sm text-muted-foreground py-8 text-center">A carregar...</div>
      ) : filtered.length === 0 ? (
        <div className="text-sm text-muted-foreground py-8 text-center">Nenhum resultado encontrado.</div>
      ) : (
        <div className="border border-border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Nome</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Organização</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Curso</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Progresso</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((r, i) => (
                <tr key={`${r.userId}-${r.courseId}-${i}`} className="hover:bg-muted/20">
                  <td className="px-4 py-3">
                    <div className="font-medium text-foreground">{r.fullName}</div>
                    <div className="text-xs text-muted-foreground">{r.email}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{r.organization}</td>
                  <td className="px-4 py-3 text-foreground">{r.courseName}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${r.totalLessons > 0 ? (r.completedLessons / r.totalLessons) * 100 : 0}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{r.completedLessons}/{r.totalLessons}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor(r.status)}`}>
                      {statusLabel(r.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-3 text-xs text-muted-foreground">
        {filtered.length} registo{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
      </div>
    </div>
  );
}
