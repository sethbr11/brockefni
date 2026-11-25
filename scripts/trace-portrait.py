#!/usr/bin/env python3
"""
Trace a portrait photo into stacked watercolor layers for a Commonplace intro scene.

Usage (needs numpy + opencv-python-headless, e.g. in a throwaway venv):
    python scripts/trace-portrait.py <photo> [--preview out.png]

The photo is not committed; only the generated path data is:
    app/components/Commonplace/scenes/kit/portraits/frost.ts

How it works: the photo is downscaled, the subject is cut out (backdrop by colour distance for
the head, a hand-drawn polygon for the coat, which is as dark as the backdrop), and then split
into tonal bands. Warm pixels feed the skin washes, neutral pixels (hair, scarf) feed cool grey
washes, and the darkest local detail becomes an ink layer. Each band is warped by a smooth noise
field before tracing so the outlines come out ragged like a real wash. The brightest areas
(hair, brows, scarf whites) are left as unpainted paper.

The thresholds and polygon below are tuned for the Frost photo (1936 x 1293).
"""
import argparse
import os

import cv2
import numpy as np

W = 800  # working width

# the photo stops at the chest and at his left shoulder: pad it (edge pixels, softened) so the
# coat runs off the bottom of the stage instead of ending in a hard line
PAD_L = 140
PAD_B = 200

# subject below the head (coat + scarf), in working coords of the unpadded photo (x < 0 and
# y > 534 reach into the padding); the head is found by colour
BODY = [
    # his left shoulder rounds down and away instead of meeting the pad in a corner
    (-150, 734), (-148, 660), (-140, 610), (-124, 565), (-100, 526),
    (-70, 494), (-36, 470), (0, 452), (60, 418), (120, 392),
    (160, 360), (178, 300), (300, 240), (470, 240), (520, 380), (515, 420),
    (560, 440), (615, 472), (680, 560), (730, 734),
]

# stage placement: working-coord anchor (the nose line, top of the hair) -> stage point, scale
ANCHOR = (372 + PAD_L, 20)
STAGE = (800, 40)
K = 1.25

OUT = os.path.join(
    os.path.dirname(__file__),
    '..', 'app', 'components', 'Commonplace', 'scenes', 'kit', 'portraits', 'frost.ts',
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
    return ((x - ANCHOR[0]) * K + STAGE[0], (y - ANCHOR[1]) * K + STAGE[1])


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
    h_photo = im.shape[0]
    im = cv2.copyMakeBorder(im, 0, PAD_B, PAD_L, 0, cv2.BORDER_REPLICATE)
    h, w = im.shape[:2]
    photo = im[:h_photo].astype(np.float32)
    # a touch lighter than the tweed, so the coat simplifies into one wash as it leaves the photo
    coat = np.median(photo[460:, PAD_L:PAD_L + 150].reshape(-1, 3), axis=0) * 1.22
    # left pad: rows of the first column (backdrop above, coat below), softened and fading
    # sideways into the same coat tone, so the shoulder has no dark slab with a straight edge
    soft = cv2.GaussianBlur(im, (0, 0), sigmaX=9, sigmaY=3).astype(np.float32)
    nl = noise_field((h_photo, PAD_L), 12, 1.0, 4)
    tl = np.clip((PAD_L - np.arange(PAD_L))[None, :] / (PAD_L * 0.6) + 0.4 * nl, 0, 1)[..., None]
    im[:h_photo, :PAD_L] = (soft[:h_photo, :PAD_L] * (1 - tl) + coat * tl).clip(0, 255).astype(np.uint8)
    photo = im[:h_photo].astype(np.float32)
    # bottom pad: the photo's last rows, blurred sideways, fading into the plain coat tone
    last = cv2.GaussianBlur(photo[-6:].mean(axis=0, keepdims=True), (0, 0), sigmaX=20, sigmaY=0.1)[0]
    n = noise_field((PAD_B, w), 14, 1.0, 5)
    t = np.clip(np.arange(PAD_B)[:, None] / 120 + 0.45 * n, 0, 1)[..., None]
    grain = noise_field((PAD_B, w), 8, 3.0, 6)[..., None]
    im[h_photo:] = (last[None] * (1 - t) + coat * t + grain).clip(0, 255).astype(np.uint8)
    lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
    gray = cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (0, 0), 1.2).astype(np.float32)

    # --- subject mask -------------------------------------------------------------------------
    corners = np.concatenate(
        [lab[:40, PAD_L:PAD_L + 40].reshape(-1, 3), lab[:40, -40:].reshape(-1, 3)]
    )
    bg = np.median(corners, axis=0)
    dist = np.linalg.norm(cv2.GaussianBlur(lab, (0, 0), 3) - bg, axis=2)
    head = clean(((dist > 22) * 255).astype(np.uint8), 4000, 4)
    head[h_photo:, :] = 0
    head[:, :PAD_L] = 0
    body = np.zeros((h, w), np.uint8)
    cv2.fillPoly(body, [np.array([(x + PAD_L, y) for x, y in BODY], np.int32)], 255)
    subject = cv2.bitwise_or(head, body)
    subject = cv2.erode(subject, np.ones((3, 3), np.uint8))

    # the photo is dim: stretch the subject's tones and lift the mids (hair -> ~225, coat -> ~70)
    lo, hi = np.percentile(gray[subject > 0], [1, 99])
    gray = (np.clip((gray - lo) / (hi - lo), 0, 1) ** 0.6) * 255
    fine = cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (0, 0), 0.8).astype(np.float32)
    fine = (np.clip((fine - lo) / (hi - lo), 0, 1) ** 0.6) * 255

    chroma = np.hypot(lab[..., 1] - 128, lab[..., 2] - 128)
    chroma = cv2.GaussianBlur(chroma, (0, 0), 2)
    warm = chroma > 14
    local = cv2.GaussianBlur(fine, (0, 0), 5)
    head_only = cv2.erode(head, np.ones((7, 7), np.uint8)) > 0

    def band(cond):
        return (cond & (subject > 0)).astype(np.uint8) * 255

    layers = [
        # id, role, opacity, mask, warp seed, min area, eps
        ('wash', 'skin', 0.7, band(warm & (gray < 236)), 11, 60, 1.0),
        ('cool', 'snow-2', 0.8, band(~warm & (gray < 216)), 21, 60, 1.0),
        ('mid', 'skin-2', 0.5, band(warm & (gray < 168)), 31, 30, 0.9),
        ('cool-mid', 'metal-2', 0.45, band(~warm & (gray < 140)), 41, 30, 0.9),
        ('dark', 'skin-3', 0.75, band(gray < 102), 51, 30, 0.9),
        ('ink', 'ink', 0.8, band((head_only & (fine < local - 11) & (fine < 190)) | (gray < 52)), 61, 10, 0.85),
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

    # silhouette (head + coat), for knocking the background washes out behind the figure
    sil = clean(warp(subject, 71, 3.0), 400, 3)
    sil_d = trace(sil, 1.4)
    print(f'silhouette {len(sil_d) / 1024:6.1f} KB')

    # eyes: darkest point in a window around each pupil (working coords)
    eyes = []
    for ex, ey in ((318 + PAD_L, 243), (432 + PAD_L, 259)):
        win = gray[ey - 12:ey + 12, ex - 16:ex + 16]
        yy, xx = np.unravel_index(np.argmin(win), win.shape)
        eyes.append(to_stage(ex - 16 + xx, ey - 12 + yy))

    x0, y0 = to_stage(0, 0)
    x1, y1 = to_stage(w, h)
    face = to_stage(372 + PAD_L, 300)
    with open(OUT, 'w') as f:
        f.write('/* Generated by scripts/trace-portrait.py from a colour photo of Robert Frost. Do not edit. */\n')
        f.write("import type { ColorRole } from '../util'\n\n")
        f.write('export interface PortraitLayer {\n  id: string\n  role: ColorRole\n  opacity: number\n  d: string\n}\n\n')
        f.write('export const bounds = ' + f'[{x0:.0f}, {y0:.0f}, {x1:.0f}, {y1:.0f}] as const\n')
        f.write(f'export const face = [{face[0]:.0f}, {face[1]:.0f}] as const\n')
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
