import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { PublicSidebar } from "./PublicSidebar";
import { Outlet } from "react-router-dom";
import { useI18n } from "@/hooks/use-i18n";
import { useTheme } from "@/hooks/use-theme";
import { Globe, Moon, Sun } from "lucide-react";

export function PublicLayout() {
  const { lang, setLang } = useI18n();
  const { theme, toggleTheme } = useTheme();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <PublicSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-12 flex items-center justify-between border-b border-border px-4 shrink-0">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <span className="font-display text-sm font-medium text-foreground">
                Ubuntu
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-8 h-8 rounded-md border border-border hover:bg-muted/50 transition-colors text-foreground"
                title={theme === "light" ? "Modo escuro" : "Modo claro"}
              >
                {theme === "light" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => setLang(lang === "pt" ? "en" : "pt")}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border border-border hover:bg-muted/50 transition-colors text-foreground"
                title={lang === "pt" ? "Switch to English" : "Mudar para Português"}
              >
                <Globe className="w-3.5 h-3.5" />
                {lang === "pt" ? "EN" : "PT"}
              </button>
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
