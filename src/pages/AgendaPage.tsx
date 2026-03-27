import { motion } from "framer-motion";
import { Calendar, MapPin, ExternalLink, Clock } from "lucide-react";
import { format, isPast, parseISO } from "date-fns";
import { pt } from "date-fns/locale";
import { Link } from "react-router-dom";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useEvents } from "@/hooks/use-events";
import { useI18n } from "@/hooks/use-i18n";
import { useState } from "react";

const REGION_LABELS: Record<string, { pt: string; en: string; color: string }> = {
  latam: { pt: "América Latina", en: "Latin America", color: "#E8A838" },
  africa: { pt: "África", en: "Africa", color: "#E07B39" },
  europe: { pt: "Europa", en: "Europe", color: "#3B82F6" },
  asia: { pt: "Ásia-Pacífico", en: "Asia-Pacific", color: "#10B981" },
  "north-america": { pt: "América do Norte", en: "North America", color: "#8B5CF6" },
  global: { pt: "Global", en: "Global", color: "hsl(var(--primary))" },
};

export default function AgendaPage() {
  const { tx, lang } = useI18n();
  const { data: events, isLoading } = useEvents();
  const [filter, setFilter] = useState<string>("all");

  const upcoming = (events ?? []).filter((e) => e.status === "upcoming" || !isPast(parseISO(e.event_date)));
  const past = (events ?? []).filter((e) => e.status === "past" || (e.status !== "upcoming" && isPast(parseISO(e.event_date))));

  const filtered = (list: typeof upcoming) =>
    filter === "all" ? list : list.filter((e) => e.region === filter);

  const formatDate = (d: string) =>
    format(parseISO(d), "d MMM yyyy", { locale: lang === "pt" ? pt : undefined });

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title={tx("Agenda", "Agenda")} />
      <PageBreadcrumb items={[{ label: tx("Agenda", "Agenda") }]} />

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {tx("Eventos", "Events")}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          {tx("Agenda", "Agenda")}
        </h1>
        <p className="text-base text-muted-foreground mb-8">
          {tx("Próximos eventos e atividades da rede Ubuntu.", "Upcoming events and activities of the Ubuntu network.")}
        </p>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setFilter("all")}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors border ${
              filter === "all"
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            {tx("Todos", "All")}
          </button>
          {Object.entries(REGION_LABELS).filter(([k]) => k !== "global").map(([key, val]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors border ${
                filter === key
                  ? "text-background border-transparent"
                  : "border-border text-muted-foreground hover:bg-muted"
              }`}
              style={filter === key ? { backgroundColor: val.color } : undefined}
            >
              {tx(val.pt, val.en)}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* Upcoming */}
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent-warm" />
              {tx("Próximos Eventos", "Upcoming Events")}
              <span className="text-xs text-muted-foreground font-normal ml-1">
                ({filtered(upcoming).length})
              </span>
            </h2>

            {filtered(upcoming).length === 0 ? (
              <p className="text-sm text-muted-foreground mb-10">
                {tx("Sem eventos programados para esta região.", "No events scheduled for this region.")}
              </p>
            ) : (
              <div className="space-y-3 mb-12">
                {filtered(upcoming).map((event, i) => {
                  const regionInfo = REGION_LABELS[event.region] ?? REGION_LABELS.global;
                  return (
                    <Link to={`/agenda/${event.id}`} key={event.id}>
                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="flex gap-4 rounded-xl border border-border bg-card p-5 hover:shadow-md hover:border-primary/30 transition-all cursor-pointer"
                    >
                      {/* Date block */}
                      <div className="shrink-0 w-14 text-center">
                        <span className="font-display text-2xl font-bold text-foreground block leading-none">
                          {format(parseISO(event.event_date), "d")}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {format(parseISO(event.event_date), "MMM", { locale: lang === "pt" ? pt : undefined })}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="inline-block w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: regionInfo.color }}
                          />
                          <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: regionInfo.color }}>
                            {tx(regionInfo.pt, regionInfo.en)}
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-foreground mb-1 truncate">
                          {lang === "pt" ? event.title_pt : event.title_en}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {lang === "pt" ? event.description_pt : event.description_en}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {event.location}
                          </span>
                          <span>
                            {formatDate(event.event_date)}
                            {event.end_date && ` — ${formatDate(event.end_date)}`}
                          </span>
                        </div>
                      </div>

                      {event.external_url && (
                        <a
                          href={event.external_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 self-center text-primary hover:text-primary/70"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </motion.div>
                    </Link>
                })}
              </div>
            )}

            {/* Past */}
            {filtered(past).length > 0 && (
              <>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  {tx("Eventos Passados", "Past Events")}
                  <span className="text-xs text-muted-foreground font-normal ml-2">
                    ({filtered(past).length})
                  </span>
                </h2>
                <div className="space-y-2">
                  {filtered(past).map((event) => {
                    const regionInfo = REGION_LABELS[event.region] ?? REGION_LABELS.global;
                    return (
                      <div
                        key={event.id}
                        className="flex items-center gap-4 rounded-lg border border-border bg-muted/30 p-3 opacity-70"
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: regionInfo.color }}
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-sm text-foreground truncate block">
                            {lang === "pt" ? event.title_pt : event.title_en}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {event.location} · {formatDate(event.event_date)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}
