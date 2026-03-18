import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "./AdminSidebar";
import { Outlet } from "react-router-dom";
import { useAuth, LoginPage } from "@/components/auth/Auth";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export function AdminLayout() {
  const { session, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">A carregar...</p>
      </div>
    );
  }

  if (!session) {
    return <LoginPage />;
  }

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
              <span className="text-xs text-muted-foreground hidden sm:inline">
                {session.user.email}
              </span>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={signOut} title="Sair">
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
