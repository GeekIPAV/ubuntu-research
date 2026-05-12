## Refactor para Portal Privado com RBAC Dinâmico

Transformar a aplicação num portal transacional fechado, com navegação e acesso controlados dinamicamente por permissões geríveis no backoffice.

### 1. Base de dados (migração Supabase)

Criar tabela `route_permissions`:
- `id` (uuid, PK)
- `role` (app_role enum — não foreign key, dado que `user_roles` agrupa user→role; usamos o enum diretamente para mapear permissão por papel)
- `route_path` (text)
- `route_label_pt`, `route_label_en` (text)
- `route_group` (text, opcional — agrupar no menu)
- `icon` (text — nome de ícone Lucide)
- `is_granted` (boolean, default false)
- `sort_order` (int)
- `created_at`, `updated_at`
- UNIQUE (`role`, `route_path`)

RLS:
- SELECT: público autenticado (`auth.uid() is not null`)
- INSERT/UPDATE/DELETE: só `has_role(auth.uid(), 'admin')`

Nota: usar `role` (enum) em vez de FK para `user_roles.id` é mais limpo, porque `user_roles` mapeia utilizadores a papéis, não define os papéis em si. Confirmamos isto na arquitetura existente.

Seed inicial com as rotas do portal (ver secção 2) e permissões sensatas por papel.

### 2. Limpeza de rotas (`src/App.tsx`)

Remover do layout público todas as rotas institucionais:
- `/academia/*` (todas as variantes)
- `/rede/*`
- `/publicacoes`, `/artigo/:id`, `/agenda`, `/agenda/:id`, `/parceiros`, `/avaliacao`, `/biblioteca`, `/biblioteca/:id`
- `HomePage` pública

Manter público apenas:
- `/login`, `/reset-password`

Criar novo `ProtectedLayout` que envolve todas as rotas autenticadas (substitui `PublicLayout` para uso autenticado). Rotas dentro:
- `/` → redirect para `/dashboard`
- `/dashboard` (ParticipantDashboard)
- `/perfil`
- `/elearning`, `/elearning/:id`
- `/biblioteca`, `/biblioteca/:id` (mover para protegido)
- (outras páginas que façam sentido manter como ferramentas internas)

Manter `/admin/*` separado com `AdminLayout`, adicionar `/admin/permissions`.

Ficheiros a apagar: todas as páginas em `src/pages/academia/`, `src/pages/regions/`, `src/pages/HomePage.tsx`, `src/pages/AgendaPage.tsx`, `src/pages/EventPage.tsx`, `src/pages/PartnersPage.tsx`, `src/pages/AvaliacaoDashboard.tsx`, `src/pages/Index.tsx`, `src/pages/ArticlePage.tsx`. E componentes só usados por elas (`PublicSidebar`, `PublicLayout`, `home/*`, `network/*`, `regional/*`, `ArticleCard`, `ArticleDetail`, `WorldMap`).

### 3. Hook de permissões (`src/hooks/use-permissions.tsx`)

`usePermissions()` com React Query:
- key: `["route-permissions", role]`
- fetch: `select * from route_permissions where role = <user.role> and is_granted = true`
- `staleTime: 5min`, `cacheTime: 10min` para evitar flicker
- Devolve: `{ permissions, isAllowed(path), navItems }`

Admin tem acesso implícito a tudo (curto-circuito em `isAllowed`).

### 4. Sidebar dinâmico (`src/components/portal/PortalSidebar.tsx`)

- Lê `usePermissions()` e renderiza apenas `nav items` permitidos
- Agrupa por `route_group`
- Ícones via mapa string→Lucide
- Skeleton enquanto carrega (sem flicker porque cache persiste entre rotas)

### 5. Guarda de rotas (`src/components/RouteGuard.tsx`)

Componente que envolve `<Outlet />` no `ProtectedLayout`:
- Se `!session` → redirect `/login`
- Se rota atual não permitida → `<Navigate to="/dashboard" replace />`
- Admins bypass

### 6. Backoffice `/admin/permissions` (`src/pages/admin/AdminPermissions.tsx`)

- Tabela Shadcn: linhas = rotas distintas, colunas = papéis (`admin`, `gestor`, `formador`, `participante`)
- Cada célula = `<Switch>` que faz upsert em `route_permissions` (role, route_path) com `is_granted`
- React Query mutation com optimistic update + invalidation
- Toast `sonner` em sucesso/erro
- Botão "Adicionar rota" com formulário (path, label PT/EN, grupo, ícone)

Adicionar entrada no `AdminSidebar`.

### 7. Limpeza adicional

- Apagar imports/refs órfãos
- `i18n` strings das páginas removidas podem ficar (não estorvam)

### Notas técnicas

- Não tocar em `src/integrations/supabase/{client,types}.ts` (auto-geridos).
- O hook `useAuth` já expõe `role`; reutilizar.
- Manter `HelpBot`, `GuidedTour`, `GlobalSearch` no `ProtectedLayout` (já são componentes utilitários).
- `library-covers` bucket fica como está.

### Ordem de execução

1. Migração SQL + seed de `route_permissions`
2. `usePermissions` hook
3. `ProtectedLayout` + `RouteGuard` + `PortalSidebar`
4. Refactor `App.tsx` (remover rotas, conectar `ProtectedLayout`)
5. `AdminPermissions` page + entrada no sidebar admin
6. Apagar páginas/componentes obsoletos
