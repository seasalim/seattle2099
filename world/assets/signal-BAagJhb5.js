import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n}from"./analytics-TFV36oj8.js";import{Bt as r,Et as i,F as a,Kt as o,M as s,Ot as c,V as l,Vt as u,at as d,c as f,ct as p,en as m,in as h,k as g,lt as _,q as v,r as y,rn as b,u as x,ut as S}from"./three-DD_OUfAr.js";import{I as C,L as w,M as ee,R as te,j as ne,z as re}from"./sound-session-BN9s7Bde.js";import{n as ie,r as ae}from"./announcements-3xznP-YZ.js";function oe(e){let t=Math.floor(e+86400)%86400;return[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function se(e){return e<-124?`Before the signal`:e<-60?`Harbor signal`:e<-12?`Airspace closed`:e<0?`Final count`:e<22?`Liftoff`:e<60?`In the clouds`:`All clear`}function ce(e){return e>=-120&&e<-117?`Three chimes sound across the harbor.`:e>=-117&&e<-110?`Attention, Seattle residents. Please direct your attention toward Elliott Bay.`:e>=-60&&e<-53?`City FM  /  All flights are holding over downtown.`:e>=-10&&e<-4?`City FM  /  Cascadia is cleared for departure.`:e>=60&&e<63?`Three chimes sound across the harbor.`:e>=63&&e<71?`Thank you for your cooperation. Those remaining on Earth may resume normal activities.`:``}function le(e,t=!1,n=E,r=74){let i=e=>Number.isFinite(e)?D(e,n,r):-9,a=i(e),o=t&&a<r,s=performance.now();function c(e=performance.now()){if(!o)return a;let t=a+Math.max(0,e-s)/1e3;return t>=r?(a=r,o=!1,r):t}function l(e,t=!1){a=i(e),s=performance.now(),o=t&&a<r}return{time:c,seek:l,get playing(){return o},pause:()=>l(c()),resume:()=>l(a===r?-9:a,!0)}}var T,E,D,O,k=e((()=>{T=-720,E=-124,D=(e,t,n)=>Math.max(t,Math.min(n,e)),O=(e,t,n)=>{let r=D((n-e)/(t-e),0,1);return r*r*(3-2*r)}}));function ue(e){let t=Math.max(e,0),n=7.8+.232*t**2+9e-4*t**3,r=O(-11,-1.25,e),i=O(-2.3,1.6,e);return{height:n,power:r,burn:i,drive:(.22*r+.78*i)*(1-O(25,37,e)),blackout:O(-60,-36,e)*(1-O(60,71,e)),light:(.13*r+.87*i)*(.68+.32*Math.exp(-(((e-3)*.25)**2)))*(1-O(18,43,e))}}var A,j,M=e((()=>{k(),A={x:-94,y:0,z:-238,yaw:.31},j=[[-42,-13],[-42,13],[42,-13],[42,13]]})),de,fe=e((()=>{de=`varying vec3 p;\r
varying vec3 paint;\r
varying vec3 facing;\r
varying vec3 view;\r
uniform float thrust;\r
\r
float hash(vec2 cell) {\r
  vec3 q=fract(cell.xyx*vec3(.1031,.103,.0973));\r
  q+=dot(q,q.yzx+33.33);\r
  return fract((q.x+q.y)*q.z);\r
}\r
\r
void main() {\r
  vec3 n=normalize(facing);\r
  vec3 eye=normalize(view);\r
  vec3 r=reflect(-eye,n);\r
  float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);\r
\r
  // Follow the rolled plate around the ends. Lose the brushed finish\r
  // before it starts to crawl, retaining the broad light on the chines.\r
  vec2 q=abs(n.y)>.7 ? p.xz : vec2(abs(n.x)>.7 ? p.z : p.x,p.y);\r
  vec2 pixel=max(fwidth(q),.001);\r
  float grain=hash(floor(q*vec2(.43,5.)))-.5;\r
  grain*=1.-smoothstep(.06,.33,pixel.y);\r
  vec2 tile=q/vec2(5.8,1.7);\r
  tile.x+=.5*mod(floor(tile.y),2.);\r
  float plate=hash(floor(tile))-.5;\r
  float detail=1.-smoothstep(.65,2.8,max(pixel.x,pixel.y));\r
  vec2 seam=abs(fract(tile+.5)-.5)*vec2(5.8,1.7);\r
  float joint=max(0.,.5-min(seam.x/pixel.x,seam.y/pixel.y));\r
  float cloud=exp(-abs(r.y-.42+grain*.14+plate*.045*detail)*6.);\r
  float shore=exp(-abs(r.y+.11)*12.)*(.67+.33*sin(14.*r.x+5.*r.z));\r
  float light=clamp(dot(n,vec3(-.41,.8,.39)),0.,1.);\r
  vec3 color=paint*vec3(.64,.83,1.)*(.26+.48*light+grain*.13+detail*(.13*plate-.23*joint));\r
  color+=vec3(.09,.23,.35)*(.21*cloud+.46*rim+.15*light*light);\r
  color+=vec3(.15,.083,.043)*shore*(.45+rim);\r
\r
  // The inboard reflections move with the ship, including in a mirror pass.\r
  vec2 port=abs(p.xz)-vec2(42.,13.);\r
  float d=length(vec2(length(port)-5.5,p.y));\r
  float bounce=(.052+thrust)*exp(-.24*d)*(.63+.45*max(0.,-n.y));\r
  color+=vec3(1.,.292,.048)*bounce;\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
`}));function N(e,t,n,r,i,a,o,c=a,l=o){let u=[],d=[];for(let[e,[t,n]]of G.entries()){u.push(t*a,r,n*o,t*c,i,n*l);let s=e*2,f=(s+2)%(G.length*2);d.push(s,s+1,f+1,s,f+1,f),e>0&&f!==0&&d.push(0,s,f,1,f+1,s+1)}let f=new x;f.setAttribute(`position`,new s(u,3)),f.setIndex(d);let p=f.toNonIndexed();p.computeVertexNormals(),e.shape(p,t,n,0,0)}function pe(e,t,n){let r=[7356708,0xffbd67,0xc36526,0xffedab,0xcf783d,0xffcd79,3429744,0xfdab47,3153175,0xed914b,0xffdda1],a=new i;function s(i,o,s,c,l=!1){N(e,F,i,o,o+2.9,s,c),N(e,R,i,o,o+.43,s+.45,c+.48),N(e,L,i,o+2.59,o+3.16,s+.91,c+.78,s+.64,c+.46),l&&N(t,V,i,o+2.68,o+2.96,s+.97,c+.81);for(let[e,[u,d]]of G.entries()){let[f,p]=G[(e+1)%G.length],m=(f-u)*s,h=(p-d)*c,g=Math.hypot(m,h),_=Math.max(1,Math.round(g/(l?3.75:2.64))),v=g/_,y=h/g,b=-m/g,x=a.clone().rotateY(Math.atan2(y,b));for(let a=0;a<_;a++){let f=Math.floor((e+7)*17+o*7+a*7.31),p=(a+.5)/_,g=i+u*s+p*m,S=d*c+p*h,C=l?[V,2253712,0xa7e9f3,H][f%4]:r[f%r.length],w=l?1.61:f%7==2?.92:1.46;t.shape(x,C,g+y*.081,o+2.24-w/2,S+b*.081,v*.83,w,v*.83),!l&&f%5==0&&t.shape(x,3484198,g+y*.113,o+1.17,S+b*.113,.34,.92,.34),a%4==1&&C!==3153175&&n.add(g+y*.27,o+1.64,S+b*.27,l?1607318:9518610,3.39,1.67)}}}s(0,11.8,55,16.6),s(0,14.96,52,15.9),s(0,18.12,37,13.2);for(let r of[-1,1]){let i=r*41;N(e,P,i,18.12,22.42,7.6,8.2,5.8,6.7),N(e,L,i,20.8,22.51,6.62,7.53,9.28,10.75),s(i,22.51,9.2,10.78,!0),N(e,P,i,25.67,26.72,8.93,10.2,6.5,7.18);for(let a of[-1,1])e.box(L,i,27.14,a*4.1,6,.86,1.5),e.tube(I,i-3*r,28.23,a*4.1,.21,2.11),t.box(B,i-3*r,29.42,a*4.1,.49,.4,.49),n.add(i-3*r,29.53,a*4.1,B,2.75);e.shape(new o(2.15,14,8),L,i+r*1.1,26.34,0,1,.92,1)}}function me(e,t,n){N(e,P,0,2.18,4.19,45,9,59,16.3),N(e,I,0,4.19,6.72,59,16.3,66,20),N(e,F,0,6.72,7.47,66.56,20.41),N(e,R,0,7.47,8.52,66.12,20,67,20.65),N(t,2929848,0,8.52,8.79,67,20.65),N(e,P,0,8.79,11.17,47,13.92),N(e,I,0,11.17,11.8,56,17.1);for(let r of[-1,1]){for(let n=-7;n<=7;n++){let i=n*5.65;e.box(n%4==0?z:L,i,9.96,r*16.46,.61,2.87,1.06,-Math.sign(n)*.44),t.box(n%5==0?5913906:B,i,10.16,r*14,4.71,1.46,.24),e.box(I,i,6.17,r*19.4,4.98,.89,.97),n%2==0&&t.box(H,i,7.04,r*20.43,1.1,.38,.21),e.box(I,i,2.18,r*7,4.67,.73,3.49)}e.box(I,r*62,9.3,0,3.73,1.04,16.4),e.box(z,r*64,9.28,0,.54,1.09,17.24);for(let i of[-1,1]){e.box(L,r*57,10.21,11.4*i,7.1,3.14,2.42,.23*r),e.box(P,r*58,11.68,11.4*i,5.89,.67,2.89),t.box(B,r*58,12.14,11.4*i,4.57,.32,1.21);let a=r<0?V:0xff3921;t.box(a,r*66.71,8.24,7.02*i,.64,.62,1.46),n.add(r*67.1,8.29,7.02*i,a,4.9),e.box(P,r*27.4,6.63,i*19.92,9.6,3.3,1.62);for(let n of[-3.27,0,3.27])e.box(z,r*27.4+n,6.84,i*20.72,1.45,3.46,.59,r*.29),t.box(B,r*27.4+n,6.92,i*21.04,.52,1.91,.12,r*.29);for(let t of[-1.55,1.55])e.box(I,r*25+t,15.43,i*16.67,1.95,7.7,1.89,r*.24),e.box(L,r*25+t,15.46,i*17.68,.79,7.71,.23,r*.24)}e.box(I,0,3.21,r*13.05,62,2.16,3.8),e.box(z,0,2.68,r*14.69,60,.86,.86),t.box(B,0,2.03,r*13.12,51,.27,.39);for(let n=-5;n<=5;n++)e.box(P,n*5.3,3.09,r*13.58,.81,2.43,4.18),t.box(H,n*5.3,1.82,r*14.19,.48,.21,.51)}e.box(F,0,1.73,0,85,1.24,9.42);for(let n=-10;n<=10;n++)e.box(I,n*3.97,1.26,0,2.39,.75,8.18),t.box(n%4==0?V:3429475,n*3.97,.83,0,.45,.2,4.68)}function he(e,t,n,r){N(e,I,0,21.26,22.5,29,8.8,25,7.2),N(e,F,0,22.5,23.02,24,6.2);for(let n=-7;n<=7;n++)e.box(R,n*3.1,23.09,0,2.86,.26,11.8),t.box(0xa36f4a,n*3.1,23.25,0,.36,.15,10.06);function i(t,n,r,i){let a=new u(i.map(([e,t])=>new b(e,t))),o=new g(a,{depth:r,bevelEnabled:!1});e.shape(o,t,0,0,n-r*.5)}for(let n of[-1,1]){let a=n*8.24;e.box(I,9,21.97,a,24,1.65,4.9),i(P,a,3.87,[[-3,22.6],[7,26.7],[13.8,34.4],[19.3,34.4],[16.7,22.6]]),i(z,a,3.96,[[2,22.6],[15.2,34.5],[18.3,34.5],[10.1,22.6]]),i(L,a,3.81,[[18.27,22.6],[20.4,31.47],[22.1,30.86],[21,22.6]]),t.box(V,16.52,34.62,a,5.64,.47,3.98),t.box(H,12.76,28.55,a+n*2.07,.4,11.2,.22,-.6),r.add(16.5,34.93,a,3134709,4.26,1.55),e.box(P,-13,22.35,a,12,2.03,5.17);for(let t=0;t<5;t++)e.box(L,-17+t*2,23.63,a,.68,.76,4.14,-.28);for(let r=-4;r<=4;r++){let i=r*6.8;e.box(I,i,21.43,n*12.04,6.43,.39,1.59),t.box(B,i,21.69,n*12.04,1.72,.21,.64)}}e.tube(P,-16,25.49,0,2.13,4.75),e.tube(L,-16,31.2,0,.38,8.2),e.tube(I,-16,30.92,0,1.04,1.98),e.box(L,-16,32.03,0,8.43,.38,.69),e.box(I,-16,34.68,0,4.31,.43,.76),n.tube(16724e3,-16,35.73,0,.84,1.19)}function ge(e,t){function n(e){return new v(e.map(([e,t])=>new b(e,t)),32)}let r=n([[6.61,1.07],[6.58,1.92],[7.63,3.61],[7.63,5.86],[6.7,7.48],[0,7.48]]),i=n([[4.57,.41],[5.24,0],[5.94,0],[6.61,.43],[6.61,1.07]]),a=n([[7.18,2.82],[7.58,3.38]]),o=n([[0,1.76],[3.37,1.76],[4.57,.41]]),s=n([[7.63,4.04],[7.89,4.3],[7.89,5.54],[7.63,5.81]]);for(let n of[-42,42])for(let c of[-13,13]){e.shape(r,P,n,0,c),e.shape(s,I,n,0,c),t.shape(i,0xffdb7a,n,0,c),t.shape(a,0xff7620,n,0,c),t.shape(o,0xff9742,n,0,c),t.tube(0xfff6c2,n,1.51,c,2.74,.52);for(let t=0;t<16;t++){let r=t*Math.PI/8,i=new f(.68,3.66,.74).rotateY(r);e.shape(i,t%4==1?z:L,n+Math.sin(r)*7.8,4.67,c+Math.cos(r)*7.8)}}}function _e(){let e=new a;e.name=`Midnight liner`;let t=new n,i=new n,o=new n,s=new n,c=new te;me(t,i,c),pe(t,i,c),he(t,i,s,c),ge(t,o);let l=new m(0),u=new r({vertexColors:!0,uniforms:{thrust:l},vertexShader:`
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
      }`,fragmentShader:de});e.add(new _(t.geometry(),u));function d(t){let n=new S({vertexColors:!0,fog:!1,toneMapped:!1});return n.polygonOffset=t===i,n.polygonOffsetUnits=-1,e.add(new _(t.geometry(),n)),n.color}d(i);let f=d(o),p=d(s);c.attach(e);function h(e,t){l.value=t,f.setRGB(.32+t*2.1,.082+t*1.46,.041+t);let n=e/2.8-Math.floor(e/2.8),r=Math.min(Math.abs(n-.1),Math.abs(n-.23));p.setScalar(.09+2.5*Math.exp(-r*r*1150))}return h(0,0),{root:e,update:h}}var P,F,I,L,R,z,B,V,H,U,W,G,ve=e((()=>{y(),t(),re(),fe(),P=1585737,F=925229,I=4547706,L=0xa3bec8,R=1471351,z=0xde703a,B=0xffad46,V=6681599,H=0xffecb6,U=[[1,.41],[.947,.72],[.786,.958],[.636,1]],W=[...U,...U.map(([e,t])=>[-e,t]).reverse()],G=[...W,...W.map(([e,t])=>[-e,-t])]}));function ye(e){let t=new n,r=new te,i=728101,o=2704209,s=4219507,c=0xffbe64;t.box(i,0,-.9,0,167,4.7,10);for(let e of[-1,1]){t.box(i,0,.1,e*25,173,5.9,9),t.box(s,0,3.3,e*25,173,.66,9.2),t.box(i,0,4,e*24,173,.91,2.2);for(let n=-14;n<=14;n++){let i=n*5.9;t.box(o,i,.3,e*29.6,1.14,5.8,.7),t.box(c,i,1.4,e*30,2.8,.3,.5),n%2==0&&r.add(i,1.38,e*30,c,2.8),n%4==0&&t.box(o,i,4.45,e*25,1.3,1.8,3.7)}t.box(i,e*74,.44,0,19,5.65,47);for(let n of[-1,1]){let a=e*78,l=n*22;for(let e of[-1,1])t.box(o,a+e*3.8,17,l,1.3,32,2.8);for(let e=0;e<6;e++){let n=5+e*4.7;t.box(s,a,n,l,9,.43,3.4),t.box(o,a,n+2.3,l,8.93,.73,1.8,e%2?.55:-.55),e%2==0&&t.box(8452863,a,n+.5,l+1.81,5,.38,.33)}t.box(i,a,33,l,11,3.2,5),t.box(c,a,33.5,l+2.53,8,.6,.4),t.tube(o,a,38,l,.44,8),r.add(a,42,l,0xff3025,6),r.add(a,33.1,l+3,c,4.9)}}for(let e=-3;e<=3;e++){let n=e*18;Math.abs(n)>23||t.box(o,n,1.1,0,6,3,49)}t.mesh(e,!0).material.fog=!1,r.attach(e);let l=[-1,1].map(t=>{let r=new n;r.box(9654850,10,0,0,22,1.5,3),r.box(i,16,1.2,0,13,1.1,2),r.box(s,21,0,0,2.2,3,5);for(let e=0;e<=6;e++)r.box(c,e*3,0,1.6,1.4,.32,.46);let o=new a;o.position.set(t*76,16,0),o.rotation.y=t===-1?0:Math.PI,e.add(o);let l=r.mesh(o,!0);return l.material.fog=!1,l});return e=>{for(let t of l)t.rotation.z=1.34*O(-27,-11,e)}}var be=e((()=>{y(),t(),re(),k()})),K,xe=e((()=>{K=`uniform sampler2D grain;\r
uniform float seconds, height, light, power;\r
uniform vec3 bounds;\r
varying vec3 point, eye;\r
float noise(vec3 p){\r
  vec3 f=fract(p), cell=floor(p);\r
  f=f*f*(3.-2.*f);\r
  vec2 uv=cell.xy+vec2(37.,17.)*cell.z+f.xy+.5;\r
  return mix(texture2D(grain,uv/256.).r,texture2D(grain,(uv+vec2(37.,17.))/256.).r,f.z);\r
}\r
float fbm(vec3 q){\r
  return noise(q)*.58+.28*noise(q*2.07)+.14*noise(q*4.33);\r
}\r
\r
// Intersect each sightline with the local steam or cloud volume. Keep\r
// the grain in world space so the two windows see the same billows.\r
void main(){\r
  vec3 ray=normalize(point-eye);\r
  vec3 inv=sign(ray)/max(abs(ray),vec3(.000001));\r
  vec3 a=(-bounds-eye)*inv;\r
  vec3 b=(bounds-eye)*inv;\r
  vec3 lo=min(a,b),hi=max(a,b);\r
  float enter=max(0.,max(lo.x,max(lo.y,lo.z)));\r
  float leave=min(hi.x,min(hi.y,hi.z));\r
  float stepLength=(leave-enter)/float(STEPS);\r
  float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));\r
  vec3 p=eye+(enter+stepLength*(.14+.72*dither))*ray;\r
  vec4 cloud=vec4(0.);\r
  for(int i=0;i<STEPS;i++){\r
    vec3 uv=p/bounds;\r
    #ifdef TRAIL\r
    float r=max(abs(uv.y),length(uv.xz));\r
    #else\r
    float r=length(uv);\r
    #endif\r
    if(r<1.) {\r
     #ifdef CEILING\r
      vec3 flow=p*vec3(.020,.038,.023)-vec3(seconds*.044,0.,seconds*.029);\r
      float n=fbm(flow+9.);\r
      float w=(1.-smoothstep(.34,1.,r))*(.041+smoothstep(.33,.69,n+.15-.24*r));\r
      float thick=1.-exp(-w*stepLength*.095);\r
      vec3 jet=vec3(abs(p.x)-40.,p.y+186.-height,p.z);\r
      float cliff=smoothstep(.13,.91,noise(flow*1.8+vec3(0.,-1.3,.3)));\r
      float hot=light*exp(-.000105*dot(jet,jet))*(.16+1.8*cliff*cliff+.46*n);\r
      float air=clamp(.5+(.5-n)*1.52-uv.y*.49,.08,1.);\r
      vec3 shade=mix(vec3(.004,.012,.018),vec3(.046,.137,.194),air*air);\r
      shade+=hot*mix(vec3(.24,.039,.009),vec3(1.39,.48,.061),air);\r
     #elif defined(TRAIL)\r
      // Age varies up the column. The lower wake breaks up first as\r
      // crosswind pushes it clear of the launch pad.\r
      float h=p.y+94.;\r
      float age=max(0.,seconds-2.*sqrt(max(0.,h-7.8)));\r
      float drift=age*(.61+.35*sin(h*.069+seconds*.056));\r
      float shift=noise(vec3(p.y*.041,p.z*.044,seconds*.084))-.5;\r
      vec2 pair=vec2(abs(p.x-drift+shift*(age+5.))-42.,p.z+age*.23);\r
      float radius=length(pair*vec2(1.,.69));\r
      float edge=6.+smoothstep(0.,25.,age)*21.;\r
      float core=1.-smoothstep(.24*edge,edge+8.,radius);\r
      if(core<.002||h>height-5.){p+=ray*stepLength;continue;}\r
      float n=fbm((p-vec3(drift,seconds*1.17,seconds*.21))*.067+17.);\r
      float haze=smoothstep(.31,.72,n+.14*core);\r
      float birth=smoothstep(h+5.,h+45.,height)*smoothstep(10.,17.,seconds);\r
      float fade=(1.-smoothstep(5.,33.,age))*(1.-smoothstep(39.,56.,seconds));\r
      float w=core*birth*fade*(1.-smoothstep(.76,1.,r))*haze;\r
      float thick=1.-exp(-w*stepLength*.061);\r
      float glow=light*(1.-smoothstep(3.,18.,age));\r
      vec3 shade=mix(vec3(.025,.086,.125),vec3(.15,.284,.354),n);\r
      shade+=vec3(1.35,.47,.12)*glow*(.29+n*n);\r
     #else\r
      float h=p.y+bounds.y;\r
      vec3 jet=vec3(abs(p.x)-42.,h,abs(p.z)-13.);\r
      float wake=smoothstep(-4.,3.,seconds)*(1.-smoothstep(14.,37.,seconds));\r
      float vent=1.-smoothstep(3.,28.,length(jet.xz));\r
      vec3 wind=vec3(-abs(p.x)+max(0.,seconds)*2.,h-seconds*1.7,p.z-seconds*.45)*.12;\r
      float n=fbm(wind+3.);\r
      float band=1.-smoothstep(3.,8.+wake*26.,h*(1.52-n));\r
      float w=(1.-smoothstep(.32,.99,r))*band*(.21+1.21*wake+.33*vent)*smoothstep(.23,.68,n);\r
      float thick=1.-exp(-w*stepLength*.078);\r
      float glare=exp(-.034*length(jet))*light;\r
      vec3 shade=vec3(.078,.19,.23)*(.2+n);\r
      shade+=vec3(1.82,.61,.075)*glare*(.24+n*1.62)+vec3(.23,.051,.004)*power*band;\r
     #endif\r
     cloud+=vec4(shade,1.)*(1.-cloud.a)*thick;\r
     if(cloud.a>.988)break;\r
    }\r
    p+=ray*stepLength;\r
  }\r
  gl_FragColor=vec4(cloud.rgb/max(cloud.a,.001),cloud.a);\r
  #include <colorspace_fragment>\r
}\r
`})),q,Se=e((()=>{q=`// The local x coordinate is transverse to each nozzle as seen by this\r
// observer. Use separate sheets for all four ports even in the mirror.\r
uniform float drive, seconds, extent;\r
uniform sampler2D grain;\r
varying vec2 q;\r
varying float seed;\r
\r
float noise(vec2 p) {\r
  vec2 f=fract(p);\r
  return texture2D(grain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;\r
}\r
void main(){\r
  float d=q.y;\r
  float u=d/extent;\r
  vec2 p=vec2(q.x*.6,d*.17-seconds*10.)+seed;\r
  float wind=noise(p*.45)*.56+noise(p)*.27+noise(p*2.4)*.17;\r
  float width=3.91+.07*d+.59*cos(d*1.14)*exp(-.075*d);\r
  float r=abs(q.x+.015*d*sin(d*.29+seconds*3.+seed))/width;\r
  float glow=exp(-r*.96);\r
  float arc=1.-smoothstep(.19,.79,r);\r
  float tail=1.-smoothstep(.21,1.,u+(.5-wind)*.31);\r
  float hot=arc*(1.36-.81*u)*tail*(.7+.62*wind);\r
  float shock=pow(max(0.,cos(d*1.14+seed*.001)),5.)*arc*exp(-.067*d);\r
  vec3 flame=vec3(1.,.28,.035)*glow*1.58+vec3(1.,.67,.16)*hot;\r
  flame+=vec3(.47,.71,1.)*(hot*.87+shock)*exp(-.046*d);\r
  float opacity=tail*drive*(.58+.7*wind)*(1.-smoothstep(16.,25.,abs(q.x)));\r
  gl_FragColor=vec4(flame,opacity);\r
  #include <colorspace_fragment>\r
}\r
`}));function Ce(e){let t=new a;t.name=`Midnight departure`,t.position.set(A.x,A.y,A.z),t.rotation.y=A.yaw;let n=_e();n.root.name=`Cascadia`;let o=ye(t);t.add(n.root);let s={grain:{value:w()},seconds:{value:0},height:{value:0},light:{value:0},extent:{value:0},drive:{value:0},power:{value:0}},c=new l(new i(1,1),new r({uniforms:s,fragmentShader:q,vertexShader:`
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
    }`,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0}),4);c.name=`Lift engines`,c.frustumCulled=!1,c.renderOrder=2;let u=new p;j.forEach(([e,t],n)=>c.setMatrixAt(n,u.makeTranslation(e,.46,t))),n.root.add(c);function d(n,i,a,o,c){let l=new h(i,a,o),u=new f(i*2,a*2,o*2),d=new r({uniforms:{...s,bounds:{value:l}},defines:{STEPS:e?10:18,[c.toUpperCase()]:1},transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 point, eye;
    void main(){
      point=position;
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:K}),p=new _(u,d);return p.position.y=n,p.name=c===`ceiling`?`Storm shelf`:c===`trail`?`Exhaust trail`:`Steam over berth`,p.renderOrder=c===`ceiling`?5:c===`trail`?3:4,t.add(p),p}d(27,138,31,68,`steam`),d(186,245,74,156,`ceiling`);let m=d(94,124,86,54,`trail`);return{root:t,update(e,t){o(e),m.visible=e>10&&e<56;let{height:r,drive:i,power:a,light:l}=t;n.root.position.y=r,n.root.visible=e<35,n.update(e,i),s.height.value=r,s.drive.value=i,s.power.value=a*(1-O(16,37,e)),s.seconds.value=e,s.light.value=l,s.extent.value=2+i*Math.min(82,r+2),c.visible=i>.001}}}var we=e((()=>{y(),C(),ve(),be(),M(),xe(),Se(),k()}));function Te(e,t){if(e.transparent||e instanceof S&&!e.fog){if(e instanceof r){if(!e.fragmentShader.includes(`gl_FragColor`))return;e.uniforms.service=t;let n=e.fragmentShader.lastIndexOf(`}`);e.fragmentShader=Z+e.fragmentShader.slice(0,n)+X+e.fragmentShader.slice(n)}else{let n=e.customProgramCacheKey(),r=e.onBeforeCompile;e.customProgramCacheKey=()=>n+` / departure`,e.onBeforeCompile=(n,i)=>{r.call(e,n,i),n.uniforms.service=t,n.fragmentShader=Z+n.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>`+X)}}e.needsUpdate=!0}}function Ee(){let e=new WeakSet,t=new WeakMap,n=new WeakMap,r=Y.map(()=>new m(1));function i(i){let a=[];i.traverse(n=>{if(n.name===J||De.test(n.name)){let e=t.get(n)??n.position.clone();t.set(n,e),a.push({group:n,base:e})}let i=Y.findIndex(e=>e.test(n.name));i<0||n.traverse(t=>{if(!(t instanceof _||t instanceof c))return;let n=t.material;n instanceof d&&!e.has(n)&&(e.add(n),Te(n,r[i]))})});let o={fleets:a,children:i.children.length};return n.set(i,o),o}function a(e,t){let a=n.get(e);a&&a.children===e.children.length||(a=i(e));let o=O(-60,-38,t)*(1-O(60,74,t));for(let{group:e,base:n}of a.fleets){e.position.copy(n);let r=o;if(e.name===J){let n=36*O(-60,-53,t)*(1-O(70,74,t));e.position.z+=n,e.position.y-=2.4*Math.min(n/15,1),r=O(-53,-38,t)*(1-O(60,70,t))}e.position.y+=645*r,e.position.z+=2900*r**4}for(let[e,n]of r.entries()){let r=e*.38%.83;n.value=1-O(-56+r*22,-53+r*22,t)*(1-O(60+r*10,62+r*10,t))}}return Object.assign(a,{prepare:i})}var De,J,Y,X,Z,Oe=e((()=>{y(),k(),De=/^(traffic|Waterfront air traffic|Seattle Center · upper air lanes|Upper air lanes)$/,J=`Sound Passage · Wenatchee`,Y=[/^(Siren of Elliott Bay|Siren projection halo)/,/^(Veyra|VEYRA)/,/^(Somna|SOMNA|Starlight · Space Needle)/,/^(Puget Blooms|Outer waterfront lights)/,/^(Offworld passage|Luna Hotel|Tideline|TIDELINE)/,/^(Memora|MEMORA)/,/^(Helix · (selection|family planning)|HELIX|Civis|CIVIS)/,/^(Columbine|Anna · Westlake|Iridescent flight feathers|Moonglass wings)/,/^(Sunbreak ·|SUNBREAK ·)/,/^Science and arts ·/],X=`
if(service<.001)discard;gl_FragColor.rgb*=service;gl_FragColor.a*=service;
`,Z=`uniform float service;
`})),ke,Ae=e((()=>{ke=`// Multiple paths of firelight across the dark troughs. Compare a broken\r
// normal with the half vector to each nozzle, not a vertical screen stripe.\r
vec3 launchWater(vec3 p,vec3 eye,vec2 waves,float crest){\r
  vec3 ship=uBerth+vec3(0.,uHeight,0.);\r
  float behind=dot(normalize(ship.xz-cameraPosition.xz),normalize(-eye.xz));\r
  if(behind<.46||uGlow<.001)return vec3(0.);\r
  float gold=0.;\r
  float fleck=.58+.42*crest;\r
  for(int i=0;i<2;++i) {\r
    vec3 v=ship+vec3(.952,0.,-.305)*(float(i)*84.-42.)-p;\r
    float facing=abs(dot(normalize(v.xz),normalize(vec2(eye.z,-eye.x))));\r
    float w=facing*.93+.136*waves.x+.062*waves.y;\r
    float path=exp(-w*w*33.)*.24+exp(-w*w*407.)*1.24;\r
    float h=normalize(normalize(v)+eye).y;\r
    gold+=path*(.16+pow(max(0.,h),5.));\r
  }\r
  return vec3(1.,.395,.055)*uGlow*gold*fleck*(.87+.77*waves.y);\r
}\r
`}));function je(){let e={value:new h},t={value:0},n={value:0},r={value:0},i={uBerth:e,uGlow:t,uHeight:n,uDark:r},a=new WeakSet;function o(e,t){if(!e?.isShaderMaterial||a.has(e))return;let n=t(e.fragmentShader);n!==e.fragmentShader&&(a.add(e),Object.assign(e.uniforms,i),e.fragmentShader=`uniform vec3 uBerth;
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
      color+=glints*`));let r=n(`rain`);r?.uniforms.uGlow&&(r.uniforms.uGlow=t),e.traverse(e=>{e instanceof _&&e.material.fragmentShader===ee&&o(e.material,e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
    float row=fract(dot(floor(world.xz*.037),vec2(.44,.31)));
    float outage=smoothstep(.05+.51*row,.48+.51*row,uDark);
    float facingBay=max(0.,dot(side,normalize(uBerth-world)));
    color=color*(1.-outage*.74)+vec3(.27,.089,.011)*facingBay*uGlow;
    gl_FragColor=vec4(color,1.);`))})}return{attach:s,update(i,a){e.value.copy(i),n.value=a.height,t.value=a.light,r.value=a.blackout}}}var Me=e((()=>{ne(),y(),Ae()})),Ne,Pe=e((()=>{Ne=`/world/assets/civic-Bk_M5DHC.mp3`}));function Q(e,t,n,r,i){let a=i-r,o=0;for(;o+1<t.length&&t[o+1][0]<=a;)o++;let[s,c]=t[o],l=c;if(a>s&&o+1<t.length){let[e,n]=t[o+1];l+=(n-l)*((a-s)/(e-s))}for(e.setValueAtTime(l*n,Math.max(i,r+s)),o++;o<t.length;o++)e.linearRampToValueAtTime(t[o][1]*n,r+t[o][0])}function Fe(e){let t=e.createBuffer(1,23537,11025),n=t.getChannelData(0),r=2099;for(let e=0;e<n.length;e++)r=Math.imul(r,1664525)+0x3c6ef35f|0,n[e]=r/0x80000000;return t}function Ie(e,t,n,r,i){let a=e.currentTime,o=a-n,s=new Set,c=e.createGain();c.gain.value=0,c.gain.setTargetAtTime(1,a,.008),c.connect(t);let l=e.createBiquadFilter();l.type=`lowpass`,l.Q.value=-3,l.connect(c);let u,d,f=!1,p=!1;function m(e){s.add(e),e.onended=()=>{e.disconnect(),s.delete(e),p&&!s.size&&c.disconnect()}}function h(t,n,r,i,s,c){let u=o+s,d=u+r[r.length-1][0];if(d<=a)return;let f=e.createOscillator(),p=e.createGain(),h=e.createStereoPanner();h.pan.value=i,c?Q(f.frequency,c,t,u,a):f.frequency.value=t,Q(p.gain,r,n,u,a),f.connect(p).connect(h).connect(l),m(f),f.start(Math.max(a,u+r[0][0])),f.stop(d)}let g=i?.031:.054;for(let[e,t]of[[0,587.33],[.47,739.99],[1.02,880]])h(t,g,Ve,-.08,r+e),h(t*2.013,g*.23,$,.14,r+e);if(i){let t=(e,t,n)=>h(e,t,Re,n,0,ze);t(1,.079,-.17),t(1.014,.035,.22),t(2.002,.045,-.04),t(2.997,.026,.31),t(5.006,.014,-.38);let r=e.createBufferSource();r.buffer=i,r.loop=!0;function s(t,n,i){let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=t,s.Q.value=n;let c=e.createGain();return Q(c.gain,Be,i,o,a),r.connect(s).connect(c),c}s(138,.76,.23).connect(l),s(624,1.12,.045).connect(l),u=e.createGain(),s(1246,28,.083).connect(u).connect(c),m(r),r.start(Math.max(a,o-34),Math.max(0,n+34)%i.duration),r.stop(o+52)}return{cue:r,midnight:o,update(t,n){let a=e.currentTime;if(d!==t&&(d=t,l.frequency.setTargetAtTime(d?1480:6900,a,.105),u?.gain.setTargetAtTime(+!!d,a,.09)),i||!n||f)return;f=!0;let s=o+r+3,p=Math.max(0,a-s),h=(r<0?0:7)+p,g=Math.min(6.65-p,n.duration-h);if(g<=0)return;let _=e.createBufferSource(),v=e.createGain();v.gain.value=0,v.gain.setTargetAtTime(.49,a,.009),_.buffer=n,_.connect(v).connect(c),m(_),_.start(Math.max(a,s),h,g)},stop(t=!1){p=!0;let n=e.currentTime;t||!s.size?c.disconnect():c.gain.setTargetAtTime(0,n,.003);for(let e of s)e.stop(t?n:n+.015)}}}function Le(e){let t=new AbortController,n=e.createGain();n.connect(e.destination);let r,i,a,o=!1,s=-1/0;function c(){o=!0,ae(e,t.signal,Ne,e=>{a=e})}return{update(l,u,d){if(t.signal.aborted)return;let f;u&&(!o&&(l>=-130&&l<-110||l>=50&&l<70)&&c(),l>=-121&&l<-110&&(f=-120),l>=-35&&l<52&&(f=-7),l>=59&&l<70&&(f=60));let p=e.currentTime-l;r&&(r.cue!==f||l<s||Math.abs(p-r.midnight)>.18)&&(r.stop(),r=void 0),s=l,f!==void 0&&(r||=(f===-7&&(i??=Fe(e)),Ie(e,n,l,f,f===-7?i:void 0)),r.update(d,a))},dispose(){t.signal.aborted||(t.abort(),n.disconnect(),r?.stop(!0),r=void 0,i=void 0,a=void 0)}}}var Re,ze,Be,Ve,$,He=e((()=>{ie(),Pe(),Re=[[-34,0],[-14,.14],[-4,.31],[-.7,.18],[1.6,.78],[6,1],[11,.79],[17,.89],[27,.48],[37,.14],[46,0],[52,0]],ze=[[-34,36.71],[-5,43.6],[0,41.2],[3,49],[10,55.2],[17,61.7],[23,59.4],[31,49.2],[46,41.2],[52,41.2]],Be=[[-34,0],[-1,.045],[1.8,.19],[3.3,1],[6,.54],[9,.8],[17,.45],[21,.63],[36,.25],[52,0]],Ve=[[0,0],[.023,1],[.14,.65],[.44,.24],[.96,.056],[1.85,0]],$=[[0,0],[.012,1],[.08,.62],[.22,.19],[.66,0]]}));export{E as _,Oe as a,ce as b,Ce as c,M as d,se as f,O as g,D as h,je as i,A as l,T as m,Le as n,Ee as o,le as p,Me as r,we as s,He as t,ue as u,k as v,oe as y};