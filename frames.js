// Template bawaan tambahan: [nama, layout, warna1, warna2, tinta, judul, hiasan, pola]
function moreFrames(){return[
['Film Korea','s','#111','#222','#fff','life4cuts','','film'],
['Y2K','g','#9fd4ff','#ffa6e7','#3b1c8c','y2k besties','⭐💿🦋✨'],
['Coquette','s','#fff6f2','#ffd6e2','#b0305c','so coquette','🎀🤍🎀🌷'],
['Sapi','g','#fff','#fff','#111','moo moo','🐮🥛🌼🐾','cow'],
['Catur','s','#ffb6d5','#fff','#c2185b','bestie day','🍓💗🍓💗','check'],
['CCTV','g','#161a18','#161a18','#7dff9b','● REC  CAM 01','','cctv'],
['Koran','o','#efe8d8','#e2d8c0','#1d1a14','THE DAILY BESTIE','📰☕','news'],
['Polaroid','o','#fffdf8','#f3efe6','#333','core memory ♡','📎🌸'],
['Matcha','s','#dcebc3','#a9c98b','#2f4a22','matcha date','🍵🍃🧋🌿'],
['Star Girl','g','#0f1445','#3a1c6e','#ffe98a','star girl era','🌟🌙✨💫'],
['Ceri','s','#d91f3c','#8f0f28','#fff','cherry on top','🍒🎀🍒🤍','check'],
['Struk','s','#fff','#f4f4f4','#111','STRUK PERTEMANAN','🧾💸','news']
].map(([name,l,a,b,ink,title,deco,pat])=>{const W=1200,H=l=='o'?1500:1800,o=mk(W,H),g=o.getContext('2d');
const slots=l=='s'?[0,1,2].map(i=>[150,70+i*520,900,495]):l=='g'?[0,1,2,3].map(i=>[60+i%2*560,80+(i>>1)*800,520,760]):[[80,pat=='news'?180:80,1040,pat=='news'?1100:1180]];
const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,W,H);
if(pat=='check'){g.fillStyle='#ffffff55';for(let y=0;y<H;y+=75)for(let x=(y/75%2)*75;x<W;x+=150)g.fillRect(x,y,75,75)}
if(pat=='cow'){g.fillStyle='#111';for(let i=0;i<34;i++){g.beginPath();g.ellipse(i*337%W,i*523%H,40+i*13%60,30+i*7%45,i,0,7);g.fill()}g.fillStyle='#fff';g.fillRect(280,1680,640,110)}
slots.forEach(r=>g.clearRect(...r));
if(pat=='film'){g.fillStyle='#fff';for(let y=30;y<H;y+=90){g.fillRect(45,y,55,40);g.fillRect(1100,y,55,40)}}
g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;
if(pat=='cctv'){g.font='40px monospace';slots.forEach(([x,y],i)=>g.fillText('CAM 0'+(i+1)+'  '+new Date().toLocaleDateString('id-ID'),x+260,y+40))}
if(pat=='news'&&l=='o'){g.fillRect(60,145,1080,8);g.font="80px 'Lilita One',serif";g.fillText(title,600,82);g.font='44px serif';g.fillText('EDISI SPESIAL: kita lucu banget hari ini',600,1350)}
else{g.font="72px 'Lilita One',sans-serif";g.fillText(title,600,H-(l=='g'?65:l=='s'?105:120))}
g.font="34px 'Lilita One',sans-serif";g.fillText('DEWA FOTO',600,H-(pat=='news'&&l=='o'?70:28));
const e=[...deco];if(e.length){g.font='100px sans-serif';slots.forEach(([x,y,w,h],i)=>{g.fillText(e[i%e.length],i%2?x+w:x,y+20);g.fillText(e[(i+1)%e.length],i%2?x+10:x+w-10,y+h-20)})}
return{name,img:o,slots,w:W,h:H}})}
