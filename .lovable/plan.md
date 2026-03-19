

## Sugestão: Sidebar reorganizada por lógica temática

A sidebar atual tem um único grupo "Institucional" com 8 itens misturados — identidade, governança, produção científica e comunicação. A proposta é separar por finalidade, criando uma hierarquia clara.

### Estrutura proposta

```text
┌─────────────────────────┐
│  [U] Ubuntu             │
│  Revista & Academia     │
├─────────────────────────┤
│                         │
│  ACADEMIA               │  ← Quem somos
│   Sobre                 │
│   Manifesto Ubuntu      │
│   Equipa                │
│   Conselho Científico   │
│                         │
│  CONHECIMENTO           │  ← O que produzimos
│   Publicações (Revista) │
│   Metodologia           │
│   Recursos              │
│                         │
│  RESULTADOS             │  ← O que alcançámos
│   Impacto               │
│   Reconhecimento        │
│   Rede Global           │
│                         │
│  FERRAMENTAS            │  ← Uso prático
│   Avaliação             │
│                         │
│  COMUNICAÇÃO            │  ← Para externos
│   Press Media Kit       │
│                         │
├─────────────────────────┤
│  ⚙ Backoffice           │
└─────────────────────────┘
```

### Lógica dos grupos

| Grupo | Propósito | Itens |
|---|---|---|
| **Academia** | Identidade e governança — quem é a ALU | Sobre, Manifesto, Equipa, Conselho Científico |
| **Conhecimento** | Produção intelectual — o que publica | Publicações, Metodologia, Recursos |
| **Resultados** | Provas de valor — o que alcançou | Impacto, Reconhecimento, Rede Global |
| **Ferramentas** | Utilidade prática para stakeholders | Avaliação |
| **Comunicação** | Material para imprensa e parceiros | Press Media Kit |

### Alterações

1. **`src/components/PublicSidebar.tsx`** — Reorganizar os itens em 5 grupos temáticos conforme a tabela acima, adicionando Equipa, Rede Global e Recursos (que existem como páginas mas estavam fora do menu)

Apenas 1 ficheiro a alterar. Nenhuma página nova necessária — todas as rotas já existem.

