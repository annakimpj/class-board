# 진주 땋은 쪽머리(hair-31) 정수리 높이기: hairuser.py '정수리 높이 맞추기'와 같은 방식으로 정수리~이마 위(PIN)만 세로로 늘여 정수리를 CROWN으로
# python crown31.py av폴더/ 출력폴더/
from PIL import Image; import numpy as np; import sys, os
AV,OUT=sys.argv[1],sys.argv[2]
CROWN, PIN = 24, 110   # 다른 머리(38)보다 14 높게: 땋은 머리가 정수리에 납작하게 붙어 보이던 것
# 그림판이 516×900(→ 258×420)이면 위 여백 34만큼 아래로: 같은 자리
for suf in ('', '-g'):
  f=f'hair-31{suf}.png'
  if not os.path.exists(AV+f): continue
  h=Image.open(AV+f).convert('RGBA'); off=h.height-386; CROWN_, PIN_ = CROWN+off, PIN+off; a=np.array(h)[...,3]>128; top=np.nonzero(a[:,110:148].any(1))[0].min(); y0=np.nonzero(np.array(h)[...,3].any(1))[0].min()
  sc=(PIN_-CROWN_)/(PIN_-top); seg=h.crop((0,y0,258,PIN_)); nh=max(1,round((PIN_-y0)*sc))
  o=Image.new('RGBA',(258,h.height)); o.paste(h.crop((0,PIN_,258,h.height)),(0,PIN_)); o.alpha_composite(seg.resize((258,nh),Image.LANCZOS),(0,PIN_-nh)); o.save(OUT+f,optimize=True)
  print(f,'top',top,'->',CROWN_)
