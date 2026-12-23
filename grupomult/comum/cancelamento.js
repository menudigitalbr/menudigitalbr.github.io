/* Grupo Mult · cancelamento do pedido: motivos usados pelo painel e textos das telas do cliente. A mensagem do WhatsApp fica em mensagens.js.
   O cliente vê o motivo. Nada de crédito ou CNPJ aqui: para boleto não aprovado existe o botão "Não aprovar", que mantém o pedido. */
window.CANCELAR = (function () {
  // [id, texto no painel, texto para o cliente, quando aparece na lista]
  const M = [
    ['estoque', 'Produto sem estoque', 'produto sem estoque'],
    ['pagamento', 'Pagamento não recebido', 'pagamento não recebido', o => !o.pago && (o.pagamento === 'pix' || o.pagamento === 'cartao_online')],
    ['entrega', 'Endereço fora da área de entrega', 'endereço fora da área de entrega', o => o.tipo === 'entrega'],
    ['contato', 'Sem resposta do cliente', 'não conseguimos falar com você'],
    ['cliente', 'A pedido do cliente', '']
  ];
  const brl = v => window.BOLETO.brl(v), acha = id => M.find(m => m[0] === id), dados = o => o.cancelamento || {};
  const lista = o => M.filter(m => !m[3] || m[3](o)).map(m => [m[0], m[1]]);
  const nome = o => (acha(dados(o).motivo) || [])[1] || '';
  // tudo o que o cliente pagou e ainda não recebeu de volta (conta o acerto do produto que faltou)
  const devolver = o => (+o.total || 0) + window.FALTA.devolver(o) - window.FALTA.cobrar(o);
  // o que muda no pagamento, de acordo com a situação do pedido
  const pagar = o => o.pago ? 'A loja vai combinar com você a devolução de ' + brl(devolver(o)) + '.'
    : o.pagamento === 'pix' && !o.valor_pendente ? 'Não pague mais o Pix deste pedido. Se você já pagou, fale com a loja.'
    : o.pagamento === 'boleto' && o.faturamento_aprovado ? 'Se você recebeu o boleto deste pedido, não pague.' : '';
  // texto das telas do cliente
  function cliente(o) {
    const m = acha(dados(o).motivo), t = m && m[0] === 'cliente' ? 'Este pedido foi cancelado, como você pediu.' : 'A loja cancelou este pedido.' + (m ? ' Motivo: ' + m[2] + '.' : '');
    return [t, pagar(o)].filter(Boolean).join(' ');
  }
  // motivo escrito no meio da mensagem do WhatsApp (textos em comum/mensagens.js)
  const frase = id => (acha(id) || [])[2] || '';
  return { lista, nome, cliente, frase, devolver };
})();
