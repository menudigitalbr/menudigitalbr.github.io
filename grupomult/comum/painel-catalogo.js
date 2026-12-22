/* Grupo Mult · Aba Catálogo do painel, feita para milhares de itens.
   O inventário vem do Saurus; aqui a loja só ajusta o que quiser. Os ajustes ficam ligados ao código do Saurus e
   continuam valendo quando uma planilha nova entra. */
window.PAINEL_CATALOGO = function (P) {
  const { $, esc, brl, fmtNum, parseNum, toast, download, todayStr, CFG, alvo } = P, M = MOTOR, D = DADOS;
  const NOME = { multclean: 'MultClean', multseg: 'MultSeg' }, L = CFG.id, PASSO = 40;
  let F = [], IDX = [], montado = false, visivel = false, abertoId = '', n = PASSO, lista = [], plano = null, gerado = '';
  const st = { q: '', dep: '', tipo: '', f: 'todos' };
  const aj = () => D.ajustes();
  const mexido = f => { const a = aj(); return !!a.f[f.i] || f.s.some(s => a.s[s[0]]); };
  const FIL = { todos: ['Todos', () => true], semp: ['Sem preço', f => !f.oc && f.s.some(s => !s.oc && !(s[1] > 0))], ofe: ['Ofertas', f => f.s.some(s => s.de)], top: ['Mais pedidos', f => f.top], esg: ['Esgotados', f => f.s.some(s => s.esg)], oc: ['Ocultos', f => f.oc || f.s.some(s => s.oc)], aj: ['Ajustados por vocês', mexido] };

  async function recarregar() {
    try {
      const l = await D.carregar(L, true); F = l; gerado = l.gerado; IDX = BUSCA.indexar(F); const m = {}; F.forEach(f => f.s.forEach(s => { m[s[0]] = { f, s }; })); P.aoCarregar(m);
      if (visivel) desenhar();
    } catch (e) { console.error(e); if (visivel) alvo.innerHTML = '<div class="empty"><h3>O inventário não carregou</h3><p>Confira a conexão e abra a aba de novo.</p></div>'; }
  }
  function montar() {
    montado = true;
    alvo.innerHTML = `<div class="sec-head"><div><h2>Catálogo</h2><p id="ctSub"></p></div><span class="save-st" id="ctSt"></span></div>
    <div class="box" id="impBox"><div class="box-head"><div><h3>Atualizar pela planilha do Saurus</h3><p>Serve para as duas lojas de uma vez. O sistema separa MultClean e MultSeg, junta as variações e mostra o que mudou antes de aplicar. Custos da planilha nunca vão para o site.</p></div>
      <div class="chips"><label class="btn pri" for="ctArq" style="cursor:pointer">Escolher planilha</label><input type="file" id="ctArq" accept=".xlsx,.xls,.csv" hidden></div></div><div id="impR"></div></div>
    <div class="ct-bar"><input class="in" type="search" id="ctQ" placeholder="Buscar nome, marca, código ou código de barras" aria-label="Buscar no catálogo"><select class="sel" id="ctD" aria-label="Corredor"></select><select class="sel" id="ctT" aria-label="Tipo"></select></div>
    <div class="chips" id="ctF" role="group" aria-label="Filtros"></div><div class="ct-l" id="ctL"></div><div class="chips" id="ctM" style="justify-content:center"></div>`;
    let t = 0; $('ctQ').oninput = () => { clearTimeout(t); t = setTimeout(() => { st.q = $('ctQ').value.trim(); n = PASSO; abertoId = ''; listar(); }, 120); };
    $('ctD').onchange = () => { st.dep = $('ctD').value; st.tipo = ''; n = PASSO; desenhar(); }; $('ctT').onchange = () => { st.tipo = $('ctT').value; n = PASSO; listar(); };
    $('ctArq').onchange = e => { const a = e.target.files[0]; e.target.value = ''; if (a) lerArquivo(a); };
    $('ctF').onclick = e => { const b = e.target.closest('[data-f]'); if (b) { st.f = b.dataset.f; n = PASSO; desenhar(); } };
    $('ctM').onclick = e => { if (e.target.closest('button')) { n += PASSO; listar(); } };
    $('ctL').onclick = clique; $('ctL').onchange = mudou;
  }
  function desenhar() {
    if (!montado) montar();
    const itens = F.reduce((a, f) => a + f.s.length, 0), loc = D.local();
    $('ctSub').innerHTML = `${F.length.toLocaleString('pt-BR')} produtos e ${itens.toLocaleString('pt-BR')} itens na ${NOME[L]}. Inventário de ${gerado ? esc(new Date(gerado).toLocaleDateString('pt-BR')) : '—'}.${loc ? ' <b>Usando a planilha importada neste navegador.</b> <button type="button" class="btn sm" id="ctVolta">Voltar ao catálogo publicado</button>' : ''}`;
    if ($('ctVolta')) $('ctVolta').onclick = async () => { await D.voltarPublicado(); toast('De volta ao catálogo publicado.', 'ok'); recarregar(); };
    const c = {}; F.forEach(f => { const d = M.TIPOS[f.t].depto; c[d] = (c[d] || 0) + 1; c['t' + f.t] = (c['t' + f.t] || 0) + 1; });
    $('ctD').innerHTML = '<option value="">Todos os corredores</option>' + M.DEPTOS.filter(d => c[d.id]).map(d => `<option value="${d.id}"${d.id === st.dep ? ' selected' : ''}>${esc(d.nome)} (${c[d.id]})</option>`).join('');
    $('ctT').innerHTML = '<option value="">Todos os tipos</option>' + Object.keys(M.TIPOS).filter(t => c['t' + t] && (!st.dep || M.TIPOS[t].depto === st.dep)).map(t => `<option value="${t}"${t === st.tipo ? ' selected' : ''}>${esc(M.TIPOS[t].nome)} (${c['t' + t]})</option>`).join('');
    $('ctF').innerHTML = Object.keys(FIL).map(k => { const q = k === 'todos' ? F.length : F.filter(FIL[k][1]).length; return `<button type="button" class="chip" data-f="${k}" aria-pressed="${st.f === k}">${FIL[k][0]} <span class="cnt">${q}</span></button>`; }).join('');
    listar();
  }
  const faixa = f => { const v = f.s.filter(s => !s.oc && s[1] > 0).map(s => s[1]); return v.length ? [Math.min(...v), Math.max(...v)] : null; };
  const icone = f => f.img ? `<img src="${esc(f.img)}" alt="">` : ICONE(M.TIPOS[f.t].icone, M.HEX[f.c] || '');
  function listar() {
    let l = st.q ? BUSCA.buscar(IDX, st.q).map(x => x.f) : F; l = l.filter(f => (!st.dep || M.TIPOS[f.t].depto === st.dep) && (!st.tipo || f.t === st.tipo) && FIL[st.f][1](f)); lista = l;
    $('ctL').innerHTML = l.slice(0, n).map(linha).join('') || '<div class="empty"><h3>Nada encontrado</h3><p>Troque a busca ou os filtros.</p></div>';
    $('ctM').innerHTML = l.length > n ? `<button type="button" class="btn">Mostrar mais (${(l.length - n).toLocaleString('pt-BR')} restantes)</button>` : '';
  }
  function linha(f) {
    const x = faixa(f), sp = f.s.filter(s => !s.oc && !(s[1] > 0)).length, ab = abertoId === f.i, t = [];
    if (f.oc) t.push('<i>Oculto</i>'); if (f.top) t.push('<i class="g">Mais pedido</i>'); if (f.s.some(s => s.de)) t.push('<i class="g">Oferta</i>'); const e = f.s.filter(s => s.esg).length; if (e) t.push(`<i class="r">${e === f.s.length ? 'Esgotado' : e + ' esgotado' + (e > 1 ? 's' : '')}</i>`); if (sp && x) t.push(`<i class="a">${sp} sem preço</i>`);
    return `<article class="ct${f.oc ? ' oc' : ''}" data-i="${f.i}"><button type="button" class="ct-h" data-ab aria-expanded="${ab}"><span class="ct-i">${icone(f)}</span><span class="ct-n"><b>${esc(f.n)}</b><small>${esc(M.TIPOS[f.t].nome)}${f.s.length > 1 ? ' · ' + f.s.length + ' opções' : ' · cód. ' + esc(f.s[0][0])}</small></span><span class="ct-t">${t.join('')}</span>${x ? `<span class="ct-p">${x[0] !== x[1] ? '<small>a partir de</small>' : ''}${brl(x[0])}</span>` : '<span class="ct-p sp">Sem preço</span>'}</button>${ab ? editor(f) : ''}</article>`;
  }
  const opTipos = f => ['multclean', 'multseg'].map(l => `<optgroup label="${NOME[l]}">` + M.DEPTOS.filter(d => d.loja === l).map(d => Object.keys(M.TIPOS).filter(t => M.TIPOS[t].depto === d.id && t !== 'interno').map(t => `<option value="${t}"${t === f.t ? ' selected' : ''}>${esc(d.curto)} › ${esc(M.TIPOS[t].nome)}</option>`).join('')).join('') + '</optgroup>').join('');
  function editor(f) {
    return `<div class="ct-e"><div class="ct-f"><label>Nome no site<input class="in" type="text" data-c="n" value="${esc(f.n)}" maxlength="120"></label><label>Loja, corredor e tipo<select class="sel" data-c="t">${opTipos(f)}</select></label></div>
    <label class="ct-tx">Explicação para o cliente <small>(se ficar vazio, aparece um texto padrão do tipo)</small><textarea class="in" data-c="tx" rows="2" maxlength="400" placeholder="Para que serve, como usar, o que vem na embalagem…">${esc(f.tx || '')}</textarea></label>
    <div class="ct-w"><table class="ct-tb"><thead><tr><th>${f.s.length > 1 ? 'Opção' : 'Item'}</th><th>Preço</th><th>Preço antes da oferta</th><th>Esgotado</th><th>Ocultar</th></tr></thead><tbody>${f.s.map(s => `<tr data-s="${esc(s[0])}"><td><b>${esc((s[4] || []).filter(Boolean).join(' · ') || 'Único')}</b><div class="cd0">cód. ${esc(s[0])}${s[2] ? ' · ' + esc(s[2]) : ''}</div></td><td><input type="text" inputmode="decimal" data-c="p" value="${s[1] > 0 ? fmtNum(s[1]) : ''}" placeholder="0,00" aria-label="Preço"></td><td><input type="text" inputmode="decimal" data-c="d" value="${s.de ? fmtNum(s.de) : ''}" placeholder="—" aria-label="Preço antes da oferta"></td><td><input type="checkbox" data-c="e"${s.esg ? ' checked' : ''} aria-label="Esgotado"></td><td><input type="checkbox" data-c="o"${s.oc ? ' checked' : ''} aria-label="Ocultar"></td></tr>`).join('')}</tbody></table></div>
    <div class="ct-c"><label><input type="checkbox" data-c="top"${f.top ? ' checked' : ''}> Mostrar em “Mais pedidos”</label><label><input type="checkbox" data-c="oc"${f.oc ? ' checked' : ''}> Ocultar do site</label></div>
    <div class="ct-ft"><span class="ct-i">${icone(f)}</span><label class="btn sm" style="cursor:pointer">Enviar foto<input type="file" accept="image/*" data-c="foto" hidden></label>${aj().f[f.i] && aj().f[f.i].img ? '<button type="button" class="btn sm" data-sf>Tirar foto</button>' : ''}<button type="button" class="btn sm ghost" data-des>Desfazer ajustes deste produto</button></div></div>`;
  }
  function gravar(fn, msg) { const a = aj(); fn(a); ['s', 'f'].forEach(k => Object.keys(a[k]).forEach(i => { const o = a[k][i]; Object.keys(o).forEach(c => { if (o[c] === undefined || o[c] === false || o[c] === '') delete o[c]; }); if (!Object.keys(o).length) delete a[k][i]; })); if (!D.salvarAjustes(a)) { toast('Não coube no armazenamento do navegador. Use fotos menores ou menos fotos.', 'er'); return false; } $('ctSt').textContent = 'Salvo ✓'; if (msg) toast(msg, 'ok'); return true; }
  function clique(e) {
    const c = e.target.closest('.ct'); if (!c) return; const f = F.find(x => x.i === c.dataset.i);
    if (e.target.closest('[data-ab]')) { abertoId = abertoId === f.i ? '' : f.i; listar(); return; }
    if (e.target.closest('[data-des]')) { if (gravar(a => { delete a.f[f.i]; f.s.forEach(s => delete a.s[s[0]]); }, 'Ajustes desfeitos.')) recarregar(); }
    if (e.target.closest('[data-sf]')) { if (gravar(a => { if (a.f[f.i]) a.f[f.i].img = ''; }, 'Foto removida.')) recarregar(); }
  }
  async function mudou(e) {
    const el = e.target.closest('[data-c]'); if (!el) return; const c = el.closest('.ct'), f = F.find(x => x.i === c.dataset.i), k = el.dataset.c, tr = el.closest('[data-s]'), id = tr && tr.dataset.s;
    if (tr) {
      const s = f.s.find(x => x[0] === id), A = a => a.s[id] = a.s[id] || {};
      if (k === 'p') { const v = parseNum(el.value); if (el.value.trim() && !(v > 0)) { toast('Preço inválido.', 'er'); return; } if (!gravar(a => { A(a).p = v > 0 && v !== s.p0 ? v : undefined; }, v > 0 ? 'Preço salvo.' : 'Voltou ao preço do Saurus.')) return; }
      else if (k === 'd') { const v = parseNum(el.value); if (v && v <= s[1]) { toast('O preço antes da oferta precisa ser maior que o preço atual.', 'er'); return; } if (!gravar(a => { A(a).d = v || undefined; }, v ? 'Oferta criada.' : 'Oferta retirada.')) return; }
      else if (!gravar(a => { A(a)[k] = el.checked; }, k === 'e' ? (el.checked ? 'Marcado como esgotado.' : 'Voltou a vender.') : el.checked ? 'Item oculto.' : 'Item visível.')) return;
    } else {
      const A = a => a.f[f.i] = a.f[f.i] || {};
      if (k === 'n') { const v = el.value.trim(); if (!gravar(a => { A(a).n = v && v !== f.n0 ? v : undefined; }, 'Nome salvo.')) return; }
      else if (k === 'tx') { if (!gravar(a => { A(a).tx = el.value.trim() || undefined; }, 'Explicação salva.')) return; }
      else if (k === 't') { const v = el.value; if (!gravar(a => { A(a).t = v !== f.t0 ? v : undefined; }, M.lojaDoTipo(v) !== L ? 'Produto levado para a ' + NOME[M.lojaDoTipo(v)] + '.' : 'Tipo salvo.')) return; }
      else if (k === 'foto') { const g = el.files[0]; if (!g) return; let u; try { u = await reduzir(g); } catch (x) { toast('Não consegui ler esta imagem.', 'er'); return; } if (!gravar(a => { A(a).img = u; }, 'Foto salva.')) return; }
      else if (!gravar(a => { A(a)[k] = el.checked; }, k === 'top' ? 'Vitrine atualizada.' : el.checked ? 'Produto oculto.' : 'Produto visível.')) return;
    }
    recarregar();
  }
  const reduzir = g => new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(g); i.onload = () => { const k = Math.min(1, 480 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/webp', 0.8)); }; i.onerror = no; i.src = u; });

  /* ---------- planilha ---------- */
  const xlsx = () => window.XLSX ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = D.raiz + 'comum/xlsx.full.min.js'; s.onload = ok; s.onerror = () => no(new Error('O leitor de Excel não carregou.')); document.head.appendChild(s); });
  async function lerArquivo(a) {
    const R = $('impR'); R.innerHTML = '<p class="save-st">Lendo a planilha…</p>';
    try {
      await xlsx(); const b = new Uint8Array(await a.arrayBuffer()), w = XLSX.read(b, { type: 'array' }), ls = XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]], { header: 1, raw: true, defval: '' });
      // planilha de conferência preenchida: aplica as correções como ajustes
      if ((ls[0] || []).some(c => /corrigir tipo/i.test(c))) {
        const c = M.lerCorrecoes(ls), ks = Object.keys(c); if (!ks.length) { R.innerHTML = '<p>Nenhuma correção preenchida nas colunas “Corrigir tipo”, “Corrigir nome” e “Ocultar”.</p>'; return; }
        const pub = {}; for (const l of D.LOJAS) (await D.ler(l)).itens.forEach(f => f.s.forEach(s => { pub[s[0]] = f.i; }));
        if (gravar(x => ks.forEach(i => { const f = pub[i]; if (!f) return; if (c[i].tipo) (x.f[f] = x.f[f] || {}).t = c[i].tipo; if (c[i].nome) (x.f[f] = x.f[f] || {}).n = c[i].nome; if (c[i].ocultar) (x.s[i] = x.s[i] || {}).o = true; }), ks.length + ' correções aplicadas.')) { R.innerHTML = `<p><b>${ks.length} correções aplicadas</b> nas duas lojas.</p>`; recarregar(); } return;
      }
      const itens = M.lerPlanilha(ls), r = M.montar(itens), antes = {}, dep = {};
      for (const l of D.LOJAS) (await D.ler(l)).itens.forEach(f => f.s.forEach(s => { antes[s[0]] = [s[1], f.n + (s[4] ? ' · ' + s[4].filter(Boolean).join(' · ') : '')]; }));
      D.LOJAS.forEach(l => r.lojas[l].forEach(f => f.s.forEach(s => { dep[s[0]] = [s[1], f.n + (s[4] ? ' · ' + s[4].filter(Boolean).join(' · ') : ''), l]; })));
      const novos = Object.keys(dep).filter(i => !antes[i]), sai = Object.keys(antes).filter(i => !dep[i]), mud = Object.keys(dep).filter(i => antes[i] && antes[i][0] !== dep[i][0]);
      plano = { r, quando: new Date().toISOString() }; const q = r.rel, cont = l => r.lojas[l].reduce((x, f) => x + f.s.length, 0);
      const parcial = itens.length < Object.keys(antes).length * 0.6;
      R.innerHTML = `<p style="margin:0 0 10px"><b>${esc(a.name)}</b> · ${q.lidos.toLocaleString('pt-BR')} linhas lidas</p>
      ${parcial ? `<p class="avz" style="margin:0 0 10px"><b>Atenção:</b> esta planilha tem bem menos itens que o catálogo atual (${Object.keys(antes).length.toLocaleString('pt-BR')}). O Saurus às vezes exporta só 500 linhas. Se aplicar, ${sai.length.toLocaleString('pt-BR')} itens saem do site.</p>` : ''}
      <div class="im-r"><span><b>${cont('multclean').toLocaleString('pt-BR')}</b>itens na MultClean</span><span><b>${cont('multseg').toLocaleString('pt-BR')}</b>itens na MultSeg</span><span class="g"><b>${novos.length}</b>${novos.length === 1 ? 'novo' : 'novos'}</span><span><b>${sai.length}</b>${sai.length === 1 ? 'sai' : 'saem'} do site</span><span><b>${mud.length}</b>com preço diferente</span><span class="a"><b>${q.semPreco}</b>sem preço</span><span class="a"><b>${q.duplicados.length}</b>repetidos (fora do site)</span><span><b>${q.desativados}</b>desativados</span>${q.aClassificar.length ? `<span class="a"><b>${q.aClassificar.length}</b>sem tipo definido</span>` : ''}${q.precoSuspeito.length ? `<span class="a"><b>${q.precoSuspeito.length}</b>com preço para conferir</span>` : ''}</div>
      ${mud.length || novos.length ? `<div class="im-d" style="margin-top:12px"><table>${mud.slice(0, 60).map(i => `<tr><td>${esc(dep[i][1])}</td><td>${antes[i][0] ? brl(antes[i][0]) : 'sem preço'} → ${dep[i][0] ? brl(dep[i][0]) : 'sem preço'}</td></tr>`).join('')}${novos.slice(0, 60).map(i => `<tr><td>${esc(dep[i][1])}</td><td>novo · ${NOME[dep[i][2]]}</td></tr>`).join('')}</table></div>` : ''}
      <div class="chips" style="margin-top:14px"><button type="button" class="btn pri" id="imOk">Aplicar nas duas lojas</button><button type="button" class="btn" id="imCf">Baixar conferência (Excel)</button><button type="button" class="btn" id="imDl">Baixar arquivos do site</button><button type="button" class="btn ghost" id="imNo">Cancelar</button></div><p style="margin:10px 0 0;font-size:13px;color:var(--muted)">Nesta prévia, “Aplicar” vale só neste navegador. Para todos os clientes, os arquivos do site precisam ser publicados. A conferência tem custo: não envie para clientes.</p>`;
      $('imNo').onclick = () => { plano = null; R.innerHTML = ''; };
      $('imOk').onclick = async () => { const d = {}; D.LOJAS.forEach(l => { d[l] = M.arquivo(l, plano.r.lojas[l], plano.quando); }); try { await D.guardar(d); } catch (x) { toast('Este navegador não deixou guardar a planilha.', 'er'); return; } R.innerHTML = ''; plano = null; toast('Inventário aplicado nas duas lojas.', 'ok'); recarregar(); };
      $('imCf').onclick = () => { const o = XLSX.write(M.conferencia(XLSX, plano.r), { type: 'array', bookType: 'xlsx', compression: true }); download('conferencia-inventario-' + todayStr() + '.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', o); };
      $('imDl').onclick = () => { D.LOJAS.forEach((l, i) => setTimeout(() => download(l + '.json', 'application/json', JSON.stringify(M.arquivo(l, plano.r.lojas[l], plano.quando))), i * 400)); toast('Dois arquivos: coloque em grupomult/dados e publique.', 'ok'); };
    } catch (e) { console.error(e); R.innerHTML = `<p class="avz"><b>Não consegui usar esta planilha.</b> ${esc(e.message)}</p>`; }
  }
  return { mostrar() { visivel = true; if (!montado) montar(); if (F.length) desenhar(); else { $('ctL').innerHTML = '<div class="empty"><p>Carregando o inventário…</p></div>'; recarregar(); } }, recarregar };
};
