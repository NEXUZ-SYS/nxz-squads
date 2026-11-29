# Coda Schema Design — Backoffice Nexuz

> Run: 2026-05-15-210006
> Autora: Aline Arquitetura 🏗️
> Inputs: consolidated-inventory.md (Lara) + research-brief.md (Renato)
> Destaque do usuário: hierarquia OKR canônica de 4 níveis é a espinha dorsal.

## 1. Visão geral

| Campo | Valor |
|---|---|
| **Doc Coda** | "Backoffice Nexuz" |
| **Propósito** | Estrutura modelada para OKRs, Metas, Iniciativas e Tarefas dos departamentos |
| **Escopo** | Estrutura **VAZIA** — Doc + Pages + Tables + Columns + Views. Sem dados. |
| **Hierarquia** | Objective → Key Result → Initiative → Task (4 níveis canônicos) |
| **Idioma** | Português (Brasil) |
| **Departamentos** | 5 (Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento) |
| **Suporte** | NÃO é departamento — é uma View dentro de Relacionamento (decisão Step 03) |

## 2. Pages structure

```mermaid
graph TD
  Root[Backoffice Nexuz] --> DB[Database]
  Root --> VC[Visoes Consolidadas]
  Root --> PD[Por Departamento]
  DB --> Dep[Departamentos]
  DB --> Pes[Pessoas]
  DB --> Cic[Ciclos]
  DB --> Obj[Objectives]
  DB --> KR[Key Results]
  DB --> Ini[Initiatives]
  DB --> Tar[Tarefas]
  VC --> V1[Todos os OKRs]
  VC --> V2[OKRs por Ciclo]
  VC --> V3[Meus KRs]
  VC --> V4[Initiatives Ativas]
  PD --> D1[Relacionamento]
  PD --> D2[Vendas]
  PD --> D3[Marketing]
  PD --> D4[Financeiro]
  PD --> D5[Desenvolvimento]
```

| Page | Tipo | Conteúdo |
|---|---|---|
| Backoffice Nexuz | Raiz | Intro + navegação + legenda de status |
| Database | Grupo | 7 tabelas-base não filtradas (fonte de verdade) |
| Visões Consolidadas | Grupo | 4 views globais cross-departamento |
| Por Departamento | Grupo | 1 subpage por departamento (5) |

## 3. Tables & Columns

```mermaid
erDiagram
  Departamentos ||--o{ Pessoas : tem
  Departamentos ||--o{ Objectives : responsavel
  Ciclos ||--o{ Objectives : vigente
  Ciclos ||--o{ KeyResults : vigente
  Ciclos ||--o{ Initiatives : vigente
  Objectives ||--o{ KeyResults : mede
  Pessoas ||--o{ Objectives : DRI
  Pessoas ||--o{ KeyResults : DRI
  Pessoas ||--o{ Initiatives : DRI
  KeyResults }o--o{ Initiatives : movimentado
  Initiatives ||--o{ Tarefas : executado
  Pessoas ||--o{ Tarefas : DRI
```

### 3.1 Lookups

**Departamentos**
| Coluna | Tipo | Notas |
|---|---|---|
| Nome | Text | PK lógica |
| Líder | Relation → Pessoas | single |
| Status de validação | Select | Alta confiança / Média — a validar |
| Cor | Select | identidade visual da subpage |

**Pessoas**
| Coluna | Tipo | Notas |
|---|---|---|
| Nome | Text | |
| Departamento | Relation → Departamentos | single |
| Papel | Text | ex.: Gestor, CSR, Tech Lead |
| Status | Select | Ativo / A definir / Em transição |
| Email | Text | opcional |

**Ciclos**
| Coluna | Tipo | Notas |
|---|---|---|
| Nome | Text | ex.: "Q3 2026" |
| Tipo | Select | Mensal / Trimestral / Anual |
| Início | Date | |
| Fim | Date | |
| Vigente | Formula | `Today() >= Início AND Today() <= Fim` |

### 3.2 Operacionais

**Objectives**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | qualitativo, aspiracional |
| Descrição | Text | |
| Departamento | Relation → Departamentos | single |
| Ciclo | Relation → Ciclos | single — obrigatória |
| DRI | Relation → Pessoas | single |
| Progresso | Formula | rollup média de `Key Results.Progresso` |
| Status | Formula | derivado do Progresso (verde/amarelo/vermelho) |

**Key Results**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | quantitativo e medível |
| Objective | Relation → Objectives | single |
| DRI | Relation → Pessoas | single — **OBRIGATÓRIA** |
| Ciclo | Relation → Ciclos | single — obrigatória |
| Métrica | Text | unidade (R$, %, nº) |
| Valor inicial | Number | baseline |
| Meta | Number | alvo |
| Atual | Number | atualizado no check-in semanal |
| Progresso | Formula | `(Atual - Valor inicial) / (Meta - Valor inicial)` → barra 0-100% |
| Status | Select | On Track / At Risk / Off Track |
| Initiatives | Relation → Initiatives | **multi** (N:N) |

**Initiatives**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | alavanca/projeto |
| Key Results | Relation → Key Results | multi (N:N) |
| DRI | Relation → Pessoas | single |
| Ciclo | Relation → Ciclos | single — obrigatória |
| Status | Select | Não iniciada / Em andamento / Concluída / Bloqueada |
| Início | Date | habilita view de timeline |
| Fim | Date | habilita view de timeline |
| Tarefas | Relation → Tarefas | multi |

**Tarefas** (opcional — ver trade-off 1)
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | atividade operacional |
| Initiative | Relation → Initiatives | single |
| DRI | Relation → Pessoas | single |
| Status | Select | A fazer / Fazendo / Feito |
| Prazo | Date | |

### 3.3 Select options (cores semânticas)

| Tabela.Coluna | Opções | Cores |
|---|---|---|
| Key Results.Status | On Track / At Risk / Off Track | 🟢 verde / 🟡 amarelo / 🔴 vermelho |
| Objectives.Status (formula) | On Track / At Risk / Off Track | 🟢 / 🟡 / 🔴 (≥70% / 40-70% / <40%) |
| Initiatives.Status | Não iniciada / Em andamento / Concluída / Bloqueada | ⚪ cinza / 🔵 azul / 🟢 verde / 🔴 vermelho |
| Tarefas.Status | A fazer / Fazendo / Feito | ⚪ cinza / 🔵 azul / 🟢 verde |
| Pessoas.Status | Ativo / A definir / Em transição | 🟢 verde / ⚪ cinza / 🟡 amarelo |
| Departamentos.Status de validação | Alta confiança / Média — a validar | 🟢 verde / 🟡 amarelo |
| Ciclos.Tipo | Mensal / Trimestral / Anual | 🔵 / 🟣 / 🟠 |

## 4. Views

### 4.1 Globais (4) — em "Visões Consolidadas"
| View | Tabela-fonte | Filtro | Group-by | Layout |
|---|---|---|---|---|
| Todos os OKRs | Objectives | — | Departamento | Tabela |
| OKRs por Ciclo | Objectives | `Ciclo.Vigente = true` | Ciclo | Tabela |
| Meus KRs | Key Results | `DRI = User()` | Ciclo | Tabela |
| Initiatives Ativas | Initiatives | `Status != "Concluída"` | Status | Board |

> ⚠️ "Meus KRs" usa `User()` — se o filtro nativo não aceitar, fallback é guia manual no audit (Step 11/futuro).

### 4.2 Por Departamento (5 subpages × 2 views = 10) + 1 view de Suporte

Para cada departamento (Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento):
- **OKRs de {Dept}** — Objectives, filtro `Departamento = {Dept}`, group by Ciclo
- **KRs de {Dept}** — Key Results, filtro `Objective.Departamento = {Dept}`, group by Status

**View extra — Suporte** (dentro da subpage Relacionamento):
- **Suporte — KRs** — Key Results, filtro `Objective.Departamento = "Relacionamento" AND Título contém "Suporte"` (ou tag dedicada). Materializa o sub-processo Suporte sem criar departamento próprio.

Total: 4 globais + 10 por departamento + 1 de Suporte = **15 views**.

## 5. Trade-offs para decisão

1. **Tabela Tarefas — criar ou omitir?**
   O brief marca Task como nível opcional em backoffice. **Sugestão: criar a tabela Tarefas vazia** — custo zero, e o time decide se usa. Alternativa: omitir e linkar tarefas a uma ferramenta externa (ClickUp/Pipefy) por URL.

2. **Initiatives precisam de timeline (Gantt)?**
   O schema já inclui colunas Início/Fim. **Sugestão: manter as colunas** — habilitam uma view de timeline futura sem retrabalho. Sem custo de estrutura.

3. **Suporte — View vs. Subpage própria.**
   Decidido no Step 03: Suporte é View dentro de Relacionamento. **Mantido.** Se no futuro virar departamento, basta adicionar linha em Departamentos + subpage.

4. **OKR individual.**
   Fora de escopo (brief). A cascata para na camada Departamento. Nenhuma tabela de OKR pessoal.

5. **DRIs com lacunas.**
   Pessoas terá linhas-placeholder com Status "A definir" (Marketing) / "Em transição" (Financeiro — Sabrina; Relacionamento — CSR em seleção). O schema NÃO popula essas linhas — só garante que a coluna Status comporta esses valores.

## Nota

Schema descreve estrutura **VAZIA** — nenhuma linha de dado de exemplo. O time da Nexuz popula os OKRs, metas e pessoas após a configuração. Os OKRs candidatos do inventário consolidado são apenas semente sugerida, não dados a inserir.
