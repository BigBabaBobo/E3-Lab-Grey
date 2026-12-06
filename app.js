const $=s=>document.querySelector(s);
const PN=["Kick","Snare","Clap","Hat","Open","Rim","Tom","Cowbell","Bass","Sub","Stab","Lead","Acid","Crash","Sample","Zap"];
const SN=PN.concat(["Pluck","Pad","Perc","Rev Bass","Screech","FM Bell","Supersaw","Reese","Hoover","Rimshot","Kick 808","Kick Click","Snare 808","Snare Tekk","Conga","Shaker","Tambo","Clave","Snap","Riser","Siren","E-Piano","Organ","Strings","Brass","Flute","Marimba","Guitar","Choir","Wobble","Glock","Kalimba"]);
const VT=[1,0.86,1.63,2.17,1.11,2.11,0.35,0.79,0.94,0.35,1.68,1.22,0.67,0.44,1,1.24,0.79,1.02,0.86,0.55,0.84,0.49,0.81,0.65,1.03,1.24,0.38,0.65,0.63,0.51,0.39,0.72,0.69,0.7,2.17,2.5,0.66,0.42,0.71,1.13,0.92,0.38,0.43,0.48,2.48,0.48,0.55,0.43],VP=Array(48).fill(1);VP[0]=.14;
const KEYS=["k","s","c","h","o","r","m","w","b","u","t","l","a","x",null,"z"];
const NOTE=i=>(i>=8&&i<=12)||[16,17,19,20,21,22,23,24].includes(i)||(i>=37&&i<=47),VN=i=>SN[VO[i]];
const KITS={
"Hard Tekk":{kf:260,kb:42,kd:.38,kx:.9,sd:.14,sf:200,ho:.12,bw:"sawtooth",bd:.16,gl:0},
"Tekno":{kf:200,kb:46,kd:.3,kx:.5,sd:.18,sf:180,ho:.2,bw:"square",bd:.14,gl:0},
"Boom Bap":{kf:130,kb:48,kd:.32,kx:0,sd:.22,sf:170,ho:.3,bw:"triangle",bd:.3,gl:0},
"808 Trap":{kf:150,kb:38,kd:.7,kx:.15,sd:.2,sf:190,ho:.35,bw:"sine",bd:.9,gl:1}};
const PR=[
{n:"Hardtekk 175",bpm:175,kit:"Hard Tekk",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"..0...0...0...0.",t:"0..3..7...0..5..",x:"x..............."},
{n:"Hardtekk Rolling",bpm:180,kit:"Hard Tekk",k:"x...x...x...x..x",c:"....x.......x...",h:"xxxxxxxxxxxxxxxx",o:"..x...x...x...x.",b:".0.0.0.0.0.0.0.0",t:"0.......5.......",z:"...............x"},
{n:"Frenchcore 200",bpm:200,kit:"Hard Tekk",k:"x...x...x...x...",c:"....x.......x...",h:"..x...x...x...x.",u:"0..00..00..00..0",z:"..............x.",x:"x..............."},
{n:"Tekno 160",bpm:160,kit:"Tekno",k:"x...x...x...x...",s:"....x.......x..x",r:".x...x...x...x..",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"0..0.3..0..0.5..",t:"0.......3......."},
{n:"Acidtekk 150",bpm:150,kit:"Tekno",k:"x...x...x...x...",c:"....x.......x...",h:".x.x.x.x.x.x.x.x",o:"x.......x.......",a:"0.03.0c.0.50.3.7"},
{n:"Rave Stabs 165",bpm:165,kit:"Tekno",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"..0...0...0...0.",t:"0..0..3..5..7...",l:"..........0.3.5."},
{n:"Breaks Tekk 170",bpm:170,kit:"Tekno",k:"x.....x...x...x.",s:"....x..x.x..x...",h:"x.xxx.xxx.xxx.xx",b:"0.....0...3...5.",x:"x..............."},
{n:"Boom Bap 90",bpm:90,sw:25,kit:"Boom Bap",k:"x.....x...x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"......x.......x.",b:"0.....0...3....."},
{n:"Old School 100",bpm:100,sw:15,kit:"Boom Bap",k:"x..x..x...x.x...",s:"....x.......x...",c:"....x.......x...",w:"..x...x.......x.",h:"x.x.x.x.x.x.x.x."},
{n:"West Coast 95",bpm:95,sw:20,kit:"Boom Bap",k:"x.....x.x.......",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",b:"0..0..0.....5...",l:"..0.....3.5....."},
{n:"Lo-Fi 80",bpm:80,sw:35,kit:"Boom Bap",k:"x.....x..x......",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",r:".......x.......x",b:"0.....5...3.....",t:"0.......7......."},
{n:"Trap 140",bpm:140,kit:"808 Trap",k:"x.......x.x.....",s:"........x.......",c:"........x.......",h:"x.x.xxx.x.x.xxxx",o:"......x.........",u:"0.......0.5....."},
{n:"Drill 140",bpm:140,kit:"808 Trap",k:"x.......x..x....",s:"............x...",h:"x.xxx.xxx.xxx.x.",u:"0.....5...0.7..."},
{n:"Hardstyle 150",bpm:150,kit:"Hard Tekk",k:"x...x...x...x...",s:"....x.......x...",o:"..x...x...x...x.",u:"..0...0...0...0.",l:"0..0..0..0..0..0",x:"x..............."},
{n:"Gabber 190",bpm:190,kit:"Hard Tekk",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",u:"0...0...0...0...",z:"..............x."},
{n:"Jungle 165",bpm:165,kit:"Tekno",k:"x.........x.....",s:"....x..x.x..x...",h:"x.x.x.x.x.x.x.x.",b:"0.........3....."},
{n:"Dub Tekk 155",bpm:155,kit:"Tekno",k:"x...x...x...x...",r:"..x...x...x...x.",o:".......x.......x",u:"0.......3.......",t:"...0.......0...."},
{n:"Minimal Tekk 145",bpm:145,kit:"Tekno",k:"x...x...x...x...",h:"x.xxx.x.x.xxx.x.",w:"...x......x.....",b:".0..0..0.0..0..."},
{n:"Cloud Rap 70",bpm:70,sw:10,kit:"808 Trap",k:"x.......x.......",s:"........x.......",c:"........x.......",h:"x.x.x.x.x.x.x.x.",u:"0.......0.....3."},
{n:"Phonk 130",bpm:130,kit:"808 Trap",k:"x..x....x..x....",s:"....x.......x...",w:"x.x.x.x.x.x.x.x.",u:"0..0....3..3...."},
{n:"Boom Bap Swing 85",bpm:85,sw:40,kit:"Boom Bap",k:"x.....x...x...x.",s:"....x.......x...",h:"x.xxx.x.x.xxx.x.",o:"..............x.",b:"0.....0...5....."},
{n:"Grime 140",bpm:140,kit:"808 Trap",k:"x.....x.x.......",s:"....x.......x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",u:"0.....0.5......."},
{n:"Bounce 130",bpm:130,kit:"Tekno",k:"x...x..x..x.x...",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",b:"0..0..0...0.0..."},
{n:"Hardtekk Acid 178",bpm:178,kit:"Hard Tekk",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",a:"0.0.3.0.0.5.0.7.",x:"x..............."},
{n:"Reggaeton 95",bpm:95,kit:"Boom Bap",k:"x..x..x.x..x..x.",s:"...x..x....x..x.",h:"x.x.x.x.x.x.x.x.",u:"0..0..0.0..0..0."},
{n:"Leer",bpm:120,kit:"Boom Bap",clr:1}];
const S={bpm:175,sw:0,vol:80,smp:80,dist:15,main:0,off:0,sb:0};
const PD=()=>({pt:0,dc:100,fc:100,rs:1,eg:0,lv:80,pn:0,ft:0,gl:0,at:0,md:0,ms:40,fx:100,ie:0,io:1,tn:50,lw:0,ig:0,sd:0,am:1}),PK=["pt","dc","fc","rs","eg","lv","pn","gl","at","md","ms","ie","tn","lw","ig"];
const VO=PN.map((_,i)=>i),SL=PN.map(()=>({})),LKEYS=["pt","dc","fc","lv","pn","at"],PP=PN.map(PD),MS=PN.map(()=>({})),G=PN.map(()=>Array(16).fill(-1)),R={},mem={},XY={x:1,y:0};
let es=0,TR=1,KS=[],TN=.5,HD=0,AT=0,GL=0,GF=null,PV=[],KC,mrec=false,bank=0,ac,ws,lp,ks,mv,nb,dl,dsd,filt=[],gn=[],pan=[],IS=[],SD=[],LF=[],LG=[],OUT,DM=1,PM=1,sc=1,K=KITS["Hard Tekk"],kitName="Hard Tekk",curName="",curIdx=-1,mode="T",chord=false,rec=false,hold=false,oct=0,msg="",buf=null,sel=0,P=0,playing=false,step=0,next=0,q=[],muted={},full=null,tm,cur=-1,taps=[];
const val=k=>k=="ty"?VO[P]:mode=="E"&&LKEYS.includes(k)&&SL[P][k]&&SL[P][k][es]!=null?SL[P][k][es]:PK.includes(k)?PP[P][k]:S[k];

/* Audio */
const curve=a=>{const c=new Float32Array(1025),k=a*80;for(let i=0;i<=1024;i++){const x=i/512-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}return c};
function ap(){if(!ac)return;mv.gain.value=S.vol/100;ws.curve=curve(S.dist/100);lp.frequency.value=200*90**XY.x;dsd.gain.value=XY.y*.8;dl.delayTime.value=60/S.bpm*.75}
function pa(i){if(!ac)return;(i==null?PN.map((_,j)=>j):[i]).forEach(j=>{const o=PP[j];filt[j].type=["lowpass","highpass","bandpass"][o.ft];filt[j].frequency.value=200*90**(o.fc/100);filt[j].Q.value=o.rs;gn[j].gain.value=o.lv/100*(1+o.ig/100)*VP[VO[j]];pan[j].pan.value=o.pn/100;IS[j].curve=o.io?curve(o.ie/150):null;SD[j].gain.value=o.sd?.7:0;LF[j].type=["sine","triangle","square","sawtooth"][o.lw];LG[j].gain.value=o.md*24;LF[j].frequency.value=.1*200**(o.ms/100)})}
function init(){if(ac)return;ac=new(window.AudioContext||window.webkitAudioContext)();
 ac.onstatechange=()=>{if(ac.state=="suspended"||ac.state=="interrupted")ac.resume()};
 ws=ac.createWaveShaper();lp=ac.createBiquadFilter();ks=ac.createWaveShaper();mv=ac.createGain();
 const cp=ac.createDynamicsCompressor(),fb=ac.createGain();dl=ac.createDelay(1);dsd=ac.createGain();fb.gain.value=.45;
 ws.connect(lp);lp.connect(cp);dsd.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(cp);cp.connect(mv);mv.connect(ac.destination);
 PN.forEach(()=>{const f=ac.createBiquadFilter(),ish=ac.createWaveShaper(),kz=ac.createWaveShaper(),g=ac.createGain(),p=ac.createStereoPanner(),sd=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();kz.curve=KC;kz.connect(f);KS.push(kz);f.connect(ish);ish.connect(g);g.connect(p);p.connect(ws);p.connect(sd);sd.connect(dsd);lf.connect(lg);lg.connect(f.detune);lf.start();filt.push(f);gn.push(g);pan.push(p);IS.push(ish);SD.push(sd);LF.push(lf);LG.push(lg)});
 ks.connect(filt[0]);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 ks.curve=curve(K.kx);pa();ap()}
function fin(s,...n){s.onended=()=>{try{s.disconnect();n.forEach(x=>x.disconnect())}catch(e){}}}
function env(g,t,v,d){v*=TR;if(AT>0){g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+AT);if(HD)g.gain.setValueAtTime(v,t+AT+HD);g.gain.exponentialRampToValueAtTime(.001,t+AT+HD+d)}else{g.gain.setValueAtTime(v,t);if(HD)g.gain.setValueAtTime(v,t+HD);g.gain.exponentialRampToValueAtTime(.001,t+HD+d)}}
function noise(t,d,type,f,v){d*=DM;const s=ac.createBufferSource();s.buffer=nb;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=ac.createGain();env(g,t,v,d);s.connect(fl);fl.connect(g);g.connect(OUT);fin(s,fl,g);s.start(t);s.stop(t+d+AT+HD+.05)}
function osc(type,f,t,d,v,dst,f2){d*=DM;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f*PM,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2*PM,t+.07);env(g,t,v,d);o.connect(g);g.connect(dst||OUT);fin(o,g);o.start(t);o.stop(t+d+AT+HD+.05)}
function bass(t,n,a){const f=41.2*2**(n/12)*PM,o=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain(),c=600,d=(a?.2:K.bd)*DM,gl=K.gl&&!a;
 o.type=a?"sawtooth":K.bw;const f0=GL>0&&GF!=null?41.2*2**((GF+(a?12:0))/12)*PM:gl?f*2:f;o.frequency.setValueAtTime(f0,t);if(f0!=f)o.frequency.exponentialRampToValueAtTime(f,t+(GL>0?GL:.06));
 fl.Q.value=a?12:4;fl.frequency.setValueAtTime(c*(a?6:3),t);fl.frequency.exponentialRampToValueAtTime(c,t+d);
 env(g,t,.6,d+.05);o.connect(fl);fl.connect(g);g.connect(OUT);fin(o,fl,g);o.start(t);o.stop(t+d+AT+HD+.1)}
function stab(t,n){const f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=2200;f.connect(OUT);setTimeout(()=>f.disconnect(),1500);[0,3,7].forEach(i=>osc("sawtooth",164.8*2**((n+i)/12),t,.22,.09,f))}
function info(i){if(S.sb>0){const L=15/S.sb,o=S.off/100*Math.max(0,buf.duration-16*L);return{st:o+i*L,len:L,rt:S.bpm/S.sb}}const L=buf.duration/16;return{st:i*L,len:L,rt:1}}
function chop(i,t){if(!buf)return;const a=info(i),rt=a.rt*PM,s=ac.createBufferSource(),g=ac.createGain(),d=a.len/rt,v=.9*S.smp/100*TR;s.buffer=buf;s.playbackRate.value=rt;
 g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+Math.max(0,d-.01));g.gain.linearRampToValueAtTime(0,t+d);s.connect(g);g.connect(OUT);fin(s,g);s.start(t,a.st,a.len)}
function voice(i,v,t,st){const s=VO[i];TR=VT[s];OUT=filt[i];const o=Object.assign({},PP[i]),L=SL[i];let lk=0;if(st!=null)for(const k in L)if(L[k][st]!=null){o[k]=L[k][st];lk=1}DM=o.dc/100;PM=2**(o.pt/12);AT=o.at/100*.25;GL=o.gl/100*.2;GF=PV[i];if(NOTE(s))PV[i]=v;TN=o.tn/100;HD=o.am?0:60/S.bpm/4*.9;
 if(o.eg>0){const F=filt[i].frequency,fq=200*90**(o.fc/100);F.cancelScheduledValues(t);F.setValueAtTime(Math.min(18000,fq*(1+o.eg/20)),t);F.exponentialRampToValueAtTime(fq,t+.25*DM)}
 LKA(i,o,L,lk,st,t);if(s==0)osc("sine",K.kf,t,K.kd,.95,KS[i],K.kb);
 else if(s==1){noise(t,K.sd,"highpass",1800,.6);osc("triangle",K.sf,t,.1,.5,0,.6*K.sf)}
 else if(s==2){[0,.012,.024].forEach(x=>noise(t+x,.03,"bandpass",1500,.5));noise(t+.036,.16,"bandpass",1500,.45)}
 else if(s==3)noise(t,.04,"highpass",7500,.28);
 else if(s==4)noise(t,K.ho,"highpass",7000,.25);
 else if(s==5){osc("square",1700,t,.03,.25);noise(t,.03,"bandpass",3000,.3)}
 else if(s==6)osc("sine",190,t,.28,.8,0,80);
 else if(s==7){osc("square",560,t,.2,.15);osc("square",845,t,.2,.15)}
 else if(s==8)bass(t,v);
 else if(s==9)osc("sine",41.2*2**(v/12),t,K.bd+.4,.8);
 else if(s==10)stab(t,v);
 else if(s==11)osc("square",261.6*2**(v/12),t,.3,.1);
 else if(s==12)bass(t,v+12,1);
 else if(s==13)noise(t,1,"highpass",5000,.3);
 else if(s==14)chop(v,t);
 else if(s==15)osc("sawtooth",2200,t,.25,.2,0,70);else voice2(s,v,t)}
function voice2(s,v,t){const f=261.6*2**(v/12);
 if(s==16){osc("triangle",f,t,.25,.35);osc("sine",f*2,t,.1,.15)}
 else if(s==17){[1,-1].forEach(x=>osc("sawtooth",f*2**(x*TN*30/1200),t,.9,.1))}
 else if(s==18){osc("sine",320,t,.08,.6,0,120);noise(t,.04,"bandpass",2500,.3)}
 else if(s==19){const L=60/S.bpm/2,o=ac.createOscillator(),g=ac.createGain();o.type="sawtooth";o.frequency.value=f/4*PM;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.7*TR,t+L);g.gain.linearRampToValueAtTime(0,t+L+.03);o.connect(g);g.connect(OUT);fin(o,g);o.start(t);o.stop(t+L+.05)}
 else if(s==20)[1,1.01].forEach(x=>osc("sawtooth",f*x/2,t,.25,.2,0,f*x));
 else if(s==21){const c=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain(),d=.8*DM,F=f*PM;c.frequency.value=F;m.frequency.value=F*3.5;mg.gain.setValueAtTime(F*2.5,t);mg.gain.exponentialRampToValueAtTime(1,t+d);m.connect(mg);mg.connect(c.frequency);env(g,t,.3,d);c.connect(g);g.connect(OUT);fin(c,g);fin(m,mg);c.start(t);m.start(t);c.stop(t+d+AT+HD+.05);m.stop(t+d+AT+HD+.05)}
 else if(s==22)[-24,-14,-5,0,5,14,24].forEach(x=>osc("sawtooth",f*2**(x*(.5+TN)/1200),t,.5,.05));
 else if(s==23)[.997,1.003].forEach(x=>osc("sawtooth",f/4*x,t,.5,.25));
 else if(s==24)[-1,0,1].forEach(x=>{const k=2**(x*TN*40/1200);osc("sawtooth",f*2*k,t,.5,.1,0,f*k)});
 else if(s==25){osc("triangle",450,t,.05,.6,0,250);noise(t,.06,"bandpass",2000,.5)}else voice3(s,v,t)}
function swp(type,f1,f2,t,L,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f1*PM,t);o.frequency.exponentialRampToValueAtTime(f2*PM,t+L);g.gain.setValueAtTime(v*TR,t);g.gain.setValueAtTime(v*TR,t+L*.8);g.gain.linearRampToValueAtTime(0,t+L);o.connect(g);g.connect(OUT);fin(o,g);o.start(t);o.stop(t+L+.05)}
function fm(t,F,r,ix,d,v){const c=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain();d*=DM;F*=PM;c.frequency.value=F;m.frequency.value=F*r;mg.gain.setValueAtTime(F*ix,t);mg.gain.exponentialRampToValueAtTime(1,t+d);m.connect(mg);mg.connect(c.frequency);env(g,t,v,d);c.connect(g);g.connect(OUT);fin(c,g);fin(m,mg);c.start(t);m.start(t);c.stop(t+d+AT+HD+.05);m.stop(t+d+AT+HD+.05)}
function voice3(s,v,t){const f=261.6*2**(v/12),a=AT;
 if(s==26)osc("sine",120,t,.9,.9,0,38);
 else if(s==27){osc("sine",220,t,.12,.9,0,50);noise(t,.01,"highpass",3000,.5)}
 else if(s==28){noise(t,.2,"highpass",1500,.5);osc("triangle",180,t,.14,.6,0,120)}
 else if(s==29){noise(t,.18,"highpass",1200,.9);osc("square",210,t,.08,.5,0,150)}
 else if(s==30){osc("sine",330,t,.18,.8,0,230);osc("sine",660,t,.06,.2)}
 else if(s==31)noise(t,.08,"highpass",6000,.35);
 else if(s==32){noise(t,.12,"highpass",5000,.3);noise(t+.015,.1,"bandpass",9000,.25)}
 else if(s==33){osc("sine",2500,t,.06,.6);osc("sine",1800,t,.04,.3)}
 else if(s==34){noise(t,.04,"bandpass",2200,.6);osc("sine",1500,t,.03,.3,0,900)}
 else if(s==35){const L=60/S.bpm*2,r=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();r.buffer=nb;r.loop=true;fl.type="bandpass";fl.Q.value=2;fl.frequency.setValueAtTime(300,t);fl.frequency.exponentialRampToValueAtTime(7000,t+L);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.5*TR,t+L);g.gain.linearRampToValueAtTime(0,t+L+.03);r.connect(fl);fl.connect(g);g.connect(OUT);fin(r,fl,g);r.start(t);r.stop(t+L+.05)}
 else if(s==36)swp("sawtooth",500,1500,t,.5,.2);
 else if(s==37)fm(t,f,1,1.5,.9,.4);
 else if(s==38)[1,2,3,4,6,8].forEach((h,i)=>osc("sine",f/2*h,t,.6,.14/(1+i*.3)));
 else if(s==39){AT=Math.max(a,.15);[-8,0,8].forEach(c=>osc("sawtooth",f/2*2**(c/1200),t,1.1,.07))}
 else if(s==40){const fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(400,t);fl.frequency.exponentialRampToValueAtTime(3000,t+.1);fl.frequency.exponentialRampToValueAtTime(900,t+.4);fl.connect(OUT);setTimeout(()=>fl.disconnect(),2000);[0,6].forEach(c=>osc("sawtooth",f/2*2**(c/1200),t,.45,.14,fl))}
 else if(s==41){AT=Math.max(a,.04);osc("sine",f*2,t,.5,.3);noise(t,.3,"bandpass",Math.min(f*4,8000),.05)}
 else if(s==42)fm(t,f,3.97,.5,.35,.45);
 else if(s==43){const fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(3500,t);fl.frequency.exponentialRampToValueAtTime(500,t+.4);fl.connect(OUT);setTimeout(()=>fl.disconnect(),2000);[1,1.003].forEach(x=>osc("sawtooth",f/2*x,t,.6,.25,fl))}
 else if(s==44){AT=Math.max(a,.1);[700,1150].forEach(fr=>{const b=ac.createBiquadFilter();b.type="bandpass";b.frequency.value=fr;b.Q.value=5;b.connect(OUT);setTimeout(()=>b.disconnect(),2500);[-10,10].forEach(c=>osc("sawtooth",f/2*2**(c/1200),t,1.2,.2,b))})}
 else if(s==45){const o=ac.createOscillator(),fl=ac.createBiquadFilter(),l=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain(),d=.6*DM;o.type="sawtooth";o.frequency.value=f/8*PM;fl.type="lowpass";fl.Q.value=8;fl.frequency.value=400;l.frequency.value=S.bpm/30;lg.gain.value=300;l.connect(lg);lg.connect(fl.frequency);env(g,t,.6,d);o.connect(fl);fl.connect(g);g.connect(OUT);fin(o,fl,g);fin(l,lg);o.start(t);l.start(t);o.stop(t+d+AT+HD+.05);l.stop(t+d+AT+HD+.05)}
 else if(s==46)fm(t,f*4,3.51,1.2,1.2,.18);
 else if(s==47)fm(t,f*2,5.2,.6,.55,.3);
 AT=a}
function LKA(i,o,L,lk,st,t){if(!lk)return;const sd=60/S.bpm/4,B=PP[i];
 if(L.fc&&L.fc[st]!=null){const F=filt[i].frequency;if(!(o.eg>0)){F.cancelScheduledValues(t);F.setValueAtTime(200*90**(o.fc/100),t)}F.setValueAtTime(200*90**(B.fc/100),t+sd*.95)}
 if(L.pn&&L.pn[st]!=null){pan[i].pan.setValueAtTime(o.pn/100,t);pan[i].pan.setValueAtTime(B.pn/100,t+sd*.95)}
 TR*=o.lv/Math.max(1,B.lv)}

function sched(){while(next<ac.currentTime+.12){const sd=60/S.bpm/4,t=next+(step%2?S.sw/100*sd*.66:0);
 mot(step);for(let i=0;i<16;i++){const v=G[i][step];if(v>=0&&!muted[i])voice(i,v,t,step)}q.push([step,next]);next+=sd;step=(step+1)%16}}
function mot(s){PN.forEach((_,i)=>{let c=0;for(const k in MS[i]){const v=MS[i][k][s];if(v!=null){PP[i][k]=v;c=1}}if(c){pa(i);if(i==P)sync()}})}
function start(){init();ac.resume();if(playing)return;playing=true;next=ac.currentTime+.06;tm=setInterval(sched,25);ui()}
function stop(){clearInterval(tm);playing=false;q=[];ui()}
function leds(){document.querySelectorAll(".pd").forEach((b,i)=>b.classList.toggle("h",playing&&((mode=="T"||mode=="M")?G[i][cur]>=0&&!muted[i]:(mode=="S"||mode=="J"||mode=="E")?i==cur:false)))}
function raf(){if(playing)while(q.length&&q[0][1]<=ac.currentTime){cur=q.shift()[0];leds()}requestAnimationFrame(raf)}

/* Zustand und Anzeige */
function setKit(n){kitName=n;K=KITS[n];KC=curve(K.kx);KS.forEach(k=>k.curve=KC)}
function rot(k,v){const[mn,mx]=R[k];$("#r_"+k).firstChild.style.transform=`rotate(${-135+270*(v-mn)/(mx-mn)}deg)`}
function setV(k,v){const[mn,mx,st]=R[k];v=Math.min(mx,Math.max(mn,Math.round(v/st)*st));if(k=="ty")VO[P]=v;else if(mode=="E"&&LKEYS.includes(k))(SL[P][k]=SL[P][k]||Array(16).fill(null))[es]=v;else if(PK.includes(k))PP[P][k]=v;else S[k]=v;rot(k,v)}
function sync(){Object.keys(R).forEach(k=>rot(k,val(k)))}
function chg(k,v){const old=val(k);setV(k,v);if(mrec&&playing&&cur>=0&&PK.includes(k)&&mode!="E"){(MS[P][k]=MS[P][k]||Array(16).fill(old))[cur]=val(k)}msg=R[k][3]+" "+val(k);if(k=="ty")msg=SN[VO[P]];if(k=="lw")msg="LFO "+["SIN","TRI","SQR","SAW"][PP[P].lw];
 if(PK.includes(k)||k=="ty")pa(P);else if(k=="main"){const i=Math.round(S.main);if(i!=curIdx)loadIdx(i)}else{ap();if(k=="off")draw()}if(k=="ty"){if(mode=="V")bank=VO[P]>>4;if(ac&&val(k)!=old)voice(P,VO[P]==14?sel:0,ac.currentTime+.01);lab();mark()}disp()}
function load(p){PP.forEach(o=>Object.assign(o,PD()));MS.forEach((m,i)=>MS[i]={});VO.forEach((_,i)=>VO[i]=i);SL.forEach((_,i)=>SL[i]={});KEYS.forEach((key,i)=>{if(!key)return;for(let s=0;s<16;s++){const ch=(p[key]||"")[s]||".";G[i][s]=ch=="."?-1:(NOTE(i)?parseInt(ch,16):0)}});
 if(p.clr)G[14].fill(-1);setV("bpm",p.bpm);setV("sw",p.sw||0);curName=p.n;setKit(p.kit);PP[0].ie={"Hard Tekk":70,Tekno:40}[p.kit]||0;PP[1].sd=1;PP[10].sd=1}
function loadIdx(i){bank=i>>4;if(curIdx>=0)mem[curIdx]=JSON.stringify({G,PP,MS,VO,SL,kit:kitName,bpm:S.bpm,sw:S.sw});curIdx=i;
 if(mem[i]){const m=JSON.parse(mem[i]);m.G.forEach((r,j)=>G[j]=r);m.PP.forEach((o,j)=>PP[j]=o);if(m.MS)m.MS.forEach((o,j)=>MS[j]=o);if(m.VO)m.VO.forEach((o,j)=>VO[j]=o);else VO.forEach((_,j)=>VO[j]=j);if(m.SL)m.SL.forEach((o,j)=>SL[j]=o);else SL.forEach((_,j)=>SL[j]={});setV("bpm",m.bpm);setV("sw",m.sw);setKit(m.kit);curName=PR[i].n}else load(PR[i]);
 setV("main",i);pa();sync();ap();ui()}
function setP(n){P=(n+16)%16;sync()}
function disp(){$("#lcd").innerHTML=`<div>${playing?"▶":"■"}${rec?" ●":""}${mrec?" M●":""}${mode=="E"?" STEP "+(es+1):""}<span style="float:right">${S.bpm.toFixed(1)}</span></div><div>${String(curIdx+1).padStart(3,"0")} ${curName}</div><div class="p">P${P+1} ${VN(P).toUpperCase()}${muted[P]?" (M)":""}</div><div>${[1,2,3,4].map(n=>Object.keys(KITS)[n-1]==kitName?"["+n+"]":n).join(" ")} ${msg}</div>`}
function lab(){document.querySelectorAll(".pd").forEach((b,i)=>{
 b.lastChild.textContent=mode=="T"?VN(i):mode=="M"?VN(i)+(muted[i]?" stumm":""):mode=="K"?(NOTE(VO[P])?"Note "+(i+oct*12):VO[P]==14?"Chop "+(i+1):VN(P)):mode=="V"?(SN[i+bank*16]||""):mode=="W"?(PR[i+bank*16]?PR[i+bank*16].n:""):"Step "+(i+1)+(mode=="E"&&LKEYS.some(k=>SL[P][k]&&SL[P][k][i]!=null)?" *":"");
 b.firstChild.classList.toggle("o",(mode=="T"||mode=="M")?G[i].some(v=>v>=0)&&!muted[i]:mode=="V"?i+bank*16==VO[P]:mode=="W"?i+bank*16==curIdx:mode=="K"?false:G[P][i]>=0);
 b.classList.toggle("sel",(mode=="T"&&i==P)||(mode=="E"&&i==es));b.classList.toggle("m",(mode=="T"||mode=="M")&&!!muted[i])})}
function mark(){document.querySelectorAll("[data-a]").forEach(b=>{const a=b.dataset.a;b.classList.toggle("on",a==mode||(a=="S"&&mode=="E")||(a=="ch"&&chord)||(a=="mu"&&!!muted[P])||(a=="io"&&!!PP[P].io)||(a=="sd"&&!!PP[P].sd)||(a=="am"&&!!PP[P].am))});
 $("#rc").classList.toggle("on",rec);$("#pl").classList.toggle("on",playing);$("#hold").classList.toggle("on",hold);document.querySelector('[data-a="S"]').textContent=mode=="E"?"Step Edit":"Sequencer";$("#mo").classList.toggle("on",mrec);$("#bk").textContent="Bank "+"ABC"[bank];
 document.querySelectorAll("[data-k]").forEach(b=>b.classList.toggle("on",Object.keys(KITS)[b.dataset.k]==kitName));
 document.querySelectorAll("[data-f]").forEach(b=>b.classList.toggle("on",PP[P].ft==b.dataset.f))}
function ui(){lab();disp();mark();leds()}

/* Bedienung */
function hit(n){init();ac.resume();const t=ac.currentTime,r=rec&&playing&&cur>=0;
 if(mode=="T"){setP(n);if(!muted[n])voice(n,VO[n]==14?sel:0,t);if(r)G[n][cur]=VO[n]==14?sel:0}
 else if(mode=="K"){if(NOTE(VO[P])){const b=n+oct*12;(chord?[0,4,7]:[0]).forEach(c=>voice(P,b+c,t));if(r)G[P][cur]=b}
  else if(VO[P]==14){sel=n;voice(P,n,t);draw();if(r)G[P][cur]=n}else{voice(P,0,t);if(r)G[P][cur]=0}}
 else if(mode=="S"){const v=G[P][n];if(NOTE(VO[P])){const L=[-1,0,3,5,7,10,12];G[P][n]=L[(L.indexOf(v)+1)%L.length]}else if(VO[P]==14)G[P][n]=v==sel?-1:sel;else G[P][n]=v<0?0:-1}
 else if(mode=="V"){if(SN[n+bank*16]){const x=n+bank*16;VO[P]=x;voice(P,x==14?sel:0,t);msg="Sound "+SN[x];pa(P);sync()}}
 else if(mode=="M"){muted[n]=!muted[n]}
 else if(mode=="E"){es=n;voice(P,G[P][n]>=0?G[P][n]:(VO[P]==14?sel:0),t,n)}
 else if(mode=="J"){step=n;cur=n;q=[]}
 else if(mode=="W"&&PR[n+bank*16])loadIdx(n+bank*16);
 ui()}
const A={pp:()=>setP(P-1),nx:()=>setP(P+1),mu:()=>muted[P]=!muted[P],er:()=>{if(mode=="E"){for(const k in SL[P])SL[P][k][es]=null}else G[P].fill(-1)},ch:()=>chord=!chord,T:()=>mode="T",io:()=>{PP[P].io=PP[P].io?0:1;pa(P)},sd:()=>{PP[P].sd=PP[P].sd?0:1;pa(P)},am:()=>{PP[P].am=PP[P].am?0:1},V:()=>{mode="V";bank=VO[P]>>4},M:()=>mode="M",S:()=>{mode=mode=="S"?"E":"S"},K:()=>mode="K",J:()=>mode="J",W:()=>{mode="W";bank=Math.min(bank,Math.ceil(PR.length/16)-1)},
 pv:()=>loadIdx((curIdx+PR.length-1)%PR.length),nv:()=>loadIdx((curIdx+1)%PR.length),bk:()=>{const n=Math.ceil((mode=="V"?SN.length:PR.length)/16);bank=(bank+1)%n;if(mode!="V")mode="W"},o1:()=>{oct=Math.min(2,oct+1);msg="Oktave "+oct},o0:()=>{oct=Math.max(-2,oct-1);msg="Oktave "+oct}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a],[data-k],[data-f]");if(!b)return;
 if(b.dataset.a){A[b.dataset.a]();sync()}else if(b.dataset.k)setKit(Object.keys(KITS)[b.dataset.k]);else{PP[P].ft=+b.dataset.f;PP[P].fc=[100,0,50][b.dataset.f];pa(P);sync()}ui()});
$("#pl").onclick=()=>playing?stop():start();
$("#st").onclick=()=>{stop();step=0;cur=-1;ui()};
$("#rc").onclick=()=>{rec=!rec;ui()};
$("#hold").onclick=()=>{hold=!hold;ui()};
$("#tap").onclick=()=>{const n=performance.now();taps=taps.filter(t=>n-t<2000);taps.push(n);if(taps.length>1)chg("bpm",60000/((n-taps[0])/(taps.length-1)))};
$("#mo").onclick=()=>{mrec=!mrec;ui()};$("#mc").onclick=()=>{MS[P]={};msg="Motion gelöscht";ui()};
const xy=$("#xy"),xd=$("#xd");
function xset(x,y){XY.x=Math.min(1,Math.max(0,x));XY.y=Math.min(1,Math.max(0,y));xd.style.left=XY.x*100+"%";xd.style.top=(1-XY.y)*100+"%";ap()}
xy.onpointerdown=e=>{xy.setPointerCapture(e.pointerId);xm(e)};
const xm=e=>{if(e.buttons){const r=xy.getBoundingClientRect();xset((e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height)}};
xy.onpointermove=xm;xy.onpointerup=()=>{if(!hold)xset(1,0)};

/* Oberfläche aufbauen */
const kn=(d,b)=>{R[d[0]]=[d[2],d[3],d[4],d[1]];return `<div class="kw${b?" big":""}"><div class="kn" id="r_${d[0]}"><i></i></div><span>${d[1]}</span></div>`};
const GR=[["Oscillator",["ty","Oscillator",0,SN.length-1,1],[["pt","Pitch",-12,12,1],["gl","Glide",0,100,1],["tn","Edit",0,100,1]]],["Filter",["fc","Cutoff",0,100,1],[["rs","Reso",1,15,.5],["eg","EG Int",0,100,1]]],["Modulation",["lw","LFO Wave",0,3,1],[["md","Depth",0,100,1],["ms","Speed",0,100,1]],"f"],["Amp",["lv","Level",0,100,1],[["pn","Pan",-100,100,1],["at","Attack",0,100,1],["dc","Decay",25,200,1]]],["Insert Fx",["ie","Drive",0,100,1],[["ig","Edit",0,100,1]],"i"]];
$("#top").innerHTML=[["vol","Volume",0,100,1],["smp","Sample",0,100,1],["dist","Distortion",0,100,1],["bpm","Tempo",60,200,1],["sw","Swing",0,60,1]].map(d=>kn(d)).join("");
$("#mid").innerHTML=kn(["main","Pattern",0,PR.length-1,1],1)+`<div class="kr"><button class="bt" data-a="pv">&lt;</button><button class="bt" data-a="nv">&gt;</button></div><div class="kr"><button class="bt" data-a="o1">Oktave +</button><button class="bt" data-a="o0">Oktave –</button></div><button class="bt" data-a="bk" id="bk">Bank A</button><div class="kr">${[1,2,3,4].map(n=>`<button class="bt" data-k="${n-1}">${n}</button>`).join("")}</div>`;
$("#grps").innerHTML=GR.map(([n,b,s,f])=>`<div class="g"><h3>${n}</h3>${kn(b,1)}<div class="kr">${s.map(d=>kn(d)).join("")}</div>${f=="i"?`<div class="kr w"><button class="bt" data-a="io">IFX On</button><button class="bt" data-a="sd">MFX Send</button><button class="bt" data-a="am">Amp EG</button></div>`:""}${f=="f"?`<div class="cap">Filter-Typ</div><div class="kr">${["LPF","HPF","BPF"].map((x,i)=>`<button class="bt" data-f="${i}">${x}</button>`).join("")}</div>`:""}</div>`).join("");
$("#so").innerHTML=kn(["off","Start",0,100,1]);
$("#modes").innerHTML=[["&lt; Part","pp"],["Part &gt;","nx"],["Part Mute","mu"],["Part Erase","er"],["Trigger","T"],["Sequencer","S"],["Keyboard","K"],["Chord","ch"],["Step Jump","J"],["Pattern Set","W"],["Sound","V"],["Mute","M"]].map(([l,a])=>`<button class="bt" data-a="${a}">${l}</button>`).join("");
$("#pads").innerHTML=Array.from({length:16},(_,i)=>`<button class="pd" data-n="${i}"><b class="l"></b><span></span></button>`).join("");
$("#pads").onpointerdown=e=>{const b=e.target.closest(".pd");if(b)hit(+b.dataset.n)};
Object.keys(R).forEach(k=>{const[mn,mx]=R[k],e=$("#r_"+k);
 e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);const y=ev.clientY,v0=val(k);e.onpointermove=m=>chg(k,v0+(y-m.clientY)/((k=="ty"?360:120)*sc)*(mx-mn));e.onpointerup=()=>{e.onpointermove=null}}});

/* Sampler */
$("#sb").oninput=e=>{S.sb=+e.target.value||0;draw()};
$("#f").onchange=async e=>{const f=e.target.files[0];if(!f)return;init();ac.resume();$("#fn").textContent="Lade …";
 try{buf=await ac.decodeAudioData(await f.arrayBuffer());$("#fn").textContent=f.name+" ("+buf.duration.toFixed(1)+" s). Wähle Part 15, Modus Keyboard: die Pads spielen Chops. Modus Sequencer setzt sie.";draw()}
 catch(x){buf=null;$("#fn").textContent="Die Datei konnte nicht gelesen werden. Nutze MP3 oder WAV."}};
$("#fl").onclick=()=>{if(!buf)return;init();ac.resume();if(full){try{full.stop()}catch(e){}return}
 const s=ac.createBufferSource();s.buffer=buf;s.playbackRate.value=(S.sb>0?S.bpm/S.sb:1)*2**(PP[14].pt/12);s.connect(ws);
 s.onended=()=>{full=null;$("#fl").classList.remove("on")};s.start();full=s;$("#fl").classList.add("on")};
function draw(){const c=$("#wv"),k=(devicePixelRatio||1)*sc,W=c.clientWidth,H=c.clientHeight;c.width=W*k;c.height=H*k;
 const x=c.getContext("2d");x.scale(k,k);const fg=getComputedStyle(document.documentElement).getPropertyValue("--lcdt").trim()||"#eee";x.fillStyle=fg;
 if(!buf){x.font="12px system-ui";x.fillText("Wellenform",10,H/2);return}
 const d=buf.getChannelData(0),n=Math.max(1,Math.floor(d.length/W)),stp=Math.max(1,n>>6);
 for(let i=0;i<W;i++){let m=0;for(let j=0;j<n;j+=stp)m=Math.max(m,Math.abs(d[i*n+j]||0));x.fillRect(i,H/2-m*H/2,1,Math.max(1,m*H))}
 for(let i=0;i<16;i++){const a=info(i),px=a.st/buf.duration*W,w=a.len/buf.duration*W;
  if(i==sel){x.globalAlpha=.3;x.fillRect(px,0,w,H)}x.globalAlpha=.6;x.fillRect(px,0,1,H)}x.globalAlpha=1}
function fit(){sc=Math.min((innerWidth-16)/1180,1.8);$("#bd").style.transform=`scale(${sc})`;$("#fit").style.height=$("#bd").offsetHeight*sc+"px"}
onresize=()=>{fit();draw()};
loadIdx(0);fit();draw();raf();
