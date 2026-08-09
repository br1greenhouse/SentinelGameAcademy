#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/flip_chapter_fields.py - Sentinel Game Academy

ONE-TIME MIGRATION, companion to tools/flip_default_language.py.

data/games.js chapters currently have Italian title/desc as the base
fields and an `en: { title, desc }` sub-object for English (used by
tools/seo_sync.py for <title>/meta and by script.js's chField() for
menu/breadcrumb/TOC text). Now that English is the static source
language everywhere else, this flips the base fields to English and
moves the old Italian title/desc into a new `it: { title, desc }` key.

Idempotent: a chapter object without an `en` key is left untouched.

Usage:
    python tools/flip_chapter_fields.py           # write changes
    python tools/flip_chapter_fields.py --check    # dry run, exit 1 if anything would change
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAMES_PATH = ROOT / "data" / "games.js"

STR = r'(?:[^"\\]|\\.)*'

CHAPTER_RE = re.compile(
    r'\{\s*num:\s*"(?P<num>' + STR + r')",\s*file:\s*"(?P<file>' + STR + r')",\s*'
    r'title:\s*"(?P<title>' + STR + r')",\s*'
    r'desc:\s*"(?P<desc>' + STR + r')",\s*'
    r'keywords:\s*"(?P<keywords>' + STR + r')",\s*'
    r'en:\s*\{\s*title:\s*"(?P<entitle>' + STR + r')",\s*desc:\s*"(?P<endesc>' + STR + r')"\s*\}\s*\}'
)


def replace(m):
    return (
        '{ num: "%s", file: "%s", title: "%s", desc: "%s", keywords: "%s", '
        'it: { title: "%s", desc: "%s" } }'
        % (m.group("num"), m.group("file"), m.group("entitle"), m.group("endesc"),
           m.group("keywords"), m.group("title"), m.group("desc"))
    )


def main():
    check_only = "--check" in sys.argv
    text = GAMES_PATH.read_text(encoding="utf-8")
    new_text, count = CHAPTER_RE.subn(replace, text)

    print("Capitoli %s: %d" % ("che cambierebbero" if check_only else "modificati", count))

    if not check_only and count:
        GAMES_PATH.write_text(new_text, encoding="utf-8")

    if check_only and count:
        sys.exit(1)


if __name__ == "__main__":
    main()
