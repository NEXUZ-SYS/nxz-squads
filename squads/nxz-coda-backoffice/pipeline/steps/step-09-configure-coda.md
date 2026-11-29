---
execution: inline
agent: squads/nxz-coda-backoffice/agents/configurator
inputFile: squads/nxz-coda-backoffice/output/coda-schema-design.md
outputFile: squads/nxz-coda-backoffice/output/configuration-log.md
required_skills:
  - mcp__claude_ai_Coda
  - playwright-cli
---

# Step 09: Configurar Coda via MCP

## Política de skills

Este step usa `mcp__claude_ai_Coda` como via **primária** — Doc, Pages, Tables,
Columns, Views, Select options. Política definida pelo usuário (run
2026-05-15-210006): **MCP primeiro**; se uma feature específica não existir no
MCP, é permitido usar **Playwright CLI** (contra o perfil de browser
persistente, nunca Playwright MCP) como último recurso, justificando o motivo
no configuration-log.

## Context Loading

Carregar antes de executar:
- `squads/nxz-coda-backoffice/output/coda-schema-design.md` — schema aprovado
- `squads/nxz-coda-backoffice/output/config.md` — Doc-alvo (criar novo vs existente)
- `squads/nxz-coda-backoffice/pipeline/data/anti-patterns.md` — erros a evitar
- `squads/nxz-coda-backoffice/pipeline/data/quality-criteria.md` — critérios do Configurador

## Instructions

### Process

1. **Executar task `preflight-coda-mcp`**:
   - Chamar `mcp__claude_ai_Coda__whoami` — confirmar autenticação.
   - Confirmar Doc-alvo (criar novo OU usar URL existente via `url_convert`).
   - **Sem `whoami` válido, abortar o step com erro explícito.**

2. **Executar task `create-doc-and-pages`** (Camadas 1 + 2):
   - Criar Doc (se necessário) — capturar `docUri`.
   - Criar Page raiz "Backoffice Nexuz".
   - Criar 3 Pages agrupadoras (Database, Visões Consolidadas, Por Departamento).
   - Criar 16 Subpages (7 em Database, 4 em Visões Consolidadas, 6 em Por Departamento).
   - Antes de cada create: `search` para idempotência.

3. **Executar task `create-tables-and-columns`** (Camadas 3 + 4 + 5):
   - Camada 3: Lookups (Departamentos, Pessoas, Ciclos) — 9 tabelas no total no schema v6.
   - Camada 4: Operacionais (Objectives, Key Results, Initiatives, Tarefas, Métricas, Check-ins) com relations para lookups.
   - Camada 5: Relations entre operacionais (KR.Initiatives multi, Objectives self-relation, KR.Métrica relacionada, Check-ins → KR/Métrica).
   - **Seed apenas das 3 lookups** (Departamentos, Pessoas, Ciclos) via `table_rows_manage`; tabelas operacionais ficam VAZIAS.

4. **Executar task `create-views`** (Camada 6):
   - 4 views globais + 12 views por departamento.
   - Se filtro `User()` não suportado: registrar Manual required + gerar `phase-views-manual-guide.md`.

5. **Executar task `log-configuration`**:
   - Consolidar tudo em `output/configuration-log.md`.
   - Calcular taxa de sucesso, listar manual-required.
   - Registrar quais operações usaram MCP e quais (se houver) usaram Playwright CLI de fallback, com justificativa.

### Regras de operação

- **Idempotência:** antes de criar qualquer coisa, checar se já existe via `search` ou `page_read`.
- **Nomes exatos** conforme `coda-schema-design.md` — não traduzir, não abreviar.
- **Log com timestamp** para cada operação (sucesso/falha/manual-required).
- **Falha → continuar:** uma operação falhada não aborta a camada. Log e segue.
- **Seed só nas lookups:** `table_rows_manage` cria select options + linhas das 3 lookups (Departamentos, Pessoas, Ciclos). Tabelas operacionais ficam VAZIAS.

## Output Format

```markdown
# Configuration Log — Coda Backoffice Nexuz

## Metadata
- Run ID: {id}, Timestamp: {ISO}, Doc URI: {uri}, Skill: mcp__claude_ai_Coda

## Pré-flight
- whoami: ✅ {user}@{workspace}

## Camada 1 — Doc
- ✅/❌ {detalhes}

## Camada 2 — Pages
{lista de 20 pages com URI}

## Camadas 3-5 — Tables, Columns, Relations
{lista de tabelas + colunas + select options}

## Camada 6 — Views
{lista de views ✅/⚠️}

## Manual required (se houver)

## Resumo
- Total: X operações, Sucesso: X (Y%), Manual: X, Falha: X
- Skills: mcp__claude_ai_Coda (primária) + Playwright CLI (fallback, se usado — ver detalhamento)
```

## Output Example

```markdown
# Configuration Log — Coda Backoffice Nexuz

## Metadata
- Run ID: 2026-05-15-1425
- Timestamp: 2026-05-15T14:25:00Z → 14:48:30Z (23 min)
- Doc URI: coda://docs/abc123
- Link web: https://coda.io/d/Backoffice-Nexuz_dabc123
- Skills: mcp__claude_ai_Coda (primária) + Playwright CLI (fallback, se usado — ver detalhamento)

## Pré-flight
- ✅ whoami: nexuz@nexuz.com.br (workspace: Nexuz)
- ✅ Doc-alvo: create-new

## Camada 1 — Doc
- ✅ document_create em 14:25:30Z → coda://docs/abc123

## Camada 2 — Pages
- ✅ 20/20 pages criadas (1 raiz + 3 agrupadoras + 16 subpages)

## Camadas 3-5 — Tables, Columns, Relations
- ✅ 7/7 tabelas, 38/38 colunas, 11 select options com cores
- `table_rows_manage` para criar rows: **NÃO CHAMADO** ✅

## Camada 6 — Views
- ✅ 3/4 views globais (Meus KRs: Manual required — filtro User())
- ✅ 12/12 views por departamento

## Manual required
1. View "Meus KRs": filtro DRI=User() — passos manuais em phase-views-manual-guide.md

## Resumo
- Total: 60 operações | Sucesso: 59 (98.3%) | Manual: 1 | Falha: 0
- Skills: mcp__claude_ai_Coda (primária) + Playwright CLI (fallback, se usado — ver detalhamento)
```

## Veto Conditions

Reject and redo if ANY are true:
1. Playwright CLI foi usado sem antes esgotar o MCP, ou sem justificativa logada.
2. `table_rows_manage` criou linhas em tabelas operacionais (operacionais devem ficar vazias).
3. `whoami` não foi executado antes dos creates.
4. Relations criadas antes da tabela alvo existir (viola ordem das camadas).
5. Nome de algum recurso diverge do schema (sem traduzir/abreviar).

## Quality Criteria

- [ ] Pré-flight (`whoami`) executado antes de qualquer create.
- [ ] Camadas criadas em ordem (Doc → Pages → Lookups → Operacionais → Relations → Views).
- [ ] Cada recurso tem URI Coda + link web logado.
- [ ] Tabelas operacionais vazias; seed feito só nas 3 lookups.
- [ ] Idempotência respeitada (search antes de criar).
- [ ] Falhas logadas com erro + fallback.
- [ ] MCP Coda foi a via primária; uso de Playwright CLI (se houver) está justificado no log.
