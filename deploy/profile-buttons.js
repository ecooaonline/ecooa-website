document.querySelectorAll('[data-ordem-texto][data-item-par]').forEach(function (texto) {
  var botao = texto.querySelector('button');
  if (!botao || botao.hasAttribute('data-perfil')) return;
  var par = texto.getAttribute('data-item-par');
  var fotos = texto.parentElement.querySelectorAll('[data-ordem-foto][data-item-par]');
  for (var i = 0; i < fotos.length; i++) {
    if (fotos[i].getAttribute('data-item-par') !== par) continue;
    var gatilho = fotos[i].querySelector('[data-perfil]');
    if (gatilho) botao.setAttribute('data-perfil', gatilho.getAttribute('data-perfil'));
    break;
  }
});
