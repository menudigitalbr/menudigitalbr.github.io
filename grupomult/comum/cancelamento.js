/* Grupo Mult · cancelamento do pedido: motivos e textos usados pelo painel, pelo pedido e pelo acompanhamento.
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
  // o que muda no pagamento, de acordo com a situação do pedido
  const pagar = (o, loja) => o.pago ? (loja ? 'Vamos combinar com você a devolução de ' + brl(o.total) + '.' : 'A loja vai combinar com você a devolução de ' + brl(o.total) + '.')
    : o.pagamento === 'pix' && !o.valor_pendente ? 'Não pague mais o Pix deste pedido. Se você já pagou, ' + (loja ? 'responda esta mensagem.' : 'fale com a loja.')
    : o.pagamento === 'boleto' && o.faturamento_aprovado ? 'Se você recebeu o boleto deste pedido, não pague.' : '';
  // texto das telas do cliente
  function cliente(o) {
    const m = acha(dados(o).motivo), t = m && m[0] === 'cliente' ? 'Este pedido foi cancelado, como você pediu.' : 'A loja cancelou este pedido.' + (m ? ' Motivo: ' + m[2] + '.' : '');
    return [t, pagar(o, false)].filter(Boolean).join(' ');
  }
  // mensagem pronta para o WhatsApp
  function whats(o, loja, motivo) {
    const m = acha(motivo == null ? dados(o).motivo : motivo), pediu = m && m[0] === 'cliente', culpa = !m || m[0] === 'estoque' || m[0] === 'entrega';
    return ['Olá, ' + o.nome + '! Aqui é da ' + loja + '.',
      'O seu pedido nº ' + o.numero + ' foi cancelado' + (pediu ? ', como você pediu.' : '.' + (m ? ' Motivo: ' + m[2] + '.' : '')) + (culpa ? ' Pedimos desculpas pelo transtorno.' : ''),
      pagar(o, true), 'Se quiser fazer outro pedido ou tiver alguma dúvida, é só responder aqui.'].filter(Boolean).join('\n\n');
  }
  return { lista, nome, cliente, whats };
})();
