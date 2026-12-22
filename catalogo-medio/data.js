/* Catálogo Médio / Híbrido — dados ilustrativos (preços de exemplo).
   Imagens reutilizadas de ../papelaria/img e ../multclean/img (sem cópias binárias). */
(function () {
  var DIR = { p: '../papelaria/img/', m: '../multclean/img/' };

  var CATS = [
    { id: 'escolar',   nome: 'Escolar',        subs: ['Kits & Mochilas', 'Lápis & Cores', 'Geometria & Estojos'] },
    { id: 'escritorio', nome: 'Escritório',    subs: ['Papelaria de Mesa', 'Organização', 'Mesa & Eletrônicos'] },
    { id: 'cadernos',  nome: 'Cadernos',       subs: ['Universitários', 'Agendas & Planners', 'Notas & Fichários'] },
    { id: 'artes',     nome: 'Artes',          subs: ['Desenho & Pintura', 'Canetas & Lettering', 'Washi & Colagem'] },
    { id: 'impressao', nome: 'Impressão',      subs: ['Papel & Etiquetas', 'Tintas & Cartuchos', 'Armazenamento'] },
    { id: 'limpeza',   nome: 'Limpeza & Copa', subs: ['Papéis & Copa', 'Limpeza Geral', 'Utensílios & Dispensers'] }
  ];

  var ITEMS = [];
  // P(cat, sub, cód, nome, marca, [pasta, slug], descrição, preço, rótuloOpção, [[opção, preço],...], sinônimos, destaque, precoDe)
  function P(cat, sub, code, nome, marca, img, desc, price, optLabel, opts, syn, top, precoDe) {
    ITEMS.push({
      id: 'p' + code, cat: cat, sub: sub, code: code, nome: nome, marca: marca,
      img: DIR[img[0]] + img[1] + '.webp', desc: desc, price: price,
      optLabel: optLabel || '', opts: opts || null, syn: syn || '', top: !!top, precoDe: precoDe || 0
    });
  }

  /* ===== ESCOLAR (15 itens) ===== */
  P('escolar', 'Kits & Mochilas', 101, 'Kit Escolar Completo', 'EscolarLine', ['p', 'kit-escolar-completo'],
    'Kit pronto para a volta às aulas: cadernos, lápis, borracha, régua e estojo.', 89.90, 'Nível',
    [['Fundamental', 89.90], ['Ensino Médio', 109.90]], 'lista material escolar volta as aulas', 1);
  P('escolar', 'Kits & Mochilas', 102, 'Mochila Executiva Escolar', 'EscolarLine', ['p', 'mochila-executiva-escolar'],
    'Mochila reforçada com compartimento para notebook e alças acolchoadas.', 149.90, 'Cor',
    [['Preta', 149.90], ['Azul', 149.90], ['Grafite', 154.90]], 'bolsa mochila notebook', 1, 179.90);
  P('escolar', 'Lápis & Cores', 103, 'Lápis de Cor Estojo', 'ColorKids', ['p', 'lapis-de-cor-24'],
    'Lápis de cor sextavado, cores vivas e fáceis de apontar.', 24.90, 'Cartela',
    [['12 cores', 14.90], ['24 cores', 24.90], ['36 cores', 34.90]], 'lapis colorido pintar desenhar', 1);
  P('escolar', 'Geometria & Estojos', 104, 'Kit Geometria com Compasso', 'EscolarLine', ['p', 'kit-geometria-compasso'],
    'Régua, esquadros, transferidor e compasso em estojo rígido.', 18.90, '', null, 'regua compasso transferidor esquadro');
  P('escolar', 'Geometria & Estojos', 105, 'Estojo Box Organizador', 'EscolarLine', ['p', 'estojo-box-organizador'],
    'Estojo box com divisórias, cabe canetas, lápis e acessórios.', 29.90, 'Cor',
    [['Azul', 29.90], ['Rosa', 29.90], ['Preto', 29.90]], 'estojo necessaire', 1);
  P('escolar', 'Lápis & Cores', 106, 'Kit Marca-Texto Pastel', 'ColorKids', ['p', 'kit-marca-texto-pastel'],
    'Marca-texto em tons pastel com ponta chanfrada.', 24.90, 'Embalagem',
    [['1 un', 6.90], ['Cx c/ 5', 24.90], ['Cx c/ 10', 44.90]], 'marcador textos grifar destaque');

  /* ===== ESCRITÓRIO (15 itens) ===== */
  P('escritorio', 'Papelaria de Mesa', 201, 'Grampeador de Mesa Metálico', 'OficioMax', ['p', 'grampeador-mesa-metalico'],
    'Grampeador robusto para até 30 folhas. Acompanha grampos.', 34.90, 'Cor',
    [['Preto', 34.90], ['Prata', 36.90]], 'grampo grampear', 1);
  P('escritorio', 'Mesa & Eletrônicos', 202, 'Calculadora de Mesa 12 Dígitos', 'OficioMax', ['p', 'calculadora-mesa-12'],
    'Visor grande, teclas macias e energia solar + bateria.', 39.90, '', null, 'calculadora contas');
  P('escritorio', 'Organização', 203, 'Pasta Sanfonada 12 Divisões', 'OficioMax', ['p', 'pasta-sanfonada-12'],
    'Pasta sanfonada A4 com 12 divisões e elástico de fechamento.', 27.90, 'Cor',
    [['Azul', 27.90], ['Preta', 27.90], ['Transparente', 29.90]], 'pasta documentos classificadora', 1);
  P('escritorio', 'Organização', 204, 'Caixa Organizadora com Tampa', 'OficioMax', ['p', 'caixa-organizadora-tampa'],
    'Caixa plástica empilhável com tampa, ideal para arquivo e estoque.', 24.90, 'Tamanho',
    [['P', 24.90], ['M', 34.90], ['G', 49.90]], 'caixa arquivo box');
  P('escritorio', 'Papelaria de Mesa', 205, 'Kit Blocos Adesivos Post-it', 'OficioMax', ['p', 'kit-blocos-adesivos'],
    'Blocos adesivos coloridos que removem sem deixar marca.', 12.90, 'Embalagem',
    [['1 un', 12.90], ['Cx c/ 5', 54.90], ['Cx c/ 10', 99.90]], 'postit post-it post it recado lembrete', 1, 14.90);
  P('escritorio', 'Mesa & Eletrônicos', 206, 'Suporte Articulado para Notebook', 'OficioMax', ['p', 'suporte-articulado-notebook'],
    'Suporte ajustável em altura e ângulo para melhor postura.', 119.90, '', null, 'notebook apoio ergonomico');
  P('escritorio', 'Mesa & Eletrônicos', 207, 'Mouse Sem Fio Ergonômico', 'PrintJet', ['p', 'mouse-sem-fio-ergonomico'],
    'Mouse óptico 2.4 GHz com design ergonômico e receptor USB.', 54.90, 'Cor',
    [['Preto', 54.90], ['Cinza', 54.90]], 'mouse computador wireless', 1);

  /* ===== CADERNOS (19 itens) ===== */
  P('cadernos', 'Universitários', 301, 'Caderno Universitário 10 Matérias', 'PapelPro', ['p', 'caderno-universitario-10m'],
    'Capa dura, 200 folhas pautadas, divisórias por matéria.', 32.90, 'Capa',
    [['Azul', 32.90], ['Verde', 32.90], ['Rosa', 32.90], ['Preta', 32.90]], 'caderno escola faculdade', 1, 39.90);
  P('cadernos', 'Universitários', 302, 'Caderno Inteligente A5', 'PapelPro', ['p', 'caderno-inteligente-a5'],
    'Folhas removíveis com sistema de discos, reutilizável.', 79.90, 'Cor',
    [['Grafite', 79.90], ['Rosa', 79.90], ['Azul', 79.90]], 'caderno reposicionavel disco', 1);
  P('cadernos', 'Universitários', 303, 'Caderno Pontilhado Bullet Journal', 'PapelPro', ['p', 'caderno-pontilhado-bujo'],
    'Folhas pontilhadas 90g para bullet journal, lettering e planejamento.', 44.90, 'Capa',
    [['Preta', 44.90], ['Kraft', 44.90]], 'bujo bullet journal pontilhado');
  P('cadernos', 'Agendas & Planners', 304, 'Agenda Executiva Anual', 'PapelPro', ['p', 'agenda-executiva-anual'],
    'Agenda diária com capa flexível, marcador e calendário anual.', 59.90, 'Cor',
    [['Preta', 59.90], ['Marrom', 59.90], ['Vinho', 59.90]], 'agenda compromissos anual', 1);
  P('cadernos', 'Agendas & Planners', 305, 'Planner Semanal de Mesa', 'PapelPro', ['p', 'planner-semanal-mesa'],
    'Bloco planner semanal com 52 folhas destacáveis.', 29.90, '', null, 'planner semanal organizar rotina');
  P('cadernos', 'Notas & Fichários', 306, 'Bloco de Notas de Bolso', 'PapelPro', ['p', 'bloco-notas-bolso'],
    'Bloco de anotações compacto, 80 folhas, cabe em qualquer bolso.', 6.90, 'Embalagem',
    [['1 un', 6.90], ['Cx c/ 5', 29.90], ['Cx c/ 10', 54.90]], 'bloquinho anotacao caderneta');
  P('cadernos', 'Notas & Fichários', 307, 'Fichário Universitário Argolado', 'PapelPro', ['p', 'fichario-universitario-argolado'],
    'Fichário com 4 argolas, capa rígida e elástico.', 49.90, 'Cor',
    [['Azul', 49.90], ['Preto', 49.90], ['Rosa', 49.90]], 'fichario argola pasta', 1);

  /* ===== ARTES (13 itens) ===== */
  P('artes', 'Desenho & Pintura', 401, 'Bloco de Papel Aquarela', 'ArtLine', ['p', 'bloco-papel-aquarela'],
    'Papel aquarela 300g, textura fina, ótimo para aquarela e guache.', 36.90, 'Tamanho',
    [['A5', 36.90], ['A4', 54.90], ['A3', 89.90]], 'aquarela tinta papel pintura', 1);
  P('artes', 'Canetas & Lettering', 402, 'Caneta Fineliner', 'ArtLine', ['p', 'caneta-fineliner-12'],
    'Fineliner ponta 0.4 mm, tinta à base d’água, não borra.', 39.90, 'Cartela',
    [['6 cores', 22.90], ['12 cores', 39.90], ['24 cores', 69.90]], 'caneta canetinha desenho', 1);
  P('artes', 'Desenho & Pintura', 403, 'Conjunto de Tinta Acrílica', 'ArtLine', ['p', 'conjunto-tinta-acrilica'],
    'Tinta acrílica fosca de alta cobertura em potes de 20 ml.', 59.90, 'Kit',
    [['6 cores', 34.90], ['12 cores', 59.90], ['24 cores', 109.90]], 'tinta acrilica pintar tela', 1);
  P('artes', 'Canetas & Lettering', 404, 'Kit Brush Pen', 'ArtLine', ['p', 'kit-brush-pen-24'],
    'Canetas pincel com ponta flexível para lettering e caligrafia.', 69.90, 'Cartela',
    [['12 cores', 39.90], ['24 cores', 69.90]], 'caneta pincel lettering caligrafia', 1);
  P('artes', 'Washi & Colagem', 405, 'Kit Washi Tape', 'ArtLine', ['p', 'kit-washi-tape'],
    'Fitas decorativas washi para agendas, bullet journal e artesanato.', 19.90, 'Kit',
    [['6 rolos', 19.90], ['12 rolos', 34.90]], 'fita decorativa adesiva');

  /* ===== IMPRESSÃO (14 itens) ===== */
  P('impressao', 'Papel & Etiquetas', 501, 'Resma Papel Sulfite A4 500 Folhas', 'PrintJet', ['p', 'resma-sulfite-a4-500'],
    'Papel branco 75g, ideal para impressoras jato de tinta e laser.', 26.90, 'Embalagem',
    [['1 resma', 26.90], ['Cx c/ 5', 124.90], ['Cx c/ 10', 239.90]], 'sulfite papel a4 folha resma impressora', 1);
  P('impressao', 'Papel & Etiquetas', 502, 'Papel Fotográfico Glossy', 'PrintJet', ['p', 'papel-fotografico-glossy'],
    'Papel fotográfico brilhante 180g, secagem rápida.', 29.90, 'Pacote',
    [['20 folhas', 29.90], ['50 folhas', 64.90], ['100 folhas', 119.90]], 'foto fotografia papel brilho', 1);
  P('impressao', 'Tintas & Cartuchos', 503, 'Kit Cartucho de Tinta', 'PrintJet', ['p', 'kit-cartucho-tinta'],
    'Cartuchos compatíveis para impressoras jato de tinta.', 69.90, 'Cor',
    [['Preto', 69.90], ['Colorido', 79.90], ['Kit completo', 139.90]], 'tinta cartucho impressora refil', 1);
  P('impressao', 'Papel & Etiquetas', 504, 'Bobina de Etiquetas Adesivas', 'PrintJet', ['p', 'bobina-etiquetas-adesivas'],
    'Bobina de etiquetas adesivas para organização e identificação.', 24.90, 'Tamanho',
    [['Pequena', 24.90], ['Média', 29.90]], 'etiqueta adesiva rotulo');
  P('impressao', 'Armazenamento', 505, 'Pen Drive', 'PrintJet', ['p', 'pen-drive-64gb'],
    'Pen drive USB 3.0 compacto, leitura rápida.', 49.90, 'Capacidade',
    [['32 GB', 39.90], ['64 GB', 49.90], ['128 GB', 79.90]], 'pendrive usb armazenamento memoria', 1);

  /* ===== LIMPEZA & COPA (22 itens) ===== */
  P('limpeza', 'Papéis & Copa', 601, 'Papel Higiênico Rolão Start', 'Start', ['m', 'papel-higienico-rolao-start'],
    'Papel higiênico rolão folha simples, 300 m, para dispenser.', 89.90, 'Embalagem',
    [['Cx c/ 8 rolos', 89.90], ['Cx c/ 16 rolos', 169.90]], 'papel higienico rolao banheiro', 1);
  P('limpeza', 'Papéis & Copa', 602, 'Papel Toalha Interfolha Start', 'Start', ['m', 'papel-toalha-interfolha-start'],
    'Papel toalha interfolhado, 2 dobras, macio e absorvente.', 79.90, 'Embalagem',
    [['Cx c/ 5 pacotes', 79.90], ['Cx c/ 10 pacotes', 149.90]], 'papel toalha interfolhado copa', 1);
  P('limpeza', 'Limpeza Geral', 603, 'Sabão em Pó Tuff', 'Tuff', ['m', 'sabao-po-tuff-cartucho'],
    'Sabão em pó concentrado para roupas, ótimo rendimento.', 24.90, 'Peso',
    [['Cartucho 1 kg', 12.90], ['Cartucho 2 kg', 24.90], ['Cartucho 5 kg', 54.90]], 'sabao em po lavar roupa', 1, 29.90);
  P('limpeza', 'Limpeza Geral', 604, 'Tira-Manchas Tuff', 'Tuff', ['m', 'tira-manchas-tuff'],
    'Tira-manchas líquido para roupas brancas e coloridas.', 9.90, 'Volume',
    [['500 ml', 9.90], ['1 L', 16.90]], 'tira mancha mancha roupas');
  P('limpeza', 'Limpeza Geral', 605, 'Esponja Mágica Azulim', 'Azulim', ['m', 'esponja-magica-azulim'],
    'Esponja mágica que remove marcas sem produtos químicos.', 4.90, 'Embalagem',
    [['1 un', 4.90], ['Cx c/ 5', 19.90], ['Cx c/ 10', 34.90]], 'esponja limpeza cozinha');
  P('limpeza', 'Utensílios & Dispensers', 606, 'Balde Mop 360', 'BraLimpia', ['m', 'balde-mop-360'],
    'Balde com mop giratório 360°, espremedor integrado.', 129.90, '', null, 'mop balde esfregao');
  P('limpeza', 'Utensílios & Dispensers', 607, 'Pulverizador Tramontina', 'Tramontina', ['m', 'pulverizador-tramontina'],
    'Pulverizador manual para produtos de limpeza, jato regulável.', 19.90, 'Volume',
    [['500 ml', 19.90], ['1 L', 29.90]], 'borrifador spray');
  P('limpeza', 'Utensílios & Dispensers', 608, 'Luva de Látex Top', 'Sanro', ['m', 'luva-latex-top-sanro'],
    'Luva de látex forrada, resistente, para limpeza pesada.', 12.90, 'Tamanho',
    [['P', 12.90], ['M', 12.90], ['G', 12.90]], 'luva limpeza borracha');
  P('limpeza', 'Utensílios & Dispensers', 609, 'Dispenser Sabonete Espuma', 'BraLimpia', ['m', 'dispenser-sabonete-espuma'],
    'Dispenser de parede para sabonete em espuma, 800 ml.', 79.90, '', null, 'dispenser saboneteira banheiro');
  P('limpeza', 'Utensílios & Dispensers', 610, 'Lixeira com Pedal', 'BraLimpia', ['m', 'lixeira-pedal-bralimpia'],
    'Lixeira com pedal e tampa, fácil de limpar.', 49.90, 'Capacidade',
    [['5 L', 49.90], ['12 L', 79.90], ['30 L', 129.90]], 'lixeira lixo cesto pedal', 1);

  window.CAT_DATA = { cats: CATS, items: ITEMS };
})();
