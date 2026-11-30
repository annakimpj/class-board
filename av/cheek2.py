# 새 볼터치 (2026-12-01): raw_user/cheek-sheet-2.png(선생님이 그린 8개, 2열×4줄, 투명 바탕의 분홍) → cheek-N.png 모양(알파만, 색은 avatar.js가 칠함)
# 그림 둘레의 옅은 네모 자국은 바닥값을 빼고 가장자리로 갈수록 부드럽게 0이 되게. 반짝이(흰색)는 cheek-N-f.png로 따로 (색 그대로)
# cheek.py를 다시 돌리면 이 번호들이 옛 그림으로 덮이니, 그 뒤에 이것도 다시 돌려요.  python cheek2.py   (av 폴더에서)
import numpy as np
from PIL import Image
from scipy import ndimage
W, H, LC, RC, CY = 258, 386, 92, 166, 191
FLOOR = 14  # 이 아래 알파(네모 자국)는 버림
src = np.array(Image.open('raw_user/cheek-sheet-2.png').convert('RGBA')).astype(float)
ROWS, COLS = [(0, 290), (290, 580), (580, 870), (870, 1160)], [(0, 552), (552, 1104)]
OUT = {1: (0, 0), 2: (1, 0), 3: (2, 0), 4: (2, 1), 6: (1, 0), 7: (3, 1), 8: (0, 1), 9: (1, 1), 10: (3, 0)}  # 볼터치 번호: (줄, 열)
SPARK = {10}
ARCH, ARCH_UP = {2, 6}, 12  # 이어진 볼터치: 코 쪽으로 12px 위로
def cell(r, c):
  (y0, y1), (x0, x1) = ROWS[r], COLS[c]; a = src[y0:y1, x0:x1]; A = a[..., 3]
  ys, xs = np.nonzero(A > 30); cy = (ys.min() + ys.max()) / 2; cx = (xs.min() + xs.max()) / 2
  white = np.clip((a[..., 1] - 170) / 85, 0, 1) * (A / 255)  # 초록이 높으면 흰색(반짝이). 분홍은 G≈124
  m = np.clip((A - FLOOR) / (A.max() - FLOOR), 0, 1) * A.max() / 255  # 가장 진한 곳은 그대로, 바닥은 0
  m = ndimage.gaussian_filter(m, 2)  # 잘린 가장자리 부드럽게
  yy, xx = np.mgrid[0:A.shape[0], 0:A.shape[1]]
  edge = np.minimum.reduce([yy, A.shape[0] - 1 - yy, xx, A.shape[1] - 1 - xx]) / 40
  win = np.clip(edge, 0, 1) ** 2 * (3 - 2 * np.clip(edge, 0, 1))  # 칸 테두리 40px 안에서 부드럽게 0
  return m * win, white * win, cy, cx
FACE = ndimage.binary_erosion(np.array(Image.open('base-0.png'))[..., 3] > 128, iterations=2)  # 얼굴 밖(머리카락·배경)으로 번지지 않게
FACE = ndimage.gaussian_filter(FACE.astype(float), 1)
s = (RC - LC) / 161  # 원본 두 볼 사이 161px → 아바타 74px
for n, (r, c) in OUT.items():
  m, wh, cy, cx = cell(r, c)
  def place(v):
    im = Image.fromarray((np.clip(v, 0, 1) * 255).astype(np.uint8), 'L')
    w, h = round(im.width * s), round(im.height * s); im = im.resize((w, h), Image.LANCZOS)
    out = Image.new('L', (W, H), 0); out.paste(im, (round((LC + RC) / 2 - cx * s), round(CY - cy * s)))
    return Image.fromarray((np.array(out) * FACE).astype(np.uint8), 'L')
  pm = place(m)
  if n in ARCH:  # 콧잔등을 지나는 띠: 가운데(코)로 갈수록 위로 휘게
    v = np.array(pm).astype(float); w = (RC - LC) / 2
    for x in range(W):
      t = abs(x - (LC + RC) / 2) / w
      if t < 1: v[:, x] = ndimage.shift(v[:, x], -ARCH_UP * np.cos(t * np.pi / 2) ** 2, order=1)
    pm = Image.fromarray(np.clip(v, 0, 255).astype(np.uint8), 'L')
  sh = Image.new('RGBA', (W, H), (255, 255, 255, 0)); sh.putalpha(pm); sh.save(f'cheek-{n}.png', optimize=True)
  if n in SPARK:
    f = Image.new('RGBA', (W, H), (255, 255, 255, 0)); f.putalpha(place(np.clip(wh * 1.6, 0, 1))); f.save(f'cheek-{n}-f.png', optimize=True)
  print(n, 'ok')
