---
task: refine-briefing
order: 2
input:
  - squads/nxz-context-briefings/output/briefing-draft.md
  - squads/nxz-context-briefings/output/briefing-plan.md
  - squads/nxz-context-briefings/output/research-findings.md
output:
  - squads/nxz-context-briefings/output/briefing-draft.md (versão refinada, sobrescreve o rascunho)
---

# Tarefa: Refinar o Briefing

Revisar o rascunho produzido, verificar completude, consistência interna e qualidade de linguagem, e produzir a versão final para entrega à Revisora.

## Processo

1. **Verificar completude contra o plano.** Ler `briefing-plan.md` e checar se cada seção planejada (exceto as marcadas `[REMOVE]`) está presente no rascunho com a profundidade esperada. Registrar qualquer seção ausente ou abaixo do escopo definido.

2. **Verificar consistência interna.** Ler o rascunho de forma linear para identificar:
   - Termos usados de forma inconsistente entre seções (ex: "painel" em uma seção, "dashboard" em outra para o mesmo elemento)
   - Informações contraditórias entre seções
   - Referências a outros produtos NXZ que usem nomenclatura incorreta ou desatualizada

3. **Auditar nomenclatura do rebranding.** Varrer o documento inteiro em busca de qualquer ocorrência de "Nexuz" ou de nomenclaturas antigas de produtos que devem estar como NXZ. Corrigir todas as ocorrências encontradas.

4. **Revisar qualidade de linguagem.** Verificar por:
   - Adjetivos promocionais sem respaldo factual (remover)
   - Parágrafos muito longos ou confusos (reescrever)
   - Frases que repetem informações já ditas em outra seção (consolidar ou remover)

5. **Atualizar metadados e Notas da Redação.** Mudar a versão do documento de "rascunho 1.0" para "rascunho refinado 1.1" e atualizar as Notas da Redação com as mudanças feitas no refinamento.

## Output Format

O output é o `briefing-draft.md` atualizado no mesmo formato do rascunho original, com a versão incrementada e as Notas da Redação atualizadas. Não é necessário criar um documento separado.

```
# [Título do Briefing]

**Tipo:** produto | negócio | persona
**Produto/Tópico:** [nome]
**Data:** [data]
**Versão:** rascunho refinado 1.1

---

[conteúdo revisado]

---

## Notas da Redação
- [notas originais]
- [Refinamento 1.1: mudanças aplicadas nesta etapa]
```

## Output Example

```
# Briefing de Produto: NXZ KDS

**Tipo:** produto
**Produto:** NXZ KDS
**Data:** 2026-03-24
**Versão:** rascunho refinado 1.1

---

## Visão Geral

O NXZ KDS (Kitchen Display System) é o sistema de exibição de pedidos para cozinha da NXZ. Substitui comandas impressas por uma interface digital em tempo real, reduzindo erros de preparo e acelerando o fluxo de atendimento em restaurantes, bares e operações de food service.

O sistema integra diretamente com o NXZ ERP e o NXZ Go, recebendo pedidos automaticamente sem necessidade de digitação manual na cozinha.

## Público-Alvo

Operadores de cozinha (cozinheiros, auxiliares, chefes de praça) e gerentes de operação que precisam de visibilidade sobre o fluxo de pedidos e o tempo de preparo.

## Funcionalidades Principais

- Exibição de pedidos em tempo real com atualização automática
- Suporte a múltiplos monitores por estação de preparo
- Alertas visuais para pedidos com tempo de preparo excedido
- Configuração de tempo-limite por categoria de prato
- Interface touch-friendly, sem necessidade de mouse ou teclado

## Integrações

- **NXZ ERP:** recebe pedidos diretamente do módulo de PDV
- **NXZ Go:** sincroniza pedidos de delivery para exibição na cozinha

---

## Notas da Redação
- A seção "Relatórios" foi omitida por gap de pesquisa (impacto baixo). Consultar time de produto para versão final.
- Refinamento 1.1: "food service em geral" removido do parágrafo 1 por redundância com exemplos anteriores. Seção "Público-Alvo" reescrita para remover adjetivo "em tempo real" duplicado (já presente em Funcionalidades). Terminologia "dashboard" corrigida para "painel" em consistência com o restante do documento.
```

## Critérios de Qualidade

- Versão do documento atualizada para "rascunho refinado 1.1".
- Nenhuma seção planejada ausente sem justificativa nas Notas da Redação.
- Zero ocorrências de "Nexuz" ou nomenclaturas antigas de produtos no corpo do texto.
- Notas da Redação registram todas as mudanças aplicadas no refinamento.

## Veto Conditions

- Versão do documento não incrementada após o refinamento: corrigir o metadado antes de entregar.
- Seção faltante identificada no passo 1 não foi corrigida nem justificada: completar ou documentar antes de entregar.
- Adjetivos promocionais identificados e não removidos: vetar entrega até correção.
