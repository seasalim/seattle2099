import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{D as t,Et as n,F as r,M as i,P as a,Qt as o,Rt as s,V as c,Wt as l,Yt as u,Zt as d,_ as f,a as p,b as m,bt as h,c as g,ct as _,dt as v,en as y,ft as b,jt as x,l as S,nn as C,ot as w,q as T,r as E,s as D,t as O,tn as k,u as A}from"./three-BBSJ8Kjo.js";import{c as ee,f as te,i as ne,l as re,m as j,n as M,p as N,r as ie,s as P,u as F}from"./journey-Cfy38cC3.js";import{X as I,q as L}from"./signal-Be884FPq.js";function R(e,t,n){let[r,i]=j.pig,a=e=>e>r-1.32&&e<r+1.2;a(t)&&(e=>e>i-.99&&e<i+1.08)(n)&&(a(e.x)?n=e.z<i?i-.99:i+1.08:t=e.x<r?r-1.32:r+1.2),e.x=t,e.z=n}function z(e,t,n){if(I(e,t,n))return;t=Math.max(-2.95,Math.min(H+4.75,t));let r=e=>4.55-V*e;if(t>14&&n>r(t)&&(e.x<=14?t=14:t<=W&&(n=r(t))),t>W){let r=Math.max(3.25,4.53-(t-W)*.65),i=G+r,a=2.62,o=e.z>G+3.25&&e.x>W+2;if(n>i&&(o||Math.abs(t-H)<=a)){n=Math.min(U-.5,n);let r=Math.min(a,Math.max(.86,.86+(U-1.55-n)*.82));e.x=Math.max(H-r,Math.min(H+r,t)),e.z=n;return}e.x=t,e.z=Math.min(i,Math.max(G-Math.min(3.14,r),n));return}t>3.8&&n<-5.78&&e.x<=3.8&&e.z<-5.78&&(t=3.8);let i=t<=3.8?-6.05:Math.min(-5.78,-3.18-V*t);R(e,t,Math.max(i,Math.min(16,n)))}function B(e,t){return e<-5?Math.max(0,Math.min(1,(-t-4.7)*1.5,(e+9)*1.6)):Math.max(0,Math.min(1,(-t-6)/1.2,(5-e)/.8),Math.min(1,(t-U+5.87)/1.2,(5-Math.abs(e-H))/.9))}var V,ae,H,U,W,G,K=e((()=>{L(),N(),V=j.pikePlaceSlope,ae=Math.atan(V),[H,U]=j.ramen,[W,G]=j.postAlley})),q,J=e((()=>{q=`#include <batching_pars_vertex>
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
  // A portrait's instance colour is its local fill. A white multiplier
  // leaves unlit faces alone. The shaft sits beside and below the cheek.
  if(finish==1.) {
    float nearStem=clamp(.23+dot(axis,vec3(.42,-.31,.77)),0.,1.);
    dye=mix(vec3(1.),paint.rgb,nearStem);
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
`})),Y,oe=e((()=>{Y=`#include <fog_pars_fragment>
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
    cloth=texture2D(portraits,uvFace).rgb*dye;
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
`}));function se(e,t,n,r,i=!1){let a=t.atlas.clone(),c=new d(0),l=new s({vertexShader:q,fragmentShader:Y,uniforms:{...o.clone(O.fog),seconds:c,portraits:{value:a},shop:{value:+!!i}},side:2,fog:!0}),u=n.flatMap(e=>e.shapes),m=new p(r,u.reduce((e,t)=>e+t.getAttribute(`position`).count,0),u.reduce((e,t)=>e+t.index.count,0),l);m.name=i?`Flower seller and fish exchange`:`Raincoats and portraits`,m.frustumCulled=!1,m.sortObjects=!1;let h=new Map(n.map(e=>[e.name,e.shapes.map(e=>m.addGeometry(e))]));e.add(m);function g(e,t=new f(1,1,1)){let n=h.get(e),r=m.addInstance(n[0]),i=new C(t.r,t.g,t.b,0);m.setColorAt(r,i);let a=!1;return(e,t=!1,o=0)=>{i.w!==o&&(i.w=o,m.setColorAt(r,i)),a!==t&&n.length>1&&(a=t,m.setGeometryIdAt(r,n[Number(a)])),m.setMatrixAt(r,e)}}return{actor:g,seconds:c,mesh:m}}var X=e((()=>{E(),J(),oe()}));function ce(e,t){let n=P();if(!n)return;let r=[];function i(e,t,n=new f){let i={name:e,matrix:t,tint:n,stride:0};return r.push(i),i}let a,o,s=new k,c=new k;function l(i,l){if(r.length){if(!a){let i=new Set(r.map(e=>e.name)),s=n.roles.filter(e=>i.has(e.name));a=se(e,n,t?s.map(t):s,r.length),o=r.map(e=>a.actor(e.name,e.tint))}a.seconds.value=i,l&&(e.updateWorldMatrix(!0,!1),s.copy(l.position),e.worldToLocal(s));for(let e=0;e<r.length;e++){let{matrix:t,stride:n}=r[e],i=l&&c.setFromMatrixPosition(t).distanceToSquared(s)>100;o[e](t,i,n)}}}return{bind:i,update:l}}function le(e){return fe[e]}function ue(e){return new f(e).multiplyScalar(1.6)}function de(e,t){let r=new c(new n(1.24,.81).rotateX(-Math.PI/2),new s({depthWrite:!1,transparent:!0,vertexShader:`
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
        }`}),t.length);r.name=`Contact at the pavement`,r.frustumCulled=!1,e.add(r);let i=new _().makeTranslation(0,.011,0),a=new _;return()=>{for(let e=0;e<t.length;e++)a.multiplyMatrices(t[e].matrixWorld,i),r.setMatrixAt(e,a);r.instanceMatrix.needsUpdate=!0}}var fe,pe=e((()=>{E(),ne(),X(),fe=[9525063,0xd29175,7948342,7882293,0xb4755d,6370855,0xc77d6c,8932917,8802878,0xa46953,8538425,0xc67d61,0xc17b6b,9459525,0xd69684,0xad7164,0xb77463]}));function me(){let e=new T([[.02,-.506],[.39,-.505],[.438,-.498],[.437,-.435],[.405,-.43],[.45,-.413],[.493,-.33],[.47,-.266],[.52,-.19],[.491,-.119],[.521,.12],[.57,.33],[.546,.41],[.551,.43],[.48,.516],[.32,.582],[.008,.621]].map(([e,t])=>new y(e,t)),12),t=e.getAttribute(`position`),n=new S(new Float32Array(t.count*3),3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=Math.atan2(r,a),s=.02*Math.sin(3*o-i*12)+.018*Math.cos(6*o-i*7),c=1+s,l=i<-.43?.59:i<-.41?1.47:i>.42&&i<.5?.64:1.04+3.3*s;n.setXYZ(e,l*1.33,l*1.17,l),t.setXYZ(e,r*c,i+.025*Math.cos(o*2+i*6)+.11*r,a*c)}return e.setAttribute(`color`,n),e.computeVertexNormals(),e}function he(e,t,n,r,i){let a=n.clone().sub(r),o=n.clone().lerp(r,.5),s=me().scale(2*i,a.length(),2*i);s.applyQuaternion(new x().setFromUnitVectors(new k(0,1,0),a.normalize())),e.shape(s,t,o.x,o.y,o.z)}var ge=e((()=>{E()}));function Z(e,t,n,r,i,a,o){let{yaw:s}=M;return{x:M.x+e*Math.cos(s)+t*Math.sin(s),z:M.z-e*Math.sin(s)+t*Math.cos(s),yaw:s-Math.PI/2+n,height:r,coat:i,accent:a,gear:o,queue:!0}}function _e(e){let t=1.985;for(let[n,r]of[[1,5.95],[6.71,12.64]]){let i=(r-n)/3;for(let r=0;r<=3;r++){let a=n+i*r;e.tube(3153952,a,.035,t,.112,.07),e.tube(0xb48648,a,.508,t,.029,.98),e.tube(0xffd996,a,.941,t,.053,.1),e.dot(0xfdb45c,a,1.027,t,.062,.063,.062),r!==3&&(e.box(9183770,a+i*.5,.906,t,i,.082,.035),e.box(0xffb354,a+i*.5,.922,2.005,i,.013,.009))}}e.box(3743786,6.71,1.24,t,.038,.55,.038),e.box(6231825,6.71,1.523,t,1.06,.39,.058)}var ve,ye=e((()=>{ie(),ve=[Z(1.23,1.59,-.76,.96,2639443,0xf8a443,`cap`),Z(2.08,1.5,-.08,1.02,9519416,0xfbc591,`phone`),Z(2.94,1.64,-.45,.9,3763044,0xeeba6f,`pack`),Z(3.8,1.53,-.12,1.05,2571351,5689029,`cap`),Z(4.66,1.6,.3,.98,0xd48b36,8863794,`phone`),Z(5.53,1.51,-.27,.94,7291996,0xe5be91,`cap`),Z(7.4,1.4,.12,1.01,3233140,0xf14d39,`umbrella`),Z(8.38,1.25,-.32,.9,0xbe603f,7066312,`pack`),Z(9.28,1.39,.11,1.04,2503493,0xf1ac58,`phone`),Z(10.25,1.32,-.16,.94,7880787,0xfaa83b,`umbrella`),Z(11.25,1.47,.28,1.03,1860446,0xdef4cd,`cap`),Z(12.17,1.41,-.31,.98,3030371,3653324,`umbrella`)]}));function be(e,t,n,r,i){if(i===`vendor`)return e.set(n,.2,r);let a=Math.hypot(n-t.x,r-t.z),o=(4.18-Se[i])*(1-w.smoothstep(a,.9,2.15));return e.set(n+o*Ce,0,r-o*we)}function Q(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=Se[o],u=xe(e)+t;return{x:$.x+Ce*l+we*u,z:$.z-we*l+Ce*u,yaw:$.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var $,xe,Se,Ce,we,Te,Ee=e((()=>{K(),E(),$={x:16,z:-4.7554,yaw:ae+Math.PI/2},xe=e=>-3.14+5.45*e,Se={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},Ce=Math.cos($.yaw),we=Math.sin($.yaw),Te=[Q(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),Q(0,-.25,.71,.97,3562355,0xcadab8,`browse`),Q(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),Q(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),Q(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),Q(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),Q(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),Q(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),Q(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),Q(1,.07,.28,1.09,8992845,0xffd285,`vendor`),Q(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),Q(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),Q(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),Q(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),Q(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),Q(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),Q(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),Q(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),Q(3,1.99,.25,1,8472672,0xf3aa52,`choose`),Q(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function De(e){let[t,n,r]=e.walk,i=Math.hypot(t,n),a=Math.atan2(t,n),o=i/1.03+1,s=o+3.4,c=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return l=>{let u=(l+r)%(2*s),d=u>=s,f=u%s,p=o-f,m=Math.max(0,Math.min(1,f,p)),h=1.03*(f<1?f*f*.5:p>1?f-.5:o-1-.5*Math.max(0,p)**2),g=d?1-h/i:h/i,_=d?a+Math.PI:a,v=c(_,e.yaw,w.smoothstep(f,o-.36,o+.75)),y=c(v,_+Math.PI,w.smoothstep(f,s-1,s));return{x:e.x+g*t,z:e.z+g*n,yaw:y,pace:m,travel:h}}}function Oe(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i),o=1.58-a;if(o<=0)return;let s=a?r/a:1,c=a?i/a:0,l=(n.x-e.x)*s+(n.z-e.z)*c,u=o*w.clamp(l/Math.max(a,1e-4),0,1);e.x-=s*u,e.z-=c*u,t.x+=s*(o-u),t.z+=c*(o-u)}function ke(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var Ae,je=e((()=>{E(),Ee(),Ae=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.36,height:1,coat:6057347,accent:2642535,gear:`umbrella`,walk:[0,4.36,6.36]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...Te,{x:31.85,z:-11.21,yaw:2.72,height:1.025,coat:1317411,accent:8303557,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Shell`},{x:33.64,z:-10.36,yaw:2.47,height:.957,coat:1844532,accent:0xe8b579,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Split`}]}));function Me(e){let t=0xb46c31,n=2109497,r=new u(.242,.017,5,20).rotateX(Math.PI/2),i=new u(.145,.008,5,20).rotateX(Math.PI/2),a=new m(.146,.073,.114,20),o=new u(.061,.007,4,14).rotateX(Math.PI/2);for(let[s,c]of Pe.entries()){let l=-9.36;e.tube(n,c,.032,l,.266,.063),e.tube(1187111,c,.345,l,.066,.64),e.tube(t,c,.105,l,.08,.1),e.shape(r,t,c,.245,l),e.box(n,c,.237,l,.474,.024,.026),e.box(n,c,.237,l,.026,.024,.474),e.tube(t,c,.623,l,.235,.057),e.tube(9841947,c,.677,l,.233,.069);let u=-10.16;e.box(2106151,c,1.018,u,.51,.012,.395),e.shape(a,s%2?2642011:0xefe1b8,c,1.085,u),e.shape(i,0xba4e27,c,1.143,u),e.tube(0x9e3816,c,1.145,u,.137,.008);for(let t=0;t<4;t++)e.shape(o,0xefad55,c+.046*Math.cos(t*2),1.149+.002*t,u+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,c+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,c+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,c+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function Ne(e,t){let{root:n,body:r,head:i,skin:a,coat:o,accent:s,cloth:c,round:l,box:u}=t;r.position.y=.814;let d=2175299,f=1252646,p=new k(0,1,0),m=new k;function h(e,t,n){e.position.lerpVectors(t,n,.5),m.subVectors(n,t),e.scale.y=m.length()+.009,e.quaternion.setFromUnitVectors(p,m.normalize())}for(let t of[-1,1]){let r=new k(.11*t,.79,0),a=new k(.14*t,.736,.354),o=new k(.121*t,.346,.153);h(c(n,d,0,0,0,.181,1,.18),a,r),h(c(n,d,0,0,0,.136,1,.15),o,a),l(n,f,o.x,.316,.186,.15,.149,.285),u(n,f,o.x,.257,.186,.15,.035,.28),e%3==1&&(l(i,f,t*.143,.023,.022,.069,.153,.14),l(i,s,t*.171,.023,.022,.024,.109,.092))}e%3==1?(u(r,s,0,.35,-.159,.285,.034,.045),u(r,s,0,.293,-.163,.195,.019,.035)):(l(r,o,0,.408,-.15,.402,.216,.195),u(r,s,0,.382,-.245,.147,.029,.012)),u(r,f,0,.178,-.172,.014,.254,.014);let g=[-1,1].map(e=>({side:e,upper:c(n,o,0,0,0,.153,1,.16),sleeve:c(n,o,0,0,0,.13,1,.137),hand:l(n,a,0,0,0,.107,.103,.13)})),_=[-1,1].map(()=>c(n,0xffcd83,0,0,0,.013,1,.013)),v=[-1,1].map(()=>c(n,0xffbc49,0,0,0,.009,1,.009)),y=new k,b=new k,x=new k,S=new k,C=w.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,a=C(n,.5,1.98)-C(n,2.54,3.8),o=C(n,4.1,5.1)-C(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);r.rotation.x=.275+.225*a-.18*o+.015*c,i.rotation.x=.19-.09*a-.29*o+.032*c,i.rotation.y=s*o*.98+.086*c,r.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:i}of g){y.set(e*.215,.45,0).applyMatrix4(r.matrix);let o=e===1?a:0;b.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),i.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),h(t,b,y),h(n,i.position,b)}let l=g[1].hand.position,u=C(n,.52,1.43)-C(n,1.6,2.11);for(let[e,t]of _.entries()){let n=e*2-1;x.set(.013+n*.008,1.153+.102*a,.796-.283*a),S.copy(l).sub(x).multiplyScalar(1.43).add(x),S.x+=n*.023,h(t,x,S),S.set(x.x+n*.009,x.y-.168*u,x.z+.057*u),h(v[e],x,S),v[e].scale.x=v[e].scale.z=Math.max(1e-4,.009*u)}}}var Pe,Fe,Ie,Le,Re=e((()=>{E(),Pe=[-3.44,-2.48,-1.54,1.54,2.48,3.44],Fe=.64,Ie=[0xa44132,3166824,0xd48736,2450792,8732243,3887210],Le=[0xeec061,0xd5e2cb,9649453,0xf0ad59,6927805,0xb14c33]})),ze,Be=e((()=>{ze=`// The scanner axis leans as the courier banks. Both positions are in
// market metres, with the axis anchored at the plane of the street.
uniform vec4 scanners[2];
float scanFalloff(vec3 p) {
  vec2 a = p.xz - (scanners[0].xy + p.y*scanners[0].zw);
  vec2 b = p.xz - (scanners[1].xy + p.y*scanners[1].zw);
  float r = max(.16,1.37-.26*p.y);
  float reach = max(0.,1.-min(dot(a,a),dot(b,b))/(r*r));
  return reach*reach*(1.-smoothstep(3.9,4.4,p.y));
}
`}));function Ve(e){let t=new f(e);return t.r>Ge&&t.g>Ke?t.setRGB(2.46,1.74,1.31):t.setRGB(1.21,2.54,3.31)}function He(){let e=[],t=[],n=[],r=[0,.35,.72,.98,1],i=[0,.035,.5,.965,1];for(let a=0;a<10;a++){let o=e.length/3;for(let s=0;s<r.length;s++){let c=r[s];for(let r=0;r<i.length;r++){let l=i[r],u=(a+l)*Math.PI*2/10,d=Math.abs(2*l-1),f=c*(1-.06*(1-d)*c);e.push(.63*f*Math.cos(u),-.26*c**1.9-.039*d*c,.63*f*Math.sin(u));let p=s===4?2.6:(1.25-c*.44)*(a%2?.83:1)*(d===1?.24:1);if(t.push(p),s&&r){let e=o+s*i.length+r;n.push(e-6,e,e-1,e-6,e-5,e)}}}}let a=t.length;for(let r=0;r<10;r++){let i=r*Math.PI/5;for(let n of[-.815,-.076])e.push(.018*Math.cos(i),n,.018*Math.sin(i)),t.push(-1);let o=a+2*r,s=a+2*((r+1)%10);n.push(o,o+1,s,o+1,s+1,s)}return{positions:e,cloth:t,indices:n}}function Ue(e=!1,t){let n=new A;return n.setAttribute(`position`,new i(Je,3)),n.setAttribute(`cloth`,new i(Ye,1)),n.setIndex(Xe),[n,new s({side:2,transparent:e,depthWrite:!e,forceSinglePass:!0,defines:{CLEAR_CANOPY:e,SCANNERS:!!t},fog:!0,uniforms:{...o.clone(O.fog),...t&&{scanners:t}},vertexShader:(t?ze:``)+`
      #include <fog_pars_vertex>
      attribute float cloth;
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      #ifdef SCANNERS
        varying vec3 glint;
      #endif
      ${qe}
      void main(){
        bulb=lightColor();
        local=position;
        panel=cloth;
        tint=instanceColor;
        #ifdef SCANNERS
          // A wet canopy follows the tilt of the handle. Catch the street
          // lamps along the curved top and the passing scanner on each rib.
          mat4 frame=modelMatrix*instanceMatrix;
          vec3 p=(frame*vec4(position,1.)).xyz;
          vec3 n=normalize(mat3(frame)*vec3(1.3*position.x,1.,1.3*position.z));
          vec3 ray=reflect(normalize(p-cameraPosition),n);
          float edge=pow(max(0.,dot(ray,vec3(.18,.56,-.807))),10.);
          float sky=smoothstep(.25,.97,ray.y);
          glint=vec3(.31,.123,.045)*edge+vec3(.052,.106,.17)*sky;
          glint+=vec3(.12,.49,.69)*scanFalloff(p);
        #endif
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
      #ifdef SCANNERS
        varying vec3 glint;
      #endif
      void main(){
        vec3 color;
        if(panel<0.) {
          color=.73+.58*bulb;
        } else {
          float radius=length(local.xz);
          float spill=1./(1.+76.*radius*radius);
          float lining=gl_FrontFacing ? .83 : .44;
          color=tint*panel*lining;
          #ifdef SCANNERS
            color+=glint*min(1.,panel)*(.16+.84*float(gl_FrontFacing));
          #endif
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
    `})]}function We(){let e=new s({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${qe}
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
    `});return[new n(.38,1.09),e]}var Ge,Ke,qe,Je,Ye,Xe,Ze=e((()=>{E(),Be(),Ge=.52,Ke=.21,qe=`
  vec3 lightColor() {
    return instanceColor.r>${Ge} && instanceColor.g>${Ke}
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`,{positions:Je,cloth:Ye,indices:Xe}=He()}));function Qe(e,n,i,o){let s=new r,u=new r;u.name=`shoppers`,e.add(u);let d=ce(u),p=ee(i?Math.abs(Math.floor(i[0]?.x??0)):0),y=new Set,x=0,S=0,C=[],T=[];function E(e,t,n,r){let i=new h;return i.position.set(t,n,r),e.add(i),i}let O=new D,A=new k(1.45,4,1.45),ne=[],j=new a,M=new _,N=!1,ie=0,P=[],F=new v;function I(e,n=F){let r=[],i=[],a,o=0;return P.push(s=>{if(r.length){a||(a=new c(e,n,r.length),a.instanceMatrix.setUsage(t),a.frustumCulled=!1,i.forEach((e,t)=>a.setColorAt(t,e)),u.add(a)),a.count=s?r.length:o;for(let e=0;e<a.count;e++)a.setMatrixAt(e,r[e].matrixWorld);a.instanceMatrix.needsUpdate=!0}}),(e,t,n,a,s,c,l,u)=>{let d=E(e,n,a,s);return d.scale.set(c,l,u),r.push(d),N||o++,i.push(new f(t)),d}}let L=I(new m(.424,.5,1,10)),R=I(me(),new b({vertexColors:!0,specular:4346720,shininess:26})),z=I(new l(.5,8,6)),B=I(new g),V=I(...Ue(!1,o)),ae=i?V:I(...Ue(!0)),W=I(...We()),G=1054497,K=2503489,q=0,J=[];function Y(e,t,r,a,o,c,l,u=0,m,h){let g=m?.walk?De(m):void 0,_=m?.gear===`phone`,v=m?.activity,b=E(s,e,0,t);b.scale.setScalar(a),h===void 0&&C.push(b),N&&ne.push(b),m?.alleyCoat&&T.push(b.position);let D=E(b,0,.85,0),O=E(D,0,.677,.038),k=N?ie++:J.length,A=k*2.24,ee=k%2==1,j=[0xb97b58,0xeca580,8935484][k%3],M;if(d){let a=p(e,t,m?.queue?y:void 0),s=J.length;m?.alleyCoat||(o=re[(s*3+Math.abs(Math.floor(t)))%re.length]);let c=ue(o),u=m&&!g&&!v&&!l&&!_&&h===void 0;if(j=le(a),O.position.set(0,.732,.046),d.bind(`Guest`+a,O.matrixWorld,l&&!i?Ve(l):void 0),u){let i=m.gear===`pack`?[4,5][x++%2]:[0,3,7,6,1,2][S++%6];d.bind(`Customer `+i,b.matrixWorld,c),J.push((i,a,o)=>{!m.queue&&Number.isFinite(q)?ke(b.position,o,e,t,q):b.position.set(e,0,t);let s=Math.sin(.68*i+A),c=a-.08*Math.cos(A),l=m.watch?w.smoothstep(c,.14,.91)*(1-w.smoothstep(c,2.43,3.81)):0,u=Math.atan2(n.x-b.position.x,n.z-b.position.z)-r,d=Math.atan2(Math.sin(u),Math.cos(u))*l,f=4*w.clamp(c-1,0,1)*w.clamp(2-c,0,1);b.rotation.y=r+.42*d,O.rotation.y=.58*d+.25*s*(1-l),O.rotation.x=.046+.065*Math.sin(i*1.62+A)-.33*f*l,O.rotation.z=.046*s,O.position.y=.732+.004*Math.sin(i*1.6+A)});return}let f=E(D,0,-.85,0),C=h===void 0?v===`vendor`?`Oilskin`:m?.alleyCoat??te(s,m?.gear===`pack`):`Bomber`;M=d.bind(C,f.matrixWorld,c)}else{L(D,o,0,.225,0,.465,.54,.36);let e=ee&&h===void 0;if(L(D,o,0,e?-.025:.042,0,.528,e?.39:.235,.395),z(D,o,0,.46,0,.52,.215,.32),B(D,1384235,0,.16,.172,.025,.6,.022),L(D,c,0,.543,.018,.329,.099,.32),B(D,c,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(m||h!==void 0)&&!l){let e=[3086617,5977384,2104866,0x9b7553][k%4];z(O,e,0,.015,-.004,.28,.341,.291),ee&&z(O,e,0,-.049,-.147,.177,.244,.184),z(O,c,0,.121,.022,.305,.17,.32),m?.gear===`cap`||h===0||h===4?B(O,c,0,.086,.173,.255,.023,.208):L(O,c,0,.085,.021,.314,.067,.341)}else z(O,o,0,.026,-.024,.321,.379,.367);z(O,1054755,0,.016,.09,.26,.292,.216),z(O,j,0,.007,.123,.186,.22,.173),z(O,j,0,-.006,.21,.043,.045,.04),l&&z(O,o,0,.105,.109,.271,.114,.293);for(let e of[-1,1])z(O,2103592,e*.043,.015,.202,.025,.015,.014),B(D,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24}if(h!==void 0){J.push(Ne(h,{root:b,body:D,head:O,skin:j,coat:o,accent:c,cloth:L,round:z,box:B}));return}let P=E(D,-.22,.457,.01);if(R(P,o,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,R(P,o,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,z(P,G,-.064,-.558,.121,.09,.148,.107),z(P,G,-.036,-.548,.168,.046,.073,.059),v===`vendor`)B(D,0xeee1be,0,.17,.189,.35,.53,.046),B(D,c,0,.315,.218,.23,.083,.021);else if(m?.gear===`pack`||!d&&m&&m.gear!==`cap`){for(let e of[-1,1])B(D,G,.143*e,.398,-.014,.043,.204,.308).rotation.z=e*.12,B(D,G,.159*e,.248,.107,.046,.133,.077).rotation.x=.24,B(D,0x997955,.154*e,.305,.149,.051,.024,.014);B(D,G,0,.215,-.205,.357,.419,.178),z(D,o,0,.325,-.236,.373,.292,.216),B(D,c,0,.134,-.302,.307,.19,.09),B(D,G,0,.18,-.35,.289,.017,.009),B(D,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else if(!d||v===`flowers`||k%3==0&&!_){if(d){let e=E(P,.253,-1.305,.055);d.bind(`Canvas bag`,e.matrixWorld,new f(ee?0xedc69f:9480890))}else{for(let e of[-.087,.087])B(P,c,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;B(P,ee?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),B(P,c,-.151,-.856,.124,.009,.044,.268)}if(v===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;B(P,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,z(P,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let F=E(D,.154,.297,.285),I=E(D,.218,.456,0),H;if(l){if(R(D,o,.247,.3,.025,.151,.33,.155).rotation.z=.14,R(D,o,.218,.224,.163,.125,.306,.135).rotation.set(.99,0,.35),z(D,2238767,.154,.297,.285,.093,.124,.095),d){for(let e=0;e<4;e++)z(F,3159610,.009,.03-.021*e,.038,.057,.026,.033);z(F,4405298,-.037,.004,.012,.032,.067,.033).rotation.x=.45}z(F,5724243,-.03,.03,.02,.051,.053,.085).rotation.x=-.4,L(F,G,0,-.017,0,.049,.238,.049),L(F,8032668,0,.091,0,.061,.023,.061),L(F,6190211,0,.868,0,.057,.088,.057),(m?.alleyCoat?ae:V)(F,l,0,.91,0,1,1,1),W(F,l,0,.4645,0,1,1,1),z(F,3691880,0,.932,0,.056,.06,.056)}else if(R(I,o,.026,-.143,0,.146,.319,.155),H=E(I,.026,-.283,0),H.rotation.x=_?-1.03:-.42,R(H,o,0,-.134,0,.127,.291,.133),z(H,_?j:G,0,-.292,0,.094,.14,.104),z(H,_?j:G,-.032,-.282,.046,.047,.075,.051),_){let e=E(H,-.028,-.295,.06);e.rotation.x=2.35,B(e,1054755,0,0,0,.121,.216,.025),B(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),B(e,2713223,0,.033,-.021,.099,.105,.006),z(e,2242387,.031,.072,.014,.035,.035,.016)}let U=[-1,1].map(e=>{let t=E(D,e*.105,0,0);L(t,K,0,-.192,0,.158,.427,.173);let n=E(t,0,-.394,0);L(n,K,0,-.168,0,.128,.353,.135),L(n,G,0,-.3,0,.147,.207,.15);let r=E(n,0,-.358,0);return z(r,G,0,-.026,.05,.147,.142,.288),B(r,1647917,0,-.079,.053,.144,.035,.248),{side:e,hip:t,knee:n,foot:r}});J.push((i,o,s)=>{let c=g?.(i),l=i*.4+A,d=u*Math.sin(l),f=c?.pace??(u?Math.cos(l):0),p=Math.abs(f),h=2*Math.PI*(c?.travel??d)/(1.25*a)+A,y=Math.sin(h)*f;M&&(M.stride=y);let x=Math.sin(i*1.58+A),S=c?.x??e,C=c?.z??t+d;if(b.rotation.y=c?.yaw??(u?Math.PI*(1-w.smoothstep(f,-.34,.34)):r),m?.queue?b.position.set(e,0,t):v?be(b.position,s,e,t,v):m&&Number.isFinite(q)?ke(b.position,s,S,C,q):b.position.set(S,0,C),D.position.y=.85-.047*y**2+x*.004,D.rotation.z=.023*y,D.rotation.y=.07*y,O.rotation.y=.22*Math.sin(i*.82+A),O.rotation.x=.065+.048*x,I.rotation.x=.31*y-.06,v&&H){let e=Math.sin(i*(.89+k%5*.087)+A),t=w.smoothstep(e,-.12,.94),n=v===`choose`;D.rotation.y=.14*e,O.rotation.x=n?.27+t*.18:.08+.09*Math.sin(i*2.4+A),I.rotation.x=n?-.16-.64*t:-.25-.35*t,H.rotation.x=n?-.78:-.85-t*1.04}if(m?.queue){let e=w.smoothstep(Math.sin(.72*i+A),-.05,.94);D.rotation.y=.12*x,O.rotation.y-=.3*e,_&&H&&(O.rotation.x+=.37*e,I.rotation.x=-.26-.37*e,H.rotation.x=-1.02-.62*e)}if(m?.watch){let e=o-.085*Math.sin(A),t=w.smoothstep(e,.14,.91)*(1-w.smoothstep(e,2.43,3.81)),i=w.clamp(e-1,0,1),a=Math.atan2(n.x-b.position.x,n.z-b.position.z)-r,s=Math.atan2(Math.sin(a),Math.cos(a)),c=4*i*(1-i);D.rotation.y+=t*s*.48,O.rotation.y=w.lerp(O.rotation.y,s*.52,t),O.rotation.x-=c*.29,D.rotation.x=.03*x-.07*c,_&&(I.rotation.x=-.66-t*(.87+.24*c)-.05*x)}F.rotation.z=.07+.033*x,F.rotation.x=.06+.02*y,P.rotation.x=-.28*y+.065*Math.cos(l);for(let{side:e,hip:t,knee:n,foot:r}of U){let i=Math.max(0,Math.cos(h)*e)*p;t.rotation.x=-e*(.095*(1-p)+y*.358)-i*.34,n.rotation.x=.098+i*.66,r.rotation.x=-t.rotation.x-n.rotation.x+.22*i}})}function oe(){Y(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),Y(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),Y(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),Y(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),Y(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),Y(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),Y(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),Y(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),Y(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36);for(let e of ve.slice(0,2))Y(e.x,e.z,e.yaw,e.height,e.coat,e.accent,0,0,e);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;Y(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}ie=J.length;for(let e of[{x:-3.05,z:-2.56,yaw:.41,coat:8664873,accent:0xe8ad56,height:.99,gear:`cap`},{x:-3.36,z:-3.68,yaw:.36,coat:2909292,accent:0xb55c40,height:1.06,gear:`pack`},{x:3.04,z:-2.34,yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`}]){let t={...e,x:H+e.x,z:U+e.z};Y(t.x,t.z,t.yaw,e.height,e.coat,e.accent,0,0,t)}Pe.forEach((e,t)=>Y(H-e,U-Fe,0,1,Ie[t],Le[t],0,0,void 0,t))}i||oe(),N=!i;for(let e of i??[...Ae,...ve.slice(2)]){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;Y(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let se=de(u,C),X=-1,fe=new k;function pe(e,t,n,r=n){let i=n?.position??new k(0,1.62,12);n&&j.setFromProjectionMatrix(M.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let a=Math.hypot(i.x-fe.x,i.z-fe.z);q=X<0||e<X||a>1?1/0:Math.max(1.75*(e-X),a),fe.copy(i),X=e;for(let n of J)n(e,t,i);T.length===2&&q&&Oe(T[0],T[1],i),O.makeEmpty();for(let e of ne)O.expandByPoint(e.position);let o=!n||!ne.length||j.intersectsBox(O.expandByVector(A));s.updateMatrixWorld(),d?.update(e,r),se();for(let e of P)e(o)}return pe(0,0),pe}var $e=e((()=>{pe(),F(),ge(),ye(),je(),Re(),K(),E(),Ze(),Ee()}));export{B as A,X as C,K as D,W as E,H as O,se as S,z as T,me as _,Be as a,pe as b,Re as c,Ee as d,xe as f,ge as g,he as h,We as i,U as k,Pe as l,_e as m,$e as n,ze as o,ye as p,Ze as r,Me as s,Qe as t,$ as u,ue as v,ae as w,ce as x,le as y};