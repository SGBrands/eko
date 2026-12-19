/* NOMI hidden preview for eko (Dec 19, 2026 to Jan 1, 2027).
   Does nothing unless this browser turned preview on:
     turn on:  open any eko admin page with #nomi-preview-on at the end of the address
     turn off: open any eko admin page with #nomi-preview-off
   Customers never see a change. On Jan 1 this line is replaced by the live/ files (backups/2026-12-19/go-live.md). */
(function () {
  var KEY = 'nomi-preview', on = false;
  try {
    var h = location.hash || '';
    if (h.indexOf('nomi-preview-on') > -1) localStorage.setItem(KEY, 'on');
    if (h.indexOf('nomi-preview-off') > -1) localStorage.removeItem(KEY);
    if (/nomi-preview-(on|off)/.test(h) && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    on = localStorage.getItem(KEY) === 'on';
  } catch (e) { return; }
  if (!on) return;
  try {
    var base = 'https://sgbrands.github.io/eko/live/', v = '?p=' + Math.floor(Date.now() / 600000);
    // switch off eko's current look so the two never mix
    var old = document.querySelectorAll('link[href*="ekobuilder-tcwlook.css"]');
    for (var i = 0; i < old.length; i++) old[i].disabled = true;
    var head = document.head || document.getElementsByTagName('head')[0];
    function css(href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; head.appendChild(l); }
    css(base + 'nomi-base.css' + v);
    css(base + 'nomi-design.css' + v);
    css('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;650;700;800&family=Spline+Sans+Mono:wght@400;500;600&display=swap');
    var s = document.createElement('script'); s.src = base + 'nomi.js' + v; s.defer = true; head.appendChild(s);
    document.documentElement.className += ' nomi-preview';
  } catch (e) {}
})();
