/* Dados da loja: 240 produtos de exemplo (códigos 1001 a 1240).
   Para usar em um cliente real, troque aqui: LOJA, FOTOS, CATEGORIAS, PRODUTOS, DESTAQUES e KITS.
   As fotos são as que já existem em ../papelaria/img/ e ../multclean/img/. */
(function () {
  'use strict';

  /* ---------- 1. Regras e textos da loja ---------- */
  const LOJA = {
    nome: 'Loja Grande', // aparece quando o link não traz ?loja=nome
    chaveCarrinho: 'cat-grande-cart',
    porPagina: 24, // produtos por vez em "Carregar mais"
    freteGratis: 300, // valor em produtos que libera a entrega grátis
    minimoEntrega: 80,
    cupom: { codigo: 'ATACADO10', porcento: 10, minimo: 150 },
    boleto: [
      { dias: 14, minimo: 250 },
      { dias: 21, minimo: 350 },
      { dias: 28, minimo: 500 }
    ],
    // Outro jeito de pedir exatamente este produto (na lista pronta já entra na soma)
    apelidos: {
      'papel a4': '1031', 'folha a4': '1031', 'folha sulfite': '1031', 'papel sulfite': '1031', 'papel sulfite a4': '1031', 'sulfite': '1031', 'sulfite a4': '1031', 'resma': '1031', 'resma a4': '1031', 'resma sulfite': '1031', 'resma de papel': '1031',
      'post it': '1032', 'postit': '1032', 'caneta': '1020', 'caixa': '1042', 'luva': '1191', 'luva latex': '1191', 'luva de latex': '1191', 'luva descartavel': '1191', 'luva de limpeza': '1193', 'luva de borracha': '1193',
      'mop': '1151', 'mop giratorio': '1151', 'mop 360': '1151', 'papel de banheiro': '1181', 'mascara': '1192', 'pff2': '1194', 'agenda': '1071', 'agenda 2027': '1071'
    },
    // Marca ou nome que a loja não tem, mas lembra outro produto (mostra como parecido e pede confirmação)
    lembra: { chamex: 'sulfite', report: 'sulfite', bic: 'caneta', esferografica: 'caneta', omo: 'sabao em po', vanish: 'tira manchas', durex: 'fita', canson: 'bloco desenho', ecotank: 'tinta tanque', borracha: 'kit escolar', bombril: 'esponja' },
    periodos: { manha: 'Manhã (8h às 12h)', tarde: 'Tarde (13h às 18h)' },
    bairros: [
      { nome: 'Centro', taxa: 12 },
      { nome: 'Setor Bueno / Oeste', taxa: 15 },
      { nome: 'Setor Marista / Sul', taxa: 15 },
      { nome: 'Jardim Goiás / Alphaville', taxa: 18 },
      { nome: 'Campinas / Coimbra', taxa: 14 },
      { nome: 'Jardim América / Nova Suíça', taxa: 16 },
      { nome: 'Outro bairro', taxa: 22 }
    ]
  };

  /* ---------- 2. Fotos: [arquivo, o que a foto mostra] ----------
     A descrição vale para todos os produtos que usam a foto. */
  const PAP = '../papelaria/img/';
  const MUL = '../multclean/img/';
  const FOTOS = {
    kitEscolar: [PAP + 'kit-escolar-completo.webp', 'Cadernos, lápis de cor, canetas, tesoura, cola, borracha e apontador.'],
    mochila: [PAP + 'mochila-executiva-escolar.webp', 'Tecido resistente, bolso grande, bolso na frente com zíper e alça de mão.'],
    estojo: [PAP + 'estojo-box-organizador.webp', 'Tecido grosso, zíper de metal e alça na lateral para carregar.'],
    lapis: [PAP + 'lapis-de-cor-24.webp', 'Caixa com tampa e 24 lápis de cores diferentes.'],
    fineliner: [PAP + 'caneta-fineliner-12.webp', 'Canetas de ponta fina em cores variadas. O estojo é de metal.'],
    marcaTexto: [PAP + 'kit-marca-texto-pastel.webp', 'Cores claras: amarelo, verde, laranja, rosa, lilás e azul. Ponta chanfrada.'],
    brush: [PAP + 'kit-brush-pen-24.webp', '24 canetas em tons suaves, em estojo com zíper.'],
    notas: [PAP + 'bloco-notas-bolso.webp', 'Capa dura, elástico para fechar e folhas costuradas. Cabe na bolsa.'],
    geometria: [PAP + 'kit-geometria-compasso.webp', 'Compasso de metal com régua, esquadros e transferidor transparentes.'],
    caixa: [PAP + 'caixa-organizadora-tampa.webp', 'Plástico resistente, tampa com trava nos dois lados e espaço para etiqueta.'],
    resma: [PAP + 'resma-sulfite-a4-500.webp', 'Papel branco para impressora, cópia e uso do dia a dia.'],
    adesivos: [PAP + 'kit-blocos-adesivos.webp', 'Colam e descolam sem marcar. Vêm em 4 cores claras, com marcadores de página.'],
    pasta: [PAP + 'pasta-sanfonada-12.webp', 'Divisórias coloridas por dentro, aba grande e elástico para fechar.'],
    fichario: [PAP + 'fichario-universitario-argolado.webp', 'Capa em tecido, zíper em volta, alça de mão e argolas por dentro.'],
    planner: [PAP + 'planner-semanal-mesa.webp', 'Bloco de mesa com espaço para cada dia da semana. Usou, destacou.'],
    grampeador: [PAP + 'grampeador-mesa-metalico.webp', 'Corpo de metal e base firme que não escorrega. Usa grampo 26/6.'],
    calculadora: [PAP + 'calculadora-mesa-12.webp', 'Visor grande, 12 dígitos e teclas fáceis de ler. Usa luz solar e pilha.'],
    suporte: [PAP + 'suporte-articulado-notebook.webp', 'Alumínio dobrável, com altura regulável e apoio macio que não risca.'],
    mouse: [PAP + 'mouse-sem-fio-ergonomico.webp', 'Sem fio, com formato que acomoda a mão. O receptor USB já vem junto.'],
    agenda: [PAP + 'agenda-executiva-anual.webp', 'Capa com elástico, fitilho para marcar a página e folhas costuradas.'],
    universitario: [PAP + 'caderno-universitario-10m.webp', 'Espiral de metal, capa dura e elástico para fechar.'],
    discos: [PAP + 'caderno-inteligente-a5.webp', 'As folhas saem e voltam para o lugar que você quiser. Capa dura e marcador.'],
    pontilhado: [PAP + 'caderno-pontilhado-bujo.webp', 'Capa dura com elástico e folhas claras, boas para escrever e desenhar.'],
    aquarela: [PAP + 'bloco-papel-aquarela.webp', 'Folhas coladas em cima, fáceis de destacar uma por uma.'],
    tinta: [PAP + 'conjunto-tinta-acrilica.webp', 'Vem com 6 tubos de tinta e 3 pincéis.'],
    fotografico: [PAP + 'papel-fotografico-glossy.webp', 'Folhas lisas e firmes para imprimir em casa ou no escritório.'],
    washi: [PAP + 'kit-washi-tape.webp', 'Rolos com estampas diferentes. Cola e descola sem rasgar o papel.'],
    etiqueta: [PAP + 'bobina-etiquetas-adesivas.webp', 'Folhas A4 com as etiquetas já cortadas. É só escrever ou imprimir e colar.'],
    garrafas: [PAP + 'kit-cartucho-tinta.webp', 'Frascos com bico, para impressora com tanque: preto, azul, rosa e amarelo.'],
    penDrive: [PAP + 'pen-drive-64gb.webp', 'Corpo de metal com argola para chaveiro. Entra em qualquer porta USB comum.'],

    mop360: [MUL + 'balde-mop-360.webp', 'Balde azul com cesto que gira e seca o mop. Vem com cabo e refil de microfibra.'],
    mopInox: [MUL + 'balde-mop-urban-inox.webp', 'Balde com cesto de inox que gira e seca o mop. Vem com cabo e refil.'],
    doblo: [MUL + 'balde-espremedor-doblo.webp', 'Balde com espremedor e 4 rodinhas, para limpar áreas grandes sem esforço.'],
    kitPlaca: [MUL + 'kit-promocional-1-bralimpia.webp', 'Balde com espremedor e rodas, mop com cabo e placa de piso molhado.'],
    lixeira: [MUL + 'lixeira-pedal-bralimpia.webp', 'Abre com o pé, sem encostar a mão na tampa. Plástico fácil de lavar.'],
    sabao: [MUL + 'sabao-po-tuff-cartucho.webp', 'Sabão em pó para lavar roupas brancas e coloridas.'],
    tiraManchas: [MUL + 'tira-manchas-tuff.webp', 'Pó com oxigênio ativo que ajuda a tirar manchas da roupa.'],
    espuma: [MUL + 'espuma-limpadora-azulim.webp', 'Tubo com spray de 300 ml. É só aplicar a espuma e passar um pano.'],
    esponja: [MUL + 'esponja-magica-azulim.webp', 'Tira sujeira de parede, pia e fogão usando só água. Vem com 2 esponjas.'],
    pulverizador: [MUL + 'pulverizador-tramontina.webp', 'Frasco de 1,5 litro com bico regulável. É só bombear e borrifar.'],
    enceradeira: [MUL + 'enceradeira-industrial-cl-plus.webp', 'Para lavar e encerar piso de loja, escola e condomínio. Diga se a tomada é 127 V ou 220 V.'],
    disco: [MUL + 'disco-limpador-bettanin.webp', 'Disco verde para lavar piso. Encaixa na enceradeira industrial.'],
    papelHigienico: [MUL + 'papel-higienico-rolao-start.webp', 'Rolo grande para suporte de parede, ideal para banheiro de empresa.'],
    papelToalha: [MUL + 'papel-toalha-interfolha-start.webp', 'Folhas já separadas para secar as mãos, para usar em suporte de parede.'],
    supRolao: [MUL + 'dispenser-papel-higienico-rolao.webp', 'De parede, transparente: dá para ver quando o papel está acabando.'],
    supInterfolha: [MUL + 'dispenser-papel-toalha-interfolhado.webp', 'De parede, para folhas já separadas. Sai uma folha por vez.'],
    supBobina: [MUL + 'dispenser-papel-toalha-bobina.webp', 'De parede, para rolo grande de papel toalha. Corta a folha no tamanho certo.'],
    saboneteira: [MUL + 'dispenser-sabonete-espuma.webp', 'De parede, para sabonete em espuma. É só apertar o botão.'],
    luvaLatex: [MUL + 'luva-procedimento-descarpack.webp', 'Luva fina de látex para usar uma vez e jogar fora. 100 luvas por caixa.'],
    luvaBorracha: [MUL + 'luva-latex-top-sanro.webp', 'Luva de borracha forrada por dentro e que não escorrega.'],
    mascara: [MUL + 'mascara-tripla-belamask.webp', 'Máscara com 3 camadas e elástico, tamanho único. 50 máscaras por caixa.'],
    respirador: [MUL + 'respirador-dobravel-3m.webp', 'Dobrável, com elástico atrás da cabeça e bom ajuste no rosto.'],
    touca: [MUL + 'touca-descartavel-descarpack.webp', 'Touca com elástico para cobrir todo o cabelo. 100 toucas por pacote.'],
    oculos: [MUL + 'oculos-virtua-3m.webp', 'Lente transparente e leve, com hastes que acompanham o rosto.'],
    cloroTres: [MUL + 'cloro-triaction-aquapool.webp', 'Cloro granulado que trata e clareia a água da piscina. Siga o rótulo.'],
    cloroBalde: [MUL + 'cloro-pool-trat-genco.webp', 'Cloro granulado concentrado, em balde de 10 kg com tampa. Siga o rótulo.'],
    clorador: [MUL + 'clorador-flutuante-genco.webp', 'Boia que solta o cloro aos poucos na água da piscina.'],
    algicida: [MUL + 'algicida-choque-aquapool.webp', 'Evita e trata água verde na piscina. Modo de uso no rótulo.'],
    clarificante: [MUL + 'clarificante-aquapool.webp', 'Junta a sujeira fina e deixa a água transparente. Modo de uso no rótulo.'],
    testes: [MUL + 'estojo-testes-aquapool.webp', 'Mede o pH e o cloro da água em poucos minutos. Vem em estojo.']
  };

  /* ---------- 3. Opções do produto ----------
     Cada item: [texto, preço, quantas unidades vêm]. Sem preço = mesmo preço do produto.
     Coloque a opção mais barata primeiro: é ela que aparece em "a partir de". */
  const opcao = (tipo, ...itens) => ({ tipo, itens });
  const cor = (...nomes) => ({ tipo: 'Cor', itens: nomes.map(n => [n]) }); // a primeira cor é a da foto
  const tamanho = (...nomes) => ({ tipo: 'Tamanho', itens: nomes.map(n => [n]), padrao: 'M' });
  const quantidade = (...itens) => ({ tipo: 'Embalagem', itens });

  /* ---------- 4. Categorias e produtos ----------
     Produto: [código, foto, nome, preço, embalagem, marca, palavras extras da busca, detalhes]
     Detalhes: op (opções) · de (preço antigo) · top (mais pedido) · fim (últimas unidades) · consulta (preço pelo WhatsApp) · desc (troca a descrição da foto) ·
     cores (a foto já mostra todas as cores) */
  const CATEGORIAS = [
    {
      id: 'escolar', nome: 'Escolar',
      grupos: {
        'Kits, mochilas e estojos': [
          ['1001', 'kitEscolar', 'Kit Material Escolar Completo', 89.90, 'Kit', 'EscolarLine', 'lista material volta as aulas cola tesoura apontador borracha', { top: 1, de: 104.90, op: opcao('Ano escolar', ['Fundamental 1 (1º ao 5º ano)', 89.90], ['Fundamental 2 (6º ao 9º ano)', 99.90], ['Ensino médio', 109.90]) }],
          ['1002', 'mochila', 'Mochila Escolar Reforçada 22 L', 119.90, 'Unidade', 'EscolarLine', 'bolsa costas', { top: 1, op: cor('Azul-marinho', 'Preta', 'Cinza') }],
          ['1003', 'estojo', 'Estojo Escolar com Zíper e Alça', 34.90, 'Unidade', 'EscolarLine', 'penal porta lapis', { op: cor('Caramelo', 'Azul-marinho', 'Preto') }],
          ['1004', 'kitEscolar', 'Kit Escolar Básico com 2 Cadernos', 64.50, 'Kit', 'EscolarLine', 'lista material infantil cola tesoura apontador borracha'],
          ['1005', 'mochila', 'Mochila Executiva para Notebook 28 L', 159.00, 'Unidade', 'OficioMax', 'bolsa trabalho computador', { op: cor('Azul-marinho', 'Preta', 'Cinza') }],
          ['1006', 'estojo', 'Estojo Grande para 100 Canetas', 49.90, 'Unidade', 'PapelPro', 'box penal', { op: cor('Caramelo', 'Azul-marinho', 'Preto') }],
          ['1007', 'kitEscolar', 'Caixa com 6 Kits Escolares', 489.00, 'Caixa com 6 kits', 'EscolarLine', 'escola doacao atacado cola tesoura apontador borracha', { desc: 'Cada kit vem com cadernos, lápis de cor, canetas, tesoura, cola, borracha e apontador.' }],
          ['1008', 'mochila', 'Mochila Escolar Juvenil 18 L', 99.90, 'Unidade', 'EscolarLine', 'bolsa costas infantil', { de: 119.90 }],
          ['1009', 'estojo', 'Estojo com Divisória Interna', 39.90, 'Unidade', 'PapelPro', 'penal organizador', { fim: 1 }],
          ['1010', 'mochila', 'Mochila Universitária 30 L', 174.90, 'Unidade', 'PapelPro', 'bolsa faculdade', { op: cor('Azul-marinho', 'Preta') }],
          ['1030', 'estojo', 'Estojo Escolar Compacto', 22.90, 'Unidade', 'EscolarLine', 'penal pequeno']
        ],
        'Lápis e canetas': [
          ['1011', 'lapis', 'Lápis de Cor 24 Cores', 24.90, 'Caixa com 24 lápis', 'EscolarLine', 'pintar colorir desenho', { top: 1, op: quantidade(['1 caixa', 24.90], ['6 caixas', 141.90, 6], ['12 caixas', 275.90, 12]) }],
          ['1012', 'fineliner', 'Caneta Ponta Fina 12 Cores', 32.90, 'Estojo com 12 canetas', 'EscolarLine', 'colorida escrever', { op: quantidade(['1 estojo', 32.90], ['6 estojos', 184.90, 6]) }],
          ['1013', 'marcaTexto', 'Marca-Texto Pastel 6 Cores', 22.90, 'Kit com 6', 'EscolarLine', 'grifa texto caneta amarelo', { de: 27.90, op: quantidade(['1 kit', 22.90], ['6 kits', 129.90, 6]) }],
          ['1014', 'brush', 'Caneta Pincel Escolar 24 Cores', 59.90, 'Estojo com 24 canetas', 'EscolarLine', 'brush pen canetinha'],
          ['1015', 'lapis', 'Lápis de Cor Aquarelável 24 Cores', 39.90, 'Caixa com 24 lápis', 'PapelPro', 'aquarela pintar colorir'],
          ['1016', 'fineliner', 'Caneta Hidrográfica Fina 12 Cores', 27.90, 'Estojo com 12 canetas', 'EscolarLine', 'canetinha hidrocor colorida'],
          ['1017', 'lapis', 'Lápis de Cor Macio 24 Cores', 34.50, 'Caixa com 24 lápis', 'EscolarLine', 'pintar colorir infantil'],
          ['1018', 'marcaTexto', 'Marca-Texto Ponta Chanfrada 6 Cores', 19.90, 'Kit com 6', 'OficioMax', 'grifa texto caneta'],
          ['1019', 'brush', 'Canetinha Ponta Dupla 24 Cores', 49.90, 'Estojo com 24 canetas', 'EscolarLine', 'hidrocor colorida brush', { de: 59.90 }],
          ['1020', 'fineliner', 'Caneta Ponta Fina Avulsa', 3.90, '1 caneta', 'PapelPro', 'escrever', { cores: 1, desc: 'Uma caneta de ponta fina, na cor que você escolher.', op: cor('Azul', 'Preta', 'Vermelha', 'Verde') }]
        ],
        'Geometria e organização': [
          ['1021', 'geometria', 'Kit Geometria com Compasso', 29.90, 'Kit', 'EscolarLine', 'regua esquadro transferidor', { top: 1, op: quantidade(['1 kit', 29.90], ['12 kits', 329.90, 12]) }],
          ['1022', 'notas', 'Caderneta Escolar de Anotações', 12.90, 'Unidade', 'EscolarLine', 'bloco bloquinho', { op: cor('Azul-marinho', 'Verde', 'Rosa') }],
          ['1023', 'caixa', 'Caixa para Material Escolar 10 L', 36.90, 'Unidade', 'EscolarLine', 'organizadora plastica tampa'],
          ['1024', 'geometria', 'Compasso de Metal com Réguas', 24.90, 'Kit', 'PapelPro', 'esquadro transferidor'],
          ['1025', 'pasta', 'Pasta Sanfonada Escolar 12 Divisórias', 29.90, 'Unidade', 'EscolarLine', 'provas trabalhos arquivo'],
          ['1026', 'geometria', 'Kit Geometria para Desenho Técnico', 42.50, 'Kit', 'OficioMax', 'compasso regua esquadro transferidor', { de: 49.90 }],
          ['1027', 'caixa', 'Caixa com Trava para Brinquedos 20 L', 46.90, 'Unidade', 'EscolarLine', 'organizadora plastica tampa'],
          ['1028', 'fichario', 'Fichário Escolar com Zíper', 69.90, 'Unidade', 'EscolarLine', 'pasta argola caderno', { op: cor('Cinza', 'Preto', 'Azul-marinho') }],
          ['1029', 'geometria', 'Kit Geometria Cristal com Compasso', 34.90, 'Kit', 'PapelPro', 'regua esquadro transferidor transparente', { fim: 1 }]
        ]
      }
    },
    {
      id: 'escritorio', nome: 'Escritório',
      grupos: {
        'Papéis e blocos': [
          ['1031', 'resma', 'Resma Sulfite A4 75g 500 Folhas', 28.90, 'Pacote com 500 folhas', 'PapelPro', 'papel oficio folha impressora xerox', { top: 1, op: quantidade(['1 pacote', 28.90], ['Caixa com 5 pacotes', 139.90, 5], ['Caixa com 10 pacotes', 274.90, 10]) }],
          ['1032', 'adesivos', 'Bloco Adesivo para Recados 4 Cores', 19.90, 'Kit com 4 blocos', 'OficioMax', 'postit post-it lembrete papelzinho', { op: quantidade(['1 kit', 19.90], ['6 kits', 112.90, 6]) }],
          ['1033', 'notas', 'Caderneta de Bolso Pautada', 14.90, 'Unidade', 'PapelPro', 'bloco bloquinho notas anotacao'],
          ['1034', 'resma', 'Resma Sulfite A4 90g Extra Branca', 38.90, 'Pacote com 500 folhas', 'PapelPro', 'papel folha impressora grosso', { op: quantidade(['1 pacote', 38.90], ['Caixa com 5 pacotes', 186.90, 5]) }],
          ['1035', 'adesivos', 'Bloco Adesivo 76 x 76 mm', 24.50, 'Pacote com 400 folhas', 'OficioMax', 'postit post-it lembrete recado', { de: 29.90 }],
          ['1036', 'planner', 'Bloco Semanal de Mesa 52 Folhas', 29.90, 'Bloco com 52 folhas', 'OficioMax', 'planner agenda semana'],
          ['1037', 'resma', 'Resma Sulfite A3 75g 500 Folhas', 64.90, 'Pacote com 500 folhas', 'PapelPro', 'papel folha grande impressora'],
          ['1038', 'adesivos', 'Bloco Adesivo com Marcador de Página', 22.90, 'Kit', 'PapelPro', 'postit post-it flags lembrete'],
          ['1039', 'notas', 'Caderneta Executiva para Reunião', 24.90, 'Unidade', 'OficioMax', 'bloco notas anotacao', { op: cor('Azul-marinho', 'Preta', 'Vinho') }],
          ['1040', 'resma', 'Resma Sulfite Ofício 75g 500 Folhas', 34.90, 'Pacote com 500 folhas', 'PapelPro', 'papel folha impressora', { op: quantidade(['1 pacote', 34.90], ['Caixa com 5 pacotes', 167.90, 5]) }]
        ],
        'Organização': [
          ['1041', 'pasta', 'Pasta Sanfonada A4 12 Divisórias', 32.90, 'Unidade', 'OficioMax', 'documentos arquivo contas', { top: 1, op: cor('Azul-marinho', 'Preta') }],
          ['1042', 'caixa', 'Caixa Organizadora com Tampa', 32.90, 'Unidade', 'OficioMax', 'plastica arquivo', { op: opcao('Capacidade', ['10 litros', 32.90], ['15 litros', 39.90], ['20 litros', 48.90]) }],
          ['1043', 'fichario', 'Fichário Executivo com Zíper A4', 89.90, 'Unidade', 'OficioMax', 'pasta argola documentos', { op: cor('Cinza', 'Preto') }],
          ['1044', 'pasta', 'Pasta Sanfonada Ofício Reforçada', 39.90, 'Unidade', 'OficioMax', 'documentos arquivo'],
          ['1045', 'caixa', 'Caixa para Arquivo com Trava 28 L', 59.90, 'Unidade', 'OficioMax', 'organizadora plastica morto documentos'],
          ['1046', 'etiqueta', 'Etiqueta Adesiva para Pastas e Caixas', 14.90, 'Pacote com 25 folhas', 'PrintJet', 'adesivo rotulo', { op: quantidade(['25 folhas', 14.90], ['100 folhas', 52.90]) }],
          ['1047', 'fichario', 'Fichário para Documentos 4 Argolas', 64.90, 'Unidade', 'PapelPro', 'pasta argola ziper', { fim: 1 }],
          ['1048', 'pasta', 'Pasta Sanfonada para Contas e Recibos', 24.90, 'Unidade', 'PapelPro', 'boleto documentos arquivo', { de: 29.90 }],
          ['1049', 'caixa', 'Caixa Organizadora Empilhável 30 L', 64.90, 'Unidade', 'OficioMax', 'plastica tampa grande'],
          ['1050', 'estojo', 'Estojo de Mesa para Canetas', 29.90, 'Unidade', 'OficioMax', 'porta caneta penal']
        ],
        'Equipamentos de mesa': [
          ['1051', 'grampeador', 'Grampeador de Mesa 25 Folhas', 34.90, 'Unidade', 'OficioMax', 'grampo 26/6 metal', { top: 1 }],
          ['1052', 'calculadora', 'Calculadora de Mesa 12 Dígitos', 39.90, 'Unidade', 'OficioMax', 'conta solar'],
          ['1053', 'suporte', 'Suporte Dobrável para Notebook', 69.90, 'Unidade', 'PrintJet', 'base apoio computador'],
          ['1054', 'mouse', 'Mouse Sem Fio para Escritório', 49.90, 'Unidade', 'PrintJet', 'computador wireless usb', { op: cor('Azul-marinho', 'Preto', 'Cinza') }],
          ['1055', 'grampeador', 'Grampeador Reforçado 50 Folhas', 79.90, 'Unidade', 'OficioMax', 'grampo metal grande'],
          ['1056', 'calculadora', 'Calculadora com Teclas Grandes', 54.90, 'Unidade', 'OficioMax', 'conta solar mesa', { de: 64.90 }],
          ['1057', 'suporte', 'Suporte de Alumínio para Notebook', 89.90, 'Unidade', 'PrintJet', 'base apoio computador 15 polegadas'],
          ['1058', 'grampeador', 'Grampeador Compacto 20 Folhas', 22.90, 'Unidade', 'PapelPro', 'grampo pequeno'],
          ['1059', 'calculadora', 'Calculadora de Mesa com Memória', 44.90, 'Unidade', 'PapelPro', 'conta solar 12 digitos'],
          ['1060', 'mouse', 'Mouse Sem Fio Silencioso', 59.90, 'Unidade', 'PrintJet', 'computador wireless usb', { op: cor('Azul-marinho', 'Preto') }]
        ]
      }
    },
    {
      id: 'cadernos', nome: 'Cadernos e agendas', curto: 'Cadernos',
      grupos: {
        'Cadernos': [
          ['1061', 'universitario', 'Caderno Universitário 10 Matérias', 27.90, 'Unidade', 'PapelPro', 'espiral 200 folhas escola', { top: 1, op: cor('Azul-petróleo', 'Preto', 'Rosa') }],
          ['1062', 'discos', 'Caderno de Discos A5', 79.90, 'Unidade', 'PapelPro', 'inteligente refil', { op: cor('Azul-marinho', 'Preto', 'Rosa') }],
          ['1063', 'pontilhado', 'Caderno Pontilhado 160 Páginas', 36.90, 'Unidade', 'PapelPro', 'bullet journal bujo pontinhos', { op: cor('Verde', 'Preto', 'Azul-marinho') }],
          ['1064', 'universitario', 'Caderno Universitário 1 Matéria', 19.90, 'Unidade', 'EscolarLine', 'espiral 96 folhas escola', { op: quantidade(['1 caderno', 19.90], ['5 cadernos', 94.90, 5], ['10 cadernos', 184.90, 10]) }],
          ['1065', 'discos', 'Caderno de Discos Executivo A5', 94.90, 'Unidade', 'OficioMax', 'inteligente refil', { op: cor('Azul-marinho', 'Preto') }],
          ['1066', 'universitario', 'Caderno Espiral 200 Folhas', 32.90, 'Unidade', 'PapelPro', 'universitario capa dura', { de: 38.90 }],
          ['1067', 'pontilhado', 'Caderno Pontilhado com Elástico', 48.90, 'Unidade', 'OficioMax', 'bullet journal bujo pontinhos'],
          ['1068', 'universitario', 'Caderno Universitário com Elástico', 29.90, 'Unidade', 'EscolarLine', 'espiral escola capa dura', { op: cor('Azul-petróleo', 'Preto') }],
          ['1069', 'discos', 'Caderno de Discos com Refil A5', 89.90, 'Unidade', 'PapelPro', 'inteligente folhas', { fim: 1 }],
          ['1070', 'pontilhado', 'Caderno Pontilhado para Planejar', 42.90, 'Unidade', 'PapelPro', 'bullet journal bujo planner'],
          ['1077', 'notas', 'Caderneta de Anotações com Elástico', 18.90, 'Unidade', 'PapelPro', 'bloco bloquinho notas', { op: cor('Azul-marinho', 'Preta') }],
          ['1080', 'pontilhado', 'Diário Pontilhado Capa Dura', 44.90, 'Unidade', 'PapelPro', 'caderno bujo pontinhos']
        ],
        'Agendas e planners': [
          ['1071', 'agenda', 'Agenda 2027 Executiva Diária', 42.90, 'Unidade', 'OficioMax', 'agendinha dia trabalho', { top: 1, op: cor('Caramelo', 'Preta', 'Azul-marinho') }],
          ['1072', 'planner', 'Planner Semanal de Mesa 2027', 34.90, 'Bloco com 52 folhas', 'OficioMax', 'agenda semana bloco'],
          ['1073', 'agenda', 'Agenda 2027 de Bolso', 29.90, 'Unidade', 'PapelPro', 'agendinha pequena', { op: cor('Caramelo', 'Preta', 'Rosa') }],
          ['1074', 'discos', 'Planner de Discos A5', 84.90, 'Unidade', 'PapelPro', 'agenda caderno inteligente', { op: cor('Azul-marinho', 'Rosa') }],
          ['1075', 'planner', 'Planner Semanal Grande de Mesa', 41.90, 'Bloco com 52 folhas', 'OficioMax', 'agenda semana bloco', { de: 49.90 }],
          ['1076', 'agenda', 'Agenda 2027 com Elástico e Fitilho', 49.90, 'Unidade', 'OficioMax', 'agendinha marcador capa', { op: cor('Caramelo', 'Preta') }],
          ['1078', 'planner', 'Planner de Mesa com Logo da Empresa', 34.90, 'Pedido sob medida', 'OficioMax', 'personalizado brinde bloco agenda', { consulta: 1, desc: 'Bloco semanal com a marca da sua empresa. Diga a quantidade para receber o preço.' }],
          ['1079', 'agenda', 'Agenda 2027 com Logo da Empresa', 39.90, 'Pedido sob medida', 'OficioMax', 'personalizada brinde', { consulta: 1, desc: 'Agenda com a marca da sua empresa na capa. Diga a quantidade para receber o preço.' }]
        ],
        'Fichários, blocos e pastas': [
          ['1081', 'fichario', 'Fichário Universitário 4 Argolas', 74.90, 'Unidade', 'PapelPro', 'pasta ziper caderno faculdade', { top: 1, op: cor('Cinza', 'Preto', 'Rosa') }],
          ['1082', 'aquarela', 'Bloco de Desenho A4', 28.90, 'Bloco com 20 folhas', 'EscolarLine', 'papel desenhar'],
          ['1083', 'notas', 'Caderneta Costurada de Bolso', 16.90, 'Unidade', 'PapelPro', 'bloco bloquinho notas', { op: quantidade(['1 caderneta', 16.90], ['12 cadernetas', 186.90, 12]) }],
          ['1084', 'fichario', 'Fichário com Alça de Mão', 89.90, 'Unidade', 'OficioMax', 'pasta ziper argola', { op: cor('Cinza', 'Preto') }],
          ['1085', 'pasta', 'Pasta com Divisórias para Folhas Soltas', 31.90, 'Unidade', 'EscolarLine', 'sanfonada documentos'],
          ['1086', 'fichario', 'Fichário Compacto A5 com Zíper', 59.90, 'Unidade', 'EscolarLine', 'pasta argola pequeno', { op: cor('Cinza', 'Rosa') }],
          ['1087', 'aquarela', 'Bloco de Rascunho sem Pauta A5', 17.90, 'Bloco com 50 folhas', 'PapelPro', 'papel branco anotar'],
          ['1088', 'fichario', 'Fichário em Tecido Reforçado', 99.90, 'Unidade', 'OficioMax', 'pasta ziper argola', { de: 119.90 }],
          ['1089', 'notas', 'Caderneta sem Pauta', 14.90, 'Unidade', 'PapelPro', 'bloco bloquinho branco desenho'],
          ['1090', 'pasta', 'Pasta Sanfonada para Trabalhos', 27.90, 'Unidade', 'PapelPro', 'escola provas divisorias', { fim: 1 }]
        ]
      }
    },
    {
      id: 'artes', nome: 'Artes e desenho', curto: 'Artes',
      grupos: {
        'Canetas, lápis e marcadores': [
          ['1091', 'brush', 'Caneta Pincel (Brush Pen) 24 Cores', 69.90, 'Estojo com 24 canetas', 'EscolarLine', 'lettering letras desenho', { top: 1 }],
          ['1092', 'fineliner', 'Caneta Fineliner 0,4 mm 12 Cores', 34.90, 'Estojo com 12 canetas', 'PapelPro', 'contorno desenho ponta fina', { op: quantidade(['1 estojo', 34.90], ['6 estojos', 196.90, 6]) }],
          ['1093', 'marcaTexto', 'Marcador Pastel para Títulos 6 Cores', 24.90, 'Kit com 6', 'EscolarLine', 'marca texto grifa lettering', { op: quantidade(['1 kit', 24.90], ['6 kits', 139.90, 6]) }],
          ['1094', 'lapis', 'Lápis de Cor Artístico 24 Cores', 49.90, 'Caixa com 24 lápis', 'PapelPro', 'desenho pintar colorir'],
          ['1095', 'brush', 'Caneta Pincel Aquarelável 24 Cores', 84.90, 'Estojo com 24 canetas', 'PapelPro', 'brush pen lettering aquarela'],
          ['1096', 'fineliner', 'Caneta Fineliner 0,3 mm 12 Cores', 39.90, 'Estojo com 12 canetas', 'PapelPro', 'contorno desenho ponta fina nanquim'],
          ['1097', 'lapis', 'Lápis de Cor Profissional 24 Cores', 64.90, 'Caixa com 24 lápis', 'OficioMax', 'desenho pintar artista', { fim: 1 }],
          ['1098', 'brush', 'Caneta Pincel Ponta Dupla 24 Cores', 89.90, 'Estojo com 24 canetas', 'OficioMax', 'brush pen lettering', { de: 109.90 }],
          ['1099', 'fineliner', 'Caneta para Contorno 12 Cores', 36.90, 'Estojo com 12 canetas', 'EscolarLine', 'fineliner desenho ponta fina'],
          ['1100', 'marcaTexto', 'Marca-Texto Suave 6 Cores', 21.90, 'Kit com 6', 'PapelPro', 'grifa texto pastel caneta']
        ],
        'Tintas, papéis e cadernos': [
          ['1101', 'tinta', 'Tinta Acrílica 6 Cores com 3 Pincéis', 54.90, 'Kit com 9 peças', 'EscolarLine', 'pintura tela artesanato', { top: 1 }],
          ['1102', 'aquarela', 'Bloco para Aquarela 300g', 32.90, 'Bloco com 20 folhas', 'PapelPro', 'papel grosso pintura', { op: opcao('Tamanho da folha', ['A5 (pequeno)', 32.90], ['A4 (médio)', 49.90], ['A3 (grande)', 84.90]) }],
          ['1103', 'fotografico', 'Papel Fotográfico Fosco A4', 29.90, 'Pacote com 50 folhas', 'PrintJet', 'foto matte impressora', { op: quantidade(['1 pacote (50 folhas)', 29.90], ['5 pacotes (250 folhas)', 139.90, 5]) }],
          ['1104', 'pontilhado', 'Caderno para Esboços Capa Dura', 42.90, 'Unidade', 'PapelPro', 'sketchbook desenho'],
          ['1105', 'tinta', 'Tinta para Tela 6 Cores com Pincéis', 62.90, 'Kit com 9 peças', 'PapelPro', 'acrilica pintura quadro'],
          ['1106', 'aquarela', 'Bloco para Aquarela Textura Fina A4', 54.90, 'Bloco com 20 folhas', 'PapelPro', 'papel grosso pintura', { de: 64.90 }],
          ['1107', 'tinta', 'Tinta Fosca para Artesanato 6 Cores', 47.90, 'Kit com 9 peças', 'EscolarLine', 'acrilica pintura mdf pincel'],
          ['1108', 'aquarela', 'Bloco de Papel Grosso para Pintura', 44.90, 'Bloco com 20 folhas', 'EscolarLine', 'aquarela guache tinta'],
          ['1109', 'fotografico', 'Papel Especial para Convites A4', 26.90, 'Pacote com 50 folhas', 'PrintJet', 'cartao casamento festa'],
          ['1110', 'pontilhado', 'Caderno de Desenho Capa Dura', 38.90, 'Unidade', 'EscolarLine', 'sketchbook desenhar', { op: cor('Verde', 'Preto') }]
        ],
        'Fitas e adesivos': [
          ['1111', 'washi', 'Fita Decorada (Washi Tape) 10 Rolos', 29.90, 'Kit com 10 rolos', 'EscolarLine', 'colorida adesiva', { top: 1, op: quantidade(['1 kit', 29.90], ['5 kits', 139.90, 5]) }],
          ['1112', 'etiqueta', 'Etiqueta Branca para Artesanato', 27.90, 'Pacote com 50 folhas', 'PrintJet', 'adesivo rotulo'],
          ['1113', 'adesivos', 'Bloco Adesivo Pastel para Planner', 21.90, 'Kit com 4 blocos', 'EscolarLine', 'postit post-it recado', { op: quantidade(['1 kit', 21.90], ['6 kits', 124.90, 6]) }],
          ['1114', 'washi', 'Fita Decorada Floral 10 Rolos', 34.90, 'Kit com 10 rolos', 'PapelPro', 'washi tape flores adesiva'],
          ['1115', 'etiqueta', 'Etiqueta para Lembrancinhas', 24.90, 'Pacote com 50 folhas', 'PrintJet', 'adesivo festa rotulo', { de: 29.90 }],
          ['1116', 'washi', 'Fita Decorada Listras e Folhas 10 Rolos', 32.90, 'Kit com 10 rolos', 'PapelPro', 'washi tape adesiva'],
          ['1117', 'adesivos', 'Marcador de Página Adesivo Colorido', 14.90, 'Kit', 'EscolarLine', 'postit post-it flags'],
          ['1118', 'washi', 'Fita Colorida para Álbum 10 Rolos', 38.90, 'Kit com 10 rolos', 'EscolarLine', 'washi tape scrapbook adesiva', { fim: 1 }],
          ['1119', 'etiqueta', 'Etiqueta para Potes e Convites', 22.90, 'Pacote com 50 folhas', 'PrintJet', 'adesivo cozinha rotulo'],
          ['1120', 'adesivos', 'Kit de Recados Adesivos Tons Claros', 18.90, 'Kit com 4 blocos', 'PapelPro', 'postit post-it lembrete']
        ]
      }
    },
    {
      id: 'impressao', nome: 'Impressão e informática', curto: 'Informática',
      grupos: {
        'Papéis e etiquetas': [
          ['1121', 'fotografico', 'Papel Fotográfico Brilhante A4 180g', 26.90, 'Pacote com 50 folhas', 'PrintJet', 'foto glossy impressora', { top: 1, op: quantidade(['1 pacote (50 folhas)', 26.90], ['5 pacotes (250 folhas)', 126.90, 5]) }],
          ['1122', 'etiqueta', 'Etiqueta Adesiva A4 para Impressora', 14.90, 'Pacote com 25 folhas', 'PrintJet', 'adesivo rotulo', { op: quantidade(['25 folhas', 14.90], ['100 folhas', 54.90]) }],
          ['1123', 'resma', 'Resma Sulfite para Impressora a Laser', 34.90, 'Pacote com 500 folhas', 'PapelPro', 'papel folha a4', { op: quantidade(['1 pacote', 34.90], ['Caixa com 5 pacotes', 168.90, 5]) }],
          ['1124', 'fotografico', 'Papel Fotográfico Brilhante A4 230g', 34.90, 'Pacote com 50 folhas', 'PrintJet', 'foto glossy impressora grosso', { op: quantidade(['1 pacote (50 folhas)', 34.90], ['5 pacotes (250 folhas)', 164.90, 5]) }],
          ['1125', 'etiqueta', 'Etiqueta para Envio de Encomendas', 39.90, 'Pacote com 100 folhas', 'PrintJet', 'adesivo correios mercado livre pacote'],
          ['1126', 'resma', 'Resma Sulfite para Jato de Tinta', 32.90, 'Pacote com 500 folhas', 'PapelPro', 'papel folha a4 impressora'],
          ['1127', 'etiqueta', 'Etiqueta para Código de Barras', 29.90, 'Pacote com 50 folhas', 'PrintJet', 'adesivo preco produto', { de: 36.90 }],
          ['1128', 'fotografico', 'Papel Fotográfico Adesivo A4', 39.90, 'Pacote com 50 folhas', 'PrintJet', 'foto adesivo cola impressora', { fim: 1 }],
          ['1129', 'resma', 'Papel Sulfite Grosso A4 120g', 46.90, 'Pacote com 250 folhas', 'PapelPro', 'resma folha impressora certificado'],
          ['1130', 'etiqueta', 'Etiqueta para Preço e Estoque', 26.90, 'Pacote com 50 folhas', 'PrintJet', 'adesivo gondola produto']
        ],
        'Tintas e pen drives': [
          ['1131', 'garrafas', 'Kit Tinta para Impressora 4 Cores', 98.90, 'Kit com 4 frascos', 'PrintJet', 'cartucho refil tanque', { top: 1, op: opcao('Tamanho do frasco', ['70 ml cada', 98.90], ['100 ml cada', 129.90]) }],
          ['1132', 'penDrive', 'Pen Drive Metálico', 29.90, 'Unidade', 'PrintJet', 'pendrive memoria usb', { op: opcao('Capacidade', ['32 GB', 29.90], ['64 GB', 39.90], ['128 GB', 64.90]) }],
          ['1134', 'garrafas', 'Tinta Avulsa para Impressora 100 ml', 34.90, '1 frasco', 'PrintJet', 'cartucho refil tanque ciano magenta', { cores: 1, desc: 'Um frasco com bico, para impressora com tanque, na cor que você escolher.', op: cor('Preta', 'Azul', 'Rosa', 'Amarela') }],
          ['1135', 'penDrive', 'Pen Drive Rápido USB 3.2 64 GB', 49.90, 'Unidade', 'PrintJet', 'pendrive memoria'],
          ['1136', 'garrafas', 'Refil de Tinta para Tanque 4 Cores', 109.90, 'Kit com 4 frascos', 'PrintJet', 'cartucho impressora', { de: 129.90 }],
          ['1137', 'penDrive', 'Pen Drive 128 GB para Cópia de Segurança', 69.90, 'Unidade', 'PrintJet', 'pendrive backup memoria usb'],
          ['1139', 'garrafas', 'Kit Tinta para Impressão de Fotos', 139.90, 'Kit com 4 frascos', 'PrintJet', 'cartucho refil fotografica impressora'],
          ['1140', 'penDrive', 'Pen Drive 32 GB com Argola', 32.90, 'Unidade', 'PrintJet', 'pendrive memoria usb chaveiro']
        ],
        'Mochilas, caixas e calculadoras': [
          ['1133', 'caixa', 'Caixa para Cabos e Carregadores', 42.90, 'Unidade', 'OficioMax', 'organizadora plastica tampa'],
          ['1138', 'caixa', 'Caixa para Guardar Equipamentos 28 L', 59.90, 'Unidade', 'OficioMax', 'organizadora plastica tampa'],
          ['1143', 'calculadora', 'Calculadora para Contador 12 Dígitos', 64.90, 'Unidade', 'OficioMax', 'conta mesa solar'],
          ['1144', 'mochila', 'Mochila para Notebook 15,6 pol.', 139.00, 'Unidade', 'OficioMax', 'bolsa computador trabalho', { op: cor('Azul-marinho', 'Preta', 'Cinza') }],
          ['1147', 'mochila', 'Mochila Impermeável para Trabalho', 189.00, 'Unidade', 'OficioMax', 'bolsa notebook corporativa', { fim: 1 }],
          ['1150', 'calculadora', 'Calculadora para Caixa e Balcão', 47.90, 'Unidade', 'OficioMax', 'conta loja mesa solar']
        ],
        'Mouse e suportes': [
          ['1141', 'mouse', 'Mouse Sem Fio Ergonômico', 54.90, 'Unidade', 'PrintJet', 'computador wireless usb', { top: 1, op: cor('Azul-marinho', 'Preto') }],
          ['1142', 'suporte', 'Suporte Articulado para Notebook', 79.90, 'Unidade', 'PrintJet', 'base apoio computador'],
          ['1145', 'mouse', 'Mouse Sem Fio com Receptor USB', 44.90, 'Unidade', 'PrintJet', 'computador wireless', { de: 54.90 }],
          ['1146', 'suporte', 'Suporte para Notebook com Regulagem', 99.90, 'Unidade', 'OficioMax', 'base apoio altura computador'],
          ['1148', 'mouse', 'Mouse Sem Fio 1600 dpi', 59.90, 'Unidade', 'PrintJet', 'computador wireless usb preciso'],
          ['1149', 'suporte', 'Suporte para Tablet e Notebook', 84.90, 'Unidade', 'PrintJet', 'base apoio ipad']
        ]
      }
    },
    {
      id: 'limpeza', nome: 'Limpeza',
      grupos: {
        'Mops, baldes e lixeiras': [
          ['1151', 'mop360', 'Balde Mop 360° Giratório', 119.90, 'Conjunto completo', 'Bompack', 'esfregao rodo limpar chao', { top: 1, de: 139.90 }],
          ['1152', 'lixeira', 'Lixeira com Pedal Branca', 94.90, 'Unidade', 'Bralimpia', 'lixo cesto banheiro', { op: opcao('Capacidade', ['30 litros', 94.90], ['50 litros', 139.00], ['100 litros', 219.00]) }],
          ['1153', 'mopInox', 'Balde Mop com Cesto de Inox', 149.00, 'Conjunto completo', 'Perfect Pro', 'esfregao giratorio limpar chao'],
          ['1154', 'doblo', 'Balde Espremedor com Rodas 30 L', 279.00, 'Unidade', 'Bralimpia', 'carrinho mop profissional doblo'],
          ['1155', 'kitPlaca', 'Kit Limpeza com Balde, Mop e Placa', 389.00, 'Kit com 3 peças', 'Bralimpia', 'profissional piso molhado carrinho'],
          ['1156', 'mop360', 'Balde Mop 360° com Refil Extra', 139.00, 'Conjunto completo', 'Bompack', 'esfregao giratorio limpar chao'],
          ['1157', 'lixeira', 'Lixeira com Pedal para Cozinha 15 L', 69.90, 'Unidade', 'Bralimpia', 'lixo cesto pequena'],
          ['1158', 'mopInox', 'Mop Giratório com Cabo Regulável', 169.00, 'Conjunto completo', 'Perfect Pro', 'esfregao balde inox limpar chao', { fim: 1 }],
          ['1159', 'doblo', 'Balde com Espremedor para Condomínio', 299.00, 'Unidade', 'Bralimpia', 'carrinho mop rodas profissional', { de: 349.00 }],
          ['1160', 'kitPlaca', 'Carrinho de Limpeza com Mop Úmido', 359.00, 'Kit com 3 peças', 'Bralimpia', 'balde placa profissional']
        ],
        'Produtos de limpeza': [
          ['1161', 'sabao', 'Sabão em Pó Tuff', 12.90, 'Caixa', 'Tuff', 'lavar roupa', { top: 1, op: opcao('Peso da caixa', ['800 g', 12.90], ['1,6 kg', 22.90]) }],
          ['1162', 'tiraManchas', 'Tira-Manchas Tuff 450 g', 26.90, 'Pote de 450 g', 'Tuff', 'lavar roupa alvejante', { op: opcao('Para qual roupa', ['Roupas coloridas'], ['Roupas brancas']) }],
          ['1163', 'espuma', 'Espuma Limpadora Azulim 300 ml', 24.90, 'Tubo de 300 ml', 'Azulim', 'spray multiuso estofado', { op: quantidade(['1 tubo', 24.90], ['Caixa com 12 tubos', 274.90, 12]) }],
          ['1164', 'esponja', 'Esponja Mágica Azulim', 14.90, 'Pacote com 2', 'Azulim', 'parede melamina bucha', { op: quantidade(['1 pacote', 14.90], ['12 pacotes', 164.90, 12]) }],
          ['1165', 'sabao', 'Fardo com 10 Caixas de Sabão em Pó', 214.90, '10 caixas de 1,6 kg', 'Tuff', 'lavar roupa lavanderia atacado'],
          ['1166', 'espuma', 'Limpa Estofados em Espuma 300 ml', 26.90, 'Tubo de 300 ml', 'Azulim', 'spray sofa banco carro'],
          ['1167', 'tiraManchas', 'Caixa Tira-Manchas Tuff 12 Potes', 298.00, 'Caixa com 12 potes', 'Tuff', 'lavanderia atacado alvejante'],
          ['1168', 'esponja', 'Esponja Mágica para Paredes', 16.90, 'Pacote com 2', 'Azulim', 'risco melamina bucha', { fim: 1 }],
          ['1169', 'espuma', 'Espuma Multiuso para Painel 300 ml', 25.90, 'Tubo de 300 ml', 'Azulim', 'spray carro plastico', { de: 31.90 }],
          ['1170', 'sabao', 'Sabão em Pó Perfumado 800 g', 13.90, 'Caixa de 800 g', 'Tuff', 'lavar roupa cheiroso', { op: opcao('Cheiro', ['Floral'], ['Lavanda'], ['Coco']) }]
        ],
        'Equipamentos': [
          ['1171', 'enceradeira', 'Enceradeira Industrial 350 mm', 1890.00, 'Unidade', 'Cleaner', 'maquina lavar encerar piso', { consulta: 1 }],
          ['1172', 'disco', 'Disco Verde para Enceradeira', 38.90, 'Unidade', 'Bettanin', 'lavar piso fibra maquina', { op: opcao('Tamanho do disco', ['350 mm', 38.90], ['410 mm', 46.90], ['510 mm', 62.90]) }],
          ['1173', 'pulverizador', 'Pulverizador de Pressão 1,5 L', 49.90, 'Unidade', 'Tramontina', 'borrifador spray', { top: 1 }],
          ['1174', 'disco', 'Pacote com 5 Discos Verdes 350 mm', 179.90, 'Pacote com 5 discos', 'Bettanin', 'enceradeira lavar piso fibra'],
          ['1175', 'pulverizador', 'Borrifador para Jardim 1,5 L', 54.90, 'Unidade', 'Tramontina', 'pulverizador plantas spray'],
          ['1176', 'disco', 'Disco Verde para Piso Encardido 440 mm', 48.90, 'Unidade', 'Bettanin', 'enceradeira lavar fibra'],
          ['1177', 'enceradeira', 'Enceradeira Industrial 410 mm', 2390.00, 'Unidade', 'Cleaner', 'maquina lavar encerar piso', { consulta: 1 }],
          ['1178', 'pulverizador', 'Pulverizador para Limpeza 1,5 L', 52.90, 'Unidade', 'Tramontina', 'borrifador spray produto', { de: 62.90 }],
          ['1179', 'disco', 'Pacote com 5 Discos Verdes 410 mm', 218.90, 'Pacote com 5 discos', 'Bettanin', 'enceradeira lavar piso fibra'],
          ['1180', 'pulverizador', 'Pulverizador para Plantas 1,5 L', 47.90, 'Unidade', 'Tramontina', 'borrifador jardim horta spray']
        ]
      }
    },
    {
      id: 'descartaveis', nome: 'Descartáveis e proteção', curto: 'Descartáveis',
      grupos: {
        'Papéis e suportes de parede': [
          ['1181', 'papelHigienico', 'Papel Higiênico Rolão 300 m', 64.90, 'Fardo com 8 rolos', 'Start', 'banheiro empresa', { top: 1, op: quantidade(['1 fardo', 64.90], ['3 fardos', 184.90, 3], ['5 fardos', 299.90, 5]) }],
          ['1182', 'supInterfolha', 'Suporte para Papel Toalha em Folhas', 54.90, 'Unidade', 'Start', 'dispenser porta interfolha banheiro'],
          ['1183', 'papelToalha', 'Papel Toalha em Folhas 2 Dobras', 44.90, 'Caixa com 2.000 folhas', 'Start', 'interfolha interfolhado banheiro mao', { op: quantidade(['1 caixa', 44.90], ['5 caixas', 212.90, 5]) }],
          ['1184', 'supRolao', 'Suporte para Papel Higiênico Rolão', 49.90, 'Unidade', 'Start', 'dispenser porta banheiro'],
          ['1185', 'papelHigienico', 'Papel Higiênico Rolão Folha Dupla', 89.90, 'Fardo com 8 rolos', 'Start', 'banheiro macio', { op: quantidade(['1 fardo', 89.90], ['3 fardos', 256.90, 3]) }],
          ['1186', 'saboneteira', 'Saboneteira de Parede para Espuma', 46.90, 'Unidade', 'Start', 'dispenser sabonete banheiro'],
          ['1187', 'papelToalha', 'Papel Toalha em Folhas Extra Branco', 54.90, 'Caixa com 2.000 folhas', 'Start', 'interfolha interfolhado banheiro mao', { de: 64.90 }],
          ['1188', 'supBobina', 'Suporte para Papel Toalha em Rolo', 119.90, 'Unidade', 'Start', 'dispenser bobina porta banheiro'],
          ['1189', 'papelHigienico', 'Papel Higiênico Rolão Econômico', 52.90, 'Fardo com 8 rolos', 'Start', 'banheiro barato'],
          ['1190', 'papelToalha', 'Papel Toalha em Folhas 100% Celulose', 59.90, 'Caixa com 2.000 folhas', 'Start', 'interfolha interfolhado banheiro mao', { fim: 1 }]
        ],
        'Luvas e máscaras': [
          ['1191', 'luvaLatex', 'Luva Descartável de Látex', 29.90, 'Caixa com 100 luvas', 'Descarpack', 'procedimento medica manicure', { top: 1, op: tamanho('P', 'M', 'G') }],
          ['1192', 'mascara', 'Máscara Descartável com Elástico', 16.90, 'Caixa com 50 máscaras', 'Belamask', 'cirurgica tripla rosto', { op: quantidade(['1 caixa', 16.90], ['10 caixas', 154.90, 10]) }],
          ['1193', 'luvaBorracha', 'Luva de Borracha para Limpeza', 11.90, 'Par', 'Sanro', 'latex faxina louca', { op: tamanho('P', 'M', 'G') }],
          ['1194', 'respirador', 'Máscara PFF2 Dobrável', 8.90, 'Unidade', '3M', 'n95 respirador poeira', { op: quantidade(['1 unidade', 8.90], ['Caixa com 20', 164.90, 20]) }],
          ['1195', 'luvaLatex', 'Luva de Látex para Exame', 32.90, 'Caixa com 100 luvas', 'Descarpack', 'descartavel procedimento medica', { op: tamanho('P', 'M', 'G') }],
          ['1196', 'luvaBorracha', 'Luva Forrada Antiderrapante', 13.90, 'Par', 'Sanro', 'borracha latex limpeza faxina', { op: tamanho('P', 'M', 'G') }],
          ['1197', 'mascara', 'Máscara para Atendimento ao Público', 18.90, 'Caixa com 50 máscaras', 'Belamask', 'cirurgica tripla descartavel', { de: 22.90 }],
          ['1198', 'luvaLatex', '10 Caixas de Luva de Látex', 284.90, 'Total de 1.000 luvas', 'Descarpack', 'descartavel procedimento atacado', { op: tamanho('P', 'M', 'G') }],
          ['1199', 'respirador', 'Máscara PFF2 para Obra e Poeira', 9.90, 'Unidade', '3M', 'n95 respirador reforma'],
          ['1200', 'luvaBorracha', '12 Pares de Luva de Borracha', 129.90, 'Pacote com 12 pares', 'Sanro', 'latex limpeza faxina atacado', { op: tamanho('P', 'M', 'G') }],
          ['1208', 'luvaBorracha', 'Luva Colorida para Cozinha', 12.90, 'Par, tamanho M', 'Sanro', 'borracha latex louca', { cores: 1, op: cor('Verde', 'Amarela') }]
        ],
        'Óculos, toucas e higiene': [
          ['1201', 'oculos', 'Óculos de Proteção Transparente', 14.90, 'Unidade', '3M', 'epi seguranca trabalho', { top: 1, op: quantidade(['1 unidade', 14.90], ['12 unidades', 164.90, 12]) }],
          ['1202', 'touca', 'Touca Descartável com Elástico', 18.90, 'Pacote com 100 toucas', 'Descarpack', 'cabelo cozinha', { op: quantidade(['1 pacote', 18.90], ['10 pacotes', 174.90, 10]) }],
          ['1203', 'lixeira', 'Lixeira com Pedal para Consultório 30 L', 98.90, 'Unidade', 'Bralimpia', 'lixo hospitalar banheiro'],
          ['1204', 'oculos', 'Óculos de Segurança Leve', 17.90, 'Unidade', '3M', 'epi protecao trabalho obra'],
          ['1205', 'touca', 'Touca para Cozinha e Padaria', 21.90, 'Pacote com 100 toucas', 'Descarpack', 'descartavel cabelo', { de: 25.90 }],
          ['1206', 'saboneteira', 'Saboneteira de Espuma para Banheiro', 52.90, 'Unidade', 'Start', 'dispenser sabonete parede'],
          ['1207', 'oculos', 'Óculos de Proteção Antirrisco', 22.90, 'Unidade', '3M', 'epi seguranca trabalho'],
          ['1209', 'touca', 'Touca para Salão de Beleza', 19.90, 'Pacote com 100 toucas', 'Descarpack', 'descartavel cabelo'],
          ['1210', 'supRolao', 'Suporte de Rolão com Visor', 56.90, 'Unidade', 'Start', 'dispenser papel higienico banheiro']
        ]
      }
    },
    {
      id: 'piscinas', nome: 'Piscina', curto: 'Piscina',
      grupos: {
        'Cloro': [
          ['1211', 'cloroTres', 'Cloro Granulado 3 em 1', 36.90, 'Pote ou balde', 'Aquapool', 'tratar agua', { top: 1, op: opcao('Peso', ['1 kg', 36.90], ['2,5 kg', 86.90], ['10 kg', 289.90]) }],
          ['1212', 'cloroBalde', 'Cloro Granulado Genco 10 kg', 229.00, 'Balde de 10 kg', 'Genco', 'tratar agua pool trat'],
          ['1213', 'clorador', 'Clorador Flutuante', 32.90, 'Unidade', 'Genco', 'boia pastilha cloro'],
          ['1214', 'cloroTres', 'Cloro 3 em 1 para Uso Semanal 5 kg', 159.90, 'Balde de 5 kg', 'Aquapool', 'granulado tratar agua'],
          ['1215', 'cloroBalde', 'Cloro para Condomínio e Clube 10 kg', 239.00, 'Balde de 10 kg', 'Genco', 'granulado tratar agua hotel', { op: quantidade(['1 balde', 239.00], ['3 baldes', 684.90, 3]) }],
          ['1216', 'clorador', 'Clorador Flutuante para Pastilha', 28.90, 'Unidade', 'Genco', 'boia cloro', { de: 34.90 }],
          ['1217', 'cloroTres', 'Cloro Estabilizado 1 kg', 34.90, 'Pote de 1 kg', 'Aquapool', 'granulado tratar agua'],
          ['1218', 'cloroBalde', 'Cloro Concentrado 65% 10 kg', 249.00, 'Balde de 10 kg', 'Genco', 'granulado tratar agua', { de: 289.00 }],
          ['1219', 'clorador', 'Boia para Cloro com Regulagem', 36.90, 'Unidade', 'Genco', 'clorador flutuante pastilha'],
          ['1220', 'cloroTres', 'Cloro Estabilizado 10 kg', 274.90, 'Balde de 10 kg', 'Aquapool', 'granulado tratar agua', { fim: 1 }]
        ],
        'Algicida e clarificante': [
          ['1221', 'algicida', 'Algicida de Choque 1 L', 34.90, 'Frasco de 1 litro', 'Aquapool', 'agua verde alga', { top: 1, op: quantidade(['1 frasco', 34.90], ['Caixa com 12 frascos', 384.90, 12]) }],
          ['1222', 'clarificante', 'Clarificante e Decantador 1 L', 29.90, 'Frasco de 1 litro', 'Aquapool', 'agua turva limpar', { op: quantidade(['1 frasco', 29.90], ['Caixa com 12 frascos', 329.90, 12]) }],
          ['1224', 'algicida', 'Algicida de Manutenção', 28.90, 'Frasco', 'Aquapool', 'agua verde alga', { op: opcao('Volume', ['1 litro', 28.90], ['5 litros', 134.90]) }],
          ['1225', 'clarificante', 'Clarificante para Água Turva', 31.90, 'Frasco', 'Aquapool', 'limpar decantador', { op: opcao('Volume', ['1 litro', 31.90], ['5 litros', 147.90]) }],
          ['1226', 'esponja', 'Esponja para Borda de Piscina', 15.90, 'Pacote com 2', 'Azulim', 'magica limpar bucha', { desc: 'Tira a marca de sujeira da borda usando só água. Vem com 2 esponjas.' }],
          ['1227', 'algicida', 'Algicida para Água Verde 1 L', 36.90, 'Frasco de 1 litro', 'Aquapool', 'choque alga recuperar', { de: 43.90 }],
          ['1229', 'algicida', 'Algicida Preventivo 1 L', 26.90, 'Frasco de 1 litro', 'Aquapool', 'agua verde alga manutencao'],
          ['1230', 'clarificante', 'Clarificante de Uso Semanal 1 L', 30.90, 'Frasco de 1 litro', 'Aquapool', 'agua turva filtro', { fim: 1 }]
        ],
        'Testes e acessórios': [
          ['1231', 'testes', 'Estojo de Teste de pH e Cloro', 34.90, 'Kit', 'Aquapool', 'medir agua reagente', { top: 1 }],
          ['1232', 'oculos', 'Óculos para Manusear Produtos', 18.90, 'Unidade', '3M', 'protecao quimico cloro'],
          ['1233', 'pulverizador', 'Pulverizador para Área Externa 1,5 L', 51.90, 'Unidade', 'Tramontina', 'borrifador spray'],
          ['1234', 'testes', 'Teste de Água para Piscineiro', 39.90, 'Kit', 'Aquapool', 'medir ph cloro reagente'],
          ['1235', 'luvaBorracha', 'Luva para Produtos de Piscina', 16.90, 'Par', 'Sanro', 'borracha latex quimico', { op: tamanho('P', 'M', 'G') }],
          ['1236', 'clorador', 'Boia Cloradora Grande', 38.90, 'Unidade', 'Genco', 'clorador flutuante pastilha'],
          ['1237', 'testes', 'Kit para Medir pH da Água', 29.90, 'Kit', 'Aquapool', 'teste cloro reagente', { de: 34.90 }],
          ['1238', 'caixa', 'Caixa para Produtos de Piscina 20 L', 52.90, 'Unidade', 'OficioMax', 'organizadora plastica tampa'],
          ['1239', 'lixeira', 'Lixeira com Pedal para Área Externa 50 L', 149.00, 'Unidade', 'Bralimpia', 'lixo cesto'],
          ['1240', 'espuma', 'Espuma para Limpar Cadeiras e Mesas', 27.90, 'Tubo de 300 ml', 'Azulim', 'spray multiuso plastico'],
          ['1223', 'espuma', 'Espuma para Borda de Piscina 300 ml', 26.90, 'Tubo de 300 ml', 'Azulim', 'limpa bordas spray'],
          ['1228', 'clarificante', 'Decantador de Sujeira 1 L', 27.90, 'Frasco de 1 litro', 'Aquapool', 'clarificante agua turva']
        ]
      }
    }
  ];

  /* ---------- 5. Faixa "Mais pedidos da semana" (6 produtos) ---------- */
  const DESTAQUES = ['1151', '1031', '1051', '1181', '1231', '1061'];

  /* ---------- 6. Kits prontos: [código, quantidade, opção] ---------- */
  const KITS = [
    { id: 'kit-escritorio', nome: 'Escritório para 10 pessoas', desc: 'Papel, recados, pastas e equipamentos para um mês.',
      itens: [['1031', 1, 'Caixa com 5 pacotes'], ['1032', 2, '1 kit'], ['1041', 2, 'Azul-marinho'], ['1051', 2], ['1052', 1]] },
    { id: 'kit-limpeza', nome: 'Limpeza do mês', desc: 'Para clínica, escritório, salão e condomínio.',
      itens: [['1151', 1], ['1161', 2, '1,6 kg'], ['1163', 2, '1 tubo'], ['1164', 2, '1 pacote'], ['1181', 1, '1 fardo'], ['1193', 2, 'M']] },
    { id: 'kit-protecao', nome: 'Proteção da equipe', desc: 'Luvas, máscaras, óculos e toucas para o trabalho.',
      itens: [['1191', 1, 'M'], ['1192', 2, '1 caixa'], ['1194', 1, 'Caixa com 20'], ['1201', 4, '1 unidade'], ['1202', 1, '1 pacote']] },
    { id: 'kit-piscina', nome: 'Piscina por 30 dias', desc: 'Tudo para tratar e medir a água durante o mês.',
      itens: [['1211', 1, '2,5 kg'], ['1213', 1], ['1221', 1, '1 frasco'], ['1222', 1, '1 frasco'], ['1231', 1]] }
  ];

  /* ---------- Montagem (não precisa mexer daqui para baixo) ---------- */
  const semAcento = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Código de barras fictício: não aparece na tela, só serve para a busca
  function codigoDeBarras(n) {
    const base = '7898' + String(10000000 + n).slice(-8);
    let soma = 0;
    for (let i = 0; i < 12; i++) soma += Number(base[i]) * (i % 2 ? 3 : 1);
    return base + (10 - soma % 10) % 10;
  }

  const PRODUTOS = [];
  CATEGORIAS.forEach(cat => {
    cat.curto = cat.curto || cat.nome;
    cat.subs = Object.keys(cat.grupos);
    cat.subs.forEach(sub => cat.grupos[sub].forEach(([c, foto, nome, preco, embalagem, marca, busca, d = {}]) => {
      PRODUTOS.push({
        id: 'p' + c, codigo: c, barras: codigoDeBarras(Number(c)),
        nome, preco, embalagem, marca, busca, foto,
        img: FOTOS[foto][0], descricao: d.desc || FOTOS[foto][1],
        categoria: cat.id, categoriaNome: cat.nome, sub,
        fotoDeTodasAsCores: !!d.cores, precoDe: d.de || null, maisPedido: !!d.top, ultimas: !!d.fim, consulta: !!d.consulta,
        tipoOpcao: d.op ? d.op.tipo : '',
        padrao: d.op && d.op.padrao ? semAcento(d.op.padrao) : null,
        opcoes: d.op ? d.op.itens.map(([texto, valor, unidades]) => ({ id: semAcento(texto), texto, preco: valor || preco, unidades: unidades || 1 })) : null
      });
    }));
    delete cat.grupos;
  });

  window.CATALOGO_GRANDE = {
    loja: LOJA,
    categorias: CATEGORIAS,
    marcas: [...new Set(PRODUTOS.map(p => p.marca))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    produtos: PRODUTOS,
    destaques: DESTAQUES,
    kits: KITS
  };
})();
