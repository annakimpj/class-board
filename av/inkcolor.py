# 테두리 색 바꾸기 (2026-11-30): 새 기본 몸처럼 연한 갈색 테두리로. 머리·옷·신발·모자·장신구·펫 그림의 바깥 테두리만
# 바깥에서 BAND px 안쪽에 있고 예전 잉크색(OLD)에 가까운 픽셀만 새 색(NEW)으로 옮김 (안쪽 그림·진한 무늬는 그대로). 몇 번 돌려도 같음
# python inkcolor.py   (av 폴더에서)
import glob, re, numpy as np
from PIL import Image
from scipy import ndimage
OLD, NEW, TOL, BAND = np.array([46, 35, 39]), np.array([98, 65, 69]), 25, 3.5  # TOL < 두 색 거리(52)의 절반 → 옮긴 픽셀은 다시 안 걸림
PAT = re.compile(r'^(hair-\d+(-b)?|top-\d+|bottom-\d+|shoes-\d+|cap-\d+|acc-\d+|pet-\d+)\.png$')
def recolor(path):
  im = Image.open(path).convert('RGBA'); a = np.array(im).astype(float); op = a[..., 3] > 10
  band = ndimage.distance_transform_edt(op) <= BAND
  dO, dN = np.abs(a[..., :3] - OLD).max(-1), np.abs(a[..., :3] - NEW).max(-1)
  ink = op & band & (dO < TOL) & (dO < dN)  # 예전 색에 더 가까운 것만 (이미 바꾼 것은 다시 안 옮김)
  if not ink.any(): return 0
  a[ink, :3] = a[ink, :3] - OLD + NEW
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).save(path, optimize=True); return int(ink.sum())
if __name__ == '__main__':
  n = 0
  for f in sorted(glob.glob('*.png')):
    if PAT.match(f): n += recolor(f) > 0
  print('바꾼 그림', n)
