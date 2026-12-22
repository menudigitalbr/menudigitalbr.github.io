// Catálogo Grande — 240 SKUs determinísticos (Cód. 1001..1240)
// Reutiliza exclusivamente recortes .webp reais de ../papelaria/img/ e ../multclean/img/.
(function () {
  'use strict';

  const PAP = '../papelaria/img/';
  const MUL = '../multclean/img/';

  // Calcula dígito verificador EAN-13 realista
  function makeEan(seedNum) {
    const body = '7898' + String(10000000 + seedNum).slice(-8);
    let sum = 0;
    for (let i = 0; i < 12; i++) {
      sum += Number(body[i]) * (i % 2 === 0 ? 1 : 3);
    }
    const cd = (10 - (sum % 10)) % 10;
    return body + String(cd);
  }

  function r2(n) {
    return Math.round(n * 100) / 100;
  }

  // 8 categorias, 30 produtos cada = 240 SKUs exatos
  const CATEGORIES = [
    { id: 'escolar', nome: 'Escolar', curto: 'Escolar', subs: ['Kits & Mochilas', 'Lápis & Escrita', 'Geometria & Estojo'] },
    { id: 'escritorio', nome: 'Escritório', curto: 'Escritório', subs: ['Papéis & Blocos', 'Organização', 'Equipamentos Mesa'] },
    { id: 'cadernos', nome: 'Cadernos & Agendas', curto: 'Cadernos', subs: ['Cadernos', 'Agendas & Planners', 'Fichários'] },
    { id: 'artes', nome: 'Artes & Desenho', curto: 'Artes', subs: ['Canetas & Marcadores', 'Tintas & Papéis', 'Adesivos Criativos'] },
    { id: 'impressao', nome: 'Impressão & TI', curto: 'Impressão & TI', subs: ['Papéis Especiais', 'Suprimentos', 'Periféricos & Ergonomia'] },
    { id: 'limpeza', nome: 'Limpeza', curto: 'Limpeza', subs: ['Mops & Baldes', 'Químicos & Roupas', 'Máquinas & Acessórios'] },
    { id: 'descartaveis', nome: 'Descartáveis & EPIs', curto: 'Descartáveis & EPIs', subs: ['Papéis & Dispensers', 'Luvas & Máscaras', 'Proteção & Higiene'] },
    { id: 'piscinas', nome: 'Piscinas & Químicos', curto: 'Piscinas', subs: ['Cloração', 'Algicidas & Clarif.', 'Controle & Testes'] }
  ];

  // Modelos base (30 por categoria = 240 itens únicos e realistas)
  const SPECS = {
    escolar: {
      brands: ['EscolarLine', 'PapelPro', 'OficioMax'],
      items: [
        // Kits & Mochilas (10)
        ['Kit Escolar Completo Fundamental', 'Kits & Mochilas', PAP + 'kit-escolar-completo.webp', 89.90, 'Kit', 'kit escolar material lista'],
        ['Kit Escolar Infantil Base', 'Kits & Mochilas', PAP + 'kit-escolar-completo.webp', 64.50, 'Kit', 'infantil creche lista'],
        ['Kit Escolar Médio Premium', 'Kits & Mochilas', PAP + 'kit-escolar-completo.webp', 129.90, 'Kit', 'ensino medio lista'],
        ['Kit Escolar Econômico Atacado', 'Kits & Mochilas', PAP + 'kit-escolar-completo.webp', 389.00, 'Cx c/ 6', 'atacado escola doacao'],
        ['Mochila Escolar Reforçada 22L', 'Kits & Mochilas', PAP + 'mochila-executiva-escolar.webp', 119.90, 'Un', 'mochila bolsa escolar'],
        ['Mochila Executiva Escolar 28L', 'Kits & Mochilas', PAP + 'mochila-executiva-escolar.webp', 159.00, 'Un', 'mochila notebook'],
        ['Mochila Antifurto Juvenil', 'Kits & Mochilas', PAP + 'mochila-executiva-escolar.webp', 174.90, 'Un', 'mochila usb'],
        ['Mochila Escolar Lote Escola', 'Kits & Mochilas', PAP + 'mochila-executiva-escolar.webp', 498.00, 'Cx c/ 5', 'lote escola atacado'],
        ['Combo Mochila + Estojo Box', 'Kits & Mochilas', PAP + 'mochila-executiva-escolar.webp', 184.00, 'Combo', 'mochila estojo kit'],
        ['Kit Volta às Aulas 15 Peças', 'Kits & Mochilas', PAP + 'kit-escolar-completo.webp', 74.90, 'Kit', 'volta as aulas'],
        // Lápis & Escrita (10)
        ['Lápis de Cor Sextavado 24 Cores', 'Lápis & Escrita', PAP + 'lapis-de-cor-24.webp', 24.90, 'Cx c/ 24', 'lapis cor pintar'],
        ['Lápis de Cor Aquarelável 24 Cores', 'Lápis & Escrita', PAP + 'lapis-de-cor-24.webp', 39.90, 'Cx c/ 24', 'lapis aquarela'],
        ['Lápis de Cor Jumbo Infantil 24', 'Lápis & Escrita', PAP + 'lapis-de-cor-24.webp', 34.50, 'Cx c/ 24', 'lapis grosso'],
        ['Lápis de Cor Atacado Escola', 'Lápis & Escrita', PAP + 'lapis-de-cor-24.webp', 248.00, 'Cx c/ 12', 'atacado escola'],
        ['Marca-Texto Escolar Pastel Kit 6', 'Lápis & Escrita', PAP + 'kit-marca-texto-pastel.webp', 22.90, 'Kit c/ 6', 'marca texto grifa'],
        ['Marca-Texto Fluorescente Display', 'Lápis & Escrita', PAP + 'kit-marca-texto-pastel.webp', 54.00, 'Cx c/ 12', 'caneta grifa'],
        ['Caneta Fineliner Escolar 12 Cores', 'Lápis & Escrita', PAP + 'caneta-fineliner-12.webp', 32.90, 'Kit c/ 12', 'caneta ponta fina'],
        ['Caneta Esferográfica Escrita Fina', 'Lápis & Escrita', PAP + 'caneta-fineliner-12.webp', 46.00, 'Cx c/ 50', 'caneta azul preta'],
        ['Conjunto Brush Escolar 12 Cores', 'Lápis & Escrita', PAP + 'kit-brush-pen-24.webp', 44.90, 'Kit c/ 12', 'caneta pincel'],
        ['Bloco de Anotações Escolar', 'Lápis & Escrita', PAP + 'bloco-notas-bolso.webp', 12.90, 'Un', 'bloco anotacao'],
        // Geometria & Estojo (10)
        ['Kit Geometria c/ Compasso Metal', 'Geometria & Estojo', PAP + 'kit-geometria-compasso.webp', 29.90, 'Kit', 'compasso regua esquadro'],
        ['Kit Geometria Técnico Completo', 'Geometria & Estojo', PAP + 'kit-geometria-compasso.webp', 42.50, 'Kit', 'transferidor esquadro'],
        ['Kit Geometria Escolar Fardo', 'Geometria & Estojo', PAP + 'kit-geometria-compasso.webp', 299.00, 'Cx c/ 12', 'atacado geometria'],
        ['Compasso Precisão Escolar', 'Geometria & Estojo', PAP + 'kit-geometria-compasso.webp', 19.90, 'Un', 'compasso'],
        ['Estojo Box Organizador Duplo', 'Geometria & Estojo', PAP + 'estojo-box-organizador.webp', 34.90, 'Un', 'estojo ziper'],
        ['Estojo Box 100 Pens Reforçado', 'Geometria & Estojo', PAP + 'estojo-box-organizador.webp', 49.90, 'Un', 'estojo grande'],
        ['Estojo Escolar Básico Atacado', 'Geometria & Estojo', PAP + 'estojo-box-organizador.webp', 228.00, 'Cx c/ 10', 'estojo lote'],
        ['Estojo Box Divisória Elástica', 'Geometria & Estojo', PAP + 'estojo-box-organizador.webp', 39.90, 'Un', 'estojo organizador'],
        ['Kit Estojo + Lápis 24 + Régua', 'Geometria & Estojo', PAP + 'estojo-box-organizador.webp', 68.90, 'Combo', 'kit estojo'],
        ['Caixa Organizadora Material Escolar', 'Geometria & Estojo', PAP + 'caixa-organizadora-tampa.webp', 36.90, 'Un', 'caixa plastica tampa']
      ]
    },
    escritorio: {
      brands: ['OficioMax', 'PapelPro', 'PrintJet'],
      items: [
        // Papéis & Blocos (10)
        ['Resma Sulfite A4 75g 500 Folhas', 'Papéis & Blocos', PAP + 'resma-sulfite-a4-500.webp', 28.90, 'Pct c/ 500', 'sulfite a4 papel chamex'],
        ['Caixa Sulfite A4 75g 10 Resmas', 'Papéis & Blocos', PAP + 'resma-sulfite-a4-500.webp', 259.00, 'Cx c/ 10', 'caixa sulfite atacado'],
        ['Resma Sulfite A4 90g Alta Brancura', 'Papéis & Blocos', PAP + 'resma-sulfite-a4-500.webp', 38.90, 'Pct c/ 500', 'sulfite grosso 90g'],
        ['Resma Sulfite A3 75g 500 Folhas', 'Papéis & Blocos', PAP + 'resma-sulfite-a4-500.webp', 64.90, 'Pct c/ 500', 'papel a3'],
        ['Kit Blocos Adesivos Post-It 4 Cores', 'Papéis & Blocos', PAP + 'kit-blocos-adesivos.webp', 19.90, 'Kit c/ 4', 'postit post-it lembrete'],
        ['Cubo Adesivo Recados 76x76mm', 'Papéis & Blocos', PAP + 'kit-blocos-adesivos.webp', 24.50, 'Pct c/ 400', 'postit bloco adesivo'],
        ['Display Blocos Adesivos Atacado', 'Papéis & Blocos', PAP + 'kit-blocos-adesivos.webp', 189.00, 'Cx c/ 12', 'post-it atacado'],
        ['Bloco de Notas de Bolso Pautado', 'Papéis & Blocos', PAP + 'bloco-notas-bolso.webp', 9.90, 'Un', 'bloco nota bolso'],
        ['Pacote Bloco Notas Executivo', 'Papéis & Blocos', PAP + 'bloco-notas-bolso.webp', 89.00, 'Cx c/ 10', 'bloco reuniao'],
        ['Bloco Rascunho Adesivo Mesa', 'Papéis & Blocos', PAP + 'kit-blocos-adesivos.webp', 14.90, 'Un', 'recado mesa'],
        // Organização (10)
        ['Pasta Sanfonada A4 12 Divisórias', 'Organização', PAP + 'pasta-sanfonada-12.webp', 32.90, 'Un', 'pasta sanfonada arquivo'],
        ['Pasta Sanfonada Ofício Reforçada', 'Organização', PAP + 'pasta-sanfonada-12.webp', 39.90, 'Un', 'pasta documentos'],
        ['Kit Pastas Sanfonadas Escritório', 'Organização', PAP + 'pasta-sanfonada-12.webp', 178.00, 'Cx c/ 6', 'pasta lote'],
        ['Pasta Sanfonada Cheque / Recibo', 'Organização', PAP + 'pasta-sanfonada-12.webp', 24.90, 'Un', 'pasta recibo'],
        ['Caixa Organizadora c/ Tampa 15L', 'Organização', PAP + 'caixa-organizadora-tampa.webp', 39.90, 'Un', 'caixa arquivo tampa'],
        ['Caixa Organizadora Arquivo 28L', 'Organização', PAP + 'caixa-organizadora-tampa.webp', 59.90, 'Un', 'caixa grande arquivo'],
        ['Kit Caixas Organizadoras Empilháveis', 'Organização', PAP + 'caixa-organizadora-tampa.webp', 199.00, 'Cx c/ 6', 'caixa lote'],
        ['Estojo Organizador de Mesa', 'Organização', PAP + 'estojo-box-organizador.webp', 29.90, 'Un', 'porta caneta mesa'],
        ['Fichário Arquivo Executivo A4', 'Organização', PAP + 'fichario-universitario-argolado.webp', 58.90, 'Un', 'pasta catalogo argola'],
        ['Planner Semanal de Mesa 52 Folhas', 'Organização', PAP + 'planner-semanal-mesa.webp', 29.90, 'Un', 'planner mesa rotina'],
        // Equipamentos Mesa (10)
        ['Grampeador de Mesa Metálico 26/6', 'Equipamentos Mesa', PAP + 'grampeador-mesa-metalico.webp', 34.90, 'Un', 'grampeador metal'],
        ['Grampeador Alta Capacidade 50 Folhas', 'Equipamentos Mesa', PAP + 'grampeador-mesa-metalico.webp', 79.90, 'Un', 'grampeador pesado'],
        ['Grampeador Mesa Lote Empresarial', 'Equipamentos Mesa', PAP + 'grampeador-mesa-metalico.webp', 349.00, 'Cx c/ 12', 'grampeador atacado'],
        ['Grampeador Compacto Escritório', 'Equipamentos Mesa', PAP + 'grampeador-mesa-metalico.webp', 22.90, 'Un', 'mini grampeador'],
        ['Calculadora de Mesa 12 Dígitos', 'Equipamentos Mesa', PAP + 'calculadora-mesa-12.webp', 39.90, 'Un', 'calculadora solar'],
        ['Calculadora Financeira Mesa Grande', 'Equipamentos Mesa', PAP + 'calculadora-mesa-12.webp', 54.90, 'Un', 'calculadora tecla grande'],
        ['Calculadora Mesa Kit Atacado', 'Equipamentos Mesa', PAP + 'calculadora-mesa-12.webp', 219.00, 'Cx c/ 6', 'calculadora lote'],
        ['Suporte Articulado p/ Notebook', 'Equipamentos Mesa', PAP + 'suporte-articulado-notebook.webp', 69.90, 'Un', 'suporte ergonomico'],
        ['Mouse Sem Fio Escritório 2.4GHz', 'Equipamentos Mesa', PAP + 'mouse-sem-fio-ergonomico.webp', 49.90, 'Un', 'mouse wireless'],
        ['Agenda Mesa Controle Financeiro', 'Equipamentos Mesa', PAP + 'agenda-executiva-anual.webp', 44.90, 'Un', 'agenda mesa']
      ]
    },
    cadernos: {
      brands: ['PapelPro', 'EscolarLine', 'OficioMax'],
      items: [
        // Cadernos (10)
        ['Caderno Universitário 10 Matérias', 'Cadernos', PAP + 'caderno-universitario-10m.webp', 27.90, 'Un', 'caderno espiral 200f'],
        ['Caderno Universitário 10M Capa Dura', 'Cadernos', PAP + 'caderno-universitario-10m.webp', 32.90, 'Un', 'caderno capa dura'],
        ['Fardo Caderno Universitário 10M', 'Cadernos', PAP + 'caderno-universitario-10m.webp', 249.00, 'Cx c/ 10', 'caderno atacado'],
        ['Caderno Inteligente A5 Reposável', 'Cadernos', PAP + 'caderno-inteligente-a5.webp', 79.90, 'Un', 'caderno discos a5'],
        ['Caderno Inteligente A5 Executivo', 'Cadernos', PAP + 'caderno-inteligente-a5.webp', 94.90, 'Un', 'caderno disco refil'],
        ['Caderno Pontilhado Bullet Journal', 'Cadernos', PAP + 'caderno-pontilhado-bujo.webp', 36.90, 'Un', 'bujo pontilhado'],
        ['Caderno Pontilhado Capa Couro PU', 'Cadernos', PAP + 'caderno-pontilhado-bujo.webp', 48.90, 'Un', 'caderno pontilhado'],
        ['Kit Cadernos Pontilhados Escritório', 'Cadernos', PAP + 'caderno-pontilhado-bujo.webp', 165.00, 'Cx c/ 5', 'caderno lote'],
        ['Bloco de Notas Costurado Bolso', 'Cadernos', PAP + 'bloco-notas-bolso.webp', 14.90, 'Un', 'caderneta bolso'],
        ['Kit Cadernetas Bolso 12 Unidades', 'Cadernos', PAP + 'bloco-notas-bolso.webp', 129.00, 'Cx c/ 12', 'caderneta atacado'],
        // Agendas & Planners (10)
        ['Agenda Executiva Anual Diária', 'Agendas & Planners', PAP + 'agenda-executiva-anual.webp', 42.90, 'Un', 'agenda 2027 diaria'],
        ['Agenda Executiva Couro Sintético', 'Agendas & Planners', PAP + 'agenda-executiva-anual.webp', 59.90, 'Un', 'agenda empresarial'],
        ['Agenda Executiva Lote Corporativo', 'Agendas & Planners', PAP + 'agenda-executiva-anual.webp', 389.00, 'Cx c/ 10', 'brinde corporativo'],
        ['Agenda Anual Compacta de Bolsa', 'Agendas & Planners', PAP + 'agenda-executiva-anual.webp', 29.90, 'Un', 'mini agenda'],
        ['Planner Semanal de Mesa 2027', 'Agendas & Planners', PAP + 'planner-semanal-mesa.webp', 34.90, 'Un', 'planner semanal'],
        ['Planner de Mesa Mensal Executivo', 'Agendas & Planners', PAP + 'planner-semanal-mesa.webp', 41.90, 'Un', 'planner mensal'],
        ['Planner de Mesa Kit 6 Unidades', 'Agendas & Planners', PAP + 'planner-semanal-mesa.webp', 179.00, 'Cx c/ 6', 'planner atacado'],
        ['Caderno Planner Argolado A5', 'Agendas & Planners', PAP + 'caderno-inteligente-a5.webp', 84.90, 'Un', 'planner disco'],
        ['Diário de Projetos Pontilhado', 'Agendas & Planners', PAP + 'caderno-pontilhado-bujo.webp', 44.90, 'Un', 'diario projetos'],
        ['Combo Agenda + Bloco + Caneta', 'Agendas & Planners', PAP + 'agenda-executiva-anual.webp', 72.00, 'Combo', 'kit executivo'],
        // Fichários (10)
        ['Fichário Universitário Argolado A4', 'Fichários', PAP + 'fichario-universitario-argolado.webp', 64.90, 'Un', 'fichario 4 argolas'],
        ['Fichário Executivo Zíper Premium', 'Fichários', PAP + 'fichario-universitario-argolado.webp', 89.90, 'Un', 'fichario ziper'],
        ['Fichário Escolar Pastel c/ Refil', 'Fichários', PAP + 'fichario-universitario-argolado.webp', 74.90, 'Kit', 'fichario refil'],
        ['Fichário Universitário Lote Escola', 'Fichários', PAP + 'fichario-universitario-argolado.webp', 349.00, 'Cx c/ 6', 'fichario atacado'],
        ['Caderno Argolado Inteligente B5', 'Fichários', PAP + 'caderno-inteligente-a5.webp', 89.90, 'Un', 'caderno argolado'],
        ['Fichário Pasta Catálogo 4 Argolas', 'Fichários', PAP + 'fichario-universitario-argolado.webp', 49.90, 'Un', 'pasta argola'],
        ['Caderno Universitário 10M Coleção', 'Fichários', PAP + 'caderno-universitario-10m.webp', 35.90, 'Un', 'caderno estampado'],
        ['Caderno de Desenho Espiral 96F', 'Fichários', PAP + 'bloco-papel-aquarela.webp', 28.90, 'Un', 'caderno desenho'],
        ['Organizador Fichário Divisórias 12', 'Fichários', PAP + 'pasta-sanfonada-12.webp', 31.90, 'Un', 'divisorias pasta'],
        ['Caixa Arquivo p/ Cadernos e Pastas', 'Fichários', PAP + 'caixa-organizadora-tampa.webp', 44.90, 'Un', 'caixa arquivo']
      ]
    },
    artes: {
      brands: ['EscolarLine', 'PapelPro', 'OficioMax'],
      items: [
        // Canetas & Marcadores (10)
        ['Kit Brush Pen 24 Cores Ponta Dupla', 'Canetas & Marcadores', PAP + 'kit-brush-pen-24.webp', 69.90, 'Kit c/ 24', 'lettering brush pen'],
        ['Kit Brush Pen Aquarelável 24 Cores', 'Canetas & Marcadores', PAP + 'kit-brush-pen-24.webp', 84.90, 'Kit c/ 24', 'marcador pincel'],
        ['Brush Pen Display Profissional', 'Canetas & Marcadores', PAP + 'kit-brush-pen-24.webp', 379.00, 'Cx c/ 6', 'brush atacado'],
        ['Kit Caneta Fineliner 12 Cores 0.4', 'Canetas & Marcadores', PAP + 'caneta-fineliner-12.webp', 34.90, 'Kit c/ 12', 'fineliner contorno'],
        ['Fineliner Ponta Ultra Fina 0.3', 'Canetas & Marcadores', PAP + 'caneta-fineliner-12.webp', 39.90, 'Kit c/ 12', 'nanquim colorido'],
        ['Fineliner Lote Ateliê / Escola', 'Canetas & Marcadores', PAP + 'caneta-fineliner-12.webp', 289.00, 'Cx c/ 10', 'fineliner atacado'],
        ['Kit Marca-Texto Pastel 6 Cores', 'Canetas & Marcadores', PAP + 'kit-marca-texto-pastel.webp', 24.90, 'Kit c/ 6', 'marca texto pastel'],
        ['Marca-Texto Tom Neon + Pastel 12', 'Canetas & Marcadores', PAP + 'kit-marca-texto-pastel.webp', 44.90, 'Kit c/ 12', 'grifa texto'],
        ['Lápis de Cor Artístico 24 Cores', 'Canetas & Marcadores', PAP + 'lapis-de-cor-24.webp', 32.90, 'Cx c/ 24', 'lapis desenho'],
        ['Lápis de Cor Tons Pastel 24', 'Canetas & Marcadores', PAP + 'lapis-de-cor-24.webp', 36.90, 'Cx c/ 24', 'lapis pastel'],
        // Tintas & Papéis (10)
        ['Conjunto Tinta Acrílica 12 Tubos', 'Tintas & Papéis', PAP + 'conjunto-tinta-acrilica.webp', 54.90, 'Kit c/ 12', 'tinta acrilica pintura'],
        ['Tinta Acrílica Fosca Artesanato', 'Tintas & Papéis', PAP + 'conjunto-tinta-acrilica.webp', 62.90, 'Kit c/ 12', 'tinta tela'],
        ['Conjunto Tinta Acrílica Lote Curso', 'Tintas & Papéis', PAP + 'conjunto-tinta-acrilica.webp', 298.00, 'Cx c/ 6', 'tinta atacado'],
        ['Bloco Papel Aquarela 300g A4', 'Tintas & Papéis', PAP + 'bloco-papel-aquarela.webp', 49.90, 'Bloco 20F', 'papel aquarela 300g'],
        ['Bloco Papel Aquarela Textura Fina', 'Tintas & Papéis', PAP + 'bloco-papel-aquarela.webp', 54.90, 'Bloco 20F', 'cansom aquarela'],
        ['Bloco Papel Aquarela A3 Estúdio', 'Tintas & Papéis', PAP + 'bloco-papel-aquarela.webp', 84.90, 'Bloco 20F', 'aquarela a3'],
        ['Bloco Aquarela Fardo Escola Arte', 'Tintas & Papéis', PAP + 'bloco-papel-aquarela.webp', 269.00, 'Cx c/ 6', 'papel arte atacado'],
        ['Combo Pintura Aquarela + Brush', 'Tintas & Papéis', PAP + 'bloco-papel-aquarela.webp', 109.00, 'Combo', 'kit pintura'],
        ['Papel Especial Fotográfico Matte', 'Tintas & Papéis', PAP + 'papel-fotografico-glossy.webp', 29.90, 'Pct c/ 50', 'papel matte'],
        ['Caderno Sketchbook Pontilhado Arte', 'Tintas & Papéis', PAP + 'caderno-pontilhado-bujo.webp', 42.90, 'Un', 'sketchbook desenho'],
        // Adesivos Criativos (10)
        ['Kit Washi Tape Decorada 10 Rolos', 'Adesivos Criativos', PAP + 'kit-washi-tape.webp', 29.90, 'Kit c/ 10', 'fita adesiva decorada'],
        ['Washi Tape Coleção Minimalista', 'Adesivos Criativos', PAP + 'kit-washi-tape.webp', 34.90, 'Kit c/ 10', 'washi tape'],
        ['Washi Tape Display Papelaria', 'Adesivos Criativos', PAP + 'kit-washi-tape.webp', 249.00, 'Cx c/ 10', 'washi atacado'],
        ['Kit Washi Tape Metalizada Gold', 'Adesivos Criativos', PAP + 'kit-washi-tape.webp', 38.90, 'Kit c/ 10', 'fita dourada'],
        ['Kit Blocos Adesivos Neon Criativo', 'Adesivos Criativos', PAP + 'kit-blocos-adesivos.webp', 21.90, 'Kit c/ 4', 'adesivo scrap'],
        ['Etiquetas Adesivas Artesanais', 'Adesivos Criativos', PAP + 'bobina-etiquetas-adesivas.webp', 32.90, 'Rolo', 'etiqueta embalagem'],
        ['Estojo Organização Materiais Arte', 'Adesivos Criativos', PAP + 'estojo-box-organizador.webp', 44.90, 'Un', 'estojo lettering'],
        ['Kit Compasso Precisão Desenho', 'Adesivos Criativos', PAP + 'kit-geometria-compasso.webp', 36.90, 'Kit', 'compasso tecnico'],
        ['Caixa Organizadora Tintas e Pincéis', 'Adesivos Criativos', PAP + 'caixa-organizadora-tampa.webp', 48.90, 'Un', 'caixa atelie'],
        ['Combo Lettering Completo 36 Peças', 'Adesivos Criativos', PAP + 'kit-brush-pen-24.webp', 119.00, 'Combo', 'kit lettering']
      ]
    },
    impressao: {
      brands: ['PrintJet', 'OficioMax', 'PapelPro'],
      items: [
        // Papéis Especiais (10)
        ['Papel Fotográfico Glossy A4 180g', 'Papéis Especiais', PAP + 'papel-fotografico-glossy.webp', 26.90, 'Pct c/ 50', 'papel foto glossy'],
        ['Papel Fotográfico Glossy 230g', 'Papéis Especiais', PAP + 'papel-fotografico-glossy.webp', 34.90, 'Pct c/ 50', 'papel foto grosso'],
        ['Papel Fotográfico Adesivo A4', 'Papéis Especiais', PAP + 'papel-fotografico-glossy.webp', 39.90, 'Pct c/ 50', 'adesivo foto'],
        ['Caixa Papel Fotográfico Atacado', 'Papéis Especiais', PAP + 'papel-fotografico-glossy.webp', 229.00, 'Cx c/ 10', 'papel foto lote'],
        ['Resma Sulfite A4 Laser Alta Def.', 'Papéis Especiais', PAP + 'resma-sulfite-a4-500.webp', 34.90, 'Pct c/ 500', 'sulfite laser'],
        ['Fardo Sulfite Impressão 5 Resmas', 'Papéis Especiais', PAP + 'resma-sulfite-a4-500.webp', 139.00, 'Fardo c/ 5', 'fardo sulfite'],
        ['Bobina Etiquetas Adesivas 100x50', 'Papéis Especiais', PAP + 'bobina-etiquetas-adesivas.webp', 36.90, 'Rolo c/ 500', 'etiqueta envio e-commerce'],
        ['Bobina Etiquetas Térmica 100x150', 'Papéis Especiais', PAP + 'bobina-etiquetas-adesivas.webp', 49.90, 'Rolo c/ 300', 'etiqueta mercado envios'],
        ['Caixa Bobinas Etiqueta Atacado', 'Papéis Especiais', PAP + 'bobina-etiquetas-adesivas.webp', 289.00, 'Cx c/ 10', 'bobina atacado'],
        ['Etiqueta Adesiva Código de Barras', 'Papéis Especiais', PAP + 'bobina-etiquetas-adesivas.webp', 29.90, 'Rolo c/ 1000', 'etiqueta ean'],
        // Suprimentos (10)
        ['Kit Cartucho Tinta CMYK 4 Cores', 'Suprimentos', PAP + 'kit-cartucho-tinta.webp', 129.90, 'Kit c/ 4', 'cartucho tinta impressora'],
        ['Cartucho Tinta Preto Alto Rend.', 'Suprimentos', PAP + 'kit-cartucho-tinta.webp', 49.90, 'Un', 'tinta preta xl'],
        ['Kit Refil Tinta Tanque 4 Frascos', 'Suprimentos', PAP + 'kit-cartucho-tinta.webp', 98.90, 'Kit c/ 4', 'refil tanque ecotank'],
        ['Kit Cartuchos Lote Escritório', 'Suprimentos', PAP + 'kit-cartucho-tinta.webp', 469.00, 'Cx c/ 4 Kits', 'cartucho atacado'],
        ['Pen Drive 64GB USB 3.0 Metálico', 'Suprimentos', PAP + 'pen-drive-64gb.webp', 39.90, 'Un', 'pendrive 64gb backup'],
        ['Pen Drive 32GB Backup Escritório', 'Suprimentos', PAP + 'pen-drive-64gb.webp', 29.90, 'Un', 'pendrive 32gb'],
        ['Pen Drive 128GB Alta Velocidade', 'Suprimentos', PAP + 'pen-drive-64gb.webp', 64.90, 'Un', 'pendrive 128gb'],
        ['Kit Pen Drives 64GB Corporativo', 'Suprimentos', PAP + 'pen-drive-64gb.webp', 185.00, 'Pct c/ 5', 'pendrive lote'],
        ['Caixa Organizadora Cabos e Mídias', 'Suprimentos', PAP + 'caixa-organizadora-tampa.webp', 42.90, 'Un', 'organizador cabos'],
        ['Etiqueta Térmica Logística 60x40', 'Suprimentos', PAP + 'bobina-etiquetas-adesivas.webp', 31.90, 'Rolo c/ 800', 'etiqueta termica'],
        // Periféricos & Ergonomia (10)
        ['Mouse Sem Fio Ergonômico 1600dpi', 'Periféricos & Ergonomia', PAP + 'mouse-sem-fio-ergonomico.webp', 54.90, 'Un', 'mouse sem fio'],
        ['Mouse Sem Fio Silencioso Office', 'Periféricos & Ergonomia', PAP + 'mouse-sem-fio-ergonomico.webp', 64.90, 'Un', 'mouse silencioso'],
        ['Mouse Sem Fio Lote Estação TI', 'Periféricos & Ergonomia', PAP + 'mouse-sem-fio-ergonomico.webp', 249.00, 'Cx c/ 5', 'mouse atacado'],
        ['Suporte Articulado Notebook Alum.', 'Periféricos & Ergonomia', PAP + 'suporte-articulado-notebook.webp', 79.90, 'Un', 'suporte notebook nr17'],
        ['Suporte Notebook Base Giratória', 'Periféricos & Ergonomia', PAP + 'suporte-articulado-notebook.webp', 99.90, 'Un', 'suporte ergonomico'],
        ['Suporte Notebook Lote Home Office', 'Periféricos & Ergonomia', PAP + 'suporte-articulado-notebook.webp', 349.00, 'Cx c/ 5', 'suporte atacado'],
        ['Calculadora de Mesa Contador 12D', 'Periféricos & Ergonomia', PAP + 'calculadora-mesa-12.webp', 44.90, 'Un', 'calculadora fiscal'],
        ['Pasta Executiva Notebook 15.6"', 'Periféricos & Ergonomia', PAP + 'mochila-executiva-escolar.webp', 139.00, 'Un', 'mochila notebook'],
        ['Mochila Corporativa c/ Cabo USB', 'Periféricos & Ergonomia', PAP + 'mochila-executiva-escolar.webp', 189.00, 'Un', 'mochila executiva'],
        ['Combo Home Office Ergonômico', 'Periféricos & Ergonomia', PAP + 'suporte-articulado-notebook.webp', 124.00, 'Combo', 'suporte mouse kit']
      ]
    },
    limpeza: {
      brands: ['CleanPro', 'HigiPack', 'SafeWork'],
      items: [
        // Mops & Baldes (10)
        ['Balde Mop 360° c/ Cesto Inox', 'Mops & Baldes', MUL + 'balde-mop-360.webp', 119.90, 'Un', 'mop giratorio balde'],
        ['Balde Mop 360° Profissional 14L', 'Mops & Baldes', MUL + 'balde-mop-360.webp', 149.00, 'Un', 'mop limpeza'],
        ['Balde Mop Urban Inox Premium', 'Mops & Baldes', MUL + 'balde-mop-urban-inox.webp', 189.00, 'Un', 'mop urban inox'],
        ['Balde Espremedor Doblo Industrial', 'Mops & Baldes', MUL + 'balde-espremedor-doblo.webp', 279.00, 'Un', 'balde espremedor profissional'],
        ['Balde Espremedor Doblo 30L Lote', 'Mops & Baldes', MUL + 'balde-espremedor-doblo.webp', 529.00, 'Cx c/ 2', 'balde condominio'],
        ['Kit Promocional Limpeza Completa', 'Mops & Baldes', MUL + 'kit-promocional-1-bralimpia.webp', 219.00, 'Kit', 'kit limpeza profissional'],
        ['Kit Mop + Esponjas + Espuma', 'Mops & Baldes', MUL + 'kit-promocional-1-bralimpia.webp', 159.00, 'Combo', 'combo limpeza'],
        ['Lixeira c/ Pedal 30L Branca', 'Mops & Baldes', MUL + 'lixeira-pedal-bralimpia.webp', 94.90, 'Un', 'lixeira pedal hospitalar'],
        ['Lixeira c/ Pedal 50L Coleta', 'Mops & Baldes', MUL + 'lixeira-pedal-bralimpia.webp', 139.00, 'Un', 'lixeira grande'],
        ['Lixeira Pedal Lote Condomínio', 'Mops & Baldes', MUL + 'lixeira-pedal-bralimpia.webp', 369.00, 'Cx c/ 4', 'lixeira atacado'],
        // Químicos & Roupas (10)
        ['Sabão em Pó Profissional Cartucho', 'Químicos & Roupas', MUL + 'sabao-po-tuff-cartucho.webp', 22.90, 'Un 1,6kg', 'sabao po lava roupas'],
        ['Fardo Sabão em Pó 10 Cartuchos', 'Químicos & Roupas', MUL + 'sabao-po-tuff-cartucho.webp', 209.00, 'Fardo c/ 10', 'sabao atacado'],
        ['Tira-Manchas Enzimático Multiuso', 'Químicos & Roupas', MUL + 'tira-manchas-tuff.webp', 26.90, 'Un 500g', 'tira manchas roupas'],
        ['Tira-Manchas Caixa 12 Unidades', 'Químicos & Roupas', MUL + 'tira-manchas-tuff.webp', 289.00, 'Cx c/ 12', 'tira manchas lote'],
        ['Espuma Limpadora Multiuso 400ml', 'Químicos & Roupas', MUL + 'espuma-limpadora-azulim.webp', 24.90, 'Un 400ml', 'espuma estofado painel'],
        ['Espuma Limpadora Cx c/ 12', 'Químicos & Roupas', MUL + 'espuma-limpadora-azulim.webp', 268.00, 'Cx c/ 12', 'espuma atacado'],
        ['Esponja Mágica Melamina Pack', 'Químicos & Roupas', MUL + 'esponja-magica-azulim.webp', 14.90, 'Pct c/ 2', 'esponja magica parede'],
        ['Caixa Esponja Mágica 24 Pacotes', 'Químicos & Roupas', MUL + 'esponja-magica-azulim.webp', 298.00, 'Cx c/ 24', 'esponja atacado'],
        ['Pulverizador Manual 1L Gatilho', 'Químicos & Roupas', MUL + 'pulverizador-tramontina.webp', 28.90, 'Un 1L', 'borrifador pulverizador'],
        ['Pulverizador Pressão 2L Jardim', 'Químicos & Roupas', MUL + 'pulverizador-tramontina.webp', 49.90, 'Un 2L', 'pulverizador pressao'],
        // Máquinas & Acessórios (10)
        ['Enceradeira Industrial 350mm', 'Máquinas & Acessórios', MUL + 'enceradeira-industrial-cl-plus.webp', 1890.00, 'Un', 'enceradeira industrial piso'],
        ['Enceradeira Industrial 410mm', 'Máquinas & Acessórios', MUL + 'enceradeira-industrial-cl-plus.webp', 2390.00, 'Un', 'conservadora piso'],
        ['Disco Limpador Verde 350mm', 'Máquinas & Acessórios', MUL + 'disco-limpador-bettanin.webp', 38.90, 'Un', 'disco enceradeira verde'],
        ['Disco Limpador Preto Removedor', 'Máquinas & Acessórios', MUL + 'disco-limpador-bettanin.webp', 42.90, 'Un', 'disco removedor piso'],
        ['Disco Polidor Branco 350mm', 'Máquinas & Acessórios', MUL + 'disco-limpador-bettanin.webp', 39.90, 'Un', 'disco brilho'],
        ['Caixa Discos Limpadores 5 Un', 'Máquinas & Acessórios', MUL + 'disco-limpador-bettanin.webp', 175.00, 'Cx c/ 5', 'disco atacado'],
        ['Kit Mop Urban + Balde + Disco', 'Máquinas & Acessórios', MUL + 'balde-mop-urban-inox.webp', 249.00, 'Combo', 'kit piso'],
        ['Pulverizador Costal Profissional', 'Máquinas & Acessórios', MUL + 'pulverizador-tramontina.webp', 159.00, 'Un', 'pulverizador limpeza'],
        ['Kit Profissional Bralimpia Copa', 'Máquinas & Acessórios', MUL + 'kit-promocional-1-bralimpia.webp', 245.00, 'Kit', 'kit faxina'],
        ['Balde Mop 360° c/ 2 Refis', 'Máquinas & Acessórios', MUL + 'balde-mop-360.webp', 139.00, 'Combo', 'mop refil']
      ]
    },
    descartaveis: {
      brands: ['HigiPack', 'SafeWork', 'CleanPro'],
      items: [
        // Papéis & Dispensers (10)
        ['Papel Higiênico Rolão 300m Fardo', 'Papéis & Dispensers', MUL + 'papel-higienico-rolao-start.webp', 64.90, 'Fardo c/ 8', 'papel higienico rolao'],
        ['Papel Higiênico Rolão Folha Dupla', 'Papéis & Dispensers', MUL + 'papel-higienico-rolao-start.webp', 89.90, 'Fardo c/ 8', 'rolao folha dupla'],
        ['Papel Toalha Interfolha 100% Cel.', 'Papéis & Dispensers', MUL + 'papel-toalha-interfolha-start.webp', 72.90, 'Fardo c/ 5', 'papel toalha banheiro'],
        ['Papel Toalha Interfolha Branco Luxo', 'Papéis & Dispensers', MUL + 'papel-toalha-interfolha-start.webp', 54.90, 'Pct 1000F', 'toalha interfolhada'],
        ['Dispenser Papel Higiênico Rolão', 'Papéis & Dispensers', MUL + 'dispenser-papel-higienico-rolao.webp', 49.90, 'Un', 'suporte rolao parede'],
        ['Dispenser Papel Toalha Interfolha', 'Papéis & Dispensers', MUL + 'dispenser-papel-toalha-interfolhado.webp', 54.90, 'Un', 'porta papel toalha'],
        ['Dispenser Papel Toalha Bobina', 'Papéis & Dispensers', MUL + 'dispenser-papel-toalha-bobina.webp', 119.90, 'Un', 'dispenser auto corte'],
        ['Dispenser Sabonete Espuma 800ml', 'Papéis & Dispensers', MUL + 'dispenser-sabonete-espuma.webp', 46.90, 'Un', 'saboneteira parede'],
        ['Kit Dispensers Banheiro 3 Peças', 'Papéis & Dispensers', MUL + 'dispenser-papel-toalha-interfolhado.webp', 139.00, 'Kit c/ 3', 'kit banheiro empresa'],
        ['Dispenser Sabonete Inox Lote', 'Papéis & Dispensers', MUL + 'dispenser-sabonete-espuma.webp', 219.00, 'Cx c/ 5', 'saboneteira atacado'],
        // Luvas & Máscaras (10)
        ['Luva de Procedimento Nitrílica Cx', 'Luvas & Máscaras', MUL + 'luva-procedimento-descarpack.webp', 36.90, 'Cx c/ 100', 'luva descartavel nitrilica'],
        ['Luva de Procedimento Látex c/ Pó', 'Luvas & Máscaras', MUL + 'luva-procedimento-descarpack.webp', 29.90, 'Cx c/ 100', 'luva descartavel latex'],
        ['Luva de Procedimento Master 10 Cx', 'Luvas & Máscaras', MUL + 'luva-procedimento-descarpack.webp', 279.00, 'Cx c/ 1000', 'luva atacado'],
        ['Luva Látex Amarela Limpeza Par', 'Luvas & Máscaras', MUL + 'luva-latex-top-sanro.webp', 11.90, 'Par', 'luva limpeza borracha'],
        ['Luva Látex Forrada Fardo 12 Pares', 'Luvas & Máscaras', MUL + 'luva-latex-top-sanro.webp', 124.00, 'Pct c/ 12', 'luva faxina lote'],
        ['Máscara Tripla Descartável c/ 50', 'Luvas & Máscaras', MUL + 'mascara-tripla-belamask.webp', 16.90, 'Cx c/ 50', 'mascara cirurgica'],
        ['Máscara Tripla Elástico Lote 10 Cx', 'Luvas & Máscaras', MUL + 'mascara-tripla-belamask.webp', 149.00, 'Cx c/ 500', 'mascara atacado'],
        ['Respirador Dobrável PFF2 c/ Válvula', 'Luvas & Máscaras', MUL + 'respirador-dobravel-3m.webp', 8.90, 'Un', 'pff2 n95 epi'],
        ['Respirador Dobrável PFF2 Caixa 20', 'Luvas & Máscaras', MUL + 'respirador-dobravel-3m.webp', 154.00, 'Cx c/ 20', 'mascara pff2 caixa'],
        ['Touca Descartável Sanfonada c/ 100', 'Luvas & Máscaras', MUL + 'touca-descartavel-descarpack.webp', 18.90, 'Pct c/ 100', 'touca descartavel cozinha'],
        // Proteção & Higiene (10)
        ['Óculos de Proteção Incolor CA', 'Proteção & Higiene', MUL + 'oculos-virtua-3m.webp', 14.90, 'Un', 'oculos epi seguranca'],
        ['Óculos de Proteção Fumê Externo', 'Proteção & Higiene', MUL + 'oculos-virtua-3m.webp', 17.90, 'Un', 'oculos sol epi'],
        ['Óculos de Proteção Caixa 12 Un', 'Proteção & Higiene', MUL + 'oculos-virtua-3m.webp', 159.00, 'Cx c/ 12', 'oculos atacado'],
        ['Touca Descartável Caixa 10 Pct', 'Proteção & Higiene', MUL + 'touca-descartavel-descarpack.webp', 169.00, 'Cx c/ 1000', 'touca atacado'],
        ['Kit EPI Básico Manutenção', 'Proteção & Higiene', MUL + 'respirador-dobravel-3m.webp', 49.90, 'Kit', 'kit epi'],
        ['Kit Higiene Copa & Recepção', 'Proteção & Higiene', MUL + 'papel-toalha-interfolha-start.webp', 164.00, 'Combo', 'kit copa'],
        ['Lixeira Descarte EPI c/ Pedal 30L', 'Proteção & Higiene', MUL + 'lixeira-pedal-bralimpia.webp', 98.90, 'Un', 'lixeira infectante'],
        ['Dispenser Papel Rolão c/ Chave', 'Proteção & Higiene', MUL + 'dispenser-papel-higienico-rolao.webp', 54.90, 'Un', 'dispenser chave'],
        ['Luva Química Nitrílica Pesada', 'Proteção & Higiene', MUL + 'luva-latex-top-sanro.webp', 22.90, 'Par', 'luva quimica'],
        ['Combo Sanitário Empresarial', 'Proteção & Higiene', MUL + 'dispenser-sabonete-espuma.webp', 198.00, 'Combo', 'combo banheiro']
      ]
    },
    piscinas: {
      brands: ['AquaTech', 'CleanPro', 'HigiPack'],
      items: [
        // Cloração (10)
        ['Cloro Granulado 3 em 1 Balde 10kg', 'Cloração', MUL + 'cloro-triaction-aquapool.webp', 249.00, 'Balde 10kg', 'cloro piscina triacao'],
        ['Cloro Granulado 3 em 1 Pote 1kg', 'Cloração', MUL + 'cloro-triaction-aquapool.webp', 36.90, 'Pote 1kg', 'cloro piscina 1kg'],
        ['Cloro Granulado Estabilizado 10kg', 'Cloração', MUL + 'cloro-pool-trat-genco.webp', 229.00, 'Balde 10kg', 'cloro estabilizado'],
        ['Cloro Granulado Pool Trat 1kg', 'Cloração', MUL + 'cloro-pool-trat-genco.webp', 34.90, 'Pote 1kg', 'cloro pool'],
        ['Cloro Granulado 3kg Uso Semanal', 'Cloração', MUL + 'cloro-pool-trat-genco.webp', 89.90, 'Pote 3kg', 'cloro 3kg'],
        ['Cloro Granulado Trio 3 Baldes', 'Cloração', MUL + 'cloro-triaction-aquapool.webp', 699.00, 'Lote c/ 3', 'cloro atacado clube'],
        ['Clorador Flutuante Grande 200g', 'Cloração', MUL + 'clorador-flutuante-genco.webp', 32.90, 'Un', 'flutuador pastilha cloro'],
        ['Clorador Flutuante Compacto', 'Cloração', MUL + 'clorador-flutuante-genco.webp', 22.90, 'Un', 'clorador pequeno'],
        ['Kit Clorador + Cloro 1kg', 'Cloração', MUL + 'clorador-flutuante-genco.webp', 62.90, 'Combo', 'kit piscina'],
        ['Cloro Granulado Uso Profissional', 'Cloração', MUL + 'cloro-triaction-aquapool.webp', 199.00, 'Balde 8kg', 'cloro hotel condominio'],
        // Algicidas & Clarif. (10)
        ['Algicida de Choque 1 Litro', 'Algicidas & Clarif.', MUL + 'algicida-choque-aquapool.webp', 34.90, 'Frasco 1L', 'algicida agua verde'],
        ['Algicida de Choque Galão 5L', 'Algicidas & Clarif.', MUL + 'algicida-choque-aquapool.webp', 139.00, 'Galão 5L', 'algicida atacado'],
        ['Algicida de Manutenção 1 Litro', 'Algicidas & Clarif.', MUL + 'algicida-choque-aquapool.webp', 28.90, 'Frasco 1L', 'algicida manutencao'],
        ['Algicida Choque Cx c/ 12 Frascos', 'Algicidas & Clarif.', MUL + 'algicida-choque-aquapool.webp', 379.00, 'Cx c/ 12', 'algicida caixa'],
        ['Clarificante Auxiliar Filtração 1L', 'Algicidas & Clarif.', MUL + 'clarificante-aquapool.webp', 29.90, 'Frasco 1L', 'clarificante decantador'],
        ['Clarificante Floculante Galão 5L', 'Algicidas & Clarif.', MUL + 'clarificante-aquapool.webp', 119.00, 'Galão 5L', 'clarificante 5l'],
        ['Clarificante Caixa 12 Litros', 'Algicidas & Clarif.', MUL + 'clarificante-aquapool.webp', 329.00, 'Cx c/ 12', 'clarificante caixa'],
        ['Combo Água Cristalina (Cloro+Clarif)', 'Algicidas & Clarif.', MUL + 'clarificante-aquapool.webp', 92.00, 'Combo', 'tratamento piscina'],
        ['Limpa-Bordas Espuma Suave 400ml', 'Algicidas & Clarif.', MUL + 'espuma-limpadora-azulim.webp', 26.90, 'Un', 'limpa borda piscina'],
        ['Kit Recuperação Água Verde', 'Algicidas & Clarif.', MUL + 'algicida-choque-aquapool.webp', 114.90, 'Kit', 'recuperar piscina'],
        // Controle & Testes (10)
        ['Estojo de Testes pH e Cloro', 'Controle & Testes', MUL + 'estojo-testes-aquapool.webp', 34.90, 'Kit', 'kit teste ph cloro'],
        ['Estojo Testes Completo 4 em 1', 'Controle & Testes', MUL + 'estojo-testes-aquapool.webp', 54.90, 'Kit', 'alcalinidade ph cloro'],
        ['Refil Reagentes pH e Cloro Par', 'Controle & Testes', MUL + 'estojo-testes-aquapool.webp', 19.90, 'Par', 'reagente piscina'],
        ['Estojo Testes Caixa 10 Kits', 'Controle & Testes', MUL + 'estojo-testes-aquapool.webp', 299.00, 'Cx c/ 10', 'teste atacado'],
        ['Pulverizador Dosador Produtos 1L', 'Controle & Testes', MUL + 'pulverizador-tramontina.webp', 31.90, 'Un', 'dosador'],
        ['Luva Proteção Manuseio Químicos', 'Controle & Testes', MUL + 'luva-latex-top-sanro.webp', 16.90, 'Par', 'luva quimico'],
        ['Óculos Proteção Respingo Químico', 'Controle & Testes', MUL + 'oculos-virtua-3m.webp', 18.90, 'Un', 'oculos piscina'],
        ['Máscara Proteção Pó Químico', 'Controle & Testes', MUL + 'respirador-dobravel-3m.webp', 11.90, 'Un', 'mascara cloro'],
        ['Balde Transporte Químicos 20L', 'Controle & Testes', MUL + 'balde-mop-360.webp', 89.90, 'Un', 'balde piscina'],
        ['Kit Completo Piscineiro Mensal', 'Controle & Testes', MUL + 'cloro-triaction-aquapool.webp', 319.00, 'Kit', 'kit piscineiro']
      ]
    }
  };

  function makeVariations(catId, basePrice, unit, idx) {
    if (catId === 'escolar' || catId === 'cadernos') {
      return [
        { id: 'v1', label: 'Cor Azul / Padrão', price: r2(basePrice) },
        { id: 'v2', label: 'Cor Preta / Grafite', price: r2(basePrice) },
        { id: 'v3', label: 'Tons Pastel', price: r2(basePrice * 1.06) }
      ];
    }
    if (catId === 'escritorio' || catId === 'impressao') {
      return [
        { id: 'v1', label: unit + ' (Padrão)', price: r2(basePrice) },
        { id: 'v2', label: 'Pack Econômico x2', price: r2(basePrice * 1.90) },
        { id: 'v3', label: 'Caixa Atacado x4', price: r2(basePrice * 3.60) }
      ];
    }
    if (catId === 'artes') {
      return [
        { id: 'v1', label: 'Paleta Clássica', price: r2(basePrice) },
        { id: 'v2', label: 'Paleta Pastel', price: r2(basePrice * 1.04) },
        { id: 'v3', label: 'Edição Neon', price: r2(basePrice * 1.08) }
      ];
    }
    if (catId === 'descartaveis') {
      return idx % 2 === 0
        ? [
            { id: 'v1', label: 'Tamanho P', price: r2(basePrice) },
            { id: 'v2', label: 'Tamanho M', price: r2(basePrice) },
            { id: 'v3', label: 'Tamanho G', price: r2(basePrice) },
            { id: 'v4', label: 'Tamanho GG', price: r2(basePrice * 1.05) }
          ]
        : [
            { id: 'v1', label: 'Cor Branca', price: r2(basePrice) },
            { id: 'v2', label: 'Cor Preta / Azul', price: r2(basePrice * 1.06) }
          ];
    }
    if (catId === 'limpeza') {
      return [
        { id: 'v1', label: 'Neutro', price: r2(basePrice) },
        { id: 'v2', label: 'Lavanda / Floral', price: r2(basePrice * 1.03) },
        { id: 'v3', label: 'Cítrico Fresh', price: r2(basePrice * 1.03) }
      ];
    }
    // piscinas
    return [
      { id: 'v1', label: 'Unidade / ' + unit, price: r2(basePrice) },
      { id: 'v2', label: 'Combo x2 (5% off)', price: r2(basePrice * 1.90) }
    ];
  }

  const PRODUCTS = [];
  let codeCounter = 1001;

  CATEGORIES.forEach((cat, cIdx) => {
    const spec = SPECS[cat.id];
    spec.items.forEach((row, i) => {
      const [nome, sub, img, preco, unidade, tags] = row;
      const code = String(codeCounter++);
      const brand = spec.brands[(i + cIdx) % spec.brands.length];
      const seed = Number(code);

      // ~35% com variações (ex.: i % 3 === 0 => 10 por categoria = 80 itens + 4 extras = 84 = 35% exatos!)
      const hasVar = (i % 3 === 0) || (cIdx < 4 && i === 1);
      const isPromo = (i % 7 === 2);
      const isBest = (i === 0 || i === 4 || i === 10 || i === 20);
      const isConsult = (seed === 1171 || seed === 1172 || seed === 1216 || seed === 1094 || seed === 1042);
      const isLow = !isConsult && (i === 6 || i === 17 || i === 28);

      const precoDe = isPromo && !isConsult ? r2(preco * 1.22) : null;
      const estoque = isConsult ? 'consulta' : isLow ? 'ultimas' : 'disponivel';
      const opcoes = (!isConsult && hasVar) ? makeVariations(cat.id, preco, unidade, i) : null;

      PRODUCTS.push({
        id: 'p' + code,
        codigo: code,
        ean: makeEan(seed),
        nome,
        categoria: cat.id,
        categoriaNome: cat.nome,
        subcategoria: sub,
        marca: brand,
        img,
        preco: r2(preco),
        precoDe,
        unidade,
        estoque,
        promocao: Boolean(precoDe),
        maisVendido: isBest,
        tags: (tags + ' ' + brand + ' ' + sub + ' ' + cat.nome + ' ' + unidade).toLowerCase(),
        opcoes,
        descricao: `${nome} · Marca ${brand} · Embalagem ${unidade}. Produto pronto para envio rápido ou retirada no balcão.`
      });
    });
  });

  // 6 destaques curados para o carrossel enxuto no topo
  const HIGHLIGHT_CODES = ['1031', '1151', '1211', '1001', '1181', '1121'];

  // Kits prontos B2B / Escola (para a janela "Lista pronta")
  const KITS = [
    {
      id: 'kit-escritorio',
      nome: 'Kit Escritório 10 Pessoas',
      desc: 'Reposição mensal básica para sala administrativa com desconto de atacado.',
      items: [
        { codigo: '1031', qty: 2 },
        { codigo: '1035', qty: 2 },
        { codigo: '1041', qty: 1 },
        { codigo: '1051', qty: 2 },
        { codigo: '1055', qty: 1 },
        { codigo: '1061', qty: 2 }
      ]
    },
    {
      id: 'kit-limpeza',
      nome: 'Reposição Limpeza Mensal',
      desc: 'Ideal para clínicas, escritórios, salões e condomínios.',
      items: [
        { codigo: '1151', qty: 1 },
        { codigo: '1161', qty: 2 },
        { codigo: '1165', qty: 2 },
        { codigo: '1167', qty: 3 },
        { codigo: '1181', qty: 1 },
        { codigo: '1183', qty: 2 }
      ]
    },
    {
      id: 'kit-epi-copa',
      nome: 'Kit EPI & Copa Empresa',
      desc: 'Descartáveis e proteção essenciais para equipes de operação e atendimento.',
      items: [
        { codigo: '1191', qty: 1 },
        { codigo: '1194', qty: 2 },
        { codigo: '1196', qty: 2 },
        { codigo: '1198', qty: 4 },
        { codigo: '1201', qty: 2 }
      ]
    },
    {
      id: 'kit-piscina',
      nome: 'Manutenção Piscina 30 Dias',
      desc: 'Pacote completo para manter a água cristalina o mês inteiro.',
      items: [
        { codigo: '1211', qty: 1 },
        { codigo: '1217', qty: 1 },
        { codigo: '1221', qty: 1 },
        { codigo: '1225', qty: 1 },
        { codigo: '1231', qty: 1 }
      ]
    }
  ];

  // Bairros para cálculo de entrega (frete grátis automático >= R$ 300)
  const BAIRROS = [
    { nome: 'Centro', taxa: 12 },
    { nome: 'Setor Bueno / Oeste', taxa: 15 },
    { nome: 'Setor Marista / Sul', taxa: 15 },
    { nome: 'Jardim Goiás / Alpha', taxa: 18 },
    { nome: 'Campinas / Coimbra', taxa: 14 },
    { nome: 'Jardim América / Nova Suíça', taxa: 16 },
    { nome: 'Outros bairros / Distrito Industrial', taxa: 22 }
  ];

  const BRANDS = Array.from(new Set(PRODUCTS.map(p => p.marca))).sort();

  window.CATALOGO_GRANDE = {
    storeDefault: 'Loja Grande',
    whatsapp: '5562994024674',
    whatsappFmt: '(62) 99402-4674',
    storageKey: 'cat-grande-cart',
    freeShipMin: 300,
    deliveryMin: 80,
    coupon: { code: 'ATACADO10', pct: 10, min: 150 },
    boletoTerms: [
      { days: 14, min: 250, label: '14 dias' },
      { days: 21, min: 350, label: '21 dias' },
      { days: 28, min: 500, label: '28 dias' }
    ],
    categories: CATEGORIES,
    brands: BRANDS,
    products: PRODUCTS,
    highlightCodes: HIGHLIGHT_CODES,
    kits: KITS,
    bairros: BAIRROS
  };
})();
