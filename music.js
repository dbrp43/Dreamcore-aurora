// Generative dreamcore engine (Web Audio). Every track is synthesised live: no audio files, no copyright.
const Music=(()=>{
const TRACKS=[
 {n:"Frozen Lake Lullaby",   s:[0,2,4,7,9],  p:[0,3,4,2],r:57,b:62,d:212,h:165,k:.6},
 {n:"Liminal Hallway, 3AM",  s:[0,3,5,7,10], p:[0,4,2,3],r:50,b:58,d:194,h:265,k:.4},
 {n:"A Place I Never Been",  s:[0,2,4,6,9],  p:[1,4,0,3],r:55,b:66,d:228,h:200,k:.7},
 {n:"Pool Rooms Aurora",     s:[0,2,5,7,9],  p:[0,2,4,1],r:52,b:60,d:206,h:300,k:.5},
 {n:"Soft Static Heaven",    s:[0,2,4,7,11], p:[0,3,1,4],r:59,b:64,d:235,h:330,k:.8},
 {n:"Memory Cassette",       s:[0,3,5,7,8],  p:[0,2,3,4],r:48,b:56,d:186,h:20, k:.5}
]; // d = length in seconds (3:06 - 3:55)
let ctx,mst,rev,wob,an,buf,bus,data,cur=0,t0=0,nx=0,tm=null,on=false;
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const bl=T=>240/T.b;
const nt=(T,k)=>440*2**((T.r+12*Math.floor(k/5)+T.s[((k%5)+5)%5]-69)/12);
function init(){
 ctx=new(window.AudioContext||window.webkitAudioContext)();
 mst=ctx.createGain();mst.gain.value=.8;
 const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;
 an=ctx.createAnalyser();an.fftSize=256;data=new Uint8Array(an.frequencyBinCount);
 mst.connect(lp);lp.connect(an);an.connect(ctx.destination);
 const n=ctx.sampleRate*5,ir=ctx.createBuffer(2,n,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}
 rev=ctx.createConvolver();rev.buffer=ir;const wg=ctx.createGain();wg.gain.value=.9;rev.connect(wg);wg.connect(mst);
 wob=ctx.createOscillator();wob.frequency.value=.45;wob.g=ctx.createGain();wob.g.gain.value=14;wob.connect(wob.g);wob.start(); // tape wobble (cents)
 buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const nd=buf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
}
function mkbus(){const b=ctx.createGain(),s=ctx.createGain();s.gain.value=.55;b.connect(mst);b.connect(s);s.connect(rev);return b}
function osc(ty,f,t,v,a,h,tau,d,det=0){
 const o=ctx.createOscillator(),g=ctx.createGain();o.type=ty;o.frequency.value=f;o.detune.value=det;wob.g.connect(o.detune);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(0,t+a+h,tau);
 o.connect(g);g.connect(d);o.start(t);o.stop(t+a+h+tau*5);
}
function bar(i,b,t){
 const T=TRACKS[i],L=bl(T),N=Math.floor(T.d/L),u=b/N,R=rnd(i*977+b*131+7),ph=T.p[(b>>1)%4];
 // warm detuned pad
 const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.Q.value=.7;fl.frequency.value=600+450*Math.sin(b*.5)+500*Math.min(1,u*2);fl.connect(bus);
 [0,2,4].forEach(k=>[-9,9].forEach(c=>osc('sawtooth',nt(T,ph+k),t,.045,L*.45,L*.5,L*.5,fl,c)));
 // sub
 if(b>=3)osc('triangle',nt(T,ph-5),t,.22,.3,L*.6,L*.4,bus);
 // music-box bells
 if(b>=5&&b<N-4){
  const M=rnd(i*31+(b>>2)),mot=Array.from({length:8},()=>5+(M()*7|0));
  for(let s=0;s<8;s++){const tt=t+s*L/8;
   if(tt>ctx.currentTime&&R()<T.k*(s%2?.35:.9)){const f=nt(T,ph+mot[s]);osc('sine',f,tt,.07,.004,.02,.9,bus);osc('sine',f*2.76,tt,.015,.002,.01,.25,bus)}}
 }
 // ghost choir
 if(b%2==0&&u>.3&&u<.85){
  const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.Q.value=3;bp.frequency.value=700+R()*600;bp.connect(bus);
  const f=nt(T,ph+7);osc('sawtooth',f,t,.09,L*.8,L*.9,L*.8,bp,0);osc('sawtooth',f,t,.09,L*.8,L*.9,L*.8,bp,12);
 }
 // reversed-style noise swell
 if(b%8==7&&b>8){
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=buf;s.loop=true;f.type='bandpass';f.Q.value=2;
  f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(3500,t+L);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+L*.97);g.gain.linearRampToValueAtTime(0,t+L);
  s.connect(f);f.connect(g);g.connect(bus);s.start(t);s.stop(t+L);
 }
}
function stop(){
 clearInterval(tm);
 if(bus){const b=bus,n=ctx.currentTime;b.gain.cancelScheduledValues(n);b.gain.setValueAtTime(b.gain.value,n);b.gain.setTargetAtTime(0,n,.08);setTimeout(()=>b.disconnect(),900);bus=null}
}
function tick(){
 const T=TRACKS[cur],L=bl(T);
 while(t0+nx*L<ctx.currentTime+1.3&&nx*L<T.d-.1){bar(cur,nx,t0+nx*L);nx++}
 if(ctx.currentTime-t0>=T.d)api.next(1);
}
function play(i,pos=0){
 if(!ctx)init();stop();ctx.resume();
 cur=i;const T=TRACKS[i],now=ctx.currentTime,end=now-pos+T.d;
 bus=mkbus();t0=now-pos;nx=Math.floor(pos/bl(T));
 const g=bus.gain;g.setValueAtTime(0,now);g.linearRampToValueAtTime(1,now+2);g.setValueAtTime(1,Math.max(now+2,end-7));g.linearRampToValueAtTime(0,end);
 const s=ctx.createBufferSource(),h=ctx.createBiquadFilter(),hg=ctx.createGain(); // tape hiss
 s.buffer=buf;s.loop=true;h.type='highpass';h.frequency.value=3500;hg.gain.value=.012;s.connect(h);h.connect(hg);hg.connect(bus);s.start(now);s.stop(end);
 on=true;tm=setInterval(tick,120);tick();api.ui();
}
const api={
 T:TRACKS,ui(){},play,
 get cur(){return cur},get on(){return on},
 toggle(){if(!ctx)return play(cur);if(ctx.state==='running'){ctx.suspend();on=false}else{ctx.resume();on=true}api.ui()},
 next(d){play((cur+d+TRACKS.length)%TRACKS.length)},
 seek(p){play(cur,p)},
 pos(){return ctx?Math.max(0,Math.min(TRACKS[cur].d,ctx.currentTime-t0)):0},
 level(){if(!an||!on)return 0;an.getByteFrequencyData(data);let s=0;for(let i=0;i<12;i++)s+=data[i];return s/12/255}
};
return api})();
