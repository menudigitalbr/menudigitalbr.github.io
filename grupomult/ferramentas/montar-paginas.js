#!/usr/bin/env node
/* Gera as páginas das duas lojas a partir dos modelos. Rodar depois de mudar qualquer coisa em ferramentas/modelos/.
   Aumente V a cada publicação para o navegador do cliente não ficar com arquivo antigo. */
const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..');
const V = process.argv[2] || JSON.parse(fs.readFileSync(path.join(__dirname, 'versao.json'), 'utf8')).v;
fs.writeFileSync(path.join(__dirname, 'versao.json'), JSON.stringify({ v: +V }));
const L = {
  multclean: { ID: 'multclean', NOME: 'MultClean', SUB: 'Distribuidora de Limpeza', DESC: 'Limpeza, higiene, descartáveis e manutenção. Busque, monte o pedido e envie pelo WhatsApp.', TEMA: '#0A154E', ICONE: '../../multclean/img/logo-multclean.png',
    OG: 'https://menudigitalbr.github.io/multclean/img/og-multclean-v2.jpg', LOGO: '<img src="../img/logo-multclean.webp" alt="MultClean Distribuidora">', LOGORODAPE: '<div class="ft-logo"><img src="../img/logo-multclean.webp" alt="MultClean Distribuidora"></div>',
    LOGOAC: '<img src="../../img/logo-multclean.webp" alt="MultClean">', LOGOPN: '<img src="../../img/logo-multclean.webp" alt="MultClean">', CSSVARS: '', CSSAC: '', CSSPN: '' },
  multseg: { ID: 'multseg', NOME: 'MultSeg', SUB: 'EPIs e Segurança do Trabalho', DESC: 'Luvas, máscaras, toucas, calçados, óculos e sinalização. Busque, monte o pedido e envie pelo WhatsApp.', TEMA: '#1B2433', ICONE: '../img/icone-multseg.svg',
    OG: 'https://menudigitalbr.github.io/grupomult/img/og-grupomult.jpg', LOGO: '<span class="lgt">Mult<i>Seg</i></span>', LOGORODAPE: '<b>MultSeg</b>',
    CSSVARS: '--bg:#F5F5F3;--cream:#FAFAF8;--deep:#27344A;--navy:#1B2433;--nrgb:27 36 51;--acc:#F59E0B;--argb:245 158 11;--brgb:245 245 243;--acc-soft:#FEF0D2;--acc-txt:#9A4B00;--acc-claro:#FCD48A;--acc-ink:#1B2433;--line:#27344A1F;--preco:#9A4B00;--ib:#FFD483;--ir-bg:#DDF1FB;--ir-tx:#0A154E',
    LOGOAC: '<span class="lgt">Mult<i>Seg</i></span>', LOGOPN: '<span class="lgt">Mult<i>Seg</i></span>',
    CSSAC: '--bg:#F5F5F3;--navy:#1B2433;--deep:#27344A;--cyan:#B45309;--cyan-soft:#FEF0D2;--ink:#1B2433',
    CSSPN: '--bg:#F5F5F3;--navy:#1B2433;--deep:#27344A;--cyan:#B45309;--cyan-soft:#FEF0D2;--ink:#1B2433;--ib:#FFD483' }
};
const mod = f => fs.readFileSync(path.join(__dirname, 'modelos', f), 'utf8');
Object.keys(L).forEach(id => {
  const v = Object.assign({ V }, L[id]);
  v.TROCA = Object.keys(L).map(x => x === id ? `<a href="#/" aria-current="page">${L[x].NOME}</a>` : `<a href="../${x}/">${L[x].NOME}</a>`).join('');
  v.TROCAPAINEL = Object.keys(L).map(x => x === id ? `<a href="#" aria-current="page" data-lj="${x}">${L[x].NOME}</a>` : `<a href="../../${x}/painel/" data-lj="${x}">${L[x].NOME}<i class="tbd" id="tbd-${x}" hidden></i></a>`).join('');
  const por = (t, extra) => { Object.assign(v, extra); return t.replace(/\{\{(\w+)\}\}/g, (z, k) => { if (v[k] == null) throw new Error('Falta ' + k); return v[k]; }); };
  [['loja.html', 'index.html'], ['acompanhar.html', 'acompanhar/index.html'], ['painel.html', 'painel/index.html']].forEach(([a, b]) => {
    if (!fs.existsSync(path.join(__dirname, 'modelos', a))) return; const d = path.join(raiz, id, b); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, por(mod(a)));
  });
});
// painel do grupo: usa o mesmo visual dos painéis das lojas
{
  const pn = mod('painel.html'), v = { V, CSSBASE: pn.match(/<style>([\s\S]*?)<\/style>/)[1], FONTES: (pn.match(/<link[^>]+fonts[^>]+>/g) || []).join('\n') };
  fs.mkdirSync(path.join(raiz, 'painel'), { recursive: true });
  fs.writeFileSync(path.join(raiz, 'painel/index.html'), mod('grupo-painel.html').replace(/\{\{(\w+)\}\}/g, (z, k) => v[k]));
}
console.log('Páginas geradas, versão ' + V);
