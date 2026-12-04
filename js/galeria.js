// Amplia as fotos da galeria sem sair da página
(function () {
  var fotos = Array.prototype.slice.call(document.querySelectorAll('.foto'));
  var caixa = document.querySelector('.lightbox');
  if (!caixa || !caixa.showModal) return; // sem suporte: o link abre a foto
  var imagem = caixa.querySelector('img');
  var atual = 0;

  function mostrar(i) {
    atual = (i + fotos.length) % fotos.length;
    imagem.src = fotos[atual].href;
    imagem.alt = fotos[atual].querySelector('img').alt;
  }

  fotos.forEach(function (foto, i) {
    foto.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      mostrar(i);
      caixa.showModal();
    });
  });

  caixa.querySelector('.fechar').addEventListener('click', function () { caixa.close(); });
  caixa.querySelector('.anterior').addEventListener('click', function () { mostrar(atual - 1); });
  caixa.querySelector('.proxima').addEventListener('click', function () { mostrar(atual + 1); });
  caixa.addEventListener('click', function (e) { if (e.target === caixa) caixa.close(); });
  caixa.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });

  var inicio = null;
  caixa.addEventListener('touchstart', function (e) { inicio = e.changedTouches[0].clientX; }, { passive: true });
  caixa.addEventListener('touchend', function (e) {
    var d = e.changedTouches[0].clientX - inicio;
    if (Math.abs(d) > 50) mostrar(atual + (d < 0 ? 1 : -1));
  }, { passive: true });
})();
