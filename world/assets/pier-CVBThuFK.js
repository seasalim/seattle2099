import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{U as t,W as n,i as r,s as i}from"./journey-CQZi7Tk5.js";import{t as a}from"./cab-departure-BayOuAaB.js";import{$ as o,At as s,B as c,Dt as l,Et as u,Ft as d,G as f,H as p,I as m,It as h,J as g,K as _,L as v,Mt as y,Nt as b,Pt as x,Q as ee,R as S,U as te,V as C,W as w,X as ne,Y as T,Z as E,ct as re,dt as ie,et as ae,jt as oe,l as se,lt as D,p as ce,q as le,st as O,tt as k,u as ue,z as A}from"./stock-DDVjexZV.js";import{$t as de,D as fe,Dt as pe,Et as me,F as he,Gt as ge,I as _e,L as ve,Lt as ye,M as j,N as be,Qt as xe,Rt as Se,T as Ce,V as we,Wt as Te,Xt as Ee,Yt as De,Zt as Oe,_ as ke,b as M,bt as Ae,c as je,ct as Me,en as Ne,f as Pe,ft as Fe,in as Ie,jt as Le,lt as Re,m as ze,nn as N,ot as Be,q as Ve,r as P,rn as F,t as He,u as Ue,ut as We,xt as Ge,y as Ke,zt as qe}from"./three-wF71lUfW.js";import{n as Je,t as Ye}from"./market-sign-CGzPpy2F.js";import{d as Xe,u as I}from"./taxi-stop-DF8pTXbC.js";import{_ as Ze,g as Qe,h as $e,m as et,p as tt,v as nt,y as rt}from"./lower-route-Bok8qn5L.js";import{D as it,E as at,b as ot,n as st,t as ct,x as lt}from"./shoppers-B10qu9-e.js";import{R as ut,c as dt,h as ft,i as pt,r as mt,s as ht,v as gt,z as _t}from"./signal-Bq_Plz8m.js";import{o as vt,s as yt}from"./index-BHMHZNzo.js";import{h as bt,m as xt}from"./opening-nuKmTvy8.js";import{n as St,t as Ct}from"./blade-pJ5CFBP-.js";import{a as wt,c as Tt,d as Et,f as Dt,h as Ot,i as kt,l as At,m as jt,n as Mt,o as Nt,p as Pt,r as Ft,s as It,t as Lt,u as Rt}from"./sunbreak-BcChCRXp.js";import{n as zt,t as Bt}from"./work-lights-i_tJMNSI.js";import{a as Vt,d as Ht,l as Ut,s as Wt}from"./tideline-CH1oYucS.js";function Gt(e){let t=Ze();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.clay={value:t},e.vertexShader=`varying vec3 gate; varying float vertical;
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
    #include <opaque_fragment>`)}}function Kt(e){let t=document.createElement(`canvas`);t.width=1536,t.height=1024;let n=t.getContext(`2d`);n.fillStyle=`#0d1c26`,n.fillRect(0,0,1536,1024),n.textAlign=`center`,n.textBaseline=`middle`;let r=`#fff0c4`,i=`#50ffdd`,a=`#ff5a40`;function o(e,t,i,a,o,s=r){n.font=`900 `+a+`px Arial,sans-serif`,n.fillStyle=s,n.fillText(e,t,i,o)}function s(e,t,r,i){n.beginPath(),n.fillStyle=i,n.arc(e,t,r,0,Math.PI*2),n.fill()}n.save(),n.shadowColor=a,n.shadowBlur=24;for(let e=0;e<2;e++)o(`P O S T     A L L E Y`,768,103,156,1238);for(let e of[73,1463])s(e,96,40,a),s(e,96,32,`#21111e`),o(`↑`,e,93,66,66);n.restore(),n.fillStyle=`#faaf55`,n.fillRect(0,192,512,832),s(256,584,207,`#bd3826`);for(let e=0;e<17;e++)n.fillStyle=`#faaf55`,n.fillRect(34,602+e*13,444,1+e*.44);n.save(),n.translate(228,564),n.rotate(-.39),n.fillStyle=`#142637`,n.fill(new Path2D(`M-179 12 Q-152 -69 -28 -63 L24 -106 L43 -95 L45 -54 Q137 -29 159 -12 L242 -50 Q205 -2 235 49 L159 17 Q91 57 61 48 L15 80 L15 48 Q-96 72 -179 12`)),s(-129,-18,8,r);for(let e=-89;e<=107;e+=14)s(e,-37+Math.abs(e)*.187,3.6,`#76b3a0`);n.restore(),o(`WILD`,256,294,132,431,`#142637`),o(`KING SALMON`,256,846,72,456,`#142637`),o(`P I K E    P L A C E    F I S H`,256,941,30,430,`#822f21`),n.strokeStyle=`#b78455`,n.lineWidth=6,n.strokeRect(531,211,474,794),o(`H I L L C L I M B`,768,283,42,436),n.lineWidth=10,n.strokeStyle=i,n.beginPath(),n.moveTo(608,407),n.lineTo(608,648),n.lineTo(661,701),n.lineTo(661,864),n.stroke();for(let[e,t]of[`MARKET`,`POST ALLEY`,`LOOKOUT`,`PIER 57`].entries()){let n=408+e*152;s(e>1?661:608,n,23,e===1?a:i),s(e>1?661:608,n,12,`#122639`),o(t,835,n,42,252,e===1?`#ff916e`:r)}o(`W E S T E R N`,1280,266,46,470,i),o(`PIER 57`,1280,395,106,478),o(`↑`,1280,538,160,456),n.fillStyle=`#8b2e1a`,n.fillRect(1024,663,512,361),o(`P O S T`,1280,738,92,463),o(`ALLEY`,1280,884,136,463),o(`M A R K E T   L E V E L`,1280,980,29,451);let c=new Pe(t);c.colorSpace=ye,c.anisotropy=4;let l=[],u=[],d=[];function f(e,t,n,r,i,a,o,s,c){let f=l.length/3;for(let d of[-.5,.5])for(let f of[-.5,.5])l.push(e+f*r,t+d*i,n),u.push((a+s/2+f*(s-5))/1536,1-(o+c/2-d*(c-5))/1024);d.push(f,f+1,f+3,f,f+3,f+2)}f(0,3.267,3.591,5.91,.65,0,0,1536,192),f(-3.139,1.517,.101,1.092,1.764,0,192,512,832),f(3.139,1.517,.101,1.092,1.764,512,192,512,832),f(-.602,2.647,-4.89,1.29,.89,1024,663,512,361),f(-.602,2.647,-5.03,-1.29,.89,1024,192,512,466);let p=new Ue;p.setAttribute(`position`,new j(l,3)),p.setAttribute(`uv`,new j(u,2)),p.setIndex(d),e.add(new Re(p,new We({map:c})))}function qt(e){let t=new he;t.name=`Post Alley passage`,t.position.set(0,8,103),t.rotation.y=Math.PI,e.add(t);let n=new Se;Je(n,!0);let r=n.getObjectByName(`Public Market Center`);r.position.set(0,9.47,.14),r.rotation.y=0,t.add(r);let i=new I,a=new I,o=new I,s=new nt,c=i.box.bind(i,7616300),u=a.box.bind(a),d=o.box.bind(o),f=new M(.27,1,1,12),p=new M(1,1,1,10);function m(e,t,n,r){u(L,e,(r+t)/2,n,.027,r-t,.027),a.shape(f,L,e,t+.098,n,.209,.158,.209),a.shape(p,Yt,e,t+.012,n,.215,.034,.215),o.shape(p,Qt,e,t-.024,n,.152,.048,.152),o.shape(p,Zt,e,t-.086,n,.072,.117,.072),s.add(e,t-.126,n,0xf47a27,.788)}function h(e,t,n,r){u(L,e,t,.051,n,1.71,.102);let i=r?[0xffcd74,0x9d5033,0xba6227,7946295]:[2244954,1453113,1323070,1590358];for(let r=0;r<6;r++){let a=e+n*(r-2.5)/6;for(let o=0;o<3;o++){let s=i[(r*r+o+Math.floor(e*e))%4];d(s,a,t+(o-1)*.51,.112,n/6-.023,.485,.024)}r%2==0&&u(Jt,a+n/12,t,.126,.046,1.62,.07)}for(let r of[-1,1])u(Xt,e,t+r*.865,.113,n+.23,.091,.209)}function g(e){c(e*6.425,3.271,-4.6,9.15,6.542,9.2);for(let t=0;t<3;t++)h(e*(4.93+t*2.37),5.21,2.126,t===+(e<0));h(e*1.669,5.21,2.93,!0);for(let t of[6.16,9.36])h(e*t,1.952,2.71,t<8);for(let t of[4.45,7.36,10.78]){u(L,e*t,3.25,.079,.127,6.5,.152);for(let n of[.38,2.79,4.04,6.31])u(Yt,e*t,n,.098,.161,.085,.195)}for(let t of[2.287,4.036]){a.shape(p,Xt,e*t,1.997,.094,.068,3.994,.068);for(let n of[.22,1.95,2.76,3.92])a.shape(p,Yt,e*t,n,.094,.084,.061,.084)}let t=4.036*e;a.shape(p,L,t,1.137,.168,.056,.097,.056,0,Math.PI/2),a.shape(new Ee(.112,.016,6,18),0xb42e25,t,1.137,.222);for(let e=0;e<3;e++)u(0xa62e19,t,1.137,.222,.224,.014,.017,e*Math.PI/3);u(L,e*3.139,1.517,.047,1.217,1.913,.094);for(let t of[-1,1])u(Yt,e*3.139+.578*t,1.517,.115,.038,1.85,.069);u(Jt,e*3.139,2.505,.113,1.28,.087,.224),d(Zt,e*3.139,2.458,.166,1.136,.025,.093),s.add(e*3.139,2.42,.169,0xb46024,.408,1.81),u(L,e*1.961,1.799,.074,.219,3.598,.148),d($t,e*1.91,1.504,.154,.033,2.694,.019)}g(-1),g(1),u(Jt,0,-4.32,-4.59,22,8.602,9.19),c(0,5.082,-4.6,3.7,2.92,9.2),c(0,3.186,-6.467,3.7,.872,.134),u(L,0,6.579,-4.526,22.47,.198,9.64),u(Xt,0,6.706,-4.552,22.55,.093,9.771),u(L,0,4.157,.122,21.98,.109,.322),u(Yt,0,4.238,.099,22.1,.052,.257),c(0,-.032,-3.2,3.71,.064,6.4);for(let e=0;e<13;e++)u(L,0,.003,-.181-e*.027,3.46,.006,.013);for(let e of[-1,1]){for(let t of[.141,1.065,3.087])u(Xt,1.793*e,t,-3.195,.092,.093,6.39);for(let t=0;t<4;t++){let n=-.74-1.413*t;u(Jt,1.794*e,1.808,n,.112,3.616,.192),d(Zt,1.729*e,.247,n,.028,.212,.109),s.add(1.703*e,.246,n,0xd45a0b,.47),u(L,.922*e,3.478,n,1.854,.228,.198)}}for(let e of[-1.286,-3.536,-5.98])m(0,2.964,e,3.63);u(L,-.602,2.647,-4.96,1.358,.959,.135);for(let e of[-1,1])u(Yt,-.602+e*.465,3.31,-4.96,.03,.443,.03);u(L,0,3.649,1.737,7.19,.133,3.733,0,.141);for(let e=-6;e<=6;e++)u(Xt,e*.578,3.718,1.737,.057,.09,3.721,0,.141);for(let e of[-1,1])u(Jt,e*3.558,3.624,1.743,.098,.233,3.669,0,.141),u(L,e*3.47,4.56,1.76,.051,.051,4.126,0,.526),u(Yt,e*3.47,5.574,.118,.224,.227,.187),m(e*2.54,2.951,2.215,3.621);u(L,0,3.268,3.465,7.241,.784,.244);for(let e of[2.898,3.651])u(Yt,0,e,3.501,7.277,.062,.244),d(Zt,0,e,3.63,7.158,.019,.019);let _=new I;for(let e of[-1,1])for(let t of[-1,1])_.box($t,e*3.273+t*.117,3.271,3.607,.054,.354,.028,t*.741);let v=_.mesh(t,!0);return v.name=`Market passage indicators`,Gt(i.mesh(t).material),l(a.mesh(t).material,`metal`),o.mesh(t,!0),s.attach(t),Kt(t),e=>{v.material.color.setScalar(.69+.28*Math.cos(e*2.37))}}var L,Jt,Yt,Xt,Zt,Qt,$t,en=e((()=>{u(),P(),Ye(),Xe(),rt(),Qe(),L=2175037,Jt=3232355,Yt=0xbb7946,Xt=8933431,Zt=0xffa74a,Qt=0xffecc5,$t=5832679}));function tn(e){return 4*(Be.clamp((e-53)/18,0,1)+Be.clamp((e-78)/18,0,1))}function nn(e,t,n){if(e.z<=35.85&&n<=35.85)return!1;let r=e=>e<=35.85?1/0:rn.find(([,t])=>e<=t)[2];if(n=Math.min(n,gt),Math.abs(e.x)>r(n)&&(n=e.z),n<=35.85)return e.z=n,e.x=Be.clamp(t,-5.7,6.25),!0;let i=r(n);return e.x=Be.clamp(t,-i,i),e.z=n,!0}var rn,an=e((()=>{P(),ft(),rn=[[35.85,44.8,2.94],[44.8,52.2,8],[52.2,71.55,3.45],[71.55,77.45,4.8],[77.45,96.55,3.45],[96.55,gt,4.18]]}));function on(e){let t=new Se,n=ct(t,new F,[{x:-5.91,z:72.47,yaw:2.74,height:1.02,coat:2705270,accent:0xf24453,gear:`umbrella`},{x:-5.64,z:73.92,yaw:2.21,height:.96,coat:9917502,accent:0xffaf3d,gear:`phone`},{x:5.83,z:72.77,yaw:-2.87,height:.98,coat:1472374,accent:7663308,gear:`umbrella`},{x:5.72,z:74.44,yaw:-2.54,height:1.05,coat:0xbb6c31,accent:0xd33f55,gear:`pack`}]),r=t.getObjectByName(`shoppers`);r.position.y=4;for(let e of r.children)e instanceof we&&(e.frustumCulled=!0,e.boundingSphere=new Te(new F(0,1,73.5),7.4));e.add(r);let i=new we(new je(.14,.064,.52),new We,36),a=new ke,o=new Me().makeRotationX(-Math.atan2(4,18));for(let e=0;e<36;e++){let t=70.5-Math.floor(e/2);i.setMatrixAt(e,o.setPosition(e%2?3.88:-3.88,tn(t)+1.1,t))}e.add(i);let s=-1,c=!1;return(e,t,r)=>{let o=e.position.z>=71&&e.position.z<=78;(t<s||!o)&&(s=-1),o&&!c&&(s=t),c=o,n(t,0,e);for(let e=0;e<36;e++){let n=s<0?0:(t-s)*7-Math.floor(e/2),o=r||s<0?.34:.22+.78*Math.exp(-n*n*.35);i.setColorAt(e,a.setHex(e%2?0xffbe47:6945535).multiplyScalar(o))}i.instanceColor.needsUpdate=!0}}var sn=e((()=>{P(),st(),an()})),cn,ln=e((()=>{cn=`uniform sampler2D grain;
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
`}));function un(){let e=[],t=[],n=[];function r(r,i,a,o,s,c,l,u,d){let f=e.length/3;for(let n of[0,1])for(let f of[0,1])e.push(r+a*f+u*n,s+c*f+l*n,i+o*f),t.push(d,n);n.push(f,f+1,f+3,f,f+3,f+2)}function i(r,i,a){let o=new Ue;o.setAttribute(`position`,new j(e,3)),o.setAttribute(`details`,new j(t,2)),o.setIndex(n);let s=new Re(o,a);s.name=i,r.add(s)}return{strip:r,mesh:i}}function dn(e){let t=un(),n=un(),r=new I,i=new I,a=new nt,o=new de(Ze()),s=new de(0),c=r.box.bind(r),l=i.box.bind(i),u=new M(.72,1,1,8),d=new Ge,f=new M(1,1,1,8),p=511,m=()=>((p=Math.imul(1664525,p)+0x3c6ef35f)>>>0)/4294967296;function h(e,t,n){c(pn,e,t+.265,n,.332,.53,1.81),c(R,e,t+.055,n,.34,.11,1.84),c(R,e,t+.535,n,.298,.03,1.77);for(let r of[-1,1])c(fn,e+r*.163,t+.535,n,.025,.055,1.83),l(gn,e+r*.168,t+.424,n,.011,.022,1.54);for(let i=0;i<9;i++)for(let a=0;a<7;a++){let o=.13+m()*.25,s=[7578178,3501131,4292450,6864519][(i+a)%4],c=(m()-.5)*.52;r.shape(d,s,e+.065*(m()-.5),t+.5+o*.85,n+.179*(i-4),.024,o,.043,c,(m()-.5)*1.42)}}function g(e,t,n,o){let s=o?2.96:1.46;r.shape(f,R,e,t+s*.5,n,.078,s,.078),r.shape(f,pn,e,t+.13,n,.123,.26,.123);for(let i of[.26,s-.07,s-.38])r.shape(f,fn,e,t+i,n,.094,.042,.094);let l=t+s+.156;i.shape(f,_n,e,l,n,.103,.372,.103);for(let t of[-1,1])c(R,e+t*.104,l,n,.017,.39,.024);r.shape(u,R,e,l+.21,n,.165,.067,.165),i.shape(f,mn,e,l+.174,n,.145,.021,.145),a.add(e,l,n,0xd8712c,.934)}function _(e,t,a,o,s){let u=a!==0,d=tn(t),f=tn(t+o)-d,p=Math.abs(a+o),m=Math.hypot(p,f),h=-Math.atan2(f,p),g=Math.ceil(p/1.96);n.strip(e,t,a,o,d+.205,f,.801,0,Number(u));for(let n=0;n<=g;n++){let r=n/g,i=e+a*r,u=d+f*r,p=t+o*r;c(R,i,u+.536,p,.084,1.072,.084),c(fn,i,u+.186,p,.114,.192,.114),c(pn,i,u+.961,p,.094,.062,.094),l(s,i,u+.843,p,.089,.093,.089)}let _=e+a/2,v=d+f/2,y=t+o/2;function b(e,t,n,r,i){e.box(t,_,v+n,y,u?m:r,i,u?r:m,0,h)}b(r,R,.047,.202,.29),b(r,fn,.191,.175,.038),b(i,s,.12,.209,.028),b(r,pn,1.046,.093,.074),b(i,s,1.007,.096,.021)}function v(e){let n=tn(e),i=tn(e+18)-n;t.strip(-4,e,0,18,n,i,0,5.6,1);let a=.75;for(let n=0;n<24;n++){let r=e+a*n,i=tn(r+a*.5);t.strip(1.6,r,0,a,i,0,0,2.4,2),c(R,2.8,i-.194,r+a*.5,2.4,.364,a),c(pn,2.8,i-.016,r-.004,2.4,.032,.008);for(let e of[1.93,3.56])l(gn,e,i-.056,r-.004,.39,.029,.012)}c(R,2.8,n+i-.134,e+18+.012,2.4,.26,.024);for(let t of[-1,1]){let a=-Math.atan2(i,18),o=Math.hypot(18,i);_(t*3.88,e,0,18,t>0?gn:hn),c(R,t*3.805,n+i/2-.354,e+9,.326,.469,o,0,a);for(let n=0;n<3;n++){let i=e+4+n*6,a=tn(i)-.35;r.shape(f,fn,t*3.12,a*.5-.16,i,.28,a+.32,.28),c(R,t*3.12,a-.123,i,1.27,.41,.865)}}let o=-Math.atan2(i,18);c(R,0,n+i/2-.344,e+9,7.92,.456,Math.hypot(18,i),0,o),c(R,1.6,n+i/2-.122,e+9,.018,.222,Math.hypot(18,i),0,o)}function y(e,n){let r=tn(e);t.strip(-n,e,0,7,r,0,0,n*2,0),c(R,0,r-.291,e+3.5,n*2,.558,7);for(let t of[-1,1]){let i=3.88*t,a=(n-.12)*t;_(a,e+.12,0,6.76,hn),_(i,e+.12,a-i,0,gn),n===7&&_(i,e+6.88,a-i,0,gn),h(t*(n-.315),r,e+1.41),h(t*(n-.315),r,e+5.59),g(t*(n-.205),r,e+3.5,n===5)}}return v(53),y(71,7),v(78),y(96,5),t.mesh(e,`Wet hillclimb paving`,new qe({uniforms:{grain:o,seconds:s},vertexShader:vn,fragmentShader:cn})),n.mesh(e,`Lookout glazing`,new qe({uniforms:{grain:o},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:vn,fragmentShader:yn})),r.mesh(e).name=`Hillclimb rails and planters`,i.mesh(e,!0).name=`Hillclimb path lights`,a.attach(e),e=>{s.value=e}}var R,fn,pn,mn,hn,gn,_n,vn,yn,bn=e((()=>{P(),Xe(),rt(),Qe(),an(),ln(),R=2175035,fn=7309459,pn=0xb76b42,mn=0xf4a655,hn=8388594,gn=0xffcd7d,_n=0xffe6b4,vn=`
 attribute vec2 details;
 varying vec2 surface;
 varying vec3 point;
 void main(){
   point=position;
   surface=details;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`,yn=`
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
`}));function xn(e,t,n,r,i,a,o,s,c){let l=c.startsWith(`Customer`),u=l?.982:s%2?.963:1.015,d=l?.532:1.665-1.582*u,f=d+1.582*u,p=r*(l?.077:.041),m=t+p;if(e.cast){let a=l?-.46:r*Math.PI/2,o=l?.27:(s===11?.61:.29)*r*Math.sign(n);if(e.fit(c,i,t,d,n,a,0,u),e.fit(`Guest`+s,wn,t+.046*Math.sin(a),f,n+.046*Math.cos(a),a+o,l?.06:.17,u),l)return}else e.shape(Mn,i,t,f-.449,n,.193,.514,.238,p*.93),e.shape(An,i,t,f-.241,n,.167,.128,.232),e.shape(An,o,t,f-.182,n,.131,.075,.157),e.shape(An,a,m,f,n,.11,.146,.097),e.shape(jn,o,m-.025*r,f+.024,n,.132,.14,.112,-r*.22),e.box(a,m+.11*r,f-.017,n,.026,.036,.026,-r*.28),e.box(3156529,m+.103*r,f+.022,n,.019,.019,.14);l||e.box(2437695,t+r*.194,.988,n,.539,.155,.405);for(let o of Tn){e.shape(Mn,i,t+.038*r,f-.41,n+o*.201,.078,.352,.084,r*.28),e.shape(Mn,i,t+.184*r,f-.527,n+o*.169,.071,.284,.078,r*1.55),e.shape(An,a,t+.32*r,f-.518,n+o*.129,.071,.052,.052);let s=l?t:t+r*.467,c=n+o*.098;l?e.box(2372421,t,.972,c,.171,.769,.149):e.shape(Mn,2437695,s,.789,c,.078,.414,.086),e.box(wn,s+.055*r,.584,c,.223,.104,.128)}e.box(wn,t+.327*r,f-.495,n,.155,.023,.225,-r*.69)}function Sn(e){e.part=En,e.box(6377546,0,.492,0,6.62,.08,2.352),e.box(0xdfc6a1,0,2.424,0,6.38,.053,2.31);for(let t of Tn){e.box(9528395,0,.833,t*1.18,5.98,.73,.084),e.box(0xe0aa6a,0,1.198,t*1.186,5.98,.05,.143),e.box(4406842,t*3.283,.881,0,.127,.739,2.131),e.box(2765629,t*3.241,1.246,0,.256,.113,1.913),e.box(0xe7bf83,0,2.155,t*.509,5.488,.032,.032);for(let n of Tn){e.box(Cn,n*.768,1.467,t*.509,.037,1.87,.037),e.box(Cn,n*2.744,1.467,t*.509,.037,1.87,.037),e.box(4207155,n*1.697,.704,t*.823,1.472,.355,.651);for(let r of Tn){let i=n*(1.697+r*.103),a=n*(1.697+r*.33);e.box(2312530,a,.912,t*.823,.477,.094,.558),e.box(2577500,i,1.195,t*.823,.094,.581,.557,n*r*.115),e.box(0xbf9052,i-n*r*.032,1.483,t*.823,.104,.039,.547),e.box(6769970,n*(1.7+r*.391),2.067,t*.509,.032,.18,.023),e.box(0xf7ca83,n*(1.7+r*.391),1.978,t*.509,.157,.031,.037)}}e.part=Dn,e.box(0xffdfae,0,2.362,t*.784,5.998,.062,.121),e.box(0xffba66,t*3.107,2.363,0,.105,.051,1.48),e.part=En}xn(e,2.036,-.789,1,4018264,0xb27653,2497827,6,`Bomber`),xn(e,1.342,.8,-1,9391665,0xe2ac7e,3484464,11,`Overshirt`),xn(e,-2.035,.817,-1,3553873,0xd49874,4663839,13,`Bomber`),xn(e,-1.342,-.815,1,3626326,0xd8a181,2366500,16,`Overshirt`),xn(e,.283,.125,-1,5850199,0xbf8059,3417899,8,`Customer 6`),e.part=On}var Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn=e((()=>{P(),Xe(),Cn=0xd99746,wn=1055527,Tn=[-1,1],En=1,Dn=2,On=0,kn=class extends I{cast;part=On;constructor(e){super(),this.cast=e}tags=[];fittings=[];shape(...e){super.shape(...e);let t=e[0].attributes.position.count;for(let e=0;e<t;e++)this.tags.push(this.part)}fit(e,t,n,r,i,a,o,s){let c=this.cast?.roles.find(t=>t.name===e)?.shapes[1];if(!c)throw Error(`Missing passenger shape `+e);let l=c.clone().rotateX(o).rotateY(a);this.fittings.push([this.tags.length,c]),this.shape(l,t,n,r,i,s,s,s)}geometry(){let e=super.geometry(),t=e.attributes.color,n=new ke;for(let[e,r]of this.fittings){let{surface:i,detail:a}=r.attributes;for(let r=0;r<i.count;r++){let o=e+r,s=Math.round(i.getW(r)*255);s===1?(this.tags[o]=8,t.setXYZ(o,a.getX(r),a.getY(r),0)):(s===0||s===12?n.fromBufferAttribute(t,o).multiplyScalar(1.6):n.setScalar(s===2?.047:1),t.setXYZ(o,i.getX(r)**2*n.r,i.getY(r)**2*n.g,i.getZ(r)**2*n.b))}}return e.setAttribute(`part`,new xe(this.tags,1)),e}},An=new ge(1,8,6),jn=new ge(1,8,4,0,2*Math.PI,0,1.66),Mn=new M(.8,1,1,8)})),Pn,Fn=e((()=>{Pn=`#include <fog_pars_fragment>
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
`}));function In(e,t,n,r,i=!1){let a=[],o=[];for(let e=0;e<4;e++){let t=e===0||e===3?1:-1,i=e<2?1:-1;for(let o=0;o<=4;o++){let s=(e+o/4)*Math.PI/2;for(let[e,o,c,l]of[n,r])a.push(t*(o-l)+l*Math.cos(s),e,i*(c-l)+l*Math.sin(s))}}let s=a.length/3;for(let e=0;e<s;e+=2){let t=(e+2)%s;o.push(e,e+1,t,t,e+1,t+1),i&&e>0&&t>0&&o.push(1,t+1,e+1)}let c=new Ue;c.setAttribute(`position`,new j(a,3)),c.setIndex(o),c.computeVertexNormals(),e.shape(c,t,0,0,0)}function Ln(e,t){let n=[.35,3.31,1.13,.45];function r(t,r,i=!1){In(e,t,n,r,i),n=r}r(Un,[.425,3.448,1.229,.42]),r(B,[.462,3.463,1.24,.42]),r(Wn,[.53,3.479,1.25,.41]),r(Gn,[.85,3.486,1.27,.4]),r(Jn,[.876,3.49,1.27,.4]),r(Kn,[1.134,3.48,1.276,.395]),r(qn,[1.165,3.472,1.28,.395]),r(z,[1.23,3.46,1.28,.39]);let i=[2.405,3.319,1.245,.35];In(t,z,n,i),n=i,r(z,[2.787,3.273,1.224,.36]),r(Gn,[2.836,3.342,1.273,.38]),r(Kn,[2.918,3.303,1.248,.38]),r(Kn,[3.026,3.17,1.115,.43]),r(B,[3.066,3.05,.994,.43],!0),e.box(z,0,.418,0,6.44,.108,2.136),e.box(z,0,2.454,0,6.46,.088,2.37),e.box(3360594,0,3.108,0,4.82,.12,1.56);for(let t of V){e.box(B,0,3.169,t*.68,4.84,.057,.09),e.box(qn,t*1.53,3.185,0,1.48,.049,1.16);for(let n=0;n<7;n++)e.box(z,t*(1.04+n*.16),3.212,0,.073,.014,.894)}}function Rn(e){let t=new M(1,1,1,24),n=new M(1,1,1,12);e.part=$n,e.box(2107702,0,.291,0,3.08,.269,1.71);for(let r of V){let i=r*2.14;e.box(z,i,.316,0,.287,.263,1.47);for(let r of V){e.part=tr,e.shape(t,Un,i,.31,r*.78,.31,.17,.31,0,Math.PI/2),e.shape(n,B,i,.31,r*.871,.245,.016,.245,0,Math.PI/2),e.shape(n,z,i,.31,r*.884,.207,.02,.207,0,Math.PI/2);for(let t=0;t<3;t++)e.box(B,i,.31,r*.901,.39,.029,.02,t*Math.PI/3);e.shape(n,Jn,i,.31,r*.919,.098,.038,.098,0,Math.PI/2),e.part=$n;for(let t of V)e.box(3556439,i+t*.46,.322,r*.85,.173,.302,.176,t*-.21),e.box(6911873,i+t*.47,.271,r*.95,.185,.04,.03);e.box(z,i,.466,r*.99,1.44,.186,.19),e.box(B,i,.386,r*1.092,1.49,.036,.024)}}}function zn(e,t,n){let r=n?.031:.026,i=new me().rotateY(n?t*Math.PI/2:t>0?0:Math.PI),a=n?2.592:2.58;e.part=ar;for(let o=0;o<11;o++){let s=or[`57  PIER 57`[o]];if(s)for(let c=0;c<7;c++){let l=0;for(let u=0;u<=5;u++)if(!(u<5&&s[c]&16>>u)){if(u>l){let s=(6*(o-5)+(l+u-5)*.5)*r*t,d=a+(3-c)*r*1.22,f=(u-l)*r,p=o<2?0xffdf83:Yn;n?e.shape(i,p,3.325*t,d,-s,1,r*1.22,f):e.shape(i,p,s,d,1.273*t,f,r*1.22,1)}l=u+1}}}e.part=$n}function Bn(e){for(let t of V){e.box(Un,3.295*t,2.592,0,.051,.365,2.119),zn(e,t,!0),e.box(B,3.329*t,2.585,t*.633,.018,.266,.009),e.box(z,3.332*t,2.413,0,.063,.037,1.982),e.box(B,3.331*t,2.787,0,.031,.017,1.994),e.tube(z,3.49*t,1.005,0,.108,.028,Math.PI/2),e.tube(qn,3.508*t,1.005,0,.091,.018,Math.PI/2),e.tube(Wn,3.518*t,1.005,0,.073,.01,Math.PI/2),e.box(z,t*3.47,.487,0,.128,.08,1.98),e.box(B,t*3.532,.503,0,.016,.014,1.853),e.box(z,t*3.48,.638,0,.069,.257,1.04);for(let n=0;n<4;n++)e.box(B,t*3.516,.553+n*.047,0,.016,.014,.98);e.box(z,t*3.38,.354,0,.287,.151,.46),e.box(B,t*3.526,.362,0,.023,.088,.311);for(let n of V){e.box(Wn,t*3.49,1.027,n*.262,.026,.029,.32,0,-n*.108),e.box(Wn,t*3.49,.965,n*.199,.026,.019,.195),e.box(Kn,t*3.526,1.007,n*.029,.009,.018,.068,0,-n*.47),e.box(z,t*3.492,.65,n*.801,.059,.19,.183),e.box(B,t*3.527,.648,n*.801,.029,.067,.117),e.box(z,3.477*t,.98,n*.79,.067,.212,.494),e.box(B,3.504*t,.995,n*.79,.025,.131,.46),e.box(Un,3.514*t,.995,n*.79,.013,.104,.445),e.part=nr,e.box(Kn,Xn*t,Zn,n*.7070000000000001,.016,.079,.226),e.box(Kn,Xn*t,Zn,n*.902,.016,.079,.106),e.box(Kn,3.518*t,.91,n*.79,.017,.024,.407),e.part=er,e.box(Yn,3.447*t,1.131,n*1.04,.039,.038,.14),e.box(Yn,3.286*t,2.876,n*.821,.039,.024,.146),e.part=$n,e.box(z,t*3.369,1.82,n*.889,.065,1.247,.067,t*.119),e.box(z,t*2.969,1.82,n*1.245,.072,1.244,.065,0,-n*.03),e.box(Kn,t*2.958,1.82,n*1.278,.032,1.241,.021,0,-n*.03),e.box(z,t*3.034,2.348,n*1.335,.086,.048,.31),e.box(Wn,t*3.034,2.253,n*1.46,.149,.205,.107),e.box(Un,t*3.105,2.254,n*1.46,.024,.137,.092),e.tube(B,t*3.119,2.267,n*1.46,.027,.015,Math.PI/2),e.box(z,t*3.476,1.277,n*.51,.074,.059,.138),e.part=rr;for(let r of[-.023,.023])e.box(2634303,t*3.451,1.5785,n*(.687+r),.023,.704,.013,t*.119,n*.531);e.part=ir,e.box(z,t*3.3982,1.88,n*.864,.032,.822,.023,t*.119,-n*.038),e.box(B,t*3.416,1.88,n*.864,.038,.059,.055),e.part=$n}}}function Vn(e){for(let t of V){e.box(z,0,2.58,1.246*t,1.812,.296,.046),zn(e,t,!1),e.box(z,0,.838,t*1.273,1.483,.794,.051),e.box(B,0,.435,t*1.263,1.573,.064,.122),e.box(Un,0,1.52,1.272*t,.049,1.795,.041,0,-t*.03);for(let n of V){e.box(Wn,n*.363,.863,t*1.304,.668,.692,.018),e.box(B,n*.363,.547,t*1.317,.641,.068,.016),e.box(z,n*.74,1.443,t*1.274,.082,1.957,.081,0,-t*.03),e.box(qn,n*.725,1.443,t*1.319,.027,1.939,.014,0,-t*.03),e.box(Un,n*.12,1.33,t*1.305,.048,.389,.032),e.box(B,n*.12,1.33,t*1.328,.027,.33,.019),e.tube(z,n*.858,1.014,t*1.281,.064,.027,0,Math.PI/2),e.tube(6663593,n*.858,1.014,t*1.303,.045,.019,0,Math.PI/2),e.box(z,n*1.654,1.825,t*1.262,.085,1.212,.065,0,-t*.03),e.box(B,n*1.654,1.825,t*1.298,.021,1.212,.016,0,-t*.03),e.box(z,n*1.889,2.186,t*1.255,2.167,.027,.042),e.box(B,n*1.89,.558,t*1.254,2.112,.038,.028),e.box(Un,n*1.531,.699,t*1.263,1.098,.184,.016);for(let r=0;r<3;r++)e.box(Wn,n*1.531,.642+r*.052,t*1.279,1.079,.025,.019);for(let r=0;r<5;r++)e.box(z,n*(2.227+r*.1),.694,t*1.268,.04,.135,.027,-n*.35);e.part=er,e.box(7981242,n*.363,.503,t*1.327,.57,.019,.015),e.box(Yn,n*2.852,.64,t*1.274,.094,.043,.014),e.part=$n}}}function Hn(e,t,n=i()){let r=new kn(n),a=new I;Ln(r,a),Rn(r),Vn(r),Bn(r),Sn(r);let o=new N(1,0),s=new de(0),c=new de(0),l=tt();function u(t,n){let i=new qe({defines:{GLASS:n},vertexColors:!n,transparent:n,depthWrite:!n,uniforms:{...Ne.clone(He.fog),direction:{value:o},grain:{value:l},sweep:s,seconds:c,...!n&&{portraits:{value:r.cast?.atlas.clone()??null}}},fog:!0,vertexShader:sr,fragmentShader:Pn}),a=new we(t,i,2);return a.name=n?`Harbor shuttle windows`:`Harbor shuttles`,a.boundingSphere=new Te(new F(0,1.48,48.5),92),e.add(a),a}let d=u(r.geometry(),!1),f=u(a.geometry(),!0),p=new nt;for(let e=0;e<2;e++)for(let e of V)for(let t of V)p.headlamp(0,Zn,48.5+t*Qn,0xffffff,1,e,0);let m=p.attach(e);m.name=`Harbor shuttle lamps`,m.boundingSphere=d.boundingSphere;let h=new ke,g=new Me;return e=>{c.value=e;let n=Be.smoothstep,r=e%4.6;s.value=n(r,.4,1.25)-n(r,1.32,2.16);for(let r=0;r<2;r++){let i=(e+r*19)%46,a=.5-.5*Math.cos(i*Math.PI/23),s=(r?1:-1)*(13.9+71*n(a,.076,1)),c=n(i,3.15,4.05)-n(i,22.75,23.25),l=r?c:1-c;o.setComponent(r,l),t.setComponent(2*r,s).setComponent(2*r+1,l),g.makeTranslation(s,0,48.5),d.setMatrixAt(r,g),f.setMatrixAt(r,g);let u=4*r;for(let e of V){let t=e>0?l:1-l,n=.52+.72*t;h.setRGB(.31+.14*t,.014+.59*t,.006+.72*t);for(let t of V)g.makeScale(n,n,1).setPosition(s+e*3.562,Zn,48.5+t*Qn),m.setMatrixAt(u,g),m.setColorAt(u++,h)}}d.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0}}var z,Un,Wn,Gn,Kn,B,qn,Jn,Yn,V,Xn,Zn,Qn,$n,er,tr,nr,rr,ir,ar,or,sr,cr=e((()=>{P(),rt(),r(),Nn(),Xe(),et(),Fn(),z=1055527,Un=1383204,Wn=1075568,Gn=2331785,Kn=0xf5e4c5,B=7704731,qn=0xc1cccd,Jn=0xd99746,Yn=0xffad45,V=[-1,1],Xn=3.524,Zn=.995,Qn=.79,$n=0,er=2,tr=3,nr=4,rr=5,ir=6,ar=7,or={5:[31,16,16,30,1,1,30],7:[31,1,2,4,8,8,8],P:[30,17,17,30,16,16,16],I:[31,4,4,4,4,4,31],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17]},sr=`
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
`})),lr,ur=e((()=>{lr=`uniform sampler2D grain;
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
`}));function dr(e){let t=e.getObjectByName(`deck`);if(!(t instanceof Re&&t.material instanceof qe))throw Error(`Build the pier deck before the promenade`);let n=new Ie,r=new Re(new me(380,9),new qe({uniforms:{...t.material.uniforms,shuttles:{value:n}},vertexShader:`
      varying vec3 point;
      varying vec4 clip;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        clip=projectionMatrix*viewMatrix*vec4(point,1.);
        gl_Position=clip;
      }`,fragmentShader:lr}));return r.name=`Alaskan Way paving`,r.position.set(2.5,-37,0),t.add(r),n}function fr(e){let t=document.createElement(`canvas`);t.width=1536,t.height=768;let n=t.getContext(`2d`);n.fillStyle=`#0c1621`,n.fillRect(0,0,1536,768),n.textAlign=`center`,n.textBaseline=`middle`;function r(e,t,r,i,a,o){n.font=i,n.fillStyle=a,n.shadowBlur=21,n.shadowColor=o,n.fillText(e,t,r),n.shadowBlur=0}n.fillStyle=`#bb7846`;for(let e of[9,179])n.fillRect(18,e,1500,4);n.strokeStyle=`#ff5c88`,n.lineWidth=5;for(let e=0;e<20;e++){let t=e*Math.PI/10,r=620+71*Math.cos(t),i=96+71*Math.sin(t);n.beginPath(),n.moveTo(620,96),n.lineTo(r,i),n.stroke(),n.fillStyle=`#ffe2a3`,n.fillRect(r-5,i-5,10,10)}n.beginPath(),n.arc(620,96,66,0,2*Math.PI),n.stroke(),r(`PIER 57`,292,103,`900 118px Arial`,`#ffdc8a`,`#ff562c`),r(`GREAT WHEEL`,1101,103,`900 102px Arial`,`#fff0dc`,`#278bff`);for(let e=0;e<2;e++){let t=192+e*192,i=e===0?`#5affdd`:`#ffd692`;n.strokeStyle=i,n.lineWidth=5,n.strokeRect(12,t+12,902,168),n.lineWidth=12,n.beginPath(),n.moveTo(90,t+149),n.lineTo(90,t+45),n.moveTo(47,t+88),n.lineTo(90,t+45),n.lineTo(133,t+88),n.stroke(),r(e===0?`P I K E   S T R E E T   H I L L C L I M B`:`E L L I O T T   B A Y`,528,t+52,`bold 30px monospace`,i,i),r(e===0?`PIKE PLACE`:`PIER 57`,528,t+121,`bold 86px Arial`,`#ffeede`,i)}n.fillStyle=`#5affdd`,n.beginPath(),n.arc(1135,254,31,0,2*Math.PI),n.fill(),n.strokeStyle=`#5affdd`,n.shadowColor=`#36ffd1`,n.shadowBlur=13,n.lineWidth=30,n.lineCap=`round`,n.lineJoin=`round`,n.beginPath(),n.moveTo(1053,371),n.lineTo(1127,311),n.lineTo(1184,324),n.lineTo(1188,371),n.moveTo(1127,311),n.lineTo(1104,398),n.lineTo(1138,433),n.lineTo(1138,518),n.moveTo(1104,398),n.lineTo(1069,451),n.lineTo(1023,466),n.stroke(),r(`WALK`,1100,552,`bold 34px monospace`,`#e7fff3`,`#36ffd1`),n.strokeStyle=`#fb4663`,n.shadowColor=`#ff2c46`,n.lineWidth=13,n.beginPath();for(let e=0;e<=8;e++){let t=(e+.5)*Math.PI/4;n.lineTo(1380+137*Math.cos(t),374+137*Math.sin(t))}n.stroke(),r(`STOP`,1380,378,`bold 72px Arial`,`#fff0d7`,`#fb4663`),r(`W  A  T  E  R  F  R  O  N  T     /     2  0  9  9`,465,620,`bold 27px monospace`,`#ffb260`,`#de5942`),r(`ALASKAN WAY`,465,706,`bold 95px Arial`,`#e1fbff`,`#30c8ea`);for(let e=0;e<2;e++){let t=1110+e*268;n.fillStyle=`#166168`,n.fillRect(t-119,583,238,174),r(e?`S  /  02`:`N  /  01`,t,646,`bold 43px monospace`,`#e9ffff`,`#5dffc5`),r(`TERMINUS`,t,713,`bold 30px monospace`,`#82ffda`,`#399fa3`)}let i=new Pe(t);i.colorSpace=ye;let a=[],o=[],s=[];function c(e,t,n,r,i,c,l,u,d,f){let p=a.length/3;for(let s of[-.5,.5])for(let p of[-.5,.5])a.push(e+r*p*Math.cos(c),t+i*s,n-r*p*Math.sin(c)),o.push((l+d/2+(d-4)*p)/1536,1-(u+f/2-(f-4)*s)/768);s.push(p,p+1,p+3,p,p+3,p+2)}c(.15,4.11,37.275,8.39,1.04,0,0,0,1536,192);for(let e of[-1,1]){let t=e>0,n=48.5-e*4.103,r=t?0:Math.PI;c(e*5.75,2.92,n,2.94,.612,r,0,t?384:192,926,192);let i=n-e*.274;c(e*5.75,2.92,i,2.94,.612,r+Math.PI,0,576,926,192);for(let e of[-1,1]){let a=e*(t?3.94:4.44);c(a,2.03,n,.504,.653,r,955,192,283,388),c(a,2.03,i,.504,.653,r+Math.PI,955,192,283,388)}c(e*8.676,1.77,48.5+e*2.05,.53,.53,e*Math.PI/2,1240,234,283,283),c(e*8.424,1.77,48.5+e*2.05,.576,.42,-e*Math.PI/2,t?988:1256,581,244,178)}let l=new Ue;l.setAttribute(`position`,new j(a,3)),l.setAttribute(`uv`,new j(o,2)),l.setIndex(s),e.add(new Re(l,new We({map:i})))}function pr(e){let t=dr(e);fr(e);let n=new I,r=new I,i=new nt,a=n.box.bind(n),o=r.box.bind(r),s=57,c=()=>((s=Math.imul(s,1664525)+0x3c6ef35f)>>>0)/4294967296,u=new Ke(1,1,4);function d(e,t){a(H,e,.34,t,3.43,.68,.46),a(gr,e,.48,t,3.47,.035,.474),a(hr,e,.68,t,3.49,.078,.496),a(1384482,e,.72,t,3.38,.021,.392),o(vr,e,.138,t,3.38,.042,.483);for(let i=0;i<13;i++){let o=(i-6)*.249;a(mr,e+o,.317,t,.072,.606,.48);for(let r=0;r<10;r++){let i=.27+c()*.41,a=[2384458,4031579,0x9baf57,5547650][r%4];n.shape(u,a,e+o+c()*.17-.085,.66+i*.5,t+c()*.24-.12,.034,i,.046,c()-.5,.63*c()-.315)}for(let n=0;n<3;n++){let i=1.17+c()*.27,s=e+o+c()*.16-.08;a(6849346,s,(i+.72)*.5,t,.008,i-.72,.008),r.shape(u,n===0?0xd47cbd:9664181,s,i,t,.033,.227,.034)}}}for(let e=0;e<31;e++)o(br,-4.05+e*.28,3.553,37.282,.092,.095,.068);for(let e of[-1,1]){for(let t of[-1,1]){let n=48.5+t*4.24,r=t===1?4:3.5,s=e*(r+.44),c=190-r,l=e*(190+r)/2;a(H,l,.059,n,c,.117,.418),a(hr,l,.113,n,c,.033,.45),a(gr,e*99.25,1.088,n,181.5,.064,.092),a(H,e*99.25,.516,n,181.5,.071,.064),a(H,e*99.25,.809,n,181.5,.052,.049);for(let t=0;t<=60;t++){let r=e*(8.5+181.5*t/60);a(H,r,.59,n,.111,1.088,.108),o(vr,r,.981,n,.115,.063,.112)}d(6.66*e,n),a(H,s,1.39,n,.148,2.78,.146),a(hr,s,.46,n,.27,.92,.25),o(vr,s,.82,n,.278,.077,.258),a(mr,s,2.03,n,.582,.75,.25),a(H,s,2.42,n,.68,.063,.461),o(_r,s,2.44,n,.56,.027,.463),i.add(s,2.03,n-t*.15,3927980,.51),e===t?a(hr,s,2.737,n,.245,.085,.234):(a(H,e*5.75,2.92,n,3.059,.686,.25),a(hr,e*5.75,3.29,n,3.139,.056,.41),a(H,e*7.015,1.71,n,.106,1.89,.117),a(H,s+e*.436,2.646,n,.92,.11,.144),o(br,e*5.75,2.54,n,2.8,.038,.187))}let t=e*8.55;a(H,t,.528,48.5,.184,1.058,8.35),a(hr,t,1.078,48.5,.237,.079,8.44),a(H,t,1.4,48.5+e*2.05,.17,.7,.173),a(mr,t,1.77,48.5+e*2.05,.216,.596,.6),o(vr,t,2.044,48.5+e*2.05,.224,.024,.607);for(let n of[-1.28,1.28])a(mr,t,.61,48.5+n,.49,1.22,.336),o(yr,t,1.148,48.5+n,.496,.078,.341),i.add(t-e*.258,1.148,48.5+n,yr,.53);for(let e=-12;e<=12;e++){let n=48.5+e*.317;a(hr,t,.523,n,.201,.83,.059),o(vr,t,.903,n,.212,.043,.217)}for(let t of[45.08,51.92])a(hr,99.25*e,.025,t,181.5,.05,.27),o(vr,99.25*e,.053,t,181.5,.009,.051)}return l(n.mesh(e).material,`metal`,.89),r.mesh(e,!0),i.attach(e),Hn(e,t)}var mr,H,hr,gr,_r,vr,yr,br,xr=e((()=>{u(),P(),Xe(),rt(),cr(),ur(),mr=1713713,H=2900563,hr=6522519,gr=0xbb7743,_r=6158552,vr=0xffae49,yr=0xff364f,br=0xffedd5}));function Sr(e,t){e.shadowColor=`#ff7737`,e.shadowBlur=t*8,h(e,`SOUND`,`carved`,`#ffe49f`,400,15,163,20,1.3);for(let t of[-1,1]){for(let n of[0,5])x(e,`#ffcb69`,n?1:2.4,400+t*102,15+n,400+t*(298-n*8),9+n);oe(e,b,400+t*91,18,3.4)}let n=[74,69,70,65,28,77,70,68,59,64],r=400-(n.reduce((e,t)=>e+t,0)+54)/2;for(let[i,a]of[...`CRAB HOUSE`].entries()){let o=n[i],s=r+o/2;if(r+=o+6,a===` `)continue;let c=(s-400)/330,l=i===0||i===5,u=l?58:51;e.save(),e.translate(s,64-11*c*c-!!l),e.rotate(-.075*c),e.shadowBlur=0,h(e,a,`carved`,`#421307`,2,4,o,u,4.5),h(e,a,`carved`,`#ff923e`,.7,1.6,o,u,3.3),e.shadowBlur=t*7,h(e,a,`carved`,`#ffefb8`,0,0,o,u,1.7),e.restore()}}function Cr(e,t){e.shadowColor=`#10f9cf`,e.shadowBlur=t*9,bt(e,`Glass Tide`,266,51,520,88,`#36edc4`,11),e.shadowBlur=t*3,bt(e,`Glass Tide`,266,51,520,88,d,7.4),e.strokeStyle=`#6cffe7`,e.lineWidth=2.7,e.beginPath(),e.moveTo(355,92),e.bezierCurveTo(435,67,475,96,530,60),e.stroke(),h(e,`CURIOS`,`club`,b,656,52,212,36,2);for(let[t,n,r]of[[577,22,5],[657,19,10],[735,22,5],[657,84,5]])x(e,d,1.6,t-r,n,t+r),x(e,d,1.7,t,n-r,t,n+r),oe(e,d,t,n,r*.35)}function wr(e,t){e.shadowColor=`#ff1971`,e.shadowBlur=t*10;for(let t of[-1,1])for(let n=0;n<3;n++){let r=400+t*(358+n*13);e.strokeStyle=n===1?`#ffd392`:`#ff488a`,e.lineWidth=6,e.beginPath(),e.moveTo(r,26),e.lineTo(r+13*t,50),e.lineTo(r,74),e.stroke()}h(e,`STARFISH`,`arcade`,`#dc215b`,254,54,377,62),h(e,`STARFISH`,`arcade`,`#ffe59a`,254,48,377,62),e.shadowColor=`#34e4ff`,h(e,`ARCADE`,`tube`,d,604,51,241,44)}function Tr(e,t){e.save(),e.translate(229,49),e.rotate(-.027),e.fillStyle=`#ffcd82`,e.beginPath(),e.moveTo(-224,-39),e.lineTo(233,-39),e.lineTo(220,41),e.lineTo(-211,41),e.closePath(),e.fill(),bt(e,`Copper Kettle`,3,1,429,71,`#8e1d11`,8.8),e.restore(),e.shadowColor=`#ffa33a`;for(let t=0;t<20;t++)oe(e,b,493+t*15,20-t*.48,2.4);e.strokeStyle=`#ff702e`,e.lineWidth=2.3,e.strokeRect(483,28,306,55),h(e,`FISH & CHIPS`,`tube`,`#ffad30`,636,55,286,33),e.shadowBlur=t*3,h(e,`FISH & CHIPS`,`tube`,b,636,55,286,31)}function Er(e,t){e.fillStyle=`#9c2f23`,e.fillRect(7,7,121,86),h(e,`57`,`rail`,b,67,50,93,62,1.4),e.shadowColor=`#f99226`,e.shadowBlur=t*7;for(let t of[9,91])x(e,`#d49a61`,2.6,150,t,785);h(e,`MINERS LANDING`,`carved`,`#ffdd98`,464,51,612,51)}function Dr(e,t){e.shadowColor=`#87ffdd`,e.shadowBlur=t*5,h(e,`SALT AIR`,`cut`,`#e7ffe2`,251,50,438,58),e.strokeStyle=`#a3e6cf`,e.lineWidth=2,e.beginPath();for(let t=0;t<3;t++)e.moveTo(493+t*11,67),e.bezierCurveTo(510+t*11,50,485+t*11,46,504+t*11,30);e.stroke(),h(e,`COFFEE`,`glass`,`#c9ede2`,657,52,208,28,1)}function Or(e,t,n,r,i=!1){s(e,n,r,()=>{e.scale(n/800,r/100),i||(e.fillStyle=Ar[t],e.fillRect(0,0,800,100)),jr[t](e,r/100)})}var kr,Ar,jr,Mr=e((()=>{y(),xt(),kr=[[0,7.95,.86,-1.23],[0,7.95,.86,-1.23],[.26,6.57,.91,-3.47],[.31,7.15,.87,-3.53],[-.52,6.23,.79,2.95],[.7,6.45,.78,-3.47]],Ar=[`#612616`,`#0c302e`,`#200f27`,`#310f17`,`#291c1b`,`#101d21`],jr=[Sr,Cr,wr,Tr,Er,Dr]}));function Nr(e,t){return t?[1024+e*170,768]:[1364+e%2*170,Math.floor((e-2)/2)*256]}function Pr(e,t){return 1024+170*(t?e:(e-2)/2)}function Fr(e,t){return 128*(t?e:e-2)}function Ir(e){let t=document.createElement(`canvas`),[n,r]=Br(e);t.width=n,t.height=r;let i=t.getContext(`2d`);i.textAlign=`center`,i.fillStyle=`#10171f`,i.fillRect(0,0,n,r);function a(e,t,n,r){i.save(),i.translate(0,e),i.strokeStyle=n,i.lineWidth=3,i.shadowBlur=11,i.shadowColor=n;for(let e of[10,118])i.beginPath(),i.moveTo(15,e),i.lineTo(1009,e),i.stroke();i.font=r,i.fillStyle=`#fff2ca`,i.fillText(t,512,87,972),i.shadowBlur=21,i.fillText(t,512,87,972),i.restore()}Rr.forEach(([t,n,r,...a],o)=>{if(!e&&o<2)return;i.save(),i.translate(0,Fr(o,e)),Or(i,o,1024,128),i.restore(),(e||o%2==0)&&(i.save(),i.translate(Pr(o,e),0),Ct(i,t,zr[o],r,170,768,o===4?`57`:``),i.restore()),i.save();let[s,c]=Nr(o,e);i.translate(s,c-768),i.strokeStyle=`#bd8959`,i.lineWidth=6,i.strokeRect(6,774,158,244),i.font=`bold 17px monospace`,i.fillStyle=r,i.fillText(`P I E R   5 7`,85,806),i.font=[`bold 26px Georgia,serif`,`italic 29px Georgia,serif`,`bold 24px monospace`,`bold 26px Arial,sans-serif`,`bold 26px Georgia,serif`,`27px Arial,sans-serif`][o],i.fillStyle=`#ffebbb`;for(let e=0;e<3;e++)i.fillText(a[e],85,849+43*e,133);i.fillStyle=r,i.fillText(`~ ✦ ~`,85,995),i.restore()}),a(Fr(6,e),`M I N E R S    L A N D I N G`,`#ffc059`,`bold 75px Georgia,serif`),a(Fr(7,e),`S E A T T L E      •      P I E R   5 7`,`#39d8ef`,`bold 70px Arial,sans-serif`);let o=new Pe(t);return o.colorSpace=ye,o.anisotropy=4,o}function Lr(e){let[t,n]=Br(e),r=[],i=[],a=[],o=[],s=[],c=[];function l(e,s,c,l,u,d,f,p,m,h,g=!1){let _=r.length/3;for(let a of[-.5,.5])for(let o of[-.5,.5])r.push(e+l*o*Math.cos(d),s+u*a,c-l*o*Math.sin(d)),i.push((f+m*.5+(m-5)*o)/t,1-(p+h*.5-(h-5)*a)/n);(g?o:a).push(_,_+1,_+3,_,_+3,_+2)}function u(e,t,n,r,i,a=1){s.push(new Me().makeScale(r,r,r).setPosition(e,t,n)),c.push(new ke(i).multiplyScalar(a))}function d(t,n){let r=Math.PI/2,[i,a,o,s]=kr[e?0:t];l(-6.215,3.68,n-i,a,o,r,0,Fr(t,e),1024,128,!0);let[c,u]=Nr(t,e);return l(-6.13,1.7,n-s,.54,.83,r,c,u,170,256,!0),Rr[t][2]}function f(t,n){for(let r of[-1,1]){l(-5.37,4.91,n+r*.131,1.12,4.51,r===1?0:Math.PI,Pr(t,e),0,170,768,!0);for(let e of[-1.45,0,1.45])u(-5.37,4.91+e,n+r*.2,3.24,Rr[t][2],.38)}}function p(t){l(-9.25,4.46,-12.16,5.14,.82,Math.PI,0,Fr(7,e),1024,128),l(.15,4.11,36.75,8.39,1.04,Math.PI,0,Fr(6,e),1024,128);let n=new Ue;n.setAttribute(`position`,new j(r,3)),n.setAttribute(`uv`,new j(i,2)),n.setIndex(a.concat(o)),t.add(new Re(n,new We({map:Ir(e)})));let u=new we(new me,new qe({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      `}),s.length);return s.forEach((e,t)=>{u.setMatrixAt(t,e),u.setColorAt(t,c[t])}),t.add(u),e=>n.setDrawRange(0,e?a.length+o.length:a.length)}return{shop:d,blade:f,halo:u,finish:p}}var Rr,zr,Br,Vr=e((()=>{P(),Mr(),St(),Rr=[[`CRAB`,`SOUND  •  CRAB HOUSE`,`#ff6046`,`King crab`,`Garlic butter`,`Chowder`],[`REEF`,`GLASS  TIDE     /     CURIOS`,`#34e8ff`,`Sea glass`,`Glass floats`,`Pearls`],[`PLAY`,`STARFISH    ✦    ARCADE`,`#ff4297`,`Pinball`,`High score`,`42 570`],[`FISH`,`COPPER  KETTLE    •    FISH & CHIPS`,`#ff8642`,`Black cod`,`Halibut`,`Slaw`],[`PIER`,`57    /    MINERS  LANDING`,`#ff3c60`,`Pier 57`,`Great Wheel`,`Open late`],[`BREW`,`SALT  AIR     /     COFFEE`,`#65ebd4`,`Drip coffee`,`Sea salt`,`Mocha`]],zr=[`carved`,`tube`,`arcade`,`rail`,`rail`,`cut`],Br=e=>e?[2048,1536]:[1704,768]})),Hr,Ur=e((()=>{Hr=`uniform sampler2D grain;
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
`}));function Wr(e,t){let n=new he;n.name=t?`Glass Tide Curios`:`Sound Crab House`,n.position.set(-6.42,0,-12+(t?1.5:.5)*X),n.rotation.y=U,e.add(n);let r=new I,i=new I,a=new I,o=new I,s=tt(),c=[];function l(e,t,n,r,i){c.push([e,t,n,r,i])}function u(e,t,n,r,o=q,s=qr){i.tube(W,e,(t+4.12)/2,n,.015,4.12-t),i.tube(o,e,t+r*.65,n,.23*r,.47*r),i.shape(Zr,o,e,t+.264*r,n,r,.5*r,r),i.shape(Qr,J,e,t+.046*r,n,r*1.023,.096*r,r*1.023),a.shape(Qr,s,e,t,n,.97*r,.045*r,.97*r),a.shape($r,s,e,t,n,r*.38,r*.32,r*.38),l(e,t-.11*r,n,r*6,s===0xffd9a2?0xf58b2e:3529382)}function d(){function e(e,r,i=!1){let a=e.mesh(n);$e(a.geometry),Array.isArray(a.material)||a.material.dispose(),a.material=new qe({uniforms:{grain:{value:s},cool:{value:Number(t)},finish:{value:r}},defines:i?{GLAZING:1}:{},vertexColors:!0,transparent:i,depthWrite:!i,vertexShader:ei,fragmentShader:Hr}),a.renderOrder=i?3:0}return e(r,0),e(i,1),e(o,0,!0),$e(a.mesh(n,!0).geometry),c}return{root:n,timber:r,metal:i,light:a,glass:o,shade:u,flare:l,finish:d}}function Gr({timber:e,metal:t,light:n},r){let i=r?Jr:Kr;e.box(G,-4.331666666666667,2,-2.67,.17,4,5.36),e.box(W,0,.009,-2.67,8.793333333333335,.018,5.34),e.box(W,0,4.13,-2.42,8.793333333333335,.17,5.77),t.box(Y,-3.96,3.92,.52,.109,.11,1.32),t.box(Y,-3.96,3.65,.47,.09,.09,.975,0,-.49),t.box(J,-3.96,3.67,1.1,.08,.56,.08),e.box(G,0,5.54,-4.94,8.773333333333333,2.9,.12);for(let t=0;t<16;t++){let i=-4.125+t*.55;n.box(t%5==0?3679265:r?2590070:0xc4682f,i,5.49,-4.862,.48,1.88,.018),e.box(Kr,i,5.54,-4.77,.54,.051,.09),t%2==0&&e.box(G,i,5.45,-2,.13,2.52,.12)}for(let n of[-1,1]){let r=n*4.277666666666667;e.box(G,r,3.51,-.115,.258,7.02,.31),e.box(i,r,5.5,-2.54,.16,2.95,4.95),t.box(Y,r,.28,.041,.28,.53,.13);for(let e of[.18,.39,3.05,4.28,6.89])t.tube(J,r,e,.129,.028,.032,0,U)}let a=4.196666666666667;t.tube(q,a,3.5,.25,.071,7);for(let e of[.24,2.96,4.1,6.63])t.tube(J,a,e,.25,.085,.062);for(let n of[4.38,6.87])e.box(i,0,n,0,8.773333333333333,.43,.31),t.box(q,0,n+.2,.177,8.773333333333333,.04,.071);t.box(Y,0,7.12,.25,8.793333333333335,.135,.82),t.box(J,0,7.07,.622,8.793333333333335,.042,.13);for(let e=-3;e<=3;e++){let i=e*1.19;t.box(Y,i,8.91,-1.89,1.16,.97,.32),n.box(r?5224110:0xb56536,i,8.91,-1.709,1.06,.81,.037);for(let e of[-.32,0,.32])t.box(Y,i+e,8.91,-1.683,.032,.84,.048)}for(let e=0;e<12;e++){let n=-4+e*.72;t.box(Y,n,8.07,-1.48,.052,.096,3.4,0,.435),!r&&e%3==0&&t.box(e%2?8410697:7750449,n+.35,8.1,-1.48,.661,.04,2.38,0,.435)}}var U,W,Kr,G,K,q,J,qr,Y,Jr,Yr,Xr,X,Zr,Qr,$r,ei,ti=e((()=>{P(),Xe(),et(),Ur(),U=Math.PI/2,W=1383716,Kr=8733477,G=5320486,K=0xbe7950,q=0xb05c30,J=0xedac59,qr=0xffd9a2,Y=3688531,Jr=1468263,Yr=8847328,Xr=0xffab4a,X=53/6,Zr=new M(.25,1,1,22,1),Qr=new M(1,1,1,14),$r=new ge(1,12,9),ei=`
  varying vec3 p, n, ink, eye;
  void main() {
    p=position;
    n=normal;
    ink=color;
    vec4 world=modelMatrix*vec4(position,1.);
    eye=(cameraPosition-world.xyz)*mat3(modelMatrix);
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`}));function ni(e,t){let n=document.createElement(`canvas`),r=t?.5:1;n.width=2048*r,n.height=1536*r;let i=n.getContext(`2d`);i.scale(r,r),i.textAlign=`center`;let a=[],o=[],s=[];function c(e,t,n,r,a,o){i.fillStyle=n,i.font=t,i.fillText(e,r,a,o)}let l=`#fff1c9`;for(let e of[0,1])i.save(),i.translate(0,e*256),Or(i,e,2048,256,!0),i.restore();i.save(),i.translate(0,512),i.rotate(-.025),c(`TONIGHT`,`bold 76px Georgia,serif`,`#ffd493`,233,144,386);for(let[e,t]of[`Crab roll`,`Clam chowder`,`Hot cider`].entries())c(t,`bold italic 60px "Segoe Print", cursive`,l,229,271+e*93,403);for(let e of[177,523])i.strokeStyle=`#e7cd96`,i.lineWidth=5,i.beginPath(),i.moveTo(55,e),i.lineTo(419,e-3),i.stroke();c(`Last orders`,`italic 63px Georgia,serif`,`#ffb376`,238,624,356),c(`11:57`,`bold 91px Georgia,serif`,l,235,744,374),i.restore();for(let[e,[t,n,r]]of[[`12`,`#062142`,`#9ada47`],[`MARINERS`,`#08444c`,`#e7d596`],[`KRAKEN`,`#14253e`,`#8ed6df`]].entries()){i.save(),i.translate(540+e*310,554);for(let e of[0,12,20])i.fillStyle=e===12?r:n,i.beginPath(),i.moveTo(e,e),i.lineTo(278-e,e),i.lineTo(278-e,448-e),i.lineTo(139,612-1.55*e),i.lineTo(e,448-e),i.fill();c(`SEATTLE`,`bold 43px Arial`,r,139,99,205),e===0?c(t,`900 222px Impact, Arial`,l,139,367,186):(i.save(),i.translate(140,291),i.rotate(-Math.PI/2),c(t,`900 83px Impact, Arial`,l,0,28,315),i.restore()),c(`✦`,`bold 57px serif`,r,139,505,106),i.restore()}i.save(),i.translate(1496,545),c(`HAND BLOWN`,`bold 56px Georgia`,l,269,90,470),c(`✧`,`99px serif`,`#91dbc7`,269,195,226),c(`Repairs`,`italic bold 99px Georgia`,`#baffee`,269,310,476),c(`Welcome`,`italic 65px Georgia`,l,269,392,466),i.restore();function u({root:e},t,n,r,i,c,l,u=0){let[d,f,p,m]=t,h=a.length/3;e.updateMatrix();let g=new Me().makeRotationZ(u).setPosition(n,r,i).premultiply(e.matrix);for(let e of[0,1])for(let t of[0,1]){let n=new F((t-.5)*c,(e-.5)*l,0).applyMatrix4(g);a.push(n.x,n.y,n.z),o.push((d+p*t)/2048,1-(f+m*(1-e))/1536)}s.push(h,h+1,h+2,h+2,h+1,h+3)}function d(){let t=new Ue;t.setAttribute(`position`,new j(a,3)),t.setAttribute(`uv`,new j(o,2)),t.setIndex(s);let r=new Pe(n);r.anisotropy=8,r.colorSpace=ye;let i=new Re(t,new We({map:r,alphaTest:.16}));return i.name=`Pier 57 · sign painting`,e.add(i),i}return{panel:u,finish:d}}var ri=e((()=>{P(),Mr()}));function ii({metal:e,light:t,flare:n}){let r=6.07;e.shape(mi,li,0,r,1.14,1.07,.59,.23),e.shape(mi,ui,0,6.184,1.278,.86,.404,.16);for(let e=-4;e<=4;e++){let n=.27*e;t.shape(pi,Xr,.94*Math.sin(n),r+.55*Math.cos(n),1.28,.043,.043,.043)}for(let i of[-1,1]){let a=(t,n,a,o,s,c)=>{e.shape(mi,c,i*(t+a)*.5,r+(n+o)*.5,1.136,s,.555*Math.hypot(a-t,o-n),s,Math.atan2(i*(t-a),o-n))};for(let e=0;e<4;e++){let n=1.72-.17*e,o=-.06-.17*e;a(.78-.13*e,.09-.15*e,n,o,.082,li),a(n,o,n+.13-.09*e,o-.56+.063*e,.074,ui),t.shape(pi,Xr,n*i,r+o,1.215,.043,.043,.043)}a(.89,.24,1.71,.46,.146,li),a(1.69,.46,1.49,.84,.117,ui),a(1.53,.77,1.05,1.35,.212,li),a(1.52,.75,.92,.85,.127,ui),e.dot(W,i*.36,6.58,1.32,.095,.102,.102),t.shape(pi,qr,i*.36,6.6000000000000005,1.4,.054,.054,.054),n(i*.77,r,1.55,1.41,0xa32306)}}function ai(e){let{timber:t,metal:n,light:r,glass:i}=e;for(let e=-8;e<=8;e++){let n=e*.47,r=2.08-.49*Math.abs(n);t.box(e%2?Kr:G,n,6.89+r*.5,.475,.466,r,.17),t.box(e%3?G:Kr,n,5.66,.71,.46,2.48,.19)}for(let e=0;e<15;e++)t.box(e%4==0?0xa13a20:8924188,0,4.721+e*.172,.811,7.18,.185,.043,0,-.132);for(let e of[-1,1]){let a=-e*.466;n.box(6633258,2.01*e,8.06,-.73,4.57,.145,4.24,a),t.box(K,2.01*e,7.91,1.32,4.6,.164,.27,a),r.box(0xff993f,2.01*e,7.924,1.471,4.58,.016,.021,a);for(let t=0;t<7;t++){let i=e*(.1+.645*t);n.box(q,i,9.159-.503*Math.abs(i),-.716,.06,.068,4.26),r.shape(pi,qr,i,8.73-.503*Math.abs(i),1.402,.047,.047,.047)}t.box(G,e*3.68,5.65,.27,.224,2.47,1.13),t.box(K,e*3.34,5.06,.95,1.38,.175,.19,-e*1.036);for(let t=0;t<2;t++){let a=e*(2.34+t*.61);n.box(W,a,5.71,.836,.57,1.84,.18),r.box(t===0?0xc06b29:0xffbe64,a,5.71,.934,.5,1.69,.039);for(let e of[5.27,5.87,6.27])n.box(Y,a,e,.984,.53,.035,.067);i.box(0xffb26a,a,5.71,.982,.52,1.66,.015);for(let e=0;e<4;e++)n.box(q,a,6.08+e*.163,1.03,.58,.057,.11,0,.32)}for(let n of[2,3.28])t.box(K,e*n,5.72,.978,.097,2.25,.18)}t.box(K,0,4.53,.89,8.18,.23,.48),t.box(G,0,7.02,.761,7.8,.166,.38),n.box(Y,0,4.66,.927,8.39,.076,.55),n.shape(di,J,0,7.856,.69,.414,.414,.53),r.shape(fi,0xff9148,0,7.856,.7,.382,.1,.382,0,U);for(let e of[0,U])n.box(Y,0,7.856,.77,.81,.047,.075,e);ii(e)}function oi({timber:e,metal:t},n){let r=0xe6a235;e.box(r,n,3.05,.788,1.756,.062,.984,0,.39),t.box(q,n,2.886,1.233,1.818,.054,.076),e.box(r,n,2.809,1.254,1.756,.137,.032);for(let t=-4;t<=4;t++)e.dot(r,n+t*.194,2.745,1.254,.099,.047,.016);for(let r of[-1,1])t.box(q,n+.813*r,2.639,.722,.044,.045,1.143,0,-.398),e.box(0x994320,n+r*.745,3.083,.788,.065,.011,.979,0,.39)}function si({timber:e,metal:t,light:n,shade:r}){e.box(G,0,2,-5.05,8.42,3.94,.24);for(let e=0;e<12;e++)for(let n=-8;n<=8;n++)t.box([0xae4828,0xb04e27,0x993a21][Math.abs(e+n)%3],n*.482+e%2*.21,.9+.205*e,-4.892,.468,.194,.032);for(let n of[-1,1]){r(n*1.98,2.57,-3.66,.294),e.box(Y,n*2.12,.51,-4.33,3.92,1,.95),t.box(Y,n*2.12,1.07,-4.31,4,.12,1.18);for(let r=0;r<6;r++){let i=n*(r*.55+.6);e.box(G,i,1.947,-4.51,.54,.077,.681);let a=.19+r%3*.064;t.shape(fi,r%2?9671289:q,i,2+a*.5,-4.46,.147,a,.147),t.shape(fi,W,i,2+a,-4.46,.151,.035,.151),e.box(qr,i,2+a*.5,-4.309,.143,.092,.012)}}for(let e of[-2.1,-.95,1.57,2.97]){t.shape(fi,8750720,e,1.37,-4.11,.32,.48,.32),t.shape(fi,Y,e,1.62,-4.11,.334,.059,.334);for(let n of[-1,1])t.box(W,e+n*.32,1.51,-4.11,.228,.052,.18)}t.box(Y,0,3.35,-4.24,7,.46,1.1),n.box(Xr,0,3.078,-4.01,6.8,.046,.58);for(let n=-4;n<=4;n+=2)e.box(G,n,3.923,-2.67,.161,.311,5.23),t.box(q,n,3.712,-2.67,.063,.069,5.23)}function ci(e,t){let{timber:n,metal:r,light:i,shade:a}=e,o=ie(D(O));ai(e),si(e);for(let t of[-1,1]){oi(e,t*3.171),n.box(li,t*3.19,1.682,-.063,1.92,3.362,.22);for(let e=0;e<8;e++){let r=t*(2.4+e*.235);n.box(e%2?G:Kr,r,1.644,.067,.224,3.26,.168)}for(let e of[2.28,4.034])n.box(K,t*e,1.61,.19,.142,3.219,.172);for(let e of[.44,2.75]){r.box(Y,t*3.176,e,.215,1.918,.152,.164);for(let n=0;n<6;n++)r.tube(J,t*(2.39+n*.313),e,.309,.023,.044,0,U)}for(let e of[2.59,3.84])r.box(Y,t*e,3.02,.242,.093,.5,.143),r.tube(Y,t*e,3.26,.286,.115,.19,0,U),r.tube(J,t*e,3.26,.39,.058,.044,0,U);r.box(q,t*2.458,1.63,.291,.057,.532,.083);for(let e of[1.383,1.873])r.box(q,t*2.458,e,.233,.056,.055,.192);n.box(K,t*2.126,1.686,-.147,.163,3.37,.24),n.box(Kr,t*1.843,2.903,-.09,.169,.832,.186,-t*.796),r.tube(J,t*1.709,2.767,.02,.026,.039,0,U)}r.box(W,0,3.167,.313,8.37,.102,.124),n.box(7549220,0,3.856,.21,8.14,.95,.393),t(e,[0,0,2048,256],0,3.87,.425,7.19,.902);for(let e of[3.413,4.328]){r.box(J,0,e,.419,8.22,.05,.089);for(let t=-19;t<=19;t++)i.shape(pi,qr,t*.205,e,.486,.024,.024,.028)}for(let n=0;n<3;n++)a(.06+(n-1)*1.38,2.17,-.46,.332,q,o.bulb),t(e,[533+n*310,548,292,626],-1.622+n*.52,2.663,-1.31,.478,1.009,.04-n*.043);r.box(q,0,3.17,-1.31,4.21,.042,.056),n.box(K,3.226,1.599,.248,1.238,1.978,.165),n.box(794913,3.226,1.599,.35,1.133,1.847,.061),t(e,[0,512,503,819],3.226,1.599,.392,1.104,1.798),n.box(W,0,.498,.012,4.38,.996,.372);for(let e=-9;e<=9;e++)n.box(e%2?Kr:li,e*.22,.516,.221,.206,.891,.13);r.tube(J,0,.189,.487,.034,4.18,U);for(let e of[-1.88,0,1.88])r.tube(q,e,.189,.366,.029,.279,0,U);n.box(G,0,1.008,-.12,4.52,.075,1.41);for(let e=0;e<6;e++)n.box(e%2?9655603:8865577,0,1.066,-.707+e*.235,4.52,.058,.231);r.box(J,0,1.033,.589,4.49,.052,.032),se({wood:n,metal:r,steel:r,paint:r,glaze:r,light:i},o)}var li,ui,di,fi,pi,mi,hi=e((()=>{P(),ti(),re(),ue(),li=0xa5331b,ui=0xff5824,di=new Ee(1,.065,6,32),fi=new M(1,1,1,18),pi=new ve(1),mi=new ge(1,10,6)}));function gi({metal:e,glass:t,light:n},r,i,a,o,s,c=!1){let l=ji[r%ji.length];if(t.shape(c?wi:Di,l,i,a,o,s,s,s),e.shape(Ti,l,i,a,o,s*.84,s*.84,s*.84),n.shape(Ei,l,i,a-.42*s,o,s*.62,s*.43,s*.61),e.shape(Ai,J,i,a+.947*s,o,.315*s,.315*s,.315*s),e.tube(q,i,a+1.026*s,o,.17*s,.18*s),c){let t=a+s*1.12;e.tube(J,i,(t+3.17)*.5,o,.007,3.17-t);for(let t of[-1,1])e.shape(ki,0xcbac82,i,a,o,s*1.01,s*1.01,s*1.01,0,t*.707);e.shape(Ai,J,i,a+.025*s,o,s,.36*s,s)}else e.shape(Ai,J,i,a-.925*s,o,.4*s,.4*s,.4*s)}function _i({timber:e,metal:t,glass:n,light:r,flare:i}){let a=new M(1,1,1,24,1,!0,0,Math.PI).rotateZ(U),o=new Ee(1,.033,6,24,Math.PI).rotateY(U);t.box(Z,0,8.367,-1.31,7.59,.93,2.88),e.box(Z,0,7.719,-.265,7.59,.939,.554),r.box(3311479,0,7.729,.019,7.364,.631,.052);for(let e=-5;e<=5;e++)t.box(q,e*.701,7.69,.079,.061,.86,.084);r.shape(a,3706241,0,8.817,-1.316,6.97,1.19,1.19),n.shape(a,Yr,0,8.817,-1.316,7.1,1.29,1.29);for(let e=-6;e<=6;e++)t.shape(o,q,e*.596,8.83,-1.316,1.34,1.34,1.34);for(let e of[-1,1])t.tube(Y,e*3.58,8.816,-1.316,1.32,.09,U),t.tube(J,e*3.653,8.816,-1.316,.619,.087,U),r.tube(9562326,e*3.707,8.816,-1.316,.57,.08,U);t.box(q,0,8.858,.064,7.62,.103,.137),r.box(Yr,0,8.837,.145,7.579,.037,.045),i(0,8.795,.236,3,1803621)}function vi({timber:e,metal:t,glass:n,light:r}){let i=new Ee(1,.061,6,32,Math.PI);e.box(Z,0,6.841,.124,8.51,.49,.222);for(let a=-1;a<=1;a++){let o=a*2.726;for(let t=-5;t<=5;t++){let n=t*.242,r=1.28-Math.sqrt(1.316**2-n*n);r>0&&e.box(Jr,o+n,6.73-r*.5,.014,.235,r,.188)}for(let n of[-1,1])e.box(Z,o+n*1.28,5.33,.164,.14,2.201,.179),t.box(J,o+n*1.28,5.33,.266,.033,2.204,.062);t.shape(i,q,o,5.391,.123,1.285,1.285,1.2),t.shape(i,J,o,5.391,.245,.482,.482,.63);for(let e=-2;e<=2;e++){let n=e*.525;t.box(J,o-.872*Math.sin(n),5.39+.872*Math.cos(n),.154,.036,.768,.052,n)}t.box(J,o,5.392,.243,2.55,.067,.067);for(let e of[-.48,.48])t.box(q,o+e,4.896,.121,.061,1,.074);n.box(6476732,o,5.554,.014,2.49,2.06,.03),e.box(K,o,4.724,-1.11,2.419,.063,.62);for(let e=-2;e<=2;e++){let n=.147+.026*Math.abs(e+a);t.shape(Oi,ji[(a*2+e+10)%6],o+e*.426,4.754,-.963,n,.43+.147*Math.cos(a*3+e),n)}t.tube(J,o,6.4,-.795,.014,.95),r.dot(16763e3,o,5.799,-.795,.218,.256,.218)}}function yi(e,t){let{timber:n,metal:r,glass:i,light:a}=e,o=2.957;for(let e of[-1,1])n.box(Z,o+e*1.024,1.674,-.49,.208,3.34,1.198),r.box(J,o+e*1.024,1.674,.12,.055,3.31,.062),n.box(Jr,o+e*.793,1.498,-1.068,.149,3.002,.146);n.box(G,o,.692,-1.144,1.656,1.383,.184),n.box(Jr,o,.699,-1.026,1.379,1.24,.088);for(let e of[.26,1.158,1.369,2.559,3.069])r.box(J,o,e,-.962,1.46,.047,.078);i.box(Ci,o,2.186,-1.044,1.48,1.541,.03),r.tube(J,3.5709999999999997,1.164,-.864,.037,.499);for(let e of[.955,1.366])r.tube(J,3.5709999999999997,e,-.933,.037,.146,0,U);r.box(Y,o,.058,-.517,2.082,.102,1.066),r.box(J,o,.118,.015,2.091,.042,.087),n.box(Z,o,3.013,-.411,2.055,.132,1.272),a.box(qr,o,2.94,-.4,.338,.024,.492),t(e,[1495,554,545,445],o,1.955,-.993,1.032,.844)}function bi(e){let{timber:t,metal:n,glass:r,light:i,shade:a}=e,o=-1.048;for(let e=-3;e<=3;e++){let a=o+e*.812,s=.63-e*e*.065,c=.16*e,l=.815/Math.cos(c),u=new je(l,2.533,.025).rotateY(c);r.shape(u,Ci,a,1.853,s),t.shape(new je(l,.527,.325).rotateY(c),Jr,a,.274,s-.124);for(let e of[.122,.523,.65,2.718,3.062])n.shape(new je(l,.047,.093).rotateY(c),J,a,e,s+.044);for(let e of[-1,1])n.box(Z,a+e*.407,1.86,s-e*Math.sin(c)*l*.5,.066,2.55,.088);n.box(q,a,3.145,s-.265,.839,.142,1.089),n.box(Y,a,3.254,s+.103,.829,.08,.191),i.box(0xffbd7e,a,3.062,s+.205,.78,.031,.08)}for(let e of[-4.02,1.784])t.box(Z,e,1.68,-.08,.264,3.36,.332);t.box(Y,-1.033,.28,-.881,5.619,.56,1.821);for(let e of[.617,1.238])t.box(Z,-1.04,e,-.447,5.606,.074,1.084),n.box(J,-1.04,e,.091,5.61,.033,.05),i.box(Yr,-1.04,e-.051,-.203,5.59,.018,.11);for(let t=0;t<12;t++){let r=o+(t-5.5)*.451,i=.092+t*3%5*.023;gi(e,t,r,.657+i,-.331,i),t%4==1?(n.shape(new M(.064,.164,.319,14),ji[(t+3)%6],r,1.435,-.279),n.tube(J,r,1.632,-.279,.063,.086)):gi(e,t+2,r,1.276+i,-.274,i*.96)}for(let t=0;t<7;t++){let n=o+(t-3)*.744,r=[.188,.251,.149,.294,.208,.17,.252][t];gi(e,t+2,n,2.177+.214*Math.sin(t*3.53+1),-.216,r,!0)}for(let e of[-1,0,1])a(-.96+1.48*e,2.44,-.63,.229,q,Yr)}function xi({timber:e,metal:t,light:n,shade:r}){e.box(Z,0,1.997,-5.05,8.43,4.02,.124);for(let t=-6;t<=6;t++)e.box(Jr,t*.647,1.975,-4.92,.609,3.891,.096);for(let n of[-1,0,1]){let i=n*2.627;e.box(G,i,.49,-3.776,2.311,.97,1.343),e.box(K,i,1.024,-3.727,2.496,.103,1.491),n!==1&&r(i,2.6,-3.771,.282);for(let r of[1.707,2.452,3.171]){e.box(K,i,r,-4.572,2.408,.071,.545);for(let e=-2;e<=2;e++){let a=ji[(e+n+Math.floor(r*3))%6],o=.266+.125*Math.sin(e*14.8+r*18+n);t.shape(Oi,a,i+e*.414,r+.037,-4.49,.125,1.64*o,.125)}}}t.box(Y,2.768,1.435,-3.171,.056,.806,.056,-.411),t.box(J,2.498,1.977,-3.171,.887,.061,.059,-.423),t.shape(new M(.081,.22,.24,16),Jr,2.065,2.068,-3.154,1,1,1,-.32),n.dot(qr,2.029,1.96,-3.149,.142,.054,.105);for(let e=-3;e<=3;e++)t.box(e%2?q:Ci,1.71+e*.071,1.341,-3.356,.025,.514,.023,-e*.13)}function Si(e,t){_i(e),vi(e),bi(e),yi(e,t),xi(e);let{timber:n,metal:r}=e;n.box(Z,0,3.723,.111,8.27,.928,.431);for(let e of[3.315,4.151])r.box(J,0,e,.347,8.239,.046,.09);t(e,[0,256,2048,256],0,3.718,.353,6.84,.834)}var Z,Ci,wi,Ti,Ei,Di,Oi,ki,Ai,ji,Mi=e((()=>{P(),ti(),Z=1787721,Ci=9952180,wi=new ge(1,16,11),Ti=new ge(1,10,7),Ei=new ge(1,8,5),Di=new ge(1,13,8),Oi=new Ve([[0,0],[.69,0],[.86,.12],[1,.36],[.92,.61],[.43,.83],[.4,.93],[.51,.985],[.35,.985],[.28,.9]].map(([e,t])=>new N(e,t)),10),ki=new Ee(1,.037,4,24),Ai=new Ee(1,.099,4,14).rotateX(U),ji=[3198134,0xd68834,4426685,8709563,0xce5d32,7245212]}));function Ni(e){let t=new I;t.shape(Bi,qr,0,0,0),t.shape(Vi,2187906,0,.102,0),t.shape(Vi,2187906,0,.089,0,.952,1,.952);let n=t.mesh(new he);n.material instanceof Fe&&n.material.emissive.setHex(7357739);let r=new we(n.geometry,n.material,8);r.name=`Crab House · chowder bowls`,e.add(r);let i=new Me;for(let e=0;e<7;e++){let t=e<3?-.242:.242;r.setMatrixAt(e,i.makeTranslation(t,zi+(e<3?e:e-3)*Ri,.487))}return r.boundingSphere=new Te(new F(0,1.32,.487),.6),r.instanceMatrix.setUsage(fe),(e,t)=>{r.setMatrixAt(7,i.makeTranslation(e,t,.487)),r.instanceMatrix.needsUpdate=!0}}function Pi(e){let t=new Fe({vertexColors:!0,color:4214868,shininess:12}),n=new we(lt(),t,4);n.instanceMatrix.setUsage(fe),n.name=`Counter sleeves`,n.boundingSphere=new Te(new F(0,1.25,.25),1),e.add(n);let r=new I,i=3555905;r.dot(i,0,0,0,.03,.048,.074);for(let e=0;e<4;e++)r.dot(i,-.021,.034-e*.022,.054,.017,.012,.052);r.dot(i,-.024,.04,-.018,.024,.019,.042),r.tube(W,.012,-.008,-.073,.05,.045,0,Math.PI/2);let a=r.mesh(e),o=a.clone();a.name=`Crab House · right glove`,o.name=`Crab House · left glove`,o.scale.x=-1,e.add(o);let s=new F,c=new F,l=new F,u=new F,d=new F,f=new F,p=new F,m=new F(0,1,0),h=new Le,g=new Me;function _(e,t,r,i){d.copy(t).lerp(r,.5),u.subVectors(t,r),f.set(i,u.length()+.017,i),h.setFromUnitVectors(m,u.normalize()),n.setMatrixAt(e,g.compose(d,h,f))}return(e,t,r,i)=>{for(let n of[-1,1]){let d=n>0?a:o;d.position.set(t+n*(.142+.038*i),r+.069,.474-.12*i),c.copy(d.position),c.z-=.069,s.set(e+n*.204,1.309,.023),u.subVectors(c,s);let f=Math.sqrt(Math.max(0,.302**2-.25*u.lengthSq()));u.normalize(),p.set(n*.61,-1,-.35),p.addScaledVector(u,-p.dot(u)).normalize(),l.copy(s).lerp(c,.5).addScaledVector(p,f),_(1+n,s,l,.156),_(2+n,l,c,.123)}n.instanceMatrix.needsUpdate=!0}}function Fi({root:e}){let t=new he;t.position.copy(Li),e.add(t);let n=new Ae,r=new Ae,a=i(),o;if(a){let e=a.roles.filter(({name:e})=>e===`Guest12`||e===`Oilskin`),i=at(t,a,e,2,`pier`),s=i.actor(`Guest12`),c=i.actor(`Oilskin`,new ke(6715767));i.mesh.name=`Crab House · night cook`,o=(e,t)=>{i.seconds.value=e,s(n.matrix,t),c(r.matrix,t)}}else{let e=new I;e.dot(0xbc845a,0,1.581,.041,.122,.165,.122),e.dot(3614496,0,1.69,.018,.131,.088,.129),e.dot(4214868,0,1.17,0,.251,.372,.161),e.mesh(t)}let s=new I;s.box(9717293,0,1.074,.167,.377,.441,.026);for(let e of[-1,1])s.box(8930354,e*.118,1.323,.123,.038,.203,.058,e*.12,.58);s.box(0xffc575,.088,1.245,.185,.112,.036,.01);let c=s.mesh(t),l=Pi(t),u=Ni(t),d=ce(e,ie(D(O)));return(e,t=!1)=>{let i=e%7.2,a=i<3.6?i:7.2-i,s=Ii(a,.87,2.63),f=1-Ii(a,.06,.46)+Ii(a,2.97,3.46),p=Ii(a,.5,.87)-Ii(a,2.63,2.95),m=(2*s-1)*.242,h=zi+(3+s)*Ri+.143*p;u(m,h);let g=m*.38;n.position.set(g,1.583+.009*Math.sin(e*2.27),.058+.027*p),n.rotation.set(.16+.17*p-.165*f,.73*m-.09*f,-.028*Math.sin(e),`YXZ`),n.updateMatrix(),r.position.x=c.position.x=g,r.updateMatrix(),o?.(e,t),l(g,m,h,f),d(e)}}var Ii,Li,Ri,zi,Bi,Vi,Hi=e((()=>{P(),Xe(),r(),it(),ot(),ue(),re(),ti(),Ii=Be.smoothstep,Li=new F(1.205,0,-1.06),Ri=.046,zi=1.095,Bi=new Ve([new N(0,0),new N(.066,0),new N(.07,.016),new N(.102,.045),new N(.131,.105),new N(.122,.106),new N(.093,.051),new N(.061,.022),new N(0,.022)],24),Vi=new Ee(.128,.005,6,26).rotateX(Math.PI/2)}));function Ui(e,t){let n=ni(e,t),r=new nt,i=Wr(e,!1),a=Wr(e,!0);Gr(i,!1),Gr(a,!0),ci(i,n.panel),Si(a,n.panel);for(let e of[i,a]){e.root.updateMatrix();for(let[t,n,i,a,o]of e.finish()){let s=new F(t,n,i).applyMatrix4(e.root.matrix);r.add(s.x,s.y,s.z,o,a*.49)}}let o=new he;r.attach(o),e.add(o);let s=n.finish(),c=Fi(i),l=i.root.localToWorld(Li.clone().setY(1.58));return{lettering:s,update:c,distant:e=>e.distanceToSquared(l)>100}}var Wi=e((()=>{P(),rt(),ti(),ri(),hi(),Mi(),Hi()}));function Gi(e,t){let{wood:n,metal:r,light:i}=e,a=[$i,Qi,k,T][t-2],[o,s,l,u]=kr[t];n.box(k,0,.04,-2.61,X,.08,5.33),n.box(S,0,4,-2.56,X,.18,5.67),n.box(C,-X/2+.08,2.08,-2.69,.16,4.1,5.39),e.brick.box(t===5?5324855:8862503,0,2.14,-5.23,X,4.18,.22);for(let e of[-1,1]){let t=(X/2-.16)*e;n.box(a,t,3.5,-.06,.28,7,.41),r.box(g,t,.24,.072,.3,.48,.24);for(let e of[.35,2.95,4.31,6.73])r.box(c,t,e,.135,.34,.14,.126),r.shape(p,f,t,e,.206,.031,.025,.031,0,ne)}r.shape(p,c,4.11,3.44,.24,.067,6.88,.067);for(let e of[.34,2.62,4.24,6.42])r.shape(p,f,4.11,e,.24,.081,.067,.081);r.box(g,-3.96,3.91,.45,.099,.11,1.5),r.box(f,-3.96,3.62,1.1,.067,.67,.067),n.box(a,0,3.68,-.076,X-.28,1.19,.37);for(let e of[3.15,4.22])r.box(c,0,e,.16,X,.062,.22);n.box(S,o,3.68,.151,s+.113,l+.092,.094),r.box(f,o,3.609+l/2,.155,s+.15,.034,.074),n.box(k,u,1.7,.181,.66,.98,.182);for(let e of[-1,1])r.box(f,u,1.7+e*.431,.273,.578,.025,.021);if(t===2||t===4){let e=t===2?-3.44:3.28;for(let t of[3.05,6.71])r.box(g,e,t,.52,.12,.117,1.28);r.box(S,e,4.91,1.05,.244,4.63,1.21),i.box(t===2?ea:m,e,4.91,1.669,.064,4.53,.041)}for(let e=0;e<4;e++){let n=(e-1.5)*2.02;r.box(g,n,8.07,-1.52,.08,.09,3.48,0,.435),(e+t)%3==0&&r.box(a,n+.46,8.055,-1.5,.824,.05,3.31,0,.435)}}function Ki(e,t){let{wood:n,metal:r,light:i}=e,a=[7,4,3,5][t-2],o=8.28/a,s=t===5?T:t===2?$i:C,l=[0xce4178,0xfd933d,0xffcf72,6610383][t-2];n.box(k,0,5.53,-4.94,8.45,2.86,.11);for(let e of[4.4,6.8])n.box(s,0,e,-.06,8.62,.4,.37);r.box(g,0,7,.18,X,.119,.68),r.box(c,0,6.95,.544,X,.034,.054);for(let c=0;c<a;c++){let u=(c+.5-a/2)*o,d=t===2?1.34:t===5&&c%2?1.66:2;e.panel(u,5.58,-.03,o,d,s,.102);for(let e of[-1,1])n.box(s,u,5.58+e*(d+2.26)*.25,-.06,o,(2.26-d)*.5,.22);n.box(k,u-o/2,5.58,-1.45,.091,2.28,2.95);let f=(c+t)%5>0;i.box(f?l:2046275,u,5.53,-2.94,o-.02,2.3,.023);for(let e of[4.83,5.68,6.24])n.box(k,u,e,-2.78,o,.058,.17);f&&(i.box(A,u,6.25,-1.38,o*.41,.06,.19),r.box(g,u,6.33,-1.38,o*.43,.12,.217));for(let e of[-1,0,1]){n.box(s,u+e*o*.245,5.58,.061,.043,d,.06);let r=(c+2*t+e*5)%7*.12;n.box(k,u+e*o*.24,5.57+(d-r)/2,-.326,o*.22,r+.06,.029)}let p=t===3?3:1;for(let e=0;e<p;e++)r.box(g,u,5.72+e*.31,.113,o,.054,.059);if(e.window(u,5.58,.152,o-.18,d),t===2)for(let e=0;e<4;e++)i.box((c+e)%3?ea:_,u,4.63+e*.045,.174,o-.15-e*.136,.022,.048);if(t===4)for(let e of[-1,1])n.box(k,u+e*.826,5.55,.178,.14,2.89,.16,e*.74)}}function qi(e){let{wood:t,metal:n,light:r}=e;for(let i of[-1,1]){t.box($i,2.55*i,.36,.009,3.16,.66,.26),e.panel(2.55*i,1.87,.05,3.16,2.54,$i,.111),e.window(2.55*i,1.87,.005,3,2.33),e.door(.47*i,-.49,.91,2.67,Qi,-i),n.box(g,.946*i,1.5,-.19,.113,3.03,.71);let a=2.51*i;e.pendant(a,2.84,-1.35,.23,g,_,3.9);for(let e of[-1,0,1]){let s=a+e*.89,l=[1563883,ea,0xffb329][1+i*e];t.box(g,s,1.12,-1.29,.779,2.12,.77),n.box(S,s,1.58,-.84,.74,.81,.26,0,-.18),r.box(l,s,2.104,-.854,.709,.199,.21),r.box(1452865,s,1.57,-.704,.61,.578,.042,0,-.18);for(let e=0;e<7;e++){let t=e%3*.118;r.box(e%2?A:l,s-.239+e*.08,1.443+t,-.631-t*.178,.059,.052,.04)}n.box(S,s,1.157,-.624,.774,.119,.584),n.box(c,s-.172,1.263,-.565,.035,.136,.035),r.shape(o,Qi,s-.172,1.352,-.565,.059,.063,.059);for(let e=0;e<3;e++)r.shape(p,e?l:A,s+.032+.083*e,1.238,-.536,.033,.05,.033);r.box(l,s,1.06,-.336,.74,.032,.031)}for(let e=0;e<6;e++)r.box(e%3?ea:_,i*4.01,1.054+e*.28,.181,.09,.154,.061)}for(let e=0;e<24;e++)r.box(e%3?ea:A,3.9-e*.34,2.951,.28,.18,.077,.092)}function Ji(e){let{metal:t,wood:n,light:r}=e;e.ceramic.box(0xd09f70,0,1.73,-4.98,8.45,3.67,.182),e.door(-2.6,-.14,1.02,2.66,Qi);for(let e of[-3.686,3.723,-1.849])n.box(Qi,e,1.58,0,.54,3.17,.26);let i=.847;n.box(Qi,i,.57,.063,4.88,1.12,.29);for(let e=0;e<24;e++)n.box(e%4?Qi:0xac3922,-1.4729999999999999+e*.202,.56,.231,.178,.915,.079);t.box(ae,i,1.121,-.13,5.08,.117,1.15),t.box(c,i,1.082,.447,5.1,.081,.064),n.box(Qi,i,2.872,.618,5.12,.132,1.46,0,.198);for(let e=0;e<10;e++)n.box(0xe2b67a,-1.448+e*.51,2.95,.618,.213,.025,1.45,0,.198);for(let e of[-1,1])t.box(g,i+e*2.421,2.29,.562,.056,1.59,.058,0,.78);t.box(g,0,2.92,-4.35,6.94,.589,1.103);for(let e=0;e<20;e++)t.box(ae,-3.22+.335*e,2.9,-3.782,.163,.453,.053,.24);for(let i of[-.754,.836,2.397]){e.pendant(i,2.263,-.314,.31,c,m,3.81),t.box(ae,i,.651,-4.227,1.53,1.22,1.25),t.shape(p,c,i,1.46,-4.289,.424,.406,.424),t.shape(p,ae,i,1.676,-4.289,.46,.044,.46),r.box(A,i,2.485,-4.161,1.23,.101,.17),t.box(ae,i,1.216,-.323,1.15,.068,.662);for(let e of[-1,0,1]){let t=i+e*.335;n.shape(ee,A,t,1.327,-.29,.19,.17,.233);for(let e=0;e<3;e++)n.shape(o,e%2?0xd68230:0xfdb142,t-.084+e*.09,1.44,-.28,.049,.161,.042,e*.13-.25)}}for(let e of[1.24,1.78])t.box(c,.85,e,.139,4.81,.038,.035);e.window(.85,1.505,.129,4.809,.53);for(let e of[-1.55,1.63,3.25])t.box(c,e,1.49,.132,.033,.58,.036)}function Yi(e){let{wood:t,metal:n,light:r}=e;for(let i of[-1,1]){t.box(k,i*3.35,1.5,-.04,1.74,3.16,.24);for(let e=0;e<9;e++)t.box(e%2?C:k,i*(2.62+e*.18),1.51,.126,.161,3.01,.062);t.box(v,3.34*i,1.502,.191,.131,3.19,.092,.471*i);for(let e of[.26,2.83])n.box(c,3.36*i,e,.244,1.63,.13,.064);n.shape(E,f,3.42*i,2.39,.25,.278,.278,.278);for(let r=0;r<4;r++){let a=-.14-r*1.35;t.box(k,i*2.45,1.51,a,.28,3.05,.29),t.box(C,i*2.02,2.54,a,.122,1.35,.24,i*-.82),n.box(f,i*2.45,.28,a,.31,.48,.31),i>0&&(t.box(C,0,2.991,a,5.47,.287,.38),e.pendant(0,2.424,a-.38,.243,c,A,2.99))}t.box(k,1.21*i,1.43,-4.78,2.37,2.83,.13),r.box(0xffb951,1.21*i,1.643,-4.705,2.22,2.24,.046);for(let e=0;e<6;e++)t.box(g,i*(.12+.427*e),1.53,-4.657,.064,2.86,.056);for(let e of[.64,1.18,1.77,2.37])t.box(k,i*1.21,e,-4.615,2.39,.072,.049)}for(let e=0;e<21;e++)n.box(g,-2.25+e*.225,1.38,-.18,.036,2.72,.036);for(let e of[.32,.41,1.2,1.68,2.5,2.6])n.box(f,0,e,-.15,4.75,.051,.081);t.box(k,0,.165,-.13,4.68,.33,.36)}function Xi(e){let{metal:t,wood:n,light:r}=e;e.door(-2.49,-.24,1.307,2.73,T);for(let e of[-3.67,-1.73,3.88])n.box(T,e,1.56,.012,.52,3.1,.19);n.box(k,1,.51,-.025,5.16,.937,.23),n.box(v,1,.999,.123,5.11,.108,.476),t.box(f,1,1.037,.37,5.11,.036,.041);for(let r=0;r<3;r++){let i=-.623+r*1.653;e.window(i,1.9,.022,1.61,1.79),e.panel(i,1.96,.063,1.67,1.945,T,.096),e.pendant(i,2.361,-.73,.22,T,_,3.84),n.box(k,i,.559,-.965,1.62,1.029,1.15),t.box(f,i,1.1,-.903,1.62,.076,1.35)}t.box(c,.02,1.52,-.918,1.382,.736,.54),t.box(ae,.02,1.413,-.653,1.218,.361,.088);for(let e of[-.437,0,.437])t.shape(p,f,e,1.6,-.501,.094,.071,.094),t.box(S,e+.106,1.59,-.436,.245,.052,.061),n.shape(p,A,e,1.261,-.484,.086,.18,.086),t.shape(p,A,e,1.78,-.637,.084,.053,.084,0,ne),t.box(S,e,1.806,-.602,.012,.062,.012,-.5);for(let e of[2,2.67,3.24])t.shape(p,T,e,1.36,-.618,.162,.448,.162),t.shape(ee,C,e,1.78,-.618,.21,.52,.21,0,Math.PI),t.shape(p,f,e,2.04,-.618,.219,.04,.219),r.box(_,e,1.438,-.447,.112,.029,.042);for(let e of[1.06,1.57,2.08]){n.box(v,.57,e,-4.619,6.4,.077,.71),r.box(m,.57,e-.06,-4.28,6.21,.03,.057);for(let r=0;r<13;r++){let i=r*.47-2.3;n.box([T,C,A][r%3],i,e+.233,-4.558,.32,.387,.251),t.box(c,i,e+.288,-4.42,.134,.125,.047)}}}function Zi(e){let t=w(e,`Pier 57`);[qi,Ji,Yi,Xi].forEach((e,n)=>{let r=n+2;t.bay(-6.42,0,-12+(r+.5)*X,ne,[.65,.03,.19,.54][n],t=>{Gi(t,r),Ki(t,r),e(t)})}),t.finish()}var Qi,$i,ea,ta=e((()=>{Mr(),le(),ti(),Qi=9905444,$i=1322827,ea=0xef426b}));function na(e){e.specular.setHex(6378580);let t=tt();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.patina={value:t},e.vertexShader=`varying vec3 point;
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
      `)}}function ra(e,t,n=!1,r=!1){let i=new I,a=new I,o=Lr(!1),s=i.box.bind(i),c=a.box.bind(a),l=new M(1,1,1,8,1,!0),u=new ge(1,7,4),d=new M(.31,1,1,12),f=new M(1,1,1,12),p=new Ee(.311,.074,6,24).rotateY(Math.PI/2);function m(e,t,n,r=1){i.shape(d,Q,e,t+.14*r,n,.34*r,.24*r,.34*r),i.shape(f,sa,e,t+.022,n,.35*r,.039,.35*r),a.shape(f,la,e,t,n,.31*r,.041,.31*r),a.shape(u,ca,e,t-.036,n,.15*r,.139*r,.15*r),o.halo(e,t-.126,n,3.46*r,0xff923c,1.26)}s(Q,-11.89,3.56,14.5,.22,7.12,53),s(ia,-9.25,4.19,14.5,5.5,.18,53),s(ia,-9.25,7.03,14.5,5.5,.15,53);for(let e of[-1,1]){let t=-9.25+e*1.55;s(3295577,t,7.8,14.5,3.67,.17,53.74,-e*.435);for(let n=0;n<=24;n++)s($,t,7.92,-12.2+n*2.22,3.7,.056,.064,-e*.435);let n=e<0?-12:41;s(4469035,-9.25,3.55,n,5.5,7.1,.16);for(let t=0;t<6;t++){let r=-11.48+t*.89,i=1.3-Math.abs(r+9.25)*.457;s(aa,r,7.05+i*.5,n,.91,i,.18),s(Q,r,3.52,n+e*.09,.075,7,.12);for(let i of[2.2,5.85])c(t%3?0xffaf61:0xc46532,r,i,n+e*.099,.8,1.75,.044),s(Q,r,i+.2,n+e*.13,.84,.046,.071)}s(Q,-9.25,4.46,n+e*.1,5.38,1.01,.11),s(aa,-9.25,7.03,n+e*.13,5.7,.25,.26)}s(Q,-9.25,8.83,14.5,1.65,1.18,53),s($,-9.25,9.41,14.5,2.08,.16,53.62);for(let e=0;e<24;e++)c(e%4?0xd57b44:8736063,-8.417,8.86,-10.9+e*2.2,.04,.62,2.02);for(let e of Pt){i.shape(f,$,-10.97,8.45,e,.29,2.5,.29),i.shape(d,Q,-10.97,9.91,e,.48,.31,.48),s(Q,-7.69,8.18,e,1.19,1.24,1.99);for(let t=0;t<5;t++)s($,-7.07,8.28+.1*t,e,.065,.057,1.84)}for(let e=0;e<6;e++){let t=-12+(e+.5)*da;m(-5.32,3.19,t+3.96),e>=2&&o.shop(e,t),(e===2||e===4)&&o.blade(e,t+(e===2?3.44:-3.28))}for(let{x:e,z:t,cool:n}of jt){s(Q,e,.012,t,.45,.026,.89),s(ia,e,.026,t,.38,.01,.81),c(n?ua:la,e,.033,t,.053,.005,.76);for(let n=-5;n<=5;n++)s($,e,.041,t+n*.075,.39,.024,.032)}let h=new Ee(.186,.027,5,18).rotateX(Math.PI/2);function g(e,t){s(ia,e,.064,t,.49,.128,.56),s(aa,e,.128,t,.458,.042,.53);for(let n of[-.17,.17])for(let r of[-.21,.21])s($,e+n,.158,t+r,.05,.037,.053);i.shape(f,aa,e,.391,t,.177,.516,.177),i.shape(f,Q,e,.638,t,.236,.145,.236),i.shape(d,aa,e,.732,t,.224,.073,.224),i.shape(f,sa,e,.757,t,.102,.038,.102)}function _(e,t,n,a,o=!1){let l=(t-e)/a,u=t-e;function d(r,i,a,c){let l=(t+e)/2;s(c,o?n:l,r,o?l:n,o?a:u,i,o?u:a)}d(.121,.15,.129,Q),d(.187,.043,.147,$),d(.986,.061,.077,Q),d(1.026,.032,.082,sa);for(let t=0;t<=a;t++){let u=e+l*t,d=o?n:u,f=o?u:n;if(!o&&(f===-20.8&&Math.abs(d)>=6.5||f===37.13&&Math.abs(d)<4)||r&&!o&&(f===-18.1&&(t===0||t===a)||f===-12.48&&t===0)||((t%2==0||t===a)&&g(d,f),s(ia,d,.51,f,.083,1.021,.086),c(la,d,.902,f,.093,.045,.094)),t===a)break;let p=[0,.25,.5,.75,1].map(e=>new F(d+(o?0:l*e),.595-.545*e*(1-e),f+(o?l*e:0)));i.shape(new Oe(new ze(p),8,.031,5),0xa38359,0,0,0)}}if(_(-20.8,43.4,6.84,18,!0),r){_(-20.8,-18.1,-6.52,1,!0),_(-18.24,-6.52,-18.1,5),_(-18.1,-12.48,-18.24,2,!0),_(-18.24,-11.85,-12.48,3),s(Q,-15.25,-.31,-15.3,6.5,.61,6.2);for(let e of[-17.75,-13.15])for(let t of[-17.5,-13.05]){i.shape(f,oa,e,-2.68,t,.27,4.38,.27);for(let n of[-.9,-2.33])i.shape(f,aa,e,n,t,.29,.15,.29)}for(let e of[-17.9,-12.7])c(la,-15.25,-.25,e,6.58,.064,.07),c(la,-15.33,.013,e,5.45,.022,.052)}else _(-20.8,-12.14,-6.52,3,!0);_(-6.52,-2.15,-20.8,2),_(2.15,6.84,-20.8,2),_(-6.45,-3.5,37.13,1),_(3.5,6.84,37.13,1);for(let e of[-1,1])_(37.13,43.72,e*3.5,2,!0);for(let e of[-14,0,14.35,28.6]){for(let t=0;t<4;t++)i.shape(h,0xa78860,6.655,.04+t*.049,e+.87+t*.02);s(aa,6.84,1.127,e,.13,.284,.141),a.shape(f,ca,6.84,1.326,e,.086,.219,.086),i.shape(d,Q,6.84,1.473,e,.147,.095,.147),o.halo(6.71,1.331,e,1.61,0xffb14a,.94),i.shape(p,0xda4525,6.639,.61,e-1.52);for(let t=0;t<4;t++){let n=t*Math.PI*.5;s(0xfcebc9,6.639,.61+.31*Math.cos(n),e-1.52+.31*Math.sin(n),.158,.154,.068,0,n)}s($,6.714,.949,e-1.52,.297,.09,.076)}for(let e of[-1,1]){let t=.15+e*4.48;s(Q,t,2.39,37.05,.36,4.78,.42),s(aa,t,.52,37.05,.55,1.04,.56);for(let e of[.22,1.04,3.44,4.82])s(sa,t,e,37.05,.59,.071,.56);s($,t-e*.84,3.05,37.05,2.12,.18,.14,e*.62),s(Q,t,3.57,36.64,.1,.13,.94),s(sa,t,3.4,36.24,.061,.38,.062),m(t,3.03,36.24)}s(ia,.15,4.11,37.01,8.81,1.23,.49),s($,.15,4.79,37.01,9.65,.13,.86);for(let e=0;e<31;e++)c(ca,-4.05+e*.28,3.553,36.74,.092,.095,.068);na(i.mesh(e).material),a.mesh(e,!0);let v=o.finish(e),y=Ui(e,t);Zi(e);function b(e){v(e),y&&(y.lettering.visible=e)}let x=new I;x.shape(u,8410179,0,1.57,0,.134,.179,.134),x.shape(f,Q,0,1.706,0,.147,.103,.147),x.shape(u,2700612,0,1.147,0,.213,.38,.247);for(let e of[-1,1])x.shape(l,ia,0,.48,e*.11,.089,.93,.089),x.shape(u,5848626,.171,1.26,e*.223,.242,.087,.074,-.43);let ee=x.mesh(e);e.remove(ee);let S=new we(ee.geometry,ee.material,2),te=new Ae;e.add(S);function C(e,t){y&&y.update(e,y.distant(t));for(let t=1;t<3;t++){let n=e*(.44+.08*t)+t*2.41,r=1.81*Math.sin(n);te.position.set(-9.785,.017*Math.sin(r*9),-12+(.5+t*2)*da+r),te.rotation.y=-1.02*Math.cos(n),te.updateMatrix(),S.setMatrixAt(t-1,te.matrix)}S.instanceMatrix.needsUpdate=!0}return C(0,new F),{update:C,showSigns:b}}var ia,Q,$,aa,oa,sa,ca,la,ua,da,fa=e((()=>{P(),Xe(),et(),Vr(),Wi(),ta(),Ot(),ia=1384748,Q=2832707,$=6453127,aa=9851182,oa=0xa26239,sa=0xd29654,ca=0xffe5a2,la=0xff9e3a,ua=6355711,da=53/6}));function pa(e){let t=e.createBuffer(2,_a*5,_a);for(let e=0;e<2;e++){let n=t.getChannelData(e),r=0;for(let e=0;e<n.length;e++){let t=va();r+=.045*(t-r),n[e]=.19*t+1.4*r}for(let e=0;e<520;e++){let e=Math.floor(Math.random()*n.length),t=.51*Math.random()**4;for(let r=0;r<410;r++)n[(e+r)%n.length]+=va()*t*(1-r/410)**3}}return t}function ma(e){let t=e.createBuffer(1,_a*13,_a),n=t.getChannelData(0),r=0,i=0;for(let e=0;e<n.length;e++){let t=va();r+=.036*(t-r),i+=.26*(t-i),n[e]=.68*r+.09*i}for(let e of[.2,2.5,5.6,7.1,10.5]){let t=.65+Math.random()*.55,a=_a*(1.7+Math.random()*1.6),o=Math.round(e*_a);for(let e=0;e<a;e++){let s=e/a,c=Math.min(1,s*7)*(1-s)**2*t,l=va();r+=.05*(l-r),i+=.39*(l-i),n[(o+e)%n.length]+=c*(r*1.7+i*.48)}}return t}function ha(e,t=e.destination){let n=e.createGain();n.gain.value=0,n.connect(t);let r=[];function i(t,n,i,a){let o=e.createGain();o.gain.value=0;let s=e.createBufferSource();return s.buffer=t,s.loop=!0,s.playbackRate.value=n,s.connect(o).connect(a),s.start(0,i),r.push(s),o.gain}function a(){let t=e.createStereoPanner();return t.connect(n),t}let o=ma(e),s=[-12,7].map((e,t)=>{let n=a();return{x:e,pan:n.pan,volume:i(o,t?1.07:.93,t*5.3,n)}}),c=e.createBiquadFilter();c.type=`lowpass`,c.connect(n);let l=i(pa(e),1,0,c),u=e.createBiquadFilter();u.type=`bandpass`,u.frequency.value=410,u.Q.value=.72,u.connect(n);let d=i(o,1.38,1.8,u),f=e.createOscillator();f.type=`triangle`,f.frequency.value=87;let p=e.createGain();p.gain.value=0,f.connect(p).connect(n),f.start();let m=new AbortController,h=[[-6.2,5.8,25],[1.67,3.1,-20.73]].map(([t,n,r])=>{let i=e.createGain();i.gain.value=0;let o=e.createBiquadFilter();o.type=`lowpass`;let s=a();return i.connect(o).connect(s),{x:t,y:n,z:r,gain:i,tone:o,pan:s}}),g=-1/0,_=mt(e,h.map(e=>e.gain),m.signal,()=>g),v=a(),y=e.createGain();y.connect(v);let b=new Set;function x(t,n,r,i,a,o=!1){let s=e.createOscillator(),c=e.createGain();return s.connect(c).connect(t),s.frequency.value=n,c.gain.setValueAtTime(0,r),o?c.gain.linearRampToValueAtTime(i,r+.007):(s.type=`triangle`,s.frequency.setValueAtTime(n*.974,r),s.frequency.linearRampToValueAtTime(n,r+.19),c.gain.linearRampToValueAtTime(i,r+.27),c.gain.linearRampToValueAtTime(i*.85,r+a*.62)),c.gain.exponentialRampToValueAtTime(1e-5,r+a),b.add(s),s.onended=()=>b.delete(s),s.start(r),s.stop(r+a),s}function ee(t){t>_.next-4&&t<_.next+7&&(t=_.next+7),g=t,x(y,110,t,.062,2.9);let n=x(y,164.6,t+.076,.042,3.1);n.onended=()=>{b.delete(n)&&ee(e.currentTime+49+Math.random()*17)}}function S(){for(let e of b)e.stop();b.clear(),g=-1/0}let te,C=NaN,w=NaN,ne=NaN,T=NaN;function E(){S(),_.reset(),ee(e.currentTime+11),te=void 0}function re(t,r,i){let{x:a,y:o,z:u}=t.position,m=t.rotation.y,g=e.currentTime,_=(e,t)=>(e*Math.cos(m)-t*Math.sin(m))/Math.max(1,Math.hypot(e,t)),b=(i===void 0?55:It(i))-a,ee=-100-u;if(v.pan.setTargetAtTime(.64*_(b,ee),g,.1),y.gain.setTargetAtTime((r?.74:1)/(1+(Math.hypot(b,ee)/230)**2),g,.22),te===r&&a===C&&o===w&&u===ne&&m===T)return;C=a,w=o,ne=u,T=m,te===!1&&r&&(x(n,698,g,.054,1.28,!0),x(n,1412,g,.023,.73,!0),x(n,1894,g,.01,.42,!0)),te=r;let S=Math.max(0,Math.min(1,(o-1.62)/49));for(let e of s){let t=Math.hypot(e.x-a,Math.min(0,u+21),o+2.2);e.pan.setTargetAtTime(.77*_(e.x-a,Math.max(0,-21-u)),g,.085),e.volume.setTargetAtTime((r?.36:.82)/(1+t/12),g,.25)}for(let e of h){let t=e.x-a,n=e.z-u,i=Math.hypot(t,e.y-o,n),s=1/(1+(i/53)**2),c=(t*Math.cos(m)-n*Math.sin(m))/Math.max(1,i);e.pan.pan.setTargetAtTime(.77*c,g,.085),e.gain.gain.setTargetAtTime((r?.31:.38)*s,g,.17),e.tone.frequency.setTargetAtTime((r?4300:8e3)*(.58+.42*s),g,.17)}c.frequency.setTargetAtTime(r?1650:7300,g,.2),l.setTargetAtTime(r?.17:.29,g,.18),d.setTargetAtTime(r?.32+.57*S:0,g,.54),p.gain.setTargetAtTime(r?.021:0,g,.36),f.frequency.setTargetAtTime(87+15*S,g,.45)}E(),n.gain.setTargetAtTime(.83,e.currentTime,.055);function ie(){if(!m.signal.aborted){n.disconnect(),m.abort(),_.reset(),S(),f.stop();for(let e of r)e.stop()}}return{update:re,reset:E,dispose:ie}}function ga(){return ht(ha)}var _a,va,ya=e((()=>{pt(),Tt(),dt(),_a=24e3,va=()=>Math.random()-.5}));async function ba(e,n,r,i=!1){let o=ut(r);o.fog=new be(1266026,.0034);let s=new Ce(9820671,1.3);s.position.set(-4,10,6);let c=new pe(Ht,105,31);c.position.set(0,7,-21),o.add(s,c,new _e(0xaadfff,7688824,1.7)),r.throwIfAborted();async function l(){await new Promise(requestAnimationFrame),r.throwIfAborted()}let u=At(o);await l();let d=wt(o);await l();let f=-1,p=new De().load(Mt,()=>{f>=0&&!r.aborted&&n()}),m=i?[]:void 0,h=Et(o,p,m);m&&await te(m,l),await l();let g=ra(o,e,!1,!0).update;i&&await l();let _=Ft(o,e,r,!0);await l();let v=dn(o),y=pr(o),b=document.querySelector(`h1`);await l();let x=qt(o),ee=on(o);i&&await l();let S=ct(o,new F,[{x:-4.72,z:22,yaw:-1.4,height:1.02,coat:2572390,accent:0xf35944,gear:`umbrella`},{x:-4.43,z:20.21,yaw:-.94,height:.94,coat:0x9f4331,accent:0xffac45,gear:`pack`},{x:4.87,z:18.21,yaw:1.8,height:1.03,coat:4613498,accent:1154720,gear:`umbrella`},{x:5.07,z:16.42,yaw:1.81,height:.96,coat:0xd78737,accent:0xc24a32,gear:`phone`},{x:-2.64,z:7.25,yaw:-1.97,height:1.05,coat:3760222,accent:0xf09131,gear:`umbrella`,walk:[0,9.54,7.2]},{x:-4.76,z:9.04,yaw:-1.5,height:.98,coat:7881306,accent:0xace2e4,gear:`cap`},{x:3.67,z:-10,yaw:1.39,height:1,coat:8923462,accent:2666184,gear:`pack`,walk:[0,13,2]},{x:-4.32,z:-6.5,yaw:-2,height:1.01,coat:3302243,accent:0xd23569,gear:`umbrella`},{x:-4.62,z:-8.29,yaw:-.73,height:.93,coat:6769987,accent:0xe0a458,gear:`cap`},{x:-3.99,z:-17,yaw:2.85,height:1.01,coat:2311259,accent:0xc14b28,gear:`phone`},{x:4.96,z:-17.73,yaw:2.8,height:1,coat:9911606,accent:0xfc9d3b,gear:`umbrella`}]),C=new URLSearchParams(location.search).get(`omit`)!==`reflection`,w=Wt(()=>t(`wheel`));zt(o,`pier`);let ne=ga(),T=matchMedia(`(prefers-reduced-motion: reduce)`);T.addEventListener(`change`,n,{signal:r});let E=document.querySelector(`#board`),re=document.querySelector(`#leave`),ie=document.querySelector(`.place p`),ae=E.querySelector(`span`),oe=new F,se,D=0,ce=0,le=0,O=!1,k=a(r),ue=()=>document.body.classList.contains(`clean`);function A(){se&&!E.hidden&&!ue()&&w.board(se.position,T.matches)&&(ce=se.rotation.x,le=se.rotation.y,se.rotation.set(T.matches?-.33:-.18,T.matches?-.43:0,0,`YXZ`),E.hidden=!0,n())}function de(){se&&w.aboard&&(w.leave(se.position),re.hidden=!0,n())}vt(E,A,r),vt(re,de,r),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.ctrlKey||e.metaKey||(e.code===`KeyE`&&!ue()&&(w.aboard?de():A()),e.code===`Escape`&&de())},{signal:r});function fe(){k.clear(),w.reset(),D=0,O=!1,E.hidden=re.hidden=!0,ne.reset()}function me(e,t){k.update(t,T.matches),se=e,T.matches||(D+=t),w.aboard||(e.position.y=1.62+tn(e.position.z));let n=w.advance(e.position,t,T.matches);O&&!w.aboard&&e.rotation.set(ce,le,0,`YXZ`),O=w.aboard,e.updateMatrixWorld(),oe.set(0,1.56,-22).project(e);let r=w.ready(e.position)&&Math.abs(oe.x)<.96&&Math.abs(oe.y)<.96&&oe.z>-1&&oe.z<1;E.hidden===r&&(E.hidden=!r),re.hidden===O&&(re.hidden=!O);let i=T.matches?`View from the top`:`Ride the Great Wheel`;ae.textContent!==i&&(ae.textContent=i),document.body.classList.toggle(`counter`,r||O);let a=!O&&e.position.z>44,o=a?`Pike Hillclimb`:`Pier 57`;b.textContent!==o&&(b.textContent=o);let s=a?e.position.z>70?`WESTERN AVENUE`:`ALASKAN WAY`:e.position.z<0?`GREAT WHEEL`:`ELLIOTT BAY`;return ie.textContent!==s&&(ie.textContent=s),he(e,n,!1),ee(e,D,T.matches),ne.update(e,O,D),!T.matches||w.moving}function he(e,t,n){u(t,D),d(D),_.update(D),g(D,e.position),v(D),x(D),y(D),S(D,0,e),h(D,O||n,T.matches,n)}let ge=new F(0,0,-10);return{scene:o,sound:ne,sendOff:k.sendOff,overCity(e,t){D+=t,he(e,w.advance(ge,t,T.matches),!0)},update:me,reset:fe,constrain(e,t,n){!w.aboard&&!nn(e,t,n)&&w.constrain(e,t,n)},reflect(e,t,n){_(e,t,D,n||f!==p.version,C),f=p.version}}}e((()=>{n(),en(),sn(),bn(),an(),xr(),_t(),P(),yt(),fa(),Nt(),Bt(),st(),Rt(),Ut(),Dt(),le(),Lt(),kt(),Vt(),ya()}))();export{ba as pier};