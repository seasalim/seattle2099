import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{B as t,Et as n,F as r,J as i,N as a,Qt as o,Rt as s,V as c,_ as l,an as u,c as d,ct as f,ft as p,lt as m,nn as h,ot as g,r as _,tn as v,wt as y,z as b,zt as x}from"./three-C7MuTKpE.js";import{n as S,t as C}from"./air-cab-0V1CrmdI.js";import{a as w,i as T,l as ee,n as E,s as te,t as D}from"./noise-CiWhWWSK.js";import{a as O,r as ne}from"./tower-lots-CJT65nxo.js";import{_ as re,a as k,c as A,d as j,h as M,l as N,n as P,o as ie,r as F,s as ae,t as I,v as L,y as R}from"./summit-port-C8_vHy6t.js";import{B as z,H as B,U as oe,V as se,c as ce,s as le,z as ue}from"./signal-DyhOYPdo.js";import{a as V,i as de,n as fe,r as pe,t as me}from"./air-routes-Drj1Qqk_.js";import{n as he,t as ge}from"./city-BE5CqNUj.js";import{c as _e,d as ve,f as ye,s as H}from"./entrance-O9NkWdBu.js";import{n as be,t as xe}from"./air-traffic-CGhnnVaE.js";import{n as Se,t as Ce}from"./transit-audio-DHOhKmz7.js";function we(e,r,i){let a=new t,s=new n;a.setIndex(s.index),a.setAttribute(`position`,s.getAttribute(`position`)),a.instanceCount=r?480:1040;let c=2099,l=Float32Array.from({length:a.instanceCount*4},()=>((c=Math.imul(c,1664525)+0x3c6ef35f)>>>0)/4294967296);a.setAttribute(`seed`,new b(l,4));let u=new o(new h),d=new x({uniforms:{...i,velocity:u},transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
      }`}),f=new m(a,d);f.name=`Headlight rain`,f.frustumCulled=!1,f.renderOrder=15,f.visible=!1,e.add(f);let p=new h,g=-1/0;return(t,n)=>{let r=n-g;t===0?u.value.setScalar(0):r>0&&r<.2?u.value.subVectors(e.position,p).setLength(t):r!==0&&u.value.set(0,0,-t).applyQuaternion(e.quaternion),p.copy(e.position),g=n,f.visible=i.aboard.value>0}}var Te=e((()=>{_()})),Ee,De=e((()=>{Ee=`uniform float seconds, pace, aboard;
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
`})),Oe,ke=e((()=>{Oe=`// Intersect light arriving at the console and trim with a simple version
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
`}));function Ae({origin:e,destination:t}){let n=[];function r(e,t,r){n.push({position:e,tint:new l(t),reach:r})}r(new h(2.7,9.1,-8.65).add(e),0xff4525,26),r(new h(43,67,-53).add(e),7137279,36),t===`pier`?(r(new h(-47,52,-57).add(e),0xffad62,44),r(new h(-2,3.1,-20.73),0xff982e,46)):t===`westlake`?(r(new h(62,124,92).add(e),0xff9669,49),r(new h(2,5.5,-3),0xff9c49,35)):(r(new h(95,102,-67).add(e),0xff9669,51),r(new h(60,12,-61),0xffae63,63));let i=new h,a=new h,o=new l(0xffc189);return(e,t,r,s,c)=>{t.setScalar(0),r.setScalar(0);for(let{position:a,tint:o,reach:s}of n){i.subVectors(a,e);let n=i.lengthSq()/(s*s),c=1/(1+n*n);t.addScaledVector(i.normalize(),c),r.r+=o.r*c,r.g+=o.g*c,r.b+=o.b*c}if(c&&s>14.6&&s<20){c.getWorldDirection(a),c.getWorldPosition(i).addScaledVector(a,5.9).sub(e);let n=i.length();i.normalize();let l=g.smoothstep(s,14.6,15.87)*g.smoothstep(-i.dot(a),0,.68)*.89*(1-g.smoothstep(n,18,52));t.addScaledVector(i,l),r.r+=o.r*l,r.g+=o.g*l,r.b+=o.b*l}t.multiplyScalar(1/Math.max(.35,t.length()))}}function je(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey();e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=`uniform mat4 cabInverse; varying vec3 cabPoint;
`+r.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
         cabPoint=(cabInverse*modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`uniform vec3 incoming, glint, spillRay, spillRGB, cabRay;
       uniform float aboard;
       varying vec3 cabPoint;
      `+r.fragmentShader.replace(`#include <opaque_fragment>`,Oe+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>r+`-cabin`}function Me(e,t,n){let r=new Set,i=new Set;e.traverse(e=>{e instanceof m&&(e.material instanceof p&&r.add(e.material),e.material instanceof x&&e.material.uniforms.glint&&(i.add(e.material),e.renderOrder=25))});let[a]=i,{incoming:s,glint:c,seconds:u}=a.uniforms,d=new o(new h),_=new o(new l(0)),v=new o(new h),y=new o(new f),b=new o(0),S={incoming:s,glint:c,spillRay:d,spillRGB:_,aboard:b};Object.assign(a.uniforms,S),n&&(a.defines.COMPACT=1),a.blending=5,a.blendSrc=204,a.blendDst=205,a.blendSrcAlpha=200,a.blendDstAlpha=205,a.fragmentShader=Ee;for(let e of r)je(e,{...S,cabRay:v,cabInverse:y});let C=Ae(t),w=we(e,n,{seconds:u,glint:c,spillRGB:_,aboard:b}),T=g.smoothstep;return(n,r,i,a)=>{b.value=t.cabin(n),C(e.position,d.value,_.value,n,a),y.value.compose(e.position,e.quaternion,e.scale).invert();let o=c.value;v.value.copy(d.value).multiplyScalar(_.value.r+_.value.g+_.value.b).addScaledVector(s.value,o.r+o.g+o.b);let l=T(v.value.length(),0,.65);v.value.transformDirection(y.value).multiplyScalar(l),w(r,i)}}var Ne=e((()=>{_(),Te(),De(),ke()})),Pe,Fe=e((()=>{Pe=`uniform sampler2D grain;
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
`}));function Ie(e,t,n){let r=new B,i=new c(new d,O(e,t),1600);i.name=`Belltown and Denny Triangle`;let a=new f,o=new l,s=91,u=0,p=()=>((s=Math.imul(1664525,s)+0x3c6ef35f)>>>0)/4294967296;function m(e,t,n,s=!1){let c=16+p()*8,l=14+p()*9,d=p(),f=p();function m(n,r,s,c,l,p=0,m=0){i.setMatrixAt(u,a.makeScale(s,r,c).setPosition(e+p,n,t+m)),i.setColorAt(u++,o.setRGB(l,d,f))}let h=n*(f<.55?.64:.84);m(h/2,h,c,l,0),m(h,1,c+.55,l+.55,.51);let g=c*.69,_=(f<.5?-1:1)*c*.14,v=n-h;if(!s&&v>9&&d<.5){let e=Math.sign(_),t=_-e*g*.15;m(h+v/2,v,g*.7,l*.76,0,t),m(h+v*.32,v*.64,g*.3,l*.55,0,_+e*g*.35),m(n+.23,.46,g*.71,l*.77,1,t),m(n+1.43,1.94,g*.36,l*.54,.5,t)}else m((n+h)/2,v,g,l*.8,0,_),m(n+.25,.5,g+.27,l*.8+.27,d<.81?1:.5,_),m(n+1.48,1.96,g*.6,l*.64,.5,_);if(n>81&&(m(n+8,12,.38,.38,.5,_),m(n+14,.74,.68,.68,1,_),r.add(e+_,n+14,t,0xff5655,6.8)),s){for(let e of[-1,1])m(h*.5,h,1.26,1.18,.5,e*(c*.5-.3),-l*.5),m(h*.55,h*.87,.18,.12,1,e*(c*.5-.3),-l*.5-.61),m(n+1.1,2.1,1.9,l*.53,.5,_+e*g*.42);for(let e=12;e<h-4;e+=18)m(e,1.32,c+1.36,l+1.37,.5),m(e-.69,.2,c+1.28,l+1.29,1)}}for(let e=-20;e<=10;e++)for(let t=-11;t<=9;t++){let r=e*32,i=t*32;if(n){if(e<-11||Math.max(Math.abs(e),Math.abs(t))<7||i<-195&&r<4&&r>-201)continue}else if(r<-409&&i<-144||r<0&&Math.abs(i-65)<31||Math.hypot(r-26,i)<323)continue;if(p()<.29)continue;let a=n?i<-196&&Math.abs(r)<120:i<-100&&r>-420&&r<-112;m(r,i,a?17+p()**1.4*66:25+p()**1.6*126,a)}i.count=u,i.computeBoundingSphere(),e.add(i),r.attach(e)}function Le(e,t,i){let a=new o(0),s=t.destination===`westlake`,c=new v(t.origin.x-155,t.origin.z-167),l=new m(new n(2400,2400).rotateX(-Math.PI/2),new x({uniforms:{seconds:a,grain:{value:i},pier:{value:c}},vertexShader:`
      varying vec3 p;
      void main(){
        p=position;
        p.xz+=vec2(-240.,-130.);
        p.y=-.56;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:Pe}));l.name=`Avenues and Elliott Bay`,e.add(l),Ie(e,a,s);let u=new r;u.position.set(c.x,3.67,c.y),e.add(u),F(u,!0);let d=I(u,new h(0,27,-64),1.12),f=new r,p;if(!s){f.rotation.y=Math.PI/2,f.position.set(225,17.44,c.y-942),e.add(f),p=ie(f,new h);let t=new r;t.position.set(c.x+620,3.67,c.y),e.add(t),F(t,!1)}let g=new r;e.add(g);let _=s?void 0:A(g,new h),y=s?void 0:j(g);return e=>{a.value=e,d(e),p?.(e),_?.(e),y?.(e)}}var Re=e((()=>{_(),ne(),P(),k(),N(),ae(),oe(),Fe()})),ze,Be=e((()=>{ze=`uniform sampler2D grain;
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
`}));function Ve(e,t,n,r){let{x:i,z:a}=t.origin,s=[[i+7,36,a-39,32,9,19,5817051],[i+39,53,a-37,26,11,21,0xf5738a],[i+66,31,a+2,37,12,28,0xffa46d]];t.destination===`center`?s.push([-389,78,-252,79,19,38,6993123],[-307,48,-305,133,24,64,7260125],[-208,98,-282,72,27,53,9353431],[-121,73,-120,86,26,50,0xb27db2],[-75,50,-27,58,16,31,6469330],[44,58,-88,53,18,42,6470359],[112,72,50,79,34,49,0xd87999],[5,104,100,98,32,36,8373722]):t.destination===`westlake`?s.push([-33,69,-210,55,21,60,0xf48362],[-4,77,-148,57,16,46,5359310],[-47,78,-74,34,21,42,6536676],[27,57,-43,33,21,44,0xf38b8d],[-11,23,-11,23,8,17,6204099],[51,30,6,32,12,29,0xffad62]):s.push([109,41,131,46,14,29,6933723],[66,30,96,41,12,34,0xff9262],[123,28,13,39,9,38,7914210],[-14,22,-66,57,15,37,8493501]);let u=new o(0),p=new c(new d(2,2,2),new x({uniforms:{seconds:u,grain:{value:n}},defines:{STEPS:r?4:7},side:1,depthWrite:!1,transparent:!0,vertexShader:`
        varying vec3 point;
        flat varying vec3 center,extent,tint;
        void main(){
          center=instanceMatrix[3].xyz;
          extent=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
          tint=instanceColor;
          point=position*extent+center;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,fragmentShader:ze}),s.length),m=new f,h=new l;return s.forEach(([e,t,n,r,i,a,o],s)=>{p.setMatrixAt(s,m.makeScale(r,i,a).setPosition(e,t,n)),p.setColorAt(s,h.setHex(o))}),p.name=`Illuminated fog banks`,p.renderOrder=2,e.add(p),e=>{u.value=e}}var He=e((()=>{_(),Be()}));function Ue(){return new x({vertexShader:`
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
    }`})}function We(e,t,n=Je){let r=[],a=new Map,o=Ue();e.traverse(e=>{e instanceof m&&e.name.endsWith(`_coping`)&&(a.set(e,e.material),e.material=o)});let s=new Set([`Seattle skyline`,`Storm ceiling`,`traffic`,`rain`,`steam`,`Rain caught under the work lamps`]);for(let t of e.children)t.visible&&(s.has(t.name)||t instanceof i)&&(r.push(t),t.visible=!1);return e.position.copy(n),t.add(e),()=>{e.removeFromParent(),e.position.set(0,0,0),e.visible=!0;for(let e of r)e.visible=!0;for(let[e,t]of a)e.material=t;o.dispose()}}function Ge(e,t){let n=new r;n.position.copy(t),e.add(n);let i=new ve,a=new ve,o=new B,s=1518132,c=3426138,l=0xea8352;i.box(s,21,-6.07,-21,153,12.1,155);for(let e=0;e<5;e++)i.box(c,22,-7.1-e*1.22,-101-e*3.25,143,10,3.28),a.box(e%2?l:7137260,22,-2.07-e*1.22,-102.4-e*3.25,143,.063,.11);for(let e=-48;e<=93;e+=4){for(let t of[-1,1]){let n=-27+t*70;i.box(s,e,-.023,n,3.96,.14,21),a.box(0xa37642,e,.059,n,.092,.015,18)}i.box(c,e,-2.77,-98.7,2.77,1.14,.79),a.box(l,e,-2.76,-99.19,1.75,.53,.37)}for(let e of[-37,33,-79]){for(let t of[-1,1]){i.box(c,20,.128,e+t*5,140,.257,.33),a.box(t<0?0xf57c4d:5160919,20,.267,e+t*5,140,.035,.075);for(let n=-45;n<=89;n+=8)i.tube(c,n,1.8,e+t*5,.079,3.6),a.box(0xffc584,n,3.67,e+t*5,.44,.126,.42),o.add(n,3.63,e+t*5,0xffad62,3.67)}for(let t=-42;t<90;t+=5)a.box(0xbaa775,t,.01,e,2.24,.01,.12)}for(let[e,t,n,r,o]of[[-23,8.16,3,29,9],[32,12.16,8,27,9],[7,6.56,-20,23,9],[31,6.56,-26,21,9],[53,6.56,-31,17,7]]){i.box(s,e,t,n,r,.47,o);for(let o=2;o<r-2;o+=3.2){let l=e-r/2+o;i.box(c,l,t+.48,n+1,2.25,.54,3.16);for(let e=-2;e<=2;e++)a.box(0xffb268,l,t+.769,n+1+e*.541,1.93,.035,.42);i.box(s,l,t+.72,n-2.41,2.46,1.21,1.88);for(let e=-3;e<=3;e++)i.box(c,l+e*.275,t+1.36,n-2.41,.158,.137,1.74)}}i.mesh(n),a.mesh(n,!0),o.attach(n)}function Ke(e){let t=new r;t.name=`Waterfront air traffic`,e.add(t);let n=[{x:157,y:41,z:197,rx:32,rz:13,rate:.32,bank:.13},{x:139,y:81,z:105,rx:33,rz:4.8,rate:-.31,bank:.083},{x:95,y:52,z:28,rx:72,rz:14,rate:.21,bank:.088},{x:35,y:33,z:-29,rx:69,rz:17,rate:-.17,bank:.095}].flatMap((e,t)=>[.54,2.58,4.7].map(n=>({...e,phase:n+t*1.12})));return xe(t,{taxis:n,ferry:{x:0,y:20,z:-91,rx:148,rz:34,rate:.078,phase:-2.53,bank:.048},couriers:[.25,3.55].map(e=>({x:33,y:16,z:7,rx:21,rz:13,rate:-.51,phase:e,bank:.15}))})}function qe(e,t,n=!1){let i=t?.origin??Je,a=ge(e,i);Ge(e,i);let o=E(),s=t?Ve(e,t,o,n):void 0,c;if(t&&t.destination!==`pier`)c=Le(e,t,o);else{let t=new r;t.position.z=44,e.add(t),F(t,!1),c=Ke(e)}return(e,t)=>{a(e,t.position),s?.(e),c(e)}}var Je,Ye=e((()=>{_(),D(),Re(),He(),pe(),he(),ye(),oe(),be(),P(),Je=new h(de.x,de.y,de.z)}));function Xe(e){let t=16e3,n=16*t,r=e.createBuffer(2,n,t),i=r.getChannelData(0),a=r.getChannelData(1),o=Float32Array.from({length:4096},(e,t)=>Math.sin(t*Math.PI/2048));function s(e,r,s,c,l){let u=Math.round(e*t),d=Math.round(s*t),f=1802240*2**((r-69)/12)/t,p=l===`pad`?6500:123,m=l===`pad`?15200:2600,h=l===`bell`?.999865:l===`bass`?.99996:1,g=l===`bell`?620:140;for(let e=0;e<d;e++){let t=(u+e)%n,r=e*f,s=Math.min(1,e/p,(d-e)/m)*c,_=r+g*o[r*2&4095];i[t]+=o[_&4095]*s,a[t]+=o[_*(l===`pad`?1.0022:1)&4095]*s,c*=h,g*=.9997}}let c=2099;function l(e,r){let s=Math.round(e*t),l=r===0||r===5||r===9,u=r===3||r===10,d=u?.104:r%2==0?.055:.023,f=0,p=37,m=l?.16:0,h=0;for(let e=0;e<5500;e++){c=Math.imul(c,1664525)+0x3c6ef35f>>>0;let t=c/0x80000000-1;f+=.55*(t-f),h+=p,p+=.012*(13.2-p);let r=m*o[h&4095]+d*(t-f+(u?.48*o[e*55&4095]:0)),l=(s+e)%n;i[l]+=r,a[l]+=r,m*=.99895,d*=u?.9984:.995}}[{bass:33,pad:[52,55,60,71],hook:[76,79,83,74,72]},{bass:29,pad:[52,57,60,67],hook:[72,76,79,81,76]},{bass:36,pad:[50,55,59,64],hook:[79,76,71,74,67]},{bass:31,pad:[50,57,59,64],hook:[71,74,81,79,76]}].forEach(({bass:e,pad:t,hook:n},r)=>{let i=4*r;t.forEach(e=>s(i,e,4.8,.028,`pad`));for(let e=0;e<12;e++)l(i+e/3,e);s(i,e,1.59,.087,`bass`),s(i+5/3,e+7,.54,.068,`bass`),s(i+2.33,e,1.08,.076,`bass`),s(i+3.66,e+12,.32,.051,`bass`),n.forEach((e,t)=>s(i+[0,2,4,7,9][t]/3,e,1.85,[.062,.039,.06,.055,.052][t],`bell`))});let u=i.slice();for(let e=0;e<n;e++)i[e]+=u[(e+n-12667)%n]*.12,a[e]+=u[(e+n-8e3)%n]*.22;return r}e((()=>{}));function U(e){let t=new Float32Array(K);return e.forEach((e,n)=>{for(let r=0;r<K;r++)t[r]+=e*et((n+1)*r)}),t}function Ze(e,t){function n(n,r,i,a,o,s){let c=s!==void 0,l=(Math.round(n*W)+G)%G,u=Math.round(i*W),d=W*Math.min(i*.36,c?.54:1.37),f=W*Math.min(i*.37,c?.99:1.63),p=tt(r),m=2**((s??-.06)/12)-1,h=Math.exp(-1/(W*(c?.163:.57))),g=a*Math.sqrt(1-o),_=a*Math.sqrt(1+o),v=(.09+.005*r)*K/W,y=4.85*K/W,b=m,x=r*317&q,S=x+90,C=S-357;for(let n=0;n<u;n++){let i=(l+n)%G,a=Y(n/d)*Y((u-n)/f),o=J[v*n+r*374&q],s=c?Y(n/(W*.98)):0,m=J[y*n+137*o&q],w=p*(1+b+.00149*o+s*(.0042*m-.004*(1-a)));b*=h,x+=w,S+=w*(1.00221+72e-5*o),C+=w*(.99734-53e-5*o);let T=a*(.86+.106*o+.029*m)*(c?1.03-.27*Y(n/u):1),ee=c?nt[x&q]+T*T*(rt[x&q]-nt[x&q])*.83:at[x&q],E=c?nt:at,te=ee*.58+(c?0:.082*J[S*2.003&q]);e[i]+=g*T*(te+.33*E[S&q]+.18*E[C&q]),t[i]+=_*T*(te+.39*E[C&q]+.15*E[S&q])}}function r(n,r,i,a){let o=Math.round(i*W),s=(Math.round(n*W)+G)%G,c=tt(r);for(let n=0;n<o;n++){let r=(s+n)%G,i=Y(n/(.35*W))*Y((o-n)/(.99*W))*a,l=n*c,u=.83*it[l&q]+.24*it[l*1.0048&q]+.13*J[l*1.998&q];e[r]+=i*u,t[r]+=i*u}}function i(n,r,i,a){let o=Math.round(n*W),s=tt(r),c=i*Math.sqrt(1-a),l=i*Math.sqrt(1+a),u=1030,d=1,f=Math.exp(-1/(1.28*W)),p=Math.exp(-1/(.227*W)),m=Math.floor(W*4.85);for(let n=0;n<m;n++){let r=(o+n)%G,i=s*n,a=d*Y(n/324)*Y((m-n)/6800),h=i+u*J[i*3.004&q],g=.83*J[h&q]+.096*J[i*2.001&q];e[r]+=c*a*(g+.21*J[i*.998&q]),t[r]+=l*a*(g+.21*J[i*1.0022&q]),u*=p,d*=f}}return{swell:n,keel:r,key:i}}function*Qe(e,t){let n=new Float32Array(1657),r=new Float32Array(2131),i=new Float32Array(2549),a=new Float32Array(3251),o=new Float32Array(11907),s=new Float32Array(17309),c=0,l=0,u=0,d=0,f=G-W*5;for(let p=0;p<1168650;p++){p&32767||(yield);let m=(p+f)%G,h=o[p%o.length],g=s[p%s.length],_=e[m]+.31*g,v=t[m]+.325*h;o[p%o.length]=_,s[p%s.length]=v,c+=.5*(n[p%n.length]-c),l+=.5*(r[p%r.length]-l),u+=.5*(i[p%i.length]-u),d+=.5*(a[p%a.length]-d),n[p%n.length]=_+.394*(c+l+u+d),r[p%r.length]=v+.394*(c-l+u-d),i[p%i.length]=.53*_+.394*(c+l-u-d),a[p%a.length]=-.61*v+.394*(c-l-u+d),p>=5*W&&(e[m]=_+.319*(c+u-l),t[m]=.918*v+.26*(l+d-c))}}function*$e(e){let t=e.createBuffer(2,G,W),n=t.getChannelData(0),r=t.getChannelData(1),i=Ze(n,r);for(let[e,t]of ot.entries()){let n=e*4;i.keel(n-.18,t[0],4.68,.052),yield;for(let e=1;e<t.length;e++)i.swell(n-.53+.074*e,t[e],5.79,.03,(e%2?1:-1)*.12*e),yield}for(let[e,t]of[[2.7,76],[9.1,73],[14.63,76],[16.3,83],[21.3,73],[28.8,71],[31.23,80],[37.3,76],[41.88,68]])i.swell(e,t,5.79,.011,.38*Math.sin(e)),yield;for(let[e,[t,n,r,a,o]]of st.entries())i.swell(t,n,r,a,e%2?.085:-.085,o),yield;for(let[e,[t,n]]of ct.entries())i.key(t,n,e%3?.049:.06,.45*Math.sin(e*2.39)),yield;return yield*Qe(n,r),t}var W,G,K,q,et,tt,J,nt,rt,it,at,Y,ot,st,ct,lt=e((()=>{W=22050,G=48*W,K=8192,q=8191,et=e=>Math.sin(2*Math.PI*e/K),tt=e=>440*2**((e-69)/12)*K/W,J=U([1]),nt=U([.96,.41,.19,.09,.028,.018]),rt=U([.71,.52,.41,.34,.275,.204,.172,.114,.088,.062,.04,.029,.018,.014]),it=U([.93,.37,.21,.14,.075,.054,.035,.022]),at=U([.89,.22,.14,.081,.079,.046,.046,.028,.011]),Y=e=>e>=1?1:e*e*(3-2*e),ot=[[33,45,52,56,59,64],[32,47,52,54,59,63],[30,45,49,52,56,61],[26,45,52,54,57,61],[28,47,54,56,63,68],[35,47,54,57,61,64],[30,45,49,52,56,61],[33,44,52,56,59,64],[32,47,52,59,63,66],[26,45,52,54,57,64],[30,45,49,52,56,61],[35,47,52,54,57,63]],st=[[1.55,47,4.72,.076,-.68],[2.34,54,3.71,.041,-.27],[5.28,63,2.52,.059,-1.35],[7.42,59,3.08,.049,.31],[12.73,57,2.41,.062,-.31],[14.58,64,2.06,.085,-1.18],[15.81,71,3.8,.105,-2.04],[18.72,68,2.08,.074,.58],[20.21,66,2.43,.062,.21],[21.92,61,2.89,.046,.59],[22.36,42,5.71,.068,-.93],[23.11,49,4.45,.035,-.37],[27.21,59,2.83,.064,-1.48],[29.36,64,2.09,.081,-.57],[30.81,68,3.4,.096,-1.76],[33.59,66,2.64,.081,.27],[35.34,63,1.54,.044,.18],[36.43,64,3.41,.065,-.72],[39.18,57,3.79,.047,.36],[43.76,54,3.89,.041,-.69]],ct=[[.14,76],[.83,71],[1.38,68],[4.16,64],[5.1,59],[8.31,68],[8.77,73],[10.37,64],[11.5,61],[14.21,69],[17.91,78],[18.47,75],[20.75,69],[23.61,66],[24.41,61],[25.46,68],[25.61,73],[28.14,64],[30.53,71],[32.21,78],[33.37,71],[36.25,76],[37.16,69],[40.76,68],[41.17,64],[42.73,61],[44.93,66],[45.52,71],[47.03,63]]})),ut,dt=e((()=>{ut=`/world/assets/air-tower-NFUZ_dER.mp3`}));function ft(e=()=>performance.now()){let t=e,n=0,r=()=>t()+n;function i(i){let a=r();t=i?()=>i.currentTime*1e3:e,n=a-t()}return{now:r,sync:i}}function pt({destination:e,code:t,seconds:n}){let r={pier:{slot:0,headline:`Ferries held for fog. Your fare clock will keep running.`,outbound:`Follow the shoreline.`,pad:`Pier pad`},westlake:{slot:1,headline:`Westlake monorail boards by credit score after midnight.`,outbound:`Direct Westlake.`,pad:`Westlake`},center:{slot:2,headline:`Solar Braid now remembers every hand that lights it.`,outbound:`Follow the bay.`,pad:`Center pad`}}[e];return{city:[{at:8,text:r.headline},{at:28,text:`Keep the air over Elliott Bay clear for a midnight departure.`}],tower:[{at:7,offset:r.slot*4,text:`Elliott ${t}, radar contact. ${r.outbound}`},{at:24,offset:12,text:`Cascade 9, hold east of the bay. Launch traffic.`},{at:n-8,offset:16+r.slot*4,text:`Elliott ${t}, ${r.pad}, cleared to land.`}]}}function mt(e,t,n,r){if(t===`off`||n<0)return{line:``};if(t===`mix`)return{line:`Rain Delay · `+gt.filter((e,t)=>_t(r)&1<<t).join(` + `)};let i=t===`city`?`Sound Passage`:t===`float`?`City FM · Original mix`:`Seattle Tower`;for(let{at:r,text:a}of e[t===`float`?`city`:t]){if(n<r)return{line:i,change:r};if(n<r+4)return{line:a,change:r+4}}return{line:i}}function ht(e,t,n){let r=new Map,i=new Set,a,o,s,c=``,l=0,u=!1,d=$e(e),f;function p(t,n,r,a,o,s){let c=e.createBufferSource();c.buffer=t,c.connect(n),i.add(c),c.onended=()=>{i.delete(c)&&s?.()},c.start(r,a,o)}function m(e,t,n){let i=r.get(e),a=i.duration,o=(n-l)%a,s=n+a-o;function c(){p(i,t,s,0,a,c),s+=a}p(i,t,n,o,a-o,c),c()}function h(){let t=performance.now();do{let t=d.next();if(t.done){if(f=void 0,r.set(0,t.value),c===`city`&&s){let t=e.currentTime;m(0,s,t),s.gain.setTargetAtTime(.74,t,.09)}return}}while(performance.now()-t<3);f=setTimeout(h,0)}function g(t,r){let i=e.currentTime;for(let{at:e,offset:a}of n.tower)l+e>=i&&p(t,r,l+e,a,3.8)}async function _(t){let n=new AbortController;o=n;try{let r=await fetch(ut,{signal:n.signal});if(!r.ok||n.signal.aborted)return;let i=await e.decodeAudioData(await r.arrayBuffer());if(n.signal.aborted||e.state===`closed`)return;a=i,g(i,t)}catch{}}function v(){o?.abort(),o=void 0;let t=e.currentTime;s?.gain.setTargetAtTime(0,t,.002);for(let e of i)e.stop(t+.014);i.clear(),s=void 0,c=``}function y(i,o,d){if(u)return;if(i!==`city`&&f!==void 0&&(clearTimeout(f),f=void 0),i===`city`&&!r.has(0)&&f===void 0&&h(),o<0||i===`off`){s&&v();return}let p=i===`mix`?i+_t(d):i;if(c===p&&Math.abs(e.currentTime-l-o)<.35)return;v(),c=p,l=e.currentTime-o,s=e.createGain(),s.gain.value=0,s.connect(t);let y=1;if(i===`tower`)a?g(a,s):n.tower.some(e=>e.at>=o)&&_(s);else if(i===`city`){if(!r.has(0))return;y=.74,m(0,s,e.currentTime)}else if(i===`float`)y=.73,r.has(8)||r.set(8,Xe(e)),m(8,s,e.currentTime);else{y=.58;let t=[1,2,4].filter(e=>_t(d)&e);for(let n of t)r.has(n)||r.set(n,re(e,n));let n=e.currentTime;for(let e of t)m(e,s,n)}s.gain.setTargetAtTime(y,e.currentTime,.012)}function b(){u=!0,clearTimeout(f),v(),r.clear(),a=void 0}return{update:y,dispose:b}}var gt,_t,vt=e((()=>{M(),lt(),dt(),gt=[`Drums`,`Bass`,`Guitar`],_t=e=>e&7||7}));function yt(e,t,n,r){let i=e.createGain();i.gain.value=0,i.connect(e.destination);let a=ht(e,i,n),o=e.currentTime;i.gain.setTargetAtTime(.75,o,.11);let s=e.createBufferSource();s.buffer=Se(e),s.loop=!0,s.start();function c(t,n){let r=e.createBiquadFilter();r.type=t,r.frequency.value=n,r.Q.value=.61;let a=e.createGain();return a.gain.value=0,s.connect(r).connect(a).connect(i),{hz:r.frequency,gain:a.gain}}let l=c(`lowpass`,3700),u=c(`bandpass`,610),d=c(`bandpass`,121),f=[1,1.013,2.006,3.008,5.008].map((t,n)=>{let r=e.createOscillator(),a=e.createGain(),o=e.createStereoPanner();return a.gain.value=0,o.pan.value=n%2?.48:-.48,r.connect(a).connect(o).connect(i),r.start(),{voice:r,gain:a.gain,ratio:t}}),p=new Set;function m(t,n){let r=e.currentTime+n,a=e.createOscillator(),o=e.createGain();a.frequency.value=t,o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(.037,r+.025),o.gain.exponentialRampToValueAtTime(1e-5,r+1.53),a.connect(o).connect(i),p.add(a),a.onended=()=>p.delete(a),a.start(r),a.stop(r+1.58)}let h;function g(n,r,i,o,s,c){a.update(o,s,c);let p=e.currentTime,g=Math.min(1,r/14),_=(e,t)=>e.setTargetAtTime(t,p,.107);_(l.gain,.138+.128*i),_(l.hz,1550+4100*i),_(u.hz,512+750*g),_(u.gain,.05+.245*g*g),_(d.gain,.17+.4*g);let v=(57+47*g)*(1+.004*Math.sin(3*n));for(let[e,t]of f.entries())_(t.voice.frequency,v*t.ratio),_(t.gain,(.022+g*.027)*(e===1?.46:1)/t.ratio);h!==void 0&&h<0&&n>=0&&n<1&&(m(440,.24),m(659.25,.47),m(830.61,.69)),h!==void 0&&h<t-1&&n>=t-1&&(m(659.25,0),m(440,.24)),h=n}return r(e),{update:g,reset(){h=void 0},dispose(){r(),a.dispose(),i.disconnect(),s.stop();for(let e of f)e.voice.stop();for(let e of p)e.stop()}}}var bt,xt=e((()=>{Ce(),ce(),vt(),bt=(e,t,n)=>le(r=>yt(r,e,t,n))}));function St(e,t,n){let{scene:a,rooftops:o,lane:s}=e,c=s.visible;s.visible=!1,se(s);let l=new r,u=new r,d=new Set([`Storm ceiling`,`Downtown waterfront`,`rain`]);for(let e of[...t.children])e===a||e===n||e instanceof i||d.has(e.name)||l.add(e);return l.visible=!1,t.add(l),{update(e){if(e>=7&&a.visible){u.position.copy(a.position);for(let e of o)e.visible&&e.parent===a&&u.add(e);t.add(u),a.visible=!1,se(a)}e>=9&&(l.visible=!0)},restore(){u.children.length&&a.add(...u.children),u.removeFromParent(),a.visible=!0,s.visible=c,l.children.length&&t.add(...l.children),l.removeFromParent()}}}var Ct=e((()=>{_(),ue()}));function wt(e,t,n){let r=document.createElement(`div`);r.id=`radio`,r.hidden=!0,r.innerHTML=`
    <button id="tune" aria-keyshortcuts="T">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">
        <path d="M3 10v4m4-9v14m5-11v8m5-13v18m4-12v6"/>
      </svg><span></span><kbd>T</kbd>
    </button>
    <small role="status"></small>
    <button id="listen" hidden>Listen</button>`,document.body.append(r);let i=r.querySelector(`#tune`),a=i.querySelector(`span`),o=r.querySelector(`small`),s=r.querySelector(`#listen`),c=document.querySelector(`#sound`),l=R(),{now:u,sync:d}=ft(),f,p,m,h=()=>f===void 0?-1:((p??u())-f)/1e3;function g(){window.clearTimeout(m);let t=h(),{line:n,change:r}=mt(e,X,t,l);o.hidden=!n,o.textContent=n,a.textContent=Tt[X],i.setAttribute(`aria-label`,Tt[X]+` · Switch to `+Tt[Et[X]]),s.hidden=X===`off`||c.hidden||c.getAttribute(`aria-pressed`)===`true`,r!==void 0&&!document.hidden&&(m=window.setTimeout(g,Math.max(16,Math.ceil((r-t)*1e3))))}let _=new MutationObserver(g);_.observe(c,{attributes:!0,attributeFilter:[`aria-pressed`,`hidden`]});function v(){r.hidden||document.body.classList.contains(`clean`)||(X=Et[X],g(),n())}return window.addEventListener(`keydown`,e=>{e.code!==`KeyT`||e.repeat||e.ctrlKey||e.metaKey||e.altKey||v()},{signal:t}),document.addEventListener(`visibilitychange`,()=>{document.hidden?p=u():p!==void 0&&(f!==void 0&&(f+=u()-p),p=void 0),g()},{signal:t}),i.addEventListener(`click`,v,{signal:t}),s.addEventListener(`click`,()=>{s.hidden||c.click()},{signal:t}),t.addEventListener(`abort`,()=>{_.disconnect(),window.clearTimeout(m),r.remove()},{once:!0}),{get channel(){return X},mask:l,sync:d,time(e){return f===void 0&&e>=0&&(f=u(),r.hidden=!1,g()),h()}}}var Tt,Et,X,Dt=e((()=>{vt(),L(),Tt={city:`City FM`,float:`Night Float`,tower:`Tower`,mix:`Rain Delay`,off:`Radio off`},Et={city:`float`,float:`tower`,tower:`mix`,mix:`off`,off:`city`},X=`city`}));async function Ot(e,t,n,r,a,o,c){let l=fe(c),d=new s;d.fog=t.fog,r.traverseVisible(e=>{e instanceof i&&e.parent!==r&&d.add(e.clone())});let f=new u(1,1,{depthBuffer:!1});function p(r,i=t){let a=e.getRenderTarget();try{return e.setRenderTarget(f),e.compileAsync(i,n,r)}finally{e.setRenderTarget(a)}}try{let e=new s;e.fog=t.fog,t.add(e);let n=C(l),r=Me(n.root,l,o),c=Mt();e.add(n.root,c),await p(t),a.throwIfAborted();let u=qe(e,l,o);if(o){for(let e of t.children)e instanceof i&&d.add(e.clone());await p(d,e)}else await p(d);return{owned:e,cab:n,wash:c,animate:u,touch:o,route:l,windows:r}}finally{f.dispose()}}function kt(e){let t=Math.max(0,e-2.63);return t*t*3.4/(1+.22*t)}function At(e,t,n,r,{pad:i,seconds:a,destination:o}){let c=new s;c.add(e.root,t),n.add(c);let l=$;return{advance(n){l+=n;let s=o===`pier`?Math.max(0,l-4.17):0,c=V+kt(l);return e.root.position.set(i.x+s*s*2.3,c,i.z-s*s*1.25),e.root.rotation.set(.095*Z(s,0,1),i.yaw-1.1*Z(s,0,2),-.07*Z(s,0,1),`YXZ`),e.update(0,a,c,0,r+l-$),t.material.uniforms.thrust.value=1-Z(c-V,0,4),l>16},dispose(){c.removeFromParent(),z(c)}}}function jt(e,t){let n=e.position.clone().add(t.origin),r=e.rotation.y,i=e.rotation.x,a=Math.atan2(Math.sin(H.yaw-r),Math.cos(H.yaw-r)),o=new h(-2.1,0,0).applyAxisAngle(new h(0,1,0),H.yaw),s=t.sample(0);return e=>{let t=1+e/Pt,c=Z(t,0,.78),l=Z(t,.47,1),u=s.x+o.x,d=s.z+o.z;return{x:g.lerp(g.lerp(n.x,u,c),s.x,l),y:g.lerp(n.y,s.y,l)-.144*Math.sin(Math.PI*l),z:g.lerp(g.lerp(n.z,d,c),s.z,l),yaw:r+a*Z(t,.39,1),pitch:g.lerp(i,s.pitch,l)-.145*Math.sin(Math.PI*t)}}}function Mt(){let e=new m(new n(6,7).rotateX(-Math.PI/2),new x({transparent:!0,depthWrite:!1,uniforms:{thrust:new o(0)},vertexShader:`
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
    }`}));return e.position.set(H.x,.031,H.z),e.rotation.y=H.yaw,e}function Nt(e,t,n,r,i,o,s){let{owned:c,cab:l,wash:u,animate:d,route:f}=e,{origin:p,pad:m,seconds:h,destination:_,sample:v,stepOut:b}=f,x=w[_],S=pt(f),C=wt(S,i,s),T=bt(h,S,C.sync),ee=document.querySelector(`h1`),E=document.querySelector(`.place p`),D=document.querySelector(`#travel span`),O=document.createElement(`button`);O.id=`stay`,O.hidden=!0,O.textContent=`Stay here`,te(O,o,i),D.parentElement.after(O);let ne=n.scene.fog,re=new a(1328214,.019),k=!0,A=!1,j=0,M=0,N=0,P,ie,F=new y,ae=_===`pier`?t.scene.getObjectByName(`Rainier · free passage`):void 0,I,L;i.addEventListener(`abort`,()=>{L?.restore(),I?.(),t.beacon.visible=!0,c.removeFromParent(),n.scene.fog=ne,A||c.add(l.root,u),z(c),O.remove(),document.body.classList.remove(`in-taxi`)},{once:!0}),t.scene.add(l.root,u),t.beacon.visible=!1,document.body.classList.add(`in-taxi`);function R(i){return j<Q?!1:(k=!1,O.hidden=!0,ie=jt(i,f),u.position.x+=p.x,u.position.z+=p.z,u.position.y+=p.y,c.add(l.root,u),I=We(t.scene,n.scene,p),e.touch&&(L=St(t,n.scene,c)),n.scene.fog=re,M=r.matches?f.still:-2.65,!0)}function B(i,a){if(r.matches&&(a=0),N+=a,k){t.update(i,a),j=r.matches?Q:Math.min(Q,j+a);let e=9*(1-Z(j,0,2.85)),n=Z(j,2.78,Q),o=r.matches?0:.026*Math.sin(N*2.3);return l.root.position.set(H.x,V+e+o,H.z),l.root.rotation.set(.035*e,H.yaw,0,`YXZ`),l.update(n,0,V+p.y,0,N),u.material.uniforms.thrust.value=1-Z(e,0,4),T.update(-1,Math.min(5,e),1,C.channel,-1,C.mask),O.hidden=j<Q,D.textContent=O.hidden?`Cancel pickup`:`Board for `+x,E.textContent=O.hidden?`AIR TAXI   /   INBOUND`:`AIR TAXI   /   READY TO BOARD`,!1}r.matches&&M<0&&(M=f.still,P=void 0),P&&(M+=a);let o=v(M),s=v(M+.05),c=r.matches?0:Math.hypot(s.x-o.x,s.y-o.y,s.z-o.z)/.05,_=M-h,y=Z(_,.83,$),S=M<0?ie(M):{...o,x:g.lerp(o.x,b.x,y),z:g.lerp(o.z,b.z,y),y:o.y+y*.08-.136*Math.sin(Math.PI*y),pitch:o.pitch+y*.18};P?(i.rotation.y+=S.yaw-P.yaw,i.rotation.x=g.clamp(i.rotation.x+S.pitch-P.pitch,-1.15,Math.PI/2)):i.rotation.set(S.pitch,S.yaw,0,`YXZ`),P=S,i.position.set(S.x,S.y,S.z),i.updateMatrixWorld();let w=Z(M,1.15,4)*(1-Z(M,h-4,h)),te=(s.yaw-o.yaw)*3.4,I=r.matches?0:.009*Math.sin(1.47*M);l.root.position.set(o.x,o.y+kt(_),o.z),l.root.rotation.set((o.pitch*.79+I)*w,o.yaw,(te+I)*w,`YXZ`);let R=1-Z(M,.12,1.08)+Z(_,0,.85)-Z(_,2.08,2.96);l.update(R,Math.max(0,M),o.y,c,N),u.visible=M<3.5||M>h-3,M>h-3&&(u.position.set(m.x,.031,m.z),u.rotation.y=m.yaw),u.material.uniforms.thrust.value=1-Z(l.root.position.y-(M<3.5?p.y:0)-V,0,4);let z=Z(M,1,21);re.density=.019-.0156*z,re.color.setHex(1328214).lerp(ne.color,z),F.copy(i),F.position.sub(t.scene.position),F.updateMatrixWorld(),t.overMarket(M+Pt,F,i),L?.update(M),e.windows(M,c,N,ae),n.overCity(i,a),d(M,i),T.update(M,c,R,C.channel,C.time(M),C.mask);let B=M>=h,oe=B?x.toUpperCase():M<h-6?f.zone(M):`APPROACHING `+x.toUpperCase(),se=B?`Step out`:r.matches?`Land at `+x:`Finish ride`;D.textContent!==se&&(D.textContent=se),ee.textContent!==`Flying taxi`&&(ee.textContent=`Flying taxi`);let ce=`AIR `+f.code+`   /   `+oe;return E.textContent!==ce&&(E.textContent=ce),y===1&&(n.sendOff(At(l,u,n.scene,N,f)),A=!0),A}return{update:B,board:R,destination:_,stepOut(){return M<h||r.matches?!1:(M=h+$,!0)},sound:T,get scene(){return k?t.scene:n.scene},get pickup(){return k},get elapsed(){return M},reflect(e,r,i){if(k)return t.reflect(e,r,i);if(M<5)return t.reflectStreet(e,r,M+Pt,n.scene);if(!(M<(_===`pier`?14:h-10))){l.root.visible=!1;try{n.reflect(e,r,i)}finally{l.root.visible=!0}}}}}var Z,Q,Pt,$;e((()=>{_(),S(),Ne(),Ye(),ee(),xt(),Ct(),ue(),pe(),T(),me(),vt(),Dt(),_e(),Z=g.smoothstep,Q=3.7,Pt=2.65,$=3.06}))();export{Nt as flight,Ot as prepareFlight};