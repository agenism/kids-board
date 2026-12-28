/* 가족 앱: 여러 기기를 하나로 맞춘다. 가족 열쇠(FAMC)가 있는 기기에서만 켜진다. 없으면 이 파일은 아무 일도 하지 않는다.
   저장소: 가족이 만든 Firebase 실시간 데이터베이스(REST와 EventSource). 자리 /f/<열쇠에서 만든 이름>/k/<항목>, 값 {n,c}는 AES-GCM으로 잠근 글이라 저장소에서는 읽을 수 없다.
   항목 이름: b_<S의 항목>, l_<날짜>. 열쇠는 앱 안(N.family())이나, #fam= 주소로 받은 기기의 kb-fam에 있다 */
var FAM=null;
(function(){
 var C=null;function rd(t){try{var o=JSON.parse(t);return o&&/^https:\/\/[\w.-]+(:\d+)?$|^http:\/\/127\.0\.0\.1:\d+$/.test(o.u)&&/^[0-9a-f]{40,64}$/.test(o.s)?{u:o.u,s:o.s}:null;}catch(e){return null;}}
 if(window.Native&&Native.family)C=rd(Native.family());
 var m=/^#fam=([\w-]+)$/.exec(location.hash);if(!C&&m){try{C=rd(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')));}catch(e){}if(C)try{localStorage.setItem('kb-fam',JSON.stringify(C));history.replaceState(null,'',location.pathname);}catch(e){}}
 if(!C)C=rd(ls0('kb-fam'));if(!C||!window.crypto||!crypto.subtle||!window.EventSource)return;
 function ls0(k){try{return localStorage.getItem(k);}catch(e){return null;}}
 var SKIP={fired:1,cast:1,vol:1,wx:1,log:1,story:1,v:1,mine:1},key=null,url='',known={},pend={},busy={},es=null,first=null,live=false,tm=0,saveT=0;
 var TE=new TextEncoder(),TD=new TextDecoder();
 function hex(u){return Array.prototype.map.call(u,function(b){return('0'+b.toString(16)).slice(-2);}).join('');}
 function b6(u){var s='',i;for(i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s);}
 function un(t){var b=atob(t),u=new Uint8Array(b.length),i;for(i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
 function sha(t){return crypto.subtle.digest('SHA-256',TE.encode(t)).then(function(b){return new Uint8Array(b);});}
 function units(){var u={},k;for(k in S)if(!SKIP[k])u['b_'+k]=JSON.stringify(S[k]);for(k in S.log)if(/^\d{4}-\d\d-\d\d$/.test(k))u['l_'+k]=JSON.stringify(S.log[k]);return u;}
 function keep(){try{localStorage.setItem('kb-data',JSON.stringify(S));localStorage.setItem('kb-pend',JSON.stringify(Object.keys(pend).concat(Object.keys(busy))));}catch(e){}}
 function push(p){if(busy[p]||!key||!known[p])return;var j=known[p],iv=crypto.getRandomValues(new Uint8Array(12));busy[p]=1;delete pend[p];
  crypto.subtle.encrypt({name:'AES-GCM',iv:iv,additionalData:TE.encode(p)},key,TE.encode(j)).then(function(c){return fetch(url+'/'+p+'.json?print=silent',{method:'PUT',body:JSON.stringify({n:b6(iv),c:b6(new Uint8Array(c))})});}).then(function(r){if(!r.ok)throw new Error(r.status);delete busy[p];if(pend[p])push(p);else keep();FAM.bad=0;},function(){delete busy[p];pend[p]=1;keep();FAM.bad=(FAM.bad||0)+1;if(FAM.bad===3)toast('다른 기기에 전하지 못했어요. 인터넷을 확인해 주세요',3500);clearTimeout(tm);tm=setTimeout(flush,12000);});}
 function flush(){for(var p in pend)push(p);}
 function open1(p,r){if(!r||typeof r.n!=='string'||typeof r.c!=='string')return Promise.resolve(null);return crypto.subtle.decrypt({name:'AES-GCM',iv:un(r.n),additionalData:TE.encode(p)},key,un(r.c)).then(function(b){return TD.decode(b);}).catch(function(){return null;});}
 /* 받은 것 넣기. 이 기기에서 아직 못 보낸 항목은 이 기기 것을 지킨다 */
 function put(p,j){if(j===null||pend[p]||busy[p]||known[p]===j)return false;var v,k=p.slice(2);try{v=clean(JSON.parse(j));}catch(e){return false;}
  if(p[0]==='l'){if(!/^\d{4}-\d\d-\d\d$/.test(k)||!v||typeof v!=='object')return false;S.log[k]=v;}
  else{var d=defaults();if(!(k in d)||SKIP[k])return false;if(d[k]!==null&&v!==null&&(typeof v!==typeof d[k]||Array.isArray(v)!==Array.isArray(d[k])))return false;if(v===null&&d[k]!==null)return false;
   if(k==='kids'){if(!v.length||v.length>2||!v.every(function(q,i){return q&&q.id===(i?'i':'w')&&q.name&&q.week&&q.ck;}))return false;v.forEach(function(q){q.bank=bankOf(q.grade);});}
   S[k]=v;}
  known[p]=j;return p;}
 function took(L){L=L.filter(Boolean);if(!L.length)return;keep();if(L.indexOf('b_kids')>=0)gateKids();if(role){refresh();sync();}wid();}
 function all(o,part){o=o||{};var K=Object.keys(o);Promise.all(K.map(function(p){return open1(p,o[p]).then(function(j){return[p,j];});})).then(function(R){var bad=R.length&&R.every(function(x){return x[1]===null;});
   if(!live&&!part){live=true;
    if(!K.length){var sd=null;try{sd=window.Native&&Native.seed?JSON.parse(Native.seed()):null;}catch(e){}if(first&&sd&&merge(sd))first('seed');else if(first){live=false;$('#gmsg').textContent='아직 우리 집 내용이 없어요. 태블릿에서 먼저 앱을 열어 주세요.';return;}known={};pend={};var u=units();for(var p in u){known[p]=u[p];pend[p]=1;}flush();wid();}
    else if(bad){live=false;$('#gmsg').textContent='우리 집 열쇠가 맞지 않아요. 앱을 다시 설치해 주세요.';return;}
    else{took(R.map(function(x){return put(x[0],x[1]);}));var w=units();for(var q in w)if(!(q in known))known[q]=w[q];FAM.out();flush();}
    if(first){var f=first;first=null;f();}return;}
   took(R.map(function(x){return put(x[0],x[1]);}));});}
 function listen(){if(es)es.close();es=new EventSource(url+'.json');
  es.addEventListener('put',function(e){var m=JSON.parse(e.data),p=m.path;if(p==='/')all(m.data);else if(/^\/[bl]_[\w-]+$/.test(p)){var o={};o[p.slice(1)]=m.data;if(m.data)all(o,1);}});
  es.addEventListener('patch',function(e){var m=JSON.parse(e.data);if(m.path==='/')all(m.data,1);});
  es.addEventListener('cancel',function(){es.close();setTimeout(listen,30000);});
  es.onerror=function(){FAM.up=false;if(es.readyState===2){clearTimeout(listen.t);listen.t=setTimeout(listen,10000);}};es.onopen=function(){FAM.up=true;flush();};}
 FAM={up:false,cfg:C,out:function(){if(!live)return;var u=units(),p,n=0;for(p in u)if(u[p]!==known[p]){known[p]=u[p];pend[p]=1;n++;}if(n){keep();flush();wid();}},
  start:function(cb){first=cb||null;if(!first){known=units();try{(JSON.parse(ls0('kb-pend'))||[]).forEach(function(p){if(known[p])pend[p]=1;});}catch(e){}}
   Promise.all([sha(C.s+'|f'),sha(C.s+'|fk'),sha(C.s+'|call')]).then(function(r){url=C.u+'/f/'+hex(r[0])+'/k';var q=hex(r[2]).slice(0,40);ls('kb-callkey',q);ls('kb-callp',q);return crypto.subtle.importKey('raw',r[1],'AES-GCM',false,['encrypt','decrypt']);}).then(function(k){key=k;listen();});
   if(first)setTimeout(function(){if(first)$('#gmsg').textContent='우리 집 내용을 아직 못 불러왔어요. 인터넷을 확인해 주세요. 연결되면 바로 열려요.';},12000);wid();},
  link:function(){return LINK+'#fam='+btoa(JSON.stringify(C)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');},
  set:function(){return'<h3>다른 기기 연결</h3><div class="fr"><button class="mid" data-a="famqr">아이폰, 컴퓨터 연결하기</button><span class="hint">'+(this.up?'지금 다른 기기와 맞춰지고 있어요':'인터넷에 연결되면 맞춰져요')+'</span></div>';}};
 CACT.famqr=function(){needPin(function(){modal('<div class="evm"><div><h2>다른 기기 연결</h2><p>컴퓨터나 아이폰에서 보드 주소를 열고 「가족 암호가 있어요」에 암호를 넣거나, 이 QR이나 주소로 열면 같은 보드를 쓸 수 있어요.</p><p class="hint">이 QR이 있으면 우리 집 내용을 모두 보고 고칠 수 있어요. 가족에게만 보여 주세요.</p><button class="big" data-a="famcp">주소 복사</button></div><div class="qr">'+evQR(FAM.link())+'<small>카메라로 비추면 열려요</small></div></div><button class="big ghost" data-a="mx">닫기</button>');});};
 CACT.famcp=function(){try{navigator.clipboard.writeText(FAM.link()).then(function(){toast('복사했어요');},function(){toast('복사하지 못했어요. QR을 써 주세요');});}catch(e){toast('복사하지 못했어요. QR을 써 주세요');}};
 window.addEventListener('online',function(){if(key){listen();flush();}});
 document.addEventListener('visibilitychange',function(){if(!document.hidden&&key&&(!es||es.readyState!==1))listen();});
})();
/* 홈 화면 위젯에 줄 8일치: 학원, 급식, 일정, 별, 오늘 체크 수 */
var widT=0;function wid(){if(!window.Native||!Native.setWidget||DEMO||isNew||!role)return;clearTimeout(widT);widT=setTimeout(widGo,1500);}
function widGo(){widT=0;try{var D={},i,t=ds(now());for(i=0;i<8;i++){var d=addD(now(),i),k=ds(d),c=null;S.kids.forEach(function(q){var x=schOf(q.id);if(!c&&x&&x.meal&&x.meal[k])c=x;});
 var L=S.kids.map(function(q){var a=items(q,d).filter(isAc).map(function(x){return[x.t,(+x.t.slice(0,2)<12?'오전 ':'오후 ')+kt(x.t).replace(/<[^>]*>/g,'').trim().replace(/^(오전|오후)\s*/,''),x.n];});return[q.name,a.map(function(x){return x[2]+' '+x[1].replace(/^(오전|오후)\s*/,'');}).join(', ')||'학원 없음',a];});
 D[k]={h:(d.getMonth()+1)+'월 '+d.getDate()+'일 '+DOW[d.getDay()]+'요일',y:d.getDate()+'일 '+DOW[d.getDay()],k:L,m:c?c.meal[k].map(function(x){return x.split('|')[0];}).slice(0,6).join(', '):'',e:dayEv(d).slice(0,2).join(', ')};}
 var C=[],j,q;for(j=0;j<120&&C.length<4;j++){q=addD(now(),j);var L2=schEv(ds(q));if(L2.length)C.push([(q.getMonth()+1)+'/'+q.getDate()+' '+DOW[q.getDay()],L2.join(', ')]);}
 var G=S.log[t]||{},O={d:D,sc:C,day:t,st:S.kids.map(function(q){return S.stars[q.id];}),tot:S.kids.map(function(q){return q.ck.am.length+q.ck.pm.length+q.ck.ev.length;}),dn:S.kids.map(function(q){return Object.keys(G[q.id]||{}).filter(function(x){return x.indexOf('ck:')===0;}).length;})};/* 예전 가족 앱의 위젯은 날짜가 맨 바깥에 있어야 읽는다 */if(!Native.joinFamily)for(i in D)O[i]=D[i];Native.setWidget(JSON.stringify(O));}catch(e){}}
/* 앱을 금방 닫아도 위젯에 넘긴다 */
document.addEventListener('visibilitychange',function(){if(document.hidden&&widT){clearTimeout(widT);widGo();}});
/* 브라우저에서 가족 암호로 연결하기(앱의 Vault.java와 같은 방식): 암호에서 만든 긴 이름으로 잠긴 꾸러미를 받아 이 브라우저 안에서 열고, 가족 열쇠만 남긴다. 암호는 저장하지 않는다 */
var FDB='https://home-board-f3ca4-default-rtdb.asia-southeast1.firebasedatabase.app';
CACT.famjoin=function(){modal('<h2>가족 암호</h2><p>이미 만들어 둔 가족 보드가 있는 집만 써요. 연결하면 이 브라우저에 넣어 둔 내용은 가족 보드 내용으로 바뀌어요.</p><p><input type="text" id="famc" placeholder="ABCD-EFGH-JKLM" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20"></p><p class="hint" id="famm"></p><button class="big" data-a="famgo">연결하기</button> <button class="big ghost" data-a="mx">닫기</button>');$('#famc').focus();};
CACT.famgo=function(){var b=$('[data-a=famgo]'),m=$('#famm'),p=$('#famc').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(b.disabled)return;if(p.length<12){m.textContent='암호는 12글자예요.';return;}
 var T=new TextEncoder(),pk,un=function(t){var s=atob(t),u=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},bits=function(salt){return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-1',salt:salt,iterations:200000},pk,256);},no=function(t){b.disabled=false;m.textContent=t;};
 b.disabled=true;m.textContent='확인하고 있어요. 잠시만 기다려 주세요.';
 crypto.subtle.importKey('raw',T.encode(p),'PBKDF2',false,['deriveBits']).then(function(k){pk=k;return bits(T.encode('kids-board-id'));}).then(function(r){return fetch(FDB+'/p/'+Array.prototype.map.call(new Uint8Array(r),function(x){return('0'+x.toString(16)).slice(-2);}).join('')+'.json').catch(function(){throw'net';});}).then(function(r){if(r.status===401||r.status===403)throw'bad';if(!r.ok)throw'net';return r.json();})
 .then(function(t){if(!t)throw'bad';var o=un(t);return bits(o.slice(0,16)).then(function(r){return crypto.subtle.importKey('raw',r,'AES-GCM',false,['decrypt']);}).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:o.slice(16,28)},k,o.slice(28));});})
 .then(function(d){var f=JSON.parse(JSON.parse(new TextDecoder().decode(d)).family);if(!/^https:\/\//.test(f.u)||!/^[0-9a-f]{64}$/.test(f.s))throw'bad';Object.keys(localStorage).forEach(function(k){if(k.indexOf('kb-')===0)localStorage.removeItem(k);});window.save=function(){};localStorage.setItem('kb-fam',JSON.stringify({u:f.u,s:f.s}));location.reload();})
 .catch(function(e){no(e==='net'?'인터넷에 연결되지 않았어요. 잠시 뒤에 다시 해 주세요.':'암호가 맞지 않아요. 글자를 다시 확인해 주세요.');});};
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='famc')CACT.famgo();});
/* 안드로이드 앱 껍데기(Native)와 잇기 */
(function(){var N0=window.Native;if(!N0)return;
 var after=function(f){document.addEventListener('DOMContentLoaded',f);};
 /* 웹뷰에는 기기 목소리가 없어서 앱이 대신 말한다 */
 if(!window.speechSynthesis){var W={},n=1e6;window.SpeechSynthesisUtterance=function(t){this.text=t;};
  Object.defineProperty(window,'speechSynthesis',{value:{speak:function(u){if(u.volume===0||!String(u.text).trim())return;var i=++n;W={};W[i]=u;N0.speakL(String(u.text),u.lang==='en-US'?'en':'ko',u.pitch||1,u.rate||1,i);if(u.onstart)setTimeout(u.onstart,0);},cancel:function(){W={};N0.stopSpeak();},getVoices:function(){return[];}}});
  after(function(){var o=window.onSpoken;window.onSpoken=function(i){if(i>1e6){var u=W[i];delete W[i];if(u&&u.onend)u.onend();}else if(o)o(i);};});}
 /* 우리 집 이름 녹음 */
 after(function(){var s0=window.save;window.save=function(){s0.apply(window,arguments);wid();};});setInterval(wid,6e5);
 CACT.famjoin=function(){N0.joinFamily();};
 try{var h=JSON.parse(N0.homeVoice());for(var k in h.vox)VOX[k]=h.vox[k];after(function(){for(var g in h.gof)GOF[g]=h.gof[g];});}catch(e){}
 window.appTab=function(x){if(!x||!role||cur||CS||bedOn||(solo()&&x==='set'))return;closeModal();lastTouch=Date.now();A.tab(x);};
 window.appBack=function(){if(CS||cur)return 1;if($('#modal').className){closeModal();return 1;}if(window.G){gStop();return 1;}if($('#game').className){A.gclose();return 1;}if(role&&tab!=='today'){A.tab('today');return 1;}return role==='board'?1:0;};
 var r0=null;setInterval(function(){if(role!==r0){r0=role;if(role){N0.mode(role);sync();wid();var t=N0.startTab();if(t)appTab(t);}}},400);
})();
