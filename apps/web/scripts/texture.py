"""Builds the page textures in public/ from the sources in assets/texture/.

Each source is a paper grain on a flat tone. The script keeps the grain (each
pixel minus the source mean), scales it by --gain, and puts it on a new tone.
It then prints the tone as an OKLCH value: put that value in --background in
packages/ui/src/styles.css, so that the solid surfaces match the page.

It also builds the ink textures (public/ink-*.png): the same grain, much
stronger, on a text tone. The text grain layer (`body::after` in globals.css)
blends them over the page, so all text shows its grain at a glance; the page's
own grain is too fine for that.

Usage: pnpm texture [--dark 11] [--light 250] [--dark-gain 1.25] [--light-gain 1] [--ink-gain 6]
Tones are sRGB grey levels (0-255). Needs only numpy.
"""

import argparse
import struct
import zlib
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
PNG_SIGNATURE = b"\x89PNG\r\n\x1a\n"


def paeth(a: int, b: int, c: int) -> int:
    p = a + b - c
    pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
    if pa <= pb and pa <= pc:
        return a
    return b if pb <= pc else c


def read_png(path: Path) -> np.ndarray:
    """Reads an 8-bit RGBA PNG. The sources are the only input, so other formats are not needed."""
    data = path.read_bytes()
    assert data[:8] == PNG_SIGNATURE, f"{path} is not a PNG"
    pos, idat, width, height = 8, b"", 0, 0
    while pos < len(data):
        (length,) = struct.unpack(">I", data[pos : pos + 4])
        kind, body = data[pos + 4 : pos + 8], data[pos + 8 : pos + 8 + length]
        pos += 12 + length
        if kind == b"IHDR":
            width, height, depth, color = struct.unpack(">IIBB", body[:10])
            assert depth == 8 and color == 6, "expected an 8-bit RGBA PNG"
        elif kind == b"IDAT":
            idat += body

    bpp, stride = 4, width * 4
    raw = np.frombuffer(zlib.decompress(idat), np.uint8).reshape(height, stride + 1)
    out = np.zeros((height, stride), np.int32)
    for y in range(height):
        kind, line = raw[y, 0], raw[y, 1:].astype(np.int32)
        prev = out[y - 1] if y else np.zeros(stride, np.int32)
        if kind == 0:
            out[y] = line
        elif kind == 2:
            out[y] = (line + prev) & 255
        else:
            row = out[y]
            for x in range(stride):
                a = int(row[x - bpp]) if x >= bpp else 0
                b = int(prev[x])
                c = int(prev[x - bpp]) if x >= bpp else 0
                predictor = a if kind == 1 else (a + b) // 2 if kind == 3 else paeth(a, b, c)
                row[x] = (line[x] + predictor) & 255
    return out.reshape(height, width, 4).astype(np.uint8)


def write_png(path: Path, image: np.ndarray) -> None:
    """Writes an 8-bit greyscale PNG."""
    height, width = image.shape

    def chunk(kind: bytes, body: bytes) -> bytes:
        crc = zlib.crc32(kind + body) & 0xFFFFFFFF
        return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", crc)

    rows = b"".join(b"\x00" + image[y].tobytes() for y in range(height))
    header = struct.pack(">IIBBBBB", width, height, 8, 0, 0, 0, 0)
    path.write_bytes(
        PNG_SIGNATURE
        + chunk(b"IHDR", header)
        + chunk(b"IDAT", zlib.compress(rows, 9))
        + chunk(b"IEND", b"")
    )


def oklch_of_grey(level: float) -> str:
    c = level / 255
    linear = c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return f"oklch({linear ** (1 / 3):.3f} 0 0)"


def build(name: str, tone: float, gain: float, kind: str = "texture") -> None:
    source = read_png(ROOT / "assets/texture" / f"source-{name}.png").astype(np.float64)
    grey = source[..., :3].mean(axis=-1)
    grain = grey - grey.mean()
    out = np.clip(np.round(tone + grain * gain), 0, 255).astype(np.uint8)
    write_png(ROOT / "public" / f"{kind}-{name}.png", out)
    print(f"{kind}-{name}: {oklch_of_grey(out.mean())};  /* grey {out.mean():.1f} */")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    # 11, not 10: the text grain layer (globals.css) multiplies dark pages by about 0.92, so the
    # page shows grey 10 (#0a0a0a), the --background of dark mode.
    parser.add_argument("--dark", type=float, default=11)
    parser.add_argument("--light", type=float, default=250)
    parser.add_argument("--dark-gain", type=float, default=1.25)
    parser.add_argument("--light-gain", type=float, default=1.0)
    parser.add_argument("--ink-gain", type=float, default=6.0)
    args = parser.parse_args()
    build("dark", args.dark, args.dark_gain)
    build("light", args.light, args.light_gain)
    # Ink for light pages (dark) and for dark pages (light), near --foreground. The light ink sits
    # a little under white, so its grain has room above it.
    build("dark", 28, args.ink_gain, "ink")
    build("light", 234, args.ink_gain, "ink")
