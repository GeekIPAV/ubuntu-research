import { motion } from "framer-motion";
import { BookOpen, Clock, Layers, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";
import { useCourses } from "@/hooks/use-courses";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export default function CoursesPage() {
  const { tx, lang } = useI18n();
  const { data: courses, isLoading } = useCourses();

  // Get module counts per course
  const { data: moduleCounts } = useQuery({
    queryKey: ["module_counts"],
    queryFn: async () => {
      const { data } = await supabase.from("course_modules").select("course_id");
      const counts: Record<string, number> = {};
      data?.forEach((m) => { counts[m.course_id] = (counts[m.course_id] || 0) + 1; });
      return counts;
    },
  });

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title={tx("E-Learning", "E-Learning")} />
      <PageBreadcrumb items={[{ label: tx("E-Learning", "E-Learning") }]} />

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {tx("Plataforma de Aprendizagem", "Learning Platform")}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          {tx("Cursos", "Courses")}
        </h1>
        <p className="text-base text-muted-foreground mb-10">
          {tx(
            "Explore os cursos da Academia Ubuntu e aprofunde o seu conhecimento sobre a filosofia Ubuntu.",
            "Explore Ubuntu Academy courses and deepen your knowledge of Ubuntu philosophy."
          )}
        </p>

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {[1, 2].map((i) => (
              <div key={i} className="h-56 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {(courses ?? []).map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link to={`/elearning/${course.id}`} className="block group">
                  <div className="rounded-2xl border border-border bg-card p-6 hover:shadow-lg hover:border-primary/30 transition-all h-full flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>

                    <h2 className="font-display text-lg font-semibold text-foreground mb-2">
                      {lang === "pt" ? course.title_pt : course.title_en}
                    </h2>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
                      {lang === "pt" ? course.description_pt : course.description_en}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5" />
                        {moduleCounts?.[course.id] ?? 0} {tx("módulos", "modules")}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
