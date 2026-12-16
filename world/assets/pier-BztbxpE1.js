import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{t}from"./cab-departure-NhD3cj31.js";import{$ as n,A as r,B as i,D as a,E as o,F as s,G as c,H as l,I as u,J as d,K as f,L as p,M as m,N as h,O as g,P as _,Q as v,R as y,T as b,U as x,V as S,W as C,X as w,Y as T,Z as ee,b as te,et as ne,h as re,j as E,k as D,m as ie,n as ae,q as oe,t as se,tt as O,x as ce,z as le}from"./shoppers-D0KyXyFw.js";import{$t as k,At as ue,B as de,Ct as fe,E as pe,Et as me,F as he,Ft as ge,Ht as _e,I as ve,It as ye,Jt as A,K as be,Lt as j,M as xe,P as M,Pt as Se,R as Ce,Tt as N,Ut as we,Xt as Te,Yt as Ee,_ as P,at as De,b as F,bt as Oe,c as ke,ct as I,dt as Ae,en as L,f as je,j as R,lt as Me,m as Ne,qt as Pe,r as z,rn as Fe,s as Ie,st as Le,tn as Re,u as ze,w as Be,wt as Ve,y as He,yt as Ue,z as We}from"./three-BftFOo3i.js";import{a as Ge,c as Ke,d as qe,f as Je,i as Ye,l as Xe,n as Ze,o as Qe,r as $e,t as et}from"./street-projectors-BBoL0QS4.js";import{r as B,t as V}from"./stallProps-CFosH0XS.js";import{a as tt,c as nt,d as rt,f as it,i as at,l as ot,n as st,r as ct}from"./tower-lots-CRWnWtWX.js";import{i as lt,l as ut,r as dt,u as ft}from"./index-DMT08buP.js";import{C as pt,S as mt,c as ht,h as gt,i as _t,m as vt,n as yt,r as bt,s as xt,t as St}from"./shops-DefMsH4m.js";import{n as Ct,t as wt}from"./blade-eZRTkFNV.js";import{_ as Tt,m as Et,u as Dt}from"./journey-COv00c3o.js";import{a as Ot,c as kt,d as At,f as jt,i as Mt,l as Nt,n as Pt,o as Ft,r as It,s as Lt,t as Rt,u as zt}from"./wheel-lights-BhFZepkk.js";import{n as Bt,t as Vt}from"./work-lights-CD_F3GrB.js";import{n as Ht,o as Ut}from"./venues-DtFd4Tt9.js";import{a as Wt,i as Gt,n as Kt,o as qt,r as Jt}from"./ad-light-DSkuTZby.js";import{n as Yt,t as Xt}from"./ParametricGeometry-BamUdO6_.js";function Zt(e){let t=lt();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.clay={value:t},e.vertexShader=`varying vec3 gate; varying float vertical;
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
    #include <opaque_fragment>`)}}function Qt(e){let t=document.createElement(`canvas`);t.width=1536,t.height=1024;let n=t.getContext(`2d`);n.fillStyle=`#0d1c26`,n.fillRect(0,0,1536,1024),n.textAlign=`center`,n.textBaseline=`middle`;let r=`#fff0c4`,i=`#50ffdd`,a=`#ff5a40`;function o(e,t,i,a,o,s=r){n.font=`900 `+a+`px Arial,sans-serif`,n.fillStyle=s,n.fillText(e,t,i,o)}function s(e,t,r,i){n.beginPath(),n.fillStyle=i,n.arc(e,t,r,0,Math.PI*2),n.fill()}n.save(),n.shadowColor=a,n.shadowBlur=24;for(let e=0;e<2;e++)o(`P O S T     A L L E Y`,768,103,156,1238);for(let e of[73,1463])s(e,96,40,a),s(e,96,32,`#21111e`),o(`↑`,e,93,66,66);n.restore(),n.fillStyle=`#faaf55`,n.fillRect(0,192,512,832),s(256,584,207,`#bd3826`);for(let e=0;e<17;e++)n.fillStyle=`#faaf55`,n.fillRect(34,602+e*13,444,1+e*.44);n.save(),n.translate(228,564),n.rotate(-.39),n.fillStyle=`#142637`,n.fill(new Path2D(`M-179 12 Q-152 -69 -28 -63 L24 -106 L43 -95 L45 -54 Q137 -29 159 -12 L242 -50 Q205 -2 235 49 L159 17 Q91 57 61 48 L15 80 L15 48 Q-96 72 -179 12`)),s(-129,-18,8,r);for(let e=-89;e<=107;e+=14)s(e,-37+Math.abs(e)*.187,3.6,`#76b3a0`);n.restore(),o(`WILD`,256,294,132,431,`#142637`),o(`KING SALMON`,256,846,72,456,`#142637`),o(`P I K E    P L A C E    F I S H`,256,941,30,430,`#822f21`),n.strokeStyle=`#b78455`,n.lineWidth=6,n.strokeRect(531,211,474,794),o(`H I L L C L I M B`,768,283,42,436),n.lineWidth=10,n.strokeStyle=i,n.beginPath(),n.moveTo(608,407),n.lineTo(608,648),n.lineTo(661,701),n.lineTo(661,864),n.stroke();for(let[e,t]of[`MARKET`,`POST ALLEY`,`LOOKOUT`,`PIER 57`].entries()){let n=408+e*152;s(e>1?661:608,n,23,e===1?a:i),s(e>1?661:608,n,12,`#122639`),o(t,835,n,42,252,e===1?`#ff916e`:r)}o(`P I K E   P L A C E`,1280,263,46,470,i),o(`MARKET`,1280,383,105,478),o(`←`,1280,538,203,456,r),n.fillStyle=`#8b2e1a`,n.fillRect(1024,663,512,361),o(`P O S T`,1280,738,92,463),o(`ALLEY`,1280,884,136,463),o(`M A R K E T   L E V E L`,1280,980,29,451);let c=new je(t);c.colorSpace=ge,c.anisotropy=4;let l=[],u=[],d=[];function f(e,t,n,r,i,a,o,s,c){let f=l.length/3;for(let d of[-.5,.5])for(let f of[-.5,.5])l.push(e+f*r,t+d*i,n),u.push((a+s/2+f*(s-5))/1536,1-(o+c/2-d*(c-5))/1024);d.push(f,f+1,f+3,f,f+3,f+2)}f(0,3.267,3.591,5.91,.65,0,0,1536,192),f(-3.139,1.517,.101,1.092,1.764,0,192,512,832),f(3.139,1.517,.101,1.092,1.764,512,192,512,832),f(.687,1.262,-7.285,1.71,1.521,1024,192,512,466),f(-.602,2.647,-4.89,1.29,.89,1024,663,512,361);let p=new ze;p.setAttribute(`position`,new R(l,3)),p.setAttribute(`uv`,new R(u,2)),p.setIndex(d),e.add(new I(p,new Me({map:c})))}function $t(e){let t=new M;t.name=`Post Alley passage`,t.position.set(0,8,103),t.rotation.y=Math.PI,e.add(t);let n=new ye;Ye(n);let r=n.getObjectByName(`Public Market Center`);r.position.set(0,9.47,.14),r.rotation.y=0,t.add(r);let i=new V,a=new V,o=new V,s=new rt,l=i.box.bind(i,7616300),u=a.box.bind(a),d=o.box.bind(o),f=new F(.27,1,1,12),p=new F(1,1,1,10);function m(e,t,n,r){u(H,e,(r+t)/2,n,.027,r-t,.027),a.shape(f,H,e,t+.098,n,.209,.158,.209),a.shape(p,tn,e,t+.012,n,.215,.034,.215),o.shape(p,an,e,t-.024,n,.152,.048,.152),o.shape(p,rn,e,t-.086,n,.072,.117,.072),s.add(e,t-.126,n,0xf47a27,.788)}function h(e,t,n,r){u(H,e,t,.051,n,1.71,.102);let i=r?[0xffcd74,0x9d5033,0xba6227,7946295]:[2244954,1453113,1323070,1590358];for(let r=0;r<6;r++){let a=e+n*(r-2.5)/6;for(let o=0;o<3;o++){let s=i[(r*r+o+Math.floor(e*e))%4];d(s,a,t+(o-1)*.51,.112,n/6-.023,.485,.024)}r%2==0&&u(en,a+n/12,t,.126,.046,1.62,.07)}for(let r of[-1,1])u(nn,e,t+r*.865,.113,n+.23,.091,.209)}function g(e){e>0?l(e*6.425,3.271,-4.6,9.15,6.542,9.2):(l(-6.425,3.271,-2.82,9.15,6.542,5.64),l(-6.425,5.082,-7.42,9.15,2.92,3.56),l(-6.425,1.811,-8.285,9.15,3.622,1.83));for(let t=0;t<3;t++)h(e*(4.93+t*2.37),5.21,2.126,t===+(e<0));h(e*1.669,5.21,2.93,!0);for(let t of[6.16,9.36])h(e*t,1.952,2.71,t<8);for(let t of[4.45,7.36,10.78]){u(H,e*t,3.25,.079,.127,6.5,.152);for(let n of[.38,2.79,4.04,6.31])u(tn,e*t,n,.098,.161,.085,.195)}for(let t of[2.287,4.036]){a.shape(p,nn,e*t,1.997,.094,.068,3.994,.068);for(let n of[.22,1.95,2.76,3.92])a.shape(p,tn,e*t,n,.094,.084,.061,.084)}let t=4.036*e;a.shape(p,H,t,1.137,.168,.056,.097,.056,0,Math.PI/2),a.shape(new A(.112,.016,6,18),0xb42e25,t,1.137,.222);for(let e=0;e<3;e++)u(0xa62e19,t,1.137,.222,.224,.014,.017,e*Math.PI/3);u(H,e*3.139,1.517,.047,1.217,1.913,.094);for(let t of[-1,1])u(tn,e*3.139+.578*t,1.517,.115,.038,1.85,.069);u(en,e*3.139,2.505,.113,1.28,.087,.224),d(rn,e*3.139,2.458,.166,1.136,.025,.093),s.add(e*3.139,2.42,.169,0xb46024,.408,1.81),u(H,e*1.961,1.799,.074,.219,3.598,.148),d(on,e*1.91,1.504,.154,.033,2.694,.019)}g(-1),g(1),u(en,0,-4.32,-4.59,22,8.602,9.19),l(0,5.082,-4.6,3.7,2.92,9.2),l(0,1.811,-8.285,3.7,3.622,1.83),u(H,0,6.579,-4.526,22.47,.198,9.64),u(nn,0,6.706,-4.552,22.55,.093,9.771),u(H,0,4.157,.122,21.98,.109,.322),u(tn,0,4.238,.099,22.1,.052,.257),l(0,-.032,-3.7,3.71,.064,7.4);for(let e=0;e<13;e++)u(H,0,.003,-.181-e*.027,3.46,.006,.013);for(let e of[-1,1]){let t=e<0?5.64:7.198;for(let n of[.141,1.065,3.087])u(nn,1.793*e,n,-t/2,.092,.093,t);for(let t=0;t<(e<0?4:5);t++){let n=-.74-1.413*t;u(en,1.794*e,1.808,n,.112,3.616,.192),d(rn,1.729*e,.247,n,.028,.212,.109),s.add(1.703*e,.246,n,0xd45a0b,.47),u(H,.922*e,3.478,n,1.854,.228,.198)}}for(let e of[-1.286,-3.536,-6.471])m(0,2.964,e,3.63);u(H,-.602,2.647,-4.96,1.358,.959,.135);for(let e of[-1,1])u(tn,-.602+e*.465,3.31,-4.96,.03,.443,.03);u(en,.687,1.262,-7.336,1.838,1.653,.095),u(H,0,3.649,1.737,7.19,.133,3.733,0,.141);for(let e=-6;e<=6;e++)u(nn,e*.578,3.718,1.737,.057,.09,3.721,0,.141);for(let e of[-1,1])u(en,e*3.558,3.624,1.743,.098,.233,3.669,0,.141),u(H,e*3.47,4.56,1.76,.051,.051,4.126,0,.526),u(tn,e*3.47,5.574,.118,.224,.227,.187),m(e*2.54,2.951,2.215,3.621);u(H,0,3.268,3.465,7.241,.784,.244);for(let e of[2.898,3.651])u(tn,0,e,3.501,7.277,.062,.244),d(rn,0,e,3.63,7.158,.019,.019);let _=new V;for(let e of[-1,1])for(let t of[-1,1])_.box(on,e*3.273+t*.117,3.271,3.607,.054,.354,.028,t*.741);let v=_.mesh(t,!0);return v.name=`Market passage indicators`,Zt(i.mesh(t).material),c(a.mesh(t).material,`metal`),o.mesh(t,!0),s.attach(t),Qt(t),e=>{v.material.color.setScalar(.69+.28*Math.cos(e*2.37))}}var H,en,tn,nn,rn,an,on,sn=e((()=>{C(),z(),$e(),B(),it(),dt(),H=2175037,en=3232355,tn=0xbb7946,nn=8933431,rn=0xffa74a,an=0xffecc5,on=5832679}));function cn(e){return 4*(De.clamp((e-53)/18,0,1)+De.clamp((e-78)/18,0,1))}function ln(e,t,n){if(e.z<=35.85&&n<=35.85)return!1;let r=e=>e<=35.85?1/0:un.find(([,t])=>e<=t)[2];if(n=Math.min(n,102.3),Math.abs(e.x)>r(n)&&(n=e.z),n<=35.85)return e.z=n,e.x=De.clamp(t,-5.7,6.25),!0;let i=r(n);return e.x=De.clamp(t,-i,i),e.z=n,!0}var un,dn=e((()=>{z(),un=[[35.85,44.8,2.94],[44.8,52.2,8],[52.2,71.55,3.45],[71.55,77.45,4.8],[77.45,96.55,3.45],[96.55,102.3,4.18]]}));function fn(e){let t=new ye,n=se(t,new L,[{x:-5.91,z:72.47,yaw:2.74,height:1.02,coat:2705270,accent:0xf24453,gear:`umbrella`},{x:-5.64,z:73.92,yaw:2.21,height:.96,coat:9917502,accent:0xffaf3d,gear:`phone`},{x:5.83,z:72.77,yaw:-2.87,height:.98,coat:1472374,accent:7663308,gear:`umbrella`},{x:5.72,z:74.44,yaw:-2.54,height:1.05,coat:0xbb6c31,accent:0xd33f55,gear:`pack`}]),r=t.getObjectByName(`shoppers`);r.position.y=4;for(let e of r.children)e instanceof de&&(e.frustumCulled=!0,e.boundingSphere=new _e(new L(0,1,73.5),7.4));e.add(r);let i=new de(new ke(.14,.064,.52),new Me,36),a=new P,o=new Le().makeRotationX(-Math.atan2(4,18));for(let e=0;e<36;e++){let t=70.5-Math.floor(e/2);i.setMatrixAt(e,o.setPosition(e%2?3.88:-3.88,cn(t)+1.1,t))}e.add(i);let s=-1,c=!1;return(e,t,r)=>{let o=e.position.z>=71&&e.position.z<=78;(t<s||!o)&&(s=-1),o&&!c&&(s=t),c=o,n(t,0,e);for(let e=0;e<36;e++){let n=s<0?0:(t-s)*7-Math.floor(e/2),o=r||s<0?.34:.22+.78*Math.exp(-n*n*.35);i.setColorAt(e,a.setHex(e%2?0xffbe47:6945535).multiplyScalar(o))}i.instanceColor.needsUpdate=!0}}var pn=e((()=>{z(),ae(),dn()})),mn,hn=e((()=>{mn=`uniform sampler2D grain;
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
`}));function gn(){let e=[],t=[],n=[];function r(r,i,a,o,s,c,l,u,d){let f=e.length/3;for(let n of[0,1])for(let f of[0,1])e.push(r+a*f+u*n,s+c*f+l*n,i+o*f),t.push(d,n);n.push(f,f+1,f+3,f,f+3,f+2)}function i(r,i,a){let o=new ze;o.setAttribute(`position`,new R(e,3)),o.setAttribute(`details`,new R(t,2)),o.setIndex(n);let s=new I(o,a);s.name=i,r.add(s)}return{strip:r,mesh:i}}function _n(e){let t=gn(),n=gn(),r=new V,i=new V,a=new rt,o=new Te(lt()),s=new Te(0),c=r.box.bind(r),l=i.box.bind(i),u=new F(.72,1,1,8),d=new Oe,f=new F(1,1,1,8),p=511,m=()=>((p=Math.imul(1664525,p)+0x3c6ef35f)>>>0)/4294967296;function h(e,t,n){c(yn,e,t+.265,n,.332,.53,1.81),c(U,e,t+.055,n,.34,.11,1.84),c(U,e,t+.535,n,.298,.03,1.77);for(let r of[-1,1])c(vn,e+r*.163,t+.535,n,.025,.055,1.83),l(Sn,e+r*.168,t+.424,n,.011,.022,1.54);for(let i=0;i<9;i++)for(let a=0;a<7;a++){let o=.13+m()*.25,s=[7578178,3501131,4292450,6864519][(i+a)%4],c=(m()-.5)*.52;r.shape(d,s,e+.065*(m()-.5),t+.5+o*.85,n+.179*(i-4),.024,o,.043,c,(m()-.5)*1.42)}}function g(e,t,n,o){let s=o?2.96:1.46;r.shape(f,U,e,t+s*.5,n,.078,s,.078),r.shape(f,yn,e,t+.13,n,.123,.26,.123);for(let i of[.26,s-.07,s-.38])r.shape(f,vn,e,t+i,n,.094,.042,.094);let l=t+s+.156;i.shape(f,Cn,e,l,n,.103,.372,.103);for(let t of[-1,1])c(U,e+t*.104,l,n,.017,.39,.024);r.shape(u,U,e,l+.21,n,.165,.067,.165),i.shape(f,bn,e,l+.174,n,.145,.021,.145),a.add(e,l,n,0xd8712c,.934)}function _(e,t,a,o,s){let u=a!==0,d=cn(t),f=cn(t+o)-d,p=Math.abs(a+o),m=Math.hypot(p,f),h=-Math.atan2(f,p),g=Math.ceil(p/1.96);n.strip(e,t,a,o,d+.205,f,.801,0,Number(u));for(let n=0;n<=g;n++){let r=n/g,i=e+a*r,u=d+f*r,p=t+o*r;c(U,i,u+.536,p,.084,1.072,.084),c(vn,i,u+.186,p,.114,.192,.114),c(yn,i,u+.961,p,.094,.062,.094),l(s,i,u+.843,p,.089,.093,.089)}let _=e+a/2,v=d+f/2,y=t+o/2;function b(e,t,n,r,i){e.box(t,_,v+n,y,u?m:r,i,u?r:m,0,h)}b(r,U,.047,.202,.29),b(r,vn,.191,.175,.038),b(i,s,.12,.209,.028),b(r,yn,1.046,.093,.074),b(i,s,1.007,.096,.021)}function v(e){let n=cn(e),i=cn(e+18)-n;t.strip(-4,e,0,18,n,i,0,5.6,1);let a=.75;for(let n=0;n<24;n++){let r=e+a*n,i=cn(r+a*.5);t.strip(1.6,r,0,a,i,0,0,2.4,2),c(U,2.8,i-.194,r+a*.5,2.4,.364,a),c(yn,2.8,i-.016,r-.004,2.4,.032,.008);for(let e of[1.93,3.56])l(Sn,e,i-.056,r-.004,.39,.029,.012)}c(U,2.8,n+i-.134,e+18+.012,2.4,.26,.024);for(let t of[-1,1]){let a=-Math.atan2(i,18),o=Math.hypot(18,i);_(t*3.88,e,0,18,t>0?Sn:xn),c(U,t*3.805,n+i/2-.354,e+9,.326,.469,o,0,a);for(let n=0;n<3;n++){let i=e+4+n*6,a=cn(i)-.35;r.shape(f,vn,t*3.12,a*.5-.16,i,.28,a+.32,.28),c(U,t*3.12,a-.123,i,1.27,.41,.865)}}let o=-Math.atan2(i,18);c(U,0,n+i/2-.344,e+9,7.92,.456,Math.hypot(18,i),0,o),c(U,1.6,n+i/2-.122,e+9,.018,.222,Math.hypot(18,i),0,o)}function y(e,n){let r=cn(e);t.strip(-n,e,0,7,r,0,0,n*2,0),c(U,0,r-.291,e+3.5,n*2,.558,7);for(let t of[-1,1]){let i=3.88*t,a=(n-.12)*t;_(a,e+.12,0,6.76,xn),_(i,e+.12,a-i,0,Sn),n===7&&_(i,e+6.88,a-i,0,Sn),h(t*(n-.315),r,e+1.41),h(t*(n-.315),r,e+5.59),g(t*(n-.205),r,e+3.5,n===5)}}return v(53),y(71,7),v(78),y(96,5),t.mesh(e,`Wet hillclimb paving`,new j({uniforms:{grain:o,seconds:s},vertexShader:wn,fragmentShader:mn})),n.mesh(e,`Lookout glazing`,new j({uniforms:{grain:o},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:wn,fragmentShader:Tn})),r.mesh(e).name=`Hillclimb rails and planters`,i.mesh(e,!0).name=`Hillclimb path lights`,a.attach(e),e=>{s.value=e}}var U,vn,yn,bn,xn,Sn,Cn,wn,Tn,En=e((()=>{z(),B(),it(),dt(),dn(),hn(),U=2175035,vn=7309459,yn=0xb76b42,bn=0xf4a655,xn=8388594,Sn=0xffcd7d,Cn=0xffe6b4,wn=`
 attribute vec2 details;
 varying vec2 surface;
 varying vec3 point;
 void main(){
   point=position;
   surface=details;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`,Tn=`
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
`})),Dn,On=e((()=>{Dn=`uniform sampler2D grain;
uniform sampler2D mirror;
uniform vec2 framing;
uniform float seconds;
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
`}));function kn(e){let t=e.getObjectByName(`deck`);if(!(t instanceof I&&t.material instanceof j))throw Error(`Build the pier deck before the promenade`);let n=new I(new N(380,9),new j({uniforms:t.material.uniforms,vertexShader:`
      varying vec3 point;
      varying vec4 clip;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        clip=projectionMatrix*viewMatrix*vec4(point,1.);
        gl_Position=clip;
      }`,fragmentShader:Dn}));n.name=`Alaskan Way paving`,n.position.set(2.5,-37,0),t.add(n)}function An(e){let t=document.createElement(`canvas`);t.width=1536,t.height=768;let n=t.getContext(`2d`);n.fillStyle=`#0c1621`,n.fillRect(0,0,1536,768),n.textAlign=`center`,n.textBaseline=`middle`;function r(e,t,r,i,a,o){n.font=i,n.fillStyle=a,n.shadowBlur=21,n.shadowColor=o,n.fillText(e,t,r),n.shadowBlur=0}n.fillStyle=`#bb7846`;for(let e of[9,179])n.fillRect(18,e,1500,4);n.strokeStyle=`#ff5c88`,n.lineWidth=5;for(let e=0;e<20;e++){let t=e*Math.PI/10,r=620+71*Math.cos(t),i=96+71*Math.sin(t);n.beginPath(),n.moveTo(620,96),n.lineTo(r,i),n.stroke(),n.fillStyle=`#ffe2a3`,n.fillRect(r-5,i-5,10,10)}n.beginPath(),n.arc(620,96,66,0,2*Math.PI),n.stroke(),r(`PIER 57`,292,103,`900 118px Arial`,`#ffdc8a`,`#ff562c`),r(`GREAT WHEEL`,1101,103,`900 102px Arial`,`#fff0dc`,`#278bff`);for(let e=0;e<2;e++){let t=192+e*192,i=e===0?`#5affdd`:`#ffd692`;n.strokeStyle=i,n.lineWidth=5,n.strokeRect(12,t+12,902,168),n.lineWidth=12,n.beginPath(),n.moveTo(90,t+149),n.lineTo(90,t+45),n.moveTo(47,t+88),n.lineTo(90,t+45),n.lineTo(133,t+88),n.stroke(),r(e===0?`P I K E   S T R E E T   H I L L C L I M B`:`E L L I O T T   B A Y`,528,t+52,`bold 30px monospace`,i,i),r(e===0?`PIKE PLACE`:`PIER 57`,528,t+121,`bold 86px Arial`,`#ffeede`,i)}n.fillStyle=`#5affdd`,n.beginPath(),n.arc(1135,254,31,0,2*Math.PI),n.fill(),n.strokeStyle=`#5affdd`,n.shadowColor=`#36ffd1`,n.shadowBlur=13,n.lineWidth=30,n.lineCap=`round`,n.lineJoin=`round`,n.beginPath(),n.moveTo(1053,371),n.lineTo(1127,311),n.lineTo(1184,324),n.lineTo(1188,371),n.moveTo(1127,311),n.lineTo(1104,398),n.lineTo(1138,433),n.lineTo(1138,518),n.moveTo(1104,398),n.lineTo(1069,451),n.lineTo(1023,466),n.stroke(),r(`WALK`,1100,552,`bold 34px monospace`,`#e7fff3`,`#36ffd1`),n.strokeStyle=`#fb4663`,n.shadowColor=`#ff2c46`,n.lineWidth=13,n.beginPath();for(let e=0;e<=8;e++){let t=(e+.5)*Math.PI/4;n.lineTo(1380+137*Math.cos(t),374+137*Math.sin(t))}n.stroke(),r(`STOP`,1380,378,`bold 72px Arial`,`#fff0d7`,`#fb4663`),r(`W  A  T  E  R  F  R  O  N  T     /     2  0  9  9`,465,620,`bold 27px monospace`,`#ffb260`,`#de5942`),r(`ALASKAN WAY`,465,706,`bold 95px Arial`,`#e1fbff`,`#30c8ea`);for(let e=0;e<2;e++){let t=1110+e*268;n.fillStyle=`#166168`,n.fillRect(t-119,583,238,174),r(e?`S  /  02`:`N  /  01`,t,646,`bold 43px monospace`,`#e9ffff`,`#5dffc5`),r(`TERMINUS`,t,713,`bold 30px monospace`,`#82ffda`,`#399fa3`)}let i=new je(t);i.colorSpace=ge;let a=[],o=[],s=[];function c(e,t,n,r,i,c,l,u,d,f){let p=a.length/3;for(let s of[-.5,.5])for(let p of[-.5,.5])a.push(e+r*p*Math.cos(c),t+i*s,n-r*p*Math.sin(c)),o.push((l+d/2+(d-4)*p)/1536,1-(u+f/2-(f-4)*s)/768);s.push(p,p+1,p+3,p,p+3,p+2)}c(.15,4.11,37.275,8.39,1.04,0,0,0,1536,192);for(let e of[-1,1]){let t=e>0,n=48.5-e*4.103,r=t?0:Math.PI;c(e*5.75,2.92,n,2.94,.612,r,0,t?384:192,926,192);let i=n-e*.274;c(e*5.75,2.92,i,2.94,.612,r+Math.PI,0,576,926,192);for(let e of[-1,1]){let a=e*(t?3.94:4.44);c(a,2.03,n,.504,.653,r,955,192,283,388),c(a,2.03,i,.504,.653,r+Math.PI,955,192,283,388)}c(e*8.676,1.77,48.5+e*2.05,.53,.53,e*Math.PI/2,1240,234,283,283),c(e*8.424,1.77,48.5+e*2.05,.576,.42,-e*Math.PI/2,t?988:1256,581,244,178)}let l=new ze;l.setAttribute(`position`,new R(a,3)),l.setAttribute(`uv`,new R(o,2)),l.setIndex(s),e.add(new I(l,new Me({map:i})))}function jn(e){let t=new V,n=1057585;t.soft(2325120,0,1.15,0,6.74,1.52,2.48),t.soft(n,0,1.83,0,6.62,1.82,2.54),t.soft(5545378,0,2.52,0,6.46,.54,2.5),t.box(W,0,2.82,0,4.19,.16,1.94);for(let e of[-1,1]){t.box(n,e*3.238,1.7,0,.22,1.22,2.05),t.box(3298664,e*3.384,1.75,0,.018,.94,1.86),t.box(n,e*3.394,1.75,0,.014,.957,.054),t.box(2503750,e*3.395,1.419,0,.014,.101,1.88),t.box(n,e*3.364,2.404,0,.018,.284,1.52);for(let n=0;n<12;n++){let r=[3,2,1,3,1,2,3,1,3,3,2,3][n];for(let i=0;i<r;i++)t.box(Ln,e*3.385,2.357+i*.052,(n-5.5)*.11,.014,.038,.081)}for(let n of[-1,1])t.box(8771281,e*3.394,2.164,n*.478,.014,.031,.835),t.box(2306627,e*3.394,1.621,n*.525,.014,.247,.29),t.box(1451577,e*3.394,1.808,n*.525,.014,.154,.153),t.box(0xefe3b2,e*3.417,1.04,n*.883,.023,.268,.173),t.box(In,e*3.365,2.385,n*.893,.018,.036,.182);t.box(In,0,.56,1.22*e,5.22,.059,.088),t.box(2316127,e*3.32,.66,0,.122,.41,1.97),t.box(In,e*3.386,.724,0,.025,.078,1.85);for(let n of[-1,1])t.box(zn,e*3.388,.98,n*.855,.06,.127,.231),t.box(0xbb6747,e*3.36,1.34,n*1.11,.032,.62,.048),t.box(Nn,e*2.14,.257,n*.78,1.71,.395,.44),t.box(4500911,e*2.14,.27,n*1.011,1.53,.043,.025);for(let n=0;n<6;n++){let r=(n-2.5)*.97;t.box(9461323,r,1.83,e*1.27,.89,1.01,.032),t.box(0xffdf9c,r,2.04,e*1.287,.87,.5,.017),t.box(0xf98d45,r,1.57,e*1.287,.87,.34,.017),n%3&&(t.box(2565178,r,1.53,e*1.308,.52,.44,.034),t.box(3617089,r+.065,1.862,e*1.308,.278,.273,.034))}}let r=t.mesh(new M,!0),i=new de(r.geometry,r.material,2);i.name=`Harbor shuttles`,i.boundingSphere=new _e(new L(0,1.48,48.5),92),e.add(i);let a=new Le;return e=>{for(let t=0;t<2;t++){let n=.5-.5*Math.cos((e+t*19)*Math.PI/23),r=13.9+71*De.smoothstep(n,.076,1);i.setMatrixAt(t,a.makeTranslation((t?1:-1)*r,0,48.5))}i.instanceMatrix.needsUpdate=!0}}function Mn(e){kn(e),An(e);let t=new V,n=new V,r=new rt,i=t.box.bind(t),a=n.box.bind(n),o=57,s=()=>((o=Math.imul(o,1664525)+0x3c6ef35f)>>>0)/4294967296,l=new He(1,1,4);function u(e,r){i(W,e,.34,r,3.43,.68,.46),i(Fn,e,.48,r,3.47,.035,.474),i(Pn,e,.68,r,3.49,.078,.496),i(1384482,e,.72,r,3.38,.021,.392),a(Ln,e,.138,r,3.38,.042,.483);for(let a=0;a<13;a++){let o=(a-6)*.249;i(Nn,e+o,.317,r,.072,.606,.48);for(let n=0;n<10;n++){let i=.27+s()*.41,a=[2384458,4031579,0x9baf57,5547650][n%4];t.shape(l,a,e+o+s()*.17-.085,.66+i*.5,r+s()*.24-.12,.034,i,.046,s()-.5,.63*s()-.315)}for(let t=0;t<3;t++){let a=1.17+s()*.27,c=e+o+s()*.16-.08;i(6849346,c,(a+.72)*.5,r,.008,a-.72,.008),n.shape(l,t===0?0xd47cbd:9664181,c,a,r,.033,.227,.034)}}}for(let e=0;e<31;e++)a(zn,-4.05+e*.28,3.553,37.282,.092,.095,.068);for(let e of[-1,1]){for(let t of[-1,1]){let n=48.5+t*4.24,o=t===1?4:3.5,s=e*(o+.44),c=190-o,l=e*(190+o)/2;i(W,l,.059,n,c,.117,.418),i(Pn,l,.113,n,c,.033,.45),i(Fn,e*99.25,1.088,n,181.5,.064,.092),i(W,e*99.25,.516,n,181.5,.071,.064),i(W,e*99.25,.809,n,181.5,.052,.049);for(let t=0;t<=60;t++){let r=e*(8.5+181.5*t/60);i(W,r,.59,n,.111,1.088,.108),a(Ln,r,.981,n,.115,.063,.112)}u(6.66*e,n),i(W,s,1.39,n,.148,2.78,.146),i(Pn,s,.46,n,.27,.92,.25),a(Ln,s,.82,n,.278,.077,.258),i(Nn,s,2.03,n,.582,.75,.25),i(W,s,2.42,n,.68,.063,.461),a(In,s,2.44,n,.56,.027,.463),r.add(s,2.03,n-t*.15,3927980,.51),e===t?i(Pn,s,2.737,n,.245,.085,.234):(i(W,e*5.75,2.92,n,3.059,.686,.25),i(Pn,e*5.75,3.29,n,3.139,.056,.41),i(W,e*7.015,1.71,n,.106,1.89,.117),i(W,s+e*.436,2.646,n,.92,.11,.144),a(zn,e*5.75,2.54,n,2.8,.038,.187))}let t=e*8.55;i(W,t,.528,48.5,.184,1.058,8.35),i(Pn,t,1.078,48.5,.237,.079,8.44),i(W,t,1.4,48.5+e*2.05,.17,.7,.173),i(Nn,t,1.77,48.5+e*2.05,.216,.596,.6),a(Ln,t,2.044,48.5+e*2.05,.224,.024,.607);for(let n of[-1.28,1.28])i(Nn,t,.61,48.5+n,.49,1.22,.336),a(Rn,t,1.148,48.5+n,.496,.078,.341),r.add(t-e*.258,1.148,48.5+n,Rn,.53);for(let e=-12;e<=12;e++){let n=48.5+e*.317;i(Pn,t,.523,n,.201,.83,.059),a(Ln,t,.903,n,.212,.043,.217)}for(let t of[45.08,51.92])i(Pn,99.25*e,.025,t,181.5,.05,.27),a(Ln,99.25*e,.053,t,181.5,.009,.051)}return c(t.mesh(e).material,`metal`,.89),n.mesh(e,!0),r.attach(e),jn(e)}var Nn,W,Pn,Fn,In,Ln,Rn,zn,Bn=e((()=>{C(),z(),B(),it(),On(),Nn=1713713,W=2900563,Pn=6522519,Fn=0xbb7743,In=6158552,Ln=0xffae49,Rn=0xff364f,zn=0xffedd5}));function Vn(e,t){e.shadowColor=`#ff7737`,e.shadowBlur=t*8,O(e,`SOUND`,`carved`,`#ffe49f`,400,15,163,20,1.3);for(let t of[-1,1]){for(let r of[0,5])n(e,`#ffcb69`,r?1:2.4,400+t*102,15+r,400+t*(298-r*8),9+r);w(e,v,400+t*91,18,3.4)}let r=[74,69,70,65,28,77,70,68,59,64],i=400-(r.reduce((e,t)=>e+t,0)+54)/2;for(let[n,a]of[...`CRAB HOUSE`].entries()){let o=r[n],s=i+o/2;if(i+=o+6,a===` `)continue;let c=(s-400)/330,l=n===0||n===5,u=l?58:51;e.save(),e.translate(s,64-11*c*c-!!l),e.rotate(-.075*c),e.shadowBlur=0,O(e,a,`carved`,`#421307`,2,4,o,u,4.5),O(e,a,`carved`,`#ff923e`,.7,1.6,o,u,3.3),e.shadowBlur=t*7,O(e,a,`carved`,`#ffefb8`,0,0,o,u,1.7),e.restore()}}function Hn(e,t){e.shadowColor=`#10f9cf`,e.shadowBlur=t*9,pt(e,`Glass Tide`,266,51,520,88,`#36edc4`,11),e.shadowBlur=t*3,pt(e,`Glass Tide`,266,51,520,88,ne,7.4),e.strokeStyle=`#6cffe7`,e.lineWidth=2.7,e.beginPath(),e.moveTo(355,92),e.bezierCurveTo(435,67,475,96,530,60),e.stroke(),O(e,`CURIOS`,`club`,v,656,52,212,36,2);for(let[t,r,i]of[[577,22,5],[657,19,10],[735,22,5],[657,84,5]])n(e,ne,1.6,t-i,r,t+i),n(e,ne,1.7,t,r-i,t,r+i),w(e,ne,t,r,i*.35)}function Un(e,t){e.shadowColor=`#ff1971`,e.shadowBlur=t*10;for(let t of[-1,1])for(let n=0;n<3;n++){let r=400+t*(358+n*13);e.strokeStyle=n===1?`#ffd392`:`#ff488a`,e.lineWidth=6,e.beginPath(),e.moveTo(r,26),e.lineTo(r+13*t,50),e.lineTo(r,74),e.stroke()}O(e,`STARFISH`,`arcade`,`#dc215b`,254,54,377,62),O(e,`STARFISH`,`arcade`,`#ffe59a`,254,48,377,62),e.shadowColor=`#34e4ff`,O(e,`ARCADE`,`tube`,ne,604,51,241,44)}function Wn(e,t){e.save(),e.translate(229,49),e.rotate(-.027),e.fillStyle=`#ffcd82`,e.beginPath(),e.moveTo(-224,-39),e.lineTo(233,-39),e.lineTo(220,41),e.lineTo(-211,41),e.closePath(),e.fill(),pt(e,`Copper Kettle`,3,1,429,71,`#8e1d11`,8.8),e.restore(),e.shadowColor=`#ffa33a`;for(let t=0;t<20;t++)w(e,v,493+t*15,20-t*.48,2.4);e.strokeStyle=`#ff702e`,e.lineWidth=2.3,e.strokeRect(483,28,306,55),O(e,`FISH & CHIPS`,`tube`,`#ffad30`,636,55,286,33),e.shadowBlur=t*3,O(e,`FISH & CHIPS`,`tube`,v,636,55,286,31)}function Gn(e,t){e.fillStyle=`#9c2f23`,e.fillRect(7,7,121,86),O(e,`57`,`rail`,v,67,50,93,62,1.4),e.shadowColor=`#f99226`,e.shadowBlur=t*7;for(let t of[9,91])n(e,`#d49a61`,2.6,150,t,785);O(e,`MINERS LANDING`,`carved`,`#ffdd98`,464,51,612,51)}function Kn(e,t){e.shadowColor=`#87ffdd`,e.shadowBlur=t*5,O(e,`SALT AIR`,`cut`,`#e7ffe2`,251,50,438,58),e.strokeStyle=`#a3e6cf`,e.lineWidth=2,e.beginPath();for(let t=0;t<3;t++)e.moveTo(493+t*11,67),e.bezierCurveTo(510+t*11,50,485+t*11,46,504+t*11,30);e.stroke(),O(e,`COFFEE`,`glass`,`#c9ede2`,657,52,208,28,1)}function qn(e,t,n,r,i=!1){T(e,n,r,()=>{e.scale(n/800,r/100),i||(e.fillStyle=Yn[t],e.fillRect(0,0,800,100)),Xn[t](e,r/100)})}var Jn,Yn,Xn,Zn=e((()=>{ee(),mt(),Jn=[[0,7.95,.86,-1.23],[0,7.95,.86,-1.23],[.26,6.57,.91,-3.47],[.31,7.15,.87,-3.53],[-.52,6.23,.79,2.95],[.7,6.45,.78,-3.47]],Yn=[`#612616`,`#0c302e`,`#200f27`,`#310f17`,`#291c1b`,`#101d21`],Xn=[Vn,Hn,Un,Wn,Gn,Kn]}));function Qn(e,t){return t?[1024+e*170,768]:[1364+e%2*170,Math.floor((e-2)/2)*256]}function $n(e,t){return 1024+170*(t?e:(e-2)/2)}function er(e,t){return 128*(t?e:e-2)}function tr(e){let t=document.createElement(`canvas`),[n,r]=ar(e);t.width=n,t.height=r;let i=t.getContext(`2d`);i.textAlign=`center`,i.fillStyle=`#10171f`,i.fillRect(0,0,n,r);function a(e,t,n,r){i.save(),i.translate(0,e),i.strokeStyle=n,i.lineWidth=3,i.shadowBlur=11,i.shadowColor=n;for(let e of[10,118])i.beginPath(),i.moveTo(15,e),i.lineTo(1009,e),i.stroke();i.font=r,i.fillStyle=`#fff2ca`,i.fillText(t,512,87,972),i.shadowBlur=21,i.fillText(t,512,87,972),i.restore()}rr.forEach(([t,n,r,...a],o)=>{if(!e&&o<2)return;i.save(),i.translate(0,er(o,e)),qn(i,o,1024,128),i.restore(),(e||o%2==0)&&(i.save(),i.translate($n(o,e),0),wt(i,t,ir[o],r,170,768,o===4?`57`:``),i.restore()),i.save();let[s,c]=Qn(o,e);i.translate(s,c-768),i.strokeStyle=`#bd8959`,i.lineWidth=6,i.strokeRect(6,774,158,244),i.font=`bold 17px monospace`,i.fillStyle=r,i.fillText(`P I E R   5 7`,85,806),i.font=[`bold 26px Georgia,serif`,`italic 29px Georgia,serif`,`bold 24px monospace`,`bold 26px Arial,sans-serif`,`bold 26px Georgia,serif`,`27px Arial,sans-serif`][o],i.fillStyle=`#ffebbb`;for(let e=0;e<3;e++)i.fillText(a[e],85,849+43*e,133);i.fillStyle=r,i.fillText(`~ ✦ ~`,85,995),i.restore()}),a(er(6,e),`M I N E R S    L A N D I N G`,`#ffc059`,`bold 75px Georgia,serif`),a(er(7,e),`S E A T T L E      •      P I E R   5 7`,`#39d8ef`,`bold 70px Arial,sans-serif`);let o=new je(t);return o.colorSpace=ge,o.anisotropy=4,o}function nr(e){let[t,n]=ar(e),r=[],i=[],a=[],o=[],s=[],c=[];function l(e,s,c,l,u,d,f,p,m,h,g=!1){let _=r.length/3;for(let a of[-.5,.5])for(let o of[-.5,.5])r.push(e+l*o*Math.cos(d),s+u*a,c-l*o*Math.sin(d)),i.push((f+m*.5+(m-5)*o)/t,1-(p+h*.5-(h-5)*a)/n);(g?o:a).push(_,_+1,_+3,_,_+3,_+2)}function u(e,t,n,r,i,a=1){s.push(new Le().makeScale(r,r,r).setPosition(e,t,n)),c.push(new P(i).multiplyScalar(a))}function d(t,n){let r=Math.PI/2,[i,a,o,s]=Jn[e?0:t];l(-6.215,3.68,n-i,a,o,r,0,er(t,e),1024,128,!0);let[c,u]=Qn(t,e);return l(-6.13,1.7,n-s,.54,.83,r,c,u,170,256,!0),rr[t][2]}function f(t,n){for(let r of[-1,1]){l(-5.37,4.91,n+r*.131,1.12,4.51,r===1?0:Math.PI,$n(t,e),0,170,768,!0);for(let e of[-1.45,0,1.45])u(-5.37,4.91+e,n+r*.2,3.24,rr[t][2],.38)}}function p(t){l(-9.25,4.46,-12.16,5.14,.82,Math.PI,0,er(7,e),1024,128),l(.15,4.11,36.75,8.39,1.04,Math.PI,0,er(6,e),1024,128);let n=new ze;n.setAttribute(`position`,new R(r,3)),n.setAttribute(`uv`,new R(i,2)),n.setIndex(a.concat(o)),t.add(new I(n,new Me({map:tr(e)})));let u=new de(new N,new j({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      `}),s.length);return s.forEach((e,t)=>{u.setMatrixAt(t,e),u.setColorAt(t,c[t])}),t.add(u),e=>n.setDrawRange(0,e?a.length+o.length:a.length)}return{shop:d,blade:f,halo:u,finish:p}}var rr,ir,ar,or=e((()=>{z(),Zn(),Ct(),rr=[[`CRAB`,`SOUND  •  CRAB HOUSE`,`#ff6046`,`King crab`,`Garlic butter`,`Chowder`],[`REEF`,`GLASS  TIDE     /     CURIOS`,`#34e8ff`,`Sea glass`,`Glass floats`,`Pearls`],[`PLAY`,`STARFISH    ✦    ARCADE`,`#ff4297`,`Pinball`,`High score`,`42 570`],[`FISH`,`COPPER  KETTLE    •    FISH & CHIPS`,`#ff8642`,`Black cod`,`Halibut`,`Slaw`],[`PIER`,`57    /    MINERS  LANDING`,`#ff3c60`,`Pier 57`,`Great Wheel`,`Open late`],[`BREW`,`SALT  AIR     /     COFFEE`,`#65ebd4`,`Drip coffee`,`Sea salt`,`Mocha`]],ir=[`carved`,`tube`,`arcade`,`rail`,`rail`,`cut`],ar=e=>e?[2048,1536]:[1704,768]})),sr,cr=e((()=>{sr=`uniform sampler2D grain;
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
`}));function lr(e,t){let n=new M;n.name=t?`Glass Tide Curios`:`Sound Crab House`,n.position.set(-6.42,0,-12+(t?1.5:.5)*_r),n.rotation.y=G,e.add(n);let r=new V,i=new V,a=new V,o=new V,s=f(),c=[];function l(e,t,n,r,i){c.push([e,t,n,r,i])}function u(e,t,n,r,o=J,s=pr){i.tube(K,e,(t+4.12)/2,n,.015,4.12-t),i.tube(o,e,t+r*.65,n,.23*r,.47*r),i.shape(vr,o,e,t+.264*r,n,r,.5*r,r),i.shape(yr,Y,e,t+.046*r,n,r*1.023,.096*r,r*1.023),a.shape(yr,s,e,t,n,.97*r,.045*r,.97*r),a.shape(br,s,e,t,n,r*.38,r*.32,r*.38),l(e,t-.11*r,n,r*6,s===0xffd9a2?0xf58b2e:3529382)}function p(){function e(e,r,i=!1){let a=e.mesh(n);d(a.geometry),Array.isArray(a.material)||a.material.dispose(),a.material=new j({uniforms:{grain:{value:s},cool:{value:Number(t)},finish:{value:r}},defines:i?{GLAZING:1}:{},vertexColors:!0,transparent:i,depthWrite:!i,vertexShader:xr,fragmentShader:sr}),a.renderOrder=i?3:0}return e(r,0),e(i,1),e(o,0,!0),d(a.mesh(n,!0).geometry),c}return{root:n,timber:r,metal:i,light:a,glass:o,shade:u,flare:l,finish:p}}function ur({timber:e,metal:t,light:n},r){let i=r?mr:dr;e.box(q,-4.331666666666667,2,-2.67,.17,4,5.36),e.box(K,0,.009,-2.67,8.793333333333335,.018,5.34),e.box(K,0,4.13,-2.42,8.793333333333335,.17,5.77),t.box(X,-3.96,3.92,.52,.109,.11,1.32),t.box(X,-3.96,3.65,.47,.09,.09,.975,0,-.49),t.box(Y,-3.96,3.67,1.1,.08,.56,.08),e.box(q,0,5.54,-4.94,8.773333333333333,2.9,.12);for(let t=0;t<16;t++){let i=-4.125+t*.55;n.box(t%5==0?3679265:r?2590070:0xc4682f,i,5.49,-4.862,.48,1.88,.018),e.box(dr,i,5.54,-4.77,.54,.051,.09),t%2==0&&e.box(q,i,5.45,-2,.13,2.52,.12)}for(let n of[-1,1]){let r=n*4.277666666666667;e.box(q,r,3.51,-.115,.258,7.02,.31),e.box(i,r,5.5,-2.54,.16,2.95,4.95),t.box(X,r,.28,.041,.28,.53,.13);for(let e of[.18,.39,3.05,4.28,6.89])t.tube(Y,r,e,.129,.028,.032,0,G)}let a=4.196666666666667;t.tube(J,a,3.5,.25,.071,7);for(let e of[.24,2.96,4.1,6.63])t.tube(Y,a,e,.25,.085,.062);for(let n of[4.38,6.87])e.box(i,0,n,0,8.773333333333333,.43,.31),t.box(J,0,n+.2,.177,8.773333333333333,.04,.071);t.box(X,0,7.12,.25,8.793333333333335,.135,.82),t.box(Y,0,7.07,.622,8.793333333333335,.042,.13);for(let e=-3;e<=3;e++){let i=e*1.19;t.box(X,i,8.91,-1.89,1.16,.97,.32),n.box(r?5224110:0xb56536,i,8.91,-1.709,1.06,.81,.037);for(let e of[-.32,0,.32])t.box(X,i+e,8.91,-1.683,.032,.84,.048)}for(let e=0;e<12;e++){let n=-4+e*.72;t.box(X,n,8.07,-1.48,.052,.096,3.4,0,.435),!r&&e%3==0&&t.box(e%2?8410697:7750449,n+.35,8.1,-1.48,.661,.04,2.38,0,.435)}}var G,K,dr,q,fr,J,Y,pr,X,mr,hr,gr,_r,vr,yr,br,xr,Sr=e((()=>{z(),B(),oe(),cr(),G=Math.PI/2,K=1383716,dr=8733477,q=5320486,fr=0xbe7950,J=0xb05c30,Y=0xedac59,pr=0xffd9a2,X=3688531,mr=1468263,hr=8847328,gr=0xffab4a,_r=53/6,vr=new F(.25,1,1,22,1),yr=new F(1,1,1,14),br=new we(1,12,9),xr=`
  varying vec3 p, n, ink, eye;
  void main() {
    p=position;
    n=normal;
    ink=color;
    vec4 world=modelMatrix*vec4(position,1.);
    eye=(cameraPosition-world.xyz)*mat3(modelMatrix);
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`}));function Cr(e,t){let n=document.createElement(`canvas`),r=t?.5:1;n.width=2048*r,n.height=1536*r;let i=n.getContext(`2d`);i.scale(r,r),i.textAlign=`center`;let a=[],o=[],s=[];function c(e,t,n,r,a,o){i.fillStyle=n,i.font=t,i.fillText(e,r,a,o)}let l=`#fff1c9`;for(let e of[0,1])i.save(),i.translate(0,e*256),qn(i,e,2048,256,!0),i.restore();i.save(),i.translate(0,512),i.rotate(-.025),c(`TONIGHT`,`bold 76px Georgia,serif`,`#ffd493`,233,144,386);for(let[e,t]of[`Crab roll`,`Clam chowder`,`Hot cider`].entries())c(t,`bold italic 60px "Segoe Print", cursive`,l,229,271+e*93,403);for(let e of[177,523])i.strokeStyle=`#e7cd96`,i.lineWidth=5,i.beginPath(),i.moveTo(55,e),i.lineTo(419,e-3),i.stroke();c(`Last orders`,`italic 63px Georgia,serif`,`#ffb376`,238,624,356),c(`11:57`,`bold 91px Georgia,serif`,l,235,744,374),i.restore();for(let[e,[t,n,r]]of[[`12`,`#062142`,`#9ada47`],[`MARINERS`,`#08444c`,`#e7d596`],[`KRAKEN`,`#14253e`,`#8ed6df`]].entries()){i.save(),i.translate(540+e*310,554);for(let e of[0,12,20])i.fillStyle=e===12?r:n,i.beginPath(),i.moveTo(e,e),i.lineTo(278-e,e),i.lineTo(278-e,448-e),i.lineTo(139,612-1.55*e),i.lineTo(e,448-e),i.fill();c(`SEATTLE`,`bold 43px Arial`,r,139,99,205),e===0?c(t,`900 222px Impact, Arial`,l,139,367,186):(i.save(),i.translate(140,291),i.rotate(-Math.PI/2),c(t,`900 83px Impact, Arial`,l,0,28,315),i.restore()),c(`✦`,`bold 57px serif`,r,139,505,106),i.restore()}i.save(),i.translate(1496,545),c(`HAND BLOWN`,`bold 56px Georgia`,l,269,90,470),c(`✧`,`99px serif`,`#91dbc7`,269,195,226),c(`Repairs`,`italic bold 99px Georgia`,`#baffee`,269,310,476),c(`Welcome`,`italic 65px Georgia`,l,269,392,466),i.restore();function u({root:e},t,n,r,i,c,l,u=0){let[d,f,p,m]=t,h=a.length/3;e.updateMatrix();let g=new Le().makeRotationZ(u).setPosition(n,r,i).premultiply(e.matrix);for(let e of[0,1])for(let t of[0,1]){let n=new L((t-.5)*c,(e-.5)*l,0).applyMatrix4(g);a.push(n.x,n.y,n.z),o.push((d+p*t)/2048,1-(f+m*(1-e))/1536)}s.push(h,h+1,h+2,h+2,h+1,h+3)}function d(){let t=new ze;t.setAttribute(`position`,new R(a,3)),t.setAttribute(`uv`,new R(o,2)),t.setIndex(s);let r=new je(n);r.anisotropy=8,r.colorSpace=ge;let i=new I(t,new Me({map:r,alphaTest:.16}));return i.name=`Pier 57 · sign painting`,e.add(i),i}return{panel:u,finish:d}}var wr=e((()=>{z(),Zn()}));function Tr({metal:e,light:t,flare:n}){let r=6.07;e.shape(Fr,Ar,0,r,1.14,1.07,.59,.23),e.shape(Fr,jr,0,6.184,1.278,.86,.404,.16);for(let e=-4;e<=4;e++){let n=.27*e;t.shape(Pr,gr,.94*Math.sin(n),r+.55*Math.cos(n),1.28,.043,.043,.043)}for(let i of[-1,1]){let a=(t,n,a,o,s,c)=>{e.shape(Fr,c,i*(t+a)*.5,r+(n+o)*.5,1.136,s,.555*Math.hypot(a-t,o-n),s,Math.atan2(i*(t-a),o-n))};for(let e=0;e<4;e++){let n=1.72-.17*e,o=-.06-.17*e;a(.78-.13*e,.09-.15*e,n,o,.082,Ar),a(n,o,n+.13-.09*e,o-.56+.063*e,.074,jr),t.shape(Pr,gr,n*i,r+o,1.215,.043,.043,.043)}a(.89,.24,1.71,.46,.146,Ar),a(1.69,.46,1.49,.84,.117,jr),a(1.53,.77,1.05,1.35,.212,Ar),a(1.52,.75,.92,.85,.127,jr),e.dot(K,i*.36,6.58,1.32,.095,.102,.102),t.shape(Pr,pr,i*.36,6.6000000000000005,1.4,.054,.054,.054),n(i*.77,r,1.55,1.41,0xa32306)}}function Er(e){let{timber:t,metal:n,light:r,glass:i}=e;for(let e=-8;e<=8;e++){let n=e*.47,r=2.08-.49*Math.abs(n);t.box(e%2?dr:q,n,6.89+r*.5,.475,.466,r,.17),t.box(e%3?q:dr,n,5.66,.71,.46,2.48,.19)}for(let e=0;e<15;e++)t.box(e%4==0?0xa13a20:8924188,0,4.721+e*.172,.811,7.18,.185,.043,0,-.132);for(let e of[-1,1]){let a=-e*.466;n.box(6633258,2.01*e,8.06,-.73,4.57,.145,4.24,a),t.box(fr,2.01*e,7.91,1.32,4.6,.164,.27,a),r.box(0xff993f,2.01*e,7.924,1.471,4.58,.016,.021,a);for(let t=0;t<7;t++){let i=e*(.1+.645*t);n.box(J,i,9.159-.503*Math.abs(i),-.716,.06,.068,4.26),r.shape(Pr,pr,i,8.73-.503*Math.abs(i),1.402,.047,.047,.047)}t.box(q,e*3.68,5.65,.27,.224,2.47,1.13),t.box(fr,e*3.34,5.06,.95,1.38,.175,.19,-e*1.036);for(let t=0;t<2;t++){let a=e*(2.34+t*.61);n.box(K,a,5.71,.836,.57,1.84,.18),r.box(t===0?0xc06b29:0xffbe64,a,5.71,.934,.5,1.69,.039);for(let e of[5.27,5.87,6.27])n.box(X,a,e,.984,.53,.035,.067);i.box(0xffb26a,a,5.71,.982,.52,1.66,.015);for(let e=0;e<4;e++)n.box(J,a,6.08+e*.163,1.03,.58,.057,.11,0,.32)}for(let n of[2,3.28])t.box(fr,e*n,5.72,.978,.097,2.25,.18)}t.box(fr,0,4.53,.89,8.18,.23,.48),t.box(q,0,7.02,.761,7.8,.166,.38),n.box(X,0,4.66,.927,8.39,.076,.55),n.shape(Mr,Y,0,7.856,.69,.414,.414,.53),r.shape(Nr,0xff9148,0,7.856,.7,.382,.1,.382,0,G);for(let e of[0,G])n.box(X,0,7.856,.77,.81,.047,.075,e);Tr(e)}function Dr({timber:e,metal:t},n){let r=0xe6a235;e.box(r,n,3.05,.788,1.756,.062,.984,0,.39),t.box(J,n,2.886,1.233,1.818,.054,.076),e.box(r,n,2.809,1.254,1.756,.137,.032);for(let t=-4;t<=4;t++)e.dot(r,n+t*.194,2.745,1.254,.099,.047,.016);for(let r of[-1,1])t.box(J,n+.813*r,2.639,.722,.044,.045,1.143,0,-.398),e.box(0x994320,n+r*.745,3.083,.788,.065,.011,.979,0,.39)}function Or({timber:e,metal:t,light:n,shade:r}){e.box(q,0,2,-5.05,8.42,3.94,.24);for(let e=0;e<12;e++)for(let n=-8;n<=8;n++)t.box([0xae4828,0xb04e27,0x993a21][Math.abs(e+n)%3],n*.482+e%2*.21,.9+.205*e,-4.892,.468,.194,.032);for(let n of[-1,1]){r(n*1.98,2.57,-3.66,.294),e.box(X,n*2.12,.51,-4.33,3.92,1,.95),t.box(X,n*2.12,1.07,-4.31,4,.12,1.18);for(let r=0;r<6;r++){let i=n*(r*.55+.6);e.box(q,i,1.947,-4.51,.54,.077,.681);let a=.19+r%3*.064;t.shape(Nr,r%2?9671289:J,i,2+a*.5,-4.46,.147,a,.147),t.shape(Nr,K,i,2+a,-4.46,.151,.035,.151),e.box(pr,i,2+a*.5,-4.309,.143,.092,.012)}}for(let e of[-2.1,-.95,1.57,2.97]){t.shape(Nr,8750720,e,1.37,-4.11,.32,.48,.32),t.shape(Nr,X,e,1.62,-4.11,.334,.059,.334);for(let n of[-1,1])t.box(K,e+n*.32,1.51,-4.11,.228,.052,.18)}t.box(X,0,3.35,-4.24,7,.46,1.1),n.box(gr,0,3.078,-4.01,6.8,.046,.58);for(let n=-4;n<=4;n+=2)e.box(q,n,3.923,-2.67,.161,.311,5.23),t.box(J,n,3.712,-2.67,.063,.069,5.23)}function kr(e,t){let{timber:n,metal:r,light:i,glass:a,shade:o}=e;Er(e),Or(e);for(let t of[-1,1]){Dr(e,t*3.171),n.box(Ar,t*3.19,1.682,-.063,1.92,3.362,.22);for(let e=0;e<8;e++){let r=t*(2.4+e*.235);n.box(e%2?q:dr,r,1.644,.067,.224,3.26,.168)}for(let e of[2.28,4.034])n.box(fr,t*e,1.61,.19,.142,3.219,.172);for(let e of[.44,2.75]){r.box(X,t*3.176,e,.215,1.918,.152,.164);for(let n=0;n<6;n++)r.tube(Y,t*(2.39+n*.313),e,.309,.023,.044,0,G)}for(let e of[2.59,3.84])r.box(X,t*e,3.02,.242,.093,.5,.143),r.tube(X,t*e,3.26,.286,.115,.19,0,G),r.tube(Y,t*e,3.26,.39,.058,.044,0,G);r.box(J,t*2.458,1.63,.291,.057,.532,.083);for(let e of[1.383,1.873])r.box(J,t*2.458,e,.233,.056,.055,.192);n.box(fr,t*2.126,1.686,-.147,.163,3.37,.24),n.box(dr,t*1.843,2.903,-.09,.169,.832,.186,-t*.796),r.tube(Y,t*1.709,2.767,.02,.026,.039,0,G)}r.box(K,0,3.167,.313,8.37,.102,.124),n.box(7549220,0,3.856,.21,8.14,.95,.393),t(e,[0,0,2048,256],0,3.87,.425,7.19,.902);for(let e of[3.413,4.328]){r.box(Y,0,e,.419,8.22,.05,.089);for(let t=-19;t<=19;t++)i.shape(Pr,pr,t*.205,e,.486,.024,.024,.028)}for(let n=0;n<3;n++)o(.06+(n-1)*1.38,2.17,-.46,.332),t(e,[533+n*310,548,292,626],-1.622+n*.52,2.663,-1.31,.478,1.009,.04-n*.043);r.box(J,0,3.17,-1.31,4.21,.042,.056),n.box(fr,3.226,1.599,.248,1.238,1.978,.165),n.box(794913,3.226,1.599,.35,1.133,1.847,.061),t(e,[0,512,503,819],3.226,1.599,.392,1.104,1.798),n.box(K,0,.498,.012,4.38,.996,.372);for(let e=-9;e<=9;e++)n.box(e%2?dr:Ar,e*.22,.516,.221,.206,.891,.13);r.tube(Y,0,.189,.487,.034,4.18,G);for(let e of[-1.88,0,1.88])r.tube(J,e,.189,.366,.029,.279,0,G);n.box(q,0,1.008,-.12,4.52,.075,1.41);for(let e=0;e<6;e++)n.box(e%2?9655603:8865577,0,1.066,-.707+e*.235,4.52,.058,.231);r.box(Y,0,1.033,.589,4.49,.052,.032);for(let e of[-1.4,.02]){r.shape(Nr,K,e,1.109,-.285,.349,.029,.349),r.shape(Nr,9132348,e,1.233,-.285,.334,.275,.334);for(let t of[1.147,1.19,1.346])r.shape(Nr,5782313,e,t,-.285,.337,.016,.337);r.shape(Nr,Y,e,1.372,-.285,.347,.037,.347),i.shape(Nr,0xe36923,e,1.398,-.285,.308,.022,.308);for(let t=-1;t<=1;t++){r.shape(Fr,jr,e+t*.153,1.433,-.232,.12,.067,.139);for(let n of[-1,1])r.box(0xff9b50,e+t*.153+n*.117,1.407,-.108,.03,.035,.154,n*.33)}for(let t of[-1,1])r.tube(Y,e+t*.15,1.304,.014,.025,.03,0,G);for(let t of[-1,1])r.box(K,e+t*.376,1.301,-.257,.178,.055,.133)}for(let e=0;e<3;e++){let t=-1.98+e*.129;a.tube(e%2?0xe7502d:0xca842e,t,1.203,.315,.049,.212),r.tube(e%2?jr:pr,t,1.326,.315,.024,.036)}}var Ar,jr,Mr,Nr,Pr,Fr,Ir=e((()=>{z(),Sr(),Ar=0xa5331b,jr=0xff5824,Mr=new A(1,.065,6,32),Nr=new F(1,1,1,18),Pr=new ve(1),Fr=new we(1,10,6)}));function Lr({metal:e,glass:t,light:n},r,i,a,o,s,c=!1){let l=$r[r%$r.length];if(t.shape(c?Kr:Yr,l,i,a,o,s,s,s),e.shape(qr,l,i,a,o,s*.84,s*.84,s*.84),n.shape(Jr,l,i,a-.42*s,o,s*.62,s*.43,s*.61),e.shape(Qr,Y,i,a+.947*s,o,.315*s,.315*s,.315*s),e.tube(J,i,a+1.026*s,o,.17*s,.18*s),c){let t=a+s*1.12;e.tube(Y,i,(t+3.17)*.5,o,.007,3.17-t);for(let t of[-1,1])e.shape(Zr,0xcbac82,i,a,o,s*1.01,s*1.01,s*1.01,0,t*.707);e.shape(Qr,Y,i,a+.025*s,o,s,.36*s,s)}else e.shape(Qr,Y,i,a-.925*s,o,.4*s,.4*s,.4*s)}function Rr({timber:e,metal:t,glass:n,light:r,flare:i}){let a=new F(1,1,1,24,1,!0,0,Math.PI).rotateZ(G),o=new A(1,.033,6,24,Math.PI).rotateY(G);t.box(Wr,0,8.367,-1.31,7.59,.93,2.88),e.box(Wr,0,7.719,-.265,7.59,.939,.554),r.box(3311479,0,7.729,.019,7.364,.631,.052);for(let e=-5;e<=5;e++)t.box(J,e*.701,7.69,.079,.061,.86,.084);r.shape(a,3706241,0,8.817,-1.316,6.97,1.19,1.19),n.shape(a,hr,0,8.817,-1.316,7.1,1.29,1.29);for(let e=-6;e<=6;e++)t.shape(o,J,e*.596,8.83,-1.316,1.34,1.34,1.34);for(let e of[-1,1])t.tube(X,e*3.58,8.816,-1.316,1.32,.09,G),t.tube(Y,e*3.653,8.816,-1.316,.619,.087,G),r.tube(9562326,e*3.707,8.816,-1.316,.57,.08,G);t.box(J,0,8.858,.064,7.62,.103,.137),r.box(hr,0,8.837,.145,7.579,.037,.045),i(0,8.795,.236,3,1803621)}function zr({timber:e,metal:t,glass:n,light:r}){let i=new A(1,.061,6,32,Math.PI);e.box(Wr,0,6.841,.124,8.51,.49,.222);for(let a=-1;a<=1;a++){let o=a*2.726;for(let t=-5;t<=5;t++){let n=t*.242,r=1.28-Math.sqrt(1.316**2-n*n);r>0&&e.box(mr,o+n,6.73-r*.5,.014,.235,r,.188)}for(let n of[-1,1])e.box(Wr,o+n*1.28,5.33,.164,.14,2.201,.179),t.box(Y,o+n*1.28,5.33,.266,.033,2.204,.062);t.shape(i,J,o,5.391,.123,1.285,1.285,1.2),t.shape(i,Y,o,5.391,.245,.482,.482,.63);for(let e=-2;e<=2;e++){let n=e*.525;t.box(Y,o-.872*Math.sin(n),5.39+.872*Math.cos(n),.154,.036,.768,.052,n)}t.box(Y,o,5.392,.243,2.55,.067,.067);for(let e of[-.48,.48])t.box(J,o+e,4.896,.121,.061,1,.074);n.box(6476732,o,5.554,.014,2.49,2.06,.03),e.box(fr,o,4.724,-1.11,2.419,.063,.62);for(let e=-2;e<=2;e++){let n=.147+.026*Math.abs(e+a);t.shape(Xr,$r[(a*2+e+10)%6],o+e*.426,4.754,-.963,n,.43+.147*Math.cos(a*3+e),n)}t.tube(Y,o,6.4,-.795,.014,.95),r.dot(16763e3,o,5.799,-.795,.218,.256,.218)}}function Br(e,t){let{timber:n,metal:r,glass:i,light:a}=e,o=2.957;for(let e of[-1,1])n.box(Wr,o+e*1.024,1.674,-.49,.208,3.34,1.198),r.box(Y,o+e*1.024,1.674,.12,.055,3.31,.062),n.box(mr,o+e*.793,1.498,-1.068,.149,3.002,.146);n.box(q,o,.692,-1.144,1.656,1.383,.184),n.box(mr,o,.699,-1.026,1.379,1.24,.088);for(let e of[.26,1.158,1.369,2.559,3.069])r.box(Y,o,e,-.962,1.46,.047,.078);i.box(Gr,o,2.186,-1.044,1.48,1.541,.03),r.tube(Y,3.5709999999999997,1.164,-.864,.037,.499);for(let e of[.955,1.366])r.tube(Y,3.5709999999999997,e,-.933,.037,.146,0,G);r.box(X,o,.058,-.517,2.082,.102,1.066),r.box(Y,o,.118,.015,2.091,.042,.087),n.box(Wr,o,3.013,-.411,2.055,.132,1.272),a.box(pr,o,2.94,-.4,.338,.024,.492),t(e,[1495,554,545,445],o,1.955,-.993,1.032,.844)}function Vr(e){let{timber:t,metal:n,glass:r,light:i,shade:a}=e,o=-1.048;for(let e=-3;e<=3;e++){let a=o+e*.812,s=.63-e*e*.065,c=.16*e,l=.815/Math.cos(c),u=new ke(l,2.533,.025).rotateY(c);r.shape(u,Gr,a,1.853,s),t.shape(new ke(l,.527,.325).rotateY(c),mr,a,.274,s-.124);for(let e of[.122,.523,.65,2.718,3.062])n.shape(new ke(l,.047,.093).rotateY(c),Y,a,e,s+.044);for(let e of[-1,1])n.box(Wr,a+e*.407,1.86,s-e*Math.sin(c)*l*.5,.066,2.55,.088);n.box(J,a,3.145,s-.265,.839,.142,1.089),n.box(X,a,3.254,s+.103,.829,.08,.191),i.box(0xffbd7e,a,3.062,s+.205,.78,.031,.08)}for(let e of[-4.02,1.784])t.box(Wr,e,1.68,-.08,.264,3.36,.332);t.box(X,-1.033,.28,-.881,5.619,.56,1.821);for(let e of[.617,1.238])t.box(Wr,-1.04,e,-.447,5.606,.074,1.084),n.box(Y,-1.04,e,.091,5.61,.033,.05),i.box(hr,-1.04,e-.051,-.203,5.59,.018,.11);for(let t=0;t<12;t++){let r=o+(t-5.5)*.451,i=.092+t*3%5*.023;Lr(e,t,r,.657+i,-.331,i),t%4==1?(n.shape(new F(.064,.164,.319,14),$r[(t+3)%6],r,1.435,-.279),n.tube(Y,r,1.632,-.279,.063,.086)):Lr(e,t+2,r,1.276+i,-.274,i*.96)}for(let t=0;t<7;t++){let n=o+(t-3)*.744,r=[.188,.251,.149,.294,.208,.17,.252][t];Lr(e,t+2,n,2.177+.214*Math.sin(t*3.53+1),-.216,r,!0)}for(let e of[-1,0,1])a(-.96+1.48*e,2.44,-.63,.229,J,hr)}function Hr({timber:e,metal:t,light:n,shade:r}){e.box(Wr,0,1.997,-5.05,8.43,4.02,.124);for(let t=-6;t<=6;t++)e.box(mr,t*.647,1.975,-4.92,.609,3.891,.096);for(let n of[-1,0,1]){let i=n*2.627;e.box(q,i,.49,-3.776,2.311,.97,1.343),e.box(fr,i,1.024,-3.727,2.496,.103,1.491),n!==1&&r(i,2.6,-3.771,.282);for(let r of[1.707,2.452,3.171]){e.box(fr,i,r,-4.572,2.408,.071,.545);for(let e=-2;e<=2;e++){let a=$r[(e+n+Math.floor(r*3))%6],o=.266+.125*Math.sin(e*14.8+r*18+n);t.shape(Xr,a,i+e*.414,r+.037,-4.49,.125,1.64*o,.125)}}}t.box(X,2.768,1.435,-3.171,.056,.806,.056,-.411),t.box(Y,2.498,1.977,-3.171,.887,.061,.059,-.423),t.shape(new F(.081,.22,.24,16),mr,2.065,2.068,-3.154,1,1,1,-.32),n.dot(pr,2.029,1.96,-3.149,.142,.054,.105);for(let e=-3;e<=3;e++)t.box(e%2?J:Gr,1.71+e*.071,1.341,-3.356,.025,.514,.023,-e*.13)}function Ur(e,t){Rr(e),zr(e),Vr(e),Br(e,t),Hr(e);let{timber:n,metal:r}=e;n.box(Wr,0,3.723,.111,8.27,.928,.431);for(let e of[3.315,4.151])r.box(Y,0,e,.347,8.239,.046,.09);t(e,[0,256,2048,256],0,3.718,.353,6.84,.834)}var Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr,Qr,$r,ei=e((()=>{z(),Sr(),Wr=1787721,Gr=9952180,Kr=new we(1,16,11),qr=new we(1,10,7),Jr=new we(1,8,5),Yr=new we(1,13,8),Xr=new be([[0,0],[.69,0],[.86,.12],[1,.36],[.92,.61],[.43,.83],[.4,.93],[.51,.985],[.35,.985],[.28,.9]].map(([e,t])=>new k(e,t)),10),Zr=new A(1,.037,4,24),Qr=new A(1,.099,4,14).rotateX(G),$r=[3198134,0xd68834,4426685,8709563,0xce5d32,7245212]}));function ti(e){let t=new V;t.shape(ci,pr,0,0,0),t.shape(li,2187906,0,.102,0),t.shape(li,2187906,0,.089,0,.952,1,.952);let n=t.mesh(new M);n.material instanceof Ae&&n.material.emissive.setHex(7357739);let r=new de(n.geometry,n.material,8);r.name=`Crab House · chowder bowls`,e.add(r);let i=new Le;for(let e=0;e<7;e++){let t=e<3?-.242:.242;r.setMatrixAt(e,i.makeTranslation(t,si+(e<3?e:e-3)*oi,.487))}return r.boundingSphere=new _e(new L(0,1.32,.487),.6),r.instanceMatrix.setUsage(pe),(e,t)=>{r.setMatrixAt(7,i.makeTranslation(e,t,.487)),r.instanceMatrix.needsUpdate=!0}}function ni(e){let t=new Ae({vertexColors:!0,color:4214868,shininess:12}),n=new de(re(),t,4);n.instanceMatrix.setUsage(pe),n.name=`Counter sleeves`,n.boundingSphere=new _e(new L(0,1.25,.25),1),e.add(n);let r=new V,i=3555905;r.dot(i,0,0,0,.03,.048,.074);for(let e=0;e<4;e++)r.dot(i,-.021,.034-e*.022,.054,.017,.012,.052);r.dot(i,-.024,.04,-.018,.024,.019,.042),r.tube(K,.012,-.008,-.073,.05,.045,0,Math.PI/2);let a=r.mesh(e),o=a.clone();a.name=`Crab House · right glove`,o.name=`Crab House · left glove`,o.scale.x=-1,e.add(o);let s=new L,c=new L,l=new L,u=new L,d=new L,f=new L,p=new L,m=new L(0,1,0),h=new ue,g=new Le;function _(e,t,r,i){d.copy(t).lerp(r,.5),u.subVectors(t,r),f.set(i,u.length()+.017,i),h.setFromUnitVectors(m,u.normalize()),n.setMatrixAt(e,g.compose(d,h,f))}return(e,t,r,i)=>{for(let n of[-1,1]){let d=n>0?a:o;d.position.set(t+n*(.142+.038*i),r+.069,.474-.12*i),c.copy(d.position),c.z-=.069,s.set(e+n*.204,1.309,.023),u.subVectors(c,s);let f=Math.sqrt(Math.max(0,.302**2-.25*u.lengthSq()));u.normalize(),p.set(n*.61,-1,-.35),p.addScaledVector(u,-p.dot(u)).normalize(),l.copy(s).lerp(c,.5).addScaledVector(p,f),_(1+n,s,l,.156),_(2+n,l,c,.123)}n.instanceMatrix.needsUpdate=!0}}function ri({root:e}){let t=new M;t.position.copy(ai),e.add(t);let n=new Ue,r=new Ue,i=Tt(),a;if(i){let e=i.roles.filter(({name:e})=>e===`Guest12`||e===`Oilskin`),o=te(t,i,e,2,!0),s=o.actor(`Guest12`),c=o.actor(`Oilskin`,new P(6715767));o.mesh.name=`Crab House · night cook`,a=(e,t)=>{o.seconds.value=e,s(n.matrix,t),c(r.matrix,t)}}else{let e=new V;e.dot(0xbc845a,0,1.581,.041,.122,.165,.122),e.dot(3614496,0,1.69,.018,.131,.088,.129),e.dot(4214868,0,1.17,0,.251,.372,.161),e.mesh(t)}let o=new V;o.box(9717293,0,1.074,.167,.377,.441,.026);for(let e of[-1,1])o.box(8930354,e*.118,1.323,.123,.038,.203,.058,e*.12,.58);o.box(0xffc575,.088,1.245,.185,.112,.036,.01);let s=o.mesh(t),c=ni(t),l=ti(t),u=new M;u.position.set(-.69,1.41-1.638*.84,-.285+12.62*.6),u.scale.set(.5,.84,.6),e.add(u);let d=Xe(u,[]),f=u.getObjectByName(`kitchen-steam`).geometry.getAttribute(`profile`);for(let e=0;e<f.count;e++)f.setY(e,f.getY(e)*.21);let p=new I;return p.visible=!1,(e,t=!1)=>{let i=e%7.2,o=i<3.6?i:7.2-i,u=ii(o,.87,2.63),f=1-ii(o,.06,.46)+ii(o,2.97,3.46),m=ii(o,.5,.87)-ii(o,2.63,2.95),h=(2*u-1)*.242,g=si+(3+u)*oi+.143*m;l(h,g);let _=h*.38;n.position.set(_,1.583+.009*Math.sin(e*2.27),.058+.027*m),n.rotation.set(.16+.17*m-.165*f,.73*h-.09*f,-.028*Math.sin(e),`YXZ`),n.updateMatrix(),r.position.x=s.position.x=_,r.updateMatrix(),a?.(e,t),c(_,h,g,f),d(e,p)}}var ii,ai,oi,si,ci,li,ui=e((()=>{z(),B(),Et(),ce(),ie(),Ke(),Sr(),ii=De.smoothstep,ai=new L(1.205,0,-1.06),oi=.046,si=1.095,ci=new be([new k(0,0),new k(.066,0),new k(.07,.016),new k(.102,.045),new k(.131,.105),new k(.122,.106),new k(.093,.051),new k(.061,.022),new k(0,.022)],24),li=new A(.128,.005,6,26).rotateX(Math.PI/2)}));function di(e,t){let n=Cr(e,t),r=new rt,i=lr(e,!1),a=lr(e,!0);ur(i,!1),ur(a,!0),kr(i,n.panel),Ur(a,n.panel);for(let e of[i,a]){e.root.updateMatrix();for(let[t,n,i,a,o]of e.finish()){let s=new L(t,n,i).applyMatrix4(e.root.matrix);r.add(s.x,s.y,s.z,o,a*.49)}}let o=new M;r.attach(o),e.add(o);let s=n.finish(),c=ri(i),l=i.root.localToWorld(ai.clone().setY(1.58));return{lettering:s,update:c,distant:e=>e.distanceToSquared(l)>100}}var fi=e((()=>{z(),it(),Sr(),wr(),Ir(),ei(),ui()}));function pi(e,t){let{wood:n,metal:i,light:o}=e,s=[xi,bi,x,p][t-2],[c,l,d,f]=Jn[t];n.box(x,0,.04,-2.61,_r,.08,5.33),n.box(a,0,4,-2.56,_r,.18,5.67),n.box(r,-_r/2+.08,2.08,-2.69,.16,4.1,5.39),e.brick.box(t===5?5324855:8862503,0,2.14,-5.23,_r,4.18,.22);for(let e of[-1,1]){let t=(_r/2-.16)*e;n.box(s,t,3.5,-.06,.28,7,.41),i.box(u,t,.24,.072,.3,.48,.24);for(let e of[.35,2.95,4.31,6.73])i.box(D,t,e,.135,.34,.14,.126),i.shape(E,h,t,e,.206,.031,.025,.031,0,y)}i.shape(E,D,4.11,3.44,.24,.067,6.88,.067);for(let e of[.34,2.62,4.24,6.42])i.shape(E,h,4.11,e,.24,.081,.067,.081);i.box(u,-3.96,3.91,.45,.099,.11,1.5),i.box(h,-3.96,3.62,1.1,.067,.67,.067),n.box(s,0,3.68,-.076,_r-.28,1.19,.37);for(let e of[3.15,4.22])i.box(D,0,e,.16,_r,.062,.22);n.box(a,c,3.68,.151,l+.113,d+.092,.094),i.box(h,c,3.609+d/2,.155,l+.15,.034,.074),n.box(x,f,1.7,.181,.66,.98,.182);for(let e of[-1,1])i.box(h,f,1.7+e*.431,.273,.578,.025,.021);if(t===2||t===4){let e=t===2?-3.44:3.28;for(let t of[3.05,6.71])i.box(u,e,t,.52,.12,.117,1.28);i.box(a,e,4.91,1.05,.244,4.63,1.21),o.box(t===2?Si:b,e,4.91,1.669,.064,4.53,.041)}for(let e=0;e<4;e++){let n=(e-1.5)*2.02;i.box(u,n,8.07,-1.52,.08,.09,3.48,0,.435),(e+t)%3==0&&i.box(s,n+.46,8.055,-1.5,.824,.05,3.31,0,.435)}}function mi(e,t){let{wood:n,metal:i,light:a}=e,o=[7,4,3,5][t-2],s=8.28/o,c=t===5?p:t===2?xi:r,l=[0xce4178,0xfd933d,0xffcf72,6610383][t-2];n.box(x,0,5.53,-4.94,8.45,2.86,.11);for(let e of[4.4,6.8])n.box(c,0,e,-.06,8.62,.4,.37);i.box(u,0,7,.18,_r,.119,.68),i.box(D,0,6.95,.544,_r,.034,.054);for(let r=0;r<o;r++){let d=(r+.5-o/2)*s,f=t===2?1.34:t===5&&r%2?1.66:2;e.panel(d,5.58,-.03,s,f,c,.102);for(let e of[-1,1])n.box(c,d,5.58+e*(f+2.26)*.25,-.06,s,(2.26-f)*.5,.22);n.box(x,d-s/2,5.58,-1.45,.091,2.28,2.95);let p=(r+t)%5>0;a.box(p?l:2046275,d,5.53,-2.94,s-.02,2.3,.023);for(let e of[4.83,5.68,6.24])n.box(x,d,e,-2.78,s,.058,.17);p&&(a.box(g,d,6.25,-1.38,s*.41,.06,.19),i.box(u,d,6.33,-1.38,s*.43,.12,.217));for(let e of[-1,0,1]){n.box(c,d+e*s*.245,5.58,.061,.043,f,.06);let i=(r+2*t+e*5)%7*.12;n.box(x,d+e*s*.24,5.57+(f-i)/2,-.326,s*.22,i+.06,.029)}let m=t===3?3:1;for(let e=0;e<m;e++)i.box(u,d,5.72+e*.31,.113,s,.054,.059);if(e.window(d,5.58,.152,s-.18,f),t===2)for(let e=0;e<4;e++)a.box((r+e)%3?Si:_,d,4.63+e*.045,.174,s-.15-e*.136,.022,.048);if(t===4)for(let e of[-1,1])n.box(x,d+e*.826,5.55,.178,.14,2.89,.16,e*.74)}}function hi(e){let{wood:t,metal:n,light:r}=e;for(let i of[-1,1]){t.box(xi,2.55*i,.36,.009,3.16,.66,.26),e.panel(2.55*i,1.87,.05,3.16,2.54,xi,.111),e.window(2.55*i,1.87,.005,3,2.33),e.door(.47*i,-.49,.91,2.67,bi,-i),n.box(u,.946*i,1.5,-.19,.113,3.03,.71);let o=2.51*i;e.pendant(o,2.84,-1.35,.23,u,_,3.9);for(let e of[-1,0,1]){let s=o+e*.89,c=[1563883,Si,0xffb329][1+i*e];t.box(u,s,1.12,-1.29,.779,2.12,.77),n.box(a,s,1.58,-.84,.74,.81,.26,0,-.18),r.box(c,s,2.104,-.854,.709,.199,.21),r.box(1452865,s,1.57,-.704,.61,.578,.042,0,-.18);for(let e=0;e<7;e++){let t=e%3*.118;r.box(e%2?g:c,s-.239+e*.08,1.443+t,-.631-t*.178,.059,.052,.04)}n.box(a,s,1.157,-.624,.774,.119,.584),n.box(D,s-.172,1.263,-.565,.035,.136,.035),r.shape(S,bi,s-.172,1.352,-.565,.059,.063,.059);for(let e=0;e<3;e++)r.shape(E,e?c:g,s+.032+.083*e,1.238,-.536,.033,.05,.033);r.box(c,s,1.06,-.336,.74,.032,.031)}for(let e=0;e<6;e++)r.box(e%3?Si:_,i*4.01,1.054+e*.28,.181,.09,.154,.061)}for(let e=0;e<24;e++)r.box(e%3?Si:g,3.9-e*.34,2.951,.28,.18,.077,.092)}function gi(e){let{metal:t,wood:n,light:r}=e;e.ceramic.box(0xd09f70,0,1.73,-4.98,8.45,3.67,.182),e.door(-2.6,-.14,1.02,2.66,bi);for(let e of[-3.686,3.723,-1.849])n.box(bi,e,1.58,0,.54,3.17,.26);let a=.847;n.box(bi,a,.57,.063,4.88,1.12,.29);for(let e=0;e<24;e++)n.box(e%4?bi:0xac3922,-1.4729999999999999+e*.202,.56,.231,.178,.915,.079);t.box(l,a,1.121,-.13,5.08,.117,1.15),t.box(D,a,1.082,.447,5.1,.081,.064),n.box(bi,a,2.872,.618,5.12,.132,1.46,0,.198);for(let e=0;e<10;e++)n.box(0xe2b67a,-1.448+e*.51,2.95,.618,.213,.025,1.45,0,.198);for(let e of[-1,1])t.box(u,a+e*2.421,2.29,.562,.056,1.59,.058,0,.78);t.box(u,0,2.92,-4.35,6.94,.589,1.103);for(let e=0;e<20;e++)t.box(l,-3.22+.335*e,2.9,-3.782,.163,.453,.053,.24);for(let a of[-.754,.836,2.397]){e.pendant(a,2.263,-.314,.31,D,b,3.81),t.box(l,a,.651,-4.227,1.53,1.22,1.25),t.shape(E,D,a,1.46,-4.289,.424,.406,.424),t.shape(E,l,a,1.676,-4.289,.46,.044,.46),r.box(g,a,2.485,-4.161,1.23,.101,.17),t.box(l,a,1.216,-.323,1.15,.068,.662);for(let e of[-1,0,1]){let t=a+e*.335;n.shape(i,g,t,1.327,-.29,.19,.17,.233);for(let e=0;e<3;e++)n.shape(S,e%2?0xd68230:0xfdb142,t-.084+e*.09,1.44,-.28,.049,.161,.042,e*.13-.25)}}for(let e of[1.24,1.78])t.box(D,.85,e,.139,4.81,.038,.035);e.window(.85,1.505,.129,4.809,.53);for(let e of[-1.55,1.63,3.25])t.box(D,e,1.49,.132,.033,.58,.036)}function _i(e){let{wood:t,metal:n,light:i}=e;for(let a of[-1,1]){t.box(x,a*3.35,1.5,-.04,1.74,3.16,.24);for(let e=0;e<9;e++)t.box(e%2?r:x,a*(2.62+e*.18),1.51,.126,.161,3.01,.062);t.box(o,3.34*a,1.502,.191,.131,3.19,.092,.471*a);for(let e of[.26,2.83])n.box(D,3.36*a,e,.244,1.63,.13,.064);n.shape(le,h,3.42*a,2.39,.25,.278,.278,.278);for(let i=0;i<4;i++){let o=-.14-i*1.35;t.box(x,a*2.45,1.51,o,.28,3.05,.29),t.box(r,a*2.02,2.54,o,.122,1.35,.24,a*-.82),n.box(h,a*2.45,.28,o,.31,.48,.31),a>0&&(t.box(r,0,2.991,o,5.47,.287,.38),e.pendant(0,2.424,o-.38,.243,D,g,2.99))}t.box(x,1.21*a,1.43,-4.78,2.37,2.83,.13),i.box(0xffb951,1.21*a,1.643,-4.705,2.22,2.24,.046);for(let e=0;e<6;e++)t.box(u,a*(.12+.427*e),1.53,-4.657,.064,2.86,.056);for(let e of[.64,1.18,1.77,2.37])t.box(x,a*1.21,e,-4.615,2.39,.072,.049)}for(let e=0;e<21;e++)n.box(u,-2.25+e*.225,1.38,-.18,.036,2.72,.036);for(let e of[.32,.41,1.2,1.68,2.5,2.6])n.box(h,0,e,-.15,4.75,.051,.081);t.box(x,0,.165,-.13,4.68,.33,.36)}function vi(e){let{metal:t,wood:n,light:s}=e;e.door(-2.49,-.24,1.307,2.73,p);for(let e of[-3.67,-1.73,3.88])n.box(p,e,1.56,.012,.52,3.1,.19);n.box(x,1,.51,-.025,5.16,.937,.23),n.box(o,1,.999,.123,5.11,.108,.476),t.box(h,1,1.037,.37,5.11,.036,.041);for(let r=0;r<3;r++){let i=-.623+r*1.653;e.window(i,1.9,.022,1.61,1.79),e.panel(i,1.96,.063,1.67,1.945,p,.096),e.pendant(i,2.361,-.73,.22,p,_,3.84),n.box(x,i,.559,-.965,1.62,1.029,1.15),t.box(h,i,1.1,-.903,1.62,.076,1.35)}t.box(D,.02,1.52,-.918,1.382,.736,.54),t.box(l,.02,1.413,-.653,1.218,.361,.088);for(let e of[-.437,0,.437])t.shape(E,h,e,1.6,-.501,.094,.071,.094),t.box(a,e+.106,1.59,-.436,.245,.052,.061),n.shape(E,g,e,1.261,-.484,.086,.18,.086),t.shape(E,g,e,1.78,-.637,.084,.053,.084,0,y),t.box(a,e,1.806,-.602,.012,.062,.012,-.5);for(let e of[2,2.67,3.24])t.shape(E,p,e,1.36,-.618,.162,.448,.162),t.shape(i,r,e,1.78,-.618,.21,.52,.21,0,Math.PI),t.shape(E,h,e,2.04,-.618,.219,.04,.219),s.box(_,e,1.438,-.447,.112,.029,.042);for(let e of[1.06,1.57,2.08]){n.box(o,.57,e,-4.619,6.4,.077,.71),s.box(b,.57,e-.06,-4.28,6.21,.03,.057);for(let i=0;i<13;i++){let a=i*.47-2.3;n.box([p,r,g][i%3],a,e+.233,-4.558,.32,.387,.251),t.box(D,a,e+.288,-4.42,.134,.125,.047)}}}function yi(e){let t=m(e,`Pier 57`);[hi,gi,_i,vi].forEach((e,n)=>{let r=n+2;t.bay(-6.42,0,-12+(r+.5)*_r,y,[.65,.03,.19,.54][n],t=>{pi(t,r),mi(t,r),e(t)})}),t.finish()}var bi,xi,Si,Ci=e((()=>{Zn(),s(),Sr(),bi=9905444,xi=1322827,Si=0xef426b}));function wi(e,t,n){let r=[],i=[];function a(e,t,n,a,o){for(let s=0;s<14;s++)r.push(e,t,n),i.push((s+.5)/14,a,+!!o,s*2.4+n)}for(let{x:e,y:t,z:r}of n)a(e,t,r,12,!0);for(let e of Ti)a(-10.97,10.06,e,6.8+Math.sin(e),!0);for(let{x:e,z:t,cool:n}of Ei)a(e,.055,t,2.7+.33*Math.cos(t),n);let o=new N,s=new We;s.setIndex(o.index),s.setAttribute(`position`,o.getAttribute(`position`)),s.setAttribute(`origin`,new Ce(new Float32Array(r),3)),s.setAttribute(`profile`,new Ce(new Float32Array(i),4)),s.instanceCount=r.length/3,s.boundingSphere=new Ie().setFromArray(r).expandByScalar(18).getBoundingSphere(new _e);let c=new j({transparent:!0,depthWrite:!1,uniforms:{seconds:t,grain:{value:lt()}},vertexShader:`
      uniform float seconds;
      attribute vec3 origin;
      attribute vec4 profile;
      varying vec2 disc;
      varying vec2 sampleAt;
      varying vec4 tint;

      void main(){
        bool roof = origin.y > 5.;
        float speed = (roof ? .19 : .29) + .024*sin(origin.z);
        float age = fract(profile.x + seconds*speed + origin.z*.13);
        float height = age*profile.y;
        float phase = profile.w;
        float eddy = origin.z + seconds*1.63 - age*7.;
        vec3 p = origin;
        p.y += height;
        p.x += height*(.16 + age*.29 + .12*sin(eddy) + .055*cos(phase));
        p.z += height*(age*.22 + .14*cos(eddy*.84)) + (roof ? .08 : .28)*sin(phase);
        vec4 eye = viewMatrix*vec4(p,1.);
        float width = (roof ? .48 : .30) + height*(.85 + .19*sin(phase));
        eye.xy += position.xy*width;
        gl_Position = projectionMatrix*eye;
        disc = position.xy*2.;
        sampleAt = vec2(phase,phase*.31-age*2.) + disc*(1.4+age*2.1);
        float life = smoothstep(0.,.09,age)*(1.-smoothstep(.24,1.,age));
        float fade = smoothstep(.24,.93,-eye.z);
        vec3 spill = mix(vec3(1.,.68,.40),vec3(.39,.91,1.),profile.z);
        vec3 color = mix(spill,vec3(.77,.88,.98),roof ? .72 : age);
        tint = vec4(color,life*fade*(roof ? .39 : .44));
      }
    `,fragmentShader:`
      uniform sampler2D grain;
      varying vec2 disc;
      varying vec2 sampleAt;
      varying vec4 tint;

      void main(){
        float a = texture2D(grain,sampleAt/256.).r;
        float b = texture2D(grain,(sampleAt.yx*3.3+a*1.5)/256.).r;
        float vapor = smoothstep(.18,.82,.68*a+.32*b);
        float edge = 1.-smoothstep(.0,1.,dot(disc,disc));
        gl_FragColor = vec4(tint.rgb,tint.a*edge*vapor);
      }
    `}),l=new I(s,c);l.name=`Pier steam`,e.add(l)}var Ti,Ei,Di=e((()=>{z(),dt(),Ti=[-9,2,10,14,26,35],Ei=[{x:-5.97,z:-9.8,cool:!1},{x:-5.97,z:3.48,cool:!0},{x:-5.97,z:16.2,cool:!1},{x:-5.97,z:24.85,cool:!0},{x:-5.97,z:33.7,cool:!1}]}));function Oi(e){e.specular.setHex(6378580);let t=f();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.patina={value:t},e.vertexShader=`varying vec3 point;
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
      `)}}function ki(e,t,n=!1){let r=new V,i=new V,a=nr(!1),o=r.box.bind(r),s=i.box.bind(i),c=new F(1,1,1,8,1,!0),l=new we(1,7,4),u=new F(.31,1,1,12),d=new F(1,1,1,12),f=new A(.311,.074,6,24).rotateY(Math.PI/2);function p(e,t,n,o=1){r.shape(u,Z,e,t+.14*o,n,.34*o,.24*o,.34*o),r.shape(d,Ni,e,t+.022,n,.35*o,.039,.35*o),i.shape(d,Fi,e,t,n,.31*o,.041,.31*o),i.shape(l,Pi,e,t-.036,n,.15*o,.139*o,.15*o),a.halo(e,t-.126,n,3.46*o,0xff923c,1.26)}o(Z,-11.89,3.56,14.5,.22,7.12,53),o(Ai,-9.25,4.19,14.5,5.5,.18,53),o(Ai,-9.25,7.03,14.5,5.5,.15,53);for(let e of[-1,1]){let t=-9.25+e*1.55;o(3295577,t,7.8,14.5,3.67,.17,53.74,-e*.435);for(let n=0;n<=24;n++)o(ji,t,7.92,-12.2+n*2.22,3.7,.056,.064,-e*.435);let n=e<0?-12:41;o(4469035,-9.25,3.55,n,5.5,7.1,.16);for(let t=0;t<6;t++){let r=-11.48+t*.89,i=1.3-Math.abs(r+9.25)*.457;o(Mi,r,7.05+i*.5,n,.91,i,.18),o(Z,r,3.52,n+e*.09,.075,7,.12);for(let i of[2.2,5.85])s(t%3?0xffaf61:0xc46532,r,i,n+e*.099,.8,1.75,.044),o(Z,r,i+.2,n+e*.13,.84,.046,.071)}o(Z,-9.25,4.46,n+e*.1,5.38,1.01,.11),o(Mi,-9.25,7.03,n+e*.13,5.7,.25,.26)}o(Z,-9.25,8.83,14.5,1.65,1.18,53),o(ji,-9.25,9.41,14.5,2.08,.16,53.62);for(let e=0;e<24;e++)s(e%4?0xd57b44:8736063,-8.417,8.86,-10.9+e*2.2,.04,.62,2.02);for(let e of Ti){r.shape(d,ji,-10.97,8.45,e,.29,2.5,.29),r.shape(u,Z,-10.97,9.91,e,.48,.31,.48),o(Z,-7.69,8.18,e,1.19,1.24,1.99);for(let t=0;t<5;t++)o(ji,-7.07,8.28+.1*t,e,.065,.057,1.84)}for(let e=0;e<6;e++){let t=-12+(e+.5)*Li;p(-5.32,3.19,t+3.96),e>=2&&a.shop(e,t),(e===2||e===4)&&a.blade(e,t+(e===2?3.44:-3.28))}for(let{x:e,z:t,cool:n}of Ei){o(Z,e,.012,t,.45,.026,.89),o(Ai,e,.026,t,.38,.01,.81),s(n?Ii:Fi,e,.033,t,.053,.005,.76);for(let n=-5;n<=5;n++)o(ji,e,.041,t+n*.075,.39,.024,.032)}let m=new A(.186,.027,5,18).rotateX(Math.PI/2);function h(e,t){o(Ai,e,.064,t,.49,.128,.56),o(Mi,e,.128,t,.458,.042,.53);for(let n of[-.17,.17])for(let r of[-.21,.21])o(ji,e+n,.158,t+r,.05,.037,.053);r.shape(d,Mi,e,.391,t,.177,.516,.177),r.shape(d,Z,e,.638,t,.236,.145,.236),r.shape(u,Mi,e,.732,t,.224,.073,.224),r.shape(d,Ni,e,.757,t,.102,.038,.102)}function g(e,t,n,i,a=!1){let c=(t-e)/i,l=t-e;function u(r,i,s,c){let u=(t+e)/2;o(c,a?n:u,r,a?u:n,a?s:l,i,a?l:s)}u(.121,.15,.129,Z),u(.187,.043,.147,ji),u(.986,.061,.077,Z),u(1.026,.032,.082,Ni);for(let t=0;t<=i;t++){let l=e+c*t,u=a?n:l,d=a?l:n;if(!a&&(d===-20.8&&Math.abs(u)>=6.5||d===37.13&&Math.abs(u)<4)||((t%2==0||t===i)&&h(u,d),o(Ai,u,.51,d,.083,1.021,.086),s(Fi,u,.902,d,.093,.045,.094)),t===i)break;let f=[0,.25,.5,.75,1].map(e=>new L(u+(a?0:c*e),.595-.545*e*(1-e),d+(a?c*e:0)));r.shape(new Ee(new Ne(f),8,.031,5),0xa38359,0,0,0)}}g(-20.8,43.4,6.84,18,!0),g(-20.8,-12.14,-6.52,3,!0),g(-6.52,-2.15,-20.8,2),g(2.15,6.84,-20.8,2),g(-6.45,-3.5,37.13,1),g(3.5,6.84,37.13,1);for(let e of[-1,1])g(37.13,43.72,e*3.5,2,!0);for(let e of[-14,0,14.35,28.6]){for(let t=0;t<4;t++)r.shape(m,0xa78860,6.655,.04+t*.049,e+.87+t*.02);o(Mi,6.84,1.127,e,.13,.284,.141),i.shape(d,Pi,6.84,1.326,e,.086,.219,.086),r.shape(u,Z,6.84,1.473,e,.147,.095,.147),a.halo(6.71,1.331,e,1.61,0xffb14a,.94),r.shape(f,0xda4525,6.639,.61,e-1.52);for(let t=0;t<4;t++){let n=t*Math.PI*.5;o(0xfcebc9,6.639,.61+.31*Math.cos(n),e-1.52+.31*Math.sin(n),.158,.154,.068,0,n)}o(ji,6.714,.949,e-1.52,.297,.09,.076)}for(let e of[-1,1]){let t=.15+e*4.48;o(Z,t,2.39,37.05,.36,4.78,.42),o(Mi,t,.52,37.05,.55,1.04,.56);for(let e of[.22,1.04,3.44,4.82])o(Ni,t,e,37.05,.59,.071,.56);o(ji,t-e*.84,3.05,37.05,2.12,.18,.14,e*.62),o(Z,t,3.57,36.64,.1,.13,.94),o(Ni,t,3.4,36.24,.061,.38,.062),p(t,3.03,36.24)}o(Ai,.15,4.11,37.01,8.81,1.23,.49),o(ji,.15,4.79,37.01,9.65,.13,.86);for(let e=0;e<31;e++)s(Pi,-4.05+e*.28,3.553,36.74,.092,.095,.068);Oi(r.mesh(e).material),i.mesh(e,!0);let _=a.finish(e),v=di(e,t);yi(e);function y(e){_(e),v&&(v.lettering.visible=e)}let b=new V;b.shape(l,8410179,0,1.57,0,.134,.179,.134),b.shape(d,Z,0,1.706,0,.147,.103,.147),b.shape(l,2700612,0,1.147,0,.213,.38,.247);for(let e of[-1,1])b.shape(c,Ai,0,.48,e*.11,.089,.93,.089),b.shape(l,5848626,.171,1.26,e*.223,.242,.087,.074,-.43);let x=b.mesh(e);e.remove(x);let S=new de(x.geometry,x.material,2),C=new Ue;e.add(S);function w(e,t){v&&v.update(e,v.distant(t));for(let t=1;t<3;t++){let n=e*(.44+.08*t)+t*2.41,r=1.81*Math.sin(n);C.position.set(-9.785,.017*Math.sin(r*9),-12+(.5+t*2)*Li+r),C.rotation.y=-1.02*Math.cos(n),C.updateMatrix(),S.setMatrixAt(t-1,C.matrix)}S.instanceMatrix.needsUpdate=!0}return w(0,new L),{update:w,showSigns:y}}var Ai,Z,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri=e((()=>{z(),B(),oe(),or(),fi(),Ci(),Di(),Ai=1384748,Z=2832707,ji=6453127,Mi=9851182,Ni=0xd29654,Pi=0xffe5a2,Fi=0xff9e3a,Ii=6355711,Li=53/6}));function zi(e){let t=[[27,9.1,9.75],[33,8.6,9.65],[38,6.9,8.85],[40.8,5.9,7.9],[42,5.2,6.5]],n=t.map(([e,t,n])=>[-e,t,n]).reverse().concat(t);function r(t,r,i,a){let o=[],s=[];for(let[e,[a,c,l]]of n.entries()){let n=e=>De.lerp(c,l,e/2.48)+i,u=e=>a-Math.sign(a)*Math.max(0,Math.abs(a)-37)*(2.48-e)*.16;for(let[e,i]of[[t,-1],[t,1],[r,1],[r,-1]])o.push(u(e),e,i*n(e));if(e!==0)for(let t=0;t<4;t++){let n=4*(e-1)+t,r=4*(e-1)+(t+1)%4;s.push(n,n+4,r+4,n,r+4,r)}}let c=o.length/3-4;s.push(0,1,2,0,2,3,c,c+2,c+1,c,c+3,c+2);let l=new ze;l.setAttribute(`position`,new R(o,3)),l.setIndex(s),l.computeVertexNormals(),e.shape(l,a,0,0,0)}r(-.9,.32,0,7684154),r(.32,1.95,0,Xi),r(1.95,2.25,.19,2109240),r(2.25,2.48,0,4623236)}function Bi(e,t){e.box(Q,0,4.36,0,28,3.76,6);for(let n of[-1,1]){for(let t of[-1,1]){e.box(Ji,35*t,2.69,8.55*n,6.6,.45,.42);for(let r of[3.12,3.5])e.box(Yi,35*t,r,8.55*n,6.6,.09,.09);for(let r=32;r<=38;r+=2)e.box(Q,r*t,3.22,8.55*n,.12,.79,.12);e.box(Q,39.8*t,2.97,6.94*n,2.74,1.08,1.05),e.box(Zi,39.8*t,3.55,6.94*n,2.61,.14,1),e.box(Yi,31.2*t,4.32,8.76*n,2.4,3.86,1.08,-t*.32),e.box(Ji,23.9*t,4.32,9.12*n,3.7,3.86,.6);for(let r of[3.65,4.45,5.25])for(let i of[-1,1])e.box(Qi,23.9*t+i*.69,r,9.46*n,1.64,.26,.07,i*.46)}for(let r=-5;r<=5;r++){let i=r*5.2,a=[0xb64837,4551306,0xd5d4c1,1782332][(r+5)%4];e.box(a,i,2.96,6.3*n,4.46,.68,1.95);for(let t of[-1.35,1.35])e.box(Xi,i+t,2.67,6.3*n,.62,.38,1.97);e.box(1651001,i-.18,3.6,6.3*n,2.4,.73,1.8),e.box(0xd28a40,i-.18,3.99,6.3*n,2.54,.1,1.92),e.box(0xf89130,i,5.63,5.14*n,5.15,.92,.19),e.box(Qi,i,5.91,8.25*n,4.34,.21,.4),e.box(Q,i+2.6,4.3,9.22*n,.4,3.7,.42),t.add(i,5.67,9.48*n,0xff8b26,2,1.52)}e.box(Ji,0,2.84,9.52*n,62,.8,.34),e.box(Yi,0,3.27,9.52*n,62,.11,.4);for(let t=-5;t<=5;t++)e.box(Xi,t*5.2,1.8,9.69*n,.45,2.85,.46)}}function Vi(e,t,n,r,i){e.box(Yi,0,n,0,2*r,3.14,2*i),e.box(Ji,0,n-1.48,0,2*r+.6,.4,2*i+.54),e.box(Q,0,n+1.31,0,2*r+.3,.34,2*i+.34),e.box(Yi,0,n+1.55,0,2*r+.68,.18,2*i+.88);let a=[0xffcf6c,0xf78727,0xffeba8,0xffba48,0xffd578,0xa36c41,3429479,0xffb139,0xffdd87];for(let o of[-1,1]){let s=Math.floor((r-1)/2.15),c=(r-.68)/(2*s+1)*2;e.box(Q,0,n+.14,o*i,2*r-.5,1.95,.1);for(let r=-s;r<=s;r++){let l=r*c,u=a[(r+17+s)%a.length];e.box(u,l,n+.14,o*(i+.07),c-.26,1.44,.12),(r%4==1||r%5==-2)&&e.box(6899506,l-.32,n-.09,o*(i+.15),.26,.97,.05),r%2==0&&t.add(l,n+.21,o*(i+.29),0xf9731c,2.18,1.76)}e.box(0xffde8f,0,n+1.04,o*(i+.23),2*r-.7,.095,.13),e.box(Q,o*r,n+.14,0,.1,1.95,2*i-.35);for(let i=-4;i<=4;i++)e.box(a[i+4],o*(r+.09),n+.14,i*1.73,.13,1.45,1.46),i%3==0&&t.add(o*(r+.28),n+.17,i*1.73,0xff8322,2.3,1.32)}}function Hi(e,t,n){let r=23.4*n;e.box(Ji,r,12.93,0,10.8,.88,15),e.box(Yi,r,13.75,0,9.4,1.16,14.68),e.box(1125954,r,15.06,0,9.92,1.65,15.4),e.box(Yi,r,16.13,0,11.47,.56,16.64),e.box(Ji,r,16.48,0,10.6,.24,15.87);for(let i of[-1,1]){for(let t=-2;t<=2;t++)e.box(t===0?5735319:0xffd679,r+t*1.91,15.1,7.74*i,1.62,1.12,.22);for(let t=-4;t<=4;t++)e.box(t%3?0xffd97d:6661821,r+i*5.03,15.08,t*1.65,.28,1.1,1.41);e.box(Qi,r,15.89,i*8.28,10.74,.14,.18),t.add(r,15.38,i*8.04,0xffa12e,2.1,2.5),e.box(Q,r+n*1.47,18.01,i*5.9,.12,3.4,.12)}e.box(Q,r,17.12,0,3.6,1.26,3.7),e.box(4744826,r,20.16,0,.33,7.46,.34);for(let t of[19,21.2])e.box(Q,r,t,0,6,.22,.44),e.box(Yi,r+2.5*n,t+.28,0,1.59,.32,.45),e.box(Zi,r-2.9*n,t+.23,0,.38,.38,.47);e.box(Q,r-4*n,17.1,0,.115,Math.hypot(8,8.4),.115,-n*Math.atan2(8,8.4)),e.box(0xff3447,r,23.93,0,.46,.48,.48),t.add(r,24,0,0xff0b34,2.65)}function Ui(e){let t=new V,n=new rt;zi(t),Bi(t,n),Vi(t,n,7.76,33.5,9.44),Vi(t,n,10.94,30,8.43);for(let e of[-1,1]){Hi(t,n,e);let r=e*6.1;t.box(Ji,r,14.82,0,4.8,4.74,5.07),t.box(Yi,r,15.24,0,4.88,.7,5.19),t.box(Xi,r,17.23,0,5.1,.46,5.32);for(let e=0;e<3;e++)t.box(Q,r+1.5*(e-1),17.71,0,1.12,.84,3.25);for(let n of[-1,1]){t.box(Q,12*e,13.04,7.32*n,7,.87,1.31),t.tube(0xec6518,12*e,13.47,7.4*n,.61,6.4,Math.PI/2);for(let r of[-2.11,2.11])t.box(Yi,12*e+r,13.48,7.39*n,.31,1.34,1.31)}}t.tube(Q,0,13,0,2.14,1),t.tube(6290431,0,13.52,0,1.92,.22),n.add(0,13.8,0,1368063,4.4,1.3);let r=t.mesh(e,!0);return r.name=`Elliott Bay ferry`,n.attach(r),r}function Wi(e){let t=new Te(0),n=new Te(1),r=new j({uniforms:{flow:t,speed:n,noiseMap:{value:lt()}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 local;
      void main(){
        local=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      uniform sampler2D noiseMap;
      uniform float flow, speed;
      varying vec2 local;
      void main(){
        float aft=local.x+73.;
        float beam=abs(local.y);
        float grain=texture2D(noiseMap,vec2(aft-flow,local.y)*.023).r;
        float swell=texture2D(noiseMap,vec2(aft-.8*flow,local.y)*.007).r;
        float line=6.+3.*smoothstep(-2.,10.,aft)+.106*aft;
        float crest=abs(beam-line+1.24*(swell-.5))/(1.+.028*max(aft,0.));
        float spray=(1.-smoothstep(.15,1.25,crest))*(1.-smoothstep(20.,132.,aft));
        float churn=smoothstep(76.,88.,aft)*(1.-smoothstep(88.,145.,aft));
        churn*=1.-smoothstep(3.,13.,beam-2.*swell);
        float foam=(.92*spray+.65*churn)*smoothstep(-2.,1.,aft);
        foam*=.26+.74*smoothstep(.14,.87,grain+.32*swell);
        gl_FragColor=vec4(.59,.88,1.,foam*speed);
      }
    `}),i=new I(new N(152,60),r);i.position.set(31,.09,0),i.rotation.x=-Math.PI/2;let a=new M;return a.add(i),e.add(a),(e,r)=>{a.rotation.y=r<0?Math.PI:0,n.value=Math.abs(r),t.value=e*4.4}}function Gi(e){let t=new M;t.name=`Ferry crossing`,e.add(t);let n=Ui(t),r=Wi(t),i=Lt(n);return e=>{t.position.set(qi(e),-2.2,-100),n.position.y=.066*Math.sin(.97*e),n.rotation.x=.008*Math.sin(.82*e),n.rotation.z=.0025*Math.sin(.66*e),i(e),r(e,Math.cos(Ki(e)))}}var Ki,qi,Ji,Yi,Q,Xi,Zi,Qi,$i=e((()=>{z(),Ft(),B(),dt(),it(),Ki=e=>Math.asin(90/305)-e*Math.PI/375,qi=e=>305*Math.sin(Ki(e)),Ji=610634,Yi=0xa5c5c6,Q=2639192,Xi=660769,Zi=0xffb349,Qi=0xffefb5}));function ea(e,t){let n=5701,r=()=>((n=Math.imul(1664525,n)+0x3c6ef35f)>>>0)/4294967296,i=[],a=[],o=[];for(let[e,n]of[{radius:522,tint:2118250,haze:3175048,height:76},{radius:461,tint:1192263,haze:1855331,height:44},{radius:392,tint:597547,haze:1193284,height:19}].entries()){let s=1024,c=new Float32Array(1025);for(let e=64;e>=1;e/=2)for(let t=e;t<s;t+=2*e)c[t]=(c[t-e]+c[t+e])*.5+(r()-.42)*(e/64)**.64;let l=new P(n.tint),u=new P(n.haze),d=new P;for(let f=0;f<=s;f++){let p=(f/s-.5)*3.56,m=Math.sin(p),h=-Math.cos(p),g=Math.max(.23,.56+.16*Math.sin(7*p+e)+.64*c[f])*n.height,_=n.radius+12*c[f],v=i.length/3;i.push(m*_,-3,h*_,m*_,g,h*_);let y=(c[Math.max(0,f-2)]-c[f])*.65;if(d.copy(l).multiplyScalar(De.clamp(1+y,.72,1.38)),a.push(u.r,u.g,u.b,d.r,d.g,d.b),f&&o.push(v-2,v,v+1,v-2,v+1,v-1),e!==2)continue;let b=Math.sin(p*22)+Math.cos(p*13);if(r()<.45+b*.27)for(let e=0;e<(b>.6?3:1);e++){let e=_-15-r()*11,n=-.23+r()**3*(g*.71),i=r()<.78?0xffb46d:9231615;t.add(m*e+r()*2,n,h*e,i,1.4+r()*2.3)}}}let s=new ze;s.setAttribute(`position`,new R(i,3)),s.setAttribute(`color`,new R(a,3)),s.setIndex(o);let c=new I(s,new Me({vertexColors:!0,fog:!1}));c.name=`Olympic ridges`,e.add(c)}function ta(e,t,n,r,i){let a=n+12+38*Math.cos(i),o=32+38*Math.sin(i);for(let i of[-1,1]){let s=r+5*i,c=i===1?aa:oa;function l(t,n,r,i,a,o=c){e.box(o,(t+r)/2,(n+i)/2,s,Math.hypot(r-t,i-n),a,a,Math.atan2(i-n,r-t))}for(let r of[-1,1]){let i=n+r*12;e.box(ia,i,2.08,s,6,2.3,2),l(i,2.6,n+r*9,32,1.45),l(i,13,n-r*9,31,.64,oa),l(n+r*9,32,n+6,50,1.2),t.add(i,4,s,sa,3.84)}l(n+6,50,n-21,32,.38,ia),l(n-24,32,n+12,32,1.55),l(n+12,32,a,o,1.49),l(n+6,50,a,o,.41,ia),l(n+6,50,(a+n+12)/2,(o+32)/2,.37,ia),l(n+6,50,n+6,52,.54),l(n-13,14,n+13,14,1.14);for(let e of[n+5,n+10])l(e,31,e,19,.31,ia);e.box(0xed343d,a,o,s,1.34,1.72,1.8),t.add(a,o+.89,s,0xff032c,6.1),t.add(n+6,52,s,0xff1234,4.6),t.add(n-23,33,s,0xff2135,4.4)}e.box(ia,n-4,31.3,r,34,1.35,12),e.box(oa,n+6,50,r,2,1.55,11),e.box(oa,n+7.5,18.88,r,8,1,11),e.box(oa,a,o,r,1.4,1.4,10.1),e.box(9909555,n-15,34.6,r,11,4.2,10.82),e.box(ia,n-15,36.99,r,11.88,.76,11.4),e.box(sa,n-15,35,r+5.48,7,.93,.14),e.box(ia,n+3,29.6,r+5.6,4.34,3,2.7),e.box(0x98cee4,n+3,29.6,r+7,3.61,1.38,.26),t.add(n+3,28,r+7.2,0xffc672,5.73)}function na(e,t){let n=new V;n.box(ia,-216,-.7,-186,188,3.6,49),n.box(4478562,-216,.99,-186,188,.42,49.2);for(let e=0;e<24;e++){let r=-126-7.8*e;n.box(ia,r,-1,-161.2,1.4,4,1.1),n.box(sa,r,.7,-160.57,.81,.39,.37),t.add(r,.7,-160.3,sa,2.62),e%3==0&&(n.box(ia,r,7.5,-162,.41,13,.41),n.box(0xffda87,r,14,-162,2.5,.81,1),t.add(r,14,-161,0xffba5f,7));for(let t=0;t<1+e*11%3;t++){let i=[1065814,6959153,7876132,3891312][(e+t)%4];n.box(i,r,2.5+2.67*t,-183,7.68,2.56,3.3)}}ta(n,t,-154,-171,1.12),ta(n,t,-214,-170,.76),ta(n,t,-277,-176,1.19);let r=n.mesh(e,!0);r.name=`South terminal`}function ra(e){let t=new M;t.name=`Elliott Bay`;let n=new rt;ea(t,n),na(t,n),n.attach(t);let r=Gi(t);return e.add(t),r(0),r}var ia,aa,oa,sa,ca=e((()=>{z(),$i(),it(),B(),ia=1057073,aa=0x9b342e,oa=5318192,sa=0xffc064}));function la(e,t,n,r,i,a=i){let o=n.clone().lerp(r,.5),s=r.clone().sub(n);e.box(t,o.x,o.y,o.z,i,s.length()+.035,a,Math.atan2(-s.x,s.y))}function ua(e){let t=[],n=[],r=[],i=new ze,a=new j({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:{value:0}},vertexShader:`
      attribute vec2 info;
      attribute vec3 tint;
      varying vec2 st;
      varying vec3 ink;
      void main(){
        st=info;
        ink=tint;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 st;
      varying vec3 ink;
      uniform float seconds;
      void main(){
        float x=abs(st.x);
        float sweep=pow(.5+.5*cos(st.y-seconds*.83),9.);
        float glow=exp(-x*4.)*(.54+.24*sweep);
        float core=1.-smoothstep(.025,.075+min(.25,fwidth(st.x)),x);
        gl_FragColor=vec4(ink*(glow+core*.94)+vec3(.83,.98,1.)*core*(.11+.45*sweep),1.);
      }`}),o=new I(i,a);return o.name=`Wheel light ribbons`,e.add(o),{strip(e,i,a,o,s){let c=new L(e.y-i.y,i.x-e.x,0).normalize().multiplyScalar(a),l=new P(o);for(let a of[0,1,2,2,1,3]){let o=a%2?1:-1,u=(a<2?e:i).clone().addScaledVector(c,o);t.push(u.x,u.y,u.z),n.push(o,s),r.push(l.r,l.g,l.b)}},finish(){return i.setAttribute(`position`,new R(t,3)),i.setAttribute(`info`,new R(n,2)),i.setAttribute(`tint`,new R(r,3)),e=>a.uniforms.seconds.value=e}}}function da(e){let t=new M;t.name=`Great Wheel rotor`,t.position.copy(kt),e.add(t);let n=new V,r=new V,i=ua(t),a=(e,t,n)=>{let r=ga*e/42;return new L(t*Math.sin(r),-t*Math.cos(r),n)};for(let e=0;e<42;e++){let t=ga*e/42,o=a(e,At,0);n.tube(ha,o.x,o.y,0,.095,3.76,0,Math.PI/2);for(let o of[-1,1]){let s=o*1.74,c=a(e,At,s),l=a(e+1,At,s),u=a(e+.5,At-.44,s);la(n,$,c,l,.19),la(n,$,c,u,.09),la(n,$,l,u,.09),la(n,$,u,a(e+1.5,At-.44,s),.11),la(n,$,a(e+.76,1.54,s),u,.095),la(n,$,a(e+.24,1.54,s),u,.095);let d=s+o*.13;i.strip(a(e,At,d),a(e+1,At,d),1.12,Mt,t),e%2==0&&i.strip(a(e+.5,1.4,d),a(e+.5,At-.44,d),.56,Ot(e),t),r.dot(It,c.x,c.y,s+.16*o,.27,.27,.18);for(let t=1;t<7;t++){let n=a(e+t/7,At-.42,d);r.box(t%3==0?It:Mt,n.x,n.y,n.z,.084,.084,.07)}}}for(let e of[-1,1])n.tube(ha,0,0,1.64*e,1.96,.5,0,Math.PI/2),r.tube(Mt,0,0,1.91*e,1.78,.12,0,Math.PI/2);n.mesh(t),r.mesh(t,!0);let o=i.finish();return(e,n)=>{t.rotation.z=e,o(n)}}function fa(e){let t=new M;t.position.copy(kt),e.add(t);let n=new V,r=new V,i=ua(t);n.tube($,0,0,0,.91,8.6,0,Math.PI/2);for(let e of[-1,1]){let t=e*3.7;for(let r of[-1,1]){let a=r*11.85;n.box(ha,a,-kt.y-1.55,t,4.45,3.7,5.65),n.box($,a,-kt.y+.2,t,3.9,.38,4.2),n.box(ha,a,-kt.y+.59,t,2.3,.43,2.4);let o=new L(a,-kt.y+.65,t),s=new L(0,0,t);la(n,$,o,s,1.08,1.12);for(let t of[-.41,.41]){let n=new L(t,0,e*.58);i.strip(o.clone().add(n),s.clone().add(n),.68,t*r<0?Rt:Mt,0)}}n.tube(ha,0,0,t,1.7,1.24,0,Math.PI/2);for(let[n,i,a]of[[1.61,.68,Mt],[1.42,.76,ha],[1.25,.84,Rt],[1.15,.91,It]])r.tube(a,0,0,t+i*e,n,.1,0,Math.PI/2)}return n.mesh(t),r.mesh(t,!0).name=`Great Wheel · hub`,i.finish()}function pa(e){let t=new V,n=new V,r=new V;t.soft(ha,0,-2.59,0,2.64,.21,2.89),t.soft($,0,-2.45,0,2.52,.09,2.8),t.soft(ha,0,-.22,0,2.63,.21,2.94),t.tube($,0,-.08,0,.17,3.05,0,Math.PI/2),n.box(0xffd6a2,0,-.35,0,.53,.035,1.32);for(let e of[-1,1]){t.box(4204091,e*.94,-2.17,0,.53,.47,2.5),t.soft(9777989,e*.94,-1.9,0,.54,.11,2.5),t.box(ha,e*1.24,-1.88,0,.085,1.06,2.78),t.box(0xefaa73,e*1.18,-1.32,0,.06,.047,2.68),r.box(7593194,e*1.24,-.83,0,.02,1,2.71),n.box(Mt,e*1.306,-2.55,0,.04,.078,2.83);for(let n of[-1,1])t.box($,e*1.21,-1.27,n*1.35,.082,2.32,.095),t.box(ha,e*1.18,-1.27,n*1.3,.058,2.32,.055);t.box(ha,0,-2.26,e*1.36,2.44,.35,.065),t.box(0xb96f4b,0,-2.085,e*1.36,2.42,.039,.077),r.box(7396588,0,-1.2,e*1.36,2.41,1.76,.02),n.box(Mt,0,-2.55,e*1.43,2.6,.102,.041),n.box(Rt,0,-.23,e*1.48,2.54,.052,.03),n.box(It,0,-2.53,e*1.46,1.6,.038,.02)}let i=[t,n,r].map((t,n)=>{let r=t.mesh(new M,n!==0);n===2&&(r.material.transparent=!0,r.material.opacity=.045,r.material.depthWrite=!1);let i=new de(r.geometry,r.material,42);return i.name=[`Gondolas`,`Cabin lights`,`Windows`][n],i.frustumCulled=!1,e.add(i),i}),a=new L,o=new Le;return e=>{for(let t=0;t<42;t++){Nt(e+ga*t/42,a),o.makeScale(.9,1,1).setPosition(a);for(let e of i)e.setMatrixAt(t,o)}for(let e of i)e.instanceMatrix.needsUpdate=!0}}function ma(e){let t=da(e),n=pa(e),r=fa(e);return(e,i)=>{t(e,i),n(e),r(i)}}var $,ha,ga,_a=e((()=>{z(),B(),zt(),Pt(),$=7703713,ha=1124410,ga=Math.PI*2})),va,ya=e((()=>{va=`varying vec2 st;
uniform float seconds;
uniform sampler2D artwork;

void main(){
  vec3 rgb=texture2D(artwork,st).rgb;
  float t=mod(seconds,16.);
  float daylight=1.-smoothstep(14.35,15.,t);
  float column=st.x-.28*st.y;
  float warmth=1.-smoothstep(.02,.25,abs(column-.12-.021*t));
  float rim=1.-smoothstep(.68,.96,length((st-vec2(.49,.53))*vec2(1.86,2.02)));
  float seam=abs(fract(st.x*15.)-.5);
  float mullion=smoothstep(.466,.499,seam)*max(0.,1.-fwidth(st.x)*24.);
  float rows=st.y*119.;
  float scan=.07*(1.-smoothstep(.22,.58,fwidth(rows)))*sin(rows*6.283+seconds*2.);
  vec3 light=rgb*(rgb+.11)*vec3(1.63,1.52,1.46);
  light+=rgb*vec3(.63,.235,.06)*warmth*daylight;
  float visibility=smoothstep(.008,.29,rgb.r)*rim;
  gl_FragColor=vec4(light*(1.+scan-.36*mullion),visibility*(.49+.45*daylight));
}
`})),ba,xa=e((()=>{ba=`uniform float seconds;
varying vec2 st;

float filament(float d,float radius){
  return 1.-smoothstep(radius,radius+max(.002,fwidth(d)),abs(d));
}

void main(){
  vec2 p=mat2(.963,.27,-.27,.963)*st;
  p.x*=1.22;
  float edge=length(p*vec2(1.05,1.));
  // Bend a set of broken loops around a tilted arch. Vary both spacing
  // and the breaks so they remain distinct when seen from the wheel.
  vec2 q=p-vec2(.04,.06);
  q.x+=.066*cos(4.4*p.y)+.14*p.y;
  q.y+=.06*sin(p.x*4.6)+.031*cos(7.*p.y);
  float spine=clamp(q.y,-.22,.13);
  vec2 curl=q-vec2(.088*spine,spine);
  float r=length(curl)+.014*sin(q.x*17.+q.y*5.);
  float a=atan(q.y,q.x);
  float groove=r*72.;
  float ring=floor(groove/6.283+.5);
  float cut=cos(ring*2.39+a*2.6);
  float detail=smoothstep(-.999,-.91,cut)*smoothstep(.018,.065,r);
  detail*=smoothstep(-.68,-.41,p.y+.18*cos(ring*3.62));
  float ridge=.5+.5*cos(groove);
  float lines=mix(.48,smoothstep(.26,.81,ridge),1.-smoothstep(.029,.08,fwidth(r)));
  float front=.77*sin(seconds*.8+.4);
  float scan=exp(-13.*abs(st.y-front));
  float band=filament(st.y-front,.009)*(1.-smoothstep(.81,.99,abs(st.x)));
  float opacity=lines*(.025+.975*detail)*(1.-smoothstep(.68,.89,edge));
  vec3 color=mix(vec3(.021,.53,1.),vec3(.2,1.,.92),smoothstep(-.72,.46,st.y+scan));
  gl_FragColor=vec4(color+band+.34*scan,clamp(.94*opacity+.68*band,0.,1.));
}
`}));function Sa(e,t,n){e.name=`Sunbreak · weather service`;let r=new M,i=new V;r.position.set(0,1,.46),e.add(r);for(let e of[11.35,11.6])i.shape(new A(e,.064,4,68,Math.PI),0xff651a,0,0,0);for(let e of[-1,1]){i.box(0xff5726,11.62*e,-4,.04,.13,8,.12);for(let t=0;t<3;t++)i.box(0xe6391f,11.62*e,-8.5-t*.65,.05,.19,.35,.11)}Jt(r,i,t,.16);let a=new de(new ke(.78,3.35,.38),new Me({fog:!1}),15);a.name=`Sunbreak · complimentary seconds`;let o=new Le;for(let e=0;e<15;e++){let t=(e-7)*Math.PI/15;a.setMatrixAt(e,o.makeRotationZ(t).setPosition(-Math.sin(t)*14,Math.cos(t)*14,.3))}r.add(a);let s=new N(29.6,44.4,38,52),c=s.getAttribute(`position`);for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=Math.max(0,1-((t+.85)/11.7)**2-((n-2.5)/11.8)**2),i=Math.exp(-(((t+7.8)/1.65)**2+((n-2.9)/2.2)**2)),a=Math.exp(-(((t+.5)/5.3)**2+((n+7)/5.8)**2));c.setZ(e,.94+r*2.65+i*1.38+a*.98)}let l=new I(s,new j({transparent:!0,depthWrite:!1,uniforms:{artwork:{value:n},seconds:t},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:va}));l.name=`Sunbreak · first light`,l.renderOrder=2,e.add(l),Kt(e,35,0xe53018,.18),qt(e,`SUNBREAK`,30.4,-13.8,1.25);let u=new P(0xff9431),d=new P(8070156),f=-1;return e=>{let t=15-Math.floor(e%16);if(t!==f){f=t;for(let e=0;e<15;e++)a.setColorAt(e,e<t?u:d);a.instanceColor.needsUpdate=!0}}}function Ca(e,t){e.name=`Civis · identity`;let n=new V,r=2743544;for(let e of[-1,1])for(let t of[-1,1])n.box(r,e*6.34,t*6.47,.41,2.22,.14,.19),n.box(r,e*7.4,t*5.41,.41,.14,2.23,.19),n.box(6525695,e*7.4,t*3.89,.41,.14,.36,.15);Jt(e,n,t,.15),Kt(e,21,1554423,.18);let i=new I(new N(14.7,14.7,30,30),new j({transparent:!0,depthWrite:!1,uniforms:{seconds:t},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv*2.-1.;
        vec3 p=position;
        p.z+=2.15*max(0.,1.-dot(st,st));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:ba}));i.position.z=.6,i.renderOrder=1,i.name=`Civis · scan`,e.add(i),qt(e,`CIVIS`,19.98,-8.75,.54)}function wa(e,t){e.name=`Helix · family planning`;let n=new V,r=new M;r.position.set(0,.57,6.43),r.rotation.z=-.46,e.add(r);let i=e=>e*Math.PI*3.15;for(let e of[-1,1]){let t=Array.from({length:52},(t,n)=>{let r=n/51;return new L(e*3.97*Math.cos(i(r)),(r-.5)*21.1,e*3.97*Math.sin(i(r)))}),r=new Ne(t);n.shape(new Ee(r,90,.44,8,!1),e>0?4810751:0xd35bff,0,0,0);for(let t of[1,1.13])n.shape(new Ee(r,90,.105,5,!1),e>0?8775679:0xff9cbc,0,0,0,t,1,t)}for(let e=0;e<28;e++){let t=e/27,r=(t-.5)*21.1,a=new F(.124,.124,7.68,8).rotateZ(Math.PI/2).rotateY(-i(t));n.shape(a,e%3?5938175:0xa6deff,0,r,0);for(let e of[-1,1]){let a=i(t);n.dot(e===1?0xa4daff:0xf0adff,e*4*Math.cos(a),r,e*4*Math.sin(a),.49,.49,.49)}}let a=Jt(r,n,t,.16);return a.name=`Helix · selection`,qt(e,`HELIX`,28.4,-14.41,.68),e=>{a.rotation.y=.39*e}}var Ta=e((()=>{z(),B(),Wt(),Gt(),ya(),xa()})),Ea,Da=e((()=>{Ea=`uniform float seconds;
varying vec4 ink;
varying vec2 p;

float line(float d,float size) {
  float aa=max(.005,fwidth(d));
  return 1.-smoothstep(size,size+aa,abs(d));
}

void main(){
  float t=seconds*.61;
  float r=length(p);
  float angle=atan(p.y,p.x);
  float rim=line(r-.73,.017);
  float rays=pow(.5+.5*cos(angle*12.-t),10.);
  float halo=exp(-2.*r*r);
  float glyph;
  if(ink.w<.5){
    // A tide dial with a sweeping hand and three wave crests.
    float water=p.y-.115*sin(p.x*6.+t*2.);
    float swell=line(water,.036)+line(water+.23,.021)+line(water-.23,.021);
    glyph=rim+.76*swell*(1.-smoothstep(.43,.63,r));
    glyph+=line(r-.85,.08)*rays;
  }else if(ink.w<1.5){
    // Nested chevrons climbing a vertical transit sign.
    float v=p.y+.54*abs(p.x);
    float pass=.5+.5*sin(v*4.-t*2.);
    glyph=(line(v-.9,.08)+line(v-.23,.08)+line(v+.44,.08))*(.55+.53*pass);
    glyph+=line(abs(p.x)-.82,.023)*(1.-smoothstep(1.,1.38,abs(p.y)));
  }else{
    // Radiating petals around the disk of a neon sun.
    float ray=.52+.17*sin(7.*angle+t);
    glyph=1.-smoothstep(.25,.32,r)+line(r-ray,.033)+rim*.61;
  }
  float border=abs(p.y);
  glyph+=line(border-1.23,.028)*(1.-smoothstep(.51,.84,abs(p.x)));
  glyph+=line(border-1.45,.06)*rays;
  float falloff=(1.-smoothstep(.86,1.,abs(p.x)))*(1.-smoothstep(1.5,1.8,border));
  vec3 color=ink.rgb*(.62*halo+.9*glyph)+vec3(.25,.25,.3)*glyph*glyph;
  gl_FragColor=vec4(color,falloff*(.87+.09*sin(p.y*14.-t*3.)));
}
`}));function Oa(e,t){let n=[];for(let e=0;e<3;e++){let t=9-e*2;for(let r=0;r<t;r++){let i=2*Math.PI*(r/t+.043*e);n.push(new Xt((t,n,r)=>{let a=(10.6-2.6*e)*t,o=(n*2-1)*Math.sin(t*2.96)**.64*(3.15-e*.44),s=1.6+e*1.36+2.7*t+o**2*.18+Math.sin(3*t);r.set(Math.cos(i)*a-Math.sin(i)*o,Math.sin(i)*a+Math.cos(i)*o,s)},16,8))}}let r=new I(ot(n),new j({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
      varying vec2 st;
      uniform float seconds;
      void main(){
        st=uv;
        vec3 p=position;
        float pulse=sin(seconds*.76-length(p.xy)*.33);
        p.xy*=.95+.07*pulse;
        p.z+=1.37*uv.x*pulse;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 st;
      uniform float seconds;
      void main(){
        float vein=pow(.5+.5*cos(st.y*37.7),6.);
        float margin=min(1.-st.x,min(st.y,1.-st.y));
        float edge=1.-smoothstep(.01,.062+fwidth(margin),margin);
        float flash=pow(.5+.5*cos(st.x*5.-seconds*1.25),6.);
        vec3 dye=mix(vec3(1.,.59,.14),vec3(1.,.025,.38),smoothstep(.12,.76,st.x));
        dye+=vec3(.04,.28,.4)*edge;
        gl_FragColor=vec4(dye,.26+.65*edge+.15*vein+.13*flash);
      }`}));r.name=`Puget Blooms petals`,e.add(r)}function ka(e,t){let n=[],r=[[4,72,0,4847359],[6,46,1,0xff962e],[8,85,2,0xff4687],[10,52,0,5362175],[-4,65,2,0xfe4974],[-6,87,0,8360703],[-8,44,1,4521900],[-10,75,2,0xffae3f]];function i(e,t,i,a,o){let s=r.find(([t])=>t===e);if(!s)return o;let[,c,l,u]=s,d=Math.sign(e),f=t-d*a/2,p=new N(2,2,12,1),m=p.getAttribute(`position`),h=new P(u),g=[];for(let e=0;e<m.count;e++){let t=d*m.getX(e),n=m.getY(e),r=Math.min(1,Math.max(0,.5+1.5*t)),a=Math.max(0,-t-1/3)*18+3-4.5*Math.sin(r*Math.PI/2),o=Math.max(0,t-1/3)*18+3-4.5*Math.cos(r*Math.PI/2);m.setXYZ(e,f+d*a,c-22+20*n,i+o),g.push(h.r,h.g,h.b,l)}return p.setAttribute(`dye`,new R(g,4)),n.push(p),c}function a(){let r=new I(ot(n),new j({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
        attribute vec4 dye;
        varying vec4 ink;
        varying vec2 p;
        void main(){
          ink=dye;
          p=(uv*2.-1.)*vec2(1.,1.8);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:Ea}));r.name=`Outer waterfront lights`,e.add(r)}return{mount:i,finish:a}}var Aa=e((()=>{z(),Yt(),nt(),Da()})),ja,Ma=e((()=>{ja=`uniform float seconds;
varying vec3 local;
varying float facing;
#ifdef PLANET
uniform sampler2D grain;

float gas(vec2 p) {
  return texture2D(grain,p/256.).r;
}
#endif

void main(){
  vec3 gold=vec3(1.,.72,.32);
  vec3 fire=vec3(1.,.12,.06);
#ifdef PLANET
  // A rotating atmosphere, with jet streams at different latitudes.
  vec3 n=normalize(local);
  vec2 flow=vec2(atan(n.x,n.z)*3.-seconds*.49,n.y*14.);
  flow.x+=sin(n.y*11.+.2*seconds);
  float curl=gas(flow*.56);
  float storm=gas(flow+curl)+.36*gas(3.*flow+curl);
  float bands=sin(n.y*39.+storm*3.);
  float light=smoothstep(-.74,.91,dot(n,vec3(-.86,.45,.28)));
  vec3 vapor=mix(fire,gold,smoothstep(.38,1.,storm+.17*bands));
  vec3 color=mix(vec3(.55,.04,.31),vapor,light);
  float rim=pow(1.-abs(clamp(facing,-1.,1.)),2.);
  float scan=local.y*2.5+seconds*.71;
  float lines=cos(6.283*scan)*(1.-smoothstep(.2,.55,fwidth(scan)));
  gl_FragColor=vec4(color*(.84+.12*lines)+rim*vec3(1.,.75,.52),.76+.24*rim);
#else
  // Thin, broken rings with a bright travelling head.
  float r=length(local.xy);
  float arc=atan(local.y,local.x);
  float sweep=pow(.5+.5*cos(arc-seconds*.63),14.);
  float falloff=1.-smoothstep(1.2,3.,abs(r-12.));
  float line=abs(r-12.);
  float filament=1.-smoothstep(.07,.14+fwidth(r),line);
  float dust=.32+.42*sin(r*15.)+.16*sin(arc*100.);
  float aura=exp(-2.1*line)+.55*exp(-3.*abs(line-1.47));
  gl_FragColor=vec4(mix(gold,vec3(1.,.95,.85),sweep),falloff*(filament+aura*(.74+.25*dust)+.76*sweep));
#endif
}
`}));function Na(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=1024,o.height=320;let s=o.getContext(`2d`);s.textAlign=`center`,s.shadowBlur=32,s.shadowColor=r,s.fillStyle=r,s.font=`900 154px Arial, sans-serif`,s.fillText(t,512,168,905),s.fillStyle=`#fff5ea`,s.font=`bold 60px monospace`,s.fillText(n,512,252,912);let c=new je(o);c.colorSpace=ge;let l=new I(new N(a,a*320/1024),new Me({map:c,transparent:!0,depthWrite:!1,blending:2,fog:!1}));l.position.set(0,i,.34),e.add(l)}function Pa(e,t){e.name=`Offworld passage`;let n=lt(),r=e=>new j({transparent:!0,depthWrite:e,blending:e?1:2,side:e?0:2,forceSinglePass:!0,uniforms:{seconds:t,grain:{value:n}},defines:e?{PLANET:1}:{},vertexShader:`
      varying vec3 local;
      varying float facing;
      void main(){
        local=position;
        vec4 p=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*normal),normalize(-p.xyz));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:ja}),i=new I(new we(8.9,56,36),r(!0)),a=new I(new Se(9,15,100),r(!1));a.renderOrder=1;let o=new M;o.position.z=8.3,o.scale.set(.92,.92,.54),o.rotation.z=.36,a.rotation.x=1.34,o.add(i,a),e.add(o),Na(e,`OFFWORLD`,`F R E E   P A S S A G E`,`#ff7851`,-15,31);let s=new V;for(let e of[9.8,10.4])s.shape(new A(e,.095,4,64),0xff733e,0,0,.25);for(let e=0;e<48;e++){let t=Math.PI*e/24;s.box(0xffbe8a,11.3*Math.sin(t),11.3*Math.cos(t),.25,.14,e%4?.39:1,.15,-t)}return s.mesh(e,!0),Fa(e,32,0xff5023),e=>{a.rotation.x=1.34+.11*Math.sin(e*.24)}}function Fa(e,t,n){let r=new I(new N(t,t),new j({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:new P(n)}},vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,.47*(1.-smoothstep(.09,1.,dot(p,p))));
      }`}));r.position.z=.18,e.add(r)}function Ia(e,t,n){let r=ka(e,t),i=[et(e,t,`SOMNA`)];function a(a,o,s,c,l,u){function d(t,n=1){let r=new M;return r.position.set(s,t,c),r.rotation.y=Math.PI,r.scale.setScalar(n),e.add(r),r}if(a===0&&Math.abs(o)===2){let e=o>0,n=d(e?49:54);e&&(n.name=`Puget Blooms`);let r=e?0xff2471:4801509;Fa(n,29,r);let a=new V;e&&a.shape(new A(10.9,.12,5,72),r,0,0,.34);for(let e of[-1,1])a.box(r,e*13,-1,.36,.19,30,.12);return a.mesh(n,!0),e?(Oa(n,t),Na(n,`BLOOMS`,`P U G E T   S O U N D`,`#ff4c8a`,-15.4,24)):i.push(wa(n,t)),{w:30,h:e?67:72}}if(a===1&&o===0){let e=d(46,1.27);return i.push(Sa(e,t,n)),{w:36,h:77}}if(a===0&&o===1)return i.push(Pa(d(34),t)),{w:33,h:57};if(a===0&&o===-1){let e=d(27,1.55);return e.position.z-=.65,Ca(e,t),{w:32,h:44}}if(a===1&&Math.abs(o)===2){let e=d(55),t=o>0;e.name=t?`Luna Hotel`:`Tideline Ferries`;let n=t?`#ff4579`:`#69e5ff`,r=new M;r.rotation.z=t?-Math.PI/2:Math.PI/2,e.add(r),Na(r,t?`LUNA`:`TIDELINE`,t?`H O T E L`:`F E R R I E S`,n,0,38);let i=new V;for(let e of[-1,1])for(let n=-6;n<=6;n++)i.box(t?0xff3075:5692927,e*6.5,n*2.86,.33,.19,2.58,.12);i.mesh(e,!0);let a=new M;return a.scale.y=2.8,e.add(a),Fa(a,16,t?0xfc2367:2075903),{w:l,h:Math.max(u,83)}}return{w:l,h:a===0?r.mount(o,s,c,l,u):u}}return{tower:a,finish:r.finish,update(e,t){for(let n of i)n(e,t)}}}var La=e((()=>{z(),Ta(),Aa(),Ze(),B(),dt(),Ma()}));function Ra(e){return Math.floor(e/2)*256}function za(){let e=document.createElement(`canvas`);e.width=1024,e.height=1792;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`,vt.forEach((e,n)=>{t.save(),t.translate(n%2*512,Ra(n)),yt(t,e,512,84,qe[n][2]/qe[n][3]),t.translate(0,84),bt(t,e,512,172),t.restore()});let n=new je(e);return n.colorSpace=ge,n.anisotropy=4,n}function Ba(e,t,n){let i=m(e,`Hillclimb`),o=t.box.bind(t),s=n.box.bind(n),c=[],l=[],d=[],f=1779504,p=0xb0744a,h=4609124;function g(e,t,n,r,i,a,o,s=!1){let u=c.length/3;for(let u of[-.5,.5])for(let d of[-.5,.5])c.push(t+a*d*Math.cos(i),n+o*u,r-a*d*Math.sin(i)),l.push((e%2*512+256+506*d)/1024,1-(Ra(e)+(s?42-79*u:170-166*u))/1792);d.push(u,u+1,u+3,u,u+3,u+2)}for(let e of[-1,1]){let t=e>0?[2,4,3,0,11,5,13]:[7,1,6,8,12,10,9];for(let n=0;n<7;n++){let c=t[n],l=Number.parseInt(vt[c].hue.slice(1),16),d=57.5+7*n,m=[0,2,4,4,5.4,7,8][n],[_,v,b,S]=qe[c],C=-e*y,w=m+[4.93,5.3,4.76,5.17,4.85,5.6,4.98][n],T=[6499875,9326897,7815729,3756628][c%4];if(o(f,e*14.34,w/2,d,4.81,w,6.994),o(h,e*13.435,w+.12,d,6.738,.209,7),o(f,e*10.53,m+3.68,d,1.975,1.1,6.98),g(c,e*11.876,m+1.61,d,C,6.54,3.131),g(c,e*9.5,m+3.65,d,C,b,S,!0),i.bay(e*9.95,m,d,C,[.23,.12,.61,.05,.3,.75,.56][c%7],e=>{if(ht(e,vt[c],6.89,1.95,_,v,c),m>0){e.brick.box(T,0,-m/2,-.981,6.991,m,2.11);for(let t of[-1,1]){let n=t*2.18;e.metal.box(a,n,-1.142,.081,1.492,.758,.089);for(let t=0;t<6;t++)e.metal.box(h,n,-.875-.1*t,.162,1.332,.041,.129,0,.24);e.wood.box(x,t*3.265,-m*.5,.124,.252,m,.25),e.metal.shape(E,D,t*3.019,-m*.5,.242,.065,m,.065)}}let t=w-m;e.brick.box(T,0,(t+4.18)/2,-.82,6.98,t-4.18,2.19),e.wood.box(_===`books`?r:x,0,3.64,.299,6.97,1.062,.191),e.metal.box(a,0,3.65,.409,b+.166,S+.139,.058),e.metal.box(D,0,4.226,.344,6.92,.112,.37);for(let t of[-1,1])e.metal.box(D,t*(b/2+.12),3.66,.424,.041,S,.12);if(c%3==0)for(let n=-7;n<=7;n++)e.wood.box(r,n*.431,t-.154,.292,.166,.26,.194);else{let n=c%4==1?4:7;for(let r=-Math.floor(n/2);r<Math.ceil(n/2);r++){let i=(r+(n===4?.5:0))*5.73/n,o=5.1/n,s=c%2?.368:.296;e.wood.box(u,i,t-.356,.296,o,s,.136),e.light.box((r+c)%3?2901329:l,i,t-.356,.37,o-.077,s-.082,.012),e.metal.box(a,i,t-.356,.391,.05,s,.042)}}if(c%4==1)e.brick.box(T,1.99,t+.92,-.655,.614,1.827,.643),e.metal.box(u,1.99,t+1.91,-.655,.817,.16,.77);else if(c%4==2)for(let n of[-1,1])e.metal.shape(E,D,n*1.297,t+.672,-.929,.219,1.02,.219)}),n>0){o(h,e*9.66,m-.074,d,1.26,.188,6.98),o(p,e*9.09,m+.889,d,.079,.066,6.93),o(f,e*9.09,m+.46,d,.049,.045,6.93);for(let t=-3;t<=3;t++)o(f,e*9.09,m+.447,d+t*1.14,.047,.912,.046);for(let t of[-1,1])o(f,e*9.63,m+.889,d+t*3.42,1.1,.066,.078),o(h,e*9.99,m*.5,d+2.92*t,.071,m,.085),o(f,e*9.67,m-.605,d+t*2.789,.865,.915,.203);s(l,e*9.26,m-.19,d,.105,.062,4.72);for(let t=0;t<4;t++)o(h,e*10.06,m-.5-t*.186,d,.369,.05,4.05)}if(o(f,9.59*e,m+3.84,d+3.27,.98,.09,.12),o(f,9.14*e,m+3.53,d+3.27,.097,.64,.096),o(p,9.14*e,m+3.17,d+3.27,.275,.126,.31),s(0xffce8c,9.14*e,m+2.954,d+3.27,.179,.318,.195),o(f,9.14*e,m+2.78,d+3.27,.221,.057,.251),n===0){o(f,e*13.46,2,54.08,6.753,4,.176),g(c,e*13.46,1.81,53.968,Math.PI,5.83,2.68),i.bay(e*13.46,0,53.888,Math.PI,.25,e=>{e.window(0,1.81,.106,5.86,2.644);for(let t of[-2.17,0,2.17])e.pendant(t,2.595,.025,.177,D);e.brick.box(T,0,.216,0,6.8,.43,.28)}),o(f,13.46*e,3.71,53.75,6.27,1.24,.59),g(c,13.46*e,3.71,53.44,Math.PI,5.95,1.02,!0),s(l,13.46*e,3.03,53.55,6.13,.056,.17);for(let t=-3;t<=3;t++)o(f,13.46*e+t*.976,1.6,53.924,.086,3.14,.131);o(p,13.46*e,1.34,53.88,6.07,.076,.119)}}}i.finish();let _=new ze;_.setAttribute(`position`,new R(c,3)),_.setAttribute(`uv`,new R(l,2)),_.setIndex(d);let v=new I(_,new Me({map:za()}));v.name=`Hillclimb shop windows`,e.add(v)}function Va(e,t){let n=new Te(0);at(e,n);let r=[],i=Ia(e,n,t),a=new de(new ke,tt(e,n),1600),o=[],s=new Le,l=new P,u=0,d=57,f=()=>(d=Math.imul(d,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<7;e++)for(let t=-10;t<=10;t++){let n=e===0&&Math.abs(t)===1?4*t:0,c=e===0&&t===-2?68:78,d=t*39+f()*6-n,p=c+e*42+f()*8,m=19+f()*16,h=21+f()*14,g=12+e*11+(e>0?110:20)*f()**2,{w:_,h:v}=i.tower(e,t,d,p-h/2,m,g),y=f(),b=f();function x(n,r,i,c,f,m=0,h=0){function g(){a.setMatrixAt(u,s.makeScale(r,i,c).setPosition(d+m,n,p+h)),a.setColorAt(u++,l.setRGB(f,y,b))}t>=3&&t<=6&&e>=1&&e<=4?o.push(g):g()}if(e===0&&t===0)for(let e of[-1,1]){let t=14.51*e,n=v+e*1.4;x(n*.5,5.06,n,h,0,t-d),x(n+.2,5.31,.42,h+.11,1,t-d),x(n+1.35,4.03,2.41,h*.56,.5,t-d),x(n*.5,.22,n,h+.34,1,t-d-e*2.36),r.push(new L(t,n+3.5,p-h*.36))}else{if(e===0&&Math.abs(t)===2)for(let e of[-1,1])r.push(new L(d+_*.36*e,v+3.5,p-h*.34));if(e>1||e===1&&Math.abs(t)>2)st(x,_,v,h,b);else{x(v*.5,_,v,h,0),x(v+.2,_+.1,.42,h+.1,1),x(v+2,_*.54,3.7,h*.62,.5),t%3==0&&(x(v+6,.21,10,.21,.5),x(v+11,.69,.69,.69,1));for(let e of[-1,1])x(v*.73,.28,v*.54,h+.32,1,e*_*.48)}}}i.finish();let p=u;for(let e of o)e();a.count=u,a.name=`Downtown waterfront`,e.add(a);let m=new V,h=new V,g=2505802;for(let{x:e,y:t,z:n}of r){m.tube(g,e,t-1.7,n,.95,3.4);for(let r of[-.25,-1.05])h.tube(0xff945f,e,t+r,n,.99,.14)}wi(e,n,r),Ba(e,m,h),m.box(g,-2.5,-.33,11.5,19,.65,65),m.box(1517109,0,-2.005,222,840,4,356);for(let e=-190;e<=190;e+=5)Math.abs(e)<9||(m.box(g,e,1.54,45,.13,3.2,.13),h.box(0xffb065,e,3.21,45,.4,.22,.4));for(let e=0;e<=13;e++)for(let t of[-11.8,6.8])m.tube(g,t,-2.08,-20.5+e*4.9,.29,3.48),m.tube(0xc9764a,t,-.87,-20.5+e*4.9,.317,.15);for(let e=-11;e<=6;e+=2)m.tube(g,e,-2.1,-20.71,.24,3.6);m.box(g,0,-.09,-22.21,3.76,.23,2.56);for(let e of[-1,1]){for(let t=0;t<4;t++)m.tube(g,e*1.78,.56,-20.95-t*.79,.06,1.12);h.box(0xff9a64,e*1.78,1.13,-22.12,.09,.056,2.52),m.box(g,e*1.67,1.57,-20.73,.2,3.14,.21),h.box(Mt,e*1.67,1.74,-20.6,.065,2.45,.042);for(let t=0;t<6;t++)h.box(0xffc88a,e*1.41,.018,-21.19-t*.403,.27,.012,.07)}m.box(g,0,3.1,-20.73,3.73,.66,.26);let _=document.createElement(`canvas`);_.width=1024,_.height=192;let v=_.getContext(`2d`);Ut(v);let y=new je(_);y.colorSpace=ge;let b=new I(new N(3.63,.66),new Me({map:y}));b.position.set(0,3.1,-20.58),e.add(b),c(m.mesh(e).material,`metal`),h.mesh(e,!0);let x=new We,S=new N;x.setIndex(S.index),x.setAttribute(`position`,S.getAttribute(`position`)),x.setAttribute(`seed`,new Ce(Float32Array.from({length:25600},f),4)),x.instanceCount=6400;let C=new I(x,new j({uniforms:{seconds:n,aboard:{value:!1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
    attribute vec4 seed;
    uniform float seconds;
    uniform bool aboard;
    varying float alpha;
    void main(){
      float speed=8.+seed.w*3.;
      vec3 span=vec3(40.,24.,40.);
      vec3 p=mod(seed.xyz*span+vec3(seconds*1.15,-speed*seconds,0.)-cameraPosition+.5*span,span)-.5*span;
      float d=length(p);
      alpha=(.12+.26*seed.w)*smoothstep(aboard?1.9:.5,aboard?3.:1.9,d)*(1.-smoothstep(9.,18.,d));
      p+=cameraPosition;
      if(p.y<0.&&abs(p.x)<7.&&p.z>-21.)alpha=0.;
      if(p.y<10.8&&abs(p.x)<3.5&&p.z>99.4)alpha=0.;
      vec4 v=viewMatrix*vec4(p+position.y*vec3(-.029,.019*speed,0.),1.);
      v.x+=position.x*(.009+.0016*d);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    varying float alpha;
    void main(){gl_FragColor=vec4(.47,.74,1.,alpha);}
    `}));return C.name=`rain`,C.frustumCulled=!1,e.add(C),(e,t,r,o=!1)=>{a.count=o?p:u,i.update(e,r),n.value=e,C.material.uniforms.aboard.value=t}}var Ha=e((()=>{z(),Ht(),C(),Pt(),Di(),La(),B(),ct(),gt(),St(),_t(),s(),Je(),xt()})),Ua,Wa=e((()=>{Ua=`/world/assets/sunbreak-9XbrSkNT.webp`})),Ga,Ka=e((()=>{Ga=`uniform sampler2D grain;
uniform sampler2D mirror;
uniform vec2 framing;
uniform float seconds;
varying vec3 point;
varying vec4 clip;

float field(vec2 p) {
  return texture2D(grain,p/256.).r;
}

// Three taps soften the low resolution mirror and break up thin points of light.
vec3 reflected(vec2 scatter, vec2 blur) {
  vec2 uv = .5 + (clip.xy / clip.w) * vec2(.5,-.5) * framing.x;
  uv += scatter * vec2(framing.y,1.);
  return texture2D(mirror,uv).rgb * .52
       + (texture2D(mirror,uv+blur).rgb + texture2D(mirror,uv-blur).rgb) * .24;
}

#ifdef SEA
uniform float ferry;
varying vec2 slope;

// Intersect the reflection ray with each light's plane. This keeps the hot cores
// of the LED rim and moving windows in place below the level of the deck.
vec3 glints(vec3 ray) {
  float forward = max(.08,-ray.z);
  float wheelDepth = point.z + 25.;
  vec2 rim = point.xy + ray.xy * (wheelDepth/forward) - vec2(0.,27.2);
  float radius = abs(length(rim)-24.6);
  float visible = smoothstep(.07,.36,-ray.z)*smoothstep(-.08,.17,ray.y);
  vec3 blue = vec3(.021,.29,1.) * (.12*exp(-radius*.28)+1.4*exp(-radius*2.1));
  blue += vec3(.48,.76,.92)*exp(-radius*6.);
  blue *= smoothstep(0.,4.,wheelDepth);
  float shipDepth = point.z + 90.5;
  vec2 ship = point.xy + ray.xy * (shipDepth/forward) - vec2(ferry,7.15);
  float windows = exp(-.56*abs(abs(ship.y)-1.65)) * (1.-smoothstep(25.,32.,abs(ship.x)));
  vec3 amber = vec3(1.18,.5,.095) * windows * smoothstep(0.,6.,shipDepth);
  return (blue + amber) * visible;
}

vec3 harbor(vec3 eye, float distanceToEye) {
  vec2 p = point.xz;
  // Crosswind chops the larger swells. The short ripples run faster than their
  // parent waves on screen, but cover less distance per second in world space.
  vec2 wind = seconds * vec2(.23,.51);
  float swell = field((p-wind)*vec2(1.7,3.9)) - .5;
  float chop = field((p+wind.yx*.68)*vec2(5.,9.)) - .5;
  float ripple = field((p-wind*.41)*vec2(13.,28.)) - .5;
  float fine = field((p+wind*.18)*vec2(38.,59.)) - .5;
  vec2 gradient = slope + vec2(.22*chop+.11*swell-.09*fine, .34*swell-.16*chop+.29*ripple+.17*fine);
  vec3 normal = normalize(vec3(-gradient.x,1.,-gradient.y));
  vec3 tilt = mat3(viewMatrix) * vec3(gradient.x,0.,gradient.y);
  vec2 shift = vec2(tilt.x*(.1+.21*eye.y),tilt.z*.32 + tilt.y*.21);
  vec3 lights = reflected(shift,vec2(.0012,.0045+abs(chop)*.023));
  float grazing = pow(1.-clamp(dot(eye,normal),0.,1.),3.);
  float crest = smoothstep(-.18,.26,point.y+2.2);
  vec3 color = mix(vec3(.001,.009,.015),vec3(.004,.056,.081),crest);
  color *= .56+.7*swell+.37*chop+.54*grazing;
  color += lights * (.33+.52*grazing) * (.91+.59*ripple);
  color += glints(reflect(-eye,normal)) * (.56+.35*crest+.66*fine);
  color += vec3(.055,.27,.34)*smoothstep(.29,.58,length(gradient))*crest;
  float edge = max(max(-12.-p.x,p.x-7.),max(-21.-p.y,p.y-44.));
  color *= .41+.59*smoothstep(-.8,2.7,edge);
  return mix(color,vec3(.009,.073,.11),smoothstep(47.,260.,distanceToEye));
}

#else

float rain(vec2 p) {
  vec2 cell = p*3.2;
  float seed = field(floor(cell)+.5);
  float age = fract(seconds*1.52+seed*13.);
  vec2 center = .32+.36*fract(seed*vec2(33.,19.));
  float r = length(fract(cell)-center);
  float line = abs(r-.31*age);
  return (1.-smoothstep(.004,.049,line))*(1.-age)*step(.64,seed);
}

vec3 timber(vec3 eye, float distanceToEye) {
  vec2 p = point.xz;
  // Quarter-metre timbers with staggered butt joints, worn edges and paired
  // fasteners. The wet areas run across the joints while grain follows the wood.
  vec2 board = p/vec2(.25,4.8);
  board.y += floor(field(vec2(floor(board.x),0.)+.5)*5.)*.2;
  float stain = field(floor(board)+.5);
  vec2 seam = abs(fract(board+.5)-.5)*vec2(.25,4.8);
  float joint = min(seam.x,seam.y);
  float jointWidth = .005 + .55*fwidth(joint);
  float gap = (1.-smoothstep(.001,jointWidth,joint))*min(1.,.008/jointWidth);
  float nail = distance(seam,vec2(.047,.068));
  float bolt = 1.-smoothstep(.004,.009+min(.005,fwidth(nail)),nail);
  float bend = field(p*vec2(14.,1.9))-.5;
  vec2 timberUV = vec2(p.x+.011*bend+stain,p.y);
  float streak = field(timberUV*vec2(129.,3.5));
  float grit = field(p*vec2(225.,82.));
  float fleck = field(p*vec2(38.,15.));
  // Water runs along the timber and catches in the trough of the grain.
  float film = field(p*vec2(1.95,1.14))+.18*(fleck-.5)+.15*(.5-streak);
  float wet = smoothstep(.26,.69,film+.16*(.5-stain)+.12*gap);
  float ring = rain(p)*wet*(1.-smoothstep(3.,14.,distanceToEye));
  float grainLight = .44+.43*stain+.51*streak+.25*(grit-.5);
  vec2 rough = vec2(streak-.5, fleck-.5+.64*(grit-.5));
  rough *= vec2(.023,.083)*(1.07-.85*wet);
  rough.y += .026*ring;
  rough.y += (stain-.5)*.009;
  vec3 light = reflected(rough,vec2(.0018,.004+.011*(1.-wet)+.012*abs(grit-.5)));
  float gloss = (.28+.68*wet)*(1.-.69*eye.y);
  vec3 color = vec3(.029,.018,.015)*grainLight + vec3(.006,.012,.018)*(.85-.38*wet);
  color += light*gloss*(1.01+(grit-.5)*(.76-.4*wet));
  float arcade = exp(-.78*abs(p.x+6.5))*smoothstep(-15.,-10.,p.y);
  color += vec3(.35,.103,.018)*arcade*(.32+fleck+.31*wet)*grainLight;
  color += vec3(.004,.023,.088)*exp(-.16*(p.y+21.))*(.45+wet);
  color += vec3(.09,.14,.17)*ring;
  color += vec3(.042,.057,.068)*(1.-smoothstep(0.,.011,joint))*wet;
  color *= (1.-.92*gap)*(1.-.81*bolt);
  color += vec3(.105,.12,.135)*bolt*step(.068,seam.y)*streak;
  float margin = min(min(7.-p.x,p.x+12.),min(44.-p.y,p.y+21.));
  color *= .41+.59*smoothstep(.01,.44,margin);
  return mix(color,vec3(.011,.047,.071),smoothstep(19.,75.,distanceToEye));
}
#endif

void main() {
  vec3 eye = cameraPosition-point;
  float d = length(eye);
  #ifdef SEA
    vec3 color = harbor(eye/d,d);
  #else
    vec3 color = timber(eye/d,d);
  #endif
  gl_FragColor = vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function qa(e){let t=e?128:176,n=new N(2,2,t,t),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=-r.getY(e);r.setXYZ(e,23*t+42*t**3+840*t**11,-2.2,11+48*n+29*n**3+840*n**13)}return n}function Ja(e,t,n){let r=new Fe(1,1);n.addEventListener(`abort`,()=>r.dispose(),{once:!0});let i=new fe,a=1.18,o={grain:{value:lt()},mirror:{value:r.texture},seconds:{value:0},ferry:{value:qi(0)},framing:{value:new k(1/a,1)}};function s(t,n){let r=new j({uniforms:o,defines:n===`bay`?{SEA:1}:{},vertexShader:Ya,fragmentShader:Ga}),i=new I(t,r);return i.name=n,e.add(i),i}let c=s(new N(19,65),`deck`);c.rotation.x=-Math.PI/2,c.position.set(-2.5,0,11.5);let l=s(qa(t),`bay`);l.renderOrder=1;let u=new Ve,d=new Re,f=new Re;function p(e){i.copy(e,!1),i.position.y*=-1,i.rotation.x*=-1,i.zoom/=a,i.updateMatrixWorld(),i.updateProjectionMatrix(),u.setComponents(0,1,0,-.004).applyMatrix4(i.matrixWorldInverse),d.set(u.normal.x,u.normal.y,u.normal.z,u.constant),f.set(Math.sign(d.x),Math.sign(d.y),1,1).applyMatrix4(i.projectionMatrixInverse),d.multiplyScalar(2/d.dot(f));let t=i.projectionMatrix.elements;t[2]=d.x,t[6]=d.y,t[10]=d.z+1,t[14]=d.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}let m=-1/0;return function(n,a,s,u,d=!0){if(o.seconds.value=s,o.ferry.value=qi(s),o.framing.value.y=1/a.aspect,!d)return;if(a.rotation.x>=De.degToRad(a.fov/2)){m=-1/0;return}if(!u&&s>=m&&s-m<.1)return;m=s;let{width:f,height:h}=n.domElement,g=Math.min(.78,(t?640:1024)/Math.max(f,h));r.setSize(Math.max(1,Math.round(f*g)),Math.max(1,Math.round(h*g))),p(a);let _=n.getRenderTarget(),v=e.getObjectByName(`rain`),y=v?.visible,b=c.visible,x=l.visible;v&&(v.visible=!1),c.visible=l.visible=!1;try{n.setRenderTarget(r),n.render(e,i)}finally{n.setRenderTarget(_),c.visible=b,l.visible=x,v&&(v.visible=!!y)}}}var Ya,Xa=e((()=>{z(),$i(),dt(),Ka(),Ya=`
  uniform float seconds;
  varying vec3 point;
  varying vec4 clip;
  #ifdef SEA
    varying vec2 slope;
    // A horizontal orbit sharpens each crest, with a longer trough behind.
    void swell(vec2 k, float speed, float height, vec2 p) {
      float phase = dot(k,p) - seconds * speed;
      float shift = height * sin(phase);
      point.y += height * cos(phase);
      point.xz -= .69 * normalize(k) * shift;
      slope -= k * shift;
    }
  #endif
  void main() {
    point = (modelMatrix * vec4(position,1.)).xyz;
    #ifdef SEA
      vec2 p = point.xz;
      float nearPier = 1. - smoothstep(34.,83.,length(p));
      slope = vec2(0.);
      swell(vec2(.16,.51),2.29,.04+.105*nearPier,p);
      swell(vec2(-.75,.56),3.03,.083*nearPier,p);
      swell(vec2(.91,1.31),3.96,.045*nearPier,p);
      swell(vec2(-1.61,1.77),4.85,.023*nearPier,p);
    #endif
    clip = projectionMatrix * viewMatrix * vec4(point,1.);
    gl_Position = clip;
  }
`}));function Za(e){let t=e.createBuffer(2,to*5,to);for(let e=0;e<2;e++){let n=t.getChannelData(e),r=0;for(let e=0;e<n.length;e++){let t=no();r+=.045*(t-r),n[e]=.19*t+1.4*r}for(let e=0;e<520;e++){let e=Math.floor(Math.random()*n.length),t=.51*Math.random()**4;for(let r=0;r<410;r++)n[(e+r)%n.length]+=no()*t*(1-r/410)**3}}return t}function Qa(e){let t=e.createBuffer(1,to*13,to),n=t.getChannelData(0),r=0,i=0;for(let e=0;e<n.length;e++){let t=no();r+=.036*(t-r),i+=.26*(t-i),n[e]=.68*r+.09*i}for(let e of[.2,2.5,5.6,7.1,10.5]){let t=.65+Math.random()*.55,a=to*(1.7+Math.random()*1.6),o=Math.round(e*to);for(let e=0;e<a;e++){let s=e/a,c=Math.min(1,s*7)*(1-s)**2*t,l=no();r+=.05*(l-r),i+=.39*(l-i),n[(o+e)%n.length]+=c*(r*1.7+i*.48)}}return t}function $a(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=[];function r(t,r,i,a){let o=e.createGain();o.gain.value=0;let s=e.createBufferSource();return s.buffer=t,s.loop=!0,s.playbackRate.value=r,s.connect(o).connect(a),s.start(0,i),n.push(s),o.gain}function i(){let n=e.createStereoPanner();return n.connect(t),n}let a=Qa(e),o=[-12,7].map((e,t)=>{let n=i();return{x:e,pan:n.pan,volume:r(a,t?1.07:.93,t*5.3,n)}}),s=e.createBiquadFilter();s.type=`lowpass`,s.connect(t);let c=r(Za(e),1,0,s),l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=410,l.Q.value=.72,l.connect(t);let u=r(a,1.38,1.8,l),d=e.createOscillator();d.type=`triangle`,d.frequency.value=87;let f=e.createGain();f.gain.value=0,d.connect(f).connect(t),d.start();let p=new AbortController,m=[[-6.2,5.8,25],[1.67,3.1,-20.73]].map(([t,n,r])=>{let a=e.createGain();a.gain.value=0;let o=e.createBiquadFilter();o.type=`lowpass`;let s=i();return a.connect(o).connect(s),{x:t,y:n,z:r,gain:a,tone:o,pan:s}}),h=-1/0,g=Ge(e,m.map(e=>e.gain),p.signal,()=>h),_=i(),v=e.createGain();v.connect(_);let y=new Set;function b(t,n,r,i,a,o=!1){let s=e.createOscillator(),c=e.createGain();return s.connect(c).connect(t),s.frequency.value=n,c.gain.setValueAtTime(0,r),o?c.gain.linearRampToValueAtTime(i,r+.007):(s.type=`triangle`,s.frequency.setValueAtTime(n*.974,r),s.frequency.linearRampToValueAtTime(n,r+.19),c.gain.linearRampToValueAtTime(i,r+.27),c.gain.linearRampToValueAtTime(i*.85,r+a*.62)),c.gain.exponentialRampToValueAtTime(1e-5,r+a),y.add(s),s.onended=()=>y.delete(s),s.start(r),s.stop(r+a),s}function x(t){t>g.next-4&&t<g.next+7&&(t=g.next+7),h=t,b(v,110,t,.062,2.9);let n=b(v,164.6,t+.076,.042,3.1);n.onended=()=>{y.delete(n)&&x(e.currentTime+49+Math.random()*17)}}function S(){for(let e of y)e.stop();y.clear(),h=-1/0}let C,w=NaN,T=NaN,ee=NaN,te=NaN;function ne(){S(),g.reset(),x(e.currentTime+11),C=void 0}function re(n,r,i){let{x:a,y:l,z:p}=n.position,h=n.rotation.y,g=e.currentTime,y=(e,t)=>(e*Math.cos(h)-t*Math.sin(h))/Math.max(1,Math.hypot(e,t)),x=(i===void 0?55:qi(i))-a,S=-100-p;if(_.pan.setTargetAtTime(.64*y(x,S),g,.1),v.gain.setTargetAtTime((r?.74:1)/(1+(Math.hypot(x,S)/230)**2),g,.22),C===r&&a===w&&l===T&&p===ee&&h===te)return;w=a,T=l,ee=p,te=h,C===!1&&r&&(b(t,698,g,.054,1.28,!0),b(t,1412,g,.023,.73,!0),b(t,1894,g,.01,.42,!0)),C=r;let ne=Math.max(0,Math.min(1,(l-1.62)/49));for(let e of o){let t=Math.hypot(e.x-a,Math.min(0,p+21),l+2.2);e.pan.setTargetAtTime(.77*y(e.x-a,Math.max(0,-21-p)),g,.085),e.volume.setTargetAtTime((r?.36:.82)/(1+t/12),g,.25)}for(let e of m){let t=e.x-a,n=e.z-p,i=Math.hypot(t,e.y-l,n),o=1/(1+(i/53)**2),s=(t*Math.cos(h)-n*Math.sin(h))/Math.max(1,i);e.pan.pan.setTargetAtTime(.77*s,g,.085),e.gain.gain.setTargetAtTime((r?.31:.38)*o,g,.17),e.tone.frequency.setTargetAtTime((r?4300:8e3)*(.58+.42*o),g,.17)}s.frequency.setTargetAtTime(r?1650:7300,g,.2),c.setTargetAtTime(r?.17:.29,g,.18),u.setTargetAtTime(r?.32+.57*ne:0,g,.54),f.gain.setTargetAtTime(r?.021:0,g,.36),d.frequency.setTargetAtTime(87+15*ne,g,.45)}ne(),t.gain.setTargetAtTime(.83,e.currentTime,.055);function E(){if(!p.signal.aborted){t.disconnect(),p.abort(),g.reset(),S(),d.stop();for(let e of n)e.stop()}}return{update:re,reset:ne,dispose:E}}function eo(){return Dt($a)}var to,no,ro=e((()=>{Qe(),$i(),to=24e3,no=()=>Math.random()-.5}));async function io(e,n,r){let i=new ye;i.fog=new xe(1266026,.0034);let a=new Be(9820671,1.3);a.position.set(-4,10,6);let o=new me(Mt,105,31);o.position.set(0,7,-21),i.add(a,o,new he(0xaadfff,7688824,1.7)),r.throwIfAborted();async function s(){await new Promise(requestAnimationFrame),r.throwIfAborted()}let c=ma(i);await s();let l=ra(i);await s();let u=-1,d=new Pe().load(Ua,()=>{u>=0&&!r.aborted&&n()}),f=Va(i,d);await s();let p=ki(i,e).update,m=Ja(i,e,r);await s();let h=_n(i),g=Mn(i),_=document.querySelector(`h1`);await s();let v=$t(i),y=fn(i),b=se(i,new L,[{x:-4.72,z:22,yaw:-1.4,height:1.02,coat:2572390,accent:0xf35944,gear:`umbrella`},{x:-4.43,z:20.21,yaw:-.94,height:.94,coat:0x9f4331,accent:0xffac45,gear:`pack`},{x:4.87,z:18.21,yaw:1.8,height:1.03,coat:4613498,accent:1154720,gear:`umbrella`},{x:5.07,z:16.42,yaw:1.81,height:.96,coat:0xd78737,accent:0xc24a32,gear:`phone`},{x:-2.64,z:7.25,yaw:-1.97,height:1.05,coat:3760222,accent:0xf09131,gear:`umbrella`,walk:[0,9.54,7.2]},{x:-4.76,z:9.04,yaw:-1.5,height:.98,coat:7881306,accent:0xace2e4,gear:`cap`},{x:3.67,z:-10,yaw:1.39,height:1,coat:8923462,accent:2666184,gear:`pack`,walk:[0,13,2]},{x:-4.32,z:-6.5,yaw:-2,height:1.01,coat:3302243,accent:0xd23569,gear:`umbrella`},{x:-4.62,z:-8.29,yaw:-.73,height:.93,coat:6769987,accent:0xe0a458,gear:`cap`},{x:-3.99,z:-17,yaw:2.85,height:1.01,coat:2311259,accent:0xc14b28,gear:`phone`},{x:4.96,z:-17.73,yaw:2.8,height:1,coat:9911606,accent:0xfc9d3b,gear:`umbrella`}]),x=new URLSearchParams(location.search).get(`omit`)!==`reflection`,S=jt();Bt(i,`pier`);let C=eo(),w=matchMedia(`(prefers-reduced-motion: reduce)`);w.addEventListener(`change`,n,{signal:r});let T=document.querySelector(`#board`),ee=document.querySelector(`#leave`),te=document.querySelector(`.place p`),ne=T.querySelector(`span`),re=new L,E,D=0,ie=0,ae=0,oe=!1,O=t(r),ce=()=>document.body.classList.contains(`clean`);function le(){E&&!T.hidden&&!ce()&&S.board(E.position,w.matches)&&(ie=E.rotation.x,ae=E.rotation.y,E.rotation.set(w.matches?-.33:-.18,w.matches?-.43:0,0,`YXZ`),T.hidden=!0,n())}function k(){E&&S.aboard&&(S.leave(E.position),ee.hidden=!0,n())}ut(T,le,r),ut(ee,k,r),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.ctrlKey||e.metaKey||(e.code===`KeyE`&&!ce()&&(S.aboard?k():le()),e.code===`Escape`&&k())},{signal:r});function ue(){O.clear(),S.reset(),D=0,oe=!1,T.hidden=ee.hidden=!0,C.reset()}function de(e,t){O.update(t,w.matches),E=e,w.matches||(D+=t),S.aboard||(e.position.y=1.62+cn(e.position.z));let n=S.advance(e.position,t,w.matches);oe&&!S.aboard&&e.rotation.set(ie,ae,0,`YXZ`),oe=S.aboard,e.updateMatrixWorld(),re.set(0,1.56,-22).project(e);let r=S.ready(e.position)&&Math.abs(re.x)<.96&&Math.abs(re.y)<.96&&re.z>-1&&re.z<1;T.hidden===r&&(T.hidden=!r),ee.hidden===oe&&(ee.hidden=!oe);let i=w.matches?`View from the top`:`Ride the Great Wheel`;ne.textContent!==i&&(ne.textContent=i),document.body.classList.toggle(`counter`,r||oe);let a=!oe&&e.position.z>44,o=a?`Pike Hillclimb`:`Pier 57`;_.textContent!==o&&(_.textContent=o);let s=a?e.position.z>70?`23:54   /   WESTERN AVENUE`:`23:55   /   ALASKAN WAY`:e.position.z<0?`23:56   /   GREAT WHEEL`:`23:56   /   ELLIOTT BAY`;return te.textContent!==s&&(te.textContent=s),fe(e,n,!1),y(e,D,w.matches),C.update(e,oe,D),!w.matches||S.moving}function fe(e,t,n){c(t,D),l(D),p(D,e.position),h(D),v(D),g(D),b(D,0,e),f(D,oe||n,w.matches,n)}let pe=new L(0,0,-10);return{scene:i,sound:C,sendOff:O.sendOff,overCity(e,t){D+=t,fe(e,S.advance(pe,t,w.matches),!0)},update:de,reset:ue,constrain(e,t,n){!S.aboard&&!ln(e,t,n)&&S.constrain(e,t,n)},reflect(e,t,n){m(e,t,D,n||u!==d.version,x),u=d.version}}}e((()=>{sn(),pn(),En(),dn(),Bn(),z(),ft(),Ri(),ca(),Vt(),ae(),_a(),Pt(),Ha(),Wa(),Xa(),zt(),ro()}))();export{io as pier};