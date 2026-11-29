---
task: "Compilar research-brief final"
order: 3
input: |
  - okr_findings: Output da task 1
  - coda_patterns: Output da task 2
output: |
  - research_brief: Documento consolidado em squads/nxz-coda-backoffice/output/research-brief.md (≤ 2 páginas)
---

# Compilar research-brief final

Consolida os achados das tasks 1 e 2 em um único `research-brief.md` (≤ 2
páginas, denso). Inclui hierarquia OKR, padrões Coda, vocabulário canônico,
termos a evitar e fontes.

## Process

1. Carregar outputs das tasks 1 (`okr_findings`) e 2 (`coda_patterns`).
2. Estruturar em 6 seções:
   1. OKR — Framework canônico (hierarquia + cardinalidade + ciclos)
   2. Coda — Padrão para Docs de OKR/Backoffice (Pages + Tabelas + Views)
   3. Anti-patterns conhecidos
   4. Vocabulário canônico (sempre usar)
   5. Termos a evitar
   6. Fontes consultadas
3. Garantir limite de 2 páginas — eliminar redundâncias, manter listas e tabelas.
4. Salvar em `squads/nxz-coda-backoffice/output/research-brief.md` (sobrescrevendo o template gerado no build).

## Output Format

```markdown
# Research Brief — OKR & Coda Backoffice

## 1. OKR — Framework canônico
{Hierarquia 4 níveis, cardinalidade, ciclos, status}

## 2. Coda — Padrão para Docs de OKR/Backoffice
{Estrutura de Pages, tabelas mínimas, views, coluna Progresso}

## 3. Anti-patterns conhecidos
- {item 1}
- {item 2}

## 4. Vocabulário canônico
Objective, Key Result, ... (lista)

## 5. Termos a evitar
{lista}

## 6. Fontes consultadas
- {URL}: {1 linha}
```

## Output Example

```markdown
# Research Brief — OKR & Coda Backoffice

Compilado a partir das tasks 1 (OKR framework) e 2 (Coda patterns).
Limite: 2 páginas. Insumo direto para Aline Arquitetura.

## 1. OKR — Framework canônico (Doerr / Intel / What Matters)

Hierarquia em 4 níveis:
```
Objective       (qualitativo, aspiracional)
└── Key Result  (quantitativo — 3-5 por O, 1 DRI por KR)
    └── Initiative (alavanca/projeto — múltiplas por KR)
        └── Task   (operacional, opcional)
```

**Regras:**
- 1 O → 3-5 KRs (sweet spot)
- 1 KR → 1 DRI obrigatório
- Ciclo OKR: trimestral; check-in: semanal/quinzenal

**Status de KR:** On Track (verde) / At Risk (amarelo) / Off Track (vermelho)

## 2. Coda — Padrão para Docs de OKR/Backoffice

Estrutura de Pages: raiz + Database (lookups+operacionais) + Visões Consolidadas + Por Departamento.

Tabelas mínimas: Departamentos, Pessoas, Ciclos (lookups) + Objectives, Key Results, Initiatives, Tarefas (operacionais).

Views recomendadas: Todos os OKRs, OKRs por Ciclo, Meus KRs (`DRI=User()`), Initiatives Ativas.

Coluna Progresso (formula): `Atual / Meta * 100`.

## 3. Anti-patterns conhecidos
- Tabela monstro (Objective + KR + Task na mesma linha) → quebra views
- KR sem DRI → lista de desejos, não OKR
- Sem coluna Ciclo nas operacionais → impossível filtrar por trimestre
- Pages flat (sem subpages) → 6 departamentos viram caos

## 4. Vocabulário canônico
Objective, Key Result, Initiative, Task, DRI, Ciclo, Cascata, Relation, Subpage, Select options, Lookup, On Track / At Risk / Off Track.

## 5. Termos a evitar
"Talvez", "Provavelmente" → "candidato a validar".
"Bíblia", "Receita de bolo" → "referência canônica".
"Foreign key" → "Relation". "Banco de dados" → "Tabela / Doc".

## 6. Fontes consultadas
- whatmatters.com — definição canônica Doerr
- en.wikipedia.org/wiki/Objectives_and_key_results
- profit.co — Initiatives como nível separado
- coda.io/resources/guides/building-an-okr-doc-in-coda
- coda.io/blog/okrs/okr-cheat-sheet
- help.coda.io — Pages, Subpages, Relation columns
```

## Quality Criteria

- [ ] 6 seções presentes e na ordem.
- [ ] Documento cabe em 2 páginas (denso, sem floreio).
- [ ] Cada fonte citada tem URL + 1 linha.
- [ ] Vocabulário canônico e termos a evitar presentes.
- [ ] Anti-patterns (mínimo 3) listados.

## Veto Conditions

Reject and redo if ANY are true:
1. Documento ultrapassa 2 páginas.
2. Alguma seção foi omitida.
3. Há recomendação sem fonte citada.
