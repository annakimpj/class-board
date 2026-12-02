# 원래 입(mouth-0~26)을 조금 더 쨍하게 (2026-12-02): 채도 ×1.4, 밝기 ×0.93, 불투명도 ×1.2. 코(가운데 위 작은 점)는 그대로
# 이미 한 번 돌렸음: 다시 돌리면 더 진해짐. mouthnose.py로 다시 만들었을 때만 python mouthpunch.py (av 폴더에서)
import numpy as np
from PIL import Image
def punch(im, sat=1.4, val=.93, ab=1.2):
  a = np.array(im).astype(float); rgb = a[..., :3]; al = a[..., 3]
  L = (rgb * [.299, .587, .114]).sum(-1, keepdims=True); rgb2 = np.clip((L + (rgb - L) * sat) * val, 0, 255)
  Y, X = np.mgrid[:a.shape[0], :a.shape[1]]; nose = (abs(X - 128.5) < 5) & (Y <= 184) & (Y >= 172)
  out = np.where(nose[..., None], rgb, rgb2); al2 = np.where(nose, al, np.minimum(255, al * ab))
  return Image.fromarray(np.dstack([out, al2]).round().clip(0, 255).astype(np.uint8))
if __name__ == '__main__':
  for n in range(27): punch(Image.open(f'mouth-{n}.png').convert('RGBA')).save(f'mouth-{n}.png', optimize=True)
