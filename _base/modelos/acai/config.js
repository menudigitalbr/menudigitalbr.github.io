// Configuração do cardápio de demonstração — Açaíteria (motor Premium em ../_base/).
// As imagens em img/ seguem exatamente os nomes dos lotes no Drive (02 Açaí).
window.CARDAPIO = {
  id: 'acai-demo',
  nome: 'Açaí Exemplo',
  subtitulo: 'Açaíteria',
  subtituloLoja: 'Cardápio digital',
  whatsapp: '5562994024674',
  saudacao: 'Olá, {loja}! Quero fazer um pedido:',
  cores: {
    destaque: '#6B2173',
    titulo: '#4A1452',
    tinta: '#251629',
    suave: '#FCF7FE',
    creme: '#F6F0F8',
    chocolate: '#1E1022',
    acento: '#DF9EC0',
    bolinha: '#E2B476',
    tituloVitrine: '#6B2173'
  },
  textos: {
    aviso: ['Prévia do cardápio completo para açaíteria, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    avisoLoja: ['Prévia do cardápio completo para {loja}, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    vitrine: 'Toque num produto para escolher tamanho, complementos e extras.',
    frase: 'Açaí cremoso, tigelas, barcas, cremes e milkshakes.',
    fraseSub: 'Monte do seu jeito com complementos grátis, extras e Pix na hora.',
    rodape: 'MONTE O SEU',
    fim: 'Pedido enviado no WhatsApp e registrado no painel, com todos os acompanhamentos.'
  },
  regras: [
    ['Como montar', 'Escolha o copo, tigela ou barca, marque seus complementos grátis e, se quiser, adicione extras pagos.'],
    ['Transporte', 'Nosso açaí sai super cremoso em embalagem térmica para chegar perfeito até você.'],
    ['Entrega', 'Retirada em cerca de 15 minutos. Entrega em 30 a 50 minutos, conforme o bairro.']
  ],
  infos: [
    ['Horário', 'Todos os dias, das 13h às 22h.'],
    ['Pagamento', 'Pix na hora pelo cardápio, cartão na entrega ou dinheiro.'],
    ['Entrega', 'Entregamos na região, com taxa conforme o bairro. Ou retire na loja.']
  ],
  instagram: { usuario: '@acaiexemplo', url: '', dica: 'Aqui entra o Instagram da sua açaíteria.' },
  pedido: { diasMinimos: 0, retirada: 'Retirar na loja', entrega: 'Entrega' },
  convite: {
    titulo: 'Gostou? Esse pode ser o cardápio da sua açaíteria.',
    tituloLoja: '{loja}, esse pode ser o seu cardápio.',
    texto: 'Com escolha de tamanho, limite de complementos grátis, extras pagos, cupom, entrega por bairro, Pix na hora e painel de pedidos.',
    botao: 'Quero o cardápio completo',
    mensagem: 'Oi, Renato! Vi a prévia do cardápio de açaíteria e quero saber mais.',
    mensagemLoja: 'Oi, Renato! Vi a prévia de açaíteria com o nome {loja} e quero saber mais.'
  },
  telas: [
    { id: 'copos', nome: 'Copos', palavra: 'COPOS', escala: 0.9, opcoes: [
        { nome: 'Tamanho', min: 1, max: 1, itens: [['300 ml', 0], ['500 ml', 6], ['700 ml', 12]] },
        { nome: 'Complementos grátis', min: 1, max: 3, itens: [['Leite em pó', 0], ['Granola', 0], ['Banana', 0], ['Morango', 0], ['Paçoca', 0], ['Leite condensado', 0]] },
        { nome: 'Extras', min: 0, max: 3, itens: [['Nutella', 6], ['Creme de ninho', 5], ['Kiwi', 4], ['KitKat', 5]] }
      ], itens: [
      { nome: 'Açaí Tradicional', destaque: true, rotulo: 'Tradicional', preco: 16, img: 'copo-acai-tradicional', fundo: '#E4CCE8', desc: 'Açaí cremoso batido no ponto, servido com até 3 complementos grátis à escolha.' },
      { nome: 'Açaí Ninho com Nutella', rotulo: 'Ninho e Nutella', preco: 22, img: 'copo-acai-ninho-nutella', fundo: '#DEC4E2', desc: 'Camadas fartas de açaí cremoso, creme de ninho e fios de Nutella com morango.' },
      { nome: 'Açaí Morango e Banana', rotulo: 'Morango e Banana', preco: 19, img: 'copo-acai-morango-banana', fundo: '#F2CEDC', desc: 'Açaí cremoso com camadas frescas de morango, banana e leite condensado.' },
      { nome: 'Açaí KitKat', selo: 'Novidade', rotulo: 'KitKat', preco: 23, img: 'copo-acai-kitkat', fundo: '#E2C6DE', desc: 'Açaí cremoso com pedaços de wafer de chocolate, creme de ninho e calda.' }
    ]},
    { id: 'tigelas', nome: 'Tigelas', palavra: 'TIGELAS', opcoes: [
        { nome: 'Extras', min: 0, max: 3, itens: [['Granola extra', 3], ['Mel orgânico', 4], ['Creme de ninho', 5], ['Nutella', 6]] }
      ], itens: [
      { nome: 'Tigela Tropical', rotulo: 'Tropical', preco: 28, img: 'tigela-acai-tropical', fundo: '#F4DFC0', desc: 'Açaí cremoso 500 ml com morango, kiwi, manga em cubos, banana e granola crocante.' },
      { nome: 'Tigela Energia', rotulo: 'Energia', preco: 29, img: 'tigela-acai-energia', fundo: '#E6D2E6', desc: 'Açaí 500 ml com pasta de amendoim, banana fatiada, paçoca e granola.' },
      { nome: 'Tigela Zero Açúcar', rotulo: 'Zero Açúcar', preco: 30, img: 'tigela-acai-zero', fundo: '#D8E6D6', desc: 'Açaí puro zero açúcar com mirtilos, morango, lascas de coco e chia.' }
    ]},
    { id: 'barcas', nome: 'Barcas', palavra: 'BARCAS', opcoes: [
        { nome: 'Calda grátis', min: 1, max: 1, itens: [['Leite condensado', 0], ['Chocolate', 0], ['Morango', 0], ['Sem calda', 0]] }
      ], itens: [
      { nome: 'Barca 1 L Tradicional', destaque: true, rotulo: 'Barca 1 L', preco: 59, precoDe: 69, img: 'barca-acai-1l', fundo: '#DFC6E6', desc: 'Ideal para dividir: açaí cremoso com morango, banana, kiwi, leite em pó, paçoca, granulados e creme de avelã.' },
      { nome: 'Barca ChocoLover', rotulo: 'ChocoLover', preco: 64, img: 'barca-acai-choco', fundo: '#DEC8D8', desc: 'Barca 1 L com pedaços de brownie, confetes de chocolate, creme de avelã e morangos.' },
      { nome: 'Barca Frutas Frescas', rotulo: 'Frutas Frescas', preco: 62, img: 'barca-acai-frutas', fundo: '#F0D4DE', desc: 'Barca 1 L com morango, uva verde sem semente, kiwi, manga, banana e coco em lascas.' }
    ]},
    { id: 'cremes', nome: 'Cremes', palavra: 'CREMES', escala: 0.9, opcoes: [
        { nome: 'Complemento', min: 0, max: 2, itens: [['Granola', 0], ['Leite condensado', 0], ['Leite em pó', 0], ['Castanha-do-pará', 4]] }
      ], itens: [
      { nome: 'Creme de cupuaçu', rotulo: 'Cupuaçu', preco: 20, img: 'creme-cupuacu', fundo: '#F2E4C2', desc: 'Creme aveludado de cupuaçu em camadas com açaí e leite condensado. 400 ml.' },
      { nome: 'Creme de pitaya', rotulo: 'Pitaya', preco: 22, img: 'creme-pitaya', fundo: '#F4C8DA', desc: 'Creme vibrante de pitaya rosa com iogurte natural, kiwi, coco e granola. 400 ml.' },
      { nome: 'Creme ninho com morango', rotulo: 'Ninho e morango', preco: 22, img: 'creme-ninho-morango', fundo: '#F6DAE2', desc: 'Creme denso de leite em pó intercalado com geleia de morango caseira. 400 ml.' }
    ]},
    { id: 'milkshakes', nome: 'Milkshakes', palavra: 'SHAKES', escala: 0.88, itens: [
      { nome: 'Milkshake de açaí', rotulo: 'Açaí', preco: 20, img: 'milkshake-acai', fundo: '#DEC6E4', desc: 'Batido na hora com açaí cremoso, chantilly leve e frutas vermelhas. 400 ml.' },
      { nome: 'Milkshake Ovomaltine', rotulo: 'Ovomaltine', preco: 21, img: 'milkshake-ovomaltine', fundo: '#E4D0C2', desc: 'Super cremoso com flocos crocantes maltados e chantilly. 400 ml.' },
      { nome: 'Milkshake de morango', rotulo: 'Morango', preco: 19, img: 'milkshake-morango', fundo: '#F6CFD8', desc: 'Sorvete batido com morango natural, calda artesanal e chantilly. 400 ml.' }
    ]}
  ],
  faixa: ['copo-acai-tradicional', 'barca-acai-1l', 'tigela-acai-tropical', 'creme-pitaya', 'copo-acai-ninho-nutella', 'milkshake-acai', 'tigela-acai-energia', 'creme-cupuacu', 'copo-acai-kitkat', 'milkshake-morango'],
  hero: 'hero',
  loja: {
    supabase: { url: 'https://pyegiafmaedrgoklqbtt.supabase.co', chave: 'sb_publishable_r4ScrQXRb_PXm-BaqNpcLw_q0D-X1ax' },
    pix: { chave: '865c5504-92e0-475e-ae1f-784c704a58ab', nome: 'ACAI EXEMPLO', cidade: 'GOIANIA', exemplo: true },
    horario: { dias: [0, 1, 2, 3, 4, 5, 6], abre: '13:00', fecha: '22:00', intervalo: 30, preparoMin: 20, diasParaFrente: 14, fechado: ['12-25', '01-01'] },
    retirada: { endereco: 'Rua de Exemplo, 123, Setor Bueno', tempo: 'Pronto em cerca de 15 minutos' },
    entrega: { minimo: 25, gratisAcima: 80, tempo: '30 a 50 minutos', bairros: [
      ['Setor Bueno', 5], ['Setor Marista', 6], ['Setor Oeste', 6], ['Setor Sul', 7], ['Centro', 7],
      ['Jardim América', 8], ['Jardim Goiás', 9], ['Setor Pedro Ludovico', 9], ['Parque Amazônia', 11], ['Setor Coimbra', 11]
    ]},
    cupons: [
      { codigo: 'ACAI10', tipo: 'pct', valor: 10, minimo: 35, texto: '10% de desconto em pedidos a partir de R$ 35,00' },
      { codigo: 'GELADO5', tipo: 'valor', valor: 5, minimo: 40, texto: 'R$ 5,00 de desconto em pedidos a partir de R$ 40,00' }
    ],
    dicaCupom: 'Na prévia, teste os cupons ACAI10 e GELADO5.',
    empresa: { nome: 'Açaí Exemplo (dados de exemplo)', cnpj: '00.000.000/0001-00', endereco: 'Rua de Exemplo, 123, Setor Bueno, Goiânia - GO' },
    painel: 'painel/'
  }
};
