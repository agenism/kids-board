/* 스킨: 디자인 10가지, 저마다 밝게(l)와 어둡게(d). 고른 것은 이 기기에만 남긴다(localStorage board-skin "번호l|d").
   색은 app.css 맨 위 [data-sk][data-md] 변수, 모양은 app.css 맨 아래 .sk번호 규칙. 새 화면을 만들 때는 색을 직접 쓰지 말고 변수를 쓴다.
   그림: skin/icons.webp(가로 8칸, 아래 IC 번호), skin/kid_b|g.webp, skin/season_*.webp */
var SKN=[['1','기본','원래 디자인에 시간줄'],['2','깔끔 카드','하얗고 시원하게'],['3','큰 글자','멀리서도 또렷하게'],['4','가는 선','선으로만 단정하게'],['5','시간줄','하루를 가로로 한눈에'],['6','하루 계획표','하루를 세로로 한눈에'],['7','말랑 그림','입체 그림과 파스텔'],['8','사계절 그림책','계절마다 다른 마을'],['9','공책과 칠판','밝게 공책, 어둡게 칠판'],['10','도트 게임','게임기 화면처럼']],
 SK=(function(){var v='';try{v=localStorage.getItem('board-skin')||'';}catch(e){}var m=/^(10|[1-9])([ld])$/.exec(v);return{n:m?m[1]:'1',m:m?m[2]:'l'};})();
function skSeason(){var m=new Date().getMonth();return m<2||m>10?'winter':m<5?'spring':m<8?'summer':'autumn';}
function skFont(n){var u=n==='9'?'https://fonts.googleapis.com/css2?family=Gaegu:wght@700&display=swap':n==='10'?'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css':'';if(!u||document.getElementById('skf'+n))return;var l=document.createElement('link');l.rel='stylesheet';l.id='skf'+n;l.href=u;document.head.appendChild(l);}
function skApply(){var h=document.documentElement;h.setAttribute('data-sk',SK.n);h.setAttribute('data-md',SK.m);h.className='sk'+SK.n+(SK.m==='d'?' dk':' lt')+(/^(1|10)$/.test(SK.n)?'':' lp');h.style.setProperty('--se','url("skin/season_'+skSeason()+'.webp")');skFont(SK.n);}
skApply();
function skSet(n,m){SK.n=String(n);SK.m=m;try{localStorage.setItem('board-skin',SK.n+SK.m);}catch(e){}skApply();if(window.size)size();render();}
function ic3(i){return'<i class="ic3" style="background-position:'+(i%8*100/7).toFixed(3)+'% '+((i>>3)*100/3).toFixed(3)+'%"></i>';}
var SKL={today:'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',week:'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4',month:'M4 5h16v15H4zM4 10h16M4 15h16M9 10v10M15 10v10',school:'M3 10l9-6 9 6M5 10v10h14V10M10 20v-6h4v6',quiz:'M9 9a3 3 0 116 0c0 2-3 2.500-3 4.500M12 17.500v.5M12 2a10 10 0 100 20 10 10 0 000-20',evt:'M5 21V4h13l-3 4 3 4H5',game:'M7 7h10a5 5 0 014 8l-1 3-4-3H8l-4 3-1-3a5 5 0 014-8zM8.500 9.500v3M7 11h3M16 11v.2',star:'M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L12 17.100 6.400 20.200l1.200-6.300L3 9.600l6.300-.8z',story:'M3 11h18a9 9 0 01-18 0zM9 7c0-2 1.500-2 1.500-4M14 7c0-2 1.500-2 1.500-4',set:'M4 7h8M16 7h4M4 17h3M11 17h9M14 5v4M9 15v4',skin:'M12 3a9 9 0 100 18c2 0 2-1.500 1.500-2.500-.6-1.500.3-2.500 1.500-2.500h2a4 4 0 004-4c0-5-4-9-9-9zM7.500 11v.2M11 7.500v.2M15.500 8.500v.2'},
 SKI={today:0,week:1,month:2,school:3,quiz:4,evt:5,game:6,star:7,story:8,set:9,skin:21};
function skNav(k){return SK.n==='7'?ic3(SKI[k]):/^(2|4|5|6|8)$/.test(SK.n)&&SKL[k]?'<svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="'+SKL[k]+'"/></svg>':'';}
function skFace(g){return SK.n==='7'?'<svg class="kf" viewBox="0 0 100 100" aria-hidden="true"><image href="skin/kid_'+(g?'g':'b')+'.webp" width="100" height="100"/></svg>':'';}
var SKT=[[/알림장|공책|노트/,11],[/간식|과일/,12],[/정리하|장난감|치우|책상/,13],[/이불|침대/,15],[/양치|치카|이 닦/,14],[/씻|비누/,10],[/샤워|목욕|머리 감/,19],[/아침|우유|밥|저녁 먹|점심/,16],[/옷|잠옷|양말/,17],[/가방|준비물/,18],[/영어/,23],[/수학|연산/,24],[/논술|글쓰|일기/,25],[/책|독서|읽/,20],[/숙제|문제집|학습지|공부/,21],[/수영/,22],[/태권|운동|체육|줄넘기/,28],[/잠|자기/,26]],SKK={eng:23,math:24,nonsul:25,swim:22,tkd:28,rope:28,hw:21,meal:27,quiz:4,school:3,life:26,art:21,code:6};
function skTask(t){if(SK.n!=='7')return'';for(var i=0;i<SKT.length;i++)if(SKT[i][0].test(t))return ic3(SKT[i][1]);return ic3(29);}
function skKind(k){return SK.n==='7'?ic3(SKK[k]===undefined?29:SKK[k]):'';}
/* 하루 시간줄(1번과 5번 가로, 6번 세로). 지금 앞뒤 몇 시간만 크게 보여 준다. 겹치는 일정은 줄을 나눈다 */
function skTl(){return SK.n==='5'||SK.n==='1'?'h':SK.n==='6'?'v':'';}
function skLine(L,d,f,isNow){var v=SK.n==='6',nar=document.body.classList.contains('nar'),n=v?7:nar?5:SK.n==='1'?6:8,H=d.getHours()+d.getMinutes()/60,s=Math.max(6,Math.min(d.getHours()-(n<8?1:2),24-n)),lanes=[],mn=v?.5:.34,B=[],o='',i;
 function hr(t){var a=t.split(':');return+a[0]+a[1]/60;}
 L.forEach(function(x){var a=hr(x.t),b=Math.max(hr(endOf(x)),a+(!v&&n<8?Math.max(.5,.24*Math.min(4,x.n.replace(/ 식사$/,'').length)):mn));if(b<=s+.25||a>=s+n-.25)return;for(var j=0;j<lanes.length;j++)if(lanes[j]<=a+.01)break;lanes[j]=b;B.push({x:x,a:Math.max(a,s),b:Math.min(b,s+n),j:j});});
 var m=Math.max(1,lanes.length),p=function(h){return(h-s)/n*100;};
 for(i=0;i<n;i++)o+='<em style="'+(v?'top':'left')+':'+p(s+i)+'%">'+((s+i)%12||12)+'시</em>';
 B.forEach(function(q){var x=q.x,c=x===f&&isNow?' cur':x===f?' nxt':hr(endOf(x))<=H?' past':'',w=0,len=q.b-q.a;/* 다른 줄이 비어 있으면 끝까지 넓힌다 */for(i=q.j+1;i<m;i++){if(B.some(function(r){return r.j===i&&r.a<q.b&&r.b>q.a;}))break;w++;}
  var A=q.j/m*100,W=(1+w)/m*100;o+='<span class="tb'+c+(len<(v?1:.95)?' sm1':'')+(!v&&m>1+w?' ln2':'')+'" style="background-color:'+KINDS[x.k][1]+';'+(v?'top:'+p(q.a)+'%;height:'+(len/n*100)+'%;left:'+A+'%;width:'+W+'%':'left:'+p(q.a)+'%;width:'+(len/n*100)+'%;top:'+A+'%;height:'+W+'%')+'"><b>'+esc(!v&&len<.95?x.n.replace(/ 식사$/,''):x.n)+'</b>'+(v&&len>=1?'<small>'+kt(x.t)+'</small>':'')+'</span>';});
 return'<div class="tl'+(v?'v':'h')+'"><div class="tlb">'+o+(H>=s&&H<s+n?'<i style="'+(v?'top':'left')+':'+p(H)+'%"></i>':'')+'</div></div>';}
/* 고르는 화면 */
function skPrev(n,m){return'<span class="skp p'+n+'" data-sk="'+n+'" data-md="'+m+'"'+(n==='8'?' style="--se:url(\'skin/season_'+skSeason()+'.webp\')"':'')+'><span class="a0"><b>5:39</b><i></i></span><span class="a1"><u class="kw"><s></s><i></i><i></i></u><u class="ki"><s></s><i></i><i></i></u></span><span class="a2"><i></i><i></i><i></i><i></i><i></i></span></span>';}
function skGrid(){return'<div class="skh"><div class="pill">'+[['l','밝게'],['d','어둡게']].map(function(q){return'<button data-a="skm" data-x="'+q[0]+'" class="'+(SK.m===q[0]?'on':'')+'">'+q[1]+'</button>';}).join('')+'</div><span class="hint">고른 스킨은 이 기기에만 적용돼요. 태블릿과 폰을 서로 다르게 써도 돼요.</span></div><div class="skg">'+SKN.map(function(s){return'<button data-a="skn" data-x="'+s[0]+'" class="skc'+(SK.n===s[0]?' on':'')+'">'+skPrev(s[0],SK.m)+'<b>'+s[1]+'</b><small>'+(SK.n===s[0]?'지금 쓰는 스킨':s[2])+'</small></button>';}).join('')+'</div>';}
function vSkin(){return'<div class="skv"><div class="bar"><h2>스킨 고르기</h2></div>'+skGrid()+'</div>';}
