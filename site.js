{
const D=window.ICERIK,$=i=>document.getElementById(i),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),url=x=>/^(https?:|mailto:|data:application\/pdf;|[\w-]+\.pdf$)/.test(x)?esc(x):'#';
// Bütün bölümler aynı sade satır düzenini kullanır: solda başlık, sağda açıklama
const row=(baslik,alt,govde)=>`<li><div><h3>${esc(baslik)}</h3>${alt?`<small>${esc(alt)}</small>`:''}</div><div>${govde}</div></li>`;
const rows=x=>`<ul class="rows">${x.join('')}</ul>`,par=x=>`<p>${esc(x)}</p>`;
const story=x=>`<div class="story">${paras(x)}</div>`,paras=x=>x.trim().split(/\n\s*\n/).map(par).join('');
const post=p=>row(p.baslik,p.tarih||(p.metin?'':'Yakında'),par(p.ozet)+(p.metin?`<details><summary>Yazıyı oku</summary>${paras(p.metin)}</details>`:''));
// Bağlantı düğmesi: indirme ise aşağı ok, değilse dışarı ok
const go=(link,yazi)=>{const pdf=/^data:|\.pdf$/.test(link);return`<a class="go" href="${url(link)}"${pdf?' download="Murat-Dahi-CV.pdf"':''}>${esc(yazi)}<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${pdf?'M12 4v12M6 11l6 6 6-6M5 21h14':'M7 17L17 7M8 7h9v9'}"/></svg></a>`};
// İletişim kartı: kartın tamamı tıklanır, link boşsa düz kutu olur
const I={GitHub:'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.7 6.4 7a3.4 3.4 0 0 0-.9 2.6V22','E-posta':'M3 6h18v13H3zM3 7l9 7 9-7',LinkedIn:'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',CV:'M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6'},ic=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const card=c=>{const pdf=/^data:|\.pdf$/.test(c.link),t=`<span class="top">${ic(I[c.ad]||I.CV)}${c.link?ic(pdf?'M12 4v12M6 11l6 6 6-6M5 21h14':'M7 17L17 7M8 7h9v9'):''}</span><b>${esc(c.ad)}</b><small>${esc(c.yazi||c.link||'Eklenecek')}</small>`;return c.link?`<a href="${url(c.link)}"${pdf?' download="Murat-Dahi-CV.pdf"':''}>${t}</a>`:`<div>${t}</div>`};
const posts=x=>x?.length?rows(x.map(post)):'<p class="soon">Çok yakında</p>';
// ad, ikon, başlık, kısa açıklama, içerik
const V={
ben:['Ben','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0','Ben Murat Dahi',()=>'',()=>story(D.hakkimda)],
projeler:['Projeler','M4 7h16v12H4zM9 7V4h6v3','Projeler',()=>'Yapay zekâ, görüntü işleme ve robotik üzerine yaptıklarım.',()=>rows(D.projeler.map(p=>row(p.ad,p.tur,par(p.anlat)+(p.etiketler?.length?`<p class="tags">${p.etiketler.map(esc).join(', ')}</p>`:'')+(p.link?go(p.link,'Kodu GitHub’da gör'):''))))],
arastirmalar:['Araştırmalar','M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5','Araştırmalar',()=>'Merak ettiğim sorular ve bulduklarım.',()=>posts(D.arastirmalar)],
yazilar:['Yazılar','M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3','Yazılar',()=>'Öğrendiklerim ve başımdan geçenler.',()=>posts(D.yazilar)],
hayatim:['Hayatım','M12 16a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM10.5 18.5h3L12 16zM12 18.5V22','Hayatım',()=>'',()=>story(D.hayatim)],
yetenekler:['Yetenekler','M13 3L5 14h6l-1 7 8-11h-6z','Yetenekler',()=>'Projelerimde kullandığım diller ve araçlar.',()=>rows(D.yetenekler.map(y=>row(y[0],'',par(y[1].join(', ')))))],
iletisim:['İletişim','M3 6h18v13H3zM3 7l9 7 9-7','İletişim',()=>'Projeler, staj ve iş fırsatları için bana yazabilirsin.',()=>`<div class="cards">${D.iletisim.map(card).join('')}</div>`]};
$('nav').innerHTML=Object.entries(V).map(([k,v])=>`<a href="#${k}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${v[1]}"/></svg>${v[0]}</a>`).join('');
// Noktalı şekil ve bölüm düğmeleri ana sayfa ile bölümler arasında taşınır (ana sayfada şeklin altında, bölümlerde üstte); bölüm adı orta.js'teki şekli seçer
const orb=$('orb');
const show=(title,lead,html,key)=>{document.body.classList.add('talk');$('home').hidden=true;$('answer').hidden=$('side').hidden=false;$('side').append(orb);$('head').after($('dock'));document.body.dataset.sekil=key||'';$('say').textContent=title;$('lead').textContent=lead;
 const ks=Object.keys(V),nx=ks[ks.indexOf(key)+1];$('body').innerHTML=html+(key&&nx?`<a class="next" href="#${nx}"><span><small>Sıradaki bölüm</small>${V[nx][0]}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>`:'');
 document.querySelectorAll('#nav a').forEach(a=>{if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 scrollTo(0,0);$('say').focus({preventScroll:true})};
const route=()=>{const k=location.hash.slice(1),v=Object.hasOwn(V,k)&&V[k];
 if(!D){show('icerik.js okunamadı','Dosyada eksik virgül ya da tırnak olabilir.','');return}
 if(v){show(v[2],v[3](),v[4](),k);return}
 document.body.classList.remove('talk');$('home').hidden=false;$('answer').hidden=$('side').hidden=true;$('shape').append(orb);$('home').append($('dock'));document.body.dataset.sekil='';document.querySelectorAll('#nav a').forEach(a=>a.removeAttribute('aria-current'))};
addEventListener('hashchange',route);
const root=document.documentElement,keep=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const dark=()=>root.dataset.mod==='koyu';
const label=()=>{const d=dark();$('theme').querySelector('path').setAttribute('d',d?'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19':'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z');$('theme').querySelector('span').textContent=d?'Açık mod':'Koyu mod';$('theme').setAttribute('aria-label',d?'Açık moda geç':'Koyu moda geç')};
$('theme').onclick=()=>{const v=dark()?'acik':'koyu';root.dataset.mod=v;keep('mod',v);label()};label();
route();
}
