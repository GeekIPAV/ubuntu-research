import { motion } from "framer-motion";
import { BookOpen, Clock, Layers, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";
import { useCourses } from "@/hooks/use-courses";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};

export default function CoursesPage() {
  const { tx, lang } = useI18n();
  const { data: courses, isLoading } = useCourses();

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
    <div className="max-w-5xl mx-auto px-6 py-12 page-enter">
      <PageHead title={tx("E-Learning", "E-Learning")} />
      <PageBreadcrumb items={[{ label: tx("E-Learning", "E-Learning") }]} />

      <motion.div {...fadeUp}>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center icon-container">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {tx("Plataforma de Aprendizagem", "Learning Platform")}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          {tx("Cursos", "Courses")}
        </h1>
        <p className="text-base text-muted-foreground mb-10 max-w-xl">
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
          <div className="grid gap-6 sm:grid-cols-2 stagger-children">
            {(courses ?? []).map((course, i) => (
              <Link key={course.id} to={`/elearning/${course.id}`} className="block group">
                <div className="rounded-2xl border border-border bg-card p-6 card-hover h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center icon-container">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                  </div>

                  <h2 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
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
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
