import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{$t as t,D as n,Et as r,F as i,Gt as a,M as o,P as s,Qt as c,V as l,Xt as u,_ as d,a as f,b as p,bt as m,c as h,ct as g,dt as _,ft as v,jt as y,l as b,nn as x,ot as S,q as C,r as w,rn as T,s as E,t as D,tn as O,u as k,zt as A}from"./three-C7MuTKpE.js";import{c as j,f as ee,i as te,l as ne,m as M,n as N,p as P,r as re,s as F,u as I}from"./journey-BPx-VvZV.js";import{Ot as L,kt as R}from"./stock-Cx262_vu.js";import{i as z,s as B}from"./lower-route-pz_OEsgL.js";function V(e,t,n){let[r,i]=M.pig,a=e=>e>r-1.32&&e<r+1.2;a(t)&&(e=>e>i-.99&&e<i+1.08)(n)&&(a(e.x)?n=e.z<i?i-.99:i+1.08:t=e.x<r?r-1.32:r+1.2),e.x=t,e.z=n}function ie(e,t,n){if(B(e,t,n))return;t=Math.max(-2.95,Math.min(U+4.75,t));let r=e=>4.55-oe*e;if(t>14&&n>r(t)&&(e.x<=14?t=14:t<=G&&(n=r(t))),t>G){let r=Math.max(3.25,4.53-(t-G)*.65),i=K+r,a=2.62,o=e.z>K+3.25&&e.x>G+2;if(n>i&&(o||Math.abs(t-U)<=a)){n=Math.min(W-.5,n);let r=Math.min(a,Math.max(.86,.86+(W-1.55-n)*.82));e.x=Math.max(U-r,Math.min(U+r,t)),e.z=n;return}e.x=t,e.z=Math.min(i,Math.max(K-Math.min(3.14,r),n));return}t>3.8&&n<-5.78&&e.x<=3.8&&e.z<-5.78&&(t=3.8);let i=t<=3.8?-6.05:Math.min(-5.78,-3.18-oe*t);V(e,t,Math.max(i,Math.min(16,n)))}function ae(e,t){return e<-5?Math.max(0,Math.min(1,(-t-4.7)*1.5,(e+9)*1.6)):Math.max(0,Math.min(1,(-t-6)/1.2,(5-e)/.8),Math.min(1,(t-W+5.87)/1.2,(5-Math.abs(e-U))/.9))}var oe,H,U,W,G,K,q=e((()=>{z(),P(),oe=M.pikePlaceSlope,H=Math.atan(oe),[U,W]=M.ramen,[G,K]=M.postAlley})),J,se=e((()=>{J=`#include <batching_pars_vertex>
#include <fog_pars_vertex>
attribute vec4 surface;
attribute vec4 detail;
uniform float seconds;
uniform bool marketCrew;
uniform mat4 stem;
varying vec3 dye;
varying vec3 norm;
varying vec3 venue,sight;
varying float stemLight;
#ifdef STREET_CAST
  varying vec4 tube;
#endif
varying vec3 fibre;
varying vec2 uvFace;
flat varying float finish;

void main(){
  #include <batching_vertex>
  float id=getIndirectIndex(gl_DrawID);
  vec4 paint=getBatchingColor(id);
  #ifdef STREET_CAST
    tube=vec4(0.);
    if(paint.a>1.) {
      tube=paint;
      paint=vec4(1.,1.,1.,0.);
    }
  #endif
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
  if(finish==1.) dye=vec3(1.);
  uvFace=detail.xy;
  // The taxi moves the district and some stalls turn the whole group.
  // Only the market fixtures live in the batch frame. The view and
  // surface normal for reflections must both include the parent pose.
  vec4 at=batchingMatrix*vec4(local,1.);
  #ifdef STREET_CAST
    if(tube.w>1.) {
      // Use the same coordinate system as the cheek, even on a head
      // turn. A horizontal slice sees the nearest part of the line.
      vec3 delta=tube.xyz-at.xyz;
      float halfLength=.37*length(batchingMatrix[1].xyz);
      delta.y-=clamp(delta.y,-halfLength,halfLength);
      tube.xyz=mat3(modelMatrix)*delta;
    }
  #endif
  vec4 pos=modelMatrix*at;
  venue=at.xyz;
  sight=cameraPosition-pos.xyz;
  vec3 localNormal=mat3(batchingMatrix)*axis;
  norm=normalize(mat3(modelMatrix)*localNormal);
  stemLight=0.;
  if(marketCrew && at.z>0.) {
    // Nearest point on the 74 cm luminous segment, including the tip
    // just above the seller's fingers, follows the original grip track.
    vec3 d=stem[3].xyz-at.xyz;
    vec3 dir=normalize(stem[1].xyz);
    d-=dir*clamp(dot(d,dir),-.37,.37);
    float falloff=.109/(.083+dot(d,d));
    stemLight=falloff*max(0.,.14+.86*dot(d,normalize(localNormal))*inversesqrt(.001+dot(d,d)));
  }
  fibre=position;
  vec4 mvPosition=viewMatrix*pos;
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`})),ce,Y=e((()=>{ce=`#include <fog_pars_fragment>
uniform sampler2D portraits,grain;
uniform float seconds;
uniform float shop;
uniform bool marketCrew;
varying vec3 dye;
varying vec3 norm;
varying vec3 venue,sight;
varying float stemLight;
#ifdef STREET_CAST
  varying vec4 tube;
#endif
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

// Small, sharp highlights move with the goods as they leave the ice.
// The same lights read as broad, milky reflections inside crushed ice.
vec3 goods(vec3 n,vec3 v,float fleck,float stain){
  vec3 r=reflect(-v,n);
  float edge=1.-clamp(dot(v,n),0.,1.);
  float top=smoothstep(-.47,.97,n.y);
  float pendant=exp(-abs(r.y-.63)*13.);
  float strip=exp(-abs(r.y-.255)*16.);
  float gap=.38+.62*smoothstep(.25,.73,texture2D(grain,vec2(r.x*.056,.63)).r);
  float glint=gap*pendant+.69*strip;
  vec3 blue=vec3(.29,.69,1.);
  vec3 amber=vec3(1.,.73,.39);
  if(finish==10.) {
    // Keep the troughs between facets blue and shade the edges of the bins.
    float seam=abs(fract(venue.x/1.16)-.5);
    float well=1.-.54*smoothstep(.4,.5,seam);
    vec3 ice=mix(vec3(.012,.052,.076),dye*vec3(.48,.98,1.45),.32+.63*top);
    ice*=.42+.5*stain+.42*fleck;
    ice+=vec3(.51,.8,1.)*(.26*edge+.7*glint)*(.16+.84*fleck);
    return ice*well;
  }
  float flank=pow(edge,3.);
  float flake=smoothstep(.48,.9,fleck);
  float rust=smoothstep(.024,.32,dye.r-dye.b);
  vec3 foil=mix(vec3(.63,.83,.92),vec3(.86,.51,.32),rust);
  vec3 color=dye*(vec3(.22,.24,.28)+vec3(.59,.53,.39)*top);
  color*=.65+.39*stain+.31*fleck;
  color+=(foil*(.32*flank+.18*flake*top)+glint*(.1*blue+.55*amber))*(.26+.76*fleck);
  // A broad silver reflection travels across the side of the airborne
  // salmon. A narrow stripe follows the scales under the dorsal fin.
  float line=exp(-abs(r.y-.47)*6.3);
  float travel=exp(-abs(r.y-.11)*9.);
  color+=(1.-rust)*vec3(.39,.57,.64)*(line*.51+travel*.22)*(.57+.69*fleck);
  return color;
}

void main(){
  vec3 n=normalize(norm);
  vec3 v=normalize(sight);
  // Coordinates stay on each moving piece, including cuffs and faces.
  // Mipmaps take out the fabric weave as the visitor steps away.
  vec2 uv=fibre.xy+fibre.z*vec2(.41,.83);
  vec2 crossGrain=fibre.zy+fibre.x*vec2(-.36,-.5);
  float fleck=texture2D(grain,uv*1.68).r;
  float stain=texture2D(grain,crossGrain*.134).r;
  bool skin=finish==1.;
  bool textile=finish==0.||finish==9.||finish==12.;
  float sheen=finish==12.?uvFace.x:1.;
  vec3 cloth=dye;
  float wet=.082;
  if(skin) {
    cloth=texture2D(portraits,uvFace).rgb*dye;
    wet=.073;
  }
  if(finish==2.){cloth=eye();wet=.22;}
  if(finish==3.||finish==4.)wet=.023;
  if(finish==5.||finish==9.)wet=.32;
  if(finish==11.)wet=.13;
  wet*=mix(.24,1.,sheen);

  float fold=.5;
  if(textile){
    // Two oblique samples keep beads round along a turned shoulder.
    fleck=mix(fleck,texture2D(grain,crossGrain*1.43).r,.48);
    fold=texture2D(grain,uv*vec2(.097,.43)+stain*.012).r;
    cloth*=.69+.23*fleck+.25*stain+.13*fold;
    wet*=.17+.59*stain+.64*fold;
    n=normalize(n+vec3((fleck-.5)*.046,(fold-.5)*.113,(stain-.5)*.072));
  }
  bool hall=marketCrew&&venue.z<-7.;
  vec3 key=hall ? normalize(vec3(-.29*venue.x,.93,.89)) : normalize(vec3(.36,.78,.53));
  vec3 rim=normalize(vec3(-.74,.59,-.53));
  vec3 cold=vec3(.28,.62,.975);
  float wrap=skin?.32:.16;
  float light=max(0.,(dot(n,key)+wrap)/(1.+wrap));
  float side=max(0.,dot(n,rim));
  vec3 warm=vec3(1.,.695,.415);
  vec3 fill=mix(vec3(.118,.098,.114),vec3(.279,.421,.554),.5+.5*n.y);
  vec3 direct=warm*light*(1.04+shop*.29);
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 frost=cold*side*(.77+.85*edge);
  vec3 color=cloth*(fill+direct+frost);
  vec3 h=normalize(key+v);
  float spec=pow(max(dot(n,h),0.),skin?29.:mix(16.,59.,sheen));
  color+=wet*(warm*spec*.73+cold*edge*(.14+.4*side));

  if(textile) {
    // Rain beads on a waxed surface catch a narrow line of window
    // light. Matte sleeves pick up a broader, softer glancing reflection.
    vec3 r=reflect(-v,n);
    float slick=finish==9.?.72:finish==12.?sheen:.17;
    float window=pow(max(0.,dot(r,normalize(vec3(-.86,.25,.41)))),16.);
    float sky=pow(max(0.,dot(r,normalize(vec3(.61,.56,-.55)))),12.);
    float worn=.26+.44*stain+.64*fold;
    float beads=smoothstep(.68,.88,fleck)*smoothstep(.46,.8,stain);
    float shoulder=smoothstep(-.06,.89,n.y);
    color*=finish==12.?mix(1.24,.85,sheen):1.;
    color+=(.165*warm*window+.195*cold*sky+.03*cold*side)*worn*slick;
    color+=cold*shoulder*(.025+.027*fold+.25*beads)*(.16+.84*slick);
    color+=warm*beads*spec*.38*slick;
    if(hall){
      // Brine darkens the rubber bib from the bottom up. Keep the
      // orange fabric below the glare on the steel edge and the gloves.
      float bib=smoothstep(.075,.27,cloth.r-cloth.g);
      float damp=1.-smoothstep(.34,.91,venue.y+.12*(stain-.5));
      color*=1.-bib*(.33+.32*damp+.21*(1.-fold));
      color+=cold*(.038*window+.023*side)*slick;
      color*=.41+.59*smoothstep(.018,.26,venue.y);
    }
  }
  if(skin) {
    // Warm reflected light under the brow, cool skylight on the planes
    // facing away from the stand and a soft, warm edge at the ear.
    float cheek=smoothstep(-.29,.06,fibre.y);
    float scatter=(1.-light)*max(0.,dot(v,n));
    color+=cloth*vec3(.27,.128,.09)*(.92-.45*n.y+.61*scatter);
    color*=cheek*.31+.69;
    color*=.94+.12*fleck;
    color+=vec3(.041,.028,.014)*side*edge;
    if(hall){
      float bounce=max(0.,dot(n,normalize(vec3(-sign(venue.x),-.44,.34))));
      color+=cloth*(.57*warm*light+.53*cold*bounce)+.068*warm*spec;
    }
  }
  if(finish==3.){
    float strands=texture2D(grain,uv*vec2(1.86,.23)).r;
    color+=cold*(.027*edge+.021*side)*(.12+strands);
  }
  #ifdef STREET_CAST
    // An awning or umbrella cuts the overhead key. Retain the softer
    // blue window from across the street on hair and shoulder edges.
    float wetRim=smoothstep(.3,.96,side)*(.09+.91*edge);
    if(finish>=1.&&finish<=4.) {
      bool shade=tube.w>1.;
      color*=shade?vec3(.143,.238,.323):vec3(.53,.731,.81);
      if(shade){
        // A narrow catchlight moves with the grip. The broader source
        // reaches the near cheek and falls away across the nose.
        float r2=dot(tube.xyz,tube.xyz);
        vec3 dir=tube.xyz*inversesqrt(max(.0001,r2));
        float wrapLamp=max(0.,.26+.74*dot(n,dir));
        float catchLight=pow(max(0.,dot(n,normalize(dir+v))),49.);
        vec3 lamp=tube.w<2.5?vec3(.68,.72,.64):vec3(.76,1.08,1.37);
        float skinGlow=smoothstep(.37,.91,cloth.r);
        color+=lamp*(.079/(.107+r2))*(cloth*wrapLamp*(1.-.23*skinGlow)+(finish==2.?.38:.087)*catchLight);
      }
      color+=cold*wetRim*(shade?.067:.116);
      if(finish==3.)color*=.57+.31*stain;
    }
    if(textile){
      color+=cold*(.019*side+.079*wetRim)*smoothstep(.33,1.35,venue.y)*(.34+.72*stain);
    }
  #endif
  if(marketCrew && !hall){
    if(skin)color*=vec3(.47,.62,.76);
    if(finish==11.)color*=.64;
    color+=stemLight*(vec3(1.,.58,.23)*cloth+vec3(.091,.058,.021)*(.3+edge));
  }
  if(finish==13.)color=2.95*dye+vec3(.018,.006,.001);
  if(finish==7.)color=vec3(1.,.75,.27);
  if(finish==8.)color=mix(vec3(.14,.38,.48),vec3(.025,.095,.16),abs(n.y));
  if(finish==6.||finish==10.)color=goods(n,v,fleck,stain);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`}));function X(e,n,r,i,a){let o=n.atlas.clone(),s=new c(0),l=new c(new g),u=new A({vertexShader:J,fragmentShader:ce,defines:{STREET_CAST:a===`street`},uniforms:{...t.clone(D.fog),seconds:s,stem:l,grain:{value:L()},portraits:{value:o},marketCrew:{value:a===`market`},shop:{value:+(a===`market`||a===`pier`)}},side:2,fog:!0}),p=r.flatMap(e=>e.shapes),m=new f(i,p.reduce((e,t)=>e+t.getAttribute(`position`).count,0),p.reduce((e,t)=>e+t.index.count,0),u);m.name=a===`market`?`Flower seller and fish exchange`:`Raincoats and portraits`,m.frustumCulled=!1,m.sortObjects=!1;let h=new Map(r.map(e=>[e.name,e.shapes.map(e=>m.addGeometry(e))]));e.add(m);function _(e,t=new d(1,1,1),n){let r=h.get(e),i=m.addInstance(r[0]),a=new T(t.r,t.g,t.b,0);m.setColorAt(i,a);let o=!1;return(e,s=!1,c=0)=>{n?(a.set(0,.4645,0,1).applyMatrix4(n),a.w=t.r>t.b?2:3,m.setColorAt(i,a)):a.w!==c&&(a.w=c,m.setColorAt(i,a)),o!==s&&r.length>1&&(o=s,m.setGeometryIdAt(i,r[Number(o)])),m.setMatrixAt(i,e)}}return{actor:_,seconds:s,stem:l,mesh:m}}var le=e((()=>{w(),R(),se(),Y()}));function ue(e,t,n){let r=F();if(!r)return;let i=[];function a(e,t,n=new d,r){let a={name:e,matrix:t,tint:n,stride:0,handle:r};return i.push(a),a}let o,s,c=new x,l=new x;function u(a,u){if(i.length){if(!o){let a=new Set(i.map(e=>e.name)),c=r.roles.filter(e=>a.has(e.name));o=X(e,r,t?c.map(t):c,i.length,n),s=i.map(e=>o.actor(e.name,e.tint,e.handle))}o.seconds.value=a,u&&(e.updateWorldMatrix(!0,!1),c.copy(u.position),e.worldToLocal(c));for(let e=0;e<i.length;e++){let{matrix:t,stride:n}=i[e],r=u&&l.setFromMatrixPosition(t).distanceToSquared(c)>100;s[e](t,r,n)}}}return{bind:a,update:u}}function de(e){return me[e]}function fe(e){return new d(e).multiplyScalar(1.6)}function pe(e,t){let n=new l(new r(1.24,.81).rotateX(-Math.PI/2),new A({depthWrite:!1,transparent:!0,vertexShader:`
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
        }`}),t.length);n.name=`Contact at the pavement`,n.frustumCulled=!1,e.add(n);let i=new g().makeTranslation(0,.011,0),a=new g;return()=>{for(let e=0;e<t.length;e++)a.multiplyMatrices(t[e].matrixWorld,i),n.setMatrixAt(e,a);n.instanceMatrix.needsUpdate=!0}}var me,he=e((()=>{w(),te(),le(),me=[9525063,0xd29175,7948342,7882293,0xb4755d,6370855,0xc77d6c,8932917,8802878,0xa46953,8538425,0xc67d61,0xc17b6b,9459525,0xd69684,0xad7164,0xb77463]}));function ge(){let e=new C([[.02,-.506],[.39,-.505],[.438,-.498],[.437,-.435],[.405,-.43],[.45,-.413],[.493,-.33],[.47,-.266],[.52,-.19],[.491,-.119],[.521,.12],[.57,.33],[.546,.41],[.551,.43],[.48,.516],[.32,.582],[.008,.621]].map(([e,t])=>new O(e,t)),12),t=e.getAttribute(`position`),n=new b(new Float32Array(t.count*3),3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=Math.atan2(r,a),s=.02*Math.sin(3*o-i*12)+.018*Math.cos(6*o-i*7),c=1+s,l=i<-.43?.59:i<-.41?1.47:i>.42&&i<.5?.64:1.04+3.3*s;n.setXYZ(e,l*1.33,l*1.17,l),t.setXYZ(e,r*c,i+.025*Math.cos(o*2+i*6)+.11*r,a*c)}return e.setAttribute(`color`,n),e.computeVertexNormals(),e}function _e(e,t,n,r,i){let a=n.clone().sub(r),o=n.clone().lerp(r,.5),s=ge().scale(2*i,a.length(),2*i);s.applyQuaternion(new y().setFromUnitVectors(new x(0,1,0),a.normalize())),e.shape(s,t,o.x,o.y,o.z)}var ve=e((()=>{w()}));function Z(e,t,n,r,i,a,o){let{yaw:s}=N;return{x:N.x+e*Math.cos(s)+t*Math.sin(s),z:N.z-e*Math.sin(s)+t*Math.cos(s),yaw:s-Math.PI/2+n,height:r,coat:i,accent:a,gear:o,queue:!0}}function ye(e){let t=1.985;for(let[n,r]of[[1,5.95],[6.71,12.64]]){let i=(r-n)/3;for(let r=0;r<=3;r++){let a=n+i*r;e.tube(3153952,a,.035,t,.112,.07),e.tube(0xb48648,a,.508,t,.029,.98),e.tube(0xffd996,a,.941,t,.053,.1),e.dot(0xfdb45c,a,1.027,t,.062,.063,.062),r!==3&&(e.box(9183770,a+i*.5,.906,t,i,.082,.035),e.box(0xffb354,a+i*.5,.922,2.005,i,.013,.009))}}e.box(3743786,6.71,1.24,t,.038,.55,.038),e.box(6231825,6.71,1.523,t,1.06,.39,.058)}var be,xe=e((()=>{re(),be=[Z(1.23,1.59,-.76,.96,2639443,0xf8a443,`cap`),Z(2.08,1.5,-.08,1.02,9519416,0xfbc591,`phone`),Z(2.94,1.64,-.45,.9,3763044,0xeeba6f,`pack`),Z(3.8,1.53,-.12,1.05,2571351,5689029,`cap`),Z(4.66,1.6,.3,.98,0xd48b36,8863794,`phone`),Z(5.53,1.51,-.27,.94,7291996,0xe5be91,`cap`),Z(7.4,1.4,.12,1.01,3233140,0xf14d39,`umbrella`),Z(8.38,1.25,-.32,.9,0xbe603f,7066312,`pack`),Z(9.28,1.39,.11,1.04,2503493,0xf1ac58,`phone`),Z(10.25,1.32,-.16,.94,7880787,0xfaa83b,`umbrella`),Z(11.25,1.47,.28,1.03,1860446,0xdef4cd,`cap`),Z(12.17,1.41,-.31,.98,3030371,3653324,`umbrella`)]}));function Se(e,t,n,r,i){if(i===`vendor`)return e.set(n,.2,r);let a=Math.hypot(n-t.x,r-t.z),o=(4.18-we[i])*(1-S.smoothstep(a,.9,2.15));return e.set(n+o*Te,0,r-o*Ee)}function Q(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=we[o],u=Ce(e)+t;return{x:$.x+Te*l+Ee*u,z:$.z-Ee*l+Te*u,yaw:$.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var $,Ce,we,Te,Ee,De,Oe=e((()=>{q(),w(),$={x:16,z:-4.7554,yaw:H+Math.PI/2},Ce=e=>-3.14+5.45*e,we={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},Te=Math.cos($.yaw),Ee=Math.sin($.yaw),De=[Q(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),Q(0,-.25,.71,.97,3562355,0xcadab8,`browse`),Q(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),Q(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),Q(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),Q(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),Q(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),Q(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),Q(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),Q(1,.07,.28,1.09,8992845,0xffd285,`vendor`),Q(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),Q(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),Q(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),Q(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),Q(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),Q(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),Q(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),Q(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),Q(3,1.99,.25,1,8472672,0xf3aa52,`choose`),Q(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function ke(e){let[t,n,r]=e.walk,i=Math.hypot(t,n),a=Math.atan2(t,n),o=i/1.03+1,s=o+3.4,c=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return l=>{let u=(l+r)%(2*s),d=u>=s,f=u%s,p=o-f,m=Math.max(0,Math.min(1,f,p)),h=1.03*(f<1?f*f*.5:p>1?f-.5:o-1-.5*Math.max(0,p)**2),g=d?1-h/i:h/i,_=d?a+Math.PI:a,v=c(_,e.yaw,S.smoothstep(f,o-.36,o+.75)),y=c(v,_+Math.PI,S.smoothstep(f,s-1,s));return{x:e.x+g*t,z:e.z+g*n,yaw:y,pace:m,travel:h}}}function Ae(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i),o=1.58-a;if(o<=0)return;let s=a?r/a:1,c=a?i/a:0,l=(n.x-e.x)*s+(n.z-e.z)*c,u=o*S.clamp(l/Math.max(a,1e-4),0,1);e.x-=s*u,e.z-=c*u,t.x+=s*(o-u),t.z+=c*(o-u)}function je(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var Me,Ne=e((()=>{w(),Oe(),Me=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.36,height:1,coat:6057347,accent:2642535,gear:`umbrella`,walk:[0,4.36,6.36]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...De,{x:31.85,z:-11.21,yaw:2.72,height:1.025,coat:1317411,accent:8303557,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Shell`},{x:33.64,z:-10.36,yaw:2.47,height:.957,coat:1844532,accent:0xe8b579,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Split`}]}));function Pe(e){let t=0xb46c31,n=2109497,r=new u(.242,.017,5,20).rotateX(Math.PI/2),i=new u(.145,.008,5,20).rotateX(Math.PI/2),a=new p(.146,.073,.114,20),o=new u(.061,.007,4,14).rotateX(Math.PI/2);for(let[s,c]of Ie.entries()){let l=-9.36;e.tube(n,c,.032,l,.266,.063),e.tube(1187111,c,.345,l,.066,.64),e.tube(t,c,.105,l,.08,.1),e.shape(r,t,c,.245,l),e.box(n,c,.237,l,.474,.024,.026),e.box(n,c,.237,l,.026,.024,.474),e.tube(t,c,.623,l,.235,.057),e.tube(9841947,c,.677,l,.233,.069);let u=-10.16;e.box(2106151,c,1.018,u,.51,.012,.395),e.shape(a,s%2?2642011:0xefe1b8,c,1.085,u),e.shape(i,0xba4e27,c,1.143,u),e.tube(0x9e3816,c,1.145,u,.137,.008);for(let t=0;t<4;t++)e.shape(o,0xefad55,c+.046*Math.cos(t*2),1.149+.002*t,u+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,c+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,c+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,c+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function Fe(e,t){let{root:n,body:r,head:i,skin:a,coat:o,accent:s,cloth:c,round:l,box:u}=t;r.position.y=.814;let d=2175299,f=1252646,p=new x(0,1,0),m=new x;function h(e,t,n){e.position.lerpVectors(t,n,.5),m.subVectors(n,t),e.scale.y=m.length()+.009,e.quaternion.setFromUnitVectors(p,m.normalize())}for(let t of[-1,1]){let r=new x(.11*t,.79,0),a=new x(.14*t,.736,.354),o=new x(.121*t,.346,.153);h(c(n,d,0,0,0,.181,1,.18),a,r),h(c(n,d,0,0,0,.136,1,.15),o,a),l(n,f,o.x,.316,.186,.15,.149,.285),u(n,f,o.x,.257,.186,.15,.035,.28),e%3==1&&(l(i,f,t*.143,.023,.022,.069,.153,.14),l(i,s,t*.171,.023,.022,.024,.109,.092))}e%3==1?(u(r,s,0,.35,-.159,.285,.034,.045),u(r,s,0,.293,-.163,.195,.019,.035)):(l(r,o,0,.408,-.15,.402,.216,.195),u(r,s,0,.382,-.245,.147,.029,.012)),u(r,f,0,.178,-.172,.014,.254,.014);let g=[-1,1].map(e=>({side:e,upper:c(n,o,0,0,0,.153,1,.16),sleeve:c(n,o,0,0,0,.13,1,.137),hand:l(n,a,0,0,0,.107,.103,.13)})),_=[-1,1].map(()=>c(n,0xffcd83,0,0,0,.013,1,.013)),v=[-1,1].map(()=>c(n,0xffbc49,0,0,0,.009,1,.009)),y=new x,b=new x,C=new x,w=new x,T=S.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,a=T(n,.5,1.98)-T(n,2.54,3.8),o=T(n,4.1,5.1)-T(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);r.rotation.x=.275+.225*a-.18*o+.015*c,i.rotation.x=.19-.09*a-.29*o+.032*c,i.rotation.y=s*o*.98+.086*c,r.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:i}of g){y.set(e*.215,.45,0).applyMatrix4(r.matrix);let o=e===1?a:0;b.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),i.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),h(t,b,y),h(n,i.position,b)}let l=g[1].hand.position,u=T(n,.52,1.43)-T(n,1.6,2.11);for(let[e,t]of _.entries()){let n=e*2-1;C.set(.013+n*.008,1.153+.102*a,.796-.283*a),w.copy(l).sub(C).multiplyScalar(1.43).add(C),w.x+=n*.023,h(t,C,w),w.set(C.x+n*.009,C.y-.168*u,C.z+.057*u),h(v[e],C,w),v[e].scale.x=v[e].scale.z=Math.max(1e-4,.009*u)}}}var Ie,Le,Re,ze,Be=e((()=>{w(),Ie=[-3.44,-2.48,-1.54,1.54,2.48,3.44],Le=.64,Re=[0xa44132,3166824,0xd48736,2450792,8732243,3887210],ze=[0xeec061,0xd5e2cb,9649453,0xf0ad59,6927805,0xb14c33]})),Ve,He=e((()=>{Ve=`// The scanner axis leans as the courier banks. Both positions are in
// market metres, with the axis anchored at the plane of the street.
uniform vec4 scanners[2];
float scanFalloff(vec3 p) {
  vec2 a = p.xz - (scanners[0].xy + p.y*scanners[0].zw);
  vec2 b = p.xz - (scanners[1].xy + p.y*scanners[1].zw);
  float r = max(.16,1.37-.26*p.y);
  float reach = max(0.,1.-min(dot(a,a),dot(b,b))/(r*r));
  return reach*reach*(1.-smoothstep(3.9,4.4,p.y));
}
`})),Ue,We=e((()=>{Ue=`#include <fog_pars_fragment>
varying vec3 tint,bulb,local;
varying float panel;
#ifdef SCANNERS
  varying vec3 glint;
#endif

#ifdef CLEAR_CANOPY
// Keep the ten clear panels and the lights seen through the vinyl.
vec4 vinyl(){
  float radius=length(local.xz);
  vec3 color=vec3(.81,.82,.78)+.47*bulb;
  if(panel>=0.){
    float spill=1./(1.+76.*radius*radius);
    float lining=gl_FrontFacing ? .83 : .44;
    color=tint*panel*lining;
    #ifdef SCANNERS
      color+=glint*min(1.,panel)*(.16+.84*float(gl_FrontFacing));
    #endif
    color+=bulb*spill*(gl_FrontFacing ? .07 : .86)*min(1.,panel);
    color+=vec3(.025,.062,.075)*smoothstep(1.12,1.69,panel);
  }
  float rim=smoothstep(.49,.63,radius);
  float fold=abs(fract(atan(local.z,local.x)*1.59155+.5)-.5);
  float seam=1.-smoothstep(.005,.026,fold);
  float strip=pow(abs(cos(8.*local.x+1.6*local.z)),18.);
  color+=vec3(.49,.41,.29)*strip+vec3(.25,.48,.67)*seam;
  float opacity=panel<0.?1.:clamp(.16+.24*rim+.46*seam+.21*strip,.15,.9);
  return vec4(color,opacity);
}
#else
uniform sampler2D grain;
varying vec3 sight,axis,across;
varying vec2 seam;

// Integrate the binding across a pixel as the walker steps away.
float thread(float d,float width,float pixel){
  float w=max(.0002,.55*pixel);
  return (1.-smoothstep(width-w,width+w,abs(d)))*min(1.,width/w);
}

vec3 lining(vec3 dye,float rib,float edge){
  float spill=1./(1.+135.*dot(local.xz,local.xz));
  vec3 light=bulb*spill;
  vec3 cloth=dye*.19+vec3(.002,.005,.009)+.29*light;
  #ifdef SCANNERS
    cloth+=.05*glint;
  #endif
  vec3 wire=vec3(.005,.009,.015)+.06*light;
  float pin=thread(seam.y-.50,.016,fwidth(seam.y));
  wire+=pin*(vec3(.047,.066,.082)+.34*light);
  return mix(cloth,wire,rib)*(1.-.52*edge);
}

// Each wet facet rolls the sky, horizontal shop signs and narrow window
// returns through a different angle as the carrier leans or the eye moves.
vec3 reflections(vec3 ray){
  float sky=smoothstep(.26,.97,ray.y);
  float shop=smoothstep(.11,.89,-ray.x+.32*ray.z);
  float neon=exp2(-12.*abs(ray.y-.37+.14*ray.z));
  float ribbon=exp2(-22.*abs(ray.y-.66+.18*ray.z));
  float glass=exp2(-15.*abs(ray.z+.48))*smoothstep(.05,.83,ray.y);
  float sign=pow(max(0.,dot(ray,vec3(.18,.56,-.807))),14.);
  vec3 color=vec3(.037,.083,.146)*sky;
  color+=vec3(.29,.064,.042)*shop*(neon+.67*ribbon);
  color+=vec3(.12,.24,.31)*glass+vec3(.24,.117,.049)*sign;
  return color;
}

vec3 nylon(){
  vec3 view=normalize(sight);
  vec3 n=normalize(axis);
  float facing=abs(dot(n,view));
  if(panel<-.5){
    if(panel<-1.5){
      float shine=pow(facing,6.);
      return vec3(.007,.012,.018)+vec3(.08,.129,.16)*shine+.039*bulb;
    }
    // Opal sleeve around a bright core. Keep the two lamp temperatures
    // legible through the additive haze already attached to the handle.
    vec3 milk=mix(vec3(.83,.9,.93),bulb,.21);
    return milk*(.57+.68*facing);
  }

  // Signed width and radial distance interpolate continuously right to
  // the crown. The two edges of each tapered panel meet at either rib.
  float gap=.198*(seam.y-abs(seam.x));
  float hem=.77*(1.-seam.y);
  float dx=fwidth(gap);
  float dy=fwidth(hem);
  float rib=thread(gap,.0036,dx);
  float edge=thread(hem,.008,dy);
  vec3 dye=(vec3(.003,.004,.009)+tint*vec3(.204,.207,.18))*panel;
  if(!gl_FrontFacing) return lining(dye,rib,edge);

  // Long puckers are pulled out along the seams. Smaller patches of
  // damp and wax resist the water and break up the reflected strips.
  vec2 patchUV=local.xz+vec2(tint.r,tint.b);
  float damp=texture2D(grain,patchUV*.115).r;
  float crease=texture2D(grain,seam*vec2(.118,.032)+panel).r;
  float bead=texture2D(grain,patchUV*1.05).r;
  float detail=1.-smoothstep(.004,.02,dx);
  float pull=exp2(-gap*26.)*detail;
  float ripple=.062*sin(gap*274.+3.*crease)*pull*sign(seam.x);
  float tension=(crease-.5)*(.079+.21*pull)+ripple;
  n=normalize(n+across*tension+vec3(0.,(damp-.5)*.089,0.));
  vec3 ray=reflect(-view,n);
  float grazing=pow(1.-clamp(dot(view,n),0.,1.),3.);
  float gloss=(.22+.55*grazing)*(.38+.71*damp+.44*crease);
  vec3 light=reflections(ray);
  float key=smoothstep(-.36,.93,dot(n,vec3(.43,.61,.66)));
  vec3 color=dye*(.32+.49*key)*(.75+.3*damp+.18*bead);
  color+=light*gloss+vec3(.008,.019,.034)*grazing;
  float footprint=max(fwidth(local.x),fwidth(local.z));
  float drops=smoothstep(.61,.91,bead)*smoothstep(.24,.69,damp)*(1.-smoothstep(.003,.012,footprint));
  color+=drops*(vec3(.019,.042,.06)+.36*light);

  // Rolled tape shades the edge. The loose thread along its inside
  // catches a thin reflection without turning the hem into a lamp.
  color*=1.-.49*rib-.33*edge;
  float welt=thread(gap-.005,.0018,dx)+thread(hem-.009,.0016,dy);
  color+=welt*(vec3(.013,.025,.033)+.37*light);
  #ifdef SCANNERS
    color+=glint*(.57+.28*damp+.51*rib);
  #endif
  return color;
}
#endif

void main(){
  #ifdef CLEAR_CANOPY
    gl_FragColor=vinyl();
  #else
    gl_FragColor=vec4(nylon(),1.);
  #endif
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`}));function Ge(e){let t=new d(e);return t.r>Ye&&t.g>Xe?t.setRGB(2.46,1.74,1.31):t.setRGB(1.21,2.54,3.31)}function Ke(e){let t=[],n=[],r=[],i=[],a=[],o=2*Math.PI/10,s=e?[0,.35,.72,.98,1]:[0,.24,.5,.76,1],c=e?[0,.035,.5,.965,1]:[0,.25,.5,.75,1];function l(e){let o=Math.cos(e),s=Math.sin(e),c=n.length;for(let e of[0,1]){let a=e?.315:.022,c=e?-.26*.5**1.9-.0195:-.078;for(let l of[-1,0,1]){let u=l*.0035;t.push(o*a-s*u,c-(l?.005:0),s*a+o*u),r.push(s*l,-.6,-o*l),i.push(l,e),n.push(-2)}}for(let e=c;e<c+2;e++)a.push(e,e+1,e+3,e+3,e+1,e+4)}for(let u=0;u<10;u++){let d=n.length;for(let l=0;l<s.length;l++){let f=s[l];for(let s=0;s<c.length;s++){if(!e&&!l&&s)continue;let p=(u+c[s])*o,m=Math.cos(p),h=Math.sin(p),g=2*c[s]-1,_=Math.abs(g),v=-.26*f**1.9;if(e){let e=.63*f*(1-.06*(1-_)*f);t.push(m*e,v-.039*_*f,h*e),n.push(l===4?2.6:(1.25-f*.44)*(u%2?.83:1)*(_===1?.24:1))}else{let e=f*(1-g*g),a=.63*(1-.06*e),s=v-.039*f+.018*f*e;t.push(m*f*a,s,h*f*a);let c=(.494*f**.9+.039-.036*e)/(.63*(1-.12*e)),d=(.036-.0756*c)*g*f/(a*.5*o);l?r.push(m*c-h*d,1,h*c+m*d):r.push(0,1,0),i.push(f*g,f),n.push(1+.07*Math.cos(3.7*u))}if(l&&s){let t=n.length-1;!e&&l===1?a.push(d,t,t-1):a.push(t-6,t,t-1,t-6,t-5,t)}}}e||l(u*o)}let u=n.length;for(let o=0;o<10;o++){let s=o*Math.PI/5;for(let a of[-.815,-.076])t.push(.018*Math.cos(s),a,.018*Math.sin(s)),e||(r.push(Math.cos(s),0,Math.sin(s)),i.push(0,0)),n.push(-1);let c=u+2*o,l=u+2*((o+1)%10);a.push(c,c+1,l,c+1,l+1,l)}return{positions:t,cloth:n,indices:a,normals:r,seams:i}}function qe(e=!1,n){let{positions:r,cloth:i,indices:a,normals:s,seams:c}=e?Qe:$e,l=new k;return l.setAttribute(`position`,new o(r,3)),l.setAttribute(`cloth`,new o(i,1)),e||(l.setAttribute(`normal`,new o(s,3)),l.setAttribute(`uv`,new o(c,2))),l.setIndex(a),[l,new A({side:2,transparent:e,depthWrite:!e,forceSinglePass:!0,defines:{CLEAR_CANOPY:e,SCANNERS:!!n},fog:!0,uniforms:{...t.clone(D.fog),...n&&{scanners:n},...!e&&{grain:{value:L()}}},vertexShader:(n?Ve:``)+`
      #include <fog_pars_vertex>
      attribute float cloth;
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      #ifndef CLEAR_CANOPY
        varying vec3 sight,axis,across;
        varying vec2 seam;
      #endif
      #ifdef SCANNERS
        varying vec3 glint;
      #endif
      ${Ze}
      void main(){
        bulb=lightColor();
        local=position;
        panel=cloth;
        tint=instanceColor;
        #if defined(SCANNERS) || !defined(CLEAR_CANOPY)
          mat4 frame=modelMatrix*instanceMatrix;
          vec3 p=(frame*vec4(position,1.)).xyz;
        #endif
        #ifndef CLEAR_CANOPY
          sight=cameraPosition-p;
          axis=mat3(frame)*normal;
          across=mat3(frame)*vec3(-position.z,0.,position.x)/max(.02,length(position.xz));
          seam=uv;
        #endif
        #ifdef SCANNERS
          glint=vec3(.12,.49,.69)*scanFalloff(p);
          #ifdef CLEAR_CANOPY
            vec3 n=normalize(mat3(frame)*vec3(1.3*position.x,1.,1.3*position.z));
            vec3 ray=reflect(normalize(p-cameraPosition),n);
            float edge=pow(max(0.,dot(ray,vec3(.18,.56,-.807))),10.);
            float sky=smoothstep(.25,.97,ray.y);
            glint+=vec3(.31,.123,.045)*edge+vec3(.052,.106,.17)*sky;
          #endif
        #endif
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:Ue})]}function Je(){let e=new A({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${Ze}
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
        float bloom=.33*exp(-29.*d)+.29*exp(-10.*d);
        float collar=length(meters+vec2(0.,.383));
        bloom+=.095*exp(-19.*collar);
        float hot=1.-smoothstep(.015,.027,d);
        float fade=1.-smoothstep(.139,.19,d);
        gl_FragColor=vec4(mix(bulb,vec3(.88,.97,1.),.23+.45*hot),fade*(bloom+.3*hot));
      }
    `});return[new r(.38,1.09),e]}var Ye,Xe,Ze,Qe,$e,et=e((()=>{w(),He(),R(),We(),Ye=.52,Xe=.21,Ze=`
  vec3 lightColor() {
    return instanceColor.r>${Ye} && instanceColor.g>${Xe}
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`,Qe=Ke(!0),$e=Ke(!1)}));function tt(e){if(e.name!==`Guest0`&&e.name!==`Guest7`)return e;let t=e.name===`Guest0`,n=e.shapes.map(e=>{let n=new k,r=e.getAttribute(`position`).clone(),i=e.getAttribute(`surface`);for(let e=0;e<r.count;e++){let n=r.getY(e),a=r.getZ(e);if(n>=-.116||a>=.06||Math.round(i.getW(e)*255)!==1)continue;let o=S.smoothstep(-n,.116,.144),s=r.getX(e),c=1-(t?.56:.23)*o,l=1-(t?.47:.19)*o;r.setXYZ(e,s*c,n-(t?.075:.045)*o,a*l)}for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setAttribute(`position`,r),n.setIndex(e.index)});return{...e,shapes:n}}function nt(e,t,n,r){e.rotation.x=.16+.1*Math.cos(2*Math.PI*t),e.rotation.y=.15+.33*Math.sin(t*.86),e.rotation.z=-.09*n,r&&e.position.copy(at).applyQuaternion(e.quaternion).add(it)}function rt(e,t,n,r){let i=new x(t,1.467,n+.017),a=new x(0,.133,.026);return e.scale.setScalar(r?1.052:.86),(t,n)=>{e.rotation.set(.264-.34*n+.035*Math.sin(t*1.43),.207+.594*n+.037*Math.cos(t*.96),-.051),e.position.copy(a).applyQuaternion(e.quaternion).add(i),e.updateMatrix()}}var it,at,ot=e((()=>{w(),it=new x(0,.59,.008),at=new x(0,.122,.015)}));function st(e,t,r,o){let c=new i,u=new i;u.name=`shoppers`,e.add(u);let f=ue(u,tt,`street`),y=j(r?Math.abs(Math.floor(r[0]?.x??0)):0),b=new Set,C=0,w=0,T=[],D=[];function O(e,t,n,r){let i=new m;return i.position.set(t,n,r),e.add(i),i}let k=new E,A=new x(1.45,4,1.45),te=[],M=new s,N=new g,P=!1,re=0,F=[],I=new _;function L(e,t=I){let r=[],i=[],a,o=0;return F.push(s=>{if(r.length){a||(a=new l(e,t,r.length),a.instanceMatrix.setUsage(n),a.frustumCulled=!1,i.forEach((e,t)=>a.setColorAt(t,e)),u.add(a)),a.count=s?r.length:o;for(let e=0;e<a.count;e++)a.setMatrixAt(e,r[e].matrixWorld);a.instanceMatrix.needsUpdate=!0}}),(e,t,n,a,s,c,l,u)=>{let f=O(e,n,a,s);return f.scale.set(c,l,u),r.push(f),P||o++,i.push(new d(t)),f}}let R=L(new p(.424,.5,1,10)),z=L(ge(),new v({vertexColors:!0,specular:4346720,shininess:26})),B=L(new a(.5,8,6)),V=L(new h),ie=L(...qe(!1,o)),ae=r?ie:L(...qe(!0)),oe=L(...Je()),H=1054497,G=2503489,K=0,q=[];function J(e,n,r,i,a,o,s,l=0,u,p){let m=u?.walk?ke(u):void 0,h=u?.gear===`phone`,g=u?.activity,_=O(c,e,0,n);_.scale.setScalar(i),p===void 0&&T.push(_),P&&te.push(_),u?.alleyCoat&&D.push(_.position);let v=O(_,0,.85,0),x=O(v,0,.677,.038),E=O(v,.154,.297,.285),k=P?re++:q.length,A=k*2.24,j=k%2==1,M=[0xb97b58,0xeca580,8935484][k%3],N;if(f){let i=y(e,n,u?.queue?b:void 0),o=q.length;u?.alleyCoat||(a=ne[(o*3+Math.abs(Math.floor(n)))%ne.length]);let c=fe(a),l=u&&!m&&!g&&!s&&!h&&p===void 0;if(M=de(i),x.position.set(0,.732,.046),f.bind(`Guest`+i,x.matrixWorld,s?Ge(s):void 0,s?E.matrixWorld:void 0),l){let i=u.gear===`pack`?[4,5][C++%2]:[0,3,7,6,1,2][w++%6];f.bind(`Customer `+i,_.matrixWorld,c),q.push((i,a,o)=>{!u.queue&&Number.isFinite(K)?je(_.position,o,e,n,K):_.position.set(e,0,n);let s=Math.sin(.68*i+A),c=a-.08*Math.cos(A),l=u.watch?S.smoothstep(c,.14,.91)*(1-S.smoothstep(c,2.43,3.81)):0,d=Math.atan2(t.x-_.position.x,t.z-_.position.z)-r,f=Math.atan2(Math.sin(d),Math.cos(d))*l,p=4*S.clamp(c-1,0,1)*S.clamp(2-c,0,1);_.rotation.y=r+.42*f,x.rotation.y=.58*f+.25*s*(1-l),x.rotation.x=.046+.065*Math.sin(i*1.62+A)-.33*p*l,x.rotation.z=.046*s,x.position.y=.732+.004*Math.sin(i*1.6+A)});return}let d=O(v,0,-.85,0),T=p===void 0?g===`vendor`?`Oilskin`:u?.alleyCoat??ee(o,u?.gear===`pack`):`Bomber`;N=f.bind(T,d.matrixWorld,c)}else{R(v,a,0,.225,0,.465,.54,.36);let e=j&&p===void 0;if(R(v,a,0,e?-.025:.042,0,.528,e?.39:.235,.395),B(v,a,0,.46,0,.52,.215,.32),V(v,1384235,0,.16,.172,.025,.6,.022),R(v,o,0,.543,.018,.329,.099,.32),V(v,o,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(u||p!==void 0)&&!s){let e=[3086617,5977384,2104866,0x9b7553][k%4];B(x,e,0,.015,-.004,.28,.341,.291),j&&B(x,e,0,-.049,-.147,.177,.244,.184),B(x,o,0,.121,.022,.305,.17,.32),u?.gear===`cap`||p===0||p===4?V(x,o,0,.086,.173,.255,.023,.208):R(x,o,0,.085,.021,.314,.067,.341)}else B(x,a,0,.026,-.024,.321,.379,.367);B(x,1054755,0,.016,.09,.26,.292,.216),B(x,M,0,.007,.123,.186,.22,.173),B(x,M,0,-.006,.21,.043,.045,.04),s&&B(x,a,0,.105,.109,.271,.114,.293);for(let e of[-1,1])B(x,2103592,e*.043,.015,.202,.025,.015,.014),V(v,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24}if(p!==void 0){q.push(Fe(p,{root:_,body:v,head:x,skin:M,coat:a,accent:o,cloth:R,round:B,box:V}));return}let F=O(v,-.22,.457,.01);if(z(F,a,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,z(F,a,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,B(F,H,-.064,-.558,.121,.09,.148,.107),B(F,H,-.036,-.548,.168,.046,.073,.059),g===`vendor`)V(v,0xeee1be,0,.17,.189,.35,.53,.046),V(v,o,0,.315,.218,.23,.083,.021);else if(u?.gear===`pack`||!f&&u&&u.gear!==`cap`){for(let e of[-1,1])V(v,H,.143*e,.398,-.014,.043,.204,.308).rotation.z=e*.12,V(v,H,.159*e,.248,.107,.046,.133,.077).rotation.x=.24,V(v,0x997955,.154*e,.305,.149,.051,.024,.014);V(v,H,0,.215,-.205,.357,.419,.178),B(v,a,0,.325,-.236,.373,.292,.216),V(v,o,0,.134,-.302,.307,.19,.09),V(v,H,0,.18,-.35,.289,.017,.009),V(v,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else if(!f||g===`flowers`||k%3==0&&!h){if(f){let e=O(F,.253,-1.305,.055);f.bind(`Canvas bag`,e.matrixWorld,new d(j?0xedc69f:9480890))}else{for(let e of[-.087,.087])V(F,o,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;V(F,j?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),V(F,o,-.151,-.856,.124,.009,.044,.268)}if(g===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;V(F,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,B(F,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let I=O(v,.218,.456,0),L;if(s){if(z(v,a,.247,.3,.025,.151,.33,.155).rotation.z=.14,z(v,a,.218,.224,.163,.125,.306,.135).rotation.set(.99,0,.35),B(v,2238767,.154,.297,.285,.093,.124,.095),f){for(let e=0;e<4;e++)B(E,3159610,.009,.03-.021*e,.038,.057,.026,.033);B(E,4405298,-.037,.004,.012,.032,.067,.033).rotation.x=.45}B(E,5724243,-.03,.03,.02,.051,.053,.085).rotation.x=-.4,R(E,H,0,-.017,0,.049,.238,.049),R(E,8032668,0,.091,0,.061,.023,.061),R(E,6190211,0,.868,0,.057,.088,.057),(u?.alleyCoat?ae:ie)(E,s,0,.91,0,1,1,1),oe(E,s,0,.4645,0,1,1,1),B(E,3691880,0,.932,0,.056,.06,.056)}else if(z(I,a,.026,-.143,0,.146,.319,.155),L=O(I,.026,-.283,0),L.rotation.x=h?-1.03:-.42,z(L,a,0,-.134,0,.127,.291,.133),B(L,h?M:H,0,-.292,0,.094,.14,.104),B(L,h?M:H,-.032,-.282,.046,.047,.075,.051),h){let e=O(L,-.028,-.295,.06);e.rotation.x=2.35,V(e,1054755,0,0,0,.121,.216,.025),V(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),V(e,2713223,0,.033,-.021,.099,.105,.006),B(e,2242387,.031,.072,.014,.035,.035,.016)}let U=[-1,1].map(e=>{let t=O(v,e*.105,0,0);R(t,G,0,-.192,0,.158,.427,.173);let n=O(t,0,-.394,0);R(n,G,0,-.168,0,.128,.353,.135),R(n,H,0,-.3,0,.147,.207,.15);let r=O(n,0,-.358,0);return B(r,H,0,-.026,.05,.147,.142,.288),V(r,1647917,0,-.079,.053,.144,.035,.248),{side:e,hip:t,knee:n,foot:r}});q.push((a,o,s)=>{let c=m?.(a),d=a*.4+A,f=l*Math.sin(d),p=c?.pace??(l?Math.cos(d):0),y=Math.abs(p),b=2*Math.PI*(c?.travel??f)/(1.25*i)+A,C=Math.sin(b)*p;N&&(N.stride=C);let w=Math.sin(a*1.58+A),T=c?.x??e,D=c?.z??n+f;if(_.rotation.y=c?.yaw??(l?Math.PI*(1-S.smoothstep(p,-.34,.34)):r),u?.queue?_.position.set(e,0,n):g?Se(_.position,s,e,n,g):u&&Number.isFinite(K)?je(_.position,s,T,D,K):_.position.set(T,0,D),v.position.y=.85-.047*C**2+w*.004,v.rotation.z=.023*C,v.rotation.y=.07*C,x.rotation.y=.22*Math.sin(a*.82+A),x.rotation.x=.065+.048*w,I.rotation.x=.31*C-.06,g&&L){let e=Math.sin(a*(.89+k%5*.087)+A),t=S.smoothstep(e,-.12,.94),n=g===`choose`;v.rotation.y=.14*e,x.rotation.x=n?.27+t*.18:.08+.09*Math.sin(a*2.4+A),I.rotation.x=n?-.16-.64*t:-.25-.35*t,L.rotation.x=n?-.78:-.85-t*1.04}if(u?.queue){let e=S.smoothstep(Math.sin(.72*a+A),-.05,.94);v.rotation.y=.12*w,x.rotation.y-=.3*e,h&&L&&(x.rotation.x+=.37*e,I.rotation.x=-.26-.37*e,L.rotation.x=-1.02-.62*e)}if(u?.watch){let e=o-.085*Math.sin(A),n=S.smoothstep(e,.14,.91)*(1-S.smoothstep(e,2.43,3.81)),i=S.clamp(e-1,0,1),a=Math.atan2(t.x-_.position.x,t.z-_.position.z)-r,s=Math.atan2(Math.sin(a),Math.cos(a)),c=4*i*(1-i);v.rotation.y+=n*s*.48,x.rotation.y=S.lerp(x.rotation.y,s*.52,n),x.rotation.x-=c*.29,v.rotation.x=.03*w-.07*c,h&&(I.rotation.x=-.66-n*(.87+.24*c)-.05*w)}E.rotation.z=.07+.033*w,E.rotation.x=.06+.02*C,F.rotation.x=-.28*C+.065*Math.cos(d);for(let{side:e,hip:t,knee:n,foot:r}of U){let i=Math.max(0,Math.cos(b)*e)*y;t.rotation.x=-e*(.095*(1-y)+C*.358)-i*.34,n.rotation.x=.098+i*.66,r.rotation.x=-t.rotation.x-n.rotation.x+.22*i}})}function se(){J(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),J(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),J(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),J(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),J(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),J(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),J(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),J(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),J(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36);for(let e of be.slice(0,2))J(e.x,e.z,e.yaw,e.height,e.coat,e.accent,0,0,e);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;J(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}re=q.length;for(let e of[{x:-3.05,z:-2.56,yaw:.41,coat:8664873,accent:0xe8ad56,height:.99,gear:`cap`},{x:-3.36,z:-3.68,yaw:.36,coat:2909292,accent:0xb55c40,height:1.06,gear:`pack`},{x:3.04,z:-2.34,yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`}]){let t={...e,x:U+e.x,z:W+e.z};J(t.x,t.z,t.yaw,e.height,e.coat,e.accent,0,0,t)}Ie.forEach((e,t)=>J(U-e,W-Le,0,1,Re[t],ze[t],0,0,void 0,t))}r||se(),P=!r;for(let e of r??[...Me,...be.slice(2)]){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;J(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let ce=pe(u,T),Y=-1,X=new x;function le(e,t,n,r=n){let i=n?.position??new x(0,1.62,12);n&&M.setFromProjectionMatrix(N.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let a=Math.hypot(i.x-X.x,i.z-X.z);K=Y<0||e<Y||a>1?1/0:Math.max(1.75*(e-Y),a),X.copy(i),Y=e;for(let n of q)n(e,t,i);D.length===2&&K&&Ae(D[0],D[1],i),k.makeEmpty();for(let e of te)k.expandByPoint(e.position);let o=!n||!te.length||M.intersectsBox(k.expandByVector(A));c.updateMatrixWorld(),f?.update(e,r),ce();for(let e of F)e(o)}return le(0,0),le}var ct=e((()=>{he(),I(),ve(),xe(),Ne(),Be(),q(),w(),et(),Oe(),ot()}));export{G as A,de as C,le as D,X as E,U as M,W as N,H as O,ae as P,fe as S,ue as T,xe as _,rt as a,ve as b,Je as c,Pe as d,Be as f,Ce as g,Oe as h,ot as i,q as j,ie as k,He as l,$ as m,ct as n,nt as o,Ie as p,tt as r,et as s,st as t,Ve as u,ye as v,he as w,ge as x,_e as y};