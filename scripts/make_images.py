#!/usr/bin/env python3
"""Make web derivatives (1600 px and 800 px long edge) from local masters.

CPU only (Pillow). JPEG q84, progressive, 4:2:0, no metadata.
Masters stay where they are and are never committed. Output goes to
public/images/<key>-<size>.jpg plus a dimension manifest in content/images.json.
Run on the machine that holds the masters:
    python3 scripts/make_images.py /path/to/sources.json
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
MANIFEST = ROOT / "content" / "images.json"
SIZES = [1600, 1200, 800, 400]

def load_sources(path: Path) -> dict:
    """Source list: {"<key>": "<absolute master path>", ...}.

    The list of master paths is kept in the private working repo
    (ahvana-albely-private/assets/sources.json), not here.
    """
    return json.loads(path.read_text())


def save(im: Image.Image, path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    clean = Image.new("RGB", im.size)
    clean.paste(im)
    clean.save(path, "JPEG", quality=84, progressive=True, optimize=True, subsampling="4:2:0")


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: make_images.py SOURCES_JSON")
    SOURCES = load_sources(Path(sys.argv[1]))
    manifest = {}
    missing = []
    for key, src in SOURCES.items():
        p = Path(src)
        if not p.exists():
            missing.append(src)
            continue
        with Image.open(p) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            w, h = im.size
            sizes = []
            for s in SIZES:
                scale = min(1.0, s / max(w, h))
                tw, th = round(w * scale), round(h * scale)
                save(im.resize((tw, th), Image.LANCZOS) if scale < 1 else im, OUT / f"{key}-{s}.jpg")
                sizes.append(s)
            manifest[key] = {"w": w, "h": h, "sizes": sizes}
            print(f"ok {key} {w}x{h}")
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    if missing:
        print("MISSING:", *missing, sep="\n  ")
        sys.exit(1)


if __name__ == "__main__":
    main()
