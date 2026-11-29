---
type: checkpoint
outputFile: squads/nxz-coda-backoffice/output/research-focus.md
---

# Step 04: Definir foco da pesquisa

## Contexto

O inventário consolidado está pronto (6 departamentos cobertos). Antes de
acionar o Renato Referencia (pesquisador), precisamos definir o **foco da
pesquisa** — quais tópicos ele deve cobrir nas 2-3 buscas web permitidas.

Defaults sugeridos (já cobertos pelo research-brief gerado no build):
- OKR framework canônico (Doerr): hierarquia + cardinalidade + ciclos.
- Padrões Coda para OKR: estrutura de Pages, tabelas relacionadas, views recomendadas.
- Anti-patterns conhecidos.

## Perguntas

> AGUARDE confirmação explícita do usuário; NUNCA pre-fill APROVAR.

### Confirma o foco da pesquisa?
1. **Aceitar defaults** (OKR canônico + padrões Coda + anti-patterns) — recomendado
2. **Adicionar tópico específico** (você descreverá no próximo passo)
3. **Pular pesquisa** (usar apenas o research-brief existente — pula step 05)

### Qual o orçamento de buscas web?
1. **Padrão (2-3 buscas)** — recomendado
2. **Mínimo (1 busca)** — só refinar o brief existente
3. **Estendido (4-5 buscas)** — só se houver tópico crítico não coberto

### Há decisão de design que a pesquisa precisa ajudar a fechar?
1. **Não, defaults estão claros**
2. **Sim: Tarefas dentro ou fora do Coda?** (peso da decisão)
3. **Sim: Initiatives precisam de timeline (Gantt)?**
4. **Outro tópico** (descrever)

## Output

A resposta consolidada é gravada em `squads/nxz-coda-backoffice/output/research-focus.md`
com chaves: `focus_topics`, `search_budget`, `design_decision`. O Step 05
(Renato — pesquisa) lê este arquivo como `inputFile`.
