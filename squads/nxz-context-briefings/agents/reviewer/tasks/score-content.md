---
task: score-content
order: 1
input:
  - squads/nxz-context-briefings/output/briefing-draft.md
  - pipeline/data/quality-criteria.md
  - context/ (briefings de referência para comparação)
  - _opensquad/_memory/company.md
output:
  - squads/nxz-context-briefings/output/review.md (seção: Pontuações)
---

# Tarefa: Pontuar o Conteúdo

Avaliar o briefing redigido contra cada critério de qualidade definido em `pipeline/data/quality-criteria.md`, atribuindo pontuação individual com justificativa e localização de evidências.

## Processo

1. **Ler todos os documentos de referência.** Carregar `briefing-draft.md`, `pipeline/data/quality-criteria.md`, os briefings de referência relevantes da pasta `context/` e `_opensquad/_memory/company.md`. Não iniciar avaliação sem leitura completa de todos esses arquivos.

2. **Avaliar cada critério individualmente.** Para cada critério listado em `quality-criteria.md`:
   - Ler o critério e sua definição de aprovação
   - Localizar evidências no `briefing-draft.md` (seção e parágrafo específicos)
   - Atribuir pontuação de 1 a 5
   - Registrar justificativa com referência à evidência localizada

3. **Verificar consistência com briefings de referência.** Comparar estrutura, profundidade e terminologia do rascunho com os briefings de referência da pasta `context/`. Avaliar o critério de consistência com nota e justificativa comparativa.

4. **Verificar alinhamento com contexto da empresa.** Usar `company.md` para verificar se o posicionamento, nomenclatura e valores descritos no briefing estão alinhados com o contexto atual da NXZ pós-rebranding.

5. **Calcular pontuação geral e emitir veredicto preliminar.** Calcular a média das pontuações e emitir veredicto preliminar: `APROVADO` (média >= 4.0, nenhum critério abaixo de 3) ou `REQUER REVISÃO`. O veredicto final será emitido pela próxima tarefa após a compilação do feedback.

## Output Format

```
# Revisão de Qualidade: [Tópico]

**Documento Avaliado:** squads/nxz-context-briefings/output/briefing-draft.md
**Data da Revisão:** [data]

## Pontuações por Critério

### [Nome do Critério]
**Pontuação:** [X]/5
**Evidência:** [Seção X, parágrafo Y: citação ou descrição do trecho avaliado]
**Justificativa:** [Por que recebeu esta pontuação]

---

## Pontuação Geral
**Média:** [X.X]/5
**Veredicto Preliminar:** APROVADO | REQUER REVISÃO
```

## Output Example

```
# Revisão de Qualidade: NXZ KDS

**Documento Avaliado:** squads/nxz-context-briefings/output/briefing-draft.md
**Data da Revisão:** 2026-03-24

## Pontuações por Critério

### Completude de Seções
**Pontuação:** 4/5
**Evidência:** Seção "Relatórios" ausente conforme Notas da Redação. Todas as demais 5 seções planejadas presentes.
**Justificativa:** Gap documentado adequadamente nas notas, impacto baixo. Penalização leve por ausência de seção prevista.

### Nomenclatura do Rebranding
**Pontuação:** 5/5
**Evidência:** Busca por "Nexuz" no documento: 0 ocorrências. Todos os produtos referenciados com nomenclatura NXZ.
**Justificativa:** Conformidade total com o rebranding em todo o documento.

### Profundidade por Seção
**Pontuação:** 3/5
**Evidência:** Seção "Público-Alvo" (parágrafo único de 2 linhas). Plano definia "1 parágrafo + lista". Lista ausente.
**Justificativa:** Seção abaixo da profundidade definida no plano. Não impede compreensão mas reduz utilidade como contexto para agentes.

### Consistência com Referência
**Pontuação:** 4/5
**Evidência:** Estrutura de módulos alinhada com context/nxz-erp-briefing.md. Tom e estilo preservados. Seção de Integrações usa formato diferente (sem tabela, apenas lista).
**Justificativa:** Alta fidelidade estrutural, desvio menor no formato de uma seção.

### Ausência de Linguagem Promocional
**Pontuação:** 5/5
**Evidência:** Varredura completa: nenhum adjetivo promocional não fundamentado encontrado.
**Justificativa:** Texto mantém tom técnico-informativo em todo o documento.

---

## Pontuação Geral
**Média:** 4.2/5
**Veredicto Preliminar:** APROVADO (com ressalvas — ver feedback detalhado)
```

## Critérios de Qualidade

- Todos os critérios de `quality-criteria.md` avaliados individualmente com pontuação e justificativa.
- Cada pontuação tem evidência com localização exata (seção e parágrafo ou trecho citado).
- Pontuação geral calculada corretamente com veredicto preliminar declarado.
- Verificação de nomenclatura do rebranding explicitamente documentada na avaliação.

## Veto Conditions

- Critério avaliado sem evidência localizada no documento: completar com referência antes de entregar.
- Pontuação geral calculada sem pontuar todos os critérios individualmente: reiniciar avaliação de forma completa.
- Avaliação produzida sem leitura do `quality-criteria.md`: descartar e reiniciar com leitura do arquivo.
