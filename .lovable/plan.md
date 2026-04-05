

## Plano: Relatório Académico no Backoffice + Compra de Cursos

### 1. Nova página de backoffice — Relatório Académico

**Objetivo:** Tabela admin que cruza utilizadores com inscrições em cursos e respetivo progresso.

**Ficheiro:** `src/pages/admin/AdminAcademicReport.tsx`

- Carrega dados via queries paralelas: `list-users` (edge function), `course_enrollments`, `courses`, `course_modules`, `module_lessons`, `user_lesson_progress`
- Tabela com colunas: **Nome**, **Organização**, **Curso**, **Progresso** (lições completadas / total), **Estado** (Não iniciado / Em progresso / Concluído)
- Filtros por organização, curso e estado
- Barra de pesquisa por nome/email
- Um utilizador com múltiplas inscrições aparece em múltiplas linhas (ou com sub-rows)

**Rota:** `/admin/academic` em `App.tsx`
**Sidebar:** Novo item "Relatório Académico" com ícone `GraduationCap` em `AdminSidebar.tsx`

### 2. Compra de cursos com Stripe

**Schema changes:**
- Adicionar coluna `price_cents` (integer, default 0) e `stripe_price_id` (text, nullable) à tabela `courses`
- Cursos com `price_cents = 0` continuam gratuitos (inscrição direta)

**Edge Function:** `supabase/functions/create-checkout/index.ts`
- Recebe `course_id`, valida utilizador autenticado
- Busca curso e `stripe_price_id`
- Cria Stripe Checkout Session com `success_url` e `cancel_url`
- Retorna URL da sessão

**Edge Function:** `supabase/functions/stripe-webhook/index.ts`
- Escuta `checkout.session.completed`
- Insere registo em `course_enrollments` automaticamente

**UI — CourseDetailPage.tsx:**
- Se `price_cents > 0` e utilizador não inscrito: botão "Comprar curso — X€" que chama `create-checkout`
- Se `price_cents = 0`: mantém botão "Inscrever-me" atual
- Se já inscrito: mantém badge "Inscrito"

**Admin — AdminCoursesTable.tsx:**
- Campos novos no form de edição: `price_cents` e `stripe_price_id`

**Pré-requisito:** Ativar integração Stripe (requer chave secreta do utilizador).

### Ordem de implementação
1. Migração DB (adicionar `price_cents`, `stripe_price_id` a `courses`)
2. Criar página `AdminAcademicReport.tsx` + rota + sidebar
3. Ativar Stripe e criar edge functions de checkout/webhook
4. Atualizar `CourseDetailPage` com lógica de compra
5. Atualizar `AdminCoursesTable` com campos de preço

