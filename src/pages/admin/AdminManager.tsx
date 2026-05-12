import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RoutesTab, ComponentsTab } from "./AdminPermissions";
import { Button } from "@/components/ui/button";
import { LayoutDashboard } from "lucide-react";

export default function AdminManager() {
  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-xl font-display font-semibold">Central de Comando</h1>
        <p className="text-sm text-muted-foreground">
          Gere acessos a páginas e visibilidade de componentes por perfil.
        </p>
      </div>
      <Tabs defaultValue="routes">
        <TabsList>
          <TabsTrigger value="routes">Acessos</TabsTrigger>
          <TabsTrigger value="components">Componentes</TabsTrigger>
        </TabsList>
        <TabsContent value="routes" className="mt-4"><RoutesTab /></TabsContent>
        <TabsContent value="components" className="mt-4"><ComponentsTab /></TabsContent>
      </Tabs>

      <div className="mt-6 p-4 rounded-lg border border-border bg-card flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3">
          <LayoutDashboard className="h-5 w-5 text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm font-medium">Templates do Dashboard</p>
            <p className="text-xs text-muted-foreground">
              Os templates de dashboard por perfil são editados diretamente na página /dashboard, com o botão "Editar template".
            </p>
          </div>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/dashboard">Ir para o Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
