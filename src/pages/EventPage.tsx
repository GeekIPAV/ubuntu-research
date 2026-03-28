import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, MapPin, ExternalLink, ArrowLeft, Globe, Clock, Users, Handshake, Mic2, ClipboardList } from "lucide-react";
import { format, parseISO, isPast } from "date-fns";
import { pt } from "date-fns/locale";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useI18n } from "@/hooks/use-i18n";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface EventData {
  id: string;
  title_pt: string;
  title_en: string;
  description_pt: string;
  description_en: string;
  event_date: string;
  end_date: string | null;
  location: string;
  region: string;
  status: string;
  external_url: string | null;
  registration_url: string | null;
  cover_image_url: string | null;
  speakers: { name: string; role: string; photo_url?: string }[] | null;
  partners: { name: string; logo_url?: string; website?: string }[] | null;
  agenda_items: { time: string; title_pt: string; title_en: string; speaker?: string }[] | null;
}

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
      return data as unknown as EventData;
    },
    enabled: !!id,
  });

  const formatDate = (d: string) =>
    format(parseISO(d), "d 'de' MMMM 'de' yyyy", { locale: lang === "pt" ? pt : undefined });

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

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 text-center">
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
  const speakers = (event.speakers ?? []) as { name: string; role: string; photo_url?: string }[];
  const partners = (event.partners ?? []) as { name: string; logo_url?: string; website?: string }[];
  const agendaItems = (event.agenda_items ?? []) as { time: string; title_pt: string; title_en: string; speaker?: string }[];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <PageHead title={title} />
      <PageBreadcrumb items={[{ label: tx("Agenda", "Agenda"), href: "/agenda" }, { label: title }]} />

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Link to="/agenda" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" />
          {tx("Voltar à agenda", "Back to agenda")}
        </Link>

        {/* Cover image */}
        {event.cover_image_url && (
          <div className="rounded-2xl overflow-hidden mb-8 border border-border">
            <img src={event.cover_image_url} alt={title} className="w-full h-48 sm:h-64 object-cover" />
          </div>
        )}

        {/* Status badges */}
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
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{tx("Data", "Date")}</p>
              <p className="text-sm font-semibold text-foreground">{formatDate(event.event_date)}</p>
              {event.end_date && <p className="text-xs text-muted-foreground">{tx("até", "to")} {formatDate(event.end_date)}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
            <MapPin className="h-5 w-5 text-accent-warm shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{tx("Local", "Location")}</p>
              <p className="text-sm font-semibold text-foreground">{event.location}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
            <Globe className="h-5 w-5 text-accent-warm shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{tx("Região", "Region")}</p>
              <p className="text-sm font-semibold" style={{ color: regionInfo.color }}>{tx(regionInfo.pt, regionInfo.en)}</p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          {event.registration_url && !eventPast && (
            <a
              href={event.registration_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
            >
              <ClipboardList className="h-4 w-4" />
              {tx("Inscrever-se", "Register")}
            </a>
          )}
          {event.external_url && (
            <a
              href={event.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card font-medium text-sm hover:bg-muted/50 transition-colors text-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              {tx("Página do evento", "Event page")}
            </a>
          )}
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

        {/* Event Agenda / Schedule */}
        {agendaItems.length > 0 && (
          <div className="rounded-xl border border-border bg-card p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-5 w-5 text-primary" />
              <h2 className="font-display text-lg font-semibold text-foreground">
                {tx("Programa", "Schedule")}
              </h2>
            </div>
            <div className="space-y-0">
              {agendaItems.map((item, i) => (
                <div key={i} className="flex gap-4 py-3 border-b border-border last:border-0">
                  <div className="shrink-0 w-20 text-right">
                    <span className="text-sm font-mono font-semibold text-primary">{item.time}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      {lang === "pt" ? item.title_pt : item.title_en}
                    </p>
                    {item.speaker && (
                      <p className="text-xs text-muted-foreground mt-0.5">{item.speaker}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Speakers */}
        {speakers.length > 0 && (
          <div className="rounded-xl border border-border bg-card p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Mic2 className="h-5 w-5 text-primary" />
              <h2 className="font-display text-lg font-semibold text-foreground">
                {tx("Oradores", "Speakers")}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {speakers.map((speaker, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-3 bg-muted/20">
                  {speaker.photo_url ? (
                    <img src={speaker.photo_url} alt={speaker.name} className="h-12 w-12 rounded-full object-cover shrink-0" />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-foreground">{speaker.name}</p>
                    <p className="text-xs text-muted-foreground">{speaker.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Partners */}
        {partners.length > 0 && (
          <div className="rounded-xl border border-border bg-card p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Handshake className="h-5 w-5 text-primary" />
              <h2 className="font-display text-lg font-semibold text-foreground">
                {tx("Parceiros", "Partners")}
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              {partners.map((partner, i) => {
                const content = (
                  <div className="flex items-center gap-3 rounded-lg border border-border p-3 bg-muted/20 hover:bg-muted/40 transition-colors">
                    {partner.logo_url ? (
                      <img src={partner.logo_url} alt={partner.name} className="h-10 w-10 rounded-lg object-contain shrink-0" />
                    ) : (
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Handshake className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <span className="text-sm font-medium text-foreground">{partner.name}</span>
                  </div>
                );
                return partner.website ? (
                  <a key={i} href={partner.website} target="_blank" rel="noopener noreferrer">{content}</a>
                ) : (
                  <div key={i}>{content}</div>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}