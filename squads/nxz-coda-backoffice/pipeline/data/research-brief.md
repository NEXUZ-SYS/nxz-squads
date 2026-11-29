# Research Brief — OKR & Coda Backoffice

Compilado pela fase de Design (squad `nxz-coda-backoffice`). Fonte canônica
para o Arquiteto desenhar o schema Coda e para a Configuradora materializar
a estrutura no Doc.

---

## 1. OKR — Framework canônico (Doerr / Intel / What Matters)

Hierarquia em 4 níveis:

```
Objective       (qualitativo, aspiracional)
└── Key Result  (quantitativo, medível — 3-5 por Objective, 1 DRI por KR)
    └── Initiative (alavanca/projeto que move o KR — múltiplas por KR)
        └── Task   (atividade operacional do dia a dia)
```

### Regras de cardinalidade
- 1 Objective → **3-5 KRs** (sweet spot; mais que 5 = falta de foco).
- 1 KR → **1 DRI** (Directly Responsible Individual) único e obrigatório.
- 1 KR → **N Initiatives** (alavancas concorrentes).
- 1 Initiative → **N Tasks** (operacional; opcional em backoffice).

### Ciclos
- **OKR:** trimestral (Q1, Q2, Q3, Q4 + ano).
- **Check-in de KR:** semanal ou quinzenal (atualização do campo `Atual`).
- **Cascata:** Empresa → Departamento → (opcional) Indivíduo.

### Status canônico de KR
| Status | Cor | Critério |
|---|---|---|
| On Track | Verde | `Atual / Meta ≥ 70%` e dentro do prazo |
| At Risk | Amarelo | `Atual / Meta` entre 40% e 70% ou risco no prazo |
| Off Track | Vermelho | `Atual / Meta < 40%` ou bloqueio identificado |

---

## 2. Coda — Padrão para Docs de OKR/Backoffice

### Estrutura de Pages recomendada

```
Backoffice Nexuz (page raiz — intro + navegação)
├── Database (subpages com tabelas base, sem filtro)
│   ├── Departamentos     (lookup base)
│   ├── Pessoas           (lookup base)
│   ├── Ciclos            (lookup base)
│   ├── Objectives
│   ├── Key Results
│   ├── Initiatives
│   └── Tarefas
├── Visões consolidadas (subpages com views filtradas globais)
│   ├── Todos os OKRs
│   ├── OKRs por Ciclo
│   ├── Meus KRs
│   └── Initiatives Ativas
└── Por Departamento (uma subpage por dept, views filtradas)
    ├── Vendas
    ├── Relacionamento
    ├── Marketing
    ├── Financeiro
    ├── Desenvolvimento
    └── Suporte
```

### Tabelas mínimas e relations

| Tabela | Tipo | Relations principais |
|---|---|---|
| Departamentos | Lookup | — |
| Pessoas | Lookup | Departamento (relation → Departamentos) |
| Ciclos | Lookup | — |
| Objectives | Operacional | Departamento, Ciclo, DRI |
| Key Results | Operacional | Objective, DRI, Ciclo, Initiatives (multi) |
| Initiatives | Operacional | Key Results (multi), DRI, Status |
| Tarefas | Operacional (opc.) | Initiative, DRI |

### Views recomendadas

| View | Tabela-fonte | Filtro | Group-by |
|---|---|---|---|
| Todos os OKRs | Objectives | — | Departamento |
| OKRs por Ciclo | Objectives | `Ciclo = thisRow` | Ciclo |
| Meus KRs | Key Results | `DRI = User()` | Ciclo |
| Initiatives Ativas | Initiatives | `Status != "Done"` | Key Result |

### Coluna Progresso (formula padrão)
```
Atual / Meta * 100
```
Display sugerido: progress bar com escala 0-100.

---

## 3. Anti-patterns conhecidos

- **Tabela monstro** (Objective + KR + Task na mesma linha) → quebra views, impossibilita filtros.
- **KR sem DRI** → vira lista de desejos, não OKR.
- **Sem coluna Ciclo nas operacionais** → impossível filtrar por trimestre depois.
- **Pages flat (sem subpages)** → 6 departamentos viram caos visual.
- **Copiar templates externos sem adaptar** → vocabulário e cardinalidade não casam com a realidade da empresa.

---

## 4. Vocabulário canônico (sempre usar)

Objective, Key Result, Initiative, Task, DRI, Ciclo, Cascata, Relation,
Subpage, Select options, Lookup, On Track / At Risk / Off Track.

## 5. Termos a evitar

- "Talvez", "Provavelmente" → substituir por "candidato a validar".
- "Bíblia", "Receita de bolo" → usar "referência canônica" / "padrão".
- "Foreign key" → usar Relation (termo do Coda).
- "Banco de dados" → Coda é doc-com-tabela; usar "Tabela" ou "Doc".

---

## 6. Fontes consultadas

- whatmatters.com — definição canônica de OKR (Doerr).
- en.wikipedia.org/wiki/Objectives_and_key_results — hierarquia.
- profit.co — Initiatives como nível separado.
- coda.io/resources/guides/building-an-okr-doc-in-coda — template oficial Coda OKR.
- coda.io/blog/okrs/okr-cheat-sheet — 10 best practices.
- help.coda.io — Pages, Subpages, Subtables (relation columns).
