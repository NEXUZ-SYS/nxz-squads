# Design — Coda Backoffice Nexuz

Vou criar a squad **nxz-coda-backoffice** com **5 agentes** e **13 steps** de pipeline (4 etapas de criação + 4 checkpoints + 1 fase prévia de Consolidação & Descoberta).

---

## Agentes (5)

### 1. 🧭 Lara Levantamento — Consolidadora & Descobridora de Processos
Lê o PDD de Vendas (run 2026-04-16) e os 5 docs de relacionamento, extrai entidades por departamento (OKRs, donos, ciclos, métricas) e conduz descoberta guiada com você para fechar os gaps dos 4 departamentos não mapeados (Marketing, Financeiro, Desenvolvimento, Suporte). Máximo 3-4 perguntas por departamento — sem sobrecarga.
**Tasks:** consolidate-from-existing-docs → identify-gaps → guided-discovery

### 2. 🔍 Renato Referencia — Pesquisador de OKR & Padrões Coda
Pesquisa focada (2-3 buscas máximas) sobre o framework OKR (Objective → KR → Initiative → Task) e padrões de docs Coda para backoffice/OKR. Entrega research-brief enxuto de 2 páginas.
**Tasks:** research-okr-framework → research-coda-patterns → compile-research-brief

### 3. 🏗️ Aline Arquitetura — Arquiteta do Schema Coda
Desenha o **Coda Schema Design Document**: hierarquia de Pages (Database + Visões consolidadas + Por Departamento), tabelas tipadas com relations (Departamentos, Pessoas, Ciclos, Objectives, KRs, Initiatives, Tarefas), Views por departamento/DRI/ciclo, e select options com cores. Inclui diagramas Mermaid (ER + Pages tree). **Não popula dados** — entrega só o esqueleto.
**Tasks:** design-pages-structure → design-tables-and-columns → design-views → generate-schema-doc

### 4. ⚙️ Carla Coda — Configuradora Coda (MCP)
Materializa o schema aprovado no Coda usando **exclusivamente** `mcp__claude_ai_Coda__*`. Cria Doc → Pages → Subpages → Lookups base (Departamentos/Pessoas/Ciclos) → Tabelas operacionais → Relations → Views. Loga cada operação com URI Coda. Idempotente (não duplica em reexecução).
**Tasks:** preflight-coda-mcp → create-doc-and-pages → create-tables-and-columns → create-views → log-configuration

### 5. ✅ Vera Veredito — Auditora de Configuração & Documentação
Audita o Doc real (via MCP read tools) contra o schema aprovado, classifica cada item (✅ conforme / ⚠️ divergente / ❌ ausente) e decide APROVAR ou REJEITAR (com loop de volta ao Configurador). Após aprovação, gera 3 docs finais: **user-guide.md** (como usar no dia a dia), **schema-reference.md** (referência técnica com URIs reais) e **maintenance-runbook.md** (como adicionar novo dept/ciclo/view).
**Tasks:** audit-doc-state → generate-audit-report → generate-user-documentation

---

## Pipeline (13 steps)

```
[1] checkpoint-config
       (confirmar Doc Coda alvo + MCP auth)
       ↓
[2] consolidate-processes (Lara, subagent)
       (lê PDD + 5 docs, extrai entidades)
       ↓
[3] checkpoint-discovery-gaps (Lara guia inline)
       (descoberta para Marketing, Financeiro, Dev, Suporte)
       ↓
[4] checkpoint-research-focus
       (foco da pesquisa OKR + Coda)
       ↓
[5] research-coda-okr (Renato, subagent)
       (research-brief.md)
       ↓
[6] checkpoint-approve-research
       ↓
[7] design-coda-schema (Aline, inline)
       (coda-schema-design.md + Mermaid ER + Mermaid Pages tree)
       ↓
[8] checkpoint-approve-schema
       ↓
[9] configure-coda (Carla, inline, MCP Coda)
       (cria Doc/Pages/Tables/Views — sem dados)
       ↓
[10] checkpoint-review-config
       ↓
[11] audit-configuration (Vera, subagent)
       (audit-report.md; on_reject → step 9)
       ↓
[12] generate-documentation (Vera, inline)
       (user-guide + schema-reference + maintenance-runbook)
       ↓
[13] checkpoint-final-approval
```

**Loops:** step 11 (audit) → on_reject → step 9 (reconfigurar)

---

## Formats

Não é squad de conteúdo — sem formats.

---

## Skills

- `web_search` (Renato)
- `web_fetch` (Renato)
- **`mcp__claude_ai_Coda`** (Carla + Vera) — obrigatória, exclusiva para Coda. Playwright é **proibido** nesta squad.

---

## Materiais de referência (consumidos em runtime)

- `squads/nxz-backoffice-processes/output/2026-04-16-165948/v6/process-design-document.md` — PDD Vendas
- `context/contexto do relacionamento/jornada-cliente-nxz-interna-v1.0.md`
- `context/contexto do relacionamento/jornada-cliente-nxz-externa-v1.0.md`
- `context/contexto do relacionamento/playbook-relacionamento-nxz-v1.1.md`
- `context/contexto do relacionamento/onboarding-checklist-cadencia-nxz-v1.0.md`
- `context/contexto do relacionamento/plano-implantacao-pipefy-nxz-v1.0.md`

## Artefatos gerados (em pipeline/data/)

- `consolidated-inventory.md` (Lara)
- `research-brief.md` (Renato)
- `coda-schema-design.md` (Aline)

## Saídas finais (em output/)

- `configuration-log.md` (Carla)
- `audit-report.md` (Vera)
- `user-guide.md`, `schema-reference.md`, `maintenance-runbook.md` (Vera)

---

## Decisões de design (YAGNI aplicado)

- **5 agentes** — papéis distintos sem redundância. Levantador e Researcher são responsabilidades diferentes (consolidar fontes internas vs pesquisar OKR externo). Architect e Configurator também: um desenha, outro executa via MCP.
- **Reviewer acumula audit + documentação final** — economiza um agente sem perder qualidade (mesmo perfil técnico-redator).
- **Levantador como subagent** com fase inline de descoberta (step 3) — o checkpoint guia o usuário, não o subagent.
- **Sem agente de design visual / template** — não é squad de conteúdo.
- **Sem Playwright** — regra explícita do usuário, MCP Coda cobre tudo.

---

## Arquivos para revisão

- `squads/nxz-coda-backoffice/_build/discovery.yaml` (input desta fase)
- `squads/nxz-coda-backoffice/_build/design.yaml` (este design, formato completo para Build)
- `squads/nxz-coda-backoffice/_build/design-summary.md` (este resumo)

**Tudo certo? Posso passar para a fase de Build?**
