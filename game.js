// 九九勇者：流程、題目、存檔。畫面場景在 stage.js，選單圖片在 art.js
{
const $=s=>document.querySelector(s),app=$('#app'),N=[1,2,3,4,5,6,7,8,9],CN='零一二三四五六七八九';
const rnd=n=>Math.floor(Math.random()*n),mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const cn=p=>p<10?'得'+CN[p]:p===10?'一十':(p<20?'':CN[p/10|0])+'十'+(p%10?CN[p%10]:'');
const verse=(a,b)=>CN[a]+CN[b]+cn(a*b);
const im=(n,a='')=>`<img src="${ART[n]}" alt="${a}">`;
// 每一關：地區、史萊姆主色、暗色、怪物、記憶訣竅、地面顏色
const F=[['魔王城','#7a4fc0','#4f2d8c','魔王','','#6a5a86'],
['新手草原','#4aa3f0','#2670bd','史萊姆王','任何數乘以 1，還是它自己。一隊只有 1 隻，幾隊就是幾隻。','#69b548'],
['蝙蝠地窟','#9a6ad6','#6c41a6','吸血鬼伯爵','2 的段就是「加倍」。答案都是雙數，尾數照著 2、4、6、8、0 輪流出現。','#8b7a9e'],
['蘑菇森林','#ef5b50','#b5332b','毒蕈王','把答案的十位和個位加起來，一定是 3、6 或 9。例如 3 × 8 = 24，2 + 4 = 6。','#4f9a48'],
['幽靈古堡','#8fa9c9','#5f7a9c','亡靈騎士','先算 2 倍，再加倍一次。4 × 7 就是 14 加 14，等於 28。','#7d8aa0'],
['黃沙荒漠','#56b04f','#367d33','骷髏王','尾數只會是 5 或 0。看時鐘也能練：長針指到 7，就是 5 × 7 = 35 分。','#e9c06a'],
['巨石峽谷','#b98a5e','#825a35','哥布林王','先算 5 倍，再多加一個 6。6 × 8 就是 40 多 8，等於 48。遇到雙數時，尾數和它一樣：6 × 4 = 24。','#c98d5c'],
['烈焰火山','#f5852b','#bf5308','炎魔','最難的一段，可以拆成 5 和 2。7 × 8 就是 40 加 16，等於 56。也可以記「5、6、7、8」：56 = 7 × 8。','#8c4a3e'],
['冰雪高原','#4fc3d9','#268ea6','冰霜騎士','連續加倍三次。8 × 6：12、24、48。答案的尾數照著 8、6、4、2、0 往下數。','#e8f4fb'],
['龍之谷','#e0457b','#a32552','赤焰龍蟲','先算 10 倍，再減掉一份。9 × 7 就是 70 減 7，等於 63。十位加個位一定是 9：6 + 3 = 9。','#a9745a']];
const NM=['','藍史萊姆','尖牙蝙蝠','毒菇怪','幽影斗篷','沙漠骷髏兵','哥布林','火焰骷髏','寒冰眼魔','綠焰龍蟲'];
// 職業。sk 技能：[學會等級、名稱、MP、說明、傷害、動作, 特殊效果]；ult 大絕：[名稱、傷害]；wp 武器：四把名稱
const JOBS={
w:{n:'劍士',d:'王國的劍術高手，招招帥氣俐落。',tr:'會心一擊的金色區域更寬',own:['暈眩','每次攻擊有 20% 機率打暈怪物，馬上再打一下'],go:'揮劍！',at:'揮劍攻擊',sk:[[1,'強力斬',3,'傷害 3',3,'slash'],[5,'迴旋斬',4,'傷害 4',4,'whirl'],[10,'裂空斬',8,'傷害 7',7,'big']],ult:['王者連斬',10],wp:['青銅短劍','精鐵長劍','鋼鐵巨劍','太陽王劍']},
p:{n:'盜賊',d:'披著夜色斗篷的彎刀好手。',tr:'打倒魔物的金幣多一半',own:['連擊','連續答對 2 題起，每次攻擊必定會心一擊，直到答錯'],go:'出刀！',at:'揮刀攻擊',sk:[[1,'影襲',3,'傷害 3',3,'shadow'],[5,'偷取',2,'傷害 1，偷到 5 金幣',1,'steal','steal'],[10,'幻影連斬',8,'傷害 7',7,'big']],ult:['千影亂舞',10],wp:['青銅彎刀','鐵牙彎刀','寒鋼彎刀','黃金魔刃']},
a:{n:'弓箭手',d:'百步穿楊的森林射手。',tr:'會心一擊的傷害多 1',own:['弱點','5 秒內答對就找到弱點，那次攻擊傷害 +2'],go:'放箭！',at:'放箭攻擊',sk:[[1,'二連射',3,'傷害 3',3,'double'],[5,'鷹眼',2,'傷害 1，下一題看提示',1,'eye','hint'],[10,'貫雲箭',8,'傷害 7',7,'big']],ult:['流星箭雨',10],wp:['獵人木弓','鐵角弓','精鋼長弓','黃金神弓']},
m:{n:'法師',d:'白袍大法師，會攻擊也會治療。',tr:'最大 MP 多 4，開始時多 2 點',own:['冰凍','攻擊技能會凍住怪物，下一題答錯不扣愛心'],go:'施放！',at:'射出魔力彈',sk:[[1,'火球術',3,'傷害 3',3,'fire'],[5,'治癒術',3,'恢復 1 顆愛心',0,'heal','heal'],[10,'隕石術',8,'傷害 7',7,'big']],ult:['天雷審判',10],wp:['橡木法杖','雙環法杖','藍晶法杖','黃金法杖']},
d:{n:'暗影術士',d:'隱藏角色。曾與魔王同行，如今站在你這邊。',tr:'強化變身多維持 2 次攻擊',own:['詛咒','攻擊技能會下咒，之後 3 題每答對一題多扣 2 點血'],go:'釋放！',at:'釋放暗影',sk:[[1,'暗影術',3,'傷害 4',4,'dark'],[5,'靈魂吸取',5,'傷害 2，恢復 1 顆愛心',2,'drain','drain'],[10,'冥火爆',8,'傷害 8',8,'big']],ult:['深淵降臨',12],wp:['枯骨法杖','幽藤法杖','深淵法杖','冥王金杖']}};
// 武器：價格與攻擊加成。全通關（九關加魔王至少一顆星）才開放暗影術士
const WC=[0,120,300,600],wLv=j=>{const e=S.eq[j]|0;return hasW(j,e)?e:0},W=()=>wLv(S.job||'w'),secret=()=>S.open===2||N.every(n=>S.stars[n]>0)&&S.best>=8,KI=5,/* 鬥氣上限：一般 5 格；勇者之心 3 格，每關開始是滿的，放大絕用完，所以剛好休息 2 回合 */kiM=()=>EV()?3:KI,formMax=()=>is('d')?5:3;
// 用密碼開放全部內容時，ALLOPEN() 為真；只影響能不能用，真正的紀錄不會改
const ALLOPEN=()=>S.open===2,hasW=(j,i)=>!i||ALLOPEN()||!!S.wp[j]?.[i],knows=(l,j)=>ALLOPEN()||lv(j)>=l,hasS=k=>ALLOPEN()||!!S.dex[k];
// 究極造型（編號 4）：拿到傳說造型以後，再連勝到第 5 場拿到。永遠變身，大絕每回合都能放、技能不扣 MP（U），攻擊和血量各 +5
// 稀有造型：每個職業 3 種（稀有、史詩、傳說），稀有血量 +1，史詩和傳說攻擊、血量都有加成（攻擊 bon、血量 hb）。拿到的記在 S.dex 的 w_1 這種鍵，穿著的是 S.sk
const SKN={w:['黑金劍士','翡翠劍士','極光劍聖','究極劍士'],p:['赤焰盜賊','劇毒盜賊','月影刺客','究極盜賊'],a:['星夜弓手','櫻花弓手','鳳凰弓手','究極弓手'],m:['冰霜法師','烈焰法師','星辰賢者','究極法師'],d:['聖光術士','深海術士','煉獄魔王','究極術士']},TN=['','稀有','史詩','傳說','究極'],SKS=Object.keys(SKN).flatMap(j=>[1,2,3,4].map(n=>j+'_'+n)),skn=k=>SKN[k[0]][k[2]-1],sk=j=>S.sk[j]&&hasS(j+'_'+S.sk[j])?'_'+S.sk[j]:'';
// 隨機試煉連勝：S.mw 目前連勝、S.mg 還沒領的金幣、S.mb 最高連勝。使用者改成最多 5 場：第 1、3、5 場是目前角色自己的稀有、史詩、傳說造型，第 2、4 場是變身藥水。
// 連勝和獎金各角色分開：S.mw、S.mg 是 S.mj 這個角色的，其他角色的收在 S.ms[職業]=[連勝, 獎金]，換角色時由 swapRun 對調
// 造型能力：史詩攻擊與血量各 +1，傳說各 +2
const U=(j=S.job||'w')=>sk(j)==='_4',bon=(j=S.job||'w')=>U(j)?5:Math.max(0,(+sk(j)[1]||0)-1),hpMax=()=>G.hpm,hb=(j=S.job||'w')=>sk(j)?Math.max(1,bon(j)):0,BT=n=>n===1?'血量 +1':n===4?'攻擊 +5、血量 +5':n>1?`攻擊 +${n-1}、血量 +${n-1}`:'';
const BOX={1:['金箱','稀有造型',1],2:['銀箱','變身藥水'],3:['紫晶箱','史詩造型',2],4:['銀箱','變身藥水'],5:['傳說箱','傳說造型',3]},UBOX=['究極箱','究極造型',4],MIXN=5,boxAt=k=>+k===MIXN&&S.dex[boxSkin(3)]&&!S.dex[boxSkin(4)]?UBOX:BOX[k],nextBox=()=>{let k=S.mw+1;while(k<MIXN&&!boxAt(k))k++;return k},swapRun=()=>{const j=S.job||'w';if(S.mj&&S.mj!==j){S.ms[S.mj]=[S.mw,S.mg];[S.mw,S.mg]=S.ms[j]||[0,0];delete S.ms[j]}S.mj=j},boxSkin=t=>(S.job||'w')+'_'+t;
function openBox(){const b=boxAt(S.mw);if(!b)return null;const t=b[2];if(!t){if(S.tf<9){S.tf=cap(S.tf+1,9);return{b,img:'tfpot',t:'變身藥水 1 瓶'}}S.mg=cap(S.mg+50);return{b,img:'coin',t:'50 金幣'}}
const k=boxSkin(t);if(S.dex[k]){const v=t*100;S.mg=cap(S.mg+v);return{b,img:'coin',t:`「${skn(k)}」已經有了，換成 ${v} 金幣`}}
S.dex[k]=1;return{b,k,tier:t,t:`${TN[t]}造型「${skn(k)}」`}}
const boxCard=o=>`<div class="perk new box t${o.tier||0}">${o.k?`<i class="face" style="background-image:url(${ART['face'+o.k]})"></i>`:im(o.img)}<div><b>${o.b[0]}打開了！</b><span>${o.t}</span></div>${o.k&&(o.k[0]!=='d'||secret())?'<button class="yel nz" id="wear">換上</button>':''}</div>`;
const JB=()=>JOBS[S.job||'w'],is=j=>(S.job||'w')===j;
// 過關飾品：從第幾關取得、名稱、效果
const GEAR={1:['幸運護符','更容易打出會心一擊'],2:['天使之羽','在空中可以再跳一次，拿得到高空寶石'],3:['鬥志徽章','每關開始就有 2 格鬥氣'],4:['磁鐵','附近的金幣會自己飛過來'],5:['魔力戒指','最大 MP 增加 4，開始時多 2 點'],6:['復活羽毛','每關一次，愛心用完時救回 1 顆'],7:['疾風靴','走路變快'],8:['尋寶羅盤','每關一定會出現黃金魔物'],9:['黃金皇冠','得到的金幣加倍'],10:['勇者之心','最強道具！永久變身，鬥氣只要 3 格。大絕一直亮，放完休息 2 回合，喝變身藥水補 2 格']};
// 能力小卡：x 是第幾個能力（10 是集滿九件的最強道具，11 是隱藏角色）
const perk=(x,t,c='',z='')=>`<div class="perk ${c}">${x>10?`<i class="face" style="background-image:url(${ART.faced})"></i>`:im('pk'+x)}<div><b>${t}${x>10?'隱藏角色':GEAR[x][0]}</b><span>${x>10?'九關全過，魔王戰拿到一顆星就會加入':GEAR[x][1]}</span></div>${z}</div>`;
const nextPerk=()=>N.find(n=>!got9(n)&&isOpen(n))||(secret()?0:11),HB=n=>'狂暴'+F[n][3];
const skew=(n,k)=>{const w=k*38+6,h=n*34+8;return`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${k} 隊，每隊 ${n} 隻">${N.slice(0,k).map(i=>{const x=i*38-16;return`<g class="pop" style="animation-delay:${i*40}ms"><rect x="${x-17}" y="1" width="34" height="${h-2}" rx="0" fill="#43567c"/>${N.slice(0,n).map(j=>`<image href="${ART['big'+n]}" x="${x-16}" y="${j*34-29}" width="32" height="31"/>`).join('')}</g>`}).join('')}</svg>`};
// 戰鬥中的圖：每隊數量多時改成一隊一橫排，手機上比較大
const rows=(n,k)=>n<=k?skew(n,k):`<svg viewBox="0 0 ${n*34+8} ${k*38+4}" role="img" aria-label="${k} 隊，每隊 ${n} 隻">${N.slice(0,k).map(i=>`<g class="pop" style="animation-delay:${i*40}ms"><rect x="1" y="${i*38-36}" width="${n*34+6}" height="35" fill="#43567c"/>${N.slice(0,n).map(j=>`<image href="${ART['big'+n]}" x="${j*34-29}" y="${i*38-35}" width="32" height="32"/>`).join('')}</g>`).join('')}</svg>`;
const stars=s=>`<span class="stars" role="img" aria-label="${s} 顆星">${[1,2,3].map(i=>im('star'+(i<=s?1:0))).join('')}</span>`;
const gear=()=>N.filter(n=>S.stars[n]>0).length,won9=x=>x>9?N.every(n=>S.dex['h'+n]):!!S.dex['h'+x],got9=x=>S.open===2||won9(x),EV=()=>has(10)||U(),has=x=>got9(x)&&!S.off?.[x];   // 通關道具：打倒第 x 關的隱藏王才有（隨機試煉的不算），可以關掉；用密碼開放時全部都有

// 等級：每個職業分開（S.xp）。依序各打一次時，第 3 關打完 5 級、第 6 關打完 10 級（測試 level.js）
// 每一級的累積門檻都不高於舊版（目前等級 × 12），所以舊玩家的等級只會變高
const XPT=[12,24,36,45,39,40,42,43,43],need=l=>XPT[l-1]??50+4*(l-10),lvOf=e=>{let l=1;while(e>=need(l)&&l<99){e-=need(l);l++}return l},lv=j=>lvOf(S.xp[j||S.job||'w']|0),/* 4、8、12 級攻擊各 +1 */lvA=(l=lv())=>Math.min(3,l>>2),mpMax=()=>5+lv()+(has(5)?4:0)+(is('m')?4:0),
/* 每關開始只有 3 點（剛好放一次第一技能），答對 1 題 +1，升級不補，大約 3 回合放 1 次技能；想放第三技能要存。測試 mp.js */mp0=()=>3+(has(5)?2:0)+(is('m')?2:0);
const gain=n=>{const a=lv(),j=S.job||'w';S.xp[j]=cap((S.xp[j]|0)+n);const b=lv();return b>a?`等級升到 ${b}！最大 MP 變成 ${mpMax()}。${lvA(b)>lvA(a)?'攻擊力 +1！':''}${JB().sk.filter(k=>k[0]>a&&k[0]<=b).map(k=>`學會了${k[1]}！`).join('')}`:''};

// ---- 存檔 ----
// 玩家：每人一份紀錄。第一位沿用原本的存檔位置，舊進度才不會不見
const PKEY='jiujiu-players',keyOf=id=>'jiujiu-hero'+(id==='main'?'':'-'+id),docOf=id=>'progress'+(id==='main'?'':'-'+id);
let P={cur:'main',list:[{id:'main',name:'玩家 1',t:0}]},listDoc=null;
const mergeP=(a,b)=>{const m=new Map();for(const p of[...a,...(Array.isArray(b)?b:[])])if(p&&/^[a-z0-9]{1,24}$/.test(p.id)){const o=m.get(p.id);if(!o||(+p.t||0)>o.t)m.set(p.id,{id:p.id,name:String(p.name||'玩家').slice(0,8),t:+p.t||0,...(p.del?{del:1}:{})})}return[...m.values()]};
const alive=()=>P.list.filter(p=>!p.del),me=()=>P.list.find(p=>p.id===P.cur)||P.list[0],esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
try{const q=JSON.parse(localStorage.getItem(PKEY));if(q){P.list=mergeP(P.list,q.list);P.cur=q.cur}}catch{}
const fixCur=()=>{if(!alive().length)P.list=mergeP(P.list,[{id:'main',name:'玩家 1',t:Date.now()}]);if(!alive().some(p=>p.id===P.cur)){P.cur=alive()[0].id;return true}};fixCur();
const saveP=()=>{try{localStorage.setItem(PKEY,JSON.stringify(P))}catch{}listDoc?.set({list:P.list}).catch?.(()=>{})};
const cap=(v,m=99999)=>Math.max(0,Math.min(m,v|0));
const FRESH=()=>({stars:{},best:0,miss:{},open:false,mute:false,t:0,coins:0,pot:1,scr:1,tf:0,sh:0,mx:0,mw:0,mg:0,mb:0,mj:'',ms:{},sk:{},exp:0,xp:{},job:'',dex:{},off:{},wp:{},eq:{}});
let S=FRESH(),remote=null;
// 清除紀錄會寫入時間 rst；比較新的那份整份為準，其他裝置的舊紀錄不會再合併回來
const merge=(a,b)=>{const ra=+a.rst||0,rb=+b?.rst||0;if(rb>ra)a=b;if(ra!==rb)b=null;const o={stars:{},miss:{},dex:{},off:{},wp:{},eq:{},best:Math.max(a.best|0,b?.best|0),t:Math.max(+a.t||0,+b?.t||0),rst:Math.max(ra,rb)};const w=(+b?.t||0)>(+a.t||0)?b:a;
 for(const n of N){const v=Math.min(3,Math.max(a.stars?.[n]|0,b?.stars?.[n]|0));if(v)o.stars[n]=v;for(const y of N){const m=w.miss?.[n+'x'+y]|0;if(m>0)o.miss[n+'x'+y]=m}}
 for(const j in JOBS){const q={};for(const i of[1,2,3])if(a.wp?.[j]?.[i]||b?.wp?.[j]?.[i])q[i]=1;o.wp[j]=q;const e=w.eq?.[j]|0;o.eq[j]=q[e]||w.open===2&&JOBS[j].wp[e]?e:0}
 o.open=w.open===2?2:false;o.mute=!!w.mute;o.coins=cap((w.coins|0)+80*N.filter(n=>w.pets?.[n]).length);for(const k of Object.keys({...a.dex,...b?.dex}))if(/^(c[1-9]x[1-9]|[sgbrh][1-9]|b0|[wpamd]_[1-4])$/.test(k))o.dex[k]=1;for(const n of[...N,10])if(w.off?.[n])o.off[n]=1;   // 舊版買過的寵物退回金幣
 o.job=JOBS[w.job]?w.job:JOBS[a.job]?a.job:JOBS[b?.job]?b.job:'';o.exp=Math.max(cap(a.exp),cap(b?.exp));/* 舊存檔只有一個等級，算給當時使用的職業 */const xo=s=>s?.xp&&Object.keys(s.xp).length?s.xp:s?.exp?{[JOBS[s.job]?s.job:'w']:s.exp}:{};o.xp={};for(const j in JOBS){const v=Math.max(cap(xo(a)[j]),cap(xo(b)[j]));if(v)o.xp[j]=v}o.pot=cap(w.pot??1,9);o.scr=cap(w.scr??1,9);o.tf=cap(w.tf,9);o.sh=cap(w.sh,9);o.mx=Math.max(cap(a.mx),cap(b?.mx));o.mb=Math.max(cap(a.mb),cap(b?.mb));o.mw=cap(w.mw);o.mg=cap(w.mg);o.mj=JOBS[w.mj]?w.mj:'';o.ms={};for(const j in JOBS){const v=w.ms?.[j];if(Array.isArray(v)&&(cap(v[0])||cap(v[1])))o.ms[j]=[cap(v[0]),cap(v[1])]}o.sk={};for(const j in JOBS){const n=w.sk?.[j]|0;if(o.dex[j+'_'+n]||o.open===2&&n>0&&n<5)o.sk[j]=n}return o};
const readS=id=>{try{return JSON.parse(localStorage.getItem(keyOf(id)))}catch{return null}};
const loadS=()=>{S=merge(FRESH(),readS(P.cur))};loadS();
let busy=false,again=false;
const push=async()=>{if(!remote)return;if(busy){again=true;return}busy=true;try{await remote.set(JSON.parse(JSON.stringify(S)))}catch{}busy=false;if(again){again=false;push()}};
let late=0;
const saveSoon=()=>{S.t=Date.now();clearTimeout(late);late=setTimeout(save,900)};addEventListener('pagehide',()=>late&&save());document.addEventListener('visibilitychange',()=>document.hidden&&late&&save());
const save=()=>{clearTimeout(late);late=0;S.t=Date.now();try{localStorage.setItem(keyOf(P.cur),JSON.stringify(S))}catch{}push()};
const sync=async()=>{try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const at='data/users/'+id+'/';
 if(!listDoc){const l=db.doc(at+'players'),r=await l.get();if(!r.metadata?.fromCache){P.list=mergeP(P.list,r.exists?r.data()?.list:null);listDoc=l;if(fixCur()){remote=null;loadS()}saveP();if(view==='who')who()}}
 const c=P.cur,d=db.doc(at+docOf(c)),r=await d.get();if(r.metadata?.fromCache||c!==P.cur)return;S=merge(S,r.exists?r.data():null);remote=d;wipeDoc=x=>db.doc(at+docOf(x)).set(JSON.parse(JSON.stringify(merge({rst:Date.now()},null)))).catch?.(()=>{});
 try{localStorage.setItem(keyOf(c),JSON.stringify(S))}catch{}setSnd();push();if(view==='home')home();if(view==='shop')shop();if(view==='dex')dex();if(view==='who'&&!$('#pn')?.value&&!$('.edit'))who()}catch{}};
let wipeDoc=()=>{};
// 換人：先把目前玩家存好，再載入另一位
function toPlayer(id,skip){if(!skip){save();if(remote&&again){again=false;remote.set(JSON.parse(JSON.stringify(S))).catch?.(()=>{})}}again=false;remote=null;P.cur=id;saveP();loadS();G=null;L={n:1,k:1,hide:false,shown:{}};setSnd();if(window.claude?.use)sync()}
const isOpen=n=>S.open||n===1||S.stars[n-1]>0,bossOpen=()=>S.open||N.every(n=>S.stars[n]>0);
const next=()=>N.find(n=>!S.stars[n])||0;


// ---- 聲音 ----
let ac;const wake=()=>{if(S.mute)return;try{ac??=new(window.AudioContext||webkitAudioContext)();if(ac.state!=='running')ac.resume()}catch{}};for(const e of['pointerdown','pointerup','touchend','click'])addEventListener(e,wake,{capture:true,passive:true});/* iPhone 要放開手指才准出聲 */
const beep=(...fs)=>{if(S.mute)return;try{wake();fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.1;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.24)})}catch{}};
const canSay='speechSynthesis'in window;
const say=t=>{if(!canSay)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices(),z=v.find(x=>/zh[-_]TW/i.test(x.lang))||v.find(x=>/^zh/i.test(x.lang));u.lang='zh-TW';u.rate=.8;if(z)u.voice=z;speechSynthesis.speak(u)};
if(canSay)speechSynthesis.getVoices();
// 省電畫面：關掉新背景、光束、霧氣和前景（只記在這台裝置）
let LITE=false;try{LITE=localStorage['jiujiu-lite']==='1'}catch{}Stage.lite=LITE;
const setSnd=()=>{const b=$('#snd');b.textContent='音效'+(S.mute?'關':'開');b.setAttribute('aria-pressed',!S.mute)};
$('#snd').onclick=()=>{S.mute=!S.mute;save();setSnd();beep(660)};setSnd();

// 全螢幕：首頁右上角。裝置不支援時不顯示。切換後整個遊戲都維持，直到自己離開
const FS={e:document.documentElement,on:()=>document.fullscreenElement||document.webkitFullscreenElement,ok:()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),
show(){const b=$('#fs');if(!b)return;b.hidden=!FS.ok();const o=!!FS.on();b.innerHTML=`<svg viewBox="0 0 11 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffd76a" d="${o?'M3 0h1v4H0V3h3zM7 0h1v3h3v1H7zM0 7h4v4H3V8H0zM7 7h4v1H8v3H7z':'M0 0h4v1H1v3H0zM7 0h4v4h-1V1H7zM0 7h1v3h3v1H0zM10 7h1v4H7v-1h3z'}"/></svg>${o?'離開':'全螢幕'}`;b.setAttribute('aria-label',o?'離開全螢幕':'全螢幕')},
async flip(){const d=document;try{FS.on()?await(d.exitFullscreen||d.webkitExitFullscreen).call(d):await(FS.e.requestFullscreen||FS.e.webkitRequestFullscreen).call(FS.e,{navigationUI:'hide'});beep(660)}catch{const b=$('#fs');if(b)b.hidden=true}}};
for(const k of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(k,()=>FS.show());

// ---- 首頁 ----
const PASS='5566';   // 開放所有關卡和通關道具的密碼。S.open 是 2 才算用密碼開的，舊的勾選不算
Stage.skin=j=>sk(j);   // 舞台上的角色穿目前的造型
let view='home',G=null,L={n:1,k:1,hide:false,shown:{}},T={a:7,b:8},timer=0,tick=0,aimT=0;
function home(){swapRun();view='home';const n=next();app.innerHTML=`<section class="hero"><div class="stage" id="stage" style="background-image:url(map/b1.jpg)"></div><div class="shade"></div><button class="fs nz" id="fs" hidden></button><div class="txt"><div class="wrap" style="width:100%"><h1 tabindex="-1">九九勇者</h1><p>魔王用乘法咒文封印了王國。選擇你的職業，用口訣破解封印，一路攻進魔王城。</p><p class="me">玩家名字：<b class="nz">${esc(me().name)}</b></p><div class="four"><a class="a go" href="#${n?'play-'+n:'boss'}">${n===1?'出發冒險':n?`前往第 ${n} 關`:'挑戰魔王'}</a><a class="a yel" href="#stall-${n||1}">先去修練</a><a class="a line" href="#job">${S.job?'換職業':'選擇職業'}</a><a class="a line" href="#who">切換玩家</a></div></div></div></section>
<section class="map"><div class="wrap"><div class="row" style="justify-content:space-between"><h2>冒險地圖</h2><span class="row"><span class="ic">${im('star1')}${N.reduce((s,i)=>s+(S.stars[i]|0),0)} / 27</span><span class="ic">${im('coin')}${S.coins}</span><span>${S.job?JB().n+' ':''}Lv.${lv()}</span></span></div>
<div class="spots">${N.map(i=>`<a class="a spot ${isOpen(i)?'':'lock'}" href="#stall-${i}"><span class="shot"><img src="map/${i}.jpg" alt=""><b>${i}</b></span>${F[i][0]}<br>${isOpen(i)?stars(S.stars[i]|0):'<small>可以先修練</small>'}</a>`).join('')}<a class="a spot ${bossOpen()?'':'lock'}" href="#boss"><span class="shot"><img src="map/0.jpg" alt=""></span>魔王城<br><small>${bossOpen()?`最高命中 ${S.best}`:'通過九關開放'}</small></a></div>
<a class="a mixb" href="#mix"><img src="map/mix.jpg" alt=""><span><b>隨機試煉</b><small>${S.mb?`最高連勝 ${Math.min(MIXN,S.mb)} 場${S.mw?`，目前連勝 ${S.mw} 場`:''}`:'連勝越多，寶箱越好，還能拿到稀有造型'}</small></span></a>
${nextPerk()?`<div class="pkh"><h3>${nextPerk()<11?`第 ${nextPerk()} 關的隱藏王帶著`:'最後的獎勵'}</h3>${perk(nextPerk(),'','nx')}</div>`:''}<a class="a yel dexb" href="#dex">收集圖鑑 ${dexN()} / ${DK.length}</a><div class="set">${S.open?'<span>已開放全部內容</span><button class="line" id="relock">取消開放</button>':'<form id="unlock"><label for="pw">開放全部內容（給家長和老師）</label><div class="row"><input id="pw" type="password" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="輸入密碼"><button class="yel">開放</button></div><p id="pwmsg" role="alert"></p></form>'}<button class="line" id="lite"></button><div id="wipe"><button class="line" id="clr">清除紀錄</button></div></div></div></section>`;
const setOpen=v=>{S.open=v;save();const y=scrollY;home();scrollTo({top:y,behavior:'instant'})};const lt=()=>$('#lite').textContent='省電畫面：'+(LITE?'開':'關');lt();$('#lite').onclick=()=>{LITE=!LITE;try{localStorage['jiujiu-lite']=LITE?1:0}catch{}Stage.lite=LITE;lt();beep(660)};$('#clr').onclick=()=>{$('#wipe').innerHTML='<p role="alert"><b class="nz">'+esc(me().name)+'</b> 的等級、星星、金幣、武器和圖鑑都會消失，不能復原。</p><div class="row"><button class="go" id="clry">確定清除</button><button class="line" id="clrn">取消</button></div>';$('#clrn').focus({preventScroll:true});$('#clry').scrollIntoView({block:'nearest'});$('#clrn').onclick=()=>{const y=scrollY;home();scrollTo({top:y,behavior:'instant'})};$('#clry').onclick=()=>{S=merge({rst:Date.now(),mute:S.mute},null);G=null;save();home();scrollTo({top:0,behavior:'instant'});beep(523,392)}};if($('#relock'))$('#relock').onclick=()=>{S.open=false;swapRun();if(S.job==='d'&&!secret())S.job='w';swapRun();for(const j in JOBS){if(!hasW(j,S.eq[j]|0))S.eq[j]=[3,2,1,0].find(i=>hasW(j,i));if(!sk(j))S.sk[j]=0}setOpen(false)};if($('#unlock'))$('#unlock').onsubmit=e=>{e.preventDefault();if($('#pw').value.trim()===PASS){beep(523,784,1047);setOpen(2)}else{beep(240,180);$('#pw').value='';$('#pwmsg').textContent='密碼不對，再試一次。';$('#pw').focus()}};FS.show();$('#fs').onclick=FS.flip;town();Stage.mount($('#stage'))}
const town=()=>{const j=S.job||'w';Stage.home(j,['p','m','a','w',...(secret()?['d']:[])].filter(k=>k!==j).slice(0,4),EV())};

// ---- 切換玩家 ----
function who(msg,edit){view='who';const L1=alive();
app.innerHTML=`<div class="wrap page"><div class="head"><h2 tabindex="-1">切換玩家</h2><a class="a line" href="#home">回到地圖</a></div><p style="color:var(--soft);margin-bottom:20px">每個人的等級、星星、金幣、武器和圖鑑都分開存。</p><div class="who">${L1.map(p=>{const c=p.id===P.cur,q=c?S:readS(p.id),v=q&&merge(FRESH(),q),st=v&&N.reduce((a,i)=>a+(v.stars[i]|0),0);return`<div class="win ${c?'now':''}" data-p="${p.id}">${edit===p.id?`<form class="edit"><label for="en">新的名字</label><input id="en" maxlength="8" autocomplete="off" value="${esc(p.name)}"><div class="row"><button class="go">存起來</button><button class="line" type="button" data-a="no">取消</button></div></form>`:edit==='x'+p.id?`<p>要刪除 <b class="nz">${esc(p.name)}</b> 和全部紀錄嗎？刪除後不能復原。</p><div class="row"><button class="go" data-a="yes">確定刪除</button><button class="line" data-a="no">取消</button></div>`:`<div class="nm"><i class="face" ${v?.job?`style="background-image:url(${ART['face'+v.job+(v.sk[v.job]?'_'+v.sk[v.job]:'')]})"`:''}></i><div><h3 class="nz">${esc(p.name)}</h3><p>${v?`${v.job?JOBS[v.job].n+' ':''}Lv.${lvOf(v.xp?.[v.job]??(v.xp&&Object.keys(v.xp).length?0:v.exp))}，${st} 顆星，${v.coins} 金幣${v.mb?`，最高連勝 ${Math.min(MIXN,v.mb)} 場`:''}`:'切換後載入紀錄'}</p></div></div><div class="row">${c?'<button class="go" data-a="play">目前玩家</button>':'<button class="yel" data-a="use">換成這位</button>'}<button class="line" data-a="ren">改名</button>${L1.length>1?'<button class="line" data-a="del">刪除</button>':''}</div>`}</div>`}).join('')}</div>
${L1.length<40?`<form id="addp"><label for="pn">新增玩家</label><div class="row"><input id="pn" maxlength="8" autocomplete="off" placeholder="輸入名字或暱稱"><button class="yel">新增</button></div><p id="pmsg" role="alert">${msg||''}</p></form>`:''}</div>`;
const bad=(n,id)=>!n?'請先輸入名字。':alive().some(p=>p.name===n&&p.id!==id)?'這個名字已經有人用了，換一個試試。':'',put=(id,o)=>{P.list=P.list.map(p=>p.id===id?{...p,...o,t:Date.now()}:p);saveP()};
app.querySelectorAll('[data-p]').forEach(w=>{const id=w.dataset.p,go={use(){toPlayer(id);beep(523,784);location.hash='home'},play(){location.hash='home'},ren(){who('',id);$('#en').focus();$('#en').select()},del(){who('','x'+id);$('[data-a=no]').focus({preventScroll:true})},no(){who()},yes(){const c=id===P.cur;put(id,{del:1});wipeDoc(id);try{localStorage.removeItem(keyOf(id))}catch{}if(c)toPlayer(alive()[0].id,1);beep(523,392);who()}};
w.querySelectorAll('[data-a]').forEach(b=>b.onclick=go[b.dataset.a]);const f=w.querySelector('.edit');if(f)f.onsubmit=e=>{e.preventDefault();const n=$('#en').value.trim(),m=bad(n,id);if(m){$('#pmsg')&&($('#pmsg').textContent=m);$('#en').focus();return}put(id,{name:n});beep(660);who()}});
if($('#addp'))$('#addp').onsubmit=e=>{e.preventDefault();const n=$('#pn').value.trim(),m=bad(n);if(m){$('#pmsg').textContent=m;$('#pn').focus();return}const id=Date.now().toString(36)+rnd(1296).toString(36);P.list.push({id,name:n,t:Date.now()});toPlayer(id);beep(523,659,784);location.hash='home'}}

// ---- 收集圖鑑 ----
// S.dex：c7x8 乘法卡、s 魔物、g 黃金魔物、b 頭目（b0 魔王）、r 已領過整排獎勵
const DK=[...N.map(n=>'h'+n),...SKS,...N.map(n=>'s'+n),...N.map(n=>'g'+n),...N.map(n=>'b'+n),'b0',...N.flatMap(a=>N.map(b=>`c${a}x${b}`))];
const gname=n=>'黃金'+NM[n].replace(/^(藍|綠焰)/,''),got=k=>!!S.dex[k]||(/^[sb][1-9]$/.test(k)&&S.stars[k[1]]>0)||(k==='b0'&&S.best>=20)||false,own=k=>ALLOPEN()||got(k),dexN=()=>DK.filter(own).length;
const add=k=>{const o=got(k);S.dex[k]=1;return!o};
function card(a,b){let t=add(`c${a}x${b}`)?`收到新的乘法卡！`:'';for(const n of N)if(!S.dex['r'+n]&&N.every(y=>S.dex[`c${n}x${y}`])){S.dex['r'+n]=1;S.coins=cap(S.coins+10);t=`集滿 ${n} 的乘法卡，得到 10 金幣！`}return t}
const bpic=n=>{const[x,y,w,h]=ATLAS[n].idle[0],z=Math.min(1,104/Math.max(w,h));return`<span class="bp" style="width:${w*z}px;height:${h*z}px"><i style="width:${w}px;height:${h}px;background:url(s/${n}.png) -${x}px -${y}px;transform:scale(${z})"></i></span>`};
function dex(){view='dex';const sec=(t,d,ks,pic,nm,c)=>`<h3>${t} <small>${ks.filter(own).length} / ${ks.length}</small></h3><p style="color:var(--soft)">${d}</p><div class="dex ${c||''}">${ks.map(k=>{const o=own(k),n=+k[1];return`<div class="win ${o?'':'off'}">${pic(n)}<span>${o?nm(n):'？？？'}</span></div>`}).join('')}</div>`,big=n=>im('big'+n);
app.innerHTML=`<div class="wrap page"><div class="head"><h2 tabindex="-1">收集圖鑑</h2><span style="font-size:24px">${dexN()} / ${DK.length}</span></div>
<h3>乘法卡 <small>${DK.filter(k=>k[0]==='c'&&own(k)).length} / 81</small></h3><p style="color:var(--soft)">答對一題就收到那張卡，集滿一橫排得到 15 金幣。</p><div class="cards" role="table" aria-label="乘法卡">${`<b>×</b>`+N.map(b=>`<b>${b}</b>`).join('')+N.map(a=>`<b>${a}</b>`+N.map(b=>own(`c${a}x${b}`)?`<i class="c${N.every(y=>own(`c${a}x${y}`))?' full':''}" aria-label="${a} × ${b} = ${a*b}">${a*b}</i>`:`<i aria-label="${a} × ${b} 還沒收到">?</i>`).join('')).join('')}</div>
<h3>通關道具 <small>${N.filter(got9).length} / 9</small></h3><p style="color:var(--soft)">第 1 到 9 關的隱藏王各帶著一件，隨機試煉不會拿到。拿到後可以打開或關掉，集滿九件會得到最強道具。</p><div class="perks">${[...N,10].map(x=>perk(x,'',(got9(x)?has(x)?'':'rest':'off')+(x>9?' max':''),got9(x)?`<button class="nz ${has(x)?'yel':'line'}" id="o-${x}" role="switch" aria-checked="${has(x)}" aria-label="${GEAR[x][0]}">${has(x)?'使用中':'已關閉'}</button>`:`<em>${x>9?'集滿九件':`第 ${x} 關`}</em>`)).join('')}</div>
<h3>造型 <small>${SKS.filter(own).length} / ${SKS.length}</small></h3><p style="color:var(--soft)">在隨機試煉用哪個角色連勝，就拿哪個角色的造型：1 場稀有、3 場史詩、5 場傳說。拿到傳說後，再連勝 5 場拿究極造型：永遠變身，大絕每回合都能放，技能不用 MP。在「換職業」切換。</p><div class="dex">${SKS.map(k=>`<div class="win sk t${k[2]} ${own(k)?'':'off'}"><i class="sp" style="background-image:url(${ART['idle'+k]})"></i><span>${own(k)?skn(k):TN[k[2]]}${BT(+k[2])?`<small style="display:block">${BT(+k[2]).replace('、','<br>')}</small>`:''}</span></div>`).join('')}</div>
${sec('魔物','打倒冒險路上的魔物就會收進圖鑑。',N.map(n=>'s'+n),big,n=>NM[n])}${sec('黃金魔物','偶爾才會出現，遇到要把握機會！',N.map(n=>'g'+n),big,gname,'au')}${sec('頭目','打倒每一關的頭目。魔王要命中 20 次才會收進來。',[...N.map(n=>'b'+n),'b0'],n=>bpic('b'+n),n=>F[n][3])}${sec('隱藏王','打倒關卡王以後，有 40% 的機會現身，全身發出紅光。和牠戰鬥時，每題限時 20 秒。只收錄在第 1 到 9 關打倒的。',N.map(n=>'h'+n),n=>bpic('h'+n),HB,'red')}</div>`;
[...N,10].forEach(x=>{if($('#o-'+x))$('#o-'+x).onclick=()=>{if(S.off[x])delete S.off[x];else S.off[x]=1;save();beep(S.off[x]?330:660);const y=scrollY;dex();scrollTo({top:y,behavior:'instant'});$('#o-'+x).focus({preventScroll:true})}})}

// ---- 選擇職業 ----
const por=(k,x='')=>{const n=FR[k];return`<i style="--n:${n};background-image:url(${ART['idle'+k+x]})"></i>`},FR=Object.fromEntries(Object.keys(JOBS).map(k=>[k,ATLAS[k].idle.length]));
function jobs(then){view='job';/* 還沒選職業就按開始挑戰，會從鎖住捲動的畫面過來 */adv1('');app.innerHTML=`<div class="wrap page"><div class="head"><h2 tabindex="-1">選擇你的職業</h2>${then?'':'<a class="a line" href="#home">回到地圖</a>'}</div><p style="color:var(--soft);margin-bottom:22px">隨時可以換職業。每升 4 級攻擊 +1，最多 +3。等級和武器是各職業分開，星星、金幣和道具共用。</p><div class="jobs">${Object.entries(JOBS).map(([k,j])=>k==='d'&&!secret()?`<div class="win hid"><div class="por">${por(k)}</div><h3>？？？</h3><p>隱藏角色。九個地區全部通關，並在魔王戰拿到至少一顆星，就會加入。</p><p class="tr">目前通過 ${gear()} / 9 關，魔王戰${S.best>=8?'已達成':'未達成'}</p></div>`:`<div class="win ${S.job===k?'now':''}"><div class="por">${por(k,sk(k))}</div><h3>${j.n} <small>Lv.${lv(k)}</small></h3><div class="sks" role="group" aria-label="${j.n}的造型">${[0,1,2,3,4].map(n=>{const o=!n||hasS(k+'_'+n),c=(S.sk[k]|0)===n;return`<button class="line t${n} ${c?'on':''}" id="k-${k}${n}" aria-pressed="${c}" aria-label="${o?n?SKN[k][n-1]:'原本造型':TN[n]+'造型，還沒拿到'}" ${o?'':'disabled'}>${o?`<i class="face" style="background-image:url(${ART['face'+k+(n?'_'+n:'')]})"></i>`:'？'}</button>`}).join('')}</div><p class="skn">造型：${sk(k)?skn(k+sk(k)):'原本'}${sk(k)?`（${BT(+sk(k)[1])}）`:''}</p><p>${j.d}</p><p class="tr own">${j.own[0]}：${j.own[1]}</p><p class="tr">專長：${j.tr}</p><ul><li>普攻<span>抓準時機，有機會會心一擊</span></li>${j.sk.map(s=>`<li>技能：${s[1]}<span>${!knows(s[0],k)?`Lv.${s[0]} 學會`:'MP '+s[2]}，${s[3]}</span></li>`).join('')}<li>大絕：${j.ult[0]}<span>強化變身時才能使用，傷害 ${j.ult[1]}</span></li></ul><button class="${S.job===k?'line':'go'}" id="j-${k}">${S.job===k?'目前職業':`成為${j.n}`}</button></div>`).join('')}</div></div>`;
for(const k in JOBS)for(const n of[0,1,2,3,4]){const b=$(`#k-${k}${n}`);if(b)b.onclick=()=>{S.sk[k]=n;save();beep(660,880);const y=scrollY;jobs(then);scrollTo({top:y,behavior:'instant'});$(`#k-${k}${n}`).focus({preventScroll:true})}}
Object.keys(JOBS).filter(k=>$('#j-'+k)).forEach(k=>$('#j-'+k).onclick=()=>{swapRun();S.job=k;swapRun();save();beep(523,659,784,1047);if(then)then();else{jobs();$('#j-'+k).focus({preventScroll:true})}})}

// ---- 商店 ----
let wj='';
function shop(f){view='shop';if(!JOBS[wj])wj=S.job||'w';const it=(id,img,name,d,cost,own,dis)=>`<div class="win">${im(img)}<h3>${name}</h3><p>${d}</p><button class="${dis?'line':'yel'}" id="${id}" ${dis?'disabled style="opacity:.5"':''}>${own||cost+' 金幣'}</button></div>`;
app.innerHTML=`<div class="wrap page"><div class="head"><h2 tabindex="-1">冒險商店</h2><span class="ic" style="font-size:24px">${im('coin')}${S.coins} 金幣</span></div><h3>武器</h3><p style="color:var(--soft)">每個職業有自己的 4 把武器，換上後普攻、技能和大絕的傷害都會增加。</p><div class="tabs" role="group" aria-label="選擇職業">${Object.keys(JOBS).filter(k=>k!=='d'||secret()).map(k=>`<button class="${k===wj?'go':'line'}" id="t-${k}" aria-pressed="${k===wj}">${JOBS[k].n}</button>`).join('')}</div><div class="goods">${JOBS[wj].wp.map((n,i)=>{const o=hasW(wj,i),e=wLv(wj)===i;return`<div class="win">${im('wp'+wj+i)}<h3>${n}</h3><p>${i?`傷害 +${i}`:'基本武器'}</p><button class="${e?'go':o?'line':'yel'}" id="w-${i}" ${o||S.coins>=WC[i]?'':'disabled style="opacity:.5"'}>${e?'裝備中':o?'裝備':WC[i]+' 金幣'}</button></div>`}).join('')}</div><h3>道具</h3><div class="goods">${it('b-pot','potion','紅藥水',`恢復 1 顆愛心，每關最多 ${POTS} 瓶，現有 ${S.pot} 瓶`,25,S.pot>8?'帶滿了':'',S.coins<25||S.pot>8)}${it('b-scr','scroll','跳過卷軸',`跳過一題，直接攻擊，現有 ${S.scr} 張`,50,S.scr>8?'帶滿了':'',S.coins<50||S.scr>8)}${it('b-sh','pkshield','護盾',`少愛心時自動擋下，每關 1 次，現有 ${S.sh} 面`,25,S.sh>8?'帶滿了':'',S.coins<25||S.sh>8)}${it('b-tf','tfpot','變身藥水',`答題時喝下，${U()?'究極造型用不到':EV()?'補 2 格鬥氣':'馬上強化變身'}，現有 ${S.tf} 瓶`,100,S.tf>8?'帶滿了':'',S.coins<100||S.tf>8)}</div></div>`;
const buy=(c,fn,id)=>{if(S.coins<c)return;S.coins-=c;fn();save();beep(880,1175);shop(id)};Object.keys(JOBS).forEach(k=>{if($('#t-'+k))$('#t-'+k).onclick=()=>{wj=k;beep(500);shop('#t-'+k)}});WC.forEach((c,i)=>$('#w-'+i).onclick=()=>{if(hasW(wj,i)){S.eq[wj]=i;save();beep(660);shop('#w-'+i)}else buy(c,()=>{(S.wp[wj]??={})[i]=1;S.eq[wj]=i},'#w-'+i)});$('#b-pot').onclick=()=>buy(25,()=>S.pot++,'#b-pot');$('#b-tf').onclick=()=>buy(100,()=>S.tf++,'#b-tf');$('#b-sh').onclick=()=>buy(25,()=>S.sh++,'#b-sh');$('#b-scr').onclick=()=>buy(50,()=>S.scr++,'#b-scr');
if(f)$(f)?.focus({preventScroll:true})}

// ---- 教學 ----
function stall(n){view='stall';if(L.n!==n)L={n,k:1,hide:false,shown:{}};const[name,c,,,tip]=F[n];
app.innerHTML=`<div class="wrap page"><div class="head"><h2 tabindex="-1">${name}：${n} 的段</h2><div class="row"><a class="a line" href="#home">回到地圖</a>${isOpen(n)?`<a class="a go" href="#play-${n}">準備好了，挑戰${F[n][3]}</a>`:`<a class="a line" href="#stall-${n-1}">先通過第 ${n-1} 關才能挑戰</a>`}</div></div>
<div class="learn"><div class="tray" id="tray" aria-live="polite"></div><div><div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>${n} 的口訣</h3><button class="line" id="hide" ></button></div><ul class="facts" id="facts"></ul></div></div>
<div class="tips"><div><h3>記憶訣竅</h3><p>${tip}</p></div><div><h3>交換也一樣</h3><p id="swap"></p></div></div>
<div class="row" style="margin-top:28px;justify-content:space-between">${n>1?`<a class="a line" href="#stall-${n-1}">上一段</a>`:'<span></span>'}${n<9?`<a class="a line" href="#stall-${n+1}">下一段</a>`:'<a class="a line" href="#table">看完整乘法表</a>'}</div></div>`;
$('#hide').onclick=()=>{L.hide=!L.hide;L.shown={};lesson()};lesson()}
function lesson(focus){const{n,k,hide}=L,p=n*k,vis=!hide||L.shown[k];
$('#tray').innerHTML=`<div class="pic">${skew(n,k)}</div><p>每隊 ${n} 隻，有 ${k} 隊</p><div class="eq">${n} × ${k} = ${vis?p:'<span class="box">?</span>'}</div><p>${k>1?Array(k).fill(n).join(' + '):n+' 的 1 倍'}</p><div class="say">${vis?verse(n,k):CN[n]+CN[k]+'……'}</div><div class="row"><button class="line" id="pv" ${k===1?'disabled style="opacity:.35"':''}>少一隊</button>${canSay?'<button class="line" id="sp">聽口訣</button>':''}<button class="yel" id="nx" ${k===9?'disabled style="opacity:.35"':''}>多一隊</button></div>`;
$('#facts').innerHTML=N.map(i=>`<li><button data-k="${i}" ${i===k?'aria-current="true"':''}><span>${n} × ${i} = ${hide&&!L.shown[i]?'?':n*i}</span><i class="${hide&&!L.shown[i]?'hid':''}">${hide&&!L.shown[i]?'點我看答案':verse(n,i)}</i></button></li>`).join('');
$('#hide').textContent=hide?'顯示全部答案':'遮住答案自我測驗';
$('#swap').textContent=k===n?`${n} × ${n} 是「自己乘自己」，排起來剛好是正方形，一共 ${vis?p:'?'} 隻。`:`${n} × ${k} 和 ${k} × ${n} 都是 ${vis?p:'?'}。背不出 ${CN[n]}${CN[k]}，就想想 ${CN[k]}${CN[n]}。`;
const go=d=>{L.k+=d;beep(330+L.k*40);lesson(d>0?'#nx':'#pv')};$('#pv').onclick=()=>go(-1);$('#nx').onclick=()=>go(1);if(canSay)$('#sp').onclick=()=>say(verse(n,k));
$('#facts').querySelectorAll('button').forEach(b=>b.onclick=()=>{L.k=+b.dataset.k;if(L.hide)L.shown[L.k]=1;beep(330+L.k*40);lesson(`[data-k="${L.k}"]`)});
if(focus)$(focus)?.focus({preventScroll:true})}

// ---- 完整乘法表 ----
function table(){view='table';app.innerHTML=`<div class="wrap page"><div class="head"><h2 tabindex="-1">九九乘法表</h2></div><div class="learn"><table class="tb"><thead><tr><th>×</th>${N.map(b=>`<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${N.map(a=>`<tr><th scope="row">${a}</th>${N.map(b=>`<td><button data-a="${a}" data-b="${b}" aria-label="${a} 乘 ${b} 等於 ${a*b}">${a*b}</button></td>`).join('')}</tr>`).join('')}</tbody></table><div class="tray" id="tray" aria-live="polite"></div></div><p style="margin-top:16px">點任何一格，看它是幾隊、每隊幾隻。磚紅色是答案相同的其他格子。</p></div>`;
app.querySelectorAll('.tb button').forEach(b=>b.onclick=()=>{T={a:+b.dataset.a,b:+b.dataset.b};beep(500);cell()});cell()}
function cell(){const{a,b}=T;app.querySelectorAll('.tb button').forEach(e=>{const x=+e.dataset.a,y=+e.dataset.b;e.className=x===a&&y===b?'on':x*y===a*b?'eq2':(x===a&&y<b)||(y===b&&x<a)?'ln':''});
$('#tray').innerHTML=`<div class="pic">${skew(a,b)}</div><p>每隊 ${a} 隻，有 ${b} 隊</p><div class="eq">${a} × ${b} = ${a*b}</div><div class="say">${verse(a,b)}</div>${canSay?'<div class="row"><button class="line" id="sp">聽口訣</button></div>':''}`;if(canSay)$('#sp').onclick=()=>say(verse(a,b))}

// ---- 出題 ----
function opts(a,b,t){const p=a*b,ans=t==='gap'?b:p,s=new Set([ans]),c=t==='gap'?mix(N):[...mix([a*(b+1),a*(b-1),(a+1)*b,(a-1)*b,p%10*10+(p/10|0)]),...mix([p+1,p+2,p+10,p-1,p+3])];for(const v of c)if(s.size<4&&v>0&&v<100)s.add(v);return mix([...s])}
const mk=(a,b,t)=>({a,b,t,o:t==='key'?null:opts(a,b,t)}),ansOf=q=>q.t==='gap'?q.b:q.a*q.b;

// ---- 冒險 ----
// G.st：walk 走動、ask 答題、aim 抓時機、hit 出招中、ok 答對、no 答錯、got 開到寶箱
const KIND={k:'coin',s:'slime',c:'chest',b:'boss',m:'coin'};
const LEN=79.6,/* 使用者要求裝置之間要有空地、不要重疊：任兩個裝置的邊緣至少隔 1 格（檢查：build/tests/lay.js）。頭目在 78.6：開戰會後退將近 5 格，所以 69 到頭目之間不放機關 */co=(id,x,h)=>({id,k:'coin',img:'coin',x,z:0,r:1,h}),things=n=>[co('m0',1.2),co('m1',2.5),co('m2',3.8),co('m6',4.9,66),co('m3',31),co('m4',31.8),co('m5',32.6),co('m7',61.3,n===3?110:66),co('m8',66,n===3?110:66),...[8,28.4,58.3].map((x,i)=>({id:'s'+i,k:'slime',img:'s'+n,x,z:0,r:1.5,roam:1})),{...co('k0',21.4,88),gem:1,r:1.1},{...co('k1',19.4,104),gem:1,r:1.1},{id:'c0',k:'chest',img:'chest',x:11.5,z:0,r:1.3},{id:'c1',k:'chest',img:'chest',x:54.9,z:0,r:1.3},{id:'b',k:'boss',img:'b'+n,x:78.6,z:.8,r:2.2}];
// 地圖機關：越後面的關卡越多。大門上是乘法題，三把鑰匙各有一個號碼，帶對的那把才打得開
const traps=n=>{const a=G.mix?1+rnd(9):n,b=2+rnd(8),ks=mix([b,...mix([b-2,b-1,b+1,b+2].filter(v=>v>0&&v<10)).slice(0,2)]),pit=(x,p=0)=>({t:'pit',x,w:32+n*2+p});G.lock={a,b};
return{lair:70.8,feat:FEAT[n][0],hz:[pit(15.5),{t:'spring',x:19,m:n===3},...SCENE[n](pit),n>6&&n<9&&pit(63.4,-4),n>4&&{t:'spike',x:68.1,w:24}].filter(Boolean),keys:ks.map((v,i)=>({x:[44.7,46.7,48.7][i],h:70,v})),door:{g:G.mix?'D':'ACB'[(n-1)/3|0],x:51.6,k:b,text:`${a}×?=${a*b}`,done:`${a}×${b}=${a*b}`}}};
// 場景特色（使用者 2026-12-24「直接做」）：每關一種，取代原本的落石、噴火和第二個落穴。畫法和碰撞在 stage.js。FEAT 是 [開始說明的位置, 說明]
const FEAT=[0,[17,'順風吹來了！跟著風跑得更快、跳得更遠。'],[2,'洞窟好暗！發光的蘑菇會照亮陷阱。'],[17,'踩到大蘑菇會彈得很高，洞口也能靠它跳過去！'],[17.4,'幽靈地板會消失！等它亮起來再過去。'],[17.4,'小心流沙！一直跳才不會沉下去。'],[17,'前面有滾石！看準時機跳過去。'],[17.4,'地面發亮就是熔岩要噴了，先停下來！'],[29.6,'冰面很滑，停下來會多滑一段！'],[17,'飛龍來了！地上有紅圈的地方會掉火球。']];
const SCENE=[0,()=>[{t:'wind',x:23.8,w:110},{t:'wind',x:38,w:170}],
()=>[5.3,13.45,23.6,34.4,37,42.4,60.9,64].map(x=>({t:'glow',x})).concat({t:'spike',x:39.7,w:24}),
()=>[{t:'pit',x:38,w:168},...[[-50,2],[50,2],[0,1]].map(([d,p])=>({t:'spring',x:38+d/20,m:1,p})),{t:'spring',x:61.6,m:1},{t:'spring',x:66,m:1}],
()=>[{t:'ghost',x:22.4,w:56},{t:'ghost',x:38,w:92}],
()=>[{t:'sand',x:22.9,w:76},{t:'sand',x:38,w:112}],
()=>[{t:'roll',x:25.3,x2:21.4},{t:'roll',x:41.6,x2:35}],
()=>[{t:'lava',x:23.2,i:0},{t:'lava',x:35,i:0},{t:'lava',x:38,i:1},{t:'lava',x:41,i:2}],
p=>[{t:'ice',x:38.65,w:190},p(38,-10)],
()=>[{t:'dragon',x:23.35,n:3},{t:'dragon',x:38,n:4}]];
const TRAP={ghost:'幽靈地板消失了',sand:'陷進流沙了',roll:'被滾石撞到了',lava:'被熔岩燙到了',dragon:'被飛龍的火球打到了',pit:'掉進落穴了',spike:'踩到尖刺了',rock:'被落石打到了',fire:'被火焰燙到了'};
function trap(t,v){if(view!=='play'||G.st!=='walk')return;const{a,b}=G.lock,p=a*b;
if(t==='key'){G.msg=`拿到 ${v} 號鑰匙。大門寫著 ${a} × ? = ${p}。`;beep(880,1175)}
else if(t==='open'){const c=5*(has(9)?2:1);G.earn+=c;S.coins=cap(S.coins+c);const m=card(a,b),hl=G.life<hpMax();if(hl){G.life++;const h=$('.hud .hearts');if(h)h.outerHTML=hearts()}save();G.msg=`${a} × ${b} = ${p}，大門打開了！得到 ${c} 金幣${hl?'，恢復 1 顆愛心':''}。${m}`;G.gate=1;beep(523,659,784,1047)}
else if(t==='locked'){G.msg=v?`${a} × ${v} = ${a*v}，不是 ${p}。換一把鑰匙試試！`:`大門寫著 ${a} × ? = ${p}，帶正確號碼的鑰匙來開門。`;beep(240,180)}
else if(t==='feat')G.msg=FEAT[G.n][1];
else if(t==='spring'){beep(392,659,988);return}
else if(t==='lair'){if(G.done.includes('b'))return;G.msg=`前面就是${F[G.n][3]}的地盤，小心！${slimes()?`先打倒剩下的 ${slimes()} 隻魔物。`:''}`;beep(196,165,131)}
else{if(block())G.msg=`${TRAP[t]}，護盾擋下來了！`;else{G.life--;G.msg=`${TRAP[t]}，少 1 顆愛心。`;if(!revive()&&G.life<1){/* 愛心扣完：讓受傷動作播一下，再顯示失敗 */G.st='out';G.by=TRAP[t];G.msg=`${TRAP[t]}，愛心用完了！`;Stage.move(0);timer=setTimeout(()=>{shut();G.end=true;play()},1100)}}beep(200,150);const h=$('.hud .hearts');if(h)h.outerHTML=hearts()}walkText()}
const slimes=()=>['s0','s1','s2'].filter(x=>!G.done.includes(x)).length;
// 隨機試煉（mix）：地區、魔物和題目全部隨機，地區只從已經打開的關卡挑
function start(mode,n=0,mix0=0){if(!S.job){jobs(()=>{start(mode,n,mix0);focusTop()});return}if(mix0){settle();n=mix(N.filter(isOpen))[0]}G={mode,n,mix:mix0,mon:mix0?Object.fromEntries(mix(N).slice(0,3).map((k,i)=>['s'+i,k])):null,run:Date.now(),st:mode==='level'?'walk':'ask',done:[],bag:[],life:3+hb(),hpm:3+hb(),wrong:0,combo:0,mp:mp0(),ki:EV()?3:has(3)?2:0,form:EV()?99:0,log:'',gold:has(8)||rnd(10)<4?'s'+rnd(3):'',top:0,got:0,earn:0,inp:'',pick:null,bad:[],ok:0,hits:0,i:0,left:60,end:false,g0:gear(),msg:''};
if(mode==='review')G.list=mix(Object.keys(S.miss)).slice(0,10);if(mode!=='level'){G.foe='b';ask()}enter();play()}
function enter(){const{mode,n}=G;Stage.speed=has(7)?8:5.500;Stage.perk={jump2:has(2),magnet:has(4)};Stage.touch=touch;Stage.hero(S.job||'w');Stage.form(G.form>0);
Stage.trap=trap;if(mode==='level')Stage.world('l'+G.run,n,LEN,things(n).filter(e=>!G.done.includes(e.id)).map(e=>({...e,img:G.mon?.[e.id]?'s'+G.mon[e.id]:e.img,gold:e.id===G.gold})),traps(n));else Stage.world(mode+G.run,mode==='boss'?0:1,6,[{id:'b',k:'boss',img:mode==='boss'?'b0':'b1',x:4,z:.8,r:2}])}
function fact(){if(!G.bag.length)G.bag=mix(N);const b=G.bag.pop();if(G.q&&G.q.b===b&&G.bag.length){G.bag.unshift(b);return G.bag.pop()}return b}
// 專屬玩法（使用者 2026-12-24 選定）：劍士暈眩 20%、盜賊連續答對必定會心、弓箭手 5 秒內找到弱點 +2、法師冰凍、暗影術士詛咒 3 題各 2 點。只在關卡裡有效
const STUN=.2,WEAK=5000,CURSE=[3,2],mine=j=>is(j)&&G.mode==='level',sure=()=>mine('p')&&G.combo>1;
const marks=()=>{const f=G.mode==='level'&&G.foe?.[0]!=='c';if(G.st==='hit')return;Stage.mark(f?{warn:!!G.def&&G.st==='ask',stun:G.stn===1,ice:!!G.ice,curse:G.curse|0,weak:!mine('a')?0:G.st==='ask'?G.wt+WEAK:G.st==='cmd'||G.st==='aim'?G.weak?1:0:0}:{})};
const POTS=2;   // 紅藥水每關最多喝幾瓶
// 頭目攻擊（使用者：第三關開始，答對才可以擋下，限制 30 秒）：頭目每挨 2 下就出手 1 次（第 1、3、5…下之後），那一題是「擋攻擊」，答對只擋下、不出招；MP 和鬥氣照樣 +1
const BATK=()=>(G.foe==='b'||G.foe==='h')&&HARD()>2;
const LIM=()=>G.foe==='b'?30:20;   // 每題秒數：關卡王生氣後 30 秒，隱藏王 20 秒
function ask(){G.def=0;G.stn=0;G.weak=false;G.wt=performance.now()+400;/* 剛換題時按鈕鎖住 0.4 秒，不算在內 */G.lt=LIM()*1000;G.st='ask';G.inp='';G.pick=null;const{mode,n}=G;
if(mode==='boss'){let a,b;do{a=2+rnd(8);b=2+rnd(8)}while(G.q&&G.q.a===a&&G.q.b===b);G.q=mk(a,b,'key')}
else if(mode==='review'){const k=G.list[G.i];G.q=mk(+k[0],+k[2],G.i%2?'key':'pick')}
else{const c=G.foe[0],t=c==='c'?'gap':c==='s'?mix(['pick','pick','pic'])[0]:mix(['pick','gap','key','key'])[0];let a=n,b;if(G.mix){const o=G.q,w=Object.keys(S.miss);do{const k=w.length>1&&rnd(4)===0?w[rnd(w.length)]:'';a=k?+k[0]:1+rnd(9);b=k?+k[2]:1+rnd(9)}while(o&&o.a===a&&o.b===b)}else b=fact();G.q=mk(a,b,a===1&&t==='gap'?'pick':t)}}
const KN=()=>G.mon?.[G.foe]||G.n,/* 難度：血量照關卡固定往上（SHP 小怪、BHP 頭目），隨機試煉比的是連續答對，血量跟著自己的攻擊加成走（MK），強弱角色題數差不多，連勝只加一點點。
AEX 是照順序玩到那一關該有的攻擊加成；沒到的就會吃力，超過的部分怪物血量才跟著多，免得太輕鬆 */SHP=[0,6,7,9,11,13,14,16,19,20],BHP=[0,22,28,30,34,43,48,55,66,72],AEX=[0,0,0,1,1,2,3,3,5,5],MK=[3,6],/* 究極造型是獎勵，一般關卡不會因為它多加血；隨機試煉照舊跟著攻擊加成走 */OVER=()=>Math.max(0,ATK()-(U()?bon()+(has(10)?0:2):0)-AEX[HARD()]),HARD=()=>G.mix?Math.min(9,3+S.mw):G.n,ATK=()=>W()+bon()+lvA()+(EV()?2:0),mx=()=>G.foe==='b'||G.foe==='h'?(G.mix?18+2*HARD()+MK[1]*ATK():BHP[HARD()]+6*OVER()):G.mix?6+(HARD()/3|0)+MK[0]*ATK():SHP[HARD()]+2*OVER(),rage=()=>G.foe==='b'&&HARD()>4&&G.hp<=mx()/2,timed=()=>G.foe==='h'||!!G.def||rage(),isGold=()=>G.foe===G.gold,foeName=()=>G.foe==='b'?F[G.n][3]:G.foe==='h'?HB(G.n):isGold()?gname(KN()):NM[KN()]||'魔物',cbo=()=>G.mode==='level'?Math.min(2,G.combo/3|0):0;
function touch(id,stomp){if(view!=='play'||G.st!=='walk')return;const c=id[0];
if(c==='m'){G.done.push(id);G.got++;const all=G.got===9,v=G.n*(has(9)?2:1)+(all?5:0);G.earn+=v;S.coins=cap(S.coins+v);saveSoon();Stage.kill(id,true);all?beep(784,988,1319,1568):beep(988,1319);G.msg=`每枚 ${G.n} 元，撿了 ${G.got} 枚：${G.n} × ${G.got} = ${G.n*G.got}${has(9)?'，加倍！':'。'}${all?'全部收集，多送 5 金幣！':''}`;walkText();return}
if(c==='k'){G.done.push(id);const v=10*(has(9)?2:1);G.earn+=v;S.coins=cap(S.coins+v);saveSoon();Stage.kill(id,true);beep(880,1175,1760);G.msg=`拿到高空寶石，換成 ${v} 金幣！`;walkText();return}
if(id==='b'&&slimes()){G.msg=`${F[G.n][3]}被 ${slimes()} 隻魔物保護著，往回走打倒牠們。`;beep(200);walkText();return false}
G.foe=id;G.ice=G.curse=0;const sm=stomp&&c!=='c';const sd=2+ATK();G.hp=mx()-(sm?sd:0);G.fresh=true;G.log=c==='c'?'上了乘法鎖的寶箱，只有一次機會！':`${sm?`踩頭先攻！${foeName()}受到 ${sd} 點傷害。`:`${foeName()}出現了！`}${isGold()?'打倒牠有 4 倍金幣！':''}`;ask();/* 上一隻被鷹眼打倒時，提示留到這一隻的第一題 */if(G.eye&&c!=='c'){G.eye=false;useHint()}sm?beep(262,523,784):beep(392,523);play()}
function walkText(){const w=$('#say'),put=(e,t)=>{if(e.dataset.v!==t){e.dataset.v=t;e.textContent=t}};if(!w)return;put(w,G.msg||'跳起來踩魔物的頭可以先攻，也能跳過落穴和陷阱！');$('#coins').textContent=S.coins;const s=slimes();put($('#goal'),s===1&&!G.gate?'找到正確的鑰匙，打開大門':s?`打倒魔物，還剩 ${s} 隻`:`前進，挑戰${G.hid?HB(G.n):F[G.n][3]}！`)}
// 商店買的護盾：自動擋下一次扣血，每關用掉 1 面
const hasSh=()=>S.sh>0&&!G.shu,block=()=>{if(!hasSh())return false;S.sh--;G.shu=1;save();return true};
// 復活羽毛：愛心用完時救回 1 顆，每關一次
const revive=()=>{if(G.life>0||!has(6)||G.rev)return false;G.rev=1;G.life=1;G.msg+='復活羽毛發光，救回 1 顆愛心！';return true};
const hearts=()=>`<span class="hearts${hpMax()>3?' h5':''}" role="img" aria-label="剩 ${G.life} 顆愛心">${Array.from({length:hpMax()},(_,i)=>i+1).map(i=>im('heart'+(i<=G.life?1:0))).join('')}${hasSh()?`<img class="shd" src="${ART.pkshield}" alt="護盾">`:''}</span>`;
const adv1=k=>{document.documentElement.classList.toggle('adv',!!k);document.body.dataset.st=k||''};
// 防誤觸：換到新畫面的瞬間先不接受手指點擊；離開關卡要先確認
let lockT=0,lockK='';
function guard(){const k=G.st+G.foe+(G.q?G.q.a+'x'+G.q.b:''),was=lockK;lockK=k;if(k===was||G.mode==='boss')return;const ms=was.startsWith('walk')||G.st==='walk'?650:380;lockT=performance.now()+ms;const e=app.querySelector('.play');if(e&&G.st!=='walk'){e.classList.add('lock');setTimeout(()=>e.classList.remove('lock'),ms)}}
app.addEventListener('click',e=>{if(view!=='play'||!e.detail)return;if(performance.now()<lockT&&e.target.closest('.play button')){e.preventDefault();e.stopPropagation()}},true);
const shut=()=>{document.querySelector('.sure')?.remove();Stage.freeze(false)};
app.addEventListener('click',e=>{const a=e.target.closest('.hud a');if(!a||view!=='play'||G.end)return;e.preventDefault();if($('.sure'))return;Stage.move(0);Stage.freeze(true);const d=document.createElement('div');d.className='sure';d.innerHTML=`<div class="win" role="alertdialog" aria-label="離開關卡"><h3>要離開嗎？</h3><p>${G.s?`這一關已經過了，現在離開就拿不到隱藏王的${G.mix?'金幣和經驗值':'道具'}。`:'這次還沒過關，離開後要重新挑戰。'}</p><div class="row"><button class="go" id="stay">繼續冒險</button><button class="line" id="leave">離開</button></div></div>`;app.append(d);$('#stay').onclick=shut;$('#leave').onclick=()=>{shut();location.hash=a.getAttribute('href')};$('#stay').focus({preventScroll:true})});
function play(){const keep=$('.sure');play1();if(keep&&!G.end)app.append(keep);guard()}
function play1(){view='play';adv1(G.end?'end':G.st);clearTimeout(timer);clearInterval(tick);cancelAnimationFrame(aimT);if(G.end)return result();
const lv0=G.mode==='level',boss=G.mode==='boss',walk=G.st==='walk',bg=`id="stage" style="background-image:url(map/b${lv0?G.n:boss?0:1}.jpg)"`,out=`<a class="a line" href="#${lv0&&!G.mix?'stall-'+G.n:'home'}">離開</a>`;
if(walk){app.innerHTML=`<div class="stage st-walk" ${bg}><div class="hud">${out}${hearts()}<span class="ic r">${im('coin','金幣')}<span id="coins"></span></span></div></div><div class="play"><div class="win"><h3 id="goal"></h3><p id="say" aria-live="polite"></p><div class="lr"><button class="yel" id="left">◀ 往左</button><button class="yel" id="right">往右 ▶</button><button class="go" id="jump">跳躍</button></div></div></div>`;
walkText();requestAnimationFrame(()=>{const w=$('#say');if(w)w.style.minHeight=w.offsetHeight+'px'});Stage.mode('walk');Stage.hero(S.job||'w');Stage.form(G.form>0);Stage.mount($('#stage'));for(const[id,d]of[['left',-1],['right',1]]){const b=$('#'+id),stop=()=>{Stage.move(0);b.classList.remove('dn')};b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}b.classList.add('dn');Stage.move(d)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=stop;b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(e.detail===0){Stage.move(d);setTimeout(()=>Stage.move(0),350)}}}{const b=$('#jump');b.onpointerdown=e=>{e.preventDefault();Stage.jump()&&beep(392,587)};b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(e.detail===0)Stage.jump()}}return}
const q=G.q,A=ansOf(q),p=q.a*q.b,done=G.st!=='ask',chest=G.foe[0]==='c',good=G.st!=='no'&&done;
const show=q.t==='key'?(done?(good?A:G.inp):G.inp)||'?':done?A:'?',bx=`<span class="box">${show}</span>`;
const hud=boss?`<span>剩 <span id="sec">${G.left}</span> 秒</span><span class="r">命中 ${G.hits}</span>`:lv0?(chest?'':`<span class="foe r">${foeName()}<span class="hp" role="img" aria-label="體力剩 ${G.hp} / ${mx()}"><i style="width:${G.hp/mx()*100}%"></i><b>${G.hp} / ${mx()}</b></span></span>`):`<span class="r">第 ${G.i+1} / ${G.list.length} 題</span>`;
const stat=lv0?`<div class="win stat"><i class="face${G.st==='no'?' sad':G.form?' up':''}" style="background-image:url(${ART['face'+(S.job||'w')+sk(S.job||'w')]})"></i><div><div class="ln1"><span>${JB().n} Lv.${lv()}</span></div><div class="ln1">${hearts()}<span class="mp"><span>MP ${U()?'∞':G.mp+'/'+mpMax()}</span><u><i style="width:${U()?100:G.mp/mpMax()*100}%"></i></u></span></div><div class="ki ${G.form?'on':''}" role="img" aria-label="${G.form&&!EV()?`變身中，還剩 ${G.form} 回合`:`鬥氣 ${G.ki} 格，集滿是 ${kiM()} 格`}"><span>${G.form&&!EV()?`變身剩 ${G.form} 回合`:'鬥氣'}</span>${G.form&&!EV()?'':kiBar(G.ki,kiM())}</div></div></div>`:'';
const log=t=>`<div class="log" aria-live="polite">${t}</div>`;
let body;
if(G.st==='cmd'){const w=W(),f=(G.form?2:0)+cbo()+bon()+lvA()+(G.weak?2:0)+(sure()?1:0),u=JB().ult;body=log(G.log2||`${verse(q.a,q.b)}！${G.card?`<b class="nc in">${G.card}</b>`:G.weak?'':'答對了，要怎麼做？'}${G.weak?'<b class="nc in">找到弱點，傷害 +2！</b>':''}`)+`<div class="cmd"><button id="atk"><em>普攻</em><strong>${JB().wp[w]}</strong><span>傷害 ${1+w+f}<i class="tm">，${sure()?'必定會心':'抓準時機更痛'}</i></span></button>${JB().sk.map((k,i)=>!knows(k[0])?`<button disabled><em>技能</em><strong>${k[1]}</strong><span>Lv.${k[0]} 學會</span></button>`:`<button data-s="${i}" ${(!U()&&G.mp<k[2])||(k[6]==='heal'&&G.life>=hpMax())||(k[6]==='hint'&&G.eye)?'disabled':''}><em>技能</em><strong>${k[1]}</strong><span>MP ${U()?'∞':k[2]}，${k[4]?k[3].replace(/傷害 \d+/,'傷害 '+(k[4]+w+f))+(k[6]?'':{m:'，冰凍',d:'，詛咒'}[S.job]||''):k[3]}</span></button>`).join('')}<button id="ult" class="ult" ${!G.form||EV()&&G.ki<3?'disabled':''}><em>大絕</em><strong>${u[0]}</strong><span>${!G.form?'變身後才能放':EV()&&G.ki<3?`休息 ${3-G.ki} 回合`:`傷害 ${u[1]+w+f}`}</span></button></div>${powBtn()}`}
else if(G.st==='aim')body=log('紅色指針進到金色區域時按下去，就是會心一擊！')+`<div class="aim"><i style="left:${(G.zone-G.zw/2)*100}%;width:${G.zw*100}%"></i><b id="mk"></b></div><button class="go big" id="swing">${JB().go}</button>`;
else if(G.st==='hit')body=log(G.msg);
else body=(G.st==='ask'&&G.log?log(G.log):'')+`<div class="bub">${q.t==='pic'||(q.hint&&!done)?`<div class="pic">${rows(q.a,q.b)}</div>`:''}${q.t==='pic'?`<p>每隊 ${q.a} 隻，有 ${q.b} 隊，一共 ${done?p:'幾'} 隻？</p>`:`<div class="eq">${q.t==='gap'?`${q.a} × ${bx} = ${p}`:`${q.a} × ${q.b} = ${bx}`}</div>`}</div>
${G.st==='got'?'':q.t==='key'?`<div class="keys">${[1,2,3,4,5,6,7,8,9,'x',0,'ok'].map(d=>`<button data-d="${d}" ${d==='ok'?'class="go"':''} ${done?'disabled':''} ${d==='x'?'style="font-size:20px"':''}>${d==='x'?'清除':d==='ok'?'送出':d}</button>`).join('')}</div>`:`<div class="opts">${q.o.map(v=>`<button class="opt ${done?(v===A?'ok':v===G.pick?'no':'dim'):q.hint&&q.cut.includes(v)?'dim':''}" data-v="${v}" ${done||(q.hint&&q.cut.includes(v))?'disabled':''}>${v}</button>`).join('')}</div>`}
${lv0&&G.st==='ask'&&!chest?`<div class="row tools${S.tf&&!chest?' t3 nz':''}"><button class="line" id="scr" ${S.scr?'':'disabled style="opacity:.45"'}>${im('scroll')}跳過 ${S.scr}</button>${chest?'':`<button class="line" id="pot" ${S.pot&&G.life<hpMax()&&(G.pu|0)<POTS?'':'disabled style="opacity:.45"'}>${im('potion')}補血 ${S.pot}</button>`}${S.tf&&!chest?`<button class="line" id="tfp" ${U()||(!EV()&&G.form)?'disabled style="opacity:.45"':''}>${im('tfpot')}變身 ${S.tf}</button>`:''}</div>`:''}
<div class="fb" aria-live="polite">${G.st==='ok'?`${G.def?'擋下攻擊了！':'命中！'}${verse(q.a,q.b)}${G.card?`<b class="nc">${G.card}</b>`:''}`:G.st==='got'?`${G.msg}<div class="row"><button class="go" id="cont">收下，繼續冒險</button></div>`:G.st==='no'?`${G.msg}正確答案：${q.a} × ${q.b} = ${p}，${verse(q.a,q.b)}${boss?'':'<div class="row"><button class="go" id="cont">記住了，繼續</button></div>'}`:''}</div>`;
app.innerHTML=`<div class="stage st-fight" ${bg}><div class="hud">${out}${hud}</div>${stat}${lv0&&G.combo>1&&G.st!=='no'?`<div class="cb${G.st==='cmd'?' pop':''}"><b>${G.combo}</b> 連擊${cbo()?`<small>傷害 +${cbo()}</small>`:''}${sure()?'<small>必定會心</small>':''}</div>`:''}${G.st==='ask'&&timed()?'<div id="lim" class="lim nz" role="timer"><span>剩 <b></b> 秒</span><u><i></i></u></div>':''}${G.fresh?'<div class="zap"></div>':''}</div><div class="play">${body}</div>`;G.fresh=false;
Stage.mode('battle',G.foe);Stage.hero(S.job||'w');marks();Stage.mount($('#stage'));
app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.v));app.querySelectorAll('.keys button').forEach(b=>b.onclick=()=>key(b.dataset.d));
/* 跳過卷軸（使用者：跳過一次直接攻擊）：這題不用答，直接選招式；頭目正在攻擊也一起躲開。不算答對，連擊、MP、鬥氣都不變 */if($('#scr'))$('#scr').onclick=()=>{S.scr--;G.def=0;G.weak=false;G.card='';G.log2=`用掉 1 張卷軸，跳過這題，直接攻擊！`;G.st='cmd';save();beep(700,900,1200);play()};
if($('#pot'))$('#pot').onclick=()=>{S.pot--;G.pu=(G.pu|0)+1;G.life++;save();beep(523,784);play()};
if($('#tfp'))$('#tfp').onclick=()=>{S.tf--;/* 永久變身時改成補 2 格鬥氣：剛放完大絕就喝，答對這題剛好又滿 3 格；超過 3 格也保留 */if(EV()){G.ki+=2;G.log=`喝下藥水，鬥氣補 2 格，現在有 ${G.ki} 格！`}else{G.form=formMax();G.log=`喝下藥水，強化變身！`}save();beep(330,440,554,659,880);play();Stage.act('power')};
if($('#cont')){$('#cont').onclick=adv;$('#cont').focus({preventScroll:true});$('#cont').scrollIntoView({block:'nearest'})}
if(G.st==='cmd'){$('#atk').onclick=()=>{if(sure())return strike('crit');G.st='aim';G.zone=.25+Math.random()*.5;G.zw=(has(1)?.24:.18)+(is('w')?.07:0);play()};app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const k=JB().sk[b.dataset.s];if(!U())G.mp-=k[2];strike(k)});if($('#ult'))$('#ult').onclick=()=>strike('ult');if($('#pow'))$('#pow').onclick=transform;$('#atk').focus({preventScroll:true})}
if(G.st==='ask'&&timed()){let t=performance.now();const show=()=>{const s=Math.ceil(G.lt/1000),e=$('#lim');if(!e)return;if(e.dataset.s!==String(s)){e.dataset.s=s;e.querySelector('b').textContent=s;e.classList.toggle('hot',s<=5);if(s<=5&&s>0)beep(520)}e.querySelector('i').style.width=G.lt/LIM()/10+'%'};show();
tick=setInterval(()=>{const a=performance.now(),d=a-t;t=a;if(d>1500||document.hidden||$('.sure'))return;G.lt-=d;if(G.lt<=0){G.lt=0;clearInterval(tick);answer(null);return}show()},100)}
if(G.st==='aim')aiming();
if(G.st==='ok')timer=setTimeout(adv,boss?450:1150);if(G.st==='no'&&boss)timer=setTimeout(adv,1500);
if(boss){G.dl??=Date.now()+G.left*1000;tick=setInterval(()=>{G.left=Math.max(0,Math.ceil((G.dl-Date.now())/1000));const s=$('#sec');if(s)s.textContent=G.left;if(G.left<=0){G.end=true;play()}},200)}}
function aiming(){const t0=performance.now(),m=$('#mk'),at=()=>{const p=((performance.now()-t0)/1150)%2;return p<1?p:2-p};const f=()=>{m.style.left=at()*100+'%';if(performance.now()-t0>4600)return strike('hit');aimT=requestAnimationFrame(f)};f();
$('#swing').onclick=()=>strike(Math.abs(at()-G.zone)<G.zw/2+.025?'crit':'hit');$('#swing').focus({preventScroll:true})}
// k：'hit' 普通、'crit' 會心，或 SK 裡的一個技能
const useHint=()=>{const q=G.q,A=ansOf(q);q.hint=true;q.cut=q.o?mix(q.o.filter(v=>v!==A)).slice(0,2):[]};
// 強化變身：不佔攻擊機會，接下來幾次攻擊傷害 +2，並解放大絕
// 關卡寶箱：一半開出金幣，一半開出道具（其中變身藥水 5%，其他三種平均）。帶滿 9 個的不會抽到，全滿就給金幣
function loot(){const q=rnd(100);if(q>=50)return'';if(q<5&&S.tf<9){S.tf++;return'一瓶稀有的變身藥水'}const l=[['pot','一瓶紅藥水'],['scr','一張跳過卷軸'],['sh','一個護盾']].filter(k=>S[k[0]]<9);if(!l.length)return'';const[k,t]=l[rnd(l.length)];S[k]++;return t}
// 變身按鈕：指令框外的下方，兩格高。集滿前顯示鬥氣，集滿時柔和閃光，變身中顯示還剩幾回合
const kiBar=(a,m)=>'<b></b>'.repeat(Math.min(a,m))+'<s></s>'.repeat(Math.max(0,m-a))+(a>m?`<u>+${a-m}</u>`:'');
function powBtn(){const up=G.form>0,ev=EV(),full=!up&&G.ki>=KI,a=up&&!ev?G.form:G.ki,m=up&&!ev?Math.max(formMax(),G.form):kiM();return`<button id="pow" class="pow${full?' full':''}${up?' on':''}" ${full?'':'disabled'}><em>變身</em><strong>${ev?'永久變身':up?`還剩 ${G.form} 回合`:full?'可以變身了！':'強化變身'}</strong><span>${U()?'大絕每回合都能放':ev?G.ki<3?`大絕再 ${3-G.ki} 回合亮起來`:'大絕隨時可以放':full?'傷害 +2，大絕亮起來':up?'大絕可以放了':`鬥氣 ${G.ki} / ${KI}，答對累積`}</span>${full?'':`<i class="pips">${kiBar(a,m)}</i>`}</button>`}
// 攻擊音效（sfx.js），跟著「音效開／關」
const sfx=(k,o={})=>{if(S.mute)return;try{wake();SFX.play(ac,S.job||'w',k,{still:matchMedia('(prefers-reduced-motion:reduce)').matches,...o})}catch{}};
function transform(){if(G.st!=='cmd'||G.ki<KI)return;G.ki=0;G.form=formMax();G.st='hit';G.msg=`${JB().n}強化變身！`;play();const[,e]=Stage.act('power');beep(330,440,554,659,880);timer=setTimeout(()=>{G.st='cmd';G.log2=`${JB().n}充滿力量！大絕可以放了。`;play()},e)}
function strike(k){if(G.st!=='aim'&&G.st!=='cmd')return;G.log2='';const ult=k==='ult',sk=Array.isArray(k)?k:null,w=W()+(G.form?2:0)+cbo()+bon()+lvA(),cr=k==='crit'||sure(),b0=ult?JB().ult[1]:sk?sk[4]:k==='crit'?(is('a')?3:2):1,b=b0&&b0+(sure()&&k!=='crit'?1:0),d=b?b+w+(G.weak?2:0):0,cu=d&&G.curse>0?CURSE[1]:0,again=G.stn===1,who=JB().n,act=ult?'ult':sk?sk[5]:k;G.hp=Math.max(0,G.hp-d-cu);if(cu)G.curse--;if(d&&sk&&mine('d'))G.curse=CURSE[0];if(d&&sk&&mine('m'))G.ice=1;G.stn=again?2:mine('w')&&d&&G.hp>0&&G.stn!==2&&Math.random()<STUN?1:G.stn;
const ef=sk&&sk[6];if((ef==='heal'||ef==='drain')&&G.life<hpMax())G.life++;if(ef==='hint')G.eye=true;if(ef==='steal'){G.earn+=5;S.coins=cap(S.coins+5);save()}
const wasForm=G.form;/* 勇者之心：變身不會結束，放大絕用掉 3 格鬥氣 */if(EV()){if(ult&&!U())G.ki-=3}else if(ult)G.form=0;else if(d&&G.form&&!again)G.form--;/* 暈眩多打的那一下不算變身回合 */
G.msg=ult?`${G.weak?'射中弱點！':''}大絕「${JB().ult[0]}」！${foeName()}受到 ${d} 點傷害！`:sk?`${G.weak?'射中弱點！':sure()&&d?'會心一擊！':''}${who}使用${sk[1]}！`+(d?`${foeName()}受到 ${d} 點傷害。`:'')+({heal:'恢復了 1 顆愛心。',drain:'也恢復了愛心。',steal:'還偷到 5 金幣！',hint:'看穿了下一題的提示。'}[ef]||''):`${G.weak?'射中弱點！':''}${k==='crit'?'會心一擊！':''}${who}${JB().at}，${foeName()}受到 ${d} 點傷害。`;if(cu)G.msg+=`詛咒再扣 ${cu} 點！`;G.log='';G.st='hit';play();
const[hit,end]=Stage.act(act);if(wasForm&&!G.form)setTimeout(()=>{if(!G.form)Stage.wear()},end-150);
const num=(v,c,t,o=0)=>setTimeout(()=>{const s=$('#stage'),q=Stage.pos()||[72,45];if(!s||G.st!=='hit')return;const e=document.createElement('b');e.className='dmg'+c;e.textContent=v;e.style.left=q[0]+o+'%';e.style.top=q[1]+'%';s.append(e)},t);if(d)num(d,cr||ult||d>5?' cr':'',hit);if(cu){num(cu,' cu',hit+220,11);setTimeout(()=>Stage.hex(),hit+200)}sfx(act,{crit:cr&&d>0});timer=setTimeout(landed,end)}
// 打倒關卡王就過關；之後有四成機會再出現隱藏王，輸了也不影響過關，只是拿不到通關道具
const takeGold=()=>{S.coins=cap(S.coins+S.mg);S.mw=S.mg=0;save();beep(784,988,1319,1568)};
// 第 5 場是終點：獎金自動入帳，這個角色從第 1 場重新開始（贏了第 5 場就離開，下次進來也會結算）
const settle=()=>{swapRun();if(S.mw>=MIXN)takeGold()};
function cleared(){const o=secret();G.s=G.w0===0?3:G.w0<=2?2:1;if(G.mix){S.mx=cap(S.mx+1);S.mw=cap(S.mw+1);G.rec=S.mw>S.mb;S.mb=Math.max(S.mb,S.mw);G.add=20+5*Math.min(10,S.mw-1);S.mg=cap(S.mg+G.add);G.box=openBox();return}S.stars[G.n]=Math.max(S.stars[G.n]|0,G.s);if(!o&&secret())G.sec=1}
function landed(){if(G.hp>0&&G.stn===1){G.st='cmd';G.log2=`<b class="nc in">${foeName()}暈了！</b>不用答題，再打一下！`;beep(988,784,988,784);return play()}if(G.hp>0){G.bt=BATK()?(G.bt|0)+1:0;const atk=G.bt%2===1;ask();if(G.ice)G.log='怪物結冰了，這題答錯也不扣愛心！';else if(G.curse===CURSE[0])G.log=`詛咒生效，接下來 ${CURSE[0]} 題答對多扣 ${CURSE[1]} 點血！`;if(rage()&&!G.rage){G.rage=1;Stage.rage(G.foe);G.log=`${foeName()}生氣了！接下來每題限時 ${LIM()} 秒！`;beep(196,147,110);if(atk)G.log=`${foeName()}生氣了，馬上攻擊！<b class="nc in">每題限時 ${LIM()} 秒，答對才能擋下！</b>`}else if(atk){G.log=`${foeName()}發動攻擊！<b class="nc in">${LIM()} 秒內答對才能擋下！</b>`;beep(262,196)}if(atk)G.def=1;if(G.eye){G.eye=false;useHint()}return play()}G.bt=0;const c=G.foe;Stage.kill(c);sfx('kill');G.done.push(c);const v=Math.round(G.n*(c==='h'?5:c==='b'?2:1)*(has(9)?2:1)*(is('p')?1.5:1)*(isGold()?4:1));G.earn+=v;S.coins=cap(S.coins+v);const ex=c==='h'?20:c==='b'?10+4*HARD():3+2*HARD(),up=gain(ex),gold=isGold(),dn=c==='h'?'':c==='b'?(add('b'+G.n)?F[G.n][3]:''):[add('s'+KN())&&NM[KN()],gold&&add('g'+KN())&&gname(KN())].filter(Boolean).join('和'),dt=dn?`圖鑑新增${dn}！`:'';if(c==='b')G.up=(G.up||'')+dt;/* 通關道具只有第 1 到 9 關才有，隨機試煉只給經驗和金幣 */if(c==='h'&&!G.mix&&add('h'+G.n)){G.perk=G.n;if(!S.open&&won9(10))G.all=1}if(c==='b'){G.w0=G.wrong;G.hid=rnd(10)<4}if(c==='b')cleared();if(up){G.up=(G.up||'')+up}save();up?beep(523,659,784,1047,1319):beep(523,659,784);
timer=setTimeout(()=>{if(c==='h'||c==='b'&&!G.hid)G.end=true;else if(c==='b'){G.st='walk';G.life=hpMax();G.mp=Math.min(mpMax(),G.mp+3);G.msg=`地面震動，${HB(G.n)}出現了！愛心補滿${U()?'':'，MP 恢復 3 點'}。你已經過關，打倒牠還能拿到${G.mix?'更多金幣和經驗值':`「${GEAR[G.n][0]}」`}。每題限時 20 秒！`;Stage.spawn({id:'h',k:'boss',img:'h'+G.n,x:79.1,z:.8,r:2.2,red:1});beep(196,147,110)}else{G.st='walk';G.msg=`打倒了！得到 ${ex} 經驗值和 ${v} 金幣。${up}${dt}`}play()},c==='b'&&G.hid?1000:700)}
function key(d){if(G.st!=='ask')return;if(d==='ok'){if(G.inp)answer(+G.inp);return}G.inp=d==='x'?'':d==='b'?G.inp.slice(0,-1):(G.inp==='0'?'':G.inp).concat(d).slice(0,2);$('.box').textContent=G.inp||'?'}
function answer(v){if(G.st!=='ask')return;const q=G.q,k=q.a+'x'+q.b,inLv=G.mode==='level',chest=G.foe[0]==='c';G.pick=v;G.msg='';
if(v===ansOf(q)){G.card=card(q.a,q.b);G.ok++;G.combo++;G.top=Math.max(G.top,G.combo);if(S.miss[k]&&--S.miss[k]<1)delete S.miss[k];save();{const u=1+Math.min(6,G.combo-1)*.09;beep(660*u,880*u)}
if(chest){G.done.push(G.foe);G.st='got';const it=loot(),c=it?0:10*(has(9)?2:1);G.earn+=c;S.coins=cap(S.coins+c);save();G.msg=`寶箱打開了！得到 ${it||c+' 金幣'}。${G.card}`;Stage.img(G.foe,'open');Stage.off(G.foe);play()}
else if(inLv){G.mp=Math.min(mpMax(),G.mp+1);if(!G.form||EV())G.ki=Math.max(G.ki,Math.min(kiM(),G.ki+1));G.ice=0;if(G.def){G.st='ok';play();Stage.act('guard');return sfx('guard')}G.weak=mine('a')&&performance.now()<=G.wt+WEAK;G.log2='';G.st='cmd';play()}
else{const u=G.combo%5===0,boss60=G.mode==='boss';G.hits+=u?3:1;G.st='ok';play();if(boss60&&G.combo%5===4&&!EV())Stage.act('power');else{Stage.act(u?'ult':'hit');sfx(u?'ult':'hit');if(u)setTimeout(()=>EV()||Stage.wear(),700)}}}
else{const iced=inLv&&!chest&&G.ice;if(inLv&&!chest){G.ice=0;if(G.curse>0)G.curse--}G.st='no';if(!inLv&&!EV())Stage.wear();G.wrong++;G.combo=0;G.log='';if(!G.bad.includes(k))G.bad.push(k);S.miss[k]=2;save();beep(240,180);if(inLv){G.bag.splice(Math.max(0,G.bag.length-2),0,q.b);if(chest)G.msg='答錯了，寶箱鎖死消失了。';else{if(v===null)G.msg='時間到！';if(G.def&&!iced)G.msg+='沒擋住攻擊！';if(iced)G.msg+='怪物被冰住，愛心沒有少！';else if(block())G.msg+='護盾擋下來了！';else G.life--;revive()}}play();if(!chest&&!iced){Stage.act('hurt');sfx('hurt')}}}
function adv(){const inLv=G.mode==='level';if(inLv&&G.life<1)G.end=true;else if(G.st==='got'){G.st='walk';G.msg=''}else if(inLv&&G.st==='no'&&G.foe[0]==='c'){G.done.push(G.foe);Stage.kill(G.foe,true);G.st='walk';G.msg='寶箱消失了，下次答對就能打開！'}else if(G.mode==='review'&&++G.i>=G.list.length)G.end=true;else ask();play();if(!G.end)document.activeElement?.blur?.()}
function result(){view='result';let h,p,s=0,b,m='yay';const{mode,n}=G;
if(mode==='level'){const win=!!G.s,lost=win&&G.hid&&!G.done.includes('h');s=G.s|0;if(G.mix&&!win&&!G.saved){G.had=S.mw;G.half=S.mg>>1;S.coins=cap(S.coins+G.half);S.mw=S.mg=0;save()}if(G.mix&&win&&!G.saved&&S.mw>=MIXN){G.full=S.mg;takeGold()}if(!G.saved&&win)save();
h=win?(s===3?`完美打倒${F[n][3]}！`:`打倒${F[n][3]}了！`):`${F[n][3]}還站著`;p=win?`答錯 ${G.wrong} 題，拿到 ${s} 顆星和 ${G.earn} 金幣。${G.full?`<b class="sec">連勝 ${MIXN} 場，全部破關！</b>獎金 ${G.full} 金幣入帳。`:G.mix?`<b class="sec">連勝 ${S.mw} 場${G.rec?'，刷新紀錄':''}！</b>獎金累積到 ${S.mg} 金幣。`:''}${G.up||''}${lost?`${HB(n)}逃走了，${G.mix?'下次再挑戰':`下次再搶「${GEAR[n][0]}」`}！`:''}`:`${G.by?G.by+'，':''}愛心用完了，金幣還是你的。${G.mix?(G.had?`連勝停在 ${G.had} 場${G.half?`，保留一半獎金 ${G.half} 金幣`:''}`:'錯的題目收進錯題本了'):`複習一下 ${n} 的口訣`}，再來一次。`;m=win?'yay':'sad';
b=win?`<a class="a go" href="#${n<9?'play-'+(n+1):bossOpen()?'boss':'home'}">${n<9?`前往第 ${n+1} 關`:bossOpen()?'挑戰魔王':'回到地圖'}</a><a class="a yel" href="#shop">去商店</a><button class="line" id="re">再玩一次</button>`:`<button class="go" id="re">再試一次</button><a class="a yel" href="#stall-${n}">先修練</a><a class="a line" href="#shop">去商店</a>`;
if(G.mix){if(G.took){h='獎金到手！';p=`領走 ${G.took} 金幣，現在有 ${S.coins} 金幣。下次從第 1 場重新開始。`;m='yay'}b=G.full?'<button class="go" id="re">從第 1 場再挑戰</button><a class="a yel" href="#job">換角色</a><a class="a line" href="#home">回到地圖</a>':win&&!G.took?`<button class="go" id="re">挑戰第 ${S.mw+1} 場</button><button class="yel" id="take">領走 ${S.mg} 金幣</button><a class="a line" href="#home">回到地圖</a>`:`<button class="go" id="re">${G.took?'重新挑戰':'再試一次'}</button><a class="a yel" href="#shop">去商店</a><a class="a line" href="#home">回到地圖</a>`}}
else if(mode==='boss'){const c=G.hits;s=c>=20?3:c>=14?2:c>=8?1:0;const rec=G.rec??=c>S.best;const sec=secret();if(!G.saved){if(c>=20&&add('b0'))G.nb=1;if(rec)S.best=c;S.coins=cap(S.coins+c);save()}if(!sec&&secret())G.sec=1;h=s===3?'魔王被打倒了！':`命中魔王 ${c} 次！`;p=(rec?'刷新最高紀錄！':`最高紀錄是 ${S.best} 次。`)+`得到 ${c} 金幣。`+(s<3?`命中 ${[8,14,20][s]} 次可以拿到 ${s+1} 顆星。`:'王國恢復和平！')+(G.nb?'圖鑑新增魔王！':'');b='<button class="go" id="re">再挑戰一次</button><a class="a line" href="#home">回到地圖</a>'}
else{const l=Object.keys(S.miss).length;h='修練完成！';p=`答對 ${G.ok} / ${G.list.length} 題，${l?`錯題本還有 ${l} 題。每題要答對兩次才會移除。`:'錯題本清空了。'}`;b=(l?'<button class="go" id="re">繼續修練</button>':'')+'<a class="a line" href="#home">回到地圖</a>'}
if(G.sec)p+=' <b class="sec">隱藏角色「暗影術士」加入了！到「換職業」就能使用。</b>';
const got=G.perk,nx=mode==='level'&&!got9(n)?n:nextPerk(),nb=G.mix&&G.s&&!G.took&&!G.full&&!(G.perk&&G.box)?`<p class="nb">再贏 ${nextBox()-S.mw} 場開${boxAt(nextBox())[0]}，輸了獎金剩一半。</p>`:'',pk=G.mix?(got?perk(got,'獲得','new'):'')+(G.all?perk(10,'','new'):'')+(G.box?boxCard(G.box):'')+nb:mode==='review'?'':(got?perk(got,'獲得','new'):'')+(G.all?perk(10,'','new'):nx&&nx<11?perk(nx,nx===n?'本關隱藏王：':`第 ${nx} 關隱藏王：`,'nx'):nx?perk(nx,'','nx'):'');
if(!G.saved){G.saved=true;got&&setTimeout(()=>beep(784,988,1175,1568),500);m==='yay'?beep(523,659,784,1047):beep(300,240)}
app.innerHTML=`<div class="stage st-end" id="stage" style="background-image:url(map/b${mode==='level'?n:mode==='boss'?0:1}.jpg)"></div><div class="play end">${mode==='review'?'':stars(s)}<h2 tabindex="-1">${h}</h2><p>${p}</p>${pk}${G.bad.length?`<p class="bad">要再記一下：${G.bad.map(k=>verse(+k[0],+k[2])).join('、')}</p>`:''}<div class="row">${b}</div></div>`;
Stage.hero(S.job||'w',m);Stage.form(EV());Stage.mode('end');Stage.mount($('#stage'));if($('#re'))$('#re').onclick=()=>{start(mode,n,G.mix);focusTop()};if($('#take'))$('#take').onclick=()=>{G.took=S.mg;takeGold();result()};if($('#wear'))$('#wear').onclick=()=>{const k=G.box.k;S.sk[k[0]]=+k[2];save();beep(660,880,1320);Stage.hero(S.job,'yay');Stage.form(EV());const b=$('#wear');b.textContent='已換上';b.disabled=true};$('h2').focus({preventScroll:true})}
addEventListener('keydown',e=>{if(view!=='play'||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const q=G.q;if(G.st==='ask'){if(q.t==='key'){if(/^\d$/.test(e.key))key(e.key);else if(e.key==='Backspace')key('b');else if(e.key==='Enter'&&G.inp&&!e.target.closest('a,nav button,.tools button')){e.preventDefault();key('ok')}}else if(/^[1-4]$/.test(e.key)&&!(q.hint&&q.cut.includes(q.o[e.key-1])))answer(q.o[e.key-1])}else if(G.st==='aim'&&e.key===' '&&!e.target.closest('button,a')){e.preventDefault();$('#swing').click()}});
function gate(h,p,btn,r=1){view='gate';adv1('end');app.innerHTML=`<div class="stage st-end" style="background-image:url(map/${r}.jpg)"></div><div class="play end"><h2 tabindex="-1">${h}</h2><p>${p}</p><div class="row">${btn}</div></div>`}

// 隨機試煉入口：連勝、寶箱與累積獎金
function mixGate(){settle();const at=S.mw,j=S.job||'w';gate('隨機試煉',`地區、魔物和題目全部隨機，常錯的題目會多出現幾次。${S.mw?`<b class="sec">目前連勝 ${S.mw} 場，累積 ${S.mg} 金幣。</b>`:`用${JOBS[j].n}連勝，就能拿到${JOBS[j].n}的造型。`}輸了連勝歸零，獎金剩一半。`,`<button class="go" id="ms">${S.mw?`挑戰第 ${S.mw+1} 場`:'開始挑戰'}</button>${S.mg?`<button class="yel" id="mt">領走 ${S.mg} 金幣</button>`:''}<a class="a line" href="#home">回到地圖</a>`,'mix');
$('.end p').insertAdjacentHTML('afterend',`<div class="boxes">${Object.keys(BOX).map(k=>{const b=boxAt(k),t=b[2];return`<div class="t${t||0} ${at>=k?'ok':''}"><b>${k} 場</b><span>${b[0]}</span><small>${!t?b[1]:S.dex[boxSkin(t)]?t*100+' 金幣':skn(boxSkin(t))}</small></div>`}).join('')}</div><p class="nb">最高連勝 ${Math.min(MIXN,S.mb)} 場，造型收集 ${SKS.filter(own).length} / ${SKS.length}。每個角色分開算連勝，最多 ${MIXN} 場。</p>`);
$('#ms').onclick=()=>{start('level',0,1);focusTop()};if($('#mt'))$('#mt').onclick=()=>{takeGold();mixGate();focusTop()}}

// ---- 換頁 ----
const focusTop=()=>{scrollTo({top:0,behavior:'instant'});$('h1,h2')?.focus({preventScroll:true})};
function route(){adv1('');clearTimeout(timer);clearInterval(tick);cancelAnimationFrame(aimT);if(canSay)speechSynthesis.cancel();const[,v,x]=location.hash.match(/^#([a-z]+)(?:-([1-9]))?$/)||[],n=+x||1;
if(v==='stall')stall(n);else if(v==='shop')shop();else if(v==='job')jobs();else if(v==='who')who();else if(v==='dex')dex();else if(v==='table')table();
else if(v==='play')isOpen(n)?start('level',n):gate('前面的路還沒打開',`先通過第 ${n-1} 關，就能挑戰${F[n][3]}。`,`<a class="a go" href="#stall-${n-1}">去第 ${n-1} 關</a><a class="a line" href="#stall-${n}">先修練這一段</a>`,n);
else if(v==='mix')mixGate();
else if(v==='boss')bossOpen()?(gate('魔王戰','60 秒內答對越多題越好，每題命中魔王一次，連續答對 5 題會放出大絕，多算 2 次。命中 8、14、20 次各得一顆星。','<button class="go" id="bs">開戰</button>',0),$('#bs').onclick=()=>start('boss')):gate('魔王城大門深鎖','打倒九隻怪物後，就能進城挑戰 60 秒魔王戰。',`<a class="a go" href="#stall-${next()}">去第 ${next()} 關</a>`,0);
else if(v==='review'){const l=Object.keys(S.miss);l.length?(gate('錯題修練',`有 ${l.length} 題要再練：${l.slice(0,12).map(k=>k.replace('x',' × ')).join('、')}${l.length>12?'……':''}`,'<button class="go" id="rs">開始修練</button>'),$('#rs').onclick=()=>start('review')):gate('目前沒有錯題','冒險時答錯的題目會自動收在這裡，方便之後再練。','<a class="a go" href="#home">回到地圖</a>')}
else home();
document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));focusTop()}
addEventListener('hashchange',route);
const boot=d=>{route();if(d?.L)L=d.L;if(d?.T)T=d.T;if(view==='stall')stall(L.n);else if(view==='table')table();if(d?.G&&(d.v==='play'||d.v==='result')){G=d.G;if(G.st==='hit')G.st='ask';enter();if(G.st==='ask'&&G.hp===0)G.hp=1;play()}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({v:view,G,L,T}));hot?.ready?hot.ready(boot):boot(hot?.data);
if(window.claude?.use)sync();
}
