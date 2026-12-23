/* Grupo Mult · produto que falta no estoque depois do pedido (pedido da dona, 23/12/2026).
   Na sacola, embaixo de cada produto, o cliente escolhe: "similar" (a loja escolhe), "trocar" (o cliente já escolheu o substituto, em itens[].sub) ou "retirar".
   "retirar" muda de nome conforme o pagamento: no Pix já foi pago, então a loja devolve o valor; nas outras formas, só sai do pedido.
   No painel, o botão "Faltou" registra o que aconteceu em pedido.faltas e, se já foi pago, o que devolver em pedido.reembolso. */
window.FALTA = (function () {
  const brl = v => window.BOLETO.brl(v), pago = o => !!o.pago || o.pagamento === 'pix' || o.pagamento === 'cartao_online';
  const prod = i => i.nome + (i.det ? ' (' + i.det + ')' : '');
  const nome = (v, o) => v === 'similar' ? 'A loja escolhe um item similar' : pago(o) ? 'Reembolsar valor' : 'Retirar do pedido';
  // a escolha de um item, por extenso
  const doItem = (i, o) => i.falta === 'trocar' && i.sub ? 'Substituir por ' + prod(i.sub) : nome(i.falta, o);
  // aluguel não entra: a máquina não tem substituto
  const vale = o => (o.itens || []).filter(i => !i.al && i.falta);
  // '' = pedido antigo, sem escolha; 'misto' = cada produto com a sua
  function escolha(o) { const l = vale(o); return !l.length ? '' : l[0].falta !== 'trocar' && l.every(i => i.falta === l[0].falta) ? l[0].falta : 'misto'; }
  // a mesma escolha para tudo (texto) ou, quando cada um tem a sua, o texto daquele item
  const geral = o => { const e = escolha(o); return e && e !== 'misto' ? nome(e, o) : ''; };
  const noItem = (i, o) => escolha(o) === 'misto' && !i.al && i.falta ? doItem(i, o) : '';
  const devolver = o => o.reembolso && !o.reembolso.feito ? +o.reembolso.valor || 0 : 0;
  // pedido já pago e trocado por um produto mais caro: o que ainda falta receber
  const cobrar = o => o.cobranca && !o.cobranca.feito ? +o.cobranca.valor || 0 : 0;
  // soma um acerto ao pedido pago: dif > 0 a loja devolve, dif < 0 o cliente completa
  function acerto(o, dif) { const s = Math.round((devolver(o) - cobrar(o) + dif) * 100) / 100; if (devolver(o)) delete o.reembolso; if (cobrar(o)) delete o.cobranca; if (s > 0) o.reembolso = { valor: s, feito: false }; if (s < 0) o.cobranca = { valor: -s, feito: false }; }
  // o que faltou, nas telas do cliente e no painel
  const ocorrido = f => f.q + '× ' + prod(f) + (f.acao === 'similar' && f.novo ? '. No lugar vai: ' + prod(f.novo) + '.' : ', retirado do pedido.');
  function cliente(o) { const l = (o.faltas || []).map(ocorrido); if (!l.length) return []; const r = o.reembolso; if (r && r.valor > 0 && o.status !== 'cancelado') l.push(r.feito ? 'A loja devolveu ' + brl(r.valor) + ' para você.' : 'A loja vai devolver ' + brl(r.valor) + ' para você.'); const c = o.cobranca; if (c && c.valor > 0 && o.status !== 'cancelado') l.push(c.feito ? 'Diferença de ' + brl(c.valor) + ' paga.' : 'O produto trocado é mais caro: falta pagar a diferença de ' + brl(c.valor) + '.'); return l; }
  const chave = o => (o.faltas && o.faltas.length ? o.faltas.length + '|' + JSON.stringify([o.reembolso || 0, o.cobranca || 0]) : '');
  // os n mais parecidos com o item, pelo nome, pela medida e pelo preço. l = [{nome, det, preco}]
  function parecidos(it, l, n) {
    const nm = window.MOTOR.norm, w0 = nm(it.nome + ' ' + (it.det || '')).split(/\s+/).filter(w => w.length > 1);
    const nota = x => { const t = ' ' + nm(x.nome + ' ' + x.det) + ' '; return w0.filter(w => t.includes(w)).length / (w0.length || 1) - (it.preco ? Math.min(1, Math.abs(x.preco - it.preco) / it.preco) * 0.5 : 0); };
    return l.map(x => [nota(x), x]).sort((a, b) => b[0] - a[0]).slice(0, n || 5).map(x => x[1]);
  }
  return { nome, doItem, prod, escolha, geral, noItem, devolver, cobrar, acerto, ocorrido, cliente, chave, parecidos };
})();
