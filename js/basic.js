// ---------- PellBASIC: a small but real BASIC, with graphics, sound and PLAY ----------
const BasicSamples={
'DOOR.BAS':`10 REM DOOR.BAS by Nobby
20 CLS
30 COLOR 14
40 PRINT "I AM A DOOR"
50 INPUT "DO YOU WANT TO COME IN"; A$
60 IF LEFT$(UCASE$(A$),1) = "Y" THEN PRINT "PUSH" ELSE PRINT "PULL"
70 N = N + 1
80 IF N < 3 THEN GOTO 50
90 PRINT "YOU HAVE BEEN VERY GOOD WITH ME"
100 PLAY "L8 CEG L4 >C"`,
'GUESS.BAS':`10 RANDOMIZE
20 CLS : COLOR 11
30 PRINT "I am thinking of a number from 1 to 100."
40 S = INT(RND * 100) + 1 : T = 0
50 INPUT "Your guess"; G
60 T = T + 1
70 IF G < S THEN PRINT "Too low." : SOUND 200, 2 : GOTO 50
80 IF G > S THEN PRINT "Too high." : SOUND 800, 2 : GOTO 50
90 PRINT "Yes! It took you"; T; "tries."
100 PLAY "T180 L16 CDEFGAB>C"
110 PRINT "I am still thinking of it."`,
'STARS.BAS':`REM press Break to stop
CLS
WHILE 1
  X = RND * 320 : Y = RND * 200
  PSET (X, Y), INT(RND * 16)
  IF RND < .02 THEN CIRCLE (X, Y), RND * 30, INT(RND * 16)
  C = C + 1
  IF C > 6000 THEN CLS : C = 0 : SOUND 60, 1
WEND`,
'MOIRE.BAS':`CLS
FOR I = 0 TO 319 STEP 4
  LINE (I, 0)-(319 - I, 199), I / 4 MOD 16
  SOUND 100 + I * 3, .3
NEXT I
FOR R = 10 TO 90 STEP 8
  CIRCLE (160, 100), R, 15
NEXT R`,
'PET.BAS':`10 REM PET.BAS   (c) D. Marsh, age 9
20 CLS : COLOR 10
30 PRINT "THIS IS MY PET. HE LIVES IN THE COMPUTER"
40 LOCATE 10, 18 : PRINT "(o o)"
50 LOCATE 11, 18 : PRINT " ---"
60 LOCATE 20, 1
70 INPUT "SAY SOMETHING TO HIM"; W$
80 LOCATE 10, 18 : PRINT "(- -)" : SLEEP 1
90 LOCATE 10, 18 : PRINT "(o o)"
100 LOCATE 13, 10 : PRINT "HE SAYS "; W$; "       "
110 K = K + 1
120 IF K < 4 THEN GOTO 60
130 LOCATE 15, 10 : PRINT "HE SAYS WHERE IS D."
140 END`,
'SONG.BAS':`REM change the letters and run it again
PLAY "T120 O3 L8 E E F G G F E D C C D E L4 E. L8 D L2 D"
PLAY "O2 L4 C G E C"
PRINT "NOW YOU WRITE ONE"`};
function basicCompile(src){
  const lines=[],labels={},data=[];const tok=s=>{const o=[],re=/\s*(?:("[^"]*"?)|(\d*\.?\d+(?:E[+-]?\d+)?)|([A-Za-z][A-Za-z0-9]*[$%]?)|(<=|>=|<>|[-+*\/^()=<>,;:\\?']))/gy;let m;re.lastIndex=0;while(re.lastIndex<s.length&&(m=re.exec(s))){if(m[4]==="'")break;o.push(m[1]!=null?{s:m[1].replace(/"/g,'')}:m[2]!=null?{n:+m[2]}:m[3]?{w:m[3].toUpperCase()}:{o:m[4]});if(m[3]?.toUpperCase()==='REM')break}if(!m&&s.slice(re.lastIndex).trim()&&re.lastIndex===0&&!o.length&&s.trim())throw Error('Syntax error');return o};
  const code=[];src.split('\n').forEach((raw,ln)=>{let s=raw.trim();const m=s.match(/^(\d+)\s*/);if(m){labels[m[1]]=code.length;s=s.slice(m[0].length)}const L=s.match(/^([A-Za-z]\w*):\s*$/);if(L){labels[L[1].toUpperCase()]=code.length;return}if(!s)return;let t=tok(s),i=0;const err=x=>{throw Error(`${x} in line ${m?m[1]:ln+1}`)};
    const pk=()=>t[i],is=x=>{const k=t[i];return k&&(k.o===x||k.w===x)},eat=x=>is(x)?(i++,true):false,need=x=>eat(x)||err('Expected '+x);
    const F={RND:(e,a)=>Math.random(),INT:(e,a)=>Math.floor(a),ABS:(e,a)=>Math.abs(a),SIN:(e,a)=>Math.sin(a),COS:(e,a)=>Math.cos(a),TAN:(e,a)=>Math.tan(a),ATN:(e,a)=>Math.atan(a),SQR:(e,a)=>Math.sqrt(a),SGN:(e,a)=>Math.sign(a),EXP:(e,a)=>Math.exp(a),LOG:(e,a)=>Math.log(a),LEN:(e,a)=>String(a).length,VAL:(e,a)=>parseFloat(a)||0,ASC:(e,a)=>String(a).charCodeAt(0)||0,'CHR$':(e,a)=>String.fromCharCode(a),'STR$':(e,a)=>(a<0?'':' ')+a,'UCASE$':(e,a)=>String(a).toUpperCase(),'LCASE$':(e,a)=>String(a).toLowerCase(),'LEFT$':(e,a,b)=>String(a).slice(0,b),'RIGHT$':(e,a,b)=>b?String(a).slice(-b):'','MID$':(e,a,b,c)=>String(a).substr(b-1,c),'SPACE$':(e,a)=>' '.repeat(clamp(a,0,999)),'STRING$':(e,a,b)=>(typeof b==='number'?String.fromCharCode(b):b).repeat(clamp(a,0,999)),INSTR:(e,a,b)=>String(a).indexOf(b)+1,'INKEY$':e=>e.key(),TIMER:()=>performance.now()/1000,'TIME$':()=>new Date().toTimeString().slice(0,8),'DATE$':()=>'01-01-1995'};
    const prim=()=>{const k=t[i++];if(!k)err('Missing operand');if(k.s!=null)return()=>k.s;if(k.n!=null)return()=>k.n;if(k.o==='('){const e=expr();need(')');return e}if(k.o==='-'){const e=pow();return v=>-e(v)}if(k.o==='+')return pow();if(k.w==='NOT'){const e=cmp();return v=>e(v)?0:-1}if(k.w){let a=null;if(eat('(')){a=[];if(!is(')'))do a.push(expr());while(eat(','));need(')')}if(F[k.w])return v=>F[k.w](v,...(a||[]).map(q=>q(v)));const d=k.w.endsWith('$')?'':0;if(a)return v=>v.arr[k.w+'('+a.map(q=>Math.round(q(v))).join()]??d;return v=>v.v[k.w]??d}err('Syntax error')};
    const bin=(sub,ops)=>()=>{let a=sub();for(;;){const k=pk(),f=k&&ops[k.o||k.w];if(!f)return a;i++;const x=a,b=sub();a=v=>f(x(v),b(v))}};const T=b=>b?-1:0;const pow=bin(prim,{'^':(a,b)=>a**b}),mul=bin(pow,{'*':(a,b)=>a*b,'/':(a,b)=>{if(b===0)throw Error('Division by zero');return a/b},'\\':(a,b)=>Math.trunc(a/b),MOD:(a,b)=>Math.round(a)%Math.round(b)}),add=bin(mul,{'+':(a,b)=>typeof a==='string'||typeof b==='string'?String(a)+b:a+b,'-':(a,b)=>a-b}),cmp=bin(add,{'=':(a,b)=>T(a===b),'<>':(a,b)=>T(a!==b),'<':(a,b)=>T(a<b),'>':(a,b)=>T(a>b),'<=':(a,b)=>T(a<=b),'>=':(a,b)=>T(a>=b)}),and=bin(cmp,{AND:(a,b)=>a&b}),expr=bin(and,{OR:(a,b)=>a|b,XOR:(a,b)=>a^b});
    const pt=()=>{need('(');const x=expr();need(',');const y=expr();need(')');return[x,y]},opt=()=>eat(',')?expr():null;const lval=()=>{const n=t[i++]?.w||err('Syntax error');if(eat('(')){const a=[];do a.push(expr());while(eat(','));need(')');return(v,x)=>v.arr[n+'('+a.map(q=>Math.round(q(v))).join()]=x}return(v,x)=>v.v[n]=x};
    const target=()=>{const k=t[i++];const l=k&&(k.n??k.w);return()=>labels[l]??(()=>{throw Error('No line '+l)})()};const push=o=>{o.ln=m?m[1]:ln+1;code.push(o);return o};
    const stmts=stop=>{while(i<t.length){if(eat(':'))continue;if(stop&&is('ELSE'))return;stmt(stop)}};
    const stmt=()=>{const k=t[i];if(k.o==='?'){k.w='PRINT';k.o=null}const c=k.w;if(!c)err('Syntax error');i++;
      if(c==='REM'){i=t.length;return}
      if(c==='PRINT'){const a=[];let nl=true;while(i<t.length&&!is(':')&&!is('ELSE')){if(eat(';')){nl=false}else if(eat(',')){a.push(()=>'\t');nl=false}else{a.push(expr());nl=true}}return push({f:v=>v.print(a.map(e=>{const x=e(v);return typeof x==='number'?(x<0?'':' ')+(+x.toPrecision(7))+' ':x}).join('')+(nl?'\n':''))})}
      if(c==='IF'){const e=expr();const br=push({});if(!eat('THEN')&&!is('GOTO'))err('Expected THEN');const body=()=>{if(pk()?.n!=null){const g=target();push({f:v=>v.pc=g()})}else stmts(true)};body();if(eat('ELSE')){const j=push({}),at=code.length;br.f=v=>{if(!e(v))v.pc=at};body();const en=code.length;j.f=v=>v.pc=en}else{const en=code.length;br.f=v=>{if(!e(v))v.pc=en}}return}
      if(c==='GOTO'){const g=target();return push({f:v=>v.pc=g()})}if(c==='GOSUB'){const g=target();return push({f:v=>{if(v.st.length>500)throw Error('Out of stack space');v.st.push(v.pc);v.pc=g()}})}if(c==='RETURN')return push({f:v=>{if(!v.st.length)throw Error('RETURN without GOSUB');v.pc=v.st.pop()}});
      if(c==='FOR'){const n=t[i++].w;need('=');const a=expr();need('TO');const b=expr(),s=eat('STEP')?expr():()=>1;const o=push({});const top=code.length;o.f=v=>{v.v[n]=a(v);v.fr[n]={b:b(v),s:s(v),top};};return}
      if(c==='NEXT'){const n=pk()?.w&&!is(':')?t[i++].w:null;return push({f:v=>{const k=n||Object.keys(v.fr).pop(),f=v.fr[k];if(!f)throw Error('NEXT without FOR');v.v[k]+=f.s;if(f.s>=0?v.v[k]<=f.b+1e-9:v.v[k]>=f.b-1e-9)v.pc=f.top;else delete v.fr[k]}})}
      if(c==='WHILE'){const e=expr(),o=push({w:1,e});o.f=v=>{if(!e(v))v.pc=o.end};return}if(c==='WEND'){let d=0,j=code.length-1;for(;j>=0;j--){if(code[j].wend)d++;else if(code[j].w){if(!d)break;d--}}if(j<0)err('WEND without WHILE');push({wend:1,f:v=>v.pc=j});code[j].end=code.length;return}
      if(c==='INPUT'){let q='? ';if(pk()?.s!=null){q=t[i++].s;if(eat(';'))q+='? ';else eat(',')}const n=pk()?.w?.endsWith('$'),l=lval();return push({f:v=>v.input(q,x=>l(v,n?x:parseFloat(x)||0))})}
      if(c==='CLS')return push({f:v=>v.cls()});if(c==='COLOR'){const a=expr(),b=opt();return push({f:v=>{v.fg=a(v)&15;if(b)v.bg=b(v)&15}})}if(c==='LOCATE'){const a=expr(),b=opt();return push({f:v=>{v.cy=clamp((a(v)|0)-1,0,24);if(b)v.cx=clamp((b(v)|0)-1,0,79)}})}if(c==='SCREEN'||c==='RANDOMIZE'||c==='DIM'||c==='WIDTH'){while(i<t.length&&!is(':'))i++;return}
      if(c==='PSET'){const[x,y]=pt(),k=opt();return push({f:v=>v.dot(x(v),y(v),k?k(v):v.fg)})}if(c==='LINE'){const a=pt();need('-');const b=pt(),k=opt();let bx='';if(eat(','))bx=t[i++]?.w||'';return push({f:v=>v.line(a[0](v),a[1](v),b[0](v),b[1](v),k?k(v):v.fg,bx)})}if(c==='CIRCLE'){const a=pt();need(',');const r=expr(),k=opt();return push({f:v=>v.circle(a[0](v),a[1](v),r(v),k?k(v):v.fg)})}
      if(c==='SOUND'){const a=expr();need(',');const b=expr();return push({f:v=>v.sound(a(v),b(v)/18.2)})}if(c==='BEEP')return push({f:v=>v.sound(800,.25)});if(c==='PLAY'){const a=expr();return push({f:v=>v.play(String(a(v)))})}if(c==='SLEEP'||c==='PAUSE'){const a=i<t.length&&!is(':')?expr():()=>1;return push({f:v=>v.wait(a(v))})}
      if(c==='DATA'){while(i<t.length&&!is(':')){const k=t[i++];if(k.o===',')continue;if(k.o==='-'){data.push(-t[i++].n);continue}data.push(k.n??k.s??k.w)}return}if(c==='READ'){do{const l=lval();push({f:v=>{if(v.dp>=data.length)throw Error('Out of DATA');l(v,data[v.dp++])}})}while(eat(','));return}if(c==='RESTORE')return push({f:v=>v.dp=0});
      if(c==='END'||c==='STOP')return push({f:v=>v.pc=1e9});if(c==='SYSTEM')return push({f:v=>v.quit()});if(c!=='LET')i--;const l=lval();need('=');const e=expr();push({f:v=>l(v,e(v))})};
    stmts()});return code}
app('basic','PellBASIC','basic','DOS Programs',file=>{const w=OS.open({title:'PellBASIC',icon:'basic',w:640,h:440,menu:[]});const ed=el('textarea',{style:'flex:1;resize:none;background:#0000a8;color:#fff;font:18px/1.05 Term,monospace;padding:8px;box-shadow:none;width:100%',spellcheck:false,id:'bas','aria-label':'Program',value:file?.data||BasicSamples['DOOR.BAS']}),con=el('div',{style:'display:none;flex:1;min-height:0;flex-direction:column'});w.body.append(ed,con);const c=w.canvas(640,400,con),g=c.g,p=new Px(g);let name=file?.name||null,vm=null,typed=null,buf='';
  const PAL=['#000','#0000a8','#00a800','#00a8a8','#a80000','#a800a8','#a85400','#a8a8a8','#545454','#5454fc','#54fc54','#54fcfc','#fc5454','#fc54fc','#fcfc54','#fff'];
  const hid=el('input',{style:'position:absolute;opacity:0;width:1px;height:1px;bottom:0',id:'baskey',autocomplete:'off'});con.append(hid);c.onpointerdown=()=>{hid.focus()};
  const mode=r=>{ed.style.display=r?'none':'';con.style.display=r?'flex':'none';w.status(r?'Running. Break stops it.':'F5 or Run starts the program',name||'(unsaved)');bar()};
  const run=()=>{Snd.init();vm=null;let code;try{code=basicCompile(ed.value)}catch(e){Snd.bad();w.status(e.message,'');return}mode(1);hid.focus();const v=vm={v:{},arr:{},fr:{},st:[],pc:0,dp:0,cx:0,cy:0,fg:7,bg:0,until:0,snd:0,ask:null,keyq:[],
      key(){return this.keyq.shift()||''},cls(){p.r(0,0,640,400,PAL[this.bg]);this.cx=this.cy=0},ch(s){if(s==='\n'){this.cx=0;this.cy++}else if(s==='\t'){this.cx=(this.cx/14|0)*14+14}else{p.r(this.cx*8,this.cy*16,8,16,PAL[this.bg]);p.t(s,this.cx*8,this.cy*16,PAL[this.fg],16,'Term');this.cx++}if(this.cx>79){this.cx=0;this.cy++}if(this.cy>24){g.drawImage(c,0,16,640,384,0,0,640,384);p.r(0,384,640,16,PAL[this.bg]);this.cy=24}},print(s){for(const k of s)this.ch(k)},
      dot(x,y,k){p.r(Math.floor(x)*2,Math.floor(y)*2,2,2,PAL[k&15])},line(a,b,x,y,k,bx){k=PAL[k&15];a|=0;b|=0;x|=0;y|=0;if(bx==='BF')p.r(Math.min(a,x)*2,Math.min(b,y)*2,Math.abs(x-a)*2+2,Math.abs(y-b)*2+2,k);else if(bx==='B')p.l(a*2,b*2,x*2,b*2,k,2).l(x*2,b*2,x*2,y*2,k,2).l(x*2,y*2,a*2,y*2,k,2).l(a*2,y*2,a*2,b*2,k,2);else p.l(a*2,b*2,x*2,y*2,k,2)},circle(x,y,r,k){const n=Math.max(12,r*2|0);let o=null;for(let i=0;i<=n;i++){const a=i/n*TAU,q=[(x+Math.cos(a)*r)*2,(y+Math.sin(a)*r*.83)*2];if(o)p.l(...o,...q,PAL[k&15],2);o=q}},
      wait(s){this.until=performance.now()+s*1000},sound(f,d){Snd.note(clamp(f,37,9000),{d:Math.max(.02,d),type:'square',v:.08});this.wait(d)},
      play(s){let o=2,l=4,tp=120,t=0;const re=/([A-G])([#+-]?)(\d*)(\.?)|([PR])(\d*)(\.?)|O(\d)|L(\d+)|T(\d+)|([<>])|M[A-Z]/g;for(const m of s.toUpperCase().replace(/\s/g,'').matchAll(re)){if(m[8])o=+m[8];else if(m[9])l=+m[9];else if(m[10])tp=+m[10];else if(m[11])o+=m[11]==='>'?1:-1;else if(m[1]||m[5]){const d=240/tp/(+(m[3]||m[6])||l)*(m[4]||m[7]?1.5:1);if(m[1]){const n=12*(o+2)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='-'?-1:m[2]?1:0);Snd.note(midi(n),{t,d:d*.95,type:'square',v:.08})}t+=d}}this.wait(t)},
      input(q,f){this.print(q);this.ask=f;buf='';hid.value=''},quit(){w.close()},code};v.cls()};
  const stop=()=>{vm=null;mode(0);ed.focus()};
  const press=k=>{if(!vm)return;if(vm.ask){if(k==='Enter'){const f=vm.ask;vm.ask=null;p.r(vm.cx*8,vm.cy*16,8,16,PAL[vm.bg]);vm.print('\n');f(buf)}else if(k==='Backspace'){if(buf){buf=buf.slice(0,-1);p.r(vm.cx*8,vm.cy*16,8,16,PAL[vm.bg]);vm.cx--;p.r(vm.cx*8,vm.cy*16,8,16,PAL[vm.bg])}}else if(k.length===1){buf+=k;vm.ch(k)}}else if(vm.end)stop();else if(vm.keyq.length<8)vm.keyq.push(k==='Enter'?'\r':k.length===1?k:'')};
  hid.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')return stop();if(e.key==='Enter'||e.key==='Backspace'||(e.key.length===1&&!e.ctrlKey&&!e.metaKey)){e.preventDefault();press(e.key)}};hid.oninput=()=>{for(const k of hid.value)press(k);hid.value=''};w.onkey=e=>{if(e.key==='F5'){e.preventDefault();run()}else if(e.key==='Escape')stop();else if(vm)press(e.key)};ed.onkeydown=e=>{e.stopPropagation();if(e.key==='F5'){e.preventDefault();run()}if(e.key==='Tab'){e.preventDefault();ed.setRangeText('  ',ed.selectionStart,ed.selectionEnd,'end')}};
  w.loop((dt,t)=>{const v=vm;if(!v)return;if(v.ask||v.end){if(v.ask)p.r(v.cx*8,v.cy*16+13,8,3,PAL[(t*2.5|0)%2?v.fg:v.bg]);return}const lim=performance.now()+9;try{let n=0;while(performance.now()>=v.until&&!v.ask&&v.pc<v.code.length){const s=v.code[v.pc++];v.at=s.ln;s.f(v);if(!vm)return;if(++n>300||performance.now()>lim)break}if(v.pc>=v.code.length&&!v.ask&&performance.now()>=v.until){v.end=1;v.fg=7;v.print('\n\nPress any key to go back')}}catch(e){Snd.bad();v.fg=12;v.print(`\n${e.message} in line ${v.at}\n\nPress any key to go back`);v.end=1}});
  const save=async()=>{const n=name||await OS.ask('Save','File name:','MINE.BAS');if(n&&FS.save(n,'bas',ed.value)){name=n;Snd.ding();mode(0)}};let btn;const bar=()=>{btn??=(()=>{const b=el('div',{class:'row pad',style:'flex:none;padding:4px'});w.body.prepend(b);return b})();btn.replaceChildren(el('button',{style:'font-weight:700',onclick:()=>vm?stop():run()},vm||con.style.display==='flex'?'Break':'Run'),el('button',{onclick:save},'Save'))};
  w.menu([['File',[['New',()=>{stop();name=null;ed.value='10 PRINT "HELLO"\n20 GOTO 10'}],['Save',save],['Quit',()=>w.close()]]],['Listings',Object.keys(BasicSamples).map(n=>[n,()=>{stop();name=null;ed.value=BasicSamples[n];w.setTitle('PellBASIC - '+n)}])],['Words',[['What does it know?',()=>OS.msg('PellBASIC','PRINT INPUT LET IF THEN ELSE GOTO GOSUB RETURN FOR TO STEP NEXT WHILE WEND READ DATA RESTORE END\n\nCLS COLOR LOCATE PSET (x,y),c  LINE (x,y)-(x,y),c,BF  CIRCLE (x,y),r,c  (320 by 200)\n\nSOUND freq, ticks   BEEP   PLAY "CDE"   SLEEP secs\n\nRND INT ABS SIN COS SQR LEN VAL ASC CHR$ STR$ LEFT$ RIGHT$ MID$ UCASE$ INKEY$ TIMER','basic')]]]]);mode(0);if(file)w.setTitle('PellBASIC - '+file.name);return w});
