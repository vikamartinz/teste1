
(function () {
  const owner = document.body.dataset.owner;
  const other = owner === 'davi' ? 'lorena' : 'davi';
  const s = window.SOBRE[owner], o = window.SOBRE[other];
  const $ = id => document.getElementById(id);

  document.title = s.name + ' | Sobre nós | Portfólio Davi e Lorena';
  $('ab-logo-name').textContent = s.name;
  $('ab-title').textContent = s.name;
  $('ab-role').textContent = s.role;
  $('ab-bio').textContent = s.bio;
  $('ab-projects').textContent = s.projectsLabel;
  $('ab-projects').href = s.projectsLink;
  $('ab-other').textContent = 'Conhecer ' + (other === 'lorena' ? 'a ' : 'o ') + o.name;
  $('ab-other').href = './sobre-' + other + '.html';

  const card = $('ab-card'), fit = $('ab-fit');

  if (window.matchMedia('(hover: none)').matches) {
    card.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      card.classList.toggle('open');
    });
  }

  function fitCard() {
    fit.style.transform = 'none';
    const stage = fit.parentElement;
    const s = Math.min(1, (window.innerWidth - 24) / 640, stage.clientHeight / 560);
    fit.style.transform = 'scale(' + s + ')';
  }
  window.addEventListener('resize', fitCard);
  window.addEventListener('load', fitCard);
  fitCard();
})();
