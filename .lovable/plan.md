

## Reorganização do Menu Lateral

### Estrutura pretendida

O menu lateral será reorganizado num único grupo **Institucional** com os itens na ordem pedida, mais a secção de Publicações e Avaliação existentes.

### Mapeamento

| Item do menu | Rota | Estado |
|---|---|---|
| Sobre | `/academia` | Existe |
| Conselho Científico | `/academia/conselho-cientifico` | Existe |
| Manifesto Ubuntu | `/academia/manifesto` | **Nova página** — combina Missão, Visão e Valores num documento único estilo manifesto |
| Publicações | `/` | Existe (Revista) |
| Metodologia e Filosofia | `/academia/metodologia` | Existe |
| Reconhecimento | `/academia/reconhecimento` | Existe |
| Impacto | `/academia/impacto` | Existe |
| Press Media Kit | `/academia/press` | **Nova página** — logótipos, factos-chave, contacto de imprensa, recursos para download |
| Avaliação | `/avaliacao` | Existe (mantido separado abaixo) |

### Ficheiros a alterar

1. **`src/components/PublicSidebar.tsx`** — Reorganizar os arrays de itens para refletir a nova estrutura com grupo "Institucional" + "Publicações" (Revista + Avaliação)

2. **`src/pages/academia/AcademiaManifesto.tsx`** (novo) — Página "Manifesto Ubuntu" com os conteúdos de Missão, Visão e os 6 valores Ubuntu, apresentados como declaração/manifesto

3. **`src/pages/academia/AcademiaPress.tsx`** (novo) — Página "Press Media Kit" com factos institucionais, números de impacto, contacto de imprensa, e links para recursos/logótipos

4. **`src/App.tsx`** — Registar as duas novas rotas (`/academia/manifesto`, `/academia/press`)

### Notas
- As páginas existentes (Missão, Valores, Equipa, Rede, Recursos) continuam acessíveis pelas suas rotas mas saem do menu lateral
- O Backoffice mantém-se no footer do sidebar

