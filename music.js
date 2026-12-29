// 背景音樂：旋律、和弦都是自己寫的，用程式即時合成，沒有用任何音檔或取樣。
// 先在背景把整首算成一段聲音再重複播，玩的時候幾乎不耗電。Music.want(曲名) 換曲，Music.vol(音樂, 音效) 調音量
window.Music=(()=>{
// 旋律：一小節 8 格（八分音符），「.」延長，「-」休止。一首 16 小節，第二遍換音色、加和聲
const SONGS={
home:{n:'首頁：晴天出發',bpm:92,lead:'soft',drum:1,arp:0,bass:0,ch:'G Em C D G Bm C D Em C G D C D G G',mel:`B4 . D5 . G5 . F#5 D5|E5 . . D5 B4 . G4 .|C5 . E5 . G5 . E5 C5|D5 . . . A4 . - .|B4 . D5 . G5 . A5 B5|F#5 . . D5 B4 . D5 .|E5 . G5 . E5 . C5 .|D5 . . . . . - -|
G5 . . F#5 E5 . B4 .|E5 . . D5 C5 . G4 .|B4 . D5 . G5 . B5 .|A5 . . . F#5 . D5 .|G5 . E5 . C5 . E5 .|F#5 . . E5 D5 . F#5 .|G5 . . . D5 . B4 .|G4 . . . - . - .`},
grass:{n:'草原、沼澤：冒險的路',bpm:126,lead:'pulse',drum:2,arp:1,bass:1,ch:'C G Am F C G F G F G Em Am F G C C',mel:`E5 . G5 . C6 . B5 G5|D5 . G5 . B5 . A5 G5|C5 . E5 . A5 . G5 E5|F5 . A5 G5 F5 . C5 .|E5 . G5 . C6 . D6 C6|B5 . G5 . D5 E5 F5 D5|A5 . F5 . C5 D5 F5 A5|G5 . . . B4 C5 D5 -|
A5 . . G5 F5 . A5 .|B5 . . A5 G5 . B5 .|G5 . E5 . B4 . E5 G5|A5 . . . C6 B5 A5 .|F5 G5 A5 . C6 . A5 .|B5 . D6 . B5 A5 G5 .|C6 . G5 . E5 . G5 .|C5 . . . - G4 C5 D5`},
cave:{n:'地窟、古堡：黑暗裡的燈',bpm:100,lead:'pluck',drum:3,arp:2,bass:0,ch:'Am E Am E Am Dm E E Dm Am F C Dm E Am Am',mel:`A4 . - C5 E5 . - .|G#4 . B4 . E5 . D5 -|C5 . - E5 A5 . G5 E5|G#5 . E5 . B4 . . -|A4 . - C5 E5 . - .|F5 . E5 . D5 . A4 -|G#4 . B4 . E5 . D5 .|B4 . . . E4 . - .|
D5 . . E5 F5 . D5 .|C5 . . B4 A4 . E4 .|A4 . C5 . F5 . . E5|E5 . . . G4 . C5 .|D5 . F5 . A5 . F5 .|E5 . G#5 . B5 . G#5 .|A5 . E5 . C5 . B4 .|A4 . . . - . - -`},
desert:{n:'荒漠、天空：熱風和沙丘',bpm:116,lead:'reed',drum:4,arp:1,bass:2,ch:'E F E F E Dm F E Am G F E Am F E E',mel:`E5 . F5 E5 G#5 . F5 E5|F5 . A5 . F5 E5 D5 .|E5 . F5 E5 B4 . G#4 .|A4 . C5 . F5 . E5 D5|E5 . F5 G#5 B5 . A5 G#5|A5 . F5 . D5 . E5 F5|C5 . F5 . A5 . G5 F5|E5 . . . . . - -|
A5 . . B5 C6 . A5 .|B5 . . A5 G5 . D5 .|A5 . . G5 F5 . C5 .|G#5 . F5 . E5 . B4 .|A4 . C5 . E5 . A5 .|C6 . A5 . F5 . A5 .|B5 . G#5 . E5 F5 G#5 .|E5 . . . - . - -`},
fire:{n:'火山、龍巢、生存模式：衝過火焰',bpm:140,lead:'saw',drum:5,arp:1,bass:3,ch:'Dm Dm Bb C Dm Gm A A Bb C Dm Dm Gm A Dm Dm',mel:`D5 . A4 D5 F5 . E5 D5|A5 . G5 F5 A5 . F5 D5|D5 . F5 . Bb5 . A5 F5|E5 . G5 . C6 . Bb5 G5|A5 . D5 A5 F5 . G5 A5|G5 . Bb5 . D6 . Bb5 G5|A5 . E5 . C#5 . E5 .|A5 . . . - A4 C#5 E5|
F5 . . D5 Bb4 . D5 F5|G5 . . E5 C5 . E5 G5|A5 . F5 . D5 . F5 A5|D6 . . . A5 . F5 .|Bb5 . G5 . D5 . G5 .|A5 . E5 . C#6 . A5 .|D6 . A5 . F5 . A5 .|D5 . . . - . - -`},
snow:{n:'冰雪王國：星星和雪花',bpm:104,lead:'bell',drum:1,arp:2,bass:0,ch:'D A Bm G D A G A G A F#m Bm G A D D',mel:`F#5 . A5 . D6 . A5 .|E5 . . . C#5 . E5 .|D5 . F#5 . B5 . F#5 .|D5 . . E5 G5 . - .|F#5 . A5 . D6 . E6 D6|C#6 . A5 . E5 . A5 .|B5 . G5 . D5 . G5 .|A5 . . . . . - -|
B5 . . A5 G5 . D5 .|C#6 . . B5 A5 . E5 .|A5 . F#5 . C#5 . F#5 .|B5 . . . D6 . B5 .|G5 . B5 . D6 . B5 .|A5 . C#6 . E6 . C#6 .|D6 . . . A5 . F#5 .|D5 . . . - . - -`},
boss:{n:'頭目戰：正面對決',bpm:158,lead:'saw',drum:5,arp:1,bass:3,ch:'Em Em C D Em Em C B Am B Em Em C D Em B',mel:`E5 E5 - G5 B5 . G5 E5|B4 . E5 . G5 . F#5 E5|C5 E5 G5 . C6 . G5 E5|D5 F#5 A5 . D6 . A5 F#5|E6 . B5 . G5 . B5 .|E5 . G5 . B5 . A5 G5|C6 . G5 . E5 . G5 .|B5 . . . F#5 . D#5 .|
A5 . . B5 C6 . A5 .|B5 . . A5 F#5 . D#5 .|E5 . G5 . B5 . E6 .|B5 . G5 . E5 . - .|C6 . . B5 G5 . E5 .|D6 . . C6 A5 . F#5 .|E6 . B5 . G5 . E5 .|D#5 . F#5 . B5 . - .`},
king:{n:'魔王城：最後的城門',bpm:148,lead:'organ',drum:5,arp:1,bass:3,ch:'Cm Ab Fm G Cm Ab Bb G Fm Cm Ab Eb Fm G Cm G',mel:`C5 . G5 . Eb5 . C5 .|Ab5 . G5 F5 Eb5 . C5 .|F5 . Ab5 . C6 . Ab5 .|G5 . F5 D5 B4 . D5 .|C6 . G5 . Eb6 . D6 C6|C6 . Ab5 . Eb5 . Ab5 .|Bb5 . F5 . D6 . C6 Bb5|B5 . . . G5 . - .|
Ab5 . . G5 F5 . C5 .|G5 . . F5 Eb5 . C5 .|C5 . Eb5 . Ab5 . C6 .|Bb5 . . . G5 . Eb5 .|F5 . Ab5 . C6 . F6 .|D6 . B5 . G5 . B5 .|C6 . G5 . Eb5 . G5 .|G5 . . . B4 . D5 .`}};
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11},pc=s=>PC[s[0]]+(s[1]==='#'?1:s[1]==='b'?-1:0),
 midi=s=>pc(s)+12*(+s.at(-1)+1),hz=m=>440*2**((m-69)/12),
 chord=s=>{const m=s.endsWith('m'),r=(pc(s)+12)%12;return[r,(r+(m?3:4))%12,(r+7)%12]};
const parse=k=>{const S=SONGS[k];return{...S,chs:S.ch.split(' ').map(chord),bars:S.mel.replace(/\n/g,'').split('|').map(b=>b.trim().split(/\s+/))}};
const SR=32000,TB=2048;
// 自己寫的小合成器：一個音一個音算進一段陣列。每算 8 毫秒就讓一下，畫面不會卡
async function synth(k){const S=parse(k),e8=30/S.bpm,bar=e8*8,N=Math.round(bar*32*SR),L=N+Math.round(2.5*SR),dry=new Float32Array(L),wet=new Float32Array(L);
 let tm=performance.now();const rest=async()=>{if(performance.now()-tm>8){await new Promise(r=>setTimeout(r));tm=performance.now()}};
 const pulse=d=>Array.from({length:24},(_,i)=>Math.sin((i+1)*Math.PI*d)/(i+1)),W={sine:[1],triangle:[1,0,-.111,0,.04,0,-.0204,0,.0123],sawtooth:Array.from({length:28},(_,i)=>.64/(i+1)),p25:pulse(.25),p40:pulse(.4),soft:[1,.32,.18,.06,.05,.02],reed:[1,.2,.62,.12,.34,.08,.16,.05],organ:[1,.7,.45,.5,.1,.22,.05,.18]},tab={};
 // 波形表：高過 cut 的泛音變小、超過取樣上限的不要（不會有刺耳的雜音）
 const table=(w,f,cut)=>tab[w+Math.round(f*4)+'_'+cut]??=(()=>{const t=new Float32Array(TB+1);W[w].forEach((a,i)=>{const h=i+1;if(h*f>SR*.45)return;const g=a/(cut?Math.sqrt(1+(h*f/cut)**4):1),st=2*Math.PI*h/TB;for(let q=0;q<TB;q++)t[q]+=g*Math.sin(q*st)});t[TB]=t[0];return t})();
 const osc=(t,d,f,w,v,{a=.008,r=.06,dec=0,cut=0,det=0,vib=0,send=0}={})=>{const T=table(w,f,cut),n0=Math.round(t*SR),na=Math.max(1,a*SR|0),nd=Math.max(d,a+.01)*SR|0,n=Math.min(nd+(r*1.6*SR|0),L-n0),kd=Math.exp(-1/((dec||.12)*SR)),kr=Math.exp(-3/(r*SR)),lo=v*(dec?.02:.72),st=f*2**(det/1200)*TB/SR,vb=vib&&d>.35;let p=0,e=0;
  for(let i=0;i<n;i++){if(i<na)e=v*i/na;else if(i<nd)e=lo+(e-lo)*kd;else e*=kr;let s=st;if(vb&&i>SR*.2)s*=1+Math.sin(i*5.4*6.2832/SR)*vib*.000578*Math.min(1,(i/SR-.2)*4);const q=p|0,y=(T[q]+(T[q+1]-T[q])*(p-q))*e;dry[n0+i]+=y;if(send)wet[n0+i]+=y*send;p+=s;while(p>=TB)p-=TB}};
 const LEAD={soft:(t,d,f,v)=>osc(t,d*.95,f,'soft',v*1.15,{a:.02,r:.14,vib:12,send:.9}),pulse:(t,d,f,v)=>{osc(t,d*.88,f,'p25',v*.62,{cut:4200,vib:14,send:.6});osc(t,d*.88,f,'p40',v*.3,{cut:3000,det:7})},pluck:(t,d,f,v)=>{osc(t,Math.max(d,.3),f,'triangle',v*1.3,{a:.004,dec:.22,r:.3,send:1.1});osc(t,.1,f*2,'soft',v*.4,{a:.003,dec:.05,send:.8})},reed:(t,d,f,v)=>osc(t,d*.93,f,'reed',v*.62,{a:.025,cut:3400,vib:20,r:.08,send:.7}),saw:(t,d,f,v)=>{osc(t,d*.86,f,'sawtooth',v*.62,{cut:3600,vib:14,send:.55,det:-6});osc(t,d*.86,f,'sawtooth',v*.62,{cut:3600,det:7})},bell:(t,d,f,v)=>{osc(t,d,f,'sine',v*1.1,{a:.003,dec:.4,r:.5,send:1});osc(t,.3,f*2.76,'sine',v*.24,{a:.002,dec:.09,send:.7});osc(t,.5,f*2,'sine',v*.38,{a:.002,dec:.2})},organ:(t,d,f,v)=>{osc(t,d*.92,f,'organ',v*.58,{a:.015,cut:4200,vib:9,send:.7,r:.1});osc(t,d*.92,f/2,'organ',v*.2,{a:.015,cut:2000})}};
 // 鼓：每種先算一次，之後照大小貼上
 const shot={},put=(id,t,v,mk)=>{const b=shot[id]??=mk(),n0=Math.round(t*SR),n=Math.min(b.length,L-n0);for(let i=0;i<n;i++)dry[n0+i]+=b[i]*v};let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/1073741823.5-1;
 const noise=(d,ty,f,q=.8)=>()=>{const n=d*SR|0,o=new Float32Array(n),w=6.2832*f/SR,c=Math.cos(w),al=Math.sin(w)/(2*q),a0=1+al,[b0,b1,b2]=ty==='hp'?[(1+c)/2,-1-c,(1+c)/2]:[al,0,-al];let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<n;i++){const x=rn(),y=(b0*x+b1*x1+b2*x2+2*c*y1-(1-al)*y2)/a0;x2=x1;x1=x;y2=y1;y1=y;o[i]=y*Math.exp(-6.5*i/n)}return o};
 const fall=(f0,f1,d)=>()=>{const n=d*SR|0,o=new Float32Array(n);let p=0;for(let i=0;i<n;i++){const u=Math.min(1,i/n/.6);p+=6.2832*f0*(f1/f0)**u/SR;o[i]=Math.sin(p)*Math.exp(-6.5*i/n)*Math.min(1,i/40)}return o};
 const kick=(t,v=1)=>put('k',t,.6*v,fall(150,46,.22)),snare=(t,v=1)=>{put('s',t,.42*v,noise(.15,'bp',2100));put('s2',t,.2*v,fall(240,150,.1))},hat=(t,v=1)=>put('h',t,.09*v,noise(.05,'hp',7200)),tom=(t,f,v=1)=>put('t'+f,t,.34*v,fall(f,f*.55,.24)),shake=(t,v=1)=>put('sh',t,.12*v,noise(.07,'bp',5200,1.4)),drip=(t,f,v=1)=>osc(t,.05,f,'sine',.05*v,{a:.002,dec:.05,send:1.6});
 for(let ps=0;ps<2;ps++)for(let b=0;b<16;b++){await rest();const t0=(ps*16+b)*bar,c=S.chs[b],B=S.bars[b],hi=b>7,fill=b===7||b===15;
  // 主旋律；第二遍加低一點的和聲
  for(let i=0;i<8;i++){const n=B[i];if(n==='.'||n==='-')continue;let l=1;while(i+l<8&&B[i+l]==='.')l++;const m=midi(n),t=t0+i*e8,v=.2*(i%4?.88:1);LEAD[S.lead](t,l*e8,hz(m),v);if(ps&&(l>1||i%2===0)){let h=m-3;while(!c.includes(h%12))h--;(S.lead==='bell'||S.lead==='pluck'?LEAD.pluck:LEAD.soft)(t,l*e8,hz(h),v*.42)}}
  await rest();
  // 和弦墊底
  if(S.lead!=='pluck'||ps)for(const q of c){const m=52+(q+8)%12;osc(t0,bar*.94,hz(m),S.drum===5?'triangle':'soft',.034,{a:.12,r:.3,cut:1500})}
  // 分解和弦
  const ar=[...c.map(q=>60+q),72+c[0]];if(S.arp)for(let i=0;i<(S.arp===1?8:4);i++){const s=S.arp===1?i:i*2+1,m=ar[S.arp===1?[0,1,2,3,2,1,2,1][i]:[0,2,1,3][(i+b)%4]]+(S.arp===2?12:0);osc(t0+s*e8,e8*.6,hz(m),S.arp===2?'sine':'p40',(S.arp===2?.05:.036)*(ps?1.15:1),{a:.004,dec:.13,r:.08,cut:S.arp===1?2400:0,send:S.arp===2?1:.2})}else for(const[i,s]of[[0,0],[2,2],[1,3],[2,5],[1,6]])osc(t0+s*e8,e8*1.4,hz(ar[i]),'triangle',.065,{a:.006,dec:.3,r:.2,send:.4});
  await rest();
  // 低音
  const r=36+(c[0]+8)%12-4+4,ro=r>43?r-12:r,fi=ro+7,bs=(s,l,m,v=1)=>{osc(t0+s*e8,l*e8*.9,hz(m),'triangle',.145*v,{a:.006,r:.05});osc(t0+s*e8,l*e8*.8,hz(m),'sawtooth',.05*v,{a:.006,cut:800})};
  if(S.bass===0){bs(0,3,ro);bs(4,3,fi,.8)}else if(S.bass===1)for(const[s,l,m]of[[0,2,ro],[2,1,ro+12],[3,1,fi],[4,2,ro],[6,1,fi],[7,1,ro+12]])bs(s,l,m,.95);else if(S.bass===2)for(const[s,l,m]of[[0,2,ro],[3,1,ro],[4,2,fi],[6,2,ro+12]])bs(s,l,m,.95);else for(let i=0;i<8;i++)bs(i,1,i===3||i===6?ro+12:i===7?fi:ro,i%2?.72:.92);
  // 鼓
  const at=i=>t0+i*e8;if(S.drum===1){if(ps||hi){kick(at(0),.55);kick(at(4),.4);for(const i of[2,6])shake(at(i),.9);for(const i of[1,3,5,7])shake(at(i),.4)}}
  else if(S.drum===2){kick(at(0));kick(at(4),.85);if(hi)kick(at(3),.5);snare(at(2),.62);snare(at(6),.66);for(let i=0;i<8;i++)hat(at(i),i%2?.95:.6);if(fill){snare(at(7),.45);snare(at(7.5),.5)}}
  else if(S.drum===3){kick(at(0),.6);if(b%2)tom(at(5),92,.6);drip(at(3)+e8*.5,1760+((b*7)%5)*220);if(b%4===2)drip(at(6),2640,.8);if(hi||ps)for(const i of[2,6])shake(at(i),.6)}
  else if(S.drum===4){tom(at(0),110,1.05);tom(at(3),165,.6);tom(at(4),110,.8);tom(at(6),190,.62);if(b%2)tom(at(7),165,.45);for(let i=0;i<8;i++)shake(at(i),i%2?.55:1)}
  else{kick(at(0));kick(at(3),.7);kick(at(4),.85);snare(at(2),.8);snare(at(6),.85);for(let i=0;i<8;i++)hat(at(i),i%2?.6:1);if(hi||ps)for(let i=0;i<8;i++)hat(at(i+.5),.34);if(fill)for(const[i,f]of[[6.5,200],[7,160],[7.5,120]])tom(at(i),f,.8);if(b%8===0)put('cr',t0,.13,noise(.9,'hp',5200))}}
 // 回音，再把超出結尾的尾音接回開頭，重複播時聽不出接縫
 const D=Math.round(e8*1.5*SR);let lp=0;for(let i=D;i<L;i++){lp+=(wet[i-D]-lp)*.42;wet[i]+=lp*.32;dry[i]+=lp*.26;if(!(i&65535))await rest()}
 for(let i=N;i<L;i++)dry[i-N]+=dry[i];let e=0;for(let i=0;i<N;i++)e+=dry[i]*dry[i];const g=.13/Math.sqrt(e/N),o=dry.subarray(0,N);for(let i=0;i<N;i++){const v=o[i]*g,m=Math.abs(v);o[i]=m<.6?v:Math.sign(v)*(.6+.38*Math.tanh((m-.6)/.38))}return o}
const render=async k=>{const d=await synth(k),b=A.createBuffer(1,d.length,SR);b.copyToChannel(d,0);return b};
let A=null,mg=null,sg=null,now='',cur=null,busy='',vm=.5,vs=1,held=false;const cache=new Map(),KEEP=3;
const amp=v=>v*v*1.3,later=f=>(window.requestIdleCallback||setTimeout)(f);
try{const v=JSON.parse(localStorage['jiujiu-vol']||'0');if(v){vm=Math.min(1,Math.max(0,+v[0]||0));vs=Math.min(1,Math.max(0,+v[1]||0))}}catch{}
const fade=(n,t)=>{try{n.g.gain.cancelScheduledValues(A.currentTime);n.g.gain.setTargetAtTime(0,A.currentTime,t/3);n.s.stop(A.currentTime+t*2)}catch{}};
async function go(){if(!A||A.state!=='running'||busy||cur?.k===now)return;const k=now;if(!k||vm<=0){if(cur){fade(cur,.5);cur=null}return}
 let b=cache.get(k);if(!b){busy=k;try{b=await render(k);cache.set(k,b);while(cache.size>KEEP)cache.delete([...cache.keys()].find(q=>q!==k&&q!==cur?.k))}catch{busy='';now='';held=true;return}busy='';if(now!==k)return go()}
 if(cur)fade(cur,.45);const s=A.createBufferSource(),g=A.createGain();s.buffer=b;s.loop=true;g.gain.setValueAtTime(0,A.currentTime);g.gain.linearRampToValueAtTime(1,A.currentTime+.35);s.connect(g).connect(mg);s.start(A.currentTime+.05);cur={k,s,g}}
return{SONGS,SR,parse,synth,chord,midi,/* 每個音效都接到這裡，才能分開調 */bus(ac){if(A===ac)return;A=ac;mg=ac.createGain();sg=ac.createGain();mg.gain.value=amp(vm);sg.gain.value=vs;mg.connect(ac.destination);sg.connect(ac.destination);ac.bus=sg},
 want(k){if(held)return;now=k||'';if(cur?.k!==now)go()},
 vol(m,s){if(m!=null)vm=m;if(s!=null)vs=s;if(A){mg.gain.setTargetAtTime(amp(vm),A.currentTime,.03);sg.gain.setTargetAtTime(vs,A.currentTime,.03);if(m!=null)go()}try{localStorage['jiujiu-vol']=JSON.stringify([vm,vs])}catch{}},
 get v(){return[vm,vs]},get now(){return cur?.k||''},get busy(){return busy}}})();
