import{n as e,t}from"./rolldown-runtime-XkEPn9q7.js";import"./taxi-stop-DF8pTXbC.js";import{n,t as r}from"./air-traffic-CPRYhGcC.js";import{$t as i,Dt as a,F as o,I as s,Lt as c,N as l,Rt as u,T as d,Yt as f,ct as p,ft as m,lt as h,n as g,nn as _,on as v,ot as y,r as b,rn as x,wt as S,zt as C}from"./three-wF71lUfW.js";import{a as w,c as T,d as E,f as D,i as O,l as k,n as A,o as j,r as ee,s as M,t as N,u as P}from"./sunbreak-BMU_aoRb.js";import{a as te,c as F,i as I,l as L,n as R,o as z,r as B,s as V,t as ne}from"./cabin-frame-MUBQ-fR9.js";import{n as re,t as ie}from"./air-routes-6nWM82qL.js";import{n as ae,t as H}from"./night-lens-Crg2CQh0.js";import{A as oe,B as se,C as ce,D as le,E as ue,F as U,I as W,L as G,M as K,N as q,O as J,P as Y,S as de,T as fe,b as pe,j as X,k as me,n as he,t as ge,w as _e,x as ve,z as ye}from"./signal-PlRz4dqe.js";import{a as be,i as xe}from"./tideline-CqnH_h76.js";import{n as Se,t as Ce}from"./transit-audio-B3DM-ZJn.js";var Z,we=e((()=>{Z={heading:-181,pitch:6.9,fov:54,pan:-.8}}));function Q(e){for(let t=1;t<e.length;t++)if(e[t][0]<=e[t-1][0]||e[t].length!==e[0].length)throw Error(`Flight keys must have matching channels and increasing times`);let t=e.slice(1).map((t,n)=>t.map((r,i)=>(r-e[n][i])/(t[0]-e[n][0]))),n=e.map((e,n)=>e.map((e,r)=>{let i=t[n-1]?.[r]??0,a=t[n]?.[r]??0;return i*a>0?2*i*a/(i+a):0}));return(t,r)=>{let i=0;for(;i<e.length-2&&e[i+1][0]<t;)i++;let a=e[i],o=e[i+1],s=o[0]-a[0],c=y.clamp((t-a[0])/s,0,1),l=1-c,u=c*c*(3-2*c);return a[r]*(1-u)+o[r]*u+s*c*l*(l*n[i][r]-c*n[i+1][r])}}var $,Te=e((()=>{b(),we(),$=49.25,y.smoothstep,Q([[0,156.15,16.45,218.8,-181,.7,0],[1.2,156.2,18.1,218.72,-181,.7,0],[2.4,157.8,25,216.8,-178,-6,-.8],[4.5,166,47,199,-161,-14,1.4],[6.4,155,68,153,-146,-24,3.8],[8.45,115,72,80,-147,-20,2.5],[10.8,77,53,1,-145,-17,-.6],[12.8,64,34,-71,-148,-15,-1.8],[14.8,55,20,-140,-126,-8,-6],[16,38,13,-169,-92,-5,-9],[17,20,8.3,-172,-56,-3,-7.2],[18,10,5.6,-165,-25,1,-3],[19.38,7.3,4.91,-151,-7,3,-.3],[21.6,8.25,6.15,-124,-5,3.5,-1.8],[23,12.8,8.44,-104,-4,3.7,-2.2],[25.1,22.44,11.8,-80,-15,4.25,-.4],[26.6,27.25,13.9,-64,-23,6.48,.8],[28.4,32.35,17.8,-42,-33,5.72,2.3],[29.7,33.65,21.3,-27,-37,-5.1,3.9],[30.68,31.1,25.4,-14,-25,-11,-.5],[31.95,36.4,32.8,2.5,13.5,-11.8,-6.5],[33.25,56,43,19,51,-12.1,-4.4],[34.72,91,58,39,47,-17,1],[36.4,115,71,82,24,-19,4.7],[38,129,76,129,20,-15.6,-2.2],[39.77,165,66,165,-7,-22.6,-3.3],[41.23,185,52,187,-55,-26.6,4.8],[42.7,181,40,212,-101,-25.6,6.6],[44.04,170,31,221,-140,-14.6,4.9],[45.6,158.5,22,220.7,-170,-.6,1.2],[47,156.24,16.9,218.96,-181,-.1,.1],[48,156.15,16.45,218.8,-181,.7,0]]),Q([[0,.034,0,-.213],[8,.091,-.022,-.174],[16,.041,.01,-.1],[21,.062,.012,-.094],[24.75,.043,-.016,-.217],[26.56,.05,-.006,-.223],[28.6,.116,-.009,-.169],[33,.03,.021,-.153],[41,.049,.006,-.186],[48,.034,0,-.213]]),Q([[0,Z.heading,Z.pitch,Z.fov,Z.pan],[1.2,-181,3.05,54,-.8],[2.4,-185,-8,57,1.35],[4.5,-163,-16,61,1.52],[6.4,-147,-24,63,0],[8.45,-145,-23,63,4.25],[10.8,-136,-18,62,4],[12.8,-148,-13,62,6],[14.8,-126,-8,61,5],[16,-92,-5,60,2],[17,-56,-1,60,3],[18,-25,2,60,3],[19.38,-7,3.72,56,-4],[21.57,-15.2,2.7,56,-11],[22.9,-10.8,3,57,-5.9],[24.3,-10.7,6.15,59.5,-4.25],[25.6,-16.8,9.95,60,-7],[26.9,-25.8,12,60,-9],[28.5,-38.2,8.4,62,-12.5],[29.7,-42,-5.1,62,-3.5],[30.68,-31,-13,61,-2.5],[31.95,12.5,-15,60,2.1],[33.25,52,-15,60,3],[34.72,45,-16,61,1],[36.4,26,-18.3,59,2.6],[38,18,-19,62,1],[39.77,-13,-26,62,-4],[41.23,-61,-30,62,-6],[42.7,-107,-29,61,-3],[44.04,-146,-18,60,-1.7],[45.6,-172,-4,56,-.1],[47,-181,5.5,54,-.8],[48,Z.heading,Z.pitch,Z.fov,Z.pan]]),new x,new x,Q([[5,-195,38,-66,-4],[8,-59,34,-57,2],[10,15,37,-58,6],[11.2,44,38,-68,4],[12.8,53,27.8,-91,0],[14.8,43,18,-148,-7],[16,25,12,-174,-10],[17,11,9,-166,-9],[18,10,8,-149,-4],[19,24,13,-130,3],[20,46,20,-118,7],[22,112,36,-92,1],[27,328,65,-68,0]]),new x,new x})),Ee,De=e((()=>{Ee=`uniform sampler2D bay;
uniform bool lit;
uniform vec2 size;
uniform vec3 ferryLight,rimLight;

void main(){
  vec3 ray=normalize(sight);
  float edge=smoothstep(.16,.66,length(pane-.5));
  vec4 film=water(edge);
  vec3 tint=mix(vec3(.012,.046,.065),vec3(.08,.042,.018),smoothstep(.68,1.,pane.y));
  if(!lit) {
    // Keep the moving water without refraction or reflected light.
    vec3 plain=mix(tint,vec3(.55,.74,.86),.63*film.z);
    gl_FragColor=vec4(plain,.018+edge*.065+.33*film.z);
    #include <colorspace_fragment>
    return;
  }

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
  float edgeLight=.013+.046*edge;
  float alpha=.018+edge*.065+edgeLight*length(glow);
  vec3 rgb=tint+glow*.28;
  if(film.z>.001) {
    // Invert the view through the curved surface. At the edge of the
    // image, lose the refracted sample before it can smear the border.
    vec2 pixel=gl_FragCoord.xy/size;
    vec2 lens=pixel-.111*vec2(size.y/size.x,1.)*film.xy;
    float inside=1.-smoothstep(.44,.5,max(abs(lens.x-.5),abs(lens.y-.5)));
    vec3 bent=texture2D(bay,clamp(lens,.002,.998)).rgb;
    vec3 direct=texture2D(bay,pixel).rgb;
    bent=mix(direct,bent,.91*inside);
    vec3 source=normalize(signDirection)*market+ship*ferry+normalize(rimLight)*blue;
    vec2 key=vec2(ray.x*source.z-ray.z*source.x,ray.y-source.y);
    float lip=meniscus(film,key);
    vec3 shine=vec3(.34,.54,.72)+2.3*glow+3.25*bent;
    vec3 image=bent*max(.045,.72-.51*film.y);
    rgb=mix(rgb,image,min(1.,1.63*film.z))+shine*lip;
    alpha+=film.z*(.69+.66*lip);
  }
  gl_FragColor=vec4(rgb,min(.96,alpha)*smoothstep(.092,.41,length(sight)));
  #include <colorspace_fragment>
}
`}));function Oe(e){let t=[];e.traverse(e=>{e instanceof h&&e.material instanceof C&&e.material.uniforms.glint&&(L(e),t.push(e))});let n=t[0].material,r=new C({side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:n.vertexShader,fragmentShader:F(Ee),defines:{COMPACT:navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse), (hover: none)`).matches},uniforms:{lit:{value:!0},seconds:n.uniforms.seconds,pace:n.uniforms.pace,bay:{value:null},size:{value:new _},ferryLight:{value:new x},rimLight:{value:new x}}});for(let e of t)e.material=r;return(e,t,n,i,a,o)=>{let s=r.uniforms;s.lit.value=e,s.bay.value=i,s.size.value.set(a,o),s.ferryLight.value.set(M(t+$)+31,8,-105).sub(n.position),s.rimLight.value.set(14,26,-25).sub(n.position)}}var ke=e((()=>{b(),V(),T(),Te(),De()}));function Ae(e){let t=new i(null),n=new Map,r=[];return e.traverse(e=>{if(!(e instanceof h))return;let i=e.material;if(!(i instanceof m))return;let a=n.get(i);a||(a=i.clone(),a.onBeforeCompile=(e,n)=>{i.onBeforeCompile(e,n),e.uniforms.city=t,e.fragmentShader=`uniform sampler2D city;
uniform mat4 projectionMatrix;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,Me+`
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>i.customProgramCacheKey()+`-bay`,n.set(i,a)),r.push([e,i,a])}),(e,n)=>{t.value=n;for(let[t,n,i]of r)t.material=e?i:n}}function je(e,t){let n=Ae(t),r=new i(1);B(t,r);let o=new d(8448767,1.91);o.position.set(2,4,7);let c=new d(0xfed8ba,1.2);c.position.set(4,3,-4);let l=new s(0x9bf2ff,2633821,1.72),u=new a(0xff982e,0,68),f=new a(2789631,0,66),p=new a(0xffb654,0,85);e.add(t,o,c,l,u,f,p);let m=y.smoothstep;return(e,i,a)=>{r.value=+!!i,n(i,a),o.intensity=i?2.24:1.91,c.intensity=i?.37:1.2,l.intensity=i?.42:1.72;let s=M(e+$);p.position.set(s+38,8,-106),p.intensity=i?2100*(1-m(e,6.83,7.72)):0;let d=Math.atan2(t.position.y-27.2,t.position.x);f.position.set(24.6*Math.cos(d),27.2+24.6*Math.sin(d),-25),f.intensity=i?805*m(e,7.4,9.05):0;let h=t.position.z>103;h?u.position.set(157.7,21.1,202.35):u.position.set(-6,6,-6),u.color.setHex(h?0xff321b:0xff982e),u.intensity=i?h?1310:1800*m(e,13.6,15.36):0}}var Me,Ne=e((()=>{b(),I(),R(),T(),Te(),Me=`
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
  float railAmount=1.;
  vec3 railReflection=reflected;
  ${ne}
`}));function Pe(e,t,n){let r=e.getObjectByName(`rain`);r.visible=!1;let i={lit:{value:!0},t:{value:0},seat:{value:new p},speed:{value:new x},ferry:{value:new x}},a=new h(r.geometry,new C({uniforms:i,blending:2,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`,side:2,forceSinglePass:!0}));return a.name=`Window rain · headlight scatter`,a.frustumCulled=!1,a.renderOrder=1,t.add(a),(e,t,r)=>{i.lit.value=r,n.updateMatrixWorld(),i.seat.value.copy(n.matrixWorld).invert(),i.t.value=e+$,i.speed.value.set(0,0,-t).applyQuaternion(n.quaternion),i.ferry.value.set(M(e+$)+35,9,-103)}}var Fe=e((()=>{b(),Te(),T()}));function Ie(e){return Re.find(t=>t===e)??`taxi`}function Le(e,t,n,r,i,a,o,s){let c=1-q(.51,1.41,r.aspect),l=1-q(.44,.8,r.aspect),u=q(-26,52,t),d=1-q(-124,-24,t),f=2.1+u*2.28,p=r.position,m=e===`taxi`;if(m){let e=53-99*u,n=42+3.4*Math.cos(u*3.2)+.06*Math.sin(t),r=-49-16*Math.sin(u*Math.PI);p.set(e-29*d,n-5*d,r-11*d)}else e===`wheel`?(xe(f,p),p.x+=.29,p.y-=1.36,p.z-=.87):a.localToWorld(p.set(-37.55,4.1,-6.68));let h=p.x-ue.x,g=p.z-ue.z,_=m?1-q(-37,-13,t):0,v=m?q(39,59,t):0,b=Math.atan2(p.x,p.z+25),S=y.lerp(y.lerp(Math.atan2(h,g),b+.41-.2*c,_),b-.37+.18*c,v),C=Math.atan2(n.height+13-p.y,Math.hypot(h,g)),w=q(14,29,t),T=m?.365:e===`ferry`?.66:.309,E=(C<0?C:Math.tanh(C/T)*T)*(1-q(26,51,t))-.075*q(35,53,t),D=y.lerp(E+.003-.07*(1-w),-.128,_+v),O=(1-c)*.048;m&&(i.position.copy(p),i.rotation.set(D*.87+.011,S,-.025*Math.sin(u*7),`YXZ`),p.add(new x(.047,0,-.196).applyQuaternion(i.quaternion)));let k=K(D+s,-1.15,1.3);return o=K(o,-1.54,1.54),r.fov=e===`ferry`?K(y.radToDeg(2*Math.atan(.62/r.aspect)),56,111):m?55+c*17+l*14:62+c*14+l*9,r.rotation.set(k,S+o+O,0,`YXZ`),r.near=.16,r.updateProjectionMatrix(),r.updateMatrixWorld(),{angle:f,turn:o,tilt:k-D}}var Re,ze,Be=e((()=>{b(),be(),J(),U(),Re=[`taxi`,`wheel`,`ferry`],ze={taxi:`Air taxi`,wheel:`Great Wheel`,ferry:`Ferry deck`}}));async function Ve(e,t){let n=navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse), (hover: none)`).matches,p=await new f().loadAsync(A);t.throwIfAborted();let m=new u;m.fog=new l(1266026,.0034);let _=new d(9820671,1.3);_.position.set(-4,10,6),m.add(_,new s(0xaadfff,7688824,1.7));let y=k(m),b=w(m),T=m.getObjectByName(`Elliott Bay ferry`),D=E(m,p),O=new o;O.name=`Waterfront air traffic`,m.add(O);let j=r(O,{taxis:[1.55,3.72,5.92].map(e=>({x:-16,y:41,z:16,rx:79,rz:8,rate:.14,phase:e,bank:.08})),ferry:{x:-24,y:74,z:-8,rx:104,rz:13,rate:-.066,phase:.94,bank:.052},couriers:[.1,3.2].map(e=>({x:6,y:27,z:4,rx:51,rz:4,rate:.22,phase:e,bank:.14}))}),M=ee(m,n,t),N=ve();N.attach(m);let P=ce(),F=fe(n);m.add(F.root);let I=new S(58,1,.16,960),L=new g({canvas:e,depth:!1,antialias:!1});L.info.autoReset=!1;let R=new v(1,1,{colorSpace:c,samples:n?0:Math.min(2,L.capabilities.maxSamples)}),z=ae(L,n),B=new u,V=te(re(`pier`)),ne=Oe(V.root),ie=je(B,V.root),H=new a(0xff9a3c,0,13),oe=Pe(m,B,V.root);B.add(H);let ue=m.getObjectByName(`rain`),U=B.getObjectByName(`Window rain · headlight scatter`),W=new i(0);if(V.root.traverse(e=>{if(!(e instanceof h&&e.material instanceof C))return;let t=e.material;t.uniforms.ferryLight&&!t.uniforms.burn&&(t.uniforms.burn=W,t.fragmentShader=`uniform float burn;
`+t.fragmentShader.replace(`float edgeLight=`,`
      glow+=burn*vec3(.94,.36,.055)*(.14+.47*edge+.09*cos(36.*pane.x));
      float edgeLight=`))}),U instanceof h){let e=U.material;e.uniforms.burn=W,e.vertexShader=`uniform float burn;
`+e.vertexShader.replace(`light*=`,`light+=vec3(1.6,.77,.14)*burn;light*=`)}let G=new a(0xff9239,0,28);m.add(G),t.addEventListener(`abort`,()=>{R.dispose(),se(m),se(B),L.dispose()},{once:!0});let K=-1/0,q=0,J=0,Y,de=!1;function pe(){K=-1/0;let t=Math.max(1,e.clientWidth),r=Math.max(1,e.clientHeight),i=Math.min(devicePixelRatio,Math.sqrt((n?1572864:3359232)/(t*r))),a=Math.round(t*i),o=Math.round(r*i);n&&de||((a!==e.width||o!==e.height)&&L.setSize(a,o,!1),R.setSize(a,o),de=!0),I.aspect=a/o}let X=new x;function me(e,t,n,r){L.info.reset();let i=le(t);b(t+47);let a=Le(e,t,i,I,V.root,T,n,r),o=e===`taxi`;ue.visible=!o,U.visible=o,W.value=i.light,P(m,t),F.update(t,i),N.update(F.root.position,i),X.copy(F.root.position).y=i.height,X.sub(I.position).normalize(),G.position.copy(I.position).addScaledVector(X,6),G.intensity=i.light*170,O.visible=t<-38||t>60,j(t+132),y(a.angle,t+132),D(t+132,!0,!1,!1);let s=Y!==e||n!==q||r!==J||t<=K||t-K>=.031;if(M(L,I,t+47,s,!0),s&&(K=t),q=n,J=r,Y=e,!o)return z(m,I),a;let c=t+136;return V.update(0,27.8+Math.sin(t*.25),V.root.position.y,2.05,c),H.intensity=i.light*81,H.position.copy(V.root.position).addScaledVector(X,3.4),oe(c,2.05,!0),L.setRenderTarget(R),L.render(m,I),L.setRenderTarget(null),B.background=R.texture,ie(c,!0,R.texture),ne(!0,t,I,R.texture,R.width,R.height),I.near=.024,I.updateProjectionMatrix(),z(B,I),a}return pe(),{resize:pe,draw:me}}var He=e((()=>{n(),b(),D(),P(),j(),O(),z(),ie(),H(),ye(),ke(),Ne(),Fe(),Be(),_e(),J(),de(),pe(),N()}));function Ue(e){let t=he(e),n=e.createBufferSource(),r=e.createBiquadFilter(),i=e.createGain();i.gain.value=0,n.buffer=Se(e),n.loop=!0,n.connect(r).connect(i).connect(e.destination),n.start();let a=``;return{update(n,o,s){let c=o?s:`pause`;a!==c&&(i.gain.setTargetAtTime(o?{taxi:.16,wheel:.23,ferry:.34}[s]:0,e.currentTime,.028),r.frequency.setTargetAtTime(s===`taxi`?1900:s===`wheel`?3520:8200,e.currentTime,.094),a=c),t.update(n,o,s!==`ferry`)},dispose(){t.dispose(),n.stop(),i.disconnect(),e.close()}}}function We(e,t,n){let r,i,a=typeof AudioContext<`u`,o=a&&n;function s(){e.setAttribute(`aria-pressed`,String(o)),e.disabled=!a,e.title=a?o?`Mute (M)`:`Enable sound (M)`:`Audio unavailable`,e.setAttribute(`aria-label`,a?`Sound`:`Audio unavailable`)}function c(){i?i.dispose():r&&r.close(),r=void 0,i=void 0}async function l(){if(!o||r)return;let e;try{if(e=new AudioContext,r=e,await e.resume(),e!==r)return;i=Ue(e),t()}catch{if(e!==r)return;c(),a=o=!1,s()}}return s(),{stop:c,unlock:l,toggle(){o=!o,o||c(),s()},update(e,t,n){i?.update(e,t,n)}}}var Ge=e((()=>{Ce(),ge()}));function Ke(e,t,n,r){let i,a=0,o=0,s=0,c=0;function l(e,n){s=K(e,-1.52,1.52),c=K(n,-1.13,1.1);let r=Math.abs(s)+Math.abs(c)<.002;t.hidden!==r&&(t.hidden=r)}function u(e,t){l(e,t),n()}function d(){i!==void 0&&e.hasPointerCapture(i)&&e.releasePointerCapture(i),i=void 0}e.onpointerdown=t=>{t.isPrimary&&t.button===0&&i===void 0&&(r(),i=t.pointerId,a=t.clientX,o=t.clientY,e.setPointerCapture(i))},e.onpointermove=t=>{if(i!==t.pointerId)return;let n=1.31/Math.max(320,Math.min(e.clientHeight,e.clientWidth));u(s-(t.clientX-a)*n,c-(t.clientY-o)*n),a=t.clientX,o=t.clientY};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>{i===e.pointerId&&d()});window.addEventListener(`blur`,d);let f=()=>{d(),u(0,0)};return t.onclick=f,{reset:f,end:d,apply:l,offset:()=>[s,c],key(e){switch(e){case`Home`:return f();case`ArrowLeft`:return u(s+.07,c);case`ArrowRight`:return u(s-.07,c);case`ArrowUp`:return u(s,c+.06);case`ArrowDown`:return u(s,c-.06)}}}}var qe=e((()=>{U()}));t((()=>{He(),Be(),U(),Ge(),qe();var e=e=>document.getElementById(e),t=e(`bay`),n=e(`loading`),r=new URLSearchParams(location.search),i=matchMedia(`(prefers-reduced-motion: reduce)`),a=e(`play`),o=e(`walk`),s=e(`clockline`),c=document.querySelector(`time`),l=document.querySelectorAll(`nav button`),u=document.querySelectorAll(`[data-start]`),d=document.body.classList;async function f(){let f=!r.has(`t`),m=oe(f?14:Number(r.get(`t`)),!f&&r.has(`run`)&&!i.matches,X),h=m.time()<-124?X:Y;s.min=String(h),e(`chapters`).classList.toggle(`extended`,h<Y);let g=e=>100*(e-h)/(74-h)+`%`,_=Ie(r.get(`view`)),v=new AbortController,y=0,b=0,x=0,S=!1,C=await Ve(t,v.signal),w=e(`listen`),T=We(w,A,!m.playing),E=Ke(t,e(`recenter`),A,D);function D(){clearTimeout(x),d.remove(`hidden`,`quiet`),m.playing&&!i.matches&&!document.querySelector(`#watch :focus-visible`)&&(x=window.setTimeout(()=>d.add(`quiet`),2900))}function O(){clearTimeout(x),d.remove(`quiet`),d.add(`hidden`)}function k(){let e=f?`Watch launch`:m.playing?`Pause`:m.time()===74?`Replay`:`Play`,t=a.querySelector(`span`);t.textContent!==e&&(t.textContent=e),d.toggle(`playing`,m.playing)}function A(){y=2,j()}function j(){b||S||document.hidden||(b=requestAnimationFrame(te))}function ee(){for(let e of l)e.setAttribute(`aria-pressed`,String(e.dataset.view===_));t.setAttribute(`aria-label`,ze[_]+` view of Cascadia over Elliott Bay. Drag to look around or use the arrow keys.`)}let M=NaN,N=``;function P(e){o.href=`../?pier&midnight=`+e.toFixed(2)+(m.playing?``:`&hold`)}function te(){if(b=0,S||document.hidden)return;let t=m.time(),n=C.draw(_,t,...E.offset());if(E.apply(n.turn,n.tilt),T.update(t,m.playing,_),s.value=String(t),e(`line`).style.setProperty(`--done`,g(t)),Math.floor(t)!==M){m.playing&&P(t),M=Math.floor(t);let n=W(t);c.textContent=n,s.setAttribute(`aria-valuetext`,n+` · `+me(t));for(let e of u){let n=Number(e.dataset.start),r=Number(e.nextElementSibling?.dataset.start??75);e.setAttribute(`aria-current`,String(t>=n&&t<r))}let r=G(t);r!==N&&(e(`subtitle`).textContent=r,N=r)}m.playing&&o.hasAttribute(`href`)||P(t),k(),!e(`watch`).hidden&&!m.playing&&d.contains(`quiet`)&&D(),(m.playing||--y>0)&&j()}function F(e,t=!1){f=!1,m.seek(e,t),t&&T.unlock(),D(),A()}function I(){let e=!m.playing,t=f||m.time()===74?-9:m.time();f&&E.reset(),F(t,e)}function L(e){e===_||S||(_=e,ee(),E.reset(),D())}a.onclick=I,o.onclick=()=>P(m.time()),w.onclick=()=>{T.toggle(),m.playing&&T.unlock(),D(),A()},e(`hide`).onclick=O;for(let e of l)e.onclick=()=>L(Ie(e.dataset.view));for(let e of u){let t=Number(e.dataset.start);e.style.setProperty(`--at`,g(t)),e.onclick=()=>F(t,m.playing||!i.matches)}let R,z=!1;s.onpointerdown=e=>{e.isPrimary&&e.button===0&&R===void 0&&(R=e.pointerId,z=m.playing,F(m.time()))},s.oninput=()=>F(s.valueAsNumber);let B=e=>{R===e.pointerId&&(R=void 0,z&&e.type===`pointerup`&&F(s.valueAsNumber,!0),z=!1)};window.addEventListener(`pointerup`,B),window.addEventListener(`pointercancel`,B),window.addEventListener(`blur`,()=>{R=void 0,z=!1}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&!d.contains(`hidden`)&&m.playing&&D()}),document.addEventListener(`keydown`,e=>{if(!(e.metaKey||e.altKey||e.ctrlKey||S)){if(e.key===`Tab`||e.key===`Escape`)D();else{if(e.key===`Home`||e.key.startsWith(`Arrow`)){if(e.target===s)return;e.preventDefault(),E.key(e.code),D()}e.repeat||(e.code===`KeyH`&&(d.contains(`hidden`)?D():O()),e.code===`KeyM`&&w.click(),(e.code===`KeyK`||e.code===`Space`&&!(e.target instanceof HTMLButtonElement))&&(e.preventDefault(),I()),/^[123]$/.test(e.key)&&L(Re[Number(e.key)-1]))}}});function V(){E.end(),z=!1,R=void 0,m.pause(),T.stop(),k(),D()}document.addEventListener(`visibilitychange`,()=>{document.hidden?V():A()}),i.addEventListener(`change`,()=>{i.matches&&V(),A()}),window.addEventListener(`resize`,()=>{E.end(),S||(C.resize(),A())}),window.addEventListener(`pagehide`,e=>{V(),e.persisted||(cancelAnimationFrame(b),v.abort())}),window.addEventListener(`pageshow`,A),t.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),S=!0,V(),v.abort(),n.textContent=`Restoring the view…`,e(`watch`).hidden=!0,n.hidden=!1}),t.addEventListener(`webglcontextrestored`,async()=>{v=new AbortController;let{signal:r}=v;try{let i=await Ve(t,r);if(r.aborted)return;C=i,S=!1,e(`watch`).hidden=!1,n.hidden=!0,C.resize(),A()}catch(e){r.aborted||p(e)}}),ee(),te(),n.hidden=!0,e(`watch`).hidden=!1,A()}function p(e){console.error(e),n.hidden=!1,n.textContent=`The departure could not load. Check WebGL 2 support and reload.`}f().catch(p)}))();