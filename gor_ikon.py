#!/usr/bin/env python3
"""Ikoner för Trafikvägen: ett trafikljus med tre lampor, på nattblå botten."""
import os
from PIL import Image, ImageDraw

BG = (60, 70, 84)          # nattblå
BODY = (246, 241, 232)     # papper
ROD = (201, 69, 61)
GUL = (232, 185, 74)
GRON = (78, 156, 99)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    cx = S // 2
    pad = int(S * (0.26 if maskable else 0.20))
    w = int(S * (0.30 if maskable else 0.34))
    top = int(S * (0.16 if not maskable else 0.22))
    bot = S - top
    r = int(S * 0.055)
    d.rounded_rectangle([cx - w // 2, top, cx + w // 2, bot], radius=r, fill=BODY)
    # tre lampor, jämnt fördelade i kroppen
    n = 3
    step = (bot - top) / (n + 1)
    rad = int(w * 0.26)
    for k, col in enumerate((ROD, GUL, GRON)):
        cy = int(top + step * (k + 1))
        d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=col)
    # grön lampa lyser: en ljus ring runt den
    cy = int(top + step * 3)
    d.ellipse([cx - rad - int(S * 0.022), cy - rad - int(S * 0.022),
               cx + rad + int(S * 0.022), cy + rad + int(S * 0.022)],
              outline=(255, 243, 176), width=max(2, int(S * 0.012)))
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Trafikvägen">'
        '<rect width="64" height="64" rx="12" fill="#3C4654"/>'
        '<rect x="21" y="10" width="22" height="44" rx="6" fill="#F6F1E8"/>'
        '<circle cx="32" cy="20" r="5" fill="#C9453D"/>'
        '<circle cx="32" cy="32" r="5" fill="#E8B94A"/>'
        '<circle cx="32" cy="44" r="5" fill="#4E9C63"/>'
        '</svg>')
    with open(os.path.join(PUB, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(svg)
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
