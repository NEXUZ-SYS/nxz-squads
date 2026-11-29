# Dashboards — Pipe Vendas Nexuz (307117441)

Specs de 3 dashboards alinhados ao PDD v6 (§8 Metas e Métricas + §14 Dashboards),
instrumentados via Cube.js (endpoint `dashboards-cubestore.pipefy.com/graphql`).

## Schema Cube.js descoberto (2026-04-23)

Para o Pipe Vendas Nexuz (`307117441`), o "cubo" é `Pipe_307117441` e expõe:

### Measures
| Expressão Cube.js | Origem | Uso típico |
|---|---|---|
| `Pipe_307117441.count` | contagem de cards | Volume (leads, demos, fechamentos) |
| `Pipe_307117441.leadtime_hour_agg_avg` | tempo médio de lifecycle em horas | Ciclo de vendas |
| `Pipe_307117441_FieldValues.field_<internal_id>_agg_sum` | soma de campo currency/number | MRR total, pipeline R$ |
| `Pipe_307117441_FieldValues.field_<internal_id>_agg_avg` | média de campo currency/number | Ticket médio |
| `Pipe_307117441_FieldValues.field_<internal_id>_agg_rt` | running total | Evolução acumulada |

### Dimensions
| Expressão | Descrição |
|---|---|
| `Pipe_307117441.currentPhase` | Nome da fase atual do card |
| `Pipe_307117441.title` | Título do card |
| `Pipe_307117441_CardLabels.name` | Labels do card (temperatura/ICP) |
| `Pipe_307117441_CardAssignees.name` | Responsável atribuído |
| `Pipe_307117441_FieldValues.field_<internal_id>` | Valor de um campo select/text |
| `Pipe_307117441_PhaseTimeHistory.phaseName` | Nome da fase (histórico) |

### TimeDimensions
| Expressão | Descrição |
|---|---|
| `Pipe_307117441.createdAt` | Quando o card foi criado |
| `Pipe_307117441.finishedAt` | Quando o card chegou a fase terminal (GANHO/DESCARTE) |
| `Pipe_307117441_FieldValues.field_<internal_id>` | Campo datetime/date |
| `Pipe_307117441_PhaseTimeHistory.firstTimeIn` | Primeira entrada em fase X |

### chartType enum
`pie` · `bar` · `number` · `line` · `area` · `table`

## Filter operators
`set` · `equals` · `notEquals` · `gt` · `gte` · `lt` · `lte` · `contains` · `notContains`

## Campos-chave do Pipe Vendas usados nos dashboards

| Internal ID | Label | Tipo | Usado em |
|---|---|---|---|
| `428488660` | MRR (R$) | currency | MRR novo, ticket médio, pipeline, receita perdida |
| `428488659` | Valor proposto final (R$) | currency | Pipeline em aberto |
| `428488656` | Preço base (R$) | currency | Análise de margem |
| `428488622` | Origem (start form) | select | Breakdown Inbound/Outbound/Indicação |
| `428488628` | ICP | select | Breakdown QS/FS/Fora ICP |
| `428488649` | Status demo | select | No-show rate |
| `428488672` | Motivo descarte | select | Análise de perdas |
| `428488669` | Data Ganho | datetime | Séries temporais de fechamentos |
| `428488676` | Data descarte | datetime | Séries temporais de perdas |
| `428488643` | Data MQL | datetime | Velocidade de qualificação |
| `428488644` | Data SAL | datetime | Velocidade de qualificação |

## Phase IDs
| Nome | ID |
|---|---|
| Novo Lead | 342928169 |
| Qualificação | 342928170 |
| Demo Agendada | 342928171 |
| Pós-demo | 342928172 |
| Proposta | 342928173 |
| Fechamento | 342928174 |
| GANHO | 342928175 |
| DESCARTE | 342928176 |

## Dashboards especificados (arquitetura final 4 painéis — pós checkpoint 2026-04-23)

| # | Nome | PDD § | # widgets | Audience | Cadência | Foco |
|---|---|---|---|---|---|---|
| 0 | Qualificação | 14.4 (novo) | 9 | Ops de Vendas | Diário/semanal | Novo Lead + Qualificação (triagem, velocidade) |
| 1 | Vendas — Meu Dia | 14.1 | 7 | Ops de Vendas | Diário | MRR/fechamentos/demos/propostas do mês |
| 2 | Vendas — Meu Funil | 14.2 | 10 | Gestão + Ops | Semanal | Funil completo, motivos, forecast, temperatura |
| 3 | Vendas — Minha Evolução | 14.3 | 8 | Gestão (Sponsor) + Vendas | Mensal | Evolução temporal (12m MRR, 6m ciclo, segmentação) |

Total: **34 widgets** cobrindo 15/16 KPIs do PDD §8 (MD-09 Reativação Nutrição = v2) + 12 widgets bônus adaptados dos samples de referência.

**Racional da separação Qualificação vs. Vendas:**
- Ops de Vendas trabalha 80% do dia entre Novo Lead e Qualificação (triagem, cadência, discovery) — KPIs são velocidade e qualidade de leads
- Vendas a partir de Demo Agendada é foco em conversão e receita — KPIs são MRR, ticket médio, win rate
- Misturar os dois tipos de widget num painel único polui a leitura e atrapalha o tempo de resposta operacional
- O próprio template CRM do Pipefy (samples 27196/27202) separa Qualificação e Vendas em 2 pipes distintos — aqui fazemos com 1 pipe mas 4 painéis
