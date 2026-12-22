const $=s=>document.querySelector(s),c=$('#c'),x=c.getContext('2d'),v=$('#v');
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const load=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
let mirror=true,facing='user',frame,shots=[],done=[],placed=[],sel=null,filter=0,busy=false;
// [nama, terang, kontras, saturasi, hangat, angkat bayangan]
const F=[['Asli',1,1,1,0,0],['Glowing',1.03,.98,1.05,4,8,[4,0,2],.78,.3],['Cerah Mulus',1.05,.95,1,2,12,[3,2,3],.8,.4],['Peach',1.03,.97,1.08,12,8,[8,2,-2],.82,.2],['Rosy',1.03,.97,1.06,4,8,[10,-2,6],.82,.25],['Korea',1.05,.93,.95,-4,14,[2,2,6],.8,.35],['Lembut',1.04,.93,1.03,5,10],['Hangat',1.02,1.02,1.08,14,4],['Sejuk',1.02,1.03,.98,-12,4],['Film',1,.92,.82,8,20],['Hitam putih',1.02,1.1,0,0,6],['Y2K',1.08,1.05,1.15,-6,14,[6,-4,14]],['Vintage',.98,.9,.75,22,24],['Pink Dream',1.04,.94,1.02,4,14,[14,-2,8]],['Matcha',1.02,.95,.9,0,14,[-6,10,-6]],['Golden',1.05,1.02,1.12,24,6],['Moody',.9,1.15,.85,-4,6],['Retro 90an',1.02,.9,1.25,12,26,[4,0,-8]],['Cerah',1.12,.98,1.12,2,10]];
function grade(src,[,b,k,s,w,l,t=[0,0,0],m=.92,soft=0]){if(b==1&&k==1&&s==1&&!w&&!l)m=1;const o=mk(src.width,src.height),g=o.getContext('2d');g.drawImage(src,0,0);const d=g.getImageData(0,0,o.width,o.height),p=d.data;
for(let i=0;i<p.length;i+=4){const y=.3*p[i]+.59*p[i+1]+.11*p[i+2];for(let j=0;j<3;j++){let n=y+(p[i+j]-y)*s;n=(n*b-128)*k+128+(j==0?w:j==2?-w:0);n=n*(1-l/255)+l;p[i+j]=255*Math.pow(Math.max(0,Math.min(255,n))/255,m)+t[j]}}g.putImageData(d,0,0);if(soft){const q=mk(o.width>>2,o.height>>2);q.getContext('2d').drawImage(o,0,0,q.width,q.height);g.globalAlpha=soft;g.drawImage(q,0,0,o.width,o.height);g.globalAlpha=1}return o}
function preset(name,n,color,color2,deco){const o=mk(1200,n==1?1500:1800),g=o.getContext('2d');const gr=g.createLinearGradient(0,0,o.width,o.height);gr.addColorStop(0,color);gr.addColorStop(1,color2);g.fillStyle=gr;g.fillRect(0,0,o.width,o.height);
const slots=n==1?[[60,60,1080,1240]]:[0,1,2].map(i=>[150,60+i*540,900,510]);g.font='70px sans-serif';for(let y=80,i=0;y<o.height;y+=230,i++){g.fillText(deco,i%2?25:50,y);g.fillText(deco,o.width-(i%2?95:120),y+110)}slots.forEach(r=>g.clearRect(...r));
g.fillStyle='#1b1533';g.font='80px "Lilita One",sans-serif';g.textAlign='center';g.fillText('DEWA FOTO',600,o.height-60);return{name,img:o,slots,w:o.width,h:o.height}}
// Cari lubang transparan pada template PNG
function holes(img){const s=Math.min(1,300/Math.max(img.width,img.height)),W=Math.round(img.width*s),H=Math.round(img.height*s),g=mk(W,H).getContext('2d');g.drawImage(img,0,0,W,H);
const a=g.getImageData(0,0,W,H).data,seen=new Uint8Array(W*H),out=[];
for(let i=0;i<W*H;i++){if(seen[i]||a[i*4+3]>40)continue;let q=[i],n=0,x0=W,x1=0,y0=H,y1=0;seen[i]=1;
while(q.length){const p=q.pop(),px=p%W,py=p/W|0;n++;x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py);
for(const t of[px>0?p-1:-1,px<W-1?p+1:-1,p-W,p+W])if(t>=0&&t<W*H&&!seen[t]&&a[t*4+3]<=40){seen[t]=1;q.push(t)}}
if(n>W*H*.03)out.push([(x0-1)/s,(y0-1)/s,(x1-x0+3)/s,(y1-y0+3)/s])}
return out.sort((p,q)=>Math.abs(p[1]-q[1])>20?p[1]-q[1]:p[0]-q[0])}
function thumb(row,el,label,fn){const b=document.createElement('button');if(el.tagName){el.className='th';el.alt=label;b.append(el)}else b.textContent=el;b.title=label;b.onclick=()=>fn(b);$(row).append(b);return b}
const mark=b=>{[...b.parentNode.children].forEach(e=>e.classList.toggle('on',e==b))};
function go(id){for(const s of['pick','shoot','edit'])$('#'+s).hidden=s!=id;$('#back').hidden=retake!=null;if(id!='pick'&&!history.state)history.pushState(1,'');if(id=='shoot'){const r=frame.slots[retake??0];v.style.setProperty('--r',r[2]/r[3]);v.play().catch(()=>{})}scrollTo(0,0)}
$('#back').onclick=()=>{if(!busy)go('pick')};
function addFrame(f){all.push(f);const i=new Image;const t=mk(Math.round(f.w*200/f.h),200);t.getContext('2d').drawImage(f.img,0,0,t.width,t.height);i.src=t.toDataURL();const b=thumb('#frames',i,f.name,b=>{if(busy||retake!=null)return;frame=f;window.strokes=[];placed=[];sel=null;mark(b);shots=shots.filter(Boolean).slice(0,f.slots.length);if(shots.length==f.slots.length&&document.body.classList.contains('touch'))openEdit();else go('shoot');if(shots.length)keep()});b.append(f.name);if(!frame){frame=f;mark(b)}}
async function init(){let data={frames:[],stickers:[]};try{data=await(await fetch('data.json?'+Date.now())).json()}catch(e){}
for(const f of data.frames){try{let img=await load(f.src);const slots=f.slots||holes(img),w=img.width,h=img.height;if(f.slots){const o=mk(w,h),g=o.getContext('2d');g.drawImage(img,0,0);for(const r of slots)if(g.getImageData(r[0]+r[2]/2,r[1]+r[3]/2,1,1).data[3]>40)g.clearRect(...r);img=o}if(slots.length)addFrame({name:f.name,img,slots,w,h})}catch(e){}}
moreFrames().forEach(addFrame);
const paket=paketStiker(),pilih=k=>{[...$('#stickers').children].forEach(b=>b.hidden=b.dataset.k!=k);[...$('#kat').children].forEach(b=>b.classList.toggle('on',b.dataset.k==k))};
const chip=k=>{const b=document.createElement('button');b.textContent=b.dataset.k=k;b.onclick=()=>pilih(k);$('#kat').append(b)};
for(const[k,list]of Object.entries(paket)){chip(k);for(const o of list){const im=new Image;im.src=o.toDataURL();thumb('#stickers',im,k,()=>add(o)).dataset.k=k}}
for(const k of new Set(data.stickers.map(s=>s.k||'⭐ Punyaku')))if(!paket[k])chip(k);pilih(Object.keys(paket)[0]);
for(const s of data.stickers){try{const img=await load(s.src);const b=thumb('#stickers',img.cloneNode(),'Stiker',()=>add(img));b.dataset.k=s.k||'⭐ Punyaku';b.hidden=b.dataset.k!=Object.keys(paket)[0]}catch(e){}}
F.forEach((f,i)=>{const b=thumb('#filters',f[0],f[0],b=>{filter=i;mark(b);apply();if(shots.length)keep()});if(i==filter)b.classList.add('on')})}
async function camera(){if(matchMedia('(pointer:coarse)').matches&&!window.hidup)return;v.srcObject?.getTracks().forEach(t=>t.stop());try{v.srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:3840},height:{ideal:2160}}});setMirror(facing=='user');$('#msg').textContent=''}catch(e){$('#msg').textContent='Kamera belum bisa dibuka. Izinkan akses kamera, atau buka link ini di Chrome/Safari.'}}
function setMirror(m){mirror=m;v.style.transform=m?'scaleX(-1)':'';$('#mirror').classList.toggle('on',m)}
$('#mirror').onclick=()=>{if(!busy)setMirror(!mirror)};
if(!matchMedia('(pointer:coarse)').matches)$('#flip').hidden=true;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let retake=null,timer;const all=[];
function db(mode,fn){return new Promise((ok,no)=>{const q=indexedDB.open('dewafoto',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onerror=no;q.onsuccess=()=>{const t=q.result.transaction('s',mode),r=fn(t.objectStore('s'));t.oncomplete=()=>{q.result.close();ok(r.result)};t.onabort=no}})}
const url=o=>o.src||(o.url??=o.toDataURL(o.sticker?'image/png':'image/jpeg',.95));
function keep(){clearTimeout(timer);timer=setTimeout(()=>db('readwrite',t=>t.put({frame:frame.name,filter,shots:shots.map(url),strokes:window.strokes,placed:placed.map(p=>({src:url(p.img),x:p.x,y:p.y,w:p.w,r:p.r}))},'sesi')).catch(()=>{$('#msg').textContent='Foto tidak bisa disimpan sementara di browser ini.'}),300)}
function wipe(){clearTimeout(timer);return db('readwrite',t=>t.delete('sesi')).catch(()=>{})}
function openEdit(){go('edit');setTimeout(()=>window.munculkan?.(),0);const k=Math.min(1,2000/Math.max(frame.w,frame.h));c.width=frame.w*k;c.height=frame.h*k;apply();
$('#shots').replaceChildren(...shots.map((o,i)=>{const b=document.createElement('button'),im=new Image;im.src=url(o);im.className='th';b.append(im,'🔄 '+(i+1));b.onclick=()=>{retake=i;sel=null;go('shoot');$('#start').textContent='📸 Ulang foto '+(i+1);$('#native').textContent='📸 Ulang foto '+(i+1);$('#cancel').hidden=false};return b}))}
function endRetake(){retake=null;$('#start').textContent=document.body.classList.contains('touch')?'📸 Mulai foto':'📸 Mulai foto';$('#native').textContent='📸 Mulai foto';$('#cancel').hidden=true}
$('#cancel').onclick=()=>{if(busy)return;endRetake();openEdit()};
$('#start').onclick=async()=>{if(busy||!frame||!v.videoWidth)return;busy=true;const sec=+$('#timer').value,list=retake==null?frame.slots.map((_,i)=>i):[retake];if(retake==null){shots=[];placed=[];sel=null}
for(const i of list){let ok=null;while(!ok){$('#msg').textContent=`Foto ${i+1} dari ${frame.slots.length}, siap-siap ${sec} detik`;const rekam=[],iv=setInterval(()=>{const k=360/v.videoWidth,f=mk(360,Math.round(v.videoHeight*k)),g=f.getContext('2d');if(mirror){g.translate(360,0);g.scale(-1,1)}g.drawImage(v,0,0,f.width,f.height);rekam.push(f);if(rekam.length>20)rekam.shift()},100);for(let n=sec;n;n--){$('#count').textContent=n;$('#count').animate([{transform:'scale(1.8)',opacity:0},{transform:'scale(1)',opacity:1}],300);await wait(1000)}
$('#count').textContent='📸';let shot=await still();dariHP=false;clearInterval(iv);(window.klip||=[])[i]=rekam;v.parentNode.animate([{filter:'brightness(4)'},{filter:'none'}],400);await wait(400);$('#count').textContent='';ok=await review(shot,i)}shots[i]=ok}
$('#msg').textContent='';busy=false;endRetake();openEdit();keep()};
async function restore(){try{const d=await db('readonly',t=>t.get('sesi'));if(!d)return;const n=all.findIndex(f=>f.name==d.frame);if(n<0)return;
const copy=async src=>{const im=await load(src),o=mk(im.width,im.height);o.getContext('2d').drawImage(im,0,0);return o};
frame=all[n];mark($('#frames').children[n]);filter=d.filter;window.strokes=d.strokes||[];mark($('#filters').children[filter]);shots=await Promise.all(d.shots.map(copy));if(shots.length<frame.slots.length){go('shoot');$('#msg').textContent=`Foto ${shots.length} tersimpan. Lanjut foto ${shots.length+1}.`;return}placed=await Promise.all(d.placed.map(async p=>{const img=await copy(p.src);img.sticker=1;return{...p,img}}));openEdit()}catch(e){}}
function apply(){done=shots.map(s=>grade(cantik(s),F[filter]));draw()}
function draw(clean){const k=c.width/frame.w;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
frame.slots.forEach((r,i)=>{const [a,b,w,h]=r.map(n=>n*k),s=done[i];if(!s)return;const z=Math.max(w/s.width,h/s.height),sw=w/z,sh=h/z;x.drawImage(s,(s.width-sw)/2,(s.height-sh)/2,sw,sh,a,b,w,h)});
x.drawImage(frame.img,0,0,c.width,c.height);
for(const s of placed){const h=s.w*s.img.height/s.img.width;x.save();x.translate(s.x,s.y);x.rotate((s.r||0)*Math.PI/180);x.drawImage(s.img,-s.w/2,-h/2,s.w,h);if(s==sel&&!clean){x.strokeStyle='#ff4fa0';x.lineWidth=c.width/200;x.strokeRect(-s.w/2,-h/2,s.w,h)}x.restore()}
window.coret?.(x);$('#tools').hidden=!sel;if(sel){$('#size').value=sel.w/c.width*100;$('#rot').value=sel.r||0}}
function add(img){sel={img,x:c.width/2,y:c.height/2,w:c.width*.25};img.sticker=1;placed.push(sel);draw();keep()}
let drag;const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
c.onpointerdown=e=>{const[a,b]=pos(e);sel=[...placed].reverse().find(s=>Math.abs(a-s.x)<s.w/2&&Math.abs(b-s.y)<s.w*s.img.height/s.img.width/2)||null;if(sel){drag=[a-sel.x,b-sel.y];c.setPointerCapture(e.pointerId)}draw()};
c.onpointermove=e=>{if(!drag||!sel)return;const[a,b]=pos(e);sel.x=a-drag[0];sel.y=b-drag[1];draw()};c.onpointerup=c.onpointercancel=()=>{if(drag)keep();drag=null};
$('#size').oninput=e=>{sel.w=c.width*e.target.value/100;draw();keep()};$('#del').onclick=()=>{placed=placed.filter(s=>s!=sel);sel=null;draw();keep()};
async function save(list){const files=await Promise.all(list.map(([o,n])=>new Promise(r=>o.toBlob(b=>r(new File([b],n,{type:'image/jpeg'})),'image/jpeg',.95))));
for(const f of files){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();await wait(400)}return true}
$('#save').onclick=()=>{draw(true);const p=save([[c,'photobooth.jpg']]);draw();p.then(ok=>{if(ok){wipe();rayakan()}})};
$('#raw').onclick=()=>save(shots.map((s,i)=>[s,`foto-mentah-${i+1}.jpg`]));
$('#again').onclick=()=>{wipe();shots=[];window.strokes=[];$('#simpanvideo').hidden=true;go('pick')};
$('#flip').onclick=()=>{if(busy)return;facing=facing=='user'?'environment':'user';camera()};
Promise.all(['Lilita One','Great Vibes','Playfair Display','UnifrakturMaguntia'].map(f=>document.fonts.load(`80px "${f}"`))).catch(()=>{}).then(init).then(restore);camera();

// Ubah sumber gambar jadi kanvas (dibatasi 2400 px supaya HP tidak berat)
function toCanvas(src,flip=mirror){const W=src.videoWidth||src.width,H=src.videoHeight||src.height,k=Math.min(1,2400/Math.max(W,H)),o=mk(Math.round(W*k),Math.round(H*k)),g=o.getContext('2d');if(flip){g.translate(o.width,0);g.scale(-1,1)}g.drawImage(src,0,0,o.width,o.height);return o}
// Jepretan foto penuh kalau browser mendukung, kalau tidak ambil dari layar kamera
async function still(){try{const b=await new ImageCapture(v.srcObject.getVideoTracks()[0]).takePhoto(),im=await createImageBitmap(b);if(Math.max(im.width,im.height)>=Math.max(v.videoWidth,v.videoHeight))return toCanvas(im)}catch(e){}return toCanvas(v)}
if(matchMedia('(pointer:coarse)').matches){$('#native').hidden=false;document.body.classList.add('touch');$('#start').textContent='📸 Mulai foto'}
let balik=false,dariHP=false;try{balik=localStorage.balik=='1'}catch(e){}
$('#flipshot').onclick=()=>{if(dariHP){balik=!balik;try{localStorage.balik=balik?'1':'0'}catch(e){}}shots=shots.map(s=>toCanvas(s,true));openEdit();keep()};
$('#native').onclick=()=>{if(!busy)$('#camfile').click()};
$('#camfile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f),raw=toCanvas(await load(u),balik);dariHP=true;URL.revokeObjectURL(u);
if(window.klip)klip[retake??shots.length]=null;const shot=await review(raw,retake??shots.length);if(!shot){$('#msg').textContent='Ketuk tombol kamera HP untuk mengulang.';return}
if(retake!=null){shots[retake]=shot;endRetake()}else shots.push(shot);
if(shots.length<frame.slots.length){keep();$('#msg').textContent=`Foto ${shots.length} tersimpan. Ketuk lagi untuk foto ${shots.length+1}.`;return}
$('#msg').textContent='';openEdit();keep()};
// Cek tiap foto: ulang, balik kiri-kanan, atau lanjut
function review(shot,i){return new Promise(ok=>{const[,,w,h]=frame.slots[i],box=document.createElement('div'),view=mk(Math.round(w),Math.round(h)),g=view.getContext('2d');box.className='review';
const paint=()=>{const src=cantik(shot),z=Math.max(view.width/shot.width,view.height/shot.height),sw=view.width/z,sh=view.height/z;g.drawImage(src,(shot.width-sw)/2,(shot.height-sh)/2,sw,sh,0,0,view.width,view.height)};
const btn=(t,fn,c='')=>{const b=document.createElement('button');b.textContent=t;b.className=c;b.onclick=fn;return b},done=v=>{box.remove();ok(v)};
const row=document.createElement('div');row.className='row';row.append(btn('🔄 Ulang',()=>{if(dariHP)$('#camfile').click();done(null)}),btn('🪞 Balik',()=>{shot=toCanvas(shot,true);if(!dariHP&&window.klip?.[i])klip[i]=klip[i].map(f=>toCanvas(f,true));paint();if(dariHP){balik=!balik;try{localStorage.balik=balik?'1':'0'}catch(e){}}}),btn(i+1<frame.slots.length?'✅ Lanjut':'✅ Selesai',()=>{if(dariHP&&retake==null&&i+1<frame.slots.length)$('#camfile').click();done(shot)},'main'));
box.append(`Foto ${i+1} dari ${frame.slots.length}`,view,row);paint();document.body.append(box)})}
// Percantik otomatis: seimbangkan warna, cerahkan sesuai cahaya, haluskan kulit
let poles=true;const hasil=new WeakMap();
function cantik(src){if(!poles)return src;if(hasil.has(src))return hasil.get(src);
const W=src.width,H=src.height,o=mk(W,H),g=o.getContext('2d');g.drawImage(src,0,0);
const q=mk(W>>2,H>>2);q.getContext('2d').drawImage(src,0,0,q.width,q.height);const b=mk(W,H),bg=b.getContext('2d');bg.drawImage(q,0,0,W,H);
const d=g.getImageData(0,0,W,H),p=d.data,bl=bg.getImageData(0,0,W,H).data,hist=new Array(256).fill(0),sum=[0,0,0];let n=0;
for(let i=0;i<p.length;i+=64){hist[(p[i]*3+p[i+1]*6+p[i+2])/10|0]++;for(let j=0;j<3;j++)sum[j]+=p[i+j];n++}
const batas=f=>{let c=0,v=0;while(v<255&&(c+=hist[v])<n*f)v++;return v};
const lo=Math.min(batas(.005),35),hi=Math.max(batas(.995),210),avg=(sum[0]+sum[1]+sum[2])/3/n;
const terang=Math.min(1,Math.max(.68,Math.log(.57)/Math.log(Math.min(.9,Math.max(.1,(avg-lo)/(hi-lo))))));
const lut=sum.map(s=>{const gain=Math.min(1.08,Math.max(.92,1+((sum[0]+sum[1]+sum[2])/3/s-1)*.5));return Uint8ClampedArray.from({length:256},(_,v)=>255*Math.pow(Math.min(1,Math.max(0,(v*gain-lo)/(hi-lo))),terang))});
for(let i=0;i<p.length;i+=4){let r=p[i],gr=p[i+1],bb=p[i+2];const cb=128-.169*r-.331*gr+.5*bb,cr=128+.5*r-.419*gr-.081*bb;
if(cb>77&&cb<127&&cr>133&&cr<173&&Math.abs((r-bl[i])+(gr-bl[i+1])+(bb-bl[i+2]))<60){r+=(bl[i]-r)*.6;gr+=(bl[i+1]-gr)*.6;bb+=(bl[i+2]-bb)*.6}
p[i]=lut[0][r|0];p[i+1]=lut[1][gr|0];p[i+2]=lut[2][bb|0]}
g.putImageData(d,0,0);hasil.set(src,o);return o}
$('#poles').onclick=e=>{poles=!poles;e.target.classList.toggle('on',poles);apply()};

$('#rot').oninput=e=>{if(sel){sel.r=+e.target.value;draw();keep()}};

// Tombol kembali HP: balik ke pilihan bingkai, bukan keluar halaman
addEventListener('popstate',()=>{document.querySelectorAll('.review,.hasil').forEach(e=>e.remove());busy=false;endRetake();go('pick')});
$('#editback').onclick=()=>go('pick');
