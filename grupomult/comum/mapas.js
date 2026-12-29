/* Janela "Abrir no mapa": no celular, a pessoa escolhe o aplicativo. O navegador não deixa um site saber quais aplicativos estão
   instalados, então a lista é fixa (o Mapas da Apple só aparece em iPhone e iPad). No computador, o link abre o Google Maps direto.
   Uso: <a data-mapa="multclean" target="_blank" href="link do Google Maps">. Se a loja mudar de endereço, trocar aqui e no href. */
(function () {
  const LOJAS = {
    multclean: { nome: 'MultClean', end: 'Rua João Mariano da Silva, Qd. 33, Lt. 7, Jundiaí, Anápolis - GO', lat: '-16.3447208', lng: '-48.9366708' },
    multseg: { nome: 'MultSeg', end: 'Av. São Francisco de Assis, 921, Jundiaí, Anápolis - GO', lat: '-16.3379218', lng: '-48.9437751' }
  };
  const ua = navigator.userAgent, apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), celular = apple || /Android/i.test(ua);
  if (!celular || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const e = encodeURIComponent;
  const opcoes = (l, google) => [
    ['Google Maps', 'Ver no mapa e traçar a rota', google],
    ['Waze', 'Ir dirigindo', `https://waze.com/ul?ll=${l.lat}%2C${l.lng}&navigate=yes`],
    apple && ['Mapas da Apple', 'O mapa que já vem no iPhone', `https://maps.apple.com/?ll=${l.lat},${l.lng}&q=${e(l.nome)}`],
    ['Uber', 'Chamar um carro até a loja', `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff%5Blatitude%5D=${l.lat}&dropoff%5Blongitude%5D=${l.lng}&dropoff%5Bnickname%5D=${e(l.nome)}&dropoff%5Bformatted_address%5D=${e(l.end)}`]
  ].filter(Boolean);
  let d;
  function criar() {
    const s = document.createElement('style');
    s.textContent = `.mapas{width:100%;max-width:460px;margin:auto auto 0;padding:24px 20px calc(20px + env(safe-area-inset-bottom));border:0;border-radius:24px 24px 0 0;background:#fff;color:var(--deep);font-family:inherit;box-sizing:border-box}
.mapas::backdrop{background:rgb(15 23 50 / .55)}
.mapas h2{margin:0;font-size:22px;line-height:1.2;font-weight:700}.mapas p{margin:6px 0 16px;font-size:15.5px;line-height:1.45;color:var(--muted)}
.mapas a{display:flex;flex-direction:column;justify-content:center;min-height:62px;margin-top:10px;padding:8px 18px;border:2px solid var(--line);border-radius:16px;color:var(--deep);text-decoration:none;box-sizing:border-box}
.mapas a:active{border-color:var(--navy)}.mapas a:focus-visible,.mapas button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.mapas b{font-size:17px;font-weight:700}.mapas small{font-size:14px;color:var(--muted);margin-top:2px}
.mapas button{width:100%;min-height:50px;margin-top:16px;border:0;border-radius:999px;background:var(--navy);color:#fff;font-family:inherit;font-weight:700;font-size:16px;cursor:pointer}
@media (min-width:600px){.mapas{margin:auto;border-radius:24px;padding-bottom:20px}}`;
    document.head.appendChild(s);
    d = document.createElement('dialog'); d.className = 'mapas'; d.setAttribute('aria-labelledby', 'mapas-t'); document.body.appendChild(d);
    /* fecha no botão, ao tocar fora e depois de escolher */
    d.addEventListener('click', ev => { if (ev.target === d || ev.target.closest('button')) d.close(); else if (ev.target.closest('a')) setTimeout(() => d.close(), 300); });
  }
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[data-mapa]'), l = a && LOJAS[a.dataset.mapa]; if (!l) return;
    ev.preventDefault(); if (!d) criar();
    d.innerHTML = `<h2 id="mapas-t">Abrir a ${l.nome} em qual aplicativo?</h2><p>${l.end}</p>` + opcoes(l, a.href).map(o => `<a target="_blank" rel="noopener" href="${o[2].replace(/&/g, '&amp;')}"><b>${o[0]}</b><small>${o[1]}</small></a>`).join('') + '<button type="button">Fechar</button>';
    d.showModal();
  });
})();
