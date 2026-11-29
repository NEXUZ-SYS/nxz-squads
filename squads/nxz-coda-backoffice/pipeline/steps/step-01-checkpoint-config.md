---
type: checkpoint
outputFile: squads/nxz-coda-backoffice/output/config.md
---

# Step 01: Configuração Inicial

## Contexto

Este squad configura o **backoffice corporativo da Nexuz no Coda** (Doc + Pages
+ Tables + Columns + Views) para OKRs, Metas, Iniciativas e Tarefas dos 6
departamentos (Vendas, Relacionamento, Marketing, Financeiro, Desenvolvimento,
Suporte). A interação com o Coda usa o **MCP Coda** (`mcp__claude_ai_Coda__*`)
como via primária; Playwright CLI é fallback só quando o MCP não cobre uma feature.

A squad NÃO popula dados. Entrega esqueleto modelado para o time povoar.

## Perguntas

> AGUARDE confirmação explícita do usuário em cada pergunta; NUNCA pre-fill APROVAR.

### Onde criar a estrutura no Coda?
1. **Criar Doc novo** chamado "Backoffice Nexuz" (recomendado se ainda não existe)
2. **Usar Doc existente** (você fornece a URL no próximo passo)
3. **Apenas modelar sem criar agora** (gera schema design, configura depois)

### Qual o escopo desta execução?
1. **Completo** — Doc + Pages + Tables + Columns + Views (todos os 6 departamentos)
2. **Mínimo** — só Database (lookups + operacionais) + 4 views globais
3. **Iterativo** — 1 ou 2 departamentos primeiro, depois o restante

### Confirma a política "MCP Coda primeiro, Playwright CLI como fallback"?
1. **Sim, MCP primeiro / Playwright CLI fallback** (default — política do projeto)
2. **Quero conversar sobre isso antes de avançar**

### Quais reference inputs serão consumidos?
1. **PDD-NXZ-VENDAS-001 + 5 docs de relacionamento** (default — todos os disponíveis)
2. **Apenas PDD de Vendas**
3. **Apenas docs de relacionamento**

## Output

A resposta consolidada é gravada em `squads/nxz-coda-backoffice/output/config.md`
com 4 chaves: `doc_target`, `escopo`, `mcp_policy`, `reference_inputs`. O Step 02
(Lara Levantamento) lê este arquivo para iniciar a consolidação.
