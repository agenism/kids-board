/* 별 뽑기. 게임 탭의 세 번째 메뉴. 별 5개에 한 번, 아이마다 하루 3번까지(무료 뽑기권도 이 횟수에 들어간다).
   S.gc = {on, max 하루 횟수, cp 부모님 쿠폰 이름, w:{d,t 오늘 횟수, inv 가진 아이템, arm 2배 대기, till 2배 타임 끝나는 때, cap 2배 타임에 더 받을 수 있는 별}, i:{…}}
   결과는 누르는 순간 정해서 바로 저장하고, 그다음에 캡슐을 보여 준다. */
var GACHA=true,GCOST=5;
/* id, 이름, 나올 확률(%), 설명, 캡슐 색, 그림, 말, 한 줄 설명 */
var GCP=[
 {id:'s3',n:'별 3개',w:27,c:'#7FB4FF',d:'작은 별 세 개',v:'별 세 개가 나왔어!',s:3},
 {id:'s5',n:'별 5개',w:19,c:'#4C86FF',d:'쓴 별이 그대로 돌아와요',v:'별 다섯 개가 나왔어!',s:5},
 {id:'s10',n:'별 10개',w:10,c:'#8B5CF6',d:'쓴 별의 두 배예요',v:'우와, 별 열 개가 나왔어!',s:10},
 {id:'s30',n:'별 30개',w:2,c:'#FFB800',d:'가장 나오기 어려운 대박',v:'대박! 별 서른 개야! 축하해!',s:30},
 {id:'x2',n:'별 2배',w:12,c:'#FF7A45',d:'다음에 받는 별이 2배, 15개까지 더',v:'별 두 배 아이템이야! 다음에 받는 별이 두 배가 돼.'},
 {id:'tm',n:'별 2배 타임',w:4,c:'#E11D74',d:'30분 동안 받는 별이 모두 2배, 20개까지 더',v:'별 두 배 타임이야! 삼십 분 동안 받는 별이 모두 두 배가 돼.'},
 {id:'fr',n:'무료 뽑기권',w:9,c:'#14A673',d:'별을 안 쓰고 한 번 뽑아요',v:'무료 뽑기권이야! 다음 뽑기는 별을 안 써도 돼.'},
 {id:'dc',n:'별 20개 할인권',w:5,c:'#0E9FB8',d:'보상을 받을 때 별 20개를 깎아 줘요',v:'별 가게 할인권이야! 보상을 받을 때 별 스무 개를 깎아 줄게.'},
 {id:'ht',n:'퀴즈 힌트권',w:7,c:'#C026D3',d:'틀린 보기를 지워 줘요',v:'퀴즈 힌트권이야! 틀린 답을 지워 줄게.'},
 {id:'cp',n:'부모님 쿠폰',w:5,c:'#D92561',d:'',v:'부모님 쿠폰이 나왔어! 부모님께 보여 드리자.'}
];
var GCI={x:'M-13-13L13 13M13-13L-13 13',
 st:function(t){return'<path d="M0-19l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L0 8.7l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8z" fill="#fff"/>'+(t?'<text y="33" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">'+t+'</text>':'');}};
function gcIcon(id){var p=GCP.filter(function(q){return q.id===id;})[0],t={s3:'3',s5:'5',s10:'10',s30:'30',x2:'×2',tm:'30분'}[id],g=t?'<g transform="translate(0 -8)">'+GCI.st(t)+'</g>':
 id==='fr'?'<path d="M-24-14h48v9a5 5 0 0 0 0 10v9h-48v-9a5 5 0 0 0 0-10z" fill="#fff"/><path d="M8-10v20" stroke="'+p.c+'" stroke-width="3" stroke-dasharray="4 4"/>':
 id==='dc'?'<path d="M-22-4L0-24h20v20L-4 22z" fill="#fff"/><circle cx="11" cy="-14" r="4" fill="'+p.c+'"/>':
 id==='ht'?'<path d="M0-26a18 18 0 0 1 10 33v7h-20v-7a18 18 0 0 1 10-33z" fill="#fff"/><path d="M-8 20H8M-5 26H5" stroke="#fff" stroke-width="4" stroke-linecap="round"/>':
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
function gcPick(){var r=Math.random()*100,i;for(i=0;i<GCP.length;i++){r-=GCP[i].w;if(r<0)return GCP[i];}return GCP[0];}
var gck='',gcB=null;
function gcWho(){return solo()?role:S.kids.some(function(k){return k.id===gck;})?gck:S.kids[0].id;}
function gcDesc(p){return p.id==='cp'?S.gc.cp:p.d;}

function vGacha(){var id=gcWho(),k=kid(id),g=gcK(id),L=gcLeft(id),st=S.stars[id],fr=g.inv.fr||0,ok=S.gc.on&&L>0&&(fr||st>=GCOST),I=GCP.filter(function(p){return!p.s&&g.inv[p.id]>0;}),dots='',i,tm=gcTime(id);
 for(i=0;i<gcMax();i++)dots+='<i class="'+(i<L?'on':'')+'"></i>';
 var act=(g.arm?'<div class="gcv on">'+gcIcon('x2')+'<p><b>별 2배 준비 완료</b><span>다음에 별을 3개 이상 받을 때 2배가 돼요</span></p></div>':'')+(tm?'<div class="gcv on">'+gcIcon('tm')+'<p><b>별 2배 타임 '+tm+'분 남음</b><span>앞으로 별 '+g.cap+'개까지 더 받을 수 있어요</span></p></div>':'');
 return'<div class="gcw k'+id+'"><section class="gcm">'+gcMachine()+'<div class="gcs1"><b>'+esc(k.name)+' ★ '+st+'</b><span>오늘 남은 횟수 <em>'+dots+'</em></span></div><button class="gcgo" data-a="gcgo" data-k="'+id+'" '+(ok?'':'disabled')+'>'+(!S.gc.on?'지금은 쉬는 중이에요':!L?'내일 또 뽑을 수 있어요':fr?'무료 뽑기권으로 뽑기':st<GCOST?'별 '+(GCOST-st)+'개가 더 필요해요':'★ '+GCOST+'개로 뽑기')+'</button></section>'
 +'<section class="gcr"><div><h3>'+esc(k.name)+'의 아이템</h3><div class="gci">'+act+(I.length?I.map(function(p){var u=p.id==='x2'?!g.arm:p.id==='tm'?!tm:p.id==='cp';return'<div class="gcv">'+gcIcon(p.id)+'<p><b>'+p.n+(g.inv[p.id]>1?' ×'+g.inv[p.id]:'')+'</b><span>'+esc(p.id==='fr'?'왼쪽 단추를 누르면 먼저 써요':p.id==='dc'?'별 가게에서 저절로 써요':p.id==='ht'?'퀴즈를 풀 때 단추가 나와요':p.id==='x2'?'다음에 받는 별이 2배':p.id==='tm'?'30분 동안 별이 2배':gcDesc(p))+'</span></p>'+(u?'<button data-a="gcuse" data-k="'+id+'" data-x="'+p.id+'">쓰기</button>':'')+'</div>';}).join(''):act?'':'<p class="gcn">뽑은 아이템이 여기에 모여요</p>')+'</div>'
 +'</div><div><h3>나오는 것 10가지</h3><div class="gcl">'+GCP.map(function(p){return'<div>'+gcIcon(p.id)+'<p><b>'+p.n+'</b><span>'+p.w+'%</span></p></div>';}).join('')+'</div></div></section></div>';}
/* 뽑기 기계 그림 */
function gcMachine(){var C=GCP.map(function(p){return p.c;}),P=[[52,150],[84,158],[118,160],[152,157],[186,148],[66,122],[101,130],[137,130],[172,121],[84,96],[120,102],[155,94]],b='';P.forEach(function(q,i){var c=C[(i*3+1)%10];b+='<g transform="translate('+q[0]+' '+q[1]+') rotate('+(i*47%360)+')"><circle r="18" fill="#fff"/><path d="M-18 0a18 18 0 0 1 36 0z" fill="'+c+'"/><path d="M-18 0h36" stroke="#10182B" stroke-opacity=".18" stroke-width="2"/></g>';});
 return'<svg class="gcq" viewBox="0 0 240 310" aria-hidden="true"><path d="M44 176h152l14 112a12 12 0 0 1-12 14H42a12 12 0 0 1-12-14z" fill="var(--mc)"/><rect x="26" y="168" width="188" height="20" rx="10" fill="#10182B"/><circle cx="120" cy="98" r="92" fill="#DDEBFF"/><g class="gbs">'+b+'</g><circle cx="120" cy="98" r="92" fill="none" stroke="#10182B" stroke-width="8"/><path d="M52 74c8-24 24-38 44-45" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/><rect x="84" y="0" width="72" height="16" rx="8" fill="#10182B"/><g class="gkn" transform="translate(82 232)"><circle r="24" fill="#fff"/><g><rect x="-20" y="-6" width="40" height="12" rx="6" fill="#10182B"/></g></g><rect x="126" y="208" width="66" height="62" rx="14" fill="#10182B"/><path d="M136 262a23 23 0 0 1 46 0z" fill="#2B3760"/></svg>';}
function gcSnd(k,t){try{var c=gCtx(),a=c.currentTime+(t||0),o=c.createOscillator(),v=c.createGain();o.type=k==='t'?'square':'triangle';o.frequency.setValueAtTime(k==='t'?190:k==='p'?520:k,a);if(k==='p')o.frequency.exponentialRampToValueAtTime(1300,a+.12);v.gain.setValueAtTime(k==='t'?.05:.2,a);v.gain.exponentialRampToValueAtTime(.001,a+(k==='t'?.05:.35));o.connect(v);v.connect(c.destination);o.start(a);o.stop(a+.4);}catch(e){}}
function gcGo(id){var g=gcK(id),fr=g.inv.fr||0,p,i;/* 알람 등으로 결과 화면이 닫혔으면 앞 뽑기는 끝난 것으로 본다 */if(gcB&&Date.now()-gcB.at>5000&&$('#game').className.indexOf('gco')<0)gcB=null;if(gcB||!S.gc.on||gcLeft(id)<1||(!fr&&S.stars[id]<GCOST))return;
 if(fr)g.inv.fr--;else S.stars[id]-=GCOST;g.t++;p=gcPick();if(p.s){S.stars[id]+=p.s;S.total[id]+=p.s;}else g.inv[p.id]=(g.inv[p.id]||0)+1;save();
 gcB={id:id,p:p,at:Date.now()};hush();var m=$('.gcw'),bt=$('.gcgo');if(m)m.classList.add('spin');if(bt)bt.textContent='두근두근…';for(i=0;i<9;i++)gcSnd('t',i*.13);
 setTimeout(function(){gcSnd('p');gcShow();},1350);}
function gcShow(){var b=gcB;if(!b)return;var p=b.p,n=gcLeft(b.id),ag=S.gc.on&&n>0&&(gcHas(b.id,'fr')||S.stars[b.id]>=GCOST),big=p.id==='s30'||p.id==='tm'||p.id==='s10',e=$('#game');e.className='on end gco'+(big?' big1':'');
 e.innerHTML='<div class="gend" style="--gc:'+p.c+'"><div class="gcc"><u></u><s></s><div>'+gcIcon(p.id)+'</div></div><h1>'+(p.id==='s30'?'대박! ':'')+p.n+'</h1><p>'+esc(gcDesc(p))+'</p><p class="gg">'+(p.s?'★ '+S.stars[b.id]+'개가 됐어요':'아이템에 넣어 뒀어요')+'</p>'+(ag?'<button class="big" data-a="gcmore">'+(gcHas(b.id,'fr')?'무료 뽑기권으로 한 번 더':'★ '+GCOST+'개로 한 번 더')+' (오늘 '+n+'번 남음)</button> <button class="big ghost" data-a="gcok">그만하기</button>':'<button class="big" data-a="gcok">'+(n?'좋아요':'내일 또 만나요')+'</button>')+'</div>';
 [523,659,784,1047].concat(big?[1319,1568]:[]).forEach(function(f,i){gcSnd(f,.45+i*.1);});lastTouch=tabAt=Date.now();setTimeout(function(){if(gcB===b&&!cur)say(p.v,null,{local:1});},900);/* 그냥 두면 저절로 닫힌다 */setTimeout(function(){if(gcB===b)gcOk();},25000);}
function gcOk(){gcB=null;hush();$('#game').className='';$('#game').innerHTML='';lastTouch=tabAt=Date.now();render();}
/* 결과 화면에서 바로 다시 뽑기 */
function gcMore(){var b=gcB;if(!b)return;gck=b.id;sSub='gacha';tab='game';gcOk();gcGo(b.id);}
function gcUse(id,x){var g=gcK(id);if(!g.inv[x])return;
 if(x==='x2'&&!g.arm){g.inv.x2--;g.arm=1;save();render();Snd.chime('star');toast('별 2배 준비!');}
 else if(x==='tm'&&!gcTime(id)){g.inv.tm--;g.till=now().getTime()+18e5;g.cap=20;save();render();Snd.chime('star');toast('30분 동안 별 2배!');}
 else if(x==='cp')needPin(function(){if(!g.inv.cp)return;g=gcK(id);g.inv.cp--;S.got.push({d:ds(now()),k:id,n:S.gc.cp+' (뽑기 쿠폰)'});save();closeModal();render();Snd.chime();toast('쿠폰을 썼어요!');});}
/* 퀴즈 힌트권: 틀린 보기 두 개(보기가 셋이면 한 개)를 지운다 */
function gcHintBtn(z){var n=gcHas(z.id,'ht');return n&&z.sel===null&&z.hid!==z.i?'<button data-a="gchint">💡 힌트 '+n+'장</button>':'';}
function gcHint(){var z=quiz,q=z&&z.qs[z.i],g;if(!q||z.sel!==null||z.hid===z.i)return;g=gcK(z.id);if(!g.inv.ht)return;g.inv.ht--;z.hid=z.i;z.hx=shuf(q.o.map(function(o,i){return i;}).filter(function(i){return q.o[i]!==q.a;})).slice(0,q.o.length>3?2:1);save();render();Snd.chime('ok');}
function gcOut(z,i){return z.hid===z.i&&z.sel===null&&z.hx.indexOf(i)>=0;}
/* 부모님 설정 */
function gcSet(){return'<h3>별 뽑기</h3><div class="fr"><label class="tg"><input type="checkbox" data-c="gc:on"'+(S.gc.on?' checked':'')+'> 켜기</label>하루 '+sel('gc:max',[[1,'1번'],[2,'2번'],[3,'3번']],gcMax())+'</div><div class="fr">부모님 쿠폰 <input data-c="gc:cp" maxlength="20" value="'+esc(S.gc.cp)+'"></div><p class="hint">한 번에 별 '+GCOST+'개를 써요. 쿠폰은 비밀번호를 눌러야 쓸 수 있어요.</p>';}
