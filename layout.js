// Halaman edit seperti aplikasi: foto selalu terlihat, menu di bawah
(()=>{const el=(tag,cls,...isi)=>{const e=document.createElement(tag);e.className=cls;e.append(...isi);return e};
$('#editback').textContent='← Bingkai';
const teks=t=>el('p','',t),btn=(t,cls)=>el('button',cls,t);
const edit=$('#edit'),atas=el('div','atas',$('#editback'),el('b','','Hias fotomu')),panggung=el('div','panggung',c),panel=el('div','panel'),menu=el('div','menu'),tools=$('#tools');
const halaman=[['🖼️','Foto',[teks('Mau ulang? Ketuk fotonya'),$('#shots'),el('div','row',$('#flipshot'),$('#poles'))]],
['🎨','Filter',[$('#filters')]],['🧸','Stiker',[$('#kat'),$('#stickers')]],['✏️','Coret',[teks('Gambar langsung di foto'),$('#pena')]],
['🎁','Simpan',[$('#save'),$('#video'),$('#simpanvideo'),el('small','tanpaklip','Mau foto bergerak? Ulang foto dan pilih mode Foto hidup.'),$('#raw'),$('#again')]]];
let langkahKini=0;
const kembali=btn('← Kembali',''),lanjut=btn('Lanjut →','main'),langkah=el('b','langkah');menu.append(kembali,langkah,lanjut);
const buka=i=>{langkahKini=i;[...panel.children].forEach((p,j)=>p.hidden=i!=j);const[ikon,nama]=halaman[i];langkah.textContent=ikon+' '+nama+' '+(i+1)+'/'+halaman.length;
kembali.style.visibility=i?'visible':'hidden';lanjut.style.visibility=i<halaman.length-1?'visible':'hidden';
coretAktif=nama=='Coret';$('#pena').hidden=!coretAktif;if(nama!='Stiker')sel=null;panel.scrollTop=0;if(shots.length&&!edit.hidden)draw()};
kembali.onclick=()=>buka(langkahKini-1);lanjut.onclick=()=>buka(langkahKini+1);
halaman.forEach(([,,isi])=>panel.append(el('div','hal',...isi)));
edit.replaceChildren(atas,panggung,tools,panel,menu);buka(0);
const munculLama=munculkan;munculkan=()=>{buka(0);munculLama();$('.tanpaklip').hidden=!$('#video').hidden};
// Pilihan mode foto di HP
if(!matchMedia('(pointer:coarse)').matches)return;
const biasa=btn('📸 Foto biasa','on'),gerak=$('#live'),info=el('small','info'),pilih=el('div','mode',biasa,gerak);
gerak.textContent='🎞️ Foto hidup';$('#shoot').children[0].after(pilih,info);
const label=()=>{if(retake==null){$('#native').textContent='📸 Buka kamera HP';$('#start').textContent='🔴 Mulai foto hidup'}};
const mode=m=>{if(busy)return;hidup=m;gerak.classList.toggle('on',m);biasa.classList.toggle('on',!m);document.body.classList.toggle('live',m);
info.textContent=m?'Pilih timer, tekan tombol merah, lalu bergerak selama hitung mundur.':'Paling jernih. Memakai aplikasi kamera HP, hasilnya foto diam.';
if(m)camera();else{v.srcObject?.getTracks().forEach(t=>t.stop());v.srcObject=null}label()};
biasa.onclick=()=>mode(false);gerak.onclick=()=>mode(true);mode(false);
const selesai=endRetake;endRetake=()=>{selesai();label()}})();
