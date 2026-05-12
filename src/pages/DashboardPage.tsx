import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  DndContext, DragEndEvent, PointerSensor, useSensor, useSensors, closestCenter,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, rectSortingStrategy } from "@dnd-kit/sortable";

import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/hooks/use-i18n";
import { useAuth } from "@/hooks/use-auth";
import { useComponentAccess } from "@/hooks/use-component-access";
import { useDashboardWidgets } from "@/hooks/use-dashboard-widgets";
import { PageHead } from "@/components/PageHead";
import { AccessControl } from "@/components/AccessControl";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { UserCircle } from "lucide-react";

import { WIDGET_MAP } from "@/components/dashboard/widget-registry";
import { SortableWidget } from "@/components/dashboard/SortableWidget";

export default function DashboardPage() {
  const { tx } = useI18n();
  const { roles, session } = useAuth();
  const { isVisible, isLoading: permsLoading } = useComponentAccess();
  const { widgets, isLoading: widgetsLoading, reorder } = useDashboardWidgets();
  const [name, setName] = useState<string>("");
  const [order, setOrder] = useState<string[]>([]);

  useEffect(() => {
    if (!session?.user) return;
    supabase.from("profiles").select("full_name").eq("id", session.user.id).single()
      .then(({ data }) => setName(data?.full_name ?? ""));
  }, [session?.user]);

  // sync local order with server widgets, filtered by visibility & registry presence
  useEffect(() => {
    const visibleIds = widgets
      .map((w) => w.widget_id)
      .filter((id) => WIDGET_MAP[id] && isVisible(id));
    setOrder(visibleIds);
  }, [widgets, isVisible]);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = order.indexOf(String(active.id));
    const newIndex = order.indexOf(String(over.id));
    if (oldIndex < 0 || newIndex < 0) return;
    const next = arrayMove(order, oldIndex, newIndex);
    setOrder(next);
    reorder(next);
  };

  const isLoading = permsLoading || widgetsLoading;
  const rolesLabel = useMemo(() => roles.join(" · "), [roles]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <PageHead title={tx("Painel", "Dashboard")} />

      <header className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">
          {tx("Olá", "Hello")}{name ? `, ${name.split(" ")[0]}` : ""}
        </h1>
        {rolesLabel && (
          <p className="text-sm text-muted-foreground capitalize mt-1">{rolesLabel}</p>
        )}
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
      ) : order.length === 0 ? (
        <div className="text-center py-16 border border-border rounded-xl bg-card">
          <UserCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-display text-lg font-semibold text-foreground mb-2">
            {tx("Bem-vindo ao seu portal", "Welcome to your portal")}
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            {tx("Ainda não tem componentes ativos no seu painel.", "You don't have any active widgets yet.")}
          </p>
          <Button asChild variant="outline" size="sm">
            <Link to="/perfil">{tx("Ir para o Perfil", "Go to Profile")}</Link>
          </Button>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={order} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {order.map((id) => {
                const meta = WIDGET_MAP[id];
                if (!meta) return null;
                const Component = meta.Component;
                return (
                  <SortableWidget key={id} id={id}>
                    <AccessControl componentKey={id}>
                      <Component />
                    </AccessControl>
                  </SortableWidget>
                );
              })}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
