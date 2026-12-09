(function () {
  const params = new URLSearchParams(location.search);
  const target = params.get('for');                       
  const names = { davi: 'Davi', lorena: 'Lorena' };
  const dest = target && names[target] ? './' + target + '-1.html' : './projetos.html';
  const $ = id => document.getElementById(id);

  const forLine = $('login-for');
  forLine.innerHTML = target && names[target]
    ? 'Entre para ver os projetos ' + (target === 'lorena' ? 'da ' : 'do ') + '<strong>' + names[target] + '</strong>'
    : 'Entre para ver os projetos';

  let mode = 'login';
  const form = $('login-form'), msg = $('login-msg');
  const title = $('login-title'), submit = $('login-submit');
  const regText = $('register-text'), remember = $('remember-row');

  function say(text, kind) { msg.textContent = text; msg.className = 'login-msg ' + (kind || ''); }

  function setMode(m) {
    mode = m;
    say('');
    if (m === 'register') {
      title.textContent = 'Cadastro';
      submit.value = 'Criar conta';
      regText.innerHTML = 'Já tem uma conta? <a href="#" id="toggle-mode">Entrar</a>';
      remember.style.visibility = 'hidden';
    } else {
      title.textContent = 'Login';
      submit.value = 'Entrar';
      regText.innerHTML = 'Não tem uma conta? <a href="#" id="toggle-mode">Cadastre-se</a>';
      remember.style.visibility = 'visible';
    }
    $('toggle-mode').addEventListener('click', e => { e.preventDefault(); setMode(mode === 'login' ? 'register' : 'login'); });
  }
  setMode('login');

  $('forgot').addEventListener('click', e => {
    e.preventDefault();
    say('Peça a senha para o Davi ou para a Lorena, ou cadastre-se.', 'ok');
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const user = $('user').value.trim(), pass = $('pass').value;
    if (mode === 'register') {
      if (user.length < 3) return say('O usuário precisa ter pelo menos 3 letras.', 'error');
      if (pass.length < 4) return say('A senha precisa ter pelo menos 4 caracteres.', 'error');
      if (Auth.exists(user)) return say('Esse usuário já existe. Escolha outro.', 'error');
      if (!Auth.register(user, pass)) return say('Não foi possível criar a conta neste navegador.', 'error');
      Auth.login(user, true);
      say('Conta criada! Entrando...', 'ok');
      setTimeout(() => location.href = dest, 700);
      return;
    }
    if (!Auth.check(user, pass)) return say('Usuário ou senha incorretos.', 'error');
    Auth.login(user, $('remember').checked);
    say('Bem-vindo(a), ' + user + '!', 'ok');
    setTimeout(() => location.href = dest, 600);
  });
})();
