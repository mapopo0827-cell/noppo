// 結末: 最後の力 → 数年後、赤ちゃんの目から見たクリスマスの夜
const MG={}; const PAPA='パパ',MAMA='ママ';
const later=(d,fn)=>{ MG.d=d; MG.fn=fn; };
function finStep(dt,hit){ if(MG.fn&&(MG.d-=dt)<=0){ const f=MG.fn; MG.fn=null; f(); return; }
  if(G.mode==='baby'&&MG.ask&&hit){ MG.ask=false; MG.reach=G.t; Snd.fx('ok'); later(2.6,babyLaugh); } }
// 力を使い切ったノッポは 毛も ひげも 白くなる
const FUR0={d:NP.d,g:NP.g,s:NP.s,l:NP.l,r:NP.r},FUR1={d:'#857d8c',g:'#cfc8cf',s:'#aaa2ad',l:'#e6e0e2',r:NP.r};
const furOf=old=>Object.assign(NP,old?FUR1:FUR0);

function startFinale(){ startHouse(); G.say=null; Snd.tune(false); Object.assign(HS,{fin:1,music:false,crank:false,open:false,inn:true}); Object.assign(HS.dad,{x:206,y:96,walk:null}); Object.assign(HS.girl,{x:152,y:93}); Object.assign(HS.dog,{x:250,y:166,wait:1,dir:-1}); Object.assign(A.hero,{x:104,y:94,walk:null});
  G.cheese=0; G.used=Math.max(G.used,11); place(240,90); G.cont=3; try{ localStorage.setItem('noppo-town','3'); }catch(e){}
  say([[GIRL,'「さあ、いっしょに','　ケーキを 食べましょう！'],['','ノッポは ゆっくり 棚を おりた。','からだが、すこし おもたい。'],[HERO,'「ノッポ、おいで。','　きみの ぶんも あるよ。']]); }
function finAct(){ const h=A.hero,L=(who,...l)=>({label:'ききみみ',run(){ say([[who,...l]]); }});
  if(HS.fin===2) return {label:'さいごの 力を つかう',run:startMagic};
  if(near(h.x,h.y,26)) return {label:'そばへ いく',run(){ say([[HERO,'「はい、ノッポ。','　きょうは いちばん いい チーズ。'],[HERO,'「いつも ひとかけらしか','　あげられなくて、ごめんね。'],['','いつもの、やさしい においがした。'],[HERO,'「……ぼくに 魔法が つかえたら、','　星空を プレゼントするのに。'],[GIRL,'「ふふ。それ、見てみたいな。'],['','ノッポには わかっていた。','つぎが、さいごの 力だと。']],()=>{ HS.fin=2; G.cheese=1; Snd.fx('key'); }); }};
  if(near(36,126,32)) return L(GRAN,'「あら、ひげの 白い ネズミさん。','　あなたも 大事な お客さまね。');
  if(near(HS.dad.x,HS.dad.y,22)) return L(DAD,'「音楽が なくても、','　にぎやかで いい 夜だなあ。');
  if(near(242,136,20)||near(264,142,18)) return L(PAL,'「見て、雪が','　どんどん つもってるよ！');
  return null; }

function startMagic(){ const h=A.hero; G.cheese=0; G.toast=null; Object.assign(MG,{t0:1e9,panel:-1,out:1e9,fn:null}); place(h.x+24,h.y+1); N.inv=0; G.mode='magic'; Snd.fx('eat');
  say([['','ノッポは さいごの ひとかけらを','だいじに 食べた。'],['','そして、目を とじて ねがった。']],()=>{ MG.t0=G.t; Snd.tune('stars'); [523,659,784,1047,1319,1568,2093].forEach((f,i)=>Snd.note(f,i*.22,1.6,'sine',.05)); later(4.2,magicTalk); }); }
function magicTalk(){ const show=(i,l,next)=>{ MG.panel=i; Snd.fx('key'); say([[HERO,...l]],next); };
  say([[PAL,'「わあ……！'],[GIRL,'「星が…… 部屋の 中に！'],[GIRL,'「こんな すてきな プレゼント、','　うまれて はじめて！'],[HERO,'「ぼくじゃ ないよ。','　いったい、だれが……。'],[HERO,'「……ノッポ？','　きみ、ひかってる。']],()=>
    show(0,['「足もとに あった、あの かぎも……。'],()=>show(1,['「箱で ねむってた 親分猫も……。'],()=>show(2,['「きゅうに 止まった 音楽も……。'],()=>{ MG.panel=-1; later(.9,()=>
      say([[HERO,'「ぜんぶ、きみ だったの？'],['','ノッポは しっぽを ふった。'],[HERO,'「そっか……。'],[HERO,'「魔法使いは、','　きみ だったんだね。'],[HERO,'「ありがとう、ノッポ。','　ずっと そばに いてくれて。'],['','男の子の てのひらは、','とても あたたかかった。']],()=>{ MG.out=G.t; Snd.tune(false,5); [1319,1175,1047,784,659,523].forEach((f,i)=>Snd.note(f,i*.45,2,'sine',.045)); later(6.5,()=>fadeTo(()=>{ G.mode='black';
        say([['','その夜、空に あたらしい 星が','ひとつ ともった。'],['','なんども 冬が めぐって……。'],['','ふたりは あの星の 下で、','また 出会った。'],['','ある クリスマスの 夜。']],()=>fadeTo(startBaby)); })); })); })))); }
function startBaby(){ G.mode='baby'; Object.assign(MG,{b0:G.t,ask:false,reach:0,laugh:false,fn:null}); Snd.tune('lullaby');
  later(4.4,()=>say([[MAMA,'「あ、目を さましたみたい。'],[PAPA,'「メリークリスマス。','　ぼくたちの 小さな 魔法使い。'],['','なつかしい においが する。']],()=>{ MG.ask=true; })); }
function babyLaugh(){ MG.laugh=true; say([[MAMA,'「見て、チーズに','　手を のばしてる！'],[PAPA,'「ははっ。まるで','　ノッポ みたいだね。'],[MAMA,'「ふふ。ほんとうね。'],[PAPA,'「……おかえり。']],()=>later(3.2,()=>fadeTo(()=>{ G.mode='end'; G.t=0; furOf(false); }))); }

// ---- 星空になった部屋 ----
let SKY; function skyBuf(){ if(SKY) return SKY; const b=SKY=new Buf(W,64); for(let y=0;y<64;y++) for(let x=0;x<W;x++){ b.ramp(x,y,['#0b1034','#16225a','#2b4384','#5c76ae','#c9b59a'],y/70); const m=Math.abs(y-(8+x*.11+Math.sin(x*.03)*5)); if(m<11&&rnd(x*7+y*331)>.93+m*.006) b.set(x,y,m<5?'#8fa3d8':'#5268a8'); }
  for(let i=0;i<120;i++){ const x=rnd(i+3)*W,y=rnd(i+51)*50; b.set(x,y,i%4?'#b9c8ee':P.snow[4]); }
  for(let i=0;i<24;i++){ const x=i*15-6,h=8+Math.floor(rnd(i+9)*9); b.poly([[x,64],[x,64-h],[x+8,64-h-7],[x+16,64-h],[x+16,64]],i&1?'#27356e':'#31427e'); b.line(x,64-h,x+8,64-h-7,P.snow[1]); b.line(x+8,64-h-7,x+16,64-h,P.snow[0]); if(i%2) b.rect(x+7,64-h+3,2,3,P.gold[3]); }
  return b; }
const LIGHT_MAGIC=(x,y)=>lightMap([.5,.5,.86],[[x,y,120,80,[1.25,1.1,.84]],[148,106,90,46,[1.05,.95,.86]],[296,112,44,52,[1.05,1,.9]]]);
function plus(b,x,y,r,c,c2){ b.rect(x-r,y,r*2+1,1,c2); b.rect(x,y-r,1,r*2+1,c2); b.rect(x-1,y-1,3,3,c2); b.set(x,y,c); }
const PANEL=[]; function memory(i){ if(PANEL[i]) return PANEL[i]; const b=new Buf(),mus=HS.music; let c;
  if(i===0){ b.copy(bgRoom()); put(b,{...CAST.hero,back:true},128,86); key(b,150,92); noppo(b,158,80,'side',true); b.shade(LIGHT_ROOM()); c=[92,44]; }
  if(i===1){ b.copy(bgTown()); b.blit(townTree(0),0,0); giftBox(b,BOX.x,BOX.y,true,0); noppo(b,160,140,'side'); b.shade(LIGHT_TOWN()); c=[144,106]; }
  if(i===2){ HS.music=false; b.copy(bgHouse()); gramophone(b,0); noppo(b,238,14,'side'); b.shade(LIGHT_HOUSE()); HS.music=mus; c=[212,0]; }
  const o=new Buf(100,58); for(let y=0;y<54;y++) for(let x=0;x<96;x++){ const k=((y+c[1])*W+x+c[0])*4,l=(b.d[k]*.4+b.d[k+1]*.45+b.d[k+2]*.15)/255,m=((y+2)*100+x+2)*4; [255,214,140].forEach((v,n)=>o.d[m+n]=b.d[k+n]*.5+v*l*.62+8); o.d[m+3]=255; }
  b.d.fill(0); for(const [x,y,w,h] of [[0,0,100,2],[0,56,100,2],[0,0,2,58],[98,0,2,58]]) o.rect(x,y,w,h,P.gold[3]); for(const [x,y] of [[0,0],[98,0],[0,56],[98,56]]) o.rect(x,y,2,2,P.gold[4]); return PANEL[i]=o; }
function drawMagic(b,t){ const k=Math.max(0,Math.min(1,(t-MG.t0)/3.4)),o=Math.max(0,Math.min(1,(t-MG.out)/2.2)),nx=N.x,ny=N.y-7,sky=skyBuf(); b.copy(Bg.house??=bgHouse());
  if(k<1){ const L=[]; houseActors(b,t,(y,f)=>{ if(y===-200) L.push(f); }); L.forEach(f=>f()); }
  // 壁が ノッポを中心に ほどけて 星空になる
  if(k>0) for(let y=0;y<64;y++) for(let x=0;x<W;x++) if(k*1.9-Math.hypot(x-nx,(y-ny)*1.3)/230>bay(x,y)){ const i=(y*W+x)*4; for(let n=0;n<3;n++) b.d[i+n]=sky.d[i+n]*1.18; }
  if(k>0) for(let i=0;i<70;i++){ const x=Math.floor(rnd(i+77)*W),y=66+Math.floor(rnd(i+5)*112); if(Math.sin(t*2+i)>.1&&rnd(i)<k) b.set(x,y,'#e8d9b0'); }
  const L=[]; houseActors(b,t,(y,f)=>{ if(y!==-200) L.push([y,f]); });
  if(o<1) L.push([N.y,()=>{ shadow(b,nx,N.y,6); const q=new Buf(24,20); noppo(q,2,2,'front'); if(o>0) for(let y=0;y<20;y++) for(let x=0;x<24;x++) if(bay(x,y)<o) q.d[(y*24+x)*4+3]=0; b.blit(q,Math.round(nx)-10,Math.round(N.y)-17); }]);
  L.sort((p,q)=>p[0]-q[0]).forEach(e=>e[1]()); MG.lm??=LIGHT_MAGIC(A.hero.x+17,A.hero.y-6); b.shade(MG.lm);
  if(k>0){ if(o<1) glow(b,nx,ny,30+Math.sin(t*3)*3,24,'#ffe08a',.6*k*(1-o));
    for(let i=0;i<46;i++){ if(rnd(i+2)>k) continue; const y=(rnd(i+7)*150+t*(7+rnd(i)*8))%150-4,x=rnd(i+31)*W+Math.sin(t*.7+i)*6,tw=Math.sin(t*4+i*2); plus(b,Math.round(x),Math.round(y),tw>.5?2:1,P.gold[4],i%3?P.gold[3]:'#cfe0ff'); }
    for(let j=0;j<2;j++){ const p=((t+j*1.7)%3.4)/.8; if(p<1) for(let i=0;i<22;i++) mix(b,60+j*130+p*90-i*2,6+j*8+p*26-i*.6,'#fff6d8',(1-i/22)*k,true); } }
  // ひかりになって 空へ のぼる
  if(t>MG.out){ const q=t-MG.out; for(let i=0;i<60;i++){ const p=(q-rnd(i)*2.4)/2.6; if(p<=0||p>=1) continue; const e=p*p*(3-2*p),x=nx+(rnd(i+4)-.5)*18*(1-e)+(160-nx)*e+Math.sin(p*7+i)*9*(1-p),y=ny+(rnd(i+9)-.5)*14*(1-e)+(14-ny)*e; b.rect(x,y,i%3?1:2,i%3?1:2,i&1?P.gold[4]:P.gold[3]); }
    const s=Math.max(0,Math.min(1,(q-3)/1.6)); if(s>0){ glow(b,160,14,34*s,24*s,'#ffe9a8',.7); const r=Math.round((6+Math.sin(t*3))*s); plus(b,160,14,r,P.snow[4],P.gold[4]); b.rect(158,12,5,5,P.gold[4]); b.rect(159,13,3,3,P.snow[4]); } }
  // ろうそく
  b.rect(301,3,15,24,P.ink); b.rect(302,4,13,22,P.gold[1]); b.rect(303,5,11,20,'#1d1a3a'); b.rect(306,22,5,2,P.snow[3]); b.rect(308,20,1,2,P.ink); if(t<MG.out+1.2) b.rect(307,17+(Math.sin(t*8)>0?1:0),3,3,P.gold[3]); else if(t<MG.out+4) for(let i=0;i<5;i++) b.set(308+Math.round(Math.sin(t*3+i)*1.4),19-i*2-Math.floor(t*4%2),P.stone[3]);
  if(MG.panel>=0) b.blit(memory(MG.panel),186,6); if(G.say) dialog(b); }

// ---- 赤ちゃんの目 ----
function face(b,cx,cy,o){ const S=['#a8604c','#d6906c','#f0b88e','#fbd6b2'],H=o.hair,L=o.light; // L=-1 左から光 / 1 右から光
  const tone=(x,y,rx,ry)=>{ const v=.62+L*(x-cx)/rx*.34-(y-cy)/ry*.16; b.ramp(x,y,S,Math.max(.12,Math.min(.98,v))); return null; };
  const blob=(X,Y,rx,ry,c)=>b.ell(X,Y,rx,ry,c);
  if(o.long){ blob(cx,cy+6,36,44,H[0]); for(let i=0;i<9;i++) b.line(cx-32+i*8,cy+4,cx-34+i*8.5,cy+46,H[i&1?0:1],2); }
  // 肩と首
  b.poly([[cx-46,cy+76],[cx-38,cy+48],[cx-16,cy+37],[cx+16,cy+37],[cx+38,cy+48],[cx+46,cy+76]],(x,y)=>{ b.ramp(x,y,o.top,.5+L*(x-cx)/90); return null; }); b.rect(cx-9,cy+22,18,18,S[1]); b.rect(cx-9,cy+22,18,6,S[0]);
  if(o.scarf){ b.poly([[cx-20,cy+36],[cx+20,cy+36],[cx+24,cy+48],[cx-24,cy+48]],P.red[3]); b.rect(cx-20,cy+36,40,2,P.red[4]); b.rect(cx-22,cy+45,44,3,P.red[2]); for(let i=0;i<7;i++) b.rect(cx-19+i*6,cy+38,1,8,P.red[2]); b.poly([[cx-14,cy+47],[cx-3,cy+47],[cx-5,cy+70],[cx-15,cy+70]],P.red[3]); b.rect(cx-14,cy+62,9,3,P.gold[2]); }
  else { b.poly([[cx-14,cy+38],[cx+14,cy+38],[cx,cy+52]],S[2]); b.line(cx-15,cy+38,cx,cy+53,P.snow[3],2); b.line(cx+15,cy+38,cx,cy+53,P.snow[2],2); }
  // 顔
  if(!o.long){ blob(cx-27,cy+3,4,7,S[1]); blob(cx+27,cy+3,4,7,S[2]); }
  blob(cx,cy,27,30,(x,y)=>tone(x,y,27,30)); 
  // 目・まゆ・鼻・口
  for(const s of [-1,1]){ const x=cx+s*11; for(let i=-6;i<=6;i++) b.rect(x+i,cy-(o.long?11:12)+Math.round((i/6)**2*2.4),1,o.long?1:2,H[0]);
    if(o.laugh||o.blink) for(let i=-5;i<=5;i++) b.rect(x+i,cy-1-(o.blink?-1:1)*Math.round(3*Math.sqrt(1-(i/5.6)**2)),1,2,P.ink); else { blob(x,cy-1,4.4,5,P.ink); blob(x,cy+1,3.2,3,o.eye); b.rect(x-2,cy-4,3,3,P.snow[4]); b.rect(x+1,cy+1,1,1,P.snow[4]); b.rect(x-5,cy-6,10,1,P.ink); if(o.long){ b.set(x+s*6,cy-5,P.ink); b.set(x+s*6,cy-6,P.ink); } }
    for(let y=-3;y<=3;y++) for(let i=-6;i<=6;i++) if((i/6)**2+(y/3)**2<1&&bay(x+i,cy+y)<.62) b.set(x+s*4+i,cy+10+y,'#f09a7e'); }
  b.rect(cx-1,cy+7,3,1,S[0]); b.rect(cx+L*2,cy+4,1,3,S[3]);
  if(o.laugh){ b.poly([[cx-9,cy+13],[cx+9,cy+13],[cx+5,cy+21],[cx-5,cy+21]],P.red[1]); b.rect(cx-8,cy+13,17,2,P.snow[4]); b.rect(cx-4,cy+19,8,2,P.red[4]); } else { for(let i=-8;i<=8;i++) b.rect(cx+i,cy+17-Math.round((i/8)**2*4),1,2,P.red[1]); }
  // 髪
  if(o.long){ b.poly([[cx-29,cy+10],[cx-32,cy-14],[cx-20,cy-33],[cx,cy-38],[cx+20,cy-33],[cx+32,cy-14],[cx+29,cy+10],[cx+23,cy-8],[cx+6,cy-20],[cx-8,cy-19],[cx-22,cy-7]],H[1]); for(let i=0;i<7;i++) b.line(cx-24+i*3,cy-24-i*1.4,cx-28+i*2,cy-8-i*2,H[2],1); for(let i=0;i<5;i++) b.line(cx+10+i*3,cy-31+i*2,cx+20+i*2,cy-14+i*3,H[0],1);
    const X=cx+20,Y=cy-34; b.poly([[X,Y],[X-13,Y-8],[X-13,Y+7]],P.red[3]); b.poly([[X,Y],[X+13,Y-8],[X+13,Y+7]],P.red[2]); b.rect(X-2,Y-3,5,6,P.red[4]); }
  else { b.poly([[cx-29,cy+2],[cx-32,cy-16],[cx-24,cy-32],[cx-14,cy-34],[cx-12,cy-41],[cx-2,cy-36],[cx+9,cy-41],[cx+13,cy-34],[cx+25,cy-30],[cx+32,cy-14],[cx+29,cy+2],[cx+24,cy-9],[cx+15,cy-16],[cx+11,cy-8],[cx+2,cy-17],[cx-6,cy-7],[cx-10,cy-16],[cx-22,cy-8]],H[1]); for(let i=0;i<8;i++) b.line(cx-24+i*5,cy-27-(i%3),cx-26+i*6,cy-17,i&1?H[2]:H[0],1); }
  return b; }
const FACES={}; function faces(kind){ if(FACES[kind]) return FACES[kind]; const b=FACES[kind]=new Buf(),q={laugh:kind==='laugh',blink:kind==='blink'}; const m=new Buf(),w=new Buf();
  face(w,214,64,{...q,hair:['#b8752e','#e8b04a','#ffdd80'],long:1,light:1,top:[P.red[1],P.red[2],P.red[3],P.red[4]],eye:'#4a70a8'}); face(m,106,60,{...q,hair:['#3a2028','#5e3530','#8a5238'],light:1,top:[P.blue[0],P.blue[1],P.blue[2],P.blue[3]],scarf:1,eye:'#6b3d33'}); b.blit(w.outline(P.ink2),0,0); b.blit(m.outline(P.ink2),POSE.papa,0);
  for(let y=132;y<168;y++) for(const [x0,x1,c] of [[60+POSE.papa,152+POSE.papa,P.blue],[168,260,P.red]]) for(let x=x0;x<=x1;x++) if(y>=136||!b.has(x,y)) b.ramp(x,y,c.slice(0,3),x===x0||x===x1?0:.15+(x-x0)/(x1-x0)*.6); return b; }
let NUR; function nursery(){ if(NUR) return NUR; const b=NUR=new Buf(); for(let y=0;y<H;y++) for(let x=0;x<W;x++) b.ramp(x,y,['#2b1c30','#4a2c38','#7a4a3c','#b57a48','#e0a860'],Math.max(0,.9-Math.hypot((x-300)/330,(y-70)/190))); for(let x=-40;x<W;x+=46) b.line(x,0,x+16,H,'#4a2c38',2);
  b.rect(8,6,56,62,P.wood[1]); b.rect(10,8,52,58,P.wood[4]); for(let y=11;y<63;y++) for(let x=13;x<59;x++) b.ramp(x,y,['#0f1740','#1f3068','#3c5a96','#7f97c4'],(y-11)/56); b.rect(35,11,2,52,P.wood[4]); b.rect(6,66,60,4,P.snow[3]);
  // ツリーの灯り（ぼんやり）
  b.poly([[318,20],[268,132],[340,132]],'#1c4238'); for(let i=0;i<26;i++){ const y=34+rnd(i)*92,x=318-(y-20)*.42*rnd(i+8)-2; b.ell(x,y,3,3,[P.gold[2],P.red[3],P.gold[3],P.green[4]][i%4]); b.ell(x,y,1.4,1.4,P.gold[4]); } b.ell(315,20,7,7,P.gold[3]); b.ell(315,20,4,4,P.gold[4]);
  return b; }
function mobile(b,t){ const cx=160,s=Math.sin(t*.8); b.line(cx,0,cx,7,P.wood[5]); b.rect(cx-32,7,65,2,P.wood[4]); [[-30,20,0],[-10,28,1],[11,24,2],[30,19,3]].forEach(([x,l,k],i)=>{ const X=cx+x+Math.round(Math.sin(t*1.1+i*1.7)*2),Y=8+l; b.line(cx+x,9,X,Y-6,P.wood[5]); if(k===0){ b.ell(X,Y,5,5,P.gold[3]); b.ell(X+3,Y-1,4,4,null); for(let j=-6;j<7;j++) for(let q=-6;q<7;q++) if(Math.hypot(q,j)<5.3&&Math.hypot(q-3,j+1)<4.4) b.set(X+q,Y+j,'#5b3a38'); } if(k===1) b.spr(NOPPO.front,NP,X-9,Y-8); if(k===2) b.blit(cheese(0),X-9,Y-8); if(k===3){ plus(b,X,Y,5,P.gold[4],P.gold[3]); b.rect(X-2,Y-2,5,5,P.gold[3]); b.rect(X-1,Y-1,3,3,P.gold[4]); } }); }
// パパの腕・お皿・ママの手の位置。editor/ のエディタで動かした結果を ここに入れる（paint は 上から描いたドット: [色,[y,x,長さ]…]）
const POSE0={"papa":-5,"sh":[129,117],"el":[138,151.5],"wr":[142,124],"hand":[144,116.5],"tip":[156,116],"thumb":[150,109],"plate":[160,111],"ma":[194,125],"mb":[230,125],"w":1,"hs":1,"arm":true,"paint":[["#4a70a8",[115,120,1],[116,120,1],[117,114,8],[118,115,1],[118,119,2],[118,122,3],[119,116,8],[120,117,9],[121,120,7],[122,121,8],[123,121,7],[124,121,6],[125,121,6],[126,121,2],[126,124,1],[126,126,1],[127,120,1],[127,122,4],[127,127,1],[128,120,1],[128,122,2],[128,125,1],[128,128,1],[129,120,1],[129,123,7],[130,120,1],[130,123,2],[130,126,1],[131,120,1],[131,123,4],[132,121,4],[133,121,4],[119,124,1],[122,120,1],[126,123,1],[127,126,1],[129,122,1],[130,122,1],[130,125,1],[131,128,1],[133,126,1]],["#f0b88e",[118,139,2],[118,143,2],[119,140,3]]]}; // 本人がエディタで直した絵
let POSE=structuredClone(POSE0);
const cap=(b,ax,ay,bx,by,r0,r1,cols,base)=>{ const u=bx-ax,v=by-ay,n=u*u+v*v||1; for(let y=Math.floor(Math.min(ay,by)-18);y<=Math.max(ay,by)+18;y++) for(let x=Math.floor(Math.min(ax,bx)-18);x<=Math.max(ax,bx)+18;x++){ const k=Math.max(0,Math.min(1,((x-ax)*u+(y-ay)*v)/n)),dx=x-ax-u*k,dy=y-ay-v*k,r=r0+(r1-r0)*k; if(Math.hypot(dx,dy)<=r) b.ramp(x,y,cols,Math.max(.05,Math.min(.98,base-(dy*.75-dx*.2)/r*.32))); } };
const unit=(a,b)=>{ const n=Math.hypot(b[0]-a[0],b[1]-a[1])||1; return [(b[0]-a[0])/n,(b[1]-a[1])/n]; };
// top=お皿のふちにかけた親指
const ARMS={}; function plateArms(top){ if(ARMS[top]) return ARMS[top]; const b=ARMS[top]=new Buf(),SK=['#b06a50','#d6906c','#f0b88e','#fbd6b2'],c=P.blue,{sh,el,wr,hand,tip,thumb,w,hs}=POSE; if(!POSE.arm) return b;
  if(top){ cap(b,hand[0]-3,hand[1]-.5,...thumb,2.8*hs,2.1*hs,SK,.82); b.rect(thumb[0],thumb[1]-1,2,2,'#fff0e4'); return b.outline(SK[0]); }
  const a=new Buf(),g=new Buf(); cap(a,...sh,...el,9*w,10*w,c,.62); cap(a,...el,...wr,10*w,7.2*w,c,.72); a.outline(P.ink2); cap(g,...el,...wr,10*w,7.2*w,c,.72); g.outline(P.ink2);
  const R=9*w+5; for(let y=Math.floor(sh[1]-R);y<=sh[1];y++) for(let x=Math.floor(sh[0]-R);x<=sh[0]+R;x++) if(x>=0&&x<W&&y>=0&&y<H&&!g.has(x,y)&&(y<sh[1]-4||rnd(x*7+y*13)>(y-sh[1]+4)/5)) a.d[(y*W+x)*4+3]=0; // 肩は 体の服に なじませる
  for(let y=140;y<H;y++) for(let x=0;x<W;x++) a.d[(y*W+x)*4+3]=0; // 柵の下には 出さない
  b.blit(a,0,0); for(const [x,y] of [[el[0]+2,el[1]-10],[el[0],el[1]-7]]) for(let q=0;q<=5;q++) if(a.has(Math.round(x+q),Math.round(y+q*.4))) b.set(x+q,y+q*.4,c[1]); // ひじの内側の しわ
  const f=new Buf(),u=unit(hand,tip),v=u[0]>=0?[-u[1],u[0]]:[u[1],-u[0]]; for(let q=0;q<3;q++) cap(f,hand[0]+u[0]+v[0]*(2.5-q*.5),hand[1]+u[1]+v[1]*(2.5-q*.5),tip[0]-u[0]*3*q+v[0]*2.2*q,tip[1]-u[1]*3*q+v[1]*2.2*q,2.6*hs,2.2*hs,SK,.5-q*.05); cap(f,wr[0]-1,wr[1],...hand,5.4*hs,5*hs,SK,.68); b.blit(f.outline(P.ink2),0,0);
  const k=new Buf(),d=unit(el,wr); cap(k,wr[0]-d[0]*9,wr[1]-d[1]*9,wr[0]+d[0]*2,wr[1]+d[1]*2,7.8*w,7.5*w,c,.85); for(let y=0;y<H;y++) for(let x=0;x<W;x++) if(k.has(x,y)){ const q=(x-wr[0])*d[0]+(y-wr[1])*d[1]; if(q<-5.7||q>-.7) k.d[(y*W+x)*4+3]=0; } b.blit(k.outline(P.ink2),0,0);
  return b; }
function setPose(p){ const x=POSE.papa; POSE=p; ARMS[0]=ARMS[1]=null; if(p.papa!==x) for(const k in FACES) delete FACES[k]; }
let MH; function mamaHand(){ if(MH) return MH; const h=new Buf(24,18),SK=['#b06a50','#d6906c','#f0b88e','#fbd6b2'];
  for(let y=0;y<11;y++) for(let x=2;x<21;x++) if(Math.hypot((x-11)/9,(y-7)/6)<1) h.ramp(x,y,SK,.72+y/40-x/70); for(let i=0;i<4;i++){ const X=3+i*4,e=i===0||i===3?1:0; h.rect(X,8,3,8-e,SK[2]); h.rect(X,13-e,2,3,SK[3]); h.rect(X+3,8,1,6,SK[0]); } return MH=h.outline(P.ink2); }
// 自分の右手の甲を見ている形。指は 付け根が太く 先が細い。袖は ノッポと同じ 灰色と赤
function babyHand(b,x,y,curl=0){ const h=new Buf(60,96),S=['#b8694f','#dd9470','#f4bd95','#fddcbc'],px=30,py=37;
  const F=[[-31,18.5],[-9,21.5],[12,20.5],[33,17]].map(([a,l])=>{ const r=a*Math.PI/180; l-=curl*4; return [px+Math.sin(r)*7,py-Math.cos(r)*6,px+Math.sin(r)*l,py-Math.cos(r)*l,3.9,2.5]; }); F.push([px-7,py+4,px-16.5+curl*2,py-4.5,4.2,2.7]);
  const cap=([ax,ay,bx,by,r0,r1],X,Y)=>{ const u=bx-ax,v=by-ay,k=Math.max(0,Math.min(1,((X-ax)*u+(Y-ay)*v)/(u*u+v*v))); return [Math.hypot(X-ax-u*k,Y-ay-v*k)-(r0+(r1-r0)*k),X-ax-u*k,Y-ay-v*k,k]; };
  for(let Y=0;Y<62;Y++) for(let X=0;X<60;X++){ const f=F.map(q=>cap(q,X,Y)).sort((p,q)=>p[0]-q[0]),palm=Math.hypot((X-px)/11,(Y-py-1)/10.5)-1,wr=cap([px,py+5,px+1,60,8.4,7.6],X,Y)[0]; const inPalm=palm<=0||wr<=0; if(!inPalm&&f[0][0]>0) continue;
    let v=inPalm?.72-(X-px)/11*.2-(Y-py)/30*.28:.74-f[0][1]/3.4*.2-f[0][2]/3.4*.1; if(!inPalm&&f[1][0]<.4&&f[1][0]-f[0][0]<.9) v=.12; h.ramp(X,Y,S,Math.max(.05,Math.min(.99,v))); }
  F.slice(0,4).forEach(([ax,ay,bx,by])=>{ const n=Math.hypot(bx-ax,by-ay),u=(bx-ax)/n,w=(by-ay)/n; h.set(ax-u*1.5,ay-w*1.5,S[1]); h.set(ax-u*1.5+1,ay-w*1.5,S[1]); h.rect(Math.round(bx+u*.6)-1,Math.round(by+w*.6)-1,2,2,'#ffece0'); }); // えくぼと つめ
  h.rect(px-6,53,13,1,S[1]);
  const o=h.outline('#7a3b36'),C=[NP.s,NP.g,NP.l]; for(let Y=58;Y<96;Y++){ const w=11+(Y-58)*.2; for(let X=Math.round(px-w);X<=px+w;X++) o.ramp(X,Y,C,.62-(X-px)/w*.42); } for(const [X,Y] of [[24,72],[36,78],[27,86]]) mark(o,'star',X,Y,P.gold[3]);
  o.poly([[px-12,55],[px+12,55],[px+13,62],[px-13,62]],P.red[3]); o.rect(px-12,55,25,1,P.red[4]); o.rect(px-13,61,27,1,P.red[2]); for(let X=px-10;X<px+12;X+=3) o.rect(X,56,1,5,P.red[2]);
  for(let Y=55;Y<96;Y++) for(const d of [1,-1]) for(let X=d>0?0:59;X>=0&&X<60;X+=d) if(o.has(X,Y)){ o.set(X,Y,P.ink2); break; }
  b.blit(o,Math.round(x)-px,Math.round(y)); }
// 赤ちゃんの体にかかった パッチワークの布団。奥（足もと）ほど布が小さく、足の ふくらみに沿って波うつ
let QU; function quilt(){ if(QU) return QU; const b=QU=new Buf(),bump=(x,c,w,h)=>h*Math.exp(-(((x-c)/w)**2)),top=x=>157-bump(x,112,30,8)-bump(x,212,32,9)-bump(x,160,90,3)+Math.sin(x*.09)*.5;
  const CL=[['#4d1029','#8f2034','#bd373c','#d9584a'],['#123331','#1f4f3e','#33724c','#57925a'],['#a08c92','#d3c4bd','#f0e6d6','#fffaf0']],ROWS=[0,5,13,24,40],hue=(k,r)=>[0,2,1,2][(((k+r)%4)+4)%4],wide=d=>23+d*.24; // 赤・白・緑・白
  for(let x=0;x<W;x++){ const t=top(x),sl=top(x+3)-top(x-3); for(let y=Math.round(t);y<H;y++){ const d=y-t,r=ROWS.findIndex((q,n)=>d<ROWS[n+1]),h=ROWS[r+1]-ROWS[r],q=(d-ROWS[r])/h,wd=wide(d),u=(x-160)/wd+.5,k=Math.floor(u),a=u-k;
      const c=CL[hue(k,r)],e=Math.min(a*wd,(1-a)*wd,q*h+.6,(1-q)*h+.6);
      let v=.74-Math.max(0,.3-e*.1)-sl*.075-(q-.4)*.14; // 縫い目は くぼみ、布は ふっくら
      if(d<1.2) v+=.25; b.ramp(x,y,c,v);
      if(e<.75) b.set(x,y,c[0===r?1:0]);
    } }
  const MO={heart:['.#.#.','#####','#####','.###.','..#..'],snow:['#.#.#','.###.','##.##','.###.','#.#.#'],tree:['..#..','.###.','..#..','.###.','#####'],star:MARK.star}; // 手前の布に 小さな絵を縫いつける
  for(const r of [1,2]) for(let k=-7;k<=7;k++){ const d=(ROWS[r]+ROWS[r+1])/2,x=Math.round(160+k*wide(d)),c=hue(k,r),t=Math.round(top(x)+d)-2; if(r===1&&k&1) continue; const [m,o]=c===2?((k+r*2+20)>>1&1?['heart',CL[0][2]]:['tree',CL[1][2]]):c===1?['star',P.gold[3]]:['snow',CL[2][3]]; MO[m].forEach((l,y)=>[...l].forEach((q,i)=>{ if(q==='#') b.set(x-2+i,t+y,o); })); }
  for(let x=0;x<W;x++) b.set(x,Math.round(top(x))-1,P.ink2); return b; }
function drawBaby(b,t){ const q=t-MG.b0; b.copy(nursery()); for(let i=0;i<22;i++){ const x=Math.round(13+rnd(i)*45),y=Math.round(11+(rnd(i+5)*51+t*(5+i%3))%51); if(x!==35&&x!==36) b.set(x,y,P.snow[4]); }
  const bob=Math.round(Math.sin(t*1.3)*1.2); b.blit(faces(MG.laugh?'laugh':t%3.6<.13?'blink':'open'),0,bob); mobile(b,t);
  // ふたりが持つ お皿と、赤ちゃんの手、ベッドのふち
  const [px,py]=[POSE.plate[0],POSE.plate[1]+bob]; b.blit(plateArms(0),0,bob); b.ell(px,py+1,21,5,P.snow[0]); b.ell(px,py,21,4.4,P.snow[4]); b.ell(px,py,14,2.6,P.snow[3]); b.blit(cheese(0),px-10,py-14); b.blit(plateArms(1),0,bob); glow(b,px,py-8,26,16,'#ffd98a',.3);
  for(let x=4;x<W;x+=26){ b.rect(x,140,7,40,P.wood[2]); b.rect(x,140,2,40,P.wood[4]); } b.box(-2,134,324,10,P.wood[3],P.ink2); b.rect(0,135,W,2,P.wood[5]); b.blit(mamaHand(),...POSE.ma); b.blit(mamaHand(),...POSE.mb,true); b.blit(quilt(),0,0);
  for(const [c,...r] of POSE.paint) for(const [y,x,n] of r) if(y>=134||y+bob<134) b.rect(x,y+bob,n,1,c); // 揺れても 柵には はみ出さない
  if(MG.reach){ const p=Math.min(1,(t-MG.reach)/1.7),e=1-(1-p)**3; babyHand(b,160+Math.sin(t*2)*1.5*p,180-e*78,Math.max(0,1-p*1.3)+Math.max(0,Math.sin(t*2.6))*.45*p); }
  // まぶた
  const open=q<.8?0:q<1.7?(q-.8)*.55:q<2.1?.5-(q-1.7)*1.1:Math.min(1.5,.06+(q-2.1)*.75); if(open<1.5) for(let x=0;x<W;x++){ const h=open*118*Math.sqrt(Math.max(0,1-((x-160)/215)**2)); for(let y=0;y<H;y++){ const d=Math.abs(y-84)-h; if(d>0||d>-10&&bay(x,y)<(d+10)/10) b.set(x,y,P.ink); } }
  if(G.say) dialog(b); else if(MG.ask) label(b,(G.touch?'A':'Z')+'：手を のばす',160); }
function drawEnd(b,t){ b.copy(EB??=(()=>{ const e=new Buf(); for(let y=0;y<H;y++) for(let x=0;x<W;x++) e.ramp(x,y,['#0b1034','#16225a','#2b4384','#7d8fb4','#d8c5a2'],y/190); for(let i=0;i<90;i++) e.set(rnd(i+3)*W,rnd(i+51)*110,i%4?'#b9c8ee':P.snow[4]); e.ell(160,178,190,34,P.snow[1]); e.ell(160,180,190,33,P.snow[3]); return e; })()); glow(b,160,34,30,22,'#ffe9a8',.6); const r=5+Math.round(Math.sin(t*2)); plus(b,160,34,r,P.snow[4],P.gold[4]); b.rect(158,32,5,5,P.gold[4]); b.rect(159,33,3,3,P.snow[4]);
  shadow(b,150,152,9); put(b,{...CAST.hero,back:true},150,152); shadow(b,172,153,6); noppo(b,163,138,'back'); for(let i=0;i<60;i++) b.rect(rnd(i)*W+Math.sin(t+i)*4,(rnd(i+9)*H+t*(6+i%5*2))%H,i%5?1:2,i%5?1:2,P.snow[4]);
  small(tr('おしまい'),160,62,'#f6ead0',1); if(t>2) small(tr('あそんでくれて ありがとう。'),160,82,'#f6ead0',1); }
let EB;
