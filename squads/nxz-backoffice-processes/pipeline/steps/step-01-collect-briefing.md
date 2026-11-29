---
type: checkpoint
outputFile: squads/nxz-backoffice-processes/pipeline/data/briefing-context.md
---

# Step 01: Coleta do Briefing Inicial

## Context

Este é o ponto de partida do pipeline de desenho de processos de backoffice. **O squad é tool-agnostic e department-agnostic** — qualquer departamento (Financeiro, Contábil, Compras, Ops, CS, Vendas, Produto, Jurídico, RH, TI, Marketing, etc.) pode ser atendido. Nada é assumido sobre a área antes do briefing.

Ainda não sabemos nada sobre a demanda. O usuário (sponsor do processo, BPO ou líder interno) precisa:
1. Indicar **qual departamento** será desenhado.
2. Anexar/listar **briefings existentes** (SOPs, fluxogramas, planilhas de KPI, atas, políticas) — input crítico para qualidade do PDD.
3. Descrever a demanda em linguagem natural.

Menções a ferramentas servem apenas para contextualizar a realidade operacional atual, não para guiar o desenho.

O registro gerado aqui (`briefing-context.md`) alimenta a Ana Análise no Step 02.

## Perguntas ao Usuário

Apresente as perguntas abaixo de forma numerada, aguardando a resposta completa antes de prosseguir. Para campos com opções fixas, use **AskUserQuestion** (mínimo 2 / máximo 4 opções por pergunta — agrupar em múltiplas chamadas se necessário).

### 1. Departamento / Área que será desenhado (obrigatório)

> "Qual é o departamento ou área dona do processo que vamos desenhar nesta rodada?"

Use **AskUserQuestion** apresentando opções comuns (escolha as 4 mais prováveis para o contexto da empresa; "Outra" é injetada automaticamente):

- Financeiro
- Contábil
- Compras / Suprimentos
- Operações
- Customer Success / Relacionamento
- Vendas / Comercial
- Produto
- Jurídico
- RH / Pessoas
- TI / Sistemas
- Marketing
- Logística / Expedição

Se o usuário escolher "Outra", capture o nome do departamento em texto livre.

**Bloqueio:** sem essa resposta, o pipeline NÃO avança. Departamento define vocabulário, RACI base e referencial de KPIs nas etapas seguintes.

### 2. Briefings e Documentos Existentes (obrigatório responder, mesmo que seja "não há")

> "Quais documentos de referência já existem que podem alimentar o desenho? Quanto mais material relevante, melhor o PDD."

Apresente este **checklist** ao usuário (use AskUserQuestion com `multiSelect: true`, ou peça lista direta se a UI não suportar):

- 📄 **SOP / Procedimento operacional** já documentado
- 🔀 **Fluxograma / BPMN** existente (mesmo que desatualizado)
- 📊 **Planilha de KPIs / metas / SLAs** vigentes
- 📋 **Ata de reunião / discovery anterior** sobre o tema
- 📜 **Política interna / regra regulatória** que governa o processo
- 📑 **Briefing/PRD/RFC** previamente escrito
- 📈 **Relatório de auditoria / incidente** relacionado
- 🗂️ **Outro tipo de material** (especificar)
- ❌ **Nenhum documento existe** — vamos partir do zero

Para cada item marcado, **solicite ao usuário**:
- Caminho do arquivo no repositório (preferencial), ou
- Link interno (Drive, Notion, Confluence), ou
- Conteúdo colado diretamente no chat.

**Importante:** se o usuário marcar "Nenhum documento existe", registre essa decisão explicitamente e siga adiante. Se houver documentos mas o usuário não anexá-los agora, registre como pendência crítica em `Gaps` — o Step 02 (Ana Análise) levantará gap H-01 automaticamente.

### 3. Demanda (texto livre — obrigatório)

> "Descreva em linguagem natural o processo / problema / demanda. Fale do ponto de vista do que dói hoje, não da solução imaginada."

Inclua:
- Sintomas observados.
- Gatilhos recentes (o que mudou: volume, regulação, cliente, risco?).
- Quantificação do impacto (atrasos, retrabalho, multas, reclamações). Se desconhecido, declare "desconhecido".

### 4. Áreas Impactadas Adicionais (texto livre, múltiplas)

> "Quais áreas downstream/upstream são afetadas? Liste todas, separadas por vírgula, indicando brevemente o papel de cada uma."

Exemplo de resposta: `"Compras — gera o pedido", "Contábil — recebe a NF para lançamento"`.

### 5. Contextos Operacionais Adicionais (texto livre, opcional)

> "Existe algo mais que devemos saber? Ferramentas atuais (apenas para contexto — o desenho será tool-agnostic), SLAs vigentes não-escritos, regras tribais, histórico de tentativas anteriores."

### 6. Audiência do PDD (obrigatório)

> "Quem vai ler e aprovar o entregável final?"

AskUserQuestion com opções:
- Lideranças internas
- Time BPO
- Consultoria para cliente externo
- Misto (interno + externo)

## Validação antes de salvar

Antes de gravar `briefing-context.md`, confirme com o usuário:
- ✅ Departamento foi escolhido.
- ✅ Lista de documentos foi respondida (mesmo que vazia).
- ✅ Demanda foi descrita em texto livre.
- ✅ Audiência foi escolhida.

Se algum item obrigatório estiver vazio, **não avance o pipeline** — repergunte.

## Formato de Registro

O checkpoint grava em `squads/nxz-backoffice-processes/pipeline/data/briefing-context.md` o template abaixo, com as respostas preenchidas literalmente.

```markdown
# Briefing Context — {data-ISO-YYYY-MM-DD}

## 1. Departamento / Área Owner
{opção selecionada — ex.: "Financeiro" / "Compras" / "Outra: <nome livre>"}

## 2. Briefings e Documentos Existentes
- [{tipo}] {nome do documento} — {caminho/link} — {breve resumo do conteúdo, se conhecido}
- ...
- (ou "Nenhum documento existe — desenho partirá do zero")

## 3. Demanda
{resposta livre — preservar parágrafos originais}

## 4. Áreas Impactadas Adicionais
- {área 1} — {papel no fluxo}
- {área 2} — {papel no fluxo}

## 5. Contextos Operacionais Adicionais
{ferramentas atuais (contexto), SLAs vigentes, regras herdadas, histórico de tentativas}

## 6. Audiência do PDD
{opção selecionada}

---
Registrado em: {timestamp-ISO-8601}
Responsável pelo briefing: {nome/ID do usuário se disponível}
Pipeline run: {run-id}
```
