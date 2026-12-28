// 効果音とオルゴール（もみの木 = 伝承曲）。音声ファイルは使わない
const Snd={ ac:null,on:true,timer:0,cur:null,bus:null,ahead:1.6,
  start(){ if(!this.ac){ const A=window.AudioContext||window.webkitAudioContext; if(!A) return; this.ac=new A(); } this.ac.resume?.(); },
  note(f,at=0,len=.12,type='square',vol=.04,to){ if(!this.ac||!this.on) return; const t=this.ac.currentTime+at,o=this.ac.createOscillator(),g=this.ac.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); if(to) o.frequency.exponentialRampToValueAtTime(to,t+len); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0005,t+len); o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t+len+.02); },
  fx(k){ const n=(...a)=>this.note(...a); ({ talk:()=>n(520,0,.03,'square',.015), ok:()=>n(780,0,.07), eat:()=>[0,.09,.18].forEach(a=>n(240,a,.05,'triangle',.09)), warp:()=>[523,659,784,1047,1319].forEach((f,i)=>n(f,i*.06,.25,'sine',.07)), crash:()=>[900,1400,700,1800].forEach((f,i)=>n(f,i*.05,.12,'square',.05,f/3)), yell:()=>n(700,0,.35,'sawtooth',.05,1300), cat:()=>n(500,0,.4,'sawtooth',.05,260), key:()=>[1319,1568,2093].forEach((f,i)=>n(f,i*.1,.4,'triangle',.08)), hop:()=>n(300,0,.15,'triangle',.08,600), door:()=>{n(120,0,.1,'square',.08);n(90,.15,.2,'square',.08);} })[k]?.(); },
  // 曲。同じ曲なら続け、違う曲なら前の曲を fade 秒で消しながら替える
  tune(name,fade=.8){ if(name===true) name='tree'; if(name&&name===this.cur&&this.timer) return; clearInterval(this.timer); this.timer=0; this.cur=name||null; const ac=this.ac;
    if(this.bus){ const g=this.bus.gain,b=this.bus,t=ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value,t); g.linearRampToValueAtTime(0,t+fade); setTimeout(()=>b.disconnect(),fade*1000+200); this.bus=null; }
    if(!name||!ac) return; const song=SONGS[name],bus=this.bus=ac.createGain(); bus.gain.value=song.vol||1; if(!this.main){ this.main=ac.createGain(); this.main.connect(ac.destination); } bus.connect(this.main);
    if(song.echo){ const d=ac.createDelay(1),f=ac.createGain(),w=ac.createGain(); d.delayTime.value=song.beat*.75; f.gain.value=.32; w.gain.value=song.echo; bus.connect(d); d.connect(f).connect(d); d.connect(w).connect(this.main); }
    const ev=song.notes(),t0=ac.currentTime+(song.wait||.08); let k=0,loop=0;
    const pump=()=>{ this.main.gain.value=this.on?1:0; for(;;){ const e=ev[k],t=t0+(loop*song.len+e[1])*song.beat; if(t>ac.currentTime+this.ahead) break; if(t>=ac.currentTime-.05) this.voice(bus,e[0],Math.max(t,ac.currentTime),e[2]*song.beat,e[3],e[4]); if(++k===ev.length){ k=0; loop++; if(song.once) { clearInterval(this.timer); break; } } } };
    pump(); this.timer=setInterval(pump,200); },
  voice(out,f,t,len,kind,vol){ const V=VOICE[kind]; for(const [mul,amp,type,at,tail] of V){ const o=this.ac.createOscillator(),g=this.ac.createGain(),L=tail?tail:len+.25; o.type=type; o.frequency.value=f*mul; g.gain.setValueAtTime(.0001,t);
      if(at>.05){ g.gain.linearRampToValueAtTime(vol*amp,t+Math.min(at,len*.5)); g.gain.setValueAtTime(vol*amp,t+len*.7); g.gain.linearRampToValueAtTime(.0001,t+L); } else { g.gain.linearRampToValueAtTime(vol*amp,t+at); g.gain.exponentialRampToValueAtTime(.0005,t+L); }
      o.connect(g).connect(out); o.start(t); o.stop(t+L+.03); } } };
// 音色: [何倍の高さ, 大きさ, 波形, 立ち上がり, 余韻(0なら音の長さ)]。box=オルゴール pluck=爪びき pad=やわらかい伸ばし
const VOICE={ box:[[1,1,'sine',.004,1.5],[4,.22,'sine',.004,.5]], tree:[[1,1,'sine',.004,1.1],[2,.27,'sine',.004,.5]], pluck:[[1,1,'triangle',.006,.55]], bass:[[1,1,'triangle',.012,0]], pad:[[1,1,'sine',.5,0],[1.004,.6,'triangle',.6,0]], tw:[[1,1,'sine',.004,.7]], pizz:[[1,1,'triangle',.005,.3],[2,.35,'sine',.004,.14]], tick:[[1,1,'triangle',.002,.05]] };
const hz=n=>{ const m=n.match(/^([A-G])(#|b)?(\d)$/); return 440*2**(({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)-9)/12+(+m[3]-4)); };
// 'C5:1.5' = 高さ:拍。'-' は休み
const line=(str,kind,vol,at=0,oct=1)=>{ const r=[]; for(const q of str.trim().split(/\s+/)){ if(q==='|') continue; const [n,l]=q.split(':'); if(n!=='-') r.push([hz(n)*oct,at,+l,kind,vol]); at+=+l; } return r; };
// 和音の並び 'A2 E3 A3 C4 / …' を 1小節ずつ ほどいて弾く。pat は 音の番号と拍
const arp=(str,bar,pat,kind,vol)=>str.split('/').flatMap((c,i)=>{ const n=c.trim().split(/\s+/); return pat.map(([k,at,len,v=1])=>[hz(n[k%n.length]),i*bar+at,len,kind,vol*v]); });
const song=(o,...p)=>{ let ev; return {...o,notes:()=>ev??=p.flat().sort((a,b)=>a[1]-b[1])}; };
const NUTS='G4:.5 C5:.75 C5:.25 C5:1.5 D5:.5 E5:.75 E5:.25 E5:1.5 E5:.5 D5:.5 E5:.5 F5:1 B4:1 D5:1 C5:1.5';
const SONGS={
  // タイトルと蓄音機: もみの木（前と同じ速さと音）
  tree:song({beat:.62,len:13.5},line('G4:.5 C5:.75 C5:.25 C5:1.5 D5:.5 E5:.75 E5:.25 E5:1.5 E5:.5 D5:.5 E5:.5 F5:1 B4:1 D5:1 C5:1.5','tree',.045,0,2)),
  // 屋根裏部屋: 小さなオルゴール。さいごに もみの木の出だしが ちらっと聞こえる
  attic:song({vol:1.93,beat:.8,len:48,echo:.2},
    line(`E5:2 G5:1 | D5:2 B4:1 | C5:2 A4:1 | G4:3 | A4:1 C5:1 E5:1 | D5:2 B4:1 | C5:1 A4:1 C5:1 | D5:3
      | E5:2 G5:1 | D5:2 B4:1 | C5:2 F5:1 | F5:1 D5:1.5 G4:.5 | C5:.75 C5:.25 C5:1.5 D5:.5 | E5:.75 E5:.25 E5:2 | D5:1 B4:1 D5:1 | C5:3`,'box',.042),
    arp('C3 G3 E4/E3 B3 G4/F3 C4 A4/C3 G3 E4/A2 E3 C4/E3 B3 G4/F3 C4 A4/G2 D3 B3/C3 G3 E4/E3 B3 G4/F3 C4 A4/D3 A3 F4/C3 G3 E4/A2 E3 C4/G2 D3 B3/C3 G3 E4',3,[[0,0,1,1.2],[1,1,1,.8],[2,2,1,.7]],'pluck',.022)),
  // 居間: 時計の音と、つまびきの ぬき足さし足。さいごの1小節は 息をひそめる
  living:song({vol:2.48,beat:.56,len:64},
    line(`D5:.5 -:.5 F5:.5 -:.5 A4:.5 -:1.5 | D5:.5 E5:.5 F5:.5 D5:.5 A4:.5 -:1.5 | G4:.5 -:.5 Bb4:.5 -:.5 D5:.5 -:1.5 | C#5:.5 D5:.5 E5:.5 C#5:.5 A4:.5 -:1.5
      | D5:.5 -:.5 F5:.5 -:.5 A4:.5 -:1.5 | F5:.5 E5:.5 D5:.5 F5:.5 Bb4:.5 -:1.5 | G4:.5 Bb4:.5 D5:.5 -:.5 C#5:.5 E5:.5 A4:.5 -:.5 | D5:.5 -:3.5
      | F5:.5 -:.5 A5:.5 -:.5 C5:.5 -:1.5 | E5:.5 G5:.5 E5:.5 C5:.5 G4:.5 -:1.5 | D5:.5 -:.5 Bb4:.5 -:.5 G4:.5 -:1.5 | F5:.5 E5:.5 D5:.5 A4:.5 D5:.5 -:1.5
      | Bb4:.5 D5:.5 F5:.5 D5:.5 Bb4:.5 -:1.5 | G4:.5 Bb4:.5 D5:.5 G5:.5 F5:.5 -:1.5 | E5:.5 -:.5 C#5:.5 -:.5 A4:.5 -:1.5 | -:4`,'pizz',.05),
    arp('D3 A2 F3 A3/D3 A2 F3 A3/G2 D3 G3 Bb3/A2 E3 G3 C#4/D3 A2 F3 A3/Bb2 F3 D3 F3/G2 A2 G3 G3/D3 A2 F3 A3/F2 C3 F3 A3/C3 G2 E3 G3/G2 D3 G3 Bb3/D3 A2 F3 A3/Bb2 F3 D3 F3/G2 D3 G3 Bb3/A2 E3 G3 C#4',4,[[0,0,.5,1.3],[2,1,.4,.5],[3,1,.4,.5],[1,2,.5,1.1],[2,3,.4,.5],[3,3,.4,.5]],'pizz',.036),
    arp(Array(16).fill('E6 C6').join('/'),4,[[0,0,.1],[1,1,.1,.7],[0,2,.1],[1,3,.1,.7]],'tick',.012)),
  // 夜の広場: もみの木の ふしを 短調に。雪の上を しのび足で歩く
  town:song({vol:2.65,beat:.76,len:64,echo:.22},
    line(`-:4 | A4:.75 A4:.25 A4:2 B4:1 | C5:.75 C5:.25 C5:2 C5:1 | B4:.5 C5:.5 D5:2 -:1 | G#4:1.5 B4:.5 E4:2 | C5:1 A4:1 F4:2 | D5:1 A4:1 F4:2 | E4:1 G#4:1 B4:2
      | A4:3 E5:1 | E5:.5 C5:.5 F5:2 E5:1 | E5:.5 D5:.5 D5:3 | D5:.5 B4:.5 E5:2 D5:1 | D5:.5 C5:.5 C5:3 | A4:.75 A4:.25 A4:2 B4:1 | D5:1 A4:1 F4:2 | B4:1 G#4:1 E4:2`,'box',.034),
    arp('A2 E3 A3 C4/A2 E3 A3 C4/A2 E3 A3 C4/D3 A3 D4 F4/E2 B2 E3 G#3/F2 C3 F3 A3/D3 A3 D4 F4/E2 B2 E3 G#3/A2 E3 A3 C4/F2 C3 F3 A3/D3 A3 D4 F4/E2 B2 E3 G#3/A2 E3 A3 C4/F2 C3 F3 A3/D3 A3 D4 F4/E2 B2 E3 G#3',4,[[0,0,1,1.25],[2,1,.5],[3,1.5,.5,.7],[1,2,1,.9],[2,3,.5],[3,3.5,.5,.6]],'pluck',.03)),
  // 部屋が星空になる: ゆっくり ひろがる和音と、またたく音
  stars:song({vol:2.15,beat:.94,len:32,echo:.35},
    arp('C3 G3 E4/E3 B3 G4/A2 E3 C4/F2 C3 A3/C3 G3 E4/F2 C3 A3/D3 A3 F4/G2 D3 B3',4,[[0,0,4],[1,0,4,.8],[2,0,4,.7]],'pad',.02),
    arp('C5 E5 G5 C6/B4 E5 G5 B5/C5 E5 A5 C6/C5 F5 A5 C6/C5 E5 G5 C6/C5 F5 A5 C6/D5 F5 A5 D6/D5 G5 B5 D6',4,[[0,.5,.5],[1,1,.5],[2,1.5,.5],[3,2,.5,.9],[2,2.5,.5],[1,3,.5],[2,3.5,.5]],'tw',.011),
    line('C5:1.5 C5:.5 C5:1 D5:1 | E5:1.5 E5:.5 E5:2 | D5:1 E5:1 C5:2 | F5:3 E5:1 | E5:2 G5:2 | A5:3 G5:1 | F5:1 E5:1 D5:2 | B4:2 D5:2','box',.036)),
  // 数年後: もみの木を さいごまで。ゆっくりの 子守歌
  lullaby:song({vol:1.52,beat:.86,len:48,echo:.18,wait:.9},
    line(NUTS+' '+NUTS+' G5:.5 G5:.5 E5:.5 A5:1.5 G5:.5 G5:.5 F5:.5 F5:1.5 F5:.5 F5:.5 D5:.5 G5:1.5 F5:.5 F5:.5 E5:.5 E5:1.5 '+NUTS,'box',.042,2.5),
    arp('C3 G3 C4 E4/C3 G3 C4 E4/D3 A3 D4 F4/C3 G3 C4 E4/C3 G3 C4 E4/C3 G3 C4 E4/D3 A3 D4 F4/C3 G3 C4 E4/C3 G3 C4 E4/D3 A3 D4 F4/G2 D3 G3 B3/C3 G3 C4 E4/C3 G3 C4 E4/C3 G3 C4 E4/D3 A3 D4 F4/C3 G3 C4 E4',3,[[0,0,1,1.2],[1,1,.5],[2,1.5,.5,.8],[3,2,.9,.8]],'pluck',.022).map(e=>[e[0],e[1]+3,...e.slice(2)])),
};
