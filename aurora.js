const TITLE='yourname.ascii'; // <- shown in the HUD, change it to your handle
const $=id=>document.getElementById(id),c=$('c'),g=c.getContext('2d');
const mk=()=>document.createElement('canvas'),sky=mk(),sg=sky.getContext('2d'),lk=mk(),fix=mk(),dots=mk(),sm=mk(),mg=sm.getContext('2d',{willReadFrequently:true});
const st=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const hsh=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)};
const strip=s=>{const x=mk(),q=x.getContext('2d');x.width=2;x.height=256;const r=q.createLinearGradient(0,256,0,0);s.forEach(([o,col])=>r.addColorStop(o,col));q.fillStyle=r;q.fillRect(0,0,2,256);return x};
const GR=strip([[0,'rgba(215,255,240,.95)'],[.07,'rgba(70,255,195,.85)'],[.35,'rgba(30,215,170,.42)'],[.7,'rgba(40,160,165,.16)'],[1,'rgba(40,120,170,0)']]);
const PK=strip([[0,'rgba(255,60,140,0)'],[.45,'rgba(255,50,130,.45)'],[.85,'rgba(255,80,160,.75)'],[1,'rgba(170,70,255,0)']]);
let W,H,D,hy,cols,rows,cw,ch,hr,th,stars,glints,mt,px,t=0,fc=0,vis=145,last=0;const T0=performance.now();

function resize(){
 D=Math.min(devicePixelRatio||1,1.5);W=c.width=innerWidth*D|0;H=c.height=innerHeight*D|0;hy=H*.55|0;sky.width=W;sky.height=hy;
 cw=Math.max(6*D,W/68);ch=cw*1.6;cols=Math.ceil(W/cw);rows=Math.ceil(H/ch);hr=Math.floor(hy/ch);sm.width=cols;sm.height=rows;px=null;
 stars=Array.from({length:150},()=>({x:Math.random()*W,y:Math.pow(Math.random(),1.2)*hy*.92,p:Math.random()*6.28,s:Math.random()<.3,b:.5+Math.random()*.5}));
 glints=Array.from({length:240},()=>({x:Math.random()*W,y:hy+Math.pow(Math.random(),1.6)*(H-hy)+2,p:Math.random()*6.28,r:3+Math.random()*3}));
 // pine line + far shore, with mirrored reflection
 fix.width=W;fix.height=H;const x=fix.getContext('2d');th=new Uint8Array(cols);
 const sh=[];let p0=0;
 while(p0<W){if(Math.random()<.3)p0+=(30+Math.random()*110)*D;const n=3+Math.random()*7|0;for(let i=0;i<n&&p0<W;i++){const h=H*(.018+Math.random()*.03),w=h*.5;sh.push([p0,w,h]);p0+=w*.7}}
 const draw=f=>{x.save();if(f){x.translate(0,2*hy);x.scale(1,-1);x.globalAlpha=.75}
  x.fillStyle='#0c1b38';x.beginPath();x.moveTo(0,hy);for(let i=0;i<=W;i+=8*D)x.lineTo(i,hy-H*.012-H*.006*Math.sin(i/W*9)-H*.004*Math.sin(i/W*23));x.lineTo(W,hy);x.fill();
  x.fillStyle='#02050d';
  for(const[a,w,h]of sh)for(let j=0;j<3;j++){const b=hy-h*j*.3,ww=w*(1-j*.2),hh=h*.55;x.beginPath();x.moveTo(a+w/2-ww/2,b);x.lineTo(a+w/2,b-hh);x.lineTo(a+w/2+ww/2,b);x.fill()}
  x.fillRect(0,hy-2,W,2);x.restore()};
 draw(0);draw(1);
 for(const[a,w,h]of sh){const r=Math.ceil(h*1.1/ch);for(let k=Math.floor(a/cw);k<=Math.min(cols-1,Math.floor((a+w)/cw));k++)th[k]=Math.max(th[k],Math.min(255,r))}
 // static dot grid under the ascii layer
 dots.width=W;dots.height=H;const d=dots.getContext('2d');d.font=ch*.9+'px monospace';d.textAlign='center';d.textBaseline='middle';d.fillStyle='rgba(190,230,255,.12)';
 for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)d.fillText('\u00b7',(k+.5)*cw,(r+.5)*ch);
}
function ice(){ // tileable snow/ice patch texture for the lake
 lk.width=1024;lk.height=512;const x=lk.getContext('2d');
 for(let i=0;i<150;i++){
  const px0=Math.random()*1024,py=Math.random()*512,w=40+Math.random()*220,h=4+Math.random()*10,a=.25+Math.random()*.4;
  const es=Array.from({length:5},()=>({x:px0+(Math.random()-.5)*w*.8,y:py+(Math.random()-.5)*h*2,rx:w*(.3+Math.random()*.6),ry:h*(.4+Math.random()),c:`rgba(${150+Math.random()*50|0},${195+Math.random()*30|0},235,${a*(.4+Math.random()*.5)})`}));
  for(const o of[-512,0,512])for(const e of es){x.fillStyle=e.c;x.beginPath();x.ellipse(e.x,e.y+o,e.rx,e.ry,0,0,6.3);x.fill()}
 }
 x.strokeStyle='rgba(200,230,255,.35)';x.lineWidth=1.2;
 for(let i=0;i<40;i++){x.beginPath();let cx=Math.random()*1024,cy=Math.random()*512;x.moveTo(cx,cy);for(let k=0;k<6;k++){cx+=(Math.random()-.3)*90;cy+=(Math.random()-.5)*16;x.lineTo(cx,cy)}x.stroke()}
}
const KS=[{hem:.52,tall:.5,amp:.05,ph:0,w:1,al:1,f:1},{hem:.68,tall:.14,amp:.035,ph:2.1,w:.7,al:.75,f:0},{hem:.42,tall:.3,amp:.055,ph:4,w:.6,al:.4,f:0}];
function curtains(x,a,lv){
 x.globalCompositeOperation='lighter';const cs=Math.max(2,3*D|0);
 for(const k of KS){
  const xf=.45+.25*Math.sin(t*.13+k.ph),ys=[];
  for(let p=0;p<=W;p+=cs){
   const u=p/W,hem=hy*(k.hem+k.amp*Math.sin(u*5.2+t*.22+k.ph)+k.amp*.6*Math.sin(u*11+t*.37+k.ph*2))+k.f*hy*.07*st(-.02,.02,u-xf);ys.push(hem);
   const ray=.45+.55*Math.pow(.5+.5*Math.sin(u*210*k.w+Math.sin(u*37+t*.6)*3+t*1.1),2),
    pos=((t*.09+k.ph)%1.5)-.25,sv=Math.exp(-(((u-pos)/.06)**2))*a, // travelling surge
    h=hy*k.tall*(.25+.75*a*a)*(.55+.45*Math.sin(u*3+t*.3+k.ph+1))*ray*(1+.9*sv);
   x.globalAlpha=Math.min(1,k.al*(.3+.7*a)*(.7+.3*ray)+lv*.15);x.drawImage(GR,0,0,2,256,p,hem-h,cs+1,h);
   const pk=Math.min(1,Math.max(0,(a-.8)*2)*k.al*.22+sv*.7);
   if(pk>.02){x.globalAlpha=pk;x.drawImage(PK,0,0,2,256,p,hem-h,cs+1,h)}
  }
  x.beginPath();ys.forEach((y,i)=>i?x.lineTo(i*cs,y):x.moveTo(0,y));
  [[7,.12,'#2bffc0'],[3,.35,'#5fffd0'],[1.4,.9,'#d2fff2']].forEach(([w,al,col])=>{x.lineWidth=w*D;x.globalAlpha=al*(.45+.55*a)*k.al;x.strokeStyle=col;x.stroke()});
 }
}
const SK=':;!|1|',LK='.,-~=:|1';
function frame(ms){
 requestAnimationFrame(frame);if(ms-last<33)return;last=ms;fc++;t=(ms-T0)/1000;
 const q=t%24,a=q<2?.4+.6*st(0,2,q):q<15?1:1-.65*st(15,23,q),lv=Music.level();
 // ---- sky
 const x=sg;x.globalCompositeOperation='source-over';x.globalAlpha=1;
 let L=x.createLinearGradient(0,0,0,hy);L.addColorStop(0,'#040a22');L.addColorStop(.6,'#0a1b4a');L.addColorStop(1,'#12457a');x.fillStyle=L;x.fillRect(0,0,W,hy);
 vis=0;
 for(const s of stars){const al=s.b*(.55+.45*Math.sin(t*1.7+s.p))*(1-.4*a*hsh(s.p));if(al>.12)vis++;x.fillStyle=`rgba(255,255,255,${al})`;x.fillRect(s.x,s.y,D*1.2,D*1.2);if(s.s){x.fillRect(s.x-2*D,s.y,5*D,D);x.fillRect(s.x,s.y-2*D,D,5*D)}}
 if(!mt&&Math.random()<.004)mt={x:Math.random()*W,y:Math.random()*hy*.4,v:Math.random()<.5?-1:1,l:0};
 if(mt){mt.l+=.03;const px1=mt.x+mt.v*mt.l*W*.25,py=mt.y+mt.l*W*.12,tx=px1-mt.v*60*D,ty=py-26*D,r=x.createLinearGradient(px1,py,tx,ty);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(1,'rgba(255,255,255,0)');x.strokeStyle=r;x.lineWidth=1.5*D;x.beginPath();x.moveTo(px1,py);x.lineTo(tx,ty);x.stroke();if(mt.l>1)mt=null}
 curtains(x,a,lv);
 x.globalCompositeOperation='lighter';L=x.createLinearGradient(0,hy*.7,0,hy);L.addColorStop(0,'rgba(40,200,190,0)');L.addColorStop(1,`rgba(40,200,190,${.2*a})`);x.globalAlpha=1;x.fillStyle=L;x.fillRect(0,hy*.7,W,hy*.3);
 // ---- compose
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(sky,0,0);g.drawImage(fix,0,0,W,hy,0,0,W,hy);
 L=g.createLinearGradient(0,hy,0,H);L.addColorStop(0,'#0a2447');L.addColorStop(1,'#071634');g.fillStyle=L;g.fillRect(0,hy,W,H-hy);
 g.save();g.globalAlpha=.6;g.translate(0,H);g.scale(1,-(H-hy)/hy);g.drawImage(sky,0,0);g.restore(); // aurora mirrored in the lake
 const wk=.6*t,step=Math.max(2,Math.round(2*D));
 for(let y=hy+2;y<H;y+=step){ // walking forward over the ice (perspective scanlines)
  const u=(y-hy)/(H-hy),z=1/(u+.12),ty=(((z*100+wk*40)%512)+512)%512|0,sw=1024*(1-.8*u);
  g.globalAlpha=.8*(.2+.8*Math.min(1,u*3));g.drawImage(lk,512-sw/2,ty,sw,1,0,y,W,step);
 }
 g.globalAlpha=1;g.drawImage(fix,0,hy,W,H-hy,0,hy,W,H-hy);
 L=g.createLinearGradient(0,hy,0,hy+H*.06);L.addColorStop(0,`rgba(70,190,200,${.25*a})`);L.addColorStop(1,'rgba(70,190,200,0)');g.fillStyle=L;g.fillRect(0,hy,W,H*.06);
 g.globalCompositeOperation='lighter';g.fillStyle='#bffff5'; // frost glitters
 for(const o of glints){const f=Math.sin(t*3+o.p*7);if(f>.6){g.globalAlpha=(f-.6)*2.2*(.4+.6*a);const s=o.r*D*(.4+.6*(o.y-hy)/(H-hy));g.fillRect(o.x-s,o.y,s*2,D);g.fillRect(o.x,o.y-s*.6,D,s*1.2)}}
 // ---- ascii layer
 g.globalCompositeOperation='source-over';
 if(!px||fc%2==0){mg.drawImage(c,0,0,cols,rows);px=mg.getImageData(0,0,cols,rows).data}
 g.globalAlpha=1;g.drawImage(dots,0,0);g.font=ch*.95+'px ui-monospace,Menlo,monospace';g.textAlign='center';g.textBaseline='middle';
 let col='';
 for(let r=0;r<rows;r++){const lake=r>hr;for(let k=0;k<cols;k++){
  let s,al,cc='#d6f3ff';const d1=hr-r,d2=r-hr;
  if(d1>0&&d1<=th[k]){s=d1>th[k]-2?'A':'#';al=.3;cc='#8fa6c8'}
  else if(d2>0&&th[k]&&d2<=th[k]+1){s=d2>th[k]-2?'V':'#';al=.28;cc='#8fa6c8'}
  else{const i=(r*cols+k)*4,l=(px[i]*.3+px[i+1]*.59+px[i+2]*.11)/255;if(l<.2)continue;const R=lake?LK:SK;s=R[Math.min(R.length-1,(l*R.length*1.1+hsh(k*7.3+r*3.1+(fc>>3)*.37)*2-.6)|0)];al=Math.min(.85,.2+l*.8)}
  if(cc!==col){g.fillStyle=cc;col=cc}g.globalAlpha=al;g.fillText(s,(k+.5)*cw,(r+.5)*ch)}}
 g.globalAlpha=1;
 // ---- hud
 if(fc%3==0){
  const gl=Math.round(1800+3400*a+150*Math.sin(t*2.3)),kp=Math.floor(8.2*Math.pow(a,1.25)-.1+1e-9);
  $('hud').textContent=`${TITLE}\n\naurora ${Math.round(a*100)}%   kp ${kp}   stars ${vis}\nglitters ${gl.toLocaleString('en-US')}   walked ${(.6*t).toFixed(1)} m`;
  $('t').textContent='t '+(t%100).toFixed(1).padStart(4,'0');
 }
}
// ---- dynamic island
const I=$('isl'),eq=[...document.querySelectorAll('.eq b')],fm=s=>(s/60|0)+':'+String(s%60|0).padStart(2,'0');
const ic={p:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',z:'<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',n:'<svg viewBox="0 0 24 24"><path d="M6 6l9 6-9 6zM17 6h2v12h-2z"/></svg>',v:'<svg viewBox="0 0 24 24"><path d="M18 6l-9 6 9 6zM5 6h2v12H5z"/></svg>'};
const gr=h=>`radial-gradient(circle at 30% 30%,hsl(${h} 90% 72%),hsl(${h+50} 70% 38%) 55%,#070b25)`;
let drag=0;
$('ls').innerHTML=Music.T.map((T,i)=>`<li data-i="${i}"><i class="art" style="--g:${gr(T.h)}"></i>${T.n}<small>${fm(T.d)}</small></li>`).join('');
$('pv').innerHTML=ic.v;$('nx').innerHTML=ic.n;
function ui(){
 const T=Music.T[Music.cur];I.style.setProperty('--g',gr(T.h));$('tt').textContent=T.n;$('ta').textContent='Aurora FM \u00b7 dreamcore';$('du').textContent=fm(T.d);
 $('pp').innerHTML=Music.on?ic.z:ic.p;[...$('ls').children].forEach((li,i)=>li.classList.toggle('on',i==Music.cur));
}
Music.ui=ui;ui();
I.addEventListener('click',()=>I.classList.add('open'));
document.addEventListener('pointerdown',e=>{if(!I.contains(e.target))I.classList.remove('open')});
$('pp').onclick=()=>Music.toggle();$('pv').onclick=()=>Music.next(-1);$('nx').onclick=()=>Music.next(1);
$('ls').onclick=e=>{const li=e.target.closest('li');if(li)Music.play(+li.dataset.i)};
$('sk').oninput=()=>drag=1;$('sk').onchange=()=>{drag=0;Music.seek($('sk').value/1000*Music.T[Music.cur].d)};
setInterval(()=>{
 const T=Music.T[Music.cur],p=Music.pos(),lv=Music.level();$('cu').textContent=fm(p);if(!drag)$('sk').value=p/T.d*1000;
 eq.forEach(b=>b.style.height=(Music.on?4+12*Math.min(1,lv*2.2*(.5+Math.random()*.9)):4)+'px');
},150);
resize();ice();addEventListener('resize',resize);requestAnimationFrame(frame);
