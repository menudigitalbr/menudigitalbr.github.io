// Configuração do cardápio de demonstração — Hamburgueria artesanal (motor Premium em ../_base/).
// As imagens em img/ seguem exatamente os nomes dos lotes no Drive (01 Hamburgueria).
window.CARDAPIO = {
  id: 'hamburgueria-demo',
  v: 2,
  nome: 'Brasa Exemplo',
  subtitulo: 'Hamburgueria',
  subtituloLoja: 'Cardápio digital',
  whatsapp: '5562994024674',
  saudacao: 'Olá, {loja}! Quero fazer um pedido:',
  cores: {
    destaque: '#B83B28',
    titulo: '#5E2318',
    tinta: '#231A16',
    suave: '#FFF9F2',
    creme: '#FAF2E6',
    chocolate: '#1E1714',
    acento: '#E8A838',
    bolinha: '#D97E36',
    tituloVitrine: '#B83B28'
  },
  textos: {
    aviso: ['Prévia do cardápio completo para hamburgueria, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    avisoLoja: ['Prévia do cardápio completo para {loja}, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    vitrine: 'Toque num produto para ver de perto e montar seu pedido.',
    frase: 'Burgers na brasa, combos, porções, sobremesas e bebidas.',
    fraseSub: 'Monte a sacola, escolha o ponto e os adicionais e pague no Pix.',
    rodape: 'PEÇA AGORA',
    fim: 'Pedido enviado no WhatsApp e registrado no painel, com itens, adicionais, endereço e pagamento.'
  },
  regras: [
    ['Como pedir', 'Escolha o burger ou combo, defina o ponto da carne e adicionais, e finalize na sacola com Pix ou na entrega.'],
    ['Tempo médio', 'Retirada em cerca de 25 a 35 minutos. Entrega em 40 a 60 minutos, conforme o bairro.'],
    ['Observações', 'Quer tirar cebola, picles ou molho? Use o campo de observação logo abaixo de cada item.']
  ],
  infos: [
    ['Horário', 'Terça a domingo, das 18h às 23h30.'],
    ['Pagamento', 'Pix na hora pelo cardápio, cartão na entrega ou dinheiro.'],
    ['Entrega', 'Entregamos na região, com taxa conforme o bairro. Ou retire no balcão.']
  ],
  instagram: { usuario: '@brasaexemplo', url: '', dica: 'Aqui entra o Instagram da sua hamburgueria.' },
  pedido: { diasMinimos: 0, retirada: 'Retirar no balcão', entrega: 'Entrega' },
  convite: {
    titulo: 'Gostou? Esse pode ser o cardápio da sua hamburgueria.',
    tituloLoja: '{loja}, esse pode ser o seu cardápio.',
    texto: 'Com ponto da carne, adicionais, combos, busca, cupom, entrega por bairro, Pix na hora e um painel onde você muda preços e acompanha cada pedido.',
    botao: 'Quero o cardápio completo',
    mensagem: 'Oi, Renato! Vi a prévia do cardápio de hamburgueria e quero saber mais.',
    mensagemLoja: 'Oi, Renato! Vi a prévia de hamburgueria com o nome {loja} e quero saber mais.'
  },
  telas: [
    { id: 'burgers', nome: 'Burgers', palavra: 'BURGERS', opcoes: [
        { nome: 'Ponto da carne', min: 1, max: 1, itens: [['Ao ponto', 0], ['Bem passado', 0], ['Mal passado', 0]] },
        { nome: 'Adicionais', min: 0, max: 4, itens: [['Bacon crocante', 6], ['Cheddar extra', 5], ['Cebola caramelizada', 4], ['Ovo caipira', 3]] }
      ], itens: [
      { nome: 'Clássico Smash', destaque: true, rotulo: 'Clássico Smash', preco: 29, img: 'burger-classico-smash', fundo: '#F2D9B6', desc: 'Pão brioche dourado, dois smash burgers com crostinha caramelizada, cheddar derretido, alface, tomate e molho especial.' },
      { nome: 'Bacon Cheddar', rotulo: 'Bacon Cheddar', preco: 36, precoDe: 42, img: 'burger-bacon-cheddar', fundo: '#ECCEB2', desc: 'Blend alto na brasa no pão brioche, cheddar cremoso, tiras de bacon crocante e cebola caramelizada.' },
      { nome: 'Duplo Brasa', rotulo: 'Duplo Brasa', preco: 42, img: 'burger-duplo-brasa', fundo: '#E8CAB8', desc: 'Pão australiano escuro, dois blends altos grelhados na brasa, queijo prato, cebola roxa e barbecue artesanal.' },
      { nome: 'Frango Crocante', selo: 'Novidade', rotulo: 'Frango Crocante', preco: 32, img: 'burger-frango-crocante', fundo: '#F4E1B2', desc: 'Sobrecoxa empanada bem crocante no brioche, coleslaw cremoso de repolho roxo, picles e maionese de alho.', opcoes: [
        { nome: 'Adicionais', min: 0, max: 3, itens: [['Bacon crocante', 6], ['Cheddar extra', 5], ['Molho extra', 3]] }
      ] }
    ]},
    { id: 'combos', nome: 'Combos', palavra: 'COMBOS', opcoes: [
        { nome: 'Bebida do combo', min: 1, max: 1, itens: [['Coca-Cola lata', 0], ['Guaraná lata', 0], ['Limonada com hortelã', 4]] }
      ], itens: [
      { nome: 'Combo Clássico + Fritas', destaque: true, rotulo: 'Combo Clássico', preco: 42, img: 'combo-classico-fritas', fundo: '#F2D3AA', desc: 'Clássico Smash + porção individual de batatas douradas com alecrim e maionese verde.' },
      { nome: 'Combo Duplo Bacon', rotulo: 'Combo Duplo', preco: 56, img: 'combo-duplo-bacon', fundo: '#E6C6AE', desc: 'Duplo com bacon e cheddar + batatas rústicas crocantes e barbecue artesanal.' },
      { nome: 'Combo Casal', rotulo: 'Combo Casal', preco: 89, img: 'combo-casal', fundo: '#EED5BC', desc: 'Dois burgers artesanais + batata grande para dividir e dois molhos da casa.', opcoes: [
        { nome: 'Molhos (escolha 2)', min: 1, max: 2, itens: [['Maionese verde', 0], ['Barbecue', 0], ['Mostarda e mel', 0], ['Maionese de alho', 0]] }
      ] }
    ]},
    { id: 'porcoes', nome: 'Porções', palavra: 'PORÇÕES', opcoes: [
        { nome: 'Molho extra', min: 0, max: 2, itens: [['Maionese verde', 3], ['Barbecue', 3], ['Cheddar cremoso', 5]] }
      ], itens: [
      { nome: 'Batata cheddar e bacon', rotulo: 'Batata cheddar', preco: 32, img: 'porcao-batata-cheddar-bacon', fundo: '#F3DEAA', desc: 'Porção generosa de batata palito dourada com cheddar cremoso, bacon crocante e cebolinha.' },
      { nome: 'Onion Rings', rotulo: 'Onion Rings', preco: 28, img: 'porcao-onion-rings', fundo: '#EFD4AC', desc: 'Anéis de cebola empanados bem sequinhos com molho barbecue da casa.' },
      { nome: 'Nuggets artesanais', rotulo: 'Nuggets', preco: 29, img: 'porcao-nuggets-molho', fundo: '#F4DFB4', desc: '10 pedaços de peito de frango empanados com molho mostarda e mel.' }
    ]},
    { id: 'sobremesas', nome: 'Sobremesas', palavra: 'DOCES', escala: 0.92, itens: [
      { nome: 'Milkshake de chocolate', rotulo: 'Shake chocolate', preco: 22, img: 'milkshake-chocolate', fundo: '#E2C8B8', desc: 'Milkshake cremoso de chocolate com calda, chantilly e raspas de meio amargo. 400 ml.' },
      { nome: 'Milkshake ninho com Nutella', rotulo: 'Shake ninho', preco: 25, img: 'milkshake-ninho-nutella', fundo: '#EFE0D0', desc: 'Creme de leite em pó batido com sorvete de baunilha, fios de Nutella e chantilly. 400 ml.' },
      { nome: 'Brownie com sorvete', rotulo: 'Brownie', preco: 24, img: 'brownie-sorvete', fundo: '#E4C4B4', desc: 'Brownie quentinho de chocolate meio amargo com bola de sorvete de creme e calda.' }
    ]},
    { id: 'bebidas', nome: 'Bebidas', palavra: 'BEBIDAS', escala: 0.88, itens: [
      { nome: 'Refrigerante lata', rotulo: 'Refrigerante', preco: 8, img: 'bebida-refri-lata', fundo: '#F2C9C2', desc: 'Lata 350 ml bem gelada.', opcoes: [
        { nome: 'Sabor', min: 1, max: 1, itens: [['Coca-Cola', 0], ['Coca-Cola Zero', 0], ['Guaraná Antarctica', 0]] }
      ] },
      { nome: 'Limonada com hortelã', rotulo: 'Limonada', preco: 12, img: 'bebida-limonada-hortela', fundo: '#DCE8C8', desc: 'Limonada suíça cremosa batida na hora com folhas frescas de hortelã. 400 ml.' },
      { nome: 'Água com gás e limão', rotulo: 'Água com gás', preco: 7, img: 'bebida-agua-gas', fundo: '#D4E4EE', desc: 'Bem gelada, servida com fatia de limão-siciliano. 500 ml.' }
    ]}
  ],
  faixa: ['burger-classico-smash', 'combo-classico-fritas', 'porcao-batata-cheddar-bacon', 'burger-bacon-cheddar', 'milkshake-chocolate', 'porcao-onion-rings', 'burger-duplo-brasa', 'burger-frango-crocante', 'bebida-limonada-hortela', 'brownie-sorvete'],
  hero: 'hero',
  loja: {
    supabase: { url: 'https://pyegiafmaedrgoklqbtt.supabase.co', chave: 'sb_publishable_r4ScrQXRb_PXm-BaqNpcLw_q0D-X1ax' },
    pix: { chave: '865c5504-92e0-475e-ae1f-784c704a58ab', nome: 'BRASA EXEMPLO', cidade: 'GOIANIA', exemplo: true },
    horario: { dias: [0, 2, 3, 4, 5, 6], abre: '18:00', fecha: '23:30', intervalo: 30, preparoMin: 30, diasParaFrente: 14, fechado: ['12-25', '01-01'] },
    retirada: { endereco: 'Rua de Exemplo, 123, Setor Bueno', tempo: 'Pronto em cerca de 25 a 35 minutos' },
    entrega: { minimo: 30, gratisAcima: 110, tempo: '40 a 60 minutos', bairros: [
      ['Setor Bueno', 6], ['Setor Marista', 7], ['Setor Oeste', 7], ['Setor Sul', 8], ['Centro', 8],
      ['Jardim América', 9], ['Jardim Goiás', 10], ['Setor Pedro Ludovico', 10], ['Parque Amazônia', 12], ['Setor Coimbra', 12]
    ]},
    cupons: [
      { codigo: 'BRASA10', tipo: 'pct', valor: 10, minimo: 50, texto: '10% de desconto em pedidos a partir de R$ 50,00' },
      { codigo: 'BURGER5', tipo: 'valor', valor: 5, minimo: 40, texto: 'R$ 5,00 de desconto em pedidos a partir de R$ 40,00' }
    ],
    dicaCupom: 'Na prévia, teste os cupons BRASA10 e BURGER5.',
    empresa: { nome: 'Brasa Exemplo Hamburgueria (dados de exemplo)', cnpj: '00.000.000/0001-00', endereco: 'Rua de Exemplo, 123, Setor Bueno, Goiânia - GO' },
    painel: 'painel/'
  }
};
