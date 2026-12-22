/* Grupo Mult · Busca do catálogo (nome, marca, tipo, código do Saurus e código de barras)
   Entende abreviações, unidades ("5 litros" = "5L"), apelidos ("qboa", "bombril") e erros pequenos de digitação. */
(function (raiz, fab) {
  if (typeof module === 'object' && module.exports) module.exports = fab(require('./motor.js'));
  else raiz.BUSCA = fab(raiz.MOTOR);
})(typeof self !== 'undefined' ? self : this, function (M) {
  'use strict';
  // apelido -> como está no cadastro
  var APELIDOS = [
    [/\b(CANDIDA|KIBOA|QUIBOA|Q BOA|AGUA DE LAVADEIRA)\b/g, 'AGUA SANITARIA'], [/\bBOM ?BRIL\b/g, 'ESPONJA ACO'], [/\bPAPEL (DE )?MAO\b/g, 'PAPEL TOALHA INTERFOLHA'],
    [/\b(MOB|MOPE|ESFREGAO GIRATORIO)\b/g, 'MOP'], [/\bLISOFORM(E)?\b/g, 'LYSOFORM'], [/\b(VAP|LAVA ?JATO)\b/g, 'LAVADORA PRESSAO'], [/\b(LUVA CIRURGICA|LUVA DE PROCEDIMENTO|LUVA MEDICA)\b/g, 'LUVA LATEX PO'],
    [/\b(LUVA AMARELA)\b/g, 'LUVA LATEX AMARELA'], [/\bLUVA (DE )?BORRACHA\b/g, 'LUVA LATEX'], [/\bSAPATO (DE )?SEGURANCA\b/g, 'BOTINA'], [/\b(SACO PRETO)\b/g, 'SACO LIXO PRETO'], [/\bPAPEL ROLAO\b/g, 'PAPEL HIGIENICO ROLAO'],
    [/\b(SABONETEIRA|PORTA SABONETE)\b/g, 'SABONETEIRA'], [/\bPURIFICADOR DE AR\b/g, 'ODORIZANTE'], [/\bCHEIRINHO\b/g, 'ODORIZANTE'], [/\bVENENO\b/g, 'INSETICIDA'], [/\bTAMBOR DE LIXO\b/g, 'LIXEIRA'], [/\bCACAMBA\b/g, 'CONTENTOR'],
    [/\bDETERGENTE DE LOUCA\b/g, 'DETERGENTE'], [/\bPROTETOR (DE )?OUVIDO\b/g, 'PROTETOR AURICULAR'], [/\bABAFADOR\b/g, 'PROTETOR AURICULAR'], [/\bPE DE PANO\b/g, 'PROPE'], [/\b(ALCOOL SETENTA)\b/g, 'ALCOOL 70%'], [/\bGARI\b/g, 'GARI'], [/\bFITA ZEBRADA\b/g, 'FITA ZEBRADA'],
    [/\bPANO DE CHAO\b/g, 'PANO CHAO'], [/\bCLORO LIQUIDO\b/g, 'HIPOCLORITO'], [/\bLIXO HOSPITALAR\b/g, 'LIXO HOSPITALAR']
  ];
  var VAZIAS = /^(DE|DA|DO|DAS|DOS|E|COM|C|PARA|PRA|EM|A|O|UM|UMA|POR|TIPO|TAM|TAMANHO|N|UN|UND|UNIDADE|UNIDADES|CAIXA|CX|PACOTE|PCT|FARDO|FD|ROLOS?)$/;
  function limpar(q) {
    var s = ' ' + M.norm(q) + ' ';
    s = s.replace(/\b(\d{1,2})[ .](\d{1,2})\/(2|4|8|16)\b/g, '$1E$2I$3').replace(/\b(\d{1,2})\/(2|4|8|16)\b/g, '$1I$2')   // 2 1/2 é uma medida só
      .replace(/(\d)[.,](\d)/g, '$1_$2').replace(/(\d)\s*(LITROS?|LTRS?|LTS?|L)\b/g, '$1L').replace(/(\d)\s*(ML|MLS)\b/g, '$1ML').replace(/(\d)\s*(KGS?|KILOS?|QUILOS?)\b/g, '$1KG').replace(/(\d)\s*(GRS?|GRAMAS?|G)\b/g, '$1G').replace(/(\d)\s*(CM|CMS|CENTIMETROS)\b/g, '$1CM').replace(/(\d)\s*(MM)\b/g, '$1MM').replace(/(\d)\s*(MTS?|METROS?|M)\b/g, '$1M').replace(/(\d)\s*(VOLTS?|V)\b/g, '$1V').replace(/(\d)\s*(UNIDADES|UNID|UNDS?|UN)\b/g, '$1UN')
      .replace(/\bS\/ ?PO\b|\bSEM PO\b/g, 'SEMPO').replace(/\bC\/ ?PO\b|\bCOM PO\b/g, 'COMPO').replace(/[^A-Z0-9%_]+/g, ' ');
    APELIDOS.forEach(function (a) { s = s.replace(a[0], a[1]); });
    return M.expandir(s.trim()).trim();
  }
  var raizP = function (w) { return w.length > 4 ? w.replace(/(OES|AES)$/, 'AO').replace(/S$/, '').replace(/[AO]$/, '') : w; };
  function palavras(s) { return s ? s.split(' ').filter(Boolean) : []; }

  function indexar(fams) {
    return fams.map(function (f) {
      var t = M.TIPOS[f.t] || {}, d = M.DEP[t.depto] || {};
      var nome = palavras(limpar(f.n + ' ' + (f.b || ''))), extra = palavras(limpar((t.nome || '') + ' ' + (f.m || ''))), dep = palavras(limpar(d.nome || ''));
      return {
        f: f, nome: nome, rn: nome.map(raizP), extra: extra, re: extra.map(raizP), dep: dep.map(raizP),
        sk: f.s.map(function (s) { return palavras(limpar((s[4] || []).join(' '))).map(raizP); })
      };
    });
  }
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) {
      var ant = p[0], min = i; p[0] = i;
      for (j = 1; j <= b.length; j++) { var x = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, ant + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) p[j] = Math.min(p[j], ant); ant = x; if (p[j] < min) min = p[j]; }
      if (min > max) return max + 1;
    }
    return p[b.length];
  }
  // nota de uma palavra contra uma lista
  function nota(w, lista, base, aprox) {
    var best = 0;
    for (var i = 0; i < lista.length; i++) {
      var x = lista[i], n = 0;
      if (x === w) n = 1; else if (w.length > 1 && x.indexOf(w) === 0 && !(/^\d+$/.test(w) && /\d|_/.test(x.charAt(w.length)))) n = 0.8 - Math.min(0.2, (x.length - w.length) * 0.02);
      else if (aprox && w.length > 3 && x.length > 3 && !/\d/.test(w) && x[0] === w[0]) { var mx = w.length > 6 ? 2 : 1, d = lev(w, x.length > w.length + 2 ? x.slice(0, w.length) : x, mx); if (d <= mx) n = 0.6 - d * 0.12; }
      else if (w.length > 4 && x.indexOf(w) > 0) n = 0.35;
      if (n) { n *= base; if (i === 0) n *= 1.15; if (n > best) best = n; }
    }
    return best;
  }
  // Devolve [{f, sku, n}] em ordem de relevância. sku = opção que mais combina com o que foi digitado
  function buscar(idx, q, lim) {
    var bruto = M.norm(q).replace(/[^A-Z0-9]/g, '');
    if (/^\d{2,14}$/.test(bruto)) {                                  // código do Saurus ou de barras
      var cod = [];
      idx.forEach(function (o) { o.f.s.forEach(function (s, k) { if (s[0] === bruto || s[2] === bruto) cod.push({ f: o.f, sku: k, n: 9 }); else if (bruto.length > 6 && s[2].indexOf(bruto) === 0) cod.push({ f: o.f, sku: k, n: 5 }); }); });
      if (cod.length) return cod;
    }
    var ps = palavras(limpar(q)).filter(function (w, i, a) { return !VAZIAS.test(w) || a.length === 1; }), rs = ps.map(raizP); if (!rs.length) return [];
    function passada(aprox, minimo, dep) {
      var out = [];
      for (var i = 0; i < idx.length; i++) {
        var o = idx[i], tot = 0, ok = 0, falta = [];
        for (var j = 0; j < rs.length; j++) {
          var w = rs[j], n = Math.max(nota(w, o.rn, 1, aprox), nota(w, o.re, 0.7, aprox), dep ? nota(w, o.dep, 0.3, false) : 0);
          if (n) { tot += n; ok++; } else falta.push(w);
          if (n < 0.75) falta.indexOf(w) < 0 && falta.push(w);
        }
        // o que não bateu no nome pode bater na opção (tamanho, cor, volume, fragrância)
        var melhor = 0, sku = -1;
        if (falta.length) for (var k = 0; k < o.sk.length; k++) { var z = 0, c = 0; for (j = 0; j < falta.length; j++) { var y = nota(falta[j], o.sk[k], 0.95, aprox); if (falta[j].length < 3 && !/\d/.test(falta[j]) && o.sk[k].indexOf(falta[j]) < 0) y = 0; if (y) { z += y; c++; } } if (z > melhor) { melhor = z; sku = k; var ac = c; } }
        var achou = 0; for (j = 0; j < rs.length; j++) { var w2 = rs[j]; if (nota(w2, o.rn, 1, aprox) || nota(w2, o.re, 1, aprox) || (dep && nota(w2, o.dep, 1, false)) || (sku >= 0 && nota(w2, o.sk[sku], 1, aprox))) achou++; }
        if (achou < minimo) continue;
        var s0 = o.f.s[sku < 0 ? 0 : sku];
        out.push({ f: o.f, sku: sku < 0 ? 0 : sku, exato: sku >= 0, n: (tot + melhor) / rs.length + achou / rs.length - o.nome.length * 0.008 + (s0[1] > 0 ? 0.03 : 0), ok: achou });
      }
      return out;
    }
    var r = passada(false, rs.length);
    if (r.length < 3) { var r2 = passada(true, rs.length), tem = {}; r.forEach(function (x) { tem[x.f.i] = 1; }); r2.forEach(function (x) { if (!tem[x.f.i]) { x.n -= 0.4; r.push(x); } }); }
    var parcial = false;
    if (!r.length) r = passada(false, rs.length, true);
    if (!r.length && rs.length > 1) { r = passada(true, Math.max(1, rs.length - 1)); if (!r.length && rs.length > 2) r = passada(true, Math.ceil(rs.length / 2)); parcial = r.length > 0; }
    r.sort(function (a, b) { return b.n - a.n; });
    if (lim) r = r.slice(0, lim);
    r.parcial = parcial;
    return r;
  }
  // "10 detergente 5L" / "2x saco de lixo 100L" / "luva M - 5 cx" -> {q, txt}
  function linha(l) {
    var s = String(l || '').replace(/^[\s\-•*·>]+/, '').replace(/^\d+[.)]\s+(?=\D)/, '').trim(); if (!s) return null;
    var q = 1, m = /^(\d{1,4})\s*(?:x|un\.?|und\.?|unid\.?|unidades?|cx\.?|caixas?|pcts?\.?|pacotes?|fardos?|fd|gal[õo]e?s?|gal[ãa]o|pares|par|rolos?|frascos?|litros? de|kits?)?\s+(?:de\s+)?(?=[^\d\s])(.+)$/i.exec(s);
    if (m) { q = +m[1]; s = m[2]; }
    else if ((m = /^(.+?)\s*(?:[-–:,(]|\bx)\s*(\d{1,4})\s*(?:x|un\.?|und\.?|unid\.?|unidades?|cx\.?|caixas?|pcts?\.?|pacotes?|fardos?|pares|par)?\)?$/i.exec(s))) { q = +m[2]; s = m[1]; }
    else if ((m = /^(.+?)\s+(\d{1,4})\s*(?:un\.?|und\.?|unid\.?|unidades?|cx\.?|caixas?|pcts?\.?|pacotes?|fardos?|pares|par)$/i.exec(s))) { q = +m[2]; s = m[1]; }
    return { q: Math.min(999, Math.max(1, q)), txt: s.trim() };
  }
  return { indexar: indexar, buscar: buscar, linha: linha, limpar: limpar };
});
