/* 화상영어: 만들어 낸 얼굴의 선생님(에이미) 영상과 미리 써 둔 대화로 영어 말하기를 한다. 살아 있는 AI가 답하는 것이 아니라 tutor_data.js의 갈래에서 고른다.
   얼굴 tk/amy.bin: 영상 낱장 묶음 + 줄마다 목소리에 입 모양을 맞춰 고른 장면 차례(초당 24장). 앞 4바이트 머리말 길이, 머리말 {n 낱장 크기, idle 듣는 장면, l{줄 열쇠: 차례}}, 낱장 webp. 목소리 vo/tk.mp3와 TKV{열쇠:[시작,길이]}. 아이 말은 기기의 말 알아듣기로 글로 바꾸고 저장하지 않는다. log의 tk: 하루 한 번 별 5개 */
var TK=null,TKN=5,TKM=12,tkKo=true;
function tkRec(){var C=window.SpeechRecognition||window.webkitSpeechRecognition;if(window.Native&&Native.listen&&Native.version&&Native.version()>=11)return'app';return C?'web':'';}
function tkOpen(){if(solo()||S.kids.length<2){tkStart((solo()?role:S.kids[0].id));return;}modal('<h2>누가 할까요?</h2><p>AI 선생님 에이미와 영어로 음식 이야기를 해요. 5분쯤 걸려요.</p><div class="fr">'+S.kids.map(function(k){return'<button class="big tkw k'+k.id+'" data-a="tkgo" data-x="'+k.id+'">'+esc(k.name)+'</button>';}).join('')+'</div><button class="big ghost" data-a="mx">닫기</button>');}
function tkStart(id){closeModal();tkStop(1);hush();var e=document.createElement('div');e.id='tk';e.className='on';
 e.innerHTML='<div class="tkv"><canvas width="848" height="480"></canvas></div><div class="tkt"><b>에이미</b><span>AI 선생님</span></div><div class="tkme"><video muted playsinline autoplay></video><i></i></div><div class="tkb"><p class="en"></p><p class="ko"></p><div class="tkc"></div><div class="tkf"><button data-a="tkmic" class="tkm"><span>듣고 있어요</span></button><button data-a="tkre">다시 듣기</button><button data-a="tkko">한국어 '+(tkKo?'끄기':'보기')+'</button><button data-a="tkend" class="x">끝내기</button></div></div>';
 document.body.appendChild(e);var t=TK={id:id,e:e,n:0,food:{},g:[],last:'',tok:0,slow:/유치원|초[123]$/.test(kid(id).grade)?.88:1,rec:tkRec()};
 e.querySelector('.ko').textContent='에이미 선생님에게 연결하고 있어요';tkV();
 t.iv=setInterval(function(){lastTouch=Date.now();if(cur||window.CS||!e.isConnected)tkStop();},1000);
 if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:320}}}).then(function(s){if(TK!==t){s.getTracks().forEach(function(x){x.stop();});return;}t.s=s;var v=e.querySelector('.tkme video');v.srcObject=s;e.classList.add('cam');},function(){});
 tkRun(t).catch(function(x){if(x!=='stop')console.error(x);});}
function tkStop(){var t=TK;if(!t)return;TK=null;clearInterval(t.iv);if(t.F){for(var k in t.F.c)if(t.F.c[k].m)t.F.c[k].m.close();t.F.c={};}if(t.au){t.au.onended=null;t.au.pause();}tkEar(t);if(t.s)t.s.getTracks().forEach(function(x){x.stop();});t.e.remove();lastTouch=Date.now();}
/* 얼굴 그리기. tkV(줄)=그 줄을 말한다(t.au의 시각을 따라간다), tkV()=듣는다. 장면이 건너뛰는 곳은 넉 장에 걸쳐 섞는다 */
var tkP=null;
function tkFace(){if(!tkP)tkP=fetch('tk/amy.bin').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();}).then(function(b){var h=new DataView(b).getUint32(0,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,h))),o=4+h;j.o=j.n.map(function(n){var x=o;o+=n;return x;});j.b=b;j.c={};return j;}).catch(function(){tkP=null;return null;});return tkP;}
function tkBmp(F,i){var c=F.c[i];if(!c){c=F.c[i]={t:0};createImageBitmap(new Blob([F.b.slice(F.o[i],F.o[i]+F.n[i])],{type:'image/webp'})).then(function(m){if(F.c[i]===c)c.m=m;else m.close();},function(){});}c.t=performance.now();return c.m;}
function tkV(l){var t=TK;if(!t)return;var F=t.F,p=l&&F&&F.l[voKey(l)];if(l&&F&&!p)p=F.l[Object.keys(F.l)[7]];t.v=p?{p:tkSeq(p),t0:performance.now()}:null;}
function tkSeq(b){if(typeof b!=='string')return b;var s=atob(b),a=[],i;for(i=0;i<s.length;i+=2)a.push(s.charCodeAt(i)|s.charCodeAt(i+1)<<8);return a;}
function tkDraw(t){var cv=t.e.querySelector('.tkv canvas'),x=cv.getContext('2d'),old=document.createElement('canvas'),ox=old.getContext('2d'),F=t.F,at=-9,mix=9,li=0,dir=1,lt=0;old.width=cv.width;old.height=cv.height;
 (function f(now){if(TK!==t)return;requestAnimationFrame(f);var v=t.v,i,k;
  if(v){k=Math.floor((t.au?t.au.currentTime:(now-v.t0)/1000)*24);k=t.au?Math.min(k,v.p.length-1):k%v.p.length;if(k===v.k&&mix>3)return;for(i=1;i<9;i++)if(k+i<v.p.length)tkBmp(F,v.p[k+i]);i=v.p[k];if(k===v.k&&now-lt<38)return;v.k=k;}
  else{if(now-lt<41)return;li+=dir;if(li>=F.idle.length-1||li<=0)dir=-dir;li=Math.max(0,Math.min(F.idle.length-1,li));for(k=1;k<6;k++)tkBmp(F,F.idle[Math.max(0,Math.min(F.idle.length-1,li+k*dir))]);i=F.idle[li];}
  var m=tkBmp(F,i);if(!m)return;lt=now;
  if(at>=0&&Math.abs(i-at)>2){ox.globalAlpha=1;ox.drawImage(cv,0,0);mix=1;}at=i;
  if(mix<4){x.globalAlpha=1;x.drawImage(old,0,0);x.globalAlpha=mix/4;mix++;}else{x.globalAlpha=1;mix=9;}
  x.drawImage(m,0,0,cv.width,cv.height);x.globalAlpha=1;
  for(k in F.c)if(now-F.c[k].t>900){if(F.c[k].m)F.c[k].m.close();delete F.c[k];}
 })(performance.now());}
function tkWait(t,ms){return new Promise(function(y,n){setTimeout(function(){TK===t?y():n('stop');},ms);});}
function tkPick(L,t,k){t.used=t.used||{};var u=t.used[k]=t.used[k]||[];if(u.length>=L.length)u.length=0;var c=L.filter(function(x){return u.indexOf(x)<0;}),x=c[Math.floor(Math.random()*c.length)];u.push(x);return x;}
function tkSay(t,line){var a=line.split('|');t.last=line;t.e.querySelector('.en').textContent=a[0];var k=t.e.querySelector('.ko');k.textContent=a[1]||'';k.hidden=!tkKo;t.e.classList.remove('lis');
 return voGet(a[0]).then(function(b){return new Promise(function(y,n){if(TK!==t){n('stop');return;}var done=function(){tkV();if(TK===t)y();else n('stop');};
  if(!b){tkV(a[0]);say(a[0],done,{l:'en'});return;}
  var u=URL.createObjectURL(b),au=t.au=new Audio(u);au.playbackRate=t.slow;au.onplaying=function(){tkV(a[0]);};var end=function(){if(t.au!==au)return;t.au=null;URL.revokeObjectURL(u);done();};au.onended=end;au.onerror=end;var p=au.play();if(p)p.catch(end);});}).then(function(){return tkWait(t,220);});}
/* 아이 말 듣기: {x: 알아들은 말들, tap: 눌러서 답함} 또는 null(조용함) */
function tkEar(t){t.tok++;if(t.r){var r=t.r;t.r=null;try{r==='app'?Native.listenStop():r.abort();}catch(e){}}if(t.done)t.done=null;}
function tkHear(t,chips){t.e.querySelector('.tkc').innerHTML=(chips||'').split('~').filter(Boolean).map(function(c){return'<button data-a="tktap">'+esc(c)+'</button>';}).join('');t.e.classList.add('lis');tkV();
 return new Promise(function(y,n){tkEar(t);var tok=t.tok,b=t.e.querySelector('.tkm'),sp=b.querySelector('span'),tm;
  function fin(v){if(tok!==t.tok&&TK===t&&t.done!==fin)return;clearTimeout(tm);t.done=null;tkEar(t);t.e.classList.remove('lis','ear');if(TK!==t)n('stop');else y(v);}
  t.done=fin;t.go=function(){if(t.done!==fin||t.r)return;clearTimeout(tm);
   if(!t.rec||t.nomic){sp.textContent='보기를 눌러 답해요';tm=setTimeout(function(){fin(null);},45000);return;}
   sp.textContent='듣고 있어요';t.e.classList.add('ear');var got='',err='';
   function res(L,f){got=L.join(' / ');t.e.querySelector('.tkc').setAttribute('data-h',L[0]);sp.textContent=L[0].slice(0,40);if(f)setTimeout(function(){fin({x:got.toLowerCase(),s:L[0]});},150);}
   function off(){if(t.done!==fin)return;t.r=null;t.e.classList.remove('ear');if(got){fin({x:got.toLowerCase(),s:got.split(' / ')[0]});return;}if(/not-allowed|service|audio-capture|language/.test(err)){t.nomic=1;sp.textContent='보기를 눌러 답해요';tm=setTimeout(function(){fin(null);},45000);return;}fin(null);}
   if(t.rec==='app'){t.r='app';window.onHeard=function(j,f){try{res(JSON.parse(j),f);}catch(e){}};window.onHearEnd=function(e){err=e||'';off();};Native.listen('en-US');}
   else{var C=window.SpeechRecognition||window.webkitSpeechRecognition,r=t.r=new C();r.lang='en-US';r.interimResults=true;r.maxAlternatives=5;r.continuous=false;
    r.onresult=function(e){if(t.r!==r)return;var q=e.results[e.results.length-1],L=[];for(var i=0;i<q.length;i++)L.push(q[i].transcript.trim());if(L[0])res(L,q.isFinal);};r.onerror=function(e){err=e.error||'';};r.onend=function(){if(t.r===r)off();};try{r.start();}catch(e){err='service';off();}}
   tm=setTimeout(function(){if(got)fin({x:got.toLowerCase(),s:got.split(' / ')[0]});else fin(null);},15000);};t.go();});}
var TKQ=[[/kill|\bdie\b|hits? me|hurts? me|scared of|suicide/,'help'],[/shut up|stupid|idiot|\bfuck|\bshit|hate you/,'bad'],[/are you (a |an )?(real|robot|human|person|ai|computer|alive)/,'qReal'],[/how old/,'qAge'],[/where (are|do|is) you/,'qFrom'],[/(what|who).{0,8}(your name|are you)/,'qName'],[/(what|how) about you|and you\b|your favou?rite/,'you'],[/do you (like|eat|love|want)|can you eat/,'qLike'],[/how are you/,'qHow'],[/i love you|you('re| are) (so |very )?(pretty|nice|beautiful|cute|good|kind)/,'qLove'],[/\bha ?ha\b|poo|fart/,'qFunny'],[/thank/,'qThanks']];
/* 짧은 낱말(세 글자까지)은 낱말 전체가 같아야 한다 */
function tkRe(re){return new RegExp('\\b(?:'+re.split('|').map(function(w){return w.length<4?w+'(?![a-z])':w;}).join('|')+')','i');}
function tkHas(re,x){return tkRe(re).test(x);}
function tkFood(x){var best='',k,m;for(k in TKF){m=tkRe(TKF[k][0]).exec(x);if(m&&(!best||m[0].length>best[1].length))best=[k,m[0]];}return best?best[0]:'';}
/* 묻고 답 듣기. 되묻기, 모르겠다, 선생님에게 묻기를 여기서 받는다 */
function tkAsk(t,q,chips){var miss=0;return tkSay(t,q).then(function lis(){return tkHear(t,chips).then(function(r){
  if(!r){miss++;if(miss>2)return null;if(miss===1&&!t.nomic)return tkSay(t,tkPick(TKS.nohear,t,'nh')).then(lis);return tkSay(t,tkPick(TKS.dk,t,'dk')).then(lis);}
  var x=r.x;t.said=(t.said||0)+1;
  if(!r.tap){if(/^((again|pardon|sorry|repeat|one more time|say (it|that) again)\b[^/]{0,12}|what)\s*(\/|$)/.test(x)&&!tkFood(x))return tkSay(t,q).then(lis);
   if(/don'?t know|no idea|not sure|\bhelp\b|korean|^(um+|uh+|hmm+)$/.test(x)&&miss<3){miss++;return tkSay(t,tkPick(TKS.dk,t,'dk')).then(lis);}
   for(var i=0;i<TKQ.length;i++)if(TKQ[i][0].test(x)){var k=TKQ[i][1];if(k==='you')k=/how are/i.test(q)?'qHow':'qFood';
    if(k==='qHow'&&/how are you today/i.test(q)===false&&0)break;
    if(k==='help')return tkSay(t,TKS.help[0]).then(function(){throw'end';});
    if((k==='qThanks'||k==='qFunny'||k==='qLove'||k==='you'||k==='qFood'||k==='qHow')&&x.split(' / ')[0].split(' ').length>4)return tkSay(t,TKS[k][0]).then(function(){return r;});
    return tkSay(t,TKS[k][0],k==='qFunny'||k==='qLove'?'happy':0).then(function(){return tkSay(t,q);}).then(lis);}}
  return r;});}).then(function(r){t.n++;return r;});}
function tkGood(t,r){if(!r||r.tap||Math.random()>.45||t.n<3)return Promise.resolve();return tkSay(t,tkPick(TKS.good,t,'good'),'happy');}
function tkRound(t){return tkAsk(t,t.fq?tkPick(TKS.again1,t,'ag'):TKS.start[0],TKALT.food).then(function(r){t.fq=1;var k=r?tkFood(r.x):'';
  if(!r)return tkSay(t,tkPick(TKS.move,t,'mv'));
  if(k&&t.food[k])return tkSay(t,TKS.same[0]);
  if(!k)return tkAsk(t,TKS.foodNew[0],TKALT.foodNew).then(function(){return tkSay(t,TKS.foodNewR[0]);});
  t.food[k]=1;var f=TKF[k];return tkSay(t,f[1],'happy').then(function(){return tkAsk(t,f[2],f[7]);}).then(function(a){if(!a)return tkSay(t,tkPick(TKS.move,t,'mv'));var A=tkHas(f[3],a.x),B=tkHas(f[5],a.x);if(/\b(no|not|don'?t|can'?t)\b/.test(a.x)&&/\bnot?\b/.test(f[5]))A=false;return tkSay(t,A?f[4]:B?f[6]:tkPick(TKS.move,t,'mv')).then(function(){return tkGood(t,a);});});});}
function tkGen(t){var L=TKG.filter(function(g){return t.g.indexOf(g)<0;}),g=L[Math.floor(Math.random()*L.length)];t.g.push(g);return tkAsk(t,g[0],g[3]).then(function(a){if(!a)return tkSay(t,tkPick(TKS.move,t,'mv'));for(var i=0;i<g[1].length;i++)if(tkHas(g[1][i][0],a.x))return tkSay(t,g[1][i][1]);return tkSay(t,g[2]).then(function(){return tkGood(t,a);});});}
function tkRun(t){return Promise.all([voGet(TKS.hello[0].split('|')[0]),tkFace()]).then(function(r){if(TK!==t)throw'stop';t.F=r[1];if(t.F)tkDraw(t);return tkWait(t,900);}).then(function(){return tkSay(t,TKS.hello[0],'bye');}).then(function(){return tkAsk(t,TKS.name[0],TKALT.name);}).then(function(){return tkSay(t,tkPick(TKS.nameR,t,'nm'));}).then(function(){return tkAsk(t,TKS.how[0],TKALT.how);})
 .then(function(r){var x=r?r.x:'';return tkSay(t,TKS[/sad|angry|sick|bad|terrible|not good|upset|cry/.test(x)?'howSad':/tired|sleepy/.test(x)?'howTired':/hungry/.test(x)?'howHungry':/good|great|happy|fine|excellent|nice|wonderful/.test(x)?'howGood':'howOk'][0]);})
 .then(function rd(){return tkRound(t).then(function(){return t.n<TKM?tkGen(t):0;}).then(function(){if(t.n>=TKM)return;if(!t.hf&&t.n>=6){t.hf=1;return tkSay(t,TKS.half[0]).then(rd);}return rd();});}).catch(function(x){if(x!=='end')throw x;})
 .then(function(){return tkSay(t,TKS.bye[0],'bye');}).then(function(){var id=t.id,ok=(t.said||0)>=4,n=t.said||0;tkStop();if(ok&&award(id,'tk',TKN,1)){Snd.chime('star');}
  modal('<h2>참 잘했어요!</h2><p>오늘 영어로 '+n+'번 대답했어요.'+(ok?' ★ '+TKN+'개를 받았어요. (하루 한 번)':'')+'</p><button class="big" data-a="tkgo" data-x="'+id+'">한 번 더</button> <button class="big ghost" data-a="mx">닫기</button>');render();});}
CACT.tk=function(){tkOpen();};CACT.tkgo=function(x){tkStart(x);};CACT.tkend=function(){tkStop();render();};CACT.tkko=function(x,k,b){tkKo=!tkKo;if(TK){TK.e.querySelector('.ko').hidden=!tkKo;TK.e.querySelector('[data-a=tkko]').textContent='한국어 '+(tkKo?'끄기':'보기');}};
CACT.tkmic=function(){if(TK&&TK.done){TK.nomic=0;TK.go();}};CACT.tkre=function(){var t=TK;if(!t||!t.done||t.au)return;var f=t.done,ch=t.last;/* 듣는 중에만: 마이크를 잠깐 끄고 한 번 더 들려준다 */if(t.r){var r=t.r;t.r=null;try{r==='app'?Native.listenStop():r.abort();}catch(e){}}voGet(ch.split('|')[0]).then(function(b){if(!b||TK!==t||t.done!==f)return;var au=t.au=new Audio(URL.createObjectURL(b));au.playbackRate=t.slow*.9;au.onplaying=function(){tkV(ch.split('|')[0]);};au.onended=function(){t.au=null;tkV();if(t.done===f)t.go();};au.play();});};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-a=tktap]');if(b&&TK&&TK.done&&!TK.au){var s=b.textContent;TK.done({x:s.toLowerCase(),s:s,tap:1});}});
CACT.tktap=function(){};
