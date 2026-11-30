# 흰 테두리 없애기 (2026-12-01): 흰 바탕에서 그린 그림의 가장자리에 남은 밝은 픽셀(머리끝·눈썹·눈 둘레)이 어두운 피부 위에서 하얗게 보이는 것을
# 가장자리(투명한 곳에서 2.5px 안)에서 가장 가까운 안쪽 색보다 많이 밝으면 그 안쪽 색으로 칠함 (투명도는 그대로). 눈 흰자는 안쪽도 흰색이라 그대로
# 눈 그림은 흰자가 피부에 바로 닿는 곳을 살짝 투명하게 해서 계단처럼 보이지 않게. 다시 돌리면 조금 더 고칠 수 있음 (한 번이면 충분)
# python defringe.py [파일...]   (av 폴더에서. 없으면 hair-*.png, eye-*.png 모두)
import sys, glob, re, numpy as np
from PIL import Image
from scipy import ndimage
LIFT, BAND = 18, 2.5
HAT = set(re.findall(r'"(hair-\d+)"', re.search(r'AV_HAT = new Set\(\[([^\]]*)', open('../avatar.js').read()).group(1)))  # 모자 달린 머리: 흰 털·리본이 있어서 가장자리만
def fix(path):
  im = np.array(Image.open(path).convert('RGBA')).astype(float); A = im[..., 3]; rgb = im[..., :3]
  clear = A < 40; dist = ndimage.distance_transform_edt(~clear)
  lum = rgb @ [.3, .59, .11]
  nm = path.split('/')[-1]; hair = nm.startswith('hair-') and re.sub(r'(-g|-b)?\.png$', '', nm) not in HAT; band = 4 if hair else BAND
  solid = (A >= 200) & (dist > 2)
  if hair: solid &= lum <= np.median(lum[A >= 200]) + 40  # 머리 사이 틈에 남은 밝은 칸은 기준 색에서 뺌 (속 하이라이트는 가장자리에서 멀어서 그대로)
  if not solid.any(): return 0
  idx = ndimage.distance_transform_edt(~solid, return_distances=False, return_indices=True)
  ref = rgb[idx[0], idx[1]]; rl = ref @ [.3, .59, .11]
  bad = (A > 0) & (dist <= band) & (lum > rl + LIFT)
  rgb[bad] = ref[bad]
  n = int(bad.sum())
  if hair:  # 머리카락 끝 사이 틈: 반투명한 밝은 칸(흰 바탕이 섞인 것) → 투명하게 (피부가 보이게)
    gap = (A < 235) & (A > 0) & (dist > band) & (lum > rl + 60); A[gap] = 0; n += int(gap.sum())
    L = (A > 0) & (lum > np.median(lum[A >= 200]) + 40); thin = L & ~ndimage.binary_opening(L, np.ones((3, 3)))  # 2px 안팎의 밝은 줄(가닥 사이 틈)만, 넓은 하이라이트는 그대로
    rgb[thin] = ref[thin]; n += int(thin.sum())
  if re.match(r'eye-\d+\.png$', path.split('/')[-1]) and not getattr(fix, 'done', {}).get(path):
    wh = (lum > 225) & (A > 200) & ndimage.binary_dilation(clear) & (A == 255)  # 255만: 다시 돌려도 또 줄지 않게 (줄인 건 254 아래)
    A[wh] = 150; n += int(wh.sum())
  if n: Image.fromarray(np.dstack([rgb, A]).round().astype(np.uint8), 'RGBA').save(path)
  return n
fs = sys.argv[1:] or sorted(f for f in glob.glob('hair-*.png') + glob.glob('eye-*.png'))
for f in fs: print(f, fix(f))
