# 눈 흰자: 눈마다(왼·오) 가장 큰 덩어리(속눈썹+눈동자) 아래, 양 눈꼬리에서 둥글게(타원) 내려가 눈동자 밑까지를 흰색으로 (눈썹은 따로 떨어져 있어서 빠짐)
import sys, numpy as np; from PIL import Image; from scipy import ndimage
SRC = sys.argv[1] if len(sys.argv) > 1 else './'; OUT = sys.argv[2] if len(sys.argv) > 2 else './'  # SRC: 흰자 없는 원본 눈 그림 폴더.
KS = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else [k for k in range(16) if k not in (3, 13, 15)] + [16, 17, 20]  # 13(빙글빙글)은 새 그림이라 흰자 그려 옴  # 감은 눈(^^)·점 눈·질끈 눈 등은 흰자 없음. 셋째 값: 고칠 번호만 (예: 16,17,20)
for k in KS:
  im = np.array(Image.open(f'{SRC}eye-{k}.png').convert('RGBA')).astype(float); a = (im[..., 3] > 90) & ~(im[..., 2] > im[..., 0] + 20)  # 눈물(하늘색)은 눈에서 뺌 (눈물 둘레까지 흰자가 내려가지 않게)
  white = np.zeros(a.shape, bool)
  for half in (slice(0, 129),) if k in (4, 20, 25, 30) else (slice(0, 129), slice(129, None)):  # 윙크: 감은 오른쪽 눈은 빼고
    m = np.zeros_like(a); m[:, half] = a[:, half]
    lab, n = ndimage.label(m)
    if not n: continue
    sz = ndimage.sum(m, lab, range(1, n + 1)); big = lab == 1 + int(np.argmax(sz))
    if k == 10:  # 놀란 눈: 윗선(호)과 눈동자가 떨어져 있음 → 눈썹(맨 위 덩어리)만 빼고 다 합침
      tops = ndimage.minimum(np.indices(a.shape)[0], lab, range(1, n + 1)); big = (lab > 0) & (lab != 1 + int(np.argmin(tops)))
    ys, xs = np.nonzero(big); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max(); w = x1 - x0
    Y, X = np.mgrid[:a.shape[0], :a.shape[1]]
    top = np.where(big.any(0), big.argmax(0), a.shape[0])  # 열마다 속눈썹 윗줄 (그 위로는 안 칠함)
    # 눈꼬리 = 눈 선의 양 끝(가장 바깥 열)에서 가장 아래 점. 흰자는 이 두 점 사이에서만 (눈꼬리 밖으로 안 나가고, 끝까지 꽉 채움)
    cor = [(x0, ys[xs <= x0 + 1].max()), (x1, ys[xs >= x1 - 1].max())]
    (xl, yl), (xr, yr) = cor; t = np.clip((X - xl) / max(1, xr - xl), 0, 1)
    bots = np.where(big.any(0), a.shape[0] - 1 - np.argmax(big[::-1], 0), -1); xi = int(np.median(np.nonzero(bots == bots.max())[0]))  # 눈동자 맨 아래 열
    xi = min(max(xi, xl + 2), xr - 2); yb = y1 + .5
    q = lambda d, s: (lambda u: 1 - u ** 2)(np.clip(d / max(1, s), 0, 1))  # 눈꼬리에서 비스듬히 내려가 눈동자 밑에서 눕게 (사분 타원은 눈꼬리 바로 밑까지 흰자가 내려와서 바꿈)
    low = np.where(X <= xi, yl + (yb - yl) * q(xi - X, xi - xl), yr + (yb - yr) * q(X - xi, xr - xi))  # 아랫선: 양 눈꼬리에서 둥글게 부풀어 눈동자 밑까지
    white |= ndimage.binary_erosion((Y > top[None, :]) & (Y <= low) & (X >= xl) & (X <= xr), iterations=1)
  al = im[..., 3:] / 255; w = white[..., None]
  rgb = np.where(w, im[..., :3] * al + 255 * (1 - al), im[..., :3]); A = np.where(white, 255, im[..., 3])
  Image.fromarray(np.dstack([rgb, A]).round().clip(0, 255).astype(np.uint8)).save(f'{OUT}eye-{k}.png', optimize=True)
