---
task: "Criar Views"
order: 4
input: |
  - tables_created: Output da task 3
  - coda_schema_design: output/coda-schema-design.md (seção Views)
output: |
  - views_created: Lista de views criadas com URI + status (success / manual-required)
---

# Criar Views

Materializa as views (globais + por departamento) via `table_view_manage`.
Se alguma view depende de feature não suportada pelo MCP (ex: `currentUser()`),
registra "Manual required" e gera entrada em `phase-views-manual-guide.md`.

## Process

1. Criar 4 views globais (em "Visões Consolidadas"):
   - Todos os OKRs (tabela Objectives, group-by Departamento)
   - OKRs por Ciclo (tabela Objectives, filtro Ciclo.Status = "Vigente")
   - Meus KRs (tabela Key Results, filtro DRI = User()) — ⚠️ fallback manual provável
   - Initiatives Ativas (tabela Initiatives, Board agrupado por Status, filtro Status != "Done")
2. Para cada departamento (6), criar 2 views na subpage do dept:
   - OKRs de {Dept}: tabela Objectives, filtro Departamento = "{Dept}", group-by Ciclo
   - KRs de {Dept}: tabela Key Results, filtro Objective.Departamento = "{Dept}", group-by Objective
3. Se `table_view_manage` falhar para alguma view (ex: filtro User() não suportado):
   - Registrar ❌ no log com erro literal do MCP
   - Gerar entrada em `output/phase-views-manual-guide.md` com passos manuais
   - Continuar para próxima view
4. Cada view criada: registrar URI + link.

## Output Format

```markdown
## Camada 6 — Views

### Views globais
- ✅/⚠️ {nome} ({uri}) — {tipo} | filtro: {expr} | group-by: {col}

### Views por departamento
#### {Dept}
- ✅/⚠️ OKRs de {Dept} ({uri})
- ✅/⚠️ KRs de {Dept} ({uri})
```

## Output Example

```markdown
## Camada 6 — Views

### Views globais

- ✅ Todos os OKRs — coda://docs/abc123/tables/grid-obj/views/view-todos
  - Tipo: Table | group-by: Departamento | sort: Ciclo desc, Nome asc
- ✅ OKRs por Ciclo — coda://docs/abc123/tables/grid-obj/views/view-ciclo
  - Filtro: Ciclo.Status = "Vigente" | group-by: Departamento
- ⚠️ Meus KRs — Manual required
  - Erro: "currentUser() formula filter not supported via MCP in this tier"
  - Fallback: guia em output/phase-views-manual-guide.md (passos para criar via web)
- ✅ Initiatives Ativas — coda://docs/abc123/tables/grid-ini/views/view-init
  - Tipo: Board | group-by: Status | filtro: Status != "Done"

### Views por departamento

#### Vendas
- ✅ OKRs de Vendas — coda://docs/abc123/tables/grid-obj/views/view-vendas-obj
  - Filtro: Departamento = "Vendas"
- ✅ KRs de Vendas — coda://docs/abc123/tables/grid-kr/views/view-vendas-kr
  - Filtro: Objective.Departamento = "Vendas"

#### Relacionamento
- ✅ OKRs de Relacionamento — coda://docs/abc123/.../view-relac-obj
- ✅ KRs de Relacionamento — coda://docs/abc123/.../view-relac-kr

#### Marketing
- ✅ OKRs de Marketing — ...
- ✅ KRs de Marketing — ...

(... repetir para Financeiro, Desenvolvimento, Suporte ...)

## Resumo
- Views globais: 3/4 criadas + 1 manual-required (Meus KRs)
- Views por departamento: 12/12 criadas (6 deps × 2 views)
- Total: 15/16 ✅, 1 ⚠️ Manual required
- Guia manual gerado: output/phase-views-manual-guide.md
```

## Quality Criteria

- [ ] 4 views globais tentadas (3 criadas + 1 possivelmente manual-required).
- [ ] 12 views por departamento criadas (2 × 6 deps).
- [ ] Cada view criada tem URI + tipo + filtro logados.
- [ ] Views que falharam têm fallback em `phase-views-manual-guide.md`.
- [ ] Cada departamento tem suas 2 views completas.

## Veto Conditions

Reject and redo if ANY are true:
1. Algum departamento ficou sem suas 2 views (sem fallback manual também).
2. Falha em uma view derrubou criação das demais (deveria ser "log e segue").
3. Manual required não gerou entrada no `phase-views-manual-guide.md`.
