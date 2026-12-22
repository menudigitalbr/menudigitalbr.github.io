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
    texto: 'Mais de {itens} itens de limpeza, higiene, descartáveis e manutenção para empresas, condomínios e casas. Há mais de 20 anos no mercado.',
    busca: 'Detergente, papel toalha, código…',
    fotos: ['../img/balde-mop-360.webp', '../img/espuma-limpadora-azulim.webp', '../img/papel-higienico-rolao-start.webp']
  },
  rapidas: ['toalha', 'higienico', 'saco-lixo', 'desinfetante', 'detergente-louca', 'alcool', 'agua-sanitaria', 'copo-desc', 'sabonete-liq-prof', 'mop', 'microfibra'],
  apelidos: { higienico: 'Papel higiênico', toalha: 'Papel toalha', 'detergente-louca': 'Detergente', 'sabonete-liq-prof': 'Sabonete líquido', microfibra: 'Panos de microfibra', mop: 'Mops' },
  ambientes: {
    titulo: 'Compre por ambiente',
    texto: 'Tudo o que cada espaço costuma precisar, em uma página só.',
    lista: [
      { id: 'banheiro', nome: 'Banheiro', icone: 'banheiro', texto: 'Papel, sabonete, odor e limpeza pesada', tipos: ['higienico', 'toalha', 'sabonete-liq-prof', 'desinfetante', 'banheiro', 'mictorio', 'odorizador', 'disp-toalha', 'disp-higienico', 'disp-sabonete', 'escova'] },
      { id: 'cozinha', nome: 'Cozinha', icone: 'panela', texto: 'Louça, gordura, panos e descartáveis', tipos: ['detergente-louca', 'desengordurante', 'esponja', 'palha-aco', 'metais', 'pano-prato', 'filme', 'saco-lixo', 'alcool', 'preparo'] },
      { id: 'escritorio', nome: 'Escritório', icone: 'cafe', texto: 'Copa, café, copos e limpeza leve', tipos: ['cafe', 'copo-desc', 'mexedor', 'guardanapo', 'toalha', 'multiuso', 'limpa-vidros', 'microfibra', 'odorizador', 'escritorio'] },
      { id: 'condominio', nome: 'Condomínio', icone: 'lixeira', texto: 'Áreas comuns, garagem e coleta', tipos: ['saco-lixo', 'coletor', 'vassoura', 'rodo', 'mop', 'desinfetante', 'desincrustante', 'cera', 'enceradeira', 'escada', 'eletrica'] },
      { id: 'lavanderia', nome: 'Lavanderia', icone: 'galao', texto: 'Roupas, enxoval e uniformes', tipos: ['sabao-po', 'sabao-liquido', 'amaciante', 'tira-manchas', 'agua-sanitaria', 'sabao-barra', 'banheiro-casa', 'balde'] }
    ]
  },
  redes: { mapa: 'https://maps.app.goo.gl/sm2DLDWBHyM3xEjUA', instagram: 'https://www.instagram.com/multcleandistribuidora/', facebook: 'https://www.facebook.com/muItcleandistribuidora/', email: 'multclean@hotmail.com' },
  exemploLista: ['10 detergente neutro 5L', '4 fardos papel toalha interfolhado', 'desinfetante lavanda 5L - 6', '2 saco de lixo 100L preto', '3 cx luva nitrílica M', '5 pano microfibra azul'],
  irma: { id: 'multseg', nome: 'MultSeg', url: '../multseg/', titulo: 'Precisa de luvas ou EPIs?', texto: 'Luvas, máscaras, toucas, botas e sinalização estão na MultSeg, do mesmo grupo.' },
  infos: [
    ['Atendimento', 'Segunda a sexta, das 08:00 às 18:00. Sábado, das 08:00 às 12:00. Domingo fechado.'],
    ['Entrega e retirada', 'Retirada na Rua João Mariano da Silva, Qd. 33, Lt. 7, Jundiaí, Anápolis, em até 2 horas úteis ou entrega programada em Anápolis e região. Entrega grátis acima de R$ 400,00.'],
    ['Pagamento', 'Pix, cartão na entrega ou retirada, dinheiro com troco ou boleto a prazo (sujeito a aprovação).'],
    ['Pedido no WhatsApp', 'O resumo com itens, códigos e quantidades vai direto para (62) 99564-1055.']
  ],
  regras: [
    ['Preços em atualização', 'Os preços desta prévia vêm do cadastro atual da loja e ainda serão conferidos. O valor final é confirmado pela equipe.'],
    ['Itens sem preço', 'Produtos com “preço a confirmar” entram no pedido normalmente. A loja informa o valor antes de cobrar.'],
    ['Pedido mínimo para entrega', 'Entrega a partir de R$ 80,00. Retirada no balcão sem mínimo.'],
    ['Boleto a prazo', 'Escolha 7, 14, 21, 28 ou 30 dias, ou uma data de vencimento. O boleto é enviado depois da aprovação.'],
    ['Uma empresa, um pedido', 'MultClean e MultSeg são do mesmo grupo, mas cada uma recebe o próprio pedido.'],
    ['Pedidos nesta prévia', 'Os pedidos de teste ficam salvos só neste aparelho.']
  ],
  loja: {
    pausada: false,
    avisoPausa: '',
    dicaCupom: 'Cupons de teste: BEMVINDO10 (10% acima de R$ 200) ou CLEAN25 (R$ 25 acima de R$ 350).',
    empresa: { nome: 'MultClean Distribuidora', cnpj: '', endereco: 'Rua João Mariano da Silva, Qd. 33, Lt. 7, Jundiaí, Anápolis/GO · WhatsApp (62) 99564-1055' },
    pix: { chave: '62995641055', nome: 'MULTCLEAN DISTRIBUIDORA', cidade: 'ANAPOLIS' },      // ilustrativo até a loja passar a chave oficial
    horario: {
      dias: [1, 2, 3, 4, 5, 6], abre: '08:00', fecha: '18:00',
      porDia: { 1: ['08:00', '18:00'], 2: ['08:00', '18:00'], 3: ['08:00', '18:00'], 4: ['08:00', '18:00'], 5: ['08:00', '18:00'], 6: ['08:00', '12:00'] },
      intervalo: 30, preparoMin: 60, diasParaFrente: 10, fechado: ['12-25', '01-01']
    },
    retirada: { tempo: 'Pronto em ~2h úteis', endereco: 'Rua João Mariano da Silva, Qd. 33, Lt. 7, JK Nova Capital, Jundiaí, Anápolis/GO, 75114-300' },
    entrega: {
      tempo: 'Entrega em até 24h úteis', minimo: 80, gratisAcima: 400,
      bairros: [['Jundiaí', 10], ['Centro', 10], ['Cidade Jardim', 12], ['Maracanã', 12], ['Bairro de Lourdes', 15], ['Vila Jaiara', 18], ['Recanto do Sol', 18], ['DAIA', 25], ['Outro bairro / a combinar', 20]]      // valores de exemplo até a loja informar
    },
    cupons: [
      { codigo: 'BEMVINDO10', tipo: 'pct', valor: 10, minimo: 200, texto: '10% de desconto' },
      { codigo: 'CLEAN25', tipo: 'valor', valor: 25, minimo: 350, texto: 'R$ 25,00 de desconto' }
    ],
    boleto: { ativo: true, prazos: [7, 14, 21, 28, 30], minimo: 0, exigirCnpj: false },
    aval: null
  }
};
