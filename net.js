/* 깃허브판: 로그인 없이 공개 자료를 바로 받는다
   급식·학사일정: 나이스 교육정보 개방 포털(open.neis.go.kr), 날씨: MET Norway(api.met.no, CC BY 4.0), 새 퀴즈·행사: 이 저장소의 data/ */
var NEIS='https://open.neis.go.kr/hub/',SDN={'서울':'서울특별시','부산':'부산광역시','대구':'대구광역시','인천':'인천광역시','광주':'광주광역시','대전':'대전광역시','울산':'울산광역시','세종':'세종특별자치시','경기':'경기도','강원':'강원','충북':'충청북도','충남':'충청남도','전북':'전북','전남':'전라남도','경북':'경상북도','경남':'경상남도','제주':'제주'},
 GEO={'서울':[37.57,126.98],'부산':[35.18,129.08],'대구':[35.87,128.6],'인천':[37.46,126.71],'광주':[35.16,126.85],'대전':[36.35,127.38],'울산':[35.54,129.31],'세종':[36.48,127.29],'경기':[37.26,127.03],'강원':[37.88,127.73],'충북':[36.64,127.49],'충남':[36.82,127.11],'전북':[35.82,127.15],'전남':[34.81,126.39],'경북':[36.57,128.73],'경남':[35.23,128.68],'제주':[33.5,126.53]};
function getJ(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
function ymd(d){return ds(d).replace(/-/g,'');}
function ymdP(s){return s.slice(0,4)+'-'+s.slice(4,6)+'-'+s.slice(6,8);}
/* 인증키 없이는 한 번에 앞의 다섯 줄만 온다 */
function neis(k,q){var u=NEIS+k+'?Type=json&pIndex=1&pSize=5',x;for(x in q)u+='&'+x+'='+encodeURIComponent(q[x]);return getJ(u).then(function(j){if(j[k])return{n:j[k][0].head[0].list_total_count,L:j[k][1].row};if(j.RESULT&&j.RESULT.CODE==='INFO-200')return{n:0,L:[]};throw new Error('neis');});}
/* 여러 요청을 다섯 개씩 함께 보낸다 */
function pool(T,f){var i=0;function go(){if(i>=T.length)return Promise.resolve();return f(T[i++]).then(go);}return Promise.all([go(),go(),go(),go(),go()]);}
function schGet(c,got){var nc=c.nc,m=now(),i,W=[],M={},R=[],end=addD(now(),84),t0=new Date(m.getFullYear(),m.getMonth(),m.getDate()),Z=[];m=addD(m,-((m.getDay()+6)%7));
 for(i=0;i<4;i++)W.push([addD(m,i*7),addD(m,i*7+4)]);for(i=0;i<84;i+=4)Z.push([addD(t0,i),addD(t0,i+3)]);
 function dishes(x){return String(x.DDISH_NM).split(/<br\s*\/?>/).map(function(t){t=t.replace(/[<>"]/g,'').trim();var a=/\s*\(([\d.\s]+)\)\s*$/.exec(t);return(a?t.slice(0,a.index).trim()+'|'+a[1].replace(/\s/g,'').replace(/^\.|\.$/g,''):t).slice(0,60);}).filter(Boolean).slice(0,12);}
 function win(a,b,n){return neis('SchoolSchedule',{ATPT_OFCDC_SC_CODE:nc.o,SD_SCHUL_CODE:nc.s,AA_FROM_YMD:ymd(a),AA_TO_YMD:ymd(b)}).then(function(r){R=R.concat(r.L);if(r.n<=r.L.length||n>4)return;var l=new Date(ymdP(r.L[r.L.length-1].AA_YMD)+'T00:00:00');if(l<=a)l=addD(l,1);if(l<=b)return win(l,b,n+1);});}
 return pool(W,function(w){return neis('mealServiceDietInfo',{ATPT_OFCDC_SC_CODE:nc.o,SD_SCHUL_CODE:nc.s,MMEAL_SC_CODE:'2',MLSV_FROM_YMD:ymd(w[0]),MLSV_TO_YMD:ymd(w[1])}).then(function(r){r.L.forEach(function(x){M[ymdP(x.MLSV_YMD)]=dishes(x);});});}).then(function(){got(M);return pool(Z,function(z){return win(z[0],z[1],0);});}).then(function(){var cal=[],vac=[],G=['ONE','TW','THREE','FR','FIV','SIX'];
  R.sort(function(a,b){return a.AA_YMD<b.AA_YMD?-1:a.AA_YMD>b.AA_YMD?1:0;}).forEach(function(x){var d=ymdP(x.AA_YMD),t=String(x.EVENT_NM).replace(/[<>"]/g,'').trim().slice(0,40);if(/방학$/.test(t)&&x.SBTR_DD_SC_NM==='휴업일'){var v=vac[vac.length-1];if(v&&v.t===t&&(new Date(d)-new Date(v.b))/864e5<=5)v.b=d;else vac.push({a:d,b:d,t:t});return;}if(/토요휴업/.test(t)||x.SBTR_DD_SC_NM==='공휴일')return;
   var g=[];G.forEach(function(k,i){if(x[k+'_GRADE_EVENT_YN']==='Y')g.push(i+1);});if(!cal.some(function(e){return e.d===d&&e.t===t;}))cal.push(g.length&&g.length<6?{d:d,t:t,g:g}:{d:d,t:t});});
  /* 아직 끝이 안 보이는 방학은 마지막 날을 알 수 없으니 받은 데까지만 */return{cal:cal,vac:vac,end:ds(end)};});}
var schW8={};
function schShow(){if(role&&!cur&&!quiz&&!$('#modal').className)render();}
function schSync(force){if(DEMO)return;var seen=[];S.kids.forEach(function(k){var c=schOf(k.id);if(!c||!c.nc||seen.indexOf(c)>=0)return;seen.push(c);var key=c.nc.o+c.nc.s;if((!force&&c.nc.at===ds(now()))||schW8[key])return;schW8[key]=1;
  schGet(c,function(M){var k2,lim=ds(addD(now(),-14));for(k2 in M)c.meal[k2]=M[k2];for(k2 in c.meal)if(k2<lim)delete c.meal[k2];save();schShow();}).then(function(r){delete schW8[key];var td=ds(now());c.nc.at=td;c.cal=(c.cal||[]).filter(function(e){return e.my&&e.d>=ds(addD(now(),-2));}).concat(r.cal);
   c.vac=r.vac.map(function(v){(c.vac||[]).forEach(function(o){if(o.t===v.t&&o.a<v.a&&o.b>=addD0(v.a))v.a=o.a;});return v;});save();schShow();if(force)toast('급식과 학교 일정을 받았어요');},function(){delete schW8[key];schShow();if(force)toast('학교 자료를 받지 못했어요. 잠시 뒤 다시 해 주세요');});});}
function addD0(d){return ds(addD(new Date(d+'T00:00:00'),-1));}
function schBusy(c){return!!(c&&c.nc&&schW8[c.nc.o+c.nc.s]);}
/* 학교 창: 이름으로 찾아 고르면 급식과 학사일정이 저절로 들어온다 */
var schF=null;
function schAdd(){var q=kid(schK),own=S.schs[schK],c=schOf(schK),gk=isGk(q),o=S.kids.filter(function(x){return x.id!==schK;})[0],wd=gk?'유치원':'학교';
 modal('<h2>'+esc(q.name)+' '+wd+'</h2>'+(o&&schOf(o.id)&&!(S.schs[o.id]||{}).same?'<label class="tg"><input type="checkbox" id="scsame"'+(own&&own.same?' checked':'')+'> '+esc(o.name)+'와 같은 곳이에요</label>':'')
 +(gk?'<div class="fr"><input id="scnm" maxlength="20" placeholder="유치원 이름" value="'+esc(c&&c.nm||'')+'"><button class="mid" data-a="scname">이름 저장</button></div><p class="hint">유치원 급식은 공개 자료가 없어서 직접 적어야 해요.</p>'
  :(c&&c.nc?'<p>지금 학교: <b>'+esc(c.nm)+'</b> <button class="mid" data-a="nsync">다시 받기</button></p>':'')+'<h3>학교 찾기</h3><div class="fr"><input id="scnm" maxlength="20" placeholder="예: 해운대초" value="'+esc(schF?schF.q:'')+'"><button class="mid" data-a="nfind">찾기</button>'+(o&&schOf(o.id)&&!(S.schs[o.id]||{}).same?'<button class="mid" data-a="scname">같은 곳으로 저장</button>':'')+'</div>'
  +(schF?schF.w?'<p class="hint">찾고 있어요.</p>':schF.L.length?'<div class="nl">'+schF.L.map(function(x,i){return'<button data-a="npick" data-x="'+i+'"><b>'+esc(x.SCHUL_NM)+'</b><span>'+esc(x.ORG_RDNMA||x.LCTN_SC_NM||'')+'</span></button>';}).join('')+'</div>'+(schF.n>schF.L.length?'<p class="hint">같은 이름이 '+schF.n+'곳이에요. 안 보이면 이름을 더 길게 적거나 사는 곳을 먼저 골라 주세요.</p>':''):'<p class="hint">찾지 못했어요. 이름을 다시 봐 주세요.</p>':'<p class="hint">고르면 급식과 학사일정이 날마다 저절로 들어와요.</p>'))
 +'<h3>직접 적기</h3><div class="fr"><input type="date" id="scd" value="'+ds(now())+'"><input id="sct" maxlength="120" placeholder="밥, 미역국, 불고기 또는 소풍"></div><div class="fr"><button class="mid" data-a="scput" data-x="m">급식으로 넣기</button><button class="mid" data-a="scput" data-x="c">일정으로 넣기</button></div>'+(gk?'<div class="fr">방학 <input type="date" id="scva"> 부터 <input type="date" id="scvb"> 까지 <button class="mid" data-a="scvac">넣기</button></div>':'')+'<button class="big" data-a="mx">닫기</button>');}
function schFind(){var t=$('#scnm').value.trim();if(t.length<2){toast('학교 이름을 두 글자 넘게 적어 주세요');return;}schF={q:t,w:1,L:[]};schAdd();var q={SCHUL_KND_SC_NM:'초등학교',SCHUL_NM:t.replace(/(초|초교|초등|초등학교)$/,'초')},si=mySi();if(SDN[si]&&['강원','전북','제주'].indexOf(si)<0)q.LCTN_SC_NM=SDN[si];
 var done=function(r){if(!schF||schF.q!==t)return;schF={q:t,L:r.L,n:r.n};if($('#modal').className)schAdd();};neis('schoolInfo',q).then(function(r){if(r.n||!q.LCTN_SC_NM)return done(r);delete q.LCTN_SC_NM;return neis('schoolInfo',q).then(done);}).catch(function(){schF=null;schAdd();toast('학교 찾기에 연결하지 못했어요');});}
function schPick(i){var x=schF&&schF.L[i];if(!x)return;S.schs[schK]={nm:clean(x.SCHUL_NM),meal:{},cal:[],vac:[],nc:{o:x.ATPT_OFCDC_SC_CODE,s:x.SD_SCHUL_CODE}};if(!S.area&&x.LCTN_SC_NM)SIDO.forEach(function(s){if(!S.area&&(SDN[s]===x.LCTN_SC_NM||x.LCTN_SC_NM.indexOf(s)===0))S.area=s;});schF=null;save();closeModal();setWx();render();toast('급식과 일정을 받고 있어요');schSync(true);}
/* 학년이 정해진 일정은 그 학년 아이에게만 */
function schDay(k){var o=[];schList().forEach(function(p){var n=S.kids.length>1&&p.k.length===1?p.k[0].name+' ':'';(p.c.cal||[]).forEach(function(e){if(e.d!==k)return;if(e.g){var w=p.k.filter(function(q){var m=/초(\d)/.exec(q.grade);return m&&e.g.indexOf(+m[1])>=0;});if(!w.length)return;if(w.length<S.kids.length)n=w[0].name+' ';}o.push({t:n+e.t});});(p.c.vac||[]).forEach(function(v){if(v.a===k)o.push({t:n+v.t+' 시작'});if(v.b===k)o.push({t:n+v.t+' 마지막 날'});});});return o;}
/* 날씨 */
function metC(s){return/snow|sleet/.test(s)?'snow':/rain|thunder/.test(s)?'rain':/clearsky/.test(s)?'clear':/fair|partly/.test(s)?'partly_cloudy':'cloudy';}
function setWx(){var si=mySi(),g=GEO[si];if(!g){S.wx=null;return;}if(S.wx&&S.wx.place!==si)S.wx=null;if(S.wx&&now()-new Date(S.wx.at)<2*36e5)return;if(setWx.b)return;setWx.b=1;
 getJ('https://api.met.no/weatherapi/locationforecast/2.0/complete?lat='+g[0]+'&lon='+g[1]).then(function(j){setWx.b=0;if(mySi()!==si){setWx();return;}var T=j.properties.timeseries,D={},K=[];T.forEach(function(x){var t=new Date(x.time),k=ds(t),d=D[k],i=x.data.instant.details.air_temperature,a=x.data.next_6_hours,b=x.data.next_1_hours||a;if(!d){d=D[k]={d:k,hi:-99,lo:99,p:0,mm:0,q:[]};K.push(k);}d.hi=Math.max(d.hi,i);d.lo=Math.min(d.lo,i);if(a&&a.details&&t.getHours()<=18&&a.details.air_temperature_max!==undefined){d.hi=Math.max(d.hi,a.details.air_temperature_max);d.lo=Math.min(d.lo,a.details.air_temperature_min);}
   if(b&&b.summary){var h=t.getHours();d.q.push([Math.abs(h-13),metC(b.summary.symbol_code)]);if(h>=7&&h<22)d.mm+=b.details&&b.details.precipitation_amount||0;if(/rain|snow/.test(d.q[d.q.length-1][1])&&h>=7&&h<22)d.w=d.q[d.q.length-1][1];}});
  var o=S.wx&&S.wx.days&&S.wx.days[0],days=K.map(function(k){var d=D[k];d.q.sort(function(a,b){return a[0]-b[0];});return{d:k,hi:Math.round(d.hi),lo:Math.round(d.lo),p:0,c:d.mm>=.8&&d.w?d.w:d.q.length?d.q[0][1]:'cloudy'};}).filter(function(d){return D[d.d].q.length;}).slice(0,8);if(o&&days[0]&&o.d===days[0].d){days[0].hi=Math.max(days[0].hi,o.hi);days[0].lo=Math.min(days[0].lo,o.lo);}
  var f=T[0].data;S.wx={at:new Date(now()).toISOString(),place:si,now:{t:Math.round(f.instant.details.air_temperature),c:metC((f.next_1_hours||f.next_6_hours).summary.symbol_code)},days:days};if(!DEMO)save();if(role)refresh();},function(){setWx.b=0;});}
/* 행사 맨 위 안내 */
function evAsk(){}function evAuto(){}
function evTop(){if(evr==='find')return vFind();if(!S.area)return'<div class="evq"><p>사는 곳을 고르면 우리 지역 행사도 볼 수 있어요.</p><button class="mid" data-a="tch">사는 곳 고르기</button></div>';return evr?'':'<div class="evq"><p>우리 동네의 작은 행사는 「바로 찾기」에서 더 볼 수 있어요.</p><button class="mid" data-a="evr" data-x="find">바로 찾기</button>'+(solo()?'':'<button class="mid" data-a="tch">지역 바꾸기</button>')+'</div>';}
/* 새 퀴즈, 행사: 하루 몇 번 다시 본다 */
var netAt=0;function netGo(){netAt=Date.now();var v='?t='+Math.floor(Date.now()/18e5);getJ('data/more.json'+v).then(function(o){MORE=o;extras();if(role)refresh();},function(){});getJ('data/evt.json'+v).then(function(o){if(o&&Array.isArray(o.L))EVDB=o;if(role)refresh();},function(){});setWx();schSync(false);}
function netTick(){if(Date.now()-netAt>3*36e5)netGo();else if(S.wx&&now()-new Date(S.wx.at)>2.2*36e5)setWx();}
/* 새 판이 올라오면 스스로 다시 연다. 1분마다 index.html에 적힌 파일 이름표를 견주고, 아무도 안 쓰는 때(1분 넘게 손대지 않고 게임, 퀴즈, 통화, 알람, 창이 없을 때)에만 연다.
   브라우저로 띄운 냉장고 태블릿은 다시 열면 알람 소리가 막히므로 화면을 다시 켰을 때만 연다. 앱은 괜찮다 */
function upSig(t){return(t.match(/[\w.]+\.(?:js|css)\?[0-9a-f]{8}/g)||[]).sort().join();}
var UPS='',upNew='',upAt=0,upIn=Date.now();
window.addEventListener('DOMContentLoaded',function(){/* 뒤에 오는 파일까지 다 읽힌 뒤에 센다 */UPS=upSig([].map.call(document.querySelectorAll('script[src],link[href]'),function(e){return e.getAttribute('src')||e.getAttribute('href');}).join(' '));});
function upBusy(){return talking||cur||window.G||window.CS||(window.dic&&dic.on)||quiz||tab==='set'||$('#modal').className||$('#game').className||$('#setup').className||isN||bedOn||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||'');}
function upTry(back){if(!upNew||!role||DEMO||upBusy())return;if(!back&&(Date.now()-lastTouch<6e4||(role==='board'&&!N)))return;
 try{var o=JSON.parse(sessionStorage.getItem('kb-up')||'[]');/* 같은 판으로 거듭 열지 않는다 */if(o[0]===upNew&&Date.now()-o[1]<9e5)return;sessionStorage.setItem('kb-up',JSON.stringify([upNew,Date.now()]));}catch(e){return;}save();location.reload();}
function upTick(back){if(Date.now()-upAt<(back?1e4:5e4))return upTry(back);upAt=Date.now();fetch('index.html?u='+upAt,{cache:'no-store'}).then(function(r){return r.ok?r.text():'';}).then(function(t){var s=upSig(t);upNew=s&&UPS&&s!==UPS?s:'';upTry(back);}).catch(function(){});}
document.addEventListener('visibilitychange',function(){if(document.hidden)upIn=Date.now();else if(Date.now()-upIn>3e4)upTick(true);});
/* 앱으로 설치 */
var INST=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();INST=e;var b=$('#ibtn');if(b)b.hidden=false;});
function instGo(){if(!INST)return;INST.prompt();INST=null;var b=$('#ibtn');if(b)b.hidden=true;}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});

/* 날마다 더해지는 목소리: data/voice/<열쇠>.mp3 */
voDaily=function(k){return fetch('data/voice/'+k+'.mp3').then(function(r){return r.ok?r.blob():null;});};
