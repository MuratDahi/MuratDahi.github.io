{
const D=window.ICERIK&&{projeler:[],arastirmalar:[],yazilar:[],...window.ICERIK,...window.KAYITLAR},$=i=>document.getElementById(i),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),url=x=>/^(https?:|mailto:|data:application\/pdf;|[\w-]+\.pdf$)/.test(x)?esc(x):'#';
const root=document.documentElement,keep=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
// Dil: T sitenin sabit yazıları, t() içeriğin _en alanını seçer, o yoksa Türkçesini kullanır
const en=()=>root.lang==='en',t=(o,k)=>en()&&o[k+'_en']||o[k];
const T={
tr:{draft:'Taslak, henüz yayında değil.',hey:'Merhaba, ben',pre:'Makinelere',post:'öğretiyorum',sr:'Makinelere anlamayı, görmeyi, duymayı ve yol bulmayı öğretiyorum.',mine:'Projem',next:'Sonraki örneği göster',home:'Murat Dahi, ana sayfa',parts:'Bölümler',soon:'Yakında',verySoon:'Çok yakında',read:'Yazıyı oku',code:'Kodu GitHub’da gör',todo:'Eklenecek',following:'Sıradaki bölüm',light:'Açık mod',dark:'Koyu mod',toLight:'Açık moda geç',toDark:'Koyu moda geç',
 nav:{ben:'Ben',projeler:'Projeler',arastirmalar:'Araştırmalar',yazilar:'Yazılar',hayatim:'Hayatım',yetenekler:'Yetenekler',iletisim:'İletişim'},title:{ben:'Ben Murat Dahi'},
 lead:{projeler:'Yapay zekâ, görüntü işleme ve robotik üzerine yaptıklarım.',arastirmalar:'Merak ettiğim sorular ve bulduklarım.',yazilar:'Öğrendiklerim ve başımdan geçenler.',yetenekler:'Projelerimde kullandığım diller ve araçlar.',iletisim:'Projeler, staj ve iş fırsatları için bana yazabilirsin.'}},
en:{draft:'Draft, not published yet.',hey:'Hi, I’m',pre:'I teach machines to',post:'',sr:'I teach machines to understand, see, hear and find their way.',mine:'My project',next:'Show the next example',home:'Murat Dahi, home page',parts:'Sections',soon:'Soon',verySoon:'Coming soon',read:'Read more',code:'View code on GitHub',todo:'To be added',following:'Next section',light:'Light mode',dark:'Dark mode',toLight:'Switch to light mode',toDark:'Switch to dark mode',
 nav:{ben:'About',projeler:'Projects',arastirmalar:'Research',yazilar:'Writing',hayatim:'My life',yetenekler:'Skills',iletisim:'Contact'},title:{ben:'I’m Murat Dahi'},
 lead:{projeler:'What I have built in AI, image processing and robotics.',arastirmalar:'Questions I’m curious about and what I found.',yazilar:'Things I’ve learned and experienced.',yetenekler:'The languages and tools I use in my projects.',iletisim:'You can write to me about projects, internships and jobs.'}}},u=()=>T[en()?'en':'tr'];
// Bütün bölümler aynı sade satır düzenini kullanır: solda başlık, sağda açıklama
const row=(baslik,alt,govde)=>`<li><div><h3>${esc(baslik)}</h3>${alt?`<small>${esc(alt)}</small>`:''}</div><div>${govde}</div></li>`;
const rows=x=>`<ul class="rows">${x.join('')}</ul>`,par=x=>`<p>${esc(x)}</p>`;
const story=x=>`<div class="story">${paras(x)}</div>`,paras=x=>x.trim().split(/\n\s*\n/).map(par).join('');
const post=p=>row(t(p,'baslik'),t(p,'tarih')||(p.metin?'':u().soon),par(t(p,'ozet'))+(p.metin?`<details><summary>${u().read}</summary>${paras(t(p,'metin'))}</details>`:''));
// Bağlantı düğmesi: indirme ise aşağı ok, değilse dışarı ok
const go=(link,yazi)=>{const pdf=/^data:|\.pdf$/.test(link);return`<a class="go" href="${url(link)}"${pdf?' download="Murat-Dahi-CV.pdf"':''}>${esc(yazi)}<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${pdf?'M12 4v12M6 11l6 6 6-6M5 21h14':'M7 17L17 7M8 7h9v9'}"/></svg></a>`};
// İletişim kartı: kartın tamamı tıklanır, link boşsa düz kutu olur
const I={GitHub:'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.7 6.4 7a3.4 3.4 0 0 0-.9 2.6V22','E-posta':'M3 6h18v13H3zM3 7l9 7 9-7',LinkedIn:'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',CV:'M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6'},ic=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const card=c=>{const pdf=/^data:|\.pdf$/.test(c.link),h=`<span class="top">${ic(I[c.ad]||I.CV)}${c.link?ic(pdf?'M12 4v12M6 11l6 6 6-6M5 21h14':'M7 17L17 7M8 7h9v9'):''}</span><b>${esc(t(c,'ad'))}</b><small>${esc(t(c,'yazi')||c.link||u().todo)}</small>`;return c.link?`<a href="${url(c.link)}"${pdf?' download="Murat-Dahi-CV.pdf"':''}>${h}</a>`:`<div>${h}</div>`};
const posts=x=>x?.length?rows(x.map(post)):`<p class="soon">${u().verySoon}</p>`;
// ikon, içerik (adlar ve açıklamalar yukarıda, T içinde)
const V={
ben:['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',()=>story(t(D,'hakkimda'))],
projeler:['M4 7h16v12H4zM9 7V4h6v3',()=>rows(D.projeler.map(p=>row(t(p,'ad'),t(p,'tur'),par(t(p,'anlat'))+(p.etiketler?.length?`<p class="tags">${p.etiketler.map(esc).join(', ')}</p>`:'')+(p.link?go(p.link,u().code):''))))],
arastirmalar:['M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',()=>posts(D.arastirmalar)],
yazilar:['M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3',()=>posts(D.yazilar)],
hayatim:['M12 16a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM10.5 18.5h3L12 16zM12 18.5V22',()=>story(t(D,'hayatim'))],
yetenekler:['M13 3L5 14h6l-1 7 8-11h-6z',()=>rows(D.yetenekler.map(y=>row(en()&&y[2]||y[0],'',par(y[1].join(', ')))))],
iletisim:['M3 6h18v13H3zM3 7l9 7 9-7',()=>`<div class="cards">${D.iletisim.map(card).join('')}</div>`]};
const menu=()=>{$('nav').innerHTML=Object.entries(V).map(([k,v])=>`<a href="#${k}">${ic(v[0])}${u().nav[k]}</a>`).join('')};
// Noktalı şekil ve bölüm düğmeleri ana sayfa ile bölümler arasında taşınır (ana sayfada şeklin altında, bölümlerde üstte); bölüm adı orta.js'teki şekli seçer
const orb=$('orb');
const show=(title,lead,html,key)=>{document.body.classList.add('talk');$('home').hidden=true;$('answer').hidden=$('side').hidden=false;$('side').append(orb);$('head').after($('dock'));document.body.dataset.sekil=key||'';$('say').textContent=title;$('lead').textContent=lead;
 const ks=Object.keys(V),nx=ks[ks.indexOf(key)+1];$('body').innerHTML=html+(key&&nx?`<a class="next" href="#${nx}"><span><small>${u().following}</small>${u().nav[nx]}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>`:'');
 document.querySelectorAll('#nav a').forEach(a=>{if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 scrollTo(0,0);$('say').focus({preventScroll:true})};
const route=()=>{const k=location.hash.slice(1),v=Object.hasOwn(V,k)&&V[k];
 if(!D){show('icerik.js okunamadı','Dosyada eksik virgül ya da tırnak olabilir.','');return}
 if(v){show(u().title[k]||u().nav[k],u().lead[k]||'',v[1](),k);return}
 document.body.classList.remove('talk');$('home').hidden=false;$('answer').hidden=$('side').hidden=true;$('shape').append(orb);$('home').append($('dock'));document.body.dataset.sekil='';document.querySelectorAll('#nav a').forEach(a=>a.removeAttribute('aria-current'))};
addEventListener('hashchange',route);
const dark=()=>root.dataset.mod==='koyu';
const label=()=>{const d=dark();$('theme').querySelector('path').setAttribute('d',d?'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19':'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z');$('theme').querySelector('span').textContent=d?u().light:u().dark;$('theme').setAttribute('aria-label',d?u().toLight:u().toDark)};
$('theme').onclick=()=>{const v=dark()?'acik':'koyu';root.dataset.mod=v;keep('mod',v);label()};
// Dil düğmesi: bütün yazıları yerinde değiştirir, seçimi hatırlar
const words=()=>{const x=u(),put=(q,v)=>{const e=document.querySelector(q);if(e)e.textContent=v};
 put('.draft',x.draft);put('.hey',x.hey);put('.teach .sr',x.sr);put('.teach .pre',x.pre);put('.teach .end',x.post);put('#proof small',x.mine);
 $('head').setAttribute('aria-label',x.home);$('nav').setAttribute('aria-label',x.parts);$('shape').setAttribute('aria-label',x.next);
 $('lang').innerHTML=en()?'<b lang="tr">Türkçe</b><i lang="tr" aria-hidden="true">TR</i>':'<b lang="en">English</b><i lang="en" aria-hidden="true">EN</i>';$('lang').setAttribute('aria-label',en()?'Siteyi Türkçe göster':'Show the site in English');
 menu();label();route();dispatchEvent(new Event('dil'))};
$('lang').onclick=()=>{const y=scrollY;root.lang=en()?'tr':'en';keep('dil',root.lang);words();scrollTo(0,y);$('lang').focus({preventScroll:true})};
words();
}
