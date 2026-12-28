// 場面の背景（動かないもの）と、居間の家具・猫
function planks(b,x0,y0,w,h,cols,len=46){ for(let y=y0;y<y0+h;y++) for(let x=x0;x<x0+w;x++){ const r=(y-y0)>>3,o=Math.floor(rnd(r)*len),k=Math.floor((x+o)/len),yy=(y-y0)&7; const v=rnd(r*13+k*7);
  let c=v>.66?cols[3]:v>.3?cols[2]:cols[2]; if(yy===0) c=v>.5?cols[4]:cols[3]; if(yy===7||(x+o)%len===0) c=cols[1]; else if(rnd(Math.floor(x/7)+r*31+yy*57)>.93) c=cols[1]; if(yy===4&&((x+o)%len===2||(x+o)%len===len-2)) c=cols[0]; b.set(x,y,c); } }
function bgRoom(t=0){ const b=new Buf(); b.rect(0,0,W,H,P.ink);
  const pl=['#4b3f58','#6d5d70','#8f7b85','#a8949a'];
  // 壁
  for(let y=0;y<70;y++) for(let x=0;x<W;x++) b.set(x,y,(x%16===0)?pl[1]:((x+8)%16===0&&y%12===4)||((x)%16===8&&(y+6)%12===4)?pl[3]:pl[2]);
  for(let x=0;x<W;x++){ b.rect(x,54,1,16,x%14===0?P.wood[1]:P.wood[2]); b.set(x,54,P.wood[4]); b.set(x,55,P.wood[3]); b.rect(x,66,1,4,P.wood[1]); b.set(x,66,P.wood[3]); }
  planks(b,0,70,W,110,P.wood); b.rect(0,70,W,3,P.wood[0]);
  // 屋根裏の斜め天井
  b.poly([[0,0],[62,0],[0,74]],P.wood[1]); b.poly([[258,0],[320,0],[320,74]],P.wood[1]); b.line(62,0,0,74,P.wood[4],2); b.line(256,0,319,75,P.wood[3],2); b.line(40,0,0,48,P.wood[2],2); b.line(280,0,319,46,P.wood[2],2);
  b.rect(0,0,W,4,P.wood[1]); b.rect(0,4,W,1,P.wood[3]);
  // 窓
  b.rect(105,8,46,44,P.wood[1]); b.rect(107,10,42,40,P.wood[3]); for(let y=12;y<48;y++) for(let x=109;x<147;x++) b.ramp(x,y,['#26356b','#3c5a96','#6f93c4','#a9c6e0'],(y-12)/34);
  b.poly([[109,48],[109,40],[116,34],[123,40],[123,37],[131,30],[139,38],[147,35],[147,48]],P.dusk); b.rect(114,41,3,3,P.gold[3]); b.rect(129,38,3,3,P.gold[3]); b.rect(134,38,2,3,P.gold[2]);
  b.rect(127,10,2,40,P.wood[4]); b.rect(107,29,42,2,P.wood[4]); for(let x=106;x<150;x++) b.rect(x,49-Math.round(rnd(x>>2)*2),1,3,P.snow[4]); b.rect(103,51,50,3,P.wood[4]); b.rect(103,54,50,1,P.wood[0]);
  // ドア（鍵と板）
  b.rect(212,10,36,62,P.wood[0]); b.rect(214,12,32,60,P.wood[3]); for(const x of [222,230,238]) b.rect(x,12,1,60,P.wood[2]); b.rect(214,12,2,60,P.wood[4]); b.rect(214,20,32,4,P.stone[1]); b.rect(214,20,32,1,P.stone[3]); b.rect(214,56,32,4,P.stone[1]); b.rect(214,56,32,1,P.stone[3]);
  b.ell(238,38,4,4,P.gold[1]); b.box(233,40,11,10,P.gold[2],P.wood[0]); b.rect(234,41,9,1,P.gold[4]); b.rect(238,43,2,4,P.ink);
  b.rect(212,72,36,2,P.gold[2]); // 廊下の明かり
  // ベッド
  b.box(8,74,44,66,P.wood[2],P.ink2); b.rect(9,75,42,7,P.wood[4]); b.rect(9,81,42,2,P.wood[1]); b.box(12,82,36,14,P.snow[3],P.ink2); b.rect(14,92,32,3,P.snow[1]); b.rect(16,84,12,2,P.snow[4]);
  for(let y=97;y<136;y++) for(let x=10;x<50;x++){ const a=((x-10)>>3)+((y-97)>>3),q=[P.blue[2],P.red[2],P.gold[1],P.green[2],P.blue[1]][(a*3+((x-10)>>3))%5]; b.set(x,y,((x-10)&7)===0||((y-97)&7)===0?P.ink2:((x-10)&7)===1||((y-97)&7)===1?P.snow[1]:q); }
  b.rect(10,96,40,4,P.snow[2]); b.rect(10,99,40,1,P.snow[0]);
  // 机・ランプ・本
  b.rect(262,82,50,8,P.wood[4]); b.rect(262,72,50,12,P.wood[3]); b.rect(262,72,50,1,P.wood[4]); b.box(262,84,50,22,P.wood[2],P.ink2); b.rect(263,85,48,2,P.wood[4]); b.box(267,90,18,9,P.wood[3],P.wood[1]); b.rect(275,94,3,1,P.gold[3]); b.rect(290,90,20,16,P.wood[0]);
  b.poly([[292,62],[302,62],[306,71],[288,71]],P.gold[3]); b.rect(290,69,15,2,P.gold[4]); b.rect(296,71,3,6,P.gold[1]); b.rect(293,77,9,2,P.gold[1]);
  b.box(268,73,17,6,P.red[2],P.ink2); b.rect(270,75,14,2,P.snow[3]); b.box(270,68,14,6,P.blue[2],P.ink2); b.rect(272,70,11,2,P.snow[3]);
  // 本棚
  b.box(62,36,34,40,P.wood[2],P.ink2); for(let s=0;s<3;s++){ b.rect(64,38+s*12,30,10,P.wood[0]); b.rect(64,48+s*12,30,2,P.wood[4]); let x=65; for(let i=0;x<90;i++){ const w=2+Math.floor(rnd(i+s*9)*3),h=6+Math.floor(rnd(i*3+s)*3),c=[P.red[3],P.blue[2],P.green[2],P.gold[1],P.stone[2]][(i+s*2)%5]; if(rnd(i+s*21)>.12){ b.rect(x,48+s*12-h,w,h,c); b.set(x,48+s*12-h+2,P.gold[3]); } x+=w+1; } }
  // じゅうたん
  b.ell(158,112,52,21,P.ink2); b.ell(158,111,51,20,P.red[2]); b.ell(158,111,47,17,P.gold[1]); b.ell(158,111,45,16,P.red[3]); b.ell(158,111,28,9,P.gold[2]); b.ell(158,111,26,8,P.green[2]);
  // ネズミの穴
  b.ell(184,69,8,10,P.wood[4]); b.ell(184,69,6,8,P.ink); b.rect(174,71,22,9,null); planks(b,174,72,22,8,P.wood); b.rect(174,70,22,2,P.wood[0]); b.rect(178,66,12,5,P.ink);
  // 読みかけの魔法の本
  b.box(108,122,34,15,P.red[2],P.ink2); b.rect(110,121,30,13,P.ink2); b.rect(111,120,14,13,P.snow[4]); b.rect(126,120,13,13,P.snow[3]); b.rect(124,121,2,13,P.snow[0]); for(let i=0;i<4;i++) b.rect(113,123+i*2,i===3?6:9,1,P.snow[0]); b.rect(130,123,5,5,P.gold[2]); b.rect(132,121,1,9,P.gold[1]); b.rect(128,125,9,1,P.gold[1]); b.rect(128,131,9,1,P.snow[0]);
  hole(b,72,36,'moon'); hole(b,184,72,'moon'); b.rect(83,21,11,15,P.ink2); b.rect(85,23,7,13,P.ink); b.rect(82,20,13,2,P.wood[4]); // 本棚の上のすきま
  return b; }
const LIGHT_ROOM=()=>lightMap([.42,.44,.72],[[80,30,34,26,[.95,.97,1.12]],[128,30,46,40,[1,1.05,1.2]],[130,112,96,52,[.9,.94,1.14]],[30,104,60,60,[.72,.72,.98]],[298,74,84,70,[1.22,1.02,.74]],[230,76,34,16,[1.2,.96,.6]],[176,102,48,36,[1.12,1.03,.9]]]);
const MARK={moon:['.##.','##..','#...','##..','.##.'],star:['..#..','.###.','#####','.###.','.#.#.']};
function mark(b,kind,x,y,c){ MARK[kind].forEach((r,j)=>[...r].forEach((q,i)=>{ if(q==='#') b.set(x-2+i,y+j,c); })); }
function hole(b,x,y,kind){ for(let j=0;j<12;j++){ const w=j<5?Math.round(Math.sqrt(25-(5-j)**2)*1.5):7; b.rect(x-w-1,y-12+j,w*2+2,1,P.wood[4]); } for(let j=1;j<12;j++){ const w=j<5?Math.round(Math.sqrt(25-(5-j)**2)*1.3):6; b.rect(x-w,y-12+j,w*2,1,P.ink); } if(kind) mark(b,kind,x,y-19,P.gold[1]); }
// ---- 居間 ----
function bgLiving(){ const b=new Buf(); const wl=['#4a2836','#6d3a44','#83505a'];
  for(let y=0;y<62;y++) for(let x=0;x<W;x++){ const s=(x>>3)&1; b.set(x,y,s?wl[1]:wl[2]); if(!s&&y%14>4&&y%14<9&&Math.abs((x&7)-3.5)+Math.abs(y%14-6.5)<3) b.set(x,y,wl[1]); }
  for(let x=0;x<W;x++){ b.rect(x,46,1,16,x%16===0?P.wood[1]:P.wood[2]); b.set(x,46,P.wood[4]); b.set(x,47,P.wood[3]); b.rect(x,58,1,4,P.wood[1]); b.set(x,58,P.wood[3]); } b.rect(0,0,W,3,P.wood[1]); b.rect(0,3,W,1,P.wood[3]);
  planks(b,0,62,W,118,P.wood); b.rect(0,62,W,2,P.wood[0]);
  // 扉と窓
  b.rect(40,8,34,55,P.wood[0]); b.rect(42,10,30,53,P.wood[3]); b.rect(42,10,2,53,P.wood[4]); b.box(47,14,20,18,P.wood[2],P.wood[1]); b.box(47,37,20,20,P.wood[2],P.wood[1]); b.rect(67,34,3,3,P.gold[3]); b.ell(57,23,6,6,P.green[2]); b.ell(57,23,3,3,P.wood[2]); b.rect(56,28,3,3,P.red[3]);
  b.rect(88,8,30,30,P.wood[1]); for(let y=10;y<36;y++) for(let x=90;x<116;x++) b.ramp(x,y,['#26356b','#3c5a96','#6f93c4'],(y-10)/26); b.rect(102,10,2,26,P.wood[4]); b.rect(90,22,26,2,P.wood[4]); b.rect(86,37,34,2,P.snow[3]);
  for(let y=6;y<44;y++) for(const [x,d] of [[82,0],[115,0]]) for(let i=0;i<8;i++) b.ramp(x+i,y,P.green.slice(0,4),Math.sin(i*1.7)*.4+.5);
  // 暖炉
  const br=(x,y,w,h)=>{ for(let j=0;j<h;j++) for(let i=0;i<w;i++){ const r=j>>2,o=(r&1)*4; b.set(x+i,y+j,(j&3)===3||((i+o)&7)===7?'#4a2430':rnd(r*7+((i+o)>>3))>.5?'#94504a':'#7e4040'); } };
  br(134,33,52,31); b.rect(145,42,30,22,P.ink); b.rect(143,40,34,3,P.stone[2]); b.rect(143,40,34,1,P.stone[3]); b.rect(140,62,40,4,P.stone[1]); b.rect(140,62,40,1,P.stone[3]);
  b.rect(126,31,68,4,P.wood[4]); b.rect(126,34,68,2,P.wood[2]); b.rect(126,31,68,1,'#f2cf98');
  for(const [x,c] of [[137,P.red[3]],[180,P.green[3]]]) { b.rect(x,36,5,8,c); b.rect(x,42,8,4,c); b.rect(x-1,35,7,2,P.snow[4]); }
  hole(b,138,31,'star'); b.rect(184,13,3,3,P.gold[1]);
  b.box(158,10,14,12,P.gold[2],P.wood[1]); b.rect(160,12,10,8,P.blue[2]); b.poly([[160,20],[165,14],[170,20]],P.snow[3]);
  hole(b,106,62,'moon'); hole(b,24,62); hole(b,208,62,'star');
  // 食器棚
  b.box(244,25,62,43,P.wood[2],P.ink2); b.rect(242,24,66,3,P.wood[4]); b.rect(247,29,56,15,P.wood[0]); for(let i=0;i<5;i++){ b.ell(253+i*11,37,4,4,P.snow[3]); b.ell(253+i*11,37,2,2,i&1?P.red[3]:P.blue[2]); } b.rect(247,43,56,2,P.wood[4]); b.box(248,47,26,18,P.wood[3],P.wood[1]); b.box(276,47,26,18,P.wood[3],P.wood[1]); b.rect(270,55,2,3,P.gold[3]); b.rect(278,55,2,3,P.gold[3]);
  hole(b,295,24,'moon');
  // じゅうたん
  b.box(128,102,82,50,P.red[1],P.ink2); b.box(131,105,76,44,P.red[2],P.gold[1]); b.box(136,109,66,36,P.green[1],P.gold[1]); for(let i=0;i<5;i++) mark(b,'star',146+i*12,112,P.gold[2]); for(let i=0;i<5;i++) mark(b,'star',146+i*12,137,P.gold[2]); for(let x=129;x<209;x+=3){ b.rect(x,152,1,3,P.gold[2]); b.rect(x,99,1,3,P.gold[2]); }
  // すみのツリー
  tree(b,294,78,138,0,20); b.box(286,136,17,9,P.wood[2],P.ink2);
  return b; }
const LIGHT_LIVING=()=>lightMap([.6,.5,.62],[[276,20,50,28,[1.05,.95,.85]],[160,18,60,34,[1.15,1,.85]],[160,66,130,96,[1.22,1.02,.8]],[290,112,56,60,[1.08,1,.86]],[74,100,84,60,[.95,.86,.8]]]);
function table(b,x,y){ b.rect(x+4,y-14,4,16,P.wood[1]); b.rect(x+62,y-14,4,16,P.wood[1]); b.box(x,y-34,70,22,P.snow[3],P.ink2); b.rect(x+1,y-18,68,5,P.snow[2]); for(let i=0;i<68;i++) if((i>>2)&1) b.rect(x+1+i,y-15,1,2,P.red[3]); b.rect(x+28,y-33,14,19,P.red[3]); b.rect(x+28,y-18,14,5,P.red[2]);
  b.ell(x+14,y-26,8,4,P.snow[4]); b.ell(x+14,y-26,5,2,P.wood[4]); b.ell(x+56,y-26,8,4,P.snow[4]); b.ell(x+56,y-27,4,2,P.green[3]); b.rect(x+34,y-37,3,10,P.snow[4]); b.rect(x+34,y-41,3,4,P.gold[3]); b.rect(x+35,y-42,1,3,P.gold[4]); }
function chair(b,x,y){ const c=['#3b2c5c','#574180','#7a62a4']; b.box(x-16,y-34,32,30,c[1],P.ink2); b.rect(x-14,y-33,28,3,c[2]); b.box(x-20,y-20,9,20,c[2],P.ink2); b.box(x+11,y-20,9,20,c[0],P.ink2); b.rect(x-10,y-10,20,9,c[1]); b.rect(x-10,y-10,20,1,c[2]); }
function uncle(b,x,y){ chair(b,x,y); const s=person(CAST.uncle); const u=new Buf(40,44); u.blit(s,0,0); b.blit(u,x-20,y-50); b.box(x-12,y-23,24,15,P.snow[3],P.ink2); b.rect(x,y-22,1,13,P.snow[1]); for(let i=0;i<4;i++){ b.rect(x-9,y-20+i*3,7,1,P.stone[2]); b.rect(x+3,y-20+i*3,6,1,P.stone[2]); } b.rect(x-13,y-17,3,4,P.skin[2]); b.rect(x+10,y-17,3,4,P.skin[2]); }
function train(b,x,y,t){ const o=Math.round(Math.sin(t*1.5)*8); b.rect(x-14,y+1,40,1,P.stone[2]); b.box(x+o,y-7,8,7,P.red[3],P.ink2); b.box(x+7+o,y-5,8,5,P.green[3],P.ink2); b.rect(x+12+o,y-8,2,3,P.ink2); b.rect(x+2+o,y-5,3,2,P.gold[3]); }
function catSleep(t){ const b=new Buf(44,26),A='#2d2738',B='#443b52',C='#62566e',r=Math.sin(t*2)>0?1:0; b.ell(25,16-r,15,8+r,B); b.ell(28,19,13,5,A); b.ell(23,10-r,8,3,C); b.ell(11,17,8,6,B); b.poly([[4,14],[5,6],[11,12]],B); b.poly([[12,12],[17,6],[19,15]],A); b.rect(6,17,4,1,P.ink); b.rect(13,17,4,1,P.ink); b.rect(11,19,2,1,'#c57a86'); for(let i=0;i<20;i++) b.rect(16+i,22+Math.round(Math.sin(i/5)),2,2,C); return b.outline(P.ink); }
function key(b,x,y){ const k=new Buf(18,10); k.ell(4.5,4.5,3,3,P.gold[3]); k.rect(4,4,2,2,P.ink2); k.rect(8,4,8,2,P.gold[2]); k.rect(12,6,2,2,P.gold[2]); k.rect(15,6,1,2,P.gold[2]); k.set(3,2,P.gold[4]); b.blit(k.outline(P.wood[0]),x-8,y-5); }
function fire(b,t){ for(let i=0;i<11;i++){ const h=6+Math.sin(t*7+i*1.9)*3+Math.sin(i/10*Math.PI)*7; b.rect(149+i*2,62-h,2,h,P.red[4]); b.rect(149+i*2,62-h*.65,2,h*.65,P.gold[2]); if(i>2&&i<8) b.rect(149+i*2,62-h*.35,2,h*.35,P.gold[4]); } b.rect(148,60,24,3,P.wood[1]); }
