---
agent: researcher
execution: subagent
inputFile: squads/nxz-context-briefings/pipeline/data/briefing-selection.md
outputFile: squads/nxz-context-briefings/output/research-findings.md
---

# Pesquisa de Contexto

## Objetivo

Pesquisar informacoes atualizadas sobre o tema selecionado no checkpoint anterior.

## Instrucoes

1. Ler o arquivo de selecao do briefing para entender o tipo e escopo
2. Ler o briefing de referencia correspondente em `context/`
3. Ler o contexto da empresa em `_opensquad/_memory/company.md`
4. Executar as tasks do agente researcher em ordem:
   - research-topic: pesquisar web e documentacao
   - compile-sources: compilar findings em brief estruturado
5. Salvar o resultado no outputFile

## Contexto Adicional

- A empresa mudou de Nexuz para nxz
- Os briefings existentes servem como referencia de estrutura e conteudo
- Para briefings de produto, pesquisar cada modulo individualmente
- Para briefings de negocios, pesquisar posicionamento e mercado Food Service
- Para briefings de persona, pesquisar perfis de usuario no setor
