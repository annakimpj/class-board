# 교사일지 릴스 배경음 (직접 합성, 저작권 걱정 없음): 80bpm, 한 마디 3초, C-Am-F-G 잔잔한 피아노풍 + 장면 바뀔 때 톡
import numpy as np, wave, sys
SR=44100; D=21.0; n=int(SR*D); y=np.zeros(n)
f=lambda m:440*2**((m-69)/12)
def note(t,m,dur,v=.2,bright=1.0):
    i=int(t*SR); k=min(n-i,int((dur+1.2)*SR)); tt=np.arange(k)/SR
    env=np.exp(-tt*2.2)*np.minimum(1,tt*200)
    s=sum(a*np.sin(2*np.pi*f(m)*h*tt) for h,a in [(1,1),(2,.35*bright),(3,.12*bright),(4,.05*bright)])
    y[i:i+k]+=v*env*s
B=.75; chords=[[48,55,64,67],[45,52,60,64],[41,48,57,60],[43,50,59,62]]
mel=[[72,76,79,76],[72,76,72,69],[69,72,77,72],[71,74,79,74]]
for bar in range(7):
    c=chords[bar%4]; t0=bar*4*B
    for j,m in enumerate(c): note(t0+j*.03,m,2.8,.07,.4)
    for b in range(4):
        if bar==0 and b<2: continue
        note(t0+b*B,mel[bar%4][b],.6,.09)
        if b%2: note(t0+b*B+B/2,mel[bar%4][(b+1)%4]+12,.3,.035)
for t in [4.5,7.5,10.5,13.5,17.25]:  # 장면 바뀔 때 톡
    i=int(t*SR); tt=np.arange(int(.12*SR))/SR; y[i:i+len(tt)]+=.18*np.exp(-tt*45)*np.sin(2*np.pi*1400*tt*(1-tt*2))
i=int(15.4*SR); tt=np.arange(int(.9*SR))/SR  # 다듬기 반짝
for k,fr in enumerate([2093,2637,3136,4186]): j=i+int(k*.06*SR); y[j:j+len(tt)]+=.05*np.exp(-tt*6)*np.sin(2*np.pi*fr*tt)
fade=np.ones(n); fo=int(2*SR); fade[-fo:]=np.linspace(1,0,fo); y*=fade
y=y/np.max(np.abs(y))*.8
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
