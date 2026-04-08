import { useState, useEffect, useCallback } from "react";
import { useI18n } from "@/hooks/use-i18n";
import { ChevronLeft, ChevronRight, X, BookOpen, GraduationCap, Calendar, Globe, FlaskConical, MessageCircleQuestion, User, Newspaper } from "lucide-react";
import { cn } from "@/lib/utils";

const TOUR_SEEN_KEY = "ubuntu_tour_seen";

interface TourStep {
  icon: React.ReactNode;
  titlePt: string;
  titleEn: string;
  descPt: string;
  descEn: string;
}

const steps: TourStep[] = [
  {
    icon: <BookOpen className="w-8 h-8" />,
    titlePt: "Publicações",
    titleEn: "Publications",
    descPt: "Explora artigos científicos revistos por pares, organizados por edição. Pesquisa por tema, autor ou palavras-chave.",
    descEn: "Explore peer-reviewed scientific articles organized by issue. Search by topic, author or keywords.",
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    titlePt: "E-Learning",
    titleEn: "E-Learning",
    descPt: "Inscreve-te em cursos, acompanha o teu progresso módulo a módulo e obtém certificados de conclusão.",
    descEn: "Enroll in courses, track your progress module by module and earn completion certificates.",
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    titlePt: "Agenda",
    titleEn: "Agenda",
    descPt: "Consulta eventos, conferências e workshops. Filtra por região e data para encontrar o que te interessa.",
    descEn: "Browse events, conferences and workshops. Filter by region and date to find what interests you.",
  },
  {
    icon: <Globe className="w-8 h-8" />,
    titlePt: "Rede Global",
    titleEn: "Global Network",
    descPt: "Descobre a presença da Ubuntu Research em África, Europa, Ásia e Américas. Conhece os capítulos regionais.",
    descEn: "Discover Ubuntu Research's presence across Africa, Europe, Asia and the Americas. Meet the regional chapters.",
  },
  {
    icon: <FlaskConical className="w-8 h-8" />,
    titlePt: "Academia",
    titleEn: "Academy",
    descPt: "Conhece a missão, valores, equipa e metodologia. Acede a recursos académicos e documentação.",
    descEn: "Learn about our mission, values, team and methodology. Access academic resources and documentation.",
  },
  {
    icon: <User className="w-8 h-8" />,
    titlePt: "O Teu Perfil",
    titleEn: "Your Profile",
    descPt: "Cria a tua conta para te inscreveres em cursos, acompanhares o progresso e obteres certificados.",
    descEn: "Create your account to enroll in courses, track progress and earn certificates.",
  },
  {
    icon: <MessageCircleQuestion className="w-8 h-8" />,
    titlePt: "Assistente IA",
    titleEn: "AI Assistant",
    descPt: "Usa o bot de ajuda no canto inferior direito para fazer perguntas sobre a plataforma. Ele conhece todos os conteúdos!",
    descEn: "Use the help bot in the bottom-right corner to ask questions about the platform. It knows all the content!",
  },
];

export function GuidedTour() {
  const { lang, tx } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [hasSeenTour, setHasSeenTour] = useState(true);

  useEffect(() => {
    const seen = localStorage.getItem(TOUR_SEEN_KEY);
    if (!seen) {
      setHasSeenTour(false);
      const timer = setTimeout(() => {
        setIsOpen(true);
        localStorage.setItem(TOUR_SEEN_KEY, "1");
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setStep(0);
    setHasSeenTour(true);
  }, []);

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const isLast = step === steps.length - 1;
  const isFirst = step === 0;
  const current = steps[step];

  if (!isOpen) {
    return (
      <button
        onClick={() => { setIsOpen(true); setStep(0); }}
        className="fixed bottom-[5.5rem] right-5 z-50 w-10 h-10 rounded-full bg-accent text-accent-foreground shadow-md flex items-center justify-center hover:scale-105 transition-transform border border-border"
        aria-label={tx("Tour guiado", "Guided tour")}
        title={tx("Tour guiado", "Guided tour")}
      >
        <Newspaper className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={close} />

      {/* Card */}
      <div className="relative z-10 w-[380px] max-w-[90vw] rounded-2xl bg-background border border-border shadow-2xl overflow-hidden animate-scale-in">
        {/* Progress bar */}
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>

        {/* Close */}
        <button
          onClick={close}
          className="absolute top-3 right-3 w-7 h-7 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="px-6 pt-8 pb-6 flex flex-col items-center text-center">
          {/* Step indicator */}
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4 font-medium">
            {step + 1} / {steps.length}
          </span>

          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
            {current.icon}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-foreground mb-2">
            {lang === "pt" ? current.titlePt : current.titleEn}
          </h3>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed mb-6 min-h-[3rem]">
            {lang === "pt" ? current.descPt : current.descEn}
          </p>

          {/* Dots */}
          <div className="flex gap-1.5 mb-5">
            {steps.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-200",
                  i === step ? "bg-primary w-5" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3 w-full">
            <button
              onClick={prev}
              disabled={isFirst}
              className="flex items-center justify-center w-10 h-10 rounded-lg border border-border hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={isLast ? close : next}
              className="flex-1 h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              {isLast
                ? tx("Começar a explorar!", "Start exploring!")
                : tx("Seguinte", "Next")}
              {!isLast && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
