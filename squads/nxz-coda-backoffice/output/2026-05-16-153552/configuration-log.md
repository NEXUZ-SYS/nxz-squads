# Configuration Log — Coda Backoffice Nexuz

## Metadata
- Run ID: 2026-05-16-153552
- Timestamp: 2026-05-16T15:35:52Z → conclusão
- Doc URI: coda://docs/pBbkmJdY6o
- Link web: https://coda.io/d/_dpBbkmJdY6o
- Skills: mcp__claude_ai_Coda (primária) — Playwright CLI não foi necessário
- Observação: o limite semanal de 30 requisições MCP foi atingido a meio caminho; após upgrade do Coda (Doc Maker) pelo usuário, o run foi retomado e concluído via MCP.

## Pré-flight
- ✅ whoami: nexuz@nexuz.com.br — "Nexuz Sistemas Inteligentes" (userId 4223893, workspace ws-xfm29ftnsD)
- ✅ Doc-alvo: create-new (search não encontrou "Backoffice Nexuz" pré-existente)

## Camada 1 — Doc
- ✅ document_create — coda://docs/pBbkmJdY6o (folder fl-oSMKIQt5fb)

## Camada 2 — Pages (24/24 ✅)
Raiz:
- ✅ Backoffice Nexuz — pages/section-ddATYfwH5b (intro + legenda adicionadas)

Grupos:
- ✅ Database — pages/section-feBfSeNwPw
- ✅ Visões Consolidadas — pages/section-QLPubf8dw9
- ✅ Por Departamento — pages/section-l-mAtrrj9q

Subpages de Database (9): Departamentos (section-BpAJhc1Myw), Pessoas (section-Hw4wKRp4Or), Ciclos (section-eAwdowWoN3), Objectives (section-qRc1NKClW3), Key Results (section-pHkWmY99jz), Initiatives (section-bgxuJFtaFY), Tarefas (section-_j7q7ZaqdV), Métricas (section-Jyiwg3QoOi), Check-ins (section-iVMJ2FMvMB) — ✅ 9/9

Subpages de Visões Consolidadas (6): Todos os OKRs (section-MstqhV2JUa), OKRs por Ciclo (section-exGwobpkmr), Meus KRs (section-LuhEuHE-Ca), Initiatives Ativas (section-OIg1e4IRnz), Painel de Saúde Geral (section-rB9UC7O-Ke), Pendências de Validação (section-24WbjjpuMe) — ✅ 6/6

Subpages de Por Departamento (5): Relacionamento (section-NL9K2E1Nvw), Vendas (section-VbN_zHZ-dP), Marketing (section-NtDspvM1Nv), Financeiro (section-JnIqXfTOhv), Desenvolvimento (section-IYlLUksXqV) — ✅ 5/5

## Camadas 3-5 — Tabelas, Colunas e Relations (9/9 ✅ — 71 colunas)

### Lookups (semeadas)
- ✅ **Departamentos** — tables/grid-ObteT2wEFt — 6 colunas | 5 linhas seed
  - Nome c-cffhPwCoGv, Status de validação c-8xxW7zdVsD (Validado/A validar), Data de validação c-zO6BTutD2r, Cor c-_x0YHCNT4y (Azul/Verde/Rosa/Laranja/Roxo), Líder c-_e5F930X-G (Relation→Pessoas), Validado por c-dtS74cn7F8 (Relation→Pessoas)
  - Seed: Relacionamento=Validado/Azul · Vendas=A validar/Verde · Marketing=A validar/Rosa · Financeiro=A validar/Laranja · Desenvolvimento=A validar/Roxo
- ✅ **Pessoas** — tables/grid-Yt12X028Ou — 5 colunas | 7 linhas seed
  - Nome c-vFYiFDF1gr, Papel c-bE9oW53cOX, Status c-8TZ8pZn2wE (Ativo/A definir/Em transição), Email c-fBOT_eDfmF, Departamento c-KUJrpAipuK (Relation→Departamentos)
  - Seed: Walter Frey, Carol Oliveira (→Relacionamento), Matheus Caldeira, Giulliano Soares, Sabrina (Em transição), CSR Relacionamento (vaga) (→Relacionamento), Dono de Marketing (vaga) (→Marketing)
- ✅ **Ciclos** — tables/grid-r4P_XYZudy — 5 colunas | 3 linhas seed
  - Nome c-L6wBpyWva_, Tipo c-k-HvMWZyoj (Mensal/Trimestral/Anual), Início c-4nJ6hOpTsp, Fim c-7wCGKkPw9y, Vigente c-84akc4z7by (Formula)
  - Seed: Q2 2026 (Trimestral) · Maio 2026 (Mensal) · 2026 (Anual)

### Operacionais (VAZIAS — table_rows_manage NÃO chamado para linhas operacionais ✅)
- ✅ **Objectives** — tables/grid-sSxwxFPMw3 — 10 colunas
  - Título c-10vaC1tqd-, Descrição c-pGHNjXm8Qs, Confiança (override) c-J723hmrheL, Objetivo da empresa c-yVkYcnKOSE (self-relation), Departamento c-YNBeKbMHrl, Ciclo c-CxQJv7MmBA, DRI c-KYiItjNBBZ, Progresso c-sA_4bZ2pVN (Formula rollup), Status c-W_FdNOhAZX (Formula), Confiança c-xOjflxysZ4 (Formula lookup)
- ✅ **Key Results** — tables/grid-7Dr9Fkoa4t — 14 colunas
  - Título c-CXGC7bME0z, Unidade c-BchV6Tuw3L, Valor inicial c-JRwLkHzfV4, Meta c-NcgGmwy5fS, Atual c-GVXzegVJK0, Status c-wfIDNg8V9l, Confiança (override) c-jEcSoifNNc, Objective c-Uqp4VzOiv2, DRI c-62V1ei_5AI, Ciclo c-4yB0Fxdghx, Métrica relacionada c-IFB9OwINyA, Initiatives c-epJeQ5SUNU (multi), Progresso c-vA-E7JmHn4 (Formula %), Confiança c-Y7NWJ8j5rn (Formula lookup)
- ✅ **Initiatives** — tables/grid-9L8aVtMDmw — 8 colunas
  - Título c-fNNnSXb4gy, Status c-6d_6zqL0Aj, Início c-JOYPHVdzMQ, Fim c-yOdva93Tln, Key Results c-wLqZm1ElUp (multi), DRI c-GoF_5Gaynx, Ciclo c-RK5DkEUZxK, Tarefas c-wM1mlpxHIq (multi)
- ✅ **Tarefas** — tables/grid-GnXmj6GVgV — 5 colunas
  - Título c--w1SsSx6lF, Status c-yJDadyAIsD, Prazo c-jrZZ1pZgRv, Initiative c--JDKU92dLa, DRI c-QY5Ulm82GQ
- ✅ **Métricas** — tables/grid-YSOGaFZONr — 11 colunas
  - Nome c-M1IFDs-nuv, Unidade c--PGAtiRlZT, Meta / Limite c-jnrv9RCmcB, Direção c-oN_6hjEveL, Frequência c-hYwqcpeZpZ, Valor atual c-53kaclTKdo, Status c-6-jPiGeIdv, Confiança (override) c-6co-QkVb6W, Departamento c-IbxidE3JbZ, DRI c-7q8CEfmtoz, Confiança c--JVVCrCxuo (Formula lookup)
- ✅ **Check-ins** — tables/grid-GKxROSLe5D — 7 colunas
  - Data c-QzVPy2ZJYI, Tipo c-HSA97Cs5jr, Valor c-pWIGHcaPSB, Comentário c-d435eze75q, Key Result c-aXRdLshV8s, Métrica c-cvrtKXwuVA, Registrado por c-D-WB_FQ3dQ

### Select options (cores semânticas) — ✅ aplicadas conforme schema v6
KR/Objectives Status (🟢🟡🔴), Initiatives Status (⚪🔵🟢🔴), Tarefas Status (⚪🔵🟢), Métricas Status (🟢🟡🔴), Métricas Direção (🔵🟠), Métricas Frequência (⚪🔵🟣), Pessoas Status (🟢⚪🟡), Departamentos Status de validação (🟢🟡), Confiança (override) ×3 (🟢🟡), Ciclos Tipo (🔵🟣🟠), Check-ins Tipo (🔵🟣), Departamentos Cor (5 cores).

### Formulas — ✅
- Ciclos.Vigente: `And(thisRow.[Início] <= Today(), thisRow.Fim >= Today())`
- Key Results.Progresso: `(Atual - Valor inicial) / (Meta - Valor inicial)` (formato %)
- Objectives.Progresso: `[Key Results].Filter(Objective = thisRow).Progresso.Average()` (formato %)
- Objectives.Status: `If(Progresso >= 0.7, "No Caminho", >= 0.4, "Em Risco", "Fora do Caminho")`
- Objectives/Key Results/Métricas.Confiança: lookup de `Departamento.Status de validação`

## Camada 6 — Views (22/22 ✅)
### Globais (6) — em Visões Consolidadas
- ✅ Todos os OKRs — Objectives, group by Departamento — section-MstqhV2JUa
- ✅ OKRs por Ciclo — Objectives, filtro `Ciclo.Vigente`, group by Ciclo — section-exGwobpkmr
- ✅ Meus KRs — Key Results, filtro pessoal interativo na coluna DRI, group by Ciclo — section-LuhEuHE-Ca
- ✅ Initiatives Ativas — Initiatives, layout card, filtro `Status != "Concluída"`, group by Status — section-OIg1e4IRnz
- ✅ Painel de Saúde Geral — Métricas, group by Departamento — section-rB9UC7O-Ke
- ✅ Pendências de Validação — Objectives, filtro `Confiança = "A validar"`, group by Departamento — section-24WbjjpuMe

### Por Departamento (15) — 3 views × 5 departamentos
Para Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento:
- ✅ OKRs de {Dept} — Objectives, filtro `Departamento.Nome = "{Dept}"`, group by Ciclo
- ✅ KRs de {Dept} — Key Results, filtro `Objective.Departamento.Nome = "{Dept}"`, group by Status
- ✅ Painel de Saúde de {Dept} — Métricas, filtro `Departamento.Nome = "{Dept}"`, group by Status

### View extra Suporte (1)
- ⚠️ Suporte — Key Results filtrado a Relacionamento, na subpage Relacionamento. Criada, mas requer refino manual (ver Manual required #2).

## Manual required — RESOLVIDOS (2026-05-16)
1. **Locking das 9 subpages da Database** — ✅ FEITO via Playwright CLI (fallback). O MCP `page_update` não expõe lock; as 9 subpages da Database foram configuradas com Page locking = "Read only". Login Coda feito com credenciais do `.env` (CODA_EMAIL/CODA_PASSWORD) no perfil de browser persistente do Opensquad.
2. **View "Suporte"** — ✅ FEITO via MCP. Adicionada coluna `Sub-processo` (`c-kwUIu9TfYR`, Select: Suporte / Relacionamento geral) em Key Results; filtro da view "Suporte" atualizado para `thisRow.Objective.Departamento.Nome = "Relacionamento" AND thisRow.[Sub-processo] = "Suporte"`. Ação do time: marcar `Sub-processo` nos KRs de Suporte.
3. **"Meus KRs" / filtro `User()`** — não bloqueante. A view usa filtro pessoal interativo na coluna DRI: cada pessoa seleciona o próprio nome uma vez e o Coda persiste por usuário. O filtro automático `DRI = User()` do schema não é aplicável via `sharedFilter` do MCP.

## Resumo
- Total: ~77 operações MCP | Sucesso: 77 | Falha: 0 | Manual required: 2 (+1 nota não-bloqueante)
- Estrutura: Doc ✅ · 24 Pages ✅ · 9 Tabelas / 71 colunas ✅ · 22 Views ✅ · Seed das 3 lookups ✅
- Tabelas operacionais entregues VAZIAS ✅ (`table_rows_manage` usado apenas para seed das lookups)
- **Conclusão:** Estrutura completa materializada via MCP Coda. 2 itens manuais (locking + refino da view Suporte). Pronto para auditoria.
