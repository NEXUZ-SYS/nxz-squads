---
task: "Desenhar hierarquia de Pages"
order: 1
input: |
  - consolidated_inventory: Inventário consolidado (Lara)
  - research_brief: Research-brief (Renato)
output: |
  - pages_design: Árvore de Pages e Subpages com propósito de cada uma
---

# Desenhar hierarquia de Pages

Define a estrutura hierárquica de Pages do Doc Coda: raiz + 3 grupos de
subpages (Database, Visões Consolidadas, Por Departamento). Esta é a
camada UX — como o usuário navega no doc.

## Process

1. Carregar `consolidated-inventory.md` para entender quantos departamentos serão cobertos.
2. Aplicar padrão do research-brief: page raiz + 3 grupos de subpages.
3. Para cada Subpage, escrever propósito em 1 linha (o que o usuário encontra ali).
4. Gerar **diagrama Mermaid** da Pages tree.
5. Salvar como seção parcial (será incorporada ao `coda-schema-design.md` na task 4).

## Output Format

```markdown
## Pages Structure

### Hierarquia

```mermaid
graph TD
  Root[Backoffice Nexuz] --> ...
```

### Pages com propósito

#### {Page raiz}
{1 linha}

#### Database
{1 linha de propósito}

##### Subpage: {Tabela}
{1 linha — o que é}
```

## Output Example

```markdown
## Pages Structure

### Hierarquia

```mermaid
graph TD
  Root[Backoffice Nexuz] --> DB[Database]
  Root --> VC[Visões Consolidadas]
  Root --> PD[Por Departamento]

  DB --> Dep[Departamentos]
  DB --> Pes[Pessoas]
  DB --> Cic[Ciclos]
  DB --> Obj[Objectives]
  DB --> KR[Key Results]
  DB --> Ini[Initiatives]
  DB --> Tar[Tarefas]

  VC --> V1[Todos os OKRs]
  VC --> V2[OKRs por Ciclo]
  VC --> V3[Meus KRs]
  VC --> V4[Initiatives Ativas]

  PD --> D1[Vendas]
  PD --> D2[Relacionamento]
  PD --> D3[Marketing]
  PD --> D4[Financeiro]
  PD --> D5[Desenvolvimento]
  PD --> D6[Suporte]
```

### Pages com propósito

#### Backoffice Nexuz (page raiz)
Intro do doc + navegação visual para os 3 grupos. Mostra resumo executivo: total de Objectives ativos, KRs no trimestre.

#### Database
Página agrupadora das tabelas base. Não tem views — só uma lista de subpages.

##### Subpage: Departamentos
Tabela lookup com os 6 departamentos da Nexuz (Vendas, Relacionamento, Marketing, Financeiro, Desenvolvimento, Suporte).

##### Subpage: Pessoas
Tabela lookup com membros do time (nome + email + departamento). Usada como alvo de relations DRI.

##### Subpage: Ciclos
Tabela lookup com os trimestres (Q1/2026, Q2/2026 ...). Usada como alvo de relations de OKR.

##### Subpage: Objectives
Tabela operacional dos Objectives. Visão geral sem filtro.

##### Subpage: Key Results
Tabela operacional dos KRs. Visão geral sem filtro.

##### Subpage: Initiatives
Tabela operacional das alavancas. Visão geral sem filtro.

##### Subpage: Tarefas
Tabela operacional opcional. Pode ficar vazia se o time usar ferramenta externa de tasks.

#### Visões Consolidadas
Página agrupadora das views globais.

##### Subpage: Todos os OKRs
View da tabela Objectives, agrupada por Departamento, sem filtro de ciclo.

##### Subpage: OKRs por Ciclo
View filtrada pelo ciclo corrente, agrupada por Departamento.

##### Subpage: Meus KRs
View da tabela Key Results, filtrada por `DRI = User()`.

##### Subpage: Initiatives Ativas
View da tabela Initiatives, filtrada por `Status != "Done"`.

#### Por Departamento
Página agrupadora — uma subpage por departamento. Cada subpage contém Objectives + KRs filtrados pelo departamento dela, agrupados por Ciclo.
```

## Quality Criteria

- [ ] Diagrama Mermaid da Pages tree presente.
- [ ] 3 grupos de subpages (Database, Visões Consolidadas, Por Departamento).
- [ ] 6 subpages em "Por Departamento" (uma por dept).
- [ ] Cada subpage tem propósito em 1 linha.

## Veto Conditions

Reject and redo if ANY are true:
1. Pages flat (sem hierarquia) — anti-pattern.
2. Algum departamento ficou sem subpage em "Por Departamento".
3. Mermaid ausente ou com sintaxe inválida.
