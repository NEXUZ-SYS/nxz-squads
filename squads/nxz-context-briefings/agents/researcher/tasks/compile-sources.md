---
task: compile-sources
order: 2
input:
  - squads/nxz-context-briefings/output/research-findings.md (seção: Achados Brutos)
output:
  - squads/nxz-context-briefings/output/research-findings.md (documento completo, substituindo rascunho)
---

# Tarefa: Compilar Fontes

Consolidar todos os achados brutos em um brief de pesquisa estruturado, com cruzamento de fontes, níveis de confiança finais e mapeamento de gaps.

## Processo

1. **Ler os achados brutos.** Carregar a seção de achados produzida na tarefa anterior (`research-topic.md`) e identificar todos os blocos de informação por área.

2. **Cruzar fontes e resolver conflitos.** Para cada achado, verificar se há confirmação em múltiplas fontes. Quando houver conflito entre fontes, documentar a contradição e atribuir o nível de confiança mais baixo entre as fontes conflitantes, registrando a divergência.

3. **Consolidar e elevar ou rebaixar confiança.** Ajustar o nível de confiança final de cada achado com base no cruzamento:
   - Confirmado por 2+ fontes primárias: `[ALTA]`
   - Confirmado por 1 fonte primária ou 2+ secundárias: `[MÉDIA]`
   - Apenas 1 fonte secundária ou inferência: `[BAIXA]`

4. **Estruturar o brief final.** Organizar todos os achados em seções temáticas claras, com sumário de cobertura, lista de fontes usadas, tabela de gaps e metadados do brief.

5. **Produzir o documento final.** Escrever o `research-findings.md` completo no formato padrão, pronto para consumo por Ana Análise e Bianca Briefing.

## Output Format

```
# Brief de Pesquisa: [Tópico]

**Tipo de Briefing:** produto | negócio | persona
**Data:** [data]
**Cobertura:** [lista de áreas pesquisadas]

## Sumário de Confiança
- Achados ALTA: [n]
- Achados MÉDIA: [n]
- Achados BAIXA: [n]
- Gaps identificados: [n]

## Fontes Utilizadas
| # | URL | Tipo | Data de Acesso |
|---|-----|------|----------------|
| 1 | ... | primária | ... |

## Achados Consolidados

### [Área]
- [Achado consolidado] `[CONFIANÇA]`
  - Fontes: [#1, #2]

## Contradições Identificadas
- [Descrição da contradição entre fontes X e Y]

## Gaps de Informação
| Gap | Impacto no Briefing | Recomendação |
|-----|---------------------|--------------|
| ... | alto/médio/baixo    | ...          |
```

## Output Example

```
# Brief de Pesquisa: NXZ KDS

**Tipo de Briefing:** produto
**Data:** 2026-03-24
**Cobertura:** interface, integração com ERP, alertas, configuração, público-alvo

## Sumário de Confiança
- Achados ALTA: 8
- Achados MÉDIA: 5
- Achados BAIXA: 1
- Gaps identificados: 3

## Fontes Utilizadas
| # | URL | Tipo | Data de Acesso |
|---|-----|------|----------------|
| 1 | https://nxz.com.br/kds | primária | 2026-03-24 |
| 2 | https://nxz.com.br/documentacao/kds | primária | 2026-03-24 |
| 3 | https://blog.abrasel.com.br/kds | secundária | 2026-03-24 |

## Achados Consolidados

### Interface e Display
- Exibe pedidos em tempo real com atualização automática `[ALTA]`
  - Fontes: #1, #2
- Suporta múltiplos monitores por estação `[ALTA]`
  - Fontes: #1, #2

### Integração
- Integra nativamente com NXZ ERP `[ALTA]`
  - Fontes: #1, #2
- Sincroniza com NXZ Go para delivery `[MÉDIA]`
  - Fontes: #2

## Contradições Identificadas
- Fonte #1 indica suporte a tablets Android; fonte #2 menciona apenas monitores dedicados. Nível rebaixado para `[MÉDIA]`.

## Gaps de Informação
| Gap | Impacto no Briefing | Recomendação |
|-----|---------------------|--------------|
| Compatibilidade de hardware | médio | Consultar time de produto NXZ |
| Relatórios de desempenho | baixo | Marcar como não documentado |
| Base de clientes ativos | baixo | Omitir da seção de mercado |
```

## Critérios de Qualidade

- Todos os achados brutos da tarefa anterior foram processados (nenhum descartado silenciosamente).
- Contradições entre fontes estão documentadas com as fontes envolvidas identificadas.
- Tabela de gaps inclui avaliação de impacto e recomendação para a redação.
- O documento final está pronto para consumo direto pelos agentes Analista e Redatora.

## Veto Conditions

- Brief final com menos de 5 achados consolidados para um briefing de produto: retornar à pesquisa e ampliar cobertura.
- Gaps de impacto `alto` sem recomendação documentada: completar a tabela antes de finalizar.
- Documento sem sumário de confiança: bloquear entrega até o sumário ser incluído.
