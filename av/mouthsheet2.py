# 입 시트 2 (2026-12-02, 선생님 그림 2열×5줄, 연분홍 바탕) → raw_user/mouth-src/mouth-27~36.png (코 없는 입) → mouthnose.py로 코를 그림
# 바탕색을 빼서(색→투명) 입만 남기고, 모두 같은 비율로 줄여 얼굴 입 자리(가운데 128.5, 192)에. 그림의 흐린 코 점은 안 씀
# python mouthsheet2.py && python mouthnose.py   (av 폴더에서)
import numpy as np
from PIL import Image, ImageFilter
src = np.array(Image.open('raw_user/mouth-sheet2/sheet.webp').convert('RGB').filter(ImageFilter.GaussianBlur(2))).astype(float)  # 그림 잡티가 투명도 계산에서 점으로 튀지 않게
BG = np.median(src[:40, :40].reshape(-1, 3), 0); K = 33 / 220  # 큰 웃는 입(그림 너비 220)이 기존 입 너비(≈33)가 되게
def c2a(c):  # 바탕색 → 투명 (GIMP color-to-alpha): 바탕에서 얼마나 멀어졌는지로 진하기
  d = np.minimum(c - BG, 0); a = np.clip((d / -BG).max(-1), 0, 1)  # 바탕보다 밝은 곳(잡티·반짝)은 빼고 진한 쪽만 (중간 피부에서 흰 점이 생기던 것)
  a = np.where(a < .04, 0, np.minimum(1, a * 1.8))  # 연한 곳도 덜 투명하게 (어두운 피부에서도 입이 보이게). 색은 그만큼 바탕 쪽으로
  col = BG + d / np.maximum(a, 1e-6)[..., None]
  return np.dstack([np.clip(col, 0, 255), a * 255])
CENT = [(320, 290), (912, 295), (320, 650), (912, 640), (320, 1048), (912, 1040), (320, 1425), (912, 1425), (320, 1820), (912, 1795)]  # 입 가운데 (그림 좌표)
for i, (cx, cy) in enumerate(CENT):
  box = src[cy - 110:cy + 110, cx - 150:cx + 150]; rgba = c2a(box)
  a = rgba[..., 3] > 8; ys, xs = np.nonzero(a); t, b, l, r = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; rgba = rgba[t:b, l:r]
  pm = rgba.copy(); pm[..., :3] *= pm[..., 3:] / 255  # 줄일 때 테두리가 바탕색으로 물들지 않게 (미리 곱한 알파)
  w, h = max(1, round(pm.shape[1] * K)), max(1, round(pm.shape[0] * K))
  sm = np.dstack([np.array(Image.fromarray(pm[..., k].astype(np.float32), 'F').resize((w, h), Image.LANCZOS)) for k in range(4)]).clip(0, 255)
  sm[..., :3] = np.where(sm[..., 3:] > 0, sm[..., :3] * 255 / np.maximum(sm[..., 3:], 1e-6), 0)
  out = np.zeros((386, 258, 4)); x0, y0 = round(128.5 - w / 2), round(192 - h / 2); out[y0:y0 + h, x0:x0 + w] = sm
  Image.fromarray(out.round().clip(0, 255).astype(np.uint8)).save(f'raw_user/mouth-src/mouth-{27 + i}.png', optimize=True)
  print(27 + i, w, h)
