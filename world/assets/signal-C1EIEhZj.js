import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n}from"./analytics-Dru8Rgx_.js";import{$t as r,Bt as i,Et as a,F as o,Gt as s,M as c,Ot as l,V as u,at as d,c as f,ct as p,k as m,lt as h,nn as g,q as _,r as v,rn as y,u as b,ut as x,zt as S}from"./three-wF71lUfW.js";import{I as C,L as w,M as ee,R as T,j as te,z as E}from"./sound-session-QTkcp9eF.js";import{n as ne,r as re}from"./announcements-3xznP-YZ.js";function ie(e){let t=Math.floor(e+86400)%86400;return[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function ae(e){return e<-124?`Before the signal`:e<-60?`Harbor signal`:e<-12?`Airspace closed`:e<0?`Final count`:e<22?`Liftoff`:e<60?`In the clouds`:`All clear`}function oe(e){return e>=-120&&e<-117?`Three chimes sound across the harbor.`:e>=-117&&e<-110?`Attention, Seattle residents. Please direct your attention toward Elliott Bay.`:e>=-60&&e<-53?`City FM  /  All flights are holding over downtown.`:e>=-10&&e<-4?`City FM  /  Cascadia is cleared for departure.`:e>=60&&e<63?`Three chimes sound across the harbor.`:e>=63&&e<71?`Thank you for your cooperation. Those remaining on Earth may resume normal activities.`:``}function se(e,t=!1,n=O,r=74){let i=e=>Number.isFinite(e)?k(e,n,r):-9,a=i(e),o=t&&a<r,s=performance.now();function c(e=performance.now()){if(!o)return a;let t=a+Math.max(0,e-s)/1e3;return t>=r?(a=r,o=!1,r):t}function l(e,t=!1){a=i(e),s=performance.now(),o=t&&a<r}return{time:c,seek:l,get playing(){return o},pause:()=>l(c()),resume:()=>l(a===r?-9:a,!0)}}var D,O,k,A,j=e((()=>{D=-720,O=-124,k=(e,t,n)=>Math.max(t,Math.min(n,e)),A=(e,t,n)=>{let r=k((n-e)/(t-e),0,1);return r*r*(3-2*r)}}));function ce(e){let t=Math.max(e,0),n=7.8+.232*t**2+9e-4*t**3,r=A(-11,-1.25,e),i=A(-2.3,1.6,e);return{height:n,power:r,burn:i,drive:(.22*r+.78*i)*(1-A(25,37,e)),blackout:A(-60,-36,e)*(1-A(60,71,e)),light:(.13*r+.87*i)*(.68+.32*Math.exp(-(((e-3)*.25)**2)))*(1-A(18,43,e))}}var M,N,P=e((()=>{j(),M={x:-94,y:0,z:-238,yaw:.31},N=[[-42,-13],[-42,13],[42,-13],[42,13]]})),le,ue=e((()=>{le=`varying vec3 p;
varying vec3 paint;
varying vec3 facing;
varying vec3 view;
uniform float thrust;

float hash(vec2 cell) {
  vec3 q=fract(cell.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

void main() {
  vec3 n=normalize(facing);
  vec3 eye=normalize(view);
  vec3 r=reflect(-eye,n);
  float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);

  // Follow the rolled plate around the ends. Lose the brushed finish
  // before it starts to crawl, retaining the broad light on the chines.
  vec2 q=abs(n.y)>.7 ? p.xz : vec2(abs(n.x)>.7 ? p.z : p.x,p.y);
  vec2 pixel=max(fwidth(q),.001);
  float grain=hash(floor(q*vec2(.43,5.)))-.5;
  grain*=1.-smoothstep(.06,.33,pixel.y);
  vec2 tile=q/vec2(5.8,1.7);
  tile.x+=.5*mod(floor(tile.y),2.);
  float plate=hash(floor(tile))-.5;
  float detail=1.-smoothstep(.65,2.8,max(pixel.x,pixel.y));
  vec2 seam=abs(fract(tile+.5)-.5)*vec2(5.8,1.7);
  float joint=max(0.,.5-min(seam.x/pixel.x,seam.y/pixel.y));
  float cloud=exp(-abs(r.y-.42+grain*.14+plate*.045*detail)*6.);
  float shore=exp(-abs(r.y+.11)*12.)*(.67+.33*sin(14.*r.x+5.*r.z));
  float light=clamp(dot(n,vec3(-.41,.8,.39)),0.,1.);
  vec3 color=paint*vec3(.64,.83,1.)*(.26+.48*light+grain*.13+detail*(.13*plate-.23*joint));
  color+=vec3(.09,.23,.35)*(.21*cloud+.46*rim+.15*light*light);
  color+=vec3(.15,.083,.043)*shore*(.45+rim);

  // The inboard reflections move with the ship, including in a mirror pass.
  vec2 port=abs(p.xz)-vec2(42.,13.);
  float d=length(vec2(length(port)-5.5,p.y));
  float bounce=(.052+thrust)*exp(-.24*d)*(.63+.45*max(0.,-n.y));
  color+=vec3(1.,.292,.048)*bounce;
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function F(e,t,n,r,i,a,o,s=a,l=o){let u=[],d=[];for(let[e,[t,n]]of q.entries()){u.push(t*a,r,n*o,t*s,i,n*l);let c=e*2,f=(c+2)%(q.length*2);d.push(c,c+1,f+1,c,f+1,f),e>0&&f!==0&&d.push(0,c,f,1,f+1,c+1)}let f=new b;f.setAttribute(`position`,new c(u,3)),f.setIndex(d);let p=f.toNonIndexed();p.computeVertexNormals(),e.shape(p,t,n,0,0)}function de(e,t,n){let r=[7356708,0xffbd67,0xc36526,0xffedab,0xcf783d,0xffcd79,3429744,0xfdab47,3153175,0xed914b,0xffdda1],i=new a;function o(a,o,s,c,l=!1){F(e,L,a,o,o+2.9,s,c),F(e,B,a,o,o+.43,s+.45,c+.48),F(e,z,a,o+2.59,o+3.16,s+.91,c+.78,s+.64,c+.46),l&&F(t,U,a,o+2.68,o+2.96,s+.97,c+.81);for(let[e,[u,d]]of q.entries()){let[f,p]=q[(e+1)%q.length],m=(f-u)*s,h=(p-d)*c,g=Math.hypot(m,h),_=Math.max(1,Math.round(g/(l?3.75:2.64))),v=g/_,y=h/g,b=-m/g,x=i.clone().rotateY(Math.atan2(y,b));for(let i=0;i<_;i++){let f=Math.floor((e+7)*17+o*7+i*7.31),p=(i+.5)/_,g=a+u*s+p*m,S=d*c+p*h,C=l?[U,2253712,0xa7e9f3,W][f%4]:r[f%r.length],w=l?1.61:f%7==2?.92:1.46;t.shape(x,C,g+y*.081,o+2.24-w/2,S+b*.081,v*.83,w,v*.83),!l&&f%5==0&&t.shape(x,3484198,g+y*.113,o+1.17,S+b*.113,.34,.92,.34),i%4==1&&C!==3153175&&n.add(g+y*.27,o+1.64,S+b*.27,l?1607318:9518610,3.39,1.67)}}}o(0,11.8,55,16.6),o(0,14.96,52,15.9),o(0,18.12,37,13.2);for(let r of[-1,1]){let i=r*41;F(e,I,i,18.12,22.42,7.6,8.2,5.8,6.7),F(e,z,i,20.8,22.51,6.62,7.53,9.28,10.75),o(i,22.51,9.2,10.78,!0),F(e,I,i,25.67,26.72,8.93,10.2,6.5,7.18);for(let a of[-1,1])e.box(z,i,27.14,a*4.1,6,.86,1.5),e.tube(R,i-3*r,28.23,a*4.1,.21,2.11),t.box(H,i-3*r,29.42,a*4.1,.49,.4,.49),n.add(i-3*r,29.53,a*4.1,H,2.75);e.shape(new s(2.15,14,8),z,i+r*1.1,26.34,0,1,.92,1)}}function fe(e,t,n){F(e,I,0,2.18,4.19,45,9,59,16.3),F(e,R,0,4.19,6.72,59,16.3,66,20),F(e,L,0,6.72,7.47,66.56,20.41),F(e,B,0,7.47,8.52,66.12,20,67,20.65),F(t,2929848,0,8.52,8.79,67,20.65),F(e,I,0,8.79,11.17,47,13.92),F(e,R,0,11.17,11.8,56,17.1);for(let r of[-1,1]){for(let n=-7;n<=7;n++){let i=n*5.65;e.box(n%4==0?V:z,i,9.96,r*16.46,.61,2.87,1.06,-Math.sign(n)*.44),t.box(n%5==0?5913906:H,i,10.16,r*14,4.71,1.46,.24),e.box(R,i,6.17,r*19.4,4.98,.89,.97),n%2==0&&t.box(W,i,7.04,r*20.43,1.1,.38,.21),e.box(R,i,2.18,r*7,4.67,.73,3.49)}e.box(R,r*62,9.3,0,3.73,1.04,16.4),e.box(V,r*64,9.28,0,.54,1.09,17.24);for(let i of[-1,1]){e.box(z,r*57,10.21,11.4*i,7.1,3.14,2.42,.23*r),e.box(I,r*58,11.68,11.4*i,5.89,.67,2.89),t.box(H,r*58,12.14,11.4*i,4.57,.32,1.21);let a=r<0?U:0xff3921;t.box(a,r*66.71,8.24,7.02*i,.64,.62,1.46),n.add(r*67.1,8.29,7.02*i,a,4.9),e.box(I,r*27.4,6.63,i*19.92,9.6,3.3,1.62);for(let n of[-3.27,0,3.27])e.box(V,r*27.4+n,6.84,i*20.72,1.45,3.46,.59,r*.29),t.box(H,r*27.4+n,6.92,i*21.04,.52,1.91,.12,r*.29);for(let t of[-1.55,1.55])e.box(R,r*25+t,15.43,i*16.67,1.95,7.7,1.89,r*.24),e.box(z,r*25+t,15.46,i*17.68,.79,7.71,.23,r*.24)}e.box(R,0,3.21,r*13.05,62,2.16,3.8),e.box(V,0,2.68,r*14.69,60,.86,.86),t.box(H,0,2.03,r*13.12,51,.27,.39);for(let n=-5;n<=5;n++)e.box(I,n*5.3,3.09,r*13.58,.81,2.43,4.18),t.box(W,n*5.3,1.82,r*14.19,.48,.21,.51)}e.box(L,0,1.73,0,85,1.24,9.42);for(let n=-10;n<=10;n++)e.box(R,n*3.97,1.26,0,2.39,.75,8.18),t.box(n%4==0?U:3429475,n*3.97,.83,0,.45,.2,4.68)}function pe(e,t,n,r){F(e,R,0,21.26,22.5,29,8.8,25,7.2),F(e,L,0,22.5,23.02,24,6.2);for(let n=-7;n<=7;n++)e.box(B,n*3.1,23.09,0,2.86,.26,11.8),t.box(0xa36f4a,n*3.1,23.25,0,.36,.15,10.06);function a(t,n,r,a){let o=new i(a.map(([e,t])=>new g(e,t))),s=new m(o,{depth:r,bevelEnabled:!1});e.shape(s,t,0,0,n-r*.5)}for(let n of[-1,1]){let i=n*8.24;e.box(R,9,21.97,i,24,1.65,4.9),a(I,i,3.87,[[-3,22.6],[7,26.7],[13.8,34.4],[19.3,34.4],[16.7,22.6]]),a(V,i,3.96,[[2,22.6],[15.2,34.5],[18.3,34.5],[10.1,22.6]]),a(z,i,3.81,[[18.27,22.6],[20.4,31.47],[22.1,30.86],[21,22.6]]),t.box(U,16.52,34.62,i,5.64,.47,3.98),t.box(W,12.76,28.55,i+n*2.07,.4,11.2,.22,-.6),r.add(16.5,34.93,i,3134709,4.26,1.55),e.box(I,-13,22.35,i,12,2.03,5.17);for(let t=0;t<5;t++)e.box(z,-17+t*2,23.63,i,.68,.76,4.14,-.28);for(let r=-4;r<=4;r++){let i=r*6.8;e.box(R,i,21.43,n*12.04,6.43,.39,1.59),t.box(H,i,21.69,n*12.04,1.72,.21,.64)}}e.tube(I,-16,25.49,0,2.13,4.75),e.tube(z,-16,31.2,0,.38,8.2),e.tube(R,-16,30.92,0,1.04,1.98),e.box(z,-16,32.03,0,8.43,.38,.69),e.box(R,-16,34.68,0,4.31,.43,.76),n.tube(16724e3,-16,35.73,0,.84,1.19)}function me(e,t){function n(e){return new _(e.map(([e,t])=>new g(e,t)),32)}let r=n([[6.61,1.07],[6.58,1.92],[7.63,3.61],[7.63,5.86],[6.7,7.48],[0,7.48]]),i=n([[4.57,.41],[5.24,0],[5.94,0],[6.61,.43],[6.61,1.07]]),a=n([[7.18,2.82],[7.58,3.38]]),o=n([[0,1.76],[3.37,1.76],[4.57,.41]]),s=n([[7.63,4.04],[7.89,4.3],[7.89,5.54],[7.63,5.81]]);for(let n of[-42,42])for(let c of[-13,13]){e.shape(r,I,n,0,c),e.shape(s,R,n,0,c),t.shape(i,0xffdb7a,n,0,c),t.shape(a,0xff7620,n,0,c),t.shape(o,0xff9742,n,0,c),t.tube(0xfff6c2,n,1.51,c,2.74,.52);for(let t=0;t<16;t++){let r=t*Math.PI/8,i=new f(.68,3.66,.74).rotateY(r);e.shape(i,t%4==1?V:z,n+Math.sin(r)*7.8,4.67,c+Math.cos(r)*7.8)}}}function he(){let e=new o;e.name=`Midnight liner`;let t=new n,i=new n,a=new n,s=new n,c=new T;fe(t,i,c),de(t,i,c),pe(t,i,s,c),me(t,a);let l=new r(0),u=new S({vertexColors:!0,uniforms:{thrust:l},vertexShader:`
      varying vec3 p;
      varying vec3 paint;
      varying vec3 facing;
      varying vec3 view;
      void main() {
        p=position;
        paint=color;
        facing=normal;
        vec4 eye=modelViewMatrix*vec4(position,1.);
        view=-eye.xyz*mat3(modelViewMatrix);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:le});e.add(new h(t.geometry(),u));function d(t){let n=new x({vertexColors:!0,fog:!1,toneMapped:!1});return n.polygonOffset=t===i,n.polygonOffsetUnits=-1,e.add(new h(t.geometry(),n)),n.color}d(i);let f=d(a),p=d(s);c.attach(e);function m(e,t){l.value=t,f.setRGB(.32+t*2.1,.082+t*1.46,.041+t);let n=e/2.8-Math.floor(e/2.8),r=Math.min(Math.abs(n-.1),Math.abs(n-.23));p.setScalar(.09+2.5*Math.exp(-r*r*1150))}return m(0,0),{root:e,update:m}}var I,L,R,z,B,V,H,U,W,G,K,q,ge=e((()=>{v(),t(),E(),ue(),I=1585737,L=925229,R=4547706,z=0xa3bec8,B=1471351,V=0xde703a,H=0xffad46,U=6681599,W=0xffecb6,G=[[1,.41],[.947,.72],[.786,.958],[.636,1]],K=[...G,...G.map(([e,t])=>[-e,t]).reverse()],q=[...K,...K.map(([e,t])=>[-e,-t])]}));function _e(e){let t=new n,r=new T,i=728101,a=2704209,s=4219507,c=0xffbe64;t.box(i,0,-.9,0,167,4.7,10);for(let e of[-1,1]){t.box(i,0,.1,e*25,173,5.9,9),t.box(s,0,3.3,e*25,173,.66,9.2),t.box(i,0,4,e*24,173,.91,2.2);for(let n=-14;n<=14;n++){let i=n*5.9;t.box(a,i,.3,e*29.6,1.14,5.8,.7),t.box(c,i,1.4,e*30,2.8,.3,.5),n%2==0&&r.add(i,1.38,e*30,c,2.8),n%4==0&&t.box(a,i,4.45,e*25,1.3,1.8,3.7)}t.box(i,e*74,.44,0,19,5.65,47);for(let n of[-1,1]){let o=e*78,l=n*22;for(let e of[-1,1])t.box(a,o+e*3.8,17,l,1.3,32,2.8);for(let e=0;e<6;e++){let n=5+e*4.7;t.box(s,o,n,l,9,.43,3.4),t.box(a,o,n+2.3,l,8.93,.73,1.8,e%2?.55:-.55),e%2==0&&t.box(8452863,o,n+.5,l+1.81,5,.38,.33)}t.box(i,o,33,l,11,3.2,5),t.box(c,o,33.5,l+2.53,8,.6,.4),t.tube(a,o,38,l,.44,8),r.add(o,42,l,0xff3025,6),r.add(o,33.1,l+3,c,4.9)}}for(let e=-3;e<=3;e++){let n=e*18;Math.abs(n)>23||t.box(a,n,1.1,0,6,3,49)}t.mesh(e,!0).material.fog=!1,r.attach(e);let l=[-1,1].map(t=>{let r=new n;r.box(9654850,10,0,0,22,1.5,3),r.box(i,16,1.2,0,13,1.1,2),r.box(s,21,0,0,2.2,3,5);for(let e=0;e<=6;e++)r.box(c,e*3,0,1.6,1.4,.32,.46);let a=new o;a.position.set(t*76,16,0),a.rotation.y=t===-1?0:Math.PI,e.add(a);let l=r.mesh(a,!0);return l.material.fog=!1,l});return e=>{for(let t of l)t.rotation.z=1.34*A(-27,-11,e)}}var ve=e((()=>{v(),t(),E(),j()})),ye,be=e((()=>{ye=`uniform sampler2D grain;
uniform float seconds, height, light, power;
uniform vec3 bounds;
varying vec3 point, eye;
float noise(vec3 p){
  vec3 f=fract(p), cell=floor(p);
  f=f*f*(3.-2.*f);
  vec2 uv=cell.xy+vec2(37.,17.)*cell.z+f.xy+.5;
  return mix(texture2D(grain,uv/256.).r,texture2D(grain,(uv+vec2(37.,17.))/256.).r,f.z);
}
float fbm(vec3 q){
  return noise(q)*.58+.28*noise(q*2.07)+.14*noise(q*4.33);
}

// Intersect each sightline with the local steam or cloud volume. Keep
// the grain in world space so the two windows see the same billows.
void main(){
  vec3 ray=normalize(point-eye);
  vec3 inv=sign(ray)/max(abs(ray),vec3(.000001));
  vec3 a=(-bounds-eye)*inv;
  vec3 b=(bounds-eye)*inv;
  vec3 lo=min(a,b),hi=max(a,b);
  float enter=max(0.,max(lo.x,max(lo.y,lo.z)));
  float leave=min(hi.x,min(hi.y,hi.z));
  float stepLength=(leave-enter)/float(STEPS);
  float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 p=eye+(enter+stepLength*(.14+.72*dither))*ray;
  vec4 cloud=vec4(0.);
  for(int i=0;i<STEPS;i++){
    vec3 uv=p/bounds;
    #ifdef TRAIL
    float r=max(abs(uv.y),length(uv.xz));
    #else
    float r=length(uv);
    #endif
    if(r<1.) {
     #ifdef CEILING
      vec3 flow=p*vec3(.020,.038,.023)-vec3(seconds*.044,0.,seconds*.029);
      float n=fbm(flow+9.);
      float w=(1.-smoothstep(.34,1.,r))*(.041+smoothstep(.33,.69,n+.15-.24*r));
      float thick=1.-exp(-w*stepLength*.095);
      vec3 jet=vec3(abs(p.x)-40.,p.y+186.-height,p.z);
      float cliff=smoothstep(.13,.91,noise(flow*1.8+vec3(0.,-1.3,.3)));
      float hot=light*exp(-.000105*dot(jet,jet))*(.16+1.8*cliff*cliff+.46*n);
      float air=clamp(.5+(.5-n)*1.52-uv.y*.49,.08,1.);
      vec3 shade=mix(vec3(.004,.012,.018),vec3(.046,.137,.194),air*air);
      shade+=hot*mix(vec3(.24,.039,.009),vec3(1.39,.48,.061),air);
     #elif defined(TRAIL)
      // Age varies up the column. The lower wake breaks up first as
      // crosswind pushes it clear of the launch pad.
      float h=p.y+94.;
      float age=max(0.,seconds-2.*sqrt(max(0.,h-7.8)));
      float drift=age*(.61+.35*sin(h*.069+seconds*.056));
      float shift=noise(vec3(p.y*.041,p.z*.044,seconds*.084))-.5;
      vec2 pair=vec2(abs(p.x-drift+shift*(age+5.))-42.,p.z+age*.23);
      float radius=length(pair*vec2(1.,.69));
      float edge=6.+smoothstep(0.,25.,age)*21.;
      float core=1.-smoothstep(.24*edge,edge+8.,radius);
      if(core<.002||h>height-5.){p+=ray*stepLength;continue;}
      float n=fbm((p-vec3(drift,seconds*1.17,seconds*.21))*.067+17.);
      float haze=smoothstep(.31,.72,n+.14*core);
      float birth=smoothstep(h+5.,h+45.,height)*smoothstep(10.,17.,seconds);
      float fade=(1.-smoothstep(5.,33.,age))*(1.-smoothstep(39.,56.,seconds));
      float w=core*birth*fade*(1.-smoothstep(.76,1.,r))*haze;
      float thick=1.-exp(-w*stepLength*.061);
      float glow=light*(1.-smoothstep(3.,18.,age));
      vec3 shade=mix(vec3(.025,.086,.125),vec3(.15,.284,.354),n);
      shade+=vec3(1.35,.47,.12)*glow*(.29+n*n);
     #else
      float h=p.y+bounds.y;
      vec3 jet=vec3(abs(p.x)-42.,h,abs(p.z)-13.);
      float wake=smoothstep(-4.,3.,seconds)*(1.-smoothstep(14.,37.,seconds));
      float vent=1.-smoothstep(3.,28.,length(jet.xz));
      vec3 wind=vec3(-abs(p.x)+max(0.,seconds)*2.,h-seconds*1.7,p.z-seconds*.45)*.12;
      float n=fbm(wind+3.);
      float band=1.-smoothstep(3.,8.+wake*26.,h*(1.52-n));
      float w=(1.-smoothstep(.32,.99,r))*band*(.21+1.21*wake+.33*vent)*smoothstep(.23,.68,n);
      float thick=1.-exp(-w*stepLength*.078);
      float glare=exp(-.034*length(jet))*light;
      vec3 shade=vec3(.078,.19,.23)*(.2+n);
      shade+=vec3(1.82,.61,.075)*glare*(.24+n*1.62)+vec3(.23,.051,.004)*power*band;
     #endif
     cloud+=vec4(shade,1.)*(1.-cloud.a)*thick;
     if(cloud.a>.988)break;
    }
    p+=ray*stepLength;
  }
  gl_FragColor=vec4(cloud.rgb/max(cloud.a,.001),cloud.a);
  #include <colorspace_fragment>
}
`})),xe,Se=e((()=>{xe=`// The local x coordinate is transverse to each nozzle as seen by this
// observer. Use separate sheets for all four ports even in the mirror.
uniform float drive, seconds, extent;
uniform sampler2D grain;
varying vec2 q;
varying float seed;

float noise(vec2 p) {
  vec2 f=fract(p);
  return texture2D(grain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
}
void main(){
  float d=q.y;
  float u=d/extent;
  vec2 p=vec2(q.x*.6,d*.17-seconds*10.)+seed;
  float wind=noise(p*.45)*.56+noise(p)*.27+noise(p*2.4)*.17;
  float width=3.91+.07*d+.59*cos(d*1.14)*exp(-.075*d);
  float r=abs(q.x+.015*d*sin(d*.29+seconds*3.+seed))/width;
  float glow=exp(-r*.96);
  float arc=1.-smoothstep(.19,.79,r);
  float tail=1.-smoothstep(.21,1.,u+(.5-wind)*.31);
  float hot=arc*(1.36-.81*u)*tail*(.7+.62*wind);
  float shock=pow(max(0.,cos(d*1.14+seed*.001)),5.)*arc*exp(-.067*d);
  vec3 flame=vec3(1.,.28,.035)*glow*1.58+vec3(1.,.67,.16)*hot;
  flame+=vec3(.47,.71,1.)*(hot*.87+shock)*exp(-.046*d);
  float opacity=tail*drive*(.58+.7*wind)*(1.-smoothstep(16.,25.,abs(q.x)));
  gl_FragColor=vec4(flame,opacity);
  #include <colorspace_fragment>
}
`}));function Ce(e){let t=new o;t.name=`Midnight departure`,t.position.set(M.x,M.y,M.z),t.rotation.y=M.yaw;let n=he();n.root.name=`Cascadia`;let r=_e(t);t.add(n.root);let i={grain:{value:w()},seconds:{value:0},height:{value:0},light:{value:0},extent:{value:0},drive:{value:0},power:{value:0}},s=new u(new a(1,1),new S({uniforms:i,fragmentShader:xe,vertexShader:`
    uniform float extent;
    varying vec2 q;
    varying float seed;
    void main(){
      vec4 center=modelViewMatrix*instanceMatrix[3];
      vec3 up=normalize(modelViewMatrix[1].xyz);
      vec3 right=normalize(cross(up,-center.xyz));
      q=vec2(position.x*50.,(.5-position.y)*extent);
      seed=float(gl_InstanceID)*17.54;
      gl_Position=projectionMatrix*vec4(center.xyz+right*q.x-up*q.y,1.);
    }`,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0}),4);s.name=`Lift engines`,s.frustumCulled=!1,s.renderOrder=2;let c=new p;N.forEach(([e,t],n)=>s.setMatrixAt(n,c.makeTranslation(e,.46,t))),n.root.add(s);function l(n,r,a,o,s){let c=new y(r,a,o),l=new f(r*2,a*2,o*2),u=new S({uniforms:{...i,bounds:{value:c}},defines:{STEPS:e?10:18,[s.toUpperCase()]:1},transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 point, eye;
    void main(){
      point=position;
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:ye}),d=new h(l,u);return d.position.y=n,d.name=s===`ceiling`?`Storm shelf`:s===`trail`?`Exhaust trail`:`Steam over berth`,d.renderOrder=s===`ceiling`?5:s===`trail`?3:4,t.add(d),d}l(27,138,31,68,`steam`),l(186,245,74,156,`ceiling`);let d=l(94,124,86,54,`trail`);return{root:t,update(e,t){r(e),d.visible=e>10&&e<56;let{height:a,drive:o,power:c,light:l}=t;n.root.position.y=a,n.root.visible=e<35,n.update(e,o),i.height.value=a,i.drive.value=o,i.power.value=c*(1-A(16,37,e)),i.seconds.value=e,i.light.value=l,i.extent.value=2+o*Math.min(82,a+2),s.visible=o>.001}}}var we=e((()=>{v(),C(),ge(),ve(),P(),be(),Se(),j()}));function Te(e,t){if(e.transparent||e instanceof x&&!e.fog){if(e instanceof S){if(!e.fragmentShader.includes(`gl_FragColor`))return;e.uniforms.service=t;let n=e.fragmentShader.lastIndexOf(`}`);e.fragmentShader=Z+e.fragmentShader.slice(0,n)+X+e.fragmentShader.slice(n)}else{let n=e.customProgramCacheKey(),r=e.onBeforeCompile;e.customProgramCacheKey=()=>n+` / departure`,e.onBeforeCompile=(n,i)=>{r.call(e,n,i),n.uniforms.service=t,n.fragmentShader=Z+n.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>`+X)}}e.needsUpdate=!0}}function Ee(){let e=new WeakSet,t=new WeakMap,n=new WeakMap,i=Y.map(()=>new r(1));function a(r){let a=[];r.traverse(n=>{if(n.name===J||De.test(n.name)){let e=t.get(n)??n.position.clone();t.set(n,e),a.push({group:n,base:e})}let r=Y.findIndex(e=>e.test(n.name));r<0||n.traverse(t=>{if(!(t instanceof h||t instanceof l))return;let n=t.material;n instanceof d&&!e.has(n)&&(e.add(n),Te(n,i[r]))})});let o={fleets:a,children:r.children.length};return n.set(r,o),o}function o(e,t){let r=n.get(e);r&&r.children===e.children.length||(r=a(e));let o=A(-60,-38,t)*(1-A(60,74,t));for(let{group:e,base:n}of r.fleets){e.position.copy(n);let r=o;if(e.name===J){let n=36*A(-60,-53,t)*(1-A(70,74,t));e.position.z+=n,e.position.y-=2.4*Math.min(n/15,1),r=A(-53,-38,t)*(1-A(60,70,t))}e.position.y+=645*r,e.position.z+=2900*r**4}for(let[e,n]of i.entries()){let r=e*.38%.83;n.value=1-A(-56+r*22,-53+r*22,t)*(1-A(60+r*10,62+r*10,t))}}return Object.assign(o,{prepare:a})}var De,J,Y,X,Z,Oe=e((()=>{v(),j(),De=/^(traffic|Waterfront air traffic|Seattle Center · upper air lanes|Upper air lanes)$/,J=`Sound Passage · Wenatchee`,Y=[/^(Siren of Elliott Bay|Siren projection halo)/,/^(Veyra|VEYRA)/,/^(Somna|SOMNA|Starlight · Space Needle)/,/^(Puget Blooms|Outer waterfront lights)/,/^(Offworld passage|Luna Hotel|Tideline|TIDELINE)/,/^(Memora|MEMORA)/,/^(Helix · (selection|family planning)|HELIX|Civis|CIVIS)/,/^(Columbine|Anna · Westlake|Iridescent flight feathers|Moonglass wings)/,/^(Sunbreak ·|SUNBREAK ·)/,/^Science and arts ·/],X=`
if(service<.001)discard;gl_FragColor.rgb*=service;gl_FragColor.a*=service;
`,Z=`uniform float service;
`})),ke,Ae=e((()=>{ke=`// Multiple paths of firelight across the dark troughs. Compare a broken
// normal with the half vector to each nozzle, not a vertical screen stripe.
vec3 launchWater(vec3 p,vec3 eye,vec2 waves,float crest){
  vec3 ship=uBerth+vec3(0.,uHeight,0.);
  float behind=dot(normalize(ship.xz-cameraPosition.xz),normalize(-eye.xz));
  if(behind<.46||uGlow<.001)return vec3(0.);
  float gold=0.;
  float fleck=.58+.42*crest;
  for(int i=0;i<2;++i) {
    vec3 v=ship+vec3(.952,0.,-.305)*(float(i)*84.-42.)-p;
    float facing=abs(dot(normalize(v.xz),normalize(vec2(eye.z,-eye.x))));
    float w=facing*.93+.136*waves.x+.062*waves.y;
    float path=exp(-w*w*33.)*.24+exp(-w*w*407.)*1.24;
    float h=normalize(normalize(v)+eye).y;
    gold+=path*(.16+pow(max(0.,h),5.));
  }
  return vec3(1.,.395,.055)*uGlow*gold*fleck*(.87+.77*waves.y);
}
`}));function je(){let e={value:new y},t={value:0},n={value:0},r={value:0},i={uBerth:e,uGlow:t,uHeight:n,uDark:r},a=new WeakSet;function o(e,t){if(!e?.isShaderMaterial||a.has(e))return;let n=t(e.fragmentShader);n!==e.fragmentShader&&(a.add(e),Object.assign(e.uniforms,i),e.fragmentShader=`uniform vec3 uBerth;
uniform float uGlow,uHeight,uDark;
`+n,e.needsUpdate=!0)}function s(e){let n=t=>e.getObjectByName(t)?.material;o(n(`bay`),e=>e.replace(`vec3 harbor(`,ke+`
vec3 harbor(`).replace(`return mix(color,vec3(.009,.073,.11),smoothstep(47.,260.,distanceToEye));`,`return mix(color,vec3(.009,.073,.11),smoothstep(47.,260.,distanceToEye))+launchWater(point,eye,gradient,crest);`)),o(n(`Storm ceiling`),e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
    vec3 bearing=normalize(uBerth-cameraPosition+vec3(0.,uHeight,0.));
    float alignment=max(0.,dot(d,bearing));
    float aureole=pow(alignment,6.)*.23+pow(alignment,21.)*.73;
    float copper=uGlow*(.19+cloud*.9)*(.17+veil)*aureole;
    color*=1.-uDark*.26;
    color+=vec3(1.07,.417,.079)*copper;
    gl_FragColor=vec4(color,1.);`)),o(n(`High over Elliott Bay`),e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
      vec3 launchRay=normalize(uBerth+vec3(0.,max(83.,uHeight),0.)-cameraPosition);
      float skyPulse=pow(max(0.,dot(d,launchRay)),22.);
      color=color*(1.-.22*uDark)+vec3(.61,.23,.062)*skyPulse*uGlow*(.22+.75*wisps);
      gl_FragColor=vec4(color,1.);`)),o(n(`Sound and moon path`),e=>e.replace(`color+=glints*`,`
      glints+=vec3(2.5,.92,.205)*pool(uBerth.xz,ripple,44.,253.)*uGlow;
      color+=glints*`));let r=n(`rain`);r?.uniforms.uGlow&&(r.uniforms.uGlow=t),e.traverse(e=>{e instanceof h&&e.material.fragmentShader===ee&&o(e.material,e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
    float row=fract(dot(floor(world.xz*.037),vec2(.44,.31)));
    float outage=smoothstep(.05+.51*row,.48+.51*row,uDark);
    float facingBay=max(0.,dot(side,normalize(uBerth-world)));
    color=color*(1.-outage*.74)+vec3(.27,.089,.011)*facingBay*uGlow;
    gl_FragColor=vec4(color,1.);`))})}return{attach:s,update(i,a){e.value.copy(i),n.value=a.height,t.value=a.light,r.value=a.blackout}}}var Me=e((()=>{te(),v(),Ae()})),Ne,Pe=e((()=>{Ne=`/world/assets/civic-Bk_M5DHC.mp3`}));function Q(e,t,n,r,i){let a=i-r,o=0;for(;o+1<t.length&&t[o+1][0]<=a;)o++;let[s,c]=t[o],l=c;if(a>s&&o+1<t.length){let[e,n]=t[o+1];l+=(n-l)*((a-s)/(e-s))}for(e.setValueAtTime(l*n,Math.max(i,r+s)),o++;o<t.length;o++)e.linearRampToValueAtTime(t[o][1]*n,r+t[o][0])}function Fe(e){let t=e.createBuffer(1,23537,11025),n=t.getChannelData(0),r=2099;for(let e=0;e<n.length;e++)r=Math.imul(r,1664525)+0x3c6ef35f|0,n[e]=r/0x80000000;return t}function Ie(e,t,n,r,i){let a=e.currentTime,o=a-n,s=new Set,c=e.createGain();c.gain.value=0,c.gain.setTargetAtTime(1,a,.008),c.connect(t);let l=e.createBiquadFilter();l.type=`lowpass`,l.Q.value=-3,l.connect(c);let u,d,f=!1,p=!1;function m(e){s.add(e),e.onended=()=>{e.disconnect(),s.delete(e),p&&!s.size&&c.disconnect()}}function h(t,n,r,i,s,c){let u=o+s,d=u+r[r.length-1][0];if(d<=a)return;let f=e.createOscillator(),p=e.createGain(),h=e.createStereoPanner();h.pan.value=i,c?Q(f.frequency,c,t,u,a):f.frequency.value=t,Q(p.gain,r,n,u,a),f.connect(p).connect(h).connect(l),m(f),f.start(Math.max(a,u+r[0][0])),f.stop(d)}let g=i?.031:.054;for(let[e,t]of[[0,587.33],[.47,739.99],[1.02,880]])h(t,g,Ve,-.08,r+e),h(t*2.013,g*.23,$,.14,r+e);if(i){let t=(e,t,n)=>h(e,t,Re,n,0,ze);t(1,.079,-.17),t(1.014,.035,.22),t(2.002,.045,-.04),t(2.997,.026,.31),t(5.006,.014,-.38);let r=e.createBufferSource();r.buffer=i,r.loop=!0;function s(t,n,i){let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=t,s.Q.value=n;let c=e.createGain();return Q(c.gain,Be,i,o,a),r.connect(s).connect(c),c}s(138,.76,.23).connect(l),s(624,1.12,.045).connect(l),u=e.createGain(),s(1246,28,.083).connect(u).connect(c),m(r),r.start(Math.max(a,o-34),Math.max(0,n+34)%i.duration),r.stop(o+52)}return{cue:r,midnight:o,update(t,n){let a=e.currentTime;if(d!==t&&(d=t,l.frequency.setTargetAtTime(d?1480:6900,a,.105),u?.gain.setTargetAtTime(+!!d,a,.09)),i||!n||f)return;f=!0;let s=o+r+3,p=Math.max(0,a-s),h=(r<0?0:7)+p,g=Math.min(6.65-p,n.duration-h);if(g<=0)return;let _=e.createBufferSource(),v=e.createGain();v.gain.value=0,v.gain.setTargetAtTime(.49,a,.009),_.buffer=n,_.connect(v).connect(c),m(_),_.start(Math.max(a,s),h,g)},stop(t=!1){p=!0;let n=e.currentTime;t||!s.size?c.disconnect():c.gain.setTargetAtTime(0,n,.003);for(let e of s)e.stop(t?n:n+.015)}}}function Le(e){let t=new AbortController,n=e.createGain();n.connect(e.destination);let r,i,a,o=!1,s=-1/0;function c(){o=!0,re(e,t.signal,Ne,e=>{a=e})}return{update(l,u,d){if(t.signal.aborted)return;let f;u&&(!o&&(l>=-130&&l<-110||l>=50&&l<70)&&c(),l>=-121&&l<-110&&(f=-120),l>=-35&&l<52&&(f=-7),l>=59&&l<70&&(f=60));let p=e.currentTime-l;r&&(r.cue!==f||l<s||Math.abs(p-r.midnight)>.18)&&(r.stop(),r=void 0),s=l,f!==void 0&&(r||=(f===-7&&(i??=Fe(e)),Ie(e,n,l,f,f===-7?i:void 0)),r.update(d,a))},dispose(){t.signal.aborted||(t.abort(),n.disconnect(),r?.stop(!0),r=void 0,i=void 0,a=void 0)}}}var Re,ze,Be,Ve,$,He=e((()=>{ne(),Pe(),Re=[[-34,0],[-14,.14],[-4,.31],[-.7,.18],[1.6,.78],[6,1],[11,.79],[17,.89],[27,.48],[37,.14],[46,0],[52,0]],ze=[[-34,36.71],[-5,43.6],[0,41.2],[3,49],[10,55.2],[17,61.7],[23,59.4],[31,49.2],[46,41.2],[52,41.2]],Be=[[-34,0],[-1,.045],[1.8,.19],[3.3,1],[6,.54],[9,.8],[17,.45],[21,.63],[36,.25],[52,0]],Ve=[[0,0],[.023,1],[.14,.65],[.44,.24],[.96,.056],[1.85,0]],$=[[0,0],[.012,1],[.08,.62],[.22,.19],[.66,0]]}));export{O as _,Oe as a,oe as b,Ce as c,P as d,ae as f,A as g,k as h,je as i,M as l,D as m,Le as n,Ee as o,se as p,Me as r,we as s,He as t,ce as u,j as v,ie as y};