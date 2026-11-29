#!/usr/bin/env python3
"""Builds the site pages from src/ into the project root.
Edit text in src/*.html (or the shared header/footer in src/_layout.html), then run:  python3 build.py
Change SITE below once the real domain is live."""
import pathlib, re
SITE = "https://lotusvalleyschool.vercel.app"
root = pathlib.Path(__file__).parent
layout = (root / "src/_layout.html").read_text(encoding="utf-8")
paths = []
for f in sorted((root / "src").glob("*.html")):
    if f.name.startswith("_"):
        continue
    raw = f.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n(.*)", raw, re.S)
    meta = dict(l.split(": ", 1) for l in m.group(1).splitlines())
    out = layout
    for k, v in {"title": meta["title"], "desc": meta["desc"], "path": meta["path"], "site": SITE,
                 "scripts": meta.get("scripts", ""), "body": m.group(2).strip()}.items():
        out = out.replace("{{" + k + "}}", v)
    out = out.replace("<body>", f'<body data-page="{meta["page"]}">', 1)
    (root / f.name).write_text(out, encoding="utf-8")
    paths.append(meta["path"])
    print("built", f.name)
(root / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{SITE}{p}</loc></url>\n" for p in paths) + "</urlset>\n", encoding="utf-8")
(root / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
