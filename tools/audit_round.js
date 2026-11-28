// Paste into the page console (or run via the browser tool): lists visible buttons that are fully round (pill or circle).
(() => {
  const sel = 'a, button, [role="button"], input[type="submit"], input[type="button"], .middle-button, .small-button, .custom-dropdown-button, .nomi-pill, .nomi-top__search, .funnel-search-wrapper';
  const out = [];
  const seen = new Set();
  document.querySelectorAll(sel).forEach((e) => {
    const b = e.getBoundingClientRect();
    if (b.width < 16 || b.height < 16 || b.height > 64 || b.bottom < 0 || b.top > innerHeight) return;
    const cs = getComputedStyle(e);
    if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return;
    const r = parseFloat(cs.borderTopLeftRadius) || 0;
    const hasBox = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(cs.borderTopWidth) > 0;
    if (!hasBox) return;
    if (r >= Math.min(b.width, b.height) / 2 - 1) {
      const key = e.tagName + '.' + String(e.className).replace(/[^\w\- ]/g, '').trim().split(/\s+/).slice(0, 3).join('.');
      if (seen.has(key)) return;
      seen.add(key);
      out.push(key + ' ' + Math.round(b.width) + 'x' + Math.round(b.height) + ' r' + Math.round(r) + ' [' + (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24) + ']');
    }
  });
  return out.length ? out.join('\n') : 'none';
})();
