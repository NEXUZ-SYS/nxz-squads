# Coda Schema Design — Backoffice Nexuz (v4)

> Run: 2026-05-15-210006
> Autora: Aline Arquitetura 🏗️
> Inputs: consolidated-inventory.md (Lara) + research-brief.md (Renato)
> Revisão v4 (decisões do checkpoint Step 08):
> - Opção B adotada → 8ª tabela **Métricas** (KPIs recorrentes separados dos KRs)
> - Tabela **Tarefas** criada (vazia)
> - **Initiatives** com colunas Início/Fim (timeline)
> - Status em **pt-BR**: No Caminho / Em Risco / Fora do Caminho

## 1. Visão geral

| Campo | Valor |
|---|---|
| **Doc Coda** | "Backoffice Nexuz" |
| **Propósito** | Estrutura modelada para OKRs, Metas, Iniciativas, Tarefas e Métricas dos departamentos |
| **Escopo** | Estrutura **VAZIA** — Doc + Pages + Tables + Columns + Views. Sem dados. |
| **Hierarquia** | Objective → Key Result → Initiative → Task (4 níveis canônicos) |
| **Métricas** | Camada permanente paralela — KPIs recorrentes de saúde, não time-boxed |
| **Idioma** | Português (Brasil) |
| **Departamentos** | 5 (Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento) |
| **Suporte** | NÃO é departamento — View dentro de Relacionamento (decisão Step 03) |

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
  DB --> Met[Metricas]
  VC --> V1[Todos os OKRs]
  VC --> V2[OKRs por Ciclo]
  VC --> V3[Meus KRs]
  VC --> V4[Initiatives Ativas]
  VC --> V5[Painel de Saude Geral]
  PD --> D1[Relacionamento]
  PD --> D2[Vendas]
  PD --> D3[Marketing]
  PD --> D4[Financeiro]
  PD --> D5[Desenvolvimento]
```

| Page | Tipo | Conteúdo |
|---|---|---|
| Backoffice Nexuz | Raiz | Intro + navegação + legenda de status |
| Database | Grupo | 8 tabelas-base não filtradas (fonte de verdade) |
| Visões Consolidadas | Grupo | 5 views globais cross-departamento |
| Por Departamento | Grupo | 1 subpage por departamento (5) |

Total: 1 raiz + 3 grupos + 18 subpages (8 Database + 5 Visões + 5 Por Departamento).

## 3. Tables & Columns

```mermaid
erDiagram
  Departamentos ||--o{ Pessoas : tem
  Departamentos ||--o{ Objectives : responsavel
  Departamentos ||--o{ Metricas : monitora
  Ciclos ||--o{ Objectives : vigente
  Ciclos ||--o{ KeyResults : vigente
  Ciclos ||--o{ Initiatives : vigente
  Objectives ||--o{ KeyResults : mede
  Pessoas ||--o{ Objectives : DRI
  Pessoas ||--o{ KeyResults : DRI
  Pessoas ||--o{ Initiatives : DRI
  Pessoas ||--o{ Metricas : DRI
  KeyResults }o--o{ Initiatives : movimentado
  KeyResults }o--|| Metricas : referencia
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

### 3.2 Operacionais (camada OKR — time-boxed)

**Objectives**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | qualitativo, aspiracional |
| Descrição | Text | |
| Departamento | Relation → Departamentos | single |
| Ciclo | Relation → Ciclos | single — obrigatória |
| DRI | Relation → Pessoas | single |
| Progresso | Formula | rollup média de `Key Results.Progresso` |
| Status | Formula | derivado do Progresso (No Caminho / Em Risco / Fora do Caminho) |

**Key Results**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | quantitativo e medível |
| Objective | Relation → Objectives | single |
| DRI | Relation → Pessoas | single — **OBRIGATÓRIA** |
| Ciclo | Relation → Ciclos | single — obrigatória |
| Métrica relacionada | Relation → Métricas | single — **opcional** (KR que move uma métrica de saúde) |
| Unidade | Text | R$, %, nº |
| Valor inicial | Number | baseline |
| Meta | Number | alvo |
| Atual | Number | atualizado no check-in semanal |
| Progresso | Formula | `(Atual - Valor inicial) / (Meta - Valor inicial)` → barra 0-100% |
| Status | Select | No Caminho / Em Risco / Fora do Caminho |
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

**Tarefas**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | atividade operacional |
| Initiative | Relation → Initiatives | single |
| DRI | Relation → Pessoas | single |
| Status | Select | A fazer / Fazendo / Feito |
| Prazo | Date | |

### 3.3 Camada permanente (Métricas — KPIs recorrentes, NÃO time-boxed)

**Métricas** *(8ª tabela — Opção B, decisão Step 08)*
| Coluna | Tipo | Notas |
|---|---|---|
| Nome | Text | ex.: "Churn mensal", "CSAT onboarding", "Uptime" |
| Departamento | Relation → Departamentos | single |
| DRI | Relation → Pessoas | single |
| Unidade | Text | %, R$, nº, h |
| Meta / Limite | Number | valor-alvo ou guard-rail |
| Direção | Select | ↑ Maior é melhor / ↓ Menor é melhor |
| Frequência | Select | Semanal / Mensal / Trimestral |
| Valor atual | Number | atualizado na frequência definida |
| Status | Select | Saudável / Atenção / Crítico |

> Diferença para Key Results: a Métrica **não** tem Ciclo nem Objective — é permanente. Um KR de melhoria pode apontar para ela via `Key Results.Métrica relacionada`.

### 3.4 Select options (cores semânticas)

| Tabela.Coluna | Opções | Cores |
|---|---|---|
| Objectives.Status (formula) | No Caminho / Em Risco / Fora do Caminho | 🟢 / 🟡 / 🔴 (≥70% / 40-70% / <40%) |
| Key Results.Status | No Caminho / Em Risco / Fora do Caminho | 🟢 verde / 🟡 amarelo / 🔴 vermelho |
| Initiatives.Status | Não iniciada / Em andamento / Concluída / Bloqueada | ⚪ cinza / 🔵 azul / 🟢 verde / 🔴 vermelho |
| Tarefas.Status | A fazer / Fazendo / Feito | ⚪ cinza / 🔵 azul / 🟢 verde |
| Métricas.Status | Saudável / Atenção / Crítico | 🟢 verde / 🟡 amarelo / 🔴 vermelho |
| Métricas.Direção | ↑ Maior é melhor / ↓ Menor é melhor | 🔵 / 🟠 |
| Pessoas.Status | Ativo / A definir / Em transição | 🟢 verde / ⚪ cinza / 🟡 amarelo |
| Departamentos.Status de validação | Alta confiança / Média — a validar | 🟢 verde / 🟡 amarelo |
| Ciclos.Tipo | Mensal / Trimestral / Anual | 🔵 / 🟣 / 🟠 |
| Métricas.Frequência | Semanal / Mensal / Trimestral | ⚪ / 🔵 / 🟣 |

## 4. Views

### 4.1 Globais (5) — em "Visões Consolidadas"
| View | Tabela-fonte | Filtro | Group-by | Layout |
|---|---|---|---|---|
| Todos os OKRs | Objectives | — | Departamento | Tabela |
| OKRs por Ciclo | Objectives | `Ciclo.Vigente = true` | Ciclo | Tabela |
| Meus KRs | Key Results | `DRI = User()` | Ciclo | Tabela |
| Initiatives Ativas | Initiatives | `Status != "Concluída"` | Status | Board |
| Painel de Saúde Geral | Métricas | — | Departamento | Tabela |

> ⚠️ "Meus KRs" usa `User()` — se o filtro nativo não aceitar, fallback é guia manual no audit (run de configuração futuro).

### 4.2 Por Departamento (5 subpages × 3 views = 15) + 1 view de Suporte

Para cada departamento (Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento):
- **OKRs de {Dept}** — Objectives, filtro `Departamento = {Dept}`, group by Ciclo
- **KRs de {Dept}** — Key Results, filtro `Objective.Departamento = {Dept}`, group by Status
- **Painel de Saúde de {Dept}** — Métricas, filtro `Departamento = {Dept}`, group by Status

**View extra — Suporte** (dentro da subpage Relacionamento):
- **Suporte — Métricas & KRs** — Métricas + KRs filtrados ao sub-processo Suporte (tag/marcação dedicada). Materializa Suporte sem criar departamento próprio.

Total: 5 globais + 15 por departamento + 1 de Suporte = **21 views**.

## 5. Trade-offs — decididos

1. **Tabela Tarefas** — ✅ criada (vazia). Decisão Step 08.
2. **Initiatives timeline** — ✅ colunas Início/Fim mantidas. Decisão Step 08.
3. **Métricas recorrentes** — ✅ Opção B: tabela Métricas separada + Relation `KR → Métrica relacionada` + view Painel de Saúde. Decisão Step 08.
4. **Vocabulário de status** — ✅ pt-BR: No Caminho / Em Risco / Fora do Caminho (KR e Objective). Decisão Step 08.
5. **Suporte** — View dentro de Relacionamento (decisão Step 03). Mantido.
6. **OKR individual** — fora de escopo (brief). Cascata para na camada Departamento.
7. **DRIs com lacunas** — Pessoas comporta Status "A definir" / "Em transição"; o schema não popula essas linhas.

## Nota

Schema descreve estrutura **VAZIA** — nenhuma linha de dado de exemplo. O time da Nexuz popula OKRs, métricas e pessoas após a configuração. Os OKRs e KPIs candidatos do inventário consolidado são semente sugerida, não dados a inserir.
