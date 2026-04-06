import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Video, ExternalLink, Library, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";

type Resource = {
  id: string;
  title: string;
  description: string;
  type: "document" | "video" | "link";
  url: string;
  thumbnail_url: string | null;
  file_size: string | null;
  category: string;
};

const typeConfig = {
  document: { icon: FileText, label: "Documento", color: "text-destructive", bg: "bg-destructive/10" },
  video: { icon: Video, label: "Vídeo", color: "text-primary", bg: "bg-primary/10" },
  link: { icon: ExternalLink, label: "Link", color: "text-accent-foreground", bg: "bg-accent/20" },
};

export default function AcademiaResources() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const { data: resources = [], isLoading } = useQuery({
    queryKey: ["resources"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("resources")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data as Resource[];
    },
  });

  const categories = [...new Set(resources.map((r) => r.category))];

  const filtered = resources.filter((r) => {
    if (activeCategory && r.category !== activeCategory) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PageHead title="Recursos" />
      <PageBreadcrumb items={[{ label: "Academia", href: "/academia" }, { label: "Recursos" }]} />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Library className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Academia de Líderes Ubuntu
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          Recursos
        </h1>
        <p className="text-muted-foreground mb-8">
          Documentos, vídeos e links úteis sobre a Academia de Líderes Ubuntu.
        </p>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Pesquisar recursos..."
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                !activeCategory
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:bg-muted/50"
              }`}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors capitalize ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:bg-muted/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <p className="text-center py-20 text-muted-foreground">A carregar recursos...</p>
        ) : filtered.length === 0 ? (
          <p className="text-center py-20 text-muted-foreground">Nenhum recurso encontrado.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((resource, i) => {
              const cfg = typeConfig[resource.type];
              const Icon = cfg.icon;
              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                <Link
                  to={`/academia/recursos/${resource.id}`}
                  className="group block rounded-xl border border-border bg-card p-5 hover:shadow-md hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${cfg.bg}`}>
                      <Icon className={`h-4 w-4 ${cfg.color}`} />
                    </div>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${cfg.color}`}>
                      {cfg.label}
                    </span>
                    <span className="ml-auto text-[10px] text-muted-foreground capitalize">
                      {resource.category}
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {resource.description}
                  </p>
                  {resource.file_size && (
                    <span className="inline-block mt-2 text-[10px] text-muted-foreground">{resource.file_size}</span>
                  )}
                </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}
