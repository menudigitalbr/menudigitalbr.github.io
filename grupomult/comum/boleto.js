/* Grupo Mult · regras do boleto, usadas pelo pedido, pelo acompanhamento e pelo painel.
   O prazo sai do valor da compra (produtos menos desconto). Mudar em config.js > loja.boleto ou no painel > Ajustes > Boleto. */
window.BOLETO = (function () {
  const PADRAO = { ativo: true, soCnpj: true, faixas: [[250, 14], [300, 21], [450, 28]] };
  const ANTIGA = '[[250,15],[300,21],[500,28]]'; // primeira versão, ignorada se ainda estiver salva no aparelho
  const num = v => (window.Number.isFinite(+v) ? +v : 0), r2 = v => Math.round(v * 100) / 100;
  const brl = v => 'R$\u00a0' + r2(v).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const limpar = f => (Array.isArray(f) ? f : []).map(x => [r2(Math.max(0, num(x && x[0]))), Math.round(num(x && x[1]))]).filter(x => x[1] >= 1 && x[1] <= 180).sort((a, b) => a[0] - b[0]).filter((x, i, l) => !i || x[0] !== l[i - 1][0]);
  // junta o padrão, o config.js e o que a loja salvou no painel
  function cfg() { const c = { ativo: PADRAO.ativo, soCnpj: PADRAO.soCnpj, faixas: PADRAO.faixas }; [].slice.call(arguments).forEach(p => { if (!p) return; if (p.ativo != null) c.ativo = !!p.ativo; if (p.soCnpj != null) c.soCnpj = !!p.soCnpj; const f = limpar(p.faixas); if (f.length && JSON.stringify(f) !== ANTIGA) c.faixas = f; }); c.minimo = c.faixas[0][0]; return c; }
  const valor = o => r2(num(o.subtotal) - num(o.desconto));
  // null = compra abaixo do mínimo
  function dias(c, v) { let d = null; c.faixas.forEach(f => { if (r2(v) >= f[0]) d = f[1]; }); return d; }
  const pd = n => String(n).padStart(2, '0'), ymd = d => d.getFullYear() + '-' + pd(d.getMonth() + 1) + '-' + pd(d.getDate());
  function vence(n, de) { const d = de ? new Date(de) : new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return ymd(d); }
  const linhas = c => c.faixas.map((f, i) => { const p = c.faixas[i + 1]; return [p ? (f[0] > 0 ? 'De ' + brl(f[0]) + ' a ' : 'Até ') + brl(p[0] - 0.01) : (f[0] > 0 ? 'A partir de ' + brl(f[0]) : 'Qualquer valor'), f[1] + (f[1] > 1 ? ' dias' : ' dia')]; });
  function cnpjOk(v) { const d = String(v || '').replace(/\D/g, ''); if (d.length !== 14 || /^(\d)\1+$/.test(d)) return false; const g = n => { let s = 0, p = n - 7; for (let i = 0; i < n; i++) { s += +d[i] * p--; if (p < 2) p = 9; } const r = s % 11; return r < 2 ? 0 : 11 - r; }; return g(12) === +d[12] && g(13) === +d[13]; }
  const nome = (p, tipo) => p === 'pix' ? 'Pix' : (p === 'dinheiro' ? 'Dinheiro' : 'Cartão') + (tipo === 'entrega' ? ' na entrega' : ' na retirada');
  const frase = (p, tipo) => p === 'pix' ? 'Pix' : nome(p, tipo).toLowerCase(); // no meio da frase
  return { frase, cfg, valor, dias, vence, linhas, cnpjOk, nome, limpar, brl, OUTRAS: ['pix', 'cartao_entrega', 'dinheiro'] };
})();
