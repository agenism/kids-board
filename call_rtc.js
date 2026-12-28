/* 깃허브판의 통화 통로: 일반 영상통화(WebRTC). 영상과 소리는 두 기기 사이에서 암호로 잠겨 오간다.
   처음 서로를 찾는 신호만 공개 무료 서버(PeerJS, 0.peerjs.com)를 거친다. 신호도 이 집의 열쇠(QR에 든 값)로 잠가서 서버는 읽지 못하고, 열쇠가 없는 사람은 전화할 수 없다.
   열쇠: 태블릿은 localStorage kb-callkey, 폰은 kb-callp. 태블릿에서 QR을 새로 만들면 예전 폰은 끊어진다 */
var cRm=false;
(function(){
 var ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']},{urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}];
 var pj=null,up=false,mode='',sec='',key=null,base='',myId='',tok='',wait=2,wT=0,P={},seen={},gen=0,hiT=0,ln=null,lnT=0;
 var ph=hex(rnd(5));
 function rnd(n){return crypto.getRandomValues(new Uint8Array(n));}
 function hex(u){return Array.prototype.map.call(u,function(b){return('0'+b.toString(16)).slice(-2);}).join('');}
 function b6(u){var s='';u.forEach(function(b){s+=String.fromCharCode(b);});return btoa(s);}
 function un(t){var b=atob(t),u=new Uint8Array(b.length),i;for(i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
 function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return new Uint8Array(b);});}
 function okS(s){return typeof s==='string'&&/^[0-9a-f]{40}$/.test(s);}
 function off(){gen++;clearTimeout(wT);if(pj){var q=pj;pj=null;try{q.destroy();}catch(e){}}ln=null;up=false;P={};}
 /* 지금 이 기기가 할 일: 태블릿이면 기다리고, 폰이면 태블릿을 찾는다 */
 function want(){if(!window.Peer||!window.crypto||!crypto.subtle||!window.RTCPeerConnection||DEMO)return'';var a=ls('kb-callkey'),b=ls('kb-callp');/* 가족 보드를 컴퓨터 브라우저에서 태블릿 모양으로 열어 두면 진짜 태블릿 앱의 전화를 가로채므로, 그때는 폰처럼 붙는다 */if(!cRm&&role==='board'&&!(window.FAM&&!window.Native))return okS(a)?'t'+a:'';return(cRm||role)&&okS(b)?'p'+b:'';}
 function sync(){var w=want();if(w===mode+sec)return;off();mode=w.slice(0,1);sec=w.slice(1);key=null;if(!w){cStat();return;}var g=gen;wait=2;
  Promise.all([sha(sec+'|id'),sha(sec+'|key'),sha(sec+'|tok|'+mode+(mode==='p'?ph:''))]).then(function(r){return crypto.subtle.importKey('raw',r[1],'AES-GCM',false,['encrypt','decrypt']).then(function(k){if(g!==gen)return;key=k;base='kb'+hex(r[0]).slice(0,28);tok=hex(r[2]).slice(0,20);/* 새로고침해도 같은 이름을 바로 다시 쓰게 */myId=mode==='t'?base+'t':base+'p'+ph;conn();});}).catch(function(){});}
 /* 서로 찾기: PeerJS(peerjs.min.js, MIT). 폰이 태블릿에 글 통로를 하나 열어 두고, 모든 글은 그 위에 한 번 더 잠가서 보낸다 */
 function conn(){var g=gen,q;clearTimeout(wT);if(!key||pj)return;try{q=pj=new Peer(myId,Object.assign({debug:0,token:tok,config:{iceServers:ICE}},window.KBPS||{}));}catch(e){pj=null;again();return;}
  q.on('open',function(){if(pj!==q)return;up=true;wait=2;link();cStat();});
  q.on('connection',function(c){if(pj!==q||mode!=='t'||c.peer.indexOf(base+'p')!==0){c.close();return;}wire(c);});
  q.on('disconnected',function(){if(pj!==q||q.destroyed)return;up=false;cStat();setTimeout(function(){if(pj===q&&!q.destroyed&&q.disconnected)try{q.reconnect();}catch(e){}},wait*1e3);wait=Math.min(60,wait*2);});
  q.on('error',function(e){if(pj!==q)return;if(e.type==='peer-unavailable'){ln=null;return;}if(q.destroyed||/unavailable-id|invalid|ssl|browser/.test(e.type)){pj=null;up=false;try{q.destroy();}catch(x){}cStat();if(g===gen)again();}});}
 function wire(c){c.on('data',function(d){got(c,d);});c.on('open',function(){if(mode==='p')hi();});var end=function(){if(ln===c)ln=null;if(P[c.peer]&&P[c.peer].c===c){delete P[c.peer];cStat();}};c.on('close',end);c.on('error',end);}
 /* 폰: 태블릿을 찾는다. 꺼져 있으면 20초마다 다시 */
 function link(){if(mode!=='p'||!pj||!up||document.hidden&&!CS)return;if(ln&&(ln.open||Date.now()-lnT<15e3))return;if(ln)try{ln.close();}catch(e){}lnT=Date.now();ln=pj.connect(base+'t',{reliable:true});if(ln)wire(ln);}
 function again(){clearTimeout(wT);wT=setTimeout(conn,wait*1e3);wait=Math.min(60,wait*2);}
 function chan(to){return mode==='p'?ln:P[to]&&P[to].c;}
 function send(to,m){var ch=chan(to);if(!key||!ch||!ch.open)return;seal(ch,to,m);}
 function seal(ch,to,m){var iv=rnd(12);crypto.subtle.encrypt({name:'AES-GCM',iv:iv,additionalData:new TextEncoder().encode(myId+'>'+to)},key,new TextEncoder().encode(JSON.stringify({t:Date.now(),m:m}))).then(function(c){if(ch.open)ch.send({n:b6(iv),c:b6(new Uint8Array(c))});}).catch(function(){});}
 function got(ch,p){var f=ch.peer;if(!key||!p||typeof p.n!=='string'||typeof p.c!=='string'||p.c.length>9e4||seen[p.n])return;var r=mode==='t'?(f.indexOf(base+'p')===0?'edit':''):(f===base+'t'?'board':'');if(!r)return;var iv,c;try{iv=un(p.n);c=un(p.c);}catch(e){return;}
  crypto.subtle.decrypt({name:'AES-GCM',iv:iv,additionalData:new TextEncoder().encode(f+'>'+myId)},key,c).then(function(b){var o=JSON.parse(new TextDecoder().decode(b)),n=Date.now();if(seen[p.n]||Math.abs(n-o.t)>6e5)return;seen[p.n]=n;for(var k in seen)if(n-seen[k]>13e5)delete seen[k];
   var had=P[f];/* 아이 폰인지 엄마 아빠 폰인지는 폰이 알려 준다 */if(mode==='t'){if(o.m.k==='hi'&&/^(edit|w|i)$/.test(o.m.r))r=o.m.r;else if(had)r=had.r;}P[f]={r:r,at:n,c:ch};if(!had)cStat();if(o.m.k==='hi'){seal(ch,f,{k:'yo'});return;}if(o.m.k==='yo')return;if(o.m.k==='gone'){delete P[f];cStat();return;}cRecv(f,r,o.m);}).catch(function(){});}
 function hi(){if(mode==='p')send(base+'t',{k:'hi',r:!cRm&&(role==='w'||role==='i')?role:'edit'});else for(var k in P)send(k,{k:'yo'});}
 function wake(){if(!key)return;wait=2;if(!pj)conn();else if(pj.disconnected&&!pj.destroyed)try{pj.reconnect();}catch(e){}else if(ln&&ln.open)hi();else link();}
 document.addEventListener('visibilitychange',function(){if(!document.hidden)wake();});window.addEventListener('online',wake);
 /* ---------- 영상과 소리 ---------- */
 function pcOf(s){var pc=s.pc=new RTCPeerConnection({iceServers:ICE});s.q=s.q0||[];s.rs=new MediaStream();var v=document.createElement('video');v.autoplay=true;v.setAttribute('playsinline','');v.srcObject=s.rs;s.rv=v;cShow(v);
  v.addEventListener('playing',function(){see();});v.addEventListener('resize',see);function see(){if(CS===s&&v.videoWidth&&!s.seen){s.seen=1;cInfo();}}
  pc.onicecandidate=function(e){if(e.candidate)CN.send(s.peer,{k:'ice',id:s.id,c:e.candidate.toJSON()});};
  pc.ontrack=function(e){s.rs.addTrack(e.track);var p=v.play();if(p)p.catch(function(){v.muted=true;v.play();s.warn='화면을 한 번 누르면 소리가 나요.';document.addEventListener('click',function f(){document.removeEventListener('click',f);v.muted=false;v.play();});});};
  pc.onconnectionstatechange=function(){if(CS!==s)return;if(pc.connectionState==='connected'){s.ok=1;clearTimeout(s.cT);}else if(pc.connectionState==='failed')cEnd('두 기기를 잇지 못했어요. 같은 와이파이에서 다시 해 보세요');};
  s.cT=setTimeout(function(){if(CS===s&&!s.ok)cEnd('두 기기를 잇지 못했어요. 같은 와이파이에서 다시 해 보세요');},25e3);return pc;}
 function flush(s){s.q.splice(0).forEach(function(c){s.pc.addIceCandidate(c).catch(function(){});});}
 function trk(s,k){return s.ls?s.ls.getTracks().filter(function(t){return t.kind===k;})[0]||null:null;}
 function bad(s){return function(){if(CS===s)cEnd('두 기기를 잇지 못했어요. 다시 불러 주세요');};}
 var U=window.CN={rtc:true,up:function(){return up;},peers:function(){var o=[],n=Date.now(),k;for(k in P)if(n-P[k].at<6e4)o.push({id:k,role:P[k].r});return o;},send:send,
  start:function(s){if(!s.out)return;var pc=pcOf(s);['audio','video'].forEach(function(k){var t=trk(s,k);s['tx'+k]=pc.addTransceiver(t||k,{direction:'sendrecv'}).sender;});pc.createOffer().then(function(o){return pc.setLocalDescription(o);}).then(function(){CN.send(s.peer,{k:'sdp',id:s.id,d:{type:pc.localDescription.type,sdp:pc.localDescription.sdp}});}).catch(bad(s));},
  extra:function(s,m){if(m.k==='sdp'&&m.d&&typeof m.d.sdp==='string'){if(!s.out&&!s.pc&&s.st==='on'&&m.d.type==='offer'){var pc=pcOf(s);pc.setRemoteDescription(m.d).then(function(){pc.getTransceivers().forEach(function(t){var k=t.receiver.track.kind,x=trk(s,k);t.direction='sendrecv';s['tx'+k]=t.sender;if(x)t.sender.replaceTrack(x);});flush(s);return pc.createAnswer();}).then(function(a){return pc.setLocalDescription(a);}).then(function(){CN.send(s.peer,{k:'sdp',id:s.id,d:{type:pc.localDescription.type,sdp:pc.localDescription.sdp}});}).catch(bad(s));}
    else if(s.out&&s.pc&&m.d.type==='answer'&&s.pc.signalingState==='have-local-offer')s.pc.setRemoteDescription(m.d).then(function(){flush(s);}).catch(bad(s));}
   else if(m.k==='ice'&&m.c&&s.pc){if(s.pc.remoteDescription)s.pc.addIceCandidate(m.c).catch(function(){});else s.q.push(m.c);}else if(m.k==='ice'&&m.c&&!s.pc)(s.q0=s.q0||[]).push(m.c);},
  stop:function(s){clearTimeout(s.cT);if(s.pc){s.pc.onconnectionstatechange=null;s.pc.close();}if(s.rv)s.rv.srcObject=null;},
  tracks:function(s){var t=trk(s,'video');if(s.txvideo)s.txvideo.replaceTrack(t);},
  alive:function(s){return!!s.pc&&s.pc.connectionState==='connected';},
  tick:function(){sync();var n=Date.now();if(n-hiT>2e4){hiT=n;hi();link();}cStat();},
  /* 연결 전 안내 */
  need:function(){if(!window.RTCPeerConnection||!window.crypto||!crypto.subtle)return'<div class="ccd"><p>이 브라우저에서는 통화를 쓸 수 없어요. 크롬이나 사파리에서 열어 주세요.</p></div>';
   if(!cRm&&role==='board')return okS(ls('kb-callkey'))?'':'<div class="cg"><section class="ccd"><h3>폰과 연결하면 할 수 있어요</h3><p>폰과 태블릿으로 서로 얼굴 보며 이야기하기, 글 보내면 태블릿이 읽어 주기.</p><button class="big" data-a="ckey">폰 연결하기</button></section></div>';
   return okS(ls('kb-callp'))?'':'<div class="cg"><section class="ccd"><h3>태블릿과 연결해 주세요</h3><p>냉장고 태블릿 맨 위의 전화 단추를 누르고 「폰 연결하기」를 누르고, 나온 QR을 이 폰의 카메라로 비추면 돼요.</p></section></div>';},
  host:function(){return window.FAM?'':'<div class="fr"><button class="mid" data-a="cqr">다른 폰 연결하기</button><button class="mid" data-a="cnew">연결 모두 끊기</button></div>';}};
 function qr(){var L=(window.KBL||LINK)+'#call='+ls('kb-callkey');modal('<div class="evm"><div><h2>폰 연결하기</h2><p>엄마 아빠 폰 카메라로 비추고 열면 끝이에요. 그 화면을 홈 화면에 추가해 두면 편해요.</p><p class="hint">이 QR이 있으면 누구나 이 태블릿에 전화할 수 있어요. 가족에게만 보여 주세요. 잘못 보여 줬다면 「연결 모두 끊기」를 누르세요.</p></div><div class="qr">'+evQR(L)+'<small>카메라로 비추면 열려요</small></div></div><button class="big ghost" data-a="mx">닫기</button>');}
 CACT.ckey=function(){needPin(function(){if(!okS(ls('kb-callkey')))ls('kb-callkey',hex(rnd(20)));sync();render();qr();});};
 CACT.cqr=function(){needPin(qr);};
 CACT.cnew=function(){needPin(function(){closeModal();ls('kb-callkey',null);sync();render();toast('모든 폰과 연결을 끊었어요');});};
 CACT.crx=function(){cRm=false;$('#crem').className='';$('#crem').innerHTML='';if(role)render();};
 CACT.crm=function(){remote();};
 function remote(){cRm=true;$('#crem').className='on';cRmDraw();sync();}
 window.cRmDraw=function(){var a=document.activeElement;if(CS||(a&&a.id==='cst'&&a.value))return;$('#crem').innerHTML='<header><h1>우리 아이 보드</h1><button class="mid" data-a="crx">'+(role?'보드 보기':'이 폰에서도 보드 쓰기')+'</button></header>'+vCall();};
 var d=document.createElement('div');d.id='crem';document.body.appendChild(d);
 /* QR로 들어온 폰 */
 window.cLink=function(){var m=/^#call=([0-9a-f]{40})$/.exec(location.hash);if(m){ls('kb-callp',m[1]);remote();}else if(!role&&okS(ls('kb-callp')))remote();};
 window.addEventListener('hashchange',function(){cLink();});
})();
