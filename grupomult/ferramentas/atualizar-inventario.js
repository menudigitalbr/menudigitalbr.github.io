#!/usr/bin/env node
/* Atualiza o catálogo do Grupo Mult a partir da planilha do Saurus.
   Uso:  node ferramentas/atualizar-inventario.js "planilha.xlsx" [--correcoes correcoes.xlsx] [--conferencia saida.xlsx]
   Grava dados/multclean.json e dados/multseg.json (sem custo nem dado fiscal) e dados/ncm.json (só o NCM, que sai no orçamento).
   A planilha de conferência tem custo: guardar só no Drive, nunca no GitHub. */
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const X = require(path.join(raiz, 'comum/xlsx.full.min.js')), M = require(path.join(raiz, 'comum/motor.js'));
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const arq = process.argv[2]; if (!arq || arq.startsWith('--')) { console.error('Informe a planilha.'); process.exit(1); }
const abrir = f => { const w = X.read(fs.readFileSync(f), { type: 'buffer' }); return X.utils.sheet_to_json(w.Sheets[w.SheetNames[0]], { header: 1, raw: true, defval: '' }); };
const linhas = abrir(arq), itens = M.lerPlanilha(linhas);
const fCor = path.join(raiz, 'dados/correcoes.json'); let cor = fs.existsSync(fCor) ? JSON.parse(fs.readFileSync(fCor, 'utf8')) : {};
if (arg('--correcoes')) { cor = Object.assign(cor, M.lerCorrecoes(abrir(arg('--correcoes')))); fs.writeFileSync(fCor, JSON.stringify(cor, null, 1)); }
const antes = {}; ['multclean', 'multseg'].forEach(l => { const f = path.join(raiz, 'dados', l + '.json'); if (fs.existsSync(f)) JSON.parse(fs.readFileSync(f, 'utf8')).itens.forEach(a => a.s.forEach(s => { antes[s[0]] = s[1]; })); });
const r = M.montar(itens, cor), quando = new Date().toISOString();
const agora = {};
['multclean', 'multseg'].forEach(l => { r.lojas[l].forEach(a => a.s.forEach(s => { agora[s[0]] = s[1]; })); fs.writeFileSync(path.join(raiz, 'dados', l + '.json'), JSON.stringify(M.arquivo(l, r.lojas[l], quando))); });
// NCM de cada produto, para o PDF do orçamento (comum/orcamento.js)
{ const h = linhas.findIndex(l => l.map(String).includes('NCM')), c = h < 0 ? [] : linhas[h].map(String), iId = c.indexOf('ID_Produto'), iN = c.indexOf('NCM');
  if (iId >= 0) { const n = {}; linhas.slice(h + 1).forEach(l => { const id = String(l[iId]).replace(/\.0+$/, '').trim(), v = String(l[iN]).replace(/\D/g, '').padStart(8, '0'); if (id in agora && /^\d{8}$/.test(v) && +v) n[id] = v; }); fs.writeFileSync(path.join(raiz, 'dados/ncm.json'), JSON.stringify(n)); }
  else console.warn('Planilha sem a coluna NCM: dados/ncm.json ficou como estava.'); }
const R = r.rel, novos = Object.keys(agora).filter(i => !(i in antes)).length, sairam = Object.keys(antes).filter(i => !(i in agora)).length, mud = Object.keys(agora).filter(i => i in antes && antes[i] !== agora[i]).length;
console.log(`Lidos ${R.lidos} | no site ${R.publicados} (MultClean ${R.familias.multclean} cartões, MultSeg ${R.familias.multseg}) | desativados ${R.desativados} | internos ${R.internos} | repetidos ${R.duplicados.length} | sem preço ${R.semPreco} | a classificar ${R.aClassificar.length} | preço suspeito ${R.precoSuspeito.length}`);
console.log(`Em relação ao que estava no site: ${novos} novos, ${sairam} saíram, ${mud} com preço diferente.`);
if (arg('--conferencia')) { fs.writeFileSync(arg('--conferencia'), X.write(M.conferencia(X, r), { type: 'buffer', bookType: 'xlsx', compression: true })); console.log('Conferência salva em ' + arg('--conferencia')); }
