# Lojas-modelo por tamanho de estoque

| Pasta | Para quem | Como o cliente navega |
|---|---|---|
| `catalogo-compacto/` | até 40 produtos | um produto grande por vez: categoria, produto, opção, adicionar |
| `catalogo-medio/` | 40 a 150 produtos | mais pedidos no topo e lista rápida por categoria |
| `catalogo-grande/` | mais de 150 produtos | busca primeiro, filtros, lista pronta e kits |

As três usam a base desta pasta:

- `base.js`: nome da loja (`?loja=`), logo que nunca corta, busca que aceita erro e plural, botão Voltar do celular, dias úteis com feriado, Pix de exemplo e copiar. Um conserto aqui vale para as três.
- `mini/`: fotos de 400 px para cards e listas. As originais (1000 px) só entram na imagem grande.
- `fontes/`: Plus Jakarta Sans, usada nos títulos da Loja Grande.

## Montar a loja de um cliente

1. Copie a pasta do modelo e a `catalogo-comum/` para o projeto do cliente, lado a lado.
2. Troque só o `data.js`: nome, bairros, frete, prazos, cupom, categorias e produtos (cada arquivo começa com a explicação dos campos).
3. Troque o WhatsApp em `base.js` (`MD.whats` e `MD.whatsFmt`) e, na Compacta, também no `data.js`.
4. Dê outro nome à chave do carrinho (`cat-...-cart`), para não misturar com a prévia.
5. Para cada foto nova `nome.webp`, gere a versão leve com o mesmo nome em `mini/` (400 x 400, WebP, qualidade 80).
6. Pix real: troque `MD.pixExemplo`, que nenhum banco aceita de propósito, por um código com a chave do cliente. Veja `grupomult/comum/pix.js`.
7. Tire a faixa "Prévia · preços ilustrativos", o final "(Prévia · preços ilustrativos)" da mensagem e o `noindex`. Refaça a imagem de prévia do link (1200 x 630, com o principal no quadrado do meio).

## Ao mudar

- Mudou `base.js`, `data.js`, `app.js` ou `styles.css`: aumente o `?v=` no `index.html` de quem usa.
- A opção tem de fazer sentido para aquele produto (tamanho em luva, cor em mochila, volume em líquido). Nunca gerar opções automaticamente.
- Contagens são de produtos, não de opções.
- Conferir em 360x740, 390x844 e 1440x900.
