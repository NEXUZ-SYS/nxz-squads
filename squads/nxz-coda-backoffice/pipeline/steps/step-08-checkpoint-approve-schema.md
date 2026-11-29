---
type: checkpoint
---

# Step 08: Aprovar Coda Schema Design

## Contexto

Aline Arquitetura entregou o `coda-schema-design.md` com:
- Hierarquia de Pages (1 raiz + 3 agrupadoras + 16 subpages)
- 7 Tabelas (3 lookups + 4 operacionais) com colunas tipadas e relations
- 4 Views globais + 12 Views por departamento
- 2 diagramas Mermaid (ER + Pages tree)
- Trade-offs para decisão

Arquivo: `squads/nxz-coda-backoffice/output/coda-schema-design.md`.

A próxima etapa é o **Carla Coda** materializar isso via MCP. Antes disso,
confirme o design e decida os trade-offs.

## Perguntas

> AGUARDE confirmação explícita do usuário; NUNCA pre-fill APROVAR.

### O schema design está aprovado?
1. **APROVAR** — avançar para Carla Coda (materializar via MCP)
2. **PEDIR REVISÃO** — ajustes no schema (descrever)
3. **MODELAR MAIS** — quero discutir mais um trade-off antes

### Decisão: Tarefas no Coda?
1. **Sim, criar tabela Tarefas vazia** (default sugerido — sem custo, ganha opcionalidade)
2. **Não, omitir tabela Tarefas** (assume uso de ferramenta externa para tasks)

### Decisão: Initiatives precisam de timeline (colunas Início/Fim)?
1. **Sim, adicionar colunas Início/Fim** (default sugerido — opcionais)
2. **Não, omitir por enquanto**

### Confirma o vocabulário das Select options?
1. **Sim, On Track / At Risk / Off Track** (canônico OKR)
2. **Adaptar para pt-BR:** No Caminho / Em Risco / Fora do Caminho
3. **Outro vocabulário** (descrever)
