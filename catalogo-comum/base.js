/* Base comum dos catálogos por tamanho de estoque (Compacto, Médio e Grande).
   Um conserto aqui vale para as três páginas. Sem dependências externas.
   Uso: <script src="../catalogo-comum/base.js"></script> antes do script da página. */
(function () {
  'use strict';
  var MD = window.MD = {};

  /* ---------- Contato ---------- */
  MD.whats = '5562994024674';
  MD.whatsFmt = '(62) 99402-4674';
  MD.zap = function (texto) { return 'https://wa.me/' + MD.whats + '?text=' + encodeURIComponent(texto); };

  /* ---------- Nome da loja (?loja=lu-lima-doces vira "Lu Lima Doces") ----------
     Mesmo tratamento da papelaria. Usar sempre com textContent. */
  MD.nomeLoja = function (padrao) {
    var s = '';
    try { s = new URLSearchParams(location.search).get('loja') || ''; } catch (e) {}
    s = s.replace(/[\u0000-\u001F\u007F-\u009F\u00AD\u200B-\u200F\u2028-\u202E\u2060-\u206F\uFEFF<>]/g, '').replace(/\s+/g, ' ').trim();
    if (s && !/\s/.test(s)) s = s.replace(/[-_]+/g, ' ').trim();
    if (s && s === s.toLocaleLowerCase('pt-BR')) {
      var min = { de: 1, da: 1, 'do': 1, das: 1, dos: 1, e: 1, em: 1, com: 1, na: 1, no: 1 };
      s = s.split(' ').map(function (w, i) { return i && min[w] ? w : w.charAt(0).toLocaleUpperCase('pt-BR') + w.slice(1); }).join(' ');
    }
    var c = Array.from(s);
    if (c.length > 40) { var t = c.slice(0, 40).join(''); s = (t.slice(0, t.lastIndexOf(' ')) || t).trim(); }
    return s || padrao;
  };

  /* Logo em texto que nunca é cortada: diminui a fonte em uma linha e,
     se ainda não couber, passa para duas linhas. */
  MD.ajustarLogo = function (el, max, minUma, minDuas) {
    if (!el) return;
    minUma = minUma || 15; minDuas = minDuas || 9;
    var n = max;
    el.style.whiteSpace = 'nowrap'; el.style.overflowWrap = ''; el.style.lineHeight = ''; el.style.fontSize = n + 'px';
    function largo() { return el.scrollWidth > el.clientWidth + 0.5; }
    while (largo() && n > minUma) { n -= 0.5; el.style.fontSize = n + 'px'; }
    if (!largo()) return;
    el.style.whiteSpace = 'normal'; el.style.lineHeight = '1.12';
    n = Math.min(max, 16); el.style.fontSize = n + 'px';
    var cs = getComputedStyle(el), folga = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + 2;
    function estoura() { return el.scrollWidth > el.clientWidth + 0.5 || el.scrollHeight > n * 1.12 * 2 + folga; }
    while (estoura() && n > 12) { n -= 0.5; el.style.fontSize = n + 'px'; }
    if (!estoura()) return;
    el.style.overflowWrap = 'anywhere'; n = 14; el.style.fontSize = n + 'px'; // palavra única e longa: quebra em vez de sumir de tão pequena
    while (estoura() && n > minDuas) { n -= 0.5; el.style.fontSize = n + 'px'; }
  };

  /* ---------- Dinheiro ---------- */
  var fmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  MD.brl = function (n) { return fmt.format(Number(n) || 0).replace(/\u00a0/g, ' '); };
  MD.cent = function (n) { return Math.round((Number(n) || 0) * 100) / 100; };

  /* ---------- Fotos: versão leve (400 px) para listas; a original fica para a imagem grande ---------- */
  MD.mini = function (src) { return '../catalogo-comum/mini/' + String(src).split('/').pop(); };

  /* ---------- Busca tolerante: acento, plural, ordem das palavras, grafia por som e erro de digitação ---------- */
  var PARAR = { de: 1, da: 1, 'do': 1, das: 1, dos: 1, para: 1, pra: 1, com: 1, e: 1, o: 1, a: 1, os: 1, as: 1, um: 1, uma: 1, em: 1, no: 1, na: 1, cod: 1, codigo: 1, c: 1, p: 1, cx: 1, pct: 1, pc: 1, un: 1, und: 1, unid: 1 };
  var MEDIDA = /^(\d+|l|ml|kg|g|m|cm|mm|gb)$/; // número e unidade ajudam a ordenar, mas não bastam para achar um produto
  MD.norm = function (s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  };
  function som(w) { // iguala grafias com o mesmo som (moxila = mochila, lapiz = lapis, etiketa = etiqueta)
    if (/\d/.test(w)) return w;
    return w.replace(/ch|sh/g, 'x').replace(/ph/g, 'f').replace(/c(?=[ei])/g, 's').replace(/qu(?=[ei])/g, 'k').replace(/z/g, 's').replace(/k/g, 'c').replace(/y/g, 'i').replace(/w/g, 'v').replace(/^h/, '').replace(/([a-z])\1+/g, '$1');
  }
  function singular(w) {
    if (/\d/.test(w) || w.length < 4) return w;
    if (/(oes|aes|aos)$/.test(w)) return w.slice(0, -3) + 'ao';
    if (/[aeou]is$/.test(w)) return w.slice(0, -2) + 'l';
    if (/(r|z|s)es$/.test(w) && w.length > 5) return w.slice(0, -2);
    if (/ns$/.test(w)) return w.slice(0, -2) + 'm';
    if (/[^s]s$/.test(w) && !/(lapis|onibus|tenis)$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function raiz(w) { return som(singular(w)); }
  function palavras(s) { // "ç" vira "ss" (açúcar = asucar) e "10kg" vira "10 kg" ("3m" fica junto: é marca)
    return MD.norm(String(s == null ? '' : s).toLowerCase().normalize('NFC').replace(/ç/g, 'ss')
      .replace(/(\d)(kg|g|ml|l|gb|mm|cm)\b/g, '$1 $2').replace(/(\d\d)m\b/g, '$1 m')).split(' ').filter(Boolean);
  }
  function dist(a, b, lim) { // distância de edição com troca de letras vizinhas
    if (Math.abs(a.length - b.length) > lim) return lim + 1;
    var p2 = null, p1 = [], i, j;
    for (j = 0; j <= b.length; j++) p1[j] = j;
    for (i = 1; i <= a.length; i++) {
      var at = [i], menor = i;
      for (j = 1; j <= b.length; j++) {
        var k = a[i - 1] === b[j - 1] ? 0 : 1;
        var v = Math.min(at[j - 1] + 1, p1[j] + 1, p1[j - 1] + k);
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        at[j] = v; if (v < menor) menor = v;
      }
      if (menor > lim) return lim + 1;
      p2 = p1; p1 = at;
    }
    return p1[b.length];
  }
  function quase(tk, w) { return w.length > 3 && w[0] === tk[0] && dist(tk, w, tk.length > 7 ? 2 : 1) <= (tk.length > 7 ? 2 : 1); }
  function comeca(nome, chefe) { var j = ''; for (var i = 0; i < nome.length; i++) { j += nome[i]; if (j === chefe) return true; } return false; } // palavra inteira, não pedaço
  function emendas(ws) { return ws.map(function (_, i) { return ws.slice(i).join(''); }); } // "marca texto" -> "marcatexto"

  /* criarBusca(lista, function (item) { return { codigo, nome, extra, fraco } })
       extra = marca, categoria, opções e apelidos; fraco = descrição (vale menos na ordem).
     Devolve buscar(texto) -> {
       itens:    produtos em ordem de semelhança,
       parecido: true quando não achou exatamente (avisar o cliente),
       certo:    true quando o primeiro é mesmo o que a pessoa escreveu: código igual ou nome que começa
                 com a palavra principal e tem todas as outras. Use para listas: sem "certo", peça confirmação. } */
  MD.criarBusca = function (lista, campos) {
    var idx = lista.map(function (it, ordem) {
      var c = campos(it), n = palavras(c.nome).map(raiz), x = palavras(c.extra).map(raiz), f = palavras(c.fraco).map(raiz);
      return { it: it, ordem: ordem, cod: MD.norm(c.codigo).split(' ').filter(Boolean), nome: n, extra: x, fraco: f, eNome: emendas(n), eExtra: emendas(x) };
    });
    function nota(tk, r, solto) {
      var i, m = 0, num = /^\d+$/.test(tk);
      if (num && tk.length > 2) for (i = 0; i < r.cod.length; i++) { if (r.cod[i] === tk) return 100; if (r.cod[i].indexOf(tk) === 0) m = Math.max(m, 40); }
      for (i = 0; i < r.nome.length; i++) { if (r.nome[i] === tk) return Math.max(m, 30 - Math.min(i, 5)); if (!num && r.nome[i].indexOf(tk) === 0) m = Math.max(m, 20); }
      if (m) return m;
      for (i = 0; i < r.extra.length; i++) { if (r.extra[i] === tk) return 12; if (!num && tk.length > 1 && r.extra[i].indexOf(tk) === 0) m = 9; }
      if (m || num) return m || (r.fraco.indexOf(tk) > -1 ? 4 : 0);
      if (tk.length > 3) {
        for (i = 0; i < r.eNome.length; i++) if (r.eNome[i].indexOf(tk) === 0) return 18;
        for (i = 0; i < r.eExtra.length; i++) if (r.eExtra[i].indexOf(tk) === 0) return 8;
      }
      for (i = 0; i < r.fraco.length; i++) if (r.fraco[i] === tk || (tk.length > 3 && r.fraco[i].indexOf(tk) === 0)) return 4;
      if (solto && tk.length > 3 && !/\d/.test(tk)) {
        for (i = 0; i < r.nome.length; i++) if (quase(tk, r.nome[i])) return 5;
        for (i = 0; i < r.extra.length; i++) if (quase(tk, r.extra[i])) return 3;
      }
      return 0;
    }
    function rodar(tks, solto, serve) {
      var out = [];
      idx.forEach(function (r) {
        var ns = tks.map(function (t) { return nota(t, r, solto); });
        if (!serve(ns, r)) return;
        out.push({ r: r, s: ns.reduce(function (a, v) { return a + v + (v ? 50 : 0); }, 0) });
      });
      out.sort(function (a, b) { return b.s - a.s || a.r.ordem - b.r.ordem; });
      return out.map(function (o) { return o.r; });
    }
    function todos(ns) { return ns.every(Boolean); }
    function itens(rs) { return rs.map(function (r) { return r.it; }); }
    return function (q) {
      var tks = palavras(q).filter(function (t) { return !PARAR[t]; }).map(raiz);
      if (!tks.length) return { itens: lista.slice(), parecido: false, certo: false };
      var fortes = tks.filter(function (t) { return !MEDIDA.test(t); }), chefe = fortes[0];
      function noNome(r) { return r.nome.some(function (w) { return w === chefe || w.indexOf(chefe) === 0; }) || r.eNome.some(function (w) { return chefe.length > 3 && w.indexOf(chefe) === 0; }); }
      // 1. Todas as palavras
      var res = rodar(tks, false, todos), junto = tks.join('');
      if (tks.length > 1 && junto.length > 3) idx.forEach(function (r) { // "post it" = "postit"
        if (res.indexOf(r) < 0 && r.eNome.concat(r.eExtra).some(function (w) { return w.indexOf(junto) === 0; })) res.push(r);
      });
      if (res.length) {
        var r0 = res[0], cod = tks.length === 1 && r0.cod.indexOf(tks[0]) > -1;
        // "caneta azul" só achou um estojo? Mostra as canetas primeiro e avisa que são parecidos.
        if (chefe && tks.length > 1 && !res.some(noNome)) {
          var so = rodar([chefe], false, function (ns, r) { return ns[0] && noNome(r); });
          if (so.length) return { itens: itens(so.concat(res.filter(function (r) { return so.indexOf(r) < 0; }))), parecido: true, certo: false };
        }
        return { itens: itens(res), parecido: false, certo: !!(cod || (chefe && comeca(r0.nome, chefe))) };
      }
      if (!fortes.length) return { itens: [], parecido: true, certo: false };
      // 2. Todas as palavras, aceitando erro de digitação; depois, sem exigir número e medida
      res = rodar(tks, true, todos);
      if (!res.length && fortes.length < tks.length) res = rodar(tks, true, function (ns) { return ns.every(function (v, i) { return v || MEDIDA.test(tks[i]); }); });
      // 3. Metade das palavras, e só se uma delas for a que começa o nome do produto
      if (!res.length && fortes.length > 1) res = rodar(tks, true, function (ns, r) {
        var ok = 0, inicio = false;
        ns.forEach(function (v, i) { if (!v || MEDIDA.test(tks[i])) return; ok++; if (r.nome[0] === tks[i] || quase(tks[i], r.nome[0] || '')) inicio = true; });
        return inicio && ok >= Math.ceil(fortes.length / 2);
      });
      return { itens: itens(res), parecido: true, certo: false };
    };
  };

  /* ---------- Janelas: botão Voltar do celular fecha a janela em vez de sair do site ----------
     MD.janela.abrir(el, esconder): el = caixa da janela; esconder() some com ela na tela.
     Para fechar por qualquer botão, chamar MD.janela.fechar() (nunca esconder direto).
     Cada janela aberta tem a sua entrada no histórico, criada no toque que a abriu. */
  var pilha = [], entradas = 0, ignorar = false, tIgnorar;
  function modais() { return pilha.filter(function (j) { return !j.leve; }).length; }
  // Trava só o html: com overflow no body o cabeçalho fixo saltaria. --md-barra = largura da barra de rolagem que sumiu.
  function trava() {
    var h = document.documentElement, tem = modais() > 0;
    if (tem && h.style.overflow !== 'hidden') h.style.setProperty('--md-barra', Math.max(0, window.innerWidth - h.clientWidth) + 'px');
    h.classList.toggle('md-janela', tem); h.style.overflow = tem ? 'hidden' : '';
    document.body.style.paddingRight = tem ? 'var(--md-barra)' : ''; // a página não anda para o lado no computador
  }
  function rolagem(modo) { try { history.scrollRestoration = modo; } catch (e) {} } // 'manual': fechar a janela não mexe na rolagem
  function nivel() { return (history.state && history.state.md) || 0; }
  function tirar() {
    var j = pilha.pop(); if (!j) return;
    trava(); j.esconder();
    if (!j.leve && j.foco && document.contains(j.foco) && j.foco.focus) try { j.foco.focus({ preventScroll: true }); } catch (e) {}
  }
  function sincronizar() {
    setTimeout(function () {
      if (ignorar) return;
      if (pilha.length > entradas) { rolagem('manual'); while (entradas < pilha.length) history.pushState({ md: ++entradas }, ''); }
      else if (pilha.length < entradas) {
        ignorar = true; clearTimeout(tIgnorar); tIgnorar = setTimeout(function () { ignorar = false; }, 900);
        history.go(pilha.length - entradas);
      }
    }, 0);
  }
  window.addEventListener('popstate', function () {
    entradas = nivel();
    setTimeout(function () { if (!entradas) rolagem('auto'); }, 60);
    if (ignorar) { ignorar = false; clearTimeout(tIgnorar); }
    else while (pilha.length > entradas) tirar();
    if (pilha.length !== entradas) sincronizar();
  });
  entradas = nivel(); if (entradas) sincronizar(); // recarregou com janela aberta: tira a entrada que sobrou

  function focaveis(el) {
    return [].filter.call(el.querySelectorAll('a[href],button,input,select,textarea,[tabindex]'), function (x) { return !x.disabled && x.tabIndex > -1 && x.offsetParent !== null; });
  }
  MD.janela = {
    abrir: function (el, esconder) {
      pilha.push({ el: el, esconder: esconder, foco: document.activeElement }); trava(); sincronizar();
      setTimeout(function () { if (el.contains(document.activeElement)) return; if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.style.outline = 'none'; try { el.focus({ preventScroll: true }); } catch (e) {} }, 0);
    },
    fechar: function () { if (pilha.length) { tirar(); sincronizar(); } },
    fecharTudo: function () { while (pilha.length) tirar(); sincronizar(); },
    aberta: function () { return modais() > 0; }
  };
  /* Busca ativa também conta como um passo: Voltar limpa a busca em vez de sair do site.
     MD.passoBusca(true, limpar) quando o campo passa a ter texto; MD.passoBusca(false) quando fica vazio.
     limpar() esvazia o campo e redesenha a tela. Pode chamar a cada letra. */
  MD.passoBusca = function (ativa, limpar) {
    var i = pilha.map(function (j) { return !!j.leve; }).indexOf(true);
    if (ativa && i < 0) { pilha.push({ leve: true, esconder: limpar }); sincronizar(); }
    else if (!ativa && i > -1) { pilha.splice(i, 1); sincronizar(); }
  };
  document.addEventListener('keydown', function (e) { // Esc fecha; Tab não sai da janela
    if (!pilha.length || pilha[pilha.length - 1].leve) return;
    if (e.key === 'Escape') { e.preventDefault(); MD.janela.fechar(); return; }
    if (e.key !== 'Tab') return;
    var el = pilha[pilha.length - 1].el, f = focaveis(el); if (!f.length) return;
    var a = document.activeElement, pri = f[0], ult = f[f.length - 1];
    if (!el.contains(a) || (e.shiftKey && (a === pri || a === el))) { e.preventDefault(); (e.shiftKey ? ult : pri).focus(); }
    else if (!e.shiftKey && a === ult) { e.preventDefault(); pri.focus(); }
  });

  /* Redesenhar um pedaço da tela sem perder o foco nem o cursor. */
  MD.redesenhar = function (caixa, desenhar) {
    var a = document.activeElement, chave = null, n = 0, ini = null, fim = null;
    function id(x) { return x.id ? '#' + x.id : x.tagName + JSON.stringify(x.dataset) + (x.getAttribute('aria-label') || ''); }
    if (a && caixa.contains(a) && a !== caixa) {
      chave = id(a);
      n = [].filter.call(caixa.querySelectorAll(a.tagName), function (x) { return id(x) === chave; }).indexOf(a);
      try { ini = a.selectionStart; fim = a.selectionEnd; } catch (e) {}
    }
    desenhar();
    if (chave === null || caixa.contains(document.activeElement)) return;
    var iguais = [].filter.call(caixa.querySelectorAll(a.tagName), function (x) { return id(x) === chave; }), novo = iguais[n] || iguais[0];
    if (!novo) return;
    try { novo.focus({ preventScroll: true }); if (ini !== null) novo.setSelectionRange(ini, fim); } catch (e) {}
  };

  /* ---------- Agenda: só dias úteis, sem feriado nacional nem horário que já passou ---------- */
  var FIXOS = ['01-01', '04-21', '05-01', '09-07', '10-12', '11-02', '11-15', '11-20', '12-25'];
  function p2(n) { return ('0' + n).slice(-2); }
  function sextaSanta(ano) {
    var a = ano % 19, b = Math.floor(ano / 100), c = ano % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var mes = Math.floor((h + l - 7 * m + 114) / 31), dia = (h + l - 7 * m + 114) % 31 + 1, x = new Date(ano, mes - 1, dia);
    x.setDate(x.getDate() - 2); return p2(x.getMonth() + 1) + '-' + p2(x.getDate());
  }
  function util(d) {
    var s = d.getDay(), md = p2(d.getMonth() + 1) + '-' + p2(d.getDate());
    return s !== 0 && s !== 6 && FIXOS.indexOf(md) < 0 && md !== sextaSanta(d.getFullYear());
  }
  /* agenda(4) -> [{ rotulo: 'Hoje, 22/12', manha: false, tarde: true }, ...]. Manhã até as 10h; tarde até as 15h. */
  MD.agenda = function (quantos, agora) {
    var hoje = agora ? new Date(agora) : new Date(), d = new Date(hoje), out = [], h = hoje.getHours(), i = 0;
    var SEM = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    while (out.length < (quantos || 4) && i < 40) {
      var ok = util(d), m = true, t = true;
      if (i === 0) { m = h < 10; t = h < 15; if (!m && !t) ok = false; }
      if (ok) out.push({ rotulo: (i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : SEM[d.getDay()]) + ', ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1), manha: m, tarde: t });
      d.setDate(d.getDate() + 1); i++;
    }
    return out;
  };

  /* ---------- Pix de exemplo ----------
     Parece um copia e cola, mas não tem chave e o dígito final é errado de propósito:
     nenhum banco aceita, então ninguém paga por engano numa prévia. */
  MD.pixExemplo = function (total) {
    var v = MD.cent(total).toFixed(2);
    return '00020126430014br.gov.bcb.pix0121CHAVE-PIX-DE-EXEMPLO-520400005303986' + '54' + p2(v.length) + v + '5802BR5912LOJA EXEMPLO6007EXEMPLO62070503***6304XXXX';
  };

  /* ---------- Copiar ---------- */
  MD.copiar = function (texto) {
    function antigo() {
      var t = document.createElement('textarea'); t.value = texto; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;opacity:0';
      (pilha.length ? pilha[pilha.length - 1].el : document.body).appendChild(t); t.select(); var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      t.remove(); return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(texto).then(function () { return true; }, antigo);
    return Promise.resolve(antigo());
  };
})();
