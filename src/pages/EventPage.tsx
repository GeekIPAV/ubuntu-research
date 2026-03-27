import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, MapPin, ExternalLink, ArrowLeft, Clock, Globe } from "lucide-react";
import { format, parseISO, isPast } from "date-fns";
import { pt } from "date-fns/locale";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Event } from "@/hooks/use-events";

const REGION_LABELS: Record<string, { pt: string; en: string; color: string }> = {
  latam: { pt: "América Latina", en: "Latin America", color: "#E8A838" },
  africa: { pt: "África", en: "Africa", color: "#E07B39" },
  europe: { pt: "Europa", en: "Europe", color: "#3B82F6" },
  asia: { pt: "Ásia-Pacífico", en: "Asia-Pacific", color: "#10B981" },
  "north-america": { pt: "América do Norte", en: "North America", color: "#8B5CF6" },
  global: { pt: "Global", en: "Global", color: "hsl(var(--primary))" },
};

export default function EventPage() {
  const { id } = useParams<{ id: string }>();
  const { tx, lang } = useI18n();

  const { data: event, isLoading } = useQuery({
    queryKey: ["event", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("id", id!)
        .single();
      if (error) throw error;
      return data as Event;
    },
    enabled: !!id,
  });

  const formatDate = (d: string) =>
    format(parseISO(d), "d 'de' MMMM 'de' yyyy", { locale: lang === "pt" ? pt : undefined });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="space-y-4">
          <div className="h-8 w-48 bg-muted animate-pulse rounded" />
          <div className="h-12 w-full bg-muted animate-pulse rounded" />
          <div className="h-64 w-full bg-muted animate-pulse rounded-xl" />
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-12 text-center">
        <p className="text-muted-foreground">{tx("Evento não encontrado.", "Event not found.")}</p>
        <Link to="/agenda" className="text-primary underline mt-4 inline-block">
          {tx("Voltar à agenda", "Back to agenda")}
        </Link>
      </div>
    );
  }

  const regionInfo = REGION_LABELS[event.region] ?? REGION_LABELS.global;
  const title = lang === "pt" ? event.title_pt : event.title_en;
  const description = lang === "pt" ? event.description_pt : event.description_en;
  const eventPast = event.status === "past" || isPast(parseISO(event.event_date));

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <PageHead title={title} />
      <PageBreadcrumb
        items={[
          { label: tx("Agenda", "Agenda"), href: "/agenda" },
          { label: title },
        ]}
      />

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {/* Back link */}
        <Link
          to="/agenda"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          {tx("Voltar à agenda", "Back to agenda")}
        </Link>

        {/* Status badge */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
            style={{ backgroundColor: regionInfo.color + "20", color: regionInfo.color }}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: regionInfo.color }} />
            {tx(regionInfo.pt, regionInfo.en)}
          </span>
          {eventPast ? (
            <span className="text-xs font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">
              {tx("Evento passado", "Past event")}
            </span>
          ) : (
            <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              {tx("Próximo evento", "Upcoming event")}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-6">
          {title}
        </h1>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
            <Calendar className="h-5 w-5 text-accent-warm shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                {tx("Data", "Date")}
              </p>
              <p className="text-sm font-semibold text-foreground">
                {formatDate(event.event_date)}
              </p>
              {event.end_date && (
                <p className="text-xs text-muted-foreground">
                  {tx("até", "to")} {formatDate(event.end_date)}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
            <MapPin className="h-5 w-5 text-accent-warm shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                {tx("Local", "Location")}
              </p>
              <p className="text-sm font-semibold text-foreground">{event.location}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
            <Globe className="h-5 w-5 text-accent-warm shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                {tx("Região", "Region")}
              </p>
              <p className="text-sm font-semibold" style={{ color: regionInfo.color }}>
                {tx(regionInfo.pt, regionInfo.en)}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="rounded-xl border border-border bg-card p-6 mb-8">
          <h2 className="font-display text-lg font-semibold text-foreground mb-3">
            {tx("Sobre o Evento", "About the Event")}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
            {description}
          </p>
        </div>

        {/* External link */}
        {event.external_url && (
          <a
            href={event.external_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            {tx("Visitar página do evento", "Visit event page")}
          </a>
        )}
      </motion.div>
    </div>
  );
}
