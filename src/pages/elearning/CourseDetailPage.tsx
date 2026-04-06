import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, ChevronDown, CheckCircle2, Lock, Play, ArrowLeft, FileQuestion, Video, FileDown, Award } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";
import { useCourse, useCourseModules, useModuleLessons, useModuleQuizzes, useModuleResources, useEnrollment, useEnroll, useLessonProgress, useMarkLessonComplete, useSubmitQuiz, useQuizResults } from "@/hooks/use-courses";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";

function LessonContent({ lessonId, courseId }: { lessonId: string; courseId: string }) {
  const { tx, lang } = useI18n();
  const { data: lessons } = useModuleLessons(undefined); // we'll fetch individually
  const markComplete = useMarkLessonComplete();
  const { data: progress } = useLessonProgress(courseId);
  
  // Fetch single lesson
  const { data: lesson } = useModuleLessons(undefined);

  return null; // Handled inline in the module component
}

function ModuleSection({ moduleId, courseId, index, isEnrolled, moduleVideoUrl }: { moduleId: string; courseId: string; index: number; isEnrolled: boolean; moduleVideoUrl?: string | null }) {
  const { tx, lang } = useI18n();
  const { data: lessons } = useModuleLessons(moduleId);
  const { data: quizzes } = useModuleQuizzes(moduleId);
  const { data: resources } = useModuleResources(moduleId);
  const { data: progress } = useLessonProgress(courseId);
  const { data: quizResults } = useQuizResults(moduleId);
  const markComplete = useMarkLessonComplete();
  const submitQuiz = useSubmitQuiz();
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showQuiz, setShowQuiz] = useState(false);
  const [open, setOpen] = useState(index === 0);

  const completedLessonIds = new Set((progress ?? []).map((p) => p.lesson_id));
  const totalLessons = lessons?.length ?? 0;
  const completedCount = lessons?.filter((l) => completedLessonIds.has(l.id)).length ?? 0;
  const activeLessonData = lessons?.find((l) => l.id === activeLesson);

  const handleMarkComplete = async (lessonId: string) => {
    try {
      await markComplete.mutateAsync({ lessonId, courseId });
      toast.success(tx("Lição concluída!", "Lesson completed!"));
    } catch {
      toast.error(tx("Erro ao marcar lição", "Error marking lesson"));
    }
  };

  const handleSubmitQuiz = async (quizId: string, selectedOption: number, correctIndex: number) => {
    try {
      await submitQuiz.mutateAsync({ quizId, selectedOption, correct: selectedOption === correctIndex });
    } catch {
      toast.error(tx("Erro ao submeter resposta", "Error submitting answer"));
    }
  };

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="w-full">
        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4 hover:bg-muted/30 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
              {index + 1}
            </div>
            <div className="text-left">
              <span className="text-sm font-semibold text-foreground">{tx("Módulo", "Module")} {index + 1}</span>
              {isEnrolled && totalLessons > 0 && (
                <span className="text-xs text-muted-foreground ml-2">
                  {completedCount}/{totalLessons}
                </span>
              )}
            </div>
          </div>
          <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", open && "rotate-180")} />
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="pl-4 border-l-2 border-border ml-6 mt-2 space-y-2">
          {/* Module Video */}
          {moduleVideoUrl && (
            <div className="rounded-lg overflow-hidden border border-border bg-card mb-2">
              <div className="flex items-center gap-2 px-3 py-2 bg-muted/30 border-b border-border">
                <Video className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-foreground">{tx("Vídeo do Módulo", "Module Video")}</span>
              </div>
              <div className="aspect-video">
                <iframe
                  src={moduleVideoUrl.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/")}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Module Resources (PDFs) */}
          {(resources ?? []).length > 0 && (
            <div className="rounded-lg border border-border bg-card mb-2">
              <div className="flex items-center gap-2 px-3 py-2 bg-muted/30 border-b border-border">
                <FileDown className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-foreground">{tx("Recursos", "Resources")}</span>
              </div>
              <div className="p-2 space-y-1">
                {(resources ?? []).map((res) => (
                  <a
                    key={res.id}
                    href={res.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-muted/50 transition-colors text-foreground"
                  >
                    <FileDown className="h-4 w-4 text-primary shrink-0" />
                    <span className="truncate">{res.title}</span>
                    <span className="text-[10px] uppercase text-muted-foreground ml-auto px-1.5 py-0.5 rounded bg-muted">{res.file_type}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
          {(lessons ?? []).map((lesson) => {
            const isCompleted = completedLessonIds.has(lesson.id);
            const isActive = activeLesson === lesson.id;
            return (
              <div key={lesson.id}>
                <button
                  onClick={() => setActiveLesson(isActive ? null : lesson.id)}
                  className={cn(
                    "w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
                    isActive ? "bg-primary/10 text-primary" : "hover:bg-muted/50 text-foreground"
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                  ) : isEnrolled ? (
                    <Play className="h-4 w-4 text-muted-foreground shrink-0" />
                  ) : (
                    <Lock className="h-4 w-4 text-muted-foreground shrink-0" />
                  )}
                  <span className="truncate">{lang === "pt" ? lesson.title_pt : lesson.title_en}</span>
                  <span className="text-xs text-muted-foreground ml-auto shrink-0">{lesson.duration_minutes} min</span>
                </button>

                {isActive && isEnrolled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="px-3 py-4 bg-card rounded-lg border border-border mt-1 mb-2"
                  >
                    <div className="prose prose-sm max-w-none text-foreground">
                      {(lang === "pt" ? lesson.content_pt : lesson.content_en).split("\n").map((line, i) => {
                        if (line.startsWith("### ")) return <h4 key={i} className="text-sm font-semibold mt-3 mb-1">{line.replace("### ", "")}</h4>;
                        if (line.startsWith("## ")) return <h3 key={i} className="text-base font-semibold mt-4 mb-2">{line.replace("## ", "")}</h3>;
                        if (line.startsWith("- **")) {
                          const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
                          if (match) return <p key={i} className="text-sm text-muted-foreground ml-2">• <strong className="text-foreground">{match[1]}</strong>{match[2] ? `: ${match[2]}` : ""}</p>;
                        }
                        if (line.startsWith("- ")) return <p key={i} className="text-sm text-muted-foreground ml-2">• {line.replace("- ", "")}</p>;
                        if (line.match(/^\d+\./)) return <p key={i} className="text-sm text-muted-foreground ml-2">{line}</p>;
                        if (line.trim() === "") return <br key={i} />;
                        return <p key={i} className="text-sm text-muted-foreground">{line}</p>;
                      })}
                    </div>
                    {!isCompleted && (
                      <button
                        onClick={() => handleMarkComplete(lesson.id)}
                        className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {tx("Marcar como concluída", "Mark as completed")}
                      </button>
                    )}
                  </motion.div>
                )}
              </div>
            );
          })}

          {/* Quiz button */}
          {(quizzes ?? []).length > 0 && isEnrolled && (
            <div className="pt-2">
              <button
                onClick={() => setShowQuiz(!showQuiz)}
                className={cn(
                  "w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
                  showQuiz ? "bg-accent-warm/10 text-accent-warm" : "hover:bg-muted/50 text-foreground"
                )}
              >
                <FileQuestion className="h-4 w-4 shrink-0" />
                <span>{tx("Quiz do Módulo", "Module Quiz")}</span>
                <span className="text-xs text-muted-foreground ml-auto">
                  {(quizResults ?? []).length}/{(quizzes ?? []).length}
                </span>
              </button>

              {showQuiz && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4 px-3 py-4 bg-card rounded-lg border border-border mt-1 mb-2"
                >
                  {(quizzes ?? []).map((quiz, qi) => {
                    const result = (quizResults ?? []).find((r) => r.quiz_id === quiz.id);
                    const options = lang === "pt" ? quiz.options_pt : quiz.options_en;
                    const selected = quizAnswers[quiz.id];

                    return (
                      <div key={quiz.id} className="space-y-2">
                        <p className="text-sm font-medium text-foreground">
                          {qi + 1}. {lang === "pt" ? quiz.question_pt : quiz.question_en}
                        </p>
                        <div className="space-y-1.5">
                          {options.map((opt, oi) => {
                            const isSelected = result ? result.selected_option === oi : selected === oi;
                            const isCorrect = oi === quiz.correct_option_index;
                            let optClass = "border-border hover:bg-muted/50";
                            if (result) {
                              if (isCorrect) optClass = "border-green-500 bg-green-500/10";
                              else if (isSelected && !result.correct) optClass = "border-red-500 bg-red-500/10";
                            } else if (isSelected) {
                              optClass = "border-primary bg-primary/10";
                            }

                            return (
                              <button
                                key={oi}
                                disabled={!!result}
                                onClick={() => setQuizAnswers((prev) => ({ ...prev, [quiz.id]: oi }))}
                                className={cn(
                                  "w-full text-left px-3 py-2 rounded-lg border text-sm transition-colors",
                                  optClass
                                )}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {!result && selected !== undefined && (
                          <button
                            onClick={() => handleSubmitQuiz(quiz.id, selected, quiz.correct_option_index)}
                            className="text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90"
                          >
                            {tx("Submeter", "Submit")}
                          </button>
                        )}
                        {result && (
                          <p className={cn("text-xs font-medium", result.correct ? "text-green-600" : "text-red-500")}>
                            {result.correct ? tx("✓ Correto!", "✓ Correct!") : tx("✗ Incorreto", "✗ Incorrect")}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </div>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function CertificateButton({ courseId }: { courseId: string }) {
  const { tx } = useI18n();
  const [loading, setLoading] = useState(false);
  const { data: cert } = useQuery({
    queryKey: ["certificate", courseId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      const { data } = await supabase.from("certificates").select("*").eq("user_id", user.id).eq("course_id", courseId).maybeSingle();
      return data;
    },
  });

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-certificate", { body: { course_id: courseId } });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      if (data?.certificate?.pdf_url) {
        window.open(data.certificate.pdf_url, "_blank");
        toast.success(tx("Certificado gerado!", "Certificate generated!"));
      }
    } catch (err: any) {
      toast.error(err.message || tx("Erro ao gerar certificado", "Error generating certificate"));
    } finally {
      setLoading(false);
    }
  };

  if (cert?.pdf_url) {
    return (
      <a href={cert.pdf_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 text-amber-600 text-sm font-medium hover:bg-amber-500/20 transition-colors">
        <Award className="h-4 w-4" />
        {tx("Ver Certificado", "View Certificate")}
      </a>
    );
  }

  return (
    <button onClick={handleGenerate} disabled={loading} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 text-amber-600 text-sm font-medium hover:bg-amber-500/20 transition-colors disabled:opacity-50">
      <Award className="h-4 w-4" />
      {loading ? tx("A gerar...", "Generating...") : tx("Gerar Certificado", "Generate Certificate")}
    </button>
  );
}

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { tx, lang } = useI18n();
  const { data: course, isLoading } = useCourse(id);
  const { data: modules } = useCourseModules(id);
  const { data: enrollment } = useEnrollment(id);
  const enroll = useEnroll();
  const { data: progress } = useLessonProgress(id);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  const isEnrolled = !!enrollment;

  // Calculate total lessons and completed
  const totalLessons = 0; // calculated per module in component

  const handleEnroll = async () => {
    if (!user) {
      toast.info(tx("Inicie sessão para se inscrever.", "Sign in to enroll."));
      return;
    }
    try {
      await enroll.mutateAsync(id!);
      toast.success(tx("Inscrição realizada com sucesso!", "Successfully enrolled!"));
    } catch {
      toast.error(tx("Erro na inscrição", "Enrollment error"));
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-4">
          <div className="h-8 w-48 bg-muted animate-pulse rounded" />
          <div className="h-12 w-full bg-muted animate-pulse rounded" />
          <div className="h-64 w-full bg-muted animate-pulse rounded-xl" />
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 text-center">
        <p className="text-muted-foreground">{tx("Curso não encontrado.", "Course not found.")}</p>
        <Link to="/elearning" className="text-primary underline mt-4 inline-block">
          {tx("Voltar aos cursos", "Back to courses")}
        </Link>
      </div>
    );
  }

  const title = lang === "pt" ? course.title_pt : course.title_en;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={title} />
      <PageBreadcrumb items={[{ label: tx("E-Learning", "E-Learning"), href: "/elearning" }, { label: title }]} />

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Link to="/elearning" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" />
          {tx("Voltar aos cursos", "Back to courses")}
        </Link>

        {/* Header */}
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 mb-8">
          <div className="flex items-start gap-4 mb-4">
            <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <BookOpen className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                {title}
              </h1>
              <p className="text-sm text-muted-foreground mt-2">
                {lang === "pt" ? course.description_pt : course.description_en}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-6">
            {!isEnrolled ? (
              <button
                onClick={handleEnroll}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                {tx("Inscrever-me", "Enroll")}
              </button>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 text-green-600 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4" />
                {tx("Inscrito", "Enrolled")}
              </span>
            )}
            <span className="text-xs text-muted-foreground">
              {(modules ?? []).length} {tx("módulos", "modules")}
            </span>
            {isEnrolled && <CertificateButton courseId={id!} />}
          </div>
        </div>

        {/* Modules */}
        <div className="space-y-3">
          {(modules ?? []).map((mod, i) => (
            <div key={mod.id}>
              <h3 className="text-sm font-medium text-muted-foreground mb-1.5 ml-1">
                {lang === "pt" ? mod.title_pt : mod.title_en}
              </h3>
              <ModuleSection
                moduleId={mod.id}
                courseId={id!}
                index={i}
                isEnrolled={isEnrolled}
                moduleVideoUrl={(mod as any).video_url}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
