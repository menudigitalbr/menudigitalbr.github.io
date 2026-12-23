/* Grupo Mult · Nota fiscal
   A nota é emitida no Saurus (só ele tem a autorização da Sefaz). O site guarda os dados que o cliente informou,
   e o painel recebe o PDF pronto, confere se é daquele pedido e ajuda a enviar. Nunca gerar uma nota por modelo. */
window.NOTA = (function () {
  const raiz = document.currentScript.src.replace(/nota\.js.*$/, ''), num = s => String(s || '').replace(/\D/g, '');
  function docFmt(v) {
    const d = num(v).slice(0, 14);
    if (d.length <= 11) return d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    return d.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2');
  }
  function docOk(v) {
    const d = num(v); if (/^(\d)\1+$/.test(d)) return false;
    if (d.length === 11) { let s = 0; for (let i = 0; i < 9; i++) s += +d[i] * (10 - i); let r = s * 10 % 11 % 10; if (r !== +d[9]) return false; s = 0; for (let i = 0; i < 10; i++) s += +d[i] * (11 - i); r = s * 10 % 11 % 10; return r === +d[10]; }
    if (d.length === 14) { const c = n => { let s = 0, p = n - 7; for (let i = 0; i < n; i++) { s += +d[i] * p--; if (p < 2) p = 9; } const r = s % 11; return r < 2 ? 0 : 11 - r; }; return c(12) === +d[12] && c(13) === +d[13]; }
    return false;
  }
  const cepFmt = v => { const d = num(v).slice(0, 8); return d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d; };
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
  const ehCnpj = v => num(v).length === 14, nomeDoc = v => ehCnpj(v) ? 'CNPJ' : 'CPF';
  // primeiro dado que falta: [campo, aviso] ou null
  function falta(n) {
    if (!docOk(n.doc)) return ['doc', num(n.doc) ? 'CPF ou CNPJ inválido. Confira os números.' : 'Informe o CPF ou CNPJ da nota.'];
    if (String(n.nome || '').trim().length < 3) return ['nome', 'Informe o nome completo ou a razão social.'];
    if (String(n.endereco || '').trim().length < 6) return ['endereco', 'Informe o endereço, com rua, número e bairro.'];
    if (num(n.cep).length !== 8) return ['cep', 'Informe o CEP, com 8 números.'];
    if (String(n.cidade || '').trim().length < 3) return ['cidade', 'Informe a cidade.'];
    if ((n.por === 'email' || String(n.email || '').trim()) && !emailOk(n.email)) return ['email', 'Informe um e-mail válido. Ex.: nome@empresa.com'];
    return null;
  }
  // linhas com os dados da nota, na ordem dos campos do Saurus
  const linhas = n => [[nomeDoc(n.doc), n.doc], [ehCnpj(n.doc) ? 'Razão social' : 'Nome', n.nome], ['Inscrição estadual', n.ie], ['Endereço', n.endereco], ['CEP', n.cep], ['Cidade', n.cidade], ['E-mail', n.email]].filter(x => x[1]);

  // ---------- leitura do PDF: número, dono e valor, para não mandar a nota de um cliente para outro ----------
  // chave de acesso: 44 números. 7 a 20 = CNPJ de quem emitiu, 26 a 34 = número da nota, 44 = dígito verificador
  function chaveOk(k) { let s = 0, p = 2; for (let i = 42; i >= 0; i--) { s += +k[i] * p; p = p === 9 ? 2 : p + 1; } const r = s % 11; return (r < 2 ? 0 : 11 - r) === +k[43]; }
  function daNota(txt) {
    const m = (String(txt).match(/\d(?:[ .]?\d){43,}/g) || []).map(num).find(k => k.length === 44 && ['55', '65'].includes(k.slice(20, 22)) && chaveOk(k));
    if (!m) return null;
    return { chave: m, emitente: m.slice(6, 20), numero: String(+m.slice(25, 34)), docs: (String(txt).match(/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}|\d{3}\.\d{3}\.\d{3}-\d{2}|\b\d{14}\b|\b\d{11}\b/g) || []).map(num), valores: (String(txt).match(/\d{1,3}(?:\.\d{3})*,\d{2}(?!\d)|\d+,\d{2}(?!\d)/g) || []).map(v => +v.replace(/\./g, '').replace(',', '.')) };
  }
  async function ler(blob) {
    try {
      const L = await import(raiz + 'pdfjs/pdf.min.mjs'); L.GlobalWorkerOptions.workerSrc = raiz + 'pdfjs/pdf.worker.min.mjs';
      const tarefa = L.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false }), d = await tarefa.promise; let t = '';
      for (let i = 1; i <= Math.min(d.numPages, 5); i++) t += (await (await d.getPage(i)).getTextContent()).items.map(x => x.str).join('\n') + '\n';
      tarefa.destroy(); return daNota(t);
    } catch (e) { console.warn('PDF não lido', e); return null; }
  }
  // o que não bate entre a nota e o pedido. cnpj = da loja
  function confere(n, o, cnpj) {
    if (!n) return ['Não foi possível ler os dados deste PDF. Abra e confira se é a nota deste pedido.'];
    const p = [];
    if (num(cnpj) && n.emitente !== num(cnpj)) p.push('A nota foi emitida por outro CNPJ (' + docFmt(n.emitente) + '), e não pelo desta loja.');
    if (o.nf && o.nf.doc && !n.docs.includes(num(o.nf.doc))) p.push('O ' + nomeDoc(o.nf.doc) + ' do cliente (' + o.nf.doc + ') não está na nota.');
    if (!n.valores.some(v => Math.abs(v - Number(o.total || 0)) < .005)) p.push('O total do pedido (' + window.BOLETO.brl(o.total) + ') não está na nota.');
    return p;
  }

  // ---------- PDFs guardados neste aparelho (prévia). Na versão Cloudflare, vão para o R2 ----------
  const banco = () => new Promise((ok, no) => { const r = indexedDB.open('gm-notas', 1); r.onupgradeneeded = () => r.result.createObjectStore('pdf'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  async function usar(modo, fn) { const b = await banco(); return new Promise((ok, no) => { const t = b.transaction('pdf', modo), q = fn(t.objectStore('pdf')); t.oncomplete = () => { ok(q.result); b.close(); }; t.onerror = t.onabort = () => { no(t.error); b.close(); }; }); }
  const guardar = (id, blob) => usar('readwrite', s => s.put(blob, id)), pegar = id => usar('readonly', s => s.get(id)).catch(() => null), apagarLoja = pre => usar('readwrite', s => s.delete(IDBKeyRange.bound(pre, pre + '\uffff')));

  // aguarda = falta o pagamento; emitir; refazer = o pedido mudou depois da nota; pronta; enviada
  function estado(o, pago) {
    const n = o.nf; if (!n) return '';
    if (o.status === 'cancelado') return n.arq ? 'cancelada' : '';
    if (n.arq) return Math.abs(Number(n.arq.total) - Number(o.total)) > .004 ? 'refazer' : n.enviada ? 'enviada' : 'pronta';
    return pago ? 'emitir' : 'aguarda';
  }
  return { docFmt, docOk, cepFmt, emailOk, ehCnpj, nomeDoc, falta, linhas, daNota, ler, confere, guardar, pegar, apagarLoja, estado };
})();
