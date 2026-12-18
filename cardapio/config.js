// Configuração do cardápio de demonstração. Para outro tipo de negócio (açaí, salgados, churrasco...),
// copie a pasta, troque as imagens em img/ e edite só este arquivo.
window.CARDAPIO = {
  id: 'doceria',
  nome: 'Doce Exemplo',            // nome padrão; ?loja=Nome no link troca no topo, no rodapé e na mensagem
  subtitulo: 'Doceria',           // aparece embaixo do nome padrão
  subtituloLoja: 'Cardápio digital', // aparece embaixo quando o nome vem pelo link
  whatsapp: '5562994024674',      // pedidos de teste vão para o Renato
  saudacao: 'Olá, {loja}! Quero fazer um pedido:',
  cores: {
    destaque: '#B14A5C',  // nome no topo e palavra grande
    titulo: '#7A3B32',    // título do produto e botões
    tinta: '#3E2419',     // texto
    suave: '#FFF8F2',     // texto sobre botões
    creme: '#FBF0E4',     // fundo da vitrine
    chocolate: '#2B1A12', // fundo das seções finais
    acento: '#F2B3A6',    // detalhes nas seções escuras e nome no rodapé
    bolinha: '#E2B476',   // bolinhas da faixa ondulada
    tituloVitrine: '#B14A5C'
  },
  textos: {
    aviso: ['Prévia de cardápio, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o WhatsApp do Renato.'],
    avisoLoja: ['Prévia para {loja}, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o WhatsApp do Renato.'],
    vitrine: 'Toque num produto para ver de perto e montar seu pedido.',
    frase: 'Bolos, fatias, doces no copo, brownies e cookies.',
    fraseSub: 'Escolha, monte seu pedido e envie direto no WhatsApp.',
    rodape: 'FAÇA SEU PEDIDO',
    fim: 'Pedido enviado pelo WhatsApp, já com itens, total, nome, data e forma de pagamento.'
  },
  regras: [
    ['Como pedir', 'Escolha o produto, a opção e a quantidade. O pedido chega pronto no WhatsApp, já somado.'],
    ['Encomendas', 'Bolos inteiros e tortas com 2 dias de antecedência. Fatias, copos e brownies a pronta entrega.'],
    ['Cancelamento', 'Encomendas podem ser alteradas ou canceladas até 1 dia antes da data combinada.']
  ],
  // Bloco de informações da loja (valores de exemplo)
  infos: [
    ['Horário', 'Terça a sábado, das 9h às 18h.'],
    ['Pagamento', 'Pix, cartão de crédito e débito ou dinheiro.'],
    ['Entrega', 'Entregamos na região, com taxa conforme o bairro. Ou retire na loja.']
  ],
  // url vazio: o botão mostra a dica em vez de abrir um perfil
  instagram: { usuario: '@doceexemplo', url: '', dica: 'Aqui entra o Instagram da sua loja.' },
  // No carrinho: data a partir de hoje + forma de receber + formas de pagamento
  pedido: { diasMinimos: 0, retirada: 'Retirar na loja', entrega: 'Entrega', pagamento: ['Pix', 'Cartão de crédito', 'Cartão de débito', 'Dinheiro'] },
  // Seção final para o dono do negócio (sai no rodapé)
  convite: {
    titulo: 'Gostou? Esse pode ser o cardápio da sua doceria.',
    tituloLoja: '{loja}, esse pode ser o seu cardápio.',
    texto: 'Com os seus produtos, os seus preços e o seu WhatsApp. O cliente escolhe pelo celular e o pedido chega pronto, com total, data e forma de entrega.',
    botao: 'Quero um cardápio assim',
    mensagem: 'Oi, Renato! Vi a prévia do cardápio e quero saber mais.',
    mensagemLoja: 'Oi, Renato! Vi a prévia do cardápio com o nome {loja} e quero saber mais.'
  },
  // Cada tela: nome, palavra grande do fundo, escala opcional do produto (0.9 = 10% menor) e itens.
  // destaque: true põe o selo 'Mais pedido' no item.
  // (antes: nome, palavra grande do fundo e itens. img = arquivo em img/ (sem .webp); fundo = cor do "mundo".
  telas: [
    { id: 'bolos', nome: 'Bolos', palavra: 'BOLOS', itens: [
      { nome: 'Bolo de cenoura com chocolate', destaque: true, antecedencia: 2, rotulo: 'Cenoura com chocolate', preco: 49, img: 'bolo-cenoura-chocolate', fundo: '#F3CBA8', desc: 'Massa de cenoura fofinha com cobertura cremosa de chocolate e granulado. Inteiro, serve até 10 pessoas.' },
      { nome: 'Bolo Matilda', rotulo: 'Matilda', preco: 22, img: 'bolo-matilda', fundo: '#DDBBA2', desc: 'Massa de chocolate, recheio de brigadeiro meio amargo e calda de chocolate por cima. Cerca de 250 g.' },
      { nome: 'Bolo nuvem', rotulo: 'Nuvem', preco: 22, img: 'bolo-nuvem', fundo: '#EDE3DA', desc: 'Massa de cacau, recheio de brigadeiro meio amargo e cobertura leve de chantininho. Cerca de 250 g.' },
      { nome: 'Bolo gelado de abacaxi com coco', rotulo: 'Gelado de abacaxi', preco: 16, img: 'bolo-gelado-abacaxi-coco', fundo: '#F4E3A8', desc: 'Massa molhadinha com creme de coco, pedaços de abacaxi e coco ralado. Servido gelado.' }
    ]},
    { id: 'fatias', nome: 'Fatias', palavra: 'FATIAS', itens: [
      { nome: 'Fatia Ferrero', destaque: true, rotulo: 'Ferrero', preco: 26, img: 'fatia-ferrero', fundo: '#DCBFA3', desc: 'Massa de chocolate, brigadeiro meio amargo com crocante de avelã e cobertura de creme de chocolate.' },
      { nome: 'Fatia maracujá com chocolate', rotulo: 'Maracujá com chocolate', preco: 25, img: 'fatia-maracuja-chocolate', fundo: '#F1D594', desc: 'Massa de chocolate, creme de maracujá feito com a fruta e brigadeiro 50% cacau.' },
      { nome: 'Fatia Kinder Bueno', rotulo: 'Kinder Bueno', preco: 27, img: 'fatia-kinder-bueno', fundo: '#E6CDB4', desc: 'Massa de chocolate, creme de ninho com avelã e um pedaço de Kinder Bueno por cima.' },
      { nome: 'Fatia dois amores', rotulo: 'Dois amores', preco: 24, img: 'fatia-dois-amores', fundo: '#E4C9AE', desc: 'Brigadeiro meio amargo e brigadeiro de ninho sobre massa de chocolate.' }
    ]},
    { id: 'copos', nome: 'Doces no copo', palavra: 'NO COPO', escala: 0.9, itens: [
      { nome: 'Copo ninho, Nutella e morango', rotulo: 'Ninho, Nutella e morango', preco: 22, img: 'copo-ninho-nutella-morango', fundo: '#F6CDD3', desc: 'Camadas de brigadeiro de ninho, Nutella e morangos frescos. 300 ml.' },
      { nome: 'Copo brownie com ninho e Nutella', rotulo: 'Brownie com ninho', preco: 22, img: 'copo-brownie-ninho-nutella', fundo: '#E2C6B4', desc: 'Pedaços de brownie, brigadeiro meio amargo, creme de ninho e Nutella. 300 ml.' },
      { nome: 'Copo nuvem de morango', rotulo: 'Nuvem de morango', preco: 20, img: 'copo-nuvem-morango', fundo: '#F7D7DC', desc: 'Mousse de ninho, geleia de morango da casa e chantininho por cima. 300 ml.' }
    ]},
    { id: 'brownies', nome: 'Brownies', palavra: 'BROWNIE', itens: [
      { nome: 'Brownie supreme', destaque: true, rotulo: 'Supreme', preco: 28, img: 'brownie-supreme', fundo: '#F5CACF', desc: 'Dois discos de brownie com brigadeiro de ninho, Nutella e morangos frescos.' },
      { nome: 'Brownie Kinder Bueno', rotulo: 'Kinder Bueno', preco: 22, img: 'brownie-kinder-bueno', fundo: '#EBDAC6', desc: 'Brownie com creme de ninho, Nutella e um pedaço de Kinder Bueno.' },
      { nome: 'Brownie Ferrero', rotulo: 'Ferrero', preco: 22, img: 'brownie-ferrero', fundo: '#DDBC9E', desc: 'Brownie com creme de chocolate, Nutella, crocante de avelã e um bombom Ferrero Rocher.' }
    ]},
    { id: 'cookies', nome: 'Cookies', palavra: 'COOKIES', itens: [
      { nome: 'Cookie red velvet', rotulo: 'Red velvet', preco: 14, img: 'cookie-red-velvet', fundo: '#EDBDBA', desc: 'Massa red velvet com recheio cremoso de chocolate branco.' },
      { nome: 'Ice cookie de doce de leite', rotulo: 'Ice cookie', preco: 20, img: 'ice-cookie', fundo: '#EFD6B8', desc: 'Sorvete de creme com cookie recheado de doce de leite por cima. Aqueça o cookie por 30 segundos.' },
      { nome: 'Torta cookie com Nutella', antecedencia: 2, rotulo: 'Torta cookie inteira', preco: 79, img: 'torta-cookie-nutella', fundo: '#E8CBA6', desc: 'Massa de cookie com gotas de chocolate e recheio generoso de Nutella. Inteira, 8 fatias.' }
    ]}
  ],
  // Produtos da faixa deslizante (no fim da página) e imagem da frase
  faixa: ['bolo-nuvem', 'copo-ninho-nutella-morango', 'fatia-ferrero', 'brownie-supreme', 'cookie-red-velvet', 'copo-nuvem-morango', 'bolo-cenoura-chocolate', 'fatia-maracuja-chocolate', 'brownie-ferrero', 'ice-cookie', 'fatia-kinder-bueno', 'copo-brownie-ninho-nutella'],
  hero: 'hero'
};
