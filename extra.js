var strokes=[],warna='#ff2d75',coretAktif=false;
function coret(g){g.lineCap=g.lineJoin='round';for(const s of strokes){g.strokeStyle=s.c;g.shadowColor=s.c;g.shadowBlur=c.width/80;g.lineWidth=c.width/110;g.beginPath();s.p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](a,b));g.lineTo(s.p.at(-1)[0]+.1,s.p.at(-1)[1]);g.stroke()}g.shadowBlur=0}
(()=>{const down=c.onpointerdown,move=c.onpointermove,up=c.onpointerup;let line;
c.onpointerdown=e=>{if(!coretAktif)return down(e);sel=null;line={c:warna,p:[pos(e)]};strokes.push(line);c.setPointerCapture(e.pointerId);draw()};
c.onpointermove=e=>{if(!coretAktif)return move(e);if(line){line.p.push(pos(e));draw()}};
c.onpointerup=c.onpointercancel=e=>{if(!coretAktif)return up(e);line=null;keep()};
$('#doodle').onclick=e=>{coretAktif=!coretAktif;e.target.classList.toggle('on',coretAktif);$('#pena').hidden=!coretAktif;sel=null;draw()};
for(const w of['#ff2d75','#ffe45e','#35e6ff','#7b2ff7','#39ff14','#ffffff','#111111']){const b=document.createElement('button');b.className='dot';b.style.background=w;b.title=w;b.onclick=()=>warna=w;$('#pena').append(b)}
$('#undo').onclick=()=>{strokes.pop();draw();keep()}})();
// Foto hidup: klip saat hitung mundur diputar di dalam bingkai
let film;var klip=[];
$('#video').onclick=async()=>{const b=$('#video');if(!window.MediaRecorder||!c.captureStream){b.textContent='Video belum didukung di browser ini';return}
b.disabled=true;b.textContent='🎞️ Merekam…';$('#simpanvideo').hidden=true;
const k=720/c.width,o=mk(720,Math.round(c.height*k/2)*2),g=o.getContext('2d'),type=['video/mp4','video/webm'].find(t=>MediaRecorder.isTypeSupported(t)),gerak=frame.slots.map((_,i)=>klip[i].map(f=>grade(f,F[filter])));
const lukis=t=>{g.setTransform(k,0,0,k,0,0);g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);const z0=c.width/frame.w;
frame.slots.forEach((r,i)=>{const[a,b,w,h]=r.map(n=>n*z0),s=gerak[i][t%gerak[i].length],z=Math.max(w/s.width,h/s.height),sw=w/z,sh=h/z;g.drawImage(s,(s.width-sw)/2,(s.height-sh)/2,sw,sh,a,b,w,h)});
g.drawImage(frame.img,0,0,c.width,c.height);for(const p of placed){const h=p.w*p.img.height/p.img.width;g.save();g.translate(p.x,p.y);g.rotate((p.r||0)*Math.PI/180);g.drawImage(p.img,-p.w/2,-h/2,p.w,h);g.restore()}coret(g)};
let t=0;lukis(0);const rec=new MediaRecorder(o.captureStream(30),type?{mimeType:type,videoBitsPerSecond:5e6}:{}),data=[];rec.ondataavailable=e=>data.push(e.data);
rec.onstop=()=>{const mime=rec.mimeType.split(';')[0]||'video/webm';film=new File(data,'dewafoto-hidup.'+(mime.includes('mp4')?'mp4':'webm'),{type:mime});b.disabled=false;b.textContent='🎞️ Buat lagi';$('#simpanvideo').hidden=false};
rec.start();const tick=setInterval(()=>{lukis(++t);if(t>=60){clearInterval(tick);rec.stop()}},100)};
$('#flipshot').addEventListener('click',()=>{klip=klip.map(a=>a&&a.map(f=>toCanvas(f,true)))});
// Mode foto hidup di HP memakai kamera web
var hidup=false;
$('#live').onclick=e=>{if(busy)return;hidup=!hidup;e.target.classList.toggle('on',hidup);document.body.classList.toggle('live',hidup);if(hidup)camera();else{v.srcObject?.getTracks().forEach(t=>t.stop());v.srcObject=null}};
if(matchMedia('(pointer:coarse)').matches)$('#live').hidden=false;
$('#simpanvideo').onclick=async()=>{const a=document.createElement('a');a.href=URL.createObjectURL(film);a.download=film.name;a.click()};
// Animasi hasil foto
function munculkan(){$('#video').hidden=!frame.slots.every((_,i)=>klip[i]?.length);c.animate([{transform:'translateY(-60%) scale(.7) rotate(-6deg)',opacity:0,clipPath:'inset(100% 0 0 0)'},{transform:'translateY(3%) scale(1.03) rotate(1deg)',opacity:1,clipPath:'inset(0)',offset:.8},{transform:'none'}],{duration:1400,easing:'cubic-bezier(.2,.8,.3,1)'})}
function rayakan(){c.animate([{transform:'none'},{transform:'scale(1.08) rotate(-3deg)'},{transform:'scale(1.08) rotate(3deg)'},{transform:'none'}],900);
const t=document.createElement('div');t.className='sukses';t.textContent='🎉 Foto kamu siap!';document.body.append(t);setTimeout(()=>t.remove(),2200);
for(let i=0;i<90;i++){const p=document.createElement('i');p.className='confetti';p.textContent=['💖','✨','⭐','🎀','🎉','🦋'][i%6];document.body.append(p);const a=Math.random()*6.28,r=150+Math.random()*350;p.animate([{transform:'translate(0,0) scale(.3)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) rotate(${a*200}deg) scale(1.3)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*r*1.1}px,${Math.sin(a)*r+350}px)`,opacity:0}],{duration:1800+Math.random()*800,easing:'ease-out',fill:'forwards'}).onfinish=()=>p.remove()}}
// Pop-up hasil: simpan langsung atau bagikan
$('#save').textContent='🎁 Lihat & unduh hasil';
$('#save').onclick=()=>{draw(true);c.toBlob(blob=>{draw();const file=new File([blob],`dewafoto-${Date.now()}.jpg`,{type:'image/jpeg'}),url=URL.createObjectURL(blob),m=document.createElement('div');m.className='hasil';
m.innerHTML='<div class="kartu"><button class="x" aria-label="Tutup">✕</button><h2>Terima kasih! 💖</h2><p>Foto kerenmu sudah siap</p><img alt="Hasil foto"><div class="row"><button class="simpan">⬇️ Simpan Foto</button><button class="b">📤 Bagikan</button></div><small>Di iPhone, tekan lama foto lalu pilih simpan supaya masuk galeri.</small></div>';
const q=s=>m.querySelector(s);q('img').src=url;document.body.append(m);rayakan();
q('.x').onclick=()=>{m.remove();URL.revokeObjectURL(url)};
q('.simpan').onclick=()=>{const a=document.createElement('a');a.href=url;a.download=file.name;a.click();wipe();q('.simpan').textContent='✅ Diunduh'};
if(!navigator.canShare?.({files:[file]}))q('.b').hidden=true;
q('.b').onclick=async()=>{try{await navigator.share({files:[file]})}catch(e){}}},'image/jpeg',.95)};
