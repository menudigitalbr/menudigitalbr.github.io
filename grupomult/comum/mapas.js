/* Janela "Abrir com": quem toca num link do mapa escolhe o aplicativo, no celular e no computador. O navegador não deixa um site saber
   quais aplicativos estão instalados, então a lista é fixa (o Mapas da Apple só aparece em iPhone, iPad e Mac).
   Vale para todo link do Google Maps das duas lojas, na página do grupo e dentro das lojas: basta a página carregar este arquivo.
   Se a loja mudar de endereço, trocar aqui, no index.html do grupo e no config.js da loja. */
(function () {
  const LOJAS = {
    multclean: { link: 'https://maps.app.goo.gl/sm2DLDWBHyM3xEjUA', nome: 'MultClean', end: 'Rua João Mariano da Silva, Qd. 33, Lt. 7, Jundiaí, Anápolis - GO', lat: '-16.3447208', lng: '-48.9366708' },
    multseg: { link: 'https://maps.app.goo.gl/CxpM1811YtSdiE126', nome: 'MultSeg', end: 'Av. São Francisco de Assis, 921, Jundiaí, Anápolis - GO', lat: '-16.3379218', lng: '-48.9437751' }
  };
  const apple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const e = encodeURIComponent;
  const opcoes = l => [
    ['Google Maps', l.link],
    ['Waze', `https://waze.com/ul?ll=${l.lat}%2C${l.lng}&navigate=yes`],
    apple && ['Mapas da Apple', `https://maps.apple.com/?ll=${l.lat},${l.lng}&q=${e(l.nome)}`],
    ['Uber', `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff%5Blatitude%5D=${l.lat}&dropoff%5Blongitude%5D=${l.lng}&dropoff%5Bnickname%5D=${e(l.nome)}&dropoff%5Bformatted_address%5D=${e(l.end)}`]
  ].filter(Boolean);
  let d;
  function criar() {
    const s = document.createElement('style');
    s.textContent = `.mapas{width:100%;max-width:460px;margin:auto auto 0;padding:24px 20px calc(20px + env(safe-area-inset-bottom));border:0;border-radius:24px 24px 0 0;background:#fff;color:var(--deep);font-family:inherit;box-sizing:border-box}
.mapas::backdrop{background:rgb(15 23 50 / .55)}
.mapas,.mapas::backdrop{opacity:0;transition:opacity .2s,translate .28s cubic-bezier(.05,.7,.1,1),overlay .2s allow-discrete,display .2s allow-discrete}
.mapas{translate:0 60px}.mapas[open],.mapas[open]::backdrop{opacity:1;translate:0 0}
@starting-style{.mapas[open],.mapas[open]::backdrop{opacity:0}.mapas[open]{translate:0 60px}}
@media (prefers-reduced-motion:reduce){.mapas,.mapas::backdrop{transition:none}}
.mapas h2{margin:0 0 14px;font-size:20px;line-height:1.2;font-weight:700}
.mapas a{display:flex;align-items:center;min-height:56px;margin-top:10px;padding:0 18px;font-size:17px;font-weight:700;border:2px solid var(--line);border-radius:16px;color:var(--deep);text-decoration:none;box-sizing:border-box}
.mapas a:active{border-color:var(--navy)}.mapas a:focus-visible,.mapas button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.mapas button{width:100%;min-height:50px;margin-top:16px;border:0;border-radius:999px;background:var(--navy);color:#fff;font-family:inherit;font-weight:700;font-size:16px;cursor:pointer}
@media (min-width:600px){.mapas{margin:auto;border-radius:24px;padding-bottom:20px}}`;
    document.head.appendChild(s);
    d = document.createElement('dialog'); d.className = 'mapas'; d.setAttribute('aria-labelledby', 'mapas-t'); document.body.appendChild(d);
    /* fecha no botão, ao tocar fora e depois de escolher */
    d.addEventListener('click', ev => { if (ev.target === d || ev.target.closest('button')) d.close(); else if (ev.target.closest('a')) setTimeout(() => d.close(), 300); });
  }
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[href]'), l = a && !a.closest('.mapas') && Object.values(LOJAS).find(x => x.link === a.href); if (!l) return;
    ev.preventDefault(); if (!d) criar();
    d.innerHTML = `<h2 id="mapas-t">Abrir com</h2>` + opcoes(l).map(o => `<a target="_blank" rel="noopener" href="${o[1].replace(/&/g, '&amp;')}">${o[0]}</a>`).join('') + '<button type="button">Fechar</button>';
    d.showModal();
  });
})();
