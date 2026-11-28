/* NOMI: small DOM additions the CSS cannot make. Safe to run many times. */
(function () {
  function group(label, beforeId) {
    var el = document.getElementById(beforeId);
    if (!el) return;
    var prev = el.previousElementSibling;
    if (prev && prev.classList.contains('nomi-nav-group')) return;
    var g = document.createElement('div');
    g.className = 'nomi-nav-group';
    g.textContent = label;
    el.parentNode.insertBefore(g, el);
  }
  function welcome() {
    var anchor = document.querySelector('.dashboard-new-content .header-row');
    if (!anchor) return;
    var existing = document.querySelector('.nomi-welcome');
    if (existing && existing.getAttribute('data-filled')) return;
    var h = new Date().getHours();
    var hello = h < 12 ? 'Good morning.' : h < 18 ? 'Good afternoon.' : 'Good evening.';
    var tabs = document.querySelectorAll('.anl-tabs .anl-tab');
    var visits = '', trend = '';
    tabs.forEach(function (t) {
      if (/traffic|visits/i.test(t.textContent)) {
        var n = t.querySelector('.anlt[aria-label]');
        visits = n ? n.getAttribute('aria-label') : '';
        var d = t.querySelector('.anl-delta');
        var m = d && d.textContent.match(/(\d+)\s*%/);
        if (m) trend = (d.classList.contains('anl-down') ? 'down ' : 'up ') + m[1] + '%';
      }
    });
    var line = visits ? visits + ' visits in the last 7 days' + (trend ? ', ' + trend + '.' : '.') : 'Here is how your business is doing this week.';
    if (existing) { existing.querySelector('p').textContent = line; if (visits) existing.setAttribute('data-filled', '1'); return; }
    var day = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    var band = document.createElement('section');
    band.className = 'nomi-welcome';
    band.innerHTML =
      '<div class="nomi-welcome__path"><span>Home / This week</span><span></span></div>' +
      '<h2></h2><p></p>' +
      '<div class="nomi-welcome__actions"><a class="is-primary" href="/me/website">Open the builder</a><a href="/me/crm">See contacts</a></div>';
    band.querySelector('.nomi-welcome__path span:last-child').textContent = day;
    band.querySelector('h2').textContent = hello;
    band.querySelector('p').textContent = line;
    if (visits) band.setAttribute('data-filled', '1');
    anchor.parentNode.insertBefore(band, anchor);
  }
  function compact() {
    var on = /^\/me\/website/.test(location.pathname);
    document.body.classList.toggle('nomi-compact', on);
    document.querySelectorAll('#action-bar a.top-bar-nav-item').forEach(function (a) {
      var t = a.textContent.replace(/\s+/g, ' ').trim();
      if (t && !a.getAttribute('aria-label')) { a.setAttribute('aria-label', t); a.setAttribute('title', t); }
    });
  }
  function run() {
    compact();
    group('Build', 'webBtn');
    group('Grow', 'engageBtn');
    if (window.matchMedia('(min-width: 992px)').matches) welcome();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 150); }).observe(document.documentElement, { childList: true, subtree: true });
})();
