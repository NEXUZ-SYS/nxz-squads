---
execution: subagent
agent: squads/nxz-coda-backoffice/agents/researcher
inputFile: squads/nxz-coda-backoffice/output/research-focus.md
outputFile: squads/nxz-coda-backoffice/output/research-brief.md
model_tier: fast
---

# Step 05: Pesquisa OKR + Padrões Coda

## Context Loading

Carregar antes de executar:
- `squads/nxz-coda-backoffice/output/research-focus.md` — foco e orçamento do checkpoint 04
- `squads/nxz-coda-backoffice/output/consolidated-inventory.md` — entender contexto Nexuz (vindo do checkpoint 03)
- `squads/nxz-coda-backoffice/pipeline/data/research-brief.md` — versão template gerada no build (referência inicial)
- `squads/nxz-coda-backoffice/pipeline/data/anti-patterns.md` — anti-patterns a reforçar

## Instructions

### Process

1. **Executar task `research-okr-framework`** (1 busca máximo): hierarquia OKR canônica, cardinalidade, ciclos, status canônico de KR.
2. **Executar task `research-coda-patterns`** (1 busca máximo): estrutura de Pages, tabelas mínimas, views recomendadas, anti-patterns.
3. **Executar task `compile-research-brief`**: consolidar em 6 seções (OKR framework, Coda patterns, anti-patterns, vocabulário canônico, termos a evitar, fontes).
4. Salvar versão final em `output/research-brief.md` (versão template em `pipeline/data/` permanece como fallback).
5. Garantir limite de **2 páginas** — eliminar redundâncias, manter tabelas/listas.

## Output Format

```markdown
# Research Brief — OKR & Coda Backoffice

## 1. OKR — Framework canônico
{Hierarquia 4 níveis + cardinalidade + ciclos + status}

## 2. Coda — Padrão para Docs de OKR/Backoffice
{Pages structure + tabelas mínimas + views + coluna Progresso}

## 3. Anti-patterns conhecidos
{lista}

## 4. Vocabulário canônico
{lista}

## 5. Termos a evitar
{lista}

## 6. Fontes consultadas
- {URL}: {1 linha}
```

## Output Example

```markdown
# Research Brief — OKR & Coda Backoffice

## 1. OKR — Framework canônico

```
Objective (qualitativo)
└── Key Result (3-5 por O, 1 DRI)
    └── Initiative (alavanca, N por KR)
        └── Task (operacional, opcional)
```

Regras: 1 O → 3-5 KRs; 1 KR → 1 DRI obrigatório. Ciclo OKR: trimestral. Check-in: semanal.
Status de KR: On Track (verde, ≥70%) / At Risk (amarelo, 40-70%) / Off Track (vermelho, <40%).

## 2. Coda — Padrão para Docs de OKR/Backoffice

Estrutura de Pages: raiz + Database (lookups+operacionais) + Visões Consolidadas + Por Departamento.

Tabelas mínimas: Departamentos, Pessoas, Ciclos (lookups) + Objectives, Key Results, Initiatives, Tarefas (operacionais).

Views recomendadas: Todos os OKRs (agrupado Departamento), OKRs por Ciclo (filtrado Vigente), Meus KRs (`DRI=User()`), Initiatives Ativas (Board agrupado Status).

Coluna Progresso (formula): `Atual / Meta * 100`.

## 3. Anti-patterns
- Tabela monstro (O + KR + Task na mesma linha) → quebra views
- KR sem DRI → lista de desejos
- Sem coluna Ciclo → impossível filtrar trimestre
- Pages flat → 6 departamentos viram caos

## 4. Vocabulário canônico
Objective, Key Result, Initiative, Task, DRI, Ciclo, Cascata, Relation, Subpage, Select options, Lookup, On Track / At Risk / Off Track.

## 5. Termos a evitar
"Talvez" / "Provavelmente" → "candidato a validar".
"Bíblia" / "Receita de bolo" → "referência canônica".
"Foreign key" → "Relation". "Banco de dados" → "Tabela / Doc".

## 6. Fontes consultadas
- whatmatters.com — definição canônica Doerr
- en.wikipedia.org/wiki/Objectives_and_key_results
- coda.io/resources/guides/building-an-okr-doc-in-coda — template oficial
- coda.io/blog/okrs/okr-cheat-sheet — 10 best practices
- help.coda.io — Pages, Subpages, Relation columns
```

## Veto Conditions

Reject and redo if ANY are true:
1. Mais de 3 buscas web realizadas.
2. Documento ultrapassa 2 páginas.
3. Alguma seção foi omitida.
4. Há recomendação sem fonte citada.

## Quality Criteria

- [ ] 6 seções presentes e na ordem.
- [ ] No máximo 3 buscas web realizadas.
- [ ] Cada fonte citada tem URL + 1 linha.
- [ ] Anti-patterns (≥3) listados.
- [ ] Vocabulário canônico e termos a evitar presentes.
