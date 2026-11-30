# eyewhite.py 다음에 한 번 (av/ 안에서): python eyeplace.py ./ ./
# 눈 자리 맞추기 (eyewhite.py 다음에 한 번): python eyeplace.py 입력폴더/ 출력폴더/
# 규칙: ① 눈 바깥 꼬리 ~ 관자놀이 거리는 늘 같게 (얼굴 가운데에서 OUT) ② 두 눈 높이는 늘 같게 (눈 가운데 y = CY)
#  큰 눈은 미간이 GAP(기본 눈 정도)보다 좁아지지 않게 (꼬리를 맞추면 두 눈이 붙음)
#  점·X·><처럼 폭이 좁은 눈은 꼬리 대신 가운데를 기본 눈 가운데에 (꼬리에 맞추면 미간이 벌어짐)
# 눈 = 반쪽에서 가장 큰 덩어리 (눈썹·눈물·땀·반짝이 빼고). 반쪽을 눈썹·눈물과 함께 통째로 옮김
from PIL import Image; import numpy as np; from scipy import ndimage
import sys
SRC,DST=sys.argv[1],sys.argv[2]; N=40
C=128; OUT=49; CY=168; NARROW=24; GAP=26; MID=OUT-17   # 얼굴 가운데 x (base 얼굴 폭 42~214). 기본 눈(eye-0) 바깥 꼬리 49, 가운데 y 168, 눈 반폭 17
def eye(h):
  lab,n=ndimage.label(ndimage.binary_dilation(h,iterations=1)); sz=ndimage.sum(h,lab,range(1,n+1))
  return h&(lab==1+int(np.argmax(sz)))
for k in range(N):
  a=np.array(Image.open(f'{SRC}eye-{k}.png')); al=a[...,3]>60; out=np.zeros_like(a); log=[]
  for side in (0,1):
    half=a.copy(); h=al.copy()
    if side==0: half[:,C:]=0; h[:,C:]=False
    else: half[:,:C]=0; h[:,:C]=False
    ys,xs=np.where(eye(h)); w=xs.max()-xs.min()
    if w<NARROW: dx=(C-MID)-(xs.min()+xs.max())/2 if side==0 else (C+MID)-(xs.min()+xs.max())/2
    else:
      dx=(C-OUT)-xs.min() if side==0 else (C+OUT-1)-xs.max()
      if side==0: dx=min(dx,(C-GAP//2-1)-xs.max())   # 큰 눈: 미간이 GAP보다 좁아지면 거기서 멈춤
      else: dx=max(dx,(C+GAP//2)-xs.min())
    dy=CY-(ys.min()+ys.max())/2
    out=np.maximum(out,np.roll(np.roll(half,round(dy),0),round(dx),1)); log.append((round(dx),round(dy),w))
  Image.fromarray(out).save(f'{DST}eye-{k}.png',optimize=True); print(k,log)
