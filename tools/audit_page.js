(() => {
  const out = [];
  const wi = [...document.querySelectorAll('.working-area-wrapper-inner')].find(e => e.offsetParent && e.getBoundingClientRect().width > 300);
  if (!wi) return 'no page area';
  const W = wi.getBoundingClientRect();
  const vis = e => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); return b.width > 2 && b.height > 2 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0 && b.bottom > W.top && b.top < innerHeight; };
  const name = e => e.tagName + '.' + String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className).trim().split(/\s+/).slice(0, 3).join('.');
  const txt = e => (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24);
  // 1. edges: boxes (bg or border) or leaf text inside the page area
  const left = [], right = [];
  wi.querySelectorAll('*').forEach(e => {
    if (!vis(e)) return;
    const cs = getComputedStyle(e); const b = e.getBoundingClientRect();
    if (cs.position === 'fixed') return;
    const boxed = (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== getComputedStyle(wi).backgroundColor) || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0;
    const leafText = !e.children.length && txt(e).length > 1;
    if (!boxed && !leafText) return;
    if (b.width > W.width - 10) return; // full-bleed wrappers
    if (b.left < W.left + 30) left.push(name(e) + ' x' + Math.round(b.left - W.left) + ' [' + txt(e) + ']');
    if (b.right > W.right - 30 && b.left > W.left) right.push(name(e) + ' r' + Math.round(W.right - b.right) + ' [' + txt(e) + ']');
  });
  if (left.length) out.push('LEFT<32: ' + [...new Set(left)].slice(0, 4).join(' | '));
  if (right.length) out.push('RIGHT<32: ' + [...new Set(right)].slice(0, 4).join(' | '));
  // 2. page title size
  const titles = [...wi.querySelectorAll('.top-background-wrapper h1, .top-background-wrapper h2.crm-title-bigger, .dashboard-new-content .header-row h1')].filter(vis);
  titles.forEach(t => { const fs = parseFloat(getComputedStyle(t).fontSize) || parseFloat(getComputedStyle(t, '::before').fontSize); if (Math.abs(fs - 28) > 0.5 && !t.matches('h2.crm-title-bigger ~ h2')) out.push('TITLE ' + fs + 'px [' + txt(t) + ']'); });
  if (!titles.length) out.push('no page title found');
  // 3. filters
  [...document.querySelectorAll('.custom-dropdown-button')].filter(vis).forEach(e => { const cs = getComputedStyle(e); const h = Math.round(e.getBoundingClientRect().height); if (cs.fontSize !== '13px' || h !== 36) out.push('FILTER ' + cs.fontSize + ' h' + h + ' [' + txt(e) + ']'); });
  // 4. table headers
  [...wi.querySelectorAll('th')].filter(vis).forEach(e => { const cs = getComputedStyle(e); if (cs.fontSize !== '11px' || cs.whiteSpace !== 'nowrap') out.push('TH ' + cs.fontSize + ' [' + txt(e) + ']'); });
  // 5. buttons
  [...wi.querySelectorAll('a.middle-button, button.middle-button, div.middle-button, a.small-button, a.border-button, a.big-button')].filter(vis).forEach(e => { const b = e.getBoundingClientRect(); const r = parseFloat(getComputedStyle(e).borderTopLeftRadius); if (![32, 36].includes(Math.round(b.height)) || r < 8 || r > 12) out.push('BUTTON h' + Math.round(b.height) + ' r' + r + ' [' + txt(e) + ']'); });
  // 6. section menu overflow
  const nav = [...document.querySelectorAll('.store-navigation, .lms-navigation, .filter-nav.members-subnav')].find(n => vis(n) && n.getBoundingClientRect().left >= 150);
  if (nav) { const N = nav.getBoundingClientRect(); const over = [...nav.querySelectorAll('a, button, li, h3, span')].filter(vis).filter(e => e.getBoundingClientRect().right > N.right - 11 || e.getBoundingClientRect().left < N.left + 11); if (over.length) out.push('MENU edge: ' + over.slice(0, 3).map(e => name(e) + ' [' + txt(e) + ']').join(' | ')); if (Math.round(N.width) !== 232) out.push('MENU width ' + Math.round(N.width)); }
  // 7. top spacing
  const firsts = [...wi.querySelectorAll('*')].filter(vis).filter(e => !e.children.length && txt(e).length > 1).map(e => e.getBoundingClientRect().top - W.top);
  const minTop = Math.min(...firsts); if (minTop < 20 || minTop > 40) out.push('TOP first text at ' + Math.round(minTop) + 'px');
  return location.pathname + ' :: ' + (out.length ? out.join('\n   ') : 'OK');
})()
