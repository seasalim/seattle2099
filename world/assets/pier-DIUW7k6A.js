import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{L as t,z as n}from"./bakery-site-B8ZyzW9n.js";import{t as r}from"./cab-departure-BayOuAaB.js";import{$ as i,At as a,B as o,Dt as s,Et as c,Ft as l,G as u,H as d,I as f,It as p,J as m,K as h,L as g,Mt as _,Nt as v,Pt as y,Q as b,R as x,U as ee,V as S,W as C,X as te,Y as w,Z as ne,ct as T,dt as E,et as D,jt as re,l as ie,lt as ae,p as oe,q as se,st as O,tt as k,u as ce,z as A}from"./stock-C4KMFNBS.js";import{$t as le,D as ue,Dt as de,Et as fe,F as pe,Gt as me,I as he,L as ge,Lt as _e,M as j,N as ve,O as ye,Ot as be,Qt as xe,Rt as Se,T as Ce,V as we,Wt as Te,Xt as Ee,Yt as De,Zt as Oe,_ as ke,b as M,bt as Ae,c as je,ct as Me,en as Ne,f as Pe,ft as Fe,in as Ie,jt as Le,lt as Re,m as ze,nn as Be,ot as Ve,q as He,r as N,rn as P,t as Ue,u as We,ut as Ge,xt as Ke,y as qe,zt as Je}from"./three-wF71lUfW.js";import{n as Ye,t as Xe}from"./market-sign-Bo_AyY1V.js";import{m as Ze,p as F}from"./analytics-Dru8Rgx_.js";import{F as Qe,I as $e,L as et,N as tt,P as nt,R as rt,f as it,h as at,l as ot,m as st,n as ct,t as lt,z as ut}from"./sound-session-QTkcp9eF.js";import{D as dt,E as ft,b as pt,n as mt,t as ht,x as gt}from"./shoppers-Cvj3AhH7.js";import{l as _t,s as vt,v as yt,y as bt}from"./index-CuGMLTh8.js";import{h as xt,m as St}from"./opening-32xgU9sG.js";import{n as Ct,t as wt}from"./blade-gHXMAs1h.js";import{a as Tt,c as Et,d as Dt,f as Ot,h as kt,i as At,l as jt,m as Mt,n as Nt,o as Pt,p as Ft,r as It,s as Lt,t as Rt,u as zt}from"./sunbreak-2hRUH0K6.js";import{n as Bt,t as Vt}from"./work-lights-CLZxFYKC.js";import{a as Ht,d as Ut,l as Wt,s as Gt}from"./tideline-CdFAb8E2.js";import{n as Kt,t as qt}from"./announcements-3xznP-YZ.js";import{a as Jt,c as Yt,d as Xt,f as Zt,i as Qt,l as $t,n as en,o as tn,p as nn,r as rn,s as an,t as on,u as sn}from"./course-OYAai-5l.js";import{a as cn,i as ln,n as un,o as dn,r as fn}from"./lift-signs-Bxo-s1ZE.js";function pn(e){let t=et();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.clay={value:t},e.vertexShader=`varying vec3 gate; varying float vertical;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
    gate=position;
    vertical=normal.y;`),e.fragmentShader=`uniform sampler2D clay; varying vec3 gate; varying float vertical;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec2 p=abs(vertical)>.5 ? gate.xz : vec2(gate.x+gate.z,gate.y);
    vec2 scale=vertical>.5 ? vec2(.48,.32) : vec2(.234,.084);
    vec2 tile=p/scale;
    tile.x+=.5*mod(floor(tile.y),2.);
    vec2 seam=abs(fract(tile+.5)-.5)*scale;
    float joint=min(seam.x,seam.y);
    float blur=.001+.5*fwidth(joint);
    float mortar=(1.-smoothstep(.003-blur,.003+blur,joint))*min(1.,.008/blur);
    float face=texture2D(clay,(floor(tile)+.5)/256.).r;
    float soot=texture2D(clay,p*vec2(.038,.006)).r;
    float grit=texture2D(clay,p*.57).r;
    vec3 base=mix(vec3(.048,.016,.013),vec3(.29,.082,.039),face);
    base=mix(base,vec3(.204,.137,.096),mortar)*(.22+.65*soot+.64*grit);
    float pool=length(vec2(abs(gate.x)-2.85,gate.y-2.38));
    float inside=step(gate.z,-.02)*step(abs(gate.x),2.05);
    float cone=exp(-1.18*pool)+inside*(.24+.49*exp(-abs(gate.y-2.27)));
    vec3 light=mix(vec3(.49,.62,.8),vec3(1.17,.63,.8),smoothstep(4.,7.,gate.y));
    light+=vec3(3.9,1.43,.36)*cone;
    outgoingLight=base*light*(.37+.63*smoothstep(.05,.72,gate.y))+.21*outgoingLight;
    if(vertical>.5){
      float spill=exp(-1.76*abs(gate.x+.17*(grit-.5)))*(.72+.28*cos(gate.z*2.9+3.6));
      outgoingLight=(vec3(.05,.061,.072)+vec3(.32,.096,.021)*spill)
        *(.34+grit)*(.56+.7*face)*(1.-.81*mortar);
    }else if(vertical<-.5){
      outgoingLight=vec3(.114,.038,.022)*(.51+grit)*(1.-.68*mortar);
    }
    #include <opaque_fragment>`)}}function mn(e){let t=document.createElement(`canvas`);t.width=1536,t.height=1024;let n=t.getContext(`2d`);n.fillStyle=`#0d1c26`,n.fillRect(0,0,1536,1024),n.textAlign=`center`,n.textBaseline=`middle`;let r=`#fff0c4`,i=`#50ffdd`,a=`#ff5a40`;function o(e,t,i,a,o,s=r){n.font=`900 `+a+`px Arial,sans-serif`,n.fillStyle=s,n.fillText(e,t,i,o)}function s(e,t,r,i){n.beginPath(),n.fillStyle=i,n.arc(e,t,r,0,Math.PI*2),n.fill()}n.save(),n.shadowColor=a,n.shadowBlur=24;for(let e=0;e<2;e++)o(`P O S T     A L L E Y`,768,103,156,1238);for(let e of[73,1463])s(e,96,40,a),s(e,96,32,`#21111e`),o(`↑`,e,93,66,66);n.restore(),n.fillStyle=`#faaf55`,n.fillRect(0,192,512,832),s(256,584,207,`#bd3826`);for(let e=0;e<17;e++)n.fillStyle=`#faaf55`,n.fillRect(34,602+e*13,444,1+e*.44);n.save(),n.translate(228,564),n.rotate(-.39),n.fillStyle=`#142637`,n.fill(new Path2D(`M-179 12 Q-152 -69 -28 -63 L24 -106 L43 -95 L45 -54 Q137 -29 159 -12 L242 -50 Q205 -2 235 49 L159 17 Q91 57 61 48 L15 80 L15 48 Q-96 72 -179 12`)),s(-129,-18,8,r);for(let e=-89;e<=107;e+=14)s(e,-37+Math.abs(e)*.187,3.6,`#76b3a0`);n.restore(),o(`WILD`,256,294,132,431,`#142637`),o(`KING SALMON`,256,846,72,456,`#142637`),o(`P I K E    P L A C E    F I S H`,256,941,30,430,`#822f21`),n.strokeStyle=`#b78455`,n.lineWidth=6,n.strokeRect(531,211,474,794),o(`H I L L C L I M B`,768,283,42,436),n.lineWidth=10,n.strokeStyle=i,n.beginPath(),n.moveTo(608,407),n.lineTo(608,648),n.lineTo(661,701),n.lineTo(661,864),n.stroke();for(let[e,t]of[`MARKET`,`POST ALLEY`,`LOOKOUT`,`PIER 57`].entries()){let n=408+e*152;s(e>1?661:608,n,23,e===1?a:i),s(e>1?661:608,n,12,`#122639`),o(t,835,n,42,252,e===1?`#ff916e`:r)}o(`W E S T E R N`,1280,266,46,470,i),o(`PIER 57`,1280,395,106,478),o(`↑`,1280,538,160,456),n.fillStyle=`#8b2e1a`,n.fillRect(1024,663,512,361),o(`P O S T`,1280,738,92,463),o(`ALLEY`,1280,884,136,463),o(`M A R K E T   L E V E L`,1280,980,29,451);let c=new Pe(t);c.colorSpace=_e,c.anisotropy=4;let l=[],u=[],d=[];function f(e,t,n,r,i,a,o,s,c){let f=l.length/3;for(let d of[-.5,.5])for(let f of[-.5,.5])l.push(e+f*r,t+d*i,n),u.push((a+s/2+f*(s-5))/1536,1-(o+c/2-d*(c-5))/1024);d.push(f,f+1,f+3,f,f+3,f+2)}f(0,3.267,3.591,5.91,.65,0,0,1536,192),f(-3.139,1.517,.101,1.092,1.764,0,192,512,832),f(3.139,1.517,.101,1.092,1.764,512,192,512,832),f(-.602,2.647,-4.89,1.29,.89,1024,663,512,361),f(-.602,2.647,-5.03,-1.29,.89,1024,192,512,466);let p=new We;p.setAttribute(`position`,new j(l,3)),p.setAttribute(`uv`,new j(u,2)),p.setIndex(d),e.add(new Re(p,new Ge({map:c})))}function hn(e){let t=new pe;t.name=`Post Alley passage`,t.position.set(0,8,103),t.rotation.y=Math.PI,e.add(t);let n=new Se;Ye(n,!0);let r=n.getObjectByName(`Public Market Center`);r.position.set(0,9.47,.14),r.rotation.y=0,t.add(r);let i=new F,a=new F,o=new F,c=new rt,l=i.box.bind(i,7616300),u=a.box.bind(a),d=o.box.bind(o),f=new M(.27,1,1,12),p=new M(1,1,1,10);function m(e,t,n,r){u(I,e,(r+t)/2,n,.027,r-t,.027),a.shape(f,I,e,t+.098,n,.209,.158,.209),a.shape(p,_n,e,t+.012,n,.215,.034,.215),o.shape(p,bn,e,t-.024,n,.152,.048,.152),o.shape(p,yn,e,t-.086,n,.072,.117,.072),c.add(e,t-.126,n,0xf47a27,.788)}function h(e,t,n,r){u(I,e,t,.051,n,1.71,.102);let i=r?[0xffcd74,0x9d5033,0xba6227,7946295]:[2244954,1453113,1323070,1590358];for(let r=0;r<6;r++){let a=e+n*(r-2.5)/6;for(let o=0;o<3;o++){let s=i[(r*r+o+Math.floor(e*e))%4];d(s,a,t+(o-1)*.51,.112,n/6-.023,.485,.024)}r%2==0&&u(gn,a+n/12,t,.126,.046,1.62,.07)}for(let r of[-1,1])u(vn,e,t+r*.865,.113,n+.23,.091,.209)}function g(e){l(e*6.425,3.271,-4.6,9.15,6.542,9.2);for(let t=0;t<3;t++)h(e*(4.93+t*2.37),5.21,2.126,t===+(e<0));h(e*1.669,5.21,2.93,!0);for(let t of[6.16,9.36])h(e*t,1.952,2.71,t<8);for(let t of[4.45,7.36,10.78]){u(I,e*t,3.25,.079,.127,6.5,.152);for(let n of[.38,2.79,4.04,6.31])u(_n,e*t,n,.098,.161,.085,.195)}for(let t of[2.287,4.036]){a.shape(p,vn,e*t,1.997,.094,.068,3.994,.068);for(let n of[.22,1.95,2.76,3.92])a.shape(p,_n,e*t,n,.094,.084,.061,.084)}let t=4.036*e;a.shape(p,I,t,1.137,.168,.056,.097,.056,0,Math.PI/2),a.shape(new Ee(.112,.016,6,18),0xb42e25,t,1.137,.222);for(let e=0;e<3;e++)u(0xa62e19,t,1.137,.222,.224,.014,.017,e*Math.PI/3);u(I,e*3.139,1.517,.047,1.217,1.913,.094);for(let t of[-1,1])u(_n,e*3.139+.578*t,1.517,.115,.038,1.85,.069);u(gn,e*3.139,2.505,.113,1.28,.087,.224),d(yn,e*3.139,2.458,.166,1.136,.025,.093),c.add(e*3.139,2.42,.169,0xb46024,.408,1.81),u(I,e*1.961,1.799,.074,.219,3.598,.148),d(xn,e*1.91,1.504,.154,.033,2.694,.019)}g(-1),g(1),u(gn,0,-4.32,-4.59,22,8.602,9.19),l(0,5.082,-4.6,3.7,2.92,9.2),l(0,3.186,-6.467,3.7,.872,.134),u(I,0,6.579,-4.526,22.47,.198,9.64),u(vn,0,6.706,-4.552,22.55,.093,9.771),u(I,0,4.157,.122,21.98,.109,.322),u(_n,0,4.238,.099,22.1,.052,.257),l(0,-.032,-3.2,3.71,.064,6.4);for(let e=0;e<13;e++)u(I,0,.003,-.181-e*.027,3.46,.006,.013);for(let e of[-1,1]){for(let t of[.141,1.065,3.087])u(vn,1.793*e,t,-3.195,.092,.093,6.39);for(let t=0;t<4;t++){let n=-.74-1.413*t;u(gn,1.794*e,1.808,n,.112,3.616,.192),d(yn,1.729*e,.247,n,.028,.212,.109),c.add(1.703*e,.246,n,0xd45a0b,.47),u(I,.922*e,3.478,n,1.854,.228,.198)}}for(let e of[-1.286,-3.536,-5.98])m(0,2.964,e,3.63);u(I,-.602,2.647,-4.96,1.358,.959,.135);for(let e of[-1,1])u(_n,-.602+e*.465,3.31,-4.96,.03,.443,.03);u(I,0,3.649,1.737,7.19,.133,3.733,0,.141);for(let e=-6;e<=6;e++)u(vn,e*.578,3.718,1.737,.057,.09,3.721,0,.141);for(let e of[-1,1])u(gn,e*3.558,3.624,1.743,.098,.233,3.669,0,.141),u(I,e*3.47,4.56,1.76,.051,.051,4.126,0,.526),u(_n,e*3.47,5.574,.118,.224,.227,.187),m(e*2.54,2.951,2.215,3.621);u(I,0,3.268,3.465,7.241,.784,.244);for(let e of[2.898,3.651])u(_n,0,e,3.501,7.277,.062,.244),d(yn,0,e,3.63,7.158,.019,.019);let _=new F;for(let e of[-1,1])for(let t of[-1,1])_.box(xn,e*3.273+t*.117,3.271,3.607,.054,.354,.028,t*.741);let v=_.mesh(t,!0);return v.name=`Market passage indicators`,pn(i.mesh(t).material),s(a.mesh(t).material,`metal`),o.mesh(t,!0),c.attach(t),mn(t),e=>{v.material.color.setScalar(.69+.28*Math.cos(e*2.37))}}var I,gn,_n,vn,yn,bn,xn,Sn=e((()=>{c(),N(),Xe(),Ze(),ut(),$e(),I=2175037,gn=3232355,_n=0xbb7946,vn=8933431,yn=0xffa74a,bn=0xffecc5,xn=5832679}));function Cn(e){return 4*(Ve.clamp((e-53)/18,0,1)+Ve.clamp((e-78)/18,0,1))}function wn(e,t,n){if(e.z<=35.85&&n<=35.85)return!1;let r=e=>e<=35.85?1/0:Tn.find(([,t])=>e<=t)[2];if(n=Math.min(n,it),Math.abs(e.x)>r(n)&&(n=e.z),n<=35.85)return e.z=n,e.x=Ve.clamp(t,-5.7,6.25),!0;let i=r(n);return e.x=Ve.clamp(t,-i,i),e.z=n,!0}var Tn,En=e((()=>{N(),ot(),Tn=[[35.85,44.8,2.94],[44.8,52.2,8],[52.2,71.55,3.45],[71.55,77.45,4.8],[77.45,96.55,3.45],[96.55,it,4.18]]}));function Dn(e){let t=new Se,n=ht(t,new P,[{x:-5.91,z:72.47,yaw:2.74,height:1.02,coat:2705270,accent:0xf24453,gear:`umbrella`},{x:-5.64,z:73.92,yaw:2.21,height:.96,coat:9917502,accent:0xffaf3d,gear:`phone`},{x:5.83,z:72.77,yaw:-2.87,height:.98,coat:1472374,accent:7663308,gear:`umbrella`},{x:5.72,z:74.44,yaw:-2.54,height:1.05,coat:0xbb6c31,accent:0xd33f55,gear:`pack`}]),r=t.getObjectByName(`shoppers`);r.position.y=4;for(let e of r.children)e instanceof we&&(e.frustumCulled=!0,e.boundingSphere=new Te(new P(0,1,73.5),7.4));e.add(r);let i=new we(new je(.14,.064,.52),new Ge,36),a=new ke,o=new Me().makeRotationX(-Math.atan2(4,18));for(let e=0;e<36;e++){let t=70.5-Math.floor(e/2);i.setMatrixAt(e,o.setPosition(e%2?3.88:-3.88,Cn(t)+1.1,t))}e.add(i);let s=-1,c=!1;return(e,t,r)=>{let o=e.position.z>=71&&e.position.z<=78;(t<s||!o)&&(s=-1),o&&!c&&(s=t),c=o,n(t,0,e);for(let e=0;e<36;e++){let n=s<0?0:(t-s)*7-Math.floor(e/2),o=r||s<0?.34:.22+.78*Math.exp(-n*n*.35);i.setColorAt(e,a.setHex(e%2?0xffbe47:6945535).multiplyScalar(o))}i.instanceColor.needsUpdate=!0}}var On=e((()=>{N(),mt(),En()})),kn,An=e((()=>{kn=`uniform sampler2D grain;
uniform float seconds;
varying vec2 surface;
varying vec3 point;

float field(vec2 q) {
  return texture2D(grain,q/256.).r;
}

float stripe(float d,float width) {
  float blur=.001+.58*fwidth(d);
  return 1.-smoothstep(width-blur,width+blur,abs(d));
}

// Reflections on the incline need a different plane from the flat pier.
// Use the wheel's real centre and radius and the two rail light heights
// without scheduling another mirrored render for each flight.
vec3 glints(vec3 ray,float edge,float incline) {
  float forward=max(.05,-ray.z);
  vec2 wheel=point.xy+ray.xy*(point.z+25.)/forward-vec2(0.,27.2);
  float radius=abs(length(wheel)-24.6);
  float rim=exp(-.39*radius)+.17*exp(-.093*radius);
  vec3 color=vec3(.014,.19,.75)*rim*smoothstep(.39,.88,-ray.z);
  float side=sign(ray.x);
  float t=(edge-side*point.x)/max(.04,abs(ray.x));
  float height=t*(ray.y-ray.z*incline);
  vec3 ink=mix(vec3(.04,.64,.73),vec3(.99,.358,.073),step(0.,side));
  float rail=exp(-7.*abs(height-1.01))+.5*exp(-26.*abs(height-.12));
  color+=ink*rail*smoothstep(.035,.19,abs(ray.x))*(1.-smoothstep(4.,15.,t));
  return color;
}

// The lookout's inset bronze rose points down the path toward the water.
vec3 compass(vec3 color,vec2 offset,float grit) {
  float r=length(offset);
  float a=atan(offset.y,offset.x);
  float circle=stripe(r-1.21,.032)+stripe(r-1.04,.012);
  float tick=stripe(sin(a*32.),.17)*stripe(r-1.124,.048);
  float marks=stripe(sin(a*4.),.042)*stripe(r-1.12,.09);
  float star=.9*r*abs(sin(a*4.))+r;
  float rays=stripe(star,.95-.135*(1.-cos(4.*a)));
  float enamel=stripe(r,.972);
  color=mix(color,color*.42+vec3(.006,.031,.042),enamel);
  float raised=.4+.65*grit+.26*step(0.,sin(a*8.));
  vec3 metal=vec3(.47,.213,.065)*raised;
  color=mix(color,metal,clamp(circle+tick+marks+rays,0.,1.));
  return mix(color,vec3(.089,.66,.62),stripe(r,.111)+stripe(r-.178,.015));
}

void main(){
  vec2 p=point.xz;
  vec3 delta=cameraPosition-point;
  float distanceToEye=length(delta);
  vec3 eye=delta/max(.01,distanceToEye);
  bool ramp=surface.x>.5;
  bool steps=surface.x>1.5;
  float edge=ramp?3.88:(p.y<90.?6.88:4.88);
  float incline=ramp?.222222:0.;
  // Water sheets downhill along the ramp but pools on level treads.
  vec2 runoff=(ramp&&!steps)?vec2(2.8,.86):vec2(1.62,1.85);
  float wet=field(p*runoff)+.34*(field(p*7.23)-.5);
  float grit=field(p*vec2(133.,177.));
  float coarse=field(p*vec2(24.,47.));
  float cover=smoothstep(99.1,99.4,p.y)*(1.-smoothstep(3.5,3.8,abs(p.x)));
  float film=smoothstep(.29,.66,wet+.24*(coarse-.5))*(1.-.72*cover);
  vec2 cell=p*3.5;
  float seed=field(floor(cell)+.5);
  float age=fract(seconds*1.54+seed*31.);
  float d=distance(fract(cell),.33+.33*fract(seed*vec2(15.,21.)));
  float rain=(1.-smoothstep(.009,.056,abs(d-age*.31)))*step(.58,seed)*(1.-age)*film;
  rain*=(1.-cover)*(1.-smoothstep(3.,12.,distanceToEye));
  vec2 rough=vec2(coarse-.5,grit-.5)*(1.24-.76*film);
  rough.y+=1.42*rain;
  vec3 normal=normalize(vec3(.063*rough.x,1.,(steps?0.:-incline)+.11*rough.y));
  vec3 ray=reflect(-eye,normal);

  // Three-quarter-metre basalt slabs with a staggered joint. Each step lands
  // on a full course. The upper and lower runs each begin with a fresh tile.
  float along=p.y-(ramp?(p.y<74.5?53.:78.):71.);
  vec2 tile=vec2(p.x,.75*floor(along/.75))/.75;
  tile.x+=.5*mod(tile.y,2.);
  tile.y=along/.75;
  float stone=field(floor(tile)+.5);
  vec2 seam=abs(fract(tile+.5)-.5)*.75;
  float joint=min(seam.x,seam.y)+.005*(coarse-.5);
  float grout=stripe(joint,.005);
  float bevel=(1.-smoothstep(.005,.024,joint))*(1.-smoothstep(.008,.04,fwidth(joint)));
  float sheen=.19+.79*film;
  float facing=pow(1.-clamp(dot(eye,normal),0.,1.),2.);
  vec3 color=mix(vec3(.023,.034,.047),vec3(.084,.097,.115),stone);
  color*=.47+.73*grit+.36*coarse;
  color*=1.-.27*film;
  color+=vec3(.048,.058,.062)*bevel*(.35+grit);
  color+=vec3(.036,.104,.149)*(.2+facing)*sheen;
  color+=glints(ray,edge,incline)*(.14+.61*facing)*sheen*(1.+(grit-.5)*(1.35-.71*film));
  color*=1.-.74*grout;
  color+=vec3(.12,.22,.26)*rain;
  color+=vec3(.044,.209,.218)*exp(-3.*abs(edge+p.x))*sheen;
  color+=vec3(.34,.123,.021)*exp(-2.*abs(edge-p.x))*sheen;
  color+=vec3(.37,.093,.024)*exp(-.68*abs(103.-p.y))*(.32+.58*film+.2*coarse);

  // Recessed drains to the south and a pair of brass lines along the
  // stair edge. A contrasting grip strip marks the lip of each tread.
  float grid=stripe(fract(p.y*17.)-.5,.28);
  if (ramp) {
    color*=1.-stripe(p.x+3.53,.074)*(.53+.42*grid);
    float guide=stripe(abs(p.x-1.52)-.035,.012);
    color=mix(color,vec3(.63,.264,.056)*(.5+grit),guide);
    if(steps) {
      float leading=fract(along/.75)*.75;
      color=mix(color,vec3(.71,.41,.116)*(.42+.57*grit),stripe(leading-.037,.021));
      color*=1.-.48*stripe(abs(leading-.092)-.022,.007);
    }
  } else if (p.y<90.) {
    color=compass(color,p-vec2(0.,74.5),grit);
  }
  float contact=smoothstep(.04,.42,edge-abs(p.x));
  color*=.39+.61*contact;
  gl_FragColor=vec4(mix(color,vec3(.008,.082,.125),smoothstep(22.,103.,distanceToEye)),1.);
  #include <colorspace_fragment>
}
`}));function jn(){let e=[],t=[],n=[];function r(r,i,a,o,s,c,l,u,d){let f=e.length/3;for(let n of[0,1])for(let f of[0,1])e.push(r+a*f+u*n,s+c*f+l*n,i+o*f),t.push(d,n);n.push(f,f+1,f+3,f,f+3,f+2)}function i(r,i,a){let o=new We;o.setAttribute(`position`,new j(e,3)),o.setAttribute(`details`,new j(t,2)),o.setIndex(n);let s=new Re(o,a);s.name=i,r.add(s)}return{strip:r,mesh:i}}function Mn(e){let t=jn(),n=jn(),r=new F,i=new F,a=new rt,o=new le(et()),s=new le(0),c=r.box.bind(r),l=i.box.bind(i),u=new M(.72,1,1,8),d=new Ke,f=new M(1,1,1,8),p=511,m=()=>((p=Math.imul(1664525,p)+0x3c6ef35f)>>>0)/4294967296;function h(e,t,n){c(Pn,e,t+.265,n,.332,.53,1.81),c(L,e,t+.055,n,.34,.11,1.84),c(L,e,t+.535,n,.298,.03,1.77);for(let r of[-1,1])c(Nn,e+r*.163,t+.535,n,.025,.055,1.83),l(Ln,e+r*.168,t+.424,n,.011,.022,1.54);for(let i=0;i<9;i++)for(let a=0;a<7;a++){let o=.13+m()*.25,s=[7578178,3501131,4292450,6864519][(i+a)%4],c=(m()-.5)*.52;r.shape(d,s,e+.065*(m()-.5),t+.5+o*.85,n+.179*(i-4),.024,o,.043,c,(m()-.5)*1.42)}}function g(e,t,n,o){let s=o?2.96:1.46;r.shape(f,L,e,t+s*.5,n,.078,s,.078),r.shape(f,Pn,e,t+.13,n,.123,.26,.123);for(let i of[.26,s-.07,s-.38])r.shape(f,Nn,e,t+i,n,.094,.042,.094);let l=t+s+.156;i.shape(f,Rn,e,l,n,.103,.372,.103);for(let t of[-1,1])c(L,e+t*.104,l,n,.017,.39,.024);r.shape(u,L,e,l+.21,n,.165,.067,.165),i.shape(f,Fn,e,l+.174,n,.145,.021,.145),a.add(e,l,n,0xd8712c,.934)}function _(e,t,a,o,s){let u=a!==0,d=Cn(t),f=Cn(t+o)-d,p=Math.abs(a+o),m=Math.hypot(p,f),h=-Math.atan2(f,p),g=Math.ceil(p/1.96);n.strip(e,t,a,o,d+.205,f,.801,0,Number(u));for(let n=0;n<=g;n++){let r=n/g,i=e+a*r,u=d+f*r,p=t+o*r;c(L,i,u+.536,p,.084,1.072,.084),c(Nn,i,u+.186,p,.114,.192,.114),c(Pn,i,u+.961,p,.094,.062,.094),l(s,i,u+.843,p,.089,.093,.089)}let _=e+a/2,v=d+f/2,y=t+o/2;function b(e,t,n,r,i){e.box(t,_,v+n,y,u?m:r,i,u?r:m,0,h)}b(r,L,.047,.202,.29),b(r,Nn,.191,.175,.038),b(i,s,.12,.209,.028),b(r,Pn,1.046,.093,.074),b(i,s,1.007,.096,.021)}function v(e){let n=Cn(e),i=Cn(e+18)-n;t.strip(-4,e,0,18,n,i,0,5.6,1);let a=.75;for(let n=0;n<24;n++){let r=e+a*n,i=Cn(r+a*.5);t.strip(1.6,r,0,a,i,0,0,2.4,2),c(L,2.8,i-.194,r+a*.5,2.4,.364,a),c(Pn,2.8,i-.016,r-.004,2.4,.032,.008);for(let e of[1.93,3.56])l(Ln,e,i-.056,r-.004,.39,.029,.012)}c(L,2.8,n+i-.134,e+18+.012,2.4,.26,.024);for(let t of[-1,1]){let a=-Math.atan2(i,18),o=Math.hypot(18,i);_(t*3.88,e,0,18,t>0?Ln:In),c(L,t*3.805,n+i/2-.354,e+9,.326,.469,o,0,a);for(let n=0;n<3;n++){let i=e+4+n*6,a=Cn(i)-.35;r.shape(f,Nn,t*3.12,a*.5-.16,i,.28,a+.32,.28),c(L,t*3.12,a-.123,i,1.27,.41,.865)}}let o=-Math.atan2(i,18);c(L,0,n+i/2-.344,e+9,7.92,.456,Math.hypot(18,i),0,o),c(L,1.6,n+i/2-.122,e+9,.018,.222,Math.hypot(18,i),0,o)}function y(e,n){let r=Cn(e);t.strip(-n,e,0,7,r,0,0,n*2,0),c(L,0,r-.291,e+3.5,n*2,.558,7);for(let t of[-1,1]){let i=3.88*t,a=(n-.12)*t;_(a,e+.12,0,6.76,In),_(i,e+.12,a-i,0,Ln),n===7&&_(i,e+6.88,a-i,0,Ln),h(t*(n-.315),r,e+1.41),h(t*(n-.315),r,e+5.59),g(t*(n-.205),r,e+3.5,n===5)}}return v(53),y(71,7),v(78),y(96,5),t.mesh(e,`Wet hillclimb paving`,new Je({uniforms:{grain:o,seconds:s},vertexShader:zn,fragmentShader:kn})),n.mesh(e,`Lookout glazing`,new Je({uniforms:{grain:o},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:zn,fragmentShader:Bn})),r.mesh(e).name=`Hillclimb rails and planters`,i.mesh(e,!0).name=`Hillclimb path lights`,a.attach(e),e=>{s.value=e}}var L,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn=e((()=>{N(),Ze(),ut(),$e(),En(),An(),L=2175035,Nn=7309459,Pn=0xb76b42,Fn=0xf4a655,In=8388594,Ln=0xffcd7d,Rn=0xffe6b4,zn=`
 attribute vec2 details;
 varying vec2 surface;
 varying vec3 point;
 void main(){
   point=position;
   surface=details;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`,Bn=`
 uniform sampler2D grain;
 varying vec2 surface;
 varying vec3 point;
 void main(){
   vec3 eye=normalize(cameraPosition-point);
   float side=surface.x;
   float margin=abs(mix(eye.x,eye.z,side));
   float s=mix(point.z,point.x,side), h=surface.y;
   float streak=texture2D(grain,vec2(s*.27,point.y*.018)).r;
   float wave=h-.16-.04*sin(5.*s);
   float etch=1.-smoothstep(.003,.008+fwidth(wave),abs(abs(wave)-.022));
   float edge=pow(abs(h*2.-1.),12.);
   float glare=pow(1.-clamp(margin,0.,1.),3.);
   vec3 tint=vec3(.065,.31,.37)*(.5+streak)+vec3(.29,.54,.62)*glare;
   float alpha=.125+.39*edge+.37*glare+.26*etch;
   gl_FragColor=vec4(tint+vec3(.29,.71,.68)*etch,alpha);
   #include <colorspace_fragment>
 }
`}));function Hn(e,t,n,r,i,a,o,s,c){let l=c.startsWith(`Customer`),u=l?.982:s%2?.963:1.015,d=l?.532:1.665-1.582*u,f=d+1.582*u,p=r*(l?.077:.041),m=t+p;if(e.cast){let a=l?-.46:r*Math.PI/2,o=l?.27:(s===11?.61:.29)*r*Math.sign(n);if(e.fit(c,i,t,d,n,a,0,u),e.fit(`Guest`+s,Gn,t+.046*Math.sin(a),f,n+.046*Math.cos(a),a+o,l?.06:.17,u),l)return}else e.shape($n,i,t,f-.449,n,.193,.514,.238,p*.93),e.shape(Zn,i,t,f-.241,n,.167,.128,.232),e.shape(Zn,o,t,f-.182,n,.131,.075,.157),e.shape(Zn,a,m,f,n,.11,.146,.097),e.shape(Qn,o,m-.025*r,f+.024,n,.132,.14,.112,-r*.22),e.box(a,m+.11*r,f-.017,n,.026,.036,.026,-r*.28),e.box(3156529,m+.103*r,f+.022,n,.019,.019,.14);l||e.box(2437695,t+r*.194,.988,n,.539,.155,.405);for(let o of Kn){e.shape($n,i,t+.038*r,f-.41,n+o*.201,.078,.352,.084,r*.28),e.shape($n,i,t+.184*r,f-.527,n+o*.169,.071,.284,.078,r*1.55),e.shape(Zn,a,t+.32*r,f-.518,n+o*.129,.071,.052,.052);let s=l?t:t+r*.467,c=n+o*.098;l?e.box(2372421,t,.972,c,.171,.769,.149):e.shape($n,2437695,s,.789,c,.078,.414,.086),e.box(Gn,s+.055*r,.584,c,.223,.104,.128)}e.box(Gn,t+.327*r,f-.495,n,.155,.023,.225,-r*.69)}function Un(e){e.part=qn,e.box(6377546,0,.492,0,6.62,.08,2.352),e.box(0xdfc6a1,0,2.424,0,6.38,.053,2.31);for(let t of Kn){e.box(9528395,0,.833,t*1.18,5.98,.73,.084),e.box(0xe0aa6a,0,1.198,t*1.186,5.98,.05,.143),e.box(4406842,t*3.283,.881,0,.127,.739,2.131),e.box(2765629,t*3.241,1.246,0,.256,.113,1.913),e.box(0xe7bf83,0,2.155,t*.509,5.488,.032,.032);for(let n of Kn){e.box(Wn,n*.768,1.467,t*.509,.037,1.87,.037),e.box(Wn,n*2.744,1.467,t*.509,.037,1.87,.037),e.box(4207155,n*1.697,.704,t*.823,1.472,.355,.651);for(let r of Kn){let i=n*(1.697+r*.103),a=n*(1.697+r*.33);e.box(2312530,a,.912,t*.823,.477,.094,.558),e.box(2577500,i,1.195,t*.823,.094,.581,.557,n*r*.115),e.box(0xbf9052,i-n*r*.032,1.483,t*.823,.104,.039,.547),e.box(6769970,n*(1.7+r*.391),2.067,t*.509,.032,.18,.023),e.box(0xf7ca83,n*(1.7+r*.391),1.978,t*.509,.157,.031,.037)}}e.part=Jn,e.box(0xffdfae,0,2.362,t*.784,5.998,.062,.121),e.box(0xffba66,t*3.107,2.363,0,.105,.051,1.48),e.part=qn}Hn(e,2.036,-.789,1,4018264,0xb27653,2497827,6,`Bomber`),Hn(e,1.342,.8,-1,9391665,0xe2ac7e,3484464,11,`Overshirt`),Hn(e,-2.035,.817,-1,3553873,0xd49874,4663839,13,`Bomber`),Hn(e,-1.342,-.815,1,3626326,0xd8a181,2366500,16,`Overshirt`),Hn(e,.283,.125,-1,5850199,0xbf8059,3417899,8,`Customer 6`),e.part=Yn}var Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er=e((()=>{N(),Ze(),Wn=0xd99746,Gn=1055527,Kn=[-1,1],qn=1,Jn=2,Yn=0,Xn=class extends F{cast;part=Yn;constructor(e){super(),this.cast=e}tags=[];fittings=[];shape(...e){super.shape(...e);let t=e[0].attributes.position.count;for(let e=0;e<t;e++)this.tags.push(this.part)}fit(e,t,n,r,i,a,o,s){let c=this.cast?.roles.find(t=>t.name===e)?.shapes[1];if(!c)throw Error(`Missing passenger shape `+e);let l=c.clone().rotateX(o).rotateY(a);this.fittings.push([this.tags.length,c]),this.shape(l,t,n,r,i,s,s,s)}geometry(){let e=super.geometry(),t=e.attributes.color,n=new ke;for(let[e,r]of this.fittings){let{surface:i,detail:a}=r.attributes;for(let r=0;r<i.count;r++){let o=e+r,s=Math.round(i.getW(r)*255);s===1?(this.tags[o]=8,t.setXYZ(o,a.getX(r),a.getY(r),0)):(s===0||s===12?n.fromBufferAttribute(t,o).multiplyScalar(1.6):n.setScalar(s===2?.047:1),t.setXYZ(o,i.getX(r)**2*n.r,i.getY(r)**2*n.g,i.getZ(r)**2*n.b))}}return e.setAttribute(`part`,new xe(this.tags,1)),e}},Zn=new me(1,8,6),Qn=new me(1,8,4,0,2*Math.PI,0,1.66),$n=new M(.8,1,1,8)})),tr,nr=e((()=>{tr=`#include <fog_pars_fragment>
varying vec3 local,axis,sight;
uniform sampler2D grain;
uniform float seconds;

// Long bands of the hill shops sweep around the corner. Pier lamps
// break in the opposite direction, just above the salt line.
vec3 waterfront(vec3 ray,vec3 world){
  float sky=smoothstep(-.12,.78,ray.y);
  float inland=smoothstep(-.63,.75,ray.z);
  vec3 color=mix(vec3(.012,.027,.035),vec3(.168,.356,.53),sky);
  float strip=exp2(-24.*abs(ray.y-.26-.06*ray.x));
  float arch=exp2(-41.*abs(ray.y-.14));
  float gap=texture2D(grain,vec2((world.x+ray.x*8.)*.007,.17)).r;
  float glass=texture2D(grain,vec2((world.z+ray.z*5.)*.011,.61)).r;
  color+=mix(vec3(.48,.83,.92),vec3(1.,.54,.266),inland)*gap*(strip+.43*arch);
  color+=vec3(.226,.495,.592)*glass*glass*(.24+.78*sky);
  return color;
}

#ifdef GLASS
uniform float sweep;

// Both parallel arms hold the blade upright as it sweeps an arc. The
// upper limit of that arc bows up, leaving wet corners above the glass.
float wiped(vec2 p) {
  float z=abs(p.x)+.038*(p.y-1.88);
  float stroke=clamp((.864-z)/.708,0.,1.);
  float span=.354-.708*stroke;
  float rise=sqrt(.603*.603+.354*.354-span*span)-.603;
  float band=smoothstep(.144,.167,z)*(1.-smoothstep(.851,.875,z));
  float blade=1.-smoothstep(.384,.415,abs(p.y-1.88-rise));
  float t=mod(seconds,4.6);
  float clear=t<1.32?smoothstep(stroke-.016,stroke+.016,sweep):1.-smoothstep(2.04-.5*stroke,4.5,t);
  return band*blade*clear;
}

vec4 glazing(vec3 n,vec3 v,vec3 ray) {
  float near=1.-smoothstep(8.,22.,length(sight));
  float edge=pow(1.-clamp(dot(v,n),0.,1.),3.);
  vec2 p=vec2(abs(n.x)>.67?local.z:local.x,local.y);
  float streak=texture2D(grain,p*vec2(.207,.013)).r;
  float bead=texture2D(grain,p*vec2(.372,.318)).r;
  float run=texture2D(grain,p*vec2(.106,.076)+vec2(0.,seconds*.006)).r;
  float rivulet=smoothstep(.59,.84,streak)*smoothstep(.54,.92,run);
  float wet=near*(.62*rivulet+.59*smoothstep(.63,.93,bead));
  if(abs(n.x)>.8)wet*=1.-.91*wiped(p);
  ray.x+=(streak-.5)*.099+wet*.078;
  ray.y+=(run-.5)*.04;
  float gasket=smoothstep(1.23,1.34,local.y)*(1.-smoothstep(2.22,2.404,local.y));
  vec3 city=waterfront(ray,cameraPosition-sight);
  float banner=exp2(-35.*abs(ray.y-.334+.156*ray.z));
  float shop=texture2D(grain,vec2(ray.z*.076,.34)).r;
  city+=vec3(.19,.38,.51)*banner*(.32+.68*shop);
  vec3 coat=vec3(.002,.011,.017)+(.26+.52*edge)*city;
  coat+=wet*(.44*city+vec3(.092,.165,.219));
  float opacity=.42+.36*edge+.24*(1.-gasket)+.22*wet;
  return vec4(coat,clamp(opacity,.2,.84));
}
#else
varying vec3 pigment;
flat varying float finish;
uniform sampler2D portraits;

vec3 route() {
  bool end=abs(local.x)>3.;
  float pitch=end?.031:.026;
  vec2 q=vec2(end?local.z:local.x,local.y-(end?2.592:2.58))/vec2(pitch,1.22*pitch);
  float pixel=max(fwidth(q.x),fwidth(q.y));
  float dotSize=length(fract(q+.5)-.5);
  float lens=1.-smoothstep(.24,.435+.14*pixel,dotSize);
  float led=mix(.07+1.72*lens,1.13,smoothstep(.28,.93,pixel));
  return pigment*led;
}

vec3 surface(vec3 n,vec3 v,vec3 ray){
  if(finish==7.)return route();
  if(finish==4.)return pigment;
  if(finish==2.)return pigment*1.79;
  float edge=pow(1.-clamp(dot(v,n),0.,1.),3.);
  if(finish==1.||finish==8.) {
    float light=.52+.54*dot(n,normalize(vec3(.18,.89,-.32)));
    float rim=pow(max(0.,ray.y),7.);
    vec3 gold=vec3(1.,.66,.32);
    vec3 color=finish==8.?texture2D(portraits,pigment.xy).rgb:pigment;
    color*=vec3(.118,.123,.15)+gold*(.27+.73*light);
    color+=gold*(.117*rim+.048*edge);
    return color*smoothstep(.14,1.29,local.y);
  }
  vec2 p=vec2(local.x+local.z,local.y+.7*local.z);
  float fleck=texture2D(grain,p*.49).r;
  float stain=texture2D(grain,p*vec2(.14,.009)).r;
  vec3 blue=vec3(.68,.87,1.);
  float top=.5+.5*n.y;
  vec3 key=vec3(-.31,.78,.53);
  float sun=max(0.,dot(n,key));
  float frost=pow(max(0.,dot(ray,key)),28.);
  vec3 diffuse=vec3(.098,.105,.135)+blue*(.48*top+.53*sun);
  float wear=.84+.24*fleck+.125*stain;
  vec3 color=pigment*diffuse*wear;
  vec3 sky=waterfront(ray,cameraPosition-sight);
  float polished=.19+.43*edge+.092*stain;
  color+=sky*polished+blue*.38*frost;
  color+=vec3(.107,.037,.016)*max(0.,-n.y);
  float salt=1.-smoothstep(.22,.79,local.y+.122*stain);
  return color*(1.-.48*salt);
}
#endif

void main(){
  vec3 n=normalize(axis);
  vec3 v=normalize(sight);
  vec3 ray=reflect(-v,n);
  #ifdef GLASS
    gl_FragColor=glazing(n,v,ray);
  #else
    gl_FragColor=vec4(surface(n,v,ray),1.);
  #endif
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`}));function rr(e,t,n,r,i=!1){let a=[],o=[];for(let e=0;e<4;e++){let t=e===0||e===3?1:-1,i=e<2?1:-1;for(let o=0;o<=4;o++){let s=(e+o/4)*Math.PI/2;for(let[e,o,c,l]of[n,r])a.push(t*(o-l)+l*Math.cos(s),e,i*(c-l)+l*Math.sin(s))}}let s=a.length/3;for(let e=0;e<s;e+=2){let t=(e+2)%s;o.push(e,e+1,t,t,e+1,t+1),i&&e>0&&t>0&&o.push(1,t+1,e+1)}let c=new We;c.setAttribute(`position`,new j(a,3)),c.setIndex(o),c.computeVertexNormals(),e.shape(c,t,0,0,0)}function ir(e,t){let n=[.35,3.31,1.13,.45];function r(t,r,i=!1){rr(e,t,n,r,i),n=r}r(ur,[.425,3.448,1.229,.42]),r(z,[.462,3.463,1.24,.42]),r(dr,[.53,3.479,1.25,.41]),r(fr,[.85,3.486,1.27,.4]),r(hr,[.876,3.49,1.27,.4]),r(pr,[1.134,3.48,1.276,.395]),r(mr,[1.165,3.472,1.28,.395]),r(R,[1.23,3.46,1.28,.39]);let i=[2.405,3.319,1.245,.35];rr(t,R,n,i),n=i,r(R,[2.787,3.273,1.224,.36]),r(fr,[2.836,3.342,1.273,.38]),r(pr,[2.918,3.303,1.248,.38]),r(pr,[3.026,3.17,1.115,.43]),r(z,[3.066,3.05,.994,.43],!0),e.box(R,0,.418,0,6.44,.108,2.136),e.box(R,0,2.454,0,6.46,.088,2.37),e.box(3360594,0,3.108,0,4.82,.12,1.56);for(let t of _r){e.box(z,0,3.169,t*.68,4.84,.057,.09),e.box(mr,t*1.53,3.185,0,1.48,.049,1.16);for(let n=0;n<7;n++)e.box(R,t*(1.04+n*.16),3.212,0,.073,.014,.894)}}function ar(e){let t=new M(1,1,1,24),n=new M(1,1,1,12);e.part=xr,e.box(2107702,0,.291,0,3.08,.269,1.71);for(let r of _r){let i=r*2.14;e.box(R,i,.316,0,.287,.263,1.47);for(let r of _r){e.part=Cr,e.shape(t,ur,i,.31,r*.78,.31,.17,.31,0,Math.PI/2),e.shape(n,z,i,.31,r*.871,.245,.016,.245,0,Math.PI/2),e.shape(n,R,i,.31,r*.884,.207,.02,.207,0,Math.PI/2);for(let t=0;t<3;t++)e.box(z,i,.31,r*.901,.39,.029,.02,t*Math.PI/3);e.shape(n,hr,i,.31,r*.919,.098,.038,.098,0,Math.PI/2),e.part=xr;for(let t of _r)e.box(3556439,i+t*.46,.322,r*.85,.173,.302,.176,t*-.21),e.box(6911873,i+t*.47,.271,r*.95,.185,.04,.03);e.box(R,i,.466,r*.99,1.44,.186,.19),e.box(z,i,.386,r*1.092,1.49,.036,.024)}}}function or(e,t,n){let r=n?.031:.026,i=new fe().rotateY(n?t*Math.PI/2:t>0?0:Math.PI),a=n?2.592:2.58;e.part=Dr;for(let o=0;o<11;o++){let s=Or[`57  PIER 57`[o]];if(s)for(let c=0;c<7;c++){let l=0;for(let u=0;u<=5;u++)if(!(u<5&&s[c]&16>>u)){if(u>l){let s=(6*(o-5)+(l+u-5)*.5)*r*t,d=a+(3-c)*r*1.22,f=(u-l)*r,p=o<2?0xffdf83:gr;n?e.shape(i,p,3.325*t,d,-s,1,r*1.22,f):e.shape(i,p,s,d,1.273*t,f,r*1.22,1)}l=u+1}}}e.part=xr}function sr(e){for(let t of _r){e.box(ur,3.295*t,2.592,0,.051,.365,2.119),or(e,t,!0),e.box(z,3.329*t,2.585,t*.633,.018,.266,.009),e.box(R,3.332*t,2.413,0,.063,.037,1.982),e.box(z,3.331*t,2.787,0,.031,.017,1.994),e.tube(R,3.49*t,1.005,0,.108,.028,Math.PI/2),e.tube(mr,3.508*t,1.005,0,.091,.018,Math.PI/2),e.tube(dr,3.518*t,1.005,0,.073,.01,Math.PI/2),e.box(R,t*3.47,.487,0,.128,.08,1.98),e.box(z,t*3.532,.503,0,.016,.014,1.853),e.box(R,t*3.48,.638,0,.069,.257,1.04);for(let n=0;n<4;n++)e.box(z,t*3.516,.553+n*.047,0,.016,.014,.98);e.box(R,t*3.38,.354,0,.287,.151,.46),e.box(z,t*3.526,.362,0,.023,.088,.311);for(let n of _r){e.box(dr,t*3.49,1.027,n*.262,.026,.029,.32,0,-n*.108),e.box(dr,t*3.49,.965,n*.199,.026,.019,.195),e.box(pr,t*3.526,1.007,n*.029,.009,.018,.068,0,-n*.47),e.box(R,t*3.492,.65,n*.801,.059,.19,.183),e.box(z,t*3.527,.648,n*.801,.029,.067,.117),e.box(R,3.477*t,.98,n*.79,.067,.212,.494),e.box(z,3.504*t,.995,n*.79,.025,.131,.46),e.box(ur,3.514*t,.995,n*.79,.013,.104,.445),e.part=wr,e.box(pr,vr*t,yr,n*.7070000000000001,.016,.079,.226),e.box(pr,vr*t,yr,n*.902,.016,.079,.106),e.box(pr,3.518*t,.91,n*.79,.017,.024,.407),e.part=Sr,e.box(gr,3.447*t,1.131,n*1.04,.039,.038,.14),e.box(gr,3.286*t,2.876,n*.821,.039,.024,.146),e.part=xr,e.box(R,t*3.369,1.82,n*.889,.065,1.247,.067,t*.119),e.box(R,t*2.969,1.82,n*1.245,.072,1.244,.065,0,-n*.03),e.box(pr,t*2.958,1.82,n*1.278,.032,1.241,.021,0,-n*.03),e.box(R,t*3.034,2.348,n*1.335,.086,.048,.31),e.box(dr,t*3.034,2.253,n*1.46,.149,.205,.107),e.box(ur,t*3.105,2.254,n*1.46,.024,.137,.092),e.tube(z,t*3.119,2.267,n*1.46,.027,.015,Math.PI/2),e.box(R,t*3.476,1.277,n*.51,.074,.059,.138),e.part=Tr;for(let r of[-.023,.023])e.box(2634303,t*3.451,1.5785,n*(.687+r),.023,.704,.013,t*.119,n*.531);e.part=Er,e.box(R,t*3.3982,1.88,n*.864,.032,.822,.023,t*.119,-n*.038),e.box(z,t*3.416,1.88,n*.864,.038,.059,.055),e.part=xr}}}function cr(e){for(let t of _r){e.box(R,0,2.58,1.246*t,1.812,.296,.046),or(e,t,!1),e.box(R,0,.838,t*1.273,1.483,.794,.051),e.box(z,0,.435,t*1.263,1.573,.064,.122),e.box(ur,0,1.52,1.272*t,.049,1.795,.041,0,-t*.03);for(let n of _r){e.box(dr,n*.363,.863,t*1.304,.668,.692,.018),e.box(z,n*.363,.547,t*1.317,.641,.068,.016),e.box(R,n*.74,1.443,t*1.274,.082,1.957,.081,0,-t*.03),e.box(mr,n*.725,1.443,t*1.319,.027,1.939,.014,0,-t*.03),e.box(ur,n*.12,1.33,t*1.305,.048,.389,.032),e.box(z,n*.12,1.33,t*1.328,.027,.33,.019),e.tube(R,n*.858,1.014,t*1.281,.064,.027,0,Math.PI/2),e.tube(6663593,n*.858,1.014,t*1.303,.045,.019,0,Math.PI/2),e.box(R,n*1.654,1.825,t*1.262,.085,1.212,.065,0,-t*.03),e.box(z,n*1.654,1.825,t*1.298,.021,1.212,.016,0,-t*.03),e.box(R,n*1.889,2.186,t*1.255,2.167,.027,.042),e.box(z,n*1.89,.558,t*1.254,2.112,.038,.028),e.box(ur,n*1.531,.699,t*1.263,1.098,.184,.016);for(let r=0;r<3;r++)e.box(dr,n*1.531,.642+r*.052,t*1.279,1.079,.025,.019);for(let r=0;r<5;r++)e.box(R,n*(2.227+r*.1),.694,t*1.268,.04,.135,.027,-n*.35);e.part=Sr,e.box(7981242,n*.363,.503,t*1.327,.57,.019,.015),e.box(gr,n*2.852,.64,t*1.274,.094,.043,.014),e.part=xr}}}function lr(e,t,n=_t()){let r=new Xn(n),i=new F;ir(r,i),ar(r),cr(r),sr(r),Un(r);let a=new Be(1,0),o=new le(0),s=new le(0),c=tt();function l(t,n){let i=new Je({defines:{GLASS:n},vertexColors:!n,transparent:n,depthWrite:!n,uniforms:{...Ne.clone(Ue.fog),direction:{value:a},grain:{value:c},sweep:o,seconds:s,...!n&&{portraits:{value:r.cast?.atlas.clone()??null}}},fog:!0,vertexShader:kr,fragmentShader:tr}),l=new we(t,i,2);return l.name=n?`Harbor shuttle windows`:`Harbor shuttles`,l.boundingSphere=new Te(new P(0,1.48,48.5),92),e.add(l),l}let u=l(r.geometry(),!1),d=l(i.geometry(),!0),f=new rt;for(let e=0;e<2;e++)for(let e of _r)for(let t of _r)f.headlamp(0,yr,48.5+t*br,0xffffff,1,e,0);let p=f.attach(e);p.name=`Harbor shuttle lamps`,p.boundingSphere=u.boundingSphere;let m=new ke,h=new Me;return e=>{s.value=e;let n=Ve.smoothstep,r=e%4.6;o.value=n(r,.4,1.25)-n(r,1.32,2.16);for(let r=0;r<2;r++){let i=(e+r*19)%46,o=.5-.5*Math.cos(i*Math.PI/23),s=(r?1:-1)*(13.9+71*n(o,.076,1)),c=n(i,3.15,4.05)-n(i,22.75,23.25),l=r?c:1-c;a.setComponent(r,l),t.setComponent(2*r,s).setComponent(2*r+1,l),h.makeTranslation(s,0,48.5),u.setMatrixAt(r,h),d.setMatrixAt(r,h);let f=4*r;for(let e of _r){let t=e>0?l:1-l,n=.52+.72*t;m.setRGB(.31+.14*t,.014+.59*t,.006+.72*t);for(let t of _r)h.makeScale(n,n,1).setPosition(s+e*3.562,yr,48.5+t*br),p.setMatrixAt(f,h),p.setColorAt(f++,m)}}u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0}}var R,ur,dr,fr,pr,z,mr,hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,Dr,Or,kr,Ar=e((()=>{N(),ut(),vt(),er(),Ze(),nt(),nr(),R=1055527,ur=1383204,dr=1075568,fr=2331785,pr=0xf5e4c5,z=7704731,mr=0xc1cccd,hr=0xd99746,gr=0xffad45,_r=[-1,1],vr=3.524,yr=.995,br=.79,xr=0,Sr=2,Cr=3,wr=4,Tr=5,Er=6,Dr=7,Or={5:[31,16,16,30,1,1,30],7:[31,1,2,4,8,8,8],P:[30,17,17,30,16,16,16],I:[31,4,4,4,4,4,31],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17]},kr=`
  #include <fog_pars_vertex>
  #ifndef GLASS
    attribute float part;
    varying vec3 pigment;
    flat varying float finish;
  #endif
  uniform vec2 direction;
  uniform float sweep;
  varying vec3 local,axis,sight;
  void main(){
    vec3 p=position;
    vec3 n=normal;
    #ifdef GLASS
      n=normalize(n+vec3(.032*p.x,.081*(p.y-1.856),.17*p.z));
    #endif
    #ifndef GLASS
      finish=part;
      pigment=color;
      if(part==3.){
        vec2 hub=vec2(2.14*sign(p.x),.31);
        float angle=-instanceMatrix[3].x/.31;
        mat2 rotation=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
        p.xy=hub+rotation*(p.xy-hub);
        n.xy=rotation*n.xy;
      }
      if(part==4.){
        float head=instanceMatrix[3].x<0.?direction.x:direction.y;
        pigment=mix(vec3(2.9,.011,.003),vec3(3.1,3.6,3.77),p.x>0.?head:1.-head);
      }
      if(part==5.||part==6.){
        float t=part==5.?clamp((p.y-1.277)/.603,0.,1.):1.;
        float span=.354-.708*sweep;
        float rise=sqrt(.603*.603+.354*.354-span*span)-.603;
        p+=t*vec3(-.12*sign(p.x)*rise,rise,-sign(p.z)*.708*sweep);
      }
    #endif
    mat4 frame=modelMatrix*instanceMatrix;
    vec4 world=frame*vec4(p,1.);
    local=p;
    axis=mat3(frame)*n;
    sight=cameraPosition-world.xyz;
    vec4 mvPosition=viewMatrix*world;
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }
`})),jr,Mr=e((()=>{jr=`uniform sampler2D grain;
uniform sampler2D mirror;
uniform vec2 framing;
uniform float seconds;
uniform vec4 shuttles;
varying vec3 point;
varying vec4 clip;

float noise(vec2 p) {
  return texture2D(grain,p/256.).r;
}
float stripe(float d,float halfWidth) {
  float aa=max(.001,fwidth(d));
  return 1.-smoothstep(halfWidth-aa*.4,halfWidth+aa*.6,abs(d));
}

void main() {
  vec2 p=point.xz-vec2(0.,48.5);
  float x=abs(p.x), z=abs(p.y);
  float distanceToEye=distance(cameraPosition,point);
  float angle=clamp(cameraPosition.y/distanceToEye,0.,1.);
  float grit=noise(p*179.);
  float grit2=noise(p*21.);
  // Alternating courses of basalt. Pale granite marks the ends of the slabs.
  vec2 tile=p/vec2(.93,.45);
  tile.x+=.5*mod(floor(tile.y),2.);
  vec2 seam=abs(fract(tile+.5)-.5)*vec2(.93,.45);
  float tone=noise(floor(tile)+.5);
  float joint=min(seam.x,seam.y)+.004*(grit2-.5);
  float bevel=(1.-smoothstep(.004,.018,joint))*(1.-smoothstep(.006,.033,fwidth(joint)));
  float mortar=stripe(joint,.004);
  // Shallow basins gather against the curb and on low, worn basalt.
  float film=smoothstep(.31,.73,noise(p*vec2(1.24,1.86))+.22*(grit2-.5)
      +.17*(.5-tone)+.13*bevel+.12*stripe(z-3.44,.16));
  vec3 stone=vec3(.021,.038,.054)*(.65+.68*tone+.32*grit)*(1.-.22*film);
  stone+=vec3(.032,.041,.049)*bevel*(.46+grit);
  stone+=vec3(.063,.053,.037)*stripe(z-3.84,.27);
  // Rain splashes break up a shared image of the wheel, city and shuttle.
  vec2 cell=p*3.4;
  float seed=noise(floor(cell)+.5);
  vec2 center=.32+.36*fract(seed*vec2(41.,73.));
  float age=fract(1.34*seconds+28.*seed);
  vec2 impact=fract(cell)-center;
  float ring=stripe(length(impact)-age*.31,.028)*step(.57,seed)*(1.-age);
  ring*=(.16+.84*film)*(1.-smoothstep(4.,16.,distanceToEye));
  vec2 rough=vec2(grit-.5,grit2-.5);
  vec2 uv=.5+clip.xy/clip.w*vec2(.5,-.5)*framing.x;
  uv+=(rough*(1.-.82*film)+1.4*ring*impact)*vec2(.036*framing.y,.092);
  vec2 blur=vec2(0.,.022-.016*film);
  vec3 reflection=texture2D(mirror,uv).rgb*.6
      +.2*(texture2D(mirror,uv+blur).rgb+texture2D(mirror,uv-blur).rgb);
  vec3 color=stone+reflection*(.21+.63*film)*(1.-.68*angle)*(.7+.57*grit);
  color+=vec3(.04,.09,.16)*ring;
  // Flush bands of aggregate stay walkable to the full width of the landing.
  float paint=stripe(fract(p.y/.76+.5)-.5,.195)*stripe(x,2.75)*stripe(z,3.12);
  paint*=.43+.33*grit2+.23*grit;
  color=mix(color,vec3(.21,.36,.39)+.28*reflection,.67*paint);
  color*=1.-mortar*.72;
  // Inductive tracks end at each platform. Amber studs warn of the curb.
  float track=smoothstep(8.46,8.56,x);
  color*=1.-.65*track*stripe(z-.78,.113);
  color+=vec3(.09,.16,.23)*track*stripe(z-.78,.038);
  // One car per side of the pedestrian crossing. Keep the contact shadow
  // under its wheels, with a broad pool just ahead of each active projector.
  vec2 coach=p.x<0.?shuttles.xy:shuttles.zw;
  float fromCar=p.x-coach.x;
  float along=abs(fromCar);
  float end=along-3.52;
  float contact=(1.-smoothstep(2.75,3.83,along))*(1.-smoothstep(.94,1.6,z));
  color*=1.-.74*contact;
  float white=fromCar>0.?coach.y:1.-coach.y;
  float falloff=smoothstep(-.2,1.5,end)*(1.-smoothstep(1.5,8.,end));
  float spread=.47+.19*max(0.,end);
  float beam=1.-smoothstep(.08,spread,abs(z-.79));
  color+=vec3(.065,.095,.12)*white*falloff*beam*(.42+.83*grit)*(.41+.59*film)*track;
  float studs=stripe(x,3.32)*stripe(z-3.82,.18);
  float dotty=length(fract(p*13.)-.5);
  color+=vec3(.78,.31,.063)*studs*(.14+.42*stripe(dotty,.25));
  // Blue-green pulses flow toward the uphill side and the pier simultaneously.
  float lamp=abs(x-3.13);
  float pass=.55+.45*cos(z*3.49-seconds*3.16);
  float gap=stripe(fract(z*1.83)-.5,.40)*stripe(z,3.3);
  vec3 mint=vec3(.034,.91,.76);
  color+=mint*(.23+.77*pass)*(gap*stripe(lamp,.062)+.27*exp(-lamp*5.4)*film);
  float edge=abs(z-4.23);
  color+=vec3(.47,.165,.042)*exp(-1.37*edge)*smoothstep(3.5,5.1,x)*(.27+film);
  color*=.33+.67*smoothstep(.02,.28,edge+max(0.,3.94-x));
  color*=1.-.65*stripe(x-8.55,.25);
  gl_FragColor=vec4(mix(color,vec3(.012,.052,.079),smoothstep(24.,132.,distanceToEye)),1.);
  #include <colorspace_fragment>
}
`}));function Nr(e){let t=e.getObjectByName(`deck`);if(!(t instanceof Re&&t.material instanceof Je))throw Error(`Build the pier deck before the promenade`);let n=new Ie,r=new Re(new fe(380,9),new Je({uniforms:{...t.material.uniforms,shuttles:{value:n}},vertexShader:`
      varying vec3 point;
      varying vec4 clip;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        clip=projectionMatrix*viewMatrix*vec4(point,1.);
        gl_Position=clip;
      }`,fragmentShader:jr}));return r.name=`Alaskan Way paving`,r.position.set(2.5,-37,0),t.add(r),n}function Pr(e){let t=document.createElement(`canvas`);t.width=1536,t.height=768;let n=t.getContext(`2d`);n.fillStyle=`#0c1621`,n.fillRect(0,0,1536,768),n.textAlign=`center`,n.textBaseline=`middle`;function r(e,t,r,i,a,o){n.font=i,n.fillStyle=a,n.shadowBlur=21,n.shadowColor=o,n.fillText(e,t,r),n.shadowBlur=0}n.fillStyle=`#bb7846`;for(let e of[9,179])n.fillRect(18,e,1500,4);n.strokeStyle=`#ff5c88`,n.lineWidth=5;for(let e=0;e<20;e++){let t=e*Math.PI/10,r=620+71*Math.cos(t),i=96+71*Math.sin(t);n.beginPath(),n.moveTo(620,96),n.lineTo(r,i),n.stroke(),n.fillStyle=`#ffe2a3`,n.fillRect(r-5,i-5,10,10)}n.beginPath(),n.arc(620,96,66,0,2*Math.PI),n.stroke(),r(`PIER 57`,292,103,`900 118px Arial`,`#ffdc8a`,`#ff562c`),r(`GREAT WHEEL`,1101,103,`900 102px Arial`,`#fff0dc`,`#278bff`);for(let e=0;e<2;e++){let t=192+e*192,i=e===0?`#5affdd`:`#ffd692`;n.strokeStyle=i,n.lineWidth=5,n.strokeRect(12,t+12,902,168),n.lineWidth=12,n.beginPath(),n.moveTo(90,t+149),n.lineTo(90,t+45),n.moveTo(47,t+88),n.lineTo(90,t+45),n.lineTo(133,t+88),n.stroke(),r(e===0?`P I K E   S T R E E T   H I L L C L I M B`:`E L L I O T T   B A Y`,528,t+52,`bold 30px monospace`,i,i),r(e===0?`PIKE PLACE`:`PIER 57`,528,t+121,`bold 86px Arial`,`#ffeede`,i)}n.fillStyle=`#5affdd`,n.beginPath(),n.arc(1135,254,31,0,2*Math.PI),n.fill(),n.strokeStyle=`#5affdd`,n.shadowColor=`#36ffd1`,n.shadowBlur=13,n.lineWidth=30,n.lineCap=`round`,n.lineJoin=`round`,n.beginPath(),n.moveTo(1053,371),n.lineTo(1127,311),n.lineTo(1184,324),n.lineTo(1188,371),n.moveTo(1127,311),n.lineTo(1104,398),n.lineTo(1138,433),n.lineTo(1138,518),n.moveTo(1104,398),n.lineTo(1069,451),n.lineTo(1023,466),n.stroke(),r(`WALK`,1100,552,`bold 34px monospace`,`#e7fff3`,`#36ffd1`),n.strokeStyle=`#fb4663`,n.shadowColor=`#ff2c46`,n.lineWidth=13,n.beginPath();for(let e=0;e<=8;e++){let t=(e+.5)*Math.PI/4;n.lineTo(1380+137*Math.cos(t),374+137*Math.sin(t))}n.stroke(),r(`STOP`,1380,378,`bold 72px Arial`,`#fff0d7`,`#fb4663`),r(`W  A  T  E  R  F  R  O  N  T     /     2  0  9  9`,465,620,`bold 27px monospace`,`#ffb260`,`#de5942`),r(`ALASKAN WAY`,465,706,`bold 95px Arial`,`#e1fbff`,`#30c8ea`);for(let e=0;e<2;e++){let t=1110+e*268;n.fillStyle=`#166168`,n.fillRect(t-119,583,238,174),r(e?`S  /  02`:`N  /  01`,t,646,`bold 43px monospace`,`#e9ffff`,`#5dffc5`),r(`TERMINUS`,t,713,`bold 30px monospace`,`#82ffda`,`#399fa3`)}let i=new Pe(t);i.colorSpace=_e;let a=[],o=[],s=[];function c(e,t,n,r,i,c,l,u,d,f){let p=a.length/3;for(let s of[-.5,.5])for(let p of[-.5,.5])a.push(e+r*p*Math.cos(c),t+i*s,n-r*p*Math.sin(c)),o.push((l+d/2+(d-4)*p)/1536,1-(u+f/2-(f-4)*s)/768);s.push(p,p+1,p+3,p,p+3,p+2)}c(.15,4.11,37.275,8.39,1.04,0,0,0,1536,192);for(let e of[-1,1]){let t=e>0,n=48.5-e*4.103,r=t?0:Math.PI;c(e*5.75,2.92,n,2.94,.612,r,0,t?384:192,926,192);let i=n-e*.274;c(e*5.75,2.92,i,2.94,.612,r+Math.PI,0,576,926,192);for(let e of[-1,1]){let a=e*(t?3.94:4.44);c(a,2.03,n,.504,.653,r,955,192,283,388),c(a,2.03,i,.504,.653,r+Math.PI,955,192,283,388)}c(e*8.676,1.77,48.5+e*2.05,.53,.53,e*Math.PI/2,1240,234,283,283),c(e*8.424,1.77,48.5+e*2.05,.576,.42,-e*Math.PI/2,t?988:1256,581,244,178)}let l=new We;l.setAttribute(`position`,new j(a,3)),l.setAttribute(`uv`,new j(o,2)),l.setIndex(s),e.add(new Re(l,new Ge({map:i})))}function Fr(e){let t=Nr(e);Pr(e);let n=new F,r=new F,i=new rt,a=n.box.bind(n),o=r.box.bind(r),c=57,l=()=>((c=Math.imul(c,1664525)+0x3c6ef35f)>>>0)/4294967296,u=new qe(1,1,4);function d(e,t){a(Lr,e,.34,t,3.43,.68,.46),a(zr,e,.48,t,3.47,.035,.474),a(Rr,e,.68,t,3.49,.078,.496),a(1384482,e,.72,t,3.38,.021,.392),o(Vr,e,.138,t,3.38,.042,.483);for(let i=0;i<13;i++){let o=(i-6)*.249;a(Ir,e+o,.317,t,.072,.606,.48);for(let r=0;r<10;r++){let i=.27+l()*.41,a=[2384458,4031579,0x9baf57,5547650][r%4];n.shape(u,a,e+o+l()*.17-.085,.66+i*.5,t+l()*.24-.12,.034,i,.046,l()-.5,.63*l()-.315)}for(let n=0;n<3;n++){let i=1.17+l()*.27,s=e+o+l()*.16-.08;a(6849346,s,(i+.72)*.5,t,.008,i-.72,.008),r.shape(u,n===0?0xd47cbd:9664181,s,i,t,.033,.227,.034)}}}for(let e=0;e<31;e++)o(Ur,-4.05+e*.28,3.553,37.282,.092,.095,.068);for(let e of[-1,1]){for(let t of[-1,1]){let n=48.5+t*4.24,r=t===1?4:3.5,s=e*(r+.44),c=190-r,l=e*(190+r)/2;a(Lr,l,.059,n,c,.117,.418),a(Rr,l,.113,n,c,.033,.45),a(zr,e*99.25,1.088,n,181.5,.064,.092),a(Lr,e*99.25,.516,n,181.5,.071,.064),a(Lr,e*99.25,.809,n,181.5,.052,.049);for(let t=0;t<=60;t++){let r=e*(8.5+181.5*t/60);a(Lr,r,.59,n,.111,1.088,.108),o(Vr,r,.981,n,.115,.063,.112)}d(6.66*e,n),a(Lr,s,1.39,n,.148,2.78,.146),a(Rr,s,.46,n,.27,.92,.25),o(Vr,s,.82,n,.278,.077,.258),a(Ir,s,2.03,n,.582,.75,.25),a(Lr,s,2.42,n,.68,.063,.461),o(Br,s,2.44,n,.56,.027,.463),i.add(s,2.03,n-t*.15,3927980,.51),e===t?a(Rr,s,2.737,n,.245,.085,.234):(a(Lr,e*5.75,2.92,n,3.059,.686,.25),a(Rr,e*5.75,3.29,n,3.139,.056,.41),a(Lr,e*7.015,1.71,n,.106,1.89,.117),a(Lr,s+e*.436,2.646,n,.92,.11,.144),o(Ur,e*5.75,2.54,n,2.8,.038,.187))}let t=e*8.55;a(Lr,t,.528,48.5,.184,1.058,8.35),a(Rr,t,1.078,48.5,.237,.079,8.44),a(Lr,t,1.4,48.5+e*2.05,.17,.7,.173),a(Ir,t,1.77,48.5+e*2.05,.216,.596,.6),o(Vr,t,2.044,48.5+e*2.05,.224,.024,.607);for(let n of[-1.28,1.28])a(Ir,t,.61,48.5+n,.49,1.22,.336),o(Hr,t,1.148,48.5+n,.496,.078,.341),i.add(t-e*.258,1.148,48.5+n,Hr,.53);for(let e=-12;e<=12;e++){let n=48.5+e*.317;a(Rr,t,.523,n,.201,.83,.059),o(Vr,t,.903,n,.212,.043,.217)}for(let t of[45.08,51.92])a(Rr,99.25*e,.025,t,181.5,.05,.27),o(Vr,99.25*e,.053,t,181.5,.009,.051)}return s(n.mesh(e).material,`metal`,.89),r.mesh(e,!0),i.attach(e),lr(e,t)}var Ir,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr=e((()=>{c(),N(),Ze(),ut(),Ar(),Mr(),Ir=1713713,Lr=2900563,Rr=6522519,zr=0xbb7743,Br=6158552,Vr=0xffae49,Hr=0xff364f,Ur=0xffedd5}));function Gr(e,t){e.shadowColor=`#ff7737`,e.shadowBlur=t*8,p(e,`SOUND`,`carved`,`#ffe49f`,400,15,163,20,1.3);for(let t of[-1,1]){for(let n of[0,5])y(e,`#ffcb69`,n?1:2.4,400+t*102,15+n,400+t*(298-n*8),9+n);re(e,v,400+t*91,18,3.4)}let n=[74,69,70,65,28,77,70,68,59,64],r=400-(n.reduce((e,t)=>e+t,0)+54)/2;for(let[i,a]of[...`CRAB HOUSE`].entries()){let o=n[i],s=r+o/2;if(r+=o+6,a===` `)continue;let c=(s-400)/330,l=i===0||i===5,u=l?58:51;e.save(),e.translate(s,64-11*c*c-!!l),e.rotate(-.075*c),e.shadowBlur=0,p(e,a,`carved`,`#421307`,2,4,o,u,4.5),p(e,a,`carved`,`#ff923e`,.7,1.6,o,u,3.3),e.shadowBlur=t*7,p(e,a,`carved`,`#ffefb8`,0,0,o,u,1.7),e.restore()}}function Kr(e,t){e.shadowColor=`#10f9cf`,e.shadowBlur=t*9,xt(e,`Glass Tide`,266,51,520,88,`#36edc4`,11),e.shadowBlur=t*3,xt(e,`Glass Tide`,266,51,520,88,l,7.4),e.strokeStyle=`#6cffe7`,e.lineWidth=2.7,e.beginPath(),e.moveTo(355,92),e.bezierCurveTo(435,67,475,96,530,60),e.stroke(),p(e,`CURIOS`,`club`,v,656,52,212,36,2);for(let[t,n,r]of[[577,22,5],[657,19,10],[735,22,5],[657,84,5]])y(e,l,1.6,t-r,n,t+r),y(e,l,1.7,t,n-r,t,n+r),re(e,l,t,n,r*.35)}function qr(e,t){e.shadowColor=`#ff1971`,e.shadowBlur=t*10;for(let t of[-1,1])for(let n=0;n<3;n++){let r=400+t*(358+n*13);e.strokeStyle=n===1?`#ffd392`:`#ff488a`,e.lineWidth=6,e.beginPath(),e.moveTo(r,26),e.lineTo(r+13*t,50),e.lineTo(r,74),e.stroke()}p(e,`STARFISH`,`arcade`,`#dc215b`,254,54,377,62),p(e,`STARFISH`,`arcade`,`#ffe59a`,254,48,377,62),e.shadowColor=`#34e4ff`,p(e,`ARCADE`,`tube`,l,604,51,241,44)}function Jr(e,t){e.save(),e.translate(229,49),e.rotate(-.027),e.fillStyle=`#ffcd82`,e.beginPath(),e.moveTo(-224,-39),e.lineTo(233,-39),e.lineTo(220,41),e.lineTo(-211,41),e.closePath(),e.fill(),xt(e,`Copper Kettle`,3,1,429,71,`#8e1d11`,8.8),e.restore(),e.shadowColor=`#ffa33a`;for(let t=0;t<20;t++)re(e,v,493+t*15,20-t*.48,2.4);e.strokeStyle=`#ff702e`,e.lineWidth=2.3,e.strokeRect(483,28,306,55),p(e,`FISH & CHIPS`,`tube`,`#ffad30`,636,55,286,33),e.shadowBlur=t*3,p(e,`FISH & CHIPS`,`tube`,v,636,55,286,31)}function Yr(e,t){e.fillStyle=`#9c2f23`,e.fillRect(7,7,121,86),p(e,`57`,`rail`,v,67,50,93,62,1.4),e.shadowColor=`#f99226`,e.shadowBlur=t*7;for(let t of[9,91])y(e,`#d49a61`,2.6,150,t,785);p(e,`MINERS LANDING`,`carved`,`#ffdd98`,464,51,612,51)}function Xr(e,t){e.shadowColor=`#87ffdd`,e.shadowBlur=t*5,p(e,`SALT AIR`,`cut`,`#e7ffe2`,251,50,438,58),e.strokeStyle=`#a3e6cf`,e.lineWidth=2,e.beginPath();for(let t=0;t<3;t++)e.moveTo(493+t*11,67),e.bezierCurveTo(510+t*11,50,485+t*11,46,504+t*11,30);e.stroke(),p(e,`COFFEE`,`glass`,`#c9ede2`,657,52,208,28,1)}function Zr(e,t,n,r,i=!1){a(e,n,r,()=>{e.scale(n/800,r/100),i||(e.fillStyle=$r[t],e.fillRect(0,0,800,100)),ei[t](e,r/100)})}var Qr,$r,ei,ti=e((()=>{_(),St(),Qr=[[0,7.95,.86,-1.23],[0,7.95,.86,-1.23],[.26,6.57,.91,-3.47],[.31,7.15,.87,-3.53],[-.52,6.23,.79,2.95],[.7,6.45,.78,-3.47]],$r=[`#612616`,`#0c302e`,`#200f27`,`#310f17`,`#291c1b`,`#101d21`],ei=[Gr,Kr,qr,Jr,Yr,Xr]}));function ni(e,t){return t?[1024+e*170,768]:[1364+e%2*170,Math.floor((e-2)/2)*256]}function ri(e,t){return 1024+170*(t?e:(e-2)/2)}function ii(e,t){return 128*(t?e:e-2)}function ai(e){let t=document.createElement(`canvas`),[n,r]=li(e);t.width=n,t.height=r;let i=t.getContext(`2d`);i.textAlign=`center`,i.fillStyle=`#10171f`,i.fillRect(0,0,n,r);function a(e,t,n,r){i.save(),i.translate(0,e),i.strokeStyle=n,i.lineWidth=3,i.shadowBlur=11,i.shadowColor=n;for(let e of[10,118])i.beginPath(),i.moveTo(15,e),i.lineTo(1009,e),i.stroke();i.font=r,i.fillStyle=`#fff2ca`,i.fillText(t,512,87,972),i.shadowBlur=21,i.fillText(t,512,87,972),i.restore()}si.forEach(([t,n,r,...a],o)=>{if(!e&&o<2)return;i.save(),i.translate(0,ii(o,e)),Zr(i,o,1024,128),i.restore(),(e||o%2==0)&&(i.save(),i.translate(ri(o,e),0),wt(i,t,ci[o],r,170,768,o===4?`57`:``),i.restore()),i.save();let[s,c]=ni(o,e);i.translate(s,c-768),i.strokeStyle=`#bd8959`,i.lineWidth=6,i.strokeRect(6,774,158,244),i.font=`bold 17px monospace`,i.fillStyle=r,i.fillText(`P I E R   5 7`,85,806),i.font=[`bold 26px Georgia,serif`,`italic 29px Georgia,serif`,`bold 24px monospace`,`bold 26px Arial,sans-serif`,`bold 26px Georgia,serif`,`27px Arial,sans-serif`][o],i.fillStyle=`#ffebbb`;for(let e=0;e<3;e++)i.fillText(a[e],85,849+43*e,133);i.fillStyle=r,i.fillText(`~ ✦ ~`,85,995),i.restore()}),a(ii(6,e),`M I N E R S    L A N D I N G`,`#ffc059`,`bold 75px Georgia,serif`),a(ii(7,e),`S E A T T L E      •      P I E R   5 7`,`#39d8ef`,`bold 70px Arial,sans-serif`);let o=new Pe(t);return o.colorSpace=_e,o.anisotropy=4,o}function oi(e){let[t,n]=li(e),r=[],i=[],a=[],o=[],s=[],c=[];function l(e,s,c,l,u,d,f,p,m,h,g=!1){let _=r.length/3;for(let a of[-.5,.5])for(let o of[-.5,.5])r.push(e+l*o*Math.cos(d),s+u*a,c-l*o*Math.sin(d)),i.push((f+m*.5+(m-5)*o)/t,1-(p+h*.5-(h-5)*a)/n);(g?o:a).push(_,_+1,_+3,_,_+3,_+2)}function u(e,t,n,r,i,a=1){s.push(new Me().makeScale(r,r,r).setPosition(e,t,n)),c.push(new ke(i).multiplyScalar(a))}function d(t,n){let r=Math.PI/2,[i,a,o,s]=Qr[e?0:t];l(-6.215,3.68,n-i,a,o,r,0,ii(t,e),1024,128,!0);let[c,u]=ni(t,e);return l(-6.13,1.7,n-s,.54,.83,r,c,u,170,256,!0),si[t][2]}function f(t,n){for(let r of[-1,1]){l(-5.37,4.91,n+r*.131,1.12,4.51,r===1?0:Math.PI,ri(t,e),0,170,768,!0);for(let e of[-1.45,0,1.45])u(-5.37,4.91+e,n+r*.2,3.24,si[t][2],.38)}}function p(t){l(-9.25,4.46,-12.16,5.14,.82,Math.PI,0,ii(7,e),1024,128),l(.15,4.11,36.75,8.39,1.04,Math.PI,0,ii(6,e),1024,128);let n=new We;n.setAttribute(`position`,new j(r,3)),n.setAttribute(`uv`,new j(i,2)),n.setIndex(a.concat(o)),t.add(new Re(n,new Ge({map:ai(e)})));let u=new we(new fe,new Je({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        varying vec2 local;
        varying vec3 tint;
        void main(){
          vec4 p=modelViewMatrix*instanceMatrix[3];
          local=position.xy;
          tint=instanceColor;
          p.xy+=position.xy*instanceMatrix[0].x;
          gl_Position=projectionMatrix*p;
        }
      `,fragmentShader:`
        varying vec2 local;
        varying vec3 tint;
        void main(){
          float falloff=max(0.,1.-2.*length(local));
          gl_FragColor=vec4(tint,falloff*falloff*falloff);
        }
      `}),s.length);return s.forEach((e,t)=>{u.setMatrixAt(t,e),u.setColorAt(t,c[t])}),t.add(u),e=>n.setDrawRange(0,e?a.length+o.length:a.length)}return{shop:d,blade:f,halo:u,finish:p}}var si,ci,li,ui=e((()=>{N(),ti(),Ct(),si=[[`CRAB`,`SOUND  •  CRAB HOUSE`,`#ff6046`,`King crab`,`Garlic butter`,`Chowder`],[`REEF`,`GLASS  TIDE     /     CURIOS`,`#34e8ff`,`Sea glass`,`Glass floats`,`Pearls`],[`PLAY`,`STARFISH    ✦    ARCADE`,`#ff4297`,`Pinball`,`High score`,`42 570`],[`FISH`,`COPPER  KETTLE    •    FISH & CHIPS`,`#ff8642`,`Black cod`,`Halibut`,`Slaw`],[`PIER`,`57    /    MINERS  LANDING`,`#ff3c60`,`Pier 57`,`Great Wheel`,`Open late`],[`BREW`,`SALT  AIR     /     COFFEE`,`#65ebd4`,`Drip coffee`,`Sea salt`,`Mocha`]],ci=[`carved`,`tube`,`arcade`,`rail`,`rail`,`cut`],li=e=>e?[2048,1536]:[1704,768]})),di,fi=e((()=>{di=`uniform sampler2D grain;
uniform float cool;
uniform float finish;
varying vec3 p, n, ink, eye;

float noiseAt(vec2 uv) {
  return texture2D(grain,uv/256.).r;
}

// Each lamp lights only its own room. A broad fill on the back wall and
// a much smaller pool on the counter give the room a second plane at night.
float pool(vec3 d, vec3 normal) {
  float reach = dot(d,d);
  return (.27+.73*max(0.,dot(normal,normalize(d))))/(.16+reach*reach);
}

void main(){
  vec3 N=normalize(n);
  vec3 V=normalize(eye);
  vec2 uv=abs(N.y)>.67 ? p.xz : abs(N.x)>.67 ? p.zy : p.xy;
  float scuff=noiseAt(uv*vec2(10.,2.));
  float streak=noiseAt(uv*vec2(48.,2.5)+scuff);
  float pores=noiseAt(uv*197.);
  float mist=noiseAt(uv*2.7);
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  float atDoor=smoothstep(-1.9,.15,p.z);
  vec3 lamp=mix(vec3(1.5,.60,.19),vec3(.42,1.07,.94),cool);
  vec3 sky=vec3(.26,.53,.79);
  vec3 result;
  float alpha=1.;
  #ifdef GLAZING
    // Silver edges on curved glass. A broken band of quay lights travels
    // across the panes as the visitor sidesteps along the boards.
    vec3 R=reflect(-V,N);
    float rain=atDoor*(smoothstep(.63,.86,streak)*.45+smoothstep(.76,.84,pores));
    float band=R.y+.09+.011*streak+.032*rain;
    float strip=exp(-abs(band)*12.)*smoothstep(.26,.68,noiseAt(vec2(R.x*64.+R.z*23.,1.)));
    float rail=exp(-abs(band+.056)*170.);
    float sheen=pow(max(0.,dot(R,normalize(vec3(.54,.77,.42)))),28.);
    float glint=pow(max(0.,dot(R,normalize(vec3(-.21,.62,.67)))),70.);
    result=ink*(.57+edge)+sky*(edge+rain*.3)+vec3(1.,.52,.26)*strip+sky*rail*.42;
    result+=vec3(.98,.97,.94)*(sheen*.87+glint*2.);
    alpha=clamp(.12+.45*edge+.23*rain+.39*strip+.56*sheen+glint+.20*finish,.05,.93);
  #else
    float wood=1.-finish;
    float fiber=noiseAt(uv*vec2(5.,89.)+streak*.39);
    float variation=.70+.27*scuff+.22*(pores-.5)+.22*mist;
    variation+=wood*(.59*(fiber-.5)+.25*(streak-.5));
    // Cast iron keeps brighter pinpricks. Soaked timber goes dark between
    // the raised grain, particularly below the gutter and sill.
    float water=atDoor*smoothstep(.42,.88,streak+.21*mist);
    vec3 albedo=ink*variation*(1.-.28*water*wood);
    float front=clamp(.66+.30*N.y+.17*N.z,.15,1.);
    float counter=0.;
    for(int i=-1;i<=1;i++) {
      vec3 source=mix(vec3(.06+1.38*float(i),2.17,-.46),vec3(-.96+1.48*float(i),2.44,-.63),cool);
      counter+=pool(source-p,N);
    }
    float rear=pool(vec3(1.46,2.36,-3.55)-p,N)+pool(vec3(-2.02,2.62,-3.9)-p,N);
    float inside=1.-smoothstep(3.2,4.14,p.y);
    float up=1.-smoothstep(6.1,7.3,p.y);
    float glow=exp(-abs(p.z+1.22)*.71)*up;
    float post=1.-smoothstep(.05,1.36,abs(p.x+3.96));
    float bracket=post*exp(-1.22*abs(p.y-3.2))*atDoor;
    float floorBounce=exp(-abs(p.y-1.)*1.83);
    vec3 spill=(.68*glow+inside*(counter*1.26+rear*1.3+floorBounce*.4))*lamp;
    spill+=vec3(1.96,.96,.32)*(bracket+rear*.6);
    vec3 fill=mix(vec3(.24,.137,.102),sky*(.61+max(0.,N.y)*.75),atDoor);
    float ao=.46+.54*smoothstep(.0,.55,p.y);
    result=albedo*(fill+spill)*front*ao;
    if(cool<.5 && abs(p.y-1.095)<.002 && N.y>.9){
      float pot=length(vec2(abs(p.x+.69)-.71,p.z+.285));
      float bowls=length(vec2(abs(p.x-1.205)-.242,p.z+.573));
      result*=.31+.69*smoothstep(.27,.485,pot)*smoothstep(.044,.183,bowls);
    }
    vec3 R=reflect(-V,N);
    float skyLine=pow(max(0.,dot(R,normalize(vec3(.62,.33,.69)))),16.);
    float spec=pow(max(0.,dot(R,normalize(vec3(-.52,.57,.64)))),35.);
    result+=mix(.055*wood,.21,finish)*(sky*(edge+.96*skyLine)+lamp*spec)*(.37+water+streak);
    result+=vec3(.12,.18,.23)*atDoor*water*(.32+edge)*max(0.,N.y);
  #endif
  gl_FragColor=vec4(result,alpha);
  #include <colorspace_fragment>
}
`}));function pi(e,t){let n=new pe;n.name=t?`Glass Tide Curios`:`Sound Crab House`,n.position.set(-6.42,0,-12+(t?1.5:.5)*Si),n.rotation.y=B,e.add(n);let r=new F,i=new F,a=new F,o=new F,s=tt(),c=[];function l(e,t,n,r,i){c.push([e,t,n,r,i])}function u(e,t,n,r,o=H,s=vi){i.tube(hi,e,(t+4.12)/2,n,.015,4.12-t),i.tube(o,e,t+r*.65,n,.23*r,.47*r),i.shape(Ci,o,e,t+.264*r,n,r,.5*r,r),i.shape(wi,U,e,t+.046*r,n,r*1.023,.096*r,r*1.023),a.shape(wi,s,e,t,n,.97*r,.045*r,.97*r),a.shape(Ti,s,e,t,n,r*.38,r*.32,r*.38),l(e,t-.11*r,n,r*6,s===0xffd9a2?0xf58b2e:3529382)}function d(){function e(e,r,i=!1){let a=e.mesh(n);Qe(a.geometry),Array.isArray(a.material)||a.material.dispose(),a.material=new Je({uniforms:{grain:{value:s},cool:{value:Number(t)},finish:{value:r}},defines:i?{GLAZING:1}:{},vertexColors:!0,transparent:i,depthWrite:!i,vertexShader:Ei,fragmentShader:di}),a.renderOrder=i?3:0}return e(r,0),e(i,1),e(o,0,!0),Qe(a.mesh(n,!0).geometry),c}return{root:n,timber:r,metal:i,light:a,glass:o,shade:u,flare:l,finish:d}}function mi({timber:e,metal:t,light:n},r){let i=r?yi:gi;e.box(V,-4.331666666666667,2,-2.67,.17,4,5.36),e.box(hi,0,.009,-2.67,8.793333333333335,.018,5.34),e.box(hi,0,4.13,-2.42,8.793333333333335,.17,5.77),t.box(W,-3.96,3.92,.52,.109,.11,1.32),t.box(W,-3.96,3.65,.47,.09,.09,.975,0,-.49),t.box(U,-3.96,3.67,1.1,.08,.56,.08),e.box(V,0,5.54,-4.94,8.773333333333333,2.9,.12);for(let t=0;t<16;t++){let i=-4.125+t*.55;n.box(t%5==0?3679265:r?2590070:0xc4682f,i,5.49,-4.862,.48,1.88,.018),e.box(gi,i,5.54,-4.77,.54,.051,.09),t%2==0&&e.box(V,i,5.45,-2,.13,2.52,.12)}for(let n of[-1,1]){let r=n*4.277666666666667;e.box(V,r,3.51,-.115,.258,7.02,.31),e.box(i,r,5.5,-2.54,.16,2.95,4.95),t.box(W,r,.28,.041,.28,.53,.13);for(let e of[.18,.39,3.05,4.28,6.89])t.tube(U,r,e,.129,.028,.032,0,B)}let a=4.196666666666667;t.tube(H,a,3.5,.25,.071,7);for(let e of[.24,2.96,4.1,6.63])t.tube(U,a,e,.25,.085,.062);for(let n of[4.38,6.87])e.box(i,0,n,0,8.773333333333333,.43,.31),t.box(H,0,n+.2,.177,8.773333333333333,.04,.071);t.box(W,0,7.12,.25,8.793333333333335,.135,.82),t.box(U,0,7.07,.622,8.793333333333335,.042,.13);for(let e=-3;e<=3;e++){let i=e*1.19;t.box(W,i,8.91,-1.89,1.16,.97,.32),n.box(r?5224110:0xb56536,i,8.91,-1.709,1.06,.81,.037);for(let e of[-.32,0,.32])t.box(W,i+e,8.91,-1.683,.032,.84,.048)}for(let e=0;e<12;e++){let n=-4+e*.72;t.box(W,n,8.07,-1.48,.052,.096,3.4,0,.435),!r&&e%3==0&&t.box(e%2?8410697:7750449,n+.35,8.1,-1.48,.661,.04,2.38,0,.435)}}var B,hi,gi,V,_i,H,U,vi,W,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di=e((()=>{N(),Ze(),nt(),fi(),B=Math.PI/2,hi=1383716,gi=8733477,V=5320486,_i=0xbe7950,H=0xb05c30,U=0xedac59,vi=0xffd9a2,W=3688531,yi=1468263,bi=8847328,xi=0xffab4a,Si=53/6,Ci=new M(.25,1,1,22,1),wi=new M(1,1,1,14),Ti=new me(1,12,9),Ei=`
  varying vec3 p, n, ink, eye;
  void main() {
    p=position;
    n=normal;
    ink=color;
    vec4 world=modelMatrix*vec4(position,1.);
    eye=(cameraPosition-world.xyz)*mat3(modelMatrix);
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`}));function Oi(e,t){let n=document.createElement(`canvas`),r=t?.5:1;n.width=2048*r,n.height=1536*r;let i=n.getContext(`2d`);i.scale(r,r),i.textAlign=`center`;let a=[],o=[],s=[];function c(e,t,n,r,a,o){i.fillStyle=n,i.font=t,i.fillText(e,r,a,o)}let l=`#fff1c9`;for(let e of[0,1])i.save(),i.translate(0,e*256),Zr(i,e,2048,256,!0),i.restore();i.save(),i.translate(0,512),i.rotate(-.025),c(`TONIGHT`,`bold 76px Georgia,serif`,`#ffd493`,233,144,386);for(let[e,t]of[`Crab roll`,`Clam chowder`,`Hot cider`].entries())c(t,`bold italic 60px "Segoe Print", cursive`,l,229,271+e*93,403);for(let e of[177,523])i.strokeStyle=`#e7cd96`,i.lineWidth=5,i.beginPath(),i.moveTo(55,e),i.lineTo(419,e-3),i.stroke();c(`Last orders`,`italic 63px Georgia,serif`,`#ffb376`,238,624,356),c(`11:57`,`bold 91px Georgia,serif`,l,235,744,374),i.restore();for(let[e,[t,n,r]]of[[`12`,`#062142`,`#9ada47`],[`MARINERS`,`#08444c`,`#e7d596`],[`KRAKEN`,`#14253e`,`#8ed6df`]].entries()){i.save(),i.translate(540+e*310,554);for(let e of[0,12,20])i.fillStyle=e===12?r:n,i.beginPath(),i.moveTo(e,e),i.lineTo(278-e,e),i.lineTo(278-e,448-e),i.lineTo(139,612-1.55*e),i.lineTo(e,448-e),i.fill();c(`SEATTLE`,`bold 43px Arial`,r,139,99,205),e===0?c(t,`900 222px Impact, Arial`,l,139,367,186):(i.save(),i.translate(140,291),i.rotate(-Math.PI/2),c(t,`900 83px Impact, Arial`,l,0,28,315),i.restore()),c(`✦`,`bold 57px serif`,r,139,505,106),i.restore()}i.save(),i.translate(1496,545),c(`HAND BLOWN`,`bold 56px Georgia`,l,269,90,470),c(`✧`,`99px serif`,`#91dbc7`,269,195,226),c(`Repairs`,`italic bold 99px Georgia`,`#baffee`,269,310,476),c(`Welcome`,`italic 65px Georgia`,l,269,392,466),i.restore();function u({root:e},t,n,r,i,c,l,u=0){let[d,f,p,m]=t,h=a.length/3;e.updateMatrix();let g=new Me().makeRotationZ(u).setPosition(n,r,i).premultiply(e.matrix);for(let e of[0,1])for(let t of[0,1]){let n=new P((t-.5)*c,(e-.5)*l,0).applyMatrix4(g);a.push(n.x,n.y,n.z),o.push((d+p*t)/2048,1-(f+m*(1-e))/1536)}s.push(h,h+1,h+2,h+2,h+1,h+3)}function d(){let t=new We;t.setAttribute(`position`,new j(a,3)),t.setAttribute(`uv`,new j(o,2)),t.setIndex(s);let r=new Pe(n);r.anisotropy=8,r.colorSpace=_e;let i=new Re(t,new Ge({map:r,alphaTest:.16}));return i.name=`Pier 57 · sign painting`,e.add(i),i}return{panel:u,finish:d}}var ki=e((()=>{N(),ti()}));function Ai({metal:e,light:t,flare:n}){let r=6.07;e.shape(Bi,Fi,0,r,1.14,1.07,.59,.23),e.shape(Bi,Ii,0,6.184,1.278,.86,.404,.16);for(let e=-4;e<=4;e++){let n=.27*e;t.shape(zi,xi,.94*Math.sin(n),r+.55*Math.cos(n),1.28,.043,.043,.043)}for(let i of[-1,1]){let a=(t,n,a,o,s,c)=>{e.shape(Bi,c,i*(t+a)*.5,r+(n+o)*.5,1.136,s,.555*Math.hypot(a-t,o-n),s,Math.atan2(i*(t-a),o-n))};for(let e=0;e<4;e++){let n=1.72-.17*e,o=-.06-.17*e;a(.78-.13*e,.09-.15*e,n,o,.082,Fi),a(n,o,n+.13-.09*e,o-.56+.063*e,.074,Ii),t.shape(zi,xi,n*i,r+o,1.215,.043,.043,.043)}a(.89,.24,1.71,.46,.146,Fi),a(1.69,.46,1.49,.84,.117,Ii),a(1.53,.77,1.05,1.35,.212,Fi),a(1.52,.75,.92,.85,.127,Ii),e.dot(hi,i*.36,6.58,1.32,.095,.102,.102),t.shape(zi,vi,i*.36,6.6000000000000005,1.4,.054,.054,.054),n(i*.77,r,1.55,1.41,0xa32306)}}function ji(e){let{timber:t,metal:n,light:r,glass:i}=e;for(let e=-8;e<=8;e++){let n=e*.47,r=2.08-.49*Math.abs(n);t.box(e%2?gi:V,n,6.89+r*.5,.475,.466,r,.17),t.box(e%3?V:gi,n,5.66,.71,.46,2.48,.19)}for(let e=0;e<15;e++)t.box(e%4==0?0xa13a20:8924188,0,4.721+e*.172,.811,7.18,.185,.043,0,-.132);for(let e of[-1,1]){let a=-e*.466;n.box(6633258,2.01*e,8.06,-.73,4.57,.145,4.24,a),t.box(_i,2.01*e,7.91,1.32,4.6,.164,.27,a),r.box(0xff993f,2.01*e,7.924,1.471,4.58,.016,.021,a);for(let t=0;t<7;t++){let i=e*(.1+.645*t);n.box(H,i,9.159-.503*Math.abs(i),-.716,.06,.068,4.26),r.shape(zi,vi,i,8.73-.503*Math.abs(i),1.402,.047,.047,.047)}t.box(V,e*3.68,5.65,.27,.224,2.47,1.13),t.box(_i,e*3.34,5.06,.95,1.38,.175,.19,-e*1.036);for(let t=0;t<2;t++){let a=e*(2.34+t*.61);n.box(hi,a,5.71,.836,.57,1.84,.18),r.box(t===0?0xc06b29:0xffbe64,a,5.71,.934,.5,1.69,.039);for(let e of[5.27,5.87,6.27])n.box(W,a,e,.984,.53,.035,.067);i.box(0xffb26a,a,5.71,.982,.52,1.66,.015);for(let e=0;e<4;e++)n.box(H,a,6.08+e*.163,1.03,.58,.057,.11,0,.32)}for(let n of[2,3.28])t.box(_i,e*n,5.72,.978,.097,2.25,.18)}t.box(_i,0,4.53,.89,8.18,.23,.48),t.box(V,0,7.02,.761,7.8,.166,.38),n.box(W,0,4.66,.927,8.39,.076,.55),n.shape(Li,U,0,7.856,.69,.414,.414,.53),r.shape(Ri,0xff9148,0,7.856,.7,.382,.1,.382,0,B);for(let e of[0,B])n.box(W,0,7.856,.77,.81,.047,.075,e);Ai(e)}function Mi({timber:e,metal:t},n){let r=0xe6a235;e.box(r,n,3.05,.788,1.756,.062,.984,0,.39),t.box(H,n,2.886,1.233,1.818,.054,.076),e.box(r,n,2.809,1.254,1.756,.137,.032);for(let t=-4;t<=4;t++)e.dot(r,n+t*.194,2.745,1.254,.099,.047,.016);for(let r of[-1,1])t.box(H,n+.813*r,2.639,.722,.044,.045,1.143,0,-.398),e.box(0x994320,n+r*.745,3.083,.788,.065,.011,.979,0,.39)}function Ni({timber:e,metal:t,light:n,shade:r}){e.box(V,0,2,-5.05,8.42,3.94,.24);for(let e=0;e<12;e++)for(let n=-8;n<=8;n++)t.box([0xae4828,0xb04e27,0x993a21][Math.abs(e+n)%3],n*.482+e%2*.21,.9+.205*e,-4.892,.468,.194,.032);for(let n of[-1,1]){r(n*1.98,2.57,-3.66,.294),e.box(W,n*2.12,.51,-4.33,3.92,1,.95),t.box(W,n*2.12,1.07,-4.31,4,.12,1.18);for(let r=0;r<6;r++){let i=n*(r*.55+.6);e.box(V,i,1.947,-4.51,.54,.077,.681);let a=.19+r%3*.064;t.shape(Ri,r%2?9671289:H,i,2+a*.5,-4.46,.147,a,.147),t.shape(Ri,hi,i,2+a,-4.46,.151,.035,.151),e.box(vi,i,2+a*.5,-4.309,.143,.092,.012)}}for(let e of[-2.1,-.95,1.57,2.97]){t.shape(Ri,8750720,e,1.37,-4.11,.32,.48,.32),t.shape(Ri,W,e,1.62,-4.11,.334,.059,.334);for(let n of[-1,1])t.box(hi,e+n*.32,1.51,-4.11,.228,.052,.18)}t.box(W,0,3.35,-4.24,7,.46,1.1),n.box(xi,0,3.078,-4.01,6.8,.046,.58);for(let n=-4;n<=4;n+=2)e.box(V,n,3.923,-2.67,.161,.311,5.23),t.box(H,n,3.712,-2.67,.063,.069,5.23)}function Pi(e,t){let{timber:n,metal:r,light:i,shade:a}=e,o=E(ae(O));ji(e),Ni(e);for(let t of[-1,1]){Mi(e,t*3.171),n.box(Fi,t*3.19,1.682,-.063,1.92,3.362,.22);for(let e=0;e<8;e++){let r=t*(2.4+e*.235);n.box(e%2?V:gi,r,1.644,.067,.224,3.26,.168)}for(let e of[2.28,4.034])n.box(_i,t*e,1.61,.19,.142,3.219,.172);for(let e of[.44,2.75]){r.box(W,t*3.176,e,.215,1.918,.152,.164);for(let n=0;n<6;n++)r.tube(U,t*(2.39+n*.313),e,.309,.023,.044,0,B)}for(let e of[2.59,3.84])r.box(W,t*e,3.02,.242,.093,.5,.143),r.tube(W,t*e,3.26,.286,.115,.19,0,B),r.tube(U,t*e,3.26,.39,.058,.044,0,B);r.box(H,t*2.458,1.63,.291,.057,.532,.083);for(let e of[1.383,1.873])r.box(H,t*2.458,e,.233,.056,.055,.192);n.box(_i,t*2.126,1.686,-.147,.163,3.37,.24),n.box(gi,t*1.843,2.903,-.09,.169,.832,.186,-t*.796),r.tube(U,t*1.709,2.767,.02,.026,.039,0,B)}r.box(hi,0,3.167,.313,8.37,.102,.124),n.box(7549220,0,3.856,.21,8.14,.95,.393),t(e,[0,0,2048,256],0,3.87,.425,7.19,.902);for(let e of[3.413,4.328]){r.box(U,0,e,.419,8.22,.05,.089);for(let t=-19;t<=19;t++)i.shape(zi,vi,t*.205,e,.486,.024,.024,.028)}for(let n=0;n<3;n++)a(.06+(n-1)*1.38,2.17,-.46,.332,H,o.bulb),t(e,[533+n*310,548,292,626],-1.622+n*.52,2.663,-1.31,.478,1.009,.04-n*.043);r.box(H,0,3.17,-1.31,4.21,.042,.056),n.box(_i,3.226,1.599,.248,1.238,1.978,.165),n.box(794913,3.226,1.599,.35,1.133,1.847,.061),t(e,[0,512,503,819],3.226,1.599,.392,1.104,1.798),n.box(hi,0,.498,.012,4.38,.996,.372);for(let e=-9;e<=9;e++)n.box(e%2?gi:Fi,e*.22,.516,.221,.206,.891,.13);r.tube(U,0,.189,.487,.034,4.18,B);for(let e of[-1.88,0,1.88])r.tube(H,e,.189,.366,.029,.279,0,B);n.box(V,0,1.008,-.12,4.52,.075,1.41);for(let e=0;e<6;e++)n.box(e%2?9655603:8865577,0,1.066,-.707+e*.235,4.52,.058,.231);r.box(U,0,1.033,.589,4.49,.052,.032),ie({wood:n,metal:r,steel:r,paint:r,glaze:r,light:i},o)}var Fi,Ii,Li,Ri,zi,Bi,Vi=e((()=>{N(),Di(),T(),ce(),Fi=0xa5331b,Ii=0xff5824,Li=new Ee(1,.065,6,32),Ri=new M(1,1,1,18),zi=new ge(1),Bi=new me(1,10,6)}));function Hi({metal:e,glass:t,light:n},r,i,a,o,s,c=!1){let l=ia[r%ia.length];if(t.shape(c?Zi:ea,l,i,a,o,s,s,s),e.shape(Qi,l,i,a,o,s*.84,s*.84,s*.84),n.shape($i,l,i,a-.42*s,o,s*.62,s*.43,s*.61),e.shape(ra,U,i,a+.947*s,o,.315*s,.315*s,.315*s),e.tube(H,i,a+1.026*s,o,.17*s,.18*s),c){let t=a+s*1.12;e.tube(U,i,(t+3.17)*.5,o,.007,3.17-t);for(let t of[-1,1])e.shape(na,0xcbac82,i,a,o,s*1.01,s*1.01,s*1.01,0,t*.707);e.shape(ra,U,i,a+.025*s,o,s,.36*s,s)}else e.shape(ra,U,i,a-.925*s,o,.4*s,.4*s,.4*s)}function Ui({timber:e,metal:t,glass:n,light:r,flare:i}){let a=new M(1,1,1,24,1,!0,0,Math.PI).rotateZ(B),o=new Ee(1,.033,6,24,Math.PI).rotateY(B);t.box(Yi,0,8.367,-1.31,7.59,.93,2.88),e.box(Yi,0,7.719,-.265,7.59,.939,.554),r.box(3311479,0,7.729,.019,7.364,.631,.052);for(let e=-5;e<=5;e++)t.box(H,e*.701,7.69,.079,.061,.86,.084);r.shape(a,3706241,0,8.817,-1.316,6.97,1.19,1.19),n.shape(a,bi,0,8.817,-1.316,7.1,1.29,1.29);for(let e=-6;e<=6;e++)t.shape(o,H,e*.596,8.83,-1.316,1.34,1.34,1.34);for(let e of[-1,1])t.tube(W,e*3.58,8.816,-1.316,1.32,.09,B),t.tube(U,e*3.653,8.816,-1.316,.619,.087,B),r.tube(9562326,e*3.707,8.816,-1.316,.57,.08,B);t.box(H,0,8.858,.064,7.62,.103,.137),r.box(bi,0,8.837,.145,7.579,.037,.045),i(0,8.795,.236,3,1803621)}function Wi({timber:e,metal:t,glass:n,light:r}){let i=new Ee(1,.061,6,32,Math.PI);e.box(Yi,0,6.841,.124,8.51,.49,.222);for(let a=-1;a<=1;a++){let o=a*2.726;for(let t=-5;t<=5;t++){let n=t*.242,r=1.28-Math.sqrt(1.316**2-n*n);r>0&&e.box(yi,o+n,6.73-r*.5,.014,.235,r,.188)}for(let n of[-1,1])e.box(Yi,o+n*1.28,5.33,.164,.14,2.201,.179),t.box(U,o+n*1.28,5.33,.266,.033,2.204,.062);t.shape(i,H,o,5.391,.123,1.285,1.285,1.2),t.shape(i,U,o,5.391,.245,.482,.482,.63);for(let e=-2;e<=2;e++){let n=e*.525;t.box(U,o-.872*Math.sin(n),5.39+.872*Math.cos(n),.154,.036,.768,.052,n)}t.box(U,o,5.392,.243,2.55,.067,.067);for(let e of[-.48,.48])t.box(H,o+e,4.896,.121,.061,1,.074);n.box(6476732,o,5.554,.014,2.49,2.06,.03),e.box(_i,o,4.724,-1.11,2.419,.063,.62);for(let e=-2;e<=2;e++){let n=.147+.026*Math.abs(e+a);t.shape(ta,ia[(a*2+e+10)%6],o+e*.426,4.754,-.963,n,.43+.147*Math.cos(a*3+e),n)}t.tube(U,o,6.4,-.795,.014,.95),r.dot(16763e3,o,5.799,-.795,.218,.256,.218)}}function Gi(e,t){let{timber:n,metal:r,glass:i,light:a}=e,o=2.957;for(let e of[-1,1])n.box(Yi,o+e*1.024,1.674,-.49,.208,3.34,1.198),r.box(U,o+e*1.024,1.674,.12,.055,3.31,.062),n.box(yi,o+e*.793,1.498,-1.068,.149,3.002,.146);n.box(V,o,.692,-1.144,1.656,1.383,.184),n.box(yi,o,.699,-1.026,1.379,1.24,.088);for(let e of[.26,1.158,1.369,2.559,3.069])r.box(U,o,e,-.962,1.46,.047,.078);i.box(Xi,o,2.186,-1.044,1.48,1.541,.03),r.tube(U,3.5709999999999997,1.164,-.864,.037,.499);for(let e of[.955,1.366])r.tube(U,3.5709999999999997,e,-.933,.037,.146,0,B);r.box(W,o,.058,-.517,2.082,.102,1.066),r.box(U,o,.118,.015,2.091,.042,.087),n.box(Yi,o,3.013,-.411,2.055,.132,1.272),a.box(vi,o,2.94,-.4,.338,.024,.492),t(e,[1495,554,545,445],o,1.955,-.993,1.032,.844)}function Ki(e){let{timber:t,metal:n,glass:r,light:i,shade:a}=e,o=-1.048;for(let e=-3;e<=3;e++){let a=o+e*.812,s=.63-e*e*.065,c=.16*e,l=.815/Math.cos(c),u=new je(l,2.533,.025).rotateY(c);r.shape(u,Xi,a,1.853,s),t.shape(new je(l,.527,.325).rotateY(c),yi,a,.274,s-.124);for(let e of[.122,.523,.65,2.718,3.062])n.shape(new je(l,.047,.093).rotateY(c),U,a,e,s+.044);for(let e of[-1,1])n.box(Yi,a+e*.407,1.86,s-e*Math.sin(c)*l*.5,.066,2.55,.088);n.box(H,a,3.145,s-.265,.839,.142,1.089),n.box(W,a,3.254,s+.103,.829,.08,.191),i.box(0xffbd7e,a,3.062,s+.205,.78,.031,.08)}for(let e of[-4.02,1.784])t.box(Yi,e,1.68,-.08,.264,3.36,.332);t.box(W,-1.033,.28,-.881,5.619,.56,1.821);for(let e of[.617,1.238])t.box(Yi,-1.04,e,-.447,5.606,.074,1.084),n.box(U,-1.04,e,.091,5.61,.033,.05),i.box(bi,-1.04,e-.051,-.203,5.59,.018,.11);for(let t=0;t<12;t++){let r=o+(t-5.5)*.451,i=.092+t*3%5*.023;Hi(e,t,r,.657+i,-.331,i),t%4==1?(n.shape(new M(.064,.164,.319,14),ia[(t+3)%6],r,1.435,-.279),n.tube(U,r,1.632,-.279,.063,.086)):Hi(e,t+2,r,1.276+i,-.274,i*.96)}for(let t=0;t<7;t++){let n=o+(t-3)*.744,r=[.188,.251,.149,.294,.208,.17,.252][t];Hi(e,t+2,n,2.177+.214*Math.sin(t*3.53+1),-.216,r,!0)}for(let e of[-1,0,1])a(-.96+1.48*e,2.44,-.63,.229,H,bi)}function qi({timber:e,metal:t,light:n,shade:r}){e.box(Yi,0,1.997,-5.05,8.43,4.02,.124);for(let t=-6;t<=6;t++)e.box(yi,t*.647,1.975,-4.92,.609,3.891,.096);for(let n of[-1,0,1]){let i=n*2.627;e.box(V,i,.49,-3.776,2.311,.97,1.343),e.box(_i,i,1.024,-3.727,2.496,.103,1.491),n!==1&&r(i,2.6,-3.771,.282);for(let r of[1.707,2.452,3.171]){e.box(_i,i,r,-4.572,2.408,.071,.545);for(let e=-2;e<=2;e++){let a=ia[(e+n+Math.floor(r*3))%6],o=.266+.125*Math.sin(e*14.8+r*18+n);t.shape(ta,a,i+e*.414,r+.037,-4.49,.125,1.64*o,.125)}}}t.box(W,2.768,1.435,-3.171,.056,.806,.056,-.411),t.box(U,2.498,1.977,-3.171,.887,.061,.059,-.423),t.shape(new M(.081,.22,.24,16),yi,2.065,2.068,-3.154,1,1,1,-.32),n.dot(vi,2.029,1.96,-3.149,.142,.054,.105);for(let e=-3;e<=3;e++)t.box(e%2?H:Xi,1.71+e*.071,1.341,-3.356,.025,.514,.023,-e*.13)}function Ji(e,t){Ui(e),Wi(e),Ki(e),Gi(e,t),qi(e);let{timber:n,metal:r}=e;n.box(Yi,0,3.723,.111,8.27,.928,.431);for(let e of[3.315,4.151])r.box(U,0,e,.347,8.239,.046,.09);t(e,[0,256,2048,256],0,3.718,.353,6.84,.834)}var Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,aa=e((()=>{N(),Di(),Yi=1787721,Xi=9952180,Zi=new me(1,16,11),Qi=new me(1,10,7),$i=new me(1,8,5),ea=new me(1,13,8),ta=new He([[0,0],[.69,0],[.86,.12],[1,.36],[.92,.61],[.43,.83],[.4,.93],[.51,.985],[.35,.985],[.28,.9]].map(([e,t])=>new Be(e,t)),10),na=new Ee(1,.037,4,24),ra=new Ee(1,.099,4,14).rotateX(B),ia=[3198134,0xd68834,4426685,8709563,0xce5d32,7245212]}));function oa(e){let t=new F;t.shape(pa,vi,0,0,0),t.shape(ma,2187906,0,.102,0),t.shape(ma,2187906,0,.089,0,.952,1,.952);let n=t.mesh(new pe);n.material instanceof Fe&&n.material.emissive.setHex(7357739);let r=new we(n.geometry,n.material,8);r.name=`Crab House · chowder bowls`,e.add(r);let i=new Me;for(let e=0;e<7;e++){let t=e<3?-.242:.242;r.setMatrixAt(e,i.makeTranslation(t,fa+(e<3?e:e-3)*da,.487))}return r.boundingSphere=new Te(new P(0,1.32,.487),.6),r.instanceMatrix.setUsage(ue),(e,t)=>{r.setMatrixAt(7,i.makeTranslation(e,t,.487)),r.instanceMatrix.needsUpdate=!0}}function sa(e){let t=new Fe({vertexColors:!0,color:4214868,shininess:12}),n=new we(gt(),t,4);n.instanceMatrix.setUsage(ue),n.name=`Counter sleeves`,n.boundingSphere=new Te(new P(0,1.25,.25),1),e.add(n);let r=new F,i=3555905;r.dot(i,0,0,0,.03,.048,.074);for(let e=0;e<4;e++)r.dot(i,-.021,.034-e*.022,.054,.017,.012,.052);r.dot(i,-.024,.04,-.018,.024,.019,.042),r.tube(hi,.012,-.008,-.073,.05,.045,0,Math.PI/2);let a=r.mesh(e),o=a.clone();a.name=`Crab House · right glove`,o.name=`Crab House · left glove`,o.scale.x=-1,e.add(o);let s=new P,c=new P,l=new P,u=new P,d=new P,f=new P,p=new P,m=new P(0,1,0),h=new Le,g=new Me;function _(e,t,r,i){d.copy(t).lerp(r,.5),u.subVectors(t,r),f.set(i,u.length()+.017,i),h.setFromUnitVectors(m,u.normalize()),n.setMatrixAt(e,g.compose(d,h,f))}return(e,t,r,i)=>{for(let n of[-1,1]){let d=n>0?a:o;d.position.set(t+n*(.142+.038*i),r+.069,.474-.12*i),c.copy(d.position),c.z-=.069,s.set(e+n*.204,1.309,.023),u.subVectors(c,s);let f=Math.sqrt(Math.max(0,.302**2-.25*u.lengthSq()));u.normalize(),p.set(n*.61,-1,-.35),p.addScaledVector(u,-p.dot(u)).normalize(),l.copy(s).lerp(c,.5).addScaledVector(p,f),_(1+n,s,l,.156),_(2+n,l,c,.123)}n.instanceMatrix.needsUpdate=!0}}function ca({root:e}){let t=new pe;t.position.copy(ua),e.add(t);let n=new Ae,r=new Ae,i=_t(),a;if(i){let e=i.roles.filter(({name:e})=>e===`Guest12`||e===`Oilskin`),o=ft(t,i,e,2,`pier`),s=o.actor(`Guest12`),c=o.actor(`Oilskin`,new ke(6715767));o.mesh.name=`Crab House · night cook`,a=(e,t)=>{o.seconds.value=e,s(n.matrix,t),c(r.matrix,t)}}else{let e=new F;e.dot(0xbc845a,0,1.581,.041,.122,.165,.122),e.dot(3614496,0,1.69,.018,.131,.088,.129),e.dot(4214868,0,1.17,0,.251,.372,.161),e.mesh(t)}let o=new F;o.box(9717293,0,1.074,.167,.377,.441,.026);for(let e of[-1,1])o.box(8930354,e*.118,1.323,.123,.038,.203,.058,e*.12,.58);o.box(0xffc575,.088,1.245,.185,.112,.036,.01);let s=o.mesh(t),c=sa(t),l=oa(t),u=oe(e,E(ae(O)));return(e,t=!1)=>{let i=e%7.2,o=i<3.6?i:7.2-i,d=la(o,.87,2.63),f=1-la(o,.06,.46)+la(o,2.97,3.46),p=la(o,.5,.87)-la(o,2.63,2.95),m=(2*d-1)*.242,h=fa+(3+d)*da+.143*p;l(m,h);let g=m*.38;n.position.set(g,1.583+.009*Math.sin(e*2.27),.058+.027*p),n.rotation.set(.16+.17*p-.165*f,.73*m-.09*f,-.028*Math.sin(e),`YXZ`),n.updateMatrix(),r.position.x=s.position.x=g,r.updateMatrix(),a?.(e,t),c(g,m,h,f),u(e)}}var la,ua,da,fa,pa,ma,ha=e((()=>{N(),Ze(),vt(),dt(),pt(),ce(),T(),Di(),la=Ve.smoothstep,ua=new P(1.205,0,-1.06),da=.046,fa=1.095,pa=new He([new Be(0,0),new Be(.066,0),new Be(.07,.016),new Be(.102,.045),new Be(.131,.105),new Be(.122,.106),new Be(.093,.051),new Be(.061,.022),new Be(0,.022)],24),ma=new Ee(.128,.005,6,26).rotateX(Math.PI/2)}));function ga(e,t){let n=Oi(e,t),r=new rt,i=pi(e,!1),a=pi(e,!0);mi(i,!1),mi(a,!0),Pi(i,n.panel),Ji(a,n.panel);for(let e of[i,a]){e.root.updateMatrix();for(let[t,n,i,a,o]of e.finish()){let s=new P(t,n,i).applyMatrix4(e.root.matrix);r.add(s.x,s.y,s.z,o,a*.49)}}let o=new pe;r.attach(o),e.add(o);let s=n.finish(),c=ca(i),l=i.root.localToWorld(ua.clone().setY(1.58));return{lettering:s,update:c,distant:e=>e.distanceToSquared(l)>100}}var _a=e((()=>{N(),ut(),Di(),ki(),Vi(),aa(),ha()}));function va(e,t){let{wood:n,metal:r,light:i}=e,a=[Ea,Ta,k,w][t-2],[s,c,l,p]=Qr[t];n.box(k,0,.04,-2.61,Si,.08,5.33),n.box(x,0,4,-2.56,Si,.18,5.67),n.box(S,-Si/2+.08,2.08,-2.69,.16,4.1,5.39),e.brick.box(t===5?5324855:8862503,0,2.14,-5.23,Si,4.18,.22);for(let e of[-1,1]){let t=(Si/2-.16)*e;n.box(a,t,3.5,-.06,.28,7,.41),r.box(m,t,.24,.072,.3,.48,.24);for(let e of[.35,2.95,4.31,6.73])r.box(o,t,e,.135,.34,.14,.126),r.shape(d,u,t,e,.206,.031,.025,.031,0,te)}r.shape(d,o,4.11,3.44,.24,.067,6.88,.067);for(let e of[.34,2.62,4.24,6.42])r.shape(d,u,4.11,e,.24,.081,.067,.081);r.box(m,-3.96,3.91,.45,.099,.11,1.5),r.box(u,-3.96,3.62,1.1,.067,.67,.067),n.box(a,0,3.68,-.076,Si-.28,1.19,.37);for(let e of[3.15,4.22])r.box(o,0,e,.16,Si,.062,.22);n.box(x,s,3.68,.151,c+.113,l+.092,.094),r.box(u,s,3.609+l/2,.155,c+.15,.034,.074),n.box(k,p,1.7,.181,.66,.98,.182);for(let e of[-1,1])r.box(u,p,1.7+e*.431,.273,.578,.025,.021);if(t===2||t===4){let e=t===2?-3.44:3.28;for(let t of[3.05,6.71])r.box(m,e,t,.52,.12,.117,1.28);r.box(x,e,4.91,1.05,.244,4.63,1.21),i.box(t===2?Da:f,e,4.91,1.669,.064,4.53,.041)}for(let e=0;e<4;e++){let n=(e-1.5)*2.02;r.box(m,n,8.07,-1.52,.08,.09,3.48,0,.435),(e+t)%3==0&&r.box(a,n+.46,8.055,-1.5,.824,.05,3.31,0,.435)}}function ya(e,t){let{wood:n,metal:r,light:i}=e,a=[7,4,3,5][t-2],s=8.28/a,c=t===5?w:t===2?Ea:S,l=[0xce4178,0xfd933d,0xffcf72,6610383][t-2];n.box(k,0,5.53,-4.94,8.45,2.86,.11);for(let e of[4.4,6.8])n.box(c,0,e,-.06,8.62,.4,.37);r.box(m,0,7,.18,Si,.119,.68),r.box(o,0,6.95,.544,Si,.034,.054);for(let o=0;o<a;o++){let u=(o+.5-a/2)*s,d=t===2?1.34:t===5&&o%2?1.66:2;e.panel(u,5.58,-.03,s,d,c,.102);for(let e of[-1,1])n.box(c,u,5.58+e*(d+2.26)*.25,-.06,s,(2.26-d)*.5,.22);n.box(k,u-s/2,5.58,-1.45,.091,2.28,2.95);let f=(o+t)%5>0;i.box(f?l:2046275,u,5.53,-2.94,s-.02,2.3,.023);for(let e of[4.83,5.68,6.24])n.box(k,u,e,-2.78,s,.058,.17);f&&(i.box(A,u,6.25,-1.38,s*.41,.06,.19),r.box(m,u,6.33,-1.38,s*.43,.12,.217));for(let e of[-1,0,1]){n.box(c,u+e*s*.245,5.58,.061,.043,d,.06);let r=(o+2*t+e*5)%7*.12;n.box(k,u+e*s*.24,5.57+(d-r)/2,-.326,s*.22,r+.06,.029)}let p=t===3?3:1;for(let e=0;e<p;e++)r.box(m,u,5.72+e*.31,.113,s,.054,.059);if(e.window(u,5.58,.152,s-.18,d),t===2)for(let e=0;e<4;e++)i.box((o+e)%3?Da:h,u,4.63+e*.045,.174,s-.15-e*.136,.022,.048);if(t===4)for(let e of[-1,1])n.box(k,u+e*.826,5.55,.178,.14,2.89,.16,e*.74)}}function ba(e){let{wood:t,metal:n,light:r}=e;for(let a of[-1,1]){t.box(Ea,2.55*a,.36,.009,3.16,.66,.26),e.panel(2.55*a,1.87,.05,3.16,2.54,Ea,.111),e.window(2.55*a,1.87,.005,3,2.33),e.door(.47*a,-.49,.91,2.67,Ta,-a),n.box(m,.946*a,1.5,-.19,.113,3.03,.71);let s=2.51*a;e.pendant(s,2.84,-1.35,.23,m,h,3.9);for(let e of[-1,0,1]){let c=s+e*.89,l=[1563883,Da,0xffb329][1+a*e];t.box(m,c,1.12,-1.29,.779,2.12,.77),n.box(x,c,1.58,-.84,.74,.81,.26,0,-.18),r.box(l,c,2.104,-.854,.709,.199,.21),r.box(1452865,c,1.57,-.704,.61,.578,.042,0,-.18);for(let e=0;e<7;e++){let t=e%3*.118;r.box(e%2?A:l,c-.239+e*.08,1.443+t,-.631-t*.178,.059,.052,.04)}n.box(x,c,1.157,-.624,.774,.119,.584),n.box(o,c-.172,1.263,-.565,.035,.136,.035),r.shape(i,Ta,c-.172,1.352,-.565,.059,.063,.059);for(let e=0;e<3;e++)r.shape(d,e?l:A,c+.032+.083*e,1.238,-.536,.033,.05,.033);r.box(l,c,1.06,-.336,.74,.032,.031)}for(let e=0;e<6;e++)r.box(e%3?Da:h,a*4.01,1.054+e*.28,.181,.09,.154,.061)}for(let e=0;e<24;e++)r.box(e%3?Da:A,3.9-e*.34,2.951,.28,.18,.077,.092)}function xa(e){let{metal:t,wood:n,light:r}=e;e.ceramic.box(0xd09f70,0,1.73,-4.98,8.45,3.67,.182),e.door(-2.6,-.14,1.02,2.66,Ta);for(let e of[-3.686,3.723,-1.849])n.box(Ta,e,1.58,0,.54,3.17,.26);let a=.847;n.box(Ta,a,.57,.063,4.88,1.12,.29);for(let e=0;e<24;e++)n.box(e%4?Ta:0xac3922,-1.4729999999999999+e*.202,.56,.231,.178,.915,.079);t.box(D,a,1.121,-.13,5.08,.117,1.15),t.box(o,a,1.082,.447,5.1,.081,.064),n.box(Ta,a,2.872,.618,5.12,.132,1.46,0,.198);for(let e=0;e<10;e++)n.box(0xe2b67a,-1.448+e*.51,2.95,.618,.213,.025,1.45,0,.198);for(let e of[-1,1])t.box(m,a+e*2.421,2.29,.562,.056,1.59,.058,0,.78);t.box(m,0,2.92,-4.35,6.94,.589,1.103);for(let e=0;e<20;e++)t.box(D,-3.22+.335*e,2.9,-3.782,.163,.453,.053,.24);for(let a of[-.754,.836,2.397]){e.pendant(a,2.263,-.314,.31,o,f,3.81),t.box(D,a,.651,-4.227,1.53,1.22,1.25),t.shape(d,o,a,1.46,-4.289,.424,.406,.424),t.shape(d,D,a,1.676,-4.289,.46,.044,.46),r.box(A,a,2.485,-4.161,1.23,.101,.17),t.box(D,a,1.216,-.323,1.15,.068,.662);for(let e of[-1,0,1]){let t=a+e*.335;n.shape(b,A,t,1.327,-.29,.19,.17,.233);for(let e=0;e<3;e++)n.shape(i,e%2?0xd68230:0xfdb142,t-.084+e*.09,1.44,-.28,.049,.161,.042,e*.13-.25)}}for(let e of[1.24,1.78])t.box(o,.85,e,.139,4.81,.038,.035);e.window(.85,1.505,.129,4.809,.53);for(let e of[-1.55,1.63,3.25])t.box(o,e,1.49,.132,.033,.58,.036)}function Sa(e){let{wood:t,metal:n,light:r}=e;for(let i of[-1,1]){t.box(k,i*3.35,1.5,-.04,1.74,3.16,.24);for(let e=0;e<9;e++)t.box(e%2?S:k,i*(2.62+e*.18),1.51,.126,.161,3.01,.062);t.box(g,3.34*i,1.502,.191,.131,3.19,.092,.471*i);for(let e of[.26,2.83])n.box(o,3.36*i,e,.244,1.63,.13,.064);n.shape(ne,u,3.42*i,2.39,.25,.278,.278,.278);for(let r=0;r<4;r++){let a=-.14-r*1.35;t.box(k,i*2.45,1.51,a,.28,3.05,.29),t.box(S,i*2.02,2.54,a,.122,1.35,.24,i*-.82),n.box(u,i*2.45,.28,a,.31,.48,.31),i>0&&(t.box(S,0,2.991,a,5.47,.287,.38),e.pendant(0,2.424,a-.38,.243,o,A,2.99))}t.box(k,1.21*i,1.43,-4.78,2.37,2.83,.13),r.box(0xffb951,1.21*i,1.643,-4.705,2.22,2.24,.046);for(let e=0;e<6;e++)t.box(m,i*(.12+.427*e),1.53,-4.657,.064,2.86,.056);for(let e of[.64,1.18,1.77,2.37])t.box(k,i*1.21,e,-4.615,2.39,.072,.049)}for(let e=0;e<21;e++)n.box(m,-2.25+e*.225,1.38,-.18,.036,2.72,.036);for(let e of[.32,.41,1.2,1.68,2.5,2.6])n.box(u,0,e,-.15,4.75,.051,.081);t.box(k,0,.165,-.13,4.68,.33,.36)}function Ca(e){let{metal:t,wood:n,light:r}=e;e.door(-2.49,-.24,1.307,2.73,w);for(let e of[-3.67,-1.73,3.88])n.box(w,e,1.56,.012,.52,3.1,.19);n.box(k,1,.51,-.025,5.16,.937,.23),n.box(g,1,.999,.123,5.11,.108,.476),t.box(u,1,1.037,.37,5.11,.036,.041);for(let r=0;r<3;r++){let i=-.623+r*1.653;e.window(i,1.9,.022,1.61,1.79),e.panel(i,1.96,.063,1.67,1.945,w,.096),e.pendant(i,2.361,-.73,.22,w,h,3.84),n.box(k,i,.559,-.965,1.62,1.029,1.15),t.box(u,i,1.1,-.903,1.62,.076,1.35)}t.box(o,.02,1.52,-.918,1.382,.736,.54),t.box(D,.02,1.413,-.653,1.218,.361,.088);for(let e of[-.437,0,.437])t.shape(d,u,e,1.6,-.501,.094,.071,.094),t.box(x,e+.106,1.59,-.436,.245,.052,.061),n.shape(d,A,e,1.261,-.484,.086,.18,.086),t.shape(d,A,e,1.78,-.637,.084,.053,.084,0,te),t.box(x,e,1.806,-.602,.012,.062,.012,-.5);for(let e of[2,2.67,3.24])t.shape(d,w,e,1.36,-.618,.162,.448,.162),t.shape(b,S,e,1.78,-.618,.21,.52,.21,0,Math.PI),t.shape(d,u,e,2.04,-.618,.219,.04,.219),r.box(h,e,1.438,-.447,.112,.029,.042);for(let e of[1.06,1.57,2.08]){n.box(g,.57,e,-4.619,6.4,.077,.71),r.box(f,.57,e-.06,-4.28,6.21,.03,.057);for(let r=0;r<13;r++){let i=r*.47-2.3;n.box([w,S,A][r%3],i,e+.233,-4.558,.32,.387,.251),t.box(o,i,e+.288,-4.42,.134,.125,.047)}}}function wa(e){let t=C(e,`Pier 57`);[ba,xa,Sa,Ca].forEach((e,n)=>{let r=n+2;t.bay(-6.42,0,-12+(r+.5)*Si,te,[.65,.03,.19,.54][n],t=>{va(t,r),ya(t,r),e(t)})}),t.finish()}var Ta,Ea,Da,Oa=e((()=>{ti(),se(),Di(),Ta=9905444,Ea=1322827,Da=0xef426b}));function ka(e){e.specular.setHex(6378580);let t=tt();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.patina={value:t},e.vertexShader=`varying vec3 point;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      point=position;
    `),e.fragmentShader=`uniform sampler2D patina; varying vec3 point;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 grain=point.xz+point.y*vec2(.61,.75);
        float wear=texture2D(patina,grain*.093).r*.64+texture2D(patina,grain*.48).r*.36;
        diffuseColor.rgb*=.61+.71*wear;
        if (point.x>6.4 || point.z< -20.) {
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.073,.022),smoothstep(.58,.78,wear));
        }
      `).replace(`#include <opaque_fragment>`,`
        float warm=1.-smoothstep(-8.1,-6.25,point.x);
        float inside=warm*(1.-smoothstep(3.8,4.5,point.y));
        float bay=mod(point.z+12.,53./6.)-53./12.;
        float lamp=1.-smoothstep(.23,2.1,length(vec2(abs(bay)-4.,point.y-3.18)));
        lamp*=1.-smoothstep(.1,1.65,abs(point.x+6.35));
        vec3 fill=mix(vec3(1.8,.72,.24),vec3(.17,1.07,1.17),1.-step(4.41,abs(point.z-1.25)));
        outgoingLight+=diffuseColor.rgb*(inside*fill+lamp*vec3(1.2,.56,.2));
        outgoingLight+=vec3(.04,.09,.11)*pow(1.-max(0.,dot(normal,normalize(vViewPosition))),4.);
        #include <opaque_fragment>
      `)}}function Aa(e,t,n=!1,r=!1){let i=new F,a=new F,o=oi(!1),s=i.box.bind(i),c=a.box.bind(a),l=new M(1,1,1,8,1,!0),u=new me(1,7,4),d=new M(.31,1,1,12),f=new M(1,1,1,12),p=new Ee(.311,.074,6,24).rotateY(Math.PI/2);function m(e,t,n,r=1){i.shape(d,G,e,t+.14*r,n,.34*r,.24*r,.34*r),i.shape(f,Fa,e,t+.022,n,.35*r,.039,.35*r),a.shape(f,La,e,t,n,.31*r,.041,.31*r),a.shape(u,Ia,e,t-.036,n,.15*r,.139*r,.15*r),o.halo(e,t-.126,n,3.46*r,0xff923c,1.26)}s(G,-11.89,3.56,14.5,.22,7.12,53),s(ja,-9.25,4.19,14.5,5.5,.18,53),s(ja,-9.25,7.03,14.5,5.5,.15,53);for(let e of[-1,1]){let t=-9.25+e*1.55;s(3295577,t,7.8,14.5,3.67,.17,53.74,-e*.435);for(let n=0;n<=24;n++)s(Ma,t,7.92,-12.2+n*2.22,3.7,.056,.064,-e*.435);let n=e<0?-12:41;s(4469035,-9.25,3.55,n,5.5,7.1,.16);for(let t=0;t<6;t++){let r=-11.48+t*.89,i=1.3-Math.abs(r+9.25)*.457;s(Na,r,7.05+i*.5,n,.91,i,.18),s(G,r,3.52,n+e*.09,.075,7,.12);for(let i of[2.2,5.85])c(t%3?0xffaf61:0xc46532,r,i,n+e*.099,.8,1.75,.044),s(G,r,i+.2,n+e*.13,.84,.046,.071)}s(G,-9.25,4.46,n+e*.1,5.38,1.01,.11),s(Na,-9.25,7.03,n+e*.13,5.7,.25,.26)}s(G,-9.25,8.83,14.5,1.65,1.18,53),s(Ma,-9.25,9.41,14.5,2.08,.16,53.62);for(let e=0;e<24;e++)c(e%4?0xd57b44:8736063,-8.417,8.86,-10.9+e*2.2,.04,.62,2.02);for(let e of Ft){i.shape(f,Ma,-10.97,8.45,e,.29,2.5,.29),i.shape(d,G,-10.97,9.91,e,.48,.31,.48),s(G,-7.69,8.18,e,1.19,1.24,1.99);for(let t=0;t<5;t++)s(Ma,-7.07,8.28+.1*t,e,.065,.057,1.84)}for(let e=0;e<6;e++){let t=-12+(e+.5)*za;m(-5.32,3.19,t+3.96),e>=2&&o.shop(e,t),(e===2||e===4)&&o.blade(e,t+(e===2?3.44:-3.28))}for(let{x:e,z:t,cool:n}of Mt){s(G,e,.012,t,.45,.026,.89),s(ja,e,.026,t,.38,.01,.81),c(n?Ra:La,e,.033,t,.053,.005,.76);for(let n=-5;n<=5;n++)s(Ma,e,.041,t+n*.075,.39,.024,.032)}let h=new Ee(.186,.027,5,18).rotateX(Math.PI/2);function g(e,t){s(ja,e,.064,t,.49,.128,.56),s(Na,e,.128,t,.458,.042,.53);for(let n of[-.17,.17])for(let r of[-.21,.21])s(Ma,e+n,.158,t+r,.05,.037,.053);i.shape(f,Na,e,.391,t,.177,.516,.177),i.shape(f,G,e,.638,t,.236,.145,.236),i.shape(d,Na,e,.732,t,.224,.073,.224),i.shape(f,Fa,e,.757,t,.102,.038,.102)}function _(e,t,n,a,o=!1){let l=(t-e)/a,u=t-e;function d(r,i,a,c){let l=(t+e)/2;s(c,o?n:l,r,o?l:n,o?a:u,i,o?u:a)}d(.121,.15,.129,G),d(.187,.043,.147,Ma),d(.986,.061,.077,G),d(1.026,.032,.082,Fa);for(let t=0;t<=a;t++){let u=e+l*t,d=o?n:u,f=o?u:n;if(!o&&(f===-20.8&&Math.abs(d)>=6.5||f===37.13&&Math.abs(d)<4)||r&&!o&&(f===-18.1&&(t===0||t===a)||f===-12.48&&t===0)||((t%2==0||t===a)&&g(d,f),s(ja,d,.51,f,.083,1.021,.086),c(La,d,.902,f,.093,.045,.094)),t===a)break;let p=[0,.25,.5,.75,1].map(e=>new P(d+(o?0:l*e),.595-.545*e*(1-e),f+(o?l*e:0)));i.shape(new Oe(new ze(p),8,.031,5),0xa38359,0,0,0)}}if(r?(_(-20.8,4.1667,6.84,7,!0),_(7.7333,43.4,6.84,10,!0)):_(-20.8,43.4,6.84,18,!0),r){_(-20.8,-18.1,-6.52,1,!0),_(-18.24,-6.52,-18.1,5),_(-18.1,-12.48,-18.24,2,!0),_(-18.24,-11.85,-12.48,3),s(G,-15.25,-.31,-15.3,6.5,.61,6.2);for(let e of[-17.75,-13.15])for(let t of[-17.5,-13.05]){i.shape(f,Pa,e,-2.68,t,.27,4.38,.27);for(let n of[-.9,-2.33])i.shape(f,Na,e,n,t,.29,.15,.29)}for(let e of[-17.9,-12.7])c(La,-15.25,-.25,e,6.58,.064,.07),c(La,-15.33,.013,e,5.45,.022,.052)}else _(-20.8,-12.14,-6.52,3,!0);_(-6.52,-2.15,-20.8,2),_(2.15,6.84,-20.8,2),_(-6.45,-3.5,37.13,1),_(3.5,6.84,37.13,1);for(let e of[-1,1])_(37.13,43.72,e*3.5,2,!0);for(let e of[-14,0,14.35,28.6]){for(let t=0;t<4;t++)i.shape(h,0xa78860,6.655,.04+t*.049,e+.87+t*.02);s(Na,6.84,1.127,e,.13,.284,.141),a.shape(f,Ia,6.84,1.326,e,.086,.219,.086),i.shape(d,G,6.84,1.473,e,.147,.095,.147),o.halo(6.71,1.331,e,1.61,0xffb14a,.94),i.shape(p,0xda4525,6.639,.61,e-1.52);for(let t=0;t<4;t++){let n=t*Math.PI*.5;s(0xfcebc9,6.639,.61+.31*Math.cos(n),e-1.52+.31*Math.sin(n),.158,.154,.068,0,n)}s(Ma,6.714,.949,e-1.52,.297,.09,.076)}for(let e of[-1,1]){let t=.15+e*4.48;s(G,t,2.39,37.05,.36,4.78,.42),s(Na,t,.52,37.05,.55,1.04,.56);for(let e of[.22,1.04,3.44,4.82])s(Fa,t,e,37.05,.59,.071,.56);s(Ma,t-e*.84,3.05,37.05,2.12,.18,.14,e*.62),s(G,t,3.57,36.64,.1,.13,.94),s(Fa,t,3.4,36.24,.061,.38,.062),m(t,3.03,36.24)}s(ja,.15,4.11,37.01,8.81,1.23,.49),s(Ma,.15,4.79,37.01,9.65,.13,.86);for(let e=0;e<31;e++)c(Ia,-4.05+e*.28,3.553,36.74,.092,.095,.068);ka(i.mesh(e).material),a.mesh(e,!0);let v=o.finish(e),y=ga(e,t);wa(e);function b(e){v(e),y&&(y.lettering.visible=e)}let x=new F;x.shape(u,8410179,0,1.57,0,.134,.179,.134),x.shape(f,G,0,1.706,0,.147,.103,.147),x.shape(u,2700612,0,1.147,0,.213,.38,.247);for(let e of[-1,1])x.shape(l,ja,0,.48,e*.11,.089,.93,.089),x.shape(u,5848626,.171,1.26,e*.223,.242,.087,.074,-.43);let ee=x.mesh(e);e.remove(ee);let S=new we(ee.geometry,ee.material,2),C=new Ae;e.add(S);function te(e,t){y&&y.update(e,y.distant(t));for(let t=1;t<3;t++){let n=e*(.44+.08*t)+t*2.41,r=1.81*Math.sin(n);C.position.set(-9.785,.017*Math.sin(r*9),-12+(.5+t*2)*za+r),C.rotation.y=-1.02*Math.cos(n),C.updateMatrix(),S.setMatrixAt(t-1,C.matrix)}S.instanceMatrix.needsUpdate=!0}return te(0,new P),{update:te,showSigns:b}}var ja,G,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba=e((()=>{N(),Ze(),nt(),ui(),_a(),Oa(),kt(),ja=1384748,G=2832707,Ma=6453127,Na=9851182,Pa=0xa26239,Fa=0xd29654,Ia=0xffe5a2,La=0xff9e3a,Ra=6355711,za=53/6}));function Va(e){let t=e.createBuffer(2,Ga*5,Ga);for(let e=0;e<2;e++){let n=t.getChannelData(e),r=0;for(let e=0;e<n.length;e++){let t=Ka();r+=.045*(t-r),n[e]=.19*t+1.4*r}for(let e=0;e<520;e++){let e=Math.floor(Math.random()*n.length),t=.51*Math.random()**4;for(let r=0;r<410;r++)n[(e+r)%n.length]+=Ka()*t*(1-r/410)**3}}return t}function Ha(e){let t=e.createBuffer(1,Ga*13,Ga),n=t.getChannelData(0),r=0,i=0;for(let e=0;e<n.length;e++){let t=Ka();r+=.036*(t-r),i+=.26*(t-i),n[e]=.68*r+.09*i}for(let e of[.2,2.5,5.6,7.1,10.5]){let t=.65+Math.random()*.55,a=Ga*(1.7+Math.random()*1.6),o=Math.round(e*Ga);for(let e=0;e<a;e++){let s=e/a,c=Math.min(1,s*7)*(1-s)**2*t,l=Ka();r+=.05*(l-r),i+=.39*(l-i),n[(o+e)%n.length]+=c*(r*1.7+i*.48)}}return t}function Ua(e,t=e.destination){let n=e.createGain();n.gain.value=0,n.connect(t);let r=[];function i(t,n,i,a){let o=e.createGain();o.gain.value=0;let s=e.createBufferSource();return s.buffer=t,s.loop=!0,s.playbackRate.value=n,s.connect(o).connect(a),s.start(0,i),r.push(s),o.gain}function a(){let t=e.createStereoPanner();return t.connect(n),t}let o=Ha(e),s=[-12,7].map((e,t)=>{let n=a();return{x:e,pan:n.pan,volume:i(o,t?1.07:.93,t*5.3,n)}}),c=e.createBiquadFilter();c.type=`lowpass`,c.connect(n);let l=i(Va(e),1,0,c),u=e.createBiquadFilter();u.type=`bandpass`,u.frequency.value=410,u.Q.value=.72,u.connect(n);let d=i(o,1.38,1.8,u),f=e.createOscillator();f.type=`triangle`,f.frequency.value=87;let p=e.createGain();p.gain.value=0,f.connect(p).connect(n),f.start();let m=new AbortController,h=[[-6.2,5.8,25],[1.67,3.1,-20.73]].map(([t,n,r])=>{let i=e.createGain();i.gain.value=0;let o=e.createBiquadFilter();o.type=`lowpass`;let s=a();return i.connect(o).connect(s),{x:t,y:n,z:r,gain:i,tone:o,pan:s}}),g=-1/0,_=qt(e,h.map(e=>e.gain),m.signal,()=>g),v=a(),y=e.createGain();y.connect(v);let b=new Set;function x(t,n,r,i,a,o=!1){let s=e.createOscillator(),c=e.createGain();return s.connect(c).connect(t),s.frequency.value=n,c.gain.setValueAtTime(0,r),o?c.gain.linearRampToValueAtTime(i,r+.007):(s.type=`triangle`,s.frequency.setValueAtTime(n*.974,r),s.frequency.linearRampToValueAtTime(n,r+.19),c.gain.linearRampToValueAtTime(i,r+.27),c.gain.linearRampToValueAtTime(i*.85,r+a*.62)),c.gain.exponentialRampToValueAtTime(1e-5,r+a),b.add(s),s.onended=()=>b.delete(s),s.start(r),s.stop(r+a),s}function ee(t){t>_.next-4&&t<_.next+7&&(t=_.next+7),g=t,x(y,110,t,.062,2.9);let n=x(y,164.6,t+.076,.042,3.1);n.onended=()=>{b.delete(n)&&ee(e.currentTime+49+Math.random()*17)}}function S(){for(let e of b)e.stop();b.clear(),g=-1/0}let C,te=NaN,w=NaN,ne=NaN,T=NaN,E,D=0;function re(r){let i=e.currentTime;if(!r)E&&(E.dispose(),E=void 0,n.gain.setTargetAtTime(.83,i,.32));else if(!E||!r.still&&Math.abs(i-D-r.seconds)>.4){E?.dispose(),n.gain.setTargetAtTime(.15,i,.38);let a=r.still?0:r.seconds;E=Zt(e,t,a),D=i-a}}function ie(){re(),S(),_.reset(),ee(e.currentTime+11),C=void 0}function ae(t,r,i,a){re(a);let{x:o,y:u,z:m}=t.position,g=t.rotation.y,_=e.currentTime,b=(e,t)=>(e*Math.cos(g)-t*Math.sin(g))/Math.max(1,Math.hypot(e,t)),ee=(i===void 0?55:Lt(i))-o,S=-100-m;if(v.pan.setTargetAtTime(.64*b(ee,S),_,.1),y.gain.setTargetAtTime((r?.74:1)/(1+(Math.hypot(ee,S)/230)**2),_,.22),C===r&&o===te&&u===w&&m===ne&&g===T)return;te=o,w=u,ne=m,T=g,C===!1&&r&&(x(n,698,_,.054,1.28,!0),x(n,1412,_,.023,.73,!0),x(n,1894,_,.01,.42,!0)),C=r;let E=Math.max(0,Math.min(1,(u-1.62)/49));for(let e of s){let t=Math.hypot(e.x-o,Math.min(0,m+21),u+2.2);e.pan.setTargetAtTime(.77*b(e.x-o,Math.max(0,-21-m)),_,.085),e.volume.setTargetAtTime((r?.36:.82)/(1+t/12),_,.25)}for(let e of h){let t=e.x-o,n=e.z-m,i=Math.hypot(t,e.y-u,n),a=1/(1+(i/53)**2),s=(t*Math.cos(g)-n*Math.sin(g))/Math.max(1,i);e.pan.pan.setTargetAtTime(.77*s,_,.085),e.gain.gain.setTargetAtTime((r?.31:.38)*a,_,.17),e.tone.frequency.setTargetAtTime((r?4300:8e3)*(.58+.42*a),_,.17)}c.frequency.setTargetAtTime(r?1650:7300,_,.2),l.setTargetAtTime(r?.17:.29,_,.18),d.setTargetAtTime(r?.32+.57*E:0,_,.54),p.gain.setTargetAtTime(r?.021:0,_,.36),f.frequency.setTargetAtTime(87+15*E,_,.45)}ie(),n.gain.setTargetAtTime(.83,e.currentTime,.055);function oe(){if(!m.signal.aborted){E?.dispose(),n.disconnect(),m.abort(),_.reset(),S(),f.stop();for(let e of r)e.stop()}}return{update:ae,reset:ie,dispose:oe}}function Wa(){return lt(Ua)}var Ga,Ka,qa=e((()=>{Kt(),Et(),ct(),nn(),Ga=24e3,Ka=()=>Math.random()-.5}));function Ja(){let e=document.createElement(`canvas`);e.width=896,e.height=448;let t=e.getContext(`2d`),n=t.createRadialGradient(444,257,74,448,221,497);n.addColorStop(0,`#205059`),n.addColorStop(1,`#081e2b`),t.fillStyle=n,t.fillRect(0,0,896,448),t.strokeStyle=`#efbc6f`,t.lineWidth=4,t.strokeRect(19,19,858,410),t.fillStyle=`#ffdca0`,t.textAlign=`center`,t.font=`bold 38px monospace`,t.fillText(`P I E R   5 7    /    E L L I O T T   B A Y`,448,95,742),t.fillStyle=`#fff0c3`,t.font=`bold 123px Georgia,serif`,t.fillText(`Night Watch`,448,242,788),t.strokeStyle=`#95ffeb`,t.lineWidth=8,t.beginPath();for(let e=-36;e<=36;e++){let n=4+Math.exp(-e*e*.0055)*(16+38*Math.sin(32*e+.7)**2);t.moveTo(448+10.5*e,336-n),t.lineTo(448+10.5*e,336+n)}t.stroke();for(let e of[42,854])for(let n of[42,406])t.fillStyle=`#bf8b48`,t.beginPath(),t.arc(e,n,8,0,Math.PI*2),t.fill(),t.fillStyle=`#332d24`,t.fillRect(e-6,n-1,12,2);let r=new Pe(e);return r.colorSpace=_e,r.anisotropy=4,new Re(new fe(1.52,.76),new Ge({map:r}))}function Ya(e){let t=new pe;t.position.set(6.84,0,en.entry),e.add(t);let n=new F,r=new F,i=new pe;i.position.set(-.02,2.105,1.56),i.rotation.y=-.94,t.add(i);let a=new F;a.soft(Xa,0,0,0,1.678,.919,.159),a.box(Za,0,0,.068,1.57,.81,.048),a.box(Qa,0,.44,0,1.74,.03,.29),a.box(Za,0,-.46,0,1.675,.063,.157),a.mesh(i);let o=Ja();o.position.z=.094,i.add(o),n.tube(Xa,0,1.28,1.555,.082,1.69);for(let e of[1.14,1.5,1.606])n.tube(Za,0,e,1.555,.106,.052);let s=[-1,1].map(e=>{let i=.922*e;n.box(Qa,.01,.051,i,.31,.102,.32),n.box(Xa,0,.59,i,.209,1.18,.207);for(let e of[.2,.831,1.1,1.31])n.box(Za,0,e,i,.235,.05,.247);for(let t of[.432,.768,1.04])n.tube(t===1.04?Za:Qa,0,t,e*1.377,.031,.89,0,Math.PI/2);for(let e of[-.082,.082])for(let t of[-.072,.072])n.tube(Xa,t,1.2,i+e,.009,.201);r.tube(e===1?$a:eo,0,1.204,i,.076,.16),r.box($a,-.106,.53,i,.011,.425,.017);let a=new F;for(let t of[.35,.69,1.01])a.box(t===1.01?Za:Qa,0,t,e*.438,.061,.054,.875);for(let t of[.045,.3,.57,.82])a.box(Xa,0,.669,t*e,.044,.66,.035);return a.mesh(t)});n.mesh(t),r.mesh(t,!0);let c=new pe,l=new F,u=new F;l.box(Xa,1.13,-.067,0,2.25,.13,1.53);for(let e=0;e<21;e++)l.box(e%2?6707526:7628886,.053+e*.106,-.01,0,.098,.043,1.45);for(let e of[-1,1]){for(let t of[.1,1.037,2.06])l.tube(Qa,t,.447,.779*e,.028,.917);for(let t of[.534,.925])l.tube(Za,1.083,t,.779*e,.028,1.998,Math.PI/2);l.box(Qa,1.11,.019,.767*e,2.21,.087,.09),u.box($a,1.11,.063,.753*e,2.176,.008,.026),u.box(eo,1.09,.907,.762*e,1.969,.01,.013)}return l.mesh(c),u.mesh(c,!0),c.rotation.z=-.16,t.add(c),e=>{let t=rn(e);c.scale.x=1-.999*t,c.visible=t<1;let n=Math.min(e,84-e),r=Jt(n,0,.86)*(1-Jt(n,3.08,3.88));s[0].position.z=-r*.832,s[1].position.z=r*.832}}var Xa,Za,Qa,$a,eo,to=e((()=>{N(),Ze(),tn(),Xa=2766906,Za=0x9b7543,Qa=5596265,$a=0xffce7b,eo=8911849})),no,ro=e((()=>{no=`attribute float part;
uniform vec2 beat;
varying vec4 skin;
varying vec3 surface;
varying vec3 outward;
varying vec3 restNormal;

mat2 turn(float s) {
  float c = sqrt(1. - s * s);
  return mat2(c, s, -s, c);
}

// Derivative of the travelling vertical wave with respect to rest length.
// The peduncle peaks at phase pi/2. The last few inches of foil trail it.
float slope(float t) {
  return (1.06 / 3.08) * t * (2. * beat.x + .8 * (2. - 3. * t) * beat.y);
}

float shortening(float t) {
  float s = slope(t);
  return 1. - sqrt(1. - s * s);
}

void main() {
  skin = vec4(position, part);
  restNormal = normal;
  vec3 p = position;
  vec3 n = normal;
  if (part == 3.) {
    vec2 shoulder = vec2(sign(p.x) * .558, -.408);
    float reach = smoothstep(.55, 1.54, abs(p.x));
    mat2 flex = turn(sign(p.x) * (.093 * beat.y - .056 * beat.x) * reach);
    p.xy = shoulder + flex * (p.xy - shoulder);
    n.xy = flex * n.xy;
  } else if (p.z > .55) {
    float travel = p.z - .55;
    float t = min(1., travel / 3.08);
    float dy = 1.06 * t * t * (beat.x + .8 * (1. - t) * beat.y);
    // Integrate the horizontal component of unit tangent with two Gaussian
    // samples. This keeps the spine length stable at the top of a stroke.
    float dz = 1.54 * t * (shortening(.211325 * t) + shortening(.788675 * t));
    float bend = slope(t);
    float foil = max(travel - 3.08, 0.);
    float trail = foil * (.42 * beat.x + .71 * beat.y);
    float tilt = bend - .5 * trail;
    p.yz += vec2(dy + foil * tilt, -dz - foil * (1. - sqrt(1. - tilt * tilt)));
    mat2 frame = turn(trail - bend);
    p.yz += frame * vec2(position.y, 0.) - vec2(position.y, 0.);
    n.yz = frame * n.yz;
  }
  surface = (modelMatrix * vec4(p, 1.)).xyz;
  outward = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * vec4(surface, 1.);
}
`})),io,ao=e((()=>{io=`varying vec4 skin;
varying vec3 surface;
varying vec3 outward;
varying vec3 restNormal;
uniform float calf;
uniform float bull;

float hash(vec2 p) {
  vec3 k = fract(p.xyx * vec3(.1031, .1030, .0973));
  k += dot(k, k.yzx + 33.33);
  return fract((k.x + k.y) * k.z);
}

float grain(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x),
             mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y) - .5;
}

float ink(float distance, float width) {
  return 1. - smoothstep(-width, width, distance);
}

float spot(vec2 point, vec2 radii, float width) {
  radii = max(radii, vec2(.05));
  return ink((length(point / radii) - 1.) * min(radii.x, radii.y), width);
}

// Pigment is evaluated in rest space. The white lower jaw narrows behind the
// shoulder, then forks into a ventral field and a point high on each flank.
vec3 markings(vec3 p, vec3 black, vec3 ivory, float w, float freckle, out float gloss) {
  float x = abs(p.x);
  float z = p.z;
  float y = p.y / (.955 + .045 * bull + calf * (.13 - .06 * smoothstep(-1.9, -.9, z)));
  float lip = -.162 - .036 * sin((z + 2.7) * 4.3);
  float chin = lip - .031 - .427 * smoothstep(-1.94, -.88, z);
  float chest = -.683 + .48 * smoothstep(.23, 2.23, z) - .39 * smoothstep(1.26, 2.18, z);
  float belly = mix(chin, chest, smoothstep(-1.51, -.72, z));
  float white = ink(y - belly, w);
  float wing = clamp((z - .39) / 1.87, 0., 1.);
  float upper = -.709 + .622 * sqrt(wing * (2. - wing));
  float lower = -.727 + .646 * pow(wing, 1.41);
  float plume = max(max(y - upper, lower - y), max(z - 2.26, .39 - z));
  white = max(white, ink(plume, w));

  // A slightly different trailing point on each eye patch.
  float u = (z + 1.403 - .012 * sign(p.x)) / (.432 + .041 * calf);
  float v = y - .167 - .091 * u + .03 * u * u;
  v += .014 * smoothstep(.066, .13, v) * sin(7.26 * u + bull);
  float eyePatch = spot(vec2(u, v), vec2(1., .15 - .026 * u), w);
  white = max(white, eyePatch);
  vec3 color = mix(black, ivory, white);

  float back = z - 1.016;
  float h = y - .475 - .34 * back - .127 * back * back;
  float saddle = spot(vec2(back, h), vec2(.656, .186 + .081 * back), .023 + w);
  float cleft = h - .077 + .097 * back;
  saddle *= 1. - spot(vec2(back + .49 - .225 * (1. - bull), cleft), vec2(.434, .064), w);
  color = mix(color, ivory * (.23 + .084 * freckle), saddle * (1. - .29 * calf));

  // Narrow tooth rakes and a softer halo at the dark, recessed gape.
  float rake = z - .39 * y - .64 + .1 * y * y;
  float scar = abs(fract(rake * 24.) - .5) / 24.;
  float scratches = spot(vec2(rake, y - .208), vec2(.08, .136), .034);
  color += ivory * .134 * ink(scar - .002, w) * scratches * bull;
  float jaw = ink(abs(y - lip) - .009, w) * (1. - smoothstep(-1.985, -1.798, z));
  float socket = spot(vec2(z + 1.83, y + .092), vec2(.091, .052), w);
  float blow = spot(vec2(x, z + 1.48 - 4.18 * x * x), vec2(.114, .04), w) * step(.68, y);
  gloss = 1. - max(max(jaw, blow), .72 * socket);
  return color * (.18 + .82 * gloss);
}

// A grazing reflection of the blue sky breaks over the shoulder. Slender
// bands of warm wharf windows stretch along the ribs near the horizon.
vec3 reflections(vec3 r, vec3 moon, float facing) {
  float edge = pow(1. - facing, 3.);
  float sky = smoothstep(-.135, .49, r.y);
  vec3 haze = mix(vec3(.009, .067, .076), vec3(.124, .345, .492), sky);
  haze *= .067 + .794 * edge;
  float light = max(0., dot(r, moon));
  vec3 glint = vec3(.45, .82, 1.15) * (.42 * pow(light, 31.) + 1.72 * pow(light, 263.));
  float strip = abs(r.y - .094);
  float windows = smoothstep(.31, .88, sin(32. * r.x + 54. * r.z));
  float amber = exp(-7. * strip) * (.051 + .22 * exp(-46. * strip) * (.31 + windows));
  float docks = smoothstep(-.48, .75, r.x - .39 * r.z) * (.64 + .32 * cos(r.z * 9.));
  vec3 wharf = vec3(1., .472, .183) * amber * docks;
  float wheel = max(0., dot(r, normalize(vec3(-1., .24, -.26))));
  vec3 cyan = vec3(.099, .63, .81) * (.22 * pow(wheel, 23.) + .91 * pow(wheel, 189.));
  // A wet ridge catches both arcs of the Wheel. Its reflection travels
  // across the skin as the back turns out of the water.
  vec3 delta=vec3(0.,27.2,-25.)-surface;
  float range=delta.z/max(.02,r.z);
  float rim=abs(length(r.xy*range-delta.xy)-24.6);
  float arc=exp(-rim*.58)+3.*exp(-rim*2.24);
  cyan+=vec3(.104,.61,1.)*arc*smoothstep(.07,.4,r.z)*smoothstep(-.17,.18,r.y);
  return haze + (wharf + glint + cyan) * (.54 + edge);
}

void main() {
  vec3 p = skin.xyz;
  vec3 n = normalize(outward);
  vec3 view = normalize(cameraPosition - surface);
  vec3 moon = normalize(vec3(-4., 10., 6.));
  vec2 uv = vec2(p.z + .39 * p.x, p.y + .654 * p.x);
  float scale = max(length(dFdx(p)), length(dFdy(p)));
  float w = max(.006, .74 * scale);
  float coarse = grain(uv * 5.);
  float fine = grain(uv * 24.);
  float beads = grain(uv * 126.) * (1. - smoothstep(.007, .025, scale));
  float freckle = coarse + fine * .67 + beads * .5;
  vec3 black = vec3(.0042, .0062, .0097) * (1. + .42 * freckle + .37 * calf);
  vec3 ivory = mix(vec3(.9, .934, .908), vec3(1., .79, .56), calf) * (.959 + .067 * freckle);
  vec3 pigment = black;
  float gloss = 1.;
  if (skin.w < .5) {
    p.y += freckle * .008;
    pigment = markings(p, black, ivory, w, freckle, gloss);
  } else if (skin.w < 1.5) {
    pigment *= .102;
    gloss = 1.64;
  } else if (skin.w > 3.5) {
    float edge = smoothstep(-.992, -.642, restNormal.y);
    float border = smoothstep(.857, 1.197, abs(p.x));
    pigment = mix(ivory * .862, black, max(border, edge));
  }

  // Fine wet folds move with the skin, below the resolution of the loft.
  n = normalize(n + vec3(fine, coarse, -fine) * .035 + vec3(beads, beads, -beads) * .046);
  float facing = clamp(dot(view, n), 0., 1.);
  float key = max(0., dot(n, moon));
  float fill = max(0., n.x - .24 * n.z);
  vec3 diffuse = vec3(.112, .189, .229) + vec3(.29, .493, .615) * key;
  diffuse += vec3(.242, .128, .069) * fill;
  vec3 color = pigment * diffuse;
  color += reflections(reflect(-view, n), moon, facing) * gloss * (.967 + .32 * freckle);
  // Cold light bounces off the disturbed water under the animal.
  color+=vec3(.013,.123,.139)*max(-n.y,0.)*(.63+.37*coarse)*(.3+.7*exp(-abs(surface.y+2.2)));
  gl_FragColor = vec4(color, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`}));function oo(e){let t=e===`bull`,n=e===`calf`,r=[],i=[],a=[];function o(e,t){return e*t>0?2*e*t/(e+t):0}function s(e,t,n,s,c,l=!1){let u=0,d=0;function f(e,t,n){l?a.push(e,n,t):a.push(e,t,n)}let p=t.length-1;for(let a=0;a<=n*p;a++){let l=Math.min(p-1,Math.floor(a/n)),m=a/n-l,h=t[l].map((e,n)=>{let r=t[l+1][n],i=l===0?r-e:o(e-t[l-1][n],r-e),a=l+1===p?r-e:o(r-e,t[l+2][n]-r);return e+(r-e)*m*m*(3-2*m)+m*(1-m)*(i*(1-m)-a*m)}),g=i.length,_=h[3]===0?1:s;for(let t=0;t<_;t++){let n=2*Math.PI*t/s;r.push(...c(h,Math.cos(n),Math.sin(n))),i.push(e)}if(a>0)for(let e=0;e<s;e++){let t=u+e%d,n=u+(e+1)%d,r=g+e%_,i=g+(e+1)%_;t!==n&&f(t,n,r),r!==i&&f(n,i,r)}u=g,d=_}}let c=Ve.smoothstep,l=t?1:n?1.025:.955,u=n?.06:0;s(0,co,2,64,([e,t,n,r],i,a)=>{let o=1-c(e,-1.9,-.9),s=-.162-.036*Math.sin((e+2.7)*4.3),d=Ve.lerp((t+n)/2,s,o),f=.016*Math.exp(-130*a*a)*(1-c(e,-2.03,-1.8))*c(r,0,.25),p=d+Math.abs(a)*((a>0?t:n)-d);return[i*(r*(1-.34*(c(e,1.18,2.7)*(1-c(e,3.28,3.7)))*a*a)*(l+o*u)*(1-.1*o*Math.max(0,-a))-f),p*(l+o*u),e+f*o]});for(let e of[-1,1])s(1,[[-1.884,0,0,0],[-1.86,0,0,.026],[-1.831,0,0,.031],[-1.8,0,0,.023],[-1.778,0,0,0]],2,12,([t,,,n],r,i)=>[e*((.62+.223*(t+1.82))*(l+u)+r*n),-.092*(l+u)+i*n,t],e<0);s(2,t?[[.69,-.25,1.38,.246],[.816,-.135,1.286,.166],[.91,.011,1.129,.124],[1.03,.148,1.052,.114],[1.32,.323,.959,.096],[1.78,.53,.9,.074],[2.035,.624,.889,.057],[2.067,.635,.865,.055],[2.097,.646,.884,.054],[2.34,.733,.88,.036],[2.47,.806,.871,.021],[2.49,.848,.848,0]]:[[.64,-.19,1.4,.226],[.797,-.064,1.286,.155],[.89,.061,1.1,.121],[1.09,.268,.948,.099],[1.34,.517,.883,.078],[1.54,.739,.922,.056],[1.661,.924,1.004,.032],[1.688,.996,.996,0]],3,16,([e,r,i,a],o,s)=>{let u=c(e,.8,t?2.49:1.69),d=(r+i+o*(i-r))*.5,f=.39*Math.max(0,d-.68)**2*(1-c(e,.74,1.23));return[a*s*(1-.43*o)+u*u*(t?-.069:.034),.8*l+(e-.8)*(n?.78:1)-f,d]});let d=[[0,-1.35,-.55,.161],[.203,-1.308,-.479,.131],[.486,-1.198,-.239,.103],[.77,-1.061,.086,.099],[1.02,-.878,.35,.094],[1.23,-.68,.48,.084],[1.442,-.421,.496,.072],[1.6,-.15,.403,.05],[1.658,.069,.278,.029],[1.664,.169,.169,0]],f=t?1:n?.69:.815;for(let e of[-1,1])s(3,d,3,18,([t,n,r,i],a,o)=>{let s=(n+r+a*(r-n))*.5,c=-o*i*(1-.4*a)-.067*t*a*(r-n);return[e*(.456*l+f*(.84*t-.115*t*t+.59*c)),-.352*l+f*(-.406*t-.147*t*t+.806*c),-.95+f*(s+.95)]},e<0);let p=[[0,3.02,4.011,.092],[.067,3.075,4.125,.089],[.126,3.225,4.162,.086],[.208,3.333,4.177,.082],[.414,3.425,4.153,.077],[.674,3.517,4.122,.07],[.894,3.664,4.135,.056],[1.058,3.848,4.188,.045],[1.165,4.042,4.26,.033],[1.214,4.195,4.298,.018],[1.226,4.291,4.291,0]];s(4,[...p.slice(1).reverse().map(([e,t,n,r])=>[-e,t,n,r]),...p],2,24,([e,n,r,i],a,o)=>[e*(t?1:.899),-.088-.074*e**4-i*o*(1-.39*a)-.041*a*(r-n),(n+r+a*(r-n))*.5]);let m=new We;m.setIndex(a),m.setAttribute(`position`,new j(r,3)),m.setAttribute(`part`,new j(i,1)),m.computeVertexNormals();let h=m.getAttribute(`normal`),g=new P,_=new P;return i.forEach((e,t)=>{if(e!==2&&e!==4)return;let n=r[3*t],i=r[3*t+1],a=r[3*t+2],o=0;if(e===2){let e=.862*l-.184*Math.max(0,a-.3)**2-.68*n*n;g.set(1.36*n,1,.368*Math.max(0,a-.3)),o=1-c(i-e,-.014,.084)}else g.set(n,i+.055,.018),o=(1-c(Math.abs(n),.108,.237))*(1-c(a,3.28,3.69));o>0&&(_.fromBufferAttribute(h,t).lerp(g.normalize(),o).normalize(),h.setXYZ(t,_.x,_.y,_.z))}),m.computeBoundingSphere(),m.boundingSphere.radius+=.45,m}function so(e){let t=new pe;t.name=`Orca `+e;let n=new Be,r=new Je({name:`Orca`,vertexShader:no,fragmentShader:io,uniforms:{beat:{value:n},calf:{value:Number(e===`calf`)},bull:{value:Number(e===`bull`)}}}),i=new Re(oo(e),r);return i.scale.setScalar((e===`bull`?7:e===`cow`?6:3.3)/7),t.add(i),{root:t,stroke(e,t){n.set(t*Math.sin(e),t*Math.cos(e))}}}var co,lo=e((()=>{N(),ro(),ao(),co=[[-2.7,-.159,-.159,0],[-2.68,-.085,-.253,.164],[-2.6,.008,-.316,.311],[-2.49,.117,-.378,.411],[-2.38,.296,-.441,.477],[-2.21,.467,-.505,.537],[-2.02,.587,-.558,.589],[-1.82,.668,-.61,.634],[-1.48,.742,-.69,.691],[-1.14,.789,-.759,.734],[-.68,.84,-.827,.771],[-.18,.865,-.845,.78],[.3,.864,-.832,.756],[.73,.825,-.786,.715],[1.08,.751,-.705,.644],[1.38,.637,-.613,.569],[1.69,.517,-.526,.473],[2.02,.391,-.443,.367],[2.37,.285,-.378,.267],[2.72,.217,-.323,.192],[3.08,.167,-.262,.137],[3.36,.094,-.209,.117],[3.57,.023,-.164,.17],[3.76,-.052,-.123,.207],[3.92,-.101,-.101,0]]}));function uo(e,t,n){let r=e===`calf`,i=e===`bull`?_o:vo,a=t-(r?1.85:0),o=i(a,1),s=i(a,2)-(r?4.05:0);return n.set(20-.8660254*o-.5*s,an,-60-.5*o+.8660254*s)}function fo(){return{center:new P,heading:new ye(0,0,0,`YXZ`),phase:0,strength:0}}function po(e,t){if(e===`bull`){let e=2.67-4.88*(t-43.08)**2,n=Math.max(-5.5,e);return Math.max(-5.5+5.63*xo(t-34.2,1.85),n)}let n=e===`calf`,r=t-(n?1.73:0),i=n?3.51:4.32,a=n?2.14:2.63;return-i+(i+.147)*(xo(r-27.32,a)+xo(r-50.14,a))}function mo(e,t,n){uo(e,t,n.center),n.center.y+=po(e,t),uo(e,t-.05,yo),uo(e,t+.05,bo);let r=yo.sub(bo),i=Math.atan2(r.x,r.z),a=Math.atan2(po(e,t+.05)-po(e,t-.05),r.length())*.83,o=.088*Math.sin(t*1.42),s=(t-43.08)*(e===`calf`?4.52:3.43)-1.3,c=.42+.29*Math.cos(s*.26);return e===`bull`&&t>39&&(a=1.035*Jt(t,39.7,42.27)-1.46*Jt(t,42.38,44.68),o=.055+1.48*Jt(t,42.66,44.26),c=.82-.42*Jt(t,42.43,44.29)),n.phase=s,n.strength=c,n.heading.set(a,i,o,`YXZ`),n}function ho(e,t){let n=mo(e,t,fo());return new P(0,...e===`bull`?[.742,-1.48]:e===`cow`?[.607,-1.269]:[.376,-.698]).applyEuler(n.heading).add(n.center)}var go,_o,vo,yo,bo,xo,So,Co,wo,To=e((()=>{N(),tn(),go=[`cow`,`calf`,`bull`],_o=Xt([[25,27,28],[29,16,26],[34,.5,23.2],[37,-9.2,21.9],[38.8,-13.8,19.2],[40.1,-11.7,16.6],[42,-4.22,15.6],[43,.15,15.4],[44.2,5.44,15.2],[48,15.4,14],[55,34,12]]),vo=Xt([[19,23,15],[24,12,18.3],[27,4.1,18.8],[32,-8,18.5],[37,-18.4,20.5],[40,-19.6,22.8],[43,-16.5,25.5],[48,-3.8,24.6],[50,1.1,24.1],[54,11.2,23.8],[61,26,26]]),yo=new P,bo=new P,xo=(e,t)=>Math.exp(-e*e/(2*t*t)),So=[[`cow`,27],[`calf`,29],[`bull`,34],[`cow`,50],[`calf`,52]],Co=mo(`bull`,42.36,fo()).center,wo=mo(`bull`,43.87,fo()).center}));function Eo(e,t){let n=[],r=[],i=[],a=5731,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=()=>o()*2-1,c=t?.63:1;function l(e,t,a,o,s,c,l,u,d,f){n.push(e,t,a),r.push(o,s,c),i.push(l,u,d,f)}for(let[e,t]of So){let n=e===`bull`?1.2:e===`cow`?1:.62;for(let r=0;r<214*c;r++){let i=t+o()**2*.34,a=ho(e,i),c=o(),u=n*(.36+1.62*c),d=(r%2?1:-1)*u;l(a.x,a.y,a.z,.57+.39*s()+.17*d,u,.44*s(),i,1.33+.8*o(),n*(.34+.83*o()),-.124),l(a.x,a.y,a.z,s(),(.42+c)*n*3.7,s(),i,1,.02+.055*o(),.87)}}function u(e,t,n){for(let r=0;r<68;r++){let r=o()*Math.PI*2,i=(4.6+4.92*o())*n,a=2.8+o()*3,u=t+o()*.36,d=s()*1.54,f=e.x+Math.cos(r)*.68-d*.866,p=e.z+Math.sin(r)*.68-d*.5;for(let e=0;e<57*c;e++){let t=.32+o()*.67,c=r+s()*.27,d=Math.cos(c)*a*t,m=Math.sin(c)*a*t,h=u+.19*o();l(f,an+.065,p,d-.84,i*t,m-.51,h,1.93,.024+.091*o()**3,.36+.63*o()),e%(n===1?4:7)==0&&l(f,an+.05,p,d*.63,i*t*(n===1?.315:.21),m*.63,h,.67+o(),.53+.64*o(),n===1?-.12:-.086)}}}u(Co,42.06,.62),u(wo,43.77,1);let d=fo(),f=new P;for(let e=0;e<1660*c;e++){let e=42.16+o()*1.51;mo(`bull`,e,d);let t=-2.27+o()*4.9,n=.84-.083*t*t,r=o()*Math.PI*2;f.set(n*Math.sin(r),n*Math.cos(r),t).applyEuler(d.heading).add(d.center),f.y<-2.2||l(f.x,f.y,f.z,s()-2.79,Math.min(4.4,(43.07-e)*8.1)+s(),s()-1.56,e,1.43,.012+.051*o(),.61)}let p=new We;p.setAttribute(`position`,new j(n,3)),p.setAttribute(`drift`,new j(r,3)),p.setAttribute(`event`,new j(i,4));let m={time:{value:-1},height:{value:720}},h=new be(p,new Je({vertexShader:Do,fragmentShader:Oo,uniforms:m,transparent:!0,depthWrite:!1}));h.name=`Blow and wash`;let g=new Ie;return h.onBeforeRender=e=>{m.height.value=e.getCurrentViewport(g).w},h.frustumCulled=!1,e.add(h),e=>{h.visible=e>=27&&e<55,m.time.value=e}}var Do,Oo,ko=e((()=>{N(),To(),tn(),Do=`
attribute vec3 drift;
attribute vec4 event;
uniform float time;
uniform float height;
varying vec2 tone;
void main(){
  float t=time-event.x;
  if(t<0. || t>=event.y){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
  float part=t/event.y;
  bool haze=event.w<0.;
  vec3 p=position;
  float size=event.z;
  if(haze){
    p+=drift*vec3(t,1.-exp(-4.1*t),t);
    size*=.26+part;
  }else{
    p+=drift*t;
    p.y-=4.905*t*t;
  }
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
  gl_PointSize=max(1.,size*height*.5*projectionMatrix[1][1]/-eye.z);
  float fade=(1.-smoothstep(.28,1.,part))*smoothstep(-.17,.12,p.y+2.2);
  tone=vec2(event.w*fade,clamp(p.y*.31+.85,0.,1.));
}`,Oo=`
varying vec2 tone;
void main(){
  vec2 q=gl_PointCoord*2.-1.;
  float d=dot(q,q);
  bool haze=tone.x<0.;
  float soft=1.-smoothstep(.02,1.,d);
  vec3 tint=mix(vec3(.065,.34,.42),vec3(.59,.82,1.),tone.y);
  float edge=haze?soft*soft:.52*soft+.48*(1.-smoothstep(.18,.44,d));
  gl_FragColor=vec4(tint,abs(tone.x)*edge);
  #include <colorspace_fragment>
}`}));function Ao(e,t,n){let r=new pe;e.add(r);let i=n.survey(-1,0);i.disturbance.set(Co.x,Co.z,wo.x,wo.z);let a=go.map(e=>{let t=so(e);return r.add(t.root),t}),o=Eo(r,t),s=fo();return e=>{if(r.visible=e>18&&e<59,r.visible){for(let[t,n]of go.entries()){let{center:r,heading:o,phase:c,strength:l}=mo(n,e,s),u=a[t];u.root.visible=r.y>an-3.46,u.root.position.copy(r),u.root.rotation.copy(o),u.stroke(c,l),i.wildlife[t].set(r.x,r.z,o.y,r.y-an)}o(e)}}}var jo=e((()=>{N(),tn(),lo(),To(),ko()}));e((()=>{}));function Mo(){let e=``;for(let t=0;t<14;t++){let n=``;for(let e=0;e<=140;e++){let r=e*3,i=(e-76+t*.86)/21,a=(12+5*Math.sin(e*1.22+t*.42))*Math.exp(-i*i),o=59+t*2.7+2*Math.sin(e*.19+t*.3)-a*(1.1+Math.sin(e*.58+.17*t));n+=r+`,`+o.toFixed(2)+` `}e+=`<polyline fill="none" stroke="currentColor" points="`+n+`"/>`}return`<svg viewBox="0 0 420 97" aria-hidden="true"><circle cx="313" cy="35" r="19" fill="#e95f37"/>`+e+`</svg>`}function No(e,t,n){let r=t.matches;if(document.querySelector(`dialog[open]`))return;let i=document.querySelector(`#sound`),a=i.getAttribute(`aria-pressed`)===`true`,o=document.createElement(`dialog`);o.id=`watch-ticket`,o.setAttribute(`aria-labelledby`,`watch-title`);let s=typeof AudioContext==`function`&&!i.hidden&&!a;o.innerHTML=`
    <div class="stub">
      <div class="watch-line"><b>SEATTLE &nbsp; / &nbsp; PIER 57</b><span>01 &nbsp; ROUND TRIP</span></div>
      <h2 id="watch-title">Night Watch</h2>
      <div class="watch-line"><span>ELLIOTT BAY</span><b>HYDROPHONE &nbsp; 057</b></div>
      ${Mo()}
    </div>
    <div class="sailing">
      <p>There’s music under the water.<br>Drift out past the Wheel and listen in.</p>
      <div class="watch-line"><span>1 min 24 sec</span><label><input type="checkbox" ${r?`checked`:``} /> Still views</label></div>
      <button class="sail" autofocus>${s?`Sail with sound`:`Cast off`} <span aria-hidden="true">⟶</span></button>
      <div class="watch-line">${s?`<button class="silent">Sail quietly</button>`:``}<button class="stay">Stay on shore</button></div>
    </div>`;let c=!1;o.addEventListener(`pointerdown`,()=>{c=!0}),o.addEventListener(`click`,e=>{e.detail&&!c&&(e.preventDefault(),e.stopImmediatePropagation())},!0);let l=o.querySelector(`input`),u=!1;l.onchange=()=>{u=!0};let d=()=>{u||(l.checked=t.matches)};t.addEventListener(`change`,d),document.body.appendChild(o);function f(){t.removeEventListener(`change`,d),e.removeEventListener(`abort`,f),o.close(),o.remove()}o.onclose=f,o.querySelector(`.stay`).onclick=f,o.onclick=e=>{e.target===o&&f()};for(let t of o.querySelectorAll(`.sail,.silent`))t.onclick=()=>{if(!o.open||document.hidden||e.aborted)return;s&&t.classList.contains(`sail`)&&i.getAttribute(`aria-pressed`)!==`true`&&i.click(),d();let r=l.checked;f(),n(r)};e.addEventListener(`abort`,f,{once:!0}),o.showModal()}var Po=e((()=>{})),Fo,Io=e((()=>{Fo=`#include <fog_pars_fragment>
uniform sampler2D grain;
varying vec3 point,axis,sight,paint;

const vec3 cool=vec3(.49,.84,1.);
const vec3 warm=vec3(1.,.48,.145);

// Soft banks of light on the horizon, with narrower strips from the pier.
// These reflections stay local to the launch and need no extra camera.
vec3 harbor(vec3 r){
  vec2 p=.11*r.xz+.006*point.xz;
  float sky=smoothstep(-.08,.86,r.y);
  float pier=texture2D(grain,p).r;
  float lamps=texture2D(grain,p*.27).r;
  float rim=exp2(-13.*abs(r.y-.125));
  float roof=exp2(-35.*abs(r.y-.28-.16*r.x));
  vec3 light=mix(vec3(.008,.021,.033),vec3(.124,.27,.37),sky);
  light+=cool*(.15+.65*pier)*rim;
  light+=mix(cool,warm,smoothstep(-.5,.34,r.z))*(.21+lamps)*roof;
  light+=warm*pow(max(0.,dot(r,vec3(-.64,.62,.45))),28.);
  return light;
}

#ifdef GLASS
vec4 glaze(vec3 n,vec3 v) {
  vec2 p=vec2(point.x+point.z,point.y);
  float run=texture2D(grain,p*vec2(.63,.024)).r;
  float bead=texture2D(grain,p*.91).r;
  float wet=.38*smoothstep(.74,.86,run)+.61*smoothstep(.78,.94,bead);
  // Sheltered by the overhang and wiped in arcs under the two pivots.
  float radius=length(vec2(abs(point.x)-.71,point.y-4.02));
  float wiped=smoothstep(.25,.29,radius)*(1.-smoothstep(.81,.85,radius));
  if(n.z<-.84)wet*=1.-.89*wiped;
  wet*=1.-smoothstep(3.65,4.,point.y);
  vec3 ray=reflect(-v,n);
  ray.x+=.05*run+.23*wet;
  ray.y+=.085*wet;
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 color=vec3(.007,.022,.033)+harbor(ray)*(.43+.78*edge+.89*wet);
  return vec4(color,.41+.41*edge+.21*wet);
}
#else
flat varying float surface;

// A pressed drainage grid with worn high points. Fade it before it aliases.
float tread(vec2 p){
  vec2 grid=vec2(p.x+p.y,p.x-p.y)*24.;
  float d=max(fwidth(grid.x),fwidth(grid.y));
  vec2 bar=abs(fract(grid)-.5);
  return (1.-smoothstep(.075,.17,min(bar.x,bar.y)))*(1.-smoothstep(.23,.75,d));
}

vec3 coating(vec3 n,vec3 v){
  if(surface==3.)return paint*1.55;
  float metal=float(surface==1.);
  float rubber=float(surface==2.);
  float floorPlate=float(surface==4.);
  float up=clamp(.5+.5*n.y,0.,1.);
  vec2 uv=vec2(point.x+.83*point.z,point.y-.45*point.z);
  float fine=texture2D(grain,uv*.92).r;
  float wear=texture2D(grain,uv*.166).r;
  float run=texture2D(grain,vec2(uv.x*.18,point.y*.009)).r;
  float salt=1.-smoothstep(.24,.68,point.y+.21*wear+.085*run);
  float stain=smoothstep(.52,.91,run)*smoothstep(.44,.92,wear);
  float top=up*up;
  float pattern=floorPlate*tread(point.xz);
  float wet=smoothstep(.27,.76,texture2D(grain,point.xz*.028).r);
  vec3 base=paint*(.68+.33*fine+.24*wear+.24*pattern-.17*wet);
  base=mix(base,vec3(.095,.045,.017),stain*(.38-.22*top));
  base=mix(base,vec3(.036,.132,.12),metal*.6*smoothstep(.71,.93,wear)*run);
  vec3 key=normalize(vec3(-.69,.64,-.41));
  float sun=max(0.,dot(n,key));
  vec3 light=vec3(.085,.124,.153)+cool*(.27*up+.56*sun);
  vec3 bump=vec3(fine-.5,run-.5,wear-.5);
  vec3 ray=reflect(-v,normalize(n+bump*(.035+.081*floorPlate+.04*stain)));
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  float shine=.085+.43*edge+.32*metal+.105*wet;
  shine*=1.-.82*rubber-.39*stain;
  vec3 glint=harbor(ray)+cool*1.4*pow(max(0.,dot(ray,key)),54.);
  glint+=warm*metal*.68*exp2(-28.*abs(ray.y+.08));
  glint*=mix(vec3(1.),.32+.82*paint,metal);
  float x=abs(point.x);
  float z=point.z;
  // Spill from the amber toe strip along the narrowing foredeck.
  float rim=2.08-.105*pow(max(0.,-z-2.15),2.)-.42*max(0.,-z-4.48);
  float edgeLamp=exp2(-6.*abs(x-rim)-8.*abs(point.y-2.015));
  if(point.x<0.&&z>-2.15&&z<-.65)edgeLamp=0.;
  float door=exp2(-1.85*abs(z-.48)-2.3*abs(point.y-2.04));
  float visor=exp2(-3.8*abs(point.y-3.97))*smoothstep(-.18,.73,z);
  float relief=exp2(-4.1*abs(x-1.53)-3.2*abs(point.y-2.5))*smoothstep(.16,.89,z);
  float interior=step(.59,z)*step(z,3.81)*step(x,1.45)*step(2.85,point.y)*step(point.y,3.99);
  float glow=1.28*edgeLamp+.88*door+.92*visor+.82*relief+1.13*interior;
  glint+=warm*glow*(.165+.37*wet);
  light+=warm*(glow+.15*max(0.,-n.y));
  vec3 color=base*light+glint*shine;
  if(floorPlate>.5){
    // Local contact shadows from the sill, capstan and rail. Red and green
    // sidelights reflect into puddles on their own side of the stem.
    float bridge=max(max(x-1.56,.47-z),z-3.8);
    float winch=max(x-.34,abs(z+4.867)-.28);
    float cleat=max(abs(x-1.321)-.09,abs(z+3.829)-.18);
    float shadow=min(min(bridge,winch),min(cleat,abs(x-rim)));
    float lamps=length(vec2(x-1.579,z+4.41));
    vec3 lightColor=point.x<0.?vec3(1.,.034,.015):vec3(.039,.87,.52);
    color+=lightColor*exp2(-5.6*lamps)*(.08+.27*wet);
    float scuff=smoothstep(.65,.85,wear)*smoothstep(.61,.85,fine);
    color*=.39+.61*smoothstep(-.03,.35,shadow);
    color+=.057*scuff;
  }
  return color*(1.-.51*salt);
}
#endif

void main(){
  vec3 n=normalize(axis);
  vec3 v=normalize(sight);
  #ifdef GLASS
    gl_FragColor=glaze(n,v);
  #else
    gl_FragColor=vec4(coating(n,v),1.);
  #endif
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`}));function Lo(e,t,n,r){let i=[],a=[];for(let e=0;e<n.length;e++){let t=e*2,o=(e+1)%n.length*2;i.push(...n[e],...r[e]),a.push(t,t+1,o,o,t+1,o+1)}zo(e,t,i,a)}function Ro(e,t,n,r=!1){let i=[];for(let e=1;e<n.length-1;e++)r?i.push(0,e,e+1):i.push(0,e+1,e);zo(e,t,n.flat(),i)}function zo(e,t,n,r){let i=new We;i.setAttribute(`position`,new j(n,3)),i.setIndex(r),i.computeVertexNormals(),e.shape(i,t,0,0,0)}var K,q,J,Y,X,Z,Bo,Q,Vo,Ho,Uo,Wo,Go,Ko,qo,Jo,$,Yo,Xo,Zo,Qo=e((()=>{N(),Ze(),ut(),nt(),Io(),K=28821705,q=29255483,J=33271899,Y=34740770,X=36124484,Z=1586246,Bo=2642536,Q=0xeed8b3,Vo=0xc85227,Ho=67082542,Uo=57140191,Wo=67051797,Go=52625332,Ko=67103676,qo=71259738,Jo=[-1,1],$=Math.PI/2,Yo=new M(1,1,1,8),Xo=new M(1,1,1,6),Zo=class extends F{panes=new F;lights=new rt;finish=[];shape(...e){let t=e[1]>>>24;e[1]&=0xffffff,super.shape(...e);for(let n=0;n<e[0].attributes.position.count;n++)this.finish.push(t)}rod(e,t,n,r){let i=n[0]-t[0],a=n[1]-t[1],o=n[2]-t[2],s=Math.atan2(-i,a),c=Math.atan2(o,Math.hypot(i,a)),l=Math.hypot(i,a,o);this.shape(Yo,e,t[0]+i/2,t[1]+a/2,t[2]+o/2,r,l,r,s,c)}bend(e,t,n,r=12,i=6){let a=new ze(t.map(e=>new P(...e)));this.shape(new Oe(a,r,n,i),e,0,0,0)}bolt(e,t,n,r=.018,i=K){this.shape(Xo,i,e,t,n,r,r,r)}build(){let e=new pe;e.name=`NIGHT WATCH · SEA 57`;let t=tt(),n=this.geometry();n.setAttribute(`finish`,new xe(this.finish,1));function r(n,r){Qe(n);let i=new Je({name:r?`Pilothouse glass`:`Wet marine enamel`,vertexColors:!0,transparent:r,depthWrite:!r,fog:!0,defines:{GLASS:r},uniforms:{...Ne.clone(Ue.fog),grain:{value:t}},vertexShader:`
          #include <fog_pars_vertex>
          #ifndef GLASS
            attribute float finish;
            flat varying float surface;
          #endif
          varying vec3 point, axis, sight, paint;
          void main(){
            #ifndef GLASS
              surface=finish;
            #endif
            point=position;
            axis=normal;
            paint=color;
            sight=transpose(mat3(modelMatrix))*(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
            vec4 mvPosition=modelViewMatrix*vec4(position,1.);
            gl_Position=projectionMatrix*mvPosition;
            #include <fog_vertex>
          }`,fragmentShader:Fo}),a=new Re(n,i);a.name=i.name,e.add(a)}return r(n,!1),r(this.panes.geometry(),!0),this.lights.attach(e).name=`Launch running lights`,e}}}));function $o(e,t,n,r,i){let a=[];for(let o=0;o<4;o++){let s=o<2?t-i:i-t,c=o===0||o===3?n+i:r-i;for(let t=0;t<=5;t++){let n=$*(o-1+t/5);a.push([s+i*Math.cos(n),e,c+i*Math.sin(n)])}}return a}function es(e){let t=$o(1.848,1.605,.469,3.828,.392);function n(n,r,i,a,o,s){let c=$o(r,i,a,o,s);Lo(e,n,t,c),t=c}n(Y,1.952,1.601,.47,3.824,.39),n(q,1.997,1.56,.51,3.796,.343),n(Bo,2.095,1.52,.55,3.77,.321),n(Z,2.621,1.52,.55,3.77,.321),n(Q,2.735,1.53,.544,3.78,.327),n(J,2.766,1.552,.52,3.794,.345),n(Y,2.824,1.51,.552,3.758,.31);let r=$o(3.978,1.51,.29,3.758,.31);Lo(e.panes,Bo,t,r),t=r,Ro(e,X,t,!0),n(Y,4.023,1.576,.224,3.82,.366),n(q,4.051,1.65,.099,3.91,.412),n(Z,4.153,1.675,.069,3.958,.426),n(Ho,4.166,1.678,.063,3.959,.429),n(Q,4.24,1.654,.092,3.914,.406),n(Q,4.318,1.533,.247,3.803,.384),n(K,4.343,1.444,.35,3.716,.362),Ro(e,Bo,t)}function ts(e){for(let t of[-1.196,0,1.196])e.box(Y,t,3.4,.422,.118,1.21,.121,0,-.223),e.box(Q,t,3.389,.369,.057,1.171,.035,0,-.223),e.box(K,t,3.395,.342,.016,1.168,.015,0,-.223);for(let t of Jo){for(let n of[.87,1.812,2.67,3.437])e.box(Y,1.502*t,3.402,n,.104,1.167,.122),e.box(Q,1.557*t,3.401,n,.023,1.161,.073),e.box(K,1.572*t,3.402,n,.012,1.157,.02);let n=t*.71;e.tube(Y,n,3.969,.235,.056,.109,0,$),e.tube(K,n,3.969,.17,.037,.035,0,$),e.rod(X,[n,3.966,.197],[n-.14*t,3.183,.389],.019),e.rod(K,[n+.025*t,3.927,.214],[n-.116*t,3.179,.401],.009),e.rod(Y,[n-.501*t,3.11,.475],[n+.191*t,3.279,.433],.018),e.rod(Y,[n-.14*t,3.183,.389],[n-.14*t,3.2,.456],.021),e.box(Z,t*.96,4.016,.224,.374,.075,.113),e.box(Ko,t*.96,3.974,.228,.304,.012,.071),e.lights.add(.96*t,3.94,.201,16029e3,.218,1.73),e.bend(K,[[t*1.205,2.637,.552],[t*1.205,2.64,.454],[t*1.205,2.556,.437],[t*1.205,2.217,.437],[t*1.205,2.137,.454],[t*1.205,2.138,.552]],.023),e.box(X,t*.746,2.042,.511,.674,.069,.074),e.box(Ho,t*.746,2.04,.471,.537,.026,.009),e.lights.add(.746*t,2.052,.453,0xdc741e,.206,2.13),e.box(Y,1.547*t,2.634,2.024,.071,.055,2.31),e.box(Ho,1.55*t,2.601,2.024,.034,.013,2.204)}e.box(Y,0,2.967,3.789,.925,2.035,.122),e.box(Bo,0,2.969,3.856,.817,1.929,.033),e.box(X,0,3.406,3.884,.579,.704,.047),e.box(Q,.336,2.893,3.891,.182,.041,.056)}function ns(e){let t=new Ee(.251,.059,8,32).rotateY($),n=Array.from({length:4},(e,t)=>new Ee(.251,.061,8,4,.32).rotateZ(t*$-.16).rotateY($));for(let r of Jo){e.box(Y,1.549*r,2.37,2.891,.054,.513,.074),e.shape(t,Vo,1.618*r,2.378,2.891);for(let t of n)e.shape(t,Q,1.618*r,2.378,2.891);e.box(Bo,1.542*r,2.367,1.597,.058,.443,1.314),e.box(Y,1.579*r,2.369,1.953,.037,.367,.489);for(let t=0;t<6;t++)e.box(K,1.606*r,2.239+t*.052,1.953,.047,.018,.414);e.tube(X,1.587*r,2.37,1.308,.159,.069,$),e.tube(J,1.63*r,2.37,1.308,.129,.032,$),e.tube(Z,1.65*r,2.37,1.308,.102,.033,$),e.box(Uo,1.669*r,2.371,1.307,.009,.027,.069),e.box(Y,1.995*r,1.287,1.61,.082,.059,2.907),e.box(Ho,2.005*r,1.253,1.61,.044,.013,2.812)}}function rs(e){e.box(Z,0,2.706,.972,2.788,.379,.613),e.box(q,0,2.911,.97,2.743,.065,.553),e.box(Y,0,2.969,.952,2.701,.066,.568),e.box(Bo,0,3.725,3.347,2.62,.398,.433);for(let t of Jo){let n=t*.642;e.box(6961187,n,3.744,3.118,1.196,.303,.054),e.box(J,n,3.649,3.079,.204,.021,.044),e.box(Ko,n,3.521,3.271,.845,.021,.096),e.box(Ho,n,3.943,1.903,.085,.063,1.995),e.lights.add(n,3.849,1.91,0xdc8745,.43),e.tube(K,n,2.233,1.877,.072,.739),e.soft(Y,n,2.611,1.893,.671,.181,.611),e.soft(t<0?Vo:X,n,3.051,2.113,.643,.96,.193),e.soft(Y,n,3.516,2.13,.426,.312,.184);for(let r=0;r<4;r++)e.box(t<0&&r===2?Q:Y,n,2.956+r*.12,2.011,.482,.039,.02);e.box(Z,n,3.097,.951,.579,.292,.139,0,-.183),e.box(Y,n,3.095,.873,.536,.232,.047,0,-.183);for(let t=0;t<6;t++)e.box(t===4?Ho:Uo,n-.16+t*.066,3.077,.84,.033,.011,.012);e.box(Bo,t*1.388,3.451,3.07,.137,.879,.423);for(let n=0;n<5;n++)e.box(n===0?Ho:Y,t*1.38,3.614-.084*n,2.847,.087,.038,.034)}}function is(e){e.tube(Y,0,4.41,1.157,.31,.131),e.tube(q,0,4.496,1.157,.239,.05),e.tube(Q,0,4.614,1.157,.173,.191),e.soft(Q,0,4.76,1.157,1.679,.172,.256),e.box(Y,0,4.728,1.03,1.469,.038,.018),e.tube(Y,.762,4.425,2.805,.38,.176),e.tube(Q,.762,4.562,2.805,.354,.152),e.dot(Q,.762,4.624,2.805,.355,.281,.355),e.tube(K,.762,4.621,2.805,.362,.035),e.box(Z,0,4.419,2.107,1.687,.153,.395),e.rod(Q,[0,4.402,2.107],[0,6.052,2.448],.074);for(let t of Jo)e.rod(K,[t*.705,4.446,2.107],[0,5.493,2.328],.031),e.rod(Y,[t*.132,4.683,2.073],[t*.083,5.624,2.343],.016),e.tube(J,t*1.243,4.43,3.151,.067,.189),e.rod(K,[1.243*t,4.471,3.151],[1.354*t,5.929+.381*t,3.428],.016),e.box(K,t*.924,4.371,.962,.218,.065,.248),e.tube(Bo,t*.924,4.508,.929,.129,.21,0,$),e.tube(Y,t*.924,4.508,.815,.116,.038,0,$),e.tube(Q,t*.924,4.508,.79,.094,.022,0,$);e.box(Z,0,5.438,2.32,1.356,.084,.126),e.tube(Y,0,6.061,2.451,.102,.074),e.tube(Wo,0,6.162,2.451,.063,.143),e.tube(K,0,6.25,2.451,.082,.035),e.lights.add(0,6.164,2.452,0xff3016,.67),e.tube(Y,.501,5.525,2.32,.085,.102),e.tube(Ko,.501,5.638,2.32,.056,.135),e.lights.add(.501,5.635,2.32,0xffcb92,.421)}function as(e){for(let t of Jo){let n=t*1.089;e.box(Y,n,1.939,4.877,.293,.182,.812),e.tube(q,n,2.103,5.092,.126,.188,$),e.rod(Vo,[n,2.109,5.092],[t*.522,3.713,5.478],.079),e.rod(K,[n,2.039,4.56],[t*.731,3.122,5.328],.038),e.box(Z,.452*t,2.221,4.477,.114,.747,.654),e.tube(Vo,.36*t,2.551,4.47,.353,.069,$),e.tube(K,.53*t,2.551,4.47,.096,.123,$),e.box(Bo,t*1.374,2.412,3.885,.117,.854,.41);for(let n=0;n<6;n++)e.box(Y,t*1.379,2.196+.079*n,4.107,.091,.035,.036)}e.tube(Z,0,3.716,5.478,.096,1.252,$),e.tube(J,0,3.692,5.478,.165,.103,$),e.tube(Y,0,2.552,4.47,.279,.696,$);for(let t=0;t<17;t++)e.tube(7623744,t*.038-.309,2.552,4.47,.289,.026,$);e.bend(Y,[[0,2.735,4.269],[0,3.636,5.235],[0,3.864,5.474],[0,3.762,5.659],[0,3.006,5.666]],.02,16),e.tube(J,0,3.004,5.666,.066,.145),e.tube(X,0,2.68,5.666,.131,.546),e.tube(Vo,0,2.841,5.666,.146,.139),e.tube(Uo,0,2.749,5.666,.134,.019);for(let t=0;t<5;t++)e.tube(J,0,2.435+t*.061,5.666,.139,.02);e.dot(Y,0,2.417,5.666,.131,.132,.131)}function os(e){let t=dn(1024,172);ln(t,0,0,1024,172,19);for(let e of[31,993])for(let n of[33,139])cn(t,e,n);t.fillStyle=`#ffd797`,fn(t,`NIGHT WATCH`,394,69,639,71,6),t.fillStyle=`#83d6d6`,fn(t,`PUGET SOUND   /   HYDROPHONE SURVEY`,391,127,629,20,17),t.fillStyle=`#e09958`,t.fillRect(746,35,3,102),t.fillStyle=`#fff0c7`,fn(t,`SEA 57`,861,85,169,48,6);let n=new Pe(t.canvas);n.colorSpace=_e,n.anisotropy=4;let r=new Ge({map:n,color:0xffe0bb}),i=new we(new fe(2.136,.361),r,3),a=new Me;i.setMatrixAt(0,a.makeRotationY(Math.PI).setPosition(0,2.373,.545));let o=new Me().makeRotationX(Math.atan(.09/.98));for(let e of Jo)a.makeRotationY(e*$).multiply(o).scale(new P(1.405,1.405,1)),i.setMatrixAt(e<0?1:2,a.setPosition(1.975*e,.952,1.61));i.name=`Survey registry`,e.add(i)}function ss(e){es(e),ts(e),ns(e),rs(e),is(e),as(e);let t=e.build();return os(t),t}var cs=e((()=>{N(),un(),Qo()}));function ls(e){let t=-.836,n=-4.57,r=2.518,i=-.46,a=Math.sin(i),o=Math.cos(i);e.box(X,t,1.881,n,.344,.062,.292),e.tube(K,t,2.14,n,.049,.497);for(let r of[1.922,2.316])e.tube(J,t,r,n,.079,.043);e.box(Y,t,r,n,.59,.347,.256,0,i);function s(s,c,l,u,d){e.box(s,t,r-c*a,n+c*o,l,u,d,0,i)}s(Z,.124,.57,.33,.022),s(q,.136,.419,.267,.01),s(Y,.146,.398,.25,.017);for(let s of[-1,1]){let c=t+.247*s;e.tube(J,c,r-.085*a,n+.085*o,.037,.144,0,$+i),e.tube(X,c,r-.15*a,n+.15*o,.03,.025,0,$+i);for(let t of[.073,.112])e.box(t>.1?Ho:K,c,r+.146*-a+t*o,n+.146*o+t*a,.032,.013,.019,0,i),e.box(K,c,r+.146*-a-t*o,n+.146*o-t*a,.051,.012,.019,0,i);for(let r of[-.098,.098])e.bolt(t+.127*s,1.917,n+r,.012)}e.bend(Y,[[-1.091,r,-4.66],[-1.14,2.272,-4.88],[-1.257,2.368,-4.96],[-1.34,2.371,-4.967],[-1.53,1.82,-5.01],[-1.78,.43,-5.02],[-1.87,-.56,-4.74]],.016,24);let c={value:0},l=new Re(new fe(.374,.214),new Je({vertexShader:us,fragmentShader:ds,uniforms:{t:c}}));return l.position.set(t,r-.156*a,n+.156*o),l.rotation.x=i,{screen:l,listen(e){c.value=e}}}var us,ds,fs=e((()=>{N(),Qo(),us=`
varying vec2 v;
void main(){
  v=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,ds=`
varying vec2 v;
uniform float t;
float pulse(float at,float span){
  float x=(at-t)/span;
  return exp(-x*x);
}
void main(){
  vec2 p=v-.5;
  float radius=dot(p,p);
  p*=1.+radius*.23;
  vec2 marks=abs(fract(p*vec2(12.,6.)+.5)-.5);
  float grid=1.-smoothstep(.012,.052,min(marks.x,marks.y));
  float gain=.15+.39*pulse(25.,3.)+.51*pulse(28.,1.)+.37*pulse(34.,1.8)+.56*pulse(38.,.75);
  gain+=.73*pulse(42.2,.33)+.88*pulse(44.2,.66)+.49*pulse(51.,1.75);
  float phase=p.x*44.-11.*t;
  float wave=(.53*sin(phase)+.31*sin(phase*3.5)+.26*sin(phase*.47+4.))*exp(-14.*p.x*p.x);
  float dy=abs(p.y-.51*gain*wave);
  float width=max(.017,fwidth(dy)*.69);
  float power=exp(-dy/width)+.14*exp(-dy*8.);
  float fade=fract(t*.62-p.x);
  vec3 phosphor=vec3(.095,1.,.71);
  vec3 color=vec3(.006,.047,.055)+phosphor*(.115*grid+power*(1.6-1.22*fade));
  color+=vec3(.08,.15,.22)*smoothstep(.12,.48,p.y);
  color*=1.-smoothstep(.41,.59,max(abs(p.x),abs(p.y)));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`}));function ps(e,t,n){let r=Ss.map(([r,i])=>[r*t/2.2,e,i-n*(i/5.9)**3]);return[...r,...r.slice(1).reverse().map(([e,t,n])=>[-e,t,n])]}function ms(e){let t=ps(-.79,1.34,.91);Ro(e,Y,t,!0);function n(n,r,i,a){let o=ps(r,i,a);Lo(e,n,t,o),t=o}n(9320743,.18,1.84,.39),n(9911852,.267,1.89,.35),n(q,.295,1.9,.34),n(Bo,.36,1.912,.32),n(Z,1.34,2.002,.12),n(Q,1.44,2.012,.096),n(q,1.466,2.019,.09),n(Z,1.59,2.05,.08),n(Y,1.622,2.153,.042),n(X,1.66,2.2,.009),n(Y,1.735,2.2,.009),n(K,1.765,2.16,.017),n(Bo,1.816,2.183,.006),n(q,1.85,2.2,0),Ro(e,qo,t)}function hs(e,t){for(let n of[-2.78,-.29,3.55,4.58]){let r=t*(n>4?2.045:2.083),i=n===-.29?Vo:X;e.rod(Y,[r,1.29,n],[r-.016*t,1.812,n],.019),e.tube(i,r,.936,n,.117,.693);for(let t of Jo)e.dot(i,r,.936+t*.342,n,.117,.125,.117),e.tube(Y,r,.936+t*.313,n,.12,.047);e.tube(Q,r,1.192,n,.119,.034)}}function gs(e,t){let n=[[t*1.075,2.015,-5.181],[t*1.392,2.355,-4.811],[t*1.715,2.58,-4.198],[t*1.934,2.642,-3.533],[t*2.032,2.65,-2.892],[t*2.068,2.65,-2.213]],r=[[t*2.068,2.65,-.586],[t*2.068,2.65,.992],[t*2.068,2.65,2.426],[t*2.068,2.65,3.695],[t*2.012,2.65,4.81],[t*1.917,2.65,5.485]],i=t<0?[n,r]:[[...n,...r]];for(let n of i){let r=n.length*3,i=n.map(([e,,t])=>[e,1.91,t]),a=n.map(([e,,t])=>[e,1.977,t]);e.bend(Z,i,.093,r,8),e.bend(q,a,.051,r),e.bend(Ho,a.map(([e,n,r])=>[e-t*.048,n-.012,r]),.013,r,4),e.bend(K,n,.042,r,10),e.bend(Y,n.map(([e,t,n])=>[e,t-.038,n]),.032,r),e.bend(J,n.map(([e,t,n])=>[e,t+.033,n]),.017,r),e.bend(K,n.map(([e,t,n])=>[e,2.018+(t-2.018)*.43,n]),.014,r);for(let[t,r,i]of n)r<2.1||(e.tube(K,t,(1.94+r)*.5,i,.027,r-1.94),e.tube(Y,t,2.022,i,.07,.055),e.tube(J,t,2.058,i,.045,.022),e.tube(q,t,r-.061,i,.04,.059));for(let[t,r,i]of[n[0],n[n.length-1]])r<2.1||(e.tube(Y,t,1.924,i,.098,.148),e.tube(q,t,r-.009,i,.052,.122),e.bolt(t,r+.053,i,.018))}if(!(t>0)){e.box(X,-2.051,1.857,-1.4,.296,.014,1.5);for(let t of[-2.172,-1.927]){e.box(K,t,1.865,-1.4,.024,.011,1.496);for(let n=0;n<6;n++)e.bolt(t,1.872,-2.065+n*.266,.009)}for(let t of[-2.12,-.68])e.box(Ho,-2.05,1.865,t,.174,.008,.023)}}function _s(e,t){let n=t*1.579,r=-4.41,i=t<0?Wo:Go;e.tube(Z,n,2.04,r,.093,.38),e.tube(Y,n,2.245,r,.117,.054),e.tube(J,n,2.284,r,.097,.037),e.tube(i,n,2.352,r,.084,.114),e.tube(Y,n,2.416,r,.101,.026),e.tube(q,n,2.441,r,.092,.025);for(let t of[2.324,2.379])e.tube(X,n,t,r,.087,.006);e.lights.add(n,2.354,r,i&0xffffff,.42)}function vs(e,t,n){e.box(Y,t,1.875,n,.183,.051,.355),e.box(q,t,1.904,n,.162,.023,.344);for(let r of Jo){e.tube(K,t,1.967,n+r*.074,.04,.116);for(let i of Jo)e.bolt(t+r*.058,1.918,n+i*.133,.015,J)}e.tube(K,t,2.022,n,.036,.521,0,$)}function ys(e){let t=Ss.slice(0,5).map(([e,t])=>[.918*e,1.931,t+.114]);for(let n of Jo){let r=t.map(([e,t,r])=>[e*n,t,r]);e.bend(Z,r,.088,12,8),e.bend(q,r.map(([e,t,n])=>[e,t+.075,n]),.033),e.bend(Ho,r.map(([e,t,r])=>[e-.015*n,t+.049,r+.073]),.011),vs(e,n*1.321,-3.829),vs(e,n*1.523,4.912),_s(e,n),e.box(Z,n*.113,1.978,-5.517,.042,.203,.392,0,.115),e.box(J,n*.113,2.076,-5.507,.049,.018,.41,0,.115),e.tube(K,n*.144,1.995,-5.559,.034,.027,$);for(let t of[-.133,.133])e.bolt(n*.113,2.089-.115*t,-5.507+t,.014,Y),e.bolt(n*.113,2.096-.115*t,-5.507+t,.009);e.tube(Y,n*1.078,2.005,-5.172,.092,.108),e.tube(q,n*1.078,2.065,-5.172,.074,.015),e.bolt(n*1.078,2.087,-5.172,.03);for(let[r,i]of t.slice(1,-1))e.tube(Y,n*r,2.036,i,.033,.017),e.bolt(n*r,2.052,i,.021,J);for(let t=0;t<4;t++){let r=-2.2+t*1.421;e.box(Y,1.76*n,1.852,r,.023,.004,1.382),e.box(J,1.714*n,1.853,r,.017,.006,1.382)}}e.box(Z,0,1.88,-5.458,.319,.062,.334),e.tube(K,0,1.972,-5.358,.034,.256,$),e.tube(Y,0,1.993,-5.558,.084,.204,$),e.box(Y,0,1.866,-4.867,.702,.033,.572),e.box(Bo,0,1.897,-4.867,.673,.056,.541),e.tube(Y,-.189,1.944,-4.903,.107,.055),e.tube(K,-.189,1.979,-4.903,.082,.025),e.tube(Y,-.189,1.994,-4.903,.061,.011);let n=.118,r=-4.868;e.tube(q,n,1.973,r,.19,.104),e.tube(Y,n,2.042,r,.141,.065),e.tube(J,n,2.079,r,.167,.028),e.tube(X,n,2.099,r,.14,.016),e.tube(K,n,2.123,r,.068,.038),e.bolt(n,2.149,r,.032,J);for(let t=0;t<8;t++){let i=t*Math.PI/4;e.bolt(n+Math.cos(i)*.106,2.114,r+Math.sin(i)*.106,.013,J)}e.bend(9724733,[[0,1.872,-5.841],[0,2.102,-5.57],[.149,2.045,-5.035],[.27,2.04,-4.884],[.18,2.04,-4.725],[-.061,2.04,-4.791],[-.189,1.995,-4.903]],.025,24);for(let t of Jo)for(let n of Jo)e.bolt(.299*t,1.938,-4.867+.223*n,.021)}function bs(e){e.box(Y,0,1.853,-1.79,1.194,.009,1.632),e.box(K,0,1.858,-1.79,1.154,.006,1.592),e.box(X,0,1.862,-1.79,1.103,.005,1.54),e.box(qo,0,1.866,-1.79,1.057,.005,1.496);for(let t of Jo){for(let n=0;n<5;n++)e.bolt(t*.562,1.863,-2.56+n*.385,.009,Y);e.box(Y,.373*t,1.869,-1.238,.165,.006,.087),e.box(J,.373*t,1.875,-1.238,.126,.008,.023),e.box(q,.354*t,1.868,-2.54,.209,.014,.096)}let t=[];for(let e=0;e<=50;e++){let n=e*Math.PI/5,r=.115+e*.0047;t.push([1.294+r*Math.cos(n),1.876,-1.598+r*Math.sin(n)])}e.bend(0xb1824b,t,.023,104),e.box(Y,1.294,1.903,-1.598,.068,.014,.823);for(let t of[-1.998,-1.198])e.tube(Y,1.294,1.875,t,.061,.054),e.bolt(1.294,1.919,t,.017,J)}function xs(){let e=new Zo;ms(e);for(let t of Jo)hs(e,t),gs(e,t);ys(e),bs(e);let{screen:t,listen:n}=ls(e),r=ss(e);return r.add(t),Object.assign(r,{listen:n})}var Ss,Cs=e((()=>{cs(),fs(),Qo(),Ss=[[0,-5.9],[.18,-5.879],[.43,-5.778],[.84,-5.535],[1.2,-5.23],[1.55,-4.79],[1.83,-4.24],[2.03,-3.6],[2.154,-2.9],[2.2,-2.15],[2.2,3.65],[2.14,4.82],[2.06,5.5],[2,5.74],[1.83,5.875],[1.68,5.9]]}));function ws(e,t){e.zoom!==t&&(e.zoom=t,e.updateProjectionMatrix())}function Ts(e){return Math.atan2(Math.sin(e),Math.cos(e))}function Es(e,t,n,r,i,a){let o=Ya(e),s=xs();e.add(s);let c=matchMedia(`(prefers-reduced-motion: reduce)`),l=new P,u=new ye,d=new P,f=new P(6.84,1.15,en.entry),p=new P,m=document.createElement(`button`),h=document.createElement(`button`);m.id=`pilot`,h.id=`harbor`,h.innerHTML=`Return to pier <kbd>E</kbd>`;let g,_,v,y,b=0,x=0,ee=0,S=0,C=!1;function te(){s.position.set(en.x,an,en.z),s.rotation.set(0,0,0,`YXZ`),o(0),s.listen(0),n.survey(-1,0),g?.(-1)}te();function w(e){let t=e.position;if(_||t.x<2.82||Math.abs(t.z-en.entry)>2.92)return!1;let n=p.copy(f).project(e);return Math.abs(n.x)<.99&&Math.abs(n.y)<1&&Math.abs(n.z)<1}function ne(){let e=!!_&&!_.still;C=e,e||(b=x=0),i()}function T(e){S=e.rotation.x,ee=e.rotation.y}function E(a){No(r,c,r=>{!_&&w(a)&&(g??=Ao(e,t,n),_={seconds:r?sn[0]:0,still:r},v=a,l.copy(a.position),u.copy(a.rotation),T(a),y=void 0,b=x=0,C=!1,document.body.classList.add(`afloat`),m.hidden=!0,document.querySelector(`#encounter`).append(m,h),i())})}function D(){_&&v&&(ws(v,1),v=_=void 0,document.body.classList.remove(`afloat`),m.remove(),h.remove(),te())}function re(){if(!v||!_)return;let e=_.seconds>=43.08;v.position.copy(l),v.rotation.copy(u),D(),e&&a(),i()}function ie(){if(!_)return;let e=sn.find(e=>e>_.seconds);if(!_.still||e===void 0)return re();_.seconds=e,b=x=0,i()}yt(h,re,r),yt(m,()=>_?.still?ie():ne(),r),r.addEventListener(`abort`,D,{once:!0}),document.addEventListener(`visibilitychange`,()=>{y=void 0},{signal:r}),c.addEventListener(`change`,()=>{_&&c.matches&&(_.still=!0,C=!1,i())},{signal:r});function ae(e){if(!_)return;let t=performance.now(),r=y===void 0||_.still||document.hidden?0:Math.max(0,(t-y)*.001);y=t;let i=_.seconds+=r;if(i>=84)return re();let a=rn(i),{x:c,z:f,yaw:p}=Qt(i),v=Yt(i,e.aspect),te=a*(.058*Math.sin(2.3*i)+.034*Math.sin(3.01*i)),w=a*.009*Math.sin(i*1.83);s.position.set(c,an+te,f),s.rotation.set(w,p,.016*a*Math.cos(i*1.34),`YXZ`),o(i),s.listen(i);let ne=an*Jt(i,2.5,4)*(1-Jt(i,80,81.9));n.survey(i,ne).launch.set(c,f,p,$t(i)),g(i),d.set(0,3.47,-v.forward).applyQuaternion(s.quaternion).add(s.position),on(i,l,d,e.position);let E=e.rotation.y-ee,D=e.rotation.x-S;Math.abs(E)+Math.abs(D)>1e-5&&(C=!1);let ie=C?Math.exp(-5*r):1;b=Ts(b+E)*ie,x=Ve.clamp(x+D,-1.04,1.15)*ie;let ae=Jt(i,0,1.28)*(1-Jt(i,80.72,84)),oe=1-Jt(i,80.72,84),se=i<4?-1.25:1.58,O=se+Ts(u.y-se);e.rotation.set(Ve.clamp(Ve.lerp(u.x,v.pitch+w*.33,ae)+x*oe,-1.15,1.48),Ve.lerp(O,v.yaw,ae)+b*oe,0,`YXZ`),ws(e,v.zoom),T(e);let k=_.still&&i<sn[sn.length-1];m.hidden=_.still?!k:Math.abs(b)+Math.abs(x)<.045;let ce=k?`Next view`:`Follow the view`;m.textContent!==ce&&(m.textContent=ce),h.querySelector(`kbd`).hidden=k}return{ready:w,board:E,next:ie,leave:re,update:ae,reset:D,get clock(){return _}}}var Ds=e((()=>{N(),bt(),tn(),to(),jo(),Po(),Cs()}));async function Os(e,n,i,a=!1){let o=st(i);o.fog=new ve(1266026,.0034);let s=new Ce(9820671,1.3);s.position.set(-4,10,6);let c=new de(Ut,105,31);c.position.set(0,7,-21),o.add(s,c,new he(0xaadfff,7688824,1.7)),i.throwIfAborted();async function l(){await new Promise(requestAnimationFrame),i.throwIfAborted()}let u=jt(o);await l();let d=Tt(o);await l();let f=-1,p=new De().load(Nt,()=>{f>=0&&!i.aborted&&n()}),m=a?[]:void 0,h=Dt(o,p,m);m&&await ee(m,l),await l();let g=Aa(o,e,!1,!0).update;a&&await l();let _=It(o,e,i,!0);await l();let v=Mn(o),y=Fr(o),b=document.querySelector(`h1`);await l();let x=hn(o),S=Dn(o);a&&await l();let C=ht(o,new P,[{x:-4.72,z:22,yaw:-1.4,height:1.02,coat:2572390,accent:0xf35944,gear:`umbrella`},{x:-4.43,z:20.21,yaw:-.94,height:.94,coat:0x9f4331,accent:0xffac45,gear:`pack`},{x:4.87,z:18.21,yaw:1.8,height:1.03,coat:4613498,accent:1154720,gear:`umbrella`},{x:5.07,z:16.42,yaw:1.81,height:.96,coat:0xd78737,accent:0xc24a32,gear:`phone`},{x:-2.64,z:7.25,yaw:-1.97,height:1.05,coat:3760222,accent:0xf09131,gear:`umbrella`,walk:[0,9.54,7.2]},{x:-4.76,z:9.04,yaw:-1.5,height:.98,coat:7881306,accent:0xace2e4,gear:`cap`},{x:3.67,z:-10,yaw:1.39,height:1,coat:8923462,accent:2666184,gear:`pack`,walk:[0,13,2]},{x:-4.32,z:-6.5,yaw:-2,height:1.01,coat:3302243,accent:0xd23569,gear:`umbrella`},{x:-4.62,z:-8.29,yaw:-.73,height:.93,coat:6769987,accent:0xe0a458,gear:`cap`},{x:-3.99,z:-17,yaw:2.85,height:1.01,coat:2311259,accent:0xc14b28,gear:`phone`},{x:4.96,z:-17.73,yaw:2.8,height:1,coat:9911606,accent:0xfc9d3b,gear:`umbrella`}]),te=new URLSearchParams(location.search).get(`omit`)!==`reflection`,w=Gt(()=>t(`wheel`));Bt(o,`pier`);let ne=Wa(),T=Es(o,e,_,i,n,()=>t(`watch`)),E=matchMedia(`(prefers-reduced-motion: reduce)`);E.addEventListener(`change`,n,{signal:i});let D=document.querySelector(`#board`),re=document.querySelector(`#leave`),ie=document.querySelector(`.place p`),ae=D.querySelector(`span`),oe=new P,se,O=0,k=0,ce=0,A=!1,le=r(i),ue=()=>document.body.classList.contains(`clean`);function fe(){if(!(!se||D.hidden||ue())){if(T.ready(se))return T.board(se);w.board(se.position,E.matches)&&(k=se.rotation.x,ce=se.rotation.y,se.rotation.set(E.matches?-.33:-.18,E.matches?-.43:0,0,`YXZ`),D.hidden=!0,n())}}function pe(){se&&w.aboard&&(w.leave(se.position),re.hidden=!0,n())}yt(D,fe,i),yt(re,pe,i),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.ctrlKey||e.metaKey||(e.code===`KeyE`&&!ue()&&(T.clock?T.next():w.aboard?pe():fe()),e.code===`Escape`&&(T.leave(),pe()))},{signal:i});function me(){le.clear(),w.reset(),T.reset(),O=0,A=!1,D.hidden=re.hidden=!0,ne.reset()}function ge(e,t){le.update(t,E.matches),se=e,E.matches||(O+=t),!w.aboard&&!T.clock&&(e.position.y=1.62+Cn(e.position.z));let n=w.advance(e.position,t,E.matches);A&&!w.aboard&&e.rotation.set(k,ce,0,`YXZ`),A=w.aboard,T.update(e),e.updateMatrixWorld(),oe.set(0,1.56,-22).project(e);let r=!A&&T.ready(e),i=r||!T.clock&&w.ready(e.position)&&Math.abs(oe.x)<.96&&Math.abs(oe.y)<.96&&oe.z>-1&&oe.z<1;D.hidden===i&&(D.hidden=!i),re.hidden===A&&(re.hidden=!A);let a=r?`Board Night Watch`:E.matches?`View from the top`:`Ride the Great Wheel`;ae.textContent!==a&&(ae.textContent=a),D.classList.toggle(`boat`,r),document.body.classList.toggle(`counter`,i||A||!!T.clock);let o=!A&&e.position.z>44,s=o?`Pike Hillclimb`:`Pier 57`;b.textContent!==s&&(b.textContent=s);let c=o?e.position.z>70?`WESTERN AVENUE`:`ALASKAN WAY`:e.position.z<0?`GREAT WHEEL`:`ELLIOTT BAY`;return ie.textContent!==c&&(ie.textContent=c),_e(e,n,!1),S(e,O,E.matches),ne.update(e,A,O,T.clock),T.clock?!T.clock.still:!E.matches||w.moving}function _e(e,t,n){u(t,O),d(O),_.update(O),g(O,e.position),v(O),x(O),y(O),C(O,0,e),h(O,A||n,E.matches,n)}let j=new P(0,0,-10);return{scene:o,sound:ne,sendOff:le.sendOff,get afloat(){return!!T.clock},overCity(e,t){O+=t,_e(e,w.advance(j,t,E.matches),!0)},update:ge,reset:me,constrain(e,t,n){w.aboard||T.clock||wn(e,t,n)||w.constrain(e,t,n)},reflect(e,t,n){_(e,t,O,n||f!==p.version,te),f=p.version}}}e((()=>{n(),Sn(),On(),Vn(),En(),Wr(),at(),N(),bt(),Ba(),Pt(),Vt(),mt(),zt(),Wt(),Ot(),se(),Rt(),At(),Ht(),qa(),Ds()}))();export{Os as pier};