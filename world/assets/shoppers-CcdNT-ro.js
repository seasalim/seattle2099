import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$t as t,Ct as n,Ft as r,Jt as i,Kt as a,M as o,Ot as s,Qt as c,R as l,T as u,Vt as d,W as f,Yt as p,Zt as m,_ as h,_t as g,a as _,at as v,b as y,c as b,ct as x,j as S,k as C,l as w,lt as T,r as E,rt as D,s as O,t as k,u as ee}from"./three-DE54I65m.js";import{C as A,S as te,_ as j,b as ne,f as M,m as N,p as P,v as F,w as I,y as re}from"./journey-CSH0msCN.js";function L(e,t){return t<4.4&&e<U(t)?-2.15*H(t):0}function R(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function z(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,U(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=R(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var B,ie,ae,oe,V,se,H,U,W=e((()=>{B=2.15,ie=4.4,ae=-6.1,oe=-6.74,V=-5.08,se=-3.59,H=e=>Math.max(0,Math.min(1,(ie-e)/10.5)),U=e=>se+-1.4900000000000002*H(e)}));function ce(e,t,n){let[r,i]=I.pig,a=e=>e>r-1.32&&e<r+1.2;a(t)&&(e=>e>i-.99&&e<i+1.08)(n)&&(a(e.x)?n=e.z<i?i-.99:i+1.08:t=e.x<r?r-1.32:r+1.2),e.x=t,e.z=n}function le(e,t,n){if(z(e,t,n))return;t=Math.max(-2.95,Math.min(J+4.75,t));let r=e=>4.55-K*e;if(t>14&&n>r(t)&&(e.x<=14?t=14:t<=X&&(n=r(t))),t>X){let r=Math.max(3.25,4.53-(t-X)*.65),i=ue+r,a=2.62,o=e.z>ue+3.25&&e.x>X+2;if(n>i&&(o||Math.abs(t-J)<=a)){n=Math.min(Y-.5,n);let r=Math.min(a,Math.max(.86,.86+(Y-1.55-n)*.82));e.x=Math.max(J-r,Math.min(J+r,t)),e.z=n;return}e.x=t,e.z=Math.min(i,Math.max(ue-Math.min(3.14,r),n));return}t>3.8&&n<-5.78&&e.x<=3.8&&e.z<-5.78&&(t=3.8);let i=t<=3.8?-6.05:Math.min(-5.78,-3.18-K*t);ce(e,t,Math.max(i,Math.min(16,n)))}function G(e,t){return e<-5?Math.max(0,Math.min(1,(-t-4.7)*1.5,(e+9)*1.6)):Math.max(0,Math.min(1,(-t-6)/1.2,(5-e)/.8),Math.min(1,(t-Y+5.87)/1.2,(5-Math.abs(e-J))/.9))}var K,q,J,Y,X,ue,de=e((()=>{W(),A(),K=I.pikePlaceSlope,q=Math.atan(K),[J,Y]=I.ramen,[X,ue]=I.postAlley})),fe,pe=e((()=>{fe=`#include <batching_pars_vertex>
#include <fog_pars_vertex>
attribute vec4 surface;
attribute vec4 detail;
uniform float seconds;
varying vec3 dye;
varying vec3 norm;
varying vec3 world;
varying vec3 fibre;
varying vec2 uvFace;
flat varying float finish;

void main(){
  #include <batching_vertex>
  float id=getIndirectIndex(gl_DrawID);
  vec4 paint=getBatchingColor(id);
  finish=floor(surface.w*255.+.5);
  dye=surface.rgb*surface.rgb;
  if(finish==0.||finish==12.) dye*=paint.rgb;
  vec3 local=position;
  vec3 axis=normal;
  if((finish==12. || finish==5.) && local.y<.85 && paint.a!=0.) {
    // Move the hem and its metal snaps together over the thigh.
    float drop=.85-local.y;
    vec2 width=vec2(.29,.30);
    vec2 p=clamp((local.xz+vec2(.145,.13))/width,0.,1.);
    vec2 weight=p*p*(3.-2.*p);
    float turn=paint.a*(2.*weight.x-1.);
    float swing=.26*turn+.1*abs(paint.a)*weight.y;
    local.z+=swing*drop;
    local.y+=.054*drop*abs(turn);
    // Apply the inverse transpose of the same deformation to the normal.
    // A wet highlight must travel with the folds across the hip.
    vec2 slope=6.*p*(1.-p)/width;
    axis.z/=1.+.1*abs(paint.a)*drop*slope.y;
    axis.y=(axis.y+axis.z*swing)/(1.-.054*abs(turn));
    axis.x-=drop*2.*paint.a*slope.x*(.054*sign(turn)*axis.y+.26*axis.z);
  }
  if(finish==1.||finish==4.){
    float cycle=mod(seconds+2.08*id,3.91+fract(.171*id));
    float blink=smoothstep(.22,.288,cycle)*(1.-smoothstep(.314,.46,cycle));
    local.zy+=blink*detail.zw;
  }
  uvFace=detail.xy;
  mat4 item=modelMatrix*batchingMatrix;
  vec4 pos=item*vec4(local,1.);
  world=pos.xyz;
  norm=normalize(mat3(item)*axis);
  fibre=position;
  vec4 mvPosition=viewMatrix*pos;
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`})),me,he=e((()=>{me=`#include <fog_pars_fragment>
uniform sampler2D portraits;
uniform float seconds;
uniform float shop;
varying vec3 dye;
varying vec3 norm;
varying vec3 world;
varying vec3 fibre;
varying vec2 uvFace;
flat varying float finish;

vec3 eye(){
  vec2 p=uvFace*2.-1.-vec2(.026+.021*sin(seconds*1.4),-.132+.014*cos(seconds*2.));
  float r=length(p)*.91;
  float vein=sin(61.*atan(p.y,p.x)+r*12.);
  vec3 iris=mix(vec3(.007,.003,.002),vec3(.12,.052,.022),
    smoothstep(.13,.19,r)*(1.-smoothstep(.33,.414,r))*(.78+.19*vein));
  vec3 white=mix(iris,vec3(.37,.32,.29),smoothstep(.409,.44,r));
  return white*(1.-.66*smoothstep(.03,.42,p.y))+.39*(1.-smoothstep(.028,.097,length(p-vec2(-.114,.113))));
}

void main(){
  vec3 n=normalize(norm);
  vec3 v=normalize(cameraPosition-world);
  vec3 cloth=dye;
  float wet=.13;
  bool skin=finish==1.;
  if(skin) {
    cloth=texture2D(portraits,uvFace).rgb;
    wet=.069;
  }
  if(finish==2.){cloth=eye();wet=.29;}
  if(finish==3.||finish==4.)wet=.031;
  if(finish==5.||finish==9.)wet=.36;
  if(finish==6.||finish==10.||finish==11.)wet=.56;
  // The garment reuses the facial U channel for its fabric response.
  float sheen=finish==12.?uvFace.x:1.;
  wet*=mix(.24,1.,sheen);
  if(finish==0.||finish==9.||finish==12.){
    // Textile grain follows each garment. Fade the weave before it aliases.
    vec2 weave=(fibre.xy+fibre.z*vec2(.4,.85))*1150.;
    float fade=1.-smoothstep(1.,3.,length(fwidth(weave)));
    cloth*=1.+.068*fade*sin(weave.x)*sin(weave.y);
  }
  vec3 key=normalize(vec3(.26,.81,.53));
  vec3 rim=normalize(vec3(-.74,.59,-.53));
  vec3 cold=vec3(.28,.56,.85);
  float wrap=skin?.38:.21;
  float light=max(0.,(dot(n,key)+wrap)/(1.+wrap));
  float side=max(0.,dot(n,rim));
  vec3 warm=vec3(1.,.635,.34);
  vec3 fill=mix(vec3(.175,.121,.129),vec3(.345,.484,.59),.5+.5*n.y);
  vec3 direct=warm*light*(1.03+shop*.58);
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 frost=cold*side*(.53+.81*edge);
  vec3 color=cloth*(fill+direct+frost);
  vec3 h=normalize(key+v);
  float spec=pow(max(dot(n,h),0.),skin?25.:mix(12.,47.,sheen));
  color+=wet*(warm*spec*.74+cold*edge*(.18+.49*side));
  if(finish==12.) {
    // The storm panel catches a cold strip of sky. A narrow reflected
    // shop window runs through the folds to the hem.
    vec3 r=reflect(-v,n);
    color*=mix(1.22,.91,sheen);
    float window=pow(max(0.,dot(r,normalize(vec3(-.86,.25,.41)))),14.);
    float sky=pow(max(0.,dot(r,normalize(vec3(.61,.56,-.55)))),11.);
    float grain=.8+.2*sin(32.*fibre.y+13.*sin(58.*fibre.x-9.*fibre.z));
    color+=grain*sheen*(.097*warm*window+.115*cold*sky+.022*cold*side);
  }
  if(finish==13.) color=2.95*dye+vec3(.018,.006,.001);
  if(skin) color+=cloth*vec3(.26,.118,.066)*(.8-.48*n.y);
  if(finish==7.)color=vec3(1.,.75,.27);
  if(finish==8.)color=mix(vec3(.14,.38,.48),vec3(.025,.095,.16),abs(n.y));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`}));function ge(e,n,a,o,s=!1){let c=n.atlas.clone(),l=new i(0),u=new r({vertexShader:fe,fragmentShader:me,uniforms:{...p.clone(k.fog),seconds:l,portraits:{value:c},shop:{value:+!!s}},side:2,fog:!0}),d=a.flatMap(e=>e.shapes),f=new _(o,d.reduce((e,t)=>e+t.getAttribute(`position`).count,0),d.reduce((e,t)=>e+t.index.count,0),u);f.name=s?`Flower seller and fish exchange`:`Raincoats and portraits`,f.frustumCulled=!1,f.sortObjects=!1;let m=new Map(a.map(e=>[e.name,e.shapes.map(e=>f.addGeometry(e))]));e.add(f);function g(e,n=new h(1,1,1)){let r=m.get(e),i=f.addInstance(r[0]),a=new t(n.r,n.g,n.b,0);f.setColorAt(i,a);let o=!1;return(e,t=!1,n=0)=>{a.w!==n&&(a.w=n,f.setColorAt(i,a)),o!==t&&r.length>1&&(o=t,f.setGeometryIdAt(i,r[Number(o)])),f.setMatrixAt(i,e)}}return{actor:g,seconds:l,mesh:f}}var _e=e((()=>{E(),pe(),he()}));function ve(e){let t=j();if(!t)return;let n=[];function r(e,t,r=new h){let i={name:e,matrix:t,tint:r,stride:0};return n.push(i),i}let i,a,o=new c,s=new c;function l(r,c){if(n.length){if(!i){let r=new Set(n.map(e=>e.name));i=ge(e,t,t.roles.filter(e=>r.has(e.name)),n.length),a=n.map(e=>i.actor(e.name,e.tint))}i.seconds.value=r,c&&(e.updateWorldMatrix(!0,!1),o.copy(c.position),e.worldToLocal(o));for(let e=0;e<n.length;e++){let{matrix:t,stride:r}=n[e],i=c&&s.setFromMatrixPosition(t).distanceToSquared(o)>100;a[e](t,i,r)}}}return{bind:r,update:l}}function ye(e){return Se[e]}function be(e){return new h(e).multiplyScalar(1.6)}function xe(e,t){let i=new l(new n(1.24,.81).rotateX(-Math.PI/2),new r({depthWrite:!1,transparent:!0,vertexShader:`
        varying vec2 p;
        void main(){
          p=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 p;
        void main(){
          vec2 q=vec2(abs(p.x)-.18,p.y+.08);
          float a=.47*(1.-smoothstep(.02,1.,dot(p,p)))+.36*exp(-14.*dot(q,q));
          gl_FragColor=vec4(.003,.007,.013,a);
          #include <colorspace_fragment>
        }`}),t.length);i.name=`Contact at the pavement`,i.frustumCulled=!1,e.add(i);let a=new v().makeTranslation(0,.011,0),o=new v;return()=>{for(let e=0;e<t.length;e++)o.multiplyMatrices(t[e].matrixWorld,a),i.setMatrixAt(e,o);i.instanceMatrix.needsUpdate=!0}}var Se,Ce=e((()=>{E(),N(),_e(),Se=[9525063,0xd29175,7948342,7882293,0xb4755d,6370855,0xc77d6c,8932917,8802878,0xa46953,8538425,0xc67d61,0xc17b6b,9459525,0xd69684,0xad7164,0xb77463]}));function we(){let e=new f([[.02,-.506],[.39,-.505],[.438,-.498],[.437,-.435],[.405,-.43],[.45,-.413],[.493,-.33],[.47,-.266],[.52,-.19],[.491,-.119],[.521,.12],[.57,.33],[.546,.41],[.551,.43],[.48,.516],[.32,.582],[.008,.621]].map(([e,t])=>new m(e,t)),12),t=e.getAttribute(`position`),n=new w(new Float32Array(t.count*3),3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=Math.atan2(r,a),s=.02*Math.sin(3*o-i*12)+.018*Math.cos(6*o-i*7),c=1+s,l=i<-.43?.59:i<-.41?1.47:i>.42&&i<.5?.64:1.04+3.3*s;n.setXYZ(e,l*1.33,l*1.17,l),t.setXYZ(e,r*c,i+.025*Math.cos(o*2+i*6)+.11*r,a*c)}return e.setAttribute(`color`,n),e.computeVertexNormals(),e}function Te(e,t,n,r,i){let a=n.clone().sub(r),o=n.clone().lerp(r,.5),l=we().scale(2*i,a.length(),2*i);l.applyQuaternion(new s().setFromUnitVectors(new c(0,1,0),a.normalize())),e.shape(l,t,o.x,o.y,o.z)}var Ee=e((()=>{E()}));function Z(e,t,n,r,i,a,o){let{yaw:s}=M;return{x:M.x+e*Math.cos(s)+t*Math.sin(s),z:M.z-e*Math.sin(s)+t*Math.cos(s),yaw:s-Math.PI/2+n,height:r,coat:i,accent:a,gear:o,queue:!0}}function De(e){let t=1.985;for(let[n,r]of[[1,5.95],[6.71,12.64]]){let i=(r-n)/3;for(let r=0;r<=3;r++){let a=n+i*r;e.tube(3153952,a,.035,t,.112,.07),e.tube(0xb48648,a,.508,t,.029,.98),e.tube(0xffd996,a,.941,t,.053,.1),e.dot(0xfdb45c,a,1.027,t,.062,.063,.062),r!==3&&(e.box(9183770,a+i*.5,.906,t,i,.082,.035),e.box(0xffb354,a+i*.5,.922,2.005,i,.013,.009))}}e.box(3743786,6.71,1.24,t,.038,.55,.038),e.box(6231825,6.71,1.523,t,1.06,.39,.058)}var Oe,ke=e((()=>{P(),Oe=[Z(1.23,1.59,-.76,.96,2639443,0xf8a443,`cap`),Z(2.08,1.5,-.08,1.02,9519416,0xfbc591,`phone`),Z(2.94,1.64,-.45,.9,3763044,0xeeba6f,`pack`),Z(3.8,1.53,-.12,1.05,2571351,5689029,`cap`),Z(4.66,1.6,.3,.98,0xd48b36,8863794,`phone`),Z(5.53,1.51,-.27,.94,7291996,0xe5be91,`cap`),Z(7.4,1.4,.12,1.01,3233140,0xf14d39,`umbrella`),Z(8.38,1.25,-.32,.9,0xbe603f,7066312,`pack`),Z(9.28,1.39,.11,1.04,2503493,0xf1ac58,`phone`),Z(10.25,1.32,-.16,.94,7880787,0xfaa83b,`umbrella`),Z(11.25,1.47,.28,1.03,1860446,0xdef4cd,`cap`),Z(12.17,1.41,-.31,.98,3030371,3653324,`umbrella`)]}));function Ae(e,t,n,r,i){if(i===`vendor`)return e.set(n,.2,r);let a=Math.hypot(n-t.x,r-t.z),o=(4.18-Me[i])*(1-D.smoothstep(a,.9,2.15));return e.set(n+o*Ne,0,r-o*Pe)}function Q(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=Me[o],u=je(e)+t;return{x:$.x+Ne*l+Pe*u,z:$.z-Pe*l+Ne*u,yaw:$.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var $,je,Me,Ne,Pe,Fe,Ie=e((()=>{de(),E(),$={x:16,z:-4.7554,yaw:q+Math.PI/2},je=e=>-3.14+5.45*e,Me={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},Ne=Math.cos($.yaw),Pe=Math.sin($.yaw),Fe=[Q(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),Q(0,-.25,.71,.97,3562355,0xcadab8,`browse`),Q(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),Q(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),Q(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),Q(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),Q(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),Q(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),Q(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),Q(1,.07,.28,1.09,8992845,0xffd285,`vendor`),Q(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),Q(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),Q(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),Q(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),Q(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),Q(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),Q(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),Q(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),Q(3,1.99,.25,1,8472672,0xf3aa52,`choose`),Q(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function Le(e){let[t,n,r]=e.walk,i=Math.hypot(t,n),a=Math.atan2(t,n),o=i/1.03+1,s=o+3.4,c=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return l=>{let u=(l+r)%(2*s),d=u>=s,f=u%s,p=o-f,m=Math.max(0,Math.min(1,f,p)),h=1.03*(f<1?f*f*.5:p>1?f-.5:o-1-.5*Math.max(0,p)**2),g=d?1-h/i:h/i,_=d?a+Math.PI:a,v=c(_,e.yaw,D.smoothstep(f,o-.36,o+.75)),y=c(v,_+Math.PI,D.smoothstep(f,s-1,s));return{x:e.x+g*t,z:e.z+g*n,yaw:y,pace:m,travel:h}}}function Re(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i),o=1.58-a;if(o<=0)return;let s=a?r/a:1,c=a?i/a:0,l=(n.x-e.x)*s+(n.z-e.z)*c,u=o*D.clamp(l/Math.max(a,1e-4),0,1);e.x-=s*u,e.z-=c*u,t.x+=s*(o-u),t.z+=c*(o-u)}function ze(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var Be,Ve=e((()=>{E(),Ie(),Be=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.3,height:1,coat:6057347,accent:8762529,gear:`pack`,walk:[0,4.36,4.4]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...Fe,{x:31.85,z:-11.21,yaw:2.72,height:1.025,coat:1317411,accent:8303557,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Shell`},{x:33.64,z:-10.36,yaw:2.47,height:.957,coat:1844532,accent:0xe8b579,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Split`}]}));function He(e){let t=0xb46c31,n=2109497,r=new a(.242,.017,5,20).rotateX(Math.PI/2),i=new a(.145,.008,5,20).rotateX(Math.PI/2),o=new y(.146,.073,.114,20),s=new a(.061,.007,4,14).rotateX(Math.PI/2);for(let[a,c]of We.entries()){let l=-9.36;e.tube(n,c,.032,l,.266,.063),e.tube(1187111,c,.345,l,.066,.64),e.tube(t,c,.105,l,.08,.1),e.shape(r,t,c,.245,l),e.box(n,c,.237,l,.474,.024,.026),e.box(n,c,.237,l,.026,.024,.474),e.tube(t,c,.623,l,.235,.057),e.tube(9841947,c,.677,l,.233,.069);let u=-10.16;e.box(2106151,c,1.018,u,.51,.012,.395),e.shape(o,a%2?2642011:0xefe1b8,c,1.085,u),e.shape(i,0xba4e27,c,1.143,u),e.tube(0x9e3816,c,1.145,u,.137,.008);for(let t=0;t<4;t++)e.shape(s,0xefad55,c+.046*Math.cos(t*2),1.149+.002*t,u+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,c+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,c+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,c+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function Ue(e,t){let{root:n,body:r,head:i,skin:a,coat:o,accent:s,cloth:l,round:u,box:d}=t;r.position.y=.814;let f=2175299,p=1252646,m=new c(0,1,0),h=new c;function g(e,t,n){e.position.lerpVectors(t,n,.5),h.subVectors(n,t),e.scale.y=h.length()+.009,e.quaternion.setFromUnitVectors(m,h.normalize())}for(let t of[-1,1]){let r=new c(.11*t,.79,0),a=new c(.14*t,.736,.354),o=new c(.121*t,.346,.153);g(l(n,f,0,0,0,.181,1,.18),a,r),g(l(n,f,0,0,0,.136,1,.15),o,a),u(n,p,o.x,.316,.186,.15,.149,.285),d(n,p,o.x,.257,.186,.15,.035,.28),e%3==1&&(u(i,p,t*.143,.023,.022,.069,.153,.14),u(i,s,t*.171,.023,.022,.024,.109,.092))}e%3==1?(d(r,s,0,.35,-.159,.285,.034,.045),d(r,s,0,.293,-.163,.195,.019,.035)):(u(r,o,0,.408,-.15,.402,.216,.195),d(r,s,0,.382,-.245,.147,.029,.012)),d(r,p,0,.178,-.172,.014,.254,.014);let _=[-1,1].map(e=>({side:e,upper:l(n,o,0,0,0,.153,1,.16),sleeve:l(n,o,0,0,0,.13,1,.137),hand:u(n,a,0,0,0,.107,.103,.13)})),v=[-1,1].map(()=>l(n,0xffcd83,0,0,0,.013,1,.013)),y=[-1,1].map(()=>l(n,0xffbc49,0,0,0,.009,1,.009)),b=new c,x=new c,S=new c,C=new c,w=D.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,a=w(n,.5,1.98)-w(n,2.54,3.8),o=w(n,4.1,5.1)-w(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);r.rotation.x=.275+.225*a-.18*o+.015*c,i.rotation.x=.19-.09*a-.29*o+.032*c,i.rotation.y=s*o*.98+.086*c,r.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:i}of _){b.set(e*.215,.45,0).applyMatrix4(r.matrix);let o=e===1?a:0;x.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),i.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),g(t,x,b),g(n,i.position,x)}let l=_[1].hand.position,u=w(n,.52,1.43)-w(n,1.6,2.11);for(let[e,t]of v.entries()){let n=e*2-1;S.set(.013+n*.008,1.153+.102*a,.796-.283*a),C.copy(l).sub(S).multiplyScalar(1.43).add(S),C.x+=n*.023,g(t,S,C),C.set(S.x+n*.009,S.y-.168*u,S.z+.057*u),g(y[e],S,C),y[e].scale.x=y[e].scale.z=Math.max(1e-4,.009*u)}}}var We,Ge,Ke,qe,Je=e((()=>{E(),We=[-3.44,-2.48,-1.54,1.54,2.48,3.44],Ge=.64,Ke=[0xa44132,3166824,0xd48736,2450792,8732243,3887210],qe=[0xeec061,0xd5e2cb,9649453,0xf0ad59,6927805,0xb14c33]}));function Ye(){let e=[],t=[],n=[],r=[0,.35,.72,.98,1],i=[0,.035,.5,.965,1];for(let a=0;a<10;a++){let o=e.length/3;for(let s=0;s<r.length;s++){let c=r[s];for(let r=0;r<i.length;r++){let l=i[r],u=(a+l)*Math.PI*2/10,d=Math.abs(2*l-1),f=c*(1-.06*(1-d)*c);e.push(.63*f*Math.cos(u),-.26*c**1.9-.039*d*c,.63*f*Math.sin(u));let p=s===4?2.6:(1.25-c*.44)*(a%2?.83:1)*(d===1?.24:1);if(t.push(p),s&&r){let e=o+s*i.length+r;n.push(e-6,e,e-1,e-6,e-5,e)}}}}let a=t.length;for(let r=0;r<10;r++){let i=r*Math.PI/5;for(let n of[-.815,-.076])e.push(.018*Math.cos(i),n,.018*Math.sin(i)),t.push(-1);let o=a+2*r,s=a+2*((r+1)%10);n.push(o,o+1,s,o+1,s+1,s)}return{positions:e,cloth:t,indices:n}}function Xe(e=!1){let t=new ee;return t.setAttribute(`position`,new C($e,3)),t.setAttribute(`cloth`,new C(et,1)),t.setIndex(tt),[t,new r({side:2,transparent:e,depthWrite:!e,forceSinglePass:!0,defines:e?{CLEAR_CANOPY:1}:{},fog:!0,uniforms:p.clone(k.fog),vertexShader:`
      #include <fog_pars_vertex>
      attribute float cloth;
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      ${Qe}
      void main(){
        bulb=lightColor();
        local=position;
        panel=cloth;
        tint=instanceColor;
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      void main(){
        vec3 color;
        if(panel<0.) {
          color=.73+.58*bulb;
        } else {
          float radius=length(local.xz);
          float spill=1./(1.+76.*radius*radius);
          float lining=gl_FrontFacing ? .83 : .44;
          color=tint*panel*lining;
          color+=bulb*spill*(gl_FrontFacing ? .07 : .86)*min(1.,panel);
          color+=vec3(.025,.062,.075)*smoothstep(1.12,1.69,panel);
        }
        #ifdef CLEAR_CANOPY
          // The ten clear panels catch narrow shop reflections at the
          // folds. Keep the stem, nearby signs and sky visible through them.
          float rim=smoothstep(.49,.63,length(local.xz));
          float fold=abs(fract(atan(local.z,local.x)*1.59155+.5)-.5);
          float seam=1.-smoothstep(.005,.026,fold);
          float strip=pow(abs(cos(8.*local.x+1.6*local.z)),18.);
          color+=vec3(.49,.41,.29)*strip+vec3(.25,.48,.67)*seam;
          float opacity=panel<0.?1.:clamp(.16+.24*rim+.46*seam+.21*strip,.15,.9);
          gl_FragColor=vec4(color,opacity);
        #else
          gl_FragColor=vec4(color,1.);
        #endif
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `})]}function Ze(){let e=new r({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${Qe}
      void main(){
        mat4 m=modelViewMatrix*instanceMatrix;
        vec3 axis=m[1].xyz;
        vec3 center=m[3].xyz;
        vec3 view=normalize(-center);
        vec3 across=cross(view,axis);
        vec3 right=across/max(.001,length(across));
        vec3 p=center+axis*position.y+right*length(axis)*position.x;
        // Lift the bottom edge in front of the glove, then taper to the hub.
        float offset=mix(.091,.032,step(0.,position.y));
        gl_Position=projectionMatrix*vec4(p+view*offset,1.);
        meters=position.xy;
        bulb=lightColor()*exp(-.00068*dot(center,center));
      }
    `,fragmentShader:`
      varying vec2 meters;
      varying vec3 bulb;
      void main(){
        float d=length(vec2(meters.x,max(abs(meters.y)-.36,0.)));
        float bloom=.45*exp(-32.*d)+.25*exp(-13.*d);
        float collar=length(meters+vec2(0.,.383));
        bloom+=.095*exp(-19.*collar);
        float hot=1.-smoothstep(.015,.027,d);
        float fade=1.-smoothstep(.139,.19,d);
        gl_FragColor=vec4(bulb,fade*(bloom+.23*hot));
      }
    `});return[new n(.38,1.09),e]}var Qe,$e,et,tt,nt=e((()=>{E(),Qe=`
  vec3 lightColor() {
    return instanceColor.r>.52 && instanceColor.g>.21
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`,{positions:$e,cloth:et,indices:tt}=Ye()}));function rt(e,t,n){let r=new o,i=new o;i.name=`shoppers`,e.add(i);let a=ve(i),s=F(n?Math.abs(Math.floor(n[0]?.x??0)):0),f=new Set,p=0,m=0,_=[],C=[];function w(e,t,n,r){let i=new g;return i.position.set(t,n,r),e.add(i),i}let E=new O,k=new c(1.45,4,1.45),ee=[],A=new S,j=new v,ne=!1,M=0,N=[],P=new x;function I(e,t=P){let n=[],r=[],a,o=0;return N.push(s=>{if(n.length){a||(a=new l(e,t,n.length),a.instanceMatrix.setUsage(u),a.frustumCulled=!1,r.forEach((e,t)=>a.setColorAt(t,e)),i.add(a)),a.count=s?n.length:o;for(let e=0;e<a.count;e++)a.setMatrixAt(e,n[e].matrixWorld);a.instanceMatrix.needsUpdate=!0}}),(e,t,i,a,s,c,l,u)=>{let d=w(e,i,a,s);return d.scale.set(c,l,u),n.push(d),ne||o++,r.push(new h(t)),d}}let L=I(new y(.424,.5,1,10)),R=I(we(),new T({vertexColors:!0,specular:4346720,shininess:26})),z=I(new d(.5,8,6)),B=I(new b),ie=I(...Xe()),ae=n?ie:I(...Xe(!0)),oe=I(...Ze()),V=1054497,se=2503489,H=0,U=[];function W(e,n,i,o,c,l,u,d=0,g,v){let y=g?.walk?Le(g):void 0,b=g?.gear===`phone`,x=g?.activity,S=w(r,e,0,n);S.scale.setScalar(o),v===void 0&&_.push(S),ne&&ee.push(S),g?.alleyCoat&&C.push(S.position);let T=w(S,0,.85,0),E=w(T,0,.677,.038),O=ne?M++:U.length,k=O*2.24,A=O%2==1,j=[0xb97b58,0xeca580,8935484][O%3],N;if(a){let r=s(e,n,g?.queue?f:void 0),o=U.length;g?.alleyCoat||(c=re[(o*3+Math.abs(Math.floor(n)))%re.length]);let l=be(c),d=g&&!y&&!x&&!u&&!b&&v===void 0;if(j=ye(r),E.position.set(0,.732,.046),a.bind(`Guest`+r,E.matrixWorld),d){let r=g.gear===`pack`?[4,5][p++%2]:[0,3,7,6,1,2][m++%6];a.bind(`Customer `+r,S.matrixWorld,l),U.push((r,a,o)=>{!g.queue&&Number.isFinite(H)?ze(S.position,o,e,n,H):S.position.set(e,0,n);let s=Math.sin(.68*r+k),c=a-.08*Math.cos(k),l=g.watch?D.smoothstep(c,.14,.91)*(1-D.smoothstep(c,2.43,3.81)):0,u=Math.atan2(t.x-S.position.x,t.z-S.position.z)-i,d=Math.atan2(Math.sin(u),Math.cos(u))*l,f=4*D.clamp(c-1,0,1)*D.clamp(2-c,0,1);S.rotation.y=i+.42*d,E.rotation.y=.58*d+.25*s*(1-l),E.rotation.x=.046+.065*Math.sin(r*1.62+k)-.33*f*l,E.rotation.z=.046*s,E.position.y=.732+.004*Math.sin(r*1.6+k)});return}let h=w(T,0,-.85,0),_=v===void 0?x===`vendor`?`Oilskin`:g?.alleyCoat??te(o,g?.gear===`pack`):`Bomber`;N=a.bind(_,h.matrixWorld,l)}else{L(T,c,0,.225,0,.465,.54,.36);let e=A&&v===void 0;if(L(T,c,0,e?-.025:.042,0,.528,e?.39:.235,.395),z(T,c,0,.46,0,.52,.215,.32),B(T,1384235,0,.16,.172,.025,.6,.022),L(T,l,0,.543,.018,.329,.099,.32),B(T,l,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(g||v!==void 0)&&!u){let e=[3086617,5977384,2104866,0x9b7553][O%4];z(E,e,0,.015,-.004,.28,.341,.291),A&&z(E,e,0,-.049,-.147,.177,.244,.184),z(E,l,0,.121,.022,.305,.17,.32),g?.gear===`cap`||v===0||v===4?B(E,l,0,.086,.173,.255,.023,.208):L(E,l,0,.085,.021,.314,.067,.341)}else z(E,c,0,.026,-.024,.321,.379,.367);z(E,1054755,0,.016,.09,.26,.292,.216),z(E,j,0,.007,.123,.186,.22,.173),z(E,j,0,-.006,.21,.043,.045,.04),u&&z(E,c,0,.105,.109,.271,.114,.293);for(let e of[-1,1])z(E,2103592,e*.043,.015,.202,.025,.015,.014),B(T,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24}if(v!==void 0){U.push(Ue(v,{root:S,body:T,head:E,skin:j,coat:c,accent:l,cloth:L,round:z,box:B}));return}let P=w(T,-.22,.457,.01);if(R(P,c,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,R(P,c,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,z(P,V,-.064,-.558,.121,.09,.148,.107),z(P,V,-.036,-.548,.168,.046,.073,.059),x===`vendor`)B(T,0xeee1be,0,.17,.189,.35,.53,.046),B(T,l,0,.315,.218,.23,.083,.021);else if(g?.gear===`pack`||!a&&g&&g.gear!==`cap`){for(let e of[-1,1])B(T,V,.143*e,.398,-.014,.043,.204,.308).rotation.z=e*.12,B(T,V,.159*e,.248,.107,.046,.133,.077).rotation.x=.24,B(T,0x997955,.154*e,.305,.149,.051,.024,.014);B(T,V,0,.215,-.205,.357,.419,.178),z(T,c,0,.325,-.236,.373,.292,.216),B(T,l,0,.134,-.302,.307,.19,.09),B(T,V,0,.18,-.35,.289,.017,.009),B(T,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else if(!a||x===`flowers`||O%3==0&&!b){if(a){let e=w(P,.253,-1.305,.055);a.bind(`Canvas bag`,e.matrixWorld,new h(A?0xedc69f:9480890))}else{for(let e of[-.087,.087])B(P,l,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;B(P,A?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),B(P,l,-.151,-.856,.124,.009,.044,.268)}if(x===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;B(P,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,z(P,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let F=w(T,.154,.297,.285),I=w(T,.218,.456,0),W;if(u){if(R(T,c,.247,.3,.025,.151,.33,.155).rotation.z=.14,R(T,c,.218,.224,.163,.125,.306,.135).rotation.set(.99,0,.35),z(T,2238767,.154,.297,.285,.093,.124,.095),a){for(let e=0;e<4;e++)z(F,3159610,.009,.03-.021*e,.038,.057,.026,.033);z(F,4405298,-.037,.004,.012,.032,.067,.033).rotation.x=.45}z(F,5724243,-.03,.03,.02,.051,.053,.085).rotation.x=-.4,L(F,V,0,-.017,0,.049,.238,.049),L(F,8032668,0,.091,0,.061,.023,.061),L(F,6190211,0,.868,0,.057,.088,.057),(g?.alleyCoat?ae:ie)(F,u,0,.91,0,1,1,1),oe(F,u,0,.4645,0,1,1,1),z(F,3691880,0,.932,0,.056,.06,.056)}else if(R(I,c,.026,-.143,0,.146,.319,.155),W=w(I,.026,-.283,0),W.rotation.x=b?-1.03:-.42,R(W,c,0,-.134,0,.127,.291,.133),z(W,b?j:V,0,-.292,0,.094,.14,.104),z(W,b?j:V,-.032,-.282,.046,.047,.075,.051),b){let e=w(W,-.028,-.295,.06);e.rotation.x=2.35,B(e,1054755,0,0,0,.121,.216,.025),B(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),B(e,2713223,0,.033,-.021,.099,.105,.006),z(e,2242387,.031,.072,.014,.035,.035,.016)}let ce=[-1,1].map(e=>{let t=w(T,e*.105,0,0);L(t,se,0,-.192,0,.158,.427,.173);let n=w(t,0,-.394,0);L(n,se,0,-.168,0,.128,.353,.135),L(n,V,0,-.3,0,.147,.207,.15);let r=w(n,0,-.358,0);return z(r,V,0,-.026,.05,.147,.142,.288),B(r,1647917,0,-.079,.053,.144,.035,.248),{side:e,hip:t,knee:n,foot:r}});U.push((r,a,s)=>{let c=y?.(r),l=r*.4+k,u=d*Math.sin(l),f=c?.pace??(d?Math.cos(l):0),p=Math.abs(f),m=2*Math.PI*(c?.travel??u)/(1.25*o)+k,h=Math.sin(m)*f;N&&(N.stride=h);let _=Math.sin(r*1.58+k),v=c?.x??e,C=c?.z??n+u;if(S.rotation.y=c?.yaw??(d?Math.PI*(1-D.smoothstep(f,-.34,.34)):i),g?.queue?S.position.set(e,0,n):x?Ae(S.position,s,e,n,x):g&&Number.isFinite(H)?ze(S.position,s,v,C,H):S.position.set(v,0,C),T.position.y=.85-.047*h**2+_*.004,T.rotation.z=.023*h,T.rotation.y=.07*h,E.rotation.y=.22*Math.sin(r*.82+k),E.rotation.x=.065+.048*_,I.rotation.x=.31*h-.06,x&&W){let e=Math.sin(r*(.89+O%5*.087)+k),t=D.smoothstep(e,-.12,.94),n=x===`choose`;T.rotation.y=.14*e,E.rotation.x=n?.27+t*.18:.08+.09*Math.sin(r*2.4+k),I.rotation.x=n?-.16-.64*t:-.25-.35*t,W.rotation.x=n?-.78:-.85-t*1.04}if(g?.queue){let e=D.smoothstep(Math.sin(.72*r+k),-.05,.94);T.rotation.y=.12*_,E.rotation.y-=.3*e,b&&W&&(E.rotation.x+=.37*e,I.rotation.x=-.26-.37*e,W.rotation.x=-1.02-.62*e)}if(g?.watch){let e=a-.085*Math.sin(k),n=D.smoothstep(e,.14,.91)*(1-D.smoothstep(e,2.43,3.81)),r=D.clamp(e-1,0,1),o=Math.atan2(t.x-S.position.x,t.z-S.position.z)-i,s=Math.atan2(Math.sin(o),Math.cos(o)),c=4*r*(1-r);T.rotation.y+=n*s*.48,E.rotation.y=D.lerp(E.rotation.y,s*.52,n),E.rotation.x-=c*.29,T.rotation.x=.03*_-.07*c,b&&(I.rotation.x=-.66-n*(.87+.24*c)-.05*_)}F.rotation.z=.07+.033*_,F.rotation.x=.06+.02*h,P.rotation.x=-.28*h+.065*Math.cos(l);for(let{side:e,hip:t,knee:n,foot:r}of ce){let i=Math.max(0,Math.cos(m)*e)*p;t.rotation.x=-e*(.095*(1-p)+h*.358)-i*.34,n.rotation.x=.098+i*.66,r.rotation.x=-t.rotation.x-n.rotation.x+.22*i}})}function ce(){W(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),W(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),W(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),W(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),W(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),W(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),W(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),W(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),W(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36);for(let e of Oe.slice(0,2))W(e.x,e.z,e.yaw,e.height,e.coat,e.accent,0,0,e);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;W(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}M=U.length;for(let e of[{x:-3.05,z:-2.56,yaw:.41,coat:8664873,accent:0xe8ad56,height:.99,gear:`cap`},{x:-3.36,z:-3.68,yaw:.36,coat:2909292,accent:0xb55c40,height:1.06,gear:`pack`},{x:3.04,z:-2.34,yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`}]){let t={...e,x:J+e.x,z:Y+e.z};W(t.x,t.z,t.yaw,e.height,e.coat,e.accent,0,0,t)}We.forEach((e,t)=>W(J-e,Y-Ge,0,1,Ke[t],qe[t],0,0,void 0,t))}n||ce(),ne=!n;for(let e of n??[...Be,...Oe.slice(2)]){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;W(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let le=xe(i,_),G=-1,K=new c;function q(e,t,n,i=n){let o=n?.position??new c(0,1.62,12);n&&A.setFromProjectionMatrix(j.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let s=Math.hypot(o.x-K.x,o.z-K.z);H=G<0||e<G||s>1?1/0:Math.max(1.75*(e-G),s),K.copy(o),G=e;for(let n of U)n(e,t,o);C.length===2&&H&&Re(C[0],C[1],o),E.makeEmpty();for(let e of ee)E.expandByPoint(e.position);let l=!n||!ee.length||A.intersectsBox(E.expandByVector(k));r.updateMatrixWorld(),a?.update(e,i),le();for(let e of N)e(l)}return q(0,0),q}var it=e((()=>{Ce(),ne(),Ee(),ke(),Ve(),Je(),de(),E(),nt(),Ie()}));export{V as A,X as C,G as D,Y as E,H as F,se as I,U as L,ae as M,ie as N,B as O,oe as P,le as S,J as T,Ce as _,He as a,_e as b,$ as c,ke as d,De as f,ye as g,be as h,Ze as i,W as j,L as k,Ie as l,Ee as m,it as n,Je as o,Te as p,nt as r,We as s,rt as t,je as u,ve as v,de as w,q as x,ge as y};