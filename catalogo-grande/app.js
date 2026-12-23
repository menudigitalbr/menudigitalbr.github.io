/* Loja com muito produto: busca primeiro, lista pronta e pedido pelo WhatsApp.
   Dados e regras ficam em data.js. Funções comuns (busca, janelas, agenda, Pix) ficam em ../catalogo-comum/base.js. */
(function () {
  'use strict';

  const { loja: LOJA, categorias: CATEGORIAS, marcas: MARCAS, produtos: PRODUTOS, destaques: DESTAQUES, kits: KITS } = window.CATALOGO_GRANDE;
  const NOME = MD.nomeLoja(LOJA.nome);
  const POR_ID = new Map(PRODUTOS.map(p => [p.id, p]));
  const POR_CODIGO = new Map(PRODUTOS.map(p => [p.codigo, p]));

  const $ = id => document.getElementById(id);
  const $$ = (seletor, base) => [...(base || document).querySelectorAll(seletor)];
  const brl = MD.brl;
  const brlCurto = n => brl(n).replace(',00', '').replace(' ', '\u00a0'); // "R$ 300" sem quebrar a linha
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const contar = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  const icone = (nome, t) => `<svg class="ico" width="${t}" height="${t}" aria-hidden="true"><use href="#i-${nome}"/></svg>`;
  const marcado = nome => document.querySelector(`input[name="${nome}"]:checked`).value;

  const estado = { texto: '', cat: 'todos', sub: '', marca: '', ordem: 'padrao', ver: 'grade' };
  let lista = []; // produtos do filtro atual, já na ordem
  let mostrados = 0;

  /* ==================== 1. Pedido (carrinho) ==================== */
  const chaveDe = (id, op) => op ? `${id}__${op}` : id;
  const opcaoDe = (p, id) => p.opcoes ? p.opcoes.find(o => o.id === id) || null : null;
  const limitar = n => Math.max(0, Math.min(999, Math.floor(Number(n)) || 0));
  let pedido = lerPedido(); // Map: chave -> { id, op, qtd }
  let cupom = false;

  function lerPedido() { // só entra o que ainda existe no cadastro; o preço sempre vem do cadastro
    const m = new Map();
    try {
      Object.values(JSON.parse(localStorage.getItem(LOJA.chaveCarrinho)) || {}).forEach(it => {
        const p = it && POR_ID.get(it.id), qtd = limitar(it && it.qty);
        if (!p || !qtd || p.consulta) return;
        const op = opcaoDe(p, it.varId);
        if (p.opcoes && !op) return;
        m.set(chaveDe(p.id, op && op.id), { id: p.id, op: op ? op.id : null, qtd });
      });
    } catch (e) {}
    return m;
  }
  function salvarPedido() {
    const o = {};
    pedido.forEach((it, k) => { o[k] = { id: it.id, varId: it.op, qty: it.qtd }; });
    try { localStorage.setItem(LOJA.chaveCarrinho, JSON.stringify(o)); } catch (e) {}
  }
  const precoDe = it => { const p = POR_ID.get(it.id), o = opcaoDe(p, it.op); return o ? o.preco : p.preco; };
  const noPedido = id => { let n = 0; pedido.forEach(it => { if (it.id === id) n += it.qtd; }); return n; };

  function definirQtd(id, op, qtd) {
    const k = chaveDe(id, op), n = limitar(qtd);
    if (n) { if (pedido.has(k)) pedido.get(k).qtd = n; else pedido.set(k, { id, op: op || null, qtd: n }); }
    else pedido.delete(k);
    mudouPedido(id);
  }
  function somar(id, op, qtd) {
    const it = pedido.get(chaveDe(id, op));
    definirQtd(id, op, (it ? it.qtd : 0) + qtd);
  }
  function trocarPedido(novo) { // usado por Desfazer, Esvaziar e Começar novo pedido
    const ids = new Set([...pedido.values(), ...novo.values()].map(it => it.id));
    pedido = novo;
    salvarPedido(); ids.forEach(atualizarCartao); atualizarBarra(); atualizarPedido();
  }
  function mudouPedido(id) { salvarPedido(); atualizarCartao(id); atualizarBarra(); if (!$('gaveta').hidden) atualizarPedido(); }

  function contas() {
    let itens = 0, subtotal = 0;
    pedido.forEach(it => { itens += it.qtd; subtotal += it.qtd * precoDe(it); });
    subtotal = MD.cent(subtotal);
    const desconto = cupom && subtotal >= LOJA.cupom.minimo ? MD.cent(subtotal * LOJA.cupom.porcento / 100) : 0;
    const produtos = MD.cent(subtotal - desconto);
    const entrega = marcado('receber') === 'entrega';
    const bairro = entrega && $('bairro').value !== '' ? LOJA.bairros[$('bairro').value] : null;
    const gratis = subtotal >= LOJA.freteGratis;
    const frete = !entrega || gratis || !bairro ? 0 : bairro.taxa;
    return { itens, subtotal, desconto, produtos, entrega, bairro, gratis, frete, total: MD.cent(produtos + frete) };
  }

  /* ==================== 2. Pedaços de tela reaproveitados ==================== */
  // "− 1 +": alvo diz a quem pertence (pedido:chave, janela: ou linha:número). O número também pode ser digitado.
  function passoHtml(alvo, qtd, nome) {
    return `<div class="qtd" data-qtd="${esc(alvo)}">
      <button type="button" data-passo="-1" aria-label="Diminuir ${esc(nome)}">−</button>
      <input type="text" inputmode="numeric" maxlength="3" value="${qtd}" aria-label="Quantidade de ${esc(nome)}" autocomplete="off">
      <button type="button" data-passo="1" aria-label="Aumentar ${esc(nome)}">+</button></div>`;
  }
  function precoHtml(p) {
    if (p.consulta) return '<span class="preco preco-consulta">Preço pelo WhatsApp</span>';
    const varia = p.opcoes && p.opcoes.some(o => o.preco !== p.preco);
    return (p.precoDe ? `<s class="preco-antigo">${brl(p.precoDe)}</s>` : '') + (varia ? '<small>a partir de</small> ' : '') + `<span class="preco">${brl(p.preco)}</span>`;
  }
  const zapPreco = p => MD.zap(`Olá, ${NOME}! Quero saber o preço de: ${p.nome} (Cód. ${p.codigo}).`);
  const textoOpcao = p => noPedido(p.id) ? `${noPedido(p.id)} no pedido` : 'Escolher opção';
  function acaoHtml(p) { // botão do produto: Adicionar, Escolher opção ou Consultar preço
    if (p.consulta) return `<a class="btn btn-zap-claro" href="${esc(zapPreco(p))}" target="_blank" rel="noopener">Consultar preço</a>`;
    const n = noPedido(p.id);
    if (p.opcoes) return `<button type="button" class="btn btn-contorno" data-abrir="${p.id}" aria-label="${textoOpcao(p)}: ${esc(p.nome)}">${textoOpcao(p)}</button>`;
    return n ? passoHtml('pedido:' + p.id, n, p.nome) : `<button type="button" class="btn btn-azul" data-adicionar="${p.id}" aria-label="Adicionar ${esc(p.nome)}">+ Adicionar</button>`;
  }
  const fotoHtml = (p, lado, logo) => `<img src="${MD.mini(p.img)}" alt="${esc(p.nome)}" width="${lado}" height="${lado}" decoding="async"${logo ? '' : ' loading="lazy"'}>`;

  function cartaoHtml(p, i) {
    // Um selo por foto, o mais importante primeiro
    const selo = p.precoDe ? `<span class="selo selo-promo">-${Math.round((1 - p.preco / p.precoDe) * 100)}%</span>`
      : p.ultimas ? '<span class="selo selo-fim">Últimas unidades</span>'
      : p.maisPedido ? '<span class="selo selo-top">Mais pedido</span>' : '';
    return `<article class="cartao${noPedido(p.id) ? ' no-pedido' : ''}" data-cartao="${p.id}">
      <div class="cartao-foto" data-abrir="${p.id}">${fotoHtml(p, 400, i < 4)}${selo}</div>
      <p class="cartao-cod">Cód. ${p.codigo} · ${esc(p.marca)}</p>
      <h3 class="cartao-nome"><button type="button" data-abrir="${p.id}">${esc(p.nome)}</button></h3>
      <p class="cartao-emb">${esc(p.embalagem)}</p>
      <p class="cartao-preco">${precoHtml(p)}</p>
      <div class="cartao-acao" data-acao="${p.id}">${acaoHtml(p)}</div>
    </article>`;
  }

  // Atualiza só o produto tocado, sem recriar a lista
  function atualizarCartao(id) {
    const p = POR_ID.get(id), n = noPedido(id);
    $$(`[data-acao="${id}"]`).forEach(caixa => {
      const campo = caixa.querySelector('.qtd input');
      if (campo && n) { campo.value = n; return; }
      if (p.opcoes) { const b = caixa.firstElementChild; b.textContent = textoOpcao(p); b.setAttribute('aria-label', `${b.textContent}: ${p.nome}`); return; }
      const tinhaFoco = caixa.contains(document.activeElement);
      caixa.innerHTML = acaoHtml(p);
      if (tinhaFoco) (caixa.querySelector('[data-passo="1"]') || caixa.firstElementChild).focus({ preventScroll: true });
    });
    $$(`[data-cartao="${id}"]`).forEach(c => c.classList.toggle('no-pedido', n > 0));
  }

  /* ==================== 3. Busca, categorias e lista de produtos ==================== */
  // "Preta" também é achada por "preto" e vice-versa
  const outroGenero = s => s.replace(/a\b/g, 'o') + ' ' + s.replace(/o\b/g, 'a');
  const buscarBase = MD.criarBusca(PRODUTOS, p => ({
    codigo: p.codigo + ' ' + p.barras,
    nome: p.nome,
    extra: [p.busca, p.marca, p.categoriaNome, p.sub, p.embalagem].concat((p.opcoes || []).map(o => p.tipoOpcao === 'Cor' ? o.texto + ' ' + outroGenero(o.texto) : o.texto)).join(' ')
  }));
  function buscar(texto) {
    const palavras = MD.norm(texto).split(' '), r = buscarBase(texto), apelido = POR_CODIGO.get(LOJA.apelidos[palavras.join(' ').replace(/s\b/g, '')]);
    if (apelido) return { itens: [apelido].concat(r.itens.filter(p => p !== apelido)), parecido: false, certo: true };
    if (r.certo) return r;
    // Marca que a loja não tem: "bic azul" procura "caneta azul" e "caneta bic" procura "caneta". Sempre como parecido.
    const i = palavras.findIndex(w => Object.hasOwn(LOJA.lembra, w));
    if (i < 0) return r;
    const outra = buscar(palavras.map((w, j) => j !== i ? w : i ? '' : LOJA.lembra[w]).join(' '));
    return outra.itens.length && (!i || outra.certo) ? { itens: outra.itens, parecido: true, certo: false } : r;
  }

  // Ordem padrão: mais pedidos, promoções e depois o resto, alternando as categorias
  const PESO = new Map(PRODUTOS.map((p, i) => [p.id, (p.consulta ? 3 : p.maisPedido ? 0 : p.precoDe ? 1 : 2) * 1e4 + (i % 30) * 100 + Math.floor(i / 30)]));
  // Espalha as fotos: a mesma foto não fica ao lado, nem logo abaixo, nem muito perto
  const colunas = () => estado.ver === 'compacto' ? 1 : window.innerWidth >= 1000 ? 4 : window.innerWidth >= 680 ? 3 : 2; // igual ao styles.css
  function intercalar(itens) {
    const n = colunas(), fila = itens.slice(), saida = [], resta = {};
    const custo = (foto, i, onde) => { // quanto incomoda ter esta foto na posição i
      let c = 0;
      for (let d = -8; d <= 8; d++) {
        const v = d && onde[i + d]; if (!v || v.foto !== foto) continue;
        const l = Math.abs(d);
        c += l === n || (l === 1 && Math.floor(i / n) === Math.floor((i + d) / n)) ? 100 : l === 1 ? 20 : l === n - 1 || l === n + 1 ? 8 : 4 - l / 3;
      }
      return c;
    };
    fila.forEach(p => { resta[p.foto] = (resta[p.foto] || 0) + 1; });
    while (fila.length) {
      let escolhido = 0, menor = Infinity;
      fila.forEach((p, i) => {
        const c = custo(p.foto, saida.length, saida) - ((resta[p.foto] - 1) * 3 + 1 >= fila.length ? 50 : 0); // foto com muitos produtos não fica toda para o fim
        if (c < menor) { menor = c; escolhido = i; }
      });
      const p = fila.splice(escolhido, 1)[0];
      resta[p.foto]--; saida.push(p);
    }
    for (let volta = 0; volta < 3; volta++) saida.forEach((_, i) => { // o que ainda ficou junto troca de lugar com um vizinho
      if (custo(saida[i].foto, i, saida) < 100) return;
      const soma = (a, b) => custo(saida[a].foto, a, saida) + custo(saida[b].foto, b, saida), trocar = (a, b) => { const x = saida[a]; saida[a] = saida[b]; saida[b] = x; };
      let melhor = -1, ganho = 0;
      for (let j = Math.max(0, i - 12); j < Math.min(saida.length, i + 13); j++) {
        if (saida[j].foto === saida[i].foto) continue;
        const antes = soma(i, j); trocar(i, j);
        const g = antes - soma(i, j); trocar(i, j);
        if (g > ganho) { ganho = g; melhor = j; }
      }
      if (melhor > -1) trocar(i, melhor);
    });
    return saida;
  }

  const ESPECIAIS = [
    { id: 'todos', curto: 'Todos', serve: () => true },
    { id: 'promo', curto: 'Promoções', serve: p => !!p.precoDe },
    { id: 'top', curto: 'Mais pedidos', serve: p => p.maisPedido }
  ];
  const ABAS = ESPECIAIS.concat(CATEGORIAS.map(c => ({ id: c.id, curto: c.curto, nome: c.nome, subs: c.subs, serve: p => p.categoria === c.id })));
  const abaAtual = () => ABAS.find(a => a.id === estado.cat);

  function filtrar() {
    const r = estado.texto ? buscar(estado.texto) : { itens: PRODUTOS, parecido: false };
    const base = estado.marca ? r.itens.filter(p => p.marca === estado.marca) : r.itens; // tudo menos a categoria: usado nos contadores
    const aba = abaAtual();
    let itens = base.filter(aba.serve);
    if (estado.sub) itens = itens.filter(p => (aba.subs ? p.sub : p.categoria) === estado.sub);
    const preco = p => p.consulta ? null : p.preco; // sem preço vai para o fim
    const porPreco = sinal => (a, b) => (preco(a) === null) - (preco(b) === null) || sinal * (preco(a) - preco(b));
    if (estado.ordem === 'menor') itens = itens.slice().sort(porPreco(1));
    else if (estado.ordem === 'maior') itens = itens.slice().sort(porPreco(-1));
    else if (estado.ordem === 'az') itens = itens.slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    else if (!estado.texto) itens = intercalar(itens.slice().sort((a, b) => PESO.get(a.id) - PESO.get(b.id)));
    return { base, itens, parecido: r.parecido, total: r.itens.length }; // com busca, a ordem padrão é a da semelhança
  }

  function montarCategorias() {
    $('cats').innerHTML = ABAS.map(a => `<button type="button" data-cat="${a.id}" class="cat"><span>${esc(a.curto)}</span> <small></small></button>`).join('');
  }
  function atualizarCategorias(base) {
    $$('.cat').forEach((b, i) => {
      const n = base.filter(ABAS[i].serve).length, ativo = ABAS[i].id === estado.cat;
      b.querySelector('small').textContent = n;
      b.setAttribute('aria-pressed', ativo);
      b.hidden = !n && !ativo && i > 0; // na busca, só aparecem as categorias que têm resultado
    });
    const aba = abaAtual();
    const subs = aba.id === 'todos' ? [] : aba.subs ? aba.subs.map(s => [s, s]) : CATEGORIAS.filter(c => base.some(p => aba.serve(p) && p.categoria === c.id)).map(c => [c.id, c.curto]);
    $('subs').hidden = !subs.length;
    MD.redesenhar($('subs'), () => {
      $('subs').innerHTML = [['', 'Tudo']].concat(subs).map(s => `<button type="button" data-sub="${esc(s[0])}" class="sub" aria-pressed="${estado.sub === s[0]}">${esc(s[1])}</button>`).join('');
    });
  }

  function desenhar() {
    const r = filtrar();
    lista = r.itens;
    document.body.classList.toggle('buscando', !!estado.texto);
    MD.passoBusca(!!estado.texto, () => { clearTimeout(espera); $('busca').value = ''; aplicarBusca(''); }); // Voltar do celular limpa a busca
    $('buscaLimpar').hidden = !estado.texto;
    atualizarCategorias(r.base);
    $('ordem').options[0].textContent = estado.texto ? 'Mais parecidos primeiro' : 'Mais pedidos primeiro';
    $('contagem').textContent = contar(lista.length, 'produto', 'produtos');

    const filtros = (estado.marca ? [['marca', 'Marca: ' + estado.marca]] : []).concat(estado.ordem !== 'padrao' ? [['ordem', $('ordem').selectedOptions[0].textContent]] : []);
    $('filtrosAtivos').hidden = !filtros.length;
    $('filtrosAtivos').innerHTML = filtros.map(f => `<button type="button" data-tirar-filtro="${f[0]}">${esc(f[1])} <b>Tirar</b></button>`).join('');

    $('avisoBusca').hidden = !(r.parecido && lista.length);
    $('avisoBusca').textContent = `Não achamos exatamente “${estado.texto}”. Veja os mais parecidos:`;

    mostrados = Math.min(LOJA.porPagina, lista.length);
    $('produtos').className = 'produtos ' + estado.ver;
    $('produtos').innerHTML = lista.slice(0, mostrados).map(cartaoHtml).join('');
    atualizarMais();
    if (!lista.length) mostrarVazio(r.total);
    $('vazio').hidden = lista.length > 0;
    $('ajuda').hidden = !lista.length;
    $('barra').hidden = !lista.length && !filtros.length;
  }
  function mostrarVazio(foraDoFiltro) {
    const temFora = estado.texto && foraDoFiltro > 0;
    $('vazioTitulo').textContent = temFora ? 'Nada aqui com esse nome' : estado.texto ? `Não achamos “${estado.texto}”` : 'Nenhum produto com essa marca aqui';
    $('vazioTexto').textContent = temFora ? 'Mas encontramos em outras partes da loja.' : estado.texto ? 'A loja pode ter mesmo assim. Pergunte no WhatsApp.' : 'Tire o filtro para ver mais produtos.';
    $('vazioVerTudo').textContent = temFora ? `Ver ${contar(foraDoFiltro, 'resultado', 'resultados')} na loja toda` : 'Ver todos os produtos';
    $('vazioVerTudo').dataset.manter = temFora ? '1' : '';
    $('vazioZap').hidden = !estado.texto || temFora;
    $('vazioZap').href = MD.zap(`Olá, ${NOME}! Procurei “${estado.texto}” no catálogo e não achei. Vocês têm?`);
  }
  function atualizarMais() {
    const falta = lista.length - mostrados;
    $('mais').hidden = falta <= 0;
    $('maisInfo').textContent = `Mostrando ${mostrados} de ${lista.length} produtos`;
    $('carregarMais').textContent = `Carregar mais ${Math.min(LOJA.porPagina, falta)}`;
  }
  function carregarMais() { // só acrescenta: os produtos que já estão na tela não são recriados
    const antes = mostrados;
    mostrados = Math.min(lista.length, mostrados + LOJA.porPagina);
    $('produtos').insertAdjacentHTML('beforeend', lista.slice(antes, mostrados).map((p, i) => cartaoHtml(p, antes + i)).join(''));
    atualizarMais();
    if ($('mais').hidden) $('produtos').children[antes].querySelector('h3 button').focus({ preventScroll: true });
  }
  // Se a pessoa já rolou a página, volta para o começo dos resultados
  function irParaResultados(sempre) {
    const fixo = $$('.topo, .busca-faixa').reduce((s, e) => s + e.offsetHeight, 0);
    const y = Math.max(0, Math.round($('catalogo').getBoundingClientRect().top + window.scrollY - fixo));
    if (sempre || window.scrollY > y) window.scrollTo(0, y);
  }
  function aplicarBusca(texto) {
    texto = texto.replace(/\s+/g, ' ').trim();
    if (texto === estado.texto) return;
    if (texto && !estado.texto) { estado.cat = 'todos'; estado.sub = ''; } // busca nova procura na loja toda
    estado.texto = texto;
    desenhar(); irParaResultados();
  }
  function escolherCategoria(id) {
    estado.cat = id; estado.sub = '';
    desenhar(); irParaResultados();
    centralizar($('cats'));
  }
  function centralizar(faixa) { // o botão escolhido fica inteiro na tela
    const b = faixa.querySelector('[aria-pressed=true]');
    if (b) faixa.scrollLeft = b.offsetLeft - (faixa.clientWidth - b.offsetWidth) / 2;
  }
  function verTudo(manterBusca) {
    Object.assign(estado, { cat: 'todos', sub: '', marca: '', ordem: 'padrao', texto: manterBusca ? estado.texto : '' });
    $('busca').value = estado.texto; $('marca').value = ''; $('ordem').value = 'padrao'; $('cats').scrollLeft = 0;
    desenhar();
  }

  /* ==================== 4. Janelas ==================== */
  function abrirJanela(el, aoFechar) {
    el.hidden = false; $('fundo').hidden = false;
    MD.janela.abrir(el, () => { el.hidden = true; $('fundo').hidden = true; if (aoFechar) aoFechar(); });
    const corpo = el.querySelector('.janela-corpo, .gaveta-corpo');
    if (corpo) corpo.scrollTop = 0;
  }

  /* ---------- Janela do produto ---------- */
  let aberto = null; // { p, op, qtd }
  function abrirProduto(id) {
    const p = POR_ID.get(id);
    aberto = { p, op: p.opcoes ? p.padrao || p.opcoes[0].id : null, qtd: 1 };
    $('jpCategoria').textContent = p.categoriaNome;
    $('jpFoto').innerHTML = `<img src="${p.img}" alt="${esc(p.nome)}" width="1000" height="1000" style="background-image:url('${MD.mini(p.img)}')" onload="this.style.backgroundImage=''">`;
    $('jpNome').textContent = p.nome;
    $('jpCodigo').textContent = `Cód. ${p.codigo} · ${p.marca} · ${p.embalagem}`;
    $('jpDesc').textContent = p.descricao;
    $('jpOpcoes').hidden = !p.opcoes;
    $('janelaProduto').classList.toggle('com-opcao', !!p.opcoes);
    const varia = p.opcoes && p.opcoes.some(o => o.preco !== p.preco); // mesmo preço em todas: não repete o valor
    $('jpOpcoes').innerHTML = p.opcoes ? `<p class="rotulo" id="jpOpTitulo">${esc(tituloOpcao(p.tipoOpcao))}</p><div class="opcoes${varia ? '' : ' simples'}" role="group" aria-labelledby="jpOpTitulo">` + p.opcoes.map(o => {
      const cada = o.unidades > 1 ? `<small>sai a ${brl(o.preco / o.unidades)} cada</small>` : '';
      return `<button type="button" data-opcao="${o.id}"><b>${esc(o.texto)}</b>${varia ? `<span>${brl(o.preco)}</span>` : ''}${cada}</button>`;
    }).join('') + '</div><p class="dica" id="jpCor" hidden></p>' : '';
    $('jpPe').innerHTML = p.consulta
      ? `<a class="btn btn-zap btn-largo" href="${esc(zapPreco(p))}" target="_blank" rel="noopener">Consultar preço no WhatsApp</a>`
      : passoHtml('janela:', 1, p.nome) + '<button type="button" class="btn btn-azul" id="jpAdicionar"><span>Adicionar ao pedido</span><strong></strong></button>';
    atualizarProduto();
    abrirJanela($('janelaProduto'));
  }
  function tituloOpcao(tipo) {
    if (/^Para/.test(tipo)) return tipo + '?';
    return `Escolha ${/^(Cor|Embalagem|Capacidade)/.test(tipo) ? 'a' : 'o'} ${tipo.toLowerCase()}`;
  }
  function atualizarProduto() { // só textos e marcações: a foto não pisca
    const { p, qtd } = aberto, o = opcaoDe(p, aberto.op), preco = o ? o.preco : p.preco;
    const antigo = p.precoDe && preco === p.preco ? `<s class="preco-antigo">${brl(p.precoDe)}</s>` : '';
    $('jpPreco').innerHTML = p.consulta ? precoHtml(p) : antigo + `<span class="preco">${brl(preco)}</span>`;
    $$('[data-opcao]', $('jpOpcoes')).forEach(b => b.setAttribute('aria-pressed', b.dataset.opcao === aberto.op));
    if (p.tipoOpcao === 'Cor') { $('jpCor').hidden = p.fotoDeTodasAsCores || p.opcoes[0] === o; $('jpCor').textContent = `A foto mostra a cor ${p.opcoes[0].texto.toLowerCase()}. Você escolheu ${o.texto.toLowerCase()}.`; }
    const ja = [...pedido.values()].filter(it => it.id === p.id);
    $('jpNoPedido').hidden = !ja.length;
    $('jpNoPedido').textContent = 'Já no seu pedido: ' + ja.map(it => { const x = opcaoDe(p, it.op); return x ? `${it.qtd} × ${x.texto}` : it.qtd; }).join(', ');
    if (p.consulta) return;
    $('jpPe').querySelector('.qtd input').value = qtd;
    $('jpAdicionar').querySelector('strong').textContent = brl(preco * qtd);
  }

  /* ==================== 5. Lista pronta ==================== */
  let linhas = []; // { texto, termo, qtd, p, op, duvida, trocando }. Com duvida, só entra no pedido depois do "Sim, é este"
  const NUMEROS = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, doze: 12, quinze: 15, vinte: 20, trinta: 30, cinquenta: 50, cem: 100 };
  const MEDIDA = /^(kg|quilos?|kilos?|g|gr|gramas?|ml|l|lt|lts|litros?|mm|cm|m|metros?|gb|folhas?|fls?|cores|materias?|divisorias|digitos|argolas|pol|polegadas|dpi)$/;
  const SIGLA = /^(x|un|und|unid|unids|unidades?|pct|pcts|pc|pcs|cx|cxs|fd|fds)$/; // some da frase: "2 cx luva" vira "luva"
  const EMBALAGEM = /^(pacotes?|caixas?|fardos?|pares|par|potes?|frascos?|rolos?|kits?|baldes?|tubos?|pecas?)$/; // só some antes de "de": "2 caixas de luva"

  /* Lê uma linha escrita de qualquer jeito: "2 resma sulfite", "1031 x 3", "luva M - 4 cx", "três cadernos" */
  function lerLinha(texto) {
    let s = texto.replace(/^[\s\-–—*•·.]+/, '').replace(/[×*]/g, 'x').replace(/\s+/g, ' ').trim();
    let codigo = null;
    s = s.replace(/(^|[^\d])(\d{4})(?!\d)(\s*[a-zA-Z]*)/g, (tudo, antes, c, depois) => {
      if (codigo || !POR_CODIGO.has(c) || MEDIDA.test(MD.norm(depois))) return tudo;
      codigo = c; return antes + ' ' + depois;
    });
    if (codigo) s = s.replace(/\bc[oó]d(igo)?\b\.?:?/i, ' ').replace(/^[\s\-–;:,.x]+(?=\d)/i, '').replace(/\s+/g, ' ').trim();

    let qtd = 0, unidade = '', m;
    const numero = s.match(/^([a-zA-ZêÊ]+)\s+(.+)$/); // três cadernos, meia dúzia de lápis
    if (numero && NUMEROS[MD.norm(numero[1])]) s = NUMEROS[MD.norm(numero[1])] + ' ' + numero[2];
    s = s.replace(/^meia d[uú]zia( de)?/i, '6').replace(/^(\d+)?\s*d[uú]zias?( de)?/i, (_, n) => String((Number(n) || 1) * 12));

    if ((m = s.match(/^(\d{1,4})\s*([^\s\d.,]*)\.?\s*(.*)$/))) { // número no começo
      const palavra = MD.norm(m[2]);
      if (!MEDIDA.test(palavra) && !(palavra === 'x' && /^\d+\s*(mm|cm|m)?\b/i.test(m[3]) && !codigo)) {
        qtd = Number(m[1]); s = `${m[2]} ${m[3]}`;
        if (SIGLA.test(palavra) || (EMBALAGEM.test(palavra) && /^d[eao]s?\s/i.test(m[3]))) { unidade = palavra; s = m[3].replace(/^d[eao]s?\s+/i, ''); }
      }
    }
    if (!qtd && (m = s.match(/^(.*?)([\s,;:=\-–(x]+)(\d{1,4})\s*([^\s\d]*)\)?\.?$/i))) { // número no fim
      const palavra = MD.norm(m[4]), forte = /[,;:=\-–(x]/i.test(m[2].trim()), ehUnidade = SIGLA.test(palavra) || EMBALAGEM.test(palavra);
      const medidas = /\d\s*$/.test(m[1]) && /x/i.test(m[2]); // 76 x 76
      const doNome = !forte && !ehUnidade && (() => { const r = buscar(s); return !r.parecido && r.itens[0] && MD.norm(r.itens[0].nome).split(' ').includes(m[3]); })(); // "mop 360"
      if ((!palavra || ehUnidade) && !medidas && !doNome) { qtd = Number(m[3]); unidade = palavra; s = m[1]; }
    }
    return { codigo, qtd: limitar(qtd) || 1, termo: s.trim(), unidade };
  }
  function opcaoDaLinha(p, frase) { // "luva G" já vem com o tamanho G marcado
    if (!p.opcoes) return null;
    const tem = new Set(MD.norm(frase.replace(/(\d)([a-z])/gi, '$1 $2')).split(' ').map(w => w.length > 3 ? w.replace(/s$/, '') : w));
    if (tem.has('cx') || tem.has('cxs')) tem.add('caixa');
    const partes = o => MD.norm(o.texto.replace(/(\d)([a-z])/gi, '$1 $2')).split(' ').filter(w => w !== 'com' && w !== 'de').map(w => w.length > 3 ? w.replace(/s$/, '') : w);
    const achou = p.opcoes.find(o => {
      const t = partes(o);
      if (p.tipoOpcao === 'Cor') return tem.has(t[0]) || tem.has(t[0].replace(/a$/, 'o')) || tem.has(t[0].replace(/o$/, 'a'));
      return t.every(w => tem.has(w));
    }) || (p.tipoOpcao === 'Embalagem' && tem.has('caixa') && p.opcoes.find(o => /^Caixa/.test(o.texto)));
    return achou ? achou.id : p.padrao || p.opcoes[0].id;
  }
  function separarLinhas(texto) {
    let l = texto.split(/\r?\n/).map(x => x.trim()).filter(x => /[a-z0-9]/i.test(x) && !/^[^\d]*:$/.test(x)); // pula títulos como "Limpeza:"
    if (l.length > 2 && l.every((x, i) => new RegExp(`^${i + 1}\\s*[.)\\-]\\s`).test(x))) l = l.map(x => x.replace(/^\d+\s*[.)\-]\s*/, '')); // "1. resma" é numeração, não quantidade
    return l.flatMap(x => { // "2 resmas, 3 canetas e 1 grampeador" numa linha só
      const partes = x.split(/[;,]\s+(?!\d+\s*$)|\s+e\s+(?=\d+\s|uma?\s|dois\s|duas\s|tr[eê]s\s)/i).map(y => y.trim()).filter(Boolean);
      return partes.length > 1 && partes.some(y => /(^|\s)(\d+|uma?|dois|duas|tr[eê]s)\s/i.test(y)) ? partes : [x];
    }).map(x => x.replace(/^(eu )?(preciso|quero|queria|gostaria|vou querer|me v[eê]|manda|separa)( de| do| da)?\s+/i, ''))
      .filter(x => !/^(ol[aá]|oi+|bom dia|boa tarde|boa noite|tudo bem|por favor|obrigad[oa]|lista( de compras)?)\W*$/i.test(x)).slice(0, 80);
  }
  function conferirLista() {
    const textos = separarLinhas($('listaTexto').value);
    $('listaErro').hidden = textos.length > 0;
    if (!textos.length) { $('listaErro').textContent = 'Escreva pelo menos um produto.'; $('listaTexto').focus(); return; }
    linhas = textos.map(texto => {
      const l = lerLinha(texto), r = l.codigo ? null : buscar(l.termo);
      const semBusca = !l.codigo && !MD.norm(l.termo); // linha só com número que não é código
      const p = l.codigo ? POR_CODIGO.get(l.codigo) : semBusca ? null : r.itens[0] || null;
      return { texto, termo: l.codigo ? p.nome.split(' ').slice(0, 2).join(' ') : semBusca ? texto : l.termo, frase: `${l.termo} ${l.unidade}`, qtd: l.qtd, p, op: p && opcaoDaLinha(p, `${l.termo} ${l.unidade}`), duvida: !!(p && r && !r.certo), trocando: false };
    });
    mostrarResultado(true);
  }
  function parecidos(l) { // até 5 produtos parecidos com o que foi escrito
    let itens = buscar(l.termo).itens.filter(p => p !== l.p);
    if (l.p && itens.length < 5) itens = itens.concat(PRODUTOS.filter(p => p.sub === l.p.sub && p !== l.p && !itens.includes(p)));
    return itens.slice(0, 5);
  }
  const precoLinha = l => { const o = opcaoDe(l.p, l.op); return o ? o.preco : l.p.preco; };
  const pronta = l => l.p && !l.p.consulta && !l.duvida;
  const prontas = () => linhas.filter(pronta);
  const faltando = () => linhas.filter(l => !pronta(l));
  const zapFalta = ls => MD.zap(`Olá, ${NOME}! Vocês têm?\n` + ls.map(l => `- ${l.texto}`).join('\n'));

  function linhaHtml(l, i) {
    const tirar = `<button type="button" class="btn-remover" data-linha-tirar="${i}" aria-label="Remover da lista: ${esc(l.texto)}">${icone('lixeira', 16)}Remover</button>`;
    if (!l.p) return `<div class="linha linha-falta" data-linha="${i}"><p><b>Não achamos “${esc(l.texto)}”.</b> A loja pode ter mesmo assim.</p>
      <div class="linha-acoes"><a class="btn btn-zap-claro" href="${esc(zapFalta([l]))}" target="_blank" rel="noopener">Perguntar no WhatsApp</a>${tirar}</div></div>`;
    const p = l.p, consulta = p.consulta;
    const acoes = l.duvida ? `<button type="button" class="btn btn-azul" data-linha-sim="${i}" aria-label="Sim, é este: ${esc(p.nome)}">Sim, é este</button>`
      : consulta ? `<a class="btn btn-zap-claro" href="${esc(zapPreco(p))}" target="_blank" rel="noopener">Consultar preço</a>` : passoHtml('linha:' + i, l.qtd, p.nome);
    return `<div class="linha${l.duvida ? ' linha-duvida' : ''}" data-linha="${i}">
      <p class="linha-texto">Você escreveu: “${esc(l.texto)}”${l.duvida ? '<b>Não temos certeza. É este produto?</b>' : ''}</p>
      <div class="linha-corpo">${fotoHtml(p, 72, true)}<div><h3>${esc(p.nome)}</h3><p>Cód. ${p.codigo} · ${esc(p.embalagem)}</p>
        <div class="linha-preco">${consulta ? precoHtml(p) : `<span class="preco">${brl(precoLinha(l))}</span>`}<button type="button" class="btn-texto" data-linha-trocar="${i}" aria-expanded="${l.trocando}">${l.trocando ? 'Fechar parecidos' : l.duvida ? 'Ver outros' : 'Não é este? Trocar'}</button></div></div></div>
      ${l.duvida ? '' : consulta ? '<p class="dica">Este produto não entra no pedido. Peça o preço para a loja.</p>' : p.opcoes ? `<select data-linha-op="${i}" aria-label="${esc(p.tipoOpcao)} de ${esc(p.nome)}">${p.opcoes.map(o => `<option value="${o.id}"${o.id === l.op ? ' selected' : ''}>${esc(p.tipoOpcao)}: ${esc(o.texto)}</option>`).join('')}</select>` : ''}
      <div class="linha-acoes">${acoes}${tirar}</div>
      ${l.trocando ? `<div class="parecidos">${parecidos(l).map(x => `<button type="button" data-linha-usar="${i}" data-produto="${x.id}">${fotoHtml(x, 48, true)}<span>${esc(x.nome)}</span><b>${x.consulta ? 'Consultar' : brl(x.preco)}</b></button>`).join('')}
        <button type="button" data-linha-usar="${i}" data-produto="">Nenhum destes</button></div>` : ''}
    </div>`;
  }
  function mostrarResultado(doTopo) {
    if (!linhas.length) return editarLista();
    $('listaEscrever').hidden = true; $('listaResultado').hidden = false;
    const falta = linhas.filter(l => !l.p);
    MD.redesenhar($('listaResultado'), () => {
      $('listaResultado').innerHTML = `<p class="lista-titulo"><b>Confira sua lista.</b> ${linhas.some(l => l.duvida) ? 'Toque em “Sim, é este” nos que ficaram em dúvida.' : 'Mude a quantidade ou troque o que precisar.'}</p>` + linhas.map(linhaHtml).join('')
        + (falta.length > 1 ? `<a class="btn btn-zap-claro btn-largo" href="${esc(zapFalta(falta))}" target="_blank" rel="noopener">Perguntar os ${falta.length} que faltam no WhatsApp</a>` : '');
    });
    if (doTopo) $('janelaLista').querySelector('.janela-corpo').scrollTop = 0;
    peDaLista();
  }
  function redesenharLinha(i) { MD.redesenhar($('listaResultado'), () => { $('listaResultado').querySelector(`[data-linha="${i}"]`).outerHTML = linhaHtml(linhas[i], i); }); peDaLista(); }
  function editarLista() {
    linhas = [];
    $('listaEscrever').hidden = false; $('listaResultado').hidden = true; $('listaResultado').innerHTML = '';
    peDaLista();
  }
  function peDaLista() {
    const pe = $('listaPe'), kits = !$('painelKits').hidden;
    pe.hidden = kits;
    if (kits) return;
    if ($('listaResultado').hidden) { pe.innerHTML = '<button type="button" class="btn btn-azul btn-largo" id="listaConferir">Achar meus produtos</button>'; return; }
    const ok = prontas(), total = ok.reduce((s, l) => s + precoLinha(l) * l.qtd, 0);
    pe.innerHTML = `<button type="button" class="btn btn-claro" id="listaEditar">Editar lista</button>
      <button type="button" class="btn btn-azul" id="listaAdicionar"${ok.length ? '' : ' disabled'}><span>Adicionar ${contar(ok.length, 'produto', 'produtos')}</span><strong>${brl(total)}</strong></button>`;
  }
  function adicionarLista() {
    const ok = prontas(), falta = faltando();
    ok.forEach(l => somar(l.p.id, l.op, l.qtd));
    if (falta.length) { // o que não achamos ou não foi confirmado vai anotado na observação, para a loja ver
      const obs = 'Também procuro: ' + falta.map(l => l.texto).join('; ');
      if (!$('obs').value.includes(obs)) $('obs').value = ($('obs').value.trim() ? $('obs').value.trim() + '\n' : '') + obs;
    }
    $('listaTexto').value = ''; editarLista();
    abrirPedido();
    recado(contar(ok.length, 'produto adicionado', 'produtos adicionados') + (falta.length ? '. O que faltou foi para a observação.' : '.'));
  }

  const itensDoKit = k => k.itens.map(([codigo, qtd, texto]) => { const p = POR_CODIGO.get(codigo); return { p, qtd, o: p.opcoes ? p.opcoes.find(x => x.texto === texto) || p.opcoes[0] : null }; });
  function montarKits() {
    $('painelKits').innerHTML = '<p class="dica">Um toque coloca tudo no pedido. Depois você muda as quantidades como quiser.</p>' + KITS.map(k => {
      const itens = itensDoKit(k);
      return `<article class="kit"><h3>${esc(k.nome)}</h3><p>${esc(k.desc)}</p><ul>${itens.map(({ p, qtd, o }) => `<li>${fotoHtml(p, 44)}<span><b>${qtd} × ${esc(p.nome)}</b><small>${esc(o ? `${p.tipoOpcao}: ${o.texto}` : p.embalagem)}</small></span><em>${brl((o ? o.preco : p.preco) * qtd)}</em></li>`).join('')}</ul>
        <button type="button" class="btn btn-azul btn-largo" data-kit="${k.id}"><span>Adicionar o kit</span><strong>${brl(itens.reduce((s, { p, qtd, o }) => s + (o ? o.preco : p.preco) * qtd, 0))}</strong></button></article>`;
    }).join('');
  }
  function mostrarAba(aba) {
    $$('[data-aba]').forEach(b => { b.setAttribute('aria-selected', b.dataset.aba === aba); b.tabIndex = b.dataset.aba === aba ? 0 : -1; });
    $('painelColar').hidden = aba !== 'colar'; $('painelKits').hidden = aba !== 'kits';
    peDaLista();
  }
  function abrirLista(aba) {
    MD.janela.fecharTudo();
    mostrarAba(aba); abrirJanela($('janelaLista'));
  }

  /* ==================== 6. Pedido: conferir e enviar ==================== */
  function abrirPedido() {
    MD.janela.fecharTudo();
    mostrarPronto(false); montarAgenda(); atualizarPedido();
    abrirJanela($('gaveta'));
  }
  function atualizarBarra() {
    const c = contas();
    $('pedidoN').textContent = c.itens;
    $('barraPedido').hidden = !c.itens;
    document.body.classList.toggle('tem-pedido', c.itens > 0);
    $('barraResumo').textContent = `${contar(c.itens, 'item', 'itens')} · ${brl(c.produtos)}`;
    // Entrega grátis só interessa a quem escolheu receber em casa
    $('barraDica').textContent = !c.entrega ? 'Toque para conferir e enviar' : c.gratis ? 'Entrega grátis' : `Faltam ${brl(LOJA.freteGratis - c.subtotal)} para entrega grátis`;
  }
  function itemHtml(chave, it) {
    const p = POR_ID.get(it.id), o = opcaoDe(p, it.op);
    return `<div class="item" data-item="${esc(chave)}">${fotoHtml(p, 64, true)}
      <div><p class="item-nome">${esc(p.nome)}</p>
        <p class="item-det">Cód. ${p.codigo} · ${esc(o ? `${p.tipoOpcao}: ${o.texto}` : p.embalagem)}</p>
        <p class="item-det">${brl(precoDe(it))} cada</p></div>
      <div class="item-pe">${passoHtml('pedido:' + chave, it.qtd, p.nome + (o ? ' ' + o.texto : ''))}
        <button type="button" class="btn-remover" data-remover="${esc(chave)}" aria-label="Remover ${esc(p.nome)}">${icone('lixeira', 16)}Remover</button>
        <strong></strong></div></div>`;
  }
  function atualizarPedido() {
    const vazio = !pedido.size;
    $('pedidoVazio').hidden = !vazio || !$('pronto').hidden;
    $('pedidoForm').hidden = vazio || !$('pronto').hidden;
    $('gavetaPe').hidden = $('pedidoForm').hidden;

    // Itens: cria, atualiza ou tira só o que mudou
    $$('.item', $('itens')).forEach(el => { if (!pedido.has(el.dataset.item)) el.remove(); });
    pedido.forEach((it, k) => {
      let el = $$('.item', $('itens')).find(x => x.dataset.item === k);
      if (!el) { $('itens').insertAdjacentHTML('beforeend', itemHtml(k, it)); el = $('itens').lastElementChild; }
      el.querySelector('.qtd input').value = it.qtd;
      el.querySelector('strong').textContent = brl(precoDe(it) * it.qtd);
    });
    if (vazio) return;

    const c = contas();
    $('camposEntrega').hidden = !c.entrega;
    $('rotuloDia').textContent = c.entrega ? 'Dia da entrega' : 'Dia para retirar';
    $('freteTexto').textContent = c.gratis ? 'Entrega grátis neste pedido!' : `Faltam ${brl(LOJA.freteGratis - c.subtotal)} para a entrega ficar grátis.`;
    $('freteBarra').style.width = Math.min(100, c.subtotal / LOJA.freteGratis * 100) + '%';
    $('frete').classList.toggle('gratis', c.gratis);
    const pagar = marcado('pagar');
    $$('[data-pagar]').forEach(el => { el.hidden = el.dataset.pagar !== pagar; });
    $('pix').value = MD.pixExemplo(c.total);
    $('cartaoTexto').textContent = c.entrega ? 'Levamos a maquininha. Crédito ou débito, na hora da entrega.' : 'Você paga na loja, no crédito ou no débito.';
    atualizarPrazos(c.produtos);

    const cupomVale = c.desconto > 0;
    $('cupomAviso').hidden = !cupom && !$('cupomAviso').dataset.erro;
    if (cupom) $('cupomAviso').textContent = cupomVale ? `Cupom ${LOJA.cupom.codigo} aplicado: ${LOJA.cupom.porcento}% de desconto.` : `O cupom ${LOJA.cupom.codigo} vale a partir de ${brl(LOJA.cupom.minimo)} em produtos.`;
    const linhaTotal = (nome, valor, classe) => `<div${classe ? ` class="${classe}"` : ''}><dt>${esc(nome)}</dt><dd>${esc(valor)}</dd></div>`;
    $('totais').innerHTML = linhaTotal(`Produtos (${contar(c.itens, 'item', 'itens')})`, brl(c.subtotal))
      + (cupomVale ? linhaTotal('Desconto do cupom', '- ' + brl(c.desconto), 'desconto') : '')
      + linhaTotal(c.entrega ? 'Entrega' : 'Retirada na loja', !c.entrega || c.gratis ? 'Grátis' : c.bairro ? brl(c.frete) : 'Escolha o bairro')
      + linhaTotal('Total', brl(c.total), 'total');
    $('enviarTotal').textContent = brl(c.total);
  }

  /* ---------- Dia, horário e boleto ---------- */
  let dias = [];
  function montarAgenda() {
    const antes = $('dia').value;
    dias = MD.agenda(5);
    $('dia').innerHTML = dias.map(d => `<option>${esc(d.rotulo)}</option>`).join('');
    if (dias.some(d => d.rotulo === antes)) $('dia').value = antes;
    montarPeriodos();
  }
  function montarPeriodos() {
    const d = dias[$('dia').selectedIndex] || dias[0], antes = $('periodo').value;
    $('periodo').innerHTML = (d.manha ? `<option>${LOJA.periodos.manha}</option>` : '') + (d.tarde ? `<option>${LOJA.periodos.tarde}</option>` : '');
    if ([...$('periodo').options].some(o => o.value === antes)) $('periodo').value = antes;
  }
  let prazo = 0;
  function atualizarPrazos(valor) {
    const pode = LOJA.boleto.filter(b => valor >= b.minimo);
    if (!pode.some(b => b.dias === prazo)) prazo = pode.length ? pode[0].dias : 0;
    MD.redesenhar($('prazos'), () => {
      $('prazos').innerHTML = LOJA.boleto.map(b => `<button type="button" data-prazo="${b.dias}" aria-pressed="${b.dias === prazo}"${valor >= b.minimo ? '' : ' disabled'}><b>${b.dias} dias</b><small>a partir de ${brlCurto(b.minimo)}</small></button>`).join('');
    });
  }

  /* ---------- Conferência dos campos ---------- */
  function limparErros() { $$('.erro', $('pedidoForm')).forEach(e => { e.hidden = true; }); $$('[aria-invalid]', $('pedidoForm')).forEach(e => e.removeAttribute('aria-invalid')); }
  function erro(idErro, texto, campo) {
    const aviso = $(idErro);
    aviso.textContent = texto; aviso.hidden = false;
    if (campo) campo.setAttribute('aria-invalid', 'true');
    const alvo = campo || aviso;
    alvo.scrollIntoView({ block: 'center' }); alvo.focus({ preventScroll: true });
    return false;
  }
  const lerDocumento = () => { const d = $('documento').value.toUpperCase().replace(/[^0-9A-Z]/g, ''); return /^\d{11}$/.test(d) || /^[0-9A-Z]{12}\d{2}$/.test(d) ? d : ''; };
  const lerTroco = () => Number($('troco').value.replace(/[^\d,.]/g, '').replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')) || 0;
  function conferir(c) {
    limparErros();
    if (c.entrega) {
      if (c.subtotal < LOJA.minimoEntrega) return erro('erroMinimo', `Para entregar, o pedido precisa ter pelo menos ${brl(LOJA.minimoEntrega)} em produtos. Adicione mais ou escolha Retirar na loja.`);
      if (!c.bairro) return erro('erroBairro', 'Escolha o seu bairro.', $('bairro'));
      if ($('endereco').value.trim().length < 5) return erro('erroEndereco', 'Escreva a rua, o número e o complemento.', $('endereco'));
    }
    const pagar = marcado('pagar');
    if (pagar === 'dinheiro' && $('troco').value.trim() && lerTroco() < c.total) return erro('erroTroco', `O valor precisa ser maior que o total de ${brl(c.total)}. Se não quer troco, deixe vazio.`, $('troco'));
    if (pagar === 'boleto') {
      if (!prazo) return erro('erroPrazo', `Boleto só para pedidos a partir de ${brl(LOJA.boleto[0].minimo)}. Escolha outra forma de pagamento.`);
      if (!lerDocumento()) return erro('erroDocumento', 'Confira o número: CPF tem 11 números e CNPJ tem 14.', $('documento'));
    }
    if ($('nome').value.trim().length < 2) return erro('erroNome', 'Escreva o seu nome.', $('nome'));
    return true;
  }

  /* ---------- Mensagem do WhatsApp ---------- */
  function mensagem(c, numero) {
    const pagar = marcado('pagar');
    const t = [`*Pedido #${numero} · ${NOME}*`, ''];
    pedido.forEach(it => {
      const p = POR_ID.get(it.id), o = opcaoDe(p, it.op);
      t.push(`*${it.qtd}x ${p.nome}*`, `Cód. ${p.codigo} · ${o ? `${p.tipoOpcao}: ${o.texto}` : p.embalagem}`, `${brl(precoDe(it))} cada = ${brl(precoDe(it) * it.qtd)}`, '');
    });
    t.push(`Produtos: ${brl(c.subtotal)}`);
    if (c.desconto) t.push(`Cupom ${LOJA.cupom.codigo}: - ${brl(c.desconto)}`);
    if (c.entrega) t.push(`Entrega: ${c.gratis ? 'Grátis' : brl(c.frete)}`);
    t.push(`*Total: ${brl(c.total)}*`, '');
    t.push(c.entrega ? `*Receber em casa*\n${$('endereco').value.trim()}\nBairro: ${c.bairro.nome}` : '*Retirar na loja*');
    t.push(`Quando: ${$('dia').value} · ${$('periodo').value}`);
    const troco = lerTroco();
    t.push('Pagamento: ' + {
      pix: 'Pix', cartao: 'Cartão (crédito ou débito)',
      dinheiro: 'Dinheiro' + (troco ? ` (troco para ${brl(troco)})` : ''),
      boleto: `Boleto em ${prazo} dias (${lerDocumento().length === 11 ? 'CPF' : 'CNPJ'} ${lerDocumento()})`
    }[pagar]);
    t.push(`Cliente: ${$('nome').value.trim()}`);
    if ($('obs').value.trim()) t.push(`Observação: ${$('obs').value.trim()}`);
    t.push('', '(Prévia · preços ilustrativos)');
    return t.join('\n');
  }
  function enviar() {
    const c = contas();
    if (!c.itens || !conferir(c)) return;
    const numero = 1000 + Math.floor(Math.random() * 9000), texto = mensagem(c, numero), url = MD.zap(texto);
    $('prontoTitulo').textContent = `Pedido #${numero} · ${brl(c.total)}`;
    $('prontoTexto').textContent = `Abrimos o WhatsApp da loja, ${MD.whatsFmt}, com o pedido escrito. Agora é só tocar em enviar por lá.`.replace(MD.whatsFmt, MD.whatsFmt.replace(' ', '\u00a0').replace('-', '\u2011'));
    $('prontoMensagem').textContent = texto;
    $('abrirZapDeNovo').href = url;
    mostrarPronto(true); atualizarPedido();
    $('gavetaCorpo').scrollTop = 0; $('pronto').focus({ preventScroll: true });
    window.open(url, '_blank', 'noopener');
  }
  function mostrarPronto(sim) { $('pronto').hidden = !sim; $('gavetaTitulo').textContent = sim ? 'Pedido pronto' : 'Seu pedido'; }

  /* ---------- Recado rápido no pé da tela ---------- */
  let relogio = 0, desfazer = null;
  function recado(texto, aoDesfazer) {
    clearTimeout(relogio);
    desfazer = aoDesfazer || null;
    $('recadoTexto').textContent = texto; $('recadoDesfazer').hidden = !desfazer; $('recado').hidden = false;
    relogio = setTimeout(() => { $('recado').hidden = true; }, desfazer ? 6000 : 3500);
  }
  function remover(chave) {
    const antes = new Map([...pedido].map(([k, it]) => [k, { ...it }])), it = pedido.get(chave);
    if (!it) return;
    definirQtd(it.id, it.op, 0);
    recado(`${POR_ID.get(it.id).nome} saiu do pedido.`, () => trocarPedido(antes));
  }

  /* ==================== 7. Toques e campos ==================== */
  function mudarPasso(caixa, calcular) {
    const [quem, ref] = caixa.dataset.qtd.split(/:(.*)/), campo = caixa.querySelector('input');
    if (quem === 'pedido') {
      const it = pedido.get(ref); if (!it) return;
      const n = limitar(calcular(it.qtd));
      if (!n && !$('gaveta').hidden) remover(ref); else definirQtd(it.id, it.op, n);
    } else if (quem === 'janela') { aberto.qtd = Math.max(1, limitar(calcular(aberto.qtd))); atualizarProduto(); }
    else { const l = linhas[ref]; l.qtd = Math.max(1, limitar(calcular(l.qtd))); campo.value = l.qtd; peDaLista(); }
  }

  document.addEventListener('click', e => {
    const alvo = sel => e.target.closest(sel);
    let b;
    if ((b = alvo('[data-passo]'))) return mudarPasso(b.closest('[data-qtd]'), n => n + Number(b.dataset.passo));
    if ((b = alvo('[data-adicionar]'))) return somar(b.dataset.adicionar, null, 1);
    if ((b = alvo('[data-abrir]'))) return abrirProduto(b.dataset.abrir);
    if ((b = alvo('[data-abrir-lista]'))) return abrirLista(b.dataset.abrirLista);
    if ((b = alvo('[data-cat]'))) return escolherCategoria(b.dataset.cat);
    if ((b = alvo('[data-sub]'))) { estado.sub = b.dataset.sub; desenhar(); centralizar($('subs')); return irParaResultados(); }
    if ((b = alvo('[data-tirar-filtro]'))) { const f = b.dataset.tirarFiltro; estado[f] = f === 'marca' ? '' : 'padrao'; $(f).value = estado[f]; return desenhar(); }
    if ((b = alvo('[data-ver]'))) { estado.ver = b.dataset.ver; $$('[data-ver]').forEach(x => x.setAttribute('aria-pressed', x === b)); nCol = colunas(); desenhar(); return irParaResultados(); }
    if (alvo('[data-fechar]') || e.target === $('fundo')) return MD.janela.fechar();

    if ((b = alvo('[data-opcao]'))) { aberto.op = b.dataset.opcao; return atualizarProduto(); }
    if (alvo('#jpAdicionar')) { const { p, op, qtd } = aberto; somar(p.id, op, qtd); MD.janela.fechar(); return recado(`${qtd} × ${p.nome} no pedido.`); }

    if ((b = alvo('[data-aba]'))) return mostrarAba(b.dataset.aba);
    if (alvo('#listaConferir')) return conferirLista();
    if (alvo('#listaEditar')) { editarLista(); return $('listaTexto').focus(); }
    if (alvo('#listaAdicionar')) return adicionarLista();
    if (alvo('#listaExemplo')) { $('listaTexto').value = '2 resma sulfite\n5 caderno universitário\n1191 x 3\ncaneta azul\n4 papel toalha'; $('listaErro').hidden = true; return; }
    if ((b = alvo('[data-linha-trocar]'))) { const i = +b.dataset.linhaTrocar; linhas[i].trocando = !linhas[i].trocando; return redesenharLinha(i); }
    if ((b = alvo('[data-linha-sim]'))) { const i = +b.dataset.linhaSim; Object.assign(linhas[i], { duvida: false, trocando: false }); mostrarResultado(); const mais = $('listaResultado').querySelector(`[data-linha="${i}"] [data-passo="1"]`); if (mais) mais.focus({ preventScroll: true }); return; }
    if ((b = alvo('[data-linha-usar]'))) {
      const l = linhas[+b.dataset.linhaUsar], p = POR_ID.get(b.dataset.produto) || null;
      Object.assign(l, { p, op: p && opcaoDaLinha(p, l.frase), duvida: false, trocando: false });
      return mostrarResultado();
    }
    if ((b = alvo('[data-linha-tirar]'))) { linhas.splice(+b.dataset.linhaTirar, 1); return mostrarResultado(); }
    if ((b = alvo('[data-kit]'))) {
      const k = KITS.find(x => x.id === b.dataset.kit);
      itensDoKit(k).forEach(({ p, qtd, o }) => somar(p.id, o && o.id, qtd));
      abrirPedido(); return recado(`Kit ${k.nome} no pedido.`);
    }

    if ((b = alvo('[data-remover]'))) return remover(b.dataset.remover);
    if ((b = alvo('[data-prazo]'))) { prazo = +b.dataset.prazo; return atualizarPrazos(contas().produtos); }
  });
  document.addEventListener('change', e => {
    const caixa = e.target.closest('[data-qtd]');
    if (caixa) return mudarPasso(caixa, atual => { const n = e.target.value.replace(/\D/g, ''); return n === '' ? (e.target.value = atual) : Number(n); });
    if (e.target.dataset.linhaOp) { const i = +e.target.dataset.linhaOp; linhas[i].op = e.target.value; return redesenharLinha(i); }
    if (e.target.name === 'receber' || e.target.name === 'pagar' || e.target.id === 'bairro') { limparErros(); atualizarPedido(); atualizarBarra(); }
    if (e.target.id === 'dia') montarPeriodos();
  });
  document.addEventListener('keydown', e => { // Enter no campo de quantidade confirma o número
    if (e.key === 'Enter' && e.target.closest('[data-qtd] input')) { e.preventDefault(); e.target.blur(); }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.dataset.aba) { const outra = e.target.dataset.aba === 'colar' ? 'kits' : 'colar'; mostrarAba(outra); $$(`[data-aba="${outra}"]`)[0].focus(); }
  });
  document.addEventListener('focusin', e => { if (e.target.matches('[data-qtd] input')) e.target.select(); });

  let espera = 0;
  $('busca').addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => aplicarBusca($('busca').value), 90); });
  $('buscaForm').addEventListener('submit', e => { // tecla Buscar do celular: esconde o teclado e mostra os resultados
    e.preventDefault(); clearTimeout(espera); aplicarBusca($('busca').value); $('busca').blur(); irParaResultados(true);
  });
  $('buscaLimpar').addEventListener('click', () => { $('busca').value = ''; aplicarBusca(''); window.scrollTo(0, 0); $('busca').focus(); });
  $('btnFiltrar').addEventListener('click', () => { const abriu = $('filtros').classList.toggle('aberto'); $('btnFiltrar').setAttribute('aria-expanded', abriu); });
  $('ordem').addEventListener('change', e => { estado.ordem = e.target.value; desenhar(); });
  $('marca').addEventListener('change', e => { estado.marca = e.target.value; desenhar(); });
  $('carregarMais').addEventListener('click', carregarMais);
  $('vazioVerTudo').addEventListener('click', e => { verTudo(!!e.currentTarget.dataset.manter); irParaResultados(true); });
  $('marcaLink').addEventListener('click', e => { e.preventDefault(); verTudo(); window.scrollTo(0, 0); });

  $('abrirPedido').addEventListener('click', abrirPedido);
  $('barraPedidoBtn').addEventListener('click', abrirPedido);
  $('pedidoForm').addEventListener('submit', e => e.preventDefault());
  $('pedidoForm').addEventListener('input', e => { // some com o aviso assim que a pessoa corrige
    if (e.target.getAttribute('aria-invalid')) { e.target.removeAttribute('aria-invalid'); const a = $(e.target.getAttribute('aria-describedby')); if (a) a.hidden = true; }
  });
  $('esvaziar').addEventListener('click', () => { const antes = pedido; trocarPedido(new Map()); recado('Pedido esvaziado.', () => trocarPedido(antes)); });
  $('enviar').addEventListener('click', enviar);
  $('aplicarCupom').addEventListener('click', () => {
    const v = $('cupom').value.trim().toUpperCase(), aviso = $('cupomAviso');
    cupom = v === LOJA.cupom.codigo;
    aviso.dataset.erro = cupom || !v ? '' : '1';
    if (!cupom) aviso.textContent = `O cupom ${v} não existe. Confira o código.`;
    atualizarPedido(); atualizarBarra();
  });
  $('cupom').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('aplicarCupom').click(); } });
  $('copiarPix').addEventListener('click', () => MD.copiar($('pix').value).then(ok => { $('pixAviso').textContent = (ok ? 'Copiado. ' : 'Não deu para copiar. Toque no código e segure. ') + 'Código de exemplo: nenhum banco aceita.'; }));
  $('copiarMensagem').addEventListener('click', () => MD.copiar($('prontoMensagem').textContent).then(ok => recado(ok ? 'Mensagem copiada.' : 'Não deu para copiar. Selecione o texto e copie.')));
  $('voltarEditar').addEventListener('click', () => { mostrarPronto(false); atualizarPedido(); $('gavetaCorpo').scrollTop = 0; });
  $('novoPedido').addEventListener('click', () => {
    cupom = false; $('cupom').value = ''; $('cupomAviso').dataset.erro = ''; $('cupomCaixa').open = false; $('obs').value = ''; $('troco').value = '';
    trocarPedido(new Map());
    MD.janela.fecharTudo(); verTudo();
    setTimeout(() => window.scrollTo(0, 0), 120); // depois que o navegador termina de voltar a janela
  });
  $('recadoDesfazer').addEventListener('click', () => { $('recado').hidden = true; if (desfazer) desfazer(); });

  /* ==================== 8. Início ==================== */
  document.title = `${NOME} · Catálogo digital`;
  $('nomeLoja').textContent = NOME; $('nomeRodape').textContent = NOME;
  $('marcaLink').href = location.pathname + location.search;
  $('foneRodape').textContent = MD.whatsFmt;
  $$('[data-zap]').forEach(a => { a.href = MD.zap(a.dataset.zap.replace('Olá!', `Olá, ${NOME}!`)); });
  $('aberturaTexto').textContent = `${PRODUTOS.length} produtos. Entrega grátis a partir de ${brlCurto(LOJA.freteGratis)}.`;
  $('rodapeRegras').textContent = `Entrega grátis a partir de ${brl(LOJA.freteGratis)}. Boleto em ${LOJA.boleto.map(b => b.dias).join(', ').replace(/, (\d+)$/, ' ou $1')} dias. Cupom ${LOJA.cupom.codigo}: ${LOJA.cupom.porcento}% de desconto a partir de ${brl(LOJA.cupom.minimo)}.`;
  $('entregaResumo').textContent = `Grátis a partir de ${brlCurto(LOJA.freteGratis)}`;
  $('marca').innerHTML += MARCAS.map(m => `<option>${esc(m)}</option>`).join('');
  $('bairro').innerHTML = '<option value="">Escolha seu bairro</option>' + LOJA.bairros.map((b, i) => `<option value="${i}">${esc(b.nome)} · ${brl(b.taxa)}</option>`).join('');
  $('destaques').innerHTML = DESTAQUES.map(c => POR_CODIGO.get(c)).map(p => `<article class="destaque" data-cartao="${p.id}">
    <div class="destaque-foto" data-abrir="${p.id}">${fotoHtml(p, 400, true)}</div>
    <div class="destaque-info"><h3><button type="button" data-abrir="${p.id}">${esc(p.nome)}</button></h3><p>${precoHtml(p)}</p></div>
    <div class="destaque-acao" data-acao="${p.id}">${acaoHtml(p)}</div></article>`).join('');

  const ajustarNome = () => MD.ajustarLogo($('nomeLoja'), window.innerWidth >= 720 ? 21 : 18);
  montarCategorias(); montarKits(); desenhar();
  ajustarNome(); atualizarBarra();
  let nCol = colunas();
  window.addEventListener('resize', () => { ajustarNome(); if (colunas() !== nCol) { nCol = colunas(); if (estado.ordem === 'padrao' && !estado.texto) desenhar(); } });
  window.addEventListener('load', ajustarNome);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarNome);
})();
