/* NOMI: small DOM additions the CSS cannot make. Desktop only. Safe to run many times. */
(function () {
  var DESKTOP = '(min-width: 992px)';
  var SECTIONS = [
    { name: 'Home', href: '/me/dashboard', icon: 'home', match: /^\/me\/dashboard/ },
    { name: 'Editor', href: '/me/website', icon: 'web', match: /^\/me\/website/ },
    { name: 'Store', href: '/me/store/', icon: 'storefront', match: /^\/me\/store/ },
    { name: 'Appointments', href: '/me/crm/bookings', icon: 'event_available', match: /^\/me\/crm\/bookings/ },
    { name: 'Email & automations', href: '/me/crm/marketing', icon: 'mail', match: /^\/me\/crm\/marketing/ },
    { name: 'CRM & Contacts', href: '/me/crm', icon: 'group', match: /^\/me\/crm/ },
    { name: 'Member Portals', href: '/me/community', icon: 'forum', match: /^\/me\/community/ },
    { name: 'Admins', href: '/me/settings/access', icon: 'admin_panel_settings', match: /^\/me\/settings\/access/ },
    { name: 'Billing', href: '/me/settings/billing', icon: 'credit_card', match: /^\/me\/settings\/billing/ },
    { name: 'Settings', href: '/me/settings', icon: 'settings', match: /^\/me\/settings/ }
  ];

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
    if (!name) { var logo = document.querySelector('#action-bar .top-bar-logo'); name = (logo && logo.getAttribute('alt')) || ''; }
    return name || (window.userDomain ? String(window.userDomain) : 'My site');
  }
  function clean(t) { return String(t || '').replace(/[™®]/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  /* In white-label accounts userName can be the business name; only greet by name when it is a person's name */
  function personName() {
    var n = window.userName ? String(window.userName).trim() : '';
    if (!n || clean(n) === clean(brand()) || /[™®]|\b(inc|llc|co|studio|brands?|the)\b/i.test(n)) return '';
    return n;
  }
  function firstName() { var n = personName(); return n ? n.split(/\s+/)[0] : ''; }
  function dropdownText(b) { return b ? b.textContent.replace(/\b[a-z]+(_[a-z]+)+\b/g, '').replace(/\b(expand_more|today)\b/g, '').replace(/\s+/g, ' ').trim() : ''; }
  function siteUrl() { return window.userDomain ? 'https://' + String(window.userDomain).replace(/^https?:\/\//, '') : location.origin; }

  /* Sidebar: group labels */
  function group(label, beforeId) {
    var e = document.getElementById(beforeId);
    if (!e) return;
    var prev = e.previousElementSibling;
    if (prev && prev.classList.contains('nomi-nav-group')) return;
    e.parentNode.insertBefore(el('div', 'nomi-nav-group', label), e);
  }

  /* Sidebar: project switcher card */
  function switcher() {
    var sw = document.querySelector('#action-bar .logo-navs-wrapper > .switch-funnel-site');
    if (!sw || sw.querySelector('.nomi-sw')) return;
    var name = brand();
    var box = el('span', 'nomi-sw');
    box.appendChild(el('span', 'nomi-sw__tile', name.charAt(0).toUpperCase()));
    var text = el('span', 'nomi-sw__text');
    text.appendChild(el('span', 'nomi-sw__name', name));
    text.appendChild(el('span', 'nomi-sw__sub', 'My sites & funnels'));
    box.appendChild(text);
    var ic = el('span', 'nomi-sw__icon', 'unfold_more'); ic.setAttribute('aria-hidden', 'true');
    box.appendChild(ic);
    sw.appendChild(box);
  }

  /* Sidebar footer button to the member area (TCW Tribe on the test account, NOMI-U on eko) */
  function nomiU(f) {
    if (f.querySelector('.nomi-foot__cta')) return;
    // eko has no Tribe menu item: NOMI-U lives at useeko.com/nomi-u (Dec 19)
    var tribe = document.getElementById('tcwTribeMenu');
    var a = el('a', 'nomi-foot__cta');
    a.href = (tribe && tribe.href) ? tribe.href : 'https://useeko.com/nomi-u';
    a.target = (tribe && tribe.target) ? tribe.target : '_blank';
    a.rel = 'noopener';
    a.title = 'Access NOMI-U';
    a.appendChild(icon('school'));
    a.appendChild(el('span', 'nomi-foot__cta-label', 'Access NOMI-U \u2192'));
    f.appendChild(a);
  }

  /* Sidebar: footer with Tools, Settings, Help and the NOMI-U button */
  function foot() {
    var bar = document.getElementById('action-bar');
    if (!bar) return;
    var existingFoot = bar.querySelector('.nomi-foot');
    if (existingFoot) {
      /* eko's Tools menu can appear after the footer was built: move it in */
      var lateTools = bar.querySelector('.tools-wrapper:not(.nomi-foot .tools-wrapper)');
      if (lateTools) existingFoot.insertBefore(lateTools, existingFoot.firstChild);
      nomiU(existingFoot);
      return;
    }
    var f = el('div', 'nomi-foot');
    var settings = el('a', 'nomi-foot__item');
    settings.href = '/me/settings';
    settings.title = 'Settings';
    if (/^\/me\/settings/.test(location.pathname)) settings.classList.add('is-on');
    settings.appendChild(icon('settings')); settings.appendChild(document.createTextNode('Settings'));
    var help = el('a', 'nomi-foot__item');
    help.href = '#';
    help.title = 'Help';
    help.appendChild(icon('help_outline')); help.appendChild(document.createTextNode('Help'));
    help.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (window.gist && window.gist.chat) window.gist.chat('open');
      else { var b = document.querySelector('.dash-help-button'); if (b) b.click(); }
    });
    var tools = document.querySelector('#action-bar .tools-wrapper');
    if (tools) f.appendChild(tools);
    f.appendChild(settings); f.appendChild(help);
    nomiU(f);
    bar.appendChild(f);
  }

  /* Top strip: path, search (jumps to a section), View site */
  var lastPath = '';
  function topStrip() {
    var wa = document.querySelector('.main-content-wrapper > .working-area-wrapper');
    var existing = wa && wa.querySelector(':scope > .nomi-top');
    /* eko changes pages without a full reload: rebuild the strip when the address changes */
    if (existing && (lastPath !== location.pathname || document.body.classList.contains('nomi-compact'))) {
      existing.remove();
      wa.classList.remove('nomi-has-top');
      existing = null;
    }
    lastPath = location.pathname;
    if (document.body.classList.contains('nomi-compact')) return;
    if (!wa || existing) return;
    var top = el('div', 'nomi-top');
    var path = el('span', 'nomi-top__path');
    path.appendChild(el('b', null, brand()));
    var s = section();
    path.appendChild(document.createTextNode(' / ' + (s ? s.name : 'Home')));
    path.setAttribute('data-base', path.lastChild.textContent);
    top.appendChild(path);
    top.appendChild(el('span', 'nomi-top__space'));

    var label = el('label', 'nomi-top__search');
    label.appendChild(icon('search'));
    var input = el('input');
    input.type = 'search';
    input.placeholder = 'Search sections';
    input.setAttribute('aria-label', 'Search sections');
    input.setAttribute('autocomplete', 'off');
    label.appendChild(input);
    var results = el('div', 'nomi-top__results');
    results.setAttribute('role', 'listbox');
    label.appendChild(results);
    var active = 0;
    function render() {
      var q = input.value.trim().toLowerCase();
      results.innerHTML = '';
      if (!q) { results.classList.remove('is-open'); return; }
      var hits = SECTIONS.filter(function (x) { return x.name.toLowerCase().indexOf(q) !== -1; });
      if (!hits.length) results.appendChild(el('p', null, 'No section matches "' + input.value.trim() + '".'));
      hits.forEach(function (x, i) {
        var a = el('a', i === active ? 'is-active' : '', x.name);
        a.href = x.href;
        results.appendChild(a);
      });
      results.classList.add('is-open');
    }
    input.addEventListener('input', function () { active = 0; render(); });
    input.addEventListener('keydown', function (ev) {
      var links = results.querySelectorAll('a');
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (!links.length) return;
        active = (active + (ev.key === 'ArrowDown' ? 1 : links.length - 1)) % links.length;
        render();
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (links[active]) location.href = links[active].getAttribute('href');
      } else if (ev.key === 'Escape') { input.value = ''; render(); input.blur(); }
    });
    input.addEventListener('blur', function () { setTimeout(function () { results.classList.remove('is-open'); }, 150); });
    input.addEventListener('focus', render);
    top.appendChild(label);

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
  function topPath(extra) {
    var p = document.querySelector('.nomi-top__path');
    if (!p) return;
    var t = p.getAttribute('data-base') + (extra ? ' / ' + extra : '');
    if (p.lastChild.textContent !== t) p.lastChild.textContent = t;
  }

  /* Dashboard */
  function tabValue(re) {
    var out = { value: '', delta: '' };
    document.querySelectorAll('.anl-tabs .anl-tab').forEach(function (t) {
      if (!re.test(t.textContent)) return;
      var n = t.querySelector('.anlt[aria-label]');
      out.value = n ? n.getAttribute('aria-label') : '';
      var d = t.querySelector('.anl-delta');
      var m = d && d.textContent.match(/(\d+)\s*%/);
      if (m) out.delta = (d.classList.contains('anl-down') ? 'down ' : 'up ') + m[1] + '%';
    });
    return out;
  }
  function welcome() {
    var anchor = document.querySelector('.dashboard-new-content .header-row');
    if (!anchor) return;
    var existing = document.querySelector('.nomi-welcome');
    if (existing && existing.getAttribute('data-filled')) return;
    var h = new Date().getHours();
    var name = firstName();
    var hello = (h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + (name ? ', ' + name : '') + '.';
    var range = rangeText() || 'this week';
    var visits = tabValue(/traffic|visits/i), sales = tabValue(/sales/i), leads = tabValue(/leads/i);
    var line = 'Here is how your business is doing ' + range + '.';
    if (visits.value) {
      line = visits.value + ' visits ' + range + (visits.delta ? ', ' + visits.delta : '') + '.';
      var noSales = !sales.value || /^\$?0(\.00)?$/.test(sales.value.replace(/[,\s]/g, ''));
      var noLeads = !leads.value || leads.value === '0';
      if (noSales && noLeads) line += ' No new sales or leads yet.';
      else line += (noLeads ? '' : ' ' + leads.value + ' new lead' + (leads.value === '1' ? '' : 's') + '.') + (noSales ? '' : ' ' + sales.value + ' in sales.');
    }
    if (existing) { existing.querySelector('p').textContent = line; if (visits.value) existing.setAttribute('data-filled', '1'); return; }
    var day = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    var band = el('section', 'nomi-welcome');
    var path = el('div', 'nomi-welcome__path');
    path.appendChild(el('span', null, 'Home / This week'));
    path.appendChild(el('span', null, day));
    band.appendChild(path);
    band.appendChild(el('h2', null, hello));
    band.appendChild(el('p', null, line));
    var actions = el('div', 'nomi-welcome__actions');
    var open = el('a', 'is-primary', 'Open the builder'); open.href = '/me/website';
    var share = el('button', null, 'Share my site'); share.type = 'button';
    share.addEventListener('click', function () {
      var url = siteUrl();
      var done = function () { share.textContent = 'Link copied'; setTimeout(function () { share.textContent = 'Share my site'; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { window.open(url, '_blank', 'noopener'); });
      else window.open(url, '_blank', 'noopener');
    });
    actions.appendChild(open); actions.appendChild(share);
    band.appendChild(actions);
    if (visits.value) band.setAttribute('data-filled', '1');
    anchor.parentNode.insertBefore(band, anchor);
  }
  function rangeText() {
    var b = document.querySelector('.dashboard-new-content .header-row .custom-dropdown-button');
    var t = dropdownText(b);
    return t ? 'in the ' + t.toLowerCase() : '';
  }
  function dashboard() {
    var row = document.querySelector('.dashboard-new-content .header-row');
    var seg = document.querySelector('ul.dashboard-upper-navigation');
    if (row && seg && seg.parentNode !== row) {
      var h1 = row.querySelector('h1');
      seg.classList.add('nomi-seg');
      seg.classList.remove('col20', 'f-left');
      seg.style.setProperty('width', 'max-content', 'important');
      row.insertBefore(seg, h1 ? h1.nextSibling : row.firstChild);
    }
    var anl = document.querySelector('.anl');
    if (anl) {
      var b = document.querySelector('.dashboard-new-content .header-row .custom-dropdown-button');
      var r = dropdownText(b).toLowerCase() || 'this week';
      anl.querySelectorAll('.anl-tab').forEach(function (t) {
        var k = (t.querySelector('.anl-tab-t') || t).textContent.toLowerCase();
        var sub = /subscri/.test(k) ? 'active' : /communit/.test(k) ? 'members' : r;
        if (t.getAttribute('data-nomi-sub') !== sub) t.setAttribute('data-nomi-sub', sub);
      });
      var on = anl.querySelector('.anl-tab.anl-on .anl-tab-t');
      if (on) {
        var t = on.textContent.trim().toLowerCase();
        var tv = JSON.stringify(t.charAt(0).toUpperCase() + t.slice(1));
        if (anl.style.getPropertyValue('--nomi-chart-title') !== tv) anl.style.setProperty('--nomi-chart-title', tv);
      }
    }
  }

  /* Contacts */
  var RENAME = {
    'All Contacts': 'All contacts', 'Created last 7 days': 'Added last 7 days', 'Created last 30 days': 'Added last 30 days',
    'All Members': 'All members', 'Add Group': 'New group', 'New Group': 'New group', 'Add Contact': 'Add contact', 'Add Filter': 'Add filter', 'Add Member': 'Add member'
  };
  function renameIn(root) {
    if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue.trim();
      if (!t) continue;
      var next = RENAME[t] || (/^\d[\d,]* Contacts$/.test(t) ? t.replace('Contacts', 'contacts') : null);
      if (next && next !== t) n.nodeValue = n.nodeValue.replace(t, next);
    }
  }
  /* Community is called "Member Portals" (Steph, Nov 30): rename it in the section menu and page headers */
  var PORTALS = { 'Community': 'Member Portals', 'Circles': 'Portals', 'All Circles': 'All Portals', 'Circles Dashboard': 'Portals Dashboard', 'Add Circle': 'Add Portal', 'Community Settings': 'Portal Settings', 'Circle Page Template': 'Portal Page Template', 'This circle is hidden': 'Hidden', 'Circle Settings': 'Portal settings', 'Circle Name': 'Portal name', 'Circle URL': 'Web address', 'Circle Description': 'Description', 'Show Circle Avatar/Icon': 'Show portal icon', 'Show Circle Members': 'Show member count', 'Show Circle Description': 'Show description', 'Show Tracking Progress': 'Show progress', 'Shown above the Circle title in navigation': 'Above the portal name in the menu', 'It will show the total number of members in this circle': 'Total members in this portal', 'Shown below the Circle title in navigation': 'Under the portal name in the menu', 'It will show below the page title in the navigation': 'Lessons completed, under the portal name' };
  function portals() {
    if (!/^\/me\/community/.test(location.pathname)) return;
    document.querySelectorAll('.lms-navigation, .working-area-wrapper .top-background-wrapper, .working-area-wrapper .sections-wrapper h2, .circle-floating-controls, .cpanel-popup.full-height-popup .popup-widget-wrapper').forEach(function (root) {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var t = n.nodeValue.trim();
        if (!t) continue;
        var next = PORTALS[t] || (/^\d+ Circles?$/.test(t) ? t.replace(/Circles?$/, function (c) { return c === 'Circle' ? 'Portal' : 'Portals'; }) : null);
        if (next && next !== t) n.nodeValue = n.nodeValue.replace(t, next);
      }
    });
  }

  /* Portal editor top bar: label the round buttons and show the portal's name next to Back */
  function portalBar() {
    var bar = document.querySelector('.admin-circle-wrapper > .advanced-buttons-wrapper > .inner-wrapper');
    if (!bar) return;
    var groups = bar.children;
    var back = groups[0] && groups[0].querySelector('a.advanced-circle-button');
    var center = groups[1] ? groups[1].querySelectorAll('a.advanced-circle-button') : [];
    var labels = [[back, 'Member Portals'], [center[0], 'Portal settings'], [center[1], 'Edit'], [center[2], 'Analytics']];
    labels.forEach(function (p) {
      var a = p[0];
      if (!a || a.querySelector('.nomi-btn-label')) return;
      a.appendChild(el('span', 'nomi-btn-label', p[1]));
      a.setAttribute('aria-label', p[1]);
    });
    if (center[3] && !center[3].getAttribute('aria-label')) { center[3].setAttribute('aria-label', 'More: duplicate, copy link, delete'); center[3].title = 'More'; }
    var nameEl = document.querySelector('.circle-navigation h2.circle-name');
    var name = nameEl ? nameEl.textContent.trim() : '';
    var tag = groups[0] && groups[0].querySelector('.nomi-portal-name');
    if (groups[0] && name) {
      if (!tag) { tag = el('span', 'nomi-portal-name'); groups[0].insertBefore(tag, back ? back.nextSibling : null); }
      if (tag.textContent !== name) tag.textContent = name;
    }
    /* page tools rail: each icon gets a visible label */
    var tools = document.querySelectorAll('.circle-side-controls > a');
    ['Add block', 'Page settings', 'Page stats', 'Preview'].forEach(function (t, i) {
      var a = tools[i];
      if (!a || a.querySelector('.nomi-tool-label')) return;
      a.appendChild(el('span', 'nomi-tool-label', t));
      a.setAttribute('aria-label', t);
      a.title = t;
    });
    /* the Hidden tag + Publish sit right after the portal name */
    if (tag) {
      var x = Math.round(tag.getBoundingClientRect().right + 16) + 'px';
      if (document.body.style.getPropertyValue('--nomi-status-left') !== x) document.body.style.setProperty('--nomi-status-left', x);
    }
  }

  /* Tags: a comma-separated cell becomes tag chips (CRM contacts, Community members, any table with a Tags column) */
  function tagCell(tags) {
    if (!tags || tags.classList.contains('nomi-tags') || tags.children.length !== 0) return;
    var list = tags.textContent.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    tags.classList.add('nomi-tags');
    if (!list.length) return;
    tags.textContent = '';
    var tints = ['is-c', 'is-r', 'is-p'];
    var tint = function (s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return tints[h % 3]; };
    list.slice(0, 2).forEach(function (s) { tags.appendChild(el('span', 'nomi-tag ' + tint(s), s)); });
    if (list.length > 2) { var more = el('span', 'nomi-tag', '+' + (list.length - 2)); more.title = list.slice(2).join(', '); tags.appendChild(more); }
    tags.title = list.join(', ');
  }
  function tagTables() {
    document.querySelectorAll('.working-area-wrapper table').forEach(function (table) {
      var idx = -1;
      table.querySelectorAll('thead th').forEach(function (th, i) { if (th.textContent.trim().toLowerCase() === 'tags') idx = i; });
      if (idx < 0) return;
      table.querySelectorAll('tbody tr').forEach(function (tr) { tagCell(tr.children[idx]); });
    });
  }

  function contacts() {
    if (!/^\/me\/crm\/?$/.test(location.pathname)) return;
    renameIn(document.querySelector('.crm-filters'));
    renameIn(document.querySelector('.horizontal-flex-table > .top-background-wrapper'));
    var title = document.querySelector('.top-background-wrapper h2.crm-title.crm-title-bigger');
    if (title) topPath(title.textContent.trim().toLowerCase().replace(/^./, function (c) { return c.toUpperCase(); }));
    var table = document.querySelector('.crm-table-outer table');
    if (!table) return;
    var cols = {};
    table.querySelectorAll('thead th').forEach(function (th, i) { cols[th.textContent.trim().toLowerCase()] = i; });
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      var cells = tr.children;
      ['email', 'phone'].forEach(function (k) { var c = cells[cols[k]]; if (c && !c.classList.contains('nomi-mono')) c.classList.add('nomi-mono'); });
      ['created', 'added'].forEach(function (k) { var c = cells[cols[k]]; if (c && !c.classList.contains('nomi-muted')) c.classList.add('nomi-mono', 'nomi-muted'); });
      tagCell(cells[cols.tags]);
    });
  }

  /* Builder: icon strip */
  function compact() {
    var on = /^\/me\/website/.test(location.pathname);
    if (document.body.classList.contains('nomi-compact') !== on) document.body.classList.toggle('nomi-compact', on);
    document.querySelectorAll('#action-bar a.top-bar-nav-item').forEach(function (a) {
      if (a.getAttribute('aria-label')) return;
      var s = SECTIONS.filter(function (x) { return a.getAttribute('href') && a.getAttribute('href').replace(/\/$/, '') === x.href.replace(/\/$/, ''); })[0];
      var t = s ? s.name : a.textContent.replace(/\s+/g, ' ').trim();
      if (t) { a.setAttribute('aria-label', t); a.setAttribute('title', t); }
    });
  }

  /* Builder top bar: path, live address, Preview */
  function builderLane() {
    if (!document.body.classList.contains('nomi-compact')) return;
    var lane = document.querySelector('.builder-action-lane');
    if (!lane) return;
    var left = lane.querySelector(':scope > .flex-1');
    if (left && !left.querySelector('.nomi-lane-path')) {
      var path = el('span', 'nomi-lane-path');
      path.appendChild(el('b', null, brand()));
      path.appendChild(document.createTextNode(' / Editor'));
      left.insertBefore(path, left.firstChild);
    }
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
    var dom = lane.querySelector('a.connect-domain');
    if (dom && !lane.querySelector('.nomi-lane-domain')) {
      var d = el('button', 'nomi-lane-domain');
      d.type = 'button';
      d.appendChild(icon('language'));
      d.appendChild(document.createTextNode('Domain settings'));
      d.title = 'Domain settings';
      d.addEventListener('click', function () { var c = document.querySelector('.builder-action-lane a.connect-domain'); if (c) c.click(); });
      lane.appendChild(d);
    }
    /* Keep just enough room on the right for the Save / Publish group (it changes width when there are unsaved changes) */
    var pc = document.querySelector('#action-bar .page-changes-controls');
    if (pc) {
      var pad = Math.max(pc.getBoundingClientRect().width, 60) + 22 + 'px';
      if (lane.style.getPropertyValue('padding-right') !== pad) lane.style.setProperty('padding-right', pad, 'important');
      /* eko shows Discard / Save by changing a style, not the page structure, so also follow the group's size */
      if (!pc.__nomiRO && window.ResizeObserver) {
        pc.__nomiRO = new ResizeObserver(function () { builderLane(); });
        pc.__nomiRO.observe(pc);
      }
    }
    var prev = document.getElementById('previewButtonSmall');
    if (prev && !lane.querySelector('.nomi-lane-preview')) {
      var b = el('button', 'nomi-lane-preview');
      b.type = 'button';
      b.appendChild(icon('visibility'));
      b.appendChild(document.createTextNode('Preview'));
      b.title = 'Preview';
      b.addEventListener('click', function () { var p = document.getElementById('previewButtonSmall'); if (p) p.click(); });
      lane.appendChild(b);
    }
  }

  /* Admins, Billing and Account have no tab bar in eko: add the same tabs the Dashboard shows */
  function settingsTabs() {
    var m = location.pathname.match(/^\/me\/(dashboard|settings)(\/access|\/billing)?\/?$/);
    var inner = document.querySelector('.main-content-wrapper > .working-area-wrapper > .working-area-wrapper-inner');
    var existing = document.querySelector('.nomi-tabs');
    if (!m || m[1] === 'dashboard' || !inner) { var h0 = document.querySelector('.nomi-pagehead'); if (h0) h0.remove(); else if (existing) existing.remove(); return; }
    /* eko shows its own tab bar here only on a full page load; hide it so there is always exactly one */
    document.querySelectorAll('.working-area-wrapper ul.dashboard-upper-navigation').forEach(function (u) {
      if (u.style.getPropertyValue('display') !== 'none') u.style.setProperty('display', 'none', 'important');
    });
    if (existing && existing.parentNode && existing.parentNode.parentNode === inner) return;
    var oldHead = document.querySelector('.nomi-pagehead');
    if (oldHead) oldHead.remove();
    if (existing) existing.remove();
    var tabs = [['Overview', '/me/dashboard'], ['Admins', '/me/settings/access'], ['Billing', '/me/settings/billing'], ['Account', '/me/settings']];
    var nav = el('nav', 'nomi-tabs');
    nav.setAttribute('aria-label', 'Dashboard sections');
    tabs.forEach(function (t) {
      var a = el('a', location.pathname.replace(/\/$/, '') === t[1] ? 'is-on' : '', t[0]);
      a.href = t[1];
      nav.appendChild(a);
    });
    /* Same header as every other page: the page title, then the section tabs beside it */
    var head = el('div', 'nomi-pagehead');
    head.appendChild(el('h1', 'nomi-pagehead__title', 'Settings'));
    head.appendChild(nav);
    inner.insertBefore(head, inner.firstChild);
  }

  /* Settings pages: eko keeps Home marked as the current page; mark Settings instead */
  function navState() {
    var onSettings = /^\/me\/settings/.test(location.pathname);
    var home = document.getElementById('dashBtn');
    if (onSettings && home && home.classList.contains('active')) home.classList.remove('active');
    var s = document.querySelector('#action-bar .nomi-foot a.nomi-foot__item[href="/me/settings"]');
    if (s) s.classList.toggle('is-on', onSettings);
  }

  /* Sidebar hover sub-menus (CRM & Contacts > Messages, Settings): open to the right of the item, like Tools.
     The sidebar scrolls, so the menu is placed with fixed coordinates when the item is hovered. */
  function sideMenus() {
    var items = document.querySelectorAll('#action-bar .main-platform-nav > a');
    for (var i = 0; i < items.length; i++) {
      var a = items[i];
      var dd = a.querySelector(':scope > .dropdown-wrapper');
      if (!dd || a.getAttribute('data-nomi-sub-menu')) continue;
      a.setAttribute('data-nomi-sub-menu', '1');
      a.classList.add('nomi-has-sub');
      a.addEventListener('mouseenter', (function (item, menu) {
        return function () {
          var r = item.getBoundingClientRect();
          menu.style.setProperty('top', Math.max(8, r.top - 6) + 'px', 'important');
          menu.style.setProperty('left', (r.right - 2) + 'px', 'important');
        };
      })(a, dd));
    }
  }

  /* eko's own stylesheet colors .border-button (Preview Store) in a way no stylesheet rule can override, so set it inline */
  function borderButtons() {
    var list = document.querySelectorAll('a.border-button:not([data-nomi-btn])');
    for (var i = 0; i < list.length; i++) {
      list[i].setAttribute('data-nomi-btn', '1');
      list[i].style.setProperty('border-color', 'var(--nomi-line)', 'important');
      list[i].style.setProperty('color', 'var(--nomi-ink)', 'important');
    }
  }

  /* Store and Community have a fixed section menu: mark the page so the menu can sit under the top bar like the other section menus */
  function subnavState() {
    var navs = document.querySelectorAll('.store-navigation, .lms-navigation');
    var on = false;
    for (var i = 0; i < navs.length; i++) {
      var r = navs[i].getBoundingClientRect();
      if (r.width > 100 && r.left >= 150 && getComputedStyle(navs[i]).display !== 'none') on = true;
    }
    document.body.classList.toggle('nomi-fixed-subnav', on);
  }

  /* Main menu: a button at the top of the sidebar collapses it to the editor's icon rail on every page (remembered in this browser) */
  function railToggle() {
    var bar = document.getElementById('action-bar');
    if (!bar) return;
    var editor = document.body.classList.contains('nomi-compact');
    /* the portal editor starts collapsed, like the Editor, to give the page the most room */
    var portal = !!document.querySelector('.admin-circle-wrapper');
    var key = portal ? 'nomiRailPortal' : 'nomiRail';
    var on = portal;
    try { var v = localStorage.getItem(key); if (v === '1' || v === '0') on = v === '1'; } catch (e) {}
    on = on && !editor;
    if (document.body.classList.contains('nomi-rail') !== on) document.body.classList.toggle('nomi-rail', on);
    var b = bar.querySelector(':scope > .nomi-rail-toggle');
    if (editor) { if (b) b.remove(); return; }
    if (!b) {
      b = el('button', 'nomi-rail-toggle');
      b.type = 'button';
      b.appendChild(icon('keyboard_double_arrow_left'));
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        var next = !document.body.classList.contains('nomi-rail');
        try { localStorage.setItem(document.querySelector('.admin-circle-wrapper') ? 'nomiRailPortal' : 'nomiRail', next ? '1' : '0'); } catch (e) {}
        railToggle();
      });
      bar.insertBefore(b, bar.firstChild);
    }
    var label = on ? 'Expand menu' : 'Collapse menu';
    if (b.title !== label) { b.title = label; b.setAttribute('aria-label', label); b.setAttribute('aria-expanded', on ? 'false' : 'true'); }
    var ic = b.querySelector('.nomi-ms'), glyph = on ? 'keyboard_double_arrow_right' : 'keyboard_double_arrow_left';
    if (ic && ic.textContent !== glyph) ic.textContent = glyph;
  }

  /* Gradient family: each section gets one mix for its accent moments (menu header card, key stat tile) */
  var SECTION_KEYS = { 'Home': 'home', 'Editor': 'editor', 'Store': 'store', 'Appointments': 'appointments', 'Email & automations': 'email', 'CRM & Contacts': 'crm', 'Member Portals': 'portals', 'Admins': 'settings', 'Billing': 'settings', 'Settings': 'settings' };
  function sectionMark() {
    var path = location.pathname, key = 'other';
    for (var i = 0; i < SECTIONS.length; i++) { if (SECTIONS[i].match.test(path)) { key = SECTION_KEYS[SECTIONS[i].name] || 'other'; break; } }
    if (document.body.getAttribute('data-nomi-section') !== key) document.body.setAttribute('data-nomi-section', key);
  }
  /* Section menu: title + description sit together on one gradient card */
  function menuHead() {
    document.querySelectorAll('.store-navigation .filter-nav > h3, .lms-navigation .filter-nav > h3, .filter-nav.members-subnav > h3').forEach(function (h) {
      if (!h.textContent.trim()) return;
      var box = el('div', 'nomi-menuhead');
      var next = h.nextElementSibling;
      h.parentNode.insertBefore(box, h);
      box.appendChild(h);
      if (next && /^(SPAN|P)$/.test(next.tagName) && next.textContent.trim()) box.appendChild(next);
    });
  }

  /* Page tags set once per change, so the stylesheet never has to search the whole page (body:has() froze the editor for ~40s) */
  function pageTags() {
    var b = document.body;
    b.classList.toggle('nomi-portal-ed', !!document.querySelector('.admin-circle-wrapper'));
    b.classList.toggle('nomi-subnav-view', !!document.querySelector('body > .main-content-wrapper > .working-area-wrapper:is(.store-view, .lms-view)'));
    /* Element tags that replace :has() rules the editor paid for on every insert */
    var tag = function (els, cls, test) { els.forEach(function (e) { var on = test(e); if (e.classList.contains(cls) !== on) e.classList.toggle(cls, on); }); };
    tag(document.querySelectorAll('.top-background-wrapper .text-wrapper > div'), 'nomi-hgrp-title', function (e) { return !!e.querySelector('h1, h2'); });
    tag(document.querySelectorAll('.top-background-wrapper .text-wrapper > div'), 'nomi-hgrp-right', function (e) { return !e.querySelector('h1, h2') && !!e.querySelector(':scope > .f-right'); });
    document.querySelectorAll('#inline-popup .search-funnel-search-wrapper').forEach(function (w) {
      var p = w.parentElement; if (!p) return;
      if (p.matches('.cpanel-popup-slide') && !p.classList.contains('nomi-searchslide')) p.classList.add('nomi-searchslide');
      if (p.tagName === 'DIV' && p.querySelector(':scope > a.middle-button') && !p.classList.contains('nomi-searchrow')) p.classList.add('nomi-searchrow');
    });
    document.querySelectorAll('.working-area-wrapper img.campaign-thumb-img').forEach(function (img) {
      var td = img.parentElement, tr = img.closest('tr');
      if (td && td.tagName === 'TD' && !td.classList.contains('nomi-thumbcell')) td.classList.add('nomi-thumbcell');
      if (tr && !tr.classList.contains('nomi-thumbrow')) tr.classList.add('nomi-thumbrow');
      /* campaign type by its thumbnail: SMS shows eko's sms.png, emails a page preview (Dec 18: icon + color per channel) */
      if (td && td.tagName === 'TD') {
        var src = img.getAttribute('src') || '';
        var sms = /\/messages\/sms/.test(src);
        td.classList.toggle('nomi-thumb-sms', sms);
        td.classList.toggle('nomi-thumb-email', !sms);
      }
    });
    /* List tables (Dec 18): header cells get the same column tags as the first data row, so widths match row by row */
    document.querySelectorAll('.working-area-wrapper .scrollable-table > table').forEach(function (t) {
      var rows = t.querySelectorAll('tr'), head = null, body = null;
      for (var i = 0; i < rows.length && !(head && body); i++) {
        if (!head && rows[i].querySelector(':scope > th')) head = rows[i];
        else if (!body && rows[i].querySelector(':scope > td')) body = rows[i];
      }
      if (body && body.querySelector(':scope > .nomi-thumbcell')) t.classList.add('nomi-thumbtable');
      Array.prototype.forEach.call(rows, function (r) {
        if (!body || !r.classList.contains('flex')) return;
        var ref = body ? body.children : [];
        Array.prototype.forEach.call(r.children, function (c, k) {
          var src = ref[k];
          if (!src) return;
          var mono = src.classList.contains('nomi-mono'), tags = src.classList.contains('crm-tags-cell');
          /* the campaign icon column, wherever it sits (first on the email dashboard, second in campaign lists) */
          var thumb = src.classList.contains('nomi-thumbcell');
          if (c.classList.contains('nomi-c-thumb') !== thumb) c.classList.toggle('nomi-c-thumb', thumb);
          var email = /\S+@\S+\.\S+/.test(src.textContent);
          if (c.classList.contains('nomi-c-email') !== email) c.classList.toggle('nomi-c-email', email);
          var num = /^[#\d.,]{1,6}$/.test(src.textContent.trim());
          if (c.classList.contains('nomi-c-num') !== num) c.classList.toggle('nomi-c-num', num);
          var date = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? \d{1,2}, \d{4}/.test(src.textContent);
          if (c.classList.contains('nomi-c-date') !== date) c.classList.toggle('nomi-c-date', date);
          /* a person cell (name over email, as in Store orders): initials avatar like the contacts table (Dec 18) */
          if (c.tagName === 'TD' && email && !c.querySelector(':scope > .nomi-avatar')) {
            var nm = c.querySelector(':scope > b');
            if (nm && c.querySelector(':scope > .table-support-text')) {
              var words = nm.textContent.trim().split(/\s+/).filter(Boolean);
              var av = document.createElement('span');
              av.className = 'nomi-avatar';
              av.textContent = ((words[0] || '?')[0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase();
              c.insertBefore(av, c.firstChild);
              c.classList.add('nomi-person');
            }
          }
          if (c.classList.contains('nomi-c-mono') !== mono) c.classList.toggle('nomi-c-mono', mono);
          if (c.classList.contains('nomi-c-tags') !== tags) c.classList.toggle('nomi-c-tags', tags);
        });
      });
    });
    /* Discount actions read "Disable" / "Enable", not all caps */
    document.querySelectorAll('a.disable-coupon').forEach(function (a) {
      var t = a.textContent.trim();
      if (t && t === t.toUpperCase() && /[A-Z]/.test(t)) a.textContent = t.charAt(0) + t.slice(1).toLowerCase();
    });
    tag(document.querySelectorAll('a.crm-option'), 'nomi-has-svg', function (e) { return !!e.querySelector('svg'); });
    tag(document.querySelectorAll('#inline-popup .funnels-header a.middle-button.gray'), 'nomi-iconbtn', function (e) { return !!e.querySelector('.material-icons-outlined'); });
  }

  /* Classes that stand in for :has() (map written by tools/build_a.py). Set once per frame, before paint. */
  var HASMAP = /*HASMAP*/[["body.cpanel-background .dashboard-content-wrapper", ":scope > .dashboard-upper-navigation", "nomi-h3039d2"], ["body.cpanel-background .anl .anl-tab[data-nomi-sub]", ":scope .anl-delta", "nomi-hbfa172"], ["html body.cpanel-background:not(.nomi-compact) #inline-popup.cpanel-popup", ":scope .funnels-popup", "nomi-he12db5"], ["html body.cpanel-background.nomi-compact #inline-popup.cpanel-popup", ":scope .global-settings-window", "nomi-hbdddd2"], ["html body.cpanel-background.nomi-compact #inline-popup.cpanel-popup", ":scope .global-settings-window.nav-content-visible", "nomi-he6d880"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper > :not(.nomi-top) .top-background .text-wrapper >*", ":scope h1.members-title, :scope h2.crm-title-bigger", "nomi-h749b1c"], ["html body.cpanel-background:not(.nomi-compact) .top-background-wrapper .flex.flex-col", ":scope > h2.crm-title-bigger", "nomi-hc98b18"], ["html body.cpanel-background:not(.nomi-compact) td", ":scope > a.edit-coupon", "nomi-h369133"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper :is(.table-header-wrapper, .scrollable-table)", ":scope > table.crm-table", "nomi-h30aaeb"], ["html body.cpanel-background:not(.nomi-compact) .top-background", ":scope > .text-wrapper", "nomi-h0afb8e"], ["html body.cpanel-background:not(.nomi-compact) .top-background.nomi-h0afb8e", ":scope > .filter-wrapper-outer", "nomi-h04a191"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper-inner", ":scope > .nomi-pagehead", "nomi-hcdde7c"], ["html body.cpanel-background:not(.nomi-compact) td", ":scope > a.delete-coupon", "nomi-h2fca23"], ["html body.cpanel-background:not(.nomi-compact) .product-options-list", ":scope > .half-section-global", "nomi-h774ad3"], ["html body.cpanel-background:not(.nomi-compact) .store-settings-wrapper", ":scope > .side-analytics-box", "nomi-h1a781c"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper .section-bg", ":scope > .booked-events-wrapper .booked-event-header", "nomi-h3f58f1"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper .booked-events-wrapper", ":scope .booked-event-header", "nomi-hf3fc0c"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper .booked-event", ":scope > .booked-event-header", "nomi-h683273"], ["html body.cpanel-background:not(.nomi-compact) .store-content-wrapper", ":scope .store-settings-wrapper", "nomi-h9bf32b"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper-inner", ":scope > .admin-circle-wrapper", "nomi-hae7b52"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper", ":scope > .working-area-wrapper-inner > .admin-circle-wrapper", "nomi-hb23f66"], ["html body.cpanel-background:not(.nomi-compact) .red-bg2", ":scope > .circle-floating-controls", "nomi-h3f31e4"], ["html body.cpanel-background:not(.nomi-compact) .red-bg2", ":scope > .circle-page-floating-controls", "nomi-h0f35d1"], ["html body.cpanel-background:not(.nomi-compact).nomi-portal-ed .cpanel-popup.full-height-popup:not(#inline-popup)", ":scope .circle-analytics-head", "nomi-h2ad66d"], ["html body.cpanel-background:not(.nomi-compact).nomi-portal-ed .cpanel-popup.full-height-popup", ":scope .circle-analytics-head", "nomi-h92ca6f"], ["html body.cpanel-background.nomi-portal-ed .cpanel-popup", ":scope .circle-analytics-head", "nomi-hd670ee"], ["html body.cpanel-background:not(.nomi-compact) .working-area-wrapper table.discounts-table td", ":scope > a.edit-coupon", "nomi-h2538a6"]]/*END HASMAP*/;
  function hasTags() {
    HASMAP.forEach(function (m) {
      var subj = m[0], rel = m[1], cls = m[2], els;
      try { els = document.querySelectorAll(subj); } catch (e) { return; }
      document.querySelectorAll('.' + cls).forEach(function (e) { if (!e.matches(subj)) e.classList.remove(cls); });
      els.forEach(function (e) { var on = !!e.querySelector(rel); if (e.classList.contains(cls) !== on) e.classList.toggle(cls, on); });
    });
  }
  /* Elements panel names: short, plain, sentence case (Dec 8). Keys are the eko name with only letters and digits, lowercased. */
  var WIDGET_NAMES = {
    casestudies: 'Case studies', codepro: 'Custom code', sectioncontainer: 'Section', container: 'Section', featuretabs: 'Tabs', headlinepill: 'Badge',
    iconlist: 'Icon list', iconsection: 'Icon box', separator: 'Divider', socialreviewproof: 'Social proof',
    videoplaylist: 'Playlist', hotspotimage: 'Hotspot image', imageautorotator: 'Slideshow', imagecomparison: 'Before & after', videotestimonials: 'Video reviews',
    quizsurvey: 'Quiz & survey', ordersummary: 'Order summary', pricingcomparison: 'Compare plans', pricing: 'Pricing table', store: 'Products',
    buildersubscriptions: 'Plans', builderaistart: 'AI start', builderloginregistration: 'Login & sign-up', buildertemplates: 'Templates',
    circle: 'Portal', circles: 'Portals', commentarea: 'Comments', wallforum: 'Community wall',
    socialmedia: 'Social links', progressbar: 'Progress bar', scrollingtext: 'Scrolling text', statcounter: 'Number counter', teammembers: 'Team', memberloginregistration: 'Member login',
    leadgeneration: 'Lead generation', buildermainsiteonly: 'Builder (main site only)'
  };
  function widgetNames() {
    document.querySelectorAll('.addWidgetsWindow > .cpanel-popup-title > span').forEach(function (head) {
      if (!head.children.length && head.textContent.trim() !== 'Elements') head.textContent = 'Elements';
    });
    document.querySelectorAll('.addWidgetsSubCategory .widget-item > span, .addWidgetsSubCategoryTitle span').forEach(function (s) {
      if (s.children.length) return;
      var key = s.textContent.toLowerCase().replace(/[^a-z0-9]/g, '');
      var next = WIDGET_NAMES[key];
      if (next && s.textContent.trim() !== next) s.textContent = next;
    });
  }
  var hasFrame = 0;
  // Email "From scratch > HTML": wrap long lines in the code editor so nothing hides past the edge (Dec 19)
  // The preview frame gets eko's grey page; show the email on white with room around it (preview only, the email itself is untouched)
  function htmlEmailPreview() {
    var f = document.querySelector('.email-html-editor #rawEmailTarget iframe');
    var d; try { d = f && f.contentDocument; } catch (e) { return; }
    if (!d || !d.head || d.getElementById('nomi-preview-page')) return;
    var st = d.createElement('style'); st.id = 'nomi-preview-page';
    st.textContent = 'html,body{background:#ffffff !important}body{padding:24px !important;box-sizing:border-box}';
    d.head.appendChild(st);
  }
  function htmlEmailEditor() {
    var el = document.querySelector('.email-html-editor .CodeMirror');
    htmlEmailPreview();
    // eko rewrites the preview frame after it loads, so keep checking while this editor is open
    if (el && !window.__nomiPreviewTimer) window.__nomiPreviewTimer = setInterval(function () {
      if (!document.querySelector('.email-html-editor')) { clearInterval(window.__nomiPreviewTimer); window.__nomiPreviewTimer = 0; return; }
      htmlEmailPreview();
    }, 500);
    if (!el || !el.CodeMirror || el.dataset.nomiWrap) return;
    el.dataset.nomiWrap = '1';
    el.CodeMirror.setOption('lineWrapping', true);
    el.CodeMirror.on('change', function () { setTimeout(htmlEmailPreview, 60); setTimeout(htmlEmailPreview, 400); });
    var f = document.querySelector('.email-html-editor #rawEmailTarget iframe');
    if (f) f.addEventListener('load', htmlEmailPreview);
    el.CodeMirror.refresh();
  }
  // Dashboard welcome band: the NOMI Lagoon gradient above the stats (Dec 19)
  function welcomeBand() {
    var anl = document.querySelector('.dashboard-new-content > .anl');
    if (!anl || (anl.previousElementSibling && anl.previousElementSibling.classList.contains('nomi-hello'))) return;
    var h = new Date().getHours();
    var hello = h < 12 ? 'Good morning' : (h < 18 ? 'Good afternoon' : 'Good evening');
    var band = document.createElement('div');
    band.className = 'nomi-hello';
    band.innerHTML = '<div class="nomi-hello-text"><h2></h2><p>Here is how your business is doing. Pick a number below to see more.</p></div>';
    band.querySelector('h2').textContent = hello;
    anl.parentNode.insertBefore(band, anl);
  }
  // Square logo files get cropped to their middle band (eko's logo is a square)
  function logoShape() {
    var i = document.querySelector('#action-bar img.top-bar-logo');
    if (!i || i.dataset.nomiShape) return;
    var go = function () { if (!i.naturalWidth) return; i.dataset.nomiShape = '1'; if (i.naturalWidth / i.naturalHeight < 1.4) i.classList.add('nomi-logo-sq'); };
    if (i.complete) go(); else i.addEventListener('load', go, { once: true });
  }
  // Email dashboard: the Statistics box ends where the last campaign row ends (Dec 19)
  function statsBox() {
    var box = document.querySelector('.mkt-dash .side-analytics-box');
    var t = document.querySelector('.mkt-dash table.nomi-thumbtable, .mkt-dash .scrollable-table > table');
    if (!box || !t) return;
    var rows = t.querySelectorAll('tr');
    var last = rows.length ? rows[rows.length - 1] : t;
    var h = Math.round(last.getBoundingClientRect().bottom - box.getBoundingClientRect().top);
    if (h > 200 && box.style.height !== h + 'px') { box.style.height = h + 'px'; box.style.alignSelf = 'flex-start'; }
  }
  window.addEventListener('resize', function () { statsBox(); });
  function queueHasTags() { if (!hasFrame) hasFrame = requestAnimationFrame(function () { hasFrame = 0; hasTags(); widgetNames(); htmlEmailEditor(); welcomeBand(); logoShape(); statsBox(); }); }
  /* Some panels switch views with a class change, which the page observer does not see: re-tag after clicks */
  document.addEventListener('click', function () { queueHasTags(); setTimeout(queueHasTags, 80); setTimeout(queueHasTags, 400); }, true);

  function run() {
    if (!document.body || !window.matchMedia(DESKTOP).matches) return;
    pageTags();
    compact();
    railToggle();
    sectionMark();
    group('Build', 'webBtn');
    group('Grow', 'engageBtn');
    switcher();
    foot();
    topStrip();
    dashboard();
    contacts();
    settingsTabs();
    tagTables();
    portals();
    portalBar();
    builderLane();
    navState();
    sideMenus();
    borderButtons();
    subnavState();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  var timer;
  hasTags();
  new MutationObserver(function () { queueHasTags(); clearTimeout(timer); timer = setTimeout(run, 150); }).observe(document.documentElement, { childList: true, subtree: true });
})();
