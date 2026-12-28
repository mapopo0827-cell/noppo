// タイトル画面: 夕暮れのあと、5階のバルコニーから見る広場のツリー
function house(b,x,base,w,pl,rf,seed,s=0){ const fh=15,top=base-fh*3,rh=Math.round(w*.62),tim=P.wood[s?2:1];
  // 屋根（正面切妻）
  b.poly([[x-3,top],[x+w/2,top-rh],[x+w+2,top]],rf[0]); b.poly([[x+2,top],[x+w/2,top-rh+6],[x+w-3,top]],pl[1]);
  for(let i=0;i<=w/2+3;i++){ const y=top-Math.round(i*rh/(w/2+3)); const t=2+(rnd(seed+i)>.6?1:0); b.rect(x-3+i,y-t,1,t+1,P.snow[4]); b.rect(x+w+2-i,y-t,1,t+1,P.snow[2]); }
  b.rect(x,top,w,fh*3,pl[1]); b.rect(x+w-5,top,5,fh*3,pl[0]); 
  b.line(x+w/2-1,top-rh+8,x+w/2-1,top,tim); b.rect(x+5,top-6,w-10,1,tim);
  b.box(Math.round(x+w/2)-4,top-13,7,7,P.gold[3],tim);
  for(let f=0;f<3;f++){ const y=top+f*fh; b.rect(x-1,y,w+2,2,tim); b.rect(x-1,y+2,w+2,1,pl[0]);
    b.rect(x,y,1,fh,tim); b.rect(x+w-1,y,1,fh,tim);
    const n=Math.max(2,Math.floor(w/13)),g=w/n;
    for(let i=0;i<n;i++){ const wx=Math.round(x+g*i+g/2-3); const lit=rnd(seed*7+f*3+i)>.34;
      if(f===2&&i===(seed%n)){ b.box(wx-1,y+4,8,11,P.wood[2],tim); b.ell(wx+2,y+7,2,2,P.green[3]); b.set(wx+2,y+9,P.red[3]); continue; }
      b.rect(wx-1,y+4,8,8,tim); b.rect(wx,y+5,6,6,lit?P.gold[2]:P.blue[1]); b.rect(wx,y+5,6,3,lit?P.gold[3]:P.blue[2]); b.rect(wx+3,y+5,1,6,tim); b.rect(wx-1,y+12,8,1,P.snow[4]);
      if(f<2&&i<n-1) { const bx=Math.round(x+g*(i+1)); b.line(bx-1,y+3,bx+1,y+fh-1,tim); }
    }
    if(f===1) for(const [a,c] of [[x+1,1],[x+w-2,-1]]) b.line(a,y+fh-1,a+c*3,y+3,tim); }
}
function tree(b,cx,top,base,t,half){ const h=base-top; b.rect(cx-3,base-4,7,8,P.wood[1]); b.rect(cx-3,base-4,2,8,P.wood[2]);
  const tiers=8; for(let k=tiers-1;k>=0;k--){ const y0=top+k*h/tiers*.94,y1=y0+h/tiers*1.75,w1=half*(k+1.25)/(tiers+.25);
    for(let y=Math.floor(y0);y<=y1;y++){ const v=(y-y0)/(y1-y0),ww=w1*(.22+.78*v); for(let x=-Math.ceil(ww);x<=ww;x++){ const n=rnd(x*3.1+k*17); if(y>y1-3-n*0+Math.abs(x)/w1*-1+ (n>.5?1:-2)+2) continue;
      const s=.62-x/w1*.42-v*.42+(n-.5)*.34; b.ramp(cx+x,y,P.green.slice(0,5),s); } }
    for(let x=-Math.floor(w1*.75);x<w1*.45;x++) if(rnd(x*5+k*31)>.62) b.rect(cx+x,Math.round(y1-3-Math.abs(x)*.12),2,1,P.snow[x<0?4:2]);
  }
  for(let k=1;k<tiers;k++){ const w=half*(k+.7)/(tiers+.3), y=top+(k+.95)*h/tiers*.94; const n=2+k; for(let i=0;i<n;i++){ const u=(i+.5)/n*2-1+(rnd(k*9+i)-.5)*.12, x=Math.round(cx+u*w*.86), yy=Math.round(y+(1-u*u)*3);
      const kind=(i*2+k)%5; if(kind===0){ b.rect(x-1,yy,3,3,P.red[3]); b.set(x-1,yy,P.red[5]); b.set(x+1,yy+2,P.red[1]); } else if(kind===2){ b.rect(x-1,yy,3,3,P.gold[2]); b.set(x-1,yy,P.gold[4]); }
      else { const on=Math.sin(t*2.2+i*2.3+k*1.7)>-.35; b.rect(x,yy,2,2,on?P.gold[4]:P.gold[1]); if(on){ b.set(x-1,yy,P.gold[2]); b.set(x+2,yy+1,P.gold[2]); b.set(x,yy-1,P.gold[2]); b.set(x+1,yy+2,P.gold[2]); } } } }
  const sy=top-1; b.rect(cx-1,sy-5,3,11,P.gold[3]); b.rect(cx-5,sy-1,11,3,P.gold[3]); b.rect(cx-3,sy-3,7,7,P.gold[3]); b.rect(cx-1,sy-2,3,4,P.gold[4]); b.set(cx-3,sy+3,P.gold[2]); b.set(cx+3,sy+3,P.gold[2]);
  if(Math.sin(t*1.6)>.3) for(const [i,j] of [[-8,0],[8,0],[0,-8]]) b.rect(cx+i,sy+j,1,1,P.gold[4]);
}
function noppoBack(b,x,y,t){ // 手すりに座る後ろ姿（x,y=おしりの中央の下）
  const s=new Buf(40,50),F=P.fur,c=18,look=Math.sin(t*.7)>.75?1:0,hx=c+look;
  for(let i=0;i<12;i++){ const X=Math.round(c+5+i*.5+Math.sin(i/3.5+t*1.1)*1.6*(i/12)); s.rect(X,30+i,3,2,P.ink2); s.set(X+1,30+i,NP.p); s.set(X+1,31+i,NP.p); }
  const q=new Buf(40,50); q.ell(c,24,5.7,6.5,(X)=>X<c-3?F[3]:X>c+2?F[1]:F[2]); q.ell(c-4,30,2,1.5,F[2]); q.ell(c+4,30,2,1.5,F[1]);
  for(const d of [-1,1]){ q.ell(hx+d*6.5,9,3.8,3.8,d>0?F[1]:F[2]); q.ell(hx+d*6.5-1,8.5,2.5,2.5,d>0?F[2]:F[3]); }
  q.ell(hx,13.5,5.8,5.8,(X,Y)=>X+Y*.4<hx+2?F[3]:X>hx+3?F[1]:F[2]);
  q.rect(c-5,18,11,2,P.red[3]); q.rect(c+3,18,3,2,P.red[2]); q.rect(c-4,18,4,1,P.red[4]); q.rect(c+1,20,2,5,P.red[3]); q.set(c+2,24,P.red[2]); q.outline(P.ink2); s.blit(q,0,0);
  for(let i=0;i<s.d.length;i+=4) if(s.d[i+3]){ const rim=.86+Math.max(0,Math.min(1,((i/4)%40-c+2)/10))*.24; s.d[i]*=.9*rim; s.d[i+1]*=.82*rim; s.d[i+2]*=.95; }
  b.blit(s,x-c,y-31); }
// 色を重ねる（a=濃さ。4段＋網点でドット絵らしく）
function mix(b,x,y,c,a,smooth){ x=Math.round(x);y=Math.round(y); if(x<0||y<0||x>=b.w||y>=b.h||a<=0) return; if(!smooth){ const v=Math.min(1,a)*8,f=Math.floor(v); a=(f+(v-f>bay(x,y)?1:0))/8; } const i=(y*b.w+x)*4,q=rgb(c); for(let n=0;n<3;n++) b.d[i+n]+=(q[n]-b.d[i+n])*a; }
function glow(b,x,y,rx,ry,c,a){ for(let j=-ry;j<=ry;j++) for(let i=-rx;i<=rx;i++){ const d=Math.hypot(i/rx,j/ry); if(d<1) mix(b,x+i,y+j,c,(1-d)**1.5*a); } }
const DUSK=['#101a42','#1a2a58','#304470','#53688a','#8794a0','#c6b699','#eed8b0'];
const FIR=['#07161f','#0c2630','#143b3b','#215245','#3b7350'];
function treeNear(b,cx,top,bottom,slope){ // 上のほうだけが見える、近くの大きなツリー。枝先が垂れる房を上へ重ねていく
  const gap=10; for(let y0=bottom+gap;y0>=top;y0-=gap){ const k=Math.round((y0-top)/gap),w=5+(y0-top)*slope,n=Math.max(3,Math.round(w/3.6));
    for(let y=y0-gap*1.6;y<y0;y++){ const u=(y-(y0-gap*1.6))/(gap*1.6),ww=w*(.76+.2*u); for(let x=-ww;x<=ww;x++) if(y>top) b.ramp(Math.round(cx+x),Math.round(y),FIR,.34-u*.24-x/w*.1+(rnd(Math.round(x)*3+k*11)-.5)*.16); }
    for(let i=0;i<=n;i++){ const u=i/n*2-1,x=cx+u*w*.93+(rnd(i+k*13)-.5)*4,y=y0-3+(1-Math.abs(u))*5+(rnd(i*7+k)-.5)*5,L=4+rnd(i+k*5)*3.4; // 房ひとつ
      for(let q=-6;q<=6;q++){ const l=L*(1-Math.abs(q)/8)+rnd(q+i*17+k)*3; for(let j=0;j<l;j++){ const sx=x+q*(.75+j*.05)+u*j*.45,sy=y-6+j+Math.abs(q)*.3; b.ramp(Math.round(sx),Math.round(sy),FIR,.78-j/l*.5-q*.022-u*.12+(rnd(q*5+i*3+k*7)-.5)*.3); } }
      if(rnd(i*3+k*19)>.45) for(let q=-3;q<3;q++) b.set(x+q,y-6+Math.abs(q)*.4,q<1?'#b9c6e6':'#7f8fc0'); } } }
function treeLights(b,cx,top,bottom,slope,t){ const gap=10,G2=P.gold;
  for(let k=1;top+k*gap<bottom+gap;k++){ const y0=top+k*gap,w=5+(k*gap)*slope,n=2+Math.floor(k*.95);
    for(let i=0;i<n;i++){ const u=(i+.5)/n*2-1+(rnd(k*9+i)-.5)*.16,x=Math.round(cx+u*w*.84),y=Math.round(y0-2+(1-u*u)*5),q=(i*2+k)%5;
      if(q===0||q===3){ const c=q?[G2[0],G2[1],G2[2],G2[4]]:[P.red[0],P.red[2],P.red[3],P.red[5]]; b.set(x,y,G2[1]); b.rect(x-1,y+1,3,3,c[1]); b.rect(x-1,y+1,2,2,c[2]); b.set(x-1,y+1,c[3]); b.rect(x-1,y+4,3,1,c[0]); }
      else { const on=.55+.45*Math.sin(t*1.7+i*2.3+k*1.7); glow(b,x,y,6,5,'#ffb347',.5*on); b.rect(x-1,y,3,1,G2[3]); b.rect(x,y-1,1,3,G2[3]); b.set(x,y,on>.35?'#fffbe0':G2[3]); } } }
  const y=top-6; glow(b,cx,y,24,21,'#ffc766',.6); const R=6.6; for(let i=0;i<5;i++){ const a=-Math.PI/2+i*Math.PI*.4,p=r=>o=>[cx+Math.cos(a+o)*r,y+Math.sin(a+o)*r]; const tip=p(R)(0),l=p(R*.45)(-Math.PI*.2),r=p(R*.45)(Math.PI*.2); b.poly([[cx,y],l,tip],G2[4]); b.poly([[cx,y],tip,r],G2[2]); } b.rect(cx-1,y-1,3,3,G2[3]); b.set(cx-1,y-1,'#ffffff'); }
function shootingStar(b,t){ for(const [per,off,x0,y0,dx,dy] of [[6.5,.6,176,51,-112,38],[11,6,268,46,-34,24]]){ const k=((t+off)%per)/1.1; if(k>1) continue; const hx=x0+dx*k,hy=y0+dy*k,a=Math.sin(Math.min(1,k*1.15)*Math.PI)**.5||0; for(let i=60;i>=0;i--){ const f=1-i/60; mix(b,hx-dx*i/125,hy-dy*i/125,i<9?'#ffffff':'#ffd9e6',a*f,true); if(i<26) mix(b,hx-dx*i/125,hy-dy*i/125+1,'#ffd9e6',a*f*.6,true); } glow(b,hx,hy,5,5,'#ffffff',a*.7); b.set(hx,hy,'#ffffff'); } }
// 題名の文字（書体と大きさ）
let LOGO=[["Noppo's",14,{}],['Christmas Magic',31,{}]];
let outside; // 動かない外の景色は一度だけ描く
const LIFT=8;
function drawOutside(){ const b=new Buf(W,H+LIFT);
  for(let y=0;y<H+LIFT;y++) for(let x=0;x<W;x++) b.ramp(x,y,DUSK,(y-LIFT)/134+.02);
  for(const [x,y,w,h] of [[98,106,22,2],[118,110,30,1],[236,98,19,2],[250,102,22,1],[80,93,14,1]]){ b.ell(x,y,w,h,'#6f7488'); b.ell(x+3,y+1,w-6,h-1,'#a89c96'); }
  // 遠くの街
  const f1='#4d5a7c',f2='#33406a'; b.rect(77,112,8,60,f1); b.poly([[75,113],[81,90],[86,113]],f1); b.rect(81,86,1,6,f1); b.rect(80,88,3,1,f1); b.rect(80,116,2,3,P.gold[2]);
  for(let x=40;x<290;x+=11){ const h=rnd(x)*8; b.rect(x,129-h,12,60,f1); b.poly([[x-1,129-h],[x+6,121-h],[x+12,129-h]],'#8f9ab8'); b.poly([[x+1,130-h],[x+6,124-h],[x+10,130-h]],f1); if(rnd(x+3)>.3) b.rect(x+4,132-h,2,2,P.gold[2]); }
  for(let x=32;x<290;x+=14){ const h=rnd(x+50)*6; b.rect(x,139-h,15,60,f2); b.poly([[x-1,140-h],[x+7,131-h],[x+15,140-h]],'#a3b0d2'); b.poly([[x+1,141-h],[x+7,134-h],[x+13,141-h]],f2); for(let i=0;i<2;i++) if(rnd(x+i*9)>.3) b.rect(x+3+i*6,143-h,2,2,P.gold[i%2?2:3]); }
  // 手前の家（目の高さより屋根が低い）
  const n=new Buf(W,H+LIFT),cr=['#d8c39f','#f0e2c2'],pk=['#c98f7c','#e6b59a'],bl=['#8fa9b5','#b9d0d3'],ye=['#d3a655','#eec77a'];
  house(n,48,203,27,ye,['#8a4a42'],3); house(n,77,206,27,cr,['#59506b'],5); house(n,106,208,26,bl,['#59506b'],6); house(n,240,204,28,pk,['#8a4a42'],8);
  for(let i=0;i<n.d.length;i+=4) if(n.d[i+3]){ const r=n.d[i],g=n.d[i+1],l=n.d[i+2]; if(r>225&&g>150&&l<100) continue; n.d[i]=r*.44; n.d[i+1]=g*.47; n.d[i+2]=l*.68+12; } b.blit(n,0,0);
  for(let i=0;i<n.d.length;i+=4) if(n.d[i]>225&&n.d[i+1]>200&&n.d[i+2]<110&&(i/4)%7===0) glow(b,(i/4)%W,Math.floor(i/4/W),7,6,'#ff9d3c',.1);
  glow(b,196,190,120,46,'#ffa04d',.42); // 広場の明かりが下からもれる
  treeNear(b,192,95,H+LIFT,.47); const o=new Buf(); o.d.set(b.d.subarray(LIFT*W*4)); return o; }
const drape=(b,right,t)=>{ // 内側の白いレース → 外側の濃いカーテン
  for(let y=0;y<H;y++){ const sw=Math.sin(t*.8+y*.02)*2.5*(y/H)+Math.sin(t*.47+y*.035)*1.5*(y/H),w=70+(y/H)**2*7+sw; for(let x=38;x<w;x++){ const u=(x-38)/(w-38),f=Math.sin(u*22+Math.sin(y*.022)*.6)*.5+.5,X=right?W-1-x:x; let a=.16+f*.27+(u>.95?.18:0); if(y%12===6&&(x+(y/12|0)*4)%9===0) a+=.14; mix(b,X,y,f>.45?'#cfcbe6':'#8a86b0',a); } }
  for(let y=0;y<H;y++){ const w=45+Math.sin(y*.013+1)*2+(y/H)*3; for(let x=0;x<w;x++){ const u=x/w,f=Math.sin(u*36+Math.sin(y*.018)*.5)*.5+.5; b.ramp(right?W-1-x:x,y,['#050814','#0a1024','#101a38','#18264c','#213462'],.06+f*.62+(x>w-2?.25:0)); } } };
function lampLight(b,x,y,t){ const p=1+Math.sin(t*1.3)*.02; glow(b,x,y,74,82,'#e8721f',.4*p); glow(b,x,y,32,35,'#ffa347',.5*p); }
function sceneTitle(t=0){ outside??=drawOutside(); const b=new Buf().copy(outside);
  for(let i=0;i<54;i++){ const x=40+rnd(i)*240,y=rnd(i+70)*66,a=(1-y/76)*(.6+.4*Math.sin(t*1.4+i*2)); if(Math.abs(x-192)<9&&y>72||x>96&&x<226&&y>12&&y<50) continue; mix(b,x,y,'#ffffff',a,true); if(i%11===0){ for(const [p,q] of [[1,0],[-1,0],[0,1],[0,-1]]) mix(b,x+p,y+q,'#cfd4ff',a*.45,true); } }
  shootingStar(b,t); 
  treeLights(b,192,95-LIFT,180,.47,t);
  for(let i=0;i<34;i++){ const y=(rnd(i+7)*180+t*(5+rnd(i)*6))%180; b.rect(40+rnd(i+31)*240+Math.sin(t*.8+i)*4,y,1,1,i%3?'#cfd0ee':'#ffffff'); }
  // バルコニーの手すり（鉄の飾りと、雪の積もった笠木）
  const I='#130d1f',I2='#3c3154'; for(let x=44;x<278;x+=7){ b.rect(x,136,1,44,I); const c=x+4; b.rect(c-1,138,3,1,I); b.rect(c-2,139,1,2,I); b.rect(c+2,139,1,2,I); b.rect(c-1,141,3,1,I); b.rect(c,142,1,38,I); b.set(c,139,P.gold[1]); }
  b.rect(40,133,240,3,'#2a2038'); b.rect(40,135,240,1,I); for(let x=40;x<280;x++){ const h=1+Math.round(rnd(x>>2)*1+Math.sin(x*.13)*.4); b.rect(x,133-h,1,h+1,'#c3c8ea'); b.set(x,133-h,'#f0efff'); }
  // ノッポとチーズ
  noppoBack(b,107,133,t); { const x=120,y=129; b.poly([[x,y],[x+7,y-4],[x+9,y]],P.gold[3]); b.rect(x,y,10,3,P.gold[2]); b.set(x+2,y+1,P.gold[1]); b.set(x+6,y+1,P.gold[1]); b.line(x,y,x+7,y-4,P.gold[4]); b.rect(x,y+3,10,1,P.wood[1]); b.rect(x+10,y-1,1,4,P.wood[1]); b.rect(x-1,y,1,3,P.wood[1]); glow(b,x+5,y-1,9,7,'#ffc04d',.22); } // ノッポの中心は三分割の左下の交点（107,120）
  // 部屋の中（窓枠・カーテン・間接照明）
  for(const x of [46,270]){ b.rect(x,0,4,H,'#1c1226'); b.set(x,0,I); }
  drape(b,0,t); drape(b,1,t);
  lampLight(b,302,147,t); b.box(289,156,31,26,'#1a1a30',P.ink2); b.rect(290,156,30,1,'#8a4a30'); b.ell(302,148,7,7,'#e07a24'); b.ell(302,148,6,6,'#ffb347'); b.ell(301,148,4.5,4.5,'#ffd98a'); b.rect(299,146,4,4,'#fff1c4'); for(const y of [144,148,152]) for(let x=295;x<310;x++) if(Math.hypot(x-302,y-148)<6.5) mix(b,x,y,'#e07a24',.35,true); b.rect(299,155,7,1,P.wood[1]);
  glow(b,2,178,46,60,'#e8721f',.2);
  LOGO.forEach(([str,y,o])=>{ text(b,str,160,y+1,'#16224a',{center:1,...o}); text(b,str,160,y,o.c||'#f6ead0',{center:1,...o}); });
  return b; }
