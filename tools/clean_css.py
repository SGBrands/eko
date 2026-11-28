"""Remove lines from a stylesheet that cannot change how any page looks.

Safe removals only:
  1. comments
  2. rules with no declarations
  3. a declaration repeated word for word inside the same rule (the earlier copy)
  4. a declaration that a later rule with the exact same selector, in the same
     @media/@supports context, sets again with equal or stronger !important
     (the later one always wins, so the earlier one never applies)
  5. exact duplicate @font-face blocks, and earlier @keyframes with a name
     that is defined again later in the same context

Usage: python3 -I clean_css.py in.css out.css report.txt
"""
import sys
import re
import tinycss2

VENDOR = re.compile(r"-(webkit|moz|ms|o)-")

src_path, out_path, report_path = sys.argv[1:4]
src = open(src_path, encoding="utf-8").read()
rules = tinycss2.parse_stylesheet(src, skip_comments=False, skip_whitespace=True)
stats = {"comments": src.count("/*"), "empty_rules": 0, "dup_in_rule": 0, "overridden": 0, "dup_font_face": 0, "dup_keyframes": 0}


def norm(tokens):
    return " ".join(tinycss2.serialize(tokens).split())


class Decl:
    def __init__(self, name, value, important, lower):
        self.name, self.value, self.important, self.lower = name, value, important, lower
        self.keep = True


class Rule:
    def __init__(self, selector, decls):
        self.selector, self.decls = selector, decls


def parse_decls(content):
    out = []
    for d in tinycss2.parse_blocks_contents(content, skip_comments=True, skip_whitespace=True):
        if d.type == "declaration":
            out.append(Decl(d.name, norm(d.value), d.important, d.lower_name))
        elif d.type == "error":
            continue
        else:
            # nested rules inside a style rule are rare here; keep them as raw text
            out.append(Decl(None, tinycss2.serialize([d]), False, None))
    return out


def build(nodes, ctx):
    """Turn parsed nodes into a list of items: Rule, ('raw', text) or ('at', prelude, children)."""
    items = []
    for n in nodes:
        if n.type == "comment":
            text = " ".join(n.value.split())
            # keep section headings, drop commented-out code
            if text and ":" not in text and ";" not in text and "{" not in text and not text.startswith((".", "#", ",")):
                items.append(("raw", "/* " + text + " */", "comment", ""))
                stats["comments_kept"] = stats.get("comments_kept", 0) + 1
            continue
        if n.type == "qualified-rule":
            items.append(Rule(norm(n.prelude), parse_decls(n.content or [])))
        elif n.type == "at-rule":
            kw = n.lower_at_keyword
            prelude = norm(n.prelude)
            if kw in ("media", "supports", "layer", "container", "document") and n.content is not None:
                children = tinycss2.parse_rule_list(n.content, skip_comments=False, skip_whitespace=True)
                items.append(("at", "@" + n.at_keyword + " " + prelude, build(children, ctx + (kw + prelude,))))
            else:
                items.append(("raw", tinycss2.serialize([n]).strip(), kw, prelude))
    return items


def clean(items):
    # within-rule exact duplicates (keep the last copy)
    for it in items:
        if isinstance(it, Rule):
            seen = {}
            for i, d in enumerate(it.decls):
                if d.name is None:
                    continue
                key = (d.lower, d.value, d.important)
                if key in seen:
                    it.decls[seen[key]].keep = False
                    stats["dup_in_rule"] += 1
                seen[key] = i
    # overridden by a later rule (or later in the same rule) with the same selector
    last, last_vendor = {}, {}
    for idx in range(len(items) - 1, -1, -1):
        it = items[idx]
        if not isinstance(it, Rule):
            continue
        for d in reversed(it.decls):
            if d.name is None or not d.keep:
                continue
            key = (it.selector, d.lower)
            if VENDOR.search(d.lower) and not d.lower.startswith("-webkit-"):
                continue  # ignored by Chrome; never treat it as the winner
            if key in last and not last_vendor.get(key):
                later_important = last[key]
                if later_important or not d.important:
                    d.keep = False
                    stats["overridden"] += 1
                    continue
            last[key] = d.important or last.get(key, False)
            last_vendor[key] = bool(VENDOR.search(d.value))
    # duplicate @font-face / @keyframes
    seen_ff, seen_kf = set(), set()
    for idx in range(len(items) - 1, -1, -1):
        it = items[idx]
        if isinstance(it, tuple) and it[0] == "raw":
            text, kw, prelude = it[1], it[2], it[3]
            if kw == "font-face":
                k = " ".join(text.split())
                if k in seen_ff:
                    items[idx] = None
                    stats["dup_font_face"] += 1
                seen_ff.add(k)
            elif kw in ("keyframes", "-webkit-keyframes"):
                k = (kw, prelude)
                if k in seen_kf:
                    items[idx] = None
                    stats["dup_keyframes"] += 1
                seen_kf.add(k)
    for it in items:
        if isinstance(it, tuple) and it[0] == "at":
            clean(it[2])


def write(items, indent=""):
    out = []
    for it in items:
        if it is None:
            continue
        if isinstance(it, Rule):
            decls = [d for d in it.decls if d.keep]
            if not decls:
                stats["empty_rules"] += 1
                continue
            body = []
            for d in decls:
                if d.name is None:
                    body.append(indent + "  " + d.value)
                else:
                    body.append(indent + "  " + d.name + ": " + d.value + (" !important" if d.important else "") + ";")
            out.append(indent + it.selector + " {\n" + "\n".join(body) + "\n" + indent + "}")
        elif it[0] == "at":
            inner = write(it[2], indent + "  ")
            if inner.strip():
                out.append(indent + it[1] + " {\n" + inner + "\n" + indent + "}")
            else:
                stats["empty_rules"] += 1
        else:
            out.append(indent + it[1])
    return "\n".join(out)


items = build(rules, ())
clean(items)
result = write(items) + "\n"
open(out_path, "w", encoding="utf-8").write(result)
open(report_path, "w").write(
    "\n".join(f"{k}: {v}" for k, v in stats.items())
    + f"\nbytes before: {len(src.encode())}\nbytes after (readable): {len(result.encode())}\n"
)
print(open(report_path).read())
