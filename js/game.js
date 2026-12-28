// ノッポとクリスマスのまほう（試作）: タイトル → 部屋の鍵を取るまで
const G={ blue:0,mode:'title',t:0,fade:0,fadeTo:0,onFade:null,say:null,cheese:0,used:0,key:false,flags:{},glow:0,toast:null,keys:{},hit:false };
const N={x:0,y:0,plat:'floor',pose:'front',flip:false,move:false,inv:0,hop:null};
const A={ hero:{x:128,y:88,back:true,arms:null}, aunt:{x:120,y:90,dir:1,wait:0,busy:0}, cat:{x:206,y:82,st:'sleep',home:[206,82]}, uncle:{x:232,y:128}, cousin:{x:170,y:138} };
const Lm={},Bg={};
const SC={
  room:{ plats:{ floor:{r:[12,78,308,172],solid:[[4,72,54,142],[258,70,316,108],[60,70,100,79],[212,60,248,79]]}, shelf:{r:[70,37,88,37],drop:[78,86]} },
    holes:[{x:184,y:72,plat:'floor',to:1,mark:'moon'},{x:72,y:36,plat:'shelf',to:0,mark:'moon'}], exits:[{x:88,y:36,plat:'shelf',go:'living',label:'すきまに入る'}] },
  living:{ plats:{ floor:{r:[10,68,310,172],solid:[[242,60,310,74],[212,100,252,130],[158,130,182,142],[282,126,308,146]]}, top:{r:[250,25,298,25],drop:[262,84]}, mantel:{r:[134,31,186,31],drop:[150,76]} },
    holes:[{x:106,y:62,plat:'floor',to:1,mark:'moon'},{x:295,y:24,plat:'top',to:0,mark:'moon'},{x:208,y:62,plat:'floor',to:3,mark:'star'},{x:138,y:31,plat:'mantel',to:2,mark:'star'}], exits:[{x:24,y:62,plat:'floor',go:'room',label:'もどる'}] } };
SC.town={ plats:{ floor:{r:[10,70,310,174],solid:[[12,126,56,146],[104,106,114,112],[296,116,306,122],[208,112,274,142],[184,140,212,150]]}, awning:{r:[104,26,148,26],drop:[116,80]} }, holes:[{x:84,y:62,plat:'floor',to:1,mark:'star'},{x:121,y:26,plat:'awning',to:0,mark:'star'}], exits:[] };
const SMELL=62;
const TABLE={x:38,y:132},TB={living:{x:38,y:132,w:70}}, inTable=()=>{ const q=TB[G.mode]; return !!q&&N.plat==='floor'&&N.x>q.x+2&&N.x<q.x+q.w-2&&N.y>q.y-32&&N.y<q.y+2; };
const near=(x,y,d=18)=>Math.hypot(N.x-x,(N.y-y)*1.2)<d;
const HERO='男の子',AUNT='義理の母',UNCLE='義理の父',COUS='息子';
function say(list,done){ G.say={list,i:0,n:0,done}; }
function fadeTo(fn){ G.fadeTo=1; G.onFade=fn; }
function place(x,y,plat='floor',pose='front'){ Object.assign(N,{x,y,plat,pose,flip:false,move:false,hop:null}); }

// 途中でタイトルへ。いた場面を選んだ状態にして、動きかけのものは すべて止める
function toTitle(){ const p=G.mode==='town'?1:G.mode==='house'?(HS.fin?3:2):G.mode==='magic'||G.mode==='baby'?3:G.mode==='black'?+G.cont||0:0; fadeTo(()=>{ Object.assign(G,{mode:'title',say:null,toast:null,flags:{},glow:0,shake:0,scream:0,ball:null,keyAt:null,key:false,keys:{},hit:false,hit2:false,woke:true,tb:null,pick:Math.min(p,+G.cont||0)}); Object.assign(N,{hop:null,soft:0,inv:0}); A.hero.walk=null; MG.fn=null; MG.ask=false; Snd.tune(true,.6); }); }

function newGame(){ Object.assign(G,{mode:'room',cheese:0,used:0,key:false,flags:{},glow:0,toast:null,ball:null,bite:0,crumb:false,keyAt:null,scream:0}); Object.assign(A.hero,{x:156,y:112,back:false,arms:'give'}); resetLiving(); place(192,111); Snd.tune('attic');
  say([[HERO,'「ごはんだよ、ノッポ。'],[HERO,'「きょうは あの子の','　たんじょうびパーティ。'],[HERO,'「あの子、年が 明けたら','　遠くへ ひっこすんだ。'],[HERO,'「だから 今夜が、','　会える さいごの 夜なのに。'],[HERO,'「せっかく よんでくれたのに、','　かぎを かけられちゃった。'],[HERO,'「この本の 魔法使いみたいに'],[HERO,'「ぼくも 魔法が','　つかえたらなぁ。'],[HERO,'「さいごの ひとつなんだ。','　きみだけでも おたべ、ノッポ。']],()=>{
    Snd.fx('eat'); A.hero.arms=null; G.glow=2.6; G.cheese=3; G.flags.ate=true; Snd.fx('warp');
    say([['','ノッポの からだが','金色に ひかりだした！'],['','おなじ しるしの 穴から 穴へ','とべる ちからを 手に入れた。'],[HERO,'「あれ？ いま ひかった？','　……雪の せいかな。']],()=>{ A.hero.walk={x:128,y:88,done(){ A.hero.back=true; }}; G.toast=['ドアの 左の 穴へ',6]; }); }); }
function resetLiving(){ Object.assign(A.aunt,{x:150,y:90,dir:1,wait:0,busy:0}); Object.assign(A.cat,{x:206,y:82,st:'sleep',walk:null,flip:false}); }

function talkHero(){ if(G.mode==='town') return talkTown(); if(G.key){ G.key=false; G.flags.placed=true; Snd.fx('key'); A.hero.keyX=N.x; G.keyAt=[Math.round(A.hero.x+18),A.hero.y+4]; 
    say([['','ノッポは かぎを そっと','足もとに おいた。'],[HERO,'「……ん？ いまの 音は？']],()=>{ A.hero.back=false; say([[HERO,'「かぎだ！ ドアの かぎだ！'],[HERO,'「ノッポ、見て！ ほんとうに','　魔法みたいだ！']],()=>{ G.keyAt=null; G.flags.end=1; A.hero.walk={x:230,y:84,done(){ A.hero.back=true; Snd.fx('door'); G.flags.open=true; G.glow=1.5; say([['','ガチャッ。 ドアが ひらいた。'],[HERO,'「いこう、ノッポ！','　パーティに まにあうかも！']],()=>fadeTo(()=>{ G.mode='black'; say([['','ふたりは そっと','家を ぬけだした。']],()=>fadeTo(startTown)); })); }}; }); }); return; }
  A.hero.back=false; const back=()=>{ A.hero.back=true; };
  if(G.cheese===0){ G.cheese=3; Snd.fx('eat'); return say([[HERO,'「おなか すいたの？','　ポケットに かけらが あったよ。'],['','チーズを もらった。']],back); }
  const L=[[[HERO,'「どうしたの、ノッポ？','　きみは 外へ 出られて いいな。']],[[HERO,'「かぎは 下の 居間に','　あるはず なんだけど……。']],[[HERO,'「あの子に おめでとうって','　ちゃんと 言いたかったな。']]]; G.flags.h=(G.flags.h||0); say(L[G.flags.h++%3],back); }
function caught(who){ if(N.inv>0) return; Snd.fx(who==='cat'?'cat':'yell'); N.inv=2; G.shake=.4; G.flags.caught=(G.flags.caught||0)+1;
  const L=who==='dog'?[['','ワン、ワンッ！']]:who==='cat'?[['','ニャーッ！']]:who==='boss'?[['親分猫','「フシャーーッ！！']]:who==='lady'?[['町の人','「キャーッ！ ネズミ！']]:who==='cousin'?[[COUS,'「うわっ！ ネズミだ！']]:[[AUNT,'「キャーッ！ ネズミ！']];
  G.scream=who==='aunt'||who==='lady'?1.2:0; say([...L,['',G.mode==='town'?'ノッポは 木箱へ にげかえった。':'ノッポは 穴へ にげこんだ。']],()=>fadeTo(()=>{ if(G.mode==='house') return houseBack(); if(G.mode==='town'){ place(66,132); N.inv=2.5; const l=T.lady; if(l.st==='walk'){ l.x=250; l.dir=1; l.wait=0; } return; } if(G.key) place(208,70); else place(24,72); if(A.cat.st==='chase') Object.assign(A.cat,{x:276,y:92}); A.aunt.x=G.key?70:200; A.aunt.dir=G.key?-1:1; A.aunt.busy=0; N.inv=2.5; })); }

// いま できること
function action(){ if(G.say||G.fadeTo||N.hop||G.flags.end||A.hero.walk) return null; const s=SC[G.mode]; if(!s) return null; if(G.mode==='house'&&HS.fin) return finAct();
  for(const e of s.exits) if(e.plat===N.plat&&near(e.x,e.y+(e.plat==='floor'?8:0),e.plat==='floor'?13:5)) return {label:e.label,run(){ Snd.fx('hop'); fadeTo(()=>{ G.toast=null; G.mode=e.go; Snd.tune(e.go==='living'?'living':'attic'); if(e.go==='living'){ place(24,74); if(!G.flags.seenL){ G.flags.seenL=true; A.aunt.x=150; say([['','居間に 出た。'],['','人の うしろや テーブルの下は','見つかりにくい。']]); } N.inv=1; } else { place(86,37,'shelf'); if(G.key) G.toast=['かぎを とどけよう',6]; } }); }};
  if(G.mode==='living'&&N.plat==='mantel'&&!G.key&&!G.flags.got&&near(180,31,12)) return {label:'ひもを かじる',run(){ G.bite=(G.bite||0)+1; Snd.fx('eat'); G.shake=.12; if(G.bite>=3){ G.key=G.flags.got=true; G.bite=0; Snd.fx('key'); say([['','かぎを 手に入れた！'],['','チャリン…… と 音が した。','猫が こっちを 見ている！']],()=>{ A.cat.st='play'; G.toast=['左の 穴まで にげろ！',5]; }); } }};
  if(G.mode==='living'&&N.plat==='top'&&!G.flags.bell&&near(258,25,13)) return {label:'おす',run(){ G.flags.bell=true; G.ball={x:252,y:25,v:-20}; Snd.fx('hop'); }};
  if(G.mode==='town'&&N.plat==='awning'&&!G.blue&&near(142,26,9)) return {label:'ひろう',run(){ G.blue=4; Snd.fx('warp'); G.glow=1.4; const f=G.flags.blue; G.flags.blue=true; say(f?[['','ブルーチーズを 手に入れた。']]:[['','ブルーチーズを 手に入れた。'],['','ノッポが さわると、においが','まほうのように ひろがる。'],['','におい：猫は よってくる。','人は にげていく。']],()=>{ G.toast=[(G.touch?'B':'X')+'：においを 置く',7]; }); }};
  if(G.mode==='house'){ const q=houseTop(); if(q) return q; }
  for(const h of s.holes) if(h.plat===N.plat&&near(h.x,h.y+(h.plat==='floor'?8:0),h.plat==='floor'?13:N.plat==='shelf'?5:8)) return {label:'ワープ',hole:h,run(){ if(!G.flags.ate) return; if(!G.cheese){ Snd.fx('talk'); return say([['','チーズが ないと とべない。']]); } G.cheese--; G.used++; G.toast=null; Snd.fx('warp'); G.glow=1.2; const d=s.holes[h.to]; fadeTo(()=>{ const p=s.plats[d.plat].r; place(Math.max(p[0],Math.min(p[2],d.x)),d.plat==='floor'?d.y+8:p[1],d.plat); G.glow=1; N.inv=1; }); }};
  if(N.plat==='cab'&&N.x>=242) return null; // 針の近くで まちがえて落ちないように
  if(N.plat!=='floor') return {label:'とびおりる',run(){ const [x,y]=s.plats[N.plat].drop; Snd.fx('hop'); N.hop={x0:N.x,y0:N.y,x1:x,y1:y,k:0}; }};
  if(G.mode==='house') return houseFloor();
  if(G.mode==='room'&&near(A.hero.x,A.hero.y,24)) return {label:G.key?'かぎを おく':'はなす',run:talkHero};
  if(G.mode==='living'){
    if(G.crumb&&near(74,118,14)) return {label:'ひろう',run(){ G.crumb=false; G.cheese+=3; Snd.fx('eat'); say([['','チーズの かけらを 見つけた。']]); }};
    if(near(A.uncle.x,A.uncle.y,26)) return {label:'ききみみ',run(){ G.flags.u=(G.flags.u||0); say([[[UNCLE,'「かぎは 暖炉の 上だ。','　だれにも とれやせん。']],[[UNCLE,'「星の しるし……','　前の 住人の いたずらか？']],[[UNCLE,'「あの子の 父親に','　だんだん 似てきたな……。']]][G.flags.u++%3]); }};
    if(near(A.cousin.x,A.cousin.y,24)) return {label:'ききみみ',run(){ const k=G.flags.c=(G.flags.c||0)+1; if(k%3===0) return caught('cousin'); say(k%3===1?[[COUS,'「あの猫、大きな音が すると','　すぐ とんでいくんだよな。']]:[[COUS,'「食器だなの 上の 鈴、','　ぼくが かざったんだぞ。']]); }};
    if(near(A.aunt.x,A.aunt.y,24)) return {label:'ききみみ',run(){ G.flags.a=(G.flags.a||0); say([[[AUNT,'「なんだか すきま風が……。','　あちこち 穴だらけの 家ね。']],[[AUNT,'「パーティなんて とんでもない。','　部屋で おとなしく してなさい。']]][G.flags.a++%2]); }};
    if(A.cat.st==='sleep'&&near(A.cat.x,A.cat.y,30)) return {label:'しらべる',run(){ say([['','猫が 星の 穴の 前で ねている。','どいて くれそうに ない。']]); }}; }
  if(G.mode==='town'){ const T1=(k,L)=>()=>{ const i=G.flags[k]=(G.flags[k]||0); G.flags[k]++; say([L[i%L.length]]); };
    if(near(A.hero.x,A.hero.y,40)) return {label:'はなす',run:talkHero};
    if(near(T.old.x,T.old.y,24)&&stinks(T.old)) return {label:'ききみみ',run(){ say([['チーズ屋の客','「おお、この におい！','　わしの 大好物じゃ。']]); }};
    if(near(T.old.x,T.old.y,24)) return {label:'ききみみ',run:T1('o',[['チーズ屋の客','「ブルーチーズか……。人は','　にげるが、猫は 大よろこびだ。'],['チーズ屋の客','「日よけの 上で 冷やすとは、','　かしこい 店だ。']])};
    if(!T.kid.away&&near(T.kid.x,T.kid.y,22)) return {label:'ききみみ',run:T1('k',[['赤い帽子の子','「猫って 箱に 入ると、','　出てこなく なるんだよね。'],['赤い帽子の子','「あの 大きな 空き箱、','　だれのかなあ。']])};
    if(T.guard.st==='walk'&&near(T.guard.x,T.guard.y,24)) return {label:'ききみみ',run:T1('g',[['夜まわり','「子どもが 夜に ひとりで いたら','　家まで 送りとどけねば。'],['夜まわり','「わしは 鼻が きくからなあ。','　くさいのだけは かなわん。']])};
    if(T.lady.st==='walk'&&near(T.lady.x,T.lady.y,22)) return {label:'ききみみ',run:T1('l',[['町の人','「あの家の お嬢さん、今夜が','　おたんじょうび なんですって。']])};
    if(near(193,68,14)) return {label:'しらべる',run(){ say([['','女の子の 家へ つづく 路地だ。']]); }}; }
  if(G.mode==='room'&&near(230,78,20)) return {label:'しらべる',run(){ say([['','かぎが かかっている。']]); }};
  return null; }

function walk(o,dt,sp){ const w=o.walk,d=Math.hypot(w.x-o.x,w.y-o.y); if(d<1.5){ o.x=w.x;o.y=w.y;o.walk=null; w.done?.(); return; } o.x+=(w.x-o.x)/d*sp*dt; o.y+=(w.y-o.y)/d*sp*dt; }
function step(dt){ G.t+=dt; const hit=G.hit,hit2=G.hit2; G.hit=G.hit2=false; G.glow=Math.max(0,G.glow-dt); G.shake=Math.max(0,(G.shake||0)-dt); N.inv=Math.max(0,N.inv-dt); if(G.toast&&!G.say&&(G.toast[1]-=dt)<=0) G.toast=null;
  if(G.fadeTo){ G.fade+=dt*3.2; if(G.fade>=1){ G.fade=1; G.fadeTo=0; const f=G.onFade; G.onFade=null; f?.(); } return; } if(G.fade>0) G.fade=Math.max(0,G.fade-dt*3.2);
  if(G.mode==='title'){ if(G.woke&&G.cont&&(G.keys.left||G.keys.right)){ G.dirR=!!G.keys.right; G.keys={}; const n=(+G.cont||0)+1; G.pick=((+G.pick||0)+(G.dirR?1:n-1))%n; G.tb=null; Snd.fx('ok'); } if(hit){ Snd.start(); if(!G.woke){ G.woke=true; Snd.tune(true); return; } Snd.fx('ok'); fadeTo(G.cont&&G.pick?()=>{ Snd.tune(false); const h=+G.pick; G.cheese=h===2?2:1; G.used=[0,3,6,11][h]; [,startTown,startHouse,startFinale][h](); }:newGame); } return; }
  if(G.mode==='end'){ if(hit&&G.t>2.5) fadeTo(()=>{ G.mode='title'; G.pick=0; G.tb=null; Snd.tune(true,2); }); return; }
  if(G.say){ const s=G.say,l=page(s.list[s.i]).slice(1).join('').length,en=lang!=='ja'; const o=Math.floor(s.n); s.n+=dt*(en?56:32); if(Math.floor(s.n)>o&&s.n<l&&!(Math.floor(s.n)%(en?5:3))) Snd.fx('talk'); G.scream=Math.max(0,(G.scream||0)-dt);
    if(hit){ if(s.n<l) s.n=l; else if(++s.i>=s.list.length){ G.say=null; s.done?.(); } else { s.n=0; Snd.fx('ok'); } } return; }
  if(G.mode==='magic'||G.mode==='baby'){ finStep(dt,hit); return; }
  if(A.hero.walk) walk(A.hero,dt,42);
  if(G.flags.end){ if(G.mode==='house') houseEnd(dt); if(G.mode==='town'){ T.time=(T.time||0)+dt; const h=A.hero,ox=N.x; N.x+=(h.x-15-N.x)*Math.min(1,dt*5); N.y+=(h.y+4-N.y)*Math.min(1,dt*5); N.move=!!h.walk; N.pose=h.walk?'side':'front'; N.flip=N.x<ox-.05; } return; }
  if(N.hop){ const h=N.hop; h.k+=dt*2.4; const k=Math.min(1,h.k); N.x=h.x0+(h.x1-h.x0)*k; N.y=h.y0+(h.y1-h.y0)*k-Math.sin(k*Math.PI)*14; if(k>=1){ N.hop=null; N.plat='floor'; N.x=h.x1; N.y=h.y1; if(G.mode==='living'&&G.key&&A.cat.st==='play') A.cat.st='chase'; } return; }
  const a=action(); if(hit&&a){ a.run(); return; }
  if(hit2&&G.mode==='town'&&N.plat==='floor'&&!A.hero.walk) dropSmell();
  if(hit2&&G.mode==='house') goSoft();
  // ノッポを動かす
  const K=G.keys,s=SC[G.mode],p=s.plats[N.plat]; let dx=(K.right?1:0)-(K.left?1:0),dy=(K.down?1:0)-(K.up?1:0),pw=1; const st=G.stick; if(st&&!dx&&!dy){ dx=st.x; dy=st.y; pw=Math.min(1,.4+.65*Math.hypot(dx,dy)); if(N.plat!=='floor'&&Math.abs(dx)<.3) dx=0; } // スティックは どの向きにも進み、浅く倒すと ゆっくり
  if(N.plat!=='floor') dy=0; N.move=!!(dx||dy);
  if(N.move){ const sp=(G.mode==='house'&&HS.fin?40:G.key?60:G.mode==='house'&&N.soft>0?56:74)*pw*dt/Math.hypot(dx,dy); const sol=[...(p.solid||[])]; if(G.mode==='living'&&A.cat.st==='sleep') sol.push([184,60,230,84]); if(G.mode==='room') sol.push([A.hero.x-9,A.hero.y-5,A.hero.x+9,A.hero.y+4]);
    const bad=(x,y)=>x<p.r[0]||x>p.r[2]||y<p.r[1]||y>p.r[3]||sol.some(q=>x>q[0]-5&&x<q[2]+5&&y>q[1]&&y<q[3]+3); const stuck=bad(N.x,N.y);
    if(stuck||!bad(N.x+dx*sp,N.y)) N.x+=dx*sp; if(stuck||!bad(N.x,N.y+dy*sp)) N.y+=dy*sp; N.x=Math.max(p.r[0],Math.min(p.r[2],N.x)); N.y=Math.max(p.r[1],Math.min(p.r[3],N.y));
    if(Math.abs(dx)>Math.abs(dy)*.6){ N.pose='side'; N.flip=dx<0; } else N.pose=dy<0?'back':'front'; }
  if(G.mode==='living') living(dt); if(G.mode==='town') town(dt); if(G.mode==='house') partyStep(dt); }
function living(dt){ const m=A.aunt,c=A.cat; if(G.cheese===0&&!G.crumb) G.crumb=true;
  if(G.ball&&!G.ball.done){ const o=G.ball; o.v+=260*dt; o.y+=o.v*dt; o.x-=14*dt; if(o.y>=88){ o.y=88; o.done=true; Snd.fx('crash'); G.shake=.4; c.walk={x:276,y:92,done(){ c.st='play'; }}; c.st='run'; m.busy=11; G.toast=['猫が どいた！',4]; } }
  if(c.walk) walk(c,dt,95);
  if(m.busy>0){ m.busy-=dt; const tx=246; if(Math.abs(m.x-tx)>2){ m.dir=Math.sign(tx-m.x); m.x+=m.dir*46*dt; m.moving=true; } else { m.moving=false; m.dir=1; if(m.busy<=0) m.dir=-1; } }
  else if(m.wait>0){ m.wait-=dt; m.moving=false; if(m.wait<=0) m.dir*=-1; } else { m.moving=true; m.x+=m.dir*30*dt; if(m.x>204&&m.dir>0||m.x<52&&m.dir<0) m.wait=1.3; }
  const look=!(m.busy>0); if(look&&N.plat==='floor'&&!inTable()&&!N.inv){ const d=(N.x-m.x)*m.dir; if(d>4&&d<66&&Math.abs(N.y-m.y)<8+d*.3) caught('aunt'); }
  if(c.st==='chase'){ const d=Math.hypot(N.x-c.x,N.y-c.y); c.flip=N.x>c.x; if(!inTable()||d>40){ c.x+=(N.x-c.x)/d*45*dt; c.y+=(N.y-c.y)/d*45*dt; } if(d<15&&!inTable()) caught('cat'); } }

// ---- 夜の広場 ----
const T={};
function startTown(){ G.mode='town'; Snd.tune('town'); G.blue=0; G.key=false; G.toast=null; G.glow=0; G.flags={ate:true}; Object.assign(A.hero,{x:30,y:122,back:false,arms:null,walk:null}); place(66,132);
  Object.assign(T,{ smells:[],time:0,lady:{x:180,y:162,dir:1,wait:0,busy:0,st:'walk'},guard:{x:150,y:114,dir:1,wait:0,st:'walk'},boss:{x:193,y:84,st:'guard'},old:{x:143,y:80},kid:{x:284,y:158} });
  try{ if(!(+G.cont>1)) localStorage.setItem('noppo-town','1'); }catch(e){} G.cont=Math.max(+G.cont||0,1);
  say([[HERO,'「女の子の 家は、あの','　路地の むこうなんだ。'],[HERO,'「でも 親分猫が いるし、','　夜まわりの おじさんも いる。'],[HERO,'「見つかったら 家に','　つれもどされちゃう……。'],[HERO,'「ここに かくれてるね。','　ノッポは 気をつけるんだよ。']],()=>{ G.toast=['星の 穴の 先は どこだろう',6]; }); }
function dropSmell(){ if(!G.blue){ if(G.flags.blue) G.toast=['ブルーチーズが ない',2.5]; return; } G.blue--; G.used++; Snd.fx('warp'); const near=Math.hypot(N.x-BOX.x,N.y-BOX.y)<36; T.smells.push({x:near?BOX.x:Math.round(N.x),y:near?BOX.y-6:Math.round(N.y),t:15,age:0,box:near}); if(near) G.toast=['空き箱に 入れた',2.5]; }
function talkTown(){ const b=T.boss.st==='box',g=T.guard.st==='gone';
  if(b&&g){ G.flags.end=1; T.smells=[]; return say([[HERO,'「あれ？ だれも いない……。','　いまなら 行けるかも！']],()=>{ const h=A.hero; h.walk={x:64,y:118,done(){ h.walk={x:158,y:112,done(){ h.walk={x:193,y:80,done(){
      say([[HERO,'「親分猫が 箱で ねてる。','　こんなこと あるんだね。'],[HERO,'「今夜は ほんとうに','　魔法に かかったみたいだ。'],[HERO,'「……ノッポ？ きみの ひげ、','　前から 白かったっけ？'],['','ノッポは しっぽを ふった。'],[HERO,'「そっか。じゃあ 行こう！']],()=>{ h.back=true; h.walk={x:193,y:68,done(){ fadeTo(()=>{ G.mode='black'; say([['','路地を ぬけると、','あかりの ともる 家が あった。']],()=>fadeTo(startHouse)); }); }}; }); }}; }}; }}; }); }
  if(!G.cheese&&!G.blue&&!T.smells.length){ G.cheese=3; Snd.fx('eat'); return say([[HERO,'「チーズの かけら、まだ','　ポケットに あったよ。'],['','チーズを もらった。']]); }
  say([b?[HERO,'「親分猫が ねちゃった！','　あとは 夜まわりの おじさんだ。']:g?[HERO,'「おじさん、行っちゃったね。','　あとは 親分猫だけだ。']:[HERO,'「どうしたら あの路地へ','　行けるんだろう。']]); }
function toward(o,x,y,sp){ const d=Math.hypot(x-o.x,y-o.y); if(d<=sp){ o.x=x; o.y=y; return true; } o.x+=(x-o.x)/d*sp; o.y+=(y-o.y)/d*sp; o.flip=x>o.x; return false; }
// 匂いの輪(半径SMELL)の中にいるか
const stinks=o=>T.smells.some(s=>s.age>.6&&Math.hypot(s.x-o.x,s.y-o.y)<SMELL);
function town(dt){ const {lady:l,guard:g,boss:c}=T; T.time+=dt;
  for(const s of T.smells){ s.age+=dt; if(!s.eating) s.t-=dt; } T.smells=T.smells.filter(s=>s.t>0);
  // 通りすがりの人
  if(l.st==='walk'&&!G.say&&stinks(l)){ const s=T.smells.find(s=>s.age>.6&&Math.hypot(s.x-l.x,s.y-l.y)<SMELL); l.st='leave'; l.dir=l.x<s.x?-1:1; say([['町の人','「うっ、くさい！ なんなの！'],['町の人','「もう 帰りましょ！']]); return; }
  if(l.st==='leave'){ l.moving=true; l.x+=l.dir*70*dt; if(l.x<-20||l.x>340) l.st='gone'; }
  // 子どもは はなれて、匂いが消えたら もどる
  { const k=T.kid; if(!k.away&&stinks(k)) k.away=true; if(k.away){ const back=!T.smells.some(s=>Math.hypot(s.x-284,s.y-158)<SMELL); k.dir=back?-1:1; if(toward(k,back?284:340,158,60*dt)&&back){ k.away=false; k.dir=0; } } }
  if(l.st!=='walk'); else if(l.wait>0){ l.wait-=dt; l.moving=false; if(l.wait<=0) l.dir*=-1; } else { l.moving=true; l.x+=l.dir*26*dt; if(l.x>268&&l.dir>0||l.x<96&&l.dir<0) l.wait=1.6; }
  if(l.st==='walk'&&N.plat==='floor'&&!N.inv){ const d=(N.x-l.x)*l.dir; if(d>4&&d<60&&Math.abs(N.y-l.y)<8+d*.3) return caught('lady'); }
  // 夜まわり: くさいと行ってしまう
  if(g.st==='walk'){ if(g.wait>0){ g.wait-=dt; g.moving=false; if(g.wait<=0) g.dir*=-1; } else { g.moving=true; g.x+=g.dir*22*dt; if(g.x>172&&g.dir>0||g.x<124&&g.dir<0) g.wait=1.5; }
    if(!G.say&&stinks(g)){ g.st='leave'; say([['夜まわり','「くさいっ！ なんだ これは！'],['夜まわり','「たまらん、川の ほうを','　見まわって こよう。']]); } }
  else if(g.st==='leave'){ g.dir=1; g.moving=true; if(!g.mid) g.mid=toward(g,280,108,60*dt); else if(toward(g,340,172,60*dt)) g.st='gone'; }
  // 親分猫: 近い匂いへ行く。食べ終わると次の匂いか、路地へもどる
  const sniff=()=>T.smells.filter(s=>s.age>.5&&Math.hypot(s.x-c.x,s.y-c.y)<SMELL+8).sort((p,q)=>Math.hypot(p.x-c.x,p.y-c.y)-Math.hypot(q.x-c.x,q.y-c.y))[0];
  if(c.st==='guard'||c.st==='back'){ const s=sniff(); if(s){ c.st='go'; c.to=s; Snd.fx('cat'); } else if(c.st==='back'&&toward(c,193,84,34*dt)) c.st='guard'; }
  else if(c.st==='go'){ if(!T.smells.includes(c.to)) c.st='back'; else if(toward(c,c.to.x,c.to.y+2,44*dt)){ if(c.to.box){ c.st='box'; T.smells=T.smells.filter(s=>s!==c.to); Snd.fx('key'); say([['','親分猫は 箱に すっぽり','おさまった。'],['','ゴロゴロ…… もう','出てくる 気は なさそうだ。']]); } else { c.st='eat'; c.k=5; c.to.eating=true; } } }
  else if(c.st==='eat'){ c.k-=dt; if(c.k>1.2&&T.smells.some(s=>s.box)) c.k=1.2; if(c.k<=0){ T.smells=T.smells.filter(s=>s!==c.to); c.st='back'; } }
  if((c.st==='guard'||c.st==='back')&&N.plat==='floor'&&!N.inv&&Math.hypot(N.x-c.x,(N.y-c.y)*1.3)<30) caught('boss'); }
const GUARD={hair:GY,style:'slick',beard:1,top:[P.blue[0],P.blue[1],P.blue[2]],bottom:[P.stone[0],P.stone[0]],coat:1,bw:8,hat:[P.blue[0],P.blue[1],P.gold[2]]},LADY={hair:OR,style:'bun',dress:1,top:[P.green[1],P.green[2],P.green[3]],bottom:[P.ink],trim:P.snow[3]},OLD={hair:GY,style:'messy',back:1,top:[P.wood[1],P.wood[2],P.wood[3]],bottom:[P.stone[0],P.stone[1]],bw:8,hat:[P.stone[0],P.stone[1],P.stone[2]]},KID={kid:1,hair:BK,style:'messy',top:[P.red[1],P.red[2],P.red[3]],bottom:[P.blue[0],P.blue[1]],hat:[P.red[1],P.red[3],P.snow[4]]};
function townActors(b,t,add){ const man=(o,look,bob)=>add(o.y,()=>{ shadow(b,Math.round(o.x),Math.round(o.y),9); put(b,look,Math.round(o.x),Math.round(o.y)-(bob&&Math.sin(t*9)>0?1:0),o.dir>0); }),h=A.hero,l=T.lady,g=T.guard,c=T.boss;
  man(h,{...CAST.hero,back:h.back},!!h.walk); add(146,()=>{ crate(b,12,122,20,18); crate(b,34,128,20,18); });
  man(T.old,OLD); man(T.kid,KID,T.kid.away); if(l.st!=='gone') man(l,{...LADY,arms:G.say&&G.scream>0?'up':null},l.moving&&!G.say); if(g.st!=='gone'){ man(g,GUARD,g.moving&&!G.say); add(g.y+.1,()=>{ const x=Math.round(g.x)+(g.dir>0?11:-13),y=Math.round(g.y); b.box(x-1,y-15,5,7,P.gold[3],P.ink2); b.set(x+1,y-12,P.gold[4]); }); }
  add(112,()=>lamp(b,108,112)); add(122,()=>lamp(b,300,122)); add(130,()=>b.blit(townTree(Math.floor(t*1.2)%2),0,0));
  add(BOX.y,()=>giftBox(b,BOX.x,BOX.y,c.st==='box',t));
  if(c.st!=='box') add(c.y,()=>{ const x=Math.round(c.x),y=Math.round(c.y),mv=c.st==='go'||c.st==='back'; shadow(b,x,y,17); b.blit(bossCat(),x-22,y-34+(c.st==='eat'?(Math.sin(t*8)>0?1:0):mv&&Math.sin(t*14)>0?-2:0),!!c.flip&&mv); });
  if(!G.blue) add(-90,()=>b.blit(cheese(2),132,13)); }
function townOver(b,t){ glow(b,232,25,18,16,'#ffc766',.5); b.rect(231,20,3,11,P.gold[3]); b.rect(227,24,11,3,P.gold[3]); b.rect(229,22,7,7,P.gold[3]); b.rect(231,23,3,4,P.gold[4]); for(const [x,y] of [[108,112],[300,122]]) b.rect(x-2,y-52,6,8,P.gold[4]); if(T.lady.st==='walk') hearSight(b,T.lady); for(const s of T.smells) smellFx(b,s,t); if(T.guard.st!=='gone') glow(b,T.guard.x+(T.guard.dir>0?12:-12),T.guard.y-12,20,16,'#ffb84d',.35);
  for(let i=0;i<50;i++) b.rect((rnd(i+31)*330+Math.sin(t*.8+i)*5),(rnd(i+7)*180+t*(9+rnd(i)*9))%180,i%6?1:2,i%6?1:2,P.snow[4]); }

// ---- 描く ----
const scr=new Buf();
function drawNoppo(b){ const st=N.move&&Math.sin(G.t*18)>0,p=N.pose==='side'&&st?'side2':N.pose,y=Math.round(N.y),x=Math.round(N.x); if(N.inv>0&&N.inv%.2>.1&&!G.say) return; const side=N.pose==='side',top=side?y-12:y-15-(st?1:0);
  const soft=G.mode==='house'&&N.soft>0&&!(N.soft<1.6&&N.soft%.3>.15); if(soft&&!inTable()){ const q=new Buf(24,20); noppo(q,2,2,p,N.flip); b.blit(flatten(q,side?15:18),x-14,y-(side?14:17)); return; }
  if(inTable()){ const q=new Buf(24,20); noppo(q,2,2,p,N.flip); for(let j=0;j<20;j++) for(let i=0;i<24;i++) if((i+j)&1) q.d[(j*24+i)*4+3]=0; b.blit(q,x-10,top-2); }
  else noppo(b,x-(side?10:8),top,p,N.flip); if(G.key) key(b,x+(side?(N.flip?-12:12):0),y-(side?4:3)); }
const shadow=(b,x,y,w)=>{ for(let i=-w;i<=w;i++) for(let j=-1;j<=1;j++) if(Math.abs(i)<w-Math.abs(j)*2) b.set(x+i,y+j,P.wood[0]); };
function hearSight(b,m){ if(m.busy>0||G.say) return; for(let d=8;d<66;d++) for(let j=-Math.floor(8+d*.3);j<=8+d*.3;j++){ const x=Math.round(m.x+m.dir*d),y=Math.round(m.y+j); if(y>68&&bay(x,y)<.26-(d/66)*.16) b.set(x,y,P.gold[3]); } }
function hud(b){ const c=cheese(0); b.rect(4,3,43,20,P.ink); b.rect(5,4,41,18,P.gold[1]); b.rect(6,5,39,16,'#1d1a3a'); b.blit(c,7,5); small(String(G.cheese),32,6.25,P.snow[4]);
  if(G.mode==='town'&&G.flags.blue){ b.rect(49,3,43,20,P.ink); b.rect(50,4,41,18,P.blue[3]); b.rect(51,5,39,16,'#1d1a3a'); b.blit(cheese(2),52,5); small(String(G.blue),77,6.25,P.snow[4]); }
  if(G.mode==='house'&&G.flags.cam){ b.rect(49,3,43,20,P.ink); b.rect(50,4,41,18,P.red[4]); b.rect(51,5,39,16,'#1d1a3a'); b.blit(cheese(1),52,5); small(String(G.cam),77,6.25,P.snow[4]); }
  // 力を使うたびに短くなる ろうそく（説明はしない）
  const h=Math.max(3,14-G.used); b.rect(301,3,15,24,P.ink); b.rect(302,4,13,22,P.gold[1]); b.rect(303,5,11,20,'#1d1a3a'); b.rect(306,24-h,5,h,P.snow[3]); b.rect(309,24-h,2,h,P.snow[1]); b.rect(308,22-h,1,2,P.ink); b.rect(307,19-h+(Math.sin(G.t*8)>0?1:0),3,3,P.gold[3]); }
function label(b,s,y){ s=tr(s); const w=Math.round(tw(s))+12,x=Math.round(160-w/2); b.rect(x,y,w,17,P.ink); b.rect(x+1,y+1,w-2,15,P.gold[1]); b.rect(x+2,y+2,w-4,13,'#1d1a3a'); small(s,160,y+1.75,P.snow[4],1); }
function dialog(b){ const s=G.say,[who,...ls]=page(s.list[s.i]); frame(b,40,137,240,40); if(who){ const w=Math.round(tw(who))+10; b.rect(47,124,w,17,P.ink); b.rect(48,125,w-2,15,P.gold[2]); b.rect(49,126,w-4,13,P.red[1]); small(who,51.5,125.75,P.snow[4]); }
  let n=Math.floor(s.n); ls.forEach((l,i)=>{ small(l.slice(0,Math.max(0,n)),50,142.25+i*15,P.snow[4]); n-=l.length; }); if(n>=0&&G.t%1<.6) b.poly([[267,168],[273,168],[270,172]],P.gold[3]); }
function draw(){ const b=scr,t=G.t; TX.length=0; furOf(G.mode==='house'&&!!HS.fin||G.mode==='magic');
  if(G.mode==='title'){ if(!G.tb||t-G.tt>.08||t<G.tt){ G.tb=sceneTitle(t+1.2); G.tt=t; } b.copy(G.tb); const s=G.woke?(G.cont?['◀ はじめから ▶','◀ 街から ▶','◀ パーティから ▶','◀ さいごの 夜から ▶'][+G.pick||0]:'はじめる'):'ボタンを おしてね'; small(tr(s),160,162,'#f6ead0',1,'#16182f'); }
  else if(G.mode==='black'){ b.rect(0,0,W,H,P.ink); if(G.say) dialog(b); }
  else if(G.mode==='end') drawEnd(b,t);
  else if(G.mode==='magic') drawMagic(b,t);
  else if(G.mode==='baby') drawBaby(b,t);
  else { const m=G.mode; Bg[m]??={room:bgRoom,living:bgLiving,town:bgTown,house:bgHouse}[m](); Lm[m]??={room:LIGHT_ROOM,living:LIGHT_LIVING,town:LIGHT_TOWN,house:LIGHT_HOUSE}[m](); b.copy(Bg[m]); const L=[]; const add=(y,f)=>L.push([y,f]);
    if(m==='room'){ for(let i=0;i<16;i++){ const x=Math.round(109+rnd(i)*38),y=Math.round(12+(rnd(i+5)*36+t*(4+i%3))%36); if(x!==127&&x!==128&&y!==29&&y!==30&&x<147) b.set(x,y,P.snow[4]); }
      const h=A.hero; if(G.flags.open){ b.rect(214,12,32,60,P.gold[3]); b.rect(214,12,7,60,P.wood[3]); b.rect(220,12,1,60,P.wood[1]); }
      add(h.y,()=>{ shadow(b,Math.round(h.x),Math.round(h.y),9); put(b,{...CAST.hero,arms:h.arms,back:h.back},Math.round(h.x),Math.round(h.y)-(h.walk&&Math.sin(t*12)>0?1:0),!!h.arms); if(h.arms) b.blit(cheese(0),162,88); });
      if(G.keyAt) add(h.y+1,()=>key(b,...G.keyAt)); }
    else if(m==='town') townActors(b,t,add);
    else if(m==='house') houseActors(b,t,add);
    else { fire(b,t); const u=A.uncle,c=A.cat,q=A.cousin,a=A.aunt; if(!G.flags.got){ const w=Math.round(Math.sin(t*20)*(G.shake>0?2:0)); b.rect(185+w,15,1,6-0,P.red[4]); const k=new Buf(18,10); key(k,8,5); for(let j=0;j<10;j++) for(let i=0;i<18;i++) if(k.has(i,j)){ const n=(j*18+i)*4; b.set(180+j+w,20+i-6+4,'#'+[0,1,2].map(e=>k.d[n+e].toString(16).padStart(2,'0')).join('')); } }
      if(!G.ball) { b.rect(253,14,9,10,P.ink2); b.ell(257,19,3,4,P.gold[3]); b.rect(255,16,2,3,P.gold[4]); b.rect(254,22,7,1,P.gold[1]); b.rect(256,13,3,2,P.red[3]); } else add(G.ball.y,()=>{ b.ell(G.ball.x,G.ball.y-4,4,4,P.ink2); b.ell(G.ball.x,G.ball.y-4,3,3,P.gold[3]); b.set(G.ball.x-1,G.ball.y-6,P.gold[4]); });
      add(u.y,()=>{ shadow(b,u.x,u.y,20); uncle(b,u.x,u.y); }); add(q.y,()=>{ shadow(b,q.x,q.y,9); put(b,CAST.cousin,q.x,q.y); }); add(q.y+4,()=>train(b,q.x-30,q.y+3,t));
      add(a.y,()=>{ shadow(b,Math.round(a.x),a.y,10); put(b,{...CAST.aunt,arms:G.scream>0?'up':null,shout:G.scream>0,back:a.busy>0&&!a.moving},Math.round(a.x),a.y-(a.moving&&!G.say&&Math.sin(t*9)>0?1:0),a.dir>0); });
      add(c.y,()=>{ if(c.st==='sleep'){ shadow(b,c.x,c.y,18); b.blit(catSleep(t),c.x-22,c.y-24); if(t%3<2) text(b,'z',c.x-26,c.y-40-Math.floor(t*4%4),P.snow[4]); } else { shadow(b,Math.round(c.x),Math.round(c.y),17); b.blit(cat(),Math.round(c.x)-22,Math.round(c.y)-34-((c.walk||c.st==='chase')&&Math.sin(t*16)>0?2:0),c.walk||c.flip); } });
      add(TABLE.y-6,()=>{ if(G.crumb) b.blit(cheese(0),64,108); table(b,TABLE.x,TABLE.y); if(inTable()) drawNoppo(b); }); }
    if(!inTable()) add(N.y+(N.plat!=='floor'?-99:0),()=>{ if(N.plat==='floor'&&!N.hop) shadow(b,Math.round(N.x),Math.round(N.y),6); drawNoppo(b); });
    L.sort((p,q)=>p[0]-q[0]).forEach(e=>e[1]()); b.shade(m==='town'||m==='house'?b.lift(Lm[m],N.x,N.y-7):Lm[m]);
    if(m==='living') hearSight(b,A.aunt); else if(m==='town') townOver(b,t); else if(m==='house') houseOver(b,t); else { b.poly([[292,62],[302,62],[306,71],[288,71]],P.gold[4]); b.rect(214,72,32,1,P.gold[4]); }
    if(G.flags.ate&&G.cheese&&!(m==='house'&&HS.fin)) for(const h of SC[m].holes){ mark(b,h.mark,h.x,h.y-19,Math.sin(t*4)>-.3?P.gold[4]:P.gold[2]); }
    if(G.glow>0) for(let i=0;i<26;i++){ const a=i*2.4+t*3,r=6+((t*22+i*7)%22); b.rect(N.x+Math.cos(a)*r,N.y-8+Math.sin(a)*r*.7,i%4?1:2,i%4?1:2,i&1?P.gold[4]:P.gold[3]); }
    if(G.flags.ate) hud(b); if(G.say) dialog(b); else { const a=action(); if(a) label(b,(G.touch?'A':'Z')+'：'+a.label,160); if(G.toast) label(b,G.toast[0],a?141:160); } }
  if(G.fade>0) for(let y=0;y<H;y++) for(let x=0;x<W;x++) if(bay(x,y)<G.fade) b.set(x,y,P.ink); }
