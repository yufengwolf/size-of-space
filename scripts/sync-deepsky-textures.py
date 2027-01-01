"""Sync real NASA/ESA deep-sky imagery from the 星野天体数据库 (astro-blog).

Usage: python scripts/sync-deepsky-textures.py [--write]

Reads ../astro-blog/docs/data/astro.json and copies only verified photographic
entries (image_source == 'nasa', excluding artist concepts / programmatic art)
into public/textures/deepsky_<id>.webp, plus a credit map for the info panel.
"""
import json
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB = os.path.join(ROOT, '..', 'astro-blog', 'docs', 'data', 'astro.json')
OUT = os.path.join(ROOT, 'public', 'textures')
CREDITS = os.path.join(ROOT, 'src', 'data', 'deepsky-credits.ts')

# size-of-space id -> astro-blog id (only where names differ)
ALIAS = {
    'andromeda': 'm31',
    'catseye': 'm57',
    'ring': 'm57',          # same Hubble Ring Nebula photo; keep only one below
    'pillars': 'm16',       # Eagle Nebula panorama (Pillars of Creation)
    'eagle': 'm16',
    'crab': 'm1',
    'orion': 'm42',
    'omegacen': 'omega_cen',
    'milkyway': 'milky_way',  # artist concept -> excluded by filter
    'localgroup': 'local_group',
    'virgo': 'virgo_cluster',
}
# Duplicate astro ids: assign to the more specific/prominent entry only
SKIP = {'ring', 'eagle'}

# Additional NASA/ESA plates from docs/assets/backgrounds/ (center-cropped to 600x600)
EXTRA = {
    'milkyway': ('backgrounds/galaxy-milky_way.webp', 'NASA/JPL-Caltech · 银河系结构艺术家概念图（非实拍）'),
    'universe': ('backgrounds/deepsky-observable_universe.webp', 'ESA/NASA · Planck 卫星宇宙微波背景全天图（CMB）'),
}


def load_sos_deep_ids():
    ids = []
    for fn in ('objects.ts', 'objects-extra.ts'):
        s = open(os.path.join(ROOT, 'src', 'data', fn), encoding='utf-8').read()
        for oid, kind in re.findall(r"id: '([^']+)', d: [^,]+, kind: '([^']+)'", s):
            if kind in ('nebula', 'galaxy', 'cluster', 'group', 'web', 'shell', 'bubble', 'cmb', 'deepsky'):
                ids.append(oid)
    return ids


def main():
    write = '--write' in sys.argv
    db = json.load(open(DB, encoding='utf-8'))['objects']
    by_id = {o['id']: o for o in db}
    rows = []
    for oid in load_sos_deep_ids():
        if oid in SKIP:
            continue
        aid = ALIAS.get(oid, oid)
        o = by_id.get(aid)
        if not o or not o.get('image'):
            continue
        if o.get('image_source') != 'nasa':
            continue
        credit = o.get('image_credit', '')
        if '概念图' in credit or '非实拍' in credit or '艺术' in credit:
            continue
        src = os.path.join(ROOT, '..', 'astro-blog', 'docs', o['image'])
        if not os.path.exists(src):
            print('MISSING FILE', aid, src)
            continue
        rows.append((oid, aid, o['image'], credit, src))
    for oid, (rel, credit) in EXTRA.items():
        if any(r[0] == oid for r in rows):
            continue
        src = os.path.join(ROOT, '..', 'astro-blog', 'docs', 'assets', rel)
        if not os.path.exists(src):
            print('MISSING EXTRA FILE', oid, src)
            continue
        rows.append((oid, oid, rel, credit, src))
    for oid, aid, img, credit, src in rows:
        print(f'{oid:16s} <- {aid:16s} {img:34s} {credit}')
    print('TOTAL', len(rows), 'photographic deep-sky images')
    if not write:
        return
    credit_map = {}
    for oid, aid, img, credit, src in rows:
        dst = os.path.join(OUT, f'deepsky_{oid}.webp')
        if oid in EXTRA:
            import numpy as np
            from PIL import Image
            im = Image.open(src).convert('RGBA')
            w, h = im.size
            s = min(w, h)
            im = im.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2))
            im = im.resize((600, 600), Image.Resampling.LANCZOS)
            if oid == 'milkyway':
                # Suppress the concept plate's grey square haze so edges dissolve into the starfield
                a = np.asarray(im).astype(np.float32)
                lum = a[..., :3].max(axis=2)
                k = np.clip((lum - 14) / 46, 0, 1) ** 1.4
                a[..., :3] *= k[..., None]
                a[..., 3] *= k
                im = Image.fromarray(a.astype(np.uint8), 'RGBA')
            im.save(dst, optimize=True)
        else:
            shutil.copyfile(src, dst)
        credit_map[oid] = credit
    with open(CREDITS, 'w', encoding='utf-8', newline='\n') as f:
        f.write('// NASA/ESA deep-sky image credits, synced from 星野天体数据库 (astro-blog).\n')
        f.write('export const DEEPSKY_CREDITS: Record<string, string> = {\n')
        for oid in sorted(credit_map):
            f.write(f"  {json.dumps(oid)}: {json.dumps(credit_map[oid], ensure_ascii=False)},\n")
        f.write('};\n')
    print('WROTE', len(rows), 'textures +', CREDITS)
    if '--apply' in sys.argv:
        apply_catalogue({oid for oid, *_ in rows})


def apply_catalogue(ids):
    """Point each photographic deep-sky entry at its tex and the deepsky shader."""
    for fn in ('objects.ts', 'objects-extra.ts'):
        path = os.path.join(ROOT, 'src', 'data', fn)
        lines = open(path, encoding='utf-8').read().split('\n')
        changed = 0
        for i, line in enumerate(lines):
            m = re.match(r"    id: '([^']+)', d: [^,]+, kind: '(\w+)'", line)
            if not m or m.group(1) not in ids:
                continue
            oid = m.group(1)
            lines[i] = line.replace(f"kind: '{m.group(2)}'", "kind: 'deepsky'", 1)
            for j in range(i + 1, min(i + 5, len(lines))):
                if lines[j].startswith('    look: {'):
                    entry = f"tex: ['deepsky_{oid}.webp']"
                    if 'tex:' in lines[j]:
                        lines[j] = re.sub(r"tex: \[[^\]]*\]", entry, lines[j])
                    else:
                        lines[j] = lines[j].rstrip()
                        assert lines[j].endswith('},'), (oid, lines[j])
                        lines[j] = lines[j][:-2].rstrip() + ', ' + entry + ' },'
                    break
            changed += 1
        open(path, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines))
        print('APPLIED', fn, changed)


if __name__ == '__main__':
    main()
