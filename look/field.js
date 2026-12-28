// 屋根裏部屋・夜の広場・登場人物
function planks(b,x0,y0,w,h,cols,len=46){ for(let y=y0;y<y0+h;y++) for(let x=x0;x<x0+w;x++){ const r=(y-y0)>>3,o=Math.floor(rnd(r)*len),k=Math.floor((x+o)/len),yy=(y-y0)&7; const v=rnd(r*13+k*7);
  let c=v>.66?cols[3]:v>.3?cols[2]:cols[2]; if(yy===0) c=v>.5?cols[4]:cols[3]; if(yy===7||(x+o)%len===0) c=cols[1]; else if(rnd(Math.floor(x/7)+r*31+yy*57)>.93) c=cols[1]; if(yy===4&&((x+o)%len===2||(x+o)%len===len-2)) c=cols[0]; b.set(x,y,c); } }
function sceneRoom(t=0){ const b=new Buf(); b.rect(0,0,W,H,P.ink);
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
  for(let i=0;i<16;i++) b.set(109+rnd(i)*38,12+(rnd(i+5)*36+t*(4+i%3))%36,P.snow[4]);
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
  // 人物
  b.ell(156,112,10,3,P.red[1]); put(b,{...CAST.hero,arms:'give'},156,112,true); 
  b.ell(195,111,8,2,P.red[1]); noppo(b,187,95+(Math.sin(t*3)>.6?-1:0),'front'); b.blit(cheese(0),162,88);
  // 光: 青い夜の窓明かり + ランプ + ドアの下
  b.light([.42,.44,.72],[[128,30,46,40,[1,1.05,1.2]],[130,112,96,52,[.9,.94,1.14]],[30,104,60,60,[.72,.72,.98]],[298,74,84,70,[1.22,1.02,.74]],[230,76,34,16,[1.2,.96,.6]],[176,102,48,36,[1.12,1.03,.9]]]);
  b.rect(292,63,10,8,P.gold[4]); b.poly([[292,62],[302,62],[306,71],[288,71]],P.gold[4]); b.rect(214,72,32,1,P.gold[4]);
  for(let i=0;i<9;i++){ const a=t*1.1+i*.7,k=(Math.sin(a*2)+1)/2; b.set(172+Math.cos(a)*14,95+Math.sin(a*1.2)*9,k>.5?P.gold[4]:P.gold[3]); }
  frame(b,14,133,292,45); b.rect(22,118,58,21,P.ink); b.rect(23,119,56,19,P.gold[2]); b.rect(24,120,54,17,P.red[1]); text(b,'男の子',26,119,P.snow[4]);
  text(b,'「さいごの ひとつなんだ。',22,139,P.snow[4]); text(b,'　きみだけでも おたべ、ノッポ。」',22,156,P.snow[4]); if(t%1<.6) b.poly([[293,168],[299,168],[296,172]],P.gold[3]);
  return b; }

function shopFront(b,x,w,pl,sign,seed){ const tim=P.wood[1]; b.rect(x,0,w,62,pl[1]); b.rect(x+w-6,0,6,62,pl[0]); b.rect(x,0,w,3,tim); b.rect(x,22,w,4,tim); b.rect(x,26,w,1,pl[0]); b.rect(x,0,3,62,tim); b.rect(x+w-3,0,3,62,tim);
  for(let i=0;i<3;i++){ const wx=x+9+i*(w-18-13)/2; b.rect(wx,5,13,15,tim); b.rect(wx+1,6,11,13,rnd(seed+i)>.3?P.gold[2]:P.blue[1]); b.rect(wx+1,6,11,5,rnd(seed+i)>.3?P.gold[3]:P.blue[2]); b.rect(wx+6,6,1,13,tim); b.rect(wx-1,20,15,2,P.snow[4]); }
  b.rect(x+8,33,w-38,20,tim); b.rect(x+10,35,w-42,16,P.gold[2]); b.rect(x+10,35,w-42,6,P.gold[3]); for(let i=0;i<w-44;i+=6) b.rect(x+12+i,45+((i/6)&1),4,6-((i/6)&1),[P.red[3],P.wood[3],P.green[3]][(i/6)%3]); b.rect(x+10,51,w-42,2,P.wood[4]);
  b.box(x+w-25,33,17,29,P.wood[2],tim); b.box(x+w-22,36,11,9,P.gold[3],tim); b.ell(x+w-17,48,3,3,P.green[3]); b.set(x+w-17,51,P.red[3]); b.rect(x+w-12,53,1,2,P.gold[3]);
  for(let i=0;i<w-34;i++){ const s=(i>>2)&1; b.rect(x+6+i,27,1,7+(((i&3)===1||(i&3)===2)?1:0),s?sign:P.snow[3]); } b.rect(x+6,26,w-34,2,P.snow[4]); b.rect(x,60,w,3,P.stone[1]); }
function lamp(b,x,y){ b.ell(x+1,y,6,2,P.stone[0]); b.rect(x,y-42,2,42,P.ink2); b.rect(x-2,y-4,6,4,P.ink2); b.rect(x+1,y-40,1,36,P.stone[1]); b.poly([[x-4,y-54],[x+6,y-54],[x+4,y-43],[x-2,y-43]],P.ink2); b.rect(x-2,y-52,6,8,P.gold[3]); b.rect(x,y-51,2,6,P.gold[4]); b.rect(x-4,y-56,10,2,P.snow[4]); b.rect(x-3,y-30,8,2,P.green[2]); b.rect(x-1,y-28,4,3,P.red[3]); }
function crate(b,x,y,w=18,h=16){ b.box(x,y,w,h,P.wood[3],P.ink2); b.rect(x+1,y+1,w-2,4,P.wood[4]); b.line(x+2,y+6,x+w-4,y+h-3,P.wood[2],2); b.rect(x+1,y+5,w-2,1,P.wood[1]); b.rect(x+1,y+1,w-2,2,P.snow[4]); }
function sceneTown(t=0){ const b=new Buf();
  // 石だたみ
  for(let y=60;y<H;y++) for(let x=0;x<W;x++){ const q=y+Math.round(Math.sin(x/320*Math.PI)*9),r=Math.floor(q/5),o=(r&1)*4+Math.floor(rnd(r)*3),k=Math.floor((x+o)/8),yy=q%5,xx=(x+o)%8,v=rnd(r*17+k*5); let c=v>.72?'#9389a0':v>.3?'#867c96':'#7b728c'; if(yy===0&&xx>1&&xx<6) c='#a096ab'; if(yy===4||xx===7||((xx===0||xx===6)&&(yy===0||yy===3))) c='#675f7b';
    const s=Math.sin(x*.043+1)*Math.cos(y*.071+x*.012)+Math.sin(x*.021+y*.05)*.6; if(s+(bay(x,y)-.5)*.16>.55) c=s>.75?P.snow[3]:P.snow[2]; b.set(x,y,c); }
  shopFront(b,0,92,['#b9925c','#dcb77b'],P.red[3],2); shopFront(b,92,84,['#a98a86','#cfb0a4'],P.green[3],5); b.rect(176,0,34,62,P.ink); for(let y=0;y<62;y++) for(let x=176;x<210;x++) b.ramp(x,y,[P.night,P.dusk,'#5c6c9c'],y/70); b.rect(184,20,18,42,P.night); b.rect(190,30,4,5,P.gold[3]); shopFront(b,210,110,['#7f99a8','#a9c1c6'],P.blue[2],9);
  for(let x=0;x<W;x++) if(x<176||x>209) b.rect(x,60,1,3+Math.round(Math.sin(x*.2)+rnd(x>>2)*2),P.snow[4]);
  // 電飾
  for(let i=0;i<44;i++){ const x=i*7.5,y=18+Math.sin((i%11)/10*Math.PI)*9; b.rect(x,y,7,1,P.ink2); b.rect(x+2,y+1,2,3,Math.sin(t*2+i)>-.5?[P.gold[4],P.red[4],P.green[5],'#9ad4ee'][i%4]:P.stone[1]); }
  tree(b,232,26,128,t,42); b.box(217,126,31,12,P.wood[2],P.ink2); b.rect(218,127,29,2,P.wood[4]); [[205,132,P.red[3]],[250,131,P.blue[2]],[259,136,P.green[3]]].forEach(([x,y,c])=>{ b.box(x,y,12,10,c,P.ink2); b.rect(x+5,y+1,2,8,P.gold[3]); b.rect(x+1,y+1,10,1,P.snow[4]); });
  lamp(b,108,112); lamp(b,300,122);
  crate(b,14,92); crate(b,30,98,20,17); crate(b,20,82,16,14); b.blit(cat(),2,52);
  // 人
  for(const [x,y] of [[76,128],[184,104],[176,156]]) b.ell(x+1,y,9,2,P.stone[0]);
  put(b,{hair:OR,style:'bun',dress:1,top:[P.green[1],P.green[2],P.green[3]],bottom:[P.ink],trim:P.snow[3],arms:'up',shout:1},76,128+(Math.sin(t*9)>0?-1:0));
  put(b,{hair:GY,style:'messy',top:[P.wood[1],P.wood[2],P.wood[3]],bottom:[P.stone[0],P.stone[1]],coat:1,bw:8,hat:[P.stone[0],P.stone[1],P.stone[2]],scarf:[P.gold[1],P.gold[2]]},184,104);
  put(b,{kid:1,hair:BK,style:'messy',back:1,top:[P.red[1],P.red[2],P.red[3]],bottom:[P.blue[0],P.blue[1]],hat:[P.red[1],P.red[3],P.snow[4]]},176,156);
  const hop=Math.abs(Math.sin(t*5))*3; b.ell(106,143,8,2,P.stone[0]); noppo(b,98,129-hop,'side');
  b.blit(cheese(2),126,146);
  b.light([.5,.5,.82],[[108,66,62,80,[1.22,1.08,.86]],[232,84,84,72,[1.2,1.1,.88]],[302,72,58,72,[1.2,1.05,.84]],[34,50,44,40,[1.12,.98,.82]],[108,138,40,26,[1.08,1.02,.96]]]);
  for(const [x,y] of [[108,112],[300,122]]) { b.rect(x-2,y-52,6,8,P.gold[4]); }
  b.rect(231,20,3,11,P.gold[3]); b.rect(227,24,11,3,P.gold[3]); b.rect(229,22,7,7,P.gold[3]); b.rect(231,23,3,4,P.gold[4]);
  b.rect(9,65,3,3,P.gold[4]); b.rect(16,65,3,3,P.gold[4]); b.rect(10,65,1,3,P.ink); b.rect(17,65,1,3,P.ink);
  for(let i=0;i<60;i++){ const y=(rnd(i+7)*180+t*(9+rnd(i)*9))%180,x=(rnd(i+31)*330+Math.sin(t*.8+i)*5); b.rect(x,y,i%6===0?2:1,i%6===0?2:1,P.snow[4]); }
  b.rect(49,62,99,21,P.ink); b.rect(48,63,101,19,P.ink); b.rect(50,63,97,19,P.snow[4]); b.rect(49,64,99,17,P.snow[4]); b.poly([[74,82],[84,82],[77,88]],P.ink); b.rect(75,81,7,2,P.snow[4]); b.rect(77,83,3,1,P.snow[4]); text(b,'キャーッ！',52,63,P.red[2]); 
  return b; }
// 登場人物（透明の上に1体ずつ）
function sprite(k,t=0){ const b=new Buf(48,56); if(k==='noppo'){ noppo(b,14,36,Math.floor(t)%4===3?'back':'front'); } else if(k==='walk'){ noppo(b,14,38-(Math.sin(t*9)>0?1:0),'side'); } else if(k==='cat') b.blit(cat(),2,19); else if(typeof k==='number'){ const f=new Buf(20,16); f.blit(cheese(k),0,0); return f; } else put(b,CAST[k],24,52); const o=new Buf(48,46); o.blit(b,0,-10); return o; }
function sceneCast(){ const b=new Buf(); b.rect(0,0,W,H,'#d9cbb0'); ['noppo','walk','hero','girl','aunt','uncle','cousin','cat'].forEach((k,i)=>b.blit(sprite(k),4+(i%6)*52,10+Math.floor(i/6)*70)); [0,1,2].forEach(i=>b.blit(sprite(i),140+i*40,110)); return b; }
