# 소품(deco-N.png): 족자·네온사인(벽, 아바타 왼쪽 위)과 날씨(칸 전체에 내림). 그림판 = 펫 칸 378×426의 2배 756×852
# 족자: 옛날 족자 모양(금빛 비단 위아래·흰 비단 띠·종이·나무 축)에 궁서체 세 글자를 세로로 + 빨간 낙관
# 네온: 검은 판 위에 빛 번지는 세로 글자 (반짝임은 avatar.js CSS)
# 날씨: 위아래가 이어지는 무늬 (avatar.js에서 아래로 흘려 내림)
import random, math, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H = 756, 852
GUNG = ImageFont.truetype(r'C:\Windows\Fonts\batang.ttc', 64, index=2)  # 궁서
BOLD = r'C:\Windows\Fonts\malgunbd.ttf'
SCROLL = ['강아지', '고양이', '사랑해', '응원해', '우리반', '화이팅', '최고야', '고마워', '힘내자', '행복해']  # deco-1~10
NEON = [('화이팅', (255, 80, 170)), ('사랑해', (255, 60, 90)), ('최고야', (255, 210, 60)), ('우리반', (60, 220, 255)), ('응원해', (90, 255, 140)), ('힘내자', (255, 150, 50)), ('고마워', (190, 120, 255))]  # deco-11~17
WEATHER = ['눈', '벚꽃', '비', '반짝이', '하트', '단풍']  # deco-18~23

def brocade(d, box, rnd):  # 금빛 비단: 올리브 금색 바탕에 작은 소용돌이 무늬
  x0, y0, x1, y1 = box; d.rectangle(box, fill=(128, 112, 52))
  for y in range(y0 + 4, y1, 12):
    for x in range(x0 + (6 if (y // 12) % 2 else 0), x1, 12):
      d.arc((x - 4, y - 4, x + 4, y + 4), rnd.randint(0, 180), rnd.randint(200, 360), fill=(196, 172, 92), width=1)
  d.rectangle(box, outline=(92, 78, 34), width=1)

def scroll(text):
  im = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(im); rnd = random.Random(text)
  X0, X1, cx = 16, 136, 76
  sh = Image.new('RGBA', (W, H)); ImageDraw.Draw(sh).rectangle((X0 + 6, 40, X1 + 6, 470), fill=(0, 0, 0, 70)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))  # 벽 그림자
  d.line((X0 + 10, 30, cx, 8, X1 - 10, 30), fill=(60, 40, 30), width=2); d.ellipse((cx - 4, 4, cx + 4, 12), fill=(90, 70, 50))  # 걸이 끈·못
  brocade(d, (X0, 34, X1, 108), rnd); brocade(d, (X0, 108, X0 + 8, 404), rnd); brocade(d, (X1 - 8, 108, X1, 404), rnd); brocade(d, (X0, 404, X1, 456), rnd)
  for y0 in (108, 384): d.rectangle((X0 + 8, y0, X1 - 8, y0 + 20), fill=(232, 228, 214)); [d.arc((x - 3, y0 + 6, x + 3, y0 + 14), 0, 270, fill=(214, 208, 190)) for x in range(X0 + 14, X1 - 8, 9)]  # 흰 비단 띠
  paper = np.full((256, X1 - X0 - 16, 3), (244, 236, 216), float); paper += np.random.default_rng(len(text)).normal(0, 3, paper.shape)  # 종이 결
  im.paste(Image.fromarray(paper.clip(0, 255).astype(np.uint8)), (X0 + 8, 128))
  for i, ch in enumerate(text):  # 궁서 세 글자 세로로 (먹: 살짝 번지게)
    t = Image.new('RGBA', (W, H)); td = ImageDraw.Draw(t); y = 140 + i * 76
    td.text((cx, y + 34), ch, font=GUNG, fill=(22, 20, 24, 255), anchor='mm')
    im.alpha_composite(t.filter(ImageFilter.GaussianBlur(.6)))
  d.rectangle((X0 + 14, 352, X0 + 26, 364), fill=(196, 40, 36)); d.rectangle((X0 + 16, 354, X0 + 24, 362), outline=(244, 200, 190), width=1)  # 낙관
  for y0, y1 in ((26, 36), (456, 468)):  # 나무 축 (아래는 양 끝 검은 마개)
    d.rounded_rectangle((X0 - 2, y0, X1 + 2, y1), 4, fill=(70, 48, 34), outline=(40, 26, 20))
  d.rounded_rectangle((X0 - 12, 455, X0 + 2, 469), 5, fill=(24, 24, 32)); d.rounded_rectangle((X1 - 2, 455, X1 + 12, 469), 5, fill=(24, 24, 32))
  return im

def neon(text, col):
  im = Image.new('RGBA', (W, H)); f = ImageFont.truetype(BOLD, 84); cx = 84
  ImageDraw.Draw(im).rounded_rectangle((cx - 68, 18, cx + 68, 348), 20, fill=(14, 12, 24, 215), outline=(60, 60, 80, 255), width=2)  # 검은 판
  t = Image.new('RGBA', (W, H)); td = ImageDraw.Draw(t)
  for i, ch in enumerate(text): td.text((cx, 76 + i * 104), ch, font=f, fill=col + (255,), anchor='mm', stroke_width=4, stroke_fill=col + (255,))
  for r, a in ((18, .9), (8, 1.0)): g = t.filter(ImageFilter.GaussianBlur(r)); g.putalpha(g.split()[3].point(lambda v: int(min(255, v * a * 1.6)))); im.alpha_composite(g)  # 빛 번짐
  im.alpha_composite(t)
  core = Image.new('RGBA', (W, H)); cd = ImageDraw.Draw(core); light = tuple(min(255, c + (255 - c) * 7 // 10) for c in col)
  for i, ch in enumerate(text): cd.text((cx, 76 + i * 104), ch, font=f, fill=light + (255,), anchor='mm')
  im.alpha_composite(core); return im

def weather(kind):
  im = Image.new('RGBA', (W, H)); rnd = random.Random(kind)
  def put(fn, n):  # 위아래로 이어지게: 위·아래 경계에 걸친 건 반대쪽에도 그림
    for _ in range(n):
      x, y = rnd.uniform(0, W), rnd.uniform(0, H)
      for dy in (-H, 0, H): fn(x, y + dy)
  layer = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(layer)
  if kind == '눈':
    def f(x, y): r = rnd.choice((5, 6, 8, 10)); d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255, 235))
    put(f, 80); layer = layer.filter(ImageFilter.GaussianBlur(1.2))
  elif kind == '벚꽃':
    def f(x, y):
      p = Image.new('RGBA', (40, 40)); ImageDraw.Draw(p).ellipse((4, 12, 36, 28), fill=(255, 176, 202, 245)); ImageDraw.Draw(p).ellipse((9, 17, 22, 23), fill=(255, 214, 228, 255))
      p = p.rotate(rnd.uniform(0, 360)); layer.alpha_composite(p, (int(x) - 20, int(y) - 20)) if -40 < y < H - 1 and -40 < x < W - 1 else None
    put(f, 44)
  elif kind == '비':
    def f(x, y): l = rnd.uniform(36, 56); d.line((x, y, x - l * .25, y + l), fill=(180, 215, 255, 190), width=3)
    put(f, 90)
  elif kind == '반짝이':
    def f(x, y):
      r = rnd.choice((9, 12, 16)); c = rnd.choice(((255, 236, 140, 255), (255, 255, 255, 255), (255, 200, 240, 255)))
      d.polygon([(x, y - r), (x + r * .28, y - r * .28), (x + r, y), (x + r * .28, y + r * .28), (x, y + r), (x - r * .28, y + r * .28), (x - r, y), (x - r * .28, y - r * .28)], fill=c)
    put(f, 32)
  elif kind == '하트':
    def f(x, y):
      r = rnd.choice((11, 14, 17)); c = rnd.choice(((255, 110, 150, 235), (255, 160, 190, 235), (240, 70, 110, 235)))
      d.ellipse((x - r, y - r * .6, x, y + r * .4), fill=c); d.ellipse((x, y - r * .6, x + r, y + r * .4), fill=c); d.polygon([(x - r * .97, y), (x + r * .97, y), (x, y + r * 1.1)], fill=c)
    put(f, 26)
  elif kind == '단풍':
    def f(x, y):
      r = rnd.choice((14, 17, 20)); c = rnd.choice(((235, 90, 40, 240), (250, 160, 40, 240), (200, 50, 40, 240))); a0 = rnd.uniform(0, 6.28)
      pts = [(x + (r if k % 2 == 0 else r * .45) * math.cos(a0 + k * math.pi / 5), y + (r if k % 2 == 0 else r * .45) * math.sin(a0 + k * math.pi / 5)) for k in range(10)]
      d.polygon(pts, fill=c)
    put(f, 28)
  im.alpha_composite(layer); return im

if __name__ == '__main__':
  n = 1
  for t in SCROLL: scroll(t).save(f'deco-{n}.png', optimize=True); n += 1
  for t, c in NEON: neon(t, c).save(f'deco-{n}.png', optimize=True); n += 1
  for k in WEATHER: weather(k).save(f'deco-{n}.png', optimize=True); n += 1
  print('deco 1 ~', n - 1)
