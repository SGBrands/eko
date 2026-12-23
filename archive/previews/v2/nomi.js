/* NOMI shell: small DOM additions the CSS cannot make. Desktop only. Safe to run many times. */
(function () {
  var DESKTOP = '(min-width: 992px)';
  var SECTIONS = [
    { name: 'Home', href: '/me/dashboard', match: /^\/me\/dashboard/ },
    { name: 'Websites & funnels', href: '/me/website', match: /^\/me\/website/ },
    { name: 'Store', href: '/me/store/', match: /^\/me\/store/ },
    { name: 'Appointments', href: '/me/crm/bookings', match: /^\/me\/crm\/bookings/ },
    { name: 'Email & automations', href: '/me/crm/marketing', match: /^\/me\/crm\/marketing/ },
    { name: 'Contacts', href: '/me/crm', match: /^\/me\/crm/ },
    { name: 'Community', href: '/me/community', match: /^\/me\/community/ },
    { name: 'Admins', href: '/me/settings/access', match: /^\/me\/settings\/access/ },
    { name: 'Billing', href: '/me/settings/billing', match: /^\/me\/settings\/billing/ },
    { name: 'Settings', href: '/me/settings', match: /^\/me\/settings/ }
  ];
  var LABELS = { dashBtn: 'Home', webBtn: 'Websites & funnels', storeBtn: 'Store', engageBtn: 'Contacts', bookingBtn: 'Appointments', marketingBtn: 'Email & automations', lmsBtn: 'Community' };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function icon(name) { var i = el('span', 'nomi-ms', name); i.setAttribute('aria-hidden', 'true'); return i; }
  function section() {
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].match.test(location.pathname)) return SECTIONS[i];
    return null;
  }
  function brand() {
    var t = document.title.split(' - ');
    var name = t.length > 1 ? t[0].trim() : '';
    try {
      if (name) localStorage.setItem('nomiBrand', name);
      else name = localStorage.getItem('nomiBrand') || '';
    } catch (e) {}
    return name || (window.userDomain ? String(window.userDomain) : 'My site');
  }
  function siteUrl() { return window.userDomain ? 'https://' + String(window.userDomain).replace(/^https?:\/\//, '') : location.origin; }

  /* Path "Brand / Section". Clicking the brand opens eko's site switcher. */
  function pathEl(rest) {
    var p = el('span', 'nomi-path');
    var b = el('a', 'nomi-path-brand', brand());
    b.href = '#';
    b.title = 'Switch site';
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      var sw = document.querySelector('#action-bar .logo-navs-wrapper > .switch-funnel-site');
      if (sw) sw.click();
    });
    p.appendChild(b);
    p.appendChild(document.createTextNode(' / ' + rest));
    return p;
  }

  function rail() {
    document.querySelectorAll('#action-bar a.top-bar-nav-item').forEach(function (a) {
      var t = LABELS[a.id] || (a.id === 'tcwTribeMenu' ? a.textContent.replace(/\s+/g, ' ').trim() : '');
      if (t && a.getAttribute('aria-label') !== t) { a.setAttribute('aria-label', t); a.setAttribute('title', t); }
    });
    var bar = document.getElementById('action-bar');
    if (!bar || bar.querySelector('.nomi-rail-foot')) return;
    var f = el('div', 'nomi-rail-foot');
    var tools = document.querySelector('#action-bar .tools-wrapper');
    if (tools) { f.appendChild(tools); var t = tools.querySelector('#tools'); if (t) { t.setAttribute('title', 'Tools'); t.setAttribute('aria-label', 'Tools'); } }
    var help = el('a', 'nomi-rail-btn');
    help.href = '#';
    help.title = 'Help';
    help.setAttribute('aria-label', 'Help');
    help.appendChild(icon('help_outline'));
    help.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (window.gist && window.gist.chat) window.gist.chat('open');
      else { var b = document.querySelector('.dash-help-button'); if (b) b.click(); }
    });
    f.appendChild(help);
    var full = window.userName ? String(window.userName).replace(/[™®]/g, '').trim() : '';
    if (full) {
      var parts = full.split(/\s+/);
      var a = el('span', 'nomi-avatar', (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '')).toUpperCase());
      a.title = full;
      f.appendChild(a);
    }
    bar.appendChild(f);
  }

  function topBar() {
    if (document.body.classList.contains('nomi-builder')) return;
    var wa = document.querySelector('.main-content-wrapper > .working-area-wrapper');
    if (!wa || wa.querySelector(':scope > .nomi-top')) return;
    var top = el('div', 'nomi-top');
    var s = section();
    top.appendChild(pathEl(s ? s.name : 'Home'));
    top.appendChild(el('span', 'nomi-top__space'));
    var view = el('a', 'nomi-pill');
    view.href = siteUrl();
    view.target = '_blank';
    view.rel = 'noopener';
    view.appendChild(icon('public'));
    view.appendChild(document.createTextNode('View site'));
    top.appendChild(view);
    wa.insertBefore(top, wa.firstChild);
    wa.classList.add('nomi-has-top');
  }

  function builderLane() {
    if (!document.body.classList.contains('nomi-builder')) return;
    var lane = document.querySelector('.builder-action-lane');
    if (!lane) return;
    var left = lane.querySelector(':scope > .flex-1');
    if (left && !left.querySelector('.nomi-path')) left.insertBefore(pathEl('Websites'), left.firstChild);
    var mode = document.getElementById('editorModeToggle');
    if (mode && !lane.querySelector('.nomi-lane-url')) {
      var url = el('a', 'nomi-lane-url');
      url.href = siteUrl();
      url.target = '_blank';
      url.rel = 'noopener';
      url.title = 'Open the live site';
      url.appendChild(icon('lock'));
      url.appendChild(document.createTextNode(siteUrl().replace(/^https?:\/\//, '')));
      mode.parentNode.insertBefore(url, mode.nextSibling);
    }
    lane.querySelectorAll(':scope > .justify-flex-end > *').forEach(function (x) {
      if (/ai assistant/i.test(x.textContent) && !x.classList.contains('nomi-hide')) x.classList.add('nomi-hide');
    });
    if (lane.querySelector('a.connect-domain') && !lane.querySelector('.nomi-lane-domain')) {
      var d = el('button', 'nomi-lane-domain');
      d.type = 'button';
      d.appendChild(icon('language'));
      d.appendChild(document.createTextNode('Domain settings'));
      d.addEventListener('click', function () { var c = document.querySelector('.builder-action-lane a.connect-domain'); if (c) c.click(); });
      lane.appendChild(d);
    }
    if (document.getElementById('previewButtonSmall') && !lane.querySelector('.nomi-lane-preview')) {
      var p = el('button', 'nomi-lane-preview');
      p.type = 'button';
      p.appendChild(icon('visibility'));
      p.appendChild(document.createTextNode('Preview'));
      p.addEventListener('click', function () { var b = document.getElementById('previewButtonSmall'); if (b) b.click(); });
      lane.appendChild(p);
    }
  }

  function run() {
    if (!document.body || !window.matchMedia(DESKTOP).matches) return;
    var builder = /^\/me\/website/.test(location.pathname);
    if (document.body.classList.contains('nomi-builder') !== builder) document.body.classList.toggle('nomi-builder', builder);
    rail();
    topBar();
    builderLane();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  var timer;
  new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(run, 150); }).observe(document.documentElement, { childList: true, subtree: true });
})();
