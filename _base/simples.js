{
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
const SRC=(k,file)=>USAR_IMAGENS&&file?'img/'+file+'.webp?v='+(CFG.v||1):PROD[k];

const brl=v=>'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const C=bg=>({bg,deep:CO.destaque,ink:CO.tinta,soft:CO.suave,gold:CO.titulo});
const scr=(id,name,word,list)=>{const min=Math.min(...list.map(x=>x[1]));return {id,name,word,c:C(list[0][3]),bgOf:sel=>list[sel.d||0][3],
  desc:sel=>{const x=list[sel.d||0],k=t=>t.replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();return !x[4]?x[0]:k(x[4]).startsWith(k(x[0]))?x[4]:x[0]+': '+x[4]},
  file:sel=>list[sel.d||0][2],ings:()=>[],
  chips:list.length>1?[list.length+' opções','a partir de '+brl(min)]:[brl(min)],from:min,fromL:list.length>1?'a partir de':'por',
  groups:()=>[{k:'d',lbl:'Escolha',cols:2,opts:list.map(x=>[x[5]||x[0],(x[6]?x[6]+' · ':'')+brl(x[1]),x[7]])}],
  note:()=>'',price:sel=>list[sel.d||0][1],det:sel=>name+(list[sel.d||0][6]?' '+list[sel.d||0][6]:''),nm:sel=>list[sel.d||0][0],ant:sel=>list[sel.d||0][8]||0}};
const ALL=CFG.telas.map(t=>Object.assign(scr(t.id,t.nome,t.palavra,t.itens.map(x=>[x.nome,x.preco,x.img,x.fundo,x.desc||'',x.rotulo||x.nome,x.tam||'',!!x.destaque,x.antecedencia||0])),t.escala?{w:t.escala}:{}));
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
    return `<div class="lbl">${esc(g.lbl)}</div><div class="seg" style="--cols:${g.cols}" data-g="${g.k}">${g.opts.map((o,i)=>`<button aria-pressed="${i===(sel[g.k]||0)}" data-i="${i}">${o[2]?'<i class="hot">Mais pedido</i>':''}${esc(o[0])}<small class="price">${esc(o[1])}</small></button>`).join('')}</div>`;
  }).join('')+`<p class="note" id="note"></p><ul class="inc" id="inc"></ul>`;
  {const g0=p.groups(sel)[0],o=g0&&g0.opts&&g0.opts[sel.d||0];$('hot').hidden=!(o&&o[2])}
  if(typeof p.desc==='function')$('desc').textContent=p.desc(sel);
  const im=$('scene').querySelector('.prod img'),src=SRC(imgOf(p,sel),fileOf(p,sel)),alt=p.nm?p.nm(sel):p.name;if(im){if(im.getAttribute('src')!==src){im.src=src}im.alt=alt}else{$('scene').innerHTML=scene(p);par()}paint(p,sel);
  sub();
}
function sabDesc(){const p=P[cur],g=p.groups(sel).find(x=>x.sab);if(!g||!sel.s.length)return '';return sel.s.map(i=>g.opts[i][1]).filter(Boolean).join(' · ')}
function ready(){const g=P[cur].groups(sel).find(x=>x.sab);return !g||sel.s.length>0}
function sub(){
  const p=P[cur],base=p.price(sel),pr=base==null?null:unitP(base,fn(p.tiers),qty);$('qv').textContent=qty;
  const d=sabDesc(),n=p.note?p.note(sel):'';$('note').textContent=[d,n].filter(Boolean).join(' — ');
  const l=p.list?p.list(sel):[];$('inc').innerHTML=l.map(x=>`<li>${esc(x)}</li>`).join('');$('inc').hidden=!l.length;
  const ok=ready();$('add').disabled=!ok;$('addl').textContent=ok?'Adicionar':'Escolha o sabor';
  $('addp').textContent=pr==null?'a confirmar':brl(pr*qty);
}
function fitLogo(){const l=document.getElementById('logo'),b=document.getElementById('lgN'),bag=document.getElementById('bagBtn'),r=document.documentElement.style;
  const pad=Math.max(16,innerWidth*.04),av=innerWidth-2*pad-bag.offsetWidth-16;r.setProperty('--lw',av+'px');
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
function go(n,dir){
  if(busy)return; n=(n+N)%N; if(n===cur)return; busy=true;
  const st=$('stage'); st.style.setProperty('--dir',(dir>0?-1:1)*30+'vw'); st.classList.add('out');
  paint(P[n]);
  setTimeout(()=>{cur=n;sel={s:[]};all=false;qty=minQ(P[n]);render();st.style.setProperty('--dir',(dir>0?1:-1)*30+'vw');requestAnimationFrame(()=>requestAnimationFrame(()=>{st.classList.remove('out');setTimeout(()=>busy=false,500)}))},420);
}
$('thumbs').innerHTML=P.map((p,i)=>`<button role="tab" aria-label="${esc(p.name)}" data-go="${i}"><span style="--c:${p.c.bg}"><img src="${SRC(imgOf(p),fileOf(p))}" alt=""></span></button>`).join('');
$('grid').innerHTML=P.map((p,i)=>`<button class="card" data-go="${i}" style="--c:${p.c.bg};--k:${p.c.ink}"><span class="pr"><small>${p.fromL||'a partir de'}</small><b class="price">${brl(p.from)}</b></span><img src="${SRC(imgOf(p),fileOf(p))}" alt="" loading="lazy"><span class="nm">${p.word}</span></button>`).join('');
$('mq').innerHTML=Array(2).fill(P.map(p=>`<span>${p.word}</span><span>✦</span>`).join('')).join('');
const TR=[];
const TRI=CFG.faixa;
const TRD=Object.fromEntries(TRI.map(f=>[f,[1000,1000]]));
// a faixa repete os itens até passar de duas telas, e a cópia de trás fecha o laço sem buraco
(function(){const one=(USAR_IMAGENS?TRI.map(f=>['img/'+f+'.webp?v='+(CFG.v||1),TRD[f]]):TR.map(k=>[ING[k]||PROD[k],[1,1]])).map(([src,d],i)=>`<img src="${src}" alt="" width="${d[0]}" height="${d[1]}" decoding="async" style="--i:${i}">`).join('');
const t=$('trail'),m=$('mq');
function fit(){let n=1;t.innerHTML=one;while(t.scrollWidth<innerWidth*1.5&&n<8){t.innerHTML+=one;n++}t.innerHTML+=t.innerHTML;
const vm=(m.scrollWidth/2)/30;if(vm>0)t.style.animationDuration=(t.scrollWidth/2)/vm+'s'}
fit();document.fonts&&document.fonts.ready.then(fit);let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;fit()}})})();
if(USAR_IMAGENS){document.body.classList.add('real');$('qimg').src='img/'+(CFG.hero||'hero')+'.webp?v='+(CFG.v||1);$('qimg').hidden=false}
// convite, informações, forma de receber (tudo vem do config.js; nome da loja só como texto)
(()=>{const C=CFG.convite||{},tx=(id,v)=>{const e=$(id);if(e)e.textContent=v||''};
  tx('ptT',fill(LOJA_URL&&C.tituloLoja?C.tituloLoja:C.titulo));tx('ptX',C.texto);tx('ptB',C.botao);
  $('me').href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(fill(LOJA_URL&&C.mensagemLoja?C.mensagemLoja:C.mensagem));
  const ig=$('ig');(CFG.infos||[]).forEach(([h,p])=>{const a=document.createElement('article'),hh=document.createElement('h3'),pp=document.createElement('p');hh.textContent=h;pp.textContent=p;a.append(hh,pp);ig.appendChild(a)});
  const I=CFG.instagram||{},ia=$('insta');if(!I.usuario){ia.hidden=true}else{tx('instaU',I.usuario);
    if(/^https:\/\/(www\.)?instagram\.com\//.test(I.url||''))ia.href=I.url;else{ia.setAttribute('role','button');ia.removeAttribute('target');ia.addEventListener('click',e=>{e.preventDefault();const h=$('ihint');h.textContent=I.dica||'';h.hidden=false})}}
  const Pd=CFG.pedido||{};tx('rcR',Pd.retirada||'Retirar');tx('rcE',Pd.entrega||'Entrega');
  const pgs=(Pd.pagamento&&Pd.pagamento.length)?Pd.pagamento:['Pix','Cartão de crédito','Cartão de débito','Dinheiro'];
  $('pag').innerHTML=pgs.map((pg,i)=>`<button type="button" data-p="${esc(pg)}" aria-pressed="${i===0}">${esc(pg)}</button>`).join('');
  const syncTr=()=>{const selP=$('pag').querySelector('[aria-pressed=true]');$('trW').hidden=!(selP&&/dinheiro/i.test(selP.dataset.p))};
  syncTr();
  $('pag').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;[...$('pag').children].forEach(x=>x.setAttribute('aria-pressed',x===b));syncTr();$('err').hidden=true;link()});
  const d=new Date();d.setDate(d.getDate()+(Pd.diasMinimos||0));$('dt').min=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  $('rec').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;[...$('rec').children].forEach(x=>x.setAttribute('aria-pressed',x===b));$('enW').hidden=b.dataset.r!=='ent';$('err').hidden=true;link()});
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
    else{if((sel[g]||0)===i)return;const m0=minQ(p);sel[g]=i;all=false;(p.reset&&p.reset[g]||[]).forEach(k=>{if(k==='s')sel.s=[];else delete sel[k]});const m1=minQ(p);if(m1!==m0||qty<m1)qty=m1}
    groups();return}
  if(t.dataset.lq!==undefined){const c=cart[+t.dataset.lq];c.q+=(c.step||1)*(+t.dataset.d);if(c.q<(c.min||1))cart.splice(+t.dataset.lq,1);save();bag()}
});
$('prev').onclick=()=>go(cur-1,-1); $('next').onclick=()=>go(cur+1,1);
$('qm').onclick=()=>{const p=P[cur];qty=Math.max(minQ(p),qty-stepQ(p));sub()}; $('qp').onclick=()=>{const p=P[cur];qty=Math.min(600,qty+stepQ(p));sub()};
$('add').onclick=()=>{const p=P[cur];if(!ready())return;
  const name=p.nm?p.nm(sel):p.name,det=p.det(sel),key=p.id+'|'+name+'|'+det,ex=cart.find(c=>c.key===key);
  if(ex)ex.q+=qty;else cart.push({key,name,det,price:p.price(sel),tiers:fn(p.tiers)||null,q:qty,min:minQ(p),step:stepQ(p),unit:fn(p.unit)||'',ant:p.ant?p.ant(sel):0});save();bag();
  const b=$('add'),at=cur;b.classList.add('ok');$('addl').textContent='Adicionado ✓';clearTimeout(okT);okT=setTimeout(()=>{b.classList.remove('ok');if(cur===at)qty=minQ(p);sub()},1100)};
addEventListener('keydown',e=>{if(e.key==='Escape')close();if($('sheet').classList.contains('on'))return;if(e.target.closest&&e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')go(cur+1,1);if(e.key==='ArrowLeft')go(cur-1,-1)});
let sx=null,sy=0;const stg=$('stage');
stg.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
stg.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)go(cur+(dx<0?1:-1),dx<0?1:-1);sx=null},{passive:true});

let mx=0,my=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;par()});
addEventListener('scroll',()=>{par();document.querySelector('.nav').classList.toggle('small',scrollY>80)},{passive:true});
function par(){const sy=Math.min(scrollY,innerHeight);document.querySelectorAll('.it').forEach(el=>{const z=+el.dataset.z;el.style.setProperty('--px',(mx*40*z)+'px');el.style.setProperty('--py',(my*40*z-sy*.18*z)+'px')})}

function minDateStr(days){const d=new Date();d.setDate(d.getDate()+days);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
function antMax(){return Math.max((CFG.pedido&&CFG.pedido.diasMinimos)||0,...cart.map(c=>c.ant||0))}
function sums(){let t=0,pend=false;cart.forEach(c=>{if(c.price==null)pend=true;else t+=unitP(c.price,c.tiers,c.q)*c.q});return {t,pend}}
function bag(){
  const n=cart.reduce((s,c)=>s+(c.q||0),0),{t,pend}=sums(),am=antMax(),mn=minDateStr(am);
  $('bagN').textContent=n;$('barN').textContent=n+(n===1?' item · Ver pedido':' itens · Ver pedido');$('barT').textContent=brl(t);$('tot').textContent=brl(t);$('pend').hidden=!pend;
  $('bar').classList.toggle('on',n>0);$('clrBtn').hidden=cart.length===0;
  $('dt').min=mn;
  const dw=$('dtW');if(am>0){const its=cart.filter(c=>(c.ant||0)>=am).map(c=>c.name).join(', ');dw.hidden=false;dw.textContent=(its?its+' requer ':'Este pedido requer ')+am+(am===1?' dia':' dias')+' de antecedência.';if($('dt').value&&$('dt').value<mn)$('dt').value=mn}else{dw.hidden=true}
  $('lines').innerHTML=cart.map((c,k)=>`<div class="line"><span class="t">${esc(c.name)}</span><div class="qty"><button data-lq="${k}" data-d="-1" aria-label="Menos">−</button><output>${c.q}</output><button data-lq="${k}" data-d="1" aria-label="Mais">+</button></div><span class="s">${esc(c.det)} · <span class="price">${c.price==null?'valor a confirmar':brl(unitP(c.price,c.tiers,c.q)*c.q)}</span></span></div>`).join('')||'<p class="empty">Seu pedido está vazio.</p>';
  link();
}
function checkForm(){
  if(!cart.length)return {ok:false,msg:'Adicione pelo menos um item ao pedido.',el:null};
  const nm=$('nm').value.trim(),dv=$('dt').value,am=antMax(),mn=minDateStr(am),ent=$('rec').querySelector('[aria-pressed=true]').dataset.r==='ent',en=$('en').value.trim();
  if(nm.length<2)return {ok:false,msg:'Escreva seu nome para continuar.',el:'nm'};
  if(am>0&&!dv)return {ok:false,msg:'Escolha a data do pedido (mínimo '+am+(am===1?' dia':' dias')+' de antecedência).',el:'dt'};
  if(dv&&dv<mn)return {ok:false,msg:'Escolha uma data a partir de '+new Date(mn+'T12:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})+'.',el:'dt'};
  if(ent&&en.length<4)return {ok:false,msg:'Informe o endereço de entrega.',el:'en'};
  const selP=$('pag').querySelector('[aria-pressed=true]'),pg=selP?selP.dataset.p:'';
  if(/dinheiro/i.test(pg)&&$('tr').value.trim()){const tv=parseFloat($('tr').value.replace(/[^\d,.]/g,'').replace(',','.')),{t}=sums();if(!(tv>=t))return {ok:false,msg:'O troco precisa ser igual ou maior que '+brl(t)+'.',el:'tr'}}
  return {ok:true};
}
function link(){
  const {t,pend}=sums();
  const items=cart.map(c=>`• ${c.q}${c.unit||'×'} ${c.name} (${c.det})${c.price==null?' — valor a confirmar':' — '+brl(unitP(c.price,c.tiers,c.q)*c.q)}`).join('\n');
  const nm=$('nm').value.trim(),dv=$('dt').value,ob=$('ob').value.trim(),ent=$('rec').querySelector('[aria-pressed=true]').dataset.r==='ent',en=$('en').value.trim();
  const selP=$('pag').querySelector('[aria-pressed=true]'),pg=selP?selP.dataset.p:'';
  const trRaw=$('tr').value.trim(),trVal=(/dinheiro/i.test(pg)&&trRaw)?parseFloat(trRaw.replace(/[^\d,.]/g,'').replace(',','.')):null;
  let dt='';if(/^\d{4}-\d{2}-\d{2}$/.test(dv)){dt=new Date(dv+'T12:00').toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}
  const rc=ent?((CFG.pedido&&CFG.pedido.entrega)||'Entrega')+': '+en:((CFG.pedido&&CFG.pedido.retirada)||'Retirar na loja');
  const pgLine=pg?`\nPagamento: ${pg}${trVal?` (troco para ${brl(trVal)})`:''}`:'';
  const msg=`${fill(CFG.saudacao)}\n\n${items}\n\n*Total: ${brl(t)}*${pend?' (valores a confirmar)':''}`+(nm?`\n\nNome: ${nm}`:'')+(dt?`\nData: ${dt}`:'')+`\n${rc}`+pgLine+(ob?`\nObservações: ${ob}`:'');
  const s=$('send');s.href=`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;s.setAttribute('aria-disabled',cart.length?'false':'true');
}
$('send').addEventListener('click',e=>{const v=checkForm();if(!v.ok){e.preventDefault();$('err').textContent=v.msg;$('err').hidden=false;if(v.el)$(v.el).focus();return}$('err').hidden=true});
$('clrBtn').onclick=()=>{cart.length=0;save();$('err').hidden=true;bag()};
['nm','dt','ob','en','tr'].forEach(id=>$(id).addEventListener('input',()=>{$('err').hidden=true;link()}));$('dt').addEventListener('change',()=>{$('err').hidden=true;link()});
const open=()=>{bag();$('sheet').classList.add('on');document.body.style.overflow='hidden';$('shX').focus()};
const close=()=>{$('sheet').classList.remove('on');document.body.style.overflow=''};
$('bagBtn').onclick=open;$('barBtn').onclick=open;$('shX').onclick=close;$('shBg').onclick=close;
render();bag();par();
document.fonts&&document.fonts.ready.then(lay);let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;lay()}});
}

function fitNm(){const ns=[...document.querySelectorAll('.card .nm')];if(!ns.length)return;const g=document.getElementById('grid');g.style.setProperty('--nmf','100px');let k=1e9;ns.forEach(n=>{const c=n.parentElement,cs=getComputedStyle(c),av=c.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-18;if(n.scrollWidth>0)k=Math.min(k,100*av/n.scrollWidth)});if(k<1e9)g.style.setProperty('--nmf',Math.floor(Math.min(k,44))+'px')}
addEventListener('resize',fitNm);document.fonts&&document.fonts.ready.then(fitNm);
(()=>{const nv=document.querySelector('.nav'),st=document.getElementById('stage');const f=()=>{nv.classList.toggle('solid',scrollY>40);nv.classList.toggle('pst',!!st&&scrollY>st.offsetHeight-nv.offsetHeight)};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()})();