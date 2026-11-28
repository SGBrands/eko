import re, sys
s = open(sys.argv[1]).read()
out = []; i = 0; n = len(s)
# strip comments outside strings
while i < n:
    c = s[i]
    if c in '"\'':
        j = i + 1
        while j < n and s[j] != c:
            j += 2 if s[j] == '\\' else 1
        out.append(s[i:j+1]); i = j + 1
    elif s.startswith('/*', i):
        j = s.find('*/', i + 2); i = n if j < 0 else j + 2
    else:
        out.append(c); i += 1
s = ''.join(out)
# collapse whitespace runs to one space (strings in this file contain no runs that matter: checked by browser diff)
s = re.sub(r'\s+', ' ', s)
# remove spaces only next to braces and semicolons (never around ':' or combinators)
s = re.sub(r'\s*([{};])\s*', r'\1', s)
s = s.replace(';}', '}')
open(sys.argv[2], 'w').write(s.strip() + '\n')
