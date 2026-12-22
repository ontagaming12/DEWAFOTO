(()=>{let seen;try{seen=sessionStorage.intro}catch(e){}
if(seen||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const el=document.createElement('div');el.className='intro';el.innerHTML='<div></div><button class="skip">Lewati</button>';document.body.append(el);
const box=el.firstChild,timers=[];
const letters=t=>[...t].map((c,i)=>`<span style="animation-delay:${i*.06}s">${c}</span>`).join('');
const strips=()=>[['3%','6%',-14,'😎','✌️','🥳'],['80%','10%',12,'🥰','😜','🤩'],['8%','66%',10,'🌸','💖','🎀'],['78%','62%',-9,'👑','⭐','🦋']].map(([l,t,r,...e],i)=>`<div class="strip" style="left:${l};top:${t};transform:rotate(${r}deg);animation-delay:${i*.12}s">${e.map(x=>`<i>${x}</i>`).join('')}</div>`).join('');
const close=()=>{timers.forEach(clearTimeout);try{sessionStorage.intro=1}catch(e){}el.classList.add('out');setTimeout(()=>el.remove(),650)};
const scene=(ms,html)=>timers.push(setTimeout(()=>{box.innerHTML=html},ms));
[3,2,1].forEach((n,i)=>scene(i*600,`<h2 style="font-size:40vmin">${letters(String(n))}</h2>`));
scene(1800,strips()+`<h2>${letters('📸 DEWA FOTO')}</h2><p>abadikan momen serumu</p>`);
scene(4300,`<h2>${letters('bikin photo strip')}<br><mark>lucu dan estetik</mark><br>${letters('di mana aja')}</h2>`);
scene(6800,`<h2>${letters('Pose. Jepret. Hias.')}</h2><p>✌️ pilih bingkai · 🎨 pilih filter · 🧸 tempel stiker</p>`);
scene(9300,strips()+`<h2>${letters('DEWA FOTO')}</h2><button class="go">Mulai sesi foto ▶</button>`);
el.onclick=e=>{if(e.target.closest('.go,.skip'))close()}})();
