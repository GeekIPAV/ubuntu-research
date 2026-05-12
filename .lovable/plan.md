## Objetivo

Permitir ao admin editar os templates de dashboard de cada perfil diretamente na página `/dashboard`, com um botão **Editar**, em vez de ter um separador separado em `/admin/manager`.

## Fluxo UX

1. No `/dashboard`, se o utilizador for **admin**, aparece um botão **Editar template** no canto superior direito.
2. Ao clicar, entra-se em **modo edição**:
   - Surge um seletor de **perfil-alvo** (Admin / Gestor / Formador / Participante).
   - O grid de widgets passa a mostrar o template desse perfil (não os widgets do próprio admin).
   - Cada widget ganha um botão de **remover** (X) por cima.
   - Aparece uma sidebar/painel lateral "Widgets disponíveis" com os widgets ainda não atribuídos, com botão **Adicionar** (insere no fim).
   - Drag-and-drop reordena (já existe).
3. Mudanças são feitas em **estado local** (staging). Botões no topo:
   - **Gravar** → faz upsert/delete na tabela `dashboard_templates` para o perfil escolhido e invalida queries → atualiza imediatamente o dashboard de todos os utilizadores desse perfil (que ainda não tenham overrides em `user_widget_positions`).
   - **Cancelar** → descarta alterações e sai do modo edição.
4. Fora do modo edição, o dashboard funciona como hoje (mostra widgets do próprio utilizador, com drag-and-drop pessoal guardado em `user_widget_positions`).

## Alterações de código

- **`src/pages/DashboardPage.tsx`**
  - Adicionar estado `editMode`, `editRole`, `draftOrder`.
  - Mostrar botão **Editar template** apenas se `roles.includes("admin")`.
  - Quando em `editMode`, carregar `dashboard_templates` para `editRole` em vez de usar `useDashboardWidgets()`.
  - Renderizar overlay com botão **remover** em cada `SortableWidget`.
  - Painel lateral com widgets disponíveis (`WIDGET_REGISTRY` menos os já em `draftOrder`).
  - Botões **Gravar** / **Cancelar** no topo.
- **Novo hook `src/hooks/use-dashboard-template-editor.tsx`** (opcional, para limpeza)
  - Encapsula: load template por role, mutations de save (delete-all + insert-all numa transação simples via duas queries), invalidação das queries `["dashboard-widgets"]` e `["admin-dashboard-templates"]`.
- **`src/pages/admin/AdminManager.tsx`**
  - Remover o separador **Dashboard** (ou substituir por uma nota a apontar para `/dashboard` → "Editar template"). Manter apenas Acessos e Componentes.
- **`src/components/admin/DashboardTemplateEditor.tsx`**
  - Apagar (já não é usado).

## Notas técnicas

- A tabela `dashboard_templates` mantém-se inalterada — só muda o ponto de entrada da UI.
- Ao gravar, fazemos `delete from dashboard_templates where role = X` seguido de `insert` em massa com as novas posições (mais simples que diff). RLS já permite a admin.
- O dashboard pessoal de cada utilizador continua a respeitar `user_widget_positions` (overrides individuais).
- Skeleton loaders mantêm-se durante o carregamento do template em modo edição.
