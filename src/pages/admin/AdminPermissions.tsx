import { Fragment, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import type { AppRole } from "@/hooks/use-auth";
import type { RoutePermission } from "@/hooks/use-permissions";
import type { ComponentPermission } from "@/hooks/use-component-access";

const ROLES: AppRole[] = ["admin", "gestor", "formador", "participante"];

interface RouteRow {
  route_path: string;
  route_label_pt: string;
  route_label_en: string;
  route_group: string;
  icon: string;
  sort_order: number;
  byRole: Record<AppRole, RoutePermission | undefined>;
}

interface ComponentRow {
  component_key: string;
  component_label_pt: string;
  component_label_en: string;
  component_group: string;
  byRole: Record<AppRole, ComponentPermission | undefined>;
}

export default function AdminPermissions() {
  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-xl font-display font-semibold">Permissões</h1>
        <p className="text-sm text-muted-foreground">Define que perfis acedem a cada página e que componentes vêem.</p>
      </div>
      <Tabs defaultValue="routes">
        <TabsList>
          <TabsTrigger value="routes">Rotas</TabsTrigger>
          <TabsTrigger value="components">Componentes</TabsTrigger>
        </TabsList>
        <TabsContent value="routes" className="mt-4"><RoutesTab /></TabsContent>
        <TabsContent value="components" className="mt-4"><ComponentsTab /></TabsContent>
      </Tabs>
    </div>
  );
}

export function RoutesTab() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    route_path: "", route_label_pt: "", route_label_en: "",
    route_group: "geral", icon: "Circle", sort_order: 50,
  });

  const { data = [], isLoading } = useQuery({
    queryKey: ["admin-route-permissions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("route_permissions").select("*").order("sort_order", { ascending: true });
      if (error) throw error;
      return data as RoutePermission[];
    },
  });

  const rows = useMemo<RouteRow[]>(() => {
    const map = new Map<string, RouteRow>();
    for (const p of data) {
      const r = map.get(p.route_path) ?? {
        route_path: p.route_path, route_label_pt: p.route_label_pt, route_label_en: p.route_label_en,
        route_group: p.route_group, icon: p.icon, sort_order: p.sort_order,
        byRole: { admin: undefined, gestor: undefined, formador: undefined, participante: undefined },
      };
      r.byRole[p.role] = p;
      map.set(p.route_path, r);
    }
    return Array.from(map.values()).sort((a, b) => a.sort_order - b.sort_order);
  }, [data]);

  const toggle = useMutation({
    mutationFn: async (vars: { row: RouteRow; role: AppRole; value: boolean }) => {
      const existing = vars.row.byRole[vars.role];
      if (existing) {
        const { error } = await supabase.from("route_permissions").update({ is_granted: vars.value }).eq("id", existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("route_permissions").insert({
          role: vars.role, route_path: vars.row.route_path,
          route_label_pt: vars.row.route_label_pt, route_label_en: vars.row.route_label_en,
          route_group: vars.row.route_group, icon: vars.row.icon, sort_order: vars.row.sort_order,
          is_granted: vars.value,
        });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-route-permissions"] });
      qc.invalidateQueries({ queryKey: ["route-permissions"] });
      toast.success("Permissão atualizada");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const addRoute = useMutation({
    mutationFn: async () => {
      const inserts = ROLES.map((role) => ({
        role, route_path: form.route_path, route_label_pt: form.route_label_pt, route_label_en: form.route_label_en,
        route_group: form.route_group, icon: form.icon, sort_order: form.sort_order, is_granted: false,
      }));
      const { error } = await supabase.from("route_permissions").insert(inserts);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-route-permissions"] });
      qc.invalidateQueries({ queryKey: ["route-permissions"] });
      toast.success("Rota adicionada");
      setOpen(false);
      setForm({ route_path: "", route_label_pt: "", route_label_en: "", route_group: "geral", icon: "Circle", sort_order: 50 });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const removeRoute = useMutation({
    mutationFn: async (path: string) => {
      const { error } = await supabase.from("route_permissions").delete().eq("route_path", path);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-route-permissions"] });
      qc.invalidateQueries({ queryKey: ["route-permissions"] });
      toast.success("Rota removida");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button size="sm"><Plus className="mr-2 h-4 w-4" />Nova rota</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Adicionar rota</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Caminho (ex: /perfil)</Label><Input value={form.route_path} onChange={(e) => setForm({ ...form, route_path: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Label PT</Label><Input value={form.route_label_pt} onChange={(e) => setForm({ ...form, route_label_pt: e.target.value })} /></div>
                <div><Label>Label EN</Label><Input value={form.route_label_en} onChange={(e) => setForm({ ...form, route_label_en: e.target.value })} /></div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div><Label>Grupo</Label><Input value={form.route_group} onChange={(e) => setForm({ ...form, route_group: e.target.value })} /></div>
                <div><Label>Ícone</Label><Input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} /></div>
                <div><Label>Ordem</Label><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} /></div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => addRoute.mutate()} disabled={!form.route_path || addRoute.isPending}>Criar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="border border-border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Rota</TableHead>
              <TableHead>Grupo</TableHead>
              {ROLES.map((r) => <TableHead key={r} className="text-center capitalize">{r}</TableHead>)}
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && <TableRow><TableCell colSpan={ROLES.length + 3}>A carregar...</TableCell></TableRow>}
            {rows.map((row) => (
              <TableRow key={row.route_path}>
                <TableCell>
                  <div className="font-medium text-sm">{row.route_label_pt || row.route_path}</div>
                  <div className="text-xs text-muted-foreground font-mono">{row.route_path}</div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{row.route_group}</TableCell>
                {ROLES.map((role) => (
                  <TableCell key={role} className="text-center">
                    <Switch checked={!!row.byRole[role]?.is_granted} onCheckedChange={(value) => toggle.mutate({ row, role, value })} />
                  </TableCell>
                ))}
                <TableCell>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeRoute.mutate(row.route_path)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export function ComponentsTab() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    component_key: "", component_label_pt: "", component_label_en: "", component_group: "dashboard",
  });

  const { data = [], isLoading } = useQuery({
    queryKey: ["admin-component-permissions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("component_permissions").select("*").order("component_group").order("component_key");
      if (error) throw error;
      return data as ComponentPermission[];
    },
  });

  const rows = useMemo<ComponentRow[]>(() => {
    const map = new Map<string, ComponentRow>();
    for (const p of data) {
      const r = map.get(p.component_key) ?? {
        component_key: p.component_key, component_label_pt: p.component_label_pt,
        component_label_en: p.component_label_en, component_group: p.component_group,
        byRole: { admin: undefined, gestor: undefined, formador: undefined, participante: undefined },
      };
      r.byRole[p.role] = p;
      map.set(p.component_key, r);
    }
    return Array.from(map.values());
  }, [data]);

  const grouped = useMemo(() => {
    const g: Record<string, ComponentRow[]> = {};
    for (const r of rows) (g[r.component_group] ??= []).push(r);
    return g;
  }, [rows]);

  const toggle = useMutation({
    mutationFn: async (vars: { row: ComponentRow; role: AppRole; value: boolean }) => {
      const existing = vars.row.byRole[vars.role];
      if (existing) {
        const { error } = await supabase.from("component_permissions").update({ is_visible: vars.value }).eq("id", existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("component_permissions").insert({
          role: vars.role, component_key: vars.row.component_key,
          component_label_pt: vars.row.component_label_pt, component_label_en: vars.row.component_label_en,
          component_group: vars.row.component_group, is_visible: vars.value,
        });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-component-permissions"] });
      qc.invalidateQueries({ queryKey: ["component-permissions"] });
      toast.success("Visibilidade atualizada");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const addComponent = useMutation({
    mutationFn: async () => {
      const inserts = ROLES.map((role) => ({
        role, component_key: form.component_key,
        component_label_pt: form.component_label_pt, component_label_en: form.component_label_en,
        component_group: form.component_group, is_visible: false,
      }));
      const { error } = await supabase.from("component_permissions").insert(inserts);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-component-permissions"] });
      qc.invalidateQueries({ queryKey: ["component-permissions"] });
      toast.success("Componente adicionado");
      setOpen(false);
      setForm({ component_key: "", component_label_pt: "", component_label_en: "", component_group: "dashboard" });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const removeComponent = useMutation({
    mutationFn: async (key: string) => {
      const { error } = await supabase.from("component_permissions").delete().eq("component_key", key);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-component-permissions"] });
      qc.invalidateQueries({ queryKey: ["component-permissions"] });
      toast.success("Componente removido");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button size="sm"><Plus className="mr-2 h-4 w-4" />Novo componente</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Adicionar componente</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Chave (ex: dashboard.my_widget)</Label><Input value={form.component_key} onChange={(e) => setForm({ ...form, component_key: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Label PT</Label><Input value={form.component_label_pt} onChange={(e) => setForm({ ...form, component_label_pt: e.target.value })} /></div>
                <div><Label>Label EN</Label><Input value={form.component_label_en} onChange={(e) => setForm({ ...form, component_label_en: e.target.value })} /></div>
              </div>
              <div><Label>Grupo</Label><Input value={form.component_group} onChange={(e) => setForm({ ...form, component_group: e.target.value })} /></div>
            </div>
            <DialogFooter>
              <Button onClick={() => addComponent.mutate()} disabled={!form.component_key || addComponent.isPending}>Criar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="border border-border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Componente</TableHead>
              {ROLES.map((r) => <TableHead key={r} className="text-center capitalize">{r}</TableHead>)}
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && <TableRow><TableCell colSpan={ROLES.length + 2}>A carregar...</TableCell></TableRow>}
            {Object.entries(grouped).map(([group, items]) => (
              <Fragment key={group}>
                <TableRow className="bg-muted/30 hover:bg-muted/30">
                  <TableCell colSpan={ROLES.length + 2} className="text-xs uppercase tracking-wide font-semibold text-muted-foreground py-2">
                    {group}
                  </TableCell>
                </TableRow>
                {items.map((row) => (
                  <TableRow key={row.component_key}>
                    <TableCell>
                      <div className="font-medium text-sm">{row.component_label_pt || row.component_key}</div>
                      <div className="text-xs text-muted-foreground font-mono">{row.component_key}</div>
                    </TableCell>
                    {ROLES.map((role) => (
                      <TableCell key={role} className="text-center">
                        <Switch checked={!!row.byRole[role]?.is_visible} onCheckedChange={(value) => toggle.mutate({ row, role, value })} />
                      </TableCell>
                    ))}
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeComponent.mutate(row.component_key)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </Fragment>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
