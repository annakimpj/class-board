# 눈 시트 2 (2026-11-30, 세로로 눈 한 쌍씩: raw_user/face-sheet-2.jpg 9줄, face-sheet-3.jpg 10줄)
# 바탕은 연분홍(252,244,242), 흰자는 순백이라 색으로 가름 → 흰자·연보라 그늘을 그린 그대로 씀. 눈 밑 볼터치 점(옅은 분홍)은 뺌
# 자리 두 가지: 'photo' = 선생님이 얼굴 10개에 놓은 비율(눈 폭 0.30·미간 0.215·눈 가운데 높이 73.5%, 머리 폭 기준)
#              'rule'  = 지금 규칙 (눈 폭 42px, 미간 = 폭×0.8, 눈 모양 가운데 높이 168.5)
import numpy as np
from PIL import Image
from scipy import ndimage
BG = np.array([252, 244, 242]); HEAD_W, HEAD_TOP, HEAD_BOT, AXIS = 150, 65, 210, 128  # 우리 머리(귀 빼고): 폭·정수리·턱·가운데 (1배)
PICK = [('face-sheet-2.jpg', 9, 0, '반짝 큰 눈2'), ('face-sheet-2.jpg', 9, 1, '별빛 눈2'), ('face-sheet-2.jpg', 9, 3, '반짝 십자 눈'), ('face-sheet-2.jpg', 9, 4, '감은 눈2'),
        ('face-sheet-2.jpg', 9, 5, '눈물 맺힌 눈'), ('face-sheet-2.jpg', 9, 6, '맑은 눈'), ('face-sheet-2.jpg', 9, 7, '나른한 눈'), ('face-sheet-2.jpg', 9, 8, '졸린 맑은 눈'),
        ('face-sheet-3.jpg', 10, 4, '하트 반짝 눈'), ('face-sheet-3.jpg', 10, 9, '꺄 눈2')]
def halves(path, rows, r):  # 한 줄(눈 한 쌍) → 왼·오 반쪽 RGBA (바탕 지움)
  a = np.array(Image.open('raw_user/' + path).convert('RGB')).astype(int); H, W = a.shape[:2]
  full = (np.abs(a - BG).max(-1) >= 14).any(1); ys = np.nonzero(full)[0]  # 줄 나누기: 가장 넓은 빈 띠 (줄 수-1)개의 가운데
  gaps = sorted(zip(ys[:-1], ys[1:]), key=lambda g: g[0] - g[1])[:rows - 1]; cuts = [0] + sorted((y0 + y1) // 2 for y0, y1 in gaps) + [H]
  t = a[cuts[r]:cuts[r + 1]]
  bgm = np.abs(t - BG).max(-1) < 9
  lab, _ = ndimage.label(bgm); edge = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]); out = np.isin(lab, edge) & (lab > 0)
  out |= ndimage.binary_dilation(out, iterations=1) & (np.abs(t - BG).max(-1) < 22)  # 가장자리 번짐
  rgba = np.dstack([t, np.where(out, 0, 255)]).astype(np.uint8)
  op = rgba[..., 3] > 0; lab, n = ndimage.label(op)
  for i in range(1, n + 1):  # 옅은 분홍 볼터치 점은 뺌 (작고 분홍)
    m = lab == i; p = t[m]
    if m.sum() < 120 and p[:, 0].mean() > 200 and p[:, 0].mean() - p[:, 2].mean() > 20: rgba[m, 3] = 0
  mid = W // 2; return rgba[:, :mid], rgba[:, mid:]
def body_box(a):  # 눈 모양 상자 (눈물·눈썹 빼고): 큰 덩어리 중 가장 아래
  t = a[..., :3].astype(int); blue = (a[..., 3] > 60) & (t[..., 2] > t[..., 0] + 8)
  op = (a[..., 3] > 100) & ~ndimage.binary_dilation(blue, iterations=2); lab, n = ndimage.label(op)
  sz = ndimage.sum(op, lab, range(1, n + 1)); cy = ndimage.mean(np.indices(op.shape)[0], lab, range(1, n + 1))
  i = max([i for i in range(n) if sz[i] >= sz.max() * .35], key=lambda i: cy[i]); ys, xs = np.nonzero(lab == i + 1)
  return xs.min(), xs.max(), ys.min(), ys.max()
NO_BROW_LIFT = {'꺄 눈2'}  # > < 모양이 두 획이라 윗획이 눈썹으로 잡힘 → 눈썹은 그대로
BROW_UP = 0  # (눈 위 가는 선은 눈썹이 아니라 쌍꺼풀 → 그대로. 눈썹은 add_brows로 새로 그림)
def lift_brows(h, b, dy):  # 눈 모양 위쪽에 따로 떨어진 덩어리(눈썹)만 dy(그림 px)만큼 위로
  h = h.copy(); op = h[..., 3] > 30; lab, n = ndimage.label(op); out = h.copy()
  bh = b[3] - b[2] + 1; brows = []
  for i in range(1, n + 1):
    ys, xs = np.nonzero(lab == i); hh, ww = np.ptp(ys) + 1, np.ptp(xs) + 1
    if ys.max() < b[2] - .15 * bh and hh < ww * .4 and hh < bh * .4: brows.append((ys, xs))  # 눈 위에 떨어진 가늘고 가로로 긴 것만 = 눈썹
  for ys, xs in brows: out[ys, xs] = 0
  for ys, xs in brows: out[np.clip(ys - dy, 0, h.shape[0] - 1), xs] = h[ys, xs]
  return out
def place(L, R, mode, brow_up=None):
  bl, br = body_box(L), body_box(R); w0 = max(bl[1] - bl[0], br[1] - br[0]) + 1
  if mode == 'photo': ew, gap, cy = .30 * HEAD_W, .215 * HEAD_W, HEAD_TOP + .735 * (HEAD_BOT - HEAD_TOP)
  else: ew = 42; gap = min(33, max(24, .8 * ew)); cy = 168.5
  sc = ew / w0; out = Image.new('RGBA', (258, 386)); up = round((BROW_UP if brow_up is None else brow_up) / sc)
  for side, h, b in (('L', L, bl), ('R', R, br)):
    im = Image.fromarray(lift_brows(h, b, up) if up else h); im = im.resize((max(1, round(im.width * sc)), max(1, round(im.height * sc))), Image.LANCZOS)
    x0, x1, y0, y1 = [v * sc for v in b]
    px = AXIS - gap / 2 - x1 if side == 'L' else AXIS + gap / 2 - x0
    out.alpha_composite(im, (round(px), round(cy - (y0 + y1) / 2)))
  return out

# 눈썹 (그라데이션): 선생님이 보낸 사진처럼 회갈색, 안쪽이 진하고 굵다가 바깥 끝으로 가늘고 흐려짐
# 눈 폭 w 기준: 눈 위 0.45w, 바깥 15%~안쪽 끝, 가운데쯤 살짝 솟는 호. mood: 화남(안쪽 내림)·슬픔(안쪽 올림)
BROW_COL = (118, 92, 92); MOOD = {'눈물 맺힌 눈': 'sad'}
def add_brows(img, mood=None, k=4):
  a = np.array(img); W, H = img.size; big = Image.new('RGBA', (W * k, H * k))
  mid = round(AXIS)
  for side in ('L', 'R'):
    half = np.zeros_like(a); x0_, x1_ = (0, mid) if side == 'L' else (mid, W); half[:, x0_:x1_] = a[:, x0_:x1_]
    b = body_box(half); w = b[1] - b[0] + 1
    inner, outer = (b[1] + 1, b[0] + .15 * w) if side == 'L' else (b[0], b[1] + 1 - .15 * w)
    base_y = b[2] - .42 * w; tilt = {'angry': .16, 'sad': -.14}.get(mood, 0) * w  # 안쪽 끝을 이만큼 아래로(+)
    n = 60; X0, X1 = int(min(inner, outer) - .3 * w), int(max(inner, outer) + .3 * w); Y0, Y1 = int(base_y - .5 * w), int(base_y + .5 * w)  # 눈썹 둘레만 계산 (빠르게)
    layer = np.zeros((H * k, W * k)); sub = np.zeros(((Y1 - Y0) * k, (X1 - X0) * k))
    yy, xx = np.mgrid[:(Y1 - Y0) * k, :(X1 - X0) * k] / k; yy += Y0; xx += X0
    for i in range(n + 1):
      t = i / n  # 0 = 바깥 끝, 1 = 안쪽 끝
      x = outer + (inner - outer) * t
      hh = .11 * w; y = base_y + 2.485 * hh * t * t - 3.185 * hh * t + tilt * t  # 매끈한 호: 바깥 끝이 가장 낮고, 64% 쯤 가장 높고, 안쪽 끝은 그 사이 (사진처럼)
      th = (.03 + .065 * t ** .7) * w * (1 - .3 * max(0, (t - .92) / .08))  # 두께: 바깥 가늘게 → 안쪽 굵게, 맨 안쪽 끝은 살짝 둥글게 줄임
      al = (.2 + .65 * t ** .8) * (1 - .45 * max(0, (t - .93) / .07))  # 진하기: 바깥 흐림 → 안쪽 진함
      d = np.hypot(xx - x, yy - y); m = np.clip(1 - (d - th / 2) / .8, 0, 1) * al
      sub = np.maximum(sub, m)
    layer[Y0 * k:Y1 * k, X0 * k:X1 * k] = sub
    rgba = np.dstack([np.full_like(layer, BROW_COL[0]), np.full_like(layer, BROW_COL[1]), np.full_like(layer, BROW_COL[2]), layer * 255]).astype(np.uint8)
    big.alpha_composite(Image.fromarray(rgba))
  out = Image.new('RGBA', (W, H)); out.alpha_composite(big.resize((W, H), Image.LANCZOS)); out.alpha_composite(img); return out
