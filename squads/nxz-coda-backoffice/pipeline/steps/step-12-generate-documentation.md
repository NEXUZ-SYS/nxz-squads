---
execution: inline
agent: squads/nxz-coda-backoffice/agents/reviewer
inputFile: squads/nxz-coda-backoffice/output/audit-report.md
outputFile: squads/nxz-coda-backoffice/output/user-guide.md
---

# Step 12: Gerar documentação para o time

## Context Loading

Carregar antes de executar:
- `squads/nxz-coda-backoffice/output/audit-report.md` — decisão APROVAR (pré-requisito)
- `squads/nxz-coda-backoffice/output/configuration-log.md` — URIs reais
- `squads/nxz-coda-backoffice/output/coda-schema-design.md` — estrutura conceitual
- `_opensquad/_memory/company.md` — tom Nexuz "Simples assim"

## Instructions

### Process

1. **Verificar pré-requisito**: audit-report.md tem decisão APROVAR. Se REJEITAR, abortar (não deveria chegar aqui — fluxo de on_reject volta para Step 09).
2. **Executar task `generate-user-documentation`**:
   - Gera 3 arquivos:
     - `output/user-guide.md` — dia a dia (abrir Doc, criar Objective, criar KR, atualizar Atual, ver views por dept, filtrar Meus KRs).
     - `output/schema-reference.md` — referência técnica (espelho da estrutura com URIs reais).
     - `output/maintenance-runbook.md` — manutenção (novo dept, novo ciclo, ajustar select options, nova view).
3. **Tom obrigatório:** profissional acessível, "Simples assim" (sem jargão técnico, com exemplos concretos).
4. **URIs reais** vindas do configuration-log (não as do schema design).
5. Idioma: Português (Brasil).

## Output Format

3 arquivos seguem este esqueleto:

```markdown
# {Nome do documento}

> Doc Coda: {link real}
> Última atualização: {timestamp}

## {Seção 1}
...

## {Seção 2}
...
```

## Output Example

`user-guide.md` (recorte):

```markdown
# Guia do Usuário — Backoffice Nexuz no Coda

> Doc Coda: https://coda.io/d/Backoffice-Nexuz_dabc123
> Última atualização: 2026-05-15

## Como abrir o Doc

1. Acesse o link acima.
2. Faça login com sua conta Nexuz.
3. A página inicial mostra o resumo executivo e a navegação para os 3 grupos.

## Como criar um novo Objective

1. Abra **Database → Objectives**.
2. Clique em **+ New row**.
3. Preencha: Nome (frase aspiracional), Departamento, Ciclo, DRI.
4. Em seguida, vá para **Key Results** e crie 3-5 KRs ligados ao Objective.

**Dica:** Um bom Objective tem 3-5 KRs. Mais que isso, o time perde foco.

## Como atualizar progresso semanal

1. Abra a view **Meus KRs** (ou a do seu departamento).
2. Atualize a coluna **Atual** com o valor da semana.
3. O **Progresso** recalcula automaticamente (`Atual / Meta * 100`).
4. Ajuste o **Status** se necessário (On Track verde / At Risk amarelo / Off Track vermelho).
```

`schema-reference.md` (recorte):

```markdown
# Schema Reference — Backoffice Nexuz

> Espelho da estrutura real do Doc. URIs reais.

## Tables
### Key Results
- URI: coda://docs/abc123/tables/grid-kr
- Colunas: Nome (Text), Objective (Relation → Objectives), DRI (Relation → Pessoas), Métrica (Text), Meta (Number), Atual (Number), Progresso (Formula), Status (Select), Ciclo (Relation → Ciclos), Initiatives (Relation multi → Initiatives)
```

`maintenance-runbook.md` (recorte):

```markdown
# Maintenance Runbook — Backoffice Nexuz

## Como adicionar um novo ciclo (trimestre)
1. Abra **Database → Ciclos**.
2. Crie linha "Q3 2026" com Início (01/07/2026), Fim (30/09/2026), Status: Próximo.
3. Quando o trimestre começar, mude Status para "Vigente" (e o anterior para "Encerrado").
```

## Veto Conditions

Reject and redo if ANY are true:
1. Documentação foi gerada com audit REJEITADO (deveria ter parado no step 11).
2. URIs usadas são as do schema design (não as reais do configuration-log).
3. Algum dos 3 arquivos não foi gerado.
4. Documentação contém jargão técnico não traduzido (foge do tom "Simples assim").

## Quality Criteria

- [ ] 3 arquivos gerados (user-guide, schema-reference, maintenance-runbook).
- [ ] URIs reais usadas (do configuration-log).
- [ ] Tom acessível, exemplos práticos.
- [ ] Idioma: Português (Brasil).
- [ ] Cada doc abre com `> Doc Coda: {link real}` + `> Última atualização: {timestamp}`.
