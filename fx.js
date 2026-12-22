// Tetesan air saat tombol ditekan
addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;const r=b.getBoundingClientRect(),d=document.createElement('span');d.className='drop';d.style.left=e.clientX-r.left+'px';d.style.top=e.clientY-r.top+'px';b.append(d);setTimeout(()=>d.remove(),600)});
// Navbar geser
document.querySelectorAll('.nav button').forEach((b,i,all)=>b.onclick=()=>{all.forEach((o,j)=>{o.classList.remove('on');document.querySelectorAll('.pane')[j].hidden=j!=i});const p=document.querySelector('.nav b');p.style.transform=`translateX(${i*100}%)`;p.animate([{scale:'1 1'},{scale:'1.25 .8'},{scale:'1 1'}],450)});
// Lensa: latar membengkok di tepi kaca (hanya Chrome/Edge, browser lain tetap blur)
if(navigator.userAgentData&&!matchMedia('(pointer:coarse)').matches){const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width',0);svg.setAttribute('height',0);svg.style.position='absolute';document.body.append(svg);
document.querySelectorAll('.glass').forEach((el,n)=>{const f=document.createElementNS(NS,'filter');f.id='lens'+n;f.setAttribute('color-interpolation-filters','sRGB');svg.append(f);
new ResizeObserver(()=>{const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;const c=document.createElement('canvas');c.width=w>>2;c.height=h>>2;const g=c.getContext('2d'),m=g.createImageData(c.width,c.height),edge=12,bend=t=>Math.max(0,1-t/edge)**2;
for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4;m.data[i]=128+127*(bend(x)-bend(c.width-1-x));m.data[i+1]=128+127*(bend(y)-bend(c.height-1-y));m.data[i+2]=128;m.data[i+3]=255}
g.putImageData(m,0,0);f.innerHTML=`<feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="80" xChannelSelector="R" yChannelSelector="G"/>`;
el.style.backdropFilter=`url(#lens${n}) blur(2px) saturate(1.7)`}).observe(el)})}
// Tema warna: [ikon, nama, terang?, dasar, 5 warna]
const T=[['🌈','Pelangi',0,'#1a1130','#d63a4a','#f08a24','#1fa56b','#2477d6','#8a4fd0'],
['🌙','Neon Malam',0,'#07061a','#ff2bd6','#7a2bff','#00e5ff','#2b5bff','#c400ff'],
['💡','Permen Terang',1,'#fff5fb','#ff9ecb','#ffd36e','#8ef0c8','#8fd3ff','#c9a7ff'],
['☀️','Senja',0,'#2b0f2e','#ff4e50','#ff9a3c','#ffd452','#e83f8c','#7b2ff7'],
['🌊','Laut',0,'#031a2b','#00c6ff','#0072ff','#00f5a0','#00d9f5','#4361ee'],
['🔮','Galaksi',0,'#0d0221','#541388','#d90368','#2e86ab','#7b2cbf','#ff6ad5'],
['🌸','Sakura',1,'#fff0f5','#ffb3c6','#ff8fab','#ffc8dd','#cdb4db','#ffafcc'],
['🍃','Aurora',0,'#02131a','#00ffa3','#03e1ff','#dc1fff','#14f195','#4d7cff'],
['🔥','Lava',0,'#160303','#ff0000','#ff6a00','#ffc300','#c9184a','#ff4d00'],
['🍭','Gulali',1,'#f4fbff','#a0e7e5','#ffaebc','#fbe7c6','#b4f8c8','#bdb2ff'],
['⚡','Cyber',0,'#05010f','#f9f002','#ff003c','#00f0ff','#9d00ff','#39ff14'],
['👑','Emas',0,'#120d02','#ffd700','#b8860b','#fff1a8','#8a6d1d','#e6b422']];
const pick=Object.assign(document.createElement('button'),{className:'theme',title:'Ganti warna'}),list=Object.assign(document.createElement('div'),{className:'themes',hidden:true});
document.body.append(pick,list);
function theme(i){const[icon,,light,bg,...c]=T[i]||T[0],s=document.documentElement.style;
s.setProperty('--bg',bg);c.forEach((v,j)=>s.setProperty('--c'+(j+1),v));s.setProperty('--fg',light?'#2a1440':'#fff');s.setProperty('--tint',light?'#ffffff66':'#ffffff12');
pick.textContent=icon;pick.animate([{rotate:'-180deg',scale:.3},{rotate:'0deg',scale:1}],{duration:600,easing:'cubic-bezier(.3,1.6,.5,1)'});
[...list.children].forEach((b,j)=>b.classList.toggle('on',j==i));try{localStorage.tema=i}catch(e){}}
T.forEach(([icon,name,,,a,b,c],i)=>{const o=document.createElement('button');o.textContent=icon+' '+name;o.style.background=`linear-gradient(120deg,${a},${b},${c})`;o.onclick=()=>{theme(i);list.hidden=true};list.append(o)});
pick.onclick=()=>list.hidden=!list.hidden;
let saved=0;try{saved=+localStorage.tema||0}catch(e){}theme(saved);
