import * as THREE from 'three';
import {OrbitControls} from './lib/OrbitControls.js';
import {GLTFLoader} from './lib/GLTFLoader.js';
import {MeshoptDecoder} from './lib/meshopt_decoder.module.js';
const $=i=>document.getElementById(i), css=s=>[...document.querySelectorAll(s)];
const BUILD=window.LS8_BUILD=(await fetch('build.json').then(r=>r.json()).catch(()=>null));
let store={};try{store=JSON.parse(sessionStorage.ls8||'{}')}catch(e){}
const save=()=>{try{sessionStorage.ls8=JSON.stringify(store)}catch(e){}};

/* ---------- words ---------- */
const T={ar:{title:'النموذج التفاعلي ثلاثي الأبعاد',loading:'جارٍ تحميل النموذج',parts:'أجزاء السيارة',search:'ابحث عن جزء',explode:'تفكيك السيارة',views:'زاوية العرض',motion:'الحركة',layers:'الطبقات',paint:'لون الهيكل',trim:'لون المقصورة',reset:'إعادة كل شيء إلى مكانه',solo:'عرضه وحده',unsolo:'عرض الكل',hide:'إخفاء',back:'إعادته إلى مكانه',approx:'جزء تصوّري: شكله تقريبي وليس من بيانات المصنع.',real:'مبني من الصور الرسمية والمقاسات المعلنة.',drag:'اسحب الجزء بالمؤشر لتحريكه.',hint:'الأسهم للقيادة وSpace للفرملة',lang:'English'},
en:{title:'Interactive 3D model',loading:'Loading the model',parts:'Car parts',search:'Find a part',explode:'Explode the car',views:'View',motion:'Motion',layers:'Layers',paint:'Body colour',trim:'Cabin colour',reset:'Put everything back',solo:'Show it alone',unsolo:'Show all',hide:'Hide',back:'Put it back',approx:'Illustrative part: an approximation, not manufacturer data.',real:'Built from official photos and published dimensions.',drag:'Drag the part to move it.',hint:'Arrows drive, Space brakes',lang:'العربية'}};
const G={body:['الهيكل الخارجي','Exterior body'],glass:['الزجاج','Glass'],lights:['الإضاءة','Lights'],wheels:['العجلات والفرامل','Wheels and brakes'],cabin:['المقصورة','Cabin'],seats:['المقاعد','Seats'],chassis:['الشاسيه ونظام التعليق','Chassis and suspension'],power:['منظومة الطاقة','Powertrain'],frame:['هيكل الأمان','Safety cage']};
const I={moon:'M19 14.500A8 8 0 019.500 5a8 8 0 109.500 9.500z',sunny:'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5',quarter:'M3 15l2-5 5-3h6l4 5v3zM7 15a2 2 0 104 0M14 15a2 2 0 104 0',side:'M2 15v-3l4-1 3-4h7l4 4 2 1v3zM6 15a2 2 0 104 0M15 15a2 2 0 104 0',front:'M5 17V11l2-5h10l2 5v6zM5 12h14M7 15h2M15 15h2',hnd:'M3 9h18v5a2 2 0 01-2 2H5a2 2 0 01-2-2zM7 12.500h10M12 3v3M9.500 5L12 2.500 14.500 5',shade:'M3 5h18M5 5v9h14V5M5 14h14M12 14v5M10 17l2 2 2-2M5 8h14M5 11h14',chase:'M6 20v-8l2-3h8l2 3v8zM12 2v5M9.500 4.500L12 2l2.500 2.500',rear:'M5 17V9l2-3h10l2 3v8zM5 11h14M10 14h4',top:'M7 3h10v18H7zM9 8h6M9 16h6',drive:'M12 12m-8 0a8 8 0 1016 0a8 8 0 10-16 0M12 12m-2 0a2 2 0 104 0a2 2 0 10-4 0M4 12h6M14 12h6M12 14v6',back:'M8 4h7l1 9H8zM6 13h12v4H6zM7 17v3M17 17v3',cool:'M4 7h16v12H4zM4 11h16M9 14.500h6',ceil:'M3 5h18M8 5v3M16 5v3M5 8h14v10H5z',recline:'M8 4l3 9h7M6 17h13M11 13l-2 4M7 20h11',doors:'M5 21V5l9-2v18zM11 12v2M14 6h5v15',tail:'M4 20V10l5-7M9 3l11 4M4 14h9v6',hood:'M3 17v-4l6-1M9 12L19 5M9 12h12v5',steer:'M12 5v14M7 8l5-3 5 3M5 12a7 7 0 0014 0',spin:'M12 12m-8 0a8 8 0 1016 0a8 8 0 10-16 0M12 4v16M4 12h16M6.500 6.500l11 11M17.500 6.500l-11 11',lights:'M9 18h6M10 21h4M12 3a6 6 0 00-3 11v1h6v-1a6 6 0 00-3-11z',body:'M2 15v-3l4-1 3-4h7l4 4 2 1v3z',xray:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 12h8'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
let L=store.lang||'ar';

/* ---------- scene ---------- */
const QP=new URLSearchParams(location.search),STILL=QP.has('still');let dirty=true;const LOW=/Mobi|Android/i.test(navigator.userAgent)||new URLSearchParams(location.search).has('lo');
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.5),2)*(new URLSearchParams(location.search).has('lo')?.5:1));R.toneMapping=THREE.NoToneMapping;R.setClearColor(0,0);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(12,1,.05,160);
const C=new OrbitControls(cam,R.domElement);C.enableDamping=true;C.dampingFactor=.08;C.minDistance=.15;C.maxDistance=64;C.maxPolarAngle=Math.PI*.56;
/* two studios used for reflections: large feathered panels in a dark room, and the same panels in a pale one */
const envs={};
for(const mode of['dark','light']){const E=new THREE.Scene(),dk=mode==='dark',b=(w,h,x,y,z,c,i,fx,fy)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.ShaderMaterial({side:2,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(c).multiplyScalar(i)},f:{value:new THREE.Vector2(fx,fy)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 c;uniform vec2 f;void main(){vec2 d=min(u,1.-u)*2.;vec2 s=smoothstep(vec2(0.),f,d);gl_FragColor=vec4(c*s.x*s.y,1.);}'}));m.position.set(x,y,z);m.lookAt(0,.8,0);E.add(m)};
E.add(new THREE.Mesh(new THREE.SphereGeometry(30,48,32),new THREE.ShaderMaterial({side:1,depthWrite:false,uniforms:{g:{value:new THREE.Color(...(dk?[.055,.046,.04]:[.30,.275,.245]))},h:{value:new THREE.Color(...(dk?[.085,.075,.068]:[.40,.38,.355]))},t:{value:new THREE.Color(...(dk?[.018,.018,.02]:[.20,.20,.20]))}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 g,h,t;void main(){float y=p.y;gl_FragColor=vec4(y<0.?mix(h*.55,g,smoothstep(0.,-.5,y)):mix(h,t,smoothstep(0.,.6,y)),1.);}'})));
const k=dk?1:.85;b(17,5.2,0,8.5,0,'#fff6ec',9*k,.55,1);b(20,1.3,0,4.6,-9.5,'#fffaf4',15*k,.35,.8);b(20,1.3,0,4.6,9.5,'#fffaf4',15*k,.35,.8);b(22,1.5,0,2.4,-11,'#fff4e8',4.5*k,.3,1);b(22,1.5,0,2.4,11,'#fff4e8',4.5*k,.3,1);b(5,3.4,-14,3.6,2,'#f4f7ff',3.2*k,.9,.9);b(5,3.4,14,3.4,-2,'#ffd9b0',4.4*k,.9,.9);b(24,2.6,0,1.1,-15,'#ffeddc',1.1*k,.6,1);b(24,2.6,0,1.1,15,'#ffeddc',1.1*k,.6,1);
const g=new THREE.PMREMGenerator(R);envs[mode]=g.fromScene(E,.006,.1,60,{size:LOW?256:512}).texture;g.dispose()}
/* key light and its soft shadow */
const sun=new THREE.DirectionalLight('#fff1e0',2);sun.position.set(-2.5,8,-3.5);sun.castShadow=true;sun.shadow.mapSize.set(LOW?2048:4096,LOW?2048:4096);sun.shadow.bias=-.0003;sun.shadow.normalBias=.01;sun.shadow.radius=9;S.add(sun,sun.target);
const TL=new THREE.TextureLoader(),tex=(u,srgb)=>{const t=TL.load(u+'?v='+BUILD.v,()=>dirty=true);t.wrapS=t.wrapT=1000;t.anisotropy=R.capabilities.getMaxAnisotropy();t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;return t};
/* backdrop: one continuous sweep of wall and floor */
const DOME={lo:{value:new THREE.Color()},hi:{value:new THREE.Color()},gl:{value:new THREE.Color()},vd:{value:new THREE.Vector3(0,0,-1)}};
const dome=new THREE.Mesh(new THREE.SphereGeometry(100,48,32),new THREE.ShaderMaterial({side:1,depthWrite:false,depthTest:false,uniforms:DOME,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 lo,hi,gl,vd;void main(){vec3 d=normalize(p);float k=dot(normalize(d.xz),normalize(vd.xz));gl_FragColor=vec4(mix(lo,hi,smoothstep(-.20,.35,d.y))+gl*exp(-acos(clamp(k,-1.,1.))*acos(clamp(k,-1.,1.))*26.)*smoothstep(-.24,-.06,d.y),1.);}'}));dome.renderOrder=-20;dome.frustumCulled=false;S.add(dome);
/* mirror under the car, blurred like honed stone */
const mir=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,samples:0}),mcam=new THREE.PerspectiveCamera(),MM=new THREE.Matrix4();
const FU={tB:{value:tex('floor.webp')},kB:{value:1},tR:{value:mir.texture},mR:{value:MM},kR:{value:1},pool:{value:new THREE.Color()},edge:{value:new THREE.Color()},pos:{value:new THREE.Vector2()},yaw:{value:new THREE.Vector2(1,0)},kv:{value:0}};
const floor=new THREE.Mesh(new THREE.CircleGeometry(26,96),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:FU,vertexShader:'uniform mat4 mR;varying vec3 w;varying vec4 m;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;m=mR*q;gl_Position=projectionMatrix*viewMatrix*q;}',
fragmentShader:`uniform sampler2D tB,tR;uniform vec3 pool,edge;uniform float kB,kR,kv;uniform vec2 pos,yaw;varying vec3 w;varying vec4 m;void main(){vec2 p=w.xz-vec2(1.55,0.);float r=length(p*vec2(.86,1.));vec3 c=mix(edge,pool,exp(-r*r/17.));
vec2 b=vec2(p.x/9.6+.5,.5-p.y/6.4);vec2 e=smoothstep(vec2(0.),vec2(.08),b)*smoothstep(vec2(0.),vec2(.08),1.-b);float sh=mix(1.,texture2D(tB,clamp(b,0.,1.)).r,kB*e.x*e.y);c*=mix(.04,1.,pow(sh,1.25));
/* guide lines set in the floor: still while the car is parked, running past while it drives */
vec2 g=vec2(w.x-1.53,w.z);g=vec2(g.x*yaw.x+g.y*yaw.y,-g.x*yaw.y+g.y*yaw.x)+pos;float fx=fwidth(w.x)+fwidth(w.z),bx=.012+kv*.11*abs(yaw.x),bz=kv*.05*abs(yaw.y);
{float z=abs(mod(g.y,3.24)-1.62);float l=smoothstep(.014+fx*.7+bz,.006,z);float s=mod(g.x+1.53,2.4)-1.2;l*=smoothstep(.62+bx+fx,.62-bx-fx,abs(s));c+=pool*l*(.35+.9*kv)*exp(-r*r/40.);}
vec3 v=normalize(cameraPosition-w);vec2 s=m.xy/m.w;vec4 q=vec4(0.);float L=2.2;for(int i=0;i<8;i++){float a=float(i)*.785;q+=textureLod(tR,s+vec2(cos(a),sin(a)*1.6)*.0045*(i%2==0?1.:.5),L);}q/=8.;float F=.05+.6*pow(1.-max(v.y,0.),4.);c=mix(c,q.rgb,clamp(q.a*F*kR*1.5,0.,1.));
gl_FragColor=vec4(c,1.-smoothstep(7.,20.,r));}`}));floor.rotation.x=-Math.PI/2;floor.position.set(1.55,-.004,0);floor.renderOrder=-10;
const fs=new THREE.Mesh(new THREE.PlaneGeometry(16,12),new THREE.ShadowMaterial({opacity:.16,depthWrite:false}));fs.rotation.x=-Math.PI/2;fs.position.set(1.55,-.002,0);fs.receiveShadow=true;fs.renderOrder=-9;floor.sh=fs;S.add(floor,fs);
const fp=new THREE.Vector3(),fn=new THREE.Vector3(0,1,0),fw=new THREE.Vector3();
function mirror(){if(!floor.visible||cam.position.y<floor.position.y)return;const y=floor.position.y;mcam.position.copy(cam.position);mcam.position.y=2*y-cam.position.y;cam.getWorldDirection(fw);fw.y=-fw.y;mcam.up.set(0,1,0).applyQuaternion(cam.quaternion);mcam.up.y=-mcam.up.y;mcam.up.negate();mcam.lookAt(fp.copy(mcam.position).add(fw));mcam.projectionMatrix.copy(cam.projectionMatrix);mcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse);mcam.updateMatrixWorld();mcam.matrixWorldInverse.copy(mcam.matrixWorld).invert();
 MM.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);const h=[];for(const p of parts)if(p.h.visible&&['cabin','seats','chassis','power','frame'].includes(p.m.g)&&!p.acts.some(a=>a.k==='spin')&&exN<.02){p.h.visible=false;h.push(p)}
 dome.visible=floor.visible=fs.visible=false;const au=R.shadowMap.autoUpdate;R.setRenderTarget(mir);R.clear();R.render(S,mcam);R.shadowMap.autoUpdate=false;R.setRenderTarget(null);dome.visible=floor.visible=fs.visible=true;h.forEach(p=>p.h.visible=true);return au}
/* the frame is lit in full range, then finished like film: glow around lamps, soft highlight roll-off, slight vignette, fine grain against banding */
const HD=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
const FIN={t:{value:HD.texture},px:{value:new THREE.Vector2()},ex:{value:1},bl:{value:1}};const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);qs.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:FIN,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float ex,bl;
vec3 hot(vec2 p,float l){vec3 c=textureLod(t,p,l).rgb;return max(c-1.15,0.);}
vec3 film(vec3 x){x*=ex;mat3 I=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);mat3 O=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
x=I*max(x,1e-10);x=clamp((log2(x)+12.47393)/(4.026069+12.47393),0.,1.);vec3 a=x*x,b=a*a;x=15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;float l=dot(x,vec3(.2126,.7152,.0722));x=l+1.12*(x-l);x=pow(max(x,0.),vec3(1.12));x=O*x;return clamp(pow(max(x,0.),vec3(2.2)),0.,1.);}
void main(){vec3 c=textureLod(t,u,0.).rgb;vec3 g=vec3(0.);for(int k=3;k<7;k++){float l=float(k),r=exp2(l)*.75;for(int i=0;i<6;i++){float a=float(i)*1.0472+l;g+=hot(u+vec2(cos(a),sin(a))*r*px,l)/6.*(k<5?.11:.06);}}
c+=g*bl;vec2 d=u-.5;c*=1.-dot(d,d)*.42;c=film(c);c=mix(c*12.92,1.055*pow(max(c,1e-6),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.*1.4;gl_FragColor=vec4(c,1.);}`})));
function draw(){dome.position.copy(cam.position);cam.getWorldDirection(DOME.vd.value);const au=mirror();R.setRenderTarget(HD);R.clear();R.render(S,cam);R.setRenderTarget(null);if(au!==undefined)R.shadowMap.autoUpdate=true;R.render(qs,qc)}

/* ---------- materials ---------- */
const P=(o)=>new THREE.MeshPhysicalMaterial(o);
const paints=[['Pamir Grey','#8d8278'],['Olympus Black','#0b0c0e'],['Alpine White','#e9e9e6'],['Bled Green','#5f7466'],['Chogori Silver','#a9a69f']];
const trims=[['بني / Brown','#a5561f','#e8b67c'],['عاجي / Ivory','#c4b7a5','#8d7a66'],['أسود / Black','#26221f','#b98a5e']];
/* leather: a grain map laid on every hide, and on the seats a relief map with the sewn channels plus true round perforations */
const TX={g:tex('grain.webp'),s:tex('seat.webp'),p:tex('perf.webp')};TX.s.wrapS=TX.s.wrapT=TX.p.wrapS=TX.p.wrapT=1001;TX.s.flipY=TX.p.flipY=false;
const AO={value:1},SW={x:{value:-6},k:{value:0}};
const sub=(s,x,y)=>{if(!s.includes(x))throw Error('shader '+x);return s.replace(x,y)};
/* one place that extends the standard surfaces: o.hide = grain strength, o.seat = seat relief, o.glide = travelling light */
const skin=(m,o={})=>{m.vertexColors=true;m.customProgramCacheKey=()=>JSON.stringify(o);m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uAO:AO,swx:SW.x,swk:SW.k,tG:{value:TX.g},tS:{value:TX.s},tP:{value:TX.p}});let v=s.vertexShader,f=s.fragmentShader;
 v=sub(v,'#include <common>','#include <common>\nvarying vec3 vW,vL,vLN;varying vec2 vS;');v=sub(v,'#include <begin_vertex>',`#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vL=position*length(modelMatrix[0].xyz);vLN=normal;${o.seat?'vS=uv;':'vS=vec2(0.);'}`);if(o.seat)v='attribute vec2 uv;\n'.repeat(0)+v;
 f=sub(f,'#include <common>','#include <common>\nvarying vec3 vW,vL,vLN;varying vec2 vS;uniform float uAO,swx,swk;uniform sampler2D tG,tS,tP;uniform mat3 normalMatrix;float gAO,gH=1.,gP=0.,gC=1.;');
 f=sub(f,'#include <color_fragment>','gAO=mix(1.,vColor.r,uAO);');
 if(o.hide||o.seat)f=sub(f,'#include <normal_fragment_maps>',`{vec3 n0=normalize(vLN),w=abs(n0);w=w*w*w;w/=w.x+w.y+w.z;vec3 q=vL*${(1000/48*(o.size||1)).toFixed(3)};vec3 a=texture2D(tG,q.zy).rgb,b=texture2D(tG,q.xz).rgb,c=texture2D(tG,q.xy).rgb;vec3 G=vec3(0.,a.y-.5,a.x-.5)*w.x+vec3(b.x-.5,0.,b.y-.5)*w.y+vec3(c.x-.5,c.y-.5,0.)*w.z;gH=a.z*w.x+b.z*w.y+c.z*w.z;G*=2.*${(o.hide||.5).toFixed(2)};
 ${o.seat?`vec2 st=vS;vec3 S_=texture2D(tS,st).rgb;gC=S_.z;vec3 px=dFdx(vL),py=dFdy(vL);vec2 ux=dFdx(st),uy=dFdy(st);vec3 r1=cross(py,n0),r2=cross(n0,px);float dt=dot(px,r1);vec3 gu=(r1*ux.x+r2*uy.x)/dt,gv=(r1*ux.y+r2*uy.y)/dt;gu/=max(length(gu),1e-6);gv/=max(length(gv),1e-6);G+=gu*(S_.x-.5)*2.*1.15+gv*(S_.y-.5)*2.*1.15;
 vec2 mm=st*vec2(3.,2.)*760.;float P=texture2D(tP,st).r;vec2 c2=mm/vec2(6.2,5.4);c2.x+=.5*mod(floor(c2.y),2.);vec2 h=(fract(c2)-.5)*vec2(6.2,5.4);float d=length(h),aa=length(fwidth(mm))*.7;float ho=(1.-smoothstep(.72-aa,.72+aa,d))*smoothstep(.45,.6,P)*min(1.,1.2/(aa+1.2)+.0);gP=ho*(1.-smoothstep(1.2,3.,aa))+.065*smoothstep(.45,.6,P)*smoothstep(1.2,3.,aa);float ri=smoothstep(1.7,1.,d)*smoothstep(.5,.9,d)*smoothstep(.45,.6,P)*(1.-smoothstep(.5,1.2,aa));G+=(gu*h.x+gv*h.y)/max(d,.01)*-ri*.35;`:''}
 vec3 N=normalize(n0-(G-dot(G,n0)*n0));normal=normalize(normalMatrix*N)*(gl_FrontFacing?1.:1.);diffuseColor.rgb*=mix(.80,1.05,gH)*mix(.45,1.,gC)*(1.-.88*gP);roughnessFactor=clamp(roughnessFactor+(1.-gH)*.16+gP*.3,.05,1.);}`);
 if(o.grille)f=sub(f,'#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
{vec3 n=abs(normalize(vLN));vec2 p=(n.y>n.x&&n.y>n.z?vL.xz:n.z>n.x?vL.xy:vL.zy)*1000.;vec2 c=p/vec2(3.4,2.95);c.x+=.5*mod(floor(c.y),2.);vec2 h=(fract(c)-.5)*vec2(3.4,2.95);float a=length(fwidth(p))*.7,k=(1.-smoothstep(1.05-a,1.05+a,length(h)))*(1.-smoothstep(1.,2.6,a))+.29*smoothstep(1.,2.6,a);diffuseColor.rgb*=1.-.9*k;roughnessFactor+=k*.3;}`);
 f=sub(f,'#include <aomap_fragment>','{float a=gAO*mix(.6,1.,gC);reflectedLight.indirectDiffuse*=a;float nv=saturate(dot(normal,geometryViewDir));float so=saturate(pow(nv+a,exp2(-16.*material.roughness-1.))-1.+a);reflectedLight.indirectSpecular*=so;reflectedLight.directDiffuse*=mix(.55,1.,a);\n#ifdef USE_CLEARCOAT\nclearcoatSpecularIndirect*=saturate(so*1.1);\n#endif\n#ifdef USE_SHEEN\nsheenSpecularIndirect*=a;\n#endif\n}');
 /* travelling light: a long soft panel glides along the car. Each surface finds where its own reflected ray meets that panel, so the light follows the real shape */
 if(o.glide)f=sub(f,'#include <opaque_fragment>',`if(swk>.002){vec3 v=normalize(cameraPosition-vW),n=inverseTransformDirection(normal,viewMatrix),r=reflect(-v,n);vec2 o=vW.yz-vec2(.4,0.),d=r.yz;float A=max(dot(d,d),.004),B=dot(o,d),C=dot(o,o)-20.,t=(-B+sqrt(max(B*B-A*C,0.)))/A;float hx=vW.x+r.x*t,hy=o.x+d.x*t;float q=mod(hx-swx+5.5,11.)-5.5;float w=smoothstep(1.15,.25,abs(q))*smoothstep(.10,.55,A)*smoothstep(.2,2.2,hy);float f=.05+.95*pow(1.-clamp(dot(v,n),0.,1.),5.);outgoingLight+=vec3(1.,.965,.92)*w*f*swk*6.*gAO;}
#include <opaque_fragment>`);
 if(!o.lamp)f=sub(f,'#include <opaque_fragment>','outgoingLight=min(outgoingLight,vec3(3.5));\n#include <opaque_fragment>');
 s.vertexShader=v;s.fragmentShader=f};return m};
const M={
paint:P({color:paints[0][1],side:2,metalness:.5,roughness:.38,clearcoat:1,clearcoatRoughness:.03}),
paint_in:P({color:'#4b443e',metalness:.4,roughness:.6}),
black_satin:P({color:'#0a0a0b',roughness:.42,envMapIntensity:.7}),rubber:P({color:'#131314',roughness:.86}),black_matte:P({color:'#0b0b0c',roughness:.8}),black_gloss:P({color:'#08080a',side:2,roughness:.22,clearcoat:.8,clearcoatRoughness:.06}),
alloy_polished:P({color:'#d3d1ce',metalness:1,roughness:.2}),steel:P({color:'#a9a9ab',metalness:1,roughness:.34}),metal_dark:P({color:'#4c4c50',metalness:.9,roughness:.45}),alu:P({color:'#c3c5c8',metalness:.95,roughness:.42}),chrome:P({color:'#ececec',metalness:1,roughness:.07}),bright:P({color:'#f6f6f4',metalness:.25,roughness:.24,emissive:'#ffffff',emissiveIntensity:.16}),bronze:P({color:'#c08a62',metalness:1,roughness:.3}),
red:P({color:'#a3120d',roughness:.45}),shade_cloth:P({color:'#8f8276',roughness:.95,side:2}),caliper:P({color:'#2c2d31',metalness:.6,roughness:.4,clearcoat:.7}),white_plain:P({color:'#f1efeb',roughness:.5}),
glass:P({color:'#0b0e10',metalness:0,roughness:.03,transparent:true,opacity:.62,depthWrite:false,side:2,specularIntensity:1}),
glass_clear:P({color:'#1c2422',roughness:.03,transparent:true,opacity:.26,depthWrite:false,side:2}),
glass_roof:P({color:'#07080a',roughness:.04,transparent:true,opacity:.94,depthWrite:false,side:2}),
lens:P({color:'#111317',roughness:.05,transparent:true,opacity:.45,depthWrite:false,side:2}),
led:P({color:'#dfe6ee',emissive:'#f2f6ff',emissiveIntensity:3.2,roughness:.3}),led_red:P({color:'#3a0503',emissive:'#ff0a08',emissiveIntensity:.95,roughness:.3}),reflector:P({color:'#8f100c',roughness:.15,clearcoat:1,emissive:'#5a0504',emissiveIntensity:.35}),amber:P({color:'#ffb27a',emissive:'#ff8a3c',emissiveIntensity:1.4}),
trim:P({color:trims[0][1],roughness:.47,specularIntensity:.75}),seat:P({color:trims[0][1],roughness:.47,specularIntensity:.75}),trim2:P({color:'#4d4542',roughness:.52,specularIntensity:.7}),
soft_dark:P({color:'#1b1817',roughness:.66,specularIntensity:.6}),carpet:P({color:'#161414',roughness:1}),alcantara:P({color:'#37302c',roughness:1,sheen:.6,sheenRoughness:.7,sheenColor:new THREE.Color('#776a60')}),wood:P({color:'#33251d',roughness:.42,clearcoat:.35,clearcoatRoughness:.4}),stitch:P({color:'#e2b98a',roughness:.62,sheen:.4,sheenRoughness:.5,sheenColor:new THREE.Color('#fff0dc')}),
speaker:P({color:'#b07a52',metalness:.45,roughness:.42}),plastic:P({color:'#26262a',roughness:.55}),plastic_grey:P({color:'#58595e',roughness:.6}),
hv:P({color:'#ef6a14',roughness:.5}),battery:P({color:'#6e737a',metalness:.75,roughness:.45}),cell:P({color:'#d8932f',metalness:.35,roughness:.4}),cage_blue:P({color:'#2c6fb0',metalness:.45,roughness:.42}),cage_orange:P({color:'#d9772b',metalness:.45,roughness:.42}),cage_silver:P({color:'#b3b8bf',metalness:.6,roughness:.42}),spring:P({color:'#161617',roughness:.7}),mirror:P({color:'#cfd4d8',metalness:1,roughness:.02}),
screen_main:null,screen_pass:null,screen_rear:null,plate:null};
const face=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.flipY=false;return t};
const rr=(x,a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const dunes=(x,X,Y,w,h)=>{const g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,'#f1c795');g.addColorStop(.45,'#e59a55');g.addColorStop(1,'#a9501f');x.fillStyle=g;x.fillRect(X,Y,w,h);[['#d98944',.5,.09],['#c26f30',.62,.11],['#a5531f',.78,.07]].forEach(([c,y,a],k)=>{x.fillStyle=c;x.beginPath();x.moveTo(X,Y+h);for(let i=0;i<=60;i++){const u=i/60;x.lineTo(X+u*w,Y+h*(y-a*Math.sin(u*(5+k*2)+k*1.7)-a*.5*Math.sin(u*13+k)))}x.lineTo(X+w,Y+h);x.fill()})};
{const f='Exo,system-ui,sans-serif';await Promise.all([document.fonts.load('500 40px Exo'),document.fonts.load('500 20px Alex','ع')]).catch(()=>{});
const main=face(2442,501,(x,w,h)=>{dunes(x,0,0,w,h);x.fillStyle='#3a2010';x.font='600 74px '+f;x.fillText('P',360,250);x.font='500 25px '+f;x.fillText('READY',60,44);x.fillText('77%   331 km',470,44);x.fillText('19.5°C',900,44);
x.fillStyle='rgba(60,30,14,.75)';x.beginPath();x.ellipse(720,322,175,20,0,0,7);x.fill();x.fillStyle='#efe6db';x.beginPath();x.moveTo(570,305);x.lineTo(585,262);x.lineTo(655,250);x.lineTo(705,214);x.lineTo(842,212);x.lineTo(872,256);x.lineTo(876,305);x.closePath();x.fill();x.fillStyle='#2a211c';x.beginPath();x.moveTo(668,250);x.lineTo(710,222);x.lineTo(836,220);x.lineTo(852,250);x.fill();for(const a of[628,816]){x.beginPath();x.arc(a,306,25,0,7);x.fill()}
rr(x,1240,26,1176,400,26,'rgba(250,246,240,.94)');rr(x,1266,52,360,348,20,'#dfe7e2');x.strokeStyle='#fff';x.lineWidth=13;for(const l of[[1266,180,1626,130],[1380,52,1440,400],[1266,320,1626,290],[1545,52,1580,400]]){x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(l[2],l[3]);x.stroke()}x.strokeStyle='#e2683f';x.lineWidth=11;x.beginPath();x.moveTo(1426,370);x.lineTo(1406,228);x.lineTo(1560,146);x.lineTo(1550,70);x.stroke();
rr(x,1650,52,360,348,20,'#f0ddc8');rr(x,1674,78,150,150,16,'#c9743a');x.fillStyle='#38251a';x.font='600 30px '+f;x.fillText('Light Waves',1674,276);x.font='400 23px '+f;x.fillText('Bang & Olufsen',1674,310);x.fillStyle='#d2b496';x.fillRect(1674,346,312,6);x.fillStyle='#e2683f';x.fillRect(1674,346,130,6);
rr(x,2034,52,358,348,20,'#efe9e1');x.strokeStyle='#8a7564';x.lineWidth=4;x.beginPath();x.arc(2213,190,104,0,7);x.stroke();x.fillStyle='#38251a';x.font='600 40px '+f;x.textAlign='center';x.fillText('NE',2213,204);x.font='500 23px '+f;x.fillText('2.5  2.5  2.5  2.5 bar',2213,362);x.textAlign='left';
x.fillStyle='rgba(60,26,8,.42)';x.fillRect(0,448,w,53);x.fillStyle='#fff';x.font='500 26px '+f;x.fillText('25.0°',1000,484);x.fillText('25.5°',1500,484);for(let i=0;i<9;i++){x.beginPath();x.arc(1150+i*36,475,8,0,7);x.fill()}});
const pas=face(1280,720,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#120d0a');g.addColorStop(1,'#241610');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';for(let i=0;i<46;i++){x.strokeStyle=`rgba(${230},${150+i},${70},.10)`;x.lineWidth=3;x.beginPath();for(let u=0;u<=64;u++){const t=u/64;x.lineTo(t*w,h*(.42+.16*Math.sin(t*5+i*.03)+i*.0045*Math.sin(t*9+1)))}x.stroke()}x.globalCompositeOperation='source-over';x.fillStyle='#ffe3c0';x.font='300 118px '+f;x.fillText('10:00',90,590);x.font='400 34px '+f;x.fillText('IM AIOS',94,640)});
const rear=face(1024,460,(x,w,h)=>{x.fillStyle='#07080a';x.fillRect(0,0,w,h);x.fillStyle='#e9e4dc';x.font='400 60px '+f;x.fillText('25.5°',90,240);x.fillText('25.5°',780,240);x.fillRect(330,222,360,5);for(let i=0;i<5;i++){x.beginPath();x.arc(350+i*80,320,12,0,7);x.fill()}});
const plate=face(1024,256,(x,w,h)=>{x.fillStyle='#0c0c0e';x.fillRect(0,0,w,h);x.fillStyle='#e9e6e1';x.textBaseline='middle';x.font='800 150px '+f;x.fillText('IM',245,136);x.font='300 150px '+f;x.fillText('LS8',500,136)});
const sc=t=>P({color:'#000',emissive:'#fff',emissiveMap:t,emissiveIntensity:.95,roughness:.12,clearcoat:.6});
M.screen_main=sc(main);M.screen_pass=sc(pas);M.screen_rear=sc(rear);M.plate=P({map:plate,roughness:.35,clearcoat:.5})}
const HIDE={trim:{hide:.55},seat:{hide:.5,seat:1},trim2:{hide:.55},soft_dark:{hide:.6,size:.8},plastic:{hide:.16,size:1.6},speaker:{grille:1}};
const GL=new Set(['paint','black_gloss','black_satin','glass','glass_clear','glass_roof','chrome','bright','alloy_polished','bronze','caliper','lens','mirror','alu']);
const ENV={p:0};let sweepT=0;const sweep=(s=2.6)=>{sweepT=Math.max(sweepT,s);dirty=true};
for(const k in M)if(M[k]){M[k].name=k;skin(M[k],{...HIDE[k],...(GL.has(k)?{glide:1}:{}),...(/^led|amber|screen/.test(k)?{lamp:1}:{})})}

/* ---------- model ---------- */
const toW=a=>new THREE.Vector3(a[0],a[2],-a[1]);
const parts=[],byId={};const root=new THREE.Group();S.add(root);
const dress=(o,p)=>o.traverse(m=>{if(m.isMesh){m.material=M[m.material.name]||M.plastic;m.userData.base=m.material;m.castShadow=!m.material.transparent;m.receiveShadow=true;m.userData.p=p;if(m.material.transparent)m.renderOrder=p.m.g==='glass'?3:2}});
async function load(){
 /* fast unpacker first; where the browser refuses WebAssembly, the plain JavaScript one */
 let dec=MeshoptDecoder;try{if(new URLSearchParams(location.search).has('js'))throw 0;await dec.ready}catch(e){dec=(await import('./lib/meshopt_decoder_reference.js')).MeshoptDecoder}
 /* the model travels as text (base64 lines in a JSON array) so that every viewer of the page can load it */
 const all=BUILD.files.reduce((s,f)=>s+f.text,0);let got=0;
 const gs=await Promise.all(BUILD.files.map(async f=>{const r=await fetch(f.f+'?v='+BUILD.v),rd=r.body.getReader(),ch=[];for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;$('bar').style.width=Math.min(96,got/all*100)+'%'}
  const bin=new Uint8Array(f.bin);let at=0;if(f.f.endsWith('.glb'))for(const c of ch){bin.set(c,at);at+=c.length}else for(const s of JSON.parse(await new Blob(ch).text())){const d=atob(s);for(let i=0;i<d.length;i++)bin[at++]=d.charCodeAt(i)}
  return(await new GLTFLoader().setMeshoptDecoder(dec).parseAsync(bin.buffer,'')).scene.children}));
 for(const o of gs.flatMap(c=>[...c])){const u=o.userData,id=u.name||o.name;if(byId[id]){byId[id].o.push(o);dress(o,byId[id]);byId[id].h.add(o);continue}const h=new THREE.Group();h.matrixAutoUpdate=false;h.add(o);root.add(h);
  const p={id,h,o:[o],m:u,ex:toW(u.ex||[0,0,0]),off:new THREE.Vector3(),drag:new THREE.Vector3(),on:true,acts:(u.acts||[]).map(a=>({k:a.k,o:toW(a.o),a:toW(a.a).normalize(),d:a.d,t:a.t&&toW(a.t),r:a.r}))};
  dress(o,p);
  parts.push(p);byId[id]=p}
}
const act={ceil:1,shade:1};const goal={ceil:1,shade:1};const spd={doorFL:3,doorFR:3,doorRL:3,doorRR:3,tail:2.4,hood:2.6,steerF:4,steerR:4,hnd:5};
const m1=new THREE.Matrix4(),q=new THREE.Quaternion(),v1=new THREE.Vector3();
let exG=0,exN=0;
/* driving: speed, and the body riding on its springs. The body is a mass on spring-dampers for heave, pitch and roll;
   its load comes from the car's acceleration, so it squats on take-off, dives and rebounds on braking, and leans in a turn */
const CAR={step:dt=>drive(dt),key:{},v:0,a:0,road:0,pos:[0,0],yaw:0,off:0,lag:0,env:0,rest:0,h:[0,0],p:[0,0],r:[0,0]};const BODY=new THREE.Matrix4(),WH=/^(tyre|rim|cap|disc|caliper)/;const PV=new THREE.Vector3(1.53,.42,0);
/* arrows: up accelerates, down brakes and then reverses, left and right steer, space brakes hard. Letting go coasts to a stop.
   the car turns on a two-axle steering model: the rear wheels help at low speed, and grip limits the angle as speed builds */
function drive(dt){const D=CAR,K=D.key,v0=D.v;let want=st.spin?11:0,cap=D.coast?1.9:7.6;if(K.u)want=16;if(K.d||K.b){cap=7.6;want=K.d&&v0<=.05?-4:0}
 const near=Math.abs(want-v0),dir=Math.sign(want-v0),up=Math.abs(want)>Math.abs(v0)&&v0*dir>=0;let a=dir*(up?Math.min(4.6,near*2.2+.25):Math.min(v0*want<0?7.6:cap,near*9+1.2));if(near<.03){a=0;D.v=want}D.a+=(a-D.a)*Math.min(1,dt*(up?7:14));
 if(near>=.03){const n=D.v+D.a*dt;D.v=(want-D.v)*(want-n)<=0?want:n;if(D.v===want&&!want)D.a=0}
 const V2=D.v*D.v,S_=(K.l?1:0)-(K.r?1:0)||(st.steer?-1:0),F=S_*Math.min(.52,Math.atan(3.06*4.6/(V2+.01))),low=Math.max(0,1-Math.abs(D.v)/9);goal.steerF=F;goal.steerR=-F*.42*low;goal.wheelS=F*2.4;
 const w=D.v*(Math.tan(act.steerF||0)-Math.tan(act.steerR||0))/3.06,dy=w*dt;D.yaw+=dy;D.pos[0]-=Math.cos(D.yaw)*D.v*dt;D.pos[1]+=Math.sin(D.yaw)*D.v*dt;chase(dy,dt);
 D.road+=D.v*dt;const lat=-Math.max(-6,Math.min(6,w*D.v))*.75,bump=Math.abs(D.v)>1?(Math.sin(D.road*2.1)+Math.sin(D.road*5.3+1)*.5)*.0011*Math.min(1,Math.abs(D.v)/8):0;
 const N=Math.max(1,Math.ceil(dt/.004)),s=dt/N;for(let i=0;i<N;i++)for(const[k,w,z,f]of[[D.p,8.2,.20,D.a*.0062],[D.h,9.4,.26,-Math.abs(D.a)*.0016+bump+(D.kick||0)],[D.r,8.6,.22,lat*.011]]){const x=w*w*(f-k[0])-2*z*w*k[1];k[1]+=x*s;k[0]+=k[1]*s}
 D.kick=(D.kick||0)*Math.exp(-dt*9);const live=D.v!==0||near>.03||Math.abs(D.off)>1e-3||Math.abs(D.lag)>1e-3||Math.abs(D.env)>1e-3||[D.p,D.h,D.r].some(k=>Math.abs(k[0])>2e-5||Math.abs(k[1])>2e-4);if(!live){D.p[0]=D.h[0]=D.r[0]=D.p[1]=D.h[1]=D.r[1]=0}
 q.setFromEuler(new THREE.Euler(D.r[0],0,-D.p[0]));BODY.makeRotationFromQuaternion(q);v1.copy(PV).applyQuaternion(q);BODY.setPosition(PV.x-v1.x,PV.y-v1.y+D.h[0],PV.z-v1.z);act.spin=-(D.road/.372)%(Math.PI*2);FU.pos.value.set(D.pos[0],D.pos[1]);FU.yaw.value.set(Math.cos(D.yaw),Math.sin(D.yaw));FU.kv.value=Math.min(1,Math.abs(D.v)/9);const k=Math.round(Math.abs(D.v)*3.6);if(k!==D.kmh){D.kmh=k;$('kmh').textContent=k}return live}
/* outside, the camera lags behind the car in a turn and as it pulls away, then catches up */
const Y1=new THREE.Vector3(0,1,0),v2=new THREE.Vector3();
function chase(dy,dt){const D=CAR;D.env=(D.env-dy)*Math.exp(-dt*.45);if(V[store.view||'quarter']?.in||fly){D.off=0;D.lag=0;return}
 const back=(D.off-dy)*(1-Math.exp(-dt*1.5));let t=-dy-back;D.off=D.off-dy-back;if(D.v===0&&Math.abs(D.off)<1e-3)D.off=0;
 if(t){v2.copy(cam.position).sub(C.target).applyAxisAngle(Y1,t);cam.position.copy(C.target).add(v2)}
 const g=Math.max(-.5,Math.min(1.1,D.v*.07)),l=D.lag+(g-D.lag)*(1-Math.exp(-dt*1.6)),q=(Math.abs(l)<1e-3&&!g?0:l)-D.lag;D.lag+=q;cam.position.x+=q;C.target.x+=q}
function pose(p){const h=p.h.matrix.identity();const e=exN*.88;h.makeTranslation(p.ex.x*e+p.drag.x,p.ex.y*e+p.drag.y,p.ex.z*e+p.drag.z);if(p.sprung===undefined)p.sprung=!p.acts.some(a=>a.k==='spin'||a.k==='steerF'||a.k==='steerR')&&!WH.test(p.id);if(p.sprung)h.multiply(BODY);
 for(const a of p.acts){const v=act[a.k]||0;if(!v)continue;if(a.r){m1.makeScale(1-.965*v,1,1);m1.setPosition(a.o.x*.965*v,0,0);h.multiply(m1);continue}if(a.t){m1.makeTranslation(a.t.x*v,a.t.y*v,a.t.z*v);h.multiply(m1);continue}
  q.setFromAxisAngle(a.a,a.k==='spin'?v:a.d!=null?a.d*v*Math.PI/180:v);m1.makeRotationFromQuaternion(q);v1.copy(a.o).applyQuaternion(q);m1.setPosition(a.o.x-v1.x,a.o.y-v1.y,a.o.z-v1.z);h.multiply(m1)}
 p.h.matrixWorldNeedsUpdate=true}

/* ---------- look of selection ---------- */
let sel=null,solo=null,xray=false;const ghost=P({color:'#cbb9a8',transparent:true,opacity:.07,depthWrite:false,roughness:.4});const hot=new Map();
const hi=m=>{if(!hot.has(m)){const k=m.clone();k.onBeforeCompile=m.onBeforeCompile;k.customProgramCacheKey=m.customProgramCacheKey;if(k.emissiveMap)k.emissiveIntensity=1.3;else{k.emissive=new THREE.Color('#e2683f');k.emissiveIntensity=.38}hot.set(m,k)}return hot.get(m)};
const SK={body:1,glass:1,lights:1};
/* the safety cage wears body grey while the car is whole, and its strength colours once it is exposed */
const CG=['cage_blue','cage_orange','cage_silver'],CGc=CG.map(k=>M[k].color.clone());let bare=null;
function cage(){const b=xray||!!solo||exG>.01||sel?.m.g==='frame'||!parts.some(p=>p.on&&p.m.g==='body');if(b===bare)return;bare=b;CG.forEach((k,i)=>b?M[k].color.copy(CGc[i]):M[k].color.set('#34302d'));hot.clear()}
function look(){cage();for(const p of parts){const g=solo?p!==solo:(xray&&SK[p.m.g]);p.h.visible=p.on&&!(solo&&solo!==p&&p.m.g!=='x'&&false);p.h.traverse(m=>{if(m.isMesh){m.material=g?ghost:p===sel?hi(m.userData.base):m.userData.base;m.castShadow=!m.material.transparent}});p.row?.classList.toggle('off',!p.on);p.row?.classList.toggle('sel',p===sel)}
 $('info').hidden=!sel;if(sel){$('iname').textContent=sel.m[L]||sel.id;$('inote').textContent=(sel.m.approx?T[L].approx:T[L].real)+' '+T[L].drag;$('bsolo').textContent=solo?T[L].unsolo:T[L].solo;$('bhide').textContent=T[L].hide;$('bback').textContent=T[L].back}
 $('cnt').textContent=parts.length;dirty=true}
const pick=p=>{sel=p;if(!p)solo=null;look();p?.row?.scrollIntoView({block:'nearest'})};
$('bsolo').onclick=()=>{solo=solo?null:sel;look()};$('bhide').onclick=()=>{sel.on=false;solo=null;sel=null;look()};$('bback').onclick=()=>{sel.goHome=true;dirty=true};

/* ---------- interface ---------- */
/* the part of the screen that no panel covers: the car is centred and sized for it */
function room(){const w=innerWidth,h=innerHeight,H=62;if(w<=900)return{x:0,y:H,w,h:h*.46-H};const a=$('parts').getBoundingClientRect(),d=h-$('dock').offsetHeight-24,l=a.left<w/2;return{x:l?a.right+8:0,y:H-8,w:w-a.width-24,h:d-H+8}}
const eye='<svg viewBox="0 0 24 24"><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.600"/></svg>';
function tree(){const t=$('tree');t.textContent='';for(const g in G){const a=parts.filter(p=>p.m.g===g);if(!a.length)continue;const h=document.createElement('div');h.className='g';h.append(G[g][L==='ar'?0:1]);const e=document.createElement('button');e.className='eye';e.innerHTML=eye;e.setAttribute('aria-label',G[g][1]);e.onclick=()=>{const on=!a.some(p=>p.on);a.forEach(p=>p.on=on);look()};h.append(e);t.append(h);
 for(const p of a){const d=document.createElement('div');d.className='p';const b=document.createElement('button');b.textContent=p.m[L]||p.id;if(p.m.approx)b.classList.add('ap');b.onclick=()=>pick(sel===p?null:p);const y=document.createElement('button');y.className='eye';y.innerHTML=eye;y.setAttribute('aria-label','show or hide '+(p.m.en||p.id));y.onclick=()=>{p.on=!p.on;look()};d.append(b,y);t.append(d);p.row=d}}filt()}
const filt=()=>{const s=$('q').value.trim().toLowerCase();for(const p of parts)if(p.row)p.row.style.display=!s||(p.m.ar+' '+p.m.en).toLowerCase().includes(s)?'':'none'};$('q').oninput=filt;
const V={quarter:{l:['زاوية','Three-quarter'],p:[-4.6,1.75,5.6],t:[1.45,.72,0]},side:{l:['جانبي','Side'],p:[1.58,1.05,9.2],t:[1.58,.86,0]},front:{l:['أمامي','Front'],p:[-8.3,1.15,.01],t:[1,.85,0]},rear:{l:['خلفي','Rear'],p:[9.4,2.3,4.4],t:[1.9,.8,0]},top:{l:['علوي','Top'],p:[1.58,10.5,.02],t:[1.58,0,0]},drive:{l:['مقعد السائق','Driver seat'],p:[1.78,1.40,.36],t:[1.0,1.16,.2],in:1},chase:{l:['خلف السيارة','Chase'],p:[8.6,2.7,2.3],t:[1.2,.75,0]},back:{l:['المقعد الخلفي','Rear seat'],p:[2.72,1.42,.0],t:[1.6,1.08,0],in:1}};
const DO=['doorFL','doorFR','doorRL','doorRR'];
const A=[['doors',['الأبواب','Doors'],DO],['hnd',['مقابض الأبواب','Door handles'],['hnd']],['tail',['باب الأمتعة','Tailgate'],['tail']],['hood',['غطاء المحرك','Bonnet'],['hood']],['cool',['صندوق التبريد','Cooler drawer'],['cool']],['ceil',['شاشة السقف','Ceiling screen'],['ceil']],['shade',['ستارة السقف','Roof shade'],['shade']],['recline',['مقعد الراكب','Passenger seat'],['recline']],['steer',['توجيه العجلات الأربع','4-wheel steering'],null],['spin',['قيادة','Drive'],null],['lights',['الإضاءة','Lights'],null]];
const st={cool:false,ceil:false,shade:false,recline:false,doors:false,hnd:false,tail:false,hood:false,steer:false,spin:false,lights:true};
let hT=0;function setAct(k,v){if(st[k]!==v)sweep(3);st[k]=v;const a=A.find(a=>a[0]===k);if(k==='doors'){/* flush handles come out first, and go back in once the doors are shut */clearTimeout(hT);if(v){goal.hnd=1;hT=setTimeout(()=>{DO.forEach(d=>goal[d]=1);dirty=true},act.hnd>.9?0:480)}else{DO.forEach(d=>goal[d]=0);hT=setTimeout(()=>{goal.hnd=st.hnd?1:0;dirty=true},1300)}}
 else if(k==='hnd')goal.hnd=v||st.doors?1:0;else if(a[2])a[2].forEach(d=>goal[d]=(k==='ceil'||k==='shade')!==!!v?1:0);if(k==='spin'){CAR.coast=false}if((k==='doors'||k==='tail'||k==='hood')&&!v)setTimeout(()=>{CAR.kick=-.006;CAR.wake=1},900);if(k==='lights'){M.led.emissiveIntensity=v?3.2:.05;M.led_red.emissiveIntensity=v?.95:.06;hot.clear();look()}dirty=true;ui()}
let fly=null,inside=false;const lit=()=>store.lit===1;
function studio(){const l=lit();document.documentElement.classList.toggle('light',l);const c=(u,v)=>u.value.set(v);S.environment=envs[l?'light':'dark'];S.environmentIntensity=inside?(l?1.5:.75):1;floor.visible=fs.visible=!inside;
 if(inside){c(DOME.lo,l?'#e9d6bb':'#3a2a20');c(DOME.hi,l?'#fff3df':'#6a4c38');c(DOME.gl,'#000');sun.color.set('#ffdcb0');sun.intensity=l?5.2:2.6;sun.position.set(-.6,3.4,5.6);sun.target.position.set(1.8,.7,0);Object.assign(sun.shadow.camera,{left:-2.6,right:2.6,top:2.2,bottom:-2.2,near:.5,far:12})}
 else{c(FU.pool,l?'#b3a593':'#5a4f47');c(FU.edge,l?'#807466':'#161311');c(DOME.lo,l?'#807466':'#161311');c(DOME.hi,l?'#b9ac9c':'#2a2522');c(DOME.gl,l?'#2e2822':'#1d1713');sun.color.set('#fff1e0');sun.intensity=l?2.4:2;sun.position.set(-1.2,8,-4.6);sun.target.position.set(1.55,0,0);Object.assign(sun.shadow.camera,{left:-4.6,right:4.6,top:4.2,bottom:-4.2,near:1,far:16})}
 sun.target.updateMatrixWorld();sun.shadow.camera.updateProjectionMatrix();FIN.ex.value=inside?(l?1.7:2.1):(l?1.3:1.75);$('sky').innerHTML=ico(l?'moon':'sunny');$('sky').append(L==='ar'?(l?'إضاءة داكنة':'إضاءة فاتحة'):(l?'Dark studio':'Light studio'));dirty=true}
function go(k,now){const w=V[k],fr=room(),p=new THREE.Vector3(...w.p),t=new THREE.Vector3(...w.t);if(!w.in){const s=Math.max(1,1.62*fr.h/fr.w)*(innerHeight/fr.h)*.97*2.73*(1+.3*exG);p.sub(t).multiplyScalar(s).add(t)}const f=w.in?72:12;C.minDistance=w.in?.05:.4;store.view=k;save();inside=!!w.in;studio();if(now){cam.position.copy(p);C.target.copy(t);cam.fov=f;cam.updateProjectionMatrix();C.update()}else{sweep(2.4);fly={p0:cam.position.clone(),t0:C.target.clone(),f0:cam.fov,p,t,f,k:0}}dirty=true}
function ui(){document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';css('[data-t]').forEach(e=>e.textContent=T[L][e.dataset.t]);const n=L==='ar'?0:1;$('lang').textContent=T[L].lang;studio();$('q').placeholder=T[L].search;$('reset').textContent=T[L].reset;
 const mk=(id,arr)=>{$(id).textContent='';for(const[k,l,on,f,html]of arr){const b=document.createElement('button');b.className='b'+(on?' on':'');b.innerHTML=ico(k);b.append(l);b.setAttribute('aria-pressed',!!on);b.onclick=f;$(id).append(b)}};
 mk('views',Object.keys(V).map(k=>[k,V[k].l[n],false,()=>go(k)]));const has=k=>k==='lights'?parts.some(p=>p.m.g==='lights'):k==='steer'||k==='spin'||parts.some(p=>p.acts.some(a=>A.find(x=>x[0]===k)[2]?.includes(a.k)));
 mk('acts',A.filter(a=>has(a[0])).map(a=>[a[0],a[0]==='spin'&&st.spin?['فرملة','Brake'][n]:a[1][n],st[a[0]],()=>setAct(a[0],!st[a[0]])]));
 const vis=g=>parts.some(p=>g.includes(p.m.g)&&p.on);const tg=g=>()=>{const on=!vis(g);parts.forEach(p=>{if(g.includes(p.m.g))p.on=on});look();ui()};
 mk('layers',[['xray',['شفافية الهيكل','See-through body'][n],xray,()=>{xray=!xray;look();ui()}],['body',['الهيكل','Body'][n],vis(['body','glass','lights']),tg(['body','glass','lights'])],['back',['المقصورة','Cabin'][n],vis(['cabin','seats']),tg(['cabin','seats'])],['spin',['الشاسيه','Chassis'][n],vis(['chassis','power','frame']),tg(['chassis','power','frame'])]]);
 const sw=(id,arr,mat,key)=>{$(id).textContent='';arr.forEach(([nm,c],i)=>{const b=document.createElement('button');b.className='sw'+((store[key]||0)===i?' on':'');b.style.background=c;b.title=nm;b.setAttribute('aria-label',nm);b.onclick=()=>{store[key]=i;save();paint();ui()};$(id).append(b)})};sw('paint',paints,'paint','pc');sw('trim',trims,'trim','tc')}
function paint(){const i=store.pc||0;M.paint.color.set(paints[i][1]);M.paint.metalness=[.62,.35,.05,.6,.8][i];M.paint.roughness=[.3,.26,.36,.3,.26][i];{const t=trims[store.tc||0];M.trim.color.set(t[1]);M.seat.color.set(t[1]);M.stitch.color.set(t[2])}hot.clear();look()}
$('ex').oninput=e=>{exG=e.target.value/100;cage();$('exo').textContent=e.target.value+'%';sweep(1.6)};
$('sky').onclick=()=>{store.lit=lit()?0:1;save();studio()};
$('lang').onclick=()=>{L=L==='ar'?'en':'ar';store.lang=L;save();ui();tree();look();fit()};
$('reset').onclick=()=>{parts.forEach(p=>{p.on=true;p.goHome=true});solo=sel=null;xray=false;exG=0;$('ex').value=0;$('exo').textContent='0%';for(const k of['doors','hnd','tail','hood','cool','ceil','shade','recline','steer','spin'])setAct(k,false);CAR.pos=[0,0];CAR.yaw=0;look();ui();go('quarter')};

/* ---------- pointer: click selects, dragging the selected part moves it ---------- */
const ray=new THREE.Raycaster(),mp=new THREE.Vector2(),pl=new THREE.Plane(),hp=new THREE.Vector3();let dn=null;
const cast=e=>{mp.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(mp,cam);const h=ray.intersectObjects(parts.filter(p=>p.h.visible&&!(xray&&SK[p.m.g])&&!(solo&&p!==solo)).flatMap(p=>p.o),true);return h[0]};
R.domElement.addEventListener('pointerdown',e=>{if(e.button)return;const h=cast(e);dn={x:e.clientX,y:e.clientY,p:h?.object.userData.p,mv:false};if(dn.p&&dn.p===sel){C.enabled=false;pl.setFromNormalAndCoplanarPoint(cam.getWorldDirection(new THREE.Vector3()),h.point);dn.s=h.point.clone();dn.d0=sel.drag.clone();R.domElement.setPointerCapture(e.pointerId)}},true);
R.domElement.addEventListener('pointermove',e=>{if(!dn)return;if(Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>5)dn.mv=true;if(dn.s&&dn.mv){mp.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(mp,cam);if(ray.ray.intersectPlane(pl,hp)){sel.goHome=false;sel.drag.copy(dn.d0).add(hp).sub(dn.s);sweep(.8)}}});
addEventListener('pointerup',()=>{if(dn&&!dn.mv){pick(dn.p===sel?null:dn.p||null)}dn=null;C.enabled=true});
let az0=null;C.addEventListener('change',()=>{dirty=true;const z=C.getAzimuthalAngle();if(az0!==null&&!fly&&Math.abs(z-az0)>.002)sweep(.7);az0=z});addEventListener('keydown',e=>{if(e.key==='Escape')pick(null)});
/* ---------- arrow keys and the on-screen pad ---------- */
const KEY={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',' ':'b'};
function press(k,on){if(!!CAR.key[k]===on)return;CAR.key[k]=on;$('pad').querySelector(`[data-k=${k}]`)?.classList.toggle('on',on);if(on){if((k==='d'||k==='b')&&st.spin)setAct('spin',false);if(st.steer&&(k==='l'||k==='r'))setAct('steer',false);if(!CAR.met&&k==='u'){CAR.met=1;if(!V[store.view||'quarter'].in)go('chase')}sweep(1)}CAR.coast=true;dirty=true}
addEventListener('keydown',e=>{const k=KEY[e.key],t=e.target;if(!k||e.ctrlKey||e.metaKey||e.altKey||t.matches?.('input')||(k==='b'&&t.matches?.('button')))return;e.preventDefault();press(k,true)});
addEventListener('keyup',e=>{const k=KEY[e.key];if(k)press(k,false)});const free=()=>Object.values(KEY).forEach(k=>press(k,false));addEventListener('blur',free);document.addEventListener('visibilitychange',free);
$('ex').addEventListener('pointerup',e=>e.target.blur());
$('pad').querySelectorAll('button').forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(k,true)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>press(k,false);b.oncontextmenu=e=>e.preventDefault()});

/* exploding moves the parts only: the camera and the size on screen stay as they are, and the floor sinks to make room below */
function spread(){const w=bare;cage();if(w!==bare&&sel)look();const y=-exN*1.02;floor.position.y=y-.004;floor.sh.position.y=y-.002;FU.kB.value=1-Math.min(1,exN*2.4);AO.value=1-.75*Math.min(1,exN*2.4);fs.material.opacity=.16+.3*Math.min(1,exN*2);dirty=true}
/* ---------- loop: draws only when something changes ---------- */
let last=performance.now();const ck={getDelta(){const n=performance.now(),d=(n-last)/1000;last=n;return d}};let anim=true;
let slow=.016,seen=0;
function frame(){const raw=ck.getDelta(),dt=Math.min(raw,.05);
 for(const k in goal){const a=act[k]||0,g=goal[k];if(Math.abs(a-g)>1e-4){act[k]=a+(g-a)*Math.min(1,dt*(spd[k]||3)*1.6);if(Math.abs(act[k]-g)<1e-3)act[k]=g;dirty=true}}
 sweepT=Math.max(0,sweepT-dt);{const g=sweepT>0||Math.abs(CAR.v)>.4?1:0,k=SW.k.value;if(g||k>.002){SW.k.value=k+(g-k)*Math.min(1,dt*(g?5:1.8));SW.x.value+=dt*(2.6+Math.abs(CAR.v)*.55);ENV.p+=dt*.8;ENV.s=.38*Math.sin(ENV.p)*SW.k.value;dirty=true}else if(k){SW.k.value=0;dirty=true}}
 if(drive(dt))dirty=true;S.environmentRotation.y=(ENV.s||0)+CAR.env;
 if(Math.abs(exN-exG)>1e-4){exN+=(exG-exN)*Math.min(1,dt*6);if(Math.abs(exN-exG)<5e-4)exN=exG;spread()}
 for(const p of parts)if(p.goHome){p.drag.multiplyScalar(1-Math.min(1,dt*7));if(p.drag.length()<.002){p.drag.set(0,0,0);p.goHome=false}dirty=true}
 if(fly){fly.k=Math.min(1,fly.k+dt/1.1);const e=1-Math.pow(1-fly.k,3);cam.position.lerpVectors(fly.p0,fly.p,e);C.target.lerpVectors(fly.t0,fly.t,e);cam.fov=fly.f0+(fly.f-fly.f0)*e;cam.updateProjectionMatrix();if(fly.k===1)fly=null;dirty=true}
 C.update();/* keep it fluid on slower machines: step the resolution down when frames take long */
 if(dirty&&!STILL){slow=slow*.92+raw*.08;if(++seen>24&&slow>.034&&R.getPixelRatio()>.85){R.setPixelRatio(R.getPixelRatio()*.82);seen=0;slow=.016;fit()}}else{seen=0}
 if(dirty){dirty=false;for(const p of parts)pose(p);draw()}if(!STILL)requestAnimationFrame(frame)}
const fit=()=>{const w=innerWidth,h=innerHeight,f=room();document.documentElement.style.setProperty('--nh',$('dock').offsetHeight+'px');R.setSize(w,h,false);{const b=R.getDrawingBufferSize(new THREE.Vector2());HD.setSize(b.x,b.y);mir.setSize(b.x>>1,b.y>>1);FIN.px.value.set(1/b.x,1/b.y)}cam.aspect=w/h;cam.setViewOffset(w,h,-(f.x+f.w/2-w/2),-(f.y+f.h/2-h/2),w,h);dirty=true};addEventListener('resize',()=>{fit();go(store.view||'quarter',true)});
ui();await load();paint();tree();ui();look();fit();go(store.view||'quarter',true);
if(BUILD?.stages?.length){const s=$('stage');s.hidden=false;BUILD.stages.forEach(([a,e,d])=>{const x=document.createElement('span');x.textContent=(d===2?'✓ ':d===1?'● ':'')+(L==='ar'?a:e);x.className=d===2?'d':d===1?'n':'';s.append(x)})}
$('load').style.opacity=0;setTimeout(()=>$('load').remove(),500);frame();
window.LS8={frame,pose,goal,texReady:()=>Promise.all([FU.tB.value,TX.g,TX.s,TX.p].map(t=>new Promise(r=>{const f=()=>t.image?.complete!==false&&t.image?.width?r():setTimeout(f,30);f()}))),SW,CAR,FIN,FU,sun,draw,sweep,parts,byId,cam,C,go,setAct,S,M,R,set:(f)=>{f();dirty=true},ex:v=>{exG=exN=v;spread()},pick,xray:v=>{xray=v;look()},act};
LS8.at=(p,t,f=30)=>{fly=null;cam.clearViewOffset();cam.position.set(...p);C.target.set(...t);cam.fov=f;cam.updateProjectionMatrix();C.minDistance=.01;C.update()};
