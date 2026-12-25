// Durum, olaylar ve çizim
const UI={dan:{},psk:{}},KEY='dem-demo-2',$=i=>document.getElementById(i);
const SEN=[
 ['Danışan ekle ve hesabını aç','Psikolog danışan ekler, dosyasında “Daveti danışan olarak aç” ile kayıt tamamlanır.','psk',s=>{s.ui.psk.tab='danisan'}],
 ['Çalışma saatini belirle, randevu al','Haftalık saatleri ya da bir özel tarihi değiştirin. Danışan yalnızca açık kalan saatleri görür, seçince randevu kesinleşir.','psk',s=>{Object.assign(s.ui.psk,{tab:'ayar',at:'saat'})}],
 ['Randevuyu onaya bağla','Ayarlarda “Onayımla kesinleşsin” seçin. Danışanın isteği Bugün ekranında onayınızı bekler.','psk',s=>{Object.assign(s.ui.psk,{tab:'ayar',at:'tur'})}],
 ['Görüşme bağlantısı ekle','Cuma 15.00 randevusuna bağlantı ekleyin, danışanda “Görüşmeye katıl” belirir.','psk',s=>{Object.assign(s.ui.psk,{tab:'dosya',c:'elif'})}],
 ['Bir kaydı seçtiğin psikologla paylaş','Ruh hâlini kaydedip Selin Arman ile paylaşın. Mert Aydın hesabında görünmez.','dan',s=>{s.ui.dan.tab='bugun'}],
 ['Şablonla seans notu yaz','Serbest, SOAP, DAP ya da BIRP seçin. Not, danışan tarafında hiçbir ekranda yer almaz.','psk',s=>{Object.assign(s.ui.psk,{tab:'seans',s:'c1',c:'can'})}],
 ['Çalışma ver, sonucunu gör','Danışan uyku anketini doldurur, yanıtlar psikoloğun dosyasına düşer.','dan',s=>{s.ui.dan.tab='calis'}],
 ['Seansın dökümünü başlat','Onay veren danışanda döküm bu cihazdan başlar. Bitince metin seansa eklenir.','psk',s=>{Object.assign(s.ui.psk,{tab:'seans',s:'d1',c:'derya'})}],
 ['Kendi anketini oluştur','Kütüphanede soruları yazıp danışana görev olarak verin.','psk',s=>{Object.assign(s.ui.psk,{tab:'kutup',kt:'form'})}],
 ['Hedef dönemini işaretle','Danışan günlük ya da tarih aralıklı hedefini tamamlandı veya tamamlanmadı diye kaydeder.','dan',s=>{Object.assign(s.ui.dan,{tab:'kayit',sub:'hedef'})}],
 ['Döküm tercihini değiştir','Danışan “Döküm istemiyorum” seçince psikoloğun örüntü listesi kapanır.','dan',s=>{s.ui.dan.tab='profil'}]];
function guide(){$('guide').innerHTML=`<div class="row sb"><h2>Deneyebileceğiniz senaryolar</h2><button class="xb x" id="gx" aria-label="Kapat">${ic('x')}</button></div><p class="m" style="margin:6px 0 12px">İki rol aynı veriyi kullanır. Birinde yaptığınız işlem diğerinde görünür.</p><ul>${SEN.map((s,i)=>`<li><div><h3>${s[0]}</h3><p class="s m">${s[1]}</p></div><button class="b o" data-s="${i}" aria-label="${s[0]}: başlat">Başlat</button></li>`).join('')}</ul>`}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(S))}catch{}};
function draw(id,html,sh){
 const r=$(id),k={},ae=r.contains(document.activeElement)?document.activeElement:null,fs=ae&&(ae.id?'#'+CSS.escape(ae.id):ae.dataset.a?`[data-a="${ae.dataset.a}"][data-v="${CSS.escape(ae.dataset.v||'')}"]`:ae.dataset.c?`[data-c="${ae.dataset.c}"][data-v="${CSS.escape(ae.dataset.v||'')}"]`:0),ss=ae?.selectionStart;
 r.querySelectorAll('input[id],textarea[id]').forEach(e=>{if(!/checkbox|radio|file|hidden/.test(e.type)&&e.value!==e.defaultValue&&!e.dataset.i)k[e.id]=e.value});
 const sc=r.querySelector('[data-k]'),sk=sc?.dataset.k,st=sc?.scrollTop,os=r.querySelector('.sh'),osk=os?.dataset.n,ost=os?.scrollTop;
 const s=sh?.();r.innerHTML=html()+(s?`<div class="ov"><div class="sh" role="dialog" aria-modal="true" aria-labelledby="${id}h" data-n="${E(s[2])}"><div class="shh"><h2 id="${id}h" tabindex="-1">${s[0]}</h2><button class="xb" data-a="close" aria-label="Kapat">${ic('x')}</button></div>${s[1]}</div></div>`:'')+`<div class="toast" role="status">${E(UI[id].toast||'')}</div>`;
 if(s)[...r.children].forEach(e=>{if(!e.matches('.ov,.toast'))e.inert=true});
 for(const i in k){const e=$(i);if(e&&r.contains(e))e.value=k[i]}
 const n=r.querySelector('[data-k]');if(n&&n.dataset.k==sk)n.scrollTop=st;
 const ns=r.querySelector('.sh');if(ns&&ns.dataset.n==osk)ns.scrollTop=ost;
 else if(ns){$(id+'h').focus();return}
 if(ae){const e=fs&&r.querySelector(fs);if(e){e.focus({preventScroll:true});if(ss!=null)try{e.setSelectionRange(ss,ss)}catch{}}}}
const sheet=(id,set)=>()=>{const s=UI[id].sheet;return s&&[...set[s.n](s),s.n+(s.v||'')]};
function render(){gid=0;document.body.dataset.mode=S.mode;document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==S.mode));
 if(S.mode!='psk')draw('dan',danView,sheet('dan',DS));if(S.mode!='dan')draw('psk',pskView,sheet('psk',PS));save();try{window.claude?.hot?.snapshot(()=>S)}catch{}}
let tt={};
const toast=(r,t)=>{UI[r].toast=t;clearTimeout(tt[r]);tt[r]=setTimeout(()=>{UI[r].toast='';const e=document.querySelector(`#${r} .toast`);if(e)e.textContent=''},4200)};
const notice=(c,p,text,task)=>S.notices.unshift({id:uid(),c,p,text,task,date:TODAY,read:false});
const feed=(p,c,text,go)=>S.feed.unshift({p,c,text,go,date:TODAY});
const go=(r,t)=>{S.ui[r].tab=t;UI[r].sheet=null};
const ensure=(p,d,h,t)=>{S.blocks=S.blocks.filter(b=>!(b.p==p&&b.date==d&&b.time==h));S.slots=S.slots.filter(b=>!(b.p==p&&b.date==d&&b.time==h));S.slots.push({p,date:d,time:h,types:t})};
const mvs=(a,d,h)=>{a.date=d;a.time=h;a.link=''};
const recChk=()=>{const r=UI.psk.rec;if(r&&ap(r.a).c==S.curC){recStop();toast('psk','Danışan tercihini değiştirdi, döküm durduruldu ve silindi.')}};
const recStop=()=>{clearInterval(tt.rec);UI.psk.rec=null};
const give=(id,c,due,note='')=>{const {id:_,p:__,...x}=S.tpl.find(t=>t.id==id),t={...structuredClone(x),id:uid(),p:S.curP,c,note,due,status:'bekliyor'};S.tasks.unshift(t);notice(c,S.curP,`Sana yeni bir çalışma verdim: ${t.title}.`,t.id)};
const A={
 close(v,r){UI[r].sheet=null},
 tab(v){go('dan',v);if(v=='kayit')S.ui.dan.day=TODAY},sub(v){S.ui.dan.sub=v},day(v){S.ui.dan.day=v},mo(v){S.ui.dan.mo=v},rng(v){S.ui.dan.rng=+v},
 lv(v){const u=S.ui.dan;u.dr={w:[],note:'',...u.dr,lv:+v}},wd(v){const d=S.ui.dan.dr;d.w=d.w.includes(v)?d.w.filter(x=>x!=v):[...d.w,v]},
 medit(){const m=mood(S.curC)[TODAY];S.ui.dan.dr={lv:m.lv,w:[...m.w],note:m.note}},
 msave(){const u=S.ui.dan,m=mood(S.curC);m[TODAY]={sh:m[TODAY]?.sh||[],...u.dr};u.dr=null;toast('dan','Kaydedildi. Yalnızca sen görüyorsun.');if(m[TODAY].sh.length)toast('dan','Kaydedildi.')},
 share(v){UI.dan.sheet={n:'share',v}},task(v){UI.dan.sheet={n:'task',v}},lib(v){UI.dan.sheet={n:'lib',v}},cancel(v){UI.dan.sheet={n:'cancel',v}},trans(){UI.dan.sheet={n:'trans'}},jnew(){UI.dan.sheet={n:'jnew'}},jedit(v){UI.dan.sheet={n:'jnew',v}},gnew(){UI.dan.sheet={n:'gnew'}},rnew(){UI.dan.sheet={n:'rnew'}},
 jdel(v){S.journal=S.journal.filter(j=>j.id!=v);UI.dan.sheet=null;toast('dan','Yazı silindi.')},
 nread(v){S.notices.find(n=>n.id==v).read=true},
 al(){const l=myP();go('dan','al');S.ui.dan.book={};if(l.length==1)A.bp(l[0])},bp(v){const t=pty(v);S.ui.dan.book={p:v,type:t.length==1?t[0]:null}},bt(v){const b=S.ui.dan.book;b.type=v;b.time=null},
 bs(v){const b=S.ui.dan.book;[b.date,b.time]=v.split(' ')},re(v){const a=ap(v);go('dan','al');S.ui.dan.book={re:v,p:a.p,type:a.type}},
 bok(){const b=S.ui.dan.book,w=`${fdg(b.date)} ${b.time}`;if(at(b.p,b.date,b.time)||!slot(b.p,b.date,b.time)){b.time=null;toast('dan','Bu saat az önce doldu. Başka bir saat seçebilirsin.');return}
  const on=S.psy[b.p].rule=='onay';if(b.re){const a=ap(b.re);if(on&&!a.wait)a.prev={date:a.date,time:a.time,link:a.link};mvs(a,b.date,b.time);a.wait=on;feed(b.p,S.curC,on?`erteleme istedi: ${w}`:`randevusunu erteledi: ${w}`);b.done=b.re}else{const id=uid();S.appts.push({id,p:b.p,c:S.curC,date:b.date,time:b.time,type:b.type,link:'',wait:on});feed(b.p,S.curC,on?`randevu istedi: ${w}`:`randevu aldı: ${w}`);b.done=id}},
 cancelok(v,r){const a=ap(v),w=`${fdg(a.date)} ${a.time}`;a.off=true;if(UI.psk.rec?.a==v)recStop();UI[r].sheet=null;if(r=='dan')feed(a.p,a.c,`randevusunu iptal etti: ${w}`);else notice(a.c,a.p,`${w} randevumuzu iptal etmem gerekti. Uygun olduğunda yeni bir saat seçebilirsin.`);toast(r,'Randevu iptal edildi.')},
 trclear(){const c=c_();c.trans=null;recChk();c.transAt=null;UI.dan.sheet=null;toast('dan','Onayın geri çekildi, döküm kapalı.')},trskip(){S.authC='in';go('dan','bugun')},
 gst(v){const [i,k,n]=v.split('|'),g=S.goals.find(x=>x.id==i);if(g.per=='gun'){if(g.log[k]===+n)delete g.log[k];else g.log[k]=+n}else g.ds[k].st=g.ds[k].st===+n?null:+n},
 gcy(v){const [i,k]=v.split('|'),l=S.goals.find(x=>x.id==i).log;if(l[k]===1)l[k]=0;else if(l[k]===0)delete l[k];else l[k]=1},
 gper(v){UI.dan.sheet={n:'gper',v}},gdel(v){S.goals=S.goals.filter(x=>x.id!=v)},gsug(v){const [t,p]=v.split('|');$('gt').value=t;$(p=='gun'?'gp1':'gp2').checked=true;$('gdb').value=p=='gun'?'':D(6);return 1},
 out(v,r){UI[r].sheet=null;if(r=='psk')recStop();if(r=='dan')S.authC='login';else S.authP='login'},
 loginc(v){S.curC=v;const c=S.cl[v];S.authC=Object.values(c.psys)[0].reg?'in':'davet';Object.assign(S.ui.dan,{tab:'bugun',dr:null,step:1,day:TODAY})},
 loginp(v){recStop();S.curP=v;S.authP='in';S.ui.psk={...S.ui.psk,tab:'bugun',q:'',fs:'',ft:'',day:TODAY}},authp(v){S.authP=v},
 ptab(v){go('psk',v)},client(v){go('psk','dosya');S.ui.psk.c=v},ses(v){go('psk','seans');S.ui.psk.s=v;S.ui.psk.c=ap(v).c},
 view(v){S.ui.psk.view=v},pday(v){S.ui.psk.day=v;S.ui.psk.view='gun'},pday2(v){S.ui.psk.day=v},kt(v){S.ui.psk.kt=v},at(v){S.ui.psk.at=v},
 block(v){const [d,h]=v.split(' '),p=S.curP;S.blocks.push({p,date:d,time:h});UI.psk.sheet=null;toast('psk','Saat randevuya kapatıldı.')},
 openinv(v){S.curC=v;S.authC='davet';S.ui.dan.step=1;S.ui.dan.dr=null;if(S.mode!='iki')S.mode='dan'},
 onay(v){const a=ap(v);a.wait=false;a.prev=null;UI.psk.sheet=null;notice(a.c,a.p,`${fdg(a.date)} ${a.time} randevunu onayladım.`);toast('psk','Randevu kesinleşti.')},
 red(v){const a=ap(v),w=`${fdg(a.date)} ${a.time}`,p=a.prev;UI.psk.sheet=null;a.wait=false;a.prev=null;if(p&&!at(a.p,p.date,p.time)){Object.assign(a,p);notice(a.c,a.p,`${w} için erteleme uygun olmadı. Randevun ${fdg(p.date)} ${p.time} olarak duruyor.`)}else{a.off=true;notice(a.c,a.p,`${w} benim için uygun değil. Başka bir saat seçebilirsin.`)}toast('psk','İstek reddedildi, danışana bildirildi.')},
 nfmt(v){const [i,f]=v.split('|'),n=S.notes[i]??={text:'',done:false};if((n.fmt||'')==f)return;const fi=(n.parts||[]).filter(x=>x?.trim()),t=n.fmt?(fi.length==1?fi[0]:nT(n)):n.text||'';n.fmt=f;if(f){n.parts=FMT[f].map((_,k)=>k?'':t);n.text=''}else{n.text=t;n.parts=null}},
 recgo(v){UI.psk.rec={a:v,s:0,on:true};clearInterval(tt.rec);tt.rec=setInterval(()=>{const r=UI.psk.rec;if(!r?.on)return;r.s++;const e=$('rect');if(e)e.textContent=sure(r.s)},1000)},recp(){UI.psk.rec.on=!UI.psk.rec.on},
 recend(){const r=UI.psk.rec,a=ap(r.a);recStop();if(S.cl[a.c].trans==1){S.trs[r.a]={sec:r.s,lines:[['Psikolog','Geçen haftadan bu yana nasıldı?'],['Danışan','Görüşmeye hazırlandım ama son gece yine uyuyamadım.'],['Psikolog','O gece aklından neler geçti?']]};toast('psk','Döküm seansa eklendi.')}else{S.trs[r.a]={anon:true};toast('psk','Anonim istatistiğe eklendi, kişiye bağlı döküm saklanmadı.')}},
 wdel(v){const h=S.hours[S.curP];h.week=h.week.filter(x=>x.id!=v);toast('psk','Aralık kaldırıldı. Var olan randevular yerinde.')},spdel(v){const h=S.hours[S.curP];h.sp=h.sp.filter(x=>x.id!=v)},
 tydel(v){if(pty(S.curP).length==1){toast('psk','En az bir seans türü kalmalı.');return}S.types[v].off=true;toast('psk','Tür kaldırıldı. Bu türdeki randevular yerinde.')},
 waon(){const r=P().rem;r.waOn=!r.waOn;if(!r.waOn)r.wa=false},tdel(v){S.tpl=S.tpl.filter(t=>t.id!=v);toast('psk','Silindi. Daha önce verdiğiniz çalışmalar duruyor.')},
 fnew(){UI.psk.fb={kind:'anket',qs:[{q:'',t:'s'}]};UI.psk.sheet={n:'fnew'}},fbadd(){UI.psk.fb.qs.push({q:'',t:'s'})},fbdel(v){UI.psk.fb.qs.splice(+v,1)},
 ldel(v){S.lib=S.lib.filter(l=>l.id!=v);toast('psk','Kaynak silindi.')}
};
for(const k of['cell','mk','kapat','wnew','spnew','tynew','trs','tsee','give','enew','appt','pcancel','cnew','assign','remind','ans','prnew','dnew','lnew','lsh'])A[k]=v=>{UI.psk.sheet={n:k,v}};
const C={ // seçim ve onay kutuları
 rout(v,e){const r=S.routines.find(x=>x.id==v);if(e.checked)r.log[TODAY]=1;else delete r.log[TODAY]},bp:v=>A.bp(v),bt:v=>A.bt(v),lang(v,e){UI.dan.lang=e.value},
 fs(v,e){S.ui.psk.fs=e.value},ft(v,e){S.ui.psk.ft=e.value},cst(v,e){S.cl[S.ui.psk.c].psys[S.curP].st=e.value;toast('psk','Durum güncellendi.')},prst(v,e){S.probs.find(x=>x.id==v).st=e.value},
 dsh(v,e){S.docs.find(x=>x.id==v).sh=e.checked;toast('psk',e.checked?'Danışan belgeyi görebilir.':'Belge danışana kapatıldı.')},ndone(v,e){(S.notes[v]??={text:''}).done=e.checked},
 rule(v){P().rule=v;toast('psk','Randevu kuralı güncellendi.')},lt(v,e){S.ui.psk.lt=e.value},fbk(v,e){UI.psk.fb.kind=e.value},fbs(v,e){UI.psk.fb.qs[v].t=e.value},
 rem(v,e){P().rem[v]=e.type=='checkbox'?e.checked:e.value}};
const I={note(v,e){const [i,k]=v.split('|'),n=S.notes[i]??={text:'',done:false};if(n.fmt)n.parts[k]=e.value;else n.text=e.value;return 1},fbq(v,e){UI.psk.fb.qs[v].q=e.value;return 1},mnote(v,e){S.ui.dan.dr.note=e.value;return 1},adr(v,e){P().addr=e.value;return 1},cq(v,e){S.ui.psk.q=e.value}};
const F={ // formlar
 share(f){const {o}=shRec(UI.dan.sheet.v);o.sh=f.getAll('p');toast('dan',o.sh.length?o.sh.map(p=>S.psy[p].name).join(' ve ')+' artık görebilir.':'Kayıt yalnızca sana açık.')},
 task(f){const t=tk(UI.dan.sheet.v);t.status='bitti';t.doneAt=TODAY;if(t.qs)t.ans=t.qs.map((_,i)=>f.get('q'+i));S.notices.forEach(n=>{if(n.task==t.id)n.read=true});if(t.kind=='onam')S.docs.unshift({id:uid(),p:t.p,c:t.c,name:t.title,cat:'Onam',date:TODAY,sh:true});feed(t.p,t.c,`${t.title.toLocaleLowerCase('tr')} çalışmasını tamamladı`,t.ans?t.id:undefined);toast('dan','Tamamlandı, psikoloğun görebilir.')},
 trans(f){const c=c_();c.trans=+f.get('tr');recChk();c.transAt=TODAY;if(S.authC!='in')A.trskip();toast('dan','Tercihin kaydedildi.')},
 journal(f){const v=UI.dan.sheet.v,o={title:f.get('t').trim(),text:f.get('x').trim()};if(v)Object.assign(S.journal.find(j=>j.id==v),o);else S.journal.unshift({id:uid(),c:S.curC,date:TODAY,sh:[],...o});toast('dan','Yazın kaydedildi.')},
 goal(f){const a=f.get('a'),b=f.get('b'),per=f.get('per');if(per=='aralik'&&!b){toast('dan','Tarih aralığı için bitiş günü seç.');return 1}if(b&&b<a){toast('dan','Bitiş, başlangıçtan önce olamaz.');return 1}S.goals.push({id:uid(),c:S.curC,title:f.get('t').trim(),per,...(per=='gun'?{from:a,to:b,log:{}}:{ds:[{from:a,to:b,st:null}]})})},
 gper(f){const a=f.get('a'),b=f.get('b');if(!b||b<a){toast('dan','Geçerli bir bitiş günü seç.');return 1}S.goals.find(g=>g.id==UI.dan.sheet.v).ds.push({from:a,to:b,st:null})},rout(f){S.routines.push({id:uid(),c:S.curC,title:f.get('t').trim(),log:{}})},
 join(f){const c=c_();c.name=f.get('n').trim();c.tel=f.get('t').trim();Object.values(c.psys).forEach(p=>p.reg=true);feed(myP()[0],S.curC,'hesabını açtı');S.ui.dan.step=2},
 preg(f){S.ui.psk.reg=f.get('n').trim();S.authP='bekle'},
 open(f){const [d,h]=f.get('w').split(' '),t=f.getAll('t');if(!t.length){toast('psk','En az bir seans türü seçin.');return 1}ensure(S.curP,d,h,t);toast('psk','Saat randevuya açık.')},
 kapat(f){const d=f.get('d'),h=f.get('all')?SAAT:f.getAll('h');if(!h.length){toast('psk','En az bir saat seçin.');return 1}h.forEach(x=>{if(!blocked(S.curP,d,x))S.blocks.push({p:S.curP,date:d,time:x})});const n=live(a=>a.p==S.curP&&a.date==d&&h.includes(a.time)).length;S.ui.psk.day=d;toast('psk',n?`Kapatıldı. ${n} randevu yerinde duruyor.`:'Kapatıldı.')},
 week(f){const g=f.getAll('g').map(Number),t=f.getAll('t'),a=f.get('a'),b=f.get('b'),v=UI.psk.sheet.v,H=S.hours[S.curP];if(!g.length||!t.length){toast('psk','En az bir gün ve bir seans türü seçin.');return 1}if(b<=a){toast('psk','Bitiş, başlangıçtan sonra olmalı.');return 1}const o={days:g,a,b,t:t.length==pty(S.curP).length?[]:t};if(v)Object.assign(H.week.find(x=>x.id==v),o);else H.week.push({id:uid(),...o});toast('psk','Çalışma saatleri güncellendi.')},
 sp(f){const a=f.get('a'),b=f.get('b')||a,t=f.getAll('t'),off=!!f.get('off');if(b<a||!off&&(f.get('h2')<=f.get('h1')||!t.length)){toast('psk','Tarihleri, saatleri ve seans türlerini kontrol edin.');return 1}S.hours[S.curP].sp.push({id:uid(),name:f.get('n').trim(),from:a,to:b,off,a:f.get('h1'),b:f.get('h2'),t:t.length==pty(S.curP).length?[]:t});toast('psk','Özel tarih eklendi.')},
 type(f){const v=UI.psk.sheet.v,o={name:f.get('n').trim(),mode:f.get('m'),dur:+f.get('d')};if(v){const y=S.types[v];if(y.mode!=o.mode||y.dur!=o.dur){const k=uid();S.types[k]={...y,off:true};S.appts.forEach(x=>{if(x.type==v)x.type=k})}Object.assign(y,o)}else S.types[uid()]={p:S.curP,...o};toast('psk','Seans türü kaydedildi.')},
 give(f){const c=f.getAll('c');if(!c.length){toast('psk','En az bir danışan seçin.');return 1}c.forEach(x=>give(f.get('i'),x,f.get('d')));toast('psk',`Çalışma ${c.length} danışana verildi.`)},
 exer(f){S.tpl.push({id:uid(),p:S.curP,kind:'egzersiz',title:f.get('t').trim(),desc:f.get('x').trim()});toast('psk','Egzersiz eklendi.')},
 fnew(f){const b=UI.psk.fb;S.tpl.push({id:uid(),p:S.curP,kind:b.kind,title:f.get('t').trim(),desc:f.get('x').trim(),qs:b.qs.map(q=>({q:q.q.trim(),t:q.t}))});toast('psk',KIND[b.kind]+' kütüphaneye eklendi.')},
 mk(f){const d=f.get('d'),h=f.get('h'),c=f.get('c');if(!c)return 1;if(past({date:d,time:h})||at(S.curP,d,h)){toast('psk','Bu saat geçmiş ya da dolu. Başka bir saat seçin.');return 1}S.ui.psk.day=d;if(live(a=>a.c==c&&a.date==d&&a.time==h).length){toast('psk','Danışanın bu saatte başka bir randevusu var.');return 1}S.blocks=S.blocks.filter(b=>!(b.p==S.curP&&b.date==d&&b.time==h));S.appts.push({id:uid(),p:S.curP,c,date:d,time:h,type:f.get('t'),link:''});notice(c,S.curP,`${fdg(d)} ${h} için randevu oluşturdum.`);toast('psk','Randevu oluşturuldu.')},
 link(f){const a=ap(f.get('id')),l=f.get('l').trim();if(!/^https?:\/\//i.test(l)){toast('psk','Bağlantı https:// ile başlamalı.');return 1}a.link=l;notice(a.c,a.p,`${fdg(a.date)} ${a.time} görüşmemizin bağlantısını ekledim.`);toast('psk','Bağlantı eklendi, danışan görebilir.')},
 move(f){const a=ap(f.get('id')),w=f.get('w');if(!w)return 1;const [d,h]=w.split(' ');mvs(a,d,h);notice(a.c,a.p,`Randevumuzu ${fdg(d)} ${h} saatine erteledim.`);toast('psk','Randevu ertelendi.')},
 client(f){const id=uid();S.cl[id]={name:f.get('n').trim(),tel:f.get('t').trim(),trans:null,psys:{[S.curP]:{st:'aktif',reg:false}}};go('psk','dosya');S.ui.psk.c=id;toast('psk','Danışan eklendi. Demoda gerçek davet gönderilmez.')},
 assign(f){give(f.get('i'),f.get('c'),f.get('d'),f.get('n').trim());toast('psk','Çalışma verildi.')},
 remind(f){notice(f.get('c'),S.curP,f.get('x').trim(),f.get('t')||undefined);toast('psk','Hatırlatma gönderildi.')},
 prob(f){S.probs.push({id:uid(),p:S.curP,c:f.get('c'),title:f.get('t').trim(),st:'Sırada'})},
 doc(f){S.docs.unshift({id:uid(),p:S.curP,c:f.get('c'),name:f.get('f').name,cat:f.get('k'),date:TODAY,sh:!!f.get('s')});toast('psk','Belge eklendi.')},
 libn(f){S.lib.unshift({id:uid(),p:S.curP,type:f.get('k'),title:f.get('t').trim(),len:f.get('l').trim(),body:f.get('b').trim(),to:[]});toast('psk','Kaynak eklendi.')},
 libs(f){const x=S.lib.find(l=>l.id==f.get('id')),m=mine();x.to=[...x.to.filter(c=>!m.includes(c)),...f.getAll('c')];toast('psk','Paylaşım güncellendi.')}
};
const root=e=>e.closest('[data-app]')?.dataset.app;
$('stage').addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){const x=SEN[s.dataset.s];if(S.mode!='iki')S.mode=x[2];if(x[2]=='psk'){S.curP='selin';S.authP='in'}else{S.curC='elif';S.authC='in';S.ui.dan.dr=null}UI.dan.sheet=UI.psk.sheet=null;x[3](S);$('guide').classList.remove('open');return render()}
 if(e.target.closest('#gx')){$('guide').classList.remove('open');$('gb').focus();return}
 if(e.target.classList.contains('ov')){UI[root(e.target)].sheet=null;return render()}
 const b=e.target.closest('[data-a]');if(b&&!A[b.dataset.a](b.dataset.v,root(b)))render()});
$('stage').addEventListener('change',e=>{const b=e.target.closest('[data-c]');if(b){C[b.dataset.c](b.dataset.v,b);render()}});
$('stage').addEventListener('input',e=>{const b=e.target.closest('[data-i]');if(b){if(I[b.dataset.i](b.dataset.v,b))save();else render()}});
$('stage').addEventListener('submit',e=>{const f=e.target.closest('[data-f]');if(!f)return;e.preventDefault();const r=root(f),sh=UI[r].sheet;if(!F[f.dataset.f](new FormData(f))){if(UI[r].sheet==sh)UI[r].sheet=null;f.reset()}render()});
document.addEventListener('keydown',e=>{if(e.key!='Escape')return;if($('guide').classList.contains('open')){$('guide').classList.remove('open');$('gb').focus()}else for(const r of['dan','psk'])if(UI[r].sheet){UI[r].sheet=null;render()}});
const setMode=m=>{S.mode=m;try{history.replaceState(null,'','#'+({dan:'danisan',psk:'psikolog',iki:'yan-yana'})[m])}catch{}render()};
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
$('gb').onclick=()=>{$('guide').classList.toggle('open');if($('guide').classList.contains('open'))$('gx').focus()};
$('rs').onclick=()=>{const m=S.mode;S=seed();S.mode=m;if(innerWidth<760)S.ui.psk.view='liste';recStop();UI.dan={};UI.psk={};render()};
const fromHash=()=>({'#danisan':'dan','#psikolog':'psk','#yan-yana':innerWidth>=1240?'iki':'psk'})[location.hash];
addEventListener('hashchange',()=>{const m=fromHash();if(m){S.mode=m;render()}});
matchMedia('(min-width:1240px)').addEventListener('change',e=>{if(!e.matches&&S.mode=='iki')setMode('psk')});
function start(d){let x=d&&d.v==2?d:null;try{x??=JSON.parse(sessionStorage.getItem(KEY))}catch{}
 S=x&&x.v==2?x:seed();if(!x&&innerWidth<760)S.ui.psk.view='liste';S.mode=fromHash()||S.mode;if(S.mode=='iki'&&innerWidth<1240)S.mode='dan';guide();render()}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
