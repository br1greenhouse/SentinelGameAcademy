#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/flip_default_language.py - Sentinel Game Academy

ONE-TIME MIGRATION (not part of the recurring content pipeline - unlike
tools/seo_sync.py, this script is not meant to be re-run after content
edits; it exists to document/reproduce the flip and to be re-run only if
the migration needs to be redone from a clean checkout).

Problem: the <article> body of every content page was authored in Italian
directly in the HTML (the "source" language), with English (and es/fr)
living in content/<game>/<file>.js as PAGE_I18N.en/.es/.fr, swapped in by
script.js at runtime. Google's static HTML therefore showed Italian prose
while <title>/meta/canonical (already fixed separately) were English -
exactly the source/render mismatch this migration removes.

What it does, for every (HTML page, content/*.js) pair discovered from
data/games.js (chapters + hubs) plus index.html/home.js and
sentinel.html/sentinel.js:
  1. Reads the current <article>...</article> body from the HTML (Italian).
  2. Reads PAGE_I18N.en/.es/.fr from the matching content/*.js file.
  3. Writes PAGE_I18N.en's text into the HTML <article>, replacing the old
     Italian body (English becomes the static source).
  4. Rewrites content/*.js as PAGE_I18N = { it: <old Italian body>,
     es: <unchanged>, fr: <unchanged> } - the `en` key disappears because
     it is now baked into the HTML.

Idempotent: a content file without an `en` key is left untouched (nothing
to flip), so re-running after a successful migration is a no-op.

Usage:
    python tools/flip_default_language.py           # write changes
    python tools/flip_default_language.py --check    # dry run, exit 1 if anything would change
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from seo_sync import ROOT, load_js_var  # noqa: E402

ARTICLE_RE = re.compile(r"<article>(.*?)</article>", re.S)


def extract_page_i18n(js_text):
    """Return {key: raw_backtick_content} for every `key: \\`...\\`` entry in
    a `var PAGE_I18N = {...}` block, scanning for backticks that aren't
    escaped (\\`) so a stray backtick in an unrelated doc comment above the
    declaration can't be mistaken for the start of a value."""
    m = re.search(r"var\s+PAGE_I18N\s*=\s*\{", js_text)
    if not m:
        raise ValueError("var PAGE_I18N not found")
    body = js_text[m.end():]
    entries = {}
    pos = 0
    key_re = re.compile(r"(\w+)\s*:\s*`")
    while True:
        km = key_re.search(body, pos)
        if not km:
            break
        key = km.group(1)
        start = km.end()
        i = start
        while True:
            i = body.index("`", i)
            if body[i - 1] != "\\":
                break
            i += 1
        entries[key] = body[start:i]
        pos = i + 1
    return entries


def build_page_i18n_block(entries_in_order):
    lines = ["var PAGE_I18N = {"]
    for idx, (key, value) in enumerate(entries_in_order):
        sep = "," if idx < len(entries_in_order) - 1 else ""
        lines.append("  %s: `%s`%s" % (key, value, sep))
    lines.append("};\n")
    return "\n".join(lines)


def flip_pair(html_path, js_path, check_only):
    html = html_path.read_text(encoding="utf-8")
    js = js_path.read_text(encoding="utf-8")

    entries = extract_page_i18n(js)
    if "en" not in entries:
        return False  # already migrated (idempotent no-op)

    m = ARTICLE_RE.search(html)
    if not m:
        raise RuntimeError("no <article> block found in %s" % html_path)
    old_it_body = m.group(1)

    new_html = html[: m.start()] + "<article>" + entries["en"] + "</article>" + html[m.end():]

    new_order = [("it", old_it_body)]
    for key in ("es", "fr"):
        if key in entries:
            new_order.append((key, entries[key]))
    new_js = js[: js.index("var PAGE_I18N")] + build_page_i18n_block(new_order)

    if not check_only:
        html_path.write_text(new_html, encoding="utf-8")
        js_path.write_text(new_js, encoding="utf-8")
    return True


def main():
    check_only = "--check" in sys.argv
    games = load_js_var(ROOT / "data" / "games.js", "GAMES")

    pairs = [
        (ROOT / "index.html", ROOT / "content" / "home.js"),
        (ROOT / "sentinel.html", ROOT / "content" / "sentinel.js"),
    ]
    for g in games:
        gid = g["id"]
        pairs.append((ROOT / "games" / gid / "index.html", ROOT / "content" / gid / "index.js"))
        for c in g.get("chapters", []):
            pairs.append((ROOT / "games" / gid / c["file"], ROOT / "content" / gid / (c["file"][:-5] + ".js")))

    changed = []
    for html_path, js_path in pairs:
        if flip_pair(html_path, js_path, check_only):
            changed.append(html_path)

    print("Coppie totali: %d" % len(pairs))
    print("Pagine %s: %d" % ("che cambierebbero" if check_only else "modificate", len(changed)))
    for p in changed:
        print(" -", p.relative_to(ROOT))

    if check_only and changed:
        sys.exit(1)


if __name__ == "__main__":
    main()
