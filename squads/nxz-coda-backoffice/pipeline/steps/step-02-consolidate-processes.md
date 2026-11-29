---
execution: subagent
agent: squads/nxz-coda-backoffice/agents/levantador
inputFile: squads/nxz-coda-backoffice/output/config.md
outputFile: squads/nxz-coda-backoffice/output/consolidated-inventory-partial.md
model_tier: powerful
---

# Step 02: Consolidar processos existentes

## Context Loading

Carregar antes de executar:
- `squads/nxz-coda-backoffice/output/config.md` — escopo definido no checkpoint 01
- `squads/nxz-coda-backoffice/_build/discovery.yaml` — contexto da squad (purpose, inputs)
- `squads/nxz-backoffice-processes/output/2026-04-16-165948/v6/process-design-document.md` — PDD-NXZ-VENDAS-001 (alta confiança)
- `context/contexto do relacionamento/jornada-cliente-nxz-interna-v1.0.md`
- `context/contexto do relacionamento/jornada-cliente-nxz-externa-v1.0.md`
- `context/contexto do relacionamento/playbook-relacionamento-nxz-v1.1.md`
- `context/contexto do relacionamento/onboarding-checklist-cadencia-nxz-v1.0.md`
- `context/contexto do relacionamento/plano-implantacao-pipefy-nxz-v1.0.md`
- `squads/nxz-coda-backoffice/pipeline/data/research-brief.md` — referência canônica OKR + Coda
- `squads/nxz-coda-backoffice/pipeline/data/domain-framework.md` — metodologia operacional
- `squads/nxz-coda-backoffice/pipeline/data/anti-patterns.md` — erros a evitar

## Instructions

### Process

1. **Executar task `consolidate-from-existing-docs`** (extrair entidades por departamento mapeado: Vendas + Relacionamento). Cada entrada com campo Fonte literal e confiança (alta).
2. **Executar task `identify-gaps`** (comparar com 6 departamentos esperados, listar 4 ausentes + lacunas remanescentes, preparar pacote de descoberta para cada ausente — 3-4 perguntas focadas).
3. Salvar inventário **parcial** (Vendas + Relacionamento + gaps report) em `output/consolidated-inventory-partial.md`.
4. **Não fazer descoberta guiada ainda** — isso fica para o checkpoint 03 com o usuário.

## Output Format

```markdown
# Inventário Parcial — Backoffice Nexuz

## Departamento: Vendas
**Fonte:** {PDD ref} (confiança: alta)
[seções: Processos / OKRs candidatos / Métricas / Gaps]

## Departamento: Relacionamento
**Fonte:** {docs ref} (confiança: alta)
[seções idem]

## Relatório de Gaps
### Departamentos ausentes (4)
- {dept}: {pacote de descoberta com 3-4 perguntas pré-formatadas}

### Lacunas em departamentos mapeados
- {Vendas}: {lista}
- {Relacionamento}: {lista}
```

## Output Example

```markdown
# Inventário Parcial — Backoffice Nexuz

## Departamento: Vendas
**Fonte:** PDD-NXZ-VENDAS-001 run 2026-04-16 §4-7 (confiança: alta)
**Responsável principal:** Time de Vendas (Comercial)
**Ciclo:** Mensal (forecast) + Trimestral (OKR)

### Processos
- Captação de leads (inbound + outbound) [Fonte: PDD §4.1]
- Qualificação BANT [Fonte: PDD §4.2]
- Demo / POC [Fonte: PDD §5.1]
- Negociação e fechamento [Fonte: PDD §5.3]
- Handoff para Implantação [Fonte: PDD §6.1]

### OKRs candidatos (a confirmar com líder)
- **O:** Acelerar aquisição previsível de novos clientes FS [confiança: média, inferido]
- **KR1:** Atingir R$ X em MRR novo no trimestre
- **KR2:** Reduzir ciclo médio de venda para Y dias
- **KR3:** Manter taxa de conversão demo→fechamento ≥ Z%

### Métricas
- MRR novo, ciclo de venda, taxa de conversão por etapa, CAC [Fonte: PDD §7]

### Gaps remanescentes
- DRIs individuais por KR a definir no checkpoint de design
- Valores X, Y, Z numéricos a confirmar com líder de Vendas

## Departamento: Relacionamento
**Fonte:** 5 docs em context/contexto do relacionamento/ (confiança: alta)
[...]

## Relatório de Gaps

### Departamentos ausentes (4)
- Marketing: pacote de descoberta preparado (4 perguntas)
- Financeiro: pacote de descoberta preparado (4 perguntas)
- Desenvolvimento: pacote de descoberta preparado (4 perguntas)
- Suporte: pacote de descoberta preparado (4 perguntas)

### Pacote de descoberta — Marketing
1. Quais são os 2-3 processos principais do Marketing?
   - Opção A: Geração de demanda (inbound), conteúdo, eventos
   - Opção B: Mídia paga, SEO/SEM, parcerias
   - Opção C: Outro (descrever)
[... mais 3 perguntas com opções A/B/C ...]
```

## Veto Conditions

Reject and redo if ANY are true:
1. Vendas ou Relacionamento ficou sem seção no inventário parcial.
2. Algum departamento ausente tem pacote com mais de 4 perguntas.
3. Há entradas sem campo Fonte.

## Quality Criteria

- [ ] 2 departamentos mapeados (Vendas + Relacionamento) com seção completa.
- [ ] 4 departamentos ausentes listados com pacote de descoberta (3-4 perguntas cada).
- [ ] Cada pergunta tem 2-4 opções pré-formatadas.
- [ ] Confiança (alta/média) explícita por entrada.
