"""Copy the built files to their clean names in live/.

The old paths (eko.min.css, src/a/nomi.min.css, src/a/nomi.js) stay in place
and keep the same content, because the test account loads them today.
Run after every build:
  python3 tools/build_a.py && python3 tools/minify.py src/a/nomi.css src/a/nomi.min.css && python3 tools/sync_live.py
"""
import os, shutil
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pairs = [("eko.min.css", "live/nomi-base.css"),
         ("src/a/nomi.min.css", "live/nomi-design.css"),
         ("src/a/nomi.js", "live/nomi.js")]
os.makedirs(os.path.join(root, "live"), exist_ok=True)
for src, dst in pairs:
    shutil.copyfile(os.path.join(root, src), os.path.join(root, dst))
    print(src, "->", dst)
