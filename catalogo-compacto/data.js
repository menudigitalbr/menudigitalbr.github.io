/* Dados da loja: até 40 produtos em 3 a 5 categorias.
   Para montar a loja de um cliente, troque só este arquivo. Preços, códigos e produtos ilustrativos.

   PRODUTO
   preco    = preço da opção sem acréscimo.
   precoDe  = preço antigo (aparece riscado). O acréscimo da opção é somado nos dois preços.
   destaque = produto que abre a categoria no palco e ganha o selo "Mais pedido" (um por categoria).
   busca    = outras palavras que o cliente pode digitar (não aparecem na tela). As opções já entram na busca sozinhas.
   img      = nome da foto em imgBase; a versão leve de 400 px fica em ../catalogo-comum/mini/.

   OPÇÕES (cada grupo é de escolha única)
   itens    = [nome, acréscimo em R$ (pode ser negativo), cor da bolinha (só para cores)].
   A opção com acréscimo 0 vem marcada. fotoCor = cor que aparece na foto, para avisar quando a escolhida for outra. */
window.CATALOGO = {
  /* ---------- Loja ---------- */
  nome: 'Loja Compacta',
  subtitulo: 'Papelaria & Escritório',
  whatsapp: '5562994024674',
  whatsappFmt: '(62) 99402-4674',
  saudacao: 'Olá, equipe {loja}! Segue meu pedido feito pelo catálogo digital:',

  /* ---------- Regras de entrega, retirada e pagamento ---------- */
  retirada: 'Fica pronto em até 2 horas, em horário comercial.',
  entrega: {
    prazo: 'Entrega em até 1 dia útil.',
    gratisAcima: 200,
    bairros: [ // [bairro, taxa em R$]; taxa null = valor combinado no WhatsApp
      ['Centro', 10],
      ['Setor Bueno', 12],
      ['Setor Marista', 12],
      ['Setor Oeste', 12],
      ['Jardim Goiás', 14],
      ['Setor Campinas', 16],
      ['Alphaville e condomínios', 22],
      ['Outro bairro', null]
    ]
  },
  boleto: { prazos: [7, 14, 21, 28] }, // dias

  /* ---------- Produtos ---------- */
  imgBase: '../papelaria/img/',
  imgExt: 'webp',
  cats: [
    {
      id: 'escolar', nome: 'Escolar', palavra: 'ESCOLAR', fundo: '#E4ECF5',
      itens: [
        { id: 'kit-escolar-completo', img: 'kit-escolar-completo', nome: 'Kit Material Escolar Completo', cod: 101, preco: 189.90, precoDe: 219.90, destaque: true,
          desc: 'Cadernos, lápis de cor, canetas, tesoura, cola, borracha e apontador. Tudo da lista em um kit só.',
          busca: 'lista material escola volta às aulas conjunto fundamental 1 2',
          opcoes: [{ nome: 'Ano escolar', pergunta: 'Escolha o ano escolar', itens: [['1º ao 5º ano', 0], ['6º ao 9º ano', 35], ['Ensino Médio', 55]] }] },
        { id: 'mochila-executiva-escolar', img: 'mochila-executiva-escolar', nome: 'Mochila para Escola e Notebook 28 L', cod: 102, preco: 159.90,
          desc: 'Tecido resistente à água, espaço acolchoado para notebook de até 15,6", bolso frontal com zíper e alças confortáveis.',
          busca: 'bolsa costas computador',
          opcoes: [{ nome: 'Cor', pergunta: 'Escolha a cor', fotoCor: 'Azul-marinho', itens: [['Azul-marinho', 0, '#26354F'], ['Preto', 0, '#1E1E20'], ['Cinza grafite', 0, '#5B5F66']] }] },
        { id: 'estojo-box-organizador', img: 'estojo-box-organizador', nome: 'Estojo Box Organizador', cod: 103, preco: 54.90,
          desc: 'Estojo firme com zíper e alça lateral. Cabem canetas, marca-textos, régua pequena e borracha.',
          busca: 'penal porta lápis canetas',
          opcoes: [{ nome: 'Cor', pergunta: 'Escolha a cor', fotoCor: 'Terracota', itens: [['Terracota', 0, '#A84B2C'], ['Azul-petróleo', 0, '#2F5E6B'], ['Bege areia', 0, '#D8C7A8']] }] },
        { id: 'lapis-de-cor-24', img: 'lapis-de-cor-24', nome: 'Lápis de Cor Sextavado', cod: 104, preco: 32.90,
          desc: 'Caixa de lápis de cor com ponta macia e resistente, para desenho escolar e pintura.',
          busca: 'colorido pintar desenhar',
          opcoes: [{ nome: 'Quantidade de cores', pergunta: 'Escolha a caixa', itens: [['12 cores', -12], ['24 cores', 0], ['36 cores', 18]] }] },
        { id: 'caderno-universitario-10m', img: 'caderno-universitario-10m', nome: 'Caderno Universitário Capa Dura', cod: 105, preco: 39.90,
          desc: 'Espiral metálica, capa dura, folhas pautadas de 56 g e fechamento com elástico.',
          busca: 'matérias espiral pautado',
          opcoes: [{ nome: 'Tamanho', pergunta: 'Escolha o tamanho', itens: [['1 matéria (80 folhas)', -16], ['10 matérias (160 folhas)', 0], ['15 matérias (240 folhas)', 14]] }] },
        { id: 'kit-geometria-compasso', img: 'kit-geometria-compasso', nome: 'Kit Geometria com Compasso', cod: 106, preco: 28.90,
          desc: 'Compasso metálico, transferidor, esquadros e régua de 30 cm.',
          busca: 'régua esquadro matemática' }
      ]
    },
    {
      id: 'escritorio', nome: 'Escritório', palavra: 'ESCRITÓRIO', fundo: '#ECE7DE',
      itens: [
        { id: 'resma-sulfite-a4-500', img: 'resma-sulfite-a4-500', nome: 'Papel Sulfite A4 75 g · 500 Folhas', cod: 201, preco: 29.90, destaque: true,
          desc: 'Papel branco A4 para impressora jato de tinta e laser. Leve um pacote ou a caixa fechada.',
          busca: 'chamex resma ofício impressora xerox',
          opcoes: [{ nome: 'Embalagem', pergunta: 'Escolha a embalagem', itens: [['1 pacote (500 folhas)', 0], ['Caixa com 5 pacotes', 110], ['Caixa com 10 pacotes', 240]] }] },
        { id: 'grampeador-mesa-metalico', img: 'grampeador-mesa-metalico', nome: 'Grampeador de Mesa Metálico', cod: 202, preco: 44.90,
          desc: 'Corpo em metal, base que não escorrega e até 25 folhas por vez (grampo 26/6).',
          busca: 'grampo grampear' },
        { id: 'caixa-organizadora-tampa', img: 'caixa-organizadora-tampa', nome: 'Caixa Organizadora com Tampa', cod: 203, preco: 48.90,
          desc: 'Caixa rígida que pode ser empilhada, com trava lateral, para documentos, pastas e materiais.',
          busca: 'arquivo plástica guardar organizador',
          opcoes: [{ nome: 'Tamanho', pergunta: 'Escolha o tamanho', itens: [['12 litros', 0], ['22 litros', 18], ['36 litros', 36]] }] },
        { id: 'pasta-sanfonada-12', img: 'pasta-sanfonada-12', nome: 'Pasta Sanfonada A4 · 12 Divisórias', cod: 204, preco: 36.90,
          desc: 'Plástico fosco com 12 divisórias, abas para identificar e fecho em elástico.',
          busca: 'documentos arquivo contas' },
        { id: 'calculadora-mesa-12', img: 'calculadora-mesa-12', nome: 'Calculadora de Mesa 12 Dígitos', cod: 205, preco: 52.90,
          desc: 'Visor grande e inclinado, teclas largas e energia solar com pilha de apoio.',
          busca: 'contas somar' },
        { id: 'kit-blocos-adesivos', img: 'kit-blocos-adesivos', nome: 'Kit Blocos Adesivos Reposicionáveis', cod: 206, preco: 24.90, precoDe: 29.90,
          desc: '4 blocos de recado de 76 × 76 mm em cores suaves, mais marcadores de página.',
          busca: 'post-it notas autoadesivo recado lembrete' }
      ]
    },
    {
      id: 'cadernos', nome: 'Cadernos', palavra: 'CADERNOS', fundo: '#F6E7DD',
      itens: [
        { id: 'caderno-inteligente-a5', img: 'caderno-inteligente-a5', nome: 'Caderno de Discos', cod: 301, preco: 94.90, destaque: true,
          desc: 'Capa rígida e folhas presas por discos: tire, mude de lugar e acrescente folhas quando quiser.',
          busca: 'inteligente argola folhas reposicionável reposicionáveis removíveis',
          opcoes: [
            { nome: 'Tamanho', pergunta: 'Escolha o tamanho', itens: [['A5 (médio)', 0], ['Colegial (grande)', 25]] },
            { nome: 'Cor', pergunta: 'Escolha a cor', fotoCor: 'Azul-marinho', itens: [['Azul-marinho', 0, '#26354F'], ['Terracota', 0, '#A84B2C'], ['Off-white', 0, '#F2EEE3']] }
          ] },
        { id: 'agenda-executiva-anual', img: 'agenda-executiva-anual', nome: 'Agenda Executiva Diária Capa Dura', cod: 302, preco: 64.90,
          desc: 'Ano 2027, um dia por página, fita marcadora, papel creme de 70 g e fechamento com elástico.',
          busca: '2027 compromissos calendário ano' },
        { id: 'planner-semanal-mesa', img: 'planner-semanal-mesa', nome: 'Planner Semanal de Mesa · 52 Folhas', cod: 303, preco: 34.90,
          desc: 'Bloco de mesa com folhas destacáveis: a semana inteira à vista e espaço para notas.',
          busca: 'planejador semana organização' },
        { id: 'caderno-pontilhado-bujo', img: 'caderno-pontilhado-bujo', nome: 'Caderno Pontilhado Costurado 90 g', cod: 304, preco: 58.90,
          desc: '160 páginas pontilhadas em papel grosso, que não passa a tinta para o outro lado.',
          busca: 'bullet journal bujo pontos' },
        { id: 'bloco-notas-bolso', img: 'bloco-notas-bolso', nome: 'Caderneta de Bolso com Elástico', cod: 305, preco: 26.90,
          desc: 'Tamanho 9 × 14 cm, cantos arredondados, fechamento com elástico e folhas lisas.',
          busca: 'bloco notas anotações pequeno' },
        { id: 'fichario-universitario-argolado', img: 'fichario-universitario-argolado', nome: 'Fichário Universitário 4 Argolas', cod: 306, preco: 109.90,
          desc: 'Fecha com zíper, tem alça de mão e já vem com 96 folhas.',
          busca: 'argola folhas pasta refil',
          opcoes: [{ nome: 'Cor', pergunta: 'Escolha a cor', fotoCor: 'Cinza grafite', itens: [['Cinza grafite', 0, '#4A4C50'], ['Azul-marinho', 0, '#26354F'], ['Preto', 0, '#1E1E20']] }] }
      ]
    },
    {
      id: 'artes', nome: 'Artes', palavra: 'ARTES', fundo: '#EBE4F3',
      itens: [
        { id: 'kit-brush-pen-24', img: 'kit-brush-pen-24', nome: 'Kit Brush Pen Ponta Pincel · 24 Cores', cod: 401, preco: 79.90, precoDe: 94.90, destaque: true,
          desc: 'Estojo com 24 canetas de ponta pincel, à base de água, para letras decoradas e desenho.',
          busca: 'lettering caligrafia caneta canetinha' },
        { id: 'kit-marca-texto-pastel', img: 'kit-marca-texto-pastel', nome: 'Kit Marca-Texto Tons Pastel', cod: 402, preco: 29.90,
          desc: 'Ponta firme para traço fino ou largo, em cores suaves que não mancham o verso.',
          busca: 'grifa texto destaque caneta',
          opcoes: [{ nome: 'Embalagem', pergunta: 'Escolha a embalagem', itens: [['6 unidades', 0], ['12 unidades', 24]] }] },
        { id: 'conjunto-tinta-acrilica', img: 'conjunto-tinta-acrilica', nome: 'Conjunto Tinta Acrílica + Pincéis', cod: 403, preco: 68.90,
          desc: '6 tubos de tinta acrílica de secagem rápida e 3 pincéis.',
          busca: 'pintura tela quadro' },
        { id: 'bloco-papel-aquarela', img: 'bloco-papel-aquarela', nome: 'Bloco Aquarela e Desenho A4 300 g', cod: 404, preco: 42.90,
          desc: '12 folhas grossas com textura, próprias para aquarela e outras pinturas com água.',
          busca: 'papel pintura folha' },
        { id: 'kit-washi-tape', img: 'kit-washi-tape', nome: 'Kit Fitas Washi Tape · 10 Rolos', cod: 405, preco: 34.90,
          desc: 'Fitas de papel com estampas para enfeitar cadernos, planners e embalagens.',
          busca: 'fita adesiva decorada durex' },
        { id: 'caneta-fineliner-12', img: 'caneta-fineliner-12', nome: 'Canetas Fineliner 0,4 mm · 12 Cores', cod: 406, preco: 46.90,
          desc: 'Ponta ultrafina com reforço de metal, para contornos e anotações com letra pequena.',
          busca: 'colorida ponta fina hidrográfica' }
      ]
    }
  ]
};
