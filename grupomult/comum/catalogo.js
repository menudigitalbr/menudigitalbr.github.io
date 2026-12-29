/* Grupo Mult · Catálogo para muitos produtos. O mesmo código atende as duas lojas; a cara de cada uma vem do config.js.
   Início -> corredor -> tipo -> produto, com busca em qualquer ponto. Nenhuma lista passa de ~80 cartões. */
(function () {
const CFG = window.CARDAPIO, M = window.MOTOR, B = window.BUSCA, ID = CFG.id;
let IR = CFG.irma;
const $ = id => document.getElementById(id), vw = $('vw');
// modo orçamento (?orcamento): o mesmo catálogo, com carrinho separado, sem aluguel e com PDF no fim (comum/orcamento.js)
// O normal da loja é pedido (Renato, 29/12/2026). O ?orcamento sai do endereço logo ao entrar, para não ficar no histórico nem nos favoritos:
// o modo vale só nesta aba, continua ao recarregar ou voltar e termina ao gerar o PDF, tocar em "Sair" ou abrir a loja de novo
const K_ORC = 'gm-modo-orc', ORC = (() => {
  let q = new URLSearchParams(location.search).has('orcamento');
  try {
    if (q) { sessionStorage.setItem(K_ORC, '1'); history.replaceState(history.state, '', location.pathname + location.hash); }
    else { const n = performance.getEntriesByType('navigation')[0]; if (n && n.type !== 'navigate' && sessionStorage.getItem(K_ORC)) q = true; else sessionStorage.removeItem(K_ORC); }
  } catch (e) { }
  return q;
})(), PED = ORC ? 'orçamento' : 'pedido';
// pedido a partir de um orçamento aprovado (?deorcamento): o orcamento/ deixa os dados na aba. Produtos, desconto e frete ficam travados
const K_DO = 'gm-do-orc', DOC = (() => {
  try {
    const q = new URLSearchParams(location.search).has('deorcamento'), n = performance.getEntriesByType('navigation')[0], volta = n && n.type !== 'navigate' && sessionStorage.getItem('gm-modo-do');
    if (!q && !volta) { sessionStorage.removeItem('gm-modo-do'); return null; }
    const o = JSON.parse(sessionStorage.getItem(K_DO) || 'null'); if (!o || o.lid !== ID || window.ORCAMENTO.vencido(o)) return null;
    sessionStorage.setItem('gm-modo-do', '1'); if (q) history.replaceState(history.state, '', location.pathname + location.hash); return o;
  } catch (e) { return null; }
})();
if (DOC) document.documentElement.classList.add('doorc');
// página que o navegador guardou inteira na memória ao gerar o PDF: volta como pedido
addEventListener('pageshow', e => { try { if (e.persisted && ORC !== !!sessionStorage.getItem(K_ORC)) location.reload(); } catch (x) { } });
if (ORC) { document.documentElement.classList.add('orc'); IR = Object.assign({}, IR, { url: IR.url + '?orcamento' }); }
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = v => 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const pl = (n, a, b) => n.toLocaleString('pt-BR') + ' ' + (n === 1 ? a : b);
const ler = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const DEPS = M.DEPTOS.filter(d => d.loja === ID), EIXO = {}; M.EIXOS.forEach(e => { EIXO[e[0]] = e[1]; });

/* ---------- dados ---------- */
let F = [], IDX = [], porId = {}, porSku = {}, porTipo = {}, porDep = {}, nItens = 0, IRMA = null, pronto = false;
function organizar(fams) {
  F = fams; porId = {}; porSku = {}; porTipo = {}; porDep = {}; nItens = 0;
  F.forEach(f => { porId[f.i] = f; f.d = M.TIPOS[f.t].depto; (porTipo[f.t] = porTipo[f.t] || []).push(f); (porDep[f.d] = porDep[f.d] || []).push(f); f.s.forEach((s, k) => { porSku[s[0]] = [f, k]; nItens++; }); });
  IDX = B.indexar(F);
}
const carregarIrma = () => IRMA = IRMA || window.DADOS.carregar(IR.id).then(l => { const sk = {}; l.forEach(f => f.s.forEach((s, k) => { sk[s[0]] = [f, k]; })); return { l, idx: B.indexar(l), sk }; }).catch(() => { IRMA = null; return { l: [], idx: [], sk: {} }; });
const tiposDe = d => Object.keys(porTipo).filter(t => M.TIPOS[t].depto === d).sort((a, b) => porTipo[b].length - porTipo[a].length);
const vende = s => !s.esg, preco = s => s[1] > 0 ? s[1] : null;
function faixa(f) { const l = f.s.filter(vende), v = (l.length ? l : f.s).map(preco).filter(x => x != null); return v.length ? [Math.min(...v), Math.max(...v), v.length < f.s.length] : null; }
const temPromo = f => f.s.some(s => s.de && vende(s)), esgotado = f => f.s.every(s => s.esg);

/* ---------- pedido ---------- */
const K_CART = 'gm-' + ID + '-cart' + (DOC ? '-do-' + DOC.n + '-' + DOC.v : ORC ? '-orc' : '');
const cart = (() => { const c = ler(K_CART, []); return Array.isArray(c) ? c.filter(x => x && typeof x === 'object' && x.name && x.q > 0) : []; })();
if (DOC && !cart.length) window.ORCAMENTO.paraPedido(DOC).itens.forEach(i => cart.push({ key: i.pid, pid: i.pid, name: i.nome, det: i.det, price: i.preco, q: i.q, ean: i.ean, un: i.un }));
const save = () => gravar(K_CART, cart);
const linhaDe = (f, s) => ({ key: s[0], pid: s[0], fid: f.i, name: f.n, det: (s[4] || []).filter(Boolean).join(' · '), price: preco(s), q: 1, ean: s[2] || '', un: s[3] || '' });
function add(f, k, q) { const s = f.s[k]; if (!s || s.esg) return false; const ex = cart.find(c => c.pid === s[0]); if (ex) { ex.q = Math.min(9999, ex.q + q); } else cart.push(Object.assign(linhaDe(f, s), { q })); save(); return true; }
const addSku = (pid, q) => { if (alTam(pid)) { alugar(alTam(pid), q || 1); CK.bag(); return true; } const r = porSku[pid]; if (!r || !add(r[0], r[1], q || 1)) return false; CK.bag(); return true; };
// aluguel de enceradeira (config.js > aluguel): a quantidade no pedido é o número de diárias
const AL = ORC ? null : CFG.aluguel, alPid = t => 'aluguel-' + t, alTam = pid => AL && (AL.tamanhos.find(x => alPid(x[0]) === pid) || [])[0];
const linhaAl = (t, q) => ({ key: alPid(t), pid: alPid(t), name: AL.titulo + ' ' + t + ' mm', det: AL.volts + ' V, diária de ' + brl(AL.diaria), price: AL.diaria, q, ean: '', un: 'diária', al: 1 });
function alugar(t, q) { const ex = cart.find(c => c.pid === alPid(t)); if (ex) ex.q = q; else cart.push(linhaAl(t, q)); save(); }
const noPedido = f => { const ids = new Set(f.s.map(s => s[0])); return cart.reduce((a, c) => a + (ids.has(c.pid) ? c.q : 0), 0); };
let tT = 0; function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => e.classList.remove('on'), 3200); }

/* ---------- peças ---------- */
// o mesmo botão em todo produto: "Adicionar" ou quantos já estão no pedido. Com mais de uma opção, abre a janela já nas opções
const rotulo = n => n ? `<b>✓ ${n}</b><span> no ${PED}</span>` : 'Adicionar';
function figura(f, s) {
  const t = M.TIPOS[f.t], iC = f.e ? f.e.indexOf('cor') : -1, cor = s && iC >= 0 ? String((s[4] || [])[iC] || '').split(' / ')[0] : f.c;
  const src = (s && s.foto) || f.img; if (src) return `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`;
  return ICONE(t.icone, M.HEX[cor] || '');
}
function medida(f, s) { const i = f.e ? f.e.indexOf('med') : -1; if (s && i >= 0) return (s[4] || [])[i] || ''; if (f.b) return f.b; if (i >= 0) { const v = [...new Set(f.s.map(x => x[4][i]).filter(Boolean))]; return v.length === 1 ? v[0] : ''; } return ''; }
const PLU = { tam: ['tamanho', 'tamanhos'], num: ['número', 'números'], med: ['medida', 'medidas'], aroma: ['fragrância', 'fragrâncias'], cor: ['cor', 'cores'], qtd: ['embalagem', 'embalagens'], volt: ['voltagem', 'voltagens'] };
const opcoes = f => f.e ? f.e.map((e, i) => { const n = new Set(f.s.map(s => s[4][i]).filter(Boolean)).size; return n > 1 ? n + ' ' + PLU[e][1] : ''; }).filter(Boolean).join(' · ') : '';
function precoHTML(f, s) {
  if (s) { const p = preco(s); return p == null ? '<span class="pr ac"><b>Preço sob consulta</b></span>' : `<span class="pr">${s.de ? `<small><s>${brl(s.de)}</s></small>` : ''}<b>${brl(p)}</b>${s[3] ? `<small>por ${esc(s[3])}</small>` : ''}</span>`; }
  const x = faixa(f); if (!x) return '<span class="pr ac"><b>Preço sob consulta</b></span>';
  if (f.s.length === 1) return precoHTML(f, f.s[0]);
  return `<span class="pr">${x[0] !== x[1] ? '<small>a partir de</small>' : ''}<b>${brl(x[0])}</b></span>`;
}
// k: opção que a busca ou o filtro escolheu
function cartao(f, k) {
  const s = k != null ? f.s[k] : null, um = f.s.length === 1, n = noPedido(f), esg = esgotado(f), md = medida(f, s), op = s && !um ? (s[4] || []).filter(Boolean).join(' · ') : opcoes(f), pr = precoHTML(f, s);
  const bt = esg ? '' : `<button type="button" class="pl${n ? ' n' : ''}" data-mais="${f.i}"${k != null ? ` data-k="${k}"` : ''} data-n="${n}" aria-label="${n ? n + ' no ' + PED + ', adicionar mais' : um ? 'Adicionar' : 'Adicionar, com opções'}: ${esc(f.n)}">${rotulo(n)}</button>`;
  return `<article class="cd${esg ? ' off' : ''}"><span class="tl">${figura(f, s)}${md ? `<span class="md">${esc(md)}</span>` : ''}${temPromo(f) ? '<span class="pc">Oferta</span>' : ''}</span><span class="mk">${esc(f.m || '')}</span><button type="button" class="nm" data-abre="${f.i}"${k != null ? ` data-k="${k}"` : ''}>${esc(f.n)}</button><span class="lo">${op ? `<span class="op">${esc(op)}</span>` : ''}${esg ? '<span class="op">Esgotado</span>' : ''}${pr}</span><span class="pz">${pr}${bt}</span></article>`;
}
const prateleira = (tit, l, href, tot) => `<section class="sv"><div class="sh"><h2>${esc(tit)}</h2>${href ? `<a href="${href}">Ver ${tot > l.length ? 'todos (' + tot + ')' : 'todos'}</a>` : ''}</div>${crAbre('sv-' + tit, 'Produtos anteriores', 'Próximos produtos')}<div class="rw">${l.map(x => Array.isArray(x) ? cartao(x[0], x[1]) : cartao(x)).join('')}${href && tot > l.length ? `<a class="mr" href="${href}">Ver mais<br>${tot - l.length} produtos</a>` : ''}</div></div></section>`;
// numa prateleira aparecem primeiro os marcados no painel, os com foto, os com preço e os com mais opções
const vitrine = l => l.slice().sort((a, b) => (b.top - a.top) || (!!b.img - !!a.img) || (!!faixa(b) - !!faixa(a)) || b.s.length - a.s.length || a.n.localeCompare(b.n, 'pt-BR'));

/* ---------- telas ---------- */
const FT = CFG.fotosTipos || {};
const SETA = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
const crX = {}; // onde cada carrossel parou, para quem volta à página
const crRO = window.ResizeObserver ? new ResizeObserver(l => l.forEach(x => x.target.dispatchEvent(new Event('scroll')))) : null;
// Seta: calcula o ponto exato onde parar, sempre em cima de um cartão e nunca antes do começo ou depois do fim.
// (o Safari do iPhone não segura o scrollBy nos limites: o carrossel parava fora do lugar)
function anda(c, dir) {
  const fim = Math.max(0, c.scrollWidth - c.clientWidth), pad = parseFloat(getComputedStyle(c).paddingLeft) || 0, lim = v => Math.min(fim, Math.max(0, v));
  const agora = c.alvo && Date.now() - c.alvo[1] < 500 ? c.alvo[0] : lim(c.scrollLeft), base = c.getBoundingClientRect().left + pad - c.scrollLeft, tela = c.clientWidth - 2 * pad;
  const l = [...c.children].map(e => { const r = e.getBoundingClientRect(); return [r.left - base, r.width]; });
  let x;
  if (dir > 0) { x = l.find(p => p[0] > agora + 4 && p[0] + p[1] > agora + tela + 4); x = x ? x[0] : fim; }
  else { x = l.find(p => p[0] >= agora - tela - 4); x = x && x[0] < agora - 4 ? x[0] : (l.filter(p => p[0] < agora - 4).pop() || [0])[0]; }
  x = Math.round(lim(x)); c.alvo = [x, Date.now()];
  c.scrollTo({ left: x, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}
function carrosseis(raiz) {
  if (crRO && raiz === vw) crRO.disconnect();
  raiz.querySelectorAll('.crw').forEach(w => {
    const k = w.dataset.k, c = w.lastElementChild, bs = [...w.querySelectorAll('.crb')];
    const ui = () => { const fim = c.scrollWidth - c.clientWidth; if (raiz === vw) crX[k] = Math.min(Math.max(0, fim), Math.max(0, c.scrollLeft)); w.classList.toggle('so', fim < 4); bs[0].disabled = c.scrollLeft < 4; bs[1].disabled = c.scrollLeft > fim - 4; };
    bs.forEach(b => { b.onclick = () => anda(c, +b.dataset.cr); });
    c.addEventListener('scroll', ui, { passive: true }); if (raiz === vw && crX[k]) c.scrollLeft = crX[k]; ui(); if (crRO) crRO.observe(c);
  });
  if (raiz === vw) crRO && document.querySelectorAll('#sheet .crw').forEach(w => crRO.observe(w.lastElementChild));
}
const crAbre = (k, ant, prox) => `<div class="crw" data-k="${k}"><button type="button" class="crb" data-cr="-1" aria-label="${ant}">${SETA(-1)}</button><button type="button" class="crb" data-cr="1" aria-label="${prox}">${SETA(1)}</button>`;
// no computador, os atalhos ocupam uma linha só: os que não cabem ficam de fora
function atalhos() { const l = [...vw.querySelectorAll('.qk a')], t = l.length ? l[0].offsetTop : 0; l.forEach(a => { a.inert = a.offsetTop > t + 4; }); }
addEventListener('resize', () => { atalhos(); });
function telaInicio() {
  const A = CFG.abertura, qk = (CFG.rapidas || []).filter(t => porTipo[t]);
  const ped = ler('gm-' + ID + '-pedidos', []), vis = ler('gm-' + ID + '-vistos', []);
  const comp = []; (Array.isArray(ped) ? ped : []).forEach(o => (o.itens || []).forEach(i => { const r = porSku[i.pid]; if (r && !comp.includes(r[0])) comp.push(r[0]); }));
  const vs = vis.map(i => porId[i]).filter(Boolean), top = F.filter(f => f.top && !esgotado(f)), pro = F.filter(f => temPromo(f) && !esgotado(f));
  vw.innerHTML = `<section class="hr"><div class="gw" aria-hidden="true" style="--n:${A.palavra.length}">${esc(A.palavra)}</div><div class="wrap"><div><h1>${esc(A.titulo)}</h1>${[['spc', A.texto], ['scel', A.textoCel || A.texto]].map(x => `<p class="sb ${x[0]}">${esc(x[1].replace('{itens}', (Math.floor(nItens / 50) * 50).toLocaleString('pt-BR')))}</p>`).join('')}</div><div class="fx" aria-hidden="true">${A.fotos.map(x => `<img src="${esc(x)}" alt="">`).join('')}</div>
    <div class="bx"><button type="button" class="bq" data-busca><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.800-3.800"/></svg><span>${esc(A.busca)}</span><em>Buscar</em></button><a class="lpt" href="#/lista"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4.500" width="14" height="16.500" rx="2.500"/><path d="M9 4.500V3h6v1.500M8.500 10l1 1 1.700-1.900M8.500 15.500l1 1 1.700-1.900M13.500 10.500h2.500M13.500 16h2.500"/></svg><span><i>${ORC ? 'Orçamento' : 'Pedido'} rápido</i><b>Já tem a lista pronta?</b><small>Cole do WhatsApp ou da planilha</small></span><em>Colar lista</em></a>${ORC ? '' : `<a class="lpt orq" href="?orcamento#/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg><span><i>Para empresas</i><b>Orçamento em PDF</b><small>Com CNPJ, código e NCM</small></span><em>Solicitar orçamento</em></a><p class="orm">É empresa? <a href="?orcamento#/">Orçamento em PDF</a> ou <a href="../conta/">Login</a></p>`}<div class="qk" aria-label="Atalhos">${qk.map(t => `<a href="#/c/${M.TIPOS[t].depto}/${t}">${esc((CFG.apelidos || {})[t] || M.TIPOS[t].nome)}</a>`).join('')}</div></div></div></section>
  ${comp.length ? `<div class="wrap">${prateleira('Compre de novo', comp.slice(0, 12))}</div>` : ''}${top.length ? `<div class="wrap">${prateleira('Mais pedidos', top.slice(0, 12))}</div>` : ''}${pro.length ? `<div class="wrap">${prateleira('Ofertas', pro.slice(0, 12))}</div>` : ''}
  <section class="sc"><div class="wrap cats"><ol class="cmo" aria-label="Como fazer o ${PED}"><li><b>Escolha o produto</b><span>Pela categoria ou pela busca.</span></li><li><b>Toque em Adicionar</b><span>Repita para cada produto.</span></li>${ORC ? '<li><b>Gere o PDF</b><span>Pelo botão “Orçamento”, lá em cima.</span></li>' : '<li><b>Envie o pedido</b><span>Pelo botão “Pedido”, lá em cima.</span></li>'}</ol><p class="ajl">Ficou com dúvida? <a target="_blank" rel="noopener" href="${esc(zap(AJ))}">Fale com a loja no WhatsApp</a></p><div class="sh"><div><h2>Compre por categoria</h2><p>Toque em uma para ver os produtos. Use a seta para ver mais.</p></div></div>${crAbre('cor', 'Categorias anteriores', 'Próximas categorias')}<div class="cr">${DEPS.filter(d => porDep[d.id]).map(d => `<a href="#/c/${d.id}"><span><b>${esc(d.nome)}</b><small>${pl(porDep[d.id].length, 'produto', 'produtos')}</small></span><span class="im">${d.foto ? `<img src="${esc(window.DADOS.raiz + 'img/' + d.foto + '.webp')}" alt="" loading="lazy">` : ICONE(d.icone)}</span></a>`).join('')}</div></div></div></section>
  ${AL ? `<section class="sc"><div class="wrap"><a class="alc" href="#/aluguel"><span class="im"><img src="${esc(alFoto())}" alt="" loading="lazy"></span><span class="tx"><b>${esc(AL.titulo)}</b><small>${esc(AL.chamada)}</small><strong>${brl(AL.diaria)} <i>por dia</i></strong></span><em>Ver aluguel</em></a></div></section>` : ''}
  <section class="sc"><div class="wrap"><div class="sh"><div><h2>${esc(CFG.ambientes.titulo)}</h2><p>${esc(CFG.ambientes.texto)}</p></div></div>${crAbre('amb', 'Opções anteriores', 'Próximas opções')}<div class="amb">${CFG.ambientes.lista.map(a => `<a href="#/a/${a.id}">${ICONE(a.icone)}<b>${esc(a.nome)}</b><small>${esc(a.texto)}</small></a>`).join('')}</div></div></div></section>
  <section class="sc"><div class="wrap"><div class="bn ir"><h2>${esc(IR.titulo)}</h2><p>${esc(IR.texto)}</p><a class="btn1" href="${esc(IR.url)}">Ir para a ${esc(IR.nome)}</a></div></div></section>
  ${vs.length > 2 ? `<div class="wrap">${prateleira('Vistos por último', vs.slice(0, 12))}</div>` : ''}`;
  atalhos();
}

let lista = [], mostra = 0, PASSO = 30, obs = null;
const est = { chave: '', marca: '', ordem: '', eixo: '', valor: '' };
let vista = ler('gm-vista', '') || (innerWidth < 700 ? (CFG.vistaCelular || 'lista') : 'grade');
function filtroEixo(l) {                    // tamanho, numeração ou medida: o que melhor separa esta lista
  const c = {}; l.forEach(f => { const v = {}; if (f.x) v[f.x[0] + '|' + f.x[1]] = 1; if (f.b) v['med|' + f.b] = 1; (f.e || []).forEach((e, i) => { if (/tam|num|med/.test(e)) f.s.forEach(s => { if (s[4][i]) v[e + '|' + s[4][i]] = 1; }); }); Object.keys(v).forEach(k => { c[k] = (c[k] || 0) + 1; }); });
  for (const e of ['num', 'tam', 'med']) {
    let ks = Object.keys(c).filter(k => k.startsWith(e + '|')).map(k => [k.slice(e.length + 1), c[k]]); if (e === 'med') ks = ks.filter(k => k[1] > 1 && !/ x /.test(k[0]));
    const tot = ks.reduce((a, k) => a + k[1], 0); if (ks.length < 2 || (e !== 'med' && tot < l.length * 0.4) || (e === 'med' && tot < l.length * 0.3)) continue;
    ks = ks.sort((a, b) => b[1] - a[1]).slice(0, 14); const o = { PP: 1, P: 2, M: 3, G: 4, GG: 5, XG: 6, 'Único': 40 }, nm = v => { const m = /([\d,]+) ?(\w+)?/.exec(v); return m ? parseFloat(m[1].replace(',', '.')) * ({ ml: 1, L: 1000, g: 1, kg: 1000, mm: 1, cm: 10, m: 1000 }[m[2]] || 1) : 0; };
    ks.sort((a, b) => e === 'tam' ? (o[a[0]] || 10 + nm(a[0])) - (o[b[0]] || 10 + nm(b[0])) : nm(a[0]) - nm(b[0])); return [e, ks];
  }
  return null;
}
function skuPor(f, e, v) { if (f.x && f.x[0] === e && f.x[1] === v) return 0; if (e === 'med' && f.b === v) return 0; const i = f.e ? f.e.indexOf(e) : -1; return i < 0 ? -1 : f.s.findIndex(s => s[4][i] === v); }
// base: [{f,k}] já na ordem certa
function listar(base, chave) {
  if (est.chave !== chave) { est.chave = chave; est.marca = est.ordem = est.eixo = est.valor = ''; }
  const marcas = {}; base.forEach(o => { if (o.f.m) marcas[o.f.m] = (marcas[o.f.m] || 0) + 1; }); const ms = Object.keys(marcas).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const fx = filtroEixo(base.map(o => o.f));
  const E = vw.querySelector('[data-lista]');
  E.innerHTML = `<div class="ft">${ms.length > 1 ? `<select data-marca aria-label="Marca"><option value="">Marcas</option>${ms.map(m => `<option value="${esc(m)}">${esc(m)} (${marcas[m]})</option>`).join('')}</select>` : ''}<select data-ordem aria-label="Ordenar"><option value="">Ordenar</option><option value="az">Nome (A a Z)</option><option value="pm">Menor preço</option><option value="pM">Maior preço</option></select><div class="vt" role="group" aria-label="Visualização"><button type="button" data-vista="grade" aria-label="Ver com foto grande"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg><small>Fotos</small></button><button type="button" data-vista="lista" aria-label="Ver em lista"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg><small>Lista</small></button></div></div>
  ${fx ? `<div class="fct" data-eixo="${fx[0]}"><span>${{ num: 'Número', tam: 'Tamanho', med: 'Medida' }[fx[0]]}</span>${fx[1].map(k => `<button type="button" data-v="${esc(k[0])}">${esc(k[0])}</button>`).join('')}</div>` : ''}<div class="gd" data-gd></div><div class="mais" data-fim></div>`;
  const sm = E.querySelector('[data-marca]'), so = E.querySelector('[data-ordem]'), gd = E.querySelector('[data-gd]'), fim = E.querySelector('[data-fim]');
  function filtrar(manter) {
    let l = base; if (est.marca) l = l.filter(o => o.f.m === est.marca);
    if (est.valor) l = l.map(o => ({ f: o.f, k: skuPor(o.f, est.eixo, est.valor) })).filter(o => o.k >= 0).map(o => ({ f: o.f, k: o.f.s.length > 1 ? o.k : null }));
    if (est.ordem) { const p = o => { const x = o.k != null ? [preco(o.f.s[o.k])] : faixa(o.f); return x && x[0] != null ? x[0] : null; }; l = l.slice().sort(est.ordem === 'az' ? (a, b) => a.f.n.localeCompare(b.f.n, 'pt-BR') : (a, b) => { const x = p(a), y = p(b); return x == null ? (y == null ? 0 : 1) : y == null ? -1 : est.ordem === 'pm' ? x - y : y - x; }); }
    lista = l; const n = manter ? Math.max(PASSO, mostra) : PASSO; mostra = 0; gd.innerHTML = ''; gd.classList.toggle('li', vista === 'lista'); mais(n);
    if (sm) { sm.value = est.marca; sm.classList.toggle('on', !!est.marca); } so.value = est.ordem; so.classList.toggle('on', !!est.ordem);
    E.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === est.valor)); E.querySelectorAll('[data-vista]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vista === vista));
  }
  function mais(n) {
    const p = lista.slice(mostra, mostra + (n || PASSO)); mostra += p.length; gd.insertAdjacentHTML('beforeend', p.map(o => cartao(o.f, o.k)).join(''));
    const r = lista.length - mostra;
    fim.innerHTML = !lista.length ? '<p>Nenhum produto com esse filtro.</p><button type="button" class="btn1 cl" data-limpa>Limpar filtros</button>' : r > 0 ? `<span>${mostra} de ${lista.length}</span><button type="button" class="btn1 cl" data-mm>Mostrar mais ${Math.min(PASSO, r)}</button>` : lista.length > 8 ? `<span>Fim da lista: ${pl(lista.length, 'produto', 'produtos')}</span>` : '';
    obs && obs.disconnect(); if (r > 0 && 'IntersectionObserver' in window) { obs = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) mais(); }, { rootMargin: '500px' }); obs.observe(fim); }
  }
  const topo = () => { const b = vw.querySelector('.fb'); if (b) { const y = E.getBoundingClientRect().top + scrollY - hdH() - b.offsetHeight; if (scrollY > y) scrollTo(0, y); } };
  E.onchange = e => { if (e.target === sm) est.marca = sm.value; else if (e.target === so) est.ordem = so.value; else return; filtrar(); topo(); };
  E.onclick = e => { const v = e.target.closest('[data-v]'), w = e.target.closest('[data-vista]'); if (v) { const s = est.valor === v.dataset.v; est.valor = s ? '' : v.dataset.v; est.eixo = s ? '' : v.parentElement.dataset.eixo; filtrar(); topo(); } else if (w) { vista = w.dataset.vista; gravar('gm-vista', vista); filtrar(true); } else if (e.target.closest('[data-mm]')) mais(); else if (e.target.closest('[data-limpa]')) { est.marca = est.ordem = est.eixo = est.valor = ''; filtrar(); } };
  E.recarrega = () => { gd.querySelectorAll('.cd').forEach((c, i) => { const o = lista[i]; if (o) { const n = noPedido(o.f), b = c.querySelector('.pl'), at = b ? +b.dataset.n || 0 : 0; if (n !== at) c.outerHTML = cartao(o.f, o.k); } }); };
  filtrar(volta.n > PASSO ? (mostra = volta.n, true) : false);
}
const barraTipos = (d, at) => `<div class="fb"><div class="wrap">${crAbre('tb-' + d.id, 'Tipos anteriores', 'Próximos tipos')}<nav class="tb" aria-label="Tipos em ${esc(d.nome)}"><a href="#/c/${d.id}"${at ? '' : ' aria-current="page"'}>Tudo</a>${tiposDe(d.id).map(t => `<a href="#/c/${d.id}/${t}"${t === at ? ' aria-current="page"' : ''}>${esc(M.TIPOS[t].nome)} <small>${porTipo[t].length}</small></a>`).join('')}</nav></div></div></div>`;
function telaCorredor(id, tipo) {
  const d = DEPS.find(x => x.id === id), l = d && porDep[id]; if (!l && IR && M.DEP[id] && M.DEP[id].loja === IR.id) return telaVazia(M.DEP[id].nome + ' agora fica na ' + IR.nome, 'As duas lojas são do mesmo grupo.', `<a class="btn1" href="${esc(IR.url)}#/c/${esc(id)}">Ver na ${esc(IR.nome)}</a>`);
  if (!l) return telaVazia('Esta categoria não existe mais', 'Os produtos podem ter mudado de lugar.');
  const ts = tiposDe(id), t = tipo && porTipo[tipo] && M.TIPOS[tipo].depto === id ? tipo : '';
  if (!t && ts.length > 1) {
    const cz = ts.length > 6; // até 6 tipos cabem em duas linhas no celular; acima disso, carrossel
    vw.innerHTML = `<div class="tp"><div class="wrap"><div class="crumb"><a href="#/">‹ Categorias</a></div><h1>${esc(d.nome)}</h1><div class="sh tsh"><p class="ct">${pl(l.length, 'produto', 'produtos')} em ${pl(ts.length, 'tipo', 'tipos')}${cz ? '<span>. Use a seta para ver mais.</span>' : ''}</p></div>
    ${cz ? crAbre('ty-' + id, 'Tipos anteriores', 'Próximos tipos') : '<div>'}<nav class="ty${cz ? ' cz' : ''}" aria-label="Tipos">${ts.map(x => `<a href="#/c/${id}/${x}">${ICONE(M.TIPOS[x].icone)}<span>${esc(M.TIPOS[x].nome)}</span><small>${porTipo[x].length}</small></a>`).join('')}</nav></div>
    ${AL && id === 'maquinas' ? alLink() : ''}${ts.map(x => prateleira(M.TIPOS[x].nome, vitrine(porTipo[x]).slice(0, 8), '#/c/' + id + '/' + x, porTipo[x].length)).join('')}<div style="height:20px"></div></div></div>`; return;
  }
  const tt = t || ts[0], p = porTipo[tt];
  vw.innerHTML = `<div class="tp"><div class="wrap"><div class="crumb"><a href="#/">Categorias</a> › <a href="#/c/${id}">${esc(d.curto)}</a></div><h1>${esc(ts.length > 1 ? M.TIPOS[tt].nome : d.nome)}</h1><p class="ct">${pl(p.length, 'produto', 'produtos')}</p>${AL && tt === 'enceradeira' ? alLink() : ''}</div>${ts.length > 1 ? barraTipos(d, tt) : ''}<div class="wrap" data-lista></div></div>`;
  listar(vitrine(p).map(f => ({ f })), 'c/' + tt);
}
function centraTipo() { const a = vw.querySelector('.tb [aria-current]'); if (a) { const b = a.parentElement; b.scrollLeft = a.offsetLeft - b.offsetLeft - b.clientWidth / 2 + a.offsetWidth / 2; } }
function telaBusca(q) {
  const r = B.buscar(IDX, q);
  vw.innerHTML = `<div class="tp"><div class="wrap"><div class="crumb"><a href="#/">‹ Início</a></div><h1>“${esc(q)}”</h1><p class="ct">${r.length ? (r.parcial ? 'Nada com todas as palavras. Veja os mais parecidos:' : pl(r.length, 'produto encontrado', 'produtos encontrados')) : 'Nenhum produto encontrado na ' + esc(CFG.nome)}</p>${alBusca(q)}<div data-irma></div>${r.length ? '' : semNada(q)}</div><div class="wrap" data-lista></div></div>`;
  if (r.length) listar(r.map(x => ({ f: x.f, k: x.exato ? x.sku : null })), 'b/' + q);
  carregarIrma().then(o => { const e = vw.querySelector('[data-irma]'), x = B.buscar(o.idx, q); if (e && x.length && !x.parcial) e.innerHTML = `<a class="cx" href="${esc(IR.url)}#/b/${encodeURIComponent(q)}"><span>A <b>${esc(IR.nome)}</b> tem ${pl(x.length, 'produto', 'produtos')} para “${esc(q)}”.</span><span>Ver lá ›</span></a>`; });
}
const AJ = 'Olá! Estou no site da ' + CFG.nome + ' e preciso de ajuda para fazer meu ' + PED + '.';
const zap = t => 'https://wa.me/' + String(CFG.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(t);
const semNada = q => `<div class="vz"><p>Confira a escrita ou tente uma palavra só, como “detergente”. Também dá para buscar pelo código de barras.</p><a class="btn1" target="_blank" rel="noopener" href="${esc(zap('Olá! Procuro por "' + q + '" e não achei no catálogo da ' + CFG.nome + '. Vocês têm?'))}">Perguntar no WhatsApp</a><a class="lk" href="#/">Ver as categorias</a></div>`;
const telaVazia = (h, p, bt) => { vw.innerHTML = `<div class="wrap"><div class="vz"><h2>${esc(h)}</h2><p>${esc(p)}</p>${bt || '<a class="btn1" href="#/">Ver as categorias</a>'}</div></div>`; };
function telaAmbiente(id) {
  const a = CFG.ambientes.lista.find(x => x.id === id); if (!a) return telaVazia('Página não encontrada', 'Escolha uma categoria para continuar.');
  const ts = a.tipos.filter(t => porTipo[t]);
  vw.innerHTML = `<div class="tp"><div class="wrap"><div class="crumb"><a href="#/">‹ Início</a></div><h1>${esc(a.nome)}</h1><p class="ct">${esc(a.texto)}</p>${ts.map(t => prateleira(M.TIPOS[t].nome, vitrine(porTipo[t]).slice(0, 10), '#/c/' + M.TIPOS[t].depto + '/' + t, porTipo[t].length)).join('')}<a class="cx" style="margin:18px 0 24px" href="${esc(IR.url)}"><span>${esc(IR.texto)}</span><span>Ir para a ${esc(IR.nome)} ›</span></a></div></div>`;
}

/* ---------- lista rápida ---------- */
let LR = null, LRtxt = '';
/* ---------- aluguel de enceradeira ---------- */
const alS = { t: 0, q: 1 }, alFoto = () => window.DADOS.raiz + 'img/' + AL.foto + '.webp', diarias = n => pl(n, 'diária', 'diárias');
// aviso nas telas de quem procura enceradeira para comprar ou busca por aluguel
const alLink = () => `<a class="cx" href="#/aluguel"><span><b>${esc(AL.titulo)}</b> por ${brl(AL.diaria)} a diária.</span><span>Ver aluguel ›</span></a>`;
const alBusca = q => AL && /ALUG|LOCAC|LOCAR|DIARIA|ENCERAD/.test(M.norm(q)) ? alLink() : '';
function telaAluguel() {
  if (!AL) return telaVazia('Página não encontrada', 'Escolha uma categoria para continuar.');
  const no = AL.tamanhos.map(x => cart.find(c => c.pid === alPid(x[0]))).filter(Boolean); if (!alS.t && no.length) { alS.t = alTam(no[0].pid); alS.q = no[0].q; }
  vw.innerHTML = `<div class="tp"><div class="wrap"><div class="crumb"><a href="#/">‹ Início</a></div><h1>${esc(AL.titulo)}</h1><p class="ct">${esc(AL.chamada)}</p>
  <div class="alg"><div class="im"><img src="${esc(alFoto())}" alt=""><small>Imagem ilustrativa</small></div><div class="fm" data-al></div></div><div data-ald></div>
  ${(l => l.length ? prateleira('Costumam levar junto', l) : '')(AL.juntos.map(i => porSku[i]).filter(r => r && !r[0].s[r[1]].esg).map(r => [r[0], r[0].s.length > 1 ? r[1] : null]))}<div style="height:24px"></div></div></div>`;
  desenhaAl(); discosAl();
}
function desenhaAl() {
  const E = vw.querySelector('[data-al]'); if (!E) return; const c = alS.t && cart.find(x => x.pid === alPid(alS.t));
  E.innerHTML = `<p class="alp"><b>${brl(AL.diaria)}</b> por dia</p>
  <p class="all" id="alT">Tamanho do disco</p><div class="opts2" role="group" aria-labelledby="alT">${AL.tamanhos.map(x => `<button type="button" class="opt" data-alt="${x[0]}" aria-pressed="${x[0] === alS.t}"><b>${x[0]} mm</b><small>${esc(x[1])}</small></button>`).join('')}</div><p class="err" data-ale hidden>Escolha o tamanho do disco.</p>
  <p class="all">Quantos dias de aluguel?</p><div class="alq"><div class="qty"><button type="button" data-alq="-1"${alS.q < 2 ? ' disabled' : ''} aria-label="Menos um dia">−</button><input inputmode="numeric" maxlength="2" value="${alS.q}" data-ali aria-label="Dias de aluguel"><button type="button" data-alq="1" aria-label="Mais um dia">+</button></div><span>Total <b>${brl(AL.diaria * alS.q)}</b></span></div>
  <button type="button" class="btn1" data-ala>${c ? (c.q === alS.q ? '✓ No pedido: ' + diarias(c.q) : 'Atualizar para ' + diarias(alS.q)) : 'Adicionar aluguel ao pedido'}</button>
  <p class="all">Como funciona</p><ul class="aln">${AL.notas.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
}
// só os discos do tamanho da máquina escolhida; sem escolha, os dos dois tamanhos
function discosAl() {
  const E = vw.querySelector('[data-ald]'); if (!E) return; const ts = alS.t ? [alS.t] : AL.tamanhos.map(x => x[0]), l = [];
  (porTipo.disco || []).forEach(f => f.s.forEach((s, k) => { if (!s.esg && ts.some(t => new RegExp('(^|\\D)' + t + '(\\D|$)').test(f.n + ' ' + (s[4] || []).join(' ')))) l.push([f, f.s.length > 1 ? k : null]); }));
  E.innerHTML = l.length ? prateleira(alS.t ? 'Discos de ' + alS.t + ' mm' : 'Discos para enceradeira', l) : ''; carrosseis(E);
}
vw.addEventListener('click', e => {
  const E = e.target.closest('[data-al]'); if (!E) return; const t = e.target.closest('[data-alt]'), q = e.target.closest('[data-alq]');
  if (t) { alS.t = +t.dataset.alt; const c = cart.find(x => x.pid === alPid(alS.t)); if (c) alS.q = c.q; desenhaAl(); discosAl(); vw.querySelector(`[data-alt="${alS.t}"]`).focus({ preventScroll: true }); }
  else if (q) { alS.q = Math.min(60, Math.max(1, alS.q + +q.dataset.alq)); desenhaAl(); const b = vw.querySelector(`[data-alq="${q.dataset.alq}"]`); b && b.focus({ preventScroll: true }); }
  else if (e.target.closest('[data-ala]')) { if (!alS.t) { const x = E.querySelector('[data-ale]'); x.hidden = false; E.querySelector('.opts2').classList.add('ruim'); x.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; } alugar(alS.t, alS.q); CK.bag(); desenhaAl(); toast('Aluguel no pedido: ' + alS.t + ' mm, ' + diarias(alS.q)); }
});
vw.addEventListener('change', e => { if (e.target.matches('[data-ali]')) { alS.q = Math.min(60, Math.max(1, parseInt(e.target.value.replace(/\D/g, ''), 10) || 1)); desenhaAl(); } });
function telaLista() {
  vw.innerHTML = `<div class="tp"><div class="wrap"><div class="crumb"><a href="#/">‹ Início</a></div><h1>${ORC ? 'Orçamento' : 'Pedido'} rápido pela lista</h1><p class="ct">Para quem já tem tudo anotado. Quer escolher um por um? <a class="lk0" href="#/">Veja as categorias</a>.</p><div class="lr"><div><label class="ps" for="lrT"><i>1</i><span><b>Cole ou escreva sua lista</b><small>Um produto em cada linha, com a quantidade.</small></span></label><textarea id="lrT" placeholder="${esc(CFG.exemploLista.join('\n'))}">${esc(LRtxt)}</textarea><div class="ac0"><button type="button" class="btn1" id="lrB">Encontrar produtos</button><button type="button" class="btn1 cl" id="lrE">Ver um exemplo</button></div><p class="ex">Procura na ${esc(CFG.nome)} e na ${esc(IR.nome)} ao mesmo tempo.</p></div><div id="lrR"></div></div></div></div>`;
  $('lrB').onclick = () => { LRtxt = $('lrT').value; processar(); }; $('lrE').onclick = () => { LRtxt = $('lrT').value = CFG.exemploLista.join('\n'); processar(); };
  if (LR) desenhaLR(); else $('lrR').innerHTML = `<p class="ps"><i>2</i><span><b>Confira os produtos</b><small>Eles aparecem aqui depois que você tocar em “Encontrar produtos”.</small></span></p>`;
}
async function processar() {
  const o = await carregarIrma(), ls = LRtxt.split(/\r?\n|;/).map(B.linha).filter(Boolean).slice(0, 80);
  LR = ls.map(l => {
    if (AL && /ALUG|LOCAC|LOCAR/.test(M.norm(l.txt))) return { q: l.q, txt: l.txt, op: [], i: 0, al: 1 };
    const a = B.buscar(IDX, l.txt, 6), b = B.buscar(o.idx, l.txt, 6), op = [];
    a.forEach(x => op.push({ f: x.f, k: x.sku, n: x.n - (a.parcial ? 1 : 0), l: ID })); b.forEach(x => op.push({ f: x.f, k: x.sku, n: x.n - (b.parcial ? 1 : 0) - 0.02, l: IR.id }));
    op.sort((x, y) => y.n - x.n); return { q: l.q, txt: l.txt, op: op.filter(x => !x.f.s[x.k].esg).slice(0, 8), i: 0, talvez: !!(op[0] && op[0].n < 1.15) };
  });
  desenhaLR(); const r = $('lrR'); if (r && innerWidth < 900) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
const nomeOp = x => x.f.n + (x.f.s.length > 1 ? ' · ' + (x.f.s[x.k][4] || []).filter(Boolean).join(' · ') : '');
function desenhaLR() {
  const r = $('lrR'); if (!r) return; if (!LR.length) { r.innerHTML = '<div class="vz"><p>Escreva ou cole pelo menos um produto.</p></div>'; return; }
  const ok = LR.filter(x => x.op.length), n = ok.length, tot = ok.reduce((a, x) => { const p = preco(x.op[x.i].f.s[x.op[x.i].k]); return a + (p || 0) * x.q; }, 0), falta = ok.some(x => preco(x.op[x.i].f.s[x.op[x.i].k]) == null);
  r.innerHTML = `<p class="ps"><i>2</i><span><b>Confira os produtos</b><small>Toque no nome para ver a foto e os detalhes.</small></span></p><div class="li2">${LR.map((x, i) => { if (!x.op.length) return `<div class="lx no"><div class="c1" style="grid-template-columns:minmax(0,1fr) 44px"><span><b>${esc(x.txt)}</b><small>${x.al ? '<a class="lk0" href="#/aluguel">Escolher o aluguel</a>' : `Não encontramos na ${esc(CFG.nome)} nem na ${esc(IR.nome)}.`}</small></span><button type="button" class="rm" data-lrr="${i}" aria-label="Remover da lista"><svg class="lix" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg><small>Remover</small></button></div></div>`;
    const o = x.op[x.i], s = o.f.s[o.k];
    return `<div class="lx"><span class="de">Você pediu: ${esc(x.txt)}${x.talvez ? ' · <b style="display:inline;font-size:inherit">confira se é este</b>' : ''}</span><div class="c1"><button type="button" class="tl" data-lrv="${i}" tabindex="-1" aria-hidden="true">${figura(o.f, s)}</button><span><button type="button" class="vn" data-lrv="${i}"><b>${esc(nomeOp(o))}${o.l !== ID ? `<span class="tg">${esc(IR.nome)}</span>` : ''}</b><em>Ver foto e detalhes</em></button><small>${preco(s) == null ? 'Preço sob consulta' : brl(preco(s)) + (s[3] ? ' por ' + esc(s[3]) : '')}</small></span><button type="button" class="rm" data-lrr="${i}" aria-label="Remover da lista"><svg class="lix" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg><small>Remover</small></button></div><div class="c2"><div class="qty"><button type="button" data-lrq="${i}" data-d="-1" aria-label="Menos">−</button><input inputmode="numeric" maxlength="4" value="${x.q}" data-lri="${i}" aria-label="Quantidade"><button type="button" data-lrq="${i}" data-d="1" aria-label="Mais">+</button></div>${x.op.length > 1 ? `<select data-lrs="${i}" aria-label="Trocar produto">${x.op.map((y, k) => `<option value="${k}"${k === x.i ? ' selected' : ''}>${esc(nomeOp(y))}${preco(y.f.s[y.k]) == null ? '' : ' · ' + brl(preco(y.f.s[y.k]))}</option>`).join('')}</select>` : ''}</div></div>`; }).join('')}</div>${n ? `<div class="lrf" style="margin-top:12px"><button type="button" class="btn1" style="justify-self:stretch;min-height:54px" id="lrA">Adicionar ${pl(n, 'produto', 'produtos')} ao ${PED} · ${brl(tot)}${falta ? ' +' : ''}</button></div>` : ''}`;
}
vw.addEventListener('click', async e => {
  const q = e.target.closest('[data-lrq]'), r = e.target.closest('[data-lrr]'), v = e.target.closest('[data-lrv]');
  if (v) { const i = +v.dataset.lrv, x = LR[i], o = x.op[x.i]; abrirPD(o.f.i, o.k, false, { i, f: o.f, q: x.q }); return; }
  if (q) { const x = LR[+q.dataset.lrq]; x.q = Math.max(1, x.q + +q.dataset.d); desenhaLR(); } else if (r) { LR.splice(+r.dataset.lrr, 1); desenhaLR(); }
  else if (e.target.closest('#lrA')) {
    let a = 0, b = 0; const K = 'gm-' + IR.id + '-cart' + (ORC ? '-orc' : ''), oc = ler(K, []), C2 = Array.isArray(oc) ? oc : [];
    LR.filter(x => x.op.length).forEach(x => { const o = x.op[x.i]; if (o.l === ID) { if (add(o.f, o.k, x.q)) a++; } else { const s = o.f.s[o.k], ex = C2.find(c => c.pid === s[0]); if (ex) ex.q += x.q; else C2.push(Object.assign(linhaDe(o.f, s), { q: x.q })); b++; } });
    if (b) gravar(K, C2); LR = null; LRtxt = ''; telaLista(); CK.bag(); CK.open(); toast(a && b ? `${a} na ${CFG.nome} e ${b} na ${IR.nome}` : b ? `${b} no ${PED} da ${IR.nome}` : pl(a, 'produto adicionado', 'produtos adicionados'));
  }
});
vw.addEventListener('change', e => { const s = e.target.closest('[data-lrs]'), i = e.target.closest('[data-lri]'); if (s) { LR[+s.dataset.lrs].i = +s.value; LR[+s.dataset.lrs].talvez = false; desenhaLR(); } else if (i) { LR[+i.dataset.lri].q = Math.min(9999, Math.max(1, parseInt(i.value.replace(/\D/g, ''), 10) || 1)); desenhaLR(); } });

/* ---------- ficha do produto ---------- */
// PD.lr: aberta a partir da lista (índice do item). Nesse modo o produto pode ser da outra loja e o botão troca o item da lista.
const PD = { f: null, k: 0, q: 1, last: null, lr: null };
const DS = window.DESCRICOES || {};
const COMB = { toalha: ['disp-toalha', 'sabonete-liq-prof', 'lixeira'], higienico: ['disp-higienico', 'mictorio', 'desinfetante'], mop: ['balde', 'desinfetante', 'cabo'], rodo: ['pano', 'balde', 'desinfetante'], vassoura: ['pa', 'cabo', 'rodo'], 'saco-lixo': ['lixeira', 'coletor'], lixeira: ['saco-lixo'], coletor: ['saco-lixo'], 'copo-desc': ['mexedor', 'prato-desc', 'sacola'], 'prato-desc': ['copo-desc', 'embalagem', 'filme'], embalagem: ['sacola', 'filme', 'prato-desc'], sacola: ['embalagem', 'copo-desc', 'filme'], filme: ['embalagem', 'luva-plastica', 'touca'], mexedor: ['copo-desc', 'prato-desc'], 'sabonete-liq-prof': ['disp-sabonete', 'toalha', 'alcool'], 'disp-sabonete': ['sabonete-liq-prof', 'alcool'], 'disp-toalha': ['toalha'], 'disp-higienico': ['higienico'], 'disp-copos': ['copo-desc'], cera: ['disco', 'mop', 'solventes'], enceradeira: ['disco', 'cera', 'acess-maquina'], disco: ['enceradeira', 'cera', 'acess-maquina'], 'agua-sanitaria': ['pano', 'balde', 'rodo'], desinfetante: ['pano', 'mop', 'agua-sanitaria'], 'detergente-louca': ['esponja', 'palha-aco', 'pano-prato'], esponja: ['detergente-louca', 'sapolio'], multiuso: ['microfibra', 'pulverizador', 'limpa-vidros'], 'limpa-vidros': ['vidros', 'microfibra'], microfibra: ['multiuso', 'limpa-vidros'], cafe: ['copo-desc', 'mexedor', 'garrafa'], 'sabao-po': ['amaciante', 'tira-manchas'], amaciante: ['sabao-po', 'sabao-liquido'], difusor: ['odorizador'], odorizador: ['aparelho-aroma', 'mictorio'],
  'luva-nitrilica': ['mascara', 'touca', 'avental'], 'luva-procedimento': ['mascara', 'touca', 'avental'], 'luva-vinil': ['touca', 'mascara'], 'luva-plastica': ['touca', 'mascara'], 'luva-latex-limp': ['avental', 'bota'], 'luva-nitrilica-limp': ['avental', 'oculos'], 'luva-trabalho': ['oculos', 'auricular', 'botina'], mascara: ['touca', 'luva-procedimento'], respirador: ['oculos', 'luva-nitrilica-limp'], touca: ['mascara', 'luva-vinil', 'sapatilha'], avental: ['luva-nitrilica', 'touca'], botina: ['luva-trabalho', 'oculos', 'auricular'], bota: ['luva-latex-limp', 'avental'], sapato: ['touca', 'avental'], oculos: ['auricular', 'capacete', 'luva-trabalho'], capacete: ['oculos', 'auricular'], sinalizacao: ['fita-seguranca'], 'fita-seguranca': ['sinalizacao'], procedimentos: ['luva-procedimento', 'mascara'], lencol: ['luva-procedimento'] };
function combina(tipos, fora, n) {
  const out = [], tem = new Set(fora), v = []; tipos.forEach(t => (COMB[t] || tiposDe((M.TIPOS[t] || {}).depto).filter(x => x !== t).slice(0, 3)).forEach(x => { if (!tipos.includes(x) && !v.includes(x) && porTipo[x]) v.push(x); }));
  for (let r = 0; r < 4 && out.length < n; r++) v.forEach(t => { const f = vitrine(porTipo[t]).filter(f => !tem.has(f.i) && !esgotado(f) && faixa(f))[r]; if (f && out.length < n) out.push(f); }); return out;
}
function abrirPD(id, k, semHist, daLista) {
  const f = daLista ? daLista.f : porId[id] || (porSku[id] || [])[0]; if (!f) { toast('Este produto não está mais no catálogo'); return false; }
  if (!daLista && !porId[id] && porSku[id]) k = porSku[id][1];
  PD.lr = daLista ? daLista.i : null; PD.f = f; PD.k = k != null && f.s[k] ? k : Math.max(0, f.s.findIndex(s => vende(s) && preco(s) != null)); PD.q = daLista ? daLista.q : 1; if (!$('pd').classList.contains('on')) PD.last = document.activeElement;
  if (!semHist) { const st = Object.assign({}, history.state, { pd: f.i }), tr = $('pd').classList.contains('on'); history[tr ? 'replaceState' : 'pushState'](daLista ? Object.assign(st, { g: 1 }) : st, '', daLista ? '#/lista' : '#/p/' + f.i); }
  if (porId[f.i]) { const vs = ler('gm-' + ID + '-vistos', []).filter(x => x !== f.i); vs.unshift(f.i); gravar('gm-' + ID + '-vistos', vs.slice(0, 16)); }
  $('pdX').innerHTML = daLista ? '<span aria-hidden="true">‹</span> Voltar para a lista' : '<span aria-hidden="true">✕</span> Fechar';
  $('pd').classList.add('on'); document.body.style.overflow = 'hidden'; desenhaPD(true); $('pdc').scrollTop = 0; $('pdX').focus({ preventScroll: true }); return true;
}
function desenhaPD(tudo) {
  const f = PD.f, s = f.s[PD.k], t = M.TIPOS[f.t], md = medida(f, s);
  const eixos = (f.e || []).map((e, i) => { const vals = [...new Set(f.s.map(x => x[4][i]))]; if (vals.length < 2) return ''; return `<div class="ax"><p>${EIXO[e]}: <span>${esc(s[4][i] || 'não informado')}</span></p><div>${vals.map(v => { const tem = f.s.some(x => x[4][i] === v && f.e.every((_, j) => j === i || x[4][j] === s[4][j])), hx = e === 'cor' && M.HEX[String(v).split(' / ')[0]]; return `<button type="button" data-ax="${i}" data-av="${esc(v)}" class="${tem ? '' : 'nd'}" aria-pressed="${s[4][i] === v}">${hx ? `<i style="background:${hx}"></i>` : ''}${esc(v || 'Não informado')}</button>`; }).join('')}</div></div>`; }).join('');
  const cor = f.e && f.e.indexOf('cor') >= 0 ? s[4][f.e.indexOf('cor')] : f.c, D = DS[f.t] || [];
  const esp = [['Marca', f.m], ['Tamanho', f.e && f.e.indexOf('tam') >= 0 ? s[4][f.e.indexOf('tam')] : ''], ['Medida', md], ['Cor', cor], ['Vendido por', s[3]], ['Código', s[0]], ['Código de barras', s[2]]].filter(x => x[1]).map(x => `<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('');
  const foto = `<div class="pdt">${figura(f, s)}${(s.foto || f.img) ? '' : '<span class="sf">Imagem ilustrativa</span>'}${md ? `<span class="md">${esc(md)}</span>` : ''}</div>`;
  const topo = `${foto}<h2 id="pdN">${esc(f.n)}</h2><p class="cod">${esc(t.nome)}${PD.lr != null && !porId[f.i] ? ' · vendido pela ' + esc(IR.nome) : ''}</p>${f.tx || D[0] ? `<div class="dsc"><p>${esc(f.tx || D[0])}</p>${D[1] ? `<p class="av0"><b>Atenção:</b> ${esc(D[1])}</p>` : ''}</div>` : ''}<div data-eixos>${eixos ? '<p class="escq">Escolha as opções</p>' + eixos : ''}</div><dl class="esp" data-esp>${esp}</dl>`;
  if (tudo && PD.lr != null) {
    const x = LR[PD.lr], ou = x.op.map((o, k) => ({ o, k })).filter(z => !(z.o.f === f && z.o.k === PD.k));
    $('pdc').innerHTML = topo + (ou.length ? `<section class="alt"><h2>Não é este? Toque no certo</h2><p>Você pediu: ${esc(x.txt)}</p><div>${ou.map(({ o, k }) => { const z = o.f.s[o.k]; return `<button type="button" data-alt="${k}"><span class="tl">${figura(o.f, z)}</span><b>${esc(nomeOp(o))}</b><small>${preco(z) == null ? 'Preço sob consulta' : brl(preco(z))}${o.l !== ID ? ' · ' + esc(IR.nome) : ''}</small></button>`; }).join('')}</div></section>` : '');
  } else if (tudo) {
    const ig = vitrine(porTipo[f.t]).filter(x => x !== f && !esgotado(x)).slice(0, 8), co = combina([f.t], [f.i], 8);
    $('pdc').innerHTML = topo + (co.length ? prateleira('Combina com', co) : '') + (ig.length ? prateleira('Outros em ' + t.nome, ig, '#/c/' + t.depto + '/' + f.t, porTipo[f.t].length - 1) : '');
    carrosseis($('pdc'));
  } else { const c = $('pdc'); c.querySelector('.pdt').outerHTML = foto; c.querySelector('[data-esp]').innerHTML = esp; const ax = c.querySelector('[data-eixos]'), ft = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.ax != null ? [document.activeElement.dataset.ax, document.activeElement.dataset.av] : null; ax.innerHTML = eixos ? '<p class="escq">Escolha as opções</p>' + eixos : ''; if (ft) { const b = [...ax.querySelectorAll('[data-ax]')].find(x => x.dataset.ax === ft[0] && x.dataset.av === ft[1]); b && b.focus({ preventScroll: true }); } }
  pePD();
}
// tocou em "Adicionar" num produto com opções: mostra as opções primeiro, sem precisar rolar
function irOpcoes() { const c = $('pdc'), a = c.querySelector('[data-eixos]'); if (!a || !a.firstChild || PD.lr != null) return; const s = a.getBoundingClientRect().bottom - c.getBoundingClientRect().bottom; if (s > 0) c.scrollTop = Math.min(c.scrollTop + s + 14, a.offsetTop - c.offsetTop - 60); }
function pePD() {
  const L = PD.lr != null, s = PD.f.s[PD.k], p = preco(s), n = L ? 0 : (cart.find(c => c.pid === s[0]) || {}).q || 0;
  const op = PD.f.s.length > 1 ? (s[4] || []).filter(Boolean).join(' · ') : '';
  $('pdb').innerHTML = `<div class="l1">${op ? `<span class="opx">${esc(op)}</span>` : ''}${precoHTML(PD.f, s)}<span class="tt">${s.esg ? 'Esgotado no momento' : p != null && PD.q > 1 ? 'Total ' + brl(p * PD.q) : n ? n + ' no ' + PED : p == null ? 'A loja informa o valor antes de cobrar' : ''}</span></div><div class="l2"><div class="qty"><button type="button" data-pq="-1" aria-label="Menos">−</button><input id="pdQ" inputmode="numeric" maxlength="4" value="${PD.q}" aria-label="Quantidade"><button type="button" data-pq="1" aria-label="Mais">+</button></div><button type="button" class="add" id="pdA"${s.esg ? ' disabled' : ''}>${s.esg ? 'Esgotado' : L ? 'Usar este produto' : 'Adicionar ao ' + PED}</button></div>`;
}
function fecharPD(viaBack) { if (!$('pd').classList.contains('on')) return; $('pd').classList.remove('on'); if (!CK.aberto() && !$('bs').classList.contains('on')) document.body.style.overflow = ''; if (PD.last && PD.last.focus) try { PD.last.focus({ preventScroll: true }); } catch (e) { } if (!viaBack) { if (history.state && history.state.pd && history.state.g) history.back(); else ir('#/c/' + M.TIPOS[PD.f.t].depto + '/' + PD.f.t, true); } }
// troca o item da lista pelo que está na janela e volta para ela
function usarNaLista() {
  const x = LR[PD.lr], l = porId[PD.f.i] ? ID : IR.id; let i = x.op.findIndex(o => o.f === PD.f && o.k === PD.k); if (i < 0) { x.op.unshift({ f: PD.f, k: PD.k, n: 9, l }); i = 0; }
  x.i = i; x.q = PD.q; x.talvez = false; const at = PD.lr; desenhaLR(); fecharPD(); toast('Lista atualizada'); const b = vw.querySelector(`.vn[data-lrv="${at}"]`); if (b) { PD.last = b; b.focus({ preventScroll: true }); }
}
$('pdc').addEventListener('click', e => { const al = e.target.closest('[data-alt]'); if (al) { const o = LR[PD.lr].op[+al.dataset.alt]; PD.f = o.f; PD.k = o.k; desenhaPD(true); $('pdc').scrollTop = 0; return; } const b = e.target.closest('[data-ax]'); if (!b) return; const i = +b.dataset.ax, v = b.dataset.av, at = PD.f.s[PD.k][4]; let best = -1, m = -1; PD.f.s.forEach((s, k) => { if (s[4][i] !== v) return; const n = s[4].reduce((a, x, j) => a + (x === at[j] ? 1 : 0), 0) + (vende(s) ? 0.5 : 0); if (n > m) { m = n; best = k; } }); if (best >= 0) { PD.k = best; desenhaPD(); } });
$('pdb').addEventListener('click', e => { const q = e.target.closest('[data-pq]'); if (q) { PD.q = Math.min(9999, Math.max(1, PD.q + +q.dataset.pq)); pePD(); return; } if (e.target.closest('#pdA')) { PD.q = Math.max(1, parseInt($('pdQ').value, 10) || 1); if (PD.lr != null) { usarNaLista(); return; } if (add(PD.f, PD.k, PD.q)) { CK.bag(); toast(PD.q + '× adicionado ao ' + PED); PD.q = 1; pePD(); $('pdA').focus({ preventScroll: true }); } } });
$('pdb').addEventListener('change', e => { if (e.target.id === 'pdQ') { PD.q = Math.min(9999, Math.max(1, parseInt(e.target.value.replace(/\D/g, ''), 10) || 1)); pePD(); } });
$('pdX').onclick = () => fecharPD(); $('pdBg').onclick = () => fecharPD();

/* ---------- busca ---------- */
let bT = 0;
function abrirBusca(q) { if ($('bs').classList.contains('on')) return; history.pushState(Object.assign({}, history.state, { bs: 1, g: 1 }), ''); $('bs').classList.add('on'); document.body.style.overflow = 'hidden'; $('bq').value = q || ''; sugerirBusca(); $('bq').focus(); carregarIrma(); }
function fecharBusca(viaBack) { if (!$('bs').classList.contains('on')) return; $('bs').classList.remove('on'); if (!CK.aberto()) document.body.style.overflow = ''; if (!viaBack && history.state && history.state.bs) history.back(); }
const marcar = (t, q) => { const ps = M.norm(q).split(/[^A-Z0-9]+/).filter(w => w.length > 1); if (!ps.length) return esc(t); const T = Array.from(t), N = T.map(c => M.norm(c) || c).join(''); if (N.length !== T.length) return esc(t); const m = new Uint8Array(T.length); ps.forEach(w => { let i = -1; while ((i = N.indexOf(w, i + 1)) >= 0) if (i === 0 || !/[A-Z0-9]/.test(N[i - 1])) m.fill(1, i, i + w.length); }); let o = '', on = 0; T.forEach((c, i) => { if (m[i] && !on) { o += '<mark>'; on = 1; } if (!m[i] && on) { o += '</mark>'; on = 0; } o += esc(c); }); return o + (on ? '</mark>' : ''); };
const linhaR = (x, q) => { const s = x.f.s[x.sku], op = x.exato ? (s[4] || []).filter(Boolean).join(' · ') : opcoes(x.f), p = x.exato || x.f.s.length === 1 ? (preco(s) == null ? null : [preco(s), preco(s)]) : faixa(x.f), n = noPedido(x.f), um = x.f.s.length === 1 || x.exato; return `<div class="rs"><span class="tl">${figura(x.f, x.exato ? s : null)}</span><span><button type="button" class="nm" data-abre="${x.f.i}"${x.exato ? ` data-k="${x.sku}"` : ''}>${marcar(x.f.n, q)}</button><small>${op ? esc(op) + ' · ' : ''}${p ? `<b>${p[0] !== p[1] ? 'desde ' : ''}${brl(p[0])}</b>` : 'preço sob consulta'}</small></span>${esgotado(x.f) ? '' : `<button type="button" class="pl${n ? ' n' : ''}" data-mais="${x.f.i}" ${um ? `data-k="${x.sku}" data-direto="1"` : ''} data-n="${n}" aria-label="Adicionar: ${esc(x.f.n)}">${rotulo(n)}</button>`}</div>`; };
function sugerirBusca() {
  const q = $('bq').value.trim(), R = $('bsr');
  if (q.length < 2) {
    const u = ler('gm-' + ID + '-buscas', []);
    R.innerHTML = `${u.length ? `<h3>Suas últimas buscas</h3><div class="wr">${u.map(x => `<button type="button" class="chip" data-bq="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}<h3>Mais procurados</h3><div class="wr">${(CFG.rapidas || []).filter(t => porTipo[t]).map(t => `<a class="chip" href="#/c/${M.TIPOS[t].depto}/${t}">${esc((CFG.apelidos || {})[t] || M.TIPOS[t].nome)}</a>`).join('')}</div><h3>Categorias</h3><div class="wr">${DEPS.filter(d => porDep[d.id]).map(d => `<a class="chip" href="#/c/${d.id}">${esc(d.curto)}</a>`).join('')}</div>`; return;
  }
  const r = B.buscar(IDX, q), c = {}; if (!r.parcial) r.slice(0, 60).forEach((x, i) => { c[x.f.t] = (c[x.f.t] || 0) + 1 / (i + 4); });
  const ts = Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 3);
  R.innerHTML = `${alBusca(q)}${ts.length && r.length > 3 ? `<div class="wr" style="margin-bottom:10px">${ts.map(t => `<a class="chip" href="#/c/${M.TIPOS[t].depto}/${t}">${esc(M.TIPOS[t].nome)} <small>(${porTipo[t].length})</small></a>`).join('')}</div>` : ''}${r.parcial ? '<h3>Nada com todas as palavras. Parecidos:</h3>' : ''}${r.slice(0, 12).map(x => linhaR(x, q)).join('')}${r.length > 12 ? `<a class="tdo" href="#/b/${encodeURIComponent(q)}">Ver os ${r.length} resultados</a>` : ''}${r.length ? '' : `<h3>Nada encontrado na ${esc(CFG.nome)}</h3>`}<div data-irb></div>${r.length ? '' : semNada(q)}`;
  carregarIrma().then(o => { if ($('bq').value.trim() !== q) return; const x = B.buscar(o.idx, q), e = R.querySelector('[data-irb]'); if (e && x.length && !x.parcial) e.innerHTML = `<a class="cx" href="${esc(IR.url)}#/b/${encodeURIComponent(q)}"><span>A <b>${esc(IR.nome)}</b> tem ${pl(x.length, 'produto', 'produtos')} para “${esc(q)}”.</span><span>Ver lá ›</span></a>`; });
}
const lembraBusca = q => { q = q.trim(); if (q.length < 2) return; const u = ler('gm-' + ID + '-buscas', []).filter(x => x.toLowerCase() !== q.toLowerCase()); u.unshift(q); gravar('gm-' + ID + '-buscas', u.slice(0, 6)); };
$('bq').addEventListener('input', () => { clearTimeout(bT); bT = setTimeout(sugerirBusca, 70); });
$('bq').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const q = $('bq').value.trim(); if (q.length > 1) { lembraBusca(q); ir('#/b/' + encodeURIComponent(q)); } } });
$('bsX').onclick = () => fecharBusca(); $('bs').addEventListener('click', e => { if (e.target === $('bs')) fecharBusca(); const b = e.target.closest('[data-bq]'); if (b) { $('bq').value = b.dataset.bq; sugerirBusca(); $('bq').focus(); } });

/* ---------- navegação ---------- */
const pos = {}; let volta = { n: 0 }, atual = '';
const hdH = () => document.querySelector('.hd').offsetHeight;
function desenhar(h) {
  const p = (h || '#/').replace(/^#\/?/, '').split('/').map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } });
  obs && obs.disconnect(); obs = null;
  if (p[0] === 'c') telaCorredor(p[1], p[2]); else if (p[0] === 'b') telaBusca(p.slice(1).join('/')); else if (p[0] === 'a') telaAmbiente(p[1]); else if (p[0] === 'lista') telaLista(); else if (p[0] === 'aluguel') telaAluguel(); else telaInicio();
  carrosseis(vw); centraTipo();
  document.title = (vw.querySelector('h1') && p[0] ? vw.querySelector('h1').textContent + ' · ' : '') + CFG.nome + ' · Catálogo digital'; colar();
}
// Uma tela mais funda entra da direita, voltar entra da esquerda, trocar de tipo na mesma categoria só aparece
const fundura = h => (h || '#/').split('/').filter(Boolean).length;
const animaTela = (de, para) => { const a = fundura(de), b = fundura(para); MOVIMENTO.entra(vw, b > a ? 1 : b < a ? -1 : 0); };
const rolar = y => scrollTo({ top: y, behavior: 'instant' }); // sem isto, o scroll-behavior:smooth do CSS faz a tela nova correr até o topo
function guardarPos() { if (atual) pos[atual] = { y: scrollY, n: mostra }; }
function ir(h, troca) {           // vai para uma tela nova
  if (!/^#\/(p\/|sacola)/.test(atual)) guardarPos();
  ['bs', 'pd'].forEach(x => $(x).classList.remove('on')); document.body.style.overflow = '';
  history[troca || (history.state && (history.state.bs || history.state.pd)) ? 'replaceState' : 'pushState']({ g: 1 }, '', h); const de = atual; atual = h; volta = { n: 0 }; desenhar(h); rolar(0); animaTela(de, h);
}
addEventListener('popstate', ev => {
  const S = history.state || {}, h = location.hash || '#/';
  if (CK.voltou(S)) return;
  if ($('bs').classList.contains('on') && !S.bs) { fecharBusca(true); if (h === atual || S.pd) return; }
  if ($('pd').classList.contains('on') && !S.pd) { fecharPD(true); if (h === atual) { atualizar(); return; } }
  if (/^#\/p\//.test(h)) { if (!$('pd').classList.contains('on')) abrirPD(h.slice(4), null, true); return; }
  if (h === '#/sacola') { CK.open(); return; }
  if (h !== atual) { guardarPos(); const de = atual; atual = h; volta = pos[h] || { n: 0 }; desenhar(h); const y = volta.y || 0; rolar(y); requestAnimationFrame(() => rolar(y)); if (!ev.hasUAVisualTransition) animaTela(de, h); } // o gesto de voltar do iPhone já tem o movimento dele
});
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#/"]'); if (a) { e.preventDefault(); const h = a.getAttribute('href'); if ($('bs').classList.contains('on')) lembraBusca($('bq').value); ir(h); return; }
  if (e.target.closest('[data-busca]')) { abrirBusca(''); return; }
  const m = e.target.closest('[data-mais]'); if (m) { e.stopPropagation(); const f = porId[m.dataset.mais], k = m.dataset.k != null ? +m.dataset.k : null; if (!f) return; if ($('bs').classList.contains('on')) lembraBusca($('bq').value); if (f.s.length === 1 || m.dataset.direto) { if (add(f, k || 0, 1)) { CK.bag(); toast('Adicionado: ' + f.n); if (m.closest('.rs')) { m.className = 'pl n'; m.dataset.n = noPedido(f); m.innerHTML = rotulo(noPedido(f)); } } } else { abrirDe(f.i, k); irOpcoes(); } return; }
  const b = e.target.closest('[data-abre]'); if (b) { if ($('bs').classList.contains('on')) lembraBusca($('bq').value); abrirDe(b.dataset.abre, b.dataset.k != null ? +b.dataset.k : null); }
});
function abrirDe(i, k) { if ($('bs').classList.contains('on')) { $('bs').classList.remove('on'); history.replaceState({ g: 1 }, '', atual || '#/'); } if (!history.state || !history.state.g) history.replaceState({ g: 1 }, ''); abrirPD(i, k); }
addEventListener('keydown', e => { if (e.key === 'Escape') { if (CK.fsFecha()) return; if (CK.aberto()) CK.close(); else if ($('bs').classList.contains('on')) fecharBusca(); else if ($('pd').classList.contains('on')) fecharPD(); } if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName) && !CK.aberto()) { e.preventDefault(); abrirBusca(''); }
  if (e.key === 'Tab') { const d = !$('fs').hidden ? $('fs') : CK.aberto() ? $('pane') : $('bs').classList.contains('on') ? $('bs') : $('pd').classList.contains('on') ? $('pd') : null; if (!d) return; const l = [...d.querySelectorAll('button,a[href],input,select,textarea,[tabindex]')].filter(x => !x.disabled && x.offsetParent !== null); if (!l.length) return; const i = l.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && (i === l.length - 1 || i < 0)) { e.preventDefault(); l[0].focus(); } } });
function colar() { const r = document.documentElement.style; r.setProperty('--hdt', hdH() + 'px'); const b = vw.querySelector('.fb'); b && b.classList.toggle('prs', b.getBoundingClientRect().top <= hdH() + 1); }
addEventListener('scroll', colar, { passive: true }); addEventListener('resize', colar);
// quantidades nos cartões depois de mexer no pedido
function atualizar() { const E = vw.querySelector('[data-lista]'); if (E && E.recarrega) E.recarrega(); desenhaAl(); document.querySelectorAll('#vw .sv .pl,#pdc .sv .pl').forEach(b => { const f = porId[b.dataset.mais]; if (!f) return; const n = noPedido(f); b.classList.toggle('n', !!n); b.dataset.n = n; b.innerHTML = rotulo(n); }); }

/* ---------- início ---------- */
{ const R = CFG.redes || {}, I = {
  mapa: ['Como chegar', R.mapa, '<path d="M12 21s-6.500-6.200-6.500-11.200a6.500 6.500 0 0 1 13 0C18.500 14.800 12 21 12 21Z"/><circle class="f" cx="12" cy="9.800" r="2.300"/>'],
  instagram: ['Instagram', R.instagram, '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.700"/><circle class="f" cx="16.700" cy="7.300" r="1.200"/>'],
  whatsapp: ['WhatsApp', zap(''), '<path d="M4 20l1.200-4.200A8.300 8.300 0 1 1 8.300 19Z"/><path d="M9 8.700c-.3 3 3 6.300 6.200 6.200l.9-1.700-2.200-1.100-.9 1c-1-.4-1.900-1.300-2.300-2.300l1-.9L10.600 7.800Z" class="f"/>'],
  facebook: ['Facebook', R.facebook, '<path class="f" d="M13.700 21v-7.600h2.600l.4-3h-3V8.500c0-.9.300-1.500 1.500-1.500h1.600V4.300c-.3 0-1.200-.1-2.300-.1-2.300 0-3.900 1.400-3.900 4v2.200H8v3h2.600V21Z"/>'],
  email: ['E-mail', R.email && 'mailto:' + R.email, '<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>'] };
  $('redes').innerHTML = Object.keys(I).filter(k => I[k][1]).map(k => `<a target="_blank" rel="noopener" href="${esc(I[k][1])}" aria-label="${I[k][0]} da ${esc(CFG.nome)}" title="${I[k][0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[k][2]}</svg></a>`).join(''); }
$('pv0').textContent = CFG.aviso; $('me').href = zap('Olá! Estou no catálogo da ' + CFG.nome + ' e procuro um produto.'); $('ptB').textContent = 'Falar no WhatsApp'; $('ajd').href = zap(AJ);
// na página inicial a ajuda já está escrita logo abaixo dos 3 passos; o botão flutuante só entra depois deles
carrosseis($('sheet'));
const ajUI = () => { const a = document.querySelector('.ajl'); $('ajd').classList.toggle('off', !!a && a.offsetParent !== null && a.getBoundingClientRect().bottom > 60); }; addEventListener('scroll', ajUI, { passive: true }); addEventListener('hashchange', () => setTimeout(ajUI, 80)); addEventListener('resize', ajUI); setTimeout(ajUI, 0); setInterval(ajUI, 500);
(CFG.infos || []).forEach(([h, p]) => { const a = document.createElement('article'); a.innerHTML = `<h3>${esc(h)}</h3><p>${esc(p)}</p>`; $('ig').appendChild(a); });
(CFG.regras || []).forEach(([h, p]) => { const a = document.createElement('article'); a.innerHTML = `<h3>${esc(h)}</h3><p>${esc(p)}</p>`; $('rg').appendChild(a); });
const mini = f => { const x = faixa(f); return `<button type="button" class="up" data-f="${f.i}"><span class="mim">${figura(f)}</span><b>${esc(f.n)}</b><span class="upf"><span class="price">${x ? brl(x[0]) : ''}</span><i aria-hidden="true">Adicionar</i></span></button>`; };
const CK = window.CHECKOUT({ $, esc, brl, CFG, cart, save, orc: ORC, doc: DOC, limpa: () => { try { sessionStorage.removeItem('gm-modo-do'); sessionStorage.removeItem(K_DO); localStorage.removeItem(K_CART); } catch (e) { } }, irma: IR, mudou: () => { if (pronto) atualizar(); }, addSku, mini,
  sugerir: c => { if (!pronto) return []; const fs = c.map(x => (porSku[x.pid] || [])[0]).filter(Boolean); const t = fs.map(f => f.t); if (c.some(x => x.al)) t.unshift('enceradeira'); return combina([...new Set(t)], fs.map(f => f.i), 6); },
  produto: pid => { const r = porSku[pid]; return r && { pid, nome: r[0].n, det: (r[0].s[r[1]][4] || []).filter(Boolean).join(' · '), preco: preco(r[0].s[r[1]]), fig: figura(r[0], r[0].s[r[1]]) }; },
  similares: pid => { const r = porSku[pid], l = []; if (!r) return l; (porTipo[r[0].t] || []).forEach(f => f.s.forEach(s => { if (s[0] !== String(pid) && !s.esg && preco(s) != null) l.push({ pid: s[0], nome: f.n, det: (s[4] || []).filter(Boolean).join(' · '), preco: preco(s), fig: figura(f, s) }); })); const s = r[0].s[r[1]]; return window.FALTA.parecidos({ nome: r[0].n, det: (s[4] || []).join(' '), preco: preco(s) }, l, 6); },
  addMini: i => { const f = porId[i]; if (!f) return; if (f.s.length === 1) { add(f, 0, 1); CK.bag(); } else { CK.close(true); if (history.state && history.state.sh) history.replaceState({ g: 1 }, ''); abrirPD(i); } },
  conferir: () => { if (DOC) return []; const fora = []; for (let i = cart.length - 1; i >= 0; i--) { const c = cart[i], r = porSku[c.pid]; if (alTam(c.pid)) { Object.assign(c, linhaAl(alTam(c.pid), c.q)); continue; } if (c.sub) { const z = porSku[c.sub.pid]; if (!z || z[0].s[z[1]].esg) { delete c.sub; delete c.falta; } else c.sub.preco = preco(z[0].s[z[1]]); } if (!r || r[0].s[r[1]].esg) { fora.push(c.name); cart.splice(i, 1); continue; } c.price = preco(r[0].s[r[1]]); } save(); return fora.reverse(); } });
window.__gm = { get F() { return F; }, cart, buscar: q => B.buscar(IDX, q) };

vw.innerHTML = `<div class="wrap"><div class="gd" style="padding-top:26px">${'<div class="sk"></div>'.repeat(8)}</div></div>`;
window.DADOS.carregar(ID).then(l => {
  organizar(l); pronto = true;
  const h = location.hash || '#/'; let ini = h;
  if (/^#\/p\//.test(h)) { const i = h.slice(4), f = porId[i] || (porSku[i] || [])[0]; ini = f ? '#/c/' + M.TIPOS[f.t].depto + '/' + f.t : '#/'; }
  if (h === '#/sacola') ini = '#/';
  history.replaceState({ g: 1 }, '', ini); atual = ini; desenhar(ini); CK.conferir();
  if (/^#\/p\//.test(h)) abrirPD(h.slice(4)); if (h === '#/sacola' || DOC) CK.open();
}).catch(e => { console.error(e); vw.innerHTML = `<div class="wrap"><div class="vz"><h2>O catálogo não carregou</h2><p>Verifique a conexão e tente de novo.</p><button type="button" class="btn1" onclick="location.reload()">Tentar de novo</button></div></div>`; });
})();
