/* Grupo Mult · Carrega o inventário publicado e aplica os ajustes feitos no painel.
   Prévia: ajustes e planilha importada ficam neste navegador. Na versão final, estas funções passam a ler da API. */
window.DADOS = (function () {
  const raiz = document.currentScript.src.replace(/comum\/dados\.js.*$/, ''), M = window.MOTOR;
  const LOJAS = ['multclean', 'multseg'], outra = l => l === 'multclean' ? 'multseg' : 'multclean';
  const K_AJ = 'gm-ajustes', K_V = 'gm-dados-v';
  // planilha importada no painel (grande demais para o localStorage)
  function banco() { return new Promise((ok, no) => { const r = indexedDB.open('gm', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
  async function kv(modo, fn) { const b = await banco(); return new Promise((ok, no) => { const t = b.transaction('kv', modo), q = fn(t.objectStore('kv')); t.oncomplete = () => { ok(q && q.result); b.close(); }; t.onerror = () => { no(t.error); b.close(); }; }); }
  const local = () => { try { return localStorage.getItem(K_V) || ''; } catch (e) { return ''; } };
  async function publicado(l) { const r = await fetch(raiz + 'dados/' + l + '.json', { cache: 'no-cache' }); if (!r.ok) throw new Error('dados ' + r.status); return r.json(); }
  async function ler(l) {
    if (local()) { try { const d = await kv('readonly', s => s.get(l)); if (d && Array.isArray(d.itens)) return d; } catch (e) { } }
    return publicado(l);
  }
  function ajustes() { let a = null; try { a = JSON.parse(localStorage.getItem(K_AJ) || 'null'); } catch (e) { } a = a && typeof a === 'object' ? a : {}; return { s: a.s || {}, f: a.f || {} }; }
  function salvarAjustes(a) { try { localStorage.setItem(K_AJ, JSON.stringify(a)); return true; } catch (e) { return false; } }
  let _fotos = null;
  function fotos() { return _fotos = _fotos || fetch(raiz + 'dados/fotos.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})); }

  // Devolve as famílias da loja. completo = true mantém ocultos (para o painel)
  function aplicar(itens, aj, fts, loja, completo) {
    const out = [];
    itens.forEach(o => {
      const af = aj.f[o.i] || {}, f = { i: o.i, n: af.n || o.n, t: M.TIPOS[af.t] ? af.t : o.t, m: o.m, e: o.e, b: o.b, c: o.c, x: o.x, top: !!af.top, oc: false, n0: o.n, t0: o.t };
      if (loja && M.lojaDoTipo(f.t) !== loja) return;
      // vis = a loja decidiu mostrar um produto de um tipo que está fora do site
      f.fora = !!M.FORA_DO_SITE[f.t]; f.oc = !!af.oc || (f.fora && !af.vis);
      if (f.oc && !completo) return;
      f.s = [];
      o.s.forEach(z => {
        const as = aj.s[z[0]] || {}, s = z.slice(); s.p0 = z[1];
        if (as.p != null) s[1] = +as.p; if (as.d > s[1] && s[1] > 0) s.de = +as.d; if (as.e) s.esg = true; if (as.o) s.oc = true;
        if (fts[z[0]] || fts[z[2]]) s.foto = raiz + 'fotos/' + (fts[z[0]] || fts[z[2]]);
        if (s.oc && !completo) return; f.s.push(s);
      });
      if (!f.s.length) return;
      f.img = af.img || (f.s.find(s => s.foto) || {}).foto || ''; f.tx = af.tx || '';
      out.push(f);
    });
    return out;
  }
  async function carregar(l, completo) {
    const aj = ajustes(), mov = Object.keys(aj.f).some(k => aj.f[k].t);
    const [a, b, ft] = await Promise.all([ler(l), mov ? ler(outra(l)) : null, fotos()]);
    const r = aplicar(b ? a.itens.concat(b.itens) : a.itens, aj, ft, l, completo); r.gerado = a.gerado; return r;
  }
  async function guardar(lojas) { for (const l of LOJAS) await kv('readwrite', s => s.put(lojas[l], l)); localStorage.setItem(K_V, String(Date.now())); }
  async function voltarPublicado() { localStorage.removeItem(K_V); try { await kv('readwrite', s => s.clear()); } catch (e) { } }
  return { raiz, LOJAS, outra, ler, publicado, carregar, ajustes, salvarAjustes, guardar, voltarPublicado, local, K_AJ, K_V };
})();
