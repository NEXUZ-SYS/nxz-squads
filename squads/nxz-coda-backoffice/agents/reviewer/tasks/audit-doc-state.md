---
task: "Auditar estado real do Doc Coda"
order: 1
input: |
  - coda_schema_design: output/coda-schema-design.md (esperado)
  - configuration_log: output/configuration-log.md (executado)
output: |
  - audit_findings: Lista item-a-item com classificação ✅/⚠️/❌ + ação corretiva
---

# Auditar estado real do Doc Coda

Compara o schema design (esperado) com o estado real do Doc Coda (lido via
MCP). Cada Page/Table/Column/View recebe classificação tripartite + ação
corretiva concreta se ⚠️ ou ❌.

## Process

1. Carregar `coda-schema-design.md` (esperado) e `configuration-log.md` (executado — para pegar URIs reais).
2. Para cada Page do schema:
   - Chamar `mcp__claude_ai_Coda__page_read` com o URI real.
   - Verificar: existe? nome bate?
3. Para cada Tabela do schema:
   - Chamar `mcp__claude_ai_Coda__table_columns_read` com o URI real.
   - Verificar cada coluna: existe? tipo correto? relations corretas? select options conferem (nome + cor)?
4. Para cada View do schema:
   - Ler estado da view (via `table_view_manage` em modo read).
   - Verificar: filtro correto? group-by? sort?
5. Classificar cada item:
   - **✅ conforme**: existe e bate com o schema.
   - **⚠️ divergente**: existe mas com diferença (ex: tipo de coluna errado).
   - **❌ ausente**: esperado pelo schema mas não existe no Doc.
6. Para cada ⚠️/❌: escrever **ação corretiva** específica (qual MCP tool chamar, com quais args).

## Output Format

```yaml
audit_findings:
  - resource: "Page Database"
    uri: "coda://..."
    status: ok | divergent | missing
    expected: "..."
    actual: "..."
    fix: "..."  # ação corretiva se divergent/missing
  - resource: "Tabela Key Results - Coluna DRI"
    ...
```

## Output Example

```yaml
audit_findings:
  - resource: "Page Backoffice Nexuz (raiz)"
    uri: "coda://docs/abc123/pages/pg-root"
    status: ok
    expected: "Backoffice Nexuz"
    actual: "Backoffice Nexuz"
    fix: null

  - resource: "Tabela Key Results"
    uri: "coda://docs/abc123/tables/grid-kr"
    status: ok
    expected: "Tabela criada"
    actual: "Tabela existe via table_columns_read"
    fix: null

  - resource: "Tabela Key Results - Coluna DRI"
    uri: "coda://docs/abc123/tables/grid-kr/columns/col-dri"
    status: divergent
    expected: "Relation → Pessoas (single, obrigatório)"
    actual: "Text (não-relation)"
    fix: "Chamar table_columns_manage com columnUri=col-dri e type=Relation, target=tables/grid-pes, cardinality=single. Idealmente recriar a coluna se mudança de tipo não for suportada in-place."

  - resource: "Tabela Key Results - Coluna Initiatives"
    uri: null
    status: missing
    expected: "Relation multi → Initiatives"
    actual: "Coluna ausente"
    fix: "Chamar table_columns_manage com tableUri=grid-kr para criar Relation multi-select target=tables/grid-ini."

  - resource: "View Meus KRs"
    uri: "manual-required"
    status: divergent
    expected: "View criada com filtro DRI=User()"
    actual: "View não criada via MCP (Manual required no log)"
    fix: "Conforme phase-views-manual-guide.md — usuário precisa criar manualmente via Coda web. Não-bloqueante para audit."

  - resource: "Tabela Departamentos - Coluna Líder"
    uri: "coda://docs/abc123/tables/grid-dep/columns/col-lider"
    status: ok
    expected: "Relation → Pessoas"
    actual: "Relation → Pessoas"
    fix: null

# (... continuar para TODAS as tabelas, colunas e views ...)

summary:
  total_items: 50
  ok: 46
  divergent: 2
  missing: 1
  manual_required: 1
  conformidade_global: 92%
```

## Quality Criteria

- [ ] Cada Page do schema foi verificada via MCP real (não só log).
- [ ] Cada Tabela e cada Coluna foi verificada via MCP real.
- [ ] Cada View foi verificada via MCP real (ou marcada como manual-required).
- [ ] Cada item tem status (ok / divergent / missing) explícito.
- [ ] Cada ⚠️/❌ tem `fix` com ação corretiva concreta.
- [ ] Summary calcula `conformidade_global` em %.

## Veto Conditions

Reject and redo if ANY are true:
1. Audit foi feito lendo APENAS o configuration-log, sem chamadas MCP reais.
2. Algum recurso do schema ficou sem verificação.
3. Há ⚠️/❌ sem campo `fix` preenchido.
