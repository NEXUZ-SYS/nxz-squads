---
task: research-topic
order: 1
input:
  - pipeline/data/research-brief.md
  - checkpoint output (tipo de briefing selecionado: produto, negócio ou persona)
output:
  - squads/nxz-context-briefings/output/research-findings.md (seção: Achados Brutos)
---

# Tarefa: Pesquisar Tópico

Pesquisar o tópico do briefing selecionado usando busca web e fetch de páginas, mapeando funcionalidades, posicionamento ou perfis de usuário conforme o tipo de briefing.

## Processo

1. **Ler o contexto de entrada.** Verificar `pipeline/data/research-brief.md` e a saída do checkpoint para identificar o tipo de briefing (produto, negócio ou persona) e o tópico específico (ex: NXZ KDS, posicionamento de mercado, persona operador de restaurante).

2. **Executar pesquisa primária.** Usar `web_search` e `web_fetch` nas fontes oficiais da NXZ (site, documentação, blog) para o tópico identificado:
   - Para **produto**: mapear cada módulo, suas funcionalidades, integrações e público-alvo declarado.
   - Para **negócio**: pesquisar posicionamento, segmentos atendidos, diferenciais declarados e principais concorrentes no mercado de Food Service.
   - Para **persona**: pesquisar perfis de usuário típicos do setor (ex: gerente de restaurante, operador de food truck, atendente de balcão).

3. **Executar pesquisa secundária.** Buscar fontes complementares (matérias, reviews, comparativos) para validar ou complementar os achados primários. Sinalizar toda fonte secundária como tal.

4. **Documentar achados com atribuição.** Registrar cada achado com: fonte (URL + data de acesso), tipo de fonte (primária/secundária) e nível de confiança (`[ALTA]`, `[MÉDIA]`, `[BAIXA]`).

5. **Identificar gaps.** Anotar explicitamente qualquer informação que não foi localizada, marcando como `[GAP]`.

## Output Format

```
# Achados de Pesquisa: [Tópico]

## Fontes Consultadas
- [URL] — tipo: primária/secundária — acessada em: [data]

## Achados por Área

### [Área 1 — ex: Módulo PDV]
- [Achado] `[ALTA]` — Fonte: [URL]
- [Achado] `[MÉDIA]` — Fonte: [URL]

### [Área 2]
...

## Gaps Identificados
- `[GAP]` [Descrição do que não foi encontrado]
```

## Output Example

```
# Achados de Pesquisa: NXZ KDS

## Fontes Consultadas
- https://nxz.com.br/kds — tipo: primária — acessada em: 2026-03-24
- https://nxz.com.br/documentacao/kds — tipo: primária — acessada em: 2026-03-24
- https://blog.abrasel.com.br/kds-restaurantes — tipo: secundária — acessada em: 2026-03-24

## Achados por Área

### Display e Interface
- Exibe pedidos em tempo real na cozinha com atualização automática `[ALTA]` — Fonte: nxz.com.br/kds
- Suporta múltiplos monitores por estação de preparo `[MÉDIA]` — Fonte: nxz.com.br/documentacao/kds
- Interface touch-friendly para operação sem mouse `[ALTA]` — Fonte: nxz.com.br/kds

### Integração com ERP
- Integra nativamente com NXZ ERP para recebimento de pedidos `[ALTA]` — Fonte: nxz.com.br/kds
- Sincroniza com NXZ Go para pedidos de delivery `[MÉDIA]` — Fonte: nxz.com.br/documentacao/kds

### Alertas e Controle de Tempo
- Gera alertas visuais para pedidos com tempo excedido `[ALTA]` — Fonte: nxz.com.br/kds
- Tempo-limite configurável por tipo de preparo `[MÉDIA]` — Fonte: nxz.com.br/documentacao/kds

### Relatórios
- `[GAP]` Não foram encontradas informações sobre relatórios de desempenho de cozinha no KDS

## Gaps Identificados
- `[GAP]` Informações sobre compatibilidade de hardware (marcas/modelos de monitores suportados)
- `[GAP]` Dados sobre número de clientes ativos usando o KDS
```

## Critérios de Qualidade

- Toda informação tem fonte registrada com URL e data de acesso.
- Nível de confiança atribuído a cada achado.
- Gaps estão documentados explicitamente, sem tentar preenchê-los com suposições.
- Achados cobrem as áreas relevantes para o tipo de briefing selecionado.

## Veto Conditions

- Nenhuma fonte consultada (output vazio de pesquisa): reiniciar a etapa com termos de busca alternativos.
- Apenas fontes secundárias encontradas para produto NXZ: forçar busca direta em nxz.com.br antes de prosseguir.
- Achados insuficientes para cobrir as áreas principais do tópico: ampliar pesquisa antes de passar para a próxima tarefa.
