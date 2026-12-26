// ---------- GLOOM: corridors, a stapler, and the furniture has turned ----------
const GLOOM_MAPS=[
{name:'E1M1: LOST PROPERTY',floor:'#5a4a38',ceil:'#38383c',t:[
'111111111111111111111111',
'1P....1......1.....2222.',
'1.....1..a...1.....2..2.',
'1.....D......D..m..2..2.',
'1.....1...h..1.....2222.',
'1111S111111111..a..1....',
'.1...1...1...1.....1....',
'.1.*.1...1...111D111....',
'.1.m.1...1.....1.1......',
'.11111...111...1.1111111',
'.........1.....1.......1',
'111111111111111111...a.1',
'1......1.............h.1',
'1..a...D......b........1',
'1......1..............m1',
'1..o...1..o......o.....1',
'1.a....111111111D1111111',
'1..g...1......1..1......',
'1......1..b...D..1......',
'11111111......1..1......',
'.......1..h...1.a1......',
'.......111111113D3333...',
'...............3....3...',
'...............3.a..E...',
'...............3....3...',
'...............333333...']},
{name:'E1M2: THE TEETH FLOOR',floor:'#6a3030',ceil:'#401818',t:[
'444444444444444444444444',
'4P.......4......4......4',
'4........4..b...4..k...4',
'4...o....D......4......4',
'4........4..b...4...c..4',
'4....m...4......D......4',
'44444D44444444444..b...4',
'4.......4.......4......4',
'4..b....4...h...44444444',
'4.......D.......4......4',
'4....a..4..b....D..mm..4',
'4.......4.......4..mh..4',
'444D44444444D4444......4',
'4......4........4..a...4',
'4..a...4..o..o..44444444',
'4......4........44444444',
'4..m...4...b....4......4',
'4......D........K......4',
'4..h...4...c....44444E44',
'4......4..o..o..4.......',
'4......4........4.......',
'44444444444444444.......']},
{name:'E1M3: MANAGEMENT',floor:'#2a3a4a',ceil:'#101824',t:[
'555555555555555555555555',
'5P..5.........5........5',
'5...5..a...a..5..h..m..5',
'5...D.........5........5',
'5...5..o...o..D...c....5',
'55555.........5........5',
'5...5....b....5...m....5',
'5.m.S.........5555D55555',
'5.h.5555D555555........5',
'55555........5...a..a..5',
'5............5.........5',
'5..m..o..o...D...b.b...5',
'5............5.........5',
'5......h.....5...m..h..5',
'5555555D555555555D555555',
'5......................5',
'5.m..................m.5',
'5......................5',
'5....o....Z.......o....5',
'5......................5',
'5.h..................h.5',
'5......................5',
'55555555555E555555555555']}];
const GloomArt={make(){if(this.t)return;const TW=64,mk=f=>{const c=canv(TW,TW),g=c.getContext('2d');f(new Px(g),g);const d=g.getImageData(0,0,TW,TW).data,sh=[];for(let s=0;s<16;s++){const a=new Uint32Array(TW*TW),k=(16-s)/16;for(let i=0;i<a.length;i++){const j=i*4;a[i]=d[j+3]<128?0:0xff000000|(d[j+2]*k)<<16|(d[j+1]*k)<<8|(d[j]*k)}sh.push(a)}return sh};
  const grain=(g,n)=>{const d=g.getImageData(0,0,64,64);for(let i=0;i<d.data.length;i+=4){const v=rnd(-n,n);for(let k=0;k<3;k++)d.data[i+k]+=v}g.putImageData(d,0,0)};this.mk=mk;
  const base={1:mk((p,g)=>{p.r(0,0,64,64,'#7a5a3a');for(let y=0;y<4;y++)for(let x=-1;x<3;x++)p.r(x*32+y%2*16+1,y*16+1,30,14,y%2?'#96704a':'#8a6642');grain(g,14)}),2:mk((p,g)=>{p.r(0,0,64,64,'#4a6a5a');for(let i=0;i<64;i+=16)p.r(i,0,2,64,'#2a4038');p.r(0,30,64,5,'#c8b040');grain(g,12)}),3:mk((p,g)=>{p.r(0,0,64,64,'#606874');p.r(4,4,56,56,'#7a8490',K);for(const[x,y]of[[8,8],[54,8],[8,54],[54,54]])p.e(x,y,2,2,K);p.r(20,20,24,14,'#0a2a0a',K).t('OK',25,21,'#0f0',12);grain(g,10)}),4:mk((p,g)=>{p.r(0,0,64,64,'#a03040');for(let x=0;x<4;x++){p.p([[x*16+1,0],[x*16+15,0],[x*16+12,16],[x*16+4,16]],'#f0e8d0',K);p.p([[x*16+4,64],[x*16+12,64],[x*16+15,46],[x*16+1,46]],'#f0e8d0',K)}p.e(32,31,24,9,'#701828');grain(g,16)}),5:mk((p,g)=>{p.r(0,0,64,64,'#2a4a7a');for(let y=0;y<4;y++){p.r(4,y*16+2,56,12,'#1a2a4a',K);for(let x=0;x<7;x++)p.r(8+x*7,y*16+6,4,4,pick(['#f04','#0f6','#fd0','#134']))}grain(g,8)}),
    D:mk((p,g)=>{p.r(0,0,64,64,'#8a8a90');p.r(6,4,52,56,'#6a6a74',K);for(let i=0;i<6;i++)p.p([[i*12-6,28],[i*12,28],[i*12+8,38],[i*12+2,38]],i%2?'#e8c020':K);p.r(28,44,8,4,'#0f0',K);grain(g,8)}),K:mk((p,g)=>{p.r(0,0,64,64,'#a08020');p.r(6,4,52,56,'#c8a030',K).e(32,26,7,7,K).p([[29,28],[35,28],[38,44],[26,44]],K);grain(g,8)}),E:mk((p,g)=>{p.r(0,0,64,64,'#303030');p.r(10,8,44,16,'#c00',K).t('EXIT',17,8,'#fff',15,'Arial');p.r(24,34,16,22,'#888',K).r(29,38,6,12,'#f00',K);grain(g,6)})};this.t=base;
  const S={};const sp=(n,f)=>S[n]=mk(f);
  const LampF=(o)=>(p)=>{const b=o.b||0;p.l(32,40,24,62,'#604010',4).l(32,40,40,62,'#604010',4).r(29,28+b,6,18,'#a07820',K).p([[20,6+b],[44,6+b],[54,30+b],[10,30+b]],o.hit?'#fff':'#ffd840',K,2).e(24,18+b,4,5,o.f?'#f00':'#fff',K).e(40,18+b,4,5,o.f?'#f00':'#fff',K).e(24,19+b,1.5,1.5,K).e(40,19+b,1.5,1.5,K).l(18,11+b,28,15+b,K,2).l(46,11+b,36,15+b,K,2);if(o.f)p.e(32,36+b,9,6,'#ffc','#f80',2)};
  sp('a0',LampF({}));sp('a1',LampF({b:2}));sp('af',LampF({f:1}));sp('ah',LampF({hit:1}));sp('ad',p=>p.p([[10,56],[24,48],[46,54],[54,62],[8,62]],'#b09020',K).l(20,60,50,52,'#604010',3).e(30,57,3,2,'#fff',K));
  const Bl=o=>p=>{const b=o.b||0;p.e(32,36+b,25,24-b,o.hit?'#fff':'#c04a80',K,2);p.e(32,42+b,18,o.f?15:9,'#400010',K);for(let i=0;i<6;i++){p.p([[16+i*5.4,36+b-(o.f?3:0)],[21+i*5.4,36+b-(o.f?3:0)],[18.5+i*5.4,43+b]],'#fff');p.p([[16+i*5.4,50+b+(o.f?4:0)],[21+i*5.4,50+b+(o.f?4:0)],[18.5+i*5.4,44+b]],'#fff')}p.e(24,22+b,5,5,'#ff0',K).e(40,22+b,5,5,'#ff0',K).e(25,23+b,2,2,K).e(39,23+b,2,2,K)};
  sp('b0',Bl({}));sp('b1',Bl({b:3}));sp('bf',Bl({f:1}));sp('bh',Bl({hit:1}));sp('bd',p=>{p.e(32,58,26,5,'#a03060',K).e(20,56,3,3,'#ff0',K);for(let i=0;i<5;i++)p.r(26+i*6,54,3,4,'#fff')});
  const Ey=o=>p=>{const b=o.b||0;p.p([[8,20+b],[0,8+b*2],[14,14+b]],'#804',K).p([[56,20+b],[63,8+b*2],[50,14+b]],'#804',K);ball(p.g,32,30+b,24,o.hit?'#fff':'#f0e0e0');for(let i=0;i<8;i++){const a=i*.8;p.l(32+Math.cos(a)*22,30+b+Math.sin(a)*22,32+Math.cos(a+.3)*13,30+b+Math.sin(a+.3)*13,'#d02020')}p.e(32,30+b,11,11,o.f?'#ff4000':'#30a040',K).e(32,30+b,5,5,K)};
  sp('c0',Ey({}));sp('c1',Ey({b:4}));sp('cf',Ey({f:1}));sp('ch',Ey({hit:1}));sp('cd',p=>p.e(32,58,20,4,'#d0c0c0',K).e(36,58,6,2,'#30a040',K));
  const Bo=o=>p=>{const s=o.hit?'#fff':'#303848';p.r(16,30,32,30,s,K).p([[24,30],[32,42],[40,30]],'#fff').p([[30,32],[34,32],[36,50],[32,56],[28,50]],'#c00').e(32,18,14,15,o.hit?'#fff':'#d8b090',K).e(32,8,14,5,'#444').r(20,12,24,7,o.f?'#f00':'#cfe',K).r(31,12,2,7,K).r(24,25,16,o.f?6:2,'#400',K).l(16,34,o.f?4:8,o.f?20:52,s,7).l(48,34,o.f?60:56,o.f?20:52,s,7)};
  sp('Z0',Bo({}));sp('Z1',Bo({}));sp('Zf',Bo({f:1}));sp('Zh',Bo({hit:1}));sp('Zd',p=>p.r(8,54,48,8,'#303848',K).e(12,56,6,5,'#d8b090',K).l(30,58,44,58,'#c00',3));
  sp('h',p=>p.r(20,42,24,20,'#e02020',K).r(20,46,24,8,'#fff').t('SOUP',21,44,'#c00',9).e(32,42,12,3,'#aaa',K));sp('m',p=>p.r(16,48,32,14,'#4060a0',K).r(16,48,32,4,'#80a0e0').t('STAPLES',17,52,'#fff',7));sp('g',p=>p.l(12,54,40,54,'#ffd040',5).p([[38,54],[56,42],[56,62]],'#ffd040',K).e(24,54,7,5,'#c09020',K).r(18,44,3,6,K).r(24,44,3,6,K));sp('k',p=>p.e(24,50,8,8,'#ffe040',K).e(24,50,3,3,K).r(32,48,18,4,'#ffe040',K).r(42,52,3,6,'#ffe040').r(47,52,3,5,'#ffe040'));
  sp('*',p=>ball(p.g,32,52,9,'#30c040'));sp('o',p=>{p.p([[22,46],[42,46],[38,62],[26,62]],'#a04a20',K);for(let i=0;i<7;i++)p.l(32,46,8+i*8,14+Math.abs(i-3)*7,'#2a8a30',3)});sp('fb',p=>p.e(32,34,9,9,'#ff8000').e(32,34,5,5,'#ffff80'));sp('tb',p=>p.p([[26,28],[38,28],[34,44],[30,44]],'#fff',K));sp('pf',p=>p.e(32,32,8,8,'#ffc').e(32,32,4,4,'#f80'));this.s=S}};
app('gloom','GLOOM','gloom','Games',()=>{const W=320,H=200,VH=168,w=OS.open({title:'GLOOM',icon:'gloom',w:640,h:400,menu:[]}),c=w.canvas(W,H),g=c.g,p=new Px(g);w.wantkeys=true;w.noidle=true;GloomArt.make();const A=GloomArt,im=g.createImageData(W,VH),B=new Uint32Array(im.data.buffer),Z=new Float32Array(W);
  let st='title',lv=0,map,doors,ens,P,msg='',msgT=0,shotT=0,bob=0,hurt=0,face=0,secrets=0,kills=0,total=0,tm=0,skill=1,fl,ce;
  const pack=h=>{const v=parseInt(h.slice(1),16);return[v>>16,v>>8&255,v&255]};
  const say=(s,t=2.5)=>{msg=s;msgT=t};
  const load=n=>{lv=n;const L=GLOOM_MAPS[n];map=L.t.map(r=>[...r]);doors={};ens=[];kills=total=0;fl=pack(L.floor);ce=pack(L.ceil);const keep=P&&P.hp>0?P:{hp:100,am:40,tr:false,wp:0};P={...keep,x:0,y:0,a:0,key:false};
    map.forEach((r,y)=>r.forEach((k,x)=>{if(k==='P'){P.x=x+.5;P.y=y+.5;r[x]='.'}else if('abcZ'.includes(k)){total++;ens.push({k,x:x+.5,y:y+.5,hp:{a:3,b:7,c:5,Z:70}[k]*(skill+1)/2,st:'idle',t:0,cd:rnd(1,2),h:0});r[x]='.'}else if('hmgk*o'.includes(k)){ens.push({k,x:x+.5,y:y+.5,item:1});r[x]='.'}else if('DKS'.includes(k))doors[x+','+y]={o:0,d:0,k,t:0}}));say(L.name,3);st='play'};
  const tile=(x,y)=>map[y|0]?.[x|0]??'1',solid=(x,y)=>{const k=tile(x,y);if(k==='.')return false;const d=doors[(x|0)+','+(y|0)];return!d||d.o<.8},wallAt=(x,y)=>{const k=tile(x,y);return k==='S'?(lv===2?'5':'1'):k};
  const move=(o,dx,dy,r=.22)=>{const ok=(x,y)=>!solid(x-r,y-r)&&!solid(x+r,y-r)&&!solid(x-r,y+r)&&!solid(x+r,y+r);if(ok(o.x+dx,o.y))o.x+=dx;else o.bump=1;if(ok(o.x,o.y+dy))o.y+=dy;else o.bump=1};
  const see=(a,b)=>{const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d*6);for(let i=1;i<n;i++)if(solid(lerp(a.x,b.x,i/n),lerp(a.y,b.y,i/n)))return false;return true};
  const wake=(x,y,r)=>{for(const e of ens)if(!e.item&&e.st==='idle'&&Math.hypot(e.x-x,e.y-y)<r&&see(e,P))e.st='go'};
  const hit=(e,d)=>{e.hp-=d;e.h=.12;e.st=e.st==='dead'?'dead':'go';Snd.note(e.k==='b'?90:300,{d:.12,type:'sawtooth',v:.14,to:60});if(e.hp<=0&&e.st!=='dead'){e.st='dead';kills++;face=1;if(e.k==='a'){Snd.noise({d:.35,f:4500,v:.3,q:3});Snd.note(1800,{d:.2,to:300,v:.06})}else Snd.noise({d:.5,f:500,to:100,type:'lowpass',v:.5});if(e.k==='Z')say('MANAGEMENT HAS LEFT THE BUILDING. FIND THE EXIT.',6)}};
  const fire=()=>{if(shotT>0||st!=='play')return;const w2=P.wp;if(P.am<(w2?3:1)){Snd.click();say('OUT OF STAPLES',1);shotT=.3;return}P.am-=w2?3:1;shotT=w2?.75:.26;wake(P.x,P.y,14);
    if(w2){Snd.note(233,{d:.4,type:'sawtooth',v:.25,to:180});Snd.note(350,{d:.4,type:'square',v:.12,to:260});Snd.noise({d:.3,f:700,v:.4})}else{Snd.noise({d:.07,f:2600,v:.4});Snd.note(190,{d:.08,v:.16,to:60})}
    for(let i=0;i<(w2?7:1);i++){const a=P.a+(w2?rnd(-.2,.2):rnd(-.015,.015));let best=null,bd=20;for(let d=0;d<20;d+=.1)if(solid(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d)){bd=d;break}for(const e of ens){if(e.item||e.st==='dead'||e.pr)continue;const X=e.x-P.x,Y=e.y-P.y,d=X*Math.cos(a)+Y*Math.sin(a),o=Math.abs(-X*Math.sin(a)+Y*Math.cos(a));if(d>0&&d<bd&&o<(e.k==='Z'?.45:.36)){bd=d;best=e}}if(best)hit(best,w2?rnd(1,2):rnd(1,1.8));ens.push({k:'pf',item:1,fx:1,t:.12,x:P.x+Math.cos(a)*(bd-.12),y:P.y+Math.sin(a)*(bd-.12)})}};
  const use=()=>{if(st!=='play')return;for(let d=.3;d<1.4;d+=.2){const x=P.x+Math.cos(P.a)*d|0,y=P.y+Math.sin(P.a)*d|0,k=tile(x,y),o=doors[x+','+y];if(o){if(k==='K'&&!P.key){say('THIS DOOR WANTS A YELLOW KEY');Snd.bad();return}if(!o.d){o.d=1;Snd.note(80,{d:.5,type:'sawtooth',v:.14,to:140});if(k==='S')say('A SECRET! YOU FEEL OBSERVED.')}return}
      if(k==='E'){if(lv===2&&ens.some(e=>e.k==='Z'&&e.st!=='dead')){say('YOU CANNOT LEAVE DURING A MEETING');Snd.bad();return}Snd.tada();st='won';tm=0;return}if(k!=='.')return}Snd.note(110,{d:.08,v:.1})};
  const ouch=n=>{if(st!=='play')return;P.hp-=n;hurt=.4;Snd.note(160,{d:.2,type:'sawtooth',v:.2,to:90});if(P.hp<=0){P.hp=0;st='dead';tm=0;Snd.seq([60,56,53,48],.2,{type:'sawtooth',d:.3,v:.12})}};
  const step=dt=>{const k=w.keys,run=k.Shift?1.6:1,f=(k.ArrowUp||k.w?1:0)-(k.ArrowDown||k.s?1:0),tr=(k.ArrowRight?1:0)-(k.ArrowLeft?1:0),sr=(k.d||k['.']?1:0)-(k.a||k[',']?1:0);P.a+=tr*dt*2.6;const v=dt*2.9*run,ca=Math.cos(P.a),sa=Math.sin(P.a);if(f||sr){move(P,(ca*f-sa*sr*.8)*v,(sa*f+ca*sr*.8)*v);bob+=dt*9*run}if(k[' ']||k.Control||k.fire||c.held)fire();
    for(const key in doors){const o=doors[key],[x,y]=key.split(',').map(Number);if(o.d===1){o.o+=dt*2;if(o.o>=1){o.o=1;o.d=2;o.t=4}}else if(o.d===2&&o.k!=='S'){o.t-=dt;if(o.t<0&&!(Math.abs(P.x-x-.5)<.85&&Math.abs(P.y-y-.5)<.85)&&!ens.some(e=>!e.item&&e.st!=='dead'&&Math.hypot(e.x-x-.5,e.y-y-.5)<.9))o.d=3}else if(o.d===3){o.o-=dt*2;if(o.o<=0){o.o=0;o.d=0}}}
    for(const e of [...ens]){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy);if(e.fx){e.t-=dt;if(e.t<0)ens.splice(ens.indexOf(e),1);continue}
      if(e.pr){e.x+=e.vx*dt;e.y+=e.vy*dt;if(solid(e.x,e.y)){ens.splice(ens.indexOf(e),1);continue}if(d<.4){ouch(e.dm);ens.splice(ens.indexOf(e),1)}continue}
      if(e.item){if(e.k==='o'||d>.55)continue;const got=e.k==='h'?(P.hp<100&&(P.hp=Math.min(100,P.hp+25),'HOT SOUP. +25')):e.k==='m'?(P.am+=20,'A BOX OF STAPLES'):e.k==='g'?(P.tr=true,P.wp=1,P.am+=15,'YOU GOT THE TRUMPET! (PRESS 2)'):e.k==='k'?(P.key=true,'A YELLOW KEY. IT IS WARM.'):e.k==='*'?(marble('gloom'),'SOMETHING ROUND AND GREEN'):null;if(got){say(got);Snd.seq([72,79],.06,{d:.08});ens.splice(ens.indexOf(e),1)}continue}
      if(e.st==='dead')continue;e.h-=dt;e.t+=dt;if(e.st==='idle'){if(d<9&&see(e,P)){e.st='go';Snd.note({a:900,b:70,c:400,Z:110}[e.k],{d:.4,type:'sawtooth',v:.12,to:{a:1400,b:50,c:200,Z:60}[e.k]})}continue}
      const vis=d<14&&see(e,P);e.cd-=dt;const sp={a:1.1,b:1.75,c:1.3,Z:1.5}[e.k];if(e.at>0){e.at-=dt;if(e.at<=0&&vis){if(e.k==='b'){if(d<1.2)ouch(rint(6,14)*skill)}else{const n=e.k==='Z'?5:1;for(let i=0;i<n;i++){const a=Math.atan2(dy,dx)+(i-(n-1)/2)*.22,s=e.k==='c'?5:4;ens.push({k:e.k==='Z'?'tb':'fb',pr:1,x:e.x+Math.cos(a)*.4,y:e.y+Math.sin(a)*.4,vx:Math.cos(a)*s,vy:Math.sin(a)*s,dm:rint(5,11)*skill})}Snd.noise({d:.25,f:900,to:300,v:.2})}}continue}
      if(vis&&e.cd<0&&(e.k==='b'?d<1.1:true)){e.at=.3;e.cd=e.k==='b'?.8:e.k==='Z'?rnd(.7,1.5):rnd(1.4,3);continue}
      if(!e.dir||e.bump||Math.random()<dt*1.5){e.bump=0;e.dir=Math.atan2(dy,dx)+(vis?rnd(-.7,.7):rnd(-2,2))}if(d>(e.k==='b'?.7:2.2))move(e,Math.cos(e.dir)*sp*dt,Math.sin(e.dir)*sp*dt,.25)}};
  const render=t=>{const dxv=Math.cos(P.a),dyv=Math.sin(P.a),px=-dyv*.66,py=dxv*.66,hz=VH/2;
    for(let y=0;y<hz;y++){const d=hz/(hz-y+.01)/1,s=clamp(1-d/9,.06,1);let i=y*W,j=(VH-1-y)*W;const x0=P.x+(dxv-px)*d,y0=P.y+(dyv-py)*d,sx=px*2*d/W,sy=py*2*d/W;let u=x0,v=y0;const c1=ce,f1=fl;for(let x=0;x<W;x++,i++,j++){const k=(Math.floor(u*2)+Math.floor(v*2))&1?1:.86,q=((u*64&63)*(v*64&63)&7)*.012+.94,m=s*k*q;B[j]=0xff000000|(f1[2]*m)<<16|(f1[1]*m)<<8|(f1[0]*m);const lp=((u%2+2)%2>.7&&(u%2+2)%2<1.3&&(v%3+3)%3<.8);B[i]=lp?0xff000000|(200*s)<<16|(235*s)<<8|(240*s):0xff000000|(c1[2]*s*k)<<16|(c1[1]*s*k)<<8|(c1[0]*s*k);u+=sx;v+=sy}}
    for(let x=0;x<W;x++){const cx=2*x/W-1,rx=dxv+px*cx,ry=dyv+py*cx;let mx=P.x|0,my=P.y|0;const ddx=Math.abs(1/rx),ddy=Math.abs(1/ry),sx=rx<0?-1:1,sy=ry<0?-1:1;let ax=(rx<0?P.x-mx:mx+1-P.x)*ddx,ay=(ry<0?P.y-my:my+1-P.y)*ddy,side=0,dist=30,tx=0,tex=null;
      for(let n=0;n<64;n++){if(ax<ay){ax+=ddx;mx+=sx;side=0}else{ay+=ddy;my+=sy;side=1}const k=map[my]?.[mx];if(k===undefined)break;if(k==='.')continue;let d=side?ay-ddy:ax-ddx;const o=doors[mx+','+my];
        if(o&&o.k!=='S'){const dd=d+(side?ddy:ddx)/2,hx=side?P.x+rx*dd-mx:P.y+ry*dd-my;if(hx<0||hx>1||hx<o.o)continue;dist=dd;tx=hx-o.o;tex=A.t[k];break}
        if(o&&o.o>.02){const dd=d+o.o*(side?ddy:ddx),hx=side?P.x+rx*dd-mx:P.y+ry*dd-my;if(o.o>=.98||hx<0||hx>1)continue;d=dd}
        dist=d;tx=side?P.x+rx*d:P.y+ry*d;tx-=Math.floor(tx);tex=A.t[wallAt(mx,my)]||A.t[1];break}
      Z[x]=dist;if(!tex)continue;dist=Math.max(.05,dist);const h=VH/dist,y0=(VH-h)/2,sd=clamp(dist*1.55+(side?2:0),0,14)|0,T=tex[sd],u=clamp(tx*64|0,0,63);const a=Math.max(0,Math.ceil(y0)),b=Math.min(VH,Math.ceil(y0+h));const st2=64/h;let v=(a-y0)*st2;for(let y=a,i=a*W+x;y<b;y++,i+=W,v+=st2)B[i]=T[((v&63)<<6)+u]}
    const inv=1/(px*dyv-dxv*py),L=ens.map(e=>({e,d:(e.x-P.x)**2+(e.y-P.y)**2})).sort((a,b)=>b.d-a.d);
    for(const{e}of L){const X=e.x-P.x,Y=e.y-P.y,tx=inv*(dyv*X-dxv*Y),ty=inv*(-py*X+px*Y);if(ty<.15)continue;let nm=e.k;if(!e.item&&!e.pr)nm=e.k+(e.st==='dead'?'d':e.h>0?'h':e.at>0?'f':(e.t*5|0)%2);const S=A.s[nm][clamp(ty*1.4,0,13)|0]||A.s[nm][0],sc=e.k==='Z'?1.25:e.fx||e.pr?.7:e.item?.8:1,h=VH/ty*sc,sx=W/2*(1+tx/ty),fy=VH/2+VH/ty/2,y0=(e.pr||e.fx)?VH/2-h/2:fy-h+(e.k==='c'&&e.st!=='dead'?-h*.12:0),x0=sx-h/2;
      for(let x=Math.max(0,Math.ceil(x0));x<Math.min(W,x0+h);x++){if(ty>=Z[x])continue;const u=clamp((x-x0)*64/h|0,0,63);for(let y=Math.max(0,Math.ceil(y0));y<Math.min(VH,y0+h);y++){const q=S[clamp((y-y0)*64/h|0,0,63)*64+u];if(q)B[y*W+x]=q}}}
    g.putImageData(im,0,0);if(hurt>0){g.fillStyle=`rgba(255,0,0,${hurt*.8})`;g.fillRect(0,0,W,VH)}
    const bx=W/2+Math.sin(bob)*6,by=VH+Math.abs(Math.cos(bob))*5+(shotT>0?8:0);if(P.wp){p.p([[bx-10,by],[bx-5,by-34],[bx+5,by-34],[bx+10,by]],'#e0b030',K).e(bx,by-38,22,13,'#ffd850',K,2).e(bx,by-40,14,7,'#604010',K);for(let i=0;i<3;i++)p.r(bx+11,by-24+i*7,5,4,'#fff',K);if(shotT>.55)p.e(bx,by-46,26,15,'#ffc').e(bx,by-46,14,8,'#fff')}
    else{p.p([[bx-20,by],[bx-13,by-26],[bx+12,by-26],[bx+18,by]],'#d8a080',K);p.p([[bx-11,by-8],[bx-7,by-46+(shotT>.15?6:0)],[bx+7,by-46+(shotT>.15?6:0)],[bx+11,by-8]],'#c02020',K).r(bx-6,by-49+(shotT>.15?6:0),12,5,'#bbb',K).r(bx-3,by-40,6,20,'#ff7070');if(shotT>.18)p.e(bx,by-52,9,7,'#ff8').e(bx,by-52,4,4,'#fff')}
    p.r(W/2-2,VH/2,5,1,'#0f08').r(W/2,VH/2-2,1,5,'#0f08');
    p.r(0,VH,W,32,'#6a6a62').r(0,VH,W,1,'#b0b0a4');const box=(x,n,v,cl)=>{p.r(x,VH+4,72,24,'#3a3a36',K).t(v,x+36,VH+2,cl,18,'Term','center').t(n,x+36,VH+17,'#ccc',10,'Hole','center')};box(6,'STAPLES',P.am,'#ff5030');box(84,'HEALTH',P.hp+'%','#ff5030');box(242,'KILLS',`${kills}/${total}`,'#e0d060');
    p.r(162,VH+2,28,28,'#222',K);const hp=P.hp,fx=176,fy=VH+16,lk=hurt>0?0:Math.round(Math.sin(t*.9)*2);p.e(fx,fy,10,12,hp>60?'#e0b090':hp>25?'#d0a070':'#a0a070',K).r(fx-9,fy-12,18,5,'#603010').e(fx-4,fy-2,3,hurt>0?1:2,'#fff').e(fx+4,fy-2,3,hurt>0?1:2,'#fff').r(fx-5+lk,fy-3,2,2,K).r(fx+3+lk,fy-3,2,2,K);if(face>0)p.r(fx-5,fy+4,10,4,'#fff',K);else p.r(fx-4,fy+(hp>40?5:6),8,1,K);if(hp<60)p.r(fx-2,fy+1,1,6,'#c00').r(fx+6,fy-7,1,5,'#c00');if(hp<30)p.l(fx-8,fy-5,fx-4,fy+2,'#c00',2);
    p.r(196,VH+4,40,24,'#3a3a36',K).t('1',201,VH+6,'#fd0',10).t('2',213,VH+6,P.tr?'#fd0':'#666',10);if(P.key)p.e(226,VH+20,3,3,'#fd0').r(229,VH+19,6,2,'#fd0');if(msgT>0)p.t(msg,4,3,'#000',14,'Term').t(msg,3,2,'#ff6040',14,'Term')};
  const title=t=>{for(let y=0;y<H;y++){g.fillStyle=`hsl(${8+Math.sin(y*.1+t)*8} 90% ${clamp(4+(y/H)**2*42+Math.sin(y*.4-t*4)*3,0,60)}%)`;g.fillRect(0,y,W,1)}for(let i=0;i<9;i++)p.p([[i*44-20,H],[i*44+4,H-50-(i*37%40)],[i*44+30,H]],'#160404');for(let i=8;i>=0;i--)p.t('GLOOM',W/2,18+i,i?`hsl(${i*3} 90% ${50-i*5}%)`:'#ffe080',74,'Impact,"Arial Black",sans-serif','center');const f=A.s;for(let i=0;i<3;i++){const S=canv(64,64),q=S.getContext('2d'),d=q.createImageData(64,64);new Uint32Array(d.data.buffer).set(f['abc'[i]+(t*3+i&1)][0]);q.putImageData(d,0,0);g.drawImage(S,60+i*70,96,64,64)}
    const o=['1  PLEASE BE GENTLE','2  ORDINARY TUESDAY','3  I HAVE DONE THIS BEFORE'];o.forEach((s,i)=>p.t(s,W/2,154+i*13,i+1===(t*2|0)%4?'#fff':'#ffb060',15,'Term','center'))};
  const go=k=>{skill=[.5,1,1.6][k-1];P=null;load(0);Snd.tada()};
  w.onkey=e=>{const k=e.key;if(e.repeat&&k!==' ')return;if(st==='title'){if('123'.includes(k))go(+k);else if(k==='Enter')go(2)}else if(st==='play'){if(k==='e'||k==='Enter')use();if(k==='1')P.wp=0;if(k==='2'){if(P.tr)P.wp=1;else say('YOU HAVE NO TRUMPET. YET.')}}else if(tm>1&&/^( |Enter|fire)$/.test(k))next()};
  const next=()=>{if(st==='dead'){P=null;load(lv)}else if(st==='won'){if(lv<2)load(lv+1);else st='end',tm=0}else if(st==='end')st='title'};
  c.onpointerdown=e=>{const[x,y]=c.pt(e);if(st==='title'){if(y>150)go(clamp(Math.floor((y-154)/13)+1,1,3));return}if(st!=='play')return tm>1&&next();c.held=e.pointerType==='mouse';if(e.pointerType==='mouse')try{const q=c.requestPointerLock?.();q?.catch?.(()=>{})}catch(_){}c.lx=e.clientX};
  c.onpointermove=e=>{if(!P||st!=='play')return;if(document.pointerLockElement===c)P.a+=e.movementX*.003;else if(e.pointerType==='touch'&&c.lx!=null){P.a+=(e.clientX-c.lx)*.008;c.lx=e.clientX}};const upf=()=>c.held=0;addEventListener('pointerup',upf);w.onclose(()=>{removeEventListener('pointerup',upf);if(document.pointerLockElement===c)document.exitPointerLock()});
  w.pad([[0],['ArrowUp','▲'],[0],['ArrowLeft','◄'],['ArrowDown','▼'],['ArrowRight','►']],[['2','2'],['1','1'],['e','USE'],[0],[0],['fire','FIRE']]);
  w.menu([['Game',[['Title screen',()=>st='title'],['Levels...',()=>{}, {dim:true}],...GLOOM_MAPS.map((m,i)=>[m.name,()=>{P=null;load(i)}])]],['Help',[['Controls',()=>OS.msg('GLOOM','Arrows or WASD to move. Mouse turns once you click the picture; Esc lets it go.\nSpace or click fires. E opens doors and pushes suspicious walls.\n1 and 2 change instruments. Shift hurries.','gloom')]]]]);w.status('Arrows move, Space fires, E opens doors and pushes walls');
  w.loop((dt,t)=>{shotT-=dt;msgT-=dt;hurt-=dt;if(face>0)face-=dt;tm+=dt;if(st==='title')title(t);else if(st==='play'){if(OS.active===w)step(dt);if(st==='play'||st==='dead')render(t)}else if(st==='dead'){render(t);g.fillStyle='#a008';g.fillRect(0,0,W,VH);p.t('YOU HAVE BEEN FILED',W/2,70,'#fff',26,'Term','center').t('space to try again',W/2,98,'#fcc',16,'Term','center')}
    else{p.r(0,0,W,H,'#200808');const L=GLOOM_MAPS[lv];if(st==='won'){p.t(L.name,W/2,30,'#ff8040',22,'Term','center').t('FINISHED',W/2,52,'#fff',22,'Term','center').t(`Furniture settled: ${kills} of ${total}`,W/2,92,'#fd8',18,'Term','center').t('Overtime pay: none',W/2,112,'#fd8',18,'Term','center').t('space to go on',W/2,160,(t*2|0)%2?'#fff':'#a66',16,'Term','center')}else{['You have closed Management.','The lamps are lamps again. The teeth are back','in the Teeth Department. Somewhere a phone rings,','and for once it is not for you.','','You put the stapler back where you found it.','','THE END (shareware version)','For episodes 2 to 40, mail a cheque to the sea.'].forEach((s,i)=>p.t(s,W/2,24+i*17,i>6?'#ff8040':'#fd8',16,'Term','center'))}}});return w},{single:true});
