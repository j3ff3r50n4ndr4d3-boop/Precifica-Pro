# Precifica Pro — versão 2.0

Sistema independente de formação de preços para produtos e serviços, em português e com valores em reais (R$). Responsivo para desktop e celular e publicável no GitHub Pages.

## Recursos
- Calculadora de preço com materiais, mão de obra, outros custos e despesas fixas.
- Impostos, comissão, taxas, margem desejada, markup e lucro por lote.
- Cadastro, edição, pesquisa e exclusão de produtos e serviços.
- Base de custos e insumos com fornecedor, categoria, unidade e preço.
- Histórico de precificações.
- Painel com indicadores e relatórios gerenciais.
- Exportação CSV e impressão.

## Publicar
No GitHub, abra **Settings → Pages**, selecione **Deploy from a branch**, escolha **main** e **/(root)** e salve.

## Fórmula
Preço = custo unitário ÷ [1 − (impostos + comissão + taxas + margem) / 100].

Os percentuais são calculados sobre o preço de venda final. Os custos informados são por unidade.

## Armazenamento
Esta versão não possui autenticação nem banco de dados remoto. Produtos, insumos e histórico ficam no armazenamento local do navegador e não sincronizam entre dispositivos. Limpar os dados do navegador pode apagar os registros; exporte o histórico CSV regularmente. Não armazene informações confidenciais.
