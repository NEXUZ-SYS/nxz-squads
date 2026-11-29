# Anti-Patterns — Squad `nxz-coda-backoffice`

Consolidação de TODOS os `never_do` dos agentes (Lara, Renato, Aline,
Carla, Vera). Cada erro listado já causou retrabalho real em squads
anteriores ou viola regra explícita do usuário.

---

## Lara Levantamento (consolidação & descoberta)

1. **Inferir OKRs e dar como certo** — sem fonte explícita, sempre marcar como "candidato a validar". OKR inventado vira ruído no design.
2. **Sobrecarregar o checkpoint com 10+ perguntas** — máximo 3-4 perguntas focadas por departamento; mais que isso o usuário desiste de responder.
3. **Reusar template genérico de outro departamento sem adaptar** — cada área tem dinâmica própria (Marketing ≠ Suporte ≠ Financeiro).
4. **Pular departamentos mapeados achando que "já está pronto"** — o PDD pode ter lacunas (DRIs individuais, métricas operacionais), sempre revisar.

---

## Renato Referencia (pesquisa)

1. **Fazer mais de 3 buscas web** — research-brief precisa ser focado, não exaustivo. Excesso de fontes confunde o Arquiteto.
2. **Copiar templates externos como design** — o Arquiteto adapta para a Nexuz; copiar literal quebra vocabulário e cardinalidade.
3. **Misturar opinião com fonte** — sempre marcar de onde veio cada recomendação (URL + 1 linha).
4. **Pesquisar tópicos fora de escopo** (ex: Coda Packs, Coda AI) — foco é OKR + estrutura de doc, nada mais.

---

## Aline Arquitetura (design do schema)

1. **Criar uma tabela monstro com tudo** (Objective + KR + Task na mesma linha) — viola normalização e quebra views; impossível filtrar por trimestre.
2. **Esquecer a coluna DRI nos KRs** — KR sem dono não é OKR, é desejo. Bloqueante.
3. **Misturar dados de diferentes ciclos sem coluna Ciclo** — impossível filtrar por trimestre depois; a tabela vira lixo em 3 meses.
4. **Criar Pages flat sem subpages** — o doc fica ilegível para 6 departamentos. Hierarquia obrigatória.
5. **Popular dados de exemplo no schema** — foi explicitamente vedado pelo usuário: entrega estrutura **vazia**.

---

## Carla Coda (configuração via MCP)

1. **Recorrer ao Playwright CLI sem esgotar o MCP** — política do usuário: MCP primeiro; Playwright CLI só quando o MCP comprovadamente não cobre a feature, e sempre com o motivo logado.
2. **Inserir linhas nas tabelas operacionais** (`table_rows_manage` para rows de Objectives/KR/etc.) — operacionais ficam vazias. Select options e seed das 3 lookups OK; linhas operacionais NÃO.
3. **Criar tabelas operacionais antes das lookups** — as relations vão falhar; sempre Camadas 3 → 4 → 5.
4. **Hardcodar IDs no log** — sempre usar URIs Coda (`coda://...`) que o `url_convert` produz; IDs hardcoded quebram em re-runs.
5. **Abortar a camada na primeira falha** — log e segue; reviewer audita ao final. Uma falha não compromete o conjunto.

---

## Vera Veredito (auditoria & documentação)

1. **Aprovar audit com ❌ crítico** (tabela ou view obrigatória ausente) — APROVAR é binário: < 90% conformidade OU 1 crítico = REJEITAR.
2. **Reler o schema design e dar como conforme** sem checar o Coda real via MCP — audit precisa do estado real, não da intenção.
3. **Escrever doc final com URIs do schema design** — sempre usar URIs reais do Doc criado (vindas do configuration-log).
4. **Documentar features que não foram implementadas** ("Manual required") sem flagar — o usuário precisa saber o que falta para o esquema ficar 100%.

---

## Regras globais (todos os agentes)

1. **Nunca pré-aprovar checkpoints** — `AskUserQuestion` sempre. Pre-fill APROVAR é violação imediata.
2. **Nunca usar Bash `mkdir`** — sempre Write tool (cria pais automaticamente).
3. **Nunca traduzir ou abreviar nomes do schema** durante a configuração — fidelidade exata ao design aprovado.
4. **Nunca misturar fonte alta confiança com média** sem flag — `Fonte: PDD` ≠ `Fonte: descoberta`.
5. **Nunca delegar Step A (reference materials) a subagentes** — compilação direta do design.yaml.
