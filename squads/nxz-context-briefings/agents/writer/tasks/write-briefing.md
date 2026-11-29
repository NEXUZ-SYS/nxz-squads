---
task: write-briefing
order: 1
input:
  - squads/nxz-context-briefings/output/briefing-plan.md
  - squads/nxz-context-briefings/output/research-findings.md
  - context/ (briefings de referência para consulta de estilo)
  - pipeline/data/output-examples.md
output:
  - squads/nxz-context-briefings/output/briefing-draft.md
---

# Tarefa: Redigir o Briefing

Escrever o briefing completo seguindo o plano aprovado, seção por seção, enriquecido com os achados de pesquisa e fiel ao estilo dos documentos de referência.

## Processo

1. **Ler todos os insumos antes de escrever.** Carregar `briefing-plan.md`, `research-findings.md`, o briefing de referência correspondente e `output-examples.md`. Somente começar a redigir após leitura completa.

2. **Redigir seção por seção conforme o plano.** Seguir a ordem e o escopo definidos no plano. Para cada seção:
   - Usar o conteúdo dos `research-findings.md` como fonte primária de informação
   - Respeitar a profundidade definida no plano (parágrafos, número de itens)
   - Manter o estilo e tom observados no briefing de referência
   - Usar exclusivamente a nomenclatura do rebranding NXZ (nunca "Nexuz")

3. **Aplicar decisões de adaptação.** Para seções marcadas como `[ADAPTA]`, aplicar as mudanças descritas no plano mantendo a estrutura base. Para seções `[NOVO]`, construir do zero com base nos achados de pesquisa.

4. **Tratar gaps com transparência.** Quando um `[GAP]` de pesquisa impactar uma seção, redigir o que for possível com base na confiança disponível e adicionar nota ao final do documento indicando o gap e seu impacto.

5. **Registrar decisões de escrita.** Manter uma seção de "Notas da Redação" ao final do rascunho com qualquer decisão tomada que não estava prevista no plano.

## Output Format

```
# [Título do Briefing]

**Tipo:** produto | negócio | persona
**Produto/Tópico:** [nome]
**Data:** [data]
**Versão:** rascunho 1.0

---

## [Seção 1]
[Conteúdo]

## [Seção 2]
[Conteúdo]

...

---

## Notas da Redação
- [Decisão tomada durante a escrita e justificativa]
- [Gap que impactou uma seção e como foi tratado]
```

## Output Example

```
# Briefing de Produto: NXZ KDS

**Tipo:** produto
**Produto:** NXZ KDS
**Data:** 2026-03-24
**Versão:** rascunho 1.0

---

## Visão Geral

O NXZ KDS (Kitchen Display System) é o sistema de exibição de pedidos para cozinha da NXZ. Substitui comandas impressas por uma interface digital em tempo real, reduzindo erros de preparo e acelerando o fluxo de atendimento em restaurantes, bares e operações de food service em geral.

O sistema é nativo ao ecossistema NXZ e integra diretamente com o NXZ ERP e o NXZ Go, recebendo pedidos automaticamente sem necessidade de digitação manual na cozinha.

## Público-Alvo

Cozinheiros, auxiliares de cozinha e chefes de praça que precisam acompanhar o fluxo de pedidos em tempo real. Gerentes de operação que buscam visibilidade sobre o tempo de preparo e o desempenho da cozinha.

## Funcionalidades Principais

- Exibição de pedidos em tempo real com atualização automática
- Suporte a múltiplos monitores por estação de preparo
- Alertas visuais para pedidos com tempo de preparo excedido
- Tempo-limite de preparo configurável por categoria de prato
- Interface touch-friendly, operável sem mouse ou teclado

## Integrações

- **NXZ ERP:** recebe pedidos diretamente do módulo de PDV
- **NXZ Go:** sincroniza pedidos de delivery para exibição na cozinha

---

## Notas da Redação
- A seção "Relatórios" foi omitida pois a pesquisa retornou `[GAP]` para este tema com impacto classificado como baixo. Recomenda-se consultar o time de produto antes de adicionar esta seção.
- A funcionalidade de compatibilidade de hardware não foi incluída pois as fontes apresentaram contradição não resolvida. Classificado como `[GAP]` de impacto médio.
```

## Critérios de Qualidade

- Todas as seções do `briefing-plan.md` estão presentes no rascunho, com as marcadas como `[REMOVE]` ausentes.
- Nenhuma ocorrência de "Nexuz" no corpo do documento (apenas em referências históricas sinalizadas).
- Profundidade de cada seção dentro da faixa definida no plano.
- Notas da Redação documentam todos os desvios e gaps que impactaram a escrita.

## Veto Conditions

- Rascunho produzido sem leitura dos insumos (`briefing-plan.md` e `research-findings.md`): descartar e reiniciar.
- Seção com status `[NOVO]` no plano ausente do rascunho sem justificativa nas Notas da Redação: completar antes de entregar.
- Uso de informação de pesquisa com confiança `[BAIXA]` sem sinalização no texto: corrigir antes de entregar.
