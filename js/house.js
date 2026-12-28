// 女の子の家: 背景・犬・蓄音機・やわらかくなる力
SC.house={ plats:{ floor:{r:[12,68,308,172],solid:[[226,60,310,70],[150,60,202,70],[14,100,54,126],[284,136,306,152]]}, side:{r:[155,30,197,30],drop:[178,84]}, cab:{r:[234,26,292,26],drop:[242,86]} },
  holes:[{x:138,y:62,plat:'floor',to:1,mark:'moon'},{x:160,y:30,plat:'side',to:0,mark:'moon'}], exits:[] };
TB.house={x:98,y:136,w:98};
const HS={};
const GIRL='女の子',DAD='お父さん',GRAN='おばあさん',PAL='友だち';
const PATH=[[84,98],[212,98],[212,158],[84,158]];
const DADL={hair:BR,style:'slick',beard:1,top:[P.green[0],P.green[1],P.green[2]],bottom:[P.stone[0],P.stone[1]],coat:1,bw:8},GRANL={hair:GY,style:'bun',dress:1,top:[P.blue[0],P.blue[1],P.blue[2]],bottom:[P.ink],glass:1,bw:8},
  PAL1={kid:1,hair:OR,style:'long',dress:1,top:[P.green[2],P.green[3],P.green[4]],bottom:[P.wood[1]],trim:P.snow[4]},PAL2={kid:1,hair:BK,style:'messy',top:[P.gold[0],P.gold[1],P.gold[2]],bottom:[P.blue[0],P.blue[1]]};

function bgHouse(){ const b=new Buf(),wl=['#a06a44','#c08c58','#d3a56e'];
  for(let y=0;y<62;y++) for(let x=0;x<W;x++){ const s=(x>>3)&1; b.set(x,y,s?wl[1]:wl[2]); if(!s&&y%16>5&&y%16<11&&Math.abs((x&7)-3.5)+Math.abs(y%16-8)<3) b.set(x,y,P.red[4]); }
  for(let x=0;x<W;x++){ b.rect(x,46,1,16,x%16===0?P.wood[1]:P.wood[2]); b.set(x,46,P.wood[5]); b.set(x,47,P.wood[3]); b.rect(x,58,1,4,P.wood[1]); b.set(x,58,P.wood[4]); } b.rect(0,0,W,3,P.wood[1]); b.rect(0,3,W,1,P.wood[4]);
  planks(b,0,62,W,118,P.wood); b.rect(0,62,W,2,P.wood[0]);
  // 玄関の扉とリース
  b.rect(20,6,38,57,P.wood[0]); b.rect(22,8,34,55,P.green[1]); b.rect(22,8,2,55,P.green[3]); b.box(27,12,24,22,P.green[2],P.green[0]); b.box(27,38,24,20,P.green[2],P.green[0]); b.rect(51,35,3,4,P.gold[3]); b.ell(39,23,8,8,P.green[3]); b.ell(39,23,4,4,P.green[2]); for(const [x,y] of [[33,20],[44,18],[45,27],[34,28]]) b.rect(x,y,2,2,P.red[4]); b.rect(36,30,6,3,P.red[3]); b.rect(18,63,42,5,P.red[2]); b.rect(18,63,42,1,P.gold[2]);
  hole(b,72,62);
  // 窓（男の子は動く絵のほうで描く）
  b.rect(84,6,42,36,P.wood[1]); b.rect(85,7,40,34,P.wood[4]); for(let y=9;y<39;y++) for(let x=87;x<123;x++) b.ramp(x,y,['#1f2b58','#2f4680','#5272a6'],(y-9)/30); b.rect(82,40,46,3,P.snow[3]); b.rect(82,43,46,1,P.wood[1]);
  hole(b,138,62,'moon');
  // 旗のかざり
  for(let i=0;i<7;i++){ const x=170+i*8,y=6+Math.round(Math.sin(i/6*Math.PI)*4); b.rect(x,y,8,1,P.wood[0]); b.poly([[x+1,y+1],[x+7,y+1],[x+4,y+7]],[P.red[3],P.snow[4],P.green[3],P.blue[2]][i%4]); }
  // 低い棚（カマンベールの皿）
  b.box(150,30,54,37,P.wood[2],P.ink2); b.rect(148,29,58,3,P.wood[5]); for(const x of [153,179]){ b.box(x,36,22,26,P.wood[3],P.wood[1]); b.rect(x+2,38,18,1,P.wood[4]); } b.rect(172,47,2,4,P.gold[3]); b.rect(180,47,2,4,P.gold[3]); hole(b,160,30,'moon'); b.ell(188,28,10,2,P.snow[3]);
  // 背の高い飾り棚。脚の下が ほそい すきま
  b.box(226,26,80,35,P.wood[2],P.ink2); b.rect(224,24,84,3,P.wood[5]); b.rect(224,26,84,1,P.wood[1]);
  for(const x of [230,268]){ b.box(x,30,34,28,P.blue[0],P.wood[4]); b.rect(x+1,43,32,2,P.wood[4]); for(let i=0;i<4;i++){ b.ell(x+6+i*7,39,2.5,3,i&1?P.gold[3]:P.snow[3]); b.rect(x+4+i*7,49+(i&1),4,8-(i&1),[P.red[3],P.snow[2],P.green[3],P.gold[2]][i]); } b.line(x+4,56,x+20,32,P.blue[1]); }
  b.rect(227,61,78,5,P.ink); b.rect(227,61,78,1,P.wood[1]); for(const x of [227,264,301]) b.rect(x,61,4,6,P.wood[3]);
  // まるいじゅうたん
  b.ell(147,132,86,32,P.ink2); b.ell(147,131,85,31,P.red[2]); b.ell(147,131,80,28,P.gold[1]); b.ell(147,131,78,27,P.red[3]); b.ell(147,131,58,18,P.gold[1]); b.ell(147,131,56,17,P.green[2]);
  // ツリーと、かべぎわの贈り物
  tree(b,296,84,146,0,21); b.box(288,144,17,9,P.wood[2],P.ink2); for(const [x,y,c] of [[268,146,P.blue[2]],[274,154,P.red[3]]]){ b.box(x,y,13,10,c,P.ink2); b.rect(x+5,y+1,2,8,P.gold[3]); }
  return b; }
const LIGHT_HOUSE=()=>lightMap([.66,.58,.66],[[148,104,130,84,[1.16,1.04,.86]],[180,20,70,40,[1.08,.98,.86]],[266,30,60,44,[1.1,1,.86]],[296,112,50,56,[1.12,1.04,.88]],[34,116,50,44,[1.04,.94,.84]],[40,30,40,46,[.95,.88,.84]],[105,30,34,40,[.92,.98,1.16]]]);

function partyTable(b,x,y,t){ const w=98; for(const i of [5,w-9]) b.rect(x+i,y-14,4,16,P.wood[1]); b.box(x,y-34,w,22,P.snow[3],P.ink2); b.rect(x+1,y-18,w-2,5,P.snow[2]); for(let i=0;i<w-2;i++) if((i>>2)&1) b.rect(x+1+i,y-15,1,2,P.gold[2]); b.rect(x+1,y-34,w-2,1,P.snow[4]);
  // ケーキ
  const c=x+49; b.ell(c,y-25,17,5,P.snow[1]); b.ell(c,y-26,16,4,P.snow[4]); b.rect(c-13,y-35,27,9,'#f7d9c8'); b.ell(c,y-26,13,3,'#e5b7a6'); b.ell(c,y-35,13,3,P.snow[4]); for(let i=0;i<7;i++) b.rect(c-12+i*4,y-34,2,2+(i%3),P.snow[4]); for(let i=0;i<5;i++){ b.rect(c-9+i*4,y-37,2,2,P.red[3]); b.rect(c-8+i*4,y-43,1,6,i&1?P.blue[3]:P.red[4]); b.rect(c-8+i*4,y-45+(Math.sin(t*7+i*2)>0?0:1),1,2,P.gold[4]); }
  for(const [i,q] of [[13,P.wood[4]],[84,P.green[3]]]){ b.ell(x+i,y-26,9,4,P.snow[4]); b.ell(x+i,y-26,8,3,P.snow[1]); b.ell(x+i,y-28,5,3,q); } b.rect(x+26,y-31,3,6,P.red[3]); b.rect(x+70,y-31,3,6,P.gold[2]); }
function dogSprite(step){ const b=new Buf(48,26),A='#5a2b22',B='#8f4a2c',C='#bd7440';
  b.ell(26,13,16,5,B); b.rect(14,9,24,2,C); b.ell(27,16,13,2,A); const s=step?1:0; for(const [x,o] of [[14,s],[18,-s],[34,-s],[38,s]]) b.rect(x+o,17,3,5,x%4?A:B),b.rect(x+o-1,21,4,1,C);
  b.line(41,11,46,4,B,2); b.ell(10,9,6,5,B); b.ell(4,11,5,2.6,C); b.rect(0,9,2,2,P.ink); b.ell(13,12,3,6,A); b.rect(7,7,2,2,P.ink); b.set(7,7,P.snow[4]); b.rect(14,15,2,3,P.red[3]); b.rect(15,8,2,8,P.red[3]); b.rect(15,16,2,2,P.gold[3]); return b.outline(P.ink); }
function gramophone(b,t){ const on=HS.music; b.box(255,16,25,9,P.wood[3],P.ink2); b.rect(256,17,23,1,P.wood[5]); b.ell(265,15,8,2,P.ink); b.rect(264,14,3,1,P.red[4]); if(on) b.set(265+Math.round(Math.cos(t*5)*6),15+Math.round(Math.sin(t*5)),P.stone[4]);
  b.line(273,16,277,11,P.gold[2],2); b.poly([[275,12],[279,12],[296,5],[284,2]],P.gold[1]); b.ell(290,7,6,6,P.gold[1]); b.ell(291,7,5,5,P.gold[3]); b.ell(292,8,2.5,3,P.gold[0]);
  b.line(on?267:271,on?14:11,274,11,P.stone[4]); if(HS.crank){ const a=on?t*2:0; b.line(255,20,250,20+Math.round(Math.sin(a)*2),P.stone[3]); b.rect(248,19+Math.round(Math.sin(a)*2),2,4,P.red[3]); } }
// やわらかい ノッポ: 足もとを そろえて ぺたんこに のばす
function flatten(q,feet){ const o=new Buf(32,20),wob=Math.sin(G.t*9)*.06; for(let j=0;j<20;j++) for(let i=0;i<32;i++){ const u=Math.round(12+(i-16)/(1.32-wob)),v=Math.round(feet-(feet-j)/(.48+wob)); if(q.has(u,v)){ const k=(v*24+u)*4,m=(j*32+i)*4; for(let n=0;n<4;n++) o.d[m+n]=q.d[k+n]; } } return o; }

function startHouse(){ G.mode='house'; G.blue=0; G.cam=0; G.key=false; G.toast=null; G.glow=0; G.crumb=false; G.flags={ate:true}; N.soft=0; Object.assign(A.hero,{x:39,y:66,back:false,arms:null,walk:null}); place(72,72);
  Object.assign(HS,{fin:0,music:true,crank:true,open:false,inn:false,dad:{x:216,y:92,st:'',walk:null},girl:{x:112,y:93,walk:null},dog:{x:212,y:158,dir:-1,i:3,wait:0,busy:0}});
  G.cont=Math.max(+G.cont||0,2); try{ if(!(+G.cont>2)) localStorage.setItem('noppo-town','2'); }catch(e){} Snd.tune(true); N.inv=1;
  say([[HERO,'「コン、コン。……ごめんください！'],['','中は 音楽が 大きくて、','だれも 気づかない。'],[HERO,'「どうしよう。せっかく','　ここまで 来たのに……。'],['','ノッポは かべの 穴から','そっと もぐりこんだ。']]); }
function goSoft(){ if(N.soft>0) return; if(!G.cam){ if(G.flags.cam) G.toast=['カマンベールが ない',2.5]; return; } G.cam--; G.used++; G.toast=null; N.soft=9; G.glow=.7; Snd.fx('warp'); }
// 台の上でできること（穴や とびおりる より先に見る）
function houseTop(){ const p=N.plat;
  if(p==='side'&&!G.cam&&near(188,30,10)) return {label:'ひろう',run(){ const f=G.flags.cam; G.cam=3; G.flags.cam=true; Snd.fx('warp'); G.glow=1.4; say(f?[['','カマンベールを 手に入れた。']]:[['','カマンベールを 手に入れた。'],['','ノッポの からだが、チーズの','ように やわらかくなる。'],['','やわらかい あいだは','ほそい すきまを 通れる。']],()=>{ G.toast=[(G.touch?'B':'X')+'：うすくなる',7]; }); }};
  // 蓄音機の棚: 左端だけが とびおりる。あとは すきまなく ハンドルか 針
  if(p==='cab'&&HS.crank&&N.x>=242&&N.x<260) return {label:'ハンドルを はずす',run(){ HS.crank=false; Snd.fx('crash'); G.shake=.2; say([['','ハンドルは 棚の うらへ','ころがっていった。']]); }};
  if(p==='cab'&&HS.music&&N.x>=(HS.crank?260:242)) return {label:'はりを どかす',run(){ HS.music=false; Snd.tune(false); Snd.fx('crash'); say([['','キュルッ…… 音楽が 止まった。'],[DAD,'「おや、どうしたんだ？']],()=>{ HS.dad.st='go'; HS.dad.walk={x:258,y:88,done:dadArrives}; }); }};
  return null; }
function dadArrives(){ const d=HS.dad; if(HS.crank){ d.st=''; HS.music=true; Snd.tune(true); return say([[DAD,'「なんだ、針が ずれたのか。'],[DAD,'「ハンドルを 回せば……','　ほら、元どおりだ。']],()=>{ d.walk={x:216,y:92}; }); }
  // 静かになって、ノックが聞こえる
  G.flags.end=1; const h=A.hero,g=HS.girl; N.soft=0; say([[DAD,'「あれ？ 回す ハンドルが ないぞ。'],['','部屋が しんと しずかに なった。'],['','コン、コン……。'],[GIRL,'「いま、ノックの 音が した！']],()=>{ Snd.fx('door'); g.walk={x:62,y:80,done(){ HS.open=true; HS.inn=true; Snd.fx('door'); G.glow=0; say([[GIRL,'「……来て くれたのね！']],()=>{ g.walk={x:98,y:90}; h.walk={x:66,y:88,done(){
    say([[HERO,'「お、おたんじょうび','　おめでとう！'],[HERO,'「おそくなって ごめん。','　プレゼントも なくて……。'],[GIRL,'「ううん。来てくれたのが','　いちばん うれしい！'],[HERO,'「ノッポが いっしょに','　来てくれたんだ。……あれ？'],['','ノッポは 棚の 上から','ふたりを 見ていた。'],['','むねの おくが あたたかい。','すこしだけ、ねむたい。']],()=>fadeTo(startFinale)); }}; }); }}; }); }
function houseFloor(){ const T1=(k,L)=>()=>{ const i=G.flags[k]=(G.flags[k]||0); G.flags[k]++; say([L[i%L.length]]); };
  if(G.crumb&&near(148,122,14)) return {label:'ひろう',run(){ G.crumb=false; G.cheese+=3; Snd.fx('eat'); say([['','チーズの かけらを 見つけた。']]); }};
  if(N.x>228&&N.x<304&&N.y<82) return N.soft>0?{label:'すきまを くぐる',run(){ Snd.fx('hop'); fadeTo(()=>{ place(238,26,'cab'); N.soft=0; const f=G.flags.slit; G.flags.slit=true; if(!f) say([['','棚の うらを よじのぼって、','てっぺんに 出た。']]); }); }}:{label:'しらべる',run(){ say([['','棚の 下に ほそい すきまが ある。'],['','いまの からだでは 入れない。']]); }};
  if(near(104,70,16)) return {label:'はなす',run:T1('w',[[HERO,'「ノッポ！ 中に 入れたんだね。','　ぼくは ここで まってるよ。'],[HERO,'「音楽が 止まれば、ノックが','　聞こえると 思うんだけど……。']])};
  const d=HS.dad,g=HS.girl; if(near(g.x,g.y,20)) return {label:'ききみみ',run:T1('g',[[GIRL,'「あの子、来て くれるかな……。'],[GIRL,'「いっしょに ケーキを','　食べたかったのに。']])};
  if(!d.walk&&near(d.x,d.y,24)) return {label:'ききみみ',run:T1('d',[[DAD,'「うちの 蓄音機は いい音だろう。','　棚の 上が とくとう席さ。'],[DAD,'「音が 止まっても、横の','　ハンドルを 回せば また 鳴る。']])};
  if(near(36,126,30)) return {label:'ききみみ',run:T1('r',[[GRAN,'「指輪が 飾り棚の 下に 入って、','　もう とれないのよ。'],[GRAN,'「あの犬は 食いしんぼうで、','　テーブルの まわりを 回るの。']])};
  if(near(242,136,20)||near(262,142,18)) return {label:'ききみみ',run:T1('p',[[PAL,'「カマンベールって とろとろ！','　どこにでも 入っていきそう。'],[PAL,'「音楽が 大きくて、','　なにも 聞こえないね！']])};
  return null; }
function partyStep(dt){ if(HS.fin) return; if(G.cheese===0&&!G.crumb) G.crumb=true; if(N.soft>0) N.soft=Math.max(0,N.soft-dt);
  const d=HS.dad,o=HS.dog; if(d.walk) walk(d,dt,46); if(G.say) return;
  if(o.wait>0) o.wait-=dt; else { const p=PATH[o.i]; if(Math.abs(p[0]-o.x)>2) o.dir=Math.sign(p[0]-o.x); if(toward(o,p[0],p[1],34*dt)){ o.i=(o.i+1)%4; o.wait=.7; } }
  if(N.plat==='floor'&&!inTable()&&!N.inv){ const q=(N.x-o.x)*o.dir; if(q>4&&q<60&&Math.abs(N.y-o.y)<8+q*.3) caught('dog'); } }
function houseEnd(dt){ if(HS.girl.walk) walk(HS.girl,dt,48); if(HS.dad.walk) walk(HS.dad,dt,46); const o=HS.dog,x=o.x; o.wait=0; if(toward(o,176,158,110*dt)) o.wait=1; if(o.x!==x) o.dir=Math.sign(o.x-x); N.move=false; N.pose='front'; }
function houseBack(){ place(72,72); N.soft=0; N.inv=2.5; Object.assign(HS.dog,{x:212,y:158,i:3,dir:-1,wait:.5}); }

function houseActors(b,t,add){ const {dad:d,girl:g,dog:o}=HS,h=A.hero;
  const man=(x,y,look,bob,flip)=>add(y,()=>{ shadow(b,Math.round(x),Math.round(y),9); put(b,look,Math.round(x),Math.round(y)-(bob?1:0),flip); }),dance=HS.music&&!G.flags.end;
  add(-200,()=>{ for(let i=0;i<18;i++){ const x=Math.round(87+rnd(i)*36),y=Math.round(9+(rnd(i+5)*30+t*(4+i%3))%30); if(x<123) b.set(x,y,P.snow[4]); }
    if(!HS.inn){ const s=person(CAST.hero),up=Math.sin(t*2.2)>.75?1:0; for(let j=0;j<56;j++) for(let i=0;i<40;i++) if(s.has(i,j)){ const x=114-20+i,y=45-52+j-up; if(x>=106&&x<123&&y>=9&&y<39){ const k=(j*40+i)*4,m=(y*W+x)*4; for(let n=0;n<4;n++) b.d[m+n]=s.d[k+n]; } } }
    b.rect(104,8,2,32,P.wood[4]); if(HS.open){ b.rect(22,8,34,55,P.night); for(let y=8;y<63;y++) for(let x=26;x<56;x++) b.ramp(x,y,['#1f2b58','#2f4680','#7e97c2'],(y-8)/55); for(let i=0;i<14;i++) b.set(26+rnd(i)*29,8+(rnd(i+3)*54+t*9)%54,P.snow[4]); b.rect(22,8,5,55,P.green[1]); b.rect(26,8,1,55,P.green[3]); }
    gramophone(b,t); if(!G.cam) b.blit(cheese(1),179,16); });
  if(HS.inn) man(h.x,h.y,CAST.hero,h.walk&&Math.sin(t*12)>0); man(g.x,g.y,{...CAST.girl,back:!!(g.walk&&!HS.open)},g.walk&&Math.sin(t*12)>0,HS.inn);
  man(d.x,d.y,{...DADL,back:HS.dad.st==='go'&&!d.walk},d.walk&&Math.sin(t*9)>0,true);
  man(242,136,PAL1,dance&&Math.sin(t*5)>0); man(264,142,{...PAL2,arms:dance&&Math.sin(t*2.5)>0?'up':null},dance&&Math.sin(t*5)<0,true);
  add(126,()=>{ shadow(b,36,126,20); chair(b,36,126); const u=person(GRANL); b.blit(u,16,76); b.box(24,104,24,18,P.red[2],P.ink2); for(let i=0;i<4;i++) b.rect(25+i*6,105,2,16,P.gold[1]); });
  add(o.y,()=>{ const x=Math.round(o.x),y=Math.round(o.y),mv=o.wait<=0&&!G.say&&!HS.fin; shadow(b,x,y,18); b.blit(dogSprite(mv&&Math.sin(t*14)>0),x-24,y-22,o.dir>0); });
  add(TB.house.y-6,()=>{ if(G.crumb) b.blit(cheese(0),138,112); partyTable(b,98,136,t); if(inTable()) drawNoppo(b); }); }
function houseOver(b,t){ if(!G.flags.end&&!HS.fin) hearSight(b,HS.dog); glow(b,147,92,26,16,'#ffd27a',.35); glow(b,296,86,12,12,'#ffc766',.5);
  if(HS.music) for(let i=0;i<4;i++){ const k=(t*.45+i/4)%1,x=Math.round(288-k*46+Math.sin(t*3+i)*3),y=Math.round(9+k*22-Math.sin(k*3)*10),c=k>.8?P.gold[1]:P.gold[4]; b.rect(x,y,2,2,c); b.rect(x+2,y-4,1,6,c); if(i&1) b.rect(x+3,y-4,2,1,c); } }
