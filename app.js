const $=id=>document.getElementById(id);
DERSLER.sort((a,b)=>a.seviye-b.seviye);
let kilit=null,kilitIste=false;
async function uyanik(ac_){kilitIste=ac_;try{
  if(ac_&&!kilit&&navigator.wakeLock){kilit=await navigator.wakeLock.request('screen');kilit.addEventListener('release',()=>kilit=null);if(!kilitIste)kilit.release()}
  else if(!ac_&&kilit)kilit.release();}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&kilitIste)uyanik(true)});
const hizlar=[['🐢',2.8,'Yavaş'],['🚶',1.6,'Normal'],['🐇',.9,'Hızlı']];
let zaman,acikListe=false;
function haber(m){const e=$('haber');e.textContent=m;e.classList.add('acik');clearTimeout(zaman);zaman=setTimeout(()=>e.classList.remove('acik'),1600)}
function sira(){let id=null;try{id=localStorage.getItem('sira')}catch(e){}return DERSLER.find(x=>x.id==id)||DERSLER.find(x=>!oku().includes(x.id))||DERSLER[0]}
function siraYaz(x){try{localStorage.setItem('sira',x.id)}catch(e){}}
const SEVIYE={1:'🌱 1. Seviye · Şekillerle çizmek',2:'🌷 2. Seviye · Kılavuz çizgiler ve detay',3:'🌳 3. Seviye · Form ve gölge',4:'👑 4. Seviye · Ressam',5:'💎 5. Seviye · Usta',6:'🏙️ 6. Seviye · Perspektif',7:'🖋️ 7. Seviye · Çizgi sanatı',8:'🦌 8. Seviye · Adım adım ustalık'};
let d,i,h=0,kare=0;
function oku(){try{return JSON.parse(localStorage.getItem('biten'))||[]}catch(e){return[]}}
function kaydet(id){try{localStorage.setItem('biten',JSON.stringify([...new Set([...oku(),id])]))}catch(e){}}
const yol=(p,c)=>`<path class="cz ${c}" pathLength="1" d="${p}"/>`;
const gol=p=>`<path class="golge" d="${p}"/>`;
const ton=(t,c)=>`<path class="ton ${c}" d="${t[0]}" fill="${t[1]}" style="--o:${t[2]}" filter="url(#yumus)"/>`;
const DEF='<defs><filter id="yumus" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="11"/></filter><pattern id="tarama" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#4b3a47" opacity=".12"/><path d="M0 0V9" stroke="#4b3a47" stroke-width="2.5" opacity=".35"/></pattern></defs>';
const RENK={1:'#eafbea',2:'#fff0f6',3:'#f0ebff',4:'#fff7d9',5:'#e6f4ff',6:'#ffeee2',7:'#f6f4f1',8:'#eef3e6'};
const resim=x=>x.adimlar.map(a=>(a.ton||[]).map(t=>ton(t,'')).join('')).join('')+x.adimlar.map(a=>(a.golge||[]).map(gol).join('')+(a.cizgiler||[]).map(p=>yol(p,x.yumusak?'eski ince':'eski')).join('')).join('');
function ac(x){uyanik(true);d=x;siraYaz(x);i=0;$('ev').hidden=true;$('bitti').hidden=true;$('ders').hidden=false;goster()}
let sesli=false;
function oku_yazi(){
  if(!('speechSynthesis' in window))return;
  speechSynthesis.cancel();
  if(!sesli||$('ders').hidden)return;
  const u=new SpeechSynthesisUtterance(d.adimlar[i].yazi);u.lang='tr-TR';u.rate=.95;
  const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('tr'));if(v)u.voice=v;
  speechSynthesis.speak(u);
}
function konfeti(){
  for(let n=0;n<45;n++){const e=document.createElement('span');e.className='konfeti';
    e.textContent=['🌸','⭐','💜','✨','🎀'][n%5];
    e.style.cssText=`left:${Math.random()*100}vw;font-size:${16+Math.random()*20}px;animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*.8}s`;
    document.body.append(e);setTimeout(()=>e.remove(),5500)}
}
function liste(kutu){
  const b=oku();kutu.innerHTML='';
  for(const n in SEVIYE){
    kutu.insertAdjacentHTML('beforeend',`<h3 class="seviye">${SEVIYE[n]}</h3><div class="kartlar"></div>`);
    DERSLER.filter(x=>x.seviye==n).forEach(x=>{const k=document.createElement('button');k.className='kart';
      k.style.setProperty('--renk',RENK[n]);
      k.innerHTML=`<svg viewBox="-10 -10 420 420">${resim(x)}</svg>${x.ad}<small>${x.ogren} · ${x.adimlar.length} adım</small>${b.includes(x.id)?'<b>⭐</b>':''}`;
      k.onclick=()=>{$('secici').hidden=true;ac(x)};
      kutu.lastElementChild.append(k)});
  }
}
function ev(){
  cancelAnimationFrame(kare);
  $('ev').hidden=false;$('ders').hidden=true;$('bitti').hidden=true;oku_yazi();uyanik(false);
  const b=oku(),n_=DERSLER.filter(x=>b.includes(x.id)).length;
  $('dolu').style.width=100*n_/DERSLER.length+'%';
  $('kac').textContent=`${DERSLER.length} resimden ${n_} tanesini çizdin ⭐`;
  const s=sira(),no=DERSLER.indexOf(s)+1;
  $('simdi').style.setProperty('--renk',RENK[s.seviye]);
  $('simdi').innerHTML=`<svg viewBox="-10 -10 420 420">${resim(s)}</svg><small>Ders ${no} / ${DERSLER.length} · ${s.seviye}. seviye</small><h3>${s.ad}</h3><p>${s.ogren}</p><button id="basla">Başla ✏️</button>`;
  $('basla').onclick=()=>ac(s);
  $('yol').hidden=!acikListe;$('hepsi').textContent=acikListe?'Dersleri gizle':'Seviyeyi değiştir · tüm dersler';
  liste($('yol'));galeri();
}
function goster(){
  cancelAnimationFrame(kare);
  const a=d.adimlar,silindi=a.slice(0,i+1).some(x=>x.sil);
  let s=a.slice(0,i+1).map((x,j)=>(x.ton||[]).map(t=>ton(t,j==i?'belir':'')).join('')).join('');
  for(let j=0;j<=i;j++){
    s+=(a[j].golge||[]).map(gol).join('');
    if(!silindi)s+=(a[j].kilavuz||[]).map(p=>yol(p,j==i?'kil ciz':'kil')).join('');
    s+=(a[j].cizgiler||[]).map(p=>yol(p,(j==i?'yeni ciz':'eski')+(d.yumusak?' ince':''))).join('');
  }
  const v=$('svg');v.innerHTML=s+'<text class="kalem" visibility="hidden">✏️</text>';
  const ps=[...v.querySelectorAll('.ciz')],k=v.querySelector('.kalem'),T=hizlar[h][1]*1000,t0=performance.now();
  ps.forEach(p=>{p.style.strokeDasharray='1 2';p.style.strokeDashoffset=1.05});
  function adim(t){
    const g=(t-t0)/T;
    ps.forEach((p,n)=>p.style.strokeDashoffset=1.05*(1-Math.min(1,Math.max(0,g-n))));
    const p=ps[Math.floor(Math.max(0,g))];
    if(p){const q=p.getPointAtLength(p.getTotalLength()*(Math.max(0,g)%1));
      k.setAttribute('x',q.x-3);k.setAttribute('y',q.y);k.setAttribute('visibility','visible');
      kare=requestAnimationFrame(adim);
    }else k.setAttribute('visibility','hidden');
  }
  if(ps.length)kare=requestAnimationFrame(adim);
  $('baslik').textContent=d.ad;$('yazi').textContent=a[i].yazi;
  $('sayac').textContent='Adım '+(i+1)+' / '+a.length;
  $('cubuk').style.width=100*(i+1)/a.length+'%';$('ses').textContent=sesli?'🔊':'🔇';oku_yazi();
  $('geri').disabled=i==0;$('hiz').innerHTML=`<i>${hizlar[h][0]}</i><span>Hız: ${hizlar[h][2]}</span>`;
  $('ileri').textContent=i==a.length-1?'Bitirdim ✅':'İleri ➡️';
}
$('ileri').onclick=()=>{if(i<d.adimlar.length-1){i++;goster()}else{kaydet(d.id);siraYaz(DERSLER[(DERSLER.indexOf(d)+1)%DERSLER.length]);$('eser').innerHTML=resim(d);$('sonraki').hidden=d==DERSLER[DERSLER.length-1];$('bitti').hidden=false;konfeti()}};
$('geri').onclick=()=>{if(i){i--;goster()}};
$('tekrar').onclick=()=>{goster();haber('🔁 Bu adımı baştan çiziyorum')};
$('hiz').onclick=()=>{h=(h+1)%3;goster();haber(hizlar[h][0]+' Kalem şimdi: '+hizlar[h][2])};
$('hepsi').onclick=()=>{acikListe=!acikListe;ev()};
$('geriEv').onclick=$('bittiEv').onclick=ev;
$('sonraki').onclick=()=>ac(DERSLER[DERSLER.indexOf(d)+1]);
$('ses').onclick=()=>{sesli=!sesli;$('ses').textContent=sesli?'🔊':'🔇';oku_yazi()};
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute">'+DEF+'</svg>');

// renk
const TEMALAR=[['#ff5fa8','#d83e85','#ff8cc6','#8b6cf6','#fff0f8'],['#8b6cf6','#6646d6','#b59cff','#5b7cfa','#f3efff'],['#2e9be6','#1c75b5','#62c4f5','#4a6fe3','#eaf6ff'],['#17a673','#0f7a53','#5fd3a5','#2e9bb0','#eafbf3']];
function tema(n){['--p','--pk','--p2','--mor','--zemin'].forEach((k,j)=>document.documentElement.style.setProperty(k,TEMALAR[n][j]));
  try{localStorage.setItem('tema',n)}catch(e){}
  [...$('renkler').children].forEach((b,j)=>b.classList.toggle('secili',j==n))}
TEMALAR.forEach((t,n)=>{const b=document.createElement('button');b.style.background=t[0];b.setAttribute('aria-label','Renk '+(n+1));b.onclick=()=>tema(n);$('renkler').append(b)});
let t0_=0;try{t0_=+localStorage.getItem('tema')||0}catch(e){}
tema(TEMALAR[t0_]?t0_:0);
// ders değiştirme
$('liste').onclick=()=>{liste($('seciciYol'));$('secici').hidden=false};
$('kapat').onclick=()=>$('secici').hidden=true;
// resimlerim
function db(){return new Promise((ok,no)=>{const r=indexedDB.open('cizzy',1);r.onupgradeneeded=()=>r.result.createObjectStore('resim',{autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function galeri(){try{
  const t=(await db()).transaction('resim').objectStore('resim'),k=t.getAllKeys(),v=t.getAll();
  v.onsuccess=()=>{$('resimlerim').hidden=!v.result.length;$('galeri').innerHTML='';
    v.result.forEach((r,j)=>{const f=document.createElement('figure');f.innerHTML='<img alt=""><figcaption></figcaption><button aria-label="Sil">🗑️</button>';
      f.querySelector('img').src=r.veri;f.querySelector('figcaption').textContent=r.ad;
      f.querySelector('button').onclick=async()=>{if(!confirm('Bu resim silinsin mi?'))return;const tx=(await db()).transaction('resim','readwrite');tx.objectStore('resim').delete(k.result[j]);tx.oncomplete=galeri};
      $('galeri').prepend(f)})};
}catch(e){}}
$('foto').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  try{const img=await createImageBitmap(f),o=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');
    c.width=img.width*o;c.height=img.height*o;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    const tx=(await db()).transaction('resim','readwrite');tx.objectStore('resim').add({ad:d.ad,veri:c.toDataURL('image/jpeg',.8)});
    tx.oncomplete=()=>{ev();setTimeout(()=>$('resimlerim').scrollIntoView({behavior:'smooth'}),100)};
  }catch(err){alert('Fotoğraf eklenemedi, bir daha dener misin?')}
  e.target.value=''};
// pwa
let istek=null;
const kurulu=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(kurulu)$('kur').hidden=true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();istek=e});
addEventListener('appinstalled',()=>$('kur').hidden=true);
$('kur').onclick=async()=>{
  if(istek){istek.prompt();await istek.userChoice;istek=null;return}
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
  const t=ios?['Alttaki ya da üstteki <b>Paylaş</b> düğmesine bas','<b>Ana Ekrana Ekle</b>yi seç','<b>Ekle</b>ye bas. Bitti!']
   :['Tarayıcının menüsünü aç (<b>⋮</b>)','<b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>yi seç','Onayla. Bitti!'];
  $('tarif').innerHTML=t.map(x=>'<li>'+x+'</li>').join('');$('rehber').hidden=false};
$('rehberKapat').onclick=()=>$('rehber').hidden=true;
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
ev();
