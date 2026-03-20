

## Melhorias sugeridas para o projeto Ubuntu

Após analisar o estado atual do projeto, identifico estas áreas de melhoria organizadas por prioridade:

### 1. Dark mode toggle
O projeto já tem variáveis CSS para dark mode definidas em `index.css`, mas não existe nenhum botão para alternar. Basta adicionar um toggle no header (junto ao botão de idioma) que aplica/remove a classe `dark` no `<html>`.

**Ficheiro:** `src/components/PublicLayout.tsx`

---

### 2. Responsividade mobile
A sidebar ocupa espaço fixo em ecrãs pequenos. Garantir que em mobile a sidebar usa o modo `offcanvas` (já suportado pelo componente) e que o conteúdo das páginas (gráficos do dashboard, grids de cards) adapta-se a ecrãs < 768px.

**Ficheiros:** `src/components/PublicSidebar.tsx`, `src/pages/AvaliacaoDashboard.tsx`

---

### 3. Loading states e empty states
A página de publicações mostra "A carregar artigos..." em texto simples. Substituir por skeletons animados (já existe `skeleton.tsx` no projeto) e adicionar um empty state visual quando não há resultados para os filtros aplicados.

**Ficheiro:** `src/pages/Index.tsx`

---

### 4. Breadcrumbs nas páginas internas
As páginas da Academia não indicam onde o utilizador está na hierarquia. Adicionar um breadcrumb simples (já existe `breadcrumb.tsx`) no topo de cada página: `Academia > Manifesto Ubuntu`.

**Ficheiros:** Páginas em `src/pages/academia/`

---

### 5. Filtros no Dashboard de Avaliação
O dashboard mostra dados agregados sem possibilidade de filtragem. Adicionar filtros por país, produto e período temporal para permitir análise segmentada.

**Ficheiro:** `src/pages/AvaliacaoDashboard.tsx`

---

### 6. SEO e meta tags
Não existe gestão de `<title>` ou meta descriptions por página. Adicionar `react-helmet-async` para definir títulos dinâmicos (ex: "Manifesto Ubuntu | Academia de Líderes Ubuntu").

**Ficheiros:** Todas as páginas

---

### Resumo de impacto

| Melhoria | Esforço | Impacto UX |
|---|---|---|
| Dark mode | Baixo | Médio |
| Responsividade | Médio | Alto |
| Skeletons/Empty states | Baixo | Médio |
| Breadcrumbs | Baixo | Médio |
| Filtros avaliação | Médio | Alto |
| SEO/meta tags | Baixo | Médio |

Posso implementar qualquer combinação destas melhorias. Qual prefere?

