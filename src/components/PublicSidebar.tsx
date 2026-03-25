import {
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

const academiaItems = [
  { title: "Sobre", url: "/academia", icon: GraduationCap },
  { title: "Manifesto Ubuntu", url: "/academia/manifesto", icon: ScrollText },
  { title: "Equipa", url: "/academia/equipa", icon: Users },
  { title: "Conselho Científico", url: "/academia/conselho-cientifico", icon: FlaskConical },
];

const conhecimentoItems = [
  { title: "Publicações", url: "/", icon: BookOpen },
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
      <SidebarHeader className="border-b border-sidebar-border pb-3">
        <div className="flex items-center gap-2 px-1">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground font-display font-semibold text-sm">
            U
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm font-semibold text-sidebar-foreground">
                Ubuntu
              </span>
              <span className="text-[10px] text-muted-foreground">
                Revista & Academia
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {sidebarGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)}>
                      <NavLink
                        to={item.url}
                        end
                        className="hover:bg-sidebar-accent/50"
                        activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      >
                        <item.icon className="h-4 w-4" />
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

      <SidebarFooter className="border-t border-sidebar-border pt-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={location.pathname.startsWith("/admin")}>
              <NavLink
                to="/admin"
                className="hover:bg-sidebar-accent/50"
                activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
              >
                <Settings className="h-4 w-4" />
                {!collapsed && <span>Backoffice</span>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
