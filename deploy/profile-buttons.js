document.querySelectorAll('[data-ordem-texto]').forEach(function (texto) {
  var botao = texto.querySelector('button');
  if (!botao || botao.hasAttribute('data-perfil')) return;
  var par = texto.getAttribute('data-item-par') || texto.getAttribute('data-item-idpar');
  if (!par) return;
  var fotos = texto.parentElement.querySelectorAll('[data-ordem-foto]');
  for (var i = 0; i < fotos.length; i++) {
    var fotoPar = fotos[i].getAttribute('data-item-par') || fotos[i].getAttribute('data-item-idpar');
    if (fotoPar !== par) continue;
    var gatilho = fotos[i].querySelector('[data-perfil]');
    if (gatilho) botao.setAttribute('data-perfil', gatilho.getAttribute('data-perfil'));
    break;
  }
});
