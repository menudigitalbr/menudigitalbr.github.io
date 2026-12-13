// Configuração do cardápio premium (protótipo): mesmo motor do cardápio simples + bloco loja (pedido completo).
// Configuração do cardápio de demonstração. Para outro tipo de negócio (açaí, salgados, churrasco...),
// copie a pasta, troque as imagens em img/ e edite só este arquivo.
window.CARDAPIO = {
  id: 'doceria-premium',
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
    aviso: ['Prévia do cardápio completo, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    avisoLoja: ['Prévia do cardápio completo para {loja}, com produtos e preços de exemplo.', 'Os pedidos de teste vão para o painel de exemplo da loja.'],
    vitrine: 'Toque num produto para ver de perto e montar seu pedido.',
    frase: 'Bolos, fatias, doces no copo, brownies e cookies.',
    fraseSub: 'Monte a sacola, escolha o dia e pague no Pix, tudo por aqui.',
    rodape: 'FAÇA SEU PEDIDO',
    fim: 'Pedido enviado pelo WhatsApp, já com itens, total, nome e data.'
  },
  regras: [
    ['Como pedir', 'Escolha os produtos, confira a sacola, diga quando quer receber e pague no Pix ou na entrega.'],
    ['Encomendas', 'Bolos inteiros e tortas com 2 dias de antecedência. Fatias, copos e brownies a pronta entrega.'],
    ['Cancelamento', 'Encomendas podem ser alteradas ou canceladas até 1 dia antes da data combinada.']
  ],
  // Bloco de informações da loja (valores de exemplo)
  infos: [
    ['Horário', 'Terça a sábado, das 9h às 18h.'],
    ['Pagamento', 'Pix na hora pelo cardápio, cartão na entrega ou dinheiro.'],
    ['Entrega', 'Entregamos na região, com taxa conforme o bairro. Ou retire na loja.']
  ],
  // url vazio: o botão mostra a dica em vez de abrir um perfil
  instagram: { usuario: '@doceexemplo', url: '', dica: 'Aqui entra o Instagram da sua loja.' },
  // No carrinho: data a partir de hoje + forma de receber
  pedido: { diasMinimos: 0, retirada: 'Retirar na loja', entrega: 'Entrega' },
  // Seção final para o dono do negócio (sai no rodapé)
  convite: {
    titulo: 'Gostou? Esse pode ser o cardápio da sua doceria.',
    tituloLoja: '{loja}, esse pode ser o seu cardápio.',
    texto: 'Com opções e adicionais em cada produto, busca, cupom, entrega por bairro, pedido agendado, Pix na hora e um painel onde você muda preços, marca o que esgotou e acompanha cada pedido.',
    botao: 'Quero o cardápio completo',
    mensagem: 'Oi, Renato! Vi a prévia do cardápio completo e quero saber mais.',
    mensagemLoja: 'Oi, Renato! Vi a prévia do cardápio completo com o nome {loja} e quero saber mais.'
  },
  // Cada tela: nome, palavra grande do fundo, escala opcional do produto (0.9 = 10% menor) e itens.
  // destaque: true põe o selo 'Mais pedido' no item. precoDe: preço antigo (aparece riscado). selo: 'Novidade', por exemplo.
  // opcoes (na tela ou no item): grupos com min e max; cada opção é [nome, preço a mais]. min 1 = obrigatório.
  // (antes: nome, palavra grande do fundo e itens. img = arquivo em img/ (sem .webp); fundo = cor do "mundo".
  telas: [
    { id: 'bolos', nome: 'Bolos', palavra: 'BOLOS', opcoes: [
        { nome: 'É para presente?', min: 1, max: 1, itens: [['Não, é para mim', 0], ['Sim, com cartão escrito', 4]] },
        { nome: 'Adicionais', min: 0, max: 2, itens: [['Morangos frescos', 6], ['Granulado belga extra', 3]] }
      ], itens: [
      { nome: 'Bolo de cenoura com chocolate', destaque: true, rotulo: 'Cenoura com chocolate', preco: 49, img: 'bolo-cenoura-chocolate', fundo: '#F3CBA8', desc: 'Massa de cenoura fofinha com cobertura cremosa de chocolate e granulado. Inteiro, serve até 10 pessoas. Encomenda com 2 dias de antecedência.', antecedencia: 2 },
      { nome: 'Bolo Matilda', rotulo: 'Matilda', preco: 22, img: 'bolo-matilda', fundo: '#DDBBA2', desc: 'Massa de chocolate, recheio de brigadeiro meio amargo e calda de chocolate por cima. Cerca de 250 g.' },
      { nome: 'Bolo nuvem', rotulo: 'Nuvem', preco: 22, img: 'bolo-nuvem', fundo: '#EDE3DA', desc: 'Massa de cacau, recheio de brigadeiro meio amargo e cobertura leve de chantininho. Cerca de 250 g.' },
      { nome: 'Bolo gelado de abacaxi com coco', rotulo: 'Gelado de abacaxi', preco: 16, img: 'bolo-gelado-abacaxi-coco', fundo: '#F4E3A8', desc: 'Massa molhadinha com creme de coco, pedaços de abacaxi e coco ralado. Servido gelado.' }
    ]},
    { id: 'fatias', nome: 'Fatias', palavra: 'FATIAS', opcoes: [
        { nome: 'Adicionais', min: 0, max: 2, itens: [['Bola de sorvete de creme', 7], ['Calda de chocolate extra', 3]] }
      ], itens: [
      { nome: 'Fatia Ferrero', destaque: true, rotulo: 'Ferrero', preco: 26, img: 'fatia-ferrero', fundo: '#DCBFA3', desc: 'Massa de chocolate, brigadeiro meio amargo com crocante de avelã e cobertura de creme de chocolate.' },
      { nome: 'Fatia maracujá com chocolate', rotulo: 'Maracujá com chocolate', preco: 25, img: 'fatia-maracuja-chocolate', fundo: '#F1D594', desc: 'Massa de chocolate, creme de maracujá feito com a fruta e brigadeiro 50% cacau.' },
      { nome: 'Fatia Kinder Bueno', rotulo: 'Kinder Bueno', preco: 27, img: 'fatia-kinder-bueno', fundo: '#E6CDB4', desc: 'Massa de chocolate, creme de ninho com avelã e um pedaço de Kinder Bueno por cima.' },
      { nome: 'Fatia dois amores', rotulo: 'Dois amores', preco: 24, img: 'fatia-dois-amores', fundo: '#E4C9AE', desc: 'Brigadeiro meio amargo e brigadeiro de ninho sobre massa de chocolate.' }
    ]},
    { id: 'copos', nome: 'Doces no copo', palavra: 'NO COPO', escala: 0.9, opcoes: [
        { nome: 'Adicionais', min: 0, max: 3, itens: [['Nutella extra', 5], ['Morangos extras', 4], ['Leite Ninho por cima', 2]] }
      ], itens: [
      { nome: 'Copo ninho, Nutella e morango', rotulo: 'Ninho, Nutella e morango', preco: 22, img: 'copo-ninho-nutella-morango', fundo: '#F6CDD3', desc: 'Camadas de brigadeiro de ninho, Nutella e morangos frescos. 300 ml.' },
      { nome: 'Copo brownie com ninho e Nutella', rotulo: 'Brownie com ninho', preco: 22, img: 'copo-brownie-ninho-nutella', fundo: '#E2C6B4', desc: 'Pedaços de brownie, brigadeiro meio amargo, creme de ninho e Nutella. 300 ml.' },
      { nome: 'Copo nuvem de morango', selo: 'Novidade', rotulo: 'Nuvem de morango', preco: 20, img: 'copo-nuvem-morango', fundo: '#F7D7DC', desc: 'Mousse de ninho, geleia de morango da casa e chantininho por cima. 300 ml.' }
    ]},
    { id: 'brownies', nome: 'Brownies', palavra: 'BROWNIE', opcoes: [
        { nome: 'Calda', min: 1, max: 1, itens: [['Sem calda', 0], ['Chocolate', 0], ['Doce de leite', 0]] },
        { nome: 'Acompanhamento', min: 0, max: 1, itens: [['Bola de sorvete de creme', 7]] }
      ], itens: [
      { nome: 'Brownie supreme', destaque: true, rotulo: 'Supreme', preco: 28, precoDe: 32, img: 'brownie-supreme', fundo: '#F5CACF', desc: 'Dois discos de brownie com brigadeiro de ninho, Nutella e morangos frescos.' },
      { nome: 'Brownie Kinder Bueno', rotulo: 'Kinder Bueno', preco: 22, img: 'brownie-kinder-bueno', fundo: '#EBDAC6', desc: 'Brownie com creme de ninho, Nutella e um pedaço de Kinder Bueno.' },
      { nome: 'Brownie Ferrero', rotulo: 'Ferrero', preco: 22, img: 'brownie-ferrero', fundo: '#DDBC9E', desc: 'Brownie com creme de chocolate, Nutella, crocante de avelã e um bombom Ferrero Rocher.' }
    ]},
    { id: 'cookies', nome: 'Cookies', palavra: 'COOKIES', opcoes: [
        { nome: 'Embalagem', min: 1, max: 1, itens: [['Saquinho simples', 0], ['Caixinha de presente', 5]] }
      ], itens: [
      { nome: 'Cookie red velvet', rotulo: 'Red velvet', preco: 14, img: 'cookie-red-velvet', fundo: '#EDBDBA', desc: 'Massa red velvet com recheio cremoso de chocolate branco.' },
      { nome: 'Ice cookie de doce de leite', rotulo: 'Ice cookie', preco: 20, img: 'ice-cookie', fundo: '#EFD6B8', desc: 'Sorvete de creme com cookie recheado de doce de leite por cima. Aqueça o cookie por 30 segundos.' },
      { nome: 'Torta cookie com Nutella', rotulo: 'Torta cookie inteira', preco: 79, img: 'torta-cookie-nutella', fundo: '#E8CBA6', desc: 'Massa de cookie com gotas de chocolate e recheio generoso de Nutella. Inteira, 8 fatias. Encomenda com 1 dia de antecedência.', antecedencia: 1 }
    ]}
  ],
  // Produtos da faixa deslizante (no fim da página) e imagem da frase
  faixa: ['bolo-nuvem', 'copo-ninho-nutella-morango', 'fatia-ferrero', 'brownie-supreme', 'cookie-red-velvet', 'copo-nuvem-morango', 'bolo-cenoura-chocolate', 'fatia-maracuja-chocolate', 'brownie-ferrero', 'ice-cookie', 'fatia-kinder-bueno', 'copo-brownie-ninho-nutella'],
  hero: 'hero'
  ,
  // ---------- Cardápio premium: pedido completo ----------
  loja: {
    // Banco gratuito (Supabase). A chave publicável só cria pedido e consulta o próprio pedido; o painel pede senha.
    supabase: { url: 'https://pyegiafmaedrgoklqbtt.supabase.co', chave: 'sb_publishable_r4ScrQXRb_PXm-BaqNpcLw_q0D-X1ax' },
    // Pix de EXEMPLO: chave aleatória inventada. Troque pela chave da loja no cardápio de verdade.
    pix: { chave: '865c5504-92e0-475e-ae1f-784c704a58ab', nome: 'DOCE EXEMPLO', cidade: 'GOIANIA', exemplo: true },
    // 0 = domingo ... 6 = sábado
    horario: { dias: [2, 3, 4, 5, 6], abre: '09:00', fecha: '18:00', intervalo: 30, preparoMin: 40, diasParaFrente: 14,
      fechado: ['12-25', '01-01'] }, // feriados (mês-dia) sem pedidos
    retirada: { endereco: 'Rua de Exemplo, 123, Setor Bueno', tempo: 'Pronto em cerca de 40 minutos' },
    entrega: { minimo: 30, gratisAcima: 100, tempo: '50 a 70 minutos', bairros: [
      ['Setor Bueno', 6], ['Setor Marista', 7], ['Setor Oeste', 7], ['Setor Sul', 8], ['Centro', 8], ['Jardim América', 9],
      ['Jardim Goiás', 10], ['Setor Pedro Ludovico', 10], ['Parque Amazônia', 12], ['Setor Coimbra', 12]
    ]},
    cupons: [
      { codigo: 'BEMVINDO10', tipo: 'pct', valor: 10, minimo: 40, texto: '10% de desconto em pedidos a partir de R$ 40,00' },
      { codigo: 'DOCE5', tipo: 'valor', valor: 5, minimo: 50, texto: 'R$ 5,00 de desconto em pedidos a partir de R$ 50,00' }
    ],
    dicaCupom: 'Na prévia, teste os cupons BEMVINDO10 e DOCE5.',
    // Rodapé: dados da empresa (de exemplo na prévia)
    empresa: { nome: 'Doce Exemplo Confeitaria (dados de exemplo)', cnpj: '00.000.000/0001-00', endereco: 'Rua de Exemplo, 123, Setor Bueno, Goiânia - GO' },
    painel: 'painel/'
  }
};
