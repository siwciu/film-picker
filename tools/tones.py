"""Render 5 reference patches through each GRKit preview LUT (GR III firmware 2.21).

The site bundle of GRKit v1.7.3 ships one 33^3 RGB table per effect
(effects/gr3-2.21/preview/<grkitId>.lut). Input is linear RGB with an sRGB
shaper on the grid axes, output is 8-bit sRGB — the same as web/src/preview/lut.ts.

Patches (sRGB, ColorChecker-like): shadow, foliage, skin, sky, highlight.

Usage (Python 3, no dependencies):
  1. Download GRKit-<version>-site.tar.gz from https://github.com/ahonn/GRKit/releases
  2. tar -xzf GRKit-<version>-site.tar.gz ./effects/gr3-2.21/preview
  3. python tools/tones.py <extracted>/effects/gr3-2.21/preview films.js > tones.json
     and copy the arrays into the `tones` field of each film.
"""
import json
import os
import re
import sys

PATCHES = {
    "shadow": (60, 60, 60),
    "foliage": (87, 108, 67),
    "skin": (194, 150, 130),
    "sky": (98, 122, 157),
    "highlight": (215, 215, 215),
}


def load(lut_dir, name):
    data = open(os.path.join(lut_dir, f"{name}.lut"), "rb").read()
    size = round((len(data) / 3) ** (1 / 3))
    assert size ** 3 * 3 == len(data), name
    return data, size


def apply(table, size, srgb):
    # sRGB-encoded patch == sRGB shaper coordinate of its linear value.
    coords = [v / 255 * (size - 1) for v in srgb]
    low = [min(int(c), size - 2) for c in coords]
    frac = [c - l for c, l in zip(coords, low)]
    stride = (3, size * 3, size * size * 3)
    out = []
    for ch in range(3):
        acc = 0.0
        for dr in (0, 1):
            for dg in (0, 1):
                for db in (0, 1):
                    w = (frac[0] if dr else 1 - frac[0]) * (frac[1] if dg else 1 - frac[1]) * (frac[2] if db else 1 - frac[2])
                    acc += w * table[(low[0] + dr) * stride[0] + (low[1] + dg) * stride[1] + (low[2] + db) * stride[2] + ch]
        out.append(round(acc))
    return out


def tones(lut_dir, name):
    table, size = load(lut_dir, name)
    return ["#%02x%02x%02x" % tuple(apply(table, size, p)) for p in PATCHES.values()]


def main(lut_dir, films_js):
    source = open(films_js, encoding="utf-8").read()
    films = re.findall(r'id: "([^"]+)", grkitId: "([^"]+)", name: "([^"]+)", kind: "(\w+)"', source)
    print(f"{'Standard':<22} {'ref':<5} {' '.join(tones(lut_dir, 'standard'))}", file=sys.stderr)
    result = {}
    for film_id, grkit_id, name, kind in films:
        result[film_id] = tones(lut_dir, grkit_id)
        print(f"{name:<22} {kind:<5} {' '.join(result[film_id])}", file=sys.stderr)
    json.dump(result, sys.stdout, indent=1)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
