// Örnek veri, tarih yardımcıları ve ortak çizimler
const TODAY='2027-01-13',NOW='10:40';
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'],GK=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const dt=s=>new Date(s+'T00:00:00Z');
const add=(s,n)=>{const d=dt(s);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const D=n=>add(TODAY,n);
const dow=s=>dt(s).getUTCDay(),dn=s=>dt(s).getUTCDate(),mn=s=>dt(s).getUTCMonth();
const diff=(a,b)=>Math.round((dt(a)-dt(b))/864e5);
const fd=s=>dn(s)+' '+AY[mn(s)],fdg=s=>fd(s)+' '+GUN[dow(s)];
const rel=s=>({0:'Bugün',1:'Yarın','-1':'Dün'})[diff(s,TODAY)]||fdg(s);
const rl=s=>Math.abs(diff(s,TODAY))<2?rel(s).toLocaleLowerCase('tr'):rel(s);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const uid=()=>'x'+Math.random().toString(36).slice(2,9);
const MOD={online:'Online',yuz:'Yüz yüze'};
const LV=['','Çok düşük','Düşük','Orta','İyi','Çok iyi'];
const WORDS=['Sakin','Umutlu','Keyifli','Yorgun','Gergin','Üzgün','Kızgın','Kararsız'];
const HAVA={g:'Güneşli',b:'Bulutlu',y:'Yağmurlu'};
const SAAT=['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];

const TPL=[
 {kind:'egzersiz',title:'Nefes egzersizi',desc:'Dört saniye nefes al, altı saniyede ver. Beş dakika boyunca tekrarla.'},
 {kind:'egzersiz',title:'Düşünce kaydı',desc:'Seni zorlayan bir anı seç. Ne oldu, aklından ne geçti, ne hissettin? Üç kısa cümle yeter.'},
 {kind:'egzersiz',title:'Yirmi dakika yürüyüş',desc:'Tempo önemli değil. Dönünce kendini nasıl hissettiğine bak.'},
 {kind:'anket',title:'Haftalık uyku anketi',desc:'Son yedi günü düşünerek yanıtla.',qs:[{q:'Uykuya dalmak ne kadar kolaydı?',t:'s'},{q:'Sabah ne kadar dinlenmiş uyandın?',t:'s'},{q:'Uykunu bölen bir şey oldu mu?',t:'m'}]},
 {kind:'anket',title:'Seans memnuniyet anketi',desc:'Yanıtlarını psikoloğun görür.',qs:[{q:'Bu seansta kendini ne kadar anlaşılmış hissettin?',t:'s'},{q:'Bir sonraki seansta neyi konuşmak istersin?',t:'m'}]},
 {kind:'form',title:'Ön görüşme formu',desc:'İlk seanstan önce doldurman yeterli.',qs:[{q:'Seni buraya getiren konu nedir?',t:'m'},{q:'Daha önce psikolojik destek aldın mı?',t:'e'},{q:'Bu süreçten beklentin ne?',t:'m'}]},
 {kind:'onam',title:'Online seans onam formu',desc:'Online seansların nasıl yürütüldüğünü okuyup onaylaman gerekiyor.'}];

function seed(){
 const t=(id,p,c,i,due,x={})=>({id,p,c,...TPL[i],due,status:'bekliyor',...x});
 const a=(id,p,c,d,time,type,x={})=>({id,p,c,date:D(d),time,type:p=='mert'?'my':type=='online'?'so':type=='yuz'?'sy':type,link:'',...x});
 const S={v:2,mode:'dan',
 curC:'elif',curP:'selin',authC:'in',authP:'in',
 psy:{selin:{name:'Selin Arman',title:'Uzman Klinik Psikolog',rule:'dogrudan',addr:'Moda Cad. 41/3, Kadıköy',rem:{app:true,wa:false,waOn:false,sms:true,mail:false,when:'24 saat önce',freq:'Bir kez',anket:true}},
  mert:{name:'Mert Aydın',title:'Uzman Psikolog',rule:'dogrudan',addr:'Bağdat Cad. 212/5, Maltepe',rem:{app:true,wa:false,waOn:false,sms:false,mail:true,when:'24 saat önce',freq:'Bir kez',anket:false}}},
 cl:{elif:{name:'Elif Kaya',tel:'0555 010 20 30',trans:1,transAt:D(-40),psys:{selin:{st:'aktif',reg:true},mert:{st:'aktif',reg:true}}}},
 types:{so:{p:'selin',name:'Bireysel seans',mode:'online',dur:50},sy:{p:'selin',name:'Bireysel seans',mode:'yuz',dur:50},si:{p:'selin',name:'İlk görüşme',mode:'yuz',dur:60},my:{p:'mert',name:'Bireysel seans',mode:'yuz',dur:45}},
 hours:{selin:{week:[{id:'w1',days:[1,2,3,4],a:'09:00',b:'12:00',t:[]},{id:'w2',days:[1,2,3,4],a:'13:00',b:'18:00',t:[]},{id:'w3',days:[5],a:'10:00',b:'17:00',t:['so']}],sp:[{id:'s1',name:'Yarıyıl tatili',from:D(12),to:D(16),off:true},{id:'s2',name:'Eğitim haftası',from:D(19),to:D(21),a:'15:00',b:'18:00',t:[]}]},mert:{week:[{id:'w4',days:[2,4],a:'10:00',b:'16:00',t:[]}],sp:[]}},
 tpl:TPL.map((x,i)=>({...x,id:'k'+i,p:null})),trs:{},
 appts:[],slots:[],blocks:[],notes:{},tasks:[],probs:[],docs:[],lib:[],moods:{},journal:[],routines:[],goals:[],notices:[],feed:[],
 ui:{dan:{tab:'bugun',sub:'takvim',day:TODAY,rng:30},psk:{tab:'bugun',view:'hafta',day:TODAY,q:'',fs:'',ft:''}}};
 [['can','Can Yıldız',1],['zeynep','Zeynep Acar',2],['burak','Burak Şahin',3],['derya','Derya Koç',1],['onur','Onur Demir',null],['nil','Nil Öztürk',3,'pasif'],['kerem','Kerem Aslan',null,'aktif',false]]
 .forEach(([id,name,trans,st='aktif',reg=true],i)=>S.cl[id]={name,tel:'0555 010 21 '+(30+i),trans,transAt:trans?D(-30):null,psys:{selin:{st,reg}}});
 S.cl.ada={name:'Ada Güneş',tel:'0555 010 22 40',trans:3,transAt:D(-12),psys:{mert:{st:'aktif',reg:true}}};
 S.appts=[a('e1','selin','elif',-26,'15:00','si'),a('e2','selin','elif',-19,'15:00','online'),a('e3','selin','elif',-5,'15:00','online'),a('e4','selin','elif',2,'15:00','online'),
 a('m1','mert','elif',-14,'10:00','yuz'),a('m2','mert','elif',6,'10:00','yuz'),a('m3','mert','ada',0,'14:00','yuz'),
 a('c0','selin','can',-7,'09:00','yuz'),a('c1','selin','can',0,'09:00','yuz'),a('z1','selin','zeynep',0,'11:00','online',{link:'https://example.com/gorusme/zeynep'}),a('b1','selin','burak',0,'14:00','yuz'),a('d1','selin','derya',0,'16:00','online'),
 a('o1','selin','onur',1,'10:00','yuz'),a('c2','selin','can',7,'09:00','yuz'),a('z2','selin','zeynep',-7,'11:00','online'),a('b2','selin','burak',-1,'14:00','yuz'),a('d2','selin','derya',-2,'16:00','online'),a('d3','selin','derya',2,'11:00','online'),a('n1','selin','nil',-34,'10:00','yuz'),a('o2','selin','onur',5,'13:00','online')];
 S.blocks=[{p:'selin',date:D(1),time:'16:00'}];
 S.tpl.push({id:'k7',p:'selin',kind:'egzersiz',title:'Hayır deme provası',desc:'Bu hafta küçük bir isteğe hayır de. Öncesinde ve sonrasında ne hissettiğini bir cümleyle yaz.'},{id:'k8',p:'selin',kind:'anket',title:'Hafta sonu bakışı',desc:'Hafta sonu bittiğinde doldur.',qs:[{q:'Dinlenebildin mi?',t:'e'},{q:'Haftaya ne kadar hazır hissediyorsun?',t:'s'}]});
 S.trs={e3:{sec:2940,lines:[['Danışan','Tatilde iyiydim, dönünce yine “yetişmem lazım” hissi geldi.'],['Psikolog','Bu cümle aklından en çok ne zaman geçiyor?'],['Danışan','Toplantıdan hemen önce. Söz sırası bana gelmeden.']]}};
 S.notes={c1:{text:'',done:false},e1:{text:'İlk seans. Geçiş dönemi ve iş yükü konuşuldu. Haftalık görüşme üzerinde anlaşıldı.',done:true},e2:{text:'Yıl sonu teslimleri nedeniyle uyku süresi kısalmış. Akşam rutini için küçük bir başlangıç belirlendi: telefon 23.00’te başka odada.',done:true},e3:{text:'Tatil dönüşü daha dinlenmiş. Toplantı öncesi gerginlik sürüyor. Nefes egzersizi verildi, gelecek seansta “hayır demek” konusuna dönülecek.',done:true},m1:{text:'Kariyer değişikliği seçenekleri listelendi.',done:true},c0:{text:'Sınav takvimi üzerinden haftalık plan çıkarıldı.',done:true},z2:{text:'Aile ziyareti sonrası değerlendirme yapıldı.',done:true},b2:{text:'',done:false},d2:{text:'İş görüşmesi hazırlığı konuşuldu.',done:true}};
 S.tasks=[t('t1','selin','elif',0,D(2)),t('t2','selin','elif',3,D(1)),t('t3','selin','elif',5,D(-26),{status:'bitti',doneAt:D(-27),ans:['İşte sürekli yetişmeye çalışıyorum, akşam da kafam kapanmıyor.','Hayır','Biraz daha sakin karar verebilmek.']}),t('t4','selin','elif',1,D(-6),{status:'bitti',doneAt:D(-7)}),t('t5','selin','elif',6,D(2)),
 t('t6','mert','elif',2,D(5)),t('t7','selin','can',1,D(3)),t('t8','selin','zeynep',3,D(0),{status:'bitti',doneAt:D(-1),ans:['3','2','Gece iki kez uyandım.']}),t('t9','selin','derya',0,D(1),{status:'bitti',doneAt:D(-1)}),t('t10','selin','burak',2,D(-1))];
 S.probs=[{id:'p1',p:'selin',c:'elif',title:'Toplantı öncesi gerginlik',st:'Çalışılıyor'},{id:'p2',p:'selin',c:'elif',title:'Uykuya geç dalma',st:'Azaldı'},{id:'p3',p:'selin',c:'elif',title:'Hayır demekte zorlanma',st:'Sırada'}];
 S.docs=[{id:'d1',p:'selin',c:'elif',name:'Aydınlatma ve açık rıza.pdf',cat:'Onam',date:D(-27),sh:true},{id:'d2',p:'selin',c:'elif',name:'Ön görüşme özeti.pdf',cat:'Değerlendirme',date:D(-26),sh:false}];
 S.lib=[{id:'l1',p:'selin',type:'Makale',title:'Uyku düzeni nasıl kurulur?',len:'6 dk okuma',body:'Her gün aynı saatte kalkmak, erken yatmaya çalışmaktan daha kolay bir başlangıçtır. Bu hafta yalnızca kalkış saatini sabitle.',to:['elif']},{id:'l2',p:null,type:'Ses',title:'Beden taraması',len:'9 dk',body:'Ayak parmaklarından başlayarak dikkatini bedeninde yavaşça gezdiren bir ses kaydı.',to:[]},{id:'l3',p:null,type:'Video',title:'Kaygı bedende ne yapar?',len:'4 dk',body:'Kalp atışı, nefes ve kas gerginliğini anlatan kısa bir video.',to:[]},{id:'l4',p:'selin',type:'Bilgi notu',title:'İlk seansta neler olur?',len:'2 sayfa',body:'Tanışma, beklentiler ve görüşme sıklığı üzerine kısa bir not.',to:['kerem']}];
 // dünden geriye: seviye (. = kayıt yok) ve hava
 const lv='34423.45322344.3452.43324453.4323443',w='gbbyygggbyybbg yggbygbyybggbgbyybggy'.replace(' ','b');
 const wd={1:['Üzgün'],2:['Yorgun','Gergin'],3:['Kararsız'],4:['Sakin'],5:['Keyifli','Umutlu']};
 S.hava={[TODAY]:'y'};S.moods.elif={};
 [...w].forEach((h,i)=>S.hava[D(-1-i)]=h);
 [...lv].forEach((l,i)=>{if(l!='.')S.moods.elif[D(-1-i)]={lv:+l,w:wd[l],note:'',sh:[]}});
 const M=S.moods.elif;
 M[D(-1)]={lv:3,w:['Kararsız'],note:'Sabah iyiydi, öğleden sonra toplantı uzadı.',sh:['selin']};
 M[D(-4)]={lv:2,w:['Gergin','Yorgun'],note:'Sunumdan önceki gece az uyudum.',sh:['selin']};
 M[D(-3)]={...M[D(-3)],sh:['mert']};
 S.moods.can={[D(-1)]:{lv:4,w:['Umutlu'],note:'',sh:['selin']}};
 S.journal=[{id:'j1',c:'elif',date:D(-1),title:'Toplantıdan sonra',text:'Söz istemek için üç kez hazırlandım, dördüncüde konuştum. Sandığım kadar zor değildi.',sh:['selin']},{id:'j2',c:'elif',date:D(-3),title:'Pazar',text:'Annemle uzun uzun telefonda konuştuk. Eve dönünce pencereyi açıp biraz oturdum.',sh:[]},{id:'j3',c:'elif',date:D(-8),title:'Yeni defter',text:'Bu yıl kendime bir şey vaat etmiyorum. Yalnızca yazacağım.',sh:[]}];
 const log=a=>Object.fromEntries(a.map(n=>[D(n),1]));
 S.routines=[{id:'r1',c:'elif',title:'Telefonu 23.00’te bırak',log:log([-1,-2,-3,-4,-6,-7])},{id:'r2',c:'elif',title:'Sabah on dakika yürü',log:log([0,-1,-3,-5])},{id:'r3',c:'elif',title:'Akşam ilacımı al',log:log([-1,-2,-3,-4,-5,-6,-7,-8])}];
 S.goals=[{id:'g1',c:'elif',title:'Günde altı bardak su',per:'gun',from:D(-9),to:'',log:{[D(-1)]:1,[D(-2)]:1,[D(-3)]:0,[D(-4)]:1,[D(-5)]:1,[D(-7)]:1}},{id:'g2',c:'elif',title:'Haftada üç yürüyüş',per:'aralik',ds:[{from:D(-9),to:D(-3),st:1},{from:D(-2),to:D(4),st:null}]}];
 S.notices=[{id:'n1',c:'elif',p:'selin',text:'Cuma gününden önce uyku anketini doldurabilir misin?',task:'t2',date:D(0),read:false}];
 S.feed=[{p:'selin',c:'zeynep',date:D(-1),text:'uyku anketini tamamladı',go:'t8'},{p:'selin',c:'derya',date:D(-1),text:'nefes egzersizini tamamladı'}];
 S.pat={elif:{selin:[['“Yetişmem lazım”',14],['Toplantı ve söz alma',9],['Uyku ve geceler',7]],mert:[['Yeni iş, yeni şehir',6]]},can:{selin:[['Sınav ve zaman',11],['Aile beklentisi',5]]},derya:{selin:[['İş görüşmesi',8]]}};
 return S}

// ---- ikonlar
const IC={gun:'<path d="M7 3h10l-1 6c-.4 2-.4 3 0 5l.6 5a2 2 0 0 1-2 2H9.400a2 2 0 0 1-2-2L8 14c.4-2 .4-3 0-5z"/><path d="M7.6 9h8.8"/>',tak:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 2v5M16 2v5"/>',def:'<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM9 3v18M12 8h4"/>',is:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 1.5 1.500L12 8M8 16l1.5 1.500L12 15M15 10h2M15 17h2"/>',ben:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/>',kisi:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-5.5 6.5-5.500s6.5 1.5 6.5 5.500M16 5a3.5 3.5 0 0 1 0 6.500M18 15c2.5.5 3.5 2.5 3.5 5"/>',kit:'<path d="M4 4h5v16H4zM9 4h5v16H9zM15 5l4-1 3 15-4 1z"/>',ayar:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',kilit:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',goz:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',x:'<path d="M5 5l14 14M19 5 5 19"/>',g:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.400M18.4 5.6 17 7M7 17l-1.4 1.4"/>',b:'<path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.500A3.5 3.5 0 0 1 17 18z"/>',y:'<path d="M7 14a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.500A3.5 3.5 0 0 1 17 14zM8 17l-1 3M12.5 17l-1 3M17 17l-1 3"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

// ---- ince belli bardak: doluluk = ruh hâli
let gid=0;const GP='M23 8C24 34 37 44 36 62C35 79 21 88 23 108C25 127 37 133 50 133C63 133 75 127 77 108C79 88 65 79 64 62C63 44 76 34 77 8Z';
const YT=[134,112,92,68,44,20];
function glass(l,w=44,full){
 const i='c'+gid++,y=YT[l||0],rx=[20,27,20,14.5,18,25][l||0];
 return `<svg class="gl" width="${w}" height="${Math.round(w*(full?1.62:1.4))}" viewBox="0 0 100 ${full?162:140}" aria-hidden="true"><defs><clipPath id="${i}"><path d="${GP}"/></clipPath></defs>`+
 (full?`<ellipse cx="50" cy="143" rx="49" ry="13" fill="#fff" stroke="#14292a" stroke-width="1.5"/><ellipse cx="50" cy="142" rx="41" ry="9.5" fill="none" stroke="#a8371a" stroke-width="4" stroke-dasharray="7 5"/><ellipse cx="50" cy="140" rx="24" ry="5" fill="#cfe0de"/>`:'')+
 `<path d="${GP}" fill="var(--glass)"/>`+
 (l?`<g clip-path="url(#${i})"><rect x="10" y="${y}" width="80" height="130" fill="#b8431f"/><path d="M62 ${y}h30v130H54c10-20 14-40 8-60z" fill="#93300f" opacity=".55"/><ellipse cx="50" cy="${y}" rx="${rx}" ry="${full?5:4}" fill="#dc7a50"/></g>`:'')+
 `<path d="M30 16C32 34 42 46 41 62" fill="none" stroke="#fff" stroke-width="${full?3.5:5}" stroke-linecap="round" opacity=".75"/><path d="M29 104c0 8 3 14 8 18" fill="none" stroke="#fff" stroke-width="${full?3.5:5}" stroke-linecap="round" opacity=".6"/>`+
 `<path d="${GP}" fill="none" stroke="var(--edge)" stroke-width="${full?2.5:5}" ${l?'':'stroke-dasharray="7 7"'}/></svg>`}

// ---- ortak sorgular
let S;
const past=a=>a.date+a.time<TODAY+NOW;
const ap=id=>S.appts.find(a=>a.id==id),tk=id=>S.tasks.find(a=>a.id==id);
const by=(a,b)=>(a.date+a.time).localeCompare(b.date+b.time);
const live=f=>S.appts.filter(a=>!a.off&&f(a)).sort(by);
const at=(p,d,h)=>S.appts.find(a=>!a.off&&a.p==p&&a.date==d&&a.time==h);
// seans türleri
const pty=p=>Object.keys(S.types).filter(k=>S.types[k].p==p&&!S.types[k].off);
const tn=k=>S.types[k].name+', '+MOD[S.types[k].mode].toLocaleLowerCase('tr'),td=k=>S.types[k].dur+' dk',isO=a=>S.types[a.type].mode=='online';
// Açık saat: önce blokaj, sonra tek saatlik değişiklik, özel tarih, en son haftalık çalışma saati
const blocked=(p,d,h)=>S.blocks.some(b=>b.p==p&&b.date==d&&b.time==h);
function slot(p,d,h){if(blocked(p,d,h))return null;const all=pty(p),o=S.slots.find(a=>a.p==p&&a.date==d&&a.time==h),mk=l=>{const t=all.filter(k=>l.some(x=>!x.length||x.includes(k)));return t.length?{p,date:d,time:h,types:t}:null};
 if(o)return mk([o.types]);const inn=b=>b.a<=h&&h<b.b,sp=S.hours[p].sp.filter(x=>x.from<=d&&d<=x.to).pop();if(sp)return !sp.off&&inn(sp)?mk([sp.t]):null;
 const w=S.hours[p].week.filter(b=>b.days.includes(dow(d))&&inn(b));return w.length?mk(w.map(b=>b.t)):null}
const free=(p,type)=>{const l=[];for(let i=0;i<28;i++)for(const h of SAAT){const d=D(i);if(past({date:d,time:h})||at(p,d,h))continue;const s=slot(p,d,h);if(s&&(!type||s.types.includes(type)||S.types[type].off&&s.types.some(k=>S.types[k].mode==S.types[type].mode)))l.push(s)}return l};
const mood=c=>S.moods[c]||(S.moods[c]={});
const who=sh=>sh.length?`<span class="see">${ic('goz')}${sh.map(p=>E(S.psy[p].name)).join(' ve ')} görüyor</span>`:`<span class="see">${ic('kilit')}Yalnızca sen görüyorsun</span>`;
// not biçimleri
const FMT={'':['Seans notu'],SOAP:['Öznel','Nesnel','Değerlendirme','Plan'],DAP:['Veri','Değerlendirme','Plan'],BIRP:['Davranış','Müdahale','Yanıt','Plan']};
const nT=n=>!n?'':n.fmt?FMT[n.fmt].map((l,i)=>n.parts?.[i]?.trim()?l+': '+n.parts[i].trim():'').filter(Boolean).join('\n'):n.text||'';
const KIND={egzersiz:'Egzersiz',anket:'Anket',form:'Form',onam:'Onam'};
// Son seanstan sonraki seansa kadar olan günler. p verilirse yalnızca onunla paylaşılan kayıtlar.
function strip(c,p){
 const l=live(a=>a.c==c&&(!p||a.p==p)),n=l.find(a=>!past(a)),b=l.filter(past).pop();
 let s=b?b.date:D(-6);if(diff(TODAY,s)>8)s=D(-6);
 let e=n&&diff(n.date,TODAY)<5?n.date:D(2),h='';
 for(let d=s;d<=e;d=add(d,1)){const m=mood(c)[d],v=m&&(!p||m.sh.includes(p))?m.lv:0,x=(b&&d==b.date)||(n&&d==n.date);
  h+=`<div title="${fdg(d)}${v?': '+LV[v]:''}">${d<=TODAY&&v?glass(v,24):'<span style="display:block;height:38px"></span>'}<span ${x?'class="tea" style="font-weight:700"':''}>${x?'Seans':GK[dow(d)]}<br>${dn(d)}</span></div>`}
 return `<div class="strip" role="img" aria-label="Son seanstan sonraki seansa kadar ruh hâli">${h}</div>`}
