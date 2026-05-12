import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, Video, ExternalLink, Library, ArrowLeft, Download, Calendar } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const typeConfig = {
  document: { icon: FileText, label: "Documento", color: "text-destructive", bg: "bg-destructive/10" },
  video: { icon: Video, label: "Vídeo", color: "text-primary", bg: "bg-primary/10" },
  link: { icon: ExternalLink, label: "Link", color: "text-accent-foreground", bg: "bg-accent/20" },
};

export default function AcademiaResourceDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: resource, isLoading } = useQuery({
    queryKey: ["resource", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("resources")
        .select("*")
        .eq("id", id!)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center text-muted-foreground">
        A carregar recurso...
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-muted-foreground mb-4">Recurso não encontrado.</p>
        <Link to="/academia/recursos">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" /> Voltar aos recursos
          </Button>
        </Link>
      </div>
    );
  }

  const cfg = typeConfig[resource.type as keyof typeof typeConfig] || typeConfig.link;
  const Icon = cfg.icon;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <PageHead title={resource.title} />
      <PageBreadcrumb
        items={[
          { label: "Academia", href: "/academia" },
          { label: "Recursos", href: "/academia/recursos" },
          { label: resource.title },
        ]}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          to="/academia/recursos"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar aos recursos
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${cfg.bg}`}>
            <Icon className={`h-5 w-5 ${cfg.color}`} />
          </div>
          <Badge variant="secondary" className="capitalize">
            {cfg.label}
          </Badge>
          <Badge variant="outline" className="capitalize">
            {resource.category}
          </Badge>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-4">
          {resource.title}
        </h1>

        <p className="text-muted-foreground leading-relaxed mb-6">
          {resource.description}
        </p>

        <div className="rounded-xl border border-border bg-card p-6 space-y-4 mb-8">
          <h2 className="text-sm font-semibold text-foreground">Detalhes</h2>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Tipo</span>
              <p className="font-medium text-foreground capitalize">{cfg.label}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Categoria</span>
              <p className="font-medium text-foreground capitalize">{resource.category}</p>
            </div>
            {resource.file_size && (
              <div>
                <span className="text-muted-foreground">Tamanho</span>
                <p className="font-medium text-foreground">{resource.file_size}</p>
              </div>
            )}
            <div>
              <span className="text-muted-foreground">Adicionado em</span>
              <p className="font-medium text-foreground flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(resource.created_at).toLocaleDateString("pt-PT")}
              </p>
            </div>
          </div>
        </div>

        {resource.type === "video" && resource.url && (
          <div className="mb-8">
            <div className="aspect-video rounded-xl overflow-hidden border border-border bg-muted">
              {resource.url.includes("youtube.com") || resource.url.includes("youtu.be") ? (
                <iframe
                  src={resource.url
                    .replace("watch?v=", "embed/")
                    .replace("youtu.be/", "youtube.com/embed/")}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={resource.title}
                />
              ) : (
                <video src={resource.url} controls className="w-full h-full" />
              )}
            </div>
          </div>
        )}

        <Button asChild size="lg">
          <a href={resource.url} target="_blank" rel="noopener noreferrer">
            {resource.type === "document" ? (
              <>
                <Download className="h-4 w-4 mr-2" /> Descarregar documento
              </>
            ) : resource.type === "video" ? (
              <>
                <ExternalLink className="h-4 w-4 mr-2" /> Abrir vídeo
              </>
            ) : (
              <>
                <ExternalLink className="h-4 w-4 mr-2" /> Abrir link
              </>
            )}
          </a>
        </Button>
      </motion.div>
    </div>
  );
}
