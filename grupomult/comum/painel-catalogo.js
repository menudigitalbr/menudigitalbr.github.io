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
  const FIL = { todos: ['Todos', () => true], semp: ['Sem preço', f => !f.oc && f.s.some(s => !s.oc && !(s[1] > 0))], ofe: ['Em oferta', f => f.s.some(s => s.de)], top: ['Mais pedidos', f => f.top], esg: ['Esgotados', f => f.s.some(s => s.esg)], oc: ['Ocultos', f => f.oc || f.s.some(s => s.oc)], aj: ['Editados', mexido] };

  async function recarregar() {
    try {
      const l = await D.carregar(L, true); F = l; gerado = l.gerado; IDX = BUSCA.indexar(F); const m = {}; F.forEach(f => f.s.forEach(s => { m[s[0]] = { f, s }; })); P.aoCarregar(m);
      if (visivel) desenhar();
    } catch (e) { console.error(e); if (visivel) alvo.innerHTML = '<div class="empty"><h3>Os produtos não carregaram</h3><p>Confira a internet e abra esta tela de novo.</p></div>'; }
  }
  function montar() {
    montado = true;
    alvo.innerHTML = `<div class="sec-head"><div><h2>Produtos</h2><p>Edite preços, fotos e descrições. As alterações são salvas automaticamente.</p></div><span class="save-st" id="ctSt"></span></div>
    <div class="ct-bar"><input class="in" type="search" id="ctQ" placeholder="Buscar por nome, marca ou código" aria-label="Buscar produto"><select class="sel" id="ctD" aria-label="Categoria"></select><select class="sel" id="ctT" aria-label="Tipo"></select></div>
    <div class="chips" id="ctF" role="group" aria-label="Filtros"></div><div class="ct-l" id="ctL"></div><div class="chips" id="ctM" style="justify-content:center"></div>
    <details class="box mdet" id="impBox"><summary>Atualizar todos os produtos pela planilha do Saurus</summary><p style="margin:0">Atualiza as duas lojas. Você revisa as alterações antes de confirmar.</p>
      <div class="chips"><label class="btn pri" for="ctArq" style="cursor:pointer">Selecionar planilha</label><input type="file" id="ctArq" accept=".xlsx,.xls,.csv" hidden></div><div id="impR"></div></details><p class="dica" id="ctSub"></p>`;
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
    $('ctSub').innerHTML = `${F.length.toLocaleString('pt-BR')} produtos na ${NOME[L]}, contando tamanhos e cores são ${itens.toLocaleString('pt-BR')}. Lista do Saurus de ${gerado ? esc(new Date(gerado).toLocaleDateString('pt-BR')) : '—'}.${loc ? ' <b>Usando a planilha importada neste aparelho.</b> <button type="button" class="btn sm" id="ctVolta">Restaurar catálogo publicado</button>' : ''}`;
    if ($('ctVolta')) $('ctVolta').onclick = async () => { await D.voltarPublicado(); toast('Catálogo publicado restaurado.', 'ok'); recarregar(); };
    const c = {}; F.forEach(f => { const d = M.TIPOS[f.t].depto; c[d] = (c[d] || 0) + 1; c['t' + f.t] = (c['t' + f.t] || 0) + 1; });
    $('ctD').innerHTML = '<option value="">Todas as categorias</option>' + M.DEPTOS.filter(d => c[d.id]).map(d => `<option value="${d.id}"${d.id === st.dep ? ' selected' : ''}>${esc(d.nome)} (${c[d.id]})</option>`).join('');
    $('ctT').innerHTML = '<option value="">Todos os tipos</option>' + Object.keys(M.TIPOS).filter(t => c['t' + t] && (!st.dep || M.TIPOS[t].depto === st.dep)).map(t => `<option value="${t}"${t === st.tipo ? ' selected' : ''}>${esc(M.TIPOS[t].nome)} (${c['t' + t]})</option>`).join('');
    $('ctF').innerHTML = Object.keys(FIL).map(k => { const q = k === 'todos' ? F.length : F.filter(FIL[k][1]).length; return !q && k !== 'todos' && st.f !== k ? '' : `<button type="button" class="chip" data-f="${k}" aria-pressed="${st.f === k}">${FIL[k][0]} <span class="cnt">${q}</span></button>`; }).join('');
    listar();
  }
  const faixa = f => { const v = f.s.filter(s => !s.oc && s[1] > 0).map(s => s[1]); return v.length ? [Math.min(...v), Math.max(...v)] : null; };
  const icone = f => f.img ? `<img src="${esc(f.img)}" alt="">` : ICONE(M.TIPOS[f.t].icone, M.HEX[f.c] || '');
  function listar() {
    let l = st.q ? BUSCA.buscar(IDX, st.q).map(x => x.f) : F; l = l.filter(f => (!st.dep || M.TIPOS[f.t].depto === st.dep) && (!st.tipo || f.t === st.tipo) && FIL[st.f][1](f)); lista = l;
    $('ctL').innerHTML = l.slice(0, n).map(linha).join('') || '<div class="empty"><h3>Nenhum produto encontrado</h3><p>Altere a busca ou os filtros.</p></div>';
    $('ctM').innerHTML = l.length > n ? `<button type="button" class="btn">Carregar mais (${(l.length - n).toLocaleString('pt-BR')} restantes)</button>` : '';
  }
  function linha(f) {
    const x = faixa(f), sp = f.s.filter(s => !s.oc && !(s[1] > 0)).length, ab = abertoId === f.i, t = [];
    if (f.oc) t.push('<i>Oculto</i>'); if (f.top) t.push('<i class="g">Mais pedido</i>'); if (f.s.some(s => s.de)) t.push('<i class="g">Oferta</i>'); const e = f.s.filter(s => s.esg).length; if (e) t.push(`<i class="r">${e === f.s.length ? 'Esgotado' : e + (e > 1 ? ' esgotados' : ' esgotado')}</i>`); if (sp && x) t.push(`<i class="a">${sp} sem preço</i>`);
    return `<article class="ct${f.oc ? ' oc' : ''}" data-i="${f.i}"><button type="button" class="ct-h" data-ab aria-expanded="${ab}"><span class="ct-i">${icone(f)}</span><span class="ct-n"><b>${esc(f.n)}</b><small>${esc(M.TIPOS[f.t].nome)}${f.s.length > 1 ? ' · ' + f.s.length + ' opções' : ' · cód. ' + esc(f.s[0][0])}</small></span><span class="ct-t">${t.join('')}</span>${x ? `<span class="ct-p">${x[0] !== x[1] ? '<small>a partir de</small>' : ''}${brl(x[0])}</span>` : '<span class="ct-p sp">Sem preço</span>'}<em class="ct-a">${ab ? 'Fechar' : 'Editar'}</em></button>${ab ? editor(f) : ''}</article>`;
  }
  const opTipos = f => ['multclean', 'multseg'].map(l => `<optgroup label="${NOME[l]}">` + M.DEPTOS.filter(d => d.loja === l).map(d => Object.keys(M.TIPOS).filter(t => M.TIPOS[t].depto === d.id && t !== 'interno').map(t => `<option value="${t}"${t === f.t ? ' selected' : ''}>${esc(d.curto)} › ${esc(M.TIPOS[t].nome)}</option>`).join('')).join('') + '</optgroup>').join('');
  function editor(f) {
    return `<div class="ct-e"><div class="ct-f"><label>Nome do produto<input class="in" type="text" data-c="n" value="${esc(f.n)}" maxlength="120"></label><label>Categoria<select class="sel" data-c="t">${opTipos(f)}</select></label></div>
    <label class="ct-tx">Descrição <small>(opcional; em branco, o site usa um texto padrão)</small><textarea class="in" data-c="tx" rows="2" maxlength="400" placeholder="Para que serve, como usar, o que vem na embalagem…">${esc(f.tx || '')}</textarea></label>
    <div class="ct-w"><table class="ct-tb"><thead><tr><th>${f.s.length > 1 ? 'Opção' : 'Produto'}</th><th>Preço</th><th>Preço original (oferta)</th><th>Esgotado</th><th>Ocultar</th></tr></thead><tbody>${f.s.map(s => `<tr data-s="${esc(s[0])}"><td data-l=""><b>${esc((s[4] || []).filter(Boolean).join(' · ') || 'Único')}</b><div class="cd0">cód. ${esc(s[0])}${s[2] ? ' · ' + esc(s[2]) : ''}</div></td><td data-l="Preço"><input type="text" inputmode="decimal" data-c="p" value="${s[1] > 0 ? fmtNum(s[1]) : ''}" placeholder="0,00" aria-label="Preço"></td><td data-l="Preço original (oferta)"><input type="text" inputmode="decimal" data-c="d" value="${s.de ? fmtNum(s.de) : ''}" placeholder="—" aria-label="Preço original, antes da oferta"></td><td data-l="Esgotado"><input type="checkbox" data-c="e"${s.esg ? ' checked' : ''} aria-label="Esgotado"></td><td data-l="Ocultar"><input type="checkbox" data-c="o"${s.oc ? ' checked' : ''} aria-label="Ocultar"></td></tr>`).join('')}</tbody></table></div>
    <div class="ct-c"><label><input type="checkbox" data-c="top"${f.top ? ' checked' : ''}> Destacar em “Mais pedidos”</label><label><input type="checkbox" data-c="oc"${f.oc ? ' checked' : ''}> Ocultar produto</label></div>
    <div class="ct-ft"><span class="ct-i">${icone(f)}</span><label class="btn sm" style="cursor:pointer">Adicionar foto<input type="file" accept="image/*" data-c="foto" hidden></label>${aj().f[f.i] && aj().f[f.i].img ? '<button type="button" class="btn sm" data-sf><svg class="lix" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>Remover foto</button>' : ''}${mexido(f) ? '<button type="button" class="btn sm" data-des>Descartar alterações</button>' : ''}</div></div>`;
  }
  function gravar(fn, msg) { const a = aj(); fn(a); ['s', 'f'].forEach(k => Object.keys(a[k]).forEach(i => { const o = a[k][i]; Object.keys(o).forEach(c => { if (o[c] === undefined || o[c] === false || o[c] === '') delete o[c]; }); if (!Object.keys(o).length) delete a[k][i]; })); if (!D.salvarAjustes(a)) { toast('A memória deste aparelho encheu. Use menos fotos.', 'er'); return false; } $('ctSt').textContent = 'Salvo ✓'; if (msg) toast(msg, 'ok'); return true; }
  // apaga o que a loja mudou neste produto; diz antes o que vai perder
  const NOMES = { f: { n: 'nome', t: 'categoria', tx: 'descrição', img: 'foto', top: 'destaque', oc: 'produto oculto', vis: 'produto visível no site' }, s: { p: 'preço', d: 'oferta', e: 'esgotado', o: 'opção oculta' } };
  async function desfazer(f) {
    const a0 = aj(), l = new Set(); Object.keys(a0.f[f.i] || {}).forEach(k => l.add(NOMES.f[k])); f.s.forEach(s => Object.keys(a0.s[s[0]] || {}).forEach(k => l.add(NOMES.s[k])));
    if (!(await P.pergunta({ t: 'Descartar alterações?', p: 'O produto volta aos dados do Saurus. Serão descartados: ' + [...l].filter(Boolean).join(', ') + '.', sim: 'Descartar', perigo: 1 }))) return;
    if (gravar(a => { delete a.f[f.i]; f.s.forEach(s => delete a.s[s[0]]); }, 'Alterações descartadas.')) recarregar();
  }
  function clique(e) {
    const c = e.target.closest('.ct'); if (!c) return; const f = F.find(x => x.i === c.dataset.i);
    if (e.target.closest('[data-ab]')) { abertoId = abertoId === f.i ? '' : f.i; listar(); return; }
    if (e.target.closest('[data-des]')) desfazer(f);
    if (e.target.closest('[data-sf]')) { if (gravar(a => { if (a.f[f.i]) a.f[f.i].img = ''; }, 'Foto removida.')) recarregar(); }
  }
  async function mudou(e) {
    const el = e.target.closest('[data-c]'); if (!el) return; const c = el.closest('.ct'), f = F.find(x => x.i === c.dataset.i), k = el.dataset.c, tr = el.closest('[data-s]'), id = tr && tr.dataset.s;
    if (tr) {
      const s = f.s.find(x => x[0] === id), A = a => a.s[id] = a.s[id] || {};
      if (k === 'p') { const v = parseNum(el.value); if (el.value.trim() && !(v > 0)) { toast('Preço inválido. Ex.: 12,50', 'er'); return; } if (!gravar(a => { A(a).p = v > 0 && v !== s.p0 ? v : undefined; }, v > 0 ? 'Preço salvo.' : 'Voltou ao preço do Saurus.')) return; }
      else if (k === 'd') { const v = parseNum(el.value); if (v && v <= s[1]) { toast('O preço original precisa ser maior que o preço atual.', 'er'); return; } if (!gravar(a => { A(a).d = v || undefined; }, v ? 'Oferta criada.' : 'Oferta removida.')) return; }
      else if (!gravar(a => { A(a)[k] = el.checked; }, k === 'e' ? (el.checked ? 'Marcado como esgotado.' : 'Disponível para venda.') : el.checked ? 'Oculto no site.' : 'Visível no site.')) return;
    } else {
      const A = a => a.f[f.i] = a.f[f.i] || {};
      if (k === 'n') { const v = el.value.trim(); if (!gravar(a => { A(a).n = v && v !== f.n0 ? v : undefined; }, 'Nome salvo.')) return; }
      else if (k === 'tx') { if (!gravar(a => { A(a).tx = el.value.trim() || undefined; }, 'Descrição salva.')) return; }
      else if (k === 't') { const v = el.value; if (!gravar(a => { A(a).t = v !== f.t0 ? v : undefined; }, M.lojaDoTipo(v) !== L ? 'Produto levado para a ' + NOME[M.lojaDoTipo(v)] + '.' : 'Categoria salva.')) return; }
      else if (k === 'foto') { const g = el.files[0]; if (!g) return; let u; try { u = await reduzir(g); } catch (x) { toast('Não consegui ler esta imagem.', 'er'); return; } if (!gravar(a => { A(a).img = u; }, 'Foto salva.')) return; }
      else if (!gravar(a => { if (k === 'oc' && f.fora) { A(a).oc = undefined; A(a).vis = !el.checked; } else A(a)[k] = el.checked; }, k === 'top' ? 'Destaque atualizado.' : el.checked ? 'Oculto no site.' : 'Visível no site.')) return;
    }
    recarregar();
  }
  const reduzir = g => new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(g); i.onload = () => { const k = Math.min(1, 480 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/webp', 0.8)); }; i.onerror = no; i.src = u; });

  /* ---------- planilha ---------- */
  const xlsx = () => window.XLSX ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = D.raiz + 'comum/xlsx.full.min.js'; s.onload = ok; s.onerror = () => no(new Error('O leitor de Excel não carregou.')); document.head.appendChild(s); });
  async function lerArquivo(a) {
    const R = $('impR'); $('impBox').open = true; R.innerHTML = '<p class="save-st">Lendo a planilha…</p>';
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
      ${parcial ? `<p class="avz" style="margin:0 0 10px"><b>Atenção:</b> esta planilha tem bem menos produtos que o site (${Object.keys(antes).length.toLocaleString('pt-BR')}). O Saurus às vezes entrega só 500 linhas. Se confirmar, ${sai.length.toLocaleString('pt-BR')} produtos saem do site.</p>` : ''}
      <div class="im-r"><span><b>${cont('multclean').toLocaleString('pt-BR')}</b>na MultClean</span><span><b>${cont('multseg').toLocaleString('pt-BR')}</b>na MultSeg</span><span class="g"><b>${novos.length}</b>${novos.length === 1 ? 'novo' : 'novos'}</span><span><b>${sai.length}</b>${sai.length === 1 ? 'sai' : 'saem'} do site</span><span><b>${mud.length}</b>com preço diferente</span><span class="a"><b>${q.semPreco}</b>sem preço</span><span class="a"><b>${q.duplicados.length}</b>repetidos, ficam fora</span><span><b>${q.desativados}</b>desligados no Saurus</span>${q.aClassificar.length ? `<span class="a"><b>${q.aClassificar.length}</b>sem categoria definida</span>` : ''}${q.precoSuspeito.length ? `<span class="a"><b>${q.precoSuspeito.length}</b>com preço para conferir</span>` : ''}</div>
      ${mud.length || novos.length ? `<div class="im-d" style="margin-top:12px"><table>${mud.slice(0, 60).map(i => `<tr><td>${esc(dep[i][1])}</td><td>${antes[i][0] ? brl(antes[i][0]) : 'sem preço'} → ${dep[i][0] ? brl(dep[i][0]) : 'sem preço'}</td></tr>`).join('')}${novos.slice(0, 60).map(i => `<tr><td>${esc(dep[i][1])}</td><td>novo · ${NOME[dep[i][2]]}</td></tr>`).join('')}</table></div>` : ''}
      <div class="chips" style="margin-top:14px"><button type="button" class="btn pri" id="imOk">Confirmar e atualizar as duas lojas</button><button type="button" class="btn" id="imNo">Cancelar</button></div><details class="mdet" style="margin-top:10px"><summary>Opções avançadas</summary><div class="chips"><button type="button" class="btn sm" id="imCf">Baixar conferência (Excel)</button><button type="button" class="btn sm" id="imDl">Baixar arquivos do site</button></div><p class="dica">A conferência contém preços de custo: uso interno.</p></details><p style="margin:10px 0 0;font-size:13px;color:var(--muted)">Prévia: a atualização vale só neste aparelho. Para aparecer para os clientes, o técnico precisa publicar.</p>`;
      $('imNo').onclick = () => { plano = null; R.innerHTML = ''; };
      $('imOk').onclick = async () => { const d = {}; D.LOJAS.forEach(l => { d[l] = M.arquivo(l, plano.r.lojas[l], plano.quando); }); try { await D.guardar(d); } catch (x) { toast('Não deu para guardar a planilha neste aparelho.', 'er'); return; } R.innerHTML = ''; plano = null; toast('Produtos atualizados nas duas lojas.', 'ok'); recarregar(); };
      $('imCf').onclick = () => { const o = XLSX.write(M.conferencia(XLSX, plano.r), { type: 'array', bookType: 'xlsx', compression: true }); download('conferencia-inventario-' + todayStr() + '.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', o); };
      $('imDl').onclick = () => { D.LOJAS.forEach((l, i) => setTimeout(() => download(l + '.json', 'application/json', JSON.stringify(M.arquivo(l, plano.r.lojas[l], plano.quando))), i * 400)); toast('Dois arquivos: coloque em grupomult/dados e publique.', 'ok'); };
    } catch (e) { console.error(e); R.innerHTML = `<p class="avz"><b>Não consegui usar esta planilha.</b> ${esc(e.message)}</p>`; }
  }
  return { mostrar() { visivel = true; if (!montado) montar(); if (F.length) desenhar(); else { $('ctL').innerHTML = '<div class="empty"><p>Carregando os produtos…</p></div>'; recarregar(); } }, recarregar };
};
