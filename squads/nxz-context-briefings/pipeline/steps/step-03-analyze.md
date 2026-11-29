---
agent: analyst
execution: subagent
inputFile: squads/nxz-context-briefings/pipeline/data/briefing-selection.md
outputFile: squads/nxz-context-briefings/output/briefing-plan.md
---

# Analise e Planejamento do Briefing

## Objetivo

Analisar o briefing de referencia existente e criar um plano detalhado para o novo briefing.

## Instrucoes

1. Ler o arquivo de selecao do briefing para entender o tipo escolhido
2. Ler o briefing de referencia correspondente em `context/`
3. Ler o contexto da empresa em `_opensquad/_memory/company.md`
4. Executar as tasks do agente analyst em ordem:
   - analyze-reference: extrair estrutura, secoes, profundidade
   - create-briefing-plan: criar plano secao por secao
5. Salvar o plano no outputFile

## Resultado Esperado

Um plano com:
- Lista de secoes do novo briefing
- Para cada secao: o que muda, o que permanece, o que e novo
- Para briefings de produto: lista de modulos com subsecoes planejadas
- Estimativa de profundidade por secao
