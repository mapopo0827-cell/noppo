// ドット絵を描くための小さな道具。画面は 320x180。
const W = 320, H = 180;
const P = {
  ink:'#1b1426', ink2:'#2e2233', night:'#2b2a4c', dusk:'#3f4a7a',
  sky:['#69b1da','#86c5e2','#a6d8e8','#c6e8ea','#e6efdd','#fbe3bd'],
  wood:['#2a1822','#47282c','#6b3d33','#935c3e','#bd8351','#e2b478'],
  red:['#360d24','#5f142d','#8f2034','#bd373c','#df614c','#f59a72'],
  green:['#0d2a2e','#173f38','#256045','#3f8550','#74ad58','#b8d46c'],
  snow:['#7e97c2','#a5bddb','#cadcec','#e8f2f7','#ffffff'],
  stone:['#3c3852','#575270','#79738d','#a19aab','#c9c1c6'],
  gold:['#7a3f1d','#bd7022','#eca92f','#ffd95e','#fff3b0'],
  skin:['#9a5648','#d08a68','#f2b890','#fcdcb8'],
  fur:['#4a3d4d','#75667a','#a09099','#c9bab8','#f2e8df'],
  blue:['#1d2850','#2d4479','#4a70a8','#7fa6cd'],
};
const hex = {}; const rgb = c => hex[c] || (hex[c] = [1,3,5].map(i => parseInt(c.slice(i,i+2),16)));
const BAY = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v => (v+.5)/16);
const bay = (x,y) => BAY[(y&3)*4+(x&3)];
const rnd = n => { const s = Math.sin(n*127.1+311.7)*43758.5453; return s-Math.floor(s); };

class Buf {
  constructor(w=W,h=H){ this.w=w; this.h=h; this.d=new Uint8ClampedArray(w*h*4); }
  set(x,y,c){ x=Math.round(x); y=Math.round(y); if(!c||x<0||y<0||x>=this.w||y>=this.h) return;
    const i=(y*this.w+x)*4,[r,g,b]=rgb(c); this.d[i]=r; this.d[i+1]=g; this.d[i+2]=b; this.d[i+3]=255; }
  has(x,y){ return x>=0&&y>=0&&x<this.w&&y<this.h&&this.d[(y*this.w+x)*4+3]>0; }
  rect(x,y,w,h,c){ for(let j=0;j<h;j++) for(let i=0;i<w;i++) this.set(x+i,y+j,c); }
  box(x,y,w,h,c,line){ this.rect(x,y,w,h,line); this.rect(x+1,y+1,w-2,h-2,c); }
  line(x0,y0,x1,y1,c,t=1){ const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);
    for(let i=0;i<=n;i++) this.rect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,c); }
  ell(cx,cy,rx,ry,c){ if(rx>=3&&ry>=3){ rx+=.35; ry+=.35; } for(let y=Math.floor(cy-ry);y<=cy+ry;y++) for(let x=Math.floor(cx-rx);x<=cx+rx;x++)
    if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1) this.set(x,y,typeof c==='function'?c(x,y):c); }
  poly(p,c){ const ys=p.map(q=>q[1]); for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){ const xs=[];
    p.forEach((a,i)=>{ const b=p[(i+1)%p.length]; if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y)) xs.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1])); });
    xs.sort((a,b)=>a-b); for(let k=0;k+1<xs.length;k+=2) for(let x=Math.round(xs[k]);x<=Math.round(xs[k+1]);x++) this.set(x,y,typeof c==='function'?c(x,y):c); } }
  ramp(x,y,cols,v){ const f=Math.max(0,Math.min(.999,v))*(cols.length-1),i=Math.floor(f); this.set(x,y,f-i>.5+(bay(x,y)-.5)*.45?cols[i+1]:cols[i]); }
  spr(rows,pal,x,y,flip){ rows.forEach((r,j)=>{ for(let i=0;i<r.length;i++){ const c=pal[r[i]]; if(c) this.set(x+(flip?r.length-1-i:i),y+j,c); } }); }
  blit(b,x,y,flip){ for(let j=0;j<b.h;j++) for(let i=0;i<b.w;i++) if(b.has(i,j)){ const k=(j*b.w+i)*4, X=x+(flip?b.w-1-i:i),Y=y+j;
    if(X<0||Y<0||X>=this.w||Y>=this.h) continue; const m=(Y*this.w+X)*4; for(let n=0;n<4;n++) this.d[m+n]=b.d[k+n]; } }
  outline(c=P.ink2){ const add=[]; for(let y=0;y<this.h;y++) for(let x=0;x<this.w;x++) if(!this.has(x,y)&&(this.has(x-1,y)||this.has(x+1,y)||this.has(x,y-1)||this.has(x,y+1))) add.push([x,y]);
    add.forEach(([x,y])=>this.set(x,y,c)); return this; }
  copy(o){ this.d.set(o.d); return this; }
  // 暗がりでも主役が見えるよう、(px,py) のまわりだけ少し明るくする
  lift(m,px,py){ const q=m.slice(0),R=20; for(let y=Math.max(0,Math.round(py)-R);y<Math.min(this.h,py+R);y++) for(let x=Math.max(0,Math.round(px)-R);x<Math.min(this.w,px+R);x++){ const d=Math.hypot(x-px,y-py)/R; if(d>=1) continue; const v=Math.min(1,(1-d)*1.8)*4,f=(Math.floor(v)+(v%1>bay(x,y)?1:0))/4,k=(y*this.w+x)*3; [1.02,1,1.06].forEach((c,n)=>{ if(q[k+n]<c) q[k+n]+=(c-q[k+n])*f; }); } return q; }
  shade(m){ for(let i=0,k=0;i<this.d.length;i+=4,k+=3){ this.d[i]*=m[k]; this.d[i+1]*=m[k+1]; this.d[i+2]*=m[k+2]; } }
  // 段つきの光。amb=暗い所の色の掛け率、lights=[x,y,半径x,半径y,色の掛け率]
  light(amb,lights){ for(let y=0;y<this.h;y++) for(let x=0;x<this.w;x++){ let m=amb.slice();
      for(const [lx,ly,rx,ry,c] of lights){ let v=1-Math.hypot((x-lx)/rx,(y-ly)/ry); if(v<=0) continue; v=Math.min(1,v*1.5)*4; v=(Math.floor(v)+(v%1>bay(x,y)?1:0))/4;
        for(let n=0;n<3;n++) m[n]=Math.max(m[n],amb[n]+(c[n]-amb[n])*v); }
      const i=(y*this.w+x)*4; for(let n=0;n<3;n++) this.d[i+n]*=m[n]; } }
}

// 文字。DotGothic16 を16pxで描いて、ドットだけを取り出す（z=拡大）
const glyphs=new Map();
function glyph(s,font='DotGothic16',size=16){ const id=font+size+s; let r=glyphs.get(id); if(r) return r; const k=document.createElement('canvas'),g=k.getContext('2d',{willReadFrequently:true}),f=size+'px '+font+', DotGothic16, monospace'; g.font=f; const w=g.measureText(s).width; k.width=Math.ceil(w)+8; k.height=Math.ceil(size*1.3); g.font=f; g.textBaseline='top'; g.fillText(s,1,1);
  const d=g.getImageData(0,0,k.width,k.height).data,on=[]; for(let j=0;j<k.height;j++) for(let i=0;i<k.width;i++) if(d[(j*k.width+i)*4+3]>120) on.push([i,j]);
  r={on,w}; glyphs.set(id,r); return r; }
function text(b,s,x,y,c,o={}){ if(!s) return; const z=o.z||1,{on,w}=glyph(s,o.font,o.size);
  const X=o.center?Math.round(x-w*z/2):x;
  if(o.line) for(const [i,j] of on) b.rect(X+i*z-2,y+j*z-2,z+4,z+(o.drop||4),o.line);
  if(o.line2) for(const [i,j] of on) b.rect(X+i*z-1,y+j*z-1,z+2,z+2,o.line2);
  for(const [i,j] of on) for(let q=0;q<z;q++) b.rect(X+i*z,y+j*z+q,z,1,typeof c==='function'?c(j*z+q):c); }
// ゲーム中の文字: 絵(4倍)より細かい3倍の画素で、絵の上に重ねて描く（1文字=絵の12画素分）
const TX=[]; const tw=s=>glyph(s).w*.75;
function small(s,x,y,c,center,line){ if(s) TX.push([s,Math.round((center?x-tw(s)/2:x)*4),Math.round(y*4),c,line]); }
function drawSmall(g,dy,fade){ for(const [s,x,y,c,line] of TX){ if(line&&!(fade>0)){ g.fillStyle=line; for(const [i,j] of glyph(s).on) g.fillRect(x+i*3-3,y+j*3-3+dy,9,9); } g.fillStyle=c; for(const [i,j] of glyph(s).on){ const X=x+i*3,Y=y+j*3; if(fade>0&&bay(X>>2,Y>>2)<fade) continue; g.fillRect(X,Y+dy,3,3); } } }
function frame(b,x,y,w,h){ b.rect(x+1,y,w-2,h,P.ink); b.rect(x,y+1,w,h-2,P.ink); b.rect(x+2,y+1,w-4,h-2,P.gold[2]); b.rect(x+1,y+2,w-2,h-4,P.gold[2]); b.rect(x+2,y+2,w-4,h-4,P.gold[0]); b.rect(x+3,y+3,w-6,h-6,'#1d1a3a'); for(const [i,j] of [[x+3,y+3],[x+w-5,y+3],[x+3,y+h-5],[x+w-5,y+h-5]]) b.rect(i,j,2,2,P.gold[3]); }

function lightMap(amb,lights){ const m=new Float32Array(W*H*3); for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const q=amb.slice();
  for(const [lx,ly,rx,ry,c] of lights){ let v=1-Math.hypot((x-lx)/rx,(y-ly)/ry); if(v<=0) continue; v=Math.min(1,v*1.5)*4; v=(Math.floor(v)+(v%1>bay(x,y)?1:0))/4; for(let n=0;n<3;n++) q[n]=Math.max(q[n],amb[n]+(c[n]-amb[n])*v); }
  m.set(q,(y*W+x)*3); } return m; }

// ---- ノッポ ----
const NP={k:P.ink2,d:P.fur[0],g:P.fur[2],s:P.fur[1],l:P.fur[3],w:P.fur[4],p:'#e9a09a',n:'#d9666c',e:'#1b1426',h:'#ffffff',r:P.red[3],R:P.red[2],t:'#d58f8c'};
const mir=a=>a.map(r=>r+[...r].reverse().join(''));
const NOPPO={
  front:mir(['..kkk...','.kgggk..','kgppggk.','kpppgggk','kgppglll','.kgglllg','..kglggg','..kgheg g'.replace(' ',''),'..kgeegw','..kgggwn','...kgwww','...krrrr','..kgRrrr','..kgwwww','..kswwww','...kpkkk']),
  back:mir(['..kkk...','.kgggk..','kgggggk.','kggggggk','kgggglll','.kgglllg','..kglggg','..kggggg','..kggggg','..kggggg','...kgggg','...krrrr','..kgrrRR','..kggggg','..ksgggg','...kpkkk']),
  side:['........kkkk........','.......kgggggk.kk...','.......kgppgkkggk...','.......kgppgglllgk..','....kkkkgggglgghegk.','..kkgggggggggggeeggk','.kgglllggrrgggwwwwnk','.kglllgggRrrwwwwkkk.','kkglggggggRrrwkk....','tkggggggggwwwkk.....','tkssgggwwwwwk.......','.tkksskkkksk........','..ttkpk..kpk........'],
};
NOPPO.side2=[...NOPPO.side.slice(0,11),'.tkkpkkkkkpkk.......','..ttkk....kk........'];
const noppo=(b,x,y,pose='front',flip)=>{ b.spr(NOPPO[pose],NP,x,y,flip);
  if(!pose.startsWith('side')){ const s=flip?-1:1,o=flip?x+2:x+13; [[1,14],[2,14],[3,13],[4,12],[4,11],[5,10]].forEach(([i,j])=>b.set(o+i*s,y+j,NP.t)); } };

// ---- 人 ---- (足もと中央が x,y)
function person(o){ const b=new Buf(40,56),cx=20,k=o.kid,fy=52,hh=k?13:12,bw=o.bw||(k?6:7),leg=k?6:9,bh=(k?10:14)+(o.long||0);
  const T=o.top,B=o.bottom,S=P.skin,HR=o.hair,by=fy-leg-bh,hy=by-hh+2,back=o.back;
  if(o.dress){ b.poly([[cx-bw+1,by],[cx+bw-2,by],[cx+bw+2,fy-3],[cx-bw-3,fy-3]],(x,y)=>x>cx+bw-3?T[0]:x<cx-3?T[2]:T[1]); b.rect(cx-4,fy-3,3,3,B[0]); b.rect(cx+1,fy-3,3,3,B[0]); b.rect(cx-bw-2,fy-4,bw*2+4,1,o.trim||T[0]); }
  else { b.rect(cx-5,fy-leg,4,leg-2,B[1]); b.rect(cx+1,fy-leg,4,leg-2,B[0]); b.rect(cx-6,fy-2,5,2,P.wood[1]); b.rect(cx+1,fy-2,5,2,P.wood[0]);
    b.rect(cx-bw+1,by,bw*2-2,bh,T[1]); b.rect(cx-bw,by+2,bw*2,bh-2,T[1]); b.rect(cx-bw,by+3,2,bh-4,T[2]); b.rect(cx+bw-3,by+2,3,bh-2,T[0]); b.rect(cx-bw,fy-leg-1,bw*2,1,T[0]); }
  // 腕
  const ax=bw+1,al=k?8:11; if(o.arms==='up'){ b.rect(cx-ax-2,by-4,3,9,T[2]); b.rect(cx+ax-1,by-4,3,9,T[0]); b.rect(cx-ax-2,by-7,3,3,S[2]); b.rect(cx+ax-1,by-7,3,3,S[2]); }
  else if(o.arms==='give'){ b.rect(cx-ax-5,by+6,8,3,T[2]); b.rect(cx-ax-7,by+6,3,3,S[2]); b.rect(cx+ax-2,by+2,3,al-2,T[0]); }
  else { b.rect(cx-ax-1,by+2,3,al-2,T[2]); b.rect(cx+ax-2,by+2,3,al-2,T[0]); b.rect(cx-ax-1,by+al,3,2,S[2]); b.rect(cx+ax-2,by+al,3,2,S[1]); }
  if(o.stripe&&!back) for(let y=by+3;y<fy-leg-1;y+=3) b.rect(cx-bw+1,y,bw*2-3,1,o.stripe);
  if(o.coat){ b.rect(cx,by+2,1,bh-2,T[0]); for(let y=by+4;y<by+bh;y+=3) b.set(cx-2,y,P.gold[3]); }
  if(o.apron){ b.rect(cx-4,by+6,8,bh-2,P.snow[3]); b.rect(cx+2,by+6,2,bh-2,P.snow[2]); }
  // 頭
  b.rect(cx-5,hy,10,hh-1,S[2]); b.rect(cx-6,hy+2,12,hh-5,S[2]); b.rect(cx+4,hy+3,2,hh-6,S[1]); b.rect(cx-4,hy+hh-1,8,1,S[1]);
  if(!back){ const ey=hy+hh-7; for(const x of [cx-3,cx+2]) { b.rect(x,ey,1,o.eye==='mean'?2:3,P.ink); if(o.eye==='mean') b.set(x+(x<cx?1:-1),ey,P.ink); }
    b.rect(cx-5,ey+3,2,1,'#ec9a80'); b.rect(cx+3,ey+3,2,1,'#e08a76'); b.rect(cx-1,ey+4+(o.shout?-1:0),2,o.shout?3:1,o.shout?P.red[1]:S[0]);
    if(o.glass){ for(const x of [cx-4,cx+1]) { b.rect(x-1,ey-1,4,1,P.stone[1]); b.rect(x-1,ey+3,4,1,P.stone[1]); } b.rect(cx-1,ey+1,2,1,P.stone[1]); }
    if(o.beard) { b.rect(cx-3,ey+3,6,1,HR[0]); b.set(cx-4,ey+4,HR[0]); b.set(cx+3,ey+4,HR[0]); } }
  // 髪
  const hr=(x,y,w,h,i)=>b.rect(cx+x,hy+y,w,h,HR[i]);
  if(o.style!=='bald'){ hr(-5,-2,10,2,1); hr(-6,0,12,3,1); hr(-4,-2,5,1,2); hr(-5,0,4,1,2); hr(3,-1,3,4,0); hr(-6,2,2,3,1); hr(4,2,2,3,0); }
  if(back) { hr(-6,2,12,7,1); hr(3,2,3,7,0); hr(-4,3,1,5,2); }
  if(o.style==='messy'){ hr(-7,-1,2,2,1); hr(-3,-4,3,2,1); hr(2,-3,2,2,0); hr(6,1,1,2,0); if(!back){ hr(-4,3,3,1,1); hr(0,3,2,2,1); hr(-3,4,1,1,1);} }
  if(o.style==='long'){ hr(-8,1,3,15,1); hr(5,1,3,15,0); hr(-7,2,1,11,2); hr(-7,16,2,2,1); hr(5,16,2,2,0); if(!back) hr(-4,3,2,1,1); if(!back) hr(1,3,3,1,1); if(back) hr(-6,8,12,9,1); }
  if(o.style==='bun'){ hr(-3,-6,6,4,1); hr(-2,-6,3,1,2); }
  if(o.style==='slick'){ hr(-6,-1,3,2,2); hr(0,3,5,1,1); }
  if(o.style==='bald'){ hr(-7,3,2,4,1); hr(5,3,2,4,0); }
  if(o.bow){ b.rect(cx+2,hy-4,3,4,P.red[3]); b.rect(cx+6,hy-4,3,4,P.red[2]); b.rect(cx+5,hy-3,1,2,P.red[4]); }
  if(o.hat){ b.rect(cx-6,hy-4,12,5,o.hat[1]); b.rect(cx-4,hy-6,8,2,o.hat[1]); b.rect(cx+2,hy-5,4,6,o.hat[0]); b.rect(cx-7,hy,14,2,o.hat[2]); b.rect(cx-1,hy-8,3,2,o.hat[2]); }
  if(o.scarf){ b.rect(cx-6,by-1,12,3,o.scarf[1]); b.rect(cx+2,by-1,4,3,o.scarf[0]); b.rect(cx-5,by+2,3,6,o.scarf[1]); b.rect(cx-5,by+6,3,1,o.scarf[0]); }
  return b.outline(); }
const put=(b,o,x,y,flip)=>b.blit(person(o),x-20,y-52,flip);
const BR=['#3a2028','#5e3530','#8a5238'],BL=['#b8752e','#e8b04a','#ffdd80'],BK=['#231b2e','#3a3044','#5b4f66'],GY=['#6b6678','#98929f','#c4bec4'],OR=['#7a3420','#b3552c','#dd8444'];
const CAST={
  hero:{kid:1,hair:BR,style:'messy',top:[P.blue[1],P.blue[2],P.blue[3]],bottom:[P.wood[1],P.wood[2]],scarf:[P.red[2],P.red[3]]},
  girl:{kid:1,hair:BL,style:'long',dress:1,top:[P.red[2],P.red[3],P.red[4]],bottom:[P.wood[1]],trim:P.snow[4],bow:1},
  aunt:{hair:BK,style:'bun',dress:1,top:['#38264f','#553a6d','#7a588e'],bottom:[P.ink],eye:'mean',apron:1,bw:7},
  uncle:{hair:GY,style:'bald',top:['#54402f','#77603f','#9c8354'],bottom:[P.stone[0],P.stone[1]],bw:9,glass:1,beard:1,eye:'mean'},
  cousin:{kid:1,hair:OR,style:'slick',top:[P.green[1],P.green[2],P.green[3]],bottom:[P.stone[0],P.stone[1]],stripe:P.gold[2],eye:'mean',bw:8},
};
function cat(o={}){ const b=new Buf(44,36),A=o.A||'#2d2738',B=o.B||'#443b52',C=o.C||'#62566e';
  b.ell(26,24,12,8,B); b.ell(28,27,11,6,A); b.ell(24,19,7,3,C); b.ell(12,14,8,7,B); b.ell(11,11,5,3,C);
  b.poly([[4,12],[5,3],[11,8]],B); b.poly([[13,8],[19,3],[20,12]],A); b.set(6,7,'#c57a86'); b.set(6,8,'#c57a86'); b.set(17,7,'#8c5168'); 
  b.rect(12,24,4,9,B); b.rect(18,26,4,7,A); b.rect(31,26,4,7,B); b.rect(12,31,4,2,P.fur[4]); b.rect(31,31,4,2,C);
  for(let i=0;i<14;i++) b.rect(36+Math.round(Math.sin(i/4)*3),22-i,3,2,i>10?C:B);
  b.rect(7,13,3,3,P.gold[3]); b.rect(14,13,3,3,P.gold[3]); b.rect(8,13,1,3,P.ink); b.rect(15,13,1,3,P.ink); b.rect(6,12,4,1,A); b.rect(14,12,4,1,A);
  b.rect(11,17,2,1,'#c57a86'); b.rect(8,18,8,1,P.fur[4]); b.set(9,19,P.fur[4]); b.set(14,19,P.fur[4]);
  return b.outline(P.ink); }
function cheese(kind=0){ const b=new Buf(20,16),c=[[P.gold[1],P.gold[2],P.gold[3],P.gold[4]],['#c3a988','#e8d6b4','#f7ecd2','#ffffff'],['#8d9aa8','#d9dcc9','#f2efdc','#4d76a0']][kind];
  if(kind===1){ b.ell(9,9,7,4,c[0]); b.ell(9,6,7,4,c[3]); b.poly([[9,6],[17,5],[15,11]],null); b.poly([[9,6],[16,8],[16,12],[9,10]],c[1]); b.line(9,7,15,9,P.gold[4]); }
  else { b.poly([[2,8],[14,2],[17,8],[17,9]],c[2]); b.line(2,8,14,2,c[3]===P.gold[4]?c[3]:c[2]); b.rect(2,8,16,6,c[1]); b.rect(2,13,16,1,c[0]);
    if(kind===0){ b.rect(5,10,3,2,c[0]); b.rect(12,9,2,2,c[0]); b.rect(10,12,2,1,c[0]); b.rect(12,5,2,1,c[1]); }
    else [[4,10],[5,11],[8,9],[11,11],[12,10],[15,9],[14,12],[11,6],[13,5]].forEach(([x,y])=>{b.set(x,y,c[3]);b.set(x+1,y,P.blue[3]);}); }
  return b.outline(P.wood[1]); }
