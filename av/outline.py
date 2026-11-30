# 옷 테두리 통일: 시트마다 다른 원래 바깥 선을 벗기고, 같은 굵기의 검정 선을 새로 그림 (tops.py, bottoms.py가 씀)
import numpy as np; from scipy import ndimage
INK=np.array([98,65,69.])  # 테두리 색: 새 기본 몸과 같은 연한 갈색 (2026-11-30, 예전 45,34,38)
def ramp(m,s=1.0): return np.clip((ndimage.gaussian_filter(m.astype(float),s)-.5)*3+.5,0,1)
def uniform(a, rgb, S, R=3.0, D=3.0, keep=None, minarea=0):
  # a: 옷 자리(bool), rgb: 색. 2배 캔버스. R: 새 선 굵기, D: 벗길 원래 선 두께 (둘 다 출력 px). keep: 선으로 보고 벗기면 안 되는 곳 (가는 머리카락 등)
  din=ndimage.distance_transform_edt(a)
  strip=a&(rgb.max(-1)<120)&(din<=D*S)          # 가장자리의 어두운 픽셀 = 원래 선
  if keep is not None: strip&=~keep
  inner=ndimage.gaussian_filter(ndimage.binary_opening(a&~strip,iterations=1).astype(float),1.2*S)>.5  # 계단 진 가장자리를 매끈하게
  if minarea:  # 가는 가닥 끝에 남은 작은 조각은 버림 (조각마다 테두리 고리가 생겨 방울처럼 보임)
    lab,n=ndimage.label(inner); sz=ndimage.sum(inner,lab,range(1,n+1)); inner&=np.isin(lab,1+np.nonzero(sz>=minarea)[0])
    ho=ndimage.binary_fill_holes(inner)&~inner; lab,n=ndimage.label(ho); sz=ndimage.sum(ho,lab,range(1,n+1)); fill=np.isin(lab,1+np.nonzero(sz<minarea)[0]); inner|=fill  # 작은 구멍도 메움 (구멍 둘레에도 고리가 생김)
    if fill.any(): _,ix=ndimage.distance_transform_edt(fill|~a,return_indices=True); rgb=rgb.copy(); rgb[fill]=rgb[ix[0][fill],ix[1][fill]]  # 메운 곳은 둘레 색으로
  sil=ndimage.distance_transform_edt(~inner)<=R*S  # 안쪽 + 고른 굵기 선
  _,idx=ndimage.distance_transform_edt(~inner,return_indices=True); col=rgb[idx[0],idx[1]]
  body=ramp(inner)[...,None]
  return body*col+(1-body)*INK, ramp(sil)
