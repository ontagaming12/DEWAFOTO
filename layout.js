// Halaman edit seperti aplikasi: foto selalu terlihat, menu di bawah
(()=>{const el=(tag,cls,...isi)=>{const e=document.createElement(tag);e.className=cls;e.append(...isi);return e};
$('#editback').textContent='← Bingkai';
const teks=t=>el('p','',t),btn=(t,cls)=>el('button',cls,t);
const edit=$('#edit'),atas=el('div','atas',$('#editback'),el('b','','Hias fotomu')),panggung=el('div','panggung',c),panel=el('div','panel'),menu=el('div','menu'),tools=$('#tools');
const halaman=[['🖼️','Foto',[teks('Mau ulang? Ketuk fotonya'),$('#shots'),el('div','row',$('#flipshot'),$('#poles'))]],
['🎨','Filter',[$('#filters')]],['🧸','Stiker',[$('#kat'),$('#stickers')]],['✏️','Coret',[teks('Gambar langsung di foto'),$('#pena')]],
['🎁','Simpan',[$('#save'),$('#video'),$('#simpanvideo'),el('small','tanpaklip','Mau foto bergerak? Ulang foto dan pilih mode Foto hidup.'),$('#raw'),$('#again')]]];
const buka=i=>{[...panel.children].forEach((p,j)=>p.hidden=i!=j);[...menu.children].forEach((b,j)=>b.classList.toggle('on',i==j));coretAktif=halaman[i][1]=='Coret';$('#pena').hidden=!coretAktif;if(coretAktif)sel=null;if(shots.length&&!edit.hidden)draw()};
halaman.forEach(([ikon,nama,isi],i)=>{panel.append(el('div','hal',...isi));const b=btn('','');b.append(el('span','',ikon),nama);b.onclick=()=>buka(i);menu.append(b)});
edit.replaceChildren(atas,panggung,tools,panel,menu);buka(0);
const munculLama=munculkan;munculkan=()=>{munculLama();$('.tanpaklip').hidden=!$('#video').hidden};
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
