---
task: "Gerar documentação para o time"
order: 3
input: |
  - audit_report: output/audit-report.md (decisão APROVAR)
  - coda_schema_design: output/coda-schema-design.md
  - configuration_log: output/configuration-log.md (URIs reais)
output: |
  - user_guide: squads/nxz-coda-backoffice/output/user-guide.md
  - schema_reference: squads/nxz-coda-backoffice/output/schema-reference.md
  - maintenance_runbook: squads/nxz-coda-backoffice/output/maintenance-runbook.md
---

# Gerar documentação para o time

Após audit APROVADO, gera 3 documentos para o time da Nexuz: user-guide (dia
a dia), schema-reference (referência técnica) e maintenance-runbook (como
manter). Tom: profissional acessível "Simples assim".

## Process

1. **Verificar que audit foi APROVADO** — se não, abortar (esta task só roda após approve).
2. Gerar `user-guide.md` com seções:
   - Como abrir o Doc
   - Como criar um Objective
   - Como criar Key Results
   - Como atualizar progresso semanal (Atual)
   - Como acessar a view do seu departamento
   - Como filtrar "Meus KRs"
3. Gerar `schema-reference.md` (referência técnica):
   - Espelho da estrutura criada (Pages, Tables, Columns, Views) com URIs **reais** vindos do configuration-log.
4. Gerar `maintenance-runbook.md`:
   - Como adicionar um novo departamento
   - Como adicionar um novo ciclo (trimestre)
   - Como ajustar select options
   - Como adicionar nova view
5. Tom: profissional acessível, exemplos concretos, **sem jargão técnico**.
6. Salvar os 3 arquivos em `output/`.

## Output Format

Os 3 arquivos seguem este esqueleto:

```markdown
# {Doc name}

> Doc Coda: {link real}
> Última atualização: {timestamp}

## Seção 1
...

## Seção 2
...
```

## Output Example

`user-guide.md` (recorte):

```markdown
# Guia do Usuário — Backoffice Nexuz no Coda

> Doc Coda: https://coda.io/d/Backoffice-Nexuz_dabc123
> Última atualização: 2026-05-15

## Como abrir o Doc

1. Acesse https://coda.io/d/Backoffice-Nexuz_dabc123
2. Faça login com sua conta Nexuz
3. A página inicial mostra o resumo executivo e a navegação para os 3 grupos: Database, Visões Consolidadas, Por Departamento

## Como criar um novo Objective

1. Abra a página **Database → Objectives** no Doc.
2. Clique em **+ New row** no canto inferior da tabela.
3. Preencha:
   - **Nome:** frase aspiracional curta (ex: "Acelerar aquisição previsível de novos clientes FS")
   - **Departamento:** selecione na lista (relation para Departamentos)
   - **Ciclo:** selecione o trimestre vigente (relation para Ciclos)
   - **DRI:** selecione a pessoa responsável pelo Objective (relation para Pessoas)
4. Salve. Em seguida, vá para **Key Results** e crie 3-5 KRs ligados a este Objective.

**Dica:** Cada Objective deve ter no mínimo 3 e no máximo 5 KRs. Mais que isso e o time perde o foco.

## Como atualizar o progresso semanal

1. Abra a view **Meus KRs** (ou a view do seu departamento).
2. Para cada KR, atualize a coluna **Atual** com o valor da semana.
3. O campo **Progresso** atualiza automaticamente (`Atual / Meta * 100`).
4. Ajuste o **Status** se necessário:
   - Verde **On Track** (≥ 70% e no prazo)
   - Amarelo **At Risk** (40-70% ou risco)
   - Vermelho **Off Track** (< 40% ou bloqueado)
```

`schema-reference.md` (recorte):

```markdown
# Schema Reference — Backoffice Nexuz

> Espelho da estrutura criada no Coda. URIs reais (não os do design).

## Pages
- Backoffice Nexuz (raiz): coda://docs/abc123/pages/pg-root
- Database: coda://docs/abc123/pages/pg-db
  - Departamentos: coda://docs/abc123/pages/pg-dep
  - Pessoas: coda://docs/abc123/pages/pg-pes
  ...

## Tables
### Key Results
- URI: coda://docs/abc123/tables/grid-kr
- Colunas: Nome (Text), Objective (Relation → Objectives), DRI (Relation → Pessoas), Métrica (Text), Meta (Number), Atual (Number), Progresso (Formula), Status (Select), Ciclo (Relation → Ciclos), Initiatives (Relation multi → Initiatives)
- Select options Status: On Track (verde), At Risk (amarelo), Off Track (vermelho)
```

`maintenance-runbook.md` (recorte):

```markdown
# Maintenance Runbook — Backoffice Nexuz

## Como adicionar um novo departamento

1. Abra **Database → Departamentos**.
2. Crie uma linha com Nome, Sigla e Líder.
3. Crie uma nova Subpage em **Por Departamento** chamada com o nome do dept.
4. Crie 2 views nessa subpage:
   - "OKRs de {Dept}": tabela Objectives, filtro `Departamento = "{Dept}"`
   - "KRs de {Dept}": tabela Key Results, filtro `Objective.Departamento = "{Dept}"`

## Como adicionar um novo ciclo (trimestre)

1. Abra **Database → Ciclos**.
2. Crie linha "Q3 2026" com Início (01/07/2026) e Fim (30/09/2026), Status: Próximo.
3. Quando o trimestre começar, mude Status para "Vigente" (e o anterior para "Encerrado").
```

## Quality Criteria

- [ ] 3 arquivos gerados (user-guide, schema-reference, maintenance-runbook).
- [ ] URIs **reais** do Doc (do configuration-log), não as do schema design.
- [ ] Tom acessível, exemplos práticos, sem jargão.
- [ ] Idioma: Português (Brasil).
- [ ] Só é executada após audit APROVADO.

## Veto Conditions

Reject and redo if ANY are true:
1. Documentação gerada com audit REJEITADO (deveria ter parado).
2. URIs usadas são as do schema design (não as reais).
3. Algum dos 3 arquivos não foi gerado.
