---
task: "Desenhar tabelas e colunas"
order: 2
input: |
  - pages_design: Output da task 1
  - research_brief: Research-brief (Renato)
output: |
  - tables_design: Spec completa de cada tabela com colunas tipadas, relations e select options
---

# Desenhar tabelas e colunas

Define cada tabela do schema com colunas tipadas (tipo Coda), relations,
select options (com cores semânticas) e cardinalidade. Inclui o diagrama ER.

## Process

1. Para cada uma das 7 tabelas (Departamentos, Pessoas, Ciclos, Objectives, Key Results, Initiatives, Tarefas), definir:
   - Propósito (1 linha)
   - Colunas com tipo Coda (Text, Number, Date, Select, Checkbox, Relation, Lookup, People, Formula)
   - Relations (apontando para outras tabelas com cardinalidade single/multi)
   - Select options com cores semânticas (verde/amarelo/vermelho para status)
2. Validar regras:
   - Toda operacional tem coluna **Ciclo** (Relation → Ciclos)
   - **KR tem DRI obrigatório** (single-select Relation → Pessoas)
   - **Não criar tabela monstro** (Objective + KR + Task na mesma linha) — anti-pattern
3. Gerar **diagrama ER em Mermaid** mostrando todas as relations.
4. Apresentar **trade-offs** ao usuário (ex: Tarefas no Coda ou ferramenta externa?).

## Output Format

```markdown
## Tables & Columns

### Diagrama ER

```mermaid
erDiagram
  ...
```

### Tabela: {Nome}
**Propósito:** {1 linha}

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| ... | ... | ... |

**Select options (se houver):**
- {opção 1} ({cor})
```

## Output Example

```markdown
## Tables & Columns

### Diagrama ER

```mermaid
erDiagram
  Departamentos ||--o{ Pessoas : "tem"
  Departamentos ||--o{ Objectives : "responsável por"
  Ciclos ||--o{ Objectives : "vigente em"
  Objectives ||--o{ KeyResults : "mede via"
  Pessoas ||--o{ KeyResults : "DRI de"
  KeyResults }o--o{ Initiatives : "movimentado por"
  Initiatives ||--o{ Tarefas : "executado por"
```

### Tabela: Departamentos (lookup)
**Propósito:** Lista canônica dos 6 departamentos da Nexuz.

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| Nome | Text | Identificador (ex: "Vendas") |
| Sigla | Text | Abreviação (ex: "VND") |
| Líder | Relation → Pessoas | DRI do departamento |

### Tabela: Pessoas (lookup)
**Propósito:** Membros do time. Alvo de relations DRI.

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| Nome | Text | Nome completo |
| Email | Text | email corporativo |
| Departamento | Relation → Departamentos | Single |

### Tabela: Ciclos (lookup)
**Propósito:** Trimestres + ano.

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| Nome | Text | "Q1 2026", "Q2 2026", "2026" |
| Início | Date | Data de início |
| Fim | Date | Data de fim |
| Status | Select | Vigente / Encerrado / Próximo |

### Tabela: Objectives (operacional)
**Propósito:** Metas qualitativas aspiracionais por departamento e ciclo.

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| Nome | Text | Frase aspiracional |
| Departamento | Relation → Departamentos | Obrigatório |
| Ciclo | Relation → Ciclos | Obrigatório |
| DRI | Relation → Pessoas | Single, opcional |
| Descrição | Text | Contexto da meta |
| Progresso médio | Lookup | Média dos progressos dos KRs ligados |

### Tabela: Key Results (operacional)
**Propósito:** Resultados quantitativos que medem o progresso de cada Objective.

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| Nome | Text | Identificador (ex: "MRR novo trimestre") |
| Objective | Relation → Objectives | Obrigatório (single) |
| DRI | Relation → Pessoas | **Obrigatório** (single) |
| Métrica | Text | Como se mede |
| Meta | Number | Valor-alvo |
| Atual | Number | Valor atual (check-in semanal) |
| Progresso | Formula | `Atual / Meta * 100` |
| Status | Select | On Track / At Risk / Off Track |
| Ciclo | Relation → Ciclos | Obrigatório |
| Initiatives | Relation (multi) → Initiatives | Alavancas |

**Select options (Status):** On Track (verde), At Risk (amarelo), Off Track (vermelho).

### Tabela: Initiatives (operacional)
**Propósito:** Alavancas / projetos que movem KRs.

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| Nome | Text | Identificador |
| Key Results | Relation (multi) → Key Results | KRs que ela move |
| DRI | Relation → Pessoas | Dono |
| Status | Select | Not Started / In Progress / Blocked / Done |
| Início | Date | Opcional |
| Fim | Date | Opcional |

**Select options (Status):** Not Started (cinza), In Progress (azul), Blocked (vermelho), Done (verde).

### Tabela: Tarefas (operacional, opcional)
**Propósito:** Atividades operacionais. Pode ficar vazia se o time usar ferramenta externa.

| Coluna | Tipo Coda | Detalhes |
|---|---|---|
| Nome | Text | Atividade |
| Initiative | Relation → Initiatives | Single |
| DRI | Relation → Pessoas | Single |
| Status | Select | Aberta / Em andamento / Concluída |
| Prazo | Date | Opcional |

### Trade-offs para o usuário decidir
- **Tarefas no Coda?** Vantagem: visão única. Desvantagem: duplica com ferramenta externa de tasks (ClickUp/Trello). **Default sugerido:** criar a tabela vazia; deixar para o time decidir o uso.
- **Initiatives precisam de timeline?** Adicionar colunas Início/Fim agora ou só quando o time pedir.
```

## Quality Criteria

- [ ] 7 tabelas definidas (3 lookups + 4 operacionais).
- [ ] Toda operacional tem coluna **Ciclo** (Relation → Ciclos).
- [ ] KRs têm DRI **obrigatório** (single-select Relation → Pessoas).
- [ ] Select options têm **cores semânticas** definidas.
- [ ] Diagrama ER em Mermaid presente.
- [ ] Trade-offs apresentados ao usuário.

## Veto Conditions

Reject and redo if ANY are true:
1. Existe tabela monstro (Objective + KR + Task na mesma linha).
2. Algum KR está sem DRI obrigatório.
3. Alguma operacional ficou sem coluna Ciclo.
4. Diagrama ER ausente.
