import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RoutesTab, ComponentsTab } from "./AdminPermissions";
import { DashboardTemplateEditor } from "@/components/admin/DashboardTemplateEditor";

export default function AdminManager() {
  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-xl font-display font-semibold">Central de Comando</h1>
        <p className="text-sm text-muted-foreground">
          Gere acessos a páginas, visibilidade de componentes e templates de dashboard por perfil.
        </p>
      </div>
      <Tabs defaultValue="routes">
        <TabsList>
          <TabsTrigger value="routes">Acessos</TabsTrigger>
          <TabsTrigger value="components">Componentes</TabsTrigger>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
        </TabsList>
        <TabsContent value="routes" className="mt-4"><RoutesTab /></TabsContent>
        <TabsContent value="components" className="mt-4"><ComponentsTab /></TabsContent>
        <TabsContent value="dashboard" className="mt-4"><DashboardTemplateEditor /></TabsContent>
      </Tabs>
    </div>
  );
}
