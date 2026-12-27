/* 인형뽑기. 게임 탭의 네 번째 메뉴. 별을 쓰지 않고 아이마다 하루 S.cw.max번. 집게를 내리는 순간 횟수를 쓰고 결과를 정해 바로 저장한다.
   S.cw = {on, max 하루 횟수, w:{d,t 오늘 횟수, c 오늘 뽑은 수, h:{인형: 개수}, all 다 모은 별을 받았는지}, i:{…}}
   3D 도구(sBall, sRod, sBox, sMat, sSize)와 소리(sS)는 sport.js, 화면 틀은 gacha.js 것을 같이 쓴다. doll/*.png는 아래 cwDoll을 미리 찍어 둔 그림 */
var CLAW=true;
/* id, 이름, 몸 색, 배와 입 색, 귀 모양, 나오는 정도, 말 */
var CWD=[
 {id:'bear',n:'곰',c:'#B98250',b:'#F3DDB8',w:10,v:'곰 인형을 뽑았어!'},
 {id:'rabbit',n:'토끼',c:'#FFF4EA',b:'#FFC4CE',w:10,v:'토끼 인형을 뽑았어!'},
 {id:'cat',n:'고양이',c:'#AEB6C6',b:'#FFFFFF',w:10,v:'고양이 인형을 뽑았어!'},
 {id:'dog',n:'강아지',c:'#F3E3C8',b:'#A9785A',w:10,v:'강아지 인형을 뽑았어!'},
 {id:'chick',n:'병아리',c:'#FFD84F',b:'#F7A93B',w:10,v:'병아리 인형을 뽑았어!'},
 {id:'pig',n:'돼지',c:'#FFB3C1',b:'#F2869B',w:10,v:'돼지 인형을 뽑았어!'},
 {id:'frog',n:'개구리',c:'#7CC95F',b:'#E9F7C8',w:8,v:'개구리 인형을 뽑았어!'},
 {id:'peng',n:'펭귄',c:'#5B7FA6',b:'#FFFDF5',w:8,v:'펭귄 인형을 뽑았어!'},
 {id:'fox',n:'여우',c:'#EE8242',b:'#FFF6EA',w:7,v:'여우 인형을 뽑았어!'},
 {id:'panda',n:'판다',c:'#FFFFFF',b:'#3B3B46',w:7,v:'판다 인형을 뽑았어!'},
 {id:'dino',n:'아기 공룡',c:'#54B8A6',b:'#FFE9A8',w:4,v:'우와, 귀한 아기 공룡 인형을 뽑았어!'},
 {id:'uni',n:'유니콘',c:'#FDF7FF',b:'#C9A2F2',w:3,v:'우와, 귀한 유니콘 인형을 뽑았어!'}];
var CWV={go:{v:'화살표로 집게를 움직이고, 잡기를 눌러 봐!'},miss:{v:'아깝다! 인형 한가운데에 맞춰 보자.'},slip:{v:'앗, 미끄러졌다! 조금만 더 가운데로 맞춰 보자.'},all:{v:'축하해! 인형을 모두 모았어!'}};
function cwD(id){return CWD.filter(function(d){return d.id===id;})[0];}
function cwK(id){var g=S.cw[id]=S.cw[id]||{},t=ds(now());if(!g.h)g.h={};if(g.d!==t){g.d=t;g.t=0;g.c=0;}return g;}
function cwMax(){return Math.max(1,Math.min(5,+S.cw.max||3));}
function cwLeft(id){return Math.max(0,cwMax()-cwK(id).t)+(window.GACHA?gcHas(id,'cl'):0);}/* 별 뽑기에서 나온 「한 판 더」까지 */
function cwN(id){var h=cwK(id).h;return CWD.filter(function(d){return h[d.id]>0;}).length;}
function vClaw(){var id=gcWho(),k=kid(id),L=cwLeft(id),h=cwK(id).h,dots='',i,ok=S.cw.on&&L>0;for(i=0;i<Math.max(cwMax(),L);i++)dots+='<i class="'+(i<L?'on':'')+'"></i>';
 return'<div class="gcw cww k'+id+'"><section class="gcm"><img class="cwm" src="doll/machine.jpg" alt=""><div class="gcs1"><b>'+esc(k.name)+' ★ '+S.stars[id]+'</b><span>오늘 남은 횟수 <em>'+dots+'</em></span></div><button class="gcgo" data-a="cwgo" data-k="'+id+'" '+(ok?'':'disabled')+'>'+(!S.cw.on?'지금은 쉬는 중이에요':L?'인형 뽑으러 가기':'내일 또 할 수 있어요')+'</button></section>'
 +'<section class="cwr"><h3>'+esc(k.name)+'의 인형 '+cwN(id)+' / '+CWD.length+'</h3><div class="cwl">'+CWD.map(function(d){var n=h[d.id]||0;return'<div class="'+(n?'':'no')+'"><img src="doll/'+d.id+'.png" alt=""><p><b>'+d.n+'</b>'+(n>1?'<span>×'+n+'</span>':d.w<5?'<span class="ra">귀함</span>':'')+'</p></div>';}).join('')+'</div></section></div>';}
function cwSet(){return'<h3>인형뽑기</h3><div class="fr"><label class="tg"><input type="checkbox" data-c="cw:on"'+(S.cw.on?' checked':'')+'> 켜기</label>하루 '+sel('cw:max',[[1,'1번'],[2,'2번'],[3,'3번'],[4,'4번'],[5,'5번']],cwMax())+'</div><p class="hint">별을 쓰지 않아요. 처음 뽑은 인형은 별 3개, 있는 인형은 별 1개, 12가지를 다 모으면 별 30개를 한 번 받아요.</p>';}

/* ---------- 인형 만들기 (앞은 -z) ---------- */
function cwDoll(id){var d=cwD(id),g=new THREE.Group(),c=d.c,b=d.b,h=new THREE.Group(),i;sBall(.36,c,0,.33,0,g,1,.95,.9);sBall(.25,id==='panda'||id==='dog'?'#FFFFFF':id==='rabbit'||id==='uni'?'#FFFFFF':b,0,.32,-.15,g,1,1.05,.85);
 [-1,1].forEach(function(s){var a=id==='panda'?b:c;sBall(.13,a,s*.34,.4,-.1,g,.8,1.35,.9).rotation.z=s*.6;sBall(.15,id==='chick'||id==='peng'?'#F7A93B':a,s*.2,.1,-.24,g,1,.8,1.3);});
 h.position.set(0,.9,-.02);g.add(h);sBall(.44,c,0,0,0,h,1.08,.94,.98);
 [-1,1].forEach(function(s){
  if(id==='bear'||id==='panda'){var e=id==='panda'?b:c;sBall(.15,e,s*.34,.34,.02,h);if(id==='bear')sBall(.085,b,s*.34,.35,-.09,h,1,1,.6);else sBall(.13,b,s*.18,.03,-.36,h,.9,1.2,.5).rotation.z=-s*.4;}
  if(id==='rabbit'){sBall(.11,c,s*.17,.62,.03,h,1,2.9,.7).rotation.z=-s*.14;sBall(.06,b,s*.17,.61,-.045,h,1,3.4,.4).rotation.z=-s*.14;}
  if(id==='cat'||id==='fox'){var f=sMesh(new THREE.ConeGeometry(.16,.34,14),c,s*.28,.42,.02,h);f.rotation.z=-s*.32;var f2=sMesh(new THREE.ConeGeometry(.09,.2,12),id==='fox'?'#5A3A2A':'#FFB9B0',s*.28,.41,-.085,h);f2.rotation.z=-s*.32;}
  if(id==='dog')sBall(.15,b,s*.45,.05,0,h,.65,1.7,1).rotation.z=s*.25;
  if(id==='pig'){var p=sMesh(new THREE.ConeGeometry(.12,.22,10),b,s*.27,.4,-.06,h);p.rotation.z=-s*.5;}
  if(id==='frog'){sBall(.16,c,s*.23,.38,-.08,h);sBall(.115,'#FFFFFF',s*.23,.41,-.17,h);sBall(.065,'#3A2A22',s*.23,.42,-.265,h);}
  if(id==='uni')sBall(.09,c,s*.3,.4,.05,h,.8,1.8,.7).rotation.z=-s*.3;
  sBall(.06,'#FF9E9E',s*.3,-.12,-.32,h,1.2,.75,.45);});
 if(id!=='frog')sEyes(h,.02,-.4,.17,.068);
 if(id==='bear'||id==='dog'||id==='cat'||id==='fox'||id==='panda'){sBall(.18,id==='dog'||id==='panda'?'#FFFFFF':b,0,-.12,-.33,h,1.2,.8,.75);sBall(.055,'#4A3024',0,-.05,-.47,h,1.2,.85,.8);}
 if(id==='rabbit')sBall(.045,'#F2788F',0,-.07,-.44,h,1.2,.85,.8);
 if(id==='pig'){sBall(.14,b,0,-.08,-.38,h,1.2,.9,.6);[-1,1].forEach(function(s){sBall(.03,'#B85068',s*.055,-.07,-.46,h,1,1.3,.6);});}
 if(id==='chick'||id==='peng'){if(id==='peng')sBall(.35,b,0,-.06,-.125,h,1.08,.92,.88);var k=sMesh(new THREE.ConeGeometry(.09,.18,12),'#F7963B',0,-.08,-.48,h);k.rotation.x=-Math.PI/2;k.scale.x=1.3;}
 if(id==='chick')for(i=-1;i<2;i++)sBall(.06,'#FFC21F',i*.07,.45+(i?0:.05),0,h,.8,1.7,.8).rotation.z=-i*.5;
 if(id==='frog'){var m=sMesh(new THREE.TorusGeometry(.17,.018,6,16,Math.PI),'#3F7A33',0,-.06,-.39,h);m.rotation.z=Math.PI;}
 if(id==='dino'){sBall(.2,'#7FD1BF',0,-.12,-.3,h,1.3,.8,.8);[-1,1].forEach(function(s){sBall(.022,'#2F6E62',s*.07,-.06,-.455,h);});for(i=0;i<4;i++)sMesh(new THREE.ConeGeometry(.1,.22,8),'#FFC94D',0,.43-i*i*.05,-.1+i*.17,h).rotation.x=i*.45;var t=sMesh(new THREE.ConeGeometry(.17,.6,12),c,0,.24,.46,g);t.rotation.x=1.9;}
 if(id==='uni'){var n=sMesh(new THREE.ConeGeometry(.075,.4,12),'#FFD23F',0,.55,-.2,h);n.rotation.x=-.3;['#F49AC1','#C9A2F2','#8EC5F5','#F49AC1','#C9A2F2'].forEach(function(q,j){sBall(.13,q,.05*(j%2?1:-1),.44-j*j*.035,.02+j*.13,h);});sBall(.13,b,0,-.13,-.34,h,1.2,.75,.8);}
 if(id==='fox'||id==='cat')sBall(.14,c,.28,.28,.38,g,.8,1.9,.8).rotation.z=-.5;
 sBall(.055,'#E8413C',0,.6,-.33,g);return g;}

/* ---------- 놀이 ---------- */
function cwGo(id){if(G||!S.cw.on||cwLeft(id)<1)return;hush();gCtx();var el=$('#game');
 el.className='on sp cwg';el.innerHTML='<canvas id="g3d"></canvas><div class="cwh"><b>'+esc(kid(id).name)+'</b><i id="cwt">30</i></div><button class="gx cwx" data-a="gstop">그만하기</button><div class="cwp" id="cwp">'+[['u','M12 5l8 11H4z','위'],['l','M5 12l11-8v16z','왼쪽'],['r','M19 12L8 4v16z','오른쪽'],['d','M12 19L4 8h16z','아래']].map(function(q){return'<button data-d="'+q[0]+'" class="cwk-'+q[0]+'" aria-label="'+q[2]+'"><svg viewBox="0 0 24 24"><path d="'+q[1]+'" fill="currentColor"/></svg></button>';}).join('')+'</div><button class="cwb" id="cwb" data-a="cwdrop">잡기!</button><div class="gmsg" id="gmg"><b>인형을 채우고 있어요</b></div>';
 /* 배경 음악은 sMusic이 mode 이름의 파일을 튼다 */
 var g=G={claw:1,mode:'hoop',id:id,v:{},st:'prep',t:0,left:30,k:{},x:0,z:-.3,y:4.3,vx:0,vz:0,op:1};
 var P=$('#cwp');function up(e){for(var q in g.k)if(g.k[q]===e.pointerId)delete g.k[q];cwLit(g);}
 P.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;e.preventDefault();g.k[b.getAttribute('data-d')]=e.pointerId;cwLit(g);});
 /* 누른 채 다른 화살표로 미끄러져도 따라간다 */
 P.addEventListener('pointermove',function(e){var on=false,q;for(q in g.k)on=on||g.k[q]===e.pointerId;if(!on)return;var o=document.elementFromPoint(e.clientX,e.clientY),b=o&&o.closest&&o.closest('#cwp button');if(b&&!g.k[b.getAttribute('data-d')]){up(e);g.k[b.getAttribute('data-d')]=e.pointerId;cwLit(g);}});
 ['pointerup','pointercancel'].forEach(function(n){el.addEventListener(n,up);});P.addEventListener('contextmenu',function(e){e.preventDefault();});
 sLoad().then(function(){if(G!==g)return;cwScene(g);$('#gmg').className='gmsg off';g.st='move';sMusic(g);cwLoop();setTimeout(function(){if(G===g&&g.st==='move')say(CWV.go.v,null,{local:1});},500);}).catch(function(e){if(G!==g)return;$('#gmg').innerHTML='<b>'+(e&&e.name==='load'?'게임을 받지 못했어요':'이 기기에서는 3D 게임을 할 수 없어요')+'</b><p>'+(e&&e.name==='load'?'인터넷을 확인하고 다시 해 주세요.':'별 뽑기는 할 수 있어요.')+'</p><button class="big" data-a="gstop">닫기</button>';});}
function cwLit(g){[].forEach.call(document.querySelectorAll('#cwp button'),function(b){b.className=b.className.replace(' on','')+(g.k[b.getAttribute('data-d')]!==undefined?' on':'');});}
/* 어떤 인형을 넣을까: 귀한 것은 적게, 아직 없는 인형은 셋 이상 */
function cwFill(id,n){var h=cwK(id).h,L=[],no=shuf(CWD.filter(function(d){return!h[d.id];})).slice(0,3),sum=CWD.reduce(function(a,d){return a+d.w;},0);no.forEach(function(d){L.push(d.id);});while(L.length<n){var r=Math.random()*sum,i=0;while((r-=CWD[i].w)>=0)i++;if(L.filter(function(q){return q===CWD[i].id;}).length<(CWD[i].w<5?1:3))L.push(CWD[i].id);}return shuf(L);}
var CWX=[-2.35,1.2];/* 나오는 구멍 */
function cwBar(a,b,r,c,p){var A=new THREE.Vector3(a[0],a[1],a[2]),B=new THREE.Vector3(b[0],b[1],b[2]),m=sRod(r,A.distanceTo(B),c,0,0,0,p);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.sub(A).normalize());return m;}
function cwScene(g){var r=g.r=new THREE.WebGLRenderer({canvas:$('#g3d'),antialias:true,powerPreference:'high-performance'}),s=g.s=new THREE.Scene(),i,j,sky='#BDE8F2';sBendOn();r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));s.background=new THREE.Color(sky);s.fog=new THREE.Fog(sky,30,70);
 s.add(new THREE.HemisphereLight(0xffffff,0xf1e2d0,.8));var d=new THREE.DirectionalLight(0xfff1d8,.38);d.position.set(4,12,9);s.add(d);g.c=new THREE.PerspectiveCamera(46,1,.1,120);g.fov=46;
 /* 숲속 마을의 오락실 앞마당 */
 var bg=new THREE.Group();bg.position.y=-3.05;s.add(bg);sBox(80,.3,60,'#7CC576',0,-.15,-14,bg);for(i=-4;i<=4;i++)sTree(bg,i*4.4+(i%2),-11-Math.abs(i%3)*2,1.9);[-1,1].forEach(function(q){sTree(bg,q*8,-3.5,1.7);sFlowers(bg,[[q*5.4,1.5],[q*6.6,.4],[q*6,2.4],[q*7.6,1.6]]);});[[-9,8,-22,1.8],[8,9,-24,2.2]].forEach(function(q){sCloud(s,q[0],q[1],q[2],q[3]);});
 /* 기계 */
 var pk='#FF8FA3',cr='#FFF6E4';sBox(7.2,3,4.9,pk,0,-1.62,0,s);sBox(7.4,.3,5.1,cr,0,-.14,0,s);sBox(7.4,.3,5.1,cr,0,-3,0,s);sBox(6.3,.1,4.1,'#CFEFFB',0,.02,0,s);
 sBox(1.9,1.5,.1,'#5B3A4A',CWX[0],-1.6,2.47,s);sBox(1.6,1.2,.12,'#2E2030',CWX[0],-1.65,2.48,s);sBox(1.6,.7,.08,'#FFD8E0',CWX[0],-1.38,2.56,s,.55);for(i=0;i<3;i++)sBall(.17,['#FFD35C','#7FB4E8','#7CC58A'][i],1.2+i*.75,-1.5,2.5,s,1,1,.6);
 [-1,1].forEach(function(a){[-1,1].forEach(function(b){sRod(.15,6.2,cr,a*3.45,2.9,b*2.3,s);});});var bk=sBox(6.8,6,.1,'#FFE3B8',0,2.95,-2.35,s);for(i=0;i<5;i++)for(j=0;j<4;j++)sBall(.17,['#FFC9D3','#FFFFFF','#FFD98A'][(i+j)%3],-2.6+i*1.3+(j%2)*.3,1.6+j*1.15,-2.29,s,1,1,.25);
 sBox(7.4,1.15,5.1,pk,0,6.5,0,s);sBox(7.6,.22,5.3,cr,0,5.92,0,s);sBox(7.6,.22,5.3,cr,0,7.1,0,s);g.lamp=[];for(i=0;i<11;i++){var lm=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),new THREE.MeshBasicMaterial({color:0xfff3b0}));lm.position.set(-3.2+i*.64,6.5,2.6);s.add(lm);g.lamp.push(lm);}
 [-1,1].forEach(function(q){sBox(.04,5.7,4.4,'#DFF6FF',q*3.45,2.95,0,s,.16);});
 /* 구멍 */sBox(1.45,.06,1.5,'#4A3040',CWX[0],.08,CWX[1],s);sBox(.08,.75,1.6,'#FFFFFF',CWX[0]+.76,.42,CWX[1],s,.5);sBox(1.55,.75,.08,'#FFFFFF',CWX[0],.42,CWX[1]-.78,s,.5);sBox(1.55,.09,.1,pk,CWX[0],.8,CWX[1]-.78,s);sBox(.1,.09,1.6,pk,CWX[0]+.76,.8,CWX[1],s);
 /* 인형: 바닥 두세 줄, 위에 세 개 */
 var at=[],q;[-1.45,-.25,1].forEach(function(z,a){for(i=0;i<5;i++){var x=-2.5+i*1.22+(a%2?.12:0);if(z>0&&i<2)continue;at.push([x+(Math.random()-.5)*.16,.08,z+(Math.random()-.5)*.16]);}});[[-1.3,-.85],[.6,-.85],[1.9,.4]].forEach(function(a){at.push([a[0]+(Math.random()-.5)*.3,.72,a[1]]);});
 g.D=cwFill(g.id,at.length).map(function(id,n){var o=cwDoll(id),a=at[n];o.position.set(a[0],a[1],a[2]);o.rotation.y=Math.PI+(Math.random()-.5)*.9;o.rotation.z=(Math.random()-.5)*.18;o.scale.setScalar(.86);s.add(o);return{id:id,o:o,x:a[0],y:a[1],z:a[2]};});
 /* 집게 */
 g.rail=sBox(6.8,.14,.2,'#B8C4D6',0,5.6,0,s);g.car=sBox(.8,.3,.6,'#8FA0B8',0,5.4,0,s);g.wire=sRod(.035,1,'#7A8699',0,4,0,s);g.cl=new THREE.Group();s.add(g.cl);sRod(.24,.34,'#FFD35C',0,.1,0,g.cl,.17);sBall(.24,'#F2B33D',0,-.07,0,g.cl,1,.6,1);
 g.pr=[0,1,2].map(function(n){var a=new THREE.Group(),b=new THREE.Group();a.rotation.y=n*2.0944;b.position.set(0,-.06,.17);cwBar([0,0,0],[0,-.36,.42],.055,'#C9D3E2',b);cwBar([0,-.36,.42],[0,-1.0,.24],.055,'#C9D3E2',b);sBall(.075,'#C9D3E2',0,-.36,.42,b);sBall(.085,'#F0766B',0,-1.0,.24,b);a.add(b);g.cl.add(a);return b;});
 /* 어디로 내려갈지 보여 주는 동그라미 */
 g.ring=new THREE.Mesh(new THREE.RingGeometry(.4,.52,32),new THREE.MeshBasicMaterial({color:0xff3b5c,transparent:true,opacity:.85,depthTest:false}));g.ring.rotation.x=-Math.PI/2;g.ring.renderOrder=9;s.add(g.ring);g.beam=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1,8),new THREE.MeshBasicMaterial({color:0xff3b5c,transparent:true,opacity:.35}));s.add(g.beam);
 g.kill=function(){try{s.traverse(function(o){if(o.geometry)o.geometry.dispose();});r.dispose();if(r.forceContextLoss)r.forceContextLoss();}catch(e){}SM={};};s.traverse(function(o){o.frustumCulled=false;});cwCam(g);}
function cwCam(g){var a,e=$('#g3d');a=e.clientWidth/e.clientHeight;g.fov=46;sSize(g);g.c.fov=a<1?Math.min(80,2*Math.atan(Math.tan(20*Math.PI/180)*1.12/a)*180/Math.PI):2*Math.atan(.4245*Math.max(1,1.8/a))*180/Math.PI;g.c.updateProjectionMatrix();g.c.position.set(0,6.1,10.4);g.c.lookAt(0,a<1?1.2:1.75,0);}
/* 집게 아래에 있는 인형: 위에 얹힌 것이 먼저 */
function cwUnder(g){var B=null,m=9;g.D.forEach(function(d){if(d.off)return;var q=Math.hypot(d.x-g.x,d.z-g.z),s=q-(d.y>.5?.3:0);if(q<.95&&s<m){m=s;B=d;B.q=q;}});return B;}
/* 가운데에 가까울수록 잘 잡힌다. 0.24 안쪽은 꼭 잡히고 0.68 밖은 못 잡는다. 오늘 하나도 못 뽑은 마지막 판은 더 너그럽다 */
function cwOdds(q,kind){return q<(kind?.42:.24)?1:q<.68?Math.max(kind?.6:.1,1-(q-.24)/.44):0;}
function cwDrop(){var g=G;if(!g||!g.claw||g.st!=='move')return;var k=cwK(g.id),u=cwUnder(g),p,h;
 if(Math.abs(g.x-CWX[0])<.8&&g.z>CWX[1]-.85&&!u){toast('거기는 인형이 나오는 구멍이에요');if(g.left>0)return;}
 p=u?cwOdds(u.q,cwLeft(g.id)===1&&!k.c&&cwMax()>1):0;g.k={};cwLit(g);if(k.t>=cwMax()&&gcHas(g.id,'cl'))gcK(g.id).inv.cl--;k.t++;g.u=u;g.res=u&&Math.random()<p?'win':u&&u.q<.68?'slip':'miss';
 if(g.res==='win'){h=k.h;g.nw=!h[u.id];h[u.id]=(h[u.id]||0)+1;k.c=(k.c||0)+1;g.st1=S.stars[g.id];award(g.id,'cw:'+k.t,g.nw?3:1,true);if(!k.all&&cwN(g.id)===CWD.length){k.all=1;g.all=1;S.stars[g.id]+=30;S.total[g.id]+=30;}g.got=S.stars[g.id]-g.st1;}
 save();g.st='down';g.ty=u?u.y+1.42:1.15;g.slipAt=g.res==='slip'?(Math.random()<.5?2.4+Math.random():9):0;$('#game').classList.add('cwoff');sS('net');}
function cwLoop(){var g=G,L;if(!g||!g.claw||!$('#g3d'))return;var p=performance.now(),dt=Math.min(.05,(p-(g.pt||p))/1000),k=g.k,f=Math.min(1,dt*8);g.pt=p;g.t+=dt;lastTouch=Date.now();cwCam(g);
 function to(v,t,s){var d=t-v;return Math.abs(d)<=s*dt?t:v+(d>0?1:-1)*s*dt;}
 if(g.st==='move'){var tx=((k.r!==undefined?1:0)-(k.l!==undefined?1:0))*2.1,tz=((k.d!==undefined?1:0)-(k.u!==undefined?1:0))*1.8;g.vx+=(tx-g.vx)*Math.min(1,dt*12);g.vz+=(tz-g.vz)*Math.min(1,dt*12);g.x=Math.max(-2.85,Math.min(2.85,g.x+g.vx*dt));g.z=Math.max(-1.75,Math.min(1.75,g.z+g.vz*dt));
  g.left-=dt;L=Math.max(0,Math.ceil(g.left));if(L!==g.ls){g.ls=L;$('#cwt').textContent=L;$('#cwt').className=L<=5?'hot':'';if(L<=5&&L)gcSnd('t');}if(g.left<=0){g.left=0;cwDrop();}}
 else if(g.st==='down'){g.vx=g.vz=0;g.y=to(g.y,g.ty,2.6);if(g.y===g.ty){g.st='close';g.wt=0;}}
 else if(g.st==='close'){g.wt+=dt;g.op=Math.max(g.res==='miss'?0:.3,1-g.wt*2);if(g.wt>.65){g.st='up';if(g.res!=='miss'){g.hd=g.u;g.hd.off=1;g.hx=g.hd.o.position.x-g.x;g.hz=g.hd.o.position.z-g.z;sS('good');}}}
 else if(g.st==='up'){g.y=to(g.y,4.3,1.9);if(g.hd&&g.slipAt&&g.y>g.slipAt)cwSlip(g);if(g.y>=4.3)g.st='back';}
 else if(g.st==='back'){var ox=g.x;g.x=to(g.x,CWX[0],2.3);g.z=to(g.z,CWX[1],1.7);g.vx=(g.x-ox)/(dt||1);if(g.hd&&g.slipAt===9&&g.x<Math.max(CWX[0]+.95,Math.min(g.u.x-.5,1.6)))cwSlip(g);if(g.x===CWX[0]&&g.z===CWX[1]){g.st='open';g.wt=0;}}
 else if(g.st==='open'){g.vx=0;g.wt+=dt;g.op=Math.min(1,.3+g.wt*2.5);if(g.hd&&g.wt>.2){g.f=g.hd;g.f.v=0;g.f.end=-3.4;g.hd=null;sS('win');}if(g.wt>(g.res==='win'?1.15:.5)){g.st='fin';cwEnd(g);return;}}
 if(g.hd){var a=g.hd.o,s=Math.sin(g.t*6)*.05;g.hx*=1-f*.5;g.hz*=1-f*.5;a.position.set(g.x+g.hx,g.y-1.34,g.z+g.hz);a.rotation.z=s-g.vx*.06;a.rotation.y+=(Math.PI-a.rotation.y)*f*.3;}
 if(g.f){g.f.v+=14*dt;g.f.o.position.y-=g.f.v*dt;if(g.f.o.position.y<=g.f.end){g.f.o.position.y=g.f.end;if(g.f.end>-1){sS('net');g.f=null;}else g.f.o.visible=false;}}
 g.cl.position.set(g.x,g.y,g.z);g.cl.rotation.z=-g.vx*.05;g.cl.rotation.x=g.vz*.05;g.pr.forEach(function(b){b.rotation.x=.18-g.op*.62;});g.rail.position.z=g.z;g.car.position.set(g.x,5.4,g.z);var len=5.3-g.y;g.wire.scale.y=len;g.wire.position.set(g.x,g.y+len/2,g.z);
 var mv=g.st==='move',u=mv?cwUnder(g):null,ry=u&&u.q<.68?u.y+1.22:.12;g.ring.visible=g.beam.visible=mv;if(mv){g.ring.position.set(g.x,ry,g.z);var hit=u&&u.q<.68;g.ring.material.color.set(hit?(u.q<.24?0x12b76a:0xffb020):0xff3b5c);g.beam.material.color.copy(g.ring.material.color);var bl=Math.max(.1,g.y-1-ry);g.beam.scale.y=bl;g.beam.position.set(g.x,ry+bl/2,g.z);if(u&&hit)u.o.rotation.z=Math.sin(g.t*9)*.05;}
 var sh=Math.floor(g.t*4);if(sh!==g.lm){g.lm=sh;g.lamp.forEach(function(m,i){m.material.color.set((i+sh)%2?0xfff3b0:0xff6f91);});}
 g.r.render(g.s,g.c);requestAnimationFrame(cwLoop);}
function cwSlip(g){var d=g.hd;g.hd=null;d.v=0;d.end=.1;d.x=d.o.position.x;d.z=d.o.position.z;if(d.x<CWX[0]+1.2&&d.z>CWX[1]-1.1){d.x=d.o.position.x=CWX[0]+1.35;}g.f=d;sS('bad');}
function cwEnd(g){var win=g.res==='win',d=g.u&&cwD(g.u.id),id=g.id,n=cwLeft(id),e=$('#game');if(G!==g)return;G=null;gOff(g);lastTouch=tabAt=Date.now();e.className='on end gco cwe'+(win&&(g.nw||g.all)?' big1':'');
 e.innerHTML='<div class="gend" style="--gc:'+(win?d.c==='#FFFFFF'||d.c==='#FFF4EA'||d.c==='#FDF7FF'?'#FF9FB4':d.c:'#3A4668')+'">'+(win||d?'<div class="gcc'+(win?'':' sad')+'"><div><img src="doll/'+d.id+'.png" alt=""></div></div>':'')+'<h1>'+(win?d.n+' 인형'+(g.nw?', 처음 만났어요!':'!'):g.res==='slip'?'앗, 미끄러졌어요!':'아깝다!')+'</h1>'+(win?'<p>'+(g.all?'12가지를 모두 모았어요!':'모은 인형 '+cwN(id)+' / '+CWD.length)+'</p><p class="gg">★ +'+g.got+'</p>':'<p>동그라미가 초록색일 때 잡으면 꼭 잡혀요</p>')+'<button class="big" data-a="'+(n?'cwgo':'gclose')+'" data-k="'+id+'">'+(n?'한 번 더 (오늘 '+n+'번 남음)':'내일 또 만나요')+'</button>'+(n?' <button class="big ghost" data-a="gclose">그만하기</button>':'')+'</div>';
 if(win)Snd.chime('star');var t=g.all?CWV.all.v:win?d.v:CWV[g.res].v;setTimeout(function(){if(!G&&$('#game').className.indexOf('cwe')>=0)say(t,null,{local:1});},700);}
