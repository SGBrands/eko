/* NOMI: small DOM additions the CSS cannot make. Safe to run more than once. */
(function () {
  function group(label, beforeId) {
    var el = document.getElementById(beforeId);
    if (!el || el.previousElementSibling && el.previousElementSibling.classList.contains('nomi-nav-group')) return;
    var g = document.createElement('div');
    g.className = 'nomi-nav-group';
    g.textContent = label;
    el.parentNode.insertBefore(g, el);
  }
  function run() {
    group('Build', 'webBtn');
    group('Grow', 'engageBtn');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
})();
