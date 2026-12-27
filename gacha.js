/* 별 뽑기. 게임 탭의 세 번째 메뉴. 별 5개에 한 번, 아이마다 하루 3번까지(무료 뽑기권도 이 횟수에 들어간다).
   S.gc = {on, max 하루 횟수, cp 부모님 쿠폰 이름, w:{d,t 오늘 횟수, inv 가진 아이템, arm 2배 대기, till 2배 타임 끝나는 때, cap 2배 타임에 더 받을 수 있는 별}, i:{…}}
   결과는 누르는 순간 정해서 바로 저장하고, 그다음에 캡슐을 보여 준다. */
var GACHA=true,GCOST=5;
/* id, 이름, 나올 확률(%), 설명, 캡슐 색, 그림, 말, 한 줄 설명 */
var GCP=[
 {id:'hat',n:'얼굴 꾸미기',w:16,c:'#F59E0B',d:'내 얼굴 그림에 씌워요',v:'얼굴 꾸미기가 나왔어! 내 얼굴에 씌워 줄게.'},
 {id:'cl',n:'인형뽑기 +1판',w:14,c:'#E11D74',d:'하루 횟수를 다 써도 한 판 더 해요',v:'인형뽑기 한 판 더! 하고 싶을 때 써 봐.'},
 {id:'ttl',n:'오늘의 별명',w:12,c:'#7C3AED',d:'오늘 하루 이름에 붙어요',v:''},
 {id:'rd',n:'수수께끼',w:12,c:'#0E9FB8',d:'맞혀 보고 가족에게도 내 봐요',v:''},
 {id:'ms',n:'가족 미션',w:10,c:'#14A673',d:'지금 가족과 같이 해 봐요',v:''},
 {id:'cp',n:'부모님 쿠폰',w:6,c:'#D92561',d:'',v:'부모님 쿠폰이 나왔어! 부모님께 보여 드리자.'},
 {id:'ht',n:'퀴즈 힌트권',w:8,c:'#C026D3',d:'틀린 보기를 지워 줘요',v:'퀴즈 힌트권이야! 틀린 답을 지워 줄게.'},
 {id:'s5',n:'별 5개',w:12,c:'#4C86FF',d:'쓴 별이 그대로 돌아와요',v:'별 다섯 개가 나왔어!',s:5},
 {id:'x2',n:'별 2배',w:8,c:'#FF7A45',d:'다음에 받는 별이 2배, 15개까지 더',v:'별 두 배 아이템이야! 다음에 받는 별이 두 배가 돼.'},
 {id:'s30',n:'별 30개',w:2,c:'#FFB800',d:'가장 나오기 어려운 대박',v:'대박! 별 서른 개야! 축하해!',s:30},
 /* 이제 새로 나오지는 않지만(w:0) 이미 뽑은 것은 쓸 수 있다 */
 {id:'tm',n:'별 2배 타임',w:0,c:'#E11D74',d:'30분 동안 받는 별이 모두 2배, 20개까지 더',v:'별 두 배 타임이야! 삼십 분 동안 받는 별이 모두 두 배가 돼.'},
 {id:'fr',n:'무료 뽑기권',w:0,c:'#14A673',d:'별을 안 쓰고 한 번 뽑아요',v:'무료 뽑기권이야! 다음 뽑기는 별을 안 써도 돼.'},
 {id:'dc',n:'별 20개 할인권',w:0,c:'#0E9FB8',d:'보상을 받을 때 별 20개를 깎아 줘요',v:'별 가게 할인권이야! 보상을 받을 때 별 스무 개를 깎아 줄게.'}
];
/* 얼굴 꾸미기: 얼굴 그림(100x100) 위에 그린다 */
var GCH={crown:['왕관','<path d="M25 20L20-7l15 11L50-13 65 4 80-7l-5 27c-16-6-34-6-50 0z" fill="#FFD23F" stroke="#D99A00" stroke-width="2.5" stroke-linejoin="round"/><circle cx="50" cy="7" r="4" fill="#E8413C"/><circle cx="33" cy="10" r="3" fill="#4C86FF"/><circle cx="67" cy="10" r="3" fill="#4C86FF"/>'],
 party:['파티 모자','<path d="M32 18L50-20l18 38c-11-5-25-5-36 0z" fill="#F0567B"/><path d="M41 0l22 8M36 10l30 7" stroke="#FFD23F" stroke-width="4"/><circle cx="50" cy="-20" r="6.5" fill="#FFD23F"/>'],
 bunny:['토끼 귀','<g stroke="#E3D3D6" stroke-width="2"><ellipse cx="34" cy="-4" rx="8.5" ry="21" fill="#fff" transform="rotate(-10 34 -4)"/><ellipse cx="66" cy="-4" rx="8.5" ry="21" fill="#fff" transform="rotate(10 66 -4)"/></g><ellipse cx="34" cy="-2" rx="4" ry="14" fill="#FFB3C1" transform="rotate(-10 34 -2)"/><ellipse cx="66" cy="-2" rx="4" ry="14" fill="#FFB3C1" transform="rotate(10 66 -2)"/>'],
 bow:['큰 리본','<path d="M50 10C38-8 22-8 22 8s16 16 28 4c12 12 28 12 28-4S62-8 50 10z" fill="#E8413C"/><circle cx="50" cy="10" r="6.5" fill="#B3152F"/>'],
 sun:['선글라스','<path d="M17 51h66" stroke="#10182B" stroke-width="4"/><rect x="22" y="49" width="25" height="17" rx="7" fill="#10182B"/><rect x="53" y="49" width="25" height="17" rx="7" fill="#10182B"/><path d="M27 60l7-7M58 60l7-7" stroke="#7FB4FF" stroke-width="3" stroke-linecap="round"/>'],
 space:['우주 헬멧','<circle cx="50" cy="49" r="47" fill="#BFE3FF" fill-opacity=".28" stroke="#fff" stroke-width="6"/><circle cx="50" cy="49" r="50" fill="none" stroke="#8FA0B8" stroke-width="2"/><path d="M17 36c5-12 13-19 24-22" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M50-1v-11" stroke="#8FA0B8" stroke-width="4"/><circle cx="50" cy="-14" r="5" fill="#E8413C"/>'],
 flower:['꽃 머리띠',[[17,31,'#FF7F9F'],[31,15,'#FFD23F'],[50,8,'#FF7F9F'],[69,15,'#B79AE8'],[83,31,'#FFD23F']].map(function(f){var h='',i;for(i=0;i<5;i++)h+='<circle cx="'+(f[0]+Math.cos(i*1.257)*5.5).toFixed(1)+'" cy="'+(f[1]+Math.sin(i*1.257)*5.5).toFixed(1)+'" r="4.6" fill="'+f[2]+'"/>';return h+'<circle cx="'+f[0]+'" cy="'+f[1]+'" r="4" fill="#fff"/>';}).join('')],
 magic:['마법사 모자','<path d="M28 14C38-4 44-18 60-24c-3 8 4 24 12 38z" fill="#5B2FB0"/><ellipse cx="50" cy="15" rx="37" ry="8" fill="#6D3BD0"/><path d="M50-8l2 4.3 4.7.6-3.4 3.2.9 4.6L50 2.4l-4.2 2.3.9-4.6-3.4-3.2 4.7-.6z" fill="#FFD23F"/>']};
/* 오늘의 별명, 가족 미션, 수수께끼 */
var GCT=['웃음 대장','멋쟁이','꾸러기 대장','친절왕','용감한 탐험가','아이디어 박사','정리의 달인','척척박사','춤신춤왕','미소 천사','번개 발','오늘의 주인공'];
var GCM=['가족 모두 십 초 동안 꼭 안아 주기','가족과 눈싸움 한 판 하기','좋아하는 노래 한 곡 함께 부르기','서로 칭찬 한 가지씩 말하기','가족과 가위바위보 열 판 하기','한 발로 서서 오래 버티기 대결','가족 어깨 열 번씩 주물러 주기','가장 웃긴 표정 짓고 마주 보기','끝말잇기 한 판 하기','동물 흉내 내고 맞히기','종이비행기 접어 멀리 날리기','가족에게 고마운 일 한 가지 말하기','눈 감고 물건 만져서 맞히기','눈 감고 가족 얼굴 그리기','창밖에서 빨간 물건 세 가지 찾기'];
var GCR=[['세상에서 가장 뜨거운 바다는?','열바다'],['왕이 넘어지면?','킹콩'],['오리가 얼면?','언덕'],['병아리가 가장 좋아하는 약은?','삐약'],['세상에서 가장 착한 사자는?','자원봉사자'],['자동차를 톡 하고 치면?','카톡'],['소가 웃는 소리는?','우하하'],['물고기의 반대말은?','불고기'],['깎을수록 길어지는 것은?','연필심'],['먹을수록 늘어나는 것은?','나이'],['다리가 네 개인데 걷지 못하는 것은?','책상'],['내 것인데 남이 더 많이 부르는 것은?','내 이름'],['비가 오면 펴지고 날이 개면 접히는 것은?','우산'],['얼굴은 여섯 개, 눈은 스물한 개인 것은?','주사위'],['이가 많아도 씹지 못하는 것은?','머리빗'],['구멍 하나로 들어가서 두 개로 나오는 것은?','바지'],['맞을수록 기분 좋은 것은?','정답'],['아무리 달려도 제자리인 말은?','회전목마'],['날마다 옷을 한 장씩 벗는 것은?','달력'],['앞으로도 뒤로도 못 가고 위아래로만 가는 것은?','엘리베이터']];
var GCI={x:'M-13-13L13 13M13-13L-13 13',
 st:function(t){return'<path d="M0-19l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L0 8.7l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8z" fill="#fff"/>'+(t?'<text y="33" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">'+t+'</text>':'');}};
function gcIcon(id){var p=GCP.filter(function(q){return q.id===id;})[0],t={s3:'3',s5:'5',s10:'10',s30:'30',x2:'×2',tm:'30분'}[id],g=t?'<g transform="translate(0 -8)">'+GCI.st(t)+'</g>':
 id==='fr'?'<path d="M-24-14h48v9a5 5 0 0 0 0 10v9h-48v-9a5 5 0 0 0 0-10z" fill="#fff"/><path d="M8-10v20" stroke="'+p.c+'" stroke-width="3" stroke-dasharray="4 4"/>':
 id==='dc'?'<path d="M-22-4L0-24h20v20L-4 22z" fill="#fff"/><circle cx="11" cy="-14" r="4" fill="'+p.c+'"/>':
 id==='ht'?'<path d="M0-26a18 18 0 0 1 10 33v7h-20v-7a18 18 0 0 1 10-33z" fill="#fff"/><path d="M-8 20H8M-5 26H5" stroke="#fff" stroke-width="4" stroke-linecap="round"/>':
 id==='hat'?'<path d="M-22 14L-26-14l14 10L0-22 12-4l14-10-4 28zM-22 18h44v7h-44z" fill="#fff"/>':
 id==='cl'?'<path d="M0-28v12M-15 6l-6-14 21-9 21 9-6 14M0-16v20" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cy="16" r="11" fill="#fff"/><circle cx="-9" cy="7" r="4.5" fill="#fff"/><circle cx="9" cy="7" r="4.5" fill="#fff"/>':
 id==='ttl'?'<path d="M-10 4l-6 22 9-4 5 6 3-20zM10 4l6 22-9-4-5 6-3-20z" fill="#fff"/><circle cy="-6" r="18" fill="#fff"/><circle cy="-6" r="11" fill="'+p.c+'"/>':
 id==='rd'?'<text y="19" text-anchor="middle" font-size="54" font-weight="800" fill="#fff">?</text>':
 id==='ms'?'<path d="M-27 0L0-25 27 0h-7v22h-40V0z" fill="#fff"/><path d="M0 17C-15 7-9-4-3-3-1-3 0-1 0 0 0-1 1-3 3-3 9-4 15 7 0 17z" fill="'+p.c+'"/>':
 '<path d="M0 22C-34 0-22-24-8-22-3-21 0-16 0-14 0-16 3-21 8-22 22-24 34 0 0 22z" fill="#fff"/>';
 return'<svg viewBox="-40 -40 80 80" aria-hidden="true"><circle r="39" fill="'+p.c+'"/>'+g+'</svg>';}
function gcK(id){var g=S.gc[id]=S.gc[id]||{},t=ds(now());if(!g.inv)g.inv={};if(g.d!==t){g.d=t;g.t=0;}return g;}
function gcMax(){return Math.max(1,Math.min(3,+S.gc.max||3));}
function gcLeft(id){return Math.max(0,gcMax()-gcK(id).t);}
function gcHas(id,x){return S.gc?gcK(id).inv[x]||0:0;}
function gcTime(id){var g=gcK(id),m=g.till?Math.ceil((g.till-now().getTime())/6e4):0;return g.cap>0&&m>0?Math.min(30,m):0;}
/* 별을 받을 때 더해 줄 별. award가 부른다. 2배 아이템은 3개 이상 받을 때 쓴다(체크 한 칸에 없어지지 않게) */
function gcBonus(id,n){if(!S.gc||n<=0)return 0;var g=gcK(id),b=0;if(g.arm&&n>=3){b=Math.min(15,n);g.arm=0;}else if(gcTime(id)){b=Math.min(n,g.cap);g.cap-=b;}return b;}
/* 별 가게 값: 할인권이 있으면 20개 싸게(10개 아래로는 안 내려간다) */
function gcCost(id,c){return gcHas(id,'dc')?Math.min(c,Math.max(10,c-20)):c;}
function gcPaid(id,c){if(gcCost(id,c)<c)gcK(id).inv.dc--;}
/* 지금 나올 수 있는 것: 꾸미기를 다 모았거나 인형뽑기를 꺼 두면 그것은 빠지고, 나머지 확률이 그만큼 커진다 */
function gcCan(id){var g=gcK(id);return GCP.filter(function(p){return p.w>0&&(p.id!=='hat'||(g.hats||[]).length<Object.keys(GCH).length)&&(p.id!=='cl'||(window.CLAW&&S.cw.on));});}
function gcPick(id){var L=gcCan(id),r=L.reduce(function(a,p){return a+p.w;},0)*Math.random(),i;for(i=0;i<L.length;i++){r-=L[i].w;if(r<0)return L[i];}return L[0];}
/* 얼굴 그림에 씌우는 것, 이름 앞에 붙는 별명. app.js가 부른다 */
function gcHat(id){var g=S.gc&&S.gc[id];return g&&g.hat&&GCH[g.hat]?GCH[g.hat][1]:'';}
function gcTtl(id){var g=S.gc&&S.gc[id];return g&&g.ttl&&g.ttl.d===ds(now())?'<small class="ttl">'+esc(g.ttl.n)+'</small>':'';}
var GCPD='오늘 후식 고르기, 저녁에 들을 음악 고르기, 산책 길 정하기, 가족 놀이 정하기';
function cpS(){return S.gc.cp==='오늘 후식 고르기'?GCPD:S.gc.cp;}
function cpL(){return cpS().split(',').map(function(x){return x.trim();}).filter(Boolean).slice(0,6);}
var gck='',gcB=null;
function gcWho(){return solo()?role:S.kids.some(function(k){return k.id===gck;})?gck:S.kids[0].id;}
function gcDesc(p){return p.id==='cp'?cpL().join(', '):p.d;}

function vGacha(){var id=gcWho(),k=kid(id),g=gcK(id),L=gcLeft(id),st=S.stars[id],fr=g.inv.fr||0,ok=S.gc.on&&L>0&&(fr||st>=GCOST),I=GCP.filter(function(p){return!p.s&&g.inv[p.id]>0;}),dots='',i,tm=gcTime(id);
 for(i=0;i<gcMax();i++)dots+='<i class="'+(i<L?'on':'')+'"></i>';
 var act=(g.arm?'<div class="gcv on">'+gcIcon('x2')+'<p><b>별 2배 준비 완료</b><span>다음에 별을 3개 이상 받을 때 2배가 돼요</span></p></div>':'')+(tm?'<div class="gcv on">'+gcIcon('tm')+'<p><b>별 2배 타임 '+tm+'분 남음</b><span>앞으로 별 '+g.cap+'개까지 더 받을 수 있어요</span></p></div>':'');
 return'<div class="gcw k'+id+'"><section class="gcm">'+gcMachine()+'<div class="gcs1"><b>'+esc(k.name)+' ★ '+st+'</b><span>오늘 남은 횟수 <em>'+dots+'</em></span></div><button class="gcgo" data-a="gcgo" data-k="'+id+'" '+(ok?'':'disabled')+'>'+(!S.gc.on?'지금은 쉬는 중이에요':!L?'내일 또 뽑을 수 있어요':fr?'무료 뽑기권으로 뽑기':st<GCOST?'별 '+(GCOST-st)+'개가 더 필요해요':'★ '+GCOST+'개로 뽑기')+'</button></section>'
 +'<section class="gcr"><div><h3>'+esc(k.name)+'의 아이템</h3><div class="gci">'+act+((g.hats||[]).length?'<div class="gcv">'+face(id).replace('<svg','<svg class="fc"')+'<p><b>꾸미기 '+g.hats.length+'/'+Object.keys(GCH).length+'</b><span>'+(g.hat?GCH[g.hat][0]:'지금은 안 씀')+'</span></p><button data-a="gchat" data-k="'+id+'">바꾸기</button></div>':'')+(I.length?I.map(function(p){var u=p.id==='x2'?!g.arm:p.id==='tm'?!tm:p.id==='cp'||p.id==='cl';return'<div class="gcv">'+gcIcon(p.id)+'<p><b>'+p.n+(g.inv[p.id]>1?' ×'+g.inv[p.id]:'')+'</b><span>'+esc(p.id==='fr'?'왼쪽 단추를 누르면 먼저 써요':p.id==='dc'?'별 가게에서 저절로 써요':p.id==='ht'?'퀴즈를 풀 때 단추가 나와요':p.id==='x2'?'다음에 받는 별이 2배':p.id==='tm'?'30분 동안 별이 2배':p.id==='cp'?'하나를 골라 부모님께':p.id==='cl'?'오늘 횟수를 다 써도 한 판':gcDesc(p))+'</span></p>'+(u?'<button data-a="gcuse" data-k="'+id+'" data-x="'+p.id+'">'+(p.id==='cl'?'하러 가기':'쓰기')+'</button>':'')+'</div>';}).join(''):act||(g.hats||[]).length?'':'<p class="gcn">뽑은 아이템이 여기에 모여요</p>')+'</div>'
 +'</div><div><h3>나오는 것 10가지</h3><div class="gcl">'+(function(){var L=gcCan(id),sum=L.reduce(function(a,p){return a+p.w;},0);return GCP.filter(function(p){return p.w>0;}).map(function(p){var on=L.indexOf(p)>=0;return'<div'+(on?'':' class="off"')+'>'+gcIcon(p.id)+'<p><b>'+p.n+'</b><span>'+(on?Math.round(p.w/sum*100)+'%':p.id==='hat'?'다 모았어요':'쉬는 중')+'</span></p></div>';});})().join('')+'</div></div></section></div>';}
/* 뽑기 기계 그림 */
function gcMachine(){var C=GCP.map(function(p){return p.c;}),P=[[52,150],[84,158],[118,160],[152,157],[186,148],[66,122],[101,130],[137,130],[172,121],[84,96],[120,102],[155,94]],b='';P.forEach(function(q,i){var c=C[(i*3+1)%10];b+='<g transform="translate('+q[0]+' '+q[1]+') rotate('+(i*47%360)+')"><circle r="18" fill="#fff"/><path d="M-18 0a18 18 0 0 1 36 0z" fill="'+c+'"/><path d="M-18 0h36" stroke="#10182B" stroke-opacity=".18" stroke-width="2"/></g>';});
 return'<svg class="gcq" viewBox="0 0 240 310" aria-hidden="true"><path d="M44 176h152l14 112a12 12 0 0 1-12 14H42a12 12 0 0 1-12-14z" fill="var(--mc)"/><rect x="26" y="168" width="188" height="20" rx="10" fill="#10182B"/><circle cx="120" cy="98" r="92" fill="#DDEBFF"/><g class="gbs">'+b+'</g><circle cx="120" cy="98" r="92" fill="none" stroke="#10182B" stroke-width="8"/><path d="M52 74c8-24 24-38 44-45" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/><rect x="84" y="0" width="72" height="16" rx="8" fill="#10182B"/><g class="gkn" transform="translate(82 232)"><circle r="24" fill="#fff"/><g><rect x="-20" y="-6" width="40" height="12" rx="6" fill="#10182B"/></g></g><rect x="126" y="208" width="66" height="62" rx="14" fill="#10182B"/><path d="M136 262a23 23 0 0 1 46 0z" fill="#2B3760"/></svg>';}
function gcSnd(k,t){try{var c=gCtx(),a=c.currentTime+(t||0),o=c.createOscillator(),v=c.createGain();o.type=k==='t'?'square':'triangle';o.frequency.setValueAtTime(k==='t'?190:k==='p'?520:k,a);if(k==='p')o.frequency.exponentialRampToValueAtTime(1300,a+.12);v.gain.setValueAtTime(k==='t'?.05:.2,a);v.gain.exponentialRampToValueAtTime(.001,a+(k==='t'?.05:.35));o.connect(v);v.connect(c.destination);o.start(a);o.stop(a+.4);}catch(e){}}
function gcGo(id){var g=gcK(id),fr=g.inv.fr||0,p,i;/* 알람 등으로 결과 화면이 닫혔으면 앞 뽑기는 끝난 것으로 본다 */if(gcB&&Date.now()-gcB.at>5000&&$('#game').className.indexOf('gco')<0)gcB=null;if(gcB||!S.gc.on||gcLeft(id)<1||(!fr&&S.stars[id]<GCOST))return;
 if(fr)g.inv.fr--;else S.stars[id]-=GCOST;g.t++;p=gcPick(id);var x=null,q;if(p.id==='hat'){g.hats=g.hats||[];q=shuf(Object.keys(GCH).filter(function(h){return g.hats.indexOf(h)<0;}))[0];g.hats.push(q);g.hat=q;x=q;}else if(p.id==='ttl'){x=rPick('gct',GCT.map(String),1)[0];rMark('gct',[x]);g.ttl={d:g.d,n:x};}else if(p.id==='ms'){x=rPick('gcm',GCM,1)[0];rMark('gcm',[x]);}else if(p.id==='rd'){q=rPick('gcr',GCR.map(function(a){return a[0];}),1)[0];rMark('gcr',[q]);x=GCR.filter(function(a){return a[0]===q;})[0];}else if(p.s){S.stars[id]+=p.s;S.total[id]+=p.s;}else g.inv[p.id]=(g.inv[p.id]||0)+1;save();
 gcB={id:id,p:p,x:x,at:Date.now()};hush();var m=$('.gcw'),bt=$('.gcgo');if(m)m.classList.add('spin');if(bt)bt.textContent='두근두근…';for(i=0;i<6;i++)gcSnd('t',i*.13);
 setTimeout(function(){gcSnd('p');gcShow();},800);}
function gcShow(){var b=gcB;if(!b)return;var p=b.p,n=gcLeft(b.id),ag=S.gc.on&&n>0&&(gcHas(b.id,'fr')||S.stars[b.id]>=GCOST),big=p.id==='s30'||p.id==='hat',e=$('#game');e.className='on end gco'+(big?' big1':'');
 var x=b.x,nm=kid(b.id).name,T=p.id==='hat'?[GCH[x][0],'내 얼굴에 바로 씌웠어요','「바꾸기」로 언제든 바꿀 수 있어요']:p.id==='ttl'?[x+' '+nm,'오늘 하루 이름에 붙어요','오늘의 별명']:p.id==='ms'?['가족 미션',x,'지금 바로 같이 해 봐요']:p.id==='rd'?['수수께끼',x[0],'']:[(p.id==='s30'?'대박! ':'')+p.n,gcDesc(p),p.s?'★ '+S.stars[b.id]+'개가 됐어요':'아이템에 넣어 뒀어요'];
 e.innerHTML='<div class="gend'+(p.id==='ms'||p.id==='rd'?' gct':'')+'" style="--gc:'+p.c+'"><div class="gcc"><u></u><s></s><div class="'+(p.id==='hat'?'hf':'')+'">'+(p.id==='hat'?face(b.id):gcIcon(p.id))+'</div></div><h1>'+esc(T[0])+'</h1><p class="gq">'+esc(T[1])+'</p>'+(p.id==='rd'?'<p class="gg" id="gca"><button class="mid" data-a="gcans">정답 보기</button></p>':'<p class="gg">'+esc(T[2])+'</p>')+''+(ag?'<button class="big" data-a="gcmore">'+(gcHas(b.id,'fr')?'무료 뽑기권으로 한 번 더':'★ '+GCOST+'개로 한 번 더')+' (오늘 '+n+'번 남음)</button> <button class="big ghost" data-a="gcok">그만하기</button>':'<button class="big" data-a="gcok">'+(n?'좋아요':'내일 또 만나요')+'</button>')+'</div>';
 [523,659,784,1047].concat(big?[1319,1568]:[]).forEach(function(f,i){gcSnd(f,.12+i*.09);});lastTouch=tabAt=Date.now();setTimeout(function(){if(gcB===b&&!cur)say(gcLine(b),null,{local:1});},450);/* 그냥 두면 저절로 닫힌다 */setTimeout(function(){if(gcB===b)gcOk();},p.id==='ms'||p.id==='rd'?12e4:25000);}
function gcOk(){gcB=null;hush();$('#game').className='';$('#game').innerHTML='';lastTouch=tabAt=Date.now();render();}
/* 읽어 줄 말. 모두 녹음돼 있다(lines.js가 같은 글을 만든다) */
function gcLine(b){return b.p.id==='ttl'?'오늘의 별명은, '+b.x+'!':b.p.id==='ms'?'가족 미션! '+b.x+'!':b.p.id==='rd'?b.x[0]:b.p.v;}
function gcAns(){var b=gcB,e=$('#gca');if(!b||!b.x||!e)return;e.textContent='정답: '+b.x[1];Snd.chime('ok');setTimeout(function(){if(gcB===b)say('정답은, '+b.x[1]+'!',null,{local:1});},500);}
function gcHatN(id){var g=gcK(id),L=[''].concat(g.hats||[]);g.hat=L[(L.indexOf(g.hat||'')+1)%L.length];save();render();gcSnd(784);}
/* 결과 화면에서 바로 다시 뽑기 */
function gcMore(){var b=gcB;if(!b)return;gck=b.id;sSub='gacha';tab='game';gcOk();gcGo(b.id);}
function gcUse(id,x){var g=gcK(id);if(!g.inv[x])return;
 if(x==='x2'&&!g.arm){g.inv.x2--;g.arm=1;save();render();Snd.chime('star');toast('별 2배 준비!');}
 else if(x==='tm'&&!gcTime(id)){g.inv.tm--;g.till=now().getTime()+18e5;g.cap=20;save();render();Snd.chime('star');toast('30분 동안 별 2배!');}
 else if(x==='cl'){sSub='claw';gck=id;render();}
 else if(x==='cp'){var L=cpL();if(L.length<2){gcCp(id,0);return;}modal('<h2>쿠폰으로 무엇을 할까?</h2><div class="gcs2">'+L.map(function(q,i){return'<button class="mid" data-a="gccp" data-k="'+id+'" data-x="'+i+'">'+esc(q)+'</button>';}).join('')+'</div><button class="big ghost" data-a="mx">닫기</button>');}}
function gcCp(id,i){var n=cpL()[i];closeModal();needPin(function(){var g=gcK(id);if(!g.inv.cp||!n)return;g.inv.cp--;S.got.push({d:ds(now()),k:id,n:n+' (뽑기 쿠폰)'});save();closeModal();render();Snd.chime();toast('쿠폰을 썼어요!');});}
/* 퀴즈 힌트권: 틀린 보기 두 개(보기가 셋이면 한 개)를 지운다 */
function gcHintBtn(z){var n=gcHas(z.id,'ht');return n&&z.sel===null&&z.hid!==z.i?'<button data-a="gchint">💡 힌트 '+n+'장</button>':'';}
function gcHint(){var z=quiz,q=z&&z.qs[z.i],g;if(!q||z.sel!==null||z.hid===z.i)return;g=gcK(z.id);if(!g.inv.ht)return;g.inv.ht--;z.hid=z.i;z.hx=shuf(q.o.map(function(o,i){return i;}).filter(function(i){return q.o[i]!==q.a;})).slice(0,q.o.length>3?2:1);save();render();Snd.chime('ok');}
function gcOut(z,i){return z.hid===z.i&&z.sel===null&&z.hx.indexOf(i)>=0;}
/* 부모님 설정 */
function gcSet(){return'<h3>별 뽑기</h3><div class="fr"><label class="tg"><input type="checkbox" data-c="gc:on"'+(S.gc.on?' checked':'')+'> 켜기</label>하루 '+sel('gc:max',[[1,'1번'],[2,'2번'],[3,'3번']],gcMax())+'</div><div class="fr">부모님 쿠폰 <input data-c="gc:cp" class="cpi" maxlength="90" value="'+esc(cpS())+'"></div><p class="hint">한 번에 별 '+GCOST+'개를 써요. 쿠폰 내용은 쉼표로 나눠 6개까지 적고, 비밀번호를 눌러야 쓸 수 있어요.</p>';}
