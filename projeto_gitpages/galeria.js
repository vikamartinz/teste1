(function () {
  const items = window.GALERIA || [];
  const names = { davi: 'Davi', lorena: 'Lorena' };
  const grid = document.getElementById('gl-grid');
  const empty = document.getElementById('gl-empty');
  const modal = document.getElementById('gl-modal');
  const mFig = document.getElementById('gl-modal-media');
  const mTitle = document.getElementById('gl-modal-title');
  const mText = document.getElementById('gl-modal-text');
  let filter = 'todos', visible = [], current = 0, lastFocus = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function who(it) { return names[it.owner] || ''; }

  function media(it, i, big) {
    if (it.src) return '<img ' + (big ? 'class="gl-big" ' : '') + 'src="' + esc(it.src) + '" alt="Print do trabalho ' + esc(it.title) + ' (' + who(it) + ')" loading="lazy">';
    const n = (it.title.match(/\d+/) || [i + 1])[0];
    return '<div class="gl-ph ' + esc(it.owner) + (big ? ' gl-ph-big' : '') + '"><b>' + esc(n) + '</b><span>' + who(it) + ' · print do projeto</span></div>';
  }

  function render() {
    visible = items.filter(it => filter === 'todos' || it.owner === filter);
    grid.innerHTML = visible.map((it, i) =>
      '<li class="gl-item"><button type="button" class="gl-card" data-i="' + i + '" aria-label="Ampliar ' + esc(it.title) + ' de ' + who(it) + '">' +
      media(it, i, false) +
      '<span class="gl-cap"><strong>' + esc(it.title) + '</strong><span>' + who(it) + '</span></span></button></li>').join('');
    empty.hidden = visible.length > 0;
  }

  document.querySelectorAll('.gl-chip').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.gl-chip').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
    filter = btn.dataset.filter; render();
  }));

  grid.addEventListener('click', e => {
    const card = e.target.closest('.gl-card'); if (!card) return;
    lastFocus = card; open(parseInt(card.dataset.i, 10));
  });

  function show() {
    const it = visible[current];
    mFig.innerHTML = it.src
      ? '<img class="gl-big" src="' + esc(it.src) + '" alt="Print do trabalho ' + esc(it.title) + ' (' + who(it) + ')">'
      : '<div class="gl-ph ' + esc(it.owner) + ' gl-ph-big"><b>' + esc((it.title.match(/\d+/) || [current + 1])[0]) + '</b><span>' + who(it) + ' · coloque o print em galeria</span></div>';
    mTitle.textContent = it.title + ' — ' + who(it);
    mText.textContent = it.caption || '';
  }
  function open(i) { current = i; show(); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.getElementById('gl-close').focus(); }
  function close() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); if (lastFocus) lastFocus.focus(); }
  function step(d) { current = (current + d + visible.length) % visible.length; show(); }

  document.getElementById('gl-close').addEventListener('click', close);
  document.getElementById('gl-prev').addEventListener('click', () => step(-1));
  document.getElementById('gl-next').addEventListener('click', () => step(1));
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  render();
})();
