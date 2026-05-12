import { Navigate, Outlet, useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import { useAuth } from "@/hooks/use-auth";
import { usePermissions } from "@/hooks/use-permissions";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import { supabase } from "@/integrations/supabase/client";

export function ProtectedLayout() {
  const { session, loading, signOut, role } = useAuth();
  const { isAllowed, isLoading: permsLoading } = usePermissions();
  const location = useLocation();
  const { tx } = useI18n();
  const [profile, setProfile] = useState<{ full_name: string; avatar_url: string | null } | null>(null);

  useEffect(() => {
    if (!session?.user) return;
    supabase
      .from("profiles")
      .select("full_name, avatar_url")
      .eq("id", session.user.id)
      .single()
      .then(({ data }) => {
        if (data) setProfile({ full_name: data.full_name ?? "", avatar_url: data.avatar_url ?? null });
      });
  }, [session?.user]);

  const initials = (profile?.full_name || session?.user?.email || "?")
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">{tx("A carregar...", "Loading...")}</p>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  // Root → dashboard
  if (location.pathname === "/") {
    return <Navigate to="/dashboard" replace />;
  }

  // Wait for permissions before guarding (admin bypass handled inside isAllowed)
  if (permsLoading && role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">{tx("A carregar...", "Loading...")}</p>
      </div>
    );
  }

  // Always allow /dashboard so we have a safe fallback
  if (location.pathname !== "/dashboard" && !isAllowed(location.pathname)) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <PortalSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-12 flex items-center justify-between border-b border-border px-2">
            <div className="flex items-center">
              <SidebarTrigger className="ml-2" />
              <span className="ml-3 font-display text-sm font-medium text-foreground">
                {tx("Portal ALU", "ALU Portal")}
              </span>
            </div>
            <div className="flex items-center gap-2 mr-2">
              <Link
                to="/perfil"
                className="flex items-center gap-2 rounded-full pl-2 pr-1 py-1 hover:bg-muted/60 transition-colors"
                title={tx("O meu perfil", "My profile")}
              >
                <span className="text-xs text-muted-foreground hidden sm:inline max-w-[160px] truncate">
                  {profile?.full_name || session.user.email}
                </span>
                <Avatar className="h-7 w-7">
                  {profile?.avatar_url && <AvatarImage src={profile.avatar_url} alt="" />}
                  <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
                </Avatar>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={signOut}
                title={tx("Sair", "Sign out")}
              >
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
