# Configuração Inicial — Run 2026-05-15-210006

**Data:** 2026-05-15

## doc_target
`model-only` — Só modelar, não criar agora.
O run produz o schema design completo (Step 07) e para no checkpoint de
aprovação do schema (Step 08). Steps 09-13 (configurar Doc/Pages/Tables/Views
no Coda + auditar + documentar) ficam para um run futuro de configuração.

## escopo
`completo` — 6 departamentos (Vendas, Relacionamento, Marketing, Financeiro,
Desenvolvimento, Suporte). O schema design cobre os 6.

## mcp_policy
`mcp-first-playwright-fallback` — MCP Coda (`mcp__claude_ai_Coda__*`) é a via
primária para toda operação no Coda. Se uma feature específica não existir no
MCP, é permitido usar **Playwright CLI** (skill `playwright-cli`, contra o
perfil de browser persistente — nunca Playwright MCP) como último recurso.
Decisão do usuário neste checkpoint, sobrepõe o desenho original
("MCP exclusivo"). Os arquivos da squad (squad.yaml, configurator.agent.md,
step-09, data files) serão ajustados para refletir esta política.

## reference_inputs
`relationship-docs-only` — Apenas os 5 docs em `context/contexto do relacionamento/`:
- jornada-cliente-nxz-interna-v1.0.md
- jornada-cliente-nxz-externa-v1.0.md
- playbook-relacionamento-nxz-v1.1.md
- onboarding-checklist-cadencia-nxz-v1.0.md
- plano-implantacao-pipefy-nxz-v1.0.md

O PDD-NXZ-VENDAS-001 NÃO será consumido nesta execução. Consequência:
**Relacionamento** é mapeado com alta confiança; **Vendas, Marketing,
Financeiro, Desenvolvimento e Suporte** entram como gaps a descobrir no
checkpoint Step 03.
