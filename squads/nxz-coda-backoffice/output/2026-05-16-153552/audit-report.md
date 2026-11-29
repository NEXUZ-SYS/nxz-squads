# Audit Report — Coda Backoffice Nexuz

## Metadata
- Run audit: 2026-05-16T16:05:00Z
- Doc auditado: `coda://docs/pBbkmJdY6o` ("Backoffice Nexuz")
- Auditora: Vera Veredito ✅ (Step 11)
- Método: leitura de estado real via MCP Coda — `document_read` (24 páginas) + `table_columns_read` (9 tabelas-base, `include: formats,views`) + `page_read` (10 subpages de views: 6 globais + 4 departamentos cobrindo as 22 views, com filtros e group-by reais).
- Conformidade global: **96% (52/54 itens ✅)**
- Decisão: **APROVAR**

## Escopo verificado (contagem)
| Categoria | Esperado (v6) | Verificado | ✅ | ⚠️ | ❌ |
|---|---|---|---|---|---|
| Páginas (1 raiz + 3 grupos + 20 subpages) | 24 | 24 | 24 | 0 | 0 |
| Tabelas-base | 9 | 9 | 9 | 0 | 0 |
| Colunas (tabelas-base) | 71 | 71 | 71 | 0 | 0 |
| Views | 22 | 22 | 20 | 2 | 0 |
| **Total itens auditados (agregado)** | — | — | **52** | **2** | **0** |

> Nota de método: os 71 itens-coluna foram auditados mas computados de forma agregada por tabela (9 itens ✅) no índice de conformidade global, para não diluir o peso de itens estruturais; nenhuma coluna individual divergiu.

## Itens conformes (✅)

### Páginas — 24/24 ✅
- Raiz: **Backoffice Nexuz** (`section-ddATYfwH5b`).
- Grupos: **Database** (`section-feBfSeNwPw`), **Visões Consolidadas** (`section-QLPubf8dw9`), **Por Departamento** (`section-l-mAtrrj9q`) — todos com `parentPageUri` = raiz. ✅
- 9 subpages Database (Departamentos, Pessoas, Ciclos, Objectives, Key Results, Initiatives, Tarefas, Métricas, Check-ins) — `parentPageUri` = Database. ✅
- 6 subpages Visões Consolidadas (Todos os OKRs, OKRs por Ciclo, Meus KRs, Initiatives Ativas, Painel de Saúde Geral, Pendências de Validação) — `parentPageUri` = Visões Consolidadas. ✅
- 5 subpages Por Departamento (Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento) — `parentPageUri` = Por Departamento. ✅
- Hierarquia e nomenclatura conferem 100% com o schema v6, seção 2.

### Tabelas lookup (semeadas) — 3/3 ✅
- **Departamentos** (`grid-ObteT2wEFt`) — 6 colunas; rowCount=5 (seed correto). Nome (text/PK), Status de validação (sl: Validado/A validar), Data de validação (dp), Cor (sl: 5 cores), Líder (lookup→grid-Yt12X028Ou/Pessoas), Validado por (lookup→Pessoas). ✅
- **Pessoas** (`grid-Yt12X028Ou`) — 5 colunas; rowCount=7 (seed correto). Nome, Papel, Status (sl: Ativo/A definir/Em transição), Email (email), Departamento (lookup→Departamentos). ✅
- **Ciclos** (`grid-r4P_XYZudy`) — 5 colunas; rowCount=3 (seed correto). Nome, Tipo (sl: Mensal/Trimestral/Anual), Início (dp), Fim (dp), Vigente (formula `And([Início] <= Today(), Fim >= Today())`, isWritable=false). ✅

### Tabelas operacionais (VAZIAS) — 5/5 ✅
- **Objectives** (`grid-sSxwxFPMw3`) — 10 colunas; rowCount=0. Inclui self-relation `Objetivo da empresa` (lookup→grid-sSxwxFPMw3, opcional), Departamento (lookup→Departamentos), Ciclo (lookup→Ciclos), DRI (lookup→Pessoas), Progresso (formula rollup), Status (formula thresholds 0.7/0.4), Confiança (formula `Departamento.[Status de validação]`). ✅
- **Key Results** (`grid-7Dr9Fkoa4t`) — 14 colunas; rowCount=0. **DRI presente, lookup→Pessoas, single — coluna crítica ✅**. Objective (lookup→Objectives), Ciclo (lookup→Ciclos), Métrica relacionada (lookup→Métricas), Initiatives (lookup→Initiatives, multiple=true), Progresso (formula %), Confiança (formula `Objective.Departamento.[Status de validação]`). ✅
- **Initiatives** (`grid-9L8aVtMDmw`) — 8 colunas; rowCount=0. Status (sl 4 opções), Início/Fim (dp — habilitam timeline), Key Results (multi), DRI, Ciclo, Tarefas (multi). ✅
- **Tarefas** (`grid-GnXmj6GVgV`) — 5 colunas; rowCount=0. Título, Status (sl: A fazer/Fazendo/Feito), Prazo (dp), Initiative (lookup→Initiatives), DRI. ✅
- **Métricas** (`grid-YSOGaFZONr`) — 11 colunas; rowCount=0. Direção (sl: ↑/↓), Frequência (sl: Semanal/Mensal/Trimestral), Status (sl: Saudável/Atenção/Crítico), Departamento, DRI, Confiança (formula lookup). ✅

### Tabela histórico — 1/1 ✅
- **Check-ins** (`grid-GKxROSLe5D`) — 7 colunas; rowCount=0. Data (dp, display), Tipo (sl: KR/Métrica), Valor (num), Comentário, Key Result (lookup→Key Results), Métrica (lookup→Métricas), Registrado por (lookup→Pessoas). ✅

### Select options — ✅
Todas as opções conferem com schema v6 §3.5 (nomes exatos, case-sensitive): KR/Objectives Status, Initiatives Status (4), Tarefas Status, Métricas Status/Direção/Frequência, Pessoas Status, Departamentos Status de validação, Confiança (override) ×3, Ciclos Tipo, Check-ins Tipo, Departamentos Cor (5). As cores semânticas não são expostas como texto pelo MCP, mas o log registra aplicação conforme — não verificável por MCP, não bloqueante.

### Formulas — ✅
Verificadas no corpo retornado por `table_columns_read`:
- Ciclos.Vigente: `And([Início] <= Today(), Fim >= Today())` ✅
- Key Results.Progresso: `(Atual - [Valor inicial]) / (Meta - [Valor inicial])` ✅
- Objectives.Progresso: `[Key Results].Filter(Objective = thisRow).Progresso.Average()` ✅
- Objectives.Status: `If(Progresso >= 0.7, "No Caminho", Progresso >= 0.4, "Em Risco", "Fora do Caminho")` ✅
- Objectives/Key Results/Métricas.Confiança: lookup de `Departamento.[Status de validação]` ✅

### Views — 20/22 ✅
**Globais (6):**
- Todos os OKRs — Objectives, sem filtro, group-by `Departamento` (c-YNBeKbMHrl). ✅
- OKRs por Ciclo — Objectives, filtro `Ciclo.Vigente`, group-by `Ciclo`. ✅
- Initiatives Ativas — Initiatives, filtro `Status != "Concluída"`, layout **card**, group-by `Status`. ✅
- Painel de Saúde Geral — Métricas, sem filtro, group-by `Departamento`. ✅
- Pendências de Validação — Objectives, filtro `Confiança = "A validar"`, group-by `Departamento`. ✅

**Por Departamento (15):** para Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento — todas verificadas página a página:
- OKRs de {Dept} — Objectives, filtro `Departamento.Nome = "{Dept}"`, group-by Ciclo. ✅ (5/5)
- KRs de {Dept} — Key Results, filtro `Objective.Departamento.Nome = "{Dept}"`, group-by Status. ✅ (5/5)
- Painel de Saúde de {Dept} — Métricas, filtro `Departamento.Nome = "{Dept}"`, group-by Status. ✅ (5/5)
- Cada departamento (incl. crítico: view de departamento presente) está sob a subpage correta. ✅

## Itens divergentes (⚠️)

### ⚠️ 1 — View "Meus KRs": filtro pessoal não materializado
- **Esperado (v6 §4.1):** Key Results filtrado por `DRI = User()`.
- **Estado real:** view `table-WSqqnkQwyI/views/v-fg7m0FSXLB` com `filterFormula: null`, `personalFilterColumns: []`, group-by `Ciclo` correto.
- **Fix:** abrir a view "Meus KRs" no Coda web → adicionar filtro pessoal na coluna `DRI` (Filter → "Personal" → coluna DRI). O `sharedFilter`/`User()` não é configurável via MCP; cada usuário seleciona o próprio nome uma vez (Coda persiste por usuário). Já documentado no configuration-log como "Manual required #3".
- **Crítico:** NÃO. A view existe, a tabela-fonte (Key Results) e o group-by estão corretos; apenas o filtro de conveniência é manual.

### ⚠️ 2 — View "Suporte": filtro sem distinção de sub-processo
- **Esperado (v6 §4.2):** Métricas + KRs filtrados ao sub-processo "Suporte" dentro de Relacionamento.
- **Estado real:** view `table-v1oNV1ihBp/views/v-cEuKAgF6vX` (sobre Key Results) com filtro `Objective.Departamento.Nome = "Relacionamento"` — idêntico a "KRs de Relacionamento". Não há coluna/tag que distinga itens de Suporte. Schema v6 não definiu campo distintivo.
- **Fix:** decisão do time Nexuz — criar uma marcação para Suporte (ex.: coluna `sl` "Sub-processo" em Key Results/Métricas, ou tag) e então ajustar o `filterFormula` da view Suporte para incluir `AND Sub-processo = "Suporte"`. Já documentado no configuration-log como "Manual required #2".
- **Crítico:** NÃO. A view de departamento "KRs de Relacionamento" (obrigatória) existe e está conforme; "Suporte" é view extra (decisão Step 03), criada e funcional, pendente apenas de refino de escopo de negócio.

## Itens ausentes (❌)
Nenhum. Todas as 9 tabelas obrigatórias (Departamentos, Pessoas, Ciclos, Objectives, Key Results, Initiatives, Métricas, + Tarefas, Check-ins) existem; a coluna DRI dos KRs está presente, correta (lookup→Pessoas, single) e na tabela `grid-7Dr9Fkoa4t`; todas as 5 views de departamento existem.

## Manual required (não bloqueante)
1. **Locking das 9 subpages da Database** — o MCP `page_update` não expõe controle de lock de página. Travar manualmente cada subpage de Database via Coda web (menu da página → Lock page). Não verificável por MCP; não conta contra a conformidade. Ver `phase-views-manual-guide.md`.
2. **Refino da view "Suporte"** — ver ⚠️ 2 acima; depende de decisão de negócio da Nexuz.
3. **Filtro pessoal de "Meus KRs"** — ver ⚠️ 1 acima; configuração por usuário no Coda web.

## Decisão final
**APROVAR.** Conformidade global de 96% (52/54), acima do limiar de 90%, e **nenhum ❌ — zero itens ausentes**. As 24 páginas, 9 tabelas-base com 71 colunas (tipos, relations, formulas e select options corretos) e 22 views (filtros e group-by reais conferidos via MCP) materializam fielmente o schema v6. Os 2 itens ⚠️ são de natureza não-crítica: "Meus KRs" e "Suporte" existem e funcionam, faltando apenas refinamentos que dependem de configuração manual ou de decisão de negócio — ambos já registrados no configuration-log. A estrutura está pronta para o time da Nexuz popular os OKRs, métricas e check-ins.
