/* 녹음한 목소리. vo/<묶음>.mp3에 이어 붙여 두고 vo.js의 VOX에 {열쇠:[묶음,시작,길이]}로 적어 둔다.
   녹음은 tools/voice.py(깃허브 agenism/kids-board, Supertonic 3 F3, 무료)로 만든다. 날마다 더해지는 글은 데이터베이스 voice/<열쇠>의 {a:base64}. */
var VOX=window.VOX||{},voP={},voM={},voN=0;
function voKey(t){var a=0x811c9dc5,b=0x1505,i,c;for(i=0;i<t.length;i++){c=t.charCodeAt(i);a=Math.imul(a^c,0x01000193)>>>0;b=(Math.imul(b,33)+c)>>>0;}function h(x){return('0000000'+x.toString(16)).slice(-8);}return h(a)+h(b);}
function voHas(t){return!!VOX[voKey(t)];}
/* more/<날짜>의 vk는 그날 새로 녹음한 열쇠 목록 */
function voNew(k){for(var d in MORE)if(MORE[d]&&Array.isArray(MORE[d].vk)&&MORE[d].vk.indexOf(k)>=0)return true;return false;}
/* 날마다 더해지는 목소리 받기 */
var voDaily=function(k){return window.VODB?VODB.collection('voice').doc(k).get().then(function(s){var a=s.exists&&s.data().a,b,i,u;if(typeof a!=='string')return null;b=atob(a);u=new Uint8Array(b.length);for(i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Blob([u],{type:'audio/mpeg'});}):Promise.resolve(null);};
function voGet(t){var k=voKey(t),x=VOX[k];if(x){if(!voP[x[0]])voP[x[0]]=fetch('vo/'+x[0]+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();}).catch(function(e){delete voP[x[0]];throw e;});return voP[x[0]].then(function(b){return new Blob([b.slice(x[1],x[1]+x[2])],{type:'audio/mpeg'});},function(){return null;});}
 if(voM[k]!==undefined)return Promise.resolve(voM[k]);if(!voNew(k))return Promise.resolve(null);
 return Promise.race([voDaily(k).then(function(b){voM[k]=b;return b;},function(){return null;}),new Promise(function(y){setTimeout(function(){y(null);},2500);})]);}
/* 있으면 틀고 끝나면 ok, 없으면 no */
function voPlay(t,r,ok,no){var n=voN;voGet(t).then(function(b){if(n!==voN)return;if(!b){no();return;}var u=URL.createObjectURL(b),au=curAu=new Audio(u),bad=function(){if(curAu===au){curAu=null;URL.revokeObjectURL(u);no();}};if(r&&r<.9)au.playbackRate=.84;au.onended=function(){if(curAu===au)curAu=null;URL.revokeObjectURL(u);ok();};au.onerror=bad;var p=au.play();if(p)p.catch(bad);});}
/* 짧은 녹음 여러 개를 이어 한 문장으로. 첫 칸(이름)은 녹음이 있을 때만 */
function voLine(P){var L=P.filter(function(t,i){return i||voHas(t);});return L.every(voHas)?L:null;}
function voSeq(L,cb){var i=0;(function nx(){if(i>=L.length){cb();return;}one(L[i++],'ko',1,nx);})();}
function voCan(q){var t=qText(q);return voHas(t)||voNew(voKey(t));}
