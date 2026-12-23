# Precifica Pro

Calculadora de precificação de produtos e serviços. Projeto independente, hospedado pelo GitHub Pages.

## Publicar no GitHub Pages

1. Abra **Settings → Pages** neste repositório.
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha a branch **main** e a pasta **/ (root)**.
4. Clique em **Save** e aguarde a publicação. O GitHub mostrará o endereço do site nesta mesma tela.

O repositório está público, condição necessária para usar GitHub Pages no plano gratuito.

## Recursos da primeira versão

- Interface adaptável para computador e celular.
- Precificação de produtos e serviços.
- Materiais, mão de obra, outros custos e despesas fixas unitárias.
- Impostos, comissões e taxas sobre a venda.
- Margem de lucro, preço sugerido, markup e lucro por lote.
- Histórico local no navegador e exportação CSV.

## Fórmula

`Preço = Custo unitário ÷ [1 − (Taxas + Margem) / 100]`

Taxas e margem são percentuais do preço de venda final. Custos são informados por unidade.

## Limitação desta versão

Não há banco de dados nem autenticação nesta versão. O histórico fica no armazenamento local do navegador e não sincroniza entre dispositivos. Não armazene informações confidenciais. A próxima etapa pode incluir backend, contas de usuário e sincronização em nuvem.
