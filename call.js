/* 통화: 영상통화, 글 보내기. 맨 위 전화 단추(cBtn)로 연다. 화면과 순서는 여기, 연결은 CN(통로)이 맡는다.
   CN = {rtc 일반 영상통화 방식인지, peers() [{id,role}], send(id,글), start(세션,내 카메라), stop(세션), tracks(세션)}. 깃허브판은 call_rtc.js
   글 종류 k: call 부르기, ring 울리는 중, ok 받음, no 못 받음, bye 끊음, hb 살아 있음, say 글 읽어 주기, said 읽었음. 영상과 소리는 어디에도 저장하지 않는다 */
var CALL=true,CN=null,CS=null,cAC=null,cFace='user',cSeen={},cSayW={},cIdN=0;
var CQ=['밥 먹자!','간식 먹자!','손 씻고 와!','양치하자!','숙제할 시간이야!','학원 갈 준비하자!','이제 게임 그만!','곧 집에 도착해!','잘 자, 사랑해!'];
function cId(){return Date.now().toString(36)+'-'+(++cIdN)+'-'+Math.floor(Math.random()*1e9).toString(36);}
function cNm(r){return r==='board'?'냉장고 태블릿':r==='edit'?'엄마 아빠':(r==='w'||r==='i')&&kid(r).id===r?kid(r).name+' 폰':'다른 기기';}
function cPeers(){return CN?CN.peers():[];}
function cAuto(){return!!(S.call&&S.call.auto);}
function cOkd(v){return ls('board-callok',v)==='1';}
function cAudio(){var X=window.AudioContext||window.webkitAudioContext;if(!cAC&&X)cAC=new X();if(cAC&&cAC.state==='suspended')cAC.resume();return cAC;}
/* 카메라와 마이크. 한쪽만 되면 되는 것만 */
function cMedia(video){var M=navigator.mediaDevices,au={echoCancellation:true,noiseSuppression:true,autoGainControl:true},vi={facingMode:cFace,width:{ideal:640},height:{ideal:480},frameRate:{ideal:15,max:24}};
 if(!M||!M.getUserMedia)return Promise.resolve(null);
 return M.getUserMedia(video?{audio:au,video:vi}:{audio:au}).catch(function(){if(!video)return null;return M.getUserMedia({audio:au}).catch(function(){return M.getUserMedia({video:vi}).catch(function(){return null;});});});}
function cHas(ls_,k){return!!(ls_&&ls_.getTracks().some(function(t){return t.kind===k&&t.readyState==='live';}));}
function cStop(m){if(m)m.getTracks().forEach(function(t){t.stop();});}
/* ---------- 부르기, 받기 ---------- */
function cNew(o){CS=o;o.t0=o.last=Date.now();o.mic=o.cam=true;if(window.G)gStop();if(quiz)quiz=null;hush();closeModal();if(!$('#modal').className&&role)render();cDraw();return o;}
function cDial(to,mode){if(CS)return;var p=cPeers().filter(function(x){return x.id===to;})[0];if(!p){toast('지금은 연결할 수 없어요');return;}cAudio();awake();var s=cNew({id:cId(),peer:to,role:p.role,mode:mode,out:true,st:'media'});
 cMedia(mode==='video').then(function(m){if(CS!==s){cStop(m);return;}s.ls=m;s.st='dial';cDraw();if(!cHas(m,'audio'))s.warn='이 앱에서는 마이크를 쓸 수 없어요. 크롬에서 열고 마이크를 허용하면 말할 수 있어요.';s.t0=Date.now();cCall(s);});}
function cCall(s){CN.send(s.peer,{k:'call',id:s.id,mode:s.mode});}
function cAnswer(){var s=CS;if(!s||s.out||s.st!=='ring')return;s.st='media';cAudio();cDraw();cMedia(true).then(function(m){if(CS!==s){cStop(m);return;}s.ls=m;if(m)cOkd('1');cOn(s);cOkS(s);});}
function cOkS(s){CN.send(s.peer,{k:'ok',id:s.id,cam:cHas(s.ls,'video'),mic:cHas(s.ls,'audio')});}
function cOn(s){s.st='on';s.on0=s.last=Date.now();cDraw();CN.start(s);}
function cEnd(msg,quiet){var s=CS;if(!s)return;CS=null;clearTimeout(s.at);if(!quiet&&CN){CN.send(s.peer,{k:'bye',id:s.id});setTimeout(function(){if(CN)CN.send(s.peer,{k:'bye',id:s.id});},700);}cSeen[s.id]=1;try{if(CN)CN.stop(s);}catch(e){}cStop(s.ls);lastTouch=Date.now();$('#call').className='';$('#call').innerHTML='';if(msg)toast(msg,4200);cRedraw();}
function cRecv(from,fr,m){if(!m||typeof m.k!=='string')return;var s=CS,id=String(m.id||'').slice(0,60);
 if(m.k==='call'){if(s&&s.id===id){if(s.st==='on')cOkS(s);else CN.send(from,{k:'ring',id:id});return;}if(cSeen[id])return;
  if(s||!role&&!window.cRm){CN.send(from,{k:'no',id:id,why:'busy'});return;}
  s=cNew({id:id,peer:from,role:fr,mode:m.mode==='video'?'video':'talk',out:false,st:'ring'});nightWake=Date.now();if(role==='board')awake();CN.send(from,{k:'ring',id:id,lock:Snd.locked()});cAudio();Snd.chime();
  if(role==='board'&&fr==='edit'&&cAuto()&&cOkd()){s.auto=true;cDraw();s.at=setTimeout(function(){if(CS===s)cAnswer();},2600);}return;}
 if(m.k==='say'){if(cSeen[id]){CN.send(from,{k:'said',id:id});return;}if(fr!=='edit'||!role)return;cSeen[id]=1;CN.send(from,{k:'said',id:id});cSay(String(m.t||'').slice(0,60));return;}
 if(m.k==='said'){if(cSayW[id]){clearInterval(cSayW[id]);delete cSayW[id];toast('아이들 화면에서 읽었어요');}return;}
 if(!s||s.id!==id||s.peer!==from)return;s.last=Date.now();
 if(m.k==='ring'&&s.out&&s.st==='dial'){if(!s.rung||m.lock!==s.lock){s.rung=true;s.lock=!!m.lock;cDraw();}}
 else if(m.k==='ok'&&s.out){s.rcam=!!m.cam;s.rmic=!!m.mic;if(s.st==='dial')cOn(s);else cInfo();}
 else if(m.k==='no')cEnd(m.why==='busy'?'지금 통화 중이에요':'지금은 받을 수 없어요',true);
 else if(m.k==='bye')cEnd(s.st==='on'?'통화가 끝났어요':s.out?'지금은 받을 수 없어요':'부재중 전화가 있었어요',true);
 else if(m.k==='hb'){s.rcam=!!m.cam;s.rmic=!!m.mic;cInfo();}
 else if(CN.extra)CN.extra(s,m);}
/* 1초마다 */
function cTick(){if(CN&&CN.tick)CN.tick();var s=CS,n=Date.now();if(!s)return;lastTouch=n;
 if(s.st==='dial'){if(!s.rung||(n-s.t0)%6e3<1e3)cCall(s);if(n-s.t0>45e3)cEnd('받지 않았어요. 잠시 뒤 다시 불러 주세요');}
 else if(s.st==='ring'){if((n-s.t0)%4e3<1e3&&!s.auto)Snd.chime();if(n-s.last>5e4)cEnd('부재중 전화가 있었어요',true);}
 else if(s.st==='on'){var e=$('#ctm'),x=Math.floor((n-s.on0)/1e3);if(e)e.textContent=Math.floor(x/60)+':'+p2(x%60);if(x%3===0)CN.send(s.peer,{k:'hb',id:s.id,cam:s.cam&&cHas(s.ls,'video'),mic:s.mic&&cHas(s.ls,'audio')});if(n-s.last>15e3&&!(CN.alive&&CN.alive(s)))cEnd('연결이 끊겼어요');else if(x>=1800)cEnd('30분이 지나 통화를 끝냈어요');}}
setInterval(function(){try{cTick();}catch(e){}},1000);
/* ---------- 통화 화면 ---------- */
function cDraw(){var s=CS,e=$('#call'),nm=cNm(s.role),h;if(!s)return;e.className='on '+(s.st==='on'?'live':'wait');
 if(s.st!=='on')h='<div class="cw"><div class="cf">'+(s.role==='w'||s.role==='i'?face(s.role):cIcon())+'</div><h1>'+esc(nm)+'</h1><p>'+(s.st==='media'?'카메라와 마이크를 켜고 있어요. 물어보면 허용을 눌러 주세요.':s.out?(s.rung?'벨이 울리고 있어요':'부르고 있어요')+(s.lock?'<br>태블릿 화면을 한 번 누르기 전에는 소리가 안 날 수 있어요':''):s.auto?'곧 연결돼요':'영상통화가 왔어요')+'</p><div class="cb">'+(!s.out&&s.st==='ring'?'<button class="cy" data-a="cans">받기</button>':'')+'<button class="cn" data-a="cend">'+(s.out?'그만 부르기':s.st==='ring'?'지금은 안 돼요':'끊기')+'</button></div></div>';
 else h='<div class="cr" id="crm"><div class="cno" id="cno"></div></div><div class="cme" id="cme"></div><div class="ct"><b>'+esc(nm)+'</b><span id="ctm">0:00</span></div><p class="cwn" id="cwn"></p><div class="cb"><button id="cbm" data-a="cmic"></button><button id="cbc" data-a="ccam"></button><button id="cbf" data-a="cflip">카메라 돌리기</button><button class="cn" data-a="cend">끊기</button></div>';
 e.innerHTML=h;if(s.st==='on'){cMine();cInfo();}}
function cIcon(){return'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#FFD23F"/><circle cx="36" cy="42" r="13" fill="#fff"/><circle cx="66" cy="42" r="13" fill="#fff"/><path d="M14 80c0-16 10-23 22-23s22 7 22 23zM44 80c0-16 10-23 22-23s22 7 22 23z" fill="#10182B"/><circle cx="36" cy="42" r="10" fill="#1550D8"/><circle cx="66" cy="42" r="10" fill="#D92561"/></svg>';}
function cMine(){var s=CS,b=$('#cme');if(!b)return;b.innerHTML='';b.className='cme'+(cHas(s.ls,'video')?'':' off');if(!cHas(s.ls,'video'))return;var v=document.createElement('video');v.muted=true;v.setAttribute('playsinline','');v.autoplay=true;v.srcObject=s.ls;if(cFace==='user')v.className='mi';b.appendChild(v);var p=v.play();if(p)p.catch(function(){});s.mv=v;}
function cInfo(){var s=CS;if(!s||s.st!=='on'||!$('#cbm'))return;var hv=cHas(s.ls,'video'),ha=cHas(s.ls,'audio'),n=$('#cno'),t;$('#cbm').textContent=s.mic?'마이크 끄기':'마이크 켜기';$('#cbm').className=s.mic?'':'of';$('#cbm').hidden=!ha;$('#cbc').textContent=hv&&s.cam?'카메라 끄기':'카메라 켜기';$('#cbc').className=hv&&s.cam?'':'of';$('#cbf').hidden=!(hv&&s.cam)||role==='board';$('#cme').className='cme'+(hv&&s.cam?'':' off');
 t=s.rcam?(s.seen?'':'화면을 받고 있어요'):s.out?'상대 카메라가 꺼져 있어요':'말하고 있어요. 대답해 보세요!';if(n.textContent!==t)n.textContent=t;n.parentNode.className='cr'+(s.rcam&&s.seen?' v':'');
 $('#cwn').textContent=s.warn&&!ha?s.warn:s.rmic===false?'상대 마이크가 꺼져 있어요':!s.out&&hv&&s.cam?'지금 이 카메라로 보고 있어요':'';}
/* 들어온 화면을 붙일 자리 */
function cShow(el){var b=$('#crm');if(!b||el.parentNode===b)return;b.insertBefore(el,b.firstChild);}
function cSay(t){if(!t)return;nightWake=Date.now();if(!CS){lastTouch=Date.now();}var e=$('#csay');e.innerHTML='<div>'+cIcon()+'<p></p><button data-a="csx">알겠어요</button></div>';$('#csay p').textContent=t;e.className='on';clearTimeout(cSay.t);cSay.t=setTimeout(function(){e.className='';},25e3);Snd.chime();setTimeout(function(){if(!CS){hush();say(t,function(){setTimeout(function(){if(!CS&&e.className)say(t);},900);});}},1200);}
function cSend(t){t=String(t||'').trim().slice(0,60);var P=cPeers().filter(function(p){return p.role==='board';});if(!t){toast('보낼 말을 적어 주세요');return;}if(!P.length){toast('태블릿 보드가 열려 있지 않아요');return;}var id=cId(),n=0,go=function(){P.forEach(function(p){CN.send(p.id,{k:'say',id:id,t:t});});};go();toast('보내고 있어요');cSayW[id]=setInterval(function(){if(++n>=4){clearInterval(cSayW[id]);delete cSayW[id];toast('태블릿에서 답이 없어요. 보드가 열려 있는지 봐 주세요',4200);}else go();},2000);}
/* ---------- 통화 탭 ---------- */
function cRedraw(){if(window.cRm)cRmDraw();else if(role&&tab==='call'&&!CS&&!$('#modal').className){var a=document.activeElement;if(!(a&&a.id==='cst'))render();}}
function cStat(){var k=cPeers().map(function(p){return p.id+p.role;}).join()+(CN?CN.up():'');if(cStat.k!==k){cStat.k=k;cRedraw();if(role&&$('.cbt'))$('.cbt').outerHTML=cBtn();}}
/* 맨 위 작은 전화 단추. 지금 걸 수 있으면 초록 점 */
function cBtn(){var n=cPeers().length;return'<button class="cbt'+(tab==='call'?' on':'')+'" data-a="tab" data-x="call" aria-label="통화'+(n?', 지금 연결돼요':'')+'"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>'+(n?'<i></i>':'')+'</button>';}
function vCall(){var bd=role==='board',P=cPeers(),h='<div class="cv"><div class="bar"><h2>통화</h2>'+(CN&&CN.top?CN.top():'')+'</div>'+(window.TKF?'<section class="ccd tkcd"><div><b>화상영어</b><p>AI 선생님 에이미와 영어로 이야기해요. 하루 한 번 별 5개</p></div><button class="mid" data-a="tk">시작하기</button></section>':'');
 if(!CN)return h+(window.cNone?cNone():'<div class="ccd"><p>지금은 통화에 연결할 수 없어요. 잠시 뒤 다시 열어 주세요.</p></div>')+'</div>';
 if(CN.need){var q=CN.need();if(q)return h+q+'</div>';}
 var mine=bd?P:P.slice().sort(function(a,b){return(b.role==='board')-(a.role==='board');});
 h+='<div class="cg">'+(mine.length?mine.map(function(p){return'<section class="ccd"><div class="cch"><i></i><b>'+esc(cNm(p.role))+'</b><span>지금 연결돼요</span></div><div class="cbs"><button class="c2" data-a="cdial" data-x="video" data-k="'+esc(p.id)+'"><b>영상통화</b><span>서로 얼굴을 보며 이야기해요</span></button></div></section>';}).join(''):'<section class="ccd"><div class="cch cx0"><i></i><b>'+(bd?'연결된 폰이 없어요':'태블릿이 꺼져 있어요')+'</b></div><p>'+(bd?'엄마 아빠 폰에서 보드가 열려 있어야 전화를 받을 수 있어요.':'냉장고 태블릿에 보드가 열려 있으면 여기에 나타나요.')+'</p></section>')
 +(bd||solo()?'':'<section class="ccd"><h3>글로 보내기</h3><p>태블릿이 큰 소리로 읽어 줘요. 마이크가 없어도 돼요.</p><div class="cq">'+CQ.map(function(t){return'<button data-a="csnd" data-x="'+t+'">'+t+'</button>';}).join('')+'</div><div class="fr"><input id="cst" maxlength="60" placeholder="하고 싶은 말 적기"><button class="mid" data-a="csnt">보내기</button></div></section>')
 +(bd?'<section class="ccd"><h3>태블릿 준비</h3>'+(cOkd()?'<p>카메라와 마이크가 준비됐어요.</p>':'<p>한 번만 허용해 두면 돼요.</p><button class="mid" data-a="cperm">카메라와 마이크 허용하기</button>')+'<div class="fr"><button class="mid tgl'+(cAuto()?' on':'')+'" data-a="cauto">폰에서 부르면 바로 연결 '+(cAuto()?'켜짐':'꺼짐')+'</button></div><p class="hint">켜 두면 받기를 누르지 않아도 연결돼요. 카메라가 켜질 때는 늘 소리가 나고 화면에 크게 표시돼요.</p>'+(CN.host?CN.host():'')+'</section>':'')
 +'</div><p class="hint cft">두 기기 모두 보드가 화면에 열려 있어야 해요. 영상과 소리는 저장하지 않아요.</p></div>';return h;}
var CACT={cdial:function(x,k){cDial(k,x);},cans:function(){clearTimeout(CS&&CS.at);cAnswer();},cend:function(){var s=CS;if(!s)return;if(!s.out&&s.st==='ring'){CN.send(s.peer,{k:'no',id:s.id});cEnd('',true);}else cEnd('');},
 cmic:function(){var s=CS;if(!s)return;s.mic=!s.mic;s.ls.getAudioTracks().forEach(function(t){t.enabled=s.mic;});cInfo();},
 ccam:function(){var s=CS;if(!s)return;if(cHas(s.ls,'video')){s.cam=!s.cam;s.ls.getVideoTracks().forEach(function(t){t.enabled=s.cam;});cInfo();}else cVid(s);},
 cflip:function(){var s=CS;if(!s)return;cFace=cFace==='user'?'environment':'user';cVid(s);},
 csnd:function(x){cSend(x);},csnt:function(){var e=$('#cst'),t=e.value;if(t.trim()){cSend(t);e.value='';e.blur();}else toast('보낼 말을 적어 주세요');},csx:function(){$('#csay').className='';hush();},
 cperm:function(){cMedia(true).then(function(m){var v=cHas(m,'video'),a=cHas(m,'audio');cStop(m);if(v&&a){cOkd('1');toast('준비됐어요');}else toast(v?'마이크를 허용해 주세요':a?'카메라를 허용해 주세요':'허용이 안 됐어요. 크롬에서 열었는지 봐 주세요',4200);render();});},
 cauto:function(){needPin(function(){closeModal();S.call={auto:!cAuto()};save();render();toast(cAuto()?'이제 바로 연결돼요':'받기를 눌러야 연결돼요');});}};
/* 통화 중 카메라 켜기, 앞뒤 바꾸기 */
function cVid(s){if(s.vb)return;s.vb=1;var old=s.ls?s.ls.getVideoTracks():[];old.forEach(function(t){t.stop();s.ls.removeTrack(t);});navigator.mediaDevices.getUserMedia({video:{facingMode:cFace,width:{ideal:640},height:{ideal:480},frameRate:{ideal:15,max:24}}}).then(function(m){s.vb=0;if(CS!==s){cStop(m);return;}if(!s.ls)s.ls=new MediaStream();m.getVideoTracks().forEach(function(t){s.ls.addTrack(t);});s.cam=true;cMine();cInfo();CN.tracks(s);},function(){s.vb=0;if(CS===s){cMine();cInfo();toast('카메라를 켤 수 없어요');}});}
(function(){['call','csay'].forEach(function(i){var d=document.createElement('div');d.id=i;document.body.appendChild(d);});})();
