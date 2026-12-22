// Catálogo MultSeg (Grupo Mult). Textos, cores e regras da loja. Os produtos vêm de ../dados/multseg.json.
// Provisório até a loja confirmar: logo, WhatsApp, chave Pix, horários e regras de entrega (copiados da MultClean).
window.CARDAPIO = {
  id: 'multseg',
  sigla: 'ms',
  nome: 'MultSeg',
  subtitulo: 'EPIs e Segurança do Trabalho',
  whatsapp: '5562995641055',
  whatsappFormatado: '(62) 99564-1055',
  saudacao: 'Olá, equipe {loja}! Segue meu pedido feito pelo catálogo digital:',
  aviso: 'Prévia: produtos, preços e logo ainda serão atualizados pela loja. Nada é cobrado aqui.',
  abertura: {
    palavra: 'PROTEÇÃO',
    titulo: 'Proteção para cada função da equipe',
    texto: 'Mais de {itens} itens entre luvas, máscaras, toucas, botas, óculos e sinalização.',
    busca: 'Luva nitrílica M, bota 40…',
    fotos: ['../img/luva-latex-top-sanro.webp', '../img/respirador-dobravel-3m.webp', '../img/oculos-virtua-3m.webp']
  },
  rapidas: ['luva-nitrilica', 'luva-procedimento', 'luva-latex-limp', 'mascara', 'respirador', 'touca', 'botina', 'bota', 'sapato', 'oculos', 'avental'],
  apelidos: { 'luva-nitrilica': 'Luva nitrílica', 'luva-procedimento': 'Luva de látex', 'luva-latex-limp': 'Luva de limpeza', respirador: 'PFF2 e respiradores', sapato: 'Sapato antiderrapante', oculos: 'Óculos' },
  ambientes: {
    titulo: 'Compre por atividade',
    texto: 'O conjunto de proteção que cada trabalho costuma pedir. Confirme com o responsável pela segurança da sua empresa.',
    lista: [
      { id: 'limpeza', nome: 'Equipe de limpeza', icone: 'luva2', texto: 'Luvas reutilizáveis, botas e placas', tipos: ['luva-latex-limp', 'luva-nitrilica-limp', 'bota', 'sapato', 'avental', 'respirador', 'sinalizacao'] },
      { id: 'cozinha', nome: 'Cozinha e alimentos', icone: 'touca', texto: 'Touca, luva, avental e calçado', tipos: ['touca', 'luva-vinil', 'luva-plastica', 'luva-nitrilica', 'mascara', 'avental', 'sapato'] },
      { id: 'saude', nome: 'Clínica e saúde', icone: 'cruz', texto: 'Procedimento, curativo e descarte', tipos: ['luva-procedimento', 'luva-nitrilica', 'mascara', 'respirador', 'touca', 'sapatilha', 'vestimenta', 'lencol', 'procedimentos', 'perfuro'] },
      { id: 'obra', nome: 'Obra e manutenção', icone: 'capacete', texto: 'Capacete, óculos, botina e luvas', tipos: ['capacete', 'oculos', 'auricular', 'luva-trabalho', 'botina', 'respirador', 'vestimenta', 'sinalizacao', 'fita-seguranca'] },
      { id: 'area', nome: 'Sinalizar a área', icone: 'cone', texto: 'Cones, placas e fitas de piso', tipos: ['sinalizacao', 'fita-seguranca'] }
    ]
  },
  exemploLista: ['3 cx luva nitrílica M', '2 cx máscara tripla', '100 touca descartável', 'botina 42 - 2', '1 placa piso molhado', '4 desinfetante lavanda 5L'],
  irma: { id: 'multclean', nome: 'MultClean', url: '../multclean/', titulo: 'E os produtos de limpeza?', texto: 'Químicos, papéis, descartáveis, utensílios e máquinas estão na MultClean, do mesmo grupo.' },
  infos: [
    ['Atendimento', 'Segunda a sexta, das 08:00 às 18:00. Sábado, das 08:00 às 12:00. Domingo fechado.'],
    ['Entrega e retirada', 'Retirada no balcão em até 2 horas úteis ou entrega programada na região. Entrega grátis acima de R$ 400,00.'],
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
    empresa: { nome: 'MultSeg', cnpj: '', endereco: 'Goiânia / GO · WhatsApp (62) 99564-1055' },
    pix: { chave: '62995641055', nome: 'MULTSEG', cidade: 'GOIANIA' },      // ilustrativo até a loja passar a chave oficial
    horario: {
      dias: [1, 2, 3, 4, 5, 6], abre: '08:00', fecha: '18:00',
      porDia: { 1: ['08:00', '18:00'], 2: ['08:00', '18:00'], 3: ['08:00', '18:00'], 4: ['08:00', '18:00'], 5: ['08:00', '18:00'], 6: ['08:00', '12:00'] },
      intervalo: 30, preparoMin: 60, diasParaFrente: 10, fechado: ['12-25', '01-01']
    },
    retirada: { tempo: 'Pronto em ~2h úteis', endereco: 'Balcão da MultSeg (consulte o endereço no WhatsApp (62) 99564-1055)' },
    entrega: {
      tempo: 'Entrega em até 24h úteis', minimo: 80, gratisAcima: 400,
      bairros: [['Setor Bueno', 15], ['Setor Marista', 15], ['Setor Oeste', 15], ['Setor Central', 15], ['Setor Pedro Ludovico', 18], ['Jardim Goiás', 18], ['Jardim América', 18], ['Setor Campinas', 20], ['Setor Coimbra', 18], ['Alphaville Flamboyant', 28], ['Aparecida de Goiânia (região)', 30], ['Outro bairro / a combinar', 25]]
    },
    cupons: [
      { codigo: 'BEMVINDO10', tipo: 'pct', valor: 10, minimo: 200, texto: '10% de desconto' },
      { codigo: 'CLEAN25', tipo: 'valor', valor: 25, minimo: 350, texto: 'R$ 25,00 de desconto' }
    ],
    boleto: { ativo: true, prazos: [7, 14, 21, 28, 30], minimo: 0, exigirCnpj: false },
    aval: null
  }
};
