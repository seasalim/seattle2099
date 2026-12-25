import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{B as t,Bt as n,Et as r,F as i,J as a,N as o,V as s,_ as c,c as l,ct as u,en as d,ft as f,in as p,lt as m,ot as h,r as g,rn as _,sn as v,wt as y,z as b,zt as x}from"./three-DD_OUfAr.js";import{c as S,l as C,m as w,o as T,p as E,r as D,s as O,t as k,u as ee}from"./analytics-TFV36oj8.js";import{a as A,c as j,i as te,l as M,n as N,o as P,r as F,s as I,t as L}from"./cabin-frame-aN-1JUiT.js";import{I as R,L as ne,R as z,_ as re,g as ie,h as B,n as ae,t as oe,z as se}from"./sound-session-BN9s7Bde.js";import{a as ce,r as le}from"./tower-lots-BKhFt6jb.js";import{_ as ue,a as de,c as fe,d as pe,h as me,l as he,n as ge,o as _e,r as ve,s as ye,t as be,v as xe,y as Se}from"./summit-port-Bl8-f6Y8.js";import{n as Ce,t as we}from"./roof-beacon-ClKvv_rE.js";import{a as V,i as Te,n as Ee,r as De,t as Oe}from"./air-routes-CUig2QmG.js";import{n as ke,t as Ae}from"./city-DTWNx3AC.js";import{n as je,t as Me}from"./air-traffic-MbaV04LN.js";import{v as Ne,y as Pe}from"./index-DtUQ4pY4.js";import{n as Fe,t as Ie}from"./transit-audio-DNxDlmsK.js";function Le(e,i,a){let o=new t,s=new r;o.setIndex(s.index),o.setAttribute(`position`,s.getAttribute(`position`)),o.instanceCount=i?480:1040;let c=2099,l=Float32Array.from({length:o.instanceCount*4},()=>((c=Math.imul(c,1664525)+0x3c6ef35f)>>>0)/4294967296);o.setAttribute(`seed`,new b(l,4));let u=new d(new p),f=new n({uniforms:{...a,velocity:u},transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      attribute vec4 seed;
      uniform float seconds,aboard;
      uniform vec3 velocity,glint,spillRGB;
      varying vec2 line;
      varying vec3 light;
      void main(){
        vec3 wind=vec3(1.15,-9.-seed.w*3.,.42);
        vec3 center=(modelMatrix*vec4(0.,-1.2,-8.,1.)).xyz;
        vec3 offset=mod(seed.xyz*13.+wind*seconds-center+6.5,13.)-6.5;
        vec3 p=center+offset;
        vec3 q=(p-modelMatrix[3].xyz)*mat3(modelMatrix);
        float beam=max(0.,-q.z-2.43);
        float radius=length(vec2(abs(q.x)-.65,q.y+.79+.055*beam));
        float cone=1.-smoothstep(.064*beam,.16+.26*beam,radius);
        float fade=smoothstep(0.,.9,beam)*(1.-smoothstep(5.,6.5,length(offset)));
        light=vec3(1.37,1.08,.72)+.54*(glint+spillRGB);
        light*=aboard*cone*fade*(.39+.91*seed.w)/(1.+.021*beam*beam);
        // Orient the exposed streak along its projected motion even when
        // the passenger looks sideways or the taxi is moving vertically.
        vec4 eye=viewMatrix*vec4(p,1.);
        vec3 motion=mat3(viewMatrix)*(wind-velocity)*(.007+.006*seed.x);
        vec2 axis=motion.xy*eye.z-eye.xy*motion.z;
        vec2 across=vec2(-axis.y,axis.x)/max(.001,length(axis));
        eye.xyz+=position.y*motion;
        eye.xy+=across*position.x*(.0064+.00144*length(q));
        line=position.xy*2.;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec2 line;
      varying vec3 light;
      void main(){
        float alpha=(1.-abs(line.x))*(1.-line.y*line.y);
        gl_FragColor=vec4(light,alpha);
        #include <colorspace_fragment>
      }`}),h=new m(o,f);h.name=`Headlight rain`,h.frustumCulled=!1,h.renderOrder=15,h.visible=!1,e.add(h);let g=new p,_=-1/0;return(t,n)=>{let r=n-_;t===0?u.value.setScalar(0):r>0&&r<.2?u.value.subVectors(e.position,g).setLength(t):r!==0&&u.value.set(0,0,-t).applyQuaternion(e.quaternion),g.copy(e.position),_=n,h.visible=a.aboard.value>0}}var Re=e((()=>{g()})),ze,Be=e((()=>{ze=`uniform float aboard;\r
uniform vec3 incoming, glint, spillRay, spillRGB;\r
\r
// These are the same two banks of windows that light the coachwork.\r
// The moving cab changes the bearing, the passenger's gaze does not.\r
float scatter(vec3 ray,vec3 lamp) {\r
  float alignment=max(0.,dot(ray,lamp));\r
  float rows=exp(-28.*abs(abs(ray.y-lamp.y)-.052));\r
  float mullion=.57+.43*cos(98.*(ray.x*lamp.z-ray.z*lamp.x));\r
  return pow(alignment,4.)*(.49+rows*mullion);\r
}\r
\r
void main() {\r
  vec3 ray=normalize(sight);\r
  float edge=smoothstep(.16,.66,length(pane-.5));\r
  vec4 film=water(edge);\r
  vec3 glow=aboard*(glint*scatter(ray,incoming)+spillRGB*scatter(ray,spillRay));\r
  vec3 tint=mix(vec3(.012,.046,.065),vec3(.08,.042,.018),smoothstep(.68,1.,pane.y));\r
  vec3 rgb=tint+.28*glow;\r
  float alpha=.018+.065*edge+(.013+.046*edge)*length(glow);\r
  if(film.z>.001) {\r
    // Bend the light on the water surface. The street and cab share a\r
    // single scene draw, so only the radiance of the signs is refracted.\r
    vec3 slope=vec3(-ray.z*film.x,film.y,ray.x*film.x);\r
    vec3 bent=normalize(ray-.72*slope);\r
    vec3 sources=aboard*(glint*scatter(bent,incoming)+spillRGB*scatter(bent,spillRay));\r
    vec3 sky=mix(vec3(.003,.008,.014),vec3(.067,.17,.232),smoothstep(-.08,.68,bent.y));\r
    float band=exp(-19.*abs(bent.y+.05))*(.57+.43*cos(34.*bent.x+19.*bent.z));\r
    vec3 source=mix(spillRay,incoming,smoothstep(.04,.65,length(glint)));\r
    vec2 key=vec2(ray.x*source.z-ray.z*source.x,ray.y-source.y);\r
    float lip=meniscus(film,key);\r
    vec3 lens=sky+band*vec3(.151,.064,.024)+sources*(.19+.52*band);\r
    vec3 shine=vec3(.36,.58,.74)+1.66*glow+1.39*sources;\r
    rgb=mix(rgb,lens,min(1.,1.63*film.z))+shine*lip;\r
    alpha+=film.z*(.66+.66*lip);\r
  }\r
  gl_FragColor=vec4(rgb,min(.96,alpha)*smoothstep(.092,.41,length(sight)));\r
  #include <colorspace_fragment>\r
}\r
`})),Ve,He=e((()=>{Ve=`// Intersect light arriving at the console and trim with a simple version\r
// of the cab shell. As the bearing changes, the two pillars and the roof\r
// rails cast moving shadows. cabPoint is relative to the seat, even on a\r
// moving wing. The screen and illuminated trim have their own materials.\r
vec3 boxCenter=vec3(0.,-.19,0.);\r
vec3 halfCab=vec3(.955,.61,1.39);\r
vec3 localPoint=cabPoint-boxCenter;\r
vec3 toWall=(halfCab-sign(cabRay)*localPoint)/max(vec3(.001),abs(cabRay));\r
float travel=max(0.,min(toWall.x,min(toWall.y,toWall.z)));\r
vec3 hit=cabPoint+travel*cabRay;\r
float paneHeight=smoothstep(-.59,-.42,hit.y);\r
float roof=1.-smoothstep(.31,.42,hit.y);\r
float pillar=abs(hit.z+.71);\r
float rear=abs(hit.z-.94);\r
float sideGlass=smoothstep(.01,.18,min(pillar,rear))*roof*paneHeight;\r
float frontGlass=(1.-smoothstep(.77,.95,abs(hit.x)))*roof*paneHeight;\r
float skylight=(1.-smoothstep(.61,.77,abs(hit.x)))*(1.-smoothstep(.58,.79,abs(hit.z-.22)));\r
float window=mix(sideGlass,frontGlass,smoothstep(1.22,1.39,abs(hit.z)));\r
window=mix(window,skylight,smoothstep(.32,.42,hit.y));\r
window=mix(.55,window,length(cabRay));\r
\r
// Keep the enamel's warm instrument light under the moving reflections.\r
// Broad city light washes the paint. Narrow highlights trace rolled edges.\r
vec3 eyeRay=normalize(vViewPosition);\r
vec3 clearcoat=reflect(-eyeRay,normal);\r
vec3 beaconView=mat3(viewMatrix)*incoming;\r
vec3 streetView=mat3(viewMatrix)*spillRay;\r
float grazing=pow(1.-clamp(dot(normal,eyeRay),0.,1.),2.);\r
vec3 wash=glint*(.13+max(0.,dot(normal,beaconView)))+spillRGB*(.13+max(0.,dot(normal,streetView)));\r
vec3 gleam=glint*pow(max(0.,dot(clearcoat,beaconView)),9.);\r
gleam+=spillRGB*pow(max(0.,dot(clearcoat,streetView)),12.);\r
vec3 reflected=wash*(.034+.093*grazing+.35*diffuseColor.rgb)+gleam*(.23+.37*grazing);\r
outgoingLight*=1.-aboard*(.32-.13*window);\r
outgoingLight+=aboard*(reflected*(.27+.73*window)+vec3(.003,.026,.04)*grazing);\r
\r
// Reflections of window rows bend over the console and bonnet. Spread\r
// the vertical extent of each row across the brushed finish at grazing.\r
float railAmount=aboard;\r
vec3 railReflection=wash+gleam;\r
// World up in the same view frame as the lights. A glance at the\r
// roof must not carry an entire building's reflection up the bonnet.\r
vec3 cabUp=mat3(viewMatrix)[1];\r
float facingUp=dot(normal,cabUp);\r
if(aboard>0. && panel.z<-1. && facingUp>.05){\r
  vec2 angle=vec2(dot(clearcoat,beaconView),dot(clearcoat,streetView));\r
  vec2 delta=dot(clearcoat,cabUp)-vec2(dot(beaconView,cabUp),dot(streetView,cabUp));\r
  vec2 band=exp(-abs(abs(delta)-.056)*(28.-11.*grazing));\r
  vec2 reflectedRows=band*pow(max(vec2(0.),angle),vec2(4.));\r
  vec3 neon=glint*reflectedRows.x+spillRGB*reflectedRows.y;\r
  float sheen=smoothstep(.05,.64,facingUp)*(.08+.36*grazing);\r
  outgoingLight+=neon*aboard*sheen*(.44+.56*window);\r
}\r
`}));function Ue({origin:e,destination:t}){let n=[];function r(e,t,r){n.push({position:e,tint:new c(t),reach:r})}r(new p(2.7,9.1,-8.65).add(e),0xff4525,26),r(new p(43,67,-53).add(e),7137279,36),t===`pier`?(r(new p(-47,52,-57).add(e),0xffad62,44),r(new p(-2,3.1,-20.73),0xff982e,46)):t===`westlake`?(r(new p(62,124,92).add(e),0xff9669,49),r(new p(2,5.5,-3),0xff9c49,35)):(r(new p(95,102,-67).add(e),0xff9669,51),r(new p(60,12,-61),0xffae63,63));let i=new p,a=new p,o=new c(0xffc189);return(e,t,r,s,c)=>{t.setScalar(0),r.setScalar(0);for(let{position:a,tint:o,reach:s}of n){i.subVectors(a,e);let n=i.lengthSq()/(s*s),c=1/(1+n*n);t.addScaledVector(i.normalize(),c),r.r+=o.r*c,r.g+=o.g*c,r.b+=o.b*c}if(c&&s>14.6&&s<20){c.getWorldDirection(a),c.getWorldPosition(i).addScaledVector(a,5.9).sub(e);let n=i.length();i.normalize();let l=h.smoothstep(s,14.6,15.87)*h.smoothstep(-i.dot(a),0,.68)*.89*(1-h.smoothstep(n,18,52));t.addScaledVector(i,l),r.r+=o.r*l,r.g+=o.g*l,r.b+=o.b*l}t.multiplyScalar(1/Math.max(.35,t.length()))}}function We(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey();e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=`uniform mat4 cabInverse; varying vec3 cabPoint;
`+r.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
         cabPoint=(cabInverse*modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`uniform vec3 incoming, glint, spillRay, spillRGB, cabRay;
       uniform float aboard;
       varying vec3 cabPoint;
      `+r.fragmentShader.replace(`#include <opaque_fragment>`,Ve+`
`+L+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>r+`-cabin`}function Ge(e,t,r){let i=new Set,a=new Set;e.traverse(e=>{e instanceof m&&(e.material instanceof f&&i.add(e.material),e.material instanceof n&&e.material.uniforms.glint&&(M(e),a.add(e.material),e.renderOrder=25))});let[o]=a,{incoming:s,glint:l,seconds:g}=o.uniforms,_=new d(new p),v=new d(new c(0)),y=new d(new p),b=new d(new u),x=new d(0);F(e,x);let S={incoming:s,glint:l,spillRay:_,spillRGB:v,aboard:x};Object.assign(o.uniforms,S),r&&(o.defines.COMPACT=1),o.blending=5,o.blendSrc=204,o.blendDst=205,o.blendSrcAlpha=200,o.blendDstAlpha=205,o.fragmentShader=j(ze);for(let e of i)We(e,{...S,cabRay:y,cabInverse:b});let C=Ue(t),w=Le(e,r,{seconds:g,glint:l,spillRGB:v,aboard:x}),T=h.smoothstep;return(n,r,i,a)=>{x.value=t.cabin(n),C(e.position,_.value,v.value,n,a),b.value.compose(e.position,e.quaternion,e.scale).invert();let o=l.value;y.value.copy(_.value).multiplyScalar(v.value.r+v.value.g+v.value.b).addScaledVector(s.value,o.r+o.g+o.b);let c=T(y.value.length(),0,.65);y.value.transformDirection(b.value).multiplyScalar(c),w(r,i)}}var Ke=e((()=>{g(),I(),te(),Re(),Be(),He(),N()})),qe,Je=e((()=>{qe=`uniform sampler2D grain;\r
uniform float seconds;\r
uniform vec2 pier;\r
varying vec3 p;\r
\r
float line(float d,float radius){\r
  return 1.-smoothstep(radius,radius+clamp(fwidth(d),.08,2.5),abs(d));\r
}\r
float lamp(vec2 offset,vec2 dir,float roughness) {\r
  vec2 sight=offset-cameraPosition.xz;\r
  float along=dot(sight,dir);\r
  float width=abs(dot(sight,vec2(-dir.y,dir.x)));\r
  float range=abs(distance(p.xz,cameraPosition.xz)-along*.82);\r
  return exp(-width/roughness-range*.011)*smoothstep(.0,80.,along);\r
}\r
void main(){\r
  vec2 grid=p.xz-pier;\r
  float d=distance(p,cameraPosition);\r
  float noise=texture2D(grain,p.xz*.003).r;\r
  vec3 color;\r
  if (grid.y<0.) {\r
    // Break up the reflected pier lights into long wind ripples.\r
    vec2 uv=p.zx*vec2(.016,.003);\r
    float ripple=.55*texture2D(grain,uv+seconds*.016).r+\r
      .45*texture2D(grain,uv*vec2(.38,.81)-seconds*.009).r;\r
    vec2 dir=normalize(p.xz-cameraPosition.xz+vec2(.01));\r
    dir=normalize(dir+vec2(ripple-.5,.0)*.093);\r
    color=mix(vec3(.002,.009,.017),vec3(.014,.07,.109),ripple*noise);\r
    vec3 pool=vec3(.026,.285,.98)*lamp(pier-vec2(0.,61.),dir,14.);\r
    pool+=vec3(.2,.79,.94)*lamp(pier+vec2(208.,-99.),dir,12.);\r
    pool+=vec3(.95,.34,.06)*lamp(pier+vec2(344.,-118.),dir,16.);\r
    pool+=vec3(.07,.41,.84)*lamp(pier+vec2(530.,-72.),dir,19.);\r
    if (pier.x< -500.) {\r
      vec2 ship=vec2(5.-275.*sin(seconds*.014),pier.y-152.);\r
      pool+=vec3(.36,.91,1.)*lamp(ship,dir,19.);\r
    }\r
    pool+=vec3(.072,.29,.34)*pow(max(0.,dot(dir,normalize(vec2(1.,-.72)))),52.);\r
    color+=pool*(.072+.86*smoothstep(.45,.81,ripple));\r
  } else {\r
    // Every curb, headlamp pair and tram line is fixed to the street grid.\r
    vec2 tile=32.*(fract((p.xz+16.)/32.)-.5);\r
    float edge=16.-max(abs(tile.x),abs(tile.y));\r
    bool north=abs(tile.y)>abs(tile.x);\r
    float travel=north?p.x:p.z;\r
    float lane=sign(north?tile.y:tile.x);\r
    float cars=fract(.072*(travel+seconds*11.*lane)+floor((north?p.z:p.x)/32.)*.19);\r
    vec3 tint=lane<0.?vec3(.99,.085,.02):vec3(.64,.86,.98);\r
    color=vec3(.006,.018,.031)*(.46+noise);\r
    color+=tint*(.24*exp(-abs(edge-1.75)*.57)+.95*line(edge-1.75,.46))*smoothstep(.79,.99,cars);\r
    color+=vec3(.72,.36,.106)*line(edge-4.1,.15)*smoothstep(.47,.6,sin(travel*.73));\r
    color+=vec3(.23,.09,.02)*exp(-.27*edge);\r
    color+=vec3(.96,.33,.09)*(.44*line(grid.y-22.,1.1)+line(grid.y-17.,.39));\r
  }\r
  color=mix(color,vec3(.009,.029,.049),smoothstep(330.,615.,d));\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
`}));function Ye(e,t,n){let r=new we,i=new s(new l,ce(e,t),1600);i.name=`Belltown and Denny Triangle`;let a=new u,o=new c,d=91,f=0,p=()=>((d=Math.imul(1664525,d)+0x3c6ef35f)>>>0)/4294967296;function m(e,t,n,s=!1){let c=16+p()*8,l=14+p()*9,u=p(),d=p();function m(n,r,s,c,l,p=0,m=0){i.setMatrixAt(f,a.makeScale(s,r,c).setPosition(e+p,n,t+m)),i.setColorAt(f++,o.setRGB(l,u,d))}let h=n*(d<.55?.64:.84);m(h/2,h,c,l,0),m(h,1,c+.55,l+.55,.51);let g=c*.69,_=(d<.5?-1:1)*c*.14,v=n-h;if(!s&&v>9&&u<.5){let e=Math.sign(_),t=_-e*g*.15;m(h+v/2,v,g*.7,l*.76,0,t),m(h+v*.32,v*.64,g*.3,l*.55,0,_+e*g*.35),m(n+.23,.46,g*.71,l*.77,1,t),m(n+1.43,1.94,g*.36,l*.54,.5,t)}else m((n+h)/2,v,g,l*.8,0,_),m(n+.25,.5,g+.27,l*.8+.27,u<.81?1:.5,_),m(n+1.48,1.96,g*.6,l*.64,.5,_);if(n>81&&r.add(e+_,n+2.39,t,n+14.2),s){for(let e of[-1,1])m(h*.5,h,1.26,1.18,.5,e*(c*.5-.3),-l*.5),m(h*.55,h*.87,.18,.12,1,e*(c*.5-.3),-l*.5-.61),m(n+1.1,2.1,1.9,l*.53,.5,_+e*g*.42);for(let e=12;e<h-4;e+=18)m(e,1.32,c+1.36,l+1.37,.5),m(e-.69,.2,c+1.28,l+1.29,1)}}for(let e=-20;e<=10;e++)for(let t=-11;t<=9;t++){let r=e*32,i=t*32;if(n){if(e<-11||Math.max(Math.abs(e),Math.abs(t))<7||i<-195&&r<4&&r>-201)continue}else if(r<-409&&i<-144||r<0&&Math.abs(i-65)<31||Math.hypot(r-26,i)<323)continue;if(p()<.29)continue;let a=n?i<-196&&Math.abs(r)<120:i<-100&&r>-420&&r<-112;m(r,i,a?17+p()**1.4*66:25+p()**1.6*126,a)}i.count=f,i.computeBoundingSphere(),e.add(i),r.attach(e)}function Xe(e,t,a){let o=new d(0),s=t.destination===`westlake`,c=new _(t.origin.x-155,t.origin.z-167),l=new m(new r(2400,2400).rotateX(-Math.PI/2),new n({uniforms:{seconds:o,grain:{value:a},pier:{value:c}},vertexShader:`
      varying vec3 p;
      void main(){
        p=position;
        p.xz+=vec2(-240.,-130.);
        p.y=-.56;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:qe}));l.name=`Avenues and Elliott Bay`,e.add(l),Ye(e,o,s);let u=new i;u.position.set(c.x,3.67,c.y),e.add(u),ve(u,!0);let f=be(u,new p(0,27,-64),1.12),h=new i,g;if(!s){h.rotation.y=Math.PI/2,h.position.set(225,17.44,c.y-942),e.add(h),g=_e(h,new p);let t=new i;t.position.set(c.x+620,3.67,c.y),e.add(t),ve(t,!1)}let v=new i;e.add(v);let y=s?void 0:fe(v,new p),b=s?void 0:pe(v);return e=>{o.value=e,f(e),g?.(e),y?.(e),b?.(e)}}var Ze=e((()=>{g(),le(),ge(),de(),he(),ye(),Ce(),Je()})),Qe,$e=e((()=>{Qe=`uniform sampler2D grain;\r
uniform mat4 projectionMatrix;\r
uniform float seconds;\r
varying vec3 point;\r
flat varying vec3 center,extent,tint;\r
\r
// Interpolate between decorrelated height slices of the same noise tile.\r
float field(vec3 p) {\r
  vec3 f=fract(p);\r
  f=f*f*(3.-2.*f);\r
  vec2 uv=floor(p.xz)+f.xz+vec2(37.,17.)*floor(p.y)+.5;\r
  return mix(textureLod(grain,uv/256.,0.).r,\r
             textureLod(grain,(uv+vec2(37.,17.))/256.,0.).r,f.y);\r
}\r
void main() {\r
  vec3 ray=normalize(point-cameraPosition);\r
  vec3 o=(cameraPosition-center)/extent;\r
  vec3 v=ray/extent;\r
  float a=dot(v,v);\r
  float b=dot(v,o);\r
  float h=b*b-a*(dot(o,o)-1.);\r
  if(h<=0.)discard;\r
  float nearT=max(3.,(-b-sqrt(h))/a);\r
  float farT=(-b+sqrt(h))/a;\r
  if(farT<=nearT)discard;\r
  float stride=(farT-nearT)/float(STEPS);\r
  vec3 drift=vec3(seconds*.9,-seconds*.12,seconds*.27);\r
  float depth=0.;\r
  vec3 light=vec3(0.);\r
  for(int i=0;i<STEPS;i++){\r
    float d=nearT+(float(i)+.5)*stride;\r
    vec3 p=cameraPosition+ray*d;\r
    vec3 local=(p-center)/extent;\r
    float shape=max(0.,1.-dot(local,local));\r
    float n=field((p-drift)*vec3(.113,.17,.101));\r
    float w=shape*shape*smoothstep(.18,.79,n)*smoothstep(4.,19.,d);\r
    vec3 scatter=mix(vec3(.032,.115,.16),tint*.5,.5-.48*local.y);\r
    light+=scatter*w;\r
    depth+=w;\r
  }\r
  if(depth<.001)discard;\r
  // Depth-test the body of the mist against the scene, including the cab.\r
  vec4 samplePoint=projectionMatrix*viewMatrix*vec4(cameraPosition+ray*mix(nearT,farT,.34),1.);\r
  gl_FragDepth=.5+.5*samplePoint.z/samplePoint.w;\r
  float opacity=(1.-exp(-depth*stride*.019))*(1.-smoothstep(180.,370.,nearT));\r
  gl_FragColor=vec4(light/depth,opacity);\r
  #include <colorspace_fragment>\r
}\r
`}));function et(e,t,r,i){let{x:a,z:o}=t.origin,f=[[a+7,36,o-39,32,9,19,5817051],[a+39,53,o-37,26,11,21,0xf5738a],[a+66,31,o+2,37,12,28,0xffa46d]];t.destination===`center`?f.push([-389,78,-252,79,19,38,6993123],[-307,48,-305,133,24,64,7260125],[-208,98,-282,72,27,53,9353431],[-121,73,-120,86,26,50,0xb27db2],[-75,50,-27,58,16,31,6469330],[44,58,-88,53,18,42,6470359],[112,72,50,79,34,49,0xd87999],[5,104,100,98,32,36,8373722]):t.destination===`westlake`?f.push([-33,69,-210,55,21,60,0xf48362],[-4,77,-148,57,16,46,5359310],[-47,78,-74,34,21,42,6536676],[27,57,-43,33,21,44,0xf38b8d],[-11,23,-11,23,8,17,6204099],[51,30,6,32,12,29,0xffad62]):f.push([109,41,131,46,14,29,6933723],[66,30,96,41,12,34,0xff9262],[123,28,13,39,9,38,7914210],[-14,22,-66,57,15,37,8493501]);let p=new d(0),m=new s(new l(2,2,2),new n({uniforms:{seconds:p,grain:{value:r}},defines:{STEPS:i?4:7},side:1,depthWrite:!1,transparent:!0,vertexShader:`
        varying vec3 point;
        flat varying vec3 center,extent,tint;
        void main(){
          center=instanceMatrix[3].xyz;
          extent=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
          tint=instanceColor;
          point=position*extent+center;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,fragmentShader:Qe}),f.length),h=new u,g=new c;return f.forEach(([e,t,n,r,i,a,o],s)=>{m.setMatrixAt(s,h.makeScale(r,i,a).setPosition(e,t,n)),m.setColorAt(s,g.setHex(o))}),m.name=`Illuminated fog banks`,m.renderOrder=2,e.add(m),e=>{p.value=e}}var tt=e((()=>{g(),$e()}));function nt(){return new n({vertexShader:`
    varying vec2 roof;
    varying vec3 ray;
    void main() {
      roof=position.xz;
      ray=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 roof;
    varying vec3 ray;
    void main(){
      vec2 p=mat2(.9557,.29436,-.29436,.9557)*roof;
      vec2 sheet=p/vec2(.69,4.);
      float rain=fract(sin(dot(floor(sheet),vec2(19.31,63.52)))*8153.41);
      vec2 seam=1.-smoothstep(vec2(0.),vec2(.05,.009)+fwidth(sheet),abs(fract(sheet)-.5));
      float wet=pow(1.-abs(normalize(ray).y),2.);
      vec3 metal=mix(vec3(.008,.024,.033),vec3(.033,.089,.137),wet)*(.69+.55*rain);
      metal+=vec3(.033,.068,.083)*(seam.x+seam.y*.4)*(.36+wet);
      metal+=vec3(.53,.034,.023)*exp(-.33*abs(p.y+7.6)-.075*abs(p.x-4.))*rain;
      metal+=vec3(.028,.19,.23)*exp(-.25*length(p-vec2(26.,-14.)))*(.47+rain);
      gl_FragColor=vec4(mix(metal,vec3(.013,.073,.093),smoothstep(13.,154.,length(ray))),1.);
      #include <colorspace_fragment>
    }`})}function rt(e,t,n=st){let r=[],i=new Map,o=nt();e.traverse(e=>{e instanceof m&&e.name.endsWith(`_coping`)&&(i.set(e,e.material),e.material=o)});let s=new Set([`Seattle skyline`,`Storm ceiling`,`traffic`,`rain`,`steam`,`Rain caught under the work lamps`]);for(let t of e.children)t.visible&&(s.has(t.name)||t instanceof a)&&(r.push(t),t.visible=!1);return e.position.copy(n),t.add(e),()=>{e.removeFromParent(),e.position.set(0,0,0),e.visible=!0;for(let e of r)e.visible=!0;for(let[e,t]of i)e.material=t;o.dispose()}}function it(e,t){let n=new i;n.position.copy(t),e.add(n);let r=new E,a=new E,o=new z,s=1518132,c=3426138,l=0xea8352;r.box(s,21,-6.07,-21,153,12.1,155);for(let e=0;e<5;e++)r.box(c,22,-7.1-e*1.22,-101-e*3.25,143,10,3.28),a.box(e%2?l:7137260,22,-2.07-e*1.22,-102.4-e*3.25,143,.063,.11);for(let e=-48;e<=93;e+=4){for(let t of[-1,1]){let n=-27+t*70;r.box(s,e,-.023,n,3.96,.14,21),a.box(0xa37642,e,.059,n,.092,.015,18)}r.box(c,e,-2.77,-98.7,2.77,1.14,.79),a.box(l,e,-2.76,-99.19,1.75,.53,.37)}for(let e of[-37,33,-79]){for(let t of[-1,1]){r.box(c,20,.128,e+t*5,140,.257,.33),a.box(t<0?0xf57c4d:5160919,20,.267,e+t*5,140,.035,.075);for(let n=-45;n<=89;n+=8)r.tube(c,n,1.8,e+t*5,.079,3.6),a.box(0xffc584,n,3.67,e+t*5,.44,.126,.42),o.add(n,3.63,e+t*5,0xffad62,3.67)}for(let t=-42;t<90;t+=5)a.box(0xbaa775,t,.01,e,2.24,.01,.12)}for(let[e,t,n,i,o]of[[-23,8.16,3,29,9],[32,12.16,8,27,9],[7,6.56,-20,23,9],[31,6.56,-26,21,9],[53,6.56,-31,17,7]]){r.box(s,e,t,n,i,.47,o);for(let o=2;o<i-2;o+=3.2){let l=e-i/2+o;r.box(c,l,t+.48,n+1,2.25,.54,3.16);for(let e=-2;e<=2;e++)a.box(0xffb268,l,t+.769,n+1+e*.541,1.93,.035,.42);r.box(s,l,t+.72,n-2.41,2.46,1.21,1.88);for(let e=-3;e<=3;e++)r.box(c,l+e*.275,t+1.36,n-2.41,.158,.137,1.74)}}r.mesh(n),a.mesh(n,!0),o.attach(n)}function at(e){let t=new i;t.name=`Waterfront air traffic`,e.add(t);let n=[{x:157,y:41,z:197,rx:32,rz:13,rate:.32,bank:.13},{x:139,y:81,z:105,rx:33,rz:4.8,rate:-.31,bank:.083},{x:95,y:52,z:28,rx:72,rz:14,rate:.21,bank:.088},{x:35,y:33,z:-29,rx:69,rz:17,rate:-.17,bank:.095}].flatMap((e,t)=>[.54,2.58,4.7].map(n=>({...e,phase:n+t*1.12})));return Me(t,{taxis:n,ferry:{x:0,y:20,z:-91,rx:148,rz:34,rate:.078,phase:-2.53,bank:.048},couriers:[.25,3.55].map(e=>({x:33,y:16,z:7,rx:21,rz:13,rate:-.51,phase:e,bank:.15}))})}function ot(e,t,n=!1){let r=t?.origin??st,a=Ae(e,r);it(e,r);let o=ne(),s=t?et(e,t,o,n):void 0,c;if(t&&t.destination!==`pier`)c=Xe(e,t,o);else{let t=new i;t.position.z=44,e.add(t),ve(t,!1),c=at(e)}return(e,t)=>{a(e,t.position),s?.(e),c(e)}}var st,ct=e((()=>{g(),R(),Ze(),tt(),De(),ke(),w(),se(),je(),ge(),st=new p(Te.x,Te.y,Te.z)}));function lt(e){let t=16e3,n=16*t,r=e.createBuffer(2,n,t),i=r.getChannelData(0),a=r.getChannelData(1),o=Float32Array.from({length:4096},(e,t)=>Math.sin(t*Math.PI/2048));function s(e,r,s,c,l){let u=Math.round(e*t),d=Math.round(s*t),f=1802240*2**((r-69)/12)/t,p=l===`pad`?6500:123,m=l===`pad`?15200:2600,h=l===`bell`?.999865:l===`bass`?.99996:1,g=l===`bell`?620:140;for(let e=0;e<d;e++){let t=(u+e)%n,r=e*f,s=Math.min(1,e/p,(d-e)/m)*c,_=r+g*o[r*2&4095];i[t]+=o[_&4095]*s,a[t]+=o[_*(l===`pad`?1.0022:1)&4095]*s,c*=h,g*=.9997}}let c=2099;function l(e,r){let s=Math.round(e*t),l=r===0||r===5||r===9,u=r===3||r===10,d=u?.104:r%2==0?.055:.023,f=0,p=37,m=l?.16:0,h=0;for(let e=0;e<5500;e++){c=Math.imul(c,1664525)+0x3c6ef35f>>>0;let t=c/0x80000000-1;f+=.55*(t-f),h+=p,p+=.012*(13.2-p);let r=m*o[h&4095]+d*(t-f+(u?.48*o[e*55&4095]:0)),l=(s+e)%n;i[l]+=r,a[l]+=r,m*=.99895,d*=u?.9984:.995}}[{bass:33,pad:[52,55,60,71],hook:[76,79,83,74,72]},{bass:29,pad:[52,57,60,67],hook:[72,76,79,81,76]},{bass:36,pad:[50,55,59,64],hook:[79,76,71,74,67]},{bass:31,pad:[50,57,59,64],hook:[71,74,81,79,76]}].forEach(({bass:e,pad:t,hook:n},r)=>{let i=4*r;t.forEach(e=>s(i,e,4.8,.028,`pad`));for(let e=0;e<12;e++)l(i+e/3,e);s(i,e,1.59,.087,`bass`),s(i+5/3,e+7,.54,.068,`bass`),s(i+2.33,e,1.08,.076,`bass`),s(i+3.66,e+12,.32,.051,`bass`),n.forEach((e,t)=>s(i+[0,2,4,7,9][t]/3,e,1.85,[.062,.039,.06,.055,.052][t],`bell`))});let u=i.slice();for(let e=0;e<n;e++)i[e]+=u[(e+n-12667)%n]*.12,a[e]+=u[(e+n-8e3)%n]*.22;return r}e((()=>{}));function H(e){let t=new Float32Array(G);return e.forEach((e,n)=>{for(let r=0;r<G;r++)t[r]+=e*pt((n+1)*r)}),t}function ut(e,t){function n(n,r,i,a,o,s){let c=s!==void 0,l=(Math.round(n*U)+W)%W,u=Math.round(i*U),d=U*Math.min(i*.36,c?.54:1.37),f=U*Math.min(i*.37,c?.99:1.63),p=mt(r),m=2**((s??-.06)/12)-1,h=Math.exp(-1/(U*(c?.163:.57))),g=a*Math.sqrt(1-o),_=a*Math.sqrt(1+o),v=(.09+.005*r)*G/U,y=4.85*G/U,b=m,x=r*317&K,S=x+90,C=S-357;for(let n=0;n<u;n++){let i=(l+n)%W,a=J(n/d)*J((u-n)/f),o=q[v*n+r*374&K],s=c?J(n/(U*.98)):0,m=q[y*n+137*o&K],w=p*(1+b+.00149*o+s*(.0042*m-.004*(1-a)));b*=h,x+=w,S+=w*(1.00221+72e-5*o),C+=w*(.99734-53e-5*o);let T=a*(.86+.106*o+.029*m)*(c?1.03-.27*J(n/u):1),E=c?ht[x&K]+T*T*(gt[x&K]-ht[x&K])*.83:vt[x&K],D=c?ht:vt,O=E*.58+(c?0:.082*q[S*2.003&K]);e[i]+=g*T*(O+.33*D[S&K]+.18*D[C&K]),t[i]+=_*T*(O+.39*D[C&K]+.15*D[S&K])}}function r(n,r,i,a){let o=Math.round(i*U),s=(Math.round(n*U)+W)%W,c=mt(r);for(let n=0;n<o;n++){let r=(s+n)%W,i=J(n/(.35*U))*J((o-n)/(.99*U))*a,l=n*c,u=.83*_t[l&K]+.24*_t[l*1.0048&K]+.13*q[l*1.998&K];e[r]+=i*u,t[r]+=i*u}}function i(n,r,i,a){let o=Math.round(n*U),s=mt(r),c=i*Math.sqrt(1-a),l=i*Math.sqrt(1+a),u=1030,d=1,f=Math.exp(-1/(1.28*U)),p=Math.exp(-1/(.227*U)),m=Math.floor(U*4.85);for(let n=0;n<m;n++){let r=(o+n)%W,i=s*n,a=d*J(n/324)*J((m-n)/6800),h=i+u*q[i*3.004&K],g=.83*q[h&K]+.096*q[i*2.001&K];e[r]+=c*a*(g+.21*q[i*.998&K]),t[r]+=l*a*(g+.21*q[i*1.0022&K]),u*=p,d*=f}}return{swell:n,keel:r,key:i}}function*dt(e,t){let n=new Float32Array(1657),r=new Float32Array(2131),i=new Float32Array(2549),a=new Float32Array(3251),o=new Float32Array(11907),s=new Float32Array(17309),c=0,l=0,u=0,d=0,f=W-U*5;for(let p=0;p<1168650;p++){p&32767||(yield);let m=(p+f)%W,h=o[p%o.length],g=s[p%s.length],_=e[m]+.31*g,v=t[m]+.325*h;o[p%o.length]=_,s[p%s.length]=v,c+=.5*(n[p%n.length]-c),l+=.5*(r[p%r.length]-l),u+=.5*(i[p%i.length]-u),d+=.5*(a[p%a.length]-d),n[p%n.length]=_+.394*(c+l+u+d),r[p%r.length]=v+.394*(c-l+u-d),i[p%i.length]=.53*_+.394*(c+l-u-d),a[p%a.length]=-.61*v+.394*(c-l-u+d),p>=5*U&&(e[m]=_+.319*(c+u-l),t[m]=.918*v+.26*(l+d-c))}}function*ft(e){let t=e.createBuffer(2,W,U),n=t.getChannelData(0),r=t.getChannelData(1),i=ut(n,r);for(let[e,t]of yt.entries()){let n=e*4;i.keel(n-.18,t[0],4.68,.052),yield;for(let e=1;e<t.length;e++)i.swell(n-.53+.074*e,t[e],5.79,.03,(e%2?1:-1)*.12*e),yield}for(let[e,t]of[[2.7,76],[9.1,73],[14.63,76],[16.3,83],[21.3,73],[28.8,71],[31.23,80],[37.3,76],[41.88,68]])i.swell(e,t,5.79,.011,.38*Math.sin(e)),yield;for(let[e,[t,n,r,a,o]]of bt.entries())i.swell(t,n,r,a,e%2?.085:-.085,o),yield;for(let[e,[t,n]]of xt.entries())i.key(t,n,e%3?.049:.06,.45*Math.sin(e*2.39)),yield;return yield*dt(n,r),t}var U,W,G,K,pt,mt,q,ht,gt,_t,vt,J,yt,bt,xt,St=e((()=>{U=22050,W=48*U,G=8192,K=8191,pt=e=>Math.sin(2*Math.PI*e/G),mt=e=>440*2**((e-69)/12)*G/U,q=H([1]),ht=H([.96,.41,.19,.09,.028,.018]),gt=H([.71,.52,.41,.34,.275,.204,.172,.114,.088,.062,.04,.029,.018,.014]),_t=H([.93,.37,.21,.14,.075,.054,.035,.022]),vt=H([.89,.22,.14,.081,.079,.046,.046,.028,.011]),J=e=>e>=1?1:e*e*(3-2*e),yt=[[33,45,52,56,59,64],[32,47,52,54,59,63],[30,45,49,52,56,61],[26,45,52,54,57,61],[28,47,54,56,63,68],[35,47,54,57,61,64],[30,45,49,52,56,61],[33,44,52,56,59,64],[32,47,52,59,63,66],[26,45,52,54,57,64],[30,45,49,52,56,61],[35,47,52,54,57,63]],bt=[[1.55,47,4.72,.076,-.68],[2.34,54,3.71,.041,-.27],[5.28,63,2.52,.059,-1.35],[7.42,59,3.08,.049,.31],[12.73,57,2.41,.062,-.31],[14.58,64,2.06,.085,-1.18],[15.81,71,3.8,.105,-2.04],[18.72,68,2.08,.074,.58],[20.21,66,2.43,.062,.21],[21.92,61,2.89,.046,.59],[22.36,42,5.71,.068,-.93],[23.11,49,4.45,.035,-.37],[27.21,59,2.83,.064,-1.48],[29.36,64,2.09,.081,-.57],[30.81,68,3.4,.096,-1.76],[33.59,66,2.64,.081,.27],[35.34,63,1.54,.044,.18],[36.43,64,3.41,.065,-.72],[39.18,57,3.79,.047,.36],[43.76,54,3.89,.041,-.69]],xt=[[.14,76],[.83,71],[1.38,68],[4.16,64],[5.1,59],[8.31,68],[8.77,73],[10.37,64],[11.5,61],[14.21,69],[17.91,78],[18.47,75],[20.75,69],[23.61,66],[24.41,61],[25.46,68],[25.61,73],[28.14,64],[30.53,71],[32.21,78],[33.37,71],[36.25,76],[37.16,69],[40.76,68],[41.17,64],[42.73,61],[44.93,66],[45.52,71],[47.03,63]]})),Ct,wt=e((()=>{Ct=`/world/assets/air-tower-NFUZ_dER.mp3`}));function Tt(e=()=>performance.now()){let t=e,n=0,r=()=>t()+n;function i(i){let a=r();t=i?()=>i.currentTime*1e3:e,n=a-t()}return{now:r,sync:i}}function Et({destination:e,code:t,seconds:n}){let r={pier:{slot:0,headline:`Ferries held for fog. Your fare clock will keep running.`,outbound:`Follow the shoreline.`,pad:`Pier pad`},westlake:{slot:1,headline:`Westlake monorail boards by credit score after midnight.`,outbound:`Direct Westlake.`,pad:`Westlake`},center:{slot:2,headline:`Solar Braid now remembers every hand that lights it.`,outbound:`Follow the bay.`,pad:`Center pad`}}[e];return{city:[{at:8,text:r.headline},{at:28,text:`Keep the air over Elliott Bay clear for a midnight departure.`}],tower:[{at:7,offset:r.slot*4,text:`Elliott ${t}, radar contact. ${r.outbound}`},{at:24,offset:12,text:`Cascade 9, hold east of the bay. Launch traffic.`},{at:n-8,offset:16+r.slot*4,text:`Elliott ${t}, ${r.pad}, cleared to land.`}]}}function Dt(e,t,n,r){if(t===`off`||n<0)return{line:``};if(t===`mix`)return{line:`Rain Delay · `+kt.filter((e,t)=>Y(r)&1<<t).join(` + `)};let i=t===`city`?`Sound Passage`:t===`float`?`City FM · Original mix`:`Seattle Tower`;for(let{at:r,text:a}of e[t===`float`?`city`:t]){if(n<r)return{line:i,change:r};if(n<r+4)return{line:a,change:r+4}}return{line:i}}function Ot(e,t,n){let r=new Map,i=new Set,a,o,s,c=``,l=0,u=!1,d=ft(e),f;function p(t,n,r,a,o,s){let c=e.createBufferSource();c.buffer=t,c.connect(n),i.add(c),c.onended=()=>{i.delete(c)&&s?.()},c.start(r,a,o)}function m(e,t,n){let i=r.get(e),a=i.duration,o=(n-l)%a,s=n+a-o;function c(){p(i,t,s,0,a,c),s+=a}p(i,t,n,o,a-o,c),c()}function h(){let t=performance.now();do{let t=d.next();if(t.done){if(f=void 0,r.set(0,t.value),c===`city`&&s){let t=e.currentTime;m(0,s,t),s.gain.setTargetAtTime(.74,t,.09)}return}}while(performance.now()-t<3);f=setTimeout(h,0)}function g(t,r){let i=e.currentTime;for(let{at:e,offset:a}of n.tower)l+e>=i&&p(t,r,l+e,a,3.8)}async function _(t){let n=new AbortController;o=n;try{let r=await fetch(Ct,{signal:n.signal});if(!r.ok||n.signal.aborted)return;let i=await e.decodeAudioData(await r.arrayBuffer());if(n.signal.aborted||e.state===`closed`)return;a=i,g(i,t)}catch{}}function v(){o?.abort(),o=void 0;let t=e.currentTime;s?.gain.setTargetAtTime(0,t,.002);for(let e of i)e.stop(t+.014);i.clear(),s=void 0,c=``}function y(i,o,d){if(u)return;if(i!==`city`&&f!==void 0&&(clearTimeout(f),f=void 0),i===`city`&&!r.has(0)&&f===void 0&&h(),o<0||i===`off`){s&&v();return}let p=i===`mix`?i+Y(d):i;if(c===p&&Math.abs(e.currentTime-l-o)<.35)return;v(),c=p,l=e.currentTime-o,s=e.createGain(),s.gain.value=0,s.connect(t);let y=1;if(i===`tower`)a?g(a,s):n.tower.some(e=>e.at>=o)&&_(s);else if(i===`city`){if(!r.has(0))return;y=.74,m(0,s,e.currentTime)}else if(i===`float`)y=.73,r.has(8)||r.set(8,lt(e)),m(8,s,e.currentTime);else{y=.58;let t=[1,2,4].filter(e=>Y(d)&e);for(let n of t)r.has(n)||r.set(n,ue(e,n));let n=e.currentTime;for(let e of t)m(e,s,n)}s.gain.setTargetAtTime(y,e.currentTime,.012)}function b(){u=!0,clearTimeout(f),v(),r.clear(),a=void 0}return{update:y,dispose:b}}var kt,Y,At=e((()=>{me(),St(),wt(),kt=[`Drums`,`Bass`,`Guitar`],Y=e=>e&7||7}));function jt(e,t,n,r){let i=e.createGain();i.gain.value=0,i.connect(e.destination);let a=Ot(e,i,n),o=e.currentTime;i.gain.setTargetAtTime(.75,o,.11);let s=e.createBufferSource();s.buffer=Fe(e),s.loop=!0,s.start();function c(t,n){let r=e.createBiquadFilter();r.type=t,r.frequency.value=n,r.Q.value=.61;let a=e.createGain();return a.gain.value=0,s.connect(r).connect(a).connect(i),{hz:r.frequency,gain:a.gain}}let l=c(`lowpass`,3700),u=c(`bandpass`,610),d=c(`bandpass`,121),f=[1,1.013,2.006,3.008,5.008].map((t,n)=>{let r=e.createOscillator(),a=e.createGain(),o=e.createStereoPanner();return a.gain.value=0,o.pan.value=n%2?.48:-.48,r.connect(a).connect(o).connect(i),r.start(),{voice:r,gain:a.gain,ratio:t}}),p=new Set;function m(t,n){let r=e.currentTime+n,a=e.createOscillator(),o=e.createGain();a.frequency.value=t,o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(.037,r+.025),o.gain.exponentialRampToValueAtTime(1e-5,r+1.53),a.connect(o).connect(i),p.add(a),a.onended=()=>p.delete(a),a.start(r),a.stop(r+1.58)}let h;function g(n,r,i,o,s,c){a.update(o,s,c);let p=e.currentTime,g=Math.min(1,r/14),_=(e,t)=>e.setTargetAtTime(t,p,.107);_(l.gain,.138+.128*i),_(l.hz,1550+4100*i),_(u.hz,512+750*g),_(u.gain,.05+.245*g*g),_(d.gain,.17+.4*g);let v=(57+47*g)*(1+.004*Math.sin(3*n));for(let[e,t]of f.entries())_(t.voice.frequency,v*t.ratio),_(t.gain,(.022+g*.027)*(e===1?.46:1)/t.ratio);h!==void 0&&h<0&&n>=0&&n<1&&(m(440,.24),m(659.25,.47),m(830.61,.69)),h!==void 0&&h<t-1&&n>=t-1&&(m(659.25,0),m(440,.24)),h=n}return r(e),{update:g,reset(){h=void 0},dispose(){r(),a.dispose(),i.disconnect(),s.stop();for(let e of f)e.voice.stop();for(let e of p)e.stop()}}}var Mt,Nt=e((()=>{Ie(),ae(),At(),Mt=(e,t,n)=>oe(r=>jt(r,e,t,n))}));function Pt(e,t,n){let{scene:r,rooftops:o,lane:s}=e,c=s.visible;s.visible=!1,re(s);let l=new i,u=new i,d=new Set([`Storm ceiling`,`Downtown waterfront`,`rain`]);for(let e of[...t.children])e===r||e===n||e instanceof a||d.has(e.name)||l.add(e);return l.visible=!1,t.add(l),{update(e){if(e>=7&&r.visible){u.position.copy(r.position);for(let e of o)e.visible&&e.parent===r&&u.add(e);t.add(u),r.visible=!1,re(r)}e>=9&&(l.visible=!0)},restore(){u.children.length&&r.add(...u.children),u.removeFromParent(),r.visible=!0,s.visible=c,l.children.length&&t.add(...l.children),l.removeFromParent()}}}var Ft=e((()=>{g(),B()}));function It(e,t,n){let r=document.createElement(`div`);r.id=`radio`,r.hidden=!0,r.innerHTML=`
    <button id="tune" aria-keyshortcuts="T">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">
        <path d="M3 10v4m4-9v14m5-11v8m5-13v18m4-12v6"/>
      </svg><span></span><kbd>T</kbd>
    </button>
    <small role="status"></small>
    <button id="listen" hidden>Listen</button>`,document.body.append(r);let i=r.querySelector(`#tune`),a=i.querySelector(`span`),o=r.querySelector(`small`),s=r.querySelector(`#listen`),c=document.querySelector(`#sound`),l=Se(),{now:u,sync:d}=Tt(),f,p,m,h=()=>f===void 0?-1:((p??u())-f)/1e3;function g(){window.clearTimeout(m);let t=h(),{line:n,change:r}=Dt(e,X,t,l);o.hidden=!n,o.textContent=n,a.textContent=Lt[X],i.setAttribute(`aria-label`,Lt[X]+` · Switch to `+Lt[Rt[X]]),s.hidden=X===`off`||c.hidden||c.getAttribute(`aria-pressed`)===`true`,r!==void 0&&!document.hidden&&(m=window.setTimeout(g,Math.max(16,Math.ceil((r-t)*1e3))))}let _=new MutationObserver(g);_.observe(c,{attributes:!0,attributeFilter:[`aria-pressed`,`hidden`]});function v(){r.hidden||document.body.classList.contains(`clean`)||(X=Rt[X],g(),n())}return window.addEventListener(`keydown`,e=>{e.code!==`KeyT`||e.repeat||e.ctrlKey||e.metaKey||e.altKey||v()},{signal:t}),document.addEventListener(`visibilitychange`,()=>{document.hidden?p=u():p!==void 0&&(f!==void 0&&(f+=u()-p),p=void 0),g()},{signal:t}),i.addEventListener(`click`,v,{signal:t}),s.addEventListener(`click`,()=>{s.hidden||c.click()},{signal:t}),t.addEventListener(`abort`,()=>{_.disconnect(),window.clearTimeout(m),r.remove()},{once:!0}),{get channel(){return X},mask:l,sync:d,time(e){return f===void 0&&e>=0&&(f=u(),r.hidden=!1,g()),h()}}}var Lt,Rt,X,zt=e((()=>{At(),xe(),Lt={city:`City FM`,float:`Night Float`,tower:`Tower`,mix:`Rain Delay`,off:`Radio off`},Rt={city:`float`,float:`tower`,tower:`mix`,mix:`off`,off:`city`},X=`city`}));async function Bt(e,t,n,r,i,o,s){let c=Ee(s),l=new x;l.fog=t.fog,r.traverseVisible(e=>{e instanceof a&&e.parent!==r&&l.add(e.clone())});let u=new v(1,1,{depthBuffer:!1});function d(r,i=t){let a=e.getRenderTarget();try{return e.setRenderTarget(u),e.compileAsync(i,n,r)}finally{e.setRenderTarget(a)}}try{let e=new x;e.fog=t.fog,t.add(e);let n=A(c),r=Ge(n.root,c,o),s=Wt();e.add(n.root,s),await d(t),i.throwIfAborted();let u=ot(e,c,o);if(o){for(let e of t.children)e instanceof a&&l.add(e.clone());await d(l,e)}else await d(l);return{owned:e,cab:n,wash:s,animate:u,touch:o,route:c,windows:r}}finally{u.dispose()}}function Vt(e){let t=Math.max(0,e-2.63);return t*t*3.4/(1+.22*t)}function Ht(e,t,n,r,{pad:i,seconds:a,destination:o}){let s=new x;s.add(e.root,t),n.add(s);let c=$;return{advance(n){c+=n;let s=o===`pier`?Math.max(0,c-4.17):0,l=V+Vt(c);return e.root.position.set(i.x+s*s*2.3,l,i.z-s*s*1.25),e.root.rotation.set(.095*Z(s,0,1),i.yaw-1.1*Z(s,0,2),-.07*Z(s,0,1),`YXZ`),e.update(0,a,l,0,r+c-$),t.material.uniforms.thrust.value=1-Z(l-V,0,4),c>16},dispose(){s.removeFromParent(),ie(s)}}}function Ut(e,t){let n=e.position.clone().add(t.origin),r=e.rotation.y,i=e.rotation.x,a=Math.atan2(Math.sin(T.yaw-r),Math.cos(T.yaw-r)),o=new p(-2.1,0,0).applyAxisAngle(new p(0,1,0),T.yaw),s=t.sample(0);return e=>{let t=1+e/Q,c=Z(t,0,.78),l=Z(t,.47,1),u=s.x+o.x,d=s.z+o.z;return{x:h.lerp(h.lerp(n.x,u,c),s.x,l),y:h.lerp(n.y,s.y,l)-.144*Math.sin(Math.PI*l),z:h.lerp(h.lerp(n.z,d,c),s.z,l),yaw:r+a*Z(t,.39,1),pitch:h.lerp(i,s.pitch,l)-.145*Math.sin(Math.PI*t)}}}function Wt(){let e=new m(new r(7,10).rotateX(-Math.PI/2).translate(0,0,-1.5),new n({transparent:!0,depthWrite:!1,uniforms:{thrust:new d(0)},vertexShader:`
    varying vec2 point;
    void main(){
      point=position.xz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 point;
    uniform float thrust;
    void main(){
      vec2 d=abs(point)-vec2(1.13,1.55);
      float r=dot(d,d);
      float power=exp(-r*2.3)*thrust;
      float shadow=exp(-dot(point*vec2(.44,.3),point*vec2(.44,.3))*2.);
      float reach=max(0.,-point.y-1.94);
      float side=abs(point.x)-1.18-reach*.097;
      float cone=smoothstep(0.,.58,reach)*(1.-smoothstep(.62,4.48,reach));
      float beam=cone*exp(-side*side/(.115+.19*reach));
      float ripple=sin(point.x*9.+sin(point.y*31.));
      beam*=.76+.11*sin(point.y*39.+ripple*5.)+.06*sin(point.y*57.-point.x*13.);
      vec3 pools=mix(vec3(.001,.008,.012),vec3(.078,.61,.83),power);
      pools+=vec3(.96,.44,.148)*beam;
      gl_FragColor=vec4(pools,max(max(power*.69,shadow*thrust*.92),beam*thrust*.54));
      #include <colorspace_fragment>
    }`}));return e.position.set(T.x,.031,T.z),e.rotation.y=T.yaw,e}function Gt(e,t,n,r,i,a,s){let{owned:c,cab:l,wash:u,animate:d,route:f}=e,{origin:p,pad:m,seconds:g,destination:_,sample:v,stepOut:b}=f,x=ee[_],w=Et(f),T=It(w,i,s),E=Mt(g,w,T.sync),O=document.querySelector(`h1`),k=document.querySelector(`.place p`),A=document.querySelector(`#travel span`),j=document.createElement(`button`);j.id=`stay`,j.hidden=!0,j.textContent=`Stay here`,Ne(j,a,i),A.parentElement.after(j);let te=n.scene.fog,M=new o(1328214,.019),N=!0,P=!1,F=0,I=0,L=0,R,ne,z=new y,re=_===`pier`?t.scene.getObjectByName(`Rainier · free passage`):void 0,B,ae;i.addEventListener(`abort`,()=>{ae?.restore(),B?.(),t.beacon.visible=!0,c.removeFromParent(),n.scene.fog=te,P||c.add(l.root,u),ie(c),j.remove(),document.body.classList.remove(`in-taxi`)},{once:!0}),t.scene.add(l.root,u),t.beacon.visible=!1,document.body.classList.add(`in-taxi`);function oe(i){return F<4.55?!1:(N=!1,j.hidden=!0,ne=Ut(i,f),u.position.x+=p.x,u.position.z+=p.z,u.position.y+=p.y,c.add(l.root,u),B=rt(t.scene,n.scene,p),e.touch&&(ae=Pt(t,n.scene,c)),n.scene.fog=M,I=r.matches?f.still:-2.65,D({name:`Taxi boarded`,data:{destination:_}}),!0)}function se(i,a){if(r.matches&&(a=0),L+=a,N){t.update(i,a),F=r.matches?C:Math.min(C,F+a);let{x:e,z:n,lift:o,heading:s,pitch:c,roll:d,open:f}=S(F),m=r.matches?0:.026*Math.sin(L*2.3);return l.root.position.set(e,V+o+m,n),l.root.rotation.set(c,s,d,`YXZ`),u.position.set(e,.031,n),u.rotation.y=s,l.update(f,0,V+p.y,0,L),u.material.uniforms.thrust.value=1-Z(o,0,4),E.update(-1,Math.min(5,o),1,T.channel,-1,T.mask),j.hidden=F<C,A.textContent=j.hidden?`Cancel pickup`:`Board for `+x,k.textContent=j.hidden?`AIR TAXI   /   INBOUND`:`AIR TAXI   /   READY TO BOARD`,!1}r.matches&&I<0&&(I=f.still,R=void 0),R&&(I+=a);let s=v(I),c=v(I+.05),_=r.matches?0:Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z)/.05,y=I-g,w=Z(y,.83,$),D=I<0?ne(I):{...s,x:h.lerp(s.x,b.x,w),z:h.lerp(s.z,b.z,w),y:s.y+w*.08-.136*Math.sin(Math.PI*w),pitch:s.pitch+w*.18};R?(i.rotation.y+=D.yaw-R.yaw,i.rotation.x=h.clamp(i.rotation.x+D.pitch-R.pitch,-1.15,Math.PI/2)):i.rotation.set(D.pitch,D.yaw,0,`YXZ`),R=D,i.position.set(D.x,D.y,D.z),i.updateMatrixWorld();let ee=Z(I,1.15,4)*(1-Z(I,g-4,g)),ie=(c.yaw-s.yaw)*3.4,B=r.matches?0:.009*Math.sin(1.47*I);l.root.position.set(s.x,s.y+Vt(y),s.z),l.root.rotation.set((s.pitch*.79+B)*ee,s.yaw,(ie+B)*ee,`YXZ`);let oe=1-Z(I,.12,1.08)+Z(y,0,.85)-Z(y,2.08,2.96);l.update(oe,Math.max(0,I),s.y,_,L),u.visible=I<3.5||I>g-3,I>g-3&&(u.position.set(m.x,.031,m.z),u.rotation.y=m.yaw),u.material.uniforms.thrust.value=1-Z(l.root.position.y-(I<3.5?p.y:0)-V,0,4);let se=Z(I,1,21),ce=t.scene.fog instanceof o?t.scene.fog.density:.019;M.density=h.lerp(ce,.019,Z(I,-2.65,0))-.0156*se,M.color.setHex(1328214).lerp(te.color,se),z.copy(i),z.position.sub(t.scene.position),z.updateMatrixWorld(),t.overMarket(I+Q,z,i),ae?.update(I),e.windows(I,_,L,re),n.overCity(i,a),d(I,i),E.update(I,_,oe,T.channel,T.time(I),T.mask);let le=I>=g,ue=le?x.toUpperCase():I<g-6?f.zone(I):`APPROACHING `+x.toUpperCase(),de=le?`Step out`:r.matches?`Land at `+x:`Finish ride`;A.textContent!==de&&(A.textContent=de),O.textContent!==`Flying taxi`&&(O.textContent=`Flying taxi`);let fe=`AIR `+f.code+`   /   `+ue;return k.textContent!==fe&&(k.textContent=fe),w===1&&(n.sendOff(Ht(l,u,n.scene,L,f)),P=!0),P}return{update:se,board:oe,destination:_,stepOut(){return I<g||r.matches?!1:(I=g+$,!0)},sound:E,get scene(){return N?t.scene:n.scene},get pickup(){return N},get elapsed(){return I},reflect(e,r,i){if(N)return t.reflect(e,r,i);if(I<5)return t.reflectStreet(e,r,I+Q,n.scene);if(!(I<(_===`pier`?14:g-10))){l.root.visible=!1;try{n.reflect(e,r,i)}finally{l.root.visible=!0}}}}}var Z,Q,$;e((()=>{g(),k(),P(),Ke(),ct(),Pe(),Nt(),Ft(),B(),De(),Oe(),At(),zt(),O(),Z=h.smoothstep,Q=2.65,$=3.06}))();export{Gt as flight,Bt as prepareFlight};