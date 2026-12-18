import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{B as t,Et as n,F as r,J as i,Lt as a,N as o,Rt as s,V as c,Zt as l,_ as u,c as d,ct as f,en as p,ft as m,in as h,lt as g,ot as _,r as v,tn as y,wt as b,z as x}from"./three-BBSJ8Kjo.js";import{n as S,t as C}from"./air-cab-BBDAinY1.js";import{a as w,i as T,l as ee,n as E,s as te,t as D}from"./noise-9lf8yUU9.js";import{a as O,r as ne}from"./tower-lots-Dq0U6i4V.js";import{_ as k,a as A,c as j,d as M,h as N,l as P,n as F,o as re,r as I,s as L,t as R,v as z,y as B}from"./summit-port-B2013iE2.js";import{B as V,H as ie,U as H,V as U,c as ae,s as oe,z as se}from"./signal-IhjzVq3J.js";import{a as W,i as ce,n as le,r as ue,t as de}from"./air-routes-KbFNOO-z.js";import{n as fe,t as pe}from"./city-whCzO6Et.js";import{c as me,d as he,p as ge,s as G}from"./entrance-B5YnoIdS.js";import{n as _e,t as ve}from"./air-traffic-Bcglkygg.js";import{n as ye,t as be}from"./transit-audio-toys6m8i.js";function xe(e,r,i){let a=new t,o=new n;a.setIndex(o.index),a.setAttribute(`position`,o.getAttribute(`position`)),a.instanceCount=r?480:1040;let c=2099,u=Float32Array.from({length:a.instanceCount*4},()=>((c=Math.imul(c,1664525)+0x3c6ef35f)>>>0)/4294967296);a.setAttribute(`seed`,new x(u,4));let d=new l(new y),f=new s({uniforms:{...i,velocity:d},transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
      }`}),p=new g(a,f);p.name=`Headlight rain`,p.frustumCulled=!1,p.renderOrder=15,p.visible=!1,e.add(p);let m=new y,h=-1/0;return(t,n)=>{let r=n-h;t===0?d.value.setScalar(0):r>0&&r<.2?d.value.subVectors(e.position,m).setLength(t):r!==0&&d.value.set(0,0,-t).applyQuaternion(e.quaternion),m.copy(e.position),h=n,p.visible=i.aboard.value>0}}var Se=e((()=>{v()})),Ce,we=e((()=>{Ce=`uniform float seconds, pace, aboard;
uniform vec3 incoming, glint, spillRay, spillRGB;
varying vec2 pane;
varying vec3 sight;

float hash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

// Night Float's droplet profile. A moving bead sticks, stretches and
// releases. Time stays continuous as the cab brakes or opens the wing.
// xy is the slope of the water, z its coverage and w the bright lip.
vec4 bead(vec2 uv,float count,float speed) {
  vec2 p=uv*count;
  if(speed>0.) {
    float column=hash(vec2(floor(p.x),243.86));
    float slide=seconds*speed*(.19+.64*column);
    p.y+=slide+.119*sin(6.283185*slide+column*81.);
    p.x+=.028*sin(uv.y*28.+column*51.);
  }
  vec2 cell=floor(p);
  float h=hash(cell+count);
  vec2 d=fract(p)-.5;
  d-=.54*(vec2(hash(cell+7.2),hash(cell+27.6))-.5);
  vec2 q=d/(.043+.098*h*h);
  float trail=0.;
  if(speed>.3) {
    q.x+=.092*sin(4.*q.y);
    q.y*=.77-.09*pace;
    trail=exp(-18.*q.x*q.x)*smoothstep(.64,1.13,q.y)*(1.-smoothstep(1.17,2.35,q.y));
    trail*=1.-smoothstep(.88,1.,fract(p.y));
  }
  float r=length(q);
  float cover=1.-smoothstep(.77,1.14,r);
  vec2 pin=q-vec2(-.27,.58);
  float sparkle=exp(-23.*dot(pin,pin))+.47*smoothstep(.46,.88,r)*smoothstep(.13,.79,-q.y);
  return vec4(q*cover,cover+trail*.42,sparkle*cover+trail*.056)*smoothstep(.38,.79,h);
}

// Two illuminated window courses spread through the film of water. A
// world-space direction keeps the light on the same drops while looking.
float scatter(vec3 ray,vec3 lamp) {
  float alignment=max(0.,dot(ray,lamp));
  float rows=exp(-26.*abs(abs(ray.y-lamp.y)-.052));
  float mullion=.64+.36*cos(98.*(ray.x*lamp.z-ray.z*lamp.x));
  return .095+pow(alignment,4.)*(.69+rows*mullion);
}

void main() {
  vec3 ray=normalize(sight);
  vec2 uv=pane*vec2(1.47,1.);
  float edge=smoothstep(.21,.68,length(pane-.5));
  vec4 drops=bead(uv,17.,.85)+.78*bead(uv+8.93,33.,0.);
  #ifndef COMPACT
    drops+=.49*bead(uv-4.2,79.,.18);
  #endif
  drops*=.64+.49*edge;
  float wet=clamp(drops.z,0.,1.);
  vec3 glow=aboard*(glint*scatter(ray,incoming)+spillRGB*scatter(ray,spillRay));
  vec3 tint=mix(vec3(.022,.066,.08),vec3(.103,.057,.022),smoothstep(.68,1.,pane.y));
  // Bend the reflected skyline across each drop. The clear areas retain
  // the actual view through the pane in the same transparent draw.
  float horizon=ray.y-.67*drops.y;
  vec3 sky=mix(vec3(.014,.028,.036),vec3(.084,.28,.41),smoothstep(-.04,.57,horizon));
  float band=exp(-14.*abs(horizon+.08))*(.62+.38*cos(36.*drops.x+23.*ray.x));
  vec3 bent=sky+glow*(.12+.81*band)+vec3(.17,.091,.025)*band;
  vec3 rgb=mix(tint+.39*glow,bent,wet);
  rgb+=drops.w*(vec3(.62,.89,1.)*(.43+.22*pace)+2.45*glow);
  float mist=.023+.068*edge+(.019+.068*edge)*length(glow);
  float alpha=min(.97,mist+.69*wet+drops.w);
  gl_FragColor=vec4(rgb,alpha*smoothstep(.092,.41,length(sight)));
  #include <colorspace_fragment>
}
`})),Te,Ee=e((()=>{Te=`// Intersect light arriving at the console and trim with a simple version
// of the cab shell. As the bearing changes, the two pillars and the roof
// rails cast moving shadows. cabPoint is relative to the seat, even on a
// moving wing. The screen and illuminated trim have their own materials.
vec3 boxCenter=vec3(0.,-.19,0.);
vec3 halfCab=vec3(.955,.61,1.39);
vec3 localPoint=cabPoint-boxCenter;
vec3 toWall=(halfCab-sign(cabRay)*localPoint)/max(vec3(.001),abs(cabRay));
float travel=max(0.,min(toWall.x,min(toWall.y,toWall.z)));
vec3 hit=cabPoint+travel*cabRay;
float paneHeight=smoothstep(-.59,-.42,hit.y);
float roof=1.-smoothstep(.31,.42,hit.y);
float pillar=abs(hit.z+.71);
float rear=abs(hit.z-.94);
float sideGlass=smoothstep(.01,.18,min(pillar,rear))*roof*paneHeight;
float frontGlass=(1.-smoothstep(.77,.95,abs(hit.x)))*roof*paneHeight;
float skylight=(1.-smoothstep(.61,.77,abs(hit.x)))*(1.-smoothstep(.58,.79,abs(hit.z-.22)));
float window=mix(sideGlass,frontGlass,smoothstep(1.22,1.39,abs(hit.z)));
window=mix(window,skylight,smoothstep(.32,.42,hit.y));
window=mix(.55,window,length(cabRay));

// Keep the enamel's warm instrument light under the moving reflections.
// Broad city light washes the paint. Narrow highlights trace rolled edges.
vec3 eyeRay=normalize(vViewPosition);
vec3 clearcoat=reflect(-eyeRay,normal);
vec3 beaconView=mat3(viewMatrix)*incoming;
vec3 streetView=mat3(viewMatrix)*spillRay;
float grazing=pow(1.-clamp(dot(normal,eyeRay),0.,1.),2.);
vec3 wash=glint*(.13+max(0.,dot(normal,beaconView)))+spillRGB*(.13+max(0.,dot(normal,streetView)));
vec3 gleam=glint*pow(max(0.,dot(clearcoat,beaconView)),9.);
gleam+=spillRGB*pow(max(0.,dot(clearcoat,streetView)),12.);
vec3 reflected=wash*(.034+.093*grazing+.35*diffuseColor.rgb)+gleam*(.23+.37*grazing);
outgoingLight*=1.-aboard*(.32-.13*window);
outgoingLight+=aboard*(reflected*(.27+.73*window)+vec3(.003,.026,.04)*grazing);
`}));function De({origin:e,destination:t}){let n=[];function r(e,t,r){n.push({position:e,tint:new u(t),reach:r})}r(new y(2.7,9.1,-8.65).add(e),0xff4525,26),r(new y(43,67,-53).add(e),7137279,36),t===`pier`?(r(new y(-47,52,-57).add(e),0xffad62,44),r(new y(-2,3.1,-20.73),0xff982e,46)):t===`westlake`?(r(new y(62,124,92).add(e),0xff9669,49),r(new y(2,5.5,-3),0xff9c49,35)):(r(new y(95,102,-67).add(e),0xff9669,51),r(new y(60,12,-61),0xffae63,63));let i=new y;return(e,t,r)=>{t.setScalar(0),r.setScalar(0);for(let{position:a,tint:o,reach:s}of n){i.subVectors(a,e);let n=i.lengthSq()/(s*s),c=1/(1+n*n);t.addScaledVector(i.normalize(),c),r.r+=o.r*c,r.g+=o.g*c,r.b+=o.b*c}t.multiplyScalar(1/Math.max(.35,t.length()))}}function Oe(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey();e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=`uniform mat4 cabInverse; varying vec3 cabPoint;
`+r.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
         cabPoint=(cabInverse*modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`uniform vec3 incoming, glint, spillRay, spillRGB, cabRay;
       uniform float aboard;
       varying vec3 cabPoint;
      `+r.fragmentShader.replace(`#include <opaque_fragment>`,Te+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>r+`-cabin`}function ke(e,t,n){let r=new Set,i=new Set;e.traverse(e=>{e instanceof g&&(e.material instanceof m&&r.add(e.material),e.material instanceof s&&e.material.uniforms.glint&&(i.add(e.material),e.renderOrder=25))});let[a]=i,{incoming:o,glint:c,seconds:d}=a.uniforms,p=new l(new y),h=new l(new u(0)),v=new l(new y),b=new l(new f),x=new l(0),S={incoming:o,glint:c,spillRay:p,spillRGB:h,aboard:x};Object.assign(a.uniforms,S),n&&(a.defines.COMPACT=1),a.blending=5,a.blendSrc=204,a.blendDst=205,a.blendSrcAlpha=200,a.blendDstAlpha=205,a.fragmentShader=Ce;for(let e of r)Oe(e,{...S,cabRay:v,cabInverse:b});let C=De(t),w=xe(e,n,{seconds:d,glint:c,spillRGB:h,aboard:x}),T=_.smoothstep;return(n,r,i)=>{x.value=T(n,-2.4,-.1)*(1-T(n,t.seconds,t.seconds+1.9)),C(e.position,p.value,h.value),b.value.compose(e.position,e.quaternion,e.scale).invert();let a=c.value;v.value.copy(p.value).multiplyScalar(h.value.r+h.value.g+h.value.b).addScaledVector(o.value,a.r+a.g+a.b);let s=T(v.value.length(),0,.65);v.value.transformDirection(b.value).multiplyScalar(s),w(r,i)}}var Ae=e((()=>{v(),Se(),we(),Ee()})),je,Me=e((()=>{je=`uniform sampler2D grain;
uniform float seconds;
uniform vec2 pier;
varying vec3 p;

float line(float d,float radius){
  return 1.-smoothstep(radius,radius+clamp(fwidth(d),.08,2.5),abs(d));
}
float lamp(vec2 offset,vec2 dir,float roughness) {
  vec2 sight=offset-cameraPosition.xz;
  float along=dot(sight,dir);
  float width=abs(dot(sight,vec2(-dir.y,dir.x)));
  float range=abs(distance(p.xz,cameraPosition.xz)-along*.82);
  return exp(-width/roughness-range*.011)*smoothstep(.0,80.,along);
}
void main(){
  vec2 grid=p.xz-pier;
  float d=distance(p,cameraPosition);
  float noise=texture2D(grain,p.xz*.003).r;
  vec3 color;
  if (grid.y<0.) {
    // Break up the reflected pier lights into long wind ripples.
    vec2 uv=p.zx*vec2(.016,.003);
    float ripple=.55*texture2D(grain,uv+seconds*.016).r+
      .45*texture2D(grain,uv*vec2(.38,.81)-seconds*.009).r;
    vec2 dir=normalize(p.xz-cameraPosition.xz+vec2(.01));
    dir=normalize(dir+vec2(ripple-.5,.0)*.093);
    color=mix(vec3(.002,.009,.017),vec3(.014,.07,.109),ripple*noise);
    vec3 pool=vec3(.026,.285,.98)*lamp(pier-vec2(0.,61.),dir,14.);
    pool+=vec3(.2,.79,.94)*lamp(pier+vec2(208.,-99.),dir,12.);
    pool+=vec3(.95,.34,.06)*lamp(pier+vec2(344.,-118.),dir,16.);
    pool+=vec3(.07,.41,.84)*lamp(pier+vec2(530.,-72.),dir,19.);
    if (pier.x< -500.) {
      vec2 ship=vec2(5.-275.*sin(seconds*.014),pier.y-152.);
      pool+=vec3(.36,.91,1.)*lamp(ship,dir,19.);
    }
    pool+=vec3(.072,.29,.34)*pow(max(0.,dot(dir,normalize(vec2(1.,-.72)))),52.);
    color+=pool*(.072+.86*smoothstep(.45,.81,ripple));
  } else {
    // Every curb, headlamp pair and tram line is fixed to the street grid.
    vec2 tile=32.*(fract((p.xz+16.)/32.)-.5);
    float edge=16.-max(abs(tile.x),abs(tile.y));
    bool north=abs(tile.y)>abs(tile.x);
    float travel=north?p.x:p.z;
    float lane=sign(north?tile.y:tile.x);
    float cars=fract(.072*(travel+seconds*11.*lane)+floor((north?p.z:p.x)/32.)*.19);
    vec3 tint=lane<0.?vec3(.99,.085,.02):vec3(.64,.86,.98);
    color=vec3(.006,.018,.031)*(.46+noise);
    color+=tint*(.24*exp(-abs(edge-1.75)*.57)+.95*line(edge-1.75,.46))*smoothstep(.79,.99,cars);
    color+=vec3(.72,.36,.106)*line(edge-4.1,.15)*smoothstep(.47,.6,sin(travel*.73));
    color+=vec3(.23,.09,.02)*exp(-.27*edge);
    color+=vec3(.96,.33,.09)*(.44*line(grid.y-22.,1.1)+line(grid.y-17.,.39));
  }
  color=mix(color,vec3(.009,.029,.049),smoothstep(330.,615.,d));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function Ne(e,t,n){let r=new ie,i=new c(new d,O(e,t),1600);i.name=`Belltown and Denny Triangle`;let a=new f,o=new u,s=91,l=0,p=()=>((s=Math.imul(1664525,s)+0x3c6ef35f)>>>0)/4294967296;function m(e,t,n,s=!1){let c=16+p()*8,u=14+p()*9,d=p(),f=p();function m(n,r,s,c,u,p=0,m=0){i.setMatrixAt(l,a.makeScale(s,r,c).setPosition(e+p,n,t+m)),i.setColorAt(l++,o.setRGB(u,d,f))}let h=n*(f<.55?.64:.84);m(h/2,h,c,u,0),m(h,1,c+.55,u+.55,.51);let g=c*.69,_=(f<.5?-1:1)*c*.14,v=n-h;if(!s&&v>9&&d<.5){let e=Math.sign(_),t=_-e*g*.15;m(h+v/2,v,g*.7,u*.76,0,t),m(h+v*.32,v*.64,g*.3,u*.55,0,_+e*g*.35),m(n+.23,.46,g*.71,u*.77,1,t),m(n+1.43,1.94,g*.36,u*.54,.5,t)}else m((n+h)/2,v,g,u*.8,0,_),m(n+.25,.5,g+.27,u*.8+.27,d<.81?1:.5,_),m(n+1.48,1.96,g*.6,u*.64,.5,_);if(n>81&&(m(n+8,12,.38,.38,.5,_),m(n+14,.74,.68,.68,1,_),r.add(e+_,n+14,t,0xff5655,6.8)),s){for(let e of[-1,1])m(h*.5,h,1.26,1.18,.5,e*(c*.5-.3),-u*.5),m(h*.55,h*.87,.18,.12,1,e*(c*.5-.3),-u*.5-.61),m(n+1.1,2.1,1.9,u*.53,.5,_+e*g*.42);for(let e=12;e<h-4;e+=18)m(e,1.32,c+1.36,u+1.37,.5),m(e-.69,.2,c+1.28,u+1.29,1)}}for(let e=-20;e<=10;e++)for(let t=-11;t<=9;t++){let r=e*32,i=t*32;if(n){if(e<-11||Math.max(Math.abs(e),Math.abs(t))<7||i<-195&&r<4&&r>-201)continue}else if(r<-409&&i<-144||r<0&&Math.abs(i-65)<31||Math.hypot(r-26,i)<323)continue;if(p()<.29)continue;let a=n?i<-196&&Math.abs(r)<120:i<-100&&r>-420&&r<-112;m(r,i,a?17+p()**1.4*66:25+p()**1.6*126,a)}i.count=l,i.computeBoundingSphere(),e.add(i),r.attach(e)}function Pe(e,t,i){let a=new l(0),o=t.destination===`westlake`,c=new p(t.origin.x-155,t.origin.z-167),u=new g(new n(2400,2400).rotateX(-Math.PI/2),new s({uniforms:{seconds:a,grain:{value:i},pier:{value:c}},vertexShader:`
      varying vec3 p;
      void main(){
        p=position;
        p.xz+=vec2(-240.,-130.);
        p.y=-.56;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:je}));u.name=`Avenues and Elliott Bay`,e.add(u),Ne(e,a,o);let d=new r;d.position.set(c.x,3.67,c.y),e.add(d),I(d,!0);let f=R(d,new y(0,27,-64),1.12),m=new r,h;if(!o){m.rotation.y=Math.PI/2,m.position.set(225,17.44,c.y-942),e.add(m),h=re(m,new y);let t=new r;t.position.set(c.x+620,3.67,c.y),e.add(t),I(t,!1)}let _=new r;e.add(_);let v=o?void 0:j(_,new y),b=o?void 0:M(_);return e=>{a.value=e,f(e),h?.(e),v?.(e),b?.(e)}}var Fe=e((()=>{v(),ne(),F(),A(),P(),L(),H(),Me()})),Ie,Le=e((()=>{Ie=`uniform sampler2D grain;
uniform mat4 projectionMatrix;
uniform float seconds;
varying vec3 point;
flat varying vec3 center,extent,tint;

// Interpolate between decorrelated height slices of the same noise tile.
float field(vec3 p) {
  vec3 f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 uv=floor(p.xz)+f.xz+vec2(37.,17.)*floor(p.y)+.5;
  return mix(textureLod(grain,uv/256.,0.).r,
             textureLod(grain,(uv+vec2(37.,17.))/256.,0.).r,f.y);
}
void main() {
  vec3 ray=normalize(point-cameraPosition);
  vec3 o=(cameraPosition-center)/extent;
  vec3 v=ray/extent;
  float a=dot(v,v);
  float b=dot(v,o);
  float h=b*b-a*(dot(o,o)-1.);
  if(h<=0.)discard;
  float nearT=max(3.,(-b-sqrt(h))/a);
  float farT=(-b+sqrt(h))/a;
  if(farT<=nearT)discard;
  float stride=(farT-nearT)/float(STEPS);
  vec3 drift=vec3(seconds*.9,-seconds*.12,seconds*.27);
  float depth=0.;
  vec3 light=vec3(0.);
  for(int i=0;i<STEPS;i++){
    float d=nearT+(float(i)+.5)*stride;
    vec3 p=cameraPosition+ray*d;
    vec3 local=(p-center)/extent;
    float shape=max(0.,1.-dot(local,local));
    float n=field((p-drift)*vec3(.113,.17,.101));
    float w=shape*shape*smoothstep(.18,.79,n)*smoothstep(4.,19.,d);
    vec3 scatter=mix(vec3(.032,.115,.16),tint*.5,.5-.48*local.y);
    light+=scatter*w;
    depth+=w;
  }
  if(depth<.001)discard;
  // Depth-test the body of the mist against the scene, including the cab.
  vec4 samplePoint=projectionMatrix*viewMatrix*vec4(cameraPosition+ray*mix(nearT,farT,.34),1.);
  gl_FragDepth=.5+.5*samplePoint.z/samplePoint.w;
  float opacity=(1.-exp(-depth*stride*.019))*(1.-smoothstep(180.,370.,nearT));
  gl_FragColor=vec4(light/depth,opacity);
  #include <colorspace_fragment>
}
`}));function Re(e,t,n,r){let{x:i,z:a}=t.origin,o=[[i+7,36,a-39,32,9,19,5817051],[i+39,53,a-37,26,11,21,0xf5738a],[i+66,31,a+2,37,12,28,0xffa46d]];t.destination===`center`?o.push([-389,78,-252,79,19,38,6993123],[-307,48,-305,133,24,64,7260125],[-208,98,-282,72,27,53,9353431],[-121,73,-120,86,26,50,0xb27db2],[-75,50,-27,58,16,31,6469330],[44,58,-88,53,18,42,6470359],[112,72,50,79,34,49,0xd87999],[5,104,100,98,32,36,8373722]):t.destination===`westlake`?o.push([-33,69,-210,55,21,60,0xf48362],[-4,77,-148,57,16,46,5359310],[-47,78,-74,34,21,42,6536676],[27,57,-43,33,21,44,0xf38b8d],[-11,23,-11,23,8,17,6204099],[51,30,6,32,12,29,0xffad62]):o.push([109,41,131,46,14,29,6933723],[66,30,96,41,12,34,0xff9262],[123,28,13,39,9,38,7914210],[-14,22,-66,57,15,37,8493501]);let p=new l(0),m=new c(new d(2,2,2),new s({uniforms:{seconds:p,grain:{value:n}},defines:{STEPS:r?4:7},side:1,depthWrite:!1,transparent:!0,vertexShader:`
        varying vec3 point;
        flat varying vec3 center,extent,tint;
        void main(){
          center=instanceMatrix[3].xyz;
          extent=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
          tint=instanceColor;
          point=position*extent+center;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,fragmentShader:Ie}),o.length),h=new f,g=new u;return o.forEach(([e,t,n,r,i,a,o],s)=>{m.setMatrixAt(s,h.makeScale(r,i,a).setPosition(e,t,n)),m.setColorAt(s,g.setHex(o))}),m.name=`Illuminated fog banks`,m.renderOrder=2,e.add(m),e=>{p.value=e}}var ze=e((()=>{v(),Le()}));function Be(){return new s({vertexShader:`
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
    }`})}function Ve(e,t,n=Ge){let r=[],a=new Map,o=Be();e.traverse(e=>{e instanceof g&&e.name.endsWith(`_coping`)&&(a.set(e,e.material),e.material=o)});let s=new Set([`Seattle skyline`,`Storm ceiling`,`traffic`,`rain`,`steam`,`Rain caught under the work lamps`]);for(let t of e.children)t.visible&&(s.has(t.name)||t instanceof i)&&(r.push(t),t.visible=!1);return e.position.copy(n),t.add(e),()=>{e.removeFromParent(),e.position.set(0,0,0),e.visible=!0;for(let e of r)e.visible=!0;for(let[e,t]of a)e.material=t;o.dispose()}}function He(e,t){let n=new r;n.position.copy(t),e.add(n);let i=new he,a=new he,o=new ie,s=1518132,c=3426138,l=0xea8352;i.box(s,21,-6.07,-21,153,12.1,155);for(let e=0;e<5;e++)i.box(c,22,-7.1-e*1.22,-101-e*3.25,143,10,3.28),a.box(e%2?l:7137260,22,-2.07-e*1.22,-102.4-e*3.25,143,.063,.11);for(let e=-48;e<=93;e+=4){for(let t of[-1,1]){let n=-27+t*70;i.box(s,e,-.023,n,3.96,.14,21),a.box(0xa37642,e,.059,n,.092,.015,18)}i.box(c,e,-2.77,-98.7,2.77,1.14,.79),a.box(l,e,-2.76,-99.19,1.75,.53,.37)}for(let e of[-37,33,-79]){for(let t of[-1,1]){i.box(c,20,.128,e+t*5,140,.257,.33),a.box(t<0?0xf57c4d:5160919,20,.267,e+t*5,140,.035,.075);for(let n=-45;n<=89;n+=8)i.tube(c,n,1.8,e+t*5,.079,3.6),a.box(0xffc584,n,3.67,e+t*5,.44,.126,.42),o.add(n,3.63,e+t*5,0xffad62,3.67)}for(let t=-42;t<90;t+=5)a.box(0xbaa775,t,.01,e,2.24,.01,.12)}for(let[e,t,n,r,o]of[[-23,8.16,3,29,9],[32,12.16,8,27,9],[7,6.56,-20,23,9],[31,6.56,-26,21,9],[53,6.56,-31,17,7]]){i.box(s,e,t,n,r,.47,o);for(let o=2;o<r-2;o+=3.2){let l=e-r/2+o;i.box(c,l,t+.48,n+1,2.25,.54,3.16);for(let e=-2;e<=2;e++)a.box(0xffb268,l,t+.769,n+1+e*.541,1.93,.035,.42);i.box(s,l,t+.72,n-2.41,2.46,1.21,1.88);for(let e=-3;e<=3;e++)i.box(c,l+e*.275,t+1.36,n-2.41,.158,.137,1.74)}}i.mesh(n),a.mesh(n,!0),o.attach(n)}function Ue(e){let t=new r;t.name=`Waterfront air traffic`,e.add(t);let n=[{x:157,y:41,z:197,rx:32,rz:13,rate:.32,bank:.13},{x:139,y:81,z:105,rx:33,rz:4.8,rate:-.31,bank:.083},{x:95,y:52,z:28,rx:72,rz:14,rate:.21,bank:.088},{x:35,y:33,z:-29,rx:69,rz:17,rate:-.17,bank:.095}].flatMap((e,t)=>[.54,2.58,4.7].map(n=>({...e,phase:n+t*1.12})));return ve(t,{taxis:n,ferry:{x:0,y:20,z:-91,rx:148,rz:34,rate:.078,phase:-2.53,bank:.048},couriers:[.25,3.55].map(e=>({x:33,y:16,z:7,rx:21,rz:13,rate:-.51,phase:e,bank:.15}))})}function We(e,t,n=!1){let i=t?.origin??Ge,a=pe(e,i);He(e,i);let o=E(),s=t?Re(e,t,o,n):void 0,c;if(t&&t.destination!==`pier`)c=Pe(e,t,o);else{let t=new r;t.position.z=44,e.add(t),I(t,!1),c=Ue(e)}return(e,t)=>{a(e,t.position),s?.(e),c(e)}}var Ge,Ke=e((()=>{v(),D(),Fe(),ze(),ue(),fe(),ge(),H(),_e(),F(),Ge=new y(ce.x,ce.y,ce.z)}));function qe(e){let t=16e3,n=16*t,r=e.createBuffer(2,n,t),i=r.getChannelData(0),a=r.getChannelData(1),o=Float32Array.from({length:4096},(e,t)=>Math.sin(t*Math.PI/2048));function s(e,r,s,c,l){let u=Math.round(e*t),d=Math.round(s*t),f=1802240*2**((r-69)/12)/t,p=l===`pad`?6500:123,m=l===`pad`?15200:2600,h=l===`bell`?.999865:l===`bass`?.99996:1,g=l===`bell`?620:140;for(let e=0;e<d;e++){let t=(u+e)%n,r=e*f,s=Math.min(1,e/p,(d-e)/m)*c,_=r+g*o[r*2&4095];i[t]+=o[_&4095]*s,a[t]+=o[_*(l===`pad`?1.0022:1)&4095]*s,c*=h,g*=.9997}}let c=2099;function l(e,r){let s=Math.round(e*t),l=r===0||r===5||r===9,u=r===3||r===10,d=u?.104:r%2==0?.055:.023,f=0,p=37,m=l?.16:0,h=0;for(let e=0;e<5500;e++){c=Math.imul(c,1664525)+0x3c6ef35f>>>0;let t=c/0x80000000-1;f+=.55*(t-f),h+=p,p+=.012*(13.2-p);let r=m*o[h&4095]+d*(t-f+(u?.48*o[e*55&4095]:0)),l=(s+e)%n;i[l]+=r,a[l]+=r,m*=.99895,d*=u?.9984:.995}}[{bass:33,pad:[52,55,60,71],hook:[76,79,83,74,72]},{bass:29,pad:[52,57,60,67],hook:[72,76,79,81,76]},{bass:36,pad:[50,55,59,64],hook:[79,76,71,74,67]},{bass:31,pad:[50,57,59,64],hook:[71,74,81,79,76]}].forEach(({bass:e,pad:t,hook:n},r)=>{let i=4*r;t.forEach(e=>s(i,e,4.8,.028,`pad`));for(let e=0;e<12;e++)l(i+e/3,e);s(i,e,1.59,.087,`bass`),s(i+5/3,e+7,.54,.068,`bass`),s(i+2.33,e,1.08,.076,`bass`),s(i+3.66,e+12,.32,.051,`bass`),n.forEach((e,t)=>s(i+[0,2,4,7,9][t]/3,e,1.85,[.062,.039,.06,.055,.052][t],`bell`))});let u=i.slice();for(let e=0;e<n;e++)i[e]+=u[(e+n-12667)%n]*.12,a[e]+=u[(e+n-8e3)%n]*.22;return r}e((()=>{}));var Je,Ye=e((()=>{Je=`/world/assets/air-tower-NFUZ_dER.mp3`}));function Xe({destination:e,code:t,seconds:n}){let r={pier:{slot:0,headline:`Ferries held for fog. Your fare clock will keep running.`,outbound:`Follow the shoreline.`,pad:`Pier pad`},westlake:{slot:1,headline:`Westlake monorail boards by credit score after midnight.`,outbound:`Direct Westlake.`,pad:`Westlake`},center:{slot:2,headline:`Solar Braid now remembers every hand that lights it.`,outbound:`Follow the bay.`,pad:`Center pad`}}[e];return{city:[{at:8,text:r.headline},{at:28,text:`Keep the air over Elliott Bay clear for a midnight departure.`}],tower:[{at:7,offset:r.slot*4,text:`Elliott ${t}, radar contact. ${r.outbound}`},{at:24,offset:12,text:`Cascade 9, hold east of the bay. Launch traffic.`},{at:n-8,offset:16+r.slot*4,text:`Elliott ${t}, ${r.pad}, cleared to land.`}]}}function Ze(e,t,n,r){if(t===`off`||n<0)return{line:``};if(t===`mix`)return{line:`Rain Delay · `+$e.filter((e,t)=>K(r)&1<<t).join(` + `)};let i=t===`city`?`Night Float`:`Seattle Tower`;for(let{at:r,text:a}of e[t]){if(n<r)return{line:i,change:r};if(n<r+4)return{line:a,change:r+4}}return{line:i}}function Qe(e,t,n){let r=new Map,i=new Set,a,o,s,c=``,l=0,u=!1;function d(t,n,r,a,o,s){let c=e.createBufferSource();c.buffer=t,c.connect(n),i.add(c),c.onended=()=>{i.delete(c)&&s?.()},c.start(r,a,o)}function f(e,t,n){let i=r.get(e),a=i.duration,o=(n-l)%a,s=n+a-o;function c(){d(i,t,s,0,a,c),s+=a}d(i,t,n,o,a-o,c),c()}function p(t,r){let i=e.currentTime;for(let{at:e,offset:a}of n.tower)l+e>=i&&d(t,r,l+e,a,3.8)}async function m(t){let n=new AbortController;o=n;try{let r=await fetch(Je,{signal:n.signal});if(!r.ok||n.signal.aborted)return;let i=await e.decodeAudioData(await r.arrayBuffer());if(n.signal.aborted||e.state===`closed`)return;a=i,p(i,t)}catch{}}function h(){o?.abort(),o=void 0;let t=e.currentTime;s?.gain.setTargetAtTime(0,t,.002);for(let e of i)e.stop(t+.014);i.clear(),s=void 0,c=``}function g(i,o,d){if(u)return;if(o<0||i===`off`){s&&h();return}let g=i===`mix`?i+K(d):i;if(c===g&&Math.abs(e.currentTime-l-o)<.35)return;h(),c=g,l=e.currentTime-o,s=e.createGain(),s.gain.value=0,s.connect(t);let _=1;if(i===`tower`)a?p(a,s):n.tower.some(e=>e.at>=o)&&m(s);else if(i===`city`)_=.73,r.has(0)||r.set(0,qe(e)),f(0,s,e.currentTime);else{_=.58;let t=[1,2,4].filter(e=>K(d)&e);for(let n of t)r.has(n)||r.set(n,k(e,n));let n=e.currentTime;for(let e of t)f(e,s,n)}s.gain.setTargetAtTime(_,e.currentTime,.012)}function _(){u=!0,h(),r.clear(),a=void 0}return{update:g,dispose:_}}var $e,K,q=e((()=>{N(),Ye(),$e=[`Drums`,`Bass`,`Guitar`],K=e=>e&7||7}));function et(e,t,n){let r=e.createGain();r.gain.value=0,r.connect(e.destination);let i=Qe(e,r,n),a=e.currentTime;r.gain.setTargetAtTime(.75,a,.11);let o=e.createBufferSource();o.buffer=ye(e),o.loop=!0,o.start();function s(t,n){let i=e.createBiquadFilter();i.type=t,i.frequency.value=n,i.Q.value=.61;let a=e.createGain();return a.gain.value=0,o.connect(i).connect(a).connect(r),{hz:i.frequency,gain:a.gain}}let c=s(`lowpass`,3700),l=s(`bandpass`,610),u=s(`bandpass`,121),d=[1,1.013,2.006,3.008,5.008].map((t,n)=>{let i=e.createOscillator(),a=e.createGain(),o=e.createStereoPanner();return a.gain.value=0,o.pan.value=n%2?.48:-.48,i.connect(a).connect(o).connect(r),i.start(),{voice:i,gain:a.gain,ratio:t}}),f=new Set;function p(t,n){let i=e.currentTime+n,a=e.createOscillator(),o=e.createGain();a.frequency.value=t,o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.037,i+.025),o.gain.exponentialRampToValueAtTime(1e-5,i+1.53),a.connect(o).connect(r),f.add(a),a.onended=()=>f.delete(a),a.start(i),a.stop(i+1.58)}let m;function h(n,r,a,o,s,f){i.update(o,s,f);let h=e.currentTime,g=Math.min(1,r/14),_=(e,t)=>e.setTargetAtTime(t,h,.107);_(c.gain,.138+.128*a),_(c.hz,1550+4100*a),_(l.hz,512+750*g),_(l.gain,.05+.245*g*g),_(u.gain,.17+.4*g);let v=(57+47*g)*(1+.004*Math.sin(3*n));for(let[e,t]of d.entries())_(t.voice.frequency,v*t.ratio),_(t.gain,(.022+g*.027)*(e===1?.46:1)/t.ratio);m!==void 0&&m<0&&n>=0&&n<1&&(p(440,.24),p(659.25,.47),p(830.61,.69)),m!==void 0&&m<t-1&&n>=t-1&&(p(659.25,0),p(440,.24)),m=n}return{update:h,reset(){m=void 0},dispose(){i.dispose(),r.disconnect(),o.stop();for(let e of d)e.voice.stop();for(let e of f)e.stop()}}}var tt,nt=e((()=>{be(),ae(),q(),tt=(e,t)=>oe(n=>et(n,e,t))}));function rt(e,t,n){let{scene:a,rooftops:o,lane:s}=e,c=s.visible;s.visible=!1,U(s);let l=new r,u=new r,d=new Set([`Storm ceiling`,`Downtown waterfront`,`rain`]);for(let e of[...t.children])e===a||e===n||e instanceof i||d.has(e.name)||l.add(e);return l.visible=!1,t.add(l),{update(e){if(e>=7&&a.visible){u.position.copy(a.position);for(let e of o)e.visible&&e.parent===a&&u.add(e);t.add(u),a.visible=!1,U(a)}e>=9&&(l.visible=!0)},restore(){u.children.length&&a.add(...u.children),u.removeFromParent(),a.visible=!0,s.visible=c,l.children.length&&t.add(...l.children),l.removeFromParent()}}}var it=e((()=>{v(),se()}));function at(e,t,n){let r=document.createElement(`div`);r.id=`radio`,r.hidden=!0,r.innerHTML=`
    <button id="tune" aria-keyshortcuts="T">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">
        <path d="M3 10v4m4-9v14m5-11v8m5-13v18m4-12v6"/>
      </svg><span></span><kbd>T</kbd>
    </button>
    <small role="status"></small>
    <button id="listen" hidden>Listen</button>`,document.body.append(r);let i=r.querySelector(`#tune`),a=i.querySelector(`span`),o=r.querySelector(`small`),s=r.querySelector(`#listen`),c=document.querySelector(`#sound`),l=B(),u,d,f,p=()=>u===void 0?-1:((d??performance.now())-u)/1e3;function m(){window.clearTimeout(f);let t=p(),{line:n,change:r}=Ze(e,Y,t,l);o.hidden=!n,o.textContent=n,a.textContent=J[Y],i.setAttribute(`aria-label`,J[Y]+` · Switch to `+J[ot[Y]]),s.hidden=Y===`off`||c.hidden||c.getAttribute(`aria-pressed`)===`true`,r!==void 0&&!document.hidden&&(f=window.setTimeout(m,Math.ceil((r-t)*1e3)))}let h=new MutationObserver(m);h.observe(c,{attributes:!0,attributeFilter:[`aria-pressed`,`hidden`]});function g(){r.hidden||document.body.classList.contains(`clean`)||(Y=ot[Y],m(),n())}return window.addEventListener(`keydown`,e=>{e.code!==`KeyT`||e.repeat||e.ctrlKey||e.metaKey||e.altKey||g()},{signal:t}),document.addEventListener(`visibilitychange`,()=>{document.hidden?d=performance.now():d!==void 0&&(u!==void 0&&(u+=performance.now()-d),d=void 0),m()},{signal:t}),i.addEventListener(`click`,g,{signal:t}),s.addEventListener(`click`,()=>{s.hidden||c.click()},{signal:t}),t.addEventListener(`abort`,()=>{h.disconnect(),window.clearTimeout(f),r.remove()},{once:!0}),{get channel(){return Y},mask:l,time(e){return u===void 0&&e>=0&&(u=performance.now(),r.hidden=!1,m()),p()}}}var J,ot,Y,st=e((()=>{q(),z(),J={city:`City FM`,tower:`Tower`,mix:`Rain Delay`,off:`Radio off`},ot={city:`tower`,tower:`mix`,mix:`off`,off:`city`},Y=`city`}));async function ct(e,t,n,r,o,s,c){let l=le(c),u=new a;u.fog=t.fog,r.traverseVisible(e=>{e instanceof i&&e.parent!==r&&u.add(e.clone())});let d=new h(1,1,{depthBuffer:!1});function f(r,i=t){let a=e.getRenderTarget();try{return e.setRenderTarget(d),e.compileAsync(i,n,r)}finally{e.setRenderTarget(a)}}try{let e=new a;e.fog=t.fog,t.add(e);let n=C(l),r=ke(n.root,l,s),c=ft();e.add(n.root,c),await f(t),o.throwIfAborted();let d=We(e,l,s);if(s){for(let e of t.children)e instanceof i&&u.add(e.clone());await f(u,e)}else await f(u);return{owned:e,cab:n,wash:c,animate:d,touch:s,route:l,windows:r}}finally{d.dispose()}}function lt(e){let t=Math.max(0,e-2.63);return t*t*3.4/(1+.22*t)}function ut(e,t,n,r,{pad:i,seconds:o,destination:s}){let c=new a;c.add(e.root,t),n.add(c);let l=$;return{advance(n){l+=n;let a=s===`pier`?Math.max(0,l-4.17):0,c=W+lt(l);return e.root.position.set(i.x+a*a*2.3,c,i.z-a*a*1.25),e.root.rotation.set(.095*X(a,0,1),i.yaw-1.1*X(a,0,2),-.07*X(a,0,1),`YXZ`),e.update(0,o,c,0,r+l-$),t.material.uniforms.thrust.value=1-X(c-W,0,4),l>16},dispose(){c.removeFromParent(),V(c)}}}function dt(e,t){let n=e.position.clone().add(t.origin),r=e.rotation.y,i=e.rotation.x,a=Math.atan2(Math.sin(G.yaw-r),Math.cos(G.yaw-r)),o=new y(-2.1,0,0).applyAxisAngle(new y(0,1,0),G.yaw),s=t.sample(0);return e=>{let t=1+e/Q,c=X(t,0,.78),l=X(t,.47,1),u=s.x+o.x,d=s.z+o.z;return{x:_.lerp(_.lerp(n.x,u,c),s.x,l),y:_.lerp(n.y,s.y,l)-.144*Math.sin(Math.PI*l),z:_.lerp(_.lerp(n.z,d,c),s.z,l),yaw:r+a*X(t,.39,1),pitch:_.lerp(i,s.pitch,l)-.145*Math.sin(Math.PI*t)}}}function ft(){let e=new g(new n(6,7).rotateX(-Math.PI/2),new s({transparent:!0,depthWrite:!1,uniforms:{thrust:new l(0)},vertexShader:`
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
      float power=exp(-r*1.7)*thrust;
      float shadow=exp(-dot(point*vec2(.44,.3),point*vec2(.44,.3))*2.);
      gl_FragColor=vec4(mix(vec3(.001,.008,.012),vec3(.08,.78,.96),power),max(power*.88,shadow*thrust*.92));
      #include <colorspace_fragment>
    }`}));return e.position.set(G.x,.031,G.z),e.rotation.y=G.yaw,e}function pt(e,t,n,r,i,a,s){let{owned:c,cab:l,wash:u,animate:d,route:f}=e,{origin:p,pad:m,seconds:h,destination:g,sample:v,stepOut:y}=f,x=w[g],S=Xe(f),C=tt(h,S),T=at(S,i,s),ee=document.querySelector(`h1`),E=document.querySelector(`.place p`),D=document.querySelector(`#travel span`),O=document.createElement(`button`);O.id=`stay`,O.hidden=!0,O.textContent=`Stay here`,te(O,a,i),D.parentElement.after(O);let ne=n.scene.fog,k=new o(1328214,.019),A=!0,j=!1,M=0,N=0,P=0,F,re,I=new b,L,R;i.addEventListener(`abort`,()=>{R?.restore(),L?.(),t.beacon.visible=!0,c.removeFromParent(),n.scene.fog=ne,j||c.add(l.root,u),V(c),O.remove(),document.body.classList.remove(`in-taxi`)},{once:!0}),t.scene.add(l.root,u),t.beacon.visible=!1,document.body.classList.add(`in-taxi`);function z(i){return M<Z?!1:(A=!1,O.hidden=!0,re=dt(i,f),u.position.x+=p.x,u.position.z+=p.z,u.position.y+=p.y,c.add(l.root,u),L=Ve(t.scene,n.scene,p),e.touch&&(R=rt(t,n.scene,c)),n.scene.fog=k,N=r.matches?f.still:-2.65,!0)}function B(i,a){if(r.matches&&(a=0),P+=a,A){t.update(i,a),M=r.matches?Z:Math.min(Z,M+a);let e=9*(1-X(M,0,2.85)),n=X(M,2.78,Z),o=r.matches?0:.026*Math.sin(P*2.3);return l.root.position.set(G.x,W+e+o,G.z),l.root.rotation.set(.035*e,G.yaw,0,`YXZ`),l.update(n,0,W+p.y,0,P),u.material.uniforms.thrust.value=1-X(e,0,4),C.update(-1,Math.min(5,e),1,T.channel,-1,T.mask),O.hidden=M<Z,D.textContent=O.hidden?`Cancel pickup`:`Board for `+x,E.textContent=O.hidden?`AIR TAXI   /   INBOUND`:`AIR TAXI   /   READY TO BOARD`,!1}r.matches&&N<0&&(N=f.still,F=void 0),F&&(N+=a);let o=v(N),s=v(N+.05),c=r.matches?0:Math.hypot(s.x-o.x,s.y-o.y,s.z-o.z)/.05,g=N-h,b=X(g,.83,$),S=N<0?re(N):{...o,x:_.lerp(o.x,y.x,b),z:_.lerp(o.z,y.z,b),y:o.y+b*.08-.136*Math.sin(Math.PI*b),pitch:o.pitch+b*.18};F?(i.rotation.y+=S.yaw-F.yaw,i.rotation.x=_.clamp(i.rotation.x+S.pitch-F.pitch,-1.15,Math.PI/2)):i.rotation.set(S.pitch,S.yaw,0,`YXZ`),F=S,i.position.set(S.x,S.y,S.z),i.updateMatrixWorld();let w=X(N,1.15,4)*(1-X(N,h-4,h)),te=(s.yaw-o.yaw)*3.4,L=r.matches?0:.009*Math.sin(1.47*N);l.root.position.set(o.x,o.y+lt(g),o.z),l.root.rotation.set((o.pitch*.79+L)*w,o.yaw,(te+L)*w,`YXZ`);let z=1-X(N,.12,1.08)+X(g,0,.85)-X(g,2.08,2.96);l.update(z,Math.max(0,N),o.y,c,P),e.windows(N,c,P),u.visible=N<3.5||N>h-3,N>h-3&&(u.position.set(m.x,.031,m.z),u.rotation.y=m.yaw),u.material.uniforms.thrust.value=1-X(l.root.position.y-(N<3.5?p.y:0)-W,0,4);let B=X(N,1,21);k.density=.019-.0156*B,k.color.setHex(1328214).lerp(ne.color,B),I.copy(i),I.position.sub(t.scene.position),I.updateMatrixWorld(),t.overMarket(N+Q,I,i),R?.update(N),n.overCity(i,a),d(N,i),C.update(N,c,z,T.channel,T.time(N),T.mask);let V=N>=h,ie=V?x.toUpperCase():N<h-6?f.zone(N):`APPROACHING `+x.toUpperCase(),H=V?`Step out`:r.matches?`Land at `+x:`Finish ride`;D.textContent!==H&&(D.textContent=H),ee.textContent!==`Flying taxi`&&(ee.textContent=`Flying taxi`);let U=`AIR `+f.code+`   /   `+ie;return E.textContent!==U&&(E.textContent=U),b===1&&(n.sendOff(ut(l,u,n.scene,P,f)),j=!0),j}return{update:B,board:z,destination:g,stepOut(){return N<h||r.matches?!1:(N=h+$,!0)},sound:C,get scene(){return A?t.scene:n.scene},get pickup(){return A},get elapsed(){return N},reflect(e,r,i){if(A)return t.reflect(e,r,i);if(N<5)return t.reflectStreet(e,r,N+Q,n.scene);if(!(N<(g===`pier`?14:h-10))){l.root.visible=!1;try{n.reflect(e,r,i)}finally{l.root.visible=!0}}}}}var X,Z,Q,$;e((()=>{v(),S(),Ae(),Ke(),ee(),nt(),it(),se(),ue(),T(),de(),q(),st(),me(),X=_.smoothstep,Z=3.7,Q=2.65,$=3.06}))();export{pt as flight,ct as prepareFlight};