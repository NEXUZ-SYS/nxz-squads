---
task: "Gerar audit-report.md"
order: 2
input: |
  - audit_findings: Output da task 1
output: |
  - audit_report: squads/nxz-coda-backoffice/output/audit-report.md com decisão APROVAR/REJEITAR
---

# Gerar audit-report.md

Materializa os findings da task 1 em um relatório formatado, com decisão
binária APROVAR/REJEITAR baseada em conformidade ≥ 90% e zero ❌ críticos.

## Process

1. Carregar `audit_findings` (output da task 1).
2. Estruturar o relatório:
   - Metadata (run audit, conformidade global, decisão)
   - Itens conformes (✅) — resumo agregado por tabela
   - Itens divergentes (⚠️) — listados com fix
   - Itens ausentes (❌) — listados com fix e classificados como crítico/não-crítico
   - Manual required — listados (não bloqueantes para audit)
   - Decisão final
3. Aplicar critério de decisão:
   - **APROVAR** se: conformidade ≥ 90% **E** nenhum ❌ crítico.
   - **REJEITAR** caso contrário (volta para Configurador via `on_reject` do step 11).
4. Item ❌ é "crítico" se:
   - É uma tabela obrigatória (Departamentos, Pessoas, Ciclos, Objectives, Key Results, Initiatives).
   - É a coluna DRI dos KRs (regra: KR sem DRI é bloqueante).
   - É uma view de departamento (cada dept precisa das suas 2 views).
5. Salvar em `squads/nxz-coda-backoffice/output/audit-report.md`.

## Output Format

```markdown
# Audit Report — Coda Backoffice Nexuz

## Metadata
- Run audit: {timestamp}
- Conformidade global: X%
- Decisão: **APROVAR** | **REJEITAR**

## Itens conformes (✅)
{lista agregada}

## Itens divergentes (⚠️)
{lista com fix}

## Itens ausentes (❌)
{lista com fix + crítico/não-crítico}

## Manual required
{lista — não bloqueante}

## Decisão final
{justificativa em 2-3 linhas}
```

## Output Example

```markdown
# Audit Report — Coda Backoffice Nexuz

## Metadata
- Run audit: 2026-05-15T15:10:00Z
- Conformidade global: 92% (46/50 itens ✅)
- Decisão: **APROVAR** (≥ 90% e nenhum ❌ crítico)

## Itens conformes (✅) — 46 itens
- ✅ Doc Backoffice Nexuz (coda://docs/abc123)
- ✅ 20/20 Pages criadas com nomes corretos
- ✅ Tabela Departamentos (3 colunas conferidas)
- ✅ Tabela Pessoas (3 colunas conferidas)
- ✅ Tabela Ciclos (4 colunas + 3 select options de Status)
- ✅ Tabela Objectives (6 colunas conferidas; Departamento, Ciclo, DRI todos como Relation)
- ✅ Tabela Initiatives (5 colunas; Status com 4 select options corretos)
- ✅ Tabela Tarefas (5 colunas)
- ✅ 3/4 views globais (Todos os OKRs, OKRs por Ciclo, Initiatives Ativas)
- ✅ 12/12 views por departamento

## Itens divergentes (⚠️) — 2 itens
- ⚠️ Tabela Key Results - Coluna DRI: existe como Text, deveria ser Relation → Pessoas
  - **Fix:** `table_columns_manage` com `columnUri=col-dri`, `type=Relation`, `target=tables/grid-pes`, `cardinality=single`. Se não suportar mudança in-place, recriar coluna.
  - **Crítico:** SIM (KR sem DRI relacional viola regra de OKR canônico)

## Itens ausentes (❌) — 1 item
- ❌ Tabela Key Results - Coluna Initiatives (Relation multi): AUSENTE
  - **Fix:** `table_columns_manage` com `tableUri=grid-kr` para criar coluna Relation multi-select target=`tables/grid-ini`.
  - **Crítico:** NÃO (coluna importante mas não bloqueante — pode ser adicionada em re-run)

## Manual required (não bloqueante para audit)
- View "Meus KRs": currentUser() filter não suportado via MCP. Guia em `output/phase-views-manual-guide.md`.

## Decisão final

**APROVAR** com ressalvas.

Conformidade global em 92% supera o threshold de 90%. Há 1 item ⚠️ crítico (KR.DRI como Text em vez de Relation), mas é corrigível em re-run focado. O item ❌ (KR.Initiatives ausente) é importante mas não bloqueante. A view "Meus KRs" exige passo manual (documentado).

Recomendação: o usuário pode optar por:
- **Opção A:** APROVAR como está e corrigir os 2 itens manualmente.
- **Opção B:** REJEITAR para re-rodar o Configurador focado nos 2 itens (loop via on_reject).
```

Cenário REJEITAR:

```markdown
## Decisão final

**REJEITAR** — voltar para Configurador (step 09).

Conformidade em 78% (< 90%) com 3 itens ❌ críticos:
- Tabela Initiatives ausente (bloqueante: KRs perdem alavancas).
- Coluna Ciclo ausente em Objectives (bloqueante: não filtra por trimestre).
- View "OKRs de Suporte" ausente (Suporte não vê seus próprios OKRs).

Re-rodando o Configurador apenas com foco nesses 3 itens.
```

## Quality Criteria

- [ ] Metadata com timestamp, conformidade %, decisão binária.
- [ ] Itens conformes listados (mesmo que agregados por tabela).
- [ ] Cada ⚠️/❌ tem `Fix` e classificação `Crítico`.
- [ ] Decisão final tem justificativa em 2-3 linhas.
- [ ] Critério aplicado corretamente (≥ 90% **E** nenhum ❌ crítico).

## Veto Conditions

Reject and redo if ANY are true:
1. Decisão APROVAR sem ter ≥ 90% conformidade.
2. Decisão APROVAR com ❌ crítico presente.
3. Algum ⚠️/❌ sem campo Fix.
