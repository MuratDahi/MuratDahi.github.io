/* Yönetim sayfası: kayitlar.js dosyasını GitHub üzerinden değiştirir, ziyaretleri GoatCounter'dan okur.
   Anahtarlar bu dosyada ya da depoda DURMAZ. Tarayıcıda, senin belirlediğin şifreyle şifrelenmiş olarak saklanır. */
{
const REPO='MuratDahi/MuratDahi.github.io',FILE='kayitlar.js',GOAT='https://muratdahi.goatcounter.com',KEY='yonetim',MIN=10,demo=window.DENEME;
const app=document.getElementById('app'),box=document.getElementById('bildirim');
const ls={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}},del:k=>{try{localStorage.removeItem(k)}catch{}}};
if(ls.get('mod')==='koyu')document.documentElement.dataset.mod='koyu';
// Sayfa öğelerini metin olarak kurar, dışarıdan gelen yazı HTML sayılmaz
const el=(tag,o={},...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(o)){if(v==null||v===false)continue;if(k==='on')for(const[n,f]of Object.entries(v))e.addEventListener(n,f);else if(k==='value')e.value=v;else if(k==='style')Object.assign(e.style,v);else e.setAttribute(k,v===true?'':v)}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e};
const btn=(text,f,cls='')=>el('button',{type:'button',class:'btn '+cls,on:{click:f}},text);
const link=(href,text)=>el('a',{href,target:'_blank',rel:'noopener noreferrer'},text);
const page=(...x)=>{app.replaceChildren(...x.filter(Boolean));scrollTo(0,0)};
let timer;const say=(text,action,f)=>{clearTimeout(timer);box.replaceChildren(el('div',{},el('span',{},text),action&&el('button',{type:'button',on:{click:()=>{box.replaceChildren();f()}}},action)));timer=setTimeout(()=>box.replaceChildren(),action?12000:6000)};

/* ---- Şifreleme: PBKDF2 + AES-GCM ---- */
const b64=u=>{let s='';for(const c of new Uint8Array(u))s+=String.fromCharCode(c);return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const derive=async(pass,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const lock=async(pass,data)=>{const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));return JSON.stringify({salt:b64(salt),iv:b64(iv),data:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},await derive(pass,salt),new TextEncoder().encode(JSON.stringify(data))))})};
const unlock=async(pass,saved)=>{const s=JSON.parse(saved);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(s.iv)},await derive(pass,un(s.salt)),un(s.data))))};

/* ---- GitHub ve GoatCounter ---- */
let keys=null,data=null,sha='';
class Hata extends Error{constructor(m,s){super(m);this.status=s}}
const HEAD='/* Projeler, araştırmalar ve yazılar. Bu dosyayı yönetim sayfası (yonetim.html) yazar, elle değiştirmen gerekmez. */\nwindow.KAYITLAR = ';
const parse=t=>{const a=t.indexOf('{'),b=t.lastIndexOf('}');const d=JSON.parse(t.slice(a,b+1));for(const k of['projeler','arastirmalar','yazilar'])if(!Array.isArray(d[k]))d[k]=[];return d};
const github=async(token,body)=>{let r;try{r=await fetch(`https://api.github.com/repos/${REPO}/contents/${FILE}${body?'':'?ref=main'}`,{method:body?'PUT':'GET',cache:'no-store',headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'},body:body&&JSON.stringify(body)})}catch{throw new Hata('GitHub’a ulaşılamadı. İnternetini kontrol edip tekrar dene.')}
 if(r.ok)return r.json();
 throw new Hata({401:'GitHub anahtarı geçersiz ya da süresi dolmuş. “Anahtarları değiştir” ile yenisini gir.',403:'GitHub anahtarının yazma izni yok. Anahtarda “Contents: Read and write” seçili olmalı.',404:'Dosya bulunamadı. Anahtar oluştururken doğru depoyu seçtiğinden emin ol.',409:'çakışma',422:'çakışma'}[r.status]||`GitHub bir hata verdi (${r.status}). Biraz sonra tekrar dene.`,r.status)};
const load=async(token=keys?.github)=>{if(demo){data??=parse(demo.kayitlar);return}const f=await github(token);data=parse(new TextDecoder().decode(un(f.content.replace(/\s/g,''))));sha=f.sha};
const write=async(next,message)=>{if(!demo){const r=await github(keys.github,{message,branch:'main',sha,content:b64(new TextEncoder().encode(HEAD+JSON.stringify(next,null,2)+';\n'))});sha=r.content.sha}data=next};
const goat=async(path,token=keys?.goat)=>{if(demo)return demo.goat(path);let r;try{r=await fetch(GOAT+'/api/v0/'+path,{cache:'no-store',headers:{Authorization:'Bearer '+token}})}catch{throw new Hata('GoatCounter’a ulaşılamadı. Reklam engelleyicin açıksa bu sayfa için kapat.')}
 if(r.ok)return r.json();throw new Hata({401:'GoatCounter anahtarı geçersiz. Kodu eksiksiz kopyaladığından emin ol.',403:'GoatCounter anahtarında “Read statistics” izni yok.',429:'Çok hızlı istek gitti. Birkaç saniye sonra tekrar dene.'}[r.status]||`GoatCounter bir hata verdi (${r.status}).`,r.status)};

/* ---- Giriş ve kurulum ---- */
const field=(name,text,o={},hint)=>{const i=el(o.rows?'textarea':'input',{id:'f-'+name,name,class:o.long?'long':null,type:o.rows?null:o.type||'text',value:o.value??'',autocomplete:o.auto||'off',placeholder:o.ph,spellcheck:o.type==='password'||o.code?'false':null});return[el('label',{for:'f-'+name},text,hint&&el('small',{},hint)),i]};
const form=(kids,submit)=>{const err=el('p',{class:'bad end',role:'alert',hidden:true});const f=el('form',{novalidate:true,on:{submit:async e=>{e.preventDefault();const b=f.querySelector('.main');if(b.disabled)return;b.disabled=true;err.hidden=true;try{await submit(Object.fromEntries([...f.elements].filter(x=>x.name).map(x=>[x.name,x.value])))}catch(x){err.textContent=x.message||'Bir şeyler ters gitti.';err.hidden=false;err.scrollIntoView({block:'nearest'})}b.disabled=false}}},...kids,err);return f};
const send=text=>el('button',{class:'btn main'},text);
const TOKEN='https://github.com/settings/personal-access-tokens/new?name=Site+yonetimi&description=muratdahi.github.io+yonetim+sayfasi&target_name=MuratDahi&expires_in=366&contents=write';
const goatSteps=()=>el('ol',{class:'steps'},el('li',{},link(GOAT+'/user/api','Bu sayfayı aç'),'. E-postanı doğrulamanı isterse önce onu yap.'),el('li',{},'İsim yaz, yalnızca “Read statistics” kutusunu ve siteni işaretle.'),el('li',{},'“Add new” düğmesine bas, sonra listede “show” yazısına tıklayıp kodu kopyala.'));
const setup=()=>{const again=!!ls.get(KEY);page(el('div',{class:'narrow'},el('h1',{},again?'Anahtarları değiştir':'İlk kurulum'),el('p',{class:'soft'},'Bunu her cihazda bir kez yaparsın. Sonra yalnızca şifrenle girersin.'),
 form([
 el('div',{class:'part'},el('h2',{},'1. GitHub anahtarı'),el('p',{},'Siteye proje ve yazı ekleyebilmek için.'),el('ol',{class:'steps'},el('li',{},link(TOKEN,'Bu sayfayı aç'),', GitHub anahtar formu dolu gelir.'),el('li',{},'“Repository access” altında “Only select repositories” seç, listeden MuratDahi.github.io’yu işaretle.'),el('li',{},'En alttaki “Generate token” düğmesine bas.'),el('li',{},'Çıkan uzun kodu kopyala, buraya yapıştır.')),...field('github','GitHub anahtarı',{type:'password',code:true,ph:'github_pat_…'})),
 el('div',{class:'part'},el('h2',{},'2. GoatCounter anahtarı'),el('p',{},'Ziyaretçi analizini burada görmek için. İstersen boş bırak, sonra eklersin.'),goatSteps(),...field('goat','GoatCounter anahtarı',{type:'password',code:true})),
 el('div',{class:'part'},el('h2',{},'3. Şifre belirle'),...field('pass','Yeni şifre',{type:'password',auto:'new-password'},`En az ${MIN} karakter. Başka yerde kullanmadığın bir şifre olsun.`),...field('pass2','Yeni şifre, tekrar',{type:'password',auto:'new-password'})),
 el('div',{class:'row end'},send('Kaydet ve gir'),again&&btn('Vazgeç',()=>keys?home():login()))],async v=>{
  const k={github:v.github.trim(),goat:v.goat.trim()};
  if(!k.github)throw new Hata('GitHub anahtarını yapıştır.');
  if(!k.github.startsWith('github_pat_'))throw new Hata('Bu anahtar “github_pat_” ile başlamıyor. Yukarıdaki linkten oluştur, çünkü eski tür anahtarlar bütün depolarına erişir.');
  if(v.pass.length<MIN)throw new Hata(`Şifre en az ${MIN} karakter olmalı.`);
  if(v.pass!==v.pass2)throw new Hata('İki şifre aynı değil.');
  await load(k.github);if(k.goat)await goat('stats/total',k.goat);
  if(!ls.set(KEY,await lock(v.pass,k)))throw new Hata('Tarayıcı kaydetmeye izin vermiyor. Gizli sekmedeysen normal sekmede aç.');
  keys=k;home()})))};
// Yalnız GoatCounter anahtarını ekler ya da yeniler. GitHub anahtarı ve şifre aynı kalır.
const addGoat=()=>{page(el('div',{class:'narrow'},el('h1',{},'GoatCounter anahtarı'),el('p',{class:'soft'},'Ziyaretçi analizini burada görmek için. GitHub anahtarın ve şifren değişmez.'),
 form([goatSteps(),...field('goat','GoatCounter anahtarı',{type:'password',code:true}),...field('pass','Yönetim sayfası şifren',{type:'password',auto:'current-password'},'Buraya girerken yazdığın şifre.'),
 el('div',{class:'row end'},send('Kaydet'),btn('Vazgeç',()=>keys?home():login()))],async v=>{
  const g=v.goat.trim();if(!g)throw new Hata('GoatCounter anahtarını yapıştır.');
  let k;try{k=await unlock(v.pass,ls.get(KEY))}catch{throw new Hata('Şifre yanlış.')}
  await goat('stats/total',g);k.goat=g;
  if(!ls.set(KEY,await lock(v.pass,k)))throw new Hata('Tarayıcı kaydetmeye izin vermiyor.');
  keys=k;tab='analiz';home()})))};
const login=()=>{page(el('div',{class:'narrow'},el('h1',{},'Yönetim'),form([...field('pass','Şifre',{type:'password',auto:'current-password'}),el('div',{class:'row end'},send('Gir')),el('details',{},el('summary',{},'Şifremi unuttum'),el('p',{class:'soft'},'Şifre hiçbir yerde saklanmadığı için geri getirilemez. Anahtarları yeniden girip yeni şifre belirleyebilirsin, sitendeki hiçbir şey silinmez.'),el('div',{class:'row end'},btn('Baştan kur',()=>setup())))],async v=>{
  let k;try{k=await unlock(v.pass,ls.get(KEY))}catch{throw new Hata('Şifre yanlış.')}
  keys=k;try{await load()}catch(e){if(e.status===401){say(e.message);setup();return}keys=null;throw e}home()})));document.getElementById('f-pass').focus()};
const out=()=>{keys=data=null;sha='';box.replaceChildren();login()};
// 30 dakika dokunulmazsa kilitlenir. Yazı yazarken her tuş süreyi baştan başlatır.
let idle;const alive=()=>{clearTimeout(idle);if(keys&&!demo)idle=setTimeout(()=>{if(keys)out()},18e5)};for(const e of['pointerdown','keydown'])addEventListener(e,alive);

/* ---- Listeler ---- */
const TUR={projeler:{ad:'Projeler',bir:'proje',isim:'ad'},yazilar:{ad:'Yazılar',bir:'yazı',isim:'baslik'},arastirmalar:{ad:'Araştırmalar',bir:'araştırma',isim:'baslik'}};
let tab='projeler',dirty=false;
const frame=(...x)=>page(el('header',{class:'top'},el('h1',{},'Yönetim'),el('div',{class:'row'},el('a',{class:'btn small',href:demo?'https://muratdahi.github.io':'./',target:'_blank',rel:'noopener noreferrer'},'Siteyi aç'),!demo&&btn('Anahtarları değiştir',()=>leave(setup),'small'),!demo&&btn('Çıkış',()=>leave(out),'small'))),
 el('nav',{class:'tabs','aria-label':'Bölümler'},[...Object.entries(TUR).map(([k,t])=>[k,t.ad]),['analiz','Ziyaretçiler']].map(([k,t])=>el('button',{type:'button','aria-current':k===tab?'page':null,on:{click:()=>leave(()=>{tab=k;home()})}},t))),...x);
const leave=f=>{if(dirty){say('Kaydetmediğin değişiklik var.','Kaydetmeden çık',()=>{dirty=false;f()});return}f()};
addEventListener('beforeunload',e=>{if(dirty)e.preventDefault()});
const home=()=>{dirty=false;alive();tab==='analiz'?stats():list()};
// Değişikliği yazar. Dosya bu arada başka yerden değiştiyse önce yenisini alır, yazılanı ezmez.
const commit=async(change,message)=>{const before=structuredClone(data);const next=structuredClone(data);change(next);
 try{await write(next,message)}catch(e){if(![409,422].includes(e.status))throw e;await load();const fresh=structuredClone(data);change(fresh);await write(fresh,message);return null}return before};
const done=(before,text)=>say(demo?text+' (deneme, siteye gitmedi)':text+' 1-2 dakika içinde sitede görünür.',before&&'Geri al',async()=>{try{await commit(d=>{for(const k in TUR)d[k]=before[k]},'Son değişikliği geri al');home();say('Geri alındı.')}catch(e){say(e.message)}});
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),find=(l,x)=>l.findIndex(y=>same(x,y));
const gone=()=>{throw new Hata('Bu kayıt başka bir yerden değiştirilmiş. Listeyi yeniledim, tekrar dene.')};
const list=()=>{const t=TUR[tab],L=data[tab];let busy=false;
 const act=async(f,msg,text)=>{if(busy)return;busy=true;try{const b=await commit(f,msg);home();done(b,text)}catch(e){say(e.message);if(data)list()}busy=false};
 frame(el('div',{class:'top'},el('h2',{},t.ad),btn(`Yeni ${t.bir} ekle`,()=>edit(null),'main')),
 L.length?el('ul',{class:'list'},L.map((x,i)=>{const name=x[t.isim]||'Adsız';const del=btn('Sil',()=>{if(del.dataset.sure){act(d=>{const n=find(d[tab],x);if(n<0)gone();d[tab].splice(n,1)},`${name} silindi`,'Silindi.');return}del.dataset.sure=1;del.textContent='Silinsin mi?';setTimeout(()=>{del.textContent='Sil';delete del.dataset.sure},4000)},'small');
  return el('li',{},el('div',{},el('h3',{},name),el('p',{class:'soft'},x.tur||x.tarih||'')),el('div',{class:'row'},i>0&&el('button',{type:'button',class:'btn small','aria-label':name+' bir üste taşı',on:{click:()=>act(d=>{const n=find(d[tab],x);if(n<1)gone();[d[tab][n-1],d[tab][n]]=[d[tab][n],d[tab][n-1]]},`${name} üste taşındı`,'Üste taşındı.')}},'Üste al'),btn('Düzenle',()=>edit(x),'small'),del))})):el('p',{class:'empty'},`Henüz ${t.bir} yok. İlkini ekleyince sitedeki “Çok yakında” yazısı kalkar.`))};
const month=l=>{const s=new Date().toLocaleDateString(l,{month:'long',year:'numeric'});return s};
const edit=x=>{const p=tab==='projeler',t=TUR[tab],v=x||(p?{}:{tarih:month('tr-TR'),tarih_en:month('en-US')}),F=(n,text,o={},h)=>field(n,text,{...o,value:n==='etiketler'?(v.etiketler||[]).join(', '):v[n]},h);
 const f=form([
 ...(p?[...F('ad','Projenin adı'),...F('tur','Türü',{ph:'Derin öğrenme · Devam ediyor'}),...F('anlat','Açıklama',{rows:1},'Ne yaptığını iki üç cümleyle anlat.'),...F('etiketler','Kullandığın araçlar',{ph:'Python, PyTorch, YOLO'},'Aralarına virgül koy.'),...F('link','GitHub linki',{type:'url',ph:'https://github.com/MuratDahi/…'},'Boş bırakırsan link düğmesi çıkmaz.')]
 :[...F('baslik','Başlık'),...F('tarih','Tarih'),...F('ozet','Özet',{rows:1},'Listede görünen bir iki cümle.'),...F('metin','Metin',{rows:1,long:true},'Paragrafların arasında boş satır bırak. Boş bırakırsan sitede yalnızca özet görünür.')]),
 el('details',{open:!!(v.ad_en||v.baslik_en)},el('summary',{},'İngilizcesi'),el('p',{class:'soft'},'Boş bıraktığın yerde İngilizce sayfada da Türkçesi görünür.'),...(p?[...F('ad_en','Projenin adı (İngilizce)'),...F('tur_en','Türü (İngilizce)'),...F('anlat_en','Açıklama (İngilizce)',{rows:1})]:[...F('baslik_en','Başlık (İngilizce)'),...F('tarih_en','Tarih (İngilizce)'),...F('ozet_en','Özet (İngilizce)',{rows:1}),...F('metin_en','Metin (İngilizce)',{rows:1,long:true})])),
 el('div',{class:'row end'},send('Kaydet ve yayınla'),btn('Vazgeç',()=>leave(home)))],async r=>{
  const n={...x};for(const[k,y]of Object.entries(r)){const s=y.trim();if(k==='etiketler')n[k]=s.split(',').map(z=>z.trim()).filter(Boolean);else if(s||!k.endsWith('_en'))n[k]=s;else delete n[k]}
  if(!n[t.isim])throw new Hata(p?'Projenin adını yaz.':'Başlığı yaz.');if(p?!n.anlat:!n.ozet)throw new Hata(p?'Kısa bir açıklama yaz.':'Kısa bir özet yaz.');
  if(n.link&&!/^https:\/\/\S+$/.test(n.link))throw new Hata('Link “https://” ile başlamalı.');
  const b=await commit(d=>{if(!x){d[tab].unshift(n);return}const i=find(d[tab],x);if(i<0)gone();d[tab][i]=n},`${n[t.isim]} ${x?'güncellendi':'eklendi'}`);home();done(b,x?'Kaydedildi.':'Eklendi.')});
 f.addEventListener('input',()=>{dirty=true});frame(el('div',{class:'narrow'},el('h2',{},x?`${v[t.isim]} düzenle`:`Yeni ${t.bir}`),f));app.querySelector('form input').focus({preventScroll:true})};

/* ---- Ziyaretçiler ---- */
let days=7;const AD={'/':'Ana sayfa','/#ben':'Ben','/#projeler':'Projeler','/#arastirmalar':'Araştırmalar','/#yazilar':'Yazılar','/#hayatim':'Hayatım','/#yetenekler':'Yetenekler','/#iletisim':'İletişim'},EKRAN={phone:'Telefon',phones:'Telefon',largephone:'Büyük telefon, tablet',tablet:'Tablet',desktop:'Bilgisayar',desktophd:'Büyük ekran',unknown:'Bilinmiyor'};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),fmt=n=>n.toLocaleString('tr-TR'),gun=d=>new Date(d+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
const table=(title,head,rows,empty)=>el('section',{},el('h2',{},title),rows.length?el('table',{},el('thead',{},el('tr',{},el('th',{scope:'col'},head),el('th',{scope:'col'},'Ziyaret'))),el('tbody',{},rows.map(([a,n])=>el('tr',{},el('td',{},a),el('td',{},fmt(n)))))):el('p',{class:'soft'},empty||'Henüz veri yok.'));
const chart=S=>{const max=Math.max(1,...S.map(s=>s.daily)),tip=el('div',{class:'tip',hidden:true});const c=el('div',{class:'chart'});
 const show=(b,s)=>{tip.textContent=`${gun(s.day)}: ${fmt(s.daily)} ziyaret`;tip.hidden=false;const half=tip.offsetWidth/2,x=b.offsetLeft+b.offsetWidth/2;tip.style.left=Math.max(half,Math.min(c.offsetWidth-half,x))+'px'};
 c.append(el('div',{class:'bars',role:'group','aria-label':'Günlük ziyaret, en yüksek gün '+max},S.map(s=>{const b=el('button',{type:'button',class:'bar','aria-label':`${gun(s.day)}: ${s.daily} ziyaret`,on:{pointerenter:()=>show(b,s),focus:()=>show(b,s),click:()=>show(b,s),pointerleave:()=>{tip.hidden=true},blur:()=>{tip.hidden=true}}},el('i',{style:{height:s.daily/max*100+'%'}}));return b})),el('div',{class:'axis'},el('span',{},gun(S[0].day)),el('span',{},gun(S.at(-1).day))),tip);return c};
let turn=0;
const stats=async()=>{const me=++turn,body=el('div',{},el('p',{class:'soft'},'Yükleniyor…'));
 const mine=el('input',{type:'checkbox',on:{change:()=>mine.checked?ls.set('skipgc','t'):ls.del('skipgc')}});mine.checked=ls.get('skipgc')==='t';
 frame(el('div',{class:'top'},el('h2',{},'Ziyaretçiler'),el('div',{class:'row',role:'group','aria-label':'Dönem'},[7,30,90].map(d=>el('button',{type:'button',class:'btn small'+(d===days?' main':''),'aria-pressed':String(d===days),on:{click:()=>{days=d;stats()}}},`${d} gün`)))),body,el('div',{class:'part'},el('label',{class:'check'},mine,'Bu tarayıcıdaki ziyaretlerimi sayma')));
 if(!demo&&!keys.goat){body.replaceChildren(el('div',{class:'empty'},el('p',{},'Ziyaretçileri burada görmek için GoatCounter anahtarını eklemen gerekiyor.'),el('div',{class:'row end'},btn('Anahtar ekle',()=>addGoat(),'main'))));return}
 try{const z=d=>{const p=n=>String(n).padStart(2,'0');return`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`},now=new Date(),from=new Date(now.getFullYear(),now.getMonth(),now.getDate()-days+1),to=new Date(now);to.setMinutes(59,59,0);
  const q=`?start=${encodeURIComponent(from.toISOString().replace('.000',''))}&end=${encodeURIComponent(to.toISOString().replace('.000',''))}`,R=[];
  for(const p of['stats/total'+q,'stats/hits'+q+'&limit=20','stats/toprefs'+q+'&limit=10','stats/locations'+q+'&limit=10','stats/sizes'+q]){R.push(await goat(p));if(me!==turn||tab!=='analiz')return;if(!demo)await wait(270)}
  if(me!==turn||!body.isConnected)return;const[T,H,Re,Lo,Si]=R,by=Object.fromEntries((T.stats||[]).map(s=>[s.day,s.daily]));
  const S=Array.from({length:days},(_,i)=>{const d=z(new Date(from.getFullYear(),from.getMonth(),from.getDate()+i));return{day:d,daily:by[d]||0}});
  const rows=(x,m=n=>n)=>(x.stats||[]).filter(s=>s.count>0).map(s=>[m(s.name||s.id)||'Bilinmiyor',s.count]);
  body.replaceChildren(el('p',{class:'total'},fmt(T.total)),el('p',{class:'soft'},`ziyaret, son ${days} gün. Her bölüm ayrı sayılır.`),chart(S),
   el('div',{class:'cols'},table('Bölümler','Bölüm',(H.hits||[]).filter(h=>h.count>0).map(h=>[AD[h.path]||h.path,h.count])),table('Nereden geldiler','Kaynak',rows(Re,n=>!n||n==='(unknown)'?'Doğrudan ya da bilinmiyor':n)),table('Ülkeler','Ülke',rows(Lo)),table('Ekranlar','Ekran',(Si.stats||[]).filter(s=>s.count>0).map(s=>[EKRAN[s.id]||s.name||'Bilinmiyor',s.count]))),
   el('details',{},el('summary',{},'Günlük sayılar'),table('Günlere göre','Gün',[...S].reverse().map(s=>[gun(s.day),s.daily]))),
   !demo&&el('p',{class:'part'},link(GOAT,'Ayrıntılar için GoatCounter panelini aç')))}
 catch(e){if(me===turn)body.replaceChildren(el('p',{class:'bad'},e.message),el('div',{class:'row end'},btn('Tekrar dene',()=>stats()),[401,403].includes(e.status)&&btn('Anahtarı yenile',()=>addGoat())))}};

// Sayfa başka bir sitenin içine gömülürse açılmaz
if(demo)load().then(home);else if(top!==self)page(el('p',{},'Bu sayfa yalnızca kendi adresinde açılır.'));else if(!crypto?.subtle)page(el('p',{},'Bu sayfa yalnızca https adresinde çalışır.'));else ls.get(KEY)?login():setup();
}
