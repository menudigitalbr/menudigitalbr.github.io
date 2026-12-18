// Estado da loja vindo do painel (preço, preço antigo, esgotado, oculto, pausa, frete grátis) e avaliações.
// Aplica no config antes de montar a página; se o banco demorar mais de 2,5 s, usa a última cópia salva no aparelho.
(function(){
  var C=window.CARDAPIO,L=C.loja||{},SB=L.supabase||{},K='premium-'+C.id+'-estado',done=false,ANT={};
  function prep(){C.telas.forEach(function(t){if(!t.palavra)t.palavra=String(t.nome||'').toUpperCase().slice(0,12);
    t.itens.forEach(function(x){x.id=x.id||x.img;if(!x.opcoes&&t.opcoes)x.opcoes=t.opcoes;if(!x.opcoes||!x.opcoes.length)delete x.opcoes;if(!x.selo)delete x.selo;if(x.antecedencia!=null&&ANT[x.id]==null)ANT[x.id]=x.antecedencia})})}
  prep();
  function aplicar(E){
    // Cardápio editado no painel: substitui o do arquivo de configuração (preservando antecedência do config.js)
    if(E&&Array.isArray(E.telas)&&E.telas.length){C.telas=JSON.parse(JSON.stringify(E.telas));prep();
      C.telas.forEach(function(t){t.itens.forEach(function(x){if(x.antecedencia==null&&ANT[x.id]!=null)x.antecedencia=ANT[x.id]})})}
    var it=(E&&E.itens)||{};
    C.telas.forEach(function(t){t.itens=t.itens.filter(function(x){var o=it[x.id];if(!o)return true;
      if(o.preco!=null)x.preco=+o.preco;x.precoDe=o.preco_de!=null?+o.preco_de:null;x.esgotado=!!o.esgotado;return !o.oculto})});
    C.telas.forEach(function(t){t.itens=t.itens.filter(function(x){return !x.oculto});t.itens.forEach(function(x){if(!(x.precoDe>x.preco))x.precoDe=null})});
    C.telas=C.telas.filter(function(t){return t.itens.length});
    var lj=(E&&E.loja)||{};L.pausada=!!lj.pausada;L.avisoPausa=lj.aviso||'';
    if(lj.frete_gratis!=null&&L.entrega)L.entrega.gratisAcima=+lj.frete_gratis;
    L.aval=(E&&E.aval)||null}
  function boot(E){if(done)return;done=true;aplicar(E);if(window.BOOT)window.BOOT();else window.ESTADO_OK=true}
  var cache=null;try{cache=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
  var fb=function(){boot(cache&&cache.E)},t=setTimeout(fb,2500);
  try{fetch(SB.url+'/rest/v1/rpc/cardapio_estado',{method:'POST',headers:{apikey:SB.chave,'Content-Type':'application/json'},body:JSON.stringify({p_loja:C.id})})
    .then(function(r){return r.ok?r.json():null}).then(function(E){clearTimeout(t);
      if(E&&E.itens){try{localStorage.setItem(K,JSON.stringify({E:E,em:Date.now()}))}catch(e){}boot(E)}else fb()})
    .catch(function(){clearTimeout(t);fb()})}catch(e){clearTimeout(t);fb()}
})();

window.BOOT=function(){
const CFG=window.CARDAPIO,CO=CFG.cores;
// Pedidos de teste vão para o Renato (config.whatsapp).
const PHONE=String(CFG.whatsapp).replace(/\D/g,'');
// Nome da doceria pelo link (?loja=Nome). Só texto: sem caracteres de controle, até 40 letras, sempre via textContent.
const LOJA_URL=(()=>{let s='';try{s=new URLSearchParams(location.search).get('loja')||''}catch(e){}
  s=s.replace(/[\u0000-\u001F\u007F-\u009F\u00AD\u200B-\u200F\u2028-\u202E\u2060-\u206F\uFEFF<>]/g,'').replace(/\s+/g,' ').trim();if(s&&!/\s/.test(s))s=s.replace(/[-_]+/g,' ').trim();if(s&&s===s.toLocaleLowerCase('pt-BR')){const sm=new Set(['de','da','do','das','dos','e','em','com','na','no']);s=s.split(' ').map((w,i)=>i&&sm.has(w)?w:w.charAt(0).toLocaleUpperCase('pt-BR')+w.slice(1)).join(' ')}
  const c=Array.from(s);if(c.length<=40)return s;const t=c.slice(0,40).join('');return (t.slice(0,t.lastIndexOf(' '))||t).trim()})();
const LOJA=LOJA_URL||CFG.nome;
const fill=(t)=>String(t).split('{loja}').join(LOJA);
// Troque para true quando as imagens do Nano Banana estiverem em img/ (nomes do arquivo de prompts).
const USAR_IMAGENS=true;

const ING={};
const PROD={};
const IMG=f=>/^https:\/\//.test(f)?f:'img/'+f+'.webp?v='+(CFG.v||1);
const SRC=(k,file)=>USAR_IMAGENS&&file?IMG(file):PROD[k];

const brl=v=>'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const C=bg=>({bg,deep:CO.destaque,ink:CO.tinta,soft:CO.suave,gold:CO.titulo});
const scr=(id,name,word,list)=>{const min=Math.min(...list.map(x=>x[1]));return {id,name,word,c:C(list[0][3]),bgOf:sel=>list[sel.d||0][3],
  desc:sel=>{const x=list[sel.d||0],k=t=>t.replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();return !x[4]?x[0]:k(x[4]).startsWith(k(x[0]))?x[4]:x[0]+': '+x[4]},
  file:sel=>list[sel.d||0][2],ings:()=>[],
  chips:list.length>1?[list.length+' opções','a partir de '+brl(min)]:[brl(min)],from:min,fromL:list.length>1?'a partir de':'por',
  groups:()=>[{k:'d',lbl:'Escolha',cols:2,opts:list.map(x=>[x[5]||x[0],(x[6]?x[6]+' · ':'')+brl(x[1]),x[7],x[9]])}],
  note:()=>'',price:sel=>list[sel.d||0][1]+optSum(list[sel.d||0][9],sel),det:sel=>name+(list[sel.d||0][6]?' '+list[sel.d||0][6]:'')+optDet(list[sel.d||0][9],sel),pid:sel=>(list[sel.d||0][9]||{}).id||'',nm:sel=>list[sel.d||0][0],ant:sel=>list[sel.d||0][8]||0}};
const ALL=CFG.telas.map(t=>Object.assign(scr(t.id,t.nome,t.palavra,t.itens.map(x=>[x.nome,x.preco,x.img,x.fundo,x.desc||'',x.rotulo||x.nome,x.tam||'',!!x.destaque,x.antecedencia||0,x])),t.escala?{w:t.escala}:{}));
// cores, faixas onduladas e textos
(()=>{const r=document.documentElement.style,set=(k,v)=>v&&r.setProperty(k,v);
  set('--cream',CO.creme);set('--choc',CO.chocolate);set('--acc',CO.acento);set('--ttl',CO.tituloVitrine||CO.destaque);set('--line',CO.tinta+'33');
  const u=s=>'url("data:image/svg+xml,'+encodeURIComponent(s)+'")',dot=CO.bolinha||CO.acento;
  const top=c=>u(`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='56'><path d='M0 56V32A30 22 0 0 1 60 32V56Z' fill='${c}'/><path d='M10 36A21 14 0 0 1 50 36' fill='none' stroke='#5a3214' stroke-opacity='.35' stroke-width='2' stroke-linecap='round'/><circle cx='0' cy='31' r='4.5' fill='${dot}'/><circle cx='60' cy='31' r='4.5' fill='${dot}'/></svg>`);
  const back=c=>u(`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='56'><path d='M0 56V24A30 20 0 0 1 60 24V56Z' fill='${c}' opacity='.55'/></svg>`);
  set('--rufA',top(CO.creme));set('--rufB',back(CO.creme));set('--rufC',top(CO.chocolate));set('--rufD',back(CO.chocolate));
  const T=CFG.textos,tx=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v||''};
  document.title=LOJA+' · Cardápio';
  tx('lgN',LOJA);tx('lgS',LOJA_URL?CFG.subtituloLoja:CFG.subtitulo);document.getElementById('logo').setAttribute('aria-label',LOJA);
  const pr=document.getElementById('proto');pr.textContent='';(LOJA_URL?T.avisoLoja:T.aviso).forEach((l,i)=>{if(i)pr.appendChild(document.createElement('br'));pr.appendChild(document.createTextNode(fill(l)))});
  tx('vtx',T.vitrine);tx('fr',T.frase);tx('frs',T.fraseSub);tx('ftB',T.rodape);tx('ftN',LOJA);tx('ftS',LOJA_URL?'':CFG.subtitulo);
  const rg=document.getElementById('rg');(CFG.regras||[]).forEach(([h,p])=>{const a=document.createElement('article'),H=document.createElement('h3'),P=document.createElement('p');H.textContent=h;P.textContent=p;a.append(H,P);rg.appendChild(a)});
})();
const P=ALL;
const N=P.length,NN=String(N).padStart(2,'0');
const SLOTS=[[14,22,.15,-18,1.4],[86,18,.12,22,1.1],[8,62,.13,10,1.6,'blur'],[92,58,.15,-12,1.3],[24,86,.11,30,.9],[78,88,.14,-25,1.5,'front'],[50,6,.09,12,.7,'blur'],[32,12,.08,-8,.8],[68,10,.1,18,1],[88,38,.09,-30,1.2]];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cur=0,sel={s:[]},qty=1,busy=false,cart=[],okT=0;
try{cart=JSON.parse(localStorage.getItem('demo-'+CFG.id+'-cart')||'[]');if(!Array.isArray(cart))cart=[]}catch(e){}
const save=()=>{try{localStorage.setItem('demo-'+CFG.id+'-cart',JSON.stringify(cart))}catch(e){}};
const fn=(v,d)=>typeof v==='function'?v(d===undefined?sel:d):v;
const minQ=p=>fn(p.min)||1,stepQ=p=>fn(p.step)||1;
const fileOf=(p,s)=>fn(p.file,s||{s:[]}),imgOf=(p,s)=>fn(p.img,s||{s:[]});
const unitP=(base,tiers,q)=>{let v=base;(tiers||[]).forEach(([m,x])=>{if(q>=m)v=x});return v};
const LIM=6;let all=false;

function scene(p){
  const alt=p.nm?p.nm(sel):p.name;
  const its=(fn(p.ings)||[]).map((f,i)=>{const s=SLOTS[i%SLOTS.length];return `<div class="it ${s[5]||''}" data-z="${s[4]}" style="left:${s[0]}%;top:${s[1]}%;--s:clamp(30px,${s[2]*100}vmin,${s[2]*900}px);--r:${s[3]}deg"><img src="img/${f}.webp" alt="" style="--d:${4+i%4}s"></div>`}).join('');
  return its+`<div class="prod" style="--w:${p.w||1}"><img src="${SRC(imgOf(p,sel),fileOf(p,sel))}" alt="${esc(alt)}"></div>`;
}
function paint(p,s){const r=document.documentElement.style;for(const k in p.c)r.setProperty('--'+k,p.c[k]);if(p.bgOf)r.setProperty('--bg',p.bgOf(s||{s:[]}))}
function groups(){
  const p=P[cur];
  $('groups').innerHTML=p.groups(sel).map(g=>{
    if(g.sab){const full=sel.s.length>=g.max,many=g.opts.length>LIM;
      const vis=g.opts.map((o,i)=>i).filter(i=>all||!many||i<LIM||sel.s.includes(i));
      const more=many?`<button class="more" data-all="1">${all?'ver menos':'ver todos (+'+(g.opts.length-vis.length)+')'}</button>`:'';
      return `<div class="lbl">${esc(g.lbl)}<em id="sabc">${sel.s.length?'':'escolha'}</em></div><div class="sab" data-g="s" data-max="${g.max}">${vis.map(i=>{const o=g.opts[i],on=sel.s.includes(i);return `<button aria-pressed="${on}" data-i="${i}" ${!on&&full&&g.max>1?'disabled':''}>${esc(o[0])}</button>`}).join('')}${more}</div>`}
    return `<div class="lbl">${esc(g.lbl)}</div><div class="seg" style="--cols:${g.cols}" data-g="${g.k}">${g.opts.map((o,i)=>`<button aria-pressed="${i===(sel[g.k]||0)}" data-i="${i}"${o[3]&&o[3].esgotado?' class="so"':''}>${o[3]&&o[3].esgotado?'<i class="hot so">Esgotado</i>':o[3]&&o[3].selo?'<i class="hot nw">'+esc(o[3].selo)+'</i>':o[2]?'<i class="hot">Mais pedido</i>':''}${esc(o[0])}<small class="price">${o[3]&&o[3].precoDe?'<s>'+esc(brl(o[3].precoDe))+'</s> ':''}${esc(o[1])}</small></button>`).join('')}</div>`;
  }).join('')+optHTML()+`<p class="note" id="note"></p><ul class="inc" id="inc"></ul>`;
  {const g0=p.groups(sel)[0],o=g0&&g0.opts&&g0.opts[sel.d||0];$('hot').hidden=!(o&&o[2])}
  if(typeof p.desc==='function')$('desc').textContent=p.desc(sel);
  const im=$('scene').querySelector('.prod img'),src=SRC(imgOf(p,sel),fileOf(p,sel)),alt=p.nm?p.nm(sel):p.name;if(im){if(im.getAttribute('src')!==src){im.src=src}im.alt=alt}else{$('scene').innerHTML=scene(p);par()}paint(p,sel);
  sub();
}
function sabDesc(){const p=P[cur],g=p.groups(sel).find(x=>x.sab);if(!g||!sel.s.length)return '';return sel.s.map(i=>g.opts[i][1]).filter(Boolean).join(' · ')}
function ready(){if(!OPT_OK())return false;const g=P[cur].groups(sel).find(x=>x.sab);return !g||sel.s.length>0}
function sub(){
  const p=P[cur],base=p.price(sel),pr=base==null?null:unitP(base,fn(p.tiers),qty);$('qv').textContent=qty;
  const d=sabDesc(),n=p.note?p.note(sel):'';$('note').textContent=[d,n].filter(Boolean).join(' — ');
  const l=p.list?p.list(sel):[];$('inc').innerHTML=l.map(x=>`<li>${esc(x)}</li>`).join('');$('inc').hidden=!l.length;
  const ok=ready();$('add').disabled=!ok;$('addl').textContent=ok?'Adicionar':OPT_MSG();
  $('addp').textContent=pr==null?'a confirmar':brl(pr*qty);
}
function fitLogo(){const l=document.getElementById('logo'),b=document.getElementById('lgN'),bag=document.getElementById('bagBtn'),r=document.documentElement.style;
  const pad=Math.max(16,innerWidth*.04),av=innerWidth-2*pad-bag.offsetWidth-16-(document.getElementById('sbtn')?document.getElementById('sbtn').offsetWidth+8:0);r.setProperty('--lw',av+'px');
  const max=Math.max(40,Math.min(60,innerWidth*.054));b.style.whiteSpace='nowrap';r.setProperty('--lf',max+'px');
  let f=max;if(b.scrollWidth>av)f=Math.max(26,Math.floor(max*av/b.scrollWidth));r.setProperty('--lf',f+'px');
  if(b.scrollWidth>av+1){b.style.whiteSpace='normal';r.setProperty('--lf',Math.max(24,Math.min(f*1.35,max*.8))+'px')}}
function lay(){fitLogo();const r=document.documentElement.style;if(innerWidth>=1080){['--pt','--st','--wt'].forEach(k=>r.removeProperty(k));const w=document.querySelector('.word'),st=document.querySelector('.stage');r.setProperty('--sp',Math.max(0,Math.round(w.offsetTop+w.offsetHeight*.92-parseFloat(getComputedStyle(st).paddingTop)))+'px');return}
  const nav=document.querySelector('.nav'),pr=document.querySelector('.proto'),w=document.querySelector('.word');
  const nh=nav.offsetHeight;r.setProperty('--pt',(nh+2)+'px');const ph=pr.offsetHeight;
  r.setProperty('--wt',(nh+ph+14)+'px');r.setProperty('--st',(nh+ph+14)+'px');r.setProperty('--sp',Math.round(w.offsetHeight*.5)+'px')}
function render(){
  const p=P[cur];
  $('scene').innerHTML=scene(p); $('word').textContent=p.word; document.querySelector('.word').style.setProperty('--n',p.word.length);lay();
  const nn=String(cur+1).padStart(2,'0');
  $('num').textContent=nn+' / '+NN; $('count').textContent=nn+' / '+NN+' · deslize para explorar';
  $('name').textContent=p.name; $('pname').textContent=p.name; $('desc').textContent=fn(p.desc);
  $('chips').innerHTML=(p.chips||[]).map(c=>`<span>${esc(c)}</span>`).join('');
  [...$('thumbs').children].forEach((b,i)=>b.setAttribute('aria-current',i===cur));
  const t=$('thumbs').children[cur];if(t)$('thumbs').scrollTo({left:t.offsetLeft-$('thumbs').clientWidth/2+t.clientWidth/2,behavior:'smooth'});
  groups(); paint(p);
}
let queuedGo=null;
function go(n,dir){
  n=(n+N)%N;
  if(busy){queuedGo=[n,dir];return}
  if(n===cur)return;
  busy=true;queuedGo=null;
  const st=$('stage'); st.style.setProperty('--dir',(dir>0?-1:1)*30+'vw'); st.classList.add('out');
  paint(P[n]);
  setTimeout(()=>{cur=n;sel=selIni(n);all=false;qty=minQ(P[n]);render();st.style.setProperty('--dir',(dir>0?1:-1)*30+'vw');requestAnimationFrame(()=>requestAnimationFrame(()=>{st.classList.remove('out');setTimeout(()=>{busy=false;if(queuedGo){const [qn,qd]=queuedGo;queuedGo=null;if(qn!==cur)go(qn,qd)}},350)}))},320);
}
$('thumbs').innerHTML=P.map((p,i)=>`<button role="tab" aria-label="${esc(p.name)}" data-go="${i}"><span style="--c:${p.c.bg}"><img src="${SRC(imgOf(p),fileOf(p))}" alt=""></span></button>`).join('');
$('grid').innerHTML=P.map((p,i)=>`<button class="card" data-go="${i}" style="--c:${p.c.bg};--k:${p.c.ink}"><span class="pr"><small>${p.fromL||'a partir de'}</small><b class="price">${brl(p.from)}</b></span><img src="${SRC(imgOf(p),fileOf(p))}" alt="" loading="lazy"><span class="nm">${p.word}</span></button>`).join('');
$('mq').innerHTML=Array(2).fill(P.map(p=>`<span>${p.word}</span><span>✦</span>`).join('')).join('');
const TR=[];
const TRI=(()=>{const im=[];CFG.telas.forEach(t=>t.itens.forEach(x=>im.push(x.img)));const r=(CFG.faixa||[]).filter(f=>im.includes(f));im.forEach(f=>{if(r.length<12&&!r.includes(f))r.push(f)});return r})();
const TRD=Object.fromEntries(TRI.map(f=>[f,[1000,1000]]));
// a faixa repete os itens até passar de duas telas, e a cópia de trás fecha o laço sem buraco
(function(){const one=(USAR_IMAGENS?TRI.map(f=>[IMG(f),TRD[f]]):TR.map(k=>[ING[k]||PROD[k],[1,1]])).map(([src,d],i)=>`<img src="${src}" alt="" width="${d[0]}" height="${d[1]}" decoding="async" style="--i:${i}">`).join('');
const t=$('trail'),m=$('mq');
function fit(){let n=1;t.innerHTML=one;while(t.scrollWidth<innerWidth*1.5&&n<8){t.innerHTML+=one;n++}t.innerHTML+=t.innerHTML;
const vm=(m.scrollWidth/2)/30;if(vm>0)t.style.animationDuration=(t.scrollWidth/2)/vm+'s'}
fit();document.fonts&&document.fonts.ready.then(fit);let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;fit()}})})();
if(USAR_IMAGENS){document.body.classList.add('real');$('qimg').src='img/'+(CFG.hero||'hero')+'.webp?v='+(CFG.v||1);$('qimg').hidden=false}
// convite, informações, forma de receber (tudo vem do config.js; nome da loja só como texto)
(()=>{const C=CFG.convite||{},tx=(id,v)=>{const e=$(id);if(e)e.textContent=v||''};
  tx('ptT',fill(LOJA_URL&&C.tituloLoja?C.tituloLoja:C.titulo));tx('ptX',C.texto);tx('ptB',C.botao);
  $('me').href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(fill(LOJA_URL&&C.mensagemLoja?C.mensagemLoja:C.mensagem));
  if(LOJA_URL){const plk=document.querySelector('footer .plk');if(plk)plk.href=((CFG.loja&&CFG.loja.painel)||'painel/')+'?loja='+encodeURIComponent(LOJA_URL)}
  const ig=$('ig');(CFG.infos||[]).forEach(([h,p])=>{const a=document.createElement('article'),hh=document.createElement('h3'),pp=document.createElement('p');hh.textContent=h;pp.textContent=p;a.append(hh,pp);ig.appendChild(a)});
  const I=CFG.instagram||{},ia=$('insta');if(!I.usuario){ia.hidden=true}else{tx('instaU',I.usuario);
    if(/^https:\/\/(www\.)?instagram\.com\//.test(I.url||''))ia.href=I.url;else{ia.setAttribute('role','button');ia.removeAttribute('target');ia.addEventListener('click',e=>{e.preventDefault();const h=$('ihint');h.textContent=I.dica||'';h.hidden=false})}}
  const det=document.querySelector('.rules details'),sum=det&&det.querySelector('summary span');
  if(det&&sum){det.addEventListener('toggle',()=>{sum.textContent=det.open?'fechar':'ver mais'})}
})();

document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.dataset.go!==undefined){const n=+t.dataset.go,fromCard=t.classList.contains('card');go(n,n>cur?1:-1);if(fromCard)scrollTo({top:0,behavior:'smooth'});return}
  if(t.dataset.all!==undefined){all=!all;groups();return}
  const box=t.parentElement;
  if(box&&box.dataset.g&&t.dataset.i!==undefined){
    const g=box.dataset.g,i=+t.dataset.i,p=P[cur];
    if(g==='s'){const max=+box.dataset.max;if(sel.s.includes(i))sel.s=sel.s.filter(x=>x!==i);else if(max===1)sel.s=[i];else if(sel.s.length<max)sel.s.push(i);const mq=minQ(p);if(qty<mq)qty=mq;}
    else{if((sel[g]||0)===i)return;const m0=minQ(p);sel[g]=i;all=false;if(g==='d'){sel.o={};sel.ob=''}(p.reset&&p.reset[g]||[]).forEach(k=>{if(k==='s')sel.s=[];else delete sel[k]});const m1=minQ(p);if(m1!==m0||qty<m1)qty=m1}
    groups();return}
  if(t.dataset.lq!==undefined){const c=cart[+t.dataset.lq];c.q+=(c.step||1)*(+t.dataset.d);if(c.q<(c.min||1))cart.splice(+t.dataset.lq,1);save();bag()}
});
$('prev').onclick=()=>go(cur-1,-1); $('next').onclick=()=>go(cur+1,1);
$('qm').onclick=()=>{const p=P[cur];qty=Math.max(minQ(p),qty-stepQ(p));sub()}; $('qp').onclick=()=>{const p=P[cur];qty=Math.min(600,qty+stepQ(p));sub()};
$('add').onclick=()=>{const p=P[cur];if(!ready())return;
  const name=p.nm?p.nm(sel):p.name,det=p.det(sel),key=p.id+'|'+name+'|'+det,ex=cart.find(c=>c.key===key);
  if(ex)ex.q+=qty;else cart.push({key,name,det,price:p.price(sel),tiers:fn(p.tiers)||null,q:qty,min:minQ(p),step:stepQ(p),unit:fn(p.unit)||'',ant:p.ant?p.ant(sel):0,pid:p.pid(sel),o:sel.o||{},ob:sel.ob||''});save();bag();
  const b=$('add'),at=cur;b.classList.add('ok');$('addl').textContent='Adicionado ✓';clearTimeout(okT);okT=setTimeout(()=>{b.classList.remove('ok');if(cur===at)qty=minQ(p);sub()},1100)};
addEventListener('keydown',e=>{if(e.key==='Escape')close();if($('sheet').classList.contains('on'))return;if(e.target.closest&&e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')go(cur+1,1);if(e.key==='ArrowLeft')go(cur-1,-1)});
let sx=null,sy=0;const stg=$('stage');
stg.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
stg.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)go(cur+(dx<0?1:-1),dx<0?1:-1);sx=null},{passive:true});

let mx=0,my=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;par()});
addEventListener('scroll',()=>{par();document.querySelector('.nav').classList.toggle('small',scrollY>80)},{passive:true});
function par(){const sy=Math.min(scrollY,innerHeight);document.querySelectorAll('.it').forEach(el=>{const z=+el.dataset.z;el.style.setProperty('--px',(mx*40*z)+'px');el.style.setProperty('--py',(my*40*z-sy*.18*z)+'px')})}

function sums(){let t=0,pend=false;cart.forEach(c=>{if(c.price==null)pend=true;else t+=unitP(c.price,c.tiers,c.q)*c.q});return {t,pend}}
function bag(){
  const n=cart.reduce((s,c)=>s+(c.q||0),0),{t,pend}=sums();
  $('bagN').textContent=n;$('barN').textContent=n+(n===1?' item · Ver sacola':' itens · Ver sacola');$('barT').textContent=brl(t);$('tot').textContent=brl(t);$('pend').hidden=!pend;
  $('bar').classList.toggle('on',n>0);
  $('lines').innerHTML=cart.map((c,k)=>`<div class="line"><span class="t">${esc(c.name)}</span><div class="qty"><button data-lq="${k}" data-d="-1" aria-label="Menos">−</button><output>${c.q}</output><button data-lq="${k}" data-d="1" aria-label="Mais">+</button></div><span class="s">${esc(c.det)} · <span class="price">${c.price==null?'valor a confirmar':brl(unitP(c.price,c.tiers,c.q)*c.q)}</span></span></div>`).join('')||'<p class="empty">Sua sacola está vazia.</p>';
  link();
}
// ---------- Cardápio premium: sacola em etapas, cupom, entrega por bairro, agendamento, Pix e acompanhamento ----------
const LJ=CFG.loja||{},SB=LJ.supabase||{},HO=LJ.horario||{},EN=LJ.entrega||{},RT=LJ.retirada||{};
const PK='premium-'+CFG.id;
const ck={st:1,cup:null,rec:'ret',qd:'agora',dia:'',pay:'pix',busy:false};
let ULT=null;try{ULT=JSON.parse(localStorage.getItem(PK+'-ultimo')||'null')}catch(e){}
if(ULT&&(!ULT.id||Date.now()-(ULT.em||0)>2*864e5))ULT=null;
const r2=v=>Math.round(v*100)/100;
const hm=t=>{const [h,m]=String(t).split(':').map(Number);return h*60+(m||0)};
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const hhmm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const DIAS=HO.dias||[0,1,2,3,4,5,6],ABRE=hm(HO.abre||'09:00'),FECHA=hm(HO.fecha||'18:00'),INT=HO.intervalo||30,PREP=HO.preparoMin||40;
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const abertoAgora=()=>DIAS.includes(new Date().getDay())&&!(HO.fechado||[]).includes(ymd(new Date()).slice(5))&&nowMin()>=ABRE&&nowMin()<FECHA-15;
const antMax=()=>cart.reduce((m,c)=>Math.max(m,c.ant||0),0);
const FECH=HO.fechado||[];
function slots(dstr){const d=new Date(dstr+'T12:00');if(!DIAS.includes(d.getDay())||FECH.includes(dstr.slice(5)))return [];const out=[];let ini=ABRE+INT;
  if(dstr===ymd(new Date()))ini=Math.max(ini,Math.ceil((nowMin()+PREP)/INT)*INT);
  for(let m=ini;m<=FECHA-INT;m+=INT)out.push(hhmm(m));return out}
function diasDisp(){const out=[],d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+antMax());
  for(let i=0;i<(HO.diasParaFrente||14)+7&&out.length<(HO.diasParaFrente||14);i++){const s=ymd(d);if(slots(s).length)out.push(s);d.setDate(d.getDate()+1)}return out}
const fdia=s=>{const d=new Date(s+'T12:00');return {w:d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.',''),n:pad(d.getDate()),m:d.toLocaleDateString('pt-BR',{month:'short'}).replace('.',''),l:d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}};
const telD=()=>$('tel').value.replace(/\D/g,'');
function taxaBairro(){const i=$('bai').value;return i===''?null:(EN.bairros||[])[+i][1]}
function calc(){const {t,pend}=sums(),c=ck.cup;let desc=0,taxa=0,frete=false;
  if(c&&t>=(c.minimo||0)){if(c.tipo==='pct')desc=r2(t*c.valor/100);if(c.tipo==='valor')desc=Math.min(t,c.valor);if(c.tipo==='frete')frete=true}
  if(ck.rec==='ent'){const tb=taxaBairro();taxa=tb==null?null:(frete||(GA()>0&&t-desc>=GA())?0:tb)}
  return {sub:t,pend,desc,taxa,frete,total:r2(t-desc+(taxa||0))}}
function sumHTML(id,etapa){const k=calc(),rows=[['Subtotal',brl(k.sub)]];
  if(k.desc)rows.push(['Desconto ('+ck.cup.codigo+')','− '+brl(k.desc),'neg']);
  if(ck.cup&&ck.cup.tipo==='frete'&&k.sub>=(ck.cup.minimo||0))rows.push(['Cupom '+ck.cup.codigo,'entrega grátis','neg']);
  if(etapa===1)rows.push(['Entrega','na próxima etapa']);
  else if(ck.rec==='ent')rows.push(['Entrega'+($('bai').value!==''?' ('+EN.bairros[+$('bai').value][0]+')':''),k.taxa==null?'escolha o bairro':k.taxa===0?'grátis':brl(k.taxa)]);
  else rows.push(['Retirada na loja','grátis']);
  if(etapa===2)rows.push(['Total',brl(k.total)]);
  $(id).innerHTML=rows.map(r=>`<dt>${esc(r[0])}</dt><dd class="${r[2]||''}">${esc(r[1])}</dd>`).join('');return k}
function cupMsg(){const m=$('cpM'),c=ck.cup;if(!c){m.hidden=true;return}const {t}=sums();m.hidden=false;
  if(t<(c.minimo||0)){m.className='cpm no';m.textContent='Cupom '+c.codigo+': vale a partir de '+brl(c.minimo)+'. Faltam '+brl(c.minimo-t)+'.'}
  else{m.className='cpm ok';m.textContent='Cupom '+c.codigo+' aplicado: '+c.texto+'.'}}
// chamado ao fim de bag(): atualiza totais de todas as etapas
function link(){
  cupMsg();const k=sumHTML('sum1',1);$('tot').textContent=brl(k.sub-k.desc);
  extrasLink();
  if(ck.st>=2)sumHTML('sum2',2);if(ck.st===3)resumo();
  if(!cart.length&&ULT){$('bar').classList.add('on');$('barN').textContent='Pedido nº '+ULT.numero+' · acompanhar';$('barT').textContent=brl(ULT.total)}
}
function ckGo(n){ck.st=n;document.querySelectorAll('.st').forEach(s=>s.hidden=+s.dataset.st!==n);
  $('sh').textContent=['','Sua sacola','Entrega','Pagamento','Pedido feito'][n];
  $('ckS').hidden=n===4;[...$('ckS').children].forEach((li,i)=>{li.className=i+1===n?'on':i+1<n?'ok':''});
  $('ckB').hidden=!(n===2||n===3||(n===4&&cart.length));
  if(n===2){preencher();prep2();sumHTML('sum2',2)}if(n===3)resumo();if(n===4)showDone();
  $('pane').scrollTop=0}
$('ckB').onclick=()=>ckGo(ck.st===4?1:ck.st-1);
// cupom
$('cpH').textContent=LJ.dicaCupom||'';
function aplicar(){const v=$('cp').value.trim().toUpperCase(),c=(LJ.cupons||[]).find(x=>x.codigo===v),m=$('cpM');
  if(!v){ck.cup=null;m.hidden=true;link();return}
  if(!c){ck.cup=null;m.hidden=false;m.className='cpm no';m.textContent='Cupom não encontrado.';link();m.hidden=false;m.className='cpm no';m.textContent='Cupom não encontrado.';return}
  ck.cup=c;link()}
$('cpA').onclick=aplicar;$('cp').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();aplicar()}});
$('go1').onclick=()=>{if(cart.length)ckGo(2)};
// etapa 2: entrega e agendamento
$('retT').textContent=RT.tempo||'';$('entT').textContent=(EN.tempo?EN.tempo:'')+(EN.minimo?' · mínimo '+brl(EN.minimo):'');
$('retW').textContent='Retire em: '+(RT.endereco||'endereço da loja')+'.';
$('bai').insertAdjacentHTML('beforeend',(EN.bairros||[]).map((b,i)=>`<option value="${i}">${esc(b[0])} · ${esc(brl(b[1]))}</option>`).join(''));
const nomesDias=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function horarioTxt(){const ds=DIAS.slice().sort();const r=ds.length===7?'todos os dias':ds.length&&ds.every((d,i)=>!i||d===ds[i-1]+1)?'de '+nomesDias[ds[0]]+' a '+nomesDias[ds[ds.length-1]]:ds.map(d=>nomesDias[d]).join(', ');return r+', das '+(HO.abre||'')+' às '+(HO.fecha||'')}
function press(box,b){[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b))}
function prep2(){const ant=antMax(),ab=abertoAgora(),agoraB=$('qd').querySelector('[data-q=agora]'),I=$('qdI');
  agoraB.disabled=!ab||ant>0;$('agoraT').textContent=ant>0?'Indisponível para encomendas':ab?(ck.rec==='ent'?'Chega em '+(EN.tempo||'breve'):(RT.tempo||'')):'Loja fechada agora';
  if(agoraB.disabled&&ck.qd==='agora'){ck.qd='agendado';press($('qd'),$('qd').querySelector('[data-q=agendado]'))}
  if(ant>0){const it=cart.filter(c=>c.ant===ant).map(c=>c.name).join(', ');I.hidden=false;I.textContent=it+(ant===1?' precisa de 1 dia':' precisa de '+ant+' dias')+' de antecedência. Escolha a data abaixo.'}
  else if(!ab){I.hidden=false;I.textContent='Agora a loja está fechada. Atendemos '+horarioTxt()+'. Agende seu pedido.'}
  else I.hidden=true;
  $('agW').hidden=ck.qd!=='agendado';if(ck.qd==='agendado')diasUI()}
function diasUI(){const ds=diasDisp();if(!ds.includes(ck.dia))ck.dia=ds[0]||'';
  $('dias').innerHTML=ds.map(s=>{const f=fdia(s);return `<button type="button" data-dia="${s}" aria-pressed="${s===ck.dia}" aria-label="${esc(f.l)}"><small>${esc(f.w)}</small><b>${esc(f.n)}</b><small>${esc(f.m)}</small></button>`}).join('');
  const prev=$('hr').value,hs=ck.dia?slots(ck.dia):[];$('hr').innerHTML=hs.map(h=>`<option${h===prev?' selected':''}>${h}</option>`).join('')}
$('dias').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ck.dia=b.dataset.dia;diasUI()});
function recLbl(){const e=ck.rec==='ent';$('ceT').textContent=e?'Cartão na entrega':'Cartão na retirada';$('dnT').textContent=e?'Pago na entrega':'Pago na retirada'}
recLbl();
$('rec').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press($('rec'),b);ck.rec=b.dataset.r;$('entW').hidden=ck.rec!=='ent';$('retW').hidden=ck.rec==='ent';recLbl();prep2();sumHTML('sum2',2);$('er2').hidden=true});
$('qd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;press($('qd'),b);ck.qd=b.dataset.q;prep2()});
$('bai').addEventListener('change',()=>{sumHTML('sum2',2);$('er2').hidden=true});
$('tel').addEventListener('input',()=>{let d=telD().slice(0,11),v=d;if(d.length>2)v='('+d.slice(0,2)+') '+d.slice(2);if(d.length>7)v='('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4);$('tel').value=v});
function erro(id,msg,foco){const e=$(id);e.textContent=msg;e.hidden=false;if(foco){$(foco).focus()}return false}
function val2(){const k=calc();$('er2').hidden=true;
  if($('nm').value.trim().length<2)return erro('er2','Escreva seu nome.','nm');
  if(telD().length<10)return erro('er2','Escreva seu WhatsApp com DDD.','tel');
  if(ck.rec==='ent'){if($('bai').value==='')return erro('er2','Escolha o bairro da entrega.','bai');
    if($('en').value.trim().length<4)return erro('er2','Escreva a rua e o número.','en');
    if(EN.minimo&&k.sub<EN.minimo)return erro('er2','Para entrega, o pedido mínimo é '+brl(EN.minimo)+'. Faltam '+brl(EN.minimo-k.sub)+'.')}
  if(ck.qd==='agendado'&&(!ck.dia||!$('hr').value))return erro('er2','Escolha o dia e o horário.');
  if(ck.qd==='agora'&&(!abertoAgora()||antMax()>0))return erro('er2','Escolha um dia e horário para agendar.');
  return true}
$('go2').onclick=()=>{if(val2())ckGo(3)};
// etapa 3: pagamento e resumo
$('pays').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press($('pays'),b);ck.pay=b.dataset.p;$('coW').hidden=ck.pay!=='cartao_online';$('trW').hidden=ck.pay!=='dinheiro';$('er3').hidden=true});
function quandoTxt(){return ck.qd==='agendado'?fdia(ck.dia).l+' às '+$('hr').value:(ck.rec==='ent'?'O quanto antes ('+(EN.tempo||'')+')':'O quanto antes ('+(RT.tempo||'').toLowerCase()+')')}
function resumo(){const k=sumHTML('sum3',3);
  $('mini').innerHTML=cart.map(c=>`<p><span>${c.q}× ${esc(c.name)}</span><span>${c.price==null?'a confirmar':esc(brl(unitP(c.price,c.tiers,c.q)*c.q))}</span></p>`).join('')
   +`<p class="mt"><span>${ck.rec==='ent'?'Entrega: '+esc(EN.bairros[+$('bai').value]?EN.bairros[+$('bai').value][0]:''):'Retirada na loja'}</span><span></span></p><p class="mt"><span>${esc(quandoTxt())}</span><span></span></p>`;
  $('tot3').textContent=brl(k.total);$('fin').textContent='Fazer pedido · '+brl(k.total)}
// Pix copia e cola (BR Code estático com valor)
function crc16(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
const asc=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9 ]/g,'').toUpperCase().trim();
function pixPayload(valor,txid){const f=(id,v)=>id+pad(v.length)+v,P=LJ.pix||{};
  const s=f('00','01')+f('26',f('00','br.gov.bcb.pix')+f('01',P.chave||''))+f('52','0000')+f('53','986')+f('54',valor.toFixed(2))+f('58','BR')+f('59',asc(P.nome||'LOJA').slice(0,25))+f('60',asc(P.cidade||'CIDADE').slice(0,15))+f('62',f('05',(txid||'***').replace(/[^A-Za-z0-9]/g,'').slice(0,25)))+'6304';
  return s+crc16(s)}
$('fin').onclick=async()=>{if(ck.busy)return;if(!cart.length)return ckGo(1);if(!val2())return ckGo(2);
  let troco=null;if(ck.pay==='dinheiro'&&$('tr').value.trim()){troco=parseFloat($('tr').value.replace(/[^\d,.]/g,'').replace(',','.'));const k0=calc();if(!(troco>=k0.total))return erro('er3','O troco precisa ser maior que o total do pedido.','tr')}
  const k=calc(),bai=ck.rec==='ent'?EN.bairros[+$('bai').value][0]:'';
  let ag=null;if(ck.qd==='agendado'){ag=new Date(ck.dia+'T'+$('hr').value+':00').toISOString()}
  const p={loja:LOJA,lid:CFG.id,nome:$('nm').value.trim(),tel:telD(),tipo:ck.rec==='ent'?'entrega':'retirada',bairro:bai,
    endereco:ck.rec==='ent'?$('en').value.trim()+($('cpl').value.trim()?' · '+$('cpl').value.trim():''):'',quando:ck.qd,agendado_para:ag,
    itens:cart.map(c=>({pid:c.pid||'',nome:c.name,det:c.det,q:c.q,preco:c.price==null?null:unitP(c.price,c.tiers,c.q)})),
    desconto:k.desc,taxa:k.taxa||0,cupom:ck.cup&&(k.desc||k.frete)?ck.cup.codigo:'',pagamento:ck.pay,troco,obs:$('ob').value.trim()};
  ck.busy=true;const b=$('fin');b.disabled=true;b.textContent='Enviando…';$('er3').hidden=true;
  try{const r=await fetch(SB.url+'/rest/v1/rpc/criar_pedido',{method:'POST',headers:{apikey:SB.chave,'Content-Type':'application/json'},body:JSON.stringify({p})});
    const j=await r.json().catch(()=>null);if(!r.ok||!Array.isArray(j)||!j[0])throw new Error(j&&j.message||'');
    const o=j[0];
    const pagLabels={pix:'Pix',cartao_online:'Cartão pelo cardápio',cartao_entrega:p.tipo==='entrega'?'Cartão na entrega':'Cartão na retirada',dinheiro:'Dinheiro'+(troco?' (troco para '+brl(troco)+')':' (sem troco)')};
    const resumoPag=pagLabels[ck.pay]||ck.pay;
    const endTxt=p.tipo==='entrega'?`Entrega: ${bai} · ${p.endereco}`:'Retirada na loja';
    const extraLinhas=[];
    if(k.desc)extraLinhas.push(`Desconto${p.cupom?' ('+p.cupom+')':''}: − ${brl(k.desc)}`);
    if(p.tipo==='entrega')extraLinhas.push(`Entrega: ${k.taxa?brl(k.taxa):'grátis'}`);
    const extraTxt=extraLinhas.length?'\n'+extraLinhas.join('\n'):'';
    const waMsg=`${fill(CFG.saudacao)}\n\nPedido nº ${o.numero} feito pelo cardápio.\n${cart.map(c=>`• ${c.q}× ${c.name}${c.det?' ('+c.det+')':''}`).join('\n')}${extraTxt}\n\n*Total: ${brl(k.total)}*\n${endTxt}\nQuando: ${quandoTxt()}\nPagamento: ${resumoPag}\nNome: ${p.nome}\nWhatsApp: ${$('tel').value.trim()}`+(p.obs?`\nObservações: ${p.obs}`:'');
    ULT={id:o.id,numero:o.numero,total:k.total,pay:ck.pay,troco,tipo:p.tipo,quando:quandoTxt(),em:Date.now(),
      pix:ck.pay==='pix'?pixPayload(k.total,'PED'+o.numero):'',msg:waMsg};
    try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}lembrar();
    cart.length=0;save();ck.cup=null;$('cp').value='';$('ob').value='';bag();ckGo(4)}
  catch(e){erro('er3',e.message&&!/fetch|network|Load failed/i.test(e.message)?e.message:'Não deu para enviar o pedido agora. Confira a internet e tente de novo.')}
  finally{ck.busy=false;b.disabled=false;resumo()}};
// etapa 4: confirmação, Pix e acompanhamento
let trkT=0;
const ETAPAS={retirada:[['novo','Pedido recebido'],['preparo','Em preparo'],['pronto','Pronto para retirar'],['concluido','Retirado']],
  entrega:[['novo','Pedido recebido'],['preparo','Em preparo'],['saiu','Saiu para entrega'],['concluido','Entregue']]};
function trk(st){const L=ETAPAS[ULT.tipo]||ETAPAS.retirada,i=L.findIndex(x=>x[0]===st);
  $('trk').innerHTML=st==='cancelado'?'<li class="x">Pedido cancelado pela loja</li>':L.map((x,k)=>`<li class="${k<=i?'ok':''} ${k===i?'now':''}">${esc(x[1])}</li>`).join('')}
async function poll(){clearTimeout(trkT);if(!ULT||ck.st!==4||!$('sheet').classList.contains('on'))return;
  try{const r=await fetch(SB.url+'/rest/v1/rpc/status_pedido',{method:'POST',headers:{apikey:SB.chave,'Content-Type':'application/json'},body:JSON.stringify({p_id:ULT.id})});
    const j=await r.json();if(Array.isArray(j)&&j[0]){trk(j[0].status);rateUI(j[0]);trpUI(j[0].status);$('trkU').textContent='Atualizado às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+'. A página confere sozinha.'}}catch(e){}
  trkT=setTimeout(poll,8000)}
function showDone(){if(!ULT)return ckGo(1);$('dn').textContent='Pedido nº '+ULT.numero+' recebido!';
  $('ds').textContent=(ULT.tipo==='entrega'?'Entrega: ':'Retirada: ')+ULT.quando+'.';
  const lugar=ULT.tipo==='entrega'?'na entrega':'na retirada',PI={pix:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 20.5 12 12 20.5 3.5 12Z"/><path d="M8.5 12h7"/></svg>',cartao_online:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/></svg>',cartao_entrega:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/></svg>',dinheiro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>'};
  $('payI').innerHTML=PI[ULT.pay]||'';$('payI').className='payi p-'+ULT.pay;
  $('payN').textContent=ULT.pay==='pix'?'Pix':ULT.pay==='cartao_online'?'Cartão pelo cardápio':ULT.pay==='dinheiro'?'Dinheiro '+lugar:'Cartão '+lugar;
  $('payS').textContent=ULT.pay==='pix'?'Pague o Pix logo abaixo para a loja confirmar.':ULT.pay==='cartao_online'?'Nesta prévia o pagamento com cartão é só ilustrativo.':ULT.pay==='dinheiro'?(ULT.troco?'Troco para '+brl(ULT.troco)+'.':'Sem troco.'):'Leve o cartão: a loja passa na maquininha.';
  $('payOk').hidden=true;
  $('pixW').hidden=!ULT.pix;if(ULT.pix){$('pxc').value=ULT.pix;$('pv').textContent=brl(ULT.total);
    try{const q=qrcode(0,'M');q.addData(ULT.pix);q.make();$('qr').innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){$('qr').textContent=''}}
  $('rate').hidden=true;$('trpF').hidden=true;$('trpB').hidden=false;$('er4').hidden=true;trpUI(ULT.st||'novo');const lk=trkLink(ULT.id);$('lkI').value=lk;$('lkA').href=lk;$('wa').href='https://wa.me/'+PHONE+'?text='+encodeURIComponent((ULT.msg||'')+((ULT.msg||'').indexOf(lk)<0?'\n\nAcompanhe o pedido: '+lk:''));trk('novo');poll()}
// trocar a forma de pagamento depois de enviar, enquanto a loja não aceitou
let pay2='';
function trpUI(st){if(!ULT)return;ULT.st=st;const pode=st==='novo';$('trpW').hidden=!pode;if(!pode)$('trpF').hidden=true;$('payNo').hidden=pode||['concluido','cancelado'].includes(st)}
$('trpB').onclick=()=>{$('pays2').innerHTML=$('pays').innerHTML.replace(/ id="[^"]*"/g,'');{const e=ULT.tipo==='entrega',b2=$('pays2');const c=b2.querySelector('[data-p=cartao_entrega] b'),d=b2.querySelector('[data-p=dinheiro] small');if(c)c.textContent=e?'Cartão na entrega':'Cartão na retirada';if(d)d.textContent=e?'Pago na entrega':'Pago na retirada'}pay2=ULT.pay;[...$('pays2').children].forEach(x=>x.setAttribute('aria-pressed',x.dataset.p===pay2));$('trW2').hidden=pay2!=='dinheiro';$('tr2').value='';$('er4').hidden=true;$('trpF').hidden=false;$('trpB').hidden=true;$('trpF').scrollIntoView({block:'nearest',behavior:'smooth'})};
$('trpX').onclick=()=>{$('trpF').hidden=true;$('trpB').hidden=false};
$('pays2').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press($('pays2'),b);pay2=b.dataset.p;$('trW2').hidden=pay2!=='dinheiro';$('er4').hidden=true});
$('trpS').onclick=async()=>{if(!ULT||ck.busy)return;const b=$('trpS');
  if(pay2===ULT.pay&&pay2!=='dinheiro'){$('trpF').hidden=true;$('trpB').hidden=false;return}
  let troco=null;if(pay2==='dinheiro'&&$('tr2').value.trim()){troco=parseFloat($('tr2').value.replace(/[^\d,.]/g,'').replace(',','.'));if(!(troco>=ULT.total))return erro('er4','O troco precisa ser maior que o total do pedido.','tr2')}
  ck.busy=true;b.disabled=true;b.textContent='Trocando…';
  try{const r=await fetch(SB.url+'/rest/v1/rpc/trocar_pagamento',{method:'POST',headers:{apikey:SB.chave,'Content-Type':'application/json'},body:JSON.stringify({p_id:ULT.id,p_pag:pay2,p_troco:troco})});
    const j=await r.json().catch(()=>null);
    if(j&&j.erro==='aceito'){trpUI('preparo');$('payB').scrollIntoView({block:'nearest',behavior:'smooth'});return}
    if(!r.ok||!j||!j.ok)throw 0;
    ULT.pay=pay2;ULT.troco=pay2==='dinheiro'?troco:null;ULT.pix=pay2==='pix'?pixPayload(ULT.total,'PED'+ULT.numero):'';
    if(ULT.msg){const p2={pix:'Pix',cartao_online:'Cartão pelo cardápio',cartao_entrega:ULT.tipo==='entrega'?'Cartão na entrega':'Cartão na retirada',dinheiro:'Dinheiro'+(troco?' (troco para '+brl(troco)+')':' (sem troco)')}[pay2]||pay2;ULT.msg=ULT.msg.replace(/\nPagamento: .*/,'\nPagamento: '+p2)}
    try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}
    showDone();$('payOk').hidden=false;$('payB').scrollIntoView({block:'nearest',behavior:'smooth'})}
  catch(e){erro('er4','Não deu para trocar agora. Confira a internet e tente de novo.')}
  finally{ck.busy=false;b.disabled=false;b.textContent='Confirmar troca'}};
function trkLink(id){return location.origin+location.pathname.replace(/[^/]*$/,'')+'acompanhar/?p='+id}
$('lkC').onclick=async()=>{try{await navigator.clipboard.writeText($('lkI').value)}catch(e){$('lkI').select();document.execCommand&&document.execCommand('copy')}$('lkC').textContent='Copiado ✓';setTimeout(()=>$('lkC').textContent='Copiar link',1800)};
$('pxB').onclick=async()=>{try{await navigator.clipboard.writeText($('pxc').value);$('pxB').textContent='Copiado ✓'}catch(e){$('pxc').select();document.execCommand&&document.execCommand('copy');$('pxB').textContent='Copiado ✓'}setTimeout(()=>$('pxB').textContent='Copiar',1800)};
$('nov').onclick=()=>{ULT=null;try{localStorage.removeItem(PK+'-ultimo')}catch(e){}clearTimeout(trkT);bag();close();scrollTo({top:0,behavior:'smooth'})};
// ---------- Melhorias: opções por produto, lista com busca, venda extra, cliente que volta, avaliações, rodapé ----------
const ITEMS=[];CFG.telas.forEach((t,n)=>t.itens.forEach((x,d)=>ITEMS.push({n,d,x,t})));
const byId=id=>ITEMS.find(i=>i.x.id===id);
const OP=x=>(x&&x.opcoes)||[];
const nrm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const imgU=x=>/^https:\/\//.test(x.img)?x.img:'img/'+x.img+'.webp?v='+(CFG.v||1);
function optSum(x,s){let v=0;OP(x).forEach((g,gi)=>((s&&s.o&&s.o[gi])||[]).forEach(i=>{v+=+((g.itens[i]||[])[1])||0}));return v}
function optDet(x,s){const parts=[];OP(x).forEach((g,gi)=>{const a=(s&&s.o&&s.o[gi])||[];if(a.length)parts.push(a.map(i=>(g.itens[i]||[''])[0]).join(', '))});
  const ob=((s&&s.ob)||'').trim();return (parts.length?' · '+parts.join(' · '):'')+(ob?' · Obs: '+ob:'')}
const curX=()=>{const t=CFG.telas[cur];return t&&t.itens[sel.d||0]};
const falta=x=>OP(x).find((g,gi)=>((sel.o&&sel.o[gi])||[]).length<(g.min||0));
function OPT_OK(){const x=curX();return !!x&&!x.esgotado&&!falta(x)}
function OPT_MSG(){const x=curX();if(x&&x.esgotado)return 'Esgotado';const g=x&&falta(x);return g?'Falta escolher':'Escolha o sabor'}
function optHTML(){const x=curX();if(!x)return '';sel.o=sel.o||{};
  return OP(x).map((g,gi)=>{const a=sel.o[gi]||[],req=(g.min||0)>0,full=a.length>=g.max;
    const b=req?(a.length>=g.min?'<em class="okb">✓ Escolhido</em>':'<em class="req">Obrigatório</em>'):'<em>'+(g.max>1?'Opcional · até '+g.max:'Opcional')+'</em>';
    return `<div class="lbl">${esc(g.nome)}${b}</div><div class="sab opg" data-og="${gi}">${g.itens.map((o,i)=>{const on=a.includes(i);
      return `<button type="button" aria-pressed="${on}" data-oi="${i}" ${!on&&full&&g.max>1?'disabled':''}>${esc(o[0])}${+o[1]?` <small>+ ${esc(brl(+o[1]))}</small>`:''}</button>`}).join('')}</div>`}).join('')
   +`<label class="lbl" for="iob">Observação<em>opcional</em></label><textarea id="iob" class="iob" rows="2" maxlength="140" placeholder="Algum pedido especial para este item?">${esc(sel.ob||'')}</textarea>`}
$('groups').addEventListener('click',e=>{const b=e.target.closest('[data-oi]');if(!b||b.disabled)return;const x=curX(),gi=+b.closest('[data-og]').dataset.og,i=+b.dataset.oi,g=OP(x)[gi];if(!g)return;
  sel.o=sel.o||{};let a=sel.o[gi]||[];if(a.includes(i)){if(!(g.max===1&&g.min===1))a=a.filter(v=>v!==i)}else if(g.max===1)a=[i];else if(a.length<g.max)a=a.concat(i);
  sel.o[gi]=a;groups()});
$('groups').addEventListener('input',e=>{if(e.target.id==='iob'){sel.ob=e.target.value.slice(0,140);sub()}});
let PEND=null;
function selIni(n){const t=CFG.telas[n];let d=PEND;PEND=null;if(d==null)d=Math.max(0,t.itens.findIndex(x=>!x.esgotado));return {s:[],d,o:{},ob:''}}
function abrir(n,d){scrollTo({top:0,behavior:'smooth'});if(n===cur){sel={s:[],d,o:{},ob:''};all=false;qty=minQ(P[n]);groups();return}PEND=d;go(n,n>cur?1:-1)}
function addDireto(n,d,o,ob,q){const p=P[n],s={s:[],d,o:o||{},ob:ob||''},name=p.nm?p.nm(s):p.name,det=p.det(s),key=p.id+'|'+name+'|'+det,ex=cart.find(c=>c.key===key);
  if(ex)ex.q+=q||minQ(p);else cart.push({key,name,det,price:p.price(s),tiers:fn(p.tiers,s)||null,q:q||minQ(p),min:minQ(p),step:stepQ(p),unit:fn(p.unit,s)||'',ant:p.ant?p.ant(s):0,pid:p.pid(s),o:s.o,ob:s.ob});
  save();bag()}

// ---- lista completa com busca e categorias ----
const pct=x=>x.precoDe?Math.round((1-x.preco/x.precoDe)*100):0;
function rowHTML(it){const x=it.x,bs=[];
  if(x.esgotado)bs.push('<i class="so">Esgotado</i>');else{if(x.selo)bs.push(`<i class="nw">${esc(x.selo)}</i>`);if(x.destaque)bs.push('<i class="tp">★ Mais pedido</i>');if(pct(x)>0)bs.push(`<i class="pc">Promoção −${pct(x)}%</i>`)}
  return `<button type="button" class="mi${x.esgotado?' off':''}" data-n="${it.n}" data-d="${it.d}"><span class="mt"><b>${esc(x.nome)}</b>${bs.length?`<span class="bs">${bs.join('')}</span>`:''}<small>${esc(x.desc||'')}</small>
    <span class="mp">${x.precoDe?`<s>${esc(brl(x.precoDe))}</s>`:''}<b class="price">${esc(brl(x.preco))}</b>${OP(x).length?'<em>personalize</em>':''}</span></span>
    <span class="mim" style="--c:${esc(x.fundo||'#eee')}"><img src="${imgU(x)}" alt="" loading="lazy"></span></button>`}
let LST=false,FIL='';
const FOK={promo:x=>pct(x)>0&&!x.esgotado,top:x=>!!x.destaque};
function lista(){const qt=$('q').value.trim(),q=nrm(qt),on=LST||!!q||!!FIL;let h='',n=0;
  if(on)CFG.telas.forEach((t,ti)=>{const its=ITEMS.filter(i=>i.n===ti&&(!FIL||FOK[FIL](i.x))&&(!q||nrm(i.x.nome+' '+(i.x.desc||'')+' '+t.nome+' '+(i.x.selo||'')).includes(q)));n+=its.length;
    if(its.length)h+=`<div class="mgrp" id="mg-${esc(t.id)}" data-t="${ti}"><h3>${esc(t.nome)}<span>${its.length}</span></h3>${its.map(rowHTML).join('')}</div>`});
  $('mlist').innerHTML=h;$('mlist').hidden=!on;$('mvz').hidden=!(on&&!n);
  const fc=$('mfc');if(FIL&&qt){fc.hidden=false;fc.innerHTML=`Buscando dentro de <b>${FIL==='promo'?'Promoções':'Mais pedidos'}</b> · <button type="button" id="clrF">buscar em tudo</button>`}else{fc.hidden=true}
  $('mvz').textContent=on&&!n?(qt?'Nada encontrado para “'+qt+'”'+(FIL?' nesse filtro':'')+'. Tente outra palavra.':FIL==='promo'?'Nenhum item em promoção agora.':'Nenhum item marcado como mais pedido.'):'';
  $('mcats').hidden=!LST||!!q||!!FIL;$('mBk').hidden=!on;$('menu').classList.toggle('lst',on);
  [...$('mfil').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===FIL));
  $('mfil').querySelector('[data-f=promo]').hidden=!ITEMS.some(i=>FOK.promo(i.x));$('mfil').querySelector('[data-f=top]').hidden=!ITEMS.some(i=>FOK.top(i.x));
  $('mlB').textContent=LST?'Voltar para a vitrine':'Ver tudo em lista';$('mlB').setAttribute('aria-expanded',LST)}
function topMenu(){const m=$('menu');scrollTo({top:m.getBoundingClientRect().top+scrollY-navH(),behavior:'smooth'})}
function abreLista(){if(LST)return;LST=true;try{history.pushState({lst:1},'')}catch(e){}lista();topMenu()}
function fechaLista(viaBack){const era=LST||$('q').value||FIL;LST=false;FIL='';$('q').value='';lista();if(!viaBack&&history.state&&history.state.lst)try{history.back()}catch(e){}if(era&&!viaBack)topMenu()}
$('mfil').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;
  if(FIL===f){FIL='';lista();return}FIL=f;if(!LST){abreLista()}else{lista();topMenu()}});
$('mfc').addEventListener('click',e=>{if(e.target.id==='clrF'){FIL='';lista()}});
$('mlB').onclick=()=>LST?fechaLista():abreLista();
$('mBk').onclick=()=>fechaLista();
addEventListener('popstate',()=>{if(LST)fechaLista(true)});
$('mcats').innerHTML=CFG.telas.map((t,i)=>`<button type="button" data-mc="${esc(t.id)}" aria-pressed="${i===0}">${esc(t.nome)}</button>`).join('');
$('mcats').addEventListener('click',e=>{const b=e.target.closest('[data-mc]');if(!b)return;const g=$('mg-'+b.dataset.mc);if(g)scrollTo({top:g.getBoundingClientRect().top+scrollY-($('mbar').offsetHeight+navH()+8),behavior:'smooth'})});
$('mlist').addEventListener('click',e=>{const b=e.target.closest('.mi');if(!b)return;abrir(+b.dataset.n,+b.dataset.d)});
$('q').addEventListener('input',lista);
$('sbtn').onclick=()=>{topMenu();setTimeout(()=>$('q').focus({preventScroll:true}),450)};
const navH=()=>document.querySelector('.nav').offsetHeight;
function catAtiva(){const top=navH()+$('mbar').offsetHeight+20;let on=null;document.querySelectorAll('.mgrp').forEach(g=>{if(g.getBoundingClientRect().top<=top)on=g.id.slice(3)});
  if(!on){const f=document.querySelector('.mgrp');on=f&&f.id.slice(3)}
  [...$('mcats').children].forEach(b=>{const v=b.dataset.mc===on;if(b.getAttribute('aria-pressed')!==String(v)){b.setAttribute('aria-pressed',v);if(v)$('mcats').scrollTo({left:b.offsetLeft-20,behavior:'smooth'})}})}
addEventListener('scroll',()=>{$('mbar').style.top=navH()+'px';catAtiva()},{passive:true});
$('mbar').style.top=navH()+'px';
lista();

// ---- loja aberta/fechada, frete grátis, avaliações e pausa ----
const GA=()=>+(EN.gratisAcima||0);
const hTx=t=>{const [h,m]=String(t||'').split(':');return +h+'h'+(m&&m!=='00'?m:'')};
function proxAbre(){const d=new Date();for(let i=0;i<8;i++){const s=ymd(d);if(DIAS.includes(d.getDay())&&!FECH.includes(s.slice(5))&&(i>0||nowMin()<ABRE))return (i===0?'hoje':i===1?'amanhã':nomesDias[d.getDay()])+' às '+hTx(HO.abre);d.setDate(d.getDate()+1)}return ''}
function status(){const A=LJ.aval,bs=[];
  if(LJ.pausada)bs.push(`<span class="pz">Pedidos pausados</span>`);
  else bs.push(abertoAgora()?`<span class="ab">Aberto agora · até ${esc(hTx(HO.fecha))}</span>`:`<span class="fc">Fechado agora · abre ${esc(proxAbre())}</span>`);
  if(GA())bs.push(`<span>Entrega grátis acima de ${esc(brl(GA()))}</span>`);
  if(A&&A.total)bs.push(`<a href="#avs" class="av">★ ${esc(String(A.media).replace('.',','))} <small>(${A.total} ${A.total>1?'avaliações':'avaliação'})</small></a>`);
  $('mst').innerHTML=bs.join('');
  const pw=$('pzW');pw.hidden=!LJ.pausada;if(LJ.pausada)pw.textContent=(LJ.avisoPausa||'A loja pausou os pedidos agora.')+' Você pode montar a sacola, mas o pedido só pode ser enviado quando ela voltar.'}
status();
(function(){const A=LJ.aval,w=$('avs');if(!A||!A.total)return;w.hidden=false;
  $('avsH').innerHTML=`<b>★ ${esc(String(A.media).replace('.',','))}</b> de 5 · ${A.total} ${A.total>1?'avaliações de clientes':'avaliação de cliente'}`;
  $('avsL').innerHTML=(A.ultimas||[]).map(a=>`<figure><p class="st">${'★'.repeat(a.nota)}<span>${'★'.repeat(5-a.nota)}</span></p><blockquote>${esc(a.comentario)}</blockquote><figcaption>${esc(a.nome||'Cliente')} · ${esc(new Date(a.criado_em).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}))}</figcaption></figure>`).join('')})();
(function(){const E=LJ.empresa,m=document.querySelector('footer .meta');if(!E||!m)return;
  [E.nome,E.cnpj&&'CNPJ '+E.cnpj,E.endereco].filter(Boolean).forEach(t=>{const s=document.createElement('span');s.textContent=t;m.appendChild(s)})})();

// ---- sacola: frete grátis, peça também, pedir de novo ----
function fgUI(){const w=$('fg'),g=GA(),{t}=sums();if(!g||!cart.length){w.hidden=true;return}w.hidden=false;
  const k=calc(),v=k.sub-k.desc,f=g-v;
  w.innerHTML=f>0?`<span>Faltam <b>${esc(brl(f))}</b> para a entrega grátis</span><i style="--p:${Math.min(100,v/g*100).toFixed(0)}%"></i>`:`<span><b>✓ Entrega grátis</b> garantida se for entrega</span><i style="--p:100%"></i>`}
function upsell(){const w=$('upW');if(!cart.length){w.hidden=true;return}
  const tem=new Set(cart.map(c=>c.pid)),c=ITEMS.filter(i=>!i.x.esgotado&&!tem.has(i.x.id)&&i.x.preco<=35&&!i.x.antecedencia)
    .sort((a,b)=>(!!b.x.destaque-!!a.x.destaque)||(!!b.x.selo-!!a.x.selo)||a.x.preco-b.x.preco).slice(0,6);
  w.hidden=!c.length;$('ups').innerHTML=c.map(i=>`<button type="button" class="up" data-n="${i.n}" data-d="${i.d}"><span class="mim" style="--c:${esc(i.x.fundo||'#eee')}"><img src="${imgU(i.x)}" alt="" loading="lazy"></span><b>${esc(i.x.nome)}</b><span class="upf"><span class="price">${esc(brl(i.x.preco))}</span><i aria-hidden="true">+</i></span></button>`).join('')}
$('ups').addEventListener('click',e=>{const b=e.target.closest('.up');if(!b)return;const n=+b.dataset.n,d=+b.dataset.d,x=CFG.telas[n].itens[d];
  if(OP(x).some(g=>g.min>0)){close();abrir(n,d);return}addDireto(n,d);b.classList.add('ok')});
const RK=PK+'-repetir';
function againUI(){const w=$('again');let L=null;try{L=JSON.parse(localStorage.getItem(RK)||'null')}catch(e){}
  if(cart.length||!L||!L.length){w.hidden=true;return}w.hidden=false;
  $('agL').textContent=L.map(i=>i.q+'× '+i.name).join(', ')}
$('agB').onclick=()=>{let L=[];try{L=JSON.parse(localStorage.getItem(RK)||'[]')}catch(e){}const fora=[];
  L.forEach(i=>{const it=byId(i.pid);if(!it||it.x.esgotado){fora.push(i.name);return}addDireto(it.n,it.d,i.o,i.ob,i.q)});
  const m=$('agM');m.hidden=!fora.length;m.textContent=fora.length?'Ficou de fora porque esgotou: '+fora.join(', ')+'.':''};
// sacola guardada no aparelho: atualiza preços e tira o que esgotou ou saiu do cardápio
(function(){const fora=[];let mud=false;
  for(let i=cart.length-1;i>=0;i--){const c=cart[i];if(!c.pid)continue;const it=byId(c.pid);
    if(!it||it.x.esgotado){fora.push(c.name);cart.splice(i,1);mud=true;continue}
    const np=P[it.n].price({s:[],d:it.d,o:c.o||{},ob:c.ob||''});if(np!==c.price){c.price=np;mud=true}}
  if(mud){save();bag()}
  if(fora.length){const m=$('cxM');m.hidden=false;m.textContent='Saiu da sua sacola porque esgotou: '+fora.reverse().join(', ')+'.'}})();
function extrasLink(){const u=$('ultB');u.hidden=!(ULT&&cart.length);if(ULT)u.textContent='Acompanhar o pedido nº '+ULT.numero+' →';fgUI();upsell();againUI();$('go1').disabled=!cart.length||!!LJ.pausada}

$('ultB').onclick=()=>ckGo(4);
// ---- cliente que volta ----
const CK=PK+'-cliente';
function lembrar(){try{localStorage.setItem(CK,JSON.stringify({nm:$('nm').value.trim(),tel:$('tel').value,rec:ck.rec,bai:ck.rec==='ent'?EN.bairros[+$('bai').value][0]:'',en:$('en').value.trim(),cpl:$('cpl').value.trim()}));
  localStorage.setItem(RK,JSON.stringify(cart.map(c=>({pid:c.pid,o:c.o||{},ob:c.ob||'',q:c.q,name:c.name}))))}catch(e){}}
let preenchido=false;
function preencher(){if(preenchido)return;preenchido=true;let C=null;try{C=JSON.parse(localStorage.getItem(CK)||'null')}catch(e){}
  if(!C||$('nm').value.trim())return;$('nm').value=C.nm||'';$('tel').value=C.tel||'';$('en').value=C.en||'';$('cpl').value=C.cpl||'';
  const bi=(EN.bairros||[]).findIndex(b=>b[0]===C.bai);if(bi>=0)$('bai').value=String(bi);
  if(C.rec==='ent'){const b=$('rec').querySelector('[data-r=ent]');b&&b.click()}
  const w=$('hiW');w.hidden=false;$('hiT').textContent='Que bom te ver de novo, '+(C.nm||'').split(' ')[0]+'! Seus dados já estão preenchidos.'}
$('hiX').onclick=()=>{try{localStorage.removeItem(CK);localStorage.removeItem(RK)}catch(e){}['nm','tel','en','cpl'].forEach(i=>$(i).value='');$('bai').value='';$('hiW').hidden=true;
  const b=$('rec').querySelector('[data-r=ret]');b&&b.click();$('nm').focus()};

// ---- avaliação depois do pedido concluído ----
let nota=0;
function rateUI(o){const w=$('rate');if(!o||o.status!=='concluido'||o.avaliado||!ULT){w.hidden=true;return}w.hidden=false;const ja=!!ULT.avaliou;$('rfm').hidden=ja;$('rok').hidden=!ja}
$('stars').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;nota=+b.dataset.v;[...$('stars').children].forEach(x=>x.setAttribute('aria-pressed',+x.dataset.v<=nota));$('rsend').disabled=false});
$('rsend').onclick=async()=>{if(!nota||!ULT)return;const b=$('rsend');b.disabled=true;b.textContent='Enviando…';$('rmsg').hidden=true;
  try{const r=await fetch(SB.url+'/rest/v1/rpc/avaliar',{method:'POST',headers:{apikey:SB.chave,'Content-Type':'application/json'},body:JSON.stringify({p_id:ULT.id,p_nota:nota,p_comentario:$('rcm').value.trim()})});
    const j=await r.json();if(!j||!j.ok)throw 0;ULT.avaliou=true;try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}
    $('rfm').hidden=true;$('rok').hidden=false;nota=0;$('rcm').value='';[...$('stars').children].forEach(x=>x.setAttribute('aria-pressed','false'))}
  catch(e){$('rmsg').hidden=false;$('rmsg').textContent='Não deu para enviar agora. Tente de novo.'}
  b.disabled=!nota;b.textContent='Enviar avaliação'};

/* barra do topo sólida fora da vitrine de cima, para a busca e a sacola não ficarem por cima do conteúdo */
(()=>{const nv=document.querySelector('.nav'),st=$('stage');const f=()=>{nv.classList.toggle('solid',scrollY>40);nv.classList.toggle('pst',!!st&&scrollY>st.offsetHeight-nv.offsetHeight)};const h=()=>document.documentElement.style.setProperty('--navh',nv.offsetHeight+'px');addEventListener('scroll',f,{passive:true});addEventListener('resize',()=>{f();h()});f();h()})();
(()=>{const sh=$('sheet'),nv=document.querySelector('.nav');if(!sh||!nv)return;new MutationObserver(()=>nv.classList.toggle('hid',sh.classList.contains('on'))).observe(sh,{attributes:true,attributeFilter:['class']})})();
/* nome da loja no topo: diminui até caber ao lado da busca e da sacola */
(()=>{const b=$('lgN'),r=document.querySelector('.navr');if(!b||!r)return;const fit=()=>{b.style.fontSize='';let s=parseFloat(getComputedStyle(b).fontSize),n=0;while(n++<40&&s>18&&b.getBoundingClientRect().right>r.getBoundingClientRect().left-8){s-=1;b.style.fontSize=s+'px'}};addEventListener('resize',fit);(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);fit()})();
const open=()=>{bag();$('sheet').classList.add('on');ckGo(!cart.length&&ULT?4:(ck.st===4?1:ck.st));document.body.style.overflow='hidden';$('shX').focus()};
const close=()=>{$('sheet').classList.remove('on');document.body.style.overflow=''};
$('bagBtn').onclick=open;$('barBtn').onclick=open;$('shX').onclick=close;$('shBg').onclick=close;
sel=selIni(0);render();bag();par();
setTimeout(()=>{if(typeof fitNm==="function")fitNm()},0);document.fonts&&document.fonts.ready.then(lay);let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;lay()}});
};
if(window.ESTADO_OK)window.BOOT();

function fitNm(){const ns=[...document.querySelectorAll('.card .nm')];if(!ns.length)return;const g=document.getElementById('grid');g.style.setProperty('--nmf','100px');let k=1e9;ns.forEach(n=>{const c=n.parentElement,cs=getComputedStyle(c),av=c.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-18;if(n.scrollWidth>0)k=Math.min(k,100*av/n.scrollWidth)});if(k<1e9)g.style.setProperty('--nmf',Math.floor(Math.min(k,44))+'px')}
addEventListener('resize',fitNm);document.fonts&&document.fonts.ready.then(fitNm);