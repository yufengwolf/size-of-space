"""Generate micro-scale object art with the local Doubao image API and turn it
into the 512x512 RGBA masks used by the `silhouette` GLSL shader.

Usage: python scripts/gen-doubao-micro.py [name ...]   (default: all)
Requires the proxy at http://127.0.0.1:9090/v1 (doubao-image model).
Raw generations are cached in .tmp-gen-doubao/<name>.png.
"""
import concurrent.futures as cf
import io
import json
import os
import sys
import time
import urllib.request

import numpy as np
from PIL import Image
from scipy import ndimage

API = "http://127.0.0.1:9090/v1/images/generations"
MODEL = "doubao-image"
ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), ".."))
CACHE = os.path.join(ROOT, ".tmp-gen-doubao")
OUT = os.path.join(ROOT, "public", "textures")
SIZE = 512

STYLE = (
    "hyper-detailed scientific 3D illustration, single subject centered on a pure black "
    "background, cinematic studio lighting with soft volumetric glow, subtle rim light, "
    "rich texture detail, no text, no labels, no watermark, no border, no frame"
)

OBJECTS = [
    ("quark", "conceptual illustration of three tiny glowing point particles "
              "(one cobalt blue, one emerald green, one crimson red) tightly bound in a "
              "shimmering quantum energy haze with fine sparks, representing quarks"),
    ("proton", "conceptual illustration of a proton: three glowing quark spheres "
               "(red, green, blue) bound together by swirling streams of gluon energy "
               "forming a bright translucent spherical bundle"),
    ("electron", "conceptual illustration of an electron: a glowing blue-white fuzzy "
                 "probability cloud, soft luminous sphere with wispy energy trails "
                 "orbiting around it"),
    ("hydrogen", "hydrogen atom visualization: a tiny bright red-white proton sphere at "
                 "the center and exactly one small glowing blue electron on a single "
                 "faint translucent elliptical orbital ring around it, mostly empty space"),
    ("water-molecule", "water molecule H2O ball-and-stick model: exactly one large "
                       "glossy red oxygen atom covalently bonded to exactly two smaller "
                       "white hydrogen atoms, forming a bent V shape with a 104.5 degree "
                       "angle, thin silver bonds, no other atoms present"),
    ("glucose", "glucose molecule as a colorful ball-and-stick model: a six-membered "
                "pyranose ring made of five grey carbon atoms and one red oxygen atom, "
                "each carbon carrying small red and white hydroxyl and hydrogen groups "
                "branching outward, glossy scientific render"),
    ("dna", "DNA double helix, elegant glossy molecular model, two twisting sugar "
            "backbones in soft blue with pink base-pair rungs between them"),
    ("ribosome", "ribosome molecular machine: two interlocking lobed blobs of RNA and "
                 "protein (large and small subunit), translucent amber and grey organic "
                 "surface with a bright messenger RNA strand threading through"),
    ("poliovirus", "poliovirus: a small icosahedral protein capsid, geometric shell "
                   "made of round protruding capsomere units, pale slate-blue surface "
                   "glowing softly from within, absolutely no text, no letters, no "
                   "numbers, no symbols on or inside the shell"),
    ("influenza", "influenza virus: spherical fatty envelope studded with dense red and "
                  "yellow mushroom-shaped hemagglutinin and neuraminidase spike "
                  "proteins, translucent membrane"),
    ("sars-cov-2", "SARS-CoV-2 coronavirus: spherical grey-green translucent envelope "
                   "with a crown of red club-shaped spike proteins protruding all around"),
    ("sars-cov-1", "SARS-CoV-1 coronavirus: spherical olive-tan translucent envelope "
                   "with a crown of golden-yellow club-shaped spike proteins protruding "
                   "all around, slightly slimmer spikes than SARS-CoV-2"),
    ("hiv", "HIV virion: spherical olive-green fatty envelope studded with sparse "
            "small knob-like proteins, cut open to reveal a distinctive cone-shaped "
            "dark red capsid core inside holding RNA strands"),
    ("t4-phage", "bacteriophage T4: hexagonal protein head, contractile tail sheath, "
                 "baseplate and six thin leg-like tail fibres, scientific render"),
    ("tmv", "tobacco mosaic virus: straight rigid cylindrical rod, helical capsid of "
            "stacked round yellow-brown protein subunits, faint spiral RNA visible "
            "inside the hollow core"),
    ("ebola", "Ebola virus: long filamentous thread-like virion with a curved "
              "shepherd's-crook hook at one end, oily iridescent sheen, dense coiled "
              "ribonucleoprotein core visible inside the envelope"),
    ("ecoli", "Escherichia coli bacterium: translucent green rod-shaped cell with many "
              "wavy hair-like flagella and short fimbriae sprouting from its surface"),
    ("yeast", "yeast cell: oval translucent golden single-celled fungus with a smaller "
              "budding daughter cell attached, soft glowing membrane texture"),
    ("red-blood-cell", "red blood cell: smooth glossy deep-crimson biconcave disc, "
                       "seen from a slight three-quarter top angle, lighter dimple at center"),
    ("pollen", "pollen grain: single golden-yellow spherical grain covered in sharp "
               "spiky protrusions, detailed rugged exine surface texture"),
    ("amoeba", "amoeba: translucent grey-blue jelly-like single cell with flowing "
               "rounded pseudopods, visible darker nucleus and small vacuoles inside"),
]


def gen_raw(name, prompt):
    body = {"model": MODEL, "prompt": "%s. %s" % (prompt, STYLE),
            "size": "1024x1024", "n": 1, "response_format": "url"}
    data = json.dumps(body).encode("utf-8")
    for attempt in range(3):
        try:
            req = urllib.request.Request(API, data=data,
                                         headers={"Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=240) as r:
                resp = json.loads(r.read().decode("utf-8"))
            url = (resp.get("data") or [{}])[0].get("url")
            if not url:
                raise RuntimeError("no image url in response")
            with urllib.request.urlopen(url, timeout=240) as r:
                return r.read()
        except Exception as e:
            if attempt == 2:
                raise RuntimeError("%s: %s" % (name, e))
            time.sleep(2 + attempt * 4)


def cutout(raw_bytes):
    """Black-background render -> centered 512x512 RGBA mask."""
    im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    a = np.asarray(im, dtype=np.float32)
    H, W = a.shape[:2]
    a[int(H * 0.84):, int(W * 0.85):] = 0          # strip bottom-right watermark
    lum = a.max(axis=2)
    lo, hi = 14.0, 70.0
    fg = np.clip((lum - lo) / (hi - lo), 0, 1)
    mask = fg > 0.25
    lab, n = ndimage.label(mask)
    if n:
        sizes = ndimage.sum(mask, lab, range(1, n + 1))
        core = (lab == int(np.argmax(sizes)) + 1)
        keep = ndimage.binary_dilation(core, iterations=3)
        fg = np.where(keep, fg, 0.0)
    fg = ndimage.gaussian_filter(fg, 1.0)
    ys, xs = np.where(fg > 0.15)
    if len(xs) == 0:
        raise RuntimeError("empty foreground")
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    crop_rgb, crop_fg = a[y0:y1 + 1, x0:x1 + 1], fg[y0:y1 + 1, x0:x1 + 1]
    scale = (SIZE * 0.92) / max(crop_fg.shape[0], crop_fg.shape[1])
    nw, nh = max(1, round(crop_fg.shape[1] * scale)), max(1, round(crop_fg.shape[0] * scale))
    m = Image.fromarray((crop_fg * 255).astype(np.uint8), "L").resize((nw, nh), Image.Resampling.LANCZOS)
    c = Image.fromarray(crop_rgb.astype(np.uint8), "RGB").resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (SIZE, SIZE), (255, 255, 255, 0))
    ca, cc = Image.new("L", (SIZE, SIZE), 0), Image.new("RGB", (SIZE, SIZE), (255, 255, 255))
    ox, oy = (SIZE - nw) // 2, (SIZE - nh) // 2
    ca.paste(m, (ox, oy)); cc.paste(c, (ox, oy))
    canvas.paste(cc, (0, 0)); canvas.putalpha(ca)
    rgba = np.asarray(canvas).copy()
    rgba[rgba[:, :, 3] < 4, :3] = 255              # prefill transparent RGB
    return Image.fromarray(rgba, "RGBA")


def run(name, prompt):
    cache = os.path.join(CACHE, name + ".png")
    if os.path.exists(cache):
        raw = open(cache, "rb").read()
    else:
        raw = gen_raw(name, prompt)
        with open(cache, "wb") as f:
            f.write(raw)
    cutout(raw).save(os.path.join(OUT, "shape_%s.png" % name), optimize=True)
    print("shape_%s.png OK" % name)


if __name__ == "__main__":
    os.makedirs(CACHE, exist_ok=True)
    todo = [(n, p) for n, p in OBJECTS if not sys.argv[1:] or n in sys.argv[1:]]
    with cf.ThreadPoolExecutor(6) as ex:
        futs = {ex.submit(run, n, p): n for n, p in todo}
        for f in cf.as_completed(futs):
            try:
                f.result()
            except Exception as e:
                print("FAIL", futs[f], e)
