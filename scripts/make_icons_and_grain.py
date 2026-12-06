#!/usr/bin/env python3
"""Favicon, apple-touch icon, and a tiny tiled grain PNG."""
from __future__ import annotations

import hashlib
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
IMAGES = PUBLIC / "images"


def find_font(size: int):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
        "/mnt/c/Windows/Fonts/georgia.ttf",
        "/mnt/c/Windows/Fonts/Georgia.ttf",
        "/mnt/c/Windows/Fonts/times.ttf",
        "/mnt/c/Windows/Fonts/Garamond.ttf",
    ]
    for path in candidates:
        p = Path(path)
        if p.exists():
            return ImageFont.truetype(str(p), size=size)
    return ImageFont.load_default()


def make_mark(size: int) -> Image.Image:
    im = Image.new("RGB", (size, size), "#0B0C10")
    draw = ImageDraw.Draw(im)
    font = find_font(int(size * 0.62))
    text = "A"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = (size - tw) / 2 - bbox[0]
    y = (size - th) / 2 - bbox[1] - size * 0.03
    draw.text((x, y), text, font=font, fill="#C9B896")
    return im


def make_favicon() -> None:
    base = make_mark(256)
    dest = PUBLIC / "favicon.ico"
    base.save(dest, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    apple = make_mark(180)
    apple.save(PUBLIC / "apple-touch-icon.png", "PNG", optimize=True)
    print("wrote favicon.ico and apple-touch-icon.png")


def make_grain() -> None:
    size = 128
    digest = hashlib.sha256(b"ahvana-albely-grain-v2").digest()
    buf = bytearray()
    seed = digest
    while len(buf) < size * size:
        seed = hashlib.sha256(seed).digest()
        buf.extend(seed)
    pixels = bytes(128 + ((b % 25) - 12) for b in buf[: size * size])
    gray = Image.frombytes("L", (size, size), pixels)
    dest = IMAGES / "grain.webp"
    dest.parent.mkdir(parents=True, exist_ok=True)
    gray.save(dest, "WEBP", quality=60, method=6)
    print(f"wrote {dest} ({dest.stat().st_size} bytes)")


if __name__ == "__main__":
    make_favicon()
    make_grain()
