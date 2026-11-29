# Research Brief — OKR & Coda Backoffice

Compilado por Renato Referencia 🔍 (Step 05 — Pesquisa). Referência canônica
para a Arquiteta desenhar o schema Coda. Combustível, não tese — adaptar à
realidade Nexuz, nunca copiar literal.

---

## 1. OKR — Framework canônico

Hierarquia em 4 níveis (Doerr / Intel / What Matters):

```
Objective       — qualitativo, aspiracional, sem número
└── Key Result  — quantitativo e medível (3-5 por Objective, 1 DRI obrigatório)
    └── Initiative — alavanca/projeto que move o KR (N por KR)
        └── Task   — atividade operacional (opcional em backoffice)
```

### Cardinalidade
- 1 Objective → **3-5 KRs** (sweet spot; >5 = falta de foco). Times enxutos com
  1-3 Objectives entregam ~38% mais KRs. `[Fonte: coda.io/blog/okrs/okr-cheat-sheet]`
- 1 KR → **1 DRI** único e obrigatório (Directly Responsible Individual).
- 1 KR → **N Initiatives**; 1 Initiative → **N Tasks**.
- Cascata: Empresa → Departamento. **Pular OKR individual** — Rick Klau (Google,
  2017) recomenda omiti-lo em empresas menores; vira lista de tarefas. `[Fonte: en.wikipedia.org/wiki/Objectives_and_key_results]`

### Ciclos
- **OKR:** trimestral (90 dias — janela para corrigir rota). `[Fonte: whatmatters.com]`
- **Check-in de KR:** semanal (atualiza campo `Atual`) + review mensal (analisa por que está on/off track). `[Fonte: ibm.com/think/insights/okr-measurement-scoring]`

### Status canônico de KR
| Status | Cor | Critério (progresso = Atual/Meta) |
|---|---|---|
| On Track | Verde | ≥ 70% e dentro do prazo |
| At Risk | Amarelo | 40-70%, ou risco de prazo |
| Off Track | Vermelho | < 40%, ou bloqueio identificado |

`[Fonte: apptio.com/topics/objective-key-results-okrs/scoring-measurement]`

---

## 2. Coda — Padrão para Docs de OKR/Backoffice

Padrão (pattern) oficial Coda: tabelas-base não filtradas isoladas em uma área
"Database"; o resto do doc são Views filtradas conectadas. `[Fonte: coda.io/resources/guides/building-an-okr-doc-in-coda]`

### Estrutura de Pages (ancorada na realidade Nexuz — 5 departamentos)
```
Backoffice Nexuz            — page raiz: intro + navegação
├── Database                — subpages, tabelas-base sem filtro
│   ├── Departamentos       — lookup (5 depts; Suporte é área de Relacionamento)
│   ├── Pessoas             — lookup (suporta status "a definir"/"em transição")
│   ├── Ciclos              — lookup (mensal/trimestral/anual)
│   ├── Objectives
│   ├── Key Results
│   ├── Initiatives
│   └── Tarefas
├── Visões Consolidadas     — Views filtradas globais
│   ├── Todos os OKRs · OKRs por Ciclo · Meus KRs · Initiatives Ativas
└── Por Departamento        — 1 subpage por dept (Views filtradas)
    └── Relacionamento · Vendas · Marketing · Financeiro · Desenvolvimento
```
Suporte **não** vira subpage própria — é uma View filtrada dentro de Relacionamento.

### Tabelas mínimas e Relations
| Tabela | Tipo | Relations principais |
|---|---|---|
| Departamentos | Lookup | — |
| Pessoas | Lookup | Departamento → Departamentos |
| Ciclos | Lookup | — |
| Objectives | Operacional | Departamento, Ciclo, DRI (→ Pessoas) |
| Key Results | Operacional | Objective, DRI, Ciclo, Initiatives (multi) |
| Initiatives | Operacional | Key Results (multi), DRI, Status |
| Tarefas | Operacional (opc.) | Initiative, DRI |

Relation = referência a outra tabela; ative "allow multiple" para vínculos N:N
(KR↔Initiatives). Linked relations dão navegação bidirecional. `[Fonte: help.coda.io/en/articles/1385997-connect-tables-with-relation-columns]`

### Views recomendadas
| View | Tabela-fonte | Filtro | Group-by |
|---|---|---|---|
| Todos os OKRs | Objectives | — | Departamento |
| OKRs por Ciclo | Objectives | Ciclo selecionado | Ciclo |
| Meus KRs | Key Results | `DRI = User()` | Ciclo |
| Initiatives Ativas | Initiatives | `Status != "Done"` | Key Result |

### Coluna Progresso (rollup)
- KR: coluna calculada `Atual / Meta` → exibir como progress bar 0-100%.
- Objective: rollup da média dos KRs filhos via Relation (`KRs.Progresso.Average()`).
Atualizar progresso em um lugar reflete em todas as Views conectadas. `[Fonte: coda.io/resources/guides/building-an-okr-doc-in-coda]`

### Realidade Nexuz a acomodar no schema
- DRIs com lacunas: Relacionamento (CSR em seleção), Marketing (sem dono), Financeiro
  (Sabrina em aviso prévio), Desenvolvimento (DRI dividido Produto+Tech). Tabela
  Pessoas precisa de campo de status ("ativo"/"a definir"/"em transição").
- OKRs ainda não estão na forma canônica — schema recebe estrutura **vazia** para
  popular depois; candidatos do inventário são semente, não dados.
- Campo de status de validação por departamento (Relacionamento alta confiança; os 4 demais média).

---

## 3. Anti-patterns conhecidos
1. **Tabela monstro** — Objective + KR + Task na mesma linha. Quebra Views e impede filtro por trimestre.
2. **KR sem DRI** — vira lista de desejos, não OKR. Bloqueante.
3. **Operacionais sem coluna Ciclo** — impossível filtrar por trimestre; tabela vira lixo em 3 meses.
4. **Pages flat sem subpages** — 5 departamentos viram caos visual; hierarquia é obrigatória. `[Fonte: help.coda.io/.../Organize-pages-and-subpages]`
5. **Confundir output com impacto** — KR deve medir resultado, não tarefa concluída. `[Fonte: coda.io/blog/okrs/okr-cheat-sheet]`
6. **Copiar template externo sem adaptar** — vocabulário e cardinalidade não casam com a Nexuz.

---

## 4. Vocabulário canônico
Objective · Key Result · Initiative · Task · DRI · Ciclo · Cascata · Relation ·
Linked relation · Subpage · Lookup · Rollup · View · On Track / At Risk / Off Track ·
Cardinalidade · Referência canônica · Padrão (pattern).

## 5. Termos a evitar
- "Foreign key" → usar **Relation** (termo do Coda).
- "Banco de dados" → Coda é doc-com-tabela; usar **Tabela** ou **Doc**.
- "Bíblia" / "Receita de bolo" → usar **referência canônica** / **padrão**.
- "Talvez" / "Provavelmente" → usar **candidato a validar**.
- "OKR individual" → fora de escopo; cascata para na camada Departamento.

---

## 6. Fontes consultadas
- whatmatters.com/faqs/how-many-okrs-to-have: Doerr — máximo de Objectives e regra 3-5 KRs.
- en.wikipedia.org/wiki/Objectives_and_key_results: hierarquia, origem Intel, recomendação de pular OKR individual.
- apptio.com/topics/objective-key-results-okrs/scoring-measurement: thresholds de cor (verde/amarelo/vermelho) por % de progresso.
- ibm.com/think/insights/okr-measurement-scoring: cadência de check-in semanal + review mensal.
- coda.io/resources/guides/building-an-okr-doc-in-coda: padrão de tabelas Objectives/Key Results separadas, Database não filtrada, Views conectadas, progress bar.
- help.coda.io/en/articles/1385997-connect-tables-with-relation-columns: Relation columns, multi-select e linked relations bidirecionais.
- help.coda.io/.../Organize-pages-and-subpages: estrutura de Pages e Subpages.
- coda.io/blog/okrs/okr-cheat-sheet: best practices — escopo enxuto, output vs. impacto.
