'use strict';
// ---------- tiny helpers shared by every program ----------
const $=(s,r=document)=>r.querySelector(s);
function el(tag,props={},...kids){
  const n=document.createElement(tag);
  for(const k in props){const v=props[k];
    if(k==='class')n.className=v;else if(k==='style')n.style.cssText=v;
    else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);
    else if(k==='html')n.innerHTML=v;
    else if(k in n&&k!=='list')n[k]=v;else n.setAttribute(k,v);}
  n.append(...kids.flat().filter(x=>x!=null&&x!==false));return n;
}
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const TAU=Math.PI*2;
const shuffle=a=>{for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hsl=(h,s=100,l=50)=>`hsl(${(((h%360)+360)%360).toFixed(1)}, ${clamp(s,0,100).toFixed(1)}%, ${clamp(l,0,100).toFixed(1)}%)`;
const midi=n=>440*2**((n-69)/12);
function seeded(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function canv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- everything the computer remembers ----------
const Save={d:{marbles:[],flags:{},files:[],set:{wall:'none',fit:'stretch',theme:'Standard',saver:'Pipes',wait:3,vol:.6,crt:false,scale:0,card:'wave',installed:[]}},
  load(){try{const j=JSON.parse(localStorage.getItem('porthole95'));if(j)this.d={...this.d,...j,set:{...this.d.set,...j.set}}}catch(e){}},
  put(){try{localStorage.setItem('porthole95',JSON.stringify(this.d));return true}catch(e){return false}},
  wipe(){try{localStorage.removeItem('porthole95')}catch(e){}}};
Save.load();
const Set95=Save.d.set;

// ---------- sound: everything is synthesised, through whichever "card" is fitted ----------
// speaker = one square-wave voice, no volume, noise becomes clicks.  fm = two-operator chip.  wave = the lot.
const Snd={ctx:null,voice:null,
  init(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return}
    try{const c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
      this.out=c.createGain();this.out.gain.value=Set95.vol;
      this.cone=c.createBiquadFilter();this.cone.type='lowpass';this.setCard(Set95.card);
      const comp=c.createDynamicsCompressor();this.out.connect(this.cone);this.cone.connect(comp);comp.connect(c.destination);
      const b=this.nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    }catch(e){this.ctx=null}},
  setCard(k){Set95.card=k;if(this.cone){this.cone.frequency.value=k==='speaker'?4200:k==='fm'?9000:20000}Save.put()},
  get now(){return this.ctx?this.ctx.currentTime:0},
  volume(v){Set95.vol=v;if(this.out)this.out.gain.value=v;Save.put()},
  env(g,t,d,v,a=.004){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(d,a+.01))},
  // the PC speaker: a new note always cuts off the last one
  beep(f,at,d,to,v=.09){const c=this.ctx;if(!c)return;const L=this.voice;if(L&&L.end>at&&L.start<=at){try{L.o.stop(at)}catch(e){}}
    const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.setValueAtTime(f,at);if(to)o.frequency.linearRampToValueAtTime(to,at+d);
    g.gain.value=v;o.connect(g);g.connect(this.out);o.start(at);o.stop(at+d);this.voice={o,start:at,end:at+d};return o},
  note(f,{t=0,at,d=.2,type='square',v=.12,to,a,pan,dest,raw}={}){const c=this.ctx;if(!c)return;at=Math.max(at??c.currentTime+t,c.currentTime);
    if(!raw&&Set95.card==='speaker'&&!dest)return this.beep(clamp(f,37,8000),at,Math.min(d*.6,.25),to&&clamp(to,37,8000));
    const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,at);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(1,to),at+d);
    if(!raw&&Set95.card==='fm'){o.type='sine';const m=c.createOscillator(),mg=c.createGain(),r=type==='sine'?2:type==='triangle'?1:type==='square'?3:1.41;m.frequency.value=f*r;mg.gain.setValueAtTime(f*(type==='sine'?1.2:3),at);mg.gain.exponentialRampToValueAtTime(f*.15,at+d);m.connect(mg);mg.connect(o.frequency);m.start(at);m.stop(at+d+.05)}
    this.env(g,at,d,v,a);o.connect(g);let e=g;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=clamp(pan,-1,1);g.connect(p);e=p}
    e.connect(dest||this.out);o.start(at);o.stop(at+d+.05);return o},
  noise({t=0,at,d=.2,v=.2,f=1000,to,q=1,type='bandpass',a,dest,raw}={}){const c=this.ctx;if(!c)return;at=Math.max(at??c.currentTime+t,c.currentTime);
    if(!raw&&Set95.card==='speaker'&&!dest){const n=Math.min(12,Math.ceil(d/.018));for(let i=0;i<n;i++)this.beep(rnd(60,Math.max(120,f)),at+i*.018,.014);return}
    const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,at);if(to)b.frequency.exponentialRampToValueAtTime(to,at+d);
    this.env(g,at,d,v,a);s.connect(b);b.connect(g);g.connect(dest||this.out);s.start(at,Math.random());s.stop(at+d+.05)},
  seq(ns,step=.1,o={}){ns.forEach((n,i)=>n&&this.note(midi(n),{...o,t:(o.t||0)+i*step}))},
  // several notes at once; one voice has to fake it with a fast arpeggio
  chordOf(ns,o={}){if(Set95.card==='speaker')for(let i=0;i<12;i++)this.note(midi(ns[i%ns.length]),{t:(o.t||0)+i*.035,d:.05});else ns.forEach(n=>this.note(midi(n),o))},
  // a held sound that a program can steer; stop() ends it
  drone(f,type='sine',v=.05){const c=this.ctx;if(!c)return{f(){},v(){},stop(){}};const o=c.createOscillator(),g=c.createGain();o.type=Set95.card==='speaker'?'square':type;if(Set95.card==='speaker')v*=.4;o.frequency.value=f;g.gain.value=0;g.gain.linearRampToValueAtTime(v,c.currentTime+.3);o.connect(g);g.connect(this.out);o.start();
    let off;return{f(x){o.frequency.setTargetAtTime(x,c.currentTime,.03)},v(x){g.gain.setTargetAtTime(x,c.currentTime,.05)},stop(){if(off)return;off=1;g.gain.cancelScheduledValues(c.currentTime);g.gain.setTargetAtTime(0,c.currentTime,.05);o.stop(c.currentTime+.4)}}},
  babble(text,base=220,type='triangle'){const n=Math.min(text.length/2.6,34);for(let i=0;i<n;i++)if(text[Math.floor(i*2.6)]!==' ')this.note(base*rnd(.8,1.35),{t:i*.055,d:.06,type,v:.07,to:base*rnd(.7,1.5)})},
  click(){this.noise({d:.02,f:3000,v:.08})},
  ding(){this.note(880,{d:.6,type:'sine',v:.2});this.note(1320,{d:.5,type:'sine',v:.08})},
  chord(){this.chordOf([55,59,62,66],{d:.7,type:'triangle',v:.09})},
  bad(){this.note(150,{d:.25,type:'sawtooth',v:.12});this.note(106,{d:.35,type:'square',v:.08})},
  pop(){this.note(500,{d:.08,type:'sine',v:.2,to:1200})},
  boing(){this.note(140,{d:.4,type:'triangle',v:.25,to:480});this.note(480,{t:.12,d:.3,type:'sine',v:.1,to:160})},
  boom(){this.noise({d:1,f:900,to:60,type:'lowpass',v:.6});this.note(120,{d:.6,type:'sine',v:.4,to:30})},
  tada(){if(typeof Buddy!=='undefined')Buddy.pose('cheer',2.6);this.seq([60,64,67],.11,{d:.18,type:'triangle',v:.16});this.chordOf([60,64,67,72,76],{t:.36,d:1.1,type:'triangle',v:.09})}
};

// ---------- hard-edged drawing: no anti-aliasing, like the real thing ----------
class Px{
  constructor(ctx){this.g=ctx}
  c(c){this.g.fillStyle=c;return this}
  r(x,y,w,h,c,o){x=Math.floor(x);y=Math.floor(y);w=Math.floor(w);h=Math.floor(h);if(c===null&&o){this.c(o);const f=this.g;f.fillRect(x,y,w,1);f.fillRect(x,y+h-1,w,1);f.fillRect(x,y,1,h);f.fillRect(x+w-1,y,1,h);return this}if(o)this.c(o).g.fillRect(x-1,y-1,w+2,h+2);this.c(c).g.fillRect(x,y,w,h);return this}
  e(cx,cy,rx,ry,c,o,lw=1){if(c===null&&o){const g=this.g;g.strokeStyle=o;g.lineWidth=lw;g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,TAU);g.stroke();return this}if(o)this.e(cx,cy,rx+lw,ry+lw,o);this.c(c);
    for(let y=Math.floor(cy-ry);y<=cy+ry;y++){const k=1-((y+.5-cy)/ry)**2;if(k<=0)continue;const h=rx*Math.sqrt(k),a=Math.round(cx-h),b=Math.round(cx+h);if(b>a)this.g.fillRect(a,y,b-a,1)}return this}
  l(x0,y0,x1,y1,c,w=1){this.c(c);x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);
    const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,k=w>>1;let e=dx+dy,n=0;
    while(n++<3000){if(w>3){this.g.fillRect(x0-k+1,y0-k,w-2,w);this.g.fillRect(x0-k,y0-k+1,w,w-2)}else this.g.fillRect(x0-k,y0-k,w,w);
      if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}return this}
  p(pts,c,o,lw=1){this.c(c);const n=pts.length;let lo=1e9,hi=-1e9;for(const p of pts){lo=Math.min(lo,p[1]);hi=Math.max(hi,p[1])}
    for(let y=Math.floor(lo);y<=hi;y++){const xs=[],yy=y+.5;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];if((a[1]<=yy)!==(b[1]<=yy))xs.push(a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
      xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const a=Math.round(xs[i]);this.g.fillRect(a,y,Math.max(1,Math.round(xs[i+1])-a),1)}}
    if(o)for(let i=0;i<n;i++)this.l(...pts[i],...pts[(i+1)%n],o,lw);return this}
  curve(pts,c,w=1){for(let i=0;i+1<pts.length;i++)this.l(...pts[i],...pts[i+1],c,w);return this}
  t(s,x,y,c='#000',size=11,font='Hole',al='left'){const g=this.g;g.font=`${size}px ${font}`;g.textAlign=al;g.textBaseline='top';g.fillStyle=c;g.fillText(s,Math.round(x),Math.round(y));return this}
}
// a lit ball: the look of every 1995 magazine cover
function ball(g,x,y,r,col){if(r<=0)return;const q=g.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);q.addColorStop(0,'#fff');q.addColorStop(.2,col);q.addColorStop(.7,col);q.addColorStop(1,'#000');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
function dither(img,levels=6,row0=0){const d=img.data,w=img.width,s=255/(levels-1);for(let i=0,p=0;i<d.length;i+=4,p++){const b=BAYER[(p%w&3)+((((p/w|0)+row0)&3)<<2)]*s;for(let k=0;k<3;k++)d[i+k]=Math.round((d[i+k]+b)/s)*s}return img}
