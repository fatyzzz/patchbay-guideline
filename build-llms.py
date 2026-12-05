#!/usr/bin/env python3
"""Write llms.txt (index) and llms-full.txt (all pages in one file) from the Markdown pages.
Run after editing any page; both files are committed so GitHub Pages serves them as plain text."""
import re, pathlib

SITE = "https://fatyzzz.github.io/patchbay-guideline"
PAGES = ["index.md", "place.md", "data.md", "look.md", "colour.md", "type.md", "metrics.md", "components.md", "input.md", "words.md", "checklist.md"]
root = pathlib.Path(__file__).parent

def split(path):
    text = (root / path).read_text()
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    title = re.search(r"^title:\s*(.+)$", m.group(1), re.M).group(1).strip() if m else path
    body = text[m.end():] if m else text
    # page links point at the rendered site, so they still work when the text is read on its own
    body = re.sub(r"\]\((\w+)\.md(#[\w-]+)?\)", lambda l: "](%s/%s.html%s)" % (SITE, l.group(1), l.group(2) or ""), body)
    return title, body.strip()

pages = [(p, *split(p)) for p in PAGES]
intro = "Unofficial design guideline for Patchbay (BML) mods for Bitwig Studio, by fatyzzz. v0 draft, one author's opinion."
idx = ["# Patchbay mod guideline", "", "> " + intro, "", "## Pages", ""]
idx += ["- [%s](%s/%s): rules %s" % (t, SITE, p.replace(".md", ".html"), ", ".join(re.findall(r"^### ([A-Z]\d+)\.", b, re.M)) or "overview")
        for p, t, b in pages]
idx += ["", "## Optional", "", "- [Everything in one file](%s/llms-full.txt)" % SITE, ""]
(root / "llms.txt").write_text("\n".join(idx))
full = ["# Patchbay mod guideline", "", "> " + intro + " Source: " + SITE + "/", ""]
for p, t, b in pages:
    full += ["", "---", "", "<!-- %s/%s -->" % (SITE, p.replace(".md", ".html")), "", "# " + t, "", b, ""]
for name in ("llms-full.txt", "full-llms.txt"):  # the same file under both names
    (root / name).write_text("\n".join(full))
print("llms.txt %d lines, llms-full.txt %d words" % (len(idx), len(" ".join(full).split())))
