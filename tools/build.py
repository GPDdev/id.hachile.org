"""Regenerate the eight static identity pages. Run with Python 3.10+ and qrcode."""
from html import escape
from pathlib import Path
import json

import qrcode

ROOT = Path(__file__).resolve().parents[1]
COPY = json.loads((ROOT / "tools/copy.json").read_text(encoding="utf-8"))
ORIGIN = "https://id.hachile.org/"
LANGS = {"zh": "zh-CN", "fz": "zh-Hant", "en": "en", "ja": "ja", "ko": "ko", "de": "de", "fr": "fr", "it": "it"}
# Stable fragments are also used by the Home link and Hachi.
PROFILES = [
    ("gunpowder", "Gunpowder", "1213956808", "home", "gunpowder.png"),
    ("gpddev", "GPDdev", "3696952445", "dev", "gpddev.png"),
    ("tjai", "TJAI Admin", "3783862560", "tjai", "tjai.svg"),
    ("hachile", "Hachile Bot", "4017722384", "bot", "hachile.svg"),
    ("xiaowu", "小五", "2472813533", "groups", "xiaowu.svg"),
]
ICONS = {
    "house": "M3 10 12 3l9 7v10H3z M9 20v-7h6v7",
    "globe": "M2 12h20M12 2a10 10 0 1 0 .001 0M12 2c-5.4 4.6-5.4 15.4 0 20 5.4-4.6 5.4-15.4 0-20Z",
    "moon": "M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z",
    "sun": "M12 7a5 5 0 1 0 .001 0 M12 2v1M12 21v1M2 12h1M21 12h1M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1",
    "copy": "M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V9zM4 15H3V4a1 1 0 0 1 1-1h11v1",
    "open": "M8 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M13 3h8v8m0-8L10 14",
    "link": "m9 15 6-6m-5 0 4-4a4 4 0 0 1 6 6l-4 4m-2 0-4 4a4 4 0 0 1-6-6l4-4",
    "prev": "M15 5l-7 7 7 7", "next": "M9 5l7 7-7 7", "check": "m4 12 5 5L20 6",
}


def icon(name):
    return f'<svg class="i icon-{name}" viewBox="0 0 24 24" aria-hidden="true"><path d="{ICONS[name]}"/></svg>'


def route(code):
    return "" if code == "zh" else code + "/"


def qr(link):
    """Encode only the public page link, never a QQ number or tracking URL."""
    code = qrcode.QRCode(border=4, error_correction=qrcode.constants.ERROR_CORRECT_M)
    code.add_data(link)
    matrix = code.get_matrix()
    size = len(matrix)
    dots = "".join(f"M{x} {y}h1v1h-1z" for y, row in enumerate(matrix) for x, on in enumerate(row) if on)
    return f'<svg class="qr" viewBox="0 0 {size} {size}" aria-hidden="true" shape-rendering="crispEdges"><path fill="#112241" d="{dots}"/></svg>'


def build(code):
    s = [escape(t) for t in COPY[code]]
    assert len(s) == 24 and all(s)
    page = route(code)
    base = "../" if page else "./"
    home = "https://home.hachile.org/" + page
    options = "".join(f'<option value="{base}{route(lang)}"{" selected" if lang == code else ""}>{COPY[lang][0]}</option>' for lang in LANGS)
    alternates = "\n".join(f'  <link rel="alternate" hreflang="{value}" href="{ORIGIN}{route(lang)}">' for lang, value in LANGS.items())
    cards, choices = [], []
    for n, (slug, name, qq, host, photo) in enumerate(PROFILES):
        if slug == "xiaowu" and code not in ("zh", "fz", "ja"):
            name = "Xiaowu"
        title = escape(name)
        link = ORIGIN + page + "#" + slug
        site = f"https://{host}.hachile.org/" + (page if host in ("home", "dev") else "")
        portrait = f'<img src="{base}assets/{photo}" class="face" width="96" height="96" alt="">'
        choices.append(f'''        <a href="#{slug}" class="choice">{portrait}<span><b>{title}</b><small>{s[14+n]}</small></span>{icon("check")}</a>''')
        cards.append(f'''        <article id="{slug}" class="pass" aria-labelledby="name-{slug}">
          <div class="art">
            <canvas width="360" height="126" aria-hidden="true"></canvas>
            <span class="serial" aria-hidden="true">HACHILE / 0{n+1}</span>
            <span class="slot" aria-hidden="true"></span>
          </div>
          <div class="paper">
            <div class="bio">
              {portrait}
              <div class="name"><h2 id="name-{slug}">{title}</h2><p>{s[14+n]}</p></div>
              <a class="code" href="{link}" aria-label="{s[7]} QR">{qr(link)}</a>
            </div>
            <p class="summary">{s[19+n]}</p>
          </div>
          <div class="strip">
            <button class="copy" data-copy="{qq}" aria-label="{s[5]} {qq}"><span>QQ</span> {qq} {icon("copy")}</button>
            <a class="visit" href="{site}">{s[6]} {icon("open")}</a>
          </div>
        </article>''')
    nl = "\n"
    output = f'''<!DOCTYPE html>
<html lang="{LANGS[code]}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>{s[1]} | Hachile ID</title>
  <meta name="description" content="Hachile ID — Gunpowder, GPDdev, TJAI Admin, Hachile Bot, Xiaowu">
  <link rel="canonical" href="{ORIGIN}{page}">
{alternates}
  <link rel="icon" type="image/svg+xml" href="{base}assets/mark.svg">
  <link rel="stylesheet" href="{base}style.css">
  <noscript><style>.tools,.theme,.lang,.count,canvas{{display:none}} .art{{height:80px}} .deck::before,.deck::after{{display:none}} .copy{{cursor:text;user-select:all}} .copy svg{{display:none}}</style></noscript>
  <script>try{{document.documentElement.dataset.theme = localStorage.getItem('id-theme') || 'light'}}catch{{}}</script>
</head>
<body>
  <header>
    <a class="brand" href="{base}{page}"><img width="44" height="44" src="{base}assets/mark.svg" alt="">Hachile ID</a>
    <nav>
      <a class="home" href="{home}" aria-label="{s[2]}">{icon("house")}<span>{s[2]}</span></a>
      <button class="theme" aria-label="{s[4]}" title="{s[4]}">{icon("moon")}{icon("sun")}</button>
      <label class="lang">{icon("globe")}<select aria-label="{s[3]}">{options}</select></label>
    </nav>
  </header>
  <main>
    <div class="picker">
      <div class="heading"><h1>{s[1]}</h1><span class="count" aria-hidden="true"><b>01</b> / 05</span></div>
      <nav aria-label="{s[13]}" class="choices">
{nl.join(choices)}
      </nav>
    </div>
    <div class="viewer">
      <div class="deck">
{nl.join(cards)}
      </div>
      <div class="tools">
        <button type="button" class="share">{icon("link")}{s[7]}</button>
        <div class="pager">
          <button aria-label="{s[11]}" data-step="-1">{icon("prev")}</button>
          <div class="dots" aria-hidden="true">{'<i></i>' * len(PROFILES)}</div>
          <button aria-label="{s[12]}" data-step="1">{icon("next")}</button>
        </div>
      </div>
    </div>
  </main>
  <footer><span>© 2026 GPDdev</span><a href="https://site.hachile.org/">Hachile {icon("open")}</a></footer>
  <div role="status" class="notice" data-link="{s[8]}" data-qq="{s[9]}" data-fallback="{s[10]}"></div>
  <script src="{base}assets/scenes.js"></script>
  <script src="{base}app.js"></script>
  <script defer src="https://site.hachile.org/guide/embed-v1.js" integrity="sha384-Jwi9i9OC1APZ2h+zSwaFtfD6y4o9ZO8B/gTj1KJpLCWQmmEM4Kt9HVjHb44LIB/c" crossorigin="anonymous" referrerpolicy="origin"></script>
</body>
</html>
'''
    dest = ROOT / page
    dest.mkdir(exist_ok=True)
    (dest / "index.html").write_text(output, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    for language in LANGS:
        build(language)
