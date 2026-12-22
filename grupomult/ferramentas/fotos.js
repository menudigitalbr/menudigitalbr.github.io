#!/usr/bin/env node
/* Lista as fotos da pasta fotos/ para o catálogo usar. Nome do arquivo = ID do Saurus ou código de barras. */
const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..'), o = {};
fs.readdirSync(path.join(raiz, 'fotos')).filter(f => /^\d+\.(webp|png|jpe?g)$/i.test(f)).forEach(f => { o[f.replace(/\.\w+$/, '')] = f; });
fs.writeFileSync(path.join(raiz, 'dados/fotos.json'), JSON.stringify(o)); console.log(Object.keys(o).length + ' fotos no catálogo');
