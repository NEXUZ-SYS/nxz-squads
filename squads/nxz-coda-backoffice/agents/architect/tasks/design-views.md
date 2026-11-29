---
task: "Desenhar Views"
order: 3
input: |
  - tables_design: Output da task 2
output: |
  - views_design: Spec de cada View com tabela-fonte, tipo, filtros, group-by, sort
---

# Desenhar Views

Define cada View do Doc: views globais em "Visões Consolidadas" + views
filtradas por departamento em "Por Departamento". Cada view com filtro,
group-by, sort, colunas visíveis e propósito.

## Process

1. Para cada View global (Todos os OKRs, OKRs por Ciclo, Meus KRs, Initiatives Ativas), definir:
   - Tabela-fonte
   - Tipo (Table / Board / Timeline / Calendar)
   - Filtro
   - Group-by
   - Sort
   - Colunas visíveis
   - Propósito (1 linha — por que existe)
2. Para cada departamento (6), definir 2 views (Objectives + KRs) filtradas pelo departamento.
3. Verificar que nenhuma view depende de feature não-MCP (ex: `currentUser()` pode precisar de fallback manual).

## Output Format

```markdown
## Views

### View: {Nome}
**Tabela-fonte:** {nome}
**Tipo:** Table | Board | Timeline | Calendar
**Filtro:** {expressão}
**Group-by:** {coluna}
**Sort:** {coluna} (asc|desc)
**Colunas visíveis:** {lista}
**Por quê:** {1 linha}
```

## Output Example

```markdown
## Views

### Views globais (Visões Consolidadas)

#### View: Todos os OKRs
**Tabela-fonte:** Objectives
**Tipo:** Table
**Filtro:** — (sem filtro)
**Group-by:** Departamento (asc)
**Sort:** Ciclo (desc), Nome (asc)
**Colunas visíveis:** Nome, Descrição, DRI, Ciclo, Progresso médio, Status
**Por quê:** Visão executiva — todos os Objectives da empresa, agrupados por departamento.

#### View: OKRs por Ciclo
**Tabela-fonte:** Objectives
**Tipo:** Table
**Filtro:** `Ciclo.Status = "Vigente"`
**Group-by:** Departamento (asc)
**Sort:** Nome (asc)
**Colunas visíveis:** Nome, DRI, KRs, Progresso médio, Status
**Por quê:** Foco no trimestre vigente — exclui ciclos passados e futuros.

#### View: Meus KRs
**Tabela-fonte:** Key Results
**Tipo:** Table
**Filtro:** `DRI = User()` (⚠️ pode precisar de fallback manual se MCP não cobrir currentUser())
**Group-by:** Ciclo (desc)
**Sort:** Objective (asc)
**Colunas visíveis:** Nome, Objective, Métrica, Meta, Atual, Progresso, Status
**Por quê:** Cada pessoa abre essa view e vê só os KRs que é dono.

#### View: Initiatives Ativas
**Tabela-fonte:** Initiatives
**Tipo:** Board
**Filtro:** `Status != "Done"`
**Group-by:** Status (Not Started / In Progress / Blocked)
**Sort:** Fim (asc, nulls last)
**Colunas visíveis:** Nome, Key Results, DRI, Status, Fim
**Por quê:** Kanban operacional das alavancas em andamento.

### Views por departamento (Por Departamento → {Dept})

Cada subpage de departamento contém 2 views:

#### View: OKRs de {Dept}
**Tabela-fonte:** Objectives
**Tipo:** Table
**Filtro:** `Departamento = "{Dept}"`
**Group-by:** Ciclo (desc)
**Sort:** Nome (asc)
**Colunas visíveis:** Nome, DRI, KRs (subtable), Progresso médio, Status
**Por quê:** Líder do dept abre a subpage e vê só os OKRs do time.

#### View: KRs de {Dept}
**Tabela-fonte:** Key Results
**Tipo:** Table
**Filtro:** `Objective.Departamento = "{Dept}"`
**Group-by:** Objective
**Sort:** Status (asc — On Track primeiro)
**Colunas visíveis:** Nome, DRI, Métrica, Meta, Atual, Progresso, Status, Ciclo
**Por quê:** Detalhe dos KRs do departamento, para check-in semanal.

(Replicar para os 6 departamentos: Vendas, Relacionamento, Marketing, Financeiro, Desenvolvimento, Suporte)
```

## Quality Criteria

- [ ] 4 views globais (Todos os OKRs, OKRs por Ciclo, Meus KRs, Initiatives Ativas).
- [ ] 2 views por departamento × 6 departamentos = 12 views por dept.
- [ ] Cada view tem filtro, group-by, sort, colunas visíveis e propósito.
- [ ] Views que dependem de `User()` têm flag de fallback manual.

## Veto Conditions

Reject and redo if ANY are true:
1. Algum departamento ficou sem suas 2 views.
2. View sem propósito declarado ("por quê" ausente).
3. View que mistura departamentos sem filtro.
