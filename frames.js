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
make('Pemutar Musik',M,[[150,150,900,1000]],a=>{},a=>{a.text('lagu favorit kita ♡',600,1250,80,'#fff',S);a.box(150,1360,900,14,'#ffffff55',7);a.box(150,1360,430,14,'#fff',7);a.box(565,1348,38,38,'#fff',19);a.text('⏮     ⏸     ⏭',600,1520,120,'#fff','sans-serif');a.box(250,1660,700,12,'#fff',6)}),
make('Surat Udara','#efe4cc',col(230,110,740,420,3,24),a=>{for(let i=-30;i<50;i++){a.g.fillStyle=i%2?'#b3131f':'#1d3f72';a.g.beginPath();const x=i*90;a.g.moveTo(x,0);a.g.lineTo(x+45,0);a.g.lineTo(x+945,H);a.g.lineTo(x+900,H);a.g.fill()}a.box(70,60,1060,1680,'#f6ecd7')},a=>{a.text('BESTIE POST',600,1530,110,'#1d3f72');a.text('par avion, with love',600,1630,60,'#b3131f',S);a.text(d,600,1700,34,'#1d3f72','serif');deco(a,[['💌',190,1600,130],['📮',1010,1600,130]])})
]}
