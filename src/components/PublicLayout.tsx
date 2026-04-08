import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { PublicSidebar } from "./PublicSidebar";
import { GlobalSearch } from "./GlobalSearch";
import { Outlet, useNavigate } from "react-router-dom";
import { useI18n } from "@/hooks/use-i18n";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/hooks/use-auth";
import { Globe, Moon, Sun, Pencil, PencilOff, User, LogOut, LogIn } from "lucide-react";
import { HelpBot } from "./HelpBot";
import { GuidedTour } from "./GuidedTour";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const roleLabelMap: Record<string, { pt: string; en: string }> = {
  admin: { pt: "Administrador", en: "Administrator" },
  gestor: { pt: "Gestor", en: "Manager" },
  formador: { pt: "Formador", en: "Trainer" },
  participante: { pt: "Participante", en: "Participant" },
};

export function PublicLayout() {
  const { lang, setLang, tx } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { session, role, isAdmin, editMode, setEditMode, signOut } = useAuth();
  const navigate = useNavigate();

  const roleLabel = role ? tx(roleLabelMap[role]?.pt ?? role, roleLabelMap[role]?.en ?? role) : "";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <PublicSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-12 flex items-center justify-between border-b border-border px-4 shrink-0 bg-background/80 backdrop-blur-md sticky top-0 z-30 transition-shadow duration-300 hover:shadow-sm">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="hover:bg-muted/60 rounded-md transition-all duration-200 active:scale-95" />
              <span className="font-display text-sm font-medium text-foreground tracking-tight">
                Ubuntu Research
              </span>
              {editMode && (
                <span className="text-[10px] uppercase tracking-wider text-destructive font-bold bg-destructive/10 px-2 py-0.5 rounded-md animate-pulse">
                  {tx("Modo Edição", "Edit Mode")}
                </span>
              )}
            </div>
            <div className="hidden sm:flex flex-1 justify-center max-w-md mx-4">
              <GlobalSearch />
            </div>
            <div className="flex items-center gap-1">
              {/* Admin edit mode toggle */}
              {isAdmin && (
                <button
                  onClick={() => setEditMode(!editMode)}
                  className={`flex items-center justify-center w-8 h-8 rounded-md transition-all duration-200 active:scale-95 ${
                    editMode
                      ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
                      : "hover:bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                  title={editMode ? tx("Desativar edição", "Disable editing") : tx("Ativar edição", "Enable editing")}
                >
                  {editMode ? <PencilOff className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
                </button>
              )}

              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted/60 transition-all duration-200 text-muted-foreground hover:text-foreground active:scale-95"
                title={theme === "light" ? "Modo escuro" : "Modo claro"}
              >
                {theme === "light" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => setLang(lang === "pt" ? "en" : "pt")}
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1.5 rounded-md hover:bg-muted/60 transition-all duration-200 text-muted-foreground hover:text-foreground active:scale-95"
                title={lang === "pt" ? "Switch to English" : "Mudar para Português"}
              >
                <Globe className="w-3.5 h-3.5" />
                {lang === "pt" ? "EN" : "PT"}
              </button>

              {/* User menu */}
              {session ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-all duration-200 active:scale-95">
                      <User className="w-3.5 h-3.5" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 animate-fade-in">
                    <div className="px-2 py-1.5">
                      <p className="text-xs font-medium text-foreground truncate">{session.user.email}</p>
                      <p className="text-[10px] uppercase tracking-wider text-primary font-semibold">{roleLabel}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate("/perfil")} className="text-xs cursor-pointer">
                      <User className="w-3 h-3 mr-2" />
                      {tx("O meu Perfil", "My Profile")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/admin")} className="text-xs cursor-pointer">
                      Backoffice
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={signOut} className="text-xs text-destructive cursor-pointer">
                      <LogOut className="w-3 h-3 mr-2" />
                      {tx("Sair", "Sign out")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md hover:bg-muted/60 transition-all duration-200 text-muted-foreground hover:text-foreground active:scale-95"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  {tx("Entrar", "Sign in")}
                </button>
              )}
            </div>
          </header>
          <main className="flex-1 overflow-auto smooth-scroll">
            <Outlet />
          </main>
          <GuidedTour />
          <HelpBot />
        </div>
      </div>
    </SidebarProvider>
  );
}
