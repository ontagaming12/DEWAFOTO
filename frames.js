function moreFrames(){const M='#6b0f14',K='#fbf1e4',W=1200,H=1800,d=new Date().toLocaleDateString('id-ID');
const col=(x,y,w,h,n,gap)=>Array.from({length:n},(_,i)=>[x,y+i*(h+gap),w,h]);
function make(name,bg,slots,under,over,oval){const o=mk(W,H),g=o.getContext('2d');g.textAlign='center';g.textBaseline='middle';
const box=(x,y,w,h,c,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
const text=(t,x,y,s,c,f="'Lilita One'")=>{g.fillStyle=c;g.font=`${s}px ${f},serif`;g.fillText(t,x,y)};
const star=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,q=i%2?r*.45:r;g.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}g.fill()};
const code=(x,y,w,h,c)=>{for(let i=0;i<w;i+=16)box(x+i,y,(i*7%11)+3,h,c)};
const api={g,box,text,star,code};box(0,0,W,H,bg);under(api);
for(const[x,y,w,h]of slots){if(oval){g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,7);g.fill();g.restore()}else g.clearRect(x,y,w,h)}
over(api);text('DEWA FOTO',600,H-24,30,bg==K||bg=='#fff'?M:'#fff');return{name,img:o,slots,w:W,h:H}}
const S="'Great Vibes'";
const ticket=(a,x,w)=>{a.box(x,40,w,1700,K,24);for(let y=80;y<1720;y+=75){a.box(x-18,y,36,36,M,18);a.box(x+w-18,y,36,36,M,18)}a.g.strokeStyle=M;a.g.lineWidth=4;a.g.strokeRect(x+34,70,w-68,1640)};
const head=(a,c,s)=>{a.star(c,105,24,M);a.text('Theatre Show',c,185,s,M,S);a.text(`ROW B2  |  SHOW 02  |  ${d}`,c,270,28,M,'serif')};
const foot=(a,c,s)=>{a.text('SAVE THE BEST MOMENT ★',c,1600,s,M,'serif');a.code(c-160,1630,320,60,M)};
const deco=(a,list)=>list.forEach(([e,x,y,s])=>a.text(e,x,y,s,'#000','sans-serif'));
return[
make('Teater Dobel',M,[...col(75,320,450,300,4,18),...col(675,320,450,300,4,18)],a=>{ticket(a,30,540);ticket(a,630,540)},a=>{for(const c of[300,900]){head(a,c,82);foot(a,c,26)}}),
make('Tiket Teater',M,col(160,330,880,390,3,30),a=>ticket(a,90,1020),a=>{head(a,600,150);foot(a,600,44)}),
make('Kamera Instan','#fff',col(330,500,540,370,3,28),a=>{a.box(300,450,600,1300,M)},a=>{a.box(270,90,660,370,'#eeeae2',60);a.box(270,360,660,100,'#2b2b2e',24);a.box(360,400,480,24,'#000',12);a.box(480,130,250,250,'#222',125);a.box(530,180,150,150,'#3d5a80',75);a.box(575,215,40,40,'#cfe6ff',20);a.box(320,140,110,130,'#bbb',14);a.box(770,140,110,90,'#444',14);a.box(330,300,60,60,'#d62828',30);a.text('good things are coming',600,1710,38,K,'serif');deco(a,[['🎀',290,110,190],['🐱',330,480,110],['🌺',880,470,130],['⭐',890,900,120],['🐶',290,1270,130],['🧸',270,1660,230],['🍰',930,1670,170]])}),
make('Bioskop','#140405',col(230,330,740,420,3,30),a=>{a.box(120,200,960,1520,'#9b111e',30);for(let y=240;y<1680;y+=80){a.box(145,y,45,45,K,8);a.box(1010,y,45,45,K,8)}},a=>{a.box(220,70,760,200,'#b3131f',30);a.text('NOW SHOWING',600,170,90,K);for(let x=250;x<980;x+=60)a.box(x,85,18,18,'#ffd76a',9);deco(a,[['⭐',180,300,170],['🪩',1020,620,190],['🎬',220,1650,220],['🎟️',980,1660,210],['✨',1010,220,110]])}),
make('Bintang','#0c0b0d',col(220,100,760,430,3,45),a=>{for(let i=0;i<60;i++)a.star(i*397%W,i*241%H,10+i*17%34,i%3?'#b3131f':'#eee')},a=>{a.text('everyone is a',600,1580,80,'#fff',S);a.text('STAR!',600,1690,130,'#e01e2d');a.star(200,120,80,'#e01e2d');a.star(1000,1010,70,'#fff')}),
make('Momen Oval',M,col(250,430,700,370,3,40),a=>{a.box(180,370,840,1360,K,20)},a=>{a.text('Capturing',560,150,140,K,S);a.text('Moments',660,285,150,K,S);deco(a,[['📎',300,420,140],['🌺',930,800,120],['📷',260,1220,130],['🎀',940,1600,140],['✨',150,110,100],['✨',1060,340,80]])},true),
make('Pemutar Musik','#121212',[[110,200,980,980]],a=>{const gr=a.g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#5b2a86');gr.addColorStop(.55,'#1d1230');gr.addColorStop(1,'#0b0b0d');a.box(0,0,W,H,gr)},({g,box,text})=>{
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},tri=(x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-s*.7,y-s);g.lineTo(x+s,y);g.lineTo(x-s*.7,y+s);g.fill()};
text('SEDANG DIPUTAR',600,85,30,'#cfc6da','sans-serif');text('momen terbaik kita',600,135,38,'#fff');
g.textAlign='left';text('Lagu Kita Berdua',110,1270,76,'#fff');text('DEWA FOTO  •  bestie edition',110,1345,38,'#b9b0c6','sans-serif');g.textAlign='center';text('♥',1045,1300,100,'#1ed760','sans-serif');
box(110,1420,980,12,'#ffffff44');box(110,1420,590,12,'#1ed760');dot(700,1426,20,'#fff');g.textAlign='left';text('2:14',110,1470,30,'#b9b0c6','sans-serif');g.textAlign='right';text('3:45',1090,1470,30,'#b9b0c6','sans-serif');g.textAlign='center';
dot(600,1605,100,'#1ed760');box(565,1560,24,90,'#0b0b0d');box(611,1560,24,90,'#0b0b0d');
tri(820,1605,40,'#fff');box(864,1565,12,80,'#fff');g.save();g.translate(1200,0);g.scale(-1,1);tri(820,1605,40,'#fff');box(864,1565,12,80,'#fff');g.restore();
for(let i=0;i<9;i++){box(125+i*18,1605-(20+i*37%60)/2,9,20+i*37%60,'#1ed760');box(925+i*18,1605-(20+i*53%60)/2,9,20+i*53%60,'#1ed760')}}),
make('Surat Udara','#efe4cc',col(230,110,740,420,3,24),a=>{for(let i=-30;i<50;i++){a.g.fillStyle=i%2?'#b3131f':'#1d3f72';a.g.beginPath();const x=i*90;a.g.moveTo(x,0);a.g.lineTo(x+45,0);a.g.lineTo(x+945,H);a.g.lineTo(x+900,H);a.g.fill()}a.box(70,60,1060,1680,'#f6ecd7')},a=>{a.text('BESTIE POST',600,1530,110,'#1d3f72');a.text('par avion, with love',600,1630,60,'#b3131f',S);a.text(d,600,1700,34,'#1d3f72','serif');deco(a,[['💌',190,1600,130],['📮',1010,1600,130]])})
]}
// Bingkai bertema: koran, bibir, ulang tahun, majalah, poster
const dasarFrames=moreFrames;
moreFrames=()=>{const W=1200,H=1800,d=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),P="'Playfair Display'",G="'UnifrakturMaguntia'",S="'Great Vibes'",B="'Lilita One'";
function make(name,bg,slots,under,over){const o=mk(W,H),g=o.getContext('2d');g.textAlign='center';g.textBaseline='middle';
const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const t=(s,x,y,px,c,f=P,max=1140)=>{g.fillStyle=c;const q=f.indexOf("'");g.font=`${f.slice(0,q)}${px}px ${f.slice(q)},serif`;g.fillText(s,x,y,max)};
const column=(s,x,y,w,n)=>{g.font=`25px ${P},serif`;g.fillStyle='#333';g.textAlign='left';const words=(s+' ').repeat(9).split(' ');let line='',i=0;for(const word of words){if(g.measureText(line+word).width>w){g.fillText(line,x,y+i*31,w);line='';if(++i>=n)break}line+=word+' '}g.textAlign='center'};
const api={g,box,t,column};box(0,0,W,H,bg);under(api);slots.forEach(r=>g.clearRect(...r));over(api);return{name,img:o,slots,w:W,h:H}}
const rules=(a,y)=>{a.box(50,y,1100,10,'#222');a.box(50,y+18,1100,3,'#222')};
const frameBox=(a,[x,y,w,h])=>a.box(x-10,y-10,w+20,h+20,'#111');
const news1=[[350,630,790,620],[60,1310,400,420],[740,1310,400,420]],news2=[[90,530,1020,720],[380,1350,440,370]],news3=[[790,330,340,330],[60,830,1080,650],[60,1520,340,240],[800,1520,340,240]],
strip=[0,1,2].map(i=>[230,210+i*485,740,450]);
function lips(g,x,y,s,r,alpha){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.globalAlpha=alpha;g.fillStyle='#a3102f';
g.beginPath();g.moveTo(-100,0);g.bezierCurveTo(-60,-55,-25,-60,0,-35);g.bezierCurveTo(25,-60,60,-55,100,0);g.bezierCurveTo(40,-18,20,0,0,-6);g.bezierCurveTo(-20,0,-40,-18,-100,0);g.fill();
g.beginPath();g.moveTo(-100,4);g.bezierCurveTo(-40,8,40,8,100,4);g.bezierCurveTo(55,75,-55,75,-100,4);g.fill();
g.strokeStyle='#f7e3da';g.lineWidth=2;for(let i=-60;i<=60;i+=15){g.beginPath();g.moveTo(i,14);g.lineTo(i*1.15,48);g.stroke()}g.restore()}
return[
make('Koran Utama','#f7f4ec',news1,a=>{news1.forEach(r=>frameBox(a,r))},a=>{a.t('EDISI SPESIAL',600,55,30,'#222');a.t('Harian Bestie',600,130,110,'#222',G);rules(a,205);
a.t('Kamu adalah tokoh',745,305,82,'#333',`italic ${P}`,780);a.t('UTAMA',745,425,170,'#222',`900 ${P}`,790);a.t('DI CERITAMU SENDIRI.',745,540,62,'#222',`700 ${P}`,790);
a.box(50,260,250,110,'#222');a.t('TULIS CERITAMU',175,315,30,'#fff',B,230);a.column('Setiap momen bersama teman adalah halaman baru yang layak disimpan dan dikenang.',55,410,240,27);
a.column('Senyum hari ini jadi kabar paling hangat. Simpan baik baik, besok kita rindu.',500,1330,200,13);rules(a,1745)}),
make('Koran Romantis','#e9e7e2',news2,a=>{news2.forEach(r=>frameBox(a,r))},a=>{a.t('BERITA HARI INI',600,70,60,'#111',G);a.box(50,120,1100,8,'#111');a.t('Momen Terindah',600,270,180,'#111',S);a.box(50,400,1100,3,'#111');a.t(d+'  •  ARSIP KENANGAN  •  No. 001',600,450,34,'#111');a.box(80,1260,1040,60,'#111');a.t('selama bersama kamu, semua jadi cerita',600,1290,32,'#fff',`italic ${P}`);
a.column('Dilaporkan suasana hangat dan tawa tanpa henti sepanjang sesi foto.',60,1370,270,11);a.column('Saksi mata menyebut keduanya terlalu menggemaskan untuk dilewatkan.',870,1370,270,11)}),
make('Breaking News','#eadfd6',news3,a=>{a.box(0,150,W,70,'#111');a.box(50,260,690,420,'#111');a.box(775,240,370,440,'#111');a.box(785,250,350,420,'#eadfd6')},a=>{a.t('FOTO SERU',600,85,64,'#111',B);a.t('EDISI VINTAGE                    KABAR TERBARU',600,187,34,'#fff',B);a.t('BREAKING',395,390,170,'#fff',B,650);a.t('NEWS',395,560,200,'#fff',B,650);a.t('SENYUM HARI INI',960,290,40,'#111',B,330);a.t('TANGKAP MOMENMU!',600,750,100,'#111',`900 ${P}`);a.t('abadikan',600,1590,80,'#111',S);a.t('DEWA FOTO',600,1690,64,'#111',`700 ${P}`,370)}),
make('Cetak Bibir','#f6e7dc',strip,a=>{for(let i=0;i<110;i++)lips(a.g,(i*431)%1250,(i*277)%1850,.7+(i%5)*.14,((i*37)%100-50)/60,.55+(i%4)*.13);a.box(200,180,800,1480,'#fff5ee')},a=>{a.t('kiss me, bestie',600,105,110,'#8d0b27',S);a.box(300,1680,600,100,'#fff5ee');a.t('XOXO • DEWA FOTO',600,1730,50,'#8d0b27',B,560);lips(a.g,960,230,.9,.4,1);lips(a.g,240,1180,.8,-.5,1)}),
make('Happy Birthday','#ff8fc4',strip,a=>{const gr=a.g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#ff6fb5');gr.addColorStop(1,'#7b5cff');a.box(0,0,W,H,gr);for(let i=0;i<150;i++)a.box((i*331)%W,(i*523)%H,14,26,['#ffe45e','#5ef1ff','#fff','#ff3b6b'][i%4])},a=>{a.t('Happy Birthday!',600,120,150,'#fff',S);for(const[x,y,c]of[[110,330,'#ffe45e'],[1090,420,'#5ef1ff'],[100,900,'#ff3b6b'],[1100,1100,'#fff']]){a.g.fillStyle=c;a.g.beginPath();a.g.ellipse(x,y,80,105,0,0,7);a.g.fill();a.box(x-2,y+105,4,190,'#fff')}a.t('🎂',150,1620,210,'#000');a.t('🎁',1050,1620,180,'#000');a.t('🥳',990,215,120,'#000');a.t('MAKE A WISH ✨',600,1720,70,'#fff',B,640)}),
make('Sampul Majalah','#111',[[40,40,1120,1720]],a=>{},a=>{a.g.shadowColor='#000a';a.g.shadowBlur=18;a.t('BESTIE',600,215,330,'#fff',`900 ${P}`,1080);a.t('EDISI PALING KECE',600,410,48,'#ffe45e',B);a.g.textAlign='left';a.t('GLOW UP',80,1250,100,'#fff',B);a.t('tanpa drama',80,1345,70,'#ff9ecb',S);a.t('100% MAIN CHARACTER',80,1480,58,'#ffe45e',B);a.t(d,80,1690,40,'#fff')}),
make('Poster Buronan','#d9b67c',[[150,480,900,900]],a=>{a.box(135,465,930,930,'#4a2c12')},a=>{a.g.strokeStyle='#4a2c12';a.g.lineWidth=14;a.g.strokeRect(40,40,1120,1720);a.t('WANTED',600,230,250,'#4a2c12',`900 ${P}`);a.t('karena terlalu menggemaskan',600,400,60,'#4a2c12',`italic ${P}`);a.t('HADIAH',600,1500,80,'#4a2c12',B);a.t('1.000.000 PELUKAN',600,1630,100,'#8d0b27',B)}),
...dasarFrames()]};
