import{n as e,t}from"./rolldown-runtime-XkEPn9q7.js";import{n,r,t as i}from"./analytics-TFV36oj8.js";import{n as a,t as o}from"./air-traffic-MbaV04LN.js";import{Bt as s,Dt as c,F as l,I as u,N as d,Rt as f,T as p,Xt as m,ct as h,en as g,ft as _,in as v,lt as y,n as b,ot as x,r as S,rn as C,sn as w,wt as T,zt as E}from"./three-DD_OUfAr.js";import{a as D,c as O,d as k,f as A,i as j,l as ee,n as te,o as M,r as N,s as P,t as F,u as I}from"./sunbreak-Cxdbd4N_.js";import{a as ne,c as L,i as R,l as z,n as B,o as V,r as re,s as H,t as ie}from"./cabin-frame-aN-1JUiT.js";import{n as ae,t as oe}from"./air-routes-CUig2QmG.js";import{n as se,t as U}from"./night-lens-CpY1nICy.js";import{g as ce,h as W}from"./sound-session-BN9s7Bde.js";import{a as G,i as K}from"./tideline-CcDqe8Cc.js";import{_ as q,a as le,b as ue,c as de,d as J,f as fe,g as Y,h as X,i as pe,l as me,m as he,n as ge,o as _e,p as ve,r as ye,s as be,t as xe,u as Se,v as Ce,y as we}from"./signal-BAagJhb5.js";import{n as Te,t as Ee}from"./transit-audio-DNxDlmsK.js";var Z,De=e((()=>{Z={heading:-181,pitch:6.9,fov:54,pan:-.8}}));function Q(e){for(let t=1;t<e.length;t++)if(e[t][0]<=e[t-1][0]||e[t].length!==e[0].length)throw Error(`Flight keys must have matching channels and increasing times`);let t=e.slice(1).map((t,n)=>t.map((r,i)=>(r-e[n][i])/(t[0]-e[n][0]))),n=e.map((e,n)=>e.map((e,r)=>{let i=t[n-1]?.[r]??0,a=t[n]?.[r]??0;return i*a>0?2*i*a/(i+a):0}));return(t,r)=>{let i=0;for(;i<e.length-2&&e[i+1][0]<t;)i++;let a=e[i],o=e[i+1],s=o[0]-a[0],c=x.clamp((t-a[0])/s,0,1),l=1-c,u=c*c*(3-2*c);return a[r]*(1-u)+o[r]*u+s*c*l*(l*n[i][r]-c*n[i+1][r])}}var $,Oe=e((()=>{S(),De(),$=49.25,x.smoothstep,Q([[0,156.15,16.45,218.8,-181,.7,0],[1.2,156.2,18.1,218.72,-181,.7,0],[2.4,157.8,25,216.8,-178,-6,-.8],[4.5,166,47,199,-161,-14,1.4],[6.4,155,68,153,-146,-24,3.8],[8.45,115,72,80,-147,-20,2.5],[10.8,77,53,1,-145,-17,-.6],[12.8,64,34,-71,-148,-15,-1.8],[14.8,55,20,-140,-126,-8,-6],[16,38,13,-169,-92,-5,-9],[17,20,8.3,-172,-56,-3,-7.2],[18,10,5.6,-165,-25,1,-3],[19.38,7.3,4.91,-151,-7,3,-.3],[21.6,8.25,6.15,-124,-5,3.5,-1.8],[23,12.8,8.44,-104,-4,3.7,-2.2],[25.1,22.44,11.8,-80,-15,4.25,-.4],[26.6,27.25,13.9,-64,-23,6.48,.8],[28.4,32.35,17.8,-42,-33,5.72,2.3],[29.7,33.65,21.3,-27,-37,-5.1,3.9],[30.68,31.1,25.4,-14,-25,-11,-.5],[31.95,36.4,32.8,2.5,13.5,-11.8,-6.5],[33.25,56,43,19,51,-12.1,-4.4],[34.72,91,58,39,47,-17,1],[36.4,115,71,82,24,-19,4.7],[38,129,76,129,20,-15.6,-2.2],[39.77,165,66,165,-7,-22.6,-3.3],[41.23,185,52,187,-55,-26.6,4.8],[42.7,181,40,212,-101,-25.6,6.6],[44.04,170,31,221,-140,-14.6,4.9],[45.6,158.5,22,220.7,-170,-.6,1.2],[47,156.24,16.9,218.96,-181,-.1,.1],[48,156.15,16.45,218.8,-181,.7,0]]),Q([[0,.034,0,-.213],[8,.091,-.022,-.174],[16,.041,.01,-.1],[21,.062,.012,-.094],[24.75,.043,-.016,-.217],[26.56,.05,-.006,-.223],[28.6,.116,-.009,-.169],[33,.03,.021,-.153],[41,.049,.006,-.186],[48,.034,0,-.213]]),Q([[0,Z.heading,Z.pitch,Z.fov,Z.pan],[1.2,-181,3.05,54,-.8],[2.4,-185,-8,57,1.35],[4.5,-163,-16,61,1.52],[6.4,-147,-24,63,0],[8.45,-145,-23,63,4.25],[10.8,-136,-18,62,4],[12.8,-148,-13,62,6],[14.8,-126,-8,61,5],[16,-92,-5,60,2],[17,-56,-1,60,3],[18,-25,2,60,3],[19.38,-7,3.72,56,-4],[21.57,-15.2,2.7,56,-11],[22.9,-10.8,3,57,-5.9],[24.3,-10.7,6.15,59.5,-4.25],[25.6,-16.8,9.95,60,-7],[26.9,-25.8,12,60,-9],[28.5,-38.2,8.4,62,-12.5],[29.7,-42,-5.1,62,-3.5],[30.68,-31,-13,61,-2.5],[31.95,12.5,-15,60,2.1],[33.25,52,-15,60,3],[34.72,45,-16,61,1],[36.4,26,-18.3,59,2.6],[38,18,-19,62,1],[39.77,-13,-26,62,-4],[41.23,-61,-30,62,-6],[42.7,-107,-29,61,-3],[44.04,-146,-18,60,-1.7],[45.6,-172,-4,56,-.1],[47,-181,5.5,54,-.8],[48,Z.heading,Z.pitch,Z.fov,Z.pan]]),new v,new v,Q([[5,-195,38,-66,-4],[8,-59,34,-57,2],[10,15,37,-58,6],[11.2,44,38,-68,4],[12.8,53,27.8,-91,0],[14.8,43,18,-148,-7],[16,25,12,-174,-10],[17,11,9,-166,-9],[18,10,8,-149,-4],[19,24,13,-130,3],[20,46,20,-118,7],[22,112,36,-92,1],[27,328,65,-68,0]]),new v,new v})),ke,Ae=e((()=>{ke=`uniform sampler2D bay;\r
uniform bool lit;\r
uniform vec2 size;\r
uniform vec3 ferryLight,rimLight;\r
\r
void main(){\r
  vec3 ray=normalize(sight);\r
  float edge=smoothstep(.16,.66,length(pane-.5));\r
  vec4 film=water(edge);\r
  vec3 tint=mix(vec3(.012,.046,.065),vec3(.08,.042,.018),smoothstep(.68,1.,pane.y));\r
  if(!lit) {\r
    // Keep the moving water without refraction or reflected light.\r
    vec3 plain=mix(tint,vec3(.55,.74,.86),.63*film.z);\r
    gl_FragColor=vec4(plain,.018+edge*.065+.33*film.z);\r
    #include <colorspace_fragment>\r
    return;\r
  }\r
\r
  // The ferry is to starboard. Let its two rows of amber cabin lights\r
  // run out towards the far edge of the pane as we overtake the stern.\r
  vec3 ship=normalize(ferryLight);\r
  float ferry=smoothstep(2.86,5.62,seconds)*(1.-smoothstep(6.3,7.49,seconds));\r
  float window=abs(abs(ray.y-ship.y)-.056);\r
  float rows=exp(-24.*window);\r
  float door=.56+.44*cos(122.*ray.x+11.*seconds);\r
  float right=smoothstep(-.5,.47,-ray.x);\r
  float amber=ferry*(.08+right)*(.44+rows*(.85+.73*door));\r
  float angle=max(0.,dot(ray,normalize(rimLight)));\r
  float wheel=smoothstep(7.21,8.63,seconds)*(1.-smoothstep(13.6,15.34,seconds));\r
  float blue=wheel*(.14+.96*pow(angle,4.))*(.81+.19*cos(1.5*seconds+ray.x*7.));\r
  vec3 signDirection=vec3(157.7,21.1,202.35)-cameraPosition;\r
  float market=(1.-smoothstep(18.,42.,length(signDirection)))*pow(max(0.,dot(ray,normalize(signDirection))),5.);\r
  vec3 glow=vec3(1.,.29,.047)*amber+vec3(.06,.48,1.)*blue+vec3(.24,.018,.009)*market;\r
  float edgeLight=.013+.046*edge;\r
  float alpha=.018+edge*.065+edgeLight*length(glow);\r
  vec3 rgb=tint+glow*.28;\r
  if(film.z>.001) {\r
    // Invert the view through the curved surface. At the edge of the\r
    // image, lose the refracted sample before it can smear the border.\r
    vec2 pixel=gl_FragCoord.xy/size;\r
    vec2 lens=pixel-.111*vec2(size.y/size.x,1.)*film.xy;\r
    float inside=1.-smoothstep(.44,.5,max(abs(lens.x-.5),abs(lens.y-.5)));\r
    vec3 bent=texture2D(bay,clamp(lens,.002,.998)).rgb;\r
    vec3 direct=texture2D(bay,pixel).rgb;\r
    bent=mix(direct,bent,.91*inside);\r
    vec3 source=normalize(signDirection)*market+ship*ferry+normalize(rimLight)*blue;\r
    vec2 key=vec2(ray.x*source.z-ray.z*source.x,ray.y-source.y);\r
    float lip=meniscus(film,key);\r
    vec3 shine=vec3(.34,.54,.72)+2.3*glow+3.25*bent;\r
    vec3 image=bent*max(.045,.72-.51*film.y);\r
    rgb=mix(rgb,image,min(1.,1.63*film.z))+shine*lip;\r
    alpha+=film.z*(.69+.66*lip);\r
  }\r
  gl_FragColor=vec4(rgb,min(.96,alpha)*smoothstep(.092,.41,length(sight)));\r
  #include <colorspace_fragment>\r
}\r
`}));function je(e){let t=[];e.traverse(e=>{e instanceof y&&e.material instanceof s&&e.material.uniforms.glint&&(z(e),t.push(e))});let n=t[0].material,r=new s({side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:n.vertexShader,fragmentShader:L(ke),defines:{COMPACT:navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse), (hover: none)`).matches},uniforms:{lit:{value:!0},seconds:n.uniforms.seconds,pace:n.uniforms.pace,bay:{value:null},size:{value:new C},ferryLight:{value:new v},rimLight:{value:new v}}});for(let e of t)e.material=r;return(e,t,n,i,a,o)=>{let s=r.uniforms;s.lit.value=e,s.bay.value=i,s.size.value.set(a,o),s.ferryLight.value.set(P(t+$)+31,8,-105).sub(n.position),s.rimLight.value.set(14,26,-25).sub(n.position)}}var Me=e((()=>{S(),H(),O(),Oe(),Ae()}));function Ne(e){let t=new g(null),n=new Map,r=[];return e.traverse(e=>{if(!(e instanceof y))return;let i=e.material;if(!(i instanceof _))return;let a=n.get(i);a||(a=i.clone(),a.onBeforeCompile=(e,n)=>{i.onBeforeCompile(e,n),e.uniforms.city=t,e.fragmentShader=`uniform sampler2D city;
uniform mat4 projectionMatrix;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,Fe+`
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>i.customProgramCacheKey()+`-bay`,n.set(i,a)),r.push([e,i,a])}),(e,n)=>{t.value=n;for(let[t,n,i]of r)t.material=e?i:n}}function Pe(e,t){let n=Ne(t),r=new g(1);re(t,r);let i=new p(8448767,1.91);i.position.set(2,4,7);let a=new p(0xfed8ba,1.2);a.position.set(4,3,-4);let o=new u(0x9bf2ff,2633821,1.72),s=new c(0xff982e,0,68),l=new c(2789631,0,66),d=new c(0xffb654,0,85);e.add(t,i,a,o,s,l,d);let f=x.smoothstep;return(e,c,u)=>{r.value=+!!c,n(c,u),i.intensity=c?2.24:1.91,a.intensity=c?.37:1.2,o.intensity=c?.42:1.72;let p=P(e+$);d.position.set(p+38,8,-106),d.intensity=c?2100*(1-f(e,6.83,7.72)):0;let m=Math.atan2(t.position.y-27.2,t.position.x);l.position.set(24.6*Math.cos(m),27.2+24.6*Math.sin(m),-25),l.intensity=c?805*f(e,7.4,9.05):0;let h=t.position.z>103;h?s.position.set(157.7,21.1,202.35):s.position.set(-6,6,-6),s.color.setHex(h?0xff321b:0xff982e),s.intensity=c?h?1310:1800*f(e,13.6,15.36):0}}var Fe,Ie=e((()=>{S(),R(),B(),O(),Oe(),Fe=`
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
  ${ie}
`}));function Le(e,t,n){let r=e.getObjectByName(`rain`);r.visible=!1;let i={lit:{value:!0},t:{value:0},seat:{value:new h},speed:{value:new v},ferry:{value:new v}},a=new y(r.geometry,new s({uniforms:i,blending:2,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`,side:2,forceSinglePass:!0}));return a.name=`Window rain · headlight scatter`,a.frustumCulled=!1,a.renderOrder=1,t.add(a),(e,t,r)=>{i.lit.value=r,n.updateMatrixWorld(),i.seat.value.copy(n.matrixWorld).invert(),i.t.value=e+$,i.speed.value.set(0,0,-t).applyQuaternion(n.quaternion),i.ferry.value.set(P(e+$)+35,9,-103)}}var Re=e((()=>{S(),Oe(),O()}));function ze(e){return Ve.find(t=>t===e)??`taxi`}function Be(e,t,n,r,i,a,o,s){let c=1-Y(.51,1.41,r.aspect),l=1-Y(.44,.8,r.aspect),u=Y(-26,52,t),d=1-Y(-124,-24,t),f=2.1+u*2.28,p=r.position,m=e===`taxi`;if(m){let e=53-99*u,n=42+3.4*Math.cos(u*3.2)+.06*Math.sin(t),r=-49-16*Math.sin(u*Math.PI);p.set(e-29*d,n-5*d,r-11*d)}else e===`wheel`?(K(f,p),p.x+=.29,p.y-=1.36,p.z-=.87):a.localToWorld(p.set(-37.55,4.1,-6.68));let h=p.x-me.x,g=p.z-me.z,_=m?1-Y(-37,-13,t):0,y=m?Y(39,59,t):0,b=Math.atan2(p.x,p.z+25),S=x.lerp(x.lerp(Math.atan2(h,g),b+.41-.2*c,_),b-.37+.18*c,y),C=Math.atan2(n.height+13-p.y,Math.hypot(h,g)),w=Y(14,29,t),T=m?.365:e===`ferry`?.66:.309,E=(C<0?C:Math.tanh(C/T)*T)*(1-Y(26,51,t))-.075*Y(35,53,t),D=x.lerp(E+.003-.07*(1-w),-.128,_+y),O=(1-c)*.048;m&&(i.position.copy(p),i.rotation.set(D*.87+.011,S,-.025*Math.sin(u*7),`YXZ`),p.add(new v(.047,0,-.196).applyQuaternion(i.quaternion)));let k=X(D+s,-1.15,1.3);return o=X(o,-1.54,1.54),r.fov=e===`ferry`?X(x.radToDeg(2*Math.atan(.62/r.aspect)),56,111):m?55+c*17+l*14:62+c*14+l*9,r.rotation.set(k,S+o+O,0,`YXZ`),r.near=.16,r.updateProjectionMatrix(),r.updateMatrixWorld(),{angle:f,turn:o,tilt:k-D}}var Ve,He,Ue=e((()=>{S(),G(),J(),Ce(),Ve=[`taxi`,`wheel`,`ferry`],He={taxi:`Air taxi`,wheel:`Great Wheel`,ferry:`Ferry deck`}}));async function We(e,t){let n=navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse), (hover: none)`).matches,r=await new m().loadAsync(te);t.throwIfAborted();let i=new E;i.fog=new d(1266026,.0034);let a=new p(9820671,1.3);a.position.set(-4,10,6),i.add(a,new u(0xaadfff,7688824,1.7));let h=ee(i),_=D(i),x=i.getObjectByName(`Elliott Bay ferry`),S=k(i,r),C=new l;C.name=`Waterfront air traffic`,i.add(C);let O=o(C,{taxis:[1.55,3.72,5.92].map(e=>({x:-16,y:41,z:16,rx:79,rz:8,rate:.14,phase:e,bank:.08})),ferry:{x:-24,y:74,z:-8,rx:104,rz:13,rate:-.066,phase:.94,bank:.052},couriers:[.1,3.2].map(e=>({x:6,y:27,z:4,rx:51,rz:4,rate:.22,phase:e,bank:.14}))}),A=N(i,n,t),j=pe();j.attach(i);let M=_e(),P=de(n);i.add(P.root);let F=new T(58,1,.16,960),I=new b({canvas:e,depth:!1,antialias:!1});I.info.autoReset=!1;let L=new w(1,1,{colorSpace:f,samples:n?0:Math.min(2,I.capabilities.maxSamples)}),R=se(I,n),z=new E,B=ne(ae(`pier`)),V=je(B.root),re=Pe(z,B.root),H=new c(0xff9a3c,0,13),ie=Le(i,z,B.root);z.add(H);let oe=i.getObjectByName(`rain`),U=z.getObjectByName(`Window rain · headlight scatter`),W=new g(0);if(B.root.traverse(e=>{if(!(e instanceof y&&e.material instanceof s))return;let t=e.material;t.uniforms.ferryLight&&!t.uniforms.burn&&(t.uniforms.burn=W,t.fragmentShader=`uniform float burn;
`+t.fragmentShader.replace(`float edgeLight=`,`
      glow+=burn*vec3(.94,.36,.055)*(.14+.47*edge+.09*cos(36.*pane.x));
      float edgeLight=`))}),U instanceof y){let e=U.material;e.uniforms.burn=W,e.vertexShader=`uniform float burn;
`+e.vertexShader.replace(`light*=`,`light+=vec3(1.6,.77,.14)*burn;light*=`)}let G=new c(0xff9239,0,28);i.add(G),t.addEventListener(`abort`,()=>{L.dispose(),ce(i),ce(z),I.dispose()},{once:!0});let K=-1/0,q=0,le=0,ue,J=!1;function fe(){K=-1/0;let t=Math.max(1,e.clientWidth),r=Math.max(1,e.clientHeight),i=Math.min(devicePixelRatio,Math.sqrt((n?1572864:3359232)/(t*r))),a=Math.round(t*i),o=Math.round(r*i);n&&J||((a!==e.width||o!==e.height)&&I.setSize(a,o,!1),L.setSize(a,o),J=!0),F.aspect=a/o}let Y=new v;function X(e,t,n,r){I.info.reset();let a=Se(t);_(t+47);let o=Be(e,t,a,F,B.root,x,n,r),s=e===`taxi`;oe.visible=!s,U.visible=s,W.value=a.light,M(i,t),P.update(t,a),j.update(P.root.position,a),Y.copy(P.root.position).y=a.height,Y.sub(F.position).normalize(),G.position.copy(F.position).addScaledVector(Y,6),G.intensity=a.light*170,C.visible=t<-38||t>60,O(t+132),h(o.angle,t+132),S(t+132,!0,!1,!1);let c=ue!==e||n!==q||r!==le||t<=K||t-K>=.031;if(A(I,F,t+47,c,!0),c&&(K=t),q=n,le=r,ue=e,!s)return R(i,F),o;let l=t+136;return B.update(0,27.8+Math.sin(t*.25),B.root.position.y,2.05,l),H.intensity=a.light*81,H.position.copy(B.root.position).addScaledVector(Y,3.4),ie(l,2.05,!0),I.setRenderTarget(L),I.render(i,F),I.setRenderTarget(null),z.background=L.texture,re(l,!0,L.texture),V(!0,t,F,L.texture,L.width,L.height),F.near=.024,F.updateProjectionMatrix(),R(z,F),o}return fe(),{resize:fe,draw:X}}var Ge=e((()=>{a(),S(),A(),I(),M(),j(),V(),oe(),U(),W(),Me(),Ie(),Re(),Ue(),be(),J(),le(),ye(),F()}));function Ke(e){let t=ge(e),n=e.createBufferSource(),r=e.createBiquadFilter(),i=e.createGain();i.gain.value=0,n.buffer=Te(e),n.loop=!0,n.connect(r).connect(i).connect(e.destination),n.start();let a=``;return{update(n,o,s){let c=o?s:`pause`;a!==c&&(i.gain.setTargetAtTime(o?{taxi:.16,wheel:.23,ferry:.34}[s]:0,e.currentTime,.028),r.frequency.setTargetAtTime(s===`taxi`?1900:s===`wheel`?3520:8200,e.currentTime,.094),a=c),t.update(n,o,s!==`ferry`)},dispose(){t.dispose(),n.stop(),i.disconnect(),e.close()}}}function qe(e,t,n){let r,i,a=typeof AudioContext<`u`,o=a&&n;function s(){e.setAttribute(`aria-pressed`,String(o)),e.disabled=!a,e.title=a?o?`Mute (M)`:`Enable sound (M)`:`Audio unavailable`,e.setAttribute(`aria-label`,a?`Sound`:`Audio unavailable`)}function c(){i?i.dispose():r&&r.close(),r=void 0,i=void 0}async function l(){if(!o||r)return;let e;try{if(e=new AudioContext,r=e,await e.resume(),e!==r)return;i=Ke(e),t()}catch{if(e!==r)return;c(),a=o=!1,s()}}return s(),{stop:c,unlock:l,toggle(){o=!o,o||c(),s()},update(e,t,n){i?.update(e,t,n)}}}var Je=e((()=>{Ee(),xe()}));function Ye(e,t,n,r){let i,a=0,o=0,s=0,c=0;function l(e,n){s=X(e,-1.52,1.52),c=X(n,-1.13,1.1);let r=Math.abs(s)+Math.abs(c)<.002;t.hidden!==r&&(t.hidden=r)}function u(e,t){l(e,t),n()}function d(){i!==void 0&&e.hasPointerCapture(i)&&e.releasePointerCapture(i),i=void 0}e.onpointerdown=t=>{t.isPrimary&&t.button===0&&i===void 0&&(r(),i=t.pointerId,a=t.clientX,o=t.clientY,e.setPointerCapture(i))},e.onpointermove=t=>{if(i!==t.pointerId)return;let n=1.31/Math.max(320,Math.min(e.clientHeight,e.clientWidth));u(s-(t.clientX-a)*n,c-(t.clientY-o)*n),a=t.clientX,o=t.clientY};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>{i===e.pointerId&&d()});window.addEventListener(`blur`,d);let f=()=>{d(),u(0,0)};return t.onclick=f,{reset:f,end:d,apply:l,offset:()=>[s,c],key(e){switch(e){case`Home`:return f();case`ArrowLeft`:return u(s+.07,c);case`ArrowRight`:return u(s-.07,c);case`ArrowUp`:return u(s,c+.06);case`ArrowDown`:return u(s,c-.06)}}}}var Xe=e((()=>{Ce()}));t((()=>{Ge(),Ue(),Ce(),Je(),Xe(),i(),n(`/world/midnight/`);var e=e=>document.getElementById(e),t=e(`bay`),a=e(`loading`),o=new URLSearchParams(location.search),s=matchMedia(`(prefers-reduced-motion: reduce)`),c=e(`play`),l=e(`walk`),u=e(`clockline`),d=document.querySelector(`time`),f=document.querySelectorAll(`nav button`),p=document.querySelectorAll(`[data-start]`),m=document.body.classList;async function h(){let n=!o.has(`t`),i=ve(n?14:Number(o.get(`t`)),!n&&o.has(`run`)&&!s.matches,he),h=i.time()<-124?he:q;u.min=String(h),e(`chapters`).classList.toggle(`extended`,h<q);let _=e=>100*(e-h)/(74-h)+`%`,v=ze(o.get(`view`)),y=new AbortController,b=0,x=0,S=0,C=!1,w=await We(t,y.signal),T=e(`listen`),E=qe(T,j,!i.playing),D=Ye(t,e(`recenter`),j,O);function O(){clearTimeout(S),m.remove(`hidden`,`quiet`),i.playing&&!s.matches&&!document.querySelector(`#watch :focus-visible`)&&(S=window.setTimeout(()=>m.add(`quiet`),2900))}function k(){clearTimeout(S),m.remove(`quiet`),m.add(`hidden`)}function A(){let e=n?`Watch launch`:i.playing?`Pause`:i.time()===74?`Replay`:`Play`,t=c.querySelector(`span`);t.textContent!==e&&(t.textContent=e),m.toggle(`playing`,i.playing)}function j(){b=2,ee()}function ee(){x||C||document.hidden||(x=requestAnimationFrame(F))}function te(){for(let e of f)e.setAttribute(`aria-pressed`,String(e.dataset.view===v));t.setAttribute(`aria-label`,He[v]+` view of Cascadia over Elliott Bay. Drag to look around or use the arrow keys.`)}let M=NaN,N=``;function P(e){l.href=`../?pier&midnight=`+e.toFixed(2)+(i.playing?``:`&hold`)}function F(){if(x=0,C||document.hidden)return;let t=i.time(),n=w.draw(v,t,...D.offset());if(D.apply(n.turn,n.tilt),E.update(t,i.playing,v),u.value=String(t),e(`line`).style.setProperty(`--done`,_(t)),Math.floor(t)!==M){i.playing&&P(t),M=Math.floor(t);let n=we(t);d.textContent=n,u.setAttribute(`aria-valuetext`,n+` · `+fe(t));for(let e of p){let n=Number(e.dataset.start),r=Number(e.nextElementSibling?.dataset.start??75);e.setAttribute(`aria-current`,String(t>=n&&t<r))}let r=ue(t);r!==N&&(e(`subtitle`).textContent=r,N=r)}i.playing&&l.hasAttribute(`href`)||P(t),A(),!e(`watch`).hidden&&!i.playing&&m.contains(`quiet`)&&O(),(i.playing||--b>0)&&ee()}function I(e,t=!1){n=!1,i.seek(e,t),t&&E.unlock(),O(),j()}function ne(){let e=!i.playing,t=n||i.time()===74?-9:i.time();n&&D.reset(),I(t,e)}function L(e){e===v||C||(v=e,te(),D.reset(),O())}c.onclick=ne,l.onclick=()=>{P(i.time()),r({name:`Walk in 3D`})},T.onclick=()=>{E.toggle(),i.playing&&E.unlock(),O(),j()},e(`hide`).onclick=k;for(let e of f)e.onclick=()=>L(ze(e.dataset.view));for(let e of p){let t=Number(e.dataset.start);e.style.setProperty(`--at`,_(t)),e.onclick=()=>I(t,i.playing||!s.matches)}let R,z=!1;u.onpointerdown=e=>{e.isPrimary&&e.button===0&&R===void 0&&(R=e.pointerId,z=i.playing,I(i.time()))},u.oninput=()=>I(u.valueAsNumber);let B=e=>{R===e.pointerId&&(R=void 0,z&&e.type===`pointerup`&&I(u.valueAsNumber,!0),z=!1)};window.addEventListener(`pointerup`,B),window.addEventListener(`pointercancel`,B),window.addEventListener(`blur`,()=>{R=void 0,z=!1}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&!m.contains(`hidden`)&&i.playing&&O()}),document.addEventListener(`keydown`,e=>{if(!(e.metaKey||e.altKey||e.ctrlKey||C)){if(e.key===`Tab`||e.key===`Escape`)O();else{if(e.key===`Home`||e.key.startsWith(`Arrow`)){if(e.target===u)return;e.preventDefault(),D.key(e.code),O()}e.repeat||(e.code===`KeyH`&&(m.contains(`hidden`)?O():k()),e.code===`KeyM`&&T.click(),(e.code===`KeyK`||e.code===`Space`&&!(e.target instanceof HTMLButtonElement))&&(e.preventDefault(),ne()),/^[123]$/.test(e.key)&&L(Ve[Number(e.key)-1]))}}});function V(){D.end(),z=!1,R=void 0,i.pause(),E.stop(),A(),O()}document.addEventListener(`visibilitychange`,()=>{document.hidden?V():j()}),s.addEventListener(`change`,()=>{s.matches&&V(),j()}),window.addEventListener(`resize`,()=>{D.end(),C||(w.resize(),j())}),window.addEventListener(`pagehide`,e=>{V(),e.persisted||(cancelAnimationFrame(x),y.abort())}),window.addEventListener(`pageshow`,j),t.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),C=!0,V(),y.abort(),a.textContent=`Restoring the view…`,e(`watch`).hidden=!0,a.hidden=!1}),t.addEventListener(`webglcontextrestored`,async()=>{y=new AbortController;let{signal:n}=y;try{let r=await We(t,n);if(n.aborted)return;w=r,C=!1,e(`watch`).hidden=!1,a.hidden=!0,w.resize(),j()}catch(e){n.aborted||g(e)}}),te(),F(),a.hidden=!0,e(`watch`).hidden=!1,j()}function g(e){console.error(e),a.hidden=!1,a.textContent=`The departure could not load. Check WebGL 2 support and reload.`}h().catch(g)}))();