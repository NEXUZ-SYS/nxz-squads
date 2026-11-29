# Guia do Usuário — Backoffice Nexuz no Coda

> Doc Coda: https://coda.io/d/_dpBbkmJdY6o
> Última atualização: 2026-05-16

Este guia mostra o dia a dia do Backoffice Nexuz: onde registrar OKRs, como
atualizar o progresso e como acompanhar o seu departamento. Simples assim.

## Como abrir o Doc

1. Acesse **https://coda.io/d/_dpBbkmJdY6o**
2. Faça login com sua conta Nexuz.
3. A página inicial **Backoffice Nexuz** mostra a introdução e a legenda de status. A navegação à esquerda tem 3 grupos:
   - **Database** — as 9 tabelas-base. Não edite aqui direto.
   - **Visões Consolidadas** — visões que cruzam todos os departamentos.
   - **Por Departamento** — uma página para cada departamento.

## Os 5 níveis de trabalho

O backoffice segue a cascata: **Empresa → Objective → Key Result → Initiative → Tarefa**.
Em paralelo existem as **Métricas** (KPIs recorrentes de saúde) e os **Check-ins** (histórico semanal de valores).

## Como criar um novo Objective

1. Abra **Database → Objectives**.
2. Clique em **+ New row** na tabela.
3. Preencha:
   - **Título** — frase aspiracional curta (ex.: "Acelerar a aquisição previsível de clientes").
   - **Descrição** — contexto do objetivo.
   - **Departamento** — selecione o departamento dono (deixe vazio se for um OKR da empresa).
   - **Ciclo** — selecione o trimestre vigente.
   - **DRI** — a pessoa responsável pelo Objective.
   - **Objetivo da empresa** — se for um OKR de departamento, aponte para o OKR da empresa ao qual ele se conecta.
4. **Progresso** e **Status** são calculados automaticamente a partir dos Key Results.

**Dica:** um bom Objective tem de 3 a 5 Key Results. Mais que isso, o time perde o foco.

## Como criar Key Results

1. Abra **Database → Key Results**.
2. Clique em **+ New row** e preencha:
   - **Título** — resultado quantitativo e medível (ex.: "Reduzir churn de 4% para 2,5%").
   - **Objective** — selecione o Objective ao qual o KR pertence.
   - **DRI** — responsável pelo KR (campo obrigatório — KR sem dono não é OKR).
   - **Ciclo** — o trimestre vigente.
   - **Unidade** — R$, %, nº...
   - **Valor inicial** — a linha de base (de onde você partiu).
   - **Meta** — o alvo do ciclo.
   - **Atual** — o valor da semana (atualizado no check-in).
3. **Progresso** é calculado sozinho: `(Atual − Valor inicial) / (Meta − Valor inicial)`.
4. **Initiatives** — ligue as iniciativas/projetos que movem este KR.
5. **Métrica relacionada** — opcional: se o KR move uma métrica de saúde recorrente, ligue-a aqui.

## Como atualizar o progresso semanal

1. Abra a view **Meus KRs** (em Visões Consolidadas) ou a view de KRs do seu departamento.
2. Para cada KR, atualize a coluna **Atual** com o valor da semana.
3. O **Progresso** recalcula automaticamente.
4. Ajuste o **Status** conforme a leitura:
   - 🟢 **No Caminho** — progresso ≥ 70%.
   - 🟡 **Em Risco** — progresso entre 40% e 70%.
   - 🔴 **Fora do Caminho** — progresso < 40%.
5. (Opcional) Registre um **Check-in** em **Database → Check-ins**: Data, Tipo (KR), o Key Result, o Valor e um Comentário do porquê. Isso cria o histórico de trajetória.

## Como acompanhar o seu departamento

1. Abra **Por Departamento** e clique no seu departamento (Relacionamento, Vendas, Marketing, Financeiro ou Desenvolvimento).
2. Você verá 3 views:
   - **OKRs de {Departamento}** — os objetivos do time, agrupados por ciclo.
   - **KRs de {Departamento}** — os resultados-chave, agrupados por status.
   - **Painel de Saúde de {Departamento}** — as métricas recorrentes.

## Como ver só os "Meus KRs"

1. Abra **Visões Consolidadas → Meus KRs**.
2. Na primeira vez, clique no filtro **DRI** no topo da view e selecione o seu nome.
3. O Coda memoriza sua escolha — nas próximas vezes a view já abre filtrada para você.

## Métricas de saúde

As **Métricas** (Database → Métricas) são KPIs recorrentes que não terminam no fim do trimestre — churn, CSAT, uptime, etc. Atualize a coluna **Valor atual** na frequência definida (Semanal / Mensal / Trimestral) e acompanhe pelo **Painel de Saúde Geral** ou pelo painel do seu departamento.

## Sobre os dados "A validar"

Departamentos marcados com 🟡 **A validar** (Vendas, Marketing, Financeiro, Desenvolvimento) têm dados ainda provisórios. Ao confirmar os processos com o líder do departamento, mude **Status de validação** para 🟢 **Validado** na tabela Departamentos. A view **Pendências de Validação** lista o que ainda falta validar.
