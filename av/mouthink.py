# 입에는 진한 색(검정·진갈색)을 쓰지 않고 아주 연한 갈색만 (2026-11-30): mouth-N.png의 진한 곳을 모두 연한 갈색으로 (원래 밝기 차이는 조금 남김). 분홍 속·혀·이는 둠. 몇 번 돌려도 같음
# python mouthink.py   (av 폴더에서) — raw_user/mouth-src/ 의 코 없는 입을 고침. 그다음 mouthnose.py
import glob, re, numpy as np
from PIL import Image
from scipy import ndimage
TARGET = np.array([176, 128, 120])
for f in sorted(glob.glob('raw_user/mouth-src/mouth-*.png')):
  if not re.search(r'mouth-\d+\.png$', f): continue
  a = np.array(Image.open(f).convert('RGBA')).astype(float); op = a[..., 3] > 10
  pink = (a[..., 0] > 200) & (a[..., 1] > 120)
  mx = a[..., :3].max(-1); dark = op & (mx < 165) & ~pink  # 연한 갈색(가장 진해도 최댓값 165↑)은 다시 안 걸림
  red = op & (a[..., 0] > 150) & (a[..., 1] < 115) & (a[..., 0] - a[..., 1] > 70)  # 진한 빨강 테두리(새 입)도 연한 갈색으로 (연한 갈색은 초록 값이 120↑라 다시 안 걸림)
  a[red, :3] = TARGET
  if dark.any() or red.any():
    a[dark, :3] = TARGET * (.94 + .06 * (mx[dark] / 165))[:, None]  # 가장 진했던 곳도 TARGET×0.94 (최댓값 165)
    Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).save(f, optimize=True)
