var EVT=true;
var EVR=[],EVC=[['','모두'],['cont','대회·공모전'],['camp','캠프'],['edu','교육·특강'],['show','공연·전시'],['sport','체육·놀이'],['like','하고 싶어요']];
var evr='',evc='',evk='',evT={};
function evName(L,x){for(var i=0;i<L.length;i++)if(L[i][0]===x)return L[i][1];return'';}
function evDays(d){var n=now(),a=d.split('-');return Math.round((new Date(+a[0],a[1]-1,+a[2])-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);}
function evD(d){var a=d.split('-');return(+a[1])+'/'+(+a[2]);}
function evDL(d){var a=d.split('-');return(+a[1])+'월 '+(+a[2])+'일('+DOW[new Date(+a[0],a[1]-1,+a[2]).getDay()]+')';}
function evSt(e){var td=ds(now()),end=e.d2||e.d1||'';if(e.a2){if(e.a2<td)return null;if(e.a1&&e.a1>td)return{s:2,k:evDays(e.a1),b:evD(e.a1),l:'신청 시작'};var n=evDays(e.a2);return{s:1,k:n,b:n===0?'오늘':n===1?'내일':'D-'+n,l:n<2?'마감':'신청 마감',hot:n<=3,soon:n>3&&n<=7};}
 if(e.a1&&e.a1>td)return{s:2,k:evDays(e.a1),b:evD(e.a1),l:'신청 시작'};if(end&&end<td)return null;
 if(e.d1&&e.d1>td)return{s:3,k:evDays(e.d1),b:evD(e.d1),l:e.a1?'시작':'여는 날'};return{s:3,k:end?evDays(end):900,b:end?'~'+evD(end):'언제나',l:end?'까지':''};}
function evLikes(e){var v=S.evs[e.id]||{};return S.kids.filter(function(q){return v[q.id];});}
function evList(){var who=solo()?role:evk;return((EVD()&&EVD().L)||[]).map(function(e){return{e:e,s:evSt(e)};}).filter(function(x){var e=x.e;if(!x.s)return false;if(evr&&e.r!==evr)return false;if(evc==='like'?!evLikes(e).length:evc&&e.c!==evc)return false;return!who||!e.k||!e.k.length||e.k.indexOf(who)>=0;}).sort(function(a,b){return a.s.s-b.s.s||a.s.k-b.s.k;});}
function evWho(e){return e.r==='me'?e.o||mySi():(e.r==='kr'?'전국':e.si||'')+(e.o?' · '+e.o:'');}
function evWhen(e,s){var td=ds(now()),a=s.s===2?evDL(e.a1)+(e.ah?' '+e.ah:'')+'부터 신청':s.s===1?evDL(e.a2)+'까지 신청':'',d=e.d1?(e.d1<td&&e.d2?evDL(e.d2)+'까지 해요':evDL(e.d1)+(e.d2&&e.d2!==e.d1?'부터':'')+(a?' 시작':'')):'';if(s.s===3)return d||(e.d2?evDL(e.d2)+'까지 해요':'언제나');return a;}
function evCard(x){var e=x.e,s=x.s,nw=e.ad&&evDays(e.ad)>=-2,lk=evLikes(e);return'<button class="ev s'+s.s+(s.hot?' hot':s.soon?' soon':'')+'" data-a="evo" data-x="'+esc(e.id)+'"><span class="eb"><b>'+s.b+'</b><small>'+s.l+'</small></span><span class="et"><em class="ew">'+(nw?'<i class="enw">새 소식</i>':'')+'<u class="r'+e.r+'">'+esc(evWho(e))+'</u></em><strong>'+esc(e.t)+'</strong><em>'+esc([e.g,e.p].filter(Boolean).join(' · '))+'</em><em class="ed">'+esc(evWhen(e,s))+'</em></span>'+(lk.length?'<span class="el">'+lk.map(function(q){return face(q.id);}).join('')+'</span>':'')+'</button>';}
function vEvt(){evRef();var L=evr==='find'?[]:evList(),at=EVD()&&EVD().at,pill=function(a,O,v){return'<div class="pill ep">'+O.map(function(o){return'<button data-a="'+a+'" data-x="'+o[0]+'" class="'+(v===o[0]?'on':'')+'">'+o[1]+'</button>';}).join('')+'</div>';};
 var h='<div class="evp"><div class="evh">'+pill('evr',EVR,evr)+(solo()?'':'<div class="pill ep kp"><button data-a="evk" data-x="" class="'+(evk?'':'on')+'">둘 다</button>'+S.kids.map(function(q){return'<button data-a="evk" data-x="'+q.id+'" class="k'+q.id+(evk===q.id?' on':'')+'">'+esc(q.name)+'</button>';}).join('')+'</div>')+(at?'<p class="hint">'+evDL(at.slice(0,10))+' 업데이트</p>':'')+'</div>'+(evr==='find'?'':'<div class="evh">'+pill('evc',EVC,evc)+'</div>')+'<div class="evb">'+evTop();
 if(evr==='find')return h+'</div></div>';
 if(!L.length)h+='<p class="evn">'+(evc==='like'?'아직 없어요. 행사를 누르고 하고 싶은 것을 골라 보세요.':at?'지금은 여기에 맞는 소식이 없어요. 날마다 새로 찾아 올려요.':'첫 소식을 모으고 있어요.')+'</p>';
 var H=L.filter(function(x){return x.s.hot;});L=L.filter(function(x){return!x.s.hot;});
 var G=evr||!S.area?[]:[['우리 동네',L.filter(function(x){return x.e.r==='me'||x.e.r==='si';})]],rest=G.length?L.filter(function(x){return x.e.r!=='me'&&x.e.r!=='si';}):L;
 G=G.concat([['지금 신청할 수 있어요',rest.filter(function(x){return x.s.s===1;})],['곧 신청이 시작돼요',rest.filter(function(x){return x.s.s===2;})],['날짜 맞춰 가면 돼요',rest.filter(function(x){return x.s.s===3;})]]);
 if(H.length)G.unshift(['마감이 얼마 안 남았어요',H]);
 G.forEach(function(g){if(g[1].length)h+='<h3>'+g[0]+' <small>'+g[1].length+'</small></h3><div class="evg">'+g[1].map(evCard).join('')+'</div>';});
 return h+'</div></div>';}
function evQR(u){try{var q=qrcode(0,'L');q.addData(unescape(encodeURIComponent(u)));q.make();return q.createSvgTag({cellSize:4,margin:8,scalable:true});}catch(e){return'';}}
function evFind(id){return((EVD()&&EVD().L)||[]).filter(function(e){return e.id===id;})[0];}
function evPlan(e){var td=ds(now()),L=[],t=e.t.slice(0,24);if(e.a1&&e.a1>=td)L.push([e.a1,'[신청 시작] '+t+(e.ah?' '+e.ah:'')]);else if(e.a2&&e.a2>=td)L.push([e.a2,'[신청 마감] '+t]);if(e.d1&&e.d1>=td)L.push([e.d1,t]);return L;}
function evAdded(e){var P=evPlan(e);return P.length&&P.every(function(p){return(S.events[p[0]]||[]).some(function(v){return v.t===p[1];});});}
function evModal(id){var e=evFind(id);if(!e)return;var s=evSt(e)||{},u=/^https?:\/\//.test(e.u||'')?e.u:'',phone=role!=='board',R=[];
 if(e.a1||e.a2)R.push(['신청',(e.a1&&e.a1>=ds(now())?evDL(e.a1)+(e.ah?' '+e.ah:'')+'부터 ':'')+(e.a2?evDL(e.a2)+'까지':'')]);
 if(e.dt||e.d1)R.push(['날짜',e.dt||evDL(e.d1)+(e.d2&&e.d2!==e.d1?'부터 '+evDL(e.d2)+'까지':'')]);if(e.g)R.push(['대상',e.g]);if(e.w)R.push(['장소',e.w]);if(e.p)R.push(['비용',e.p]);if(e.o&&(e.w||'').indexOf(e.o)<0)R.push(['여는 곳',e.o]);
 modal('<div class="evm"><div><h2>'+esc(e.t)+'</h2>'+(e.n?'<p>'+esc(e.n)+'</p>':'')+'<dl>'+R.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>';}).join('')+'</dl>'+(e.x&&e.x.length?'<ul>'+e.x.map(function(t){return'<li>'+esc(t)+'</li>';}).join('')+'</ul>':'')+'</div>'+(u&&!phone?qrBox(u):'')+'</div><div class="fr">'+(solo()?[kid(role)]:S.kids).map(function(q){var on=(S.evs[e.id]||{})[q.id];return'<button class="mid tgl k'+q.id+(on?' on':'')+'" data-a="evl" data-k="'+q.id+'" data-x="'+esc(e.id)+'">'+esc(q.name)+' '+(on?'하고 싶어요 ✓':'하고 싶어요')+'</button>';}).join('')+(evPlan(e).length?'<button class="mid" data-a="evc2" data-x="'+esc(e.id)+'">'+(evAdded(e)?'월간 일정에 넣었어요 ✓':'월간 일정에 넣기')+'</button>':'')+'</div><div class="evf"><p class="hint">자리가 먼저 차거나 바뀔 수 있어요. 신청 전에 공식 안내를 확인하세요.</p>'+(u&&phone?'<a class="big evu" href="'+esc(u)+'" target="_blank" rel="noopener">신청 페이지 열기</a>':'')+'<button class="big" data-a="mx">닫기</button></div>');evFit();}
function evFit(){var m=$('.mb'),z=1;if(!m||document.body.classList.contains('nar'))return;m.className='mb wide';while(m.scrollHeight>m.clientHeight+1&&z>.72){z-=.04;m.style.setProperty('--ez',z);}}
function evLike(id,k){var v=S.evs[id]=S.evs[id]||{};if(v[k])delete v[k];else v[k]=1;if(!Object.keys(v).length)delete S.evs[id];save();render();evModal(id);}
function evCal(id){var e=evFind(id);if(!e)return;var on=evAdded(e);evPlan(e).forEach(function(p){var L=S.events[p[0]]=S.events[p[0]]||[],i=-1;L.forEach(function(v,j){if(v.t===p[1])i=j;});if(on){if(i>=0)L.splice(i,1);}else if(i<0)L.push({t:p[1]});});save();render();evModal(id);toast(on?'일정에서 뺐어요':'월간 일정에 넣었어요');}
function qrBox(u){return'<div class="qr">'+evQR(u)+'<small>폰 카메라로 비추면<br>신청 페이지가 열려요</small><a class="mid" href="'+esc(u)+'" target="_blank" rel="noopener">태블릿에서 열기</a></div>';}
function linkModal(t,p,u){modal('<div class="evm"><div><h2>'+esc(t)+'</h2><p>'+esc(p)+'</p></div>'+(role==='board'?qrBox(u).replace('신청 페이지가','안내 페이지가'):'')+'</div><div class="evf"><p class="hint"></p>'+(role==='board'?'':'<a class="big evu" href="'+esc(u)+'" target="_blank" rel="noopener">안내 페이지 열기</a>')+'<button class="big" data-a="mx">닫기</button></div>');}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[target=_blank]');if(!a||tab!=='evt')return;var b=$('.evb');ls('board-evb',JSON.stringify({t:Date.now(),r:evr,c:evc,k:evk,y:b?b.scrollTop:0}));},true);
function evBack(){var v=null;try{v=JSON.parse(ls('board-evb')||'null');}catch(e){}ls('board-evb','');if(!v||Date.now()-v.t>18e5)return;tab='evt';evr=v.r;evc=v.c;evk=v.k;tabAt=lastTouch=Date.now();var n=0,f=function(){var b=$('.evb');if(tab!=='evt'||n++>20)return;if(b&&b.scrollHeight-b.clientHeight>=v.y)b.scrollTop=v.y;else setTimeout(f,250);};setTimeout(f,50);}

/* 공유용 행사: 전국·시도 소식은 data/evt.json */
var EVDB=null,evB=false,NEAR={'서울':['경기','인천'],'경기':['서울','인천'],'인천':['서울','경기'],'대전':['세종','충남','충북'],'세종':['대전','충남','충북'],'부산':['울산','경남'],'울산':['부산','경남'],'경남':['부산','울산'],'대구':['경북'],'경북':['대구'],'광주':['전남'],'전남':['광주'],'충남':['대전','세종'],'충북':['세종','대전']};
function mySi(){return String(S.area||'').split(' ')[0];}
function EVD(){var si=mySi(),nr=NEAR[si]||[],ks=function(l){return l&&l.length?S.kids.filter(function(q){return l.indexOf(q.bank)>=0;}).map(function(q){return q.id;}):S.kids.map(function(q){return q.id;});};
 var A=(EVDB&&EVDB.L||[]).filter(function(e){var s=e.si||'전국';if(e.ar&&!e.ar.some(function(x){return String(S.area).indexOf(x)>=0;}))return false;return s==='전국'||s===si||nr.indexOf(s)>=0;}).map(function(e){var o=clone(e);o.r=(e.si||'전국')==='전국'?'kr':e.si===si?'si':'nr';o.k=ks(e.l);return o;}).filter(function(e){return e.k.length;});
 var M=(S.mine.L||[]).filter(function(e){return S.mine.area===S.area;}).map(function(e){var o=clone(e);o.r='me';o.k=ks(e.l);return o;}).filter(function(e){return e.k.length;});
 return{at:EVDB&&EVDB.at||S.mine.at,L:M.concat(A)};}
function evRef(){var g=String(S.area||'').split(' ').slice(1).join(' '),si=mySi();EVR=[['','전체']];if(si){EVR.push(['si',si]);if(NEAR[si])EVR.push(['nr','가까운 곳']);}EVR.push(['kr','전국'],['find','바로 찾기']);if(!EVR.some(function(x){return x[0]===evr;}))evr='';}
