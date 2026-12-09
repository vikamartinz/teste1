(function () {
  const c = window.CONTATO || {};
  const mail = document.getElementById('ct-mail');
  mail.textContent = c.email || ''; mail.href = 'mailto:' + (c.email || '');
  const list = document.getElementById('ct-social');
  list.innerHTML = (c.redes || []).map(r =>
    '<li><a href="' + r.url + '" target="_blank" rel="noopener"><i class="bx ' + r.icone + '"></i><span>' + r.nome + '</span></a></li>').join('');

  const form = document.getElementById('ct-form'), msg = document.getElementById('ct-msg');
  function say(t, k) { msg.textContent = t; msg.className = 'ct-msg ' + (k || ''); }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome = form.nome.value.trim(), email = form.email.value.trim();
    const assunto = form.assunto.value.trim(), texto = form.mensagem.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return say('Digite um e-mail válido.', 'error');
    const corpo = texto + '\n\n— ' + nome + ' (' + email + ')';
    say('Abrindo o seu aplicativo de e-mail com a mensagem pronta...', 'ok');
    location.href = 'mailto:' + encodeURIComponent(c.email || '') + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
  });
})();
