/* 댄스 놀이: 카메라로 움직임만 본다. 영상은 이 기기 안에서만 쓰고 저장하거나 보내지 않는다.
   사람을 알아보는 기능이 아니라, 앞 장면과 달라진 곳(움직인 곳)을 64칸 너비의 지도로 만들어 쓴다. */
var GAME=true,GSONG=[{id:'cancan',n:'캉캉',f:'song/f_cancan.mp3',bpm:150,at:.2,len:65.6,fam:1},
 {id:'koro',n:'코로베이니키',f:'song/f_koro.mp3',bpm:146,at:.2,len:67.4,fam:1},
 {id:'king',n:'산왕의 궁전',f:'song/f_king.mp3',bpm:144,at:.2,len:68.3,fam:1},
 {id:'turk',n:'터키 행진곡',f:'song/f_turk.mp3',bpm:132,at:.2,len:74.5,fam:1},
 {id:'carmen',n:'카르멘 서곡',f:'song/f_carmen.mp3',bpm:128,at:.2,len:76.9,fam:1},
 {id:'elise',n:'엘리제를 위하여',f:'song/f_elise.mp3',bpm:132,at:.2,len:74.5,fam:1},
 {id:'cuca',n:'라 쿠카라차',f:'song/f_cuca.mp3',bpm:130,at:.2,len:75.7,fam:1},
 {id:'joy',n:'환희의 송가',f:'song/f_joy.mp3',bpm:140,at:.2,len:70.3,fam:1},
 {id:'neon',n:'네온 80',f:'song/d_neon.mp3',bpm:120,at:.2,len:72.0},
 {id:'ride',n:'밤거리 드라이브',f:'song/d_ride.mp3',bpm:121,at:.2,len:71.4},
 {id:'street',n:'반짝이는 거리',f:'song/d_street.mp3',bpm:120,at:.45,len:71.5},
 {id:'feet',n:'멈출 수 없어',f:'song/d_feet.mp3',bpm:130,at:.2,len:72.0},
 {id:'roller',n:'롤러장 가는 날',f:'song/d_roller.mp3',bpm:130,at:.2,len:72.0},
 {id:'heart',n:'심장이 쿵쿵',f:'song/d_heart.mp3',bpm:130,at:.2,len:72.0},
 {id:'wave',n:'파도 타기',f:'song/d_wave.mp3',bpm:130,at:.2,len:72.0},
 {id:'cat',n:'디스코 고양이',f:'song/d_cat.mp3',bpm:130,at:.2,len:57.2},
 {id:'fool',n:'춤바람',f:'song/d_fool.mp3',bpm:135,at:.2,len:71.1},
 {id:'tech',n:'하이테크',f:'song/d_tech.mp3',bpm:140,at:.2,len:72.0},
 {id:'sky',n:'지평선 질주',f:'song/d_sky.mp3',bpm:140,at:.2,len:72.0},
 {id:'alive',n:'살아 있는 기분',f:'song/d_alive.mp3',bpm:140,at:.2,len:72.0},
 {id:'break',n:'에너지 폭발',f:'song/d_break.mp3',bpm:150,at:.2,len:72.0},
 {id:'beach',n:'해변 달리기',f:'song/d_beach.mp3',bpm:150,at:.2,len:72.0},
 {id:'party',n:'빈티지 파티',f:'song/d_party.mp3',bpm:150,at:.2,len:72.0},
 {id:'ddd',n:'댄스 댄스 댄스',f:'song/d_ddd.mp3',bpm:160,at:.2,len:72.0},
 {id:'summer',n:'한여름 축제',f:'song/d_summer.mp3',bpm:170,at:.2,len:72.0}];
/* fam: 저작권이 끝난 유명한 곡(오펜바흐, 그리그, 비제, 모차르트, 베토벤, 옛 민요)을 직접 댄스 버전으로 만든 것. 나머지는 모두 CC0(저작권 없는 무료 음악). 첫 박이 0.2초에 오게 잘라 두었다. bpm이 135 이상이면 빠른 비트 */
function gFast(s){return s.bpm>=135;}
/* 빨라지는 노래는 beats(각 박자의 시각, ms)로 박자를 센다 */
function gBeat(g,t){var L=g.song.beats;if(!L||t<0)return t/g.b;t*=1000;var a=0,z=L.length-1;if(t>=L[z])return z+(t-L[z])/(L[z]-L[z-1]);while(z-a>1){var m=(a+z)>>1;if(L[m]<=t)a=m;else z=m;}return a+(t-L[a])/(L[z]-L[a]);}
var GMODE={grab:['별 잡기','박자에 맞춰 나오는 별을 손으로 잡아요. 폭탄은 피해요!'],dance:['따라 춤추기','화면 친구의 동작을 보고 똑같이 움직여요.'],ice:['얼음땡 댄스','음악이 나오면 신나게 춤추고, 멈추면 얼음!']};
var gInk='',GMV=3,gw='',gs='rand',gLv=1,GLV=['쉬움','보통','어려움'],gOwn=null,G=null,gac=null;
function gWho(){return solo()?role:gw||'w';}
function gKids(){var w=gWho();return w==='b'?S.kids:[kid(w)];}
function vGame(){var w=gWho(),L=gKids(),late=now().getHours()>=21,sp=window.SPORT&&sSub==='sport';
 return'<div class="gm"><div class="bar">'+(window.SPORT?'<div class="pill gsub"><button data-a="gsub" data-x="sport" class="'+(sp?'on':'')+'">스포츠</button><button data-a="gsub" data-x="dance" class="'+(sp?'':'on')+'">댄스</button>'+'</div>':'<h2>게임</h2>')+(solo()?'':'<div class="pill kp">'+S.kids.map(function(q){return'<button data-a="gw" data-x="'+q.id+'" class="k'+q.id+(w===q.id?' on':'')+'">'+esc(q.name)+'</button>';}).join('')+(S.kids.length>1?'<button data-a="gw" data-x="b" class="'+(w==='b'?'on':'')+'">둘이 같이</button>':'')+'</div>')+(sp?'<div class="pill glv">'+SLV.map(function(n,i){return'<button data-a="glv" data-x="'+i+'" class="'+(sLv===i?'on':'')+'">'+n+'</button>';}).join('')+'</div>':'<div class="pill glv">'+GLV.map(function(n,i){return'<button data-a="gdl" data-x="'+i+'" class="'+(gLv===i?'on':'')+'">'+n+'</button>';}).join('')+'</div>')+'<p class="hint">게임마다 하루 한 번 ★ '+GMV+'개</p></div>'
 +(sp?'<div class="gcs gsp">'+Object.keys(SPORT).map(function(m){var d=L.every(function(k){return dayLog(k.id)['mv:'+m]!==undefined;});return'<button data-a="gst" data-x="'+m+'"><img src="sport/'+m+'.jpg" alt=""><div><b>'+SPORT[m][0]+'</b><span>'+SSH[m]+'</span></div><em>'+(d?'오늘 별 받음':'★ +'+GMV)+'</em></button>';}).join('')+'</div><p class="hint gh">탭에서 두세 걸음 떨어져 온몸이 보이게 서고, 주위에 부딪힐 것이 없는지 봐 주세요. 별은 하루 게임 '+SMAX+'개까지 받아요.'+(late?' 밤에는 살살 해요.':'')+'</p></div>':'<div class="gcs">'+Object.keys(GMODE).map(function(m){var d=L.every(function(k){return dayLog(k.id)['mv:'+m]!==undefined;});return'<button data-a="gst" data-x="'+m+'" class="gc-'+m+'">'+GART[m]+'<b>'+GMODE[m][0]+'</b><span>'+GMODE[m][1]+'</span><em>'+(d?'오늘 별 받음, 또 하기':'★ +'+GMV)+'</em></button>';}).join('')+'</div>'
 +'<div class="gss"><b>음악</b><div class="pill">'+[['rand','랜덤'],['fam','유명한 노래'],['slow','신나는 비트'],['fast','빠른 비트']].map(function(q){return'<button data-a="gs" data-x="'+q[0]+'" class="'+(gs===q[0]?'on':'')+'">'+q[1]+'</button>';}).join('')+(gOwn?'<button data-a="gs" data-x="own" class="'+(gs==='own'?'on':'')+'">'+esc(gOwn.n)+'</button>':'')+'<button data-a="gs" data-x="ext" class="'+(gs==='ext'?'on':'')+'">다른 데서 틀기</button></div>'+gPick()+'<label class="mid gfl">내 음악 파일<input type="file" accept="audio/*" data-c="gfile"></label></div>'
 +'<p class="hint gh">'+(gs==='ext'?'스피커나 폰으로 좋아하는 노래를 튼 다음 게임을 누르고, 박자에 맞춰 8번 눌러요. 얼음땡은 이 방법으로 할 수 없어요.':'탭에서 두 걸음 떨어지고, 주위에 부딪힐 것이 없는지 봐 주세요.'+(late?' 밤에는 뛰는 동작이 안 나와요.':''))+'</p></div>');}
/* 곡을 직접 고르기 */
function gPick(){var on=GSONG.some(function(s){return s.id===gs;});function o(L){return L.map(function(s){return'<option value="'+s.id+'"'+(s.id===gs?' selected':'')+'>'+esc(s.n)+'</option>';}).join('');}return'<select class="gpk'+(on?' on':'')+'" data-c="gsong"><option value="rand">곡 고르기</option><optgroup label="유명한 노래">'+o(GSONG.filter(function(s){return s.fam;}))+'</optgroup><optgroup label="신나는 비트">'+o(GSONG.filter(function(s){return!s.fam&&!gFast(s);}))+'</optgroup><optgroup label="빠른 비트">'+o(GSONG.filter(function(s){return!s.fam&&gFast(s);}))+'</optgroup></select>';}
/* 랜덤: 고른 빠르기 안에서, 다 나올 때까지 같은 곡은 다시 안 나온다. 그냥 랜덤이면 유명한 노래가 조금 더 자주 나온다 */
function gRand(){var fam=gs==='fam'||(gs==='rand'&&Math.random()<.6),L=GSONG.filter(function(s){return fam?s.fam:gs==='slow'?!gFast(s):gs==='fast'?gFast(s):!s.fam;}),id=rPick('gs',L.map(function(s){return s.id;}),1)[0];rMark('gs',[id]);return GSONG.filter(function(s){return s.id===id;})[0];}
var GART=(function(){function b(p){return'<svg viewBox="0 0 120 80" aria-hidden="true">'+p+'</svg>';}var st='M0-16l4.7 9.6 10.6 1.5-7.7 7.4 1.8 10.5L0 8l-9.4 5 1.8-10.5-7.7-7.4 10.6-1.5z';
 return{grab:b('<path d="'+st+'" transform="translate(32 28) scale(1.3)" fill="#FFD23F"/><path d="'+st+'" transform="translate(90 22)" fill="#fff"/><path d="M60 78V54c0-5 7-5 7 0V36c0-5 7-5 7 0v18c4-3 9-1 8 4l-5 20z" fill="#FFE4CF"/>'),
 dance:b('<circle cx="60" cy="18" r="10" fill="#FFE4CF"/><path d="M60 30v24M60 34L38 16M60 34l22 12M60 54L46 76M60 54l16 20" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M96 20v18M96 20l12-4v16" stroke="#FFD23F" stroke-width="4" fill="none"/><circle cx="92" cy="39" r="5" fill="#FFD23F"/><circle cx="104" cy="33" r="5" fill="#FFD23F"/>'),
 ice:b('<path d="M60 8v64M32 24l56 32M88 24L32 56M52 14l8 8 8-8M52 66l8-8 8 8" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>')};})();

/* ---------- 카메라와 움직임 ---------- */
function gMotion(W0){var c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),w=W0||64,h=40,prev=null,map=new Float32Array(w*h),last=0;
 return{w:w,h:h,map:map,all:0,lux:1,set:function(W,H){h=Math.max(24,Math.round(w*H/W));this.h=h;c.width=w;c.height=h;map=this.map=new Float32Array(w*h);prev=null;},
 step:function(v,t){if(t-last<45||!v.videoWidth)return false;last=t;var a=gCover(v.videoWidth,v.videoHeight,w,h);x.setTransform(-1,0,0,1,w,0);x.drawImage(v,a.x,a.y,a.w,a.h,0,0,w,h);
  var d=x.getImageData(0,0,w,h).data,g=new Float32Array(w*h),n=0,i,sum=0,off=0;for(i=0;i<g.length;i++){g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;sum+=g[i];}
  this.lux=sum/g.length;if(!prev){prev=g;return true;}for(i=0;i<g.length;i++)off+=g[i]-prev[i];off/=g.length;
  for(i=0;i<g.length;i++){var on=Math.abs(g[i]-prev[i]-off)>16?1:0;n+=on;map[i]=Math.max(on,map[i]*.55);}
  prev=g;n/=g.length;if(n>.8){map.fill(0);n=0;}this.all=n;return true;},
 zone:function(x0,y0,x1,y1){var s=0,n=0,i,j;for(j=Math.max(0,Math.floor(y0*h));j<Math.min(h,y1*h);j++)for(i=Math.max(0,Math.floor(x0*w));i<Math.min(w,x1*w);i++){s+=map[j*w+i]>.5?1:0;n++;}return n?s/n:0;}};}
function gCover(sw,sh,dw,dh){var r=Math.max(dw/sw,dh/sh),w=dw/r,h=dh/r;return{x:(sw-w)/2,y:(sh-h)/2,w:w,h:h};}

/* ---------- 음악 ---------- */
function gCtx(){if(!gac){var A=window.AudioContext||window.webkitAudioContext;gac=new A();}if(gac.state!=='running')gac.resume();return gac;}
function gDecode(ab){return new Promise(function(y,n){gCtx().decodeAudioData(ab,y,n);});}
/* 음악 파일에서 박자 찾기: 소리가 커지는 순간의 간격을 잰다 */
function gBeats(buf){var sr=buf.sampleRate,d=buf.getChannelData(0),hop=Math.round(sr/100),n=Math.floor(d.length/hop),e=new Float32Array(n),o=new Float32Array(n),i,j,s,lp=0;
 for(i=0;i<n;i++){s=0;for(j=i*hop;j<(i+1)*hop;j+=4){lp+=(d[j]-lp)*.08;s+=lp*lp;}e[i]=Math.log(1e-4+s);}for(i=1;i<n;i++)o[i]=Math.max(0,e[i]-e[i-1]);
 var len=Math.min(70,buf.duration-1),win=Math.round(len*100),best=0,bs=0,acc=0,p=[0];for(i=0;i<n;i++)p.push(p[i]+Math.exp(e[i]/2));for(i=0;i+win<=n;i+=50){acc=p[i+win]-p[i];if(acc>bs*1.02){bs=acc;best=i;}}
 var a=o.subarray(best,best+win),top=0,bpm=120,ph=0;for(var b=84;b<=168;b+=.25){var L=6000/b,k=Math.max(8,Math.round(L/2)),pb=0,pp=0;for(var q=0;q<k;q++){var c=0,m=0;for(var t=q*L/k;t<a.length-1;t+=L){var r=Math.round(t);c+=Math.max(a[r],a[r-1]||0,a[r+1]||0);m++;}c/=m;if(c>pb){pb=c;pp=q*L/k;}}var w=pb*Math.exp(-Math.pow(Math.log(b/122)/Math.LN2,2)*.6);if(w>top){top=w;bpm=b;ph=pp;}}
 return{bpm:bpm,at:best/100+ph/100,len:Math.floor(len-2)};}

/* ---------- 게임 ---------- */
function gStart(mode){if(G)return;if(gs==='ext'&&mode==='ice'){toast('얼음땡은 보드 안의 음악으로 해 주세요');return;}hush();gCtx();
 var el=$('#game');el.className='on';el.innerHTML='<canvas id="gcv"></canvas><div class="ghud"><div class="gscore" id="gsc"></div><button class="gx" data-a="gstop">그만하기</button></div><div class="gmsg" id="gmg"><b>카메라를 켜는 중이에요</b></div>';
 var g=G={mode:mode,kids:gKids(),v:document.createElement('video'),m:gMotion(),sc:0,hit:0,tot:0,combo:0,max:0,fx:[],tg:[],en:0,enN:0,life:3,st:'prep',late:now().getHours()>=21};g.v.muted=true;g.v.setAttribute('playsinline','');g.v.setAttribute('muted','');
 var cam=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia?navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}}):Promise.reject({name:'NotFoundError'});
 cam.then(function(s){if(G!==g){s.getTracks().forEach(function(t){t.stop();});return;}g.stream=s;g.v.srcObject=s;return g.v.play();}).then(function(){if(G!==g)return;gLoop();return gs==='ext'?gTap(g):gSong(g);}).catch(function(e){if(G!==g)return;gFail(g,e);});}
function gFail(g,e){var n=e&&e.name||'';$('#gmg').innerHTML='<b>'+(n==='NotAllowedError'?'카메라를 쓸 수 없어요':n==='NotFoundError'?'카메라가 없어요':n==='NotReadableError'?'다른 앱이 카메라를 쓰고 있어요':'시작하지 못했어요')+'</b><p>'+(n==='NotAllowedError'?'카메라를 허용할지 묻는 창이 뜨면 “허용”을 눌러 주세요. 화면이 새로 열리면 게임을 한 번 더 누르면 돼요. 크롬으로 열어야 하고, Claude 앱에서는 안 돼요.':'잠시 뒤 다시 해 보세요.')+'</p><button class="big" data-a="gstop">닫기</button>';}
function gSong(g){var s=GSONG.filter(function(q){return q.id===gs;})[0]||(gs==='own'?null:gRand());$('#gmg').innerHTML='<b>음악을 준비하고 있어요</b>';
 return(gs==='own'&&gOwn?Promise.resolve(gOwn):s.buf?Promise.resolve(s):fetch(s.f).then(function(r){return r.arrayBuffer();}).then(gDecode).then(function(b){GSONG.forEach(function(q){q.buf=null;});s.buf=b;s.at=s.at||0;return s;})).then(function(q){if(G!==g)return;g.song=q;gReady(g);});}
function gTap(g){return new Promise(function(y){var T=[];$('#gmg').innerHTML='<b>노래 박자에 맞춰 눌러요</b><button class="gtap" id="gtp">8</button>';$('#gtp').onpointerdown=function(){T.push(performance.now());this.textContent=Math.max(0,8-T.length);if(T.length>=8){var L=(T[7]-T[1])/6;g.song={bpm:Math.max(70,Math.min(180,6e4/L)),len:70,ext:true,last:T[7]};gReady(g);y();}};});}
function gReady(g){var c=gCtx(),q=g.song;g.b=q.beats?q.beats[q.beats.length-1]/1000/(q.beats.length-1):60/q.bpm;while(g.b<.34)g.b*=2;g.len=q.len;g.lv=gLv;g.life=[4,3,2][gLv];$('#gmg').innerHTML='<b>'+GMODE[g.mode][0]+'</b><i id="gcd">3</i>'+(q.n?'<p>♪ '+esc(q.n)+'</p>':'');
 var lead=3;if(q.ext){var since=(performance.now()-q.last)/1000;lead=Math.ceil((since+3)/g.b)*g.b-since;}
 g.lat=q.ext?0:Math.min(.35,(c.outputLatency||0)+(c.baseLatency||0));g.t0=c.currentTime+lead;g.st='count';
 if(!q.ext){g.gain=c.createGain();g.gain.gain.value=.85;g.gain.connect(c.destination);g.src=c.createBufferSource();g.src.buffer=q.buf;g.src.connect(g.gain);g.src.start(g.t0,q.at||0);}
 if(g.mode==='grab')gPlanGrab(g);else if(g.mode==='dance')gPlanDance(g);else gPlanIce(g);}
function gBlip(ok){var c=gac;if(!c)return;var t=c.currentTime,o=c.createOscillator(),v=c.createGain();o.type=ok?'triangle':'square';o.frequency.setValueAtTime(ok?880+G.combo%8*60:150,t);if(ok)o.frequency.exponentialRampToValueAtTime(1760,t+.08);v.gain.setValueAtTime(ok?.22:.12,t);v.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(v);v.connect(c.destination);o.start(t);o.stop(t+.2);}
/* 별 잡기. 쉬움: 드문드문, 폭탄 없음. 보통: 점점 자주. 어려움: 한 박자까지, 폭탄과 두 개가 많이. g.pre는 별이 미리 보이는 박자 수(최소 0.85초) */
var GPOS=[[.12,.26],[.88,.26],[.1,.55],[.9,.55],[.3,.15],[.7,.15],[.18,.8],[.82,.8]];
function gPlanGrab(g){var n=Math.floor(g.len/g.b),last=-1,B=4,L=[],v=g.lv,big=g.b<.4;g.pre=Math.max(2,Math.ceil(.85/g.b));function step(){var u=B/n;if(v===0)return u<.5||big?4:3;if(v===1)return u<.3?4:u<.65?3:2;return u<.25?2:big||u<.6?(B%8<6?2:1):B%4<2?1:2;}
 while(B<n-2){var p,q,s=step();do p=rnd(0,7);while(p===last||(last>=0&&p===last-1&&rnd(0,1))||(s<2&&last>=0&&p%2===last%2));last=p;var bomb=v>0&&B>(v>1?12:24)&&rnd(0,v>1?5:7)===0;L.push({b:B,p:GPOS[p],bomb:bomb});if(!bomb&&s>1&&B>n*[.7,.4,.2][v]&&rnd(0,[4,3,2][v])===0){q=p%2?p-1:p+1;L.push({b:B,p:GPOS[q]});}B+=s;}g.plan=L;g.tot=L.filter(function(x){return!x.bomb;}).length;}
/* 따라 춤추기: 한 동작이 L박자. 쉬움은 여덟 박자, 보통은 네 박자, 어려움은 갈수록 두 박자씩 몰아친다. 화면이 거울이라 화면 왼쪽이 아이 왼쪽 */
var GMOV={left:['왼손을 흔들어요'],right:['오른손을 흔들어요'],both:['두 손 다 만세!'],run:['제자리에서 콩콩 뛰어요'],jump:['높이 점프!'],squat:['앉았다 일어나요'],side:['옆으로 왔다 갔다'],spin:['한 바퀴 빙글!'],punch:['주먹을 앞으로 쭉쭉']};
function gPlanDance(g){var keys=Object.keys(GMOV).filter(function(k){return!(g.late&&(k==='run'||k==='jump'));}),N=Math.floor(g.len/g.b),L=[],pre='',b=4,v=g.lv,T=v===0?(g.b>.6?4:8):g.b<.4&&v===1?6:4;if(T===6)T=8;while(b+T<=N){var k,q=v===2&&b>N*.35&&b%16>=8&&g.b>.36?2:T,K=keys;if(q===2)K=keys.filter(function(z){return z!=='spin'&&z!=='side'&&z!=='squat';});do k=K[rnd(0,K.length-1)];while(k===pre);pre=k;L.push({b:b,L:q,k:k,s:0,l:0,r:0,u:0,n:0});b+=q;}g.plan=L;g.tot=L.length;}
/* 얼음땡 */
function gPlanIce(g){var t=0,L=[];var v=g.lv;while(t<g.len-14&&L.length<[5,6,9][v]){var d=v===2?rnd(3,8):rnd(6,9);L.push({a:t,z:t+d});t+=d;}g.plan=L;g.tot=L.length;g.ri=0;g.dance=0;g.tS=0;}
function gIce(g){/* 음악 위치로 진행: 얼음 때는 음악을 멈춘다 */var c=gac,t=c.currentTime-g.t0;if(!g.ice){if(g.ri<g.plan.length&&t-g.tS>=g.plan[g.ri].z){g.ice={at:c.currentTime,ok:true,warn:0};c.suspend?0:0;g.src.playbackRate.value=1e-4;g.gain.gain.value=0;g.tz=t;}
 else{g.dance=Math.min(1,g.dance+(g.m.all>.02?Math.min(.02,g.m.all*.12):-.004));}}
 else{var e=c.currentTime-g.ice.at;if(e>[1.4,1.1,.8][g.lv]+g.lat&&g.ice.ok&&g.m.all>[.019,.012,.009][g.lv]){if(++g.ice.warn>=3){g.ice.ok=false;g.life--;g.combo=0;gBlip(false);gFx(g,.5,.5,'앗, 움직였다!','#FF6B6B');}}else if(g.ice.warn>0&&g.m.all<.006)g.ice.warn--;
  if(e>[3.5,4,5][g.lv]){if(g.ice.ok&&g.dance<[.15,.25,.3][g.lv])gFx(g,.5,.5,'춤을 더 신나게!','#9CC4FF');else if(g.ice.ok){g.hit++;g.sc+=100+Math.round(g.dance*100);g.combo++;gBlip(true);gFx(g,.5,.5,g.dance>.6?'완벽한 얼음!':'얼음 성공!','#FFD23F');}g.tS+=e;g.ice=null;g.src.playbackRate.value=1;g.gain.gain.value=.85;g.dance=0;g.ri++;if(g.life<=0||g.ri>=g.plan.length)g.over=c.currentTime+2;}}
 if(g.over&&c.currentTime>g.over)gEnd();}
function gFx(g,x,y,t,c){g.fx.push({x:x,y:y,t:t,c:c,a:performance.now()});if(g.fx.length>12)g.fx.shift();}

function gLoop(){var g=G,cv=$('#gcv');if(!g||!cv)return;var W=cv.clientWidth,H=cv.clientHeight,k=Math.min(1,1100/Math.max(W,H)),w=Math.round(W*k),h=Math.round(H*k);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;g.m.set(w,h);}
 var x=cv.getContext('2d'),v=g.v,p=performance.now();lastTouch=Date.now();var fresh=g.m.step(v,p);
 if(v.videoWidth){var a=gCover(v.videoWidth,v.videoHeight,w,h);x.save();x.setTransform(-1,0,0,1,w,0);x.drawImage(v,a.x,a.y,a.w,a.h,0,0,w,h);x.restore();}x.fillStyle='rgba(16,24,43,'+(g.mode==='dance'?.42:.3)+')';x.fillRect(0,0,w,h);
 if(fresh&&g.st==='run'&&!g.ice){g.en+=g.m.all;g.enN++;}
 gFlow(x,g,w,h);
 if(g.st==='count'){var left=g.t0-gac.currentTime,e=$('#gcd');if(e)e.textContent=left>.1?Math.ceil(left):'시작!';if(left<=0){g.st='run';$('#gmg').className='gmsg off';}}
 if(g.st==='run'){var t=gac.currentTime-g.t0-g.lat,B=gBeat(g,g.mode==='ice'?t-g.tS:t);if(g.mode==='ice')gIce(g);if(G===g&&g.st==='run'){if(g.mode==='grab')gGrab(x,g,w,h,B,fresh);else if(g.mode==='dance')gDance(x,g,w,h,B,fresh);else gIceDraw(x,g,w,h,B);if(g.mode!=='ice'&&t>g.len)gEnd();}}
 if(G!==g)return;gFxDraw(x,g,w,h,p);if(g.m.lux<28&&g.st==='run'&&p%2000<1300)gText(x,'조금 어두워요. 불을 켜 주세요',w/2,h*.86,h*.04,'#fff');
 var sc=$('#gsc');if(sc)sc.textContent=g.mode==='ice'?'❤'.repeat(Math.max(0,g.life))+'  '+g.sc+'점':g.sc+'점'+(g.combo>2?'  '+g.combo+'번 연속':'');
 requestAnimationFrame(gLoop);}
/* 움직인 곳에 반짝이는 점 */
function gFlow(x,g,w,h){var m=g.m,cw=w/m.w,ch=h/m.h;x.fillStyle=g.ice?'rgba(255,107,107,.55)':'rgba(255,210,63,.5)';for(var j=0;j<m.h;j+=2)for(var i=0;i<m.w;i+=2)if(m.map[j*m.w+i]>.5){x.beginPath();x.arc((i+.5)*cw,(j+.5)*ch,cw*.45,0,7);x.fill();}}
function gText(x,t,cx,cy,s,c,al){x.font='400 '+Math.round(s)+'px Jua,Pretendard,sans-serif';var mw=x.measureText(t).width,lim=x.canvas.width*.9;if(mw>lim){s*=lim/mw;x.font='400 '+Math.floor(s)+'px Jua,Pretendard,sans-serif';}x.textAlign=al||'center';x.textBaseline='middle';x.lineWidth=s*.16;x.lineJoin='round';x.strokeStyle=G&&G.sport?gInk:'rgba(16,24,43,.85)';x.strokeText(t,cx,cy);x.fillStyle=c;x.fillText(t,cx,cy);}
function gStar(x,cx,cy,r,c){x.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;x[i?'lineTo':'moveTo'](cx+Math.cos(a)*q,cy+Math.sin(a)*q);}x.closePath();x.fillStyle=c;x.fill();x.lineWidth=r*.12;x.strokeStyle='#fff';x.lineJoin='round';x.stroke();}
function gGrab(x,g,w,h,B,fresh){var R=Math.min(w,h)*.115;g.plan.forEach(function(q){if(q.d)return;var u=B-(q.b-(g.pre||2));if(u<0)return;var cx=q.p[0]*w,cy=q.p[1]*h,left=q.b-B;
  if(!q.bomb&&left>-gLate(g)){x.beginPath();x.arc(cx,cy,R*(1+Math.max(0,left)*.75),0,7);x.lineWidth=R*.1;x.strokeStyle=left<.6?'#FFD23F':'rgba(255,255,255,.85)';x.stroke();}
  var pop=Math.min(1,u*2.5);if(q.bomb){x.beginPath();x.arc(cx,cy,R*.72*pop,0,7);x.fillStyle='#2B2F3A';x.fill();x.lineWidth=R*.1;x.strokeStyle='#FF6B6B';x.stroke();x.beginPath();x.moveTo(cx+R*.4,cy-R*.6);x.quadraticCurveTo(cx+R*.7,cy-R*1.1,cx+R*.95,cy-R*.8);x.stroke();gStar(x,cx+R*.95,cy-R*.8,R*.2,'#FFD23F');}else gStar(x,cx,cy,R*.82*pop,left<.6?'#FFD23F':'#FFB23F');
  if(!fresh)return;var ax=R*.85/w,ay=R*.85/h,z=g.m.zone(q.p[0]-ax,q.p[1]-ay,q.p[0]+ax,q.p[1]+ay);
  if(q.bomb){if(left<1&&left>-.8&&z>.3){if((q.z=(q.z||0)+1)>=2){q.d=1;g.combo=0;g.sc=Math.max(0,g.sc-50);gBlip(false);gFx(g,q.p[0],q.p[1],'펑!','#FF6B6B');}}if(left<-.8)q.d=1;return;}
  if(left<.9&&z>[.17,.24,.3][g.lv||0]){gCatch(g,q,Math.abs(left)<.45);return;}
  if(left<-gLate(g)){q.d=1;g.combo=0;}});}
function gLate(g){return[2.2,1.4,1][g.lv||0]*Math.max(1,.46/g.b);}
function gCatch(g,q,per){q.d=1;g.hit++;g.combo++;g.max=Math.max(g.max,g.combo);g.sc+=(per?100:60)+Math.min(50,g.combo*5);gBlip(true);gFx(g,q.p[0],q.p[1],per?'딱 맞았어!':'잡았다!','#FFD23F');}
function gDance(x,g,w,h,B,fresh){var i=g.pi||0;while(i<g.plan.length-1&&B>=g.plan[i+1].b)i++;g.pi=i;var q=g.plan[i],nx=g.plan[i+1],n4=q.L===2?2:4,f=(B-q.b)/q.L*n4;if(B>=q.b+q.L)return;
 if(B<4){gText(x,'첫 동작: '+GMOV[g.plan[0].k][0],w/2,h*.16,h*.075,'#fff');gMan(x,g.plan[0].k,w*.5,h*.56,Math.min(h*.36,w*.6),B);return;}
 if(!q)return;if(fresh){var m=g.m;q.n++;q.s+=m.all;q.l+=m.zone(0,0,.42,.6);q.r+=m.zone(.58,0,1,.6);q.u+=m.zone(.1,0,.9,.4);}
 gText(x,GMOV[q.k][0],w/2,h*.13,h*.085,'#FFD23F');gMan(x,q.k,w>h?w*.17:w*.5,h*.62,Math.min(h*.3,w*.5),B);for(var d=0;d<n4;d++){x.beginPath();x.arc(w/2+(d-(n4-1)/2)*h*.075,h*.235,h*(f>=d?.021:.013),0,7);x.fillStyle=f>=d?'#FFD23F':'rgba(255,255,255,.6)';x.fill();}
 if(nx){gText(x,'다음: '+GMOV[nx.k][0],w/2,h*.93,h*.042,'#fff');}
 if(f>n4*.92&&!q.d){q.d=1;var z=[.7,1,1.25][g.lv||0],n=Math.max(1,q.n),e=q.s/n,L=q.l/n,R=q.r/n,ok=e>.018*z,side=q.k==='left'?L>R*1.15:q.k==='right'?R>L*1.15:q.k==='both'?q.u/n>.03:q.k==='run'||q.k==='jump'||q.k==='spin'||q.k==='squat'?e>.035:e>.025;
  if(ok){g.hit++;g.combo++;g.max=Math.max(g.max,g.combo);g.sc+=(side?100:60)+Math.min(50,g.combo*5);gBlip(true);gFx(g,.62,.5,side?'완벽해!':'좋아!',side?'#FFD23F':'#fff');}else{g.combo=0;gFx(g,.62,.5,'더 크게!','#9CC4FF');}}}
/* 동작을 보여 주는 화면 친구 */
function gMan(x,k,cx,cy,s,B){var f=B%1,b=Math.sin(B*Math.PI),up=Math.abs(Math.sin(B*Math.PI)),y=0,dx=0,sq=0,L=[-.34,.12],R=[.34,.12],lg=.16,sx=1,wv=Math.sin(B*Math.PI*2)*.12;
 if(k==='left')L=[-.3+wv,-.52];if(k==='right')R=[.3+wv,-.52];if(k==='both'){L=[-.3-wv,-.52];R=[.3+wv,-.52];}if(k==='run'){y=-up*.08;L=[-.25,-.05+b*.15];R=[.25,-.05-b*.15];}if(k==='jump'){y=-Math.max(0,Math.sin(B*Math.PI))*.26;L=[-.3,-.45];R=[.3,-.45];}
 if(k==='squat'){sq=up*.22;L=[-.4,.02];R=[.4,.02];}if(k==='side'){dx=Math.sin(B*Math.PI/2)*.35;L=[-.4,-.1];R=[.4,-.1];}if(k==='spin'){sx=Math.cos(B*Math.PI/2);L=[-.42,-.1];R=[.42,-.1];}if(k==='punch'){L=b>0?[-.12,-.14]:[-.3,.05];R=b>0?[.3,.05]:[.12,-.14];}
 x.save();x.translate(cx+dx*s,cy+(y+sq)*s);x.scale(s*sx||.01,s);x.lineCap='round';x.lineJoin='round';function ln(c,lw){x.strokeStyle=c;x.lineWidth=lw;x.stroke();}
 function body(c,lw){x.beginPath();x.moveTo(0,-.2);x.lineTo(0,.2);x.moveTo(0,-.12);x.lineTo(L[0],L[1]);x.moveTo(0,-.12);x.lineTo(R[0],R[1]);x.moveTo(0,.2);if(k==='run'){x.lineTo(-.14,.2+(b>0?.2:.42));x.moveTo(0,.2);x.lineTo(.14,.2+(b>0?.42:.2));}else{x.lineTo(-lg-sq*.6,.55-sq);x.moveTo(0,.2);x.lineTo(lg+sq*.6,.55-sq);}ln(c,lw);}
 body('#10182B',.2);body('#FFD23F',.13);x.beginPath();x.arc(0,-.4,.17,0,7);x.fillStyle='#FFE4CF';x.fill();ln('#10182B',.035);x.fillStyle='#10182B';x.beginPath();x.arc(-.06,-.41,.02,0,7);x.arc(.06,-.41,.02,0,7);x.fill();x.beginPath();x.arc(0,-.37,.06,.3,2.8);ln('#10182B',.025);x.restore();}
function gIceDraw(x,g,w,h,B){if(g.ice){x.fillStyle='rgba(120,200,255,.32)';x.fillRect(0,0,w,h);gText(x,g.ice.ok?'얼음!':'땡!',w/2,h*.3,h*.24,g.ice.ok?'#fff':'#FF6B6B');gText(x,'움직이면 안 돼요',w/2,h*.5,h*.06,'#fff');}
 else{gText(x,'춤춰!',w/2,h*.2,h*(.13+.02*Math.abs(Math.sin(B*Math.PI))),'#FFD23F');var W=w*.5,y=h*.88;x.fillStyle='rgba(16,24,43,.7)';x.fillRect(w/2-W/2,y,W,h*.05);x.fillStyle='#FFD23F';x.fillRect(w/2-W/2,y,W*g.dance,h*.05);gText(x,'신나게 움직일수록 점수가 커져요',w/2,y-h*.045,h*.042,'#fff');}
 gText(x,Math.min(g.plan.length,g.ri+1)+' / '+g.plan.length,w/2,h*.06,h*.045,'#fff');}
function gFxDraw(x,g,w,h,p){g.fx=g.fx.filter(function(f){return p-f.a<900;});g.fx.forEach(function(f){var u=(p-f.a)/900;x.globalAlpha=1-u*u;for(var i=0;i<7;i++){var a=i*.9+f.x*9,r=h*(.05+.17*u);gStar(x,f.x*w+Math.cos(a)*r,f.y*h+Math.sin(a)*r,h*.016,f.c);}gText(x,f.t,Math.max(w*.14,Math.min(w*.86,f.x*w)),f.y*h-h*.09*u,h*.06,f.c);x.globalAlpha=1;});}
function gOff(g){if(g.kill)g.kill();try{if(g.src)g.src.stop();}catch(e){}if(g.stream)g.stream.getTracks().forEach(function(t){t.stop();});g.v.srcObject=null;}
function gStop(){var g=G;if(!g)return;G=null;gOff(g);var e=$('#game');e.className='';e.innerHTML='';lastTouch=tabAt=Date.now();render();}
function gEnd(){var g=G;if(!g||g.st==='end')return;g.st='end';gOff(g);var mv=g.enN?g.en/g.enN:0,rate=g.tot?g.hit/g.tot:0,ok=g.mode==='ice'?g.hit>=2&&mv>.008:rate>=.3,got=[];
 if(ok)g.kids.forEach(function(k){if(award(k.id,'mv:'+g.mode,GMV,true))got.push(k.name);});G=null;tabAt=lastTouch=Date.now();
 var e=$('#game');e.className='on end';e.innerHTML='<div class="gend"><div class="es">★</div><h1>'+(ok?rate>.8?'최고의 무대!':'잘했어요!':'조금만 더 움직여 볼까?')+'</h1><p class="gp">'+g.sc+'점</p><p>'+(g.mode==='ice'?'얼음 성공 ':g.mode==='grab'?'잡은 별 ':'맞춘 동작 ')+g.hit+' / '+g.tot+(g.max>2?', 최고 '+g.max+'번 연속':'')+'</p><p class="gsn">'+GLV[g.lv]+(g.song&&g.song.n?' · ♪ '+esc(g.song.n):'')+'</p><p class="gg">'+(got.length?got.map(esc).join(', ')+' ★ +'+GMV:ok?'오늘 이 게임 별은 이미 받았어요':'별은 끝까지 신나게 하면 받아요')+'</p><button class="big" data-a="gst" data-x="'+g.mode+'">한 번 더</button> <button class="big ghost" data-a="gclose">그만하기</button></div>';
 if(got.length){Snd.chime('star');}}
function gFile(f){if(!f)return;toast('박자를 찾고 있어요');var r=new FileReader();r.onload=function(){gDecode(r.result).then(function(b){if(b.duration<25){toast('25초보다 긴 음악을 골라 주세요');return;}setTimeout(function(){var q=gBeats(b);gOwn={id:'own',n:f.name.replace(/\.[^.]+$/,'').slice(0,14),buf:b,bpm:q.bpm,at:q.at,len:q.len};gs='own';toast('준비됐어요');if(tab==='game')render();},50);},function(){toast('이 파일은 열 수 없어요. mp3 파일로 해 주세요');});};r.readAsArrayBuffer(f);}
