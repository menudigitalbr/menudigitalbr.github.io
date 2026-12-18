// Configuração do cardápio de demonstração — Marmitas Fit (motor Premium em ../_base/).
// As imagens em img/ seguem exatamente os nomes dos lotes no Drive (04 Marmitas Fit).
window.CARDAPIO = {
  id: 'marmitas-demo',
  nome: 'Leve Exemplo',
  subtitulo: 'Marmitas Fit',
  subtituloLoja: 'Cardápio digital',
  whatsapp: '5562994024674',
  saudacao: 'Olá, {loja}! Quero fazer um pedido:',
  cores: {
    destaque: '#3B6E4C',
    titulo: '#244730',
    tinta: '#1F2921',
    suave: '#F7FAF2',
    creme: '#F5F6EE',
    chocolate: '#162319',
    acento: '#D9A441',
    bolinha: '#8FB06A',
    tituloVitrine: '#3B6E4C'
  },
  textos: {
    aviso: ['Prévia do cardápio completo para marmitas fit, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    avisoLoja: ['Prévia do cardápio completo para {loja}, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    vitrine: 'Toque em uma categoria para ver os pratos e montar seu kit da semana.',
    frase: 'Kits semanais, pratos tradicionais, low carb, caldos e sucos.',
    fraseSub: 'Escolha o tamanho, monte sua semana e pague no Pix sem complicação.',
    rodape: 'MONTE SUA SEMANA',
    fim: 'Pedido enviado no WhatsApp e registrado no painel, com itens, tamanho, entrega agendada e pagamento.'
  },
  regras: [
    ['Como pedir', 'Escolha marmitas avulsas ou kits semanais de 5 e 10 refeições, defina o tamanho e agende a entrega.'],
    ['Conservação', 'Refeições ultracongeladas, prontas para aquecer no micro-ondas em cerca de 5 minutos. Validade de 90 dias no freezer.'],
    ['Entregas', 'Entregas de segunda a sábado em horários agendados. Pedidos de kits semanais com 1 dia de antecedência.']
  ],
  infos: [
    ['Horário', 'Segunda a sábado, das 8h às 18h.'],
    ['Pagamento', 'Pix na hora pelo cardápio, cartão na entrega ou dinheiro.'],
    ['Entrega', 'Entregamos na região, com taxa conforme o bairro. Frete grátis acima de R$ 150,00.']
  ],
  instagram: { usuario: '@leveexemplo', url: '', dica: 'Aqui entra o Instagram da sua marmitaria fit.' },
  pedido: { diasMinimos: 0, retirada: 'Retirar na loja', entrega: 'Entrega' },
  convite: {
    titulo: 'Gostou? Esse pode ser o cardápio das suas marmitas fit.',
    tituloLoja: '{loja}, esse pode ser o seu cardápio.',
    texto: 'Com kits semanais, escolha de tamanho, baixa de sódio/observações, cupom, entrega agendada por bairro, Pix na hora e painel de pedidos.',
    botao: 'Quero o cardápio completo',
    mensagem: 'Oi, Renato! Vi a prévia do cardápio de marmitas fit e quero saber mais.',
    mensagemLoja: 'Oi, Renato! Vi a prévia de marmitas fit com o nome {loja} e quero saber mais.'
  },
  telas: [
    { id: 'kits', nome: 'Kits semanais', palavra: 'KITS FIT', opcoes: [
        { nome: 'Tamanho das marmitas', min: 1, max: 1, itens: [['300 g (leve)', 0], ['400 g (padrão)', 18], ['500 g (reforçada)', 36]] },
        { nome: 'Talheres descartáveis?', min: 1, max: 1, itens: [['Não precisa', 0], ['Sim, enviar', 0]] }
      ], itens: [
      { nome: 'Kit Fit 5 refeições', rotulo: 'Kit 5 un.', preco: 99, img: 'kit-fit-5', fundo: '#E3EDD9', antecedencia: 1, desc: '5 marmitas variadas da linha tradicional (frango, patinho e tilápia). Ideal para a semana útil. Encomenda com 1 dia de antecedência.' },
      { nome: 'Kit Fit 10 refeições', destaque: true, rotulo: 'Kit 10 un.', preco: 185, precoDe: 210, img: 'kit-fit-10', fundo: '#DCE8D4', antecedencia: 1, desc: 'Nosso mais pedido: 10 marmitas variadas equilibradas com proteínas grelhadas e legumes. Encomenda com 1 dia de antecedência.' },
      { nome: 'Kit Low Carb 10 refeições', rotulo: 'Low Carb 10 un.', preco: 209, img: 'kit-lowcarb-10', fundo: '#E0EBE0', antecedencia: 1, desc: '10 refeições com baixo teor de carboidrato (salmão, carne e frango com legumes). Encomenda com 1 dia de antecedência.' }
    ]},
    { id: 'tradicionais', nome: 'Tradicionais', palavra: 'PRATOS', opcoes: [
        { nome: 'Tamanho', min: 1, max: 1, itens: [['300 g', 0], ['400 g', 5], ['500 g', 10]] },
        { nome: 'Extras', min: 0, max: 2, itens: [['Proteína extra (+50 g)', 7], ['Azeite extravirgem', 2]] }
      ], itens: [
      { nome: 'Frango com batata-doce', destaque: true, rotulo: 'Frango e batata', preco: 22, img: 'marmita-frango-batata-doce', fundo: '#EDF0DC', desc: 'Filé de frango grelhado fatiado, cubos de batata-doce assada com ervas e brócolis ao vapor.' },
      { nome: 'Patinho com arroz e brócolis', rotulo: 'Patinho', preco: 24, img: 'marmita-patinho-arroz-brocolis', fundo: '#EADFD2', desc: 'Patinho moído refogado bem temperado, arroz integral soltinho, brócolis e cenoura.' },
      { nome: 'Strogonoff fit de frango', rotulo: 'Strogonoff fit', preco: 24, img: 'marmita-strogonoff-fit', fundo: '#F0E3CE', desc: 'Strogonoff leve de frango com cogumelos frescos, arroz integral e chips de batata-doce.' },
      { nome: 'Filé de tilápia grelhado', rotulo: 'Tilápia', preco: 26, img: 'marmita-file-tilapia', fundo: '#F2EBD0', desc: 'Tilápia com ervas e limão, purê cremoso de mandioquinha e vagem salteada.' }
    ]},
    { id: 'lowcarb', nome: 'Low carb', palavra: 'LOW CARB', opcoes: [
        { nome: 'Tamanho', min: 1, max: 1, itens: [['300 g', 0], ['400 g', 6]] }
      ], itens: [
      { nome: 'Frango com abobrinha', rotulo: 'Frango abobrinha', preco: 23, img: 'lowcarb-frango-abobrinha', fundo: '#E1ECD8', desc: 'Tiras de frango grelhado, espaguete de abobrinha no azeite e tomates-cereja confitados.' },
      { nome: 'Carne acebolada e couve-flor', rotulo: 'Carne couve-flor', preco: 26, img: 'lowcarb-carne-couve-flor', fundo: '#ECE2D2', desc: 'Tiras de carne bovina acebolada, arroz de couve-flor com salsinha e pimentões assados.' },
      { nome: 'Salmão com legumes', selo: 'Novidade', rotulo: 'Salmão', preco: 34, img: 'lowcarb-salmao-legumes', fundo: '#F3DDD0', desc: 'Posta de salmão grelhado com gergelim, aspargos verdes e mix de legumes assados.' }
    ]},
    { id: 'caldos', nome: 'Caldos e bowls', palavra: 'BOWLS', escala: 0.94, opcoes: [
        { nome: 'Adicionais', min: 0, max: 2, itens: [['Sementes tostadas', 3], ['Queijo branco ralado', 4]] }
      ], itens: [
      { nome: 'Caldo de abóbora com frango', rotulo: 'Caldo abóbora', preco: 21, img: 'caldo-abobora-frango', fundo: '#F2DFC6', desc: 'Caldo cremoso de abóbora cabotiá com frango desfiado e sementes tostadas. 400 ml.' },
      { nome: 'Caldo verde fit', rotulo: 'Caldo verde', preco: 20, img: 'caldo-verde-fit', fundo: '#D9E8CE', desc: 'Versão leve com couve fatiada fininha, frango desfiado e fio de azeite. 400 ml.' },
      { nome: 'Bowl proteico de quinoa', rotulo: 'Bowl quinoa', preco: 28, img: 'bowl-proteico-quinoa', fundo: '#E3EDD6', desc: 'Quinoa colorida, cubos de frango grelhado, abacate, edamame e tomate-cereja.' }
    ]},
    { id: 'lanches', nome: 'Lanches e sucos', palavra: 'DETOX', escala: 0.9, itens: [
      { nome: 'Coxinha fit assada (4 un.)', rotulo: 'Coxinha fit', preco: 19, img: 'lanche-salgado-maromba', fundo: '#EFE2C8', desc: 'Massa de batata-doce e aveia com recheio farto de frango temperado. Sem fritura.' },
      { nome: 'Suco verde detox', rotulo: 'Suco verde', preco: 12, img: 'suco-verde-detox', fundo: '#DCECD0', desc: 'Couve, maçã verde, pepino, limão e hortelã prensados a frio. 300 ml.' },
      { nome: 'Suco de frutas vermelhas', rotulo: 'Frutas vermelhas', preco: 14, img: 'suco-frutas-vermelhas', fundo: '#F2D2D8', desc: 'Morango, amora e mirtilo naturais sem açúcar adicionado. 300 ml.' }
    ]}
  ],
  faixa: ['kit-fit-10', 'marmita-frango-batata-doce', 'lowcarb-salmao-legumes', 'bowl-proteico-quinoa', 'marmita-strogonoff-fit', 'suco-verde-detox', 'caldo-abobora-frango', 'marmita-file-tilapia', 'lanche-salgado-maromba', 'suco-frutas-vermelhas'],
  hero: 'hero',
  loja: {
    supabase: { url: 'https://pyegiafmaedrgoklqbtt.supabase.co', chave: 'sb_publishable_r4ScrQXRb_PXm-BaqNpcLw_q0D-X1ax' },
    pix: { chave: '865c5504-92e0-475e-ae1f-784c704a58ab', nome: 'LEVE EXEMPLO', cidade: 'GOIANIA', exemplo: true },
    horario: { dias: [1, 2, 3, 4, 5, 6], abre: '08:00', fecha: '18:00', intervalo: 30, preparoMin: 40, diasParaFrente: 14, fechado: ['12-25', '01-01'] },
    retirada: { endereco: 'Rua de Exemplo, 123, Setor Bueno', tempo: 'Pronto em cerca de 40 minutos' },
    entrega: { minimo: 35, gratisAcima: 150, tempo: '50 a 70 minutos', bairros: [
      ['Setor Bueno', 6], ['Setor Marista', 7], ['Setor Oeste', 7], ['Setor Sul', 8], ['Centro', 8],
      ['Jardim América', 9], ['Jardim Goiás', 10], ['Setor Pedro Ludovico', 10], ['Parque Amazônia', 12], ['Setor Coimbra', 12]
    ]},
    cupons: [
      { codigo: 'LEVE10', tipo: 'pct', valor: 10, minimo: 90, texto: '10% de desconto em pedidos a partir de R$ 90,00' },
      { codigo: 'FIT10', tipo: 'valor', valor: 10, minimo: 120, texto: 'R$ 10,00 de desconto em pedidos a partir de R$ 120,00' }
    ],
    dicaCupom: 'Na prévia, teste os cupons LEVE10 e FIT10.',
    empresa: { nome: 'Leve Exemplo Marmitas Fit (dados de exemplo)', cnpj: '00.000.000/0001-00', endereco: 'Rua de Exemplo, 123, Setor Bueno, Goiânia - GO' },
    painel: 'painel/'
  }
};
