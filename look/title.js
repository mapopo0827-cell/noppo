// タイトル画面: カーテンの向こうに、広場とクリスマスツリー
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
function stall(b,x,y,w,c){ b.rect(x+1,y-9,w-2,9,P.wood[1]); b.rect(x+2,y-9,w-4,5,P.gold[2]); b.rect(x+2,y-9,w-4,2,P.gold[4]); b.rect(x+1,y-4,w-2,4,P.wood[3]); b.rect(x+1,y-4,w-2,1,P.wood[4]);
  for(let i=0;i<w-6;i+=3) b.rect(x+3+i,y-6,2,2,[P.red[3],P.green[3],P.wood[4]][(i/3)%3]);
  for(let i=-1;i<=w;i++){ b.rect(x+i,y-14,1,5,(i>>2)&1?c:P.snow[4]); if((i&3)!==3) b.set(x+i,y-9,(i>>2)&1?c:P.snow[2]); } b.rect(x-1,y-16,w+2,2,P.snow[4]); b.rect(x+1,y-17,w-2,1,P.snow[4]); }
function curtain(b,right,t){ for(let y=0;y<152;y++){ const tie=112; let w= y<tie? 82-Math.pow(y/tie,2.1)*50 : 32+Math.pow((y-tie)/40,.6)*15; w+=Math.sin(t*.9+y*.03)*1.1*(y>40?1:0);
    for(let x=0;x<w;x++){ const u=x/w, f=Math.sin(u*21+Math.sin(y*.028)*.7)*.5+.5; let v=.12+f*.62+u*.12-(y>tie-4&&y<tie+9?.12:0); if(y>140) v-=.1; const X=right?W-1-x:x; if(right) v-=.05; if(x>w-2) v=.86;
      b.ramp(X,y,P.red.slice(0,5),v); if(x>w-5&&x<=w-3) b.set(X,y,P.gold[(y%4)<2?2:1]); } }
  for(let i=0;i<34;i++){ const X=right?W-1-i:i,y=110+Math.round(Math.sin(i/34*3.1)*4); b.rect(X,y,1,5,P.gold[2]); b.set(X,y,P.gold[4]); b.set(X,y+4,P.gold[0]); if(i%4===0) b.rect(X,y+1,1,3,P.gold[1]); }
  const tx=right?W-30:28; b.rect(tx,115,3,4,P.gold[3]); for(let i=0;i<4;i++) b.rect(tx-1+i,119,1,8+(i&1),i&1?P.gold[1]:P.gold[2]); }
function noppoBack(b,x,y,t){ // 窓辺の後ろ姿（大きめ）
  const s=new Buf(52,56),F=P.fur,look=Math.sin(t*.7)>.75?1:0;
  s.ell(25,38,12,13,(X,Y)=>X<18?F[3]:X>31?F[1]:F[2]); s.ell(17,49,5,3,F[2]); s.ell(33,49,5,3,F[1]);
  const hx=24+look; for(const [ex,q] of [[hx-12,0],[hx+12,1]]){ s.ell(ex,10,8,8,q?F[1]:F[2]); s.ell(ex-1,9,6,6,q?F[2]:F[3]); }
  s.ell(hx,18,12,12,(X,Y)=>X+Y*.4<hx-1?F[3]:X>hx+7?F[1]:F[2]); 
  s.rect(14,28,22,4,P.red[3]); s.rect(29,28,7,4,P.red[2]); s.rect(15,28,9,1,P.red[4]); s.rect(27,31,5,9,P.red[3]); s.rect(30,32,2,9,P.red[2]); s.rect(27,38,5,1,P.red[4]);
  for(let j=36;j<48;j+=4) s.set(17+(j&4?1:0),j,F[4]);
  s.outline(P.ink2); b.blit(s,x,y);
  for(let i=0;i<24;i++){ const X=x+35+i,Y=y+48+Math.round(Math.sin(i/6+t*.8)*2.5*(i/24)+i*.12); b.rect(X,Y,1,3,P.ink2); b.set(X,Y+1,NP.p); } }
function sceneTitle(t=0){ const b=new Buf();
  for(let y=0;y<120;y++) for(let x=0;x<W;x++) b.ramp(x,y,P.sky,y/112);
  [[96,30,20,4],[112,26,13,5],[126,31,15,3],[214,43,20,3],[228,39,12,4],[190,20,11,2]].forEach(([x,y,a,c])=>{ b.ell(x+(t*.6)%8,y+1,a,c,P.sky[3]); b.ell(x-1+(t*.6)%8,y-1,a-3,c-1,'#f4fbf6'); });
  // 遠くの教会と街
  const far='#9dbdd3',far2='#86a9c5'; b.rect(108,68,13,52,far); b.poly([[106,68],[114,42],[122,68]],far2); b.rect(114,37,1,6,far2); b.rect(112,39,5,1,far2); b.rect(112,74,4,6,P.gold[3]);
  for(let x=70;x<255;x+=15){ const h=12+rnd(x)*12; b.rect(x,104-h,16,40,x%2?far:far2); b.poly([[x-1,104-h],[x+8,93-h],[x+16,104-h]],P.snow[3]); }
  for(let y=104;y<132;y++) for(let x=0;x<W;x++) b.ramp(x,y,[far2,far,P.snow[2]],(y-104)/28);
  const cr=['#d8c39f','#f0e2c2'],pk=['#c98f7c','#e6b59a'],ye=['#d3a655','#eec77a'],bl=['#8fa9b5','#b9d0d3'],rf=['#8a4a42'],rb=['#59506b'];
  house(b,30,130,34,ye,rf,3); house(b,68,127,33,cr,rb,5); house(b,103,124,27,pk,rf,8,1);
  house(b,257,130,34,cr,rf,11); house(b,220,127,34,bl,rb,6); house(b,190,124,27,ye,rf,9,1);
  // 広場
  for(let y=129;y<152;y++) for(let x=0;x<W;x++) b.ramp(x,y,[P.snow[1],P.snow[2],P.snow[3]],.35+Math.sin(x*.05+y*.4)*.16+(y-129)*.018);
  for(let i=0;i<70;i++){ const y=132+Math.floor(rnd(i)*19),x=Math.floor(rnd(i+99)*W); b.rect(x,y,3+i%3,1,P.snow[1]); }
  for(let i=0;i<46;i++) b.ell(166+Math.cos(i)*i*.8,136+Math.sin(i)*3,3,1,P.snow[1]);
  stall(b,84,133,27,P.red[3]); stall(b,212,133,27,P.green[3]);
  tree(b,160,66,134,t,34);
  // 街の人
  [[118,139,P.blue[1],.5],[124,140,P.red[2],.5],[204,141,P.wood[2],-.6],[196,137,P.green[2],.3],[102,142,P.stone[1],-.3],[222,143,P.red[3],-.4]].forEach(([x,y,c,v],i)=>{ x+=Math.sin(t*.35+i*2)*6*v; y=Math.round(y); x=Math.round(x); b.ell(x+2,y+1,4,1,P.snow[0]); b.rect(x,y-7,3,6,c); b.rect(x,y-1,1,2,P.ink2); b.rect(x+2,y-1,1,2,P.ink2); b.rect(x,y-10,3,3,P.skin[2]); b.rect(x,y-11,3,2,i%2?P.wood[1]:P.red[4]); });
  for(let i=0;i<64;i++){ const sp=5+rnd(i)*7,y=(rnd(i+7)*150+t*sp)%150,x=40+rnd(i+31)*240+Math.sin(t*.8+i)*4; b.rect(x,y,i%7===0?2:1,i%7===0?2:1,P.snow[4]); }
  // 窓枠と窓辺
  b.rect(0,0,W,5,P.wood[1]); for(const x of [40,276]) { b.rect(x,0,5,152,P.wood[2]); b.rect(x+(x<99?4:0),0,1,152,P.wood[4]); }
  for(let y=150;y<H;y++) for(let x=0;x<W;x++) b.ramp(x,y,P.wood.slice(1,5),y<153?.98:y<164?.62+Math.sin(x*.045+y*1.7)*.1-Math.abs(x-160)*.0011:.3+Math.sin(x*.05+y*1.3)*.08-Math.abs(x-160)*.0009);
  b.rect(0,164,W,2,P.wood[0]); b.rect(0,166,W,1,P.wood[3]);
  for(let x=46;x<274;x++){ const h=2+Math.round(Math.sin(x*.11)+rnd(Math.floor(x/3))*1.4); b.rect(x,151-h,1,h,P.snow[4]); b.set(x,151,P.snow[1]); }
  curtain(b,0,t); curtain(b,1,t);
  for(let x=0;x<W;x++){ const f=Math.sin(x*.24)*.5+.5,h=11+Math.round(Math.abs(Math.sin(x*Math.PI/64))*7); for(let y=0;y<h;y++) b.ramp(x,y,P.red.slice(0,5),.18+f*.5-(y<3?.15:0)); b.rect(x,h,1,2,P.gold[x%3?2:1]); }
  // 小物
  b.ell(92,161,20,2,P.wood[1]); noppoBack(b,64,109,t);
  b.ell(243,161,15,2,P.wood[1]); // 本とろうそく
  b.box(224,155,30,6,P.blue[1],P.ink2); b.rect(226,157,27,2,P.gold[4]); b.box(227,149,26,6,P.red[2],P.ink2); b.rect(229,151,23,2,P.snow[3]); b.rect(233,149,2,6,P.gold[2]);
  b.rect(235,135,9,14,P.ink2); b.rect(236,136,7,13,P.snow[3]); b.rect(241,136,2,13,P.snow[1]); b.rect(236,136,7,1,P.snow[4]); b.rect(237,140,1,4,P.snow[4]); b.rect(239,133,1,3,P.ink2);
  const fl=Math.sin(t*7)>0?1:0; b.ell(239.5,129,3,5,P.gold[1]); b.ell(239.5,129,2,4,P.gold[2]); b.rect(239,126-fl,2,6+fl,P.gold[4]);
  b.blit(cheese(0),120,147);
  text(b,'ノッポと',160,18,y=>y<11?P.gold[4]:y<20?P.gold[3]:P.gold[2],{center:1,z:1,line:P.red[0],line2:P.red[2],drop:5});
  text(b,'クリスマスのまほう',160,36,y=>y<9?P.snow[4]:P.gold[4],{center:1,line:P.red[0],line2:P.red[2],drop:5});
  return b; }
