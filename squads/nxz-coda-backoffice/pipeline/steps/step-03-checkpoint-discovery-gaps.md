---
type: checkpoint
outputFile: squads/nxz-coda-backoffice/output/consolidated-inventory.md
---

# Step 03: Descoberta guiada dos 4 departamentos ausentes

## Contexto

Lara Levantamento entregou o **inventário parcial** com:
- Vendas + Relacionamento já mapeados (alta confiança via PDD/docs).
- 4 departamentos ausentes (Marketing, Financeiro, Desenvolvimento, Suporte) com **pacote de descoberta** pronto (3-4 perguntas focadas por departamento).

Neste checkpoint, vamos passar pelos 4 departamentos ausentes em batch, **um por
vez**. Para cada um, respondemos as 3-4 perguntas pré-formatadas via
`AskUserQuestion`. As respostas alimentam o inventário consolidado final
(`output/consolidated-inventory.md`).

## Perguntas

> AGUARDE confirmação explícita do usuário em cada batch; NUNCA pre-fill APROVAR.
> Cada departamento ausente recebe seu próprio batch de **3-4 perguntas** (nunca mais).

### Batch 1 — Marketing (3-4 perguntas)
As perguntas exatas vêm do pacote preparado pela Lara em `output/consolidated-inventory-partial.md` (seção "Pacote de descoberta — Marketing"). Cada uma tem 2-3 opções + "Outro (descrever)".

### Batch 2 — Financeiro (3-4 perguntas)
Idem, do pacote preparado.

### Batch 3 — Desenvolvimento (3-4 perguntas)
Idem.

### Batch 4 — Suporte (3-4 perguntas)
Idem.

### Confirmação final
Depois das 4 batches:
1. **APROVAR** — inventário consolidado está completo, avançar para checkpoint 04
2. **AJUSTAR** — quero corrigir algo antes de prosseguir

## Output

A resposta consolidada é gravada em
`squads/nxz-coda-backoffice/output/consolidated-inventory.md`
contendo os 6 departamentos completos (2 com confiança alta + 4 com confiança
média). Cada seção tem subseção "Gaps remanescentes" para o design endereçar.
O Step 04 (checkpoint research-focus) lê este arquivo.
