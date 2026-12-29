// Catálogo MultSeg (Grupo Mult). Textos, cores e regras da loja. Os produtos vêm de ../dados/multseg.json.
// Logo, WhatsApp, endereço e horário vêm de grupomult.carrd.co e do Google Maps da loja. Provisório até a loja confirmar: regras de entrega.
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
    texto: 'Mais de {itens} itens entre luvas, máscaras, calçados, sinalização, ferragens, copos e embalagens.',
    textoCel: 'Mais de {itens} itens para proteger a equipe e abastecer a empresa.', // no celular, para as categorias aparecerem antes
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
      { id: 'obra', nome: 'Obra e manutenção', icone: 'capacete', texto: 'EPIs, ferramentas, elétrica e pintura', tipos: ['capacete', 'oculos', 'auricular', 'luva-trabalho', 'botina', 'respirador', 'ferramentas', 'eletrica', 'hidraulica', 'pintura', 'fixacao', 'fitas', 'vestimenta', 'sinalizacao', 'fita-seguranca'] },
      { id: 'area', nome: 'Sinalizar a área', icone: 'cone', texto: 'Cones, placas e fitas de piso', tipos: ['sinalizacao', 'fita-seguranca'] }
    ]
  },
  redes: { mapa: 'https://maps.app.goo.gl/CxpM1811YtSdiE126', instagram: 'https://www.instagram.com/multsegequipamentos', facebook: 'https://www.facebook.com/multsegequipamentos/', email: 'multseganapolis@hotmail.com' },
  exemploLista: ['3 cx luva nitrílica M', '2 cx máscara tripla', '100 touca descartável', 'botina 42 - 2', '5 copo descartável 200 ml', '1 placa piso molhado', '4 desinfetante lavanda 5L'],
  irma: { id: 'multclean', nome: 'MultClean', url: '../multclean/', titulo: 'E os produtos de limpeza?', texto: 'Químicos, papéis, utensílios e máquinas estão na MultClean, do mesmo grupo.' },
  infos: [
    ['Atendimento', 'Segunda a sexta, das 08:00 às 18:00. Fechado aos sábados e domingos.'],
    ['Entrega e retirada', 'Retirada na Av. São Francisco de Assis, 921, Jundiaí, Anápolis, em cerca de 2 horas, ou entrega em Anápolis e região. Entrega grátis a partir de R$ 100,00. Você também pode agendar a partir do dia seguinte, de manhã ou à tarde.'],
    ['Pagamento', 'Pix, cartão na entrega ou retirada, dinheiro ou boleto para empresas (sujeito à análise do CNPJ).'],
    ['Pedido no WhatsApp', 'Seu pedido chega pronto no WhatsApp da loja: (62) 99332-2415.']
  ],
  regras: [
    ['Preços em atualização', 'Os preços desta prévia vêm do cadastro atual da loja e ainda serão conferidos. O valor final é confirmado pela equipe.'],
    ['Itens sem preço', 'Produtos com “preço sob consulta” entram no pedido normalmente. A loja informa o valor antes de cobrar.'],
    ['Taxa de entrega', 'Grátis em Anápolis a partir de R$ 100,00. Abaixo disso, a taxa depende do bairro e aparece antes de você finalizar. Se o seu bairro ainda não tiver taxa, a loja confirma o valor antes de cobrar. Não há pedido mínimo.'],
    ['Boleto a prazo', 'Para empresas com CNPJ, com prazo conforme o valor da compra. Passa por análise do CNPJ e é enviado depois da aprovação da loja.'],
    ['Se faltar um produto', 'Antes de informar seus dados, você escolhe para cada produto do pedido: a loja manda um item similar, vai o substituto que você indicar ou o produto sai do pedido. Na troca, vale o preço do produto enviado: se custar mais, você paga a diferença. Se você já pagou no Pix, a loja devolve o valor dele.'],
    ['Nota fiscal', 'Ao preencher seus dados, marque “Quero nota fiscal” e informe o CPF ou CNPJ. A loja envia a nota pelo WhatsApp ou por e-mail depois que o pagamento é confirmado.'],
    ['Uma empresa, um pedido', 'MultClean e MultSeg são do mesmo grupo, mas cada uma recebe o próprio pedido.'],
    ['Pedidos nesta prévia', 'Os pedidos de teste ficam salvos só neste aparelho.']
  ],
  loja: {
    pausada: false,
    avisoPausa: '',
    dicaCupom: 'Cupons de teste: BEMVINDO10 (10% acima de R$ 200) ou CLEAN25 (R$ 25 acima de R$ 350).',
    empresa: { nome: 'MultSeg Equipamentos', cnpj: '42.927.416/0001-08', endereco: 'Av. São Francisco de Assis, 921, Jundiaí, Anápolis/GO · WhatsApp (62) 99332-2415' },
    // orçamento em PDF: validade em dias (confirmar com a Anna). Falta a inscrição estadual da MultSeg
    orcamento: { dias: 7, frete: 'A combinar', previa: 'Prévia para teste: preços ainda não confirmados pela loja.' }, // apagar previa no lançamento
    // chave informada pela dona em 22/12/2026 (banco Sicoob). antigas = chaves que não valem mais, ignoradas se ainda estiverem salvas no aparelho
    pix: { chave: 'multseganapolis@hotmail.com', nome: 'MULTSEG', cidade: 'ANAPOLIS', oficial: true, antigas: ['62993322415', '42927416000108'] },
    horario: {
      dias: [1, 2, 3, 4, 5], abre: '08:00', fecha: '18:00',
      porDia: { 1: ['08:00', '18:00'], 2: ['08:00', '18:00'], 3: ['08:00', '18:00'], 4: ['08:00', '18:00'], 5: ['08:00', '18:00'] },
      diasParaFrente: 10,      // agendamento a partir do dia seguinte, por período (manhã ou tarde)
      fechado: ['12-25', '01-01']
    },
    retirada: { tempo: 'Pronto em cerca de 2 horas', endereco: 'Av. São Francisco de Assis, 921, Jundiaí, Anápolis/GO, 75110-815' },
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
