/* Grupo Mult · produto que falta no estoque depois do pedido (pedido da dona, 23/12/2026).
   No pagamento, o cliente escolhe "similar" ou "retirar", para o pedido todo ou produto por produto (itens[].falta).
   "retirar" muda de nome conforme o pagamento: no Pix já foi pago, então a loja devolve o valor; nas outras formas, só sai do pedido.
   No painel, o botão "Faltou" registra o que aconteceu em pedido.faltas e, se já foi pago, o que devolver em pedido.reembolso. */
window.FALTA = (function () {
  const brl = v => window.BOLETO.brl(v), pago = o => !!o.pago || o.pagamento === 'pix' || o.pagamento === 'cartao_online';
  const nome = (v, o) => v === 'similar' ? 'A loja escolhe um item similar' : pago(o) ? 'Reembolsar valor' : 'Retirar do pedido';
  const curto = (v, o) => v === 'similar' ? 'Item similar' : pago(o) ? 'Reembolsar' : 'Retirar';
  const dica = (v, o) => v === 'similar' ? 'A loja avisa qual produto vai no lugar.' : pago(o) ? 'A loja devolve o valor do produto que faltar.' : o.pagamento === 'boleto' ? 'O produto que faltar não entra no boleto.' : 'Você não paga pelo produto que faltar.';
  const prod = i => i.nome + (i.det ? ' (' + i.det + ')' : '');
  // aluguel não entra: a máquina não tem substituto
  const vale = o => (o.itens || []).filter(i => !i.al && i.falta);
  // '' = pedido antigo, sem escolha; 'misto' = cada produto com a sua
  function escolha(o) { const l = vale(o); return !l.length ? '' : l.every(i => i.falta === l[0].falta) ? l[0].falta : 'misto'; }
  function linhas(o) { const e = escolha(o); return !e ? [] : e !== 'misto' ? [nome(e, o)] : ['similar', 'retirar'].map(v => nome(v, o) + ': ' + vale(o).filter(i => i.falta === v).map(prod).join(', ')); }
  const devolver = o => o.reembolso && !o.reembolso.feito ? +o.reembolso.valor || 0 : 0;
  // o que faltou, nas telas do cliente e no painel
  const ocorrido = f => f.q + '× ' + prod(f) + (f.acao === 'similar' && f.novo ? '. No lugar vai: ' + prod(f.novo) + '.' : ', retirado do pedido.');
  function cliente(o) { const l = (o.faltas || []).map(ocorrido); if (!l.length) return []; const r = o.reembolso; if (r && r.valor > 0 && o.status !== 'cancelado') l.push(r.feito ? 'A loja devolveu ' + brl(r.valor) + ' para você.' : 'A loja vai devolver ' + brl(r.valor) + ' para você.'); return l; }
  const chave = o => (o.faltas && o.faltas.length ? o.faltas.length + '|' + JSON.stringify(o.reembolso || 0) : '');
  return { nome, curto, dica, prod, escolha, linhas, devolver, ocorrido, cliente, chave };
})();
