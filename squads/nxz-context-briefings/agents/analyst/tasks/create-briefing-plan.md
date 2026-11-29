---
task: create-briefing-plan
order: 2
input:
  - squads/nxz-context-briefings/output/briefing-plan.md (seção: Análise de Referência)
  - _opensquad/_memory/company.md
  - context/ (pasta com todos os briefings de referência, para verificação de consistência cruzada)
output:
  - squads/nxz-context-briefings/output/briefing-plan.md (documento completo)
---

# Tarefa: Criar Plano de Briefing

Criar o plano detalhado seção a seção para o novo briefing, com base na análise de referência, indicando o que muda, o que permanece e o que é novo para o rebranding NXZ.

## Processo

1. **Partir da análise de referência.** Ler a seção "Análise de Referência" produzida na tarefa anterior e o `company.md` para entender o contexto atual da NXZ pós-rebranding.

2. **Definir a estrutura do novo briefing.** Para cada seção da referência, tomar uma decisão: `[MANTÉM]`, `[ADAPTA]`, `[NOVO]` ou `[REMOVE]`, com justificativa. Adicionar seções novas necessárias para cobrir elementos do rebranding que não existiam no documento de referência.

3. **Detalhar o escopo de cada seção.** Para cada seção planejada, especificar:
   - Conteúdo esperado (o que deve ser coberto)
   - Profundidade alvo (ex: "2-3 parágrafos", "lista com 5-8 itens")
   - Fontes de insumo para a redatora (achados de pesquisa, referência, company.md)
   - Dependências de outras seções (ex: "referenciar módulos definidos na seção anterior")

4. **Verificar consistência cruzada.** Comparar o plano com outros briefings já existentes na pasta `context/` para garantir que termos, estrutura e profundidade estejam alinhados entre documentos relacionados.

5. **Finalizar o plano completo.** Escrever o `briefing-plan.md` completo com todas as seções detalhadas, decisões justificadas e instruções claras para Bianca Briefing.

## Output Format

```
# Plano de Briefing: [Tópico]

**Tipo:** produto | negócio | persona
**Referência Base:** context/[arquivo]
**Data:** [data]

## Decisões de Estrutura

| Seção | Status | Justificativa |
|-------|--------|---------------|
| ...   | [MANTÉM/ADAPTA/NOVO/REMOVE] | ... |

## Plano Detalhado por Seção

### [Nome da Seção]
**Status:** [MANTÉM/ADAPTA/NOVO]
**Conteúdo Esperado:** [descrição do que deve ser coberto]
**Profundidade:** [estimativa]
**Insumos:** [de onde a redatora deve tirar as informações]
**Notas:** [instrução adicional ou restrição]

---

## Decisões e Justificativas
[Lista de decisões não óbvias com raciocínio]
```

## Output Example

```
# Plano de Briefing: NXZ Delivery

**Tipo:** produto
**Referência Base:** context/nxz-go-briefing.md
**Data:** 2026-03-24

## Decisões de Estrutura

| Seção | Status | Justificativa |
|-------|--------|---------------|
| Visão Geral do Produto | [ADAPTA] | Manter estrutura, atualizar nome e posicionamento NXZ |
| Público-Alvo | [MANTÉM] | Perfil de usuário idêntico ao da referência |
| Módulos e Funcionalidades | [ADAPTA] | Estrutura mantida, módulos específicos do Delivery |
| Integrações | [ADAPTA] | Referenciar NXZ ERP e NXZ Go explicitamente |
| Gestão de Entregadores | [NOVO] | Funcionalidade exclusiva do Delivery, sem referência anterior |
| Histórico de Versões | [REMOVE] | Não relevante para este tipo de briefing |

## Plano Detalhado por Seção

### Visão Geral do Produto
**Status:** [ADAPTA]
**Conteúdo Esperado:** O que é o NXZ Delivery, para que serve, qual problema resolve para restaurantes e operadores de delivery.
**Profundidade:** 2 parágrafos de 3-4 linhas cada
**Insumos:** research-findings.md (seção: Visão Geral), company.md (posicionamento NXZ)
**Notas:** Não usar "Nexuz" em nenhuma instância. Posicionar como solução nativa integrada ao ecossistema NXZ.

### Gestão de Entregadores
**Status:** [NOVO]
**Conteúdo Esperado:** Como o produto gerencia a frota de entregadores: cadastro, despacho, rastreamento, histórico.
**Profundidade:** 1 parágrafo + lista de 4-6 funcionalidades
**Insumos:** research-findings.md (seção: Entregadores)
**Notas:** Se a pesquisa não cobriu este módulo, registrar como [GAP] e indicar profundidade mínima possível.

## Decisões e Justificativas
- Seção "Integrações" foi mantida mas com instrução explícita de referenciar NXZ ERP e NXZ Go pelo nome correto, pois a referência usava nomes antigos.
- Seção "Gestão de Entregadores" foi adicionada porque o NXZ Delivery tem essa funcionalidade que não existe no NXZ Go, documento de referência usado.
```

## Critérios de Qualidade

- Todas as seções têm status de decisão explícito com justificativa registrada.
- Escopo e profundidade definidos para cada seção planejada.
- Plano é completo o suficiente para que a redatora não precise adivinhar o que escrever.
- Consistência terminológica verificada contra outros briefings existentes na pasta `context/`.

## Veto Conditions

- Plano com seções sem escopo definido (apenas título e status): completar o detalhamento antes de entregar.
- Nenhuma seção marcada como `[NOVO]` ou `[ADAPTA]` em um briefing de rebranding: revisar se as mudanças foram capturadas adequadamente.
- Plano produzido sem consultar `_opensquad/_memory/company.md`: reiniciar com leitura do arquivo de contexto da empresa.
