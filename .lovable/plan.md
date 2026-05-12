

## Plano: 6 Melhorias ao Projeto

### 1. Exportação CSV/Excel do Relatório Académico

**Ficheiro:** `src/pages/admin/AdminAcademicReport.tsx`

- Adicionar botão "Exportar CSV" no cabeçalho, ao lado dos filtros
- Gerar CSV client-side a partir do array `filtered` (Nome, Email, Organização, Curso, Progresso, Estado)
- Trigger download via `Blob` + `URL.createObjectURL`
- Sem dependências adicionais

---

### 2. Notificações por Email

**Pré-requisito:** Configurar domínio de email via Lovable Cloud.

- Configurar infraestrutura de email (domínio, filas, cron)
- Criar edge function `send-transactional-email` com templates:
  - `enrollment-confirmation` — enviado quando utilizador se inscreve num curso
  - `module-completed` — enviado quando todas as lições de um módulo são concluídas
- Invocar a função no frontend após inscrição (`useEnroll`) e após marcar lição completa (verificando se módulo ficou 100%)

---

### 3. Certificados de Conclusão em PDF

**Edge function:** `supabase/functions/generate-certificate/index.ts`
- Recebe `course_id`, valida utilizador autenticado
- Verifica que todas as lições do curso estão completas
- Gera PDF com jsPDF (nome, curso, data) e retorna como base64 ou upload para storage
- Tabela nova `certificates` (id, user_id, course_id, pdf_url, issued_at) para guardar referência

**Migração DB:** Criar tabela `certificates` com RLS (users podem ver os seus, admins vêem todos)

**UI:** Botão "Descarregar Certificado" no `CourseDetailPage` quando curso 100% completo

---

### 4. Dashboard do Participante

**Ficheiro:** `src/pages/ParticipantDashboard.tsx`
**Rota:** `/dashboard` (protegida, requer autenticação)

- Cards de resumo: cursos inscritos, cursos concluídos, certificados
- Lista de cursos com barra de progresso e link para continuar
- Secção de certificados com download
- Próximos eventos (da tabela `events`)

**Sidebar:** Adicionar item "Meu Painel" em `PublicSidebar.tsx`

---

### 5. Pesquisa Global

**Componente:** `src/components/GlobalSearch.tsx`
- Input de pesquisa no header/sidebar com dropdown de resultados
- Pesquisa client-side em 3 fontes: artigos (`articles`), cursos (`courses`), eventos (`events`)
- Resultados agrupados por tipo com ícones e links diretos
- Debounce de 300ms no input

---

### 6. Paginação

**Galeria de Membros** (`AdminMembersGallery.tsx`):
- Paginar resultados com 20 membros por página
- Usar componente `Pagination` existente em `src/components/ui/pagination.tsx`

**Relatório Académico** (`AdminAcademicReport.tsx`):
- Paginar tabela com 25 linhas por página
- Manter filtros e pesquisa a funcionar sobre todos os dados, paginando o resultado filtrado

---

### Ordem de implementação

1. Exportação CSV (rápido, sem dependências)
2. Paginação (melhoria imediata de performance)
3. Dashboard do participante (nova página + rota)
4. Certificados PDF (edge function + tabela + UI)
5. Pesquisa global (componente transversal)
6. Notificações email (requer setup de domínio)

