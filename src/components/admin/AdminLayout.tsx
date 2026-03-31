import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "./AdminSidebar";
import { Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { LoginPage } from "@/components/auth/Auth";
import { Button } from "@/components/ui/button";
import { LogOut, Shield } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";

const roleLabelMap: Record<string, { pt: string; en: string }> = {
  admin: { pt: "Administrador", en: "Administrator" },
  gestor: { pt: "Gestor", en: "Manager" },
  formador: { pt: "Formador", en: "Trainer" },
  participante: { pt: "Participante", en: "Participant" },
};

export function AdminLayout() {
  const { session, loading, signOut, role, isAdmin, isGestor } = useAuth();
  const { tx } = useI18n();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">{tx("A carregar...", "Loading...")}</p>
      </div>
    );
  }

  if (!session) {
    return <LoginPage />;
  }

  // Only admin and gestor can access backoffice
  if (!isAdmin && !isGestor) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4 px-4">
        <Shield className="h-10 w-10 text-muted-foreground" />
        <p className="text-sm text-muted-foreground text-center">
          {tx(
            "Não tens permissão para aceder ao backoffice.",
            "You don't have permission to access the backoffice."
          )}
        </p>
        <Button variant="outline" size="sm" onClick={signOut}>
          {tx("Sair", "Sign out")}
        </Button>
      </div>
    );
  }

  const roleLabel = role ? tx(roleLabelMap[role]?.pt ?? role, roleLabelMap[role]?.en ?? role) : "";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AdminSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-12 flex items-center justify-between border-b border-border px-2">
            <div className="flex items-center">
              <SidebarTrigger className="ml-2" />
              <span className="ml-3 font-display text-sm font-medium text-foreground">Backoffice</span>
            </div>
            <div className="flex items-center gap-2 mr-2">
              <span className="text-[10px] uppercase tracking-wider text-primary font-semibold bg-primary/10 px-2 py-0.5 rounded hidden sm:inline">
                {roleLabel}
              </span>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                {session.user.email}
              </span>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={signOut} title={tx("Sair", "Sign out")}>
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
