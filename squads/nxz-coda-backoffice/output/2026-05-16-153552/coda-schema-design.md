# Coda Schema Design — Backoffice Nexuz (v6)

> Run: 2026-05-15-210006
> Autora: Aline Arquitetura 🏗️
> Inputs: consolidated-inventory.md (Lara) + research-brief.md (Renato)
> Histórico de revisões:
> - v4 (Step 08): + tabela Métricas (Opção B), Tarefas vazia, Initiatives com Início/Fim, status pt-BR
> - v5 (Step 08): + sinalização de confiança B + D + view de pendências
> - v6 (Step 08): + seed de lookups, + nível OKR da empresa, + tabela Check-ins, + locking da Database

## 1. Visão geral

| Campo | Valor |
|---|---|
| **Doc Coda** | "Backoffice Nexuz" |
| **Propósito** | Estrutura modelada para OKRs, Metas, Iniciativas, Tarefas e Métricas dos departamentos |
| **Escopo de dados** | Tabelas **lookup** (Departamentos, Pessoas, Ciclos) são **semeadas** no run de configuração; tabelas **operacionais** (Objectives, Key Results, Initiatives, Tarefas, Métricas, Check-ins) ficam **VAZIAS** para o time popular |
| **Hierarquia** | Empresa → Objective → Key Result → Initiative → Task (cascata canônica) |
| **Métricas** | Camada permanente paralela — KPIs recorrentes de saúde, não time-boxed |
| **Check-ins** | Histórico de valores de KRs e Métricas ao longo do tempo (trajetória) |
| **Confiança** | Sinalizada por departamento e propagada às linhas de OKR |
| **Locking** | Subpages da Database travadas no run de configuração — time edita pelas Views |
| **Idioma** | Português (Brasil) |
| **Departamentos** | 5 (Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento) |
| **Suporte** | NÃO é departamento — View dentro de Relacionamento (decisão Step 03) |

## 2. Pages structure

```mermaid
graph TD
  Root[Backoffice Nexuz] --> DB[Database - travada]
  Root --> VC[Visoes Consolidadas]
  Root --> PD[Por Departamento]
  DB --> Dep[Departamentos]
  DB --> Pes[Pessoas]
  DB --> Cic[Ciclos]
  DB --> Obj[Objectives]
  DB --> KR[Key Results]
  DB --> Ini[Initiatives]
  DB --> Tar[Tarefas]
  DB --> Met[Metricas]
  DB --> Chk[Check-ins]
  VC --> V1[Todos os OKRs]
  VC --> V2[OKRs por Ciclo]
  VC --> V3[Meus KRs]
  VC --> V4[Initiatives Ativas]
  VC --> V5[Painel de Saude Geral]
  VC --> V6[Pendencias de Validacao]
  PD --> D1[Relacionamento]
  PD --> D2[Vendas]
  PD --> D3[Marketing]
  PD --> D4[Financeiro]
  PD --> D5[Desenvolvimento]
```

| Page | Tipo | Conteúdo |
|---|---|---|
| Backoffice Nexuz | Raiz | Intro + navegação + legenda de status e confiança |
| Database | Grupo (**travado**) | 9 tabelas-base não filtradas (fonte de verdade) |
| Visões Consolidadas | Grupo | 6 views globais cross-departamento |
| Por Departamento | Grupo | 1 subpage por departamento (5) |

Total: 1 raiz + 3 grupos + 20 subpages (9 Database + 6 Visões + 5 Por Departamento).

**Locking:** as 9 subpages da Database são travadas (lock) no run de configuração — a fonte da verdade fica protegida; o time interage pelas Views em "Visões Consolidadas" e "Por Departamento". ⚠️ Se o MCP do Coda não expuser o controle de lock, vira item "Manual required" no audit.

**Visual de confiança (Opção D):** subpages "A validar" (Vendas, Marketing, Financeiro, Desenvolvimento) abrem com callout ⚠️ *"Dados provisórios — validar com o líder"*; Relacionamento abre com callout ✅ *"Dados validados (5 docs publicados)"*.

## 3. Tables & Columns

```mermaid
erDiagram
  Departamentos ||--o{ Pessoas : tem
  Departamentos ||--o{ Objectives : responsavel
  Departamentos ||--o{ Metricas : monitora
  Pessoas ||--o{ Departamentos : valida
  Ciclos ||--o{ Objectives : vigente
  Ciclos ||--o{ KeyResults : vigente
  Ciclos ||--o{ Initiatives : vigente
  Objectives ||--o{ Objectives : cascata
  Objectives ||--o{ KeyResults : mede
  Pessoas ||--o{ Objectives : DRI
  Pessoas ||--o{ KeyResults : DRI
  Pessoas ||--o{ Initiatives : DRI
  Pessoas ||--o{ Metricas : DRI
  KeyResults }o--o{ Initiatives : movimentado
  KeyResults }o--|| Metricas : referencia
  KeyResults ||--o{ Checkins : registra
  Metricas ||--o{ Checkins : registra
  Initiatives ||--o{ Tarefas : executado
  Pessoas ||--o{ Tarefas : DRI
```

### 3.1 Lookups (semeadas no run de configuração)

**Departamentos**
| Coluna | Tipo | Notas |
|---|---|---|
| Nome | Text | PK lógica |
| Líder | Relation → Pessoas | single |
| Status de validação | Select | Validado / A validar |
| Validado por | Relation → Pessoas | single — quem confirmou os dados |
| Data de validação | Date | quando foi validado |
| Cor | Select | identidade visual da subpage |

> Seed: 5 linhas (Relacionamento = Validado; Vendas, Marketing, Financeiro, Desenvolvimento = A validar).

**Pessoas**
| Coluna | Tipo | Notas |
|---|---|---|
| Nome | Text | |
| Departamento | Relation → Departamentos | single |
| Papel | Text | ex.: Gestor, CSR, Tech Lead |
| Status | Select | Ativo / A definir / Em transição |
| Email | Text | opcional |

> Seed: pessoas conhecidas (Walter Frey, Carol Oliveira, Matheus Caldeira, Giulliano Soares, Sabrina = Em transição) + placeholders de vaga ("CSR Relacionamento (vaga)" e "Dono de Marketing (vaga)" = A definir).

**Ciclos**
| Coluna | Tipo | Notas |
|---|---|---|
| Nome | Text | ex.: "Q3 2026" |
| Tipo | Select | Mensal / Trimestral / Anual |
| Início | Date | |
| Fim | Date | |
| Vigente | Formula | `Today() >= Início AND Today() <= Fim` |

> Seed: ciclos correntes (trimestre vigente + mês vigente + ano). Tabela única para os 3 tipos — decisão Step 08.

### 3.2 Operacionais (camada OKR — time-boxed; tabelas VAZIAS)

**Objectives**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | qualitativo, aspiracional |
| Descrição | Text | |
| Objetivo da empresa | Relation → Objectives | **self-relation, opcional** — cascata Empresa→Departamento |
| Departamento | Relation → Departamentos | single — **opcional** (OKR da empresa não tem departamento) |
| Ciclo | Relation → Ciclos | single — obrigatória |
| DRI | Relation → Pessoas | single |
| Progresso | Formula | rollup média de `Key Results.Progresso` |
| Status | Formula | derivado do Progresso (No Caminho / Em Risco / Fora do Caminho) |
| Confiança | Lookup | de `Departamento.Status de validação` |
| Confiança (override) | Select | opcional — exceção quando a linha diverge do departamento |

> OKR da empresa = linha com `Objetivo da empresa` vazio e `Departamento` vazio. OKR departamental aponta para um Objetivo da empresa.

**Key Results**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | quantitativo e medível |
| Objective | Relation → Objectives | single |
| DRI | Relation → Pessoas | single — **OBRIGATÓRIA** |
| Ciclo | Relation → Ciclos | single — obrigatória |
| Métrica relacionada | Relation → Métricas | single — opcional (KR que move uma métrica de saúde) |
| Unidade | Text | R$, %, nº |
| Valor inicial | Number | baseline |
| Meta | Number | alvo |
| Atual | Number | atualizado no check-in semanal |
| Progresso | Formula | `(Atual - Valor inicial) / (Meta - Valor inicial)` → barra 0-100% |
| Status | Select | No Caminho / Em Risco / Fora do Caminho |
| Initiatives | Relation → Initiatives | multi (N:N) |
| Confiança | Lookup | de `Objective.Departamento.Status de validação` |
| Confiança (override) | Select | opcional — exceção |

**Initiatives**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | alavanca/projeto |
| Key Results | Relation → Key Results | multi (N:N) |
| DRI | Relation → Pessoas | single |
| Ciclo | Relation → Ciclos | single — obrigatória |
| Status | Select | Não iniciada / Em andamento / Concluída / Bloqueada |
| Início | Date | habilita view de timeline |
| Fim | Date | habilita view de timeline |
| Tarefas | Relation → Tarefas | multi |

**Tarefas**
| Coluna | Tipo | Notas |
|---|---|---|
| Título | Text | atividade operacional |
| Initiative | Relation → Initiatives | single |
| DRI | Relation → Pessoas | single |
| Status | Select | A fazer / Fazendo / Feito |
| Prazo | Date | |

### 3.3 Camada permanente (Métricas — KPIs recorrentes, NÃO time-boxed; VAZIA)

**Métricas**
| Coluna | Tipo | Notas |
|---|---|---|
| Nome | Text | ex.: "Churn mensal", "CSAT onboarding", "Uptime" |
| Departamento | Relation → Departamentos | single |
| DRI | Relation → Pessoas | single |
| Unidade | Text | %, R$, nº, h |
| Meta / Limite | Number | valor-alvo ou guard-rail |
| Direção | Select | ↑ Maior é melhor / ↓ Menor é melhor |
| Frequência | Select | Semanal / Mensal / Trimestral |
| Valor atual | Number | atualizado na frequência definida |
| Status | Select | Saudável / Atenção / Crítico |
| Confiança | Lookup | de `Departamento.Status de validação` |
| Confiança (override) | Select | opcional — exceção |

### 3.4 Histórico (Check-ins — trajetória de KRs e Métricas; VAZIA)

**Check-ins** *(9ª tabela — decisão Step 08)*
| Coluna | Tipo | Notas |
|---|---|---|
| Data | Date | data do check-in |
| Tipo | Select | KR / Métrica |
| Key Result | Relation → Key Results | single — opcional (preenchido se Tipo = KR) |
| Métrica | Relation → Métricas | single — opcional (preenchido se Tipo = Métrica) |
| Valor | Number | valor registrado naquele check-in |
| Comentário | Text | por que está on/off track |
| Registrado por | Relation → Pessoas | single |

> Cada linha é um snapshot semanal. Permite linha de tendência por KR/Métrica — diferença entre "foto" e "trajetória".

### 3.5 Select options (cores semânticas)

| Tabela.Coluna | Opções | Cores |
|---|---|---|
| Objectives.Status (formula) | No Caminho / Em Risco / Fora do Caminho | 🟢 / 🟡 / 🔴 (≥70% / 40-70% / <40%) |
| Key Results.Status | No Caminho / Em Risco / Fora do Caminho | 🟢 / 🟡 / 🔴 |
| Initiatives.Status | Não iniciada / Em andamento / Concluída / Bloqueada | ⚪ / 🔵 / 🟢 / 🔴 |
| Tarefas.Status | A fazer / Fazendo / Feito | ⚪ / 🔵 / 🟢 |
| Métricas.Status | Saudável / Atenção / Crítico | 🟢 / 🟡 / 🔴 |
| Métricas.Direção | ↑ Maior é melhor / ↓ Menor é melhor | 🔵 / 🟠 |
| Métricas.Frequência | Semanal / Mensal / Trimestral | ⚪ / 🔵 / 🟣 |
| Pessoas.Status | Ativo / A definir / Em transição | 🟢 / ⚪ / 🟡 |
| Departamentos.Status de validação | Validado / A validar | 🟢 / 🟡 |
| {Objectives,KR,Métricas}.Confiança (override) | Validado / A validar | 🟢 / 🟡 |
| Ciclos.Tipo | Mensal / Trimestral / Anual | 🔵 / 🟣 / 🟠 |
| Check-ins.Tipo | KR / Métrica | 🔵 / 🟣 |

## 4. Views

### 4.1 Globais (6) — em "Visões Consolidadas"
| View | Tabela-fonte | Filtro | Group-by | Layout |
|---|---|---|---|---|
| Todos os OKRs | Objectives | — | Departamento | Tabela |
| OKRs por Ciclo | Objectives | `Ciclo.Vigente = true` | Ciclo | Tabela |
| Meus KRs | Key Results | `DRI = User()` | Ciclo | Tabela |
| Initiatives Ativas | Initiatives | `Status != "Concluída"` | Status | Board |
| Painel de Saúde Geral | Métricas | — | Departamento | Tabela |
| Pendências de Validação | Departamentos + Objectives | `Confiança = "A validar"` | Departamento | Tabela (checklist) |

> ⚠️ "Meus KRs" usa `User()` — se o filtro nativo não aceitar, fallback é guia manual no audit.
> Histórico de Check-ins é consultado pelo detalhe de cada linha de KR/Métrica (sub-view embutida), não como view global.

### 4.2 Por Departamento (5 subpages × 3 views = 15) + 1 view de Suporte
Para cada departamento (Relacionamento, Vendas, Marketing, Financeiro, Desenvolvimento):
- **OKRs de {Dept}** — Objectives, filtro `Departamento = {Dept}`, group by Ciclo
- **KRs de {Dept}** — Key Results, filtro `Objective.Departamento = {Dept}`, group by Status
- **Painel de Saúde de {Dept}** — Métricas, filtro `Departamento = {Dept}`, group by Status

**View extra — Suporte** (dentro da subpage Relacionamento): Métricas + KRs filtrados ao sub-processo Suporte.

Total: 6 globais + 15 por departamento + 1 de Suporte = **22 views**.

## 5. Trade-offs — decididos

1. **Tabela Tarefas** — ✅ criada (vazia). Step 08.
2. **Initiatives timeline** — ✅ colunas Início/Fim. Step 08.
3. **Métricas recorrentes** — ✅ Opção B: tabela Métricas separada + Relation KR→Métrica. Step 08.
4. **Vocabulário de status** — ✅ pt-BR: No Caminho / Em Risco / Fora do Caminho. Step 08.
5. **Sinalização de confiança** — ✅ B + D + view de pendências. Step 08.
6. **Granularidade de Ciclos** — ✅ tabela única com campo Tipo. Step 08.
7. **Seed de lookups** — ✅ Departamentos/Pessoas/Ciclos semeadas no config; operacionais vazias. Step 08.
8. **Cascata OKR da empresa** — ✅ self-relation `Objetivo da empresa` em Objectives. Step 08.
9. **Histórico de check-ins** — ✅ 9ª tabela Check-ins. Step 08.
10. **Locking da Database** — ✅ subpages da Database travadas no config. Step 08.
11. **Handoff Vendas→Relacionamento** — ❌ fora de escopo (é CRM/jornada do cliente, não backoffice de OKR). Step 08.
12. **Suporte** — View dentro de Relacionamento. Step 03.
13. **OKR individual** — fora de escopo (brief). Cascata para na camada Departamento.

## Nota

**Estrutura:** 9 tabelas, 20 subpages, 22 views. As 3 tabelas lookup (Departamentos, Pessoas, Ciclos) são semeadas no run de configuração; as 6 tabelas operacionais (Objectives, Key Results, Initiatives, Tarefas, Métricas, Check-ins) são entregues **VAZIAS** — o time da Nexuz popula OKRs, métricas e check-ins. Os OKRs e KPIs candidatos do inventário consolidado são semente sugerida, não dados a inserir.
