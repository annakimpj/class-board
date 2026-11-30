# 눈색 바꾸기용 회색 눈동자 (예전 눈): eye-N.png에서 눈동자(갈색~호박색, 둥근 가장 큰 덩어리)를 찾아 eye-N-i.png로
# 맑은 눈(40~)은 eyesheet3.py가 원본에서 만듦. 하트·빙글·점·X 눈처럼 눈동자가 없는 눈은 뺌
# python iris.py [번호...]   (av 폴더에서)
import sys, numpy as np
from PIL import Image
from scipy import ndimage
SKIP = {3, 12, 13, 15, 18, 19, 21, 23, 24, 29, 34, 35, 36, 38, 39}  # 감은 눈·하트·빙글·점·X
KS = [int(x) for x in sys.argv[1:]] or [k for k in range(40) if k not in SKIP]
done = []
for k in KS:
  a = np.array(Image.open(f'eye-{k}.png').convert('RGBA')).astype(float); A = a[..., 3] / 255; rgb = a[..., :3]
  lum = rgb @ [.3, .59, .11]; ch = rgb.max(-1) - rgb.min(-1)
  cand = (A > .5) & (ch > 14) & (lum >= 40) & (rgb[..., 0] >= rgb[..., 2]) & (rgb[..., 0] - rgb[..., 2] < 120) & ~((lum > 225) & (ch < 35)) & ~((rgb[..., 1] > .78 * rgb[..., 0]) & (lum > 140) & (ch > 40)) & (np.indices(A.shape)[0] > 148)
  iris = np.zeros_like(cand)
  for half in (slice(0, 129), slice(129, 258)):
    m = np.zeros_like(cand); m[:, half] = cand[:, half]
    lab, n = ndimage.label(m)
    if not n: continue
    sz = ndimage.sum(m, lab, range(1, n + 1)); i = int(np.argmax(sz)); ys, xs = np.nonzero(lab == i + 1)
    if sz[i] >= 25 and np.ptp(ys) >= .5 * np.ptp(xs): iris |= ndimage.binary_dilation(lab == i + 1, iterations=1) & cand
  if not iris.any(): continue
  g = np.clip(lum * 1.6, 0, 255); out = np.zeros_like(a); out[iris] = np.c_[g[iris], g[iris], g[iris], a[..., 3][iris]]
  Image.fromarray(out.round().astype(np.uint8), 'RGBA').save(f'eye-{k}-i.png', optimize=True); done.append(k)
print(done)
