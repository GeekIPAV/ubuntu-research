import {
  Home,
  BookOpen,
  GraduationCap,
  FlaskConical,
  ScrollText,
  Compass,
  Award,
  BarChart3,
  Newspaper,
  Settings,
  ClipboardCheck,
  Users,
  Globe,
  FolderOpen,
  ShieldCheck,
  Handshake,
  Heart,
  LayoutGrid,
  BookMarked,
  Clock,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const homeItem = [
  { title: "Início", url: "/", icon: Home },
];

const academiaItems = [
  { title: "Sobre", url: "/academia", icon: GraduationCap },
  { title: "Manifesto Ubuntu", url: "/academia/manifesto", icon: ScrollText },
  { title: "Equipa", url: "/academia/equipa", icon: Users },
  { title: "Conselho Científico", url: "/academia/conselho-cientifico", icon: FlaskConical },
];

const conhecimentoItems = [
  { title: "Publicações", url: "/publicacoes", icon: BookOpen },
  { title: "Fundamentos", url: "/academia/fundamentos", icon: Heart },
  { title: "Metodologia", url: "/academia/metodologia", icon: Compass },
  { title: "Educação Não-Formal", url: "/academia/educacao-nao-formal", icon: BookMarked },
  { title: "Formatos", url: "/academia/formatos", icon: LayoutGrid },
  { title: "Recursos", url: "/academia/recursos", icon: FolderOpen },
];

const resultadosItems = [
  { title: "Impacto", url: "/academia/impacto", icon: BarChart3 },
  { title: "Timeline", url: "/academia/timeline", icon: Clock },
  { title: "Reconhecimento", url: "/academia/reconhecimento", icon: Award },
  { title: "Rede Global", url: "/academia/rede", icon: Globe },
  { title: "Cooperação", url: "/academia/cooperacao", icon: Handshake },
];

const ferramentasItems = [
  { title: "Avaliação", url: "/avaliacao", icon: ClipboardCheck },
];

const comunicacaoItems = [
  { title: "Press Media Kit", url: "/academia/press", icon: Newspaper },
  { title: "Propriedade Intelectual", url: "/academia/propriedade-intelectual", icon: ShieldCheck },
];

const sidebarGroups = [
  { label: "", items: homeItem },
  { label: "Academia", items: academiaItems },
  { label: "Conhecimento", items: conhecimentoItems },
  { label: "Resultados", items: resultadosItems },
  { label: "Ferramentas", items: ferramentasItems },
  { label: "Comunicação", items: comunicacaoItems },
];

export function PublicSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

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
                Portal Académico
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
                  <SidebarMenuItem key={item.title}>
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
