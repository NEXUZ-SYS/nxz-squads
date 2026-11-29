# Processo de Onboarding NXZ
## Checklist Operacional + Cadência de Mensagens

**Versão:** 1.0 — Rascunho  
**Data:** Abril 2026  
**Uso:** Duplicar como tarefa no ClickUp a cada novo cliente  
**Executor:** Luiz Moreira | **Coparticipação:** Walter Frey  

---

> **Como usar:** Duplicar este documento no ClickUp para cada novo cliente. Cada fase é uma subtarefa. Cada item com `[ ]` é um item de checklist. Nunca avançar para a próxima fase sem concluir os critérios de saída da fase atual.

---

## FASE 1 — Pré-Kickoff

**Prazo:** até 2 dias úteis após contrato assinado  
**Gatilho:** Vendas notifica via ClickUp  
**Responsável:** Luiz | **Coparticipação:** Walter

### Checklist

- [ ] Ler o SPICED do cliente no Plano de Implantação
- [ ] Criar Plano de Implantação no ClickUp com nome do cliente
- [ ] Enviar **Mensagem 1 — Boas-vindas** ao cliente (ver cadência abaixo)
- [ ] Confirmar recebimento da mensagem pelo cliente
- [ ] Registrar data de entrega esperada da planilha de produtos

### Critério de saída

- [ ] Mensagem de boas-vindas enviada e confirmada
- [ ] Kickoff agendado no Google Meet
- [ ] Prazo de entrega dos dados combinado com o cliente

---

## FASE 2 — Kickoff

**Prazo:** até 5 dias úteis após contrato assinado  
**Formato:** Google Meet — gravar + transcrever  
**Duração:** 60–90 minutos  
**Responsável:** Luiz | **Coparticipação:** Walter

### Antes da reunião

- [ ] Preparar apresentação do Plano de Implantação
- [ ] Confirmar presença de todos os decisores do cliente
- [ ] Enviar **Mensagem 2 — Confirmação do Kickoff** (ver cadência abaixo)
- [ ] Iniciar gravação e transcrição no Google Meet

### Durante a reunião

- [ ] Apresentar o Luiz e o Walter ao cliente
- [ ] Apresentar as 7 fases do onboarding com datas estimadas
- [ ] Alinhar expectativas e definir indicadores de sucesso com o cliente
- [ ] Apresentar a planilha de cadastro de produtos e explicar o preenchimento
- [ ] Listar todos os documentos e dados necessários do cliente (ver lista abaixo)
- [ ] Definir prazo para entrega de cada item com o cliente
- [ ] Explicar que o atraso na entrega dos dados atrasa a ativação na mesma proporção
- [ ] Tirar dúvidas iniciais

### Documentos e dados necessários do cliente

- [ ] Razão social, CNPJ, endereço fiscal completo
- [ ] Certificado digital A1 (para emissão de NF)
- [ ] **Planilha de produtos preenchida** (cardápio, categorias, preços) — prazo: 5 dias úteis
- [ ] Imagens dos produtos e categorias — prazo: junto com a planilha
- [ ] Dados da máquina de pagamento (modelo, adquirente, token de integração)
- [ ] Lista de usuários: nome, função, e-mail, telefone
- [ ] Dados bancários para conciliação (banco, agência, conta)

### Após a reunião

- [ ] Atualizar Plano de Implantação no ClickUp com prazos definidos
- [ ] Enviar **Mensagem 3 — Resumo do Kickoff** ao cliente (ver cadência abaixo)
- [ ] Registrar progresso semanal no ClickUp

### Critério de saída

- [ ] Kickoff realizado e gravado
- [ ] Cronograma validado com o cliente
- [ ] Responsabilidades do cliente documentadas no ClickUp

---

## FASE 3 — Configuração do Produto

**Prazo:** 7–10 dias úteis após recebimento dos dados do cliente  
**Responsável:** Luiz | **Coparticipação:** Walter (revisão)

### Monitoramento de dados do cliente

- [ ] Planilha de produtos recebida dentro do prazo?
  - Se **SIM** → iniciar configuração
  - Se **NÃO** → enviar **Mensagem 4 — Cobrança de Dados** (ver cadência)
- [ ] Imagens recebidas?
- [ ] Certificado digital recebido?
- [ ] Dados da máquina de pagamento recebidos?

### Sequência de configuração (executar nesta ordem)

**1. Base e empresa**
- [ ] Criar base do cliente e subir template da loja no ERP
- [ ] Configurar dados da empresa (razão social, CNPJ, endereço fiscal)
- [ ] Configurar usuários e permissões

**2. Produtos e cardápio**
- [ ] Importar planilha de produtos (categorias, preços, variantes)
- [ ] Subir imagens dos produtos e categorias
- [ ] Validar cardápio completo com o cliente (homologação parcial)

**3. Módulos operacionais**
- [ ] PDV — configurações gerais, canais, formas de pagamento
- [ ] Estoque — produtos, insumos, unidades de medida, estoque mínimo
- [ ] Fichas técnicas e produção (se contratado)
- [ ] Compras (se contratado)

**4. Integrações**
- [ ] Máquina de pagamento (Stone / Cielo / PagSeguro / SumUp)
- [ ] iFood / Rappi (se contratado)
- [ ] NXZ Go / Totem (se contratado)
- [ ] NXZ KDS (se contratado)
- [ ] NXZ Delivery (se contratado)

**5. Faturamento**
- [ ] Configurar certificado digital
- [ ] Configurar série de NF e CSC (homologação)
- [ ] Testar emissão de NFC-e em ambiente de teste

**6. Dashboards e relatórios**
- [ ] Validar acesso ao dashboard do gestor/proprietário
- [ ] Validar dashboard franqueadora (se aplicável)

### Comunicação durante a fase

- [ ] Enviar **Mensagem 5 — Início da Configuração** ao cliente
- [ ] Registrar pendências no ClickUp com prazo e responsável
- [ ] Se houver atraso ou bloqueio por dado faltante: enviar **Mensagem 4 — Cobrança de Dados**

### Critério de saída

- [ ] Todos os módulos contratados configurados
- [ ] Emissão de NF testada em homologação
- [ ] Configuração revisada por Walter antes de seguir

---

## FASE 4 — Treinamento Inicial

**Prazo:** após conclusão da configuração  
**Formato:** Google Meet — gravar + transcrever (uma sessão por público)  
**Responsável:** Luiz | **Coparticipação:** Walter

### Antes dos treinamentos

- [ ] Enviar **Mensagem 6 — Convite para Treinamentos** ao cliente
- [ ] Confirmar lista de participantes por treinamento
- [ ] Alertar: todos os usuários que vão operar o sistema devem participar
- [ ] Preparar ambiente de demonstração no ERP do cliente

### Sessões de treinamento

| Sessão | Público | Duração | Realizado | Gravação enviada |
|--------|---------|---------|-----------|-----------------|
| PDV e operação de caixa | Operadores de caixa | 60 min | [ ] | [ ] |
| Gestão de pedidos e comandas | Gerente de operação | 45 min | [ ] | [ ] |
| Relatórios e dashboards | Proprietário / Gestor | 60 min | [ ] | [ ] |
| Estoque e compras | Responsável pelo estoque | 45 min | [ ] | [ ] |
| Faturamento e financeiro | Responsável financeiro | 60 min | [ ] | [ ] |

> ⚠️ **Importante:** informar ao cliente no início de cada sessão que a reunião está sendo gravada e que o link será enviado para revisão posterior. O cliente vai precisar das gravações quando começar a usar o sistema de verdade.

### Após os treinamentos

- [ ] Enviar **Mensagem 7 — Links das Gravações** ao cliente
- [ ] Registrar quais usuários foram treinados no ClickUp
- [ ] Registrar dúvidas levantadas e respostas dadas

### Critério de saída

- [ ] 100% dos usuários treinados (presencialmente ou confirmaram assistir à gravação)
- [ ] Links de todas as gravações enviados ao cliente
- [ ] Nenhuma dúvida crítica em aberto

---

## FASE 5 — Homologação

**Prazo:** 3–5 dias após treinamento  
**Formato:** Google Meet ou acompanhamento assíncrono  
**Responsável:** Luiz | **Coparticipação:** Walter

### Checklist

- [ ] Enviar **Mensagem 8 — Início da Homologação** ao cliente
- [ ] Cliente testa o sistema com acompanhamento do Luiz
- [ ] Homologar equipamentos:
  - [ ] Impressora fiscal / não-fiscal
  - [ ] Máquina de pagamento
  - [ ] Totem (se aplicável)
  - [ ] KDS (se aplicável)
- [ ] Testar fluxo completo de venda: pedido → pagamento → emissão de NF → estoque
- [ ] Listar e corrigir ajustes identificados
- [ ] Walter revisa configuração final antes da ativação

### Critério de saída

- [ ] Cliente aprovou o sistema para ativação (confirmação registrada)
- [ ] Todos os ajustes corrigidos
- [ ] Walter validou a configuração

---

## FASE 6 — Ativação

**Prazo:** data definida em conjunto com o cliente  
**Formato:** Google Meet — gravar (acompanhamento em tempo real)  
**Responsável:** Luiz | **Coparticipação:** Walter

### Antes da ativação

- [ ] Enviar **Mensagem 9 — Confirmação da Ativação** ao cliente
- [ ] Confirmar que todos os equipamentos estão prontos
- [ ] Confirmar presença do gestor/proprietário no go-live

### Durante a ativação

- [ ] Acompanhar go-live em tempo real via Google Meet
- [ ] Resolver ajustes emergenciais com prioridade máxima (SLA: 1 hora)
- [ ] Registrar todos os problemas encontrados no ClickUp

### Primeiros 3 dias pós-ativação

- [ ] Monitorar operação diariamente
- [ ] Resolver dúvidas e ajustes com prioridade Alta (🟠)
- [ ] Checar: o cliente está conseguindo abrir e fechar o caixa?
- [ ] Checar: NF está sendo emitida em todas as vendas?
- [ ] Checar: integrações (iFood, máquina) estão funcionando?
- [ ] Enviar **Mensagem 10 — Check-in pós-ativação** ao cliente

### Critério de saída

- [ ] Cliente operando de forma estável por 3 dias consecutivos sem suporte crítico

---

## FASE 7 — Acompanhamento e CSAT

**Prazo:** semana seguinte à ativação estável  
**Formato:** Google Meet — gravar  
**Duração:** 45 minutos  
**Responsável:** Luiz | **Coparticipação:** Walter

### Checklist

- [ ] Enviar **Mensagem 11 — Agendamento do CSAT** ao cliente
- [ ] Realizar reunião de encerramento do onboarding
- [ ] Revisar primeiros dias de operação com o cliente
- [ ] Identificar dúvidas e dificuldades de uso ainda abertas
- [ ] Apresentar o plano de acompanhamento dos próximos 90 dias (check-ins)
- [ ] Coletar CSAT (pesquisa de satisfação)
- [ ] Documentar aprendizados no Plano de Implantação
- [ ] **Executar handoff para Carteira Ativa** (ver abaixo)

### Handoff para Carteira Ativa

- [ ] Atualizar status no ClickUp: `Em Implantação` → `Ativo`
- [ ] Preencher perfil do cliente no ClickUp:
  - Módulos configurados e ativos
  - Usuários treinados (nome e função)
  - Pontos de atenção para acompanhamento
  - CSAT do onboarding
  - Data de ativação
- [ ] Agendar primeiro check-in de adoção (1 semana após ativação)
- [ ] Notificar Walter do handoff
- [ ] Enviar **Mensagem 12 — Encerramento do Onboarding** ao cliente

### Critério de saída

- [ ] CSAT coletado e registrado
- [ ] Handoff executado no ClickUp
- [ ] Primeiro check-in de adoção agendado

---

## CADÊNCIA DE MENSAGENS

> **Instruções de uso:** adaptar `[nome do cliente]`, `[nome da loja]`, `[data]` e `[link]` antes de enviar. Canal padrão: Chatwoot. Se o cliente preferir WhatsApp, usar o mesmo texto.

---

### Mensagem 1 — Boas-vindas
**Quando:** até 2 dias úteis após contrato assinado  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

Seja bem-vindo(a) à NXZ! Meu nome é Luiz, sou o responsável pelo seu processo de implantação e acompanhamento aqui na Nexuz.

A partir de agora, vou ser o seu ponto de contato direto para tudo relacionado à implantação e uso do sistema. O Walter, nosso gestor, também vai acompanhar o processo de perto.

Para começarmos, precisarei de alguns documentos e informações da sua empresa. Vou te enviar a lista completa no e-mail, mas o mais importante agora é já ir preparando o **cardápio completo** — produtos, categorias e preços — pois esse é o item que mais leva tempo e que precisamos para configurar o sistema.

Nos próximos dias vou te contatar para agendarmos o nosso **Kickoff** — uma reunião onde vou apresentar o passo a passo completo da implantação.

Qualquer dúvida, pode falar aqui mesmo. 😊

Abraços,  
Luiz Moreira | Relacionamento NXZ

---

### Mensagem 2 — Confirmação do Kickoff
**Quando:** 1 dia antes do kickoff  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

Passando para confirmar nossa reunião de **Kickoff** amanhã, [data], às [horário].

🔗 Link do Google Meet: [link]

Quem deve participar da reunião:
- Proprietário ou gestor responsável pela decisão
- Pessoa responsável pelo cardápio/produtos
- Pessoa responsável pelo financeiro (se possível)

A reunião tem duração estimada de 60 a 90 minutos. Vou apresentar o plano completo de implantação e alinharmos tudo que precisamos de vocês para começar.

Até amanhã! 😊

Luiz | NXZ

---

### Mensagem 3 — Resumo do Kickoff
**Quando:** até 2 horas após o kickoff  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 

Obrigado pela reunião de hoje! Segue o resumo do que alinhamos:

**📋 Próximas etapas:**
1. Vocês nos enviam: planilha de produtos preenchida + imagens + [demais itens combinados] até [data]
2. Com os dados em mãos, iniciamos a configuração do sistema
3. Assim que configurado, agendamos os treinamentos com a equipe
4. Após os treinamentos, fazemos a homologação e ativamos o sistema

**⚠️ Atenção importante:** o prazo de ativação depende diretamente da entrega dos dados. Cada dia de atraso na entrega da planilha atrasa a ativação na mesma proporção.

Aqui está a planilha de cadastro de produtos para preenchimento: [link]

Qualquer dúvida no preenchimento, é só chamar aqui.

Abraços,  
Luiz | NXZ

---

### Mensagem 4 — Cobrança de Dados
**Quando:** quando o cliente atrasar a entrega da planilha  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

Passando para verificar o andamento da planilha de produtos. O prazo que combinamos era [data] e ainda não recebi o arquivo.

Sem a planilha preenchida não consigo avançar com a configuração do sistema — o que vai impactar a data de ativação prevista.

Posso te ajudar com alguma dúvida no preenchimento? Se precisar, posso agendar uma chamada rápida de 20 minutos para te auxiliar.

Aguardo retorno! 😊

Luiz | NXZ

---

### Mensagem 5 — Início da Configuração
**Quando:** ao iniciar a fase de configuração  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

Ótima notícia: recebi os dados de vocês e já iniciei a configuração do sistema! 🚀

**O que estou fazendo agora:**
- Criando a base do sistema para a [nome da loja]
- Cadastrando os produtos e categorias
- Configurando os módulos contratados

Assim que a configuração estiver pronta, entro em contato para agendarmos os treinamentos com a equipe.

Qualquer dúvida ou ajuste no cardápio que identificarem agora, é só falar! 😊

Luiz | NXZ

---

### Mensagem 6 — Convite para Treinamentos
**Quando:** configuração concluída, antes de agendar treinamentos  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

O sistema da [nome da loja] está configurado e pronto para os treinamentos! 🎉

Vamos agendar as sessões de treinamento com a equipe de vocês. As sessões serão realizadas pelo Google Meet, todas gravadas — os links ficam disponíveis para revisão sempre que precisarem.

**Sessões necessárias:**

| Sessão | Público | Duração |
|--------|---------|---------|
| Operação do PDV e caixa | Operadores | ~60 min |
| Relatórios e dashboards | Proprietário/Gestor | ~60 min |
| Estoque e compras | Responsável pelo estoque | ~45 min |
| Faturamento | Responsável financeiro | ~60 min |

Quais datas e horários funcionam melhor para a equipe de vocês?

Luiz | NXZ

---

### Mensagem 7 — Links das Gravações
**Quando:** após cada sessão de treinamento  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

Segue o link da gravação do treinamento de hoje — [nome da sessão]:

🎥 [link da gravação]

Recomendo que todos os usuários que não puderam participar assistam antes da ativação. Pode compartilhar à vontade com a equipe!

Se surgir alguma dúvida após assistir, estou à disposição. 😊

Luiz | NXZ

---

### Mensagem 8 — Início da Homologação
**Quando:** ao iniciar a fase de homologação  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

Chegamos em uma etapa muito importante: a **homologação** do sistema! 🔍

É neste momento que vocês vão testar o sistema completo antes de ativarmos na loja — garantindo que tudo está funcionando corretamente.

Vou agendar uma reunião para acompanhar os testes com vocês. Durante a homologação, vamos:
- Testar o fluxo completo de vendas
- Homologar os equipamentos (impressora, máquina de pagamento, etc.)
- Corrigir qualquer ajuste necessário
- Validar a emissão de nota fiscal

Quando vocês têm disponibilidade para a reunião de homologação?

Luiz | NXZ

---

### Mensagem 9 — Confirmação da Ativação
**Quando:** 1 dia antes do go-live  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 🚀

Estamos quase lá! Amanhã, [data], é o dia da **ativação** do sistema na [nome da loja]!

🔗 Link do Google Meet para acompanhamento: [link]

**Para o dia da ativação:**
- Tenha todos os equipamentos ligados e conectados
- O gestor ou proprietário deve estar presente
- Caso algo não funcione como esperado, estou ao vivo com vocês para resolver na hora

Qualquer dúvida hoje ainda, pode falar!

Até amanhã! 💪

Luiz | NXZ

---

### Mensagem 10 — Check-in pós-ativação
**Quando:** 1–2 dias após o go-live  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

Como está sendo o primeiro dia(s) com o sistema? 😊

Passando para saber se está tudo correndo bem na operação. Se tiver alguma dúvida ou algum ajuste necessário, é só falar — estou de prontidão para ajudar!

Luiz | NXZ

---

### Mensagem 11 — Agendamento do CSAT
**Quando:** após 3 dias de operação estável  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 👋

Que ótima notícia ver a [nome da loja] operando! 🎉

Quero agendar uma reunião rápida de encerramento do onboarding — cerca de 45 minutos — para:
- Revisar os primeiros dias de operação
- Garantir que não ficou nenhuma dúvida em aberto
- Apresentar como será nosso acompanhamento a partir de agora

Também vou te enviar uma pesquisa rápida de satisfação sobre o processo de implantação. Seu feedback é muito importante para continuarmos melhorando!

Quando tem disponibilidade para a reunião?

Luiz | NXZ

---

### Mensagem 12 — Encerramento do Onboarding
**Quando:** após a reunião de CSAT e handoff concluído  
**Canal:** Chatwoot / WhatsApp  

---

Olá, [nome do contato]! 😊

É com muita satisfação que encerramos oficialmente o processo de implantação da [nome da loja]! 🎉

A partir de agora, vocês fazem parte da nossa carteira ativa de clientes. Continuarei sendo o seu ponto de contato para dúvidas, suporte e acompanhamento.

**Nos próximos meses, faremos check-ins regulares:**
- Semanas 1 e 2: check-in semanal (15 min)
- Semanas 3 e 4: check-in quinzenal (30 min)
- Mês 2 e 3: reunião mensal de acompanhamento (45 min)

Para qualquer dúvida ou suporte no dia a dia, entre em contato por aqui (Chatwoot) ou pelo formulário no nosso site.

Foi um prazer acompanhar vocês nessa jornada! Vamos juntos! 🚀

Abraços,  
Luiz Moreira | Relacionamento NXZ

---

## REGISTRO DE PENDÊNCIAS

> Usar durante o onboarding para registrar itens bloqueados aguardando o cliente.

| Item | Responsável | Prazo combinado | Status |
|------|-------------|-----------------|--------|
| Planilha de produtos | Cliente | | |
| Imagens dos produtos | Cliente | | |
| Certificado digital | Cliente | | |
| Dados da máquina de pagamento | Cliente | | |
| [outro] | | | |

---

**Versão:** 1.0 | **Criado em:** Abril 2026 | **Autor:** Walter Frey
