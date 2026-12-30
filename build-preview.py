#!/usr/bin/env python3
"""Gera a prévia de arquivo único (CSS/JS/fotos embutidos) em
~/workspace/Aetheria-web-previa.html a partir desta pasta.
Uso: python3 build-preview.py"""
import base64
import pathlib
import re

here = pathlib.Path(__file__).resolve().parent
out = here.parent / "Aetheria-web-previa.html"


def data_uri(path: pathlib.Path) -> str:
    mime = "image/png" if path.suffix == ".png" else "image/jpeg"
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


html = (here / "index.html").read_text(encoding="utf-8")

css = (here / "style.css").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="style.css">',
                    "<style>\n" + css + "\n</style>")

logo = data_uri(here / "logo.png")
html = html.replace("logo.png", logo)

for photo in sorted((here / "photos").glob("*.jpg")):
    html = html.replace(f"photos/{photo.name}", data_uri(photo))

for name in ["data.js", "catalogs.js", "studies-i18n.js", "catalog-i18n.js", "glossary.js", "astro.js", "sims.js", "app.js", "tools.js", "labs.js", "teacher.js"]:
    js = (here / name).read_text(encoding="utf-8")
    for photo in sorted((here / "photos").glob("*.jpg")):
        js = js.replace(f"photos/{photo.name}", data_uri(photo))
    assert "</script" not in js.lower(), name
    html = html.replace(f'<script src="{name}"></script>',
                        "<script>\n" + js + "\n</script>")

assert "src=\"data.js\"" not in html and "style.css" not in html
assert not re.search(r"""src="(?!data:|')""", html), "recurso externo restante"
out.write_text(html, encoding="utf-8")
print(out, out.stat().st_size, "bytes")
