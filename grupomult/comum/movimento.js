/* Movimento feito por código: troca de tela, etapas do pedido e contador do botão "Pedido". O resto está no fim do loja.css.
   Não faz nada se a pessoa pediu menos movimento no aparelho. */
window.MOVIMENTO = (function () {
  const pode = el => el && el.animate && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  return {
    // lado: 1 = avançou (entra da direita), -1 = voltou (entra da esquerda), 0 = só aparece
    entra(el, lado) { if (pode(el)) el.animate([{ opacity: 0, transform: `translateX(${28 * (lado || 0)}px)` }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.05,.7,.1,1)' }); },
    pulsa(el) { if (pode(el)) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)', offset: .35 }, { transform: 'scale(1)' }], { duration: 360, easing: 'ease-out' }); }
  };
})();
