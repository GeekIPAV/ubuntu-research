import {
  Home, BookOpen, GraduationCap, FlaskConical, ScrollText, Compass, Award,
  BarChart3, Newspaper, Settings, ClipboardCheck, Users, Globe, FolderOpen,
  ShieldCheck, Handshake, Heart, LayoutGrid, BookMarked, Clock, Languages,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import { useI18n } from "@/hooks/use-i18n";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";

export function PublicSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { lang, setLang, tx } = useI18n();
  const isActive = (path: string) => location.pathname === path;

  const homeItem = [
    { title: tx("Início", "Home"), url: "/", icon: Home },
  ];

  const academiaItems = [
    { title: tx("Sobre", "About"), url: "/academia", icon: GraduationCap },
    { title: tx("Manifesto Ubuntu", "Ubuntu Manifesto"), url: "/academia/manifesto", icon: ScrollText },
    { title: tx("Equipa", "Team"), url: "/academia/equipa", icon: Users },
    { title: tx("Conselho Científico", "Scientific Council"), url: "/academia/conselho-cientifico", icon: FlaskConical },
  ];

  const conhecimentoItems = [
    { title: tx("Publicações", "Publications"), url: "/publicacoes", icon: BookOpen },
    { title: tx("Fundamentos", "Foundations"), url: "/academia/fundamentos", icon: Heart },
    { title: tx("Metodologia", "Methodology"), url: "/academia/metodologia", icon: Compass },
    { title: tx("Educação Não-Formal", "Non-Formal Education"), url: "/academia/educacao-nao-formal", icon: BookMarked },
    { title: tx("Formatos", "Formats"), url: "/academia/formatos", icon: LayoutGrid },
    { title: tx("Recursos", "Resources"), url: "/academia/recursos", icon: FolderOpen },
  ];

  const resultadosItems = [
    { title: tx("Impacto", "Impact"), url: "/academia/impacto", icon: BarChart3 },
    { title: "Timeline", url: "/academia/timeline", icon: Clock },
    { title: tx("Reconhecimento", "Recognition"), url: "/academia/reconhecimento", icon: Award },
    { title: tx("Rede Global", "Global Network"), url: "/academia/rede", icon: Globe },
    { title: tx("Cooperação", "Cooperation"), url: "/academia/cooperacao", icon: Handshake },
    { title: tx("África", "Africa"), url: "/rede/africa", icon: Globe },
    { title: tx("América Latina", "Latin America"), url: "/rede/latam", icon: Globe },
    { title: tx("Europa", "Europe"), url: "/rede/europa", icon: Globe },
    { title: tx("Ásia-Pacífico", "Asia-Pacific"), url: "/rede/asia", icon: Globe },
    { title: tx("América do Norte", "North America"), url: "/rede/america-do-norte", icon: Globe },
  ];

  const ferramentasItems = [
    { title: tx("Avaliação", "Assessment"), url: "/avaliacao", icon: ClipboardCheck },
  ];

  const comunicacaoItems = [
    { title: "Press Media Kit", url: "/academia/press", icon: Newspaper },
    { title: tx("Propriedade Intelectual", "Intellectual Property"), url: "/academia/propriedade-intelectual", icon: ShieldCheck },
  ];

  const sidebarGroups = [
    { label: "", items: homeItem },
    { label: tx("Academia", "Academy"), items: academiaItems },
    { label: tx("Conhecimento", "Knowledge"), items: conhecimentoItems },
    { label: tx("Resultados", "Results"), items: resultadosItems },
    { label: tx("Ferramentas", "Tools"), items: ferramentasItems },
    { label: tx("Comunicação", "Communication"), items: comunicacaoItems },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border pb-4 pt-1">
        <div className="flex items-center gap-2.5 px-1">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-foreground text-background font-display font-semibold text-sm tracking-tight">
            U
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="font-display text-[13px] font-semibold text-sidebar-foreground tracking-tight">
                Ubuntu Research
              </span>
              <span className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground font-medium">
                {tx("Portal Académico", "Academic Portal")}
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="pt-1">
        {sidebarGroups.map((group) => (
          <SidebarGroup key={group.label} className="py-1">
            {group.label && (
              <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.1em] font-bold text-muted-foreground/70 px-3 mb-0.5">
                {group.label}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)}>
                      <NavLink
                        to={item.url}
                        end
                        className="hover:bg-sidebar-accent/60 transition-colors text-[13px]"
                        activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      >
                        <item.icon className="h-4 w-4 opacity-60" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border pt-3">
        <SidebarMenu>
          {/* Language toggle */}
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setLang(lang === "pt" ? "en" : "pt")}
              className="hover:bg-sidebar-accent/60 transition-colors text-[13px] cursor-pointer"
            >
              <Languages className="h-4 w-4 opacity-60" />
              {!collapsed && (
                <span>{lang === "pt" ? "English" : "Português"}</span>
              )}
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={location.pathname.startsWith("/admin")}>
              <NavLink
                to="/admin"
                className="hover:bg-sidebar-accent/60 transition-colors text-[13px]"
                activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
              >
                <Settings className="h-4 w-4 opacity-60" />
                {!collapsed && <span>Backoffice</span>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
