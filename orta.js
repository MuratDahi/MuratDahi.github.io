/* Noktalardan oluşan şekil. Ana sayfada yazılan kelimeyle, bölümlerde açılan bölümle değişir. */
{
const cv=document.getElementById('orb'),cx=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=2300,R=Math.random;
// Beyin: kıvrım çizgilerine yakın noktaları seçer
const fold=(x,y,z)=>Math.sin(x*6.2+2.1*Math.sin(y*4.3+z*2))+Math.sin(y*7.1+2*Math.sin(x*3.7-z*2.4))+.7*Math.sin(z*6+x*3);
const brain=[];while(brain.length<N){const i=brain.length;
 if(i>N*.93){const a=R()*6.28,h=R();brain.push([.22+h*.1+Math.cos(a)*.1,.5+h*.42,Math.sin(a)*.1]);continue}
 if(i>N*.8){const u=R()*2-1,a=R()*6.28,s=Math.sqrt(1-u*u),y=u*.24;if(Math.abs(Math.sin(y*38))<.55)continue;brain.push([.62+s*Math.cos(a)*.34,.5+y,s*Math.sin(a)*.44]);continue}
 const u=R()*2-1,a=R()*6.28,s=Math.sqrt(1-u*u);let x=s*Math.cos(a),y=u,z=s*Math.sin(a);if(Math.abs(Math.sin(fold(x,y,z)*2.3))>.4||y>.62)continue;
 const side=z<0?-1:1;x*=1.12*(1-.1*Math.max(0,-x));y=y*.78-(y>.25?(y-.25)*.35:0);z=z*.72+side*.05;brain.push([x,y-.08,z])}
const drawn=f=>{const c=document.createElement('canvas');c.width=400;c.height=260;const g=c.getContext('2d',{willReadFrequently:true});f(g);const d=g.getImageData(0,0,400,260).data,o=[];let guard=0;while(o.length<N&&guard++<4e5){const x=R()*400|0,y=R()*260|0;if(d[(y*400+x)*4+3]>120)o.push([(x-200)/150,(y-130)/150,(R()-.5)*.22])}return o};
const eye=drawn(g=>{g.lineWidth=17;g.lineJoin='round';g.beginPath();g.moveTo(22,130);g.bezierCurveTo(105,8,295,8,378,130);g.bezierCurveTo(295,252,105,252,22,130);g.closePath();g.stroke();g.lineWidth=13;g.beginPath();g.arc(200,130,61,0,7);g.stroke();g.beginPath();g.arc(200,130,33,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(213,117,10,0,7);g.fill()});
const wave=drawn(g=>{[46,96,150,84,196,236,132,188,104,150,70,40].forEach((h,i)=>{g.beginPath();h*=.74;g.roundRect(24+i*30,130-h/2,17,h,8);g.fill()})});
const route=drawn(g=>{g.lineWidth=13;g.lineCap='round';g.beginPath();g.arc(62,206,23,0,7);g.stroke();g.setLineDash([22,25]);g.beginPath();g.moveTo(106,208);g.bezierCurveTo(250,232,262,168,180,146);g.bezierCurveTo(92,122,120,52,214,70);g.bezierCurveTo(262,80,268,150,318,196);g.stroke();g.setLineDash([]);g.beginPath();g.moveTo(330,186);g.bezierCurveTo(316,140,278,116,278,76);g.arc(330,76,52,Math.PI,0);g.bezierCurveTo(382,116,344,140,330,186);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(330,76,21,0,7);g.fill()});
// Bölüm şekilleri
const many=f=>{const o=[];while(o.length<N){const p=f(o.length/N);if(p)o.push(p)}return o},ball=(x,y,z,r)=>{const u=R()*2-1,a=R()*6.28,s=Math.sqrt(1-u*u);return[x+s*Math.cos(a)*r,y+u*r,z+s*Math.sin(a)*r]},j=w=>(R()-.5)*w;
const tip=(p,a)=>{const c=Math.cos(a),s=Math.sin(a);return[p[0],p[1]*c-p[2]*s,p[1]*s+p[2]*c]};
const thick=(p,d)=>p.map(q=>[q[0],q[1],(R()<.5?-d:d)+j(.03)]);
// Ben: mezuniyet kepi
const cap=many(t=>{let p;if(t<.5){const e=R()<.45,u=R()*2-1,v=e?(R()<.5?-1:1):R()*2-1,[a,b]=R()<.5?[u,v]:[v,u];p=[(a+b)*.56,-.24+j(.05),(a-b)*.56]}
 else if(t<.8){const a=R()*6.28,h=R();p=[Math.cos(a)*(.56-h*.03),-.18+h*.48,Math.sin(a)*(.56-h*.03)]}
 else if(t<.87){const h=R();p=[h*.86,-.29+j(.02),h*.26+j(.02)]}else if(t<.94)p=[.86+j(.02),-.29+R()*.55,.26+j(.02)];else{const h=R();p=[.86+j(.05+h*.12),.26+h*.24,.26+j(.05+h*.12)]}
 return tip([p[0]*1.05,p[1]*1.05,p[2]*1.05],-.5)});
// Projeler: sinir ağı
const lay=[3,5,5,2].map((n,l)=>Array.from({length:n},(_,i)=>{const a=i/n*6.28+l*.5,r=n>2?.62:.34;return[(l-1.5)*.68,Math.cos(a)*r,Math.sin(a)*r]}));
const net=many(t=>{if(t<.5){const l=lay[[0,1,1,2,2,3][R()*6|0]],n=l[R()*l.length|0];return ball(...n,.115)}const l=R()*3|0,a=lay[l][R()*lay[l].length|0],b=lay[l+1][R()*lay[l+1].length|0],h=R();return a.map((v,i)=>v+(b[i]-v)*h+j(.012))});
// Araştırmalar: atom
const ring=(a,o)=>{const x=Math.cos(a)*1.02,y=Math.sin(a)*.36,z=Math.sin(a)*.95,c=Math.cos(o),s=Math.sin(o);return[x*c-y*s,x*s+y*c,z]};
const atom=many(t=>{if(t<.24)return ball(0,0,0,.21);const o=(R()*3|0)*1.047;if(t<.4)return ball(...ring(o*2.2+.6,o),.085);return ring(R()*6.28,o).map(v=>v+j(.035))});
// Yazılar: açık kitap
const book=many(t=>{const s=R()<.5?-1:1;let u=R(),z=R()*2-1,d=0;if(t<.5){u=.14+u*.74;z=Math.round((z*.8+.8)/1.6*8)/8*1.5-.75;if(u>.6&&z>.6)return null;z+=j(.03)}else if(t<.7)z=(R()<.5?-1:1)+j(.03);else if(t<.82)u=1+j(.02);else if(t<.88)u=j(.03);else{d=R()*.13;if(R()<.6)z=1;else u=1}
 return tip([s*u*1.08,.16-Math.sin(Math.min(1,u)*2.6)*.26+d,z*.72],-.85)});
// Hayatım: ışıklı balon (babamla konserlerde sattığımız). Balonun çevresinde sarmal ışıklar, altında çubuğu
const bulbs=Array.from({length:26},(_,i)=>{const h=-.86+i/25*1.72,a=i*.98,r=Math.sqrt(1-h*h);return[r*Math.cos(a)*.7,h*.72-.32,r*Math.sin(a)*.7]});
const balloon=many(t=>{if(t<.36)return ball(...bulbs[R()*26|0],.05);
 if(t<.52){const i=R()*25,n=i|0,f=i-n,h=-.86+i/25*1.72,a=i*.98,r=Math.sqrt(1-h*h);return[r*Math.cos(a)*.71+j(.012),h*.72-.32+j(.012),r*Math.sin(a)*.71+j(.012)]}
 if(t<.82){const u=R()*2-1,a=R()*6.28,s=Math.sqrt(1-u*u);return[s*Math.cos(a)*.7,u*.72-.32,s*Math.sin(a)*.7]}
 if(t<.87){const h=R(),a=R()*6.28,r=.05+h*.07;return[Math.cos(a)*r,.4+h*.1,Math.sin(a)*r]}
 if(t<.95){const a=R()*6.28;return[Math.cos(a)*.022,.5+R()*.5,Math.sin(a)*.022]}
 const a=R()*6.28;return[Math.cos(a)*.065,.8+R()*.2,Math.sin(a)*.065]});
// Yetenekler: dişli
const gear=thick(drawn(g=>{g.translate(200,130);g.lineWidth=11;g.lineJoin='round';g.beginPath();for(let i=0;i<40;i++){const a=(i+.5)/40*6.283,r=i%4<2?120:92;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.stroke();g.beginPath();g.arc(0,0,42,0,7);g.stroke();for(let i=0;i<5;i++){const a=i*1.2566;g.beginPath();g.moveTo(Math.cos(a)*42,Math.sin(a)*42);g.lineTo(Math.cos(a)*90,Math.sin(a)*90);g.stroke()}}),.15);
// İletişim: zarf
const mail=thick(drawn(g=>{g.lineWidth=11;g.lineJoin='round';g.strokeRect(56,36,288,188);g.beginPath();g.moveTo(56,40);g.lineTo(200,150);g.lineTo(344,40);g.moveTo(60,220);g.lineTo(160,122);g.moveTo(340,220);g.lineTo(240,122);g.stroke()}),.1);
const S={beyin:brain,goz:eye,ses:wave,rota:route,ben:cap,projeler:net,arastirmalar:atom,yazilar:book,hayatim:balloon.map(p=>[p[0]*.88,p[1]*.88+.04,p[2]*.88]),yetenekler:gear,iletisim:mail},flat={goz:1,ses:1,rota:1};for(const n in S)if(S[n].length!==N)S[n]=brain;
// Beyinde birbirine yakın noktaları bağla
const links=[];for(let i=0;i<N;i+=2){let b=-1,m=.03;for(let j=i+1;j<N;j++){const p=brain[i],q=brain[j],d=(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2;if(d<m&&d>.004){m=d;b=j}}if(b>0)links.push([i,b])}
let word=window.ICERIK?.ogretiyorum?.[0]?.[2],k;
// Bölüm açıksa onun şekli, ana sayfadaysa yazılan kelimenin şekli
const pick=()=>{const b=document.body.dataset.sekil||word;k=Object.hasOwn(S,b)?b:'beyin'};pick();
const P=S[k].map(p=>[...p]),lag=P.map(()=>2.6+R()*4);
let was=0,on=true,raf=0,yaw=-.35,mx=0,my=0,W=0,H=0,near=k==='beyin'?1:0;
const hidden=()=>document.hidden;
// Göz bebeği fareyi izler, ses çubukları hareket eder
const live=(q,a,now)=>calm||!on?0:k==='ses'&&a===1?q[1]*.38*Math.sin(now/330+Math.round((q[0]*150+167)/30)*1.7):k==='hayatim'?(a===1?.035*Math.sin(now/700):0):k==='goz'&&a<2&&q[0]*q[0]+q[1]*q[1]<.22?(a?my*.06:mx*.16):0;
const snap=()=>{P.forEach((p,i)=>{for(let a=0;a<3;a++)p[a]=S[k][i][a]});near=k==='beyin'?1:0;draw(0)};
const draw=now=>{const T=S[k],dt=Math.min(.1,Math.max(0,(now-was)/1000));was=now;const talk=document.body.classList.contains('talk');near+=((k==='beyin'?1:0)-near)*(1-Math.exp(-dt*4));const amp=flat[k]?.32:talk?.7:.55,ang=(calm?-.35:Math.sin(now/2600)*amp-(k==='beyin'?.12:0))+mx*.5;yaw+=(ang-yaw)*(1-Math.exp(-dt*5));const c=Math.cos(yaw),s=Math.sin(yaw),t=my*.35,ct=Math.cos(t),st=Math.sin(t),z=Math.min(W/2.75,H/2.05);
 cx.clearRect(0,0,W,H);cx.fillStyle=cx.strokeStyle=getComputedStyle(cv).color;
 const Q=P.map((p,i)=>{for(let a=0;a<3;a++)p[a]+=(T[i][a]+live(T[i],a,now)-p[a])*(1-Math.exp(-dt*lag[i]));const x=p[0]*c-p[2]*s,z0=p[0]*s+p[2]*c,y=p[1]*ct-z0*st,d=p[1]*st+z0*ct,f=3.4/(3.4+d);return[W/2+x*z*f,H*.49+y*z*f,d]});
 if(near>.05){cx.lineWidth=z/230;cx.globalAlpha=.3*near;cx.beginPath();for(const[i,j]of links){const a=Q[i],b=Q[j];if(a[2]>.25)continue;cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1])}cx.stroke()}
 for(const far of[1,0]){cx.globalAlpha=far?.28:1;cx.beginPath();for(let i=0;i<N;i++){const q=Q[i];if((q[2]>(flat[k]?9:.12))!==!!far)continue;const r=z/(far?130:88)*(1-q[2]*.25)*(k==='hayatim'?i<N*.36?1.15+(calm||!on?.2:.45*Math.sin(now/280+S.hayatim[i][1]*9)):.62:1);cx.moveTo(q[0]+r,q[1]);cx.arc(q[0],q[1],r,0,6.3)}cx.fill()}
 cx.globalAlpha=1};
const frame=now=>{raf=0;if(!on||hidden())return;draw(now);raf=requestAnimationFrame(frame)};
const go=()=>{if(calm){draw(0);return}if(!raf&&on&&!hidden())raf=requestAnimationFrame(frame)};
new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth*d;H=cv.clientHeight*d;if(!W)return;cv.width=W;cv.height=H;draw(performance.now());go()}).observe(cv);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
addEventListener('hashchange',()=>{pick();if(calm||!on)snap();go()});document.addEventListener('visibilitychange',()=>{go()});
new MutationObserver(()=>{if(!hidden())draw(performance.now())}).observe(document.documentElement,{attributes:true,attributeFilter:['data-mod']});
addEventListener('hareket',e=>{on=e.detail;if(!on)snap();go()});
addEventListener('sekil',e=>{word=e.detail;pick();if(calm||!on)snap()});
}
