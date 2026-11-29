---
task: "Consolidar a partir de docs existentes"
order: 1
input: |
  - process_design_document: Caminho do PDD-NXZ-VENDAS-001 (squads/nxz-backoffice-processes/output/.../v6/process-design-document.md)
  - relationship_docs: 5 docs em context/contexto do relacionamento/
output: |
  - consolidated_inventory_partial: Inventário inicial em Markdown (departamentos Vendas + Relacionamento) com campo Fonte por entrada
---

# Consolidar a partir de docs existentes

Lê o PDD de Vendas + 5 docs de relacionamento e extrai entidades (processos,
OKRs, DRIs, métricas, ciclos) por departamento. Produz inventário inicial com
fonte explícita de alta confiança (PDD/doc).

## Process

1. Carregar o **PDD-NXZ-VENDAS-001** (`squads/nxz-backoffice-processes/output/2026-04-16-165948/v6/process-design-document.md`) e os 5 docs:
   - `jornada-cliente-nxz-interna-v1.0.md`
   - `jornada-cliente-nxz-externa-v1.0.md`
   - `playbook-relacionamento-nxz-v1.1.md`
   - `onboarding-checklist-cadencia-nxz-v1.0.md`
   - `plano-implantacao-pipefy-nxz-v1.0.md`
2. Para cada departamento já mapeado (Vendas, Relacionamento), extrair:
   - Processos principais (nome + descrição de 1 linha)
   - OKRs ou metas explícitos/inferíveis (marcar como "candidato a validar" quando inferido)
   - Responsáveis (DRIs ou times — nominais)
   - Métricas/KPIs citados
   - Ciclos (mensal, trimestral, anual)
3. Para cada entrada, registrar **Fonte** literal: `PDD-NXZ-VENDAS-001 §X.Y` ou `playbook-relacionamento-nxz-v1.1.md §Z`.
4. Marcar nível de **confiança**: alta (extraído literal de doc) ou média (inferido).
5. Salvar em `consolidated-inventory-partial.md` com uma seção por departamento.

## Output Format

```markdown
# Inventário Parcial — Backoffice Nexuz (extraído de docs)

## Departamento: {Nome}
**Fonte:** {PDD/doc + seção} (confiança: alta/média)
**Responsável principal:** {nome ou time}
**Ciclo:** {mensal/trimestral/anual}

### Processos
- {processo 1} — {descrição 1 linha} [Fonte: {ref}]

### OKRs candidatos
- **O:** {objetivo}
- **KR1:** {key result quantitativo}

### Métricas
- {KPI 1}, {KPI 2}

### Gaps remanescentes
- {gap 1}
```

## Output Example

```markdown
# Inventário Parcial — Backoffice Nexuz (extraído de docs)

## Departamento: Vendas
**Fonte:** PDD-NXZ-VENDAS-001 run 2026-04-16 §4-6 (confiança: alta)
**Responsável principal:** Time de Vendas (Comercial)
**Ciclo:** Mensal (forecast) + Trimestral (OKR)

### Processos
- Captação de leads (inbound + outbound) [Fonte: PDD §4.1]
- Qualificação BANT [Fonte: PDD §4.2]
- Demo / POC [Fonte: PDD §5.1]
- Negociação e fechamento [Fonte: PDD §5.3]
- Handoff para Implantação [Fonte: PDD §6.1]

### OKRs candidatos
- **O:** Acelerar aquisição previsível de novos clientes FS [confiança: média, inferido do PDD]
- **KR1:** Atingir R$ X em MRR novo no trimestre
- **KR2:** Reduzir ciclo médio de venda para Y dias
- **KR3:** Manter taxa de conversão demo→fechamento ≥ Z%

### Métricas
- MRR novo, ciclo de venda, taxa de conversão por etapa, CAC [Fonte: PDD §7]

### Gaps remanescentes
- DRIs individuais por KR a definir no checkpoint de design
- Valores numéricos (X, Y, Z) a confirmar com líder de Vendas
```

## Quality Criteria

- [ ] Os 2 departamentos com docs (Vendas, Relacionamento) têm seção completa.
- [ ] Cada entrada tem campo **Fonte** literal (PDD/doc + seção quando possível).
- [ ] Confiança (alta/média) marcada em cada entrada.
- [ ] Markdown válido, headers consistentes (`##` para dept, `###` para subsessões).

## Veto Conditions

Reject and redo if ANY are true:
1. Algum departamento documentado (Vendas ou Relacionamento) ficou sem seção.
2. Há entradas sem campo Fonte ou sem confiança marcada.
3. OKRs inferidos foram dados como certos (sem marcador "candidato a validar").
