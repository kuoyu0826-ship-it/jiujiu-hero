// 攻擊音效：全部用程式即時合成（沒有用任何音檔）。SFX.play(ac, 職業, 招式, {crit, still})
// 時間（毫秒）要對上 stage.js 的 act()：招式的動作時間改了，這裡的 T 也要一起改
window.SFX=(()=>{
let A,out,noise;
const setup=ac=>{if(A===ac)return;A=ac;const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=6;c.attack.value=.002;c.release.value=.12;out=ac.createGain();out.gain.value=.44;out.connect(c).connect(ac.destination);
 const n=ac.sampleRate,b=ac.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;noise=b};
const env=(t,d,v,a)=>{const g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(out);return g};
// 音：從 f0 滑到 f1；雜訊：經過濾波，中心頻率從 f0 滑到 f1
const tone=(t,d,w,f0,f1,v,a=.004)=>{const o=A.createOscillator();o.type=w;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);o.connect(env(t,d,v,a));o.start(t);o.stop(t+d+.02)};
const hiss=(t,d,ty,f0,f1,v,a=.003,q=1)=>{const s=A.createBufferSource(),f=A.createBiquadFilter();s.buffer=noise;s.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);s.connect(f).connect(env(t,d,v,a));s.start(t,Math.random()*.8);s.stop(t+d+.02)};
const S={
 swish(t,p=1){hiss(t,.17,'bandpass',700*p,3400*p,.9,.07,1.4)},
 // 劍士專用：揮劍要清脆（高、短、亮），砍中有乾淨的金屬「鏘」
 blade(t,p=1){hiss(t+.05,.1,'bandpass',2600*p,8200*p,1.8,.03,2);hiss(t+.07,.07,'highpass',6500,9000,.5,.02);tone(t+.06,.13,'sine',2900*p,4300*p,.07,.03)},
 cut(t,v=1){hiss(t,.045,'highpass',5200,3600,.75*v,.001);tone(t,.05,'triangle',900,260,.5*v,.001);[[2637,.3,.2],[3951,.36,.15],[5588,.24,.1],[7040,.15,.06]].forEach(([f,d,a])=>tone(t,d,'sine',f*1.01,f,a*v,.001))},
 stab(t,v=1){hiss(t,.06,'highpass',4200,2400,.5*v);tone(t,.12,'square',3300,2900,.06*v);tone(t,.09,'triangle',560,170,.6*v)},
 draw(t){hiss(t,.2,'bandpass',380,900,.35,.15,5);tone(t,.2,'triangle',170,260,.14,.12)},
 bow(t,v=1){tone(t,.16,'sawtooth',330,140,.22*v);tone(t,.09,'triangle',660,300,.4*v);hiss(t+.01,.19,'bandpass',3600,1500,.5*v,.02,2.5)},
 thunk(t,v=1){tone(t,.13,'triangle',380,90,.95*v);hiss(t,.07,'bandpass',1500,500,.8*v,.002,.8)},
 cast(t,v=1){tone(t,.24,'triangle',420,1250,.32*v,.05);tone(t,.24,'sine',640,1900,.2*v,.05)},
 burst(t,v=1){tone(t,.2,'square',1150,210,.14*v);tone(t,.26,'triangle',1560,390,.4*v);hiss(t,.18,'bandpass',2600,500,.6*v,.002,.8)},
 dark(t,v=1){tone(t,.42,'sawtooth',250,70,.26*v,.03);tone(t,.42,'sawtooth',264,66,.22*v,.03);hiss(t,.36,'bandpass',900,240,.6*v,.05,1.2)},
 grim(t,v=1){tone(t,.3,'square',310,62,.24*v);tone(t,.22,'triangle',480,95,.7*v);hiss(t,.26,'lowpass',2400,220,.6*v)},
 flame(t){hiss(t,.36,'bandpass',420,1500,.85,.1,.8);tone(t,.3,'sawtooth',110,190,.1,.1)},
 boom(t,v=1){hiss(t,.6,'lowpass',2600,130,1*v);tone(t,.42,'triangle',240,45,.95*v);tone(t,.1,'square',330,90,.2*v)},
 fall(t){tone(t,.24,'triangle',1500,320,.2,.05);hiss(t,.24,'bandpass',2600,700,.35,.1,2)},
 bolt(t,v=1){hiss(t,.05,'highpass',5200,2600,.75*v);hiss(t+.02,.34,'lowpass',3600,260,.75*v);tone(t,.12,'sawtooth',1900,140,.24*v)},
 ring(t){[1568,2093,3136].forEach((f,i)=>tone(t+i*.035,.4,'triangle',f,f*.995,.2))},
 heal(t){[523,659,784,1047].forEach((f,i)=>{tone(t+i*.09,.42,'sine',f,f,.34,.02);tone(t+i*.09,.3,'triangle',f*2,f*2,.08,.02)})},
 coin(t){tone(t,.09,'square',988,988,.13);tone(t+.08,.3,'square',1319,1319,.13)},
 aim(t){tone(t,.3,'sine',880,1760,.22,.08);tone(t+.24,.12,'square',2093,2093,.06)},
 rise(t,d=.45){tone(t,d,'triangle',220,880,.24,d*.7);hiss(t,d,'bandpass',400,2600,.35,d*.8,1.5)},
 suck(t){tone(t,.34,'sine',900,260,.28,.1);hiss(t,.34,'bandpass',2200,500,.45,.16,2)},
 end(t){S.boom(t,1.1);[392,523,659,1047].forEach(f=>tone(t+.03,.75,'triangle',f,f,.17,.01))},
 clang(t){hiss(t,.05,'highpass',4200,2600,.6,.001);[[1318,.5,.22],[1976,.45,.16],[3140,.35,.12],[4710,.2,.06]].forEach(([f,d,a])=>tone(t,d,'triangle',f*1.01,f,a,.001));tone(t,.12,'triangle',420,150,.6)},
 ouch(t){tone(t,.18,'square',270,85,.2);tone(t,.2,'triangle',330,80,.9);hiss(t,.12,'lowpass',1900,350,.7)}};
// 每招：[毫秒, 聲音, 參數]；最後一項是命中
const rep=(n,t,gap,k,v)=>Array.from({length:n},(_,i)=>[t+i*gap,k,typeof v==='function'?v(i):v]);
const T={
 w:{hit:[[190,'blade'],[340,'cut']],slash:[[170,'blade',.8],[340,'cut',1.25],[350,'thunk',.3]],whirl:[[140,'blade',.9],[290,'cut',.7],[430,'blade',1.1],[620,'cut',1.25]],
  big:[[140,'blade'],[290,'cut',.8],[340,'blade',1.2],[470,'cut',.8],[540,'blade',.7],[700,'cut',1.3],[700,'boom',.8]],
  ult:[[20,'rise',.36],[390,'cut',.9],[520,'blade',1.1],[660,'cut',1],[790,'blade',.9],[940,'cut',1.1],[1090,'blade',.6],[1260,'cut',1.4],[1260,'end']],
  ult2:[[180,'blade'],[370,'cut',.8],[470,'blade',1.1],[610,'cut',.9],[720,'blade',.9],[860,'cut',1],[960,'blade',1.2],[1120,'cut',1.2],[1290,'swish',1.1],[1420,'rise',.36],[1790,'blade',.6],[1890,'cut',1.4],[1890,'end']]},
 p:{hit:[[230,'swish',1.5],[370,'stab',1.2]],shadow:[[60,'suck'],[290,'stab'],[520,'swish',1.5],[660,'stab',1.4],[720,'stab',1]],steal:[[210,'swish',1.5],[350,'stab'],[430,'coin']],
  big:[...rep(4,180,120,'stab',i=>.7+i*.1),[620,'swish',1.3],[760,'stab',1.5],[760,'boom',.75]],
  ult:[[20,'suck'],...rep(7,200,130,'stab',i=>.7+i*.08),[1120,'swish',1.1],[1270,'stab',1.5],[1270,'end']],
  ult2:[...rep(7,200,120,'stab',i=>.7+i*.08),[1120,'stab',1.4],[1280,'suck'],[1400,'swish',1.5],[1440,'cut',.7],[1600,'swish',1.5],[1640,'cut',.8],[1790,'swish',1.5],[1830,'cut',.9],[2050,'stab',1.5],[2050,'end']]},
 a:{hit:[[60,'draw'],[280,'bow'],[480,'thunk']],double:[[40,'draw'],[260,'bow'],[460,'thunk'],[500,'bow'],[700,'thunk',1.2]],eye:[[40,'aim'],[480,'bow'],[680,'thunk',1.1],[690,'ring']],
  big:[[40,'rise',.44],[520,'bow',1.5],[660,'thunk',1.3],[660,'boom',.85]],
  ult:[[60,'draw'],[300,'bow',1.3],...rep(8,480,100,'fall'),...rep(8,650,85,'thunk',i=>.5+i%2*.2),[1350,'end']],
  ult2:[[60,'draw'],[300,'bow',1.3],...rep(7,430,90,'fall'),...rep(7,600,80,'thunk',i=>.5+i%2*.2),[1180,'thunk',1.2],[1260,'swish',1.1],[1500,'rise',.42],[1950,'bow',1.6],[2060,'thunk',1.4],[2060,'end']]},
 m:{hit:[[180,'cast'],[530,'burst']],fire:[[230,'flame'],[580,'boom',.85],[580,'burst',.6]],heal:[[120,'heal']],
  big:[[40,'cast',.8],...rep(3,250,200,'fall'),[470,'boom',.55],[670,'boom',.65],[870,'boom',1.15]],
  ult:[[20,'rise',.38],...rep(5,400,170,'bolt',i=>.75+i*.05),[1300,'bolt',1.3],[1300,'end']],
  ult2:[[20,'rise',.32],...rep(5,350,150,'bolt',i=>.75+i*.05),[1130,'burst',1.1],[1400,'cast',1.1],[1480,'rise',.45],[1940,'fall'],[2150,'bolt',1.3],[2150,'end']]},
 d:{hit:[[170,'swish',.6],[480,'grim']],dark:[[180,'dark'],[620,'grim',1.25]],drain:[[180,'dark',.7],[420,'grim',.8],[430,'suck'],[770,'heal']],
  big:[[40,'dark',1.1],[400,'grim',.8],[550,'grim',.9],[700,'grim',1.2],[700,'boom',1]],
  ult:[[20,'dark',1.2],[330,'dark',.9],[550,'grim',1],[800,'rise',.44],[1250,'grim',1.3],[1250,'end']],
  ult2:[[20,'dark',1.2],[420,'grim',1],[720,'dark',.9],[1050,'grim',1.1],[1200,'dark',1.3],[1690,'swish',.6],[1730,'grim',1],[1980,'swish',.6],[2080,'grim',1.3],[2080,'end']]},
 thunder:[[60,'rise',.3],[430,'bolt',1.3],[440,'boom',.9]],clone:[[60,'swish',.9],[260,'stab',1]],glass:[[0,'rise',.5],[500,'suck',.8],[900,'heal',.7]],phoenix:[[0,'flame'],[260,'rise',.6],[700,'heal',1]],morph:[[0,'rise',.7],[520,'clang'],[560,'bolt',1],[900,'burst',1.2],[1000,'heal',1]],god:[[0,'rise',.6],[250,'flame'],[900,'swish',1],[1240,'bolt',1.3],[1250,'end']],reflect:[[60,'clang'],[330,'burst',1.1]],
 // 鎧甲連擊（stage.js 的 link）：1 龜 2 鴞 3 狐 4 鹿 5 龍
 pet1:[[0,'rise',.4],[330,'swish',.8],[480,'swish',1],[620,'fall'],[800,'clang'],[800,'boom',1.1]],pet2:[[0,'swish',1.4],...rep(5,420,90,'bow',.6),...rep(5,570,90,'thunk',.6),[900,'swish',1.2],[1020,'cut',1.2],[1020,'ring']],pet3:[[0,'cast',.8],...rep(3,340,150,'swish',1.5),...rep(3,430,150,'cut',.8),[850,'suck'],[1000,'burst',1.2],[1000,'boom',.8]],pet4:[[0,'swish',.8],[400,'swish',.6],[620,'thunk',1.3],[640,'rise',.34],[1020,'boom',1.2],[1020,'ring']],pet5:[[0,'dark',.7],[180,'suck'],[450,'flame'],[620,'flame'],[790,'flame'],[1000,'boom',1.3],[1000,'burst',1]],
 guard:[[260,'swish',.6],[420,'clang']],hurt:[[260,'swish',.6],[420,'ouch']],kill:[[0,'suck'],[60,'burst',.5]]};
return{T,play(ac,job,k,{crit,still}={}){setup(ac);const l=T[k==='crit'?job:'']?.hit||T[job]?.[k]||(Array.isArray(T[k])&&T[k]);if(!l)return;const t0=ac.currentTime+.01,end=l.reduce((m,e)=>Math.max(m,e[0]),0);
 if(still)return S[l[l.length-1][1]](t0,l[l.length-1][2]);
 for(const[ms,s,v]of l)S[s](t0+ms/1000,v);if(crit||k==='crit'){S.ring(t0+end/1000);S.thunk(t0+end/1000,.8)}}}
})();
