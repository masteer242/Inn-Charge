/* ---------- Data ---------- */
const $=id=>document.getElementById(id);
const TIERS=[['Bargain'],['Standard'],['Deluxe'],['Suite']];
/* Furnishing: a room needs a bed, a TV and a wardrobe. Better ones plus extras lift its level and its price */
const NEED={bed:['Bed',['Camp bed','Wooden double','Upholstered king','Four-poster'],[40,150,600,2200]],tv:['TV',['Tiny old TV','Flat screen','Big smart TV','Cinema wall'],[30,100,400,1500]],ward:['Wardrobe',['Battered wardrobe','White wardrobe','Fitted wardrobe','Walnut dressing set'],[30,90,350,1200]]};
const EXTRA={rug:['Rug',40,.03],lamps:['Bedside lamps',60,.03],curt:['Curtains',50,.03],plant:['Plant',45,.03],tea:['Tea station',80,.04],art:['Framed art',120,.04],safe:['Safe',200,.04],champ:['Champagne on ice',250,.05],games:['Games console',300,.06],fridge:['Minibar',350,.07],air:['Air conditioning',400,.07],sofa:['Sofa',500,.07],chand:['Chandelier',900,.08],marble:['Marble bathroom',2600,.15]};
const WALLS=[['Plain',null],['Sky blue','#a9cdea'],['Navy','#1c3570'],['Sage','#a9bf9f'],['Blush','#eabfc0'],['Charcoal','#454b57'],['Sunshine','#f2d27a']],FLRS=[['Lino','lino'],['Oak','oak'],['Walnut','walnut'],['White tile','white'],['Grey tile','grey'],['Navy carpet','carpet']],EXN=[0,1,3,5];
const exCount=q=>Object.keys(q.ex||{}).filter(k=>EXTRA[k]).length,exVal=q=>Object.keys(q.ex||{}).reduce((a,k)=>a+(EXTRA[k]?EXTRA[k][2]:0),0),tierOf=q=>{const l=Math.min(q.it.bed,q.it.tv,q.it.ward);let t=Math.max(0,l-1);while(t&&exCount(q)<EXN[t])t--;return t;};
const RULES=['Anyone','Guests who expect Standard or better','Guests who expect Deluxe or better','Only guests who expect a Suite','Only guests who expect exactly this level','Nobody. I’ll give it out myself'];
/* How picky you may be about who comes, and the stars it takes */
const MING=[['Everyone',0],['Tourists or better',1.5],['Business travellers or better',2.5],['Influencers or better',3],['Athletes or better',3.5],['Celebrities or better',4.2],['Billionaires only',4.7]];
/* Guests, from broke to famous. want = room tier they expect, pat = seconds they will queue */
const TYPES=[
 {k:'broke',n:'Broke backpacker',pay:38,want:0,pat:95,rep:0,q:['I have £11, half a sandwich and a dream.','Is breakfast free? Is anything free?','I can sleep in the bath if that’s cheaper.','Do you take loyalty points from other hotels?']},
 {k:'tour',n:'Tourist',pay:100,want:0,pat:75,rep:0,q:['We walked past twice. The sign is very small.','Which way is the sea? There’s a sea, right?','A room with a kettle, please. The kettle matters.','I’ve taken forty photos of your lift.']},
 {k:'biz',n:'Business traveller',pay:190,want:1,pat:42,rep:2,q:['I have a call in four minutes.','Fast wifi, firm pillow, no small talk.','Can you invoice that? Of course you can.','I’ll need an iron and some silence.']},
 {k:'inf',n:'Influencer',pay:320,want:2,pat:48,rep:2.6,q:['The lighting in here is a choice.','My followers will hear about this. Both ways.','Is the room more beige or more oat?','I’m filming. Act natural. More natural.']},
 {k:'ath',n:'Professional athlete',pay:650,want:2,pat:55,rep:3,q:['Big match tomorrow. I need nine hours and extra towels.','Is the gym open? It has to be open.','Bed must fit someone with legs like these.','No autographs until after the final, sorry.']},
 {k:'cel',n:'Celebrity',pay:1600,want:3,pat:34,rep:3.8,q:['Nobody can know I’m here. Do you have a red carpet?','My dog has his own booking.','I only drink water that has been introduced to me.','Were there photographers outside? There should be.']},
 {k:'vip',n:'Billionaire',pay:2600,want:3,pat:30,rep:4.2,q:['I might buy the building. Let’s see how breakfast goes.','Is this the whole suite, or just the hallway?','Money is no object. Pillows are.','My helicopter needed somewhere to be.']},
 {k:'alien',n:'Alien',pay:4200,want:3,pat:60,rep:4,q:['Greetings. One bed. I will not be using it.','We come in peace and would like late check-out.','Which of these is the food and which is the lamp?','I have parked on your roof. Is that a problem?']}];
const NAMES={alien:['Zog of Nine Moons','Blip','Quorlax the Gentle','Ambassador Fnu','Xeebo','Glorp Junior','Princess Vwaap','Unit 7'],any:['Ada Finch','Bilal Osei','Cleo Marsh','Dev Patel','Elin Berg','Femi Adeyo','Greta Holm','Hugo Prat','Ines Costa','Jonas Weil','Kiki Lund','Leo Brandt','Mei Tan','Noor Aziz','Otis Webb','Petra Vogel','Quinn Doyle','Rosa Lima','Sol Reyes','Tilda Moss','Umar Shah','Vera Klein','Wes Tully','Yuki Mori','Zane Pike'],
 ath:['Dex Thunderboot, striker','Ola Mitts, goalkeeper','Zip Marlowe, sprinter','Bruno Volley, winger','Tess Topspin, tennis','Kofi Backheel, midfielder','Magda Slam, basketball'],vip:['Octavia Goldbrook','Sterling Vault','Lady Fortuna','Maximilian Bourse','Contessa Bellini','Cornelius Yacht'],cel:['Velvet Sparkle','DJ Crumpet','Sir Rupert Gleam','Roxy Dynamite','Baron Von Glitz','Luna Marzipan']};
const FAC={food:{n:'Breakfast room',c:900,d:'Every guest pays 15% more and buys breakfast'},gym:{n:'Gym',c:2800,d:'Professional athletes start booking'},spa:{n:'Spa and pool',c:8000,d:'Celebrities start booking'}};
const UPS={trolley:['Housekeeping trolley','Carry 4 more things at a time',[150,450,1200]],wash:['Turbo wash','Washing machines finish faster',[200,700]],lock:['Stronger back door','Burglars take longer to break in',[120,400,1100]],cctv:['CCTV and alarm','Warns you the moment a burglar turns up',[350]],cannon:['Pillow launcher','Throw pillows faster and harder',[250,800]],shelf:['Bigger shelves','Store 30 more of everything',[200,700]],boots:['Running shoes','Walk and sprint faster',[200,700]]};
const STOCK={sheet:['Fresh sheets',6],towel:['Fresh towels',4],snack:['Snacks',1.5]};
const THEMES=[['Navy','#14295e','#eef2f8','#2a4d99'],['Black','#17181c','#eceef1','#454b57'],['White','#dfe6ee','#fbfcfd','#9fb4c9'],['Green','#1f6a3c','#eff5ee','#5fae78'],['Plum','#5b2b55','#f6eff4','#94608c'],['Terracotta','#b4583c','#f8efe6','#d99377']];
const REQ={towel:['wants fresh towels','towel',70],snack:['is hungry','snack',70],sheet:['spilt tea on the bed','sheet',75],loo:['has a blocked toilet','',85],tv:['says the TV is broken','',85],noise:['can’t sleep for noise','',75],pap:['has a photographer outside','',70]};
/* ---------- Helpers ---------- */
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],chance=p=>Math.random()<p;
const money=v=>(v<0?'-':'')+'£'+Math.abs(Math.round(v)).toLocaleString('en-GB');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rngOf=s=>{let q=(s*7919+104729)%2147483647||1;for(let i=0;i<5;i++)q=q*16807%2147483647;return(a=0,b=1)=>{q=q*16807%2147483647;return a+(b-a)*q/2147483647;};};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Save game ---------- */
const KEY='inncharge-save-1',NR=18;
const newRoom=i=>({open:i<3,tier:0,it:i<3?{bed:1,tv:1,ward:1}:{bed:0,tv:0,ward:0},ex:{},wall:0,flr:0,rule:0,st:i===0?'ready':'dirty',bed:i===0?2:0,tow:i===0?1:0,junk:[],stains:[],g:null,shine:0});
const newSave=()=>({day:1,t:8,cash:500,rep:1.5,name:'The Wonky Pillow',theme:0,rooms:Array.from({length:NR},(_,i)=>newRoom(i)),stock:{sheet:6,towel:6,snack:12},hamper:{sheet:0,towel:0},wash:[null],vend:[4,-1,-1,-1,-1],up:{},fac:{},staff:{},goal:0,st:{clean:0,in:0,wash:0,req:0,vend:0,thief:0,perfect:0,crook:0,ath:0,cel:0,hire:0},rev:[],set:{sens:1,vol:.7,mus:1},today:{room:0,tips:0,vend:0,food:0,other:0,spent:0,lost:0,guests:0},news:'open',poster:null,won:0,carry:null,piles:[],wpn:{},cars:{},pick:[],inc:[],allin:0,minG:0,rej:1,low:1,duck:{},biz:{},proj:{},perk:{},geese:{},plots:[],sh:[],mk:null,dq:null,treat:0,bloom:0,v2:6});
let S=newSave();
const okSave=s=>s&&typeof s==='object'&&typeof s.cash==='number'&&Array.isArray(s.rooms)&&s.rooms.length===NR;
const STO=window.INN_SDK&&window.INN_SDK.data||{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)};
const load=x=>{try{const s=x||JSON.parse(STO.getItem(KEY));if(okSave(s)){const n=newSave();S={...n,...s,st:{...n.st,...s.st},today:{...n.today,...s.today},set:{...n.set,...s.set}};S.rooms.forEach(r=>{delete r.req;});if((s.v2|0)<6)S.v2=0;return true;}}catch(e){}return false;};
const packed=()=>{S.carry={...C};return JSON.parse(JSON.stringify(S));};
function fixSave(){S.rooms.forEach(q=>{if(!q.it){const l=q.open?(q.tier|0)+1:0;q.it={bed:l,tv:l,ward:l};q.ex={};if(q.open)Object.keys(EXTRA).slice(0,EXN[q.tier|0]).forEach(k=>q.ex[k]=1);q.wall=0;q.flr=[0,1,2,2][q.tier|0];q.rule=0;}q.ex=q.ex||{};q.tier=q.open?tierOf(q):0;if(q.open&&q.st!=='occ'&&!(q.it.bed&&q.it.tv&&q.it.ward))q.st='empty';});for(const k of['wpn','cars','duck','biz','proj','perk','geese'])S[k]=S[k]&&typeof S[k]==='object'&&!Array.isArray(S[k])?S[k]:{};if(!Array.isArray(S.plots))S.plots=[];if(!Array.isArray(S.sh))S.sh=[];if(!S.mk||!S.mk.p||S.mk.p.length!==STK.length)S.mk=mkMk();if(S.dq&&!(Array.isArray(S.dq.q)&&S.dq.q.every(q=>DQ[q.k])))S.dq=null;fixStaff();S.minG=S.minG|0;S.rej=S.rej??1;S.low=S.low??1;for(const k of['pick','inc','piles'])if(!Array.isArray(S[k]))S[k]=[];fixCars();}
const save=()=>{if(net.client)return;try{S.carry={...C};STO.setItem(KEY,JSON.stringify(S));}catch(e){}};
const upl=k=>S.up[k]||0,cap=()=>8+4*upl('trolley'),shelfCap=()=>30+30*upl('shelf');

/* ---------- Sound: everything is synthesised ---------- */
let AC,master,noiseB;const loops={};
function audio(){if(AC){AC.state==='suspended'&&AC.resume();return;}try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return;}
  master=AC.createGain();master.gain.value=S.set.vol;master.connect(AC.destination);noiseB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const mk=(k,vol,type,fq,q)=>{const g=AC.createGain(),s=AC.createBufferSource(),f=AC.createBiquadFilter();g.gain.value=0;g.connect(master);s.buffer=noiseB;s.loop=true;f.type=type;f.frequency.value=fq;f.Q.value=q;s.connect(f).connect(g);s.start();loops[k]={g,vol};};mk('mop',.16,'bandpass',900,1.2);mk('wash',.12,'lowpass',240,2);{const g=AC.createGain(),o=AC.createOscillator(),f=AC.createBiquadFilter();g.gain.value=0;o.type='sawtooth';o.frequency.value=50;f.type='lowpass';f.frequency.value=420;o.connect(f).connect(g).connect(master);o.start();loops.eng={g,o,vol:.08};}}
const loop=(k,on)=>{const l=loops[k];l&&l.g.gain.setTargetAtTime(on?l.vol:0,AC.currentTime,.06);};
function tone(f,t=.12,type='sine',v=.2,to=f,at=0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(master);o.start(n);o.stop(n+t+.02);}
function hiss(t=.15,f=1200,v=.3){if(!AC)return;const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),n=AC.currentTime;s.buffer=noiseB;b.type='bandpass';b.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(master);s.start(n,Math.random());s.stop(n+t+.02);}
const sfx={clunk2(){tone(140,.09,'square',.14,70);hiss(.05,1200,.2);},ding(){[660,880,1320].forEach((f,i)=>tone(f,.35,'sine',.16,f,i*.07));},fanfare(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.45,'triangle',.2,f,i*.09));},click(){tone(900,.05,'square',.07,600);},bell(){tone(2100,.6,'sine',.16);tone(3170,.4,'sine',.06);},cloth(){hiss(.18,1500,.3);},pop(){tone(420,.09,'sine',.25,760);},no(){tone(200,.18,'square',.12,130);},cash(){tone(1200,.09,'square',.1);tone(1800,.25,'square',.1,1800,.08);hiss(.2,6000,.14);},step(o){hiss(.05,o?700:320,.07);},throw(){hiss(.18,700,.22);},whump(){hiss(.12,350,.7);tone(140,.12,'sine',.35,60);},alarm(){for(let i=0;i<4;i++){tone(880,.16,'square',.13,880,i*.36);tone(620,.16,'square',.13,620,i*.36+.18);}},crash(){hiss(.4,2600,.5);tone(110,.2,'square',.2,50);},honk(){tone(430,.13,'sawtooth',.2,380);tone(400,.16,'sawtooth',.2,330,.15);},lift(){tone(784,.3,'sine',.16);tone(988,.5,'sine',.16,988,.18);},plunge(){tone(180,.12,'sine',.4,320);hiss(.08,500,.3);},snap(){hiss(.05,5000,.4);tone(1800,.04,'square',.05);},call(){tone(1040,.12,'triangle',.18);tone(1040,.12,'triangle',.18,1040,.2);}};
let rNext=0,rStep=0; // quiet lounge music
function music(){if(!AC||!S.set.mus||!playing)return;if(rNext<AC.currentTime)rNext=AC.currentTime+.05;const CH=[[220,261.6,329.6,392],[293.7,349.2,440,523.3],[196,246.9,293.7,349.2],[261.6,329.6,392,493.9]];
  while(rNext<AC.currentTime+.3){const c=CH[(rStep/8|0)%4],at=rNext-AC.currentTime;if(rStep%4===0)tone(c[rStep%8?2:0]/2,.6,'triangle',.07,c[rStep%8?2:0]/2,at);if(rStep%8===3||rStep%8===6)c.forEach(f=>tone(f,.4,'sine',.018,f,at));if(chance(.4))tone(c[rnd(0,4)|0]*2,.3,'sine',.03,c[0]*2,at);if(rStep%2)tone(5200,.025,'square',.003,4200,at);rStep++;rNext+=rStep%2?.3:.19;}}

/* ---------- 3D building blocks ---------- */
const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(74,1,.05,330),vScene=new T.Scene(),vCam=new T.PerspectiveCamera(62,1,.01,10);
let renderer,sun,hemi;
const matV=new T.MeshLambertMaterial({vertexColors:true}),matGlass=new T.MeshLambertMaterial({color:'#cfeaf7',transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide}),matLit=new T.MeshBasicMaterial({color:'#7d95ad'}),matGlow=new T.MeshBasicMaterial({vertexColors:true});
const shared=new Set([matV,matGlass,matLit,matGlow]);
const BASE={box:new T.BoxGeometry(1,1,1),sph:new T.SphereGeometry(1,14,10)},cylBase=n=>BASE['c'+n]||(BASE['c'+n]=new T.CylinderGeometry(1,1,1,n));
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_p=new T.Vector3(),_s=new T.Vector3(),_c=new T.Color(),_n=new T.Matrix3(),_v=new T.Vector3();
class Geo{ // collects coloured primitives into one mesh
  constructor(){this.p=[];this.n=[];this.c=[];this.i=[];}
  add(b,x,y,z,sx,sy,sz,col,rx=0,ry=0,rz=0,taper=1){_m.compose(_p.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(sx,sy,sz));_n.getNormalMatrix(_m);_c.set(col);
    const o=this.p.length/3,P=b.attributes.position,N=b.attributes.normal;
    for(let k=0;k<P.count;k++){_v.fromBufferAttribute(P,k);if(taper!==1&&_v.y>0){_v.x*=taper;_v.z*=taper;}_v.applyMatrix4(_m);this.p.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(N,k).applyMatrix3(_n).normalize();this.n.push(_v.x,_v.y,_v.z);this.c.push(_c.r,_c.g,_c.b);}
    for(const k of b.index.array)this.i.push(o+k);return this;}
  box(x,y,z,w,h,d,c,ry=0){return this.add(BASE.box,x,y+h/2,z,w,h,d,c,0,ry,0);}      // y = bottom
  cyl(x,y,z,r,h,c,t=1,n=12){return this.add(cylBase(n),x,y+h/2,z,r,h,r,c,0,0,0,t);}
  rod(x,y,z,r,h,c,rx,rz,ry=0){return this.add(cylBase(10),x,y,z,r,h,r,c,rx,ry,rz);}  // y = centre
  sph(x,y,z,r,c,sy=1,sx=1,sz=1){return this.add(BASE.sph,x,y,z,r*sx,r*sy,r*sz,c);}
  mesh(m=matV,shadow=1){const g=new T.BufferGeometry(),f=a=>new T.Float32BufferAttribute(a,3);g.setAttribute('position',f(this.p));g.setAttribute('normal',f(this.n));g.setAttribute('color',f(this.c));g.setIndex(this.i);const o=new T.Mesh(g,m);if(shadow)o.castShadow=o.receiveShadow=true;return o;}
}
const mkCanvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.x=c.getContext('2d');draw&&draw(c.x,w,h);return c;};
const texOf=(c,rep)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t;};
const tint=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString();
const INK='#141a26',WHT='#f3f5f8',GOLD='#d9b04c',WOOD='#b98852',LEAF='#2f8f46';
function kill(o){o.parent&&o.parent.remove(o);o.traverse(m=>{if(m.geometry&&!m.userData.keep)m.geometry.dispose();const t=m.material;if(t&&!shared.has(t)){t.map&&!t.map.keep&&t.map.dispose();t.dispose();}});}
const PATM={};
function patterns(){const r=rngOf(9),mk=(k,size,f,tone=1)=>{const t=texOf(mkCanvas(256,256,f),1);t.keep=1;PATM[k]=new T.MeshLambertMaterial({map:t});PATM[k].size=size;shared.add(PATM[k]);};
  const spk=(x,n,cols,a,s)=>{x.globalAlpha=a;for(let i=0;i<n;i++){x.fillStyle=cols[r()*cols.length|0];x.fillRect(r()*256,r()*256,1+r()*s,1+r()*s);}x.globalAlpha=1;};
  const planks=a=>x=>{for(let i=0;i<8;i++){const o=(i*97)%256;for(let j=-1;j<2;j++){x.fillStyle=tint(a,.82+r()*.3);x.fillRect(o+j*256,i*32,256,32);}x.fillStyle=tint(a,.45);x.fillRect(0,i*32,256,1.5);x.fillRect(o,i*32,1.5,32);}};
  const tiles=(a,b,n,g)=>x=>{const s=256/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=tint((i+j)%2?a:b,.94+r()*.1);x.fillRect(i*s,j*s,s,s);x.strokeStyle=g;x.lineWidth=1.5;x.strokeRect(i*s,j*s,s,s);}};
  mk('lino',2,tiles('#a9977a','#b7a789',4,'#8a7a60'));mk('oak',2,planks('#c99b62'));mk('walnut',2,planks('#84543a'));mk('white',2,tiles('#eef1f4','#e6ebf0',4,'#b9c0ca'));mk('grey',2,tiles('#8f98a5','#99a2ae',2,'#707987'));
  mk('carpet',2,x=>{x.fillStyle='#22356b';x.fillRect(0,0,256,256);spk(x,5000,['#1b2b5a','#2b427f'],.7,2);x.strokeStyle='#d9b04c';x.globalAlpha=.5;x.lineWidth=2;for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.moveTo(i*64+32,j*64+10);x.lineTo(i*64+54,j*64+32);x.lineTo(i*64+32,j*64+54);x.lineTo(i*64+10,j*64+32);x.closePath();x.stroke();}x.globalAlpha=1;});
  mk('grass',2,x=>{x.fillStyle='#6db04a';x.fillRect(0,0,256,256);spk(x,5000,['#5b9c3c','#7fc258','#8ccd63','#4f8f35'],.6,4);});mk('tarmac',2,x=>{x.fillStyle='#5b6270';x.fillRect(0,0,256,256);spk(x,3500,['#4a505c','#717988'],.6,2);});mk('slab',2,tiles('#b6bdc8','#aeb5c1',2,'#8b94a3'));
  mk('lobby',4,x=>{tiles('#f1f4f8','#e7ecf3',4,'#c3ccd8')(x);x.fillStyle=THEMES[S.theme][1];for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){x.save();x.translate(i*64,j*64);x.rotate(.785);x.fillRect(-9,-9,18,18);x.restore();}});}
function floorQ(g,x0,x1,z0,z1,k,y=.005){const m=PATM[k],s=m.size,q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([x0,y,z1,x1,y,z1,x1,y,z0,x0,y,z0],3));q.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0],3));q.setAttribute('uv',new T.Float32BufferAttribute([x0/s,-z1/s,x1/s,-z1/s,x1/s,-z0/s,x0/s,-z0/s],2));q.setIndex([0,1,2,0,2,3]);const o=new T.Mesh(q,m);o.receiveShadow=true;g.add(o);return o;}
function label(text,w,h,bg,fg,size,font='400 PXpx "Bowlby One",sans-serif'){const c=mkCanvas(Math.round(w*256),Math.round(h*256),(x,W,H)=>{if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(0,0,W,H,Math.min(H*.16,20));x.fill();}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=size*256;x.font=font.replace('PX',s);const m=x.measureText(text).width;if(m>W*.92){s*=W*.92/m;x.font=font.replace('PX',s);}x.fillText(text,W/2,H*.54);});return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:texOf(c),transparent:!bg||true}));}

/* ---------- Particles ---------- */
const PN=500,parts=[];let pMesh,pI=0;
function initParts(){const pm=new T.MeshLambertMaterial({});pMesh=new T.InstancedMesh(BASE.box,pm,PN);pMesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(PN*3),3);pMesh.frustumCulled=false;_m.makeScale(0,0,0);for(let i=0;i<PN;i++){pMesh.setMatrixAt(i,_m);parts.push({l:0});}scene.add(pMesh);}
function puff(x,y,z,col,v,s=.03,l=.7,g=7,fl=0){const i=pI=(pI+1)%PN,p=parts[i];Object.assign(p,{x,y,z,vx:v[0],vy:v[1],vz:v[2],l,L:l,s,g,fl,r:rnd(0,6)});pMesh.setColorAt(i,_c.set(col));pMesh.instanceColor.needsUpdate=true;}
const burst=(p,n,cols,sp,s,l,g)=>{if(calm)n=Math.min(n,6);const o=(p.f||0)*FH;for(let i=0;i<n;i++)puff(p.x,p.y+o,p.z,pick(cols),[rnd(-sp,sp),rnd(.1,1.3)*sp,rnd(-sp,sp)],rnd(.6,1.4)*s,rnd(.6,1.2)*l,g,o);};
function stepParts(dt){for(let i=0;i<PN;i++){const p=parts[i];if(p.l<=0)continue;p.l-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=dt*5;if(p.y<p.fl+.02&&p.vy<0){p.y=p.fl+.02;p.vy*=-.35;p.vx*=.6;p.vz*=.6;}const s=p.l>0?p.s*Math.min(1,p.l/p.L*2.5):0;_m.compose(_p.set(p.x,p.y,p.z),_q.setFromEuler(_e.set(p.r,p.r*.7,0)),_s.set(s,s,s));pMesh.setMatrixAt(i,_m);}pMesh.instanceMatrix.needsUpdate=true;}
const CONF=['#5fdc86','#ffffff','#2458c9','#ffd24a','#ff6f8a'];

/* ---------- The hotel ----------
   Ground floor: lobby in the middle, laundry front right, storage unit back right with a door to the alley,
   gym front left, spa back left, breakfast room behind the lobby. Three floors of six rooms sit on top. */
const FH=3.4,WH=3,WT=.08,F=[0,1,2,3].map(()=>({g:null,sol:[],items:[],doors:[],grid:null}));
const LIFT=[[4.6,-7.1],[0,-9.1]],liftAt=f=>LIFT[f?1:0];
const SHELF={sheet:[13.45,-9.6],towel:[13.45,-11.3],snack:[13.45,-13]};
const WASHP=i=>[13.5,-1.1-i*1.12];
const VENDP=[[6.55,-1.3,0],[6.55,-2.55,0],[3.3,-9.62,1],[3.3,-9.62,2],[3.3,-9.62,3]];
const REC=[[-2.5,-4.1],[-2.5,-3],[-2.5,-1.9],[-3.7,-1.5],[-4.9,-1.5],[-5.9,-2.4],[-5.9,-3.5]];
const QC=i=>REC[Math.min(i,REC.length-1)];
/* room i: floor, and a frame where u runs along the corridor and v runs away from it */
const ROOM=Array.from({length:NR},(_,i)=>{const f=1+(i/6|0),k=i%6,front=k<4,x0=front?-10+k*5:k===4?-10:5,b=front?-6:-8,d=front?1:-1;return{i,f,n:f+'0'+(k+1),x0,b,d,X:u=>x0+u,Z:v=>b+d*v};});
const roomCost=i=>Math.round(220*Math.pow(1.22,i-3)/50)*50,floorRep=[0,0,2.5,3.5];

const floorOf=f=>F[f];
const solid=(f,x0,x1,z0,z1,h=9,fn)=>{const s={x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),h,fn};F[f].sol.push(s);return s;};
const item=(f,x,y,z,w,h,d,label,use,on)=>{const q={x0:x-w/2,x1:x+w/2,y0:y,y1:y+h,z0:z-d/2,z1:z+d/2,label,use,on};F[f].items.push(q);return q;};
const pieces=(a,b,ops,H)=>{const o=[...ops].sort((p,q)=>p.p-q.p),r=[];let c=a;for(const q of o){const l=q.p-q.w/2,e=q.p+q.w/2;if(l>c)r.push([c,l,0,H]);if(q.y0>0)r.push([l,e,0,q.y0]);if(q.y1<H)r.push([l,e,q.y1,H]);c=e;}if(b>c)r.push([c,b,0,H]);return r;};
function wall(f,G,gl,ax,c,a,b,ops,col,acc){for(const [p0,p1,y0,y1] of pieces(a-WT,b+WT,ops,WH)){const m=(p0+p1)/2,l=p1-p0,B=(y,h,t,cl)=>ax==='x'?G.box(m,y,c,l,h,t,cl):G.box(c,y,m,t,h,l,cl);B(y0,y1-y0,WT*2,col);if(!y0){if(acc){B(0,Math.min(.95,y1),WT*2+.03,acc);if(y1>.95)B(.95,.05,WT*2+.06,WHT);}B(0,.1,WT*2+.06,WHT);ax==='x'?solid(f,p0,p1,c-WT,c+WT,y1>2?9:y1):solid(f,c-WT,c+WT,p0,p1,y1>2?9:y1);}}
  for(const o of ops){const d=WT*2+.08,h=o.y1-(o.y0||0),B=(u,y,w,hh,dd,cl,G2=G)=>ax==='x'?G2.box(o.p+u,y,c,w,hh,dd,cl):G2.box(c,y,o.p+u,dd,hh,w,cl);for(const s of[-1,1])B(s*(o.w/2-.03),o.y0||0,.08,h,d,WHT);B(0,o.y1-.05,o.w+.06,.1,d,WHT);
    if(o.glass){ax==='x'?solid(f,o.p-o.w/2,o.p+o.w/2,c-WT,c+WT,9):solid(f,c-WT,c+WT,o.p-o.w/2,o.p+o.w/2,9);B(0,(o.y0||0)-.02,o.w,.06,d+.06,WHT);const n=Math.round(o.w/1.5);for(let i=1;i<n;i++)B(-o.w/2+o.w*i/n,o.y0||0,.05,h,.06,WHT);B(0,o.y0||0,o.w,h,.02,'#fff',gl);}}}
function door(f,ax,c,p,w,o={}){const g=new T.Group(),D={f,x:ax==='x'?p:c,z:ax==='x'?c:p,t:0,leaf:[],lock:o.lock||null,ax};for(const s of o.dbl?[-1,1]:[-1]){const h=new T.Group(),b=new Geo(),lw=(o.dbl?w/2:w)-.05,k=-s;const cl=o.col||'#e8ecf1';if(o.glass){b.box(k*lw/2,0,0,lw,.12,.05,cl);b.box(k*lw/2,2.2,0,lw,.12,.05,cl);b.box(k*.04,0,0,.08,2.3,.05,cl);b.box(k*(lw-.04),0,0,.08,2.3,.05,cl);b.box(k*(lw-.12),.9,.05,.04,.5,.04,GOLD);}else{b.box(k*lw/2,.01,0,lw,2.13,.05,cl);for(const y of[.25,1.2])for(const e of[-1,1])b.box(k*lw/2,y,e*.026,lw-.3,.7,.006,tint(cl,.82));for(const e of[-1,1])b.sph(k*(lw-.1),1,e*.06,.04,GOLD);}
    h.add(b.mesh(matV,0));ax==='x'?h.position.set(p+s*w/2,0,c):h.position.set(c,0,p+s*w/2);h.base=ax==='x'?0:-Math.PI/2;h.rotation.y=h.base;h.sg=k*(o.dir||1);D.leaf.push(h);g.add(h);}
  if(D.lock)solid(f,ax==='x'?p-w/2:c-WT,ax==='x'?p+w/2:c+WT,ax==='x'?c-WT:p-w/2,ax==='x'?c+WT:p+w/2,9,D.lock).door=1;F[f].g.add(g);F[f].doors.push(D);return D;}

function plantG(g,x,z,s=1,c='#22345f'){g.cyl(x,0,z,.2*s,.42*s,c,1.25);for(let i=0;i<11;i++){const a=i*2.4,t=.35+(i%4)*.18;g.add(BASE.sph,x+Math.cos(a)*.3*t*s,(.62+i*.085)*s,z+Math.sin(a)*.3*t*s,.2*s,.04*s,.1*s,i%2?LEAF:'#46b263',0,-a,.7);}}
function sofaG(g,x,z,w,ry,c){const q=(u,y,v,a,h,b,cl)=>{const C=Math.cos(ry),Q=Math.sin(ry);g.box(x+u*C+v*Q,y,z-u*Q+v*C,a,h,b,cl,ry);};q(0,.1,0,w,.32,.85,c);q(0,.1,-.33,w,.78,.22,c);for(const s of[-1,1])q(s*(w/2-.1),.1,0,.2,.52,.85,tint(c,1.35));const n=Math.max(1,Math.round((w-.4)/.65));for(let i=0;i<n;i++)q(-w/2+.2+(w-.4)/n*(i+.5),.42,.06,(w-.4)/n-.03,.1,.66,tint(c,1.35));}
function buildGround(){const f=0,L=F[0],g=L.g,G=new Geo(),gl=new Geo(),[,A,W,A2]=THEMES[S.theme],D='door';
  PATM.lobby.map.dispose();{const t=PATM.lobby.map,x=t.image.x;x.fillStyle=A;for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){x.save();x.translate(i*64,j*64);x.rotate(.785);x.fillRect(-9,-9,18,18);x.restore();}t.needsUpdate=true;}
  const dr=(p,w=1.2,y1=2.2)=>({p,w,y0:0,y1}),wn=(p,w,y0=.9,y1=2.5)=>({p,w,y0,y1,glass:1});
  wall(f,G,gl,'x',0,-14,14,[dr(0,2.3,2.4),wn(-4,4.4,.45,2.6),wn(4,4.4,.45,2.6),wn(-10.5,4.6,.45,2.6),wn(10.5,4)],W,A);
  wall(f,G,gl,'x',-14,-14,14,[dr(9,1.2),dr(3.9,1.5),wn(-2.4,5),wn(-10.5,3.6,1.5,2.5)],W,A);
  wall(f,G,gl,'z',-14,-14,0,[wn(-3.5,3)],W,A);wall(f,G,gl,'z',14,-14,0,[],W,A);
  wall(f,G,gl,'z',-7,-14,0,[dr(-3)],W,A);wall(f,G,gl,'z',7,-14,0,[dr(-4.6)],W,A);
  wall(f,G,gl,'x',-8,-7,14,[dr(1.4,1.4),dr(10)],W,A);wall(f,G,gl,'x',-7,-14,-7,[dr(-10.5)],W,A);
  G.box(0,WH,-7,28.3,.4,14.3,'#fbfcfd');
  floorQ(g,-7,7,-8,0,'lobby');floorQ(g,7,14,-8,0,'white');floorQ(g,7,14,-14,-8,'grey');floorQ(g,-7,7,-14,-8,S.fac.food?'walnut':'lino');floorQ(g,-14,-7,-7,0,S.fac.gym?'grey':'lino');floorQ(g,-14,-7,-14,-7,S.fac.spa?'white':'lino');
  /* reception */
  G.box(-2.5,0,-5.1,4.2,1.05,.7,A);G.box(-2.5,1.05,-5.1,4.4,.06,.86,WHT);for(let i=0;i<7;i++)G.box(-4.3+i*.6,.1,-4.74,.46,.82,.02,A2);G.box(-2.5,.98,-4.74,4.2,.04,.03,GOLD);solid(f,-4.65,-.35,-5.5,-4.7,1.1);
  G.box(-3.7,1.11,-5.2,.5,.34,.04,INK);G.box(-3.7,1.13,-5.225,.46,.3,.01,'#3f8fd6');G.cyl(-1.2,1.11,-5,.08,.05,GOLD);G.sph(-1.2,1.16,-5,.06,'#f2d57c',.8);plantG(G,-6.4,-7.4);plantG(G,-6.45,-.6);plantG(G,6.4,-7.4);
  G.box(-2.5,1.1,-7.88,2.6,1.3,.06,WOOD);for(let i=0;i<18;i++){const x=-3.55+(i%6)*.42,y=2.05-(i/6|0)*.38;G.box(x,y,-7.83,.3,.26,.03,tint(WOOD,.7));if(S.rooms[i].open)G.box(x,y+.06,-7.8,.05,.14,.02,GOLD);}
  const sg=label(S.name,2.6,.42,null,A,.3);sg.position.set(-2.5,2.68,-7.9);g.add(sg);
  /* seating, rug, lights */
  sofaG(G,3.6,-1,2.1,Math.PI,A);sofaG(G,2.05,-2.6,1,Math.PI/2,A);G.box(3.6,.3,-2.7,1.1,.06,.6,WOOD);G.box(3.6,0,-2.7,.5,.3,.3,INK);G.box(3.5,.36,-2.7,.3,.03,.22,A2);G.box(3.5,.007,-2.3,3.6,.012,2.8,A2);solid(f,2.5,4.7,-1.45,-.05,.9);solid(f,1.6,2.5,-3.1,-2.1,.9);solid(f,3.05,4.15,-3,-2.4,.4);
  for(const [x,z] of[[-2.5,-3],[3.6,-4.4]]){G.cyl(x,2.5,z,.015,.5,INK);G.add(new T.TorusGeometry(.45,.03,6,20),x,2.45,z,1,1,1,GOLD,1.57);for(let i=0;i<6;i++)G.sph(x+Math.cos(i*1.047)*.45,2.5,z+Math.sin(i*1.047)*.45,.07,'#fff6d8');}
  if(S.fac.spa){G.box(0,.008,2.2,2.2,.014,4.6,'#c02640');G.box(0,.008,-2,1.7,.014,4,'#c02640');for(const s of[-1.3,1.3])for(const z of[.8,2.4,4]){G.cyl(s,0,z,.05,.95,GOLD);G.sph(s,1,z,.07,GOLD);}}
  liftG(f,G,4.6,-7.9,1);
  /* laundry */
  for(let i=0;i<S.wash.length;i++)washerG(i);G.box(8.2,0,-7.2,1.1,.8,.8,'#e9edf2');G.box(8.2,.74,-7.2,1,.07,.7,A2);solid(f,7.65,8.75,-7.6,-6.8,.9);G.box(8,.9,-.6,1.8,.05,.7,WOOD);for(const s of[-.8,.8])G.box(8+s,0,-.6,.06,.9,.6,INK);G.box(7.6,.95,-.6,.4,.3,.4,'#3f8fd6');G.cyl(8.3,.95,-.6,.09,.3,'#5fdc86');solid(f,7.1,8.9,-1,-.2,1);
  item(f,8.2,0,-7.2,1.2,1,.95,()=>{const n=dirty();return n?`Drop ${n} dirty thing${n>1?'s':''} in the basket`:`Laundry basket: ${S.hamper.sheet} sheets, ${S.hamper.towel} towels`;},()=>{if(dirty())dumpDirty();});
  L.basket=new T.Group();g.add(L.basket);
  const l1=label('Laundry',1.3,.3,A,'#fff',.2);l1.position.set(6.9,2.5,-4.6);l1.rotation.y=-Math.PI/2;g.add(l1);const l2=label('Storage unit',1.6,.3,A,'#fff',.2);l2.position.set(10,2.5,-7.89);g.add(l2);
  /* storage unit */
  for(const k in SHELF){const [x,z]=SHELF[k];for(const y of[.15,.8,1.45,2.1])G.box(x,y,z,.7,.05,1.5,'#8b97a6');for(const a of[-1,1])for(const b of[-1,1])G.box(x+a*.32,0,z+b*.72,.05,2.15,.05,'#5d6470');solid(f,x-.38,x+.4,z-.78,z+.78,2.2);
    const s=label(STOCK[k][0],1.1,.22,'#ffffff',A,.15);s.position.set(x-.4,2.28,z);s.rotation.y=-Math.PI/2;g.add(s);
    item(f,x-.02,0,z,.86,2.3,1.6,()=>`${STOCK[k][0]}: ${S.stock[k]} left${S.stock[k]?room()?`. Take ${Math.min(4,S.stock[k],room())}`:'. Your hands are full':''}${clean()?'||Unload onto the shelves':''}`,()=>take(k));}
  L.boxes=new T.Group();g.add(L.boxes);G.box(8,0,-9,1.3,.85,.8,WOOD);G.box(8,.85,-9,1.4,.05,.9,tint(WOOD,.7));solid(f,7.3,8.7,-9.45,-8.55,.9);
  item(f,8,0,-9,1.5,1.1,1,()=>clean()?'Unload onto the shelves':'Returns table. Unload fresh things here',()=>unload());
  /* restaurant, gym, spa: dust sheets until you build them */
  const building=(x,z,k)=>{for(let i=0;i<3;i++){G.box(x-1.4+i*1.4,0,z+(i%2)*.9,.9,.5+i*.25,.9,'#cfd6de');}for(let i=0;i<4;i++){const a=x-2+i*1.3,b=z-1.6;G.box(a,0,b,.36,.04,.36,'#e2562b');G.cyl(a,.04,b,.14,.45,'#e2562b',.2);G.cyl(a,.2,b,.106,.1,'#fff',.82);}};
  if(S.fac.food){for(const [x,z] of[[-5.3,-9.8],[-5.3,-12.4],[-2.4,-11.6],[.5,-12.4],[3.2,-12.2]]){G.cyl(x,.72,z,.5,.04,WHT,1,20);G.cyl(x,0,z,.05,.72,INK);G.cyl(x,.76,z,.1,.1,A);G.sph(x,.92,z,.08,'#5fbf4a');for(let i=0;i<3;i++){const a=i*2.09;G.cyl(x+Math.cos(a)*.75,.42,z+Math.sin(a)*.75,.2,.06,A);G.cyl(x+Math.cos(a)*.75,0,z+Math.sin(a)*.75,.03,.42,INK);}solid(f,x-.45,x+.45,z-.45,z+.45,.8);}G.box(-1.6,0,-8.6,3,.9,.7,A);G.box(-1.6,.9,-8.6,3.1,.05,.8,WHT);for(let i=0;i<5;i++)G.cyl(-2.8+i*.6,.95,-8.6,.18,.07,['#dfae3b','#c7694a','#5fbf4a','#e8cf9f','#d5303e'][i],.8);solid(f,-3.1,-.1,-9,-8.2,1);}else{building(-2,-11,'food');item(f,-2,0,-11.4,3.6,1.7,2.6,()=>`Build the breakfast room for ${money(FAC.food.c)}. ${FAC.food.d}`,()=>buyFac('food'));}if(S.fac.buffet){G.box(-5.9,0,-13.3,1.6,.9,.8,A);G.box(-3.6,0,-13.3,2.6,.9,.8,A);G.box(-4.4,.9,-13.3,4.8,.05,.9,WHT);for(let i=0;i<9;i++)G.sph(-6.4+i*.5,1,-13.3,.17,['#d5303e','#dfae3b','#5fbf4a','#e8cf9f','#c7694a'][i%5],.5);solid(f,-6.8,-2.1,-13.75,-12.9,1);}
  if(S.fac.gym){for(let i=0;i<3;i++){const z=-1.3-i*1.5;G.box(-12.6,0,z,1.7,.18,.8,INK);G.box(-12.6,.18,z,1.5,.02,.6,'#3a4252');G.box(-13.3,.1,z,.08,1.25,.7,'#8b97a6');G.box(-13.25,1.2,z,.06,.3,.5,'#3f8fd6');solid(f,-13.5,-11.7,z-.42,z+.42,.3);}G.box(-8.7,.45,-5.9,1.5,.1,.4,A);G.box(-8.7,0,-5.9,.3,.45,.3,INK);G.rod(-8.7,1.05,-6.2,.02,1.8,'#cdd5dd',0,1.57);for(const s of[-.8,.8])G.rod(-8.7+s,1.05,-6.2,.22,.1,INK,0,1.57);solid(f,-9.6,-7.8,-6.4,-5.6,1.2);
    tfTable(G,TF[1].x,TF[1].z,TF[1],g);G.box(-12.55,.16,-6.9,2.86,2.3,.05,GOLD);G.cyl(-7.9,1.2,-1.1,.2,1.1,'#c02640',1,14);G.cyl(-7.9,2.3,-1.1,.02,.7,INK);solid(f,-8.15,-7.65,-1.35,-.85,2);for(let i=0;i<5;i++){G.rod(-10.9+i*.34,.3,-6.5,.07,.1,INK,0,1.57);G.rod(-10.9+i*.34+.2,.3,-6.5,.07,.1,INK,0,1.57);G.rod(-10.8+i*.34,.3,-6.5,.02,.2,'#cdd5dd',0,1.57);}buildMirror(g);gymItems();tfItem(1);}else building(-10.5,-3.4,'gym');
  if(S.fac.spa){G.box(-11.2,.02,-10.9,4.6,.35,3.8,'#dfe8f0');G.box(-11.2,.3,-10.9,4.2,.08,3.4,'#4fc0e8');G.box(-11.2,.385,-10.9,3.4,.004,.1,'#bdeaff');G.box(-11.6,.385,-11.9,2,.004,.1,'#bdeaff');solid(f,-13.5,-8.9,-12.8,-9,.4);plantG(G,-7.5,-7.6);plantG(G,-13.5,-7.6);for(const z of[-12.2,-10.8]){G.box(-7.7,.3,z,.7,.08,1.2,WHT);G.box(-7.7,0,z,.5,.3,.9,WOOD);solid(f,-8.05,-7.35,z-.6,z+.6,.5);}}else building(-10.5,-10.5,'spa');
  /* doors */
  door(f,'x',0,0,2.3,{dbl:1,glass:1,col:A});door(f,'z',7,-4.6,1.2);door(f,'x',-8,10,1.2);L.back=door(f,'x',-14,9,1.2,{col:'#5d6470'});L.back.manual=1;solid(f,8.4,9.6,-14.08,-13.92,9,()=>!L.back.brk).door=1;
  const fd=(k,ax,c,p,w,x,z,dx,dz)=>{door(f,ax,c,p,w,{lock:()=>!S.fac[k]});item(f,x,0,z,dx,2.2,dz,()=>`Build the ${FAC[k].n.toLowerCase()} for ${money(FAC[k].c)}. ${FAC[k].d}`,()=>buyFac(k),()=>!S.fac[k]);const l=label(FAC[k].n,1.4,.28,A,'#fff',.18);ax==='x'?l.position.set(p,2.45,c+.11):l.position.set(c+.11,2.45,p);if(ax==='z')l.rotation.y=Math.PI/2;g.add(l);};
  door(f,'x',-8,1.4,1.4);door(f,'x',-14,3.9,1.5,{glass:1,col:A,dir:-1});{const l=label('Breakfast and garden',1.7,.28,A,'#fff',.17);l.position.set(1.4,2.45,-7.89);g.add(l);}fd('gym','z',-7,-3,1.2,-7,-3,.3,1.2);fd('spa','x',-7,-10.5,1.2,-10.5,-7,1.2,.3);
  item(f,-2.5,0,-5.1,4.5,1.7,.95,()=>front()?`Check in ${front().g.n}`:'Reception desk. Nobody waiting',()=>front()&&openCheckin(front())).ui=1;
  item(f,9,0,-13.95,1.2,2.2,.3,()=>L.back.brk?'Fix the broken lock':'Back door to the alley. Locked',()=>{if(L.back.brk){L.back.brk=0;L.grid=null;sfx.click();say('Back door locked again.','good');}});
  vendG(0);vendG(1);
  /* alley and outside of the ground floor */
  G.box(0,3.38,-7,28.6,.12,14.6,'#dfe5ec');for(let i=0;i<3;i++){G.box(5.6+i*.95,0,-14.75,.8,1.1,.75,['#1f7a43','#22345f','#454b57'][i]);G.box(5.6+i*.95,1.1,-14.75,.84,.08,.8,INK);}solid(f,5.1,8,-15.2,-14.3,1.2);
  g.add(G.mesh());g.add(gl.mesh(matGlass,0));
  item(f,-.4,1,-7.86,1,1.5,.2,()=>S.poster?'Read the wanted poster':'Noticeboard. No wanted posters today',()=>S.poster&&openPoster()).ui=1;item(f,-1.95,1.08,-5.1,.5,.65,1.05,()=>'Read the wanted poster',()=>openPoster(),()=>!!S.poster&&!front()).ui=1;
  G.box(-.4,1.05,-7.89,1.02,1.4,.05,WOOD);G.box(-.4,1.1,-7.87,.92,1.3,.03,'#c9a26b');
  L.poster=new T.Group();g.add(L.poster);drawPoster();drawStock();buildYard();}
/* the wanted poster: a big one on the noticeboard and a small one standing on the desk */
const posterPic=()=>portrait({...S.poster.look,top:'#8b97a6',k:'x'},'w'+JSON.stringify(S.poster.look));
function drawPoster(){const q=F[0].poster;if(!q)return;[...q.children].forEach(kill);if(!S.poster||!renderer)return;const t=traits(S.poster.look).split(', ').filter(s=>!/^no /.test(s)),c=mkCanvas(360,500,x=>{x.fillStyle='#f3e6c4';x.fillRect(0,0,360,500);x.strokeStyle='#5a3626';x.lineWidth=8;x.strokeRect(10,10,340,480);x.fillStyle='#7c1f38';x.textAlign='center';x.font='400 62px "Bowlby One",sans-serif';x.fillText('WANTED',180,84,320);x.fillStyle='#dfe8f5';x.fillRect(45,102,270,246);x.fillStyle='#33240f';x.font='700 30px Outfit,sans-serif';t.forEach((s,i)=>x.fillText(s,180,390+i*34,320));}),tx=texOf(c),im=new Image();
  im.onload=()=>{c.x.drawImage(im,45,102,270,246);tx.needsUpdate=true;};im.src=posterPic();
  const big=new T.Mesh(new T.PlaneGeometry(.86,1.2),new T.MeshLambertMaterial({map:tx}));big.position.set(-.4,1.75,-7.845);q.add(big);const st=new T.Group();for(const s of[1,-1]){const p=new T.Mesh(new T.PlaneGeometry(.4,.55),new T.MeshLambertMaterial({map:tx}));p.position.z=s*.012;if(s<0)p.rotation.y=Math.PI;st.add(p);}const b=new Geo();b.box(0,-.31,0,.44,.05,.16,INK);b.box(0,-.29,0,.43,.58,.014,INK);st.add(b.mesh(matV,0));st.position.set(-1.95,1.42,-5.12);q.add(st);}
function liftG(f,G,x,z,s){const g=F[f].g;G.box(x,0,z+.03,1.9,2.45,.12,'#aeb7c2');G.box(x-.42,.02,z+.1,.8,2.2,.04,'#dfe5ec');G.box(x+.42,.02,z+.1,.8,2.2,.04,'#dfe5ec');G.box(x,.02,z+.12,.02,2.2,.02,INK);G.box(x+1.15,1.1,z+.05,.14,.24,.05,INK);G.sph(x+1.15,1.25,z+.09,.03,'#5fdc86');const l=label(f?'Floor '+f:'Lift',.8,.24,INK,'#5fdc86',.16);l.position.set(x,2.62,z+.12);g.add(l);
  item(f,x,0,z+.1,2.5,2.4,.4,()=>'Take the lift',()=>useLift()).ui=1;}
function vendG(i){if(S.vend[i]<0){const [x,z,f]=VENDP[i];if(f===0||S.rooms.some((r,q)=>r.open&&ROOM[q].f===f))item(f,x+(f?0:.2),0,z-(f?.2:0),1,1.8,1,()=>`Space for a vending machine. Buy one for £300`,()=>buyVend(i));return;}
  const [x,z,f]=VENDP[i],G=new Geo(),g=F[f].g,o=new T.Group();G.box(0,0,0,.95,1.95,.75,'#c02640');G.box(-.12,.55,.36,.62,1.25,.04,'#17202f');G.box(.33,.7,.38,.18,.9,.02,'#e9edf2');G.box(-.12,.2,.38,.6,.2,.02,INK);G.box(.33,1.35,.4,.12,.12,.01,'#5fdc86');for(let k=0;k<Math.min(12,S.vend[i]);k++)G.box(-.33+(k%4)*.14,1.42-(k/4|0)*.38,.385,.1,.2,.03,['#ffd24a','#5fdc86','#3f8fd6','#ff6f8a'][k%4]);
  o.add(G.mesh());o.position.set(x,0,z);o.rotation.y=f?0:-Math.PI/2;const ox=f?.5:.4,oz=f?.4:.5;solid(f,x-ox,x+ox,z-oz,z+oz,2);F[f].vend=F[f].vend||{};F[f].vend[i]=o;g.add(o);
  item(f,x,0,z,ox*2+.1,2,oz*2+.1,()=>S.vend[i]>=12?'Vending machine: full':C.snack?`Refill the vending machine (${S.vend[i]}/12)`:`Vending machine: ${S.vend[i]}/12. Bring snacks from storage`,()=>fillVend(i));}
function redrawVend(i){const f=VENDP[i][2],L=F[f],o=L.vend&&L.vend[i];if(!L.g||!o)return;kill(o);const n=L.sol.length,m=L.items.length;vendG(i);L.sol.length=n;L.items.length=m;}
function washerG(i){const [x,z]=WASHP(i),g=F[0].g,G=new Geo(),o=new T.Group();G.box(0,0,0,.92,.95,.9,WHT);G.box(0,.78,.455,.86,.13,.01,'#c1cad5');G.add(new T.TorusGeometry(.27,.045,8,22),0,.42,.46,1,1,1,'#8b97a6');G.cyl(-.3,.82,.44,.03,.05,INK);o.add(G.mesh());const dg=new Geo();dg.add(BASE.sph,0,0,0,.25,.25,.05,'#2a4d99');for(let k=0;k<4;k++)dg.sph(Math.cos(k*1.6)*.12,Math.sin(k*1.6)*.12,.03,.08,['#ffffff','#9fc6e8','#ffffff','#5fdc86'][k],1,1,.5);const d=dg.mesh(matV,0);d.position.set(0,.42,.43);const lamp=new T.Mesh(new T.SphereGeometry(.045,8,6),new T.MeshBasicMaterial({color:'#456'}));lamp.position.set(.32,.85,.47);o.add(d,lamp);o.position.set(x,0,z);o.rotation.y=-Math.PI/2;g.add(o);solid(0,x-.47,x+.5,z-.5,z+.5,1);(F[0].washers=F[0].washers||[])[i]={o,d,lamp};
  item(0,x,0,z,1.05,1.1,1.05,()=>washLabel(i),()=>washUse(i));}
function drawStock(){const L=F[0];if(!L.boxes)return;const b=L.boxes;[...b.children].forEach(kill);const G=new Geo();const put=(k,cols,n)=>{const [x,z]=SHELF[k];for(let i=0;i<n;i++){const y=[.2,.85,1.5][i/12|0],c=i%12,h=k==='snack'?.2:.09;if(k==='snack')G.box(x-.18+(c%2)*.3,y,z-.62+(c/2|0)*.24,.24,.24,.2,cols[i%cols.length]);else G.box(x-.17+(c%2)*.34,y+((c/2|0)%2)*.12,z-.5+(c/4|0)*.5,.3,.11,.42,cols[i%cols.length]);}};
  const n=k=>Math.ceil(Math.min(36,S.stock[k]*36/Math.max(36,shelfCap())));if(S.stock.sheet)put('sheet',['#ffffff','#e3ebf6'],n('sheet'));if(S.stock.towel)put('towel',['#7fb2e6','#a9cdea','#5fdc86'],n('towel'));if(S.stock.snack)put('snack',['#ffd24a','#ff6f8a','#3f8fd6','#5fdc86'],n('snack'));if(G.p.length)b.add(G.mesh(matV,0));
  const q=L.basket;[...q.children].forEach(kill);const H=new Geo(),m=Math.min(14,S.hamper.sheet+S.hamper.towel);for(let i=0;i<m;i++)H.sph(7.9+(i%4)*.2,.85+(i/4|0)*.12,-7.4+(i%3)*.2,.16,i%2?'#d8cdb4':'#a9bdd6',.6);if(m)q.add(H.mesh(matV,0));}

/* upper floors */
function buildUpper(f){const L=F[f],g=L.g,G=new Geo(),gl=new Geo(),[,A,W,A2]=THEMES[S.theme],on=i=>S.rooms[i].open,rs=ROOM.filter(r=>r.f===f);
  const ds=rs.map(r=>({p:r.X(1.4),w:1.05,y0:0,y1:2.2,b:r.b})),wn=(p,w)=>({p,w,y0:.85,y1:2.5,glass:1});
  wall(f,G,gl,'x',-6,-10,10,ds.filter(d=>d.b===-6),W,A);wall(f,G,gl,'x',-8,-10,-5,ds.filter(d=>d.b===-8&&d.p<0),W,A);wall(f,G,gl,'x',-8,5,10,ds.filter(d=>d.b===-8&&d.p>0),W,A);
  wall(f,G,gl,'x',0,-10,10,[-7.5,-2.5,2.5,7.5].map(p=>wn(p,2.6)),W);wall(f,G,gl,'x',-14,-10,-5,[wn(-7.5,2.6)],W);wall(f,G,gl,'x',-14,5,10,[wn(7.5,2.6)],W);
  wall(f,G,gl,'x',-10,-5,5,[],W,A);wall(f,G,gl,'z',-10,-14,0,[wn(-7,1.2)],W);wall(f,G,gl,'z',10,-14,0,[wn(-7,1.2)],W);
  for(const x of[-5,0,5])wall(f,G,gl,'z',x,-6,0,[],W);for(const x of[-5,5])wall(f,G,gl,'z',x,-14,-8,[],W,A);
  G.box(0,WH,-7,20.3,.4,14.3,'#fbfcfd');floorQ(g,-10,10,-8,-6,'carpet');floorQ(g,-5,5,-10,-8,'carpet');
  for(const x of[-7.5,-2.5,2.5,7.5]){G.cyl(x,2.85,-7,.2,.12,'#fff6d8',.7);}plantG(G,-9.4,-7);plantG(G,9.4,-7.6);
  liftG(f,G,0,-9.92,1);
  /* laundry chute */
  G.box(-3.3,.5,-9.88,.9,1.1,.12,'#aeb7c2');G.box(-3.3,.75,-9.8,.66,.6,.05,'#5d6470');G.box(-3.3,1.25,-9.75,.4,.05,.06,GOLD);const cl=label('Laundry chute',1.2,.22,A,'#fff',.14);cl.position.set(-3.3,1.85,-9.9);g.add(cl);
  item(f,-3.3,.3,-9.85,1.1,1.6,.4,()=>dirty()?`Drop ${dirty()} dirty thing${dirty()>1?'s':''} down the chute`:'Laundry chute. Leads to the basket downstairs',()=>dirty()&&dumpDirty(1));
  if(f)vendG(f+1);
  for(const r of rs){const q=S.rooms[r.i],x=r.X(1.4);r.door=door(f,'x',r.b,x,1.05,{col:q.open?A2:'#8b6a48',dir:-r.d,lock:()=>!q.open||(q.st==='occ'&&!r.inside&&!(q.req&&(q.req.k==='loo'||q.req.k==='tv')))});
    const zc=r.b-r.d*.12,ry=r.d>0?Math.PI:0;const n=label(r.n,.42,.22,'#0b1f4d','#fff',.15);n.position.set(x+.85,1.7,zc);n.rotation.y=ry;g.add(n);
    r.lamp=new T.Mesh(new T.BoxGeometry(.42,.07,.04),new T.MeshBasicMaterial());r.lamp.position.set(x+.85,1.52,zc);g.add(r.lamp);
    item(f,x,0,r.b,1.05,2.2,.34,()=>doorLabel(r),()=>doorUse(r),()=>!q.open||(q.st==='occ'&&!r.inside));
    if(!q.open){for(const [y,a] of[[.7,.2],[1.35,-.25]])G.add(BASE.box,x,y+.1,r.b-r.d*.12,1.3,.2,.04,WOOD,0,0,a);floorQ(g,r.x0,r.x0+5,Math.min(r.b,r.Z(6)),Math.max(r.b,r.Z(6)),'lino');}
    else furnish(r,G,gl);
    r.fx=new T.Group();g.add(r.fx);r.icon=null;roomFx(r);}
  g.add(G.mesh());g.add(gl.mesh(matGlass,0));}
/* everything in a guest room, in (u,v) coordinates */
function furnish(r,G,gl){const f=r.f,g=F[f].g,q=S.rooms[r.i],X=q.ex||{},bt=q.it.bed-1,vt=q.it.tv-1,dt=q.it.ward-1,[,A,W,A2]=THEMES[S.theme],B=(u,y,v,w,h,d,c)=>G.box(r.X(u),y,r.Z(v),w,h,d,c),Y=(u,y,v,rr,h,c,tp,n)=>G.cyl(r.X(u),y,r.Z(v),rr,h,c,tp,n),SO=(u0,u1,v0,v1,h)=>solid(f,r.X(u0),r.X(u1),r.Z(v0),r.Z(v1),h),I=(u,y,v,w,h,d,l,us,on)=>item(f,r.X(u),y,r.Z(v),w,h,d,l,us,on);
  const z0=Math.min(r.b,r.Z(6)),z1=Math.max(r.b,r.Z(6)),bz=[r.Z(0),r.Z(2.3)].sort((a,b)=>a-b);floorQ(g,r.x0,r.x0+5,z0,z1,(FLRS[q.flr]||FLRS[0])[1]);floorQ(g,r.X(3.2),r.X(5),bz[0],bz[1],X.marble?'white':'grey',.012);
  /* painted walls */
  const pc=(WALLS[q.wall]||WALLS[0])[1];if(pc){B(.1,.1,3,.012,WH-.1,5.8,pc);B(4.9,.1,4.15,.012,WH-.1,3.6,pc);B(.65,.1,5.9,1.1,WH-.1,.012,pc);B(4.35,.1,5.9,1.1,WH-.1,.012,pc);B(2.5,.1,5.9,2.6,.72,.012,pc);B(2.5,2.53,5.9,2.6,.47,.012,pc);}
  /* bathroom box with an open doorway */
  const wc=X.marble?'#ffffff':pc||W,mg=X.marble?GOLD:WHT;B(4.1,0,2.3,1.8,WH,.1,wc);SO(3.2,5,2.25,2.35,9);B(3.2,0,.35,.1,WH,.7,wc);SO(3.15,3.25,0,.7,9);B(3.2,0,2,.1,WH,.65,wc);SO(3.15,3.25,1.68,2.33,9);B(3.2,2.15,1.2,.1,WH-2.15,1,wc);
  Y(4.55,0,.55,.14,.38,WHT,1.3);Y(4.55,.38,.55,.21,.05,'#fff');B(4.55,.38,.22,.42,.42,.18,WHT);SO(4.3,4.8,.12,.8,.6);Y(3.75,0,.3,.08,.75,mg);Y(3.75,.72,.32,.2,.14,WHT,1.3);B(3.75,1.2,.12,.5,.6,.03,'#bfe0f2');SO(3.5,4,.1,.55,.85);if(X.marble){B(3.75,1.17,.13,.56,.04,.05,GOLD);B(3.75,1.8,.13,.56,.04,.05,GOLD);for(const v of[.9,1.7])B(4.88,.1,v,.02,2,.5,'#dfe5ec');Y(4.55,2.3,1.4,.16,.04,GOLD);Y(4.55,2.34,1.4,.02,.5,GOLD);}
  B(4.9,1.25,1.6,.04,.04,.8,X.marble?GOLD:'#cdd5dd');
  /* bed: head against the u=5 wall */
  const t=Math.max(0,bt),bw=t===0?1.1:t===1?1.4:1.7,bv=4.2,fr=['#5d6470',WOOD,'#5a3626',GOLD][t],ch=['#a08a6a',A,A2,'#ffffff'][t];r.bw=bw;r.bv=bv;
  if(bt>=0){B(3.95,.14,bv,1.98,.16,bw+.06,fr);for(const a of[3.05,4.85])for(const b of[-1,1])B(a,0,bv+b*(bw/2-.05),.07,.16,.07,fr);B(4.88,.1,bv,.08,t===0?.75:t===3?1.7:1.15,bw+.1+(t>1?.3:0),fr);if(t>1)B(4.82,.5,bv,.05,.6,bw,ch);B(3.95,.3,bv,1.9,.2,bw-.04,'#f1ede2');SO(2.95,5,bv-bw/2-.03,bv+bw/2+.03,.55);if(t===3)for(const a of[3,4.88])for(const b of[-1,1]){B(a,0,bv+b*(bw/2+.02),.07,2.3,.07,GOLD);if(a===3)B(3.95,2.3,bv+b*(bw/2+.02),2,.08,.08,GOLD);}}
  I(3.95,0,bv,2.1,.95,bw+.15,()=>['Strip the bed',C.sheet?'Make the bed':'Make the bed: bring a fresh sheet from storage','Beautifully made'][q0().bed],()=>bedUse(r),()=>q0().st==='dirty');
  I(4.88,.7,1.6,.28,.8,.9,()=>q0().tow?'Fresh towels':C.towel?'Hang fresh towels':'Needs fresh towels from storage',()=>towUse(r),()=>q0().st==='dirty');
  I(4.55,0,.5,.6,.95,.8,()=>'Unblock the toilet',()=>fixReq(r),()=>q0().req&&q0().req.k==='loo');
  function q0(){return S.rooms[r.i];}
  /* telly, desk, wardrobe */
  const tv=4.2;if(vt>=0){const tw=[.6,.9,1.3,1.9][vt];B(.13,vt?1:.98,tv,.06,tw*.58,tw,INK);B(.165,(vt?1:.98)+.03,tv,.01,tw*.58-.06,tw-.06,'#28508f');B(.3,.7,tv,.5,.05,1.5,fr);B(.3,0,tv-.7,.45,.7,.05,fr);B(.3,0,tv+.7,.45,.7,.05,fr);SO(.08,.58,tv-.78,tv+.78,.78);if(vt===3)for(const s of[-1,1])B(.3,.75,tv+s*.62,.2,.5,.2,INK);}I(.2,.6,tv,.5,1.3,1.6,()=>'Fix the TV',()=>fixReq(r),()=>q0().req&&q0().req.k==='tv');
  if(dt>=0){B(.4,0,2,.6,[1.8,2,2.3,2.4][dt],.95,['#8b6a48',WHT,'#e3e8ef','#5a3626'][dt]);B(.72,.1,2,.02,[1.6,1.8,2.1,2.2][dt],.02,INK);for(const s of[-.06,.06])B(.73,.9,2+s,.03,.2,.03,GOLD);if(dt===3)B(.73,.4,1.75,.01,1.6,.3,'#bfe0f2');SO(.08,.74,1.5,2.5,2);}
  if(!q.it.bed||!q.it.tv||!q.it.ward){for(let i=0;i<3;i++)B(1.5+i*.5,0,3.5+(i%2)*.5,.45,.4,.45,'#b98a55');I(2,0,3.7,1.8,1,1.3,()=>'Furnish this room',()=>openDecor(r.i)).ui=1;}
  /* extras */
  if(X.rug){G.box(r.X(2.1),.01,r.Z(4),1.4,.014,2,A);G.box(r.X(2.1),.012,r.Z(4),1.2,.016,1.8,A2);G.box(r.X(2.1),.014,r.Z(4),1.05,.018,1.65,A);}
  if(X.lamps)for(const b of[-1,1]){const v=bv+b*(bw/2+.34);B(4.68,0,v,.42,.5,.4,fr);Y(4.68,.5,v,.05,.22,GOLD);Y(4.68,.7,v,.15,.2,'#fff0c4',.7);SO(4.45,4.95,v-.2,v+.2,.7);}
  if(X.plant)plantG(G,r.X(.5),r.Z(5.5),.9,A);if(X.curt){for(const s of[-1.55,1.55])B(2.5+s,.3,5.84,.42,2.4,.08,A);B(2.5,2.62,5.84,3.7,.06,.06,GOLD);}
  if(X.art){B(4.87,1.95,bv,.03,.6,.9,GOLD);B(4.85,2,bv,.03,.5,.8,'#7fc8e8');B(4.84,2,bv,.03,.2,.8,'#5fae78');}if(X.tea){B(.32,.76,3.7,.3,.02,.3,WHT);Y(.3,.78,3.65,.05,.14,'#8b97a6');Y(.36,.78,3.78,.03,.06,A);}if(X.champ){Y(.32,.76,4.75,.09,.2,'#cdd5dd');Y(.32,.86,4.75,.035,.3,'#1f7a43');}if(X.games){B(.34,.76,4.2,.2,.06,.28,'#17181c');B(.46,.76,4.45,.1,.04,.14,'#fff');}
  if(X.safe){B(.4,0,2.75,.42,.42,.4,'#59616e');B(.62,.14,2.75,.02,.14,.14,GOLD);SO(.1,.64,2.52,2.98,.5);}if(X.fridge){B(.36,0,1.15,.52,.85,.5,'#22252c');B(.63,.4,.98,.02,.3,.03,'#cdd5dd');SO(.08,.64,.88,1.42,.9);}
  if(X.air){B(1.6,2.45,5.8,1,.3,.18,WHT);B(1.6,2.47,5.7,.9,.04,.02,'#8b97a6');}
  if(X.sofa){sofaG(G,r.X(1.9),r.Z(5.35),1.5,r.d>0?Math.PI:0,A);SO(1.15,2.65,4.95,5.75,.85);}
  if(X.chand){Y(2.5,2.5,3.7,.02,.5,GOLD);G.add(new T.TorusGeometry(.4,.03,6,18),r.X(2.5),2.4,r.Z(3.7),1,1,1,GOLD,1.57);for(let i=0;i<8;i++)G.sph(r.X(2.5)+Math.cos(i*.785)*.4,2.35,r.Z(3.7)+Math.sin(i*.785)*.4,.06,'#fff6d8');}else{Y(2.5,2.6,3.6,.01,.4,INK);Y(2.5,2.5,3.6,q.tier?.2:.05,q.tier?.16:.1,q.tier?A2:'#fff6d8',.5);}}
function decorate(i,k,v){const q=S.rooms[i];if(!q||!q.open)return;let c;if(Object.hasOwn(NEED,k)){v=clamp(v|0,1,4);if(v<=q.it[k])return;c=NEED[k][2][v-1];}else if(Object.hasOwn(EXTRA,k)){if(q.ex[k])return;c=EXTRA[k][1];}else if(k==='wall'){v=clamp(v|0,0,WALLS.length-1);if(v===q.wall)return;c=30;}else if(k==='flr'){v=clamp(v|0,0,FLRS.length-1);if(v===q.flr)return;c=60;}else return;if(!afford(c))return;spend(c);NEED[k]?q.it[k]=v:EXTRA[k]?q.ex[k]=1:q[k]=v;settle(i);sfx.cash();}
function settle(i){const q=S.rooms[i],o=q.tier;q.tier=tierOf(q);if(q.st==='empty'&&q.it.bed&&q.it.tv&&q.it.ward){q.st='dirty';q.bed=1;q.tow=0;say(`Room ${ROOM[i].n} is furnished. Make the bed, hang towels and it is ready.`,'good');}if(q.tier>o){big(`${ROOM[i].n} is now ${TIERS[q.tier][0]}!`);sfx.fanfare();}buildFloor(ROOM[i].f);if(net.on||P.f)showFloor();setIcon(ROOM[i]);save();}
/* what it takes to lift a whole room to level t */
function decPlan(q,t){const l=[];for(const k in NEED)if(q.it[k]<t+1)l.push([k,t+1,NEED[k][2][t]]);let n=EXN[t]-exCount(q);for(const k in EXTRA)if(n>0&&!q.ex[k]){l.push([k,1,EXTRA[k][1]]);n--;}return l;}
function decorAll(i,t){const q=S.rooms[i];if(!q||!q.open)return;t=clamp(t,0,3);const l=decPlan(q,t),c=l.reduce((a,x)=>a+x[2],0);if(!l.length||!afford(c))return;spend(c);for(const [k,v] of l)NEED[k]?q.it[k]=v:q.ex[k]=1;settle(i);}
/* the parts of a room that change: bedding, towels, rubbish, stains */
const LAMPC={empty:'#59616e',ready:'#5fdc86',dirty:'#ffb02e',occ:'#3f7fe0',shut:'#59616e'};
const STAINM=['#5b4a2c','#6b2f3f','#4a5a2a'].map(c=>{const t=texOf(mkCanvas(128,128,x=>{const r=rngOf(c.length+c.charCodeAt(2));x.fillStyle=c;for(let i=0;i<16;i++){x.globalAlpha=.5;x.beginPath();x.arc(64+(r()-.5)*62,64+(r()-.5)*62,8+r()*20,0,7);x.fill();}}));t.keep=1;return t;});
function roomFx(r){const q=S.rooms[r.i],g=r.fx;if(!g)return;[...g.children].forEach(kill);r.lamp.material.color.set(LAMPC[q.open?q.st:'shut']);if(!q.open||q.st==='empty')return;
  const G=new Geo(),[,A,,A2]=THEMES[S.theme],t=Math.max(0,q.it.bed-1),ch=['#a08a6a',A,A2,'#ffffff'][t],bw=r.bw,bv=r.bv,B=(u,y,v,w,h,d,c,ry=0)=>G.box(r.X(u),y,r.Z(v),w,h,d,c,ry);
  if(q.bed===2){B(3.95,.5,bv,1.92,.05,bw-.02,'#ffffff');B(3.6,.52,bv,1.25,.07,bw+.06,ch);B(4.25,.55,bv,.16,.05,bw+.06,'#fff');for(const s of bw>1.2?[-1,1]:[0])G.add(BASE.box,r.X(4.6),.62,r.Z(bv+s*bw*.24),.38,.13,bw>1.2?bw*.42:.6,'#fff',0,0,.2);if(t===3)B(3.2,.6,bv,.3,.02,bw+.08,GOLD);}
  else if(q.bed===0){for(let i=0;i<9;i++)G.sph(r.X(3.3+(i%3)*.45),.55,r.Z(bv-bw*.3+(i/3|0)*bw*.3),.26,i%2?'#e3dccb':ch,.45);G.add(BASE.box,r.X(4.5),.62,r.Z(bv+.2),.38,.13,.55,'#efe9da',.3,.6,.2);}
  if(q.tow)for(const s of[-.2,.2])B(4.86,.78,1.6+s,.05,.52,.3,['#d8d2c4','#a9cdea','#ffffff','#ffffff'][t]);else if(q.st==='dirty')G.sph(r.X(4.1),.08,r.Z(1.5),.24,'#a9bdd6',.35);
  G.p.length&&g.add(G.mesh(matV,0));
  q.junk.forEach(j=>{const m=junkG(j.k).mesh(matV,0);m.position.set(r.X(j.u),0,r.Z(j.v));m.rotation.y=j.u*5;g.add(m);});
  q.stains.forEach(s=>{const m=new T.Mesh(new T.PlaneGeometry(s.r*2.4,s.r*2.4),new T.MeshLambertMaterial({map:STAINM[s.c%3],transparent:true,opacity:.35+.65*s.hp,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.position.set(r.X(s.u),.03,r.Z(s.v));m.renderOrder=2;g.add(m);s.id=m.id;});}
function junkG(k){const g=new Geo();if(k===0){g.box(0,0,0,.4,.05,.4,'#e9e2d3');g.cyl(0,.05,0,.14,.01,'#c8402c');}else if(k===1){g.cyl(0,0,0,.05,.16,'#3f8fd6');g.rod(.14,.05,.1,.05,.16,'#d5303e',1.57,.4);}else if(k===2){g.rod(0,.04,0,.05,.26,'#1f7a43',1.57,.5);g.rod(.12,.04,.12,.02,.12,'#1f7a43',1.57,.5);}else if(k===3){g.sph(0,.05,0,.1,'#ffffff',.5);g.sph(.18,.05,.06,.09,'#17181c',.5);}else if(k===4){for(let i=0;i<9;i++)g.box(Math.cos(i*2.4)*.05*i,.01,Math.sin(i*2.4)*.05*i,.06,.01,.06,CONF[i%5],i);}else{g.sph(0,.07,0,.12,'#c8a064',.7);g.sph(.1,.06,.1,.07,'#ffd24a',.7);}return g;}

function buildFloor(f){const L=F[f];if(L.g)kill(L.g);L.g=new T.Group();L.g.position.y=f*FH;L.g.visible=f===P.f;L.sol=[];L.items=[];L.doors=[];L.vend={};L.washers=[];L.grid=null;scene.add(L.g);f?buildUpper(f):buildGround();drawPiles(f);drawInc(f);if(renderer)renderer.shadowMap.needsUpdate=true;}
const buildAll=()=>{for(let f=0;f<4;f++)buildFloor(f);buildShell();};
/* outside of the upper floors, seen from the street */
let shell,signM;
function buildShell(){if(shell)kill(shell);shell=new T.Group();const G=new Geo(),W2=new Geo(),[,A,W,A2]=THEMES[S.theme],n=Math.max(1,...S.rooms.map((r,i)=>r.open?ROOM[i].f:1));for(let f=1;f<=3;f++){const y=f*FH;if(f>n){continue;}G.box(0,y,-7,20.2,FH,14.2,W);G.box(0,y,-7,20.5,.22,14.5,A);for(const x of[-7.5,-2.5,2.5,7.5]){for(const z of[.12,-14.12]){G.box(x,y+.8,z,2.8,1.85,.1,'#ffffff');W2.box(x,y+.92,z+(z>0?.06:-.06),2.5,1.6,.02,'#ffffff');}G.box(x,y+.7,.25,2.9,.12,.35,A2);for(let i=0;i<6;i++)G.sph(x-1.2+i*.48,y+.9,.28,.14,i%2?'#ff6f8a':LEAF);}}
  const top=(n+1)*FH;G.box(0,top,-7,20.7,.5,14.7,A);G.box(0,top+.5,-7,20.9,.1,14.9,WHT);G.box(-6,top+.6,-9,2,1.6,2,'#aeb7c2');
  G.box(0,3.05,1.1,5.6,.22,2.2,A);G.box(0,3.27,1.1,5.7,.06,2.3,GOLD);for(const s of[-2.6,2.6])G.cyl(s,0,2,.09,3.05,GOLD);
  shell.add(G.mesh());shell.add(W2.mesh(matLit,0));const s=label(S.name,8.4,1.15,A,'#ffffff',.72);s.material.dispose();s.material=new T.MeshBasicMaterial({map:s.material.map});s.position.set(0,3.95,2.05);shell.add(s);signM=s.material;const b=new Geo();b.box(0,3.3,1.96,8.7,1.3,.12,GOLD);shell.add(b.mesh());scene.add(shell);}
/* the street */
let cloudM,lampM,car,van;const LIGHTS=[];
/* a car body from cross-sections along its length: [x, bottom, top, half width at the bottom, half width at the top] */
function hullG(S0){const p=[],V=S0.map(([x,b,t,w,v])=>[[x,b,-w],[x,b,w],[x,t,v],[x,t,-v]]),tri=(a,b,c)=>p.push(...a,...b,...c),qd=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d);};for(let i=0;i<V.length-1;i++)for(let k=0;k<4;k++)qd(V[i][k],V[i][(k+1)%4],V[i+1][(k+1)%4],V[i+1][k]);const a=V[0],z=V[V.length-1];qd(a[3],a[2],a[1],a[0]);qd(z[0],z[1],z[2],z[3]);for(let i=0;i<p.length;i+=9)for(let k=0;k<3;k++){const t=p[i+3+k];p[i+3+k]=p[i+6+k];p[i+6+k]=t;}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));let v=0;for(let i=0;i<p.length;i+=9){const [ax,ay,az,bx,by,bz,cx,cy,cz]=p.slice(i,i+9);v+=ax*(by*cz-bz*cy)-ay*(bx*cz-bz*cx)+az*(bx*cy-by*cx);}if(v<0){for(let i=0;i<p.length;i+=9)for(let k=0;k<3;k++){const t=p[i+3+k];p[i+3+k]=p[i+6+k];p[i+6+k]=t;}g.setAttribute('position',new T.Float32BufferAttribute(p,3));}g.setIndex([...Array(p.length/3).keys()]);g.computeVertexNormals();return g;}
function carG(kind){const g=new Geo(),c={taxi:'#ffc928',limo:'#1a1d26',van:'#39424f',coach:'#2458c9'}[kind],l={taxi:4.4,limo:7.2,van:4.8,coach:9.4}[kind],e=l/2,H=(s,c)=>g.add(hullG(s),0,0,0,1,1,1,c),gl='#263a58',cr='#cfd7e0';
  if(kind==='taxi'||kind==='limo'){const n=kind==='limo'?-e+.75:-e+.5,m=e-1.45;H([[-e,.42,.86,.82,.78],[-e+.12,.3,.98,.9,.82],[n+.4,.26,1.02,.93,.85],[m,.26,1.01,.93,.85],[e-.35,.3,.88,.9,.8],[e,.4,.72,.8,.72]],c);H([[n,.98,1.02,.8,.78],[n+.62,.98,1.5,.81,.66],[m-.75,.98,1.5,.81,.66],[m+.1,.98,1.02,.8,.76]],gl);H([[n+.52,1.48,1.51,.67,.62],[n+.75,1.48,1.57,.67,.6],[m-.9,1.48,1.57,.67,.6],[m-.68,1.48,1.51,.67,.62]],c);const N=kind==='limo'?5:3;for(let i=0;i<N;i++)for(const s of[-1,1])g.add(BASE.box,n+.72+i*(m-n-1.55)/(N-1),1.24,s*.74,.07,.52,.05,c,s*.28);for(const s of[-1,1]){g.box(0,.5,s*.925,l*.66,.035,.02,cr);for(let i=0;i<(N-1);i++)g.box(n+1.05+i*(m-n-1.55)/(N-1),.82,s*.895,.18,.03,.03,cr);g.box(m-.1,1.02,s*.96,.14,.13,.18,c);}g.box(e-.02,.47,0,.06,.2,.9,'#0e1016');for(let i=0;i<5;i++)g.box(e+.012,.47,-.36+i*.18,.02,.18,.03,cr);if(kind==='taxi'){g.box(-.2,1.57,0,.26,.2,.72,'#fff');g.box(-.2,1.6,0,.27,.12,.6,'#17181c');for(let i=0;i<9;i++)for(const s of[-1,1])g.box(-1.3+i*.3,.66+(i%2)*.09,s*.925,.15,.09,.015,INK);}else{g.box(e-.35,.9,0,.03,.12,.03,cr);for(const s of[-1,1]){g.cyl(e-.7,.88,s*.72,.012,.42,cr);g.box(e-.83,1.18,s*.72,.24,.14,.01,s>0?'#d5303e':GOLD);}}}
  else if(kind==='van'){H([[-e,.34,1.96,.9,.8],[-e+.1,.3,2.04,.93,.82],[e-1.75,.3,2.04,.93,.82],[e-.95,.3,1.2,.93,.85],[e-.1,.32,1.0,.9,.8],[e,.42,.85,.84,.76]],c);H([[e-1.73,1.18,1.9,.94,.835],[e-1.3,1.18,1.53,.94,.88],[e-1.05,1.18,1.24,.94,.885]],gl);g.add(BASE.box,e-1.34,1.62,0,.05,.95,1.5,gl,0,0,.76);for(const s of[-1,1])g.box(-.7,1.1,s*.9,.03,1.5,.05,'#2a313c');g.box(-e-.005,1.15,0,.03,1.5,.04,'#2a313c');}
  else{H([[-e,.4,2.6,.95,.88],[-e+.15,.3,2.72,1,.9],[e-.9,.3,2.72,1,.9],[e-.15,.3,2.0,1,.93],[e,.4,1.1,.94,.9]],c);H([[-e+.4,1.35,2.35,1.01,.945],[e-1.1,1.35,2.35,1.01,.945]],gl);g.add(BASE.box,e-.42,1.95,0,.05,1.25,1.7,gl,0,0,.5);for(let i=0;i<6;i++)for(const s of[-1,1])g.box(-e+1.3+i*1.3,1.85,s*.975,.08,1.05,.09,c);for(const s of[-1,1])g.box(0,.95,s*.99,l*.9,.14,.02,GOLD);g.box(-.4,2.75,0,3,.16,1.1,'#e3e8ef');}
  const wx=kind==='coach'?[-e*.6,e*.58]:[-e*.6,e*.62],wr=kind==='coach'?.45:.36;for(const x of wx)for(const s of[-1,1]){const z=s*.84;g.rod(x,wr,z,wr+.07,.2,'#0c0e13',1.57,0);g.rod(x,wr,z+s*.03,wr,.24,'#1d2027',1.57,0);g.rod(x,wr,z+s*.075,wr*.6,.18,cr,1.57,0);g.rod(x,wr,z+s*.085,wr*.2,.18,'#5d6470',1.57,0);}
  for(const s of[-1,1]){g.box(e-.06,.66,s*.6,.1,.13,.3,'#fff6d8');g.box(-e+.04,.72,s*.62,.1,.14,.28,'#d5303e');}g.box(e-.02,.32,0,.1,.12,1.6,'#2a2f3a');g.box(-e+.02,.34,0,.1,.12,1.6,'#2a2f3a');g.box(-e-.02,.55,0,.03,.14,.46,'#fff');return g.mesh();}
function initWorld(){scene.background=new T.Color('#a9dcf7');scene.fog=new T.Fog('#c5e7f8',70,240);hemi=new T.HemisphereLight('#f4faff','#b7b49a',1.9);scene.add(hemi);sun=new T.DirectionalLight('#fff1d6',2.2);sun.position.set(-12,24,20);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:80});sun.shadow.normalBias=.05;sun.target.position.set(0,2,-4);scene.add(sun,sun.target);
  for(let i=0;i<5;i++){const l=new T.PointLight('#ffdfae',7,11,1.1);scene.add(l);LIGHTS.push(l);}
  vScene.add(new T.HemisphereLight('#ffffff','#a7a7b7',2.4));const v=new T.DirectionalLight('#fff',1.6);v.position.set(-1,2,1);vScene.add(v);
  const g=new Geo(),r=rngOf(77),lg=new Geo();lg.sph(0,-9,0,.1,'#fff');
  for(let x=-20;x<20;x+=.45)if(x<1.8||x>6)g.box(x,.1,-20,.4,1.9,.06,Math.round(x*2)%2?'#a57f56':'#9c764f');for(const x of[-15,15.5])if(x<0)g.box(x,0,-17,.1,2,6,'#a57f56');
  const m=g.mesh();m.receiveShadow=false;scene.add(m);lampM=new T.MeshBasicMaterial({color:'#dfe5ec'});scene.add(lg.mesh(lampM,0));
  const cl=new Geo();for(let i=0;i<13;i++){const x=r(-90,90),y=r(30,46),z=r(-100,-40);for(let k=0;k<5;k++)cl.sph(x+k*3.4-7,y+r(-1,1),z+r(-2,2),r(2.4,4.4),'#ffffff',.6);}cloudM=new T.MeshBasicMaterial({color:'#fff',fog:false});cloudM.vertexColors=false;scene.add(cl.mesh(cloudM,0));
  const W=scene;floorQ(W,-420,460,-190,230,'grass',-.03);floorQ(W,-90,90,0,4.6,'slab',-.005);floorQ(W,-90,90,13.4,17.6,'slab',0);floorQ(W,-16,30,-20,-14,'tarmac',-.004);
  car={o:null,x:-60};van=carG('van');van.position.set(17.5,0,-17.4);van.visible=false;scene.add(van);}
const LPOS=[[[-2.5,2,-3],[3.6,2,-4.4],[10.5,2,-4],[10.5,2,-11],[-10.5,2,-7]]];
function daylight(){const t=S.t,n=clamp(t<19?0:(t-19)/2.2,0,1),d=clamp((t-17)/2.5,0,1)*(1-n);const mix=(a,b,c)=>_c.set(a).lerp(new T.Color(b),d).lerp(new T.Color(c),n);scene.background.copy(mix('#a9dcf7','#ffc08a','#0d1a3d'));scene.fog.color.copy(mix('#c5e7f8','#ffd3ab','#142350'));sun.intensity=lerp(2.2,.12,n)*(1-d*.3);sun.color.copy(mix('#fff1d6','#ffb070','#8fa6e8'));cloudM.color.copy(mix('#ffffff','#ffe0c4','#27365f'));matLit.color.copy(mix('#7d95ad','#ffcf8a','#ffe08a'));for(const m of WINL)m.emissiveIntensity=.25*d+.95*n;lampM.color.copy(mix('#dfe5ec','#fff0c4','#fff0c4'));wxSky();madSky();
  const cas=playing&&inCas(),inside=cas||playing&&(P.f>0||(P.z<0&&P.z>-14&&Math.abs(P.x)<14));hemi.intensity=inside?lerp(1.65,1.15,n):lerp(1.9,.75,n);for(const l of LIGHTS)l.intensity=lerp(3,4.5,n);
  const R=playing&&P.f?[[P.x,2.5,P.z],[-6,2.6,-7],[0,2.6,-7.5],[6,2.6,-7],[0,2.6,-9]]:cas?[[24,3,-5.8],[31,3,-5.8],[27.4,3,-10.5],[19.8,2.6,-7],[27.4,3,-3]]:LPOS[0];if(playing&&P.f)LIGHTS[0].intensity*=.3;LIGHTS.forEach((l,i)=>l.position.set(R[i][0],R[i][1]+P.f*FH,R[i][2]));}
