---
task: "Pesquisar padrões Coda para OKR/backoffice"
order: 2
input: |
  - research_focus: Foco do checkpoint 04
  - okr_findings: Output da task 1 (para contextualizar)
output: |
  - coda_patterns: Padrões de Pages, Tables, Views e anti-patterns para docs Coda de OKR
---

# Pesquisar padrões Coda para OKR/backoffice

Busca focada (no máximo 1 busca) sobre padrões de docs Coda para OKR e
backoffice. Extrai estrutura de Pages, padrão de tabelas relacionadas, views
recomendadas e anti-patterns.

## Process

1. Realizar **1 busca máximo**: `"Coda OKR template best practices"` ou `"Coda doc OKR relation tables"`.
2. Priorizar fontes oficiais:
   - coda.io/resources/guides/building-an-okr-doc-in-coda (template oficial)
   - coda.io/blog/okrs/okr-cheat-sheet (10 best practices)
   - help.coda.io (docs sobre Pages, Subpages, Relation columns)
3. Extrair APENAS:
   - Estrutura recomendada de Pages (raiz + subpages: Database, Visões consolidadas, Por Departamento)
   - Tabelas mínimas (3 lookups + 4 operacionais)
   - Relations típicas (Objective → KR, KR → Initiatives multi)
   - Views recomendadas (Todos os OKRs, OKRs por Ciclo, Meus KRs, Initiatives Ativas)
   - Anti-patterns (tabela monstro, KR sem DRI, Pages flat)
4. Citar fonte para cada padrão.

## Output Format

```markdown
## Coda Patterns — Findings

### Estrutura de Pages
```
{árvore textual ou Mermaid}
```

### Tabelas mínimas
| Tabela | Tipo | Relations |
|---|---|---|
| ... | ... | ... |

### Views recomendadas
- {view}: {filtro/group-by}

### Anti-patterns
- {anti-pattern}: {por que é ruim}

### Fontes
- {URL}: {1 linha}
```

## Output Example

```markdown
## Coda Patterns — Findings

### Estrutura de Pages recomendada

```
Backoffice (page raiz — intro + navegação)
├── Database (subpages com tabelas base, sem filtro)
│   ├── Departamentos, Pessoas, Ciclos (lookups)
│   └── Objectives, Key Results, Initiatives, Tarefas (operacionais)
├── Visões consolidadas (views globais filtradas)
│   ├── Todos os OKRs
│   ├── OKRs por Ciclo
│   ├── Meus KRs
│   └── Initiatives Ativas
└── Por Departamento (subpage por dept, views filtradas)
```

### Tabelas mínimas

| Tabela | Tipo | Relations principais |
|---|---|---|
| Departamentos | Lookup | — |
| Pessoas | Lookup | Departamento (→ Departamentos) |
| Ciclos | Lookup | — |
| Objectives | Operacional | Departamento, Ciclo, DRI |
| Key Results | Operacional | Objective, DRI, Ciclo, Initiatives (multi) |
| Initiatives | Operacional | Key Results (multi), DRI, Status |
| Tarefas | Operacional (opc.) | Initiative, DRI |

### Views recomendadas
- Todos os OKRs: tabela Objectives, agrupado por Departamento
- OKRs por Ciclo: tabela Objectives, filtrado por Ciclo
- Meus KRs: tabela Key Results, filtrado por `DRI = User()`
- Initiatives Ativas: tabela Initiatives, filtrado por `Status != "Done"`

### Anti-patterns
- **Tabela monstro** (tudo em uma só): quebra views, impossibilita filtros
- **KR sem DRI**: vira lista de desejos, não OKR
- **Sem coluna Ciclo**: impossível filtrar por trimestre depois
- **Pages flat**: 6 departamentos viram caos visual

### Fontes
- coda.io/resources/guides/building-an-okr-doc-in-coda: template oficial Coda
- coda.io/blog/okrs/okr-cheat-sheet: 10 best practices de OKR doc design
- help.coda.io/hc/en-us/articles/360002702032-Relation-columns: relations entre tabelas
```

## Quality Criteria

- [ ] Estrutura de Pages descrita (raiz + 3 grupos de subpages).
- [ ] Tabela com pelo menos 7 tabelas mínimas (3 lookups + 4 operacionais).
- [ ] No mínimo 4 views recomendadas.
- [ ] No mínimo 3 anti-patterns listados.
- [ ] Pelo menos 2 fontes oficiais Coda citadas.

## Veto Conditions

Reject and redo if ANY are true:
1. Mais de 1 busca web realizada (orçamento estrito).
2. Pages flat (sem hierarquia) recomendada — viola anti-pattern conhecido.
3. Padrões sem fonte (URL) citada.
