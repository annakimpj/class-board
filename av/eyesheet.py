# 표정 시트(체크무늬 가짜 투명 배경)에서 눈·눈썹·입을 오려 eye-N.png·mouth-N.png(258×386, 1배)로
# - 배경: 밝은 무채색(체크무늬). 볼터치(옅은 분홍·빗금)는 뺌 (볼터치는 따로)
# - 흰자: 흰자가 배경과 같은 흰색이라 색으로는 못 가름 → 눈(속눈썹+눈동자+아랫선)을 감싼 볼록 껍질 안 빈 곳을 흰색으로 채움 (뜬 눈만)
# - 자리: 눈은 왼·오 따로 가운데를 (129∓EYE_DX, EYE_Y)에, 입은 (128.5, MOUTH_Y)에. 크기는 SCALE배
import numpy as np
from PIL import Image
from scipy import ndimage
EYE_DX, EYE_Y, MOUTH_Y, SCALE, MOUTH_SCALE, AXIS = 32, 169.5, 192, .55, .5, 128  # 눈동자 가운데를 (AXIS∓EYE_DX, EYE_Y)에: 선생님이 정해 준 그림의 눈동자 자리.  # 선생님이 우리 아바타 위에 직접 정해 준 자리 (2026-11-29)  # 선생님이 보내 준 참고 그림 비율 (눈 폭·간격, 눈과 입 사이)

def hull(m):  # 볼록 껍질 (열마다 위·아래를 이어 채우고, 줄마다 왼·오를 이어 채움을 두 번 → 오목한 곳을 메움)
  out = m.copy()
  for _ in range(2):
    for axis in (0, 1):
      a = out if axis == 0 else out.T
      idx = np.arange(a.shape[0])[:, None]; any_ = a.any(0)
      top = np.where(any_, a.argmax(0), 0); bot = np.where(any_, a.shape[0] - 1 - a[::-1].argmax(0), -1)
      f = (idx >= top) & (idx <= bot)
      out = f if axis == 0 else f.T
  return out

def masks(t):
  mx, mn = t.max(-1), t.min(-1); r, g, b = t[..., 0], t[..., 1], t[..., 2]
  bg = (mx - mn < 16) & (mn > 214)
  blush = (r > 200) & (r - g > 12) & (r - b > 12) & (g > 140) & (np.abs(g - b) < 30) & (mx - mn < 110)  # 옅은 분홍·빗금
  return bg, blush

CLOSED_SIDE = {(1, 2): 'R', (2, 5): 'R', (1, 1): 'LR', (2, 3): 'LR', (4, 4): 'LR', (5, 0): 'LR', (1, 0): 'LR'}  # 감은 쪽은 흰자를 채우지 않음: 윙크의 '<', 방긋·꾹 감은 눈·수줍은 눈·쿨쿨·꺄 (LR = 양쪽)
def cut(tile, pad=0, closed=None):  # pad: 칸 양옆에 더 붙여 자른 폭 (옆 칸까지 뻗은 속눈썹 끝이 안 잘리게). 덩어리는 가운데가 원래 칸 안에 있는 것만
  t = tile.astype(int); H, W = t.shape[:2]; bg, blush = masks(t); mx, mn = t.max(-1), t.min(-1)
  fg = ((mn < 200) | (mx - mn > 45)) & ~(blush & (t[..., 1] > 130))  # 진하거나 색이 뚜렷한 것만 (옅은 볼터치·체크무늬는 빼고). 진한 분홍(하트)은 둠
  shade = (t[..., 2] > t[..., 0] + 6) & (mn > 175)  # 속눈썹 아래 연보라 그늘
  lab, n = ndimage.label(fg); idx = range(1, n + 1)
  if not n: return None, None
  sz = ndimage.sum(fg, lab, idx); cy = ndimage.mean(np.indices((H, W))[0], lab, idx); cx = ndimage.mean(np.indices((H, W))[1], lab, idx)
  big = [i for i in idx if sz[i - 1] >= 25 and pad <= cx[i - 1] < W - pad]
  # 눈 몸통: 왼·오 반쪽에서 가장 큰 덩어리
  eyes = {}
  for side, sel in (('L', lambda x: x < W / 2), ('R', lambda x: x >= W / 2)):
    c = [i for i in big if sel(cx[i - 1]) and not (blush[lab == i].mean() > .6)]
    if c: eyes[side] = max(c, key=lambda i: sz[i - 1])
  if len(eyes) < 2: return None, None
  ey = np.mean([cy[eyes[s] - 1] for s in eyes])
  mx_ = np.mean([cx[eyes[s] - 1] for s in eyes])  # 두 눈 사이 가운데 (칸 가운데와 다를 수 있음)
  # 입: 가운데 띠, 눈보다 아래
  fgm = ~bg & ~((t[..., 1] > 185) & (t[..., 0] > 215))  # 입: 분홍 속까지 (아주 옅은 볼터치만 빼고)
  labm, nm = ndimage.label(fgm); im_ = range(1, nm + 1); szm = ndimage.sum(fgm, labm, im_); cym = ndimage.mean(np.indices((H, W))[0], labm, im_); cxm = ndimage.mean(np.indices((H, W))[1], labm, im_)
  mouthm = np.isin(labm, [i for i in im_ if szm[i - 1] >= 10 and abs(cxm[i - 1] - mx_) < W * .12 and cym[i - 1] > ey + 12])
  mouth = [i for i in big if (lab == i)[mouthm].any()]
  res = {}
  for side in ('L', 'R'):
    e = lab == eyes[side]; ys, xs = np.nonzero(e)
    keep = e.copy()
    for i in big:  # 같은 쪽의 다른 것: 눈썹(위), 눈물·화남·반짝이·방울 (볼터치·입은 빼고)
      if i == eyes[side] or i in mouth or (cx[i - 1] < W / 2) != (side == 'L'): continue
      m = lab == i; p = t[m]; mr, mg, mb = p[:, 0].mean(), p[:, 1].mean(), p[:, 2].mean()
      above = cy[i - 1] < ys.min() + 2  # 눈썹·화남 표시 (눈보다 위)
      blue, yellow, dark = mb > mr + 15, mr > 200 and mg > 160 and mb < 150, p.max(-1).mean() < 150  # 눈물·방울 / 반짝이 / 진한 선
      if blush[m].mean() > .5 or not (above or blue or yellow or dark): continue  # 눈 아래 옅은 볼터치는 뺌
      keep |= m
    keep |= (lab > 0) & (sz[np.maximum(lab - 1, 0)] < 25) & ndimage.binary_dilation(e, iterations=3) & ~blush  # 눈에 붙은 작은 조각(반짝임 등)
    eye_pts = t[e]; iris = ((eye_pts[:, 0] > eye_pts[:, 2] + 15) & (eye_pts.max(-1) < 200) & (eye_pts.max(-1) > 110)).sum() + ((eye_pts[:, 0] > 200) & (eye_pts[:, 1] < 150)).sum()
    white = np.zeros_like(e)
    if iris > 60 and (ys.max() - ys.min()) > 18 and side not in (closed or ''):  # 뜬 눈: 껍질 안 빈 곳 = 흰자
      core = next((c for it in (3, 2, 1) for c in [ndimage.binary_opening(e, iterations=it)] if c.sum() > e.sum() * .6), e)  # 눈꼬리 속눈썹 끝(가는 부분)은 빼고 껍질을 잡음 → 흰자가 눈꼬리 밖으로 안 삐져나감
      white = hull(core) & ~fg
    tt = t; iris_m = e & (((tt[..., 0] > tt[..., 2] + 15) & (tt.max(-1) > 90) & (tt.max(-1) < 215) & (tt[..., 1] < 170)) | ((tt[..., 0] > 200) & (tt[..., 1] < 160) & (tt[..., 2] > 120)))  # 홍채(갈색)·하트
    if iris_m.sum() > 30: iy_, ix_ = np.nonzero(iris_m); anchor = (ix_.mean(), iy_.mean())  # 눈동자 가운데
    else: body = e & ~(tt[..., 2] > tt[..., 0] + 15); by_, bx_ = np.nonzero(body if body.any() else e); anchor = ((bx_.min() + bx_.max()) / 2, (by_.min() + by_.max()) / 2)  # 감은 눈 등: 눈물 뺀 모양 가운데
    res[side] = (keep, white, shade & white, anchor)
  img = np.zeros((H, W, 4));
  out = Image.new('RGBA', (258, 386))
  for side, (keep, white, sh, (ax, ay)) in res.items():
    a = np.zeros((H, W, 4)); a[keep, :3] = t[keep]; a[keep, 3] = 255; a[white] = [255, 255, 255, 255]; a[sh, :3] = t[sh]
    ys, xs = np.nonzero(a[..., 3] > 0); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    piece = Image.fromarray(a[y0:y1, x0:x1].astype(np.uint8)); w, h = piece.size
    piece = piece.resize((max(1, round(w * SCALE)), max(1, round(h * SCALE))), Image.LANCZOS)
    tx = AXIS - EYE_DX if side == 'L' else AXIS + EYE_DX
    out.alpha_composite(piece, (round(tx - (ax - x0) * SCALE), round(EYE_Y - (ay - y0) * SCALE)))
  mo = None
  if mouthm.any():
    m = mouthm; a = np.zeros((H, W, 4)); a[m, :3] = t[m]; a[m, 3] = 255
    ys, xs = np.nonzero(m); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    piece = Image.fromarray(a[y0:y1, x0:x1].astype(np.uint8)); w, h = piece.size
    piece = piece.resize((max(1, round(w * MOUTH_SCALE)), max(1, round(h * MOUTH_SCALE))), Image.LANCZOS)
    mo = Image.new('RGBA', (258, 386)); mo.alpha_composite(piece, (round(AXIS + .5 - w * MOUTH_SCALE / 2), round(MOUTH_Y - h * MOUTH_SCALE / 2)))
  return out, mo

def tiles(path, cols, rows, pad=28):  # → (줄, 칸), (그림, pad). 칸 양옆을 pad만큼 더 (그림 끝에서는 흰색으로 채움)
  im = np.array(Image.open(path).convert('RGB')); H, W = im.shape[:2]
  im = np.pad(im, ((0, 0), (pad, pad), (0, 0)), constant_values=255)
  for r in range(rows):
    for c in range(cols):
      yield (r, c), (im[round(r * H / rows):round((r + 1) * H / rows), round(c * W / cols):round((c + 1) * W / cols) + 2 * pad], pad)

# 고른 표정 (시트 85: 6×6). 비슷한 눈매는 뺌. 새 번호: 눈 eye-22~, 입 mouth-18~
SHEET = 'raw_user/face-sheet-1.webp'
EYE_PICK = [((0, 0), '반짝 큰 눈'), ((1, 0), '꺄 눈'), ((1, 1), '방긋 감은 눈'), ((1, 2), '찡긋 윙크'), ((1, 4), '삐질 눈'), ((2, 0), '글썽 눈'), ((2, 2), '펑펑 눈물'),
            ((2, 3), '꾹 감은 눈'), ((2, 5), '눈물 윙크'), ((3, 0), '화난 큰 눈'), ((3, 2), '버럭 눈'), ((3, 3), '시큰둥 큰 눈'), ((4, 4), '수줍은 눈'), ((5, 0), '쿨쿨 눈'),
            ((5, 2), '하트 큰 눈'), ((5, 3), '별빛 눈'), ((5, 4), '뱅글 눈'), ((5, 5), 'X 눈')]
MOUTH_PICK = [((0, 0), '방긋 입'), ((0, 1), '활짝 입'), ((0, 2), '점 입'), ((0, 3), '냥 입'), ((0, 4), '오 입'), ((1, 4), '삐죽 작은 입'), ((2, 0), '물결 입'), ((2, 1), '엉엉 입'), ((3, 0), '뾰로통 입')]
if __name__ == '__main__' and not __import__('sys').argv[1:]:
  T = dict(tiles(SHEET, 6, 6))
  for n, (rc, name) in enumerate(EYE_PICK, 22):
    e, _ = cut(*T[rc], closed=CLOSED_SIDE.get(rc)); e.save(f'eye-{n}.png', optimize=True) if e else print('눈 없음', rc)
  for n, (rc, name) in enumerate(MOUTH_PICK, 18):
    _, m = cut(*T[rc]); m.save(f'raw_user/mouth-src/mouth-{n}.png', optimize=True) if m else print('입 없음', rc)  # 입은 원본 폴더로 → mouthink.py(연한 갈색) → mouthnose.py(코 붙여 mouth-N.png)
  print('eye 22 ~', 21 + len(EYE_PICK), '/ mouth 18 ~', 17 + len(MOUTH_PICK))

# 모든 눈(eye-0~39)을 같은 규칙으로 (선생님이 정해 준 그림 기준): 눈 모양(속눈썹+흰자+눈동자, 눈썹·눈물 빼고)의
#  안쪽 끝을 얼굴 가운데(AXIS)에서 GAP/2씩 → 눈 크기와 상관없이 미간이 같고 안 치우침. 두 눈 모양의 가운데 높이는 BODY_Y로 같게 → 짝짝이 없음
#  가운데 띠(코·입 장식 등)는 그대로 둠. 몇 번 돌려도 같음
GAP_K, GAP_MIN, GAP_MAX, BODY_Y, BAND = .8, 24, 33, 168.5, 8  # 미간 = 눈 폭 × 0.8 (선생님 그림: 폭 41·미간 33), 큰 눈도 33까지
def body_box(a):  # 한쪽 반(RGBA) → 눈 모양 상자 (x0, x1, y0, y1) 또는 None
  t = a[..., :3].astype(int); blue = (a[..., 3] > 60) & (t[..., 2] > t[..., 0] + 8)
  op = (a[..., 3] > 100) & ~ndimage.binary_dilation(blue, iterations=2)  # 눈물·방울(하늘색)과 그 둘레(속 흰 반짝임)는 빼고
  lab, n = ndimage.label(op)
  if not n: return None
  sz = ndimage.sum(op, lab, range(1, n + 1)); cy_ = ndimage.mean(np.indices(op.shape)[0], lab, range(1, n + 1)); cand = [i for i in range(n) if sz[i] >= sz.max() * .35]; big = lab == 1 + max(cand, key=lambda i: cy_[i])  # 눈 = 큰 덩어리 중 가장 아래 (눈썹은 눈 위에 있음)
  core = ndimage.binary_opening(big, iterations=2); core = core if core.sum() > big.sum() * .5 else big  # 가는 눈썹이 붙어 있으면 떼어 냄
  lab2, n2 = ndimage.label(core); core = lab2 == 1 + int(np.argmax(ndimage.sum(core, lab2, range(1, n2 + 1)))) if n2 else core
  ys, xs = np.nonzero(big & ndimage.binary_dilation(core, iterations=2))
  return xs.min(), xs.max(), ys.min(), ys.max()
def normalize(ks=range(40)):
  for k in ks:
    a = np.array(Image.open(f'eye-{k}.png').convert('RGBA')); out = Image.new('RGBA', (258, 386)); m0, m1 = round(AXIS) - BAND, round(AXIS) + BAND
    lab, n = ndimage.label(a[..., 3] > 30); cxs = ndimage.mean(np.indices(a.shape[:2])[1], lab, range(1, n + 1)) if n else []
    a[np.isin(lab, [i + 1 for i, c in enumerate(cxs) if abs(c - AXIS) < 10])] = 0  # 얼굴 가운데 것(눈에 붙어 온 입·코·회색 얼룩)은 지움 → 입은 입 칸에서만
    halves = {}
    for side, (x0, x1) in (('L', (0, m0)), ('R', (m1, 258))):
      half = np.zeros_like(a); half[:, x0:x1] = a[:, x0:x1]; halves[side] = (half, body_box(half))
    ws = [b[1] - b[0] + 1 for _, b in halves.values() if b]; GAP = min(GAP_MAX, max(GAP_MIN, GAP_K * max(ws))) if ws else GAP_MAX  # 작은 눈은 미간도 좁게
    for side, (half, b) in halves.items():
      if b is None: continue
      dx = round((AXIS - GAP / 2) - (b[1] + 1)) if side == 'L' else round((AXIS + GAP / 2) - b[0]); dy = round(BODY_Y - (b[2] + b[3]) / 2)
      o = Image.new('RGBA', (258, 386)); o.paste(Image.fromarray(half), (dx, dy)); out.alpha_composite(o)  # 마스크 없이 그대로 옮김
    out.save(f'eye-{k}.png', optimize=True)
if __name__ == '__main__' and __import__('sys').argv[1:] in (['normalize'], []): normalize()  # 새 눈을 만든 뒤에도 40개 모두 같은 규칙으로
