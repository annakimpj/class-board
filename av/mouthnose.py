# 코 + 입 세트 (2026-11-30): raw_user/mouth-src/mouth-N.png(코 없는 입, 연한 갈색 선) → mouth-N.png 에 작은 단추 코를 같이 그림
# 코는 반투명한 분홍갈색 (입 그림은 피부색마다 하나라서, 어떤 피부에서도 그 피부보다 살짝 진하게 보이게)
# 큰 입은 코와 붙지 않게: 코 아래와 입 위 사이를 GAP 이상. 입을 턱 쪽으로 먼저 내리고(입 아래끝 CHIN까지), 모자라면 코를 올림(NOSE_MIN까지)
# python mouthnose.py   (av 폴더에서, 몇 번 돌려도 같음)
import glob, os, numpy as np
from PIL import Image
NOSE_X, NOSE_Y, RX, RY = 128.5, 182.0, 2.9, 1.7; COL, ALPHA = np.array([176, 96, 96]), .3; GAP, CHIN, NOSE_MIN = 3, 203, 177
def nose_layer(y):
  k = 8; H, W = 386, 258; Y, X = np.mgrid[0:16 * k, 0:20 * k] / k; X += int(NOSE_X) - 10; Y += int(y) - 8
  d = np.hypot((X - NOSE_X) / RX, (Y - y) / RY); m = np.clip((1.15 - d) / .45, 0, 1) * ALPHA; m = m.reshape(16, k, 20, k).mean((1, 3))
  a = np.zeros((H, W, 4)); a[int(y) - 8:int(y) + 8, int(NOSE_X) - 10:int(NOSE_X) + 10, :3] = COL; a[int(y) - 8:int(y) + 8, int(NOSE_X) - 10:int(NOSE_X) + 10, 3] = m * 255
  return Image.fromarray(a.round().astype(np.uint8))
for f in sorted(glob.glob('raw_user/mouth-src/mouth-*.png')):
  n = os.path.basename(f); m = Image.open(f).convert('RGBA'); a = np.array(m)[..., 3] > 40; ys = np.nonzero(a.any(1))[0]
  top, bot = (ys.min(), ys.max()) if len(ys) else (200, 200)
  need = (NOSE_Y + RY + GAP) - top  # 입을 내리거나 코를 올려야 할 만큼
  down = int(np.ceil(max(0, min(need, CHIN - bot)))); ny = NOSE_Y - max(0, need - down); ny = max(ny, NOSE_MIN)
  out = Image.new('RGBA', m.size); out.alpha_composite(nose_layer(ny)); out.alpha_composite(m, (0, down)); out.save(n, optimize=True)
  if down or ny != NOSE_Y: print(n, '입', down, '내림, 코 y', ny)
