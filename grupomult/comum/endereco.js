/* Grupo Mult · Endereço padronizado (29/12/2026)
   Campos separados (CEP, cidade, bairro, rua, número, complemento), bairro escolhido em lista e escrita arrumada sozinha.
   BAIRROS: anexo do Decreto nº 51.371, de 24/01/2025 (Diário Oficial de Anápolis), sem as etapas repetidas, mais alguns nomes usados nos CEPs da cidade.
   A taxa de cada bairro fica no config.js e em Ajustes > Taxa de entrega por bairro. Bairro sem taxa = a loja confirma o frete. */
window.ENDERECO = (function () {
  const BAIRROS = `Adriana Parque;Alto da Bela Vista;Alvorada;Anápolis City;Andracel Center;Anexo Antônio Fernandes;Anexo Bom Sucesso;Anexo Frei Eustáquio;Anexo Itamaraty;Anexo Maracanãzinho;Antônio Fernandes;Bairro de Lourdes;Bandeiras;Batista;Boa Vista;Bom Sucesso;Calixto Abrão;Calixtolândia;Campos Elísios;Centro;Chácaras Americanas;Chácaras Atibaias;Chácaras Boa Esperança;Chácaras Boa Vista;Chácaras Colorado;Chácaras Extremas;Chácaras Jonas Duarte;Chácaras Mansões Planalto;Chácaras Miranópolis;Chácaras Recreio Anicuns;Chácaras São Jorge;Chácaras Vale das Antas;Chácaras Vale das Laranjeiras;Chão Goiano;Cidade da Promissão;Cidade Jardim;Cidade Universitária;Condomínio Alphaville;Condomínio Belas Artes;Condomínio Terras Alpha;Condomínio Vale dos Pássaros;Condomínio Villa-Lobos;Conjunto Filostro Machado;Conjunto Jamaica IAPC;Conjunto Nova Aliança;Conjunto Raul Balduino;Conjunto Vila Feliz;Conjunto Vila União;Conjunto Villa Verde;DAIA;Distrito de Goialândia;Distrito de Interlândia;Distrito de Joanápolis;Distrito de Souzânia;Dom Pedro II;Eldorado;Estância Itamaraty;Estância Vale das Brisas;Estância Vale Verde;Estância Vila Rica;Frei Eustáquio;Gran Ville;Granja Santo Antônio;Ipiranga Atlético Clube;Itamaraty;Jardim Alexandrina;Jardim Alvorada;Jardim América;Jardim Ana Cláudia;Jardim Ana Paula;Jardim Anapolino;Jardim Arco Verde;Jardim Bandeirante;Jardim Bela Vista;Jardim Bom Clima;Jardim Brasiliana;Jardim Calixto;Jardim das Américas;Jardim das Oliveiras;Jardim das Primaveras;Jardim Dianna;Jardim dos Ipês;Jardim Eldorado;Jardim Esperança;Jardim Europa;Jardim Flor de Liz;Jardim Goiano;Jardim Gonçalves;Jardim Guanabara;Jardim Ibirapuera;Jardim Itália;Jardim Lusitano;Jardim Nações Unidas;Jardim Nova Glória;Jardim Novo Horizonte;Jardim Novo Mundo;Jardim Oriental;Jardim Palmares;Jardim Panorama;Jardim Petrópolis;Jardim Planalto;Jardim Progresso;Jardim Promissão;Jardim Samambaia;Jardim Santa Cecília;Jardim Santana;Jardim São Jorge;Jardim São Paulo;Jardim Silveira;Jardim Suíço;Jardim Tesouro;Jardim Vera Cruz;Jibran El Hadj;JK Nova Capital;JK Oeste;Jóquei Clube;Jundiaí;Lapa;Las Palmas;Manoel Domingos;Maracanã;Maracanãzinho;Morada Nova;Nossa Senhora Aparecida;Nova Alexandrina;Novo Jundiaí;Novo Paraíso;Olhos d'Água;Paraíso;Parque Brasília;Parque Calixtópolis;Parque das Nações;Parque das Primaveras;Parque dos Eucaliptos;Parque dos Pirineus;Parque Iracema;Parque Lua de Mel;Parque Michel;Parque Residencial Ander;Parque Residencial das Flores;Parque Residencial Jandaia;Parque São Conrado;Parque São Jerônimo;Parque São João;Polocentro;Privê Lírios do Campo;Recanto do Sol;Residencial Aldeia dos Sonhos;Residencial Alfredo Abrão;Residencial América;Residencial Ana Carolina;Residencial Anaville;Residencial Araguaia;Residencial Araújo Ville;Residencial Arco-Íris;Residencial Ayrton Senna;Residencial Bela Vista;Residencial Boa Esperança;Residencial Buritis;Residencial Centenário;Residencial Cerejeiras;Residencial Cidade Industrial;Residencial Copacabana;Residencial das Palmeiras;Residencial das Rosas;Residencial do Cerrado;Residencial Dom Emanuel;Residencial Dom Felipe;Residencial Dr. Neto;Residencial Ebenezer;Residencial Flamboyant;Residencial Flor do Cerrado;Residencial Florença;Residencial Gaudi;Residencial Geovanni Braga;Residencial Girassol;Residencial Idelfonso Limírio;Residencial Ipanema;Residencial Itatiaia;Residencial Itororó;Residencial Jardins do Lago;Residencial Leblon;Residencial Marla Cristina;Residencial Miguel Jorge;Residencial Mônica Braga;Residencial Monte Sinai;Residencial Morumbi;Residencial Novo Mundo;Residencial Paris;Residencial Portal do Cerrado;Residencial Reny Cury;Residencial Rio Jordão;Residencial Roses Garden;Residencial Santa Cruz;Residencial Santo Expedito;Residencial São Cristóvão;Residencial São Vicente;Residencial Shangrilá;Residencial Summerville;Residencial Sun Flower;Residencial Tangará;Residencial Terezinha Braga;Residencial Vale do Sol;Residencial Vale dos Pirineus;Residencial Valência;Residencial Veneza;Residencial Verona;Residencial Victor Braga;Residencial Villa Bella;Residencial Virgínia Corrêa;Reverendo Archibald;Santo André;Santo Antônio;Santos Dumont;São Carlos;São João;São Joaquim;São José;São Lourenço;São Marcos;São Sebastião;Setor Aeroporto;Setor Bougainville;Setor Escala;Setor Industrial Munir Calixto;Setor Jandaia;Setor Lago dos Buritis;Setor Pedro Ludovico;Setor Santa Clara;Setor Santo Antônio;Setor Sul;Setor Sul Jamil Miguel;Setor Tropical;Sítio de Recreio Americano do Brasil;Sítio de Recreio Denize;Sítio de Recreio Jardim Anápolis;Sítio de Recreio Jardim Boa Vista;Sítio de Recreio Jardim Peixoto;Sítio de Recreio Mansões;Sítio de Recreio Rincão;Vila Brasil;Vila Celina;Vila Corumbá;Vila Dom Bosco;Vila Dona Maria;Vila dos Oficiais;Vila dos Sargentos;Vila Esperança;Vila Fabril;Vila Falluh;Vila Ferreira;Vila Formosa;Vila Goiás;Vila Góis;Vila Guarani;Vila Harmonia;Vila Industrial;Vila Industrial Jundiaí;Vila Jacinto;Vila Jaiara;Vila Jaiara Leste;Vila Jaiara Norte;Vila João Luiz de Oliveira;Vila João XXIII;Vila Jussara;Vila Lourdes;Vila Mariana;Vila Martins;Vila Miguel Jorge;Vila Milmar;Vila Moreira;Vila Norte;Vila Nossa Senhora da Abadia;Vila Nossa Senhora dos Anjos;Vila Nova Jaiara;Vila Odete;Vila Operária;Vila Popular;Vila Rica;Vila Santa Helena;Vila Santa Isabel;Vila Santa Maria;Vila Santa Maria de Nazaré;Vila Santa Rita;Vila Santa Rosa;Vila Santa Terezinha;Vila Santana;Vila São João;Vila São Joaquim;Vila São Jorge;Vila São José;Vila São Vicente;Vila Sul;Vila Tocantins;Vila União;Vila Vera Cruz;Viviam Parque`.split(';');
  // longe da cidade: a loja sempre confirma o frete, mesmo em compra acima do valor da entrega grátis
  const LONGE = /^distrito de /i, NAO = 'Não encontrei meu bairro', UFS = 'AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');
  const semAc = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’.]/g, '').replace(/\s+/g, ' ').trim();
  // "jayara" e "jaiara", "bairro jundiai" e "jundiaí" são o mesmo nome
  const chave = s => semAc(s).replace(/y/g, 'i').replace(/z/g, 's').replace(/^(bairro|setor) (de |da |do |das |dos )?(?=central$|centro$|jundiai$|batista$|lourdes$|maracana)/, '').replace(/^central$/, 'centro');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // lista do config.js ([nome, taxa]) + bairros que faltam, sem taxa. As faixas antigas ("Outro bairro, até 5 km") saem
  function completar(l) { const c = (l || []).filter(b => b && b[0] && !/^outro bairro/i.test(b[0])), t = new Set(c.map(b => chave(b[0]))); return c.concat(BAIRROS.filter(b => !t.has(chave(b))).map(b => [b, null])); }
  const acha = (l, n) => (l || []).find(b => chave(b[0]) === chave(n));

  /* ---------- escrita ---------- */
  const MIN = /^(de|da|do|das|dos|e|em|na|no)$/, SIG = /^(ii|iii|iv|vi|vii|viii|ix|xi|xii|xiii|xxiii|jk|br|go|daia|bl|s\/a|s\/n)$/;
  function nome(s) {
    s = String(s || '').replace(/\s+/g, ' ').replace(/\s+,/g, ',').trim(); const um = s === s.toUpperCase() || s === s.toLowerCase();
    return s.split(' ').map((w, i) => { const l = w.toLowerCase(); if (SIG.test(l)) return w.toUpperCase(); if (i && MIN.test(l)) return l; const x = um ? l : w; return x.replace(/^([("']?)(\p{L})/u, (z, a, b) => a + b.toUpperCase()).replace(/([-/])(\p{L})/gu, (z, a, b) => a + (um ? b.toUpperCase() : b)); }).join(' ');
  }
  // nome de pessoa em letra normal; nome de empresa em maiúsculas fica como a pessoa escreveu
  const pessoa = s => { s = String(s || '').replace(/\s+/g, ' ').trim(); return /\b(ltda|s\/?a|me|epp|eireli|mei)\b\.?$/i.test(s) || (s === s.toUpperCase() && s.split(' ').length < 2) ? s : nome(s); };
  const TIPO = [[/^(av|aven|avenida)\b\.?\s*/i, 'Av. '], [/^r\b\.?\s+/i, 'Rua '], [/^(al|alam)\b\.?\s+/i, 'Alameda '], [/^(tv|trav)\b\.?\s+/i, 'Travessa '], [/^rod\b\.?\s+/i, 'Rodovia '], [/^(pc|pça|pca|praca)\b\.?\s+/i, 'Praça ']];
  const rua = s => { s = nome(s).replace(/[,\s]+$/, ''); for (const [r, t] of TIPO) if (r.test(s)) { s = t + s.replace(r, ''); break; } return s; };
  const cpl = s => nome(s).replace(/\b(quadra|qda|qd|q)\b\.?\s*(?=[\dA-Z]+\b)/gi, 'Qd. ').replace(/\b(lote|lt)\b\.?\s*(?=[\dA-Z]+\b)/gi, 'Lt. ').replace(/\b(apartamento|apto|ap)\b\.?\s*(?=\d)/gi, 'Apto. ').replace(/\b(sl|sala)\b\.?\s*(?=\d)/gi, 'Sala ').replace(/([^,\s])\s+(?=Lt\. )/g, '$1, ').replace(/[,\s]+$/, '');
  const num = s => { s = String(s || '').trim(); return /^s\s*[\/.]?\s*n\.?[ºo]?$/i.test(s) ? 'S/N' : s.toUpperCase().replace(/^N[º°O.]*\s*(?=\d)/, '').replace(/\s+/g, ' ').replace(/^KM\s*/, 'Km '); };
  // "Rua 10, 200, sala 2" -> partes; aceita endereço guardado antes desta versão
  function partes(t) { const m = /^(.+?)\s*,\s*(?:n[º°o.]*\s*)?(\d{1,6}\s?[A-Za-z]?|km\s?\d+|s\s*\/?\s*n)\s*(?:[,·-]\s*(.*))?$/i.exec(String(t || '').trim()); return m ? { rua: rua(m[1]), num: num(m[2]), cpl: cpl(m[3] || '') } : { rua: rua(t), num: '', cpl: '' }; }
  const junta = e => [e.rua, e.num, e.cpl].filter(Boolean).join(', ');
  const cepFmt = v => { const d = String(v || '').replace(/\D/g, '').slice(0, 8); return d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d; };
  // cidades mais comuns nas entregas, para sair com acento
  const CID = ['Goiânia', 'Aparecida de Goiânia', 'Brasília', 'Luziânia', 'Goianésia', 'Goianápolis', 'Nerópolis', 'Abadiânia', 'Alexânia', 'Pirenópolis', 'Jaraguá', 'Leopoldo de Bulhões', 'Silvânia', 'Corumbá de Goiás', 'Teresópolis de Goiás', 'Ouro Verde de Goiás', 'Petrolina de Goiás', 'Senador Canedo', 'Trindade', 'Itauçu', 'Inhumas', 'Uberlândia'];
  const cidade = s => /^anapolis$/.test(semAc(s)) ? 'Anápolis' : CID.find(c => semAc(c) === semAc(s)) || nome(s);
  const ehAna = c => semAc(c) === 'anapolis';

  /* ---------- campos ----------
     el: onde os campos entram. p = começo dos ids. O.cidade / O.cep = mostra esses campos. O.ids = ids próprios.
     O.lista() = [[bairro, taxa]]; O.rotulo(b) = texto à direita do bairro; O.muda() = chamado a cada mudança */
  function campos(el, p, O) {
    O = O || {}; const id = k => (O.ids || {})[k] || p + k, $ = k => document.getElementById(id(k)), lista = O.lista || (() => BAIRROS.map(b => [b]));
    el.innerHTML = '<div class="edz">' + (O.cep ? `<div class="edc"><div><label for="${id('Cep')}">CEP</label><input id="${id('Cep')}" inputmode="numeric" maxlength="9" autocomplete="off" placeholder="75000-000"></div></div>` : '') +
      (O.cidade ? `<div class="edm"><div><label for="${id('Cid')}">Cidade</label><input id="${id('Cid')}" maxlength="40" autocomplete="off" value="Anápolis"></div><div><label for="${id('Uf')}">Estado</label><select id="${id('Uf')}">${UFS.map(u => `<option${u === 'GO' ? ' selected' : ''}>${u}</option>`).join('')}</select></div></div>` : '') +
      `<label for="${id('Bai')}">Bairro</label><div class="edb"><input id="${id('Bai')}" role="combobox" aria-expanded="false" aria-controls="${id('BaL')}" aria-autocomplete="list" maxlength="45" autocomplete="off" autocapitalize="words" placeholder="Digite e escolha na lista"><ul id="${id('BaL')}" role="listbox" aria-label="Bairros" hidden></ul></div>` +
      `<div id="${id('OuW')}" hidden><label for="${id('Out')}">Qual é o bairro?</label><input id="${id('Out')}" maxlength="45" autocomplete="off" placeholder="Nome do bairro">${O.rotulo ? '<p class="fine">A loja confirma o frete com você antes de cobrar.</p>' : ''}</div>` +
      `<label for="${id('Rua')}">Rua ou avenida</label><input id="${id('Rua')}" maxlength="80" autocomplete="off" placeholder="Ex.: Av. Brasil">` +
      `<div class="edn"><div><label for="${id('Num')}">Número</label><input id="${id('Num')}" maxlength="8" autocomplete="off" placeholder="Ex.: 420"></div><label class="eds"><input type="checkbox" id="${id('Sn')}"><span>Sem número</span></label></div>` +
      `<label for="${id('Cpl')}">Complemento <small id="${id('CpO')}">(opcional)</small></label><input id="${id('Cpl')}" maxlength="60" autocomplete="off" placeholder="Ex.: Qd. 10, Lt. 5, sala 2"></div>`;
    const I = $('Bai'), L = $('BaL'), muda = () => O.muda && O.muda(); let sel = '', at = -1;
    const ana = () => !O.cidade || ehAna($('Cid').value);
    const fecha = () => { L.hidden = true; at = -1; I.setAttribute('aria-expanded', 'false'); I.removeAttribute('aria-activedescendant'); };
    function abre() {
      if (!ana()) return fecha(); const q = sel && I.value === sel ? '' : chave(I.value), t = q.split(' ').filter(Boolean);
      const l = lista().map(b => [b, chave(b[0])]).filter(x => t.every(w => x[1].includes(w))).sort((a, b) => (q ? (b[1].startsWith(q) - a[1].startsWith(q)) : 0) || a[0][0].localeCompare(b[0][0], 'pt-BR'));
      L.innerHTML = l.map(([b], i) => `<li role="option" id="${id('BaL')}-${i}" data-b="${esc(b[0])}" aria-selected="${b[0] === sel}"><span>${esc(b[0])}</span>${O.rotulo ? '<small>' + esc(O.rotulo(b)) + '</small>' : ''}</li>`).join('') + `<li role="option" id="${id('BaL')}-n" class="edx" data-n="1" aria-selected="${sel === NAO}"><span>${NAO}</span></li>`;
      L.hidden = false; at = -1; I.setAttribute('aria-expanded', 'true'); const s = L.querySelector('[aria-selected=true]'); L.scrollTop = s ? s.offsetTop - 60 : 0;
    }
    function poe(n, quieto) { sel = n; I.value = n; $('OuW').hidden = n !== NAO; fecha(); I.classList.remove('ruim'); const e = I.parentNode.querySelector('.ef'); if (e) e.remove(); if (O.sel) O.sel(n); if (!quieto) muda(); }
    I.addEventListener('focus', () => { abre(); if (sel) I.select(); }); I.addEventListener('click', () => { if (L.hidden) abre(); });
    I.addEventListener('input', () => { if (sel) { sel = ''; $('OuW').hidden = true; if (O.sel) O.sel(''); muda(); } abre(); });
    I.addEventListener('blur', () => setTimeout(() => { if (document.activeElement === I) return; fecha(); fixa(); }, 120));
    // escreveu o nome inteiro sem tocar na lista: vale do mesmo jeito
    function fixa() { if (!ana()) { I.value = nome(I.value); return; } if (sel) return; const b = I.value.trim() && acha(lista(), I.value); if (b) poe(b[0]); }
    L.addEventListener('mousedown', e => e.preventDefault());
    L.addEventListener('click', e => { const li = e.target.closest('li'); if (!li) return; poe(li.dataset.n ? NAO : li.dataset.b); if (li.dataset.n) $('Out').focus(); else if (!$('Rua').value) $('Rua').focus(); });
    I.addEventListener('keydown', e => {
      const l = [...L.children]; if (e.key === 'Escape' && !L.hidden) { e.stopPropagation(); return fecha(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (L.hidden) return abre(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length; l.forEach((x, i) => x.classList.toggle('on', i === at)); l[at].scrollIntoView({ block: 'nearest' }); I.setAttribute('aria-activedescendant', l[at].id); }
      if (e.key === 'Enter' && !L.hidden) { e.preventDefault(); const x = l[at] || (l.length === 2 ? l[0] : null); if (x) x.click(); }
    });
    if (O.cep) $('Cep').addEventListener('input', () => { $('Cep').value = cepFmt($('Cep').value); muda(); });
    const cidUI = () => { const a = ana(); I.placeholder = a ? 'Digite e escolha na lista' : 'Nome do bairro'; if (!a) { sel = ''; $('OuW').hidden = true; if (I.value === NAO) I.value = ''; fecha(); } };
    if (O.cidade) { $('Cid').addEventListener('input', () => { cidUI(); muda(); }); $('Cid').addEventListener('change', () => { $('Cid').value = cidade($('Cid').value); cidUI(); fixa(); muda(); }); $('Uf').addEventListener('change', muda); }
    // número escrito junto com a rua vai para o campo dele
    function arruma() { if (!$('Num').value.trim() && !$('Sn').checked) { const q = partes($('Rua').value); if (q.num) { $('Rua').value = q.rua; if (q.num === 'S/N') { $('Sn').checked = true; snUI(); } else $('Num').value = q.num; if (q.cpl && !$('Cpl').value.trim()) $('Cpl').value = q.cpl; } } $('Rua').value = rua($('Rua').value); $('Num').value = num($('Num').value); $('Cpl').value = cpl($('Cpl').value); $('Out').value = nome($('Out').value); }
    const snUI = () => { const s = $('Sn').checked; $('Num').disabled = s; $('Num').value = s ? 'S/N' : $('Num').value === 'S/N' ? '' : $('Num').value; $('CpO').textContent = s ? '(quadra e lote)' : '(opcional)'; };
    $('Sn').addEventListener('change', () => { snUI(); muda(); if ($('Sn').checked) $('Cpl').focus(); else $('Num').focus(); });
    ['Rua', 'Num', 'Cpl', 'Out'].forEach(k => $(k).addEventListener('change', () => { if (k === 'Num' && num($('Num').value) === 'S/N') { $('Sn').checked = true; snUI(); } arruma(); muda(); })); $('Out').addEventListener('input', muda);
    const api = {
      id, ana,
      get() { return { cep: O.cep ? $('Cep').value.trim() : '', cidade: O.cidade ? $('Cid').value.trim() + ' - ' + $('Uf').value : '', bairro: !ana() ? nome(I.value) : sel === NAO ? nome($('Out').value) : sel, outro: ana() && sel === NAO, rua: $('Rua').value.trim(), num: $('Num').value.trim(), cpl: $('Cpl').value.trim() }; },
      texto: () => junta(api.get()),
      // e: { cep, cidade 'X - GO', bairro, rua, num, cpl } ou { end: 'Rua 1, 20, sala 2' }
      set(e) {
        e = e || {}; const q = e.rua != null ? e : Object.assign(partes(e.end), { bairro: e.bairro, cep: e.cep, cidade: e.cidade });
        if (O.cep) $('Cep').value = cepFmt(q.cep); if (O.cidade) { const m = /^(.*?)\s*[-\/,]\s*([A-Za-z]{2})$/.exec(String(q.cidade || 'Anápolis - GO').trim()), c = m ? m[1] : String(q.cidade || ''); $('Cid').value = cidade(c); if (m && UFS.includes(m[2].toUpperCase())) $('Uf').value = m[2].toUpperCase(); }
        cidUI(); $('Rua').value = q.rua || ''; $('Sn').checked = q.num === 'S/N'; $('Num').value = q.num || ''; snUI(); $('Cpl').value = q.cpl || ''; $('Out').value = '';
        const b = q.bairro || ''; if (!ana()) { sel = ''; I.value = nome(b); } else { const a = b && acha(lista(), b); if (a) poe(a[0], 1); else if (b) { poe(NAO, 1); $('Out').value = nome(b); } else poe('', 1); }
        muda();
      },
      escolhe: poe,
      // primeiro dado que falta: [aviso, id do campo] ou null
      falta() {
        arruma(); fixa(); const v = k => $(k).value.trim(), e = api.get();
        if (O.cep) { const d = v('Cep').replace(/\D/g, ''); if (d.length !== 8) return ['Informe o CEP, com 8 números.', id('Cep')]; if (O.cidade && ana() && !/^75[01]/.test(d)) return ['Este CEP não é de Anápolis. Confira o CEP ou a cidade.', id('Cep')]; }
        if (O.cidade && v('Cid').length < 3) return ['Informe a cidade.', id('Cid')];
        if (ana() && !sel) return [I.value.trim() ? 'Toque no seu bairro na lista. Se ele não aparecer, escolha “' + NAO + '”.' : 'Escolha o bairro.', id('Bai')];
        if (e.bairro.length < 2) return ['Informe o nome do bairro.', e.outro ? id('Out') : id('Bai')];
        if (v('Rua').length < 3) return ['Informe a rua ou avenida.', id('Rua')];
        if (!v('Num')) return ['Informe o número ou marque “Sem número”.', id('Num')];
        if (!/^(\d{1,6}( ?[A-Z])?|S\/N|Km \d+([,.]\d+)?)$/.test(v('Num'))) return ['Informe só o número. O resto vai no complemento.', id('Num')];
        if (v('Num') === 'S/N' && v('Cpl').length < 2) return ['Sem número: informe a quadra e o lote.', id('Cpl')];
        return null;
      }
    };
    cidUI(); return api;
  }
  return { BAIRROS, LONGE, NAO, completar, acha, chave, nome, pessoa, rua, cpl, num, partes, junta, cepFmt, ehAna, campos };
})();
