/* Grupo Mult · mensagens que o painel abre prontas no WhatsApp do cliente.
   Aqui ficam os textos padrão. A loja edita em Ajustes > Mensagens automáticas e só o que mudou é guardado em loja.mensagens.
   {cliente}, {total}... são trocados pelos dados de cada pedido. */
window.MENSAGENS = (function () {
  const OI = 'Olá, {cliente}! Aqui é da {loja}. ', FIM = '\n\n{aviso do pagamento}\n\nSe quiser fazer outro pedido ou tiver alguma dúvida, é só responder aqui.';
  const NOMES = { cliente: 'Nome do cliente', loja: 'Nome da loja', pedido: 'Número do pedido', total: 'Valor total', pagamento: 'Forma de pagamento', prazo: 'Dia e período', 'endereco da loja': 'Endereço da loja', motivo: 'Motivo', 'aviso do pagamento': 'Aviso do pagamento', produto: 'Produto que faltou', substituto: 'Produto que vai no lugar', 'valor a devolver': 'Valor a devolver', 'aviso do valor': 'Aviso do valor', diferenca: 'Diferença de preço', 'chave pix': 'Chave Pix da loja' };
  const ACENTO = { 'endereco da loja': 'endereço da loja', diferenca: 'diferença' }; // como aparece no texto
  const B = ['cliente', 'loja', 'pedido', 'total', 'pagamento', 'prazo'];
  // ex = pedido de exemplo da prévia; falta = aviso quando um dado importante é retirado do texto
  const GRUPOS = [
    ['Pré-vendas', [
      { id: 'recebido', nome: 'Pedido recebido', quando: 'Pré-venda com pagamento na entrega ou retirada, boleto em análise ou preço a confirmar.', dados: B, txt: OI + 'Recebemos seu pedido nº {pedido}.' },
      { id: 'pix', nome: 'Aguardando o Pix', quando: 'Pré-venda com Pix ainda não pago.', dados: B, ex: { pagamento: 'pix' }, falta: { total: 'Sem “Valor total”, o cliente não vê quanto pagar.' }, txt: OI + 'Recebemos seu pedido nº {pedido}. Aguardamos o pagamento via Pix de {total} para iniciar a separação.' },
      { id: 'boleto', nome: 'Boleto não aprovado', quando: 'Ao tocar em “Não aprovar”. O pagamento muda para a segunda opção do cliente.', dados: B, dica: 'Não informe o motivo da recusa nem dados da análise do CNPJ.', falta: { pagamento: 'Sem “Forma de pagamento”, o cliente não sabe como vai pagar.' }, txt: OI + 'Sobre o seu pedido nº {pedido}: desta vez não foi possível liberar o boleto. O pedido continua reservado e o pagamento ficou como {pagamento}, a segunda opção que você escolheu. O total é {total}. Podemos seguir assim?' }]],
    ['Em andamento', [
      { id: 'separacao', nome: 'Pedido em separação', quando: 'Pedido aprovado, antes de sair ou ficar pronto.', dados: B, txt: OI + 'Seu pedido nº {pedido} foi aprovado e está em separação.' },
      { id: 'saiu', nome: 'Saiu para entrega', quando: 'Pedido a caminho do cliente.', dados: B, txt: OI + 'Seu pedido nº {pedido} saiu para entrega.' },
      { id: 'pronto', nome: 'Pronto para retirada', quando: 'Pedido esperando o cliente na loja.', dados: B.concat('endereco da loja'), ex: { tipo: 'retirada' }, txt: OI + 'Seu pedido nº {pedido} está pronto para retirada.' }]],
    ['Nota fiscal', [
      { id: 'nota', nome: 'Envio da nota fiscal', quando: 'Ao tocar em “Enviar nota fiscal”, na aba Financeiro. Vale para WhatsApp e e-mail.', dados: B, txt: OI + 'Segue a nota fiscal do seu pedido nº {pedido}, no valor de {total}.\n\nSe algum dado estiver errado, é só responder aqui.' }]],
    ['Produto em falta', [
      { id: 'falta_similar', nome: 'Produto trocado por um similar', quando: 'Ao tocar em “Faltou” e escolher outro produto.', dados: ['cliente', 'loja', 'pedido', 'total', 'produto', 'substituto', 'aviso do valor'], ex: { falta: { produto: '2× Detergente Neutro 5 L', substituto: '2× Detergente Coco 5 L', diferenca: 8, mais: true, mudou: true } }, falta: { substituto: 'Sem “Produto que vai no lugar”, o cliente não sabe o que vai receber.', 'aviso do valor': 'Sem “Aviso do valor”, o cliente não sabe que vai pagar a diferença.' }, txt: OI + 'Um produto do seu pedido nº {pedido} acabou no estoque: {produto}.\n\nNo lugar, separamos: {substituto}. {aviso do valor}\n\nSe preferir outra opção, é só responder aqui.' },
      { id: 'falta_retirar', nome: 'Produto retirado do pedido', quando: 'Ao tocar em “Faltou” e retirar o produto.', dados: ['cliente', 'loja', 'pedido', 'total', 'produto', 'aviso do valor'], ex: { pago: true, pagamento: 'pix', falta: { produto: '2× Detergente Neutro 5 L', devolver: 58 } }, falta: { 'aviso do valor': 'Sem “Aviso do valor”, o cliente não sabe o que muda no pagamento.' }, txt: OI + 'Um produto do seu pedido nº {pedido} acabou no estoque e saiu do pedido: {produto}.\n\n{aviso do valor} O restante segue normalmente.\n\nSe tiver alguma dúvida, é só responder aqui.' }]],
    ['Avisos do valor quando falta produto', [
      { id: 'av_fpago', nome: 'Pedido já pago', quando: 'Entra no lugar de {aviso do valor}.', dados: ['total', 'pedido', 'valor a devolver'], ex: { falta: { devolver: 58 } }, txt: 'Vamos devolver {valor a devolver} para você.' },
      { id: 'av_fcobrar', nome: 'Produto mais caro, pedido já pago', quando: 'Entra no lugar de {aviso do valor}.', dados: ['total', 'pedido', 'diferenca', 'chave pix'], ex: { falta: { cobrar: 8, diferenca: 8 } }, falta: { diferenca: 'Sem “Diferença de preço”, o cliente não sabe quanto falta pagar.' }, txt: 'Como ele é mais caro, há uma diferença de {diferença}. Para completar o pagamento, faça um Pix desse valor para a chave:\n{chave pix}' },
      { id: 'av_fpixmais', nome: 'Produto mais caro, Pix ainda não pago', quando: 'Entra no lugar de {aviso do valor}.', dados: ['total', 'pedido', 'diferenca'], ex: { pagamento: 'pix', falta: { diferenca: 8 } }, txt: 'Como ele é mais caro, há uma diferença de {diferença}. O novo total é {total}. Se você já pagou o Pix, falta pagar só a diferença.' },
      { id: 'av_fmais', nome: 'Produto mais caro, pagamento na entrega, retirada ou boleto', quando: 'Entra no lugar de {aviso do valor}.', dados: ['total', 'pedido', 'diferenca'], ex: { falta: { diferenca: 8 } }, txt: 'Como ele é mais caro, há uma diferença de {diferença}. O novo total é {total}.' },
      { id: 'av_fpix', nome: 'Pix ainda não pago', quando: 'Entra no lugar de {aviso do valor}.', dados: ['total', 'pedido'], ex: { pagamento: 'pix' }, txt: 'O novo total é {total}. Se você já pagou o Pix, vamos devolver a diferença.' },
      { id: 'av_ftotal', nome: 'Outros casos', quando: 'Entra no lugar de {aviso do valor}.', dados: ['total', 'pedido'], txt: 'O total do pedido é {total}.' }]],
    ['Concluídos e cancelados', [
      { id: 'concluido', nome: 'Pedido concluído', quando: 'Para falar com o cliente depois da entrega ou retirada.', dados: B, txt: OI + 'É sobre o seu pedido nº {pedido}.' },
      { id: 'cancelado', nome: 'Pedido cancelado pela loja', quando: 'Ao cancelar um pedido.', dados: ['cliente', 'loja', 'pedido', 'total', 'motivo', 'aviso do pagamento'], ex: { pagamento: 'pix', cancelamento: { motivo: 'estoque' } }, falta: { 'aviso do pagamento': 'Sem “Aviso do pagamento”, o cliente pode pagar um pedido cancelado.' }, txt: 'Olá, {cliente}! Aqui é da {loja}.\n\nO seu pedido nº {pedido} foi cancelado. {motivo} Pedimos desculpas pelo transtorno.' + FIM },
      { id: 'cancelado_cliente', nome: 'Pedido cancelado pelo cliente', quando: 'Ao cancelar com o motivo “A pedido do cliente”.', dados: ['cliente', 'loja', 'pedido', 'total', 'aviso do pagamento'], ex: { pagamento: 'pix', cancelamento: { motivo: 'cliente' } }, falta: { 'aviso do pagamento': 'Sem “Aviso do pagamento”, o cliente pode pagar um pedido cancelado.' }, txt: 'Olá, {cliente}! Aqui é da {loja}.\n\nO seu pedido nº {pedido} foi cancelado, como você pediu.' + FIM }]],
    ['Avisos do pagamento no cancelamento', [
      { id: 'av_pix', nome: 'Pix ainda não pago', quando: 'Entra no lugar de {aviso do pagamento}.', dados: ['total', 'pedido'], ex: { pagamento: 'pix' }, txt: 'Não pague mais o Pix deste pedido. Se você já pagou, responda esta mensagem.' },
      { id: 'av_pago', nome: 'Pedido já pago', quando: 'Entra no lugar de {aviso do pagamento}.', dados: ['total', 'pedido'], ex: { pago: true }, txt: 'Vamos combinar com você a devolução de {total}.' },
      { id: 'av_boleto', nome: 'Boleto já aprovado', quando: 'Entra no lugar de {aviso do pagamento}.', dados: ['total', 'pedido'], ex: { pagamento: 'boleto' }, txt: 'Se você recebeu o boleto deste pedido, não pague.' }]]
  ];
  const TODAS = GRUPOS.reduce((a, g) => a.concat(g[1]), []), acha = id => TODAS.find(m => m.id === id);
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const chave = d => '{' + (ACENTO[d] || d) + '}', RE = /\{([^{}\n]*)\}/g;
  const texto = (id, edit) => { const t = edit && edit[id]; return typeof t === 'string' && t.trim() ? t : acha(id).txt; };
  // dados escritos errado ou que não existem naquela mensagem
  function erros(id, t) { const m = acha(id), l = []; String(t).replace(RE, (z, k) => { if (!m.dados.includes(norm(k)) && !l.includes(z)) l.push(z); }); return l; }
  const faltas = (id, t) => { const m = acha(id), tem = []; String(t).replace(RE, (z, k) => { tem.push(norm(k)); }); return Object.keys(m.falta || {}).filter(k => !tem.includes(k)).map(k => m.falta[k]); };
  // qual mensagem vale para a situação do pedido
  function qual(o) {
    if (o.status === 'cancelado') return o.cancelamento && o.cancelamento.motivo === 'cliente' ? 'cancelado_cliente' : 'cancelado';
    if (o.status === 'pre_venda') return o.boleto_negado && o.pagamento !== 'boleto' ? 'boleto' : o.pagamento === 'pix' && !o.pago && !o.valor_pendente ? 'pix' : 'recebido';
    return { novo: 'separacao', preparo: 'separacao', saiu: 'saiu', pronto: 'pronto' }[o.status] || 'concluido';
  }
  const aviso = o => o.pago ? 'av_pago' : o.pagamento === 'pix' && !o.valor_pendente ? 'av_pix' : o.pagamento === 'boleto' && o.faturamento_aprovado ? 'av_boleto' : '';
  const avisoF = o => { const f = o.falta || {}, px = o.pagamento === 'pix' && !o.pago && !o.valor_pendente; return f.devolver > 0 ? 'av_fpago' : f.cobrar > 0 ? 'av_fcobrar' : f.mais ? (px ? 'av_fpixmais' : 'av_fmais') : px && f.mudou ? 'av_fpix' : 'av_ftotal'; };
  // monta o texto final. ctx = { loja, endereco, textos }
  function monta(id, o, ctx) {
    const mot = o.cancelamento && window.CANCELAR.frase(o.cancelamento.motivo), q = String(o.quando_txt || 'O quanto antes');
    const fa = o.falta || {}, v = { produto: fa.produto || '', substituto: fa.substituto || '', 'valor a devolver': window.BOLETO.brl(fa.devolver || 0), diferenca: window.BOLETO.brl(fa.diferenca || 0), 'chave pix': ctx.chavePix || '(a loja informa)', cliente: o.nome, loja: ctx.loja, pedido: o.numero, total: window.BOLETO.brl(o.total), prazo: q.charAt(0).toLowerCase() + q.slice(1), 'endereco da loja': ctx.endereco || '',
      pagamento: o.pagamento === 'boleto' ? 'boleto bancário' : o.pagamento === 'cartao_online' ? 'cartão online' : window.BOLETO.frase(o.pagamento, o.tipo), motivo: mot ? 'Motivo: ' + mot + '.' : '' };
    const dentro = av => texto(av, ctx.textos).replace(RE, (y, k) => { const x = norm(k); return av === 'av_pago' && x === 'total' ? window.BOLETO.brl(window.CANCELAR.devolver(o)) : v[x] == null ? '' : v[x]; });
    const troca = t => t.replace(RE, (z, k) => { const x = norm(k); return x === 'aviso do pagamento' ? (aviso(o) ? dentro(aviso(o)) : '') : x === 'aviso do valor' ? dentro(avisoF(o)) : v[x] == null ? '' : v[x]; });
    return troca(texto(id, ctx.textos)).replace(/[ \t]{2,}/g, ' ').replace(/ +([.,!?])(?=\s|$)/g, '$1').replace(/[ \t]+$/gm, '').replace(/^[ \t]+/gm, '').replace(/\n{3,}/g, '\n\n').trim();
  }
  const EX = { nome: 'Maria', numero: 1001, total: 289, tipo: 'entrega', pagamento: 'dinheiro', quando_txt: 'quarta-feira, 23/12, à tarde' };
  const previa = (id, t, ctx) => monta(id, Object.assign({}, EX, acha(id).ex), Object.assign({}, ctx, { textos: Object.assign({}, ctx.textos, { [id]: t }) }));
  return { GRUPOS, TODAS, NOMES, acha, chave, texto, erros, faltas, monta, previa, doPedido: (o, ctx) => monta(qual(o), o, ctx) };
})();
