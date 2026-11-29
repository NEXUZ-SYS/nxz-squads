# Inventário Consolidado — Backoffice Nexuz

**Run:** 2026-05-15-210006 | **Step:** 03 — Descoberta guiada
**Autora:** Lara Levantamento 🧭
**Fontes:** 5 docs de relacionamento (confiança alta) + descoberta guiada com o usuário (confiança média)

## Modelo de departamentos resultante

5 departamentos no backoffice + Suporte como **área dentro de Relacionamento**:

| Departamento | Confiança | Fonte |
|---|---|---|
| Relacionamento (inclui Implantação, CS/Carteira e **Suporte**) | Alta | 5 docs publicados |
| Vendas | Média | Descoberta guiada |
| Marketing | Média | Descoberta guiada |
| Financeiro | Média | Descoberta guiada |
| Desenvolvimento | Média | Descoberta guiada |

> Decisão do usuário no Step 03: **Suporte não é departamento autônomo** — permanece embutido em Relacionamento, hoje coordenado por Carol Oliveira, com Walter Frey como DRI.

---

## Departamento: Relacionamento

**Fonte:** `playbook-relacionamento-nxz-v1.1.md`, `jornada-cliente-nxz-interna-v1.0.md`, `jornada-cliente-nxz-externa-v1.0.md`, `onboarding-checklist-cadencia-nxz-v1.0.md`, `plano-implantacao-pipefy-nxz-v1.0.md` (confiança: **alta**)
**Responsável principal:** Walter Frey (Gestor — estratégia, rituais, escaladas, OKRs); CSR de execução (onboarding, carteira) **a definir — em processo de seleção** (Luiz Moreira não atua mais na área)
**Ciclo:** Misto — diário (tickets), quinzenal (Review de Carteira), mensal (KPIs), trimestral (capacitação), anual (Renovação)

### Sub-processo A — Implantação / Onboarding
- Onboarding em 7 fases (Pré-Kickoff → Kickoff → Configuração → Treinamento → Homologação → Ativação → Acompanhamento+CSAT)
- Cadência de 12 mensagens padronizadas ao cliente
- Cobrança ativa de dados do cliente (planilha de produtos — principal gargalo)
- Handoff Implantação → Carteira Ativa

### Sub-processo B — Suporte (tickets) — coordenado por Carol Oliveira (DRI Walter Frey)
- Suporte N1/N2 + gestão de SLA + relatórios de qualidade `[Fonte: descoberta]`
- Gestão de tickets de suporte (recepção, classificação por prioridade, resolução no SLA)
- Escalada técnica para Desenvolvimento (bug confirmado ou SLA estourado)
- Registro de feedbacks de produto para o roadmap

### Sub-processo C — Carteira / Customer Success
- Plano de Adoção pós-ativação (90 dias) — check-ins semanais → quinzenais → mensais
- Classificação e monitoramento da jornada (7 etapas)
- Gestão de risco / retenção de churn (resgate em 24h)
- Renovação de contrato (revisão 90 dias antes do vencimento)
- Expansão / upsell
- Migração do backoffice para Pipefy (prazo Maio 2026)

### OKRs candidatos
- **O (inferido):** Reduzir o churn estruturando Onboarding e Adoção — KRs: Churn ≤ 7%; CSAT onboarding ≥ 80%; Adoção ≥ 5 módulos aos 30 dias
- **O (inferido):** Padronizar a operação de suporte dentro do SLA — KRs: Resolução no prazo ≥ 90%; 100% dos tickets registrados
- **O (inferido):** Ter visão 360° de toda a carteira — KRs: Cobertura 100% com status atualizado; classificação dos 160 clientes em 30 dias
- **Meta literal:** Pipefy em produção até Maio 2026 (confiança alta)

### Métricas
Churn ≤7% · CSAT onboarding ≥80% · Conclusão onboarding 100% · Adoção ≥5 módulos · Tempo de 1ª resposta/resolução por SLA · Resolução no prazo ≥90% · Cobertura de carteira 100% · Health score 🟢🟡🔴 · NPS ≥8 · SLA por prioridade (1h/4h/1d/2d)

### Gaps remanescentes
- **Vaga aberta:** CSR de execução a definir — área em processo de seleção (saída de Luiz Moreira)
- OKRs não estão no formato canônico Objective/Key Result — só KPIs com meta
- Nenhum KR tem DRI único nomeado (atribuição genérica a Walter)
- Ciclo trimestral de OKR (Q1-Q4) não formalizado
- Horário de atendimento de suporte "[a definir com o time]"
- NPS sem cadência de coleta
- Etapa 6 (Promoção) da jornada sem processo operacional descrito

---

## Departamento: Vendas

**Fonte:** Descoberta guiada — Step 03 (confiança: **média**, a validar)
**Responsável principal (DRI):** Walter Frey
**Ciclo:** Mensal (candidato a validar)

### Processos
- **Inbound** — leads gerados pelo Marketing entram no funil
- **Outbound** — prospecção ativa rodando em paralelo ao inbound
- (Inbound e Outbound operam como dois fluxos paralelos até o fechamento de contrato)

### OKRs candidatos
- **O (inferido):** Crescer receita recorrente com previsibilidade — KRs candidatos: meta de receita (MRR/ARR); número de novos contratos fechados por mês

### Métricas
Leads gerados · Taxa de conversão por etapa do funil · Contratos fechados · MRR

### Gaps remanescentes
- Etapas internas do funil (qualificação, demo, proposta) não detalhadas — a refinar no design
- Valores numéricos das metas (receita-alvo, nº de contratos) a definir
- Handoff Marketing → Vendas e Vendas → Relacionamento a formalizar

---

## Departamento: Marketing

**Fonte:** Descoberta guiada — Step 03 (confiança: **média**, a validar)
**Responsável principal (DRI):** A definir — a função de Marketing ainda não existe formalmente na empresa
**Ciclo:** Mensal (candidato a validar)

### Processos
- Geração de demanda (conteúdo + tráfego pago) → captação de leads → repasse para Vendas

### OKRs candidatos
- **O (inferido):** Gerar demanda qualificada e previsível para Vendas — KR candidato: número de MQLs gerados por mês

### Métricas
Leads/MQLs gerados · CPL (custo por lead) · Taxa de conversão de campanha

### Gaps remanescentes
- Sem DRI — função de Marketing a criar/contratar; o backoffice precisa de um placeholder de dono
- Processos de conteúdo, mídia e nutrição não detalhados (só o fluxo macro de demanda)
- Meta numérica de MQLs/mês a definir

---

## Departamento: Financeiro

**Fonte:** Descoberta guiada — Step 03 (confiança: **média**, a validar)
**Responsável principal (DRI):** Sabrina (analista financeira atual) está **cumprindo aviso prévio** — em transição de saída. Walter Frey / sócio assume a responsabilidade no interim; substituto(a) a definir.
**Ciclo:** Mensal (fechamento contábil — candidato a validar)

### Processos
- Contas a receber (AR) + Contas a pagar (AP)
- Fluxo de caixa
- Fechamento contábil mensal

### OKRs candidatos
- **O (inferido):** Manter saúde financeira e liquidez — KRs candidatos: reduzir inadimplência; manter fluxo de caixa positivo

### Métricas
Fluxo de caixa · Contas a pagar em aberto · Contas a receber em aberto

### Gaps remanescentes
- **Transição de pessoa:** Sabrina cumprindo aviso; Walter/sócio assume no interim; substituto(a) a definir
- Metas numéricas (% inadimplência-alvo, meta de caixa) a definir
- Integração com faturamento recorrente do produto a mapear

---

## Departamento: Desenvolvimento

**Fonte:** Descoberta guiada — Step 03 (confiança: **média**, a validar)
**Responsável principal (DRI):** Liderança dividida — Giulliano Soares (Produto) + Matheus Caldeira (Tech)
**Ciclo:** Trimestral (roadmap) + sprints (candidato a validar)

### Processos
- Sprints de produto (desenvolvimento de novas features)
- Correção de bugs (inclui bugs escalados pelo Suporte)
- Sustentação / infraestrutura

### OKRs candidatos
- **O (inferido):** Entregar o roadmap de produto no prazo com estabilidade — KR candidato: cumprimento do roadmap trimestral (features entregues no prazo)

### Métricas
Uptime / estabilidade do sistema · Número de incidentes críticos

### Gaps remanescentes
- DRI dividido (Produto + Tech) — definir titularidade por tipo de OKR (roadmap vs. estabilidade)
- Cadência de sprint (duração) não declarada
- Métricas de velocity/backlog não acompanhadas hoje — possível adição futura

---

## Resumo de gaps para o design (Step 07)

1. **OKRs canônicos** — nenhum departamento tem Objectives formais; o Arquiteto deve modelar a tabela para receber Objectives + KRs + Initiatives + Tasks, com os candidatos acima como dados-semente sugeridos (não populados — estrutura vazia).
2. **DRIs e vagas em aberto** — Relacionamento sem CSR (em seleção, saída de Luiz Moreira); Marketing sem dono (função inexistente); Financeiro em transição (Sabrina cumprindo aviso, Walter/sócio no interim); Desenvolvimento com dono dividido (Produto + Tech). A tabela Pessoas precisa suportar status "a definir" / "em transição".
3. **Ciclos** — só Relacionamento tem cadência rica; os demais a validar. A tabela Ciclos deve cobrir mensal/trimestral/anual.
4. **Suporte** — modelado como área dentro de Relacionamento, não departamento próprio.
5. **Confiança** — Relacionamento alta; os outros 4 média (a validar com líderes). O schema deve permitir marcar status de validação por departamento.
