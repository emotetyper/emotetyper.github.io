
const cv=document.getElementById('c'),ov=document.getElementById('ov');
let g=cv.getContext('2d');
const PIX=2,TAU=Math.PI*2,MAXW=100,rnd=(a,b)=>a+Math.random()*(b-a),snap=v=>Math.round(v/PIX)*PIX;
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const h2=(i,j)=>{let h=Math.imul(i|0,374761393)+Math.imul(j|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const coarse=matchMedia('(pointer:coarse)').matches;
const probe=document.createElement('div');probe.style.cssText='position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';document.body.appendChild(probe);
const sndEl=document.getElementById('snd'),pauseEl=document.getElementById('pause'),dashEl=document.getElementById('dash');
let W,H,Z,HS,DPR,SA={t:0,r:0,b:0,l:0},R=900,MAP,curMap=-1,hz=2,mapFade=0;
function size(){DPR=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
 const base=Math.max(2,Math.min(4,Math.round(Math.min(W,H)/320)));HS=Math.max(2,Math.round(base*DPR))/DPR;Z=HS/PIX;
 const cs=getComputedStyle(probe),rs=getComputedStyle(document.documentElement);
 SA={t:Math.max(0,(parseFloat(cs.paddingTop)||0)-(parseFloat(rs.paddingTop)||0)),r:parseFloat(cs.paddingRight)||0,b:Math.max(0,(parseFloat(cs.paddingBottom)||0)-(parseFloat(rs.paddingBottom)||0)),l:parseFloat(cs.paddingLeft)||0};
 pauseEl.style.top=(SA.t+85*HS)+'px';pauseEl.style.right=(SA.r+12)+'px';dashEl.style.right=(SA.r+18)+'px';dashEl.style.bottom=(SA.b+22)+'px'}
addEventListener('resize',size);addEventListener('orientationchange',()=>setTimeout(size,200));size();
function buzz(ms){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
// ---------- pixel helpers ----------
function polish(c,ol,quant){const N=c.width,M=c.height,x=c.getContext('2d'),im=x.getImageData(0,0,N,M),s=im.data,o=x.createImageData(N,M),d=o.data,m=new Uint8Array(N*M),q=v=>Math.min(255,Math.round(v/64)*64);
 for(let i=0;i<N*M;i++)if(s[i*4+3]>=110){m[i]=1;for(let k=0;k<3;k++)d[i*4+k]=quant?q(s[i*4+k]):s[i*4+k];d[i*4+3]=255}
 for(let y=0;y<M;y++)for(let X=0;X<N;X++){const i=y*N+X;if(m[i])continue;if((X>0&&m[i-1])||(X<N-1&&m[i+1])||(y>0&&m[i-N])||(y<M-1&&m[i+N])){d[i*4]=ol[0];d[i*4+1]=ol[1];d[i*4+2]=ol[2];d[i*4+3]=255}}
 x.putImageData(o,0,0);return c}
function bake(fn,half,ol){const N=2*Math.ceil(half/PIX)+4,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true}),old=g;g=x;x.translate(N/2,N/2);x.scale(1/PIX,1/PIX);try{fn()}finally{g=old}return polish(c,ol||[11,11,20],true)}
function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return c}
function mapSpr(rows,pal){const w=rows[0].length,h=rows.length,c=document.createElement('canvas');c.width=w+2;c.height=h+2;const x=c.getContext('2d',{willReadFrequently:true});rows.forEach((r,j)=>{for(let i=0;i<w;i++){const p=pal[r[i]];if(p){x.fillStyle=p;x.fillRect(i+1,j+1,1,1)}}});return polish(c,[11,11,20],false)}
function sil(c,col){const k='_s'+col;if(c[k])return c[k];const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,o.width,o.height);return c[k]=o}
const TC=new Map(),tmc=document.createElement('canvas').getContext('2d');
function tbake(s,c,px){px=Math.round(px*1.3);const k=px+'|'+c+'|'+s;let o=TC.get(k);if(o)return o;if(TC.size>900)TC.clear();const f='bold '+px+'px ui-monospace,Menlo,Consolas,"Courier New",monospace';tmc.font=f;
 const w=Math.ceil(tmc.measureText(s).width)+6,cc=document.createElement('canvas');cc.width=w;cc.height=px+7;const x=cc.getContext('2d',{willReadFrequently:true});x.font=f;x.textBaseline='top';x.fillStyle=c;x.fillText(s,3,3);polish(cc,[0,0,0],false);polish(cc,[0,0,0],false);TC.set(k,cc);return cc}
function ptext(s,x,y,px,c,al){const cc=tbake(s,c,px);g.drawImage(cc,Math.round(x-(al=='center'?cc.width/2:al=='right'?cc.width:0)),Math.round(y))}
function htext(s,x,y,px,c,al){const cc=tbake(s,c,px),w=cc.width,xx=Math.round(x-(al=='center'?w/2:al=='right'?w:0)),yy=Math.round(y);g.globalAlpha=.62;g.fillStyle='#070b09';g.fillRect(xx+1,yy+1,w-2,Math.round(px*1.3)+5);g.globalAlpha=1;g.drawImage(cc,xx,yy)}
function wtext(s,x,y,px,c,al){g.save();g.translate(snap(x),snap(y));g.scale(PIX,PIX);ptext(s,0,0,px,c,al);g.restore()}
function udisc(cx,cy,r,col){g.fillStyle=col;const R0=Math.ceil(r);for(let j=-R0;j<R0;j++){const yy=j+.5,hw=Math.round(Math.sqrt(Math.max(0,r*r-yy*yy)));if(hw>0)g.fillRect(cx-hw,cy+j,hw*2,1)}}
function uring(cx,cy,r,th,col){g.fillStyle=col;const R0=Math.ceil(r),ri=r-th;for(let j=-R0;j<R0;j++){const yy=j+.5,ho=Math.round(Math.sqrt(Math.max(0,r*r-yy*yy)));if(ho<=0)continue;const hi=Math.abs(yy)<ri?Math.round(Math.sqrt(Math.max(0,ri*ri-yy*yy))):0;if(hi>0){g.fillRect(cx-ho,cy+j,ho-hi,1);g.fillRect(cx+hi,cy+j,ho-hi,1)}else g.fillRect(cx-ho,cy+j,ho*2,1)}}
function wdisc(x,y,r,col){g.save();g.translate(snap(x),snap(y));g.scale(PIX,PIX);udisc(0,0,r/PIX,col);g.restore()}
function wring(x,y,r,th,col){g.save();g.translate(snap(x),snap(y));g.scale(PIX,PIX);uring(0,0,r/PIX,th/PIX,col);g.restore()}
function pline(x1,y1,x2,y2,col,w){g.fillStyle=col;const n=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)/PIX));for(let i=0;i<=n;i++)g.fillRect(snap(x1+(x2-x1)*i/n-w/2),snap(y1+(y2-y1)*i/n-w/2),w,w)}
function dsp(img,x,y){const w=img.width*PIX,h=img.height*PIX;g.drawImage(img,snap(x-w/2),snap(y-h/2),w,h)}
// ---------- vector sources that get pixelated ----------
function circ(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function pg(c,...p){g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
function el(x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()}
function horn(x,y,tx,ty,w,c){const dx=tx-x,dy=ty-y,l=Math.hypot(dx,dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2;pg(c,x+nx,y+ny,tx,ty,x-nx,y-ny)}
function eye(x,y,r,ex,ey,c){circ(x,y,r,c||'#ffe14a');circ(x+ex*r*.45,y+ey*r*.45,r*.45,'#2a0000')}
function fang(x,y,u){pg('#fff',x,y,x+.2*u,y,x+.1*u,y+.25*u)}
function wing(side,u,fl,c){g.save();g.scale(side,1);g.fillStyle=c;g.beginPath();g.moveTo(.4*u,-.1*u);g.lineTo(1.7*u,(-1.2+fl)*u);g.lineTo(1.35*u,(-.3+fl*.5)*u);g.lineTo(1.6*u,(.3+fl*.3)*u);g.lineTo(1*u,.15*u);g.lineTo(.9*u,.6*u);g.lineTo(.4*u,.4*u);g.closePath();g.fill();g.restore()}
function curl(u,x0,y0,cx,cy,x1,y1,w,c){g.strokeStyle=c;g.lineWidth=u*w;g.lineCap='round';g.beginPath();g.moveTo(x0*u,y0*u);g.quadraticCurveTo(cx*u,cy*u,x1*u,y1*u);g.moveTo(-x0*u,y0*u);g.quadraticCurveTo(-cx*u,cy*u,-x1*u,y1*u);g.stroke();g.lineCap='butt'}
function axeV(a,len,c){g.save();g.rotate(a);g.fillStyle='#8d5a32';g.fillRect(10,-3,len-10,6);g.fillStyle=c;g.beginPath();g.moveTo(len-16,-3);g.quadraticCurveTo(len-18,12,len-24,18);g.quadraticCurveTo(len-4,28,len+8,14);g.lineTo(len,-5);g.closePath();g.fill();g.restore()}
function heroV(rage){circ(0,0,16,rage?'#ff5252':'#3d7bd9');circ(0,-3,10,'#f2c29b');g.fillStyle='#b0bec5';g.beginPath();g.arc(0,-6,11,Math.PI,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-15,-15,7,4);g.fillRect(8,-15,7,4);circ(-4,-2,1.8,'#111');circ(4,-2,1.8,'#111');g.fillStyle='#c0652b';g.fillRect(-7,3,14,7)}
const DRAW={
imp(u,ex,ey,tm){const fl=Math.sin(tm*14)*.35;wing(-1,u,fl,'#7a1d1d');wing(1,u,fl,'#7a1d1d');
 g.strokeStyle='#d9433a';g.lineWidth=u*.14;g.beginPath();g.moveTo(.4*u,.7*u);g.quadraticCurveTo(1.3*u,1.1*u,1.4*u,.4*u);g.stroke();pg('#d9433a',1.4*u,.1*u,1.7*u,.55*u,1.15*u,.55*u);
 circ(0,.1*u,.85*u,'#d9433a');horn(-.45*u,-.55*u,-.8*u,-1.35*u,.35*u,'#2b1010');horn(.45*u,-.55*u,.8*u,-1.35*u,.35*u,'#2b1010');
 eye(-.32*u,-.05*u,.24*u,ex,ey);eye(.32*u,-.05*u,.24*u,ex,ey);g.fillStyle='#2a0000';g.fillRect(-.35*u,.35*u,.7*u,.2*u);fang(-.3*u,.35*u,u);fang(.1*u,.35*u,u)},
hound(u,ex,ey,tm){for(let i=0;i<7;i++){const a=-Math.PI*.95+i*Math.PI*.9/6,f=1.2+Math.sin(tm*12+i*1.7)*.25;pg(i%2?'#ffd24a':'#ff7a2f',Math.cos(a-.2)*.8*u,Math.sin(a-.2)*.8*u,Math.cos(a)*f*u*1.2,Math.sin(a)*f*u*1.2,Math.cos(a+.2)*.8*u,Math.sin(a+.2)*.8*u)}
 pg('#3a1a12',-.75*u,-.4*u,-.55*u,-1.2*u,-.15*u,-.7*u);pg('#3a1a12',.75*u,-.4*u,.55*u,-1.2*u,.15*u,-.7*u);
 circ(0,0,.85*u,'#4a2216');el(0,.38*u,.5*u,.4*u,'#6b3a24');circ(0,.2*u,.14*u,'#111');g.fillStyle='#2a0000';g.fillRect(-.3*u,.5*u,.6*u,.18*u);
 pg('#fff',-.25*u,.5*u,-.12*u,.5*u,-.18*u,.68*u);pg('#fff',.25*u,.5*u,.12*u,.5*u,.18*u,.68*u);eye(-.33*u,-.2*u,.2*u,ex,ey,'#ffb02e');eye(.33*u,-.2*u,.2*u,ex,ey,'#ffb02e')},
behemoth(u,ex,ey,tm){el(0,.35*u,1.15*u,.9*u,'#6e3a2c');pg('#3a1a14',-1*u,-.2*u,-1.35*u,-.9*u,-.6*u,-.4*u);pg('#3a1a14',1*u,-.2*u,1.35*u,-.9*u,.6*u,-.4*u);
 g.strokeStyle='#ffb347';g.lineWidth=u*.07;g.beginPath();g.moveTo(-.5*u,.4*u);g.lineTo(-.2*u,.8*u);g.lineTo(-.4*u,u);g.moveTo(.5*u,.3*u);g.lineTo(.3*u,.7*u);g.lineTo(.6*u,.95*u);g.stroke();
 circ(0,-.3*u,.62*u,'#8a4b3a');curl(u,.5,-.6,1.5,-.6,1.2,-1.5,.22,'#e8dcc0');
 g.strokeStyle='#1a0a0a';g.lineWidth=u*.1;g.beginPath();g.moveTo(-.45*u,-.55*u);g.lineTo(-.1*u,-.4*u);g.moveTo(.45*u,-.55*u);g.lineTo(.1*u,-.4*u);g.stroke();
 eye(-.25*u,-.3*u,.15*u,ex,ey,'#ff5a2a');eye(.25*u,-.3*u,.15*u,ex,ey,'#ff5a2a');g.fillStyle='#1a0a0a';g.fillRect(-.3*u,-.02*u,.6*u,.16*u);for(let i=0;i<4;i++)fang(-.3*u+i*.16*u,-.02*u,.7*u)},
fiend(u,ex,ey,tm){const f=Math.sin(tm*10)*.2;pg('#ff7a2f',-.5*u,.6*u,0,(1.5+f)*u,.5*u,.6*u);pg('#ffd24a',-.25*u,.6*u,0,(1.1+f)*u,.25*u,.6*u);
 circ(0,0,.9*u,'#7a3aa8');horn(-.5*u,-.7*u,-.65*u,-1.3*u,.28*u,'#e8dcc0');horn(0,-.9*u,0,-1.5*u,.28*u,'#e8dcc0');horn(.5*u,-.7*u,.65*u,-1.3*u,.28*u,'#e8dcc0');
 eye(-.35*u,-.35*u,.2*u,ex,ey,'#9fffb0');eye(.35*u,-.35*u,.2*u,ex,ey,'#9fffb0');const m=.3+Math.sin(tm*8)*.05;circ(0,.25*u,m*u+.1*u,'#2a0000');circ(0,.25*u,m*u*.7,'#ff9a2f')},
bull(u,ex,ey,tm){curl(u,.65,-.35,1.6,-.3,1.4,-1.3,.26,'#efe6d0');pg('#6e1f1f',-.8*u,-.2*u,-1.2*u,.1*u,-.7*u,.2*u);pg('#6e1f1f',.8*u,-.2*u,1.2*u,.1*u,.7*u,.2*u);
 circ(0,0,.85*u,'#a63232');el(0,.4*u,.5*u,.4*u,'#c4685a');circ(-.18*u,.45*u,.07*u,'#2a0000');circ(.18*u,.45*u,.07*u,'#2a0000');
 g.strokeStyle='#ffc94a';g.lineWidth=u*.07;g.beginPath();g.arc(0,.75*u,.17*u,0,TAU);g.stroke();
 g.strokeStyle='#1a0000';g.lineWidth=u*.12;g.beginPath();g.moveTo(-.55*u,-.4*u);g.lineTo(-.15*u,-.2*u);g.moveTo(.55*u,-.4*u);g.lineTo(.15*u,-.2*u);g.stroke();
 eye(-.3*u,-.12*u,.19*u,ex,ey,'#fff');eye(.3*u,-.12*u,.19*u,ex,ey,'#fff')},
brood(u,ex,ey,tm){const w=1+Math.sin(tm*6)*.06;g.save();g.scale(w,2-w);circ(0,.1*u,.95*u,'#2a8579');circ(-.6*u,.5*u,.45*u,'#2f9f8f');circ(.6*u,.45*u,.5*u,'#2f9f8f');circ(.1*u,-.55*u,.4*u,'#35b3a2');g.restore();
 horn(-.3*u,-.75*u,-.45*u,-1.25*u,.2*u,'#112233');horn(.45*u,-.7*u,.6*u,-1.2*u,.2*u,'#112233');
 eye(-.3*u,-.1*u,.26*u,ex,ey);eye(.3*u,0,.2*u,ex,ey);eye(-.65*u,.45*u,.14*u,ex,ey);eye(.65*u,.4*u,.15*u,ex,ey);eye(0,.45*u,.12*u,ex,ey);g.fillStyle='#0a2a26';g.fillRect(-.35*u,.7*u,.7*u,.12*u)},
wraith(u,ex,ey,tm){g.fillStyle='#4a3a6a';g.beginPath();g.moveTo(-.9*u,.2*u);g.arc(0,-.1*u,.9*u,Math.PI,0);g.lineTo(.9*u,.9*u);for(let i=0;i<5;i++){const x=.9*u-i*.36*u;g.lineTo(x-.18*u,(1.3+Math.sin(tm*6+i)*.2)*u);g.lineTo(x-.36*u,.9*u)}g.closePath();g.fill();
 el(0,-.05*u,.55*u,.5*u,'#0a0614');horn(-.55*u,-.6*u,-.9*u,-1.4*u,.26*u,'#cfc8e0');horn(.55*u,-.6*u,.9*u,-1.4*u,.26*u,'#cfc8e0');eye(-.22*u,-.1*u,.16*u,ex,ey,'#7ff9ff');eye(.22*u,-.1*u,.16*u,ex,ey,'#7ff9ff')},
knight(u,ex,ey,tm){el(0,.7*u,.95*u,.6*u,'#566570');pg('#3d4a54',-.95*u,.4*u,-1.15*u,.1*u,-.6*u,.2*u);pg('#3d4a54',.95*u,.4*u,1.15*u,.1*u,.6*u,.2*u);
 pg('#8c1d1d',-1.25*u,.3*u,-.65*u,.3*u,-.7*u,u,-.95*u,1.3*u,-1.2*u,u);g.strokeStyle='#ffbf3f';g.lineWidth=u*.08;g.beginPath();g.moveTo(-.95*u,.5*u);g.lineTo(-.95*u,1.1*u);g.moveTo(-1.1*u,.8*u);g.lineTo(-.8*u,.8*u);g.stroke();
 circ(0,-.15*u,.75*u,'#7b8a98');horn(-.6*u,-.5*u,-1.1*u,-1.5*u,.28*u,'#2a2f35');horn(.6*u,-.5*u,1.1*u,-1.5*u,.28*u,'#2a2f35');
 g.fillStyle='#14181c';g.fillRect(-.55*u,-.3*u,1.1*u,.28*u);g.fillStyle='#ff7a2f';g.fillRect(-.45*u+ex*.05*u,-.25*u,.35*u,.14*u);g.fillRect(.1*u+ex*.05*u,-.25*u,.35*u,.14*u)},
garg(u,ex,ey,tm){const fl=Math.sin(tm*18)*.5;wing(-1,u,fl,'#3d4b5e');wing(1,u,fl,'#3d4b5e');
 g.strokeStyle='#5d6f86';g.lineWidth=u*.14;g.beginPath();g.moveTo(0,.8*u);g.quadraticCurveTo(.5*u,1.4*u,u,1.1*u);g.stroke();
 el(0,.35*u,.7*u,.8*u,'#5d6f86');circ(0,-.35*u,.58*u,'#6b7e96');horn(-.4*u,-.7*u,-.75*u,-1.35*u,.26*u,'#2a3340');horn(.4*u,-.7*u,.75*u,-1.35*u,.26*u,'#2a3340');
 eye(-.22*u,-.4*u,.17*u,ex,ey,'#ff4a3a');eye(.22*u,-.4*u,.17*u,ex,ey,'#ff4a3a');g.fillStyle='#1a1f28';g.fillRect(-.28*u,-.1*u,.56*u,.15*u);fang(-.26*u,-.1*u,u);fang(.06*u,-.1*u,u)},
lich(u,ex,ey,tm){pg('#2a1a3a',-u,1.2*u,-.7*u,.2*u,.7*u,.2*u,u,1.2*u);const f=Math.sin(tm*10)*.2;
 for(let i=-1;i<=1;i++)pg(i?'#ff9a2f':'#ffd24a',i*.4*u-.15*u,-.7*u,i*.4*u,(-1.3+.2*Math.abs(i)+f)*u,i*.4*u+.15*u,-.7*u);
 circ(0,-.15*u,.72*u,'#e8e2d0');el(0,.45*u,.45*u,.3*u,'#d6cfb8');el(-.28*u,-.2*u,.2*u,.24*u,'#1a0a0a');el(.28*u,-.2*u,.2*u,.24*u,'#1a0a0a');
 circ(-.28*u+ex*.04*u,-.2*u+ey*.04*u,.1*u,'#ff7a2f');circ(.28*u+ex*.04*u,-.2*u+ey*.04*u,.1*u,'#ff7a2f');pg('#1a0a0a',0,0,-.1*u,.2*u,.1*u,.2*u);
 g.strokeStyle='#8a8268';g.lineWidth=u*.05;g.beginPath();for(let i=-2;i<=2;i++){g.moveTo(i*.15*u,.35*u);g.lineTo(i*.15*u,.6*u)}g.stroke()}};
// ---------- procedural pixel boss art (100 unique bosses) ----------
function genBoss(n){const R=mul(n*7919+13),pick=a=>a[Math.floor(R()*a.length)],ri=(a,b)=>a+Math.floor(R()*(b-a+1)),GW=44,GH=52;
 const hue=(n*37+ri(0,40))%360,sat=45+R()*35,ahue=(hue+150+R()*60)%360;
 const C={B:`hsl(${hue} ${sat}% 38%)`,D:`hsl(${hue} ${sat}% 24%)`,L:`hsl(${hue} ${sat}% 54%)`,H:pick(['#efe6d0','#2a2630','#ffc94a','#c9d4dc']),E:pick(['#ffe14a','#ff4a3a','#7ff9ff','#9fff7a','#ff7ad9']),K:'#0a0610',W:'#f4f0e0',G:'#ffc94a',A:`hsl(${ahue} 90% 58%)`};
 const cell=Array.from({length:GH},()=>new Array(GW).fill(0)),set=(x,y,k)=>{if(x>=0&&x<GW&&y>=0&&y<GH)cell[y][x]=k},sym=(k,y,c)=>{if(k<0)return;set(21-k,y,c);set(22+k,y,c)};
 const fill=(fn,c)=>{for(let y=0;y<GH;y++)for(let k=0;k<22;k++)if(fn(k+.5,y))sym(k,y,c)};
 const ell=(cx,cy,rx,ry)=>(dx,y)=>((dx-cx)/rx)**2+((y-cy)/ry)**2<=1;
 const line=(a0,b0,a1,b1,c,w)=>{const m=Math.max(Math.abs(a1-a0),Math.abs(b1-b0),1);for(let i=0;i<=m;i++){const a=Math.round(a0+(a1-a0)*i/m),b=Math.round(b0+(b1-b0)*i/m);for(let q=0;q<(w||1);q++)sym(a+q,b,c)}};
 const hy=ri(16,18),hrx=ri(6,8),hry=ri(6,7),tcy=hy+hry+ri(3,4),ty=ri(7,9),trx=ri(8,11),tb=tcy+ty-1,top=hy-hry;
 const Wg=pick(['none','bat','bat','feather','tiny']);
 if(Wg=='bat'){fill((dx,y)=>{const f=(dx-5)/15;return dx>5&&dx<21&&y>tcy-7-f*(tcy-hy+8)&&y<tcy+7-f*6&&!((Math.floor(dx)+y)%7==0&&dx>9)},'D')}
 else if(Wg=='feather'){for(let i=0;i<4;i++)fill((dx,y)=>dx>5&&dx<20-i*2&&y>=hy-6+i*4&&y<=hy-3+i*4,'D')}
 else if(Wg=='tiny')fill((dx,y)=>dx>5&&dx<13&&y>tcy-8+(dx-5)&&y<tcy+2,'D');
 const Lw=pick(['legs','flames','tentacles','skirt','spikes']);
 if(Lw=='legs')fill((dx,y)=>(dx>2&&dx<8&&y>tb-3&&y<tb+7)||(dx>2&&dx<9&&y>=tb+5&&y<tb+7),'D');
 else if(Lw=='flames')fill((dx,y)=>y>tb-2&&y<tb+10&&dx<(trx-1)*(1-(y-tb)/10)+(R()>.8?1:0),'A');
 else if(Lw=='tentacles'){for(let i=0;i<3;i++)for(let s=0;s<11;s++){const c=Math.round(2+i*3.5+Math.sin(s*.8+i*2)*1.2);sym(c,tb+s,'D');sym(c+1,tb+s,'D')}}
 else if(Lw=='skirt')fill((dx,y)=>y>tb-3&&y<tb+7&&dx<trx+(y-tb)*.9,'D');
 else for(let i=0;i<4;i++)for(let s=0;s<7-(i%2)*2;s++){sym(2+i*3,tb+s,'D');sym(3+i*3,tb+s-1,'D')}
 fill(ell(0,tcy,trx,ty),'B');
 const Am=pick(['claws','spikes','fist']);
 if(Am=='fist')fill(ell(trx+1,tcy+2,4,5),'B');else fill(ell(trx,tcy-2,3,7),'B');
 if(Am=='claws'){for(let i=0;i<3;i++)for(let s=0;s<3;s++)sym(trx-1+i*2,tcy+5+s,'H')}
 else if(Am=='spikes'){for(let s=0;s<6;s++)sym(trx-2+s,tcy-8-Math.min(s,5-s),'H')}
 fill(ell(0,hy,hrx,hry),'B');
 const Hs=pick(['straight','ram','four','antlers','bull']);
 if(Hs=='straight')line(hrx-2,top+1,hrx+3,top-9,'H',2);
 else if(Hs=='ram'){line(hrx-1,hy-3,hrx+6,top-3,'H',3);line(hrx+6,top-3,hrx+10,hy-1,'H',3);line(hrx+10,hy-1,hrx+8,hy+4,'H',2)}
 else if(Hs=='four'){line(hrx-2,top+1,hrx+3,top-9,'H',2);line(hrx-4,top,hrx-3,top-6,'H',2)}
 else if(Hs=='antlers'){line(hrx-2,top+1,hrx+1,top-10,'H',2);line(hrx,top-4,hrx+5,top-7,'H',2);line(hrx+1,top-8,hrx+6,top-10,'H',2)}
 else{line(hrx,hy-2,hrx+7,hy-4,'H',2);line(hrx+7,hy-4,hrx+9,top-5,'H',2)}
 const Ey=pick([2,2,3,1,4]),eo=Math.max(1,Math.round(hrx*.45));
 if(Ey==1){for(let k=0;k<2;k++)for(let b=0;b<3;b++)sym(k,hy-2+b,'E');sym(2,hy-1,'E');sym(0,hy-1,'K')}
 else{for(let a=0;a<2;a++)for(let b=0;b<2;b++)sym(eo+a,hy-2+b,'E');sym(eo,hy-1,'K');if(Ey==3){set(21,top+2,'E');set(22,top+2,'E');set(21,top+3,'E');set(22,top+3,'E')}if(Ey==4){sym(eo+1,hy+2,'E');sym(eo+1,hy+3,'E')}}
 const Ms=pick(['fangs','grin','maw']),y0=hy+hry-3;
 if(Ms=='fangs'){for(let k=0;k<hrx-2;k++)sym(k,y0,'K');sym(1,y0+1,'W');sym(hrx-3,y0+1,'W')}
 else if(Ms=='grin'){for(let k=0;k<hrx-1;k++){sym(k,y0,'K');if(k%2==0)sym(k,y0+1,'W')}}
 else{for(let y=y0;y<y0+3;y++)for(let k=0;k<hrx-3;k++)sym(k,y,'K');for(let k=0;k<hrx-3;k+=2)sym(k,y0,'W')}
 const Cr=pick(['none','crown','halo','flame']);
 if(Cr=='crown'){for(let k=0;k<hrx-1;k++)sym(k,top-1,'G');for(const k of[1,3,5])if(k<hrx-1){sym(k,top-2,'G');sym(k,top-3,'G')}}
 else if(Cr=='halo')fill((dx,y)=>{const v=(dx/9)**2+((y-(top-6))/2.2)**2;return v<=1&&v>.45},'G');
 else if(Cr=='flame'){for(let k=0;k<hrx;k++)for(let s=0;s<3+((k*7)%4);s++)sym(k,top-s,'A')}
 sym(0,tcy-2,'A');sym(0,tcy-1,'A');sym(0,tcy,'A');sym(1,tcy-1,'A');
 const c2=cell.map(r=>r.slice());
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(cell[y][x]=='B'){if(y==0||!cell[y-1][x])c2[y][x]='L';else if(y+1>=GH||!cell[y+1][x])c2[y][x]='D';else if(y>tcy+2&&(x+y)%2==0)c2[y][x]='D';else if(R()<.05)c2[y][x]='D'}
 const c=document.createElement('canvas');c.width=GW+4;c.height=GH+4;const x=c.getContext('2d',{willReadFrequently:true});
 for(let y=0;y<GH;y++)for(let X=0;X<GW;X++){const k=c2[y][X];if(k){x.fillStyle=C[k];x.fillRect(X+2,y+2,1,1)}}
 return{spr:polish(c,[10,6,16],false),acc:C.A,col:C.B}}
const MECH=['ring','spiral','aim','charge','summon','blink','slam','pools','homing','shield','laser','orbit','pull','trail'];
const MN={rain:'Meteor rain',wall:'Bullet wall',freeze:'Frost nova',dark:'Lights out',quake:'Shockwaves',curse:'Reversed controls',fury:'Fury',ring:'Fire ring',spiral:'Spiral storm',aim:'Shotgun',charge:'Charge',summon:'Summons',blink:'Blink',slam:'Slam',pools:'Fire pools',homing:'Seekers',shield:'Shield',laser:'Laser',orbit:'Orbiters',pull:'Gravity',trail:'Poison trail'};
// ---------- dark lord sprites (black silhouettes, pale horns, glowing eyes) ----------
const DBP=(ac,eg)=>pl({wg:['#4a5a2a','#7a8a4a','#2a3418'],R:['#c4261e','#ff5a3a','#7a1010'],b:['#1b1720','#2e2836','#0c0a10'],bn:['#9a8f78','#d6cbb0','#5a5040'],ac:ac,eg:[eg],gl:['#ffffff']});
const DARK={
1:()=>pxArt(46,54,DBP(['#ff7a2a','#ffd24a','#a8300a'],'#ffd24a'),A=>{ // Balan, King of Ashes: ram horns, ember crown, cracked robe
 A.poly([[23,20],[10,23],[3,52],[23,52]],'b',1);A.ell(10,25,7,5,'b',1);A.poly([[5,22],[3,16],[9,21]],'bn',1);
 A.line(8,27,4,42,'b',1,3);A.poly([[2,41],[3,47],[6,42]],'bn',1);
 A.ell(22.5,14,7,8,'b');A.line(16,9,9,5,'bn',1,2);A.line(9,5,5,10,'bn',1,2);A.line(5,10,7,17,'bn',1,2);
 for(const[x,h]of[[17,5],[20,8],[23,10],[26,8],[29,5]])A.poly([[x-1,6],[x+1,6-h],[x+3,6]],'ac');
 A.rect(18,13,3,2,'eg',1);A.rect(20,19,6,2,'K');for(const x of[20,22,24])A.pt(x,20,'W');
 A.line(23,26,23,48,'ac');A.line(23,33,16,38,'ac');A.line(23,38,29,43,'ac');A.line(18,26,15,30,'ac');A.ell(22.5,30,2,2,'gl')}),
2:()=>pxArt(46,54,DBP(['#ff2a3a','#ff7a7a','#8a0a1a'],'#ff4a4a'),A=>{ // Azazel: goat skull, spiral horns, pentagram brow
 A.poly([[2,20],[0,40],[8,50],[12,34],[14,22]],'b',1);A.poly([[23,20],[12,24],[8,52],[23,52]],'b',1);
 A.ell(22.5,14,6.5,8.5,'b');A.poly([[17,20],[22.5,30],[28,20]],'b');A.rect(20,24,6,2,'bn');
 A.line(17,9,9,3,'bn',1,2);A.line(9,3,5,0,'bn',1,2);A.line(5,0,2,5,'bn',1,2);A.line(2,5,4,10,'bn',1,2);A.line(4,10,7,9,'bn',1);
 A.poly([[15,14],[11,10],[17,12]],'b',1);
 A.rect(18,13,3,2,'eg',1);A.pt(22,8,'ac');A.pt(21,9,'ac');A.pt(24,9,'ac');A.pt(20,11,'ac');A.pt(25,11,'ac');A.pt(22,12,'ac');A.line(18,25,21,30,'W');
 A.line(8,30,5,44,'b',1,3);for(let i=0;i<3;i++)A.line(4+i*2,44,3+i*2,49,'bn',1);
 A.poly([[23,32],[19,42],[27,42]],'ac');A.poly([[23,36],[21,40],[25,40]],'b')}),
3:()=>pxArt(46,54,DBP(['#5ad6ff','#c8f4ff','#1a6a8a'],'#aef4ff'),A=>{ // Amduscias: horse skull, single spiral horn, frost mane
 A.poly([[23,24],[11,26],[7,52],[23,52]],'b',1);A.ell(10,28,6,4,'b',1);A.line(9,31,6,44,'b',1,3);
 A.poly([[17,10],[19,24],[26,24],[28,10]],'b');A.ell(22.5,12,6,7,'b');A.poly([[18,22],[23,32],[28,22]],'bn');A.rect(20,26,5,2,'K');
 for(let y=0;y<6;y++)A.line(22+(y%2),10-y*2,23-(y%2),8-y*2,'bn',1,2);A.poly([[21,0],[24,0],[22.5,-6]],'bn');
 for(let i=0;i<7;i++)A.poly([[26+i,8+i*3],[32+i*.7,12+i*3],[27+i,12+i*3]],'ac');for(let i=0;i<7;i++)A.poly([[19-i,8+i*3],[13-i*.7,12+i*3],[18-i,12+i*3]],'ac');
 A.poly([[15,8],[14,2],[18,6]],'b',1);A.rect(18,11,3,2,'eg',1);A.pt(19,12,'gl',1)}),
4:()=>pxArt(46,54,DBP(['#6aff3a','#c0ff8a','#2a7a10'],'#c8ff4a'),A=>{ // Aguares: crocodile skull, hunched, swamp
 A.poly([[23,24],[8,28],[3,52],[23,52]],'b',1);A.ell(9,29,7,5,'b',1);A.line(7,32,3,46,'b',1,3);A.poly([[2,45],[3,50],[6,46]],'bn',1);
 for(let i=0;i<5;i++)A.poly([[23-8+i*3,22],[23-6+i*3,17],[23-4+i*3,22]],'ac');
 A.ell(22.5,14,8,6,'b');A.rect(17,16,12,12,'b');A.rect(18,26,10,5,'b');
 for(let x=18;x<28;x+=2){A.poly([[x,26],[x+1,30],[x+2,26]],'bn')}
 A.ell(15,9,3,3,'b',1);A.rect(14,8,3,3,'eg',1);A.pt(15,9,'K',1);A.poly([[20,14],[22.5,13],[25,14]],'b');A.pt(21,15,'K');A.pt(24,15,'K');
 A.line(23,34,23,50,'ac');A.line(23,40,17,44,'ac')}),
5:()=>pxArt(46,54,DBP(['#ff4ad0','#ff9ae8','#8a1a70'],'#ff6adf'),A=>{ // Asmodee: elegant thin lord, bat wings, crown, three eyes
 A.poly([[18,20],[1,6],[0,24],[3,36],[8,32],[10,44],[15,34],[18,38]],'b',1);A.line(18,20,2,8,'ac',1);A.line(17,28,3,26,'ac',1);A.line(16,34,8,34,'ac',1);
 A.poly([[23,22],[15,24],[12,52],[23,52]],'b',1);A.ell(22.5,14,6,8,'b');A.poly([[18,19],[22.5,28],[27,19]],'b');
 for(let i=0;i<6;i++)A.poly([[15+i*3,6],[16+i*3,0+(i%2)*2],[17+i*3,6]],'ac');A.line(16,8,11,2,'bn',1,2);A.line(11,2,9,-1,'bn',1);
 A.rect(18,13,3,2,'eg',1);A.rect(21,9,2,2,'eg');A.line(14,27,10,40,'b',1,2);for(let i=0;i<3;i++)A.line(8+i*2,40,7+i*2,46,'bn',1);
 A.line(22,28,22,46,'ac');A.ell(22.5,29,2.5,2.5,'ac');A.pt(22,29,'gl');A.pt(23,29,'gl')}),
6:()=>pxArt(46,54,DBP(['#ffffff','#e8f4ff','#9aa8b8'],'#ffffff'),A=>{ // Abigor: spiked war-marshal with horned helm and war banner
 A.poly([[23,20],[8,23],[4,52],[23,52]],'b',1);A.ell(8,24,7,5,'b',1);for(const y of[18,22])A.poly([[3,y+5],[0,y-3],[7,y+2]],'ac',1);
 A.rect(14,34,18,3,'ac');A.rect(21,34,4,5,'bn');A.line(7,28,4,42,'b',1,3);A.rect(2,40,5,5,'b');
 A.ell(22.5,13,6.5,7.5,'b');A.rect(16,16,14,3,'K');A.rect(17,17,12,1,'eg');A.poly([[16,6],[11,-2],[19,4]],'bn',1);A.poly([[22,6],[22.5,-6],[23,6]],'ac');
 A.rect(40,2,1,50,'bn');A.poly([[41,4],[46,8],[41,14]],'ac');A.poly([[39,2],[41,-1],[43,2]],'ac')}),
7:()=>pxArt(46,54,DBP(['#ff8a1a','#ffd04a','#a02a00'],'#ffb02e'),A=>{ // Moloch: bull skull, furnace belly, hulking arms
 A.rect(13,44,8,10,'b',1);A.ell(22.5,32,13,13,'b');A.ell(6,28,6,9,'b',1);A.ell(6,40,5,5,'b',1);for(let i=0;i<3;i++)A.poly([[1+i*3,43],[2+i*3,50],[4+i*3,43]],'bn',1);
 A.rect(14,26,18,14,'K');A.rect(15,27,16,12,'ac');for(let x=16;x<30;x+=3)A.rect(x,27,1,12,'K');A.rect(17,30,12,6,'ac');A.ell(22.5,33,4,3,'gl');
 A.ell(22.5,13,8,8,'b');A.poly([[19,19],[22.5,26],[26,19]],'bn');A.rect(20,22,5,2,'K');
 A.line(15,10,8,8,'bn',1,3);A.line(8,8,4,2,'bn',1,3);A.line(4,2,5,-3,'bn',1,2);
 A.rect(17,11,3,2,'eg',1);A.poly([[21,15],[22.5,18],[24,15]],'ac')}),
8:()=>pxArt(46,54,DBP(['#e8e8ff','#ffffff','#7a7aa8'],'#ffffff'),A=>{ // Belial: gaunt shadow with endless arms and claws
 for(let i=0;i<5;i++){const x=4+i*4;A.line(23-x/2,24,x-6,50+(i%2)*3,'b',1,2)}
 A.poly([[23,18],[15,24],[17,48],[23,50]],'b',1);A.line(15,22,5,36,'b',1,2);A.line(5,36,3,50,'b',1,2);A.line(11,24,2,32,'b',1,2);A.line(2,32,0,46,'b',1,2);
 for(let i=0;i<4;i++)A.line(2+i,50,1+i*1.5,53,'bn',1);
 A.ell(22.5,12,5.5,7.5,'b');A.poly([[17,6],[13,-3],[19,4]],'b',1);A.poly([[17,16],[22.5,24],[28,16]],'b');
 A.rect(18,11,3,2,'eg',1);A.pt(19,12,'W',1);A.rect(20,18,6,1,'K');for(let i=0;i<8;i++)A.pt(33+((i*5)%6),6+i*3,'ac')}),
9:()=>pxArt(46,54,DBP(['#9aff3a','#e0ff8a','#4a8a10'],'#ff4a3a'),A=>{ // Beelzebub: bloated fly lord with veined wings and mandibles
 A.poly([[18,20],[2,2],[0,20],[4,34],[16,30]],'wg',1);A.line(18,20,2,4,'K',1);A.line(17,24,1,18,'K',1);A.line(15,28,4,32,'K',1);
 for(const k of[16,20,24])A.line(23-k/2,40,3+k/5,52,'b',1,2);
 A.ell(22.5,36,12,14,'b');A.ell(22.5,40,8,8,'b');for(let y=30;y<48;y+=4)A.line(14,y,31,y,'ac');
 A.ell(22.5,16,9,8,'b');A.ell(14,13,5,5,'R',1);for(const[x,y]of[[13,11],[15,13],[12,14],[16,10]])A.pt(x,y,'eg',1);
 A.poly([[19,21],[17,28],[22,25]],'bn',1);A.line(15,6,10,0,'bn',1,2);A.line(30,6,35,0,'bn',1,2);A.rect(21,22,4,2,'K')}),
};
const DOL={1:'255,122,42',2:'255,42,58',3:'90,214,255',4:'106,255,58',5:'255,74,208',6:'220,230,255',7:'255,138,26',8:'200,200,255',9:'154,255,58'};
const BD={};
function devilSpr(){return pxArt(46,54,pl({r:['#c4261e','#ec5a3c','#7a1010'],wing:['#4a0d1c','#6b1630','#2a0610'],G:['#ffbf3f','#ffe27a','#b07a1a'],iron:['#9aa7b3','#cfd8dc','#66737f'],E:['#ffe14a'],hoof:['#2a1418','#4a2a30','#140808'],gt:['#5a1010']}),A=>{
 A.poly([[21,22],[7,8],[1,6],[3,20],[1,30],[7,34],[10,42],[15,36],[19,40]],'wing',1);A.line(21,22,3,8,'hoof',1,1);A.line(19,28,4,22,'hoof',1,1);A.line(18,34,8,34,'hoof',1,1);
 A.rect(14,42,7,8,'r',1);A.rect(13,50,8,3,'hoof',1);A.pt(14,50,'hoof',1);
 A.ell(23,34,10,11,'r',1);A.ell(23,36,6,7,'r',1);A.rect(19,30,2,1,'hoof',1);A.rect(19,34,3,1,'hoof',1);A.rect(20,38,3,1,'hoof',1);
 A.ell(11,31,5,8,'r',1);A.ell(9,40,4,5,'r',1);A.rect(6,43,4,4,'r',1);
 A.ell(23,15,9,8,'r',1);A.ell(23,24,7,3,'r',1);
 A.poly([[15,9],[12,3],[9,-1],[8,3],[10,8]],'bone',1);A.line(15,9,10,4,'bone',1,2);A.line(10,4,8,1,'bone',1,1);A.pt(8,1,'bone',1);
 A.rect(16,4,2,3,'G',1);A.rect(19,2,2,5,'G',1);A.rect(22,1,2,6,'G',0);A.rect(23,1,0,0,'G');A.rect(16,7,14,2,'G');
 A.rect(15,13,4,2,'E',1);A.pt(17,14,'K',1);A.rect(14,11,6,1,'hoof',1);
 A.rect(18,20,10,2,'K');A.pt(19,20,'W');A.pt(22,20,'W');A.pt(25,20,'W');A.pt(27,20,'W');A.poly([[20,22],[26,22],[23,28]],'gt');
 A.line(39,16,39,52,'iron',0,2);A.line(35,16,35,9,'iron',0,2);A.line(43,16,43,9,'iron',0,2);A.line(39,15,39,6,'iron',0,2);A.rect(35,14,10,2,'iron');A.pt(40,5,'iron');
 A.ell(37,34,4,4,'r',0)}
 ,'20,5,5')}
const BOSSES=[
 {name:'Balan, King of Ashes',gim:'brazier',mech:['charge','slam'],spd:1.05},
 {name:'Azazel, the Scapegoat',gim:'scape',mech:['spiral','pools','rain'],spd:.95,keep:1},
 {name:'Amduscias, the Unicorn Lord',gim:'stun',mech:['freeze','laser','charge','orbit'],spd:.9,keep:1},
 {name:'Aguares, Duke of the Crocodile',gim:'egg',mech:['summon','wall','shield'],spd:.9},
 {name:'Asmodee, Prince of Lust',gim:'heart',mech:['pull','trail','homing'],spd:.8},
 {name:'Abigor, Grand Marshal',gim:'banner',mech:['blink','aim','dark'],spd:1.1},
 {name:'Moloch, the Furnace',gim:'molten',mech:['ring','quake','slam','charge'],spd:.95},
 {name:'Belial, the Lawless',gim:'feed',mech:['curse','homing','pull','blink'],spd:.9,keep:1},
 {name:'Beelzebub, Lord of Flies',gim:'flies',mech:['fury','charge','summon','aim'],spd:1},
 {name:'THE DEVIL',gim:'devil',mech:['aim','ring','pools','summon'],spd:.95,keep:1,dev:1}];
function bossDef(n){n=Math.max(1,Math.min(10,n));if(BD[n])return BD[n];const B=BOSSES[n-1],dv=!!B.dev,a=dv?{spr:devilSpr(),acc:'#ff3a1a',col:'#c4261e'}:(DARK[n]?(OLV=DOL[n],(()=>{try{return{spr:DARK[n](),acc:DAC[n],col:'#1b1720'}}finally{OLV=null}})()):genBoss(n));
 return BD[n]={n,gim:B.gim,name:B.name,mech:B.mech.slice(),keep:!!B.keep,spd:B.spd,cds:1-.03*n,spr:a.spr,acc:a.acc,col:a.col,dev:dv}}
// ---------- maps ----------
const BIOMES=[{n:'Mossy Crypt',h:130,s:22,l:20,ah:100,haz:''},{n:'Hellstone Caverns',h:5,s:45,l:17,ah:15,haz:'lava'},{n:'Frozen Abyss',h:200,s:40,l:24,ah:185,haz:'ice'},{n:'Bone Desert',h:40,s:35,l:30,ah:50,haz:''},{n:'Toxic Swamp',h:95,s:40,l:16,ah:80,haz:'mud'},{n:'Obsidian Keep',h:265,s:28,l:15,ah:280,haz:''},{n:'Magma Fields',h:20,s:55,l:15,ah:35,haz:'lava'},{n:'Void Rift',h:245,s:45,l:11,ah:230,haz:'grav'},{n:'Rotten Wood',h:70,s:30,l:18,ah:45,haz:'mud'},{n:'Crystal Caves',h:185,s:35,l:19,ah:320,haz:'ice'},{n:'Blood Sea',h:350,s:50,l:15,ah:355,haz:'grav'},{n:'Clockwork Hell',h:30,s:20,l:22,ah:42,haz:''},{n:'Throne of Hell',h:0,s:60,l:11,ah:20,haz:'lava'}];
const ROM=['','II','III','IV','V','VI','VII','VIII','IX'];
const DECOR=[['..m..','.mmm.','mmmmm'],['a.a','.a.','aaa'],['w..w','wwww','w..w'],['d.d.d','ddddd']];
function setMap(m,bd){curMap=m;const b=bd||(m==9?BIOMES[12]:BIOMES[m%12]),cyc=bd?0:Math.floor(m/12),h=(b.h+cyc*29)%360,s=b.s,l=b.l,rr=mul(bd?Math.floor(Math.random()*1e9):m*911+5),hs=(a,x,y)=>`hsl(${a} ${x}% ${y}%)`;
 const fl=[hs(h,s,l),hs(h,s,l-3),hs(h,s,l+4),hs(h,s,l+8)],wl=[hs(h,Math.max(0,s-6),l+13),hs(h,Math.max(0,s-6),l+5)],acc=hs((b.ah+cyc*29)%360,85,62);
 MAP={m,n:b.n+(cyc?' '+ROM[cyc]:''),haz:b.haz,acc,void:hs(h,s,Math.max(3,l-9)),mud:[],wells:[],art:[],str:[],portal:null,mudc:[hs(h,s+10,l-6),hs(h,s+10,l-2)]};
 R=bd?bd.R:(800+((m*37)%5)*50)*3;
 if(b.haz=='mud')for(let i=0;i<22;i++){const a=rr()*TAU,q=rr()*R*.7;MAP.mud.push({x:Math.cos(a)*q,y:Math.sin(a)*q,r:Math.round((50+rr()*45)/PIX)*PIX})}
 if(b.haz=='grav')for(let i=0;i<4;i++){const a=rr()*TAU,q=400+rr()*(R-900);MAP.wells.push({x:Math.cos(a)*q,y:Math.sin(a)*q})}
 for(let i=0;i<(bd?0:9);i++){const a=rr()*TAU,q=300+rr()*(R-500);let id=RK[Math.floor(rr()*RK.length)];if(id=='chip'&&rr()<.6)id=RK[Math.floor(rr()*(RK.length-1))];MAP.art.push({x:Math.cos(a)*q,y:Math.sin(a)*q,t:id,got:0})}
 MAP.tiles=[0,1,2,3].map(v=>mk(8,8,x=>{x.fillStyle=fl[0];x.fillRect(0,0,8,8);for(let q=0;q<[2,5,8,6][v];q++){x.fillStyle=fl[1+Math.floor(rr()*3)];x.fillRect(Math.floor(rr()*8),Math.floor(rr()*8),1+(rr()<.3?1:0),1)}
  if(b.haz=='ice'&&v>0){x.fillStyle='#ffffff55';x.fillRect(2,2,2,1);x.fillRect(3,3,1,1)}if(v==3){x.fillStyle=fl[1];x.fillRect(1,3,3,1);x.fillRect(3,4,2,1);x.fillRect(4,5,1,2)}}));
 MAP.wall=[0,1].map(v=>mk(8,8,x=>{x.fillStyle=wl[0];x.fillRect(0,0,8,8);x.fillStyle=wl[1];x.fillRect(0,0,8,1);x.fillRect(0,4,8,1);x.fillRect(v?2:6,1,1,3);x.fillRect(v?6:2,5,1,3)}));
 MAP.decor=DECOR.map(r=>mapSpr(r,{m:fl[2],a:acc,w:hs(h,15,72),d:hs(h,s,l+14)}));
 MAP.ss={tower:mapSpr(SPT,{s:wl[0],t:wl[1],k:hs(h,s,Math.max(3,l-8)),a:acc}),shrine:mapSpr(SPS,{s:wl[0],t:wl[1],o:'#7dffb0',O:'#eaffef'}),altar:mapSpr(SPA,{s:wl[0],t:wl[1],a:'#ff9a3c'})};
 if(bd){for(let i=0;i<4;i++){const a=i*TAU/4+.78;MAP.str.push({t:'tower',x:Math.cos(a)*230,y:Math.sin(a)*230})}}
 else{for(let i=0;i<6;i++){const a=rr()*TAU,q=350+rr()*(R-700),cx=Math.cos(a)*q,cy=Math.sin(a)*q,n=2+Math.floor(rr()*3);for(let j=0;j<n;j++)MAP.str.push({t:'tower',x:cx+(rr()-.5)*170,y:cy+(rr()-.5)*170})}
  for(const t of['shrine','shrine','altar','altar']){const a=rr()*TAU,q=500+rr()*(R-800);MAP.str.push({t,x:Math.cos(a)*q,y:Math.sin(a)*q,u:0})}
  if(rr()<.85){const a=rr()*TAU,q=500+rr()*800;MAP.portal={x:Math.cos(a)*q,y:Math.sin(a)*q,on:1}}}
 P.x=0;P.y=0;P.vx=P.vy=0;E=[];S=[];Zn=[];B=[];mapFade=1.2;hz=2}
// ---------- game data ----------
const TR={fire:{n:'Fire Edge',c:'#ff7a2f'},frost:{n:'Frost Edge',c:'#6fd6ff'},great:{n:'Great Blade',c:'#b388ff'},storm:{n:'Storm Edge',c:'#fff25a'}};
const TRK=Object.keys(TR);
function wstat(){const e=P.edge,on=k=>e[k]>0?1:0,gt=on('great'),f=on('fire'),r=on('frost'),s=on('storm'),act=TRK.filter(on);return{dmg:12*(1+.6*gt+.2*f+.15*r+.2*s),len:52+16*gt+4*(f+r+s),spd:4.5*(1+.35*s+.05*f-.08*gt),c:act.length?TR[act.includes(P.last)?P.last:act[act.length-1]].c:'#cfd8dc'}}
const STORY={
1:{t:'Another warden comes to feed my embers.',l:'The bell... it was never mine to keep.',m:'SHARD 1: A BELL RINGS AT DAWN IN EMBERFALL. WREN, YOUR DAUGHTER, IS WAITING BY THE SHRINE.'},
2:{t:'Every village needs a scapegoat. Tonight it is you.',l:'Even the blamed one... remembers warmth.',m:'SHARD 2: BREAD RISING IN YOUR MOTHER\'S OVEN. THE WINTER IS ALREADY EATING THE GRAIN.'},
3:{t:'Cold is mercy. Stop fighting it.',l:'Let the snow... fall soft.',m:'SHARD 3: THE FIRST SNOW, CHILDREN LAUGHING IN THE SQUARE. KEEP GOING.'},
4:{t:'The river took your village. I merely collect the bones.',l:'The water... forgives.',m:'SHARD 4: YOUR FATHER TEACHING YOU TO SWING AN AXE BESIDE THE RIVER.'},
5:{t:'You miss them, don\'t you? Let me love that pain.',l:'Love... was the only thing I could not take.',m:'SHARD 5: THE WEDDING DANCE, LANTERNS OVERHEAD. YOUR WIFE ILSE LAUGHING.'},
6:{t:'The Oath of the Axe is dust. Kneel, warden.',l:'An oath... outlives its keeper.',m:'SHARD 6: THE FORGE AND THE WARDEN\'S OATH. PROTECT EMBERFALL, WHATEVER THE COST.'},
7:{t:'I will melt every axe your people ever forged.',l:'Cooled... at last.',m:'SHARD 7: HARVEST LANTERNS GLOWING ALONG THE ROAD HOME.'},
8:{t:'I promised the village anything. They believed me.',l:'The last lie... was to myself.',m:'SHARD 8: WREN SINGING YOU THE LULLABY BEFORE YOU LEFT. SHE IS NINE.'},
9:{t:'Your hearth is cold. Your daughter is hungry. Buzz.',l:'Only... a quiet buzzing. And then nothing.',m:'SHARD 9: WREN\'S HAND IN YOURS. ONE SHARD LEFT. THE DEVIL WAITS ON HIS THRONE.'},
10:{t:'I was the first dark. You are only the last light.',l:'Then... let there be dawn.',m:''}};
const SEEN={};
const TYPES=[
 {n:'Abraxas',t:'Serpent-Legged Rooster',k:'imp',hp:20,s:70,d:8,r:13,c:'#d9433a'},{n:'Andras',t:'Rider of the Black Wolf',k:'hound',hp:18,s:135,d:7,r:11,c:'#e07a2a'},{n:'Behemoth',t:'Demon of Gluttony',k:'behemoth',hp:90,s:52,d:18,r:22,c:'#8a4b3a'},
 {n:'Alastor',t:'The Executioner',k:'fiend',hp:38,s:65,d:10,r:14,c:'#9b4fd1',shoot:1},{n:'Alocer',t:'Lion-Faced Rider',k:'bull',hp:60,s:70,d:18,r:17,c:'#a63232',charge:1},{n:'Bael',t:'Three-Headed King',k:'brood',hp:70,s:70,d:12,r:19,c:'#2f9f8f',split:1},
 {n:'Astaroth',t:'The Fallen Angel',k:'wraith',hp:55,s:95,d:14,r:14,c:'#7a62b0',ghost:1},{n:'Barbatos',t:'The Huntsman',k:'knight',hp:160,s:68,d:22,r:18,c:'#7b8a98'},{n:'Amon',t:'Owl-Headed Wolf',k:'garg',hp:80,s:105,d:16,r:15,c:'#5d6f86',charge:1},{n:'Adramelech',t:'Chancellor of Hell',k:'lich',hp:100,s:60,d:14,r:16,c:'#e8e2d0',shoot:1}];
// ---------- story and relics ----------
const ACTS=[
 {t:'ACT I: THE ASHEN GATE',p:['The sun died on the night the Rift tore open above Emberfall.','Demons poured out and carried the Sunstone away from the village shrine. Without it the winter will never end, and by spring nobody in Emberfall will be alive.','You are Brannoch, the last axe-warden. Follow the Rift down through ten realms. Every Warden carries a shard of the Sunstone. Take every shard back, and at the bottom, face the Devil who started it all.']},
 {t:'ACT II: THE DROWNED HALLS',p:['Two shards hum in your satchel. Each one holds a memory of home: bread rising, bells ringing, children laughing in the square.','The Rift floods the halls below. The Wardens here are older and crueler. They remember the day the demons first fell.']},
 {t:'ACT III: THE BONE CROWN WASTES',p:['Four shards. The Devil knows you are coming, and the demons have started to speak your name.','The relics you find down here belonged to your neighbours, lost when the Rift swallowed their homes. Hold on to them. They are all that is left of Emberfall in this place.']},
 {t:'ACT IV: THE VOID STAIR',p:['Six shards. The Sunstone is almost whole again, and its light hurts the dark. The dark hits back.','The stair has no top and no bottom. Keep falling. Keep swinging.']},
 {t:'ACT V: THE LAST GATES',p:['Eight shards. You can feel the Sunstone calling from far below, a warm weight in the cold.','Two realms left. One more Warden at every gate, and then the Devil himself. For Emberfall.']},
 {t:'ACT VI: THE THRONE OF HELL',p:['Nine shards. The air burns. Every wall here is made of screaming faces, and every face knows your name.','He waits on the throne at the end of the hall. The Devil. The last shard is his. Take it, and go home.']}];
const ENDING=['The Devil falls. His crown cracks and the last shard rolls to your feet.','You press the ten shards together. The Sunstone blazes, and every realm of the Abyss goes quiet.','Far above, dawn breaks over Emberfall for the first time in a thousand days. Somebody is ringing the shrine bell. You are going home.'];
const EMBER=[
 ['Stay close to the light, Brannoch.','The gate remembers every warden who tried.','Smell that? Smoke and old wheat. Home.','Keep the shards warm.','One realm at a time.'],
 ['The water is cold but your axes are warm.','I hear bells in the deep.','These halls were a temple once.','The Wardens grow bolder. So do you.','Do not look down.'],
 ['Bones everywhere. Keep moving.','Something here smells like Emberfall.','The Devil is watching.','Every shard makes me brighter.','Rest later. Swing now.'],
 ['The stair hums with the Sunstone.','Even the void flinches from you.','Almost half the dark is gone.','Do not trust the stars down here.','Keep falling forward.'],
 ['I can feel the throne from here.','You came so far, Brannoch.','Home is near. I can taste it.','Nearly there. Nearly there.','For Emberfall.']];
const RELICS={
 lantern:{n:"Thessa's Lantern",lore:'She lit it every dusk so the fishers could find home.',fx:'+30 gem pull range',f:()=>P.mag+=30,rows:['..GG..','.G..G.','GGGGGG','GYWWYG','GYWWYG','GYYYYG','GGGGGG'],pal:{G:'#8a8f9a',Y:'#ffbf3f',W:'#fff6c0'}},
 sickle:{n:'Harvest Sickle',lore:'Dull from forty summers of wheat.',fx:'+4% damage',f:()=>P.pow+=.04,rows:['.SSSS.','S....S','S.....','..B...','...B..','....B.'],pal:{S:'#cfd8dc',B:'#8d5a32'}},
 ring:{n:"Baker's Ring",lore:'Still warm, somehow.',fx:'+6 max health',f:()=>{P.max+=6;P.hp+=6},rows:['..RR..','.GGGG.','G....G','G....G','.G..G.','..GG..'],pal:{G:'#ffbf3f',R:'#e8544a'}},
 sword:{n:"Pip's Wooden Sword",lore:'Carved by a boy who wanted to be a warden.',fx:'+3% spin speed',f:()=>P.spin+=.03,rows:['..S..','..S..','..S..','..S..','BBBBB','..B..','..B..'],pal:{S:'#e0c9a0',B:'#8d5a32'}},
 bell:{n:'Shrine Bell',lore:'It rang the night the Sunstone was taken.',fx:'Dash recharges faster',f:()=>P.dcd=Math.max(.9,P.dcd-.06),rows:['..YY..','.YYYY.','.YYYY.','YYYYYY','YYYYYY','..KK..'],pal:{Y:'#ffbf3f',K:'#555c6a'}},
 boot:{n:"Fisher's Boots",lore:'Salt-stained and sturdy.',fx:'+3% move speed',f:()=>P.spd+=6,rows:['.BB...','.BB...','.BB...','.BBBBB','BBBBBB','BBBBBB'],pal:{B:'#8d5a32'}},
 specs:{n:"Elder's Spectacles",lore:'Maren read every old tale through these.',fx:'+5% XP from gems',f:()=>P.xpm+=.05,rows:['.CCC.CCC.','C...C...C','C...C...C','.CCC.CCC.'],pal:{C:'#cfd8dc'}},
 whet:{n:"Gorun's Whetstone",lore:'He sharpened your first axe on it.',fx:'+3% reach',f:()=>P.reach+=.03,rows:['.GGGGG.','GWGGGGG','GGGGGGD','.DDDDD.'],pal:{G:'#9aa2ad',W:'#e0e6ee',D:'#6a7280'}},
 ribbon:{n:'Wedding Ribbon',lore:'Red silk, tied to a branch in the square.',fx:'+0.3 health per second',f:()=>P.regen+=.3,rows:['.RR.RR.','RRRRRRR','.RRRRR.','..R.R..','.R...R.'],pal:{R:'#e8544a'}},
 hearth:{n:'Cracked Hearthstone',lore:'From the hearth every family shared.',fx:'Heals 40 now',f:()=>P.hp=Math.min(P.max,P.hp+40),rows:['.OOOO.','OOWOOO','OOOKOO','OOKOOO','.OOOO.'],pal:{O:'#ff9a3c',W:'#ffe0a0',K:'#7a3a10'}},
 whistle:{n:'Tin Whistle',lore:'It plays the song the village sang at dawn.',fx:'Take 1% less damage',f:()=>P.armor=Math.max(.6,P.armor*.99),rows:['SSSSSS.','SKKSSSS','SSSSSS.','..S....'],pal:{S:'#b8c2cc',K:'#555c6a'}},
 chip:{n:'Sunstone Chip',lore:'A sliver. It hums when you are brave.',fx:'A random axe edge for 40s',f:()=>{const k=TRK[Math.floor(Math.random()*TRK.length)];P.edge[k]=Math.min(60,P.edge[k]+40);P.last=k},rows:['..Y..','.YWY.','YWWWY','.YWY.','..Y..'],pal:{Y:'#ffd24a',W:'#fff6c0'}}};
const RK=Object.keys(RELICS),RSP={};for(const k of RK)RSP[k]=mapSpr(RELICS[k].rows,RELICS[k].pal);
function takeRelic(id){P.relics[id]=(P.relics[id]||0)+1;const r=RELICS[id];r.f();msgL=[r.n.toUpperCase(),r.lore.toUpperCase(),r.fx.toUpperCase()];msgT=4.5;buzz(40);sfx('relic');burst(P.x,P.y,'#ffd24a',20)}
function wrapL(s,n){const out=[];let line='';for(const w of s.split(' ')){if((line+' '+w).trim().length>n){out.push(line);line=w}else line=(line+' '+w).trim()}if(line)out.push(line);return out}
function checkStory(){if(storyQ!==null){const a=ACTS[storyQ];storyQ=null;state='story';show('<h1>'+a.t+'</h1>'+a.p.map(x=>'<p>'+x+'</p>').join(''));btn('Continue',()=>resume())}}
function go(cp){startRun(cp);resume();checkStory()}
// ---------- enemy quips ----------
const QUIPS={imp:['Mortal, you are doomed','Your soul is forfeit','Sweet, sweet damnation','I taste your fear','Hell hungers, mortal','Worm! You are mine!','Sign the pact, fool'],
hound:['Run, mortal, run','The pack hunts you','We scent your soul','Hell unleashes us','Flesh for the hunt','No prey escapes us','Your blood calls us'],
behemoth:['Perish, insect!','Hell walks with me','Kneel, worm','I crush the living','The abyss stirs','Bow before the deep','Be ground to ash'],
fiend:['Burn, mortal!','Embrace the flame','Hellfire consumes you','Scream in the fire','Ashes to ashes','The fire is hungry','Cursed be thy name'],
bull:['Gored by hell','Bleed for the king','Trampled into ash','Your bones will break','Hell charges you','Horns of the damned','Blood! Blood! Blood!'],
brood:['We are legion','Our hunger is endless','Many mouths, one curse','Join us in the dark','We multiply in pain','The swarm remembers','Devoured... all of you'],
wraith:['Your death whispers','Cold hands await you','The grave knows you','I see your end','Fear feeds me','The veil is thin','You shall join us'],
knight:['For the Dark King!','Kneel or perish','Hell demands blood','Your oath is ash','Damned be your axes','Serve or die, warden','The abyss commands'],
garg:['I watch from the dark','Judgment falls, mortal','Stone remembers sin','Fall, mortal... fall','No light shall save you','Cursed to hunt you','Night eternal'],
lich:['Death is a doorway','Rise, children of ash','Your bones are mine','Join the damned','The grave hungers','Your soul, my fuel','Eternity in torment'],
devil:['I was old before your sun','Your light is a candle, worm','Every realm is mine','Kneel, last warden','I never lose, mortal','You cannot kill what you fear'],
boss:['Tremble, last warden','I am the abyss','Your light is doomed','All realms shall burn','Kneel before darkness','Hell crowns me king','Your end is written']};
let QB=[],qcd=0;
function pentagram(x,cx,cy,r,col){const P5=[];for(let i=0;i<5;i++){const a=-Math.PI/2+i*TAU/5;P5.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}x.fillStyle=col;
 for(let i=0;i<5;i++){const A=P5[i],B=P5[(i+2)%5];for(let k=0;k<=8;k++){const u=k/8;x.fillRect(Math.round(A[0]+(B[0]-A[0])*u),Math.round(A[1]+(B[1]-A[1])*u),1,1)}}}
function zbake(s,boss){const cc=tbake(s,'#f1e6d8',7),n=Math.max(1,s.length),cw=cc.width/n,up=boss?10:7,pad=13,o=document.createElement('canvas');o.width=cc.width+pad*2;o.height=cc.height+up*2;const x=o.getContext('2d');
 x.drawImage(cc,pad,up);
 const cols=['#f1e6d8','#d9d9d9','#d3243a','#ff5a5a'],R=Math.random;
 for(let i=0;i<n;i++){if(s[i]==' ')continue;const cx0=pad+i*cw+cw*.5,m=(boss?4:3)+Math.floor(R()*3);for(let j=0;j<m;j++){const top=R()<.5,d=1+Math.floor(R()*(up-1)),y=top?up-d:cc.height+up+d-1,cx=Math.round(cx0+(R()-.5)*cw*1.1);x.fillStyle=cols[Math.floor(R()*cols.length)];const sh=Math.floor(R()*4);
   if(sh==0)x.fillRect(cx,y,1,1);else if(sh==1)x.fillRect(cx-1,y,3,1);else if(sh==2)x.fillRect(cx,y,1,2);else{x.fillRect(cx-1,y,1,1);x.fillRect(cx,y+1,1,1);x.fillRect(cx+1,y,1,1)}}}
 const my=Math.round(o.height/2);pentagram(x,6,my,4,'#ff3a4a');pentagram(x,o.width-7,my,4,'#ff3a4a');return o}
function say2(e,txt){if(!e.boss&&(e.tot||QB.some(q=>!q.e.boss)))return;sfx('blip',e.r||12);QB.push({e,s:txt.toUpperCase(),l:2})}
function quip(e){if(qcd>0||Math.random()>(e.boss?.5:.2)||(!e.boss&&QB.length))return;const L=QUIPS[e.dev?'devil':e.boss?'boss':e.k];if(!L)return;qcd=e.boss?5:9;sfx('blip',e.r||12);QB.push({e,s:L[Math.floor(Math.random()*L.length)].toUpperCase(),l:2})}
// ---------- sound and music ----------
const AU={mv:1,c:null,on:true,step:0,next:0,gc:0};
try{AU.on=localStorage.getItem('whirlaxe-mute')!='1';const v=parseFloat(localStorage.getItem('whirlaxe-mv'));if(v>=0&&v<=1)AU.mv=v}catch(e){}
let DG=null;
function auInit(){if(AU.c){if(AU.c.state=='suspended')AU.c.resume();return}
 try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=AU.c=new C();AU.m=c.createGain();AU.m.gain.value=AU.on?1:0;const cp=c.createDynamicsCompressor();cp.threshold.value=-14;cp.knee.value=12;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.18;AU.m.connect(cp);cp.connect(c.destination);
  AU.mg=c.createGain();AU.mg.gain.value=.42*AU.mv;AU.mg.connect(AU.m);AU.sg=c.createGain();AU.sg.gain.value=.9;AU.sg.connect(AU.m);
  const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.nb=nb;AU.next=c.currentTime+.1;setInterval(musTick,40)}catch(e){}}
function tone(f,dur,type,vol,o){const c=AU.c;if(!c||!AU.on)return;o=o||{};const t0=c.currentTime+(o.at||0),os=c.createOscillator(),gn=c.createGain();
 os.type=type||'square';os.frequency.setValueAtTime(f,t0);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t0+dur);
 gn.gain.setValueAtTime(0,t0);gn.gain.linearRampToValueAtTime(vol,t0+(o.atk||.008));gn.gain.exponentialRampToValueAtTime(.0001,t0+dur);os.connect(gn);gn.connect(o.bus||AU.sg);os.start(t0);os.stop(t0+dur+.02)}
function noise(dur,vol,fq,o){const c=AU.c;if(!c||!AU.on)return;o=o||{};const t0=c.currentTime+(o.at||0),s=c.createBufferSource(),f=c.createBiquadFilter(),gn=c.createGain();
 s.buffer=AU.nb;f.type=o.type||'bandpass';f.frequency.setValueAtTime(fq,t0);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t0+dur);
 if(o.atk){gn.gain.setValueAtTime(.0001,t0);gn.gain.exponentialRampToValueAtTime(vol,t0+o.atk);gn.gain.exponentialRampToValueAtTime(.0001,t0+dur)}else{gn.gain.setValueAtTime(vol,t0);gn.gain.exponentialRampToValueAtTime(.0001,t0+dur)}s.connect(f);f.connect(gn);gn.connect(o.bus||AU.sg);s.start(t0,Math.random()*.5);s.stop(t0+dur+.02)}
function arp(fs,ty,v,gap,dur){fs.forEach((f,i)=>tone(f,dur||.18,ty,v,{at:i*gap}))}
function hk(){const e=P.edge;return e.great>0?'great':e.storm>0?'storm':e.fire>0?'fire':e.frost>0?'frost':''}
const SFX={
 hit(k){if(k=='fire'){noise(.16,.35,1800,{to:500});tone(220,.12,'sawtooth',.1,{to:90})}
  else if(k=='frost'){tone(1760,.18,'triangle',.16,{to:2400});tone(2637,.12,'sine',.09,{at:.03})}
  else if(k=='great'){tone(95,.24,'sine',.55,{to:42});noise(.1,.3,300,{type:'lowpass'})}
  else if(k=='storm'){tone(900,.12,'sawtooth',.12,{to:160});noise(.08,.25,4000,{type:'highpass'})}
  else{tone(300+Math.random()*80,.06,'square',.1,{to:140});noise(.04,.18,2500)}},
 pick(k){if(k=='fire'){arp([262,330,392,523],'sawtooth',.1,.06);noise(.4,.25,1500,{to:400})}
  else if(k=='frost'){arp([1047,1319,1568,2093],'sine',.14,.07,.3)}
  else if(k=='great'){arp([98,98,147,196],'square',.16,.09,.25);tone(70,.4,'sine',.5,{to:40})}
  else{arp([300,600,900,1500],'sawtooth',.08,.05,.12);noise(.2,.3,5000,{type:'highpass'})}},
 throw(){noise(.14,.16,800,{to:2600})},shoot(){tone(900,.1,'square',.07,{to:300})},
 blip(r){tone(Math.max(160,720-r*14)+Math.random()*60,.07,'square',.07);tone(Math.max(120,560-r*12),.07,'square',.06,{at:.08})},
 hurt(){tone(170,.2,'sawtooth',.22,{to:60});noise(.12,.25,900)},dash(){noise(.18,.2,500,{to:3000,type:'highpass'})},
 die(){tone(520,.09,'square',.08,{to:180})},bigdie(){noise(.7,.4,600,{type:'lowpass',to:80});tone(80,.8,'sawtooth',.3,{to:30})},
 gem(){tone(700+(AU.gc=(AU.gc+1)%7)*70,.06,'sine',.09)},heal(){arp([523,659,784],'sine',.16,.07)},
 bomb(){noise(.6,.5,500,{type:'lowpass',to:60});tone(70,.5,'sine',.5,{to:30})},mag(){tone(300,.4,'sine',.18,{to:900})},rage(){tone(200,.5,'sawtooth',.14,{to:800})},
 chest(){arp([523,659,784,1047],'square',.1,.08)},relic(){arp([988,1319,1976],'sine',.18,.1,.5)},
 level(){arp([392,494,587,784],'square',.1,.08)},wave(){tone(110,.5,'sawtooth',.14,{to:150})},map(){arp([110,165,220],'sawtooth',.12,.15,.6)},
 boss(){tone(55,1,'sawtooth',.3,{to:40});noise(.8,.3,200,{type:'lowpass'})},portal(){tone(200,.7,'sine',.25,{to:1400});tone(300,.7,'triangle',.15,{to:1900});noise(.6,.15,2000,{to:6000})},
 dgclear(){arp([523,659,784,1047,1319],'square',.1,.07)},over(){arp([440,330,262,196],'triangle',.25,.22,.5)},shrine(){arp([660,880,1100,1320],'sine',.14,.08,.4)}};
const SXT={},SXG={hit:.045,gem:.05,die:.04,hurt:.1,blip:.2};
function sfx(n,v){const c=AU.c;if(!c||!AU.on)return;const now=c.currentTime;if(SXT[n]&&now-SXT[n]<(SXG[n]||.02))return;SXT[n]=now;SFX[n]&&SFX[n](v)}
const SCL=[0,2,3,5,7,8,10],SCP=[0,1,3,5,7,8,10],PROG=[[0,5,3,6],[0,3,5,4],[0,6,5,4],[0,2,5,3]];
/* heroic lead phrase, 4 bars: [step in bar, scale degree offset, length in steps] */
const LEAD=[[[0,4,3],[3,2,1],[4,0,2],[6,2,2],[8,4,4],[12,5,2],[14,4,2]],
 [[0,7,3],[3,5,1],[4,4,2],[6,5,2],[8,2,4],[12,4,2],[14,2,2]],
 [[0,4,3],[3,2,1],[4,0,2],[6,2,2],[8,4,3],[11,5,1],[12,7,4]],
 [[0,9,2],[2,7,2],[4,5,2],[6,4,2],[8,5,2],[10,4,2],[12,2,4]]];
function musStep(k,at,m,boss,dg,sd){
 const b=k>>4,q=k&15,SC=SCP,key=(m*5+2)%12,deg=PROG[dg?1:m%4][b],bar=16*sd,
  note=(i,o)=>41.2*Math.pow(2,(key+SC[((i%7)+7)%7]+12*(Math.floor(i/7)+o))/12),
  mt=(f,d,ty,v,o)=>tone(f,d,ty,v,Object.assign({at:at,bus:AU.mg},o||{})),mn=(d,v,fq,o)=>noise(d,v,fq,Object.assign({at:at,bus:AU.mg},o||{}));
 /* sub drone, one per bar, with a dissonant minor second beating against it */
 if(q==0){const f=note(deg,0);mt(f,bar*1.02,'sine',.3,{atk:.6});mt(f*1.006,bar,'sawtooth',.035,{atk:1.2});mt(f*2,bar,'triangle',.07,{atk:1.5});mt(f*1.0595*2,bar,'sine',boss?.05:.022,{atk:2});if(boss)mt(f*1.414*2,bar,'sawtooth',.03,{atk:1})}
 /* choir pad: minor triad with a flat second, slow swell */
 if(q==0&&(b==1||b==3||boss)){const f=note(deg,2);for(const[r,v]of[[1,.04],[1.189,.035],[1.498,.03],[1.0595,.018]]){mt(f*r,bar*.95,'triangle',v,{atk:bar*.35});mt(f*r*2.004,bar*.9,'sine',v*.5,{atk:bar*.45})}mn(bar*.9,.05,900,{atk:bar*.4,to:1300})}
 /* tolling bell */
 if((q==0&&b==0)||(q==8&&b==2)||(boss&&q==8&&b%2==1)){const f=note(deg,3)*(boss?1:.5);for(const[r,v]of[[1,.09],[2.76,.05],[5.4,.03],[8.93,.015]])mt(f*r,3.2/(r>2?r*.55:1),'sine',v)}
 /* heartbeat and deep drum */
 if(q==0||(q==3&&b%2==0)){tone(110,.5,'sine',q==0?.62:.36,{to:34,at:at,bus:AU.mg});mn(.04,.07,260,{type:'lowpass'})}
 if(boss&&(q==8||q==11)){tone(98,.35,'sine',.5,{to:32,at:at,bus:AU.mg})}
 if(dg&&q%4==0)tone(130,.3,'sine',.4,{to:36,at:at,bus:AU.mg});
 /* wind swells and whispers */
 if(q==0||q==8){mn(bar*.5,.07,300,{atk:bar*.2,to:q?520:380})}
 if(q==6&&b%2==0&&Math.random()<.6){mn(1.3,.05,2600,{atk:.3,to:1100});mn(1.1,.03,1500,{atk:.4,to:700})}
 /* sparse mournful figure */
 if(b==1&&(q==0||q==6||q==10)){const fq=note(deg+[4,3,0][q==0?0:q==6?1:2],2);mt(fq,sd*5,'triangle',.07,{atk:.05});mt(fq*1.005,sd*5,'sine',.05,{atk:.1})}
 /* boss: dissonant stabs and growl */
 if(boss&&(q==4||q==12)){const f=note(deg,1);for(const r of[1,1.0595,1.414])mt(f*r,sd*3,'sawtooth',.045,{to:f*r*.8})}
 if(boss&&q==0){mt(note(deg,0)*.5,bar,'sawtooth',.05,{atk:.4})}
 /* distant hits, offbeat */
 if(!boss&&b==2&&q==12){mn(.6,.1,160,{type:'lowpass'});mt(note(deg,0)*2,.8,'sine',.12)}}
function musTick(){const c=AU.c;if(!c||!AU.on||c.state!='running')return;
 const boss=state=='play'&&E.some(e=>e.boss),dg=!!DG,m=dg?7:(MAP?MAP.m:0),bpm=(dg?92:62+(m%6)*3)+(boss?14:0),sd=60/bpm/4;
 AU.mg.gain.setTargetAtTime((state=='play'?.55:.22)*AU.mv,c.currentTime,.3);
 if(AU.next<c.currentTime-.3)AU.next=c.currentTime;
 while(AU.next<c.currentTime+.25){musStep(AU.step%64,AU.next-c.currentTime,m,boss,dg,sd);AU.step++;AU.next+=sd}}
function sndLabel(){sndEl.textContent=AU.on?'SOUND: ON':'SOUND: OFF'}
const musEl=document.getElementById('mus'),musV=document.getElementById('musv');
function musLabel(){musEl.value=Math.max(1,Math.round(AU.mv*100));musV.textContent=musEl.value}
musEl.oninput=()=>{AU.mv=Math.max(.01,musEl.value/100);musV.textContent=musEl.value;try{localStorage.setItem('whirlaxe-mv',String(AU.mv))}catch(_){}if(AU.mg)AU.mg.gain.value=.42*AU.mv;auInit()};
musEl.onchange=()=>musEl.blur();musEl.onpointerup=()=>musEl.blur();musLabel();
sndEl.onclick=e=>{e.target.blur();auInit();AU.on=!AU.on;try{localStorage.setItem('whirlaxe-mute',AU.on?'0':'1')}catch(_){}if(AU.m)AU.m.gain.value=AU.on?1:0;sndLabel();sfx('pick','frost')};sndLabel();
addEventListener('pointerdown',auInit,true);addEventListener('keydown',auInit,true);addEventListener('touchend',auInit,true);
document.addEventListener('visibilitychange',()=>{if(!AU.c)return;if(document.hidden)AU.c.suspend();else if(AU.on)AU.c.resume()});
// ---------- structures, portal dungeon, treasures ----------
const SPT=['s.s.s.s.s','sssssssss','sttttttts','sssskssss','sttttttts','sssssssss','sttttttts','sssakasss','sttttttts','sssssssss','sttttttts','sssssssss','sttttttts','kkkkkkkkk'],
 SPS=['....ooo....','...oOOOo...','....ooo....','.ss.....ss.','.sts...sts.','.sts...sts.','sssssssssss','sttttttttts','sssssssssss'],
 SPA=['..a...a..','.a.....a.','.sssssss.','sstttttss','.sssssss.','..s...s..','.sssssss.'];
const ITEMS={
 phoenix:{n:'Phoenix Feather',d:'A deadly hit revives you at half health (once)',f:()=>P.revive++},
 gaunt:{n:"Titan's Gauntlet",d:'+20% damage',f:()=>P.pow+=.2},
 moon:{n:'Twin Moon Axe',d:'Gain one more spinning axe',f:()=>P.axes++},
 fang:{n:'Vampire Fang',d:'Every kill heals 0.4 health',f:()=>P.vamp+=.4},
 crown:{n:"Stormcaller's Crown",d:'Axe edges last 50% longer',f:()=>P.em+=.5},
 wind:{n:'Boots of Wind',d:'+8% move speed and a faster dash',f:()=>{P.spd+=16;P.dcd=Math.max(.8,P.dcd-.3)}},
 heart:{n:'Mountain Heart',d:'+40 max health and heal fully',f:()=>{P.max+=40;P.hp=P.max}},
 idol:{n:'Magnet Idol',d:'Gems fly in from far away, +15% XP',f:()=>{P.mag+=70;P.xpm+=.15}},
 aegis:{n:'Aegis of Embers',d:'Take 12% less damage',f:()=>P.armor=Math.max(.5,P.armor*.88)},
 flame:{n:'Eternal Flame',d:'Every hit sets enemies on fire',f:()=>P.burn=1}};
const DBIO={n:'Rift Dungeon',h:275,s:35,l:15,ah:50,haz:'',R:520};
function ensurePortal(){if(DG||(MAP.portal&&MAP.portal.on))return;const a=rnd(0,TAU),q=Math.min(R-200,rnd(450,650)),x=P.x+Math.cos(a)*q,y=P.y+Math.sin(a)*q,f=Math.hypot(x,y),k=f>R-200?(R-200)/f:1;MAP.portal={x:x*k,y:y*k,on:1};msgL=['10 KEYS! A RIFT PORTAL OPENED','FOLLOW THE PINK ARROW'];msgT=4;sfx('portal')}
function enterDG(){const pr=MAP.portal;pr.on=0;DG={ret:{MAP,R,curMap,E,D,S,Zn,B,queue,spawnT,x:pr.x,y:pr.y},round:0};D=[];S=[];setMap(0,DBIO);sfx('portal');buzz(60);dgRound()}
function dgRound(){DG.round++;const seen=Math.min(wave,TYPES.length);queue=[];for(let i=0;i<8+DG.round*5;i++)queue.push(Math.floor(Math.random()*seen));if(DG.round==3)queue.push('guard');spawnT=1.2;msgL=['RIFT DUNGEON','ROUND '+DG.round+' OF 3',DG.round==3?'DEFEAT THE GUARDIAN':'SLAY THEM ALL'];msgT=3}
function dgClear(){if(DG.done)return;sfx('dgclear');if(DG.round<3){P.hp=Math.min(P.max,P.hp+P.max*.25);dgRound()}else{DG.done=1;drop(0,-40,'tres');msgL=['GUARDIAN SLAIN','TAKE THE TREASURE'];msgT=4}}
function exitDG(){const r=DG.ret;DG=null;MAP=r.MAP;R=r.R;curMap=r.curMap;E=r.E;D=r.D;S=r.S;Zn=r.Zn;B=r.B;queue=r.queue;spawnT=r.spawnT;P.x=r.x+60;P.y=r.y;P.vx=P.vy=0;mapFade=1;sfx('portal')}
function treasure(){state='item';sfx('chest');const pick=Object.keys(ITEMS).filter(k=>!P.items[k]).sort(()=>Math.random()-.5).slice(0,3);
 show('<h1>Rift Treasure</h1><p>Choose one. It is yours for the whole run.</p>');const at=performance.now();
 if(!pick.length){P.hp=P.max;btn('Take a full heal',()=>{exitDG();resume()},'evo');return}
 pick.forEach(k=>btn(ITEMS[k].n+'<small>'+ITEMS[k].d+'</small>',()=>{if(performance.now()-at<350)return;P.items[k]=1;ITEMS[k].f();sfx('relic');exitDG();resume();msgL=['BACK FROM THE RIFT',ITEMS[k].n.toUpperCase()];msgT=3.5},'evo'))}
// ---------- hand-built pixel characters ----------
let OLV=null;
function pxArt(w,h,pal,fn,ol){ol=ol||OLV;const G=Array.from({length:h},()=>new Array(w).fill(null));
 const set=(x,y,m)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<w&&y>=0&&y<h)G[y][x]=m},put=(x,y,m,s)=>{set(x,y,m);if(s)set(w-1-Math.round(x),y,m)};
 const A={pt:put,
  rect(x,y,rw,rh,m,s){for(let j=0;j<rh;j++)for(let i=0;i<rw;i++)put(x+i,y+j,m,s)},
  ell(cx,cy,rx,ry,m,s){for(let j=Math.floor(cy-ry);j<=Math.ceil(cy+ry);j++)for(let i=Math.floor(cx-rx);i<=Math.ceil(cx+rx);i++)if(((i+.5-cx)/rx)**2+((j+.5-cy)/ry)**2<=1)put(i,j,m,s)},
  poly(p,m,s){const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]);for(let j=Math.floor(Math.min(...ys));j<=Math.ceil(Math.max(...ys));j++)for(let i=Math.floor(Math.min(...xs));i<=Math.ceil(Math.max(...xs));i++){const px=i+.5,py=j+.5;let c=false;for(let a=0,b=p.length-1;a<p.length;b=a++){const[x1,y1]=p[a],[x2,y2]=p[b];if((y1>py)!=(y2>py)&&px<(x2-x1)*(py-y1)/(y2-y1)+x1)c=!c}if(c)put(i,j,m,s)}},
  line(x0,y0,x1,y1,m,s,th){th=th||1;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let k=0;k<=n;k++){const x=Math.round(x0+(x1-x0)*k/n),y=Math.round(y0+(y1-y0)*k/n);for(let j=0;j<th;j++)for(let i=0;i<th;i++)put(x+i,y+j,m,s)}}};
 fn(A);
 const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const x=c.getContext('2d'),at=(X,Y)=>X<0||Y<0||X>=w||Y>=h?null:G[Y][X],dk=hex=>{const n=parseInt(hex.slice(1),16);return'rgb('+[(n>>16)&255,(n>>8)&255,n&255].map(v=>Math.round(v*.3+4)).join(',')+')'};
 for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++){const m=G[Y][X];if(!m)continue;const r=pal[m];let k=0;if(r.length>1){if(at(X,Y-1)!==m)k=1;else if(at(X,Y+1)!==m||at(X+1,Y)!==m)k=2}x.fillStyle=r[k];x.fillRect(X+1,Y+1,1,1)}
 for(let Y=-1;Y<=h;Y++)for(let X=-1;X<=w;X++){if(at(X,Y))continue;let o=null;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=at(X+dx,Y+dy);if(m){o=m;break}}if(o){const r=pal[o];x.fillStyle=ol?'rgb('+ol+')':dk(r[r.length>2?2:0]);x.fillRect(X+1,Y+1,1,1)}}
 return c}
const PXC={E:['#ffe14a'],P:['#2a0000'],W:['#ffffff'],K:['#220808'],bone:['#e8dcc0','#fff8e6','#a89a7a'],blk:['#2b1010','#4a2020','#1a0a0a'],o:['#ff9a2f','#ffd24a','#d9541f'],y:['#ffd24a'],gold:['#ffc94a'],cb:['#d62d2d','#ff6a5a','#8a1414'],oe:['#ff9a2f']};
const pl=o=>Object.assign({},PXC,o);
const PXE={
// Abraxas: rooster head, human torso, serpent legs
imp:(ex,f,ol)=>pxArt(20,20,pl({fe:['#d8c8a0','#f2e8cc','#9a8a62'],cb:['#d62d2d','#ff6a5a','#8a1414'],sk:['#c9855a','#e6a77a','#8f5836'],sn:['#4a9a3a','#76c85a','#2a6020'],gold:['#ffc94a']}),A=>{
 for(let y=14;y<20;y++){const xl=5+Math.round(Math.sin((y+f*2)*.95)*1.6);A.rect(xl,y,2,1,'sn');A.rect(18-xl,y,2,1,'sn')}
 A.rect(3,19,2,1,'cb');A.rect(15,19,2,1,'cb');
 A.ell(10,11,5,4.5,'sk');A.line(5,9,2,13+f,'sk',1,2);A.line(5,13,1,15,'gold');A.rect(8,13,4,1,'gold');
 A.ell(10,5,4,4,'fe');A.rect(8,0,4,2,'cb');A.pt(10,0,'cb');A.pt(7,1,'cb');A.pt(12,1,'cb');
 A.rect(7,4,2,2,'E',1);A.pt(7+ex,5,'P');A.pt(11+ex,5,'P');A.poly([[9,6],[10,9],[11,6]],'y');A.pt(10,9,'cb');A.pt(10,10,'cb')},ol),
// Andras: owl-headed rider on a black wolf
hound:(ex,f,ol)=>pxArt(22,18,pl({wf:['#33323c','#55535f','#1c1b22'],ow:['#9b8a6a','#c8b890','#5e5238'],cl:['#4a1f6a','#6e3a94','#2a1040'],sl:['#cfd8dc','#ffffff','#8a98a2']}),A=>{
 A.poly([[1,9],[0,5+f],[4,9]],'wf');A.ell(9,12,7,3.5,'wf');
 for(const[x,p]of[[4,0],[7,1],[12,1],[15,0]])A.rect(x,14,2,4-((p+f)%2),'wf');
 A.ell(17,10,3.5,3,'wf');A.rect(19,11,3,2,'wf');A.poly([[15,8],[15,5],[18,8]],'wf');A.pt(18,9,'E');A.pt(21,13,'W');
 A.poly([[6,9],[7,4],[12,4],[13,9]],'cl');A.ell(9.5,3,3.5,3,'ow');A.poly([[6,2],[6,0],[8,1]],'ow');A.poly([[13,2],[13,0],[11,1]],'ow');
 A.rect(7,2,2,2,'E');A.rect(10,2,2,2,'E');A.pt(7+ex,3,'P');A.pt(10+ex,3,'P');A.pt(9,4,'gold');
 A.line(13,7,17+f,0,'sl')},ol),
// Behemoth: elephant head, gluttonous belly
behemoth:(ex,f,ol)=>pxArt(32,28,pl({b:['#6e3a2c','#945044','#43201a'],h:['#8a4b3a','#b06650','#5a2a20']}),A=>{
 A.rect(8,23,6,5-f,'b');A.rect(18,23,6,4+f,'b');A.ell(4,15+f,3.5,6,'b');A.ell(27,16-f,3.5,6,'b');A.ell(4,21+f,3,3,'h');A.ell(27,22-f,3,3,'h');
 A.ell(16,17,11,8.5,'b');A.ell(16,20,7.5,5.5,'h');A.line(12,16,14,20,'o');A.line(20,15,18,19,'o');A.pt(16,19,'K');
 A.ell(7,8,4,5.5,'h',1);A.ell(8,8,2,3.5,'b',1);A.ell(16,8,5.5,5,'h');
 A.rect(11,6,3,2,'o');A.rect(18,6,3,2,'o');A.pt(12+ex,7,'P');A.pt(19+ex,7,'P');A.line(10,5,14,6,'K');A.line(21,5,17,6,'K');
 A.rect(14,10,4,5,'h');A.rect(14,15+f,4,1,'h');A.line(11,11,8,16,'bone',1,2);A.line(8,16,9,17,'bone',1)},ol),
// Alastor: red-hooded executioner with torch
fiend:(ex,f,ol)=>pxArt(22,24,pl({p:['#8a1f2a','#c0404a','#4e0e16'],sk:['#3a2a3a','#5a465a','#20141f'],iron:['#9aa7b3','#cfd8dc','#66737f'],br:['#8d5a32','#b07a48','#5a3818']}),A=>{
 A.poly([[5,10],[17,10],[20,23],[2,23]],'p');A.rect(9,19,4,5,'p');A.rect(5,13,12,1,'iron');
 A.ell(11,6,5.5,5.5,'p');A.ell(11,8,3.5,3.5,'sk');A.poly([[7,2],[11,-1],[15,2]],'p');
 A.rect(8,7,2,2,'E');A.rect(12,7,2,2,'E');A.pt(8+ex,8,'P');A.pt(12+ex,8,'P');A.rect(10,10,2,1,'W');
 A.line(5,11,3,15,'p',1,2);A.line(17,11,19,8,'p',1,2);A.line(19,8,19,3,'br');A.poly([[17,3],[19,-1-f],[21,3],[19,5]],'o');A.poly([[18,3],[19,1],[20,3]],'y');
 A.line(3,15,2,21+f,'iron')},ol),
// Alocer: lion-faced rider on a horse
bull:(ex,f,ol)=>pxArt(26,24,pl({hr:['#6a4630','#8f6444','#43281a'],ln:['#d9a050','#f2c47a','#8a6024'],mn:['#a8481f','#cf6a30','#6a2a10'],cl:['#7a1f1f','#a83030','#4a1010'],sl:['#cfd8dc','#ffffff','#8a98a2']}),A=>{
 A.rect(5,17,3,7-f,'hr');A.rect(10,17,3,6+f,'hr');A.rect(16,17,3,7-f,'hr');A.rect(20,17,3,6+f,'hr');
 A.ell(13,16,9,4.5,'hr');A.poly([[3,13],[0,17+f],[4,18]],'blk');
 A.poly([[19,14],[22,10],[25,13],[25,18],[22,18]],'hr');A.pt(24,15,'K');A.pt(23,12,'E');A.poly([[21,10],[22,7],[23,10]],'hr');
 A.poly([[7,15],[10,8],[16,8],[19,15]],'cl');A.ell(12,5,5.5,5.5,'mn');A.ell(12,6,3.5,3.5,'ln');
 A.poly([[8,3],[8,0],[10,2]],'ln',1);A.rect(9,5,2,2,'E');A.rect(13,5,2,2,'E');A.pt(9+ex,6,'P');A.pt(13+ex,6,'P');A.rect(11,8,2,1,'K');A.pt(11,9,'W');
 A.line(17,10,23,1+f,'sl');A.pt(23,0,'sl')},ol),
// Bael: three heads (cat, crowned man, toad), spider legs
brood:(ex,f,ol)=>pxArt(26,22,pl({bd:['#5a4a6e','#7e6a98','#362a46'],sk:['#d9a07a','#f2c4a0','#9a6a4a'],ct:['#b08a5a','#d9b080','#6e5030'],tg:['#5a9a3a','#82c85a','#2e6020'],gold:['#ffc94a']}),A=>{
 for(const[x1,y1,x2,y2]of[[9,14,3,17],[9,15,1,19],[10,16,4,21],[11,17,8,21]]){const k=(f&&x1!=11)?1:0;A.line(x1,y1,x2,y2+k,'blk',1)}
 A.ell(13,14,5,4,'bd');
 A.ell(5,9,3.5,3,'ct');A.poly([[2,7],[2,3],[5,6]],'ct');A.poly([[8,6],[9,3],[9,7]],'ct');A.rect(3,8,2,2,'E');A.rect(6,8,2,2,'E');A.pt(3+ex,9,'P');A.pt(6+ex,9,'P');A.pt(5,11,'W');
 A.ell(20,9,4,3,'tg');A.ell(18,6,1.8,1.8,'tg');A.ell(23,6,1.8,1.8,'tg');A.pt(18,6,'E');A.pt(23,6,'E');A.rect(17,10,7,1,'K');A.pt(19,11,'cb');
 A.ell(13,6,3.5,3.5,'sk');A.rect(10,2,7,2,'gold');A.pt(10,1,'gold');A.pt(13,0,'gold');A.pt(16,1,'gold');A.rect(11,6,2,1,'E');A.rect(14,6,2,1,'E');A.pt(11+ex,6,'P');A.pt(14+ex,6,'P');A.rect(12,9,3,1,'K')},ol),
broodMini:(ex,f,ol)=>pxArt(14,12,pl({tg:['#5a9a3a','#82c85a','#2e6020'],ct:['#b08a5a','#d9b080','#6e5030']}),A=>{
 A.line(3,7,0,10+f,'blk');A.line(10,7,13,10+f,'blk');A.line(4,8,2,11,'blk');A.line(9,8,11,11,'blk');
 A.ell(7,7,4.5,3,'tg');A.poly([[3,5],[3,2],[5,4]],'ct');A.poly([[11,5],[11,2],[9,4]],'ct');A.rect(4,5,2,2,'E');A.rect(8,5,2,2,'E');A.pt(5+ex,6,'P');A.pt(9+ex,6,'P')},ol),
// Astaroth: winged fallen angel with a viper
wraith:(ex,f,ol)=>pxArt(22,26,pl({v:['#5a4a82','#7c6aae','#352a52'],wg:['#8f7fb8','#b6a8d8','#5a4c82'],pk:['#c9bfe0','#ece6f8','#8a7eaa'],sn:['#4a9a3a','#76c85a','#2a6020'],gold:['#ffc94a'],c:['#7ff9ff']}),A=>{
 A.poly([[7,9],[0,0+f*2],[0,10],[2,17],[7,16]],'wg',1);A.line(7,9,1,4+f*2,'pk',1);A.line(7,11,2,10,'pk',1);
 A.ell(11,14,6.5,8,'v');for(let i=0;i<14;i++)A.rect(4+i,19,1,2+((i*5+f*3)%4)+(i%3==0?2:0),'v');
 A.rect(10,11,2,7,'pk');A.line(5,12,3,17,'v',1,2);A.line(17,12,19,16,'v',1,2);A.line(19,16,19,21+f,'sn');A.pt(20,22+f,'sn');A.pt(19,22+f,'E');
 A.ell(11,7,4.5,4.5,'pk');A.rect(7,2,8,1,'gold');for(const x of[7,9,11,13])A.pt(x,1,'gold');A.pt(10,0,'gold');
 A.rect(8,7,2,1,'c');A.rect(12,7,2,1,'c');A.pt(10,10,'K');A.pt(11,10,'K')},ol),
// Barbatos: huntsman with feathered hat, horn and spear
knight:(ex,f,ol)=>pxArt(26,28,pl({gr:['#3f7a3a','#62a458','#244a20'],lt:['#8d5a32','#b07a48','#5a3818'],sk:['#e0a87a','#f6c9a0','#a87050'],ht:['#2f5a30','#4a8248','#1a3a1a'],sl:['#cfd8dc','#ffffff','#8a98a2'],gold:['#ffbf3f']}),A=>{
 A.poly([[6,12],[20,12],[24,27],[2,27]],'gr');A.rect(8,22,4,6-f,'lt');A.rect(14,22,4,5+f,'lt');A.ell(13,17,7,6,'gr');A.rect(7,19,12,1,'lt');A.rect(12,19,2,2,'gold');
 A.ell(5,15,3,4,'gr');A.line(2,19,3,25,'lt');A.poly([[2,19],[0,21],[1,24],[4,24],[5,21]],'bone');A.line(1,21,4,21,'gold');
 A.line(21,12,24,15,'gr',1,2);A.rect(23,0,1,27,'lt');A.poly([[22,3],[23.5,-1],[25,3]],'sl');
 A.ell(13,9,4.5,4.5,'sk');A.ell(13,11.5,3.5,2,'lt');A.ell(13,6,9,2,'ht');A.poly([[8,5],[13,-1],[18,5]],'ht');A.line(17,2,23,-1,'E');A.pt(23,0,'cb');
 A.rect(10,8,2,1,'E');A.rect(14,8,2,1,'E');A.pt(10+ex,9,'P');A.pt(14+ex,9,'P')},ol),
// Amon: owl-headed wolf with a serpent tail
garg:(ex,f,ol)=>pxArt(28,24,pl({wf:['#6e5a4a','#977f68','#443426'],ow:['#c9b88a','#ede0b4','#7e6e48'],sn:['#4a9a3a','#76c85a','#2a6020']}),A=>{
 A.ell(13,15,7,5.5,'wf');for(const[x,p]of[[6,0],[9,1],[16,1],[19,0]])A.rect(x,18,3,6-((p+f)%2),'wf');A.pt(7,23,'bone');A.pt(18,23,'bone');
 A.line(19,17,24,14,'sn',0,2);A.line(24,14,25,9+f,'sn',0,2);A.poly([[24,8+f],[27,9+f],[25,11+f]],'sn');A.pt(26,9+f,'E');
 A.ell(13,7,7,6,'ow');A.ell(13,8,5,4.5,'wf');A.poly([[7,4],[5,0],[10,3]],'wf',1);
 A.ell(10,7,2.5,2.5,'ow');A.ell(16,7,2.5,2.5,'ow');A.rect(9,6,2,2,'E');A.rect(15,6,2,2,'E');A.pt(9+ex,7,'P');A.pt(15+ex,7,'P');
 A.poly([[12,8],[13,10],[14,8]],'y');A.rect(11,11,5,2,'K');A.pt(11,12,'W');A.pt(15,12,'W');A.pt(13,13,'o');A.pt(13,14+f,'o')},ol),
// Adramelech: half-mule, half-peacock chancellor of hell
lich:(ex,f,ol)=>pxArt(22,28,pl({fn:['#1f8a9c','#3fc0d0','#0f4a58'],r:['#3a2552','#583a78','#20122e'],mu:['#7a5a42','#a07c5c','#4a3424'],gold:['#ffc94a']}),A=>{
 for(let i=-3;i<=3;i++){const a=i*.42,tx=11+Math.sin(a)*(10+(f&&i%2?1:0)),ty=15-Math.cos(a)*(11+(f&&i%2?1:0));A.line(11,17,tx,ty,'fn',0,2);A.pt(tx,ty,'gold');A.pt(tx+1,ty,'E')}
 A.poly([[5,13],[17,13],[20,27],[2,27]],'r');A.rect(10,14,2,10,'gold');A.line(6,14,3,20,'r',1,2);A.line(15,14,18,20,'r',1,2);A.ell(3,21+f,1.5,1.5,'gold',1);
 A.ell(11,8,4,4.5,'mu');A.poly([[6,6],[4,0],[8,4]],'mu',1);A.ell(11,11,2.8,2.2,'mu');A.rect(9,11,1,1,'K');A.rect(12,11,1,1,'K');
 A.rect(8,6,2,2,'oe');A.rect(12,6,2,2,'oe');A.pt(9+ex,7,'K');A.pt(13+ex,7,'K');A.rect(9,2,4,1,'gold');A.pt(11,1,'gold')},ol)};
function heroSpr(rage,f,dir){const P1=rage?{tun:['#d94a4a','#f27a7a','#8e2020']}:{tun:['#3d7bd9','#6aa1f0','#244f94']};
 return pxArt(20,22,pl(Object.assign({boot:['#5a3a22','#7a5232','#3a2414'],belt:['#7a4a22','#a8703c','#4a2a10'],gold:['#ffc94a'],fur:['#a8703c','#c99058','#6e4520'],skin:['#f2c29b','#ffddb8','#c4906a'],beard:['#c0652b','#e08a45','#8a4318'],iron:['#9aa7b3','#cfd8dc','#66737f'],ey:[rage?'#ffe14a':'#1a1020']},P1)),A=>{
 if(dir==2){ // side view, faces right
  A.rect(6,18-f,4,3,'boot');A.rect(10,18+f,4,3,'boot');A.ell(10,14,5,5,'tun');A.rect(5,15,10,1,'belt');A.pt(13,15,'gold');
  A.line(7,3,4,0,'bone',0,2);A.pt(3,0,'bone');
  A.ell(9,12,3,2,'fur');A.ell(10,7,5,5,'skin');A.ell(12,10.5,3.5,2.2,'beard');A.ell(9,4,5.5,2.8,'iron');A.rect(14,5,1,3,'iron');A.rect(13,7,2,1,'ey');}
 else if(dir==1){ // back view
  A.rect(5,18-f,4,3,'boot');A.rect(11,18+f,4,3,'boot');A.ell(10,14,6,5,'tun');A.ell(10,13,5.5,4.5,'fur');A.rect(5,15,10,1,'belt');
  A.ell(4,12,3,2,'fur',1);A.rect(9,11,2,5,'beard');
  A.ell(10,7,5,5,'iron');A.line(4,4,1,1,'bone',1,2);A.line(15,4,18,1,'bone',0,2);A.pt(1,0,'bone',1);A.rect(9,3,2,6,'iron')}
 else{
  A.rect(5,18-f,4,3,'boot');A.rect(11,18+f,4,3,'boot');A.ell(10,14,6,5,'tun');A.rect(5,15,10,1,'belt');A.pt(10,15,'gold');
  A.ell(4,12,3,2,'fur',1);
  A.ell(10,7,5,5,'skin');A.ell(10,11,4,2,'beard');A.ell(10,4,5.5,2.8,'iron');A.rect(9,5,2,3,'iron');
  A.line(4,4,1,1,'bone',1,2);A.line(15,4,18,1,'bone',0,2);A.pt(1,0,'bone',1);A.rect(7,7,2,1,'ey');A.rect(11,7,2,1,'ey')}})}
const HC=new Map();
function heroFor(rage,f,dir,fl){const k=rage+'|'+f+'|'+dir+'|'+fl;let c=HC.get(k);if(!c){c=heroSpr(rage,f,dir);if(fl){const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);c=o}HC.set(k,c)}return c}
// baked sprites
const ES=new Map(),HEADS=new Map();
function enemySpr(e,ex,fr){const nm=e.mini&&e.k=='brood'?'broodMini':e.k,k=nm+'|'+ex+'|'+fr+'|'+(e.elite?1:0);let q=ES.get(k);if(!q){q=PXE[nm](ex,fr,e.elite?[255,191,63]:null);ES.set(k,q)}return q}
function headSpr(c,i){const k=c+i;let s=HEADS.get(k);if(!s){s=bake(()=>axeV(i*TAU/24,24,c),42);HEADS.set(k,s)}return s}

const KEYN=10;
const SP={gem:mapSpr(['..c..','.cwc.','ccccc','.ccc.','..c..'],{c:'#52e0c4',w:'#d6fff6'}),
 hp:mapSpr(['.RR.RR.','RRRRRRR','RWRRRRR','.RRRRR.','..RRR..','...R...'],{R:'#e8544a',W:'#ffd0d0'}),
 bomb:mapSpr(['....Y.','...Y..','..KKK.','.KKKKK','KKWKKK','KKKKKK','.KKKK.'],{K:'#555c6a',W:'#b0b8c8',Y:'#ffbf3f'}),
 mag:mapSpr(['WW..WW','RR..BB','RR..BB','RRRRBB','.RRBB.'],{R:'#e8544a',B:'#4a8cff',W:'#ffffff'}),
 rage:mapSpr(['..R..','.RR..','.RRY.','RRYYR','RYYYR','.RYR.'],{R:'#d14ad1',Y:'#ffd0ff'}),
 chest:mapSpr(['.GGGGGGG.','GGGGGGGGG','GDDDYDDDG','GGGGYGGGG','GDDDDDDDG'],{G:'#ffbf3f',D:'#8d5a32',Y:'#ffffff'}),
 key:mapSpr(['.YYY...','Y...Y..','Y...Y..','.YYY...','..Y....','..YYY..','..Y....','..YY...'],{Y:'#ffd24a'}),
 orb:mapSpr(['.rrr.','rrwrr','rrrrr','rrrrr','.rrr.'],{r:'#ff4a6a',w:'#ffd0d8'})};SP.tres=SP.chest;
// ---------- state ----------
let P,E,D,S,F,Zn,B,wave,queue,spawnT,t,kills,state='title',msgL=[],msgT=0,shake=0,pend=0,storyQ=null;
const keys={};let stick=null;
function newP(){P={x:0,y:0,vx:0,vy:0,hp:100,max:100,spd:190,pow:1,reach:1,spin:1,a:0,xp:0,need:32,lv:1,inv:0,dash:0,cd:0,dx:1,dy:0,mag:70,keys:0,throw:0,tt:0,regen:0,rage:0,axes:2,vamp:0,fan:1,armor:1,xpm:1,up:{},evo:{},edge:{fire:0,frost:0,great:0,storm:0},last:'',relics:{},dcd:1.6,items:{},revive:0,em:1,burn:0}}
function startRun(cp){DG=null;QB=[];newP();E=[];D=[];S=[];F=[];Zn=[];B=[];wave=0;t=0;kills=0;pend=0;curMap=-1;hz=2;if(cp){Object.assign(P,cp.P);wave=cp.wave;kills=cp.kills}next()}
function reset(){startRun(null)}
function saveCP(){try{const p=JSON.parse(JSON.stringify(P));p.hp=p.max;p.edge={fire:0,frost:0,great:0,storm:0};p.inv=0;p.cd=0;p.dash=0;p.rage=0;p.dark=0;p.rev=0;p.slowT=0;p.x=0;p.y=0;p.vx=0;p.vy=0;p.tt=0;localStorage.setItem('whirlaxe-cp',JSON.stringify({P:p,wave:wave-1,kills,v:3}))}catch(e){}}
function loadCP(){try{const o=JSON.parse(localStorage.getItem('whirlaxe-cp'));return o&&o.v==3?o:null}catch(e){return null}}
function next(){wave++;const m=Math.floor((wave-1)/10),newMap=m!==curMap;if(newMap){setMap(m);if(wave>1){P.hp=P.max;saveCP()}}
 const boss=wave%10==0,bi=wave/10,newest=(wave-1)%TYPES.length,seen=Math.min(wave,TYPES.length),elite=Math.floor((wave-1)/TYPES.length)>0;queue=[];
 const n=Math.min(8+wave*4,80);for(let i=0;i<n;i++)queue.push(Math.random()<.65?newest:Math.floor(Math.random()*seen));
 if(boss)queue.unshift('boss');spawnT=1;
 msgL=[];if(newMap){if(wave>1)msgL.push('SUNSTONE SHARD '+m+'/10 RECOVERED');msgL.push('MAP '+(m+1)+': '+MAP.n);msgL.push('EMBER: '+EMBER[Math.min(4,Math.floor(m/2))][(m*7+3)%5]);if(P.keys>=KEYN)ensurePortal();if(MAP.portal&&MAP.portal.on)msgL.push('A RIFT PORTAL IS OPEN: FOLLOW THE PINK ARROW');if(m%2==0&&m<=8)storyQ=m/2;else if(m==9)storyQ=5}
 if(boss){const d=bossDef(bi);msgL.push((bi==10?'FINAL BOSS: ':'BOSS '+bi+': ')+d.name);msgL.push(d.mech.map(k=>MN[k]).join(' / '))}else{msgL.push('WAVE '+wave+': '+(elite?'ELITE ':'')+TYPES[newest].n.toUpperCase());if(!SEEN[TYPES[newest].k]){SEEN[TYPES[newest].k]=1;msgL.push(TYPES[newest].t)}}
 msgL=msgL.map(s=>s.toUpperCase());msgT=newMap?5.5:boss?3.4:2.5;sfx(boss?'boss':newMap?'map':'wave');
 if(wave>1){P.hp=Math.min(P.max,P.hp+40);if(wave%2==0)drop(P.x+90,P.y,'w',TRK[((wave-2)/2)%TRK.length])}}
function spawn(k,x,y,mini){if(k=='guard'){spawn(7,x,y);const g2=E[E.length-1];g2.hp*=2.5;g2.max=g2.hp;g2.r*=1.35;g2.d*=1.1;g2.guard=1;return}const boss=k=='boss',bi=Math.floor(wave/10),def=boss?bossDef(bi):null,b=boss?{k:'boss',hp:470*(1+.05*bi),s:62*def.spd,d:20,r:46,c:def.col}:TYPES[k];
 const m=1+(wave-1)*.18+Math.max(0,wave-8)*.12,elite=!boss&&Math.floor((wave-1)/TYPES.length)>0,em=elite?1.25:1;
 if(x==null){const a=rnd(0,TAU),c=Math.cos(a),sn=Math.sin(a),q=Math.min((W/Z/2)/(Math.abs(c)||1e-6),(H/Z/2)/(Math.abs(sn)||1e-6))+50;x=P.x+c*q;y=P.y+sn*q;
  if(Math.hypot(x,y)>R){const d=Math.hypot(x,y);x*=R/d;y*=R/d;if(Math.hypot(x-P.x,y-P.y)<250){x=-x;y=-y}}}
 const dm=1+Math.min(wave,60)*.05+Math.max(0,wave-60)*.01;
 const e={...b,boss,mini,elite,ph:rnd(0,6),x,y,hp:b.hp*m*em*(mini?.35:1),max:b.hp*m*em*(mini?.35:1),r:b.r*(mini?.65:1),d:b.d*dm,s:b.s*(1+Math.min(wave,20)*.012),hit:0,flash:0,burn:0,slow:0,st:rnd(1,3),vx:0,vy:0,split:b.split&&!mini};
 if(boss){e.bi=bi;e.name=def.name;e.mech=def.mech.map(k=>({k,t:rnd(1.5,3),s:def.cds,act:0,w:0,f:0}));e.keep=def.keep;e.bc=def.acc;e.oa=0;e.orbN=3+Math.floor(bi/20);e.blk=0;e.shield=0;e.gim=def.gim;e.bi==10&&0;setTimeout(()=>{if(E.includes(e)&&STORY[bi])say2(e,STORY[bi].t)},900)}
if(boss&&def.dev){e.hp*=2.4;e.max=e.hp;e.d*=1.25;e.r=52;e.dev=1}
 E.push(e)}
function drop(x,y,k,v){D.push({x,y,k,v,age:0})}
function burst(x,y,c,n){for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(40,220);F.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.2,.5),c})}}
function hurt(e,d,c){if(e.sealed){F.push({x:e.x,y:e.y-e.r,vx:0,vy:-40,l:.6,c:'#ff8a6a',txt:e.sealMsg||'SEALED'});return}if(e.dr)d*=1-e.dr;if(e.crack)d*=2.2;if(e.shield>0){F.push({x:e.x,y:e.y-e.r,vx:0,vy:-40,l:.5,c:'#6fd6ff',txt:'IMMUNE'});return}if(e.dz>0)d*=e.boss?2.2:1.6;e.hp-=d;e.flash=.1;sfx('hit',hk());F.push({x:e.x,y:e.y-e.r,vx:0,vy:-40,l:.5,c,txt:String(Math.round(d))})}
function die(e){if(e.noDrop)return;if(e.tot){sfx('die');burst(e.x,e.y,e.tk=='fly'?'#8a9a50':'#ff8a6a',14);if(e.tk=='decoy'){ring(e.own,8,150,rnd(0,1));say2(e.own,'Cruel... to kill my kin...')}F.push({x:e.x,y:e.y-e.r,vx:0,vy:-50,l:.8,c:'#fff',txt:'BROKEN'});return}if(e.boss){E=E.filter(o=>!(o.tot&&o.own===e));smo=1.6;flashW=1}kills++;if(e.gm>0)drop(e.x,e.y,'xp',Math.round(e.gm*1.5));if(e.k=='hound'&&!e.mini){let h=0;for(const o of E)if(o.k=='hound'&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<320){o.howl=3.5;h++}if(h)say2(e,'AWOOO! Blood for blood!')}sfx(e.boss?'bigdie':'die');burst(e.x,e.y,e.c,10);drop(e.x,e.y,'xp',e.boss?150+wave:Math.round((e.mini?3:6)+wave*.8*(e.mini?.3:1)));
 if(P.vamp)P.hp=Math.min(P.max,P.hp+P.vamp);
 const r=Math.random();if(!e.mini&&!DG&&P.keys<KEYN&&Math.random()<(e.boss?1:e.elite?.07:.045))drop(e.x+rnd(-10,10),e.y+rnd(-10,10),'key');if(e.boss){drop(e.x+30,e.y,'chest');drop(e.x-30,e.y,'hp');S=[];Zn=[];B=[];burst(e.x,e.y,e.bc,60);shake=.5;{const sy=STORY[e.bi];msgL=['BOSS DEFEATED!'];if(sy){msgL.push('"'+sy.l.toUpperCase()+'"');if(sy.m)msgL.push(sy.m)}msgT=6.5;bossWait=5.5}}
 else if(r<.018)drop(e.x,e.y,'hp');else if(r<.024)drop(e.x,e.y,'bomb');else if(r<.03)drop(e.x,e.y,'mag');else if(r<.036)drop(e.x,e.y,'rage');
 else if(r<.042)drop(e.x,e.y,'w',TRK[Math.floor(rnd(0,TRK.length))]);
 if(e.split)for(let i=-1;i<=1;i+=2)spawn(5,e.x+i*18,e.y,true)}
function damageMe(d){if(P.inv>0)return;buzz(25);sfx('hurt');P.hp-=d*P.armor;P.inv=.6;shake=.25;burst(P.x,P.y,'#e8544a',8);if(P.hp<=0){if(P.revive>0){P.revive--;P.hp=P.max*.5;P.inv=2;msgL=['PHOENIX FEATHER','YOU RISE AGAIN'];msgT=2.5;sfx('level');burst(P.x,P.y,'#ffd24a',50)}else over()}}
function dash(){if(state=='play'&&P.cd<=0){P.dash=.18;P.cd=P.dcd;sfx('dash');P.inv=Math.max(P.inv,.3)}}
// ---------- boss mechanics ----------
function shoot(e,a,sp,o){S.push({x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:(o&&o.l)||3.2,d:e.d*.7,h:o&&o.h,c:e.bc})}
function ring(e,n,sp,off){for(let i=0;i<n;i++)shoot(e,(off||0)+i*TAU/n,sp)}
// ---------- boss signature mechanics ----------
const DAC={1:'#ff7a2a',2:'#ff2a3a',3:'#5ad6ff',4:'#6aff3a',5:'#ff4ad0',6:'#e8f4ff',7:'#ff8a1a',8:'#c8c8ff',9:'#9aff3a'};
const PXT={
 brazier:f=>pxArt(14,18,pl({s:['#4a4250','#6e6478','#2a2430']}),A=>{A.rect(2,12,10,2,'s');A.poly([[1,6],[13,6],[11,12],[3,12]],'s');A.rect(5,14,4,4,'s');A.poly([[3,6],[7,-1-f],[11,6]],'o');A.poly([[5,6],[7,2],[9,6]],'y')}),
 egg:f=>pxArt(12,15,pl({s:['#c9d6b0','#eaf2d4','#7a8a60'],sp:['#3a6a2a']}),A=>{A.ell(6,8,5,6.5,'s');A.pt(4,5,'sp');A.pt(7,9,'sp');A.pt(5,11,'sp');A.pt(8,6,'sp');if(f)A.pt(6,3,'sp')}),
 heart:f=>pxArt(14,13,pl({s:['#ff4ad0','#ff9ae8','#a01a80']}),A=>{A.ell(4,4,3.5,3.5,'s');A.ell(9,4,3.5,3.5,'s');A.poly([[0.5,5],[13,5],[7,12+f*0]],'s');A.pt(3,3,'W')}),
 banner:f=>pxArt(14,26,pl({s:['#7a1f1f','#b83030','#4a1010'],p:['#8d5a32','#b07a48','#5a3818']}),A=>{A.rect(2,0,1,26,'p');A.poly([[3,2],[13,2+f],[13,14+f],[8,12],[3,14]],'s');A.pt(8,7,'bone');A.pt(7,6,'bone');A.pt(9,6,'bone');A.rect(0,24,5,2,'p')}),
 fly:f=>pxArt(11,9,pl({R:['#ff3a2a'],s:['#3a4a20','#5a7a30','#1e2810'],w:['#c8d8ff','#ffffff','#8a9ac0']}),A=>{A.ell(5.5,5,3,2.5,'s');A.ell(2,2+f,2.5,2,'w');A.ell(9,2+f,2.5,2,'w');A.pt(4,5,'R');A.pt(7,5,'R')}),
 seal:f=>pxArt(16,16,pl({s:['#3a0a10','#6a1a24','#1e0408'],r:['#ff3a2a','#ff8a6a','#a01a10']}),A=>{A.ell(8,8,7,7,'s');A.ell(8,8,5,5,'r');A.ell(8,8,3.5,3.5,'s');A.line(8,2,3,13,'r');A.line(8,2,13,13,'r');A.line(2,6,14,6,'r');A.line(2,6,13,13,'r');A.line(14,6,3,13,'r')})};
const TC2=new Map();
function totSpr(e,f){if(e.tk=='decoy')return bossDef(e.own.bi).spr;const k=e.tk+f;let c=TC2.get(k);if(!c){c=PXT[e.tk](f);TC2.set(k,c)}return c}
function mkTot(o,tk,x,y,hpm,extra){const hp=Math.max(8,o.max*.04*(hpm||1));const e=Object.assign({k:'totem',tot:1,tk,own:o,boss:false,x,y,hx:x,hy:y,hp,max:hp,r:tk=='fly'?9:tk=='decoy'?26:15,s:0,d:0,c:o.bc||'#fff',ph:rnd(0,6),hit:0,flash:0,burn:0,slow:0,st:9,vx:0,vy:0,tt:rnd(1,3)},extra||{});E.push(e);return e}
function totRing(o,tk,n,rad,hpm,extra){const a0=rnd(0,TAU);for(let i=0;i<n;i++){const a=a0+i*TAU/n;let x=o.x+Math.cos(a)*rad,y=o.y+Math.sin(a)*rad;const q=Math.hypot(x,y);if(q>R-40){x*=(R-40)/q;y*=(R-40)/q}mkTot(o,tk,x,y,hpm,extra)}burst(o.x,o.y,o.bc,30)}
const alive=(o,tk)=>E.filter(e=>e.tot&&e.own===o&&(!tk||e.tk==tk));
function note(txt,sub){msgL=[txt.toUpperCase()];if(sub)msgL.push(sub.toUpperCase());msgT=2.6;shake=.3}
function totTick(e,dt){const o=e.own;if(!E.includes(o)){e.hp=0;e.noDrop=1;return}
 switch(e.tk){
  case'brazier':e.tt-=dt;if(e.tt<=0){e.tt=3.4;const a=Math.atan2(P.y-e.y,P.x-e.x);S.push({x:e.x,y:e.y,vx:Math.cos(a)*120,vy:Math.sin(a)*120,l:3.5,d:o.d*.5,c:'#ff7a2a'})}break;
  case'decoy':{const a=Math.atan2(P.y-e.y,P.x-e.x);e.hx+=Math.cos(a)*55*dt;e.hy+=Math.sin(a)*55*dt;break}
  case'egg':e.tt-=dt;if(!e.hatch)e.hatch=9;e.hatch-=dt;if(e.hatch<=0){e.hp=0;e.noDrop=1;for(let i=0;i<2;i++)spawn(1,e.x+rnd(-14,14),e.y+rnd(-14,14),true);say2(o,'Hatch, my little ones!');burst(e.x,e.y,'#c9d6b0',14)}break;
  case'banner':e.tt-=dt;if(e.tt<=0){e.tt=7;for(let i=0;i<2;i++)spawn(7,e.x+rnd(-20,20),e.y+rnd(-20,20),true)}break;
  case'fly':{e.oa=(e.oa==null?rnd(0,TAU):e.oa)+dt*2.4;const rr=o.r+26+Math.sin(e.oa*1.7+e.ph)*8;e.hx=o.x+Math.cos(e.oa)*rr;e.hy=o.y+Math.sin(e.oa)*rr;break}
  case'seal':{e.oa=(e.oa==null?e.ph:e.oa)+dt*1.1;e.hx=o.x+Math.cos(e.oa)*170;e.hy=o.y+Math.sin(e.oa)*170;e.tt-=dt;if(e.tt<=0){e.tt=2.8;const a=Math.atan2(P.y-e.y,P.x-e.x);for(let i=-1;i<=1;i++)S.push({x:e.x,y:e.y,vx:Math.cos(a+i*.25)*130,vy:Math.sin(a+i*.25)*130,l:3,d:o.d*.45,c:'#ff3a2a'})}break}
 }}
function gimTick(e,dt){if(e.hp<=0)return;const g=e.gim,f=e.hp/e.max;e.dr=0;e.sealed=false;e.crack=false;
 const live=tk=>alive(e,tk).length,once=(k,c,fn)=>{if(!e[k]&&c){e[k]=1;fn()}};
 if(g=='brazier'){once('g0',true,()=>{totRing(e,'brazier',3,150);note('Ember braziers ignite','Break them to wound Balan')});once('g1',f<.66,()=>{totRing(e,'brazier',3,160);note('The embers rekindle')});once('g2',f<.33,()=>{totRing(e,'brazier',4,170);note('The embers rekindle')});e.sealed=live('brazier')>0;e.sealMsg='BREAK THE BRAZIERS'}
 else if(g=='scape'){for(const[k,th]of[['g0',.75],['g1',.5],['g2',.25]])once(k,f<th,()=>{totRing(e,'decoy',3,200,.5,{});e.blk=.6;note('The scapegoats rise','Slay the false ones');say2(e,'Which of us bleeds for you?')});e.sealed=live('decoy')>0;e.sealMsg='SLAY THE FALSE ONES'}
 else if(g=='stun'){if(e.chg&&Math.hypot(e.vx,e.vy)<80){e.chg=0;e.dz=2.6;note('Horn shattered against the stone','Strike now!');F.push({x:e.x,y:e.y-e.r,vx:0,vy:-30,l:1,c:'#fff',txt:'STUNNED'})}}
 else if(g=='egg'){once('g0',true,()=>{totRing(e,'egg',4,170);note('Egg nests','They hatch in 9 seconds')});for(const[k,th]of[['g1',.7],['g2',.4],['g3',.2]])once(k,f<th,()=>{totRing(e,'egg',4,180);note('More eggs!')})}
 else if(g=='heart'){once('g0',true,()=>{totRing(e,'heart',2,190);note('Bonds of desire','Sever them or he will not die')});once('g1',f<.5,()=>{totRing(e,'heart',3,200);note('Bonds of desire')});if(live('heart')>0&&e.hp<e.max)e.hp=Math.min(e.max,e.hp+e.max*.012*dt)}
 else if(g=='banner'){once('g0',true,()=>{totRing(e,'banner',3,200);note('War banners raised','Topple them to wound Abigor')});once('g1',f<.5,()=>{totRing(e,'banner',3,210);note('War banners raised')});if(live('banner')>0)e.dr=.55;e.sealMsg='BANNERS DEFLECT'}
 else if(g=='molten'){e.gt=(e.gt==null?5:e.gt)-dt;if(e.gt<=0){e.ph2=!e.ph2;e.gt=e.ph2?4.5:7;if(e.ph2){note('The furnace cracks','Strike now! Double damage');sfx('boss')}else{note('Molten iron seals him','Survive, dodge, wait')}burst(e.x,e.y,'#ffb02e',40)}
  e.crack=!!e.ph2;e.sealed=!e.ph2;e.sealMsg='MOLTEN: WAIT FOR THE CRACK';if(!e.ph2){e.fq=(e.fq||0)-dt;if(e.fq<=0){e.fq=1.6;ring(e,14,140,rnd(0,1))}}}
 else if(g=='feed'){e.ft=(e.ft==null?4:e.ft)-dt;if(e.ft<=0){e.ft=9;for(let i=0;i<5;i++){const a=rnd(0,TAU);spawn(0,e.x+Math.cos(a)*240,e.y+Math.sin(a)*240,true);const t=E[E.length-1];t.feed=1;t.own=e;t.s*=1.6}note('Belial hungers','Kill the thralls before he devours them')}}
 else if(g=='flies'){e.fl=(e.fl==null?0:e.fl)-dt;if(e.fl<=0&&live('fly')<8){e.fl=live('fly')?5:.01;mkTot(e,'fly',e.x,e.y,.35,{});if(!e.g0){e.g0=1;for(let i=0;i<7;i++)mkTot(e,'fly',e.x,e.y,.35,{});note('The swarm shields him','Each fly blocks 9% damage')}}e.dr=Math.min(.72,.09*live('fly'))}
 else if(g=='devil'){for(const[k,th]of[['g0',.66],['g1',.33]])once(k,f<th,()=>{totRing(e,'seal',3,170,1.2);note('Hellgate seals','Shatter them to wound the Devil')});
  once('g2',f<.1,()=>{e.hp=e.max*.1;e.ls=11;note('The last stand','Survive his wrath');say2(e,'Then burn WITH me!')});
  if(e.ls>0){e.ls-=dt;e.sealed=true;e.sealMsg='SURVIVE THE FINALE';e.lq=(e.lq||0)-dt;if(e.lq<=0){e.lq=.9;ring(e,16,170,rnd(0,1));const a=Math.atan2(P.y-e.y,P.x-e.x);for(let i=-2;i<=2;i++)shoot(e,a+i*.18,210)}if(e.ls<=0){note('He falters!','Finish him');burst(e.x,e.y,'#ffbf3f',50)}}
  else e.sealed=live('seal')>0;if(!e.ls)e.sealMsg='BREAK THE SEALS'}
 if(g=='scape'||g=='brazier'||g=='devil'){}
}
function bossAI(e,dt){gimTick(e,dt);
 if(e.dev){const f=e.hp/e.max,add=(ks,txt,say)=>{for(const k of ks)e.mech.push({k,t:rnd(1.5,3),s:e.mech[0].s,act:0,w:0,f:0});shake=.6;burst(e.x,e.y,'#ff3a1a',70);msgL=[txt];msgT=2.6;say2(e,say);sfx('boss')};
  if(!e.p2&&f<.66){e.p2=1;add(['rain','laser'],'PHASE 2: HELLFIRE RAINS','Let hell rain, warden!')}
  if(!e.p3&&f<.33){e.p3=1;add(['wall','spiral','curse','dark'],'PHASE 3: THE DEVIL UNLEASHED','I am the end of all light!')}}
 if(!e.rage&&e.hp<e.max*.35){e.rage=1;shake=.4;burst(e.x,e.y,'#ff4a3a',40);msgL=['RAGE!'];msgT=1.4}
 const cm=e.rage?.7:1,ang=Math.atan2(P.y-e.y,P.x-e.x),dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
 if(e.shield>0)e.shield-=dt;
 if(e.blk>0){e.blk-=dt;if(e.blk<=0){const a=Math.atan2(-P.dy,-P.dx)+rnd(-1.1,1.1);e.x=P.x+Math.cos(a)*260;e.y=P.y+Math.sin(a)*260;const q=Math.hypot(e.x,e.y);if(q>R-50){e.x*=(R-50)/q;e.y*=(R-50)/q}ring(e,12,160);burst(e.x,e.y,e.bc,20)}return}
 for(const m of e.mech){m.t-=dt;const cd=m.s*cm;
  switch(m.k){
   case'ring':if(m.t<=0){m.t=2.4*cd;ring(e,8+Math.floor(e.bi/8),170,rnd(0,1))}break;
   case'spiral':if(m.act>0){m.act-=dt;m.f-=dt;if(m.f<=0){m.f=.08;e.sa=(e.sa||0)+.55;shoot(e,e.sa,150)}}else if(m.t<=0){m.t=5.5*cd;m.act=2.6;m.f=0}break;
   case'aim':if(m.t<=0){m.t=1.9*cd;const k=3+Math.floor(e.bi/20);for(let i=0;i<k;i++)shoot(e,ang+(i-(k-1)/2)*.22,200)}break;
   case'charge':if(m.w>0){m.w-=dt;if(m.w<=0){e.vx=dx/d*560;e.vy=dy/d*560;e.chg=1}}else if(m.t<=0){m.t=4.2*cd;m.w=.6}break;
   case'summon':if(m.t<=0){m.t=6.5*cd;if(E.length<120)for(let i=0;i<3+Math.floor(e.bi/15);i++)spawn((e.bi+i)%TYPES.length,e.x+rnd(-60,60),e.y+rnd(-60,60),true)}break;
   case'blink':if(m.t<=0){m.t=5.5*cd;e.blk=.6}break;
   case'slam':if(m.t<=0){m.t=4.6*cd;Zn.push({x:e.x,y:e.y,r:Math.min(220,150+e.bi),t:0,delay:.9,life:.25,dmg:e.d*1.2,c:'#ffb02e'})}break;
   case'pools':if(m.t<=0){m.t=3.2*cd;const k=2+Math.floor(e.bi/25);for(let i=0;i<k;i++)Zn.push({x:P.x+(i?rnd(-110,110):rnd(-20,20)),y:P.y+(i?rnd(-110,110):rnd(-20,20)),r:52,t:0,delay:1,life:4,dmg:e.d*.35,c:e.bc})}break;
   case'homing':if(m.t<=0){m.t=4*cd;const k=2+Math.floor(e.bi/25);for(let i=0;i<k;i++)shoot(e,ang+(i-(k-1)/2)*.8,100,{h:1,l:5})}break;
   case'shield':if(m.t<=0){m.t=9.5*cd;e.shield=3;if(E.length<120)for(let i=0;i<2;i++)spawn(i,e.x+rnd(-50,50),e.y+rnd(-50,50),true)}break;
   case'laser':if(m.t<=0){m.t=6.5*cd;B.push({o:e,x:e.x,y:e.y,a:ang,t:0,delay:1.1,life:.8,w:24,rot:rnd(-1.1,1.1),d:e.d*1.1})}break;
   case'orbit':e.oa+=dt*1.9;for(let k=0;k<e.orbN;k++){const a=e.oa+k*TAU/e.orbN,ox=e.x+Math.cos(a)*(e.r+55),oy=e.y+Math.sin(a)*(e.r+55);if(Math.hypot(P.x-ox,P.y-oy)<16)damageMe(e.d*.6)}break;
   case'pull':if(m.act>0){m.act-=dt;if(d>e.r+20){P.x+=dx/d*150*dt;P.y+=dy/d*150*dt}if(Math.random()<.5){const a=rnd(0,TAU);F.push({x:e.x+Math.cos(a)*170,y:e.y+Math.sin(a)*170,vx:-Math.cos(a)*170,vy:-Math.sin(a)*170,l:.9,c:e.bc})}}else if(m.t<=0){m.t=7.5*cd;m.act=1.6}break;
   case'rain':if(m.t<=0){m.t=3.8*cd;const k=6+Math.floor(e.bi/2);for(let i=0;i<k;i++)Zn.push({x:P.x+rnd(-260,260),y:P.y+rnd(-200,200),r:46,t:0,delay:.9+i*.12,life:.3,dmg:e.d*.9,c:'#ff7a2f'})}break;
   case'wall':if(m.t<=0){m.t=5.6*cd;const a0=rnd(0,TAU),ux=Math.cos(a0),uy=Math.sin(a0),gap=Math.floor(rnd(-5,6));for(let i=-9;i<=9;i++){if(Math.abs(i-gap)<=1)continue;S.push({x:P.x+ux*380-uy*i*32,y:P.y+uy*380+ux*i*32,vx:-ux*125,vy:-uy*125,l:6,d:e.d*.7,c:e.bc})}}break;
   case'freeze':if(m.t<=0){m.t=7*cd;Zn.push({x:e.x,y:e.y,r:210,t:0,delay:1,life:.3,dmg:e.d*.6,c:'#7ff9ff',frz:1})}break;
   case'dark':if(m.t<=0){m.t=11*cd;P.dark=4.5;msgL=['LIGHTS OUT!'];msgT=1.4}break;
   case'quake':if(m.act>0){m.act-=dt;m.f-=dt;if(m.f<=0){m.f=.5;m.n=(m.n||0)+1;ring(e,18,130,m.n*.17)}}else if(m.t<=0){m.t=6.5*cd;m.act=1.6;m.f=0}break;
   case'curse':if(m.t<=0){m.t=10*cd;P.rev=3.5;msgL=['CURSED! CONTROLS REVERSED'];msgT=1.6}break;
   case'fury':e.s0=e.s0||e.s;e.s=e.s0*(1+(1-Math.max(0,e.hp/e.max))*1.1);break;
   case'trail':if(m.t<=0){m.t=.45;Zn.push({x:e.x,y:e.y,r:30,t:0,delay:.15,life:4,dmg:e.d*.25,c:'#8fd13a'})}break}}}
// ---------- update ----------
function update(dt){t+=dt;qcd-=dt;for(const q of QB)q.l-=dt;QB=QB.filter(q=>q.l>0&&E.includes(q.e));for(const k of TRK)if(P.edge[k]>0)P.edge[k]-=dt;msgT-=dt;bossWait-=dt;shake-=dt;mapFade-=dt;if(P.keys>KEYN)P.keys=KEYN;P.inv-=dt;P.dark-=dt;P.rev-=dt;P.slowT-=dt;P.cd-=dt;P.dash-=dt;P.rage-=dt;P.hp=Math.min(P.max,P.hp+P.regen*dt);
 let mx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),my=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 if(stick){mx=(stick.x-stick.ox)/50;my=(stick.y-stick.oy)/50}
 if(P.rev>0){mx=-mx;my=-my}
 const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}if(l>.1){P.dx=mx/Math.min(l,1);P.dy=my/Math.min(l,1)}
 let sp=P.spd;if(MAP.mud.some(m=>Math.hypot(P.x-m.x,P.y-m.y)<m.r))sp*=.55;if(P.slowT>0)sp*=.5;
 if(P.dash>0){P.x+=P.dx*700*dt;P.y+=P.dy*700*dt;P.vx=P.dx*300;P.vy=P.dy*300}
 else{const k=Math.min(1,dt*(MAP.haz=='ice'?2.2:40));P.vx+=(mx*sp-P.vx)*k;P.vy+=(my*sp-P.vy)*k;P.x+=P.vx*dt;P.y+=P.vy*dt}
 if(MAP.haz=='grav')for(const w of MAP.wells){const dx=w.x-P.x,dy=w.y-P.y,q=Math.hypot(dx,dy);if(q<420){if(q>30){const f=(1-q/420)*110;P.x+=dx/q*f*dt;P.y+=dy/q*f*dt}else damageMe(10)}}
 if(MAP.haz=='lava'){hz-=dt;if(hz<=0){hz=rnd(2.2,3.6);const a=rnd(0,TAU),q=rnd(60,300);let x=P.x+Math.cos(a)*q,y=P.y+Math.sin(a)*q;const dd=Math.hypot(x,y);if(dd>R-60){x*=(R-60)/dd;y*=(R-60)/dd}Zn.push({x,y,r:48,t:0,delay:1.1,life:3.5,dmg:6+wave*.4,c:MAP.acc})}}
 for(const w of MAP.str)if(w.t=='tower'){const ax=P.x-w.x,ay=P.y-w.y-6,q=Math.hypot(ax,ay),m=26;if(q<m&&q>0){P.x=w.x+ax/q*m;P.y=w.y+6+ay/q*m}}
 const pd=Math.hypot(P.x,P.y);if(pd>R-16){P.x*=(R-16)/pd;P.y*=(R-16)/pd}
 const ws=wstat(),n=P.axes,rage=P.rage>0?1.7:1,len=ws.len*P.reach,spin=ws.spd*P.spin*rage;P.a+=spin*dt;
 const dmg=ws.dmg*P.pow*rage,ed=P.edge;
 spawnT-=dt;if(queue.length&&spawnT<=0&&E.length<140){for(let i=0;i<Math.min(5,1+Math.floor(wave/4))&&queue.length;i++)spawn(queue.shift());spawnT=Math.max(.3,.9-wave*.03)}
 if(P.throw){P.tt-=dt;if(P.tt<=0&&E.length){P.tt=1.6/(1+(P.throw-1)*.25);let b=E.reduce((a,e)=>Math.hypot(e.x-P.x,e.y-P.y)<Math.hypot(a.x-P.x,a.y-P.y)?e:a);const a0=Math.atan2(b.y-P.y,b.x-P.x);sfx('throw');for(const o of(P.fan>1?[-.28,0,.28]:[0])){const a=a0+o;S.push({x:P.x,y:P.y,vx:Math.cos(a)*420,vy:Math.sin(a)*420,l:1.2,mine:1,d:dmg*1.2,seen:new Set()})}}}
 for(const e of E){e.hit-=dt;e.flash-=dt;e.slow-=dt;e.st-=dt;
  if(e.burn>0){e.burn-=dt;if(!(e.shield>0)&&!e.sealed)e.hp-=dmg*(.5)*dt*(1-(e.dr||0))}
  if(e.boss)bossAI(e,dt);
  if(e.tot)totTick(e,dt);const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;let s=e.s*(e.slow>0?.45:1),ux=dx/d,uy=dy/d;if(e.feed&&e.own&&E.includes(e.own)){const fx=e.own.x-e.x,fy=e.own.y-e.y,fd=Math.hypot(fx,fy)||1;ux=fx/fd;uy=fy/fd;if(fd<e.own.r+10){e.own.hp=Math.min(e.own.max,e.own.hp+e.own.max*.03);e.hp=0;e.noDrop=1;F.push({x:e.x,y:e.y-8,vx:0,vy:-40,l:.8,c:'#c8c8ff',txt:'DEVOURED'})}}
  if(MAP.mud.length&&MAP.mud.some(m=>Math.hypot(e.x-m.x,e.y-m.y)<m.r))s*=.75;
  if(!e.boss&&!e.tot)wacky(e,dt,d,ux,uy);
  if(e.dz>0){e.dz-=dt;s=0}
  if(e.shoot&&e.st<=0&&d<420){e.st=2.6;e.sc=(e.sc||0)+1;if(e.k=='fiend'&&e.sc%3==0){say2(e,'Embrace the flame!');for(const o of[-.35,0,.35]){const a=Math.atan2(uy,ux)+o;S.push({x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,l:3,d:e.d*.6})}}else{S.push({x:e.x,y:e.y,vx:ux*180,vy:uy*180,l:3,d:e.d*.8});quip(e)}sfx('shoot')}
  if(e.shoot&&d<220)s*=-.4;
  if(e.charge&&e.st<=0&&d<300&&!(e.dz>0)&&!(e.blk>0)){e.st=3;e.vx=ux*420;e.vy=uy*420;e.ch=1}
  if(e.ch&&Math.hypot(e.vx,e.vy)<70){e.ch=0;if(e.k=='bull'){e.dz=1.5;say2(e,'The abyss... spins...')}}
  if(e.boss&&e.keep){if(d<260)s=-e.s*.7;else if(d<340)s=0}
  e.x+=(ux*s+e.vx)*dt;e.y+=(uy*s+e.vy)*dt;e.vx*=Math.pow(.05,dt);e.vy*=Math.pow(.05,dt);
  if(!e.ghost)for(const w of MAP.str)if(w.t=='tower'){const ax=e.x-w.x,ay=e.y-w.y-6,q=Math.hypot(ax,ay),m=14+e.r*.7;if(q<m&&q>0){e.x=w.x+ax/q*m;e.y=w.y+6+ay/q*m}}
  if(e.boss){const q=Math.hypot(e.x,e.y);if(q>R-50){e.x*=(R-50)/q;e.y*=(R-50)/q}}
  if(!e.ghost)for(const o of E){if(o===e)break;const ox=e.x-o.x,oy=e.y-o.y,q=Math.hypot(ox,oy),m=e.r+o.r;if(q<m&&q>0){const p=(m-q)/q*.5;e.x+=ox*p;e.y+=oy*p;o.x-=ox*p;o.y-=oy*p}}
  if(e.tot){e.x=e.hx;e.y=e.hy}
  if(d<e.r+14&&!(e.blk>0)&&!e.tot){if(P.inv<=0)quip(e);damageMe(e.d)}
  if(e.hit<=0&&!(e.blk>0)&&d<len+e.r+8){const ea=Math.atan2(-dy,-dx);for(let i=0;i<n;i++){const off=P.a+i*TAU/n;let diff=Math.atan2(Math.sin(ea-off),Math.cos(ea-off));
    if(Math.abs(diff)<.55+e.r/d){hurt(e,dmg,ws.c);e.hit=Math.min(.45,4.4/(spin*n));if(!e.boss){e.x-=ux*14;e.y-=uy*14}
     if(ed.fire>0||P.burn)e.burn=2;if(ed.frost>0)e.slow=1.5;
     if(ed.storm>0){let z=0;for(const o of E)if(o!==e&&z<2&&Math.hypot(o.x-e.x,o.y-e.y)<130){hurt(o,dmg*.5,'#fff25a');F.push({x:e.x,y:e.y,x2:o.x,y2:o.y,vx:0,vy:0,l:.12,c:'#fff25a'});z++}}
     break}}}}
 for(const s of S){if(s.h){const a=Math.atan2(P.y-s.y,P.x-s.x),ca=Math.atan2(s.vy,s.vx),df=Math.atan2(Math.sin(a-ca),Math.cos(a-ca)),na=ca+Math.max(-1.6*dt,Math.min(1.6*dt,df)),q=Math.hypot(s.vx,s.vy);s.vx=Math.cos(na)*q;s.vy=Math.sin(na)*q}
  s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;
  if(s.mine){for(const e of E)if(!s.seen.has(e)&&Math.hypot(e.x-s.x,e.y-s.y)<e.r+12){s.seen.add(e);hurt(e,s.d,'#fff')}}
  else if(Math.hypot(P.x-s.x,P.y-s.y)<18){damageMe(s.d);s.l=0}
  else if(Math.hypot(P.x-s.x,P.y-s.y)<len+6){const sa=Math.atan2(s.y-P.y,s.x-P.x);for(let i=0;i<n;i++)if(Math.cos(sa-P.a-i*TAU/n)>.9){s.l=0;break}}}
 S=S.filter(s=>s.l>0);if(S.length>500)S.length=500;
 for(const z of Zn){z.t+=dt;if(z.t>=z.delay&&z.t<z.delay+z.life&&Math.hypot(P.x-z.x,P.y-z.y)<z.r+10){damageMe(z.dmg);if(z.frz)P.slowT=3}}Zn=Zn.filter(z=>z.t<z.delay+z.life);
 for(const b of B){b.t+=dt;if(b.o){b.x=b.o.x;b.y=b.o.y}if(b.t<b.delay-.35)b.a=Math.atan2(P.y-b.y,P.x-b.x);else if(b.t>=b.delay)b.a+=b.rot*dt;
  if(b.t>=b.delay&&b.t<b.delay+b.life){const dx=Math.cos(b.a),dy=Math.sin(b.a),rx=P.x-b.x,ry=P.y-b.y;if(rx*dx+ry*dy>0&&Math.abs(rx*dy-ry*dx)<b.w/2+12)damageMe(b.d)}}
 const dead=E.filter(e=>e.hp<=0);E=E.filter(e=>e.hp>0);dead.forEach(die);B=B.filter(b=>b.t<b.delay+b.life&&(!b.o||E.includes(b.o)));
 for(const o of D){o.age+=dt;const dx=P.x-o.x,dy=P.y-o.y,d=Math.hypot(dx,dy)||1;
  if(o.pull||(o.k=='xp'&&d<P.mag)){o.x+=dx/d*460*dt;o.y+=dy/d*460*dt}
  if(d<24&&!(o.k=='w'&&o.age<.4)&&!(o.k=='key'&&P.keys>=KEYN)){o.got=1;take(o)}}
 D=D.filter(o=>!o.got&&(o.k=='xp'||o.k=='chest'||o.k=='tres'||o.k=='w'||o.k=='key'||o.age<25));
 for(const a of MAP.art)if(!a.got&&Math.hypot(P.x-a.x,P.y-a.y)<30){a.got=1;takeRelic(a.t)}
 for(const w of MAP.str)if(!w.u&&w.t!='tower'&&Math.hypot(P.x-w.x,P.y-w.y)<38){w.u=1;if(w.t=='shrine'){P.hp=Math.min(P.max,P.hp+P.max*.5);say('Shrine: +50% health');sfx('shrine')}else{const k=TRK[Math.floor(Math.random()*TRK.length)];P.edge[k]=Math.min(60*P.em,P.edge[k]+45*P.em);P.last=k;say('Altar: '+TR[k].n+' for '+Math.ceil(P.edge[k])+'s');sfx('pick',k)}}
 if(MAP.portal&&MAP.portal.on&&!DG&&Math.hypot(P.x-MAP.portal.x,P.y-MAP.portal.y)<34){if(P.keys>=KEYN){P.keys-=KEYN;enterDG();return}else if(!(P.kn>t)){P.kn=t+2;say('Portal locked: need '+KEYN+' keys ('+P.keys+'/'+KEYN+')');sfx('blip',20)}}
 for(const f of F){f.x+=f.vx*dt;f.y+=f.vy*dt;f.l-=dt}F=F.filter(f=>f.l>0);
 if(state=='play'){if(pend){levelUp()}else if(!queue.length&&!E.length&&bossWait<=0){D.forEach(o=>{if(o.k=='xp')o.pull=1});if(DG){dgClear();return}if(wave>=MAXW){win();return}next();checkStory()}}}
function wacky(e,dt,d,ux,uy){const k=e.k;e.wt=(e.wt==null?rnd(2,5):e.wt)-dt;
 if(k=='imp'){e.s2=(e.s2||0)+dt;if(!e.boss&&(e.gz=(e.gz||0)-dt)<=0){e.gz=.3;for(const o of D)if(o.k=='xp'&&!o.pull&&Math.hypot(o.x-e.x,o.y-e.y)<26&&(e.gm||0)<5){o.got=1;e.gm=(e.gm||0)+o.v;if(!e.sq){e.sq=1;say2(e,'Mortal gems... mine!')}break}}}
 else if(k=='behemoth'){if(e.wt<=0&&d<260){e.wt=rnd(4,6);Zn.push({x:e.x,y:e.y,r:84,t:0,delay:.9,life:.25,dmg:e.d*.7,c:'#ff9a3a'});say2(e,'Crushed beneath hell!')}}
 else if(k=='wraith'){if(e.wt<=0&&d>380){e.wt=rnd(8,12);const a=Math.atan2(-P.dy,-P.dx)+rnd(-.9,.9);burst(e.x,e.y,'#b8a2f0',8);e.x=P.x+Math.cos(a)*300;e.y=P.y+Math.sin(a)*300;e.st=Math.max(e.st||0,.8);burst(e.x,e.y,'#b8a2f0',8)}}
 else if(k=='garg'){if(e.blk>0){e.blk-=dt;e.vx=e.vy=0;if(e.blk<=0){e.st=0;say2(e,'Fall, mortal... fall!')}}else if(e.wt<=0&&d<420){e.wt=rnd(5,7);e.blk=1.2;e.vx=e.vy=0;say2(e,'I sleep... I wake...')}}
 else if(k=='knight'){if(!e.nk&&e.hp<e.max*.5){e.nk=1;e.s*=1.6;e.d*=.8;say2(e,'I shed this mortal steel')}}
 else if(k=='lich'){if(e.wt<=0&&E.length<110){e.wt=rnd(5,7);spawn(0,e.x+rnd(-20,20),e.y+rnd(-20,20),true);say2(e,'Rise, children of ash!')}}
 else if(k=='hound'){if(e.howl>0){e.howl-=dt;e.s0=e.s0||e.s;e.s=e.s0*1.35;if(e.howl<=0)e.s=e.s0}}}
function say(s){msgL=[s.toUpperCase()];msgT=1.6}
function take(o){if(o.k=='tres'){treasure();return}
 if(o.k=='xp'){sfx('gem');P.xp+=o.v*P.xpm;while(P.xp>=P.need){P.xp-=P.need;P.lv++;P.need=Math.round(P.need*1.26+10);P.max+=6;P.hp+=6;pend++}}
 if(o.k=='hp'){P.hp=Math.min(P.max,P.hp+35);say('+35 health');sfx('heal')}
 if(o.k=='bomb'){E.forEach(e=>hurt(e,e.boss?150:80+wave*12,'#ff7a2f'));burst(P.x,P.y,'#ff7a2f',80);shake=.4;say('Bomb!');sfx('bomb')}
 if(o.k=='key'){P.keys=Math.min(KEYN,P.keys+1);say('Rift key '+P.keys+'/'+KEYN);sfx('pick','storm');if(P.keys>=KEYN)ensurePortal()}
 if(o.k=='mag'){D.forEach(i=>{if(i.k=='xp')i.pull=1});say('Magnet!');sfx('mag')}
 if(o.k=='rage'){P.rage=8;say('Rage! 8 seconds');sfx('rage')}
 if(o.k=='chest'){pend+=2;say('Boss chest: 2 free upgrades');sfx('chest')}
 if(o.k=='w'){P.edge[o.v]=Math.min(60*P.em,P.edge[o.v]+30*P.em);P.last=o.v;sfx('pick',o.v);say(TR[o.v].n+' for '+Math.ceil(P.edge[o.v])+'s')}}
const UP={
 pow:{n:'Sharper blades',d:l=>'+12% damage',f:l=>P.pow+=.12},
 reach:{n:'Longer handles',d:l=>'+6% reach',f:l=>P.reach+=.06},
 spin:{n:'Faster spin',d:l=>'+6% spin speed',f:l=>P.spin+=.06},
 boots:{n:'Swift boots',d:l=>'+6% move speed',f:l=>P.spd+=12},
 hide:{n:'Thick hide',d:l=>'+18 max health and heal that much',f:l=>{P.max+=18;P.hp+=18}},
 throw:{n:'Throwing axe',d:l=>l==1?'Throws an axe at the nearest enemy':'Throws a little faster',f:l=>P.throw++},
 regen:{n:'Troll blood',d:l=>'Regain +0.8 health per second',f:l=>P.regen+=.8},
 loot:{n:'Loot sense',d:l=>'+45% gem pull range',f:l=>P.mag+=38}};
const EVO={
 whirl:{n:'Whirlwind',need:{spin:3,reach:3},d:'Gain 1 more axe (3 total)',f:()=>P.axes+=1},
 frenzy:{n:'Blood frenzy',need:{pow:3,regen:2},d:'Every kill heals 0.8 health',f:()=>P.vamp+=.8},
 fan:{n:'Axe fan',need:{throw:2,pow:3},d:'Throw three axes at once',f:()=>P.fan=3},
 iron:{n:'Iron skin',need:{hide:3,regen:2},d:'Take 20% less damage',f:()=>P.armor=Math.min(P.armor,.8)},
 greed:{n:'Gem storm',need:{loot:2,boots:3},d:'+35% XP from gems',f:()=>P.xpm+=.35}};
const optsEl=document.getElementById('opts');
function show(html){optsEl.hidden=true;document.getElementById('wrap').appendChild(optsEl);ov.innerHTML='<div class="box">'+html+'</div>';ov.hidden=false}
function btn(label,fn,cls){const b=document.createElement('button');b.innerHTML=label;b.onclick=fn;if(cls)b.className=cls;ov.firstChild.appendChild(b);return b}
function resume(){ov.hidden=true;state='play';stick=null;for(const k in keys)delete keys[k]}
function pool(){const evo=Object.keys(EVO).filter(k=>!P.evo[k]&&Object.entries(EVO[k].need).every(([a,b])=>(P.up[a]||0)>=b));
 const out=[];if(evo.length)out.push({id:evo[Math.floor(Math.random()*evo.length)],evo:1});
 for(const k of Object.keys(UP).sort(()=>Math.random()-.5)){if(out.length>=3)break;out.push({id:k})}return out}
function axTxt(sep){sep=sep||' · ';const a=[P.axes+' axes'];for(const k of TRK)if(P.edge[k]>0)a.push(TR[k].n.split(' ')[0]+' '+Math.ceil(P.edge[k])+'s');return a.join(sep)}
function buildHTML(){let h='<p class="build"><b>Goal:</b> recover the Sunstone. Shards '+Math.floor((wave-1)/10)+'/10<br><b>Axes:</b> '+axTxt()+'<br><b>Upgrades:</b> '+(Object.keys(P.up).map(k=>UP[k].n+' '+P.up[k]).join(', ')||'none yet')+'<br><b>Relics:</b> '+(Object.keys(P.relics).map(k=>RELICS[k].n+' x'+P.relics[k]).join(', ')||'none yet')+'<br><b>Treasures:</b> '+(Object.keys(P.items).map(k=>ITEMS[k].n).join(', ')||'none yet');
 const ev=Object.keys(P.evo).map(k=>EVO[k].n);if(ev.length)h+='<br><b>Evolved:</b> '+ev.join(', ');
 const left=Object.keys(EVO).filter(k=>!P.evo[k]).map(k=>EVO[k].n+' ('+Object.entries(EVO[k].need).map(([a,b])=>UP[a].n+' '+Math.min(P.up[a]||0,b)+'/'+b).join(', ')+')');
 return h+'<br><b>Evolutions to unlock:</b> '+left.join('; ')+'</p>'}
function levelUp(){state='up';buzz(30);sfx('level');show('<h1>Level '+P.lv+'</h1><p>Pick one upgrade</p>');const opts=pool(),at=performance.now();
 opts.forEach(o=>{const cur=P.up[o.id]||0;
  if(o.evo)btn(EVO[o.id].n+'<small>Evolution: '+EVO[o.id].d+'</small>',()=>{if(performance.now()-at<350)return;P.evo[o.id]=1;EVO[o.id].f();pend--;pend?levelUp():resume()},'evo');
  else btn(UP[o.id].n+'<small>Lv '+cur+' to '+(cur+1)+': '+UP[o.id].d(cur+1)+'</small>',()=>{if(performance.now()-at<350)return;P.up[o.id]=cur+1;UP[o.id].f(cur+1);pend--;pend?levelUp():resume()})})}
function best(){try{return +localStorage.getItem('whirlaxe-best')||0}catch(e){return 0}}
function over(){state='over';buzz(200);sfx('over');const b=Math.max(best(),wave);try{localStorage.setItem('whirlaxe-best',b)}catch(e){}
 show('<h1>The demons got you</h1><p>Wave '+wave+' of '+MAXW+' | '+kills+' kills | level '+P.lv+'<br>Best wave: '+b+'</p><p>Ember flickers in your satchel. Emberfall grows colder. Rise again, warden.</p>'+buildHTML());
 const cp=loadCP();if(cp)btn('Retry from wave '+(cp.wave+1)+'<small>Checkpoint at the start of the map, with the build you had then</small>',()=>{go(cp)});
 btn('New run',()=>{go(null)})}
function win(){state='over';try{localStorage.setItem('whirlaxe-best',MAXW)}catch(e){}
 show('<h1>The Sunstone is whole</h1>'+ENDING.map(x=>'<p>'+x+'</p>').join('')+'<p>'+MAXW+' waves cleared with '+kills+' kills.</p>'+buildHTML());btn('New run',()=>{go(null)})}
function pause(){if(state=='play'){state='pause';show('<h1>Paused</h1>'+buildHTML());const kb=btn('Keep fighting',resume);ov.firstChild.insertBefore(optsEl,kb);optsEl.hidden=false}else if(state=='pause')resume()}
pauseEl.onclick=e=>{e.target.blur();pause()};
dashEl.addEventListener('pointerdown',e=>{e.preventDefault();dash()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state=='play')pause()});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=1;if(k.startsWith('arrow')||(k==' '&&state=='play'))e.preventDefault();if(k==' ')dash();if(k=='p'||k=='escape')pause()});
addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);addEventListener('blur',()=>{if(state=='play')pause()});
cv.addEventListener('pointerdown',e=>{if(stick){dash();return}stick={id:e.pointerId,ox:e.offsetX,oy:e.offsetY,x:e.offsetX,y:e.offsetY};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(stick&&e.pointerId==stick.id){stick.x=e.offsetX;stick.y=e.offsetY}});
for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(stick&&e.pointerId==stick.id)stick=null});
// ---------- render ----------
function drawFloor(cx,cy){const TS=8*PIX,hw=W/Z/2+TS,hh=H/Z/2+TS,i0=Math.floor((cx-hw)/TS),i1=Math.ceil((cx+hw)/TS),j0=Math.floor((cy-hh)/TS),j1=Math.ceil((cy+hh)/TS);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*TS,y=j*TS,d=Math.hypot(x+TS/2,y+TS/2);if(d>=R+TS*2)continue;
  if(d<R-TS){const r=h2(i+MAP.m*97,j),v=r<.7?0:r<.9?1:r<.97?2:3;g.drawImage(MAP.tiles[v],x,y,TS,TS);const q=h2(i*3+11,j*7+5);if(q<.04){const dc=MAP.decor[Math.floor(q/.04*4)%4];g.drawImage(dc,x+snap((TS-dc.width*PIX)/2),y+snap((TS-dc.height*PIX)/2),dc.width*PIX,dc.height*PIX)}}
  else g.drawImage(MAP.wall[(i+j)&1],x,y,TS,TS)}}
const FL=new WeakMap();
function flipSpr(c){let o=FL.get(c);if(!o){o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);FL.set(c,o)}return o}
function drawEnemy(e){const a=Math.atan2(P.y-e.y,P.x-e.x),cx=Math.cos(a),ex=cx<-.35?-1:cx>.35?1:0,fr=Math.floor((t+e.ph)*6)%2;
 let spr=e.boss?bossDef(e.bi).spr:e.tot?totSpr(e,fr):enemySpr(e,ex,fr);if((e.k=='hound'||e.k=='bull')&&!e.boss&&cx<0)spr=flipSpr(spr);const bob=e.boss?Math.round(Math.sin(t*3))*PIX:0,w=spr.width*PIX,h=spr.height*PIX,x=snap(e.x-w/2),y=snap(e.y-h/2)+bob;
 g.fillStyle='rgba(0,0,0,.28)';g.fillRect(snap(e.x)-Math.round(e.r*.8/PIX)*PIX,snap(e.y+h/2)-PIX*2,Math.round(e.r*1.6/PIX)*PIX,PIX*2);
 g.globalAlpha=e.tk=='decoy'?.62+Math.sin(t*9)*.15:e.ghost?.65:(e.blk>0?.25:1);if(e.tk=='heart'&&E.includes(e.own)){g.globalAlpha=.5;pline(e.x,e.y,e.own.x,e.own.y,'#ff4ad0',PIX);g.globalAlpha=1}if(e.sealed&&e.boss){g.globalAlpha=.8}g.drawImage(spr,x,y,w,h);
 if(e.flash>0){g.globalAlpha=.8;g.drawImage(sil(spr,'#fff'),x,y,w,h)}else if(e.slow>0){g.globalAlpha=.5;g.drawImage(sil(spr,'#6fd6ff'),x,y,w,h)}
 g.globalAlpha=1;if(e.boss&&e.sealed){wring(e.x,e.y,e.r+8+Math.round(Math.sin(t*6)*2),PIX,'#ff5a4a')}if(e.boss&&e.crack){wring(e.x,e.y,e.r+8,PIX,'#ffd24a')}
 if(e.shield>0){wring(e.x,e.y,e.r+12,PIX,'#6fd6ff')}
 if(e.boss){for(const m of e.mech){if(m.k=='charge'&&m.w>0)wtext('!!',e.x,e.y-h/2-14,12,'#ff4a3a','center');if(m.k=='orbit')for(let k=0;k<e.orbN;k++){const o=e.oa+k*TAU/e.orbN;dsp(SP.orb,e.x+Math.cos(o)*(e.r+55),e.y+Math.sin(o)*(e.r+55))}}}
 if(e.burn>0){g.fillStyle='#ff7a2f';g.fillRect(snap(e.x)-PIX,snap(e.y-e.r)-PIX*2,PIX*2,PIX*2)}
 if(!e.boss&&e.hp<e.max){const bw=Math.round(e.r*1.6/PIX)*PIX,bx=snap(e.x)-bw/2,by=y+h+PIX;g.fillStyle='#000';g.fillRect(bx-PIX,by-PIX,bw+PIX*2,PIX*3);g.fillStyle='#8a2a2a';g.fillRect(bx,by,bw,PIX);g.fillStyle='#ff5a4a';g.fillRect(bx,by,Math.round(bw*Math.max(0,e.hp/e.max)/PIX)*PIX,PIX)}}
function drawHero(){const ws=wstat(),len=ws.len*P.reach,n=P.axes;
 for(let i=0;i<n;i++){const a0=P.a+i*TAU/n;g.globalAlpha=1;for(let k=1;k<=12;k++){g.globalAlpha=.32*(1-k/13);g.fillStyle=ws.c;const aa=a0-k*.075;g.fillRect(snap(P.x+Math.cos(aa)*len)-PIX,snap(P.y+Math.sin(aa)*len)-PIX,PIX*2,PIX*2)}}
 g.globalAlpha=1;
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(snap(P.x)-12,snap(P.y)+14,24,4);
 for(let i=0;i<n;i++){const a=P.a+i*TAU/n,dx=Math.cos(a),dy=Math.sin(a);pline(P.x+dx*14,P.y+dy*14,P.x+dx*(len-14),P.y+dy*(len-14),'#a8703c',6);const idx=Math.round((((a%TAU)+TAU)%TAU)/TAU*24)%24;dsp(headSpr(ws.c,idx),P.x+dx*(len-24),P.y+dy*(len-24))}
 const sp=Math.hypot(P.vx,P.vy),mv=sp>30&&Math.floor(t*10)%2?1:0;if(sp>30){const ca=P.vx/sp,sa=P.vy/sp;if(Math.abs(ca)>.6){P.fd=2;P.fl=ca<0?1:0}else{P.fd=sa>0?0:1}}if(P.inv>0&&Math.sin(t*40)>0)g.globalAlpha=.4;dsp(heroFor(P.rage>0?1:0,mv,P.fd||0,P.fd==2?P.fl||0:0),P.x,P.y);g.globalAlpha=1}
function drawHUD(){g.setTransform(DPR*HS,0,0,DPR*HS,0,0);g.imageSmoothingEnabled=false;
 const HW=W/HS,L=Math.round(4+SA.l/HS),T=Math.round(4+SA.t/HS),RT=Math.round(HW-4-SA.r/HS),bw=Math.max(40,Math.min(80,Math.floor(RT-L-52))),hpf=Math.max(0,P.hp/P.max);
 g.fillStyle='#000';g.fillRect(L-1,T-1,bw+2,9);g.fillStyle='#5a1a1a';g.fillRect(L,T,bw,7);g.fillStyle='#e8544a';g.fillRect(L,T,Math.round(bw*hpf),7);g.fillStyle='#ff8a80';g.fillRect(L,T,Math.round(bw*hpf),1);
 g.fillStyle='#000';g.fillRect(L-1,T+9,bw+2,5);g.fillStyle='#124a42';g.fillRect(L,T+10,bw,3);g.fillStyle='#52e0c4';g.fillRect(L,T+10,Math.round(bw*Math.min(1,P.xp/P.need)),3);
 htext(Math.ceil(Math.max(0,P.hp))+'/'+P.max,L,T+16,8,'#fff');htext('LV '+P.lv+'  '+P.axes+' AXES',L,T+32,8,'#fff');{let ey=T+48;for(const k of TRK)if(P.edge[k]>0){htext(TR[k].n.toUpperCase()+' '+Math.ceil(P.edge[k]),L,ey,7,TR[k].c);ey+=15}}
 htext(DG?'RIFT ROUND '+DG.round+'/3':'WAVE '+wave+'/'+MAXW,RT,T,9,'#ffcf5a','right');htext(MAP.n.toUpperCase(),RT,T+16,7,'#e8f4ec','right');htext(kills+' KILLS',RT,T+31,8,'#fff','right');htext('SHARDS '+Math.floor((wave-1)/10)+'/10',RT,T+47,8,'#ffd24a','right');htext('KEYS '+Math.min(P.keys,99)+'/'+KEYN,RT,T+63,8,P.keys>=KEYN?'#7dff9a':'#ffe9a0','right');
 const bo=E.find(e=>e.boss);if(bo){const bww=Math.round(Math.min(150,HW-16)),bx=Math.round(HW/2-bww/2),by=T+104;htext(bo.name.toUpperCase(),HW/2,by-16,7,'#fff','center');g.fillStyle='#000';g.fillRect(bx-1,by-1,bww+2,7);g.fillStyle='#4a1020';g.fillRect(bx,by,bww,5);g.fillStyle=bo.shield>0?'#6fd6ff':bo.rage?'#ff4a3a':'#d84364';g.fillRect(bx,by,Math.round(bww*Math.max(0,bo.hp/bo.max)),5)}
 const HH=H/HS,mr=18,mx=L+mr+1,my=Math.round(HH-SA.b/HS)-mr-5,msc=(mr-2)/R,dot=(x,y,c,z)=>{g.fillStyle=c;g.fillRect(mx+Math.round(x*msc)-(z>>1),my+Math.round(y*msc)-(z>>1),z,z)};
 if(P.rev>0)ptext('CONTROLS REVERSED',HW/2,HH-30,8,'#d9a0ff','center');
 if(P.slowT>0)ptext('FROZEN',HW/2,HH-40,8,'#7ff9ff','center');
 if(P.dark>0){const a=Math.min(1,P.dark),gr=g.createRadialGradient(HW/2,HH/2,26,HW/2,HH/2,60);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,'+(.94*a)+')');g.fillStyle=gr;g.fillRect(0,0,HW,HH)}
 g.globalAlpha=.6;udisc(mx,my,mr,'#000');g.globalAlpha=1;uring(mx,my,mr,1,'#9fb3a8');
 for(const a of MAP.art)if(!a.got)dot(a.x,a.y,'#ffd24a',2);for(const w of MAP.wells)dot(w.x,w.y,'#b388ff',3);for(const w of MAP.str)if(w.t!='tower'&&!w.u)dot(w.x,w.y,w.t=='shrine'?'#7dffb0':'#ff9a3c',2);if(MAP.portal&&MAP.portal.on&&Math.floor(t*3)%2==0)dot(MAP.portal.x,MAP.portal.y,'#ff7ad9',5);if(bo)dot(bo.x,bo.y,'#ff4a6a',3);dot(P.x,P.y,'#fff',2);
 if(!coarse)htext(P.cd>0?'DASH RECHARGING':'DASH READY',L,my-mr-17,7,P.cd>0?'#d6e6dc':'#ffbf3f');
 {let na=null,nd2=1e9;for(const a of MAP.art)if(!a.got){const dd=Math.hypot(a.x-P.x,a.y-P.y);if(dd<nd2){nd2=dd;na=a}}
 if(na){const dx=(na.x-P.x)/PIX,dy=(na.y-P.y)/PIX;if(Math.abs(dx)>HW/2-6||Math.abs(dy)>HH/2-6){const an=Math.atan2(dy,dx),c=Math.cos(an),sn=Math.sin(an),tt=Math.min((HW/2-9)/(Math.abs(c)||1e-6),(HH/2-9)/(Math.abs(sn)||1e-6)),px=HW/2+c*tt,py=HH/2+sn*tt;for(let i=0;i<3;i++){g.globalAlpha=1-i*.3;g.fillStyle='#ffd24a';g.fillRect(Math.round(px-c*i*3)-1,Math.round(py-sn*i*3)-1,3,3)}g.globalAlpha=1;ptext(Math.round(nd2/10)+'M',Math.round(px-c*13),Math.round(py-sn*13)-3,6,'#ffd24a','center')}}}
 {const pr=MAP.portal;if(pr&&pr.on&&!DG){const dd=Math.hypot(pr.x-P.x,pr.y-P.y),dx=(pr.x-P.x)/PIX,dy=(pr.y-P.y)/PIX;if(Math.abs(dx)>HW/2-6||Math.abs(dy)>HH/2-6){const an=Math.atan2(dy,dx),c=Math.cos(an),sn=Math.sin(an),tt=Math.min((HW/2-9)/(Math.abs(c)||1e-6),(HH/2-9)/(Math.abs(sn)||1e-6)),px=HW/2+c*tt;let py=HH/2+sn*tt;if(px>HW-80&&py<100)py=100;if(px<110&&py<84)py=84;for(let i=0;i<4;i++){g.globalAlpha=1-i*.22;g.fillStyle='#ff7ad9';g.fillRect(Math.round(px-c*i*3)-2,Math.round(py-sn*i*3)-2,4,4)}g.globalAlpha=1;ptext('PORTAL '+Math.round(dd/10)+'M'+(P.keys>=KEYN?'':' '+P.keys+'/'+KEYN),Math.round(Math.max(40,Math.min(HW-40,px-c*20))),Math.round(py-sn*20)-3,6,'#ff7ad9','center')}}}
 for(const q of QB){if(!q.z||t>q.zt){q.z=zbake(q.s,q.e.boss);q.zt=t+.2}const cc=q.z,bw2=cc.width,bh=cc.height,jx=Math.floor(t*18)%9==0?1:0;let bx=Math.round(HW/2+(q.e.x-P.x)/PIX-bw2/2),by2=Math.round(HH/2+(q.e.y-P.y)/PIX-q.e.r/PIX-bh-2);bx=Math.max(3,Math.min(HW-bw2-3,bx));by2=Math.max(3,Math.min(HH-bh-3,by2));g.globalAlpha=q.l<.3?q.l/.3:1;g.drawImage(cc,bx+jx,by2);g.globalAlpha=1}
 if(msgT>0){let y=Math.round(HH*.3);const mc=Math.max(14,Math.floor(HW/7)-1);msgL.forEach((s,i)=>{for(const ln of wrapL(s,i?mc:Math.floor(mc*.8))){ptext(ln,HW/2,y,i?7:9,i?'#ffd9a0':'#fff','center');y+=i?12:15}})}
 if(stick){const sx=Math.round(stick.ox/HS),sy=Math.round(stick.oy/HS),dx=(stick.x-stick.ox)/HS,dy=(stick.y-stick.oy)/HS,k=Math.min(1,25/(Math.hypot(dx,dy)||1));g.globalAlpha=.35;uring(sx,sy,26,2,'#fff');udisc(sx+Math.round(dx*k),sy+Math.round(dy*k),10,'#fff');g.globalAlpha=1}
 if(mapFade>0){g.globalAlpha=Math.min(1,Math.ceil(mapFade/1.2*4)/4);g.fillStyle='#000';g.fillRect(0,0,HW+1,H/HS+1);g.globalAlpha=1}}
function draw(){const d=DPR;g.setTransform(d,0,0,d,0,0);g.imageSmoothingEnabled=false;g.fillStyle=MAP.void;g.fillRect(0,0,W,H);
 const sh=shake>0?3:0,ox=Math.round(rnd(-sh,sh))*HS,oy=Math.round(rnd(-sh,sh))*HS,cx=snap(P.x),cy=snap(P.y);
 g.save();g.translate(Math.round(W/2/HS)*HS+ox,Math.round(H/2/HS)*HS+oy);g.scale(Z,Z);g.translate(-cx,-cy);
 drawFloor(cx,cy);
 for(const m of MAP.mud){wdisc(m.x,m.y,m.r,MAP.mudc[0]);wdisc(m.x-6,m.y-6,m.r*.7,MAP.mudc[1])}
 for(const w of MAP.wells){wdisc(w.x,w.y,26,'#000');wring(w.x,w.y,34+Math.round(Math.sin(t*3))*2,PIX*2,MAP.acc)}
 for(const a of MAP.art)if(!a.got){const by=Math.round(Math.sin(t*3+a.x))*PIX;g.globalAlpha=.16+.08*Math.sin(t*4+a.y);wdisc(a.x,a.y,24,'#ffd24a');g.globalAlpha=1;dsp(RSP[a.t],a.x,a.y+by);if(Math.floor(t*3+a.x)%2){g.fillStyle='#fff';g.fillRect(snap(a.x)+10,snap(a.y)-14+by,PIX,PIX*3);g.fillRect(snap(a.x)+8,snap(a.y)-12+by,PIX*3,PIX)}}
 {const hw=W/Z/2+60,hh=H/Z/2+60;for(const w of MAP.str){if(Math.abs(w.x-cx)>hw||Math.abs(w.y-cy)>hh)continue;if(w.u)g.globalAlpha=.5;dsp(MAP.ss[w.t],w.x,w.y);g.globalAlpha=1}
 const pr=MAP.portal;if(pr&&pr.on){const k=Math.floor(t*6);g.globalAlpha=.7;wdisc(pr.x,pr.y,16,'#1a0a2a');g.globalAlpha=1;for(let i=0;i<4;i++)wring(pr.x,pr.y,16+i*7+Math.round(Math.sin(t*3+i))*2,PIX*2,['#ff7ad9','#b388ff','#6fd6ff','#ffffff'][(i+k)%4]);wtext(P.keys>=KEYN?'PORTAL':'LOCKED '+P.keys+'/'+KEYN+' KEYS',pr.x,pr.y-46,7,P.keys>=KEYN?'#ff7ad9':'#ffd24a','center')}}
 for(const z of Zn){if(z.t<z.delay){wring(z.x,z.y,z.r,PIX,Math.floor(t*8)%2?'#ff4a3a':'#ffd24a');g.globalAlpha=.18;wdisc(z.x,z.y,z.r*Math.min(1,z.t/z.delay),'#ff4a3a');g.globalAlpha=1}else{g.globalAlpha=.75;wdisc(z.x,z.y,z.r,z.c||'#ff7a2f');g.globalAlpha=1;wring(z.x,z.y,z.r,PIX,'#ffe08a')}}
 for(const o of D){const by=Math.round(Math.sin(t*5+o.x))*PIX,x=o.x,y=o.y+by;
  if(o.k=='xp')dsp(SP.gem,x,y);else if(o.k=='w'){g.globalAlpha=.15;wdisc(x,y,18,'#fff');g.globalAlpha=1;dsp(headSpr(TR[o.v].c,21),x,y);wtext(TR[o.v].n.toUpperCase()+' +30S',x,y+22,7,TR[o.v].c,'center')}else{dsp(SP[o.k],x,y);if(o.k=='tres')wtext('TREASURE',x,y-24,7,'#ffd24a','center');if(o.k=='key')wtext('KEY',x,y-14,6,'#ffd24a','center')}}
 for(const e of E)drawEnemy(e);
 for(const e of E){if(e.dz>0)wtext('* * *',e.x,e.y-e.r-12,8,'#ffe14a','center');else if(e.blk>0&&!e.boss)wtext('STONE',e.x,e.y-e.r-10,6,'#9aa7b3','center');else if(e.howl>0)wtext('!!',e.x,e.y-e.r-10,8,'#ff9a3a','center')}
 for(const b of B){const dx=Math.cos(b.a),dy=Math.sin(b.a),fire=b.t>=b.delay;if(fire){pline(b.x,b.y,b.x+dx*1100,b.y+dy*1100,'#ff4a6a',b.w);pline(b.x,b.y,b.x+dx*1100,b.y+dy*1100,'#fff',b.w/2)}else if(Math.floor(t*10)%2)pline(b.x,b.y,b.x+dx*1100,b.y+dy*1100,'#ff4a6a',PIX)}
 for(const s of S){if(s.mine){dsp(headSpr('#ffffff',Math.floor(t*18)%24),s.x,s.y)}else{const x=snap(s.x),y=snap(s.y);g.fillStyle='#0b0b14';g.fillRect(x-6,y-6,12,12);g.fillStyle=s.c||'#e58bff';g.fillRect(x-4,y-4,8,8);g.fillStyle='#fff';g.fillRect(x-2,y-2,4,4)}}
 drawHero();
 for(const f of F){if(f.txt!=null)wtext(f.txt,f.x,f.y,7,f.c,'center');else if(f.x2!=null)pline(f.x,f.y,f.x2,f.y2,f.c,PIX*2);else{g.fillStyle=f.c;g.fillRect(snap(f.x),snap(f.y),PIX*2,PIX*2)}}
 g.restore();
 {const bo=E.find(e=>e.boss),cx=W/2,cy=H/2,rr=Math.hypot(cx,cy),gr=g.createRadialGradient(cx,cy,rr*.35,cx,cy,rr);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,bo?'rgba(40,0,6,.62)':'rgba(4,0,10,.5)');g.setTransform(1,0,0,1,0,0);g.fillStyle=gr;g.fillRect(0,0,W*DPR,H*DPR);g.setTransform(DPR,0,0,DPR,0,0);
  if(bo&&Math.sin(t*2.2)>.7){g.fillStyle='rgba(120,0,10,.06)';g.fillRect(0,0,W,H)}
  if(flashW>0){g.fillStyle='rgba(255,240,220,'+Math.min(.9,flashW)+')';g.fillRect(0,0,W,H)}}
 drawHUD()}
let smo=0,flashW=0,bossWait=0;let last=0;function loop(n){const dt=Math.min(.033,(n-last)/1000||0);last=n;dashEl.style.setProperty('--p',Math.max(0,Math.min(1,1-P.cd/P.dcd)));dashEl.classList.toggle('cool',P.cd>0);if(flashW>0)flashW-=dt*1.2;if(state=='play'){if(smo>0){smo-=dt;update(dt*.3)}else update(dt)}else if(state=='title')P.a+=dt*4;draw();requestAnimationFrame(loop)}
reset();state='title';
function titleScreen(){const cp=loadCP();show('<h1>Whirlaxe Arena</h1><p>The sun died the night the Rift opened over Emberfall, and demons stole the Sunstone. You are Brannoch, the last axe-warden. Fight down through ten realms, take a Sunstone shard from every Warden, and face the Devil to bring the dawn home.</p><p>Hunt Emberfall relics across each huge map, use ruined shrines and altars, and watch for rift portals that lead to treasure dungeons. Demons drop golden keys: collect 10 to unlock a portal. Axe edges are short boosts. Level-ups stack, and the right combinations unlock evolutions.</p><p>'+(coarse?'Drag anywhere to move. Tap DASH to dodge.':'WASD or arrows to move, Space to dash, P to pause.')+'</p>');
 if(cp)btn('Continue from wave '+(cp.wave+1)+'<small>Checkpoint from the start of that map</small>',()=>go(cp));
 btn(cp?'New run':'Start fighting',()=>go(null))}
titleScreen();
requestAnimationFrame(loop);
