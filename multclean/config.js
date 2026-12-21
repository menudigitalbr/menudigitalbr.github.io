// Configuração do Menu Digital MultClean — Modelo Premium Sóbrio
// Para trocar as imagens pelas versões finais do Nano Banana em WebP,
// salve os arquivos em img/<slug>.webp e mude imgExt para 'webp' (ou aumente v).
window.CARDAPIO = {
  id: 'multclean',
  v: 2,
  imgExt: 'webp',
  nome: 'MultClean',
  subtitulo: 'Distribuidora de Limpeza',
  subtituloLoja: 'Distribuidora de Limpeza',
  logo: 'img/logo-multclean.png',
  whatsapp: '5562995641055',
  whatsappFormatado: '(62) 99564-1055',
  saudacao: 'Olá, equipe {loja}! Segue meu pedido feito pelo catálogo digital:',
  hero: 'hero',
  faixa: [
    'balde-mop-360',
    'kit-promocional-1-bralimpia',
    'cloro-triaction-aquapool',
    'luva-procedimento-descarpack',
    'papel-higienico-rolao-start',
    'enceradeira-industrial-cl-plus',
    'balde-espremedor-doblo',
    'dispenser-sabonete-espuma',
    'balde-mop-urban-inox',
    'tira-manchas-tuff',
    'pulverizador-tramontina',
    'cloro-pool-trat-genco'
  ],
  cores: {
    creme: '#F4F7FA',          // Fundo principal claro / gelo
    chocolate: '#0A154E',      // Azul-marinho institucional (rodapé, botões escuros)
    destaque: '#0D1E78',       // Azul-marinho da marca (títulos e destaques)
    acento: '#009FE3',         // Azul ciano da logo MultClean
    tinta: '#142038',          // Tinta escura para corpo
    suave: '#FFFFFF',          // Texto sobre fundos escuros
    titulo: '#0D1E78',         // Títulos dos produtos
    tituloVitrine: '#0D1E78',  // Título da vitrine
    verde: '#167A4B'           // Verde confirmação / WhatsApp / Pix
  },
  textos: {
    aviso: [
      'Prévia comercial · preços e condições ilustrativos.',
      'Pedidos de teste vão para (62) 99564-1055 · nada é cobrado.'
    ],
    avisoLoja: [
      'Prévia comercial para {loja} · preços ilustrativos.',
      'Pedidos enviados para o WhatsApp (62) 99564-1055.'
    ],
    vitrine: 'Cinco linhas essenciais em pronta entrega para residências, condomínios, empresas, clínicas e piscinas. Toque em qualquer linha para configurar e pedir.',
    frase: 'Higiene profissional com agilidade na entrega e atendimento direto.',
    fraseSub: 'Monte seu orçamento ou pedido completo com variações, cupom, agendamento e envio estruturado para o WhatsApp da distribuidora.',
    rodape: 'Soluções completas em limpeza, EPIs e tratamento de água.'
  },
  convite: {
    titulo: 'Gostou desta prévia para a MultClean?',
    tituloLoja: 'Gostou desta prévia para {loja}?',
    texto: 'No sistema definitivo entram sua tabela de preços oficial, condições B2B, chave Pix própria, domínio próprio e gestão de pedidos com sincronização em nuvem.',
    botao: 'Falar no WhatsApp (62) 99564-1055',
    mensagem: 'Olá! Testei a prévia do catálogo digital da MultClean e gostaria de conversar sobre os próximos passos.',
    mensagemLoja: 'Olá! Testei a prévia do catálogo digital da {loja} e gostaria de conversar sobre os próximos passos.'
  },
  instagram: {
    usuario: '',
    url: '',
    dica: ''
  },
  infos: [
    ['Atendimento B2B e varejo', 'Segunda a sexta, das 08:00 às 18:00. Sábado, das 08:00 às 12:00. Domingo fechado.'],
    ['Entrega e retirada', 'Retirada no balcão em até 2 horas úteis ou entrega programada na região. Frete grátis acima de R$ 400,00.'],
    ['Pagamento facilitado', 'Pix com QR Code na hora, cartão na entrega/retirada, dinheiro com troco, boleto bancário a prazo (sujeito a aprovação) ou simulação de cartão pelo catálogo.'],
    ['Pedidos no WhatsApp', 'Ao finalizar, o resumo estruturado com itens, variações e código do pedido vai direto para (62) 99564-1055.']
  ],
  regras: [
    ['Preços e códigos de prévia', 'Os códigos (Cód.) e nomes são reais do catálogo MultClean; os preços exibidos são ilustrativos para validação visual e de fluxo.'],
    ['Pedido mínimo para entrega', 'Entrega a partir de R$ 80,00. Para pedidos abaixo desse valor, a retirada no balcão está sempre disponível sem mínimo.'],
    ['Frete grátis e cupons', 'Entrega grátis automática em pedidos a partir de R$ 400,00. Cupons desta prévia: BEMVINDO10 (10% acima de R$ 200) e CLEAN25 (R$ 25 acima de R$ 350).'],
    ['Horário de agendamento', 'Agendamentos seguem o expediente comercial: seg–sex 08:00–18:00 e sábado 08:00–12:00.'],
    ['Boleto bancário a prazo', 'Escolha o prazo em dias (7, 14, 21, 28 ou 30) ou uma data de vencimento. O pedido entra como pré-venda e o boleto é enviado após a aprovação da MultClean.'],
    ['Pedidos nesta prévia', 'Nesta prévia, os pedidos ficam salvos neste navegador para você testar o fechamento e o acompanhamento na prática.']
  ],
  loja: {
    pausada: false,
    avisoPausa: '',
    dicaCupom: 'Teste os cupons da prévia: BEMVINDO10 (10% acima de R$ 200) ou CLEAN25 (R$ 25 acima de R$ 350).',
    empresa: {
      nome: 'MultClean Distribuidora',
      cnpj: '',
      endereco: 'Goiânia / GO · WhatsApp (62) 99564-1055'
    },
    pix: {
      chave: '62995641055',
      nome: 'MULTCLEAN DISTRIBUIDORA',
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
        6: ['08:00', '12:00']
      },
      intervalo: 30,
      preparoMin: 60,
      diasParaFrente: 10,
      fechado: ['12-25', '01-01']   // MM-DD: Natal e Ano-Novo
    },
    retirada: {
      tempo: 'Pronto em ~2h úteis',
      endereco: 'Balcão MultClean Distribuidora — consulte o endereço confirmado no WhatsApp (62) 99564-1055'
    },
    entrega: {
      tempo: 'Entrega em até 24h úteis',
      minimo: 80,
      gratisAcima: 400,
      bairros: [
        ['Setor Bueno', 15],
        ['Setor Marista', 15],
        ['Setor Oeste', 15],
        ['Setor Central', 15],
        ['Setor Pedro Ludovico', 18],
        ['Jardim Goiás', 18],
        ['Jardim América', 18],
        ['Setor Campinas', 20],
        ['Setor Coimbra', 18],
        ['Alphaville Flamboyant', 28],
        ['Aparecida de Goiânia (região)', 30],
        ['Outro bairro / a combinar', 25]
      ]
    },
    cupons: [
      { codigo: 'BEMVINDO10', tipo: 'pct', valor: 10, minimo: 200, texto: '10% de desconto' },
      { codigo: 'CLEAN25', tipo: 'valor', valor: 25, minimo: 350, texto: 'R$ 25,00 de desconto' }
    ],
    // Boleto bancário: prazos rápidos (dias), valor mínimo (0 = sem mínimo) e se exige CNPJ/CPF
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
      id: 'domestica',
      nome: 'Limpeza Doméstica',
      palavra: 'DOMÉSTICA',
      itens: [
        {
          id: 'balde-mop-360',
          img: 'balde-mop-360',
          nome: 'Balde Mop 360° Bompack',
          rotulo: 'Balde Mop 360°',
          tam: 'Cód. 37208',
          preco: 119.90,
          fundo: '#EEF4F9',
          destaque: true,
          desc: 'Cód. 37208 · Balde Mop giratório 360° Bompack com cesto centrífugo, cabo extensível e refil de microfibra. Praticidade e eficiência no dia a dia.'
        },
        {
          id: 'balde-mop-urban-inox',
          img: 'balde-mop-urban-inox',
          nome: 'Balde Mop Urban Inox Perfect Pro',
          rotulo: 'Mop Urban Inox',
          tam: 'Cód. 58251',
          preco: 169.90,
          fundo: '#EEF4F9',
          selo: 'Linha Pro',
          desc: 'Cód. 58251 · Conjunto Mop giratório Urban com cesto em aço inox de alta durabilidade, ideal para limpeza pesada residencial e escritórios.'
        },
        {
          id: 'sabao-po-tuff-cartucho',
          img: 'sabao-po-tuff-cartucho',
          nome: 'Sabão em Pó Tuff Cartucho',
          rotulo: 'Sabão Pó Tuff',
          tam: 'Cód. 55868',
          preco: 14.90,
          fundo: '#EEF4F9',
          desc: 'Cód. 55868 · Detergente em pó Tuff com ação profunda para roupas brancas e coloridas. Escolha a embalagem desejada.',
          opcoes: [
            {
              nome: 'Embalagem',
              min: 1,
              max: 1,
              itens: [
                ['800g', 0],
                ['1,6kg', 11.00]
              ]
            }
          ]
        },
        {
          id: 'tira-manchas-tuff',
          img: 'tira-manchas-tuff',
          nome: 'Tira Manchas Tuff Oxigênio Ativo 450g',
          rotulo: 'Tira Manchas Tuff',
          tam: 'Cód. 20109',
          preco: 18.90,
          fundo: '#EEF4F9',
          desc: 'Cód. 20109 · Tira manchas em pó com oxigênio ativo 450g. Remove sujeiras difíceis sem danificar o tecido.',
          opcoes: [
            {
              nome: 'Versão',
              min: 1,
              max: 1,
              itens: [
                ['Multiuso', 0],
                ['Branqueador', 0]
              ]
            }
          ]
        },
        {
          id: 'esponja-magica-azulim',
          img: 'esponja-magica-azulim',
          nome: 'Esponja Mágica Azulim 2un',
          rotulo: 'Esponja Mágica',
          tam: 'Cód. 37001',
          preco: 12.90,
          fundo: '#EEF4F9',
          desc: 'Cód. 37001 · Embalagem com 2 esponjas de melamina Azulim. Limpeza eficiente apenas com água em paredes, rodapés e superfícies lisas.'
        },
        {
          id: 'espuma-limpadora-azulim',
          img: 'espuma-limpadora-azulim',
          nome: 'Espuma Limpadora Instantânea Azulim 300ml',
          rotulo: 'Espuma Limpadora',
          tam: 'Cód. 55484',
          preco: 21.90,
          precoDe: 25.90,
          fundo: '#EEF4F9',
          desc: 'Cód. 55484 · Aerossol de espuma limpadora instantânea 300ml para estofados, plásticos, painéis, couro sintético e tecidos.'
        }
      ]
    },
    {
      id: 'profissional',
      nome: 'Limpeza Profissional',
      palavra: 'PROFISSIONAL',
      itens: [
        {
          id: 'kit-promocional-1-bralimpia',
          img: 'kit-promocional-1-bralimpia',
          nome: 'Kit Promocional 1 Bralimpia',
          rotulo: 'Kit Bralimpia 1',
          tam: 'Cód. 49465',
          preco: 389.00,
          fundo: '#E9F0F6',
          destaque: true,
          desc: 'Cód. 49465 · Kit completo Bralimpia para limpeza profissional de alto rendimento em condomínios, hospitais, indústrias e comércios.'
        },
        {
          id: 'balde-espremedor-doblo',
          img: 'balde-espremedor-doblo',
          nome: 'Balde Espremedor Doblô 30L Bralimpia',
          rotulo: 'Balde Doblô 30L',
          tam: 'Cód. 5997',
          preco: 249.90,
          fundo: '#E9F0F6',
          desc: 'Cód. 5997 · Balde espremedor profissional Doblô 30L com sistema duplo de águas e rodízios reforçados para maior produtividade.'
        },
        {
          id: 'enceradeira-industrial-cl-plus',
          img: 'enceradeira-industrial-cl-plus',
          nome: 'Enceradeira Industrial CL Plus',
          rotulo: 'Enceradeira CL',
          tam: 'Cód. 37941',
          preco: 2890.00,
          fundo: '#E9F0F6',
          desc: 'Cód. 37941 · Lavadora e enceradeira industrial linha CL Plus para limpeza e polimento de pisos frios e áreas amplas.',
          opcoes: [
            {
              nome: 'Modelo / Voltagem',
              min: 1,
              max: 1,
              itens: [
                ['CL-350 110V', 0],
                ['CL-350 220V', 0],
                ['CL-400 220V', 290.00],
                ['CL-500 220V', 590.00]
              ]
            }
          ]
        },
        {
          id: 'disco-limpador-bettanin',
          img: 'disco-limpador-bettanin',
          nome: 'Disco Limpador Verde Bettanin',
          rotulo: 'Disco Verde',
          tam: 'Cód. 5741',
          preco: 32.90,
          fundo: '#E9F0F6',
          desc: 'Cód. 5741 · Disco abrasivo verde para limpeza leve a pesada em enceradeiras industriais. Selecione o diâmetro compatível.',
          opcoes: [
            {
              nome: 'Diâmetro',
              min: 1,
              max: 1,
              itens: [
                ['350mm', 0],
                ['410mm', 6.00],
                ['510mm', 12.00]
              ]
            }
          ]
        },
        {
          id: 'lixeira-pedal-bralimpia',
          img: 'lixeira-pedal-bralimpia',
          nome: 'Lixeira Plástica c/ Pedal Bralimpia',
          rotulo: 'Lixeira Pedal',
          tam: 'Cód. 54719',
          preco: 139.90,
          fundo: '#E9F0F6',
          desc: 'Cód. 54719 · Lixeira profissional em polipropileno com pedal frontal, tampa vedante e fácil higienização.',
          opcoes: [
            {
              nome: 'Capacidade',
              min: 1,
              max: 1,
              itens: [
                ['15L', 0],
                ['30L', 35.00],
                ['60L', 70.00]
              ]
            }
          ]
        },
        {
          id: 'pulverizador-tramontina',
          img: 'pulverizador-tramontina',
          nome: 'Pulverizador Compressão Prévia 1,5L',
          rotulo: 'Pulverizador 1,5L',
          tam: 'Cód. 59772',
          preco: 54.90,
          fundo: '#E9F0F6',
          desc: 'Cód. 59772 · Pulverizador manual de compressão prévia 1,5L Tramontina com bico regulável para aplicação uniforme de produtos.'
        }
      ]
    },
    {
      id: 'epis',
      nome: 'EPIs e Proteção',
      palavra: 'EPIs',
      itens: [
        {
          id: 'luva-latex-top-sanro',
          img: 'luva-latex-top-sanro',
          nome: 'Luva Látex Top Forrada Sanro',
          rotulo: 'Luva Látex Sanro',
          tam: 'Cód. 1589',
          preco: 11.90,
          fundo: '#EDF1F5',
          desc: 'Cód. 1589 · Luva de látex natural flocado (forrada) Sanro, ideal para higienização geral e proteção das mãos.',
          opcoes: [
            {
              nome: 'Tamanho',
              min: 1,
              max: 1,
              itens: [
                ['P', 0],
                ['M', 0],
                ['G', 0]
              ]
            },
            {
              nome: 'Cor',
              min: 1,
              max: 1,
              itens: [
                ['Amarela', 0],
                ['Verde', 0]
              ]
            }
          ]
        },
        {
          id: 'luva-procedimento-descarpack',
          img: 'luva-procedimento-descarpack',
          nome: 'Luva de Procedimento Látex c/ 100',
          rotulo: 'Luva c/ 100',
          tam: 'Cód. 36289',
          preco: 38.90,
          precoDe: 44.90,
          fundo: '#EDF1F5',
          destaque: true,
          desc: 'Cód. 36289 · Caixa com 100 luvas descartáveis de procedimento em látex Descarpack. Alta sensibilidade tátil.',
          opcoes: [
            {
              nome: 'Tamanho',
              min: 1,
              max: 1,
              itens: [
                ['P', 0],
                ['M', 0],
                ['G', 0]
              ]
            }
          ]
        },
        {
          id: 'respirador-dobravel-3m',
          img: 'respirador-dobravel-3m',
          nome: 'Respirador Dobrável 3M PFF-2',
          rotulo: 'Respirador 3M',
          tam: 'Cód. 9022',
          preco: 8.90,
          fundo: '#EDF1F5',
          desc: 'Cód. 9022 · Respirador dobrável descartável 3M classe PFF-2 para proteção respiratória contra poeiras, névoas e aerossóis.'
        },
        {
          id: 'mascara-tripla-belamask',
          img: 'mascara-tripla-belamask',
          nome: 'Máscara Tripla Descartável c/ 50',
          rotulo: 'Máscara c/ 50',
          tam: 'Cód. 58189',
          preco: 19.90,
          fundo: '#EDF1F5',
          desc: 'Cód. 58189 · Caixa com 50 máscaras cirúrgicas tripla camada com elástico e clipe nasal para clínicas, cozinhas e atendimento.'
        },
        {
          id: 'oculos-virtua-3m',
          img: 'oculos-virtua-3m',
          nome: 'Óculos de Proteção Virtua 3M',
          rotulo: 'Óculos Virtua 3M',
          tam: 'Cód. 26753',
          preco: 16.90,
          fundo: '#EDF1F5',
          desc: 'Cód. 26753 · Óculos de segurança leve e ergonômico 3M Virtua com lentes em policarbonato contra impactos e respingos.'
        },
        {
          id: 'touca-descartavel-descarpack',
          img: 'touca-descartavel-descarpack',
          nome: 'Touca Descartável Branca c/ 100',
          rotulo: 'Touca c/ 100',
          tam: 'Cód. 20699',
          preco: 17.90,
          fundo: '#EDF1F5',
          desc: 'Cód. 20699 · Pacote com 100 toucas sanfonadas descartáveis em TNT branco Descarpack para manipulação de alimentos e saúde.'
        }
      ]
    },
    {
      id: 'dispensers',
      nome: 'Descartáveis & Dispensers',
      palavra: 'DISPENSERS',
      itens: [
        {
          id: 'papel-higienico-rolao-start',
          img: 'papel-higienico-rolao-start',
          nome: 'Papel Higiênico Rolão Start 8x300m',
          rotulo: 'Rolão 8x300m',
          tam: 'Cód. 30851',
          preco: 89.90,
          fundo: '#EEF2F6',
          destaque: true,
          desc: 'Cód. 30851 · Fardo com 8 rolos de 300 metros cada. Alto rendimento e maciez para banheiros corporativos de grande circulação.'
        },
        {
          id: 'papel-toalha-interfolha-start',
          img: 'papel-toalha-interfolha-start',
          nome: 'Papel Toalha Interfolhas Start 2000fl',
          rotulo: 'Toalha 2000fl',
          tam: 'Cód. 25961',
          preco: 42.90,
          fundo: '#EEF2F6',
          desc: 'Cód. 25961 · Papel toalha interfolha 2 dobras Start, pacote econômico com 2.000 folhas de alta absorção.'
        },
        {
          id: 'dispenser-papel-higienico-rolao',
          img: 'dispenser-papel-higienico-rolao',
          nome: 'Dispenser Papel Higiênico Rolão',
          rotulo: 'Disp. Rolão',
          tam: 'Cód. 48737',
          preco: 49.90,
          fundo: '#EEF2F6',
          desc: 'Cód. 48737 · Dispenser de parede em ABS resistente com chave de segurança e visor frontal para rolos de 300m e 500m.'
        },
        {
          id: 'dispenser-papel-toalha-interfolhado',
          img: 'dispenser-papel-toalha-interfolhado',
          nome: 'Dispenser Papel Toalha Interfolhado',
          rotulo: 'Disp. Interfolha',
          tam: 'Cód. 48738',
          preco: 46.90,
          fundo: '#EEF2F6',
          desc: 'Cód. 48738 · Suporte dosador folha a folha em plástico ABS para toalhas interfolhadas. Evita desperdício e protege do contato.'
        },
        {
          id: 'dispenser-sabonete-espuma',
          img: 'dispenser-sabonete-espuma',
          nome: 'Dispenser Sabonete Espuma 1L',
          rotulo: 'Disp. Sabonete',
          tam: 'Cód. 48739',
          preco: 58.90,
          precoDe: 68.90,
          fundo: '#EEF2F6',
          desc: 'Cód. 48739 · Saboneteira de parede 1 litro com válvula para sabonete espuma, acabamento limpo e reservatório fácil de reabastecer.'
        },
        {
          id: 'dispenser-papel-toalha-bobina',
          img: 'dispenser-papel-toalha-bobina',
          nome: 'Dispenser Papel Toalha Bobina Auto',
          rotulo: 'Disp. Bobina',
          tam: 'Cód. 27577',
          preco: 129.90,
          fundo: '#EEF2F6',
          desc: 'Cód. 27577 · Dispenser profissional para papel toalha em bobina com corte automático e alta capacidade para áreas de grande fluxo.'
        }
      ]
    },
    {
      id: 'agua',
      nome: 'Tratamento de Água',
      palavra: 'PISCINAS',
      itens: [
        {
          id: 'cloro-triaction-aquapool',
          img: 'cloro-triaction-aquapool',
          nome: 'Cloro Granulado Triaction Aquapool',
          rotulo: 'Cloro Triaction',
          tam: 'Cód. 54178',
          preco: 69.90,
          fundo: '#E8F3FA',
          destaque: true,
          desc: 'Cód. 54178 · Cloro granulado estabilizado tripla ação: desinfeta, previne algas e auxilia na clarificação da água da piscina.',
          opcoes: [
            {
              nome: 'Embalagem',
              min: 1,
              max: 1,
              itens: [
                ['1kg', 0],
                ['3,5kg', 115.00],
                ['10kg', 290.00]
              ]
            }
          ]
        },
        {
          id: 'cloro-pool-trat-genco',
          img: 'cloro-pool-trat-genco',
          nome: 'Cloro Pool-Trat Genco 10kg',
          rotulo: 'Pool-Trat 10kg',
          tam: 'Cód. 114',
          preco: 289.00,
          fundo: '#E8F3FA',
          desc: 'Cód. 114 · Balde 10kg de cloro granulado Genco Pool-Trat, tradicional para manutenção segura de piscinas residenciais e coletivas.'
        },
        {
          id: 'algicida-choque-aquapool',
          img: 'algicida-choque-aquapool',
          nome: 'Algicida Choque e Manutenção 1L',
          rotulo: 'Algicida 1L',
          tam: 'Cód. 57951',
          preco: 34.90,
          fundo: '#E8F3FA',
          desc: 'Cód. 57951 · Algicida Aquapool 1L de dupla ação para eliminação rápida de algas (choque) e prevenção semanal.'
        },
        {
          id: 'clarificante-aquapool',
          img: 'clarificante-aquapool',
          nome: 'Clarificante e Decantador Líquido 1L',
          rotulo: 'Clarificante 1L',
          tam: 'Cód. 54979',
          preco: 29.90,
          fundo: '#E8F3FA',
          desc: 'Cód. 54979 · Clarificante e floculante líquido Aquapool 1L. Recupera a cristalinidade da água turva em poucas horas.'
        },
        {
          id: 'clorador-flutuante-genco',
          img: 'clorador-flutuante-genco',
          nome: 'Clorador Flutuante III Genco',
          rotulo: 'Clorador Genco',
          tam: 'Cód. 9168',
          preco: 44.90,
          fundo: '#E8F3FA',
          desc: 'Cód. 9168 · Dosador flutuante Genco modelo III para tabletes de cloro, com regulagem de liberação contínua.'
        },
        {
          id: 'estojo-testes-aquapool',
          img: 'estojo-testes-aquapool',
          nome: 'Estojo de Testes Cloro e pH Aquapool',
          rotulo: 'Estojo Cloro/pH',
          tam: 'Cód. 58834',
          preco: 36.90,
          fundo: '#E8F3FA',
          desc: 'Cód. 58834 · Kit completo com comparador colorimétrico e reagentes para análise rápida de cloro livre e pH da piscina.'
        }
      ]
    }
  ]
};
