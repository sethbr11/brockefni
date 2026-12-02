#!/usr/bin/env python3
"""
Trace a portrait photo into stacked watercolor layers for a Commonplace intro scene.

Usage (needs numpy + opencv-python-headless, e.g. in a throwaway venv):
    python scripts/trace-portrait.py <photo> [--preview out.png]

Only use public-domain photos. The current one is Ray Fisher's 1959 portrait of Robert Frost
(The Miami Herald; public domain in the US, published without a copyright notice):
    https://commons.wikimedia.org/wiki/File:Robert_Frost_by_Ray_Fisher.jpg

The photo is not committed; only the generated path data is:
    app/commonplace/scenes/kit/portraits/frost.ts

How it works: the photo is black and white and its white hair melts into a pale wall, so the
subject and its materials (hair, skin, cloth) are cut out with hand-drawn polygons. Each material's
tones are stretched on their own (half the face is in shadow) and split into bands: skin feeds the
warm washes, hair and cloth the cool grey ones, and the darkest local detail becomes an ink layer.
Each band is warped by a smooth noise field before tracing so the outlines come out ragged like a
real wash. The brightest areas (hair, shirt, the sunlit cheek) are left as unpainted paper.

The polygons and thresholds below are tuned for that photo (1928 x 1664).
"""
import argparse
import os

import cv2
import numpy as np

W = 800  # working width

# the photo crops the top of his hair and his far shoulder: pad it (edge pixels, softened) so the
# hair rounds off and the shoulder runs off the stage instead of ending in straight lines
PAD_T = 50
PAD_R = 130

# all polygons are in working coords of the unpadded photo (y < 0 and x > 800 reach into the pads)
HEAD = [
    (440, -22), (380, -38), (300, -36), (235, -24), (185, -4), (150, 24), (124, 52), (110, 88),
    (100, 122), (88, 152), (79, 192), (73, 232), (75, 288), (98, 312), (120, 350), (146, 386),
    (153, 402), (157, 426), (184, 456), (228, 474), (246, 512), (292, 552), (340, 582),
    (410, 616), (470, 640), (502, 600), (532, 560), (566, 500), (575, 470), (566, 420),
    (567, 372), (560, 330), (545, 285), (524, 245), (501, 210), (482, 160), (470, 110),
    (472, 60), (464, 8),
]
FACE = [
    (205, 396), (203, 300), (214, 222), (236, 156), (260, 108), (300, 97), (360, 103),
    (410, 124), (432, 150), (458, 152), (501, 210), (524, 245), (545, 285), (560, 330),
    (567, 372), (566, 420), (575, 470), (566, 500), (532, 560), (502, 600), (470, 640),
    (410, 616), (340, 582), (292, 552), (246, 512), (228, 474), (184, 456), (157, 426),
    (153, 402), (170, 396),
]
HAND = [
    (567, 372), (598, 342), (624, 313), (660, 307), (704, 307), (722, 312), (738, 292),
    (754, 290), (767, 300), (766, 312), (748, 350), (758, 386), (774, 418), (786, 444),
    (776, 458), (756, 459), (742, 452), (736, 466), (728, 492), (722, 520), (692, 550),
    (676, 572), (668, 602), (660, 650), (652, 692), (430, 692), (462, 646), (502, 600),
    (532, 560), (566, 500), (575, 470), (566, 420),
]
# the pen in his hand (and the gap of shadow under it): cloth-coloured, not skin
PEN = [(706, 350), (738, 292), (754, 290), (767, 300), (766, 312), (736, 362), (720, 372)]
CLOTH = [
    (246, 512), (236, 538), (170, 546), (130, 552), (113, 574), (108, 596), (60, 648),
    (26, 692), (430, 692), (480, 640), (410, 616), (340, 582), (292, 552),
]
SHOULDER = [
    (736, 466), (752, 440), (782, 429), (820, 432), (860, 452), (894, 490), (916, 560),
    (928, 692), (652, 692), (660, 650), (668, 602), (676, 572), (692, 550), (722, 520), (728, 492),
]

SHOULDER_TONE = 98  # grey level of the far shoulder in the pad

# stage placement: working-coord anchor -> stage point, scale
ANCHOR = (390, 0)
STAGE = (800, 16)
K = 0.9
EYES = ((341, 333), (467, 263))
FACE_CENTRE = (390, 330)

OUT = os.path.join(
    os.path.dirname(__file__),
    '..', 'app', 'commonplace', 'scenes', 'kit', 'portraits', 'frost.ts',
)


def noise_field(shape, scale, amp, seed):
    """Smooth 2-D noise (blurred white noise), normalised to +-amp."""
    rs = np.random.RandomState(seed)
    n = rs.randn(*shape).astype(np.float32)
    n = cv2.GaussianBlur(n, (0, 0), scale)
    n /= np.abs(n).max() + 1e-6
    return n * amp


def warp(mask, seed, amp=4.0, scale=9):
    h, w = mask.shape
    dx = noise_field((h, w), scale, amp, seed)
    dy = noise_field((h, w), scale, amp, seed + 1)
    xs, ys = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    return cv2.remap(mask, xs + dx, ys + dy, cv2.INTER_LINEAR, borderValue=0)


def clean(mask, min_area, close=2):
    m = (mask > 127).astype(np.uint8) * 255
    if close:
        k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (close * 2 + 1, close * 2 + 1))
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k)
        m = cv2.morphologyEx(m, cv2.MORPH_OPEN, k)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m, 8)
    out = np.zeros_like(m)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] >= min_area:
            out[lab == i] = 255
    # drop tiny holes too
    inv = 255 - out
    n, lab, stats, _ = cv2.connectedComponentsWithStats(inv, 8)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] < min_area:
            out[lab == i] = 255
    return out


def to_stage(x, y):
    return ((x - ANCHOR[0]) * K + STAGE[0], (y - PAD_T - ANCHOR[1]) * K + STAGE[1])


def fmt(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


def trace(mask, eps):
    """Contours -> one evenodd path, smoothed with midpoint quadratics."""
    cs, _ = cv2.findContours(mask, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
    parts = []
    for c in cs:
        c = cv2.approxPolyDP(c, eps, True).reshape(-1, 2).astype(float)
        if len(c) < 3:
            continue
        pts = [to_stage(x, y) for x, y in c]
        n = len(pts)
        mid = lambda a, b: ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        m0 = mid(pts[-1], pts[0])
        d = [f'M{fmt(m0[0])} {fmt(m0[1])}']
        for i in range(n):
            p = pts[i]
            m = mid(p, pts[(i + 1) % n])
            d.append(f'Q{fmt(p[0])} {fmt(p[1])} {fmt(m[0])} {fmt(m[1])}')
        parts.append(''.join(d) + 'Z')
    return ''.join(parts)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('photo')
    ap.add_argument('--preview')
    args = ap.parse_args()

    im = cv2.imread(args.photo)
    h0, w0 = im.shape[:2]
    im = cv2.resize(im, (W, round(h0 * W / w0)), interpolation=cv2.INTER_AREA)
    im = cv2.copyMakeBorder(im, PAD_T, 0, 0, PAD_R, cv2.BORDER_REPLICATE)
    h, w = im.shape[:2]
    # soften the pads along their edge, so replicated rows and columns don't show as streaks
    soft = cv2.GaussianBlur(im, (0, 0), 9)
    im[:PAD_T] = soft[:PAD_T]
    im[:, W:] = soft[:, W:]
    raw = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)

    # --- masks --------------------------------------------------------------------------------
    def poly(*shapes):
        m = np.zeros((h, w), np.uint8)
        for pts in shapes:
            cv2.fillPoly(m, [np.array([(x, y + PAD_T) for x, y in pts], np.int32)], 255)
        return m

    pen = poly(PEN) > 0
    # ragged hairline: hair strands cross onto the forehead and temple
    face = warp(poly(FACE), 81, 16, 5)
    face = cv2.bitwise_and(face, cv2.bitwise_or(poly(HEAD), poly(HAND)))
    skin = ((face > 127) | (poly(HAND) > 0)) & ~pen
    cloth = ((poly(CLOTH, SHOULDER) > 0) & ~skin) | pen
    subject = poly(HEAD, FACE, HAND, PEN, CLOTH, SHOULDER)
    hair = (subject > 0) & ~skin & ~cloth

    # the far shoulder is half outside the photo: calm it into one soft wash, pads included
    sh = cv2.GaussianBlur(poly(SHOULDER), (0, 0), 3).astype(np.float32) / 255 * (~skin & ~pen)
    soft_raw = cv2.GaussianBlur(raw, (0, 0), 12).astype(np.float32)
    grain = noise_field((h, w), 22, 26, 5)
    tone = np.where(np.arange(w)[None, :] < W, 0.3 * np.minimum(soft_raw, 130), 0.3 * SHOULDER_TONE)
    tone = cv2.GaussianBlur(tone.astype(np.float32), (0, 0), 10) + 0.7 * SHOULDER_TONE + grain
    raw = (raw * (1 - sh) + tone * sh).clip(0, 255).astype(np.uint8)

    # stretch each material's tones on its own, lifting the mids of the shadowed face
    def stretch(src):
        out = np.full((h, w), 255, np.float32)
        for m, gamma in ((skin, 0.62), (hair, 0.6), (cloth, 0.8)):
            lo, hi = np.percentile(src[m], [1, 98])
            out[m] = ((np.clip((src - lo) / (hi - lo), 0, 1) ** gamma) * 255)[m]
        return out

    # blur inside the photo first, so the tones follow the forms and not the film grain
    gray = stretch(cv2.GaussianBlur(raw, (0, 0), 2.0).astype(np.float32))
    fine = stretch(cv2.GaussianBlur(raw, (0, 0), 1.0).astype(np.float32))
    local = cv2.GaussianBlur(fine, (0, 0), 6)
    # half the face is in shadow: even out the large-scale light so the features keep their modelling
    broad = cv2.GaussianBlur(np.where(skin, gray, np.median(gray[skin])).astype(np.float32), (0, 0), 55)
    gray = np.where(skin, gray - 0.5 * (broad - np.median(broad[skin])), gray)
    # fine light strands (the brows, hair across the forehead) stay bare paper
    strands = cv2.GaussianBlur(stretch(cv2.GaussianBlur(raw, (0, 0), 1.2).astype(np.float32)), (0, 0), 0.6)
    lift = skin & (strands > cv2.GaussianBlur(strands, (0, 0), 7) + 24)
    inner = cv2.erode(subject, np.ones((15, 15), np.uint8)) > 0

    def band(cond):
        return (cond & (subject > 0)).astype(np.uint8) * 255

    layers = [
        # id, role, opacity, mask, warp seed, min area, eps
        ('wash', 'skin', 0.7, band(skin & ~lift & (gray < 226)), 11, 60, 1.0),
        ('cool', 'snow-2', 0.8, band(~skin & (gray < 190)), 21, 60, 1.0),
        ('mid', 'skin-2', 0.5, band(skin & ~lift & (gray < 132)), 31, 40, 0.9),
        ('cool-mid', 'metal-2', 0.45, band(~skin & (gray < 120)), 41, 40, 0.9),
        ('dark', 'skin-3', 0.75, band((skin & ~lift & (gray < 76)) | (cloth & (sh < 0.5) & (gray < 52))), 51, 40, 0.9),
        ('ink', 'ink', 0.8, band(
            (inner & ~hair & (fine < local - 16) & (fine < 150))
            | (inner & hair & (fine < local - 30)) | (skin & (gray < 40)) | (cloth & (gray < 24))
        ), 61, 26, 0.9),
    ]

    out_layers = []
    preview = np.full((h, w, 3), (205, 234, 246), np.float32) / 255  # paper (BGR)
    tint = {
        'skin': (155, 196, 241), 'snow-2': (230, 222, 211), 'skin-2': (114, 158, 217),
        'metal-2': (137, 125, 111), 'skin-3': (58, 90, 143), 'ink': (27, 32, 42),
    }
    for lid, role, op, m, seed, area, eps in layers:
        amp = 2.0 if lid == 'ink' else 3.5
        m = clean(warp(m, seed, amp), area, 1 if lid == 'ink' else 2)
        d = trace(m, eps)
        out_layers.append((lid, role, op, d))
        a = (m > 0)[..., None] * op
        col = np.array(tint[role], np.float32) / 255
        preview = preview * (1 - a + a * col)
        print(f'{lid:9s} {len(d) / 1024:6.1f} KB')

    # silhouette (the whole figure), for knocking the background washes out behind the figure
    sil = clean(warp(subject, 71, 3.0), 400, 3)
    sil_d = trace(sil, 1.4)
    print(f'silhouette {len(sil_d) / 1024:6.1f} KB')

    eyes = [to_stage(x, y + PAD_T) for x, y in EYES]
    x0, y0 = to_stage(0, 0)
    x1, y1 = to_stage(w, h)
    centre = to_stage(FACE_CENTRE[0], FACE_CENTRE[1] + PAD_T)
    with open(OUT, 'w') as f:
        f.write('/* Generated by scripts/trace-portrait.py from Ray Fisher\'s 1959 photo of Robert Frost (public domain in the US). Do not edit. */\n')
        f.write("import type { ColorRole } from '../util'\n\n")
        f.write('export interface PortraitLayer {\n  id: string\n  role: ColorRole\n  opacity: number\n  d: string\n}\n\n')
        f.write('export const bounds = ' + f'[{x0:.0f}, {y0:.0f}, {x1:.0f}, {y1:.0f}] as const\n')
        f.write(f'export const face = [{centre[0]:.0f}, {centre[1]:.0f}] as const\n')
        f.write('export const eyes = [' + ', '.join(f'[{x:.0f}, {y:.0f}]' for x, y in eyes) + '] as const\n\n')
        f.write(f"export const silhouette = '{sil_d}'\n\n")
        f.write('export const layers: PortraitLayer[] = [\n')
        for lid, role, op, d in out_layers:
            f.write(f"  {{ id: '{lid}', role: '{role}', opacity: {op}, d: '{d}' }},\n")
        f.write(']\n')
    print('wrote', os.path.normpath(OUT), f'{os.path.getsize(OUT) / 1024:.1f} KB', 'eyes', eyes)

    if args.preview:
        side = np.concatenate([im.astype(np.float32), preview * 255], axis=1)
        cv2.imwrite(args.preview, side.clip(0, 255).astype(np.uint8))


if __name__ == '__main__':
    main()
