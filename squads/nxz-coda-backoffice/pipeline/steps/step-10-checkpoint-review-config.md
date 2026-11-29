---
type: checkpoint
---

# Step 10: Revisar configuração

## Contexto

Carla Coda finalizou a materialização via MCP. O log está em
`squads/nxz-coda-backoffice/output/configuration-log.md`.

Abra o Doc Coda criado (link web no log) e confira visualmente:
- Pages aparecem na hierarquia correta?
- Tabelas têm as colunas esperadas?
- Select options têm as cores certas?
- Views filtram como deveriam?

Itens marcados **Manual required** no log precisam de ação sua (ex: filtro
`User()` na view "Meus KRs"). Você pode fazer agora ou depois.

## Perguntas

> AGUARDE confirmação explícita do usuário; NUNCA pre-fill APROVAR.

### A configuração está OK para avançar para a auditoria automatizada?
1. **AVANÇAR** — Vera Veredito audita via MCP e gera relatório
2. **CORRIGIR PRIMEIRO** — voltar para Carla Coda (re-roda Step 09)
3. **ABANDONAR** — algo crítico que melhor parar aqui

### Quer reportar alguma observação para a auditoria focar?
1. **Não, deixar auditoria fazer varredura completa**
2. **Sim, focar em:** Pages e hierarquia
3. **Sim, focar em:** Tabelas e relations
4. **Sim, focar em:** Views

### Itens Manual required no log: fará agora ou depois?
1. **Faço agora antes da auditoria** (audit verá tudo conforme)
2. **Faço depois** (audit listará como Manual required pendente)
