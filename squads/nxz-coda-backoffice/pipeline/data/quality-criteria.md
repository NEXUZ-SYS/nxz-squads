# Quality Criteria — Consolidado por agente

Critérios de qualidade unificados da squad `nxz-coda-backoffice`. Cada
agente deve aprovar 100% dos itens abaixo antes de declarar o step pronto.

---

## Lara Levantamento — Consolidação & Descoberta

- [ ] Todos os 6 departamentos têm uma seção no inventário (Vendas, Relacionamento, Marketing, Financeiro, Desenvolvimento, Suporte).
- [ ] Cada entrada tem campo **Fonte** (PDD / doc / descoberta).
- [ ] Cada departamento ausente foi coberto com **no máximo 4 perguntas** no checkpoint.
- [ ] Gaps remanescentes estão explícitos em uma subseção dedicada por departamento.
- [ ] Inventário escrito em Markdown válido, pronto para o Arquiteto consumir.
- [ ] Classificação de confiança presente (alta para PDD/doc, média para descoberta).

---

## Renato Referencia — Pesquisa

- [ ] Research-brief tem no máximo 2 páginas.
- [ ] Cada recomendação tem fonte citada (URL + 1 linha do que traz).
- [ ] Hierarquia OKR está clara (4 níveis, com regras de cardinalidade).
- [ ] Padrão de Pages e Tables do Coda está explícito.
- [ ] Anti-patterns listados (mínimo 3).
- [ ] Vocabulário canônico + termos a evitar incluídos.
- [ ] No máximo 3 buscas web realizadas.

---

## Aline Arquitetura — Design do schema

- [ ] Toda tabela tem ao menos uma relation (exceto lookups base: Departamentos, Pessoas, Ciclos).
- [ ] Toda tabela operacional (OKR/KR/Initiative) tem coluna **Ciclo**.
- [ ] KRs têm **DRI obrigatório** (single-select Relation → Pessoas).
- [ ] Cada departamento tem **Subpage** com views filtradas.
- [ ] Diagrama Mermaid do **ER** incluído.
- [ ] Diagrama Mermaid da **Pages tree** incluído.
- [ ] Select options têm cores semânticas definidas (verde/amarelo/vermelho para status).
- [ ] Schema descreve estrutura **VAZIA** — nenhuma linha de dado de exemplo.
- [ ] Trade-offs apresentados ao usuário (Tarefas dentro/fora do Coda, Initiatives precisam de timeline, etc.).

---

## Carla Coda — Configuração via MCP

- [ ] **Pré-flight executado** (`mcp__claude_ai_Coda__whoami`) antes de qualquer create.
- [ ] **Camadas criadas em ordem** (Doc → Pages → Lookups → Operacionais → Relations → Views).
- [ ] Cada recurso criado tem **URI logado** (formato `coda://docs/.../...`).
- [ ] **Tabelas operacionais vazias**; seed feito apenas nas 3 lookups (Departamentos, Pessoas, Ciclos).
- [ ] **Idempotência respeitada** (sem duplicatas em reexecução).
- [ ] Falhas logadas com erro + fallback (Playwright CLI ou guia manual, conforme aplicável).
- [ ] **MCP Coda foi a via primária**; uso de Playwright CLI (se houver) está justificado no log.
- [ ] Nomes exatos do schema (sem tradução, sem abreviação).
- [ ] Log inclui link web (via `url_convert encode`) para cada recurso.

---

## Vera Veredito — Auditoria & Documentação

### Auditoria
- [ ] Cada tabela, coluna e view do schema foi **verificada via MCP Coda real** (não só lendo o log).
- [ ] Cada item tem classificação **✅ conforme / ⚠️ divergente / ❌ ausente**.
- [ ] Cada ⚠️/❌ tem **ação corretiva concreta** (qual MCP tool chamar para corrigir).
- [ ] Taxa de conformidade global calculada e explícita.
- [ ] Decisão **APROVAR/REJEITAR** explícita ao final do audit.

### Documentação final
- [ ] Gerada APENAS após audit aprovado.
- [ ] **URIs reais do Coda** usadas na documentação (não as do design).
- [ ] Doc final em pt-BR, tom acessível (alinhado com "Simples assim").
- [ ] 3 documentos entregues: `user-guide.md`, `schema-reference.md`, `maintenance-runbook.md`.

---

## Critérios globais (todos os agentes)

- [ ] Output em **Português (Brasil)**.
- [ ] Sem uso de emojis fora dos status (✅/⚠️/❌).
- [ ] Coda via MCP primeiro; Playwright CLI só como fallback justificado.
- [ ] Checkpoints respeitam regra de **máximo 4 perguntas** focadas.
- [ ] Nenhum checkpoint foi pré-aprovado — todos aguardaram confirmação explícita.
