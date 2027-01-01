/* Akışkan siyah-beyaz arka plan: fareyi ya da parmağı izleyen boya. WebGL2 yoksa sabit lekeler görünür. */
{
const cv=document.getElementById('flow'),btn=document.getElementById('pause'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=!calm&&cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});
if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float')){document.body.classList.add('still');}
else{
const vs=`#version 300 es
in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const make=body=>{const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D a,b;uniform vec2 px,at;uniform vec3 c;uniform float dt,fade,r,asp;void main(){${body}}`]]){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);gl.attachShader(pr,sh)}
 gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));const L={};for(const n of['a','b','px','at','c','dt','fade','r','asp'])L[n]=gl.getUniformLocation(pr,n);return{pr,L}};
const near='float l=texture(a,u-vec2(px.x,0)).x,R=texture(a,u+vec2(px.x,0)).x,d=texture(a,u-vec2(0,px.y)).x,t=texture(a,u+vec2(0,px.y)).x;';
const P={
move:make('vec2 q=u-dt*texture(b,u).xy*vec2(1./asp,1.);o=texture(a,q)*fade;'),
splat:make('vec2 d=(u-at)*vec2(asp,1);o=texture(a,u)+vec4(c*exp(-dot(d,d)/r),0);'),
div:make('float l=texture(a,u-vec2(px.x,0)).x,R=texture(a,u+vec2(px.x,0)).x,d=texture(a,u-vec2(0,px.y)).y,t=texture(a,u+vec2(0,px.y)).y;o=vec4(.5*(R-l+t-d),0,0,1);'),
press:make(near+'o=vec4((l+R+d+t-texture(b,u).x)*.25,0,0,1);'),
grad:make(near+'o=vec4(texture(b,u).xy-.5*vec2(R-l,t-d),0,1);'),
show:make('vec3 k=max(texture(a,u).rgb,0.);float m=max(k.r,max(k.g,k.b));float e=fwidth(m)*.9+.004;float al=(.3*smoothstep(.08-e,.08+e,m)+.3*smoothstep(.22-e,.22+e,m)+.4*smoothstep(.5-e,.5+e,m))*fade;o=vec4(m>0.?k/m*al:vec3(0),al);')};
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const tex=(w,h)=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clear(gl.COLOR_BUFFER_BIT);return{t,f,w,h}};
const pair=(w,h)=>({r:tex(w,h),w:tex(w,h),swap(){[this.r,this.w]=[this.w,this.r]}});
const V=pair(128,128),Q=pair(128,128),K=pair(1024,1024),Dv=tex(128,128);
let asp=1;
const run=(p,a,b,out,v={})=>{gl.useProgram(p.pr);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,a.t);gl.uniform1i(p.L.a,0);if(b){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,b.t);gl.uniform1i(p.L.b,1)}
 gl.uniform2f(p.L.px,1/128,1/128);gl.uniform1f(p.L.asp,asp);for(const[k,x]of Object.entries(v))Array.isArray(x)?gl['uniform'+x.length+'f'](p.L[k],...x):gl.uniform1f(p.L[k],x);
 gl.bindFramebuffer(gl.FRAMEBUFFER,out?out.f:null);gl.viewport(0,0,out?out.w:cv.width,out?out.h:cv.height);gl.drawArrays(gl.TRIANGLES,0,3)};
const size=()=>{const s=Math.min(devicePixelRatio||1,1.5);cv.width=innerWidth*s;cv.height=innerHeight*s;asp=innerWidth/innerHeight};size();addEventListener('resize',size);
let ink=[[1,1,1]],n=0;
const splat=(x,y,dx,dy,col,r)=>{run(P.splat,V.r,null,V.w,{at:[x,y],c:[dx,dy,0],r:.004});V.swap();run(P.splat,K.r,null,K.w,{at:[x,y],c:col,r});K.swap()};
let drops=[],last=null,on=true,then=0,auto=0,busy=0,raf=0;
addEventListener('pointermove',e=>{if(document.body.classList.contains('talk'))return;const x=e.clientX/innerWidth,y=1-e.clientY/innerHeight;if(last){const dx=x-last[0],dy=y-last[1],l=Math.hypot(dx,dy);if(l>.002){n+=l*2.2;const c=ink[Math.floor(n)%ink.length];drops.push([x,y,dx*22,dy*22,c.map(v=>v*Math.min(.5,l*9)),.0035]);busy=performance.now()}}last=[x,y]},{passive:true});
const wander=()=>{const a=Math.random()*6.28,c=ink[Math.floor(Math.random()*ink.length)],x=.1+Math.random()*.8,y=.1+Math.random()*.8;for(let i=0;i<9;i++)drops.push([x+Math.cos(a)*i*.012,y+Math.sin(a)*i*.012,Math.cos(a+i*.12)*1.1,Math.sin(a+i*.12)*1.1,c.map(v=>v*.2),.006])};
const frame=now=>{raf=0;if(!on||document.hidden||document.body.classList.contains('talk'))return;const dt=Math.min(.033,(now-then)/1000||.016);then=now;
 if(now>auto&&!document.body.classList.contains('talk')&&now-busy>1200){wander();auto=now+1500}
 for(const d of drops.splice(0,40))splat(...d);
 run(P.move,V.r,V.r,V.w,{dt,fade:Math.exp(-dt*.55)});V.swap();
 run(P.div,V.r,null,Dv);for(let i=0;i<18;i++){run(P.press,Q.r,Dv,Q.w);Q.swap()}
 run(P.grad,Q.r,V.r,V.w);V.swap();
 run(P.move,K.r,V.r,K.w,{dt,fade:Math.exp(-dt*.42)});K.swap();
 run(P.show,K.r,null,null,{fade:.2});go()};
const go=()=>{if(!raf&&on&&!document.hidden)raf=requestAnimationFrame(frame)};
for(let i=0;i<4;i++)wander();go();
addEventListener('hashchange',()=>{then=performance.now();go()});document.addEventListener('visibilitychange',()=>{then=performance.now();go()});
addEventListener('hareket',e=>{on=e.detail;then=performance.now();go()});
cv.addEventListener('webglcontextlost',()=>{on=false;document.body.classList.add('still')});
}
let moving=true;if(calm)btn.hidden=true;
const name=()=>{const e=document.documentElement.lang==='en';btn.title=btn.ariaLabel=moving?(e?'Pause motion':'Hareketi durdur'):(e?'Resume motion':'Hareketi başlat')};name();addEventListener('dil',name);
btn.onclick=()=>{moving=!moving;name();btn.querySelector('path').setAttribute('d',moving?'M8 5v14M16 5v14':'M7 4l13 8-13 8z');dispatchEvent(new CustomEvent('hareket',{detail:moving}))};
}
