---
execution: subagent
agent: squads/nxz-coda-backoffice/agents/reviewer
inputFile: squads/nxz-coda-backoffice/output/configuration-log.md
outputFile: squads/nxz-coda-backoffice/output/audit-report.md
on_reject: 9
model_tier: powerful
---

# Step 11: Auditar configuração Coda

## Context Loading

Carregar antes de executar:
- `squads/nxz-coda-backoffice/output/configuration-log.md` — executado (URIs reais)
- `squads/nxz-coda-backoffice/output/coda-schema-design.md` — esperado
- `squads/nxz-coda-backoffice/pipeline/data/quality-criteria.md` — critérios do reviewer
- `squads/nxz-coda-backoffice/pipeline/data/anti-patterns.md`

## Instructions

### Process

1. **Executar task `audit-doc-state`**:
   - Para cada Page do schema: `mcp__claude_ai_Coda__page_read` com URI real → comparar nome.
   - Para cada Tabela: `table_columns_read` → comparar cada coluna (existe? tipo? relations? select options?).
   - Para cada View: `table_view_manage` em modo read → comparar filtro, group-by, sort.
   - Classificar cada item: ✅ conforme / ⚠️ divergente / ❌ ausente.
   - Cada ⚠️/❌ recebe `fix` com ação MCP corretiva concreta.

2. **Executar task `generate-audit-report`**:
   - Aplicar decisão: APROVAR se conformidade ≥ 90% **E** nenhum ❌ crítico; senão REJEITAR.
   - Item ❌ crítico: tabela obrigatória ausente, KR.DRI errado, view de departamento ausente.
   - Salvar em `output/audit-report.md` com decisão explícita.

3. Se decisão = REJEITAR: o pipeline runner aciona `on_reject: 9` (volta para Step 09 - configure-coda).

## Output Format

```markdown
# Audit Report — Coda Backoffice Nexuz

## Metadata
- Run audit: {timestamp}
- Conformidade global: X% (X/Y itens ✅)
- Decisão: APROVAR | REJEITAR

## Itens conformes (✅)
{lista agregada}

## Itens divergentes (⚠️)
{lista com fix + crítico/não-crítico}

## Itens ausentes (❌)
{lista com fix + crítico/não-crítico}

## Manual required (não bloqueante)
{lista}

## Decisão final
{justificativa 2-3 linhas}
```

## Output Example

```markdown
# Audit Report — Coda Backoffice Nexuz

## Metadata
- Run audit: 2026-05-15T15:10:00Z
- Conformidade global: 92% (46/50 itens ✅)
- Decisão: **APROVAR** (≥ 90% e nenhum ❌ crítico)

## Itens conformes (✅) — 46 itens
- Doc Backoffice Nexuz (coda://docs/abc123) ✅
- 20/20 Pages com nomes corretos
- Tabelas Departamentos, Pessoas, Ciclos, Objectives, Initiatives, Tarefas: conformes
- 3/4 views globais e 12/12 views por departamento conformes
- Select options com cores semânticas verificadas

## Itens divergentes (⚠️) — 2 itens
- ⚠️ Tabela Key Results - Coluna DRI: existe como Text, deveria ser Relation → Pessoas
  - Fix: `table_columns_manage` com type=Relation, target=tables/grid-pes
  - Crítico: SIM (KR sem DRI relacional viola regra OKR)

## Itens ausentes (❌) — 1 item
- ❌ Tabela Key Results - Coluna Initiatives (Relation multi): ausente
  - Fix: `table_columns_manage` para criar Relation multi → Initiatives
  - Crítico: NÃO (importante mas adicionável em re-run)

## Manual required (não bloqueante)
- View "Meus KRs" — filtro User() (documentado em phase-views-manual-guide.md)

## Decisão final

**APROVAR** com ressalvas. Conformidade em 92% (≥ 90%). Há 1 item ⚠️ crítico (KR.DRI) e 1 ❌ não-crítico (KR.Initiatives). Recomendação: rodar Configurador focado para corrigir os 2 itens OU corrigir manualmente via Coda web.
```

## Veto Conditions

Reject and redo if ANY are true:
1. Audit foi feito lendo APENAS o configuration-log, sem chamadas MCP reais ao Doc.
2. Algum recurso do schema ficou sem verificação.
3. Decisão APROVAR sem ter ≥ 90% conformidade.
4. Decisão APROVAR com ❌ crítico presente.
5. Algum ⚠️/❌ sem campo Fix preenchido.

## Quality Criteria

- [ ] Cada Page, Tabela, Coluna e View foi verificada via MCP real (não só log).
- [ ] Cada item tem classificação ✅/⚠️/❌.
- [ ] Cada ⚠️/❌ tem ação corretiva concreta.
- [ ] Decisão APROVAR/REJEITAR é explícita ao final.
- [ ] Conformidade global calculada em %.
- [ ] `on_reject: 9` ativa loop ao Configurador se REJEITAR.
