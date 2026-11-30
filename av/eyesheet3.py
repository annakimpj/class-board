# 눈 시트 4 (2026-12-01): raw_user/face-sheet-4.jpg (2열×5줄, 눈 한 쌍마다 눈썹·쌍꺼풀선·흰자까지 그림. 2줄 왼쪽은 선생님이 뺌)
# 바탕(247,233,224)을 테두리에서부터 지우고, 가장자리 반투명 칸은 바탕색을 빼서(색 되살리기) 어두운 피부에서도 흰 테두리가 안 보이게
# 크기·자리는 지금 규칙(eyesheet2 'rule' 크기 + eyeplace: 바깥 꼬리~관자놀이 같게, 높이 같게, 미간 최소)
# python eyesheet3.py [출력폴더/]   (av 폴더에서) → eye-40.png ~ eye-48.png
import sys, numpy as np
from PIL import Image
from scipy import ndimage
OUTDIR = sys.argv[1] if len(sys.argv) > 1 else './'
BG = np.array([247., 233., 224.]); ROWS = [(55, 340), (465, 725), (815, 1065), (1185, 1430), (1575, 1795)]; COLS = [(150, 880), (1000, 1650)]
PICK = [(0, 0, '또렷한 눈'), (0, 1, '동그란 눈'), (1, 1, '글썽 맑은 눈'), (2, 0, '맑은 윙크'), (2, 1, '나른한 맑은 눈'), (3, 0, '별 반짝 눈'), (3, 1, '단호한 눈'), (4, 0, '졸린 또렷한 눈'), (4, 1, '시큰둥 맑은 눈')]
FIRST = 40
src = np.array(Image.open('raw_user/face-sheet-4.jpg').convert('RGB')).astype(float)
def cut(t):  # 바탕 지우기 → RGBA(float)
  d = np.abs(t - BG).max(-1)
  bgm = d < 12; lab, _ = ndimage.label(bgm); edge = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]); out = np.isin(lab, edge) & (lab > 0)
  out |= ndimage.binary_dilation(out, iterations=2) & (d < 26)  # JPEG 번짐
  A = np.where(out, 0., 1.)
  band = ~out & ndimage.binary_dilation(out, iterations=3)  # 바깥에 닿은 3px: 바탕이 섞인 칸
  A[band] = np.clip(d[band] / 60, 0, 1)
  rgb = t.copy(); k = band & (A > .05)
  rgb[k] = np.clip(BG + (t[k] - BG) / A[k, None], 0, 255)  # 바탕색 빼기 (섞이기 전 색)
  lab, n = ndimage.label(A > .3)  # 작은 티끌 지우기
  for i in range(1, n + 1):
    if (lab == i).sum() < 25: A[lab == i] = 0
  return np.dstack([rgb, A * 255])
BROW = np.array([66., 42., 40.])
def tidy(h):  # 눈썹: 회색 → 진한 갈색(투명도 그대로) / 쌍꺼풀선·속눈썹 윗테의 연분홍: 어두운 피부에서 흰 테두리처럼 보여서 분홍갈색으로 낮춤
  A = h[..., 3] / 255; rgb = h[..., :3]; lum = rgb @ [.3, .59, .11]
  m = A > .3; lab, n = ndimage.label(ndimage.binary_dilation(m, iterations=2)); sz = ndimage.sum(m, lab, range(1, n + 1))
  big = lab == 1 + int(np.argmax(sz)); ys, _ = np.nonzero(big & m); top = ys.min(); hh = ys.max() - top
  for i in range(1, n + 1):
    c = lab == i; yy, xx = np.nonzero(c & m)
    if len(yy) and i != 1 + int(np.argmax(sz)) and yy.max() < top - .05 * hh and np.ptp(yy) < np.ptp(xx) * .8: rgb[c & (A > 0)] = BROW  # 눈 위에 떨어진 가로로 긴 것 = 눈썹
  lash = (A > .6) & (lum < 90); col_top = np.where(lash.any(0), lash.argmax(0), 10 ** 6)  # 칸마다 속눈썹 맨 위
  yy = np.indices(A.shape)[0]; pink = (A > 0) & (lum > 150) & ((rgb[..., 0] - rgb[..., 2] > 12) | (lum > 200)) & (yy <= col_top[None, :] + 2)
  lid = np.zeros_like(h); lid[pink] = h[pink]; h[..., 3][pink] = 0  # 쌍꺼풀선은 따로 (eye-N-l.png: 입처럼 피부가 어두우면 진하게 칠함)
  return h, lid
def body(a, side):  # 눈 덩어리(가장 큰 것) 상자
  m = a[..., 3] > 100; lab, n = ndimage.label(ndimage.binary_dilation(m, iterations=2)); sz = ndimage.sum(m, lab, range(1, n + 1))
  b = (lab == 1 + int(np.argmax(sz))) & m; ys, xs = np.nonzero(b); return xs.min(), xs.max(), ys.min(), ys.max()
C, OUT, CY, GAP, EW = 128, 49, 168, 26, 42
for j, (r, c, name) in enumerate(PICK):
  (y0, y1), (x0, x1) = ROWS[r], COLS[c]; cell = src[y0:y1, x0:x1]; mid = cell.shape[1] // 2
  halves = [tidy(cut(cell[:, :mid])), tidy(cut(cell[:, mid:]))]; lids = [halves[0][1], halves[1][1]]; halves = [halves[0][0], halves[1][0]]
  bl, br = body(halves[0], 0), body(halves[1], 1); w0 = max(bl[1] - bl[0], br[1] - br[0]) + 1; sc = EW / w0
  out, lo = Image.new('RGBA', (258, 386)), Image.new('RGBA', (258, 386))
  for side, h, b in ((0, halves[0], bl), (1, halves[1], br)):
    bx0, bx1, by0, by1 = [v * sc for v in b]
    if side == 0: px = min((C - OUT) - bx0, (C - GAP // 2 - 1) - bx1)
    else: px = max((C + OUT - 1) - bx1, (C + GAP // 2) - bx0)
    for src_, dst in ((h, out), (lids[side], lo)):
      im = Image.fromarray(src_.round().astype(np.uint8), 'RGBA').convert('RGBa')
      im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS).convert('RGBA')  # 미리 곱한 알파로 줄임 (가장자리 밝은 테 방지)
      dst.alpha_composite(im, (round(px), round(CY - (by0 + by1) / 2)))
  out.save(f'{OUTDIR}eye-{FIRST + j}.png', optimize=True); lo.save(f'{OUTDIR}eye-{FIRST + j}-l.png', optimize=True); print(FIRST + j, name, round(sc, 3))
