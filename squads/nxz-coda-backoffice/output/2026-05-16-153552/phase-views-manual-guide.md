# Guia de Itens Manuais — Coda Backoffice Nexuz

> Doc Coda: https://coda.io/d/_dpBbkmJdY6o
> Gerado no run 2026-05-16-153552

Estes itens não puderam ser materializados via MCP Coda e precisam de ação manual no Coda web.

## 1. Travar (lock) as 9 subpages da Database — ✅ FEITO (2026-05-16)

Resolvido via Playwright CLI (fallback, já que o MCP do Coda não expõe controle de lock). As 9 subpages da Database — Departamentos, Pessoas, Ciclos, Objectives, Key Results, Initiatives, Tarefas, Métricas, Check-ins — foram configuradas com **Page locking = "Read only"** (Page options → Restrictions → Change → Read only).

A fonte da verdade fica protegida: para alterar uma tabela-base diretamente é preciso destravar a página. O time interage normalmente pelas Views (que ficam em outras páginas, não travadas).

**Como destravar pontualmente, se necessário:** abrir a subpage → ⋯ ou Page options → Restrictions → Change → "Default" / "Full control".

## 2. Refinar a view "Suporte" — ✅ FEITO (2026-05-16)

Resolvido via MCP no run 2026-05-16-153552:
- Adicionada a coluna **Sub-processo** (`c-kwUIu9TfYR`) na tabela Key Results — Select com opções "Suporte" (azul) / "Relacionamento geral" (cinza).
- Filtro da view "Suporte" atualizado para `thisRow.Objective.Departamento.Nome = "Relacionamento" AND thisRow.[Sub-processo] = "Suporte"`.

**Ação pendente do time:** marcar a coluna **Sub-processo** = "Suporte" nos KRs de Relacionamento que pertencem ao atendimento de Suporte (os demais ficam "Relacionamento geral"). A view só mostra o que estiver marcado como "Suporte".

_Opcional:_ adicionar uma 2ª view de Métricas de Suporte na mesma página, caso queira acompanhar KPIs de Suporte separadamente.

## 3. (Nota — não bloqueante) View "Meus KRs"

A view **Meus KRs** (Visões Consolidadas) foi criada com um **filtro pessoal interativo** na coluna DRI. Cada pessoa, ao abrir a view pela primeira vez, seleciona o próprio nome no chip de filtro — o Coda memoriza por usuário. Não é preciso nenhuma ação de configuração; apenas oriente o time a fazer essa seleção inicial.
