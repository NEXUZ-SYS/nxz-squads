# Guia de Uso ERPNext — Nxz (Run Núcleo 2026-04-22)

**Autor:** Teo Treinamento (📚)
**Data:** 2026-04-22
**Escopo desta run:** Núcleo — Company, Fiscal Year, Chart of Accounts, 3 Custom Fields em Company.

## Visão geral

```mermaid
flowchart LR
    subgraph Stack ["nxz-erpnext:v16 @ localhost:8090"]
        Nginx[("nginx\nHost: erpnext.localhost")]
        Backend[("frappe/erpnext 16.15.0")]
        DB[("MariaDB local")]
    end

    subgraph Config ["Configuração Nxz"]
        C[("Company\nNxz Sistemas Inteligentes Ltda\nabbr=NXZ · BRL · Brazil")]
        FY[("Fiscal Year 2026")]
        COA[("657 Accounts\nBrasileira - Planilha de Contas")]
        CF[("3 Custom Fields\nnxz_regime_tributario\nnxz_inscricao_estadual\nnxz_inscricao_municipal")]
        WH[("5 Warehouses\nAll Warehouses / Finished Goods /\nGoods In Transit / Stores / WIP")]
        GD[("Global Defaults\ndefault_company=NXZ · BRL · Brazil")]
        C --> FY
        C --> COA
        C --> CF
        C --> WH
        C --> GD
    end

    Nginx --> Backend --> DB
    Backend --- Config
```

**Base URL:** `http://localhost:8090`
**Host header obrigatório:** `Host: erpnext.localhost`
**Apps instalados:** erpnext · crm · lms · builder · payments

**Credenciais API (esta máquina):** `/home/walterfrey/Documentos/code/frappe_docker/nxz/.secrets/Administrator.env`

---

## 👷 Para Admin (AI Team / DevOps)

### Comandos rápidos

```bash
cd /home/walterfrey/Documentos/code/frappe_docker

# Subir stack
./nxz/up.sh

# Status (conteiners)
docker compose --project-name nxz ps

# Smoke test (não precisa auth)
curl -H "Host: erpnext.localhost" http://localhost:8090/api/method/ping
# → {"message":"pong"}

# Derrubar sem perder dados
./nxz/down.sh

# Reset completo (DESTRUTIVO — apaga tudo)
./nxz/reset.sh

# Rotacionar api_key (Administrator ou outro user)
./nxz/gen-api-key.sh Administrator --save
# Grava novo key+secret em nxz/.secrets/Administrator.env
```

### Footguns importantes

1. **Nunca rode `gen-api-key.sh` "pra garantir"** — ele **sempre rotaciona** o secret e invalida tokens em uso. Rodar 1x após `up.sh`/`reset.sh` e nunca mais até precisar de rotação intencional.
2. **Após `reset.sh`+`up.sh` o encryption_key dá drift** — o primeiro `gen-api-key.sh --save` é obrigatório para "carimbar" o secret. Veja `frappe_docker/docs/nxz/troubleshooting.md` (sintoma "Failed to decrypt key").
3. **Host header é obrigatório em 100% das chamadas** — sem ele, nginx devolve 404 ou página default.
4. **Nova descoberta desta run (v16):** stack fresca precisa do `Warehouse Type: Transit` antes do primeiro `POST /api/resource/Company`, senão recebe 417. Pré-seed:
   ```bash
   source /home/walterfrey/Documentos/code/frappe_docker/nxz/.secrets/Administrator.env
   curl -s -X POST "http://localhost:8090/api/resource/Warehouse%20Type" \
        -H "Host: erpnext.localhost" \
        -H "Authorization: token $FRAPPE_API_KEY:$FRAPPE_API_SECRET" \
        -H "Content-Type: application/json" \
        -d '{"name":"Transit"}'
   ```

### Adicionar um novo app

Ver `frappe_docker/docs/nxz/apps-workflow.md`. Em resumo:
1. Editar `nxz/apps.json` adicionando repo e branch.
2. `./nxz/build.sh` (rebuilding image ~3-5min).
3. Stack parada → `./nxz/reset.sh` (destrutivo) ou `docker exec nxz-backend-1 bench --site erpnext.localhost install-app <app>` (não-destrutivo).
4. `./nxz/gen-api-key.sh Administrator --save` (carimbar secret novamente).

### Diagnóstico

```bash
# Ver log do backend
docker logs nxz-backend-1 --tail=200

# Ver log da criação inicial do site
docker logs nxz-create-site-1 --tail=200

# Listar apps instalados no site
docker exec nxz-backend-1 bench --site erpnext.localhost list-apps
```

Consulte também `frappe_docker/docs/nxz/troubleshooting.md`.

---

## 🧑 Para Usuário Final (via UI)

### Login

1. Abra `http://localhost:8090` no navegador.
2. Usuário: `Administrator` (nesta run inicial).
3. Senha: definida no primeiro `up.sh` do ambiente (se não souber, Admin pode resetar via `bench --site erpnext.localhost set-admin-password <nova-senha>`).
4. Após login você verá o **Desk** do ERPNext.

### Ver a Company configurada

- Menu → busque "Company" → clique em **Nxz Sistemas Inteligentes Ltda**.
- Campos preenchidos nesta run:
  - **Nome da Empresa:** Nxz Sistemas Inteligentes Ltda
  - **Abbr:** NXZ
  - **Default Currency:** BRL
  - **Country:** Brazil
  - **Chart of Accounts:** Brasileira - Planilha de Contas
  - **Tax ID:** `00.000.000/0001-00` (placeholder — atualizar quando tiver CNPJ real)
  - **Regime Tributário:** Simples Nacional
  - **Inscrição Estadual:** (vazio — preencher)
  - **Inscrição Municipal:** (vazio — preencher)

### Ver o Plano de Contas

- Menu → Accounting → **Chart of Accounts**.
- 657 Accounts criadas pelo template brasileiro, organizadas em árvore por root type.
- Raízes principais: ATIVO, PASSIVO, CUSTOS DE PRODUÇÃO, RESULTADO LÍQUIDO DO PERÍODO, SUPERÁVIT/DÉFICIT LÍQUIDO DO PERÍODO.

### Atualizar campos da Company pela UI

1. Abrir a Company Nxz no Desk.
2. Clicar em qualquer campo editável e mudar o valor.
3. Botão **Save** (canto superior direito).

### Quick reference desta run

| Ação | Onde |
|---|---|
| Ver Company | Menu lateral → Company → Nxz Sistemas Inteligentes Ltda |
| Ver Plano de Contas | Menu → Accounting → Chart of Accounts |
| Ver Fiscal Year 2026 | Menu → Fiscal Year → 2026 |
| Ver Warehouses | Menu → Stock → Warehouse |
| Alterar senha | Canto superior direito → Profile → Change Password |

---

## 🔌 Para Integrador AI (REST API)

### Credenciais

```bash
# Load env
source /home/walterfrey/Documentos/code/frappe_docker/nxz/.secrets/Administrator.env
# Exporta: FRAPPE_API_KEY, FRAPPE_API_SECRET

# Auxiliares (útil em scripts)
BASE="http://localhost:8090"
HOST="Host: erpnext.localhost"
AUTH="Authorization: token $FRAPPE_API_KEY:$FRAPPE_API_SECRET"
```

### Template de chamada autenticada

```bash
curl -s -H "$HOST" -H "$AUTH" "$BASE/api/method/frappe.auth.get_logged_user"
# → {"message":"Administrator"}
```

### Listar Company

```bash
curl -s -H "$HOST" -H "$AUTH" \
  "$BASE/api/resource/Company?fields=%5B%22name%22%2C%22abbr%22%2C%22default_currency%22%2C%22country%22%5D"
```

### Ler a Company Nxz com todos os campos (incluindo os Custom Fields)

```bash
curl -s -H "$HOST" -H "$AUTH" \
  "$BASE/api/resource/Company/Nxz%20Sistemas%20Inteligentes%20Ltda"
```

### Atualizar tax_id (quando CNPJ real chegar)

```bash
curl -s -X PUT -H "$HOST" -H "$AUTH" -H "Content-Type: application/json" \
  "$BASE/api/resource/Company/Nxz%20Sistemas%20Inteligentes%20Ltda" \
  -d '{"tax_id":"12.345.678/0001-90"}'
```

### Atualizar Inscrições

```bash
curl -s -X PUT -H "$HOST" -H "$AUTH" -H "Content-Type: application/json" \
  "$BASE/api/resource/Company/Nxz%20Sistemas%20Inteligentes%20Ltda" \
  -d '{"nxz_inscricao_estadual":"123.456.789.000","nxz_inscricao_municipal":"12345"}'
```

### Listar o COA criado

```bash
curl -s -H "$HOST" -H "$AUTH" \
  "$BASE/api/resource/Account?filters=%5B%5B%22company%22%2C%22%3D%22%2C%22Nxz%20Sistemas%20Inteligentes%20Ltda%22%5D%5D&fields=%5B%22name%22%2C%22account_name%22%2C%22parent_account%22%2C%22root_type%22%2C%22is_group%22%5D&limit_page_length=500"
```

### Templates COA disponíveis (v16)

⚠️ **Path correto no v16** (difere de v14/v15):

```bash
curl -s -H "$HOST" -H "$AUTH" \
  "$BASE/api/method/erpnext.accounts.doctype.account.chart_of_accounts.chart_of_accounts.get_charts_for_country?country=Brazil&with_standard=true"
# → {"message":["Brasileira - Planilha de Contas","Standard","Standard with Numbers"]}
```

### Criar Fiscal Year adicional

```bash
curl -s -X POST -H "$HOST" -H "$AUTH" -H "Content-Type: application/json" \
  "$BASE/api/resource/Fiscal%20Year" \
  -d '{
    "year": "2027",
    "year_start_date": "2027-01-01",
    "year_end_date": "2027-12-31",
    "companies": [{"company":"Nxz Sistemas Inteligentes Ltda"}]
  }'
```

### Códigos de status e como interpretar

| Code | Significado | Fix |
|---|---|---|
| 200 | OK | — |
| 401 | token inválido/rotacionado | `source .secrets/<user>.env` novamente; se persistir, `gen-api-key.sh <user> --save` |
| 403 | role insuficiente | usar Administrator ou dar role ao user |
| 417 | campo obrigatório faltando / LinkValidationError | ler `_server_messages` na resposta, checar docfields |
| 500 | erro server-side | `docker logs nxz-backend-1 --tail=200` |

### Idempotência (padrão a seguir)

Antes de POST, tentar GET no recurso pelo `name` candidato. Se 200 → já existe, pular. Se 404 → POST.

```bash
HTTP=$(curl -s -o /dev/null -w "%{http_code}" -H "$HOST" -H "$AUTH" \
  "$BASE/api/resource/Company/Nxz%20Sistemas%20Inteligentes%20Ltda")
[ "$HTTP" = "200" ] && echo "exists" || echo "create via POST"
```

### Delay entre chamadas

Rule of thumb: **300ms entre POSTs** em dev local (MariaDB sem tuning). Para consultas em série, pode ignorar.

---

## Automações ativas nesta run

| Automação | Escopo |
|---|---|
| Auto-criação de Warehouses pela Company | Sim — 5 Warehouses criados automaticamente ao postar Company |
| Auto-criação do COA | Sim — 657 Accounts criadas pelo template `Brasileira - Planilha de Contas` |
| Webhooks de saída | **Nenhum nesta run** (Layer 7 fora de escopo) |
| Server Scripts | **Nenhum nesta run** (Layer 6 fora de escopo) |
| Workflows | **Nenhum nesta run** (Layer 6 fora de escopo) |
| Custom Doctypes | **Nenhum nesta run** (Layer 5 reduzida a Custom Fields) |

## FAQ

### Admin

1. **Minha api_key parou de funcionar (401).**
   R: Secret foi rotacionado por algum motivo (ou alguém rodou `gen-api-key.sh`). Rode uma vez `./nxz/gen-api-key.sh Administrator --save` e `source nxz/.secrets/Administrator.env`.

2. **A porta 8080 está ocupada.**
   R: Edite `nxz/.env` → `HTTP_PUBLISH_PORT=<livre>` (nesta máquina já está em 8090) → `./nxz/down.sh` + `./nxz/up.sh`.

3. **Quero criar um usuário AI Team em vez de usar Administrator.**
   R: Próxima run — basta rodar `/opensquad run nxz-erpnext-setup` e responder `email@nxz.ai` no checkpoint Step 01. Squad cria User + rola `gen-api-key.sh email@nxz.ai --save`.

### Usuário Final

1. **Erro "mandatory fields missing" ao criar Customer.**
   R: Preencha Customer Group (use `All Customer Groups` como fallback). No fluxo Nxz, recomendado criar Customer Groups específicos em run futura (Master Data).

2. **Não vejo Regime Tributário no form da Company.**
   R: Role até a seção de impostos — o campo aparece logo após `Tax ID`. Se não aparecer, pode ser cache do navegador — Ctrl+Shift+R.

3. **Como mudo o CNPJ da Company?**
   R: Abra a Company Nxz, edite o campo `Tax ID` (label "Tax ID" no ERPNext mas serve como CNPJ), salve.

### Integrador AI

1. **Como filtrar Accounts pela Company?**
   R: `?filters=[["company","=","Nxz Sistemas Inteligentes Ltda"]]` — URL-encode o JSON.

2. **Por que um POST em Company cai com 417 sobre Warehouse Type: Transit?**
   R: Bug de bootstrap do v16. Pré-seed `Warehouse Type` com `{"name":"Transit"}` antes do POST da Company. Workaround já incorporado à skill desta squad em runs futuras.

3. **O campo `Global Defaults.current_fiscal_year` existe no v16?**
   R: **Não.** Em versões antigas existia, mas foi removido no v16. O Fiscal Year "corrente" é inferido implicitamente pela data atual dentro de `year_start_date`↔`year_end_date`. Não tente setá-lo explicitamente.

## Próximos passos recomendados

1. Atualizar `Company.tax_id` com o CNPJ real quando disponível.
2. Preencher `nxz_inscricao_estadual` e `nxz_inscricao_municipal`.
3. Próxima run (scope 2 — Núcleo + Master Data):
   - UOMs customizadas (Porção, Kit, Dose)
   - Item Groups (Matéria-prima, Revenda, Serviço Nxz)
   - Customer Groups (FS Small, FS Enterprise, Franquia)
   - Supplier Groups (Gateway, Hardware, Infra)
   - Items iniciais (NXZ ERP Mensal, NXZ Go, NXZ KDS, NXZ Delivery)
4. Monitorar lançamento de `erpnext_fiscal_br` v16 no GitHub (repo `brunoobueno/erpnext_fiscal_br`) — caminho mais provável para CNPJ validation + NFe em próximos 3-6 meses.
5. Atualizar a skill `erpnext-integration` com os dois findings desta run (Warehouse Type: Transit seed + remoção do `current_fiscal_year` no v16).
