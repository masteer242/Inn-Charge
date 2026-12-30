/* ================= Graphics levels. 0 Low: the simple renderer. 1 Medium: real materials, reflections, soft shadows, bloom. 2 High: also clearcoat, bumps, more lamps, moving shadows =================
   Every surface is still one merged mesh. Each corner carries a material number, and one shader turns that into wood, marble, brass or cloth,
   so there are no picture files to download. */
let GQ=0;const M={paint:0,wood:1,metal:2,marble:3,cloth:4,skin:5,hair:6,leather:7,gloss:8,wall:9,leaf:10,glass:11,steel:12};
const MATC={};for(const [k,l] of Object.entries({wood:[WOOD,'#5a3626','#84543a','#8b6a48','#a57f56','#9c764f','#b98a55','#7a3b2b','#c9a26b','#7a5a2a'],metal:[GOLD,'#ffcf3f'],steel:['#cdd5dd','#8b97a6','#aeb7c2','#c1cad5','#5d6470'],gloss:[WHT,INK,'#17181c'],leaf:[LEAF,'#46b263','#5fbf4a']}))for(const c of l)MATC[c]=M[k];
/* a tint of wood is still wood */
const tint=(c,k)=>{const r=tint0(c,k);if(MATC[c]!==undefined&&MATC[r]===undefined)MATC[r]=MATC[c];return r;};
/* one small repeating picture made at the start: clouds, wood grain, weave and marble veins in its four channels */
let noiseT=null;function noiseTex(){if(noiseT)return noiseT;const N=256,d=new Uint8Array(N*N*4),r=rngOf(31),lat=n=>{const a=new Float32Array(n*n);for(let i=0;i<n*n;i++)a[i]=r();return a;},L={};for(const n of[4,8,16,32,64,128])L[n]=lat(n);
  const v=(n,x,y,w=n)=>{x=(x%N+N)%N/N*n;y=(y%N+N)%N/N*w;const i=x|0,j=y|0,a=x-i,b=y-j,s=a*a*(3-2*a),t=b*b*(3-2*b),q=L[n],g=(p,o)=>q[(o%w)%n*n+p%n];return (g(i,j)*(1-s)+g(i+1,j)*s)*(1-t)+(g(i,j+1)*(1-s)+g(i+1,j+1)*s)*t;};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const f=v(8,x,y)*.5+v(16,x,y)*.27+v(32,x,y)*.15+v(64,x,y)*.08,o=(y*N+x)*4,wy=y+v(4,x,y)*26,g=.5+.5*Math.sin(wy/N*Math.PI*2*11+v(8,x,y)*3),st=v(128,x/8,y*2)*.55+v(64,x/4,y)*.45,wv=(Math.sin(x/N*Math.PI*64)*.5+.5)*(((y/8|0)%2)?.55:1)*.5+(Math.sin(y/N*Math.PI*64)*.5+.5)*(((x/8|0)%2)?1:.55)*.5,ve=1-Math.abs(Math.sin((x+y*.6*0+v(8,x,y)*150+v(32,x,y)*34)/N*Math.PI*2))**.32,ve2=1-Math.abs(Math.sin((y+v(16,x,y)*90)/N*Math.PI*4))**.22;
    d[o]=f*255;d[o+1]=clamp(g*.38+st*.62,0,1)*255;d[o+2]=clamp(wv,0,1)*255;d[o+3]=clamp(Math.max(ve,ve2*.6),0,1)*255;}
  noiseT=new T.DataTexture(d,N,N,T.RGBAFormat);noiseT.wrapS=noiseT.wrapT=T.RepeatWrapping;noiseT.magFilter=T.LinearFilter;noiseT.minFilter=T.LinearMipmapLinearFilter;noiseT.generateMipmaps=true;noiseT.anisotropy=4;noiseT.needsUpdate=true;return noiseT;}
const FRAGM=`
int mi=int(vMi+.5);vec3 gN=abs(vON);vec2 gUv=gN.y>.62?vOP.xz:(gN.x>gN.z?vOP.zy:vOP.xy);
float gR=.58,gM=0.,gC=0.,gA=0.;vec4 gK=vec4(1.,0.,0.,0.);vec2 gS=vec2(1.);vec4 gT=texture2D(uN,gUv*1.3);vec3 dc=diffuseColor.rgb;
if(mi==0){dc*=.975+.05*gT.r;}
else if(mi==1){gS=vec2(.42,.85);vec4 t=texture2D(uN,gUv*gS);dc*=mix(vec3(.62,.56,.52),vec3(1.16,1.14,1.1),t.g);gR=.34+.16*gT.r;gC=.7;gK=vec4(0.,1.,0.,0.);gA=.0022;}
else if(mi==2){gM=.82;dc=min(dc*1.22,1.);gR=.2+.16*gT.r;}
else if(mi==3){vec4 t=texture2D(uN,gUv*.55);dc*=mix(vec3(1.),vec3(.5,.53,.6),t.a*.75);dc*=.95+.07*gT.r;gR=.11;gC=1.;}
else if(mi==4){gS=vec2(8.5);vec4 t=texture2D(uN,gUv*gS);dc*=.88+.2*t.b;gR=.95;gK=vec4(0.,0.,1.,0.);gA=.0006;}
else if(mi==5){dc*=.96+.07*gT.r;gR=.5;}
else if(mi==6){vec4 t=texture2D(uN,gUv.yx*vec2(1.3,6.));dc*=.72+.5*t.g;gR=.42;gK=vec4(0.,1.,0.,0.);gS=vec2(6.,1.3);gA=.001;}
else if(mi==7){gR=.36+.14*gT.r;gC=.4;gS=vec2(5.);gA=.0014;}
else if(mi==8){gR=.3+.06*gT.r;gC=.9;}
else if(mi==9){vec4 t=texture2D(uN,gUv*.9);dc*=.965+.06*t.r;gR=.92;gS=vec2(3.);gA=.0011;dc*=mix(.8,1.,smoothstep(0.,.5,vOP.y))*mix(.78,1.,smoothstep(0.,.5,3.-vOP.y));}
else if(mi==10){vec4 t=texture2D(uN,gUv*3.);dc*=.74+.5*t.r;gR=.46;}
else if(mi==11){gR=.07;gC=1.;}
else{gM=.75;gR=.36+.14*gT.r;}
diffuseColor.rgb=dc;`;
const BUMPM=`
if(gA>0.){vec2 gu=gUv*gS;float h0=dot(texture2D(uN,gu),gK),hx=dot(texture2D(uN,gu+dFdx(gu)),gK),hy=dot(texture2D(uN,gu+dFdy(gu)),gK);vec2 dH=vec2(hx-h0,hy-h0)*gA*clamp(6./length(vViewPosition),0.,1.);vec3 sp=-vViewPosition,vx=dFdx(sp),vy=dFdy(sp),r1=cross(vy,normal),r2=cross(normal,vx);float fd=dot(vx,r1)*faceDirection;normal=normalize(abs(fd)*normal-sign(fd)*(dH.x*r1+dH.y*r2));}`;
const LOWM=new Map(),HIM=new Map();function pair(lo,hi){LOWM.set(hi,lo);HIM.set(lo,hi);shared.add(lo);shared.add(hi);return lo;}
function dress(m){m.onBeforeCompile=s=>{s.uniforms.uN={value:noiseTex()};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aM;varying float vMi;varying vec3 vOP;varying vec3 vON;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMi=aM;vOP=position;vON=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uN;varying float vMi;varying vec3 vOP;varying vec3 vON;').replace('#include <color_fragment>','#include <color_fragment>\n'+FRAGM).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n#ifdef HQ\n'+BUMPM+'\n#endif').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat=gC;\n#endif');};m.customProgramCacheKey=()=>'inn'+(m.defines.HQ?1:0);return m;}
/* the floor patterns: polish and joints per kind. [roughness, clearcoat, bump] */
const PHYS={lobby:[.13,1,.6],white:[.16,1,.7],lino:[.42,.25,.5],oak:[.34,.75,1.1],walnut:[.32,.8,1.1],grey:[.5,.1,.9],carpet:[1,0,2.4],grass:[1,0,3],tarmac:[.92,0,1.4],slab:[.8,0,1.6]};
const HIL=[];let MV=null,GG=null;
function patPair(k,t){const lo=PATM[k],[r,c,b]=PHYS[k]||[.7,0,1],h=new T.MeshPhysicalMaterial({map:t,roughness:r,metalness:0,bumpMap:t,bumpScale:b});h.size=lo.size;h.cc=c;h.bs=b;pair(lo,h);HIL.push(h);}
function gfxMats(){if(MV)return;const h=dress(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.6,clearcoatRoughness:.07}));h.defines.HQ='';h.cc=1;MV=h;HIL.push(h);pair(matV,h);GG=new T.MeshPhysicalMaterial({color:'#dff0f8',transparent:true,opacity:.16,roughness:.04,metalness:0,depthWrite:false,side:T.DoubleSide});pair(matGlass,GG);HIL.push(GG);}

/* ---------- Light from the room itself ---------- */
let envI=null,envO=null;function envs(){if(envI)return;const pg=new T.PMREMGenerator(renderer),mk=l=>{const s=new T.Scene();for(const [x,y,z,w,h,d,c,k,side] of l){const m=new T.Mesh(BASE.box,new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:side?T.BackSide:T.FrontSide}));m.position.set(x,y,z);m.scale.set(w,h,d);s.add(m);}const t=pg.fromScene(s,.025,.1,100).texture;s.traverse(o=>o.material&&o.material.dispose());return t;};
  /* a lobby: cream walls, warm lamps overhead, daylight from one side */
  envI=mk([[0,1.2,0,16,5,12,'#d9cfc0',.62,1],[0,-1.25,0,15.8,.1,11.8,'#8a7f74',.42],[-4,3.4,-2,1.3,.1,1.3,'#ffdca8',15],[3,3.4,1.5,1.3,.1,1.3,'#ffdca8',15],[6,3.4,-3.5,1,.1,1,'#ffdca8',9],[-1,3.4,4,1,.1,1,'#ffdca8',9],[-3.5,1.3,5.9,4.2,2.2,.1,'#dcefff',3.4],[3.5,1.3,5.9,4.2,2.2,.1,'#dcefff',3.4],[0,.3,-5.9,15,1,.1,'#24386f',.6],[-7.9,.3,0,.1,1,11,'#24386f',.6]]);
  envO=mk([[0,20,0,90,70,90,'#a9d6f2',.95,1],[0,-9,0,89,12,89,'#8f9a86',.42],[0,53,0,60,2,60,'#6fb4e8',1.15],[-20,30,34,7,7,7,'#fff0cf',26],[0,2,44,80,9,1,'#dfeaf2',1.05],[0,2,-44,80,9,1,'#cfdde8',1],[40,0,0,1,14,60,'#7c8794',.5],[-40,0,0,1,14,60,'#7c8794',.5]]);pg.dispose();}

/* ---------- Bloom and a softer white point ---------- */
const PO={ok:0,rt:null,a:null,b:null,c:null,d:null};
function postInit(){if(PO.m)return PO.ok;const e=renderer.extensions;PO.ok=renderer.capabilities.isWebGL2&&(e.has('EXT_color_buffer_float')||e.has('EXT_color_buffer_half_float'))?1:0;const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',sm=(f,un)=>new T.ShaderMaterial({uniforms:un,vertexShader:vs,fragmentShader:f,depthTest:false,depthWrite:false,toneMapped:false});
  PO.pre=sm('uniform sampler2D t;uniform vec2 p;varying vec2 u;vec3 g(vec2 o){return clamp(texture2D(t,u+o*p).rgb,0.,12.);}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.02,1.75,l),1.);}',{t:{value:null},p:{value:new T.Vector2()}});
  PO.blur=sm('uniform sampler2D t;uniform vec2 p;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.385).rgb+texture2D(t,u-p*1.385).rgb)*.316;c+=(texture2D(t,u+p*3.231).rgb+texture2D(t,u-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},p:{value:new T.Vector2()}});
  PO.out=sm(`uniform sampler2D t,b1,b2;uniform float k,vg;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=max(texture2D(t,u).rgb,0.)+(texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.75)*k;vec2 q=u-.5;c*=1.-vg*dot(q,q);
/* whites roll off gently and colours keep their hue */
float m=max(c.r,max(c.g,c.b));const float s=.74;if(m>s){float d=1.-s,n=1.-d*d/(m+d-s);c*=n/m;float g=1.-1./(.15*(m-n)+1.);c=mix(c,vec3(n),g);}
c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},k:{value:.5},vg:{value:.16}});
  PO.s=new T.Scene();PO.m=new T.Mesh(new T.PlaneGeometry(2,2),PO.out);PO.m.frustumCulled=false;PO.s.add(PO.m);PO.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);return PO.ok;}
function postSize(){for(const k of['rt','a','b','c','d'])if(PO[k]){PO[k].dispose();PO[k]=null;}if(!GQ||!PO.ok)return;const v=renderer.getDrawingBufferSize(new T.Vector2()),R=(w,h,o={})=>new T.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),{type:T.HalfFloatType,depthBuffer:false,...o});PO.rt=R(v.x,v.y,{depthBuffer:true,samples:4});PO.a=R(v.x/4,v.y/4);PO.b=R(v.x/4,v.y/4);PO.c=R(v.x/10,v.y/10);PO.d=R(v.x/10,v.y/10);}
const pass=(m,to)=>{PO.m.material=m;renderer.setRenderTarget(to);renderer.render(PO.s,PO.cam);};
const gfxPre=()=>{if(GQ&&PO.ok&&PO.rt)renderer.setRenderTarget(PO.rt);};
function gfxPost(){if(!GQ||!PO.ok||!PO.rt)return;const ac=renderer.autoClear,sh=renderer.shadowMap.needsUpdate;renderer.autoClear=false;const {pre,blur,out,a,b,c,d,rt}=PO;pre.uniforms.t.value=rt.texture;pre.uniforms.p.value.set(1.2/rt.width,1.2/rt.height);pass(pre,a);const bl=(x,y)=>{blur.uniforms.t.value=x.texture;blur.uniforms.p.value.set(1/x.width,0);pass(blur,y);blur.uniforms.t.value=y.texture;blur.uniforms.p.value.set(0,1/x.height);pass(blur,x);};bl(a,b);blur.uniforms.t.value=a.texture;blur.uniforms.p.value.set(1/a.width,0);pass(blur,c);bl(c,d);bl(c,d);out.uniforms.t.value=rt.texture;out.uniforms.b1.value=a.texture;out.uniforms.b2.value=c.texture;pass(out,null);renderer.autoClear=ac;renderer.shadowMap.needsUpdate=sh;}

/* ---------- Choosing and switching ---------- */
const GN=['Low','Medium','High'];let gpuG=null;
function gfxGuess(){if(gpuG!==null)return gpuG;let n='';try{const g=renderer.getContext(),x=g.getExtension('WEBGL_debug_renderer_info');n=String(g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER));}catch(e){}const phone=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad|CrOS/.test(navigator.userAgent);return gpuG=phone||/SwiftShader|llvmpipe|Basic Render|Mali|Adreno|PowerVR|HD Graphics/i.test(n)?0:/NVIDIA|GeForce|RTX|Radeon (RX|Pro)|Arc|Apple M\d/i.test(n)?2:1;}
const gfxWant=()=>ME.gfx>=1&&ME.gfx<=3?ME.gfx-1:Math.min(gfxGuess(),ME.gfxA===undefined?2:ME.gfxA);
function setGfx(q){q=clamp(q|0,0,2);if(q){gfxMats();envs();if(!postInit()&&q===2)q=2;}GQ=q;const map=q?HIM:LOWM;matV=q?MV:LOWM.get(MV)||matV;matGlass=q?GG:LOWM.get(GG)||matGlass;for(const k in PATM){const m=map.get(PATM[k]);if(m){m.side=PATM[k].side;PATM[k]=m;}}
  const sw=o=>{const m=o.material;if(m&&map.has(m))o.material=map.get(m);if(o.userData.pc)o.castShadow=q===2;};scene.traverse(sw);vScene.traverse(sw);for(const f of F)if(f.g&&!f.g.parent)f.g.traverse(sw);
  for(const m of HIL){m.clearcoat=q===2?m.cc||0:0;if(m.bs!==undefined)m.bumpScale=m.bs;if(m===MV){if(q===2)m.defines.HQ='';else delete m.defines.HQ;}m.needsUpdate=true;}
  sun.shadow.mapSize.set(q?2048:1024,q?2048:1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}renderer.shadowMap.type=q?T.PCFShadowMap:T.PCFSoftShadowMap;sun.shadow.radius=q===2?3.2:2.4;sun.shadow.bias=q?-.0004:0;
  LIGHTS.forEach((l,i)=>{l.visible=i<(q===2?8:q?6:5);l.color.set('#ffdfae');l.distance=11;});if(!q){scene.environment=vScene.environment=null;matGlow.color.set('#ffffff');for(const k in pics)delete pics[k];}else vScene.environment=envI;
  scene.traverse(o=>{const m=o.material;if(m&&m.isMeshLambertMaterial)m.needsUpdate=true;});renderer.shadowMap.needsUpdate=true;size();if(typeof dayT!=='undefined')dayT=0;}
/* a slow computer steps down by itself, but only when the player has not chosen a level */
function gfxSlow(){if(ME.gfx||!GQ)return false;ME.gfxA=GQ-1;saveMe();setGfx(GQ-1);say(`Graphics are now on ${GN[GQ]} to keep things smooth. You can change that under Controls on the tablet.`);return true;}

/* ---------- Lamps: the nearest warm light sources get the real lights ---------- */
const GLOW={v:['#ff8a6a',1.5,4.2],l:['#ffd9a0',3.4,9],b:['#ffc27a',1.7,3.6],w:['#bfe4ff',1.6,4.5]};
function lampSpots(){const o=[],f=P.f,add=(x,y,z,k,m=1)=>o.push([x,y,z,k,m]);if(!playing||(!f&&(P.z>0||P.z<-14||Math.abs(P.x)>14))){for(const p of LPOS[0])add(...p,'l');add(-4.5,2.4,2.6,'b',1.5);add(4.5,2.4,2.6,'b',1.5);return o;}
  if(!f){for(const p of LPOS[0])add(...p,'l');add(-10.5,2.2,-10.5,'l');add(-1.5,2.2,-11,'l');add(8.4,2.1,-1.6,'l',.7);[0,1].forEach(i=>S.vend[i]>=0&&add(6.0,1.15,VENDP[i][1],'v'));}
  else{const r=ROOM.find(r=>r.f===f&&P.x>r.x0&&P.x<r.x0+5&&(P.z-r.b)*r.d>0&&(P.z-r.b)*r.d<6);if(r){add(r.X(2.3),2.35,r.Z(3.4),'l',.75);if(S.rooms[r.i].ex&&S.rooms[r.i].ex.lamps)for(const b of[-1,1])add(r.X(4.5),1.02,r.Z(r.bv+b*(r.bw/2+.34)),'b',1.25);add(r.X(4.2),2.2,r.Z(1.2),'w',.7);}else{for(const x of[-7.5,-2.5,2.5,7.5])add(x,2.55,-7,'l',.8);add(0,2.4,-9,'l',.6);if(S.vend[f+1]>=0)add(3.3,1.15,-9.0,'v');}}
  return o.sort((a,b)=>Math.hypot(a[0]-P.x,a[2]-P.z)-Math.hypot(b[0]-P.x,b[2]-P.z));}
function gfxLight(inside,cas,n){if(!GQ)return;const moon=onMoon(),bright=PO.ok?1:0;scene.environment=moon?null:inside?envI:envO;const e=inside?lerp(.62,.5,n):lerp(.6,.1,n);for(const m of HIL)m.envMapIntensity=e*(WX.a&&!inside?1-WX.a*.35:1);GG.envMapIntensity=e*1.6;hemi.intensity*=inside?.62:.68;
  matGlow.color.setScalar(bright?1.15+.75*n:1);lampM.color.multiplyScalar(1+1.4*n*bright);matLit.color.multiplyScalar(1+.45*n*bright);for(const m of WINL)m.emissiveIntensity*=1+.7*bright;if(PO.out){PO.out.uniforms.k.value=.42+.2*n;}
  if(cas)return;const l=lampSpots();LIGHTS.forEach((q,i)=>{const s=l[i];if(!s||!q.visible){q.intensity=0;return;}const g=GLOW[s[3]];q.color.set(g[0]);q.distance=g[2];q.intensity=g[1]*s[4]*(1+.35*n)*(s[3]==='v'?1+.06*Math.sin(clock*9):1)*(inside?1:.55+n);q.position.set(s[0],s[1]+P.f*FH,s[2]);});}
