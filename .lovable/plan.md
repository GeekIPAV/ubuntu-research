## Objetivo

Suportar múltiplos roles por utilizador com permissões cumulativas, introduzir templates de dashboard editáveis por role, e adicionar Drag & Drop persistente para reordenar widgets. Consolidar a gestão num único painel `/admin/manager`.

## 1. Base de dados

### Multi-role
A tabela `user_roles` já permite vários roles por user (sem UNIQUE em `user_id`). Mantém-se. As funções `has_role` e RLS continuam válidas.

### Novas tabelas

`public.dashboard_templates` — template inicial de widgets por role:
- `id` uuid PK
- `role` app_role
- `widget_id` text (ex: `dashboard.admin_global_stats`)
- `position` int
- `created_at`, `updated_at`
- UNIQUE(`role`, `widget_id`)
- RLS: leitura por `authenticated`; CRUD apenas `admin`.

`public.user_widget_positions` — override pessoal de ordem:
- `id` uuid PK
- `user_id` uuid (não FK para auth.users)
- `widget_id` text
- `position` int
- UNIQUE(`user_id`, `widget_id`)
- RLS: cada user gere os seus (auth.uid() = user_id).

Seed `dashboard_templates` a partir dos widgets atuais (mesmos `component_key`s já em `component_permissions` para o grupo `dashboard`).

## 2. Hook multi-role

Atualizar `src/hooks/use-auth.tsx`:
- Manter `role` (primário, primeiro encontrado) por compatibilidade.
- Adicionar `roles: AppRole[]`.
- `hasRole(r)` passa a verificar se `roles.includes(r)`.

Atualizar `src/hooks/use-permissions.tsx` e `src/hooks/use-component-access.tsx`:
- Usar `.in("role", roles)` em vez de `.eq("role", role)`.
- União com dedup por `route_path` / `component_key`: se qualquer role tem `is_granted/is_visible = true`, está permitido.

PortalSidebar e RouteGuard continuam a funcionar sem alteração — a união é resolvida no hook.

## 3. Dashboard com Drag & Drop

Instalar `@dnd-kit/core` + `@dnd-kit/sortable` + `@dnd-kit/utilities`.

Novo hook `src/hooks/use-dashboard-widgets.tsx`:
- Carrega `dashboard_templates` para os roles do user.
- Carrega `user_widget_positions` do user.
- Faz merge: lista única de `widget_id`s; `position` do override > position do template (média/mínima entre roles).
- Devolve `widgets: { widget_id, position }[]` ordenado, `reorder(newOrder)` que faz upsert em `user_widget_positions`.

`src/components/dashboard/SortableWidget.tsx` — wrapper isolado com handle (`useSortable`), separado da lógica do widget.

Registry estático `src/components/dashboard/widget-registry.ts`:
```ts
export const WIDGET_REGISTRY: Record<string, () => JSX.Element> = {
  "dashboard.admin_global_stats": AdminGlobalStatsWidget,
  ...
};
```

`DashboardPage.tsx` refactor:
- Lê widgets via `useDashboardWidgets`.
- Renderiza `<DndContext><SortableContext>` com `<SortableWidget>` por widget.
- `onDragEnd` reordena array localmente (optimistic) e chama `reorder()`.
- Mantém `<AccessControl>` por widget (componentKey continua a esconder se admin desligar visibilidade global).
- Skeleton enquanto carrega; fallback de boas-vindas se 0 widgets.

## 4. `/admin/manager` (Central de Comando)

Nova página `src/pages/admin/AdminManager.tsx` com `Tabs`:
- **Acessos** — reaproveita o `RoutesTab` atual (matriz de roles × rotas).
- **Componentes** — reaproveita o `ComponentsTab` atual.
- **Templates de Dashboard** — novo:
  - Selector de role (Select).
  - Lista de widgets disponíveis (do registry).
  - Os atribuídos surgem numa lista ordenável com `@dnd-kit`; `onDragEnd` faz update em `dashboard_templates.position`.
  - Botão para adicionar/remover widget do template do role.

Manter rota `/admin/permissions` como alias que redireciona para `/admin/manager`.

Adicionar entrada na `AdminSidebar` para "Central de Comando".

## 5. Segurança e ficheiros

- RLS já cobre os novos casos. Templates globais só admin altera; overrides pessoais só o próprio user altera.
- Não usar base64 — qualquer upload futuro vai para Storage (`library-covers`, `course-resources`).

## 6. Ficheiros

**Criar**:
- `supabase/migrations/<ts>_dashboard_templates.sql`
- `src/hooks/use-dashboard-widgets.tsx`
- `src/components/dashboard/SortableWidget.tsx`
- `src/components/dashboard/widget-registry.ts`
- `src/pages/admin/AdminManager.tsx`
- `src/components/admin/DashboardTemplateEditor.tsx`

**Editar**:
- `src/hooks/use-auth.tsx` (adicionar `roles[]`)
- `src/hooks/use-permissions.tsx` (union `.in("role", roles)`)
- `src/hooks/use-component-access.tsx` (union `.in("role", roles)`)
- `src/pages/DashboardPage.tsx` (DnD + registry)
- `src/pages/admin/AdminPermissions.tsx` (re-export AdminManager ou redirect)
- `src/components/admin/AdminSidebar.tsx` (link Central de Comando)
- `src/App.tsx` (rota `/admin/manager`)

**Ordem**:
1. Migração (aprovação)
2. Multi-role nos hooks
3. Instalar dnd-kit + registry + hook + Dashboard com DnD
4. AdminManager com 3 tabs
5. Sidebar admin + rotas