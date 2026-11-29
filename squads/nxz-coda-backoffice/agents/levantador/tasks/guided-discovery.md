---
task: "Descoberta guiada com o usuário"
order: 3
input: |
  - gaps_report: Relatório de gaps com pacotes de descoberta (output da task 2)
  - consolidated_inventory_partial: Inventário inicial (output da task 1)
output: |
  - consolidated_inventory: Inventário consolidado final com os 6 departamentos preenchidos
---

# Descoberta guiada

Apresenta os pacotes de descoberta ao usuário via `AskUserQuestion` (uma batch
por departamento ausente) e consolida as respostas no inventário final. Cada
entrada vinda da descoberta é marcada como confiança **média** (a validar no design).

## Process

1. Para cada departamento ausente (Marketing, Financeiro, Desenvolvimento, Suporte):
   a. Apresentar contexto curto (1-2 linhas) sobre o que já se sabe.
   b. Disparar `AskUserQuestion` em **batch** com as 3-4 perguntas preparadas no pacote.
   c. **AGUARDE confirmação explícita** do usuário; NUNCA pre-fill APROVAR.
2. Para cada resposta:
   - Mapear para a seção do inventário (Processos, OKRs candidatos, DRI, Métricas, Ciclo).
   - Marcar **Fonte: Descoberta guiada — checkpoint 03 (confiança: média, validar no design)**.
3. Consolidar tudo em `consolidated-inventory.md` (formato uniforme: uma seção por departamento, mesmas subseções).
4. Listar **gaps remanescentes** em cada departamento ao final (mesmo após descoberta o design pode precisar de mais info).
5. Garantir que os 6 departamentos têm seção completa.

## Output Format

```markdown
# Inventário Consolidado — Backoffice Nexuz

> Run: {run-id}
> Departamentos: 6/6
> Fontes: PDD (2 deps, alta confiança), Descoberta guiada (4 deps, média confiança)

## Departamento: {Nome}
**Fonte:** {PDD/doc OU Descoberta guiada — checkpoint 03} (confiança: alta/média)
**Responsável principal:** {nome ou time}
**Ciclo:** {mensal/trimestral/anual}

### Processos
- {processo 1}

### OKRs candidatos
- **O:** {...}
- **KR:** {...}

### Métricas
- {KPI 1}

### Gaps remanescentes
- {gap 1}
```

## Output Example

```markdown
# Inventário Consolidado — Backoffice Nexuz

> Run: 2026-05-15-1430
> Departamentos: 6/6 cobertos
> Fontes: PDD (Vendas — alta), 5 docs (Relacionamento — alta), Descoberta guiada (4 deps — média)

## Departamento: Marketing
**Fonte:** Descoberta guiada — checkpoint 03 (confiança: média, validar no design)
**Responsável principal:** Camila Silva (Head of Marketing) [resposta do usuário]
**Ciclo:** Mensal (mídia paga) + Trimestral (OKR)

### Processos
- Geração de demanda inbound (conteúdo + SEO)
- Mídia paga (Google Ads + LinkedIn)
- Eventos e parcerias

### OKRs candidatos
- **O:** Acelerar geração de demanda qualificada para Vendas
- **KR1:** Atingir N MQLs/mês com taxa MQL→SQL ≥ X%
- **KR2:** Reduzir CPL para R$ Y
- **KR3:** Aumentar tráfego orgânico mensal em Z%

### Métricas
- MQLs gerados, CPL, CAC blended, taxa MQL→SQL, tráfego orgânico

### Gaps remanescentes
- Valores numéricos (N, X, Y, Z) a confirmar no design
- Handoff Marketing → Vendas (SLA de SQL aceito) ainda a definir

## Departamento: Vendas
**Fonte:** PDD-NXZ-VENDAS-001 run 2026-04-16 (confiança: alta)
[...]

## Departamento: Relacionamento
**Fonte:** 5 docs em context/contexto do relacionamento/ (confiança: alta)
[...]
```

## Quality Criteria

- [ ] Os 6 departamentos têm seção completa no inventário consolidado.
- [ ] Cada entrada vinda de descoberta tem **Fonte: Descoberta guiada** e confiança **média**.
- [ ] Cada departamento tem subseção "Gaps remanescentes".
- [ ] AskUserQuestion foi usado em batch (1 troca por departamento ausente).
- [ ] Nenhum checkpoint foi pré-aprovado.

## Veto Conditions

Reject and redo if ANY are true:
1. Algum departamento (dos 6) ficou sem seção.
2. Respostas do usuário foram pre-filled (violação da regra "nunca auto-approve").
3. Mais de 4 perguntas foram feitas para algum departamento ausente.
