// ---------- windows, menus, taskbar, desktop ----------
const APPS={};                       // id -> {name,icon,run(arg),cat}
function app(id,name,ic,cat,run,o={}){APPS[id]={id,name,icon:ic,cat,run,...o}}
const COLORS={16:['16 Colors','pal16'],256:['256 Colors','pal256'],4096:['High Color (12 bit)','pal4k']};
const FPSOF={dagger:25,gloom:35,openhouse:26,wander:27,melt:28,beetle:28,display:30};
const rate=(id,d3)=>{if(FPSOF[id])return FPSOF[id];const h=[...String(id||'x')].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);return d3?24+h%9:36+h%10};
const OS={wins:[],z:10,S:1,active:null,
  run(id,arg){const a=APPS[id];if(!a)return;Snd.init();
    if(a.single){const w=this.wins.find(w=>w.app===id);if(w){w.focus();w.onarg?.(arg);return w}}
    this.cur=id;let w;try{w=a.run(arg)}catch(e){console.error(e);this.msg(a.name,`${a.name} has performed an illegal operation and will be shut down.\n\nIf the problem persists, contact the program vendor.\n\n${e.message}`,'stop')}
    this.cur=null;Buddy?.notice(id);return w},
  // Set95.res is '' (fill the window) or '800x600' and so on: a fixed desktop, scaled to fit with black round it like a real tube
  X0:0,Y0:0,
  size(){const w=innerWidth,h=innerHeight,k=Math.min(w/960,h/640),o=$('#os'),m=/^(\d+)x(\d+)$/.exec(Set95.res||'');let a,b;
    if(m){a=+m[1];b=+m[2];this.S=Math.min(w/a,h/b);this.X0=Math.round((w-a*this.S)/2);this.Y0=Math.round((h-b*this.S)/2)}else{this.S=Set95.scale||(k>=1.95?2:k>=1.4?1.5:1);if(w/this.S<360)this.S=1;a=w/this.S;b=h/this.S;this.X0=this.Y0=0}
    o.style.width=a+'px';o.style.height=b+'px';o.style.left=this.X0+'px';o.style.top=this.Y0+'px';o.style.transform=this.S===1?'':`scale(${this.S})`;o.style.filter=COLORS[Set95.depth]?`url(#${COLORS[Set95.depth][1]})`:'';this.W=a;this.H=b-28},
  open({title='',icon:ic='logo',w=400,h=300,x,y,resizable=true,menu,modal}={}){
    const W=this.W,H=this.H,n=this.wins.length,chrome=26+(menu?20:0);
    const ww=Math.min(w+6,W),hh=Math.min(h+chrome,H);
    x??=clamp((W-ww)/2+(n%6-2)*20,0,Math.max(0,W-ww));y??=clamp((H-hh)/2+(n%6-2)*20,0,Math.max(0,H-hh));
    const win={app:this.cur,keys:{},_close:[],loops:[],title:title,icon:ic,
      onclose(f){this._close.push(f)},
      setTitle(t){this.title=t;ts.textContent=t;OS.tasks()},
      focus(){this.el.classList.remove('min');if(OS.active!==this){OS.active?.blur();OS.active=this;this.el.classList.add('act')}this.el.style.zIndex=++OS.z;OS.tasks()},
      blur(){this.el.classList.remove('act');this.keys={};this.onblur?.();if(OS.active===this)OS.active=null},
      min(){this.el.classList.add('min');this.blur();OS.top();OS.tasks()},
      close(){if(this.dead)return;if(this.beforeclose&&this.beforeclose()===false)return;this.dead=true;for(const f of this._close)try{f()}catch(e){console.error(e)}this.el.remove();OS.wins=OS.wins.filter(q=>q!==this);if(OS.active===this)OS.active=null;OS.top();OS.tasks()},
      // steady animation loop that stops with the window and rests while minimised
      // nothing in 1995 ran at 60: small programs get 36-45 frames a second, anything 3D 24-32. Set w.fps to choose, or press Turbo in Display
      loop(f){let last=performance.now(),t=0,due=0;const go=now=>{if(win.dead)return;requestAnimationFrame(go);if(now<due-2)return;const fps=Set95.turbo?999:win.fps||rate(win.app,win.is3d);due=Math.max(due+1000/fps,now-1000/fps);const dt=Math.min(.066,Math.max(0,(now-last)/1000));last=now;if(win.el.classList.contains('min')||Saver.on)return;t+=dt;const n=GL.n;f(dt,t);if(GL.n!==n)win.is3d=true};requestAnimationFrame(go)},
      timer(f,ms){const i=setInterval(()=>win.dead||f(),ms);this.onclose(()=>clearInterval(i));return i},
      later(f,ms){const i=setTimeout(()=>win.dead||f(),ms);this.onclose(()=>clearTimeout(i));return i},
      menu(def){if(!mb)return;mb.replaceChildren(...def.map(([name,items])=>{const d=el('div',{},name);d.onpointerdown=e=>{e.stopPropagation();win.focus();if(d.classList.contains('on'))return OS.closeMenus();OS.closeMenus();d.classList.add('on');const r=OS.rect(d);OS.menu(typeof items==='function'?items():items,r.x,r.y+r.h).onshut=()=>d.classList.remove('on')};return d}))},
      status(...a){st??=this.el.insertBefore(el('div',{class:'st'}),null);st.replaceChildren(...a.map(s=>el('div',{},s)));return st},
      // pixel canvas that keeps its shape; c.pt(event) gives canvas coordinates
      canvas(w,h,parent){const c=canv(w,h),s=el('div',{class:'stage'},c);(parent||this.body).append(s);
        const fit=()=>{const k=Math.min(s.clientWidth/w,s.clientHeight/h)||1;c.style.width=w*k+'px';c.style.height=h*k+'px';c.style.left=(s.clientWidth-w*k)/2+'px';c.style.top=(s.clientHeight-h*k)/2+'px'};
        const ro=new ResizeObserver(fit);ro.observe(s);this.onclose(()=>ro.disconnect());fit();
        c.pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height]};c.g=c.getContext('2d',{willReadFrequently:false});c.g.imageSmoothingEnabled=false;c.stage=s;return c},
      // first-person games keep the mouse while they are in front. Menus, messages and o.free() let it go for a moment; Esc lets it go until the next click.
      // where the browser refuses (some embedded pages) nothing breaks: on() stays false and dragging still works
      grab(c,o={}){let want=true,ours=false,no=0,was=false,ht=0;const on=()=>document.pointerLockElement===c,ok=()=>!win.dead&&OS.active===win&&!OS.menus.length&&!Saver.on&&!o.free?.(),tip=el('div',{class:'lookhint'});c.stage.append(tip);
        const hint=t=>{tip.textContent=t;tip.style.opacity=1;clearTimeout(ht);ht=setTimeout(()=>tip.style.opacity=0,2600)},bad=()=>{if(++no>14)want=false},take=()=>{if(on()||!ok())return;try{const q=c.requestPointerLock();q?.catch?.(bad)}catch(e){bad()}},drop=()=>{if(on()){ours=true;document.exitPointerLock()}};
        const ch=()=>{if(on()){was=true;ours=false;no=0;want=true;if(!win.hinted){win.hinted=1;hint('Press Esc to release the mouse')}}else if(was){was=false;win.keys={};if(!ours){want=!!o.lost?.();no=0;if(!want&&!win.dead)hint('Click here to use the mouse')}ours=false}};
        document.addEventListener('pointerlockchange',ch);win.timer(()=>{if(on()){if(!ok())drop()}else if(want&&matchMedia('(any-pointer:fine)').matches)take()},160);win.onclose(()=>{document.removeEventListener('pointerlockchange',ch);clearTimeout(ht);if(on())document.exitPointerLock()});
        return win.look={on,take:()=>{no=0;want=true;take()},toggle(){on()?(want=false,drop()):this.take()}}},
      // the usual controls on top of that: turn(da,dp) in radians, tap() for a click
      mouselook(c,turn,tap,o){const L=win.grab(c,o);let d=null;c.onpointerdown=e=>{d={x:e.clientX,y:e.clientY,m:0,took:!L.on(),id:e.pointerId};if(e.pointerType!=='touch'&&d.took)L.take();if(!L.on())try{c.setPointerCapture(e.pointerId)}catch(_){}};
        c.onpointermove=e=>{if(L.on()){const f=v=>clamp(v,-160,160)*.0026;turn(-f(e.movementX),-f(e.movementY));return}if(!d)return;const x=e.clientX-d.x,y=e.clientY-d.y;d.x=e.clientX;d.y=e.clientY;d.m+=Math.abs(x)+Math.abs(y);turn(-x*.006/OS.S,-y*.005/OS.S)};
        c.onpointerup=()=>{const q=d;d=null;if(q&&(L.on()?!q.took:q.m<6))tap?.()};c.onpointercancel=()=>d=null;return L},
      // on-screen buttons for touch: {ArrowUp:'▲',...} left cluster, right cluster
      pad(left,right,parent){const mk=m=>el('div',{},...m.map(([k,t])=>k?el('button',{onpointerdown:e=>{e.preventDefault();win.keys[k]=1;win.onkey?.({key:k,code:k,preventDefault(){}})},onpointerup:()=>win.keys[k]=0,onpointerleave:()=>win.keys[k]=0},t):el('i')));(parent||this.body).append(el('div',{class:'tpad'},mk(left),mk(right)))},
    };
    const ts=el('span',{},title),mk=(g,f,l)=>{const c=canv(9,9);g(new Px(c.getContext('2d')));return el('button',{onclick:e=>{e.stopPropagation();Snd.click();f()},'aria-label':l,title:l},c)};
    const tb=el('div',{class:'tb'},icon(ic,16),ts,!modal&&mk(p=>p.r(1,7,5,2,K),()=>win.min(),'Minimize'),resizable&&!modal&&mk(p=>p.r(0,0,9,9,K).r(1,2,7,6,G),()=>win.el.classList.toggle('max'),'Maximize'),mk(p=>p.l(1,1,7,7,K,2).l(7,1,1,7,K,2),()=>win.close(),'Close'));
    let mb=menu?el('div',{class:'mb'}):null,st=null;
    win.body=el('div',{class:'bd'});
    win.el=el('div',{class:'win',style:`left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(ww)}px;height:${Math.round(hh)}px`},tb,mb,win.body);
    if(resizable){const gr=el('div',{class:'grip'});win.el.append(gr);drag(gr,(e,o)=>{win.el.style.width=Math.max(160,o.w+o.dx)+'px';win.el.style.height=Math.max(80,o.h+o.dy)+'px'},()=>({w:win.el.offsetWidth,h:win.el.offsetHeight}))}
    drag(tb,(e,o)=>{if(win.el.classList.contains('max'))return;win.el.style.left=clamp(o.x+o.dx,40-win.el.offsetWidth,this.W-40)+'px';win.el.style.top=clamp(o.y+o.dy,0,this.H-20)+'px'},()=>({x:win.el.offsetLeft,y:win.el.offsetTop}));
    tb.ondblclick=e=>resizable&&e.target.tagName!=='BUTTON'&&win.el.classList.toggle('max');
    win.el.addEventListener('pointerdown',()=>{if(OS.active!==win)win.focus()},true);
    $('#wins').append(win.el);this.wins.push(win);win.focus();if(menu)win.menu(menu);
    if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();
    return win},
  top(){const l=this.wins.filter(w=>!w.el.classList.contains('min')).sort((a,b)=>b.el.style.zIndex-a.el.style.zIndex)[0];l?.focus()},
  tasks(){$('#tasks')?.replaceChildren(...this.wins.map(w=>el('button',{class:'task'+(w===this.active?' on':''),title:w.title,onclick:()=>w===this.active?w.min():w.focus()},icon(w.icon,16),el('span',{},w.title))))},
  rect(n){const r=n.getBoundingClientRect(),S=this.S;return{x:(r.left-this.X0)/S,y:(r.top-this.Y0)/S,w:r.width/S,h:r.height/S}},
  // items: [label,fn|submenu,{icon,chk,dim}] or '-'
  menus:[],
  menu(items,x,y,{big,depth=0,cls='',up}={}){
    this.closeMenus(depth);const m=el('div',{class:'menu '+(big?'big ':'')+cls});
    for(const it of items){if(it==='-'){m.append(el('hr'));continue}
      const[label,act,o={}]=it,sub=Array.isArray(act)||o.sub;
      const d=el('div',{class:(sub?'sub ':'')+(o.chk?'chk ':'')+(o.dim?'dim':'')},big&&o.icon?icon(o.icon,cls==='begin'?24:16):null,label);
      const openSub=()=>{const r=this.rect(d);this.menu(typeof act==='function'?act():act,r.x+r.w-2,r.y-3,{big,depth:depth+1,from:r})};
      d.onpointerenter=e=>{for(const k of m.children)k.classList.remove('hot');d.classList.add('hot');if(e.pointerType==='mouse'){if(sub)openSub();else this.closeMenus(depth+1)}};
      d.onclick=e=>{e.stopPropagation();if(o.dim)return;if(sub)return openSub();this.closeMenus();Snd.click();act?.()};m.append(d)}
    m.onpointerdown=e=>e.stopPropagation();$('#os').append(m);const w=m.offsetWidth,h=m.offsetHeight;
    if(up)y-=h;m.style.left=clamp(x+w>this.W?(depth?x-w-40:this.W-w):x,0,Math.max(0,this.W-w))+'px';m.style.top=clamp(y,0,Math.max(0,this.H+28-h-(depth?28:0)))+'px';
    this.menus[depth]=m;return m},
  closeMenus(d=0){for(const m of this.menus.splice(d)){m.remove();m.onshut?.()}},
  msg(title,text,ic='info',btns=['OK']){if(ic==='stop'){Snd.bad();Buddy.pose('fright',3);if(/illegal operation/.test(text)&&Math.random()<.5)setTimeout(()=>Buddy.mishap('tv'),3300)}else if(ic==='warn')Snd.chord();else Snd.ding();
    return new Promise(res=>{const lines=text.split('\n').reduce((n,l)=>n+Math.ceil((l.length+1)/52),0),w=this.open({title,icon:ic,w:Math.min(360,Math.max(230,text.length*4+80)),h:Math.min(420,72+Math.max(2,lines)*16),resizable:false,modal:true});
      let r=null;w.body.append(el('div',{class:'dlg'},icon(ic),el('p',{},text)),el('div',{class:'btns'},...btns.map((b,i)=>el('button',{onclick:()=>{r=i;w.close()}},b))));w.onclose(()=>res(r));$('button',w.body).focus()})},
  ask(title,text,val=''){return new Promise(res=>{const w=this.open({title,icon:'help',w:300,h:110,resizable:false,modal:true}),i=el('input',{value:val,style:'width:100%',id:'askbox'});let r=null;const ok=()=>{r=i.value.trim();w.close()};
    w.body.append(el('div',{class:'pad col grow'},text,i),el('div',{class:'btns'},el('button',{onclick:ok},'OK'),el('button',{onclick:()=>w.close()},'Cancel')));i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')ok();if(e.key==='Escape')w.close()};w.onclose(()=>res(r));i.focus();i.select()})},
};
// drag helper: fn(event,{...start,dx,dy}) in OS pixels
function drag(node,fn,start,end){node.addEventListener('pointerdown',e=>{if(e.button||e.target.tagName==='BUTTON')return;e.preventDefault();const o=start?.(e)||{},sx=e.clientX,sy=e.clientY;try{node.setPointerCapture(e.pointerId)}catch(_){}
  const mv=q=>{o.dx=(q.clientX-sx)/OS.S;o.dy=(q.clientY-sy)/OS.S;fn(q,o)},up=q=>{node.removeEventListener('pointermove',mv);node.removeEventListener('pointerup',up);node.removeEventListener('pointercancel',up);end?.(q,o)};
  node.addEventListener('pointermove',mv);node.addEventListener('pointerup',up);node.addEventListener('pointercancel',up)})}
const typing=e=>/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
addEventListener('keydown',e=>{const w=OS.active;if(e.key==='Escape'&&OS.menus.length){OS.closeMenus();return}
  if(!w||typing(e))return;if(e.target.tagName==='BUTTON'&&/^(Enter| )$/.test(e.key)&&!w.wantkeys)return;w.keys[e.key.length===1?e.key.toLowerCase():e.key]=1;w.onkey?.(e);if(/^(Arrow|\s$| $)/.test(e.key)&&(w.onkey||w.wantkeys))e.preventDefault()});
addEventListener('keyup',e=>{const w=OS.active;if(w)w.keys[e.key.length===1?e.key.toLowerCase():e.key]=0});
addEventListener('blur',()=>{if(OS.active)OS.active.keys={}});
document.addEventListener('pointerdown',()=>OS.closeMenus());
addEventListener('contextmenu',e=>{if(!/^(INPUT|TEXTAREA)$/.test(e.target.tagName))e.preventDefault()});

// ---------- icons you can select, open and drag ----------
function fileIcon(name,ic,open,ctx,movable){
  const d=el('div',{class:'ico',tabIndex:-1,role:'button','aria-label':name},icon(ic),el('span',{},name));let last=0,moved=false;
  const sel=()=>{for(const s of d.parentNode.querySelectorAll('.sel'))s.classList.remove('sel');d.classList.add('sel')};
  d.addEventListener('pointerdown',e=>{e.stopPropagation();OS.closeMenus();sel();moved=false});
  d.addEventListener('click',e=>{if(moved)return;const n=performance.now();if(e.pointerType==='touch'||n-last<450){last=0;Snd.click();open()}else last=n});
  d.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();sel();OS.menu([['Open',open],...(ctx||[])],(e.clientX-OS.X0)/OS.S,(e.clientY-OS.Y0)/OS.S)};
  if(movable)drag(d,(e,o)=>{if(Math.hypot(o.dx,o.dy)>5)moved=true;if(moved){d.style.left=clamp(o.x+o.dx,0,OS.W-60)+'px';d.style.top=clamp(o.y+o.dy,0,OS.H-50)+'px'}},()=>({x:d.offsetLeft,y:d.offsetTop}));
  return d}
const DESKTOP=['files','bin','net','mail','marbles','shovel','gloom','smudge','daub','forge','midi','melt','wander','openhouse','shop','knead','beetle','soup','device','jar','lamp','omni','dos','basic'];
function desktop(){
  const box=$('#icons');box.replaceChildren();const ch=70,cw=80,rows=Math.max(1,Math.floor((OS.H-6)/ch));
  const list=[...DESKTOP,...Set95.installed.filter(i=>APPS[i])];if(Save.d.flags.attic)list.push('attic');
  list.forEach((id,i)=>{const a=APPS[id];if(!a)return;const d=fileIcon(a.name,id==='bin'&&FS.binned().length?'bin':a.icon,()=>OS.run(id),null,true);d.style.left=4+Math.floor(i/rows)*cw+'px';d.style.top=6+(i%rows)*ch+'px';box.append(d)});
  const wl=wallOf(Set95.wall),dk=$('#desk');
  dk.style.backgroundImage=wl?`url("${wl.src}")`:'';dk.classList.toggle('wall',!!wl);dk.classList.toggle('tile',!!wl?.tile)}
function theme(){const t=THEMES[Set95.theme]||{},r=document.documentElement.style;for(const k of['face','hi','lt','lo','dk','ink','title','title2','tink','off','offink','desk','sel','selink','paper'])t[k]?r.setProperty('--'+k,t[k]):r.removeProperty('--'+k);$('#os').classList.toggle('crt',Set95.crt)}
const THEMES={Standard:{},
  'Mustard Stand':{face:'#ffd83a',hi:'#fff3a0',lt:'#ffe880',lo:'#b08000',title:'#d01010',title2:'#ff7a00',tink:'#ff0',off:'#7a4a00',offink:'#ffd83a',desk:'#d01010',sel:'#d01010'},
  'Deep End':{face:'#9ec9cf',hi:'#e4fbff',lt:'#bfe0e4',lo:'#4a7a84',title:'#003a4a',title2:'#12a0a8',desk:'#0a5a6a',sel:'#005a6a',off:'#5a8a90'},
  'Swamp':{face:'#9aa07a',hi:'#d8dcb0',lt:'#b4ba90',lo:'#5a6040',title:'#2a3a10',title2:'#7a8a20',tink:'#e8f0a0',desk:'#3a4a20',sel:'#3a4a10',off:'#6a704a'},
  'Plum Job':{face:'#c8a8c8',hi:'#f8e0f8',lt:'#d8bcd8',lo:'#7a547a',title:'#4a0a4a',title2:'#d050a0',desk:'#5a2a6a',sel:'#6a1a6a',off:'#8a6a8a'},
  'Hotel Lobby':{face:'#c8b088',hi:'#f4e4c0',lt:'#d8c4a0',lo:'#80643c',title:'#6a1010',title2:'#a86a20',tink:'#ffe8b0',desk:'#7a2a2a',sel:'#7a1a1a',off:'#94805c'},
  'Night Shift':{face:'#3a3a44',hi:'#6a6a7a',lt:'#4a4a56',lo:'#1c1c22',dk:'#000',ink:'#d8ffd8',title:'#0a4a0a',title2:'#20a040',tink:'#d8ffd8',off:'#26262e',offink:'#7a7a8a',desk:'#08080c',sel:'#20a040',selink:'#000',paper:'#e8f8e8'}};

// ---------- the bar at the bottom ----------
const CATS=[['Games','gloom'],['Office','calc'],['Creative','paint'],['Learning','book'],['Unexplained','device'],['Accessories','calc'],['DOS Programs','dos']];
function beginMenu(){
  const of=c=>Object.values(APPS).filter(a=>a.cat===c&&(!a.need||Set95.installed.includes(a.id))).map(a=>[a.name,()=>OS.run(a.id),{icon:a.icon}]);
  const m=OS.menu([
    ['Programs',CATS.map(([c,i])=>[c,of(c),{icon:i}]),{icon:'folder'}],
    ['Documents',()=>FS.recent(),{icon:'txt',sub:true}],
    ['Settings',[['Display',()=>OS.run('display'),{icon:'display'}],['Sound Card Setup',()=>OS.run('sndset'),{icon:'chip'}],['Desktop Helper',()=>Buddy.toggle(),{icon:'nobby'}],['Forget Everything...',forget,{icon:'stop'}]],{icon:'chip'}],
    ['Screen Savers',Object.keys(SAVERS).map(n=>[n,()=>Saver.start(n),{icon:'saver'}]),{icon:'saver'}],
    ['Help',()=>OS.run('help'),{icon:'help'}],
    ['Run...',async()=>{const s=await OS.ask('Run','Type the name of a program, folder, or document, and Porthole will open it for you.');if(s)runName(s)||OS.msg(s,`Cannot find "${s}". Make sure that the name is correct, and then try again.`,'stop')},{icon:'run'}],'-',
    ['Shut Down...',()=>shutdown(),{icon:'off'}]],0,OS.H+2,{big:true,cls:'begin',up:true});
  m.append(el('div',{class:'spine'},'Porthole 95'));$('#begin').classList.add('on');m.onshut=()=>$('#begin').classList.remove('on')}
function runName(s){s=s.toLowerCase().trim().replace(/\.(exe|com|bat)$/,'');const a=Object.values(APPS).find(a=>a.id===s||a.name.toLowerCase()===s||a.exe===s);if(a&&(!a.need||Set95.installed.includes(a.id))){OS.run(a.id);return a}
  if(s==='marble'){OS.msg('Run','They cannot be opened from here.','info');return true}return null}
async function forget(){if(await OS.msg('Forget Everything','This erases your drawings, your marbles, your settings and whatever is in the jar.\n\nThis cannot be undone.','warn',['Forget','Keep'])===0){Save.wipe();location.reload()}}
function taskbar(){
  const clk=el('span'),tick=()=>clk.textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});tick();setInterval(tick,5000);
  const spk=icon('snd',16);spk.style.cursor='pointer';spk.onpointerdown=e=>{e.stopPropagation();OS.closeMenus();const r=el('input',{type:'range',min:0,max:1,step:.05,value:Set95.vol,id:'vol',oninput:()=>Snd.volume(+r.value),onchange:()=>Snd.ding()});const m=OS.menu([],OS.W-150,OS.H,{up:true});m.append(el('div',{style:'display:block;width:130px'},'Volume',r));m.style.top=OS.H-m.offsetHeight+'px'};
  $('#bar').replaceChildren(el('button',{id:'begin',style:'font-weight:700',onpointerdown:e=>{e.stopPropagation();Snd.init();if(OS.menus.length)OS.closeMenus();else beginMenu()},onkeydown:e=>{if(e.key==='Enter'){OS.closeMenus();beginMenu()}}},icon('logo',16),'Begin'),el('div',{id:'tasks'}),el('div',{id:'tray',class:'thin'},spk,clk));
  $('#icons').onpointerdown=()=>{for(const s of $('#icons').querySelectorAll('.sel'))s.classList.remove('sel');OS.active?.blur();OS.tasks()};
  $('#icons').oncontextmenu=e=>{e.preventDefault();OS.menu([['Line up Icons',desktop],['Shake Icons',()=>{Snd.boing();for(const d of $('#icons').children){d.style.left=rnd(OS.W-80)+'px';d.style.top=rnd(OS.H-70)+'px'}}],'-',['Close every window',()=>[...OS.wins].forEach(w=>w.close())],'-',['Properties',()=>OS.run('display')]],(e.clientX-OS.X0)/OS.S,(e.clientY-OS.Y0)/OS.S)}}
addEventListener('resize',()=>{OS.size();desktop();for(const w of OS.wins){w.el.style.left=Math.min(w.el.offsetLeft,OS.W-60)+'px';w.el.style.top=Math.min(w.el.offsetTop,Math.max(0,OS.H-30))+'px'}});

// ---------- marbles ----------
const MARBLES=[
  ['bin','Bin Blue','#2a7ad0','Somebody threw this one away.'],
  ['paint','Bang Red','#e03030','Some pictures are finished. Others need to go off with a bang.'],
  ['gloom','Gloom Green','#30a030','In the first corridor of GLOOM, one wall is only pretending.'],
  ['pool','Chlorine','#30d0d0','Where the tiles are wet and nobody swims, walk to the far end.'],
  ['cellar','Cellar Amber','#e09020','DOS has a cellar. Something down there is round and wants a light.'],
  ['web','Ring Pink','#ff60b0','Follow the web ring all the way round until it bites its tail.'],
  ['shop','Penny Purple','#9040d0','The number shop has a till. Seven, seven times.'],
  ['soup','Primordial','#a0c020','Stir the soup until everybody is in it. Then add salt.'],
  ['device','Seventh','#f0f0f0','The Device opens for people who can match a shape by ear.'],
  ['lamp','Lamplight','#ffe040','Tell Dr. Lamp what you have lost.'],
  ['tooth','Enamel','#f0e8d0','Finish a patient in Cavity.'],
  ['chain','Bad Luck Black','#303030','One of your letters asks to be sent to seven people. Send it.'],
];
function marble(id){if(Save.d.marbles.includes(id))return false;const m=MARBLES.find(m=>m[0]===id);if(!m)return false;Save.d.marbles.push(id);Save.put();
  const n=Save.d.marbles.length,c=canv(96,96),g=c.getContext('2d');let t=0;Snd.seq([72,76,79,84,88],.09,{type:'sine',d:.5,v:.14});
  const box=el('div',{class:'mtoast out'},c,el('div',{style:'font-weight:700;margin:6px 0 3px'},`You found a marble: ${m[1]}`),el('div',{},n===MARBLES.length?'That is every one of them.':n===12?'That makes twelve. Something upstairs has unlocked.':`${n} of ${MARBLES.length}. It goes in the bag.`));$('#os').append(box);
  const iv=setInterval(()=>{t++;drawMarble(g,48,48,40,m[2],t*.12)},40);setTimeout(()=>{clearInterval(iv);box.remove();if(n>=12&&!Save.d.flags.attic){Save.d.flags.attic=1;Save.put();desktop();Snd.tada();OS.msg('The Attic','There is a new door on your desktop.','door')}},4200);
  OS.wins.find(w=>w.app==='marbles')?.refresh?.();return true}
function drawMarble(g,x,y,r,col,a){g.save();g.clearRect(x-r-2,y-r-2,r*2+4,r*2+4);ball(g,x,y,r,col);g.beginPath();g.arc(x,y,r*.93,0,TAU);g.clip();g.lineWidth=r*.16;for(let k=0;k<3;k++){g.strokeStyle=['#fffc','#ffd23fcc','#ff5a3acc'][k];g.beginPath();for(let i=-r;i<=r;i+=2){const yy=y+Math.sin(i/r*2.4+a+k*2.1)*r*.5*Math.cos(i/r*1.4);i===-r?g.moveTo(x+i,yy):g.lineTo(x+i,yy)}g.stroke()}g.restore();g.fillStyle='#fffb';g.beginPath();g.ellipse(x-r*.35,y-r*.45,r*.2,r*.12,-.6,0,TAU);g.fill()}
app('marbles','Lost Marbles','bag','Unexplained',()=>{const w=OS.open({title:'Lost Marbles',icon:'bag',w:560,h:520});
  w.refresh=()=>{w.body.replaceChildren(el('div',{class:'pad',style:'line-height:1.4'},'A bag of marbles went missing in this computer in 1995. Click an empty place for a hint.'),el('div',{class:'pad in grow scroll',style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;align-content:start'},...MARBLES.map(m=>{const got=Save.d.marbles.includes(m[0]),c=canv(56,56),g=c.getContext('2d');if(got)drawMarble(g,28,28,25,m[2],m[1].length);else new Px(g).e(28,28,25,25,'#ddd','#888').t('?',28,17,'#888',22,'Arial','center');return el('div',{style:'text-align:center',onclick:()=>{if(got){Snd.note(rnd(900,1800),{type:'sine',d:.4});return}hint.textContent=m[3]}},c,el('div',{},got?m[1]:'???'))})),hint);w.status(`${Save.d.marbles.length} of ${MARBLES.length} found`)};
  const hint=el('div',{class:'pad',style:'min-height:32px;font-weight:700'},'');w.refresh();return w},{single:true});
