"""
Regenerate the hero-face assets from a portrait photo (OPTIONAL - the assets are already in the repo).

    pip install opencv-python numpy
    python scripts/generate-face-assets.py assets-source/shivam-original-photo.jpg public/models/face

Outputs (in the output folder):
    face-color.webp   RGBA cut-out portrait (background removed)
    face-depth.png    greyscale depth map (white = closer)
    face-meta.json    aspect ratio + eye positions

NOTE: the depth map is a hand-tuned, procedural estimate for THIS photo framing
(head dome + nose/brows/cheeks/lips/ears). If you use a different photo, adjust the
FACE_* coordinates below (pixel positions in the source photo) or replace face-depth.png
with a depth map from a depth-estimation tool.
"""
import json, os, sys
import cv2
import numpy as np

src_path, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)
im = cv2.imread(src_path)
H, W = im.shape[:2]

# ---- pixel positions in the source photo (tuned for the supplied portrait) ----
FACE_CX, FACE_CY = 545, 470
L_EYE, R_EYE, MOUTH = (450, 408), (632, 402), (550, 575)

# ---- 1. background removal (studio-blue backdrop) ----
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
h, s, v = [hsv[..., i].astype(int) for i in range(3)]
bg = ((s > 100) & (h >= 100) & (h <= 122) & (v > 62)).astype(np.uint8)
bg = cv2.morphologyEx(bg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
mask = np.full((H, W), cv2.GC_PR_FGD, np.uint8)
mask[bg > 0] = cv2.GC_PR_BGD
mask[cv2.erode(bg, np.ones((9, 9), np.uint8)) > 0] = cv2.GC_BGD
cv2.ellipse(mask, (FACE_CX, FACE_CY), (150, 200), 0, 0, 360, cv2.GC_FGD, -1)
cv2.rectangle(mask, (380, 760), (760, H), cv2.GC_FGD, -1)
cv2.grabCut(im, mask, None, np.zeros((1, 65)), np.zeros((1, 65)), 5, cv2.GC_INIT_WITH_MASK)
fg = ((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(fg)
fg = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(1 - fg)
for i in range(1, n):
    x, y, w, hh, _a = st[i]
    if x > 0 and y > 0 and x + w < W and y + hh < H:
        fg[lab == i] = 1
fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
a = cv2.GaussianBlur(fg.astype(np.float32), (0, 0), 1.6)
a = np.clip((a - 0.25) / 0.5, 0, 1)
a = cv2.erode(a, np.ones((3, 3), np.uint8))

col = im.copy()
edge = (a < 0.98) & (a > 0.0)
col[..., 0] = np.where(edge, np.minimum(col[..., 0], col[..., 1] + 10), col[..., 0]).astype(np.uint8)  # de-blue edges
tw, th = 864, 1163
rgba = np.dstack([cv2.resize(col, (tw, th), interpolation=cv2.INTER_AREA),
                  (cv2.resize(a, (tw, th), interpolation=cv2.INTER_AREA) * 255).astype(np.uint8)])
cv2.imwrite(os.path.join(out_dir, "face-color.webp"), rgba, [cv2.IMWRITE_WEBP_QUALITY, 88])

# ---- 2. procedural depth map ----
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def g(cx, cy, sx, sy, amp):
    return amp * np.exp(-(((xx - cx) / sx) ** 2 + ((yy - cy) / sy) ** 2) / 2)
r = ((xx - 545) / 245) ** 2 + ((yy - 440) / 335) ** 2
d = np.sqrt(np.clip(1 - r, 0, 1)) * 0.62
d += g(545, 495, 36, 72, .30) + g(545, 525, 60, 26, .10)            # nose
d += g(455, 372, 70, 16, .10) + g(635, 368, 70, 16, .10)             # brow
d += g(440, 525, 60, 60, .10) + g(650, 520, 60, 60, .10)             # cheeks
d += g(550, 578, 62, 22, .10) + g(545, 680, 60, 32, .08)             # lips, chin
d -= g(*L_EYE, 38, 22, .07) + g(*R_EYE, 38, 22, .07)                 # eye sockets
d += g(338, 500, 30, 55, .30) + g(755, 492, 30, 55, .30)             # ears
body = np.where(a > 0.1, np.clip((yy - 700) / 500, 0, 1) * 0.12 + 0.14 + g(545, 790, 125, 120, .40), 0)
d = np.maximum(d, body) * (a > 0.05)
d = cv2.GaussianBlur(d, (0, 0), 9)
d = np.clip(d / d.max(), 0, 1)
cv2.imwrite(os.path.join(out_dir, "face-depth.png"),
            cv2.resize((d * 255).astype(np.uint8), (432, 582), interpolation=cv2.INTER_AREA))

# ---- 3. meta ----
json.dump({"aspect": W / H, "leftEye": [L_EYE[0] / W, L_EYE[1] / H], "rightEye": [R_EYE[0] / W, R_EYE[1] / H],
           "faceCenter": [FACE_CX / W, FACE_CY / H], "mouth": [MOUTH[0] / W, MOUTH[1] / H]},
          open(os.path.join(out_dir, "face-meta.json"), "w"), indent=2)
print("done ->", out_dir)
