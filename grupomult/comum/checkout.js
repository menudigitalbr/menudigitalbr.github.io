/* Grupo Mult · Sacola, entrega, pagamento e acompanhamento (o mesmo código atende as duas lojas).
   Veio da MultClean aprovada. Mudou: chaves por loja, itens sem preço ("a confirmar") e código do Saurus em cada item. */
window.CHECKOUT=function(ctx){
const {$,esc,brl,CFG,cart,save,orc}=ctx; // orc = modo orçamento: só produtos e dados da empresa, sem entrega, pagamento nem "se faltar"
const PED=orc?'orçamento':'pedido';
const doc=ctx.doc,DP=doc&&window.ORCAMENTO.paraPedido(doc); // pedido a partir de um orçamento aprovado: produtos, desconto e frete não mudam
const PK='gm-'+CFG.id,K_PED=PK+'-pedidos',K_SEQ=PK+'-seq',K_EST=PK+'-estado',LOJA=CFG.nome;
const PHONE=String(CFG.whatsapp||'').replace(/\D/g,''),PHONE_FMT=CFG.whatsappFormatado||'';
const fill=t=>String(t).split('{loja}').join(LOJA);
const ck={st:1,cup:null,rec:'ret',qd:'agora',dia:'',per:'',pay:'pix',avF:false,busy:false};
try{localStorage.removeItem(PK+'-falta')}catch(e){} // até 28/12/2026 guardava uma escolha automática
// Se um produto faltar (comum/falta.js): c.falta é a escolha do cliente. Não existe escolha automática: sem ela, o pedido não passa da etapa 1 (pedido da dona, 28/12/2026)
const ftDe=c=>c.falta==='trocar'&&!c.sub?'':c.falta||'',semF=()=>orc?[]:cart.filter(c=>!c.al&&!ftDe(c)),temAl=()=>cart.some(c=>c.al);
function sums(){let t=0,pend=false;cart.forEach(c=>{if(c.price==null)pend=true;else t+=c.price*c.q});return {t:Math.round(t*100)/100,pend}}
let bagA=null; // quantos itens havia, para o contador só pulsar quando entra produto
function bag(){
  const n=cart.reduce((a,c)=>a+(c.al?1:c.q),0),{t,pend}=sums(); // aluguel conta como 1 item, não pelas diárias
  if(bagA!=null&&n>bagA)MOVIMENTO.pulsa($('bagN'));bagA=n;$('bagN').textContent=n;$('barN').textContent=n+(n===1?' item · Ver '+PED:' itens · Ver '+PED);$('barT').textContent=(t||!pend?brl(t):'')+(pend?(t?' +':'a confirmar'):'');$('pend').hidden=!pend;
  $('bar').classList.toggle('on',cart.length>0);
  $('lines').innerHTML=cart.map((c,k)=>`<div class="line"><span class="t">${esc(c.name)}</span>${doc?`<span class="qfx">${c.q} ${c.q>1?'unidades':'unidade'}</span>`:`<div class="qty"><button type="button" data-lq="${k}" data-d="-1"${c.q<2?' disabled':''} aria-label="Menos um: ${esc(c.name)}">−</button><input inputmode="numeric" maxlength="4" value="${c.q}" data-lqi="${k}" aria-label="Quantidade: ${esc(c.name)}"><button type="button" data-lq="${k}" data-d="1" aria-label="Mais um: ${esc(c.name)}">+</button></div>`}<span class="s">${c.al?'<span>'+c.q+(c.q>1?' diárias':' diária')+' de '+brl(c.price)+', só retirada na loja</span>':c.det?'<span>'+esc(c.det)+'</span>':''}<span class="price">${c.price==null?'preço sob consulta':brl(c.price*c.q)}</span><button type="button" class="tir" data-lx="${k}" aria-label="Remover do ${PED}: ${esc(c.name)}"><svg class="lix" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>Remover</button></span>${c.al||orc?'':`<button type="button" class="fbt${ftDe(c)?'':' at'}" data-fk="${k}"><span><small>${ftDe(c)==='trocar'?'✓ Se faltar, substituir por:':ftDe(c)?'✓ Se faltar:':'Se este produto faltar:'}</small><b>${esc(ftDe(c)==='trocar'?FALTA.prod(c.sub):ftDe(c)?FALTA.nome(ftDe(c),{}):'O que a loja deve fazer?')}</b></span><em>${ftDe(c)?'Alterar':'Escolher'}</em></button>${ck.avF&&!ftDe(c)&&semF().length===1?AVF:''}`}</div>`).join('')||'<div class="empty"><p><b>Seu '+PED+' está vazio.</b></p><p>Volte para a loja e toque em “Adicionar” nos produtos.</p><button type="button" class="btn1" data-vz>Escolher produtos</button></div>';
  ftG();link();ctx.mudou&&ctx.mudou();
}
// Dois ou mais produtos sem escolha: um toque resolve todos. Com um só, basta o botão embaixo dele
const AVF='<p class="ef" role="alert">Para continuar, escolha o que a loja deve fazer se faltar produto.</p>';
function ftG(){const n=semF().length,t=cart.filter(c=>!c.al).length,w=$('ftG');if(!n)ck.avF=false;w.hidden=n<2;if(n<2){w.innerHTML='';return}
  w.innerHTML=`<p><b>Se faltar algum produto, o que a loja deve fazer?</b>${n===t?'Escolha para todos ou decida em cada produto abaixo.':'Vale para os '+n+' produtos que ainda estão sem escolha.'}</p>${ck.avF?AVF:''}<div class="opts2"><button type="button" class="opt" data-fg="similar"><b>Enviar um item similar</b><small>A loja escolhe e avisa. Se custar mais, você paga a diferença.</small></button><button type="button" class="opt" data-fg="retirar"><b>Retirar do pedido</b><small>Se você pagar no Pix, a loja devolve o valor.</small></button></div>`}
$('ftG').addEventListener('click',e=>{const b=e.target.closest('[data-fg]');if(!b)return;semF().forEach(c=>{c.falta=b.dataset.fg;delete c.sub});save();bag();const f=$('lines').querySelector('.fbt');f&&f.focus({preventScroll:true})});
// leva até a escolha que falta
function pedeF(){ck.avF=true;bag();const x=$('ftG').hidden?$('lines').querySelector('.fbt.at'):$('ftG');if(x){x.scrollIntoView({block:'center',behavior:'smooth'});(x.id?x.querySelector('.opt'):x).focus({preventScroll:true})}}
$('lines').addEventListener('click',e=>{if(e.target.closest('[data-vz]')){close();return}const f=e.target.closest('[data-fk]');if(f){fsAbre(+f.dataset.fk);return}const x=e.target.closest('[data-lx]');if(x){cart.splice(+x.dataset.lx,1);save();bag();return}const t=e.target.closest('[data-lq]');if(!t)return;const c=cart[+t.dataset.lq];c.q+=+t.dataset.d;if(c.q<1)cart.splice(+t.dataset.lq,1);save();bag()});
$('lines').addEventListener('change',e=>{const t=e.target.closest('[data-lqi]');if(!t)return;const c=cart[+t.dataset.lqi],v=Math.min(9999,parseInt(t.value.replace(/\D/g,''),10)||0);if(v<1)cart.splice(+t.dataset.lqi,1);else c.q=v;save();bag()});

// ---------- Checkout em etapas, cupom, entrega/retirada, horário B2B por dia, Pix local e acompanhamento ----------
const LJ=CFG.loja||{},HO=LJ.horario||{},EN=LJ.entrega||{},RT=LJ.retirada||{};
let ULT=null;try{ULT=JSON.parse(localStorage.getItem(PK+'-ultimo')||'null')}catch(e){}
if(orc||ULT&&(!ULT.id||Date.now()-(ULT.em||0)>7*864e5))ULT=null;

const r2=v=>Math.round(v*100)/100;
const hm=t=>{const [h,m]=String(t||'08:00').split(':').map(Number);return h*60+(m||0)};
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const hhmm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const DIAS=HO.dias||[1,2,3,4,5,6],FECH=HO.fechado||[];
function janelaDia(dow){
  if(HO.porDia&&HO.porDia[dow])return [hm(HO.porDia[dow][0]),hm(HO.porDia[dow][1])];
  if(!DIAS.includes(dow))return null;
  return [hm(HO.abre||'08:00'),hm(HO.fecha||'18:00')];
}
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
function abertoAgora(){
  const d=new Date(),j=janelaDia(d.getDay());
  if(!j||FECH.includes(ymd(d).slice(5)))return false;
  return nowMin()>=j[0]&&nowMin()<j[1]-15;
}
const antMax=()=>cart.reduce((m,c)=>Math.max(m,c.ant||0),0);
// Agendamento por período, a partir do dia seguinte: a loja não consegue prometer hora exata (pedido da dona, 22/12/2026)
const PER={manha:['Manhã','de manhã'],tarde:['Tarde','à tarde']},MEIO=720;
const hora=m=>Math.floor(m/60)+'h'+(m%60?pad(m%60):'');
function periodos(dstr){
  const j=janelaDia(new Date(dstr+'T12:00').getDay());
  if(!j||FECH.includes(dstr.slice(5)))return [];
  const out=[];
  if(j[0]<MEIO)out.push(['manha',j[0],Math.min(MEIO,j[1])]);
  if(j[1]>MEIO)out.push(['tarde',Math.max(MEIO,j[0]),j[1]]);
  return out;
}
function diasDisp(){
  const out=[],d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+Math.max(1,antMax()));
  for(let i=0;i<(HO.diasParaFrente||10)+7&&out.length<(HO.diasParaFrente||10);i++){
    const s=ymd(d);if(periodos(s).length)out.push(s);d.setDate(d.getDate()+1);
  }
  return out;
}
const fdia=s=>{const d=new Date(s+'T12:00');return {w:d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.',''),n:pad(d.getDate()),m:d.toLocaleDateString('pt-BR',{month:'short'}).replace('.',''),l:d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}};
// "O quanto antes" vale também com a loja fechada: o texto mostra a data certa (pedido da dona, 22/12/2026)
const hojeS=()=>ymd(new Date());
function proxUtil(){const d=new Date();d.setHours(12,0,0,0);for(let i=0;i<40;i++){d.setDate(d.getDate()+1);const s=ymd(d);if(periodos(s).length)return s}return ''}
// próxima abertura: hoje, se ainda não abriu, ou o próximo dia útil
const proxAtende=()=>{const h=hojeS();return periodos(h).length&&nowMin()<janelaDia(new Date().getDay())[0]?h:proxUtil()};
const naDia=s=>s===hojeS()?'hoje':([0,6].includes(new Date(s+'T12:00').getDay())?'no ':'na ')+fdia(s).l;
const abreMin=s=>janelaDia(new Date(s+'T12:00').getDay())[0];
const minutos=t=>{const h=/(\d+)\s*h/i.exec(t),m=/(\d+)\s*min/i.exec(t);return (h?+h[1]*60:0)+(m?+m[1]:0)};
// retirada: o prazo normal só vale se couber antes de a loja fechar
function retTxt(){const t=RT.tempo||'';if(abertoAgora()&&nowMin()+minutos(t)<=janelaDia(new Date().getDay())[1])return t;const s=proxAtende();return s?'Pronto '+naDia(s)+(abreMin(s)<MEIO?', pela manhã':', a partir das '+hora(abreMin(s))):t}
// entrega: "o próximo dia útil" vira a data
function entTxt(){if(doc&&doc.ent&&doc.ent.b===ORCAMENTO.FORA)return 'Prazo a combinar com a loja';const t=EN.tempo||'',s=proxUtil();return s?t.replace(/(^|\s)(n?)o próximo dia útil/i,(z,a,n)=>a+(n?naDia(s):fdia(s).l)):t}
const telD=()=>$('tel').value.replace(/\D/g,'');
// ---------- Boleto bancário ----------
// regras em comum/boleto.js: só CNPJ, prazo conforme o valor da compra
if(!(LJ.pix||{}).chave)document.querySelector('#pays [data-p=pix] small').textContent='A loja envia a chave pelo WhatsApp';
const BT=window.BOLETO,BOL=BT.cfg(LJ.boleto);
const dBR=s=>{if(!s)return '';const [y,m,d]=String(s).slice(0,10).split('-');return d+'/'+m+'/'+y};
const {docFmt,docOk}=window.NOTA; // também usados na nota fiscal
const bolTxt=b=>b?b.dias+' dia'+(b.dias>1?'s':'')+' · vence '+dBR(b.vencimento):'';
// valor() = compra sem a entrega; tipo() = entrega ou retirada
function mkBol(root,idp,valor,tipo){
  const st={cnpj:'',reserva:'pix',ciente:false};
  root.className='bolw';
  root.innerHTML=`<div class="anl"><b>Boleto sujeito à análise do CNPJ</b><p>Antes de liberar, a ${esc(LOJA)} analisa o cadastro da empresa. O boleto pode não ser aprovado, e o pedido só entra em separação depois da aprovação.</p></div>
    <p class="bpr" id="${idp}R" aria-live="polite"></p>
    <details class="bfx"><summary>Prazos por valor da compra</summary><dl>${BT.linhas(BOL).map(l=>`<dt>${esc(l[0])}</dt><dd>${esc(l[1])}</dd>`).join('')}</dl></details>
    <label for="${idp}C">${BOL.soCnpj?'CNPJ da empresa':'CNPJ ou CPF'}</label><input id="${idp}C" inputmode="numeric" maxlength="18" placeholder="00.000.000/0000-00" autocomplete="off">
    <p class="lbr" id="${idp}L">Se o boleto não for aprovado, como prefere pagar?</p>
    <div class="brs" role="group" aria-labelledby="${idp}L">${BT.OUTRAS.map(p=>`<button type="button" data-rv="${p}"></button>`).join('')}</div>
    <label class="cie" id="${idp}T"><input type="checkbox" id="${idp}K"><span>Autorizo a análise do CNPJ e estou ciente de que o boleto pode não ser aprovado.</span></label>`;
  const q=s=>root.querySelector(s),R=q('#'+idp+'R'),Cn=q('#'+idp+'C'),Ck=q('#'+idp+'K');
  function ui(){
    const n=BT.dias(BOL,valor());
    R.innerHTML=n?`<b>Prazo de ${n} dia${n>1?'s':''}</b><span>Vence em ${dBR(BT.vence(n))}</span>`:'';
    root.querySelectorAll('[data-rv]').forEach(b=>{b.textContent=BT.nome(b.dataset.rv,tipo());b.setAttribute('aria-pressed',b.dataset.rv===st.reserva)});
  }
  root.addEventListener('click',e=>{const b=e.target.closest('[data-rv]');if(b){st.reserva=b.dataset.rv;ui()}});
  Cn.addEventListener('input',()=>{Cn.value=docFmt(Cn.value);st.cnpj=Cn.value});
  Ck.addEventListener('change',()=>{st.ciente=Ck.checked});
  return {
    ui,cnpj:()=>st.cnpj,
    set(b){st.cnpj=(b&&b.cnpj)||st.cnpj||'';st.reserva=(b&&b.reserva)||'pix';st.ciente=Ck.checked=!!(b&&b.autorizou_em);Cn.value=st.cnpj;ui()},
    get(){
      const n=BT.dias(BOL,valor());
      if(!n)return {ok:false,msg:'Boleto disponível em compras a partir de '+brl(BOL.minimo)+'.'};
      const ok=BOL.soCnpj?BT.cnpjOk(st.cnpj):docOk(st.cnpj);
      if(!ok)return {ok:false,foco:idp+'C',msg:!st.cnpj?(BOL.soCnpj?'Informe o CNPJ da empresa.':'Informe o CNPJ ou CPF.'):(BOL.soCnpj&&st.cnpj.replace(/\D/g,'').length===11?'O boleto é só para empresas. Informe um CNPJ.':'Documento inválido. Confira os números.')};
      if(!st.ciente)return {ok:false,foco:idp+'T',msg:'Marque a autorização para continuar com boleto.'};
      return {ok:true,data:{modo:'faixa',dias:n,vencimento:BT.vence(n),cnpj:docFmt(st.cnpj),reserva:st.reserva,autorizou_em:new Date().toISOString()}};
    }
  };
}
const compraUlt=()=>{const o=ULT&&readOrders().find(x=>x.id===ULT.id);return o?BT.valor(o):0};
// endereços com campos padronizados (comum/endereco.js): entrega, contrato do aluguel, nota e orçamento
const EDC=window.ENDERECO;let pronto=false,baiAnt='';
const freteDe=(b,v)=>{const t=ORCAMENTO.taxa(EN,v,b);return t==null?'a confirmar':t?brl(t):'grátis'};
const ENC=EDC.campos($('enZ'),'en',{ids:{Rua:'en',Cpl:'cpl'},lista:()=>EN.bairros||[],rotulo:b=>{const k=calc();return ck.cup&&k.frete?'grátis':freteDe(b[0],r2(k.sub-k.desc))},sel:n=>{const i=(EN.bairros||[]).findIndex(b=>b[0]===n);$('bai').value=i<0?'':String(i)},muda:()=>{if(!pronto)return;const b=ENC.get().bairro;if(b&&baiAnt&&b!==baiAnt)$('nfP').value='';if(b)baiAnt=b;sumHTML('sum2',2);$('er2').hidden=true}}); // mudou o bairro: o CEP da entrega anterior não vale
const CTC=EDC.campos($('ctZ'),'ct',{cep:1,cidade:1}),NFE=EDC.campos($('nfZ'),'ne',{cep:1,cidade:1});
const BOL3=mkBol($('bolW'),'bol',()=>{const k=calc();return k.sub-k.desc},()=>ck.rec==='ent'?'entrega':'retirada'),BOL4=mkBol($('bolW2'),'bol2',compraUlt,()=>ULT?ULT.tipo:'retirada');
['input','click'].forEach(ev=>{$('bolW').addEventListener(ev,()=>{$('er3').hidden=true});$('bolW2').addEventListener(ev,()=>{$('er4').hidden=true})});
const bolOk=v=>BT.dias(BOL,v)!=null;
function bolBtnUI(){
  const b=$('pBol');if(!b)return;b.hidden=!BOL.ativo;
  const k=calc(),al=temAl(),ok=!al&&bolOk(k.sub-k.desc);b.disabled=!ok; // aluguel não é vendido no boleto (dona, 23/12/2026)
  BOL3.ui();
  b.querySelector('small').innerHTML=ok?(BOL.soCnpj?'Só para empresas, sujeito à análise do CNPJ':'Pagamento a prazo, sujeito à análise da loja'):al?`<span class="bmin">Indisponível para aluguel${cart.some(c=>!c.al)?'. Para pagar os outros produtos no boleto, faça um pedido separado':''}</span>`:`<span class="bmin">Disponível em compras a partir de ${esc(brl(BOL.minimo))}${BOL.soCnpj?', só para CNPJ':''}</span>`;
  if(!ok&&ck.pay==='boleto'){ck.pay='pix';press($('pays'),$('pays').querySelector('[data-p=pix]'));$('bolW').hidden=true}
}
function calc(){
  if(doc)return {sub:DP.subtotal,pend:DP.valor_pendente,desc:DP.desconto,taxa:DP.taxa,frete:false,fp:!!DP.frete_pendente,ip:DP.itens.some(i=>i.preco==null),total:DP.total};
  const {t,pend}=sums(),c=ck.cup;let desc=0,taxa=0,frete=false,fp=false;
  if(c&&t>=(c.minimo||0)){
    if(c.tipo==='pct')desc=r2(t*c.valor/100);
    if(c.tipo==='valor')desc=Math.min(t,c.valor);
    if(c.tipo==='frete')frete=true;
  }
  // fp = bairro sem taxa cadastrada: a loja confirma o frete antes de cobrar
  if(ck.rec==='ent'){const e=ENC.get();if(!e.bairro&&!e.outro)taxa=null;else{taxa=frete&&!e.outro?0:ORCAMENTO.taxa(EN,r2(t-desc),e.outro?'':e.bairro);fp=taxa==null}}
  return {sub:t,pend:pend||fp,ip:pend,desc,taxa,frete,fp,total:r2(t-desc+(taxa||0))};
}
function sumHTML(id,etapa){
  const k=calc(),rows=[['Subtotal',brl(k.sub)]];
  if(doc){if(k.desc)rows.push(['Desconto','− '+brl(k.desc),'neg']);rows.push([ORCAMENTO.freteNome(doc),ORCAMENTO.freteTxt(doc)]);if(etapa===2)rows.push([k.pend?'Total parcial':'Total',brl(k.total)]);$(id).innerHTML=rows.map(r=>`<dt>${esc(r[0])}</dt><dd class="${r[2]||''}">${esc(r[1])}</dd>`).join('');return k}
  if(k.desc)rows.push(['Desconto ('+ck.cup.codigo+')','− '+brl(k.desc),'neg']);
  if(ck.cup&&ck.cup.tipo==='frete'&&k.sub>=(ck.cup.minimo||0))rows.push(['Cupom '+ck.cup.codigo,'entrega grátis','neg']);
  if(orc)rows.push(['Frete','calculado na próxima etapa']);
  else if(etapa===1)rows.push(temAl()?['Retirada na loja','grátis']:['Entrega',GA()>0&&k.sub-k.desc>=GA()?'grátis':semTaxa()?'grátis a partir de '+brl(GA()):'calculada na próxima etapa']);
  else if(ck.rec==='ent'){const b=ENC.get().bairro;rows.push(['Entrega'+(b?' ('+b+')':''),k.fp?'a confirmar pela loja':k.taxa==null?'escolha o bairro':k.taxa===0?'grátis':brl(k.taxa)])}
  else rows.push(['Retirada na loja','grátis']);
  if(k.ip)rows.push(['Itens sob consulta','a confirmar']);
  if(etapa===2)rows.push([k.pend?'Total parcial':'Total',brl(k.total)]);
  $(id).innerHTML=rows.map(r=>`<dt>${esc(r[0])}</dt><dd class="${r[2]||''}">${esc(r[1])}</dd>`).join('');
  return k;
}
function cupMsg(){
  const m=$('cpM'),c=ck.cup;if(!c){m.hidden=true;return}
  const {t}=sums();m.hidden=false;
  if(t<(c.minimo||0)){m.className='cpm no';m.textContent='Cupom '+c.codigo+' válido em compras a partir de '+brl(c.minimo)+'. Faltam '+brl(c.minimo-t)+'.'}
  else{m.className='cpm ok';m.textContent='Cupom '+c.codigo+' aplicado: '+c.texto+'.'}
}
function link(){
  cupMsg();const k=sumHTML('sum1',1);{const v=doc?k.total:k.sub-k.desc;$('tot').textContent=brl(v);$('go1').textContent='Continuar'+(cart.length&&!k.ip?' · '+brl(v):'')}
  extrasLink();
  if(ck.st>=2)sumHTML('sum2',2);
  if(ck.st===3)resumo();
  if(!cart.length&&ULT){const u=readOrders().find(x=>x.id===ULT.id);$('bar').classList.add('on');$('barN').textContent=u&&u.status==='cancelado'?'Pedido nº '+ULT.numero+' cancelado':ULT.env===2||(ULT.st&&ULT.st!=='pre_venda')?'Acompanhar pedido nº '+ULT.numero:'Falta enviar o pedido nº '+ULT.numero;$('barT').textContent=brl(ULT.total)}
}
function ckGo(n){
  if((n===2||n===3)&&semF().length){if(ck.st!==1)ckGo(1);return pedeF()}
  if(n===3&&ck.al!==temAl())n=2; // aluguel entrou ou saiu do pedido: volta para receber e dados do contrato
  const de=ck.st;ck.st=n;document.querySelectorAll('.st').forEach(s=>s.hidden=+s.dataset.st!==n);
  $('sh').textContent=['',orc?'Seu orçamento':'Seu pedido','Seus dados','Pagamento','Seu pedido','Dados da empresa'][n];
  $('ckS').hidden=n===4;[...$('ckS').children].forEach((li,i)=>{const e=n===5?2:n;li.className=i+1===e?'on':i+1<e?'ok':''});
  $('ckB').hidden=!(n===2||n===3||n===5||(n===4&&cart.length));
  if(n===2){ck.al=temAl();recUI();preencher();nfUI();prep2();sumHTML('sum2',2)}
  if(n===3)resumo();
  if(n===5&&ctx.entUI)ctx.entUI();
  if(n===4)showDone();
  $('pane').scrollTop=0;
  if(de!==n&&$('sheet').classList.contains('on'))MOVIMENTO.entra(document.querySelector('.st[data-st="'+n+'"]'),n>de?1:-1);
}
$('ckB').onclick=()=>ckGo(ck.st>=4?1:ck.st-1);

// Cupom
$('cpH').textContent=LJ.dicaCupom||'';
if(Array.isArray(LJ.cupons)&&LJ.cupons.length)$('cp').placeholder='Ex.: '+LJ.cupons[0].codigo;
['coFine','payNo','sendH'].forEach(id=>{const el=$(id);if(el)el.textContent=el.textContent.split('{fone}').join(PHONE_FMT)});
function aplicar(){
  const v=$('cp').value.trim().toUpperCase(),c=(LJ.cupons||[]).find(x=>x.codigo===v),m=$('cpM');
  if(!v){ck.cup=null;m.hidden=true;link();return}
  if(!c){ck.cup=null;link();m.hidden=false;m.className='cpm no';m.textContent='Cupom inválido. Confira o código.';return}
  ck.cup=c;link();
}
$('cpA').onclick=aplicar;
$('cp').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();aplicar()}});
$('go1').onclick=()=>{if(cart.length)ckGo(orc?5:2)};

// Etapa 2: entrega e agendamento B2B
function tempos(){$('retT').textContent=retTxt();$('entT').textContent=temAl()?'Indisponível com aluguel':[entTxt(),EN.minimo?'Pedido a partir de '+brl(EN.minimo).replace(' ','\u00a0'):''].filter(Boolean).join('. ')}
tempos();
$('retW').textContent='Retirada em: '+(RT.endereco||'balcão da loja')+'.';
$('bai').insertAdjacentHTML('beforeend',(EN.bairros||[]).map((b,i)=>`<option value="${i}">${esc(b[0])}</option>`).join(''));pronto=true;
const nomesDias=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function press(box,b){[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b))}
// o aluguel é só com retirada na loja (dona, 23/12/2026)
function recUI(){
  $('ctD').hidden=!temAl();$('nm').previousElementSibling.textContent=temAl()?'Seu nome completo ou empresa (vai no contrato)':'Seu nome ou empresa';
  const al=temAl(),b=$('rec').querySelector('[data-r=ent]'),so=cart.every(c=>c.al);b.disabled=al;$('alW').hidden=!al;
  $('alW').textContent='O aluguel da enceradeira é só com retirada na loja.'+(so?'':' Para receber os outros produtos em casa, faça um pedido separado para eles.');
  if(al&&ck.rec==='ent'){ck.rec='ret';press($('rec'),$('rec').querySelector('[data-r=ret]'));$('entW').hidden=true;$('retW').hidden=false;recLbl()}
}
$('ctC').addEventListener('input',()=>{$('ctC').value=docFmt($('ctC').value)});
const contaEmp=()=>{try{const c=JSON.parse(localStorage.getItem('gm-conta-teste')||'null');return c&&c.doc?c:null}catch(e){return null}};
const endDe=C=>{const e=C.get();return {endereco:[EDC.junta(e),e.bairro].filter(Boolean).join(', '),cep:e.cep,cidade:e.cidade||'Anápolis - GO'}};
const locDe=()=>temAl()?{doc:$('ctC').value.trim(),...endDe(CTC)}:null;
// ---------- Nota fiscal: o cliente pede aqui, a loja emite no Saurus e envia pelo painel (comum/nota.js) ----------
const NF=window.NOTA,nfPor=()=>$('nfO').querySelector('[aria-pressed=true]').dataset.n,NFC={doc:'nfC',nome:'nfN',email:'nfM'};
// a nota usa o endereço da entrega quando a pessoa deixa a caixinha marcada
const nfMes=()=>ck.rec==='ent'&&!doc&&!temAl()&&$('nfX').checked;
function nfUI(){
  const on=$('nfK').checked,al=temAl();$('nfW').hidden=!on;$('nfD').hidden=al;$('nfA').hidden=!al;
  $('nfXW').hidden=ck.rec!=='ent'||!!doc||al;$('nfPW').hidden=!nfMes();$('nfZ').hidden=nfMes();
  $('nfSW').hidden=!NF.ehCnpj(al?$('ctC').value:$('nfC').value);$('nfMW').hidden=nfPor()!=='email';
}
const nfDe=()=>{
  if(!$('nfK').checked)return null;const al=temAl(),v=i=>$(i).value.trim(),doc=al?v('ctC'):v('nfC'),por=nfPor();
  return {doc,nome:al?v('nm'):v('nfN'),...(nfMes()?{...endDe(ENC),cep:v('nfP')}:endDe(al?CTC:NFE)),ie:NF.ehCnpj(doc)?v('nfS'):'',por,email:por==='email'?v('nfM'):''};
};
$('nfK').addEventListener('change',()=>{
  if($('nfK').checked&&!temAl()){ // aproveita o que a pessoa já preencheu
    const poe=(i,v)=>{if(v&&!$(i).value.trim())$(i).value=v};
    poe('nfC',BOL3.cnpj());poe('nfN',$('nm').value.trim());
  }
  nfUI();$('er2').hidden=true});
$('nfC').addEventListener('input',()=>{$('nfC').value=docFmt($('nfC').value);nfUI()});
$('ctC').addEventListener('input',nfUI);
$('nfP').addEventListener('input',()=>{$('nfP').value=NF.cepFmt($('nfP').value)});
$('nfX').addEventListener('change',()=>{nfUI();$('er2').hidden=true});
// nomes: pessoa com iniciais maiúsculas; razão social em maiúsculas, como no CNPJ
$('nm').addEventListener('change',()=>{$('nm').value=EDC.pessoa($('nm').value)});
$('nfN').addEventListener('change',()=>{$('nfN').value=NF.ehCnpj($('nfC').value)?$('nfN').value.replace(/\s+/g,' ').trim().toUpperCase():EDC.pessoa($('nfN').value)});
$('nfM').addEventListener('change',()=>{$('nfM').value=$('nfM').value.trim().toLowerCase()});
$('nfO').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press($('nfO'),b);nfUI();if(nfPor()==='email')$('nfM').focus()});
function prep2(){
  const ant=antMax(),ab=abertoAgora(),agoraB=$('qd').querySelector('[data-q=agora]'),I=$('qdI');
  tempos();agoraB.disabled=ant>0;
  $('agoraT').textContent=ant>0?'Indisponível para encomendas':(ck.rec==='ent'?entTxt():retTxt())||'Em breve';
  if(agoraB.disabled&&ck.qd==='agora'){ck.qd='agendado';press($('qd'),$('qd').querySelector('[data-q=agendado]'))}
  if(ant>0){I.hidden=false;I.textContent='Algum item exige '+ant+' dia(s) de antecedência. Escolha uma data abaixo.'}
  else if(!ab){I.hidden=false;const s=proxAtende();I.textContent='A loja está fechada agora, mas você já pode fazer o pedido.'+(s?' Ele será atendido '+naDia(s)+', a partir das '+hora(abreMin(s))+'.':'')}
  else I.hidden=true;
  {const p1=diasDisp()[0];$('agT').textContent=p1?'A partir de '+fdia(p1).l.replace('-feira',''):'Escolha o dia e o período'}
  $('agW').hidden=ck.qd!=='agendado';if(ck.qd==='agendado')diasUI();
}
function diasUI(){
  const ds=diasDisp();if(!ds.includes(ck.dia))ck.dia=ds[0]||'';
  $('dias').innerHTML=ds.map(s=>{const f=fdia(s);return `<button type="button" data-dia="${s}" aria-pressed="${s===ck.dia}" aria-label="${esc(f.l)}"><small>${esc(f.w)}</small><b>${esc(f.n)}</b><small>${esc(f.m)}</small></button>`}).join('');
  const ps=ck.dia?periodos(ck.dia):[],ent=ck.rec==='ent';if(!ps.some(x=>x[0]===ck.per))ck.per=ps.length===1?ps[0][0]:'';
  $('per').innerHTML=ps.map(x=>`<button type="button" class="opt" data-per="${x[0]}" aria-pressed="${x[0]===ck.per}"><b>${PER[x[0]][0]}</b>${ent?'':`<small>das ${hora(x[1])} às ${hora(x[2])}</small>`}</button>`).join('');
  $('perI').textContent=ent?'A entrega chega em algum momento do período escolhido. Não é possível marcar uma hora exata.':'Retire a qualquer momento do período escolhido.';
}
$('dias').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ck.dia=b.dataset.dia;diasUI()});
$('per').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ck.per=b.dataset.per;press($('per'),b);$('per').classList.remove('ruim');document.querySelectorAll('.ef').forEach(x=>x.remove());$('er2').hidden=true});
function recLbl(){const e=ck.rec==='ent';$('ceT').textContent=e?'Cartão na entrega':'Cartão na retirada';$('dnT').textContent=e?'Pago na entrega':'Pago na retirada'}
recLbl();
$('rec').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press($('rec'),b);ck.rec=b.dataset.r;$('entW').hidden=ck.rec!=='ent';$('retW').hidden=ck.rec==='ent';recLbl();nfUI();prep2();sumHTML('sum2',2);$('er2').hidden=true});
$('qd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;press($('qd'),b);ck.qd=b.dataset.q;prep2()});
$('bai').addEventListener('change',()=>{const i=$('bai').value;ENC.escolhe(i===''?'':EN.bairros[+i][0])});
$('tel').addEventListener('input',()=>{let d=telD().slice(0,11),v=d;if(d.length>2)v='('+d.slice(0,2)+') '+d.slice(2);if(d.length>7)v='('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4);$('tel').value=v});
// o aviso aparece junto do campo que faltou, não só no fim da tela
function erro(id,msg,foco){const e=$(id);e.textContent=msg;e.hidden=false;document.querySelectorAll('.ef').forEach(x=>x.remove());document.querySelectorAll('.ruim').forEach(x=>x.classList.remove('ruim'));
  if(foco){const f=$(foco);f.classList.add('ruim');f.insertAdjacentHTML('afterend','<p class="ef">'+esc(msg)+'</p>');f.focus({preventScroll:true});f.scrollIntoView({block:'center',behavior:'smooth'});f.addEventListener('input',()=>{f.classList.remove('ruim');const n=f.nextElementSibling;if(n&&n.classList.contains('ef'))n.remove();e.hidden=true},{once:true})}return false}
function val2(){
  const k=calc();$('er2').hidden=true;
  if($('nm').value.trim().length<2)return erro('er2','Informe seu nome.','nm');
  if(telD().length<10)return erro('er2','Informe seu WhatsApp com DDD. Ex.: (62) 99999-9999','tel');
  if(ck.rec==='ent'&&!doc){
    {const x=ENC.falta();if(x)return erro('er2',x[0],x[1])}
    if(EN.minimo&&!k.ip&&k.sub<EN.minimo)return erro('er2','Pedido mínimo para entrega: '+brl(EN.minimo)+'. Faltam '+brl(EN.minimo-k.sub)+'. Adicione mais produtos ou escolha retirar na loja.');
  }
  if(temAl()){
    if(!docOk($('ctC').value))return erro('er2',$('ctC').value.trim()?'CPF ou CNPJ inválido. Confira os números.':'Informe seu CPF ou o CNPJ da empresa.','ctC');
    {const x=CTC.falta();if(x)return erro('er2',x[0],x[1])}
  }
  {let n=nfDe();if(n){const al=temAl(),q=NF.falta({...n,endereco:'Rua 1, 1',cep:'75000000',cidade:'Anápolis',email:'',por:''});if(q)return erro('er2',q[1],al?{doc:'ctC',nome:'nm'}[q[0]]:NFC[q[0]]);
    if(nfMes()){if(n.cep.replace(/\D/g,'').length!==8)return erro('er2','Informe o CEP da entrega, com 8 números.','nfP')}else if(!al){const x=NFE.falta();if(x)return erro('er2',x[0],x[1])}
    n=nfDe();const f=NF.falta(n);if(f)return erro('er2',f[1],NFC[f[0]]||'nfC')}}
  if(ck.qd==='agendado'&&!ck.dia)return erro('er2','Escolha o dia.');
  if(ck.qd==='agendado'&&!ck.per)return erro('er2','Escolha manhã ou tarde.','per');
  if(ck.qd==='agora'&&antMax()>0)return erro('er2','Este pedido precisa de agendamento. Escolha o dia e o período.');
  return true;
}
$('go2').onclick=()=>{if(!val2())return;const n=nfDe();if(n&&NF.ehCnpj(n.doc)&&!BOL3.cnpj())BOL3.set({cnpj:n.doc});ckGo(3)};

// Etapa 3: pagamento e resumo
// ---------- Janela "Se este produto faltar", aberta pela sacola ----------
const fs={k:-1,v:'',sub:null,l:[],volta:null};
function fsUI(){
  $('fsO').querySelectorAll('[data-ft]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ft===fs.v));
  $('fsR').innerHTML=fs.l.map((x,i)=>`<button type="button" data-fr="${i}" aria-pressed="${fs.v==='trocar'&&fs.sub.pid===x.pid}"><span class="tl">${x.fig}</span><span><b>${esc(x.nome)}</b>${x.det?`<small>${esc(x.det)}</small>`:''}</span><span class="price">${brl(x.preco)}</span></button>`).join('');
  $('fsK').disabled=!fs.v;$('fsK').textContent=fs.v?'Confirmar escolha':'Escolha uma opção';
  $('fsT').hidden=fs.v==='trocar'||cart.filter(c=>!c.al).length<2;
}
function fsAbre(k){
  const c=cart[k];if(!c)return;fs.k=k;fs.v=ftDe(c);fs.sub=fs.v==='trocar'?c.sub:null;fs.volta=k;fs.l=ctx.similares(c.pid);
  if(fs.sub&&!fs.l.some(x=>x.pid===fs.sub.pid)){const x=ctx.produto(fs.sub.pid);if(x)fs.l.unshift(x)}
  const p=ctx.produto(c.pid);$('fsI').innerHTML=`<span class="tl">${p?p.fig:''}</span><span><b>${esc(c.name)}</b><small>${[c.det&&esc(c.det),c.price==null?'preço sob consulta':brl(c.price)].filter(Boolean).join(' · ')}</small></span>`;
  $('fsS').hidden=!fs.l.length;$('fsA').checked=false;fsUI();$('fs').hidden=false;document.querySelector('.fsc').scrollTop=0;$('fsO').querySelector('[data-ft=similar]').focus({preventScroll:true});
}
function fsFecha(){if($('fs').hidden)return false;$('fs').hidden=true;const b=$('lines').querySelector(`[data-fk="${fs.volta}"]`);b&&b.focus({preventScroll:true});return true}
$('fsO').addEventListener('click',e=>{const b=e.target.closest('[data-ft]');if(b){fs.v=b.dataset.ft;fs.sub=null;fsUI()}});
$('fsR').addEventListener('click',e=>{const b=e.target.closest('[data-fr]');if(!b)return;const x=fs.l[+b.dataset.fr];fs.v='trocar';fs.sub={pid:x.pid,nome:x.nome,det:x.det,preco:x.preco};fsUI();$('fsR').children[+b.dataset.fr].focus({preventScroll:true})});
$('fsK').onclick=()=>{const c=cart[fs.k];if(c){
  if(fs.v!=='trocar'&&$('fsA').checked&&!$('fsT').hidden){cart.forEach(x=>{if(!x.al){x.falta=fs.v;delete x.sub}})}
  else{c.falta=fs.v;if(fs.v==='trocar')c.sub=fs.sub;else delete c.sub}
  save();const y=$('pane').scrollTop;bag();$('pane').scrollTop=y}fsFecha()};
$('fsX').onclick=$('fsBg').onclick=fsFecha;
$('mini').addEventListener('click',e=>{const b=e.target.closest('[data-volta]');if(!b)return;const n=+b.dataset.volta;ckGo(n);const x=n===2?$('nm'):$('lines').querySelector('.fbt.at')||$('lines').querySelector('.fbt');if(x){x.scrollIntoView({block:'center'});x.focus({preventScroll:true})}});
$('pays').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;press($('pays'),b);ck.pay=b.dataset.p;$('trW').hidden=ck.pay!=='dinheiro';$('bolW').hidden=ck.pay!=='boleto';$('er3').hidden=true;resumo()});
function quandoTxt(){return ck.qd==='agendado'?fdia(ck.dia).l+', '+PER[ck.per][1]:'O quanto antes'+(t=>t?' ('+t.charAt(0).toLowerCase()+t.slice(1)+')':'')(ck.rec==='ent'?entTxt():retTxt())}
function payLabel(pay,tipo,troco,bol){
  const lugar=tipo==='entrega'?'na entrega':'na retirada';
  if(pay==='boleto')return 'Boleto bancário'+(bol?' — '+bolTxt(bol):'');
  if(pay==='pix')return 'Pix';
  if(pay==='cartao_online')return 'Cartão online (teste)';
  if(pay==='dinheiro')return 'Dinheiro '+lugar+(troco?' (troco p/ '+brl(troco)+')':' (sem troco)');
  return 'Cartão '+lugar;
}
const itemDe=c=>({pid:c.pid||'',nome:c.name,det:c.det,q:c.q,preco:c.price==null?null:c.price,ean:c.ean||'',un:c.un||'',...(c.al?{al:1}:Object.assign({falta:ftDe(c)},ftDe(c)==='trocar'?{sub:c.sub}:{}))});
function resumo(){
  const k=sumHTML('sum3',3);
  const fo={pagamento:ck.pay,itens:cart.map(itemDe)},fg=FALTA.geral(fo);
  const eu=!$('hiW').hidden,alt=(n,t,b,at)=>`<div class="rsa${at?' at':''}"><span>${t}<b>${esc(b)}</b></span><button type="button" data-volta="${n}">Alterar</button></div>`;
  $('mini').innerHTML=alt(2,'Pedido em nome de ',$('nm').value.trim(),eu)+cart.map((c,i)=>`<p><span>${c.q}× ${esc(c.name)}${(t=>t?`<small>Se faltar: ${esc(t)}</small>`:'')(FALTA.noItem(fo.itens[i],fo))}</span><span>${c.price==null?'a confirmar':esc(brl(c.price*c.q))}</span></p>`).join('')
    +`<p class="mt"><span>${doc?esc(ORCAMENTO.recebe(doc)):ck.rec==='ent'?'Entrega: '+esc(ENC.get().bairro):'Retirada na loja'}</span><span></span></p><p class="mt"><span>${esc(quandoTxt())}</span><span></span></p>`+(fg?alt(1,'Se faltar produto: ',fg):'');
  $('tot3').textContent=brl(k.total);$('fin').textContent='Finalizar pedido'+(k.pend?'':' · '+brl(k.total));bolBtnUI();
  $('pendW').hidden=!k.pend;$('pendW').textContent=(k.ip&&k.fp?'O preço de alguns itens e o frete ainda serão confirmados.':k.fp?'O frete para o seu bairro ainda será confirmado.':'Há itens com preço sob consulta.')+' A loja confirma o valor antes de cobrar. Nada é pago agora.';
  $('ctrW').hidden=!temAl();$('ctrW').textContent=(CFG.aluguel||{}).contrato||'';
}

// Pix BR Code estático com CRC16 real
function crc16(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
const asc=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 ]/g,'').toUpperCase().trim();
function pixPayload(valor,txid){
  const f=(id,v)=>id+pad(v.length)+v,P=LJ.pix||{};
  if(!P.chave)return ''; // loja ainda sem chave: o site não mostra código
  const s=f('00','01')+f('26',f('00','br.gov.bcb.pix')+f('01',PIX.paraCodigo(P.chave)))+f('52','0000')+f('53','986')+f('54',Number(valor).toFixed(2))+f('58','BR')+f('59',asc(P.nome||CFG.nome).slice(0,25))+f('60',asc(P.cidade||'ANAPOLIS').slice(0,15))+f('62',f('05',(txid||'***').replace(/[^A-Za-z0-9]/g,'').slice(0,25)))+'6304';
  return s+crc16(s);
}

// Armazenamento 100% local (por loja)
function readOrders(){try{const a=JSON.parse(localStorage.getItem(K_PED)||'[]');return Array.isArray(a)?a.filter(o=>o&&typeof o==='object'&&o.id&&Array.isArray(o.itens)):[]}catch(e){return []}}
function writeOrders(a){try{localStorage.setItem(K_PED,JSON.stringify(a));return true}catch(e){return false}}
function nextOrderNumber(){
  let n=1000;
  try{n=Math.max(1000,parseInt(localStorage.getItem(K_SEQ)||'1000',10)||1000)}catch(e){}
  readOrders().forEach(o=>{if(o&&+o.numero>n)n=+o.numero});
  n+=1;
  try{localStorage.setItem(K_SEQ,String(n))}catch(e){}
  return n;
}
function buildWaMsg(order,lk){
  const lines=[fill(CFG.saudacao),''];
  lines.push('*Pedido nº '+order.numero+'*'+(order.pagamento==='boleto'?' (pré-venda, boleto em análise)':NAENT(order.pagamento)?' (pré-venda, aguardando confirmação da loja)':' (pré-venda, aguardando pagamento)'));
  lines.push('────────────────');
  order.itens.forEach(c=>{
    const tot=c.preco==null?'a confirmar':brl(c.preco*c.q);
    lines.push('• '+c.q+'× '+c.nome+(c.det?' ('+c.det+')':'')+(c.al?'':' [cód. '+c.pid+']')+' — '+tot);
    {const f=FALTA.noItem(c,order);if(f)lines.push('   Se faltar: '+f)}
  });
  lines.push('────────────────');
  lines.push('Subtotal: '+brl(order.subtotal));
  if(order.desconto>0)lines.push('Desconto'+(order.cupom?' ('+order.cupom+')':'')+': − '+brl(order.desconto));
  if(order.tipo==='entrega')lines.push('Entrega ('+order.bairro+'): '+(order.frete_pendente?'a confirmar pela loja':order.taxa===0?'Grátis':brl(order.taxa)));
  else lines.push('Retirada na loja: Grátis');
  lines.push('*'+(order.valor_pendente?'Total parcial: ':'Total: ')+brl(order.total)+'*'+(order.valor_pendente?' + '+[order.itens.some(i=>i.preco==null)?'itens':'',order.frete_pendente?'frete':''].filter(Boolean).join(' e ')+' a confirmar':''));
  lines.push('');
  lines.push('*Pagamento:* '+payLabel(order.pagamento,order.tipo,order.troco,order.boleto));
  if(order.pagamento==='boleto'&&order.boleto){
    if(order.boleto.cnpj)lines.push('*'+(BOL.soCnpj?'CNPJ':'CNPJ/CPF')+':* '+order.boleto.cnpj);
    if(order.boleto.reserva)lines.push('*Se o boleto não for aprovado:* '+BT.nome(order.boleto.reserva,order.tipo));
    lines.push('_Boleto sujeito à análise do CNPJ. O cliente autorizou a análise._');
  }
  if(FALTA.geral(order))lines.push('*Se faltar produto:* '+FALTA.geral(order));
  lines.push('*Recebimento:* '+(order.tipo==='entrega'?'Entrega — '+order.endereco+' ('+order.bairro+')':'Retirada na loja'));
  lines.push('*Quando:* '+order.quando_txt);
  lines.push('*Cliente:* '+order.nome);
  lines.push('*WhatsApp:* '+order.tel_fmt);
  if(order.locacao)lines.push('*Dados para o contrato do aluguel:* CPF/CNPJ '+order.locacao.doc+'. '+order.locacao.endereco+', CEP '+order.locacao.cep+', '+order.locacao.cidade);
  if(order.nf)lines.push('*Nota fiscal:* '+NF.linhas(order.nf).map(l=>l[0]+': '+l[1]).join('. ')+'. Enviar por '+(order.nf.por==='email'?'e-mail':'WhatsApp'));
  if(order.obs)lines.push('*Observações:* '+order.obs);
  if(doc)lines.push('','*Veio do orçamento nº '+doc.n+':* '+ORCAMENTO.link({...doc,sit:'confirmado',pedido:null,esc:{pay:order.pagamento,nf:order.nf?order.nf.por:'',num:order.numero,quando:order.quando==='agendado'?order.quando_txt:''}}));
  // Na prévia o link só abre no aparelho do cliente; volta para a mensagem quando os pedidos estiverem na nuvem.
  return lines.join('\n');
}

$('fin').onclick=()=>{
  if(ck.busy)return;if(!cart.length)return ckGo(1);if(semF().length)return ckGo(3);if(!val2())return ckGo(2);
  let troco=null;
  if(ck.pay==='dinheiro'&&$('tr').value.trim()){
    troco=parseFloat($('tr').value.replace(/[^\d,.]/g,'').replace(',','.'));
    const k0=calc();if(!(troco>=k0.total))return erro('er3','O troco precisa ser igual ou maior que o total do pedido.','tr');
  }
  let bol=null;
  if(ck.pay==='boleto'){
    if(!BOL.ativo)return erro('er3','Boleto indisponível para este pedido. Escolha outra forma de pagamento.');
    const r=BOL3.get();if(!r.ok)return erro('er3',r.msg,r.foco);
    bol=r.data;
  }
  const k=calc(),bai=doc?DP.bairro:ck.rec==='ent'?ENC.get().bairro:'';
  const ag=ck.qd==='agendado'?new Date(ck.dia+'T'+(ck.per==='tarde'?'12':'08')+':00:00').toISOString():null; // começo do período
  const numero=nextOrderNumber();
  const id=(CFG.sigla||'gm')+'-'+numero+'-'+Math.random().toString(36).slice(2,7);
  const qtxt=quandoTxt();
  const order={
    id,numero,loja:LOJA,lid:CFG.id,
    nome:$('nm').value.trim(),
    tel:telD(),
    tel_fmt:$('tel').value.trim(),
    tipo:ck.rec==='ent'?'entrega':'retirada',
    bairro:bai,
    endereco:doc?DP.endereco:ck.rec==='ent'?ENC.texto():'',
    quando:ck.qd,
    quando_txt:qtxt,
    agendado_para:ag,
    periodo:ck.qd==='agendado'?ck.per:'',
    itens:cart.map(itemDe),
    ...(temAl()?{locacao:locDe()}:{}),
    ...(nfDe()?{nf:nfDe()}:{}),
    ...(doc?{orcamento:DP.orcamento}:{}),
    valor_pendente:k.pend,
    ...(k.fp?{frete_pendente:true}:doc?{frete_loja:true}:{}),
    subtotal:k.sub,
    desconto:k.desc,
    taxa:k.taxa||0,
    total:k.total,
    cupom:ck.cup&&(k.desc||k.frete)?ck.cup.codigo:'',
    pagamento:ck.pay,
    troco:ck.pay==='dinheiro'?troco:null,
    boleto:bol,
    obs:$('ob').value.trim(),
    status:'pre_venda',
    pago:false,
    faturamento_aprovado:false,
    avaliado:false,
    criado_em:new Date().toISOString()
  };
  const all=readOrders();all.unshift(order);
  if(!writeOrders(all))return erro('er3','Não foi possível registrar: o armazenamento deste navegador está cheio ou bloqueado (aba anônima?). Sua sacola continua salva. Tente em outra aba ou fale no WhatsApp '+PHONE_FMT+'.');
  ULT={
    id:order.id,numero:order.numero,total:order.total,pay:order.pagamento,troco:order.troco,bol:order.boleto,
    tipo:order.tipo,quando:qtxt,em:Date.now(),st:'pre_venda',pend:!!order.valor_pendente,
    pix:order.pagamento==='pix'&&!order.valor_pendente?pixPayload(order.total,'MC'+order.numero):'',
    msg:buildWaMsg(order,trkLink(order.id))
  };
  try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}
  if(doc){ // o orçamento sai da pré-venda: agora ele é este pedido
    ORCAMENTO.mudar(CFG.id,doc.n,z=>{z.sit='confirmado';z.pedido_num=numero;z.pedido_id=id;z.arquivado=true});
    try{const S=JSON.parse(localStorage.getItem('gm-orc-sit')||'{}')||{};S[doc.n]={v:doc.v,sit:'confirmado',num:numero,id};localStorage.setItem('gm-orc-sit',JSON.stringify(S))}catch(e){}
  }else lembrar();
  cart.length=0;save();if(doc)ctx.limpa();ck.cup=null;preenchido=false; // o próximo pedido, no mesmo aparelho, volta a perguntar de quem é
  BOL3.set({cnpj:BOL3.cnpj()});$('cp').value='';$('ob').value='';$('tr').value='';
  bag();ckGo(4);
};

// Etapa 4: confirmação, Pix, acompanhamento em tempo real local e troca de pagamento
let trkT=0;
const NAENT=p=>p==='dinheiro'||p==='cartao_entrega';
const PODE_TROCAR=['pre_venda','novo'];
const ETAPAS={
  retirada:[['pre_venda','Pedido realizado'],['novo','Pedido confirmado'],['preparo','Em separação'],['pronto','Pronto para retirada'],['concluido','Retirado']],
  entrega:[['pre_venda','Pedido realizado'],['novo','Pedido confirmado'],['preparo','Em separação'],['saiu','Saiu para entrega'],['concluido','Entregue']]
};
function etapas(tipo,pay,st,fat,pend){return (ETAPAS[tipo]||ETAPAS.retirada).map(x=>x[0]==='pre_venda'?[x[0],st!=='pre_venda'?'Pedido realizado':pend?'Aguardando a loja confirmar o valor':pay==='boleto'?'Boleto em análise':NAENT(pay)?'Aguardando confirmação da loja':'Aguardando pagamento']:x[0]==='novo'&&pay==='boleto'&&fat?[x[0],'Boleto aprovado']:x)}
function trk(st){
  const L=etapas(ULT.tipo,ULT.pay,st,ULT.fat,ULT.pend),i=L.findIndex(x=>x[0]===st);
  $('trk').innerHTML=st==='cancelado'?'<li class="can">Pedido cancelado</li>':L.map((x,k)=>`<li class="${k<=i?'ok':''} ${k===i?'now':''}">${esc(x[1])}</li>`).join('');
}
function syncLocalStatus(){
  if(!ULT)return;
  const o=readOrders().find(x=>x.id===ULT.id);
  if(!o)return;
  const stAnt=ULT.st||'pre_venda',eraPre=stAnt==='pre_venda';
  ULT.pago=!!o.pago;ULT.fat=!!o.faturamento_aprovado;
  trk(o.status);rateUI(o);trpUI(o.status);
  $('pixW').hidden=!ULT.pix||o.status!=='pre_venda'||!!o.pago;
  if(eraPre!==(o.status==='pre_venda')||(stAnt==='cancelado')!==(o.status==='cancelado')){try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}showDone();return}
  if(o.total!==ULT.total||!!o.valor_pendente!==!!ULT.pend||o.pagamento!==ULT.pay||o.troco!==ULT.troco||JSON.stringify(o.boleto||null)!==JSON.stringify(ULT.bol||null)||FALTA.chave(o)!==(ULT.fk||'')){
    ULT.pay=o.pagamento;ULT.troco=o.troco;ULT.bol=o.boleto||null;ULT.total=o.total;ULT.pend=!!o.valor_pendente;ULT.fk=FALTA.chave(o);
    ULT.pix=o.pagamento==='pix'&&!o.valor_pendente?pixPayload(ULT.total,'MC'+ULT.numero):'';
    ULT.msg=buildWaMsg(o,trkLink(o.id));
    try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}
    showDone();return;
  }
  $('trkU').textContent='Atualizado às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+'.';
}
function poll(){
  clearTimeout(trkT);
  if(!ULT||ck.st!==4||!$('sheet').classList.contains('on'))return;
  syncLocalStatus();
  trkT=setTimeout(poll,3000);
}
let syncReloadT=0;
function showSyncBanner(){
  const b=$('syncBar');if(!b)return;
  b.hidden=false;
  clearTimeout(syncReloadT);
  const typing=document.activeElement&&document.activeElement.matches&&document.activeElement.matches('input,textarea,select');
  const sheetOn=$('sheet').classList.contains('on');
  if(!cart.length&&!sheetOn&&!typing){
    syncReloadT=setTimeout(()=>{if(!cart.length&&!$('sheet').classList.contains('on'))location.reload()},1200);
  }
}
if($('syncGo'))$('syncGo').onclick=()=>{clearTimeout(syncReloadT);location.reload()};
if($('syncX'))$('syncX').onclick=()=>{clearTimeout(syncReloadT);$('syncBar').hidden=true};
addEventListener('storage',e=>{
  if(e.key===K_PED&&ck.st===4&&$('sheet').classList.contains('on'))syncLocalStatus();
  if(e.key===K_EST||e.key==='gm-ajustes'||e.key==='gm-dados-v')showSyncBanner();
});

function showDone(){
  if(!ULT)return ckGo(1);
  ULT.pix=ULT.pay==='pix'&&!ULT.pend?pixPayload(ULT.total,'MC'+ULT.numero):''; // a chave pode ter mudado depois do pedido
  const pre=(ULT.st||'pre_venda')==='pre_venda';
  const env=ULT.env===2,meio=ULT.env===1,can=ULT.st==='cancelado';
  $('dOk').textContent=can?'×':'✓';$('dOk').classList.toggle('can',can);$('payB').hidden=can;$('nov').classList.toggle('sec',!can);
  $('dn').textContent=pre?(env?'Pedido nº '+ULT.numero+' enviado!':meio?'Você enviou o pedido?':'Falta só enviar para a loja'):'Pedido nº '+ULT.numero+(can?' cancelado':' confirmado!');
  $('ds').textContent=can?'':pre&&!env?(meio?'A loja só recebe se você tocar em enviar dentro do WhatsApp.':'Seu pedido nº '+ULT.numero+' está pronto. Toque no botão verde.'):(ULT.tipo==='entrega'?'Entrega: ':'Retirada: ')+ULT.quando+'. '+(pre?(ULT.pend?'A loja vai confirmar o valor final.':ULT.pay==='boleto'?'O CNPJ está em análise. O pedido entra em separação assim que a loja aprovar o boleto.':NAENT(ULT.pay)?'Assim que a loja confirmar, o pedido entra em separação. Você paga '+(ULT.tipo==='entrega'?'na entrega.':'na retirada.'):'O pedido entra em separação assim que o pagamento for confirmado.'):'');
  $('envW').hidden=!pre;$('envW').classList.toggle('feito',env);$('envW').classList.toggle('meio',meio);$('envP').hidden=$('envS').hidden=!meio;$('envT').textContent=env?'Pedido enviado ✓':'Envie o pedido para a loja';$('wa').textContent=env?'Enviar de novo':meio?'Não, abrir o WhatsApp de novo':'Enviar pedido pelo WhatsApp';$('sendH').hidden=env||meio;
  {const o=readOrders().find(x=>x.id===ULT.id),neg=pre&&o&&o.boleto_negado&&ULT.pay!=='boleto';$('negW').hidden=!neg&&!(can&&o);if(can&&o)$('negW').textContent=CANCELAR.cliente(o);else if(neg)$('negW').textContent='O boleto não foi aprovado para este pedido. A forma de pagamento agora é '+BT.frase(ULT.pay,ULT.tipo)+', a segunda opção que você escolheu. Você pode alterar abaixo.'}
  {const o=readOrders().find(x=>x.id===ULT.id),l=o?FALTA.cliente(o):[];$('ftC').hidden=!l.length;$('ftC').innerHTML=l.length?'<b>Produto em falta no estoque</b>'+l.map(t=>'<p>'+esc(t)+'</p>').join(''):''}
  const lugar=ULT.tipo==='entrega'?'na entrega':'na retirada';
  const PI={
    pix:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 20.5 12 12 20.5 3.5 12Z"/><path d="M8.5 12h7"/></svg>',
    cartao_online:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/></svg>',
    cartao_entrega:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/></svg>',
    dinheiro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
    boleto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5v14M6 5v14M9.5 5v14M12 5v14M15.5 5v14M18 5v14M21 5v14"/></svg>'
  };
  $('payI').innerHTML=PI[ULT.pay]||'';$('payI').className='payi p-'+ULT.pay;
  $('payN').textContent=ULT.pay==='boleto'?'Boleto bancário':ULT.pay==='pix'?'Pix':ULT.pay==='cartao_online'?'Cartão online':ULT.pay==='dinheiro'?'Dinheiro '+lugar:'Cartão '+lugar;
  $('payS').textContent=ULT.pay==='boleto'?(ULT.bol?bolTxt(ULT.bol)+(ULT.bol.cnpj?' · '+ULT.bol.cnpj:'')+'. ':'')+'Em análise do CNPJ. O boleto é enviado depois da aprovação.':ULT.pay==='pix'?(ULT.pago?'Pagamento confirmado.':ULT.pend&&(LJ.pix||{}).chave?'O código Pix aparece aqui depois que a loja confirmar o valor.':ULT.pix?'Use o botão “Copiar código Pix” acima.':'A loja envia a chave Pix pelo WhatsApp.'):ULT.pay==='cartao_online'?'Indisponível nesta prévia.':ULT.pay==='dinheiro'?(ULT.troco?'Troco para '+brl(ULT.troco)+'.':'Sem troco.'):'Na maquininha, '+lugar+'.';
  $('payOk').hidden=true;
  $('pixW').hidden=!ULT.pix||(!!ULT.st&&ULT.st!=='pre_venda')||!!ULT.pago;
  if(ULT.pix){
    $('pvPix').textContent=PIX.nota(LJ.pix,CFG.nome);$('pxc').value=ULT.pix;$('pv').textContent=brl(ULT.total);
    try{const q=qrcode(0,'M');q.addData(ULT.pix);q.make();$('qr').innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){$('qr').textContent=''}
  }
  $('rate').hidden=true;$('trpF').hidden=true;$('trpB').hidden=false;$('er4').hidden=true;
  trpUI(ULT.st||'pre_venda');
  const lk=trkLink(ULT.id);$('lkI').value=lk;$('lkA').href=lk;
  $('wa').href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(ULT.msg||'');
  trk(ULT.st||'pre_venda');poll();
}

let pay2='';
function trpUI(st){
  if(!ULT)return;ULT.st=st;
  const pode=PODE_TROCAR.includes(st);
  $('trpW').hidden=!pode;if(!pode)$('trpF').hidden=true;
  $('payNo').hidden=pode||['concluido','cancelado'].includes(st);
}
$('trpB').onclick=()=>{
  $('pays2').innerHTML=$('pays').innerHTML.replace(/ id="[^"]*"/g,'');
  const e=ULT.tipo==='entrega',b2=$('pays2');
  const c=b2.querySelector('[data-p=cartao_entrega] b'),d=b2.querySelector('[data-p=dinheiro] small');
  if(c)c.textContent=e?'Cartão na entrega':'Cartão na retirada';
  if(d)d.textContent=e?'Pago na entrega':'Pago na retirada';
  pay2=ULT.pay;[...b2.children].forEach(x=>x.setAttribute('aria-pressed',x.dataset.p===pay2));
  {const bb=b2.querySelector('[data-p=boleto]');const o=readOrders().find(x=>x.id===ULT.id);if(bb){bb.hidden=!BOL.ativo||!!(o&&o.boleto_negado);const al=!!o&&o.itens.some(i=>i.al);bb.disabled=al||!bolOk(compraUlt());if(al)bb.querySelector('small').innerHTML='<span class="bmin">Indisponível para aluguel</span>'}}
  BOL4.set(ULT.bol||null);
  $('trW2').hidden=pay2!=='dinheiro';$('bolW2').hidden=pay2!=='boleto';$('tr2').value='';$('er4').hidden=true;
  $('trpF').hidden=false;$('trpB').hidden=true;$('trpF').scrollIntoView({block:'nearest',behavior:'smooth'});
};
$('trpX').onclick=()=>{$('trpF').hidden=true;$('trpB').hidden=false};
$('pays2').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;press($('pays2'),b);pay2=b.dataset.p;$('trW2').hidden=pay2!=='dinheiro';$('bolW2').hidden=pay2!=='boleto';$('er4').hidden=true});
$('trpS').onclick=()=>{
  if(!ULT)return;
  if(pay2===ULT.pay&&pay2!=='dinheiro'&&pay2!=='boleto'){$('trpF').hidden=true;$('trpB').hidden=false;return}
  let bol2=null;
  if(pay2==='boleto'){const r=BOL4.get();if(!r.ok)return erro('er4',r.msg,r.foco);bol2=r.data}
  let troco=null;
  if(pay2==='dinheiro'&&$('tr2').value.trim()){
    troco=parseFloat($('tr2').value.replace(/[^\d,.]/g,'').replace(',','.'));
    if(!(troco>=ULT.total))return erro('er4','O troco precisa ser igual ou maior que o total do pedido.','tr2');
  }
  const all=readOrders(),o=all.find(x=>x.id===ULT.id);
  if(o&&!PODE_TROCAR.includes(o.status)){trpUI(o.status);return}
  if(o){o.pagamento=pay2;o.troco=pay2==='dinheiro'?troco:null;o.boleto=bol2;writeOrders(all);ULT.msg=buildWaMsg(o,trkLink(o.id))}
  ULT.pay=pay2;ULT.troco=pay2==='dinheiro'?troco:null;ULT.bol=bol2;ULT.pix=pay2==='pix'&&!ULT.pend?pixPayload(ULT.total,'MC'+ULT.numero):'';
  try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}
  showDone();$('payOk').hidden=false;$('payB').scrollIntoView({block:'nearest',behavior:'smooth'});
};
function trkLink(id){return location.href.split(/[?#]/)[0].replace(/[^/]*$/,'')+'acompanhar/?p='+encodeURIComponent(id)}
$('lkC').onclick=async()=>{try{await navigator.clipboard.writeText($('lkI').value)}catch(e){$('lkI').select();document.execCommand&&document.execCommand('copy')}$('lkC').textContent='Copiado ✓';setTimeout(()=>$('lkC').textContent='Copiar link',2600)};
$('pxB').onclick=async()=>{try{await navigator.clipboard.writeText($('pxc').value)}catch(e){$('pxc').select();document.execCommand&&document.execCommand('copy')}$('pxB').textContent='Código copiado ✓ Agora abra o app do banco';setTimeout(()=>$('pxB').textContent='Copiar código Pix',6000)};
// abrir o WhatsApp não garante que a pessoa enviou: a tela pergunta antes de dizer "enviado"
function marcaEnv(n){if(!ULT)return;ULT.env=n;try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}showDone();bag()}
$('wa').addEventListener('click',()=>{if(ULT&&ULT.env!==2)setTimeout(()=>marcaEnv(1),900)});
$('envS').onclick=()=>{marcaEnv(2);$('pane').scrollTop=0};
$('nov').onclick=()=>{ULT=null;ck.st=1;try{localStorage.removeItem(PK+'-ultimo')}catch(e){}clearTimeout(trkT);if(doc){location.href='./';return}bag();close();scrollTo({top:0,behavior:'smooth'})};
// Status aberto/fechado B2B, frete grátis, avaliações
const GA=()=>+(EN.gratisAcima||0);
const semTaxa=()=>GA()>0&&+(EN.minimo||0)>=GA(); // o mínimo já dá entrega grátis: nenhuma taxa de bairro é cobrada
const hTx=m=>pad(Math.floor(m/60))+'h'+(m%60?pad(m%60):'');
function proxAbre(){
  const d=new Date();
  for(let i=0;i<8;i++){
    const j=janelaDia(d.getDay());
    if(j&&!FECH.includes(ymd(d).slice(5))&&(i>0||nowMin()<j[0]))return (i===0?'hoje':i===1?'amanhã':nomesDias[d.getDay()])+' às '+hTx(j[0]);
    d.setDate(d.getDate()+1);
  }
  return '';
}
function status(){
  const A=LJ.aval,bs=[],j=janelaDia(new Date().getDay());
  if(LJ.pausada)bs.push('<span class="pz"><b>Pedidos pausados</b></span>');
  else bs.push(abertoAgora()?`<span class="ab"><b>Aberto agora</b> <small>até ${esc(hTx(j[1]))}</small></span>`:`<span class="fc"><b>Fechado agora</b> <small>abre ${esc(proxAbre())}</small></span>`);
  if(GA())bs.push(`<span><b>Entrega grátis</b> <small>a partir de ${esc(brl(GA()))}</small></span>`);
  if(A&&A.total)bs.push(`<a href="#avs" class="av">★ ${esc(String(A.media).replace('.',','))} <small>(${A.total} ${A.total>1?'avaliações':'avaliação'})</small></a>`);
  $('mst').innerHTML=bs.join('');
  const pw=$('pzW');pw.hidden=!LJ.pausada;if(LJ.pausada)pw.textContent=(LJ.avisoPausa||'A loja está pausada no momento.')+' Você pode montar o pedido e finalizar quando a loja reabrir.';
}
status();
(function(){const A=LJ.aval,w=$('avs');if(!A||!A.total)return;w.hidden=false;
  $('avsH').innerHTML=`<b>★ ${esc(String(A.media).replace('.',','))}</b> de 5 · ${A.total} ${A.total>1?'avaliações':'avaliação'}`;
  $('avsL').innerHTML=(A.ultimas||[]).map(a=>`<figure><p class="st">${'★'.repeat(a.nota)}<span>${'★'.repeat(5-a.nota)}</span></p><blockquote>${esc(a.comentario||'Atendimento aprovado.')}</blockquote><figcaption>${esc(a.nome||'Cliente')} · ${esc(new Date(a.criado_em).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}))}</figcaption></figure>`).join('')})();
(function(){const E=LJ.empresa,m=document.querySelector('footer .meta');if(!E||!m)return;
  [E.nome,E.cnpj&&'CNPJ '+E.cnpj,E.endereco].filter(Boolean).forEach(t=>{const s=document.createElement('span');s.textContent=t;m.appendChild(s)})})();

// Barra de frete grátis, sugestões e repetir pedido
function fgUI(){const w=$('fg'),g=GA();if(doc||!g||!cart.length||temAl()){w.hidden=true;return}w.hidden=false;
  const k=calc(),v=k.sub-k.desc,f=g-v;
  w.innerHTML=f>0?`<span>Faltam <b>${esc(brl(f))}</b> para a entrega grátis</span><i style="--p:${Math.min(100,v/g*100).toFixed(0)}%"></i>`:`<span><b>✓ Entrega grátis</b> neste pedido</span><i style="--p:100%"></i>`}
function upsell(){const w=$('upW'),c=cart.length&&!doc?ctx.sugerir(cart):[];w.hidden=!c.length;$('ups').innerHTML=c.map(ctx.mini).join('');$('ups').scrollLeft=0;$('ups').dispatchEvent(new Event('scroll'))}
$('ups').addEventListener('click',e=>{const b=e.target.closest('.up');if(b)ctx.addMini(b.dataset.f)});
const RK=PK+'-repetir';
function againUI(){const w=$('again');let L=null;try{L=JSON.parse(localStorage.getItem(RK)||'null')}catch(e){}
  if(orc||doc||cart.length||!L||!L.length){w.hidden=true;return}w.hidden=false;$('agL').textContent=L.map(i=>i.q+'× '+i.name).join(', ')}
$('agB').onclick=()=>{let L=[];try{L=JSON.parse(localStorage.getItem(RK)||'[]')}catch(e){}
  const fora=L.filter(i=>!ctx.addSku(i.pid,i.q)).map(i=>i.name);
  const m=$('agM');m.hidden=!fora.length;m.textContent=fora.length?'Indisponível no momento: '+fora.join(', ')+'.':''};
function conferir(){const fora=ctx.conferir();if(fora.length){const m=$('cxM');m.hidden=false;m.textContent='Itens indisponíveis removidos do '+PED+': '+fora.join(', ')+'.'}bag()}
// Pedido aberto na outra loja do grupo
function irma(){const w=$('irmaW'),o=ctx.irma;let L=[];if(orc||doc){w.hidden=true;return}try{L=JSON.parse(localStorage.getItem('gm-'+o.id+'-cart')||'[]')}catch(e){}
  const n=Array.isArray(L)?L.reduce((a,c)=>a+(c.q||0),0):0;w.hidden=!n;if(n)w.innerHTML=`<span><b>Atenção:</b> você também tem ${n} ${n>1?'produtos':'produto'} no pedido da <b>${esc(o.nome)}</b>. São dois pedidos: finalize este e depois o outro.</span><a href="${esc(o.url)}#/sacola">Ver o pedido da ${esc(o.nome)}</a>`}
function extrasLink(){const u=$('ultB');u.hidden=!(ULT&&cart.length)||!!doc;if(ULT)u.textContent='Acompanhar pedido nº '+ULT.numero;fgUI();upsell();againUI();irma();$('go1').disabled=!cart.length||!!LJ.pausada}
$('ultB').onclick=()=>ckGo(4);

// Cliente recorrente
const CK=PK+'-cliente',guardado=()=>{try{return JSON.parse(localStorage.getItem(CK)||'null')||{}}catch(e){return {}}};
function lembrar(){try{localStorage.setItem(CK,JSON.stringify({nm:$('nm').value.trim(),tel:$('tel').value,rec:ck.rec,enp:ck.rec==='ent'?ENC.get():guardado().enp,nfp:$('nfK').checked&&!nfMes()&&!temAl()?NFE.get():guardado().nfp,ctp:temAl()?CTC.get():guardado().ctp,doc:BOL3.cnpj(),loc:locDe()||guardado().loc,nf:nfDe()||{...guardado().nf,off:1}}));
  localStorage.setItem(RK,JSON.stringify(cart.map(c=>({pid:c.pid,q:c.q,name:c.name}))))}catch(e){}}
let preenchido=false;
function preencher(){if(preenchido)return;preenchido=true;let C=null;try{C=JSON.parse(localStorage.getItem(CK)||'null')}catch(e){}
  // quem já digitou o próprio nome não é atropelado; o nome do pedido anterior, sim, pede confirmação
  if(!C||!C.nm||($('nm').value.trim()&&$('nm').value.trim()!==C.nm))return;$('nm').value=C.nm||'';$('tel').value=C.tel||'';{const x=C.enp||(C.en?{end:C.en+(C.cpl?', '+C.cpl:''),bairro:/^outro bairro/i.test(C.bai||'')?'':C.bai}:null);if(x)ENC.set(x)}if(C.doc)BOL3.set({cnpj:C.doc});if(C.loc){$('ctC').value=C.loc.doc||'';CTC.set(C.ctp||{end:C.loc.endereco,cep:C.loc.cep,cidade:C.loc.cidade})}
  if(C.nf){Object.keys(NFC).forEach(k=>{if(C.nf[k])$(NFC[k]).value=C.nf[k]});$('nfS').value=C.nf.ie||'';if(C.nfp)NFE.set(C.nfp);else if(C.nf.endereco)NFE.set({end:C.nf.endereco,cep:C.nf.cep,cidade:C.nf.cidade});$('nfP').value=NF.cepFmt(C.nf.cep||'');press($('nfO'),$('nfO').querySelector('[data-n='+(C.nf.por==='email'?'email':'whatsapp')+']'));$('nfK').checked=!C.nf.off;nfUI()}
  if(C.rec==='ent'){const b=$('rec').querySelector('[data-r=ent]');b&&b.click()}
  const w=$('hiW');w.hidden=false;$('hiT').innerHTML='<b>Este pedido é para '+esc(C.nm)+'?</b>Os dados do último pedido já estão preenchidos.'}
$('hiS').onclick=()=>{$('hiW').hidden=true;$('rec').querySelector('[aria-pressed=true]').focus({preventScroll:true})};
$('nm').addEventListener('input',()=>{$('hiW').hidden=true}); // trocou o nome à mão: não precisa mais perguntar
$('hiX').onclick=()=>{try{localStorage.removeItem(CK);localStorage.removeItem(RK)}catch(e){}['nm','tel','bolC','ctC','nfC','nfN','nfP','nfS','nfM'].forEach(i=>{$(i).value='';$(i).dispatchEvent(new Event('input'))});[ENC,CTC,NFE].forEach(c=>c.set({rua:'',num:'',cpl:'',bairro:'',cep:''}));$('nfX').checked=true;$('nfK').checked=false;nfUI();$('hiW').hidden=true;const b=$('rec').querySelector('[data-r=ret]');b&&b.click();$('nm').focus()};

// Avaliação local após conclusão
let nota=0;
function rateUI(o){const w=$('rate');if(!o||o.status!=='concluido'||o.avaliado||!ULT){w.hidden=true;return}w.hidden=false;const ja=!!ULT.avaliou;$('rfm').hidden=ja;$('rok').hidden=!ja}
$('stars').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;nota=+b.dataset.v;[...$('stars').children].forEach(x=>x.setAttribute('aria-pressed',+x.dataset.v<=nota));$('rsend').disabled=false});
$('rsend').onclick=()=>{if(!nota||!ULT)return;const all=readOrders(),o=all.find(x=>x.id===ULT.id);
  if(o){o.avaliado=true;o.nota=nota;o.comentario=$('rcm').value.trim();o.avaliado_em=new Date().toISOString();writeOrders(all)}
  ULT.avaliou=true;try{localStorage.setItem(PK+'-ultimo',JSON.stringify(ULT))}catch(e){}
  $('rfm').hidden=true;$('rok').hidden=false;nota=0;$('rcm').value='';[...$('stars').children].forEach(x=>x.setAttribute('aria-pressed','false'))};


// Voltar do celular com o pedido aberto: volta uma etapa; na primeira, só fecha
function voltou(S){if(!$('sheet').classList.contains('on')||S.sh)return false;
  if(fsFecha()){try{history.pushState(Object.assign({},S,{sh:1}),'')}catch(e){}return true}
  if(ck.st===2||ck.st===3||ck.st===5){ckGo(ck.st===5?1:ck.st-1);try{history.pushState(Object.assign({},S,{sh:1}),'')}catch(e){}}else close(true);return true}
const open=()=>{if(!$('sheet').classList.contains('on'))try{history.pushState(Object.assign({},history.state,{sh:1}),'')}catch(e){}
  $('toast').classList.remove('on');bag();$('sheet').classList.add('on');ckGo(!cart.length&&ULT?4:(ck.st===4?1:ck.st));document.body.style.overflow='hidden';$('shX').focus()};
const close=viaBack=>{if(!$('sheet').classList.contains('on'))return;
  if(doc){location.href=cart.length?ORCAMENTO.link(doc):'./';return} // sem terminar, volta para o orçamento
  $('fs').hidden=true;$('sheet').classList.remove('on');document.body.style.overflow='';if(viaBack!==true&&history.state&&history.state.sh)try{history.back()}catch(e){}};
$('bagBtn').onclick=open;$('barBtn').onclick=open;$('shX').onclick=()=>close();$('shBg').onclick=()=>close();
// ---------- Orçamento em PDF (comum/orcamento.js) ----------
$('orL').hidden=orc||!!doc||!contaEmp(); // só para a empresa que já entrou (Anna, 29/12/2026)
$('orL').onclick=()=>{ // leva o que já está no pedido para o orçamento; o pedido continua guardado
  const L=cart.filter(c=>!c.al).map(({falta,sub,...c})=>c);if(L.length)try{localStorage.setItem(PK+'-cart-orc',JSON.stringify(L))}catch(e){}
  location.href='?orcamento#/'+(L.length?'sacola':'')};
if(orc)orcUI();
if(doc)docUI();
function docUI(){
  const E=doc.emp,por=doc.nf||(E.email?'email':'whatsapp');preenchido=true;$('cupD').hidden=true;ck.rec=DP.tipo==='entrega'?'ent':'ret';
  $('nm').value=E.nome;$('tel').value=E.tel;$('ob').value=DP.obs;
  $('qdL').insertAdjacentHTML('beforebegin','<p class="box dob"><b>'+esc(ORCAMENTO.recebe(doc))+'</b>'+esc(ORCAMENTO.freteNome(doc)+': '+ORCAMENTO.freteTxt(doc))+'</p>');
  const n=ORCAMENTO.nfDe(doc,por);$('nfK').checked=doc.nf!=='';Object.keys(NFC).forEach(k=>{$(NFC[k]).value=n[k]||''});NFE.set({end:E.end,bairro:E.bairro,cep:E.cep,cidade:E.cidade});$('nfM').value=E.email;$('nfS').value=n.ie||'';press($('nfO'),$('nfO').querySelector('[data-n='+por+']'));nfUI();
  if(NF.ehCnpj(E.doc))BOL3.set({cnpj:E.doc});
  $('lines').insertAdjacentHTML('beforebegin','<p class="box dob"><b>Pedido do orçamento nº '+esc(doc.n)+'</b>Produtos, desconto e frete já aprovados pela loja.</p>');
}
function orcUI(){
  const O=ORCAMENTO,F={doc:'orC',nome:'orN',ie:'orI',contato:'orR',tel:'orT',email:'orL2'},N=window.NOTA,so=v=>v.replace(/\D/g,'');
  $('bagBtn').firstChild.textContent='Orçamento ';$('bagBtn').setAttribute('aria-label','Ver orçamento');$('orcB').hidden=false;$('cupD').hidden=true;
  $('ckS').innerHTML='<li>Produtos</li><li>Dados da empresa</li>';$('ckS').style.gridTemplateColumns='1fr 1fr';$('ckS').setAttribute('aria-label','Etapas do orçamento');
  document.querySelectorAll('.gsw a[href^="../"]').forEach(a=>{a.href+='?orcamento'});
  document.querySelector('.orcb a').addEventListener('click',()=>{try{sessionStorage.removeItem('gm-modo-orc')}catch(e){}});
  let E={};try{E=JSON.parse(localStorage.getItem('gm-empresa')||'{}')||{}}catch(e){}
  // o orçamento sai no CNPJ que fez login
  {const c=contaEmp();if(c&&c.doc!==E.doc)E={doc:c.doc,...(/@/.test(c.ct)?{email:c.ct}:{tel:c.ct})}}
  Object.keys(F).forEach(k=>{if(E[k])$(F[k]).value=E[k]});if(contaEmp()){$('orC').readOnly=true;document.querySelector('label[for=orC]').insertAdjacentHTML('beforeend',' <small>(do seu login)</small>')}
  const lst=()=>EN.bairros||[],mud=()=>{if(pr)entUI()};let pr=false,quer='1';
  const FAT=EDC.campos($('orZ'),'or',{cep:1,cidade:1,lista:lst,muda:mud}),ENT=EDC.campos($('oeZ'),'oe',{cidade:1,lista:lst,muda:mud,rotulo:b=>freteDe(b[0],sums().t)});
  if(E.end)FAT.set(E.partes||{end:E.end,bairro:E.bairro,cep:E.cep,cidade:E.cidade});
  $('orC').oninput=()=>{$('orC').value=N.docFmt($('orC').value)};$('orN').onchange=()=>{$('orN').value=$('orN').value.replace(/\s+/g,' ').trim().toUpperCase()};$('orR').onchange=()=>{$('orR').value=EDC.pessoa($('orR').value)};$('orL2').onchange=()=>{$('orL2').value=$('orL2').value.trim().toLowerCase()};
  $('orK').onclick=e=>{const b=e.target.closest('button');if(b){quer=b.dataset.k;press($('orK'),b)}};
  $('orT').oninput=()=>{const d=so($('orT').value).slice(0,11);$('orT').value=d.length>6?'('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4):d.length>2?'('+d.slice(0,2)+') '+d.slice(2):d};
  // frete com a mesma regra do pedido (ORCAMENTO.taxa); fora de Anápolis, a loja combina
  // mesmo endereço do faturamento: o bairro e a cidade dele já definem o frete
  let rec='';const mesmo=()=>$('orX').checked,onde=()=>mesmo()?FAT:ENT;
  const ent=()=>{if(rec==='r')return {t:'r'};if(rec!=='e')return null;const C=onde(),e=C.get();if(!e.bairro)return null;
    const fora=!C.ana();return {t:'e',b:fora?O.FORA:e.bairro,v:fora||e.outro?null:O.taxa(EN,sums().t,e.bairro),end:mesmo()?'':EDC.junta(e)+(fora?', '+e.bairro+', '+e.cidade:'')}};
  const entUI=()=>{const t=sums(),g=GA(),e=ent();
    $('orVT').textContent=g&&t.t>=g?'Grátis em Anápolis':g?'Grátis a partir de '+brl(g):'Taxa por bairro';$('orW').hidden=rec!=='e';press($('orV'),$('orV').querySelector('[data-r="'+rec+'"]'));
    {const x=FAT.texto();$('orXT').textContent=[x,FAT.get().bairro,FAT.ana()?'':FAT.get().cidade].filter(Boolean).join(', ')||'O endereço informado acima';$('oeW').hidden=mesmo()}
    const f=e?O.freteTxt({ent:e}):rec==='e'?'escolha o bairro':'escolha acima';
    $('sum5').innerHTML=`<dt>Produtos</dt><dd>${brl(t.t)}</dd><dt>${esc(e?O.freteNome({ent:e}):'Frete')}</dt><dd>${esc(f.toLowerCase().replace('r$','R$'))}</dd><dt>${t.pend?'Total parcial':'Total'}</dt><dd>${brl(t.t+((e&&e.v)||0))}</dd>`};
  $('orV').onclick=e=>{const b=e.target.closest('button');if(!b)return;rec=b.dataset.r;$('orV').classList.remove('ruim');document.querySelectorAll('.ef').forEach(x=>x.remove());$('er5').hidden=true;entUI()};
  $('orX').onchange=()=>{$('er5').hidden=true;entUI();if(!mesmo())$('oeCid').focus({preventScroll:true})};ctx.entUI=entUI;pr=true;entUI();
  $('orG').onclick=()=>{
    if(!cart.length)return ckGo(1);
    const v=k=>$(F[k]).value.trim(),er=(m,k)=>erro('er5',m,F[k]);$('er5').hidden=true;
    if(!N.docOk(v('doc')))return er(so(v('doc'))?'CNPJ inválido. Confira os números.':'Informe o CNPJ da empresa.','doc');
    if(v('nome').length<3)return er('Informe a razão social.','nome');
    {const x=FAT.falta();if(x)return erro('er5',x[0],x[1])}
    if(v('contato').length<2)return er('Informe seu nome.','contato');
    if(so(v('tel')).length<10)return er('Informe seu WhatsApp com DDD. Ex.: (62) 99999-9999','tel');
    if(v('email')&&!N.emailOk(v('email')))return er('Informe um e-mail válido. Ex.: compras@empresa.com','email');
    if(!rec)return erro('er5','Escolha retirar na loja ou entrega.','orV');
    if(rec==='e'&&!mesmo()){const x=ENT.falta();if(x)return erro('er5',x[0],x[1])}
    const emp={};const e0=FAT.get();O.EMP.forEach(k=>{emp[k]=F[k]?v(k):{end:EDC.junta(e0),bairro:e0.bairro,cidade:e0.cidade,cep:e0.cep}[k]});
    const o={lid:CFG.id,n:O.numero(),em:O.ymd(new Date()),dias:+(LJ.orcamento||{}).dias||7,emp,itens:cart.map(c=>({pid:c.pid,q:c.q,p:c.price,nome:c.name,det:c.det})),desc:null,ent:ent(),nf:quer?(emp.email?'email':'whatsapp'):'',pedido:null,obs:$('orO').value.trim(),v:1,sit:'novo',criado_em:new Date().toISOString()};
    const a=O.lista(CFG.id);a.unshift(o);
    if(!O.gravar(CFG.id,a))return erro('er5','Não foi possível salvar: o armazenamento deste navegador está cheio ou bloqueado (aba anônima?).');
    try{localStorage.setItem('gm-empresa',JSON.stringify({...emp,partes:e0}));sessionStorage.setItem('gm-orc-novo',o.n);sessionStorage.removeItem('gm-modo-orc')}catch(e){}
    cart.length=0;save();location.href=O.link(o)};
}
bag();
return {bag,open,close,voltou,conferir,fsFecha,aberto:()=>$('sheet').classList.contains('on')};
};
