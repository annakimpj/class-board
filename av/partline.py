# 쪽머리·댕기 머리의 가운데 가르마가 흰 점선처럼 비어 보이는 것 → 옆 머리의 진한 색으로 가는 가르마선 (장신구 아래부터만)
# python partline.py [출력폴더/]   (av 폴더에서)
import sys, numpy as np
from PIL import Image
OUT = sys.argv[1] if len(sys.argv) > 1 else './'
START = {30: 122, 31: 108, 40: 0}  # 장신구(봉황 아래 초록 구슬·진주) 바로 아래 줄 (420 높이 그림 기준)
for h in START:
  a = np.array(Image.open(f'hair-{h}.png').convert('RGBA')).astype(float); A = a[..., 3]; rgb = a[..., :3]; lum = rgb @ [.3, .59, .11]
  med = np.median(lum[A > 200]); H = a.shape[0]
  y0 = START[h]
  k = 0
  for y in range(y0, H):
    if A[y, 121] < 200 or A[y, 137] < 200: continue  # 양옆이 머리인 줄만 (이마 아래로는 안 감)
    side = np.r_[rgb[y, 117:123], rgb[y, 135:141]]; sl = side @ [.3, .59, .11]
    tgt = side[np.argmin(np.abs(sl - np.percentile(sl, 15)))] * .85
    for x in range(126, 133):
      if lum[y, x] > med + 25 or A[y, x] < 230: rgb[y, x] = tgt; A[y, x] = 255; k += 1
  Image.fromarray(np.dstack([rgb, A]).round().astype(np.uint8), 'RGBA').save(f'{OUT}hair-{h}.png'); print(h, 'from y', y0, k)
