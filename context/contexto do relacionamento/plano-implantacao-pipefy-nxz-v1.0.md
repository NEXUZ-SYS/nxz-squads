# Plano de Implantação Pipefy — Área de Relacionamento NXZ

**Versão:** 1.1 — Rascunho  
**Data:** Abril 2026  
**Responsável:** Walter Frey  
**Executor:** Luiz Moreira  
**Prazo alvo:** Maio 2026  

---

## Visão Geral

O Pipefy será o sistema operacional da área de Relacionamento — centralizando tickets de suporte, implantações, carteira de clientes e rituais da equipe em um único lugar, integrado ao pipe de Vendas já existente.

### Estrutura do Pipefy (terminologia correta)

| Termo | O que representa |
|-------|-----------------|
| **Company** | A organização NXZ — contém tudo |
| **Pipe** | Um processo completo (ex: Suporte, Implantação) |
| **Phase** | Uma etapa dentro do pipe (coluna no kanban) |
| **Card** | Um item de trabalho dentro do pipe (ticket, cliente, implantação) |
| **Database** | Banco de dados da empresa (ex: cadastro de clientes) |
| **Start Form** | Formulário de entrada que cria um card no pipe |
| **Public Form** | Versão pública do Start Form — não exige login no Pipefy |

### Princípios de configuração

- **Simples primeiro:** configurar o mínimo para o Luiz operar. Complexidade entra depois.
- **Conectado com Vendas:** o pipe de Vendas existente se conecta ao pipe de Implantação automaticamente.
- **Database central de clientes:** um único registro por cliente, consultado em todos os pipes.

---

## Estrutura Proposta

```
Company: NXZ
│
├── Databases
│   └── 📋 Clientes NXZ          ← dados cadastrais (fonte de verdade)
│
├── Pipes (existentes — não alterar)
│   └── 🔵 Vendas                ← já configurado
│
└── Pipes (novos — Relacionamento)
    ├── 🟣 Implantação            ← onboarding de novos clientes
    ├── 🔴 Suporte                ← tickets de atendimento
    └── 🟢 Carteira               ← registro mestre da jornada do cliente
            ↑ conecta a: Vendas, Implantação, Suporte
            ↑ futuro: Retenção (pipe separado, backlog)
```

---

## Database: Clientes NXZ

Registro central de todos os clientes da NXZ. Consultado por todos os pipes de Relacionamento e por Vendas.

### Campos do Database

| Campo | Tipo | Obrigatório |
|-------|------|-------------|
| Nome da empresa | Texto curto | ✅ |
| CNPJ | Texto curto | ✅ |
| Segmento | Seleção única | ✅ |
| Cidade / UF | Texto curto | ✅ |
| Nome do contato principal | Texto curto | ✅ |
| Telefone / WhatsApp | Telefone | ✅ |
| E-mail do contato | E-mail | ✅ |
| Produtos contratados | Seleção múltipla | ✅ |
| Data de ativação | Data | ✅ |
| Status na jornada | Seleção única | ✅ |
| Health score | Seleção única | — |
| CSAT onboarding | Número | — |
| Responsável NXZ | Membro | — |
| Observações | Texto longo | — |

**Opções — Segmento:** Restaurante / Cafeteria / Food Truck / Franquia / Bar / Padaria / Outro  
**Opções — Produtos contratados:** ERP / NXZ Go / KDS / Delivery / Pay Go  
**Opções — Status na jornada:** Em Implantação / Adoção / Ativo / Renovação / Crescimento / Em Risco / Churned  
**Opções — Health score:** 🟢 Saudável / 🟡 Atenção / 🔴 Risco  

> **Como usar:** ao criar um card em qualquer pipe (Implantação, Suporte, Carteira), o Luiz conecta o card ao registro do cliente no Database. Isso evita repetição de dados e mantém histórico centralizado.

---

## Pipe 1: Implantação

Gerencia o onboarding de novos clientes — do kickoff até o handoff para a Carteira.

### Conexão com Vendas

Quando um card no pipe de **Vendas** chega à fase **"Contrato Assinado"**, uma automação cria automaticamente um card no pipe de **Implantação** com os dados do cliente preenchidos.

> Configurar: Vendas → fase "Contrato Assinado" → automação → criar card em Implantação

### Start Form — Implantação

Campos do formulário de entrada (preenchido automaticamente via automação de Vendas ou manualmente):

| Campo | Tipo |
|-------|------|
| Cliente (conexão com Database) | Conexão |
| Produtos contratados | Seleção múltipla |
| Data de contrato | Data |
| Data de ativação prevista | Data |
| Responsável | Membro |
| Observações iniciais | Texto longo |

### Phases — Pipe de Implantação

| # | Phase | Cor | Significado |
|---|-------|-----|-------------|
| 1 | Pré-Kickoff | Roxo | Aguardando dados do cliente |
| 2 | Kickoff | Rosa | Reunião de kickoff agendada/realizada |
| 3 | Configuração | Azul | ERP sendo configurado |
| 4 | Treinamento | Amarelo | Treinamentos em andamento |
| 5 | Homologação | Laranja | Cliente testando o sistema |
| 6 | Ativação | Verde claro | Go-live realizado |
| 7 | Acompanhamento | Verde | Monitoramento pós-ativação |
| — | Concluído ✅ | Cinza | Handoff executado (fase final) |
| — | Bloqueado ⚠️ | Vermelho | Aguardando ação crítica do cliente |

### Fields por Phase

**Phase 1 — Pré-Kickoff**
- [ ] Mensagem de boas-vindas enviada? (Checkbox)
- [ ] Kickoff agendado? (Checkbox)
- [ ] Data do kickoff (Data)
- [ ] Prazo de entrega da planilha combinado (Data)

**Phase 2 — Kickoff**
- [ ] Kickoff realizado? (Checkbox)
- [ ] Link da gravação (URL)
- [ ] Resumo do kickoff enviado? (Checkbox)
- [ ] Responsabilidades do cliente documentadas? (Checkbox)

**Phase 3 — Configuração**
- [ ] Planilha de produtos recebida? (Checkbox)
- [ ] Certificado digital recebido? (Checkbox)
- [ ] Base criada no ERP? (Checkbox)
- [ ] PDV configurado? (Checkbox)
- [ ] Estoque configurado? (Checkbox)
- [ ] Faturamento configurado? (Checkbox)
- [ ] Integrações configuradas? (Checkbox)
- Data de início da configuração (Data)
- Data de conclusão prevista (Data)

**Phase 4 — Treinamento**
- [ ] Treinamento PDV realizado? (Checkbox)
- [ ] Treinamento relatórios realizado? (Checkbox)
- [ ] Treinamento estoque realizado? (Checkbox)
- [ ] Treinamento faturamento realizado? (Checkbox)
- [ ] 100% dos usuários treinados? (Checkbox)
- [ ] Links das gravações enviados? (Checkbox)

**Phase 5 — Homologação**
- [ ] Equipamentos homologados? (Checkbox)
- [ ] Fluxo de venda testado? (Checkbox)
- [ ] Emissão de NF validada? (Checkbox)
- [ ] Cliente aprovou para ativação? (Checkbox)

**Phase 6 — Ativação**
- [ ] Go-live realizado? (Checkbox)
- Data de ativação real (Data)
- [ ] Link da gravação do go-live (URL)
- [ ] 3 dias de operação estável? (Checkbox)

**Phase 7 — Acompanhamento**
- [ ] Reunião de encerramento realizada? (Checkbox)
- CSAT do onboarding (Número 0–10)
- [ ] Handoff para Carteira executado? (Checkbox)
- [ ] Database de Clientes atualizado? (Checkbox)

### Automações — Pipe de Implantação

| Gatilho | Ação |
|---------|------|
| Card criado em Implantação | Atribuir ao Luiz + notificar Luiz e Walter |
| Card movido para "Configuração" | Notificar Luiz: "Aguardando planilha de produtos" |
| Card sem movimentação há 5 dias | Notificar Luiz e Walter |
| Card movido para "Concluído" | Criar card no pipe de Carteira com dados do cliente |
| Card movido para "Bloqueado" | Notificar Walter imediatamente |

### Convenção de nomenclatura dos cards
```
[Nome do cliente] — [Cidade/UF]
Exemplo: The Cookiery — SC Matriz
```

---

## Pipe 2: Suporte

Gerencia todos os tickets de atendimento — desde a abertura até a resolução.

### Canais de entrada (Start Form)

| Canal | Como cria o card |
|-------|-----------------|
| Chatwoot | Luiz abre manualmente no Pipefy após triagem |
| Formulário do site | Public Form conectado diretamente ao pipe |

> **Configurar:** criar Public Form do pipe de Suporte e substituir o formulário atual do site pelo link do Pipefy.

### Start Form — Suporte

| Campo | Tipo | Preenchido por |
|-------|------|----------------|
| Cliente (conexão com Database) | Conexão | Luiz |
| Descrição do problema | Texto longo | Cliente ou Luiz |
| Canal de entrada | Seleção única | Luiz |
| Prioridade | Seleção única | Luiz |
| Categoria | Seleção única | Luiz |

### Phases — Pipe de Suporte

| # | Phase | Cor | Significado |
|---|-------|-----|-------------|
| 1 | Novo | Cinza | Ticket recebido, não classificado |
| 2 | Em Atendimento | Azul | Luiz está trabalhando |
| 3 | Aguardando Cliente | Amarelo | Esperando resposta do cliente |
| 4 | Escalado | Laranja | Encaminhado para Desenvolvimento |
| 5 | Resolvido ✅ | Verde | Solução aplicada (fase final) |
| — | Fechado | Cinza escuro | Encerrado e arquivado |

### Fields por Phase

**Phase 1 — Novo**
- Prioridade: 🔴 Crítico / 🟠 Alto / 🟡 Médio / 🟢 Baixo (Seleção única)
- Categoria: Dúvida de uso / Bug / Configuração / Financeiro / Outro (Seleção única)
- Canal de entrada: Chatwoot / Formulário do site (Seleção única)
- Data limite SLA (Data — calculada por prioridade)

**Phase 2 — Em Atendimento**
- [ ] Primeira resposta enviada ao cliente? (Checkbox)
- Descrição da solução em andamento (Texto longo)

**Phase 4 — Escalado**
- [ ] Card de escalada criado para Matheus? (Checkbox)
- [ ] Cliente notificado sobre escalada? (Checkbox)
- Link do card de escalada (URL)
- Previsão de retorno para o cliente (Data)

**Phase 5 — Resolvido**
- Descrição da solução aplicada (Texto longo)
- [ ] Cliente confirmou resolução? (Checkbox)
- [ ] Solução documentada na base de conhecimento? (Checkbox)

### SLA por prioridade (referência para campo "Data limite SLA")

| Prioridade | 1ª Resposta | Resolução |
|------------|-------------|-----------|
| 🔴 Crítico | 1 hora | 4 horas |
| 🟠 Alto | 4 horas | 1 dia útil |
| 🟡 Médio | 1 dia útil | 3 dias úteis |
| 🟢 Baixo | 2 dias úteis | 5 dias úteis |

### Automações — Pipe de Suporte

| Gatilho | Ação |
|---------|------|
| Card criado | Atribuir ao Luiz + notificar Luiz |
| Card com prioridade Crítico criado | Notificar Luiz e Walter imediatamente |
| Card sem movimentação (Crítico: 3h / Alto: 20h) | Notificar Luiz — SLA em risco |
| Card movido para "Escalado" | Notificar Matheus + criar card de escalada |
| Card movido para "Resolvido" | Enviar e-mail de confirmação ao cliente |

### Convenção de nomenclatura dos cards
```
[PRIORIDADE] — [Nome do cliente] — [Descrição breve]
Exemplo: [CRÍTICO] — No. Coffee Santos — PDV fora do ar
```

---

## Pipe 3: Carteira

A Carteira é o **registro mestre da jornada do cliente** — não um processo transacional, mas um dossiê permanente que agrega o histórico completo de cada cliente na NXZ. Um card na Carteira existe desde o onboarding e permanece durante toda a vida do cliente.

Cada card na Carteira **espelha o cliente** e conecta os cards dos outros pipes relacionados a ele:

```
Card na Carteira: No. Coffee — SP Santos
  ├── 🔵 conecta → card em Vendas (negociação original)
  ├── 🟣 conecta → card em Implantação (onboarding)
  ├── 🔴 conecta → cards em Suporte (tickets abertos e histórico)
  └── 🔮 futuro → card em Retenção (se entrar em risco)
```

> **Princípio:** o Luiz abre o card da Carteira para ter a visão 360° do cliente. De lá, acessa qualquer processo relacionado sem precisar navegar por outros pipes.

### Como os cards são criados

- **Novos clientes (a partir de agora):** automação do pipe de Vendas cria o card na Carteira quando o contrato é assinado — já no estágio "Onboarding"
- **Clientes existentes (migração inicial):** importação via CSV dos 160 clientes, classificados pelo estágio atual da jornada

### Phases — Pipe de Carteira (jornada completa do cliente)

| # | Phase | Cor | Etapa da jornada | Critério de entrada |
|---|-------|-----|-----------------|---------------------|
| 1 | Onboarding | Roxo | Etapa 1 — implantação | Contrato assinado |
| 2 | Adoção | Azul | Etapa 2 — primeiros 90 dias | Ativação concluída |
| 3 | Ativo | Verde | Etapa 3 — engajamento | ≥ 5 módulos em uso por 30 dias |
| 4 | Renovação | Amarelo | Etapa 4 — pré-renovação | 90 dias antes do vencimento |
| 5 | Crescimento | Verde escuro | Etapa 5 — expansão | NPS ≥ 8 + uso pleno |
| — | Em Risco 🔴 | Vermelho | Etapa 7 — retenção | Qualquer sinal de risco |
| — | Churned | Cinza | Cliente cancelado | Cancelamento confirmado |

> **Nota:** a phase "Em Risco" pode receber cards de qualquer estágio da jornada. No futuro, quando o pipe de Retenção for criado, cards "Em Risco" gerarão automaticamente um card naquele pipe.

### Fields do Card de Carteira

**Campos de identidade (herdados do Database via conexão):**

| Campo | Tipo | Origem |
|-------|------|--------|
| Cliente | Conexão com Database | Database: Clientes NXZ |
| Segmento | Seleção única | Database |
| Produtos contratados | Seleção múltipla | Database |
| Cidade / UF | Texto curto | Database |

**Campos de conexão com outros pipes:**

| Campo | Tipo | Conecta a |
|-------|------|-----------|
| Negociação | Conexão com Pipe | Pipe: Vendas |
| Implantação | Conexão com Pipe | Pipe: Implantação |
| Tickets de suporte | Conexão com Pipe | Pipe: Suporte |

**Campos de CS (gerenciados pelo Luiz):**

| Campo | Tipo | Opções |
|-------|------|--------|
| Health score | Seleção única | 🟢 Saudável / 🟡 Atenção / 🔴 Risco |
| CSAT onboarding | Número (0–10) | — |
| Data de ativação | Data | — |
| Último check-in | Data | — |
| Próximo check-in | Data | — |
| Módulos em uso | Número | — |
| Motivo do risco | Texto longo | Preencher se Em Risco |
| Observações | Texto longo | Histórico livre |
| Responsável | Membro | Luiz Moreira |

### Automações — Pipe de Carteira

| Gatilho | Ação |
|---------|------|
| Card criado (via Vendas) | Atribuir ao Luiz + notificar Luiz e Walter |
| Card movido para "Adoção" (via Implantação concluída) | Atualizar health score para 🟢 Saudável + agendar check-in em 7 dias |
| Campo "Próximo check-in" = hoje | Notificar Luiz |
| Card sem movimentação há 30 dias | Notificar Luiz — cliente sem acompanhamento |
| Card em "Onboarding" há mais de 35 dias | Notificar Walter — implantação atrasada |
| Card em "Adoção" há mais de 90 dias | Notificar Luiz — revisar progressão para Ativo |
| Health score alterado para 🔴 Risco | Notificar Walter imediatamente |
| Card movido para "Em Risco" | Notificar Walter + criar lembrete de contato em 24h |
| Card movido para "Churned" | Notificar Walter + registrar data de churn |

### Convenção de nomenclatura dos cards
```
[Nome do cliente] — [Cidade/UF]
Exemplo: No. Coffee — SP Santos
```

---

## Conexões entre Pipes

```
Vendas
  └── Fase "Contrato Assinado"
        ↓ (automação: cria card em Implantação E em Carteira)
        ├── Implantação (phase: Pré-Kickoff)
        │       └── Fase "Concluído"
        │             ↓ (automação: move card na Carteira para "Adoção")
        └── Carteira (phase: Onboarding) ← registro mestre permanente
                ├── conecta → card em Vendas
                ├── conecta → card em Implantação
                ├── conecta → cards em Suporte (todos os tickets do cliente)
                └── futuro → card em Retenção (quando Em Risco)
```

> **Como funciona na prática:** quando Vendas fecha um contrato, duas coisas acontecem simultaneamente — um card de processo entra em Implantação, e um card mestre é criado na Carteira no estágio "Onboarding". O card da Carteira não morre quando o onboarding termina — ele acompanha o cliente para sempre, avançando de fase conforme a jornada evolui.

---

## Plano de Implantação em Fases

### Fase 1 — Database e estrutura base (Semana 1)

**Objetivo:** base de clientes criada e pipes estruturados.

- [ ] Criar Database `Clientes NXZ` com todos os campos
- [ ] Importar os 160 clientes via CSV para o Database
- [ ] Criar pipe `Implantação` com phases, fields e automações básicas
- [ ] Criar pipe `Suporte` com phases, fields e automações básicas
- [ ] Configurar Public Form do Suporte para substituir formulário do site
- [ ] Adicionar Walter e Luiz como membros dos pipes
- [ ] Treinamento do Luiz: navegação básica no Pipefy, criar e mover cards

### Fase 2 — Carteira e conexões (Semana 2–3)

**Objetivo:** Carteira como registro mestre, 160 clientes migrados e classificados.

- [ ] Criar pipe `Carteira` com phases e fields
- [ ] Configurar campos de conexão: Carteira ↔ Vendas, Carteira ↔ Implantação, Carteira ↔ Suporte
- [ ] Configurar automação: Vendas "Contrato Assinado" → criar card em Implantação + Carteira simultaneamente
- [ ] Configurar automação: Implantação "Concluído" → mover card na Carteira para "Adoção"
- [ ] Importar 160 clientes via CSV e criar cards na Carteira
- [ ] Luiz classifica cada cliente pelo critério da Jornada do Cliente Interna
- [ ] Identificar e mover clientes `Em Risco` para phase correta
- [ ] Vincular manualmente cards de Carteira aos cards existentes em Vendas e Implantação
- [ ] Primeira Review de Carteira com Walter

### Fase 3 — Tickets e rotina (Semana 3–4)

**Objetivo:** todos os tickets novos entrando pelo Pipefy.

- [ ] Luiz começa a abrir todos os tickets no pipe de Suporte
- [ ] Configurar automações de SLA (alertas de prazo)
- [ ] Migrar tickets abertos do Odoo Helpdesk para Pipefy
- [ ] Desativar Odoo Helpdesk para novos tickets
- [ ] Treinamento do Luiz: fluxo completo de ticket no Pipefy

### Fase 4 — Implantações ativas e rituais (Semana 4)

**Objetivo:** todas as implantações em andamento dentro do Pipefy.

- [ ] Criar card no pipe de Implantação para cada cliente em onboarding ativo
- [ ] Preencher fields de cada implantação com o progresso atual
- [ ] Configurar automações de alerta de implantação parada
- [ ] Treinamento do Luiz: gestão de implantações no Pipefy

### Fase 5 — Consolidação e automações avançadas (Mês 2)

**Objetivo:** Pipefy como única fonte de verdade do Relacionamento.

- [ ] Revisar fields — algum está sem uso ou faltando?
- [ ] Configurar automações avançadas (ver tabelas por pipe)
- [ ] Criar relatórios por pipe (volume de tickets, tempo de resolução, saúde da carteira)
- [ ] Conectar Chatwoot ao Pipefy via webhook ou Zapier/n8n (se viável)
- [ ] Primeira retrospectiva: o que está funcionando?

---

## Treinamento do Luiz no Pipefy

| Módulo | Conteúdo | Duração | Prazo |
|--------|----------|---------|-------|
| Navegação e conceitos | Company, Pipes, Phases, Cards, Database | 30 min | Semana 1 |
| Gestão de tickets | Abrir, mover, resolver cards no pipe de Suporte | 45 min | Semana 1 |
| Database de clientes | Consultar, conectar e atualizar registros | 30 min | Semana 2 |
| Implantações | Criar e avançar cards no pipe de Implantação | 45 min | Semana 2 |
| Carteira | Views, health score, check-ins | 45 min | Semana 3 |
| Automações | Entender o que é automático e quando acionar manualmente | 20 min | Mês 2 |

---

## Checklist de Go-Live

Antes de considerar o Pipefy em produção para Relacionamento:

- [ ] Database `Clientes NXZ` criado e 160 clientes importados
- [ ] Pipes `Implantação`, `Suporte` e `Carteira` criados com phases e fields
- [ ] Public Form do Suporte publicado e testado
- [ ] Conexão Vendas → Implantação + Carteira configurada e testada
- [ ] Conexão Implantação "Concluído" → move Carteira para "Adoção" testada
- [ ] Campos de conexão Carteira ↔ Suporte configurados
- [ ] Luiz treinado nos módulos da Fase 1
- [ ] Pelo menos 3 tickets de teste criados e resolvidos pelo Luiz
- [ ] Pelo menos 1 card de implantação criado com todos os fields preenchidos
- [ ] Pelo menos 1 card de Carteira vinculado a Vendas + Implantação + Suporte
- [ ] Walter e Luiz alinhados: a partir de [data], tudo vai para o Pipefy

---

**Versão:** 1.1 | **Atualizado em:** Abril 2026 | **Autor:** Walter Frey  
**Changelog:** v1.1 — Carteira reestruturada como registro mestre da jornada com conexões a Vendas, Implantação e Suporte. Phase "Onboarding" adicionada. Pipe de Retenção marcado como backlog futuro.
