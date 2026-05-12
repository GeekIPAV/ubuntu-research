import { useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  DndContext, DragEndEvent, PointerSensor, useSensor, useSensors, closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext, arrayMove, verticalListSortingStrategy, useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import type { AppRole } from "@/hooks/use-auth";
import { WIDGET_REGISTRY } from "@/components/dashboard/widget-registry";

const ROLES: AppRole[] = ["admin", "gestor", "formador", "participante"];

interface TemplateRow {
  id: string;
  role: AppRole;
  widget_id: string;
  position: number;
}

export function DashboardTemplateEditor() {
  const qc = useQueryClient();
  const [role, setRole] = useState<AppRole>("participante");

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin-dashboard-templates", role],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("dashboard_templates")
        .select("*")
        .eq("role", role)
        .order("position");
      if (error) throw error;
      return data as TemplateRow[];
    },
  });

  const assignedIds = useMemo(() => rows.map(r => r.widget_id), [rows]);
  const available = WIDGET_REGISTRY.filter(w => !assignedIds.includes(w.id));

  const reorder = useMutation({
    mutationFn: async (orderedIds: string[]) => {
      const updates = orderedIds.map((widget_id, idx) => ({
        role,
        widget_id,
        position: idx * 10,
      }));
      const { error } = await supabase
        .from("dashboard_templates")
        .upsert(updates, { onConflict: "role,widget_id" });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-dashboard-templates", role] }),
    onError: (e: Error) => toast.error(e.message),
  });

  const addWidget = useMutation({
    mutationFn: async (widget_id: string) => {
      const nextPos = (rows[rows.length - 1]?.position ?? -10) + 10;
      const { error } = await supabase
        .from("dashboard_templates")
        .insert({ role, widget_id, position: nextPos });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-dashboard-templates", role] });
      toast.success("Widget adicionado");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const removeWidget = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("dashboard_templates").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-dashboard-templates", role] });
      toast.success("Widget removido");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = assignedIds.indexOf(String(active.id));
    const newIndex = assignedIds.indexOf(String(over.id));
    if (oldIndex < 0 || newIndex < 0) return;
    const next = arrayMove(assignedIds, oldIndex, newIndex);
    qc.setQueryData<TemplateRow[]>(["admin-dashboard-templates", role],
      next.map((wid, idx) => {
        const existing = rows.find(r => r.widget_id === wid)!;
        return { ...existing, position: idx * 10 };
      }),
    );
    reorder.mutate(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">Perfil:</span>
        <Select value={role} onValueChange={(v) => setRole(v as AppRole)}>
          <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            {ROLES.map(r => <SelectItem key={r} value={r} className="capitalize">{r}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Assigned, sortable */}
        <div>
          <h3 className="text-sm font-semibold mb-2">Atribuídos (arrastar para reordenar)</h3>
          {isLoading ? (
            <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-12" />)}</div>
          ) : rows.length === 0 ? (
            <p className="text-sm text-muted-foreground border border-dashed border-border rounded-md p-4">
              Sem widgets atribuídos a este perfil.
            </p>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={assignedIds} strategy={verticalListSortingStrategy}>
                <ul className="space-y-2">
                  {rows.map(r => (
                    <SortableTemplateRow
                      key={r.widget_id}
                      id={r.widget_id}
                      label={WIDGET_REGISTRY.find(w => w.id === r.widget_id)?.label_pt ?? r.widget_id}
                      onRemove={() => removeWidget.mutate(r.id)}
                    />
                  ))}
                </ul>
              </SortableContext>
            </DndContext>
          )}
        </div>

        {/* Available */}
        <div>
          <h3 className="text-sm font-semibold mb-2">Disponíveis</h3>
          {available.length === 0 ? (
            <p className="text-sm text-muted-foreground">Todos os widgets já estão atribuídos.</p>
          ) : (
            <ul className="space-y-2">
              {available.map(w => (
                <li key={w.id} className="flex items-center justify-between border border-border rounded-md p-2">
                  <div>
                    <p className="text-sm font-medium">{w.label_pt}</p>
                    <p className="text-xs text-muted-foreground font-mono">{w.id}</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => addWidget.mutate(w.id)}>
                    <Plus className="h-4 w-4 mr-1" />Adicionar
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function SortableTemplateRow({ id, label, onRemove }: { id: string; label: string; onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };
  return (
    <li ref={setNodeRef} style={style} className="flex items-center gap-2 border border-border rounded-md p-2 bg-card">
      <button
        type="button"
        className="text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
        aria-label="Reordenar"
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{label}</p>
        <p className="text-xs text-muted-foreground font-mono truncate">{id}</p>
      </div>
      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onRemove}>
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </li>
  );
}
