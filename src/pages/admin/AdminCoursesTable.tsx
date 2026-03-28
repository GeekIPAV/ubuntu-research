import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Trash2, Edit2, Save, X, ChevronDown, ChevronRight, Upload, FileDown } from "lucide-react";

export default function AdminCoursesTable() {
  const [courses, setCourses] = useState<any[]>([]);
  const [modules, setModules] = useState<any[]>([]);
  const [lessons, setLessons] = useState<any[]>([]);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [resources, setResources] = useState<any[]>([]);
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);
  const [expandedModule, setExpandedModule] = useState<string | null>(null);
  const [editing, setEditing] = useState<{ type: string; id: string } | null>(null);
  const [form, setForm] = useState<any>({});

  const load = async () => {
    const [c, m, l, q, r] = await Promise.all([
      supabase.from("courses").select("*").order("sort_order"),
      supabase.from("course_modules").select("*").order("sort_order"),
      supabase.from("module_lessons").select("*").order("sort_order"),
      supabase.from("module_quizzes").select("*").order("sort_order"),
      supabase.from("module_resources").select("*").order("sort_order"),
    ]);
    setCourses(c.data ?? []);
    setModules(m.data ?? []);
    setLessons(l.data ?? []);
    setQuizzes(q.data ?? []);
    setResources(r.data ?? []);
  };

  useEffect(() => { load(); }, []);

  const saveCourse = async () => {
    if (editing?.id === "new") {
      await supabase.from("courses").insert(form);
    } else {
      await supabase.from("courses").update(form).eq("id", editing!.id);
    }
    setEditing(null);
    toast.success("Curso guardado");
    load();
  };

  const deleteCourse = async (id: string) => {
    if (!confirm("Eliminar curso e todos os seus módulos?")) return;
    await supabase.from("courses").delete().eq("id", id);
    toast.success("Curso eliminado");
    load();
  };

  const saveModule = async () => {
    if (editing?.id === "new") {
      await supabase.from("course_modules").insert(form);
    } else {
      await supabase.from("course_modules").update(form).eq("id", editing!.id);
    }
    setEditing(null);
    toast.success("Módulo guardado");
    load();
  };

  const deleteModule = async (id: string) => {
    if (!confirm("Eliminar módulo?")) return;
    await supabase.from("course_modules").delete().eq("id", id);
    toast.success("Módulo eliminado");
    load();
  };

  const saveLesson = async () => {
    if (editing?.id === "new") {
      await supabase.from("module_lessons").insert(form);
    } else {
      await supabase.from("module_lessons").update(form).eq("id", editing!.id);
    }
    setEditing(null);
    toast.success("Lição guardada");
    load();
  };

  const deleteLesson = async (id: string) => {
    if (!confirm("Eliminar lição?")) return;
    await supabase.from("module_lessons").delete().eq("id", id);
    toast.success("Lição eliminada");
    load();
  };

  const saveQuiz = async () => {
    const payload = {
      ...form,
      options_pt: typeof form.options_pt === "string" ? form.options_pt.split("|") : form.options_pt,
      options_en: typeof form.options_en === "string" ? form.options_en.split("|") : form.options_en,
      correct_option_index: parseInt(form.correct_option_index),
    };
    if (editing?.id === "new") {
      await supabase.from("module_quizzes").insert(payload);
    } else {
      await supabase.from("module_quizzes").update(payload).eq("id", editing!.id);
    }
    setEditing(null);
    toast.success("Quiz guardado");
    load();
  };

  const deleteQuiz = async (id: string) => {
    if (!confirm("Eliminar quiz?")) return;
    await supabase.from("module_quizzes").delete().eq("id", id);
    toast.success("Quiz eliminado");
    load();
  };

  const inputClass = "w-full text-xs border border-border rounded px-2 py-1.5 bg-background text-foreground";
  const textareaClass = "w-full text-xs border border-border rounded px-2 py-1.5 bg-background text-foreground min-h-[60px]";

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-foreground">Gestão de Cursos</h1>
        <button
          onClick={() => { setEditing({ type: "course", id: "new" }); setForm({ title_pt: "", title_en: "", description_pt: "", description_en: "", published: false, sort_order: courses.length + 1 }); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-3.5 w-3.5" /> Novo Curso
        </button>
      </div>

      {/* Course edit form */}
      {editing?.type === "course" && (
        <div className="border border-border rounded-xl bg-card p-4 mb-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input className={inputClass} placeholder="Título PT" value={form.title_pt ?? ""} onChange={(e) => setForm({ ...form, title_pt: e.target.value })} />
            <input className={inputClass} placeholder="Title EN" value={form.title_en ?? ""} onChange={(e) => setForm({ ...form, title_en: e.target.value })} />
            <textarea className={textareaClass} placeholder="Descrição PT" value={form.description_pt ?? ""} onChange={(e) => setForm({ ...form, description_pt: e.target.value })} />
            <textarea className={textareaClass} placeholder="Description EN" value={form.description_en ?? ""} onChange={(e) => setForm({ ...form, description_en: e.target.value })} />
          </div>
          <div className="flex items-center gap-3">
            <label className="text-xs flex items-center gap-1.5">
              <input type="checkbox" checked={form.published ?? false} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
              Publicado
            </label>
            <input className={inputClass + " w-20"} type="number" placeholder="Ordem" value={form.sort_order ?? 0} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) })} />
          </div>
          <div className="flex gap-2">
            <button onClick={saveCourse} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-primary text-primary-foreground"><Save className="h-3 w-3" /> Guardar</button>
            <button onClick={() => setEditing(null)} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg border border-border"><X className="h-3 w-3" /> Cancelar</button>
          </div>
        </div>
      )}

      {/* Courses list */}
      <div className="space-y-2">
        {courses.map((course) => (
          <div key={course.id} className="border border-border rounded-xl bg-card overflow-hidden">
            <div className="flex items-center justify-between p-3 cursor-pointer hover:bg-muted/30" onClick={() => setExpandedCourse(expandedCourse === course.id ? null : course.id)}>
              <div className="flex items-center gap-2">
                {expandedCourse === course.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                <span className="text-sm font-semibold">{course.title_pt}</span>
                {course.published && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-600">Publicado</span>}
              </div>
              <div className="flex gap-1">
                <button onClick={(e) => { e.stopPropagation(); setEditing({ type: "course", id: course.id }); setForm(course); }} className="p-1 rounded hover:bg-muted"><Edit2 className="h-3.5 w-3.5" /></button>
                <button onClick={(e) => { e.stopPropagation(); deleteCourse(course.id); }} className="p-1 rounded hover:bg-red-500/10 text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>

            {expandedCourse === course.id && (
              <div className="border-t border-border p-3 pl-8 space-y-2">
                <button
                  onClick={() => { setEditing({ type: "module", id: "new" }); setForm({ course_id: course.id, title_pt: "", title_en: "", description_pt: "", description_en: "", video_url: "", sort_order: modules.filter(m => m.course_id === course.id).length + 1 }); }}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-lg border border-dashed border-border hover:bg-muted"
                >
                  <Plus className="h-3 w-3" /> Adicionar Módulo
                </button>

                {editing?.type === "module" && (
                  <div className="border border-border rounded-lg bg-muted/20 p-3 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <input className={inputClass} placeholder="Título PT" value={form.title_pt ?? ""} onChange={(e) => setForm({ ...form, title_pt: e.target.value })} />
                      <input className={inputClass} placeholder="Title EN" value={form.title_en ?? ""} onChange={(e) => setForm({ ...form, title_en: e.target.value })} />
                    </div>
                    <input className={inputClass} placeholder="URL do Vídeo (YouTube)" value={form.video_url ?? ""} onChange={(e) => setForm({ ...form, video_url: e.target.value })} />
                    <div className="flex gap-2">
                      <button onClick={saveModule} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-primary text-primary-foreground"><Save className="h-3 w-3" /> Guardar</button>
                      <button onClick={() => setEditing(null)} className="text-xs px-3 py-1.5 rounded-lg border border-border">Cancelar</button>
                    </div>
                  </div>
                )}

                {modules.filter(m => m.course_id === course.id).map((mod) => (
                  <div key={mod.id} className="border border-border rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between p-2 cursor-pointer hover:bg-muted/30" onClick={() => setExpandedModule(expandedModule === mod.id ? null : mod.id)}>
                      <div className="flex items-center gap-2">
                        {expandedModule === mod.id ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                        <span className="text-xs font-medium">{mod.title_pt}</span>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={(e) => { e.stopPropagation(); setEditing({ type: "module", id: mod.id }); setForm(mod); }} className="p-0.5 rounded hover:bg-muted"><Edit2 className="h-3 w-3" /></button>
                        <button onClick={(e) => { e.stopPropagation(); deleteModule(mod.id); }} className="p-0.5 rounded hover:bg-red-500/10 text-red-500"><Trash2 className="h-3 w-3" /></button>
                      </div>
                    </div>

                    {expandedModule === mod.id && (
                      <div className="border-t border-border p-2 pl-6 space-y-2">
                        <div className="flex gap-2 flex-wrap">
                          <button onClick={() => { setEditing({ type: "lesson", id: "new" }); setForm({ module_id: mod.id, title_pt: "", title_en: "", content_pt: "", content_en: "", duration_minutes: 10, sort_order: lessons.filter(l => l.module_id === mod.id).length + 1 }); }} className="text-xs px-2 py-1 rounded border border-dashed border-border hover:bg-muted">+ Lição</button>
                          <button onClick={() => { setEditing({ type: "quiz", id: "new" }); setForm({ module_id: mod.id, question_pt: "", question_en: "", options_pt: "", options_en: "", correct_option_index: 0, sort_order: quizzes.filter(q => q.module_id === mod.id).length + 1 }); }} className="text-xs px-2 py-1 rounded border border-dashed border-border hover:bg-muted">+ Quiz</button>
                          <button onClick={() => { setEditing({ type: "resource", id: "new" }); setForm({ module_id: mod.id, title: "", file_url: "", file_type: "pdf", sort_order: resources.filter(r => r.module_id === mod.id).length + 1 }); }} className="text-xs px-2 py-1 rounded border border-dashed border-border hover:bg-muted">+ Recurso PDF</button>
                        </div>

                        {editing?.type === "lesson" && (
                          <div className="border border-border rounded p-2 space-y-2 bg-muted/10">
                            <div className="grid grid-cols-2 gap-2">
                              <input className={inputClass} placeholder="Título PT" value={form.title_pt ?? ""} onChange={(e) => setForm({ ...form, title_pt: e.target.value })} />
                              <input className={inputClass} placeholder="Title EN" value={form.title_en ?? ""} onChange={(e) => setForm({ ...form, title_en: e.target.value })} />
                              <textarea className={textareaClass} placeholder="Conteúdo PT" value={form.content_pt ?? ""} onChange={(e) => setForm({ ...form, content_pt: e.target.value })} />
                              <textarea className={textareaClass} placeholder="Content EN" value={form.content_en ?? ""} onChange={(e) => setForm({ ...form, content_en: e.target.value })} />
                            </div>
                            <input className={inputClass + " w-24"} type="number" placeholder="Minutos" value={form.duration_minutes ?? 10} onChange={(e) => setForm({ ...form, duration_minutes: parseInt(e.target.value) })} />
                            <div className="flex gap-2">
                              <button onClick={saveLesson} className="text-xs px-3 py-1 rounded bg-primary text-primary-foreground">Guardar</button>
                              <button onClick={() => setEditing(null)} className="text-xs px-3 py-1 rounded border border-border">Cancelar</button>
                            </div>
                          </div>
                        )}

                        {editing?.type === "quiz" && (
                          <div className="border border-border rounded p-2 space-y-2 bg-muted/10">
                            <div className="grid grid-cols-2 gap-2">
                              <input className={inputClass} placeholder="Pergunta PT" value={form.question_pt ?? ""} onChange={(e) => setForm({ ...form, question_pt: e.target.value })} />
                              <input className={inputClass} placeholder="Question EN" value={form.question_en ?? ""} onChange={(e) => setForm({ ...form, question_en: e.target.value })} />
                              <input className={inputClass} placeholder="Opções PT (separar com |)" value={form.options_pt ?? ""} onChange={(e) => setForm({ ...form, options_pt: e.target.value })} />
                              <input className={inputClass} placeholder="Options EN (separate with |)" value={form.options_en ?? ""} onChange={(e) => setForm({ ...form, options_en: e.target.value })} />
                            </div>
                            <input className={inputClass + " w-32"} type="number" placeholder="Índice correto (0-3)" value={form.correct_option_index ?? 0} onChange={(e) => setForm({ ...form, correct_option_index: e.target.value })} />
                            <div className="flex gap-2">
                              <button onClick={saveQuiz} className="text-xs px-3 py-1 rounded bg-primary text-primary-foreground">Guardar</button>
                              <button onClick={() => setEditing(null)} className="text-xs px-3 py-1 rounded border border-border">Cancelar</button>
                            </div>
                          </div>
                        )}

                        {/* Lessons list */}
                        {lessons.filter(l => l.module_id === mod.id).map((lesson) => (
                          <div key={lesson.id} className="flex items-center justify-between text-xs p-1.5 rounded hover:bg-muted/30">
                            <span>📄 {lesson.title_pt} <span className="text-muted-foreground">({lesson.duration_minutes} min)</span></span>
                            <div className="flex gap-1">
                              <button onClick={() => { setEditing({ type: "lesson", id: lesson.id }); setForm(lesson); }} className="p-0.5 rounded hover:bg-muted"><Edit2 className="h-3 w-3" /></button>
                              <button onClick={() => deleteLesson(lesson.id)} className="p-0.5 rounded hover:bg-red-500/10 text-red-500"><Trash2 className="h-3 w-3" /></button>
                            </div>
                          </div>
                        ))}
                        {/* Quizzes list */}
                        {quizzes.filter(q => q.module_id === mod.id).map((quiz) => (
                          <div key={quiz.id} className="flex items-center justify-between text-xs p-1.5 rounded hover:bg-muted/30">
                            <span>❓ {quiz.question_pt}</span>
                            <div className="flex gap-1">
                              <button onClick={() => { setEditing({ type: "quiz", id: quiz.id }); setForm({ ...quiz, options_pt: quiz.options_pt?.join("|"), options_en: quiz.options_en?.join("|") }); }} className="p-0.5 rounded hover:bg-muted"><Edit2 className="h-3 w-3" /></button>
                              <button onClick={() => deleteQuiz(quiz.id)} className="p-0.5 rounded hover:bg-red-500/10 text-red-500"><Trash2 className="h-3 w-3" /></button>
                            </div>
                          </div>
                        ))}

                        {/* Resource edit form */}
                        {editing?.type === "resource" && (
                          <div className="border border-border rounded p-2 space-y-2 bg-muted/10">
                            <input className={inputClass} placeholder="Título do recurso" value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                            <input className={inputClass} placeholder="URL do ficheiro (PDF)" value={form.file_url ?? ""} onChange={(e) => setForm({ ...form, file_url: e.target.value })} />
                            <div className="flex items-center gap-2">
                              <select className={inputClass + " w-24"} value={form.file_type ?? "pdf"} onChange={(e) => setForm({ ...form, file_type: e.target.value })}>
                                <option value="pdf">PDF</option>
                                <option value="doc">DOC</option>
                                <option value="ppt">PPT</option>
                                <option value="link">Link</option>
                              </select>
                              <label className="text-xs text-muted-foreground flex items-center gap-1.5 cursor-pointer hover:text-foreground">
                                <Upload className="h-3 w-3" />
                                <span>Upload</span>
                                <input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx" className="hidden" onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  const path = `resources/${Date.now()}_${file.name}`;
                                  const { error } = await supabase.storage.from("course-resources").upload(path, file);
                                  if (error) { toast.error("Erro no upload"); return; }
                                  const { data: urlData } = supabase.storage.from("course-resources").getPublicUrl(path);
                                  setForm({ ...form, file_url: urlData.publicUrl, title: form.title || file.name });
                                  toast.success("Ficheiro carregado!");
                                }} />
                              </label>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={async () => {
                                if (editing.id === "new") {
                                  await supabase.from("module_resources").insert(form);
                                } else {
                                  await supabase.from("module_resources").update(form).eq("id", editing.id);
                                }
                                setEditing(null);
                                toast.success("Recurso guardado");
                                load();
                              }} className="text-xs px-3 py-1 rounded bg-primary text-primary-foreground">Guardar</button>
                              <button onClick={() => setEditing(null)} className="text-xs px-3 py-1 rounded border border-border">Cancelar</button>
                            </div>
                          </div>
                        )}

                        {/* Resources list */}
                        {resources.filter(r => r.module_id === mod.id).map((res) => (
                          <div key={res.id} className="flex items-center justify-between text-xs p-1.5 rounded hover:bg-muted/30">
                            <span className="flex items-center gap-1"><FileDown className="h-3 w-3 text-primary" /> {res.title} <span className="text-muted-foreground uppercase">({res.file_type})</span></span>
                            <div className="flex gap-1">
                              <button onClick={() => { setEditing({ type: "resource", id: res.id }); setForm(res); }} className="p-0.5 rounded hover:bg-muted"><Edit2 className="h-3 w-3" /></button>
                              <button onClick={async () => { if (!confirm("Eliminar recurso?")) return; await supabase.from("module_resources").delete().eq("id", res.id); toast.success("Recurso eliminado"); load(); }} className="p-0.5 rounded hover:bg-red-500/10 text-red-500"><Trash2 className="h-3 w-3" /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
