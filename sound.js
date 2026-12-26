/* 직접 만든 알람 노래 (Web Audio) */
var SONGS={
 march:{n:'콩콩 행진곡',bpm:132,w:'square',m:'C5 C5 G5 G5 A5 A5 G5 - E5 E5 F5 D5 E5 C5 - - G5 A5 G5 E5 F5 D5 B4 - C5 E5 G5 E5 C5 - C5 -',b:'C3 G3 C3 G3 F3 C3 C3 G3 G3 D3 G3 D3 C3 G3 C3 C3'},
 rocket:{n:'우주 로켓',bpm:150,w:'sawtooth',m:'E5 - E5 G5 B5 - A5 G5 E5 - D5 E5 G5 - - - A5 - A5 B5 D6 - B5 A5 G5 A5 B5 G5 E5 - - -',b:'E3 E3 G3 G3 A3 A3 E3 E3 A3 A3 D3 D3 G3 G3 E3 E3'},
 quest:{n:'8비트 대모험',bpm:160,w:'square',m:'A4 C5 E5 A5 G5 E5 C5 E5 F5 E5 D5 C5 D5 - E5 - A4 C5 E5 A5 B5 A5 G5 E5 F5 G5 A5 F5 A5 - - -',b:'A2 E3 A2 E3 F2 C3 G2 D3 A2 E3 A2 E3 F2 G2 A2 A2'},
 trumpet:{n:'빵빵 트럼펫',bpm:120,w:'sawtooth',m:'G4 G4 G4 C5 - G4 C5 E5 - - G5 E5 C5 - G4 - A4 A4 A4 D5 - A4 D5 F5 - - E5 D5 C5 - C5 -',b:'C3 G2 C3 G2 C3 G2 C3 G2 D3 A2 D3 A2 G2 G2 C3 C3'}
};
var Snd=(function(){
 var ac,gain,timer=null,step=0,next=0,song,t0;
 var S={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 function f(n){return 440*Math.pow(2,(S[n[0]]+12*(+n[1]+1)-69)/12);}
 function ctx(){if(!ac){var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();gain=ac.createGain();gain.connect(ac.destination);}if(ac.state==='suspended')ac.resume();return ac;}
 function tone(fr,at,d,type,v,out){var o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(0.0001,at);g.gain.linearRampToValueAtTime(v,at+0.01);g.gain.exponentialRampToValueAtTime(0.001,at+d);o.connect(g);g.connect(out||gain);o.start(at);o.stop(at+d+0.02);}
 function sched(){var m=song.m.split(' '),b=song.b.split(' '),d=60/song.bpm/2;
  while(next<ac.currentTime+0.25){var i=step%m.length;
   if(m[i]!=='-')tone(f(m[i]),next,d*(m[(i+1)%m.length]==='-'?1.9:0.95),song.w,0.16);
   if(i%2===0)tone(f(b[(i/2)%b.length]),next,d*1.7,'triangle',0.32);
   if(i%4===0)tone(75,next,0.13,'sine',0.5); if(i%4===2)tone(2100,next,0.04,'square',0.05);
   step++;next+=d;}
  gain.gain.value=duck?0.12:Math.min(1,0.3+(ac.currentTime-t0)/45);}
 var duck=false;
 return{unlock:function(){ctx();},locked:function(){return !ac||ac.state!=='running';},play:function(id){if(!ctx())return;this.stop();song=SONGS[id]||SONGS.march;step=0;next=ac.currentTime+0.05;t0=ac.currentTime;timer=setInterval(sched,60);},
  stop:function(){if(timer)clearInterval(timer);timer=null;},
  duck:function(b){duck=b;},
  chime:function(k){if(!ctx())return;gain.gain.value=1;var a=ac.currentTime+0.03,q=k==='ok'?['C5','E5','G5','C6']:k==='no'?['E4','C4']:k==='star'?['G5','C6','E6']:['C5','E5','G5','E5','C6'];
   var g=k?0.09:0.17;q.forEach(function(n,i){tone(f(n),a+i*g,g*2.4,'triangle',0.5,ac.destination);});}};
})();
