# 대수머리(hair-60) 이마 머리선 다듬기: 머리선 안쪽의 밝은 띠를 빼고, 울퉁불퉁한 머리선을 매끈하게 한 뒤 고른 검정 테두리
# 머리카락 무늬·댕기는 그대로. python hairline60.py av폴더/ 출력폴더/
from PIL import Image; import numpy as np; from scipy import ndimage
import sys
AV,OUT=sys.argv[1],sys.argv[2]
INK=np.array([98,65,69.])  # 새 테두리 색 (outline.py와 같음)
a=np.array(Image.open(AV+'hair-60.png')).astype(float); H,W=a.shape[:2]   # 420 (위로 34 큼)
face=np.vstack([np.zeros((H-386,W),bool),np.array(Image.open(AV+'base-0.png'))[...,3]>128])
yy,xx=np.mgrid[:H,:W]
zone=ndimage.binary_dilation(face,iterations=4)&(yy<34+178)&(yy>34+60)&(xx>50)&(xx<208)   # 이마 둘레 머리선
A=a[...,3]>128; rgb=a[...,:3]; lum=rgb@[.299,.587,.114]
pale=A&zone&(lum>78)&(rgb.max(-1)-rgb.min(-1)<80)&(ndimage.distance_transform_edt(A)<=8)&((xx<110)|(xx>150))   # 머리선 안쪽 밝은 띠 (가운데 댕기 흰 줄은 빼고)
m=A&~pale
sm=ndimage.gaussian_filter(ndimage.binary_closing(ndimage.binary_opening(m,iterations=2),iterations=2).astype(float),3.0)>.5   # 머리선 매끈하게 (밝은 띠를 뺀 자리의 들쭉날쭉·점 없앰)
m=np.where(zone,sm,m)
core=m&~ndimage.binary_erosion(m,iterations=0) if False else m
_,ix=ndimage.distance_transform_edt(~(A&~pale),return_indices=True)    # 새로 덮인 곳은 가까운 머리 색
out=a.copy(); out[...,:3]=rgb[ix[0],ix[1]]; out[A&~pale,:3]=rgb[A&~pale]
edge=m&zone&~ndimage.binary_erosion(m,iterations=2)&ndimage.binary_dilation(~m&face,iterations=3)  # 이마와 닿은 머리선 = 테두리
f=np.clip(ndimage.gaussian_filter(edge.astype(float),.5)*1.4,0,.95)[...,None]
out[...,:3]=out[...,:3]*(1-f)+INK*f
al=np.where(zone,np.clip(ndimage.gaussian_filter(m.astype(float),.7)*1.2,0,1)*255,a[...,3]*m)
out[...,3]=al
Image.fromarray(out.round().clip(0,255).astype(np.uint8)).save(OUT+'hair-60.png',optimize=True)
