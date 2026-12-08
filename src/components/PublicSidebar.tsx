import { useState } from "react";
import {
  Home, BookOpen, GraduationCap, FlaskConical, ScrollText, Compass, Award,
  BarChart3, Newspaper, Settings, ClipboardCheck, Users, Globe, FolderOpen,
  ShieldCheck, Handshake, Heart, LayoutGrid, BookMarked, Clock, Languages,
  ChevronDown, Calendar, MapPin, LayoutDashboard, Library, Waypoints,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import { useI18n } from "@/hooks/use-i18n";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

interface SidebarItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SidebarSection {
  label: string;
  items: SidebarItem[];
  defaultOpen?: boolean;
  collapsible?: boolean;
}

function CollapsibleGroup({
  label,
  items,
  collapsed,
  isActive,
  defaultOpen,
}: {
  label: string;
  items: SidebarItem[];
  collapsed: boolean;
  isActive: (path: string) => boolean;
  defaultOpen: boolean;
}) {
  const hasActiveItem = items.some((item) => isActive(item.url));
  const [open, setOpen] = useState(defaultOpen || hasActiveItem);

  if (collapsed) {
    return (
      <SidebarGroup className="py-1">
        <SidebarGroupContent>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton asChild isActive={isActive(item.url)}>
                  <NavLink to={item.url} end className="hover:bg-sidebar-accent/60 transition-all duration-200 text-[13px]" activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                    <item.icon className="h-4 w-4 opacity-60" />
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarGroup className="py-1">
        <CollapsibleTrigger className="w-full">
          <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.1em] font-bold text-muted-foreground/70 px-3 mb-0.5 cursor-pointer hover:text-muted-foreground transition-colors duration-200 flex items-center justify-between">
            <span>{label}</span>
            <ChevronDown className={cn(
              "h-3 w-3 transition-transform duration-300 ease-out-expo",
              open && "rotate-180"
            )} />
          </SidebarGroupLabel>
        </CollapsibleTrigger>
        <CollapsibleContent className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-sidebar-accent/60 transition-all duration-200 text-[13px] group/item"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="h-4 w-4 opacity-50 group-hover/item:opacity-80 transition-opacity duration-200" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  );
}

export function PublicSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { lang, setLang, tx } = useI18n();
  const isActive = (path: string) => location.pathname === path;

  const sidebarSections: SidebarSection[] = [
    {
      label: tx("Academia", "Academy"),
      collapsible: true,
      defaultOpen: true,
      items: [
        { title: tx("Sobre", "About"), url: "/academia", icon: GraduationCap },
        { title: tx("Manifesto Ubuntu", "Ubuntu Manifesto"), url: "/academia/manifesto", icon: ScrollText },
        { title: tx("Equipa", "Team"), url: "/academia/equipa", icon: Users },
        { title: tx("Conselho Científico", "Scientific Council"), url: "/academia/conselho-cientifico", icon: FlaskConical },
      ],
    },
    {
      label: tx("Conhecimento", "Knowledge"),
      collapsible: true,
      items: [
        { title: tx("Publicações", "Publications"), url: "/publicacoes", icon: BookOpen },
        { title: tx("Fundamentos", "Foundations"), url: "/academia/fundamentos", icon: Heart },
        { title: tx("Metodologia", "Methodology"), url: "/academia/metodologia", icon: Compass },
        { title: tx("Educação Não-Formal", "Non-Formal Education"), url: "/academia/educacao-nao-formal", icon: BookMarked },
        { title: tx("Formatos", "Formats"), url: "/academia/formatos", icon: LayoutGrid },
        { title: tx("Recursos", "Resources"), url: "/academia/recursos", icon: FolderOpen },
        { title: tx("Biblioteca", "Library"), url: "/biblioteca", icon: Library },
      ],
    },
    {
      label: tx("Resultados", "Results"),
      collapsible: true,
      items: [
        { title: tx("Impacto", "Impact"), url: "/academia/impacto", icon: BarChart3 },
        { title: tx("Teoria da Mudança", "Theory of Change"), url: "/teoria-da-mudanca", icon: Waypoints },
        { title: "Timeline", url: "/academia/timeline", icon: Clock },
        { title: tx("Reconhecimento", "Recognition"), url: "/academia/reconhecimento", icon: Award },
        { title: tx("Rede Global", "Global Network"), url: "/academia/rede", icon: Globe },
        { title: tx("Cooperação", "Cooperation"), url: "/academia/cooperacao", icon: Handshake },
        { title: tx("Parceiros", "Partners"), url: "/parceiros", icon: Users },
      ],
    },
    {
      label: tx("Regiões", "Regions"),
      collapsible: true,
      items: [
        { title: tx("África", "Africa"), url: "/rede/africa", icon: MapPin },
        { title: tx("América Latina", "Latin America"), url: "/rede/latam", icon: MapPin },
        { title: tx("Europa", "Europe"), url: "/rede/europa", icon: MapPin },
        { title: tx("Ásia-Pacífico", "Asia-Pacific"), url: "/rede/asia", icon: MapPin },
        { title: tx("América do Norte", "North America"), url: "/rede/america-do-norte", icon: MapPin },
      ],
    },
    {
      label: tx("Ferramentas", "Tools"),
      collapsible: true,
      items: [
        { title: tx("E-Learning", "E-Learning"), url: "/elearning", icon: BookOpen },
        { title: tx("Agenda", "Agenda"), url: "/agenda", icon: Calendar },
        { title: tx("Avaliação", "Assessment"), url: "/avaliacao", icon: ClipboardCheck },
        { title: tx("Meu Painel", "My Dashboard"), url: "/dashboard", icon: LayoutDashboard },
      ],
    },
    {
      label: tx("Comunicação", "Communication"),
      collapsible: true,
      items: [
        { title: "Press Media Kit", url: "/academia/press", icon: Newspaper },
        { title: tx("Propriedade Intelectual", "Intellectual Property"), url: "/academia/propriedade-intelectual", icon: ShieldCheck },
      ],
    },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border pb-4 pt-1">
        <div className="flex items-center gap-2.5 px-1">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-foreground text-background font-display font-semibold text-sm tracking-tight transition-transform duration-200 hover:scale-105">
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

      <SidebarContent className="pt-1 smooth-scroll">
        {/* Home — always visible, no group */}
        <SidebarGroup className="py-1">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive("/")}>
                  <NavLink to="/" end className="hover:bg-sidebar-accent/60 transition-all duration-200 text-[13px] group/home" activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                    <Home className="h-4 w-4 opacity-50 group-hover/home:opacity-80 transition-opacity duration-200" />
                    {!collapsed && <span>{tx("Início", "Home")}</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {sidebarSections.map((section) =>
          section.collapsible ? (
            <CollapsibleGroup
              key={section.label}
              label={section.label}
              items={section.items}
              collapsed={collapsed}
              isActive={isActive}
              defaultOpen={section.defaultOpen ?? false}
            />
          ) : null
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border pt-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setLang(lang === "pt" ? "en" : "pt")}
              className="hover:bg-sidebar-accent/60 transition-all duration-200 text-[13px] cursor-pointer group/lang"
            >
              <Languages className="h-4 w-4 opacity-50 group-hover/lang:opacity-80 transition-opacity duration-200" />
              {!collapsed && (
                <span>{lang === "pt" ? "English" : "Português"}</span>
              )}
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={location.pathname.startsWith("/admin")}>
              <NavLink to="/admin" className="hover:bg-sidebar-accent/60 transition-all duration-200 text-[13px] group/admin" activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                <Settings className="h-4 w-4 opacity-50 group-hover/admin:opacity-80 transition-opacity duration-200" />
                {!collapsed && <span>Backoffice</span>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
