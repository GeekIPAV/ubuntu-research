
CREATE TABLE public.courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_pt text NOT NULL DEFAULT '',
  title_en text NOT NULL DEFAULT '',
  description_pt text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  thumbnail_url text,
  published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Courses are publicly readable" ON public.courses FOR SELECT TO public USING (true);
CREATE POLICY "Courses are publicly insertable" ON public.courses FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Courses are publicly updatable" ON public.courses FOR UPDATE TO public USING (true);
CREATE POLICY "Courses are publicly deletable" ON public.courses FOR DELETE TO public USING (true);

CREATE TABLE public.course_modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title_pt text NOT NULL DEFAULT '',
  title_en text NOT NULL DEFAULT '',
  description_pt text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.course_modules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Modules are publicly readable" ON public.course_modules FOR SELECT TO public USING (true);
CREATE POLICY "Modules are publicly insertable" ON public.course_modules FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Modules are publicly updatable" ON public.course_modules FOR UPDATE TO public USING (true);
CREATE POLICY "Modules are publicly deletable" ON public.course_modules FOR DELETE TO public USING (true);

CREATE TABLE public.module_lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id uuid NOT NULL REFERENCES public.course_modules(id) ON DELETE CASCADE,
  title_pt text NOT NULL DEFAULT '',
  title_en text NOT NULL DEFAULT '',
  content_pt text NOT NULL DEFAULT '',
  content_en text NOT NULL DEFAULT '',
  video_url text,
  duration_minutes integer NOT NULL DEFAULT 0,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.module_lessons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Lessons are publicly readable" ON public.module_lessons FOR SELECT TO public USING (true);
CREATE POLICY "Lessons are publicly insertable" ON public.module_lessons FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Lessons are publicly updatable" ON public.module_lessons FOR UPDATE TO public USING (true);
CREATE POLICY "Lessons are publicly deletable" ON public.module_lessons FOR DELETE TO public USING (true);

CREATE TABLE public.module_quizzes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id uuid NOT NULL REFERENCES public.course_modules(id) ON DELETE CASCADE,
  question_pt text NOT NULL DEFAULT '',
  question_en text NOT NULL DEFAULT '',
  options_pt text[] NOT NULL DEFAULT '{}',
  options_en text[] NOT NULL DEFAULT '{}',
  correct_option_index integer NOT NULL DEFAULT 0,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.module_quizzes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Quizzes are publicly readable" ON public.module_quizzes FOR SELECT TO public USING (true);
CREATE POLICY "Quizzes are publicly insertable" ON public.module_quizzes FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Quizzes are publicly updatable" ON public.module_quizzes FOR UPDATE TO public USING (true);
CREATE POLICY "Quizzes are publicly deletable" ON public.module_quizzes FOR DELETE TO public USING (true);

CREATE TABLE public.course_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, course_id)
);
ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own enrollments" ON public.course_enrollments FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can enroll themselves" ON public.course_enrollments FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can unenroll themselves" ON public.course_enrollments FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.user_lesson_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES public.module_lessons(id) ON DELETE CASCADE,
  completed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, lesson_id)
);
ALTER TABLE public.user_lesson_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own progress" ON public.user_lesson_progress FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can track own progress" ON public.user_lesson_progress FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own progress" ON public.user_lesson_progress FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.user_quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_id uuid NOT NULL REFERENCES public.module_quizzes(id) ON DELETE CASCADE,
  selected_option integer NOT NULL,
  correct boolean NOT NULL DEFAULT false,
  completed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, quiz_id)
);
ALTER TABLE public.user_quiz_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own quiz results" ON public.user_quiz_results FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can submit quiz results" ON public.user_quiz_results FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own quiz results" ON public.user_quiz_results FOR UPDATE TO authenticated USING (auth.uid() = user_id);
