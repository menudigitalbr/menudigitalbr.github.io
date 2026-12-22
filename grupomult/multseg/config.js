// Catálogo MultSeg (Grupo Mult). Textos, cores e regras da loja. Os produtos vêm de ../dados/multseg.json.
// Logo, WhatsApp, endereço e horário vêm de grupomult.carrd.co e do Google Maps da loja. Provisório até a loja confirmar: chave Pix e regras de entrega.
window.CARDAPIO = {
  id: 'multseg',
  sigla: 'ms',
  nome: 'MultSeg',
  subtitulo: 'Equipamentos de segurança e descartáveis',
  whatsapp: '556293322415',
  whatsappFormatado: '(62) 99332-2415',
  saudacao: 'Olá, equipe {loja}! Segue meu pedido feito pelo catálogo digital:',
  aviso: 'Prévia: produtos e preços ainda serão atualizados pela loja. Nada é cobrado aqui.',
  abertura: {
    palavra: 'PROTEÇÃO',
    titulo: 'Proteção para cada função da equipe',
    texto: 'Mais de {itens} itens entre luvas, máscaras, toucas, calçados, sinalização, copos e embalagens.',
    busca: 'Luva nitrílica M, bota 40…',
    fotos: ['../img/luva-latex-top-sanro.webp', '../img/respirador-dobravel-3m.webp', '../img/oculos-virtua-3m.webp']
  },
  rapidas: ['luva-nitrilica', 'luva-procedimento', 'luva-latex-limp', 'mascara', 'copo-desc', 'touca', 'sacola', 'botina', 'respirador', 'bota', 'sapato', 'oculos', 'avental'],
  apelidos: { 'luva-nitrilica': 'Luva nitrílica', 'luva-procedimento': 'Luva de látex', 'luva-latex-limp': 'Luva de limpeza', respirador: 'PFF2 e respiradores', sapato: 'Sapato antiderrapante', oculos: 'Óculos' },
  ambientes: {
    titulo: 'Compre por atividade',
    texto: 'O conjunto de proteção que cada trabalho costuma pedir. Confirme com o responsável pela segurança da sua empresa.',
    lista: [
      { id: 'limpeza', nome: 'Equipe de limpeza', icone: 'luva2', texto: 'Luvas reutilizáveis, botas e placas', tipos: ['luva-latex-limp', 'luva-nitrilica-limp', 'bota', 'sapato', 'avental', 'respirador', 'sinalizacao'] },
      { id: 'cozinha', nome: 'Cozinha e alimentos', icone: 'touca', texto: 'Touca, luva, avental e calçado', tipos: ['touca', 'luva-vinil', 'luva-plastica', 'luva-nitrilica', 'mascara', 'avental', 'sapato', 'filme'] },
      { id: 'delivery', nome: 'Lanchonete e delivery', icone: 'copo', texto: 'Copos, pratos, sacolas e embalagens', tipos: ['embalagem', 'copo-desc', 'prato-desc', 'sacola', 'filme', 'mexedor', 'luva-plastica', 'touca'] },
      { id: 'saude', nome: 'Clínica e saúde', icone: 'cruz', texto: 'Procedimento, curativo e descarte', tipos: ['luva-procedimento', 'luva-nitrilica', 'mascara', 'respirador', 'touca', 'sapatilha', 'vestimenta', 'lencol', 'procedimentos', 'perfuro'] },
      { id: 'obra', nome: 'Obra e manutenção', icone: 'capacete', texto: 'Capacete, óculos, botina e luvas', tipos: ['capacete', 'oculos', 'auricular', 'luva-trabalho', 'botina', 'respirador', 'vestimenta', 'sinalizacao', 'fita-seguranca'] },
      { id: 'area', nome: 'Sinalizar a área', icone: 'cone', texto: 'Cones, placas e fitas de piso', tipos: ['sinalizacao', 'fita-seguranca'] }
    ]
  },
  redes: { mapa: 'https://maps.app.goo.gl/CxpM1811YtSdiE126', instagram: 'https://www.instagram.com/multsegequipamentos', facebook: 'https://www.facebook.com/multsegequipamentos/', email: 'multseganapolis@hotmail.com' },
  exemploLista: ['3 cx luva nitrílica M', '2 cx máscara tripla', '100 touca descartável', 'botina 42 - 2', '5 copo descartável 200 ml', '1 placa piso molhado', '4 desinfetante lavanda 5L'],
  irma: { id: 'multclean', nome: 'MultClean', url: '../multclean/', titulo: 'E os produtos de limpeza?', texto: 'Químicos, papéis, utensílios e máquinas estão na MultClean, do mesmo grupo.' },
  infos: [
    ['Atendimento', 'Segunda a sexta, das 08:00 às 18:00. Sábado, das 08:00 às 12:00. Domingo fechado.'],
    ['Entrega e retirada', 'Retirada na Av. São Francisco de Assis, 921, Jundiaí, Anápolis, em até 2 horas úteis ou entrega programada em Anápolis e região. Entrega grátis acima de R$ 100,00.'],
    ['Pagamento', 'Pix, cartão na entrega ou retirada, dinheiro com troco ou boleto a prazo (sujeito a aprovação).'],
    ['Pedido no WhatsApp', 'O resumo com itens, códigos e quantidades vai direto para (62) 99332-2415.']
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
    empresa: { nome: 'MultSeg Equipamentos', cnpj: '', endereco: 'Av. São Francisco de Assis, 921, Jundiaí, Anápolis/GO · WhatsApp (62) 99332-2415' },
    pix: { chave: '62993322415', nome: 'MULTSEG', cidade: 'ANAPOLIS' },      // ilustrativo até a loja passar a chave oficial
    horario: {
      dias: [1, 2, 3, 4, 5, 6], abre: '08:00', fecha: '18:00',
      porDia: { 1: ['08:00', '18:00'], 2: ['08:00', '18:00'], 3: ['08:00', '18:00'], 4: ['08:00', '18:00'], 5: ['08:00', '18:00'], 6: ['08:00', '12:00'] },
      intervalo: 30, preparoMin: 60, diasParaFrente: 10, fechado: ['12-25', '01-01']
    },
    retirada: { tempo: 'Pronto em ~2h úteis', endereco: 'Av. São Francisco de Assis, 921, Jundiaí, Anápolis/GO, 75110-815' },
    entrega: {
      tempo: 'Entrega em até 24h úteis', minimo: 80, gratisAcima: 100,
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
