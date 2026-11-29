---
task: "Pré-flight Coda MCP"
order: 1
input: |
  - config: Output do checkpoint 01 (Doc-alvo + escopo)
output: |
  - preflight_result: Resultado do whoami + URI do Doc-alvo (existente ou criado neste pré-flight)
---

# Pré-flight Coda MCP

Verifica autenticação Coda (`whoami`) e identifica/confirma o Doc-alvo onde
toda a configuração será materializada. Bloqueia execução se autenticação
falhar ou Doc-alvo não puder ser determinado.

## Process

1. Chamar `mcp__claude_ai_Coda__whoami` — confirmar usuário autenticado e workspace.
2. Ler `output/config.md` (checkpoint 01) para entender:
   - Doc-alvo: criar novo OU usar existente (URL informada pelo usuário).
3. Se Doc existente: chamar `mcp__claude_ai_Coda__url_convert` com `action: "decode"` para obter `docUri`.
4. Se Doc novo: anotar que `document_create` será chamado na task 2 (não criar ainda no pré-flight).
5. Registrar resultado em `preflight_result` (será incorporado ao configuration-log).

## Output Format

```yaml
preflight:
  timestamp: "ISO 8601"
  whoami:
    status: ok | fail
    user: "{email}"
    workspace: "{workspace name}"
  doc_target:
    mode: "create-new" | "use-existing"
    docUri: "coda://docs/... (se existente)"
    name: "Backoffice Nexuz"
  blockers: []
```

## Output Example

```yaml
preflight:
  timestamp: "2026-05-15T14:25:00Z"
  whoami:
    status: ok
    user: "nexuz@nexuz.com.br"
    workspace: "Nexuz"
  doc_target:
    mode: "create-new"
    docUri: null   # será preenchido após document_create na task 2
    name: "Backoffice Nexuz"
  blockers: []
```

Cenário alternativo (Doc existente):

```yaml
preflight:
  timestamp: "2026-05-15T14:25:00Z"
  whoami:
    status: ok
    user: "nexuz@nexuz.com.br"
    workspace: "Nexuz"
  doc_target:
    mode: "use-existing"
    docUri: "coda://docs/abc123"
    name: "Backoffice Nexuz (existente)"
  blockers: []
```

## Quality Criteria

- [ ] `whoami` foi chamado ANTES de qualquer outra operação.
- [ ] Usuário autenticado e workspace identificado.
- [ ] Doc-alvo determinado (mode + docUri se existente).
- [ ] Resultado serializado em YAML.

## Veto Conditions

Reject and redo if ANY are true:
1. `whoami` retornou erro de autenticação.
2. Doc-alvo não pôde ser determinado (mode não definido).
3. Qualquer create foi chamado durante o pré-flight.
