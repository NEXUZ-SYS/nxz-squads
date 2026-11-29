---
execution: inline
agent: squads/nxz-coda-backoffice/agents/architect
inputFile: squads/nxz-coda-backoffice/output/consolidated-inventory.md
outputFile: squads/nxz-coda-backoffice/output/coda-schema-design.md
---

# Step 07: Desenhar schema do Coda

## Context Loading

Carregar antes de executar:
- `squads/nxz-coda-backoffice/output/consolidated-inventory.md` — 6 departamentos (Lara)
- `squads/nxz-coda-backoffice/output/research-brief.md` — OKR canônico + padrões Coda (Renato)
- `squads/nxz-coda-backoffice/pipeline/data/domain-framework.md` — metodologia
- `squads/nxz-coda-backoffice/pipeline/data/quality-criteria.md` — critérios da Arquiteta
- `squads/nxz-coda-backoffice/pipeline/data/anti-patterns.md`
- `_opensquad/_memory/company.md` — contexto Nexuz

## Instructions

### Process

1. **Executar task `design-pages-structure`**: hierarquia de Pages (raiz + 3 grupos de subpages) + Mermaid tree.
2. **Executar task `design-tables-and-columns`**: 7 tabelas (3 lookups + 4 operacionais), colunas tipadas, relations, select options com cores, diagrama ER Mermaid. Verificar regras: toda operacional tem coluna Ciclo; KR tem DRI obrigatório; sem tabela monstro.
3. **Executar task `design-views`**: 4 views globais + 2 views por departamento × 6 deps (12 views).
4. **Executar task `generate-schema-doc`**: consolidar em `coda-schema-design.md` com 5 seções (visão, pages, tables, views, trade-offs).
5. Apresentar trade-offs ao usuário (será revisado no checkpoint 08).
6. Garantir nota final: "Schema descreve estrutura VAZIA — nenhum dado de exemplo".

## Output Format

```markdown
# Coda Schema Design — Backoffice Nexuz

## 1. Visão geral
{Doc + propósito + escopo}

## 2. Pages structure
{Mermaid + lista}

## 3. Tables & Columns
{ER Mermaid + 7 tabelas detalhadas + select options}

## 4. Views
{4 globais + 12 por dept}

## 5. Trade-offs para decisão
{lista de trade-offs com sugestões}

## Nota
Schema descreve estrutura VAZIA.
```

## Output Example

```markdown
# Coda Schema Design — Backoffice Nexuz

> Run: 2026-05-15-1500
> Autor: Aline Arquitetura

## 1. Visão geral

**Doc Coda:** "Backoffice Nexuz"
**Propósito:** Estrutura modelada para OKRs/Metas/Iniciativas dos 6 departamentos.
**Escopo:** Estrutura VAZIA — Doc + Pages + Tables + Columns + Views.
**Idioma:** Português (Brasil).

## 2. Pages structure

```mermaid
graph TD
  Root[Backoffice Nexuz] --> DB[Database]
  Root --> VC[Visões Consolidadas]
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
  PD --> D1[Vendas]
  PD --> D2[Relacionamento]
  PD --> D3[Marketing]
  PD --> D4[Financeiro]
  PD --> D5[Desenvolvimento]
  PD --> D6[Suporte]
```

## 3. Tables & Columns

```mermaid
erDiagram
  Departamentos ||--o{ Pessoas : tem
  Departamentos ||--o{ Objectives : responsavel
  Ciclos ||--o{ Objectives : vigente
  Objectives ||--o{ KeyResults : mede
  Pessoas ||--o{ KeyResults : DRI
  KeyResults }o--o{ Initiatives : movimentado
  Initiatives ||--o{ Tarefas : executado
```

[Detalhamento de 7 tabelas com colunas tipadas e select options]

## 4. Views

### Globais
- Todos os OKRs (Objectives, group by Departamento)
- OKRs por Ciclo (Objectives, filter Ciclo Vigente)
- Meus KRs (Key Results, filter DRI=User() — ⚠️ fallback manual)
- Initiatives Ativas (Initiatives, Board, filter Status != Done)

### Por Departamento (6 × 2 = 12 views)
Para cada dept: OKRs de {Dept} + KRs de {Dept} (filtradas por dept).

## 5. Trade-offs

1. **Tarefas no Coda?** Sugestão: criar tabela vazia (opção A) — sem custo.
2. **Initiatives precisam de timeline?** Sugestão: adicionar colunas Início/Fim (opção A).

## Nota
Schema descreve estrutura VAZIA — o time da Nexuz popula os OKRs após configuração.
```

## Veto Conditions

Reject and redo if ANY are true:
1. Schema contém linhas de dado de exemplo (viola "estrutura VAZIA").
2. Algum departamento ficou sem subpage em "Por Departamento".
3. KR sem coluna DRI obrigatória.
4. Alguma operacional sem coluna Ciclo.
5. Diagrama ER ou Pages tree ausente.

## Quality Criteria

- [ ] 5 seções presentes (visão, pages, tables, views, trade-offs).
- [ ] 2 diagramas Mermaid (ER + Pages tree).
- [ ] 7 tabelas (3 lookups + 4 operacionais) descritas.
- [ ] 4 views globais + 12 views por dept.
- [ ] Trade-offs apresentados ao usuário.
- [ ] Nota "estrutura VAZIA" presente.
