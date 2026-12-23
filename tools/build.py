"""Build everything eko loads, straight into live/.

  python3 tools/build.py

1. tools/build_a.py joins src/a/tokens.css and src/components/*.css into src/a/nomi.css
   (readable, :has() turned into classes) and writes the class map into src/a/nomi.js.
2. live/nomi-design.css  = src/a/nomi.css, minified
3. live/nomi-base.css    = eko.css (eko's own styles, cleaned), minified
4. live/nomi.js          = src/a/nomi.js
live/nomi-preview.js is written by hand and only used until the Jan 1, 2027 switch.
"""
import os, shutil, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
run = lambda *a: subprocess.run([sys.executable, *a], cwd=root, check=True, stdout=subprocess.DEVNULL)
run('tools/build_a.py')
run('tools/minify.py', 'src/a/nomi.css', 'live/nomi-design.css')
run('tools/minify.py', 'eko.css', 'live/nomi-base.css')
shutil.copyfile(os.path.join(root, 'src/a/nomi.js'), os.path.join(root, 'live/nomi.js'))
css = open(os.path.join(root, 'live/nomi-design.css')).read()
if ':has(' in css:
    sys.exit('live/nomi-design.css contains :has(), which freezes the editor: fix before pushing')
print('built live/nomi-base.css, live/nomi-design.css, live/nomi.js')
