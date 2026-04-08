import { useState, useEffect, useCallback, useRef } from "react";
import { useI18n } from "@/hooks/use-i18n";
import { ChevronLeft, ChevronRight, X, BookOpen, GraduationCap, Calendar, Globe, FlaskConical, MessageCircleQuestion, User, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

const TOUR_SEEN_KEY = "ubuntu_tour_seen";

interface TourStep {
  icon: React.ReactNode;
  titlePt: string;
  titleEn: string;
  descPt: string;
  descEn: string;
  color: string; // tailwind bg class for icon container
}

const steps: TourStep[] = [
  {
    icon: <BookOpen className="w-8 h-8" />,
    titlePt: "Publicações",
    titleEn: "Publications",
    descPt: "Explora artigos científicos revistos por pares, organizados por edição. Pesquisa por tema, autor ou palavras-chave.",
    descEn: "Explore peer-reviewed scientific articles organized by issue. Search by topic, author or keywords.",
    color: "from-blue-500/20 to-blue-600/10 text-blue-600 dark:text-blue-400",
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    titlePt: "E-Learning",
    titleEn: "E-Learning",
    descPt: "Inscreve-te em cursos, acompanha o teu progresso módulo a módulo e obtém certificados de conclusão.",
    descEn: "Enroll in courses, track your progress module by module and earn completion certificates.",
    color: "from-emerald-500/20 to-emerald-600/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    titlePt: "Agenda",
    titleEn: "Agenda",
    descPt: "Consulta eventos, conferências e workshops. Filtra por região e data para encontrar o que te interessa.",
    descEn: "Browse events, conferences and workshops. Filter by region and date to find what interests you.",
    color: "from-amber-500/20 to-amber-600/10 text-amber-600 dark:text-amber-400",
  },
  {
    icon: <Globe className="w-8 h-8" />,
    titlePt: "Rede Global",
    titleEn: "Global Network",
    descPt: "Descobre a presença da Ubuntu Research em África, Europa, Ásia e Américas. Conhece os capítulos regionais.",
    descEn: "Discover Ubuntu Research's presence across Africa, Europe, Asia and the Americas. Meet the regional chapters.",
    color: "from-purple-500/20 to-purple-600/10 text-purple-600 dark:text-purple-400",
  },
  {
    icon: <FlaskConical className="w-8 h-8" />,
    titlePt: "Academia",
    titleEn: "Academy",
    descPt: "Conhece a missão, valores, equipa e metodologia. Acede a recursos académicos e documentação.",
    descEn: "Learn about our mission, values, team and methodology. Access academic resources and documentation.",
    color: "from-rose-500/20 to-rose-600/10 text-rose-600 dark:text-rose-400",
  },
  {
    icon: <User className="w-8 h-8" />,
    titlePt: "O Teu Perfil",
    titleEn: "Your Profile",
    descPt: "Cria a tua conta para te inscreveres em cursos, acompanhares o progresso e obteres certificados.",
    descEn: "Create your account to enroll in courses, track progress and earn certificates.",
    color: "from-cyan-500/20 to-cyan-600/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    icon: <MessageCircleQuestion className="w-8 h-8" />,
    titlePt: "Assistente IA",
    titleEn: "AI Assistant",
    descPt: "Usa o bot de ajuda no canto inferior direito para fazer perguntas sobre a plataforma. Ele conhece todos os conteúdos!",
    descEn: "Use the help bot in the bottom-right corner to ask questions about the platform. It knows all the content!",
    color: "from-primary/20 to-primary/10 text-primary",
  },
];

type SlideDir = "left" | "right" | null;

export function GuidedTour() {
  const { lang, tx } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [slideDir, setSlideDir] = useState<SlideDir>(null);
  const [animating, setAnimating] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const seen = localStorage.getItem(TOUR_SEEN_KEY);
    if (!seen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        localStorage.setItem(TOUR_SEEN_KEY, "1");
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const goTo = useCallback((target: number, dir?: SlideDir) => {
    if (animating || target === step) return;
    const direction = dir ?? (target > step ? "left" : "right");
    setSlideDir(direction);
    setAnimating(true);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setStep(target);
      setSlideDir(null);
      setAnimating(false);
    }, 250);
  }, [step, animating]);

  const close = useCallback(() => {
    setIsOpen(false);
    setStep(0);
    setSlideDir(null);
    setAnimating(false);
  }, []);

  const next = () => goTo(Math.min(step + 1, steps.length - 1), "left");
  const prev = () => goTo(Math.max(step - 1, 0), "right");
  const isLast = step === steps.length - 1;
  const isFirst = step === 0;
  const current = steps[step];

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); if (!isLast) next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); if (!isFirst) prev(); }
      else if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, step, isLast, isFirst, animating]);

  // Swipe support
  const touchStart = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(diff) > 50) {
      if (diff < 0 && !isLast) next();
      else if (diff > 0 && !isFirst) prev();
    }
    touchStart.current = null;
  };

  const slideClass = slideDir === "left"
    ? "animate-[tour-slide-out-left_250ms_ease-in-out_forwards]"
    : slideDir === "right"
    ? "animate-[tour-slide-out-right_250ms_ease-in-out_forwards]"
    : "animate-[tour-slide-in_300ms_ease-out]";

  if (!isOpen) {
    return (
      <button
        onClick={() => { setIsOpen(true); setStep(0); }}
        className="fixed bottom-[5.5rem] right-5 z-50 w-10 h-10 rounded-full bg-accent text-accent-foreground shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 border border-border group"
        aria-label={tx("Tour guiado", "Guided tour")}
        title={tx("Tour guiado", "Guided tour")}
      >
        <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
      </button>
    );
  }

  return (
    <>
      {/* Inline keyframes */}
      <style>{`
        @keyframes tour-slide-out-left {
          from { opacity: 1; transform: translateX(0) scale(1); }
          to   { opacity: 0; transform: translateX(-40px) scale(0.95); }
        }
        @keyframes tour-slide-out-right {
          from { opacity: 1; transform: translateX(0) scale(1); }
          to   { opacity: 0; transform: translateX(40px) scale(0.95); }
        }
        @keyframes tour-slide-in {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes tour-backdrop-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes tour-card-in {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes tour-icon-pop {
          0%   { transform: scale(0.5) rotate(-10deg); opacity: 0; }
          60%  { transform: scale(1.1) rotate(3deg); opacity: 1; }
          100% { transform: scale(1) rotate(0); opacity: 1; }
        }
      `}</style>

      <div className="fixed inset-0 z-[60] flex items-center justify-center">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          style={{ animation: "tour-backdrop-in 400ms ease-out" }}
          onClick={close}
        />

        {/* Card */}
        <div
          className="relative z-10 w-[400px] max-w-[92vw] rounded-2xl bg-background border border-border shadow-2xl overflow-hidden"
          style={{ animation: "tour-card-in 400ms cubic-bezier(0.16,1,0.3,1)" }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Progress bar */}
          <div className="h-1 bg-muted">
            <div
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Header row */}
          <div className="flex items-center justify-between px-4 pt-3">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
              {tx("Tour Guiado", "Guided Tour")}
            </span>
            <button
              onClick={close}
              className="w-7 h-7 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Animated content area */}
          <div className="px-6 pt-4 pb-6 flex flex-col items-center text-center min-h-[280px]">
            <div key={step} className={cn("flex flex-col items-center", slideClass)}>
              {/* Step counter */}
              <span className="text-[11px] text-muted-foreground mb-3 font-medium tabular-nums">
                {step + 1} / {steps.length}
              </span>

              {/* Icon with color */}
              <div
                className={cn(
                  "w-18 h-18 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-5",
                  current.color
                )}
                style={{ animation: "tour-icon-pop 400ms cubic-bezier(0.34,1.56,0.64,1)", width: 72, height: 72 }}
              >
                {current.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-foreground mb-2 tracking-tight">
                {lang === "pt" ? current.titlePt : current.titleEn}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[300px] min-h-[3.5rem]">
                {lang === "pt" ? current.descPt : current.descEn}
              </p>
            </div>

            {/* Dots */}
            <div className="flex gap-1.5 mt-5 mb-5">
              {steps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === step ? "bg-primary w-6" : "bg-muted-foreground/25 hover:bg-muted-foreground/40 w-2"
                  )}
                />
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3 w-full">
              <button
                onClick={prev}
                disabled={isFirst || animating}
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-border hover:bg-muted disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {isFirst && (
                <button
                  onClick={close}
                  className="h-10 px-4 rounded-xl border border-border text-sm text-muted-foreground hover:bg-muted transition-colors"
                >
                  {tx("Saltar", "Skip")}
                </button>
              )}

              <button
                onClick={isLast ? close : next}
                disabled={animating}
                className="flex-1 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70"
              >
                {isLast
                  ? tx("Começar a explorar! 🚀", "Start exploring! 🚀")
                  : tx("Seguinte", "Next")}
                {!isLast && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
