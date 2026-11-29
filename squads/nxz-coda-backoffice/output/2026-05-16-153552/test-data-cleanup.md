# Test Data — Cleanup Guide — Coda Backoffice Nexuz

> Doc Coda: https://coda.io/d/_dpBbkmJdY6o
> Dados de teste gerados em: 2026-05-16
> Objetivo: validar as 22 views com dados realistas. **Tudo descartável.**

## O que foi inserido (53 linhas — todas marcadas)

Todas as linhas de teste têm o prefixo **`[TESTE]`** na coluna de exibição
(Comentário, no caso de Check-ins, pois a coluna de exibição é a Data).

| Tabela | Tabela URI | Linhas | Marcador |
|---|---|---|---|
| Objectives | `coda://docs/pBbkmJdY6o/tables/grid-sSxwxFPMw3` | 6 | `[TESTE]` no Título |
| Key Results | `coda://docs/pBbkmJdY6o/tables/grid-7Dr9Fkoa4t` | 14 | `[TESTE]` no Título |
| Initiatives | `coda://docs/pBbkmJdY6o/tables/grid-9L8aVtMDmw` | 7 | `[TESTE]` no Título |
| Tarefas | `coda://docs/pBbkmJdY6o/tables/grid-GnXmj6GVgV` | 10 | `[TESTE]` no Título |
| Métricas | `coda://docs/pBbkmJdY6o/tables/grid-YSOGaFZONr` | 8 | `[TESTE]` no Nome |
| Check-ins | `coda://docs/pBbkmJdY6o/tables/grid-GKxROSLe5D` | 8 | `[TESTE]` no Comentário |

Cobertura: dados nos 5 departamentos, status variados (No Caminho / Em Risco /
Fora do Caminho; Saudável / Atenção / Crítico; Não iniciada / Em andamento /
Concluída / Bloqueada; A fazer / Fazendo / Feito), KRs de Suporte marcados em
`Sub-processo`, e check-ins ligados a KRs e Métricas.

## Como limpar (voltar as tabelas a vazias)

As 6 tabelas operacionais **estavam vazias** antes deste teste — portanto
**todas as linhas delas são dados de teste**. A limpeza é simples:

### Opção A — via MCP Coda (recomendada)
Para cada uma das 6 tabelas acima, chamar `table_rows_delete` com
`data.action = "delete_all"` e o `uri` da tabela. Exemplo:
`table_rows_delete(uri="coda://docs/pBbkmJdY6o/tables/grid-sSxwxFPMw3", data={"action":"delete_all"})`

### Opção B — manual no Coda web
Em cada subpage da Database, selecionar todas as linhas e excluir. As linhas
`[TESTE]` são fáceis de identificar visualmente.

> **Importante:** as 6 subpages operacionais da Database estão **destravadas**
> (restrição = Default) para permitir tanto a inserção quanto a futura exclusão
> deste teste. As 3 lookups (Departamentos, Pessoas, Ciclos) continuam travadas.

## Depois da limpeza — re-travar a Database

Para devolver o Doc ao estado configurado, re-travar as 6 subpages
operacionais (Objectives, Key Results, Initiatives, Tarefas, Métricas,
Check-ins): em cada uma, **Page options → Restrictions → Change → Read only**.
(As 3 lookups já estão travadas.)

## NÃO apagar — mudanças permanentes (não são dados de teste)

Estas alterações de estrutura foram feitas fora do escopo do teste e devem
**permanecer**:
- Coluna **Sub-processo** em Key Results (`c-kwUIu9TfYR`) — criada no refino da view "Suporte".
- Coluna **Descrição** em Objectives (`c-U4k0iDjs5p`) — recriada como texto (a original foi corrompida pela auto-detecção de tipo do Coda).
- Fórmula de **Objectives.Status** (`c-W_FdNOhAZX`) — corrigida de `If()` multi-ramo para `SwitchIf()` (o `If` multi-ramo do Coda não computava).

## Nota técnica — auto-detecção de tipo do Coda

Inserções em lote (`table_rows_manage` add com várias linhas) onde uma coluna
recebe valores majoritariamente repetidos fazem o Coda **converter a coluna
para Select** automaticamente. Por isso os dados de teste foram inseridos
**uma linha por chamada**. Se for repovoar via MCP no futuro, manter inserções
de 1 linha por vez OU garantir variação de valores por coluna no lote.
