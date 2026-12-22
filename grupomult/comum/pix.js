/* Grupo Mult · chave Pix no formato que o Banco Central exige dentro do "copia e cola" (BR Code):
   CPF e CNPJ só com números, telefone com +55, e-mail e chave aleatória em minúsculas. */
window.PIX = (function () {
  const dig = v => String(v || '').replace(/\D/g, '');
  function cpfOk(d) { if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false; const g = n => { let s = 0; for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i); const r = s * 10 % 11; return r === 10 ? 0 : r; }; return g(9) === +d[9] && g(10) === +d[10]; }
  const DDD = d => /^[1-9][1-9]/.test(d), cel = d => d.length === 11 && DDD(d) && d[2] === '9', fixo = d => d.length === 10 && DDD(d) && /[2-5]/.test(d[2]);
  const mCpf = d => d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4'), mTel = d => '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
  // devolve { ok, tipo, valor, ver }; duvida = 11 números que servem como CPF e como celular
  function chave(v, tipo) {
    const t = String(v || '').trim(), d = dig(t), R = (tp, valor, ver) => ({ ok: true, tipo: tp, valor, ver: ver || valor });
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return t.length <= 77 ? R('E-mail', t.toLowerCase()) : { ok: false };
    if (/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(t)) return R('Chave aleatória', t.toLowerCase());
    if (/[^\d\s().\/+-]/.test(t)) return { ok: false };
    const tel = n => R('Telefone', '+55' + n, mTel(n));
    if (/^\+/.test(t)) return /^55/.test(d) && (cel(d.slice(2)) || fixo(d.slice(2))) ? tel(d.slice(2)) : { ok: false };
    if (d.length === 14) return window.BOLETO.cnpjOk(d) ? R('CNPJ', d, d.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5')) : { ok: false };
    if (/^55/.test(d) && (cel(d.slice(2)) || fixo(d.slice(2)))) return tel(d.slice(2));
    if (d.length === 11) {
      const c = cpfOk(d), f = cel(d);
      if (c && f && !tipo) { if (/\(/.test(t)) return tel(d); if (/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(t)) return R('CPF', d, mCpf(d)); return Object.assign(tel(d), { duvida: true, cpf: R('CPF', d, mCpf(d)) }); }
      return f && tipo !== 'CPF' ? tel(d) : c ? R('CPF', d, mCpf(d)) : { ok: false };
    }
    return fixo(d) ? tel(d) : { ok: false };
  }
  // junta o config.js com o que foi salvo no painel, sem deixar uma chave antiga ou vazia esconder a que vale
  function junta(base, salvo) {
    const r = Object.assign({}, base); if (!salvo || typeof salvo !== 'object') return r;
    const d = dig(salvo.chave); if (!salvo.conf && (!String(salvo.chave || '').trim() || (r.antigas || []).some(a => d === a || d === '55' + a))) return r;
    ['chave', 'nome', 'cidade'].forEach(k => { if (salvo[k] !== undefined) r[k] = String(salvo[k]); });
    if (salvo.conf) r.conf = r.oficial = true;
    return r;
  }
  const nota = (P, loja) => P && P.oficial ? 'Prévia: não pague ainda. Este Pix já vai para a conta da ' + loja + '.' : 'Prévia: não pague de verdade. A chave Pix oficial da ' + loja + ' ainda será colocada.';
  return { chave, junta, nota, paraCodigo: v => { const c = chave(v); return c.ok ? c.valor : String(v || '').trim(); } };
})();
