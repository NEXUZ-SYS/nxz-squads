---
task: analyze-reference
order: 1
input:
  - context/ (pasta com briefings de referência existentes)
  - _opensquad/_memory/company.md
  - checkpoint output (tipo de briefing e tópico selecionados)
output:
  - squads/nxz-context-briefings/output/briefing-plan.md (seção: Análise de Referência)
---

# Tarefa: Analisar Briefing de Referência

Ler e dissecar o briefing de referência correspondente ao tópico selecionado, extraindo estrutura, profundidade por seção e elementos que precisam ser adaptados para o rebranding NXZ.

## Processo

1. **Identificar o briefing de referência correto.** Com base no tipo de briefing e tópico vindos do checkpoint, localizar o arquivo correspondente na pasta `context/`. Se não houver correspondência exata, selecionar o mais próximo e documentar a diferença.

2. **Mapear a estrutura completa do documento.** Listar cada seção e subseção do briefing de referência com:
   - Título da seção
   - Profundidade aproximada (número de parágrafos, listas, subseções)
   - Propósito da seção (o que ela comunica ao leitor)
   - Tipo de conteúdo (descritivo, lista, tabela, etc.)

3. **Identificar elementos desatualizados ou incompatíveis.** Para cada seção, verificar se há:
   - Referências ao nome "Nexuz" que devem virar "NXZ"
   - Menções a produtos com nomenclatura antiga
   - Informações de posicionamento que mudaram com o rebranding
   - Conteúdo que não se aplica ao tópico atual

4. **Registrar padrões de qualidade observados.** Identificar o que o briefing de referência faz bem que deve ser replicado: tom, nível de detalhe, formato de seções, terminologia técnica.

5. **Produzir a análise estruturada.** Escrever a seção "Análise de Referência" do plano com mapeamento completo e decisões preliminares por seção.

## Output Format

```
# Análise de Referência: [Tópico]

**Documento de Referência:** context/[nome-do-arquivo]
**Tipo de Briefing:** produto | negócio | persona

## Mapa de Seções
| Seção | Profundidade | Propósito | Tipo de Conteúdo |
|-------|-------------|-----------|------------------|
| ...   | ...         | ...       | ...              |

## Elementos para Adaptação (Rebranding)
- [Elemento] — [Mudança necessária]

## Padrões de Qualidade a Replicar
- [Padrão observado]

## Seções sem Correspondência no Tópico Atual
- [Seção] — [Motivo da exclusão]
```

## Output Example

```
# Análise de Referência: NXZ Go

**Documento de Referência:** context/nxz-erp-briefing.md
**Tipo de Briefing:** produto

## Mapa de Seções
| Seção | Profundidade | Propósito | Tipo de Conteúdo |
|-------|-------------|-----------|------------------|
| Visão Geral do Produto | 2 parágrafos | Apresentar o produto e seu propósito | Descritivo |
| Público-Alvo | 1 parágrafo + lista | Definir quem usa | Descritivo + lista |
| Módulos e Funcionalidades | 5 subseções | Detalhar o que o produto faz | Lista estruturada por módulo |
| Integrações | 1 lista | Mapear conexões com outros produtos | Lista |
| Casos de Uso | 3 exemplos | Contextualizar aplicação real | Narrativo |

## Elementos para Adaptação (Rebranding)
- "Nexuz ERP" no parágrafo de Visão Geral — substituir por "NXZ ERP"
- Logo e identidade visual mencionados — atualizar para identidade NXZ
- Slogan antigo "Tecnologia para o Food Service do futuro" — verificar novo posicionamento

## Padrões de Qualidade a Replicar
- Nível de detalhe por módulo: cada módulo tem nome, descrição de 2-3 linhas e lista de funcionalidades
- Tom técnico-informativo sem adjetivos promocionais
- Seção de integrações com referências explícitas aos outros produtos NXZ

## Seções sem Correspondência no Tópico Atual
- "Histórico de Versões" — não relevante para briefing de produto NXZ Go
```

## Critérios de Qualidade

- Todas as seções do documento de referência estão mapeadas na tabela, sem omissões.
- Cada elemento de adaptação para rebranding está identificado com localização e mudança necessária.
- Padrões de qualidade do documento de referência estão documentados de forma acionável.
- A análise é suficiente para embasar a criação do plano detalhado na próxima tarefa.

## Veto Conditions

- Nenhum arquivo encontrado na pasta `context/` para o tópico selecionado: documentar ausência e usar o briefing mais próximo como referência estrutural.
- Mapa de seções com menos de 3 seções identificadas: verificar se o arquivo correto foi lido antes de prosseguir.
- Análise produzida sem leitura do arquivo de referência (ex: baseada em memória): vetar e reiniciar com leitura explícita do arquivo.
