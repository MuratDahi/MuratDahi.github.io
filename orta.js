/* Ortadaki görsel: noktalardan oluşan şekil. Üstteki kelimeyle değişir: anlamak beyin, görmek göz, duymak ses dalgası, yol bulmak rota. */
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
const S={beyin:brain,goz:eye,ses:wave,rota:route};for(const n in S)if(S[n].length!==N)S[n]=brain;
// Beyinde birbirine yakın noktaları bağla
const links=[];for(let i=0;i<N;i+=2){let b=-1,m=.03;for(let j=i+1;j<N;j++){const p=brain[i],q=brain[j],d=(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2;if(d<m&&d>.004){m=d;b=j}}if(b>0)links.push([i,b])}
let k=S[window.ICERIK?.ogretiyorum?.[0]?.[2]]?window.ICERIK.ogretiyorum[0][2]:'beyin';
const P=S[k].map(p=>[...p]),lag=P.map(()=>2.6+R()*4);
let was=0,on=true,raf=0,yaw=-.35,mx=0,my=0,W=0,H=0,near=k==='beyin'?1:0;
const hidden=()=>document.hidden||document.body.classList.contains('talk');
// Göz bebeği fareyi izler, ses çubukları hareket eder
const live=(q,a,now)=>calm||!on?0:k==='ses'&&a===1?q[1]*.38*Math.sin(now/330+Math.round((q[0]*150+167)/30)*1.7):k==='goz'&&a<2&&q[0]*q[0]+q[1]*q[1]<.22?(a?my*.06:mx*.16):0;
const snap=()=>{P.forEach((p,i)=>{for(let a=0;a<3;a++)p[a]=S[k][i][a]});near=k==='beyin'?1:0;draw(0)};
const draw=now=>{const T=S[k],dt=Math.min(.1,Math.max(0,(now-was)/1000));was=now;near+=((k==='beyin'?1:0)-near)*(1-Math.exp(-dt*4));const amp=k==='beyin'?.55:.32,ang=(calm?-.35:Math.sin(now/2600)*amp-(k==='beyin'?.12:0))+mx*.5;yaw+=(ang-yaw)*(1-Math.exp(-dt*5));const c=Math.cos(yaw),s=Math.sin(yaw),t=my*.35,ct=Math.cos(t),st=Math.sin(t),z=Math.min(W/2.75,H/2.05);
 cx.clearRect(0,0,W,H);cx.fillStyle=cx.strokeStyle=getComputedStyle(cv).color;
 const Q=P.map((p,i)=>{for(let a=0;a<3;a++)p[a]+=(T[i][a]+live(T[i],a,now)-p[a])*(1-Math.exp(-dt*lag[i]));const x=p[0]*c-p[2]*s,z0=p[0]*s+p[2]*c,y=p[1]*ct-z0*st,d=p[1]*st+z0*ct,f=3.4/(3.4+d);return[W/2+x*z*f,H*.49+y*z*f,d]});
 if(near>.05){cx.lineWidth=z/230;cx.globalAlpha=.3*near;cx.beginPath();for(const[i,j]of links){const a=Q[i],b=Q[j];if(a[2]>.25)continue;cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1])}cx.stroke()}
 for(const far of[1,0]){cx.globalAlpha=far?.28:1;cx.beginPath();for(const q of Q){if((q[2]>(k==='beyin'?.12:9))!==!!far)continue;const r=z/(far?130:88)*(1-q[2]*.25);cx.moveTo(q[0]+r,q[1]);cx.arc(q[0],q[1],r,0,6.3)}cx.fill()}
 cx.globalAlpha=1};
const frame=now=>{raf=0;if(!on||hidden())return;draw(now);raf=requestAnimationFrame(frame)};
const go=()=>{if(calm){draw(0);return}if(!raf&&on&&!hidden())raf=requestAnimationFrame(frame)};
new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth*d;H=cv.clientHeight*d;if(!W)return;cv.width=W;cv.height=H;draw(performance.now());go()}).observe(cv);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
addEventListener('hashchange',()=>{go()});document.addEventListener('visibilitychange',()=>{go()});
new MutationObserver(()=>{if(!hidden())draw(performance.now())}).observe(document.documentElement,{attributes:true,attributeFilter:['data-mod']});
addEventListener('hareket',e=>{on=e.detail;if(!on)snap();go()});
addEventListener('sekil',e=>{k=S[e.detail]?e.detail:'beyin';if(calm||!on)snap()});
}
