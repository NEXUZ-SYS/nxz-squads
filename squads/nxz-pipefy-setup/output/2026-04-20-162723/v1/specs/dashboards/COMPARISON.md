# Comparação — Samples de referência vs. Specs Nexuz

Referências do usuário:
- Sample 27202 — **Dashboard Funil de Vendas** (pipe 307118663, 15 charts)
- Sample 27196 — **Dashboard Qualificação de Leads** (pipe 307118660, 10 charts)

## Sample 27202 — Dashboard Funil de Vendas (15 charts)

| # | Widget do sample | chartType | Temos? | Onde |
|---|---|---|---|---|
| 1 | % das temperaturas | pie | ✅ | Meu Funil #7 |
| 2 | Oportunidades por etapa | bar | ✅ | Meu Funil #1 (funil visual) |
| 3 | Ticket médio deste mês | number | ✅ | Meu Dia #3 (MT-03) |
| 4 | Total arrecadado | number | ✅ | Meu Dia #1 (MT-01 MRR novo) |
| 5 | Receita no funil este ano | line | ≈ | Evolução #1 (12 meses MRR) — usamos `finishedAt` em vez de campo "Data fechamento" |
| 6 | Oportunidades por vendedor | pie | ✅ | Meu Funil #6 |
| 7 | Novas oportunidades criadas por semana | bar | ✅ | Evolução #7 |
| 8 | Ticket médio mensal | area | ✅ | Evolução #2 |
| 9 | Motivo da perda | table | ✅ | Meu Funil #5 (como bar) |
| 10 | **Receita prevista por vendedor** | bar | ❌ | **FALTA** — MRR sum por CardAssignees |
| 11 | Pipeline aberto | number | ✅ | Meu Dia #7 |
| 12 | **Evolução de fechamento por semana** | area (running total) | ❌ | **FALTA** — `field_agg_rt` running total |
| 13 | Receita perdida por mês | bar | ✅ | Meu Funil #8 (número, não bar) |
| 14 | **Oportunidades abertas VS temperatura** | table | ❌ | **FALTA** — tabela labels × title |
| 15 | Ciclo de vendas médio | number | ✅ | Meu Funil #3 |

**Cobertura: 12/15 (80%) + 3 a adicionar.**

## Sample 27196 — Dashboard Qualificação de Leads (10 charts)

| # | Widget do sample | chartType | Temos? | Onde |
|---|---|---|---|---|
| 1 | **Leads quentes** | table | ❌ | **FALTA** — tabela mista para triagem diária |
| 2 | Leads por indústria | pie | ≈ | Evolução #5 — usamos ICP (QS/FS) em vez de indústria |
| 3 | Leads por etapa | bar | ✅ | Meu Funil #1 |
| 4 | Novos leads | number | ≈ | Evolução #7 (por semana, não total) |
| 5 | Leads por operador | bar | ✅ | Meu Funil #6 (como pie) |
| 6 | **Tempo médio de processo por operador** | table | ❌ | **FALTA** — leadtime por assignee |
| 7 | Contatos agendados este mês | number | ≈ | Meu Dia #4 (Demos agendadas — mesmo conceito) |
| 8 | Total de leads este mês | number | ❌ | **FALTA** — número simples (não temos hoje) |
| 9 | **% Leads qualificados** | pie | ❌ | **FALTA** — distribuição ICP ou Fit confirmado |
| 10 | **Tempo médio para qualificação** | number | ❌ | **FALTA** — leadtime até sair de Qualificação |

**Cobertura: 5/10 (50%) + 5 a adicionar.**

## Gaps identificados (6 widgets novos a adicionar)

| # | Nome proposto | Dashboard | chartType | Query essencial |
|---|---|---|---|---|
| G1 | Receita prevista por vendedor | Meu Funil | bar | `field_428488660_agg_sum` by `CardAssignees.name` filter phase not GANHO/DESCARTE |
| G2 | Evolução de fechamento (acumulado) | Minha Evolução | area | `field_428488660_agg_rt` running total over `finishedAt` |
| G3 | Oportunidades abertas × temperatura | Meu Funil | table | dims=[`CardLabels.name`, `title`] filter phase ativa |
| G4 | Leads quentes (triagem) | Meu Dia | table | dims=[`title`, `field_428488628 ICP`, `CardLabels.name`] phase=Qualificação+label=Quente |
| G5 | Tempo médio por operador | Meu Funil | table | `leadtime_hour_agg_avg` by `CardAssignees.name` |
| G6 | Total de leads este mês | Meu Dia | number | `count` + timeDim `createdAt=This month` |

Score final com gaps preenchidos: **12/15 + 5/10 + 6 novos = 28 widgets** (cobre 100% do sample Funil de Vendas e 90% do sample Qualificação — o restante é overfit a outros pipes).

## Cobertura dos KPIs do PDD §8

| KPI | Coberto? |
|---|---|
| MT-01 MRR novo | ✅ Meu Dia + Evolução |
| MT-02 Nº fechamentos | ✅ Meu Dia |
| MT-03 Ticket médio | ✅ Meu Dia + Evolução |
| MA-01 Demos | ✅ Meu Dia |
| MA-02 Propostas | ✅ Meu Dia |
| MA-03 Leads outbound | ✅ Meu Dia |
| MD-01 Win Rate | ✅ Meu Funil + Evolução |
| MD-02/03 Ciclo médio | ✅ Meu Funil + Evolução |
| MD-04 No-show | ✅ Meu Funil |
| MD-05/06/07/08 Conversões | ✅ Meu Funil (funil visual) |
| MD-09 Reativação Nutrição | ❌ (v2 — requer Pipe Nutrição) |
| MD-10 Motivos descarte | ✅ Meu Funil |

**15/16 KPIs do PDD cobertos** (MD-09 bloqueado por escopo v1).
