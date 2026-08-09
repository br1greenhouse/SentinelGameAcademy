#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/check_source_language.py - Sentinel Game Academy

Guard-rail: makes sure the static HTML source of every canonical page
(the <article> body, before any JavaScript runs) is actually English,
not Italian. This is the regression that prompted this script: it's not
enough for the rendered DOM or the <title>/meta tags to be English if
Googlebot's first pass sees Italian prose in the raw HTML.

Reads each HTML file straight off disk (no browser, no JS execution) and
runs a small lexical heuristic on the <article> text: counts unambiguous
Italian function words/diacritics against unambiguous English ones. A
page is flagged if the Italian signal is present and not clearly beaten
by the English signal.

Not a translation-quality checker and not a full language detector -
just a tripwire against accidentally re-introducing Italian as the
static source (e.g. pasting a new chapter's prose into the HTML instead
of into content/<game>/<file>.js).

Usage:
    python tools/check_source_language.py
Exits 1 and prints the offending pages if any are found.
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from seo_sync import ROOT, load_js_var  # noqa: E402

ARTICLE_RE = re.compile(r"<article>(.*?)</article>", re.S)
TAG_RE = re.compile(r"<[^>]+>")

# Padded with spaces so they only match whole words/short phrases, not
# substrings of English words (e.g. bare "e" would match "the").
IT_SIGNALS = [
    " è ", " perché", " città", " questo ", " questa ", " della ", " delle ",
    " degli ", " dello ", " tuo ", " tua ", " il ", " lo ", " la ", " gli ",
    " con il ", " sono ", " puoi ", " fare ", " gioco ",
]
EN_SIGNALS = [
    " the ", " and ", " your ", " with ", " you ", " this ", " that ",
    " for ", " is ", " are ",
]

MIN_IT_SIGNAL = 3  # a handful of stray matches (e.g. proper nouns) shouldn't trip this


def page_paths():
    games = load_js_var(ROOT / "data" / "games.js", "GAMES")
    paths = [ROOT / "index.html", ROOT / "sentinel.html"]
    for g in games:
        gid = g["id"]
        paths.append(ROOT / "games" / gid / "index.html")
        for c in g.get("chapters", []):
            paths.append(ROOT / "games" / gid / c["file"])
    return paths


def check(path):
    html = path.read_text(encoding="utf-8")
    m = ARTICLE_RE.search(html)
    if not m:
        return None
    text = " " + TAG_RE.sub(" ", m.group(1)).lower() + " "
    it_score = sum(text.count(s) for s in IT_SIGNALS)
    en_score = sum(text.count(s) for s in EN_SIGNALS)
    if it_score >= MIN_IT_SIGNAL and it_score > en_score:
        return it_score, en_score
    return None


def main():
    flagged = []
    for path in page_paths():
        result = check(path)
        if result:
            flagged.append((path, result))

    if flagged:
        print("Pagine con sorgente statica sospetta (non inglese):")
        for path, (it_score, en_score) in flagged:
            print(" - %s  (segnali IT=%d, EN=%d)" % (path.relative_to(ROOT), it_score, en_score))
        sys.exit(1)

    print("OK: sorgente statica inglese su tutte le %d pagine controllate." % len(page_paths()))


if __name__ == "__main__":
    main()
