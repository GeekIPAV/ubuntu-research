import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { usePermissions, RoutePermission } from "@/hooks/use-permissions";
import { useI18n } from "@/hooks/use-i18n";
import * as Icons from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const groupLabels: Record<string, { pt: string; en: string }> = {
  portal: { pt: "Portal", en: "Portal" },
  conhecimento: { pt: "Conhecimento", en: "Knowledge" },
  admin: { pt: "Administração", en: "Administration" },
  geral: { pt: "Geral", en: "General" },
};

function getIcon(name: string) {
  const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  return Icon ?? Icons.Circle;
}

export function PortalSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { navItems, isLoading } = usePermissions();
  const { lang, tx } = useI18n();

  // Profile is surfaced as an avatar button in the top header, not in the sidebar.
  const filteredItems = navItems.filter((item) => item.route_path !== "/perfil");

  const groups = filteredItems.reduce<Record<string, RoutePermission[]>>((acc, item) => {
    (acc[item.route_group] ||= []).push(item);
    return acc;
  }, {});

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        {isLoading && (
          <div className="p-3 space-y-2">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
          </div>
        )}
        {!isLoading &&
          Object.entries(groups).map(([groupKey, items]) => (
            <SidebarGroup key={groupKey}>
              <SidebarGroupLabel>
                {!collapsed && (groupLabels[groupKey]
                  ? tx(groupLabels[groupKey].pt, groupLabels[groupKey].en)
                  : groupKey)}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => {
                    const Icon = getIcon(item.icon);
                    const label = lang === "pt" ? item.route_label_pt : item.route_label_en;
                    return (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton asChild>
                          <NavLink
                            to={item.route_path}
                            end
                            className="hover:bg-muted/50"
                            activeClassName="bg-muted text-primary font-medium"
                          >
                            <Icon className="mr-2 h-4 w-4" />
                            {!collapsed && <span>{label}</span>}
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
      </SidebarContent>
    </Sidebar>
  );
}
