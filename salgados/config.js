// Configuração do cardápio de demonstração — Salgaderia (motor Simples em ../_base/).
// As imagens em img/ seguem exatamente os nomes dos lotes no Drive (03 Salgados).
window.CARDAPIO = {
  id: 'salgados-demo',
  nome: 'Sabor Exemplo',
  subtitulo: 'Salgaderia',
  subtituloLoja: 'Cardápio digital',
  whatsapp: '5562994024674',
  saudacao: 'Olá, {loja}! Quero fazer um pedido:',
  cores: {
    destaque: '#B84A24',
    titulo: '#6E2C14',
    tinta: '#2E1D14',
    suave: '#FFF8F0',
    creme: '#FBF2E4',
    chocolate: '#24160F',
    acento: '#E8B85C',
    bolinha: '#D98C36',
    tituloVitrine: '#B84A24'
  },
  textos: {
    aviso: ['Prévia de cardápio para salgaderia, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o WhatsApp do Renato.'],
    avisoLoja: ['Prévia para {loja}, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o WhatsApp do Renato.'],
    vitrine: 'Toque em uma categoria para ver de perto e montar seu pedido.',
    frase: 'Fritos na hora, assados, empadas, kits festa e congelados.',
    fraseSub: 'Escolha, monte seu pedido e envie pronto no WhatsApp.',
    rodape: 'FAÇA SEU PEDIDO',
    fim: 'Pedido enviado pelo WhatsApp, já com itens, total, nome, data e forma de pagamento.'
  },
  regras: [
    ['Como pedir', 'Escolha os salgados ou kits, a quantidade e a forma de pagamento. O pedido chega pronto no WhatsApp.'],
    ['Encomendas', 'Kits festa de 100 e 200 unidades precisam de 1 a 2 dias de antecedência. Demais itens a pronta entrega.'],
    ['Cancelamento', 'Encomendas podem ser alteradas ou canceladas até 1 dia antes da data combinada.']
  ],
  infos: [
    ['Horário', 'Segunda a sábado, das 8h às 19h.'],
    ['Pagamento', 'Pix, cartão de crédito e débito ou dinheiro.'],
    ['Entrega', 'Entregamos na região, com taxa conforme o bairro. Ou retire na loja.']
  ],
  instagram: { usuario: '@saborexemplo', url: '', dica: 'Aqui entra o Instagram da sua salgaderia.' },
  pedido: { diasMinimos: 0, retirada: 'Retirar na loja', entrega: 'Entrega', pagamento: ['Pix', 'Cartão de crédito', 'Cartão de débito', 'Dinheiro'] },
  convite: {
    titulo: 'Gostou? Esse pode ser o cardápio da sua salgaderia.',
    tituloLoja: '{loja}, esse pode ser o seu cardápio.',
    texto: 'Com os seus salgados, kits festa, preços e WhatsApp. O cliente escolhe pelo celular e o pedido chega pronto, já somado.',
    botao: 'Quero um cardápio assim',
    mensagem: 'Oi, Renato! Vi a prévia do cardápio de salgados e quero saber mais.',
    mensagemLoja: 'Oi, Renato! Vi a prévia de salgados com o nome {loja} e quero saber mais.'
  },
  telas: [
    { id: 'fritos', nome: 'Fritos', palavra: 'FRITOS', itens: [
      { nome: 'Coxinha de frango com catupiry', destaque: true, rotulo: 'Coxinha', preco: 38, tam: '25 un.', img: 'coxinha-frango-catupiry', fundo: '#F4D6A8', desc: 'Massa levinha e crocante recheada com frango desfiado temperado e requeijão cremoso.' },
      { nome: 'Bolinha de queijo', rotulo: 'Bolinha de queijo', preco: 36, tam: '25 un.', img: 'bolinha-queijo', fundo: '#F5E0A8', desc: 'Empanada douradinha com queijo mussarela que derrete na mordida.' },
      { nome: 'Kibe recheado', rotulo: 'Kibe recheado', preco: 40, tam: '25 un.', img: 'kibe-recheado', fundo: '#E4C6AA', desc: 'Kibe artesanal bem temperado com hortelã e recheio cremoso de requeijão.' },
      { nome: 'Risole de presunto e queijo', rotulo: 'Risole', preco: 36, tam: '25 un.', img: 'risole-presunto-queijo', fundo: '#F0D4B2', desc: 'Meia-lua empanada com presunto e queijo derretido.' }
    ]},
    { id: 'assados', nome: 'Assados', palavra: 'ASSADOS', itens: [
      { nome: 'Empada de frango', destaque: true, rotulo: 'Empada de frango', preco: 44, tam: '25 un.', img: 'empada-frango', fundo: '#F3DAA8', desc: 'Massa podre que desmancha na boca com recheio cremoso de frango e azeitona.' },
      { nome: 'Esfiha de carne', rotulo: 'Esfiha', preco: 42, tam: '25 un.', img: 'esfiha-carne', fundo: '#E8C8A8', desc: 'Massa fofinha assada com carne moída temperada, tomate e hortelã.' },
      { nome: 'Enroladinho de salsicha', rotulo: 'Enroladinho', preco: 38, tam: '25 un.', img: 'enroladinho-salsicha', fundo: '#F2D2B0', desc: 'Massa leve dourada polvilhada com gergelim claro.' }
    ]},
    { id: 'empadas', nome: 'Empadas especiais', palavra: 'EMPADAS', itens: [
      { nome: 'Empada de camarão', rotulo: 'Camarão', preco: 58, tam: '15 un.', img: 'empada-camarao', fundo: '#F5CEB2', desc: 'Creme rico com camarões temperados e cheiro-verde fresco.' },
      { nome: 'Empada de palmito', rotulo: 'Palmito', preco: 48, tam: '15 un.', img: 'empada-palmito', fundo: '#ECE6C6', desc: 'Recheio cremoso de palmito picado com salsinha e azeitona.' },
      { nome: 'Pastel de forno de carne', rotulo: 'Pastel de forno', preco: 46, tam: '15 un.', img: 'pastel-forno-carne', fundo: '#EED4B0', desc: 'Massa assada com gergelim e recheio bem temperado de carne.' }
    ]},
    { id: 'kits', nome: 'Kits festa', palavra: 'KITS', itens: [
      { nome: 'Kit festa 50 salgados', rotulo: 'Kit 50 un.', preco: 69, img: 'kit-festa-50', fundo: '#F4D8B4', desc: 'Mix de coxinhas, bolinhas de queijo, kibes, risoles e empadas. Pronto para servir.' },
      { nome: 'Kit festa 100 salgados', destaque: true, antecedencia: 1, rotulo: 'Kit 100 un.', preco: 129, img: 'kit-festa-100', fundo: '#EED0A8', desc: 'Mix completo fritos e assados para festas. Encomenda com 1 dia de antecedência.' },
      { nome: 'Kit festa 200 salgados', antecedencia: 2, rotulo: 'Kit 200 un.', preco: 239, img: 'kit-festa-200', fundo: '#EAD0B0', desc: 'Ideal para eventos maiores com mix variado. Encomenda com 2 dias de antecedência.' }
    ]},
    { id: 'congelados', nome: 'Congelados', palavra: 'PRÁTICOS', itens: [
      { nome: 'Coxinha congelada (50 un.)', rotulo: 'Coxinha 50 un.', preco: 62, img: 'congelado-coxinha-50', fundo: '#E6ECF2', desc: 'Pronta para fritar ou preparar na airfryer direto do freezer.' },
      { nome: 'Bolinha de queijo congelada (50 un.)', rotulo: 'Queijo 50 un.', preco: 59, img: 'congelado-bolinha-queijo-50', fundo: '#F2ECD2', desc: 'Empanada no ponto certo para ficar crocante em casa.' },
      { nome: 'Kibe congelado (50 un.)', rotulo: 'Kibe 50 un.', preco: 64, img: 'congelado-kibe-50', fundo: '#E2DDD4', desc: 'Moldado artesanalmente e congelado individualmente.' }
    ]}
  ],
  faixa: ['coxinha-frango-catupiry', 'bolinha-queijo', 'empada-frango', 'kit-festa-100', 'esfiha-carne', 'kibe-recheado', 'empada-camarao', 'pastel-forno-carne', 'risole-presunto-queijo', 'kit-festa-50'],
  hero: 'hero'
};
