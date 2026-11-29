# Domain Framework — Modelagem de OKR/Backoffice em Coda

Este framework é a metodologia operacional usada pela squad `nxz-coda-backoffice`
para modelar o backoffice corporativo da Nexuz no Coda. Combina a hierarquia
canônica de OKRs com as primitivas do Coda (Doc, Pages, Tables, Columns, Views).

---

## Princípios operacionais

1. **Modelagem antes de execução.** Schema completo (Pages + Tables + Columns + Views) é desenhado e aprovado antes de qualquer chamada MCP de criação.
2. **Operacionais vazias, lookups semeadas.** A squad entrega as tabelas operacionais (Objectives/KR/Initiatives/Tarefas/Métricas/Check-ins) vazias; as 3 lookups (Departamentos, Pessoas, Ciclos) são semeadas no run de configuração. O povoamento de OKRs/metas é do time da Nexuz.
3. **Camadas de dependência.** Lookup tables (Departamentos, Pessoas, Ciclos) são criadas antes das operacionais; relations vêm depois das tabelas alvo existirem.
4. **Idempotência sempre.** Antes de criar qualquer recurso, checar existência via MCP (`search`, `page_read`, `document_read`).
5. **Fontes diferenciadas.** Inputs do PDD e docs de relacionamento são *alta confiança*; descoberta guiada é *média confiança a validar no design*.
6. **MCP Coda primeiro.** O MCP é a via primária; quando uma feature não existe no MCP, o fallback é Playwright CLI (justificado no log) ou, se nem isso for viável, "Manual required" no audit.

---

## Fases da metodologia

### Fase 1 — Consolidação dos processos existentes
- Ler o **PDD-NXZ-VENDAS-001** (`squads/nxz-backoffice-processes/output/2026-04-16-165948/v6/process-design-document.md`).
- Ler os 5 docs de relacionamento em `context/contexto do relacionamento/`.
- Extrair, por departamento já mapeado:
  - Processos principais (nome + descrição de 1 linha).
  - OKRs/metas explícitos ou inferíveis.
  - Responsáveis (donos por etapa).
  - Métricas/KPIs citados.
  - Ciclos (mensal, trimestral, anual).
- Marcar cada entrada com **Fonte** (PDD / doc / inferência).

### Fase 2 — Identificação de gaps
- Comparar inventário com os 6 departamentos esperados (Vendas, Relacionamento, Marketing, Financeiro, Desenvolvimento, Suporte).
- Listar os 4 departamentos sem mapeamento.
- Listar gaps em Vendas/Relacionamento (DRIs ausentes, métricas operacionais soltas).

### Fase 3 — Descoberta guiada
- Para cada departamento ausente, preparar pacote de **3-4 perguntas focadas** (nunca mais):
  1. Quais são os 2-3 processos principais do departamento?
  2. Quais OKRs ou metas estão em vigor?
  3. Quem é o líder/DRI principal?
  4. Quais métricas-chave o departamento acompanha?
- Coletar via `AskUserQuestion` em batch (uma troca por departamento sempre que possível).
- Consolidar tudo em `consolidated-inventory.md` (uma seção por departamento, mesmas subseções).

### Fase 4 — Research focused
- Limitar a **2-3 buscas web no máximo**.
- Extrair apenas: hierarquia OKR, padrão de pages, padrão de relations entre tabelas, anti-patterns.
- Compilar `research-brief.md` (≤ 2 páginas, denso, sem floreio).

### Fase 5 — Design do schema Coda
- Page raiz "Backoffice Nexuz" + 3 grupos de subpages (Database, Visões consolidadas, Por Departamento).
- Cada tabela: nome, propósito, lista de colunas (com tipo Coda), relations, select options.
- Cada view: tabela-fonte, tipo (Table/Board/Timeline), filtros, group-by, sort, colunas visíveis.
- Gerar diagramas Mermaid: **ER** (tabelas e relations) + **Pages tree** (hierarquia).
- Salvar em `coda-schema-design.md`.

### Fase 6 — Configuração via MCP Coda
- **Pré-flight obrigatório:** `mcp__claude_ai_Coda__whoami` + confirmar Doc-alvo.
- **Camadas (respeitar ordem):**
  1. Doc (`document_create` se necessário).
  2. Pages + Subpages (`page_create` recursivo, respeitando `parentPageId`).
  3. Tabelas LOOKUP base (Departamentos, Pessoas, Ciclos) — sem relations.
  4. Tabelas operacionais (Objectives, KR, Initiatives, Tarefas) — com relations para lookups.
  5. Colunas com relations entre operacionais (KR → Initiatives multi).
  6. Views (`table_view_manage`) por departamento, DRI e ciclo.
- **Log por operação:** nome, tipo, URI Coda, link web (via `url_convert encode`), timestamp.
- **Falha → continuar:** registrar erro + ação corretiva sugerida; nunca abortar a camada.
- **Nunca chamar `table_rows_manage` para inserir linhas** — apenas select options.

### Fase 7 — Auditoria de conformidade
- Para cada Page/Table/View esperada, ler estado real via MCP (`page_read`, `table_columns_read`, `table_view_manage` read).
- Classificar cada item: **✅ conforme / ⚠️ divergente / ❌ ausente**.
- Cada ⚠️/❌ recebe **ação corretiva concreta** (qual MCP tool chamar).
- Decisão final:
  - **Conformidade ≥ 90% e nenhum ❌ crítico** → APROVAR (segue para documentação).
  - **Caso contrário** → REJEITAR (volta para Configuradora via `on_reject`).

### Fase 8 — Documentação para o time
- `user-guide.md` — como usar o Doc no dia a dia (criar Objective, atualizar KR, ver dashboard por dept).
- `schema-reference.md` — referência técnica (espelho do design + URIs reais).
- `maintenance-runbook.md` — como adicionar novo departamento, novo ciclo, ajustar view.

---

## Decisões padrão (defaults)

| Decisão | Default | Motivo |
|---|---|---|
| Ciclo padrão | Trimestral | OKR canônico |
| Tarefas no Coda? | Não (opcional) | Backoffice corporativo usa ferramenta externa (ClickUp/Trello) |
| DRI | Single-select Relation → Pessoas | Apenas 1 dono por KR |
| Status de KR | 3 opções (On/At Risk/Off) | Doerr canônico |
| Status de Initiative | 4 opções (Not Started / In Progress / Blocked / Done) | Operacional |
| Idioma das tabelas | Português | Padrão Nexuz |
