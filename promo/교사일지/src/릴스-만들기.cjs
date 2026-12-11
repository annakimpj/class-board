// node src/릴스-만들기.cjs 배경음.wav 결과.mp4  → 릴스.html을 30fps로 한 장씩 찍어 ffmpeg로 묶음
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
const [wav,out]=process.argv.slice(2),FPS=30,D=21;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve(__dirname,'릴스.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+FPS,'-i','-','-i',wav,'-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<FPS*D;i++){await p.evaluate(t=>R(t),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();})();
