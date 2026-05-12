import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  DndContext, DragEndEvent, PointerSensor, useSensor, useSensors, closestCenter,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, rectSortingStrategy } from "@dnd-kit/sortable";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/hooks/use-i18n";
import { useAuth, type AppRole } from "@/hooks/use-auth";
import { useComponentAccess } from "@/hooks/use-component-access";
import { useDashboardWidgets } from "@/hooks/use-dashboard-widgets";
import { PageHead } from "@/components/PageHead";
import { AccessControl } from "@/components/AccessControl";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserCircle, Pencil, X, Plus, Save } from "lucide-react";

import { WIDGET_REGISTRY, WIDGET_MAP } from "@/components/dashboard/widget-registry";
import { SortableWidget } from "@/components/dashboard/SortableWidget";

const ROLES: AppRole[] = ["admin", "gestor", "formador", "participante"];

export default function DashboardPage() {
  const { tx, lang } = useI18n();
  const { roles, session } = useAuth();
  const qc = useQueryClient();
  const isAdmin = roles.includes("admin");

  const { isVisible, isLoading: permsLoading } = useComponentAccess();
  const { widgets, isLoading: widgetsLoading, reorder } = useDashboardWidgets();
  const [name, setName] = useState<string>("");
  const [order, setOrder] = useState<string[]>([]);

  // ---- Edit mode state ----
  const [editMode, setEditMode] = useState(false);
  const [editRole, setEditRole] = useState<AppRole>("participante");
  const [draftOrder, setDraftOrder] = useState<string[]>([]);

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

  // ---- Load template for edit mode ----
  const { data: templateRows = [], isLoading: templateLoading } = useQuery({
    queryKey: ["dashboard-template", editRole],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("dashboard_templates")
        .select("widget_id, position")
        .eq("role", editRole)
        .order("position");
      if (error) throw error;
      return data as { widget_id: string; position: number }[];
    },
    enabled: editMode,
  });

  useEffect(() => {
    if (editMode) {
      setDraftOrder(templateRows.map((r) => r.widget_id).filter((id) => WIDGET_MAP[id]));
    }
  }, [editMode, templateRows]);

  const saveTemplate = useMutation({
    mutationFn: async () => {
      const { error: delErr } = await supabase
        .from("dashboard_templates")
        .delete()
        .eq("role", editRole);
      if (delErr) throw delErr;
      if (draftOrder.length > 0) {
        const rows = draftOrder.map((widget_id, idx) => ({
          role: editRole,
          widget_id,
          position: idx * 10,
        }));
        const { error: insErr } = await supabase.from("dashboard_templates").insert(rows);
        if (insErr) throw insErr;
      }
    },
    onSuccess: () => {
      toast.success(tx("Template gravado", "Template saved"));
      qc.invalidateQueries({ queryKey: ["dashboard-template"] });
      qc.invalidateQueries({ queryKey: ["dashboard-widgets"] });
      qc.invalidateQueries({ queryKey: ["admin-dashboard-templates"] });
      setEditMode(false);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;

    if (editMode) {
      const oldIndex = draftOrder.indexOf(String(active.id));
      const newIndex = draftOrder.indexOf(String(over.id));
      if (oldIndex < 0 || newIndex < 0) return;
      setDraftOrder(arrayMove(draftOrder, oldIndex, newIndex));
      return;
    }

    const oldIndex = order.indexOf(String(active.id));
    const newIndex = order.indexOf(String(over.id));
    if (oldIndex < 0 || newIndex < 0) return;
    const next = arrayMove(order, oldIndex, newIndex);
    setOrder(next);
    reorder(next);
  };

  const isLoading = permsLoading || widgetsLoading;
  const rolesLabel = useMemo(() => roles.join(" · "), [roles]);

  const displayOrder = editMode ? draftOrder : order;
  const available = WIDGET_REGISTRY.filter((w) => !draftOrder.includes(w.id));

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <PageHead title={tx("Painel", "Dashboard")} />

      <header className="mb-8 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {tx("Olá", "Hello")}{name ? `, ${name.split(" ")[0]}` : ""}
          </h1>
          {rolesLabel && (
            <p className="text-sm text-muted-foreground capitalize mt-1">{rolesLabel}</p>
          )}
        </div>

        {isAdmin && !editMode && (
          <Button variant="outline" size="sm" onClick={() => setEditMode(true)}>
            <Pencil className="h-4 w-4 mr-2" />
            {tx("Editar template", "Edit template")}
          </Button>
        )}

        {isAdmin && editMode && (
          <div className="flex items-center gap-2 flex-wrap">
            <Select value={editRole} onValueChange={(v) => setEditRole(v as AppRole)}>
              <SelectTrigger className="w-44 h-9"><SelectValue /></SelectTrigger>
              <SelectContent>
                {ROLES.map((r) => (
                  <SelectItem key={r} value={r} className="capitalize">{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEditMode(false)}
              disabled={saveTemplate.isPending}
            >
              {tx("Cancelar", "Cancel")}
            </Button>
            <Button size="sm" onClick={() => saveTemplate.mutate()} disabled={saveTemplate.isPending}>
              <Save className="h-4 w-4 mr-2" />
              {saveTemplate.isPending ? tx("A gravar...", "Saving...") : tx("Gravar", "Save")}
            </Button>
          </div>
        )}
      </header>

      {editMode && (
        <div className="mb-6 p-4 rounded-lg border border-dashed border-primary/40 bg-primary/5">
          <p className="text-sm text-foreground">
            {tx(
              `Estás a editar o template do perfil `,
              `You're editing the template for the `,
            )}
            <span className="font-semibold capitalize">{editRole}</span>
            {tx(
              `. Arrasta para reordenar, X para remover, e adiciona novos widgets em baixo.`,
              ` profile. Drag to reorder, X to remove, and add new widgets below.`,
            )}
          </p>
        </div>
      )}

      {(!editMode && isLoading) || (editMode && templateLoading) ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
      ) : displayOrder.length === 0 && !editMode ? (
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
          <SortableContext items={displayOrder} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayOrder.map((id) => {
                const meta = WIDGET_MAP[id];
                if (!meta) return null;
                const Component = meta.Component;
                return (
                  <SortableWidget key={id} id={id}>
                    <div className="relative">
                      {editMode && (
                        <button
                          type="button"
                          onClick={() => setDraftOrder(draftOrder.filter((d) => d !== id))}
                          className="absolute top-2 right-2 z-10 h-7 w-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                          aria-label="Remover"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                      {editMode ? (
                        <Component />
                      ) : (
                        <AccessControl componentKey={id}>
                          <Component />
                        </AccessControl>
                      )}
                    </div>
                  </SortableWidget>
                );
              })}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {editMode && (
        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-foreground mb-3">
            {tx("Widgets disponíveis", "Available widgets")}
          </h2>
          {available.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {tx("Todos os widgets já estão atribuídos.", "All widgets are already assigned.")}
            </p>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {available.map((w) => (
                <li
                  key={w.id}
                  className="flex items-center justify-between border border-border rounded-md p-3 bg-card"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {lang === "pt" ? w.label_pt : w.label_en}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono truncate">{w.id}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDraftOrder([...draftOrder, w.id])}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    {tx("Adicionar", "Add")}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
