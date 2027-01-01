/* Girişteki cümle: "Makinelere ... öğretiyorum". Değişen kelime yazılıp silinir, altında o işi yaptığın proje görünür. */
{
const list=()=>document.documentElement.lang==='en'&&window.ICERIK?.ogretiyorum_en||window.ICERIK?.ogretiyorum||[];let L=list();const w=document.getElementById('word'),p=document.getElementById('proof'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let i=0,n=0,del=false,on=true,timer=0;
const proof=()=>{p.querySelector('b').textContent=L[i][1];p.classList.add('in')};
const shape=()=>dispatchEvent(new CustomEvent('sekil',{detail:L[i][2]}));
const step=()=>{timer=0;if(!on||document.hidden||document.body.classList.contains('talk'))return;const t=L[i][0];let wait=85;
 if(!del){n++;if(n===1)shape();if(n>=t.length){n=t.length;del=true;proof();wait=3600}}
 else{p.classList.remove('in');n--;wait=45;if(n<=0){n=0;del=false;i=(i+1)%L.length;wait=260}}
 w.textContent=t.slice(0,n);timer=setTimeout(step,wait)};
const go=()=>{if(!timer&&!calm&&L.length>1)timer=setTimeout(step,300)};
if(L.length){w.textContent=L[0][0];n=L[0][0].length;del=true;proof();if(!calm)timer=setTimeout(step,3600)}
addEventListener('hareket',e=>{on=e.detail;if(!on&&L.length){clearTimeout(timer);timer=0;n=L[i][0].length;del=true;w.textContent=L[i][0];proof()}go()});
// Dil değişince aynı örnek yeni dilde yazılı başlar
addEventListener('dil',()=>{L=list();if(!L.length)return;clearTimeout(timer);timer=0;i%=L.length;n=L[i][0].length;del=true;w.textContent=L[i][0];proof();shape();if(on&&!calm)timer=setTimeout(step,3600)});
// Şekle tıklayınca sıradaki kelimeye geç
if(L.length)document.getElementById('shape').onclick=()=>{clearTimeout(timer);timer=0;i=(i+1)%L.length;n=L[i][0].length;del=true;w.textContent=L[i][0];proof();shape();if(on&&!calm)timer=setTimeout(step,3600)};
addEventListener('hashchange',go);document.addEventListener('visibilitychange',go);
}
