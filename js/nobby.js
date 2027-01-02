// ---------- NOBBY: the desktop helper. Traced from the sketch he was born in, as a puppet with joints.
// Drawn large in the sketch's own coordinates, then shrunk to a hard-edged, dithered, few-colour sprite ----------
const Nobby=(()=>{
const OR='#ff5a00',LT='#ff8a3c',LL='#ffb47c',DK='#c83c00',BL='#2a00ff',K2='#000',O=21;
const PAL=['#000000','#ffffff','#c0c0c0','#808080','#ff5a00','#ff8a3c','#ffb47c','#c83c00','#7c2400','#2a00ff','#7858ff','#14007c','#005a88','#0090c0','#70001c','#a83050','#ffd8e4','#ffa8c0','#ffe060','#ffffc8','#00c8c0','#006868','#ffc800','#a87000','#d80038','#00c040','#50281a'].map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
// a pose: joints of each arm [shoulder, elbow, wrist, fingertips]; everything is a number so that any pose can melt into any other
const REST={aL:[715,1110,545,1275,478,1040,560,905],aR:[935,1035,985,1215,775,1070,712,1240],hx:0,hy:0,hr:0,eL:0,eR:0,bL:0,bR:0,bt:0,eo:1,ps:1,lx:.75,ly:-.85,mo:.8,ms:1,mw:1,tl:0,sq:0,rot:0,up:0,sh:1,tn:1,wg:1,jg:1};
const P=o=>({...REST,...o}),POSES={
 rest:P({}),
 wave:P({aR:[935,1035,1130,1090,1290,880,1350,690],hr:-.06,eL:.12,lx:0,ly:-.1,mo:1,bL:-15,bR:-15,tl:.15}),
 point:P({aL:[715,1110,500,1140,290,1080,130,1040],hr:-.05,lx:-.9,ly:0,mo:.55,bR:-20,eL:-.1}),
 think:P({aL:[715,1110,560,1290,560,1080,660,880],aR:[935,1035,1000,1220,800,1260,640,1270],hr:.09,lx:.9,ly:-1,mo:0,ms:.1,mw:.7,bL:-34,bR:12,eR:-.05}),
 idea:P({aL:[715,1110,520,1030,420,800,400,560],hy:-30,eL:.45,eR:-.35,eo:1.3,lx:-.2,ly:-.5,mo:1.1,bL:-45,bR:-45,bt:.1,tl:.3}),
 cheer:P({aL:[715,1110,520,1000,360,760,300,560],aR:[935,1035,1150,960,1300,720,1370,530],hy:-34,eL:.4,eR:-.5,eo:1.15,lx:0,ly:-.3,mo:1.25,bL:-40,bR:-40,bt:.25,tl:.4,up:40}),
 fright:P({aL:[715,1110,500,1180,500,960,600,790],aR:[935,1035,1080,1180,1060,960,980,800],hy:30,eL:.5,eR:-.75,eo:1.75,ps:.5,lx:0,ly:0,mo:.95,ms:-.5,mw:.5,bL:-60,bR:-60,bt:-.2,tl:-.35,sq:.03}),
 shrug:P({aL:[715,1110,500,1230,330,1130,170,1080],aR:[935,1035,1120,1210,1290,1110,1440,1050],hr:.1,hy:24,lx:.9,ly:-.7,mo:0,ms:-.35,mw:.8,bL:-30,bR:-30,bt:-.15,eL:-.1}),
 hush:P({aL:[715,1110,520,1230,560,960,720,740],aR:[935,1035,1080,1200,1030,960,880,745],lx:0,ly:.1,eo:1.15,mo:0,ms:0,bL:-26,bR:-26,eL:-.25}),
 sleep:P({aL:[715,1110,560,1260,680,1290,790,1310],aR:[935,1035,1010,1220,880,1290,740,1300],hr:-.2,hy:70,hx:-20,eo:0,mo:.18,ms:.2,mw:.6,bL:22,bR:22,eL:-.5,eR:.1,tl:-.3}),
 write:P({aL:[715,1110,500,1290,520,1200,610,1100],aR:[935,1035,1050,1250,1030,1290,930,1330],hr:-.07,hy:24,lx:-.1,ly:.95,mo:.12,ms:.5,bL:8,bR:-8}),
 read:P({aL:[715,1110,470,1230,400,1290,440,1180],aR:[935,1035,1090,1230,1110,1280,1060,1180],hy:14,lx:-.3,ly:.9,mo:.1,ms:.3,mw:.8,bL:-10,bR:-10}),
 peer:P({aL:[715,1110,440,980,370,520,590,235],hr:-.05,hx:10,hy:8,lx:-1,ly:.1,eo:.8,mo:0,ms:-.1,bL:24,bR:16,eR:-.1}),
 sad:P({aL:[715,1110,560,1280,640,1230,740,1290],aR:[935,1035,1010,1220,900,1220,790,1290],hr:-.1,hy:54,eL:-.75,eR:.06,eo:.75,lx:-.2,ly:.8,mo:0,ms:-.8,bt:-.28,bL:-10,bR:-10,tl:-.55}),
 held:P({aL:[715,1110,540,1000,470,820,440,620],aR:[935,1035,1120,1000,1200,820,1240,620],hy:20,eL:.35,eR:-.6,eo:1.5,ps:.65,lx:0,ly:.8,mo:.9,ms:-.3,mw:.7,bL:-45,bR:-45,bt:-.15,tl:-.5,sq:-.06,up:60,sh:.55})};
const rim=['#00c8c0','#fff'];
 POSES.wiggle=P({hr:-.16,mo:.95,eL:-.05,tl:0});
const mix=(a,b,t)=>{const q={};for(const k in b)q[k]=Array.isArray(b[k])?b[k].map((v,i)=>lerp((a[k]||b[k])[i],v,t)):lerp(a[k]??b[k],b[k],t);return q};
const line=(g,d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(d))},fill=(g,d,c,w=O)=>{const q=new Path2D(d);g.fillStyle=c;g.fill(q);if(w){g.strokeStyle=K2;g.lineWidth=w;g.stroke(q)}return q},oval=(g,x,y,a,b,r,c,w=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);if(c){g.fillStyle=c;g.fill()}if(w){g.strokeStyle=K2;g.lineWidth=w;g.stroke()}};
const inside=(g,q,f)=>{g.save();g.clip(q);f();g.restore()};
const claw=(g,x,y,r,s,c)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);fill(g,'M-20,-8 C-22,-34 20,-36 22,-6 C24,26 8,48 -2,66 C-2,38 -16,26 -20,-8Z',c,12);line(g,'M8,-14 C14,8 8,26 4,40','#fff',9);g.restore()};
const arm=(g,a,c,hand)=>{const q=i=>[a[i*2],a[i*2+1]],[A,B,C,D]=[0,1,2,3].map(q),m=[(B[0]+C[0])/2,(B[1]+C[1])/2],p=new Path2D;p.moveTo(...A);p.quadraticCurveTo(...B,...m);p.quadraticCurveTo(...C,(C[0]+D[0]*2)/3,(C[1]+D[1]*2)/3);const r=Math.atan2(D[1]-C[1],D[0]-C[0]),W=128,paw=(o,col)=>oval(g,lerp(C[0],D[0],.62),lerp(C[1],D[1],.62),82+o,72+o,r,col);
 if(hand){paw(O,K2);paw(0,OR)}else{g.strokeStyle=K2;g.lineWidth=W+O*2;g.stroke(p);paw(O,K2);g.strokeStyle=OR;g.lineWidth=W;g.stroke(p);paw(0,OR);oval(g,...A,W/2+O+4,W/2+O+4,0,OR);g.save();g.translate(W*.12,-W*.14);g.strokeStyle=LT;g.lineWidth=W*.26;const h=new Path2D;h.moveTo(lerp(A[0],B[0],.6),lerp(A[1],B[1],.6));h.quadraticCurveTo(...B,...m);g.stroke(h);g.restore()}
 g.save();g.translate(D[0],D[1]);g.rotate(r-Math.PI/2);for(const x of[-25,25])line(g,`M${x},-62 L${x},-14`,K2,13);for(const x of[-46,0,46])claw(g,x,-2-Math.abs(x)*.25,-x*.006,1,c);g.restore()};
const ZED=(g,x,y,s)=>{g.font=`900 ${s}px Arial`;g.lineWidth=s*.16;g.strokeStyle='#fff';g.strokeText('Z',x,y);g.fillStyle=BL;g.fillText('Z',x,y)};
function head(g,q){
 g.save();g.translate(780+q.hx,900+q.hy);g.rotate(q.hr);g.translate(-780,-900);
 const ear=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);g.translate(-x,-y);f();g.restore()};
 ear(600,240,q.eL,()=>{const E=fill(g,'M690,300 C640,130 560,92 505,90 C430,90 420,150 370,157 C250,185 200,185 150,215 C90,250 80,290 100,320 C130,370 200,380 260,377 C360,370 430,310 519,240 L620,380Z',OR);inside(g,E,()=>{line(g,'M120,340 C260,390 380,330 500,250',DK,46);line(g,'M180,235 C300,200 420,170 500,135',LT,40)})});
 const H=fill(g,'M417,587 C380,380 500,196 760,192 C1010,188 1130,330 1117,480 C1125,700 1060,810 910,880 C820,915 740,910 652,885 C500,840 405,740 417,587Z',OR);
 inside(g,H,()=>{line(g,'M400,560 C400,760 560,900 800,915',DK,80);g.fillStyle=LT;g.fill(new Path2D('M690,330 C720,240 900,220 1020,300 C1130,380 1170,560 1110,640 C1050,690 960,660 920,590 C860,480 680,450 690,330Z'));g.fillStyle=LL;g.fill(new Path2D('M838,340 C900,300 1020,320 1060,390 C1090,450 1090,520 1070,540 C1040,450 900,420 838,340Z'));oval(g,988,378,38,24,.2,'#fff')});
 ear(1085,300,q.eR,()=>{const E=fill(g,'M1045,270 C1080,228 1170,230 1220,320 C1250,370 1270,430 1285,443 C1350,530 1375,620 1372,740 C1360,900 1300,1000 1220,998 C1130,990 1080,890 1085,800 C1090,700 1122,600 1117,430 C1100,360 1070,300 1045,270Z',OR);inside(g,E,()=>{line(g,'M1330,560 C1380,760 1330,960 1220,990',DK,60);line(g,'M1185,560 C1170,700 1170,800 1190,880',LT,50)})});
 line(g,'M740,85 L872,183 M905,190 C870,150 800,10 806,60 C812,110 840,150 862,176',K2,20);
 // eyes: eo 1 is the sketch, 0 is shut, more is alarmed
 const eye=(a,b,m,bot,px,py,rx,ry)=>{const o=q.eo,h=m[1]-bot,d=`M${a} C${lerp(+a.split(',')[0],m[0],.35)},${bot-h*-.55*o} ${m[0]-70},${bot+h*o} ${m[0]},${bot+h*o} C${m[0]+55},${bot+h*o} ${b[0]},${bot+h*.45*o} ${b} C${lerp(b[0],+a.split(',')[0],.3)},${bot-34*Math.min(1,o)+Math.max(0,o-1)*120} ${lerp(b[0],+a.split(',')[0],.7)},${bot-30*Math.min(1,o)+Math.max(0,o-1)*120} ${a}Z`;
  if(o<.14){const x=+a.split(',')[0];return line(g,`M${x+14},${bot-62} C${lerp(x,b[0],.3)},${bot-14} ${lerp(x,b[0],.7)},${bot-14} ${b[0]-14},${bot-62}`,K2,24)}
  const E=fill(g,d,'#fff');inside(g,E,()=>{line(g,`M${a} C${m[0]-110},${bot+h*.5*o} ${m[0]-70},${bot+h*o} ${m[0]+20},${bot+h*o}`,'#c0c0c0',48);line(g,`M${a} L${b}`,'#ffd8e4',74);line(g,`M${+a.split(',')[0]+50},${bot-16} l44,-18 m30,20 l38,-26 m26,20 l30,-14`,'#ffa8c0',9);oval(g,px+q.lx*rx,py+q.ly*ry*(o<1?o:1),50*q.ps,50*q.ps,0,K2)});g.strokeStyle=K2;g.lineWidth=O;g.stroke(E)};
 eye('447,545',[672,530],[612,390],545,565,478,62,44);eye('776,560',[1055,553],[968,402],557,925,488,80,44);
 // round glasses
 {const ring=(x,y,R)=>{oval(g,x,y,R,R,0,null);g.strokeStyle=K2;g.lineWidth=60;g.stroke()},col=(x,y,R)=>{oval(g,x,y,R,R,0,null);g.strokeStyle=rim[0];g.lineWidth=32;g.stroke()},br='M712,440 Q742,412 770,440',tm='M1100,436 L1132,424';
  ring(562,474,160);ring(930,474,172);line(g,br,K2,62);line(g,tm,K2,62);line(g,br,rim[0],28);line(g,tm,rim[0],28);col(562,474,160);col(930,474,172);
  line(g,'M446,410 Q464,374 494,354 M806,408 Q826,370 858,350',rim[1],16)}
 const brow=(x,y,X,Y,dy,tw)=>line(g,`M${x},${y+dy+tw*70} Q${(x+X)/2},${(y+Y)/2-14+dy} ${X},${Y+dy-tw*70}`,K2,24);brow(515,390,680,322,q.bL,q.bt);brow(1053,388,832,332,q.bR,q.bt);line(g,`M684,${290+q.bL} L690,${308+q.bL} M792,${295+q.bR} L799,${322+q.bR} M811,${277+q.bR} L818,${320+q.bR}`,K2,14);
 // mouth: mo how open, ms grin to frown, mw how wide
 {const s=q.ms,cx=800,mx=x=>cx+(x-cx)*q.mw,L=[mx(640),lerp(745,705,(s+1)/2)],R=[mx(1005),lerp(738,622,(s+1)/2)],u=lerp(630,690,(s+1)/2),up=`M${L} Q${mx(810)},${u-20} ${R}`,d=q.mo*135;
  if(q.mo>.1){const M=new Path2D(`${up} C${R[0]-15},${R[1]+d*.65} ${mx(880)},${L[1]+d*.95} ${mx(800)},${L[1]+d*.9} C${mx(730)},${L[1]+d*.85} ${mx(680)},${L[1]+d*.4} ${L}Z`);g.fillStyle='#70001c';g.fill(M);inside(g,M,()=>{oval(g,mx(890),L[1]+d*.72,115*q.mw,62*Math.min(1,q.mo+.2),-.45,'#005a88',13);oval(g,mx(935),L[1]+d*.35,14,9,0,'#fff');const big=q.mo>.45,T=big?132:84,C=[mx(810),u-20],at=k=>[0,1].map(i=>(1-k)**2*L[i]+2*k*(1-k)*C[i]+k*k*R[i]),off=big?37:25;line(g,up,K2,T+26);line(g,up,'#fff',T);g.save();g.translate(0,off);line(g,up,'#808080',13);for(const k of[.12,.31,.5,.69,.88]){const[x,y]=at(k);line(g,`M${x-5},${y} L${x+5},${y-1}`,'#00c8c0',23)}g.restore()});g.strokeStyle=K2;g.lineWidth=O;g.stroke(M)}else line(g,up,K2,O);
  if(s>-.2)line(g,`M${L} C${mx(590)},${L[1]+28} ${mx(548)},${L[1]+28} ${mx(547)},${L[1]-12}`,K2,O)}
 { g.save();g.translate(648,553);g.rotate(-.12);oval(g,0,0,130,74,0,BL,O*.8);oval(g,58,-26,58,34,0,'#7858ff');oval(g,72,-36,22,16,0,'#fff');g.restore()}
 g.restore();
}
// down on all fours, seen from behind, looking back at you and wagging so hard that the whole dog goes with it
const limb=(g,P,o,c)=>{const N=14,at=u=>{const f=u*(P.length-1),i=Math.min(P.length-2,f|0),k=f-i,p=P[Math.max(0,i-1)],a=P[i],b=P[i+1],n=P[Math.min(P.length-1,i+2)];return[0,1,2].map(m=>.5*(2*a[m]+(b[m]-p[m])*k+(2*p[m]-5*a[m]+4*b[m]-n[m])*k*k+(3*a[m]-p[m]-3*b[m]+n[m])*k**3))};g.strokeStyle=c;for(let i=0;i<N;i++){const a=at(i/N),b=at((i+1)/N);g.lineWidth=(a[2]+b[2])/2+o;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}};
const BR='#7c2400',BR2='#a87000',GY='#c0c0c0',GD='#808080',GN='#00c040';
function gagBack(g,G,t,ink,flat,L){const torso=(d,...e)=>{flat(d,()=>line(g,'M440,560 L440,760',DK,60));ink(...e)};
 if(G==='dig')torso('M520,500 C420,540 330,650 280,930 L520,930 L500,720Z','M500,508 C410,552 330,660 290,880','M476,750 C450,800 440,850 436,900');
 if(G==='door'){fill(g,'M30,60 L600,60 L600,955 L30,955Z',BR2,L);for(const[x,y,w,h]of[[75,105,210,300],[345,105,210,300]])fill(g,`M${x},${y} h${w} v${h} h${-w}Z`,'#ffc800',8);fill(g,'M200,470 L560,470 L560,900 L200,900Z',GD,L);fill(g,'M228,498 L532,498 L532,872 L228,872Z','#000',6);torso('M560,490 C500,490 420,520 380,560 L380,800 C420,800 470,780 500,750Z');oval(g,70,560,20,20,0,'#ffe060',8)}
 if(G==='tv'){fill(g,'M20,360 C20,335 35,325 60,325 L520,325 C545,325 560,335 560,360 L560,800 C560,825 545,835 520,835 L60,835 C35,835 20,825 20,800Z',GY,L);fill(g,'M180,835 L400,835 L440,910 L140,910Z',GD,L);fill(g,'M75,380 L505,380 L505,770 L75,770Z','#006868',8);g.fillStyle=GY;g.fillRect(105,420,250,210);g.fillStyle=BL;g.fillRect(112,428,236,34);for(let i=0;i<3;i++)line(g,`M130,${500+i*38} h${150-i*30}`,K2,9);line(g,'M420,395 L396,440 L428,470 L400,520 M505,690 L450,700 L430,740',K2,8);torso('M560,500 C500,500 420,530 385,580 L400,770 C440,790 480,770 500,740Z');oval(g,520,805,9,9,0,GN)}
 if(G==='jar')torso('M560,480 C480,490 400,540 360,590 L360,860 C420,840 470,790 500,750Z','M500,506 C460,520 420,546 392,574','M468,770 C440,806 410,826 390,836');
 if(G==='cactus'){fill(g,'M500,1000 L720,1000 L700,1068 L520,1068Z','#c83c00',L);for(const[d,w]of[['M610,990 L610,880',90],['M610,960 C520,960 510,930 510,900',44],['M610,970 C700,970 712,940 712,912',44]]){line(g,d,K2,w+L*2);line(g,d,GN,w)}for(const[x,y]of[[585,900],[612,880],[636,905],[596,940],[628,950],[510,905],[712,918]])line(g,`M${x-7},${y-8} L${x+7},${y+8} M${x+7},${y-8} L${x-7},${y+8}`,'#fff',5)}
 if(G==='tail'){for(const[r,k]of[[0,1],[2.1,.9],[4.2,1.08]]){g.beginPath();g.ellipse(450,900,420*k,105*k,0,t*9+r,t*9+r+1.5);g.strokeStyle='#fff';g.lineWidth=13;g.stroke()}}}
function gagFront(g,G,t,ink,L){const star=(x,y,r,c='#ffe060')=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,k=i%2?r*.42:r;d+=(i?'L':'M')+(x+Math.cos(a)*k).toFixed(1)+','+(y+Math.sin(a)*k).toFixed(1)}fill(g,d+'Z',c,8)};
 if(G==='dig'){for(let i=0;i<9;i++){const u=(t*1.1+i/9)%1,x=300+(i%2?-1:1)*(40+i*13)*u*1.6,y=760-Math.sin(u*Math.PI)*(300+i*28)+u*120;oval(g,x,y,12+i%3*6,11+i%2*6,i,i%3?BR:BR2,7)}fill(g,'M-10,972 C10,880 90,840 160,850 C220,770 330,780 390,850 C450,850 500,900 520,972Z',BR,L);line(g,'M70,930 C90,900 130,890 160,896 M240,850 C280,830 330,840 350,870',BR2,16);for(const[x,y]of[[120,940],[230,910],[330,930],[420,920]])oval(g,x,y,10,7,0,BR2)}
 if(G==='door'){const w=Math.sin(t*12)*5;fill(g,`M232,500 L530,500 L${520+w},566 C470,540 380,546 ${236+w},600Z`,GY,L);line(g,'M262,520 L500,520',GD,8);}
 if(G==='jar'){fill(g,'M0,620 C0,540 40,520 90,520 L330,520 C350,520 356,528 372,528 L410,528 C430,528 436,545 436,565 L436,900 C436,930 428,945 408,945 L372,945 C356,945 350,955 330,955 L90,955 C40,955 0,930 0,860Z','#0090c0',L);fill(g,'M372,528 L410,528 C430,528 436,545 436,565 L436,900 C436,930 428,945 408,945 L372,945Z','#00c8c0',L);line(g,'M50,580 C80,556 180,556 300,556','#fff',18);fill(g,'M56,640 L318,640 L318,810 L56,810Z','#ffffc8',8);g.font='900 54px Arial';g.fillStyle=K2;g.textAlign='center';g.fillText('DOG',187,708);g.fillText('TREATS',187,776);for(const[x,y,r]of[[470,962,.3],[250,985,-.2],[560,1000,.1]]){g.save();g.translate(x,y);g.rotate(r);fill(g,'M-34,-9 C-52,-26 -66,-8 -54,0 C-66,10 -52,26 -34,10 L34,10 C52,26 66,10 54,0 C66,-8 52,-26 34,-9Z',BR2,7);g.restore()}}
 if(G==='cactus'){for(const[x,y,r]of[[560,640,.5],[610,668,0],[662,640,-.4],[520,590,.9],[730,610,-.7]]){g.save();g.translate(x,y-100-Math.abs(Math.sin(t*7))*26);g.rotate(r);line(g,'M0,-22 L0,26',K2,13);line(g,'M0,-18 L0,22',GN,6);g.restore()}star(820,330,46);star(60,240,40);star(420,190,34,'#d80038');line(g,'M560,250 L580,190 M640,236 L650,170 M720,250 L750,196',K2,12)}
 if(G==='tail'){for(let i=0;i<4;i++){const a=t*4+i*TAU/4;star(250+Math.cos(a)*190,330+Math.sin(a)*46,25)}}
 if(G==='tv')for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;line(g,`M${300-u*90-i*30},${300-u*130} l${10},-16`,i%2?'#ffe060':'#fff',13)}}
function back(g,q,t){g.lineCap=g.lineJoin='round';const a=t*TAU*1.9,s=Math.sin(a)*q.wg,late=Math.sin(a-.9)*q.wg,hop=Math.abs(Math.cos(a))*q.wg,j=Math.sin(2*a-1.3)*q.jg,near=Math.sin(2*a-.5)*q.jg,far=Math.sin(2*a-2.2)*q.jg,L=10.8,paw=Math.max(0,Math.sin(a/2))*q.wg*26;
 // everything behind the waist is pushed about by the wag; the feet stay where they are
 const W=(x,y)=>{const h=clamp((925-y)/210,0,1),b=Math.sin(Math.PI*clamp((y-470)/330,0,1));return[x+s*36*h-(x-630)*j*.05*h,y-(960-y)*j*.055*h-hop*9*h+(x<690?near:far)*9*b]},wp=d=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,x,y)=>W(+x,+y).map(v=>v.toFixed(1)).join()),claws=(c,...P)=>P.forEach(([x,y])=>claw(g,x,y,.3,.56,c));
 // a pen that lifts now and then, as it does in the sketch: fill first, then separate strokes
 const ink=(...D)=>D.forEach(d=>line(g,d,K2,L)),flat=(d,f)=>{const p=fill(g,d,OR,0);if(f)inside(g,p,f)};
 g.save();g.translate(800,0);g.scale(q.tn,1);g.translate(-800,0);g.translate(-8,8);g.scale(1.89,1.89);
 const G=q.gag||'',hide='dig door tv jar'.split(' ').includes(G);if(G==='cactus')oval(g,520,990,300,50,0,'#00000060');else oval(g,450,958,395,72,0,'#00000060');gagBack(g,G,t,ink,flat,L);g.save();if(G==='cactus')g.translate(-20,-105-Math.abs(Math.sin(t*7))*26);
 if(!hide){
 // the far front leg
 flat('M444,770 C452,820 446,850 430,864 C404,868 384,880 382,896 C386,910 430,912 470,908 L510,890 L510,770Z',()=>line(g,'M470,800 L484,880',DK,30));ink('M444,790 C450,825 445,850 430,864 C404,868 384,880 382,896 C388,910 430,912 466,908');claws(K2,[384,888],[402,895],[421,898]);
 // chest and the near front leg, with its elbow
 const p=(x,y,k=1)=>`${x-paw*.4*k},${y-paw*k}`;
 flat(`M322,700 C340,668 380,640 420,630 L530,610 L530,800 C480,808 450,800 428,786 C424,826 ${p(404,868,.6)} ${p(392,904)} C${p(384,930)} ${p(360,938)} ${p(310,938)} C${p(262,940)} ${p(226,932)} ${p(222,908)} C${p(228,884)} ${p(276,868)} ${p(318,872)} C340,830 318,770 322,700Z`,()=>{line(g,'M450,640 C462,700 460,750 500,810',DK,40);line(g,'M372,700 C376,760 372,810 352,856',LT,20);line(g,'M414,800 C408,850 394,890 380,920',DK,20)});
 ink(`M326,735 C326,790 338,832 ${p(318,872)} C${p(276,868)} ${p(228,884)} ${p(222,908)}`,`M${p(238,934)} C${p(290,940)} ${p(376,940)} ${p(390,908)} C${p(404,868,.6)} 424,826 429,784`,'M429,784 C450,800 480,806 512,800','M414,690 C428,716 434,742 432,764');
 line(g,`M${p(262,888)} L${p(258,908)} M${p(290,882)} L${p(288,906)}`,K2,7);claws(BL,[228-paw*.4,906-paw],[252-paw*.4,913-paw],[280-paw*.4,916-paw]);
 // his own face, hung low and looking back along himself
 g.save();g.translate(290-s*5,730-hop*7);g.scale(.372,.372);g.translate(-780,-900);head(g,{...q,hr:q.hr-s*.07,eL:q.eL+Math.cos(a)*.24*q.wg,eR:q.eR-Math.cos(a)*.12*q.wg});g.restore();
 }
 // the back end, nearest to you
 const R=wp('M436,650 C436,560 516,474 612,473 C672,471 724,490 756,522 C796,560 816,610 812,668 C808,704 790,722 782,752 C780,780 800,800 800,835 C800,870 796,900 797,930 C794,950 750,956 716,956 C676,956 640,950 634,930 C636,906 676,896 704,894 C716,876 716,856 704,836 C684,812 660,790 650,754 C640,768 620,774 602,774 C606,795 606,820 596,855 C588,890 584,925 580,956 C570,982 530,986 492,985 C446,985 408,975 404,950 C406,922 450,908 482,908 C492,888 494,872 488,852 C474,822 460,784 454,746 C442,716 436,684 436,650Z');
 flat(R,()=>{line(g,wp('M452,690 C466,764 520,806 600,792'),DK,28);line(g,wp('M706,640 C702,700 674,744 640,768'),DK,24);line(g,wp('M694,806 C710,836 716,860 712,892 M592,806 C590,850 572,910 562,950'),DK,20);line(g,wp('M474,570 C500,520 550,496 600,492'),LT,20);line(g,wp('M520,810 C514,860 508,890 506,918 M756,800 C762,850 758,890 756,920'),LT,18);
  // the shine from the sketch's hip, on each side
  for(const[x,y,k]of[[640,612,1],[778,622,.62]]){const[X,Y]=W(x,y);g.save();g.translate(X,Y);g.rotate(-.12);g.scale(k*.42,k*.5);g.translate(-1095,-1600);fill(g,'M1000,1470 C1060,1440 1150,1540 1165,1640 C1160,1760 1090,1800 1060,1740 C1050,1620 990,1580 1000,1470Z',LT,0);fill(g,'M1050,1505 C1100,1500 1150,1590 1145,1660 C1120,1720 1090,1700 1090,1640 C1060,1580 1030,1540 1050,1505Z',LL,0);oval(g,1116,1588,27,42,-.2,'#fff');g.restore()}});
 // long strokes that start and stop, and cross a little where they meet
 ink(...['M446,706 C430,640 438,580 482,530 C520,490 566,473 616,473','M700,484 C770,510 816,580 812,668 C808,704 788,722 781,758','M786,772 C800,800 802,850 797,930 C794,950 750,956 716,956 C690,956 660,954 644,946','M634,926 C640,906 676,896 704,894 C718,874 716,852 700,832 C680,808 660,786 649,748','M700,574 C724,630 706,704 660,746 C640,768 616,776 584,772','M604,784 C606,820 590,880 580,956 C570,982 530,986 492,985 C460,985 430,980 414,970','M404,944 C410,920 450,908 482,908 C494,886 494,870 486,848 C470,816 458,780 453,738'].map(wp));
 line(g,wp('M498,848 C506,862 514,866 524,867 M714,836 C722,846 730,848 738,846'),K2,7);line(g,wp('M448,926 L444,948 M484,922 L482,950 M672,908 L668,928 M702,902 L700,926'),K2,7);claws(K2,[410,946],[438,956],[472,960]);claws(BL,[640,924],[664,932],[692,934]);
 // the tail, as drawn: out, round and up, crossed at the tip, with the little flicks beside it
 {const[x,y]=W(676,508);g.save();g.translate(x,y);g.rotate(late*.34-.1);const T=[[0,6,50],[52,-34,44],[92,-96,30],[106,-172,8]];for(const[c,o]of[[K2,L*2],[OR,0]])limb(g,c===K2?[[14,-6,48],...T.slice(1)]:T,o,c);line(g,'M30,-26 C62,-54 82,-90 92,-128',LT,9);line(g,'M82,-190 C98,-178 116,-160 128,-142',K2,L);if(q.wg>.5)line(g,'M128,-196 l6,-14 M146,-176 l12,-8',K2,8);g.restore()}
 g.restore();gagFront(g,G,t,ink,L);g.restore()}
function paint(g,q,t,prop){g.lineCap=g.lineJoin='round';
 if(q.sh>.05)oval(g,838,1850,700*q.sh,140*q.sh,0,'#00000060');
 g.save();g.translate(800,1900-q.up);g.rotate(q.rot);g.scale((1+q.sq)*q.tn,1-q.sq);g.translate(-800,-1900);
 // tail
 g.save();g.translate(1150,1640);g.rotate(-q.tl);g.translate(-1150,-1640);fill(g,'M1120,1560 C1280,1620 1350,1640 1400,1610 C1470,1580 1505,1520 1520,1470 C1508,1570 1470,1650 1400,1692 C1350,1735 1290,1735 1130,1690Z',OR);line(g,'M1468,1425 C1500,1452 1535,1500 1558,1550',K2,20);line(g,'M1526,1450 L1534,1432 M1540,1410 L1550,1380',K2,20);g.restore();
 // body
 const B=fill(g,'M652,840 C672,1000 655,1150 645,1270 C560,1400 520,1700 600,1850 L880,1900 C890,1925 900,1928 960,1928 C1030,1930 1075,1900 1080,1850 C1120,1800 1170,1760 1183,1690 C1190,1630 1160,1540 1100,1480 C1060,1420 990,1370 985,1280 C1010,1150 1000,1010 922,945 L910,840Z',OR);
 inside(g,B,()=>{line(g,'M640,1000 C640,1200 560,1400 560,1700',DK,90);line(g,'M600,905 L960,905',DK,70);g.fillStyle=LT;g.fill(new Path2D('M1000,1470 C1060,1440 1150,1540 1165,1640 C1160,1760 1090,1800 1060,1740 C1050,1620 990,1580 1000,1470Z'));g.fillStyle=LL;g.fill(new Path2D('M1050,1505 C1100,1500 1150,1590 1145,1660 C1120,1720 1090,1700 1090,1640 C1060,1580 1030,1540 1050,1505Z'));oval(g,1122,1592,24,38,-.2,'#fff')});
 head(g,q);
 // what he is holding, and the arms in front of it
 const pg=prop==='read'||prop==='write';if(pg){arm(g,q.aL,K2);arm(g,q.aR,BL)}
 if(prop==='read'){fill(g,'M430,930 L745,990 L1070,930 L1085,1270 L745,1330 L415,1270Z','#fff');line(g,'M745,990 L745,1330',K2,14);for(let i=0;i<4;i++)line(g,`M500,${1020+i*62} l190,34 M800,${1054+i*62} l200,-34`,'#808080',13)}
 if(prop==='write'){fill(g,'M560,1010 L900,960 L960,1330 L620,1390Z','#ffffc8');for(let i=0;i<4;i++)line(g,`M630,${1085+i*62} l230,-36`,'#808080',12)}
 arm(g,q.aL,K2,pg);arm(g,q.aR,BL,pg);
 if(prop==='write'){const[x,y]=[q.aL[6],q.aL[7]];g.save();g.translate(x+10,y+10);g.rotate(.5);fill(g,'M-14,-170 L14,-170 L14,20 L0,52 L-14,20Z','#ffe060',14);g.restore()}
 // legs and feet, in front
 const leg=(d,x)=>{const Q=fill(g,d+'Z',OR,0);inside(g,Q,()=>{line(g,`M${x-70},1400 C${x-120},1560 ${x-60},1700 ${x+20},1780`,DK,50);oval(g,x+60,1430,40,90,-.25,LT)});line(g,d,K2,O)};
 leg('M650,1350 C600,1290 550,1280 510,1315 C440,1400 430,1550 480,1650 C510,1710 540,1735 590,1760',545);leg('M925,1465 C880,1350 830,1300 780,1307 C700,1320 680,1450 695,1560 C720,1680 760,1730 850,1800',790);
 const foot=(d,x,y,c)=>{fill(g,d,OR);for(const k of[45,115])line(g,`M${x+k},${y-60} L${x+k-10},${y-14}`,K2,14);[0,66,142].forEach((k,i)=>claw(g,x+k,y+i*3,-.35,1.05,c))};
 foot('M418,1860 C425,1770 480,1740 510,1748 C600,1765 660,1800 720,1815 L730,1862 C640,1880 540,1905 440,1895Z',424,1862,BL);foot('M718,1890 C712,1800 780,1780 830,1795 C900,1820 940,1830 965,1855 L900,1906 C840,1922 760,1925 722,1905Z',736,1876,K2);
 g.restore();
 if(prop==='sleep')for(let i=0;i<3;i++){const u=(t*.35+i/3)%1;ZED(g,1180+u*230+Math.sin(u*9)*30,420-u*420,90+u*130)}
 if(prop==='idea'){const y=-10+Math.sin(t*5)*12;oval(g,400,300+y,0,0,0);g.save();g.translate(1230,130+y);oval(g,0,0,92,98,0,'#ffe060',O);oval(g,-28,-30,22,28,.4,'#fff');fill(g,'M-36,84 L36,84 L30,144 L-30,144Z','#c0c0c0',16);for(const a of[-2.6,-2.05,-1.57,-1.1,-.55])line(g,`M${Math.cos(a)*130},${Math.sin(a)*130} L${Math.cos(a)*175},${Math.sin(a)*175}`,'#ffe060',20);g.restore()}
 if(prop==='think'){g.font='900 230px Arial';g.lineWidth=34;g.strokeStyle='#fff';g.strokeText('?',1250,230);g.fillStyle=BL;g.fillText('?',1250,230)}
}
// shrink n times, keep hard edges, and allow only the colours above
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],near={};
const best=(r,g,b)=>{const k=(r>>3)<<10|(g>>3)<<5|b>>3;if(near[k]!=null)return near[k];let m=0,d=1e9;PAL.forEach((c,i)=>{const e=(c[0]-r)**2*.9+(c[1]-g)**2*1.3+(c[2]-b)**2*.7;if(e<d){d=e;m=i}});return near[k]=m};
const SS=3;let big=null;
function sprite(out,q,t=0,prop='',box=[-90,-130,1800,2160]){const w=out.width,h=out.height;if(!big||big.width<w*SS||big.height<h*SS){big=document.createElement('canvas');big.width=Math.max(w*SS,360);big.height=Math.max(h*SS,432);big.g=big.getContext('2d',{willReadFrequently:true})}const g=big.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,big.width,big.height);g.setTransform(w*SS/box[2],0,0,h*SS/box[3],-box[0]*w*SS/box[2],-box[1]*h*SS/box[3]);(prop==='wiggle'?back:paint)(g,q,t,prop);
 const s=g.getImageData(0,0,w*SS,h*SS).data,o=out.getContext('2d'),im=o.createImageData(w,h),d=im.data,N=SS*SS;for(let y=0;y<h;y++)for(let x=0;x<w;x++){let r=0,gg=0,b=0,a=0;for(let j=0;j<SS;j++)for(let i=0;i<SS;i++){const k=((y*SS+j)*w*SS+x*SS+i)*4,v=s[k+3];r+=s[k]*v;gg+=s[k+1]*v;b+=s[k+2]*v;a+=v}const k=(y*w+x)*4;if(a<N*120){if(a>N*50&&r+gg+b<a*12&&(x+y)%2){d[k+3]=255}continue}const z=(BAY[(y&3)*4+(x&3)]-7.5)*2.6,c=PAL[best(clamp(r/a+z,0,255),clamp(gg/a+z,0,255),clamp(b/a+z,0,255))];d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255}
 o.clearRect(0,0,w,h);o.putImageData(im,0,0);return out}
return{POSES,mix,sprite,still:(n,w=120,h=144,box)=>sprite(canv(w,h),POSES[n],.6,n,box)}})();
ICONS.nobby=p=>p.g.drawImage(Nobby.still('rest',32,32,[60,30,1330,1000]),0,0);
