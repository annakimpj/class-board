# 선생님이 그린 머리·옷·신발 (raw_user/*-2x.png, 516×772) → hair-N.png(절반) + hair-N-g.png(머리색 칠하기용 회색)
# 흰색으로 칠해진 빈 곳(이마·귀 구멍 둘레)은 투명하게
import os, numpy as np; from PIL import Image; from scipy import ndimage; from outline import uniform
# 그림판: 516×832(예전) 또는 516×900(위로 더 큰 판). 아래 60은 잘라 쓰고 절반으로 → 258×386 또는 258×420. 아래끝을 맞춰 겹침 (avatar.js)
CUT = lambda im, b=60: im.crop((0, 0, im.width, im.height - b)); HALF = lambda h, b=60: (258, (h - b) // 2)
LOW = 32  # 신발은 아래를 덜 잘라(32) 바닥까지 그린 신발이 안 잘림 → 258×400(또는 434). avatar.js에서 아래로 14 더 내려 놓음
OPAQUE = {29}  # 은발 웨이브
for k in sorted(int(f[5:-7]) for f in os.listdir('raw_user') if f.startswith('hair-') and f.endswith('-2x.png')):  # raw_user/hair-N-2x.png 모두
  src = Image.open(f'raw_user/hair-{k}-2x.png'); a = np.array(CUT(src.convert('RGBA'))).astype(float)  # 아래 여백이 있는 기본형(516×832)에 그려도 위 772만
  w = np.clip((a[..., :3].min(-1) - 215) / 30, 0, 1); a[..., 3] *= 1 - w  # 흰색일수록 투명
  if k in OPAQUE: a[ndimage.binary_erosion(ndimage.binary_fill_holes(a[..., 3] > 10), iterations=4), 3] = 255  # 흰머리: 머리 안쪽 흰 부분까지 투명해져 피부·옷이 비치지 않게 (바깥 흰 배경만 투명)
  im = Image.fromarray(a.round().astype(np.uint8)).resize(HALF(src.height), Image.LANCZOS); im.save(f'hair-{k}.png', optimize=True)
  b = np.array(im).astype(float) / 255; l = b[..., :3] @ [.299, .587, .114]; g = .12 + np.clip((l - .15) / .4, 0, 1) ** .6 * .88
  Image.fromarray((np.dstack([g, g, g, b[..., 3]]) * 255).round().astype(np.uint8)).save(f'hair-{k}-g.png', optimize=True)
# 옷·신발: 흰 옷이 있어서 테두리 바깥(그림 밖과 이어진) 흰색만 지우고 절반으로
import glob, os
NOCUT = {'acc-4', 'acc-20'} | {f'acc-{k}' for k in range(29, 300)}  # 2026-11-29부터 받은 장신구: 작은 것(귀걸이·스티커)이 많아 '가는 선 지우기'를 안 함 (흰 배경째 받아 오린 자국이 없음)
HOLES = {'shoes-11', 'acc-16', 'acc-64'}  # 흰 구멍을 비울 그림 (메리제인 구두 입구, 크로스백 끈 안쪽 세모, 헤드셋 띠 안쪽)
LENS = {'acc-52', 'acc-81'}  # 안경알: 막힌 흰 칸을 비치는 유리로 (반투명 하늘빛)
MOUTHHOLE = {'acc-29', 'acc-69', 'acc-72'}  # 턱수염 가운데 입 자리(2배 판 x257·y394)의 흰 칸은 비움 (입이 보이게)
NUDGE = {'acc-73': 6, 'acc-45': 10, 'mouth-17': 18}  # 얼굴 장식·입 자리 맞추기: 아래로 옮길 줄 수 (2배 판). 콧수염은 입 바로 위, 루돌프 코는 눈과 입 사이, 삐죽 입은 다른 입 높이(y≈200)로
INHOLE = {'acc-38', 'cap-18'}  # 테두리에 막힌 가장 큰 흰 칸만 비움 (헤드폰·헤드셋 띠 안쪽, 논라 모자 끈 안쪽 = 얼굴 자리)
SOLID = {'cap-17', 'cap-28'}  # 아주 흰색(248↑)만 배경으로 보고, 선 안쪽은 다 채움 (산타 모자 방울이 그림판 끝에 닿아 흰 속이 지워지던 것)
CAPFIT = {'cap-1': (1.25, -8), 'cap-2': (1.25, -8), 'cap-3': (1.3, -10), 'cap-5': (1.05, -14), 'cap-6': (1.4, -8), 'cap-8': (1.4, -8), 'cap-12': (1.12, -8), 'cap-9': (1, -60), 'cap-10': (1, -16), 'cap-13': (1, -22), 'cap-14': (1, -16), 'cap-15': (1, -32)}  # 작은 모자: (키울 배수, 위로 올릴 줄 수(2배 판, 음수=위)). 9~15: 꼭대기가 양 갈래 정수리(y38)보다 위(y≈22)로 오게 올리기만. 아래 가운데를 잡고 키워 머리를 덮게. 위로 넘치지 않게 그림판을 516×900으로
PUREHOLE = {'acc-21'}  # 막힌 칸 중 아주 흰 것(235↑)만 비움: 금 외알 안경 알 안쪽
SOLIDTOP = {'top-122'}  # 켄테 숄 한 벌: 어깨 끈 가리려고 칠한 살색까지 살림 (아주 흰색만 배경)
FILL = {'shoes-25', 'shoes-51', 'shoes-52'}  # 흰 신발인데 테두리가 살짝 끊겨 속이 배경째 지워지던 것: 테두리를 닫아 속을 모두 신발로 (색은 그대로)
GLASS = {'shoes-36'}  # 유리 구두: 신발 테두리 안은 흰색까지 모두 신발 (안쪽 흰색은 비치는 하늘색 유리로)
for f in glob.glob('raw_user/*-2x.png'):
  n = os.path.basename(f)[:-7]
  if n.startswith(('hair-', 'hatback-')): continue
  cut = LOW if n.startswith('shoes-') else 60
  src = Image.open(f); a = np.array(CUT(src.convert('RGBA'), cut)).astype(float)
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > 200)  # 빈 곳 또는 흰색
  G = ~wh; ys = np.nonzero(G.any(1))[0]
  if len(ys) and n not in NOCUT:  # 목 트임으로 바깥과 이어진 흰 옷 안쪽(가운 속 셔츠 등)이 지워지지 않게: 옷 맨 위 1/5은 줄마다 양끝 사이를 막음
    for y in range(ys[0], ys[0] + (ys[-1] - ys[0]) // 5):
      xs = np.nonzero(G[y])[0]
      if len(xs): wh[y, xs[0]:xs[-1] + 1] = False
  if n in HOLES or n in LENS:  # 신발 입구처럼 테두리로 막힌 흰 구멍도 비움 (발이 보이게)
    lab0, k0 = ndimage.label(wh); edge0 = set(np.unique(np.r_[lab0[0], lab0[-1], lab0[:, 0], lab0[:, -1]]))
    for i in range(1, k0 + 1):
      if i not in edge0 and (lab0 == i).sum() > 150:
        if n in LENS: a[lab0 == i] = [232, 242, 252, 90]  # 반투명 안경알
        else: a[lab0 == i, 3] = 0
  if n in SOLID or n in SOLIDTOP: wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > 248)
  if n in PUREHOLE:
    labp, kp = ndimage.label((a[..., 3] < 30) | (a[..., :3].min(-1) > 235)); ep = set(np.unique(np.r_[labp[0], labp[-1], labp[:, 0], labp[:, -1]]))
    for i in range(1, kp + 1):
      if i not in ep and (labp == i).sum() >= 6: a[labp == i, 3] = 0
  lab, nl = ndimage.label(wh); out = np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)  # 그림 가장자리와 이어진 것 = 테두리 바깥
  if n in SOLID or n in SOLIDTOP: out &= ~ndimage.binary_fill_holes(~out)  # 선 안쪽 흰색은 남김
  if n in MOUTHHOLE and lab[394, 257] and lab[394, 257] not in np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]): out |= lab == lab[394, 257]
  if n in INHOLE:
    edge1 = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])); inn = [i for i in range(1, nl + 1) if i not in edge1]
    if inn: out |= lab == max(inn, key=lambda i: (lab == i).sum())
  if len(ys) and n not in SOLIDTOP:  # 목 구멍: 열마다 옷 맨 위에서 아래로, 깃 선(흰색 아닌 곳)을 만날 때까지의 흰색
    W0 = (a[..., 3] < 30) | (a[..., :3].min(-1) > 200)
    for x in range(a.shape[1]):
      y = ys[0]
      while y < ys[-1] and W0[y, x]: out[y, x] = True; y += 1
  for _ in range(2): out |= ndimage.binary_dilation(out) & (a[..., :3].min(-1) > 170) & (a[..., 3] > 0)  # 바깥 흰색에 붙은 옅은 테두리 번짐도
  if n in GLASS or n in FILL:  # 테두리(흰색 아닌 선)를 닫아 속을 채운 모양 바깥만 지움
    sil = ndimage.binary_fill_holes(ndimage.binary_closing(G, iterations=6)); out = ~sil
    inside = sil & wh & (a[..., 3] > 0)
    if n in GLASS: a[inside] = [222, 238, 252, 140]
    else: a[inside & (a[..., 3] < 200)] = [255, 255, 255, 255]
  a[out, 3] = 0
  if n.startswith(('shoes-', 'acc-')) and n not in NOCUT:  # 오려 낸 자국(신발 사이·둘레의 가는 선)은 지움: 굵은 덩어리에서 이어진 것만 남김
    M = a[..., 3] > 60; core = ndimage.binary_opening(M, iterations=3); a[M & ~ndimage.binary_dilation(core, iterations=4), 3] = 0
  H = src.height
  if n in CAPFIT:
    sc, dy = CAPFIT[n]; a = np.concatenate([np.zeros((68, a.shape[1], 4)), a]); H += 68
    im = Image.fromarray(a.round().clip(0, 255).astype(np.uint8)); x0, y0, x1, y1 = im.getbbox(); cx = (x0 + x1) / 2
    big = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS); o = Image.new('RGBA', im.size)
    o.paste(big, (round(cx - cx * sc), round(y1 + dy - y1 * sc)), big); a = np.array(o).astype(float)
  if n.startswith(('top-', 'bottom-', 'cap-')): # 옷·모자: 테두리를 매끈하고 같은 굵기로 다시 그림 (outline.py, 다른 옷과 같게)
    col, al = uniform(a[..., 3] > 128, a[..., :3], 2); a = np.dstack([col, al * 255])
  if n in NUDGE: a = np.roll(a, NUDGE[n], 0)
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).resize(HALF(H, cut), Image.LANCZOS).save(f'{n}.png', optimize=True)
# 코 (2026-11-30): 눈과 입 사이(가운데 128.5, y 182)에 아주 작은 점. 피부색보다 살짝 붉고 진하게, 가장자리는 흐리게 (선생님 사진처럼 있는 듯 없는 듯)
NOSE = (128.5, 182.0, 2.9, 1.7, .62)  # x, y, 가로 반지름, 세로 반지름, 진하기 — 작은 단추처럼 (선생님 사진: 얼굴 폭의 약 4%, 가로로 살짝 긴 분홍 타원)
def nose(bk, skin_rgb):
  x, y, rx, ry, al = NOSE; k = 8; Y, X = np.mgrid[0:12 * k, 0:16 * k] / k; X += int(x) - 8; Y += int(y) - 6
  d = np.hypot((X - x) / rx, (Y - y) / ry); m = np.clip((1.15 - d) / .45, 0, 1) * al  # 속은 고르게 차고 가장자리만 흐림 (단추)
  m = m.reshape(12, k, 16, k).mean((1, 3)); col = np.array(skin_rgb) * np.array([.96, .78, .78])
  sub = bk[int(y) - 6:int(y) + 6, int(x) - 8:int(x) + 8]; sub[..., :3] = sub[..., :3] * (1 - m[..., None]) + col * m[..., None]
# 몸(raw_user/base-2x.png): 흰 배경 지우고 테두리 4px로 고르게 → base-0, 피부색 4개 더(base-1~4: 예전 피부색 비율로), 귀만 떼어 ear-0~4 (귀 보이는 머리 위에 그림)
SKIN = [[248, 225, 221], [246, 210, 198], [229, 186, 169], [201, 152, 139], [143, 103, 96]]  # 피부 평균색 (예전 base-0~4에서 잼)
BASE_NEW = 'raw_user/base-new.webp'  # 2026-11-30 선생님이 새로 그린 기본 몸 (연한 갈색 테두리 그대로 씀): 예전 몸과 비율이 같아 크기만 줄여 같은 자리(머리 위 62, 발 383)에
if os.path.exists(BASE_NEW):
  src = Image.open(BASE_NEW).convert('RGBA'); sa = np.array(src)[..., 3] > 128; ys_, xs_ = np.nonzero(sa); sc_ = (383 - 62) / (ys_.max() - ys_.min())
  nb = src.resize((round(src.width * sc_), round(src.height * sc_)), Image.LANCZOS); b0i = Image.new('RGBA', (258, 386))
  b0i.alpha_composite(nb, (round(128.5 - (xs_.min() + xs_.max()) / 2 * sc_), round(62 - ys_.min() * sc_))); b0 = np.array(b0i).astype(float)
elif os.path.exists('raw_user/base-2x.png'):
  a = np.array(Image.open('raw_user/base-2x.png').convert('RGBA').crop((0, 0, 516, 772))).astype(float)
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > 200)
  lab, _ = ndimage.label(wh); out = np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)
  for _ in range(2): out |= ndimage.binary_dilation(out) & (a[..., :3].min(-1) > 170) & (a[..., 3] > 0)
  a[out, 3] = 0
  col, al = uniform(a[..., 3] > 128, a[..., :3], 2, R=4.0, D=4.5)  # 몸 테두리는 옷(3px)보다 조금 굵게 4px
  b0 = np.array(Image.fromarray(np.dstack([col, al * 255]).round().clip(0, 255).astype(np.uint8)).resize((258, 386), Image.LANCZOS)).astype(float)
if os.path.exists(BASE_NEW) or os.path.exists('raw_user/base-2x.png'):
  rgb = b0[..., :3]; pale = (b0[..., 3] > 0) & (rgb.min(-1) > 175) & (rgb[..., 0] - rgb[..., 2] < 14)  # 흰·회색
  lab, n = ndimage.label(pale); big = np.isin(lab, 1 + np.nonzero(ndimage.sum(pale, lab, range(1, n + 1)) > 60)[0])
  under = ndimage.binary_dilation(big, iterations=1) & (b0[..., 3] > 0) & (rgb.min(-1) > 120)  # 속옷(큰 흰 덩어리)만 그대로
  skin = (b0[..., 3] > 0) & ~under  # 나머지(피부·테두리 번짐·볼)는 피부색 비율로
  # 귀: 머리를 원으로 맞춰(귀 위쪽 줄들의 폭으로) 원 안쪽은 빼고, 귀 높이의 양옆만
  A = b0[..., 3] > 128; ys = np.array([y for y in range(66, 140) if A[y].any()]); w = np.array([np.ptp(np.nonzero(A[y])[0]) / 2 + .5 for y in ys])
  M = np.c_[2 * ys, np.ones_like(ys)]; (cy, c0), *_ = np.linalg.lstsq(M, w ** 2 + ys ** 2, rcond=None); R = np.sqrt(c0 + cy ** 2); cx = 128.5
  Y, X = np.mgrid[:386, :258]; dd = np.hypot(X - cx, Y - cy); side = (X < 75) | (X > 183)
  out = A & (dd > R + 2) & side & (Y > 120) & (Y < 220)  # 머리 원 밖으로 확실히 나온 곳 = 귀
  rows = np.nonzero(out.any(1))[0]; ear = A & (dd > R - 3) & side & (Y >= rows.min() - 1) & (Y <= rows.max() + 1)  # 귀 높이 안에서 머리 테두리에 붙은 데까지
  ear = ndimage.binary_dilation(ear, iterations=1) & (b0[..., 3] > 0)
  for k, sc in enumerate(SKIN):
    bk = b0.copy(); f = np.array(sc) / np.array(SKIN[0]); bk[skin, :3] = (rgb[skin] * f).clip(0, 255)
    # 코는 입 그림에 같이 (av/mouthnose.py, 2026-11-30) — 입마다 간격을 맞추려고 몸에서는 뺌
    Image.fromarray(bk.round().astype(np.uint8)).save(f'base-{k}.png', optimize=True)
    ek = bk.copy(); ek[~ear, 3] = 0; Image.fromarray(ek.round().astype(np.uint8)).save(f'ear-{k}.png', optimize=True)
# 모자·헬멧(raw_user/hat-N-2x.png → hair-N.png, 헤어 칸): 흰 털·이빨이 있어서 그림 밖과 이어진 흰색 + 얼굴 구멍(가운데 가장 큰 흰 덩어리)만 지우고 테두리 정리. 머리색은 안 칠함
HAT_HOLES, THIN = {28, 30, 31, 46}, {26}  # (44~47은 MINAREA로 방울 막음) 테두리 다시 그리면 방울처럼 됨. 28: 관자놀이·귀 앞에 갇힌 흰 배경, 46: 양 갈래와 얼굴 사이
LIGHT = {41, 42, 43, 44, 45, 46, 47, 48, 49}  # 밝은 머리(아이돌·티아라 웨이브): 거의 흰 하이라이트가 있어 아주 흰색(250↑)만 배경, 막힌 칸은 안 비움  # 한복 머리(귀 구멍이 흰 칸), 면류관
SPLIT = {}  # 예전: 한 장 그림을 이 줄에서 잘라 아래는 몸 뒤로. 복건은 이제 WRAP(아래)으로 나눔
SIDE = lambda a_, y0: (lambda m: np.where((np.arange(m.shape[0])[:, None] < y0 + 110) & ((np.arange(m.shape[1]) < 175) | (np.arange(m.shape[1]) > 340))[None, :], m, False))(ndimage.binary_dilation(hairy(a_), iterations=4))  # 챙 아래 얼굴 양옆 머리카락만 (턱 둘레 무늬는 빼고)  # 한 장으로 그린 모자: 이 줄(2배 판) 아래 자락은 몸 뒤로(hair-N-b.png), 머리카락(갈색)만 앞에 남김 (복건)
WHITEHAT = {56, 58}  # 흰 헬멧(닭·눈사람): 흰 몸이 배경과 같은 색이라 모양으로 오림 (아래)
MINAREA = {44, 45, 46, 47}  # 뾰족한 가닥 끝이 많은 머리: 작은 조각 버리고 테두리 (방울 안 생기게)
KEEPTHIN = {30, 31, 36, 37, 38, 40, 51}  # 궁중 여자 머리: 얼굴 옆 가는 애교머리 가닥은 테두리 다시 그리기에서 지워지므로 원래 그림에서 되살림
HAIRY = {32}  # 모자 밑으로 애교머리·구레나룻이 가늘게 나온 그림 (복건): 갈색 머리카락은 선으로 보고 벗기지 않음
hairy = lambda a_: (a_[..., 0] > a_[..., 2] + 10) & (a_[..., 0] >= a_[..., 1]) & (a_[..., 3] > 128)
for f in glob.glob('raw_user/hat-*-2x.png'):
  k = int(os.path.basename(f)[4:-7])
  src = Image.open(f); a = np.array(CUT(src.convert('RGBA'))).astype(float)
  if k in SPLIT: keep = np.zeros(a.shape[:2], bool); keep[:SPLIT[k]] = True; keep |= SIDE(a, SPLIT[k]); a[~keep, 3] = 0
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > (250 if k in LIGHT else 225))
  lab, n = ndimage.label(wh); edge = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])
  inner = [i for i in range(1, n + 1) if i not in edge]; face = max(inner, key=lambda i: (lab == i).sum()) if inner and k not in SPLIT and k not in LIGHT else -1  # 나눈 모자(복건)는 얼굴 자리가 아래로 트여 있음
  out = np.isin(lab, edge) & (lab > 0) | (lab == face)
  if k in HAT_HOLES: out |= np.isin(lab, [i for i in inner if (lab == i).sum() > 300])  # 귀 구멍처럼 막힌 흰 칸도 모두 비움
  if k in LIGHT:  # 밝은 머리: 막힌 흰 칸 중 둘레가 어두운 테두리인 것(가닥 사이에 갇힌 배경)만 비움. 둘레가 밝은 머리색이면 하이라이트라 둠
    lab2, n2 = ndimage.label((a[..., 3] < 30) | (a[..., :3].min(-1) > 235)); e2 = set(np.unique(np.r_[lab2[0], lab2[-1], lab2[:, 0], lab2[:, -1]]))
    for i in range(1, n2 + 1):
      if i in e2: continue
      m = lab2 == i; ring = ndimage.binary_dilation(m, iterations=2) & ~m
      if m.sum() >= 4 and a[ring, :3].mean() < 150: out |= m
  if k in MINAREA: out |= (a[..., :3].min(-1) > 235) & ndimage.binary_dilation(out, iterations=16 if k == 46 else 8)  # 가닥 끝 사이에 갇힌 흰 배경 (바깥 가까이만)
  if False: out |= (a[..., :3].min(-1) > 120)  # (예전 hair-30 그림의 관자놀이 점 지우기. 2026-11-30 새 그림은 애교머리를 살려야 해서 안 씀) & ndimage.binary_dilation(out, iterations=10) & (np.arange(a.shape[0])[:, None] < 320)  # 진한 갈색 머리: 관자놀이 가장자리 밝은 점(배경 번짐)은 배경으로 (비녀가 있는 아래쪽은 빼고)
  for _ in range(2): out |= ndimage.binary_dilation(out) & (a[..., :3].min(-1) > 170) & (a[..., 3] > 0)
  if k in WHITEHAT:  # 배경과 헬멧 흰색이 같아서 색 대신 모양으로: 테두리를 닫아 채운 실루엣 바깥 + 가운데 얼굴 구멍(2배 판 y330·x258이 든 칸)을 지움
    G = a[..., :3].min(-1) < 150; sil = ndimage.binary_fill_holes(ndimage.binary_closing(G, iterations=3))
    labw, _ = ndimage.label(~G & sil); out = ~sil | ((labw == labw[330, 258]) & (labw[330, 258] > 0))
  a[out, 3] = 0
  if k not in THIN:  # 가는 줄(면류관 구슬 줄)이 있는 그림은 테두리를 다시 그리지 않음 (다시 그리면 가는 선이 지워짐)
    a0 = a.copy(); col, al = uniform(a[..., 3] > 128, a[..., :3], 2, keep=hairy(a) if k in HAIRY else None, minarea=300 if k in MINAREA else 0); a = np.dstack([col, al * 255])
    if k in LIGHT: lab3, n3 = ndimage.label(a[..., 3] > 20); a[np.isin(lab3, [i for i in range(1, n3 + 1) if (lab3 == i).sum() < 120]), 3] = 0  # 머리에서 떨어진 작은 점(오린 자국)은 지움
    if k in KEEPTHIN: lost = (a0[..., 3] > 100) & ~ndimage.binary_dilation(a[..., 3] > 128, iterations=2); a[lost] = a0[lost]  # 새 테두리 밖으로 남은 가는 가닥은 원래 그림 그대로
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).resize(HALF(src.height), Image.LANCZOS).save(f'hair-{k}.png', optimize=True)
# 모자 뒷자락(raw_user/hatback-N-2x.png → hair-N-b.png): 몸 뒤에 깔리는 부분 (복건 아래 자락). 그림 밖과 이어진 흰색만 지우고 테두리 정리
HATBACK_JOIN = {}  # 예) {32: (280, 396, (90, 52), (426, 464))} (예전 복건, 지금은 한 장짜리 새 그림). 2배 캔버스: 채울 줄(위·아래), 왼쪽 바깥선(위→아래), 오른쪽 바깥선
for f in glob.glob('raw_user/hatback-*-2x.png') + [f'raw_user/hat-{k}-2x.png' for k in SPLIT]:
  k = int(os.path.basename(f).split('-')[1])
  src = Image.open(f); a = np.array(CUT(src.convert('RGBA'))).astype(float)
  if k in SPLIT: side = SIDE(a, SPLIT[k]); a[:SPLIT[k] - 12, 3] = 0; a[side, 3] = 0  # 챙 아래 자락만 (위 12줄은 챙 밑으로 겹치게)
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > 225)
  lab, _ = ndimage.label(wh); out = np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)
  for _ in range(2): out |= ndimage.binary_dilation(out) & (a[..., :3].min(-1) > 170) & (a[..., 3] > 0)
  a[out, 3] = 0
  if k in HATBACK_JOIN:  # 귀 바깥: 모자 챙 아래에서 자락 위까지 비어(지운 자국에 잘려) 있으면 챙 바깥선에서 자락 바깥선까지 곧게 이어 채움 (가운데는 머리에 가려짐)
    y0, y1, (l0, l1), (r0, r1) = HATBACK_JOIN[k]; navy = np.median(a[(a[..., 3] > 200) & (a[..., 2] > a[..., 0] + 25)][:, :3], 0)
    for y in range(y0, y1):
      t = (y - y0) / (y1 - y0); L, R = round(l0 + (l1 - l0) * t), round(r0 + (r1 - r0) * t)
      gap = a[y, L:R + 1, 3] < 200; a[y, L:R + 1][gap] = [*navy, 255]
  col, al = uniform(a[..., 3] > 128, a[..., :3], 2); a = np.dstack([col, al * 255])
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).resize(HALF(src.height), Image.LANCZOS).save(f'hair-{k}-b.png', optimize=True)
# 눈·입(raw_user/eye-N-2x.png, mouth-N-2x.png): 그림 밖과 이어진 흰색만 지우고(눈 속 반짝이는 그대로) 절반으로. 가는 선이라 테두리는 안 다시 그림
for f in glob.glob('raw_user/eye-*-2x.png') + glob.glob('raw_user/mouth-*-2x.png'):
  n = os.path.basename(f)[:-7]
  src = Image.open(f); a = np.array(CUT(src.convert('RGBA'))).astype(float)
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > 200)
  lab, _ = ndimage.label(wh); out = np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)
  a[..., 3] *= np.clip((255 - a[..., :3].min(-1)) / 40, 0, 1)  # 옅은 흰 번짐은 흰 만큼 투명하게
  a[out, 3] = 0
  if n in NUDGE: a = np.roll(a, NUDGE[n], 0)
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).resize(HALF(src.height), Image.LANCZOS).save(f'{n}.png', optimize=True)
# 긴 머리 길이 줄이기: 턱(y=205) 아래만 세로 75%로 (얼굴·귀 구멍은 그대로). 회색본도 같이
SHORT = [14, 15, 17, 18]  # 양 갈래 땋은 머리·양 갈래 웨이브·긴 생머리·앞머리 웨이브
for k in SHORT:
  for suf in ('', '-g'):
    h = Image.open(f'hair-{k}{suf}.png').convert('RGBA'); top = h.crop((0, 0, 258, 205)); bot = h.crop((0, 205, 258, 386)); bb = bot.getbbox()
    if not bb: continue
    bot = bot.crop((0, 0, 258, bb[3])).resize((258, int(bb[3] * .75)), Image.LANCZOS); o = Image.new('RGBA', (258, 386)); o.paste(top, (0, 0)); o.alpha_composite(bot, (0, 205)); o.save(f'hair-{k}{suf}.png', optimize=True)
# 정수리 높이 맞추기: 정수리(가운데 열에서 가장 위) ~ y=110(이마 위) 사이만 세로로 늘이거나 줄여 정수리를 y=CROWN에 (얼굴 둘레·귀 구멍은 그대로)
# 똥머리(0·1)·모자(12·13)·까까머리(16)·모히칸(23)·왕관·티아라 머리·모자 머리는 빼고
CROWN, PIN = 38, 110  # 정수리 = 양 갈래 웨이브 높이
for k in [k for k in range(24) if k not in (0, 1, 12, 13, 16, 23)] + [29, 40, 41, 44, 45, 46, 47, 48, 49]:  # 29~: 은발 웨이브·댕기·리본 웨이브·아이돌 머리 (왕관·티아라 머리, 모자 머리는 빼고)
  for suf in ('', '-g'):
    f = f'hair-{k}{suf}.png'
    if not os.path.exists(f): continue
    h = Image.open(f).convert('RGBA'); a = np.array(h)[..., 3] > 128; ys = np.nonzero(a[:, 110:148].any(1))[0]
    if not len(ys): continue
    top = ys.min(); y0 = np.nonzero(np.array(h)[..., 3].any(1))[0].min()  # 맨 위(삐죽 끝 포함)부터 함께 옮김
    if abs(top - CROWN) < 3: continue
    sc = (PIN - CROWN) / (PIN - top); seg = h.crop((0, y0, 258, PIN)); nh = max(1, round((PIN - y0) * sc))
    o = Image.new('RGBA', (258, 386)); o.paste(h.crop((0, PIN, 258, 386)), (0, PIN)); o.alpha_composite(seg.resize((258, nh), Image.LANCZOS), (0, PIN - nh)); o.save(f, optimize=True)
# 옷깃이 얼굴(턱 위)을 덮지 않게: 모든 상의에서 머리(몸 그림의 y<214 부분)와 겹친 곳을 지우고, 잘린 가장자리를 2px 테두리로 마무리 (여러 번 돌려도 같음)
INK_C = [98, 65, 69]  # 테두리 색 (outline.py와 같음)
HEAD = np.array(Image.open('base-0.png'))[..., 3] > 128; HEAD[214:] = False
for f in glob.glob('top-*.png'):
  a = np.array(Image.open(f).convert('RGBA')).astype(float); al = a[..., 3] > 20; cut = al & HEAD
  if cut.sum() < 4: continue
  a[cut, 3] = 0
  edge = ndimage.binary_dilation(cut, iterations=2) & ~cut & (a[..., 3] > 20)
  a[edge, :3] = INK_C; a[edge, 3] = 255
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).save(f, optimize=True)
# 펫(raw_user/pet-N-2x.png): 위 옷 처리로 만든 아바타 칸 그림(pet-N.png, 258×386)을 펫 칸(378×426, 아바타 칸은 왼쪽 60·위 40)으로 옮김. 아래로 넘치면 올림
for f in glob.glob('raw_user/pet-*-2x.png'):
  n = os.path.basename(f)[:-7]; a = np.array(Image.open(f).convert('RGBA')).astype(float)
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > 200); lab, _ = ndimage.label(wh)
  out = np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)
  for _ in range(2): out |= ndimage.binary_dilation(out) & (a[..., :3].min(-1) > 170) & (a[..., 3] > 0)
  a[out, 3] = 0; im = Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).resize((258, 416), Image.LANCZOS)
  bb = im.getbbox(); dy = min(0, 426 - (40 + bb[3]) - 2); c = Image.new('RGBA', (378, 426)); c.alpha_composite(im, (60, 40 + dy)); c.save(f'{n}.png', optimize=True)
# 쪽머리 구레나룻: 귀 앞 얼굴 가장자리에 머리 띠(위는 넓고 아래는 뾰족)를 매끈하게 붙이고 테두리를 다시 그림 (대머리 가발처럼 안 보이게)
SIDEBURN = []  # 예전 쪽머리(30·31)에 붙이던 구레나룻. 새 그림(2026-11-29)은 머리가 그려져 있어 안 붙임
B = np.array(Image.open('base-0.png'))[..., 3] > 128; Bd = ndimage.distance_transform_edt(B)  # 머리 가장자리에서 안쪽으로 거리
for k in SIDEBURN:
  h = np.array(Image.open(f'hair-{k}.png').convert('RGBA')).astype(float); H = h[..., 3] > 128
  hair = h[H & (h[..., :3].max(-1) < 120) & (h[..., :3].max(-1) > 45)][:, :3]; col = np.median(hair, 0)  # 머리카락 색 (장식·테두리 빼고)
  Y, X = np.mgrid[:386, :258]; Y0, Y1 = 90, 184
  t = np.clip((Y - Y0) / (Y1 - Y0), 0, 1); w = 16 * (1 - t) ** .8 + 1  # 띠 두께
  band = B & (Bd < w) & (Y >= Y0) & (Y < Y1) & (np.abs(X - 128.5) > 40)
  band = ndimage.gaussian_filter(band.astype(float), 1.2) > .5
  add = band & ~H; h[add, :3] = col; h[add, 3] = 255
  M = (h[..., 3] > 128) | band
  big = np.array(Image.fromarray(h.round().clip(0, 255).astype(np.uint8)).resize((516, 772), Image.LANCZOS)).astype(float)
  Mb = np.array(Image.fromarray((M * 255).astype(np.uint8)).resize((516, 772), Image.LANCZOS)) > 128
  c2, a2 = uniform(Mb, big[..., :3], 2, R=2.0, D=0)  # 테두리만 새로 (원래 그림 안쪽은 그대로)
  Image.fromarray(np.dstack([c2, a2 * 255]).round().clip(0, 255).astype(np.uint8)).resize((258, 386), Image.LANCZOS).save(f'hair-{k}.png', optimize=True)
# 모자 쓸 때 머리 가리개(cap-N-m.png, 258×420, 아래끝 맞춤): 모자 챙 위로 튀어나온 머리카락을 안 보이게. 불투명한 곳 = 머리를 그리는 곳
# 열마다 모자 맨 위 덩어리의 아래끝(챙) 위는 지움. 모자 밖 열은 가장 가까운 모자 가장자리 높이로. 장식처럼 작게 얹는 모자(베일 모자)는 안 만듦
CAPMASK_SKIP = {0, 13}  # 0(익선관)은 헤어 칸(hair-52)으로 옮김
for f in glob.glob('cap-*.png'):
  if not f[4:-4].isdigit() or int(f[4:-4]) in CAPMASK_SKIP: continue  # -m·-b 빼고
  c = Image.open(f).convert('RGBA'); o = Image.new('RGBA', (258, 420)); o.alpha_composite(c, (0, 420 - c.height)); M = np.array(o)[..., 3] > 128
  B = np.full(258, -1)
  for x in range(258):
    ys = np.nonzero(M[:, x])[0]
    if len(ys): y = ys[0]; B[x] = y + np.argmin(np.r_[M[y:, x], False]) - 3  # 첫 덩어리 아래끝 (3줄은 챙 밑으로 겹치게)
  xs = np.nonzero(B >= 0)[0]; B[:xs[0]] = B[xs[0]]; B[xs[-1] + 1:] = B[xs[-1]]
  B = ndimage.minimum_filter1d(B, 3)
  m = (np.arange(420)[:, None] >= B[None, :]).astype(float); m = ndimage.gaussian_filter(m, (0.8, 0))
  Image.fromarray(np.dstack([np.zeros((420, 258, 3)), m * 255]).astype(np.uint8)).save(f.replace('.png', '-m.png'), optimize=True)
# 한 장으로 그린 두건(복건): 얼굴(귀 빼고, 챙 아래)과 목 아래 몸에 겹친 자락만 몸 뒤(hair-N-b.png)로, 나머지는 앞(hair-N.png). 옆 자락이 귀·관자놀이를 그린 대로 꽉 덮음
WRAP = {}  # 예) {32: 112}. 복건은 선생님이 나눠 그린 두 장을 그대로 씀 (아래 AS_IS)  # 챙 아래끝 (1배 판 y)
BODY = np.array(Image.open('base-0.png'))[..., 3] > 128; EARM = np.array(Image.open('ear-0.png'))[..., 3] > 0; Y = np.arange(386)[:, None]
for k, y0 in WRAP.items():
  if os.path.exists(f'hair-{k}-b.png') and not np.array(Image.open(f'hair-{k}.png'))[..., 3][300:].any() is False: pass
  h = np.array(Image.open(f'hair-{k}.png').convert('RGBA')); b0 = np.array(Image.open(f'hair-{k}-b.png').convert('RGBA')) if os.path.exists(f'hair-{k}-b.png') else 0 * h
  h = np.where((b0[..., 3:] > h[..., 3:]), b0, h)  # 여러 번 돌려도 같게: 앞·뒤를 다시 합친 뒤 나눔
  back = (BODY & ~EARM & (Y >= y0) & (Y < 212) | BODY & (Y >= 212)) & ~ndimage.binary_dilation(hairy(h.astype(float)) & (h[..., :3].max(-1) < 170) & (Y < 180) & ((np.arange(258) < 100) | (np.arange(258) > 158))[None, :], iterations=2)  # 관자놀이 애교머리(진한 갈색)는 앞에
  fr = h.copy(); fr[back, 3] = 0; bk = h.copy(); bk[~back, 3] = 0
  lab, n = ndimage.label(fr[..., 3] > 0); small = np.isin(lab, [i for i in range(1, n + 1) if (lab == i).sum() < 40]); bk[small] = fr[small]; fr[small, 3] = 0  # 얼굴 위에 남은 작은 부스러기는 뒤로
  Image.fromarray(fr).save(f'hair-{k}.png', optimize=True); Image.fromarray(bk).save(f'hair-{k}-b.png', optimize=True)
# 선생님이 나눠 그린 그림을 그대로 씀(누끼만): 흰 배경만 지우고 절반으로. 테두리 다시 그리기·자르기 없음. 위 모자 처리보다 나중이라 덮어씀
AS_IS = {'hair-32': 'raw_user/bokgeon-front-2x.png', 'hair-32-b': 'raw_user/bokgeon-back-2x.png', 'hair-31': 'raw_user/hat-31-2x.png', 'hair-38': 'raw_user/hat-38-2x.png', 'hair-60': 'raw_user/hat-60-2x.png'}  # 38: 남바위·60: 대수머리도 같은 까닭. 31: 진주 땋은 쪽머리 (애교머리가 가늘어 테두리를 다시 그리면 꼬부랑해짐 → 그림 그대로, 정수리는 crown31.py, 테두리 색은 inkcolor.py)
AS_IS_HOLES = {'hair-31', 'hair-38', 'hair-60'}  # 막힌 큰 흰 칸(귀 자리)도 비움 (진주처럼 작은 흰 것은 둠)  # 복건: 모자(헤어 칸) · 아래 천(몸 뒤)
for n, f in AS_IS.items():
  src = Image.open(f); a = np.array(CUT(src.convert('RGBA'))).astype(float)
  wh = (a[..., 3] < 30) | (a[..., :3].min(-1) > 225)
  lab, _ = ndimage.label(wh); out = np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)
  for _ in range(2): out |= ndimage.binary_dilation(out) & (a[..., :3].min(-1) > 170) & (a[..., 3] > 0)
  if n in AS_IS_HOLES: out |= np.isin(lab, [i for i in range(1, lab.max() + 1) if (lab == i).sum() > 400])
  a[out, 3] = 0
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).resize(HALF(src.height), Image.LANCZOS).save(f'{n}.png', optimize=True)
# 따로 그린 헬멧(배경 없음, 크기 제각각 raw_user/helmet-N-src.png → hair-N.png): 가운데 흰 얼굴 구멍만 지우고, 그 구멍이 레이싱 헬멧(hair-55) 구멍과 같은 자리·폭이 되게 줄여 놓음 (귀가 안 나오게)
HOLE = (64, 193, 124)  # 얼굴 구멍: 왼쪽·오른쪽 x, 위 y (1배 판 258×386)
for f in glob.glob('raw_user/helmet-*-src.png'):
  k = int(os.path.basename(f).split('-')[1]); a = np.array(Image.open(f).convert('RGBA')).astype(float)
  lab, _ = ndimage.label((a[..., 3] > 0) & (a[..., :3].min(-1) > 225)); c = lab[a.shape[0] // 2, a.shape[1] // 2]
  hole = ndimage.binary_dilation(lab == c, iterations=1) & (a[..., :3].min(-1) > 170) if c else np.zeros(a.shape[:2], bool); a[hole, 3] = 0
  ys, xs = np.nonzero(lab == c); sc = (HOLE[1] - HOLE[0]) / (xs.max() - xs.min())
  im = Image.fromarray(a.round().astype(np.uint8)); im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
  o = Image.new('RGBA', (258, 386)); o.alpha_composite(im, (round(HOLE[0] - xs.min() * sc), round(HOLE[2] - ys.min() * sc))); o.save(f'hair-{k}.png', optimize=True)
# 배경(raw_user/bg-sheet-1.webp: 3×2 한 장) → bg-1~6.png (770×868 = 펫 칸 378×426과 같은 비율, 2배). 칸 사이 번진 줄(3px)은 빼고 잘라 비율 맞춰 키움. 256색으로 줄여 가볍게
BG_SHEET = ('raw_user/bg-sheet-1.webp', [0, 666, 1333, 2000], [0, 751, 1503], 1)  # 파일, 세로 칸 경계 x, 가로 칸 경계 y, 첫 번호
if os.path.exists(BG_SHEET[0]):
  sh = Image.open(BG_SHEET[0]).convert('RGB'); XS, YS, n = BG_SHEET[1], BG_SHEET[2], BG_SHEET[3]
  for r in range(len(YS) - 1):
    for c in range(len(XS) - 1):
      x0, x1, y0, y1 = XS[c] + (3 if c else 0), XS[c + 1] - (3 if c < len(XS) - 2 else 0), YS[r] + (3 if r else 0), YS[r + 1] - (3 if r < len(YS) - 2 else 0)
      w, h = x1 - x0, y1 - y0; R = 770 / 868
      if w / h > R: d = round((w - h * R) / 2); x0, x1 = x0 + d, x1 - d
      else: d = round((h - w / R) / 2); y0, y1 = y0 + d, y1 - d
      sh.crop((x0, y0, x1, y1)).resize((770, 868), Image.LANCZOS).quantize(256, dither=Image.Dither.NONE).save(f'bg-{n}.png', optimize=True); n += 1
# 배경 더(raw_user/bg-sheet-2~5.webp): 시트마다 칸 경계, 고른 칸 → 번호. fx = 가로로 자를 때 가운데 자리(0~1, 기본 .5). 같은 그림이 여러 장이면 더 예쁜 것만
BG_GRID = {2: ([0, 325, 651, 976], [0, 270, 544, 818, 1088]), 3: ([0, 325, 651, 976], [0, 270, 544, 818, 1088]), 4: ([0, 606, 1219], [0, 253, 516, 776, 1031, 1290]), 5: ([0, 593, 1183], [0, 258, 526, 799, 1051, 1330]), 6: ([0, 400, 800, 1200, 1600, 2000], [0, 451, 902])}
BG_PICK = [(6, 5, 0, 1), (7, 3, 0, 0), (8, 2, 0, 1), (9, 2, 0, 2), (10, 3, 1, 0), (11, 2, 1, 2), (12, 3, 1, 2), (13, 2, 2, 0), (14, 2, 2, 1), (15, 2, 2, 2), (16, 2, 3, 1), (17, 3, 3, 0), (18, 2, 3, 2),
           (19, 5, 0, 0), (20, 5, 1, 0), (21, 4, 1, 1), (22, 5, 2, 0), (23, 5, 1, 1), (24, 5, 2, 1), (25, 5, 3, 0, .8), (26, 5, 4, 0), (27, 4, 4, 1), (28, 5, 4, 1),
           (11, 6, 0, 2), (29, 6, 0, 0), (30, 6, 0, 1), (31, 6, 0, 3), (32, 6, 0, 4), (33, 6, 1, 0), (34, 6, 1, 1), (35, 6, 1, 2), (36, 6, 1, 3), (37, 6, 1, 4)]  # 11 피라미드는 오아시스 새 그림으로 (나중 줄이 덮어씀)  # (배경 번호, 시트, 줄, 칸[, fx]). 6 궁궐은 더 나은 새 그림으로
for n, sh_k, r, c, *fx in BG_PICK:
  XS, YS = BG_GRID[sh_k]; sh = Image.open(f'raw_user/bg-sheet-{sh_k}.webp').convert('RGB'); fx = fx[0] if fx else .5
  x0, x1 = XS[c] + (6 if c else 0), XS[c + 1] - (6 if c < len(XS) - 2 else 0); y0, y1 = YS[r] + (6 if r else 0), YS[r + 1] - (6 if r < len(YS) - 2 else 0)
  w, h = x1 - x0, y1 - y0; R = 770 / 868
  if w / h > R: cw = round(h * R); x0 = x0 + round(min(max(fx * w - cw / 2, 0), w - cw)); x1 = x0 + cw
  else: ch = round(w / R); y0 = y0 + (h - ch) // 2; y1 = y0 + ch
  sh.crop((x0, y0, x1, y1)).resize((770, 868), Image.LANCZOS).quantize(256, dither=Image.Dither.NONE).save(f'bg-{n}.png', optimize=True)
# 그림에 귀까지 그려 온 머리(hair-38 옥 장식 흑건): 분홍 귀와 그 테두리는 지움 (피부색마다 귀는 몸 그림이 그림). 떨어진 작은 점도 지움
EARCUT = {38: 175, 30: 175, 31: 175}
EARSOFT = {30, 31, 38}  # 귀 위로 애교머리 가닥이 지나가는 머리: 분홍 속만 지우고 진한 선(가닥·귀 테두리)은 둠  # 이 줄(1배 판, 아래끝 맞춘 420 높이) 아래의 분홍만
for k, y0 in EARCUT.items():
  a = np.array(Image.open(f'hair-{k}.png').convert('RGBA')).astype(int)
  pink = (a[..., 3] > 100) & (a[..., 0] > 170) & (a[..., 0] - a[..., 2] > 15) & (a[..., 1] > 110) & (a[..., 1] < 215) & (a[..., 0] - a[..., 1] > 15) & (a[..., 2] > a[..., 1] - 20); pink[:y0] = False  # 금색(파랑이 훨씬 낮음)은 빼고
  a[(ndimage.binary_dilation(pink, iterations=4) & (a[..., :3].max(-1) < 200) if k not in EARSOFT else False) | ndimage.binary_dilation(pink, iterations=1) & (a[..., :3].max(-1) > 110), 3] = 0
  lab, n = ndimage.label(a[..., 3] > 20); a[np.isin(lab, [i for i in range(1, n + 1) if (lab == i).sum() < 12]), 3] = 0
  Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(f'hair-{k}.png', optimize=True)
# 한복 신발 버선 메우기 (shoes-N.png): 흰 버선·짚신 끈 사이가 비어 다리가 비치던 것 → 신발 모양(닫아서 채움) 안의 빈 곳·반투명한 곳을 흰 버선색으로. 몇 번 돌려도 같음
SOCKFILL = {49, 50, 52, 54, 55, 56}
for k in SOCKFILL:
  f = f'shoes-{k}.png'
  if not os.path.exists(f): continue
  a = np.array(Image.open(f).convert('RGBA')).astype(float); m = a[..., 3] > 60
  full = ndimage.binary_fill_holes(ndimage.binary_closing(m, iterations=4)); sil = full & ~ndimage.binary_dilation(~full, iterations=2)  # 바깥 2px(테두리 번짐)은 빼고 안쪽만
  fill = sil & (a[..., 3] < 250); al = a[..., 3:] / 255
  a[fill, :3] = (a[fill, :3] * al[fill] + np.array([248, 248, 250]) * (1 - al[fill])); a[fill, 3] = 255
  Image.fromarray(a.round().clip(0, 255).astype(np.uint8)).save(f, optimize=True)
