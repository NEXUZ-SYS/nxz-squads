# Inventário Parcial — Backoffice Nexuz

**Run:** 2026-05-15-210006 | **Step:** 02 — Consolidar processos existentes
**Autora:** Lara Levantamento 🧭
**Fontes consumidas:** 5 docs em `context/contexto do relacionamento/` (config `reference_inputs: relationship-docs-only`)
**Exclusão deliberada:** PDD-NXZ-VENDAS-001 NÃO consumido neste run — Vendas entra como Gap.

---

## Departamento: Relacionamento

**Fonte:** `playbook-relacionamento-nxz-v1.1.md`, `jornada-cliente-nxz-interna-v1.0.md`, `jornada-cliente-nxz-externa-v1.0.md`, `onboarding-checklist-cadencia-nxz-v1.0.md`, `plano-implantacao-pipefy-nxz-v1.0.md` (confiança: **alta** — área documentada e publicada internamente)
**Responsável principal:** Walter Frey (Gestor de Relacionamento — estratégia, rituais, escaladas, OKRs); Luiz Moreira (CSR — execução: onboarding, suporte, carteira) `[Fonte: playbook §2]`
**Ciclo:** Misto — operação diária (tickets/daily), quinzenal (Review de Carteira), mensal (KPIs, Feedback para Produto), trimestral (capacitação Q2), anual (Renovação) `[Fonte: playbook §6, §7]`

> Nota de escopo: o departamento une Implantação/Onboarding + Customer Success + Suporte num papel único ("Relacionamento"). O playbook é literal: "o Relacionamento une duas funções complementares em um papel único: Suporte (reativo) e Customer Success (proativo)" `[Fonte: playbook §1]`. Mantido como UM departamento, com 3 sub-processos separáveis (Implantação, Suporte, Carteira/CS) — espelhados nos 3 pipes do Pipefy `[Fonte: plano-implantacao-pipefy §Estrutura Proposta]`.

### Processos

**Sub-processo A — Implantação / Onboarding**
- **Onboarding em 7 fases** — Pré-Kickoff → Kickoff → Configuração → Treinamento → Homologação → Ativação → Acompanhamento+CSAT; cada fase com gatilho, responsável e critérios de entrada/saída `[Fonte: playbook §4.1; onboarding-checklist §Fases 1-7]` (confiança: alta).
- **Cadência de mensagens do onboarding** — 12 mensagens padronizadas ao cliente, da boas-vindas ao encerramento, com gatilho e canal definidos `[Fonte: onboarding-checklist §Cadência de Mensagens]` (confiança: alta).
- **Cobrança ativa de dados do cliente** — monitoramento e cobrança da planilha de produtos (principal gargalo do onboarding) `[Fonte: playbook §4.1 Fase 1; onboarding-checklist §Fase 3]` (confiança: alta).
- **Handoff Implantação → Carteira Ativa** — transição formal de "Em Implantação" para "Ativo" no ClickUp, com preenchimento do perfil do cliente `[Fonte: playbook §4.3; onboarding-checklist §Fase 7]` (confiança: alta).

**Sub-processo B — Suporte (tickets)**
- **Gestão de tickets de suporte** — recepção (Chatwoot/formulário), classificação por prioridade, atendimento dentro de SLA, resolução e fechamento `[Fonte: playbook §4.4]` (confiança: alta).
- **Escalada técnica para Desenvolvimento** — abertura de chamado para Matheus quando bug confirmado ou SLA estourado `[Fonte: playbook §4.4 "Processo de escalada"]` (confiança: alta).
- **Registro de feedbacks de produto** — consolidação de feedbacks/bugs dos clientes para o roadmap `[Fonte: playbook §4.4 "Registro de feedbacks"]` (confiança: alta).

**Sub-processo C — Carteira / Customer Success**
- **Plano de Adoção pós-ativação (90 dias)** — rotina de check-ins semanais → quinzenais → mensais para criar hábito de uso `[Fonte: playbook §4.2]` (confiança: alta).
- **Classificação e monitoramento da jornada do cliente** — 7 etapas (Onboarding, Adoção, Engajamento, Renovação, Crescimento, Promoção, Retenção); classificação por uso do sistema + tempo de ativação `[Fonte: jornada-interna §Mapa de Etapas; playbook §3]` (confiança: alta).
- **Gestão de risco / retenção de churn** — identificação precoce de sinais de risco e ação de resgate em até 24h `[Fonte: jornada-interna §Etapa 7]` (confiança: alta).
- **Renovação de contrato** — revisão de resultados e proposta 90 dias antes do vencimento `[Fonte: jornada-interna §Etapa 4]` (confiança: alta).
- **Expansão / upsell** — identificação de oportunidades de novos módulos, unidades e indicações em clientes saudáveis `[Fonte: jornada-interna §Etapa 5; playbook §1]` (confiança: alta).
- **Migração do backoffice para Pipefy** — projeto de implantação do Pipefy como sistema operacional da área (5 fases, prazo Maio 2026) `[Fonte: plano-implantacao-pipefy §Plano de Implantação em Fases]` (confiança: alta).

### OKRs candidatos

> Os docs trazem KPIs com metas explícitas (§6 do playbook), mas não os formulam como Objectives/Key Results canônicos. Abaixo, OKRs inferidos a partir das metas literais — todos **candidatos a validar** no checkpoint de descoberta.

- **Objective (inferido):** "Reduzir o churn estruturando Onboarding e Adoção" — confiança: média (candidato a validar). KRs candidatos: Churn mensal ≤ 7%; CSAT do onboarding ≥ 80%; Adoção pós-ativação ≥ 5 módulos em uso ativo aos 30 dias `[Fonte: playbook §6 + §3 "Foco dos próximos 90 dias"]`.
- **Objective (inferido):** "Padronizar a operação de suporte dentro do SLA" — confiança: média (candidato a validar). KRs candidatos: Taxa de resolução no prazo ≥ 90%; 100% dos tickets registrados no ClickUp/Pipefy `[Fonte: playbook §6, §4.4]`.
- **Objective (inferido):** "Ter visão 360° de toda a carteira" — confiança: média (candidato a validar). KRs candidatos: Cobertura de carteira 100% com status atualizado; classificação completa dos 160 clientes em até 30 dias `[Fonte: playbook §6; jornada-interna §Classificação inicial da carteira]`.
- **Meta literal de projeto:** Pipefy em produção para Relacionamento até Maio 2026 — confiança: alta (literal) `[Fonte: plano-implantacao-pipefy §cabeçalho "Prazo alvo"]`.

### Métricas

| Indicador | Meta | Frequência | Fonte | Confiança |
|---|---|---|---|---|
| Churn mensal | ≤ 7% | Mensal | playbook §6 | alta |
| CSAT do onboarding | ≥ 80% | Por cliente | playbook §6 | alta |
| Taxa de conclusão do onboarding | 100% dos usuários treinados | Por cliente | playbook §6 | alta |
| Adoção pós-ativação (30 dias) | ≥ 5 módulos em uso ativo | Por cliente | playbook §6 | alta |
| Tempo médio de resposta (tickets) | Dentro do SLA por categoria | Semanal | playbook §6 | alta |
| Taxa de resolução no prazo | ≥ 90% | Semanal | playbook §6 | alta |
| Cobertura de carteira | 100% com status atualizado | Quinzenal | playbook §6 | alta |
| Health score do cliente | 🟢 / 🟡 / 🔴 | Mensal | jornada-interna §Etapa 3; pipefy §Carteira | alta |
| NPS | ≥ 8 (gatilho de Crescimento) | Sob oportunidade | jornada-interna §Etapa 5 | média (citado, sem cadência definida) |
| SLA por prioridade (Crítico/Alto/Médio/Baixo) | 1h/4h/1d/2d (1ª resposta) | Por ticket | playbook §4.4; pipefy §Suporte | alta |

### Gaps remanescentes

- **OKRs não formulados no formato canônico** — só existem KPIs com meta; os Objectives precisam ser validados/nomeados pelo time `[Fonte: ausência no playbook §6]` (candidato a validar).
- **Sem DRI por KR** — Walter é "dono dos OKRs" genericamente; falta o DRI único por Key Result `[Fonte: playbook §2 — atribuição genérica]` (candidato a validar).
- **Ciclo trimestral de OKR não definido** — os docs usam janela "90 dias" e "Q2 2026", mas sem cadência trimestral formal de OKR `[Fonte: playbook §9 cita Q2; sem estrutura Q1-Q4]` (candidato a validar).
- **Horário de atendimento de suporte indefinido** — playbook marca literalmente "[definir com o time]" `[Fonte: playbook §4.4]` (candidato a validar).
- **NPS sem cadência de coleta** — citado como gatilho mas sem frequência/processo de medição `[Fonte: jornada-interna §Etapa 5]` (candidato a validar).
- **Etapa 6 (Promoção) sem processo descrito** — listada na jornada de 7 etapas mas sem ações operacionais detalhadas `[Fonte: playbook §3 vs. jornada-interna que pula da Etapa 5 para Etapa 7]` (candidato a validar).

---

## Relatório de Gaps

### Departamentos ausentes (5)

- **Vendas:** pacote de descoberta preparado (4 perguntas) — PDD excluído deste run por config.
- **Marketing:** pacote de descoberta preparado (4 perguntas) — departamento não mapeado em nenhum doc.
- **Financeiro:** pacote de descoberta preparado (4 perguntas) — departamento não mapeado; só citado de passagem (conciliação, faturamento como módulo do produto).
- **Desenvolvimento:** pacote de descoberta preparado (4 perguntas) — citado apenas como destino de escalada (Matheus Caldeira), sem processo próprio mapeado.
- **Suporte:** pacote de descoberta preparado (4 perguntas) — embora o playbook descreva tickets/SLA dentro de Relacionamento, no modelo de 6 departamentos Suporte é um departamento próprio; mapeamento autônomo (estrutura, liderança, metas como departamento) é Gap.

### Lacunas em departamentos mapeados

#### Relacionamento
- OKRs não estão no formato canônico Objective/Key Result — só KPIs com meta.
- Nenhum KR possui DRI único nomeado (apenas atribuição genérica a Walter).
- Ciclo trimestral de OKR (Q1-Q4) não definido — docs usam janelas de 90 dias.
- Horário de atendimento de suporte marcado como "[definir com o time]".
- NPS citado como métrica/gatilho sem cadência de coleta.
- Etapa 6 (Promoção) da jornada sem processo operacional descrito.

---

### Pacote de descoberta — Vendas

1. Quais são os 2-3 processos principais do funil de Vendas hoje?
   - Opção A: Prospecção/geração de leads → Qualificação → Apresentação/Demo → Negociação → Fechamento de contrato
   - Opção B: Inbound (leads do Marketing) + Outbound (prospecção ativa) rodando como dois fluxos paralelos
   - Opção C: Funil enxuto — Lead recebido → Demo → Proposta → Contrato assinado (handoff p/ Relacionamento)
   - Outro (descrever)

2. Quais OKRs ou metas comerciais estão em vigor?
   - Opção A: Meta de receita (MRR/ARR) + número de novos contratos por mês
   - Opção B: Taxa de conversão do funil + ticket médio + ciclo de vendas (dias)
   - Opção C: Combinação de receita, número de contratos e taxa de conversão
   - Outro (descrever)

3. Quem é o líder/DRI principal de Vendas? (resposta livre — nome)
   - Opção A: Walter Frey acumula a liderança comercial
   - Opção B: Há um Gerente Comercial dedicado
   - Opção C: Liderança compartilhada / a definir
   - Outro (descrever)

4. Quais métricas-chave de Vendas o time acompanha?
   - Opção A: Leads gerados, taxa de conversão por etapa, contratos fechados, MRR
   - Opção B: Ciclo médio de vendas, ticket médio, taxa de no-show em demos
   - Opção C: CAC, win rate, pipeline coverage (valor em negociação ÷ meta)
   - Outro (descrever)

### Pacote de descoberta — Marketing

1. Quais são os 2-3 processos principais de Marketing hoje?
   - Opção A: Geração de demanda (conteúdo + tráfego pago) → captação de leads → repasse para Vendas
   - Opção B: Branding/redes sociais + eventos/parcerias do setor food service
   - Opção C: Marketing de conteúdo (blog/SEO) + gestão de mídia paga + e-mail/nutrição
   - Outro (descrever)

2. Quais OKRs ou metas de Marketing estão em vigor?
   - Opção A: Número de leads qualificados (MQL) gerados por mês
   - Opção B: Custo por lead (CPL) + volume de tráfego/alcance
   - Opção C: Leads gerados + taxa de conversão lead→oportunidade entregue a Vendas
   - Outro (descrever)

3. Quem é o líder/DRI principal de Marketing? (resposta livre — nome)
   - Opção A: Há um responsável de Marketing dedicado
   - Opção B: Função terceirizada (agência/freelancer)
   - Opção C: A definir / ainda não existe a função
   - Outro (descrever)

4. Quais métricas-chave de Marketing o time acompanha?
   - Opção A: Leads/MQLs gerados, CPL, taxa de conversão de campanha
   - Opção B: Alcance, engajamento e seguidores em redes sociais
   - Opção C: Tráfego do site, origem dos leads, ROI de mídia paga
   - Outro (descrever)

### Pacote de descoberta — Financeiro

1. Quais são os 2-3 processos principais do Financeiro hoje?
   - Opção A: Contas a receber (faturamento/cobrança de mensalidades) + Contas a pagar
   - Opção B: Faturamento recorrente + conciliação bancária + gestão de inadimplência
   - Opção C: AR/AP + fluxo de caixa + fechamento contábil mensal
   - Outro (descrever)

2. Quais OKRs ou metas financeiras estão em vigor?
   - Opção A: Reduzir inadimplência + manter fluxo de caixa positivo
   - Opção B: Prazo médio de recebimento + redução de despesas operacionais
   - Opção C: Margem/lucratividade + previsibilidade de receita (MRR)
   - Outro (descrever)

3. Quem é o líder/DRI principal do Financeiro? (resposta livre — nome)
   - Opção A: Há um responsável financeiro interno dedicado
   - Opção B: Contabilidade/BPO terceirizado
   - Opção C: Walter ou sócio acumula a função
   - Outro (descrever)

4. Quais métricas-chave o Financeiro acompanha?
   - Opção A: Inadimplência (%), prazo médio de recebimento, MRR
   - Opção B: Fluxo de caixa, contas a pagar/receber em aberto
   - Opção C: Margem de contribuição, burn rate, runway
   - Outro (descrever)

### Pacote de descoberta — Desenvolvimento

1. Quais são os 2-3 processos principais de Desenvolvimento hoje?
   - Opção A: Gestão de roadmap/produto → desenvolvimento → release/deploy
   - Opção B: Atendimento de bugs escalados + desenvolvimento de novas features em sprints
   - Opção C: Sprints de produto + correção de bugs + sustentação/infra
   - Outro (descrever)

2. Quais OKRs ou metas de Desenvolvimento estão em vigor?
   - Opção A: Cumprimento do roadmap trimestral (features entregues no prazo)
   - Opção B: Tempo médio de resolução de bugs escalados + estabilidade do sistema
   - Opção C: Velocity da sprint + redução de backlog de bugs + uptime
   - Outro (descrever)

3. Quem é o líder/DRI principal de Desenvolvimento? (resposta livre — nome)
   - Opção A: Matheus Caldeira (Tech Lead — já citado como destino de escaladas)
   - Opção B: Giulliano Soares (Produto — já citado para roadmap)
   - Opção C: Liderança dividida entre Produto (Giulliano) e Tech (Matheus)
   - Outro (descrever)

4. Quais métricas-chave o Desenvolvimento acompanha?
   - Opção A: Bugs resolvidos, tempo de correção, features entregues por trimestre
   - Opção B: Uptime/estabilidade, número de incidentes críticos
   - Opção C: Velocity, lead time de entrega, tamanho do backlog
   - Outro (descrever)

### Pacote de descoberta — Suporte

> Observação: o playbook descreve tickets e SLA dentro de Relacionamento. Estas perguntas validam se Suporte opera como **departamento autônomo** no modelo de 6 departamentos, ou se permanece embutido em Relacionamento.

1. Suporte é um departamento separado ou faz parte de Relacionamento?
   - Opção A: Departamento separado, com time e liderança próprios
   - Opção B: Permanece embutido em Relacionamento (CSR Luiz acumula) — não criar departamento à parte
   - Opção C: Separado no futuro, mas hoje ainda dentro de Relacionamento
   - Outro (descrever)

2. Quais são os 2-3 processos principais de Suporte (se autônomo)?
   - Opção A: Triagem de tickets → atendimento N1 → escalada N2/Desenvolvimento
   - Opção B: Atendimento reativo + base de conhecimento + análise de tickets recorrentes
   - Opção C: Suporte N1/N2 + gestão de SLA + relatórios de qualidade
   - Outro (descrever)

3. Quem é o líder/DRI principal de Suporte? (resposta livre — nome)
   - Opção A: Luiz Moreira (CSR atual acumula)
   - Opção B: Walter Frey (Gestor de Relacionamento)
   - Opção C: Líder dedicado a contratar / a definir
   - Outro (descrever)

4. Quais métricas-chave de Suporte o time acompanha?
   - Opção A: Tempo de 1ª resposta e resolução por SLA, taxa de resolução no prazo
   - Opção B: Volume de tickets, tickets recorrentes, CSAT de atendimento
   - Opção C: Taxa de escalada para Desenvolvimento, backlog de tickets abertos
   - Outro (descrever)

---

**Veto self-check:** ✅ Relacionamento mapeado; ✅ PDD de Vendas NÃO consumido; ✅ 5 departamentos ausentes (Vendas, Marketing, Financeiro, Desenvolvimento, Suporte); ✅ todos os pacotes com 4 perguntas (≤4); ✅ toda entrada com Fonte + confiança; ✅ todas as perguntas com 2-4 opções + "Outro (descrever)".
