# Briefing Context — 2026-04-29

## 1. Departamento / Área Owner
Customer Success / Relacionamento — foco priorizado: **etapa de Onboarding** da Jornada do Cliente NXZ (Fases 1–7, do contrato assinado ao handoff para Carteira Ativa).

## 2. Briefings e Documentos Existentes
- [SOP / Playbook] **Playbook — Área de Relacionamento NXZ v1.1** — `context/contexto do relacionamento/playbook-relacionamento-nxz-v1.1.md` — define missão, equipe (Walter Frey gestor + Luiz Moreira CSR), as 7 fases do onboarding (Pré-Kickoff → Acompanhamento), gestão de tickets (Chatwoot/ClickUp, SLAs por prioridade), rituais (Daily, Review de Tickets, Review de Carteira) e KPIs. **Documento em revisão — pode ser ajustado.**
- [Plano técnico] **Plano de Implantação Pipefy v1.0** — `context/contexto do relacionamento/plano-implantacao-pipefy-nxz-v1.0.md` — descreve a estrutura proposta no Pipefy (Database `Clientes NXZ` + pipes `Implantação`, `Suporte`, `Carteira`) com phases, fields, automações, conexões entre pipes e plano em fases. **Em revisão — base para o Pipe Spec final.**
- [Mapa de jornada — interno] **Jornada do Cliente NXZ Interna v1.0** — `context/contexto do relacionamento/jornada-cliente-nxz-interna-v1.0.md` — referência operacional do CSR para classificar clientes nas 7 etapas (Onboarding, Adoção, Engajamento, Renovação, Crescimento, Retenção, Churned). Critério principal: uso do sistema; desempate: tempo desde ativação. **Em revisão.**
- [Mapa de jornada — externo] **Sua Jornada com a NXZ v1.0** — `context/contexto do relacionamento/jornada-cliente-nxz-externa-v1.0.md` — versão cliente-facing da jornada. Útil para alinhar expectativas e textos de kickoff. **Em revisão.**

> **Nota:** todos os documentos são rascunhos em revisão. O squad pode propor ajustes; o desenho final do PDD pode reescrever pontos do playbook se houver justificativa.

## 3. Demanda
Hoje a área de Relacionamento da Nexuz opera o Onboarding **sem padrão consolidado**. Existe um playbook v1.1 em rascunho, mas a operação real ainda apresenta:

- **Falta de padrão de processos** (dor primária declarada): cada onboarding é conduzido com critério individual do CSR, sem trilha por porte/segmento de cliente, sem critérios de saída objetivos por fase, sem instrumentação consistente.
- **Onboarding lento / time-to-value alto**: setup + treinamento se estendem; cliente demora a entrar em produção plena; há risco de churn precoce.
- **Falhas no handoff Vendas→CS no kickoff**: contexto do SPICED não chega íntegro ao CSR; retrabalho na coleta de dados básicos do cliente.

Gargalos conhecidos da operação atual (extraídos do playbook v1.1):
1. Entrega da **planilha de produtos** pelo cliente — atrasa toda a Fase 3 (Configuração) na mesma proporção.
2. **Absorção do treinamento** (Fase 4) — cliente participa mas não opera ainda; dúvidas voltam como tickets pós-ativação.
3. **Estabilização pós-go-live** (Fase 6) — primeiros 3 dias críticos, ajustes emergenciais com SLA de 1h.

Gatilho recente: maturação do squad de Relacionamento (Walter como gestor, Luiz como CSR único) + decisão de adotar o **Pipefy** como sistema operacional da área (substituindo ClickUp + Odoo Helpdesk como ferramenta primária do CSR), o que exige um processo desenhado antes de configurar a ferramenta.

Quantificação do impacto: parcialmente desconhecida (CSAT do onboarding e tempo médio até ativação ainda não medidos formalmente); base atual = **160 clientes ativos** que serão classificados na Carteira; meta de churn declarada ≤ 7% mensal.

## 4. Áreas Impactadas Adicionais
- **Vendas / Comercial** — origem do handoff: dados do cliente, pacote contratado, expectativas registradas no SPICED; gatilho do kickoff (fase "Contrato Assinado" do pipe de Vendas no Pipefy).
- **Implantação / Técnico (NXZ ERP, NXZ Go, NXZ KDS, NXZ Delivery)** — área impactada principal apontada pelo usuário: configuração do produto, integrações (iFood, Rappi, Stone/Cielo/PagSeguro/SumUp), homologação técnica, ajustes pós-go-live. Hoje confunde-se com o Relacionamento porque Luiz acumula configuração + acompanhamento.
- **Desenvolvimento (escalada técnica — Matheus Caldeira)** — recebe escaladas de bugs e limitações técnicas durante o onboarding; SLA crítico de 2h via ClickUp (futuro: card de escalada no Pipefy).
- **Produto (Giulliano Soares)** — recebe feedbacks estruturados coletados no onboarding; alimenta roadmap.
- **Financeiro / Contratos** — faturamento inicial, certificado digital, série de NF; toca a Fase 3 (Configuração) e Fase 5 (Homologação) via emissão de NF.
- **Suporte / SAC (mesmo CSR — Luiz)** — herda o cliente após o handoff Fase 7→Carteira Ativa.

## 5. Contextos Operacionais Adicionais

**Equipe atual da área**
- Walter Frey — Gestor de Relacionamento (estratégia, escaladas críticas, OKRs, rituais).
- Luiz Moreira — CSR (papel híbrido: Support + Success); conduz todo o onboarding ponta a ponta.
- Matheus Caldeira — Tech Lead, escalada técnica (não pertence ao Relacionamento, é interface).
- Giulliano Soares — Produto, recebe feedbacks (interface).

**Ferramentas atuais (apenas contexto — desenho continua tool-agnostic)**
- **ClickUp** — gestão atual de tickets, plano de implantação e carteira (será substituído pelo Pipefy).
- **Chatwoot** — canal de chat com cliente (chatwoot.nexuz.app).
- **Google Meet** — kickoff, treinamentos, acompanhamentos (gravação + transcrição obrigatórias).
- **NXZ ERP (Odoo)** — consulta/configuração da base do cliente; também tem Helpdesk hoje, será desativado.
- **Notion** — base de conhecimento "Capitão".
- **Pipefy (alvo)** — futura única fonte de verdade da área; pipe de Vendas já existe e foi configurado por outra rodada do squad (run 2026-04-16).

**SLAs vigentes (declarados no playbook v1.1)**
- Tickets: 🔴 Crítico 1h/4h · 🟠 Alto 4h/1d · 🟡 Médio 1d/3d · 🟢 Baixo 2d/5d.
- Onboarding: meta 30 dias; planilha de produtos com prazo de 5 dias úteis; estabilização pós-ativação acompanhada por 3 dias.
- Escalada técnica: Crítico não resolvido em 2h → escala para Matheus.

**Regras herdadas / "como sempre fizemos"**
- Toda reunião com cliente é gravada e transcrita.
- Nenhum atendimento fica só no Chatwoot — vira ticket.
- Treinamento é gravado para o cliente reassistir quando começar a operar.
- Cliente em risco é prioridade sobre qualquer outra atividade do dia.

**Tentativas anteriores**
- Playbook v1.0 (Abril 2026, Walter) — primeira tentativa de formalização.
- Playbook v1.1 (Abril 2026, Walter) — aprofundamento por fases. **Esta rodada do squad parte do v1.1 e propõe v2 com base no PDD.**
- Plano Pipefy v1.0/v1.1 — proposta técnica de migração; ainda não executado.

**Volume e segmentação**
- 160 clientes ativos hoje na carteira (a serem classificados).
- Segmentos atendidos: Restaurante, Cafeteria, Food Truck, Franquia, Bar, Padaria + outros do Food Service.
- Produtos contratáveis: ERP, NXZ Go, NXZ KDS, NXZ Delivery (combinatória variável por cliente — afeta complexidade do onboarding).

## 6. Audiência do PDD
**Lideranças internas Nexuz** — Walter Frey (gestor da área) como aprovador primário; CEO/diretoria como leitores secundários para alinhamento estratégico. PDD será operacionalizado pelo Luiz (CSR).

## 7. Escopo desta Rodada (decisão do checkpoint)

- **Foco do PDD:** Onboarding completo (Fases 1–7 + handoff para Carteira Ativa). PDD permanece **tool-agnostic**.
- **Entregável paralelo (não-PDD):** **Pipe Spec técnico do Pipefy** — produzido pela Paula Processo no Step 05 como anexo ao PDD, baseado no `plano-implantacao-pipefy-nxz-v1.0.md` e validável pela skill `pipefy-integration` em rodada posterior.
- **Fora de escopo nesta rodada:** desenho das Fases 2–7 da Jornada (Adoção, Engajamento, Renovação, Crescimento, Retenção, Churn); execução real do setup no Pipefy; processos de Suporte e Carteira como pipes separados (entram em rodadas seguintes).

---
Registrado em: 2026-04-29T17:30:33-03:00
Responsável pelo briefing: Walter Frey (nexuz@nexuz.com.br)
Pipeline run: 2026-04-29-173033
