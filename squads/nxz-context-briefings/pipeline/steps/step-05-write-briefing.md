---
agent: writer
execution: inline
inputFile: squads/nxz-context-briefings/output/briefing-plan.md
outputFile: squads/nxz-context-briefings/output/briefing-draft.md
---

# Escrita do Briefing

## Objetivo

Escrever o briefing completo seguindo o plano aprovado e enriquecido com a pesquisa.

## Instrucoes

1. Ler o plano aprovado em `output/briefing-plan.md`
2. Ler os findings da pesquisa em `output/research-findings.md`
3. Ler o briefing de referencia correspondente em `context/`
4. Ler os exemplos de output em `pipeline/data/output-examples.md`
5. Executar as tasks do agente writer em ordem:
   - write-briefing: escrever o briefing completo
   - refine-briefing: auto-revisao e refinamento
6. Salvar o resultado no outputFile

## Regras de Escrita

- Usar "nxz" em vez de "Nexuz" em todo o documento (exceto contexto historico)
- Manter a estrutura e profundidade do briefing de referencia
- Para briefings de produto: descrever cada modulo em detalhe (funcionalidades, problemas resolvidos, personas que utilizam, integracoes)
- Escrever em Portugues (Brasil)
- Tom profissional e objetivo -- sem marketing fluff
- O documento deve ser util tanto para humanos quanto para agentes IA
