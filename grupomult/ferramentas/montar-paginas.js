#!/usr/bin/env node
/* Gera as páginas das duas lojas a partir dos modelos. Rodar depois de mudar qualquer coisa em ferramentas/modelos/.
   Aumente V a cada publicação para o navegador do cliente não ficar com arquivo antigo. */
const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..');
const V = process.argv[2] || JSON.parse(fs.readFileSync(path.join(__dirname, 'versao.json'), 'utf8')).v;
fs.writeFileSync(path.join(__dirname, 'versao.json'), JSON.stringify({ v: +V }));
const L = {
  multclean: { ID: 'multclean', NOME: 'MultClean', SUB: 'Higiene e limpeza profissional', DESC: 'Limpeza, higiene, papéis e utensílios. Busque, monte o pedido e envie pelo WhatsApp.', TEMA: '#243670', ICONE: '../img/icone-multclean.svg',
    OG: 'https://menudigitalbr.github.io/grupomult/img/og-multclean.jpg', LOGO: '<img src="../img/logo-multclean.svg" alt="MultClean">', LOGORODAPE: '<div class="ft-logo"><img src="../img/logo-multclean.svg" alt="MultClean"></div>',
    LOGOAC: '<img src="../../img/logo-multclean.svg" alt="MultClean">', LOGOPN: '<img src="../../img/logo-multclean.svg" alt="MultClean">', CSSVARS: '', CSSAC: '', CSSPN: '' },
  multseg: { ID: 'multseg', NOME: 'MultSeg', SUB: 'Equipamentos de segurança e descartáveis', DESC: 'EPIs, luvas, calçados, ferragens, copos e embalagens. Busque, monte o pedido e envie pelo WhatsApp.', TEMA: '#243670', ICONE: '../img/icone-multseg.svg',
    OG: 'https://menudigitalbr.github.io/grupomult/img/og-multseg.jpg', LOGO: '<img src="../img/logo-multseg-curta.svg" alt="MultSeg">', LOGORODAPE: '<div class="ft-logo"><img src="../img/logo-multseg.svg" alt="MultSeg Equipamentos de Segurança e Descartáveis"></div>',
    CSSVARS: '--bg:#F7F5EE;--cream:#FBFAF5;--brgb:247 245 238;--acc:#ECB122;--argb:236 177 34;--acc-soft:#FCF1D3;--acc-txt:#855800;--acc-claro:#F9DE98;--acc-ink:#243670;--preco:#28378C;--ib:#FAD985;--ir-bg:#DFF3FC;--ir-tx:#243670',
    LOGOAC: '<img src="../../img/logo-multseg-curta.svg" alt="MultSeg">', LOGOPN: '<img src="../../img/logo-multseg-curta.svg" alt="MultSeg">',
    CSSAC: '--bg:#F7F5EE;--cyan:#ECB122;--cyan-soft:#FCF1D3', CSSPN: '--bg:#F7F5EE;--cyan:#ECB122;--cyan-soft:#FCF1D3;--ib:#FAD985' }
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
// páginas escritas à mão: só a versão dos arquivos muda
['index.html', 'orcamento/index.html', 'conta/index.html'].forEach(f => { const p = path.join(raiz, f); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\?v=\d+(?=['"])/g, '?v=' + V)); });
// painel do grupo: usa o mesmo visual dos painéis das lojas
{
  const pn = mod('painel.html'), v = { V, CSSBASE: pn.match(/<style>([\s\S]*?)<\/style>/)[1], FONTES: '<link rel="stylesheet" href="../comum/fontes.css?v=' + V + '">' };
  fs.mkdirSync(path.join(raiz, 'painel'), { recursive: true });
  fs.writeFileSync(path.join(raiz, 'painel/index.html'), mod('grupo-painel.html').replace(/\{\{(\w+)\}\}/g, (z, k) => v[k]));
}
console.log('Páginas geradas, versão ' + V);
