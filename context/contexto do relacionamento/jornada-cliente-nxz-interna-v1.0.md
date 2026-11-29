# Jornada do Cliente NXZ — Versão Interna

**Versão:** 1.0 — Rascunho  
**Data:** Abril 2026  
**Uso:** Referência operacional do Luiz para classificar clientes e definir ações  
**Critério principal:** uso do sistema | **Critério de desempate:** tempo de ativação  

---

## Como classificar um cliente

**Passo 1:** Acessar o ERP e verificar os dados de uso do cliente (PDV ativo, módulos em uso, frequência de operação)  
**Passo 2:** Cruzar com o tempo desde a ativação  
**Passo 3:** Identificar a etapa pela tabela abaixo  
**Passo 4:** Atualizar o status no ClickUp  

---

## Mapa de Etapas

### 🟣 Etapa 1 — Onboarding

**Critério de entrada:** cliente assinou o contrato  
**Critério de saída:** cliente operando de forma estável por 3 dias + CSAT coletado  

| Sinal de uso | Sinal de tempo |
|-------------|---------------|
| Sistema ainda não ativado ou ativado há menos de 7 dias | 0–30 dias desde o contrato |

**O que o Luiz faz nessa etapa:**
- Conduzir as 7 fases do onboarding (ver checklist de onboarding)
- Monitorar diariamente nos primeiros 3 dias de operação
- Coletar CSAT ao final

**Sinais de alerta:**
- ⚠️ Cliente não entregou a planilha de produtos no prazo
- ⚠️ Cliente não compareceu ao treinamento
- ⚠️ Cliente não está conseguindo operar após a ativação

**Ação imediata se alerta:** contato direto + notificar Walter

---

### 🔵 Etapa 2 — Adoção

**Critério de entrada:** cliente ativado e operando  
**Critério de saída:** cliente usando ≥ 5 módulos ativamente por 30 dias consecutivos  

| Sinal de uso | Sinal de tempo |
|-------------|---------------|
| PDV ativo, mas usando menos de 5 módulos OU com uso irregular | 7–90 dias desde a ativação |

**O que o Luiz faz nessa etapa:**
- Check-ins semanais nas semanas 1–2
- Check-ins quinzenais nas semanas 3–4
- Reunião mensal de adoção no mês 2

**Checklist de adoção (verificar em cada check-in):**
- [ ] Abrindo e fechando caixa corretamente?
- [ ] PDV usado em todas as vendas?
- [ ] Estoque sendo atualizado?
- [ ] Relatórios sendo consultados pelo gestor?
- [ ] NF emitida em todas as vendas?
- [ ] Integrações (iFood, máquina) funcionando?

**Sinais de alerta:**
- ⚠️ Cliente não usa o sistema por 3+ dias consecutivos
- ⚠️ Módulo importante não está sendo utilizado
- ⚠️ Volume alto de tickets de dúvida (cliente não absorveu o treinamento)

**Ação imediata se alerta:** mini-treinamento focado no módulo + verificar se é dúvida ou bug

---

### 🟢 Etapa 3 — Engajamento

**Critério de entrada:** cliente usando ≥ 5 módulos ativamente por 30 dias  
**Critério de saída:** cliente com CSAT ≥ 80% e reunião estratégica realizada  

| Sinal de uso | Sinal de tempo |
|-------------|---------------|
| Uso consistente e amplo, poucos tickets de dúvida | 90+ dias desde a ativação |

**O que o Luiz faz nessa etapa:**
- Reunião mensal de acompanhamento estratégico
- Propor melhorias de uso (módulos subutilizados)
- Identificar oportunidades de expansão (novos módulos, novas unidades)
- Monitorar health score mensalmente

**Sinais de alerta:**
- ⚠️ Queda repentina no uso do sistema
- ⚠️ Aumento de tickets de reclamação
- ⚠️ Cliente não responde aos check-ins

**Ação imediata se alerta:** reunião de resgate + notificar Walter

---

### 🟡 Etapa 4 — Renovação

**Critério de entrada:** contrato próximo do vencimento (90 dias antes)  
**Critério de saída:** contrato renovado  

| Sinal de uso | Sinal de tempo |
|-------------|---------------|
| Cliente ativo e satisfeito | 90 dias antes do vencimento do contrato |

**O que o Luiz faz nessa etapa:**
- Revisar resultados alcançados com dados do ERP
- Realizar reunião de renovação apresentando valor entregue
- Enviar proposta de renovação
- Escalar para Walter se cliente demonstrar hesitação

**Sinais de alerta:**
- ⚠️ Cliente questiona valor ou preço
- ⚠️ Cliente menciona concorrentes
- ⚠️ CSAT abaixo de 70%

**Ação imediata se alerta:** escalar para Walter imediatamente

---

### 🟠 Etapa 5 — Crescimento

**Critério de entrada:** cliente renovado com NPS ≥ 8 e uso ativo  
**Critério de saída:** expansão realizada (novo módulo, nova unidade ou indicação)  

| Sinal de uso | Sinal de tempo |
|-------------|---------------|
| Alta satisfação, uso pleno dos módulos atuais | 6+ meses desde a ativação |

**O que o Luiz faz nessa etapa:**
- Identificar gaps: o que o cliente ainda não usa que poderia usar?
- Apresentar novos módulos ou produtos NXZ
- Estimular indicações para outras lojas da rede

---

### 🔴 Etapa 7 — Retenção (Risco de Churn)

**Critério de entrada:** qualquer sinal de risco identificado em qualquer etapa  
**Critério de saída:** risco mitigado e cliente estabilizado  

| Sinais de risco |
|----------------|
| Uso do sistema caiu mais de 50% em relação ao mês anterior |
| 3+ tickets de reclamação no mesmo mês |
| Cliente não responde há 2+ semanas |
| Cliente mencionou cancelamento ou concorrente |
| CSAT abaixo de 60% |

**O que o Luiz faz nessa etapa:**
- Contato imediato (máximo 24h após identificar o sinal)
- Reunião de resgate: entender a causa raiz do problema
- Resolver o problema com prioridade máxima
- Notificar Walter em todos os casos de risco
- Acompanhamento semanal até estabilização

> ⚠️ **Regra de ouro:** um cliente em risco é sempre prioridade sobre qualquer outra atividade do dia.

---

## Status no ClickUp por etapa

| Status no ClickUp | Etapa da jornada |
|-------------------|-----------------|
| Em Implantação | Etapa 1 — Onboarding |
| Adoção | Etapa 2 — Adoção |
| Ativo | Etapa 3 — Engajamento |
| Renovação | Etapa 4 — Renovação |
| Crescimento | Etapa 5 — Crescimento |
| Em Risco | Etapa 7 — Retenção |
| Churned | Cliente cancelado |

**Frequência de atualização:** quinzenal (na Review de Carteira com Walter)

---

## Classificação inicial da carteira (160 clientes)

Para classificar os 160 clientes atuais, o Luiz deve seguir esta sequência:

1. Acessar o ERP e listar todos os clientes ativos
2. Para cada cliente, verificar:
   - Data de ativação
   - Módulos em uso (PDV ativo? Estoque? Relatórios? NF?)
   - Último ticket registrado (dúvida ou reclamação?)
3. Classificar pela tabela de etapas acima
4. Identificar imediatamente os clientes em **Risco** para ação prioritária
5. Registrar status de todos no ClickUp

> **Meta:** classificação completa da carteira em até 30 dias.

---

**Versão:** 1.0 | **Criado em:** Abril 2026 | **Autor:** Walter Frey
