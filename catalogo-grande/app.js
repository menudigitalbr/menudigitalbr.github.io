(function () {
  'use strict';

  const DB = window.CATALOGO_GRANDE;
  const PAGE_SIZE = 24;
  const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  const BY_CODE = new Map();
  const BY_ID = new Map();
  DB.products.forEach(p => {
    BY_CODE.set(p.codigo, p);
    BY_ID.set(p.id, p);
  });

  // Normalização tolerante (remove acentos, hífens e pontuação p/ busca rápida)
  function norm(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }
  function normCompact(str) {
    return norm(str).replace(/\s+/g, '');
  }
  function fmtBRL(n) {
    return BRL.format(Number(n) || 0);
  }
  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Personalização segura via ?loja=nome-da-loja (máx 40 chars, apenas textContent)
  function resolveStoreName() {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = (params.get('loja') || '').trim();
      if (!raw) return DB.storeDefault;
      const cleaned = raw
        .replace(/[-_]+/g, ' ')
        .replace(/[^\p{L}\p{N}\s.&]/gu, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 40);
      if (!cleaned) return DB.storeDefault;
      // Capitaliza apenas se veio todo minúsculo (ex.: slug)
      if (cleaned === cleaned.toLowerCase()) {
        return cleaned.replace(/\b\p{L}/gu, c => c.toUpperCase());
      }
      return cleaned;
    } catch (_) {
      return DB.storeDefault;
    }
  }

  const STORE_NAME = resolveStoreName();

  // Pré-indexa termos de busca
  const SEARCH_INDEX = new Map();
  DB.products.forEach(p => {
    const raw = [p.codigo, 'cod ' + p.codigo, p.ean, p.nome, p.marca, p.categoriaNome, p.subcategoria, p.unidade, p.tags].join(' ');
    SEARCH_INDEX.set(p.id, { flat: norm(raw), compact: normCompact(raw) });
  });

  // Estado da aplicação
  const state = {
    query: '',
    quick: 'tudo', // tudo | promo | vendidos
    cat: 'all',
    sub: '',
    brand: '',
    sort: 'relevancia',
    view: 'grid', // grid | list
    limit: PAGE_SIZE,
    cart: loadCart(), // { [cartKey]: { id, varId, varLabel, qty, unitPrice } }
    couponApplied: null,
    boletoDays: null,
    modalProdId: null,
    modalVarId: null,
    modalQty: 1,
    bulkParsed: []
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(DB.storageKey);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return {};
      const safe = {};
      Object.entries(parsed).forEach(([k, v]) => {
        if (v && BY_ID.has(v.id) && Number(v.qty) > 0) {
          const p = BY_ID.get(v.id);
          const opt = v.varId && p.opcoes ? p.opcoes.find(o => o.id === v.varId) : null;
          safe[k] = {
            id: p.id,
            varId: opt ? opt.id : null,
            varLabel: opt ? opt.label : '',
            qty: Math.max(1, Math.min(999, Math.floor(Number(v.qty)))),
            unitPrice: opt ? opt.price : p.preco
          };
        }
      });
      return safe;
    } catch (_) {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(DB.storageKey, JSON.stringify(state.cart));
    } catch (_) {}
  }

  function cartKey(id, varId) {
    return varId ? id + '__' + varId : id;
  }

  function getProdQtyInCart(prodId) {
    let total = 0;
    Object.values(state.cart).forEach(it => {
      if (it.id === prodId) total += it.qty;
    });
    return total;
  }

  function getCartTotals() {
    let count = 0;
    let subtotal = 0;
    Object.values(state.cart).forEach(it => {
      count += it.qty;
      subtotal += it.qty * it.unitPrice;
    });
    subtotal = Math.round(subtotal * 100) / 100;

    let discount = 0;
    if (state.couponApplied === DB.coupon.code && subtotal >= DB.coupon.min) {
      discount = Math.round(subtotal * (DB.coupon.pct / 100) * 100) / 100;
    }
    const netProducts = Math.max(0, Math.round((subtotal - discount) * 100) / 100);

    const deliveryTypeEl = document.querySelector('input[name="entregaTipo"]:checked');
    const isDelivery = deliveryTypeEl && deliveryTypeEl.value === 'entrega';
    const bairroIdx = Number($('bairroSelect')?.value || 0);
    const bairro = DB.bairros[bairroIdx] || DB.bairros[0];
    const freeShip = subtotal >= DB.freeShipMin;
    const shipFee = isDelivery ? (freeShip ? 0 : bairro.taxa) : 0;
    const grand = Math.round((netProducts + shipFee) * 100) / 100;

    return { count, subtotal, discount, netProducts, isDelivery, bairro, freeShip, shipFee, grand };
  }

  function $(id) {
    return document.getElementById(id);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }

  // fitLogo(): garante que o nome da loja NUNCA estoure no mobile (360px+)
  function fitLogo() {
    const brand = $('brandLink');
    const nameEl = $('storeName');
    const tagEl = $('storeTag');
    if (!brand || !nameEl) return;
    const maxW = Math.max(110, brand.clientWidth - 46);
    let size = window.innerWidth >= 640 ? 19 : 17;
    nameEl.style.fontSize = size + 'px';
    while (size > 11.5 && nameEl.scrollWidth > maxW) {
      size -= 0.5;
      nameEl.style.fontSize = size + 'px';
    }
    if (tagEl) {
      tagEl.style.maxWidth = maxW + 'px';
    }
  }

  // Próximos 5 dias úteis (pula sábado e domingo)
  function populateBusinessDays() {
    const sel = $('agendaDiaSelect');
    const days = [];
    const cur = new Date();
    cur.setHours(12, 0, 0, 0);
    while (days.length < 5) {
      cur.setDate(cur.getDate() + 1);
      const wd = cur.getDay();
      if (wd === 0 || wd === 6) continue;
      const label = cur.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
      const formatted = label.charAt(0).toUpperCase() + label.slice(1).replace('.', '');
      days.push(formatted + (days.length === 0 ? ' (Próx. dia útil)' : ''));
    }
    sel.innerHTML = days.map(d => `<option value="${escHtml(d)}">${escHtml(d)}</option>`).join('');
  }

  function buildWaLink(text) {
    return `https://wa.me/${DB.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  // Filtros e ordenação
  function getFilteredProducts(ignoreCat) {
    const qFlat = norm(state.query);
    const qComp = normCompact(state.query);
    const tokens = qFlat ? qFlat.split(' ') : [];

    const list = DB.products.filter(p => {
      if (state.quick === 'promo' && !p.promocao) return false;
      if (state.quick === 'vendidos' && !p.maisVendido) return false;
      if (!ignoreCat && state.cat !== 'all' && p.categoria !== state.cat) return false;
      if (!ignoreCat && state.sub && p.subcategoria !== state.sub) return false;
      if (state.brand && p.marca !== state.brand) return false;
      if (tokens.length) {
        const idx = SEARCH_INDEX.get(p.id);
        const matchesAll = tokens.every(t => idx.flat.includes(t) || idx.compact.includes(t));
        const matchesComp = qComp.length >= 3 && idx.compact.includes(qComp);
        if (!matchesAll && !matchesComp) return false;
      }
      return true;
    });

    if (state.sort === 'menor') {
      list.sort((a, b) => (a.estoque === 'consulta' ? 1e9 : a.preco) - (b.estoque === 'consulta' ? 1e9 : b.preco));
    } else if (state.sort === 'maior') {
      list.sort((a, b) => (b.estoque === 'consulta' ? -1 : b.preco) - (a.estoque === 'consulta' ? -1 : a.preco));
    } else if (state.sort === 'az') {
      list.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    } else {
      // Relevância: mais vendidos, promoções e disponíveis primeiro
      list.sort((a, b) => {
        const sa = (a.maisVendido ? 3 : 0) + (a.promocao ? 2 : 0) + (a.estoque === 'consulta' ? -2 : 0);
        const sb = (b.maisVendido ? 3 : 0) + (b.promocao ? 2 : 0) + (b.estoque === 'consulta' ? -2 : 0);
        return sb - sa || Number(a.codigo) - Number(b.codigo);
      });
    }
    return list;
  }

  // Render destaques horizontais
  function renderHighlights() {
    const rail = $('highlightsRail');
    const items = DB.highlightCodes.map(c => BY_CODE.get(c)).filter(Boolean);
    rail.innerHTML = items.map(p => {
      const qty = getProdQtyInCart(p.id);
      const actLabel = p.opcoes ? (qty ? `Opções (${qty})` : 'Opções') : (qty ? `${qty} no ped.` : '+ Pedir');
      const tag = p.promocao ? 'Promoção' : 'Mais vendido';
      return `
        <article class="hl-card" data-hl-open="${p.id}">
          <div class="hl-img"><img src="${p.img}" alt="${escHtml(p.nome)}" loading="eager" decoding="async"></div>
          <div class="hl-info">
            <span class="hl-tag">${tag}</span>
            <div class="hl-name">${escHtml(p.nome)}</div>
            <div class="hl-foot">
              <span class="hl-price">${fmtBRL(p.preco)}</span>
              <button type="button" class="hl-add" data-hl-add="${p.id}">${actLabel}</button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  // Render categorias com contadores dinâmicos
  function renderCategories() {
    const strip = $('catStrip');
    const base = getFilteredProducts(true);
    const counts = { all: base.length };
    DB.categories.forEach(c => { counts[c.id] = 0; });
    base.forEach(p => { counts[p.categoria] = (counts[p.categoria] || 0) + 1; });

    const pills = [{ id: 'all', label: 'Todas', count: counts.all }].concat(
      DB.categories.map(c => ({ id: c.id, label: c.curto, count: counts[c.id] }))
    );

    strip.innerHTML = pills.map(it => `
      <button type="button" class="cat-pill ${state.cat === it.id ? 'active' : ''}" data-cat="${it.id}" role="tab" aria-selected="${state.cat === it.id}">
        <span>${escHtml(it.label)}</span>
        <span class="cnt">${it.count}</span>
      </button>`).join('');

    const subStrip = $('subcatStrip');
    if (state.cat === 'all') {
      subStrip.hidden = true;
      subStrip.innerHTML = '';
    } else {
      const catObj = DB.categories.find(c => c.id === state.cat);
      if (!catObj) { subStrip.hidden = true; return; }
      subStrip.hidden = false;
      subStrip.innerHTML = `
        <button type="button" class="subcat-pill ${!state.sub ? 'active' : ''}" data-sub="">Tudo em ${escHtml(catObj.curto)}</button>
        ${catObj.subs.map(s => `
          <button type="button" class="subcat-pill ${state.sub === s ? 'active' : ''}" data-sub="${escHtml(s)}">${escHtml(s)}</button>
        `).join('')}`;
    }
  }

  function renderActiveChips() {
    const box = $('activeChips');
    const chips = [];
    if (state.query) chips.push({ key: 'query', label: `Busca: "${state.query}"` });
    if (state.quick !== 'tudo') chips.push({ key: 'quick', label: state.quick === 'promo' ? 'Promoções' : 'Mais vendidos' });
    if (state.cat !== 'all') {
      const c = DB.categories.find(x => x.id === state.cat);
      if (c) chips.push({ key: 'cat', label: c.nome });
    }
    if (state.sub) chips.push({ key: 'sub', label: state.sub });
    if (state.brand) chips.push({ key: 'brand', label: `Marca: ${state.brand}` });

    if (!chips.length) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    box.hidden = false;
    box.innerHTML = chips.map(ch => `
      <span class="a-chip">${escHtml(ch.label)} <button type="button" data-clear-chip="${ch.key}" aria-label="Remover filtro">×</button></span>
    `).join('') + `<button type="button" class="a-chip clear-all" data-clear-chip="all">Limpar filtros</button>`;
  }

  function cardBadgesHtml(p) {
    const b = [];
    if (p.promocao && p.precoDe) {
      const pct = Math.round((1 - p.preco / p.precoDe) * 100);
      b.push(`<span class="badge badge-promo">-${pct}%</span>`);
    }
    if (p.maisVendido) b.push('<span class="badge badge-best">Top</span>');
    if (p.estoque === 'ultimas') b.push('<span class="badge badge-low">Últimas un.</span>');
    if (p.estoque === 'consulta') b.push('<span class="badge badge-consult">Sob consulta</span>');
    return b.join('');
  }

  function cardActionHtml(p) {
    if (p.estoque === 'consulta') {
      const url = buildWaLink(`Olá, ${STORE_NAME}! Gostaria de consultar disponibilidade e valor para: Cód. ${p.codigo} - ${p.nome} (${p.unidade}).`);
      return `<a class="btn-add btn-consult" href="${url}" target="_blank" rel="noopener">Consultar</a>`;
    }
    if (p.opcoes) {
      const qty = getProdQtyInCart(p.id);
      return `<button type="button" class="btn-add btn-var" data-open-var="${p.id}">${qty ? `Opções (${qty} no ped.)` : 'Escolher opção'}</button>`;
    }
    const key = cartKey(p.id, null);
    const qty = state.cart[key]?.qty || 0;
    if (qty > 0) {
      return `
        <div class="qty-inline" aria-label="Quantidade de ${escHtml(p.nome)}">
          <button type="button" data-dec="${key}" aria-label="Diminuir quantidade">−</button>
          <span>${qty}</span>
          <button type="button" data-inc="${key}" aria-label="Aumentar quantidade">+</button>
        </div>`;
    }
    return `<button type="button" class="btn-add" data-add="${p.id}">+ Adicionar</button>`;
  }

  function renderProducts() {
    const all = getFilteredProducts(false);
    const shown = all.slice(0, state.limit);
    const wrap = $('productsWrap');
    const empty = $('emptyState');
    const loadWrap = $('loadMoreWrap');

    wrap.className = 'products-wrap ' + (state.view === 'list' ? 'view-list' : 'view-grid');
    $('resultMeta').textContent = `${all.length} ${all.length === 1 ? 'item' : 'itens'}`;

    if (!all.length) {
      wrap.innerHTML = '';
      empty.hidden = false;
      loadWrap.hidden = true;
      $('emptyWaBtn').href = buildWaLink(`Olá, ${STORE_NAME}! Procurei "${state.query}" no catálogo e não encontrei. Pode cotar para mim?`);
      return;
    }

    empty.hidden = true;
    wrap.innerHTML = shown.map(p => {
      const inCart = getProdQtyInCart(p.id) > 0;
      const badges = cardBadgesHtml(p);
      return `
        <article class="p-card ${inCart ? 'in-cart' : ''}" data-card="${p.id}">
          <div class="p-media">
            <div class="p-badges">${badges}</div>
            <img src="${p.img}" alt="${escHtml(p.nome)}" loading="lazy" decoding="async">
            <span class="badge-pack">${escHtml(p.unidade)}</span>
          </div>
          <div class="p-body">
            <div class="p-meta-line">
              <span class="p-code">Cód. ${p.codigo}</span>
              <span class="p-brand">${escHtml(p.marca)}</span>
            </div>
            <h3 class="p-name">${escHtml(p.nome)}</h3>
            <div class="p-sub">${escHtml(p.subcategoria)} · EAN ${p.ean.slice(-6)}</div>
            <div class="list-tags-inline">${badges}</div>
            <div class="p-price-row">
              ${p.precoDe ? `<span class="p-price-old">${fmtBRL(p.precoDe)}</span>` : ''}
              ${p.estoque === 'consulta'
                ? '<span class="p-price consult">Sob consulta</span>'
                : `<span class="p-price">${fmtBRL(p.preco)}</span><span class="p-unit">/ ${escHtml(p.unidade)}</span>`}
            </div>
            <div class="p-actions" data-action-slot="${p.id}">${cardActionHtml(p)}</div>
          </div>
        </article>`;
    }).join('');

    if (all.length > shown.length) {
      const rem = all.length - shown.length;
      const nextStep = Math.min(PAGE_SIZE, rem);
      loadWrap.hidden = false;
      $('loadMoreInfo').textContent = `Mostrando ${shown.length} de ${all.length} itens`;
      $('loadMoreBtn').textContent = `Carregar mais ${nextStep} ${nextStep === 1 ? 'item' : 'itens'}`;
    } else {
      loadWrap.hidden = true;
    }
  }

  function refreshAll() {
    renderHighlights();
    renderCategories();
    renderActiveChips();
    renderProducts();
    updateCartIndicators();
  }

  function updateCardActionInPlace(prodId) {
    const p = BY_ID.get(prodId);
    if (!p) return;
    document.querySelectorAll(`[data-action-slot="${prodId}"]`).forEach(slot => {
      slot.innerHTML = cardActionHtml(p);
    });
    document.querySelectorAll(`[data-card="${prodId}"]`).forEach(card => {
      card.classList.toggle('in-cart', getProdQtyInCart(prodId) > 0);
    });
    renderHighlights();
    updateCartIndicators();
  }

  function updateCartIndicators() {
    const t = getCartTotals();
    $('headerCartCount').textContent = String(t.count);

    const bar = $('floatingCart');
    if (t.count > 0) {
      bar.hidden = false;
      $('fcSummary').textContent = `${t.count} ${t.count === 1 ? 'item' : 'itens'} · ${fmtBRL(t.netProducts)}`;
      const rem = Math.max(0, DB.freeShipMin - t.subtotal);
      $('fcShipHint').textContent = rem === 0
        ? 'Frete grátis liberado na entrega!'
        : `Faltam ${fmtBRL(rem)} p/ frete grátis`;
    } else {
      bar.hidden = true;
    }
  }

  // Manipulação do carrinho
  function addToCart(prodId, varId, qtyToAdd) {
    const p = BY_ID.get(prodId);
    if (!p || p.estoque === 'consulta') return;
    const opt = varId && p.opcoes ? p.opcoes.find(o => o.id === varId) : null;
    const key = cartKey(p.id, opt ? opt.id : null);
    const addQty = Math.max(1, Math.floor(Number(qtyToAdd) || 1));

    if (state.cart[key]) {
      state.cart[key].qty = Math.min(999, state.cart[key].qty + addQty);
    } else {
      state.cart[key] = {
        id: p.id,
        varId: opt ? opt.id : null,
        varLabel: opt ? opt.label : '',
        qty: addQty,
        unitPrice: opt ? opt.price : p.preco
      };
    }
    saveCart();
    updateCardActionInPlace(prodId);
    if (!$('cartDrawer').hidden) renderDrawer();
  }

  function changeCartQty(key, delta) {
    const it = state.cart[key];
    if (!it) return;
    const prodId = it.id;
    it.qty += delta;
    if (it.qty <= 0) {
      delete state.cart[key];
    }
    saveCart();
    updateCardActionInPlace(prodId);
    if (!$('cartDrawer').hidden) renderDrawer();
  }

  function removeCartItem(key) {
    const it = state.cart[key];
    if (!it) return;
    const prodId = it.id;
    delete state.cart[key];
    saveCart();
    updateCardActionInPlace(prodId);
    if (!$('cartDrawer').hidden) renderDrawer();
  }

  // Controle de modais e drawer
  function openOverlay(id) {
    ['varModal', 'listModal', 'cartDrawer'].forEach(other => {
      if (other !== id) $(other).hidden = true;
    });
    $('backdrop').hidden = false;
    $(id).hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeOverlays() {
    $('varModal').hidden = true;
    $('listModal').hidden = true;
    $('cartDrawer').hidden = true;
    $('backdrop').hidden = true;
    document.body.style.overflow = '';
  }

  // Modal de variações
  function openVarModal(prodId) {
    const p = BY_ID.get(prodId);
    if (!p || !p.opcoes) return;
    state.modalProdId = p.id;
    state.modalVarId = p.opcoes[0].id;
    state.modalQty = 1;
    renderVarModalBody();
    openOverlay('varModal');
  }

  function renderVarModalBody() {
    const p = BY_ID.get(state.modalProdId);
    if (!p) return;
    const selOpt = p.opcoes.find(o => o.id === state.modalVarId) || p.opcoes[0];
    $('varModalKicker').textContent = `${p.categoriaNome} · Cód. ${p.codigo}`;
    $('varModalBody').innerHTML = `
      <div class="vm-top">
        <div class="vm-img"><img src="${p.img}" alt="${escHtml(p.nome)}"></div>
        <div class="vm-info">
          <h3 id="varModalTitle">${escHtml(p.nome)}</h3>
          <div class="vm-meta">Marca: <b>${escHtml(p.marca)}</b> · EAN ${p.ean}</div>
          <p class="vm-desc">${escHtml(p.descricao)}</p>
        </div>
      </div>
      <span class="vm-label">Selecione a opção desejada:</span>
      <div class="vm-opts">
        ${p.opcoes.map(o => `
          <button type="button" class="vm-opt ${o.id === selOpt.id ? 'active' : ''}" data-pick-var="${o.id}">
            <strong>${escHtml(o.label)}</strong>
            <span>${fmtBRL(o.price)}</span>
          </button>
        `).join('')}
      </div>
      <div class="vm-foot">
        <div class="qty-inline vm-qty">
          <button type="button" id="vmDec" aria-label="Diminuir">−</button>
          <span id="vmQtyVal">${state.modalQty}</span>
          <button type="button" id="vmInc" aria-label="Aumentar">+</button>
        </div>
        <button type="button" class="btn-primary vm-add" id="vmAddBtn">Adicionar · ${fmtBRL(selOpt.price * state.modalQty)}</button>
      </div>`;
  }

  // Modal Lista Pronta (Kits + Pedido por Código)
  function renderKitsTab() {
    const el = $('ltabKits');
    el.innerHTML = DB.kits.map(k => {
      const resolved = k.items.map(it => {
        const p = BY_CODE.get(it.codigo);
        return p ? { p, qty: it.qty } : null;
      }).filter(Boolean);
      const total = resolved.reduce((acc, r) => acc + r.p.preco * r.qty, 0);
      return `
        <article class="kit-card">
          <h3>${escHtml(k.nome)}</h3>
          <p>${escHtml(k.desc)}</p>
          <ul class="kit-items">
            ${resolved.map(r => `<li><b>${r.qty}x</b> Cód. ${r.p.codigo} — ${escHtml(r.p.nome)} (${fmtBRL(r.p.preco)})</li>`).join('')}
          </ul>
          <div class="kit-foot">
            <span class="kit-total">${fmtBRL(total)}</span>
            <button type="button" class="btn-primary btn-sm" data-add-kit="${k.id}">Adicionar kit ao pedido</button>
          </div>
        </article>`;
    }).join('');
  }

  function parseBulkCodes() {
    const raw = $('bulkCodeInput').value || '';
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const matched = [];
    const errors = [];

    lines.forEach(line => {
      const m = line.match(/^(?:cod\.?\s*)?(\d{4})(?:[\s,;xX*]+(\d{1,3}))?$/i);
      if (!m) {
        errors.push(`"${line}" (use código de 4 dígitos + quantidade)`);
        return;
      }
      const code = m[1];
      const qty = Math.max(1, Math.min(999, Number(m[2] || 1)));
      const p = BY_CODE.get(code);
      if (!p) {
        errors.push(`Cód. ${code} não encontrado no catálogo`);
      } else if (p.estoque === 'consulta') {
        errors.push(`Cód. ${code} (${p.nome}) está sob consulta`);
      } else {
        matched.push({ p, qty });
      }
    });

    state.bulkParsed = matched;
    const prev = $('bulkPreview');
    let html = '';
    if (matched.length) {
      const tot = matched.reduce((a, r) => a + r.p.preco * r.qty, 0);
      html += `<div class="bulk-ok-list"><b>${matched.length} ${matched.length === 1 ? 'item encontrado' : 'itens encontrados'} (${fmtBRL(tot)}):</b><br>` +
        matched.map(r => `${r.qty}x Cód. ${r.p.codigo} — ${escHtml(r.p.nome)}`).join('<br>') +
        '</div>';
    }
    if (errors.length) {
      html += `<div class="bulk-err-list"><b>Atenção:</b><br>${errors.map(escHtml).join('<br>')}</div>`;
    }
    prev.innerHTML = html;
    $('addBulkBtn').disabled = matched.length === 0;

    const waLines = matched.length
      ? matched.map(r => `• ${r.qty}x Cód. ${r.p.codigo} - ${r.p.nome} (${fmtBRL(r.p.preco)} un.)`)
      : [raw || 'Preciso de ajuda para montar minha lista de compras.'];
    $('bulkWaBtn').href = buildWaLink(`Olá, ${STORE_NAME}! Segue minha lista rápida para cotação:\n\n${waLines.join('\n')}`);
  }

  function openListModal(tab) {
    renderKitsTab();
    switchListTab(tab || 'kits');
    openOverlay('listModal');
  }
  function switchListTab(tab) {
    document.querySelectorAll('.mtab').forEach(b => {
      const active = b.dataset.ltab === tab;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    $('ltabKits').hidden = tab !== 'kits';
    $('ltabCodigos').hidden = tab !== 'codigos';
    if (tab === 'codigos') parseBulkCodes();
  }

  // Pix ilustrativo copia-e-cola
  function buildMockPix(value) {
    const valStr = Number(value || 0).toFixed(2);
    return `00020126360014br.gov.bcb.pix0114+5562994024674520400005303986540${valStr.length}${valStr}5802BR5911LOJAGRANDE6007GOIANIA62070503PRE6304MOCK`;
  }

  // Render Drawer do Pedido / Checkout
  function openCartDrawer() {
    $('orderSentBox').hidden = true;
    renderDrawer();
    openOverlay('cartDrawer');
  }

  function renderDrawer() {
    const t = getCartTotals();
    const entries = Object.entries(state.cart);
    $('drawerSub').textContent = `${t.count} ${t.count === 1 ? 'item selecionado' : 'itens selecionados'}`;

    if (!entries.length) {
      $('drawerEmpty').hidden = false;
      $('drawerContent').hidden = true;
      $('drawerFoot').hidden = true;
      return;
    }

    $('drawerEmpty').hidden = true;
    $('drawerContent').hidden = false;
    $('drawerFoot').hidden = false;

    // Medidor de frete grátis
    const pct = Math.min(100, Math.round((t.subtotal / DB.freeShipMin) * 100));
    const rem = Math.max(0, DB.freeShipMin - t.subtotal);
    const meter = $('shipMeter');
    meter.classList.toggle('free', t.freeShip);
    $('shipMeterTxt').innerHTML = t.freeShip
      ? '<b>Frete grátis liberado</b> para entrega!'
      : `Adicione <b>${fmtBRL(rem)}</b> para ganhar <b>frete grátis</b> na entrega.`;
    $('shipMeterFill').style.width = pct + '%';

    // Lista de itens
    $('cartList').innerHTML = entries.map(([key, it]) => {
      const p = BY_ID.get(it.id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <div class="ci-img"><img src="${p.img}" alt="${escHtml(p.nome)}"></div>
          <div class="ci-main">
            <div class="ci-code">Cód. ${p.codigo} · ${escHtml(p.marca)}</div>
            <div class="ci-name">${escHtml(p.nome)}</div>
            ${it.varLabel ? `<div class="ci-var">${escHtml(it.varLabel)}</div>` : ''}
            <div class="ci-row">
              <span class="ci-price">${fmtBRL(it.unitPrice * it.qty)}</span>
              <div class="ci-controls">
                <div class="ci-stepper">
                  <button type="button" data-ci-dec="${key}" aria-label="Diminuir">−</button>
                  <span>${it.qty}</span>
                  <button type="button" data-ci-inc="${key}" aria-label="Aumentar">+</button>
                </div>
                <button type="button" class="ci-rm" data-ci-rm="${key}">Remover</button>
              </div>
            </div>
          </div>
        </div>`;
    }).join('');

    // Revalida cupom se o subtotal caiu
    if (state.couponApplied === DB.coupon.code && t.subtotal < DB.coupon.min) {
      $('couponFeedback').className = 'field-hint err';
      $('couponFeedback').textContent = `Cupom ${DB.coupon.code} exige mínimo de ${fmtBRL(DB.coupon.min)} em produtos.`;
    } else if (state.couponApplied === DB.coupon.code) {
      $('couponFeedback').className = 'field-hint ok';
      $('couponFeedback').textContent = `Cupom ${DB.coupon.code} aplicado: -${DB.coupon.pct}% (${fmtBRL(t.discount)}).`;
    } else {
      $('couponFeedback').className = 'field-hint';
      $('couponFeedback').innerHTML = `Dica da prévia: use <b>${DB.coupon.code}</b> (${DB.coupon.pct}% acima de ${fmtBRL(DB.coupon.min)}).`;
    }

    // Entrega
    $('deliveryFields').hidden = !t.isDelivery;
    const minWarn = $('deliveryMinWarn');
    if (t.isDelivery && t.subtotal < DB.deliveryMin) {
      minWarn.hidden = false;
      minWarn.textContent = `Pedido mínimo para entrega: ${fmtBRL(DB.deliveryMin)}. Para valores menores, escolha Retirada no balcão.`;
    } else {
      minWarn.hidden = true;
    }

    // Pagamento
    const payVal = document.querySelector('input[name="pagamento"]:checked')?.value || 'pix';
    $('payPixBox').hidden = payVal !== 'pix';
    $('payBoletoBox').hidden = payVal !== 'boleto';
    $('payCartaoBox').hidden = payVal !== 'cartao';
    $('payDinheiroBox').hidden = payVal !== 'dinheiro';

    $('pixCodeInput').value = buildMockPix(t.grand);

    // Termos de boleto conforme mínimos
    const eligible = DB.boletoTerms.filter(b => t.netProducts >= b.min);
    if (state.boletoDays && !eligible.some(b => b.days === state.boletoDays)) {
      state.boletoDays = eligible.length ? eligible[eligible.length - 1].days : null;
    } else if (!state.boletoDays && eligible.length) {
      state.boletoDays = eligible[0].days;
    }
    $('boletoTerms').innerHTML = DB.boletoTerms.map(b => {
      const ok = t.netProducts >= b.min;
      const active = ok && state.boletoDays === b.days;
      return `<button type="button" class="bterm ${active ? 'active' : ''}" data-bterm="${b.days}" ${ok ? '' : 'disabled'}>
        <strong>${b.label}</strong>
        <small>Mín. ${fmtBRL(b.min)}</small>
      </button>`;
    }).join('');

    // Totais
    $('totalsBox').innerHTML = `
      <div class="t-row"><span>Subtotal (${t.count} ${t.count === 1 ? 'item' : 'itens'})</span><span>${fmtBRL(t.subtotal)}</span></div>
      ${t.discount > 0 ? `<div class="t-row disc"><span>Desconto (${DB.coupon.code})</span><span>− ${fmtBRL(t.discount)}</span></div>` : ''}
      <div class="t-row"><span>${t.isDelivery ? `Entrega (${escHtml(t.bairro.nome)})` : 'Retirada no balcão'}</span><span>${t.shipFee === 0 ? 'GRÁTIS' : fmtBRL(t.shipFee)}</span></div>
      <div class="t-row grand"><span>Total estimado</span><span>${fmtBRL(t.grand)}</span></div>`;

    $('submitTotalBtn').textContent = fmtBRL(t.grand);
    $('checkoutError').hidden = true;
  }

  function submitOrder() {
    const t = getCartTotals();
    const errEl = $('checkoutError');
    const showErr = msg => {
      errEl.textContent = msg;
      errEl.hidden = false;
    };

    if (!t.count) return;
    if (t.isDelivery && t.subtotal < DB.deliveryMin) {
      return showErr(`Pedido mínimo para entrega é ${fmtBRL(DB.deliveryMin)}. Escolha Retirada ou adicione mais itens.`);
    }
    if (t.isDelivery && !$('enderecoInput').value.trim()) {
      $('enderecoInput').focus();
      return showErr('Informe o endereço completo para entrega.');
    }

    const payVal = document.querySelector('input[name="pagamento"]:checked')?.value || 'pix';
    if (payVal === 'boleto') {
      if (!state.boletoDays) {
        return showErr(`Boleto a prazo exige pedido líquido a partir de ${fmtBRL(DB.boletoTerms[0].min)}.`);
      }
      const doc = $('boletoDocInput').value.replace(/\D/g, '');
      if (doc.length < 11) {
        $('boletoDocInput').focus();
        return showErr('Informe um CPF (11 dígitos) ou CNPJ (14 dígitos) válido para o boleto.');
      }
      if (!$('boletoAuthCheck').checked) {
        return showErr('Marque a autorização para análise cadastral do boleto.');
      }
    }

    const nome = $('clienteNome').value.trim();
    if (!nome) {
      $('clienteNome').focus();
      return showErr('Informe seu nome para finalizar o pedido.');
    }

    const orderNum = String(Math.floor(1000 + Math.random() * 9000));
    const lines = [
      `Olá, ${STORE_NAME}!`,
      `*PEDIDO #${orderNum}* (Catálogo Grande)`,
      '',
      '*Itens:*'
    ];
    Object.values(state.cart).forEach(it => {
      const p = BY_ID.get(it.id);
      if (!p) return;
      const optTxt = it.varLabel ? ` [${it.varLabel}]` : '';
      lines.push(`• Cód. ${p.codigo} | ${it.qty}x ${p.nome}${optTxt} | ${fmtBRL(it.unitPrice)} un. = ${fmtBRL(it.unitPrice * it.qty)}`);
    });
    lines.push('');
    lines.push(`Subtotal: ${fmtBRL(t.subtotal)}`);
    if (t.discount > 0) lines.push(`Cupom ${DB.coupon.code}: -${fmtBRL(t.discount)}`);
    lines.push(t.isDelivery
      ? `Entrega (${t.bairro.nome}): ${t.shipFee === 0 ? 'GRÁTIS' : fmtBRL(t.shipFee)}\nEndereço: ${$('enderecoInput').value.trim()}`
      : 'Recebimento: Retirada no balcão (Grátis)');
    lines.push(`Agendamento: ${$('agendaDiaSelect').value} · ${$('agendaPeriodoSelect').value}`);

    if (payVal === 'pix') lines.push('Pagamento: Pix (copia e cola ilustrativo)');
    if (payVal === 'boleto') lines.push(`Pagamento: Boleto a prazo (${state.boletoDays} dias) · Doc: ${$('boletoDocInput').value.trim()}`);
    if (payVal === 'cartao') lines.push('Pagamento: Cartão na entrega/retirada');
    if (payVal === 'dinheiro') {
      const troco = $('trocoInput').value.trim();
      lines.push('Pagamento: Dinheiro' + (troco ? ` (troco p/ ${troco})` : ''));
    }

    lines.push(`*TOTAL: ${fmtBRL(t.grand)}*`);
    lines.push('');
    lines.push(`Cliente: ${nome}`);
    const tel = $('clienteTel').value.trim();
    const emp = $('clienteEmpresa').value.trim();
    const obs = $('clienteObs').value.trim();
    if (tel) lines.push(`Telefone: ${tel}`);
    if (emp) lines.push(`Empresa: ${emp}`);
    if (obs) lines.push(`Obs.: ${obs}`);

    const summary = lines.join('\n');
    const waUrl = buildWaLink(summary);

    $('drawerContent').hidden = true;
    $('drawerFoot').hidden = true;
    $('orderSentBox').hidden = false;
    $('sentOrderCode').textContent = `Pedido #${orderNum}`;
    $('sentSummaryText').value = summary;
    $('reopenWaBtn').href = waUrl;
    $('drawerBody').scrollTop = 0;

    window.open(waUrl, '_blank', 'noopener');
  }

  // Inicialização
  function init() {
    // Aplica nome personalizado (sanitizado via textContent)
    document.title = `${STORE_NAME} · Catálogo B2B e Varejo (240 itens)`;
    $('storeName').textContent = STORE_NAME;
    $('footerStoreName').textContent = STORE_NAME;
    $('shortcutWaLink').href = buildWaLink(`Olá, ${STORE_NAME}! Quero solicitar uma cotação rápida.`);

    // Popula marcas e bairros
    $('brandSelect').innerHTML = '<option value="">Todas as marcas</option>' +
      DB.brands.map(b => `<option value="${escHtml(b)}">${escHtml(b)}</option>`).join('');
    $('bairroSelect').innerHTML = DB.bairros.map((b, i) =>
      `<option value="${i}">${escHtml(b.nome)} (${fmtBRL(b.taxa)})</option>`
    ).join('');

    populateBusinessDays();
    refreshAll();
    fitLogo();

    window.addEventListener('resize', fitLogo);
    if (window.ResizeObserver) {
      new ResizeObserver(fitLogo).observe($('siteHeader'));
    }

    // Busca com debounce suave
    let searchTimer = null;
    $('searchForm').addEventListener('submit', e => {
      e.preventDefault();
      state.query = $('searchInput').value.trim();
      state.limit = PAGE_SIZE;
      $('searchClear').hidden = !state.query;
      refreshAll();
      $('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('searchInput').addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = $('searchInput').value.trim();
        state.limit = PAGE_SIZE;
        $('searchClear').hidden = !state.query;
        refreshAll();
      }, 120);
    });
    $('searchClear').addEventListener('click', () => {
      $('searchInput').value = '';
      state.query = '';
      state.limit = PAGE_SIZE;
      $('searchClear').hidden = true;
      refreshAll();
      $('searchInput').focus();
    });

    // Atalhos rápidos
    document.querySelectorAll('.pill-shortcut[data-quick]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.pill-shortcut[data-quick]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.quick = btn.dataset.quick;
        state.limit = PAGE_SIZE;
        refreshAll();
      });
    });

    $('shortcutListBtn').addEventListener('click', () => openListModal('kits'));
    $('openListBtnHdr').addEventListener('click', () => openListModal('codigos'));
    $('openListFromCartBtn').addEventListener('click', () => openListModal('codigos'));

    // Categorias e subcategorias
    $('catStrip').addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.cat = btn.dataset.cat;
      state.sub = '';
      state.limit = PAGE_SIZE;
      refreshAll();
    });
    $('subcatStrip').addEventListener('click', e => {
      const btn = e.target.closest('[data-sub]');
      if (!btn) return;
      state.sub = btn.dataset.sub;
      state.limit = PAGE_SIZE;
      refreshAll();
    });

    // Ordenação, marca e visualização
    $('sortSelect').addEventListener('change', e => {
      state.sort = e.target.value;
      renderProducts();
    });
    $('brandSelect').addEventListener('change', e => {
      state.brand = e.target.value;
      state.limit = PAGE_SIZE;
      refreshAll();
    });
    document.querySelectorAll('.vt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.view;
        document.querySelectorAll('.vt-btn').forEach(b => {
          const on = b.dataset.view === state.view;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        renderProducts();
      });
    });

    // Chips ativos
    $('activeChips').addEventListener('click', e => {
      const btn = e.target.closest('[data-clear-chip]');
      if (!btn) return;
      const k = btn.dataset.clearChip;
      if (k === 'all' || k === 'query') { state.query = ''; $('searchInput').value = ''; $('searchClear').hidden = true; }
      if (k === 'all' || k === 'quick') {
        state.quick = 'tudo';
        document.querySelectorAll('.pill-shortcut[data-quick]').forEach(b => b.classList.toggle('active', b.dataset.quick === 'tudo'));
      }
      if (k === 'all' || k === 'cat') { state.cat = 'all'; state.sub = ''; }
      if (k === 'sub') state.sub = '';
      if (k === 'all' || k === 'brand') { state.brand = ''; $('brandSelect').value = ''; }
      state.limit = PAGE_SIZE;
      refreshAll();
    });

    $('resetFiltersBtn').addEventListener('click', () => {
      state.query = '';
      state.quick = 'tudo';
      state.cat = 'all';
      state.sub = '';
      state.brand = '';
      state.limit = PAGE_SIZE;
      $('searchInput').value = '';
      $('searchClear').hidden = true;
      $('brandSelect').value = '';
      document.querySelectorAll('.pill-shortcut[data-quick]').forEach(b => b.classList.toggle('active', b.dataset.quick === 'tudo'));
      refreshAll();
    });

    // Paginação
    $('loadMoreBtn').addEventListener('click', () => {
      state.limit += PAGE_SIZE;
      renderProducts();
    });

    // Ações nos destaques
    $('highlightsRail').addEventListener('click', e => {
      const addBtn = e.target.closest('[data-hl-add]');
      const card = e.target.closest('[data-hl-open]');
      const id = addBtn?.dataset.hlAdd || card?.dataset.hlOpen;
      if (!id) return;
      const p = BY_ID.get(id);
      if (!p) return;
      if (p.opcoes) {
        openVarModal(id);
      } else {
        addToCart(id, null, 1);
        showToast(`${p.nome} adicionado!`);
      }
    });

    // Ações nos cards de produto
    $('productsWrap').addEventListener('click', e => {
      const add = e.target.closest('[data-add]');
      if (add) {
        addToCart(add.dataset.add, null, 1);
        const p = BY_ID.get(add.dataset.add);
        if (p) showToast(`Cód. ${p.codigo} adicionado ao pedido`);
        return;
      }
      const inc = e.target.closest('[data-inc]');
      if (inc) { changeCartQty(inc.dataset.inc, 1); return; }
      const dec = e.target.closest('[data-dec]');
      if (dec) { changeCartQty(dec.dataset.dec, -1); return; }
      const openVar = e.target.closest('[data-open-var]');
      if (openVar) { openVarModal(openVar.dataset.openVar); return; }
    });

    // Modal variação eventos
    $('varModalBody').addEventListener('click', e => {
      const pick = e.target.closest('[data-pick-var]');
      if (pick) {
        state.modalVarId = pick.dataset.pickVar;
        renderVarModalBody();
        return;
      }
      if (e.target.closest('#vmDec')) {
        state.modalQty = Math.max(1, state.modalQty - 1);
        renderVarModalBody();
        return;
      }
      if (e.target.closest('#vmInc')) {
        state.modalQty = Math.min(999, state.modalQty + 1);
        renderVarModalBody();
        return;
      }
      if (e.target.closest('#vmAddBtn')) {
        addToCart(state.modalProdId, state.modalVarId, state.modalQty);
        const p = BY_ID.get(state.modalProdId);
        closeOverlays();
        showToast(`${state.modalQty}x ${p ? p.nome : 'Item'} adicionado!`);
      }
    });

    // Modal Lista Pronta eventos
    document.querySelectorAll('.mtab').forEach(btn => {
      btn.addEventListener('click', () => switchListTab(btn.dataset.ltab));
    });
    $('ltabKits').addEventListener('click', e => {
      const btn = e.target.closest('[data-add-kit]');
      if (!btn) return;
      const kit = DB.kits.find(k => k.id === btn.dataset.addKit);
      if (!kit) return;
      kit.items.forEach(it => {
        const p = BY_CODE.get(it.codigo);
        if (p) addToCart(p.id, p.opcoes ? p.opcoes[0].id : null, it.qty);
      });
      closeOverlays();
      showToast(`${kit.nome} adicionado ao pedido!`);
      openCartDrawer();
    });
    $('fillSampleCodesBtn').addEventListener('click', () => {
      $('bulkCodeInput').value = '1001 2\n1031 3\n1151 1\n1181 2\n1211 1';
      parseBulkCodes();
    });
    $('parseCodesBtn').addEventListener('click', parseBulkCodes);
    $('bulkCodeInput').addEventListener('input', parseBulkCodes);
    $('addBulkBtn').addEventListener('click', () => {
      if (!state.bulkParsed.length) return;
      state.bulkParsed.forEach(r => {
        addToCart(r.p.id, r.p.opcoes ? r.p.opcoes[0].id : null, r.qty);
      });
      const n = state.bulkParsed.length;
      closeOverlays();
      showToast(`${n} ${n === 1 ? 'item adicionado' : 'itens adicionados'} pela lista!`);
      openCartDrawer();
    });

    // Fechar overlays
    $('backdrop').addEventListener('click', closeOverlays);
    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', closeOverlays);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeOverlays();
    });

    // Abrir carrinho
    $('openCartBtn').addEventListener('click', openCartDrawer);
    $('floatingCartBtn').addEventListener('click', openCartDrawer);

    // Eventos dentro do drawer
    $('cartList').addEventListener('click', e => {
      const inc = e.target.closest('[data-ci-inc]');
      if (inc) { changeCartQty(inc.dataset.ciInc, 1); return; }
      const dec = e.target.closest('[data-ci-dec]');
      if (dec) { changeCartQty(dec.dataset.ciDec, -1); return; }
      const rm = e.target.closest('[data-ci-rm]');
      if (rm) { removeCartItem(rm.dataset.ciRm); return; }
    });
    $('clearCartBtn').addEventListener('click', () => {
      state.cart = {};
      state.couponApplied = null;
      saveCart();
      refreshAll();
      renderDrawer();
    });
    $('applyCouponBtn').addEventListener('click', () => {
      const code = $('couponInput').value.trim().toUpperCase();
      if (!code) { state.couponApplied = null; renderDrawer(); return; }
      if (code === DB.coupon.code) {
        state.couponApplied = code;
        showToast(`Cupom ${code} aplicado!`);
      } else {
        state.couponApplied = null;
        showToast('Cupom inválido. Teste ATACADO10');
      }
      renderDrawer();
    });
    document.querySelectorAll('input[name="entregaTipo"]').forEach(r => r.addEventListener('change', renderDrawer));
    $('bairroSelect').addEventListener('change', renderDrawer);
    document.querySelectorAll('input[name="pagamento"]').forEach(r => r.addEventListener('change', renderDrawer));
    $('boletoTerms').addEventListener('click', e => {
      const btn = e.target.closest('[data-bterm]');
      if (!btn || btn.disabled) return;
      state.boletoDays = Number(btn.dataset.bterm);
      renderDrawer();
    });
    $('copyPixBtn').addEventListener('click', () => {
      navigator.clipboard?.writeText($('pixCodeInput').value).catch(() => {});
      $('pixCopyStatus').className = 'field-hint ok';
      $('pixCopyStatus').textContent = 'Código Pix ilustrativo copiado!';
    });
    $('copySummaryBtn').addEventListener('click', () => {
      navigator.clipboard?.writeText($('sentSummaryText').value).catch(() => {});
      showToast('Resumo copiado!');
    });
    $('newOrderBtn').addEventListener('click', () => {
      $('orderSentBox').hidden = true;
      renderDrawer();
    });
    $('submitOrderBtn').addEventListener('click', submitOrder);
  }

  init();
})();
