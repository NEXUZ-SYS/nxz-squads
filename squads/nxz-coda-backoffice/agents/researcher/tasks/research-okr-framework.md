---
task: "Pesquisar framework OKR canônico"
order: 1
input: |
  - research_focus: Foco da pesquisa definido no checkpoint 04 (squads/nxz-coda-backoffice/output/research-focus.md)
output: |
  - okr_findings: Achados sobre hierarquia OKR (4 níveis, cardinalidade, ciclos, DRI)
---

# Pesquisar framework OKR canônico

Busca focada (no máximo 1-2 buscas web) sobre o framework OKR (Objective → KR
→ Initiative → Task) e as regras de cardinalidade entre níveis. Saída é insumo
para a task `compile-research-brief`.

## Process

1. Realizar **1 busca máximo**: `"OKR framework hierarchy Doerr"` ou equivalente.
2. Priorizar fontes canônicas:
   - whatmatters.com (John Doerr — referência canônica)
   - en.wikipedia.org/wiki/Objectives_and_key_results
   - profit.co (Initiatives como nível separado)
3. Extrair APENAS:
   - Hierarquia em 4 níveis (Objective, Key Result, Initiative, Task)
   - Cardinalidade entre níveis (1 O → 3-5 KRs, 1 KR → 1 DRI, 1 KR → N Initiatives)
   - Ciclos padrão (OKR = trimestral, check-in = semanal/quinzenal)
   - Conceito de cascata (Empresa → Departamento → opcional Indivíduo)
4. Citar fonte (URL + 1 linha do que traz) para cada achado.

## Output Format

```markdown
## OKR — Findings

### Hierarquia
- Objective ({1 linha definindo})
- Key Result ({1 linha + regra cardinalidade})
- Initiative ({1 linha + relação com KR})
- Task ({1 linha + opcionalidade})

### Cardinalidade
- 1 Objective → {N} KRs (sweet spot {X-Y})
- 1 KR → 1 DRI (obrigatório)
- 1 KR → N Initiatives

### Ciclos
- OKR: {período}
- Check-in: {período}

### Fontes
- {URL}: {1 linha sobre o que essa fonte traz}
```

## Output Example

```markdown
## OKR — Findings

### Hierarquia
- **Objective**: meta qualitativa, aspiracional, inspiradora. Define a direção.
- **Key Result**: resultado quantitativo, medível, com prazo. Mede o progresso do Objective.
- **Initiative**: projeto/esforço concreto que move um ou mais KRs. É a alavanca.
- **Task**: atividade operacional do dia a dia. Opcional em OKR corporativo (pode viver em ferramenta de tasks).

### Cardinalidade
- 1 Objective → 3-5 KRs (sweet spot; mais que 5 indica falta de foco)
- 1 KR → 1 DRI (Directly Responsible Individual) — único e obrigatório
- 1 KR → N Initiatives (várias alavancas concorrentes)
- 1 Initiative → N Tasks (granular, opcional)

### Ciclos
- OKR: trimestral (Q1/Q2/Q3/Q4) + sumarização anual
- Check-in: semanal ou quinzenal (atualização do campo "Atual" do KR)

### Cascata
- Empresa → Departamento (sempre)
- Departamento → Indivíduo (opcional; melhor em empresas pequenas)

### Status canônico de KR
- On Track (verde): Atual/Meta ≥ 70% e no prazo
- At Risk (amarelo): 40-70% ou risco no prazo
- Off Track (vermelho): < 40% ou bloqueado

### Fontes
- whatmatters.com/articles/okr-meaning-definition-example: definição canônica Doerr (Intel/Google)
- en.wikipedia.org/wiki/Objectives_and_key_results: hierarquia formal e história
- profit.co/blog/okr-university/what-are-initiatives-in-okrs: Initiatives como 3º nível
```

## Quality Criteria

- [ ] 4 níveis da hierarquia descritos em 1 linha cada.
- [ ] Cardinalidade explícita (1→N) para todos os níveis.
- [ ] Pelo menos 2 fontes canônicas citadas (URL + 1 linha).
- [ ] No máximo 1-2 buscas web realizadas.

## Veto Conditions

Reject and redo if ANY are true:
1. Mais de 2 buscas web realizadas.
2. Algum nível da hierarquia ficou sem cardinalidade definida.
3. Achados sem fonte (URL) ao lado.
