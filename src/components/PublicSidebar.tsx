import {
  BookOpen,
  GraduationCap,
  Target,
  Compass,
  Heart,
  Award,
  Library,
  Globe,
  BarChart3,
  Users,
  FlaskConical,
  Settings,
  ClipboardCheck,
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

const mainItems = [
  { title: "Revista", url: "/", icon: BookOpen },
  { title: "Avaliação", url: "/avaliacao", icon: ClipboardCheck },
];

const academiaItems = [
  { title: "Sobre a Academia", url: "/academia", icon: GraduationCap },
  { title: "Missão e Visão", url: "/academia/missao", icon: Target },
  { title: "Metodologia Ubuntu", url: "/academia/metodologia", icon: Compass },
  { title: "Valores", url: "/academia/valores", icon: Heart },
  { title: "Impacto", url: "/academia/impacto", icon: BarChart3 },
  { title: "Reconhecimento", url: "/academia/reconhecimento", icon: Award },
  { title: "Global Network", url: "/academia/rede", icon: Globe },
  { title: "Recursos", url: "/academia/recursos", icon: Library },
  { title: "Equipa", url: "/academia/equipa", icon: Users },
  { title: "Conselho Científico", url: "/academia/conselho-cientifico", icon: FlaskConical },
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
        <SidebarGroup>
          <SidebarGroupLabel>Publicações</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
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

        <SidebarGroup>
          <SidebarGroupLabel>Academia de Líderes Ubuntu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {academiaItems.map((item) => (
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
