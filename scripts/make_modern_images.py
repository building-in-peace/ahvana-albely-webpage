#!/usr/bin/env python3
"""Add 400/1200 JPEG sizes plus WebP and AVIF siblings for public/images.

JPEG settings stay q84, progressive, 4:2:0, no metadata.
WebP quality 84, method 6.
AVIF is encoded with libaom-av1 at CRF 26 (visually close to JPEG q84).
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
MANIFEST = ROOT / "content" / "images.json"
SIZES = [1600, 1200, 800, 400]
FFMPEG = Path(
    os.environ.get(
        "AHVANA_FFMPEG",
        "/mnt/d/ComfyUI/venv/Lib/site-packages/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe",
    )
)
AVIF_CRF = "26"
AVIF_CPU = "4"
WIN_WORK = Path(os.environ.get("AHVANA_AVIF_WORK", "/mnt/c/Users/ardian/agent-tools/ahvana-avif-work"))


def save_jpeg(im: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    clean = Image.new("RGB", im.size)
    clean.paste(im)
    clean.save(path, "JPEG", quality=84, progressive=True, optimize=True, subsampling="4:2:0")


def save_webp(im: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    clean = Image.new("RGB", im.size)
    clean.paste(im)
    clean.save(path, "WEBP", quality=84, method=6)


def to_win(path: Path) -> str:
    p = str(path.resolve())
    if p.startswith("/mnt/") and len(p) > 6 and p[5].isalpha() and p[6] == "/":
        drive = p[5].upper()
        rest = p[7:].replace("/", "\\")
        return f"{drive}:\\{rest}"
    raise ValueError(f"not a /mnt drive path: {path}")


def encode_avif(src: Path, dest: Path) -> None:
    WIN_WORK.mkdir(parents=True, exist_ok=True)
    src_tmp = WIN_WORK / "in.jpg"
    dest_tmp = WIN_WORK / "out.avif"
    shutil.copy2(src, src_tmp)
    if dest_tmp.exists():
        dest_tmp.unlink()
    cmd = [
        str(FFMPEG),
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-i",
        to_win(src_tmp),
        "-c:v",
        "libaom-av1",
        "-still-picture",
        "1",
        "-crf",
        AVIF_CRF,
        "-cpu-used",
        AVIF_CPU,
        "-pix_fmt",
        "yuv420p",
        to_win(dest_tmp),
    ]
    subprocess.run(cmd, check=True)
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(dest_tmp, dest)


def long_edge(size: tuple[int, int]) -> int:
    return max(size)


def main() -> None:
    manifest = json.loads(MANIFEST.read_text())
    jpegs_1600 = sorted(OUT.rglob("*-1600.jpg"))
    if not jpegs_1600:
        sys.exit("no *-1600.jpg found")
    for jpg1600 in jpegs_1600:
        name = jpg1600.name
        key_part = name[: -len("-1600.jpg")]
        rel = jpg1600.relative_to(OUT)
        key = str(rel.with_name(key_part)).replace("\\", "/")
        with Image.open(jpg1600) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            w, h = im.size
            src_long = long_edge((w, h))
            for s in SIZES:
                scale = min(1.0, s / src_long)
                tw, th = round(w * scale), round(h * scale)
                sized = im.resize((tw, th), Image.Resampling.LANCZOS) if scale < 1 else im
                jpg = jpg1600.with_name(f"{key_part}-{s}.jpg")
                webp = jpg.with_suffix(".webp")
                avif = jpg.with_suffix(".avif")
                if not jpg.exists():
                    save_jpeg(sized, jpg)
                elif s not in (800, 1600):
                    # regenerate only the new smaller/mid derivatives
                    save_jpeg(sized, jpg)
                if not webp.exists():
                    with Image.open(jpg) as frame:
                        save_webp(frame.convert("RGB"), webp)
                if not avif.exists():
                    encode_avif(jpg, avif)
                print(f"ok {key}-{s} jpg={jpg.stat().st_size} webp={webp.stat().st_size} avif={avif.stat().st_size}")
        if key in manifest:
            sizes = sorted(set(int(x) for x in manifest[key].get("sizes", []) + SIZES), reverse=True)
            manifest[key]["sizes"] = sizes
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"wrote {MANIFEST}")


if __name__ == "__main__":
    main()
