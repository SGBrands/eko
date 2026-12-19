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
    // eko's panel differs from the test account in three settings that change on Jan 1 (backups/2026-12-19/tcw-panel-settings.md).
    // In preview only, show them as they will be: Archivo font, black brand color, white Add Widget panel.
    function panelAsJan1() {
      var st = document.querySelectorAll('style');
      for (var k = 0; k < st.length; k++) {
        var t = st[k].textContent;
        if (!t || t.indexOf('--platform-color-primary') < 0 && t.indexOf('--globalFont') < 0 && t.indexOf('addWidgetsWindow') < 0) continue;
        var n = t.replace(/#424245/gi, '#000000').replace(/rgb\(66, ?66, ?69\)/g, 'rgb(0, 0, 0)').replace(/["']DM Sans["']/g, 'Archivo').replace(/#f8f8f8/gi, '#ffffff').replace(/rgb\(248, ?248, ?248\)/g, 'rgb(255, 255, 255)');
        if (n !== t) st[k].textContent = n;
      }
    }
    // eko's markup also loads an Adobe Fonts kit with its own Archivo (400/700). The test account does not,
    // and that kit would replace the regular and bold weights of NOMI's Archivo. Switch it off, as on Jan 1.
    function noTypekit() {
      var tk = document.querySelectorAll('link[href*="use.typekit.net"]');
      for (var j = 0; j < tk.length; j++) tk[j].disabled = true;
    }
    var fix = document.createElement('style');
    fix.textContent = 'html:root:root{--globalFont:Archivo,sans-serif !important}';
    head.appendChild(fix);
    function both() { panelAsJan1(); noTypekit(); }
    both();
    document.addEventListener('DOMContentLoaded', both);
    window.addEventListener('load', both);
    if (window.MutationObserver) {
      var mo = new MutationObserver(both);
      mo.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { mo.disconnect(); }, 15000);
    }
  } catch (e) {}
})();
