# Squad Memory — nxz-erpnext-setup

## Run concluída: 2026-04-22-150201

### Resultado
- **Verdict:** APPROVE 10/10 (audit-report v4)
- **Escopo:** Núcleo — Stack + API + Company + Fiscal Year + COA + 3 Custom Fields em Company
- **Interface:** REST API 100% (zero bench CLI nesta run)
- **Operações:** 16 chamadas totais · 0 falhas finais · 1 falha intermediária auto-corrigida (Warehouse Type: Transit seed)

### Estado final na stack (http://localhost:8090)
| Doctype | Name | Key fields |
|---|---|---|
| Company | `Nxz Sistemas Inteligentes Ltda` | abbr=NXZ, BRL, Brazil, chart_of_accounts="Brasileira - Planilha de Contas", tax_id="00.000.000/0001-00", nxz_regime_tributario="Simples Nacional" |
| Fiscal Year | `2026` | 2026-01-01 → 2026-12-31, companies=[Nxz] |
| Warehouse Type | `Transit` | (seed obrigatório do bootstrap) |
| Custom Field | `Company-nxz_regime_tributario` | Select, options="Simples Nacional/Lucro Presumido/Lucro Real", insert_after=tax_id |
| Custom Field | `Company-nxz_inscricao_estadual` | Data, insert_after=nxz_regime_tributario |
| Custom Field | `Company-nxz_inscricao_municipal` | Data, insert_after=nxz_inscricao_estadual |
| Account (COA) | 657 entradas auto-criadas | root_type: Asset=207, Liability=89, Equity=0, Income=240, Expense=121 |
| Warehouse | 5 auto-criados | All Warehouses, Finished Goods, Goods In Transit (type=Transit), Stores, Work In Progress |

## Learnings acumulados desta run

### ⚠️ L1 — Bootstrap bug v16: Warehouse Type: Transit ausente
`POST /api/resource/Company` em stack fresca (`reset.sh`+`up.sh`) **falha com 417** `LinkValidationError: Could not find Warehouse Type: Transit`. A causa é `company.py.on_update().create_default_warehouses()` criando um warehouse com `warehouse_type="Transit"` que não existe no bootstrap.

**Fix automático:** pré-seed antes do POST Company:
```bash
curl -s -X POST "$BASE/api/resource/Warehouse%20Type" -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" -d '{"name":"Transit"}'
```

**Onde aplicar:** Layer 0 das próximas runs que usem stack recém-reset. Candidato a entrar em `skills/erpnext-integration/references/known-limitations.md`.

### ⚠️ L2 — Campo removido no v16: Global Defaults.current_fiscal_year
O campo `current_fiscal_year` **não existe** em Global Defaults no v16 (validado via `/api/resource/DocField?filters=[["fieldname","=","current_fiscal_year"]]` → 0 hits). Em versões antigas existia. A skill `erpnext-integration/SKILL.md` menciona como se existisse — bug na doc.

**Workaround v16:** Fiscal Year "corrente" é inferido implicitamente pela data atual dentro de `year_start_date` ↔ `year_end_date`. Nenhuma ação explícita necessária. O PUT em `Global Defaults` com `default_company` e `default_currency` funciona e é útil (seta INR → BRL).

### ✅ L3 — Template COA BR correto
Nome: **`"Brasileira - Planilha de Contas"`** (NÃO "Brazil - Default COA" como estava na skill/entrevista original). Template cria 657 Accounts brasileiras automaticamente.

Endpoint v16 correto (difere de v14/v15): `erpnext.accounts.doctype.account.chart_of_accounts.chart_of_accounts.get_charts_for_country?country=Brazil` (note `doctype/account/chart_of_accounts/`, não `doctype/chart_of_accounts/`).

### ✅ L4 — Padrão: usar `Company.tax_id` nativo em vez de Custom Field `cnpj`
O campo `tax_id` nativo da Company serve como CNPJ genérico. Criar Custom Field `cnpj` colidiria quando um app BR (ex: `erpnext_fiscal_br`) for instalado. **Regra:** não criar Custom Field com fieldname que um app regional provavelmente use; usar prefixo `nxz_` para customs internos. Apps BR v16 ainda não existem — acompanhar `brunoobueno/erpnext_fiscal_br` (MIT, 14★, v15-only hoje).

### ✅ L5 — Convenção `nxz_` funciona
Todos os 3 Custom Fields criados com prefixo `nxz_` foram aceitos. `insert_after` referenciando Custom Fields recém-criados no mesmo batch POST funciona (após o primeiro, os subsequentes conseguem referenciar).

### ✅ L6 — Criação da Company é cascata
POST em `/api/resource/Company` dispara automaticamente:
- 657 Accounts (COA do template)
- 5 Warehouses (All, Stores, Finished Goods, Work In Progress, Goods In Transit)
- Cost Centers padrão (não auditado mas mencionado em company.py)

Não precisa criar manualmente — só verificar via GET após.

### ✅ L7 — Custom Fields não precisam bench migrate
Diferente de Custom Doctype, `Custom Field` é aplicado na hora via REST — nenhum `bench migrate` necessário. Teste de escrita (set_value de regime_tributario) funcionou imediatamente.

## Credenciais de acesso (dev)
- **UI:** http://localhost:8090 · User `Administrator` · Senha `nxz_admin_dev_password` (fonte `frappe_docker/nxz/.env:ADMIN_PASSWORD`)
- **API:** `source frappe_docker/nxz/.secrets/Administrator.env` → exporta FRAPPE_API_KEY + FRAPPE_API_SECRET
- **Host header obrigatório:** `Host: erpnext.localhost`

## Pendências para próxima run

### TODOs do sponsor (não bloqueantes)
- [x] Trocar senha do Administrator — feito 2026-04-23, agora `N3x4z@2026`
- [ ] Preencher `Company.tax_id` com CNPJ real (placeholder `00.000.000/0001-00` hoje)
- [ ] Preencher `Company.nxz_inscricao_estadual` e `Company.nxz_inscricao_municipal`
- [ ] Avaliar criar usuário `email@nxz.ai` com Role `System Manager` em vez de usar Administrator

### Skill updates (CONCLUÍDOS 2026-04-23)
- [x] Adicionada seção "3b. Pós-configuração obrigatória" + pré-flight Warehouse Type + Party Type na SKILL.md
- [x] `references/known-limitations.md` agora tem L1..L6 documentados (L5 wizard loop + L6 Party Type foram descobertos 2026-04-23)
- [x] Corrigido exemplo COA para `"Brasileira - Planilha de Contas"` em SKILL.md

## Hotfix 2026-04-23 — wizard loop + Party Type

### L5 — Welcome Wizard loop (descoberto ao usar browser)
Usuário abriu `http://localhost:8090/desk` e ficou em loop `/desk` ↔ `/desk/setup-wizard/0`. Debug com Playwright CLI revelou:
- `frappe.boot.setup_complete` estava false porque `Installed Application.is_setup_complete` de frappe+erpnext era 0 (System Settings.setup_complete é **derivado**, não fonte de verdade)
- `frappe.db.default("desktop:home_page")` estava travado em `'setup-wizard'` (só seria limpo pelo wizard UI)
- ERPNext override de `setup_wizard.on_page_load` faz `frappe.set_route("desk")` que cria o loop quando não há workspace "desk"

Fix aplicado (persiste em DB, sobrevive restart):
```bash
# is_setup_complete=1 em Installed Application
docker exec nxz-backend-1 bench --site erpnext.localhost execute frappe.db.set_value --kwargs '{"dt":"Installed Application","dn":{"app_name":"frappe"},"field":"is_setup_complete","val":1}'
docker exec nxz-backend-1 bench --site erpnext.localhost execute frappe.db.set_value --kwargs '{"dt":"Installed Application","dn":{"app_name":"erpnext"},"field":"is_setup_complete","val":1}'
# desktop:home_page
docker exec nxz-backend-1 bash -c 'cd /home/frappe/frappe-bench && echo "import frappe; frappe.db.set_default(\"desktop:home_page\",\"home\"); frappe.db.commit()" | bench --site erpnext.localhost console'
# System Settings + User.Administrator
curl -X PUT … /api/resource/System%20Settings/System%20Settings -d '{"country":"Brazil","language":"pt-BR","time_zone":"America/Sao_Paulo","date_format":"dd/mm/yyyy","number_format":"#.###,##","default_app":"erpnext"}'
curl -X PUT … /api/resource/User/Administrator -d '{"language":"pt-BR","time_zone":"America/Sao_Paulo"}'
docker exec nxz-backend-1 bench --site erpnext.localhost clear-cache
docker restart nxz-backend-1
```

Validado com Playwright trace: bare `/desk` agora mostra grid de módulos (Organização, Contabilidade, Vendas…).

### L6 — Party Type 0 records (AR/AP reports)
Ao abrir "Accounts Payable Summary" no browser, erro SQL 1064: `…party_type IN () AND account_type=NULL…`. Causa: doctype `Party Type` ficou com 0 records no bootstrap. ERPNext `party.py:949` faz `frappe.get_cached_value("Party Type", party_type, "account_type")` que retorna None.

Fix:
```bash
curl -X POST … /api/resource/Party%20Type -d '{"party_type":"Customer","account_type":"Receivable"}'
curl -X POST … /api/resource/Party%20Type -d '{"party_type":"Supplier","account_type":"Payable"}'
```

Agora estados populados: Customer → Receivable, Supplier → Payable.

### Próximo escopo (sugestão)
Rodar `/opensquad run nxz-erpnext-setup` escolhendo **Núcleo + Master Data (scope 2)**:
- UOMs customizadas (Porção, Kit, Dose — típicas Food Service)
- Item Groups (Matéria-prima, Revenda, Serviço Nxz)
- Customer Groups (FS Small, FS Enterprise, Franquia)
- Supplier Groups (Gateway, Hardware, Infra)
- Items iniciais (NXZ ERP Mensal, NXZ Go, NXZ KDS, NXZ Delivery)

## Referências desta run
- `output/2026-04-22-150201/v1/research-findings.md` — Rita (pesquisa BR + v16)
- `output/2026-04-22-150201/v2/erpnext-design-document.md` — Paulo (EDD completo)
- `output/2026-04-22-150201/v3/configuration-log.md` — Caio (execução)
- `output/2026-04-22-150201/v4/audit-report.md` — Vera (APPROVE 10/10)
- `output/2026-04-22-150201/v5/user-guide.md` — Teo (guias por perfil)
- `specs/02-company.json`, `specs/03-fiscal-year.json`, `specs/05-custom-fields.json` — payloads reusáveis
