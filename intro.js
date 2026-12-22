(()=>{let seen;try{seen=sessionStorage.intro2}catch(e){}
if(seen||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const el=document.createElement('div');el.className='intro';el.innerHTML='<div></div><button class="skip">Lewati ⏭</button>';document.body.append(el);
const box=el.firstChild,T=[],C=['#111','#ff9ec7','#9fd8ff','#c9a7ff','#dcebc3','#d91f3c','#fff','#ffd36e'],F=['😎','✌️','🥳','🥰','😜','🤩','😆','🫶','😘'];
const L=(t,d=0)=>[...t].map((c,i)=>`<span style="animation-delay:${d+i*.04}s">${c}</span>`).join('');
const S=(i,style='',step=0)=>`<div class="s" style="--c:${C[i%8]};${style}">${[0,1,2].map(j=>`<i style="animation-delay:${step*(j+1)}s">${F[(i*3+j)%9]}</i>`).join('')}</div>`;
const fly=list=>list.map(([x,y,r],i)=>`<div class="fly" style="left:${x}%;top:${y}%;rotate:${r}deg;animation-delay:${i*.1}s,${1.2+i*.1}s">${S(i)}</div>`).join('');
const around=[[10,14,-18],[90,12,15],[8,50,10],[93,52,-12],[13,87,-9],[86,88,17],[50,7,6],[50,94,-7]];
let at=0;const scene=(ms,html,dark)=>{T.push(setTimeout(()=>{el.classList.toggle('dark',!!dark);box.innerHTML=`<div class="scene">${html}</div>`},at));at+=ms};
for(const n of[3,2,1])scene(1000,`<div class="cam"><h2 style="font-size:30vmin">${L(''+n)}</h2></div><p>angkat pose peace ✌️</p>`,true);
scene(2200,`<h2 style="font-size:24vmin">${L('📸')}</h2><h2>${L('DEWA FOTO',.2)}</h2><p>photobooth di genggamanmu</p>`);
scene(2800,fly(around)+`<h2>${L('abadikan')}<br><mark>momenmu</mark><br>${L('di mana aja',.5)}</h2>`);
scene(2600,`<h2>${L('bikin photo strip')}<br><mark>lucu dan estetik</mark></h2><p>✨ 🎀 💖 ⭐ 🦋</p>`);
scene(3800,`<div class="demo">${S(1,'',.8)}<div><p style="animation-delay:.2s">🖼️ pilih bingkai</p><p style="animation-delay:1.1s">📸 cekrek otomatis</p><p style="animation-delay:2s">🧸 filter dan stiker</p><p style="animation-delay:2.8s">⬇️ unduh</p></div></div>`);
scene(3800,`<h2>${L('banyak bingkai')}</h2><div class="ring"><div class="spin">${C.map((c,i)=>S(i,`transform:rotateY(${i*45}deg) translateZ(clamp(110px,32vmin,280px))`)).join('')}</div></div>`);
scene(0,fly(around.slice(0,6))+`<h2>${L('DEWA FOTO')}</h2><p>capek gaya sendiri? ajak temanmu!</p><button class="go">Mulai sesi foto ▶</button>`);
el.onclick=e=>{if(!e.target.closest('.go,.skip'))return;T.forEach(clearTimeout);try{sessionStorage.intro2=1}catch(x){}el.classList.add('out');setTimeout(()=>el.remove(),650)}})();
