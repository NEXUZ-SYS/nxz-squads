---
task: "Criar Tables, Columns e Relations"
order: 3
input: |
  - pages_created: Output da task 2 (URIs das subpages onde as tabelas vão)
  - coda_schema_design: output/coda-schema-design.md (seção Tables & Columns)
output: |
  - tables_created: Lista de tabelas + colunas + relations criadas, com URI por recurso
---

# Criar Tables, Columns e Relations

Materializa as 7 tabelas e suas colunas tipadas. Respeita a ordem das
camadas: lookups primeiro (Departamentos, Pessoas, Ciclos), depois
operacionais com relations apontando para as lookups, depois relations
entre operacionais (KR ↔ Initiatives multi).

## Process

1. **Camada 3 — Lookups base** (sem relations):
   - `table_create` em Departamentos (subpage pg-dep) com colunas: Nome (Text), Sigla (Text). A coluna Líder (Relation → Pessoas) vem na Camada 5.
   - `table_create` em Pessoas (subpage pg-pes) com colunas: Nome (Text), Email (Text). Departamento (Relation → Departamentos) vem na Camada 5.
   - `table_create` em Ciclos (subpage pg-cic) com colunas: Nome (Text), Início (Date), Fim (Date), Status (Select: Vigente / Encerrado / Próximo).
2. **Camada 4 — Operacionais (com relations para lookups)**:
   - Objectives: Nome (Text), Departamento (Relation → Departamentos), Ciclo (Relation → Ciclos), DRI (Relation → Pessoas single), Descrição (Text).
   - Key Results: Nome (Text), Objective (Relation → Objectives), DRI (Relation → Pessoas single, obrigatório), Métrica (Text), Meta (Number), Atual (Number), Progresso (Formula: `[Atual] / [Meta] * 100`), Status (Select: On Track verde / At Risk amarelo / Off Track vermelho), Ciclo (Relation → Ciclos).
   - Initiatives: Nome (Text), DRI (Relation → Pessoas single), Status (Select: Not Started cinza / In Progress azul / Blocked vermelho / Done verde), Início (Date), Fim (Date).
   - Tarefas: Nome (Text), Initiative (Relation → Initiatives), DRI (Relation → Pessoas single), Status (Select: Aberta / Em andamento / Concluída), Prazo (Date).
3. **Camada 5 — Relations entre operacionais e fechamento de lookups**:
   - Departamentos: adicionar coluna Líder (Relation → Pessoas).
   - Pessoas: adicionar coluna Departamento (Relation → Departamentos).
   - Key Results: adicionar coluna Initiatives (Relation **multi** → Initiatives).
   - Objectives: adicionar coluna Progresso médio (Lookup — média do progresso dos KRs).
4. **Antes de cada create**: verificar existência (search ou table_columns_read se a tabela já existe).
5. **Para cada coluna Select**: criar os `select options` via `table_columns_manage` com cores semânticas.
6. Registrar URI + link de cada tabela e o status de cada coluna.

## Output Format

```markdown
## Camada 3 — Lookups
### Tabela: {Nome} ({uri})
- ✅ Criada via table_create em {timestamp}
- Colunas: ✅/❌ por coluna
- Select options (se houver): {opções com cores}

## Camada 4 — Operacionais
...

## Camada 5 — Relations finais
...
```

## Output Example

```markdown
## Camada 3 — Lookups

### Tabela: Departamentos
- ✅ Criada via table_create em 2026-05-15T14:30:05Z
- URI: coda://docs/abc123/tables/grid-dep
- Colunas: Nome (Text) ✅, Sigla (Text) ✅
- Líder (Relation → Pessoas): aguardando Camada 5

### Tabela: Pessoas
- ✅ Criada — coda://docs/abc123/tables/grid-pes
- Colunas: Nome (Text) ✅, Email (Text) ✅
- Departamento (Relation → Departamentos): aguardando Camada 5

### Tabela: Ciclos
- ✅ Criada — coda://docs/abc123/tables/grid-cic
- Colunas: Nome (Text) ✅, Início (Date) ✅, Fim (Date) ✅, Status (Select) ✅
- Select options Status: Vigente (verde), Encerrado (cinza), Próximo (azul)

## Camada 4 — Operacionais

### Tabela: Key Results
- ✅ Criada via table_create em 2026-05-15T14:32:10Z
- URI: coda://docs/abc123/tables/grid-kr
- Link: https://coda.io/d/Backoffice-Nexuz_dabc123/Key-Results_suxyz
- Colunas (10/10): ✅ todas via table_columns_manage
  - Nome (Text) ✅
  - Objective (Relation → Objectives) ✅
  - DRI (Relation → Pessoas, single) ✅
  - Métrica (Text) ✅
  - Meta (Number) ✅
  - Atual (Number) ✅
  - Progresso (Formula: [Atual] / [Meta] * 100) ✅
  - Status (Select) ✅
  - Ciclo (Relation → Ciclos) ✅
  - Initiatives (Relation multi → Initiatives): aguardando Camada 5
- Select options Status: On Track (verde), At Risk (amarelo), Off Track (vermelho)

## Camada 5 — Relations finais

- ✅ Departamentos.Líder (Relation → Pessoas) — table_columns_manage em 2026-05-15T14:40:01Z
- ✅ Pessoas.Departamento (Relation → Departamentos) — em 2026-05-15T14:40:08Z
- ✅ Key Results.Initiatives (Relation multi → Initiatives) — em 2026-05-15T14:40:22Z
- ✅ Objectives.Progresso médio (Lookup) — em 2026-05-15T14:40:35Z

## Resumo
- Tabelas criadas: 7/7
- Colunas criadas: 38/38
- Select options: 11 (Status KR, Status Initiative, Status Ciclo, Status Tarefa)
- Falhas: 0
- table_rows_manage para inserir linhas: **NÃO CHAMADO** ✅ (estrutura VAZIA respeitada)
```

## Quality Criteria

- [ ] 7 tabelas criadas (3 lookups + 4 operacionais).
- [ ] Lookups criadas **antes** das operacionais (Camada 3 antes de 4).
- [ ] Relations entre operacionais **depois** das tabelas alvo existirem (Camada 5).
- [ ] Select options com cores semânticas em todos os Status.
- [ ] **NUNCA** chamou `table_rows_manage` para inserir linhas.
- [ ] Cada tabela tem URI + link web logado.

## Veto Conditions

Reject and redo if ANY are true:
1. `table_rows_manage` foi chamado para inserir linhas de dado (viola "estrutura VAZIA").
2. Relation criada antes da tabela alvo existir.
3. Alguma tabela ou coluna do schema ficou sem ser criada.
4. KR foi criado sem coluna DRI obrigatória.
