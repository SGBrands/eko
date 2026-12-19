import re
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'components'))
parts = ['components-greys.css','components-dashboard.css','components-contacts.css','components-sidebar.css','components-mockup.css','components-builder.css','components-panels.css','components-system.css']
src = open('../a/tokens.css').read() + '\n'
def scope_shell(text):
    # The plum sidebar and top strip are for every page except the editor (body.nomi-compact),
    # where eko's own top menu, action lane and left tool strip stay in place.
    out = []
    for line in text.split('\n'):
        if re.search(r'(?<!:not\()\.nomi-compact', line):
            continue
        line = line.replace('body.cpanel-background #action-bar', 'body.cpanel-background:not(.nomi-compact) #action-bar')
        line = line.replace('body.cpanel-background .main-content-wrapper', 'body.cpanel-background:not(.nomi-compact) .main-content-wrapper')
        out.append(line)
    return '\n'.join(out)

for p in parts:
    text = open(p).read()
    # scope_shell() is kept for reference: it was used for the eko-layout editor experiment (Nov 28), now retired.
    src += f'\n/* ---------- {p} ---------- */\n' + text
hexmap = {'#1f1d1b':'var(--nomi-ink-hover)','#3a3734':'var(--nomi-ink-border)','#2a2826':'var(--nomi-ink-border)','#efece7':'var(--nomi-line-soft)','#ebe6dc':'var(--nomi-chip)'}
src = src.replace('html:root:root { --nomi-canvas: #fdf6e4; }', '')
for k,v in hexmap.items():
    src = src.replace(k, v)
out=[]
for line in src.split('\n'):
    if 'var(--nomi-signal' in line and 'background' in line:
        line = line.replace('color: var(--nomi-ink)', 'color: var(--nomi-on-signal)')
        line = line.replace('border: 1px solid var(--nomi-ink)', 'border: 1px solid var(--nomi-signal)')
        if not re.search(r'(?<![-\w])color\s*:', line):
            line = re.sub(r'(background:\s*var\(--nomi-signal(?:-press)?\)\s*(?:!important)?;?)', r'\1 color: var(--nomi-on-signal) !important;', line, count=1)
    out.append(line)
src='\n'.join(out)
# publish label sits on violet
src = src.replace('a.publish-btn::after { content: "Publish"; color: var(--nomi-ink);', 'a.publish-btn::after { content: "Publish"; color: var(--nomi-on-signal);')
src += '''
/* ---------- palette A finishing ---------- */
@media (min-width: 992px) {
  /* Top bars are white */
  body.cpanel-background .nomi-top { background: var(--nomi-paper) !important; }
  /* Dashboard filters: compact so the title row fits on one line */
  body.cpanel-background .dashboard-new-content .header-row .custom-dropdown-button { height: 36px !important; padding: 0 10px 0 12px !important; gap: 4px !important; font-size: 13px !important; }
  body.cpanel-background .dashboard-new-content .header-row .custom-dropdown-button .material-icons,
  body.cpanel-background .dashboard-new-content .header-row .custom-dropdown-button svg { font-size: 17px !important; width: 17px !important; height: 17px !important; margin: 0 !important; }
  body.cpanel-background .dashboard-new-content .header-row { gap: 8px !important; }
  /* Builder device switch: eko draws extra icons with pseudo-elements; show only the real svg */
  body.cpanel-background.nomi-compact .builder-action-lane .viewport-buttons li a { opacity: 1 !important; }
  body.cpanel-background.nomi-compact .builder-action-lane .viewport-buttons li a::before,
  body.cpanel-background.nomi-compact .builder-action-lane .viewport-buttons li a::after { display: none !important; content: none !important; }
  body.cpanel-background.nomi-compact .builder-action-lane .viewport-buttons li a svg { display: block !important; opacity: 1 !important; filter: none !important; }
  body.cpanel-background.nomi-compact .nomi-top { display: none !important; }
  /* eko brightens the active device with a filter on its li; remove it */
  body.cpanel-background.nomi-compact .builder-action-lane .viewport-buttons li { filter: none !important; }
  /* Save/Publish group must not cover the top bar (it was stretching across the whole bar and blocking clicks) */
  body.cpanel-background.nomi-compact #action-bar .page-changes-controls { left: auto !important; width: auto !important; }
  /* Top strip without turning the page into a column: pages like Email & automations keep a side menu next to their content */
  body.cpanel-background .working-area-wrapper.nomi-has-top { flex-direction: row !important; flex-wrap: wrap !important; align-content: flex-start !important; }
  body.cpanel-background .working-area-wrapper.nomi-has-top > .nomi-top { flex: 0 0 100% !important; }
  html body.cpanel-background .main-content-wrapper > .working-area-wrapper.nomi-has-top > .working-area-wrapper-inner { flex: 1 1 0 !important; min-width: calc(100% - 320px) !important; height: calc(100vh - 58px) !important; min-height: 0 !important; }
  body.cpanel-background .working-area-wrapper.nomi-has-top > :not(.nomi-top):not(.working-area-wrapper-inner) { max-height: calc(100vh - 58px) !important; }
  /* Store and Community have their own fixed side menus: move them to the right of the sidebar */
  body.cpanel-background:not(.nomi-compact) .store-navigation,
  body.cpanel-background:not(.nomi-compact) .lms-navigation { left: 248px !important; top: 0 !important; height: 100vh !important; }
  /* Builder top bar is white, like the other pages */
  html body.cpanel-background.nomi-compact .working-area-wrapper .builder-action-lane { background: var(--nomi-paper) !important; }
  /* Children of violet buttons stay white */
  body.cpanel-background .top-background-wrapper .text-wrapper > a.middle-button.blue.flex-none,
  body.cpanel-background .top-background-wrapper .text-wrapper > a.middle-button.blue.flex-none *,
  body.cpanel-background .top-background-wrapper .text-wrapper > a.middle-button.blue.flex-none::before { color: var(--nomi-on-signal) !important; }
  /* Tag chips in three spectrum tints */
  body.cpanel-background .crm-table-outer .nomi-tag.is-c { background: var(--nomi-cyan-soft); color: var(--nomi-cyan-ink); }
  body.cpanel-background .crm-table-outer .nomi-tag.is-r { background: var(--nomi-coral-soft); color: var(--nomi-coral-ink); }
  body.cpanel-background .crm-table-outer .nomi-tag.is-p { background: var(--nomi-periwinkle-soft); color: var(--nomi-periwinkle-ink); }
  /* Plum avatars, lavender active tile */
  body.cpanel-background .crm-table-outer .personal-icon { background: var(--nomi-ink) !important; color: var(--nomi-cream) !important; }
  body.cpanel-background .anl .anl-tab.anl-on { background: var(--nomi-highlight) !important; border-color: var(--nomi-signal) !important; }
  body.cpanel-background .nomi-sw__tile { background: var(--nomi-signal) !important; color: var(--nomi-on-signal) !important; }
}
'''
# (Dec 19) The welcome band is back on Home in the Lagoon gradient, so its rules are kept.
# One sidebar width and header height, set in components-system.css
src = src.replace('248px', 'var(--nomi-side)').replace('calc(100vh - 58px)', 'calc(100vh - var(--nomi-head))')
# Buttons are semi-round everywhere (Steph, Nov 28): pills become 10px; items inside a segmented control 8px
inner = ('seg li a', 'nomi-tabs a', 'upper-navigation li a', 'editor-mode-btn', 'viewport-buttons li a')
lines = []
for l in src.split('\n'):
    if '999px' in l or ('viewport-buttons li a' in l and '50%' in l):
        r = 'var(--nomi-radius-btn-inner)' if any(k in l for k in inner) else 'var(--nomi-radius-btn)'
        l = l.replace('border-radius: 999px', 'border-radius: ' + r).replace('--nomi-radius-pill: 999px', '--nomi-radius-pill: 10px')
        if 'viewport-buttons li a' in l: l = l.replace('border-radius: 50%', 'border-radius: ' + r)
    lines.append(l)
src = '\n'.join(lines)
# Collapsed main menu on every page (body.nomi-rail, toggled by the button at the top of the sidebar):
# reuse the editor's icon-rail rules for the sidebar only, nothing from the builder itself.
def css_rules(text):
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    out, i, media = [], 0, None
    stack = []
    buf = ''
    while i < len(text):
        c = text[i]
        if c == '{':
            pre = buf.strip(); buf = ''
            j, depth = i + 1, 1
            if pre.startswith('@'):
                stack.append(pre); i += 1; continue
            while depth:
                if text[j] == '{': depth += 1
                elif text[j] == '}': depth -= 1
                j += 1
            out.append((stack[-1] if stack else None, pre, text[i+1:j-1]))
            i = j; continue
        if c == '}':
            if stack: stack.pop()
            buf = ''
        else:
            buf += c
        i += 1
    return out
RAIL_SKIP = ('href="/me/settings"', 'page-changes-controls', 'publish-btn', 'save-buttons', 'grid-history', 'flex-none', 'builder-', 'nomi-top', 'inline-popup', 'clipboard')
def split_sel(sel):
    parts, depth, cur = [], 0, ''
    for ch in sel:
        if ch == '(': depth += 1
        elif ch == ')': depth -= 1
        if ch == ',' and depth == 0: parts.append(cur.strip()); cur = ''
        else: cur += ch
    parts.append(cur.strip())
    return parts
rail = []
for media, sel, body in css_rules(src):
    keep = []
    for part in split_sel(sel):
        if not re.search(r'(?<!:not\()\.nomi-compact', part): continue
        if not ('#action-bar' in part or '.nomi-foot' in part): continue
        if any(k in part for k in RAIL_SKIP): continue
        keep.append(re.sub(r'(?<!:not\()\.nomi-compact', '.nomi-rail:not(#nomi-rail):not(#nomi-rail-2)', part))
    if keep:
        decls = [d.strip() for d in body.split(';') if d.strip()]
        decls = [d if '!important' in d else d + ' !important' for d in decls]
        rail.append('  ' + ', '.join(keep) + ' { ' + '; '.join(decls) + '; }')
src += '\n/* ---------- collapsed main menu (generated from the editor icon rail) ---------- */\n@media (min-width: 992px) {\n' + '  html body.cpanel-background.nomi-rail { --nomi-side: 68px; }\n' + '\n'.join(rail) + '\n}\n'
# Secondary buttons are sunshine (Steph, Dec 18): every text button drawn white with a line border gets the btn2 fill.
_BTN = re.compile(r'button|-btn|nomi-pill|fh-act|back-to-builder|nomi-lane|crm-option')
_NOT = re.compile(r'buttons-wrapper|circle-button|input|search|select|textarea|field|icon-only|nomi-search|dropdown|filter-nav')
def _btn2(m):
    sel, body = m.group(1), m.group(2)
    if 'var(--nomi-paper)' not in body:
        return m.group(0)
    lead = ''
    cm = re.match(r'(\s*(?:/\*.*?\*/\s*)*)', sel, flags=re.S)
    if cm: lead, sel = cm.group(1), sel[cm.end():]
    if sel.lstrip().startswith('@') or '/*' in sel:
        return m.group(0)
    parts = split_sel(sel)
    yes = [x for x in parts if _BTN.search(x) and not _NOT.search(x)]
    no = [x for x in parts if x not in yes]
    if not yes:
        return m.group(0)
    hover = all(':hover' in x for x in yes)
    nb = re.sub(r'background(-color)?:\s*var\(--nomi-paper\)', lambda g: 'background' + (g.group(1) or '') + (': var(--nomi-btn2-hover)' if hover else ': var(--nomi-btn2)'), body)
    nb = nb.replace('1px solid var(--nomi-line)', '1px solid var(--nomi-btn2-line)').replace('border-color: var(--nomi-ink-muted)', 'border-color: var(--nomi-btn2-line)')
    out = lead
    if no:
        out += ', '.join(no) + ' {' + body + '}\n  '
    return out + ', '.join(yes) + ' {' + nb + '}'
src = re.sub(r'([^{}]+)\{([^{}]*)\}', _btn2, src)
# No :has() in the shipped stylesheet. With any :has() rule present, Chrome re-checks ancestors on every
# DOM insert, and the editor inserts thousands of nodes while it opens (Dec 8: 45s with, 3s without).
# Each X:has(arg) becomes X.nomi-h<id>; nomi.js sets that class from the map written below.
import hashlib, json
has_map, has_keys = [], {}
def rel_arg(arg):
    parts = split_sel(arg)
    for q in parts:
        assert not q.startswith(('+', '~')), arg
    return ', '.join(':scope ' + q for q in parts)
while True:
    k = src.find(':has(')
    if k < 0: break
    j, depth = k + 5, 1
    while depth:
        if src[j] == '(': depth += 1
        elif src[j] == ')': depth -= 1
        j += 1
    arg = src[k+5:j-1].strip()
    end = k - 5 if src[k-5:k] == ':not(' else k
    s, depth = end, 0
    while s > 0:
        c = src[s-1]
        if c == ')': depth += 1
        elif c == '(':
            if depth == 0: break
            depth -= 1
        elif depth == 0 and c in '{},;': break
        s -= 1
    subject = src[s:end]
    if '*/' in subject: subject = subject.rsplit('*/', 1)[1]
    subject = re.sub(r'/\*.*?\*/', '', subject, flags=re.S)
    subject = re.sub(r'\s+', ' ', subject).strip()
    if not subject or subject[-1] in '>+~ ': subject += '*'
    key = (subject, arg)
    if key not in has_keys:
        cls = 'nomi-h' + hashlib.md5(('%s|%s' % key).encode()).hexdigest()[:6]
        has_keys[key] = cls
        has_map.append([subject, rel_arg(arg), cls])
    src = src[:k] + '.' + has_keys[key] + src[j:]
open('../a/nomi.css','w').write(src)
js = open('../a/nomi.js').read()
js = re.sub(r'/\*HASMAP\*/.*?/\*END HASMAP\*/', lambda m: '/*HASMAP*/' + json.dumps(has_map) + '/*END HASMAP*/', js, flags=re.S)
open('../a/nomi.js','w').write(js)
print(len(src), 'has() converted:', len(has_map))
