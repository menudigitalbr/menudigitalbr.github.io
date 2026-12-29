// Catálogo MultClean (Grupo Mult). Textos, cores e regras da loja. Os produtos vêm de ../dados/multclean.json.
window.CARDAPIO = {
  id: 'multclean',
  sigla: 'mc',
  nome: 'MultClean',
  subtitulo: 'Higiene e limpeza profissional',
  whatsapp: '5562995641055',
  whatsappFormatado: '(62) 99564-1055',
  saudacao: 'Olá, equipe {loja}! Segue meu pedido feito pelo catálogo digital:',
  aviso: 'Prévia: produtos e preços ainda serão atualizados pela loja. Nada é cobrado aqui.',
  abertura: {
    palavra: 'LIMPEZA',
    titulo: 'O que falta repor hoje?',
    texto: 'Mais de {itens} itens de limpeza, higiene, utensílios e cozinha para empresas, condomínios e casas. Há mais de 20 anos no mercado.',
    textoCel: 'Mais de {itens} itens para empresas, condomínios e casas.', // no celular, para as categorias aparecerem antes
    busca: 'Detergente, papel toalha, código…',
    fotos: ['../img/balde-mop-360.webp', '../img/espuma-limpadora-azulim.webp', '../img/papel-higienico-rolao-start.webp']
  },
  rapidas: ['toalha', 'higienico', 'saco-lixo', 'desinfetante', 'detergente-louca', 'alcool', 'agua-sanitaria', 'sabonete-liq-prof', 'multiuso', 'mop', 'microfibra'],
  apelidos: { higienico: 'Papel higiênico', toalha: 'Papel toalha', 'detergente-louca': 'Detergente', 'sabonete-liq-prof': 'Sabonete líquido', microfibra: 'Panos de microfibra', mop: 'Mops' },
  ambientes: {
    titulo: 'Compre por ambiente',
    texto: 'Tudo o que cada espaço costuma precisar, em uma página só.',
    lista: [
      { id: 'banheiro', nome: 'Banheiro', icone: 'banheiro', texto: 'Papel, sabonete, odor e limpeza pesada', tipos: ['higienico', 'toalha', 'sabonete-liq-prof', 'desinfetante', 'banheiro', 'mictorio', 'odorizador', 'disp-toalha', 'disp-higienico', 'disp-sabonete', 'escova'] },
      { id: 'cozinha', nome: 'Cozinha', icone: 'panela', texto: 'Louça, gordura, panos e lixo', tipos: ['detergente-louca', 'desengordurante', 'esponja', 'palha-aco', 'metais', 'pano-prato', 'guardanapo', 'saco-lixo', 'alcool', 'preparo'] },
      { id: 'escritorio', nome: 'Escritório', icone: 'cafe', texto: 'Copa, café e limpeza leve', tipos: ['cafe', 'disp-copos', 'guardanapo', 'toalha', 'multiuso', 'limpa-vidros', 'microfibra', 'odorizador', 'escritorio'] },
      { id: 'condominio', nome: 'Condomínio', icone: 'lixeira', texto: 'Áreas comuns, garagem e coleta', tipos: ['saco-lixo', 'coletor', 'vassoura', 'rodo', 'mop', 'desinfetante', 'desincrustante', 'cera', 'enceradeira', 'escada'] },
      { id: 'lavanderia', nome: 'Lavanderia', icone: 'galao', texto: 'Roupas, enxoval e uniformes', tipos: ['sabao-po', 'sabao-liquido', 'amaciante', 'tira-manchas', 'agua-sanitaria', 'sabao-barra', 'banheiro-casa', 'balde'] }
    ]
  },
  // tamanhos, diária e produtos que costumam ir junto: confirmados pela dona em 23/12/2026
  aluguel: {
    titulo: 'Aluguel de enceradeira', diaria: 80, volts: 220, foto: 'enceradeira-industrial-cl-plus',
    chamada: 'Para lavar, remover cera, encerar e polir pisos. Discos de 350 mm ou 510 mm, 220 V. Só retirada na loja.',
    tamanhos: [[350, 'Para ambientes menores'], [510, 'Para áreas grandes']],
    // resumo do contrato de locação da loja (recebido em 23/12/2026). Não tem caução
    notas: ['Ligue só em tomada 220 V. Queima do motor não tem garantia.', 'Retirada e devolução na loja, sem entrega.', 'Na retirada, você assina o contrato de aluguel. Leve um documento de identificação com foto.', 'A diária conta da retirada até a devolução. Dias a mais são cobrados.', 'Pagamento no Pix, cartão ou dinheiro. Não alugamos no boleto.', 'Quebra, perda ou roubo ficam por conta de quem aluga. Se der defeito, não abra a máquina: fale com a loja.', 'A loja confirma pelo WhatsApp se a máquina está livre na data.'],
    contrato: 'Na retirada da enceradeira, você assina o contrato de aluguel. Leve um documento de identificação com foto.',
    // quem aluga, no contrato impresso pelo painel (comum/contrato.js). Endereço da sede nova: confirmado pela dona em 23/12/2026
    locadora: { razao: 'MULTCLEAN DISTRIBUIDORA LTDA.', cnpj: '05.404.254/0001-99', telefone: '(62)3099-4021/ (62)9 9564-1055', endereco: 'Rua João Mariano da Silva, Qd. 33, Lt. 7, JK Nova Capital, Jundiaí, Anápolis - GO, 75114-300' },
    maquina: 'enceradeira industrial de {t} mm, 220 V',
    // códigos do Saurus, todos de 5 L: Pedrex, Mágico, limpa porcelanato, pós-obra, flotador e ceras
    juntos: ['1112', '250', '256', '255', '284', '249', '266', '508', '4765', '2009', '261', '260']
  },
  redes: { mapa: 'https://maps.app.goo.gl/sm2DLDWBHyM3xEjUA', instagram: 'https://www.instagram.com/multcleandistribuidora/', facebook: 'https://www.facebook.com/muItcleandistribuidora/', email: 'multclean@hotmail.com' },
  exemploLista: ['10 detergente neutro 5L', '4 fardos papel toalha interfolhado', 'desinfetante lavanda 5L - 6', '2 saco de lixo 100L preto', '3 cx luva nitrílica M', '5 pano microfibra azul'],
  irma: { id: 'multseg', nome: 'MultSeg', url: '../multseg/', titulo: 'Precisa de EPIs, descartáveis ou ferragens?', texto: 'Luvas, máscaras, botas, copos, embalagens, ferramentas, elétrica e hidráulica estão na MultSeg, do mesmo grupo.' },
  infos: [
    ['Atendimento', 'Segunda a sexta, das 08:00 às 18:00. Fechado aos sábados e domingos.'],
    ['Entrega e retirada', 'Retirada na Rua João Mariano da Silva, Qd. 33, Lt. 7, Jundiaí, Anápolis, em cerca de 2 horas, ou entrega em Anápolis e região. Entrega grátis a partir de R$ 100,00. Você também pode agendar a partir do dia seguinte, de manhã ou à tarde.'],
    ['Pagamento', 'Pix, cartão na entrega ou retirada, dinheiro ou boleto para empresas (sujeito à análise do CNPJ).'],
    ['Pedido no WhatsApp', 'Seu pedido chega pronto no WhatsApp da loja: (62) 99564-1055.']
  ],
  regras: [
    ['Preços em atualização', 'Os preços desta prévia vêm do cadastro atual da loja e ainda serão conferidos. O valor final é confirmado pela equipe.'],
    ['Itens sem preço', 'Produtos com “preço sob consulta” entram no pedido normalmente. A loja informa o valor antes de cobrar.'],
    ['Taxa de entrega', 'Grátis em Anápolis a partir de R$ 100,00. Abaixo disso, a taxa depende do bairro e aparece antes de você finalizar. Se o seu bairro ainda não tiver taxa, a loja confirma o valor antes de cobrar. Não há pedido mínimo.'],
    ['Boleto a prazo', 'Para empresas com CNPJ, com prazo conforme o valor da compra. Passa por análise do CNPJ e é enviado depois da aprovação da loja.'],
    ['Aluguel de enceradeira', 'R$ 80,00 por dia, com disco de 350 mm ou 510 mm, 220 V. Retirada e devolução na loja, com contrato assinado na retirada. A diária conta até a devolução, e dias a mais são cobrados. Pagamento no Pix, cartão ou dinheiro, sem boleto.'],
    ['Se faltar um produto', 'Antes de informar seus dados, você escolhe para cada produto do pedido: a loja manda um item similar, vai o substituto que você indicar ou o produto sai do pedido. Na troca, vale o preço do produto enviado: se custar mais, você paga a diferença. Se você já pagou no Pix, a loja devolve o valor dele.'],
    ['Nota fiscal', 'Ao preencher seus dados, marque “Quero nota fiscal” e informe o CPF ou CNPJ. A loja envia a nota pelo WhatsApp ou por e-mail depois que o pagamento é confirmado.'],
    ['Uma empresa, um pedido', 'MultClean e MultSeg são do mesmo grupo, mas cada uma recebe o próprio pedido.'],
    ['Pedidos nesta prévia', 'Os pedidos de teste ficam salvos só neste aparelho.']
  ],
  loja: {
    pausada: false,
    avisoPausa: '',
    dicaCupom: 'Cupons de teste: BEMVINDO10 (10% acima de R$ 200) ou CLEAN25 (R$ 25 acima de R$ 350).',
    empresa: { nome: 'MultClean Distribuidora', cnpj: '05.404.254/0001-99', endereco: 'Rua João Mariano da Silva, Qd. 33, Lt. 7, Jundiaí, Anápolis/GO · WhatsApp (62) 99564-1055' },
    // orçamento em PDF: validade em dias (confirmar com a Anna)
    orcamento: { ie: '103572830', dias: 7, frete: 'A combinar', previa: 'Prévia para teste: preços ainda não confirmados pela loja.' }, // apagar previa no lançamento
    // chave informada pela dona em 22/12/2026 (a loja vai mudar de banco; o CNPJ não é chave). antigas = chaves que não valem mais, ignoradas se ainda estiverem salvas no aparelho
    pix: { chave: 'lucineiagmorais@hotmail.com', nome: 'MULTCLEAN DISTRIBUIDORA', cidade: 'ANAPOLIS', oficial: true, antigas: ['62995641055', '05404254000199'] },
    horario: {
      dias: [1, 2, 3, 4, 5], abre: '08:00', fecha: '18:00',
      porDia: { 1: ['08:00', '18:00'], 2: ['08:00', '18:00'], 3: ['08:00', '18:00'], 4: ['08:00', '18:00'], 5: ['08:00', '18:00'] },
      diasParaFrente: 10,      // agendamento a partir do dia seguinte, por período (manhã ou tarde)
      fechado: ['12-25', '01-01']
    },
    retirada: { tempo: 'Pronto em cerca de 2 horas', endereco: 'Rua João Mariano da Silva, Qd. 33, Lt. 7, JK Nova Capital, Jundiaí, Anápolis/GO, 75114-300' },
    entrega: {
      // taxa só em pedidos abaixo de R$ 100, pela distância até a loja: 5 km = 8, 10 km = 12, 15 km = 15 (dona, 22/12/2026). Sem pedido mínimo.
      // o cliente não vê distância: escolhe o bairro. Os demais bairros vêm de comum/endereco.js sem taxa, e a loja confirma o frete até preencher em Ajustes
      // rev: aumentar ao mudar estas regras aqui; o que foi salvo no painel com rev antiga é ignorado
      rev: 3, tempo: 'Chega até o próximo dia útil', minimo: 0, gratisAcima: 100,
      bairros: [['Jundiaí', 8], ['Centro', 8], ['Cidade Jardim', 8], ['Maracanã', 8], ['Bairro de Lourdes', 8], ['Vila Jaiara', 12], ['Recanto do Sol', 12], ['DAIA', 12]]      // distância de cada bairro estimada pelo mapa: a loja ainda vai conferir
    },
    cupons: [
      { codigo: 'BEMVINDO10', tipo: 'pct', valor: 10, minimo: 200, texto: '10% de desconto' },
      { codigo: 'CLEAN25', tipo: 'valor', valor: 25, minimo: 350, texto: 'R$ 25,00 de desconto' }
    ],
    // critérios da loja (22/12/2026): só CNPJ; faixas = [compra a partir de R$, prazo em dias]
    boleto: { ativo: true, soCnpj: true, faixas: [[250, 14], [300, 21], [450, 28]] },
    aval: null
  }
};
