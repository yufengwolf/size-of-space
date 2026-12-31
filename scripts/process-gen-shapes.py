"""Post-process AI-generated cutouts into the 512x512 RGBA masks used by the
`silhouette` GLSL shader.

Usage: python scripts/process-gen-shapes.py
Reads .tmp-gen/<name>.png, writes public/textures/shape_<name>.png.
"""
import glob
import os
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(__file__), '..')
SRC = os.path.join(ROOT, '.tmp-gen')
OUT = os.path.join(ROOT, 'public', 'textures')
SIZE = 512


def key_out(im):
    arr = np.asarray(im.convert('RGBA'), dtype=np.float32)
    rgb, alpha = arr[:, :, :3], arr[:, :, 3]
    h, w = alpha.shape
    # sample border pixels that are actually opaque
    border = np.concatenate([rgb[:8].reshape(-1, 3), rgb[-8:].reshape(-1, 3),
                             rgb[:, :8].reshape(-1, 3), rgb[:, -8:].reshape(-1, 3)])
    ba = np.concatenate([alpha[:8].ravel(), alpha[-8:].ravel(),
                         alpha[:, :8].ravel(), alpha[:, -8:].ravel()])
    opaque = border[ba > 200]
    bg = np.median(opaque, axis=0) if len(opaque) > 20 else np.array([255., 255., 255.])

    dist = np.linalg.norm(rgb - bg, axis=2)
    # cyan spill / chroma-key halo from the generator
    cyan = (rgb[:, :, 1] > rgb[:, :, 0] + 35) & (rgb[:, :, 2] > rgb[:, :, 0] + 35)
    dark_bg = bg.mean() < 60

    if dark_bg:
        # generator already produced a transparent background; keep its alpha
        fg = alpha / 255.0
        fg[cyan & (dist < 120)] = 0
    else:
        lo, hi = 34.0, 95.0
        fg = np.clip((dist - lo) / (hi - lo), 0, 1)
        fg[cyan] = 0
        # suppress near-white fringe on white backgrounds
        if bg.mean() > 220:
            fg *= np.clip((250.0 - rgb.min(axis=2)) / 40.0, 0, 1)
        fg *= alpha / 255.0

    mask = fg > 0.35
    # keep largest connected component (+ tiny bridge dilation) to drop frame lines & specks
    lab, n = ndimage.label(mask)
    if n:
        sizes = ndimage.sum(mask, lab, range(1, n + 1))
        keep = int(np.argmax(sizes)) + 1
        core = (lab == keep)
        near = ndimage.binary_dilation(core, iterations=2)
        fg *= np.where(near, 1.0, 0.0)
    fg = ndimage.gaussian_filter(fg, 0.8)
    fg = np.clip(fg, 0, 1)
    return rgb, fg


def normalise(rgb, fg):
    ys, xs = np.where(fg > 0.15)
    if len(xs) == 0:
        raise ValueError('empty foreground')
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    crop_rgb = rgb[y0:y1 + 1, x0:x1 + 1]
    crop_fg = fg[y0:y1 + 1, x0:x1 + 1]
    scale = (SIZE * 0.92) / max(crop_fg.shape[0], crop_fg.shape[1])
    nh, nw = max(1, round(crop_fg.shape[0] * scale)), max(1, round(crop_fg.shape[1] * scale))
    m = Image.fromarray((crop_fg * 255).astype(np.uint8), 'L').resize((nw, nh), Image.Resampling.LANCZOS)
    c = Image.fromarray(crop_rgb.astype(np.uint8), 'RGB').resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new('RGBA', (SIZE, SIZE), (255, 255, 255, 0))
    ca = Image.new('L', (SIZE, SIZE), 0)
    cc = Image.new('RGB', (SIZE, SIZE), (255, 255, 255))
    ox, oy = (SIZE - nw) // 2, (SIZE - nh) // 2
    ca.paste(m, (ox, oy))
    cc.paste(c, (ox, oy))
    canvas.paste(cc, (0, 0))
    canvas.putalpha(ca)
    # prefill transparent RGB with white to avoid dark halos on linear filtering
    a = np.asarray(canvas.getchannel('A'))
    rgba = np.asarray(canvas).copy()
    rgba[a < 4, :3] = 255
    return Image.fromarray(rgba, 'RGBA')


NAMES = [
    't4phage', 'ant', 'ladybug', 'honeybee', 'butterfly', 'coin', 'mouse', 'hand',
    'human', 'whale', 'bus', 'boeing747', 'stadium', 'pyramid', 'eiffel',
    'empire', 'shanghai', 'burj',
]

if __name__ == '__main__':
    for name in NAMES:
        f = os.path.join(SRC, name + '.png')
        if not os.path.exists(f):
            print('missing:', f)
            continue
        rgb, fg = key_out(Image.open(f))
        out = normalise(rgb, fg)
        out.save(os.path.join(OUT, 'shape_%s.png' % name), optimize=True)
        print('shape_%s.png  coverage=%.1f%%' % (name, 100 * np.mean(np.asarray(out.getchannel('A')) > 20)))
