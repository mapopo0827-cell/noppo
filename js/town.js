// 夜の広場: 背景・人・親分猫・匂い
function shopFront(b,x,w,pl,sign,seed){ const tim=P.wood[1]; b.rect(x,0,w,62,pl[1]); b.rect(x+w-6,0,6,62,pl[0]); b.rect(x,0,w,3,tim); b.rect(x,22,w,4,tim); b.rect(x,26,w,1,pl[0]); b.rect(x,0,3,62,tim); b.rect(x+w-3,0,3,62,tim);
  for(let i=0;i<3;i++){ const wx=x+9+i*(w-18-13)/2; b.rect(wx,5,13,15,tim); b.rect(wx+1,6,11,13,rnd(seed+i)>.3?P.gold[2]:P.blue[1]); b.rect(wx+1,6,11,5,rnd(seed+i)>.3?P.gold[3]:P.blue[2]); b.rect(wx+6,6,1,13,tim); b.rect(wx-1,20,15,2,P.snow[4]); }
  b.rect(x+8,33,w-38,20,tim); b.rect(x+10,35,w-42,16,P.gold[2]); b.rect(x+10,35,w-42,6,P.gold[3]); for(let i=0;i<w-44;i+=6) b.rect(x+12+i,45+((i/6)&1),4,6-((i/6)&1),[P.red[3],P.wood[3],P.green[3]][(i/6)%3]); b.rect(x+10,51,w-42,2,P.wood[4]);
  b.box(x+w-25,33,17,29,P.wood[2],tim); b.box(x+w-22,36,11,9,P.gold[3],tim); b.ell(x+w-17,48,3,3,P.green[3]); b.set(x+w-17,51,P.red[3]); b.rect(x+w-12,53,1,2,P.gold[3]);
  for(let i=0;i<w-34;i++){ const s=(i>>2)&1; b.rect(x+6+i,27,1,7+(((i&3)===1||(i&3)===2)?1:0),s?sign:P.snow[3]); } b.rect(x+6,26,w-34,2,P.snow[4]); b.rect(x,60,w,3,P.stone[1]); }
function lamp(b,x,y){ b.ell(x+1,y,6,2,P.stone[0]); b.rect(x,y-42,2,42,P.ink2); b.rect(x-2,y-4,6,4,P.ink2); b.rect(x+1,y-40,1,36,P.stone[1]); b.poly([[x-4,y-54],[x+6,y-54],[x+4,y-43],[x-2,y-43]],P.ink2); b.rect(x-2,y-52,6,8,P.gold[3]); b.rect(x,y-51,2,6,P.gold[4]); b.rect(x-4,y-56,10,2,P.snow[4]); b.rect(x-3,y-30,8,2,P.green[2]); b.rect(x-1,y-28,4,3,P.red[3]); }
function crate(b,x,y,w=18,h=16){ b.box(x,y,w,h,P.wood[3],P.ink2); b.rect(x+1,y+1,w-2,4,P.wood[4]); b.line(x+2,y+6,x+w-4,y+h-3,P.wood[2],2); b.rect(x+1,y+5,w-2,1,P.wood[1]); b.rect(x+1,y+1,w-2,2,P.snow[4]); }
function bgTown(){ const b=new Buf();
  // 石だたみ
  for(let y=60;y<H;y++) for(let x=0;x<W;x++){ const q=y+Math.round(Math.sin(x/320*Math.PI)*9),r=Math.floor(q/5),o=(r&1)*4+Math.floor(rnd(r)*3),k=Math.floor((x+o)/8),yy=q%5,xx=(x+o)%8,v=rnd(r*17+k*5); let c=v>.72?'#9389a0':v>.3?'#867c96':'#7b728c'; if(yy===0&&xx>1&&xx<6) c='#a096ab'; if(yy===4||xx===7||((xx===0||xx===6)&&(yy===0||yy===3))) c='#675f7b';
    const s=Math.sin(x*.043+1)*Math.cos(y*.071+x*.012)+Math.sin(x*.021+y*.05)*.6; if(s+(bay(x,y)-.5)*.16>.55) c=s>.75?P.snow[3]:P.snow[2]; b.set(x,y,c); }
  shopFront(b,0,92,['#b9925c','#dcb77b'],P.red[3],2); shopFront(b,92,84,['#a98a86','#cfb0a4'],P.green[3],5); b.rect(176,0,34,62,P.ink); for(let y=0;y<62;y++) for(let x=176;x<210;x++) b.ramp(x,y,[P.night,P.dusk,'#5c6c9c'],y/70); b.rect(184,20,18,42,P.night); b.rect(190,30,4,5,P.gold[3]); shopFront(b,210,110,['#7f99a8','#a9c1c6'],P.blue[2],9);
  for(let x=0;x<W;x++) if(x<176||x>209) b.rect(x,60,1,3+Math.round(Math.sin(x*.2)+rnd(x>>2)*2),P.snow[4]);
  // 電飾
  for(let i=0;i<44;i++){ const x=i*7.5,y=18+Math.sin((i%11)/10*Math.PI)*9; b.rect(x,y,7,1,P.ink2); b.rect(x+2,y+1,2,3,[P.gold[4],P.red[4],P.green[5],'#9ad4ee'][i%4]); }
  // チーズ屋: 看板、日よけの上の穴、星の穴
  b.rect(172,24,1,6,P.ink2); b.box(160,29,16,14,P.wood[3],P.ink2); b.blit(cheese(0),158,28);
  hole(b,121,26,'star'); hole(b,84,62,'star');
  return b; }
const LIGHT_TOWN=()=>lightMap([.5,.5,.82],[[108,66,62,80,[1.22,1.08,.86]],[232,84,84,72,[1.2,1.1,.88]],[302,72,58,72,[1.2,1.05,.84]],[34,50,44,40,[1.12,.98,.82]],[30,126,46,34,[.86,.82,.98]],[124,20,56,22,[1.1,1,.95]],[193,70,30,26,[.8,.78,1]]]);
const TREE=[]; function townTree(i){ if(!TREE[i]){ const b=TREE[i]=new Buf(); tree(b,232,26,128,i*1.4+.3,42); b.box(217,126,31,12,P.wood[2],P.ink2); b.rect(218,127,29,2,P.wood[4]); b.rect(231,20,3,11,P.gold[3]); b.rect(227,24,11,3,P.gold[3]); b.rect(229,22,7,7,P.gold[3]); b.rect(231,23,3,4,P.gold[4]); for(const [x,y,c] of [[250,131,P.blue[2]],[259,136,P.green[3]]]){ b.box(x,y,12,10,c,P.ink2); b.rect(x+5,y+1,2,8,P.gold[3]); b.rect(x+1,y+1,10,1,P.snow[4]); } } return TREE[i]; }
let BOSS; function bossCat(){ if(BOSS) return BOSS; const b=BOSS=cat({A:'#4a2a26',B:'#7d4a30',C:'#b0733f'}); for(const [x,y,h] of [[20,18,7],[25,17,8],[30,18,7],[35,20,5]]) b.rect(x,y,2,h,'#4a2a26'); b.line(16,9,13,19,'#e8b9a0'); b.rect(3,6,2,3,null); return b; }
const BOX={x:198,y:152};
function giftBox(b,x,y,full,t){ if(full){ const h=new Buf(24,18); const c=bossCat(); for(let j=0;j<18;j++) for(let i=0;i<24;i++) if(c.has(i,j)){ const k=(j*c.w+i)*4,m=(j*24+i)*4; for(let n=0;n<4;n++) h.d[m+n]=c.d[k+n]; } h.rect(7,13,3,3,'#7d4a30'); h.rect(14,13,3,3,'#7d4a30'); h.rect(7,15,3,1,P.ink); h.rect(14,15,3,1,P.ink); b.blit(h,x-13,y-26+(Math.sin(t*2)>0?1:0)); }
  else { b.box(x-15,y-15,30,8,P.wood[0],P.ink2); }
  b.box(x-15,y-12,30,13,P.red[3],P.ink2); b.rect(x-14,y-11,28,1,P.red[4]); b.rect(x-2,y-11,4,11,P.gold[3]); b.rect(x+10,y-11,4,11,P.red[2]); if(!full){ b.poly([[x-15,y-13],[x-22,y-17],[x-20,y-19],[x-13,y-15]],P.red[2]); b.poly([[x+14,y-13],[x+21,y-17],[x+19,y-19],[x+12,y-15]],P.red[2]); } }
function smellFx(b,s,t){ const a=Math.min(1,s.t/3)*Math.min(1,s.age*2); // 届く範囲の輪と、ゆらゆら広がる湯気
  for(let i=0;i<150;i++){ const g=i/150*Math.PI*2,w=Math.sin(g*9+t*3)*1.5; if((i+Math.floor(t*8))%5<4&&s.y+Math.sin(g)*62>66) mix(b,s.x+Math.cos(g)*(SMELL-2+w),s.y+Math.sin(g)*(SMELL-2+w),'#b4ffe6',.85*a,true); }
  for(let k=0;k<9;k++){ const g=k/9*Math.PI*2+.3; for(let q=0;q<26;q++){ const r=((t*16+k*19)%46)+q*.55,v=Math.sin(q*.55+t*4+k)*2.2,x=s.x+Math.cos(g)*r-Math.sin(g)*v,y=s.y-4+Math.sin(g)*r*.8+Math.cos(g)*v,f=Math.sin(q/25*Math.PI)*(1-r/64)*a; mix(b,x,y,'#c8ffe8',Math.min(1,f*1.5),true); mix(b,x+1,y,'#6cc7c0',Math.min(1,f*1.2),true); } }
  b.blit(cheese(2),s.x-10,s.y-13); }
