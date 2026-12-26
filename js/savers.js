// ---------- screen savers. Each gets (canvas,w,h) and returns {draw(dt,t),end()} ----------
const SAVERS={};
// a small three.js view that draws itself onto a chunky 2D canvas; one GL context is shared by everything 3D
const GL={r:null,get(w,h){if(!this.r){try{this.r=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});this.r.setPixelRatio(1);this.r.outputColorSpace=THREE.LinearSRGBColorSpace}catch(e){this.fail=true;return null}}
    const s=this.r.getSize(new THREE.Vector2());if(s.x!==w||s.y!==h)this.r.setSize(w,h,false);return this.r},
  render(scene,cam,g,w,h,bg=0){const r=this.get(w,h);if(!r){g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillText('This needs a 3D card. Ask for one for your birthday.',10,20);return}
    r.setClearColor(bg,1);cam.aspect=w/h;cam.updateProjectionMatrix();r.render(scene,cam);g.drawImage(r.domElement,0,0,w,h)},
  free(s){s.traverse(o=>{o.geometry?.dispose();const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(q=>{q.map?.dispose();q.dispose()})})},
  tex(c,rx=1,ry=1){const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t}};
function lit(s){s.add(new THREE.AmbientLight(0xffffff,.7));const d=new THREE.DirectionalLight(0xffffff,2.4);d.position.set(3,5,6);s.add(d)}

SAVERS['Pipes']=(c,w,h)=>{const g=c.getContext('2d'),N=9;let s,cam,ps,used,n;
  const cols=[0xd8a820,0x9a9a9a,0x30a8a8,0xc01818,0x7040c0,0x30a040,0xe07ab0];
  const geo=new THREE.CylinderGeometry(.22,.22,1,10),jo=new THREE.SphereGeometry(.3,12,8),el_=new THREE.SphereGeometry(.22,10,8);
  const reset=()=>{s=new THREE.Scene();lit(s);cam=new THREE.PerspectiveCamera(60,w/h,.1,100);const a=rnd(TAU);cam.position.set(Math.sin(a)*12,rnd(-5,5),Math.cos(a)*12);cam.lookAt(0,0,0);used=new Set;n=0;ps=[];for(let i=0;i<3;i++)add()};
  const add=()=>{const p=[rint(-N/2,N/2),rint(-N/2,N/2),rint(-N/2,N/2)].map(Math.round);ps.push({p,d:null,m:new THREE.MeshPhongMaterial({color:pick(cols),shininess:90,specular:0xffffff}),tea:Math.random()<.04})};
  const dirs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];let ac=0;reset();
  return{draw(dt){ac+=dt;while(ac>.035){ac-=.035;for(const q of [...ps]){let o=dirs.filter(d=>{const t=q.p.map((v,i)=>v+d[i]);return t.every(v=>Math.abs(v)<=N/2)&&!used.has(t.join())});
        if(!o.length){ps.splice(ps.indexOf(q),1);if(n<750)add();continue}const d=q.d&&o.includes(q.d)&&Math.random()<.72?q.d:pick(o);
        if(d!==q.d){const j=new THREE.Mesh(Math.random()<.25?jo:el_,q.m);j.position.set(...q.p);s.add(j)}
        const m=new THREE.Mesh(geo,q.m);m.position.set(...q.p.map((v,i)=>v+d[i]/2));if(d[0])m.rotation.z=Math.PI/2;if(d[2])m.rotation.x=Math.PI/2;s.add(m);q.d=d;q.p=q.p.map((v,i)=>v+d[i]);used.add(q.p.join());n++}
      if(!ps.length||n>900)reset()}GL.render(s,cam,g,w,h)},end(){geo.dispose();jo.dispose();el_.dispose()}}};

const WALLTEX={brick(a='#a01818',b='#d8d0c8'){const c=canv(64,64),g=c.getContext('2d'),p=new Px(g);p.r(0,0,64,64,b);for(let y=0;y<4;y++)for(let x=-1;x<3;x++)p.r(x*32+(y%2)*16+2,y*16+2,28,12,a);const d=g.getImageData(0,0,64,64);for(let i=0;i<d.data.length;i+=4){const n=rnd(-22,22);for(let k=0;k<3;k++)d.data[i+k]+=n}g.putImageData(d,0,0);return c},
  speck(a,am=30){const c=canv(64,64),g=c.getContext('2d');g.fillStyle=a;g.fillRect(0,0,64,64);const d=g.getImageData(0,0,64,64);for(let i=0;i<d.data.length;i+=4){const n=rnd(-am,am);for(let k=0;k<3;k++)d.data[i+k]+=n}g.putImageData(d,0,0);return c},
  panel(){const c=this.speck('#d8d8d8',28);new Px(c.getContext('2d')).r(0,0,64,2,'#f8f8f8').r(0,0,2,64,'#f8f8f8').r(62,0,2,64,'#a0a0a0');return c}};
SAVERS['Brick Maze']=(c,w,h)=>{const g=c.getContext('2d'),n=13;let s,cam,m,pos,dir,yaw,q,turn=0,mv=0,flip=0,roll=0,goal,sprites;
  const make=()=>{m=Array.from({length:n},()=>Array(n).fill(1));const carve=(x,y)=>{m[y][x]=0;for(const[a,b]of shuffle([[2,0],[-2,0],[0,2],[0,-2]])){const X=x+a,Y=y+b;if(X>0&&Y>0&&X<n&&Y<n&&m[Y][X]){m[y+b/2][x+a/2]=0;carve(X,Y)}}};carve(1,1);
    if(s)GL.free(s);s=new THREE.Scene();s.fog=new THREE.Fog(0,2,9);cam=new THREE.PerspectiveCamera(75,1,.05,40);
    const mat=[0,1,2,3,4,5].map(()=>new THREE.MeshBasicMaterial({map:GL.tex(WALLTEX.brick())})),b=new THREE.BoxGeometry(1,1,1);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x]){const e=new THREE.Mesh(b,mat[0]);e.position.set(x,.5,y);s.add(e)}
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(n,n),new THREE.MeshBasicMaterial({map:GL.tex(WALLTEX.speck('#c08a10',40),n,n)}));fl.rotation.x=-Math.PI/2;fl.position.set(n/2-.5,0,n/2-.5);s.add(fl);
    const ce=new THREE.Mesh(new THREE.PlaneGeometry(n,n),new THREE.MeshBasicMaterial({map:GL.tex(WALLTEX.panel(),n*2,n*2)}));ce.rotation.x=Math.PI/2;ce.position.set(n/2-.5,1,n/2-.5);s.add(ce);
    sprites=[];const free=[];for(let y=1;y<n;y++)for(let x=1;x<n;x++)if(!m[y][x]&&x+y>4)free.push([x,y]);shuffle(free);
    const sp=(ic,k)=>{const[x,y]=free.pop(),e=new THREE.Sprite(new THREE.SpriteMaterial({map:GL.tex(icon(ic)),transparent:true}));e.position.set(x,.45,y);e.scale.setScalar(.5);s.add(e);sprites.push({e,k,x,y})};
    sp('logo','end');sp('duck');sp('knob');sp('worm');for(let i=0;i<3;i++){const[x,y]=free.pop(),e=new THREE.Mesh(new THREE.OctahedronGeometry(.25),new THREE.MeshNormalMaterial({flatShading:true}));e.position.set(x,.5,y);s.add(e);sprites.push({e,k:'flip',x,y})}
    pos=[1,1];dir=0;yaw=0;turn=0;mv=0;flip=0};
  const DX=[1,0,-1,0],DY=[0,1,0,-1],open=d=>!m[pos[1]+DY[d&3]]?.[pos[0]+DX[d&3]];make();
  return{draw(dt,t){const sp=1.7;if(turn){const st=Math.sign(turn)*Math.min(Math.abs(turn),dt*3);yaw+=st;turn-=st;if(Math.abs(turn)<1e-4)turn=0}else if(mv>0){mv-=dt*sp;if(mv<=0){mv=0;for(const f of sprites)if(f.x===pos[0]&&f.y===pos[1]){if(f.k==='end')return make();if(f.k==='flip'){flip=flip?0:Math.PI;f.e.visible=false;f.x=-1}}}}
      else{let d=dir;if(open(dir+1)){dir=dir+1&3;turn=Math.PI/2}else if(open(dir)){}else if(open(dir+3)){dir=dir+3&3;turn=-Math.PI/2}else{dir=dir+2&3;turn=Math.PI}
        pos[0]+=DX[dir];pos[1]+=DY[dir];mv=1}
      roll+=(flip-roll)*Math.min(1,dt*3);const k=turn?1:mv;cam.position.set(pos[0]-DX[dir]*k,.5,pos[1]-DY[dir]*k);cam.up.set(0,1,0);cam.lookAt(cam.position.x+Math.cos(yaw),.5,cam.position.z+Math.sin(yaw));cam.rotateZ(roll);
      for(const f of sprites)f.e.rotation.y=t,f.e.rotation.x=t*.7;GL.render(s,cam,g,w,h)},end(){GL.free(s)}}};

SAVERS['Flying Portholes']=(c,w,h)=>{const g=c.getContext('2d'),ic=canv(64,64);logo(new Px(ic.getContext('2d')),32,32,30);const a=Array.from({length:45},()=>({x:rnd(-1,1),y:rnd(-1,1),z:rnd(.05,1)}));
  return{draw(dt){g.fillStyle='#000';g.fillRect(0,0,w,h);g.imageSmoothingEnabled=false;a.sort((p,q)=>q.z-p.z);for(const p of a){p.z-=dt*.16;if(p.z<.03){p.z=1;p.x=rnd(-1,1);p.y=rnd(-1,1)}const s=h*.03/p.z;g.drawImage(ic,w/2+p.x*w*.4/p.z-s/2,h/2+p.y*h*.4/p.z-s/2,s,s)}}}};
SAVERS['Mystery Lines']=(c,w,h)=>{const g=c.getContext('2d'),q=[0,1].map(i=>({h:i*160+300,p:Array.from({length:4},()=>({x:rnd(w),y:rnd(h),a:rnd(60,140)*pick([1,-1]),b:rnd(60,140)*pick([1,-1])})),old:[]}));let ac=0;
  return{draw(dt){g.fillStyle='#000';g.fillRect(0,0,w,h);ac+=dt;const st=ac>.05;if(st)ac=0;for(const s of q){s.h+=dt*12;for(const p of s.p){p.x+=p.a*dt;p.y+=p.b*dt;if(p.x<0||p.x>w)p.a=Math.abs(p.a)*(p.x<0?1:-1);if(p.y<0||p.y>h)p.b=Math.abs(p.b)*(p.y<0?1:-1)}
      if(st){s.old.push(s.p.map(p=>[p.x,p.y]));if(s.old.length>9)s.old.shift()}g.strokeStyle=hsl(s.h,100,60);g.lineWidth=1;for(const o of s.old){g.beginPath();o.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.stroke()}}}}};
SAVERS['Starfield']=(c,w,h)=>{const g=c.getContext('2d'),a=Array.from({length:220},()=>[rnd(-1,1),rnd(-1,1),rnd(.02,1)]);return{draw(dt){g.fillStyle='#000';g.fillRect(0,0,w,h);for(const s of a){s[2]-=dt*.22;if(s[2]<.02){s[0]=rnd(-1,1);s[1]=rnd(-1,1);s[2]=1}const k=Math.max(1,Math.round((1-s[2])*4));g.fillStyle=s[2]>.6?'#888':'#fff';g.fillRect(w/2+s[0]*w/2/s[2]|0,h/2+s[1]*h/2/s[2]|0,k,k)}}}};
SAVERS['Flower Box']=(c,w,h)=>{const g=c.getContext('2d'),s=new THREE.Scene();lit(s);const cam=new THREE.PerspectiveCamera(45,1,.1,50);cam.position.z=7;const geo=new THREE.BoxGeometry(2,2,2,10,10,10),base=geo.attributes.position.array.slice();
  const m=new THREE.Mesh(geo,[0xe02020,0x20c020,0x2040ff,0xffe020,0xff30e0,0x20e0e0].map(c=>new THREE.MeshPhongMaterial({color:c,shininess:100,specular:0xffffff,side:2})));s.add(m);let vx=1.2,vy=.9;
  return{draw(dt,t){const p=geo.attributes.position,k=Math.sin(t*1.3)*1.4+.5;for(let i=0;i<p.count;i++){const x=base[i*3],y=base[i*3+1],z=base[i*3+2],r=Math.hypot(x,y,z),f=lerp(1,1.6/r,k);p.setXYZ(i,x*f,y*f,z*f)}p.needsUpdate=true;geo.computeVertexNormals();
    m.rotation.x+=dt;m.rotation.y+=dt*1.4;m.position.x+=vx*dt;m.position.y+=vy*dt;const lx=2.6*w/h-1;if(Math.abs(m.position.x)>lx)vx=-Math.sign(m.position.x)*Math.abs(vx);if(Math.abs(m.position.y)>1.6)vy=-Math.sign(m.position.y)*Math.abs(vy);GL.render(s,cam,g,w,h)},end(){GL.free(s)}}};
SAVERS['Golden Worms']=(c,w,h)=>{// smooth metal worms with faces drift over a sunset that never finishes
  const g=c.getContext('2d'),bg=canv(w,h),b=bg.getContext('2d'),q=b.createLinearGradient(0,0,0,h);[['#b8a0e0',0],['#f0a0b0',.5],['#ff5a1a',1]].forEach(([k,o])=>q.addColorStop(o,k));b.fillStyle=q;b.fillRect(0,0,w,h);for(let i=0;i<40;i++){b.fillStyle=`rgba(255,235,240,${rnd(.05,.2)})`;b.beginPath();b.ellipse(rnd(w),rnd(h),rnd(w*.1,w*.4),rnd(2,8),-.12,0,TAU);b.fill()}
  const ws=Array.from({length:5},(_,i)=>({x:rnd(w),y:rnd(h),p:rnd(9),s:rnd(.6,1.3),v:rnd(8,20)})).sort((a,b)=>a.s-b.s);
  return{draw(dt,t){g.drawImage(bg,0,0);for(const o of ws){o.x+=o.v*dt;if(o.x>w+90)o.x=-90;const R=h*.055*o.s;for(let i=46;i>=0;i--){const k=i/46,r=R*(k<.08?1.05:(1-k)**.8+.04),x=o.x-Math.sin(t*1.1+o.p+k*5)*R*1.7*k-k*R*2,y=o.y+Math.sin(t*.6+o.p)*h*.05+k*R*8;ball(g,x,y,r,i%5<1?'#8a8010':'#b0a81c')}
      const x=o.x,y=o.y+Math.sin(t*.6+o.p)*h*.05;g.fillStyle='#4a4404';g.beginPath();g.ellipse(x-R*.38,y-R*.12,R*.18,R*(Math.sin(t+o.p)>.96?.02:.1),0,0,TAU);g.ellipse(x+R*.38,y-R*.12,R*.18,R*(Math.sin(t+o.p)>.96?.02:.1),0,0,TAU);g.fill();ball(g,x,y+R*.12,R*.17,'#d8d040');g.strokeStyle='#4a4404';g.lineWidth=Math.max(1,R*.07);g.beginPath();g.arc(x,y+R*.35,R*.3,.3,Math.PI-.3);g.stroke()}}}};
SAVERS['Late for a Meeting']=(c,w,h)=>{const g=c.getContext('2d');const msgs=['WHERE IS EVERYBODY','the meeting was in the other room','PLEASE HOLD','it is 1995 and it always has been','HAS ANYONE SEEN GERALD','you left the oven on (1995)'];let x=w,m=pick(msgs),y=h/2,hue=0;return{draw(dt){g.fillStyle='#000';g.fillRect(0,0,w,h);x-=dt*w*.22;hue+=dt*50;g.font=`italic 700 ${h*.16|0}px "Times New Roman",serif`;const tw=g.measureText(m).width;if(x<-tw){x=w;m=pick(msgs);y=rnd(h*.25,h*.85)}g.fillStyle=hsl(hue,100,30);g.fillText(m,x+3,y+3);g.fillStyle=hsl(hue,100,65);g.fillText(m,x,y)}}};

const Saver={on:null,idle:0,
  start(name){if(this.on)this.stop();const box=el('div',{id:'saver'}),k=Math.min(1,900/OS.W),c=canv(Math.round(OS.W*k*.75),Math.round((OS.H+28)*k*.75));box.append(c);$('#os').append(box);
    const o=SAVERS[name](c,c.width,c.height),t0=performance.now();let last=t0;this.on={box,o};const me=this.on;const go=n=>{if(this.on!==me)return;requestAnimationFrame(go);const dt=clamp((n-last)/1000,0,.05);last=n;o.draw(dt,(n-t0)/1000)};requestAnimationFrame(go);
    let sx=null;const quit=e=>{if(performance.now()-t0<500)return;if(e.type==='pointermove'){sx??=[e.clientX,e.clientY];if(Math.hypot(e.clientX-sx[0],e.clientY-sx[1])<12)return}e.preventDefault();e.stopPropagation();this.stop()};
    me.quit=quit;for(const ev of['pointerdown','pointermove','keydown'])addEventListener(ev,quit,true)},
  stop(){const m=this.on;if(!m)return;this.on=null;for(const ev of['pointerdown','pointermove','keydown'])removeEventListener(ev,m.quit,true);m.o.end?.();m.box.remove();this.idle=0}};
for(const ev of['pointerdown','pointermove','keydown'])addEventListener(ev,()=>Saver.idle=0,{passive:true,capture:true});
setInterval(()=>{if(!OS.ready||Saver.on||calm||!Set95.wait)return;if(OS.wins.some(w=>w.noidle&&!w.el.classList.contains('min')))return;Saver.idle+=5;if(Saver.idle>=Set95.wait*60)Saver.start(SAVERS[Set95.saver]?Set95.saver:'Pipes')},5000);

// ---------- Display Properties ----------
const WALLS=[['eye','Eyeball Lake'],['worms','Worm Jewel'],['dolmen','Magenta Dolmen'],['chess','Chrome Checkers'],['pillars','Pillar Weather'],['desert','Marble Desert'],['cloud','Office Sky'],['monolith','Meeting Outdoors']];
app('display','Display Properties','display','Accessories',()=>{const w=OS.open({title:'Display Properties',icon:'display',w:400,h:400,resizable:false});let tab=0,stop;
  const kill=()=>{stop?.();stop=null};w.onclose(kill);
  const mon=()=>{const c=canv(152,112),f=el('div',{class:'out',style:'padding:10px;margin:0 auto 6px;width:172px;flex:none'},c);return[f,c]};
  const draw=()=>{kill();const tabs=['Wallpaper','Screen Saver','Appearance','Screen'],bd=el('div',{class:'col grow pad out',style:'overflow:auto'});
    w.body.replaceChildren(el('div',{class:'row',style:'gap:0;padding:6px 6px 0'},...tabs.map((t,i)=>el('button',{class:i===tab?'on':'',onclick:()=>{tab=i;draw()}},t))),bd);const[f,c]=mon(),g=c.getContext('2d');
    if(tab===0){bd.append(f);const list=el('div',{class:'in scroll grow',style:'min-height:90px'});const all=[['none','(None)'],...WALLS,...Save.d.files.filter(q=>q.type==='pic'&&!q.bin).map(q=>['file:'+q.name,q.name])];
      const prev=()=>{const v=Set95.wall,src=v.startsWith('file:')?FS.user(v.slice(5))?.data:v!=='none'&&`wall/${v}.png`;g.fillStyle=getComputedStyle($('#os')).backgroundColor;g.fillRect(0,0,152,112);if(src){const i=new Image;i.onload=()=>g.drawImage(i,0,0,152,112);i.src=src}
        list.replaceChildren(...all.map(([id,n])=>el('div',{style:'padding:3px 4px;'+(id===v?'background:var(--sel);color:var(--selink)':''),onclick:()=>{Set95.wall=id;Save.put();desktop();prev()}},n)))};
      bd.append(list,el('div',{class:'row'},el('button',{onclick:()=>{Set95.fit='stretch';Save.put();desktop()}},'Stretch'),el('button',{onclick:()=>{Set95.fit='tile';Save.put();desktop()}},'Tile'),el('button',{onclick:()=>OS.run('forge')},'Render a new one...')));prev()}
    if(tab===1){bd.append(f);const s=el('select',{id:'svsel',onchange:()=>{Set95.saver=s.value;Save.put();go()}},...Object.keys(SAVERS).map(n=>el('option',{value:n,selected:n===Set95.saver},n)));const wt=el('select',{id:'svwait',onchange:()=>{Set95.wait=+wt.value;Save.put()}},...[[0,'Never'],[1,'1 minute'],[3,'3 minutes'],[10,'10 minutes']].map(([v,n])=>el('option',{value:v,selected:v===Set95.wait},n)));
      const go=()=>{kill();const o=SAVERS[s.value](c,152,112);let on=1,t0=performance.now(),l=t0;const f=n=>{if(!on)return;requestAnimationFrame(f);if(Saver.on)return;const dt=clamp((n-l)/1000,0,.05);l=n;o.draw(dt,(n-t0)/1000)};requestAnimationFrame(f);stop=()=>{on=0;o.end?.()}};go();
      bd.append(el('div',{class:'row'},el('label',{},'Screen saver: ',s),el('button',{onclick:()=>Saver.start(s.value)},'Preview')),el('label',{class:'row'},'Wait: ',wt),el('div',{},'Prevents your fish from burning into the glass.'))}
    if(tab===2)bd.append('Colour scheme:',...Object.entries(THEMES).map(([n,t])=>el('button',{class:n===Set95.theme?'on':'',style:'display:flex;gap:8px;align-items:center',onclick:()=>{Set95.theme=n;Save.put();theme();draw()}},...['desk','title','title2','face'].map(k=>el('i',{style:`width:18px;height:12px;background:${t[k]||{desk:'#008080',title:'#000080',title2:'#000080',face:'#c0c0c0'}[k]}`})),n)));
    if(tab===3)bd.append('Pixel size:',el('div',{class:'row'},...[[0,'Automatic'],[1,'Small'],[1.5,'Medium'],[2,'Large']].map(([v,n])=>el('button',{class:v===Set95.scale?'on':'',onclick:()=>{Set95.scale=v;Save.put();OS.size();desktop();draw()}},n))),'Glass:',el('div',{class:'row'},el('button',{class:Set95.crt?'on':'',onclick:()=>{Set95.crt=!Set95.crt;Save.put();theme();draw()}},'Scan lines and curved corners')),'Room:',el('div',{class:'row'},el('button',{class:Set95.room===false?'':'on',onclick:()=>{Set95.room=Set95.room===false;Save.put();Set95.room?Room.start():Room.stop();draw()}},'Fan and hard disk noise')),document.fullscreenEnabled&&el('button',{onclick:()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})},'Whole screen on / off'),el('button',{onclick:e=>{const o=$('#os');o.animate([{transform:`scale(${OS.S})`},{transform:`scale(${OS.S*1.04},${OS.S*.7})`},{transform:`scale(${OS.S*.98},${OS.S*1.05})`},{transform:`scale(${OS.S})`}],{duration:500});Snd.drone(60,'square',.1).stop();Snd.noise({d:.4,f:200,v:.5,type:'lowpass'})}},'Degauss'))};
  draw();return w},{single:true});
