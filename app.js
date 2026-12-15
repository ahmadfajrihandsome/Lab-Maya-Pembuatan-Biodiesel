const $=s=>document.querySelector(s);
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),3200)}
function go(p){document.querySelectorAll('.page').forEach(e=>e.classList.toggle('on',e.id===p));
 document.querySelectorAll('#menu button').forEach(b=>b.classList.toggle('on',b.dataset.p===p));
 if(p==='kuis')renderQuiz();if(p==='hasil')renderResult();scrollTo(0,0)}
document.querySelectorAll('#menu button').forEach(b=>b.onclick=()=>go(b.dataset.p));

/* ---------- DATA ---------- */
const TOOLS=[
{id:'r',e:'🧪',n:'Labu Leher Tiga (Reaktor)',f:'Tempat reaksi transesterifikasi. Tiga lehernya dipakai untuk termometer, kondensor, dan pengisian bahan.',ok:1},
{id:'k',e:'🧊',n:'Kondensor',f:'Mendinginkan uap metanol sehingga mengembun dan kembali ke reaktor. Metanol tidak hilang dan uap berbahaya berkurang.',ok:1},
{id:'s',e:'〰️',n:'Selang Penghubung',f:'Mengalirkan air pendingin antara pompa dan kondensor.',ok:1},
{id:'p',e:'💧',n:'Pompa Aquarium',f:'Mengalirkan air dingin terus-menerus ke kondensor.',ok:1},
{id:'h',e:'🔥',n:'Hotplate Magnetic Stirrer',f:'Memanaskan campuran sampai 60°C dan mengaduknya dengan magnet agar reaksi merata. Pemanasnya tertutup, bukan api.',ok:1},
{id:'c',e:'⏳',n:'Corong Pisah',f:'Memisahkan dua cairan yang tidak bercampur. Lapisan bawah (gliserol atau air) dikeluarkan lewat keran.',ok:1},
{id:'x',e:'🕯️',n:'Api Terbuka',f:'Tidak aman: metanol mudah terbakar.',ok:0},
{id:'y',e:'🥤',n:'Gelas Plastik',f:'Tidak tahan pelarut dan panas, sehingga tidak cocok sebagai wadah reaksi.',ok:0}];
const BAHAN=[
{e:'🛢️',n:'Minyak Jelantah',f:'Bahan baku utama. Minyak goreng bekas yang disaring dan dipanaskan untuk mengurangi air.'},
{e:'🧴',n:'Metanol',f:'Alkohol yang bereaksi dengan minyak membentuk metil ester (biodiesel). Beracun dan mudah terbakar.'},
{e:'⚪',n:'Katalis KOH',f:'Kalium hidroksida: mempercepat reaksi. Bersama metanol membentuk kalium metoksida. Korosif.'},
{e:'🚰',n:'Air Hangat',f:'Dipakai mencuci biodiesel agar sisa katalis, sabun, dan gliserol larut dan terbuang.'}];
const MATERI=[
['⛽','Pengertian Biodiesel','Biodiesel adalah bahan bakar nabati pengganti solar berupa metil ester asam lemak. Ia terbarukan dan lebih ramah lingkungan.'],
['🔁','Pengertian Transesterifikasi','Reaksi antara trigliserida (minyak) dengan alkohol (metanol) dengan bantuan katalis. Hasilnya metil ester (biodiesel) dan gliserol.'],
['🎯','Tujuan Pembuatan Biodiesel','Mengubah limbah minyak jelantah menjadi energi bermanfaat, mengurangi pencemaran, dan mengurangi ketergantungan pada bahan bakar fosil.'],
['1️⃣2️⃣','Transesterifikasi 1 dan 2 Tahap','Satu tahap: seluruh metanol dan KOH dipakai sekaligus. Dua tahap: 80% di tahap pertama dan 20% di tahap kedua, tiap tahap 60°C selama 1 jam. Dua tahap membantu reaksi lebih sempurna.'],
['⚗️','Fungsi Metanol dan KOH','Metanol adalah pereaksi yang menggantikan gliserol pada minyak. KOH adalah katalis yang mempercepat reaksi tanpa habis terpakai.'],
['🫙','Pemisahan Gliserol','Gliserol lebih berat dan tidak larut, sehingga mengendap di bawah. Campuran didiamkan di corong pisah, lalu gliserol dibuang lewat keran.'],
['🚿','Pencucian Biodiesel','Biodiesel dicuci air hangat 3 kali sampai air cucian jernih dan pH 7, untuk membuang sisa katalis, sabun, dan metanol.'],
['🌬️','Pengeringan Biodiesel','Sisa air dihilangkan dengan pengering vakum agar biodiesel jernih dan bermutu, sebab air dapat merusak mesin dan memicu pertumbuhan mikroba.']];

/* ---------- INIT PAGES ---------- */
function card(o,fn,i){return `<div class="card" onclick="${fn}(${i})"><div class="ic">${o.e}</div><h3>${o.n||o[1]}</h3>${o[2]?`<p>${o[2]}</p>`:''}</div>`}
$('#materiGrid').innerHTML=MATERI.map((m,i)=>`<div class="card"><div class="ic">${m[0]}</div><h3>${m[1]}</h3><p>${m[2]}</p></div>`).join('');
$('#alatGrid').innerHTML=TOOLS.slice(0,6).map((o,i)=>card(o,'showAlat',i)).join('');
$('#bahanGrid').innerHTML=BAHAN.map((o,i)=>card(o,'showBahan',i)).join('');
function showInfo(o){$('#alatInfo').innerHTML=`<div class="big">${o.e}</div><h3>${o.n}</h3><p>${o.f}</p>`}
function showAlat(i){showInfo(TOOLS[i])}function showBahan(i){showInfo(BAHAN[i])}

/* ---------- SVG BENCH ---------- */
const W='#9ad4e8';
function svgReactor(){return `<svg viewBox="0 0 420 300"><rect x="20" y="270" width="380" height="14" rx="5" fill="#b08968"/>
<rect x="95" y="240" width="130" height="30" rx="6" fill="#6b6b6b"/><circle cx="120" cy="255" r="5" fill="#e74c3c"/>
<defs><clipPath id="fc"><circle cx="160" cy="190" r="52"/></clipPath></defs>
<rect x="140" y="95" width="40" height="45" fill="#ffffff66" stroke="#555"/><rect x="108" y="130" width="22" height="30" fill="#ffffff66" stroke="#555" transform="rotate(-25 119 145)"/><rect x="190" y="130" width="22" height="30" fill="#ffffff66" stroke="#555" transform="rotate(25 201 145)"/>
<circle cx="160" cy="190" r="52" fill="#ffffff55" stroke="#555" stroke-width="2"/>
<g clip-path="url(#fc)"><rect id="liq" x="100" y="160" width="120" height="90" fill="#c8962b"/><rect id="gly" x="100" y="242" width="120" height="0" fill="#7a4a1c"/>
<g id="bubs" opacity="0"><circle class="bub" cx="140" cy="230" r="4" fill="#fff8"/><circle class="bub" cx="165" cy="235" r="3" fill="#fff8"/><circle class="bub" cx="185" cy="228" r="4" fill="#fff8"/><circle class="bub" cx="155" cy="222" r="3" fill="#fff8"/></g></g>
<rect x="143" y="20" width="34" height="100" fill="#d9f1fa" stroke="#555"/><rect id="cw" x="147" y="24" width="26" height="92" fill="${W}" opacity=".3"/>
<rect x="250" y="190" width="100" height="70" rx="8" fill="#4c8dae"/><text x="300" y="232" fill="#fff" text-anchor="middle" font-size="13">Pompa</text>
<path class="flow" d="M250 215 H225 V100 H177" fill="none" stroke="${W}" stroke-width="4" stroke-dasharray="6 4" opacity="0" id="hose1"/>
<path d="M250 215 H225 V100 H177" fill="none" stroke="#2c7a9c" stroke-width="2"/><path d="M143 40 H100 V235 H250" fill="none" stroke="#2c7a9c" stroke-width="2"/>
<rect x="105" y="105" width="10" height="55" fill="#e74c3c" transform="rotate(-25 110 130)"/>
<text x="160" y="14" text-anchor="middle" font-size="12" fill="#444">Kondensor</text><text x="160" y="298" text-anchor="middle" font-size="12" fill="#444">Hotplate stirrer + labu leher tiga</text></svg>`}
function svgFunnel(lbl1,lbl2){return `<svg viewBox="0 0 420 300"><rect x="20" y="276" width="380" height="14" rx="5" fill="#b08968"/>
<defs><clipPath id="fn"><path d="M110 50H250V120L190 220V250H170V220L110 120Z"/></clipPath></defs>
<path d="M110 50H250V120L190 220V250H170V220L110 120Z" fill="#fff6" stroke="#555" stroke-width="2"/>
<g clip-path="url(#fn)"><rect id="ftop" x="100" y="70" width="160" height="200" fill="#e0b94a"/><rect id="fbot" x="100" y="250" width="160" height="0" fill="#7a4a1c"/></g>
<rect x="163" y="228" width="34" height="8" rx="3" fill="#333"/><circle id="tap" cx="180" cy="232" r="10" fill="#2e7d4f" stroke="#fff" stroke-width="2" style="cursor:pointer" onclick="tapClick()"/>
<text x="180" y="270" text-anchor="middle" font-size="11" fill="#2e7d4f">Keran (klik)</text>
<text x="290" y="100" font-size="13" fill="#444">${lbl1}</text><text x="290" y="200" font-size="13" fill="#444" id="lblB">${lbl2}</text>
<circle id="drop" cx="180" cy="262" r="4" fill="#7a4a1c" opacity="0"/><rect x="150" y="262" width="60" height="14" fill="#cfe8f1" stroke="#555" opacity=".6"/></svg>`}
function svgDry(){return `<svg viewBox="0 0 420 300"><rect x="20" y="270" width="380" height="14" rx="5" fill="#b08968"/>
<defs><clipPath id="dc"><circle cx="140" cy="200" r="55"/></clipPath></defs>
<rect x="120" y="110" width="40" height="40" fill="#fff6" stroke="#555"/><circle cx="140" cy="200" r="55" fill="#fff6" stroke="#555" stroke-width="2"/>
<g clip-path="url(#dc)"><rect id="dliq" x="80" y="170" width="120" height="90" fill="#d7ae45"/><g id="wd" fill="#fff"><circle cx="120" cy="210" r="5"/><circle cx="150" cy="225" r="6"/><circle cx="165" cy="200" r="4"/><circle cx="125" cy="235" r="5"/></g></g>
<path d="M160 120 H260 V190" fill="none" stroke="#555" stroke-width="4"/>
<rect x="225" y="190" width="100" height="70" rx="8" fill="#6a6f8a"/><text x="275" y="222" fill="#fff" text-anchor="middle" font-size="13">Pompa</text><text x="275" y="240" fill="#fff" text-anchor="middle" font-size="13">Vakum</text>
<circle cx="275" cy="160" r="22" fill="#fff" stroke="#555"/><line id="ndl" x1="275" y1="160" x2="262" y2="172" stroke="#c0392b" stroke-width="3"/>
<text x="140" y="290" text-anchor="middle" font-size="12" fill="#444">Labu pengering vakum</text></svg>`}
$('#heroArt').innerHTML=svgReactor();

/* ---------- SIMULATION ENGINE ---------- */
const STG=['Persiapan','Transesterifikasi','Pemisahan Gliserol','Pencucian','Pengeringan'];
const GUIDE=[
'Kenali alat dan bahan. Klik alat yang dibutuhkan untuk transesterifikasi, lalu hindari alat yang tidak aman.',
'Pilih metode, lalu tekan Mulai. Suhu reaksi 60°C selama 1 jam pada setiap tahap.',
'Tekan Mulai agar campuran mengendap di corong pisah. Setelah dua lapisan terbentuk, klik keran untuk membuang gliserol.',
'Tekan Mulai untuk mencuci dengan air hangat. Ulangi 3 kali sampai air jernih dan pH 7.',
'Tekan Mulai untuk mengeringkan biodiesel dengan vakum sampai sisa air hilang.'];
let S,A=null,iv=null;
function stopA(){clearInterval(iv);A=null}
function anim(sec,fn,end){stopA();let t=0;A=1;iv=setInterval(()=>{if(S.paused)return;t+=.1;const p=Math.min(1,t/sec);fn(p);if(p>=1){stopA();end&&end()}},100)}
const el=id=>document.getElementById(id);
const fmt=m=>String(Math.floor(m)).padStart(2,'0')+':'+String(Math.floor((m%1)*60)).padStart(2,'0');
function simInit(){stopA();S={st:0,paused:false,ok:false,method:0,picked:[],wash:0,sep:false,drained:false,all:false,go:null};render()}
function meters(t,m,ph){$('#mTemp').textContent=Math.round(t);$('#mTime').textContent=fmt(m);$('#mPh').textContent=ph==null?'-':ph.toFixed(1)}
function render(){const s=S.st;S.ok=false;S.go=null;stopA();$('#next').style.display='none';
 $('#prog').style.width=(s*20+(S.all?20:0))+'%';
 $('#steps').innerHTML=STG.map((n,i)=>`<span class="${i<s||S.all?'ok':i===s?'cur':''}">${i+1}. ${n}</span>`).join('');
 $('#guide').textContent=GUIDE[s];meters(27,0,null);
 const st=$('#stage'),p=$('#panel');
 if(s<2){st.innerHTML=svgReactor()}else if(s===2){st.innerHTML=svgFunnel('Biodiesel (atas)','Gliserol (bawah)');const t=el('ftop');t.setAttribute('fill','#c8962b')}
 else if(s===3){st.innerHTML=svgFunnel('Biodiesel (atas)','Air cucian (bawah)');el('fbot').setAttribute('fill','#b9a37a');}
 else{st.innerHTML=svgDry()}
 if(s===0){p.innerHTML=`<div class="pnl"><b>Pilih alat yang dibutuhkan</b> (6 alat benar)<br>${TOOLS.map(t=>`<span class="chip" id="t${t.id}" onclick="pick('${t.id}')">${t.e} ${t.n}</span>`).join('')}<p id="pinfo">Bahan: minyak jelantah 🛢️, metanol 🧴, KOH ⚪. Semuanya hanya tampil virtual.</p></div>`;$('#bStart').disabled=true}
 if(s===1){p.innerHTML=`<div class="pnl"><b>Pilih metode</b><br><span class="chip" id="m1" onclick="method(1)">1 tahap</span><span class="chip" id="m2" onclick="method(2)">2 tahap</span><div id="split"></div><p id="rinfo">Minyak jelantah (virtual) direaksikan dengan larutan metanol dan KOH pada 60°C selama 1 jam tiap tahap, dengan pengadukan dan kondensor aktif.</p></div>`;$('#bStart').disabled=false;S.go=startReact}
 if(s===2){p.innerHTML=`<div class="pnl"><b>Pemisahan di corong pisah</b><p id="sinfo">Campuran dipindahkan ke corong pisah. Gliserol lebih berat sehingga mengendap di bawah.</p></div>`;S.go=startSep;$('#bStart').disabled=false}
 if(s===3){p.innerHTML=`<div class="pnl"><b>Pencucian</b> <span id="wn">0</span>/3<p id="winfo">Air hangat membuang sisa katalis, sabun, dan metanol. Selesai bila air cucian jernih dan pH 7.</p></div>`;S.go=startWash;$('#bStart').disabled=false}
 if(s===4){p.innerHTML=`<div class="pnl"><b>Pengeringan vakum</b><p id="dinfo">Tekanan rendah membantu air menguap pada suhu rendah. Tujuannya menghilangkan sisa air agar biodiesel jernih dan tahan simpan.</p></div>`;S.go=startDry;$('#bStart').disabled=false}
}
function pick(id){const t=TOOLS.find(x=>x.id===id),c=el('t'+id);$('#pinfo').innerHTML=`<b>${t.n}:</b> ${t.f}`;
 if(!t.ok){c.classList.add('shake');setTimeout(()=>c.classList.remove('shake'),500);toast('Alat ini tidak sesuai untuk praktikum.');return}
 if(!S.picked.includes(id)){S.picked.push(id);c.classList.add('good')}
 if(S.picked.length===6)done('✅ Persiapan selesai! Semua alat sudah lengkap.')}
function method(n){if(A)return;S.method=n;el('m1').classList.toggle('good',n===1);el('m2').classList.toggle('good',n===2);
 el('split').innerHTML=n===1?`<div class="split"><i style="width:100%;background:#2e7d4f">100% metanol + KOH</i></div>`:
 `<div class="split"><i style="width:80%;background:#2e7d4f">Tahap 1: 80%</i><i style="width:20%;background:#b08968">Tahap 2: 20%</i></div>`}
function done(m){S.ok=true;toast(m);const b=$('#next');b.style.display='inline-block';b.textContent=S.st<4?`Lanjut ke Tahap ${S.st+2}: ${STG[S.st+1]} ▶`:'Lihat Hasil Akhir 🏁'}
$('#next').onclick=()=>{if(S.st<4){S.st++;render()}else{S.all=true;$('#prog').style.width='100%';localStorage&&0;go('hasil')}};
function startReact(){if(!S.method){toast('Pilih metode dulu.');return}if(A)return;
 const segs=S.method===1?[1]:[.8,.2],names=S.method===1?['Reaksi 1 tahap']:['Tahap 1 (80%)','Tahap 2 (20%)'];
 el('bubs').setAttribute('opacity',1);el('hose1').setAttribute('opacity',1);$('#bStart').disabled=true;
 const run=i=>{$('#rinfo').innerHTML=`<b>${names[i]}</b>: ${Math.round(segs[i]*100)}% metanol dan KOH. Suhu 60°C, 1 jam, diaduk. Kondensor mengembunkan uap metanol.`;
  anim(15,p=>{meters(27+Math.min(1,p*3)*33,p*60,null);el('liq').setAttribute('fill',mix('#c8962b','#e3bd4f',(i+p)/segs.length));el('gly').setAttribute('height',(i+p)/segs.length*14);el('gly').setAttribute('y',242-(i+p)/segs.length*14)},
  ()=>{if(i+1<segs.length){toast('Tahap 1 selesai. Lanjut tahap 2.');run(i+1)}else{el('bubs').setAttribute('opacity',0);done('✅ Transesterifikasi selesai! Terbentuk biodiesel dan gliserol.')}})};run(0)}
function mix(a,b,t){const h=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16));const A_=h(a),B=h(b);return'rgb('+A_.map((v,i)=>Math.round(v+(B[i]-v)*t)).join()+')'}
function startSep(){if(A||S.sep)return;$('#bStart').disabled=true;
 anim(10,p=>{const h=p*70;el('fbot').setAttribute('y',250-h);el('fbot').setAttribute('height',h);meters(40-p*13,p*20,null)},
 ()=>{S.sep=true;$('#sinfo').innerHTML='Dua lapisan terbentuk: <b>biodiesel di atas</b>, <b>gliserol di bawah</b>. Klik keran hijau untuk membuang gliserol.';toast('Dua lapisan sudah terbentuk. Klik keran!')})}
function tapClick(){if(S.st===2){if(!S.sep){toast('Tunggu sampai dua lapisan terbentuk (tekan Mulai).');return}
  if(A||S.drained)return;el('drop').setAttribute('opacity',1);
  anim(5,p=>{const h=70*(1-p);el('fbot').setAttribute('y',250-h);el('fbot').setAttribute('height',h);el('ftop').setAttribute('y',70+70*p)},
  ()=>{S.drained=true;el('drop').setAttribute('opacity',0);done('✅ Gliserol berhasil dipisahkan.')})}
 else if(S.st===3){toast('Keran dibuka otomatis setiap selesai pencucian.')}}
const PH=[10.5,9.2,8.0,7.0],CL=['#b9a37a','#d4c39a','#e5dcc0','#dff1f7'];
function startWash(){if(A||S.wash>=3)return;$('#bStart').disabled=true;const n=S.wash;
 el('ftop').setAttribute('y',70);el('ftop').setAttribute('fill','#d9b24a');
 anim(7,p=>{const h=Math.min(1,p*2)*60;el('fbot').setAttribute('y',250-h);el('fbot').setAttribute('height',h);el('fbot').setAttribute('fill',mix(CL[n],CL[n+1],p));
  meters(50,p*10,PH[n]+(PH[n+1]-PH[n])*p)},
 ()=>{S.wash++;$('#wn').textContent=S.wash;if(S.wash<3){toast(`Pencucian ke-${S.wash} selesai. Tekan Mulai untuk berikutnya.`);$('#winfo').textContent=`pH ${PH[S.wash].toFixed(1)}. Air masih agak keruh. Lanjutkan pencucian.`;$('#bStart').disabled=false}
  else{$('#winfo').textContent='Air cucian jernih dan pH 7. Pencucian selesai.';done('✅ Pencucian 3 kali selesai, pH 7!')}})}
function startDry(){if(A||S.ok)return;$('#bStart').disabled=true;
 anim(12,p=>{el('dliq').setAttribute('fill',mix('#d7ae45','#f4d65f',p));el('wd').setAttribute('opacity',1-p);el('ndl').setAttribute('x2',275-13+p*26);meters(45,p*30,null)},
 ()=>{$('#dinfo').textContent='Sisa air hilang. Biodiesel tampak lebih jernih.';done('✅ Pengeringan selesai! Biodiesel jernih.')})}
$('#bStart').onclick=()=>{if(S.go)S.go()};
$('#bPause').onclick=()=>{S.paused=true;toast('Simulasi dijeda')};
$('#bResume').onclick=()=>{S.paused=false;toast('Simulasi dilanjutkan')};
$('#bReset').onclick=()=>{simInit();toast('Simulasi diulang dari awal')};
simInit();
document.querySelector('[data-p="sim"]').addEventListener('click',()=>$('#modal').classList.add('on'));
$('.btn').addEventListener('click',()=>{});
const _go=go;go=function(p){_go(p);if(p==='sim')$('#modal').classList.add('on')};
document.querySelectorAll('#menu button').forEach(b=>b.onclick=()=>go(b.dataset.p));
$('#modal').classList.remove('on');

/* ---------- KUIS ---------- */
const Q=[
['Apa fungsi labu leher tiga pada praktikum ini?',['Tempat menyimpan air','Reaktor tempat reaksi','Alat pengering','Alat pemisah gliserol'],1,'Labu leher tiga berfungsi sebagai reaktor tempat transesterifikasi.'],
['Fungsi kondensor adalah...',['Memanaskan minyak','Menyaring minyak','Mengembunkan uap metanol','Mengukur pH'],2,'Kondensor mendinginkan uap metanol sehingga kembali ke reaktor.'],
['Fungsi katalis KOH adalah...',['Mempercepat reaksi','Mewarnai biodiesel','Menjadi bahan bakar','Mendinginkan campuran'],0,'Katalis mempercepat reaksi tanpa habis terpakai.'],
['Suhu reaksi pada materi praktikum ini adalah...',['30°C','45°C','60°C','100°C'],2,'Reaksi berlangsung pada 60°C selama 1 jam per tahap.'],
['Pada metode dua tahap, pembagian metanol dan KOH adalah...',['50% dan 50%','80% dan 20%','20% dan 80%','100% dan 0%'],1,'Tahap pertama 80% dan tahap kedua 20%.'],
['Setelah didiamkan, lapisan atas di corong pisah adalah...',['Gliserol','Air','Biodiesel','KOH padat'],2,'Biodiesel lebih ringan sehingga berada di atas, gliserol di bawah.'],
['Alat untuk memisahkan biodiesel dan gliserol adalah...',['Kondensor','Corong pisah','Hotplate','Pompa aquarium'],1,'Corong pisah memisahkan dua cairan yang tidak bercampur.'],
['Pencucian biodiesel dilakukan sampai...',['1 kali, pH 3','2 kali, pH 10','3 kali, air jernih dan pH 7','5 kali, air keruh'],2,'Dicuci 3 kali sampai air jernih dan pH 7.'],
['Tujuan pengeringan biodiesel adalah...',['Menambah gliserol','Menghilangkan sisa air','Menambah KOH','Mengubah jadi minyak'],1,'Pengeringan membuang sisa air agar biodiesel jernih dan bermutu.'],
['Hasil samping transesterifikasi adalah...',['Gliserol','Metanol murni','Air suling','Garam dapur'],0,'Selain biodiesel (metil ester), reaksi menghasilkan gliserol.']];
let QS={i:0,sc:0,ans:[],lock:false};
function renderQuiz(){const q=$('#quiz');
 if(!S.all){q.innerHTML='<div class="box">🔒 Selesaikan dulu seluruh tahapan praktikum agar kuis terbuka.<br><br><button class="btn" onclick="go(\'sim\')">Ke Praktikum</button></div>';return}
 if(QS.i>=Q.length){const pc=QS.sc*10;const msg=pc>=80?'🏆 Hebat! Kamu memahami proses biodiesel dengan sangat baik.':pc>=60?'👍 Bagus! Pelajari lagi bagian yang masih salah.':'📚 Ayo ulangi materi dan simulasi, kamu pasti bisa!';
  q.innerHTML=`<div class="box"><h3>Skor akhir: ${pc}/100 (${QS.sc} dari 10 benar)</h3><p>${msg}</p></div><div class="box"><b>Pembahasan</b>${Q.map((x,i)=>`<p>${i+1}. ${x[0]}<br>${QS.ans[i]===x[2]?'✅':'❌'} Jawaban benar: <b>${x[1][x[2]]}</b>. ${x[3]}</p>`).join('')}</div><button class="btn" onclick="QS={i:0,sc:0,ans:[],lock:false};renderQuiz()">↺ Ulangi Kuis</button> <button class="btn alt" onclick="go('hasil')">Lihat Hasil Akhir</button>`;return}
 const c=Q[QS.i];q.innerHTML=`<div class="box"><div class="bar"><div id="qp" style="height:100%;background:var(--g);width:${QS.i*10}%"></div></div><h3>Soal ${QS.i+1} dari 10</h3><p>${c[0]}</p>${c[1].map((o,j)=>`<button class="opt" onclick="ans(${j})">${'ABCD'[j]}. ${o}</button>`).join('')}<p id="fb"></p></div>`}
function ans(j){if(QS.lock)return;QS.lock=true;const c=Q[QS.i],bs=document.querySelectorAll('.opt');QS.ans[QS.i]=j;
 bs[c[2]].classList.add('right');if(j!==c[2])bs[j].classList.add('wrong');else QS.sc++;
 $('#fb').innerHTML=(j===c[2]?'✅ Benar! ':'❌ Kurang tepat. ')+c[3]+'<br><br><button class="btn" onclick="QS.i++;QS.lock=false;renderQuiz()">'+(QS.i<9?'Soal berikutnya ▶':'Lihat Skor')+'</button>'}

/* ---------- HASIL ---------- */
function renderResult(){const r=$('#result');
 if(!S.all){r.innerHTML='<div class="box">🔒 Hasil tampil setelah semua tahapan praktikum selesai.<br><br><button class="btn" onclick="go(\'sim\')">Ke Praktikum</button></div>';return}
 r.innerHTML=`<div class="box" style="text-align:center"><svg viewBox="0 0 200 180" width="200"><rect x="55" y="40" width="90" height="120" rx="12" fill="#ffffff88" stroke="#555" stroke-width="2"/><rect x="58" y="70" width="84" height="87" rx="9" fill="#f4d65f"/><ellipse cx="100" cy="70" rx="42" ry="5" fill="#ffe98a"/><rect x="80" y="28" width="40" height="14" fill="#b08968"/></svg><h3>Biodiesel hasil simulasi 🎉</h3><p>Cairan jernih kekuningan, siap dipelajari sebagai bahan bakar alternatif.</p></div>
 <div class="box"><b>Ringkasan proses</b><ol><li>Persiapan alat dan bahan.</li><li>Transesterifikasi ${S.method===2?'2 tahap (80% dan 20%)':'1 tahap'} pada 60°C, 1 jam per tahap.</li><li>Pemisahan gliserol dengan corong pisah.</li><li>Pencucian air hangat 3 kali sampai pH 7.</li><li>Pengeringan vakum untuk membuang sisa air.</li></ol></div>
 <div class="box"><b>Biodiesel dan Gliserol</b><table><tr><th></th><th>Biodiesel</th><th>Gliserol</th></tr><tr><td>Posisi</td><td>Lapisan atas</td><td>Lapisan bawah</td></tr><tr><td>Massa jenis</td><td>Lebih ringan</td><td>Lebih berat</td></tr><tr><td>Kegunaan</td><td>Bahan bakar</td><td>Hasil samping (sabun, kosmetik)</td></tr></table></div>
 <div class="box"><b>Kesimpulan</b><p>Minyak jelantah dapat diubah menjadi biodiesel melalui transesterifikasi dengan metanol dan katalis KOH, dilanjutkan pemisahan gliserol, pencucian, dan pengeringan. Proses ini mengurangi limbah dan menghasilkan energi terbarukan. Ingat: praktik nyata hanya di laboratorium dengan pengawasan.</p></div>
 <button class="btn" onclick="S.all=false;QS={i:0,sc:0,ans:[],lock:false};simInit();go('sim')">↺ Ulangi Simulasi</button> <button class="btn alt" onclick="go('kuis')">📝 Ke Kuis</button>`}
