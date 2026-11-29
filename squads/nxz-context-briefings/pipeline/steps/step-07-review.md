---
agent: reviewer
execution: inline
inputFile: squads/nxz-context-briefings/output/briefing-draft.md
outputFile: squads/nxz-context-briefings/output/review.md
---

# Revisao de Qualidade

## Objetivo

Avaliar o briefing contra os criterios de qualidade definidos.

## Instrucoes

1. Ler o briefing draft em `output/briefing-draft.md`
2. Ler os criterios de qualidade em `pipeline/data/quality-criteria.md`
3. Ler o briefing de referencia correspondente em `context/`
4. Ler o contexto da empresa em `_opensquad/_memory/company.md`
5. Executar as tasks do agente reviewer em ordem:
   - score-content: pontuar cada criterio individualmente
   - generate-feedback: compilar feedback detalhado
6. Salvar o resultado no outputFile

## Verificacoes Obrigatorias

- Nomenclatura consistente (nxz, nao Nexuz)
- Todas as secoes do plano foram cobertas
- Informacoes nao se contradizem
- Consistencia com company.md e briefings existentes
- Documento e util para agentes IA e equipe interna
