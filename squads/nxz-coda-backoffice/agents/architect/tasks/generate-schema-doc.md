---
task: "Compilar Coda Schema Design Document"
order: 4
input: |
  - pages_design: Output da task 1
  - tables_design: Output da task 2
  - views_design: Output da task 3
output: |
  - coda_schema_design: Documento consolidado em squads/nxz-coda-backoffice/output/coda-schema-design.md
---

# Compilar Coda Schema Design Document

Consolida outputs das tasks 1, 2 e 3 em um único `coda-schema-design.md`
com diagramas Mermaid (ER + Pages tree), seções por tabela e por view, e
trade-offs para o usuário decidir.

## Process

1. Estruturar em 5 seções:
   1. Visão geral (Doc name + propósito + escopo)
   2. Pages structure (Mermaid + lista comentada)
   3. Tables & Columns (ER Mermaid + tabela por tabela)
   4. Views (globais + por departamento)
   5. Trade-offs para decisão do usuário
2. Garantir que **TODOS** os elementos do design tenham descrição final:
   - 7 tabelas (3 lookups + 4 operacionais)
   - 4 views globais + 12 views por dept (2 × 6 deps)
   - 1 diagrama ER + 1 diagrama Pages tree
3. Adicionar nota explícita: "**Schema descreve estrutura VAZIA — nenhum dado de exemplo será inserido**".
4. Salvar em `squads/nxz-coda-backoffice/output/coda-schema-design.md` (o Configurador vai ler daqui).

## Output Format

```markdown
# Coda Schema Design — Backoffice Nexuz

## 1. Visão geral
{Doc + propósito + escopo}

## 2. Pages structure
{Mermaid + lista}

## 3. Tables & Columns
{ER Mermaid + 7 tabelas detalhadas}

## 4. Views
{4 globais + 12 por dept}

## 5. Trade-offs para decisão
{lista de trade-offs}

## Nota
Schema descreve estrutura VAZIA — nenhum dado de exemplo será inserido.
```

## Output Example

```markdown
# Coda Schema Design — Backoffice Nexuz

> Run: 2026-05-15-1500
> Autor: Aline Arquitetura (agente)
> Insumo do Configurador (Carla Coda) para materializar via MCP Coda.

## 1. Visão geral

**Doc Coda:** "Backoffice Nexuz" — Doc raiz com 3 grupos de subpages.
**Propósito:** Estrutura modelada para OKRs, Metas, Iniciativas e Tarefas dos 6 departamentos da Nexuz (Vendas, Relacionamento, Marketing, Financeiro, Desenvolvimento, Suporte).
**Escopo:** Estrutura VAZIA — Doc + Pages + Tables + Columns + Views. NÃO popula dados.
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

[Lista comentada de cada Page e Subpage — extraída da task 1]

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

[Detalhamento de cada tabela, colunas, relations e select options — extraído da task 2]

## 4. Views

### Globais (Visões Consolidadas)
- Todos os OKRs: tabela Objectives, agrupado por Departamento
- OKRs por Ciclo: tabela Objectives, filtrado por Ciclo Vigente
- Meus KRs: tabela Key Results, filtrado por DRI = User() (⚠️ fallback manual se MCP não cobrir)
- Initiatives Ativas: tabela Initiatives, Board agrupado por Status

### Por Departamento (6 departamentos × 2 views = 12 views)
- Para cada dept: "OKRs de {Dept}" + "KRs de {Dept}" filtradas por Departamento.

[Detalhamento completo extraído da task 3]

## 5. Trade-offs para decisão do usuário

1. **Tarefas no Coda?**
   - Opção A: criar tabela vazia (default) — time decide o uso depois.
   - Opção B: omitir tabela inteira (assumir uso de ferramenta externa).
   - **Sugestão:** Opção A — sem custo de manter vazia, ganha opcionalidade.

2. **Initiatives precisam de timeline (Gantt)?**
   - Opção A: adicionar colunas Início/Fim agora.
   - Opção B: deixar para evolução.
   - **Sugestão:** Opção A — colunas opcionais, custo zero.

## Nota
**Schema descreve estrutura VAZIA — nenhum dado de exemplo será inserido.** O time da Nexuz popula os OKRs após a configuração.
```

## Quality Criteria

- [ ] 5 seções presentes (visão, pages, tables, views, trade-offs).
- [ ] 2 diagramas Mermaid (ER + Pages tree).
- [ ] Nota "estrutura VAZIA" presente.
- [ ] Pelo menos 1 trade-off apresentado para decisão.
- [ ] Total: 7 tabelas + 4 views globais + 12 views por dept descritas.

## Veto Conditions

Reject and redo if ANY are true:
1. Alguma seção foi omitida.
2. Diagrama Mermaid ausente ou inválido.
3. Schema contém linhas de dado de exemplo (viola regra "estrutura VAZIA").
