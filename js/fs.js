// ---------- the disk: a fixed tree of oddities plus whatever you save ----------
const T=(name,data)=>({name,type:'txt',data}),D=(name,kids,ic)=>({name,type:'dir',kids,icon:ic}),A=id=>({name:APPS[id]?.name||id,type:'app',app:id}),M=(name,msg,ic)=>({name,type:'msg',data:msg,icon:ic}),N=(...k)=>k.map(k=>({name:k+'.MID',type:'mid',tune:k}));
const FS={
  root:null,
  build(){this.root=D('My Stuff',[
    D('Floppy (A:)',[M('PLEASE LABEL ME','The disk is warm.','floppy'),T('RECIPE.TXT','HEAD CLEANING RECORD\n\n4 March    cleaned, drive A\n1 June     cleaned, drive A\n9 Sept     cleaned, drive A. Still clicking.\n10 Sept    drive A replaced\n12 Sept    still clicking'),T('HISCORES.TXT','GLOOM HIGH SCORES (school computer lab)\n\n1. DANNY ....... 99120\n2. DANNY ....... 98400\n3. DANNY ....... 97010\n4. MRS. OYELARAN 141900\n\nnote: Mrs. O only played it once, to see if it was suitable')],'floppy'),
    D('Hard Disk (C:)',[
      D('PORTHOLE',[
        T('README.TXT','PORTHOLE 95\n(c) 1995 Pellucid Systems, Inc.\n\nThank you for looking through Porthole.\n\nWHAT\'S NEW\n* Windows may now overlap\n * A taskbar, and a button to begin from\n * Plug in a new device and Porthole will find it\n *  Long file names, such as "Letter to the bank about the loan.txt"\n\nKNOWN ISSUES\n * Do not open the seventh folder first.\n * Some video cards show the wrong colours at 800 by 600.\n * Some users report a low hum that continues after the computer is off. We have not been able to reproduce this.'),
        M('KERNEL32.DLL','This is a system file. Changing it may stop Porthole from working.','chip'),M('MOUSE.DRV','Squeak.','chip'),M('TEAL.PAL','This is a system file. It cannot be opened here.','chip'),
        T('ERRORS.LOG','22:41  user logged on\n23:58  no input for 30 min\n00:28  no input for 60 min\n03:12  key pressed\n03:12  key pressed\n03:12  key pressed\n03:13  no input\n07:45  user logged on')]),
      D('MEDIA',[A('midi'),D('RAGS',N('MAPLE','ENTERTNR','ELITE','PINEAPPL','WALLST','STLOUIS','HARLEM','POSSUM')),D('MARCHES',N('LIBERTY','ELCAPITN','KCOTTON','VENUS','MARSEILL')),D('CLASSICS',N('FURELISE','TOCCATA','CLAIR','SYMPH25','REVOLUT','PATHETIQ','BRINDISI','WALTZE18','PROMENAD','JANUARY','FANTASIA')),D('DANCES',N('THUNDER','LANCERS','NAPOLI','AMARYLLS','MOMENT3')),D('OLD',N('GREENDIV','PAVAN','BELLEQUI','CRICKET','SAUVAGES','TOWERSON')),D('HYMNS',N('ABIDE','NEARER','ETERNAL','TORCHES','MORNPRAY')),D('DECEMBER',N('SILENT','ADESTE','WENCESLS')),D('SHAMISEN',N('BANZAI','CHIDORI','NISSHIN')),T('CREDITS.TXT','All of the music on this machine is out of copyright, and was typeset by volunteers at the Mutopia Project, mutopiaproject.org, who gave it away for any use (CC0).\n\nThey did it properly. How it sounds depends on your sound card.')]),
      D('GAMES',['gloom','dagger','cavity','yak','justwin','derby','snek','turnips'].map(A)),
      D('ARCADE',['plumb','eggwall','golf','crumbs','lander','tilt','commute','boxes','pairs','patience'].map(A)),
      D('OFFICE',['sums','banner','cards','planner','purse','clipart','typist','recipes','slides','lister','memo','orgchart','fax','sched','training'].map(A)),
      D('CREATIVE',['smudge','daub','forge','knead','melt','beetle'].map(A)),
      D('LEARNING',['shop','omni','lamp'].map(A)),
      D('DO NOT',[D('REALLY',[D('OK FINE',[{name:'DOWNHERE.MID',type:'mid',tune:'ASE'},T('WELL.TXT','If you are reading this you went through every one of them, same as I did.\n\nI did not make these folders. They were here when the machine came to me, and they come back if you delete them.\n\nThere is a program in DOS called CELLAR. It is not on the disk either. Bring something for the dark.\n\n     - the night technician'),M('A NICE ROCK','It is a photograph of a rock.','info')])])]),
      T('AUTOEXEC.BAT','@ECHO OFF\nPROMPT $P$G\nSET BLASTER=A220 I5 D1 T4\nSET TEMP=C:\\TEMP\nLH MOUSE.COM\nLH MSCDEX.EXE /D:CD001\nREM Danny if you delete HIMEM.SYS one more time I swear\nPORTHOLE'),
      T('CONFIG.SYS','DEVICE=C:\\DOS\\HIMEM.SYS\nDEVICE=C:\\DOS\\EMM386.EXE NOEMS\nDEVICEHIGH=C:\\CDROM\\CD001.SYS\nDOS=HIGH,UMB\nFILES=40\nBUFFERS=20\nSTACKS=9,256'),
      T('BOOTLOG.TXT','Loading VGA.DRV ............. OK\nLoading MOUSE.DRV ........... OK\nChecking for basement ....... NOT FOUND\nChecking for basement ....... NOT FOUND\nChecking for basement ....... FOUND\nClosing basement ............ OK')],'drive'),
    D('Compact Disc (D:)',[A('shovel'),A('openhouse'),A('wander'),A('omni'),D('MUSIC',N('GYMNO1','GYMNO2','GYMNO3','ARABESQ','TRAUMREI','LORELEY')),T('LINER.TXT','THE BEST OF ON-SCREEN 1995\nOver 650 MEGABYTES!\n\nIncludes a virtual house, a complete encyclopedia, 1,001 programs, and full motion video.\n\nRequires a double speed CD-ROM drive and 4 MB of memory. 8 MB recommended.')],'cd'),
    D('The Neighbors',[
      D('DEB-UPSTAIRS',[T('shopping.txt','milk\neggs\nlonger ladder\nquieter shoes'),T('note to downstairs.txt','Hi, it\'s Deb from upstairs. I can see your screen from my kitchen, it\'s on every night.\n\nIf you find any marbles, they came through my ceiling, so they may be from even further up.'),...N('LULLABY','CLAIRLUN','HOMESWET')],'pc'),
      D('WORKSTATION-9',[T('monday.txt','Moved the boxes from Room 9 to Room 12.'),T('tuesday.txt','Moved the boxes from Room 12 to Room 9.'),T('wednesday.txt','Asked what is in the boxes.'),T('friday.txt','Moved the boxes.'),{name:'HOLD.MID',type:'mid',tune:'AIR'}],'pc'),
      D('PRINTER',[M('Job 1 of 4,011','PC LOAD LETTER','warn'),T('status.txt','Black: 40%.  Cyan: empty.\n\nLast page printed: today, 3:12 AM.')],'pc'),
      D('(no name)',[M('knock','The computer next door is not answering.\n\nIt was last seen on the network 11 minutes ago.','pc'),{name:'TRACK00.MID',type:'mid',tune:'SCRIABIN'}],'pc')],'net'),
    D('My Files',null,'opened'),
  ],'pc');return this.root},
  user(n){return Save.d.files.find(f=>f.name===n&&!f.bin)},
  binned(){return Save.d.files.filter(f=>f.bin)},
  save(name,type,data){const o=Save.d.files.find(f=>f.name===name),old=o&&{...o};if(o)Object.assign(o,{type,data,bin:false});else Save.d.files.push({name,type,data});
    if(!Save.put()){if(o)Object.assign(o,old);else Save.d.files.pop();Save.put();OS.msg('Disk full','There is no room left on the disk. Delete a drawing and empty the bin, then try again.','stop');return false}FS.refresh();return true},
  kids(d){return d.kids||Save.d.files.filter(f=>!f.bin)},
  icon(f){return f.icon||(f.type==='dir'?'folder':f.type==='app'?APPS[f.app]?.icon:f.type)},
  open(f){if(f.type==='dir')OS.run('files',f);else if(f.type==='app')OS.run(f.app);else if(f.type==='txt')OS.run('notepad',f);else if(f.type==='pic')OS.run('viewer',f);else if(f.type==='msg')OS.msg(f.name,f.data,f.icon||'info');else if(f.type==='tune')OS.run('beetle',f);else if(f.type==='bas')OS.run('basic',f);else if(f.type==='mid')OS.run('midi',f)},
  refresh(){for(const w of OS.wins)w.fsrefresh?.()},
  recent(){const l=Save.d.files.filter(f=>!f.bin).slice(-10).map(f=>[f.name,()=>this.open(f),{icon:this.icon(f)}]);return l.length?l:[['(nothing saved yet)',null,{dim:true}]]},
  find(path){let d=this.root;for(const p of path){d=this.kids(d).find(k=>k.name.toLowerCase()===p.toLowerCase());if(!d)return null}return d}
};
ICONS.tune=ICONS.snd;ICONS.bas=ICONS.basic;
app('files','My Stuff','pc','Accessories',arg=>{
  const w=OS.open({title:'My Stuff',icon:'pc',w:430,h:270,menu:[]});let at=arg||FS.root;const trail=[];
  const box=el('div',{class:'files in'});w.body.append(box);
  const go=d=>{trail.push(at);at=d;w.fsrefresh()};
  w.fsrefresh=()=>{w.setTitle(at.name);const ks=FS.kids(at);box.replaceChildren(...ks.map(f=>fileIcon(f.name,FS.icon(f),()=>f.type==='dir'?go(f):FS.open(f),at.kids?null:[['Rename...',async()=>{const n=await OS.ask('Rename','New name:',f.name);if(n&&!Save.d.files.some(q=>q!==f&&q.name===n)){f.name=n;Save.put();FS.refresh()}}],['Throw away',()=>{f.bin=true;Save.put();Snd.noise({d:.25,f:2500,to:400,v:.3});FS.refresh();desktop()}]])));if(!ks.length)box.append(el('div',{class:'pad'},'Nothing here yet. Things you make and save will live here.'));w.status(`${ks.length} object(s)`,at===FS.root?'Pellucid Personal Computer':`${(at.name.length*37)%600+12} KB free`)};
  w.menu([['File',()=>[['Up one level',()=>{if(trail.length){at=trail.pop();w.fsrefresh()}else Snd.bad()}],'-',['Close',()=>w.close()]]],['View',[['Refresh',()=>w.fsrefresh()],['Look closely',()=>OS.msg(at.name,'This item has no more properties.')]]],['Help',[['About My Stuff',()=>OS.msg('About','Porthole 95\n\nThis product is licensed to:\nPreferred Customer')]]]]);
  w.onkey=e=>{if(e.key==='Backspace'&&trail.length){at=trail.pop();w.fsrefresh()}};w.fsrefresh();return w});
app('bin','The Bin','bin','Accessories',()=>{const w=OS.open({title:'The Bin',icon:'bin',w:360,h:220,menu:[]});const box=el('div',{class:'files in'});w.body.append(box);
  w.fsrefresh=()=>{const it=[fileIcon('old shoe','warn',()=>OS.msg('old shoe','Left foot. Size 9. Still tied.')),fileIcon('half a poem.txt','txt',()=>OS.run('notepad',T('half a poem.txt','The moon came down to use the phone,\nIt asked if anyone was home,\nI said there\'s only me and')))];
    if(!Save.d.marbles.includes('bin'))it.push(fileIcon('something round','marble',()=>{marble('bin');w.fsrefresh()}));
    it.push(...FS.binned().map(f=>fileIcon(f.name,FS.icon(f),()=>FS.open(f),[['Put back',()=>{f.bin=false;Save.put();FS.refresh()}]])));box.replaceChildren(...it);w.status(it.length+' thrown away thing(s)')};
  w.menu([['File',[['Empty the Bin',async()=>{if(!FS.binned().length)return OS.msg('The Bin','shoe.bmp and half a poem.txt could not be deleted. They are in use.','warn');if(await OS.msg('The Bin','Permanently delete the things you threw away?','warn',['Delete','Keep'])===0){Save.d.files=Save.d.files.filter(f=>!f.bin);Save.put();Snd.noise({d:.6,f:3000,to:200,v:.4});FS.refresh()}}],['Close',()=>w.close()]]]]);w.fsrefresh();return w},{single:true});
app('notepad','Jotter','txt','Accessories',f=>{const w=OS.open({title:(f?.name||'Untitled')+' - Jotter',icon:'txt',w:430,h:300,menu:[]});let name=f&&Save.d.files.includes(f)?f.name:null,size=13;
  const t=el('textarea',{class:'grow in',style:'resize:none;font:13px/1.35 "Courier New",monospace;width:100%',value:f?.data||'',spellcheck:false,'aria-label':'Text'});w.body.append(t);let saved=t.value;
  const save=async()=>{const n=name||await OS.ask('Save','File name:','my thoughts.txt');if(n&&FS.save(n,'txt',t.value)){name=n;saved=t.value;w.setTitle(n+' - Jotter');Snd.ding()}};
  const fx=(fn)=>()=>{t.value=fn(t.value)};
  w.menu([['File',[['New',()=>OS.run('notepad')],['Save',save],['Close',()=>w.close()]]],['Text',[['Bigger',()=>t.style.fontSize=(size+=3)+'px'],['Smaller',()=>t.style.fontSize=(size=Math.max(9,size-3))+'px'],['Wingbats-ish',()=>t.style.fontFamily=t.style.fontFamily.includes('Comic')?'"Courier New",monospace':'Comic,cursive']]],['Improve',[['Shout',fx(s=>s.toUpperCase())],['Backwards',fx(s=>[...s].reverse().join(''))],['Shuffle the words',fx(s=>shuffle(s.split(/\s+/)).join(' '))],['More formal',fx(s=>'To whom it may concern,\n\n'+s.replace(/\bhi\b|\bhey\b/gi,'Salutations')+'\n\nI remain, as ever, seated,\n')],['Pirate',fx(s=>s.replace(/\bmy\b/gi,'me').replace(/\byou\b/gi,'ye').replace(/\bis\b/gi,'be').replace(/\bhello\b/gi,'ahoy')+' Arr.')],['Read aloud',()=>Snd.babble(t.value,160,'square')]]]]);
  t.onkeydown=e=>{if(e.key!=='Tab')Snd.noise({d:.012,f:rnd(1800,3200),v:.05});if((e.ctrlKey||e.metaKey)&&e.key==='s'){e.preventDefault();save()}};
  w.beforeclose=()=>{if(t.value!==saved&&!w.sure){OS.msg('Jotter','The text in this file has changed. Do you want to save the changes?','warn',['Save','Lose them','Wait']).then(async r=>{if(r===0){await save();if(t.value!==saved)return}if(r===0||r===1){w.sure=true;w.close()}});return false}};return w});
app('viewer','Picture Viewer','pic','',f=>{if(!f)return OS.run('files',FS.find(['My Files']));const w=OS.open({title:f.name,icon:'pic',w:480,h:360,menu:[]});const im=el('img',{src:f.data||f.src,alt:f.name,style:'width:100%;height:100%;object-fit:contain;background:#000'});w.body.append(im);
  w.menu([['Picture',[['Use as wallpaper',()=>{Set95.wall=f.src?f.wall:'file:'+f.name;Save.put();desktop();Snd.ding()}],['Edit in Daub',()=>OS.run('daub',f)],['Edit in Smudge',()=>OS.run('smudge',f)],['Knead it',()=>OS.run('knead',f)]]]]);return w});
app('help','Porthole Help','help','Accessories',()=>{const w=OS.open({title:'Porthole Help',icon:'help',w:440,h:340});w.body.append(el('div',{class:'page',html:`<h1>What do you want to do?</h1>
<h2>Make something</h2>Paint with noises in <a data-run=smudge>Smudge</a>, or without them in <a data-run=daub>Daub</a>. Build a whole planet in <a data-run=forge>Vista Forge</a>. Push a photograph around in <a data-run=knead>Face Kneader</a>. Write a tune in <a data-run=beetle>Beetle Beat</a>. Write programs in <a data-run=basic>PellBASIC</a>.
<h2>Play something</h2><a data-run=gloom>GLOOM</a> is an action game in three dimensions. <a data-run=dagger>HAGGERFELL</a> is a role-playing game with a whole country in it. <a data-run=cells>Free Cells</a>, <a data-run=hearts>The Hearts Table</a> and <a data-run=tiles>Tai Yang</a> are quieter.
<h2>Relax</h2><a data-run=melt>MELT</a>, <a data-run=soup>Soup</a>, <a data-run=openhouse>Open House</a>, or any screen saver in the Begin menu.
<h2>Go somewhere</h2>Dial up the <a data-run=net>Navigatrix</a> and browse. Some sites give you programs to keep.
<h2>Hear it properly</h2>In <a data-run=sndset>Sound Card Setup</a> you can swap the wave card for an FM card, or for nothing but the PC speaker. All the music goes through it.
<h2>Music</h2><a data-run=midi>Media Whistle</a> plays the 235 .MID files on this machine, with nine kinds of moving picture. Click the picture to change it; double-click to make it fill the screen. Many programs have music of their own. The ♫ by the clock turns that off.
<h2>Lost Marbles</h2>Some of them are still in here. See <a data-run=marbles>Lost Marbles</a>.
<h2>Moving about</h2>Double-click (or tap) an icon to open it. Drag title bars. Right-click things. Games use the arrow keys; click the picture first.
<h2>Turning off the computer</h2>Begin, then Shut Down.`,onclick:e=>{const r=e.target.dataset?.run;if(r)OS.run(r)}}));return w},{single:true});
