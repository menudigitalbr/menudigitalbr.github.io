// Configuração do Menu Digital Papel Exemplo — Modelo Premium Sóbrio (Papelaria & Escritório)
// Quando as imagens finais geradas no Gemini (Nano Banana) forem recortadas em WebP,
// salve os arquivos em img/<slug>.webp e mude imgExt para 'webp' (e aumente v).
window.CARDAPIO = {
  id: 'papelaria',
  v: 1,
  imgExt: 'svg',
  nome: 'Papel Exemplo',
  subtitulo: 'Papelaria & Escritório',
  subtituloLoja: 'Papelaria & Escritório',
  logo: '',
  whatsapp: '5562994024674',
  whatsappFormatado: '(62) 99402-4674',
  saudacao: 'Olá, equipe {loja}! Segue meu pedido feito pelo catálogo digital:',
  hero: 'hero',
  faixa: [
    'mochila-executiva-escolar',
    'kit-escolar-completo',
    'caderno-inteligente-a5',
    'resma-sulfite-a4-500',
    'kit-brush-pen-24',
    'agenda-executiva-anual',
    'grampeador-mesa-metalico',
    'kit-marca-texto-pastel',
    'kit-cartucho-tinta',
    'estojo-box-organizador',
    'pasta-sanfonada-12',
    'suporte-articulado-notebook'
  ],
  cores: {
    creme: '#F7F6F2',          // Papel off-white editorial
    chocolate: '#1A2E44',      // Azul-tinteiro institucional (rodapé, botões escuros)
    destaque: '#1E3A5F',       // Azul nanquim (títulos e destaques)
    acento: '#C85A32',         // Terracota lápis-cedro (acentos e foco)
    tinta: '#1E293B',          // Grafite escuro para corpo
    suave: '#FFFFFF',          // Texto sobre fundos escuros
    titulo: '#1E3A5F',         // Títulos dos produtos
    tituloVitrine: '#1E3A5F',  // Título da vitrine
    verde: '#167A4B'           // Verde confirmação / WhatsApp / Pix
  },
  textos: {
    aviso: [
      'Prévia comercial · produtos, códigos e preços ilustrativos.',
      'Pedidos de teste vão para (62) 99402-4674 · nada é cobrado.'
    ],
    avisoLoja: [
      'Prévia comercial para {loja} · preços ilustrativos.',
      'Pedidos de teste enviados para o WhatsApp (62) 99402-4674.'
    ],
    vitrine: 'Cinco linhas essenciais em pronta entrega para estudantes, escritórios, escolas e criativos. Toque em qualquer linha para configurar e pedir.',
    frase: 'Material escolar, escritório e papelaria criativa com pedido rápido.',
    fraseSub: 'Monte sua lista de compras ou orçamento B2B com variações, cupom, agendamento, boleto a prazo e envio estruturado para o WhatsApp da papelaria.',
    rodape: 'Tudo para estudar, trabalhar e criar em um só catálogo.'
  },
  convite: {
    titulo: 'Gostou desta prévia para sua papelaria?',
    tituloLoja: 'Gostou desta prévia para {loja}?',
    texto: 'No sistema definitivo entram sua tabela real de preços e códigos, chave Pix própria, condições para empresas/escolas, domínio próprio e painel sincronizado em nuvem.',
    botao: 'Falar no WhatsApp (62) 99402-4674',
    mensagem: 'Olá! Testei a prévia do catálogo digital de papelaria (Papel Exemplo) e gostaria de conversar sobre um igual para a minha loja.',
    mensagemLoja: 'Olá! Testei a prévia do catálogo digital para {loja} e gostaria de conversar sobre um igual para a minha loja.'
  },
  instagram: {
    usuario: '',
    url: '',
    dica: ''
  },
  infos: [
    ['Atendimento varejo e empresas', 'Segunda a sexta, das 08:00 às 18:00. Sábado, das 08:00 às 12:30. Domingo fechado.'],
    ['Entrega e retirada', 'Retirada no balcão em até 2 horas úteis ou entrega programada na região. Frete grátis acima de R$ 250,00.'],
    ['Pagamento facilitado', 'Pix com QR Code na hora, cartão na entrega/retirada, dinheiro com troco, boleto bancário a prazo para escolas e empresas ou simulação de cartão pelo catálogo.'],
    ['Pedidos no WhatsApp', 'Ao finalizar, o resumo estruturado com códigos, quantidades, variações e código do pedido vai direto para (62) 99402-4674.']
  ],
  regras: [
    ['Preços e códigos de prévia', 'Os produtos, códigos (Cód.) e valores exibidos são ilustrativos para validação visual e de fluxo de compras.'],
    ['Pedido mínimo para entrega', 'Entrega a partir de R$ 50,00. Para pedidos abaixo desse valor, a retirada na loja está sempre disponível sem mínimo.'],
    ['Frete grátis e cupons', 'Entrega grátis automática em pedidos a partir de R$ 250,00. Cupons desta prévia: VOLTA10 (10% acima de R$ 150) e ESCRITORIO25 (R$ 25 acima de R$ 280).'],
    ['Horário de agendamento', 'Agendamentos seguem o expediente comercial: seg–sex 08:00–18:00 e sábado 08:00–12:30.'],
    ['Boleto bancário a prazo', 'Escolha o prazo em dias (7, 14, 21, 28 ou 30) ou uma data de vencimento. O pedido entra como pré-venda e o boleto é enviado após a aprovação da papelaria.'],
    ['Pedidos nesta prévia', 'Nesta prévia, os pedidos ficam salvos neste navegador para você testar o fechamento e o acompanhamento na prática.']
  ],
  loja: {
    pausada: false,
    avisoPausa: '',
    dicaCupom: 'Teste os cupons da prévia: VOLTA10 (10% acima de R$ 150) ou ESCRITORIO25 (R$ 25 acima de R$ 280).',
    empresa: {
      nome: 'Papel Exemplo',
      cnpj: '',
      endereco: 'Goiânia / GO · WhatsApp (62) 99402-4674'
    },
    pix: {
      chave: '62994024674',
      nome: 'PAPEL EXEMPLO',
      cidade: 'GOIANIA'
    },
    horario: {
      dias: [1, 2, 3, 4, 5, 6],
      abre: '08:00',
      fecha: '18:00',
      porDia: {
        1: ['08:00', '18:00'],
        2: ['08:00', '18:00'],
        3: ['08:00', '18:00'],
        4: ['08:00', '18:00'],
        5: ['08:00', '18:00'],
        6: ['08:00', '12:30']
      },
      intervalo: 30,
      preparoMin: 60,
      diasParaFrente: 10,
      fechado: ['12-25', '01-01']
    },
    retirada: {
      tempo: 'Pronto em ~2h úteis',
      endereco: 'Balcão Papel Exemplo — endereço confirmado no WhatsApp (62) 99402-4674'
    },
    entrega: {
      tempo: 'Entrega em até 24h úteis',
      minimo: 50,
      gratisAcima: 250,
      bairros: [
        ['Centro', 10],
        ['Setor Bueno', 12],
        ['Setor Marista', 12],
        ['Setor Oeste', 12],
        ['Jardim Goiás', 14],
        ['Jardim América', 14],
        ['Setor Pedro Ludovico', 14],
        ['Setor Coimbra', 14],
        ['Setor Campinas', 16],
        ['Alphaville / Condomínios', 22],
        ['Região Metropolitana', 26],
        ['Outro bairro / a combinar', 20]
      ]
    },
    cupons: [
      { codigo: 'VOLTA10', tipo: 'pct', valor: 10, minimo: 150, texto: '10% de desconto' },
      { codigo: 'ESCRITORIO25', tipo: 'valor', valor: 25, minimo: 280, texto: 'R$ 25,00 de desconto' }
    ],
    boleto: {
      ativo: true,
      prazos: [7, 14, 21, 28, 30],
      minimo: 0,
      exigirCnpj: false
    },
    aval: null
  },
  telas: [
    {
      id: 'escolar',
      nome: 'Escolar',
      palavra: 'ESCOLAR',
      itens: [
        {
          id: 'kit-escolar-completo',
          img: 'kit-escolar-completo',
          nome: 'Kit Material Escolar Completo',
          rotulo: 'Kit Escolar',
          tam: 'Cód. 1012',
          preco: 189.90,
          precoDe: 219.90,
          fundo: '#EEF3F8',
          destaque: true,
          desc: 'Cód. 1012 · Conjunto completo para o ano letivo com cadernos, lápis de cor, canetas, tesoura, cola, borracha e apontador em embalagem organizada.',
          opcoes: [
            {
              nome: 'Ciclo escolar',
              min: 1,
              max: 1,
              itens: [
                ['Fundamental I', 0],
                ['Fundamental II', 35.00],
                ['Ensino Médio', 55.00]
              ]
            }
          ]
        },
        {
          id: 'mochila-executiva-escolar',
          img: 'mochila-executiva-escolar',
          nome: 'Mochila Escolar e Notebook 28L',
          rotulo: 'Mochila 28L',
          tam: 'Cód. 1024',
          preco: 159.90,
          fundo: '#EEF3F8',
          selo: 'Novidade',
          desc: 'Cód. 1024 · Mochila resistente em poliéster impermeável com compartimento acolchoado para notebook até 15,6", bolsos laterais e alças ergonômicas.',
          opcoes: [
            {
              nome: 'Cor',
              min: 1,
              max: 1,
              itens: [
                ['Azul-marinho', 0],
                ['Preto', 0],
                ['Cinza grafite', 0]
              ]
            }
          ]
        },
        {
          id: 'estojo-box-organizador',
          img: 'estojo-box-organizador',
          nome: 'Estojo Box Organizador 100 Pens',
          rotulo: 'Estojo Box',
          tam: 'Cód. 1038',
          preco: 54.90,
          fundo: '#EEF3F8',
          desc: 'Cód. 1038 · Estojo estruturado formato box com elásticos internos e amplo compartimento para canetas, marca-textos, régua e borracha.',
          opcoes: [
            {
              nome: 'Cor',
              min: 1,
              max: 1,
              itens: [
                ['Terracota', 0],
                ['Azul petróleo', 0],
                ['Bege areia', 0]
              ]
            }
          ]
        },
        {
          id: 'lapis-de-cor-24',
          img: 'lapis-de-cor-24',
          nome: 'Lápis de Cor Sextavado 24 Cores',
          rotulo: 'Lápis 24 Cores',
          tam: 'Cód. 1045',
          preco: 32.90,
          fundo: '#EEF3F8',
          desc: 'Cód. 1045 · Caixa com 24 lápis de cor pigmentados de ponta macia e resistente, ideal para desenhos escolares e pintura artística.',
          opcoes: [
            {
              nome: 'Quantidade de cores',
              min: 1,
              max: 1,
              itens: [
                ['12 cores', -12.00],
                ['24 cores', 0],
                ['36 cores', 18.00]
              ]
            }
          ]
        },
        {
          id: 'caderno-universitario-10m',
          img: 'caderno-universitario-10m',
          nome: 'Caderno Universitário Capa Dura 10 Matérias',
          rotulo: 'Caderno 10 Mat.',
          tam: 'Cód. 1059',
          preco: 39.90,
          fundo: '#EEF3F8',
          desc: 'Cód. 1059 · Caderno espiral capa dura com 160 folhas pautadas 56g/m², divisórias coloridas e bolsa plástica interna para provas e recados.',
          opcoes: [
            {
              nome: 'Matérias',
              min: 1,
              max: 1,
              itens: [
                ['1 matéria (80fl)', -16.00],
                ['10 matérias (160fl)', 0],
                ['15 matérias (240fl)', 14.00]
              ]
            }
          ]
        },
        {
          id: 'kit-geometria-compasso',
          img: 'kit-geometria-compasso',
          nome: 'Kit Geometria com Compasso e Réguas',
          rotulo: 'Kit Geometria',
          tam: 'Cód. 1071',
          preco: 28.90,
          fundo: '#EEF3F8',
          desc: 'Cód. 1071 · Conjunto completo com compasso metálico, transferidor, esquadros e régua 30cm em estojo rígido transparente.'
        }
      ]
    },
    {
      id: 'escritorio',
      nome: 'Escritório & Organização',
      palavra: 'ESCRITÓRIO',
      itens: [
        {
          id: 'resma-sulfite-a4-500',
          img: 'resma-sulfite-a4-500',
          nome: 'Papel Sulfite A4 75g/m² 500 Folhas',
          rotulo: 'Sulfite A4 500fl',
          tam: 'Cód. 2015',
          preco: 29.90,
          fundo: '#F2F0EC',
          destaque: true,
          desc: 'Cód. 2015 · Papel alcalino ultra branco A4 (210×297mm) para impressão jato de tinta e laser sem atolamento. Opção avulsa ou caixa fechada B2B.',
          opcoes: [
            {
              nome: 'Embalagem',
              min: 1,
              max: 1,
              itens: [
                ['1 resma (500fl)', 0],
                ['Caixa c/ 5 resmas', 110.00],
                ['Caixa c/ 10 resmas', 240.00]
              ]
            }
          ]
        },
        {
          id: 'grampeador-mesa-metalico',
          img: 'grampeador-mesa-metalico',
          nome: 'Grampeador de Mesa Metálico 25 Folhas',
          rotulo: 'Grampeador Metal',
          tam: 'Cód. 2028',
          preco: 44.90,
          fundo: '#F2F0EC',
          desc: 'Cód. 2028 · Grampeador de escritório com estrutura inteiriça em aço, base antiderrapante e capacidade para até 25 folhas 75g (grampos 26/6).'
        },
        {
          id: 'caixa-organizadora-tampa',
          img: 'caixa-organizadora-tampa',
          nome: 'Caixa Organizadora Empilhável com Tampa',
          rotulo: 'Caixa Organiz.',
          tam: 'Cód. 2041',
          preco: 48.90,
          fundo: '#F2F0EC',
          desc: 'Cód. 2041 · Caixa rígida com tampa e trava lateral para arquivar documentos, pastas, projetos ou materiais de escritório.',
          opcoes: [
            {
              nome: 'Capacidade',
              min: 1,
              max: 1,
              itens: [
                ['12 Litros', 0],
                ['22 Litros', 18.00],
                ['36 Litros', 36.00]
              ]
            }
          ]
        },
        {
          id: 'pasta-sanfonada-12',
          img: 'pasta-sanfonada-12',
          nome: 'Pasta Sanfonada A4 com 12 Divisórias',
          rotulo: 'Pasta Sanfonada',
          tam: 'Cód. 2056',
          preco: 36.90,
          fundo: '#F2F0EC',
          desc: 'Cód. 2056 · Pasta organizadora em polipropileno fosco com 12 divisórias, abas identificadoras e fecho em elástico resistente.'
        },
        {
          id: 'calculadora-mesa-12',
          img: 'calculadora-mesa-12',
          nome: 'Calculadora de Mesa 12 Dígitos',
          rotulo: 'Calculadora 12D',
          tam: 'Cód. 2069',
          preco: 52.90,
          fundo: '#F2F0EC',
          desc: 'Cód. 2069 · Visor amplo inclinado de 12 dígitos, teclas grandes de toque suave e alimentação dupla (solar e pilha).'
        },
        {
          id: 'kit-blocos-adesivos',
          img: 'kit-blocos-adesivos',
          nome: 'Kit Blocos Adesivos Reposicionáveis',
          rotulo: 'Blocos Adesivos',
          tam: 'Cód. 2084',
          preco: 24.90,
          precoDe: 29.90,
          fundo: '#F2F0EC',
          desc: 'Cód. 2084 · Conjunto com 4 blocos autoadesivos 76×76mm em cores suaves mais marcadores de página reposicionáveis.'
        }
      ]
    },
    {
      id: 'cadernos',
      nome: 'Cadernos & Agendas',
      palavra: 'CADERNOS',
      itens: [
        {
          id: 'caderno-inteligente-a5',
          img: 'caderno-inteligente-a5',
          nome: 'Caderno de Discos Reposicionável A5',
          rotulo: 'Caderno Discos',
          tam: 'Cód. 3011',
          preco: 94.90,
          fundo: '#F6EFEA',
          destaque: true,
          selo: 'Mais pedido',
          desc: 'Cód. 3011 · Capa rígida minimalista com discos reforçados que permitem tirar, reorganizar e adicionar folhas pautadas, pontilhadas ou lisas.',
          opcoes: [
            {
              nome: 'Formato',
              min: 1,
              max: 1,
              itens: [
                ['A5 (médio)', 0],
                ['Colegial (grande)', 25.00]
              ]
            },
            {
              nome: 'Cor da capa',
              min: 1,
              max: 1,
              itens: [
                ['Azul-marinho', 0],
                ['Terracota', 0],
                ['Off-white', 0]
              ]
            }
          ]
        },
        {
          id: 'agenda-executiva-anual',
          img: 'agenda-executiva-anual',
          nome: 'Agenda Executiva Diária Capa Dura',
          rotulo: 'Agenda Executiva',
          tam: 'Cód. 3027',
          preco: 64.90,
          fundo: '#F6EFEA',
          desc: 'Cód. 3027 · Visão 1 dia por página, marcador de cetim, papel creme 70g/m² e acabamento executivo em couro sintético texturizado.'
        },
        {
          id: 'planner-semanal-mesa',
          img: 'planner-semanal-mesa',
          nome: 'Planner Semanal de Mesa 52 Folhas',
          rotulo: 'Planner de Mesa',
          tam: 'Cód. 3039',
          preco: 34.90,
          fundo: '#F6EFEA',
          desc: 'Cód. 3039 · Bloco horizontal destacável (29×21cm) com visão da semana, lista de prioridades e espaço para notas rápidas.'
        },
        {
          id: 'caderno-pontilhado-bujo',
          img: 'caderno-pontilhado-bujo',
          nome: 'Caderno Pontilhado 90g/m² Costurado',
          rotulo: 'Pontilhado 90g',
          tam: 'Cód. 3052',
          preco: 58.90,
          fundo: '#F6EFEA',
          desc: 'Cód. 3052 · Caderno estilo bullet journal com 160 páginas pontilhadas em papel encorpado 90g/m² que não transfere tinta.'
        },
        {
          id: 'bloco-notas-bolso',
          img: 'bloco-notas-bolso',
          nome: 'Caderneta Executiva de Bolso com Elástico',
          rotulo: 'Caderneta Bolso',
          tam: 'Cód. 3064',
          preco: 26.90,
          fundo: '#F6EFEA',
          desc: 'Cód. 3064 · Formato compacto 9×14cm com fechamento em elástico, cantos arredondados e folhas lisas em papel pólen.'
        },
        {
          id: 'fichario-universitario-argolado',
          img: 'fichario-universitario-argolado',
          nome: 'Fichário Universitário 4 Argolas com Zíper',
          rotulo: 'Fichário 4 Arg.',
          tam: 'Cód. 3078',
          preco: 109.90,
          fundo: '#F6EFEA',
          desc: 'Cód. 3078 · Fichário estruturado com ferragem 4 argolas, fechamento em zíper, alça removível e refil inicial de 96 folhas.'
        }
      ]
    },
    {
      id: 'artes',
      nome: 'Artes & Lettering',
      palavra: 'ARTES',
      itens: [
        {
          id: 'kit-brush-pen-24',
          img: 'kit-brush-pen-24',
          nome: 'Kit Canetas Brush Pen Ponta Pincel 24 Cores',
          rotulo: 'Brush Pen 24',
          tam: 'Cód. 4014',
          preco: 79.90,
          precoDe: 94.90,
          fundo: '#F3EFF6',
          destaque: true,
          desc: 'Cód. 4014 · Estojo com 24 canetas ponta pincel flexível à base d’água, ideais para lettering, caligrafia moderna e ilustrações aquareláveis.'
        },
        {
          id: 'kit-marca-texto-pastel',
          img: 'kit-marca-texto-pastel',
          nome: 'Kit Marca-Texto Tons Pastel 6 Unidades',
          rotulo: 'Marca-Texto 6un',
          tam: 'Cód. 4029',
          preco: 29.90,
          fundo: '#F3EFF6',
          desc: 'Cód. 4029 · Ponta chanfrada firme para traço fino ou largo em 6 cores pastel suaves que não mancham o verso da folha.'
        },
        {
          id: 'conjunto-tinta-acrilica',
          img: 'conjunto-tinta-acrilica',
          nome: 'Conjunto Tinta Acrílica 12 Cores + Pincéis',
          rotulo: 'Kit Acrílica',
          tam: 'Cód. 4043',
          preco: 68.90,
          fundo: '#F3EFF6',
          desc: 'Cód. 4043 · Doze tubos de tinta acrílica de secagem rápida com 3 pincéis chatos e redondos de cerdas sintéticas.'
        },
        {
          id: 'bloco-papel-aquarela',
          img: 'bloco-papel-aquarela',
          nome: 'Bloco Papel Aquarela e Desenho A4 300g/m²',
          rotulo: 'Bloco Aquarela',
          tam: 'Cód. 4057',
          preco: 42.90,
          fundo: '#F3EFF6',
          desc: 'Cód. 4057 · Bloco com 12 folhas texturizadas de alta gramatura (300g/m²), livre de ácido, ideal para técnicas úmidas e nanquim.'
        },
        {
          id: 'kit-washi-tape',
          img: 'kit-washi-tape',
          nome: 'Kit Fitas Washi Tape Decorativas 10 Rolos',
          rotulo: 'Washi Tape 10un',
          tam: 'Cód. 4068',
          preco: 34.90,
          fundo: '#F3EFF6',
          desc: 'Cód. 4068 · Fitas adesivas de papel japonês em tons neutros, geométricos e botânicos para decorar planners, embalagens e cadernos.'
        },
        {
          id: 'caneta-fineliner-12',
          img: 'caneta-fineliner-12',
          nome: 'Canetas Hidrográficas Fineliner 0.4mm 12 Cores',
          rotulo: 'Fineliner 12',
          tam: 'Cód. 4082',
          preco: 46.90,
          fundo: '#F3EFF6',
          desc: 'Cód. 4082 · Ponta ultrafina 0.4mm com reforço metálico para contornos precisos, uso com régua e anotações detalhadas.'
        }
      ]
    },
    {
      id: 'informatica',
      nome: 'Informática & Impressão',
      palavra: 'SUPRIMENTOS',
      itens: [
        {
          id: 'kit-cartucho-tinta',
          img: 'kit-cartucho-tinta',
          nome: 'Kit Garrafas de Tinta Impressora 4 Cores',
          rotulo: 'Tinta 4 Cores',
          tam: 'Cód. 5016',
          preco: 139.90,
          fundo: '#EDF2F4',
          destaque: true,
          desc: 'Cód. 5016 · Kit econômico com frascos Preto, Ciano, Magenta e Amarelo de alto rendimento para impressoras tanque de tinta.',
          opcoes: [
            {
              nome: 'Versão',
              min: 1,
              max: 1,
              itens: [
                ['Corante (uso geral)', 0],
                ['Pigmentada (alta nitidez)', 35.00]
              ]
            }
          ]
        },
        {
          id: 'papel-fotografico-glossy',
          img: 'papel-fotografico-glossy',
          nome: 'Papel Fotográfico Glossy A4 180g 50 Folhas',
          rotulo: 'Foto Glossy 50fl',
          tam: 'Cód. 5029',
          preco: 38.90,
          fundo: '#EDF2F4',
          desc: 'Cód. 5029 · Acabamento brilhante de secagem instantânea e resistência à água para fotos, convites, capas e materiais gráficos.'
        },
        {
          id: 'mouse-sem-fio-ergonomico',
          img: 'mouse-sem-fio-ergonomico',
          nome: 'Mouse Sem Fio Ergonômico Silencioso',
          rotulo: 'Mouse Sem Fio',
          tam: 'Cód. 5044',
          preco: 59.90,
          fundo: '#EDF2F4',
          desc: 'Cód. 5044 · Conexão 2.4GHz com receptor USB nano, cliques silenciosos e ajuste de DPI para escritório e home office.'
        },
        {
          id: 'suporte-articulado-notebook',
          img: 'suporte-articulado-notebook',
          nome: 'Suporte Dobrável em Alumínio para Notebook',
          rotulo: 'Suporte Notebook',
          tam: 'Cód. 5058',
          preco: 74.90,
          precoDe: 89.90,
          fundo: '#EDF2F4',
          desc: 'Cód. 5058 · Estrutura ergonômica leve em alumínio anodizado com 6 níveis de altura e almofadas de silicone antiderrapante.'
        },
        {
          id: 'pen-drive-64gb',
          img: 'pen-drive-64gb',
          nome: 'Pen Drive 64GB USB 3.2 Metálico',
          rotulo: 'Pen Drive 64GB',
          tam: 'Cód. 5073',
          preco: 49.90,
          fundo: '#EDF2F4',
          desc: 'Cód. 5073 · Corpo compacto em metal resistente com alta velocidade de leitura para backups, apresentações e trabalhos escolares.',
          opcoes: [
            {
              nome: 'Capacidade',
              min: 1,
              max: 1,
              itens: [
                ['32GB', -12.00],
                ['64GB', 0],
                ['128GB', 30.00]
              ]
            }
          ]
        },
        {
          id: 'bobina-etiquetas-adesivas',
          img: 'bobina-etiquetas-adesivas',
          nome: 'Kit Etiquetas Adesivas Brancas A4 (100fl)',
          rotulo: 'Etiquetas A4',
          tam: 'Cód. 5087',
          preco: 56.90,
          fundo: '#EDF2F4',
          desc: 'Cód. 5087 · Folhas adesivas foscas compatíveis com laser e jato de tinta para identificação de produtos, pastas e envios.'
        }
      ]
    }
  ]
};
