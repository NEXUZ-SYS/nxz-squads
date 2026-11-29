---
task: generate-feedback
order: 2
input:
  - squads/nxz-context-briefings/output/review.md (seção: Pontuações)
  - squads/nxz-context-briefings/output/briefing-draft.md
output:
  - squads/nxz-context-briefings/output/review.md (documento completo, adicionando seção: Feedback)
---

# Tarefa: Gerar Feedback Detalhado

Compilar o feedback acionável com base nas pontuações, separando problemas bloqueadores de sugestões de melhoria, e emitir o veredicto final de aprovação.

## Processo

1. **Ler as pontuações produzidas na tarefa anterior.** Carregar a seção "Pontuações" do `review.md` e identificar todos os critérios com pontuação abaixo de 4 e todos os critérios com pontuação 3 ou abaixo.

2. **Classificar problemas por severidade.** Para cada critério com pontuação abaixo de 5, determinar:
   - `[BLOQUEADOR]`: problema que compromete a utilidade do briefing ou viola requisitos obrigatórios (ex: nomenclatura errada, seção crítica ausente). Impede aprovação.
   - `[SUGESTÃO]`: melhoria desejável mas que não compromete a entrega (ex: profundidade levemente abaixo, formatação inconsistente em detalhe menor).

3. **Redigir feedback acionável por problema.** Para cada problema identificado:
   - Indicar localização exata (seção, parágrafo ou trecho)
   - Descrever o problema de forma objetiva
   - Fornecer instrução de correção específica (não "melhorar o texto", mas "substituir X por Y" ou "adicionar lista de N itens cobrindo Z")

4. **Organizar o feedback em ordem de prioridade.** Listar primeiro todos os `[BLOQUEADOR]`es, depois as `[SUGESTÃO]`ões. Dentro de cada categoria, ordenar do mais impactante para o menos.

5. **Emitir veredicto final.** Com base nas pontuações e nos bloqueadores identificados:
   - `APROVADO`: média >= 4.0 e nenhum `[BLOQUEADOR]`
   - `APROVADO COM RESSALVAS`: média >= 4.0 mas com `[SUGESTÃO]`ões relevantes e nenhum `[BLOQUEADOR]`
   - `REQUER REVISÃO`: qualquer `[BLOQUEADOR]` presente ou média < 4.0

## Output Format

```
# Revisão de Qualidade: [Tópico]

[seção de Pontuações — mantida da tarefa anterior]

---

## Feedback Detalhado

### Bloqueadores (requerem correção antes da aprovação)

#### [BLOQUEADOR] [Descrição curta do problema]
**Localização:** Seção [X], parágrafo [Y]
**Problema:** [Descrição objetiva]
**Correção:** [Instrução específica de como corrigir]

---

### Sugestões de Melhoria (opcionais)

#### [SUGESTÃO] [Descrição curta]
**Localização:** Seção [X], parágrafo [Y]
**Problema:** [Descrição objetiva]
**Sugestão:** [Instrução de melhoria]

---

## Veredicto Final
**Resultado:** APROVADO | APROVADO COM RESSALVAS | REQUER REVISÃO
**Resumo:** [1-2 frases explicando o veredicto]
**Próximos Passos:** [O que deve acontecer a seguir]
```

## Output Example

```
## Feedback Detalhado

### Bloqueadores (requerem correção antes da aprovação)

#### [BLOQUEADOR] Seção "Público-Alvo" abaixo da profundidade mínima
**Localização:** Seção "Público-Alvo", parágrafo único
**Problema:** O plano define "1 parágrafo + lista de perfis". A seção contém apenas 1 parágrafo de 2 linhas sem a lista de perfis de usuário.
**Correção:** Adicionar lista com 3-5 perfis de usuário distintos (ex: cozinheiro de linha, chefe de praça, gerente de operação) com descrição de 1 linha cada, indicando qual necessidade cada perfil tem em relação ao KDS.

---

### Sugestões de Melhoria (opcionais)

#### [SUGESTÃO] Seção "Integrações" usa lista em vez de tabela
**Localização:** Seção "Integrações"
**Problema:** Briefings de referência usam tabela com colunas "Produto | Tipo de Integração | O que sincroniza". Esta seção usa apenas lista simples.
**Sugestão:** Converter para tabela de 3 colunas para manter consistência com o formato dos demais briefings de produto. Não é bloqueador pois a informação está presente e correta.

#### [SUGESTÃO] Ausência de exemplos de uso na Visão Geral
**Localização:** Seção "Visão Geral", parágrafo 2
**Problema:** Briefings de referência incluem pelo menos um exemplo de cenário de uso concreto. Esta seção é mais abstrata.
**Sugestão:** Adicionar frase de exemplo como "Em um restaurante de 80 lugares com duas praças, o KDS pode ser configurado com um monitor por praça, recebendo apenas os pedidos de sua estação."

---

## Veredicto Final
**Resultado:** REQUER REVISÃO
**Resumo:** O documento tem boa qualidade geral (média 4.2/5) mas possui 1 bloqueador: a seção "Público-Alvo" está incompleta em relação ao plano aprovado. As sugestões são melhorias desejáveis mas não impedem a entrega após correção do bloqueador.
**Próximos Passos:** Bianca Briefing deve corrigir o bloqueador identificado e reenviar para aprovação. As sugestões podem ser aplicadas junto com a correção ou deixadas para uma iteração futura.
```

## Critérios de Qualidade

- Todo `[BLOQUEADOR]` tem localização exata e instrução de correção específica e acionável.
- Toda `[SUGESTÃO]` tem justificativa que a distingue de um bloqueador.
- Veredicto final é consistente com as pontuações e com a presença ou ausência de bloqueadores.
- Próximos Passos indicam claramente o que deve acontecer após a revisão.

## Veto Conditions

- Veredicto `APROVADO` emitido com qualquer item classificado como `[BLOQUEADOR]` presente: reverter para `REQUER REVISÃO`.
- Feedback sem instrução de correção (apenas descrição do problema): completar todas as correções antes de entregar.
- Seção "Próximos Passos" ausente: adicionar antes de finalizar o documento de revisão.
