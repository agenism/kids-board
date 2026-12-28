'use strict';
/* ---------- 기본값 ---------- */
var KINDS={eng:['영어','#8B3FD9',1],math:['수학','#1677D2',1],nonsul:['논술','#2B8A3E',1],swim:['수영','#B86E00',1],rope:['줄넘기','#D9480F',1],music:['음악','#A61E56',1],art:['미술','#9A5B00',1],tkd:['태권도·체육','#0A6070',1],code:['코딩','#3B4CC0',1],ac:['다른 학원','#6B4A8A',1],school:['학교','#4A5568',0],hw:['숙제','#5F3DC4',0],meal:['식사','#C2410C',0],quiz:['퀴즈','#0B7285',0],life:['생활','#5C677D',0]};
function it(t,e,n,k,al){return{t:t,e:e||'',n:n,k:k,al:al||0};}
function plan(ac,x){ // 공통 일과 + 학원 + 추가
 var a=[];
 a.push(it('07:30','','기상','life'),it('07:50','08:15','아침 식사','meal'),it('08:20','13:30','학교','school'));
 return a.concat(ac,x).sort(function(p,q){return p.t<q.t?-1:1;});
}
function rest(ac,x){return [it('08:30','','아침 식사','meal')].concat(ac,x).sort(function(p,q){return p.t<q.t?-1:1;});}
function isGk(k){return k.bank==='gk';}
function sched(b){var w={},d;if(b==='gk'){for(d=0;d<7;d++){var y=[it('16:00','17:00','바깥 놀이','life'),it('18:00','18:40','저녁 식사','meal'),it('19:20','19:30','퀴즈','quiz'),it('19:40','20:00','그림책 읽기','life'),it('20:30','','잠자리','life')];w[d]=(d&&d<6?[it('07:40','','기상','life'),it('08:00','08:30','아침 식사','meal'),it('09:00','15:00','유치원','school')]:[it('08:30','','아침 식사','meal')]).concat(y);}return w;}
 for(d=0;d<7;d++){var x=[it('16:30','17:30','숙제','hw'),it('18:30','19:10','저녁 식사','meal'),it('20:00','20:20','퀴즈','quiz'),it('21:30','','잠자리','life')];w[d]=d&&d<6?plan([],x):rest([],x);}return w;}
function mkKid(id,name,grade,f){return{id:id,name:name,grade:grade,f:f,bank:bankOf(grade),week:sched(bankOf(grade)),ck:bankOf(grade)==='gk'?{am:['세수하고 양치','아침 먹기','옷 입기','가방 메기'],pm:['손 씻기','간식 먹기','장난감 정리'],ev:['치카치카','그림책 읽기','내일 입을 옷 고르기','잘 자 인사하기']}:{am:['이불 정리','세수하고 양치','아침 먹기','옷 갈아입기','가방 확인'],pm:['손 씻기','알림장 확인','간식 먹기','놀고 정리하기'],ev:['숙제 마무리','책 20분 읽기','내일 가방 싸기','씻고 양치','책상 정리']}};}
function bankOf(g){g=String(g);return g.indexOf('유치원')===0?'gk':g==='초1'||g==='초2'?'g1':g==='초5'||g==='초6'?'g6':'g3';}
function defaults(){
 return{v:1,pin:'0000',kids:[mkKid('w','첫째','초6','b'),mkKid('i','둘째','초3','g')],
  wake:{on:true,t:'07:30',wt:'08:30',days:[1,2,3,4,5],kid:'w',both:false,song:'random'},voice:'aunt',
  meal:{on:true,times:['18:30','18:30','18:30','18:30','18:30','18:30','18:30']},
  events:{},off:{},vac:false,hw:{w:[],i:[]},log:{},stars:{w:0,i:0},total:{w:0,i:0},seen:{w:{},i:{}},wrong:{w:[],i:[]},
  rewards:[{n:'먹고 싶은 간식 고르기',c:100},{n:'저녁 메뉴 정하기',c:200},{n:'게임 시간 30분 추가',c:400},{n:'주말 나들이 장소 정하기',c:700},{n:'갖고 싶은 선물 고르기',c:1500}],
  got:[],wish:{w:null,i:null},eng:{on:true,times:['08:35','07:55','07:55','07:55','07:55','07:55','08:35']},rot:{on:true,m:{today:1,week:10,month:20,quiz:1}},wx:null,wxp:'',area:'',schs:{},mine:{at:'',L:[],auto:false},evs:{},fired:{},story:{},cast:'',vol:85,night:{on:true,a:'22:00',b:'07:00'},call:{auto:false},bed:{on:false,a:'22:00',b:'07:00'}};
}
function clone(o){return JSON.parse(JSON.stringify(o));}
var HOL={'2026-12-25':'성탄절','2027-01-01':'새해 첫날','2027-02-06':'설날 연휴','2027-02-07':'설날','2027-02-08':'설날 연휴','2027-02-09':'대체공휴일','2027-03-01':'삼일절','2027-05-01':'노동절','2027-05-03':'대체공휴일','2027-05-05':'어린이날','2027-05-13':'부처님 오신 날','2027-06-06':'현충일','2027-07-17':'제헌절','2027-07-19':'대체공휴일','2027-08-15':'광복절','2027-08-16':'대체공휴일','2027-09-14':'추석 연휴','2027-09-15':'추석','2027-09-16':'추석 연휴','2027-10-03':'개천절','2027-10-04':'대체공휴일','2027-10-09':'한글날','2027-10-11':'대체공휴일','2027-12-25':'성탄절','2027-12-27':'대체공휴일'};
var VOICE={aunt:{n:'이모 (자연스러운 목소리)',p:1,r:1,hi:''},kong:{n:'콩콩이',p:1.5,r:1.05,hi:'콩콩! '},robo:{n:'로보삐',p:0.55,r:0.95,hi:'삐비빅! '},star:{n:'별님',p:1.1,r:0.95,hi:'반짝반짝, '}};
var SUBJ={math:'수학',kor:'국어',eng:'영어',soc:'사회',sci:'과학',com:'상식',non:'넌센스',han:'한자',his:'역사',eco:'경제'},CORE=['math','kor','eng','soc','sci'],PLUS=['com','non','han','his','eco'];
var DOW=['일','월','화','수','목','금','토'];

/* ---------- 저장, 시간, 도구 ---------- */
var N=window.Native||null, OFF=0;
(function(){var m=/[?&]now=([^&]+)/.exec(location.search);if(m)OFF=new Date(decodeURIComponent(m[1])).getTime()-Date.now();})();
function now(){return new Date(Date.now()+OFF);}
function p2(n){return(n<10?'0':'')+n;}
function ds(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
function addD(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);}
function at(d,t){var a=t.split(':');return new Date(d.getFullYear(),d.getMonth(),d.getDate(),+a[0],+a[1]).getTime();}
function hm(d){return p2(d.getHours())+':'+p2(d.getMinutes());}
function kt(t){if(!t)return'';var a=t.split(':'),h=+a[0],m=+a[1];return(h%12||12)+':'+p2(m);}
function ktv(t){var a=t.split(':'),h=+a[0],m=+a[1];return(h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(m?' '+m+'분':'');}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function jong(s){var c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172&&c%28>0;}
function call(n){return n+(jong(n)?'아':'야');}
function $(s,r){return(r||document).querySelector(s);}
var S;
/* 저장: 이 기기의 브라우저 안에만 둔다 */
var LOCAL={fired:1,cast:1,vol:1},DB=null,known={},pend={},busy={},role='';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function save(){if(DEMO)return;if(FAM)setTimeout(FAM.out,0);ls('kb-fired',JSON.stringify(S.fired));try{localStorage.setItem('kb-data',JSON.stringify(S));}catch(e){toast('이 기기에 저장하지 못했어요');}}
function load(){try{var o=JSON.parse(localStorage.getItem('kb-data'));return o?merge(o):false;}catch(e){return false;}}
/* 모르는 항목은 버리고, 형식이 맞는 것만 받는다 */
function clean(v){return typeof v==='string'?v.replace(/[<>"]/g,'').slice(0,400):Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.keys(v).reduce(function(o,k){if(k!=='__proto__')o[clean(k)]=clean(v[k]);return o;},{}):v;}
function merge(o){o=clean(o);if(!o||!Array.isArray(o.kids)||!o.kids.length||o.kids.length>2||!o.kids.every(function(k,i){return k&&k.id===(i?'i':'w')&&k.name&&k.week&&k.ck;}))return false;var d=defaults();for(var k in d)if(o[k]!==undefined&&o[k]!==null&&typeof o[k]===(d[k]===null?typeof o[k]:typeof d[k])&&Array.isArray(o[k])===Array.isArray(d[k]))d[k]=o[k];d.kids.forEach(function(q){q.bank=bankOf(q.grade);});S=d;return true;}
function refresh(){var a=document.activeElement;if(!role||cur||edP||quiz||$('#modal').className||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))return;render();}
function kid(id){return S.kids[1]&&S.kids[1].id===id?S.kids[1]:S.kids[0];}
function oneV(){return kidsV().length<2;}
function solo(){return role==='w'||role==='i';}
function kidsV(){return solo()?[kid(role)]:S.kids;}
function isAc(x){return KINDS[x.k]&&KINDS[x.k][2];}
function offFor(id,d){var o=S.off[ds(d)];return!!(o&&o[id]);}
function items(k,d){var h=HOL[ds(d)],o=offFor(k.id,d);return(k.week[d.getDay()]||[]).filter(function(x){
 if(isAc(x)&&(h||o))return false;if(x.k==='school'&&(h||S.vac||(window.SCH&&schOff(ds(d),k.id))))return false;if(h&&x.n==='기상')return false;return true;});}

/* ---------- 별 ---------- */
function dayLog(id,d){d=d||ds(now());if(!S.log[d])S.log[d]={};if(!S.log[d][id])S.log[d][id]={};return S.log[d][id];}
/* 체크 한 칸의 별: 숙제 2개, 책 읽기 2배(2개), 나머지 1개 */
function ckStar(x){return x.charAt(0)==='h'||/책.*읽|독서/.test(x)?2:1;}
function award(id,key,n,quiet){var l=dayLog(id);if(l[key]!==undefined)return false;l[key]=n;S.stars[id]+=n;S.total[id]+=n;save();if(n&&!quiet){Snd.chime('star');toast('★ +'+n);}return true;}
function revoke(id,key){var l=dayLog(id);if(l[key]===undefined)return;S.stars[id]=Math.max(0,S.stars[id]-l[key]);S.total[id]=Math.max(0,S.total[id]-l[key]);delete l[key];save();}
function prune(){var lim=ds(addD(now(),-60));for(var d in S.log)if(d<lim)delete S.log[d];var t=now().getTime()-3*864e5;for(var k in S.fired)if(S.fired[k]<t)delete S.fired[k];}
var tt;function toast(m,ms){var e=$('#toast');e.textContent=m;e.className='on';clearTimeout(tt);tt=setTimeout(function(){e.className='';},ms||1900);}

/* ---------- 목소리 ---------- */
var TTS=null,talkN=0,talking=false,curAu=null,sayCb={},sayId=0,sayT={};
function say(text,cb,opt){opt=opt||{};var id=++sayId,v=VOICE[S.voice]||VOICE.aunt,p=opt.calm?1.05:v.p,r=opt.calm?0.92:v.r;
 var fin=function(){if(sayCb[id]){clearTimeout(sayT[id]);delete sayCb[id];Snd.duck(false);if(cb)cb();}};
 sayCb[id]=fin;sayT[id]=setTimeout(fin,8000+text.length*260);Snd.duck(true);
 if(N&&S.cast&&!opt.local)N.castSpeak(text,p,r,id);
 else if(v===VOICE.aunt){var P=opt.p&&voLine(opt.p),dev=function(){if(!sayCb[id])return;if(P)voSeq(voHas(P.join(' '))?[P.join(' ')]:P,fin);else one(text,'ko',1,fin);};if(!opt.f)dev();
  else{var au=curAu=new Audio('voice/a'+p2(opt.f)+'.mp3'),bad=function(){if(curAu===au){curAu=null;dev();}};au.onended=function(){if(curAu===au)curAu=null;fin();};au.onerror=bad;var pl=au.play();if(pl)pl.catch(bad);}}
 else{var on=false,alt=function(){if(on||!sayCb[id])return;on=true;if(window.speechSynthesis)speechSynthesis.cancel();if(TTS&&!document.fullscreenElement)TTS.speak(text,{language:'ko',rate:r}).then(fin,fin);else fin();};
  if(window.speechSynthesis){var u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';u.pitch=Math.min(2,p);u.rate=r;u.onstart=function(){on=true;};u.onend=function(){if(on)fin();};window._u=u;speechSynthesis.speak(u);setTimeout(alt,3000);}else alt();}
}
window.onSpoken=function(id){if(sayCb[id])sayCb[id]();};

function one(t,l,r,cb){var done=false,f=function(){if(!done){done=true;clearTimeout(w);cb();}},w=setTimeout(f,9000+t.length*300);
 function dev(){if(done)return;if(!window.speechSynthesis){f();return;}var u=new SpeechSynthesisUtterance(t);u.lang=l==='en'?'en-US':'ko-KR';u.rate=r||0.95;u.onend=f;u.onerror=f;window._u=u;speechSynthesis.speak(u);}
 /* 녹음한 목소리가 먼저. 없을 때만 기기 목소리. 클로드 목소리는 멈춤 버튼을 띄우려고 전체 화면을 풀어 버려서 전체 화면이 아닐 때만 */
 voPlay(t,r,f,function(){if(done)return;if(TTS&&!document.fullscreenElement)TTS.speak(t,{language:l,rate:r||1}).then(f,function(e){var c=e&&e.code||'';if(/stop|replac|cancel/i.test(c))return;if(c==='not_granted'){f();return;}dev();});else dev();});}
function talk(L,cb,on){var id=++talkN,i=0;talking=true;(function nx(){if(id!==talkN)return;if(i>=L.length){talking=false;if(cb)cb();return;}var x=L[i++];if(typeof x==='number'){setTimeout(nx,x);return;}if(on)on(x);one(x.t,x.l||'ko',x.r,nx);})();}
function hush(){talkN++;voN++;talking=false;if(curAu){curAu.onended=null;curAu.pause();curAu=null;}sayCb={};Snd.duck(false);if(N)N.stopSpeak();else{if(window.speechSynthesis)speechSynthesis.cancel();if(TTS)try{TTS.stop();}catch(e){}}}

/* ---------- 알람 계산 ---------- */
function wakeT(d){return d.getDay()%6?S.wake.t:S.wake.wt||S.wake.t;}
/* 두 아이 차례로 깨우기: 첫 아이 알람이 끝나고 1분 뒤 다른 아이. 기다리는 동안 다른 알람은 미룬다 */
var w2=null;try{w2=JSON.parse(ls('kb-w2'));}catch(e){}
function setW2(v){w2=v;ls('kb-w2',JSON.stringify(v));}
function wakeNext(a){if(!a||a.type!=='wake'||a.second||!S.wake.both||S.kids.length<2)return;var o=S.kids[0].id===a.kid?S.kids[1].id:S.kids[0].id;
 if(a.key==='t'){if(!a.stop)setTimeout(function(){if(!cur)ring({type:'wake',kid:o,key:'t',second:true});},10000);}else setW2({kid:o,ts:now().getTime()+6e4});}
function alarmsFor(d){var out=[],day=ds(d),h=HOL[day];
 if(S.wake.on&&S.wake.days.indexOf(d.getDay())>=0&&!h){var wt=wakeT(d);out.push({key:day+'|wake|'+wt,ts:at(d,wt),type:'wake',kid:S.wake.kid});}
 S.kids.forEach(function(k){items(k,d).forEach(function(x){if(x.al>0)out.push({key:day+'|'+k.id+'|'+x.t+x.n,ts:at(d,x.t)-x.al*6e4,start:at(d,x.t),type:'go',kid:k.id,x:x});});});
 if(S.meal.on)out.push({key:day+'|meal|'+S.meal.times[d.getDay()],ts:at(d,S.meal.times[d.getDay()]),type:'meal'});
 if(S.eng.on){var et=S.eng.times[h?0:d.getDay()];out.push({key:day+'|eng|'+et,ts:at(d,et),type:'eng'});}
 return out.sort(function(a,b){return a.ts-b.ts;});}
function sync(){if(!N)return;if(role!=='board'){N.setAlarms('[]');return;}var a=[],n=now();for(var i=0;i<14;i++)alarmsFor(addD(n,i)).forEach(function(x){if(x.ts>n.getTime())a.push(x.ts);});N.setAlarms(JSON.stringify(a));}
var cur=null;
function check(){if(cur||role!=='board')return;var n=now().getTime();if(w2){if(n<w2.ts&&w2.ts-n<=6e4)return;var q=w2;setW2(null);if(n>=q.ts&&n-q.ts<30*6e4){ring({type:'wake',kid:q.kid,key:'2',second:true});return;}}var L=alarmsFor(now());for(var i=0;i<L.length;i++){var a=L[i];
  if(a.ts<=n&&!S.fired[a.key]){var lim=a.type==='wake'?30*6e4:a.type==='go'?a.start-a.ts:20*6e4;S.fired[a.key]=n;save();if(n-a.ts<lim){ring(a);return;}}}}

/* ---------- 알람 화면 ---------- */
function ring(a){if(window.G)gStop();var ge=$('#game');if(ge)ge.className='';cur=a;cur.t0=Date.now();quiz=null;nightWake=Date.now();$('#night').className='';closeModal();hush();if(N){N.setVolume(S.vol);N.brightness(1);}
 if(a.type==='wake')ringWake(a);else if(a.type==='go')ringGo(a);else if(a.type==='eng')ringEng(a);else ringMeal(a);}
function endAlarm(){wakeNext(cur);Snd.stop();if(N)N.stopMusic();hush();cur=null;var e=$('#alarm');e.className='';e.innerHTML='';render();sync();}
function songStart(){var s=S.wake.song;if(s==='file'&&N&&N.musicName()){N.playMusic();return;}if(s==='random'||!SONGS[s]){var k=Object.keys(SONGS);s=k[now().getDate()%k.length];}Snd.play(s);}
var NEED=8;
function ringWake(a){var k=kid(a.kid),e=$('#alarm');a.left=NEED;e.className='on wake';
 e.innerHTML='<div class="sun">'+SUN+'</div><div class="wtxt"><div class="wt">'+kt(hm(now()))+'</div><h1>'+esc(call(k.name))+', 일어날 시간!</h1><p id="wleft"></p></div><div id="sky"></div><button class="pbtn" data-a="wakeoff">부모님 끄기</button>';
 songStart();wakeCloud();
 var lines=[VOICE[S.voice].hi+call(k.name)+'! 아침 '+ktv(hm(now())).replace('오전 ','')+'이야. 일어나서 구름을 잡아 줘!',call(k.name)+'! 구름을 다 잡아야 노래가 멈춰. 어서 나와!','기지개 쭉 펴고, 하나, 둘, 셋! '+call(k.name)+' 일어나자!'];
 var i=0;(function loop(){if(cur!==a)return;if(Date.now()-a.t0>20*6e4){endAlarm();return;}if(N)N.musicDuck(true);var j=i++%3;say(lines[j],function(){if(N)N.musicDuck(false);setTimeout(loop,12000);},{p:[call(k.name),['아침이야. 일어나서 구름을 잡아 줘!','구름을 다 잡아야 노래가 멈춰. 어서 나와!','기지개 쭉 펴고, 하나, 둘, 셋! 일어나자!'][j]],f:((GOF[k.name]||{}).wk||[])[j]});})();}
function wakeCloud(){var s=$('#sky');if(!s||!cur)return;$('#wleft').textContent='구름 '+cur.left+'개를 잡으면 알람이 꺼져요';
 var x=6+Math.random()*76,y=4+Math.random()*56;s.innerHTML='<button class="cloud" data-a="cloud" style="left:'+x+'%;top:'+y+'%">'+CLOUD+'</button>';}
function wakeDone(){var id=cur.kid,k=kid(id),test=cur.key==="t";endAlarm();if(!test)award(id,"wake",3);seg[id]='am';render();Snd.chime();say('우와, 잘 일어났어! 별 세 개 줄게. '+call(k.name)+', 이불부터 정리해 볼까?',null,{f:4});}
/* 이름이 들어가는 말은 기기 목소리로 읽는다. 녹음은 a04 기상 칭찬, a16 별 받기 */
var GOF={};
function goF(k,x,m){var g=GOF[k.name]||{};return m===10?g[x.n]:m<10?g.go:0;}
function goLine(k,x,m){return call(k.name)+'. '+x.n+' 학원 가기 '+m+'분 전이야. 준비해서 나가자!';}
function goP(k,x,m){var t=x.n+' 학원 갈 시간이 다 돼 가.';return[call(k.name),voHas(t)?t:'학원 갈 시간이 다 돼 가.',m+'분 남았어.','준비해서 나가자!'];}
function ringGo(a){var k=kid(a.kid),e=$('#alarm');e.className='on go k'+k.id;
 e.innerHTML='<div class="gface">'+face(k.id)+'</div><div class="gtx"><div class="gn">'+esc(call(k.name))+'!</div><h1>'+esc(a.x.n)+' 갈 시간</h1><div class="gc"><b id="gcount"></b><span>'+kt(a.x.t)+' 시작</span></div><button class="big" data-a="goout">다녀오겠습니다!</button></div>';
 goCount();Snd.chime();var said=0;
 function speak(){if(cur!==a)return;var m=Math.max(1,Math.ceil((a.start-now().getTime())/6e4));Snd.chime();setTimeout(function(){if(cur===a)say(VOICE[S.voice].hi+goLine(k,a.x,m),null,{f:goF(k,a.x,m),p:goP(k,a.x,m)});},1100);}
 speak();a.iv=setInterval(function(){if(cur!==a){clearInterval(a.iv);return;}said++;if(said===4||said===16||said===30)speak();if(now().getTime()>=a.start)endAlarm();},10000);}
function goCount(){if(!cur||cur.type!=='go')return;var e=$('#gcount');if(!e)return;var s=Math.max(0,Math.round((cur.start-now().getTime())/1000));e.textContent=Math.floor(s/60)+':'+p2(s%60);}

/* ---------- 이야기 ---------- */
var ST=STORIES.trim().split('\n').map(function(l){var a=l.split('|');return{t:a[0],b:a[1],q:a[2],g:a[3]};});
function dayNo(d){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);}
var D0=dayNo(new Date(2026,11,25)),stEng=false;function nth(L,o){var i=(dayNo(now())-D0+(o||0))%L.length;return L[(i+L.length)%L.length];}
/* 무작위로 고르기: 최근에 나온 것은 빼고, 다 나오면 다시 처음부터. 기기에 기억한다 */
var RS={};try{RS=JSON.parse(ls('kb-rs'))||{};}catch(e){}
function rMark(k,ids){RS[k]=(RS[k]||[]).filter(function(x){return ids.indexOf(x)<0;}).concat(ids);ls('kb-rs',JSON.stringify(RS));}
function rPick(k,ids,n){var u=(RS[k]||[]).filter(function(x){return ids.indexOf(x)>=0;}),f;if(ids.length-u.length<n)u=RS[k]=u.slice(-Math.min(n,ids.length-n));f=ids.filter(function(x){return u.indexOf(x)<0;});return shuf(f).slice(0,n);}
var RH={st:[],en:[]},RP={st:0,en:0};
if(window.GAME&&/^[012]$/.test(ls('kb-gd')||''))gLv=+ls('kb-gd');
function rL(k){return k==='st'?ST:EN;}
function rGo(k,x){var h=RH[k],i=RP[k]+x;if(i<0)i=0;if(!h.length||i>=h.length){var t=rPick(k,rL(k).map(function(y){return y.t;}),1)[0];rMark(k,[t]);h.push(t);i=h.length-1;}RP[k]=i;}
function rCur(k){var L=rL(k),t=RH[k][RP[k]],i;for(i=0;i<L.length;i++)if(L[i].t===t)return L[i];rGo(k,RH[k].length);t=RH[k][RP[k]];for(i=0;i<L.length;i++)if(L[i].t===t)return L[i];return L[0];}
function story(){return rCur('st');}
function tell(s,cb){hush();var i=ST0.indexOf(s),L=[{t:s.b},600,{t:s.q}];if(i<0){talk(L,cb);return;}
 var au=curAu=new Audio('voice/s'+p2(i+1)+'.mp3'),bad=function(){if(curAu===au){curAu=null;talk(L,cb);}};talking=true;au.onended=function(){curAu=null;talking=false;if(cb)cb();};au.onerror=bad;var p=au.play();if(p)p.catch(bad);}
/* 아침 영어 */
function engRows(x){return'<div class="ens">'+x.r.map(function(y,i){return'<div data-i="'+i+'"><b>'+esc(y.e)+'</b><span>'+esc(y.k)+'</span></div>';}).join('')+'</div>';}
function engPlay(x,cb){hush();var L=[{t:mtAm()?'아침 영어 시간!':'영어 시간!'},{t:'오늘은 '+x.t+' 이야기야. 듣고 따라 해 봐.'},500];x.r.forEach(function(y,i){L.push({t:y.e,l:'en',i:i},400,{t:y.k,i:i},300,{t:y.e,l:'en',r:0.8,i:i},2800);});L.push({t:'좋아! 이번에는 이어서 들어 보자.'},400);x.r.forEach(function(y,i){L.push({t:y.e,l:'en',i:i},1800);});L.push({t:'참 잘했어! 오늘 한 번씩 꼭 써 봐.'});
 talk(L,cb,function(z){document.querySelectorAll('.ens div').forEach(function(d){d.className=d.getAttribute('data-i')===String(z.i)?'on':'';});});}
/* 영어 단어: 공부 → 테스트를 저절로 이어서. 하루 세 묶음, 아이마다 자기 학년 단어 */
var WD={},wd=null,WDS=3;Object.keys(window.WORDS||{}).forEach(function(g){WD[g]=WORDS[g].split(',').map(function(x){var a=x.trim().split(':');return{e:a[0],k:a[1]};});});
function wdLv(k){return k.bank;}
/* 한 묶음: 학년마다 [{g,k:아이들,w:새 단어(무작위),p:앞에서 배운 것 중 다시 볼 것}] */
var wdCur=null,wdKey='';
function wdSet(){var G=[],n,key=kidsV().map(function(k){return k.id+wdLv(k);}).join();if(wdCur&&wdKey===key)return wdCur;kidsV().forEach(function(k){var g=wdLv(k),f=G.filter(function(x){return x.g===g;})[0];if(!WD[g])return;if(f)f.k.push(k);else G.push({g:g,k:[k]});});G.reverse();n=G.length===1?10:G.length===2?5:4;
 G.forEach(function(x){var L=WD[x.g],by={},ids=L.map(function(w){by[w.e]=w;return w.e;}),u=(RS['w'+x.g]||[]).slice(-3*n);function get(e){return by[e];}x.p=shuf(u).slice(0,G.length===1?4:2).map(get).filter(Boolean);x.w=rPick('w'+x.g,ids,n).map(get);x.p=x.p.filter(function(w){return x.w.indexOf(w)<0;});});wdKey=key;return wdCur=G;}
function wdChip(x){return x.k.map(function(k){return'<i class="k'+k.id+'">'+esc(k.name)+'</i>';}).join('');}
function wdList(G){return'<div class="wl">'+G.map(function(x){return'<div class="wcm">'+wdChip(x)+x.w.map(function(w){return'<div><b>'+esc(w.e)+'</b><span>'+esc(w.k)+'</span></div>';}).join('')+'</div>';}).join('')+'</div>';}
function wdHtml(){var z=wd;if(!z)return wdList(wdSet());if(z.end)return'<div class="wh"><b>'+(z.s+1)+'번째 단어 끝!</b><span></span></div>'+wdList(z.G);
 return'<div class="wh"><b>'+(z.ts?'테스트':'공부')+' '+z.i+' / '+z.n+'</b><span>'+(z.sets>1?(z.s+1)+' / '+z.sets+' 묶음':'')+'</span></div><div class="wq'+(z.ts?' ts':'')+'"><div class="wnm">'+wdChip(z.x)+'</div><b class="'+(z.he?'':'hid')+'">'+(z.he?esc(z.w.e):'영어로?')+'</b><span class="'+(z.hk?'':'hid')+'">'+(z.hk?esc(z.w.k):'무슨 뜻?')+'</span><div class="wtm">'+(z.t?'<em style="animation-duration:'+z.t+'ms"></em>':'')+'</div></div>';}
function wdDraw(){var e=$('#wd');if(e)e.innerHTML=wdHtml();}
function wdPlay(sets,cb){hush();var s=0,id;function put(q){return function(){wd=q;wdDraw();};}
 function run(){var G=wdSet(),L=[{t:s?'다음 단어로 넘어갈게.':'영어 단어 시간! 잘 듣고 따라 해 봐.'},400],i=0,n=0,m=0;wdCur=null;G.forEach(function(x){rMark('w'+x.g,x.w.map(function(w){return w.e;}));n+=x.w.length;m+=x.w.length+x.p.length;});
  function mk(x,w,ts,he,hk,t){return{s:s,sets:sets,G:G,x:x,w:w,ts:ts,i:i,n:ts?m:n,he:he,hk:hk,t:t};}
  function call1(x,d){if(G.length>1&&x.k.length===1&&voHas(call(x.k[0].name)))L.push({t:call(x.k[0].name),d:d},300);}
  G.forEach(function(x){x.w.forEach(function(w,j){i++;var d=put(mk(x,w,0,1,1));if(!j)call1(x,d);L.push({t:w.e,l:'en',d:d},350,{t:w.k},350,{t:w.e,l:'en',r:.8},2200);});});
  i=0;var A=G.map(function(x){var q=shuf(x.w.concat(x.p)),h=Math.ceil(q.length/2);return[q.slice(0,h),q.slice(h)];});
  [0,1].forEach(function(b){L.push({t:b?'이번에는 뜻을 듣고 영어로 말해 봐.':'이제 테스트야. 영어를 듣고 뜻을 말해 봐.'},500);
   G.forEach(function(x,g){A[g][b].forEach(function(w,j){i++;var q=put(mk(x,w,1,!b,b,b?5200:4600)),a=put(mk(x,w,1,1,1));if(!j)call1(x,q);if(b)L.push({t:w.k,d:q},4500,{t:w.e,l:'en',d:a},500,{t:w.e,l:'en'},1100);else L.push({t:w.e,l:'en',d:q},3900,{t:w.k,d:a},400,{t:w.e,l:'en'},1000);});});});
  L.push({t:s+1<sets?'참 잘했어! 조금 쉬었다가 다음 단어로 가자.':'오늘 단어 끝! 참 잘했어!',d:put({end:1,s:s,G:G})},s+1<sets?4000:1500);
  talk(L,function(){s++;if(s===1&&mtAm())mtDay=ds(now());if(s<sets){if(!cur&&tab==='story')render();run();}else{wd=null;if(cb)cb();}},function(z){if(z.d)z.d();});}
 run();}
/* 밥상 이야기에서 영어 단어까지 이어 듣기. 낮 12시 전에 시작해 영어를 끝까지 하면 별을 받는다(하루 한 번) */
var MTN=3,mtDay='',mtT;
function mtAm(){return now().getHours()<12;}
function mtLeft(){return mtDay===ds(now())?kidsV().filter(function(k){return dayLog(k.id).mt===undefined;}):[];}
function engGo(x,after,one1){var am=mtAm(),d=ds(now());(x?function(c){engPlay(x,c);}:function(c){wdPlay(one1||WDS,c);})(function(){if(after)after();if(am&&d===ds(now())){mtDay=d;mtModal(true);}render();});}
function flow(){stEng=false;render();tell(story(),function(){talk([1500],function(){if(tab!=='story')return;stEng='w';render();engGo();});});}
function mtModal(first){var L=mtLeft();clearTimeout(mtT);if(!L.length)return;
 modal('<h2>아침 영어 끝! 별 받기</h2><p>끝까지 듣고 따라 한 사람은 자기 얼굴을 눌러요.</p><div class="mtk">'+L.map(function(k){return'<button data-a="mtget" data-k="'+k.id+'" class="k'+k.id+'">'+face(k.id)+'<b>'+esc(k.name)+'</b><span>★ +'+MTN+'</span></button>';}).join('')+'</div><button class="big ghost" data-a="mx">닫기</button>');
 mtT=setTimeout(function(){if($('.mtk'))closeModal();},5*6e4);if(first){Snd.chime('star');setTimeout(function(){if($('.mtk')&&!cur)say('끝까지 따라 한 사람은 자기 얼굴을 눌러서 별을 받아!',null,{f:16});},900);}}
function ringEng(a){var e=$('#alarm');wd=null;e.className='on meal eng';e.innerHTML='<div class="mt">아침 영어 단어</div><div id="wd">'+wdHtml()+'</div><button class="big" data-a="mealoff">닫기</button>';Snd.chime();setTimeout(function(){if(cur===a)engGo(null,function(){endAlarm();},1);},1300);setTimeout(function(){if(cur===a)endAlarm();},9*6e4);}
function ringMeal(a){rGo('st',RH.st.length);var s=story(),e=$('#alarm');e.className='on meal';e.innerHTML='<div class="mt">밥상 이야기</div><h1>'+esc(s.t)+'</h1><p>'+esc(s.b)+'</p><div class="mq">'+esc(s.q)+'</div><div class="mg">“헤이 구글, '+esc(s.g)+'”</div><button class="big" data-a="mealoff">이야기 닫기</button>';
 Snd.chime();setTimeout(function(){if(cur===a)tell(s,function(){setTimeout(function(){if(cur===a)endAlarm();},180000);});},1300);setTimeout(function(){if(cur===a)endAlarm();},9*6e4);}

/* ---------- 퀴즈 ---------- */
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function num(x){return String(Math.round(x*100)/100);}
function mk(q,c,w,ex){c=String(c);var o=[c];w.map(String).forEach(function(x){if(o.indexOf(x)<0&&o.length<4&&x.charAt(0)!=='-')o.push(x);});var i=1;while(o.length<4){var m=/^([\d.]+)(.*)$/.exec(c),z=m?num(+m[1]+i)+m[2]:c+' '+i;i++;if(o.indexOf(z)<0)o.push(z);}return{q:q,o:o,ex:ex,s:'math'};}
var MATH={
g6:[
 function(){var c=rnd(2,4),k=rnd(2,4),a=c*k,b=a+rnd(1,5);while(b%2===0&&c%2===0)b++;return mk(a+'/'+b+' ÷ '+c+'/'+b+' = ?',k,[k+1,a*c,k-1,'1/'+k],'분모가 같으면 분자끼리 나눠요. '+a+' ÷ '+c+' = '+k);},
 function(){var n=rnd(2,9),m=rnd(2,8);return mk(n+' ÷ 1/'+m+' = ?',n*m,[n+m,n+'/'+m,n*m+n,n*m-m],'나누는 수의 분모와 분자를 바꾸어 곱해요. '+n+' × '+m+' = '+n*m);},
 function(){var d=rnd(3,9),q=rnd(4,15);return mk(num(d*q/10)+' ÷ '+num(d/10)+' = ?',q,[num(q/10),q*10,q+1,q-1],'두 수에 똑같이 10을 곱하면 '+d*q+' ÷ '+d+' = '+q);},
 function(){var a=rnd(2,7),b=rnd(2,9);if(a===b)b++;var k=rnd(3,8);return mk(a+' : '+b+' = '+a*k+' : □  에서 □는?',b*k,[b*k+b,b+k,a*k,b*k-b],'앞의 수에 '+k+'을(를) 곱했으니 뒤의 수에도 '+k+'을(를) 곱해요. '+b+' × '+k+' = '+b*k);},
 function(){var a=rnd(1,4),b=a+rnd(1,4),k=rnd(3,9),t=(a+b)*k;return mk('사탕 '+t+'개를 형과 동생이 '+b+' : '+a+'로 나누면 형은 몇 개?',b*k+'개',[a*k+'개',(b*k+k)+'개',(b*k-k)+'개',b+'개'],t+' × '+b+'/'+(a+b)+' = '+b*k+'개예요.');},
 function(){var d=rnd(2,12);return mk('지름이 '+d+' cm인 원의 둘레는? (원주율 3.14)',num(d*3.14)+' cm',[num(d*6.28)+' cm',num(d*d*3.14)+' cm',num(d*3)+' cm',num((d+1)*3.14)+' cm'],'원의 둘레 = 지름 × 원주율 = '+d+' × 3.14');},
 function(){var r=rnd(2,10);return mk('반지름이 '+r+' cm인 원의 넓이는? (원주율 3.14)',num(r*r*3.14)+' cm²',[num(r*2*3.14)+' cm²',num(r*3.14)+' cm²',num(r*r*4*3.14)+' cm²',num((r+1)*(r+1)*3.14)+' cm²'],'원의 넓이 = 반지름 × 반지름 × 원주율 = '+r+' × '+r+' × 3.14');},
 function(){var a=rnd(5,8),b=rnd(3,4),c=rnd(1,2),s=a+b+c;return mk('쌓기나무를 1층에 '+a+'개, 2층에 '+b+'개, 3층에 '+c+'개 쌓았어요. 모두 몇 개?',s+'개',[(s+1)+'개',(a+b)+'개',(s-1)+'개',(s+2)+'개'],a+' + '+b+' + '+c+' = '+s+'개');},
 function(){var q=[['원뿔에서 꼭짓점은 몇 개일까?','1개',['2개','0개','3개'],'원뿔의 뾰족한 부분이 꼭짓점이고 하나예요.'],['어느 방향에서 보아도 원 모양인 입체도형은?','구',['원뿔','원기둥','직육면체'],'구는 어느 쪽에서 보아도 원이에요.'],['원기둥의 전개도에서 옆면의 모양은?','직사각형',['원','삼각형','부채꼴'],'원기둥의 옆면을 펼치면 직사각형이에요.'],['원기둥의 밑면은 몇 개일까?','2개',['1개','3개','4개'],'서로 평행하고 합동인 두 원이 밑면이에요.']][rnd(0,3)];return mk(q[0],q[1],q[2],q[3]);}
],
g3:[
 function(){var a=rnd(112,398),b=rnd(2,4);return mk(a+' × '+b+' = ?',a*b,[a*b+10,a*b-10,a*b+b,a*b+100],'백의 자리, 십의 자리, 일의 자리를 각각 '+b+'배 해서 더해요.');},
 function(){var a=rnd(12,39),b=rnd(11,29);return mk(a+' × '+b+' = ?',a*b,[a*b+10,a*b-a,a*b+a,a*(b%10)+a],a+' × '+(b-b%10)+' 과 '+a+' × '+(b%10)+' 을 더해요.');},
 function(){var b=rnd(3,7),q=rnd(11,16),r=rnd(1,b-1),a=b*q+r;return mk(a+' ÷ '+b+' 의 몫과 나머지는?',q+' 나머지 '+r,[(q+1)+' 나머지 '+r,q+' 나머지 '+(r+1),(q-1)+' 나머지 '+(r+b),(q+1)+' 나머지 0'],b+' × '+q+' = '+b*q+', '+a+' - '+b*q+' = '+r);},
 function(){var r=rnd(3,15);return mk('반지름이 '+r+' cm인 원의 지름은?',r*2+' cm',[r+' cm',r*3+' cm',(r+2)+' cm',(r*2+1)+' cm'],'지름은 반지름의 2배예요.');},
 function(){var b=rnd(3,6),a=rnd(2,b-1),k=rnd(2,5);return mk(b*k+'의 '+a+'/'+b+'은(는) 얼마?',a*k,[k,a*k+k,b*k-1,a+k],b*k+'을(를) '+b+'묶음으로 나누면 한 묶음은 '+k+', '+a+'묶음은 '+a*k);},
 function(){var a=rnd(1,4),b=rnd(1,4),x=rnd(2,5)*100,y=rnd(1,4)*100;return mk(a+' L '+x+' mL + '+b+' L '+y+' mL = ?',(a+b)+' L '+(x+y)+' mL',[(a+b+1)+' L '+(x+y)+' mL',(a+b)+' L '+(x+y+100)+' mL',(a+b)+' L '+Math.abs(x-y)+' mL',(a+b+1)+' L '+x+' mL'],'L는 L끼리, mL는 mL끼리 더해요.');},
 function(){var a=rnd(2,8),g=rnd(1,9)*100;return mk(a+' kg '+g+' g은 모두 몇 g?',(a*1000+g)+' g',[(a*100+g)+' g',(a*1000+g/10)+' g',(a*10000+g)+' g',(a+g)+' g'],'1 kg은 1000 g이에요. '+a*1000+' + '+g);},
 function(){var a=rnd(4,8),k=rnd(1,3),b=a*k+rnd(1,a-1);return mk('가분수 '+b+'/'+a+'를 대분수로 나타내면?',k+'과 '+(b-a*k)+'/'+a,[(k+1)+'과 '+(b-a*k)+'/'+a,k+'과 '+b+'/'+a,k+'과 '+(b-a*k+1)+'/'+a,'0과 '+b+'/'+a],a+'/'+a+' = 1이니까 '+b+' 안에 '+a+'이(가) '+k+'번 들어가고 '+(b-a*k)+'이(가) 남아요.');}
]};
(function(){var y=YOUNG_MATH(rnd,mk);MATH.gk=y.gk;MATH.g1=y.g1;var m=MORE_MATH(rnd,mk,num);MATH.g6=MATH.g6.concat(m.g6);MATH.g3=MATH.g3.concat(m.g3);})();
/* 녹음해 둔 문제(mathp.js)에서 고르기. 유형마다 숫자가 다른 20개 */
if(window.MATHP)['g6','g3','g1'].forEach(function(g){if(MATH[g])MATH[g]=MATH[g].map(function(f,i){var P=MATHP[g][i],h,v;if(!P||!P.length)return f;v=P.filter(function(a){return voHas(qText({s:'math',q:a[0]}));});if(v.length)P=v;h=function(){var a=P[rnd(0,P.length-1)];return{q:a[0],o:a.slice(1,5),ex:a[5],s:'math'};};h.g2=f.g2;return h;});});
var Q={};['gk','g1','g6','g3'].forEach(function(g){Q[g]={};Object.keys(BANK[g]).forEach(function(s){Q[g][s]=BANK[g][s].trim().split('\n').map(function(l,i){var a=l.split('|');return{id:s+i,s:s,q:a[0],o:a.slice(1,5),ex:a[5]};});});});
var lastM=-1,Q0=clone(Q),ST0=ST.slice();

var MORE={},QI={},lines=function(t){return t.trim().split('\n');},MN0=lines(MANNERS),EN0=lines(ENGLISH),MN=MN0,EN=[];
function pEn(l){var a=l.split('|');return{t:a[0],r:a.slice(1).map(function(x){var p=x.split('~');return{e:p[0],k:p[1]||''};}).filter(function(x){return x.e&&x.k;})};}
/* 날마다 더해지는 것은 최근 28일 것만 쓴다(목소리를 그만큼 보관) */
function extras(){var old=ds(addD(now(),-28));Q=clone(Q0);var st=[],mn=[],en=[];Object.keys(MORE).sort().forEach(function(d){var o=MORE[d]||{};
  for(var g in o.q||{})for(var c in o.q[g])if(d>=old&&Q[g]&&Q[g][c]&&Array.isArray(o.q[g][c]))o.q[g][c].forEach(function(l,i){var a=String(l).split('|');if(a.length>=6&&a.slice(0,6).every(Boolean))Q[g][c].push({id:c+'@'+d+'.'+i,s:c,q:a[0],o:a.slice(1,5),ex:a[5],nw:1});});
  if(d>=old)(o.s||[]).forEach(function(l){var a=String(l).split('|');if(a.length>=4)st.push({t:a[0],b:a[1],q:a[2],g:a[3]});});(o.m||[]).forEach(function(l){if(l)mn.push(String(l));});if(d>=old)(o.e||[]).forEach(function(l){var x=pEn(String(l));if(x.r.length>2)en.push(x);});});
 ST=ST0.concat(st);MN=MN0.concat(mn);EN=EN0.map(pEn).concat(en);QI={};for(var h in Q){QI[h]={};for(var k in Q[h])Q[h][k].forEach(function(q){QI[h][q.id]=q;});}}
/* 35일이 지난 날의 녹음은 지워 자리를 아낀다. 냉장고 태블릿이 하루 한 번 */
var voTd='';function voTidy(db){var t=ds(now()),old=ds(addD(now(),-35)),low=ds(addD(now(),-45));if(role!=='board'||voTd===t)return;voTd=t;var keep={},del={};for(var d in MORE)(MORE[d].vk||[]).forEach(function(k){if(d>=old)keep[k]=1;else if(d>=low)del[k]=1;});Object.keys(del).forEach(function(k){if(!keep[k])db.collection('voice').doc(k).delete().catch(function(){});});}
extras();
var GKS={math:'수 놀이',kor:'말 놀이',eng:'영어',soc:'생활',sci:'자연',com:'상식',non:'수수께끼'};
function subs(k){return isGk(k)?GKS:SUBJ;}
function pick(k,s,n,skip){var seen=S.seen[k.id];if(s==='math'){/* 공식 문제와 숫자가 바뀌는 유형을 번갈아 */var g=shuf(MATH[k.bank].filter(function(f){return k.grade!=='초1'||!f.g2;})),L=low(),z=rnd(0,1),out=[],i;for(i=0;i<n;i++)out.push((i+z)%2&&L.length?L.shift():g[i%g.length]());return out;}
 return low().slice(0,n);function low(){return shuf(Q[k.bank][s]).filter(function(q){return!skip||skip.indexOf(q.id)<0;}).sort(function(a,b){return(seen[a.id]||0)-(seen[b.id]||0)||(b.nw||0)-(a.nw||0);});}}
var quiz=null,qk='w';
function weekKey(){var d=now(),m=addD(d,-((d.getDay()+6)%7));return ds(m);}
function qDone(id,key){if(key==='week'){for(var i=0;i<7;i++){var l=S.log[ds(addD(now(),-i))];if(l&&l[id]&&l[id]['q:week:'+weekKey()]!==undefined)return true;}return false;}return dayLog(id)['q:'+key]!==undefined;}
function startQuiz(id,mode){var k=kid(id),qs=[],per=1,gk=isGk(k),SU=subs(k);
 if(gk&&mode==='day'){per=2;['math','kor','sci','soc',['non','eng','com'][dayNo(now())%3]].forEach(function(s){qs=qs.concat(pick(k,s,1));});}
 else if(mode==='day'){var dn=dayNo(now())*2,two={};CORE.forEach(function(s){two[s]=pick(k,s,2);});CORE.forEach(function(s){qs.push(two[s][0]);});[PLUS[dn%5],PLUS[(dn+1)%5]].forEach(function(s){qs=qs.concat(pick(k,s,1));});CORE.forEach(function(s){qs.push(two[s][1]);});}
 else if(mode==='week'){per=gk?3:2;var wr=S.wrong[id].slice(0,5),by={};wr.forEach(function(w){if(QI[k.bank][w])qs.push(QI[k.bank][w]);});
  Object.keys(SU).forEach(function(s){by[s]=pick(k,s,2,wr);});for(var r=0;r<2;r++)Object.keys(SU).forEach(function(s){if(qs.length<(gk?8:15)&&by[s][r])qs.push(by[s][r]);});qs=shuf(qs);}
 else qs=pick(k,mode,gk?5:8);
 quiz={id:id,mode:mode,gk:gk,qs:qs.map(function(q){return{id:q.id,s:q.s,nw:q.nw,q:q.q,a:q.o[0],o:shuf(gk?q.o.slice(0,3):q.o),ex:q.ex};}),i:0,ok:0,per:per,sel:null};render();if(gk)readQ();}
/* 글을 아직 못 읽는 아이는 문제와 보기를 소리로 들려준다 */
function noEmo(t){return t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{26AA}\u{FE0F}\u200D]/gu,' ').replace(/["“”]/g,'').replace(/\s+/g,' ').trim();}
function readQ(){if(quiz&&!quiz.end)A.qread();}
/* 문제를 소리로 읽을 때의 글. 녹음 열쇠도 이 글로 만든다(lines.js와 같게) */
function qText(q){return q.s==='eng'?q.q.replace(/\( \)/g,' 빈칸 '):q.q.replace(/\( \)/g,'빈칸').replace(/□/g,'네모').replace(/(\d+)\/(\d+)/g,'$2분의 $1').replace(/÷/g,' 나누기 ').replace(/×/g,' 곱하기 ').replace(/ \+ /g,' 더하기 ').replace(/ - /g,' 빼기 ').replace(/=/g,'는 ').replace(/ : /g,' 대 ');}
function answer(i){var z=quiz,q=z.qs[z.i];if(z.sel!==null)return;z.sel=i;var good=q.o[i]===q.a;if(good)z.ok++;Snd.chime(good?'ok':'no');if(z.gk){hush();setTimeout(function(){if(quiz===z&&z.sel===i)talk((good?[{t:'딩동댕!'}]:[{t:'괜찮아. 정답은'},{t:noEmo(q.a)||'이거야.'}]).concat([{t:noEmo(q.ex)}]));},500);}
 if(q.id){var se=S.seen[z.id];se[q.id]=(se[q.id]||0)+1;var w=S.wrong[z.id],x=w.indexOf(q.id);if(good&&x>=0)w.splice(x,1);if(!good&&x<0)w.push(q.id);save();}render();}
function nextQ(){var z=quiz;z.i++;z.sel=null;if(z.gk)setTimeout(function(){if(quiz===z)readQ();},50);if(z.i>=z.qs.length){var key=z.mode==='week'?'week:'+weekKey():z.mode;z.end=true;z.got=qDone(z.id,z.mode)?0:z.ok*z.per;if(!qDone(z.id,z.mode))award(z.id,'q:'+key,z.got,true);Snd.chime();say(z.ok===z.qs.length?'만점이야! 정말 대단해!':z.qs.length+'문제 중에 '+z.ok+'개 맞혔어. 잘했어!',null,{local:1});}render();}

/* ---------- 그림 ---------- */
function face(id){var g=kid(id).f==='g';return skFace(g)||'<svg viewBox="0 0 100 100" aria-hidden="true">'+(g?'<path d="M14 82V44C14 20 30 8 50 8s36 12 36 36v38c-8 6-20 4-22-4H36c-2 8-14 10-22 4z" fill="#4B2A17"/>':'')+'<circle cx="17" cy="56" r="8" fill="#FFD9BD"/><circle cx="83" cy="56" r="8" fill="#FFD9BD"/><circle cx="50" cy="54" r="33" fill="#FFE4CF"/>'+(g?'<path d="M17 50C18 26 34 13 50 13s32 13 33 37C70 46 60 40 52 27 46 40 32 47 17 50z" fill="#4B2A17"/><circle cx="82" cy="28" r="8" fill="#FFD23F"/>':'<path d="M16 52C13 24 30 9 52 9c24 0 36 18 32 43-5-5-8-11-9-18-14 3-32 2-43-3-3 9-8 16-16 21z" fill="#4B2A17"/>')+'<circle cx="37" cy="58" r="4" fill="#1B2238"/><circle cx="63" cy="58" r="4" fill="#1B2238"/><circle cx="29" cy="68" r="5" fill="#FF9E9E" opacity=".6"/><circle cx="71" cy="68" r="5" fill="#FF9E9E" opacity=".6"/><path d="M41 70q9 9 18 0" stroke="#1B2238" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+'</svg>';}
var CLOUD='<svg viewBox="0 0 160 110"><path d="M38 96a30 30 0 0 1-3-60 40 40 0 0 1 74-8 34 34 0 0 1 16 68z" fill="#fff"/><path d="M55 58q8 7 16 0M89 58q8 7 16 0" stroke="#10182B" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="80" cy="76" rx="8" ry="6" fill="#10182B"/></svg>';
var SUN=(function(){var r='';for(var i=0;i<12;i++)r+='<rect x="95" y="4" width="10" height="26" rx="5" transform="rotate('+i*30+' 100 100)" fill="#FF8A00"/>';return'<svg viewBox="0 0 200 200"><g class="rays">'+r+'</g><circle cx="100" cy="100" r="60" fill="#FFB800"/><circle cx="80" cy="92" r="7" fill="#10182B"/><circle cx="120" cy="92" r="7" fill="#10182B"/><path d="M76 112q24 30 48 0z" fill="#10182B"/></svg>';})();

/* ---------- 화면 ---------- */
var ROT=[['today','오늘'],['week','주간'],['month','월간']].concat(window.SCH?[['school','학교']]:[]).concat([['quiz','퀴즈']]).concat(window.EVT?[['evt','행사']]:[]).concat(window.GAME?[['game','게임']]:[]).concat([['star','별 가게']]),tabAt=Date.now(),tab='today',seg={},mo=0,wkAll='',setT='time',ek='w',ed=1,manualSeg={};
function autoSeg(){var h=now().getHours();return h<12?'am':h<18?'pm':'ev';}
var TABS=[['today','오늘'],['week','주간'],['month','월간']].concat(window.SCH?[['school','학교']]:[]).concat([['quiz','퀴즈']]).concat(window.EVT?[['evt','행사']]:[]).concat(window.GAME?[['game','게임']]:[]).concat([['star','별 가게'],['story','밥상 이야기'],['set','설정']]);
function tabsV(){return solo()?TABS.map(function(t){return t[0]==='set'?['skin','스킨']:t;}):TABS;}
function nav(){$('#nav').innerHTML=tabsV().map(function(t){return'<button data-a="'+(t[0]==='story'?'stgo':'tab')+'" data-x="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+skNav(t[0])+'<span>'+(t[0]==='school'?schWord():t[1])+'</span></button>';}).join('');}
function dayEv(d){var k=ds(d),L=(S.events[k]||[]).map(function(e){return e.t;}).concat(window.SCH?schEv(k):[]);if(HOL[k])L.unshift(HOL[k]);return L;}
/* 맨 위: 왼쪽에 날짜와 시계, 가운데 예절 한마디와 네모 칸(급식, 일정), 오른쪽 별 */
function topBar(){var d=now(),h=HOL[ds(d)],ev=dayEv(d),te=dayEv(addD(d,1)),k=ds(ev.length||!te.length?d:addD(d,1)),L=ev.length?ev:te,c='';
 var lu=window.SCH&&schLine();if(lu)c+='<button class="tc" data-a="scm" data-x="'+lu.k+'"><small class="y">'+lu.l+'</small><span>'+esc(lu.m.slice(0,L.length?3:5).join(', '))+'</span></button>';
 if(L.length)c+='<button class="tc" data-a="day" data-x="'+k+'"><small>'+(ev.length?'오늘 일정':'내일 일정')+'</small><span>'+esc(L.join(', '))+'</span></button>';
 $('#top').innerHTML='<div class="tm"><p class="'+(h||!d.getDay()?'red':'')+'">'+(d.getMonth()+1)+'월 '+d.getDate()+'일 '+DOW[d.getDay()]+'요일</p><div><small id="ap"></small><b id="clk"></b></div></div><div class="tmd'+(c?'':' only')+'"><em id="mnr">'+esc(nth(MN))+'</em>'+(c?'<div class="tcs">'+c+'</div>':'')+'</div><div class="stw">'+(window.CALL?cBtn():'')+'<div class="sts">'+kidsV().map(function(k){return'<button data-a="tab" data-x="star" class="st k'+k.id+'">'+face(k.id)+'<b>★ '+S.stars[k.id]+'</b></button>';}).join('')+'</div></div>'+wxStrip();document.body.classList.toggle('wxn',!!$('#top .wx'));clk();fitMn();}
/* 예절 한마디가 한 줄에 들어가게 글자를 줄인다 */
function fitMn(){var e=$('#mnr'),z=2.6;if(!e)return;do{e.style.fontSize=z+'rem';z-=.1;}while(e.scrollWidth>e.clientWidth+1&&z>1.3);}
/* 날씨: 예약 작업이 board/wx에 {at,place,now:{t,c},days:[{d,hi,lo,p,c}]}를 써 준다 */
function wxk(c){c=String(c||'').toLowerCase();return /snow|sleet|flurr/.test(c)?'snow':/rain|shower|drizzle|storm|thunder/.test(c)?'rain':/part|mostly/.test(c)?'part':/cloud|overcast|fog|haze|mist/.test(c)?'cloud':'sun';}
var WXN={snow:'눈',rain:'비',part:'구름 조금',cloud:'흐림',sun:'맑음'};
function wxi(k){var cl='<path d="M30 78a18 18 0 0 1 0-36 24 24 0 0 1 45-4 20 20 0 0 1 0 40z" fill="'+(k==='part'?'#fff':'#C9D3EA')+'"/>',i,o='';
 if(k==='sun'||k==='part'){var x=k==='sun'?50:66,y=k==='sun'?50:32,q=k==='sun'?20:15;for(i=0;i<8;i++)o+='<rect x="'+(x-3)+'" y="'+(y-q-15)+'" width="6" height="11" rx="3" transform="rotate('+i*45+' '+x+' '+y+')" fill="#FFB800"/>';o+='<circle cx="'+x+'" cy="'+y+'" r="'+q+'" fill="#FFD23F"/>';}
 if(k!=='sun')o+=k==='rain'||k==='snow'?'<g transform="translate(0 -14)">'+cl+'</g>':cl;
 if(k==='rain')for(i=0;i<3;i++)o+='<rect x="'+(29+i*18)+'" y="72" width="6" height="18" rx="3" transform="rotate(15 '+(32+i*18)+' 80)" fill="#5DB7FF"/>';
 if(k==='snow')for(i=0;i<3;i++)o+='<circle cx="'+(32+i*18)+'" cy="'+(i%2?90:78)+'" r="6" fill="#fff"/>';
 return'<svg viewBox="0 0 100 100" aria-hidden="true">'+o+'</svg>';}
function wxDay(d){var l=S.wx&&S.wx.days||[];for(var i=0;i<l.length;i++)if(l[i].d===d)return l[i];return null;}
function wxTip(d){var k=wxk(d.c);return k==='snow'?'눈 소식, 미끄럼 조심':k==='rain'?'비 소식, 우산 챙기기':d.p>=50?(k==='snow'?'눈 '+d.p+'%, 미끄럼 조심':'비 '+d.p+'%, 우산 챙기기'):d.lo<=-5?'많이 추워요, 장갑 챙기기':d.hi<=5?'추워요, 따뜻하게 입기':d.hi>=31?'더워요, 물 자주 마시기':WXN[k];}
function wxStrip(){var t=now(),d=wxDay(ds(t)),wk=[],i,x;for(i=1;i<7;i++){x=addD(t,i);if(wxDay(ds(x)))wk.push([x,wxDay(ds(x))]);}if(!d&&!wk.length)return'';
 var ni=t.getHours()>=20&&wk.length,fresh=d&&S.wx.now&&t.getTime()-new Date(S.wx.at).getTime()<5*36e5,h='<button class="wx" data-a="wx">';
 if(d)h+='<div class="wn0">'+wxi(wxk(d.c))+'<div><small>'+(fresh?'지금':'오늘')+'</small><b>'+(fresh?+S.wx.now.t: +d.hi)+'°</b></div><div class="wt0"><span>'+(ni?'내일 '+wxTip(wk[0][1]):wxTip(d))+'</span><small>오늘 '+ +d.lo+'° ~ '+ +d.hi+'°</small></div></div>';
 h+='<div class="ww">'+wk.map(function(y,n){return'<div><small class="'+(HOL[ds(y[0])]||!y[0].getDay()?'red':'')+'">'+(n===0&&d?'내일':DOW[y[0].getDay()]+' '+y[0].getDate())+'</small>'+wxi(wxk(y[1].c))+'<b>'+ +y[1].hi+'°<i>'+ +y[1].lo+'°</i></b></div>';}).join('')+'</div></button>';return h;}
function wxModal(){var w=S.wx,t=ds(now()),a=new Date(w.at);modal('<h2>'+esc(w.place)+' 날씨</h2><div class="wxl">'+w.days.filter(function(d){return d.d>=t;}).slice(0,7).map(function(d){var x=new Date(d.d+'T00:00:00');return'<div><b class="'+(HOL[d.d]||!x.getDay()?'red':'')+'">'+(d.d===t?'오늘':DOW[x.getDay()]+' '+x.getDate())+'</b>'+wxi(wxk(d.c))+'<strong>'+ +d.hi+'°</strong><span>'+ +d.lo+'°</span><em>'+(+d.p?'강수 '+ +d.p+'%':'')+'</em></div>';}).join('')+'</div><p class="hint">'+(a.getMonth()+1)+'월 '+a.getDate()+'일 '+ktv(hm(a))+'에 받은 예보, 노르웨이 기상청(MET Norway) 제공</p><button class="big" data-a="mx">닫기</button>');}
var lastMin='';
function clk(){var d=now(),h=d.getHours(),e=$('#clk');if(e){$('#ap').textContent=h<12?'오전':'오후';e.textContent=(h%12||12)+':'+p2(d.getMinutes());}}
function left(ms){var m=Math.ceil(ms/6e4);return m>=60?Math.floor(m/60)+'시간'+(m%60?' '+m%60+'분':'')+' 뒤':m+'분 뒤';}
function endOf(x){if(x.e)return x.e;var a=x.t.split(':'),m=+a[0]*60+ +a[1]+30;return p2(Math.min(23,Math.floor(m/60)))+':'+p2(m%60);}
function hwList(k){var L=[],t=ds(now()),tm=addD(now(),1),seen={};items(k,tm).forEach(function(x){if(['eng','math','nonsul'].indexOf(x.k)>=0&&!seen[x.k]){seen[x.k]=1;L.push({k:'ha:'+x.k,t:'내일 '+x.n+(isGk(k)?' 준비':' 숙제')});}});
 S.hw[k.id].forEach(function(h){if(!h.done||h.done===t)L.push({k:'hm:'+h.id,t:h.t,m:h.id});});return L;}
/* 폰을 세로로 볼 때는 한 아이씩 화면에 맞춰 보여 주고 옆으로 밀어 다음 아이로 넘긴다 */
var kPg=0;function kPager(){return!solo()&&S.kids.length>1&&innerWidth<600&&document.body.classList.contains('nar');}
function vToday(){var pg=kPager();if(kPg>=S.kids.length)kPg=0;var d=now(),n=d.getTime(),t=hm(d),wd=skTl()==='h'&&!document.body.classList.contains('nar'),tc=wd&&SK.n==='5'?[]:null;/* 가로 화면에서 시간줄 스킨은 시간줄을 위 한 칸에 모으고, 기본 스킨은 아이마다 자기 칸에 넣는다 */
 var H=(pg?[S.kids[kPg]]:kidsV()).map(function(k){var L=items(k,d),nowI=null,nx=null;
  L.forEach(function(x){if(isAc(x)&&x.t<=t&&endOf(x)>t)nowI=x;});
  if(!nowI)L.forEach(function(x){if(!nx&&x.t>t&&isAc(x))nx=x;});if(!nowI&&!nx)L.forEach(function(x){if(x.t<=t&&x.e&&x.e>t)nowI=nowI||x;});if(!nowI&&!nx)L.forEach(function(x){if(!nx&&x.t>t)nx=x;});
  var f=nowI||nx,ac=L.filter(isAc),sg=manualSeg[k.id]&&manualSeg[k.id]>Date.now()?seg[k.id]:(seg[k.id]=autoSeg()),lg=dayLog(k.id);
  var list=sg==='hw'?hwList(k):k.ck[sg].map(function(c){return{k:'ck:'+sg+':'+c,t:c};});
  var h='<section class="kid k'+k.id+'"><div class="kh">'+face(k.id)+'<h2>'+esc(k.name)+'</h2><div class="acs">'+(ac.length?ac.map(function(x){return'<span class="chip '+(endOf(x)<=t?'past':'')+'">'+esc(x.n)+' '+kt(x.t)+'</span>';}).join(''):'<span class="chip free">학원 없는 날</span>')+'</div></div>';
  h+=f?'<div class="next"><i style="background:'+KINDS[f.k][1]+'"></i>'+skKind(f.k)+'<div class="nn">'+esc(f.n)+'</div><div class="nt"><b>'+(nowI?kt(endOf(f)):kt(f.t))+'</b><span>'+(nowI?(wd?'까지':'까지, 지금 하는 중'):left(at(d,f.t)-n))+'</span></div></div>':'<div class="next"><i style="background:#2B8A3E"></i><div class="nn">오늘 일정 끝</div><div class="nt"><span>푹 쉬어요</span></div></div>';if(tc)tc.push('<div class="tlr k'+k.id+'"><div class="tln">'+face(k.id)+'<b>'+esc(k.name)+'</b></div>'+skLine(L,d,f,!!nowI)+'</div>');else if(skTl())h+=skLine(L,d,f,!!nowI);
  h+='<div class="segs">'+[['am','아침'],['pm','오후'],['ev','저녁'],['hw',isGk(k)?'알림장/준비물':'알림장/숙제']].map(function(s){var l=s[0]==='hw'?hwList(k):k.ck[s[0]].map(function(c){return{k:'ck:'+s[0]+':'+c};}),dn=l.filter(function(c){return lg[c.k]!==undefined;}).length;return'<button data-a="seg" data-k="'+k.id+'" data-x="'+s[0]+'" class="'+(sg===s[0]?'on':'')+'">'+s[1]+' <small>'+(l.length&&dn===l.length?'완료':dn+'/'+l.length)+'</small></button>';}).join('')+'</div>';
  h+='<div class="cks'+(list.length+(sg==='hw'?1:0)<=4?' few':list.length>7?' mny':'')+'">'+list.map(function(c){var on=lg[c.k]!==undefined;return'<button class="ck '+(on?'on':'')+(c.t.length>20?' lt':'')+'" data-a="ck" data-k="'+k.id+'" data-x="'+esc(c.k)+'"><em>'+(on?'✓':'')+'</em>'+skTask(c.t)+'<span>'+esc(c.t)+'</span>'+(sg!=='hw'&&ckStar(c.k)>1?'<i class="ckx">별 2배</i>':'')+'</button>';}).join('')+(sg==='hw'?'<button class="ck add" data-a="hwadd" data-k="'+k.id+'"><em>+</em><span>'+(isGk(k)?'알림장/준비물':'알림장/숙제')+' 적기</span></button>':'')+'</div></section>';return h;}).join('');
 return'<div class="two td0'+(solo()||pg?' one':'')+(pg?' kone':'')+(tc?' tcd':wd?' tci':'')+'">'+(tc?'<section class="tlc">'+tc.join('')+'</section>':'')+(pg?'<div class="kpg">'+S.kids.map(function(k,i){return'<button data-a="kpg" data-x="'+i+'" class="k'+k.id+(i===kPg?' on':'')+'">'+face(k.id)+'<b>'+esc(k.name)+'</b></button>';}).join('')+'</div>':'')+H+'</div>';}
function vWeek(){var d=now(),mon=addD(d,-((d.getDay()+6)%7)),days=[],i;for(i=0;i<7;i++)days.push(addD(mon,i));
 if(document.body.classList.contains('nar'))return'<div class="bar"><h2>이번 주</h2><div class="pill">'+[['','학원만'],['w','하루 전체']].map(function(b){return'<button data-a="wk" data-x="'+b[0]+'" class="'+(!!wkAll===!!b[0]?'on':'')+'">'+b[1]+'</button>';}).join('')+'</div></div><div class="wv'+(oneV()?' s1':'')+(wkAll?' al':'')+'">'+days.map(function(x){return'<div class="vr'+(ds(x)===ds(d)?' td':'')+'"><b class="'+(HOL[ds(x)]||!x.getDay()?'red':'')+'">'+DOW[x.getDay()]+'<small>'+x.getDate()+'</small></b>'+kidsV().map(function(k){var L=items(k,x);if(!wkAll)L=L.filter(isAc);return'<div class="vc1 k'+k.id+'">'+(L.length?L.map(function(y){return'<span style="background:'+KINDS[y.k][1]+'"><b>'+esc(y.n)+'</b> '+kt(y.t)+'</span>';}).join(''):'<i>'+(HOL[ds(x)]?esc(HOL[ds(x)]):'쉬는 날')+'</i>')+'</div>';}).join('')+'</div>';}).join('')+'</div>';
 var h='<div class="bar"><h2>이번 주</h2><div class="pill">'+[['','학원만']].concat(S.kids.map(function(k){return[k.id,k.name+' 하루 전체'];})).map(function(b){return'<button data-a="wk" data-x="'+b[0]+'" class="'+(wkAll===b[0]?'on':'')+'">'+esc(b[1])+'</button>';}).join('')+'</div></div><div class="wk'+(wkAll?' all':S.kids.length<2?' o1':'')+'">';
 h+='<div class="wr hd">'+(wkAll?'':'<div></div>')+days.map(function(x){return'<div class="wd'+(ds(x)===ds(d)?' td':'')+(HOL[ds(x)]||!x.getDay()?' red':'')+'">'+DOW[x.getDay()]+' <small>'+x.getDate()+'</small></div>';}).join('')+'</div>';
 (wkAll?[kid(wkAll)]:S.kids).forEach(function(k){h+='<div class="wr k'+k.id+'">'+(wkAll?'':'<div class="wn">'+face(k.id)+'<b>'+esc(k.name)+'</b></div>')+days.map(function(x){var L=items(k,x);if(!wkAll)L=L.filter(isAc);
  return'<div class="wc'+(ds(x)===ds(d)?' td':'')+(L.length>1&&!wkAll?' mul':'')+'">'+(L.length?L.map(function(y){return'<div class="wi" style="background:'+KINDS[y.k][1]+'"><b>'+esc(y.n)+'</b><span>'+kt(y.t)+(y.e&&!wkAll?(L.length>1?'~':'<br>~')+kt(y.e):'')+'</span></div>';}).join(''):'<div class="none">'+(HOL[ds(x)]?esc(HOL[ds(x)]):'쉬는 날')+'</div>')+'</div>';}).join('')+'</div>';});
 return h+'</div>';}
function vMonth(){var n=now(),f=new Date(n.getFullYear(),n.getMonth()+mo,1),st=addD(f,-f.getDay()),rows=Math.ceil((f.getDay()+new Date(f.getFullYear(),f.getMonth()+1,0).getDate())/7);
 var h='<div class="bar"><button class="ar" data-a="mo" data-x="-1" aria-label="지난달">◀</button><h2>'+f.getFullYear()+'년 '+(f.getMonth()+1)+'월</h2><button class="ar" data-a="mo" data-x="1" aria-label="다음 달">▶</button><p class="hint vl" id="vlive">'+(DIC?'예: “다음 주 화요일 3시 치과”':'')+'</p>'+(DIC?mic('voice','말로 일정 넣기'):'<button class="mid" data-a="vtype">일정 넣기</button>')+'</div><div class="mon"><div class="mh">'+DOW.map(function(x,i){return'<b class="'+(i?'':'red')+'">'+x+'</b>';}).join('')+'</div><div class="mg7" style="grid-template-rows:repeat('+rows+',1fr)">';
 for(var i=0;i<rows*7;i++){var d=addD(st,i),k=ds(d),o=S.off[k]||{};h+='<button class="md'+(d.getMonth()!==f.getMonth()?' dim':'')+(k===ds(n)?' td':'')+'" data-a="day" data-x="'+k+'"><b class="'+(HOL[k]||!d.getDay()?'red':'')+'">'+d.getDate()+'</b>'+(HOL[k]?'<span class="red">'+HOL[k]+'</span>':'')+(window.SCH?schEv(k).map(function(t){return'<span class="scs">'+esc(t)+'</span>';}).join(''):'')+(S.events[k]||[]).map(function(e){return'<span>'+esc(e.t)+'</span>';}).join('')+'<div class="ofs">'+S.kids.map(function(q){return o[q.id]?'<span class="of k'+q.id+'">'+esc(q.name)+' 쉼</span>':'';}).join('')+'</div></button>';}
 return h+'</div></div>';}
/* 아침공부: 외부 영상은 이 화면 안에 넣을 수 없어서 유튜브로 연다 */
function ytBtn(){var a=nth(STUDY.trim().split('\n'),0).split('|');return'<a class="qb yt" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+a[0]+'"><b>아침공부 ▶</b><span>'+esc(a[1])+', '+a[2]+'</span></a>';}
function vQuiz(){if(quiz)return vPlay();if(solo())qk=role;var k=kid(qk),wd=now().getDay(),wOpen=wd===0||wd===6,dn=qDone(qk,'day'),wdn=qDone(qk,'week');
 return(oneV()?'<div class="bar"><h2>'+esc(k.name)+'의 퀴즈</h2></div>':'<div class="bar"><h2>누가 풀까?</h2><div class="pill kp">'+S.kids.map(function(q){return'<button data-a="qk" data-x="'+q.id+'" class="k'+q.id+(qk===q.id?' on':'')+'">'+esc(q.name)+' <small>'+q.grade+'</small></button>';}).join('')+'</div></div>')+'<div class="qh k'+k.id+(isGk(k)?' nyt':'')+'"><button class="qb" data-a="qs" data-x="day"><b>오늘의 퀴즈</b><span>'+(dn?'오늘 별은 받았어요. 한 번 더 풀기':(isGk(k)?'5문제, 별 10개':'12문제, 별 12개'))+'</span></button><button class="qb alt" data-a="qs" data-x="week" '+(wOpen?'':'disabled')+'><b>주간 도전</b><span>'+(!wOpen?'토요일과 일요일에 열려요':wdn?'이번 주 별은 받았어요':(isGk(k)?'8문제, 별 24개':'틀린 문제 다시 풀기<br>15문제, 별 30개'))+'</span></button>'+(isGk(k)?'':ytBtn())+'</div><div class="qsub'+(isGk(k)?' gk':'')+'">'+Object.keys(subs(k)).map(function(s){return'<button data-a="qs" data-x="'+s+'" class="s'+s+'"><b>'+subs(k)[s]+'</b><span>'+(qDone(qk,s)?'별 받음':(isGk(k)?'5문제':'8문제'))+'</span></button>';}).join('')+'</div>';}
function vPlay(){var z=quiz,k=kid(z.id);if(z.end)return'<div class="qend k'+k.id+'"><div class="es">★</div><h2>'+z.qs.length+'문제 중 '+z.ok+'개 정답!</h2><p>'+(z.got?'별 '+z.got+'개를 모았어요':'연습 끝! 별은 처음 풀 때만 받아요')+'</p><button class="big" data-a="qx">좋아요</button></div>';
 var q=z.qs[z.i],s=z.sel;return'<div class="qp k'+k.id+(z.gk?' gk':'')+'"><div class="qt"><span class="chip">'+subs(k)[q.s]+'</span><b>'+(z.i+1)+' / '+z.qs.length+'</b>'+'<button data-a="qread">🔊 읽어 줘</button>'+'<button data-a="qx">그만하기</button></div><div class="qq">'+esc(q.q)+'</div><div class="qo">'+q.o.map(function(o,i){return'<button data-a="qa" data-x="'+i+'" class="'+(s===null?'':o===q.a?'good':i===s?'bad':'fade')+'">'+esc(o)+'</button>';}).join('')+'</div><div class="qe">'+(s===null?'':'<p><b>'+(q.o[s]===q.a?'정답!':'아쉬워요.')+'</b> '+esc(q.ex)+'</p><button class="big" data-a="qn">'+(z.i+1<z.qs.length?'다음 문제':'결과 보기')+'</button>')+'</div></div>';}
function wishBtn(k,st){var w=S.wish[k.id];if(!w)return'<button class="ws" data-a="wish" data-k="'+k.id+'"><span>+ 내 소원 1개 적기</span></button>';
 return'<button class="ws has'+(w.ok&&st>=w.c?' can':'')+'" data-a="wish" data-k="'+k.id+'"><span>내 소원: '+esc(w.n)+'</span><b>'+(w.ok?'★ '+ +w.c:'확인 기다리는 중')+'</b></button>';}
function wishModal(id){var k=kid(id),w=S.wish[id];
 if(!w)modal('<h2>'+esc(k.name)+'의 소원 1개</h2><p>받고 싶은 것이나 하고 싶은 것을 적으면, 부모님이 별 개수를 정해 줘요.</p><div class="fr"><input id="wst" placeholder="예: 친구랑 영화 보기" maxlength="24">'+mic('wst','말하기')+'<button class="mid" data-a="wsave" data-k="'+id+'">적기</button></div><button class="big" data-a="mx">닫기</button>');
 else modal('<h2>'+esc(w.n)+'</h2><p>'+(w.ok?'별 '+ +w.c+'개가 필요해요. 지금 '+S.stars[id]+'개 있어요.':'부모님이 별 개수를 정해 주면 받을 수 있어요.')+'</p><div class="fr">'+(w.ok&&S.stars[id]>=w.c?'<button class="mid" data-a="wbuy" data-k="'+id+'">별 쓰고 받기</button>':'')+'<button class="mid" data-a="wset" data-k="'+id+'">부모님이 별 정하기</button><button class="x" data-a="wdelw" data-k="'+id+'">소원 지우기</button></div><button class="big" data-a="mx">닫기</button>');}
function vStar(){return'<div class="two'+(oneV()?' one':'')+'">'+kidsV().map(function(k){var st=S.stars[k.id],nx=null;S.rewards.slice().sort(function(a,b){return a.c-b.c;}).forEach(function(r){if(!nx&&r.c>st)nx=r;});
 return'<section class="kid shop k'+k.id+'"><div class="kh">'+face(k.id)+'<h2>'+esc(k.name)+'</h2><div class="sn">★ '+st+'</div></div><div class="pg"><i style="width:'+(nx?Math.round(st/nx.c*100):100)+'%"></i><span>'+(nx?esc(nx.n)+'까지 '+(nx.c-st)+'개':'모든 보상을 받을 수 있어요')+'</span></div><div class="rw">'+wishBtn(k,st)+S.rewards.map(function(r,i){var c=r.c,ok=st>=c;return'<button data-a="buy" data-k="'+k.id+'" data-x="'+i+'" '+(ok?'':'disabled')+'><span>'+esc(r.n)+'</span><b>'+'★ '+c+'</b></button>';}).join('')+'</div></section>';}).join('')+'</div>';}
function vStory(){var bar='<div class="bar"><div class="pill"><button data-a="sm" data-x="" class="'+(stEng?'':'on')+'">밥상 이야기</button><button data-a="sm" data-x="w" class="'+(stEng==='w'?'on':'')+'">영어 단어</button><button data-a="sm" data-x="s" class="'+(stEng==='s'?'on':'')+'">영어 문장</button></div><button class="ar" data-a="so" data-x="-1" aria-label="이전">◀</button><button class="ar" data-a="so" data-x="1" aria-label="다음">▶</button><p class="hint">'+'▶ 누르면 다른 것'+(mtAm()&&kidsV().some(function(k){return dayLog(k.id).mt===undefined;})?', 영어까지 하면 별 '+MTN+'개':'')+'</p></div>',bt='<div class="rowb">'+(mtLeft().length?'<button class="big" data-a="mtopen">★ 별 받기</button>':'')+'<button class="big" data-a="tell">'+(stEng==='w'?'단어 시작':stEng?'문장 들려줘':'처음부터 들려줘')+'</button><button class="big ghost" data-a="hush">멈춤</button></div></div>';
 if(stEng==='w')return'<div class="sty eng">'+bar+'<div id="wd">'+wdHtml()+'</div>'+bt;
 if(stEng){var x=rCur('en');return'<div class="sty eng">'+bar+'<h1>'+esc(x.t)+'</h1>'+engRows(x)+bt;}
 var s=story();return'<div class="sty">'+bar+'<h1>'+esc(s.t)+'</h1><p>'+esc(s.b)+'</p><div class="mq">'+esc(s.q)+'</div><div class="mg">“헤이 구글, '+esc(s.g)+'”</div>'+bt;}
/* 설정 */
var unlocked=0;
function sel(a,o,v){return'<select data-c="'+a+'">'+o.map(function(x){return'<option value="'+x[0]+'"'+(String(x[0])===String(v)?' selected':'')+'>'+esc(x[1])+'</option>';}).join('')+'</select>';}
function vSet(){if(Date.now()>unlocked)return'<div class="lock"><h2>부모님 설정</h2><p>비밀번호 네 자리를 눌러 주세요</p><button class="big" data-a="unlock">비밀번호 입력</button></div>';
 var T=[['skin','스킨'],['time','시간표'],['check','체크리스트'],['alarm','알람과 목소리'],['reward','별과 보상'],['google','이야기와 영어'],['etc','기타']],h='<div class="set"><div class="sl">'+T.map(function(t){return'<button data-a="sett" data-x="'+t[0]+'" class="'+(setT===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div><div class="sb">',k=kid(ek);
 var kp='<div class="pill kp">'+S.kids.map(function(q){return'<button data-a="ek" data-x="'+q.id+'" class="k'+q.id+(ek===q.id?' on':'')+'">'+esc(q.name)+'</button>';}).join('')+'</div>';
 if(setT==='skin')h+=skGrid();
 if(setT==='time'){h+='<div class="bar">'+kp+'<div class="pill">'+[1,2,3,4,5,6,0].map(function(d){return'<button data-a="ed" data-x="'+d+'" class="'+(ed===d?'on':'')+'">'+DOW[d]+'</button>';}).join('')+'</div></div><div class="er eh"><span>시작</span><span>끝</span><span>이름</span><span>종류</span><span>몇 분 전 알림</span><span></span></div>'+k.week[ed].map(function(x,i){return'<div class="er"><input type="time" data-c="w:t:'+i+'" value="'+esc(x.t)+'"><input type="time" data-c="w:e:'+i+'" value="'+esc(x.e)+'"><input data-c="w:n:'+i+'" value="'+esc(x.n)+'">'+sel('w:k:'+i,Object.keys(KINDS).map(function(q){return[q,KINDS[q][0]];}),x.k)+sel('w:al:'+i,[[0,'없음'],[5,'5분'],[10,'10분'],[15,'15분'],[20,'20분'],[30,'30분']],x.al)+'<button class="x" data-a="wdel" data-x="'+i+'">삭제</button></div>';}).join('')+'<button class="mid" data-a="acopen">학원 한 번에 넣기</button> <button class="mid" data-a="wadd">일정 하나 추가</button><label class="tg"><input type="checkbox" data-c="vac"'+(S.vac?' checked':'')+'> 지금은 학교 방학이에요 (학교 일정 숨기기)</label>';}
 if(setT==='check')h+='<div class="bar">'+kp+'</div><p class="hint">한 줄에 하나씩 적어 주세요. 한 칸에 8개까지 잘 보여요.</p><div class="ta3">'+[['am','아침'],['pm','오후'],['ev','저녁']].map(function(s){return'<label>'+s[1]+'<textarea data-c="ck:'+s[0]+'">'+esc(k.ck[s[0]].join('\n'))+'</textarea></label>';}).join('')+'</div>';
 if(setT==='alarm'){var so=[['random','날마다 다른 노래']].concat(Object.keys(SONGS).map(function(s){return[s,SONGS[s].n];}));if(N)so.push(['file','내 음악: '+(N.musicName()||'아직 고르지 않음')]);
  h+='<h3>아침 기상</h3><div class="fr"><label class="tg"><input type="checkbox" data-c="wk:on"'+(S.wake.on?' checked':'')+'> 켜기</label>평일 <input type="time" data-c="wk:t" value="'+S.wake.t+'"> 토·일 <input type="time" data-c="wk:wt" value="'+(S.wake.wt||S.wake.t)+'">'+sel('wk:kid',S.kids.map(function(q){return[q.id,q.name];}),S.wake.kid)+'</div>'+(S.kids.length>1?'<label class="tg"><input type="checkbox" data-c="wk:both"'+(S.wake.both?' checked':'')+'> 끝나면 1분 뒤에 다른 아이도 깨우기 (시험에서는 10초 뒤)</label>':'')+'<div class="pill dd">'+[1,2,3,4,5,6,0].map(function(d){return'<button data-a="wday" data-x="'+d+'" class="'+(S.wake.days.indexOf(d)>=0?'on':'')+'">'+DOW[d]+'</button>';}).join('')+'</div><div class="fr">노래 '+sel('wk:song',so,S.wake.song)+(N?'<button class="mid" data-a="music">태블릿 음악 고르기</button>':'')+'</div><h3>목소리</h3><div class="fr">'+sel('voice',Object.keys(VOICE).map(function(v){return[v,VOICE[v].n];}),S.voice)+'</div><div class="fr"><button class="mid" data-a="tw">기상 알람 시험</button><button class="mid" data-a="tg">학원 알림 시험</button></div>';}
 if(setT==='reward')h+='<h3>별 직접 주기</h3>'+S.kids.map(function(q){return'<div class="fr"><b class="rn">'+esc(q.name)+' ★ '+S.stars[q.id]+'</b>'+[-10,-1,1,5,10].map(function(n){return'<button class="mid" data-a="adj" data-k="'+q.id+'" data-x="'+n+'">'+(n>0?'+':'')+n+'</button>';}).join('')+'</div>';}).join('')+'<h3>보상 목록</h3>'+S.rewards.map(function(r,i){return'<div class="er r3"><input data-c="rw:n:'+i+'" value="'+esc(r.n)+'"><input type="number" min="1" data-c="rw:c:'+i+'" value="'+r.c+'"><button class="x" data-a="rdel" data-x="'+i+'">삭제</button></div>';}).join('')+'<button class="mid" data-a="radd">보상 추가</button>'+(S.got.length?'<h3>받은 보상</h3>'+S.got.slice(-6).reverse().map(function(g){return'<p class="hint">'+g.d+' '+esc(kid(g.k).name)+': '+esc(g.n)+'</p>';}).join(''):'');
 if(setT==='google'){h+='<h3>구글 홈 맥스로 듣기</h3><p class="hint">태블릿의 블루투스 설정에서 구글 홈 맥스를 연결하면 알림과 이야기가 그 스피커로 나와요. 구글 홈에 “헤이 구글, 블루투스 페어링”이라고 말하면 연결 준비가 돼요.</p><h3>밥상 이야기 시각</h3><label class="tg"><input type="checkbox" data-c="meal:on"'+(S.meal.on?' checked':'')+'> 저녁마다 자동으로 들려주기</label><div class="ml">'+[1,2,3,4,5,6,0].map(function(d){return'<label>'+DOW[d]+'<input type="time" data-c="meal:'+d+'" value="'+S.meal.times[d]+'"></label>';}).join('')+'</div><h3>아침 영어 시각</h3><label class="tg"><input type="checkbox" data-c="eng:on"'+(S.eng.on?' checked':'')+'> 아침 먹을 때 자동으로 틀기 (공휴일은 일요일 시각)</label><div class="ml">'+[1,2,3,4,5,6,0].map(function(d){return'<label>'+DOW[d]+'<input type="time" data-c="eng:'+d+'" value="'+esc(S.eng.times[d])+'"></label>';}).join('')+'</div>';}
 if(setT==='etc')h+='<h3>화면 자동 넘김</h3><label class="tg"><input type="checkbox" data-c="rot:on"'+(S.rot.on?' checked':'')+'> 냉장고 태블릿에서 다른 화면도 보여 주기</label><p class="hint">매시 0분부터 50분까지는 오늘 화면이 나와요. 50분부터 10분 동안 아래 화면을 차례로 보여 줘요. 시간은 10분에 맞게 저절로 나눠요.</p><div class="fr">'+ROT.slice(1).map(function(t){return'<label class="rl">'+t[1]+sel('rot:'+t[0],[[30,'짧게'],[60,'보통'],[90,'조금 길게'],[120,'길게'],[0,'건너뛰기']],rotS(t[0]))+'</label>';}).join('')+'</div>'+(FAM?FAM.set():1?'<h3>가족 보드 연결</h3><div class="fr"><button class="mid" data-a="famjoin">가족 암호 넣기</button><span class="hint">이미 만들어 둔 가족 보드가 있을 때만 써요</span></div>':'')+'<h3>설치 방법과 나누기</h3><div class="fr"><button class="mid" data-a="guide">설치 방법</button><button class="mid" data-a="shr">친구에게 알려 주기</button><button class="mid" data-a="priv">저장 안내</button></div><p class="hint">만든이 배재억, 인스타 @vibe.wani</p><h3>아이 정보</h3><div class="fr"><button class="mid" data-a="kidset">이름, 나이, 지역 바꾸기</button></div><h3>다른 기기로 옮기기</h3><p class="hint">이 보드는 기기마다 따로 저장돼요. 다른 기기에서도 같은 시간표를 쓰려면 코드를 복사해 그 기기에 붙여 넣으세요. 옮긴 뒤에는 서로 자동으로 맞춰지지 않아요.</p><div class="fr"><button class="mid" data-a="codeout">코드 복사</button><button class="mid" data-a="codein">코드 붙여 넣기</button></div><h3>전체 화면</h3><div class="fr"><button class="mid" data-a="full">켜기, 끄기</button></div><h3>밤 화면</h3><div class="fr"><label class="tg"><input type="checkbox" data-c="nt:on"'+(S.night.on?' checked':'')+'> 밤에는 어둡게</label><input type="time" data-c="nt:a" value="'+S.night.a+'">부터 <input type="time" data-c="nt:b" value="'+S.night.b+'">까지</div><h3>밤 잠금</h3><div class="fr"><label class="tg"><input type="checkbox" data-c="bed:on"'+(S.bed.on?' checked':'')+'> 밤에는 비밀번호로 잠그기</label><input type="time" data-c="bed:a" value="'+S.bed.a+'">부터 <input type="time" data-c="bed:b" value="'+S.bed.b+'">까지</div><p class="hint">비밀번호를 누르면 30분 동안 쓸 수 있어요. 알람은 잠겨 있어도 울려요. 부모님 폰은 잠기지 않아요.'+(S.pin==='0000'?' <b>지금 비밀번호가 처음 그대로(0000)예요. 아래에서 바꿔 주세요.</b>':'')+'</p><h3>비밀번호</h3><div class="fr"><button class="mid" data-a="pinnew">비밀번호 바꾸기</button></div>'+''+'<h3>이 기기</h3><div class="fr"><span>'+(role==='board'?'냉장고 태블릿 (알람 울림)':'부모님 기기 (알람 안 울림)')+'</span><button class="mid" data-a="role">바꾸기</button></div>';
 return h+'</div></div>';}
/* 목록 줄이 반쯤 잘려 보이지 않게, 칸 높이에 온전한 줄만 들어가도록 줄 높이를 맞춘다 */
function snapRows(){if(document.body.classList.contains('nar'))return;document.querySelectorAll('.scl,.rw').forEach(function(e){var f=e.children[0];if(!f||e.scrollHeight<=e.clientHeight+1)return;var g=parseFloat(getComputedStyle(e).rowGap)||0,H=e.clientHeight,n=Math.max(1,Math.floor((H+g)/(f.offsetHeight+g)));e.style.gridAutoRows=((H-g*(n-1))/n)+'px';});
 var m=$('.ml5'),z=1.5;if(m)while(z>1.1&&[].some.call(m.children,function(c){return c.scrollHeight>c.clientHeight+1;})){z-=.05;m.style.setProperty('--mz',z+'rem');}}
/* 화면을 다시 그려도 보던 자리를 지킨다. 탭이나 고른 조건이 바뀌면 맨 위부터 */
var keepV='';
function keepS(m){var v=[tab,setT,ek,mo,window.EVT?evr+'|'+evc+'|'+evk:'',window.SCH?schW:'',window.GAME?sSub:'',quiz?1:0].join('/'),same=v===keepV,L=[];keepV=v;if(!same)return function(){};
 [].forEach.call(m.querySelectorAll('*'),function(e){if((e.scrollTop>0||e.scrollLeft>0)&&typeof e.className==='string'&&e.className){var q='.'+e.className.trim().split(/\s+/)[0];L.push([q,[].indexOf.call(m.querySelectorAll(q),e),e.scrollTop,e.scrollLeft]);}});var t=m.scrollTop;
 return function(){L.forEach(function(x){var e=m.querySelectorAll(x[0])[x[1]];if(e){e.scrollTop=x[2];e.scrollLeft=x[3];}});if(t)m.scrollTop=t;};}
function render(){edSort();document.body.classList.toggle('slim',tab==='set'||tab==='skin'||tab==='story'||(tab==='quiz'&&!!quiz));document.body.classList.toggle('home',tab==='today');document.body.classList.toggle('mth',/^(month|school|evt|star)$/.test(tab));nav();topBar();var m=$('#main');m.className='v-'+tab+(quiz&&tab==='quiz'?' play':'');var keep=keepS(m);m.innerHTML={today:vToday,week:vWeek,month:vMonth,quiz:vQuiz,game:window.GAME&&vGame,call:window.CALL&&vCall,evt:window.EVT&&vEvt,school:window.SCH&&vSch,star:vStar,story:vStory,skin:vSkin,set:vSet}[tab]();snapRows();keep();}

/* ---------- 우리 동네: 고른 지역 이름으로 네이버 검색을 연다 ---------- */
var SIDO=['서울','부산','대구','인천','광주','대전','울산','세종','경기','강원','충북','충남','전북','전남','경북','경남','제주'];
function areaIn(v){var a=String(v||'').split(' '),si=SIDO.indexOf(a[0])>=0?a[0]:'',gu=si?a.slice(1).join(' '):'';return'<div class="sk area"><label>사는 곳<select id="ssi"><option value="">안 고름</option>'+SIDO.map(function(x){return'<option'+(x===si?' selected':'')+'>'+x+'</option>';}).join('')+'</select></label><label>시·군·구<input id="sgu" maxlength="14" placeholder="예: 해운대구" value="'+esc(gu)+'"></label></div>';}
function vFind(){var a=S.area||'우리 동네',K=kidsV(),gk=K.some(isGk),el=K.some(function(k){return!isGk(k);}),R=[];
 var u=function(q){return'https://search.naver.com/search.naver?query='+encodeURIComponent(q);},add=function(t,d,q,c){R.push([t,d,u(q),c]);};
 add('오늘 날씨',a+' 비, 기온, 미세먼지',a+' 날씨','a');add('도서관 수업',el&&!gk?'초등 강좌와 책 행사':gk&&!el?'그림책 수업과 책 놀이':'어린이 강좌와 책 놀이',a+' 도서관 '+(el&&!gk?'초등':gk&&!el?'유아':'어린이')+' 프로그램','b');
 if(gk){add('유아 체험','만들기, 숲 놀이, 박물관',a+' 유아 체험 프로그램','c');add('실내 놀이터','비 오는 날 갈 만한 곳',a+' 공공 실내놀이터','d');}
 if(el){add('초등 체험·캠프','과학, 역사, 방학 캠프',a+' 초등학생 체험 프로그램','c');add('대회·공모전','전국 초등학생 대상','초등학생 대회 공모전','d');}
 add('공연·전시','어린이 뮤지컬과 전시',a+' 어린이 공연','e');add('축제·행사','이번 달 나들이',a+' 축제 이번달','f');add('체육·수영','공공 체육관 어린이반',a+' 체육센터 어린이 강습','a');if(K.length<2||!(gk&&el))add('문화센터','백화점, 마트 강좌',a+' 문화센터 '+(gk?'유아':'초등')+' 강좌','b');
 return'<div class="tw">'+R.map(function(x){return'<a class="tw_ w_'+x[3]+'" target="_blank" rel="noopener" href="'+esc(x[2])+'"><b>'+x[0]+'</b><span>'+esc(x[1])+'</span></a>';}).join('')+'</div><p class="hint">누르면 '+esc(a)+' 검색 결과가 네이버 새 화면으로 열려요. 신청 날짜와 나이는 그 화면에서 꼭 확인하세요.</p>';}

/* ---------- 창 ---------- */
function modal(h){var m=$('#modal');m.className='on';m.innerHTML='<div class="mb">'+h+'</div>';}
function closeModal(){if(dic.on&&DIC)DIC.stop();var m=$('#modal');m.className='';m.innerHTML='';}
var pinCb=null,pinBuf='',pinTitle='';
function askPin(t,cb){pinCb=cb;pinBuf='';pinTitle=t;drawPin();}
function drawPin(){modal('<h2>'+esc(pinTitle)+'</h2><div class="dots">'+[0,1,2,3].map(function(i){return'<i class="'+(pinBuf.length>i?'on':'')+'"></i>';}).join('')+'</div><div class="pad">'+[1,2,3,4,5,6,7,8,9,'닫기',0,'지움'].map(function(n){return'<button data-a="pin" data-x="'+n+'">'+n+'</button>';}).join('')+'</div>');}
function needPin(cb){if(Date.now()<unlocked)return cb();askPin('부모님 비밀번호',function(v){if(v===S.pin){closeModal();unlocked=Date.now()+5*6e4;cb();}else{pinBuf='';pinTitle='비밀번호가 달라요';drawPin();}});}
var mday='';
function dayModal(k){mday=k;var d=new Date(k+'T00:00:00'),o=S.off[k]||{};modal('<h2>'+(d.getMonth()+1)+'월 '+d.getDate()+'일 '+DOW[d.getDay()]+'요일</h2><div class="evl">'+(window.SCH?schEv(k).map(function(t){return'<div><span>학교: '+esc(t)+'</span></div>';}).join(''):'')+(S.events[k]||[]).map(function(e,i){return'<div><span>'+esc(e.t)+'</span><button class="x" data-a="evdel" data-x="'+i+'">삭제</button></div>';}).join('')+'</div><div class="fr"><input id="evt" placeholder="일정 적기" maxlength="40">'+mic('evt','말하기')+'<button class="mid" data-a="evadd">추가</button></div><div class="fr">'+S.kids.map(function(q){return'<button class="mid tgl k'+q.id+(o[q.id]?' on':'')+'" data-a="off" data-k="'+q.id+'">'+esc(q.name)+' 학원 '+(o[q.id]?'쉬는 날 ✓':'쉬기')+'</button>';}).join('')+'</div><button class="big" data-a="mx">닫기</button>');}
/* 말로 적기 */
var DIC=null,dic={on:false,f:'',p:'',live:null,done:null,tm:0};
function dicInit(d){DIC=d;if(!d)return;d.onPartial(function(e){dic.p=e.text||'';dicLive();});d.onFinal(function(e){dic.f=(dic.f+' '+(e.text||'')).trim();dic.p='';dicLive();});
 d.onState(function(e){if(e.state==='listening'){dic.on=true;dicBtn();}else if(e.state==='idle')dicEnd();});if(role)refresh();}
function dicTxt(){return(dic.f+' '+dic.p).trim();}
function dicLive(){lastTouch=Date.now();if(dic.live)dic.live(dicTxt());clearTimeout(dic.tm);dic.tm=setTimeout(function(){if(dic.on)DIC.stop();},2600);}
function dicBtn(){document.querySelectorAll('.mic').forEach(function(b){b.classList.toggle('on',dic.on);b.querySelector('span').textContent=dic.on?'듣고 있어요':b.getAttribute('data-l');});}
function dicEnd(){if(!dic.on&&!dic.done)return;dic.on=false;clearTimeout(dic.tm);dicBtn();var f=dic.done,t=dicTxt();dic.done=dic.live=null;if(f)f(t);setTimeout(fsBack,300);}
function listen(live,done){if(!DIC)return;if(dic.on){DIC.stop();return;}var p=DIC.start();hush();dic.f=dic.p='';dic.live=live;dic.done=done;
 if(p&&p.catch)p.catch(function(e){dic.on=false;dic.done=dic.live=null;dicBtn();toast(e&&e.code==='not_granted'?'마이크가 꺼져 있어요. 글로 적어 주세요':'마이크를 켜지 못했어요');});}
function mic(id,l){return DIC?'<button class="mic" data-a="mic" data-x="'+id+'" data-l="'+l+'">'+MIC+'<span>'+l+'</span></button>':'';}
var MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="2" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
/* "다음 주 화요일 3시 치과" 같은 말에서 날짜와 내용을 나눈다 */
function kn(t){if(/^\d+$/.test(t))return+t;var M={일:1,이:2,삼:3,사:4,오:5,육:6,유:6,칠:7,팔:8,구:9},n=0,c=0,i;if(t==='시')return 10;for(i=0;i<t.length;i++){if(t[i]==='십'){n+=(c||1)*10;c=0;}else c=M[t[i]]||0;}return n+c;}
function parseEv(t){t=String(t||'').replace(/[.,!?]/g,' ').replace(/\s+/g,' ').trim();var n=now(),td=new Date(n.getFullYear(),n.getMonth(),n.getDate()),NU='(\\d{1,2}|[일이삼사오육유칠팔구십시]{1,4})',mon=addD(td,-((td.getDay()+6)%7)),last=null;
 var R=[[new RegExp(NU+'\\s*월\\s*'+NU+'\\s*일(?!정)'),function(m){var a=kn(m[1]),b=kn(m[2]);if(a<1||a>12||b<1||b>31)return null;var d=new Date(td.getFullYear(),a-1,b);if(d<addD(td,-60))d=new Date(td.getFullYear()+1,a-1,b);return d;}],
  [/다음\s*달\s*(\d{1,2})\s*일(?!정)/,function(m){return new Date(td.getFullYear(),td.getMonth()+1,+m[1]);}],
  [/(다다음|다음|이번)\s*주\s*([월화수목금토일])요일/,function(m){return addD(mon,{이번:0,다음:7,다다음:14}[m[1]]+(DOW.indexOf(m[2])+6)%7);}],
  [/(오늘|내일|모레|글피)/,function(m){return addD(td,{오늘:0,내일:1,모레:2,글피:3}[m[1]]);}],
  [/([월화수목금토일])요일/,function(m){return addD(td,(DOW.indexOf(m[1])-td.getDay()+7)%7);}],
  [/(?:^|\s)([일이삼사오육칠팔구십]{1,4})\s*일(?=\s*(부터|까지))/,function(m){var b=kn(m[1]),q=last||td;if(b<1||b>31)return null;var d=new Date(q.getFullYear(),q.getMonth(),b);if(d<q)d=new Date(q.getFullYear(),q.getMonth()+1,b);return d;}],
  [/(?:^|\s)(\d{1,2})\s*일(?!정|곱|간)/,function(m){var b=+m[1],q=last||td;if(b<1||b>31)return null;var d=new Date(q.getFullYear(),q.getMonth(),b);if(d<q)d=new Date(q.getFullYear(),q.getMonth()+1,b);return d;}]];
 function take(tail){var best=null;R.forEach(function(x,k){var m=x[0].exec(t);if(!m)return;var d=x[1](m);if(d&&(!best||m.index<best.i||(m.index===best.i&&k<best.k)))best={i:m.index,k:k,l:m[0].length,d:d};});if(!best)return null;last=best.d;t=(t.slice(0,best.i)+' '+t.slice(best.i+best.l).replace(tail,' ')).trim();return best.d;}
 var rg=/부터/.test(t)&&/까지/.test(t),a=take(rg?/^\s*부터/:/^\s*(에는|에|날|은|는)(?=\s|$)/),b=rg&&a?take(/^\s*까지/):null;if(b&&b<a)b=null;
 t=t.replace(/\s*(일정|스케줄)?\s*(좀)?\s*(추가|등록|입력|기록|저장)?\s*(해\s*줘|해\s*주세요|넣어\s*줘|넣어\s*주세요|적어\s*줘|적어\s*주세요)\s*$/,'').replace(/\s+(일정)?\s*(추가|등록)$/,'').replace(/\s+/g,' ').trim();
 return{a:a?ds(a):ds(td),b:b?ds(b):'',t:t.slice(0,40),found:!!a};}
function askEv(){modal('<h2>일정 넣기</h2><p>키보드의 마이크를 누르고 말하거나, 글로 적어 주세요.</p><div class="fr"><input id="vq" maxlength="80" placeholder="예: 다음 주 화요일 3시 치과"></div><div class="fr"><button class="big" data-a="vqok">다음</button><button class="big ghost" data-a="mx">취소</button></div>');var e=$('#vq');e.focus();e.onkeydown=function(k){if(k.key==='Enter'&&!k.isComposing)A.vqok();};}
function vcModal(p,raw){modal('<h2>이렇게 넣을까요?</h2>'+(raw?'<p class="hd2">“'+esc(raw)+'”</p>':'')+'<div class="vc"><label>날짜<input type="date" id="vca" value="'+p.a+'"></label><label>끝나는 날 (여러 날일 때)<input type="date" id="vcb" value="'+p.b+'"></label><label class="w2">일정<input id="vct" maxlength="40" value="'+esc(p.t)+'"></label></div>'+(p.found||!raw?'':'<p class="hd2">날짜를 못 들어서 오늘로 넣었어요. 확인해 주세요.</p>')+'<div class="fr"><button class="big" data-a="vcok">넣기</button>'+mic('voice','다시 말하기')+'<button class="big ghost" data-a="mx">취소</button></div>');}
var hk='w';
/* 학원 한 번에 넣기: 요일을 여러 개 골라 같은 시각으로 넣는다. 요일마다 시각이 다르면 나눠서 두 번 */
var acS=null;function acModal(){acS=acS||{k:'eng',d:[],al:10};var k=kid(ek),L=Object.keys(KINDS).filter(function(q){return KINDS[q][2];});
 modal('<h2>'+esc(k.name)+' 학원 넣기</h2>'+(S.kids.length>1?'<div class="fr"><div class="pill kp">'+S.kids.map(function(q){return'<button data-a="ackid" data-x="'+q.id+'" class="k'+q.id+(q.id===ek?' on':'')+'">'+esc(q.name)+'</button>';}).join('')+'</div></div>':'')+'<div class="acg">'+L.map(function(q){return'<button data-a="ack" data-x="'+q+'" class="'+(acS.k===q?'on':'')+'" style="'+(acS.k===q?'background:'+KINDS[q][1]:'')+'">'+KINDS[q][0]+'</button>';}).join('')+'</div><div class="fr"><input id="acn" maxlength="12" placeholder="이름" value="'+esc(acS.n||'')+'"></div><div class="fr"><div class="pill dd">'+[1,2,3,4,5,6,0].map(function(d){return'<button data-a="acd" data-x="'+d+'" class="'+(acS.d.indexOf(d)>=0?'on':'')+'">'+DOW[d]+'</button>';}).join('')+'</div></div><div class="fr act"><input type="time" id="act1" value="'+(acS.t||'15:00')+'"> 부터 <input type="time" id="act2" value="'+(acS.e||'16:00')+'"> 까지 <select id="aca">'+[[0,'알림 없음'],[5,'5분 전 알림'],[10,'10분 전 알림'],[15,'15분 전 알림'],[20,'20분 전 알림'],[30,'30분 전 알림']].map(function(o){return'<option value="'+o[0]+'"'+(acS.al===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></div><p class="hint">요일마다 시각이 다르면 요일을 나눠서 한 번 더 넣으세요.</p><button class="big" data-a="acsave">넣기</button> <button class="big ghost" data-a="mx">닫기</button>');}
function acKeep(){if($('#acn')){acS.n=$('#acn').value.trim();acS.t=$('#act1').value;acS.e=$('#act2').value;acS.al=+$('#aca').value;}}
function hwModal(id){hk=id;modal('<h2>'+esc(kid(id).name)+(isGk(kid(id))?' 알림장/준비물 적기':' 알림장/숙제 적기')+'</h2><div class="fr qk">'+(isGk(kid(id))?['여벌 옷','체육복','색종이','물통','낮잠 이불','실내화','도서 반납','사진']:['수학 문제집','영어 단어','국어','사회','과학','일기','독서록','논술']).map(function(t){return'<button class="mid" data-a="hwq" data-x="'+t+'">'+t+'</button>';}).join('')+'</div><div class="fr"><input id="hwt" placeholder="직접 적기" maxlength="24">'+mic('hwt','말하기')+'<button class="mid" data-a="hwsave">추가</button></div><div class="fr hwp"><textarea id="hwp" rows="3" placeholder="알림장 앱에서 복사한 글을 붙여 넣어요. 한 줄이 한 칸이 돼요"></textarea><button class="mid" data-a="hwpaste">한꺼번에 넣기</button></div><div class="evl">'+S.hw[id].filter(function(h){return!h.done;}).map(function(h){return'<div><span>'+esc(h.t)+'</span><button class="x" data-a="hwdel" data-x="'+h.id+'">삭제</button></div>';}).join('')+'</div><button class="big" data-a="mx">닫기</button>');}
/* 알림장 글을 붙여 넣으면 줄마다 하나씩. 앞의 번호와 점은 뗀다 */
function pasteHw(t){var L=String(t).split(/\n+/).map(function(x){return x.replace(/^[\s\-*•·▶▷■□●○◆◇☆★]+/,'').replace(/^(\d{1,2}\s*[.)]|[①-⑳])\s*/,'').trim().slice(0,40);}).filter(function(x){return x.length>1&&!/^[<\[(【]?\s*알림장\s*[>\])】]?$/.test(x)&&!/^\d{1,4}\s*[년월.\/-][\d\s년월일.\/()요일월화수목금토-]*$/.test(x);}).slice(0,10);if(!L.length){toast('붙여 넣은 글이 없어요');return;}S.hw[hk]=S.hw[hk].filter(function(h){return!h.done||h.done===ds(now());}).concat(L.map(function(x,i){return{id:Date.now().toString(36)+i,t:x};}));save();seg[hk]='hw';manualSeg[hk]=Date.now()+18e4;render();closeModal();toast(L.length+'개를 넣었어요');}
function addHw(t){t=t.trim();if(!t)return;S.hw[hk]=S.hw[hk].filter(function(h){return!h.done||h.done===ds(now());});S.hw[hk].push({id:Date.now().toString(36),t:t});save();seg[hk]='hw';manualSeg[hk]=Date.now()+18e4;render();hwModal(hk);}

/* ---------- 누르기 ---------- */
var A={
 mic:function(x){if(keyMic()){if(x==='voice')askEv();else{var f=$('#'+x);if(f){f.focus();toast('키보드의 마이크를 누르고 말하세요');}}return;}if(x==='voice'){listen(function(t){var e=$('#vlive');if(e)e.textContent=t;},function(t){var e=$('#vlive');if(e)e.textContent='';if(t)vcModal(parseEv(t),t);else toast('못 들었어요. 다시 눌러 주세요');});return;}
  listen(function(t){var e=$('#'+x);if(e)e.value=t;},function(t){var e=$('#'+x);if(e&&t)e.value=t;});},
 vcok:function(){var a=$('#vca').value,b=$('#vcb').value,t=$('#vct').value.trim();if(!a||!t){toast('날짜와 일정을 적어 주세요');return;}var d=new Date(a+'T00:00:00'),e=b&&b>a?new Date(b+'T00:00:00'):d,n=0;while(d<=e&&n<62){var k=ds(d);(S.events[k]=S.events[k]||[]).push({t:t});d=addD(d,1);n++;}save();closeModal();var f=new Date(a+'T00:00:00'),q=now();mo=(f.getFullYear()-q.getFullYear())*12+f.getMonth()-q.getMonth();render();Snd.chime('ok');toast(n>1?n+'일에 넣었어요':'일정을 넣었어요');},
 vtype:function(){askEv();},vqok:function(){var t=$('#vq').value.trim();if(!t){toast('일정을 말하거나 적어 주세요');return;}vcModal(parseEv(t),t);},
 wish:function(x,k){wishModal(k);},wsave:function(x,k){var v=$('#wst').value.trim();if(!v)return;S.wish[k]={n:v,ok:false,c:0};save();closeModal();render();toast('소원을 적었어요');},wdelw:function(x,k){S.wish[k]=null;save();closeModal();render();},
 wset:function(x,k){needPin(function(){modal('<h2>'+esc(S.wish[k].n)+'</h2><p>별 몇 개로 할까요?</p><div class="fr">'+[50,100,200,300,500,1000].map(function(n){return'<button class="mid" data-a="wok" data-k="'+k+'" data-x="'+n+'">★ '+n+'</button>';}).join('')+'</div><button class="big ghost" data-a="mx">취소</button>');});},
 wok:function(x,k){if(!S.wish[k])return;S.wish[k]={n:S.wish[k].n,ok:true,c:+x};save();closeModal();render();},
 wbuy:function(x,k){needPin(function(){var w=S.wish[k];if(!w||!w.ok||S.stars[k]<w.c)return;S.stars[k]-=w.c;S.got.push({d:ds(now()),k:k,n:w.n});S.wish[k]=null;save();closeModal();render();Snd.chime();toast('소원 성공!');say(call(kid(k).name)+' 축하해! 소원을 이뤘어!',null,{p:[call(kid(k).name),'축하해! 소원을 이뤘어!']});});},
 wx:function(){wxModal();},
 skn:function(x){skSet(x,SK.m);},skm:function(x){skSet(SK.n,x);},
 scw:function(x){schW+=+x;render();},scm:function(x){schMeal(x);},sck:function(x){schK=x;render();},scadd:function(){schF=null;schAdd();},
 scname:function(){var e=$('#scsame'),o=S.kids.filter(function(k){return k.id!==schK;})[0];if(e&&e.checked)S.schs[schK]={same:o.id};else{var c=schNew(schK);c.nm=clean($('#scnm').value.trim());}save();schSync(false);closeModal();render();toast('저장했어요');},
 scput:function(x){var d=$('#scd').value,t=clean($('#sct').value.trim()),r={nm:clean($('#scnm').value.trim()),meal:{},cal:[],vac:[]};if(!ISD.test(d)||!t){toast('날짜와 내용을 적어 주세요');return;}if(x==='m')r.meal[d]=t.split(/[,\n]/).map(function(s){return s.trim();}).filter(Boolean);else r.cal.push({d:d,t:t.slice(0,40),my:1});schPut(schK,r);$('#sct').value='';render();toast('넣었어요');},
 scvac:function(){var a=$('#scva').value,b=$('#scvb').value;if(!ISD.test(a)||!ISD.test(b)||a>b){toast('첫날과 마지막 날을 골라 주세요');return;}schPut(schK,{nm:'',meal:{},cal:[],vac:[{a:a,b:b,t:'방학'}]});closeModal();render();toast('넣었어요');},
 scdel:function(x){var a=x.split('/'),c=schOf(a[1]);if(c)delete c.meal[a[0]];save();closeModal();render();},scok:function(){if(schP){schPut(schP.id,schP.r);schP=null;}closeModal();render();toast('넣었어요');},
 evr:function(x){evr=x;render();},evc:function(x){evc=x;render();},evk:function(x){evk=x;render();},evo:function(x){evModal(x);},evl:function(x,k){evLike(x,k);},evc2:function(x){evCal(x);},evfind:function(){evAsk(false);},evauto:function(){S.mine.auto=!S.mine.auto;save();render();},
 cpl:function(){cpl();},inst:function(){instGo();},nfind:function(){schFind();},npick:function(x){schPick(+x);},nsync:function(){closeModal();schSync(true);toast('다시 받고 있어요');},
 guide:function(){guide();},shr:function(){shr();},priv:function(){priv();},demo:function(){demo();},dend:function(){demoEnd();},hgo:function(){setup();},hback:function(){hello();},
 ns0:function(){var k=S.kids.filter(function(q){return!isGk(q);})[0]||S.kids[0];closeModal();schK=k.id;A.tab('school');schF=null;schAdd();},ns1:function(){unlocked=Date.now()+5*6e4;A.tab('set');setT='time';ek=S.kids[0].id;render();acS=null;acModal();},ns2:function(){closeModal();unlocked=Date.now()+5*6e4;setT='check';A.tab('set');},ns3:function(){A.pinnew();},
 kidset:function(){setup();},tset:function(){var v=$('#ssi').value;if(!v){toast('시·도를 골라 주세요');return;}S.area=clean((v+' '+$('#sgu').value.trim()).trim());setWx();save();closeModal();render();},tch:function(){modal('<h2>사는 곳</h2>'+areaIn(S.area)+'<button class="big" data-a="tset">저장</button> <button class="big ghost" data-a="mx">닫기</button>');},setn:function(x){keepSetup();su.n=+x;drawSetup();},setf:function(x,k){keepSetup();su[k].f=x;drawSetup();},setok:function(){keepSetup();endSetup();},setx:function(){$('#setup').className='';},
 codeout:function(){var o=clone(S);['log','fired','seen','story','wx'].forEach(function(k){delete o[k];});var t=btoa(unescape(encodeURIComponent(JSON.stringify(o))));modal('<h2>옮길 코드</h2><p>복사해서 카카오톡 나와의 채팅 등으로 보내세요. 아이 이름과 시간표, 비밀번호가 들어 있으니 다른 사람에게는 보내지 마세요.</p><textarea id="cd" readonly class="cd"></textarea><button class="big" data-a="cdcopy">복사</button> <button class="big ghost" data-a="mx">닫기</button>');$('#cd').value=t;},
 cdcopy:function(){var e=$('#cd');e.select();try{var p=navigator.clipboard.writeText(e.value);p.then(function(){toast('복사했어요');},function(){toast('길게 눌러 복사해 주세요');});}catch(x){toast('길게 눌러 복사해 주세요');}},
 codein:function(){modal('<h2>코드 붙여 넣기</h2><p>지금 이 기기의 내용은 코드 내용으로 바뀌어요.</p><textarea id="cd" class="cd" placeholder="여기에 붙여 넣기"></textarea><button class="big" data-a="cdload">불러오기</button> <button class="big ghost" data-a="mx">닫기</button>');},
 cdload:function(){var ok=false;try{ok=merge(JSON.parse(decodeURIComponent(escape(atob($('#cd').value.replace(/\s/g,''))))));}catch(e){}if(!ok){toast('코드가 맞지 않아요. 처음부터 끝까지 복사했는지 봐 주세요');return;}isNew=false;save();closeModal();$('#setup').className='';gateKids();render();toast('불러왔어요');},
 full:function(){fsOff=!!document.fullscreenElement;if(fsOff)document.exitFullscreen();else full();},
 scw:function(x){schW+=+x;render();},scm:function(x){schMeal(x);},scn:function(x){schNews(+x);},
 evr:function(x){evr=x;render();},evc:function(x){evc=x;render();},evk:function(x){evk=x;render();},evo:function(x){evModal(x);},evl:function(x,k){evLike(x,k);},evc2:function(x){evCal(x);},
 gw:function(x){gw=x;render();},gs:function(x){gs=x;render();},gdl:function(x){gLv=+x;ls('kb-gd',x);render();},gst:function(x){window.SPORT&&SPORT[x]?sStart(x):gStart(x);},gsub:function(x){sSub=x;render();},glv:function(x){sLv=+x;render();},shand:function(){G&&sReady(G);},gstop:function(){gStop();},gclose:function(){$('#game').className='';$('#game').innerHTML='';render();},
 stgo:function(){if(tab==='story'&&talking)return;A.tab('story');rGo('st',RH.st.length);flow();},
 kpg:function(x){kPg=+x;render();},
 tab:function(x){tabAt=Date.now();hush();stEng=false;wd=null;tab=x;if(x!=='quiz')quiz=null;if(x==='month')mo=0;if(x==='school')schW=0;if(x==='evt'&&window.EVT)evr=evc=evk='';render();},
 seg:function(x,k){seg[k]=x;manualSeg[k]=Date.now()+18e4;render();},
 ck:function(x,k){if(dayLog(k)[x]!==undefined){revoke(k,x);if(x.indexOf('hm:')===0)S.hw[k].forEach(function(h){if('hm:'+h.id===x)delete h.done;});}else{if(x.indexOf('hm:')===0)S.hw[k].forEach(function(h){if('hm:'+h.id===x)h.done=ds(now());});award(k,x,ckStar(x));}save();render();},
 hwadd:function(x,k){hwModal(k);},hwq:function(x){addHw(x);},hwsave:function(){addHw($('#hwt').value);},hwpaste:function(){pasteHw($('#hwp').value);},hwdel:function(x){S.hw[hk]=S.hw[hk].filter(function(h){return h.id!==x;});save();render();hwModal(hk);},
 wk:function(x){wkAll=x;render();},mo:function(x){mo+=+x;render();},day:function(x){dayModal(x);},mx:function(){closeModal();render();},
 evadd:function(){var v=$('#evt').value.trim();if(!v)return;(S.events[mday]=S.events[mday]||[]).push({t:v});save();render();dayModal(mday);},evdel:function(x){S.events[mday].splice(+x,1);save();render();dayModal(mday);},
 off:function(x,k){var d=mday;needPin(function(){var o=S.off[d]=S.off[d]||{};o[k]=!o[k];save();sync();render();dayModal(d);});},
 qk:function(x){qk=x;render();},qs:function(x){startQuiz(qk,x);},qa:function(x){answer(+x);},qn:nextQ,qx:function(){quiz=null;hush();render();},qread:function(){var q=quiz.qs[quiz.i];hush();if(quiz.gk){talk([{t:noEmo(q.q)},300].concat(q.o.map(function(o,i){return[{t:(i+1)+'번'},{t:noEmo(o)}];}).reduce(function(a,b){return a.concat(b);},[]).filter(function(x){return x.t;})));return;}talk([{t:qText(q)}]);},
 buy:function(x,k){var r=S.rewards[+x],c=r.c;needPin(function(){modal('<h2>'+esc(kid(k).name)+', '+esc(r.n)+'</h2><p>별 '+c+'개를 쓸까요?'+'</p><div class="fr"><button class="big ghost" data-a="mx">아니요</button><button class="big" data-a="buy2" data-k="'+k+'" data-x="'+x+'">별 쓰기</button></div>');});},
 buy2:function(x,k){var r=S.rewards[+x],c=r.c;if(S.stars[k]<c)return;S.stars[k]-=c;S.got.push({d:ds(now()),k:k,n:r.n});save();closeModal();render();Snd.chime();toast('축하해요!');say(call(kid(k).name)+' 축하해! '+r.n+' 보상을 받았어!',null,{p:[call(kid(k).name),'축하해! 보상을 받았어!']});},
 so:function(x){hush();wd=null;if(stEng==='w')wdCur=null;else rGo(stEng?'en':'st',+x);render();},sm:function(x){hush();wd=null;stEng=x||false;render();},tell:function(){hush();if(stEng==='w')engGo();else if(stEng)engGo(rCur('en'));else flow();},mtopen:function(){hush();mtModal();},mtget:function(x,k){hush();if(award(k,'mt',MTN))say(call(kid(k).name)+' 참 잘했어! 별 세 개 줄게.',null,{local:1,p:[call(kid(k).name),'참 잘했어! 별 세 개 줄게.']});closeModal();render();if(mtLeft().length)mtModal();},hush:function(){hush();if(wd){wd=null;render();}},
 unlock:function(){needPin(render);},sett:function(x){setT=x;if(x==='google'&&N)N.castScan();render();},ek:function(x){ek=x;render();},ed:function(x){ed=+x;render();},
 wdel:function(x){kid(ek).week[ed].splice(+x,1);save();sync();render();},wadd:function(){kid(ek).week[ed].push(it('16:00','17:00','새 일정','life',0));save();sync();render();},
 acopen:function(){acS=null;acModal();},ackid:function(x){acKeep();ek=x;acModal();},ack:function(x){acKeep();acS.k=x;acModal();},acd:function(x){acKeep();var i=acS.d.indexOf(+x);if(i<0)acS.d.push(+x);else acS.d.splice(i,1);acModal();},
 acsave:function(){acKeep();if(!acS.d.length){toast('요일을 골라 주세요');return;}if(!acS.t){toast('시작 시각을 골라 주세요');return;}var n=(acS.n||KINDS[acS.k][0]).replace(/[<>"]/g,''),e=acS.e>acS.t?acS.e:'';acS.d.forEach(function(d){var w=kid(ek).week[d];if(w.some(function(x){return x.t===acS.t&&x.n===n;}))return;w.push(it(acS.t,e,n,acS.k,acS.al));w.sort(function(p,q){return p.t<q.t?-1:p.t>q.t?1:0;});});ed=acS.d.slice().sort()[0];if(ed===0&&acS.d.length>1)ed=acS.d.slice().sort()[1];acS={k:acS.k,d:[],al:acS.al};save();sync();render();acModal();toast(n+' 넣었어요');},
 wday:function(x){var i=S.wake.days.indexOf(+x);if(i<0)S.wake.days.push(+x);else S.wake.days.splice(i,1);save();sync();render();},
 music:function(){N.pickMusic();},tw:function(){ring({type:'wake',kid:S.wake.kid,key:'t'});},tg:function(){var k=S.kids[0];ring({type:'go',kid:k.id,x:it(hm(new Date(now().getTime()+6e5)),'','영어','eng',10),start:now().getTime()+6e5,key:'t'});},
 adj:function(x,k){S.stars[k]=Math.max(0,S.stars[k]+ +x);save();render();},rdel:function(x){S.rewards.splice(+x,1);save();render();},radd:function(){S.rewards.push({n:'새 보상',c:100});save();render();},
 scan:function(){if(!N){toast('태블릿 앱에서만 돼요');return;}N.castScan();toast('찾는 중이에요');},cast:function(x){S.cast=x;if(N)N.castSelect(x);save();render();},ctest:function(){say('안녕하세요! 우리 아이 보드입니다. 잘 들리나요?');},
 bedpin:bedPin,pinnew:function(){askPin('새 비밀번호 네 자리',function(v){S.pin=v;save();closeModal();toast('바꿨어요');});},role:function(){$('#gate').className='';},
 pin:function(x){if(x==='닫기'){closeModal();return;}if(x==='지움')pinBuf=pinBuf.slice(0,-1);else if(pinBuf.length<4)pinBuf+=x;drawPin();if(pinBuf.length===4){var v=pinBuf;setTimeout(function(){pinCb(v);},120);}},
 cloud:function(){if(!cur)return;Snd.chime('ok');cur.left--;if(cur.left<=0)wakeDone();else wakeCloud();},wakeoff:function(){needPinAlarm();},goout:function(){var k=kid(cur.kid);endAlarm();say(call(k.name)+', 조심히 잘 다녀와!',null,{p:[call(k.name),'조심히 잘 다녀와!'],f:(GOF[k.name]||{}).bye});},mealoff:endAlarm
};
function needPinAlarm(){askPin('부모님 비밀번호',function(v){if(v===S.pin){closeModal();if(cur&&cur.key==='t')cur.stop=true;endAlarm();}else{pinBuf='';pinTitle='비밀번호가 달라요';drawPin();}});}
document.addEventListener('click',function(e){lastTouch=Date.now();var b=e.target.closest&&e.target.closest('[data-a]');if(!b||b.disabled)return;if(Date.now()<unlocked)unlocked=Date.now()+5*6e4;A[b.getAttribute('data-a')](b.getAttribute('data-x'),b.getAttribute('data-k'));});
/* 글자나 시간을 치는 칸: 컴퓨터에서는 숫자 하나마다 change가 온다. 값은 바로 저장하되, 칸에서 완전히 나온 뒤에 줄을 정리하고 화면을 새로 그린다 */
var edP=null;
function typing(e){return!!e&&/^(INPUT|TEXTAREA)$/.test(e.tagName)&&!/^(checkbox|radio|range|file|button)$/.test(e.type)&&!!e.getAttribute('data-c');}
function edSort(){if(!edP)return;edP=null;S.kids.forEach(function(k){Object.keys(k.week).forEach(function(d){k.week[d].sort(function(p,q){return p.t<q.t?-1:p.t>q.t?1:0;});});});save();}
document.addEventListener('focusout',function(e){if(!typing(e.target))return;if(e.target.type==='time'&&!e.target.value)edP=edP||{};setTimeout(function(){if(!edP||typing(document.activeElement))return;var ch=edP.ch;render();if(ch)toast('저장했어요');},200);});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName==='INPUT'&&typing(e.target))e.target.blur();});
document.addEventListener('change',function(e){if(e.target.id==='scf'){schRead(e.target.files);return;}var c=e.target.getAttribute('data-c');if(!c)return;if(c==='gfile'){gFile(e.target.files[0]);return;}if(c==='gsong'){gs=e.target.value;render();return;}var v=e.target.type==='checkbox'?e.target.checked:e.target.value,a=c.split(':'),k=kid(ek);unlocked=Date.now()+5*6e4;
 if(e.target.type==='time'&&!v&&!(a[0]==='w'&&a[1]==='e')){edP=edP||{};return;}
 if(a[0]==='w'){var x=k.week[ed][+a[2]];x[a[1]]=a[1]==='al'?+v:v;if(!typing(e.target))edP={};}
 else if(a[0]==='vac')S.vac=v;else if(a[0]==='ck')k.ck[a[1]]=v.split('\n').map(function(s){return s.trim();}).filter(Boolean);
 else if(a[0]==='wk')S.wake[a[1]]=v;else if(a[0]==='voice'){S.voice=v;say(v==='aunt'?'안녕? 이제부터 내가 알려 줄게.':VOICE[v].hi+'안녕, 나는 '+VOICE[v].n+'야!');}else if(a[0]==='vol'){S.vol=+v;if(N)N.setVolume(+v);}
 else if(a[0]==='rw')S.rewards[+a[2]][a[1]]=a[1]==='c'?Math.max(1,+v||1):v;else if(a[0]==='meal'){if(a[1]==='on')S.meal.on=v;else S.meal.times[+a[1]]=v;}else if(a[0]==='wxp')S.wxp=v.trim()||S.wxp;else if(a[0]==='eng'){if(a[1]==='on')S.eng.on=v;else S.eng.times[+a[1]]=v;}else if(a[0]==='rot'){if(a[1]==='on')S.rot.on=v;else{S.rot.s=S.rot.s||{};S.rot.s[a[1]]=+v;}}else if(a[0]==='nt')S.night[a[1]]=v;else if(a[0]==='bed'){if(v!=='')S.bed[a[1]]=v;}
 if(typing(e.target))edP={ch:1};save();sync();if(typing(e.target)){if(document.activeElement!==e.target)setTimeout(function(){if(edP&&!typing(document.activeElement)){render();toast('저장했어요');}},200);}else render();});
window.onCastList=function(){if(tab==='set'&&setT==='google'&&Date.now()<unlocked)render();};
window.onCastFail=function(){toast('구글 홈에 연결하지 못해 태블릿이 말해요');};
window.onMusicPicked=function(){S.wake.song='file';save();if(tab==='set')render();};

/* ---------- 매초 ---------- */
var lastTouch=Date.now(),nightWake=0,isN=null;
/* 누르기뿐 아니라 훑어보기(스크롤)도 쓰는 중으로 본다 */
['touchstart','touchmove','wheel','keydown'].forEach(function(n){document.addEventListener(n,function(){lastTouch=Date.now();},{capture:true,passive:true});});
/* 밤 잠금: S.bed 시간에는 부모님 비밀번호를 눌러야 쓸 수 있다. 태블릿과 아이 폰만 잠그고 부모님 폰은 그대로. 알람은 잠겨 있어도 울린다 */
var bedOn=null,bedOk=0,bedBad=0,bedWait=0,bedMin='';
function bedIn(t){var s=S.bed;return s.on&&s.a!==s.b&&(s.a>s.b?(t>=s.a||t<s.b):(t>=s.a&&t<s.b));}
function bed(){var d=now(),t=hm(d),kidUse=role==='board'||solo(),act=Date.now()-lastTouch<6e5||!!window.G||talking,L=kidUse&&!cur&&bedIn(t)&&Date.now()>bedOk;
 if(kidUse&&!cur&&S.bed.on&&t!==bedMin&&!bedIn(t)){var u=new Date(d.getTime()+3e5);if(bedIn(hm(u))&&!bedIn(hm(new Date(u.getTime()-6e4)))){bedMin=t;if(act){toast('5분 뒤에 보드가 쉬어요',7000);if(!window.G&&!talking&&!quiz)say('오 분 뒤에 보드가 쉬어. 하던 것을 마무리하자.',null,{local:1});}}}
 if(kidUse&&bedOk&&bedIn(t)&&bedOk-Date.now()<6e4&&bedOk>Date.now()&&bedMin!=='x'+bedOk){bedMin='x'+bedOk;toast('1분 뒤에 다시 잠겨요',5000);}
 if(L!==bedOn){var was=bedOn;bedOn=L;$('#bed').className=L?'on':'';
  if(L){if(window.G)gStop();var ge=$('#game');ge.className='';ge.innerHTML='';hush();clearTimeout(mtT);quiz=null;closeModal();render();$('#bed').innerHTML='<div><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M62 12a40 40 0 1 0 26 58A34 34 0 0 1 62 12z" fill="#FFD23F"/><circle cx="78" cy="24" r="3.5" fill="#fff"/><circle cx="90" cy="44" r="2.5" fill="#fff"/></svg><b id="bdc"></b><h1>오늘은 여기까지!</h1><p>'+ktv(S.bed.b)+'에 다시 만나요</p><button class="big" data-a="bedpin">부모님 비밀번호로 열기</button></div>';if(was===false&&act)say('오늘은 여기까지! 잘 자, 내일 만나.',null,{local:1});}}
 if(L){var h=d.getHours(),c=$('#bdc'),x=(h%12||12)+':'+p2(d.getMinutes());if(c&&c.textContent!==x)c.textContent=x;}}
function bedPin(){if(Date.now()<bedWait){toast(Math.ceil((bedWait-Date.now())/1000)+'초 뒤에 다시 눌러 주세요');return;}
 askPin('부모님 비밀번호',function(v){if(v===S.pin){bedBad=0;bedOk=Date.now()+18e5;closeModal();bed();toast('30분 동안 쓸 수 있어요',3000);}else if(++bedBad>=5){bedBad=0;bedWait=Date.now()+6e4;closeModal();toast('5번 틀렸어요. 1분 뒤에 다시 해 주세요',4000);}else{pinBuf='';pinTitle='비밀번호가 달라요';drawPin();}});}
function night(){var t=hm(now()),s=S.night,in_=role==='board'&&s.on&&(s.a>s.b?(t>=s.a||t<s.b):(t>=s.a&&t<s.b))&&!cur&&Date.now()-Math.max(lastTouch,nightWake)>60000;
 if(in_!==isN){isN=in_;$('#night').className=in_?'on':'';if(N)N.brightness(in_?0.02:-1);}
 if(in_){var d=now(),h=d.getHours();$('#night').innerHTML='<b style="transform:translate('+((d.getMinutes()*7)%13-6)+'vw,'+((d.getMinutes()*5)%11-5)+'vh)">'+(h%12||12)+':'+p2(d.getMinutes())+'</b>';}}
/* 화면 자동 넘김: 매시 0~50분은 오늘, 50분부터 10분 동안 나머지 화면(밥상 이야기, 설정 빼고)을 차례로. 만지거나 말하는 중이면 3분 기다린다 */
var ROTD={week:90,month:60,school:90,quiz:90,evt:120,game:60,star:90},rotHold=0;
function rotS(k){var v=S.rot.s&&S.rot.s[k];return v===undefined?ROTD[k]||60:v;}
function rotNow(d){var x=d.getMinutes()*60+d.getSeconds()-3000,L,n=0,i;if(!S.rot.on||x<0)return'today';L=ROT.slice(1).filter(function(t){return rotS(t[0])>0&&(t[0]!=='school'||schSoon());});L.forEach(function(t){n+=rotS(t[0]);});x=x/600*n;for(i=0;i<L.length;i++){x-=rotS(L[i][0]);if(x<0)return L[i][0];}return'today';}
function rotate(){var t=Date.now();if(talking||cur||window.G||window.CS||dic.on||$('#modal').className||isN){rotHold=t;return;}if(role!=='board'||t-Math.max(lastTouch,rotHold)<(quiz?6e5:18e4))return;var x=rotNow(now());if(tab!==x)A.tab(x);}
function tick(){clk();goCount();check();bed();night();if(bedOn&&isN&&$('#modal').className)closeModal();var m=hm(now());if(m!==lastMin){lastMin=m;netTick();upTick();if(role==='board'&&!document.hidden)awake();if(m==='00:00'||m==='03:00'){prune();save();sync();}
  if(tab==='today'&&!cur)render();else if(tab!=="set")topBar();}
 rotate();
 if(quiz&&Date.now()-lastTouch>6e5){quiz=null;render();}}
function size(){var w=innerWidth,h=innerHeight,nar=w<760||w<h;document.documentElement.style.fontSize=(nar?Math.min(w/39,15):Math.min(w/80,h/50))+'px';document.body.classList.toggle('nar',nar);}
if(window.CACT)(function(){for(var k in CACT)A[k]=CACT[k];})();
/* 처음 온 사람: 소개, 구경하기, 설치 방법, 친구에게 알리기 */
var LINK='https://agenism.github.io/kids-board/',MAKER='https://www.instagram.com/vibe.wani',DEMO=false;
var UA=navigator.userAgent||'',INAPP=/Instagram|FBAN|FBAV|KAKAOTALK|NAVER\(inapp|Line\//i.test(UA),IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1);
function hello(){var e=$('#setup');e.className='on';e.innerHTML='<div class="hl"><div class="hl1"><h1>우리 아이 보드</h1><p>아이가 스스로 보고 움직이는 하루판이에요. 유치원 5세부터 초6까지, 안 쓰는 태블릿이나 폰이면 돼요.</p>'+(INAPP?'<div class="hla"><b>지금은 '+(/KAKAO/i.test(UA)?'카카오톡':/Instagram/i.test(UA)?'인스타그램':'다른 앱')+' 안에서 열렸어요.</b> 여기서 넣은 내용은 나중에 사라질 수 있어요. 주소를 복사해 '+(IOS?'사파리':'크롬')+'에 붙여 넣고 쓰세요.<br>'+(/Android/i.test(UA)?'<a class="mid" href="'+(/KAKAO/i.test(UA)?'kakaotalk://web/openExternal?url='+encodeURIComponent(LINK):'intent://'+LINK.slice(8)+'#Intent;scheme=https;package=com.android.chrome;end')+'">크롬으로 열기</a>':'')+'<button class="mid" data-a="cpl">주소 복사</button></div>':'')+'<button class="big" data-a="demo">먼저 구경하기</button> <button class="big hb2" data-a="hgo">우리 집 보드 만들기</button><div class="hl3"><button data-a="guide">설치 방법</button><button data-a="shr">친구에게 알려 주기</button><button data-a="priv">내 정보는 어디에 저장되나요?</button><button data-a="famjoin">가족 암호가 있어요</button></div></div><ul>'
 +[['할 일은 스스로','아침, 오후, 저녁 할 일을 아이가 눌러서 체크해요'],['학원 갈 시간','10분 전에 이름을 불러 알려 줘요'],['날마다 새 퀴즈','나이에 맞는 문제를 풀고 별을 모아요'],['별 가게','모은 별로 우리 집만의 보상을 골라요'],['우리 동네','급식, 날씨, 아이와 갈 만한 행사를 봐요']].map(function(x){return'<li><b>'+x[0]+'</b><span>'+x[1]+'</span></li>';}).join('')+'</ul><p class="mk"><b>만든이 배재억</b> 두 아이 아빠가 AI로 만들었어요. <a href="'+MAKER+'" target="_blank" rel="noopener">인스타 @vibe.wani</a></p></div>';}
function guide(){var g=function(t,L){return'<h3>'+t+'</h3><ol>'+L.map(function(x){return'<li>'+x+'</li>';}).join('')+'</ol>';};if(N){modal('<h2>앱으로 쓰기</h2><div class="gd">'+g('위젯 놓기',['폰이나 태블릿의 홈 화면 빈 곳을 길게 눌러요.','<b>위젯</b>에서 <b>우리 아이 보드</b>를 찾아요.','마음에 드는 위젯을 끌어다 놓아요. 아홉 가지가 있어요.'])+'<p>화면과 퀴즈는 앱을 다시 열면 저절로 새로워져요.</p></div><button class="big" data-a="mx">닫기</button>');return;}modal('<h2>설치 방법</h2><button class="big" id="ibtn" data-a="inst"'+(INST?'':' hidden')+'>지금 이 기기에 설치하기</button><div class="gd g2"><div>'
 +(IOS?'':'<h3>안드로이드 앱</h3><p>알람이 저절로 뜨고, 홈 화면 위젯도 쓸 수 있어요.</p><a class="big" href="app.html" target="_blank" rel="noopener">안드로이드 앱 받기</a>')
 +g('앱 없이 쓰기 (갤럭시 탭 등)',['크롬에서 이 주소를 열어요.','오른쪽 위 점 세 개를 누르고 <b>홈 화면에 추가</b>나 <b>앱 설치</b>를 눌러요.','홈 화면에 생긴 아이콘으로 열고 <b>냉장고 태블릿</b>을 골라요.','충전기를 꽂아 두고 화면을 한 번 눌러 주세요. 그래야 알람 소리가 나요.'])
 +'</div><div>'
 +g('아이패드, 아이폰',['사파리에서 이 주소를 열어요.','공유 버튼을 누르고 <b>홈 화면에 추가</b>를 눌러요.','홈 화면 아이콘으로 다시 열고 아이 정보를 넣어요. 사파리에서 넣은 내용은 따라오지 않아요.','아이패드는 <b>자동 잠금</b>을 <b>안 함</b>으로 바꿔요.'])
 +'<h3>로그인은 필요 없어요</h3><p>학교를 고르면 급식과 학사일정이, 사는 곳을 고르면 날씨와 행사가 저절로 나와요. 퀴즈와 이야기는 날마다 새로 와요.</p><h3>꼭 알아 두세요</h3><p>보드가 화면에 열려 있어야 알림이 울려요. 중요한 약속은 휴대폰 알람도 같이 맞춰 주세요.</p><p>기기마다 따로 저장돼요. 다른 기기로 옮기려면 설정의 기타에서 코드를 복사하세요.</p></div></div><button class="big" data-a="cpl">주소 복사</button> <button class="big ghost" data-a="mx">닫기</button>');$('.mb').className='mb wide';}
function shr(){modal('<div class="evm"><div><h2>친구에게 알려 주기</h2><p>카카오톡에 붙여 넣거나, 태블릿 카메라로 비추면 열려요. 우리 집 내용은 함께 가지 않아요.</p><button class="big" data-a="cpl">주소 복사</button></div><div class="qr">'+evQR(LINK)+'<small>카메라로 비추면 열려요</small></div></div><button class="big ghost" data-a="mx">닫기</button>');}
function priv(){modal('<h2>내 정보는 어디에 저장되나요?</h2><div class="gd"><p>아이 이름, 시간표, 별은 <b>이 기기의 브라우저 안에만</b> 저장돼요. 만든 사람도, 링크를 보낸 사람도 볼 수 없어요.</p><p>인터넷 사용 기록이나 사이트 데이터를 지우면 함께 지워져요. 설정의 기타에서 <b>코드 복사</b>를 해 두면 되살릴 수 있어요.</p><p>급식은 교육부 공개 자료에서, 날씨는 노르웨이 기상청에서 받아요. 이때 고른 학교와 시·도만 보내고 아이 이름은 보내지 않아요. 게임 영상은 저장하거나 보내지 않아요.</p><p>통화 영상과 소리는 두 기기 사이에서만 잠긴 채로 오가고 저장하지 않아요. 서로를 찾는 신호와, 바로 이어지지 않을 때의 잠긴 영상만 공개 무료 서버(PeerJS)를 거쳐요.</p></div><button class="big" data-a="mx">닫기</button>');}
function cpl(){var ok=function(){toast('주소를 복사했어요');},no=function(){modal('<h2>주소를 길게 눌러 복사하세요</h2><input id="lk" class="cd" style="height:auto" readonly><button class="big" data-a="mx">닫기</button>');$('#lk').value=LINK;$('#lk').select();try{if(document.execCommand('copy'))ok();}catch(e){}};try{navigator.clipboard.writeText(LINK).then(ok,no);}catch(e){no();}}
/* 구경하기: 예시 아이 둘. 아무것도 저장하지 않는다 */
function demo(){DEMO=true;S=defaults();S.kids=[mkKid('w','하늘','유치원 6세','b'),mkKid('i','바다','초3','g')];S.area='서울';S.stars={w:128,i:236};var add=function(k,ds_,t,e,n,q){ds_.forEach(function(d){k.week[d].push(it(t,e,n,q,10));k.week[d].sort(function(a,b){return a.t<b.t?-1:1;});});};
 add(S.kids[0],[2,4],'15:30','16:20','태권도','tkd');add(S.kids[1],[1,3,5],'15:00','16:00','영어','eng');add(S.kids[1],[2,4],'16:00','17:00','피아노','music');
 var m={},i,d,F=[['잡곡밥','미역국','불고기','시금치나물','귤'],['카레라이스','달걀국','돈가스','단무지','요구르트'],['비빔밥','된장국','떡갈비','배추김치','사과']];for(i=0;i<12;i++){d=addD(now(),i);if(d.getDay()%6)m[ds(d)]=F[i%3];}S.schs={i:{nm:'예시초등학교',meal:m,cal:[{d:ds(addD(now(),6)),t:'현장 체험학습'}],vac:[]}};schK='i';setWx();unlocked=Date.now()+1e8;$('#setup').className='';role='edit';tab='today';document.body.classList.add('demo');document.body.classList.remove('solo');$('#gate').className='off';var b=$('#dbar');b.hidden=false;size();render();}
function demoEnd(){DEMO=false;unlocked=0;$('#dbar').hidden=true;document.body.classList.remove('demo');closeModal();quiz=null;S=defaults();role='';tab='today';schK='w';size();$('#gate').className='';isNew=true;setup();}
/* 설정을 마친 뒤 할 일 */
function nextSteps(){modal('<h2>보드가 만들어졌어요</h2><p>이 순서로 하면 10분이면 끝나요. 나중에 해도 돼요.</p><div class="ns"><button data-a="ns0"><b>1. 학교 고르기</b><span>급식과 학사일정이 저절로 들어와요</span></button><button data-a="ns1"><b>2. 학원 넣기</b><span>요일을 한꺼번에 골라 넣어요</span></button><button data-a="ns2"><b>3. 할 일 고치기</b><span>우리 집 체크리스트로 바꿔요</span></button><button data-a="ns3"><b>4. 비밀번호 바꾸기</b><span>처음에는 0000이에요</span></button><button data-a="guide"><b>5. 홈 화면에 놓기</b><span>앱처럼 바로 열 수 있어요</span></button></div><button class="big" data-a="mx">바로 볼게요</button>');}
/* 처음 설정 */
var fresh=false,GR=['유치원 5세','유치원 6세','유치원 7세','초1','초2','초3','초4','초5','초6'],su=null,isNew=false;
function setup(){if(DEMO){demoEnd();return;}su={n:S.kids.length,area:S.area};['w','i'].forEach(function(id,i){var k=S.kids[i]||defaults().kids[i];su[id]={name:isNew||!S.kids[i]?'':k.name,grade:k.grade,f:k.f};});drawSetup();}
function keepSetup(){var ar=$('#ssi');if(ar)su.area=(ar.value+' '+$('#sgu').value.trim()).trim();['w','i'].forEach(function(id){var e=$('#sn'+id);if(e){su[id].name=e.value.trim();su[id].grade=$('#sg'+id).value;}});}
function drawSetup(){$('#setup').className='on';$('#setup').innerHTML='<div class="sbx"><h1>우리 아이 보드</h1><p>아이 정보를 넣으면 바로 쓸 수 있어요. 이 기기에만 저장되고, 링크를 보내 준 사람도 볼 수 없어요.</p><div class="pill"><button data-a="setn" data-x="1" class="'+(su.n===1?'on':'')+'">아이 1명</button><button data-a="setn" data-x="2" class="'+(su.n===2?'on':'')+'">아이 2명</button></div>'+['w','i'].slice(0,su.n).map(function(id,i){var k=su[id];return'<div class="sk k'+id+'"><label>이름<input id="sn'+id+'" maxlength="6" placeholder="'+(i?'둘째':'첫째')+' 이름" value="'+esc(k.name)+'"></label><label>나이·학년<select id="sg'+id+'">'+GR.map(function(g){return'<option'+(g===k.grade?' selected':'')+'>'+g+'</option>';}).join('')+'</select></label><div class="pill"><button data-a="setf" data-k="'+id+'" data-x="b" class="'+(k.f==='b'?'on':'')+'">남자아이</button><button data-a="setf" data-k="'+id+'" data-x="g" class="'+(k.f==='g'?'on':'')+'">여자아이</button></div></div>';}).join('')+''+areaIn(su.area)+'<p class="hint">나이와 학년에 맞춰 퀴즈, 체크리스트, 하루 일과가 달라져요. 유치원생은 문제를 소리로 읽어 줘요.</p><button class="big" data-a="setok">'+(isNew?'시작하기':'저장')+'</button>'+(isNew?' <button class="big ghost" data-a="codein">옮길 코드가 있어요</button> <button class="big ghost" data-a="hback">뒤로</button><p class="hint">학원 시간표와 부모님 비밀번호는 다음 화면에서 바로 넣을 수 있어요.</p>':' <button class="big ghost" data-a="setx">취소</button>')+'</div>';}
function endSetup(){var L=['w','i'].slice(0,su.n),miss=L.filter(function(id){return!su[id].name;});if(miss.length){toast('아이 이름을 넣어 주세요');return;}
 S.kids=L.map(function(id,i){var q=su[id],k=S.kids[i],o=k&&mkKid(id,'',k.grade,'b');if(!k||isNew)k=mkKid(id,'',q.grade,'b');else if((bankOf(q.grade)==='gk')!==isGk(k)){/* 유치원과 초등 사이로 바뀌면, 손대지 않은 기본 내용만 새 나이 것으로 */var n=mkKid(id,'',q.grade,'b');if(JSON.stringify(k.week)===JSON.stringify(o.week))k.week=n.week;if(JSON.stringify(k.ck)===JSON.stringify(o.ck))k.ck=n.ck;}k.name=q.name.replace(/[<>"]/g,'');k.grade=q.grade;k.f=q.f;k.bank=bankOf(q.grade);return k;});S.area=clean(su.area);setWx();
 if(su.n===1){S.wake.kid='w';qk=ek='w';if(wkAll==='i')wkAll='';if(role==='i')role='';}if(isNew)fresh=true;isNew=false;save();$('#setup').className='';gateKids();if(role)render();else $('#gate').className='';}
function gateKids(){[['w',0],['i',1]].forEach(function(a){var b=$('[data-r="'+a[0]+'"]'),k=S.kids[a[1]];b.hidden=!k;if(k)b.querySelector('b').textContent=k.name+(jong(k.name)?'이':'')+' 폰';});}
window.onresize=function(){var a=document.body.classList.contains('nar');size();if(role&&tab==='today'&&a!==document.body.classList.contains('nar'))render();};size();S=defaults();try{S.fired=JSON.parse(ls('kb-fired'))||{};}catch(e){}
/* 아이 폰: 얼굴을 1.5초 누르면 부모님 비밀번호 뒤 기기 역할 바꾸기 */
(function(){var t;document.addEventListener('pointerdown',function(e){if(solo()&&e.target.closest('.sts'))t=setTimeout(function(){needPin(function(){$('#gate').className='';});},1500);});['pointerup','pointercancel'].forEach(function(n){document.addEventListener(n,function(){clearTimeout(t);});});})();
/* 옆으로 밀어 화면 넘기기 */
(function(){var m=$('#main'),g=null,block=0,still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 function move(x,ms){m.style.transition=ms&&!still?'transform '+ms+'ms ease-out':'none';m.style.transform=x?'translateX('+x+'px)':'';}
 function next(d){var T=tabsV(),i=T.map(function(t){return t[0];}).indexOf(tab)+d;if(tab==='today'&&kPager()&&S.kids[kPg+d])return'#'+(kPg+d);return T[i]?T[i][0]:null;}
 m.addEventListener('pointerdown',function(e){if(!e.isPrimary||e.button||!role||(quiz&&tab==='quiz')||e.target.closest('input,select,textarea,.sl'))return;g={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now(),s:m.scrollLeft,on:false};});
 window.addEventListener('pointermove',function(e){if(!g||e.pointerId!==g.id)return;var dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.on){if(Math.abs(dx)<18&&Math.abs(dy)<18)return;if(Math.abs(dx)<Math.abs(dy)*1.2){g=null;return;}g.on=true;var room=m.scrollWidth-m.clientWidth;g.scroll=room>4&&(dx<0?g.s<room-4:g.s>4);try{m.setPointerCapture(g.id);}catch(x){}}
  g.dx=dx;lastTouch=Date.now();if(g.scroll)m.scrollLeft=g.s-dx;else move(next(dx<0?1:-1)?dx:dx*0.2,0);});
 function end(e){if(!g||e.pointerId!==g.id)return;var q=g;g=null;if(!q.on)return;if(Math.abs(q.dx||0)<32&&!q.scroll){move(0,80);return;}block=Date.now();if(q.scroll)return;var w=m.clientWidth,d=q.dx<0?1:-1,to=next(d),fast=Date.now()-q.t<350&&Math.abs(q.dx)>45;
  if(e.type==='pointercancel'||!to||cur||(Math.abs(q.dx)<w*0.18&&!fast)){move(0,160);return;}
  move(-d*w,130);setTimeout(function(){if(to[0]==='#')A.kpg(to.slice(1));else{if(to==='today')kPg=d<0?S.kids.length-1:0;A.tab(to);}m.scrollLeft=0;m.scrollTop=0;move(d*w*0.35,0);void m.offsetWidth;move(0,170);},still?0:130);}
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
 document.addEventListener('click',function(e){if(Date.now()-block<350){block=0;e.stopPropagation();e.preventDefault();}},true);
})();
/* 누르기 돕기: 손가락이 조금 밀리거나, 누르는 사이 화면이 새로 그려지면 브라우저가 누른 것으로 치지 않는다. 그럴 때 같은 단추를 찾아 대신 눌러 준다 */
(function(){var d=null,did=0,skip=0;
 document.addEventListener('click',function(e){if(Date.now()<skip&&e.isTrusted){skip=0;e.stopPropagation();e.preventDefault();return;}did=Date.now();},true);
 document.addEventListener('touchstart',function(e){var t=e.touches[0],b=e.target.closest&&e.target.closest('[data-a]');d=e.touches.length===1&&b&&!b.disabled&&!e.target.closest('a,input,select,textarea,label')?{b:b,a:b.getAttribute('data-a'),x:b.getAttribute('data-x'),k:b.getAttribute('data-k'),X:t.clientX,Y:t.clientY,t:Date.now(),s:$('#main').scrollTop,far:0,tab:tab}:null;},{capture:true,passive:true});
 document.addEventListener('touchmove',function(e){if(d){var t=e.touches[0];d.far=Math.max(d.far,Math.hypot(t.clientX-d.X,t.clientY-d.Y));}},{capture:true,passive:true});
 document.addEventListener('touchend',function(){var q=d;d=null;if(!q||q.far>32||Date.now()-q.t>900)return;var at=Date.now();setTimeout(function(){if(did>=at||q.tab!==tab||Math.abs($('#main').scrollTop-q.s)>8)return;var b=q.b.isConnected?q.b:[].filter.call(document.querySelectorAll('[data-a]'),function(n){return n.getAttribute('data-a')===q.a&&n.getAttribute('data-x')===q.x&&n.getAttribute('data-k')===q.k;})[0];if(!b||b.disabled||!b.getClientRects().length)return;b.click();skip=Date.now()+350;},90);},{capture:true,passive:true});
})();
/* 화면 꺼짐 막기, 소리 허용 */
/* 화면 켜 두기: 풀리면 1분 안에 다시 잡는다 */
var vid=null,wl=null;function awake(){try{if(navigator.wakeLock&&(!wl||wl.released))navigator.wakeLock.request('screen').then(function(l){wl=l;}).catch(function(){});}catch(e){}if(!vid){vid=document.createElement('video');vid.src='awake.mp4';vid.loop=true;vid.setAttribute('playsinline','');}if(!vid.paused)return;var p=vid.play();if(p)p.catch(function(){});}
document.addEventListener('visibilitychange',function(){if(!document.hidden){lastTouch=Date.now();/* 신청 페이지를 보고 돌아왔을 때 바로 오늘 화면으로 넘어가지 않게 */if(role==='board')awake();}});
/* 전체 화면: 풀려 있으면 누를 때마다 다시 켠다. 설정에서 끄면 그대로 둔다 */
var fsOff=false,fsWas=false;document.addEventListener('fullscreenchange',function(){if(document.fullscreenElement)fsWas=true;});
function full(){if(N)return;var e=document.documentElement;if(document.fullscreenElement||!e.requestFullscreen)return;try{var p=e.requestFullscreen({navigationUI:'hide'});if(p)p.catch(function(){});}catch(x){}}
function fsBack(){if(!fsOff&&!dic.on&&role&&(role!=='edit'||fsWas))full();}
/* 누르기뿐 아니라 옆으로 밀기, 스크롤 뒤에 손을 뗄 때도 되돌린다. 화면 가장자리 뒤로 가기 동작으로 풀리는 일이 잦다 */
['click','pointerup','touchend'].forEach(function(n){document.addEventListener(n,function(e){if(e.target.closest&&e.target.closest('a,input,select,textarea,[data-a=full]'))return;fsBack();},n!=='click');});

function keyMic(){return!fsOff&&(role==='board'||solo()||!!document.fullscreenElement);}
function begin(r){role=r;var first=fresh&&(r==='board'||r==='edit');if(first)fresh=false;setTimeout(bed,0);document.body.classList.toggle('solo',solo());if(solo()&&tab==='set')tab='today';if(window.EVT)evBack();ls('kb-role',r);$('#gate').className='off';render();if(first)nextSteps();}
document.addEventListener('pointerup',function(){if(role==='board'){Snd.unlock();awake();mute();}});
function mute(){setTimeout(function(){$('#unmute').className=role==='board'&&Snd.locked()?'on':'';},300);}
document.querySelectorAll('[data-r]').forEach(function(b){b.addEventListener('click',function(){var r=b.getAttribute('data-r');begin(r);if(r==='board'){Snd.unlock();awake();if(window.speechSynthesis){var u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);}}});});
function ready(){$('#gmsg').textContent='이 기기를 어떻게 쓸까요?';$('#gbtn').hidden=false;var o=ls('kb-role');if(!isNew&&['board','edit','w','i'].indexOf(o)>=0&&(o!=='i'||S.kids[1]))begin(o);mute();tick();setInterval(tick,1000);}
(function(){if(load()){try{S.fired=JSON.parse(ls('kb-fired'))||S.fired;}catch(e){}prune();}else{isNew=true;}
 if(FAM&&isNew){FAM.start(function(){isNew=false;gateKids();ready();netGo();});return;}
 gateKids();ready();if(isNew)hello();netGo();if(FAM)FAM.start();else cLink();})();
