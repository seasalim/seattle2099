import{n as e,t}from"./rolldown-runtime-XkEPn9q7.js";import{n,t as r}from"./noise-9lf8yUU9.js";import{n as i,t as a}from"./air-traffic-CIWSSSgI.js";import{Dt as o,F as s,I as c,It as l,Jt as u,Lt as d,N as f,Rt as p,T as m,Wt as h,Zt as g,ct as _,en as v,ft as y,in as b,lt as x,n as S,ot as C,r as w,tn as T,wt as E}from"./three-BBSJ8Kjo.js";import{a as D,c as O,d as ee,f as k,i as A,l as te,n as j,o as M,r as N,s as P,t as F,u as I}from"./sunbreak-DVCRGKTm.js";import{n as L,t as R}from"./air-cab-D6kyAmK_.js";import{n as z,t as B}from"./air-routes-DgdHIQLg.js";import{n as ne,t as V}from"./night-lens-CVq8KmNG.js";import{A as re,B as ie,C as ae,D as oe,E as H,F as U,I as se,L as ce,M as W,N as G,O as le,P as K,S as q,T as ue,b as J,j as Y,k as de,n as fe,t as pe,w as me,x as he,z as ge}from"./signal-BmXSpc9g.js";import{a as X,i as _e}from"./tideline-DRYBZosx.js";import{n as ve,t as ye}from"./transit-audio-O5L70hzD.js";var Z,be=e((()=>{Z={heading:-181,pitch:6.9,fov:54,pan:-.8}}));function Q(e){for(let t=1;t<e.length;t++)if(e[t][0]<=e[t-1][0]||e[t].length!==e[0].length)throw Error(`Flight keys must have matching channels and increasing times`);let t=e.slice(1).map((t,n)=>t.map((r,i)=>(r-e[n][i])/(t[0]-e[n][0]))),n=e.map((e,n)=>e.map((e,r)=>{let i=t[n-1]?.[r]??0,a=t[n]?.[r]??0;return i*a>0?2*i*a/(i+a):0}));return(t,r)=>{let i=0;for(;i<e.length-2&&e[i+1][0]<t;)i++;let a=e[i],o=e[i+1],s=o[0]-a[0],c=C.clamp((t-a[0])/s,0,1),l=1-c,u=c*c*(3-2*c);return a[r]*(1-u)+o[r]*u+s*c*l*(l*n[i][r]-c*n[i+1][r])}}var $,xe=e((()=>{w(),be(),$=49.25,C.smoothstep,Q([[0,156.15,16.45,218.8,-181,.7,0],[1.2,156.2,18.1,218.72,-181,.7,0],[2.4,157.8,25,216.8,-178,-6,-.8],[4.5,166,47,199,-161,-14,1.4],[6.4,155,68,153,-146,-24,3.8],[8.45,115,72,80,-147,-20,2.5],[10.8,77,53,1,-145,-17,-.6],[12.8,64,34,-71,-148,-15,-1.8],[14.8,55,20,-140,-126,-8,-6],[16,38,13,-169,-92,-5,-9],[17,20,8.3,-172,-56,-3,-7.2],[18,10,5.6,-165,-25,1,-3],[19.38,7.3,4.91,-151,-7,3,-.3],[21.6,8.25,6.15,-124,-5,3.5,-1.8],[23,12.8,8.44,-104,-4,3.7,-2.2],[25.1,22.44,11.8,-80,-15,4.25,-.4],[26.6,27.25,13.9,-64,-23,6.48,.8],[28.4,32.35,17.8,-42,-33,5.72,2.3],[29.7,33.65,21.3,-27,-37,-5.1,3.9],[30.68,31.1,25.4,-14,-25,-11,-.5],[31.95,36.4,32.8,2.5,13.5,-11.8,-6.5],[33.25,56,43,19,51,-12.1,-4.4],[34.72,91,58,39,47,-17,1],[36.4,115,71,82,24,-19,4.7],[38,129,76,129,20,-15.6,-2.2],[39.77,165,66,165,-7,-22.6,-3.3],[41.23,185,52,187,-55,-26.6,4.8],[42.7,181,40,212,-101,-25.6,6.6],[44.04,170,31,221,-140,-14.6,4.9],[45.6,158.5,22,220.7,-170,-.6,1.2],[47,156.24,16.9,218.96,-181,-.1,.1],[48,156.15,16.45,218.8,-181,.7,0]]),Q([[0,.034,0,-.213],[8,.091,-.022,-.174],[16,.041,.01,-.1],[21,.062,.012,-.094],[24.75,.043,-.016,-.217],[26.56,.05,-.006,-.223],[28.6,.116,-.009,-.169],[33,.03,.021,-.153],[41,.049,.006,-.186],[48,.034,0,-.213]]),Q([[0,Z.heading,Z.pitch,Z.fov,Z.pan],[1.2,-181,3.05,54,-.8],[2.4,-185,-8,57,1.35],[4.5,-163,-16,61,1.52],[6.4,-147,-24,63,0],[8.45,-145,-23,63,4.25],[10.8,-136,-18,62,4],[12.8,-148,-13,62,6],[14.8,-126,-8,61,5],[16,-92,-5,60,2],[17,-56,-1,60,3],[18,-25,2,60,3],[19.38,-7,3.72,56,-4],[21.57,-15.2,2.7,56,-11],[22.9,-10.8,3,57,-5.9],[24.3,-10.7,6.15,59.5,-4.25],[25.6,-16.8,9.95,60,-7],[26.9,-25.8,12,60,-9],[28.5,-38.2,8.4,62,-12.5],[29.7,-42,-5.1,62,-3.5],[30.68,-31,-13,61,-2.5],[31.95,12.5,-15,60,2.1],[33.25,52,-15,60,3],[34.72,45,-16,61,1],[36.4,26,-18.3,59,2.6],[38,18,-19,62,1],[39.77,-13,-26,62,-4],[41.23,-61,-30,62,-6],[42.7,-107,-29,61,-3],[44.04,-146,-18,60,-1.7],[45.6,-172,-4,56,-.1],[47,-181,5.5,54,-.8],[48,Z.heading,Z.pitch,Z.fov,Z.pan]]),new T,new T,Q([[5,-195,38,-66,-4],[8,-59,34,-57,2],[10,15,37,-58,6],[11.2,44,38,-68,4],[12.8,53,27.8,-91,0],[14.8,43,18,-148,-7],[16,25,12,-174,-10],[17,11,9,-166,-9],[18,10,8,-149,-4],[19,24,13,-130,3],[20,46,20,-118,7],[22,112,36,-92,1],[27,328,65,-68,0]]),new T,new T})),Se,Ce=e((()=>{Se=`uniform sampler2D bay;
uniform bool lit;
uniform vec2 size;
uniform float seconds,pace;
uniform vec3 ferryLight,rimLight;
varying vec2 pane;
varying vec3 sight;

float hash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

// xy is the refracting surface slope, z is coverage, w is the glint.
// Each bead stays in the glass's own UVs. Larger drops leave a thin trail.
vec4 bead(vec2 uv,float count,float speed){
  vec2 p=uv*count;
  float column=hash(vec2(floor(p.x),243.86));
  // Whole-cell travel over a lap keeps the same trail through the seam.
  float period=max(1.,floor(48.*speed*(.19+.64*column)));
  float slide=seconds*step(.001,speed)*period/48.;
  p.y+=slide+.119*sin(slide*3.14159265*2.+column*81.);
  p.x+=.03*sin(uv.y*28.+column*51.);
  vec2 cell=floor(p);
  if(speed>.0)cell.y=mod(cell.y,period);
  float h=hash(cell+count);
  vec2 d=fract(p)-.5;
  d-=.59*(vec2(hash(cell+7.2),hash(cell+27.6))-.5);
  float radius=.035+.104*h*h;
  vec2 q=d/radius;
  float trail=0.;
  if(speed>.3){
    q.x+=.092*sin(4.*q.y);
    q.y*=.68;
    q.x*=1.+.23*clamp(q.y,-.6,1.);
    trail=exp(-23.*q.x*q.x)*smoothstep(.59,1.03,q.y)*(1.-smoothstep(1.09,2.2,q.y));
  }
  float r=length(q);
  float opacity=smoothstep(.38,.79,h);
  // A pinned drop has a darker centre, a displaced pin light and a fine
  // lower crescent. Soften subpixel beads without blurring the big ones.
  float blur=.09+.0019*count;
  float cover=1.-smoothstep(1.-blur,1.+blur,r);
  vec2 pin=q-vec2(-.23,.64);
  float sparkle=exp(-38.*dot(pin,pin));
  float arc=1.-smoothstep(.035,.094+blur,abs(r-.822));
  sparkle+=arc*smoothstep(.11,.89,-q.y)*.84;
  return vec4(q*cover,cover+trail*.29,sparkle*cover+trail*.067)*opacity;
}

void main(){
  vec3 ray=normalize(sight);
  float range=length(sight);
  vec2 uv=pane*vec2(1.47,1.);
  float edge=smoothstep(.21,.68,length(pane-.5));
  vec4 drops=bead(uv,23.,.85)+.74*bead(uv+8.93,44.,0.)+.47*bead(uv-4.2,85.,.18);
  drops*=.48+.58*edge;
  float wet=clamp(drops.z,0.,1.);
  vec3 tint=mix(vec3(.022,.066,.08),vec3(.103,.057,.022),smoothstep(.68,1.,pane.y));
  if(!lit) {
    // Keep the same moving drops, without refraction or reflected light.
    vec3 plain=mix(tint,vec3(.55,.74,.86),min(1.,.6*wet+drops.w));
    gl_FragColor=vec4(plain,.025+edge*.07+.33*wet);
    #include <colorspace_fragment>
    return;
  }
  vec2 pixel=gl_FragCoord.xy/size;
  vec2 offset=vec2(size.y/size.x,1.)*vec2(1.,-1.)*drops.xy;
  vec3 bent=texture2D(bay,clamp(pixel+offset*.087,.002,.998)).rgb;
  vec3 direct=texture2D(bay,pixel).rgb;

  // The ferry is to starboard. Let its two rows of amber cabin lights
  // run out towards the far edge of the pane as we overtake the stern.
  vec3 ship=normalize(ferryLight);
  float ferry=smoothstep(2.86,5.62,seconds)*(1.-smoothstep(6.3,7.49,seconds));
  float window=abs(abs(ray.y-ship.y)-.056);
  float rows=exp(-24.*window);
  float door=.56+.44*cos(122.*ray.x+11.*seconds);
  float right=smoothstep(-.5,.47,-ray.x);
  float amber=ferry*(.08+right)*(.44+rows*(.85+.73*door));
  float angle=max(0.,dot(ray,normalize(rimLight)));
  float wheel=smoothstep(7.21,8.63,seconds)*(1.-smoothstep(13.6,15.34,seconds));
  float blue=wheel*(.14+.96*pow(angle,4.))*(.81+.19*cos(1.5*seconds+ray.x*7.));
  vec3 signDirection=vec3(157.7,21.1,202.35)-cameraPosition;
  float market=(1.-smoothstep(18.,42.,length(signDirection)))*pow(max(0.,dot(ray,normalize(signDirection))),5.);
  vec3 glow=vec3(1.,.29,.047)*amber+vec3(.06,.48,1.)*blue+vec3(.24,.018,.009)*market;
  float edgeLight=.017+.082*edge;
  float strength=.025+edge*.07+edgeLight*length(glow);
  vec3 glass=tint+glow*.44;
  // Use the same two glass samples for the inverted image and its rim.
  // Pick up saturated neon only on the bead, leaving the view clear.
  vec3 caustic=(.79*bent+.065*direct)*(.47+.74*drops.y);
  vec3 glint=vec3(.57,.81,1.)*(.45+.21*pace)+glow*3.1+4.2*bent;
  vec3 rgb=mix(glass,caustic,wet)+drops.w*glint;
  float alpha=clamp(strength+wet*.76+drops.w,0.,.97);
  gl_FragColor=vec4(rgb,alpha*smoothstep(.092,.41,range));
  #include <colorspace_fragment>
}
`}));function we(e){let t=[];e.traverse(e=>{e instanceof x&&e.material instanceof p&&e.material.uniforms.glint&&t.push(e)});let n=t[0].material,r=new p({side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:n.vertexShader,fragmentShader:Se,uniforms:{lit:{value:!0},seconds:n.uniforms.seconds,pace:n.uniforms.pace,bay:{value:null},size:{value:new v},ferryLight:{value:new T},rimLight:{value:new T}}});for(let e of t)e.material=r;return(e,t,n,i,a,o)=>{let s=r.uniforms;s.lit.value=e,s.bay.value=i,s.size.value.set(a,o),s.ferryLight.value.set(P(t+$)+31,8,-105).sub(n.position),s.rimLight.value.set(14,26,-25).sub(n.position)}}var Te=e((()=>{w(),O(),xe(),Ce()}));function Ee(e){let t=new g(null),n=new Map,r=[];return e.traverse(e=>{if(!(e instanceof x))return;let i=e.material;if(!(i instanceof y))return;let a=n.get(i);a||(a=i.clone(),a.onBeforeCompile=(e,n)=>{i.onBeforeCompile(e,n),e.uniforms.city=t,e.fragmentShader=`uniform sampler2D city;
uniform mat4 projectionMatrix;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,Oe+`
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>i.customProgramCacheKey()+`-bay`,n.set(i,a)),r.push([e,i,a])}),(e,n)=>{t.value=n;for(let[t,n,i]of r)t.material=e?i:n}}function De(e,t){let n=Ee(t),r=new m(8448767,1.91);r.position.set(2,4,7);let i=new m(0xfed8ba,1.2);i.position.set(4,3,-4);let a=new c(0x9bf2ff,2633821,1.72),s=new o(0xff982e,0,68),l=new o(2789631,0,66),u=new o(0xffb654,0,85);e.add(t,r,i,a,s,l,u);let d=C.smoothstep;return(e,o,c)=>{n(o,c),r.intensity=o?2.24:1.91,i.intensity=o?.37:1.2,a.intensity=o?.42:1.72;let f=P(e+$);u.position.set(f+38,8,-106),u.intensity=o?2100*(1-d(e,6.83,7.72)):0;let p=Math.atan2(t.position.y-27.2,t.position.x);l.position.set(24.6*Math.cos(p),27.2+24.6*Math.sin(p),-25),l.intensity=o?805*d(e,7.4,9.05):0;let m=t.position.z>103;m?s.position.set(157.7,21.1,202.35):s.position.set(-6,6,-6),s.color.setHex(m?0xff321b:0xff982e),s.intensity=o?m?1310:1800*d(e,13.6,15.36):0}}var Oe,ke=e((()=>{w(),O(),xe(),Oe=`
  vec3 v=normalize(vViewPosition);
  vec3 reflection=reflect(-v,normal);
  // Project the reflected ray through the same lens as the road. Taper
  // to sky fill outside the windshield so a clipped sign cannot streak.
  vec2 focal=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  vec2 p=reflection.xy*focal*(.5/max(.18,-reflection.z));
  float visible=(1.-smoothstep(.38,.5,max(abs(p.x),abs(p.y))))*smoothstep(.12,.6,-reflection.z);
  p+=.5;
  vec3 road=(texture2D(city,p+vec2(.004,.014)).rgb+
             texture2D(city,p-vec2(.004,.014)).rgb)*.5;
  float angle=1.-clamp(dot(normal,v),0.,1.);
  float wet=.041+.89*angle*angle*angle;
  vec3 reflected=mix(vec3(.008,.049,.068),road,visible);
  outgoingLight*=vec3(.4,.379,.36)*(1.-wet);
  outgoingLight+=reflected*(wet+.12*visible);
`}));function Ae(e,t,n){let r=e.getObjectByName(`rain`);r.visible=!1;let i={lit:{value:!0},t:{value:0},seat:{value:new _},speed:{value:new T},ferry:{value:new T}},a=new x(r.geometry,new p({uniforms:i,blending:2,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 seed;
      uniform float t;
      uniform bool lit;
      uniform mat4 seat;
      uniform vec3 speed,ferry;
      varying vec3 light;
      varying vec2 line;
      void main(){
        // An integer number of particle spans per circuit.
        vec3 velocity=vec3(1.875,-floor(21.+11.5*seed.w)*25./48.,.6666667);
        vec3 span=vec3(30.,25.,32.);
        vec3 p=mod(seed.xyz*span+velocity*t-cameraPosition+.5*span,span)-.5*span;
        float d=length(p);
        p+=cameraPosition;
        vec3 q=(seat*vec4(p,1.)).xyz;
        float clear=max(max(abs(q.x)-1.16,abs(q.z)-2.48),abs(q.y+.5)-1.19);
        float opacity=smoothstep(.018,.42,clear)*smoothstep(.46,1.66,d)*(1.-smoothstep(8.,15.,d));
        float beam=-q.z-2.38;
        float lamp=length(vec2(abs(q.x)-.65,q.y+.78+.071*beam));
        float cone=1.-smoothstep(max(.0,beam)*.067,.13+max(.0,beam)*.255,lamp);
        float headlights=smoothstep(.0,.9,beam)*cone/(1.+.021*beam*beam);
        float blue=exp(-.13*abs(length(p.xy-vec2(0.,27.2))-24.6)-.08*abs(p.z+25.));
        float amber=exp(-.047*distance(p,ferry));
        vec3 spill=blue*vec3(.08,.45,1.)+amber*vec3(.91,.32,.035);
        light=vec3(.055,.139,.19);
        if(lit) light+=spill+headlights*vec3(1.37,1.08,.72);
        light*=(.39+.91*seed.w)*opacity;
        vec3 streak=(velocity-speed)*(.006+.008*seed.x);
        vec4 v=viewMatrix*vec4(p+streak*position.y,1.);
        v.x+=position.x*(.0064+d*.00144);
        line=position.xy*2.;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec2 line;
      varying vec3 light;
      void main(){
        float alpha=(1.-abs(line.x))*(1.-line.y*line.y);
        gl_FragColor=vec4(light,alpha);
        #include <colorspace_fragment>
      }`,side:2,forceSinglePass:!0}));return a.name=`Window rain · headlight scatter`,a.frustumCulled=!1,a.renderOrder=1,t.add(a),(e,t,r)=>{i.lit.value=r,n.updateMatrixWorld(),i.seat.value.copy(n.matrixWorld).invert(),i.t.value=e+$,i.speed.value.set(0,0,-t).applyQuaternion(n.quaternion),i.ferry.value.set(P(e+$)+35,9,-103)}}var je=e((()=>{w(),xe(),O()})),Me,Ne=e((()=>{Me=`/world/assets/pier-L7lhO8et.png`})),Pe,Fe=e((()=>{Pe=`/world/assets/pier-CKr_jeQ2.webp`})),Ie,Le=e((()=>{Ie=`uniform sampler2D art,grain;
uniform float seconds,glow,dark,bearing,altitude;
varying vec3 sight;

float field(vec2 p) {
  vec2 f=fract(p);
  return texture2D(grain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
}
void main(){
  vec3 d=normalize(sight);
  float da=atan(d.x,-d.z)+bearing;
  vec2 uv=vec2(.658+.318*da,.521-.636*asin(d.y));
  vec3 color=texture2D(art,vec2(uv.x,1.-uv.y)).rgb;

  // On the original 1774 x 887 grid. The hull and three cabin roofs are
  // foreground geometry in this projection, in front of the launch lane.
  float u=uv.x;
  float roof=.516;
  if(u>.581&&u<.749){
    roof=.493-.068*smoothstep(.58,.674,u)+.065*smoothstep(.715,.749,u);
    if(u>.66&&u<.723)roof-=.018;
    if(u>.671&&u<.7)roof-=.022;
  }
  bool near=uv.y>=roof;
  gl_FragDepth=near?.97:1.;
  float sky=(1.-smoothstep(.39,.52,uv.y))*smoothstep(.46,.59,u)*(1.-smoothstep(.75,.87,u));
  float high=1.-smoothstep(.0,.09,uv.y);
  float n=field(uv*vec2(145.,62.)-vec2(.38,.14)*seconds);
  vec3 night=vec3(.008,.022,.037)*(.58+.77*n);
  color=mix(color,night,high);
  float halo=exp(-100.*pow(abs(uv.x-.658),2.)-10.*pow(uv.y-.521+.636*altitude,2.));
  float cold=1.-.72*dark*(1.-smoothstep(.405,.616,u));
  color*=cold;
  color+=vec3(1.,.37,.057)*halo*glow*(.086+.23*sky+2.2*color.b)*(.64+.57*n);
  float ripple=field(uv*vec2(85.,411.)+vec2(-.21,.93)*seconds);
  float spread=u-.658+(ripple-.5)*.148;
  float path=exp(-262.*spread*spread);
  color+=vec3(1.,.386,.05)*glow*path*pow(ripple,2.1)*smoothstep(.524,.549,uv.y)*(1.-smoothstep(.64,.74,uv.y));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function Re(e,t,r){let i={art:{value:null},grain:{value:n()},seconds:{value:0},glow:{value:0},dark:{value:0},bearing:{value:0},altitude:{value:0}},a=new x(new h(1,48,24),new p({side:1,uniforms:i,fragmentShader:Ie,vertexShader:`
    varying vec3 sight;
    void main(){
      sight=position;
      gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
    }`}));a.name=`Pier 57 painting`,a.frustumCulled=!1,a.renderOrder=-9,r.addEventListener(`abort`,()=>{i.art.value?.dispose(),i.grain.value.dispose()},{once:!0});let o;async function s(){let n=new u,a;try{a=await n.loadAsync(e?Me:Pe)}catch(t){if(e||r.aborted)throw t;a=await n.loadAsync(Me)}r.aborted?a.dispose():(a.colorSpace=l,i.art.value=a,t())}return{dome:a,load(){return o??=s().catch(e=>{throw o=void 0,e})},update(e,t,n,r){i.seconds.value=e,i.dark.value=t.blackout,i.glow.value=t.light,i.bearing.value=n,i.altitude.value=r}}}var ze=e((()=>{w(),Ne(),Fe(),Le(),r()}));function Be(e){return He.find(t=>t===e)??`taxi`}function Ve(e,t,n,r,i,a,o){let s=1-G(.51,1.41,r.aspect),c=1-G(.44,.8,r.aspect),l=G(-26,52,t),u=1-G(-124,-24,t),d=2.1+l*2.28,f=r.position,p=e===`taxi`;if(p){let e=53-99*l,n=42+3.4*Math.cos(l*3.2)+.06*Math.sin(t),r=-49-16*Math.sin(l*Math.PI);f.set(e-29*u,n-5*u,r-11*u)}else e===`wheel`?(_e(d,f),f.x+=.29,f.y-=1.36,f.z-=.87):f.set(0,2.2,18);let m=f.x-H.x,h=f.z-H.z,g=p?1-G(-37,-13,t):0,_=p?G(39,59,t):0,v=Math.atan2(f.x,f.z+25),y=C.lerp(C.lerp(Math.atan2(m,h),v+.41-.2*s,g),v-.37+.18*s,_),b=Math.atan2(n.height+13-f.y,Math.hypot(m,h)),x=G(14,29,t),S=p?.365:.309,w=(b<0?b:Math.tanh(b/S)*S)*(1-G(26,51,t))-.075*G(35,53,t),E=C.lerp(w+.003-.07*(1-x),-.128,g+_),D=(1-s)*(e===`panorama`?.186:.048);p&&(i.position.copy(f),i.rotation.set(E*.87+.011,y,-.025*Math.sin(l*7),`YXZ`),f.add(new T(.047,0,-.196).applyQuaternion(i.quaternion)));let O=W(E+o,-1.15,1.3);if(e===`panorama`){let e=Math.min(C.degToRad(57+s*9)/2,Math.atan(1.55/r.aspect));r.fov=C.radToDeg(2*e),O=W(E+o,Math.max(-.31,e-.75),.44);let t=Math.tan(e),n=Math.cos(O)-t*Math.abs(Math.sin(O)),i=Math.atan2(r.aspect*t,n);a=W(a,Math.max(-.37,i-1.069182389937107-D),.37)}else a=W(a,-1.54,1.54),r.fov=p?55+s*17+c*14:62+s*14+c*9;return r.rotation.set(O,y+a+D,0,`YXZ`),r.near=.16,r.updateProjectionMatrix(),r.updateMatrixWorld(),{angle:d,yaw:y,pitch:b,turn:a,tilt:O-E}}var He,Ue,We=e((()=>{w(),X(),le(),U(),He=[`taxi`,`wheel`,`panorama`],Ue={taxi:`Air taxi`,wheel:`Great Wheel`,panorama:`Panorama`}}));async function Ge(e,t,n){let r=navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse), (hover: none)`).matches,i=await new u().loadAsync(j);n.throwIfAborted();let h=new d,_=new s;h.fog=new f(1266026,.0034);let v=new m(9820671,1.3);v.position.set(-4,10,6),h.add(v,new c(0xaadfff,7688824,1.7));let y=te(h),C=D(h),w=ee(h,i),O=new s;O.name=`Waterfront air traffic`,h.add(O);let k=a(O,{taxis:[1.55,3.72,5.92].map(e=>({x:-16,y:41,z:16,rx:79,rz:8,rate:.14,phase:e,bank:.08})),ferry:{x:-24,y:74,z:-8,rx:104,rz:13,rate:-.066,phase:.94,bank:.052},couriers:[.1,3.2].map(e=>({x:6,y:27,z:4,rx:51,rz:4,rate:.22,phase:e,bank:.14}))}),A=N(h,r,n),M=he();M.attach(h);let P=ae(),F=ue(r),I=Re(r,t,n);_.add(...h.children),h.add(_,F.root,I.dome);let L=new E(58,1,.16,960),B=new S({canvas:e,depth:!1,antialias:!1});B.info.autoReset=!1;let V=new b(1,1,{colorSpace:l,samples:r?0:Math.min(2,B.capabilities.maxSamples)}),re=ne(B,r),H=new d,U=R(z(`pier`)),se=we(U.root),ce=De(H,U.root),W=new o(0xff9a3c,0,13),G=Ae(h,H,U.root);H.add(W);let le=h.getObjectByName(`rain`),K=H.getObjectByName(`Window rain · headlight scatter`),q=new g(0);if(U.root.traverse(e=>{if(!(e instanceof x&&e.material instanceof p))return;let t=e.material;t.uniforms.ferryLight&&!t.uniforms.burn&&(t.uniforms.burn=q,t.fragmentShader=`uniform float burn;
`+t.fragmentShader.replace(`float edgeLight=`,`
      glow+=burn*vec3(.94,.36,.055)*(.14+.47*edge+.09*cos(36.*pane.x));
      float edgeLight=`))}),K instanceof x){let e=K.material;e.uniforms.burn=q,e.vertexShader=`uniform float burn;
`+e.vertexShader.replace(`light*=`,`light+=vec3(1.6,.77,.14)*burn;light*=`)}let J=new o(0xff9239,0,28);h.add(J),n.addEventListener(`abort`,()=>{V.dispose(),ie(h),ie(H),B.dispose()},{once:!0});let Y=-1/0,de=0,fe=0,pe,me=!1;function ge(){Y=-1/0;let t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),i=Math.min(devicePixelRatio,Math.sqrt((r?1572864:3359232)/(t*n))),a=Math.round(t*i),o=Math.round(n*i);r&&me||((a!==e.width||o!==e.height)&&B.setSize(a,o,!1),V.setSize(a,o),me=!0),L.aspect=a/o}let X=new T;function _e(e,t,n,r){B.info.reset();let i=oe(t),a=Ve(e,t,i,L,U.root,n,r),{angle:o,yaw:s,pitch:c}=a,l=e===`taxi`,u=e===`panorama`;if(_.visible=!u,I.dome.visible=u,le.visible=!l,K.visible=l,q.value=i.light,P(h,t),F.update(t,i),M.update(F.root.position,i),X.copy(F.root.position).y=i.height,X.sub(L.position).normalize(),J.position.copy(L.position).addScaledVector(X,6),J.intensity=i.light*170,u)I.update(t,i,s,c);else{O.visible=t<-38||t>60,k(t+132),C(t+47),y(o,t+132),w(t+132,!0,!1,!1);let i=pe!==e||n!==de||r!==fe||t<=Y||t-Y>=.031;A(B,L,t+47,i,!0),i&&(Y=t)}if(de=n,fe=r,pe=e,!l)return re(h,L),a;let d=t+136;return U.update(0,27.8+Math.sin(t*.25),U.root.position.y,2.05,d),W.intensity=i.light*81,W.position.copy(U.root.position).addScaledVector(X,3.4),G(d,2.05,!0),B.setRenderTarget(V),B.render(h,L),B.setRenderTarget(null),H.background=V.texture,ce(d,!0,V.texture),se(!0,t,L,V.texture,V.width,V.height),L.near=.024,L.updateProjectionMatrix(),re(H,L),a}return ge(),{resize:ge,draw:_e,loadPainting:I.load}}var Ke=e((()=>{i(),w(),k(),I(),M(),A(),L(),B(),V(),ge(),Te(),ke(),je(),ze(),We(),me(),le(),q(),J(),F()}));function qe(e){let t=fe(e),n=e.createBufferSource(),r=e.createBiquadFilter(),i=e.createGain();i.gain.value=0,n.buffer=ve(e),n.loop=!0,n.connect(r).connect(i).connect(e.destination),n.start();let a=``;return{update(n,o,s){let c=o?s:`pause`;a!==c&&(i.gain.setTargetAtTime(o?{taxi:.16,wheel:.23,panorama:.34}[s]:0,e.currentTime,.028),r.frequency.setTargetAtTime(s===`taxi`?1900:s===`wheel`?3520:8200,e.currentTime,.094),a=c),t.update(n,o,s!==`panorama`)},dispose(){t.dispose(),n.stop(),i.disconnect(),e.close()}}}function Je(e,t,n){let r,i,a=typeof AudioContext<`u`,o=a&&n;function s(){e.setAttribute(`aria-pressed`,String(o)),e.disabled=!a,e.title=a?o?`Mute (M)`:`Enable sound (M)`:`Audio unavailable`,e.setAttribute(`aria-label`,a?`Sound`:`Audio unavailable`)}function c(){i?i.dispose():r&&r.close(),r=void 0,i=void 0}async function l(){if(!o||r)return;let e;try{if(e=new AudioContext,r=e,await e.resume(),e!==r)return;i=qe(e),t()}catch{if(e!==r)return;c(),a=o=!1,s()}}return s(),{stop:c,unlock:l,toggle(){o=!o,o||c(),s()},update(e,t,n){i?.update(e,t,n)}}}var Ye=e((()=>{ye(),pe()}));function Xe(e,t,n,r){let i,a=0,o=0,s=0,c=0;function l(e,n){s=W(e,-1.52,1.52),c=W(n,-1.13,1.1);let r=Math.abs(s)+Math.abs(c)<.002;t.hidden!==r&&(t.hidden=r)}function u(e,t){l(e,t),n()}function d(){i!==void 0&&e.hasPointerCapture(i)&&e.releasePointerCapture(i),i=void 0}e.onpointerdown=t=>{t.isPrimary&&t.button===0&&i===void 0&&(r(),i=t.pointerId,a=t.clientX,o=t.clientY,e.setPointerCapture(i))},e.onpointermove=t=>{if(i!==t.pointerId)return;let n=1.31/Math.max(320,Math.min(e.clientHeight,e.clientWidth));u(s-(t.clientX-a)*n,c-(t.clientY-o)*n),a=t.clientX,o=t.clientY};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>{i===e.pointerId&&d()});window.addEventListener(`blur`,d);let f=()=>{d(),u(0,0)};return t.onclick=f,{reset:f,end:d,apply:l,offset:()=>[s,c],key(e){switch(e){case`Home`:return f();case`ArrowLeft`:return u(s+.07,c);case`ArrowRight`:return u(s-.07,c);case`ArrowUp`:return u(s,c+.06);case`ArrowDown`:return u(s,c-.06)}}}}var Ze=e((()=>{U()}));t((()=>{Ke(),We(),U(),Ye(),Ze();var e=e=>document.getElementById(e),t=e(`bay`),n=e(`loading`),r=new URLSearchParams(location.search),i=matchMedia(`(prefers-reduced-motion: reduce)`),a=e(`play`),o=e(`walk`),s=e(`clockline`),c=document.querySelector(`time`),l=document.querySelectorAll(`nav button`),u=document.querySelectorAll(`[data-start]`),d=document.body.classList;async function f(){let f=!r.has(`t`),m=re(f?14:Number(r.get(`t`)),!f&&r.has(`run`)&&!i.matches,Y),h=m.time()<-124?Y:K;s.min=String(h),e(`chapters`).classList.toggle(`extended`,h<K);let g=e=>100*(e-h)/(74-h)+`%`,_=Be(r.get(`view`)),v=0,y=new AbortController,b=0,x=0,S=0,C=!1,w=await Ge(t,A,y.signal);_===`panorama`&&await w.loadPainting();let T=e(`listen`),E=Je(T,A,!m.playing),D=Xe(t,e(`recenter`),A,O);function O(){clearTimeout(S),d.remove(`hidden`,`quiet`),m.playing&&!i.matches&&!document.querySelector(`#watch :focus-visible`)&&(S=window.setTimeout(()=>d.add(`quiet`),2900))}function ee(){clearTimeout(S),d.remove(`quiet`),d.add(`hidden`)}function k(){let e=f?`Watch launch`:m.playing?`Pause`:m.time()===74?`Replay`:`Play`,t=a.querySelector(`span`);t.textContent!==e&&(t.textContent=e),d.toggle(`playing`,m.playing)}function A(){b=2,te()}function te(){x||C||document.hidden||(x=requestAnimationFrame(F))}function j(){for(let e of l)e.setAttribute(`aria-pressed`,String(e.dataset.view===_));t.setAttribute(`aria-label`,Ue[_]+` view of Cascadia over Elliott Bay. Drag to look around or use the arrow keys.`)}let M=NaN,N=``;function P(e){o.href=`../?pier&midnight=`+e.toFixed(2)+(m.playing?``:`&hold`)}function F(){if(x=0,C||document.hidden)return;let t=m.time(),n=w.draw(_,t,...D.offset());if(D.apply(n.turn,n.tilt),E.update(t,m.playing,_),s.value=String(t),e(`line`).style.setProperty(`--done`,g(t)),Math.floor(t)!==M){m.playing&&P(t),M=Math.floor(t);let n=se(t);c.textContent=n,s.setAttribute(`aria-valuetext`,n+` · `+de(t));for(let e of u){let n=Number(e.dataset.start),r=Number(e.nextElementSibling?.dataset.start??75);e.setAttribute(`aria-current`,String(t>=n&&t<r))}let r=ce(t);r!==N&&(e(`subtitle`).textContent=r,N=r)}m.playing&&o.hasAttribute(`href`)||P(t),k(),!e(`watch`).hidden&&!m.playing&&d.contains(`quiet`)&&O(),(m.playing||--b>0)&&te()}function I(e,t=!1){f=!1,m.seek(e,t),t&&E.unlock(),O(),A()}function L(){let e=!m.playing,t=f||m.time()===74?-9:m.time();f&&D.reset(),I(t,e)}async function R(e){let t=++v;if(n.hidden=!0,!(e===_||C)){if(e===`panorama`){n.textContent=`Opening Pier 57…`,n.hidden=!1;try{await w.loadPainting()}catch{t===v&&(n.textContent=`The painting could not load. Select Panorama to retry.`,n.hidden=!1);return}}t!==v||C||(_=e,n.hidden=!0,j(),D.reset(),O())}}a.onclick=L,o.onclick=()=>P(m.time()),T.onclick=()=>{E.toggle(),m.playing&&E.unlock(),O(),A()},e(`hide`).onclick=ee;for(let e of l)e.onclick=()=>void R(Be(e.dataset.view));for(let e of u){let t=Number(e.dataset.start);e.style.setProperty(`--at`,g(t)),e.onclick=()=>I(t,m.playing||!i.matches)}let z,B=!1;s.onpointerdown=e=>{e.isPrimary&&e.button===0&&z===void 0&&(z=e.pointerId,B=m.playing,I(m.time()))},s.oninput=()=>I(s.valueAsNumber);let ne=e=>{z===e.pointerId&&(z=void 0,B&&e.type===`pointerup`&&I(s.valueAsNumber,!0),B=!1)};window.addEventListener(`pointerup`,ne),window.addEventListener(`pointercancel`,ne),window.addEventListener(`blur`,()=>{z=void 0,B=!1}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&!d.contains(`hidden`)&&m.playing&&O()}),document.addEventListener(`keydown`,e=>{if(!(e.metaKey||e.altKey||e.ctrlKey||C)){if(e.key===`Tab`||e.key===`Escape`)O();else{if(e.key===`Home`||e.key.startsWith(`Arrow`)){if(e.target===s)return;e.preventDefault(),D.key(e.code),O()}e.repeat||(e.code===`KeyH`&&(d.contains(`hidden`)?O():ee()),e.code===`KeyM`&&T.click(),(e.code===`KeyK`||e.code===`Space`&&!(e.target instanceof HTMLButtonElement))&&(e.preventDefault(),L()),/^[123]$/.test(e.key)&&R(He[Number(e.key)-1]))}}});function V(){D.end(),B=!1,z=void 0,m.pause(),E.stop(),k(),O()}document.addEventListener(`visibilitychange`,()=>{document.hidden?V():A()}),i.addEventListener(`change`,()=>{i.matches&&V(),A()}),window.addEventListener(`resize`,()=>{D.end(),C||(w.resize(),A())}),window.addEventListener(`pagehide`,e=>{V(),e.persisted||(cancelAnimationFrame(x),y.abort())}),window.addEventListener(`pageshow`,A),t.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),C=!0,v++,V(),y.abort(),n.textContent=`Restoring the view…`,e(`watch`).hidden=!0,n.hidden=!1}),t.addEventListener(`webglcontextrestored`,async()=>{y=new AbortController;let{signal:r}=y;try{let i=await Ge(t,A,r);if(_===`panorama`&&await i.loadPainting(),r.aborted)return;w=i,C=!1,e(`watch`).hidden=!1,n.hidden=!0,w.resize(),A()}catch(e){r.aborted||p(e)}}),j(),F(),n.hidden=!0,e(`watch`).hidden=!1,A()}function p(e){console.error(e),n.hidden=!1,n.textContent=`The departure could not load. Check WebGL 2 support and reload.`}f().catch(p)}))();