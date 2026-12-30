# 새로 받은 그림만 (2026-12-30~): raw_user/이름-2x.png(516×900) → 이름.png. hairuser.py와 같은 방법이지만 받은 그림만 만듦 (hairuser.py는 예전 그림까지 모두 다시 만들어서 오래 걸리고 예전 772 판에서 멈춤)
# python newitems.py top-128 cap-31 hat-61 ...   (av 폴더에서. hat-N → hair-N: 머리카락이 그려진 머리, 머리색 안 칠함)
import sys, numpy as np; from PIL import Image; from scipy import ndimage; from outline import uniform
CUT = lambda im, b=60: im.crop((0, 0, im.width, im.height - b)); HALF = lambda h, b=60: (258, (h - b) // 2)
LIGHT = {'hat-63'}  # 밝은 머리(베이지 포니테일): 아주 흰색만 배경
FILL = {'cap-33'}  # 흰 모자: 흰 정수리가 배경째 지워져서 테두리를 닫아 속을 모두 모자로
NOBAND = {'cap-32', 'cap-35'}  # 머리띠: 위로 머리카락이 보여야 해서 머리 가리개(-m)를 안 만듦
def save(a, n, H, cut=60): Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).resize(HALF(H, cut), Image.LANCZOS).save(f'{n}.png', optimize=True)
def edge_out(wh):  # 그림 밖과 이어진 칸
  lab, nl = ndimage.label(wh); return lab, nl, np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)
def cloth(n):  # 옷·신발·모자·장신구 (hairuser.py의 '옷·신발' 부분)
  cut = 32 if n.startswith('shoes-') else 60
  src = Image.open(f'raw_user/{n}-2x.png'); a = np.array(CUT(src.convert('RGBA'), cut)).astype(float)
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > 200); G = ~wh; ys = np.nonzero(G.any(1))[0]
  if not n.startswith('acc-'):  # 목 트임으로 이어진 흰 옷 안쪽이 지워지지 않게 맨 위 1/5은 줄마다 양끝 사이를 막음
    for y in range(ys[0], ys[0] + (ys[-1] - ys[0]) // 5):
      xs = np.nonzero(G[y])[0]
      if len(xs): wh[y, xs[0]:xs[-1] + 1] = False
  lab, nl, out = edge_out(wh)
  W0 = (a[..., 3] < 30) | (a[..., :3].min(-1) > 200)
  for x in range(a.shape[1]):  # 목 구멍
    y = ys[0]
    while y < ys[-1] and W0[y, x]: out[y, x] = True; y += 1
  for _ in range(2): out |= ndimage.binary_dilation(out) & (a[..., :3].min(-1) > 170) & (a[..., 3] > 0)
  if n in FILL: sil = ndimage.binary_fill_holes(ndimage.binary_closing((a[..., 3] > 30) & (a[..., :3].min(-1) < 240), iterations=6)); out = ~sil; a[sil & (a[..., 3] < 200)] = [255, 255, 255, 255]
  a[out, 3] = 0
  col, al = uniform(a[..., 3] > 128, a[..., :3], 2); a = np.dstack([col, al * 255])  # 테두리를 매끈하고 같은 굵기로 다시 그림 (받은 그림 테두리가 거칠어서 신발·장신구도)
  save(a, n, src.height, cut)
def hat(n):  # 머리 (hairuser.py의 '모자·헬멧' 부분): 그림 밖 흰색 + 얼굴 구멍을 지우고 테두리 정리
  src = Image.open(f'raw_user/{n}-2x.png'); a = np.array(CUT(src.convert('RGBA'))).astype(float)
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > (250 if n in LIGHT else 225))
  lab, nl, out = edge_out(wh); edge = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])
  inner = [i for i in range(1, nl + 1) if i not in edge]
  if inner and n not in LIGHT: out |= lab == max(inner, key=lambda i: (lab == i).sum())
  out |= np.isin(lab, [i for i in inner if (lab == i).sum() > 300 and a[lab == i, 3].mean() < 30])  # 투명한 막힌 칸(귀 옆 빈 곳)
  for _ in range(2): out |= ndimage.binary_dilation(out) & (a[..., :3].min(-1) > 170) & (a[..., 3] > 0)
  a[out, 3] = 0
  col, al = uniform(a[..., 3] > 128, a[..., :3], 2, minarea=300); a = np.dstack([col, al * 255])
  lab3, n3 = ndimage.label(a[..., 3] > 20); a[np.isin(lab3, [i for i in range(1, n3 + 1) if (lab3 == i).sum() < 120]), 3] = 0  # 떨어진 작은 점
  save(a, 'hair-' + n.split('-')[1], src.height)
HEAD = np.array(Image.open('base-0.png'))[..., 3] > 128; HEAD[214:] = False
def neck(f):  # 옷깃이 얼굴을 덮지 않게 (hairuser.py와 같음. 키 큰 그림은 아래끝 맞춤)
  a = np.array(Image.open(f).convert('RGBA')).astype(float); Hd = np.zeros(a.shape[:2], bool); Hd[a.shape[0] - 386:] = HEAD
  cut = (a[..., 3] > 20) & Hd
  if cut.sum() < 4: return
  a[cut, 3] = 0; e = ndimage.binary_dilation(cut, iterations=2) & ~cut & (a[..., 3] > 20); a[e, :3] = [98, 65, 69]; a[e, 3] = 255
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).save(f, optimize=True)
def capmask(f):  # 모자 챙 위로 머리카락이 안 보이게 (hairuser.py와 같음)
  c = Image.open(f).convert('RGBA'); o = Image.new('RGBA', (258, 420)); o.alpha_composite(c, (0, 420 - c.height)); M = np.array(o)[..., 3] > 128
  B = np.full(258, -1)
  for x in range(258):
    ys = np.nonzero(M[:, x])[0]
    if len(ys): y = ys[0]; B[x] = y + np.argmin(np.r_[M[y:, x], False]) - 3
  xs = np.nonzero(B >= 0)[0]; B[:xs[0]] = B[xs[0]]; B[xs[-1] + 1:] = B[xs[-1]]; B = ndimage.minimum_filter1d(B, 3)
  m = ndimage.gaussian_filter((np.arange(420)[:, None] >= B[None, :]).astype(float), (0.8, 0))
  Image.fromarray(np.dstack([np.zeros((420, 258, 3)), m * 255]).astype(np.uint8)).save(f.replace('.png', '-m.png'), optimize=True)
for n in sys.argv[1:]:
  hat(n) if n.startswith('hat-') else cloth(n)
  if n.startswith('top-'): neck(f'{n}.png')
  if n.startswith('cap-') and n not in NOBAND: capmask(f'{n}.png')
  print(n)
