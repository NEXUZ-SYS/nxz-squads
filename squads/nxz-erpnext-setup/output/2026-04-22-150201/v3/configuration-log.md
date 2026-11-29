# Log de Configuração ERPNext — Nxz Run 2026-04-22-150201

**Configurador:** Caio Configurador (⚙️)
**Skill usada:** `erpnext-integration` v1.0.0
**Data:** 2026-04-22
**Stack:** `nxz-erpnext:v16` · frappe 16.16.0 · erpnext 16.15.0
**Base URL:** `http://localhost:8090` · Host header `erpnext.localhost` · User `Administrator`

## Resumo

| Métrica | Valor |
|---|---|
| Total de operações REST | 16 (incluindo 2 extras: Warehouse Type seed + Global Defaults PUT) |
| Sucesso | 16 |
| Falha (auto-corrigida) | 1 — Company POST inicial 417 por `Warehouse Type: Transit` missing |
| Manual required | 0 |
| bench CLI usado | 0% — tudo via REST |
| Layers executadas | 0, 2.1, 2.2, 2.3, 3 (verify), 5.1, 5.2, 5.3, 5.4 |

## Smoke Tests Pré-flight

- [✅] `2026-04-22T17:13:50-03:00` ping → `{"message":"pong"}`
- [✅] `2026-04-22T17:13:50-03:00` get_logged_user → `{"message":"Administrator"}`

## `names` Criados (referência rápida)

| Doctype | name | Layer | Created at |
|---|---|---|---|
| Warehouse Type | `Transit` | 0* (fix bootstrap) | 2026-04-22T17:14:17-03:00 |
| Company | `Nxz Sistemas Inteligentes Ltda` | 2 | 2026-04-22T17:14:27-03:00 |
| Fiscal Year | `2026` | 2 | 2026-04-22T17:14:44-03:00 |
| Custom Field | `Company-nxz_regime_tributario` | 5 | 2026-04-22T17:15:52-03:00 |
| Custom Field | `Company-nxz_inscricao_estadual` | 5 | 2026-04-22T17:15:52-03:00 |
| Custom Field | `Company-nxz_inscricao_municipal` | 5 | 2026-04-22T17:15:52-03:00 |

## Layer 0 — Stack Lifecycle

- Decisão tomada: **assumir-up** (EDD Layer 0 / scope selection)
- Smoke tests executados com sucesso
- `gen-api-key.sh` **NÃO** re-executado (secret já carimbado)

## Layer 2 — Company + Fiscal Year

### 2.1 Company

- `2026-04-22T17:14:03-03:00` — GET `/api/resource/Company/Nxz%20Sistemas%20Inteligentes%20Ltda` → **404** (not exists, proceed to POST)
- `2026-04-22T17:14:03-03:00` — POST `/api/resource/Company` via REST
  - Body: `{"company_name":"Nxz Sistemas Inteligentes Ltda","abbr":"NXZ","default_currency":"BRL","country":"Brazil","chart_of_accounts":"Brasileira - Planilha de Contas","tax_id":"00.000.000/0001-00"}`
  - **HTTP 417** — `LinkValidationError: Could not find Warehouse Type: Transit`
- **Fix automático — Layer 0*:** seed Warehouse Type `Transit`:
  - `2026-04-22T17:14:17-03:00` — POST `/api/resource/Warehouse Type` `{"name":"Transit"}` → HTTP 200 `name=Transit`
- `2026-04-22T17:14:27-03:00` — POST `/api/resource/Company` retry → **HTTP 200** `name=Nxz Sistemas Inteligentes Ltda`

### 2.2 Fiscal Year

- `2026-04-22T17:14:43-03:00` — GET `/api/resource/Fiscal Year/2026` → **404**
- `2026-04-22T17:14:44-03:00` — POST `/api/resource/Fiscal Year` via REST
  - Body: `{"year":"2026","year_start_date":"2026-01-01","year_end_date":"2026-12-31","companies":[{"company":"Nxz Sistemas Inteligentes Ltda"}]}`
  - **HTTP 200** `name=2026`

### 2.3 Global Defaults

- `2026-04-22T17:14:44-03:00` — POST `/api/method/frappe.client.set_value` para `current_fiscal_year="2026"` → HTTP 200 mas **campo não existe no v16** (ver Descobertas §10)
- `2026-04-22T17:14:54-03:00` — PUT `/api/resource/Global Defaults/Global Defaults` com `{"default_company":"Nxz Sistemas Inteligentes Ltda","default_currency":"BRL","country":"Brazil"}` → HTTP 200

Estado final verificado:
- `default_company = Nxz Sistemas Inteligentes Ltda` ✅
- `default_currency = BRL` ✅ (antes era `INR`)
- `country = Brazil` ✅

## Layer 3 — Chart of Accounts (criado automaticamente pela Company)

- `2026-04-22T17:15:30-03:00` — GET count `/api/method/frappe.client.get_count?doctype=Account&filters=[["company","=","Nxz Sistemas Inteligentes Ltda"]]` → **657 Accounts** criadas pelo template `Brasileira - Planilha de Contas`

**Contas raiz criadas:**

| name | root_type | is_group |
|---|---|---|
| ATIVO - NXZ | Asset | 1 |
| PASSIVO - NXZ | Liability | 1 |
| CUSTOS DE PRODUÇÃO - NXZ | Expense | 1 |
| RESULTADO LÍQUIDO DO PERÍODO - NXZ | Income | 1 |
| SUPERÁVIT/DÉFICIT LÍQUIDO DO PERÍODO - NXZ | Asset | 1 |

## Layer 5 — Customizations

### 5.1 Custom Field `nxz_regime_tributario`

- `2026-04-22T17:15:52-03:00` — POST `/api/resource/Custom Field` via REST → `name=Company-nxz_regime_tributario`
  - fieldtype=Select, options="Simples Nacional|Lucro Presumido|Lucro Real", insert_after=tax_id, reqd=0

### 5.2 Custom Field `nxz_inscricao_estadual`

- `2026-04-22T17:15:52-03:00` — POST `/api/resource/Custom Field` → `name=Company-nxz_inscricao_estadual`
  - fieldtype=Data, insert_after=nxz_regime_tributario

### 5.3 Custom Field `nxz_inscricao_municipal`

- `2026-04-22T17:15:52-03:00` — POST `/api/resource/Custom Field` → `name=Company-nxz_inscricao_municipal`
  - fieldtype=Data, insert_after=nxz_inscricao_estadual

### 5.4 Set Company.nxz_regime_tributario = "Simples Nacional"

- `2026-04-22T17:15:53-03:00` — POST `/api/method/frappe.client.set_value` → HTTP 200
  - Verificado: `Company.nxz_regime_tributario = Simples Nacional` ✅

## Estado final da Company (verificação pós-execução)

```
name = Nxz Sistemas Inteligentes Ltda
company_name = Nxz Sistemas Inteligentes Ltda
abbr = NXZ
default_currency = BRL
country = Brazil
tax_id = 00.000.000/0001-00          ← placeholder; atualizar depois
chart_of_accounts = Brasileira - Planilha de Contas
nxz_regime_tributario = Simples Nacional
nxz_inscricao_estadual = (vazio, a preencher)
nxz_inscricao_municipal = (vazio, a preencher)
```

## Falhas e Ações Manuais

Nenhuma ação manual requerida. A única falha foi a 417 inicial no POST Company, resolvida automaticamente com o seed de Warehouse Type `Transit`.

## Descobertas para documentar em `skills/erpnext-integration/references/known-limitations.md`

### 10.1 v16 bootstrap bug — Warehouse Type: Transit ausente

**Sintoma:** `POST /api/resource/Company` numa stack fresca retorna **HTTP 417** com
`LinkValidationError: Could not find Warehouse Type: Transit`.

**Causa raiz:** `company.py` → `create_default_warehouses()` tenta criar um Warehouse com `warehouse_type="Transit"`, mas o doctype `Warehouse Type` é criado vazio no bootstrap (0 registros em `nxz-erpnext:v16` fresh).

**Workaround:** antes de qualquer POST em `/api/resource/Company`, pré-seed:
```bash
curl -s -X POST "$BASE/api/resource/Warehouse%20Type" \
     -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" \
     -d '{"name":"Transit"}'
```

**Escopo da correção:** deve ir para Layer 0 (pré-flight/bootstrap fixes) do EDD em futuras runs que rodem contra stack recém-`reset.sh`/`up.sh`.

### 10.2 v16 campo removido — Global Defaults.current_fiscal_year não existe

**Sintoma:** `POST /api/method/frappe.client.set_value` com `{"doctype":"Global Defaults","fieldname":"current_fiscal_year","value":"2026"}` retorna HTTP 200 mas o valor não persiste; GET em `/api/resource/Global Defaults/Global Defaults` não mostra `current_fiscal_year`.

**Causa raiz:** Validado via `/api/resource/DocField?filters=[["fieldname","=","current_fiscal_year"]]` → **0 resultados** no v16. Campo foi removido em algum ponto da evolução. Em v12/v13/v14 existia. A skill `erpnext-integration/SKILL.md` e a seção 5.2 do `research-findings.md` desta run ainda referenciam esse campo como se existisse.

**Workaround:** no v16 o Fiscal Year "corrente" é inferido implicitamente pela data atual (cai dentro de `year_start_date` ↔ `year_end_date`). Nenhuma ação explícita necessária uma vez criado o Fiscal Year com datas corretas.

**Ação a tomar:** atualizar `skills/erpnext-integration/SKILL.md` (remover menção a `current_fiscal_year`) e `references/known-limitations.md`.

### 10.3 Convenção validada: prefixo `nxz_` nos Custom Fields funciona sem colisão

Todos os 3 Custom Fields criados com prefixo `nxz_` foram aceitos. `insert_after` em campo de Custom Field recém-criado no mesmo POST-batch funcionou (após o primeiro, os subsequentes conseguem referenciar via `insert_after`).

## Auto-veto check (Caio)

- [x] Skill `erpnext-integration` carregada antes de operar (SKILL.md consultada)
- [x] Matriz de decisão seguida: **REST para tudo**, bench em 0% das operações
- [x] Smoke tests pré-flight OK antes de qualquer escrita
- [x] Ordem respeitada: Warehouse Type → Company → Fiscal Year → Global Defaults → (COA implícito) → Custom Fields → set_value
- [x] Todos os `names` capturados e tabelados
- [x] Header `Host: erpnext.localhost` em 100% das chamadas
- [x] `gen-api-key.sh` **não** foi rodado (secret já carimbado, evita rotação footgun)
- [x] Descobertas novas reportadas para atualização em `known-limitations.md`
