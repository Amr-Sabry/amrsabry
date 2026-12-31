// LS8 side elevation: ink in red, drawing order in green, height of each surface in blue
const CAR=[[1.5,0,"M30 206C28 198 29 188 31 183C33 172 35 162 34 150C33.500 143 33.500 137 34 131C33 127 36 122 42 119C52 112 66 106 82 104C120 99.500 160 98 200 96C210 92 216 88 222 84C244 68 268 51 291 36C297 32.500 303 30.800 312 30C345 27.500 380 27 420 27.200C470 27.600 530 29 575 30.500C592 32 606 34.500 613 37.500C617 39.500 615.500 43 611 43.500C606 44.500 605 47 607 50C614 62 622 75 629 86C634 90 639 94 641 98C643 106 643 116 642 124C641 134 642 140 645 146C646 160 645 175 645.500 188C644 196 640 203 634 209C622 212.500 605 214 587.500 215.500"],[1.5,1,"M587.500 215.500C586 180 566 146 528 146C492 146 470 172 468.500 219M468.500 219C400 219.500 300 219.500 211 220C205 220 201 219 197 217M197 217C194 180 176 147 137 147C100 147 79.500 172 79.500 221M79.500 221C60 219.500 42 214 30 206"],[1.4,2,"M91.00000000000001 201.5a46.3 46.3 0 1 1 92.6 0a46.3 46.3 0 1 1 -92.6 0"],[1.1,2,"M100.50000000000001 201.5a36.8 36.8 0 1 1 73.6 0a36.8 36.8 0 1 1 -73.6 0"],[0.7,3,"M96.80000000000001 201.5a40.5 40.5 0 1 1 81.0 0a40.5 40.5 0 1 1 -81.0 0"],[0.7,3,"M172.31 197.81Q161.26 200.06 150.75 200.35Q148.20 201.50 150.75 202.65Q161.26 202.94 172.31 205.19M171.73 208.81Q160.53 207.53 150.45 204.57Q147.67 204.87 149.74 206.75Q159.64 210.27 169.45 215.83M167.79 219.09Q157.53 214.42 148.86 208.48Q146.12 207.91 147.51 210.33Q155.84 216.75 163.45 225.06M160.86 227.65Q152.55 220.04 146.13 211.71Q143.71 210.32 144.28 213.06Q150.22 221.73 154.89 231.99M151.63 233.65Q146.07 223.84 142.55 213.94Q140.67 211.87 140.37 214.65Q143.33 224.73 144.61 235.93M140.99 236.51Q138.74 225.46 138.45 214.95Q137.30 212.40 136.15 214.95Q135.86 225.46 133.61 236.51M129.99 235.93Q131.27 224.73 134.23 214.65Q133.93 211.87 132.05 213.94Q128.53 223.84 122.97 233.65M119.71 231.99Q124.38 221.73 130.32 213.06Q130.89 210.32 128.47 211.71Q122.05 220.04 113.74 227.65M111.15 225.06Q118.76 216.75 127.09 210.33Q128.48 207.91 125.74 208.48Q117.07 214.42 106.81 219.09M105.15 215.83Q114.96 210.27 124.86 206.75Q126.93 204.87 124.15 204.57Q114.07 207.53 102.87 208.81M102.29 205.19Q113.34 202.94 123.85 202.65Q126.40 201.50 123.85 200.35Q113.34 200.06 102.29 197.81M102.87 194.19Q114.07 195.47 124.15 198.43Q126.93 198.13 124.86 196.25Q114.96 192.73 105.15 187.17M106.81 183.91Q117.07 188.58 125.74 194.52Q128.48 195.09 127.09 192.67Q118.76 186.25 111.15 177.94M113.74 175.35Q122.05 182.96 128.47 191.29Q130.89 192.68 130.32 189.94Q124.38 181.27 119.71 171.01M122.97 169.35Q128.53 179.16 132.05 189.06Q133.93 191.13 134.23 188.35Q131.27 178.27 129.99 167.07M133.61 166.49Q135.86 177.54 136.15 188.05Q137.30 190.60 138.45 188.05Q138.74 177.54 140.99 166.49M144.61 167.07Q143.33 178.27 140.37 188.35Q140.67 191.13 142.55 189.06Q146.07 179.16 151.63 169.35M154.89 171.01Q150.22 181.27 144.28 189.94Q143.71 192.68 146.13 191.29Q152.55 182.96 160.86 175.35M163.45 177.94Q155.84 186.25 147.51 192.67Q146.12 195.09 148.86 194.52Q157.53 188.58 167.79 183.91M169.45 187.17Q159.64 192.73 149.74 196.25Q147.67 198.13 150.45 198.43Q160.53 195.47 171.73 194.19"],[0.9,3,"M127.80000000000001 201.5a9.5 9.5 0 1 1 19.0 0a9.5 9.5 0 1 1 -19.0 0"],[0.6,3,"M131.8 201.5a5.5 5.5 0 1 1 11.0 0a5.5 5.5 0 1 1 -11.0 0"],[1.4,2,"M480.99999999999994 201.5a46.3 46.3 0 1 1 92.6 0a46.3 46.3 0 1 1 -92.6 0"],[1.1,2,"M490.49999999999994 201.5a36.8 36.8 0 1 1 73.6 0a36.8 36.8 0 1 1 -73.6 0"],[0.7,3,"M486.79999999999995 201.5a40.5 40.5 0 1 1 81.0 0a40.5 40.5 0 1 1 -81.0 0"],[0.7,3,"M562.31 197.81Q551.26 200.06 540.75 200.35Q538.20 201.50 540.75 202.65Q551.26 202.94 562.31 205.19M561.73 208.81Q550.53 207.53 540.45 204.57Q537.67 204.87 539.74 206.75Q549.64 210.27 559.45 215.83M557.79 219.09Q547.53 214.42 538.86 208.48Q536.12 207.91 537.51 210.33Q545.84 216.75 553.45 225.06M550.86 227.65Q542.55 220.04 536.13 211.71Q533.71 210.32 534.28 213.06Q540.22 221.73 544.89 231.99M541.63 233.65Q536.07 223.84 532.55 213.94Q530.67 211.87 530.37 214.65Q533.33 224.73 534.61 235.93M530.99 236.51Q528.74 225.46 528.45 214.95Q527.30 212.40 526.15 214.95Q525.86 225.46 523.61 236.51M519.99 235.93Q521.27 224.73 524.23 214.65Q523.93 211.87 522.05 213.94Q518.53 223.84 512.97 233.65M509.71 231.99Q514.38 221.73 520.32 213.06Q520.89 210.32 518.47 211.71Q512.05 220.04 503.74 227.65M501.15 225.06Q508.76 216.75 517.09 210.33Q518.48 207.91 515.74 208.48Q507.07 214.42 496.81 219.09M495.15 215.83Q504.96 210.27 514.86 206.75Q516.93 204.87 514.15 204.57Q504.07 207.53 492.87 208.81M492.29 205.19Q503.34 202.94 513.85 202.65Q516.40 201.50 513.85 200.35Q503.34 200.06 492.29 197.81M492.87 194.19Q504.07 195.47 514.15 198.43Q516.93 198.13 514.86 196.25Q504.96 192.73 495.15 187.17M496.81 183.91Q507.07 188.58 515.74 194.52Q518.48 195.09 517.09 192.67Q508.76 186.25 501.15 177.94M503.74 175.35Q512.05 182.96 518.47 191.29Q520.89 192.68 520.32 189.94Q514.38 181.27 509.71 171.01M512.97 169.35Q518.53 179.16 522.05 189.06Q523.93 191.13 524.23 188.35Q521.27 178.27 519.99 167.07M523.61 166.49Q525.86 177.54 526.15 188.05Q527.30 190.60 528.45 188.05Q528.74 177.54 530.99 166.49M534.61 167.07Q533.33 178.27 530.37 188.35Q530.67 191.13 532.55 189.06Q536.07 179.16 541.63 169.35M544.89 171.01Q540.22 181.27 534.28 189.94Q533.71 192.68 536.13 191.29Q542.55 182.96 550.86 175.35M553.45 177.94Q545.84 186.25 537.51 192.67Q536.12 195.09 538.86 194.52Q547.53 188.58 557.79 183.91M559.45 187.17Q549.64 192.73 539.74 196.25Q537.67 198.13 540.45 198.43Q550.53 195.47 561.73 194.19"],[0.9,3,"M517.8 201.5a9.5 9.5 0 1 1 19.0 0a9.5 9.5 0 1 1 -19.0 0"],[0.6,3,"M521.8 201.5a5.5 5.5 0 1 1 11.0 0a5.5 5.5 0 1 1 -11.0 0"],[1.1,4,"M213 95L231 94L256 78L296 45C301 40 305 38.500 311 38.200C350 36 400 35.500 440 36C500 37 560 39.500 601 40"],[1.1,4,"M225 95.500C300 95 400 93 462 91.500C472 91 478 86 482.500 80C485 77 484.500 74 483 70C479 58 474 47 469 38.500"],[1.1,4,"M491 39.500C497 40.500 501 45 505 50L522 71C528 79 534 83.500 543 83.600L629 84.500"],[1.1,4,"M601 40L600 52L601 70L597 78L598 84"],[0.8,4,"M238 91L262 78M303 42C306 40.500 309 40 312 40L356 39.500L345 92M365 37L360 92M375 39.500L372 91M463 39L469 54L470 88"],[0.8,5,"M221 98C212 106 208 118 207.500 135C207 165 207 195 208 208C208.500 214 210 218 212 220"],[0.8,5,"M359 93C355 104 352.500 115 352.500 130C352.500 160 350.500 170 350 180C350 200 350 212 353 219"],[0.8,5,"M477 37C486 55 498 72 504 86C510 95 510 104 509 113C508 128 506 138 504 149"],[0.8,5,"M581 32L601 62L614 84"],[0.7,6,"M83 113C120 107 160 107.500 184 105C192 103 198 98 203 95.500"],[0.6,6,"M98 124C200 119 300 117.500 400 114.500C480 113 540 111 596 107C610 104 622 99 625 94"],[0.6,6,"M215 176C240 168 280 164 330 163C400 160 440 165 462 172M240 202C300 201 380 200 466 197"],[0.6,6,"M96 157C110 139 130 133 141 133C162 134 178 146 187 160M487 157C500 137 520 130 530 130C555 131 572 146 580 160"],[1.0,7,"M36 128C46 124 56 122 62 118C70 113 82 112 94 111C86 117 74 119 66 122C60 125 60 131 56 134L36 137ZM35 131L58 131M52 137L52 150L55 184M58 138L56 182C55 188 52 192 46 193L34 193M31 203L54 204L53 207L31 207"],[1.0,7,"M596 99L640 97.500L642 109L608 109C602 108 598 104 596 99ZM616 192L645 189L643 194C634 195 626 196 618 196Z"],[0.8,8,"M179 122L199 121.500L198 126C192 127 186 127 180 126.500ZM314 118L342 116.500L341 121C332 122.500 322 122.500 316 122ZM462 114.500L490 113L489 117C480 118.500 470 118.500 464 118Z"],[0.8,8,"M523 110C523 101 526 98 534 98L556 98C563 98 566 100 564 106C562 114 560 120 551 121L532 121.500C525 121 523 117 523 110Z"],[0.9,8,"M238 90C240 84 245 78 252 78C259 78 262 82 262 88L262 97L244 97C240 96 238 93 238 90ZM231 97C234 106 246 113 266 114C268 110 264 106 256 104L242 99"],[0.8,8,"M290 36L291 30L303 29.500M206 223L460 222L458 226L208 227Z"]];
const ART={car(){
  const k=6,w=670*k,h=270*k,mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,w,h);x.setTransform(k,0,0,k,0,0);x.lineCap=x.lineJoin='round';return x;};
  const ink=mk(),ord=mk(),hi=mk(),P=d=>new Path2D(d);
  // surfaces, from the ground up
  const f=(d,v)=>{hi.fillStyle=`rgb(${v},${v},${v})`;hi.fill(P(d));};
  f(CAR[0][2]+' L587.5 219H79.5L79.5 221C60 219.500 42 214 30 206Z',150);
  f('M213 95L231 94L256 78L296 45C301 40 305 38.500 311 38.200C350 36 400 35.500 440 36L469 38.500C474 47 479 58 483 70C484.500 74 485 77 482.500 80C478 86 472 91 462 91.500C400 93 300 95 225 95.500Z',90);
  f('M491 39.500C497 40.500 501 45 505 50L522 71C528 79 534 83.500 543 83.600L629 84.500L607 50L601 40Z',90);
  f(CAR.find(a=>a[1]===7)[2],205);
  for(const [x,b] of [[137.3,221],[527.3,219]]){hi.fillStyle='rgb(40,40,40)';hi.beginPath();hi.ellipse(x,204,58.5,57,0,Math.PI,0);hi.lineTo(x+58.5,222);hi.lineTo(x-58.5,222);hi.fill();hi.fillStyle='rgb(110,110,110)';hi.beginPath();hi.arc(x,201.5,46.3,0,7);hi.fill();hi.fillStyle='rgb(175,175,175)';hi.beginPath();hi.arc(x,201.5,36.8,0,7);hi.fill();}
  const el=document.createElementNS('http://www.w3.org/2000/svg','path');ord.lineCap='butt';
  for(const [lw,g,d] of CAR){ink.strokeStyle='#fff';ink.lineWidth=lw*.42;ink.stroke(P(d));
    for(const s of d.match(/M[^M]*/g)){el.setAttribute('d',s);const L=el.getTotalLength(),n=Math.max(2,Math.ceil(L/6));let a=el.getPointAtLength(0);ord.lineWidth=lw*.42+1.4;
      for(let i=1;i<=n;i++){const b=el.getPointAtLength(L*i/n),v=Math.round(12+235*(g+i/n)/9);ord.strokeStyle=`rgb(${v},${v},${v})`;ord.beginPath();ord.moveTo(a.x-(b.x-a.x)*.15,a.y-(b.y-a.y)*.15);ord.lineTo(b.x,b.y);ord.stroke();a=b;}}}
  const o=ink.getImageData(0,0,w,h),q=ord.getImageData(0,0,w,h).data,z=hi.getImageData(0,0,w,h).data;for(let i=0;i<o.data.length;i+=4){o.data[i+1]=q[i];o.data[i+2]=z[i];}
  ink.putImageData(o,0,0);return ink.canvas;}};
const LIB=String.raw`#version 300 es
precision highp float;
uniform vec2 R; uniform float p; uniform sampler2D B,T,C,A;
out vec4 o;
#define TAU 6.2831853
#define P (p*TAU)
const float S=.0042,RR=15.9;            // mark unit size, stroke radius
const vec2 MC=vec2(0.,.066);           // mark centre: a constant, the logo never moves
vec2 ga,gb,dl;                          // nearest stroke (ends) and offset to its axis
float seg(vec2 q,vec2 a,vec2 b,inout float m){vec2 w=b-a,v=q-a;float l=dot(w,w);v-=w*(l>0.?clamp(dot(v,w)/l,0.,1.):0.);float d=length(v);if(d<m){m=d;ga=a;gb=b;dl=v;}return m;}
// exact signed distance to the IM mark: two capsules and two dots
float mk(vec2 u){vec2 q=(u-MC)/S;float m=1e5;
 seg(q,vec2(-.5,34),vec2(-64.5,-34),m);seg(q,vec2(64.5,34),vec2(.5,-34),m);
 seg(q,vec2(-64.5,34),vec2(-64.5,34),m);seg(q,vec2(64.5,-34),vec2(64.5,-34),m);
 return (m-RR)*S;}
float aa(float d){return smoothstep(.75,-.75,d*R.y);}
float txt(vec2 u,float l){return textureLod(T,vec2(u.x/.6+.5,(u.y+.215)/.1+.5),l).r;}
float txt(vec2 u){return texture(T,vec2(u.x/.6+.5,(u.y+.215)/.1+.5)).r;}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float hu(int i,int s){uint v=uint(i)*747796405u+uint(s)*2891336453u+7u;v=((v>>((v>>28u)+4u))^v)*277803737u;return float((v>>22u)^v)/4294967296.;}
float vn(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(q);q=rot(.6)*q*2.03+7.1;a*=.5;}return s;}
vec2 lp(float r){return r*vec2(cos(P),sin(P));}      // closed path through noise = seamless loop
vec2 scr(vec2 u){return u*R.y/R+.5;}
vec3 bgs(vec2 u,float l){vec2 q=scr(u);q=1.-abs(1.-mod(q,2.));return textureLod(B,q,l).rgb;}
vec3 sp(float t){return exp(-pow((t-vec3(.2,.5,.8))/.19,vec3(2)));}
vec3 rain(float t){return (t<0.||t>1.)?vec3(0):sp(t)*smoothstep(0.,.12,t)*smoothstep(1.,.85,t)+vec3(.25,0,.35)*exp(-pow((t-.93)/.07,2.));}
// slab lens: bevelled front (n = how flat the face is), flat back
vec3 nrm(float n,float f,out float z){float t=clamp(length(dl)/RR,1e-4,.995);float k=1.-pow(t,n);z=f*pow(k,1./n);return normalize(vec3(dl/RR/t*f*pow(k,1./n-1.)*pow(t,n-1.),1.));}
vec2 slab(vec2 u,vec3 N,float z,float ior,float th){vec3 d=refract(vec3(0,0,-1),N,1./ior);return u+d.xy/-d.z*(z+th)*RR*S;}
// solid glass tube: true two-surface refraction
vec2 tube(vec2 u,float ior,float f,float D,out vec3 N){
 vec2 q=(u-MC)/S/RR,a=ga/RR,b=gb/RR;float t=min(length(dl)/RR,.995),z=sqrt(1.-t*t);
 vec3 X=vec3(q,z);N=normalize(vec3(dl/RR,z/f));vec3 d=refract(vec3(0,0,-1),N,1./ior),e=vec3(d.xy,d.z/f);
 float L=length(b-a);vec3 v=L>0.?vec3((b-a)/L,0):vec3(0),A=vec3(a,0);
 vec3 w=X-A;w-=v*dot(w,v);vec3 g=e-v*dot(e,v);float k=-2.*dot(w,g)/max(dot(g,g),1e-4);vec3 Y=X+e*k,n=w+g*k;
 float s=dot(Y-A,v);if(L>0.&&(s<0.||s>L)){vec3 c=s<0.?A:vec3(b,0);w=X-c;float bb=dot(w,e),cc=dot(w,w)-1.,aa_=dot(e,e);k=(-bb+sqrt(max(bb*bb-aa_*cc,0.)))/aa_;Y=X+e*k;n=Y-c;}
 vec3 M=normalize(vec3(n.xy,n.z/f)),r=refract(d,-M,ior);if(dot(r,r)<.1)r=reflect(d,-M);
 return u+(Y.xy-q+r.xy/max(-r.z,.22)*D)*RR*S;}
float bx(vec2 a,vec2 c,vec2 s,float b){vec2 q=abs(a-c)-s;return smoothstep(b,-b,max(q.x,q.y));}
// studio lights, swinging on a closed path
vec3 env(vec3 r,float sw){vec2 a=vec2(atan(r.x,r.z),asin(clamp(r.y,-1.,1.)));a.x-=sw;
 return vec3(1)*(2.6*bx(a,vec2(-.5,.95),vec2(.9,.13),.12)+1.6*bx(a,vec2(1.15,.1),vec2(.07,.7),.08)+.8*bx(a,vec2(-1.3,-.2),vec2(.05,.55),.1)+.35*bx(a,vec2(.2,-1.),vec2(1.1,.12),.2));}
float fr(vec3 N,float f0){return f0+(1.-f0)*pow(1.-N.z,5.);}
// colours are written as the sRGB values seen on screen
vec3 H(int h){return pow(vec3(h>>16&255,h>>8&255,h&255)/255.,vec3(2.2));}
float sq(float x){return x*x;}
// ---- liquid glass: clear flat face, light bends only in the bevel, hairline rim ----
// t: 0 at the edge, 1 where the face turns flat; ou: outward direction
float bend(float t,float ior,float th){float x=1.-clamp(t,0.,1.),s=x/sqrt(max(1.-x*x,.02));float a=atan(s*1.25),b=asin(sin(a)/ior);return tan(a-b)*th;}
vec3 bev(vec2 ou,float t){float x=1.-clamp(t,0.,1.);return normalize(vec3(ou*x/sqrt(max(1.-x*x,.01)),1.));}
// li: light direction in the frame, tint: rim light colour, lod: frost, lift: how much the body glows
vec3 glass(vec2 u,vec3 c,vec2 li,vec3 tint,float lod,float lift){
 float ds=mk(u+vec2(.0,.022)),d=mk(u);
 c*=1.-.34*exp(-max(ds,0.)*24.)*smoothstep(-.004,.012,d);                                   // contact shadow
 c+=c*.26*exp(-sq((mk(u+vec2(0,.026))-.006)/.016))*smoothstep(0.,.006,d);                   // light gathered under the glass
 float a=aa(d);if(a<=0.)return c;
 float e=clamp(-d/(RR*S),0.,1.),t=e/.62;vec2 ou=normalize(dl+1e-5);vec3 N=bev(ou,t),s=vec3(0),w=s;
 for(int i=0;i<9;i++){float k=float(i)/8.;vec3 q=sp(k);s+=q*bgs(u-ou*bend(t,1.36+.20*k,.105),lod);w+=q;}
 s/=w;
 float f=pow(1.-N.z,2.2);
 s=s*(1.03+.10*lift)+tint*lift*(.035+.10*sq(1.-min(t,1.)));
 s+=bgs(u+ou*(.05+.16*(1.-e)),2.5)*f*.75;                                                   // surroundings mirrored in the bevel
 s*=1.-.30*exp(-sq((t-.30)/.16))*(.5-.5*dot(ou,li));                                        // thickness, on the side away from light
 float g=dot(ou,li),h=pow(max(g,0.),2.5)+.70*pow(max(-g,0.),4.);
 float px=1./(R.y*RR*S),r1=.020+px*.8;
 s+=tint*exp(-sq((e-r1)/(.017+px*.7)))*(.22+1.45*h);                                         // hairline
 s+=tint*exp(-sq((e-.13)/.085))*pow(max(g,0.),5.)*.55;                                       // soft gloss inside the bevel
 s+=tint*exp(-sq((t-.96)/.05))*(.012+.07*pow(max(-g,0.),2.));                                // where the bevel meets the face
 return mix(c,s,a);}
// solid crystal: light crosses two curved surfaces, so the scene turns over inside
vec3 crystal(vec2 u,vec3 c,vec2 li,vec3 tint,float f,float D,float lod,float lift){
 float d=mk(u);c*=1.-.32*exp(-max(mk(u+vec2(0,.022)),0.)*24.)*smoothstep(-.004,.012,d);c+=c*.30*exp(-sq((mk(u+vec2(0,.026))-.006)/.016))*smoothstep(0.,.006,d);
 float a=aa(d);if(a<=0.)return c;vec3 N,s=vec3(0),w=s;for(int i=0;i<9;i++){float k=float(i)/8.;vec3 z=sp(k);s+=z*bgs(tube(u,1.41+.13*k,f,D,N),lod);w+=z;}s/=w;
 float e=-d/(RR*S),F=fr(N,.05);vec2 ou=normalize(dl+1e-5);float g=dot(ou,li);
 s=s*1.05+tint*lift*.05;s+=bgs(u+ou*(.06+.20*(1.-e)),2.5)*F*.9;s+=env(reflect(vec3(0,0,-1),N),li.x*.6)*tint*(.08+.35*fr(N,0.));
 s*=1.-.28*exp(-sq((e-.22)/.12))*(.5-.5*g);
 s+=tint*exp(-sq((e-.028)/.020))*(.22+1.15*pow(max(g,0.),2.5)+.75*pow(max(-g,0.),4.));s+=tint*exp(-sq((e-.13)/.075))*pow(max(g,0.),6.)*.45;
 return mix(c,s,a);}
vec3 bg4(vec2 u){vec2 h=vec2(.375,.125)/R.y;return (bgs(u+h,0.)+bgs(u-h,0.)+bgs(u+vec2(-h.y,h.x),0.)+bgs(u+vec2(h.y,-h.x),0.))*.25;}
// noise that streams along v, n times per loop, with no seam
float flow(vec2 q,vec2 v,float n){float a=fract(p*n),b=fract(p*n+.5);return mix(vn(q-v*a),vn(q-v*b+9.3),abs(2.*a-1.));}
// smooth liquid folding: every term closes on the loop
vec2 fold2(vec2 q,float k,float n){for(int i=1;i<5;i++){float f=float(i);q+=k/f*vec2(sin(q.y*1.7*f+P*n+f*1.3),sin(q.x*1.5*f-P*n+f*2.1));}return q;}
// solid, matte mark (no glass): soft tube with a real shadow
vec3 solid(vec2 u,vec3 c,vec3 L,vec3 lo,vec3 hi,float flat_,float sh){float s=0.;for(int i=1;i<11;i++){float f=float(i)/10.;s=max(s,smoothstep(.004+.020*f,-.008,mk(u+L.xy*f*.10))*(1.-.6*f));}
 float d=mk(u),a=aa(d);c*=1.-sh*s*(1.-a);if(a<=0.)return c;float t=min(length(dl)/RR,.999),e=1.-t;float b=pow(t,flat_);vec3 N=normalize(vec3(normalize(dl+1e-5)*b,sqrt(max(1.-b*b,.0))+.05));
 float df=max(dot(N,normalize(L)),0.);vec3 q=mix(lo,hi,pow(df,.8))+vec3(1.)*pow(max(dot(N,normalize(normalize(L)+vec3(0,0,1))),0.),70.)*.25;q+=bgs(u+N.xy*.16,3.)*pow(1.-N.z,2.)*.45;return mix(c,q,a);}
// polished solid: a curved mirror that takes its colour from whatever moves behind it
vec3 chrome(vec2 u,vec3 c,vec2 li,vec3 tint,float amt,float lod,float lift){float d=mk(u);c*=1.-.42*exp(-max(mk(u+vec2(-.004,.020)),0.)*26.)*smoothstep(-.004,.012,d);float a=aa(d);if(a<=0.)return c;
 float t=min(length(dl)/RR,.999),e=1.-t,b=pow(t,1.35);vec2 ou=normalize(dl+1e-5);vec3 N=normalize(vec3(ou*b,sqrt(1.-b*b)+.03)),q=reflect(vec3(0,0,-1),N);
 vec3 s=bgs(u*.75+q.xy*amt,lod)*.75+bgs(u-q.xy*amt*.45+vec2(0,.12),lod+1.5)*.45;float g=dot(ou,li),up=q.y*.75-q.x*.35;
 s*=.62+.75*smoothstep(-.75,.75,up);s+=tint*lift*(.10+.42*smoothstep(-.1,.95,up)+.16*smoothstep(-.35,-.95,up));s*=1.-.50*exp(-sq((up+.16)/.15));
 s+=tint*env(q,li.x*.6)*.42;s+=tint*exp(-sq((e-.03)/.022))*(.10+.9*pow(max(g,0.),2.5)+.35*pow(max(-g,0.),4.));return mix(c,s,a);}
float tbox(vec2 u,float w){return smoothstep(w,.0,length(max(abs(u+vec2(0,.215))-vec2(.11,.012),0.)));}
// coloured light living inside the glass, cool on one side and warm on the other
vec3 lit(vec2 u,vec3 c,vec3 l,vec3 r_,float k){float d=mk(u),a=aa(d);if(a<=0.)return c;float e=clamp(-d/(RR*S),0.,1.);vec2 o=normalize(dl+1e-5);vec3 q=mix(l,r_,smoothstep(-.25,.28,u.x+.10*sin(P)));
 return c+a*k*(q*(pow(1.-e,2.)*(.40+.80*max(dot(o,vec2(.3,-.95)),0.))+.18)+.26*pow(.5+.5*sin(dot(u,vec2(5.,5.4))-P*2.),12.)*smoothstep(0.,.4,e));}
vec2 FC(){return gl_FragCoord.xy;}
// drafting line: half width w in frame units, never thinner than the screen can show
float ln(float d,float w){float q=w*R.y;return clamp(max(q,.5)-abs(d)*R.y+.5,0.,1.)*min(1.,q/.5);}
float sg(vec2 u,vec2 a,vec2 b,out float t){vec2 w=b-a,v=u-a;t=clamp(dot(v,w)/dot(w,w),0.,1.);return length(v-w*t);}
// a line that is drawn, held, then lifted, once per loop
float dw(vec2 u,vec2 a,vec2 b,float w,float o_,float ds){float t,d=sg(u,a,b,t),f=fract(p+o_),i=smoothstep(.0,.24,f),j=smoothstep(.72,.98,f);float L=length(b-a),k=ds>0.?step(.28,abs(fract(t*L/ds)-.5)*2.*step(.12,abs(fract(t*L/ds)))):1.;
 return ln(d,w)*step(t,i)*step(j,t)*k+(exp(-length(u-mix(a,b,i))*150.)*.7*step(i,.995)*step(.005,i)+exp(-length(u-mix(a,b,j))*150.)*.7*step(.005,j)*step(j,.995))*1.2;}
uniform float sf;
#define U ((gl_FragCoord.xy-.5*R)/R.y+vec2(sf,0.))
`;
const POST=String.raw`uniform float bl,ex,gr;
vec4 cub(float v){vec4 n=vec4(1,2,3,4)-v,s=n*n*n;float x=s.x,y=s.y-4.*s.x,z=s.z-4.*s.y+6.*s.x;return vec4(x,y,z,6.-x-y-z)/6.;}
vec3 bic(vec2 u,float l){vec2 z=vec2(textureSize(C,int(l)));vec2 q=u*z-.5,f=fract(q);q-=f;vec4 x=cub(f.x),y=cub(f.y);vec4 c=q.xxyy+vec2(-.5,1.5).xyxy,s=vec4(x.xz+x.yw,y.xz+y.yw),k=(c+vec4(x.yw,y.yw)/s)/z.xxyy;float a=s.x/(s.x+s.y),b=s.z/(s.z+s.w);
 return mix(mix(textureLod(C,k.yw,l).rgb,textureLod(C,k.xw,l).rgb,a),mix(textureLod(C,k.yz,l).rgb,textureLod(C,k.xz,l).rgb,a),b);}
void main(){vec2 q=gl_FragCoord.xy/R;vec3 c=textureLod(C,q,0.).rgb;float k=log2(R.y/540.);
 vec3 g=vec3(0);for(int i=2;i<7;i++)g+=bic(q,float(i)+k)*.2;
 c+=g*bl;c*=ex;
 vec3 k0=vec3(.62);c=mix(c,k0+(1.-k0)*tanh((c-k0)/(1.-k0)),step(k0,c));                     // straight colour, soft shoulder
 c=pow(clamp(c,0.,1.),vec3(1./2.2));
 float n=h1(gl_FragCoord.xy+floor(p*240.)*7.13),m=h1(gl_FragCoord.xy*1.37+floor(p*240.)*3.7);
 c+=(n+m-1.)*(gr+1.4/255.);
 o=vec4(c,1);}
`;
const IDEAS=[{en:"Dusk Waves",ar:"",bloom:0.16,exp:1.0,gr:0.012,n:0,loop:20,art:"",src:String.raw`//loop 20
float hw(vec2 u){vec2 q=fold2(u*vec2(.80,1.15)+vec2(.4,.1),.46,1.);return q.x*1.25+q.y*1.9;}
vec3 bg(vec2 u){float e=.004,h=hw(u);vec2 g=vec2(hw(u+vec2(e,0))-h,hw(u+vec2(0,e))-h)/e;float w=.5+.5*sin(h*1.55-P*2.),v=.5+.5*sin(h*.8+u.x*1.1+P+1.);     // bands of dusk light roll through the frame
 vec3 c=mix(H(0x120B2E),H(0x4A2A8C),smoothstep(.0,.38,w));c=mix(c,H(0xD8487E),smoothstep(.34,.62,w)*.95);c=mix(c,H(0xFF8A4A),smoothstep(.58,.82,w));c=mix(c,H(0xFFE3B4),smoothstep(.84,1.,w)*.85);
 c=mix(c,mix(H(0x0C0A22),H(0x2F62D8),smoothstep(.2,.95,w)),smoothstep(.45,.95,v)*.88);float l=dot(normalize(vec3(-g*.16,1.)),normalize(vec3(-.5,.6,.7)));return c*(.62+.62*l);}
vec3 fg(vec2 u){vec3 c=crystal(u,bgs(u,0.),normalize(vec2(-.7+.45*sin(P),.75)),H(0xFFF1E6),.70,5.0,.8,1.0);c*=1.-.35*smoothstep(0.,.5,txt(u-vec2(0,-.002),5.5));return mix(c,vec3(.98),txt(u));}
`},
{en:"Steel Dunes",ar:"",bloom:0.1,exp:1.0,gr:0.005,n:0,loop:16,art:"",src:String.raw`// dunes of cloth: silk hills glide past, far ones sink into the mist and out of focus
float rg(float x,float L,float s){x*=TAU/L;return .60*sin(x+s)+.30*sin(2.*x+s*2.3)+.10*sin(3.*x+s*4.1);}
float cl(vec2 q,float L,float s){float x=q.x*TAU/L,w=q.y*5.+.9*sin(x+s)+.5*sin(2.*x+s*1.7);                                              // drape: folds fall from each crest
 return .55*sin(2.*x+w*1.6+s)+.26*sin(3.*x-w*2.6+1.2*sin(w+x)+s*2.)+.10*sin(5.*x+w*4.4+1.3*sin(2.*x+w));}
void hill(inout vec3 c,vec2 u,float y0,float A,float L,float s,float n,vec3 hi,vec3 lo,float fog,float bl,float dp){float x=u.x+L*p*n,d=y0+A*rg(x,L,s)-u.y;c=mix(c,H(0xDDE4EC),.30*exp(-max(-d,0.)*13.)*fog);if(d<-bl)return;
 vec2 q=vec2(x,d);float e=.006+bl*.5,h=cl(q,L,s);vec2 g=vec2(cl(q+vec2(e,0),L,s)-h,cl(q+vec2(0,e),L,s)-h)/e*dp*smoothstep(-.02,.10,d);g.x+=(rg(x+.02,L,s)-rg(x-.02,L,s))/.04*A*.9*exp(-max(d,0.)*5.);
 vec3 N=normalize(vec3(-g.x,g.y+.25*exp(-max(d,0.)*12.),1.)),l=normalize(vec3(-.62+.35*sin(P),.55,.62));float df=max(dot(N,l),0.),sh=pow(max(dot(N,normalize(l+vec3(0,0,1))),0.),16.);
 vec3 m=mix(lo,hi,smoothstep(.15,.95,df));m+=H(0xEAF2FB)*sh*.34+hi*pow(1.-N.z,2.)*.35;m*=1.+.03*(vn(vec2(x*260.,d*70.))-.5)*(1.-fog);m=mix(m,lo*.72,smoothstep(.05,.45,d)*.45);
 m=mix(m,H(0xCBD5E0),clamp(fog+.30*smoothstep(.0,.30,d)*(.15+fog),0.,.93));c=mix(c,m,smoothstep(-bl,bl,d));}
vec3 bg(vec2 u){float v=.6*flow(vec2(u.x*1.3,u.y*4.),vec2(-2.,0.),1.)+.4*flow(vec2(u.x*2.9,u.y*9.),vec2(-3.4,0.),1.);vec3 c=mix(H(0xDCE1E8),H(0x93A5BA),smoothstep(-.05,.30,u.y));c=mix(c,H(0x4F6A87),smoothstep(.20,.58,u.y));c=mix(c,H(0xE9EDF2),smoothstep(.42,.9,v)*.50*smoothstep(-.1,.2,u.y));
 hill(c,u,-.01,.050,1.5,1.2,1.,H(0xC3CFDD),H(0x9DB0C6),.70,.026,.05);
 hill(c,u,-.10,.080,2.2,4.4,1.,H(0xB4C5D9),H(0x6F8AAB),.34,.010,.09);
 hill(c,u,-.21,.115,3.2,2.7,1.,H(0xAFC3DB),H(0x345684),.08,.004,.11);
 hill(c,u,-.39,.105,4.6,5.6,1.,H(0x93ADCD),H(0x1F3B66),.0,.018,.13);
 float m=.55*flow(vec2(u.x*1.6,u.y*3.2),vec2(-2.4,.3),1.)+.45*flow(vec2(u.x*3.7,u.y*7.),vec2(-4.,.5),2.);return mix(c,H(0xE3E9F0),smoothstep(.35,.95,m)*.36*exp(-sq((u.y+.10)/.11)));}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b=mix(b,bgs(u,4.)*.70,tbox(u,.06)*.85);vec3 c=crystal(u,b,normalize(vec2(-.6+.6*sin(P),.8)),H(0xF4F9FF),.78,5.6,.6,1.0);return mix(c,vec3(.99),txt(u));}
`},
{en:"Stardust",ar:"",bloom:0.22,exp:1.0,gr:0.004,n:560000,loop:16,art:"",src:String.raw`//points 560000
// silk folds: the light that travels over the mark
float fold(vec2 v,out float cr){float a=v.x*3.1-v.y*4.2+1.5*sin(v.y*6.+P)+1.2*sin(v.x*5.-P+1.)-P,b=v.x*4.3+v.y*3.1+1.3*sin(v.x*7.+P+2.);
 float f=.5+.5*sin(a*2.),g=.5+.5*sin(b*1.4+2.);cr=pow(f,14.)+.7*pow(g,18.);return f*.6+g*.4;}
vec3 bg(vec2 u){float d=mk(u);vec3 c=H(0x050608);c+=H(0x31506E)*(exp(-dot((u-vec2(.42,.10))*vec2(.8,1.5),(u-vec2(.42,.10))*vec2(.8,1.5))*4.)*.30)+H(0x5A3426)*exp(-dot(u-vec2(-1.15,-.5),u-vec2(-1.15,-.5))*3.5)*.10;return c;}
void pt(int id,out vec2 q,out float s,out vec3 c){float a=hu(id,1),b=hu(id,2),k=hu(id,3),m=hu(id,4);
 // home: an even spread inside the four pieces
 vec2 A=vec2(-.5,34),B=vec2(-64.5,-34);float w=k*2.72;if(w>1.18){A.x+=65.;B.x+=65.;}if(w>2.36){A=B=vec2(-64.5,34);}if(w>2.54){A=B=vec2(64.5,-34);}
 vec2 x=length(A-B)>0.?normalize(A-B):vec2(0,1),n=vec2(-x.y,x.x);float L=length(A-B)*.5;
 vec2 g=vec2((a*2.-1.)*(L+RR),(b*2.-1.)*RR);if(length(vec2(max(abs(g.x)-L,0.),g.y))>RR){s=0.;q=vec2(9);c=vec3(0);return;}
 vec2 v=((A+B)*.5+x*g.x+n*g.y)*S;float e=1.-length(vec2(max(abs(g.x)-L,0.),g.y))/RR,cr,f=fold(v,cr);
 vec3 col=mix(H(0x8E99A6),H(0x5FA6DC),smoothstep(.30,.75,.5+.5*sin(v.x*6.+v.y*5.+P)));col=mix(col,H(0xF0EDE4),smoothstep(.5,1.4,cr));
 float br=.030+.12*f*f+.30*cr+.22*exp(-e*9.);
 float gu=pow(.5+.5*sin(v.x*7.+v.y*4.-P*2.),3.);q=v+MC+(.0014+.006*gu)*vec2(sin(P*2.+m*40.),cos(P*3.+m*40.));s=.62+.6*m;
 // a few grains leave with the wind and fade
 if(m>.52){float l=fract(p*(1.+floor(a*3.))+b),r=l*l*(3.-2.*l);float sd=v.x>-.20||hu(id,8)>.30?1.:-1.;vec2 fl=vec2(sd*(.05+(sd>0.?.95:.22)*sq(hu(id,5))),.035*sin(v.y*24.+P)+.05*(hu(id,6)-.4));
  fl.y+=.16*sin(v.x*5.+P)*sq(hu(id,9));q+=fl*r+vec2(.02*cos(l*9.+m*6.),.075*sin(q.x*7.+l*5.-P*2.))*r;br*=smoothstep(0.,.06,l)*pow(1.-l,1.6)*(.7+1.9*gu);br+=.055*(1.-l)*smoothstep(0.,.1,l);s*=1.+.7*hu(id,7);col=mix(col,sd>0.?H(0x6FB2E8):H(0xE8A37C),l*.8);}
 c=col*br*.95;}
// a light that runs around the rim of each piece, with a long tail
float lap(vec2 g,float L){float T=4.*L+TAU*RR,s;if(abs(g.x)<=L)s=g.y>0.?g.x+L:2.*L+3.14159*RR+(L-g.x);else if(g.x>L)s=2.*L+RR*(1.5708-atan(g.y,g.x-L));else s=4.*L+3.14159*RR+RR*(1.5708-atan(-g.y,-(g.x+L)));return s/T;}
vec3 rim(vec2 u){vec2 v=(u-MC)/S,ax=normalize(vec2(64,68));vec3 o=vec3(0);for(int i=0;i<4;i++){vec2 m=i==0?vec2(-64.5,34):i==1?vec2(-32.5,0):i==2?vec2(32.5,0):vec2(64.5,-34);float L=(i==1||i==2)?46.69:.0;vec2 w=v-m,g=vec2(dot(w,ax),dot(w,vec2(-ax.y,ax.x)));
 float d=length(vec2(max(abs(g.x)-L,0.),g.y))-RR;if(d>14.)continue;float t=lap(g,L)+float(i)*.27,k=fract(p-t),k2=fract(p-t+.5);
 float a=exp(-k*7.)*smoothstep(0.,.012,k)*smoothstep(1.,.9,k),b=exp(-k2*9.)*smoothstep(0.,.012,k2)*smoothstep(1.,.9,k2);
 float ln=exp(-sq((d+.45)/.62)),T=4.*L+TAU*RR,h=min(k,1.-k)*T,h2=min(k2,1.-k2)*T;float r=length(vec2(h,d+.4)),r2=length(vec2(h2,d+.4)),en=smoothstep(14.,5.,d);
 o+=(mix(H(0x4FA8F0),H(0xFFFFFF),exp(-k*16.))*a*2.6+mix(H(0xE8703A),H(0xFFE6CC),exp(-k2*18.))*b*1.7)*ln;
 o+=(H(0xBFE0FF)*(exp(-r/1.6)*1.3+exp(-r/5.5)*.32)+H(0xFFB080)*(exp(-r2/1.6)*.9+exp(-r2/5.)*.20))*en;}return o;}
vec3 fg(vec2 u){vec3 c=bgs(u,0.);float d=mk(u),a=aa(d);
 if(a>0.){float e=-d/(RR*S),cr,f=fold(u-MC,cr);vec2 ou=normalize(dl+1e-5);vec2 li=normalize(vec2(sin(P),.8));float g=dot(ou,li);
  vec3 s=mix(H(0x07090C),H(0x27405A),f*f)*.8+H(0xBFD2E4)*cr*.16;s+=H(0xEAF2FA)*exp(-sq((e-.03)/.022))*(.16+.8*pow(max(g,0.),3.)+.4*pow(max(-g,0.),4.));c=mix(c,s,a);}
 c+=rim(u);
 return mix(c,H(0xDDE3EA),txt(u));}
`},
{en:"Ember Horizon",ar:"",bloom:0.2,exp:1.0,gr:0.008,n:5000,loop:16,art:"",src:String.raw`//points 5000
const vec2 O=vec2(0,.012);const float RL=.455;
vec3 scene(vec2 u){vec3 c=mix(H(0x0B1022),H(0x15203F),smoothstep(-.6,.5,u.y));vec2 v=u-vec2(.62+.10*sin(P),-1.0+.03*cos(P));float y=length(v)-.80,t=atan(v.x,v.y);
 float n=.5*flow(vec2(t*7.,y*5.),vec2(1.5,2.6),4.)+.3*flow(vec2(t*15.+3.,y*11.),vec2(2.,4.),5.)+.2*flow(vec2(t*31.,y*23.),vec2(3.,6.),6.),m=flow(vec2(t*19.,y*9.),vec2(4.,4.),6.);                                   // gas streams off the edge
 c+=H(0xF0592C)*exp(-max(y,0.)/(.045+.13*n*n))*(.16+.55*n*n)*smoothstep(-.02,.02,y);c+=H(0x35557E)*exp(-sq((y-.20)/.17))*.34*(.5+n);
 for(int i=0;i<2;i++){float k=fract(p*2.+float(i)*.5),x=t-mix(-1.25,1.05,k),w=pow(sin(k*3.14159),.7);                       // sunrise runs along the horizon
  c+=(H(0xFF7A3E)*exp(-abs(x)*3.2)*exp(-sq(y/.11))*.95+H(0xFFE6CE)*exp(-sq(x/.20))*exp(-sq(y/.020))*2.4+H(0xFFB070)*exp(-length(vec2(x,y*1.3))*7.)*.75)*w;}
 c+=H(0xFFB48A)*exp(-sq(y/.008))*.5*exp(-abs(t+.1)*1.5);{vec3 b=mix(H(0x5A2230),H(0x141B38),smoothstep(.0,-.30,y));b+=H(0xFF8A4E)*exp(min(y,0.)/.050)*.42+H(0xC04A3A)*exp(min(y,0.)/.16)*.22*(.6+.8*m);c=mix(b,c,smoothstep(-.075,.018,y));}c+=H(0xC24A22)*smoothstep(.0,-.25,y)*smoothstep(-.5,-.1,y)*pow(m,3.)*.10;
 c+=H(0x3E6AAE)*exp(-sq((u.y-.55)/.25))*(.15+.9*sq(.65*flow(vec2(u.x*1.4,u.y*2.6),vec2(1.8,.0),2.)+.35*flow(vec2(u.x*3.4,u.y*6.),vec2(3.,.0),3.)));return c;}
vec3 bg(vec2 u){return scene(u);}
void pt(int id,out vec2 q,out float s,out vec3 c){float a=hu(id,1),b=hu(id,2),k=hu(id,3),l=.5;vec2 v;float r=.83+1.25*b,t=mix(-1.5,1.3,a)+.018*sin(P+k*40.);if(k<.12){l=fract(b*7.+p);r=.80+.34*l;t=mix(-.9,.9,a)+.05*l;b=l*.3;}q=vec2(.62,-1.)+r*vec2(sin(t),cos(t));                // dust in orbit
 s=.7+2.4*pow(k,8.);c=mix(H(0xFFB48A),H(0x9FBEE4),smoothstep(.0,.35,b))*(.14+.9*pow(k,7.))*sin(l*3.14159)*(1.-.5*b)*(.55+.45*sin(P*(1.+floor(a*3.))+b*60.));if(mk(q)<0.)c*=.25;}
vec3 fg(vec2 u){vec3 c=crystal(u,bgs(u,0.),normalize(vec2(.6*sin(P),1.)),H(0xEAF2FC),.85,9.,1.,.45);float d=mk(u),a=aa(d);if(a>0.){float e=-d/(RR*S);vec2 ou=normalize(dl+1e-5);float up=max(dot(ou,normalize(vec2(-.5+.5*sin(P),1.))),0.),pl=max(dot(ou,normalize(vec2(.62,-.62)-u)),0.);
  c+=a*(H(0x8FBCEB)*up*up*exp(-e*2.6)*.75+H(0xFF9465)*pl*pl*exp(-e*2.8)*1.1+H(0xFFFFFF)*pow(up,6.)*exp(-sq((e-.16)/.07))*.35);vec3 pr=vec3(0);for(int i=0;i<7;i++){float k=float(i)/6.;pr+=sp(k)*exp(-sq((e-.05-.13*k)/.035));}c+=a*pr*.22*pow(.5+.5*sin(atan(ou.y,ou.x)*2.-P),3.);}return mix(c,vec3(.93),txt(u));}
`},
{en:"Light Beam",ar:"",bloom:0.28,exp:1.0,gr:0.005,n:0,loop:16,art:"",src:String.raw`float CX(){return .10+.62*sin(P);}
float cv(float x){return -.300+.075*sin(x*1.7+P)+.045*sin(x*3.1-P*2.+1.)+.035*sin(P);}
vec3 bg(vec2 u){float cx=CX(),y=u.y-cv(u.x),y2=u.y-cv(u.x*.8+1.7)-.10-.05*sin(P+2.),dx=u.x-cx,n=.6*flow(u*vec2(1.2,1.7),vec2(.8,.9),2.)+.4*flow(u*vec2(2.7,3.6),vec2(-1.2,1.6),2.);
 vec3 c=mix(H(0x5B5C80),H(0x7C7A9C),smoothstep(-1.1,.3,-u.x+.4*u.y+.3*sin(P)));c=mix(c,H(0x4C5279),smoothstep(-.05,.6,u.y+.12*u.x));c=mix(c,H(0x8F7C9E),smoothstep(.35,.85,n)*.45);
 float w=.055+.050*n,a1=.30+.95*exp(-sq(dx/.52));                                          // no line any more: light swells and rolls like warm mist
 c=mix(c,H(0xC97F92),exp(-sq(y2/.21))*.55*(.4+n));c=mix(c,H(0xF08C6C),exp(-sq(y/(w*2.9)))*.88*min(a1,1.));c+=H(0xFFB184)*exp(-sq(y/(w*1.7)))*.42*a1;c+=H(0xFFEBCB)*exp(-sq(y/w))*exp(-sq(dx/.36))*.95;
 c+=H(0xFF9A78)*exp(-length(vec2(dx*.8,y*1.25))*3.6)*.34;c=mix(c,H(0x5A5784),smoothstep(-.06,-.34,y)*.55);return c;}
vec3 fg(vec2 u){float cx=CX();vec3 b=bgs(u,0.);b=mix(b,bgs(u,4.)*vec3(.50,.46,.56),tbox(u,.075)*.85);vec3 c=crystal(u,b,normalize(vec2(-.45,.9)),H(0xF3EAF6),.74,5.4,.8,1.1);float d=mk(u),a=aa(d);
 if(a>0.){float e=-d/(RR*S);vec2 ou=normalize(dl+1e-5),lv=vec2(cx,cv(cx))-u;float g=max(dot(ou,normalize(lv)),0.),fa=exp(-length(lv)*1.35);
  vec3 s=H(0xFFA070)*fa*(exp(-sq((e-.03)/.028))*pow(g,2.)*2.2+exp(-e*3.6)*pow(g,2.)*.8);                    // the beam lights the glass from below
  c+=s*a;}
 return mix(c,vec3(.95),txt(u));}
`},
{en:"Soft Fold",ar:"",bloom:0.05,exp:1.0,gr:0.007,n:0,loop:16,art:"",src:String.raw`vec3 bg(vec2 u){float t=P*1.;vec2 q=fold2(u*vec2(.55,.75),.30,1.);float a=q.x+.45*q.y;                                       // one wide fold instead of a stack of edges
 vec3 c=mix(H(0xA8D4E8),H(0x5B74CC),smoothstep(-.8,.7,a+.25*sin(t)));c=mix(c,H(0x4238A0),smoothstep(.10,.75,.5*q.y+.25*q.x+.18*sin(P+2.)));c=mix(c,H(0xE6CDEC),smoothstep(.35,-.35,abs(q.y*1.3+.25-.22*sin(q.x*2.-P*2.))-.1)*.75);
 float y=-.06+.30*sq(u.x-.55-.28*sin(P))-.22*u.x+.07*sin(u.x*2.4-P*2.),d=y-u.y;vec3 k=mix(H(0xF3E4F4),H(0x8FB4F2),smoothstep(0.,.20,d));k=mix(k,H(0x5A62CC),smoothstep(.12,.50,d+.10*sin(u.x*2.-P)));
 c*=1.-.22*exp(-max(-d,0.)*9.)*smoothstep(.05,-.03,d);return mix(c,k,smoothstep(-.012,.030,d));}
vec3 fg(vec2 u){vec3 c=crystal(u,bgs(u,0.),normalize(vec2(-.7+.6*sin(P),.8)),H(0xFFFFFF),.70,4.8,1.,1.);c*=1.-.25*smoothstep(0.,.5,txt(u-vec2(0,-.002),5.5));return mix(c,vec3(.99),txt(u));}
`},
{en:"Space White",ar:"",bloom:0.03,exp:1.0,gr:0.004,n:0,loop:16,art:"",src:String.raw`float gd(vec2 u,float w){vec2 g=abs(fract((u-vec2(0,.066))/.1568-vec2(0,p*5.)+.5)-.5)*.1568;return max(smoothstep(w*1.6,w*.4,g.x),smoothstep(w*1.6,w*.4,g.y));}
vec3 bg(vec2 u){float s=u.x*.62-u.y*.95+.10*sin(P)+.05*sin(u.x*2.4+P+1.);vec3 c=mix(H(0xF1F0EC),H(0xC9CCD2),smoothstep(-.75,.10,s));c=mix(c,H(0x8E99A6),smoothstep(.05,.62,s));c=mix(c,H(0x4B515B),smoothstep(.45,1.15,s));
 c+=.10*exp(-sq((s+.10-.42*sin(P))/.16));                                                     // a window of light crosses the wall
 float l=gd(u,max(.85/R.y,.0011));
 return mix(c,c*.50,l*.72);}
vec3 fg(vec2 u){vec3 c=crystal(u,bgs(u,0.),normalize(vec2(-.7+.5*sin(P),.8)),vec3(1.),.66,4.6,2.2,.8);
 float d=mk(u),a=aa(d);if(a>0.){float e=-d/(RR*S);vec2 ou=normalize(dl+1e-5),D=dl;float t=min(length(D)/RR,1.);                 // the rod flips and stretches the climbing lines
  float l=0.,w=0.;for(int i=0;i<7;i++){float x=float(i)/6.-.5,k=1.50+.55*t*t+.16*x,g=exp(-x*x*7.);l+=g*gd(u-D*S*k,max(.7/R.y,.0010));w+=g;}   // finer line, higher index, a breath of frost
  vec2 xa=gb-ga;float cp=length(xa)>1.?smoothstep(.34,.0,abs(dot(D,normalize(xa)))/RR):1.;l*=cp;c=mix(c,bgs(u-D*S*1.5,3.4),a*.42);c*=1.-a*.60*l/w*smoothstep(1.,.75,t);c+=a*H(0xF08A5C)*exp(-sq((e-.07)/.035))*pow(max(dot(ou,normalize(vec2(.4*sin(P),-1.))),0.),6.)*.55;}
 return mix(c,H(0x2A2C30),txt(u));}
`},
{en:"Iris Dark",ar:"",bloom:0.08,exp:1.0,gr:0.006,n:0,loop:16,art:"",src:String.raw`float hw(vec2 u){vec2 q=fold2(u*vec2(.95,1.3)+vec2(1.7,.6),.55,1.);return .5+.5*sin(q.x*1.5+q.y*1.2-P*2.)+.35*sin(q.y*1.9-q.x*.7+P);}
vec3 bg(vec2 u){float e=.004,h=hw(u);vec2 g=vec2(hw(u+vec2(e,0))-h,hw(u+vec2(0,e))-h)/e;vec3 N=normalize(vec3(-g*.42,1.)),L=normalize(vec3(-.5,.65,.6));float th=h*.85+N.x*.55-N.y*.35+.10*sin(P);        // thin film colour, like oil on pearl
 float q=.5+.5*sin(th*TAU*.75),z=.5+.5*sin(th*TAU*.75+1.9);
 vec3 k=mix(H(0x070C1A),H(0x12335C),smoothstep(.05,.70,q));k=mix(k,H(0x3F7FB0),smoothstep(.62,1.,q)*.80);k=mix(k,H(0x3A2F6E),smoothstep(.45,1.,z)*.55);k=mix(k,H(0xE88A62),smoothstep(.80,1.,z*.75+q*.30)*.60);
 float df=max(dot(N,L),0.),s=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),26.),f=pow(1.-N.z,2.);return k*(.45+.75*df)+H(0xCFE4F6)*s*.42+H(0x6FA0E8)*f*.38;}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b*=1.-.40*tbox(u,.06);vec3 c=crystal(u,b,normalize(vec2(-.6+.5*sin(P),.8)),H(0xEFF6FF),.74,5.4,.6,1.5);return mix(c,vec3(.98),txt(u));}
`},
{en:"Iris Light",ar:"",bloom:0.08,exp:1.0,gr:0.006,n:0,loop:16,art:"",src:String.raw`float hw(vec2 u){vec2 q=fold2(u*vec2(.95,1.3)+vec2(1.7,.6),.55,1.);return .5+.5*sin(q.x*1.5+q.y*1.2-P*2.)+.35*sin(q.y*1.9-q.x*.7+P);}
vec3 bg(vec2 u){float e=.004,h=hw(u);vec2 g=vec2(hw(u+vec2(e,0))-h,hw(u+vec2(0,e))-h)/e;vec3 N=normalize(vec3(-g*.42,1.)),L=normalize(vec3(-.5,.65,.6));float th=h*.85+N.x*.55-N.y*.35+.10*sin(P);        // thin film colour, like oil on pearl
 float q=.5+.5*sin(th*TAU*.70),z=.5+.5*sin(th*TAU*.70+2.1);
 vec3 k=mix(H(0xDDE3EA),H(0x9DB8D2),smoothstep(.15,.75,q));k=mix(k,H(0xF6E9DB),smoothstep(.45,.95,z));k=mix(k,H(0xF0A988),smoothstep(.86,1.,z*.7+q*.35)*.8);k=mix(k,H(0x5D86AE),smoothstep(.80,1.,q)*.6);
 float df=max(dot(N,L),0.),s=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),30.);return k*(.52+.58*df)+s*.26;}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b=mix(b,mix(bgs(u,4.),vec3(.95),.35),tbox(u,.06)*.6);vec3 c=crystal(u,b,normalize(vec2(-.6+.5*sin(P),.8)),vec3(1.),.74,5.2,.6,1.);return mix(c,H(0x222B3A),txt(u));}
`},
{en:"Dawn Crystal",ar:"",bloom:0.08,exp:1.0,gr:0.007,n:0,loop:16,art:"",src:String.raw`vec3 G(vec2 u){float n=fbm(u*vec2(.7,1.1)+lp(.8)),y=u.y*.86+.34*u.x+.30*(n-.5)+.13*sin(u.x*1.9-P*2.)+.07*sin(u.x*3.7+u.y*2.+P*3.)+.12*sin(P)+.10*exp(-dot(u-vec2(.8,.2),u-vec2(.8,.2))*4.);vec3 c=mix(H(0x2F4A5E),H(0x7FA3AE),smoothstep(-.55,-.10,y));c=mix(c,H(0xD9D6CC),smoothstep(-.12,.16,y));c=mix(c,H(0xF3C3A4),smoothstep(.10,.38,y));return mix(c,H(0xE98E6E),smoothstep(.34,.62,y));}
vec3 bg(vec2 u){return G(u);}
vec3 fg(vec2 u){vec3 c=crystal(u,bgs(u,0.),normalize(vec2(-.6+.5*sin(P),.8)),vec3(1.),.86,6.6,.4,1.1);float d=mk(u),a=aa(d);if(a>0.){float e=-d/(RR*S);vec2 ou=normalize(dl+1e-5);float an=atan(ou.y,ou.x),g=dot(ou,normalize(vec2(-.6,.8)));vec3 pr=vec3(0);for(int i=0;i<7;i++){float k=float(i)/6.;pr+=sp(k)*exp(-sq((e-.05-.13*k)/.035));}c+=a*pr*.13*pow(.5+.5*sin(an*2.-P),3.);c*=1.-a*(.30*exp(-sq((e-.30)/.17))*(.55-.45*g)+.16*smoothstep(.2,-.9,g)*(1.-e));c+=a*vec3(1.,.98,.95)*.20*exp(-sq((e-.42)/.13))*smoothstep(.55,.95,g);}return mix(c,vec3(.98),txt(u));}
`},
{en:"Spectral Arc",ar:"",bloom:0.12,exp:1.0,gr:0.016,n:0,loop:16,art:"",src:String.raw`vec3 bg(vec2 u){vec2 q=u-vec2(.78+.16*sin(P),-1.36+.05*cos(P));float r=length(q*vec2(.86,1.))-1.30-.035*sin(u.x*3.-P*2.),a=u.x-.35;
 float s=smoothstep(-1.2,1.1,a+.95*sin(P*2.));float fw=pow(.5+.5*sin(a*3.4-P*4.),3.),fv=pow(.5+.5*sin(a*2.1-P*3.+1.),2.);                                                  // colour rolls from blue to amber across the frame
 vec3 k=mix(H(0x1F4FC4),H(0xE4511B),smoothstep(.25,.75,s)),k2=mix(H(0x8FC3F2),H(0xFFB36A),smoothstep(.2,.8,s));
 vec3 c=H(0x0B1230);c+=k*exp(-sq((r-.10-.05*fv)/(.13+.13*fv)))*(.55+.55*fv)*step(0.,r+9.);c+=k2*exp(-sq((r-.035)/(.05+.06*fw)))*(.55+.8*fw);c+=H(0xFFF3E6)*exp(-sq((r-.005)/.028))*.75*(.25+1.2*fw);
 c=mix(mix(H(0x0A1433),H(0x1D3572),smoothstep(-.42,.0,r))+k*exp(min(r,0.)/.085)*.55,c,smoothstep(-.12,.035,r));c+=H(0x3F3A92)*exp(-sq((r-.42)/.30))*.34;for(int i=0;i<3;i++){float f=float(i),t=fract(p*3.+f/3.),x=a-mix(-2.1,1.5,t);c+=(mix(k2,H(0xFFF6EA),.6)*exp(min(x,0.)*3.)*smoothstep(.06,-.03,x)*(exp(-sq((r-.008)/.016))*2.2+exp(-sq((r-.03)/.07))*.45))*smoothstep(-.07,.03,r);}
 for(int i=0;i<3;i++){float f=float(i),x=r-.16-.085*f-.05*sin(a*3.-P*2.+f*2.);c+=mix(k,k2,.4)*exp(-abs(x)/.010)*.16*pow(.5+.5*sin(a*2.6-P*3.+f*2.3),4.);}return c;}
vec3 fg(vec2 u){vec3 c=crystal(u,bgs(u,0.),normalize(vec2(.8*sin(P),.8)),H(0xF6F3F0),.8,6.,1.,1.5);float d=mk(u),a=aa(d);
 if(a>0.){float e=-d/(RR*S);vec2 ou=normalize(dl+1e-5);float an=atan(ou.y,ou.x);vec3 pr=vec3(0);for(int i=0;i<7;i++){float k=float(i)/6.;pr+=sp(k)*exp(-sq((e-.05-.13*k)/.035));}
  c+=a*pr*.16*pow(.5+.5*sin(an*2.-P),3.);}
 c*=1.-.72*smoothstep(.055,.0,length(max(abs(u+vec2(0,.215))-vec2(.11,.012),0.)));return mix(c,vec3(.98),txt(u));}
`},
{en:"Parallel Worlds",ar:"",bloom:0.16,exp:1.0,gr:0.006,n:0,loop:16,art:"",src:String.raw`const vec2 AX=vec2(.6853,.7282);
// one bar: centre across, half width, end along the slant, direction, softness
void bar(inout vec3 c,vec2 q,float v0,float w,float e,float dr,float bl,vec3 lo,vec3 md,vec3 hi,float ph){float v=dot(q,vec2(AX.y,-AX.x))-v0,t=(dot(q,AX)-e)*dr,l=length(vec2(v,max(t,0.))),d=l-w;
 vec2 of=vec2(.035,-.055);float sv=v-dot(of,vec2(AX.y,-AX.x)),st=t-dot(of,AX)*dr;c*=1.-.50*smoothstep(.13,-.10,length(vec2(sv,max(st,0.)))-w);
 float x=min(l/w,1.),z=sqrt(1.-x*x*.96);vec2 g=vec2(v,max(t,0.)*dr)/w;vec3 N=normalize(vec3(vec2(AX.y,-AX.x)*g.x+AX*g.y,z*1.25)),L=normalize(vec3(-.55+.25*sin(P),.70,.55));float df=max(dot(N,L),0.);
 float tr=pow(.5+.5*cos((t*.55+p*2.+ph)*TAU*.5*2.),5.);vec3 m=mix(lo,md,smoothstep(.0,.85,df));m=mix(m,hi,smoothstep(.72,1.,df)*.55+tr*.55*z);m+=hi*pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),24.)*.18;c=mix(c,m,smoothstep(bl,-bl,d));}
vec3 bg(vec2 u){vec2 q=u-MC;float v=dot(q,vec2(AX.y,-AX.x));vec3 c=mix(mix(H(0x1A3A63),H(0x4E7FB4),smoothstep(-.6,.7,q.y)),mix(H(0x8A2F16),H(0xE8794A),smoothstep(-.6,.7,q.y)),smoothstep(-.42,.42,v+.10*sin(P)));
 vec3 a=H(0x173458),b=H(0x4C82BE),h=H(0xCFE4FA),x=H(0x7A2411),y=H(0xE4622E),z=H(0xFFCFA4);
 bar(c,q,-.92+.03*sin(P),.24,.42+.22*sin(P+1.),1.,.030,a,b,h,.1);bar(c,q,.98,.26,-.30+.24*sin(P+4.),-1.,.032,x,y,z,.7);
 bar(c,q,-.46,.20,.05+.30*sin(P+2.6),-1.,.013,a,b*1.05,h,.45);bar(c,q,.52,.19,.12+.30*sin(P+.4),1.,.012,x,y*1.05,z,.2);
 bar(c,q,-.02+.02*sin(P),.17,-.12+.26*sin(P+5.),1.,.020,mix(a,x,.35),mix(b,y,.35),h,.85);return c;}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b*=1.-.35*tbox(u,.07);vec3 c=crystal(u,b,normalize(vec2(-.6+.5*sin(P),.8)),H(0xFFF8F0),.80,5.8,.4,1.4);return mix(c,vec3(.99),txt(u));}
`},
{en:"Parallel Worlds Glass",ar:"",bloom:0.18,exp:1.0,gr:0.005,n:0,loop:16,art:"",src:String.raw`// the same two worlds, but every form is clear glass: light bends through each one on its way to the next
const vec2 AX=vec2(.6853,.7282),AN=vec2(.7282,-.6853);
vec3 wd(vec2 q){float v=dot(q,AN),t=dot(q,AX);vec3 c=mix(mix(H(0x0F2C58),H(0x6FA6E0),smoothstep(-.7,.7,q.y+.12*sin(P))),mix(H(0x8E2C12),H(0xFFA566),smoothstep(-.7,.7,q.y-.12*sin(P))),smoothstep(-.34,.34,v+.12*sin(P)+.10*sin(t*3.+P)));
 float s=.5+.5*sin(v*9.+1.4*sin(t*1.7-P)+P);c+=mix(H(0xBFDCFF),H(0xFFE2BE),smoothstep(-.3,.3,v))*(.42*pow(s,7.)+.10*pow(.5+.5*sin(t*6.-P*2.+v*2.),4.));return c;}
// v0 across, w half width, e end along the slant, dr which way it runs
void lens(inout vec2 q,float v0,float w,float e,float dr,float ior,inout float hl,inout float ab){float v=dot(q,AN)-v0,t=(dot(q,AX)-e)*dr,l=length(vec2(v,max(t,0.))),d=l-w;
 ab*=1.-.24*exp(-max(d,0.)*16.)*smoothstep(-.004,.02,d);if(d>.003)return;float a=smoothstep(.003,-.003,d),x=min(l/w,1.),e_=1.-x;vec2 g=(AN*v+AX*max(t,0.)*dr)/max(l,1e-4);
 vec2 L=normalize(vec2(-.55+.35*sin(P),.8));float f=dot(g,L);
 hl+=a*ab*(exp(-sq((e_-.018)/.014))*(.14+.85*pow(max(f,0.),2.)+.60*pow(max(-f,0.),3.))+exp(-sq((e_-.15)/.07))*pow(max(f,0.),5.)*.55+.030);ab*=mix(1.,.93-.20*exp(-sq((e_-.10)/.08))*(.5-.5*f),a);
 q-=a*g*w*(1.55*ior)*pow(x,3.2)*(.35+.65*x);}
vec3 bg(vec2 u){vec3 c=vec3(0);float hl,ab;for(int k=0;k<5;k++){float t=float(k)/4.,r_=.86+.28*t;vec2 q=u-MC;hl=0.;ab=1.;
  lens(q,.52,.19,.12+.30*sin(P+.4),1.,r_,hl,ab);lens(q,-.46,.20,.05+.30*sin(P+2.6),-1.,r_,hl,ab);lens(q,-.02+.02*sin(P),.17,-.12+.26*sin(P+5.),1.,r_,hl,ab);
  lens(q,.98,.26,-.30+.24*sin(P+4.),-1.,r_,hl,ab);lens(q,-.92+.03*sin(P),.24,.42+.22*sin(P+1.),1.,r_,hl,ab);
  vec3 w=k==0?vec3(1,.12,0):k==1?vec3(.55,.50,.05):k==2?vec3(.12,1,.12):k==3?vec3(.05,.5,.55):vec3(0,.12,1);c+=w/vec3(1.72,2.24,1.72)*(wd(q)*ab+H(0xFFF6EC)*hl);}return c;}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b*=1.-.38*tbox(u,.07);b=mix(b,bgs(u,2.5),.8*smoothstep(.10,.0,mk(u)));vec3 c=crystal(u,b*(1.-.18*smoothstep(.12,.0,mk(u))),normalize(vec2(-.6+.5*sin(P),.8)),H(0xFFF8F0),.80,5.8,1.2,1.7);return mix(c,vec3(.99),txt(u));}
`},
{en:"Silicon Light",ar:"",bloom:0.22,exp:1.0,gr:0.004,n:0,loop:16,art:"",src:String.raw`// the brain of the car up close: a processor die whose fine gratings split the light that sweeps over it
vec3 pal(float t){t=fract(t);vec3 a=H(0x0B2A78),b=H(0x2F8BFF),c=H(0xA9E4FF),d=H(0xFFB070),e=H(0xE0482A);return t<.25?mix(a,b,t*4.):t<.5?mix(b,c,t*4.-1.):t<.72?mix(c,d,(t-.5)/.22):t<.88?mix(d,e,(t-.72)/.16):mix(e,a,(t-.88)/.12);}
float ov(float x,float w){return smoothstep(1.,.35,w);}
vec3 die(vec2 q,float px,out float hi){vec2 a=vec2(-2.2,-2.2),b=vec2(2.2,2.2);float h=.37;vec2 id=vec2(3.1,7.7);int n=0;
 for(int i=0;i<13;i++){vec2 s=b-a;h=h1(id+float(i)*1.7);if(i>5&&h<.17)break;float r=mix(.32,.68,h1(id+9.3));bool vx=s.x*1.05>s.y;if(vx){float m=mix(a.x,b.x,r);if(q.x<m){b.x=m;id=id*1.31+1.1;}else{a.x=m;id=id*1.17+2.3;}}else{float m=mix(a.y,b.y,r);if(q.y<m){b.y=m;id=id*1.23+3.7;}else{a.y=m;id=id*1.41+.9;}}id=fract(id)*17.+.13;n=i;}
 vec2 s=b-a,c=(a+b)*.5,v=abs(q-c)-s*.5;float ed=-max(v.x,v.y),g=min(s.x,s.y),gap=min(.0045,g*.07),k=h1(id+4.4),k2=h1(id+8.8),k3=h1(id+2.2);
 float in_=smoothstep(gap-px,gap+px,ed);bool ho=k2>.5;float x=ho?q.y:q.x,y=ho?q.x:q.y,fr_=mix(150.,520.,k*k);                                                          // each block: its own grating
 float ln_=.5+.5*cos(x*fr_*TAU*.5),lw=smoothstep(.55,.12,fr_*px*.9);ln_=mix(.5,ln_,lw);float cell=1.;if(k3>.62){float z=mix(60.,120.,k);vec2 w=abs(fract(q*z)-.5);cell=mix(.72,smoothstep(.46,.36,max(w.x,w.y))*(.55+.6*h1(floor(q*z)+id)),smoothstep(.5,.15,z*px*1.6));}
 // two lights in different places; each order of the grating answers in its own colour
 vec2 l1=vec2(1.25*sin(P),.55*cos(P)),l2=vec2(-1.1*cos(P+.6),.6*sin(P*2.));float o1=dot(q-l1,ho?vec2(0,1):vec2(1,0))*(1.1+1.7*k)+k*3.+p,o2=dot(q-l2,ho?vec2(.3,1):vec2(1,.3))*(1.6+1.2*k2)+k2*5.-p;
 float s1=exp(-dot(q-l1,q-l1)*1.7),s2=exp(-dot(q-l2,q-l2)*2.4);vec3 cl=pal(o1)*(s1*1.25+.10)+pal(o2+.35)*(s2*.85+.05);hi=s1*in_;
 vec3 m=H(0x0A1430)*(.6+.7*k2)+cl*(.30+.95*ln_)*cell*(.35+.75*k3);float bl=smoothstep(gap*2.6,gap,ed)*in_;m+=(H(0xDDEBFF)*(s1*.9+s2*.4+.05))*bl*.55;                                                       // polished edge of every block
 // data: short pulses running down some blocks
 float r=fract(y*2.2+k*7.-p*(2.+floor(k3*4.)));m+=step(.72,k2)*pow(r,18.)*smoothstep(1.,.97,r)*H(0xFFE3C4)*1.6*step(.5,fract(x*fr_*.25));
 return mix(H(0x03060F)+H(0x2F6FD0)*(s1+s2)*.10,m,in_);}
vec2 pr(vec2 u){float w=1./(1.12-.42*u.y+.16*u.x);return rot(-.42)*(u*1.02*w)+.05*vec2(sin(P),cos(P));}
vec3 bg(vec2 u){vec2 q=pr(u);float px=length(vec2(dFdx(q.x),dFdy(q.x)))+1e-5,h;vec3 c=die(q+vec2(.25,.0)*px,px,h)*.5+die(q-vec2(.25,.3)*px,px,h)*.5;return c*mix(.62,1.15,smoothstep(1.1,.1,length(u-vec2(.35*sin(P),.05))));}
vec3 fg(vec2 u){float df=smoothstep(.16,.62,abs(u.y+.04+.12*u.x))*3.4;vec3 b=vec3(0);float d0=mk(u);df=max(df,2.4*max(smoothstep(.10,.0,d0),tbox(u,.10)));for(int i=0;i<8;i++){float a=float(i)*.785;b+=bgs(u+vec2(cos(a),sin(a))*df*.0016,df*.8);}b/=8.;b*=1.-.55*tbox(u,.08);
 b*=1.-.35*smoothstep(.09,.0,d0);vec3 c=crystal(u,b,normalize(vec2(.7*sin(P),.75)),H(0xE4F0FF),.80,5.4,.8,1.8);c=lit(u,c,H(0x5FA4FF),H(0xFF8A50),.42);return mix(c,vec3(.98),txt(u));}
`},
{en:"Champagne Metal",ar:"",bloom:0.1,exp:1.0,gr:0.003,n:0,loop:16,art:"",src:String.raw`float bh(vec2 u){float a=u.y+.20*u.x+.10*sin(u.x*1.3+.6),l=a-.26,m=a+.27+.10*u.x;return .10*tanh(l*7.)-.055*sqrt(m*m+.0008)*3.+.16*sin(a*2.2+.4)-.05*u.x*u.x;}    // body side with two character lines
vec3 st(vec3 r,float w){float y=r.y+.22*r.x+.10*sin(w),x=r.x;vec3 c=mix(H(0x120E0C),H(0x6E5C4E),smoothstep(-.55,.35,y));c=mix(c,H(0xF6E6D2),smoothstep(.16,.62,y)*.95);
 c+=vec3(1.,.95,.88)*(1.1*smoothstep(.09,.0,abs(y-.10-.16*sin(w+.6))-.035)*smoothstep(1.3,.2,abs(x-.5*sin(w)))+.6*smoothstep(.05,.0,abs(y+.24)-.010));c+=vec3(1.,.93,.84)*(1.25*pow(.5+.5*cos(y*4.2+x*1.3-w*3.),16.)+.35*pow(.5+.5*cos(y*4.2+x*1.3-w*3.+.9),40.));return c;}
vec3 bg(vec2 u){float e=.002,h=bh(u);vec3 N=normalize(vec3(-(bh(u+vec2(e,0))-h)/e*1.05,-(bh(u+vec2(0,e))-h)/e*1.05,1.));vec3 r=reflect(normalize(vec3(u*.35,-1.)),N);
 float df=.5+.5*dot(N,normalize(vec3(-.4,.75,.5)));vec3 c=mix(H(0x4E423A),H(0xC9B6A2),pow(df,1.8));vec3 s=st(r,P);c=c*(.30+.75*s)+s*(.12+.9*pow(1.-N.z,1.2));
 vec2 g=u*R.y*.42;float k=h1(floor(g)),t=h1(floor(g)+9.);c+=H(0xFFF0DC)*pow(k,26.)*pow(.5+.5*sin(P*(1.+floor(t*3.))+t*50.+u.x*14.),6.)*.30*s;return c*mix(.72,1.06,smoothstep(1.2,-.4,length(u-vec2(-.35,.2))));}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b*=1.-.30*tbox(u,.06);vec3 c=crystal(u,b,normalize(vec2(-.6+.6*sin(P),.8)),H(0xFFF3E4),.80,6.4,.4,.35);return mix(c,H(0xFBF8F3),txt(u));}
`},
{en:"Window Light",ar:"",bloom:0.04,exp:1.0,gr:0.004,n:0,loop:16,art:"",src:String.raw`vec2 sun(){return normalize(vec2(.80+.10*cos(P),-.62+.22*sin(P)));}                         // the sun arcs and comes back
float win(vec2 u){vec2 s=sun();vec2 q=u-vec2(-.25+.16*sin(P),.0);float a=q.x+q.y*(1.05+.20*sin(P)),b=q.y+.12*q.x,l=0.;
 for(int i=0;i<4;i++){float x=a+1.12-.66*float(i)-.10*float(i*i)*.5,w=.21-.018*float(i),bl=.014+.020*float(i);float m=smoothstep(w+bl,w-bl,abs(x));m*=1.-.78*smoothstep(.016+bl,.004,abs(b-.10));m*=1.-.78*smoothstep(.016+bl,.004,abs(b+.29));l+=m;}
 float lf=smoothstep(.52,.70,fbm(vec2(a*2.6,b*4.2)+vec2(3.1,1.7)+lp(.10)))*smoothstep(-.1,.9,u.x+.4*u.y);return clamp(l,0.,1.)*(1.-.62*lf);}
vec3 bg(vec2 u){float l=win(u);vec3 c=mix(H(0xB4B6B8),H(0xF6F2E6),l);c*=1.+.05*(fbm(u*vec2(60.,60.))-.5);return c*mix(.92,1.02,smoothstep(-1.2,.6,-u.x+u.y));}
vec3 fg(vec2 u){vec3 c=bgs(u,0.);float d=mk(u),a=aa(d);vec2 s=sun();float sh=0.;for(int i=1;i<=22;i++){float k=float(i)/22.;sh=max(sh,smoothstep(.004+.016*k,-.004-.010*k,mk(u-s*k*.17))*(1.-k*.45));}   // long shadow from a 3D relief
 float lit=win(u);c=mix(c,c*mix(vec3(.86,.87,.89),vec3(.46,.49,.55),lit),sh*(1.-a));c*=1.-.25*exp(-max(d,0.)*60.)*(1.-a);
 if(a>0.){float t=clamp(-d/(RR*S)/.20,0.,1.);vec3 N=bev(normalize(dl+1e-5),t);N=normalize(vec3(N.xy*.85,1.));float df=dot(N,normalize(vec3(-s*1.1,.9)))/.63*.92,l2=win(u-s*.10);
  vec3 m=mix(H(0xC6C8CA),H(0xFFFBF1),l2)*mix(.62,1.05,clamp(df*.75,0.,1.));m+=.10*pow(max(df-1.,0.),2.);{float e2=-d/(RR*S),g=dot(normalize(dl+1e-5),-s),lt=win(u-s*.02);m+=H(0xFFF0D2)*(exp(-sq((e2-.035)/.030))*.85+exp(-sq((e2-.12)/.09))*.20)*pow(max(g,0.),1.6)*(.12+1.1*lt);m+=H(0xFFE3BC)*exp(-sq((e2-.03)/.022))*pow(max(-g,0.),3.)*lt*.30;}c=mix(c,m,a);}
 return mix(c,H(0x2C2D30),txt(u));}
`},
{en:"Blade Wave",ar:"",bloom:0.12,exp:1.0,gr:0.005,n:0,loop:16,art:"",src:String.raw`// a wall of machined blades; a wave travels through it and each blade comes near, then falls back
const float K=9.2;
float zz(float i,float y){return .5+.5*sin(i*.62-P*2.+y*1.3+.5*sin(i*.19+P));}
vec4 bl_(float s,vec2 u,float i){float z=zz(i,u.y),w=mix(.17,.42,z),x=(s*K-i-.5)/w,an=.85*sin(i*.33-P*2.+u.y*2.2)+.30*sin(i*.11+P+u.y),px=mix(.030,.004,z)/w+K*1.5/R.y/w,m=smoothstep(1.+px,1.-px,abs(x));if(m<=0.)return vec4(0);
 float X=clamp(x,-1.,1.);vec3 N=normalize(vec3(sin(an)+.62*X,.10*sin(u.y*2.),cos(an)+.25));float l1=pow(max(dot(N,normalize(vec3(-.65,.25,.72))),0.),9.),l2=pow(max(dot(N,normalize(vec3(.80,-.1,.55))),0.),11.),l3=pow(max(dot(N,normalize(vec3(-.95,-.1,.25))),0.),16.);
 vec3 c=mix(H(0x171B22),H(0x5A636F),(.5+.5*N.z)*.8);c+=H(0xF6F1EA)*l1*.86+H(0xEC9058)*l2*.80+H(0x8FB2DC)*l3*.45;c*=.97+.05*vn(vec2(X*40.+i*9.,u.y*3.));                                      // brushed along its length
 float th=smoothstep(.80,.90,X);c=mix(c,H(0x0D1016)+H(0xC4622E)*.22*l2,th*.80);c+=vec3(1.,.97,.92)*(exp(-sq((X+.93)/.05))*(.14+.80*l1)+exp(-sq((X-.80)/.035))*(.06+.55*l2));                // the blade has thickness
 return vec4(c*mix(.36,1.10,z),m);}
vec3 bg(vec2 u){float s=u.x+.30*sin(u.y*1.5+.7+.25*sin(P))+.10*u.x*u.x-.35*u.y,i0=floor(s*K),me=0.;vec3 c=H(0x0A0D13)+H(0xE0702F)*.26*smoothstep(.45,-.6,u.y)*(.6+.4*sin(P+u.x*2.))+H(0x35557F)*.22*smoothstep(-.4,.6,u.y);c*=.75+.5*pow(.5+.5*sin(s*2.-P*2.),2.);
 vec4 b=bl_(s,u,i0);if(b.a>0.){c=mix(c,b.rgb,b.a);me=zz(i0,u.y)*b.a;}
 for(int j=-2;j<2;j++){float i=i0+float(j),z=zz(i,u.y),x=s*K-i-.5-mix(.17,.42,z);if(j==0){c*=1.-.60*z*(1.-b.a)*smoothstep(.55,.0,x)*step(0.,x);continue;}c*=1.-.62*max(z-me,0.)*smoothstep(1.1*z+.1,.0,abs(x+.12))*(j>0?.55:1.);}                    // near blades shade the ones behind
 return c*mix(1.06,.55,smoothstep(.3,1.4,length((u-vec2(.35+.3*sin(P),.1))*vec2(.8,1.))));}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b=mix(b,bgs(u,2.2)*.80,smoothstep(.26,.02,min(mk(u),length(max(abs(u+vec2(0,.215))-vec2(.12,.02),0.))))*.80);vec3 c=crystal(u,b,normalize(vec2(-.6+.5*sin(P),.8)),H(0xF4F1EC),.7,4.5,1.2,1.7);return mix(c,vec3(.97),txt(u));}
`},
{en:"Still Water",ar:"",bloom:0.1,exp:1.0,gr:0.005,n:0,loop:16,art:"",src:String.raw`float wv(vec2 u){float h=0.;for(int i=0;i<4;i++){vec2 s=i==0?vec2(-64.5,34):i==1?vec2(64.5,-34):i==2?vec2(-32.5,0):vec2(32.5,0);s=MC+s*S;float r=length((u-s)*vec2(1.,1.12));h+=sin(r*62.-P*4.+float(i)*1.3)*exp(-r*2.7)*smoothstep(.02,.10,r)*.0024;}
 h+=.0085*sin(u.x*4.+u.y*7.+P+2.*sin(u.y*3.-P))+.0030*sin(u.x*11.-u.y*13.-P*2.+1.5*sin(u.x*4.))+.0009*sin(u.x*23.+u.y*31.+P*3.);return h;}
vec3 sk(vec2 v){vec3 c=mix(H(0x06131F),H(0x12384E),smoothstep(-.7,.6,v.y));c=mix(c,H(0x2C6A80),smoothstep(.0,.9,v.x*-.7+v.y*.8)*.55);                                      // evening sky and shore lights, seen only in the water
 const vec3 K[5]=vec3[5](vec3(.89,.38,.10),vec3(1.,.70,.36),vec3(.80,.13,.045),vec3(.35,.65,.80),vec3(.12,.30,.62));                                    // the lights trade places along the shore
 for(int i=0;i<5;i++){float f=float(i),x=1.10*sin(P+f*1.2566+.35*sin(P*2.+f))+.06*f,w=.050+.050*mod(f*1.7,2.),k=.55+.45*sin(P+f*2.1);c+=K[i]*(exp(-sq((v.x-x)/w))*.75+exp(-sq((v.x-x)/(w*3.2)))*.22)*(.35+.65*k)*(.55+.45*smoothstep(-.7,.4,v.y));}return c;}
vec3 bg(vec2 u){float e=.0025,h=wv(u);vec2 g=vec2(wv(u+vec2(e,0))-h,wv(u+vec2(0,e))-h)/e;vec3 c=sk(u+g*1.15);float s=pow(max(dot(normalize(vec3(-g*1.6,1.)),normalize(vec3(-.32,.5,.8))),0.),60.);return c+H(0xCFE6F0)*s*.35;}
vec3 fg(vec2 u){vec3 c=crystal(u,bgs(u,0.),normalize(vec2(.65+.3*sin(P),.7)),H(0xF3F7F8),.78,5.8,.5,1.0);return mix(c,vec3(.96),txt(u));}
`},
{en:"Terrain",ar:"",bloom:0.03,exp:1.0,gr:0.003,n:0,loop:16,art:"",src:String.raw`float tr(vec2 u){vec2 q=u*1.15+vec2(.7,.3);float n=vn(q*1.2+lp(.10))*.62+vn(q*2.5+4.-lp(.12))*.26+vn(q*5.2+9.+lp(.10))*.085;return n+.55*exp(-dot((u-vec2(.92,.22))*vec2(1.,1.3),(u-vec2(.92,.22))*vec2(1.,1.3))*3.2)-.20*smoothstep(.75,.1,length(u*vec2(.8,1.2)));}
float path(float x){return -.36+.075*sin(x*2.6+.4)+.05*sin(x*5.1+1.)+.30*smoothstep(.25,1.3,x);}
vec3 bg(vec2 u){float e=.003,h=tr(u);vec2 g=vec2(tr(u+vec2(e,0))-h,tr(u+vec2(0,e))-h)/e;vec3 N=normalize(vec3(-g*.55,1.));float df=dot(N,normalize(vec3(-.6+.25*sin(P),.62,.65)));vec3 c=mix(H(0xA9AFB8),H(0xF4F2EC),smoothstep(.25,.98,df));
 float L=h*26.,gw=length(g)*26./R.y,f=abs(fract(L)-.5),li=smoothstep(.5-1.25*gw,.5-.35*gw,f)*smoothstep(.9,.25,gw),mj=step(abs(mod(floor(L+.5),5.)),.5);
 c=mix(c,H(0x5D6673),li*mix(.30,.72,mj));                                                    // contour lines on a white relief
 float y=u.y-path(u.x),sl=(path(u.x+.004)-path(u.x-.004))/.008,d=abs(y)/sqrt(1.+sl*sl),w=.0034;c*=1.-.20*exp(-max(d-w,0.)*70.);c=mix(c,H(0xF7F4EE),smoothstep(w+.0045,w+.003,d));float hd=mix(-1.35,1.35,p),tl=hd-u.x;
 vec3 am=H(0xDE5A2C);c=mix(c,mix(H(0xAEB4BC),am,smoothstep(0.,.004,tl)*exp(-max(tl,0.)*1.0)),smoothstep(w+.0008,w-.0008,d));float r=length(u-vec2(hd,path(hd)));
 c=mix(c,H(0xFFFFFF),smoothstep(.0155,.0140,r));c=mix(c,am,smoothstep(.0105,.0090,r));c=mix(c,am,exp(-sq((r-.015-.045*fract(p*12.))/.0025))*.6*(1.-fract(p*12.)));return c;}
vec3 fg(vec2 u){vec3 c=bgs(u,0.);float m=length(max(abs(u+vec2(0,.215))-vec2(.12,.02),0.));c=mix(c,mix(bgs(u,4.),H(0xEDEBE6),.45),smoothstep(.07,.0,m)*.85);c*=1.-.22*exp(-max(mk(u+vec2(.006,.026)),0.)*22.);
 c=crystal(u,c,normalize(vec2(-.6+.5*sin(P),.8)),vec3(1.),.66,5.,.2,.5);return mix(c,H(0x26282C),txt(u));}
`},
{en:"Caramel Cabin",ar:"",bloom:0.05,exp:1.0,gr:0.003,n:0,loop:16,art:"",src:String.raw`vec3 vo(vec2 q){vec2 i=floor(q),f=q-i;float a=9.,b=9.;vec2 id=i;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=g+vec2(h1(i+g),h1(i+g+17.3))*.8-f;float d=dot(c,c);if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),h1(id),a);}
float sm(vec2 u){return dot(u-vec2(.62,0),vec2(.882,-.471))+.10*sin(dot(u,vec2(.471,.882))*1.7);}                                             // the seam runs down one side
float lh(vec2 u){float s=sm(u),h=-.050*exp(-sq(s/.020))-.018*exp(-sq((abs(s)-.036)/.010))+.085*(1.-exp(-abs(s)*6.));h+=.035*sin(u.x*2.1+u.y*1.4)+.022*sin(u.y*3.4-u.x*1.7+1.);vec3 v=vo(u*92.+.6*vn(u*20.));h+=.00165*smoothstep(.0,.32,v.x)+.0007*v.y;
 float d=mk(u);h-=.020*smoothstep(.007,-.004,d)-.006*exp(-sq((d-.012)/.008));return h;}
// street lights pass over the cabin while the car drives
float LS(vec2 u,float h){float a=u.x*.42+u.y*.20-p*5.+h;return .34+1.55*pow(.5+.5*cos(a*TAU),7.)+.40*pow(.5+.5*cos((a+.22)*TAU),22.);}
vec3 bg(vec2 u){float e=.0011,h=lh(u);vec2 g=vec2(lh(u+vec2(e,0))-h,lh(u+vec2(0,e))-h)/e;vec3 N=normalize(vec3(-g*.95,1.)),L=normalize(vec3(-.62+.45*sin(P),.60,.62)),V=vec3(0,0,1);float df=max(dot(N,L),0.),sp_=pow(max(dot(N,normalize(L+V)),0.),26.);
 float sw=LS(u,h*2.2);vec3 c=mix(H(0x3A1808),H(0xBE6A2C),df*.98);c=mix(c,H(0xE39A58),smoothstep(.72,1.,df)*.5)*sw;c+=H(0xFFD9B0)*sp_*.24*sw;
 c*=mix(.42,1.12,smoothstep(1.25,.1,length((u-vec2(-.25+.3*sin(P),.12))*vec2(.85,1.25))));return c;}
vec3 fg(vec2 u){vec3 c=bgs(u,0.);float d=mk(u),a=aa(d+.004);c*=1.-.55*exp(-abs(d+.001)/.0045);
 if(a>0.){float e=clamp(-(d+.004)/(RR*S-.004),0.,1.),t=e/.16;vec2 ou=normalize(dl+1e-5);vec3 N=bev(ou,t);float br=vn(vec2(dot(u,vec2(.70,.71))*7.,dot(u,vec2(-.71,.70))*620.));                      // brushed champagne inlay
  float b=.34+.62*LS(u,.06);vec3 s=mix(H(0x7A6656),H(0xFFF0DE),b*(.80+.20*br));s*=mix(1.,.55+.75*clamp(dot(ou,vec2(-.4,.85))*.5+.5,0.,1.),smoothstep(1.,.5,t));s+=H(0xFFF4E4)*exp(-sq((e-.03)/.025))*pow(max(dot(ou,normalize(vec2(-.5+.5*sin(P),.8))),0.),3.)*.7;
  s*=1.-.30*exp(-max(-(mk(u+vec2(0,.010))),0.)*0.)*smoothstep(.012,-.002,-d-.004);c=mix(c,s,a);}
 c*=1.-.35*smoothstep(0.,.5,txt(u-vec2(0,-.0015),4.));return mix(c,H(0xF6E6D2),txt(u));}
`},
{en:"Night Drive",ar:"",bloom:0.34,exp:1.0,gr:0.005,n:0,loop:16,art:"",src:String.raw`// the driver's view at night, out of focus: street lamps, windows and traffic grow out of the distance and slide past, doubled in the wet road
const vec2 VP=vec2(.30,.035);
vec3 li(int i,vec2 q,bool rf){float a=hu(i,1),b=hu(i,2),k=hu(i,3),m=hu(i,4);vec2 X;vec3 h;float n=1.,br=1.,sz=.012,dir=1.;
 if(i<18){float sd=i%2==0?-1.:1.;a=(float(i/2)+(sd>0.?.5:0.))/9.;X=vec2(sd*1.35-.12,.86);h=mix(H(0xFFB468),H(0xFF8A46),k);br=1.5;sz=.020;n=2.;}                    // street lamps, evenly spaced
 else if(i<54){float sd=b<.5?-1.:1.;X=vec2(sd*(1.55+2.2*k),-.05+2.3*m*m);h=m<.35?H(0xFFC98E):m<.62?H(0x5E9BFF):m<.82?H(0xA9D0FF):H(0xFF6A3C);br=.62;sz=.013;n=2.;}               // windows and signs
 else if(i<64){int j=(i-54)/2;a=hu(j+90,1);X=vec2(-.50-.30*hu(j+90,2)+((i&1)==0?-.075:.075),-.20);h=H(0xEAF1FF);br=1.7;n=3.;sz=.014;}                                              // oncoming
 else {int j=(i-64)/2;a=hu(j+70,1);X=vec2(.10+.34*hu(j+70,2)+((i&1)==0?-.075:.075),-.19);h=H(0xFF4A30);br=.95;n=1.;sz=.012;dir=-1.;}                                                  // ahead of us
 float t=fract(a+dir*p*n),z=.26*pow(26.,1.-t),fz=1./z;if(rf)X.y=-.90-X.y;vec2 c=VP+X*.36*fz;float coc=abs(fz-.62)*.030+.0035,r=sz*fz*.5+coc,e=0.;vec2 v=q-c;
 float fd=smoothstep(0.,.14,t)*smoothstep(1.,.90,t);if(rf){v.y/=3.4;float l=length(v)/(r*1.25);e=exp(-l*l*1.6)*.42;}
 else{float l=length(v)/r,w=clamp(.004/r,.04,.5);e=smoothstep(1.+w,1.-w,l)*(.66+.34*smoothstep(.5,1.,l))+exp(-l*l*.55)*.10;}
 return h*e*br*fd*min(1.,.00055/(r*r)+.20);}
vec3 bg(vec2 u){float y=u.y-VP.y,hz=exp(-abs(y)*5.5);vec3 c=mix(H(0x1D2B57),H(0x0A1024),smoothstep(.0,.55,abs(y)));float gx=u.x-VP.x;c+=H(0xF07A46)*hz*exp(-gx*gx*1.9)*.55+H(0x3F74CC)*exp(-abs(y)*3.6)*exp(-sq((u.x+.75)/.75))*.42+H(0x7A5AA8)*exp(-sq((y-.22)/.22))*.10*(.5+flow(u*vec2(1.2,2.6),vec2(.8,.3),1.));
 if(y<0.){float rp=.6*flow(vec2(u.x*3.,u.y*26.),vec2(0.,7.),2.)+.4*flow(vec2(u.x*7.,u.y*60.),vec2(1.,14.),2.);vec2 q=u+vec2(.030*(rp-.5)*(-y+.05)*3.,.05*(rp-.5));c*=.80+.25*rp;for(int i=0;i<74;i++)c+=li(i,q,true)*(.6+.8*rp)*smoothstep(.0,-.05,y);}
 for(int i=0;i<74;i++)c+=li(i,u,false);return c;}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b*=1.-.42*tbox(u,.08);b*=1.-.20*smoothstep(.06,.0,mk(u));vec3 c=crystal(u,b,normalize(vec2(-.55+.5*sin(P),.8)),H(0xF4F6FF),.80,5.6,1.,1.7);c=lit(u,c,H(0x6FA8FF),H(0xFF8248),.40);return mix(c,vec3(.98),txt(u));}
`},
{en:"Sunlit Opening",ar:"",bloom:0.26,exp:1.0,gr:0.006,n:0,loop:16,art:"",src:String.raw`// the logo is an opening cut through a thick wall; the sun behind it pours in, crosses the room and lands on the floor
const float FL=-.315,DV=1.75;
vec3 LS(){return vec3(.95*sin(P)+.12,.98+.16*cos(P),.95);}                                   // sun behind the wall: x, y, distance
float ho(vec2 q,float b){return smoothstep(b,-b,mk(q));}
vec3 sky(vec2 u,vec3 l){vec2 s=vec2(l.x*.42,.20);float k=length(u-s);return mix(H(0xFFF7E8),H(0xFFB878),smoothstep(.0,.55,k))*mix(1.55,.95,smoothstep(.0,.6,k))+H(0x9CC2F0)*.18*smoothstep(-.1,.3,u.y);}
float grain_(vec2 u){return fbm(u*vec2(7.,9.))*.6+vn(u*90.)*.25+vn(u*230.)*.15;}
vec3 bg(vec2 u){vec3 l=LS();vec3 c;vec2 dir=-vec2(l.x,l.y-.1);                                                                 // light travels away from the sun
 if(u.y>FL){float g=grain_(u);c=mix(H(0x1B2740),H(0x34476B),smoothstep(-.35,.6,u.y+.25*u.x*sin(P)))*(.72+.5*g);
  vec2 e=u-MC;c+=H(0xFFB27C)*exp(-max(mk(u),0.)*13.)*.30+H(0x5E83BE)*exp(-dot(e,e)*2.5)*.16;c*=1.-.35*exp(-(u.y-FL)*14.);
  for(int i=0;i<3;i++){float x=-.78+.78*float(i)+.02;c*=1.-.35*exp(-sq((u.x-x-.02)/.0016))*0.;}}
 else{float z=DV*(1.-FL/u.y),X=u.x*(DV-z)/DV;float k=l.z/(l.z+z);vec2 h=vec2(l.x+(X-l.x)*k,l.y+(FL-l.y)*k);float b=.004+.030*z,m=smoothstep(b,-b,mk(h));float g=.75+.35*grain_(vec2(X*1.4,z*3.));c=mix(H(0x141D31),H(0x24324F),smoothstep(0.,.7,z))*g;c+=mix(H(0xFFD9A8),H(0xFFA066),smoothstep(0.,.8,z))*m*1.05*g*exp(-z*.55);
  float gl=exp(-sq(u.x-MC.x-l.x*-.10)*4.);c+=H(0xFFAE74)*gl*.13*exp(-z*1.2);vec2 r=vec2(u.x,2.*FL-u.y);c+=(ho(r,.03)*.0+exp(-max(mk(r),0.)*16.)*.10)*H(0xFFCF9E)*exp(-z*2.);}
 // light made visible by the air of the room
 vec2 s=normalize(vec2(-l.x*.62,-.86));float hz=.55*flow(u*vec2(1.5,2.2),vec2(1.,.5),2.)+.45*flow(u*vec2(3.6,4.8),vec2(-1.4,1.2),2.);float j=h1(FC()+floor(p*240.)),a=0.;for(int i=0;i<48;i++){float t=(float(i)+j)/48.;a+=ho(u-s*t*.62*vec2(1.)+vec2(l.x*.0,0.),.004+.030*t)*exp(-t*2.4);}
 c+=mix(H(0xFFE2BC),H(0xFFA468),smoothstep(.1,-.5,u.y))*a/48.*(.55+1.5*hz)*1.5;return c;}
void nope(){}
vec3 fg(vec2 u){vec3 c=bgs(u,0.);vec3 l=LS();float d=mk(u),a=aa(d);if(a>0.){vec2 of=vec2(l.x*-.030,-.020)*-1.;                                               // the far edge of the opening, seen through the wall
  float t=0.;for(int i=1;i<=14;i++){float f=float(i)/14.;t+=step(mk(u+of*vec2(-1.,1.)*f*-1.),0.);}t/=14.;float dk=mk(u+of*vec2(1.,-1.));vec3 sk=sky(u,l);vec2 ou=normalize(dl+1e-5);mk(u);ou=normalize(dl+1e-5);
  vec2 sd=normalize(vec2(l.x,l.y-.1));float f=max(dot(ou,-sd),0.);vec3 rv=mix(H(0x4A3B45),H(0xFFC489),pow(f,.7)*.9+.10)*(.55+.65*t);                                  // inner sides: lit where they face the sun
  vec3 in_=mix(rv,sk,smoothstep(.0012,-.0012,dk));in_=mix(in_,in_*.92,exp(-sq((d+.002)/.0016)));c=mix(c,in_,a);}
 else c+=H(0xFFE6C8)*exp(-sq((d-.0015)/.0016))*.35*max(dot(normalize(dl+1e-5),normalize(vec2(-l.x,-.8))),0.);
 return mix(c*(1.-.25*tbox(u,.05)*(1.-txt(u))),vec3(.97),txt(u));}
`},
{en:"Paper Depth",ar:"",bloom:0.1,exp:1.0,gr:0.007,n:0,loop:16,art:"",src:String.raw`// an architect's relief: five wide sheets, a warm light below them, daylight moving above
float fh(vec2 u){return .5+.36*sin(u.x*1.25+.75*u.y+.45*sin(u.y*1.9+P)+.5+.35*sin(P))+.20*sin(u.x*2.1-u.y*2.0+1.1+.40*sin(P+2.));}
float md(vec2 u){float d=mk(u),b=length(max(abs(u+vec2(0,.215))-vec2(.13,.03),0.));return fh(u);}
const float K=5.;
vec3 one(vec2 u){float f=clamp(fh(u),0.,.999)*K,i=floor(f),sh=0.,ao=0.;vec2 s=normalize(vec2(-.70+.55*sin(P),.62+.18*cos(P)));for(int k=1;k<15;k++){float g=float(k)/14.,z=clamp(fh(u+s*g*.13),0.,.999)*K-i-1.;sh=max(sh,smoothstep(-.02,.05,z-g*1.1)*(1.-.60*g));}
 vec2 e=vec2(.002,0);float gr=length(vec2(fh(u+e)-fh(u-e),fh(u+e.yx)-fh(u-e.yx)))/.004*K,ds=(i+1.-f)/max(gr,.3),du=(f-i)/max(gr,.3);
 vec3 c=mix(H(0x98A0AC),H(0xEDEBE6),i/(K-1.));float gl=(.45+.55*sin(P+i*1.7+u.x*1.6));c+=H(0xFF9A5A)*exp(-ds/.045)*.70*gl+H(0xFFC892)*exp(-ds/.014)*.35*gl;                             // light leaks from under the next sheet
 c*=1.-.55*sh;c+=.10*exp(-du/.0035);return c*(1.+.035*(vn(u*380.)-.5))*mix(.90,1.04,smoothstep(-1.,1.,-u.x+u.y));}
vec3 bg(vec2 u){vec2 h=vec2(.33,.17)/R.y;return (one(u+h)+one(u-h)+one(u+vec2(-h.y,h.x))+one(u+vec2(h.y,-h.x)))*.25;}
vec3 fg(vec2 u){vec3 c=bgs(u,0.);vec2 l=normalize(vec2(-.70+.55*sin(P),.62+.18*cos(P)));float s=0.;for(int k=1;k<17;k++){float f=float(k)/16.;s=max(s,smoothstep(.003+.018*f,-.006,mk(u+l*f*.105))*(1.-.65*f));}float d=mk(u),a=aa(d);c*=1.-.58*s*(1.-a);c+=H(0xFF9A5A)*exp(-max(d,0.)/.018)*.40*(.6+.4*sin(P+1.))*(1.-a);
 if(a>0.){float e=-d/(RR*S);vec2 ou=normalize(dl+1e-5);float g=dot(ou,l);vec3 m=H(0xFBFAF6)*(.93+.05*g*smoothstep(.16,.02,e));m+=H(0xFFF6E8)*exp(-sq((e-.04)/.03))*max(g,0.)*.35;m*=1.-.16*exp(-sq((e-.05)/.04))*max(-g,0.);c=mix(c,m*(1.+.03*(vn(u*380.)-.5)),a);}
 return mix(c,H(0x23272E),txt(u));}
`},
{en:"Ink Current",ar:"",bloom:0.05,exp:1.0,gr:0.008,n:0,loop:16,art:"",src:String.raw`vec3 bg(vec2 u){vec2 q=u*vec2(1.0,1.35)+vec2(.3,0.);vec2 a=fold2(q,.50,1.);float n=.5*flow(a*1.7,vec2(1.1,.4),2.)+.3*flow(a*3.9+3.,vec2(1.8,-1.),3.)+.2*flow(a*9.+3.,vec2(2.8,2.),4.),m=.5+.5*sin(a.x*1.6-a.y*1.3-P*2.+n*3.),w=.5+.5*sin(a.y*2.3+a.x*.6+P+n*2.5);       // pigment turning in clear water
 vec3 c=H(0xD9DCE2);c=mix(c,H(0x2E6FB8),smoothstep(.44,.66,m)*.92);c=mix(c,H(0x0C2450),smoothstep(.74,.92,m*.8+n*.35));c=mix(c,H(0xF0602C),smoothstep(.66,.80,w)*.95);c=mix(c,H(0xFFC27E),smoothstep(.86,.98,w*.9+n*.18)*.8);
 c*=.90+.22*n;return c;}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);float tl=smoothstep(.30,.42,dot(bgs(vec2(0,-.215),6.),vec3(.3,.5,.2)));b=mix(b,mix(bgs(u,4.)*.55,mix(bgs(u,4.),vec3(.9),.5),tl),smoothstep(.07,.0,length(max(abs(u+vec2(0,.215))-vec2(.11,.012),0.)))*.75);vec3 c=chrome(u,b,normalize(vec2(-.55+.4*sin(P),.8)),H(0xFFFFFF),.62,1.6,1.15);return mix(c,mix(vec3(.99),H(0x0C2450),tl),txt(u));}
`},
{en:"Wind Tunnel",ar:"",bloom:0.26,exp:1.0,gr:0.005,n:0,loop:16,art:"",src:String.raw`// air arrives level, climbs along the slant of the mark, passes through it and leaves level again
float th_(float x){return tanh(x/.31);}
vec3 bg(vec2 u){float d=1.,wk=smoothstep(.25,1.2,u.x);vec2 v=u;v.y-=.215*th_(u.x)*(1.-.35*smoothstep(.1,.7,abs(u.y)));v.y+=wk*(.045*sin(u.x*7.-P*6.)+.026*sin(u.x*12.-P*9.+1.));float ps=v.y+.022*sin(u.x*2.3+P)+.012*sin(u.x*5.-P*2.+v.y*6.);vec3 c=mix(H(0x090D14),H(0x16283E),smoothstep(.7,-.7,u.y+.3*u.x));
 float gx=max(length(vec2(dFdx(ps),dFdy(ps)))*R.y,.22);
 float ph=u.x*.9+.35*sin(ps*9.),sm_=.6*flow(vec2(ph*1.1,ps*7.),vec2(-3.6,0.),2.)+.4*flow(vec2(ph*2.3,ps*17.),vec2(-7.,0.),3.);c+=mix(H(0x2F6FC0),H(0xE0683A),smoothstep(.45,.75,flow(vec2(ph*.8,ps*4.+3.),vec2(-2.,0.),1.)))*sm_*sm_*.55*smoothstep(.0,.05,d);      // smoke first
 for(int j=0;j<3;j++){float k=j==0?22.:j==1?47.:96.,z=ps*k+float(j)*.37,i=floor(z),f=abs(z-i-.5)/k/gx,h=h1(vec2(i,float(j)*7.+2.)),h2=h1(vec2(i,float(j)*3.+11.)),n=2.+floor(h*4.);                    // then threads at three depths
  float s=fract(u.x*.36-p*n+h2*5.),st=.05+pow(s,3.2)*smoothstep(1.,.90,s)*(j==0?1.5:j==1?1.0:.55)*(.25+.75*h2),w=(j==0?.0060:j==1?.0017:.0009)*(.6+.8*s);vec3 q=mix(H(0x3F8CE0),H(0xEEF5FF),pow(s,5.)*.9);q=mix(q,mix(H(0xF0602C),H(0xFFD3A8),pow(s,6.)),step(.74,h));
  c+=q*st*exp(-sq(f/max(w,.8/R.y)))*(j==0?.38:1.)*smoothstep(.002,.03,d);}
 return c;}
vec3 thr(float x,float y,float w0){vec3 c=vec3(0);for(int j=0;j<3;j++){float k=j==0?9.:j==1?19.:37.,z=y*k+float(j)*.37,i=floor(z),f=abs(z-i-.5)/k,h=h1(vec2(i,float(j)*7.+2.)),h2=h1(vec2(i,float(j)*3.+11.)),n=2.+floor(h*4.),s=fract(x*.9-p*n+h2*5.),st=.10+pow(s,2.6)*smoothstep(1.,.92,s)*(j==0?1.4:1.)*(.35+.65*h2);
  vec3 q=mix(H(0x3F8CE0),H(0xEEF5FF),pow(s,4.)*.9);q=mix(q,mix(H(0xF0602C),H(0xFFD3A8),pow(s,5.)),step(.70,h));c+=q*st*exp(-sq(f/((j==0?.030:j==1?.012:.007)*w0)))*(j==0?.45:1.);}return c;}
// the mark is made of the same air: crystal, with the threads streaming along each stroke and round its body
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b*=1.-.30*smoothstep(.05,.0,mk(u));vec3 c=crystal(u,b,normalize(vec2(-.45+.4*sin(P),.8)),H(0xEAF2FF),.80,6.2,1.8,1.6);float d=mk(u),a=aa(d);if(a>0.){vec2 ax=vec2(.6853,.7282),an=vec2(-.7282,.6853);float r=length(dl)/RR,v=dot(dl,an)/RR,z=sqrt(max(1.-r*r,.0)),th=atan(v,z)/1.5708,x=dot((u-MC),ax)*1.4+.10*th*th;
  vec3 t1=thr(x+.2,th*.55+.12*sin(x*3.-P)+ga.x*.013,1.),t2=thr(x*.8+.6,-th*.42+.10*sin(x*2.6+P)+3.+ga.x*.013,1.6);c*=mix(1.,.80,z);c+=a*(t1*(.35+.75*z)+t2*.30*z);c=mix(c,c*1.15+H(0x9CC4FF)*.04,a);}
 return mix(c,vec3(.98),txt(u));}
`},
{en:"Satin Wind",ar:"",bloom:0.06,exp:1.0,gr:0.006,n:0,loop:16,art:"",src:String.raw`float ht(vec2 u){vec2 q=u;q.y+=.10*sin(u.x*2.1-P*2.);float a=q.x*2.7+q.y*1.5;return .100*sin(a-P*3.+.8*sin(q.y*2.6+P))+.050*sin(a*2.1+q.y*2.4-P*5.+1.2*sin(q.x*1.7-P))+.017*sin(a*4.6-q.y*3.-P*7.);}
float hh(vec2 u){float d=mk(u);return ht(u);}
vec3 bg(vec2 u){float e=.0018,h=hh(u);vec2 g=vec2(hh(u+vec2(e,0))-h,hh(u+vec2(0,e))-h)/e;vec3 N=normalize(vec3(-g*2.1,1.)),L=normalize(vec3(-.55,.62,.60));float df=max(dot(N,L),0.),nh=dot(N,normalize(L+vec3(0,0,1))),s=pow(max(nh,0.),18.),s2=pow(max(dot(N,normalize(vec3(.75,-.3,.8))),0.),14.);
 float in_=0.;vec3 lo=mix(H(0x14243C),H(0x8D7C70),in_),hi=mix(H(0x6E93BE),H(0xFFF3E4),in_);vec3 c=mix(lo,hi,pow(df,1.3));c+=H(0xEAF3FF)*s*(.34+.25*in_)+H(0xE88A5A)*s2*.26*(1.-in_);                                // the cloth moves, the woven logo holds its place
 return c*(1.+.045*sin(dot(u,vec2(900.,520.)))*.5);}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b*=1.-.35*tbox(u,.06);vec3 c=crystal(u,b,normalize(vec2(-.6+.5*sin(P),.8)),H(0xFFF7EE),.82,6.2,.3,1.1);return mix(c,vec3(.98),txt(u));}
`},
{en:"Particle Sea",ar:"",bloom:0.32,exp:1.0,gr:0.004,n:330000,loop:16,art:"",src:String.raw`//points 330000
vec3 bg(vec2 u){float n=.6*flow(u*vec2(1.1,2.4),vec2(.8,.3),1.)+.4*flow(u*vec2(2.7,5.),vec2(1.6,.6),2.);vec3 c=mix(H(0x090A0C),H(0x000000),smoothstep(-.1,.5,u.y));c+=H(0x9AA0A8)*.10*exp(-sq((u.y+.02)/.15))*exp(-sq((u.x-.72-.25*sin(P))/.50))*(.25+.6*n)+H(0xAEB6C2)*.16*exp(-sq((u.y+.02)/.20))*exp(-sq((u.x+.70+.2*sin(P))/.65))*(.2+.6*n);return c*mix(1.,.55,smoothstep(-.1,-.5,u.y));}
float sea(vec2 w){float t=dot(w,vec2(1.2,1.0));return .15*sin(t*1.3+P*2.+.6*sin(w.y*.9))+.085*sin(w.x*2.4-w.y*1.6+P*3.+1.)+.045*sin(w.y*4.3+w.x*1.3+P*4.)+.020*sin(w.x*7.1+w.y*3.+P*6.);}
void pt(int id,out vec2 q,out float s,out vec3 c){float k=hu(id,3),m=hu(id,4);bool sp_=id>=280000;int w=800;float a=(float(id%w)+.5+.7*(k-.5))/float(w),b=(float(id/w)+fract(p*14.)+.7*(m-.5))/350.;if(sp_){a=hu(id,1);b=.10+.65*hu(id,2);}
 float z=.50+5.6*b*b+.25*b,x=(a-.5)*2.9*z,h=sea(vec2(x,z)),hi=smoothstep(-.12,.22,h),li=0.,al=1.;
 if(sp_){float l=fract(k*7.+p*(1.+floor(m*2.)));if(hi<.55){s=0.;q=vec2(9);c=vec3(0);return;}h+=l*(.08+.45*m*m)+.02*sin(l*9.+k*30.);x+=l*(.15+.5*k)*z*.4;al=sin(l*3.14159)*(1.-l)*1.3;li=.4;}                              // spray leaves the crests
 q=vec2(x,-.52+h)/z*1.02+vec2(0,.03);q.y+=.05*x/z;float co=abs(1./z-.62);s=(.6+1.0*hi+(sp_?.5:0.))*mix(1.5,.75,smoothstep(.5,3.,z))+co*3.0*step(.6,1./z);
 c=mix(H(0x4A5058),H(0xE6EAF0),hi);c=mix(c,H(0xFFFFFF),smoothstep(-.1,1.0,q.x+.15*sin(P))*smoothstep(.15,.75,hi));c=mix(c,vec3(1.),pow(hi,7.)*.5);float un=exp(-sq(q.x/.30))*exp(-sq((q.y+.30)/.12));
 c*=(.05+1.05*hi*hi+li+.45*un)*al*smoothstep(1.,.78,b)*(.4+.9*m)*min(1.,2.2/(s*s));if(mk(q)<.002)c*=.06;c*=mix(.10,1.,smoothstep(.0,.05,length(max(abs(q+vec2(0,.215))-vec2(.12,.02),0.))));}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);float d0=mk(u);b+=H(0xDDE4EE)*exp(-max(d0,0.)*20.)*.025;vec3 c=crystal(u,b,normalize(vec2(-.5+.6*sin(P),.8)),H(0xF6F8FC),.84,7.,.5,.8);float d=mk(u),a=aa(d);if(a>0.){float e=clamp(-d/(RR*S),0.,1.);vec2 o=normalize(dl+1e-5);
  vec3 k=mix(H(0xAAB4C2),H(0xE9E6E2),smoothstep(-.25,.28,u.x+.08*sin(P)));c+=a*k*.55*(pow(1.-e,2.)*(.35+.75*max(dot(o,vec2(.3,-.95)),0.))+.16);c+=a*H(0xFFFFFF)*.30*pow(.5+.5*sin(dot(u,vec2(5.,5.4))-P*2.),12.)*smoothstep(0.,.4,e);}return mix(c,vec3(.98),txt(u));}
`},
{en:"LS8 Blueprint",ar:"",bloom:0.16,exp:1.0,gr:0.006,n:0,loop:16,art:"car",src:String.raw`//art car
// the LS8 in true side elevation, on the drawing board: lines are laid in the order a designer lays them, then measured
const float SC=.003180;const vec2 OR=vec2(335.,148.);
vec2 sh_(){return vec2(.028*sin(P)-.010,-.022);}
vec2 toC(vec2 u){vec2 q=u-sh_();return vec2(q.x,-q.y)/SC+OR;}
vec3 car(vec2 q,float l){for(int i=0;i<2;i++){vec2 c=vec2(i==0?137.3:527.3,201.5),v=q-c;if(length(v)<36.){v=rot(-P)*v;q=c+v;break;}}return (q.x<1.||q.y<1.||q.x>669.||q.y>269.)?vec3(0):textureLod(A,vec2(q.x/670.,1.-q.y/270.),l).rgb;}
float gr(vec2 u,float s,float w){vec2 g=abs(fract(u/s+.5)-.5)*s;return max(ln(g.x,w),ln(g.y,w));}
float sgm(vec2 q,vec2 a,vec2 b){float t;return sg(q,a,b,t);}
// plotter digits
float dg(vec2 q,int n){float d=1e3;q.x-=q.y*.12;
 #define S_(a,b,c,e) d=min(d,sgm(q,vec2(a,b),vec2(c,e)))
 if(n==0||n==2||n==3||n==5||n==6||n==7||n==8||n==9)S_(.12,1.,.48,1.);if(n==0||n==4||n==5||n==6||n==8||n==9)S_(0.,.88,0.,.5);if(n==0||n==1||n==2||n==3||n==4||n==7||n==8||n==9)S_(.6,.88,.6,.5);
 if(n==2||n==3||n==4||n==5||n==6||n==8||n==9)S_(.12,.5,.48,.5);if(n==0||n==2||n==6||n==8)S_(0.,.5,0.,.12);if(n==0||n==1||n==3||n==4||n==5||n==6||n==7||n==8||n==9)S_(.6,.5,.6,.12);if(n==0||n==2||n==3||n==5||n==6||n==8||n==9)S_(.12,0.,.48,0.);return d;}
float num(vec2 u,vec2 c,int v,float s){vec2 q=(u-c)/s+vec2(1.65,.5);int i=int(floor(q.x/.9));if(i<0||i>3||q.y<-.3||q.y>1.3)return 0.;int k=v;for(int j=0;j<3-i;j++)k/=10;q.x-=.9*float(i);return ln(dg(q,k%10)*s,.0011);}
float dimh(vec2 u,float a,float b,float y,float o_,int v){float f=smoothstep(.0,.16,fract(p+o_))*smoothstep(1.,.90,fract(p+o_)),m=(a+b)*.5,h=(b-a)*.5*f,x=abs(u.x-m),g=step(.062,x);float l=ln(u.y-y,.0008)*step(x,h)*g;
 l+=ln(sgm(vec2(x,u.y-y),vec2(h-.012,.0045),vec2(h,0.)),.0009)+ln(sgm(vec2(x,u.y-y),vec2(h-.012,-.0045),vec2(h,0.)),.0009);l+=(ln(u.x-a,.0005)+ln(u.x-b,.0005))*step(abs(u.y-y),.018)*f;return l*step(.02,f)+num(u,vec2(m,y),v,.022)*smoothstep(.5,1.,f);}
vec3 bg(vec2 u){vec3 c=mix(H(0x123F86),H(0x061B45),smoothstep(-.1,1.35,length((u-vec2(-.35+.25*sin(P),.18))*vec2(.85,1.1))));c*=1.+.05*(fbm(u*vec2(8.,12.))-.5);vec2 s=sh_();
 c+=H(0x86B4F4)*(gr(u-s,.0329,.0003)*.055+gr(u-s,.1645,.0004)*.12);
 vec2 q=toC(u);float px=1./(R.y*SC),lv=max(log2(px*6.),0.);vec3 k=car(q,lv);float ink=k.r*mix(1.,1.5,smoothstep(0.,2.,lv)),od=(textureLod(A,vec2(q.x/670.,1.-q.y/270.),0.).g*255.-12.)/235.;
 float f=fract(p+.02),i=smoothstep(.0,.40,f)*1.06,hold=smoothstep(.93,.80,f),on=smoothstep(i,i-.015,od)*hold,tip=exp(-sq((od-i)/.012))*step(f,.41);float base=.24;                               // never an empty sheet
 float body=smoothstep(.2,.35,car(q,2.).b);
 // section lines of the body surface, uncovered by a scanning plane
 float xs=mix(-40.,710.,fract(p*2.+.35)),w=q.x-xs,tr=exp(min(w,0.)/95.)*exp(-max(w,0.)/6.);float by=(q.y-27.)/192.,cu=q.x+13.*sin(by*2.9+.3)*(q.x-335.)/335.,v1=abs(fract(cu/11.)-.5)*11.,hy=q.y+7.*cos((q.x-330.)/210.)*(by-.45),v2=abs(fract(hy/11.)-.5)*11.;
 float ms=(ln(v1*SC,.0003)+ln(v2*SC,.0003))*body;c+=H(0x6FB2FF)*ms*(.09+1.10*tr);c+=H(0xBFE0FF)*exp(-sq(w/1.1))*.50*step(12.,q.y)*step(q.y,250.);c+=H(0x2C6FD2)*tr*.12*step(12.,q.y)*step(q.y,250.);
 float fade=1.-.62*max(smoothstep(.055,.0,mk(u)),tbox(u,.05));c+=H(0xDCEBFF)*ink*(base+.72*on+.25*tr)*fade;c+=H(0xFFFFFF)*ink*tip*1.3*fade;
 // centre lines and ground
 float da=step(.22,abs(fract(u.x/.05)-.5))+step(abs(fract(u.x/.05)-.5),.06),db=step(.22,abs(fract(u.y/.05)-.5))+step(abs(fract(u.y/.05)-.5),.06);vec2 w1=vec2(137.3-OR.x,OR.y-201.5)*SC+s,w2=vec2(527.3-OR.x,OR.y-201.5)*SC+s;float cl=(ln(u.x-w1.x,.0004)+ln(u.x-w2.x,.0004))*db*step(abs(u.y-w1.y+.02),.27)+ln(u.y-w1.y,.0004)*da*step(.0,max(-(u.x-w1.x-.2),(u.x-w2.x+.2)));float gy=(OR.y-248.)*SC+s.y;cl+=ln(u.y-gy,.0007)*1.4;c+=H(0x9CC6FF)*cl*.38*fade;
 // dimensions, in the brand's amber
 float x0=(29.-OR.x)*SC+s.x,x1=(646.-OR.x)*SC+s.x,yt=(OR.y-27.)*SC+s.y;float d=dimh(u,w1.x,w2.x,gy-.050,.72,3060)+dimh(u,x0,x1,yt+.045,.60,5085);vec2 r=vec2(u.y,-(u.x-x1-.075));d+=dimh(vec2(u.y,u.x),gy,yt,x1+.065,.50,1807)*0.;
 {float f2=smoothstep(.0,.16,fract(p+.50))*smoothstep(1.,.90,fract(p+.50)),m=(gy+yt)*.5,h=(yt-gy)*.5*f2,y=abs(u.y-m),X=x1+.052;d+=ln(u.x-X,.0008)*step(y,h)*step(.026,y)+(ln(sgm(vec2(y,u.x-X),vec2(h-.012,.0045),vec2(h,0.)),.0009)+ln(sgm(vec2(y,u.x-X),vec2(h-.012,-.0045),vec2(h,0.)),.0009))*step(.02,f2)+(ln(u.y-gy,.0005)+ln(u.y-yt,.0005))*step(abs(u.x-X),.018)*f2+num(u,vec2(X,m),1807,.022)*smoothstep(.5,1.,f2);}
 return c+H(0xFFA468)*d*.95;}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);float d0=mk(u);b=mix(b,bgs(u,2.),smoothstep(.03,.0,d0)*.6);b*=1.-.35*max(smoothstep(.07,.0,d0),tbox(u,.06));vec3 c=crystal(u,b,normalize(vec2(-.55+.45*sin(P),.8)),H(0xEEF5FF),.80,5.,.5,2.2);c=lit(u,c,H(0x6FAEFF),H(0xFFB27C),.36);return mix(c,vec3(1.),txt(u));}
`},
{en:"Body Lines",ar:"",bloom:0.1,exp:1.0,gr:0.006,n:0,loop:16,art:"car",src:String.raw`//art car
// the front of the LS8 as a studio relief: every surface is a sheet of its own, engraved with the designer's lines
vec2 toC(vec2 u){float z=.00575;vec2 o_=vec2(232.+26.*sin(P),121.+5.*sin(P+1.2));return vec2(u.x,-u.y)/z+o_;}
vec3 car(vec2 q,float l){vec2 c=vec2(q.x<330.?137.3:527.3,201.5),v=q-c;if(length(v)<36.2)q=c+rot(-26./46.*sin(P)-P*0.)*v;return textureLod(A,vec2(q.x/670.,1.-clamp(q.y,1.,269.)/270.),l).rgb;}
float hh(vec2 q){return .55*car(q,1.8).b+.45*car(q,3.6).b;}
vec3 bg(vec2 u){vec2 q=toC(u);float px=1./(R.y*.00575);float h=hh(q);vec2 L=normalize(vec2(-.70+.45*sin(P),.66));float sh=0.;float jt=h1(FC());for(int i=0;i<20;i++){float f=(float(i)+jt)/20.;sh=max(sh,smoothstep(.02,.16,car(q+vec2(L.x,-L.y)*f*11.,2.6).b-h-f*.10)*(1.-.55*f));}
 float e=1.1;vec2 g=vec2(hh(q+vec2(e,0))-hh(q-vec2(e,0)),-(hh(q+vec2(0,e))-hh(q-vec2(0,e))));float lt=dot(-g,L)*2.6;
 // the body is not flat: a soft crown over the doors and the wing
 float by=(q.y-100.)/120.,cr=.10*sin(by*3.0+.4)+.05*sin(q.x/46.+by*2.+P);vec3 c=mix(H(0x94A6BF),H(0xE3E8EF),smoothstep(.0,.72,h));c*=.93+cr*.55*smoothstep(.4,.6,h);c*=1.+clamp(lt,-.45,.35);c*=1.-.46*sh;
 c*=mix(H(0xE2EAF6),H(0xFFF6EC),smoothstep(-.9,.9,u.x*.7+u.y+.35*sin(P)));vec2 k=abs(fract(q/14.+.5)-.5)*14.*.00575;c=mix(c,H(0x5D7CAE),max(ln(k.x,.0003),ln(k.y,.0003))*.13);
 float ink=car(q,max(log2(px*6.),0.)).r,od=(textureLod(A,vec2(q.x/670.,1.-q.y/270.),0.).g*255.-12.)/235.;float t=max(smoothstep(.055,.0,mk(u)),tbox(u,.05));c=mix(c,H(0x1D4A8E),ink*.80*(1.-.55*t));
 float r=fract(od*9.*.5-p*2.+q.x/900.),pl=pow(r,7.)*smoothstep(1.,.95,r);c=mix(c,H(0xF0682E),ink*pl*.95*(1.-.6*t));c+=vec3(1.)*exp(-sq((u.x+.35*u.y-mix(-1.7,1.7,fract(p+.2)))/.20))*.085*smoothstep(.35,.6,h);return c;}
vec3 fg(vec2 u){vec3 b=bgs(u,0.);b=mix(b,bgs(u,3.),tbox(u,.03)*.75);vec3 c=solid(u,b,vec3(-.55+.3*sin(P),.70,.75),H(0xA8B6CA),H(0xFFFFFF),1.8,.42);float d=mk(u);c=mix(c,H(0x1D4A8E),ln(d-.0012,.0009)*.75);return mix(c,H(0x0F2E60),txt(u));}
`}];
// LS8 loop engine: one WebGL2 context, three passes per frame (background, glass logo, film finish)
const LOOP = 16; // seconds, every idea closes exactly on this length
const Engine = (() => {
  const cv = document.createElement('canvas');
  const gl = cv.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true, depth: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const hdr = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  gl.getExtension('OES_texture_float_linear');
  const VS = '#version 300 es\nvoid main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,0,1);}';
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const prog = (body, vs) => {
    const g = gl.createProgram(); gl.attachShader(g, sh(gl.VERTEX_SHADER, vs || VS));
    const f = sh(gl.FRAGMENT_SHADER, LIB + body); gl.attachShader(g, f); gl.linkProgram(g);
    if (!gl.getProgramParameter(g, gl.LINK_STATUS)) throw Error((vs && gl.getShaderInfoLog(gl.getAttachedShaders(g)[0])) || gl.getShaderInfoLog(f) || gl.getProgramInfoLog(g));
    const u = {}; for (const n of ['R', 'p', 'B', 'T', 'C', 'bl', 'ex', 'gr', 'A', 'sf']) u[n] = gl.getUniformLocation(g, n);
    return { g, u };
  };
  const tex = (w, h, mip) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, mip ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, hdr ? gl.RGBA16F : gl.RGBA8, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f };
  };
  // "IM LS8", redrawn from the car's plate: bold IM, thin LS8
  const word = document.createElement('canvas'); word.width = 3072; word.height = 512;
  {
    const c = word.getContext('2d'), k = 512 * .045 / .1 / 100; // cap height .045 of the frame
    const W = 505; c.translate(1536 - W * k / 2, 256 - 50 * k); c.scale(k, k);
    c.strokeStyle = c.fillStyle = '#fff'; c.lineJoin = 'round';
    c.fillRect(0, 0, 27, 100);
    c.lineWidth = 27; c.stroke(new Path2D('M77.5 100V40C77.5 8 109 5 121 30L141 72C148 89 165 89 172 72L192 30C204 5 235.5 8 235.5 40V100'));
    c.lineWidth = 9; c.lineCap = 'butt';
    c.stroke(new Path2D('M289.500 0V84Q289.500 95.500 301 95.500H345'));
    c.stroke(new Path2D('M424 4.500H384Q364 4.500 364 24V29Q364 47 384 49L406 51Q426 53 426 71V76Q426 95.500 406 95.500H364'));
    c.stroke(new Path2D('M467 4.500H479Q496 4.500 496 22V31Q496 47.500 479 47.500H467Q450 47.500 450 31V22Q450 4.500 467 4.500ZM465 47.500H481Q500.500 47.500 500.500 67V76Q500.500 95.500 481 95.500H465Q445.500 95.500 445.500 76V67Q445.500 47.500 465 47.500Z'));
  }
  const T = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, word); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindVertexArray(gl.createVertexArray());
  const post = prog(POST), cache = {}, sizes = {};
  const get = i => cache[i] ||= { bg: prog(IDEAS[i].src + '\nvoid main(){o=vec4(max(bg(U),0.),1);}'), fg: prog(IDEAS[i].src + '\nvoid main(){o=vec4(clamp(fg(U),0.,40.),1);}'),
    // optional particle layer: every point's place is a closed function of the loop phase
    pt: IDEAS[i].n && prog('in vec4 vc;void main(){vec2 q=gl_PointCoord*2.-1.;o=vec4(vc.rgb*exp(-dot(q,q)*3.),1);}',
      LIB.replace('out vec4 o;', 'out vec4 vc;').replace('return gl_FragCoord.xy;', 'return vec2(0);') + IDEAS[i].src.replace(/vec3 fg\([^]*$/, '') + '\nvoid main(){vec2 q;float s;vec3 c;pt(gl_VertexID,q,s,c);float z=max(s*R.y/1080.,1.);vc=vec4(c*min(1.,sq(s*R.y/1080./z)),1);gl_PointSize=s<=0.?0.:z*2.;gl_Position=s<=0.?vec4(9,9,9,1):vec4(q*R.y/R*2.,0,1);}') };
  // optional drawing used by an idea, made once on first use
  const arts = {}, art = n => { if (!n) return; gl.activeTexture(gl.TEXTURE2); if (arts[n]) return gl.bindTexture(gl.TEXTURE_2D, arts[n]);
    const c = ART[n](), t = arts[n] = gl.createTexture(), an = gl.getExtension('EXT_texture_filter_anisotropic'); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
  const pass = (q, fb, w, h, p) => {
    gl.useProgram(q.g); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, w, h);
    gl.uniform2f(q.u.R, w, h); gl.uniform1f(q.u.p, p); gl.uniform1i(q.u.B, 0); gl.uniform1i(q.u.T, 1); gl.uniform1i(q.u.C, 0); gl.uniform1i(q.u.A, 2); gl.uniform1f(q.u.sf, pass.sf || 0);
  };
  return {
    cv, gl,
    render(i, p, w, h, nologo, off) {
      const I = get(i), z = sizes[w + 'x' + h] ||= { a: tex(w, h, 1), b: tex(w, h, 1) };
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      art(IDEAS[i].art); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T); gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, null);
      pass.sf = off || 0; pass(I.bg, z.a.f, w, h, p); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindTexture(gl.TEXTURE_2D, z.a.t); gl.generateMipmap(gl.TEXTURE_2D);
      if (!nologo) { pass(I.fg, z.b.f, w, h, p); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      if (!nologo && I.pt) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); pass(I.pt, z.b.f, w, h, p); gl.drawArrays(gl.POINTS, 0, IDEAS[i].n); gl.disable(gl.BLEND); }
      gl.bindTexture(gl.TEXTURE_2D, nologo ? z.a.t : z.b.t); gl.generateMipmap(gl.TEXTURE_2D);
      pass(post, null, w, h, p); gl.uniform1f(post.u.bl, IDEAS[i].bloom); gl.uniform1f(post.u.ex, IDEAS[i].exp); gl.uniform1f(post.u.gr, IDEAS[i].gr); gl.drawArrays(gl.TRIANGLES, 0, 3);
      return cv;
    }
  };
})();

const LOOPS=[{"n": "1", "t": "Dusk Waves", "i": 0, "po": "po/01.webp"}, {"n": "2", "t": "Steel Dunes", "i": 1, "po": "po/02.webp"}, {"n": "3", "t": "Stardust", "i": 2, "po": "po/03.webp"}, {"n": "4", "t": "Ember Horizon", "i": 3, "po": "po/04.webp"}, {"n": "5", "t": "Light Beam", "i": 4, "po": "po/05.webp"}, {"n": "6", "t": "Soft Fold", "i": 5, "po": "po/06.webp"}, {"n": "7", "t": "Space White", "i": 6, "po": "po/07.webp"}, {"n": "8A", "t": "Iris Dark", "i": 7, "po": "po/08.webp"}, {"n": "8B", "t": "Iris Light", "i": 8, "po": "po/27.webp"}, {"n": "9", "t": "Dawn Crystal", "i": 9, "po": "po/09.webp"}, {"n": "10", "t": "Spectral Arc", "i": 10, "po": "po/10.webp"}, {"n": "11A", "t": "Parallel Worlds", "i": 11, "po": "po/11.webp"}, {"n": "11B", "t": "Parallel Worlds Glass", "i": 12, "po": "po/38.webp"}, {"n": "12", "t": "Silicon Light", "i": 13, "po": "po/12.webp"}, {"n": "13", "t": "Champagne Metal", "i": 14, "po": "po/13.webp"}, {"n": "14", "t": "Window Light", "i": 15, "po": "po/14.webp"}, {"n": "15", "t": "Blade Wave", "i": 16, "po": "po/15.webp"}, {"n": "16", "t": "Still Water", "i": 17, "po": "po/16.webp"}, {"n": "17", "t": "Terrain", "i": 18, "po": "po/17.webp"}, {"n": "18", "t": "Caramel Cabin", "i": 19, "po": "po/18.webp"}, {"n": "20", "t": "Night Drive", "i": 20, "po": "po/20.webp"}, {"n": "21", "t": "Sunlit Opening", "i": 21, "po": "po/21.webp"}, {"n": "22", "t": "Paper Depth", "i": 22, "po": "po/22.webp"}, {"n": "23", "t": "Ink Current", "i": 23, "po": "po/23.webp"}, {"n": "24", "t": "Wind Tunnel", "i": 24, "po": "po/24.webp"}, {"n": "25", "t": "Satin Wind", "i": 25, "po": "po/25.webp"}, {"n": "26", "t": "Particle Sea", "i": 26, "po": "po/26.webp"}, {"n": "27", "t": "LS8 Blueprint", "i": 27, "po": "po/28.webp"}, {"n": "34", "t": "Body Lines", "i": 28, "po": "po/35.webp"}];
