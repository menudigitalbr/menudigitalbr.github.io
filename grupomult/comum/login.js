/* Cartão "Login": explica para que serve antes de abrir conta/ (Renato, 29/12/2026). Quem já entrou neste aparelho vai direto. */
(function () {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  let d;
  function criar(url) {
    d = document.createElement('dialog'); d.className = 'lgn'; d.setAttribute('aria-labelledby', 'lgn-t');
    d.innerHTML = `<h2 id="lgn-t">Sua empresa compra com frequência?</h2><p>Faça login e facilite os próximos pedidos:</p>
      <ul><li>Veja seus orçamentos anteriores</li><li>Baixe o PDF quando precisar</li><li>Saiba se a loja já aprovou</li></ul>
      <a class="p" href="${url}">Fazer login</a><button type="button">Agora não</button><small>Compra para casa? Não precisa de login.</small>`;
    document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('button')) d.close(); });
    addEventListener('pageshow', () => d.open && d.close());
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href$="conta/"]'); if (!a || a.closest('.lgn')) return;
    try { if (localStorage.getItem('gm-conta-teste')) return; } catch (x) { }
    e.preventDefault(); if (!d) criar(a.getAttribute('href')); d.showModal();
  });
})();
