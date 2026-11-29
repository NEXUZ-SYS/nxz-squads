# Output Examples — Squad `nxz-coda-backoffice`

Exemplos completos para calibração de qualidade. Cada exemplo é uma saída
realista de um step específico da pipeline.

---

## Exemplo 1 — Inventário consolidado (Lara Levantamento)

> **Step 02-03** — `consolidated-inventory.md`

```markdown
# Inventário Consolidado — Backoffice Nexuz

## Departamento: Vendas
**Fonte:** PDD-NXZ-VENDAS-001 run 2026-04-16 (alta confiança)
**Responsável principal:** Time de Vendas (Comercial)
**Ciclo:** Mensal (forecast) + Trimestral (OKR)

### Processos
- Captação de leads (inbound + outbound)
- Qualificação BANT
- Demo / POC
- Negociação e fechamento
- Handoff para Implantação

### OKRs candidatos (a confirmar com líder)
- **O:** Acelerar aquisição previsível de novos clientes FS
- **KR1:** Atingir R$ X em MRR novo no trimestre
- **KR2:** Reduzir ciclo médio de venda para Y dias
- **KR3:** Manter taxa de conversão demo→fechamento ≥ Z%

### Métricas
- MRR novo, ciclo de venda, taxa de conversão por etapa, CAC

### Gaps remanescentes
- DRIs individuais por KR a definir no checkpoint de design
- Valor numérico de cada KR (X, Y, Z) a confirmar com líder de Vendas

---

## Departamento: Marketing
**Fonte:** Descoberta guiada (média confiança, validar no design)
**Responsável principal:** {resposta do usuário}
**Ciclo:** {resposta do usuário}

### Processos (a confirmar)
- {processo 1 — resposta do usuário}
- {processo 2 — resposta do usuário}

### OKRs candidatos
- {O/KR — esboço a partir das respostas}

### Métricas
- {KPI 1, KPI 2}

### Gaps remanescentes
- Plano de mídia / canais de aquisição não detalhados
- Integração com Vendas (handoff de MQL→SQL) a mapear
```

---

## Exemplo 2 — Coda Schema Design (Aline Arquitetura)

> **Step 07** — `coda-schema-design.md` (recorte parcial)

```markdown
# Coda Schema Design — Backoffice Nexuz

## Hierarquia de Pages (Mermaid)

\`\`\`mermaid
graph TD
  Root[Backoffice Nexuz] --> DB[Database]
  Root --> VC[Visões Consolidadas]
  Root --> PD[Por Departamento]

  DB --> Dep[Departamentos]
  DB --> Pes[Pessoas]
  DB --> Cic[Ciclos]
  DB --> Obj[Objectives]
  DB --> KR[Key Results]
  DB --> Ini[Initiatives]
  DB --> Tar[Tarefas]

  VC --> V1[Todos os OKRs]
  VC --> V2[OKRs por Ciclo]
  VC --> V3[Meus KRs]
  VC --> V4[Initiatives Ativas]

  PD --> D1[Vendas]
  PD --> D2[Relacionamento]
  PD --> D3[Marketing]
  PD --> D4[Financeiro]
  PD --> D5[Desenvolvimento]
  PD --> D6[Suporte]
\`\`\`

## ER (Mermaid)

\`\`\`mermaid
erDiagram
  Departamentos ||--o{ Pessoas : "tem"
  Departamentos ||--o{ Objectives : "responsável por"
  Ciclos ||--o{ Objectives : "vigente em"
  Objectives ||--o{ KeyResults : "mede via"
  Pessoas ||--o{ KeyResults : "DRI de"
  KeyResults }o--o{ Initiatives : "movimentado por"
  Initiatives ||--o{ Tarefas : "executado por"
\`\`\`

## Tabela: Key Results

**Propósito:** Resultados quantitativos que medem o progresso de cada Objective.

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| Nome | Text | Identificador do KR (ex: "MRR novo trimestre") |
| Objective | Relation → Objectives | Obrigatório (single) |
| DRI | Relation → Pessoas | Obrigatório (single-select) |
| Métrica | Text | Como se mede (ex: "R$ MRR adicionado") |
| Meta | Number | Valor-alvo do trimestre |
| Atual | Number | Valor atual (atualização semanal) |
| Progresso | Formula | `Atual / Meta * 100` (display: progress bar) |
| Status | Select | On Track / At Risk / Off Track |
| Ciclo | Relation → Ciclos | Obrigatório |
| Initiatives | Relation (multi) → Initiatives | Lista de alavancas |

**Select options (Status):**
- On Track (verde)
- At Risk (amarelo)
- Off Track (vermelho)
```

---

## Exemplo 3 — Configuration Log (Carla Coda)

> **Step 09** — `configuration-log.md`

```markdown
# Configuration Log — Coda Backoffice Nexuz
**Run:** 2026-05-15T14:25:00Z
**Doc:** Backoffice Nexuz (coda://docs/abc123)

## Pré-flight
- ✅ whoami: nexuz@nexuz.com.br (workspace: Nexuz)
- ✅ Doc-alvo confirmado: coda://docs/abc123 (criado neste run)

## Camada 1 — Doc
- ✅ document_create em 2026-05-15T14:25:30Z
  - URI: coda://docs/abc123
  - Link: https://coda.io/d/Backoffice-Nexuz_dabc123

## Camada 2 — Pages
- ✅ Backoffice Nexuz (page raiz) — coda://docs/abc123/pages/pg-root
- ✅ Database (subpage) — coda://docs/abc123/pages/pg-db
- ✅ Visões Consolidadas — coda://docs/abc123/pages/pg-vc
- ✅ Por Departamento — coda://docs/abc123/pages/pg-pd
- ✅ Vendas (subpage de Por Departamento) — coda://docs/abc123/pages/pg-vendas

## Camada 3 — Lookups
- ✅ Tabela Departamentos — coda://docs/abc123/tables/grid-dep
- ✅ Tabela Pessoas — coda://docs/abc123/tables/grid-pes
- ✅ Tabela Ciclos — coda://docs/abc123/tables/grid-cic

## Camada 4 — Operacionais
### Tabela: Key Results
- ✅ Criada via table_create em 2026-05-15T14:32:10Z
- URI: coda://docs/abc123/tables/grid-kr
- Colunas (10): ✅ todas via table_columns_manage
  - Nome (Text) ✅
  - Objective (Relation → Objectives) ✅
  - DRI (Relation → Pessoas, single) ✅
  - Métrica (Text) ✅
  - Meta (Number) ✅
  - Atual (Number) ✅
  - Progresso (Formula: Atual/Meta*100) ✅
  - Status (Select: On Track / At Risk / Off Track) ✅
  - Ciclo (Relation → Ciclos) ✅
  - Initiatives (Relation multi → Initiatives) ✅

## Camada 6 — Views
- ✅ Todos os OKRs — table_view_manage em 2026-05-15T14:45:11Z
- ⚠️ View "Meus KRs": currentUser() filter não suportado via MCP neste tier
  - Fallback: guia manual em phase-views-manual-guide.md

## Resumo
- Total operações: 47
- Sucesso: 45 (95.7%)
- Manual required: 2
- Falha crítica: 0
- Skills: mcp__claude_ai_Coda (primária) — Playwright CLI não foi necessário neste run
```

---

## Exemplo 4 — Audit Report (Vera Veredito)

> **Step 11** — `audit-report.md` (recorte com divergência)

```markdown
# Audit Report — Coda Backoffice Nexuz
**Run audit:** 2026-05-15T15:10:00Z
**Conformidade global:** 92% (46/50 itens ✅)
**Decisão:** APROVAR (≥ 90% e nenhum ❌ crítico)

## Tabela: Key Results
- ✅ Tabela existe (coda://docs/abc123/tables/grid-kr)
- ✅ Coluna Nome (Text)
- ✅ Coluna Objective (Relation → Objectives)
- ⚠️ Coluna DRI: existe MAS é Text, deveria ser Relation → Pessoas
  - **Ação corretiva:** `table_columns_manage` para mudar tipo OU recriar coluna como Relation
- ✅ Coluna Métrica (Text)
- ✅ Coluna Meta (Number)
- ✅ Coluna Atual (Number)
- ✅ Coluna Progresso (Formula)
- ✅ Coluna Status (Select)
- ✅ Coluna Ciclo (Relation → Ciclos)
- ❌ Coluna Initiatives (Relation multi): AUSENTE
  - **Ação corretiva:** `table_columns_manage` para criar Relation multi-select → Initiatives
- ✅ Select options Status: On Track / At Risk / Off Track conferidos

**Score parcial KR:** 8/10 colunas conformes (80%)
**Item crítico:** Coluna Initiatives ausente → reportar mas não bloqueia (audit ≥ 90% global)
```
