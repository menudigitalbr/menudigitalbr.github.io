/* Grupo Mult · Orçamento em PDF (pedido da Anna, 29/12/2026)
   A empresa monta o orçamento no catálogo (?orcamento), informa os dados e recebe um link com validade. O PDF é gerado no aparelho de quem abre.
   PRÉVIA: não há servidor, então os dados do orçamento vão dentro do próprio link (depois do #, parte que o navegador não envia a nenhum servidor).
   Quem entende de código consegue alterar um link assim: antes de aceitar uma aprovação, a loja confere. Na versão Cloudflare, o orçamento fica
   guardado no servidor, o link vira um código curto e vence de verdade. */
window.ORCAMENTO = (function () {
  const raiz = document.currentScript.src.replace(/comum\/orcamento\.js.*$/, '');
  const r2 = v => Math.round((v + Number.EPSILON) * 100) / 100, pad = n => String(n).padStart(2, '0');
  const brl = v => 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const num = v => Number(v || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const dBR = s => String(s).split('-').reverse().join('/');
  const pct = v => String(v).replace('.', ',') + '%';

  /* ---------- regras ---------- */
  // em = dia da emissão (aaaa-mm-dd), dias = validade. Vale até o fim do último dia
  const ate = o => { const d = new Date(o.em + 'T12:00'); d.setDate(d.getDate() + o.dias); return ymd(d); };
  const vencido = o => ymd(new Date()) > ate(o);
  // desconto: item.d (%) em um produto; o.desc = { t: 'pct' | 'val', v } no total. Os centavos são arredondados por unidade, como na nota
  function conta(o) {
    let bruto = 0, liq = 0, pend = false;
    const linhas = o.itens.map(i => {
      if (i.p == null) { pend = true; return { un: null, tot: null }; }
      const un = i.d ? r2(i.p * (1 - i.d / 100)) : i.p, tot = r2(un * i.q); bruto += r2(i.p * i.q); liq += tot; return { un, tot };
    });
    bruto = r2(bruto); liq = r2(liq);
    const dg = o.desc ? Math.min(liq, o.desc.t === 'pct' ? r2(liq * o.desc.v / 100) : o.desc.v) : 0;
    const fr = (o.ent && o.ent.v) || 0;
    return { linhas, bruto, desconto: r2(bruto - liq + dg), produtos: r2(liq - dg), frete: fr, total: r2(liq - dg + fr), pend, semFrete: !o.ent || (o.ent.t === 'e' && o.ent.v == null) };
  }
  // o.ent: null (orçamento antigo) | { t: 'r' } retirada | { t: 'e', b: bairro, v: valor ou null = a combinar, end } entrega
  const FORA = 'Fora de Anápolis';
  // mesma regra do pedido: grátis a partir do valor mínimo; abaixo dele, a taxa do bairro. Fora da lista de bairros, a loja combina
  // null = a loja confirma o valor (bairro sem taxa cadastrada, distrito ou fora da lista)
  function taxa(EN, valor, bairro) {
    if (!bairro || bairro === FORA) return null; const D = window.ENDERECO, b = D.acha((EN || {}).bairros, bairro), g = +((EN || {}).gratisAcima || 0);
    if (!b || (b[1] == null && D.LONGE.test(b[0]))) return null; return g > 0 && (valor >= g || +(EN.minimo || 0) >= g) ? 0 : b[1] == null ? null : +b[1];
  }
  const freteNome = o => !o.ent ? 'Frete' : o.ent.t === 'r' ? 'Retirada na loja' : 'Frete (' + o.ent.b + ')';
  const freteTxt = (o, semNada) => !o.ent ? semNada || 'A combinar' : o.ent.t === 'r' ? 'Grátis' : o.ent.v == null ? 'A combinar' : o.ent.v === 0 ? 'Grátis' : brl(o.ent.v);
  const recebe = o => !o.ent ? 'A combinar' : o.ent.t === 'r' ? 'Retirada na loja' : 'Entrega em ' + (o.ent.end ? o.ent.end + (o.ent.b === FORA || /^outro/i.test(o.ent.b) ? '' : ', ' + o.ent.b) : o.emp.end + ', ' + o.emp.bairro + (o.ent.b === FORA ? ', ' + o.emp.cidade : ''));

  /* ---------- situação ---------- */
  // novo: gerado, a loja ainda não recebeu | avaliacao: enviado para a loja | aprovado: a loja respondeu | confirmado: o cliente quer o pedido
  const SIT = ['novo', 'avaliacao', 'aprovado', 'confirmado'];
  const numero = () => { const d = new Date(); return 'S' + pad(d.getDate()) + pad(d.getMonth() + 1) + '-' + String(100 + Math.floor(Math.random() * 900)); };

  /* ---------- link ---------- */
  const EMP = ['doc', 'nome', 'ie', 'end', 'bairro', 'cidade', 'cep', 'contato', 'tel', 'email'];
  const NFS = ['', 'whatsapp', 'email']; // nota fiscal pedida no orçamento; indefinido = orçamento anterior à pergunta
  const soma = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36).padStart(7, '0').slice(-5); };
  function codificar(o) {
    const a = [1, o.lid, o.n, o.em, o.dias, EMP.map(k => o.emp[k] || ''), o.itens.map(i => i.d ? [i.pid, i.q, i.p == null ? null : Math.round(i.p * 100), i.d] : [i.pid, i.q, i.p == null ? null : Math.round(i.p * 100)]), o.desc ? [o.desc.t, o.desc.v] : 0, o.obs || '', o.v || 1, Math.max(0, SIT.indexOf(o.sit)),
      !o.ent ? 0 : o.ent.t === 'r' ? ['r'] : ['e', o.ent.b, o.ent.v == null ? null : Math.round(o.ent.v * 100), o.ent.end || ''], o.pedido ? [o.itens.map((i, k) => o.pedido.pids.includes(i.pid) ? k : -1).filter(k => k >= 0), o.pedido.quanto || '', o.pedido.motivo || ''] : 0,
      o.esc ? [o.esc.pay, o.esc.nf || '', o.esc.num || 0, o.esc.quando || ''] : 0, o.nf == null ? 0 : NFS.indexOf(o.nf) + 1];
    const b = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(a)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return soma(b) + b;
  }
  // null = link cortado ou alterado
  function decodificar(t) {
    try {
      const c = String(t || ''), b = c.slice(5); if (!b || soma(b) !== c.slice(0, 5)) return null;
      const a = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b.replace(/-/g, '+').replace(/_/g, '/')), x => x.charCodeAt(0))));
      if (a[0] !== 1 || !/^(multclean|multseg)$/.test(a[1]) || !/^\d{4}-\d\d-\d\d$/.test(a[3]) || !a[6].length) return null;
      const emp = {}; EMP.forEach((k, i) => { emp[k] = String(a[5][i] || ''); });
      const itens = a[6].map(i => ({ pid: String(i[0]), q: +i[1] || 1, p: i[2] == null ? null : i[2] / 100, d: +i[3] || 0 })), e = a[11], p = a[12];
      return { lid: a[1], n: String(a[2]), em: a[3], dias: +a[4], emp, itens, desc: a[7] ? { t: a[7][0], v: +a[7][1] } : null, obs: String(a[8] || ''), v: +a[9] || 1, sit: SIT[+a[10] || 0] || 'novo',
        ent: !e ? null : e[0] === 'r' ? { t: 'r' } : { t: 'e', b: String(e[1]), v: e[2] == null ? null : e[2] / 100, end: String(e[3] || '') }, pedido: p ? { pids: p[0].map(k => (itens[k] || {}).pid).filter(Boolean), quanto: String(p[1] || ''), motivo: String(p[2] || '') } : null,
        esc: a[13] ? { pay: String(a[13][0]), nf: String(a[13][1] || ''), num: +a[13][2] || 0, quando: String(a[13][3] || '') } : null, nf: a[14] ? NFS[a[14] - 1] : undefined };
    } catch (e) { return null; }
  }
  const link = o => new URL('orcamento/', raiz).href + '#' + codificar(o);

  /* ---------- guardados neste aparelho (o painel lê daqui) ---------- */
  const K = lid => 'gm-' + lid + '-orcamentos';
  const lista = lid => { try { const a = JSON.parse(localStorage.getItem(K(lid)) || '[]'); return Array.isArray(a) ? a.filter(o => o && o.n && o.emp && Array.isArray(o.itens)).map(o => { if (!SIT.includes(o.sit)) o.sit = o.sit === 'respondido' ? 'aprovado' : 'avaliacao'; if (o.pedido && !o.pedido.pids) o.pedido.pids = o.pedido.pid ? [o.pedido.pid] : []; return o; }) : []; } catch (e) { return []; } };
  const gravar = (lid, a) => { try { localStorage.setItem(K(lid), JSON.stringify(a)); return true; } catch (e) { return false; } };
  // muda um orçamento guardado; devolve o objeto ou null se ele não está neste aparelho
  function mudar(lid, n, fn) { const a = lista(lid), o = a.find(x => x.n === n); if (!o) return null; fn(o); o.atualizado_em = new Date().toISOString(); return gravar(lid, a) ? o : null; }

  // guarda um orçamento que chegou por link; fica a versão mais nova, ou a situação mais adiantada da mesma versão
  function receber(o) {
    const a = lista(o.lid), k = a.findIndex(x => x.n === o.n), z = a[k]; if (z && (z.pedido_num || z.v > o.v || (z.v === o.v && SIT.indexOf(z.sit) >= SIT.indexOf(o.sit)))) return 'igual';
    const n = Object.assign({ criado_em: new Date().toISOString() }, z, o, { arquivado: false }); if (k < 0) a.unshift(n); else a[k] = n; return gravar(o.lid, a) ? (z ? 'atualizado' : 'novo') : null;
  }
  // orçamento aprovado -> pedido. Preços, desconto e frete ficam como a loja aprovou. esc: { pay, nf, num, quando }
  // o.orcamento liga o pedido ao orçamento; quem chama põe id, número, situação e boleto
  function paraPedido(o) {
    const c = conta(o), e = o.ent && o.ent.t === 'e', E = o.emp;
    return { nome: E.nome, tel: E.tel.replace(/\D/g, ''), tel_fmt: E.tel, tipo: e ? 'entrega' : 'retirada', bairro: e ? o.ent.b : '', endereco: e ? o.ent.end || E.end + ', ' + E.bairro + (o.ent.b === FORA ? ', ' + E.cidade : '') : '',
      itens: o.itens.map((i, k) => ({ pid: i.pid, nome: i.nome, det: i.det, q: i.q, preco: c.linhas[k].un, ean: i.cod && i.cod !== i.pid ? i.cod : '', un: !i.un || i.un === 'unidade' ? '' : i.un, falta: '' })),
      valor_pendente: c.pend || !!(e && o.ent.v == null), ...(e && o.ent.v == null ? { frete_pendente: true } : { frete_loja: true }), subtotal: r2(c.produtos + dgDe(o)), desconto: dgDe(o), taxa: c.frete, total: c.total, cupom: '', obs: o.obs, orcamento: { n: o.n, v: o.v, contato: E.contato } };
  }
  // só o desconto no total; o de cada produto já está no preço
  const dgDe = o => { const c = conta(o), b = r2(o.itens.reduce((a, i, k) => a + r2((i.p || 0) * i.q) - (c.linhas[k].tot || 0), 0)); return r2(c.desconto - b); };
  const nfDe = (o, por) => ({ doc: o.emp.doc, nome: o.emp.nome, ie: o.emp.ie, endereco: o.emp.end + ', ' + o.emp.bairro, cep: o.emp.cep, cidade: o.emp.cidade, por, email: por === 'email' ? o.emp.email : '' });
  const nfTxt = o => o.nf == null ? '' : o.nf === '' ? 'Não pediu' : o.nf === 'email' ? 'Sim, por e-mail' : 'Sim, pelo WhatsApp';
  const doTexto = t => { const m = /orcamento\/?#([\w-]+)/.exec(String(t || '')); return m ? decodificar(m[1]) : null; };
  // o que o cliente pediu de desconto, em palavras
  const pedidoTxt = o => { const p = o.pedido; if (!p) return ''; const n = p.pids.map(x => o.itens.find(i => i.pid === x)).filter(Boolean).map(i => i.nome + (i.det ? ' (' + i.det + ')' : '')); return (p.quanto ? p.quanto + ' ' : '') + (n.length ? 'em ' + n.join('; ') : 'no total'); };

  /* ---------- nomes, códigos e NCM ---------- */
  let _ncm = null;
  const ncm = () => _ncm = _ncm || fetch(raiz + 'dados/ncm.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => { _ncm = null; return {}; });
  const ncmFmt = v => /^\d{8}$/.test(v || '') ? v.slice(0, 4) + '.' + v.slice(4, 6) + '.' + v.slice(6) : '';
  // completa cada item com o que está no catálogo da loja
  async function completar(o) {
    const [F, N] = await Promise.all([window.DADOS.carregar(o.lid, true), ncm()]), m = {}; F.forEach(f => f.s.forEach(s => { m[s[0]] = [f, s]; }));
    o.itens.forEach(i => { const r = m[i.pid]; i.nome = r ? r[0].n : 'Produto fora do catálogo'; i.det = r ? (r[1][4] || []).filter(Boolean).join(' · ') : ''; i.cod = (r && r[1][2]) || i.pid; i.un = (r && r[1][3]) || 'unidade'; i.ncm = ncmFmt(N[i.pid]); });
    return o;
  }
  const UN = { unidade: 'UN', pacote: 'PCT', caixa: 'CX', fardo: 'FD', rolo: 'RL', cartela: 'CART', bombona: 'BB', jogo: 'JG', kg: 'KG', metro: 'M', par: 'PAR' };
  const un = u => UN[u] || String(u || 'UN').toUpperCase().slice(0, 5);

  /* ---------- PDF ---------- */
  let _lib = null;
  const lib = () => _lib = _lib || new Promise((ok, no) => { if (window.jspdf) return ok(window.jspdf.jsPDF); const s = document.createElement('script'); s.src = raiz + 'comum/jspdf.umd.min.js?v=4.2.1'; s.onload = () => ok(window.jspdf.jsPDF); s.onerror = () => { _lib = null; no(new Error('jspdf')); }; document.head.appendChild(s); });
  const logo = lid => fetch(raiz + 'img/pdf-' + lid + '.png').then(r => r.blob()).then(b => new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); })).catch(() => null);
  // a fonte padrão do PDF só tem letras latinas
  const lat = t => String(t == null ? '' : t).replace(/[“”″]/g, '"').replace(/[‘’′]/g, "'").replace(/[–—−]/g, '-').replace(/×/g, 'x').replace(/…/g, '...').replace(/[^\x20-\x7e\xa0-\xff\n]/g, '');

  // o: orçamento já completado. L: dados da loja { nome, cnpj, ie, endereco, telefone, email, frete }
  async function pdf(o, L) {
    const [J, img] = await Promise.all([lib(), logo(o.lid)]), d = new J({ unit: 'mm', format: 'a4', compress: true }), c = conta(o), E = o.emp;
    const X = 12, W = 186, FIM = 280, AZ = [36, 54, 112], CZ = [81, 93, 124], LN = [205, 211, 224]; let y = 12;
    const cor = a => d.setTextColor(a[0], a[1], a[2]), fonte = (t, b) => { d.setFont('helvetica', b ? 'bold' : 'normal'); d.setFontSize(t); };
    const tx = (t, x, yy, op) => d.text(lat(t), x, yy, op);
    d.setProperties({ title: 'Orçamento ' + o.n, author: L.nome, subject: E.nome });
    d.setDrawColor(...LN); d.setLineWidth(.25);

    // loja
    if (img) { const lg = o.lid === 'multclean' ? [40, 24.9] : [42, 13.2]; d.addImage(img, 'PNG', X, y + (25 - lg[1]) / 2, lg[0], lg[1]); }
    const lx = X + 47; cor(AZ); fonte(13, 1); tx(L.nome, lx, y + 4.5); cor(CZ); fonte(8.5);
    let ly = y + 10; [['CNPJ: ' + L.cnpj, L.ie && 'Inscrição estadual: ' + L.ie].filter(Boolean).join('   '), ...d.splitTextToSize(lat(L.endereco), 88), ['WhatsApp: ' + L.telefone, L.email].filter(Boolean).join('   ')].forEach(t => { tx(t, lx, ly); ly += 4.3; });
    d.setFillColor(...AZ); d.roundedRect(X + W - 46, y, 46, 25, 2.5, 2.5, 'F'); d.setTextColor(255); fonte(9); const bx = X + W - 23; tx('ORÇAMENTO', bx, y + 6, { align: 'center' }); fonte(14, 1); tx('Nº ' + o.n, bx, y + 12.5, { align: 'center' });
    fonte(8.5); tx('Emitido em ' + dBR(o.em), bx, y + 18, { align: 'center' }); fonte(8.5, 1); tx('Válido até ' + dBR(ate(o)), bx, y + 22.3, { align: 'center' }); y += 31;

    // cliente
    const G = [[['Cliente', E.nome], [E.doc.replace(/\D/g, '').length === 14 ? 'CNPJ' : 'CPF', E.doc]], [['Endereço', E.end], ['Inscrição estadual', E.ie || 'Não informada']], [['Bairro', E.bairro], ['Cidade', E.cidade + (E.cep ? ', CEP ' + E.cep : '')]], [['Contato', E.contato], ['WhatsApp e e-mail', [E.tel, E.email].filter(Boolean).join('\n')]]].concat(o.ent ? [[['Como vai receber', recebe(o)], ['Frete', freteTxt(o)]]] : []);
    // nome, endereço e e-mail compridos quebram em mais linhas: documento formal não corta dado
    const Q = G.map((l, k) => l.map(([r, v], z) => { fonte(9.5, k === 0); return [r, d.splitTextToSize(lat(v || '-'), z ? 66 : 104)]; })), al = Q.map(l => 5 + Math.max(l[0][1].length, l[1][1].length) * 4.1), hC = al.reduce((a, b) => a + b, 0) + 4;
    d.roundedRect(X, y, W, hC, 2.5, 2.5, 'S'); let gy = y;
    Q.forEach((l, k) => { [[l[0], X + 4], [l[1], X + 114]].forEach(([p, x]) => { fonte(7.5); cor(CZ); tx(p[0], x, gy + 5); fonte(9.5, k === 0); d.setTextColor(26, 36, 68); p[1].forEach((t, q) => d.text(t, x, gy + 9.2 + q * 4.1)); }); gy += al[k]; }); y += hC + 6;

    // produtos
    const temD = o.itens.some(i => i.d), C = [['Código', 29, 'l'], ['Descrição', 0, 'l'], ['NCM', 20, 'l'], ['Un.', 11, 'l'], ['Qtde.', 13, 'r'], ['Valor unit.', 21, 'r']].concat(temD ? [['Desc.', 13, 'r']] : [], [['Total', 24, 'r']]);
    C[1][1] = W - C.reduce((a, k) => a + k[1], 0); let xx = X; C.forEach(k => { k[3] = xx; xx += k[1]; });
    const cel = (k, t, yy) => k[2] === 'r' ? tx(t, k[3] + k[1] - 2, yy, { align: 'right' }) : tx(t, k[3] + 2, yy);
    const cab = () => { d.setFillColor(...AZ); d.rect(X, y, W, 7.5, 'F'); d.setTextColor(255); fonte(8.5, 1); C.forEach(k => cel(k, k[0], y + 5)); y += 7.5; };
    const nova = () => { d.addPage(); y = 14; };
    cab();
    o.itens.forEach((i, n) => {
      fonte(9); const nm = d.splitTextToSize(lat(i.nome + (i.det ? ' · ' + i.det : '')), C[1][1] - 4), h = Math.max(7, nm.length * 4 + 3);
      if (y + h > FIM - 6) { nova(); cab(); }
      if (n % 2) { d.setFillColor(244, 247, 252); d.rect(X, y, W, h, 'F'); }
      d.setTextColor(26, 36, 68); fonte(9); const t = c.linhas[n], v = [i.cod, null, i.ncm, un(i.un), String(i.q).replace(/\B(?=(\d{3})+(?!\d))/g, '.'), i.p == null ? 'a confirmar' : num(i.p)].concat(temD ? [i.d ? pct(i.d) : ''] : [], [t.tot == null ? 'a confirmar' : num(t.tot)]);
      C.forEach((k, j) => { fonte(j === 0 || j === 2 ? 8.5 : 9, j === C.length - 1); if (j === 1) nm.forEach((s, q) => d.text(s, k[3] + 2, y + 4.8 + q * 4)); else cel(k, v[j], y + 4.8); }); y += h; d.line(X, y, X + W, y);
    });

    // totais e observações
    const T = [['Valor dos produtos', brl(c.bruto)]].concat(c.desconto ? [['Desconto' + (o.desc && o.desc.t === 'pct' && !temD ? ' (' + pct(o.desc.v) + ')' : ''), '- ' + brl(c.desconto)]] : [], [[freteNome(o), freteTxt(o, L.frete)]]);
    fonte(9); const ob = d.splitTextToSize(lat([o.obs, c.pend ? 'Há produtos com valor a confirmar. O total é parcial.' : '', c.semFrete ? 'O frete será combinado com a loja e não está no total.' : ''].filter(Boolean).join('\n') || 'Sem observações.'), 96), hT = Math.max(T.length * 6 + 16, ob.length * 4.2 + 8);
    y += 6; if (y + hT + 34 > FIM) nova();
    fonte(9.5, 1); cor(AZ); tx('Observações', X, y + 4); fonte(9); d.setTextColor(26, 36, 68); ob.forEach((s, q) => d.text(s, X, y + 9.5 + q * 4.2));
    const tX = X + W - 78; let ty = y + 4; T.forEach(l => { fonte(9.5); cor(CZ); { let r = lat(l[0]); while (d.getTextWidth(r) > 52) r = r.slice(0, -5) + '...)'; d.text(r, tX, ty); } d.setTextColor(26, 36, 68); tx(l[1], X + W - 2, ty, { align: 'right' }); ty += 6; });
    d.setFillColor(226, 244, 252); d.roundedRect(tX - 3, ty - 3, 81, 11, 2, 2, 'F'); cor(AZ); fonte(12, 1); tx(c.pend ? 'Total parcial' : 'Total', tX, ty + 4.3); tx(brl(c.total), X + W - 2, ty + 4.3, { align: 'right' });
    y += hT + 16; d.setDrawColor(120, 130, 155); [[X, 50, 'Data'], [X + 58, 128, 'Nome e assinatura de quem aprova']].forEach(([x, w, t]) => { d.line(x, y, x + w, y); fonte(8); cor(CZ); tx(t, x, y + 4); });

    const np = d.getNumberOfPages(); for (let p = 1; p <= np; p++) { d.setPage(p); fonte(7.5); cor(CZ); tx('Orçamento nº ' + o.n + ' da ' + L.nome + '. Não vale como nota fiscal. Preços válidos até ' + dBR(ate(o)) + '.', X, 289); tx('Página ' + p + ' de ' + np, X + W, 289, { align: 'right' }); if (L.previa) { fonte(8.5, 1); d.setTextColor(138, 28, 18); tx(L.previa, X, 284.5); } }
    return d;
  }
  const arquivo = o => 'Orcamento-' + o.n + '-' + (o.lid === 'multseg' ? 'MultSeg' : 'MultClean') + '.pdf';
  // dados da loja para o PDF, a partir do config.js
  function daLoja(C) { const j = C.loja || {}, e = j.empresa || {}, q = j.orcamento || {}; return { nome: e.nome || C.nome, cnpj: e.cnpj || '', ie: q.ie || '', endereco: (j.retirada || {}).endereco || e.endereco || '', telefone: C.whatsappFormatado || '', email: (C.redes || {}).email || '', frete: q.frete || 'A combinar', previa: q.previa || '' }; }

  return { paraPedido, nfTxt, nfDe, dgDe, SIT, FORA, taxa, freteNome, freteTxt, recebe, receber, doTexto, pedidoTxt, raiz, brl, pct, dBR, ymd, ate, vencido, conta, numero, codificar, decodificar, link, lista, gravar, mudar, completar, pdf, arquivo, daLoja, K, EMP };
})();
