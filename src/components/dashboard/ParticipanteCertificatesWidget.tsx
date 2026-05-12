import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { WidgetCard } from "./WidgetCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/hooks/use-i18n";
import { Award } from "lucide-react";

export function ParticipanteCertificatesWidget() {
  const { tx } = useI18n();
  const { data, isLoading } = useQuery({
    queryKey: ["participante-certificates"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      const { data } = await supabase.from("certificates").select("*").eq("user_id", user.id);
      return data ?? [];
    },
  });

  return (
    <WidgetCard title={tx("Meus Certificados", "My Certificates")} icon={<Award className="h-4 w-4" />}>
      {isLoading ? <Skeleton className="h-16" /> : !data?.length ? (
        <p className="text-sm text-muted-foreground">{tx("Ainda não tem certificados.", "No certificates yet.")}</p>
      ) : (
        <ul className="space-y-2">
          {data.map(cert => (
            <li key={cert.id} className="flex items-center gap-2 text-sm">
              <Award className="h-4 w-4 text-amber-600" />
              <span className="flex-1 text-foreground truncate">{cert.course_id}</span>
              {cert.pdf_url && <a href={cert.pdf_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary underline">{tx("PDF", "PDF")}</a>}
            </li>
          ))}
        </ul>
      )}
    </WidgetCard>
  );
}
