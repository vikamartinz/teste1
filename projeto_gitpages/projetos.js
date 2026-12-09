(function () {
  const owner = document.body.dataset.owner;
  const idx = Number.parseInt(document.body.dataset.index, 10) - 1;
  const portfolio = window.PORTFOLIOS && window.PORTFOLIOS[owner];
  if (!portfolio || !Number.isInteger(idx) || !portfolio.projects[idx]) return;

  const projects = portfolio.projects;
  const total = projects.length;
  const pageOf = index => './' + owner + '-' + (index + 1) + '.html';
  const phone = document.getElementById('sx-phone');
  const scene = document.getElementById('sx-scene');
  const fit = document.getElementById('sx-fit');
  const project = projects[idx];
  const previous = document.getElementById('sx-prev');
  const next = document.getElementById('sx-next');
  const image = document.getElementById('sx-project-image');

  document.getElementById('sx-owner-title').textContent = 'Projetos de ' + portfolio.name;
  document.getElementById('sx-count').textContent = 'Projeto ' + (idx + 1) + ' de ' + total;
  document.getElementById('sx-project-title').textContent = project.title;
  document.getElementById('sx-project-description').textContent = project.body;
  image.src = project.image;
  image.alt = 'Imagem do projeto ' + project.title;

  previous.href = pageOf((idx - 1 + total) % total);
  next.href = pageOf((idx + 1) % total);
  previous.addEventListener('click', function (event) {
    event.preventDefault();
    window.location.assign(previous.href);
  });
  next.addEventListener('click', function (event) {
    event.preventDefault();
    window.location.assign(next.href);
  });

  for (let index = 0; index < 4; index++) {
    const corner = document.createElement('div');
    corner.className = 'corner corner-' + ['tl', 'tr', 'bl', 'br'][index];
    for (let layerIndex = 1; layerIndex <= 16; layerIndex++) {
      const layer = document.createElement('div');
      layer.className = 'c-layer';
      layer.style.transform = 'translateZ(-' + layerIndex + 'px)';
      corner.appendChild(layer);
    }
    phone.appendChild(corner);
  }

  const logout = document.getElementById('sx-logout');
  logout.addEventListener('click', function (event) {
    event.preventDefault();
    if (window.Auth && typeof window.Auth.logout === 'function') window.Auth.logout();
    window.location.href = './index.html';
  });

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let pointerActive = false;
  let elapsed = 0;
  const smooth = (from, to, amount) => from + (to - from) * amount;

  function movePhone() {
    if (!pointerActive) {
      elapsed += 0.012;
      targetY = Math.sin(elapsed) * 17;
      targetX = Math.cos(elapsed * 0.78) * 8;
    }
    currentX = smooth(currentX, targetX, 0.055);
    currentY = smooth(currentY, targetY, 0.055);
    phone.style.transform = 'rotateX(' + currentX + 'deg) rotateY(' + currentY + 'deg)';
    window.requestAnimationFrame(movePhone);
  }

  function pointPhone(x, y) {
    const bounds = phone.getBoundingClientRect();
    const dx = (x - (bounds.left + bounds.width / 2)) / Math.max(bounds.width, 1);
    const dy = (y - (bounds.top + bounds.height / 2)) / Math.max(bounds.height, 1);
    targetY = Math.max(-24, Math.min(24, dx * 48));
    targetX = Math.max(-18, Math.min(18, -dy * 36));
    pointerActive = true;
  }

  document.addEventListener('pointermove', event => pointPhone(event.clientX, event.clientY));
  document.addEventListener('pointerleave', () => { pointerActive = false; });
  document.addEventListener('pointerdown', event => pointPhone(event.clientX, event.clientY));
  movePhone();

  function fitScene() {
    if (!fit || !scene) return;
    fit.style.transform = 'none';
    const availableWidth = Math.max(260, window.innerWidth - 36);
    const availableHeight = Math.max(360, window.innerHeight - 145);
    const scale = Math.min(1, availableWidth / scene.offsetWidth, availableHeight / scene.offsetHeight);
    fit.style.transform = 'scale(' + scale + ')';
  }

  window.addEventListener('resize', fitScene);
  window.addEventListener('load', fitScene);
  fitScene();
})();
