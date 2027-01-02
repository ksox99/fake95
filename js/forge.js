// ---------- VISTA FORGE: a landscape renderer in the spirit of 1995. One fragment shader marches rays;
// the final picture is drawn strip by strip and dithered down, because waiting was half the fun. ----------
const Forge={W:640,H:480,
SKIES:{'Blue Monday':['#1a3a8a','#6aa8e8','#e8f4ff','#ffffff'],'Magenta Hour':['#8a5a9a','#b04a90','#ff1a80','#8a6aa0'],'Tangerine':['#a890d0','#e8909a','#ff5a1a','#ffe0e0'],'Gunmetal':['#38405a','#5a5a7a','#a898b0','#e8e4ec'],'Lime Wash':['#0a3a3a','#4aa86a','#e8ff70','#f8ffd0'],'No Moon':['#02020c','#0a0a30','#3a2a6a','#30305a'],'Lemon Rind':['#ff9a20','#ffd040','#fff8b0','#ffffff'],'Static':['#303030','#808080','#e0e0e0','#ffffff']},
SUNS:['Nothing','Plain sun','Tentacle sun','Ringed planet','Two moons'],
GROUNDS:['Rust rock','Green hills','Marble','Checkerboard','Snow','Zebra contour'],
THINGS:['Chrome ball','Eyeball','Monolith','Doughnut','Gold worm','Dolmen','Pyramid','Column','Glass egg','Floating cube'],
FS:`precision highp float;precision highp int;out vec4 outc;
uniform vec2 res;uniform vec3 cam,sun,c0,c1,c2,c3;uniform float yaw,pit,seed,amp,shp,wat,rip,cld,grd,sst;uniform vec4 ob[6];uniform vec2 ot[6];uniform int zero;
#define Z min(0,zero)

float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+seed*.013);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*1.7+p.y*.37);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=Z;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float hg(vec2 p){float n=fb(p*.22),r=1.-abs(2.*fb(p*.3+7.)-1.);float k=mix(n,pow(r,3.)*1.1,shp);float d=length(p-vec2(0.,3.));float basin=smoothstep(2.5,9.,d);return (k-.35)*amp*basin-.25*(1.-basin)+(1.-basin)*n*.12;}
float bx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r1,r2,h);}
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float thing(vec3 p,float t){
 if(t<1.5)return length(p-vec3(0,.95,0))-1.;
 if(t<2.5)return bx(p-vec3(0,1.5,0),vec3(.6,1.6,.16));
 if(t<3.5){vec3 q=p-vec3(0,1.2,0);return length(vec2(length(q.xy)-.85,q.z))-.35;}
 if(t<4.5){float d=9.;vec3 a=vec3(.0,2.6,0);float r=.5;for(int i=Z+1;i<8;i++){float k=float(i)/7.;vec3 b=vec3(sin(k*5.)*.55*k,2.6-k*2.9,cos(k*4.)*.2*k);float r2=.5*pow(1.-k,.7)+.05;d=min(d,cap(p,a,b,r,r2));a=b;r=r2;}
  d=sm(d,length((p-vec3(0,2.75,0))*vec3(1.,.85,1.))-.52,.12);d=sm(d,length((p-vec3(0,2.62,.52))*vec3(1.,.6,1.))-.1,.1);d=max(d,-(length(p-vec3(.2,2.86,.5))-.12));d=max(d,-(length(p-vec3(-.2,2.86,.5))-.12));d=sm(d,cap(p,vec3(-.13,2.38,.46),vec3(.13,2.38,.46),.05,.05),.05);return d*.8;}
 if(t<5.5){float d=length((p-vec3(0,1.75,0))*vec3(.45,2.2,.8))-.8;d*=.45;d=min(d,bx(p-vec3(-1.1,.7,.2),vec3(.24,.9,.3)));d=min(d,bx(p-vec3(1.15,.7,.1),vec3(.35,.9,.35)));d=min(d,bx(p-vec3(.1,.7,-.4),vec3(.25,.9,.25)));return d;}
 if(t<6.5){vec3 q=abs(p);return max(dot(vec2(q.x,p.y),vec2(.8,.6)),dot(vec2(q.z,p.y),vec2(.8,.6)))-1.1;}
 if(t<7.5){float a=atan(p.z,p.x);float d=max(length(p.xz)-.42+.035*cos(a*12.),abs(p.y-1.4)-1.5);d=min(d,bx(p-vec3(0,2.95,0),vec3(.62,.12,.62)));return min(d,bx(p-vec3(0,.02,0),vec3(.62,.2,.62)))*.85;}
 if(t<8.5)return (length((p-vec3(0,1.2,0))*vec3(1.,.72,1.))-.85)*.9;
 vec3 q=p-vec3(0,2.4,0);q.xz=mat2(.8,.6,-.6,.8)*q.xz;q.xy=mat2(.8,.6,-.6,.8)*q.xy;return bx(q,vec3(.7));}
vec2 obj(vec3 p){vec2 r=vec2(1e3,-1.);for(int i=Z;i<6;i++){if(ob[i].w<.01)continue;float s=ob[i].w;vec3 q=(p-ob[i].xyz)/s;float bd=(length(q-vec3(0,1.4,0))-2.4)*s;if(bd>1.){if(bd<r.x)r.x=bd;continue;}
  float a=ot[i].y,cs=cos(a),sn=sin(a);q.xz=mat2(cs,sn,-sn,cs)*q.xz;float d=thing(q,ot[i].x)*s;if(d<r.x)r=vec2(d,float(i));}return r;}
float map(vec3 p){return min((p.y-hg(p.xz))*.55,obj(p).x);}
vec3 nor(vec3 p,float h){vec3 n=vec3(0);for(int i=Z;i<4;i++){vec3 e=.5773*(2.*vec3(float(((i+3)>>1)&1),float((i>>1)&1),float(i&1))-1.);n+=e*map(p+e*h);}return normalize(n);}
vec3 sky(vec3 d){float y=max(d.y,0.);vec3 c=mix(c2,c1,smoothstep(0.,.22,y));c=mix(c,c0,smoothstep(.15,.7,y));
 vec3 s=normalize(sun),u=normalize(cross(vec3(0,1,0),s)),v=cross(s,u);vec2 q=vec2(dot(d,u),dot(d,v))/max(dot(d,s),.01);float r=length(q),a=atan(q.y,q.x);
 vec2 cp=d.xz/(d.y+.12);float cl=smoothstep(.52-.25*cld,.95-.25*cld,fb(cp*vec2(.55,2.2)+seed))*smoothstep(.01,.12,d.y);
 if(dot(d,s)>0.){
  if(sst>.5&&sst<1.5){float g=exp(-r*9.);c+=vec3(1.,.8,.5)*g*.6;c=mix(c,vec3(1.,.96,.75),smoothstep(.1,.09,r));}
  if(sst>1.5&&sst<2.5){float w=a+.35*sin(r*42.)*smoothstep(.16,.3,r)*.35;float k=fract(w*24./6.28318)-.5;float len=.31;float th=.42*smoothstep(len,.15,r);if(r<len&&abs(k)<th){float sh=.6+.5*sin(r*85.+a*24.);c=mix(vec3(.75,.55,0.),vec3(1.,1.,.1),sh);}if(r<.17){vec3 nn=vec3(q/.17,sqrt(max(0.,1.-dot(q,q)/.0289)));float df=.55+.55*max(dot(nn,normalize(vec3(-.4,.5,.7))),0.);c=vec3(1.,.98,.05)*df;}}
  if(sst>2.5&&sst<3.5){vec2 rq=mat2(.94,.34,-.34,.94)*q;float rr=length(rq*vec2(1.,4.));float ring=step(.24,rr)*step(rr,.38)*step(.25,fract(rr*28.));vec3 rc=mix(vec3(.9,.7,.5),vec3(.6,.8,.9),fract(rr*9.));if(rq.y>0.)c=mix(c,rc,ring*.8);if(r<.17){vec3 nn=vec3(q/.17,sqrt(max(0.,1.-dot(q,q)/.0289)));c=mix(vec3(.85,.5,.35),vec3(.95,.8,.6),.5+.5*sin(rq.y*90.+ns(q*30.)*3.))*(.12+max(dot(nn,normalize(vec3(-.6,.5,.5))),0.));}if(rq.y<=0.)c=mix(c,rc,ring*.9);}
  if(sst>3.5){for(int i=Z;i<2;i++){vec2 o=i==0?vec2(0):vec2(.28,.1);float R=i==0?.12:.06;vec2 m=(q-o)/R;float mm=dot(m,m);if(mm<1.){vec3 nn=vec3(m,sqrt(1.-mm));c=vec3(.9,.92,.85)*(.08+max(dot(nn,normalize(vec3(-.7,.3,.4))),0.))*(.75+.4*fb(m*4.));}}}}
 return mix(c,c3,cl*.75);}
float eyeI(vec3 q){return dot(normalize(q-vec3(0,.95,0)),normalize(vec3(-.12,.12,-1.)));}
vec3 zeb(vec3 p){float n=ns(p.xz*1.7)+ns(p.xy*1.9+5.)+ns(p.yz*1.6+9.);float k=abs(fract(n*4.5)-.5)*2.;return mix(vec3(.12),vec3(.85,.82,.8),smoothstep(.12,.4,k));}
vec3 shade(vec3 p,vec3 rd,float t,out float refl,out vec3 n){vec3 s=normalize(sun);vec2 o=obj(p);refl=0.;vec3 al;float sp=0.;bool O=o.x<.012*(1.+t*.3)&&o.y>-.5;n=nor(p,O?.004:.01+t*.002);
 if(O){vec4 b=vec4(0);vec2 q2=vec2(0);for(int i=Z;i<6;i++)if(abs(float(i)-o.y)<.5){b=ob[i];q2=ot[i];}float T=q2.x;vec3 q=(p-b.xyz)/b.w;float cs=cos(q2.y),sn=sin(q2.y);q.xz=mat2(cs,sn,-sn,cs)*q.xz;
  vec3 en=normalize(q-vec3(0,.95,0));float F=fb(T<1.5?en.xy*9.:T<5.5?q.xy*9.:q.xy*4.);al=vec3(.8);sp=.6;
  if(T<.5){al=vec3(.12);refl=.85;}
  else if(T<1.5){float e=eyeI(q);float vn=abs(fract(ns(en.xy*5.+en.z*3.)*3.)-.5);al=mix(vec3(.8,.12,.05),vec3(.95,.88,.86),smoothstep(.02,.09,vn+.12*smoothstep(.55,.85,e)));if(e>.86)al=mix(vec3(.15,.2,.65),vec3(.5,.65,1.),F)*smoothstep(.86,.875,e);if(e>.962)al=vec3(.02);refl=.08;sp=1.2;}
  else if(T<2.5){al=vec3(.05,.05,.07);refl=.35;}
  else if(T<3.5){float a=atan(q.y-1.2,q.x);al=step(.5,fract(a*2.5465+q.z*.6))>0.5?vec3(1.,.25,.55):vec3(1.,.95,.9);refl=.08;}
  else if(T<4.5){al=vec3(.55,.5,.06);refl=.38;sp=1.6;}
  else if(T<5.5){al=vec3(.42,.38,.42)*(.6+.7*F);sp=0.;}
  else if(T<6.5){al=vec3(.85,.65,.3)*(.7+.3*step(.12,fract(q.y*4.)));sp=.1;}
  else if(T<7.5){al=vec3(.9,.86,.8)*(.75+.4*F);sp=.2;}
  else if(T<8.5){al=vec3(.05,.2,.25);refl=.6;sp=1.5;}
  else {al=zeb(q);refl=.05;}
 }else{float F=fb(grd<.5?p.xz*2.6+p.y*3.:grd<1.5?p.xz*1.3:grd<2.5?p.xz*.9+p.y*.7:p.xz);
  if(grd<.5){float k=F;al=mix(vec3(.42,.2,.12),vec3(.75,.42,.25),k);al=mix(al,vec3(.16,.36,.34),smoothstep(.5,.62,fb(p.zx*3.4+p.y*2.)));}
  else if(grd<1.5)al=mix(vec3(.05,.24,.08),vec3(.4,.36,.18),smoothstep(.42,.6,F))*(.6+.8*ns(p.xz*22.));
  else if(grd<2.5){float k=abs(fract(F*5.)-.5)*2.;al=mix(vec3(.25,.12,.2),vec3(.95,.82,.8),smoothstep(0.,.35,k));sp=.3;refl=.06;}
  else if(grd<3.5){vec2 f=floor(p.xz*.8);al=mod(f.x+f.y,2.)<.5?vec3(.93):vec3(.75,.06,.1);refl=.16;sp=.3;}
  else if(grd<4.5)al=mix(vec3(.35,.38,.48),vec3(.95,.97,1.),smoothstep(.55,.8,n.y));
  else {float k=fract(p.y*5.+F*2.);al=mix(vec3(.1),vec3(.9,.88,.84),smoothstep(.4,.5,abs(k-.5)*2.));}
 }
 float sh=1.,st=.08;for(int i=Z;i<26;i++){float d=map(p+n*.03+s*st);sh=min(sh,10.*d/st);st+=clamp(d,.05,.7);if(sh<.02||st>14.)break;}sh=clamp(sh,0.,1.);
 float df=max(dot(n,s),0.)*sh;vec3 am=mix(c2,c0,.5+.5*n.y)*.42+.06;vec3 c=al*(df*vec3(1.15,1.05,.95)+am);c+=sp*pow(max(dot(reflect(-s,n),-rd),0.),40.)*sh;return c;}
float march(vec3 ro,vec3 rd,float mx,int full){float t=.04;for(int i=Z;i<190;i++){if(full==0&&i>70)break;vec3 p=ro+rd*t;float d=map(p);if(d<.0015*t+.001)return t;t+=d;if(t>mx||p.y>9.)break;}return -1.;}
vec3 fogc(vec3 c,vec3 rd,float t){return mix(c,mix(c2,c1,.35),1.-exp(-pow(t*.028,2.)));}
vec3 trace(vec3 ro,vec3 rd,int full,out float refl,out vec3 hp,out vec3 n){refl=0.;float tw=rd.y<0.?(wat-ro.y)/rd.y:-1.;float t=march(ro,rd,tw>0.?min(tw,60.):60.,full);
 if(t>0.){hp=ro+rd*t;vec3 c=shade(hp,rd,t,refl,n);return fogc(c,rd,t);}
 if(tw>0.&&tw<60.&&wat>-1.){hp=ro+rd*tw;float w=0.;for(int i=Z;i<6;i++){if(ob[i].w<.01)continue;float r=length(hp.xz-ob[i].xz);w+=cos(r*9.)*exp(-r*.35)*step(ob[i].y,wat+.4);}vec2 q=hp.xz;n=normalize(vec3((ns(q*vec2(2.,7.))-.5)*.16*rip+w*.03*rip,1.,(ns(q*vec2(1.6,8.)+4.)-.5)*.35*rip+w*.05*rip));refl=.72;return fogc(c1*.07+vec3(0.,.07,.05),rd,tw);}
 refl=-1.;return vec3(0);}
void main(){vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;vec3 f=vec3(sin(yaw)*cos(pit),sin(pit),cos(yaw)*cos(pit)),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 rd=normalize(f*1.25+uv.x*r+uv.y*u);
 // the eye, one reflection, and the sky seen in that: a loop, so that the long functions above are compiled once and not three times
 vec3 ro=cam,c=vec3(0);float w=1.;for(int b=Z;b<3;b++){float rf=-1.;vec3 hp=ro,n=vec3(0,1,0),k=vec3(0);if(b<2)k=trace(ro,rd,b==0?1:0,rf,hp,n);if(rf<-.5){c+=sky(rd)*w;break;}c+=k*w;if(b==0){if(rf<=.01)break;rd=reflect(rd,n);if(rd.y<0.&&rf>.7&&rf<.73)rd.y=-rd.y;w=rf;ro=hp+n*.03;}else{if(rf<=.3)break;rd=reflect(rd,n);w*=rf*.6;}}
 outc=vec4(pow(clamp(c,0.,1.),vec3(.92)),1.);}`,
start(){this.scene??={sky:'Gunmetal',sun:2,ground:0,seed:7,amp:5.5,sharp:.75,water:0,ripple:1,cloud:.5,yaw:0,pitch:-.02,x:0,y:1.6,z:-5,sx:-.42,sy:.36,th:[]};return this.scene},
// The shader compiler in some machines (Windows above all) needs a few seconds. ready() resolves when it has finished; nothing waits for it meanwhile.
// resolves to '' or to what went wrong
ready(){return this._rd??=new Promise(done=>{const c=this.cv=canv(this.W,this.H),g=c.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});if(!g)return done('none');this._gl=g;c.addEventListener('webglcontextlost',()=>{this._rd=null;this.lost?.()});
  const K=g.getExtension('KHR_parallel_shader_compile'),mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram(),v=mk(g.VERTEX_SHADER,'#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}'),q=mk(g.FRAGMENT_SHADER,'#version 300 es\n'+this.FS);g.attachShader(p,v);g.attachShader(p,q);g.bindAttribLocation(p,0,'a');g.linkProgram(p);
  const fin=()=>{if(g.isContextLost())return done('lost');if(!g.getProgramParameter(p,g.LINK_STATUS)){console.error(g.getShaderInfoLog(q)||g.getProgramInfoLog(p));return done('link')}g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);const L={};this.U=n=>L[n]??=g.getUniformLocation(p,n);done('')};
  const wait=()=>!K||g.isContextLost()||g.getProgramParameter(p,K.COMPLETION_STATUS_KHR)?fin():setTimeout(wait,60);setTimeout(wait,60)})},
uni(s,w,h){const g=this._gl,U=this.U,f=(n,v)=>g.uniform1f(U(n),v),rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);g.viewport(0,0,w,h);g.uniform2f(U('res'),w,h);g.uniform3f(U('cam'),s.x,s.y,s.z);const a=s.sx;g.uniform3f(U('sun'),Math.sin(a)*Math.cos(s.sy),Math.sin(s.sy),Math.cos(a)*Math.cos(s.sy));
  this.SKIES[s.sky].forEach((c,i)=>g.uniform3f(U('c'+i),...rgb(c)));f('yaw',s.yaw);f('pit',s.pitch);f('seed',s.seed);f('amp',s.amp);f('shp',s.sharp);f('wat',s.water);f('rip',s.ripple);f('cld',s.cloud);f('grd',s.ground);f('sst',s.sun);
  const o=[],t=[];for(let i=0;i<6;i++){const q=s.th[i];o.push(...(q?[q.x,q.y,q.z,q.s]:[0,0,0,0]));t.push(...(q?[q.t,q.r]:[0,0]))}g.uniform4fv(U('ob'),o);g.uniform2fv(U('ot'),t)},
strip(s,out,y,n,lev=7){const g=this._gl,W=this.W,H=this.H;this.uni(s,W,H);g.enable(g.SCISSOR_TEST);g.scissor(0,H-y-n,W,n);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.SCISSOR_TEST);const b=new Uint8Array(W*n*4);g.readPixels(0,H-y-n,W,n,g.RGBA,g.UNSIGNED_BYTE,b);const im=out.createImageData(W,n);for(let r=0;r<n;r++)im.data.set(b.subarray((n-1-r)*W*4,(n-r)*W*4),r*W*4);dither(im,lev,y);out.putImageData(im,0,y)}};
const o6=(t,x,y,z,s,r=0)=>({t,x,y,z,s,r});
const FORGE_SETS={
  'Eyeball Lake':{sky:'Gunmetal',sun:2,ground:0,seed:82,amp:4,sharp:.5,water:0,ripple:1,cloud:.6,yaw:0,pitch:-.05,x:0,y:1.7,z:-4.6,sx:-.36,sy:.3,th:[o6(1,1.3,-.45,1.1,.8,-.15)]},
  'Worm Jewel':{sky:'Tangerine',sun:0,ground:5,seed:3,amp:2.2,sharp:.1,water:-2,ripple:1,cloud:.8,yaw:0,pitch:.06,x:0,y:1.5,z:-5,sx:-.9,sy:.7,th:[o6(4,-1.5,-.3,-.2,.95,3.4),o6(4,1.75,.2,1,.75,2.6),o6(4,-3.6,.3,1.6,.9,3),o6(4,4.1,.8,2.8,.75,2.4),o6(8,.1,0,1.1,1.0,0),o6(9,.1,1.3,4,1.2,.4)]},
  'Magenta Dolmen':{sky:'Magenta Hour',sun:0,ground:1,seed:22,amp:2.6,sharp:.15,water:-.12,ripple:1.1,cloud:.1,yaw:.12,pitch:-.05,x:0,y:1.5,z:-4.4,sx:.9,sy:.34,th:[o6(5,.1,-.1,2,.85,.3)]},
  'Chrome Checkers':{sky:'Blue Monday',sun:1,ground:3,seed:5,amp:.5,sharp:0,water:-2,ripple:0,cloud:.7,yaw:0,pitch:-.1,x:0,y:2,z:-4.4,sx:.7,sy:.5,th:[o6(0,-1.4,-.1,1.4,1,0),o6(3,1.4,-.1,1.6,1,.5),o6(6,3.9,-.2,5,1.3,.4),o6(0,.2,-.1,-.6,.35,0),o6(8,-3.8,0,4.4,1,0)]},
  'Pillar Weather':{sky:'Lemon Rind',sun:3,ground:4,seed:10,amp:2,sharp:.6,water:-.05,ripple:.5,cloud:.6,yaw:0,pitch:.03,x:0,y:1.4,z:-5,sx:.36,sy:.32,th:[o6(7,-2.2,-.2,0,.95),o6(7,2.2,-.2,0,.95),o6(7,-2.4,-.2,3.4,.95),o6(7,2.4,-.2,3.4,.95),o6(0,0,.1,4,.9)]},
  'Marble Desert':{sky:'Lime Wash',sun:4,ground:2,seed:31,amp:3.8,sharp:.2,water:-2,ripple:0,cloud:.3,yaw:0,pitch:.02,x:0,y:1.6,z:-5,sx:-.4,sy:.36,th:[o6(9,1.5,-.6,1.6,1,0),o6(6,-3.3,-.4,4.6,1.7,.5),o6(1,-.6,-.2,-.3,.4,.3)]},
  'Meeting Outdoors':{sky:'No Moon',sun:4,ground:3,seed:9,amp:4.5,sharp:.8,water:-2,ripple:0,cloud:.4,yaw:0,pitch:.04,x:0,y:1.3,z:-5,sx:.3,sy:.4,th:[o6(2,0,-.2,3,1.4,0),o6(1,-1.7,-.1,.6,.4,-.4),o6(1,-.6,-.1,.1,.35,-.1),o6(1,.7,-.1,.2,.38,.2),o6(1,1.8,-.1,.8,.42,.5)]}};
app('forge','Vista Forge','forge','Creative',()=>{const w=OS.open({title:'Vista Forge 1.2 - untitled planet',icon:'forge',w:640,h:430,menu:[]});let s=structuredClone(FORGE_SETS['Eyeball Lake']),dirty=true,job=null;
  const left=el('div',{class:'grow col',style:'min-width:200px'}),side=el('div',{class:'col scroll pad',style:'width:212px;flex:none'});w.body.style.flexDirection='row';w.body.append(left,side);const c=w.canvas(640,480,left),g=c.g;
  let up=false,t0=0;const st=(t)=>w.status(t,'640 x 480, 24 bit color'),note=(a,b='')=>{const p=new Px(g);p.r(0,0,640,480,'#000').t(a,320,200,'#fff',22,'Hole','center').t(b,320,232,'#999',16,'Hole','center')};
  const load=()=>{up=false;job=null;t0=performance.now();st('Loading the rendering engine...');Forge.lost=()=>{if(!w.dead)load()};Forge.ready().then(e=>{if(w.dead)return;if(e){t0=0;st('');return note(e==='none'?'Vista Forge needs a 3D card, and this computer has none.':'The rendering engine did not start.',e==='none'?'':'Close Vista Forge and open it again.')}up=true;dirty=true;st('Drag the picture to look. Arrow keys to walk.')})};
  const low=()=>{if(job)return;const G=Forge._gl;Forge.uni(s,160,120);G.drawArrays(G.TRIANGLES,0,3);g.imageSmoothingEnabled=false;g.drawImage(Forge.cv,0,Forge.H-120,160,120,0,0,640,480)};
  const touch=()=>{if(job){job=null;st('Render stopped.')}dirty=true};
  const range=(k,n,a,b,step)=>{const r=el('input',{type:'range',min:a,max:b,step,value:s[k],oninput:()=>{s[k]=+r.value;touch()}});return el('label',{},n,r)};
  const sel=(k,n,opts)=>{const r=el('select',{style:'width:100%',onchange:()=>{s[k]=typeof s[k]==='number'?+r.value:r.value;touch()}},...opts.map(([v,t])=>el('option',{value:v,selected:v===s[k]},t)));return el('label',{},n,r)};
  const ui=()=>{side.replaceChildren(
    el('button',{style:'font-weight:700;min-height:32px',onclick:render},'RENDER'),
    sel('sky','Sky',Object.keys(Forge.SKIES).map(k=>[k,k])),sel('sun','In the sky',Forge.SUNS.map((n,i)=>[i,n])),sel('ground','Ground',Forge.GROUNDS.map((n,i)=>[i,n])),
    range('seed','Which planet',0,99,1),range('amp','Mountains',0,10,.1),range('sharp','Pointiness',0,1,.05),range('water','Flood',-2,1,.02),range('ripple','Ripples',0,3,.1),range('cloud','Weather',-.6,1,.05),range('sx','Sun left / right',-1.5,1.5,.05),range('sy','Sun height',.05,1.3,.05),
    el('fieldset',{class:'col'},el('legend',{},'Things (up to 6)'),...s.th.map((o,i)=>el('div',{class:'row',style:'flex-wrap:nowrap;gap:2px'},el('span',{style:'flex:1;overflow:hidden;white-space:nowrap'},Forge.THINGS[o.t]),...[['◄',()=>o.x-=.3],['►',()=>o.x+=.3],['▲',()=>o.y+=.2],['▼',()=>o.y-=.2],['+',()=>o.s*=1.15],['-',()=>o.s/=1.15],['x',()=>{s.th.splice(i,1);ui()}]].map(([t,f])=>el('button',{style:'padding:2px 0;width:17px;min-height:20px',onclick:()=>{f();Snd.click();touch()}},t)))),
      s.th.length<6&&el('select',{onchange:e=>{const f=2.6;s.th.push(o6(+e.target.value,s.x+Math.sin(s.yaw)*6+rnd(-1.5,1.5),-.2,s.z+Math.cos(s.yaw)*6,1,s.yaw+Math.PI*(+e.target.value===4)));Snd.pop();ui();touch()}},el('option',{},'Add a thing...'),...Forge.THINGS.map((n,i)=>el('option',{value:i},n)))),
    el('button',{onclick:()=>{const K=Object.keys(Forge.SKIES);s={sky:pick(K),sun:rint(0,4),ground:rint(0,5),seed:rint(0,99),amp:rnd(1,9),sharp:rnd(),water:pick([-2,-.1,0,.1]),ripple:rnd(2),cloud:rnd(-.3,1),yaw:0,pitch:0,x:0,y:1.7,z:-5,sx:rnd(-.5,.5),sy:rnd(.2,.5),th:Array.from({length:rint(1,5)},()=>o6(rint(0,9),rnd(-3,3),rnd(-.4,.1),rnd(0,5),rnd(.4,1.2),rnd(TAU)))};Snd.boing();ui();touch()}},'Surprise planet'));};
  const waits=['Calculating terrain','Polishing','Counting light','Inflating clouds','Moistening lake','Adding 1995','Tracing reflections','Nearly'];
  function render(){if(!up)return;dirty=false;const me=job={y:0};g.fillStyle='#000';g.fillRect(0,0,640,480);const go=()=>{if(job!==me||w.dead)return;const n=8;Forge.strip(s,g,me.y,n);me.y+=n;g.fillStyle='#0f0';if(me.y<480)g.fillRect(0,me.y,640,2);st(`${waits[me.y/64|0]||'Nearly'}... ${Math.round(me.y/4.8)}%`);if(me.y%32===0)Snd.note(300+me.y,{d:.04,v:.04});if(me.y<480)setTimeout(go,24);else{job=null;Snd.tada();st('Render complete.');me.done=1}};go()}
  const save=async()=>{if(dirty){await OS.msg('Vista Forge','Press RENDER first. What you see now is only a sketch.','warn');return}if(job)return;const n=await OS.ask('Save picture','Name of this place:','vista '+rint(10,99)+'.bmp');if(n&&FS.save(n,'pic',c.toDataURL('image/png')))return n};
  w.menu([['File',[['Save picture...',save],['Save and use as wallpaper',async()=>{const n=await save();if(n){Set95.wall='file:'+n;Save.put();desktop()}}],['Close',()=>w.close()]]],['Places',Object.keys(FORGE_SETS).map(k=>[k,()=>{s=structuredClone(FORGE_SETS[k]);ui();touch()}])]]);
  drag(c,(e,o)=>{s.yaw=o.yaw-o.dx*.005;s.pitch=clamp(o.p+o.dy*.005,-1.2,1.2);touch()},()=>({yaw:s.yaw,p:s.pitch}));w.wantkeys=true;
  w.pad([[0],['ArrowUp','▲'],[0],['ArrowLeft','◄'],['ArrowDown','▼'],['ArrowRight','►']],[['pageup','+'],['pagedown','-']],left);
  load();w.loop(dt=>{if(!up){if(t0){const q=(performance.now()-t0)/1000;note('Loading the rendering engine','.'.repeat(1+(q*3|0)%6));if(q>8)new Px(g).t('The first time can take a minute on some computers.',320,262,'#777',14,'Hole','center')}return}const k=w.keys,f=(k.ArrowUp||k.w?1:0)-(k.ArrowDown||k.s?1:0),r=(k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0),u=(k.PageUp||k.pageup||k.e?1:0)-(k.PageDown||k.pagedown||k.q?1:0);if(f||r||u){s.x+=(Math.sin(s.yaw)*f+Math.cos(s.yaw)*r)*dt*3;s.z+=(Math.cos(s.yaw)*f-Math.sin(s.yaw)*r)*dt*3;s.y=clamp(s.y+u*dt*2,.2,8);touch()}if(dirty===true&&!job){low();dirty='shown'}});
  ui();return w},{single:true});
