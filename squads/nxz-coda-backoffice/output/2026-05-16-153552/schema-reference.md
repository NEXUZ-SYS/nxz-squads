# Schema Reference — Backoffice Nexuz

> Doc Coda: https://coda.io/d/_dpBbkmJdY6o
> Última atualização: 2026-05-16
> Espelho da estrutura real criada no Coda. URIs reais (não os do design).

Doc URI: `coda://docs/pBbkmJdY6o`

## Pages (24)

### Raiz
- Backoffice Nexuz — `coda://docs/pBbkmJdY6o/pages/section-ddATYfwH5b`

### Grupos
- Database — `pages/section-feBfSeNwPw`
- Visões Consolidadas — `pages/section-QLPubf8dw9`
- Por Departamento — `pages/section-l-mAtrrj9q`

### Subpages de Database
- Departamentos — `pages/section-BpAJhc1Myw`
- Pessoas — `pages/section-Hw4wKRp4Or`
- Ciclos — `pages/section-eAwdowWoN3`
- Objectives — `pages/section-qRc1NKClW3`
- Key Results — `pages/section-pHkWmY99jz`
- Initiatives — `pages/section-bgxuJFtaFY`
- Tarefas — `pages/section-_j7q7ZaqdV`
- Métricas — `pages/section-Jyiwg3QoOi`
- Check-ins — `pages/section-iVMJ2FMvMB`

### Subpages de Visões Consolidadas
- Todos os OKRs — `pages/section-MstqhV2JUa`
- OKRs por Ciclo — `pages/section-exGwobpkmr`
- Meus KRs — `pages/section-LuhEuHE-Ca`
- Initiatives Ativas — `pages/section-OIg1e4IRnz`
- Painel de Saúde Geral — `pages/section-rB9UC7O-Ke`
- Pendências de Validação — `pages/section-24WbjjpuMe`

### Subpages de Por Departamento
- Relacionamento — `pages/section-NL9K2E1Nvw`
- Vendas — `pages/section-VbN_zHZ-dP`
- Marketing — `pages/section-NtDspvM1Nv`
- Financeiro — `pages/section-JnIqXfTOhv`
- Desenvolvimento — `pages/section-IYlLUksXqV`

## Tables (9 — 71 colunas)

### Lookups (semeadas)

**Departamentos** — `coda://docs/pBbkmJdY6o/tables/grid-ObteT2wEFt` (5 linhas)
| Coluna | Tipo |
|---|---|
| Nome (`c-cffhPwCoGv`) | Texto (display) |
| Status de validação (`c-8xxW7zdVsD`) | Select: Validado 🟢 / A validar 🟡 |
| Data de validação (`c-zO6BTutD2r`) | Data |
| Cor (`c-_x0YHCNT4y`) | Select: Azul / Verde / Rosa / Laranja / Roxo |
| Líder (`c-_e5F930X-G`) | Relation → Pessoas |
| Validado por (`c-dtS74cn7F8`) | Relation → Pessoas |

**Pessoas** — `tables/grid-Yt12X028Ou` (7 linhas)
| Coluna | Tipo |
|---|---|
| Nome (`c-vFYiFDF1gr`) | Texto (display) |
| Papel (`c-bE9oW53cOX`) | Texto |
| Status (`c-8TZ8pZn2wE`) | Select: Ativo 🟢 / A definir ⚪ / Em transição 🟡 |
| Email (`c-fBOT_eDfmF`) | Email |
| Departamento (`c-KUJrpAipuK`) | Relation → Departamentos |

**Ciclos** — `tables/grid-r4P_XYZudy` (3 linhas)
| Coluna | Tipo |
|---|---|
| Nome (`c-L6wBpyWva_`) | Texto (display) |
| Tipo (`c-k-HvMWZyoj`) | Select: Mensal / Trimestral / Anual |
| Início (`c-4nJ6hOpTsp`) | Data |
| Fim (`c-7wCGKkPw9y`) | Data |
| Vigente (`c-84akc4z7by`) | Fórmula: `And(Início <= Today(), Fim >= Today())` |

### Operacionais (entregues VAZIAS)

**Objectives** — `tables/grid-sSxwxFPMw3`
| Coluna | Tipo |
|---|---|
| Título (`c-10vaC1tqd-`) | Texto (display) |
| Descrição (`c-pGHNjXm8Qs`) | Texto |
| Confiança (override) (`c-J723hmrheL`) | Select: Validado / A validar |
| Objetivo da empresa (`c-yVkYcnKOSE`) | Relation → Objectives (self) |
| Departamento (`c-YNBeKbMHrl`) | Relation → Departamentos |
| Ciclo (`c-CxQJv7MmBA`) | Relation → Ciclos |
| DRI (`c-KYiItjNBBZ`) | Relation → Pessoas |
| Progresso (`c-sA_4bZ2pVN`) | Fórmula %: média do Progresso dos KRs |
| Status (`c-W_FdNOhAZX`) | Fórmula: No Caminho / Em Risco / Fora do Caminho |
| Confiança (`c-xOjflxysZ4`) | Fórmula: lookup de Departamento.Status de validação |

**Key Results** — `tables/grid-7Dr9Fkoa4t`
| Coluna | Tipo |
|---|---|
| Título (`c-CXGC7bME0z`) | Texto (display) |
| Unidade (`c-BchV6Tuw3L`) | Texto |
| Valor inicial (`c-JRwLkHzfV4`) | Número |
| Meta (`c-NcgGmwy5fS`) | Número |
| Atual (`c-GVXzegVJK0`) | Número |
| Status (`c-wfIDNg8V9l`) | Select: No Caminho 🟢 / Em Risco 🟡 / Fora do Caminho 🔴 |
| Confiança (override) (`c-jEcSoifNNc`) | Select: Validado / A validar |
| Objective (`c-Uqp4VzOiv2`) | Relation → Objectives |
| DRI (`c-62V1ei_5AI`) | Relation → Pessoas (obrigatório) |
| Ciclo (`c-4yB0Fxdghx`) | Relation → Ciclos |
| Métrica relacionada (`c-IFB9OwINyA`) | Relation → Métricas |
| Initiatives (`c-epJeQ5SUNU`) | Relation múltipla → Initiatives |
| Progresso (`c-vA-E7JmHn4`) | Fórmula %: `(Atual − Valor inicial) / (Meta − Valor inicial)` |
| Confiança (`c-Y7NWJ8j5rn`) | Fórmula: lookup de Objective.Departamento.Status de validação |

**Initiatives** — `tables/grid-9L8aVtMDmw`
| Coluna | Tipo |
|---|---|
| Título (`c-fNNnSXb4gy`) | Texto (display) |
| Status (`c-6d_6zqL0Aj`) | Select: Não iniciada ⚪ / Em andamento 🔵 / Concluída 🟢 / Bloqueada 🔴 |
| Início (`c-JOYPHVdzMQ`) | Data |
| Fim (`c-yOdva93Tln`) | Data |
| Key Results (`c-wLqZm1ElUp`) | Relation múltipla → Key Results |
| DRI (`c-GoF_5Gaynx`) | Relation → Pessoas |
| Ciclo (`c-RK5DkEUZxK`) | Relation → Ciclos |
| Tarefas (`c-wM1mlpxHIq`) | Relation múltipla → Tarefas |

**Tarefas** — `tables/grid-GnXmj6GVgV`
| Coluna | Tipo |
|---|---|
| Título (`c--w1SsSx6lF`) | Texto (display) |
| Status (`c-yJDadyAIsD`) | Select: A fazer ⚪ / Fazendo 🔵 / Feito 🟢 |
| Prazo (`c-jrZZ1pZgRv`) | Data |
| Initiative (`c--JDKU92dLa`) | Relation → Initiatives |
| DRI (`c-QY5Ulm82GQ`) | Relation → Pessoas |

**Métricas** — `tables/grid-YSOGaFZONr`
| Coluna | Tipo |
|---|---|
| Nome (`c-M1IFDs-nuv`) | Texto (display) |
| Unidade (`c--PGAtiRlZT`) | Texto |
| Meta / Limite (`c-jnrv9RCmcB`) | Número |
| Direção (`c-oN_6hjEveL`) | Select: ↑ Maior é melhor / ↓ Menor é melhor |
| Frequência (`c-hYwqcpeZpZ`) | Select: Semanal / Mensal / Trimestral |
| Valor atual (`c-53kaclTKdo`) | Número |
| Status (`c-6-jPiGeIdv`) | Select: Saudável 🟢 / Atenção 🟡 / Crítico 🔴 |
| Confiança (override) (`c-6co-QkVb6W`) | Select: Validado / A validar |
| Departamento (`c-IbxidE3JbZ`) | Relation → Departamentos |
| DRI (`c-7q8CEfmtoz`) | Relation → Pessoas |
| Confiança (`c--JVVCrCxuo`) | Fórmula: lookup de Departamento.Status de validação |

**Check-ins** — `tables/grid-GKxROSLe5D`
| Coluna | Tipo |
|---|---|
| Data (`c-QzVPy2ZJYI`) | Data (display) |
| Tipo (`c-HSA97Cs5jr`) | Select: KR 🔵 / Métrica 🟣 |
| Valor (`c-pWIGHcaPSB`) | Número |
| Comentário (`c-d435eze75q`) | Texto |
| Key Result (`c-aXRdLshV8s`) | Relation → Key Results |
| Métrica (`c-cvrtKXwuVA`) | Relation → Métricas |
| Registrado por (`c-D-WB_FQ3dQ`) | Relation → Pessoas |

## Views (22)

### Globais (6) — em Visões Consolidadas
| View | Tabela-fonte | Filtro | Agrupada por |
|---|---|---|---|
| Todos os OKRs | Objectives | — | Departamento |
| OKRs por Ciclo | Objectives | `Ciclo.Vigente` | Ciclo |
| Meus KRs | Key Results | filtro pessoal por DRI | Ciclo |
| Initiatives Ativas | Initiatives (card) | `Status != "Concluída"` | Status |
| Painel de Saúde Geral | Métricas | — | Departamento |
| Pendências de Validação | Objectives | `Confiança = "A validar"` | Departamento |

### Por Departamento (15) — 3 views × 5 departamentos
Para Relacionamento, Vendas, Marketing, Financeiro e Desenvolvimento:
- **OKRs de {Dept}** — Objectives, filtro `Departamento.Nome = "{Dept}"`, agrupada por Ciclo.
- **KRs de {Dept}** — Key Results, filtro `Objective.Departamento.Nome = "{Dept}"`, agrupada por Status.
- **Painel de Saúde de {Dept}** — Métricas, filtro `Departamento.Nome = "{Dept}"`, agrupada por Status.

### View extra (1)
- **Suporte** (na página Relacionamento) — Key Results de Relacionamento. Requer refino: ver maintenance-runbook.

## Itens manuais pendentes
1. Travar (lock) as 9 subpages da Database via Coda web.
2. Refinar a view "Suporte" com um campo de sub-processo.

Detalhes em `phase-views-manual-guide.md`.
