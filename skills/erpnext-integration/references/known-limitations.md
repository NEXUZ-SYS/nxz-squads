# Known Limitations — ERPNext REST API + bench CLI

Gaps conhecidos da API e quirks que exigem workaround.
**Atualizar sempre que descobrir uma nova limitação durante execução.**

## 1. encryption_key drift no bootstrap

**Sintoma**: primeira chamada autenticada após `up.sh` passa (às vezes), as próximas falham com 401 ou `InvalidToken`.

**Causa**: o `encryption_key` do site pode drift durante bootstrap entre `bench new-site` e o primeiro request. O `api_secret` criptografado fica não-decifrável.

**Fix documentado em `frappe_docker/docs/nxz/troubleshooting.md`**:
```bash
./nxz/gen-api-key.sh Administrator --save
```

Re-gerar reinstala o secret cifrado com a chave atual.

**Regra**: após `./nxz/up.sh` numa stack recém-criada, **rodar `gen-api-key.sh` UMA vez antes de distribuir credenciais**.

## 2. `gen-api-key.sh` rotaciona o secret a cada call

**Consequência**: rodar "pra garantir" quebra tokens em uso.

**Fix**: rodar 1x, distribuir o `.env`, só rotacionar quando necessário.

## 3. `create-site` só roda na primeira subida

**Sintoma**: adicionei app em `apps.json`, subi com `up.sh`, mas o app não está no site.

**Causa**: `create-site` pula se o volume de sites já existe.

**Workaround**: `docker exec nxz-backend-1 bench --site erpnext.localhost install-app <app>`.

Alternativa destrutiva: `./nxz/reset.sh` + `./nxz/up.sh` (apaga DB).

## 4. Custom Doctype criado via REST não gera tabela DB

**Sintoma**: POST em `/api/resource/DocType` retorna 200, mas GET subsequente falha com "Table doesn't exist".

**Causa**: REST registra o Doctype mas não roda migrate.

**Fix**: após criar Custom Doctype via REST, **rodar `bench migrate`** uma vez:
```bash
docker exec -it nxz-backend-1 bench --site erpnext.localhost migrate
```

## 5. Server Script precisa enable explícito

**Sintoma**: POST de Server Script aceito mas script nunca executa.

**Causa**: System Settings → `server_script_enabled=0` por default (segurança).

**Fix**:
```bash
curl -X PUT -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" \
  -d '{"server_script_enabled": 1}' \
  "$BASE/api/resource/System%20Settings/System%20Settings"
```

## 6. Doctypes submittable ficam em draft após POST

**Sintoma**: criei Sales Invoice via POST, mas não vejo impact contábil.

**Causa**: POST cria com `docstatus=0` (draft). Só após submit (`docstatus=1`) os efeitos rodam.

**Fix**:
```bash
curl -X POST -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" \
  -d '{"doc":{"doctype":"Sales Invoice","name":"<name_retornado>"}}' \
  "$BASE/api/method/frappe.client.submit"
```

## 7. `Host: erpnext.localhost` é obrigatório

**Sintoma**: curl sem Host header retorna 404 ou página HTML default.

**Causa**: nginx do Frappe roteia por Host header.

**Fix**: sempre incluir `-H "Host: erpnext.localhost"`.

## 8. Workflow não funciona sem `workflow_state` no Doctype

**Sintoma**: Workflow configurado mas transições não aparecem no doc.

**Causa**: o Doctype alvo precisa ter um campo chamado `workflow_state` (ou o definido em `Workflow.workflow_state_field`).

**Fix**: adicionar Custom Field `workflow_state` (fieldtype Link → Workflow State) ao doctype alvo antes de criar o Workflow.

## 9. Custom Field fieldname case-sensitivity e colisão

**Sintoma**: POST Custom Field retorna 417 "Fieldname already exists".

**Causa**: fieldname (sempre snake_case) colide com field existente em core ou em outro Custom Field.

**Fix**: escolher fieldname único. Consultar:
```bash
curl -H "$HOST_HDR" -H "$AUTH" \
  "$BASE/api/resource/Custom%20Field?filters=%5B%5B%22dt%22%2C%22%3D%22%2C%22Customer%22%5D%5D&fields=%5B%22fieldname%22%5D"
```

## 10. `fields` e `filters` em query params precisam url-encode

**Sintoma**: query retorna 400 ou ignora params.

**Causa**: `[`, `]`, `"` precisam ser escapados na URL.

**Fix**: url-encode. Ou usar `/api/method/frappe.client.get_list` com JSON body (sem encoding).

## 11. MariaDB dev local pode travar com paralelismo

**Sintoma**: erros 500 intermitentes durante lotes.

**Causa**: stack local não é production-grade.

**Fix**: delay 300ms entre POSTs, serializar operações.

## 12. `limit_page_length=0` retorna TODOS os registros (cuidado)

**Sintoma**: query lenta ou timeout.

**Causa**: `0` = no limit. Útil para auditoria mas perigoso em doctypes grandes.

**Fix**: usar `limit_page_length=50` ou `100` por default. Paginar com `limit_start`.

## 13. Apps do fork nxz: crm requer payments

**Sintoma**: `create-site` falha com `ModuleNotFoundError: No module named 'payments'`.

**Causa**: `crm` declara `payments` em `required_apps`.

**Fix**: adicionar `payments` em `nxz/apps.json`. Documentado em `apps-workflow.md`.

## 14. Validação CNPJ / CPF não é nativa do ERPNext

**Sintoma**: ERPNext aceita `tax_id` com qualquer formato.

**Causa**: `tax_id` é `Data` genérico.

**Fix**: Server Script tipo DocType Event (Before Save) para validar 14 dígitos CNPJ ou 11 CPF.

## 15. NF-e / NFC-e não tem no core

**Sintoma**: ERPNext nativo não emite NFe.

**Fix**: integração externa (Nuvem Fiscal, Migrate) via Webhook OU instalar app externo (ex: `brazilfiscal/erpnext_brazil`).

## 16. Submit em bulk via `/api/method/frappe.client.submit` é 1 por 1

**Sintoma**: loop de submit lento.

**Causa**: não há endpoint bulk nativo.

**Workaround**: Server Script (API) custom que itera server-side, ou bench script.

## 17. Payload de DocType POST é complexo

**Sintoma**: POST `/api/resource/DocType` com payload mínimo falha.

**Causa**: DocType precisa `fields` (child table), `permissions` (child table), `module`, `custom=1`.

**Fix**: preparar JSON completo. Exemplo mínimo funcional:
```json
{
  "name": "Mesa",
  "module": "Custom",
  "custom": 1,
  "autoname": "field:mesa_codigo",
  "fields": [
    {"fieldname":"mesa_codigo","label":"Código","fieldtype":"Data","reqd":1,"unique":1},
    {"fieldname":"restaurante","label":"Restaurante","fieldtype":"Link","options":"Company","reqd":1}
  ],
  "permissions": [
    {"role":"System Manager","read":1,"write":1,"create":1,"delete":1}
  ]
}
```

## 18. Após criar Role nova, User precisa ser atualizado

**Sintoma**: Role criada mas não aparece no User.

**Causa**: roles são child table em User — POST Role não adiciona automaticamente.

**Fix**: PUT no User com `roles` child table incluindo a nova role:
```bash
curl -X PUT ... -d '{"roles":[{"role":"System Manager"},{"role":"AI Team"}]}' \
  "$BASE/api/resource/User/email@nxz.ai"
```

---

## Histórico de descobertas

<!-- Adicionar aqui descobertas de runs futuras, com data ISO -->

### 2026-04-22 — criação inicial
Documento seed baseado em:
- `frappe_docker/docs/nxz/troubleshooting.md`
- Frappe REST API docs oficiais
- Aprendizados prévios da squad pipefy (padrão "sempre validar post-POST" aplicado aqui também)

### 2026-04-23 — findings v16 empíricos (validados contra frappe 16.16.0 + erpnext 16.15.0)

#### L1 — Bootstrap bug: Warehouse Type `Transit` ausente
`POST /api/resource/Company` em stack recém-`reset.sh` falha com HTTP 417 `LinkValidationError: Could not find Warehouse Type: Transit`. Causa: `company.py.create_default_warehouses()` tenta criar warehouse `Goods In Transit` com `warehouse_type=Transit`, mas doctype `Warehouse Type` fica com 0 records no bootstrap v16.

**Pré-flight antes de criar Company:**
```bash
curl -s -X POST "$BASE/api/resource/Warehouse%20Type" \
     -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" \
     -d '{"name":"Transit"}'
```

#### L2 — Campo removido: `Global Defaults.current_fiscal_year`
Validado: 0 resultados em `DocField` para fieldname `current_fiscal_year` em todo o schema v16. Field foi removido. No v16 o Fiscal Year corrente é inferido automaticamente da data atual dentro de `year_start_date` ↔ `year_end_date`.

**Ação**: nunca tentar setar esse campo. Basta criar um Fiscal Year cobrindo a data atual.

#### L3 — Template COA BR: nome mudou
Nome v16 correto: **`"Brasileira - Planilha de Contas"`** (NÃO `"Brazil - Default COA"`). Nome errado causa HTTP 500 (`AttributeError`). Validar via:
```bash
curl -H "$HOST_HDR" -H "$AUTH" \
  "$BASE/api/method/erpnext.accounts.doctype.account.chart_of_accounts.chart_of_accounts.get_charts_for_country?country=Brazil&with_standard=true"
# → {"message":["Brasileira - Planilha de Contas","Standard","Standard with Numbers"]}
```

#### L4 — Path do módulo `chart_of_accounts` mudou no v16
Correto v16: `erpnext.accounts.doctype.account.chart_of_accounts.chart_of_accounts.*`
Antigo v14/v15: `erpnext.accounts.doctype.chart_of_accounts.chart_of_accounts.*`
Diferença: agora sob `doctype/account/` em vez de `doctype/chart_of_accounts/` direto.

#### L5 — Welcome Wizard bloqueia browser após setup via REST (CRÍTICO)
**Sintoma**: após criar Company+FY+COA via REST, usuário abre browser e fica em loop entre `/desk` e `/desk/setup-wizard/0`, mesmo com dados populados.

**Causa raiz** (descoberta 2026-04-23 via Playwright trace):
1. `System Settings.setup_complete` é **derivado** de `Installed Application.is_setup_complete` (para `frappe` e `erpnext`) via `frappe.is_setup_complete()`. Setar `System Settings.setup_complete=1` direto NÃO adianta — o valor é sobrescrito pela função.
2. Em bootstrap, `frappe.db.get_default("desktop:home_page")` é setado como `'setup-wizard'` e só seria limpo quando o wizard completasse pela UI. Com setup via REST, esse default fica travado → bare `/desk` renderiza setup-wizard → loop.

**Fix completo pós-Company (ORDEM IMPORTA):**
```bash
# 1. Marcar is_setup_complete=1 em frappe + erpnext (fonte de verdade)
docker exec nxz-backend-1 bench --site erpnext.localhost execute \
  frappe.db.set_value --kwargs \
  '{"dt":"Installed Application","dn":{"app_name":"frappe"},"field":"is_setup_complete","val":1}'
docker exec nxz-backend-1 bench --site erpnext.localhost execute \
  frappe.db.set_value --kwargs \
  '{"dt":"Installed Application","dn":{"app_name":"erpnext"},"field":"is_setup_complete","val":1}'

# 2. Limpar o default desktop:home_page (estava 'setup-wizard')
docker exec nxz-backend-1 bash -c 'cd /home/frappe/frappe-bench && echo "import frappe; frappe.db.set_default(\"desktop:home_page\", \"home\"); frappe.db.commit()" | bench --site erpnext.localhost console'

# 3. Preencher System Settings (país/língua/timezone/formatos BR)
curl -s -X PUT -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" \
  "$BASE/api/resource/System%20Settings/System%20Settings" \
  -d '{"country":"Brazil","language":"pt-BR","time_zone":"America/Sao_Paulo","date_format":"dd/mm/yyyy","number_format":"#.###,##","default_app":"erpnext"}'

# 4. Perfil do Administrator
curl -s -X PUT -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" \
  "$BASE/api/resource/User/Administrator" \
  -d '{"language":"pt-BR","time_zone":"America/Sao_Paulo"}'

# 5. Clear cache + restart backend (invalida client_cache e request_cache)
docker exec nxz-backend-1 bench --site erpnext.localhost clear-cache
docker restart nxz-backend-1
```

**Validação:** browser em `http://localhost:8090/desk` deve mostrar grid de módulos (Organização, Contabilidade, Vendas, etc.), não o wizard.

#### L6 — Party Type bootstrap: 0 records em stack virgem (CRÍTICO para AR/AP)
**Sintoma**: qualquer relatório Accounts Receivable/Payable Summary falha com SQL 1064 `...party_type IN () AND account_type=NULL...`. Também afeta qualquer transação Payment Entry/Journal Entry que referencie Customer/Supplier.

**Causa**: doctype `Party Type` fica com 0 records após bootstrap. Código em `erpnext/accounts/party.py:949` faz `frappe.get_cached_value("Party Type", party_type, "account_type")` que retorna None, gerando `account_type=NULL` no SQL.

**Fix (pré-flight ANTES de criar qualquer Customer/Supplier ou rodar reports):**
```bash
curl -s -X POST -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" \
  "$BASE/api/resource/Party%20Type" \
  -d '{"party_type":"Customer","account_type":"Receivable"}'
curl -s -X POST -H "$HOST_HDR" -H "$AUTH" -H "Content-Type: application/json" \
  "$BASE/api/resource/Party%20Type" \
  -d '{"party_type":"Supplier","account_type":"Payable"}'
# Optional (HR): Employee+Payable, Shareholder+Equity, Member+Receivable
```

**Validação:** `GET /api/method/frappe.client.get_list?doctype=Party+Type&fields=["name","account_type"]` → retorna pelo menos Customer+Receivable e Supplier+Payable.
