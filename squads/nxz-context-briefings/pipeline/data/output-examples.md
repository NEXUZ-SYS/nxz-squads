# Output Examples — nxz Context Briefings

## Exemplo: Secao de Modulo de Produto (NXZ ERP — Modulo de Compras & Estoque)

```markdown
## Compras & Estoque

### Visao Geral
O modulo de Compras & Estoque do NXZ ERP centraliza todo o ciclo de abastecimento
do estabelecimento: desde a requisicao de insumos ate o controle de niveis de estoque
em tempo real. Integra-se diretamente com os modulos de Producao e Financeiro para
garantir visibilidade completa da cadeia de suprimentos.

### Funcionalidades Principais
- **Requisicoes automaticas**: Gera pedidos de compra automaticamente quando o estoque
  atinge o nivel minimo configurado por produto
- **Gestao de fornecedores**: Cadastro completo com historico de compras, prazos e
  avaliacao de desempenho
- **Recebimento e conferencia**: Registro de entrada com conferencia contra pedido
  de compra, identificando divergencias
- **Controle de validade**: Alertas automaticos para produtos proximos ao vencimento,
  com regra FIFO (primeiro a entrar, primeiro a sair)
- **Inventario**: Contagem periodica com ajustes automaticos e relatorio de divergencias
- **Multi-unidade**: Visibilidade de estoque consolidada para redes com multiplas lojas

### Problemas Resolvidos
- **Rupturas de estoque**: Alertas proativos eliminam situacoes onde o cliente pede
  um item indisponivel
- **Desperdicio por vencimento**: Controle FIFO e alertas reduzem perdas de insumos
  pereciveis
- **Compras sem controle**: Historico centralizado permite negociar melhores condicoes
  com fornecedores

### Personas que Utilizam
- **Gerente de Operacao**: Monitora niveis de estoque, aprova requisicoes, analisa
  relatorios de consumo
- **Proprietario**: Visualiza custos de insumos consolidados, compara fornecedores,
  avalia margens

### Integracao
- **Producao**: Consumo automatico de insumos ao registrar producao
- **Financeiro**: Contas a pagar geradas automaticamente a partir de pedidos de compra
- **PDV**: Alertas de disponibilidade em tempo real no ponto de venda
```

## Exemplo: Secao de Persona (Gerente de Operacao)

```markdown
### Gerente de Operacao

**Perfil Geral**
- **Quem e**: Supervisor direto de equipes, responsavel pelo desempenho diario
  do estabelecimento
- **Contexto**: Coordena operacional, estoque, financas basicas e comunicacao entre
  setores (cozinha, caixa, salao)
- **Faixa etaria tipica**: 28-45 anos, experiencia previa em gestao de equipes no setor FS

**Necessidades & Dores**
- **Visao em tempo real**: Precisa acompanhar vendas, estoque e pedidos em cada canal
  (presencial, autoatendimento, delivery) sem depender de relatorios manuais
- **Comunicacao eficiente**: Alinhar promocoes, mudancas de cardapio e atualizacoes
  do sistema com a equipe de forma rapida
- **Facilidade de implantacao**: Nao pode parar a operacao para treinar a equipe em
  um sistema complexo

**Objetivos**
- Manter operacoes fluidas com tempo minimo de espera para o cliente
- Controlar ticket medio, custo de insumos e tempo de preparo
- Garantir adocao rapida dos sistemas pela equipe

**Solucoes nxz**
- **NXZ ERP**: Dashboards com indicadores-chave (vendas, fluxo de caixa, estoque)
- **NXZ KDS**: Visibilidade do status de pedidos na cozinha em tempo real
- **Relatorios automaticos**: Alertas sobre produtos com pouca saida, metas de venda

**Conexao com Outras Personas**
- Supervisiona Operador de Caixa e Garcom no dia a dia
- Reporta ao Proprietario com dados consolidados
- Recebe feedback indireto do Cliente Consumidor via metricas de satisfacao
```
