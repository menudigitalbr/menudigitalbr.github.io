// Configuração do cardápio de demonstração — Floricultura e Cestas (motor Premium em ../_base/).
// As imagens em img/ seguem exatamente os nomes dos lotes no Drive (05 Floricultura e Cestas).
window.CARDAPIO = {
  id: 'floricultura-demo',
  nome: 'Flor Exemplo',
  subtitulo: 'Flores & Cestas',
  subtituloLoja: 'Cardápio digital',
  whatsapp: '5562994024674',
  saudacao: 'Olá, {loja}! Quero fazer um pedido:',
  cores: {
    destaque: '#A84B5B',
    titulo: '#5E2832',
    tinta: '#2B1D20',
    suave: '#FCF7F5',
    creme: '#FAF3EF',
    chocolate: '#24161A',
    acento: '#D9B37C',
    bolinha: '#D9A7AE',
    tituloVitrine: '#A84B5B'
  },
  textos: {
    aviso: ['Prévia do cardápio completo para floricultura e cestas, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    avisoLoja: ['Prévia do cardápio completo para {loja}, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    vitrine: 'Toque em uma categoria para escolher flores, cestas ou presentes.',
    frase: 'Buquês frescos, cestas de café, arranjos e boxes especiais.',
    fraseSub: 'Escolha a data, escreva o cartão e pague no Pix sem sair do celular.',
    rodape: 'SURPREENDA HOJE',
    fim: 'Pedido enviado no WhatsApp e registrado no painel, com data agendada, mensagem do cartão e endereço.'
  },
  regras: [
    ['Como pedir', 'Escolha o buquê, cesta ou box, adicione cartão escrito ou mimos extras, agende a data e pague no Pix.'],
    ['Cestas de café', 'Cestas são montadas fresquinhas na manhã da entrega — encomende com pelo menos 1 dia de antecedência.'],
    ['Cartão personalizado', 'Escreva a dedicatória no campo de observação do item ou no fechamento do pedido.']
  ],
  infos: [
    ['Horário', 'Segunda a sábado, das 8h às 19h.'],
    ['Pagamento', 'Pix na hora pelo cardápio, cartão na entrega ou dinheiro.'],
    ['Entrega', 'Entregas agendadas na região conforme o bairro. Frete grátis acima de R$ 220,00.']
  ],
  instagram: { usuario: '@florexemplo', url: '', dica: 'Aqui entra o Instagram da sua floricultura.' },
  pedido: { diasMinimos: 0, retirada: 'Retirar na loja', entrega: 'Entrega' },
  convite: {
    titulo: 'Gostou? Esse pode ser o cardápio da sua floricultura.',
    tituloLoja: '{loja}, esse pode ser o seu cardápio.',
    texto: 'Com entrega agendada, cartão personalizado, extras de pelúcia/bombons/balões, entrega por bairro, Pix na hora e painel de pedidos.',
    botao: 'Quero o cardápio completo',
    mensagem: 'Oi, Renato! Vi a prévia do cardápio de floricultura e cestas e quero saber mais.',
    mensagemLoja: 'Oi, Renato! Vi a prévia de floricultura com o nome {loja} e quero saber mais.'
  },
  telas: [
    { id: 'buques', nome: 'Buquês', palavra: 'BUQUÊS', opcoes: [
        { nome: 'Embalagem', min: 1, max: 1, itens: [['Kraft elegante', 0], ['Papel acetinado rosê', 10], ['Embalagem luxo', 20]] },
        { nome: 'Mimos extras', min: 0, max: 3, itens: [['Cartão escrito à mão', 0], ['Caixa de bombons', 38], ['Balão de coração', 22]] }
      ], itens: [
      { nome: 'Buquê 12 rosas vermelhas', destaque: true, rotulo: '12 rosas vermelhas', preco: 149, img: 'buque-rosas-vermelhas', fundo: '#F3D4D8', desc: '12 rosas vermelhas frescas de botão aberto com folhagem verde e laço de cetim champagne.' },
      { nome: 'Buquê mix do campo', rotulo: 'Mix do campo', preco: 119, img: 'buque-mix-campo', fundo: '#F4E8DC', desc: 'Arranjo alegre com margaridas, astromélias, rosas creme e lavanda fresca.' },
      { nome: 'Buquê de 6 girassóis', rotulo: 'Girassóis', preco: 129, img: 'buque-girassois', fundo: '#F5E6BE', desc: '6 girassóis vibrantes com gipsófila branca e laço de juta natural.' },
      { nome: 'Buquê rosas cor-de-rosa', selo: 'Novidade', rotulo: 'Rosas blush', preco: 155, img: 'buque-rosas-cor-de-rosa', fundo: '#F6DCE2', desc: 'Rosas em tons suaves de blush acompanhadas de eucalipto prateado.' }
    ]},
    { id: 'cestas', nome: 'Cestas café', palavra: 'CESTAS', opcoes: [
        { nome: 'Cartão personalizado', min: 1, max: 1, itens: [['Cartão simples (grátis)', 0], ['Cartão premium com envelope', 12]] },
        { nome: 'Complementos', min: 0, max: 2, itens: [['Ursinho de pelúcia', 49], ['Balão de coração', 22]] }
      ], itens: [
      { nome: 'Cesta café clássica', destaque: true, rotulo: 'Café clássica', preco: 189, img: 'cesta-cafe-classica', fundo: '#F3E2D0', antecedencia: 1, desc: 'Cesta de vime com croissants, pães caseiros, geleia, frutas frescas, suco natural e mini buquê. Encomenda com 1 dia de antecedência.' },
      { nome: 'Cesta café romântica', rotulo: 'Café romântica', preco: 239, precoDe: 269, img: 'cesta-cafe-romantica', fundo: '#F5D6DA', antecedencia: 1, desc: 'Para dois: mini bolo, croissants, morangos, bombons artesanais, suco e rosas vermelhas. Encomenda com 1 dia de antecedência.' },
      { nome: 'Cesta gourmet', rotulo: 'Gourmet', preco: 259, img: 'cesta-cafe-gourmet', fundo: '#ECE0D2', antecedencia: 1, desc: 'Queijos artesanais, torradas, geleia, mel, castanhas, uvas roxas, croissant e flores secas. Encomenda com 1 dia de antecedência.' }
    ]},
    { id: 'arranjos', nome: 'Arranjos e vasos', palavra: 'ARRANJOS', escala: 0.94, opcoes: [
        { nome: 'Cartão', min: 0, max: 1, itens: [['Incluir cartão escrito', 0]] }
      ], itens: [
      { nome: 'Orquídea branca 2 hastes', rotulo: 'Orquídea branca', preco: 169, img: 'arranjo-orquidea-branca', fundo: '#EAE6E2', desc: 'Phalaenopsis branca de duas hastes floridas em cachepô de cerâmica creme minimalista.' },
      { nome: 'Vaso floral misto', rotulo: 'Vaso misto', preco: 195, img: 'arranjo-vaso-misto', fundo: '#F3E0D6', desc: 'Arranjo alto em vaso de vidro transparente com flores em tons creme, pêssego e rosa antigo.' },
      { nome: 'Mix de suculentas', rotulo: 'Suculentas', preco: 69, img: 'arranjo-suculentas', fundo: '#E2EAD8', desc: 'Composição delicada de suculentas em vaso de cerâmica terracota com pedrinhas claras.' }
    ]},
    { id: 'boxes', nome: 'Boxes e presentes', palavra: 'BOXES', opcoes: [
        { nome: 'Extras', min: 0, max: 2, itens: [['Cartão escrito', 0], ['Balão de coração', 22]] }
      ], itens: [
      { nome: 'Box rosas e chocolates', destaque: true, rotulo: 'Rosas e bombons', preco: 179, img: 'box-rosas-chocolates', fundo: '#F2D3D4', desc: 'Caixa redonda creme com rosas vermelhas aveludadas e seleção de bombons finos.' },
      { nome: 'Box urso e flores', rotulo: 'Urso e flores', preco: 165, img: 'box-urso-flores', fundo: '#F4DFE2', desc: 'Mini buquê de rosas cor-de-rosa frescas e ursinho de pelúcia bege com laço champagne.' },
      { nome: 'Box vinho e tábua', rotulo: 'Vinho e tábua', preco: 289, img: 'box-vinho-tabua', fundo: '#E8D2D4', desc: 'Caixa de madeira com vinho tinto, duas taças, queijos, uvas, castanhas e flores secas.' }
    ]},
    { id: 'complementos', nome: 'Complementos', palavra: 'MIMOS', escala: 0.9, itens: [
      { nome: 'Caixa de bombons (9 un.)', rotulo: 'Bombons', preco: 42, img: 'comp-caixa-bombons', fundo: '#ECDBD0', desc: 'Caixa presenteável creme com 9 bombons artesanais sortidos.' },
      { nome: 'Ursinho de pelúcia creme', rotulo: 'Pelúcia', preco: 54, img: 'comp-pelucia-creme', fundo: '#F3E9E0', desc: 'Pelúcia super macia com laço de cetim champagne (25 cm).' },
      { nome: 'Trio balões de coração', rotulo: 'Balões', preco: 29, img: 'comp-balao-coracao', fundo: '#F4DCE0', desc: '3 balões metalizados em vermelho cereja, rosê gold e pérola com fitas champagne.' }
    ]}
  ],
  faixa: ['buque-rosas-vermelhas', 'cesta-cafe-classica', 'box-rosas-chocolates', 'arranjo-orquidea-branca', 'buque-girassois', 'cesta-cafe-romantica', 'box-urso-flores', 'buque-rosas-cor-de-rosa', 'comp-caixa-bombons', 'arranjo-vaso-misto'],
  hero: 'hero',
  loja: {
    supabase: { url: 'https://pyegiafmaedrgoklqbtt.supabase.co', chave: 'sb_publishable_r4ScrQXRb_PXm-BaqNpcLw_q0D-X1ax' },
    pix: { chave: '865c5504-92e0-475e-ae1f-784c704a58ab', nome: 'FLOR EXEMPLO', cidade: 'GOIANIA', exemplo: true },
    horario: { dias: [1, 2, 3, 4, 5, 6], abre: '08:00', fecha: '19:00', intervalo: 30, preparoMin: 60, diasParaFrente: 30, fechado: ['12-25', '01-01'] },
    retirada: { endereco: 'Rua de Exemplo, 123, Setor Bueno', tempo: 'Pronto em cerca de 60 minutos' },
    entrega: { minimo: 60, gratisAcima: 220, tempo: 'Agendada conforme turno', bairros: [
      ['Setor Bueno', 10], ['Setor Marista', 10], ['Setor Oeste', 12], ['Setor Sul', 12], ['Centro', 12],
      ['Jardim América', 14], ['Jardim Goiás', 14], ['Setor Pedro Ludovico', 14], ['Parque Amazônia', 16], ['Setor Coimbra', 16]
    ]},
    cupons: [
      { codigo: 'FLOR10', tipo: 'pct', valor: 10, minimo: 120, texto: '10% de desconto em pedidos a partir de R$ 120,00' },
      { codigo: 'CARINHO15', tipo: 'valor', valor: 15, minimo: 180, texto: 'R$ 15,00 de desconto em pedidos a partir de R$ 180,00' }
    ],
    dicaCupom: 'Na prévia, teste os cupons FLOR10 e CARINHO15.',
    empresa: { nome: 'Flor Exemplo Flores & Cestas (dados de exemplo)', cnpj: '00.000.000/0001-00', endereco: 'Rua de Exemplo, 123, Setor Bueno, Goiânia - GO' },
    painel: 'painel/'
  }
};
