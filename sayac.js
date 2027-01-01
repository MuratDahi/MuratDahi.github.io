/* Ziyaretçi sayacı (GoatCounter, çerezsiz). Hesap kodu icerik.js dosyasındaki "sayac" satırında, boşsa sayaç çalışmaz.
   Yalnızca yayındaki adreste sayar. Kendi ziyaretini saydırmamak için siteyi bir kez sonuna #toggle-goatcounter ekleyerek aç. */
{
const kod=window.ICERIK?.sayac||'',yayin=['muratdahi.github.io','muratdahi.dev','www.muratdahi.dev'].includes(location.hostname);
if(yayin&&/^[a-z0-9-]+$/.test(kod)){
 window.goatcounter={no_onload:true};
 let son;
 // Bölümler # ile açıldığı için her bölüm geçişini ayrı sayfa sayar, dil fark etmez
 const say=()=>{if(document.hidden||!window.goatcounter.count)return;const k=location.hash.slice(1),a=document.querySelector('#nav a[href="#'+CSS.escape(k)+'"]'),path=a?'/#'+k:'/';if(path===son||k==='toggle-goatcounter')return;son=path;window.goatcounter.count({path,title:a?k:'ana sayfa'})};
 const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://'+kod+'.goatcounter.com/count';s.onload=say;document.head.append(s);
 addEventListener('hashchange',say);document.addEventListener('visibilitychange',say);
}
}
