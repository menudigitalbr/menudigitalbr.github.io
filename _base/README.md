# Motor compartilhado (`_base/`)

Este diretório guarda o CSS e JS compartilhados **apenas para as novas vitrines por nicho** (`Hamburgueria`, `Açaí`, `Salgados` e futuras).
Os cardápios originais **`cardapio/` (Doce Exemplo)** e **`cardapio-premium/` (Doce Premium)** continuam 100% independentes e intactos.

## Como funciona

- `simples.css` / `simples.js` — motor do modelo **Simples** (já com header sticky visível, contagem real de unidades, antecedência dinâmica, forma de pagamento + troco, validação inline e botão fixo no modal mobile).
- `premium.css` / `premium.js` / `qrcode.js` — motor do modelo **Premium** (já com antecedência preservada, WhatsApp completo, busca + filtro visível, upsell sem sobreposição, cliques rápidos nas abas e barra flutuante sem cobrir controles).
- `modelos/` — arquivos `config.js` pré-configurados com **exatamente os mesmos nomes de imagem** dos lotes de prompts no Google Drive:
  - `modelos/hamburgueria/config.js` → motor **Premium** (`id: 'hamburgueria-demo'`)
  - `modelos/acai/config.js` → motor **Premium** (`id: 'acai-demo'`)
  - `modelos/salgados/config.js` → motor **Simples** (`id: 'salgados-demo'`)

## Como ativar um nicho quando as imagens ficarem prontas

1. Recorte as imagens geradas no Gemini (`01 Nano banana/` no Drive) com `rembg` (`isnet-general-use`), normalize a margem e exporte como `.webp` dentro de `<nicho>/img/`.
2. Copie `modelos/<nicho>/config.js` para `<nicho>/config.js`.
3. Crie `<nicho>/index.html` usando o HTML base correspondente (apontando para `../_base/simples.css` + `../_base/simples.js`, ou `../_base/premium.css` + `../_base/qrcode.js` + `../_base/premium.js`).
4. Nos nichos **Premium**, copie `cardapio-premium/acompanhar/` e `cardapio-premium/painel/` para `<nicho>/` (eles já leem o `../config.js` da própria pasta e usam o `id` único da loja).
5. Teste em `390×844`, `1280×800`, `1440×900` e `1900px` antes de publicar.
