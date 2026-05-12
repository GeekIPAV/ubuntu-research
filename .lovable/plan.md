## Objetivo

Tornar o Dashboard adaptativo por role e introduzir controlo de acesso granular a componentes (não apenas rotas), com gestão no backoffice.

## 1. Base de dados — `component_permissions`

Nova tabela para controlar visibilidade de widgets/componentes (separada de `route_permissions` para clareza).

Colunas: `id`, `role` (app_role), `component_key` (text — ex: `dashboard.admin_stats`, `dashboard.my_enrollments`, `library.export_pdf`), `component_label_pt`, `component_label_en`, `component_group` (ex: `dashboard`, `library`, `elearning`), `is_visible` (boolean), `created_at`, `updated_at`. UNIQUE em (`role`, `component_key`).

RLS: leitura para `authenticated`; CRUD apenas para `admin` (via `has_role`).

Seed inicial com widgets do dashboard:
- `dashboard.admin_global_stats` (admin)
- `dashboard.admin_system_alerts` (admin)
- `dashboard.gestor_team_overview` (gestor)
- `dashboard.gestor_pending_reviews` (gestor)
- `dashboard.formador_my_classes` (formador)
- `dashboard.formador_pending_evaluations` (formador)
- `dashboard.participante_enrollment_status` (participante)
- `dashboard.participante_upcoming_events` (todos)
- `dashboard.participante_my_certificates` (participante)

## 2. Hook `useComponentAccess` + componente `<AccessControl>`

`src/hooks/use-component-access.tsx`:
- React Query a buscar `component_permissions` para o role atual (cacheado 5min).
- Expõe `isVisible(component_key): boolean`, `isLoading`.
- Admin tem acesso implícito a tudo.

`src/components/AccessControl.tsx`:
```tsx
<AccessControl componentKey="dashboard.admin_global_stats" fallback={<Skeleton/>}>
  <AdminStatsWidget />
</AccessControl>
```
- Props: `componentKey` ou `roles` (array de AppRole), `fallback`, `children`.
- Durante `isLoading` mostra `<Skeleton>` (não null) para evitar flicker.
- Se não permitido: renderiza `null` ou `fallback`.

## 3. Refactor `/dashboard`

Substituir `ParticipantDashboard` por novo `DashboardPage` composto por widgets independentes. Cada widget:
- É um componente isolado em `src/components/dashboard/`.
- Faz a sua própria query Supabase (filtrada por `auth.uid()` via RLS — segurança server-side).
- Mostra Skeleton enquanto carrega.
- É envolvido em `<AccessControl componentKey="...">`.

Widgets a criar:
- `AdminGlobalStatsWidget` — contagens (utilizadores, cursos, artigos, library).
- `AdminSystemAlertsWidget` — placeholder informativo (sem integração externa nesta fase).
- `GestorTeamOverviewWidget` — total de participantes inscritos (lista resumida).
- `GestorPendingReviewsWidget` — placeholder com count de quizzes recentes.
- `FormadorMyClassesWidget` — cursos onde o formador está marcado (por agora: lista de cursos publicados, placeholder até existir tabela de turmas).
- `FormadorPendingEvaluationsWidget` — placeholder.
- `ParticipanteEnrollmentStatusWidget` — extraído da página atual (cursos + progresso).
- `ParticipanteCertificatesWidget` — extraído da página atual.
- `UpcomingEventsWidget` — próximos eventos (visível a vários roles).

Layout: grid responsivo (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), cabeçalho com saudação e role, fallback se 0 widgets visíveis → mensagem "Bem-vindo" + link para `/perfil`.

## 4. Backoffice — extensão de `/admin/permissions`

Adicionar `Tabs` no topo: **Rotas** | **Componentes**.
- Aba "Rotas": tabela existente.
- Aba "Componentes": nova tabela com mesma matriz (linha = component_key, colunas = roles, cells = `<Switch>`), agrupada por `component_group` em separadores visuais (linha de header por grupo). Diálogo "Novo componente" com `component_key`, labels PT/EN, grupo.

Mutations idênticas ao padrão atual, com toast e invalidação de `["component-permissions"]`.

## 5. Segurança

- RLS já garante que cada user só vê os seus enrollments/certificates/progress.
- Widgets de admin usam queries que dependem de `has_role` nas tabelas (já existente).
- Frontend nunca confia no role para esconder dados sensíveis — o componente apenas esconde UI; os dados em si são protegidos por RLS.

## 6. Ficheiros

**Criar**:
- `supabase/migrations/<ts>_component_permissions.sql` (tabela + RLS + seed)
- `src/hooks/use-component-access.tsx`
- `src/components/AccessControl.tsx`
- `src/components/dashboard/AdminGlobalStatsWidget.tsx`
- `src/components/dashboard/AdminSystemAlertsWidget.tsx`
- `src/components/dashboard/GestorTeamOverviewWidget.tsx`
- `src/components/dashboard/GestorPendingReviewsWidget.tsx`
- `src/components/dashboard/FormadorMyClassesWidget.tsx`
- `src/components/dashboard/FormadorPendingEvaluationsWidget.tsx`
- `src/components/dashboard/ParticipanteEnrollmentWidget.tsx`
- `src/components/dashboard/ParticipanteCertificatesWidget.tsx`
- `src/components/dashboard/UpcomingEventsWidget.tsx`
- `src/components/dashboard/WidgetCard.tsx` (wrapper visual comum)
- `src/pages/DashboardPage.tsx`

**Editar**:
- `src/App.tsx` (substituir `ParticipantDashboard` por `DashboardPage` em `/dashboard`)
- `src/pages/admin/AdminPermissions.tsx` (adicionar Tabs + secção Componentes)

**Ordem de execução**:
1. Migração + seed (aguardar aprovação)
2. Hook + AccessControl
3. Widgets + DashboardPage + rota
4. AdminPermissions com Tabs
