
(function () {
  const info = window.HOME_INFO; if (!info) return;
  Object.keys(info).forEach(k => { const el = document.getElementById('hi-' + k); if (el) el.textContent = info[k]; });
})();
