# 도트 스타일 다듬기 (기본 몸·귀·기본 눈·기본 머리 2개): 모양·좌표는 그대로 두고
#  1) 외곽선을 짙은 검정 픽셀로 (반투명 번짐 없애고 알파를 0/255로)  2) 피부·머리를 2~3단 셀 셰이딩으로
#  3) 눈: 조금 키우고(눈 가운데 기준 1.08배) 윗속눈썹 굵게, 흰자·하이라이트 또렷하게  4) 머리: 정수리·앞머리 하이라이트 띠와 가닥 선
# 원본은 raw_user가 아니라 celstyle 전 그림(av/cel_src/)을 읽어서 여러 번 돌려도 같은 결과
import os, shutil, numpy as np; from PIL import Image; from scipy import ndimage
SRC = 'cel_src'; INK = np.array([26, 18, 20.])
os.makedirs(SRC, exist_ok=True)
FILES = [f'base-{k}.png' for k in range(5)] + [f'ear-{k}.png' for k in range(5)] + ['eye-0.png', 'hair-4.png', 'hair-8.png', 'hair-4-g.png', 'hair-8-g.png']
for f in FILES:
  if not os.path.exists(f'{SRC}/{f}'): shutil.copy(f, f'{SRC}/{f}')
def load(f): return np.array(Image.open(f'{SRC}/{f}').convert('RGBA')).astype(float)
def save(a, f): Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).save(f, optimize=True)
def lum(rgb): return rgb @ [.299, .587, .114]
def crisp(a, dark=95):  # 알파 0/255, 어두운 가장자리는 검정 잉크
  A = a[..., 3] > 110; a[..., 3] = A * 255.
  ink = A & (lum(a[..., :3]) < dark); a[ink, :3] = INK; return a, A, ink
def cel(a, M, levels=(.80, 1.0, 1.10), cuts=(.88, 1.04)):  # M 안의 색을 밝기 따라 3단으로 (같은 색상, 밝기만 계단)
  L = lum(a[..., :3]); ref = np.median(L[M]) if M.any() else 1; base = np.median(a[M][:, :3], 0) if M.any() else 0
  r = L / max(ref, 1); band = np.select([r < cuts[0], r < cuts[1]], [0, 1], 2)
  warm = np.array([[levels[0] + .10, levels[0], levels[0] - .02], [1, 1, 1], [levels[2]] * 3])  # 그늘은 붉은기를 남겨 회색이 안 되게
  a[M, :3] = (base * warm[band[M]]).clip(0, 255); return a
# 1·3) 몸: 피부(속옷·잉크 빼고) 3단, 목 그늘(턱 아래)은 어두운 단으로
for k in range(5):
  a = load(f'base-{k}.png'); a, A, ink = crisp(a)
  rgb = a[..., :3]; white = A & ~ink & (rgb.min(-1) > 175) & (rgb[..., 0] - rgb[..., 2] < 14)
  line = A & ~ink & (rgb[..., 0] - rgb[..., 1] > 38)  # 턱선·귀 속 같은 붉은 선은 그대로
  skin = A & ~ink & ~line & ~ndimage.binary_dilation(white, iterations=1)
  a = cel(a, skin)
  Y, X = np.mgrid[:386, :258]; head = A & (Y < 205); below = ndimage.binary_dilation(head, structure=np.array([[0],[1],[1]]), iterations=5) & ~head  # 턱 바로 아래 5줄 = 목 그늘
  neck = skin & below & (np.abs(X - 128.5) < 22); a[neck, :3] = np.median(a[skin][:, :3], 0) * [.95, .87, .86]
  wf = white & ~ink; a = cel(a, wf, levels=(.90, 1.0, 1.0), cuts=(.94, 9))  # 속옷도 2단
  save(a, f'base-{k}.png')
  e = load(f'ear-{k}.png'); e, EA, eink = crisp(e); e = cel(e, EA & ~eink); save(e, f'ear-{k}.png')
# 2) 눈: 눈 가운데 기준으로 키우고, 윗선 굵게, 흰자는 순백, 눈동자 속 밝은 점은 순백 하이라이트
a = load('eye-0.png'); out = np.zeros_like(a)
lab, n = ndimage.label(a[..., 3] > 20); objs = ndimage.find_objects(lab)
for i, sl in enumerate(objs):
  part = np.where((lab == i + 1)[..., None], a, 0); h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
  if h * w < 150: out = np.maximum(out, part); continue  # 눈썹 같은 작은 조각은 그대로
  cy, cx = (sl[0].start + sl[0].stop) / 2, (sl[1].start + sl[1].stop) / 2; S = 1.08
  im = Image.fromarray(part.astype(np.uint8)).transform((258, 386), Image.AFFINE, (1 / S, 0, cx - cx / S, 0, 1 / S, cy - cy / S), resample=Image.NEAREST)
  out = np.where(np.array(im)[..., 3:] > 0, np.array(im).astype(float), out)
a = out; A = a[..., 3] > 110; a[..., 3] = A * 255.
L = lum(a[..., :3]); dark = A & (L < 70)
top = np.zeros_like(A)
for x in range(258):  # 열마다 맨 위 어두운 줄(윗속눈썹)을 아래로 1줄 더 두껍게
  ys = np.nonzero(dark[:, x])[0]
  if len(ys): y = ys[0]; top[y:y + 4, x] = dark[y:y + 4, x] | True
top &= ndimage.binary_dilation(dark, iterations=2) & A
a[top, :3] = INK
white = A & (a[..., :3].min(-1) > 200); a[white, :3] = 255
hl = A & (a[..., :3].min(-1) > 150) & ~white & ndimage.binary_dilation(dark, iterations=3); a[hl, :3] = 255
save(a, 'eye-0.png')
# 4) 머리: 외곽 검정 픽셀, 3단 명암, 정수리·앞머리 하이라이트 띠, 가닥 선(세로로 어두운 결을 한 단 더 진하게)
for k in (4, 8):
  for suf in ('', '-g'):
    a = load(f'hair-{k}{suf}.png'); a, A, ink = crisp(a, 70)
    body = A & ~ink; a = cel(a, body, levels=(.82, 1.0, 1.16), cuts=(.86, 1.07))
    Y, X = np.mgrid[:386, :258]; top = np.nonzero(body.any(1))[0][0]
    cx, cy, R = 128.5, top + 70, 66  # 정수리를 지나는 하이라이트 띠 (머리 둥근 윤곽을 따라)
    d = np.hypot((X - cx) / 1.15, Y - cy); band = body & (np.abs(d - R) < 3.2) & (Y < cy) & (np.abs(X - cx) > 12)
    base = np.median(a[body][:, :3], 0); a[band, :3] = (base * 1.38).clip(0, 255)
    g = ndimage.sobel(lum(a[..., :3]), 1); strand = body & (np.abs(g) > 230) & ~band & (Y > top + 20); strand &= ~ndimage.binary_dilation(ink, iterations=2)  # 외곽선 옆은 빼고 안쪽 가닥만  # 결이 바뀌는 곳 = 가닥 경계
    a[strand, :3] = base * .74
    save(a, f'hair-{k}{suf}.png')
print('ok')
