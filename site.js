{
const D=window.ICERIK,$=i=>document.getElementById(i),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),url=x=>/^(https?:|mailto:|data:application\/pdf;|[\w-]+\.pdf$)/.test(x)?esc(x):'#';
// Bütün bölümler aynı sade satır düzenini kullanır: solda başlık, sağda açıklama
const row=(baslik,alt,govde)=>`<li><div><h3>${esc(baslik)}</h3>${alt?`<small>${esc(alt)}</small>`:''}</div><div>${govde}</div></li>`;
const rows=x=>`<ul class="rows">${x.join('')}</ul>`,par=x=>`<p>${esc(x)}</p>`;
const post=p=>row(p.baslik,p.tarih||(p.metin?'':'Yakında'),par(p.ozet)+(p.metin?`<details><summary>Yazıyı oku</summary>${p.metin.trim().split(/\n\s*\n/).map(par).join('')}</details>`:''));
const posts=x=>x?.length?rows(x.map(post)):'<p class="soon">Çok yakında</p>';
// ad, ikon, başlık, kısa açıklama, içerik
const V={
ben:['Ben','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0','Ben Murat Dahi',()=>D.hakkimda,()=>`<dl class="facts">${D.bilgiler.map(b=>`<div><dt>${esc(b[0])}</dt><dd>${esc(b[1])}</dd></div>`).join('')}</dl>`],
projeler:['Projeler','M4 7h16v12H4zM9 7V4h6v3','Projeler',()=>'Yapay zekâ, görüntü işleme ve robotik üzerine yaptıklarım.',()=>rows(D.projeler.map(p=>row(p.ad,p.tur,par(p.anlat)+(p.etiketler?.length?`<p class="tags">${p.etiketler.map(esc).join(', ')}</p>`:'')+(p.link?`<a class="go" href="${url(p.link)}">Kodu GitHub’da gör</a>`:''))))],
arastirmalar:['Araştırmalar','M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5','Araştırmalar',()=>'Merak ettiğim sorular ve bulduklarım.',()=>posts(D.arastirmalar)],
yazilar:['Yazılar','M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3','Yazılar',()=>'Öğrendiklerim ve başımdan geçenler.',()=>posts(D.yazilar)],
hayatim:['Hayatım','M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z','Hayatım',()=>'Buraya nasıl geldiğimin kısa hikâyesi.',()=>rows(D.hayatim.map(h=>row(h.donem,'',par(h.anlat))))+'<a class="go" href="https://github.com/MuratDahi">GitHub profilime bak</a>'],
yetenekler:['Yetenekler','M13 3L5 14h6l-1 7 8-11h-6z','Yetenekler',()=>'Projelerimde kullandığım diller ve araçlar.',()=>rows(D.yetenekler.map(y=>row(y[0],'',par(y[1].join(', ')))))],
iletisim:['İletişim','M3 6h18v13H3zM3 7l9 7 9-7','İletişim',()=>'Projeler, staj ve iş fırsatları için bana yazabilirsin.',()=>rows(D.iletisim.map(c=>row(c.ad,'',c.link?`<a class="go" href="${url(c.link)}"${/^data:|\.pdf$/.test(c.link)?' download="Murat-Dahi-CV.pdf"':''}>${esc(c.yazi||c.link)}</a>`:par(c.yazi||'Eklenecek'))))]};
$('nav').innerHTML=Object.entries(V).map(([k,v])=>`<a href="#${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${v[1]}"/></svg>${v[0]}</a>`).join('');
const show=(title,lead,html,key)=>{document.body.classList.add('talk');$('home').hidden=true;$('answer').hidden=false;$('say').textContent=title;$('lead').textContent=lead;
 const ks=Object.keys(V),nx=ks[ks.indexOf(key)+1];$('body').innerHTML=html+(key&&nx?`<a class="next" href="#${nx}"><span>Sıradaki bölüm</span>${V[nx][0]}</a>`:'');
 document.querySelectorAll('#nav a').forEach(a=>{if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 scrollTo(0,0);$('say').focus({preventScroll:true})};
const route=()=>{const k=location.hash.slice(1),v=Object.hasOwn(V,k)&&V[k];
 if(!D){show('icerik.js okunamadı','Dosyada eksik virgül ya da tırnak olabilir.','');return}
 if(v){show(v[2],v[3](),v[4](),k);return}
 document.body.classList.remove('talk');$('home').hidden=false;$('answer').hidden=true;document.querySelectorAll('#nav a').forEach(a=>a.removeAttribute('aria-current'))};
addEventListener('hashchange',route);
const root=document.documentElement,keep=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const dark=()=>root.dataset.mod==='koyu';
const label=()=>{const d=dark();$('theme').querySelector('path').setAttribute('d',d?'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19':'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z');$('theme').querySelector('span').textContent=d?'Açık mod':'Koyu mod';$('theme').setAttribute('aria-label',d?'Açık moda geç':'Koyu moda geç')};
$('theme').onclick=()=>{const v=dark()?'acik':'koyu';root.dataset.mod=v;keep('mod',v);label()};label();
route();
}
