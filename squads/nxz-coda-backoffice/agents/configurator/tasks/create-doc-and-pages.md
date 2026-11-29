---
task: "Criar Doc + Pages e Subpages"
order: 2
input: |
  - preflight_result: Output da task 1
  - coda_schema_design: output/coda-schema-design.md (seção Pages structure)
output: |
  - pages_created: Lista de pages criadas com URI e link web
---

# Criar Doc + Pages e Subpages

Materializa a hierarquia de Pages: cria o Doc (se necessário) e cada Page +
Subpage respeitando `parentPageId`. Idempotente — checa existência antes de
criar.

## Process

1. Se `preflight.doc_target.mode == "create-new"`: chamar `mcp__claude_ai_Coda__document_create` com nome "Backoffice Nexuz". Capturar `docUri` e `browserLink`.
2. Criar Page raiz "Backoffice Nexuz" (`page_create` com `parentPageId: null`).
3. Criar 3 Pages agrupadoras (filhas do raiz): Database, Visões Consolidadas, Por Departamento.
4. Criar Subpages de Database: Departamentos, Pessoas, Ciclos, Objectives, Key Results, Initiatives, Tarefas.
5. Criar Subpages de Visões Consolidadas: Todos os OKRs, OKRs por Ciclo, Meus KRs, Initiatives Ativas.
6. Criar Subpages de Por Departamento: Vendas, Relacionamento, Marketing, Financeiro, Desenvolvimento, Suporte.
7. **Antes de cada `page_create`**: chamar `mcp__claude_ai_Coda__search` para checar se já existe (idempotência).
8. Para cada page criada: registrar URI Coda + link web (via `url_convert encode`).

## Output Format

```markdown
## Camada 2 — Pages
- ✅ Backoffice Nexuz (raiz) — coda://docs/{docId}/pages/{pageId}
  - Link: https://coda.io/d/...
- ✅ Database (filha de raiz) — coda://...
...
```

## Output Example

```markdown
## Camada 1 — Doc
- ✅ document_create em 2026-05-15T14:25:30Z
  - URI: coda://docs/abc123
  - Link: https://coda.io/d/Backoffice-Nexuz_dabc123

## Camada 2 — Pages
- ✅ Backoffice Nexuz (raiz) — coda://docs/abc123/pages/pg-root
  - Link: https://coda.io/d/Backoffice-Nexuz_dabc123#Backoffice-Nexuz_suroot
- ✅ Database (filha de raiz) — coda://docs/abc123/pages/pg-db
- ✅ Visões Consolidadas (filha de raiz) — coda://docs/abc123/pages/pg-vc
- ✅ Por Departamento (filha de raiz) — coda://docs/abc123/pages/pg-pd

### Subpages de Database
- ✅ Departamentos — coda://docs/abc123/pages/pg-dep
- ✅ Pessoas — coda://docs/abc123/pages/pg-pes
- ✅ Ciclos — coda://docs/abc123/pages/pg-cic
- ✅ Objectives — coda://docs/abc123/pages/pg-obj
- ✅ Key Results — coda://docs/abc123/pages/pg-kr
- ✅ Initiatives — coda://docs/abc123/pages/pg-ini
- ✅ Tarefas — coda://docs/abc123/pages/pg-tar

### Subpages de Visões Consolidadas
- ✅ Todos os OKRs — coda://docs/abc123/pages/pg-todos
- ✅ OKRs por Ciclo — coda://docs/abc123/pages/pg-ciclo
- ✅ Meus KRs — coda://docs/abc123/pages/pg-meus
- ✅ Initiatives Ativas — coda://docs/abc123/pages/pg-init

### Subpages de Por Departamento
- ✅ Vendas — coda://docs/abc123/pages/pg-vendas
- ✅ Relacionamento — coda://docs/abc123/pages/pg-relac
- ✅ Marketing — coda://docs/abc123/pages/pg-mkt
- ✅ Financeiro — coda://docs/abc123/pages/pg-fin
- ✅ Desenvolvimento — coda://docs/abc123/pages/pg-dev
- ✅ Suporte — coda://docs/abc123/pages/pg-sup

## Resumo da camada
- Pages criadas: 20 (1 raiz + 3 agrupadoras + 16 subpages)
- Idempotência: nenhuma duplicação detectada via search
- Falhas: 0
```

## Quality Criteria

- [ ] Doc criado/identificado com URI capturado.
- [ ] 20 pages criadas (1 raiz + 3 agrupadoras + 7 Database + 4 VC + 6 Por Dept).
- [ ] Cada page com URI + link web logado.
- [ ] Hierarquia respeitada (parentPageId correto em cada page_create).
- [ ] Idempotência: search executado antes de cada create.

## Veto Conditions

Reject and redo if ANY are true:
1. Page criada fora da hierarquia esperada (parentPageId errado).
2. Doc não foi criado/identificado antes das pages.
3. Ausência de URI para alguma page criada.
