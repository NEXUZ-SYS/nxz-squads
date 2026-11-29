# Maintenance Runbook — Backoffice Nexuz

> Doc Coda: https://coda.io/d/_dpBbkmJdY6o
> Última atualização: 2026-05-16

Como manter o Backoffice Nexuz ao longo do tempo. Simples assim.

## Como adicionar um novo ciclo (trimestre)

1. Abra **Database → Ciclos**.
2. Clique em **+ New row** e preencha:
   - **Nome** — ex.: "Q3 2026".
   - **Tipo** — Trimestral (ou Mensal / Anual).
   - **Início** — ex.: 01/07/2026.
   - **Fim** — ex.: 30/09/2026.
3. A coluna **Vigente** marca sozinha o ciclo como ativo quando a data de hoje cai dentro do intervalo. Não precisa mexer.
4. Crie também o ciclo mensal corrente quando virar o mês.

## Como adicionar um novo departamento

1. Abra **Database → Departamentos** e crie a linha: Nome, Cor, Status de validação (comece em "A validar"), Líder.
2. Em **Por Departamento**, crie uma nova subpage com o nome do departamento.
3. Nessa subpage, crie 3 views (use **Insert → View of table** e escolha a tabela):
   - **OKRs de {Dept}** — tabela Objectives, filtro `Departamento.Nome = "{Dept}"`, agrupar por Ciclo.
   - **KRs de {Dept}** — tabela Key Results, filtro `Objective.Departamento.Nome = "{Dept}"`, agrupar por Status.
   - **Painel de Saúde de {Dept}** — tabela Métricas, filtro `Departamento.Nome = "{Dept}"`, agrupar por Status.

## Como adicionar uma pessoa

1. Abra **Database → Pessoas**.
2. Crie a linha: Nome, Papel, Status (Ativo / A definir / Em transição), Email e Departamento.
3. Pessoas em **Pessoas** ficam disponíveis para os campos DRI de Objectives, KRs, Initiatives, Tarefas e Métricas.

## Como ajustar as opções de um Select (status, cores, etc.)

1. Abra a tabela no grupo **Database** (ex.: Key Results).
2. Clique no cabeçalho da coluna Select → **Edit column**.
3. Em **Select options**, adicione/renomeie opções e ajuste as cores.
4. Mantenha a convenção de cor: 🟢 bom · 🟡 atenção · 🔴 crítico.

## Como criar uma nova view consolidada

1. Vá à página onde a view deve aparecer (ex.: uma subpage de Visões Consolidadas).
2. **Insert → View of table** e escolha a tabela-fonte.
3. Configure **Filter** (CFL), **Group by** e **Layout** (tabela, card/board, etc.).
4. Dê um nome claro à view.

## Como travar as tabelas-base (pendente)

Para proteger a fonte da verdade, trave as 9 subpages da Database:
- Em cada subpage (Departamentos, Pessoas, Ciclos, Objectives, Key Results, Initiatives, Tarefas, Métricas, Check-ins): menu **⋯ → Lock page**.
- O time passa a editar pelos dados via Views, não direto nas tabelas-base.

## Como refinar a view "Suporte" (pendente)

Suporte é um sub-processo dentro de Relacionamento. Hoje a view "Suporte" mostra os KRs de Relacionamento sem distinção.

1. Decida o marcador. Sugestão: adicionar uma coluna **Sub-processo** (Select: "Suporte" / "Relacionamento geral") na tabela Key Results.
2. Abra a view **Suporte** e ajuste o filtro:
   `thisRow.Objective.Departamento.Nome = "Relacionamento" AND thisRow.[Sub-processo] = "Suporte"`.

## Manutenção de rotina

- **Semanal:** o time atualiza a coluna **Atual** dos KRs e registra **Check-ins**.
- **Mensal:** revisar **Métricas** (Valor atual) e o **Painel de Saúde Geral**.
- **Início de trimestre:** criar o novo Ciclo, mudar o status do ciclo anterior, criar os novos Objectives e KRs.
- **Sempre que validar um departamento:** mudar **Status de validação** de "A validar" para "Validado" na tabela Departamentos — a view **Pendências de Validação** acompanha isso.
