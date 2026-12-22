// Catálogo Compacto (até ~40 itens) — dados do modelo. Imagens reais reaproveitadas de ../papelaria/img/<img>.webp
// Preços, códigos e produtos ilustrativos. Opções: cada grupo é de escolha única [rótulo, acréscimo/desconto em R$].
window.CATALOGO = {
  id: 'catalogo-compacto',
  nome: 'Loja Compacta',
  subtitulo: 'Papelaria & Escritório',
  whatsapp: '5562994024674',
  whatsappFmt: '(62) 99402-4674',
  imgBase: '../papelaria/img/',
  imgExt: 'webp',
  saudacao: 'Olá, equipe {loja}! Segue meu pedido feito pelo catálogo digital:',
  entrega: {
    tempo: 'Entrega em até 24h úteis',
    gratisAcima: 200,
    bairros: [
      ['Centro', 10],
      ['Setor Bueno', 12],
      ['Setor Marista', 12],
      ['Setor Oeste', 12],
      ['Jardim Goiás', 14],
      ['Setor Campinas', 16],
      ['Alphaville / Condomínios', 22],
      ['Outro bairro / a combinar', 20]
    ]
  },
  retirada: 'Retirada no balcão · pronto em ~2h úteis',
  boleto: { prazos: [7, 14, 21, 28] },
  pix: { chave: '62994024674', nome: 'LOJA COMPACTA', cidade: 'GOIANIA' },
  cats: [
    {
      id: 'escolar', nome: 'Escolar', palavra: 'ESCOLAR', fundo: '#EEF3F8',
      itens: [
        { id: 'kit-escolar-completo', img: 'kit-escolar-completo', nome: 'Kit Material Escolar Completo', cod: 101, preco: 189.90, precoDe: 219.90, destaque: true,
          desc: 'Cadernos, lápis de cor, canetas, tesoura, cola, borracha e apontador em embalagem organizada.',
          opcoes: [{ nome: 'Tamanho', itens: [['Fundamental I', 0], ['Fundamental II', 35], ['Ensino Médio', 55]] }] },
        { id: 'mochila-executiva-escolar', img: 'mochila-executiva-escolar', nome: 'Mochila Escolar e Notebook 28L', cod: 102, preco: 159.90,
          desc: 'Poliéster impermeável, compartimento acolchoado para notebook até 15,6", bolsos laterais e alças ergonômicas.',
          opcoes: [{ nome: 'Cor', itens: [['Azul-marinho', 0], ['Preto', 0], ['Cinza grafite', 0]] }] },
        { id: 'estojo-box-organizador', img: 'estojo-box-organizador', nome: 'Estojo Box Organizador', cod: 103, preco: 54.90,
          desc: 'Estojo estruturado com elásticos internos e amplo espaço para canetas, marca-textos, régua e borracha.',
          opcoes: [{ nome: 'Cor', itens: [['Terracota', 0], ['Azul petróleo', 0], ['Bege areia', 0]] }] },
        { id: 'lapis-de-cor-24', img: 'lapis-de-cor-24', nome: 'Lápis de Cor Sextavado', cod: 104, preco: 32.90,
          desc: 'Caixa de lápis de cor pigmentados, ponta macia e resistente, ideal para desenho escolar e pintura.',
          opcoes: [{ nome: 'Embalagem', itens: [['12 cores', -12], ['24 cores', 0], ['36 cores', 18]] }] },
        { id: 'caderno-universitario-10m', img: 'caderno-universitario-10m', nome: 'Caderno Universitário Capa Dura', cod: 105, preco: 39.90,
          desc: 'Espiral, capa dura, folhas pautadas 56g/m², divisórias coloridas e bolsa plástica interna.',
          opcoes: [{ nome: 'Tamanho', itens: [['1 matéria (80 fl)', -16], ['10 matérias (160 fl)', 0], ['15 matérias (240 fl)', 14]] }] },
        { id: 'kit-geometria-compasso', img: 'kit-geometria-compasso', nome: 'Kit Geometria com Compasso', cod: 106, preco: 28.90,
          desc: 'Compasso metálico, transferidor, esquadros e régua 30 cm em estojo rígido transparente.' }
      ]
    },
    {
      id: 'escritorio', nome: 'Escritório', palavra: 'ESCRITÓRIO', fundo: '#F2F0EC',
      itens: [
        { id: 'resma-sulfite-a4-500', img: 'resma-sulfite-a4-500', nome: 'Papel Sulfite A4 75g · 500 Folhas', cod: 201, preco: 29.90, destaque: true,
          desc: 'Papel alcalino ultra branco A4 para impressão jato de tinta e laser sem atolamento. Avulso ou caixa fechada.',
          opcoes: [{ nome: 'Embalagem', itens: [['1 resma (500 fl)', 0], ['Caixa c/ 5 resmas', 110], ['Caixa c/ 10 resmas', 240]] }] },
        { id: 'grampeador-mesa-metalico', img: 'grampeador-mesa-metalico', nome: 'Grampeador de Mesa Metálico', cod: 202, preco: 44.90,
          desc: 'Estrutura inteiriça em aço, base antiderrapante, até 25 folhas (grampos 26/6).' },
        { id: 'caixa-organizadora-tampa', img: 'caixa-organizadora-tampa', nome: 'Caixa Organizadora com Tampa', cod: 203, preco: 48.90,
          desc: 'Caixa rígida empilhável com trava lateral para arquivar documentos, pastas e materiais.',
          opcoes: [{ nome: 'Tamanho', itens: [['12 litros', 0], ['22 litros', 18], ['36 litros', 36]] }] },
        { id: 'pasta-sanfonada-12', img: 'pasta-sanfonada-12', nome: 'Pasta Sanfonada A4 · 12 Divisórias', cod: 204, preco: 36.90,
          desc: 'Polipropileno fosco com 12 divisórias, abas identificadoras e fecho em elástico.' },
        { id: 'calculadora-mesa-12', img: 'calculadora-mesa-12', nome: 'Calculadora de Mesa 12 Dígitos', cod: 205, preco: 52.90,
          desc: 'Visor amplo inclinado, teclas grandes de toque suave e energia solar + pilha.' },
        { id: 'kit-blocos-adesivos', img: 'kit-blocos-adesivos', nome: 'Kit Blocos Adesivos Reposicionáveis', cod: 206, preco: 24.90, precoDe: 29.90,
          desc: '4 blocos autoadesivos 76×76 mm em cores suaves mais marcadores de página.' }
      ]
    },
    {
      id: 'cadernos', nome: 'Cadernos', palavra: 'CADERNOS', fundo: '#F6EFEA',
      itens: [
        { id: 'caderno-inteligente-a5', img: 'caderno-inteligente-a5', nome: 'Caderno de Discos Reposicionável', cod: 301, preco: 94.90, destaque: true,
          desc: 'Capa rígida minimalista com discos reforçados: tire, reorganize e acrescente folhas.',
          opcoes: [
            { nome: 'Tamanho', itens: [['A5 (médio)', 0], ['Colegial (grande)', 25]] },
            { nome: 'Cor', itens: [['Azul-marinho', 0], ['Terracota', 0], ['Off-white', 0]] }
          ] },
        { id: 'agenda-executiva-anual', img: 'agenda-executiva-anual', nome: 'Agenda Executiva Diária Capa Dura', cod: 302, preco: 64.90,
          desc: 'Um dia por página, marcador de cetim, papel creme 70g e acabamento executivo texturizado.' },
        { id: 'planner-semanal-mesa', img: 'planner-semanal-mesa', nome: 'Planner Semanal de Mesa · 52 Folhas', cod: 303, preco: 34.90,
          desc: 'Bloco horizontal destacável com visão da semana, prioridades e espaço para notas.' },
        { id: 'caderno-pontilhado-bujo', img: 'caderno-pontilhado-bujo', nome: 'Caderno Pontilhado Costurado 90g', cod: 304, preco: 58.90,
          desc: 'Estilo bullet journal, 160 páginas pontilhadas em papel encorpado que não transfere tinta.' },
        { id: 'bloco-notas-bolso', img: 'bloco-notas-bolso', nome: 'Caderneta de Bolso com Elástico', cod: 305, preco: 26.90,
          desc: 'Formato compacto 9×14 cm, cantos arredondados, fechamento em elástico e folhas lisas.' },
        { id: 'fichario-universitario-argolado', img: 'fichario-universitario-argolado', nome: 'Fichário Universitário 4 Argolas', cod: 306, preco: 109.90,
          desc: 'Ferragem 4 argolas, fechamento em zíper, alça removível e refil inicial de 96 folhas.',
          opcoes: [{ nome: 'Cor', itens: [['Azul-marinho', 0], ['Preto', 0], ['Terracota', 0]] }] }
      ]
    },
    {
      id: 'artes', nome: 'Artes', palavra: 'ARTES', fundo: '#F3EFF6',
      itens: [
        { id: 'kit-brush-pen-24', img: 'kit-brush-pen-24', nome: 'Kit Brush Pen Ponta Pincel · 24 Cores', cod: 401, preco: 79.90, precoDe: 94.90, destaque: true,
          desc: 'Estojo com 24 canetas ponta pincel flexível à base d’água para lettering e caligrafia.' },
        { id: 'kit-marca-texto-pastel', img: 'kit-marca-texto-pastel', nome: 'Kit Marca-Texto Tons Pastel', cod: 402, preco: 29.90,
          desc: 'Ponta chanfrada firme, traço fino ou largo, cores suaves que não mancham o verso.',
          opcoes: [{ nome: 'Embalagem', itens: [['6 unidades', 0], ['12 unidades', 24]] }] },
        { id: 'conjunto-tinta-acrilica', img: 'conjunto-tinta-acrilica', nome: 'Conjunto Tinta Acrílica + Pincéis', cod: 403, preco: 68.90,
          desc: '12 tubos de tinta acrílica de secagem rápida com 3 pincéis de cerdas sintéticas.' },
        { id: 'bloco-papel-aquarela', img: 'bloco-papel-aquarela', nome: 'Bloco Aquarela e Desenho A4 300g', cod: 404, preco: 42.90,
          desc: '12 folhas texturizadas de alta gramatura, livre de ácido, ótimas para técnicas úmidas.' },
        { id: 'kit-washi-tape', img: 'kit-washi-tape', nome: 'Kit Fitas Washi Tape · 10 Rolos', cod: 405, preco: 34.90,
          desc: 'Fitas de papel em tons neutros, geométricos e botânicos para decorar planners e embalagens.' },
        { id: 'caneta-fineliner-12', img: 'caneta-fineliner-12', nome: 'Canetas Fineliner 0.4mm · 12 Cores', cod: 406, preco: 46.90,
          desc: 'Ponta ultrafina com reforço metálico para contornos precisos e anotações detalhadas.' }
      ]
    }
  ]
};
