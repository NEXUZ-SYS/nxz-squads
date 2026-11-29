---
task: "Identificar gaps"
order: 2
input: |
  - consolidated_inventory_partial: Inventário inicial com Vendas + Relacionamento (output da task 1)
output: |
  - gaps_report: Lista dos 4 departamentos sem mapeamento + lacunas em Vendas/Relacionamento
---

# Identificar gaps

Compara o inventário inicial com os 6 departamentos esperados da Nexuz e produz
relatório de gaps: quais departamentos estão ausentes e o que falta nos que já
têm doc.

## Process

1. Comparar o inventário parcial (Vendas + Relacionamento) com os 6 departamentos esperados: Vendas, Relacionamento, Marketing, Financeiro, Desenvolvimento, Suporte.
2. Listar os 4 departamentos sem mapeamento (esperados: Marketing, Financeiro, Desenvolvimento, Suporte).
3. Para cada departamento já mapeado, listar lacunas remanescentes:
   - DRIs individuais não nomeados
   - Métricas operacionais soltas (sem responsável)
   - Ciclos não declarados
   - Processos incompletos (sem dono ou sem KPI)
4. Para cada departamento ausente, preparar **pacote de descoberta** com 3-4 perguntas focadas (nunca mais):
   - Quais são os 2-3 processos principais?
   - Quais OKRs/metas em vigor?
   - Quem é o líder/DRI principal?
   - Quais métricas-chave o departamento acompanha?
5. Salvar em formato de relatório (não confundir com o inventário final).

## Output Format

```markdown
# Relatório de Gaps — Backoffice Nexuz

## Departamentos ausentes (4)
- {Dept 1}: pacote de descoberta preparado ({N} perguntas)
- {Dept 2}: ...

## Lacunas em departamentos mapeados
### {Dept mapeado 1}
- {gap 1}
- {gap 2}

## Pacote de descoberta — {Dept ausente 1}
1. {Pergunta 1}
   - Opção A: ...
   - Opção B: ...
   - Opção C: ...
2. {Pergunta 2}
```

## Output Example

```markdown
# Relatório de Gaps — Backoffice Nexuz

## Departamentos ausentes (4)
- Marketing: pacote de descoberta preparado (4 perguntas)
- Financeiro: pacote de descoberta preparado (4 perguntas)
- Desenvolvimento: pacote de descoberta preparado (4 perguntas)
- Suporte: pacote de descoberta preparado (4 perguntas)

## Lacunas em departamentos mapeados

### Vendas (alta confiança via PDD, mas com lacunas)
- DRIs individuais por KR não nomeados
- Valores numéricos dos KRs (X, Y, Z) não definidos
- Handoff Marketing → Vendas não detalhado (depende de Marketing ser mapeado)

### Relacionamento (alta confiança via docs)
- Métrica de NPS pós-onboarding não tem dono nomeado
- Ciclo de check-in trimestral mencionado mas não formalizado

## Pacote de descoberta — Marketing

1. Quais são os 2-3 processos principais do Marketing?
   - Opção A: Geração de demanda (inbound), conteúdo, eventos
   - Opção B: Mídia paga, SEO/SEM, parcerias
   - Opção C: Outro (descrever)

2. Quais OKRs ou metas Marketing acompanha hoje?
   - Opção A: MQLs gerados, custo por lead, taxa MQL→SQL
   - Opção B: Tráfego orgânico, leads inbound, conversão de eventos
   - Opção C: Outro (descrever)

3. Quem é o líder/DRI principal do Marketing?
   - (Resposta livre — nome)

4. Quais métricas-chave Marketing acompanha mensalmente?
   - Opção A: MQLs, CAC, CPL
   - Opção B: Tráfego, engajamento, conversão
   - Opção C: Outro (descrever)
```

## Quality Criteria

- [ ] Exatamente 4 departamentos ausentes listados (Marketing, Financeiro, Desenvolvimento, Suporte).
- [ ] Cada departamento ausente tem pacote com **3-4 perguntas** (nunca mais).
- [ ] Cada pergunta tem **2-4 opções** + opção "Outro (descrever)" para resposta livre.
- [ ] Lacunas em Vendas/Relacionamento listadas explicitamente.

## Veto Conditions

Reject and redo if ANY are true:
1. Pacote de descoberta com mais de 4 perguntas para algum departamento.
2. Departamento ausente sem pacote de descoberta.
3. Perguntas sem opções pré-formatadas (impossibilita `AskUserQuestion` em batch).
