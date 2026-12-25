{
/*ENGINE*/
// id:[タブ, 名前, 秒, 補足, ルート要否, 反復可]
const A={
help:['声出し','人を集める',5,'看護師・他の医師を呼ぶ'],mon:['声出し','モニター装着',20,'心電図・血圧・SpO₂'],o2:['声出し','酸素投与',10,'リザーバーマスク'],iv:['声出し','末梢ルート2本',50,'太めの針で確保'],sup:['声出し','仰臥位にする',10,'下肢を軽く挙上'],
air:['診る','気道を確認',10,'発声・いびき音・異物'],neu:['診る','意識・瞳孔・麻痺',20,'GCS、共同偏視、四肢の動き'],
hx:['診る','病歴を聞く',30,'発症・既往・薬・アレルギー'],skin:['診る','皮膚と四肢を触る',10,'冷感・冷汗・CRT・皮疹'],neck:['診る','頸静脈と気管を見る',10,'怒張・偏位'],lung:['診る','胸を聴く',15,'左右差・ラ音・喘鳴'],abd:['診る','腹部・直腸診',30,'圧痛・便の色'],
glu:['調べる','血糖を測る',10,'簡易測定器ですぐわかる',0,1],echo:['調べる','ベッドサイドエコー',60,'心・IVC・腹腔・大動脈・肺'],ecg:['調べる','12誘導心電図',45,'結果はすぐ読む'],abg:['調べる','血液ガス・乳酸',30,'結果まで約1分'],lab:['調べる','採血・交差適合試験',30,'結果は後から届く',1],cult:['調べる','血液培養2セット',45,'抗菌薬の前に'],cxr:['調べる','ポータブル胸部X線',90,'ベッドサイドで撮影'],hct:['調べる','頭部CTに移動',180,'初療室を離れる'],ct:['調べる','造影CTに移動',300,'初療室を離れる',1],
fluid:['薬','細胞外液を急速投与',20,'500mLずつ、反応を見る',1,1],nad:['薬','ノルアドレナリン持続',40,'MAP 65以上を目安に調整',1,1],dob:['薬','ドブタミン持続',40,'低心拍出が続くとき',1],im:['薬','アドレナリン筋注',20,'成人0.5mg・大腿前外側',0,1],blood:['薬','緊急輸血を要請',30,'大量輸血プロトコル',1,1],needle:['処置','胸腔を脱気する',40,'穿刺、または指で開放'],drain:['処置','胸腔ドレーン留置',150,'持続的に脱気'],abx:['薬','抗菌薬を投与',40,'感染巣に合わせ広域で',1],asa:['薬','アスピリン',15,'噛んで内服'],hep:['薬','ヘパリン静注',25,'出血リスクを確認して',1],lys:['薬','血栓溶解療法',50,'禁忌を確認して',1],ster:['薬','ステロイド静注',30,'効くまで数時間かかる',1],ppi:['薬','PPI静注',25,'上部消化管出血',1],tube:['処置','気管挿管',150,'鎮静・陽圧換気を伴う',1],
dex:['薬','ブドウ糖静注',25,'50%液40mL（20g）',1,1],thia:['薬','ビタミンB1静注',15,'低栄養・多量飲酒なら',1],bzd:['薬','ベンゾジアゼピン静注',25,'けいれんの第一選択',1,1],asm:['薬','抗てんかん薬静注',40,'レベチラセタムなど',1],saba:['薬','β2刺激薬の吸入',30,'反復して吸入',0,1],mg:['薬','硫酸マグネシウム点滴',35,'重い喘息発作の追加薬',1],ca:['薬','グルコン酸カルシウム静注',35,'心電図を見ながらゆっくり',1,1],ins:['薬','インスリン＋ブドウ糖',40,'カリウムを細胞内へ',1],ntg:['薬','硝酸薬',25,'血圧を見ながら調整'],nic:['薬','降圧薬の持続静注',35,'ニカルジピンなど',1],furo:['薬','フロセミド静注',20,'体液貯留があるとき',1],
niv:['処置','NPPV（非侵襲的陽圧換気）',50,'マスクで陽圧をかける'],bag:['処置','バッグマスク換気',10,'換気が弱いとき'],pace:['処置','経皮ペーシング',60,'症状のある徐脈'],
str:['呼ぶ','脳卒中チーム',20,'血栓溶解・血栓回収'],nep:['呼ぶ','腎臓内科',25,'緊急透析'],ane:['呼ぶ','麻酔科',25,'困難気道・挿管'],sen:['呼ぶ','上級医',20,'来てもらう'],car:['呼ぶ','循環器内科',25,'カテ・補助循環'],gi:['呼ぶ','消化器内科',25,'緊急内視鏡・ドレナージ'],sur:['呼ぶ','外科',25,'手術・IVRの相談'],icu:['呼ぶ','ICU',25,'入室の調整']};
const TYPES={hypo:'循環血液量減少性ショック',dist:'血液分布異常性ショック',card:'心原性ショック・心不全',obs:'閉塞性ショック',resp:'気道・呼吸の異常',neuro:'脳の異常',meta:'代謝・電解質の異常'};
// 根拠なく使うと害になる行動: [説明, 重症度の増加]。症例の justified に書けば害にならない
const RISK={dob:['低心拍出の所見がないのにドブタミンを始めた。血管拡張で血圧が下がりうる。',7],im:['アナフィラキシーの所見がないのにアドレナリンを筋注した。',3],bzd:['けいれんがないのに鎮静作用のある薬を使った。呼吸が弱くなる。',9],ins:['高カリウム血症を確認せずにインスリンを投与した。低血糖を招く。',9],ntg:['適応を確かめずに血管拡張薬を使った。血圧が下がる。',9],nic:['下げる必要のない血圧を下げた。臓器への血流が減る。',12],furo:['体液貯留の所見がないのに利尿薬を使った。循環血液量が減る。',6],niv:['適応を確かめずに陽圧換気を始めた。静脈還流の低下や誤嚥を招く。',8],pace:['症状のある徐脈がないのにペーシングを始めた。',3]};
const C=[],BAD=[];
// 症例ファイルを読み込んで検査する。書き間違いがあれば、その症例だけを外して画面に理由を出す。
function check(c){const e=[],keys=Object.keys(A),known=(n,l)=>l.forEach(k=>keys.includes(k)||e.push(n+' に知らない行動「'+k+'」'));
 for(const k of['id','who','chief','triage','type','diagnosis','vitals','worsen','cure','goals','lesson'])if(c[k]==null||c[k]==='')e.push(k+' がない');
 if(e.length)return e;
 if(C.some(x=>x.id===c.id))e.push('id「'+c.id+'」が他の症例と重複');
 if(!TYPES[c.type])e.push('type は '+Object.keys(TYPES).join(' / ')+' のどれか');
 for(const k of['good','bad'])if(!Array.isArray(c.vitals[k])||c.vitals[k].length!==5||c.vitals[k].some(n=>typeof n!=='number'))e.push('vitals.'+k+' は数字5つ');
 if(typeof c.worsen!=='number')e.push('worsen は数字');
 if(!Array.isArray(c.cure)||!c.cure.length)e.push('cure は1つ以上');else known('cure',c.cure);
 if(!Array.isArray(c.goals)||c.goals.some(g=>!Array.isArray(g)||typeof g[1]!=='number'))e.push("goals は ['行動', 秒, '理由'] の並び");else known('goals',c.goals.map(g=>g[0]));
 for(const k of['findings','effects','maxDoses','overdose','mistakes','replies','recheck'])known(k,Object.keys(c[k]||{}));known('justified',c.justified||[]);
 return e}
for(const c of CASES){const e=check(c);if(e.length)BAD.push((c.id||c.who||'名前のない症例')+'：'+e.join('、'));
 else C.push({id:c.id,who:c.who,cc:c.chief,tri:c.triage,ty:c.type,dx:c.diagnosis,v:[c.vitals.good,c.vitals.bad],r:c.worsen,f:c.findings||{},fx:c.effects||{},max:c.maxDoses||{},over:c.overdose||{},bad:c.mistakes||{},just:c.justified||[],bleed:!!c.bleeding,ctok:c.ctSafeAfter,rep:c.replies||{},re:c.recheck||{},ctsafe:!!c.ctSafe,end:c.endText,wave:c.wave,shk:c.type!=='resp'&&(c.vitals.good[1]+c.vitals.bad[1])/2<90,cure:c.cure,must:c.goals,les:c.lesson})}
const nw=(id,mode)=>({id,mode,t:0,s:50,r:C.find(c=>c.id===id).r,n:{},at:{},e:[],p:[],log:[],h:[],ty:null,tyAt:0,over:0});
const cs=g=>C.find(c=>c.id===g.id);
const vit=g=>{const[a,b]=cs(g).v,w=Math.sin(g.t/9)*1.5;return a.map((x,i)=>Math.round(x+(b[i]-x)*g.s/100+(i<2?w:0)))};
const say=(g,x,w)=>g.log.unshift({t:g.t,x,w:w?1:0});
function step(g,sec){for(let i=0;i<sec&&!g.over;i++){g.t++;g.s+=g.r/60;for(const e of g.e)if(e[1]>0){g.s+=e[0];e[1]--}
 g.s=Math.max(8,Math.min(100,g.s));for(const p of g.p)if(!p.z&&g.t>=p.t){p.z=1;say(g,p.x)}
 if(g.s>=100){g.over=2;say(g,cs(g).end||'模擬患者が心停止になった。CPR開始。',1)}
 else if(!g.ok&&g.s<=27&&cs(g).cure.every(k=>g.n[k])){g.ok=g.t;say(g,'危機を脱した。残っていることを確認し、「終えて振り返る」へ。')}}}
const push=(g,d,sec)=>d&&g.e.push([d/sec,sec]);
const harm=(g,x,d)=>{g.h.push({t:g.t,x});push(g,d,60);say(g,x,1)};
function act(g,k){const a=A[k],c=cs(g);if(g.over)return;
 if(a[4]&&!g.n.iv)return say(g,`「${a[1]}」には、先に末梢ルートが必要。`,1);
 if(k==='lys'&&!g.n.car&&!g.n.sen&&!g.n.str)return say(g,'血栓溶解は一人で決めない。上級医か専門科を先に呼ぶ。',1);
 const ptx=c.just.includes('needle');
 if((k==='drain'||k==='needle')&&!c.just.includes(k)){step(g,15);return harm(g,'気胸の所見がないのに胸腔穿刺の準備をした。手を止めて、聴診とエコーで確認する。',0)}
 if(k==='im'&&g.n.im&&g.t-g.imt<300)return say(g,`前回の筋注から${Math.floor((g.t-g.imt)/60)}分。反復は5〜15分あけて判断する。`,1);if(k==='im')g.imt=g.t;
 const n=g.n[k]=(g.n[k]||0)+1;g.at[k]??=g.t;g.do=(g.do||[]);g.do.push([g.t,a[1]]);
 if((k==='ct'||k==='hct')&&g.s>42&&!c.ctsafe&&!(c.ctok&&g.n[c.ctok]))harm(g,'状態が不安定なまま初療室を離れた。',14);
 if(k==='tube'&&c.shk&&!g.n.nad&&!g.n.blood&&!g.n.im)harm(g,ptx&&!g.n.needle?'脱気の前に陽圧換気をした。胸腔内圧が一気に上がる。':'循環を立て直す前に挿管した。鎮静と陽圧換気で血圧がさらに下がる。',ptx&&!g.n.needle?28:14);
 if(['lys','hep'].includes(k)&&!c.just.includes(k))harm(g,c.bleed?'活動性出血に抗血栓療法をした。':'根拠となる所見がないまま、出血リスクのある薬を使った。',c.bleed?25:5);
 if(k==='asa'&&c.bleed)harm(g,'活動性出血にアスピリンを投与した。',5);
 if(RISK[k]&&!c.just.includes(k))harm(g,...RISK[k]);
 if(k==='nad'&&!c.shk&&!c.just.includes(k))harm(g,'血圧が保たれているのに昇圧薬を始めた。',8);
 const b=c.bad?.[k];if(b&&n===1&&(!b[0]||!g.n[b[0]]))harm(g,b[1],b[2]);
 if(k==='abx'&&!g.n.cult&&c.must.some(m=>m[0]==='cult'))say(g,'血液培養より先に抗菌薬を投与した。急ぐ場面では許容されるが、続けて採取する。',1);
 step(g,Math.round(a[2]*(g.n.help?.6:1)));if(g.over)return;
 const m=c.max?.[k]??(k==='nad'?1:c.fx[k]?1:0),f=c.fx[k];
 if(n<=m&&f){push(g,f[0],k==='fluid'?150:k==='needle'?30:90);g.r=Math.max(-2.5,g.r+(n===1?f[1]:0))}
 else if(k==='nad'&&n<=3&&f)push(g,-5,60);
 else if(n>m&&c.over?.[k])harm(g,c.over[k][1],c.over[k][0]);
 const late={abg:60,lab:240,cxr:60}[k],x=c.re[k]&&g.n[c.re[k][0]]?c.re[k][1]:c.f[k];
 if(late){say(g,a[1]+'を実施した。結果待ち。');g.p.push({t:g.t+late,x:`${a[1]}の結果：${x}`})}
 else if(x)say(g,x);
 else say(g,c.rep[k]||({help:'人が集まった。ここから処置が速く進む。',mon:'モニター装着。以後の値は今の状態を示す。',iv:'末梢ルートを2本確保した。',o2:'酸素投与を開始した。',fluid:`細胞外液を開始（計${n*500}mL）。1〜2分後に反応を見る。`,nad:n>1?'ノルアドレナリンを増量した。':'ノルアドレナリンを開始した。',needle:'「シューッ」と空気が抜けた。胸郭の動きが戻り始める。',sen:'上級医が到着。「今わかっていることと、疑っている病態を教えて」',car:'循環器内科が到着。心原性を疑う根拠を確認された。',gi:'消化器内科に相談した。緊急内視鏡の適応は低いとの返答。',str:'脳卒中チームに状況を共有した。',nep:'腎臓内科に状況を共有した。',ane:'麻酔科が到着。気道確保に備える。',sur:'外科に状況を共有した。',icu:'ICUのベッドを確保した。'})[k]||a[1]+'を実施した。')}
function decl(g,k){g.ty=k;g.tyAt=g.t;(g.do=g.do||[]).push([g.t,TYPES[k]+'と宣言']);say(g,`「${TYPES[k]}を疑います」とチームに伝えた。`);step(g,5)}
const checks=g=>{const c=cs(g),q=[['help',60,'一人で始めない。人が増えるほど処置が並行して進む。'],['mon',90,'変化が見えないと、治療の反応を判断できない。'],['iv',180,'多くの薬と輸液が、ここで止まる。'],...c.must].map(([k,by,y])=>({n:A[k][1],by,y,at:g.at[k]}));
 q.push({n:'疑う病態を宣言',by:360,y:`正解は${TYPES[c.ty]}。口に出すと、チームが同じ方向に動く。`,at:g.ty===c.ty?g.tyAt:undefined,wrong:g.ty&&g.ty!==c.ty});return q};
/*END*/
const $=i=>document.getElementById(i),mm=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
let G,scr='home',tab='声出し',mode=0,rec={};try{rec=JSON.parse(localStorage.getItem('shock-rec'))||{};mode=+localStorage.getItem('shock-mode')||0}catch{}
const keep=()=>{try{localStorage.setItem('shock-rec',JSON.stringify(rec));localStorage.setItem('shock-mode',mode)}catch{}};
const TB=['声出し','診る','調べる','薬','処置','呼ぶ'];
const cards=l=>l.map(x=>`<div class="ty"><h3>${x[0]}</h3><p>${x[1]}</p><p><b>まず：</b>${x[2]}</p></div>`).join('');
$('types').innerHTML=cards([['循環血液量減少性','冷たい四肢、虚脱した頸静脈。エコーは過収縮とIVC虚脱。','輸血・輸液と止血'],['血液分布異常性','初期は温かい四肢。発熱、皮疹、暴露歴を探す。','輸液と昇圧薬。アナフィラキシーならアドレナリン筋注'],['心原性','冷たい四肢、張った頸静脈、水泡音。エコーは収縮低下とBライン。','昇圧薬と再灌流。急速輸液は慎重に'],['閉塞性','冷たい四肢、張った頸静脈。肺の音は、片側消失か、きれい。','詰まりを解除する（脱気、心嚢ドレナージ、血栓溶解）']]);
$('ccs').innerHTML=cards([['意識がおかしい','低血糖は数分で直せて、脳卒中にもそっくりに見える。','血糖測定'],['けいれんが止まらない','5分続けば重積として治療を始める。','気道と酸素、血糖、ベンゾジアゼピン'],['急に手足が動かない','見つけた時刻ではなく、最後に普段どおりだった時刻を聞く。','血糖、脳卒中チーム、頭部CT'],['息が苦しい','片側の呼吸音消失、喘鳴、水泡音で分ける。静かな胸は重症のサイン。','酸素を始めて胸を聴く'],['脈が遅く、ぐったり','腎不全や薬の歴があれば、カリウムを疑う。','心電図と血液ガス']]);
function mon(){const v=vit(G),live=scr!=='play'||G.n.mon;if(live||!G.t)G.sh=v;const x=G.sh||v;
 $('hr').textContent=x[0];$('bp').textContent=x[1]+'/'+x[2];$('sp').textContent=x[4];$('rr').textContent=x[3];
 $('hr').className=x[0]>=120||x[0]<50?'bad':'';$('bp').className=x[1]<90||x[1]>=180?'bad':'';$('sp').className=x[4]<90?'bad':'';$('rr').className=x[3]>=25||x[3]<10?'bad':'';
 $('clock').textContent=mm(G.t);$('src').textContent=scr==='home'?'来院時の値':G.n.mon?`平均動脈圧 ${Math.round((x[1]+2*x[2])/3)}`:'来院時の値のまま。モニターを着けると更新される';
 $('ttl').textContent=scr==='home'?'救急初期対応':cs(G).who}
function draw(){for(const s of['home','play','end'])$(s).hidden=s!==scr;mon();
 if(scr==='home'){const c=cs(G);$('err').textContent=BAD.length?'読み込めなかった症例：'+BAD.join(' ／ '):'';$('tri').textContent=`${c.who}。${c.tri}`;$('m0').setAttribute('aria-pressed',!mode);$('m1').setAttribute('aria-pressed',!!mode);
  const row=c=>`<button data-c="${c.id}"><span>${c.who}<br>${c.cc}</span><small>${rec[c.id]?`${rec[c.id].n}回・最高 ${rec[c.id].b}%`:'未実施'}</small></button>`;$('list').innerHTML=[['ショック',c=>c.shk],['ショック以外',c=>!c.shk]].map(([h,f])=>C.some(f)?`<h3>${h}</h3>`+C.filter(f).map(row).join(''):'').join('')}
 if(scr==='play'){$('feed').innerHTML=G.log.map(l=>`<p class="${l.w?'w':''}"><time>${mm(l.t)}</time>${l.x}</p>`).join('');acts()}
 if(scr==='end')fin()}
function acts(){$('tabs').innerHTML=TB.map(t=>`<button data-t="${t}" aria-pressed="${t===tab}">${t}</button>`).join('');
 $('acts').innerHTML=Object.entries(A).filter(([,a])=>a[0]===tab).map(([k,a])=>`<button data-a="${k}" class="${G.n[k]?'d':''}" ${G.n[k]&&!a[5]?'disabled':''}>${a[1]}<small>${G.n[k]?'済 '+mm(G.at[k])+(a[5]?`（${G.n[k]}回）追加できる`:''):a[3]}</small></button>`).join('')+
 (tab==='診る'?Object.entries(TYPES).map(([k,n])=>`<button data-y="${k}" class="${G.ty===k?'d':''}">${n}と宣言<small>疑いを口に出す</small></button>`).join(''):'')}
function fin(){const c=cs(G),q=checks(G),ok=q.filter(x=>x.at!=null&&x.at<=x.by).length;
 $('res').textContent=G.over===2?`${mm(G.t)}で${cs(G).end?'時間切れになった':'心停止になった'}`:G.ok?`${mm(G.ok)}で危機を脱した`:`${mm(G.t)}で終了した`;
 $('dx').textContent=`${c.dx}（${TYPES[c.ty]}）`+(G.over===2?'。練習なので、何度でもやり直せます。':'');$('les').textContent=c.les;
 $('ckt').textContent=`目標時間内にできた ${ok}/${q.length}`;
 $('cks').innerHTML=q.map(x=>`<div class="ck"><h3>${x.n}<span class="${x.at==null?'no':x.at>x.by?'late':''}">${x.at==null?(x.wrong?'別の型を宣言':'未実施'):x.at>x.by?`${mm(x.at)}（目標 ${mm(x.by)}）`:mm(x.at)+' できた'}</span></h3><p>${x.y}</p></div>`).join('');
 $('hb').hidden=!G.h.length;$('harms').innerHTML=G.h.map(h=>`<p>${mm(h.t)}　${h.x}</p>`).join('');
 $('tl').innerHTML=(G.do||[]).map(d=>`<li><b>${mm(d[0])}</b>${d[1]}</li>`).join('')||'<li><b>-</b>行動なし</li>'}
function close(){const q=checks(G),b=Math.round(100*q.filter(x=>x.at!=null&&x.at<=x.by).length/q.length),r=rec[G.id]||{n:0,b:0};rec[G.id]={n:r.n+1,b:Math.max(r.b,b)};keep();scr='end';draw();scrollTo(0,0)}
const after=()=>{if(G.over)close();else{draw();$('feed').scrollTop=0}};
const begin=id=>{G=nw(id,mode);say(G,cs(G).tri+'あなたが最初に着いた。');scr='play';tab='声出し';draw();scrollTo(0,0)};
const home=id=>{G=nw(id,mode);scr='home';draw();scrollTo(0,0)};
const pick=()=>{let p=C.filter(c=>!rec[c.id]&&c.id!==G?.id);if(!p.length)p=C.filter(c=>c.id!==G?.id);if(!p.length)p=C;return p[Math.floor(Math.random()*p.length)].id};
$('start').onclick=()=>begin(G.id);$('again').onclick=()=>begin(G.id);$('next').onclick=()=>home(pick());
$('m0').onclick=()=>{mode=0;keep();draw()};$('m1').onclick=()=>{mode=1;keep();draw()};
$('list').onclick=e=>{const b=e.target.closest('[data-c]');if(b)home(b.dataset.c)};
$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;acts()}};
$('acts').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;b.dataset.a?act(G,b.dataset.a):decl(G,b.dataset.y);after()};
$('wait').onclick=()=>{const b=vit(G)[1];step(G,60);if(!G.over){const d=vit(G)[1]-b;say(G,G.n.mon?`1分後に再評価。収縮期血圧は${d>2?'上がっている':d<-2?'下がっている':'ほぼ変わらない'}。`:'1分経過。モニターがなく、変化がつかめない。')}after()};
$('fin').onclick=close;
setInterval(()=>{if(scr!=='play'||!G.mode||document.hidden)return;const n=G.log.length;step(G,1);if(G.over)close();else if(G.log.length!==n)draw();else mon()},1000);
const cv=$('wave'),cx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ecg=(p,k)=>{const g=(m,w,h)=>h*Math.exp(-(((p-m)/w)**2));if(k==='k')return g(.3,.05,.75)+g(.4,.04,-.35)+g(.62,.07,.85);return g(.18,.035,.13)+g(.29,.012,-.12)+g(.32,.013,1)+g(.35,.013,-.25)+g(.58,.06,.24)};
function paint(ts){const w=cv.clientWidth,h=58,d=devicePixelRatio||1;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=h*d}
 cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);const hr=(G.sh||vit(G))[0],beat=60/hr*110,off=still?0:ts/1000*110,flat=G.over===2;
 cx.strokeStyle='#52e07c';cx.lineWidth=2;cx.lineJoin='round';cx.beginPath();for(let x=0;x<=w;x++){const p=((x+off)%beat)/beat,y=44-(flat?0:ecg(p,cs(G).wave)*36);x?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke();if(!still)requestAnimationFrame(paint);else setTimeout(()=>paint(0),1000)}
const boot=d=>{if(d?.G&&C.some(c=>c.id===d.G.id)){G=d.G;scr=d.scr;tab=d.tab;mode=d.mode}else G=nw(pick(),mode);draw();requestAnimationFrame(paint)};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({G,scr,tab,mode}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
