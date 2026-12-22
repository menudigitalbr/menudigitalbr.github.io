/* Grupo Mult · Aplica no catálogo o que a loja mudou no painel (prévia: tudo fica neste navegador, separado por loja). */
(function(){
  var C=window.CARDAPIO,L=C.loja=C.loja||{},K_EST='gm-'+C.id+'-estado',K_PED='gm-'+C.id+'-pedidos';
  function fmtBrPhone(d){
    var s=String(d||'').replace(/\D/g,'');
    if(s.length>=12&&s.slice(0,2)==='55')s=s.slice(2);
    if(s.length===11)return '('+s.slice(0,2)+') '+s.slice(2,7)+'-'+s.slice(7);
    if(s.length===10)return '('+s.slice(0,2)+') '+s.slice(2,6)+'-'+s.slice(6);
    return s;
  }
  function defaultCouponText(cp){
    if(cp.tipo==='pct')return cp.valor+'% de desconto';
    if(cp.tipo==='frete')return 'entrega grátis';
    return 'R$ '+Number(cp.valor||0).toFixed(2).replace('.',',')+' de desconto';
  }
  function buildCouponHint(cupons){
    if(!cupons||!cupons.length)return '';
    return 'Cupons disponíveis: '+cupons.map(function(cp){
      var v=cp.tipo==='pct'?cp.valor+'%':(cp.tipo==='frete'?'frete grátis':'R$ '+Number(cp.valor||0).toFixed(2).replace('.',','));
      return cp.codigo+' ('+v+(cp.minimo>0?' acima de R$ '+Number(cp.minimo).toFixed(0):'')+')';
    }).join(' ou ')+'.';
  }
  var OLD_WA_FMT=C.whatsappFormatado||'';
  var E=null;
  try{E=JSON.parse(localStorage.getItem(K_EST)||'null')}catch(e){}
  if(E&&typeof E==='object'){
    if(E.loja&&typeof E.loja==='object'){
      var LJ=E.loja;
      if(LJ.pausada!==undefined)L.pausada=!!LJ.pausada;
      if(LJ.aviso!==undefined)L.avisoPausa=String(LJ.aviso||'');
      if(LJ.whatsapp!==undefined){
        var wa=String(LJ.whatsapp||'').replace(/\D/g,'');
        if(wa.length>=10)C.whatsapp=wa;
      }
      if(LJ.whatsappFormatado!==undefined&&String(LJ.whatsappFormatado).trim()){
        C.whatsappFormatado=String(LJ.whatsappFormatado).trim();
      }else if(LJ.whatsapp!==undefined){
        var wf=fmtBrPhone(C.whatsapp);
        if(wf)C.whatsappFormatado=wf;
      }
      if(LJ.nome!==undefined&&String(LJ.nome).trim()){
        C.nome=String(LJ.nome).trim();
      }
      if(LJ.subtitulo!==undefined&&String(LJ.subtitulo).trim()){
        C.subtitulo=String(LJ.subtitulo).trim();
      }
      L.empresa=L.empresa||{};
      if(LJ.empresa&&typeof LJ.empresa==='object'){
        if(LJ.empresa.nome!==undefined)L.empresa.nome=String(LJ.empresa.nome);
        if(LJ.empresa.endereco!==undefined)L.empresa.endereco=String(LJ.empresa.endereco);
        if(LJ.empresa.cnpj!==undefined)L.empresa.cnpj=String(LJ.empresa.cnpj);
      }
      if(LJ.empresa_endereco!==undefined)L.empresa.endereco=String(LJ.empresa_endereco);
      if(LJ.empresa_cnpj!==undefined)L.empresa.cnpj=String(LJ.empresa_cnpj);
      if(LJ.pix&&typeof LJ.pix==='object'){
        L.pix=Object.assign({},L.pix||{});
        if(LJ.pix.chave!==undefined)L.pix.chave=String(LJ.pix.chave);
        if(LJ.pix.nome!==undefined)L.pix.nome=String(LJ.pix.nome);
        if(LJ.pix.cidade!==undefined)L.pix.cidade=String(LJ.pix.cidade);
      }
      if(LJ.retirada&&typeof LJ.retirada==='object'){
        L.retirada=Object.assign({},L.retirada||{});
        if(LJ.retirada.endereco!==undefined)L.retirada.endereco=String(LJ.retirada.endereco);
        if(LJ.retirada.tempo!==undefined)L.retirada.tempo=String(LJ.retirada.tempo);
      }
      if(LJ.entrega&&typeof LJ.entrega==='object'){
        L.entrega=Object.assign({},L.entrega||{});
        if(LJ.entrega.minimo!=null&&!isNaN(+LJ.entrega.minimo))L.entrega.minimo=+LJ.entrega.minimo;
        if(LJ.entrega.gratisAcima!=null&&!isNaN(+LJ.entrega.gratisAcima))L.entrega.gratisAcima=+LJ.entrega.gratisAcima;
        if(LJ.entrega.tempo!==undefined)L.entrega.tempo=String(LJ.entrega.tempo);
        if(Array.isArray(LJ.entrega.bairros)){
          L.entrega.bairros=LJ.entrega.bairros
            .filter(function(b){return Array.isArray(b)&&b[0]!=null&&String(b[0]).trim()!==''})
            .map(function(b){return [String(b[0]).trim(),+b[1]||0]});
        }
      }
      if(LJ.frete_gratis!=null&&!isNaN(+LJ.frete_gratis)){
        L.entrega=L.entrega||{};
        L.entrega.gratisAcima=+LJ.frete_gratis;
      }
      if(Array.isArray(LJ.cupons)){
        L.cupons=LJ.cupons
          .filter(function(cp){return cp&&cp.codigo&&String(cp.codigo).trim()&&cp.ativo!==false})
          .map(function(cp){
            var tipo=(cp.tipo==='valor'||cp.tipo==='frete')?cp.tipo:'pct';
            var out={codigo:String(cp.codigo).trim().toUpperCase(),tipo:tipo,valor:+cp.valor||0,minimo:+cp.minimo||0};
            out.texto=cp.texto?String(cp.texto):defaultCouponText(out);
            return out;
          });
        L.dicaCupom=buildCouponHint(L.cupons);
      }
      if(LJ.boleto&&typeof LJ.boleto==='object'){
        var B0=L.boleto||{},B1=LJ.boleto;
        L.boleto={
          ativo:B1.ativo!==undefined?!!B1.ativo:B0.ativo!==false,
          prazos:Array.isArray(B1.prazos)?B1.prazos.map(Number).filter(function(n){return n>=1&&n<=180}):(B0.prazos||[7,14,21,28,30]),
          minimo:B1.minimo!=null&&!isNaN(+B1.minimo)?+B1.minimo:(+B0.minimo||0),
          exigirCnpj:B1.exigirCnpj!==undefined?!!B1.exigirCnpj:!!B0.exigirCnpj
        };
      }
      if(LJ.horario&&typeof LJ.horario==='object'){
        L.horario=Object.assign({},L.horario||{});
        if(Array.isArray(LJ.horario.dias))L.horario.dias=LJ.horario.dias.map(Number).filter(function(n){return n>=0&&n<=6});
        if(LJ.horario.abre)L.horario.abre=String(LJ.horario.abre);
        if(LJ.horario.fecha)L.horario.fecha=String(LJ.horario.fecha);
        if(LJ.horario.porDia&&typeof LJ.horario.porDia==='object'){
          try{L.horario.porDia=JSON.parse(JSON.stringify(LJ.horario.porDia))}catch(e){}
        }
        if(LJ.horario.intervalo!=null&&+LJ.horario.intervalo>0)L.horario.intervalo=+LJ.horario.intervalo;
        if(LJ.horario.preparoMin!=null&&+LJ.horario.preparoMin>=0)L.horario.preparoMin=+LJ.horario.preparoMin;
        if(LJ.horario.diasParaFrente!=null&&+LJ.horario.diasParaFrente>0)L.horario.diasParaFrente=+LJ.horario.diasParaFrente;
        if(Array.isArray(LJ.horario.fechado))L.horario.fechado=LJ.horario.fechado.map(String);
      }
      if(C.whatsappFormatado&&C.whatsappFormatado!==OLD_WA_FMT){
        var swap=function(s){return String(s||'').split(OLD_WA_FMT).join(C.whatsappFormatado)};
        if(C.convite&&C.convite.botao)C.convite.botao=swap(C.convite.botao);
        if(C.textos){
          if(Array.isArray(C.textos.aviso))C.textos.aviso=C.textos.aviso.map(swap);
        }
        if(Array.isArray(C.infos))C.infos=C.infos.map(function(a){return [a[0],swap(a[1])]});
      }
    }
  }
  try{
    var peds=JSON.parse(localStorage.getItem(K_PED)||'[]');
    if(Array.isArray(peds)){
      var avs=peds.filter(function(o){return o&&o.avaliado&&o.nota>=1&&o.nota<=5});
      if(avs.length){
        var sum=avs.reduce(function(a,b){return a+b.nota},0);
        L.aval={
          total:avs.length,
          media:(sum/avs.length).toFixed(1),
          ultimas:avs.slice(0,6).map(function(o){return {nota:o.nota,comentario:o.comentario||'',nome:o.nome||'Cliente',criado_em:o.avaliado_em||o.criado_em}})
        };
      }
    }
  }catch(e){}
  window.ESTADO_OK=true;
})();
