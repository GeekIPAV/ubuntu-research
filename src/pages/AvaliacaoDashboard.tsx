import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { Users, Star, MapPin, Globe, MessageSquare, TrendingUp, Filter, X } from "lucide-react";
import { PageHead } from "@/components/PageHead";

type Summary = {
  total_responses: number;
  ratings_summary: Record<string, { mean: number; count: number }>;
  ratings_distribution: Record<string, { score: number; count: number }[]>;
  countries: { name: string; count: number }[];
  products: { name: string; count: number }[];
  formats: { name: string; count: number }[];
  timeline: { month: string; count: number }[];
  locations: { name: string; count: number }[];
  word_cloud: { word: string; count: number }[];
  testimonials: { text: string; location: string; product: string }[];
};

const RATING_LABELS: Record<string, string> = {
  global: "Avaliação Global",
  utilidade: "Utilidade da Formação",
  clareza: "Clareza dos Objetivos",
  dinamicas: "Dinâmicas e Reflexões",
  filmes: "Filmes e Reflexões",
  videos: "Vídeos e Apresentações",
};

const PIE_COLORS = [
  "hsl(220, 70%, 45%)",
  "hsl(150, 40%, 55%)",
  "hsl(15, 60%, 50%)",
  "hsl(280, 50%, 55%)",
  "hsl(45, 80%, 50%)",
  "hsl(190, 60%, 45%)",
];

function StatCard({ icon: Icon, label, value, sub }: { icon: any; label: string; value: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-1"
    >
      <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium uppercase tracking-wider">
        <Icon className="h-4 w-4" />
        {label}
      </div>
      <span className="font-display text-2xl font-semibold text-foreground">{value}</span>
      {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
    </motion.div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-lg font-semibold text-foreground mt-10 mb-4 flex items-center gap-2">
      {children}
    </h2>
  );
}

export default function AvaliacaoDashboard() {
  const [data, setData] = useState<Summary | null>(null);
  const [selectedRating, setSelectedRating] = useState("global");
  const [filterCountry, setFilterCountry] = useState("");
  const [filterProduct, setFilterProduct] = useState("");

  useEffect(() => {
    fetch("/data/avaliacoes-summary.json")
      .then((r) => r.json())
      .then(setData);
  }, []);

  const hasFilters = filterCountry || filterProduct;

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground text-sm animate-pulse">A carregar dados...</p>
      </div>
    );
  }

  const radarData = Object.entries(data.ratings_summary).map(([k, v]) => ({
    dimension: RATING_LABELS[k] || k,
    score: v.mean,
  }));

  const timelineData = data.timeline.map((t) => ({
    ...t,
    label: t.month.slice(2).replace("-", "/"),
  }));

  const maxWordCount = data.word_cloud[0]?.count || 1;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <PageHead title="Avaliação" description="Dashboard de satisfação dos participantes" />
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Dashboard de Avaliação
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mt-1">
          Satisfação dos Participantes
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Análise de {data.total_responses.toLocaleString("pt-PT")} respostas de avaliação
        </p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6 p-3 rounded-lg border border-border bg-card">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <select
          value={filterCountry}
          onChange={(e) => setFilterCountry(e.target.value)}
          className="text-xs px-3 py-1.5 rounded-md border border-border bg-background text-foreground"
        >
          <option value="">Todos os países</option>
          {data.countries.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
        <select
          value={filterProduct}
          onChange={(e) => setFilterProduct(e.target.value)}
          className="text-xs px-3 py-1.5 rounded-md border border-border bg-background text-foreground"
        >
          <option value="">Todos os programas</option>
          {data.products.map((p) => (
            <option key={p.name} value={p.name}>{p.name}</option>
          ))}
        </select>
        {hasFilters && (
          <button
            onClick={() => { setFilterCountry(""); setFilterProduct(""); }}
            className="flex items-center gap-1 text-xs text-primary hover:underline"
          >
            <X className="h-3 w-3" /> Limpar
          </button>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Users}
          label="Respostas"
          value={data.total_responses.toLocaleString("pt-PT")}
          sub={`${data.countries.length} países`}
        />
        <StatCard
          icon={Star}
          label="Avaliação Média"
          value={`${data.ratings_summary.global?.mean ?? 0}/10`}
          sub={`${data.ratings_summary.global?.count.toLocaleString("pt-PT")} avaliações`}
        />
        <StatCard
          icon={TrendingUp}
          label="Utilidade"
          value={`${data.ratings_summary.utilidade?.mean ?? 0}/10`}
        />
        <StatCard
          icon={MapPin}
          label="Localizações"
          value={String(data.locations.length)}
          sub="locais diferentes"
        />
      </div>

      {/* Ratings Radar */}
      <SectionTitle>
        <Star className="h-4 w-4 text-primary" /> Dimensões de Satisfação
      </SectionTitle>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis
                dataKey="dimension"
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              />
              <PolarRadiusAxis
                domain={[0, 10]}
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <Radar
                dataKey="score"
                stroke="hsl(220, 70%, 45%)"
                fill="hsl(220, 70%, 45%)"
                fillOpacity={0.2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Rating Distribution */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.keys(data.ratings_distribution).map((k) => (
              <button
                key={k}
                onClick={() => setSelectedRating(k)}
                className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                  selectedRating === k
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:bg-muted"
                }`}
              >
                {RATING_LABELS[k] || k}
              </button>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.ratings_distribution[selectedRating]}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="score" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="count" fill="hsl(220, 70%, 45%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Timeline */}
      <SectionTitle>
        <TrendingUp className="h-4 w-4 text-primary" /> Evolução Temporal
      </SectionTitle>
      <div className="rounded-xl border border-border bg-card p-5">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              interval={2}
            />
            <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="count"
              stroke="hsl(150, 40%, 55%)"
              fill="hsl(150, 40%, 55%)"
              fillOpacity={0.15}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Products + Formats */}
      <SectionTitle>
        <Globe className="h-4 w-4 text-primary" /> Programas e Formatos
      </SectionTitle>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-medium text-foreground mb-3">Por Produto</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.products.slice(0, 8)} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis
                dataKey="name"
                type="category"
                width={160}
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="count" fill="hsl(220, 70%, 45%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-medium text-foreground mb-3">Por Formato</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.formats}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, percent }) => `${name.split(" ")[0]} ${(percent * 100).toFixed(0)}%`}
              >
                {data.formats.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Word Cloud (simple) + Top Locations */}
      <SectionTitle>
        <MessageSquare className="h-4 w-4 text-primary" /> Numa Palavra
      </SectionTitle>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex flex-wrap gap-2 items-center justify-center min-h-[200px]">
            {data.word_cloud.map((w, i) => {
              const ratio = w.count / maxWordCount;
              const size = 12 + ratio * 26;
              const opacity = 0.4 + ratio * 0.6;
              return (
                <span
                  key={i}
                  className="font-display text-primary transition-transform hover:scale-110 cursor-default"
                  style={{ fontSize: `${size}px`, opacity }}
                  title={`${w.word}: ${w.count}×`}
                >
                  {w.word}
                </span>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-medium text-foreground mb-3">Top Localizações</h3>
          <div className="space-y-2">
            {data.locations.slice(0, 12).map((loc, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-28 truncate">{loc.name}</span>
                <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(loc.count / data.locations[0].count) * 100}%` }}
                    transition={{ duration: 0.8, delay: i * 0.05 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
                <span className="text-xs font-mono text-muted-foreground w-12 text-right">
                  {loc.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      {data.testimonials.length > 0 && (
        <>
          <SectionTitle>
            <MessageSquare className="h-4 w-4 text-primary" /> Principais Aprendizagens
          </SectionTitle>
          <div className="grid sm:grid-cols-2 gap-4">
            {data.testimonials.map((t, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card p-5 text-sm text-foreground italic"
              >
                <p className="leading-relaxed">"{t.text}"</p>
                <footer className="mt-3 text-xs text-muted-foreground not-italic">
                  {t.location && <span>{t.location}</span>}
                  {t.product && <span> · {t.product}</span>}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </>
      )}

      {/* Countries */}
      <SectionTitle>
        <Globe className="h-4 w-4 text-primary" /> Países
      </SectionTitle>
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex flex-wrap gap-3">
          {data.countries.map((c, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-xs"
            >
              <span className="font-medium text-foreground">{c.name}</span>
              <span className="text-muted-foreground">{c.count.toLocaleString("pt-PT")}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
