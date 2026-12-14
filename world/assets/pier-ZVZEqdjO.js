import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$ as t,A as n,At as r,Bt as i,D as a,Dt as o,E as s,F as c,Ft as l,Gt as u,N as d,Ot as f,P as p,Pt as m,Ut as h,Vt as g,Wt as _,_ as v,_t as y,b,c as x,f as S,gt as C,h as w,k as T,kt as E,l as D,mt as O,nt as k,o as ee,pt as te,qt as A,r as j,rt as M,s as ne,tt as N,u as re,v as P,vt as F,yt as ie,zt as ae}from"./three-pk1V99Yq.js";import{a as oe,c as se,d as ce,i as le,l as ue,n as de,r as fe,u as pe}from"./holograms-tOIdOjUx.js";import{A as me,I,L as he,M as ge,O as _e,P as L,R as ve,j as ye,k as be,n as xe,t as Se}from"./shoppers-CuYdUAg6.js";import{a as Ce,i as we,o as Te,r as Ee}from"./index-Bm_hZDCa.js";import{n as De,t as Oe}from"./ParametricGeometry-PDAYRhaA.js";import{t as ke}from"./journey-DnkqVhUA.js";function Ae(e){let t=we();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.clay={value:t},e.vertexShader=`varying vec3 gate; varying float vertical;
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
    #include <opaque_fragment>`)}}function je(e){let t=document.createElement(`canvas`);t.width=1536,t.height=1024;let n=t.getContext(`2d`);n.fillStyle=`#0d1c26`,n.fillRect(0,0,1536,1024),n.textAlign=`center`,n.textBaseline=`middle`;let r=`#fff0c4`,i=`#50ffdd`,a=`#ff5a40`;function o(e,t,i,a,o,s=r){n.font=`900 `+a+`px Arial,sans-serif`,n.fillStyle=s,n.fillText(e,t,i,o)}function c(e,t,r,i){n.beginPath(),n.fillStyle=i,n.arc(e,t,r,0,Math.PI*2),n.fill()}n.save(),n.shadowColor=a,n.shadowBlur=24;for(let e=0;e<2;e++)o(`P O S T     A L L E Y`,768,103,156,1238);for(let e of[73,1463])c(e,96,40,a),c(e,96,32,`#21111e`),o(`↑`,e,93,66,66);n.restore(),n.fillStyle=`#faaf55`,n.fillRect(0,192,512,832),c(256,584,207,`#bd3826`);for(let e=0;e<17;e++)n.fillStyle=`#faaf55`,n.fillRect(34,602+e*13,444,1+e*.44);n.save(),n.translate(228,564),n.rotate(-.39),n.fillStyle=`#142637`,n.fill(new Path2D(`M-179 12 Q-152 -69 -28 -63 L24 -106 L43 -95 L45 -54 Q137 -29 159 -12 L242 -50 Q205 -2 235 49 L159 17 Q91 57 61 48 L15 80 L15 48 Q-96 72 -179 12`)),c(-129,-18,8,r);for(let e=-89;e<=107;e+=14)c(e,-37+Math.abs(e)*.187,3.6,`#76b3a0`);n.restore(),o(`WILD`,256,294,132,431,`#142637`),o(`KING SALMON`,256,846,72,456,`#142637`),o(`P I K E    P L A C E    F I S H`,256,941,30,430,`#822f21`),n.strokeStyle=`#b78455`,n.lineWidth=6,n.strokeRect(531,211,474,794),o(`H I L L C L I M B`,768,283,42,436),n.lineWidth=10,n.strokeStyle=i,n.beginPath(),n.moveTo(608,407),n.lineTo(608,648),n.lineTo(661,701),n.lineTo(661,864),n.stroke();for(let[e,t]of[`MARKET`,`POST ALLEY`,`LOOKOUT`,`PIER 57`].entries()){let n=408+e*152;c(e>1?661:608,n,23,e===1?a:i),c(e>1?661:608,n,12,`#122639`),o(t,835,n,42,252,e===1?`#ff916e`:r)}o(`P I K E   P L A C E`,1280,263,46,470,i),o(`MARKET`,1280,383,105,478),o(`←`,1280,538,203,456,r),n.fillStyle=`#8b2e1a`,n.fillRect(1024,663,512,361),o(`P O S T`,1280,738,92,463),o(`ALLEY`,1280,884,136,463),o(`M A R K E T   L E V E L`,1280,980,29,451);let l=new re(t);l.colorSpace=f,l.anisotropy=4;let u=[],d=[],p=[];function m(e,t,n,r,i,a,o,s,c){let l=u.length/3;for(let l of[-.5,.5])for(let f of[-.5,.5])u.push(e+f*r,t+l*i,n),d.push((a+s/2+f*(s-5))/1536,1-(o+c/2-l*(c-5))/1024);p.push(l,l+1,l+3,l,l+3,l+2)}m(0,3.267,3.591,5.91,.65,0,0,1536,192),m(-3.139,1.517,.101,1.092,1.764,0,192,512,832),m(3.139,1.517,.101,1.092,1.764,512,192,512,832),m(.687,1.262,-7.285,1.71,1.521,1024,192,512,466),m(-.602,2.647,-4.89,1.29,.89,1024,663,512,361);let h=new D;h.setAttribute(`position`,new s(u,3)),h.setAttribute(`uv`,new s(d,2)),h.setIndex(p),e.add(new k(h,new M({map:l})))}function Me(e){let t=new T;t.name=`Post Alley passage`,t.position.set(0,8,103),t.rotation.y=Math.PI,e.add(t);let n=new E;ue(n);let r=n.getObjectByName(`Public Market Center`);r.position.set(0,9.47,.14),r.rotation.y=0,t.add(r);let i=new L,a=new L,o=new L,s=new he,c=i.box.bind(i,7616300),l=a.box.bind(a),u=o.box.bind(o),d=new P(.27,1,1,12),f=new P(1,1,1,10);function p(e,t,n,r){l(R,e,(r+t)/2,n,.027,r-t,.027),a.shape(d,R,e,t+.098,n,.209,.158,.209),a.shape(f,Pe,e,t+.012,n,.215,.034,.215),o.shape(f,Le,e,t-.024,n,.152,.048,.152),o.shape(f,Ie,e,t-.086,n,.072,.117,.072),s.add(e,t-.126,n,0xf47a27,.788)}function m(e,t,n,r){l(R,e,t,.051,n,1.71,.102);let i=r?[0xffcd74,0x9d5033,0xba6227,7946295]:[2244954,1453113,1323070,1590358];for(let r=0;r<6;r++){let a=e+n*(r-2.5)/6;for(let o=0;o<3;o++){let s=i[(r*r+o+Math.floor(e*e))%4];u(s,a,t+(o-1)*.51,.112,n/6-.023,.485,.024)}r%2==0&&l(Ne,a+n/12,t,.126,.046,1.62,.07)}for(let r of[-1,1])l(Fe,e,t+r*.865,.113,n+.23,.091,.209)}function h(e){e>0?c(e*6.425,3.271,-4.6,9.15,6.542,9.2):(c(-6.425,3.271,-2.82,9.15,6.542,5.64),c(-6.425,5.082,-7.42,9.15,2.92,3.56),c(-6.425,1.811,-8.285,9.15,3.622,1.83));for(let t=0;t<3;t++)m(e*(4.93+t*2.37),5.21,2.126,t===+(e<0));m(e*1.669,5.21,2.93,!0);for(let t of[6.16,9.36])m(e*t,1.952,2.71,t<8);for(let t of[4.45,7.36,10.78]){l(R,e*t,3.25,.079,.127,6.5,.152);for(let n of[.38,2.79,4.04,6.31])l(Pe,e*t,n,.098,.161,.085,.195)}for(let t of[2.287,4.036]){a.shape(f,Fe,e*t,1.997,.094,.068,3.994,.068);for(let n of[.22,1.95,2.76,3.92])a.shape(f,Pe,e*t,n,.094,.084,.061,.084)}let t=4.036*e;a.shape(f,R,t,1.137,.168,.056,.097,.056,0,Math.PI/2),a.shape(new ae(.112,.016,6,18),0xb42e25,t,1.137,.222);for(let e=0;e<3;e++)l(0xa62e19,t,1.137,.222,.224,.014,.017,e*Math.PI/3);l(R,e*3.139,1.517,.047,1.217,1.913,.094);for(let t of[-1,1])l(Pe,e*3.139+.578*t,1.517,.115,.038,1.85,.069);l(Ne,e*3.139,2.505,.113,1.28,.087,.224),u(Ie,e*3.139,2.458,.166,1.136,.025,.093),s.add(e*3.139,2.42,.169,0xb46024,.408,1.81),l(R,e*1.961,1.799,.074,.219,3.598,.148),u(Re,e*1.91,1.504,.154,.033,2.694,.019)}h(-1),h(1),l(Ne,0,-4.32,-4.59,22,8.602,9.19),c(0,5.082,-4.6,3.7,2.92,9.2),c(0,1.811,-8.285,3.7,3.622,1.83),l(R,0,6.579,-4.526,22.47,.198,9.64),l(Fe,0,6.706,-4.552,22.55,.093,9.771),l(R,0,4.157,.122,21.98,.109,.322),l(Pe,0,4.238,.099,22.1,.052,.257),c(0,-.032,-3.7,3.71,.064,7.4);for(let e=0;e<13;e++)l(R,0,.003,-.181-e*.027,3.46,.006,.013);for(let e of[-1,1]){let t=e<0?5.64:7.198;for(let n of[.141,1.065,3.087])l(Fe,1.793*e,n,-t/2,.092,.093,t);for(let t=0;t<(e<0?4:5);t++){let n=-.74-1.413*t;l(Ne,1.794*e,1.808,n,.112,3.616,.192),u(Ie,1.729*e,.247,n,.028,.212,.109),s.add(1.703*e,.246,n,0xd45a0b,.47),l(R,.922*e,3.478,n,1.854,.228,.198)}}for(let e of[-1.286,-3.536,-6.471])p(0,2.964,e,3.63);l(R,-.602,2.647,-4.96,1.358,.959,.135);for(let e of[-1,1])l(Pe,-.602+e*.465,3.31,-4.96,.03,.443,.03);l(Ne,.687,1.262,-7.336,1.838,1.653,.095),l(R,0,3.649,1.737,7.19,.133,3.733,0,.141);for(let e=-6;e<=6;e++)l(Fe,e*.578,3.718,1.737,.057,.09,3.721,0,.141);for(let e of[-1,1])l(Ne,e*3.558,3.624,1.743,.098,.233,3.669,0,.141),l(R,e*3.47,4.56,1.76,.051,.051,4.126,0,.526),l(Pe,e*3.47,5.574,.118,.224,.227,.187),p(e*2.54,2.951,2.215,3.621);l(R,0,3.268,3.465,7.241,.784,.244);for(let e of[2.898,3.651])l(Pe,0,e,3.501,7.277,.062,.244),u(Ie,0,e,3.63,7.158,.019,.019);let g=new L;for(let e of[-1,1])for(let t of[-1,1])g.box(Re,e*3.273+t*.117,3.271,3.607,.054,.354,.028,t*.741);let _=g.mesh(t,!0);return _.name=`Market passage indicators`,Ae(i.mesh(t).material),a.mesh(t),o.mesh(t,!0),s.attach(t),je(t),e=>{_.material.color.setScalar(.69+.28*Math.cos(e*2.37))}}var R,Ne,Pe,Fe,Ie,Le,Re,ze=e((()=>{j(),se(),I(),ve(),Ee(),R=2175037,Ne=3232355,Pe=0xbb7946,Fe=8933431,Ie=0xffa74a,Le=0xffecc5,Re=5832679}));function Be(e){return 4*(t.clamp((e-53)/18,0,1)+t.clamp((e-78)/18,0,1))}function Ve(e,n,r){if(e.z<=35.85&&r<=35.85)return!1;let i=e=>e<=35.85?1/0:He.find(([,t])=>e<=t)[2];if(r=Math.min(r,102.3),Math.abs(e.x)>i(r)&&(r=e.z),r<=35.85)return e.z=r,e.x=t.clamp(n,-5.7,6.25),!0;let a=i(r);return e.x=t.clamp(n,-a,a),e.z=r,!0}var He,Ue=e((()=>{j(),He=[[35.85,44.8,2.94],[44.8,52.2,8],[52.2,71.55,3.45],[71.55,77.45,4.8],[77.45,96.55,3.45],[96.55,102.3,4.18]]}));function We(e){let t=new E,n=Se(t,new _,[{x:-5.91,z:72.47,yaw:2.74,height:1.02,coat:2705270,accent:0xf24453,gear:`umbrella`},{x:-5.64,z:73.92,yaw:2.21,height:.96,coat:9917502,accent:0xffaf3d,gear:`phone`},{x:5.83,z:72.77,yaw:-2.87,height:.98,coat:1472374,accent:7663308,gear:`umbrella`},{x:5.72,z:74.44,yaw:-2.54,height:1.05,coat:0xbb6c31,accent:0xd33f55,gear:`pack`}]),r=t.getObjectByName(`shoppers`);r.position.y=4;for(let e of r.children)e instanceof c&&(e.frustumCulled=!0,e.boundingSphere=new m(new _(0,1,73.5),7.4));e.add(r);let i=new c(new ne(.14,.064,.52),new M,36),a=new w,o=new N().makeRotationX(-Math.atan2(4,18));for(let e=0;e<36;e++){let t=70.5-Math.floor(e/2);i.setMatrixAt(e,o.setPosition(e%2?3.88:-3.88,Be(t)+1.1,t))}e.add(i);let s=-1,l=!1;return(e,t,r)=>{let o=e.position.z>=71&&e.position.z<=78;(t<s||!o)&&(s=-1),o&&!l&&(s=t),l=o,n(t,0,e);for(let e=0;e<36;e++){let n=s<0?0:(t-s)*7-Math.floor(e/2),o=r||s<0?.34:.22+.78*Math.exp(-n*n*.35);i.setColorAt(e,a.setHex(e%2?0xffbe47:6945535).multiplyScalar(o))}i.instanceColor.needsUpdate=!0}}var Ge=e((()=>{j(),xe(),Ue()})),Ke,qe=e((()=>{Ke=`uniform sampler2D grain;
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
  vec3 color=vec3(.72,.015,.192)*rim*smoothstep(.39,.88,-ray.z);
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
  float wet=field(p*1.7)+.38*(field(p*7.23)-.5);
  float grit=field(p*vec2(133.,177.));
  float coarse=field(p*vec2(24.,47.));
  float film=smoothstep(.28,.65,wet+.33*(coarse-.5));
  vec2 cell=p*3.5;
  float seed=field(floor(cell)+.5);
  float age=fract(seconds*1.54+seed*31.);
  float d=distance(fract(cell),.33+.33*fract(seed*vec2(15.,21.)));
  float rain=(1.-smoothstep(.009,.056,abs(d-age*.31)))*step(.58,seed)*(1.-age)*film;
  rain*=1.-smoothstep(3.,12.,distanceToEye);
  vec2 rough=vec2(coarse-.5,(grit-.5)+1.8*rain);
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
  float grout=stripe(min(seam.x,seam.y),.005);
  float sheen=.19+.79*film;
  float facing=pow(1.-clamp(dot(eye,normal),0.,1.),2.);
  vec3 color=mix(vec3(.023,.034,.047),vec3(.084,.097,.115),stone);
  color*=.47+.73*grit+.36*coarse;
  color*=1.-.71*grout-.21*film;
  color+=vec3(.036,.104,.149)*(.2+facing)*sheen;
  color+=glints(ray,edge,incline)*(.14+.61*facing)*sheen*(.34+1.35*grit);
  color+=vec3(.12,.22,.26)*rain;
  color+=vec3(.044,.209,.218)*exp(-3.*abs(edge+p.x))*sheen;
  color+=vec3(.34,.123,.021)*exp(-2.*abs(edge-p.x))*sheen;
  color+=vec3(.37,.093,.024)*exp(-.68*abs(103.-p.y))*film;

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
`}));function Je(){let e=[],t=[],n=[];function r(r,i,a,o,s,c,l,u,d){let f=e.length/3;for(let n of[0,1])for(let f of[0,1])e.push(r+a*f+u*n,s+c*f+l*n,i+o*f),t.push(d,n);n.push(f,f+1,f+3,f,f+3,f+2)}function i(r,i,a){let o=new D;o.setAttribute(`position`,new s(e,3)),o.setAttribute(`details`,new s(t,2)),o.setIndex(n);let c=new k(o,a);c.name=i,r.add(c)}return{strip:r,mesh:i}}function Ye(e){let t=Je(),n=Je(),i=new L,a=new L,o=new he,s=new g(we()),c=new g(0),l=i.box.bind(i),u=a.box.bind(a),d=new P(.72,1,1,8),f=new O,p=new P(1,1,1,8),m=511,h=()=>((m=Math.imul(1664525,m)+0x3c6ef35f)>>>0)/4294967296;function _(e,t,n){l(Ze,e,t+.265,n,.332,.53,1.81),l(z,e,t+.055,n,.34,.11,1.84),l(z,e,t+.535,n,.298,.03,1.77);for(let r of[-1,1])l(Xe,e+r*.163,t+.535,n,.025,.055,1.83),u(et,e+r*.168,t+.424,n,.011,.022,1.54);for(let r=0;r<9;r++)for(let a=0;a<7;a++){let o=.13+h()*.25,s=[7578178,3501131,4292450,6864519][(r+a)%4],c=(h()-.5)*.52;i.shape(f,s,e+.065*(h()-.5),t+.5+o*.85,n+.179*(r-4),.024,o,.043,c,(h()-.5)*1.42)}}function v(e,t,n,r){let s=r?2.96:1.46;i.shape(p,z,e,t+s*.5,n,.078,s,.078),i.shape(p,Ze,e,t+.13,n,.123,.26,.123);for(let r of[.26,s-.07,s-.38])i.shape(p,Xe,e,t+r,n,.094,.042,.094);let c=t+s+.156;a.shape(p,tt,e,c,n,.103,.372,.103);for(let t of[-1,1])l(z,e+t*.104,c,n,.017,.39,.024);i.shape(d,z,e,c+.21,n,.165,.067,.165),a.shape(p,Qe,e,c+.174,n,.145,.021,.145),o.add(e,c,n,0xd8712c,.934)}function y(e,t,r,o,s){let c=r!==0,d=Be(t),f=Be(t+o)-d,p=Math.abs(r+o),m=Math.hypot(p,f),h=-Math.atan2(f,p),g=Math.ceil(p/1.96);n.strip(e,t,r,o,d+.205,f,.801,0,Number(c));for(let n=0;n<=g;n++){let i=n/g,a=e+r*i,c=d+f*i,p=t+o*i;l(z,a,c+.536,p,.084,1.072,.084),l(Xe,a,c+.186,p,.114,.192,.114),l(Ze,a,c+.961,p,.094,.062,.094),u(s,a,c+.843,p,.089,.093,.089)}let _=e+r/2,v=d+f/2,y=t+o/2;function b(e,t,n,r,i){e.box(t,_,v+n,y,c?m:r,i,c?r:m,0,h)}b(i,z,.047,.202,.29),b(i,Xe,.191,.175,.038),b(a,s,.12,.209,.028),b(i,Ze,1.046,.093,.074),b(a,s,1.007,.096,.021)}function b(e){let n=Be(e),r=Be(e+18)-n;t.strip(-4,e,0,18,n,r,0,5.6,1);let a=.75;for(let n=0;n<24;n++){let r=e+a*n,i=Be(r+a*.5);t.strip(1.6,r,0,a,i,0,0,2.4,2),l(z,2.8,i-.194,r+a*.5,2.4,.364,a),l(Ze,2.8,i-.016,r-.004,2.4,.032,.008);for(let e of[1.93,3.56])u(et,e,i-.056,r-.004,.39,.029,.012)}l(z,2.8,n+r-.134,e+18+.012,2.4,.26,.024);for(let t of[-1,1]){let a=-Math.atan2(r,18),o=Math.hypot(18,r);y(t*3.88,e,0,18,t>0?et:$e),l(z,t*3.805,n+r/2-.354,e+9,.326,.469,o,0,a);for(let n=0;n<3;n++){let r=e+4+n*6,a=Be(r)-.35;i.shape(p,Xe,t*3.12,a*.5-.16,r,.28,a+.32,.28),l(z,t*3.12,a-.123,r,1.27,.41,.865)}}let o=-Math.atan2(r,18);l(z,0,n+r/2-.344,e+9,7.92,.456,Math.hypot(18,r),0,o),l(z,1.6,n+r/2-.122,e+9,.018,.222,Math.hypot(18,r),0,o)}function x(e,n){let r=Be(e);t.strip(-n,e,0,7,r,0,0,n*2,0),l(z,0,r-.291,e+3.5,n*2,.558,7);for(let t of[-1,1]){let i=3.88*t,a=(n-.12)*t;y(a,e+.12,0,6.76,$e),y(i,e+.12,a-i,0,et),n===7&&y(i,e+6.88,a-i,0,et),_(t*(n-.315),r,e+1.41),_(t*(n-.315),r,e+5.59),v(t*(n-.205),r,e+3.5,n===5)}}return b(53),x(71,7),b(78),x(96,5),t.mesh(e,`Wet hillclimb paving`,new r({uniforms:{grain:s,seconds:c},vertexShader:nt,fragmentShader:Ke})),n.mesh(e,`Lookout glazing`,new r({uniforms:{grain:s},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:nt,fragmentShader:rt})),i.mesh(e).name=`Hillclimb rails and planters`,a.mesh(e,!0).name=`Hillclimb path lights`,o.attach(e),e=>{c.value=e}}var z,Xe,Ze,Qe,$e,et,tt,nt,rt,it=e((()=>{j(),I(),ve(),Ee(),Ue(),qe(),z=2175035,Xe=7309459,Ze=0xb76b42,Qe=0xf4a655,$e=8388594,et=0xffcd7d,tt=0xffe6b4,nt=`
 attribute vec2 details;
 varying vec2 surface;
 varying vec3 point;
 void main(){
   point=position;
   surface=details;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`,rt=`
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
`})),at,ot=e((()=>{at=`uniform sampler2D grain;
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
  float film=smoothstep(.23,.76,noise(p*2.3)+.3*(grit2-.5));
  // Alternating courses of basalt. Pale granite marks the ends of the slabs.
  vec2 tile=p/vec2(.93,.45);
  tile.x+=.5*mod(floor(tile.y),2.);
  vec2 seam=abs(fract(tile+.5)-.5)*vec2(.93,.45);
  float tone=noise(floor(tile)+.5);
  float mortar=stripe(min(seam.x,seam.y),.004);
  vec3 stone=vec3(.021,.038,.054)*(.56+.68*tone+.32*grit);
  stone+=vec3(.063,.053,.037)*stripe(z-3.84,.27);
  // Rain splashes break up a shared image of the wheel, city and shuttle.
  vec2 cell=p*3.4;
  float seed=noise(floor(cell)+.5);
  vec2 center=.18+.64*fract(seed*vec2(41.,73.));
  float age=fract(1.34*seconds+28.*seed);
  float ring=stripe(length(fract(cell)-center)-age*.39,.029)*step(.57,seed)*(1.-age);
  ring*=1.-smoothstep(4.,16.,distanceToEye);
  vec2 rough=vec2(grit-.5,grit2-.5+.84*ring);
  vec2 uv=.5+clip.xy/clip.w*vec2(.5,-.5)*framing.x;
  uv+=rough*vec2(.036*framing.y,.092)*(1.-.76*film);
  vec3 reflection=texture2D(mirror,uv).rgb*.6
      +.2*(texture2D(mirror,uv+vec2(0.,.016)).rgb+texture2D(mirror,uv-vec2(0.,.016)).rgb);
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
`}));function st(e){let t=e.getObjectByName(`deck`);if(!(t instanceof k&&t.material instanceof r))throw Error(`Build the pier deck before the promenade`);let n=new k(new F(380,9),new r({uniforms:t.material.uniforms,vertexShader:`
      varying vec3 point;
      varying vec4 clip;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        clip=projectionMatrix*viewMatrix*vec4(point,1.);
        gl_Position=clip;
      }`,fragmentShader:at}));n.name=`Alaskan Way paving`,n.position.set(2.5,-37,0),t.add(n)}function ct(e){let t=document.createElement(`canvas`);t.width=1536,t.height=768;let n=t.getContext(`2d`);n.fillStyle=`#0c1621`,n.fillRect(0,0,1536,768),n.textAlign=`center`,n.textBaseline=`middle`;function r(e,t,r,i,a,o){n.font=i,n.fillStyle=a,n.shadowBlur=21,n.shadowColor=o,n.fillText(e,t,r),n.shadowBlur=0}n.fillStyle=`#bb7846`;for(let e of[9,179])n.fillRect(18,e,1500,4);n.strokeStyle=`#ff5c88`,n.lineWidth=5;for(let e=0;e<20;e++){let t=e*Math.PI/10,r=620+71*Math.cos(t),i=96+71*Math.sin(t);n.beginPath(),n.moveTo(620,96),n.lineTo(r,i),n.stroke(),n.fillStyle=`#ffe2a3`,n.fillRect(r-5,i-5,10,10)}n.beginPath(),n.arc(620,96,66,0,2*Math.PI),n.stroke(),r(`PIER 57`,292,103,`900 118px Arial`,`#ffdc8a`,`#ff562c`),r(`GREAT WHEEL`,1101,103,`900 102px Arial`,`#fff0dc`,`#ff4d89`);for(let e=0;e<2;e++){let t=192+e*192,i=e===0?`#5affdd`:`#ffd692`;n.strokeStyle=i,n.lineWidth=5,n.strokeRect(12,t+12,902,168),n.lineWidth=12,n.beginPath(),n.moveTo(90,t+149),n.lineTo(90,t+45),n.moveTo(47,t+88),n.lineTo(90,t+45),n.lineTo(133,t+88),n.stroke(),r(e===0?`P I K E   S T R E E T   H I L L C L I M B`:`E L L I O T T   B A Y`,528,t+52,`bold 30px monospace`,i,i),r(e===0?`PIKE PLACE`:`PIER 57`,528,t+121,`bold 86px Arial`,`#ffeede`,i)}n.fillStyle=`#5affdd`,n.beginPath(),n.arc(1135,254,31,0,2*Math.PI),n.fill(),n.strokeStyle=`#5affdd`,n.shadowColor=`#36ffd1`,n.shadowBlur=13,n.lineWidth=30,n.lineCap=`round`,n.lineJoin=`round`,n.beginPath(),n.moveTo(1053,371),n.lineTo(1127,311),n.lineTo(1184,324),n.lineTo(1188,371),n.moveTo(1127,311),n.lineTo(1104,398),n.lineTo(1138,433),n.lineTo(1138,518),n.moveTo(1104,398),n.lineTo(1069,451),n.lineTo(1023,466),n.stroke(),r(`WALK`,1100,552,`bold 34px monospace`,`#e7fff3`,`#36ffd1`),n.strokeStyle=`#fb4663`,n.shadowColor=`#ff2c46`,n.lineWidth=13,n.beginPath();for(let e=0;e<=8;e++){let t=(e+.5)*Math.PI/4;n.lineTo(1380+137*Math.cos(t),374+137*Math.sin(t))}n.stroke(),r(`STOP`,1380,378,`bold 72px Arial`,`#fff0d7`,`#fb4663`),r(`W  A  T  E  R  F  R  O  N  T     /     2  0  9  9`,465,620,`bold 27px monospace`,`#ffb260`,`#de5942`),r(`ALASKAN WAY`,465,706,`bold 95px Arial`,`#e1fbff`,`#30c8ea`);for(let e=0;e<2;e++){let t=1110+e*268;n.fillStyle=`#166168`,n.fillRect(t-119,583,238,174),r(e?`S  /  02`:`N  /  01`,t,646,`bold 43px monospace`,`#e9ffff`,`#5dffc5`),r(`TERMINUS`,t,713,`bold 30px monospace`,`#82ffda`,`#399fa3`)}let i=new re(t);i.colorSpace=f;let a=[],o=[],c=[];function l(e,t,n,r,i,s,l,u,d,f){let p=a.length/3;for(let c of[-.5,.5])for(let p of[-.5,.5])a.push(e+r*p*Math.cos(s),t+i*c,n-r*p*Math.sin(s)),o.push((l+d/2+(d-4)*p)/1536,1-(u+f/2-(f-4)*c)/768);c.push(p,p+1,p+3,p,p+3,p+2)}l(.15,4.11,37.275,8.39,1.04,0,0,0,1536,192);for(let e of[-1,1]){let t=e>0,n=48.5-e*4.103,r=t?0:Math.PI;l(e*5.75,2.92,n,2.94,.612,r,0,t?384:192,926,192);let i=n-e*.274;l(e*5.75,2.92,i,2.94,.612,r+Math.PI,0,576,926,192);for(let e of[-1,1]){let a=e*(t?3.94:4.44);l(a,2.03,n,.504,.653,r,955,192,283,388),l(a,2.03,i,.504,.653,r+Math.PI,955,192,283,388)}l(e*8.676,1.77,48.5+e*2.05,.53,.53,e*Math.PI/2,1240,234,283,283),l(e*8.424,1.77,48.5+e*2.05,.576,.42,-e*Math.PI/2,t?988:1256,581,244,178)}let u=new D;u.setAttribute(`position`,new s(a,3)),u.setAttribute(`uv`,new s(o,2)),u.setIndex(c),e.add(new k(u,new M({map:i})))}function lt(e){let n=new L,r=1057585;n.soft(2325120,0,1.15,0,6.74,1.52,2.48),n.soft(r,0,1.83,0,6.62,1.82,2.54),n.soft(5545378,0,2.52,0,6.46,.54,2.5),n.box(B,0,2.82,0,4.19,.16,1.94);for(let e of[-1,1]){n.box(r,e*3.238,1.7,0,.22,1.22,2.05),n.box(3298664,e*3.384,1.75,0,.018,.94,1.86),n.box(r,e*3.394,1.75,0,.014,.957,.054),n.box(2503750,e*3.395,1.419,0,.014,.101,1.88),n.box(r,e*3.364,2.404,0,.018,.284,1.52);for(let t=0;t<12;t++){let r=[3,2,1,3,1,2,3,1,3,3,2,3][t];for(let i=0;i<r;i++)n.box(mt,e*3.385,2.357+i*.052,(t-5.5)*.11,.014,.038,.081)}for(let t of[-1,1])n.box(8771281,e*3.394,2.164,t*.478,.014,.031,.835),n.box(2306627,e*3.394,1.621,t*.525,.014,.247,.29),n.box(1451577,e*3.394,1.808,t*.525,.014,.154,.153),n.box(0xefe3b2,e*3.417,1.04,t*.883,.023,.268,.173),n.box(pt,e*3.365,2.385,t*.893,.018,.036,.182);n.box(pt,0,.56,1.22*e,5.22,.059,.088),n.box(2316127,e*3.32,.66,0,.122,.41,1.97),n.box(pt,e*3.386,.724,0,.025,.078,1.85);for(let t of[-1,1])n.box(gt,e*3.388,.98,t*.855,.06,.127,.231),n.box(0xbb6747,e*3.36,1.34,t*1.11,.032,.62,.048),n.box(dt,e*2.14,.257,t*.78,1.71,.395,.44),n.box(4500911,e*2.14,.27,t*1.011,1.53,.043,.025);for(let t=0;t<6;t++){let r=(t-2.5)*.97;n.box(9461323,r,1.83,e*1.27,.89,1.01,.032),n.box(0xffdf9c,r,2.04,e*1.287,.87,.5,.017),n.box(0xf98d45,r,1.57,e*1.287,.87,.34,.017),t%3&&(n.box(2565178,r,1.53,e*1.308,.52,.44,.034),n.box(3617089,r+.065,1.862,e*1.308,.278,.273,.034))}}let i=n.mesh(new T,!0),a=new c(i.geometry,i.material,2);a.name=`Harbor shuttles`,a.boundingSphere=new m(new _(0,1.48,48.5),92),e.add(a);let o=new N;return e=>{for(let n=0;n<2;n++){let r=.5-.5*Math.cos((e+n*19)*Math.PI/23),i=13.9+71*t.smoothstep(r,.076,1);a.setMatrixAt(n,o.makeTranslation((n?1:-1)*i,0,48.5))}a.instanceMatrix.needsUpdate=!0}}function ut(e){st(e),ct(e);let t=new L,n=new L,r=new he,i=t.box.bind(t),a=n.box.bind(n),o=57,s=()=>((o=Math.imul(o,1664525)+0x3c6ef35f)>>>0)/4294967296,c=new v(1,1,4);function l(e,r){i(B,e,.34,r,3.43,.68,.46),i(ft,e,.48,r,3.47,.035,.474),i(V,e,.68,r,3.49,.078,.496),i(1384482,e,.72,r,3.38,.021,.392),a(mt,e,.138,r,3.38,.042,.483);for(let a=0;a<13;a++){let o=(a-6)*.249;i(dt,e+o,.317,r,.072,.606,.48);for(let n=0;n<10;n++){let i=.27+s()*.41,a=[2384458,4031579,0x9baf57,5547650][n%4];t.shape(c,a,e+o+s()*.17-.085,.66+i*.5,r+s()*.24-.12,.034,i,.046,s()-.5,.63*s()-.315)}for(let t=0;t<3;t++){let a=1.17+s()*.27,l=e+o+s()*.16-.08;i(6849346,l,(a+.72)*.5,r,.008,a-.72,.008),n.shape(c,t===0?0xd47cbd:9664181,l,a,r,.033,.227,.034)}}}for(let e=0;e<31;e++)a(gt,-4.05+e*.28,3.553,37.282,.092,.095,.068);for(let e of[-1,1]){for(let t of[-1,1]){let n=48.5+t*4.24,o=t===1?4:3.5,s=e*(o+.44),c=190-o,u=e*(190+o)/2;i(B,u,.059,n,c,.117,.418),i(V,u,.113,n,c,.033,.45),i(ft,e*99.25,1.088,n,181.5,.064,.092),i(B,e*99.25,.516,n,181.5,.071,.064),i(B,e*99.25,.809,n,181.5,.052,.049);for(let t=0;t<=60;t++){let r=e*(8.5+181.5*t/60);i(B,r,.59,n,.111,1.088,.108),a(mt,r,.981,n,.115,.063,.112)}l(6.66*e,n),i(B,s,1.39,n,.148,2.78,.146),i(V,s,.46,n,.27,.92,.25),a(mt,s,.82,n,.278,.077,.258),i(dt,s,2.03,n,.582,.75,.25),i(B,s,2.42,n,.68,.063,.461),a(pt,s,2.44,n,.56,.027,.463),r.add(s,2.03,n-t*.15,3927980,.51),e===t?i(V,s,2.737,n,.245,.085,.234):(i(B,e*5.75,2.92,n,3.059,.686,.25),i(V,e*5.75,3.29,n,3.139,.056,.41),i(B,e*7.015,1.71,n,.106,1.89,.117),i(B,s+e*.436,2.646,n,.92,.11,.144),a(gt,e*5.75,2.54,n,2.8,.038,.187))}let t=e*8.55;i(B,t,.528,48.5,.184,1.058,8.35),i(V,t,1.078,48.5,.237,.079,8.44),i(B,t,1.4,48.5+e*2.05,.17,.7,.173),i(dt,t,1.77,48.5+e*2.05,.216,.596,.6),a(mt,t,2.044,48.5+e*2.05,.224,.024,.607);for(let n of[-1.28,1.28])i(dt,t,.61,48.5+n,.49,1.22,.336),a(ht,t,1.148,48.5+n,.496,.078,.341),r.add(t-e*.258,1.148,48.5+n,ht,.53);for(let e=-12;e<=12;e++){let n=48.5+e*.317;i(V,t,.523,n,.201,.83,.059),a(mt,t,.903,n,.212,.043,.217)}for(let t of[45.08,51.92])i(V,99.25*e,.025,t,181.5,.05,.27),a(mt,99.25*e,.053,t,181.5,.009,.051)}return t.mesh(e),n.mesh(e,!0),r.attach(e),lt(e)}var dt,B,V,ft,pt,mt,ht,gt,_t=e((()=>{j(),I(),ve(),ot(),dt=1713713,B=2900563,V=6522519,ft=0xbb7743,pt=6158552,mt=0xffae49,ht=0xff364f,gt=0xffedd5}));function vt(){let e=document.createElement(`canvas`);e.width=2048,e.height=1536;let t=e.getContext(`2d`);t.textAlign=`center`,t.fillStyle=`#10171f`,t.fillRect(0,0,2048,1536);function n(e,n,r,i){t.save(),t.translate(0,e),t.strokeStyle=r,t.lineWidth=3,t.shadowBlur=11,t.shadowColor=r;for(let e of[10,118])t.beginPath(),t.moveTo(15,e),t.lineTo(1009,e),t.stroke();t.font=i,t.fillStyle=`#fff2ca`,t.fillText(n,512,87,972),t.shadowBlur=21,t.fillText(n,512,87,972),t.restore()}bt.forEach(([e,r,i,...a],o)=>{n(o*128,r,i,o%2?`bold 71px Georgia,serif`:`900 72px Arial,sans-serif`),t.save(),t.translate(1024+o*170,0),t.lineWidth=4,t.strokeStyle=i,t.shadowBlur=15,t.shadowColor=i,t.strokeRect(12,12,146,742),t.strokeRect(12,12,146,742),t.font=`900 147px Arial,sans-serif`,t.lineWidth=5,t.fillStyle=`#fff8dd`;for(let n=0;n<4;n++){let r=166+151*n;t.strokeText(e[n],85,r,119),t.strokeText(e[n],85,r,119),t.strokeStyle=`#fff3d5`,t.lineWidth=2.3,t.strokeText(e[n],85,r,119),t.lineWidth=5,t.strokeStyle=i}t.font=`bold 86px Georgia,serif`,t.fillText(o===4?`57`:`✦`,85,714),t.shadowBlur=0,t.strokeStyle=`#bd8959`,t.lineWidth=6,t.strokeRect(6,774,158,244),t.font=`bold 17px monospace`,t.fillStyle=i,t.fillText(`P I E R   5 7`,85,806),t.font=`italic bold 27px Georgia,serif`,t.fillStyle=`#ffebbb`;for(let e=0;e<3;e++)t.fillText(a[e],85,849+43*e,133);t.fillStyle=i,t.fillText(`~ ✦ ~`,85,995),t.restore()}),n(768,`M I N E R S    L A N D I N G`,`#ffc059`,`bold 75px Georgia,serif`),n(896,`S E A T T L E      •      P I E R   5 7`,`#39d8ef`,`bold 70px Arial,sans-serif`);for(let e of[!1,!0]){t.save(),t.translate(e?1024:0,1024);for(let n=0;n<512;n+=16)for(let r=0;r<1024;r+=32)t.fillStyle=e?`#144854`:`#863f1b`,t.fillRect(r,n,31,15),t.fillStyle=`rgba(10,7,4,`+(.13+.18*Math.sin(r*12+n*45))+`)`,t.fillRect(r,n,31,15);t.globalCompositeOperation=`lighter`;for(let n of[160,512,864]){let r=t.createRadialGradient(n,194,0,n,194,230);r.addColorStop(0,e?`#3ccde6`:`#ffcc6d`),r.addColorStop(1,`#000000`),t.fillStyle=r,t.fillRect(0,0,1024,512)}t.restore()}let r=new re(e);return r.colorSpace=f,r.anisotropy=4,r}function yt(){let e=[],t=[],n=[],i=[],a=[];function o(r,i,a,o,s,c,l,u,d,f){let p=e.length/3;for(let n of[-.5,.5])for(let p of[-.5,.5])e.push(r+o*p*Math.cos(c),i+s*n,a-o*p*Math.sin(c)),t.push((l+d*.5+(d-5)*p)/2048,1-(u+f*.5-(f-5)*n)/1536);n.push(p,p+1,p+3,p,p+3,p+2)}function l(e,t,n,r,o,s=1){i.push(new N().makeScale(r,r,r).setPosition(e,t,n)),a.push(new w(o).multiplyScalar(s))}function u(e,t){let n=Math.PI/2;return o(-6.215,3.68,t,7.95,.86,n,0,e*128,1024,128),o(-6.13,1.7,t+1.23,.54,.83,n,1024+170*e,768,170,256),o(-11.76,2.27,t,8.62,4.52,n,e===1?1024:0,1024,1024,512),bt[e][2]}function d(e,t){for(let n of[-1,1]){o(-5.37,4.91,t+n*.131,1.12,4.51,n===1?0:Math.PI,1024+170*e,0,170,768);for(let r of[-1.45,0,1.45])l(-5.37,4.91+r,t+n*.2,3.24,bt[e][2],.38)}}function f(l){o(-9.25,4.46,-12.16,5.14,.82,Math.PI,0,896,1024,128),o(.15,4.11,36.75,8.39,1.04,Math.PI,0,768,1024,128);let u=new D;u.setAttribute(`position`,new s(e,3)),u.setAttribute(`uv`,new s(t,2)),u.setIndex(n),l.add(new k(u,new M({map:vt()})));let d=new c(new F,new r({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      `}),i.length);i.forEach((e,t)=>{d.setMatrixAt(t,e),d.setColorAt(t,a[t])}),l.add(d)}return{shop:u,blade:d,halo:l,finish:f}}var bt,xt=e((()=>{j(),bt=[[`CRAB`,`SOUND  •  CRAB HOUSE`,`#ff6046`,`King crab`,`Garlic butter`,`Chowder`],[`REEF`,`GLASS  TIDE     /     CURIOS`,`#34e8ff`,`Sea glass`,`Glass floats`,`Pearls`],[`PLAY`,`STARFISH    ✦    ARCADE`,`#ff4297`,`Pinball`,`High score`,`42 570`],[`FISH`,`COPPER  KETTLE    •    FISH & CHIPS`,`#ff8642`,`Black cod`,`Halibut`,`Slaw`],[`PIER`,`57    /    MINERS  LANDING`,`#ff3c60`,`Pier 57`,`Great Wheel`,`Open late`],[`BREW`,`SALT  AIR     /     COFFEE`,`#65ebd4`,`Drip coffee`,`Sea salt`,`Mocha`]]}));function St(e,t,n){let i=[],a=[];function o(e,t,n,r,o){for(let s=0;s<14;s++)i.push(e,t,n),a.push((s+.5)/14,r,+!!o,s*2.4+n)}for(let{x:e,y:t,z:r}of n)o(e,t,r,12,!0);for(let e of Ct)o(-10.97,10.06,e,6.8+Math.sin(e),!0);for(let{x:e,z:t,cool:n}of wt)o(e,.055,t,2.7+.33*Math.cos(t),n);let s=new F,c=new p;c.setIndex(s.index),c.setAttribute(`position`,s.getAttribute(`position`)),c.setAttribute(`origin`,new d(new Float32Array(i),3)),c.setAttribute(`profile`,new d(new Float32Array(a),4)),c.instanceCount=i.length/3,c.boundingSphere=new ee().setFromArray(i).expandByScalar(18).getBoundingSphere(new m);let l=new r({transparent:!0,depthWrite:!1,uniforms:{seconds:t,grain:{value:we()}},vertexShader:`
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
    `}),u=new k(c,l);u.name=`Pier steam`,e.add(u)}var Ct,wt,Tt=e((()=>{j(),Ee(),Ct=[-9,2,10,14,26,35],wt=[{x:-5.97,z:-9.8,cool:!1},{x:-5.97,z:3.48,cool:!0},{x:-5.97,z:16.2,cool:!1},{x:-5.97,z:24.85,cool:!0},{x:-5.97,z:33.7,cool:!1}]}));function Et(e){e.specular.setHex(6378580);let t=we();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.patina={value:t},e.vertexShader=`varying vec3 point;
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
      `)}}function Dt(e){let t=new L,n=new L,r=yt(),a=t.box.bind(t),o=n.box.bind(n),s=new P(1,1,1,8,1,!0),u=new l(1,7,4),d=new P(.31,1,1,12),f=new P(1,1,1,12),p=new ae(.311,.074,6,24).rotateY(Math.PI/2),m=57,h=()=>((m=Math.imul(m,1664525)+0x3c6ef35f)>>>0)/4294967296;function g(e,i,a,o=1){t.shape(d,U,e,i+.14*o,a,.34*o,.24*o,.34*o),t.shape(f,K,e,i+.022,a,.35*o,.039,.35*o),n.shape(f,At,e,i,a,.31*o,.041,.31*o),n.shape(u,kt,e,i-.036,a,.15*o,.139*o,.15*o),r.halo(e,i-.126,a,3.46*o,0xff923c,1.26)}function v(e,t,n){a(Ot,e,n+.282,t,.56,.56,.79);for(let r of[.06,.5]){a(G,e+.27,n+r,t,.069,.082,.82);for(let i of[-1,1])a(G,e,n+r,t+i*.395,.58,.082,.055)}for(let r of[-1,1]){let i=t+r*.31;a(U,e,n+.285,i,.63,.565,.049);for(let t of[.06,.5])a(K,e+.319,n+t,i,.016,.028,.027)}a(H,e+.285,n+.29,t,.022,.063,.23)}a(U,-11.89,3.56,14.5,.22,7.12,53),a(H,-9.25,4.19,14.5,5.5,.18,53),a(H,-9.25,7.03,14.5,5.5,.15,53);for(let e of[-1,1]){let t=-9.25+e*1.55;a(3295577,t,7.8,14.5,3.67,.17,53.74,-e*.435);for(let n=0;n<=24;n++)a(W,t,7.92,-12.2+n*2.22,3.7,.056,.064,-e*.435);let n=e<0?-12:41;a(4469035,-9.25,3.55,n,5.5,7.1,.16);for(let t=0;t<6;t++){let r=-11.48+t*.89,i=1.3-Math.abs(r+9.25)*.457;a(G,r,7.05+i*.5,n,.91,i,.18),a(U,r,3.52,n+e*.09,.075,7,.12);for(let i of[2.2,5.85])o(t%3?0xffaf61:0xc46532,r,i,n+e*.099,.8,1.75,.044),a(U,r,i+.2,n+e*.13,.84,.046,.071)}a(U,-9.25,4.46,n+e*.1,5.38,1.01,.11),a(G,-9.25,7.03,n+e*.13,5.7,.25,.26)}a(U,-9.25,8.83,14.5,1.65,1.18,53),a(W,-9.25,9.41,14.5,2.08,.16,53.62);for(let e=0;e<24;e++)o(e%4?0xd57b44:8736063,-8.417,8.86,-10.9+e*2.2,.04,.62,2.02);for(let e of Ct){t.shape(f,W,-10.97,8.45,e,.29,2.5,.29),t.shape(d,U,-10.97,9.91,e,.48,.31,.48),a(U,-7.69,8.18,e,1.19,1.24,1.99);for(let t=0;t<5;t++)a(W,-7.07,8.28+.1*t,e,.065,.057,1.84)}function y(e,n){a(5059114,-6.66,5.58,e,.33,2.86,q);for(let t=-4;t<=4;t++){let r=e+t*.91,i=(n+t+6)%4;a(H,-6.47,5.58,r,.11,1.99,.89),o([3294028,0xffbc71,0xa24b23,5386025][i],-6.412,5.58,r,.025,1.83,.79),a(U,-6.379,5.77,r,.063,.051,.87),a(U,-6.38,5.58,r,.068,1.89,.038)}for(let t of[4.53,6.59,7.01])a(U,-6.38,t,e,.4,.129,q);a(W,-6.12,6.99,e,.56,.064,q);for(let t of[-3.95,3.95])a(U,-6.16,6.66,e+t,.14,.94,.13,-.99),a(U,-6.36,5.45,e+t,.23,2.63,.13);let r=e-q/2+.105;t.shape(s,G,-6.276,3.53,r,.076,7.06,.076);for(let e of[.33,2.85,4.97,6.7])t.shape(f,W,-6.276,e,r,.095,.085,.095)}function b(e,t){let n=e+q/2;a(4533799,-9.25,2.04,n-.08,5.42,4.08,.152),a(G,-6.54,.32,e,.28,.64,q),a(U,-6.48,.66,e,.48,.11,q),a(K,-6.35,.71,e,.25,.022,q);for(let t=-5;t<=5;t++){let n=e+.84*t;a(U,-6.46,1.91,n,.16,3.81,.073),a(W,-6.371,2.09,n,.021,2.74,.018)}for(let t of[2.4,3.14])a(U,-6.46,t,e,.15,.078,q);for(let t of[-1,1]){a(H,-6.496,1.17,e+t*.407,.09,2.34,.767),a(G,-6.426,1.52,e+t*.414,.099,1.62,.671);for(let n=0;n<5;n++)o(0xa35126,-6.373,1.03+n*.249,e+t*.414,.017,.213,.524);a(K,-6.28,1.11,e+t*.128,.081,.39,.044)}a(U,-6.33,.037,e,.58,.072,1.79),a(U,-6.4,3.68,e,.34,1.05,q),a(U,-6.28,1.7,e+1.23,.28,.94,.63),a(U,-6.17,4.24,e,.97,.125,q);let i=r.shop(t,e),s=new w(i).getHex();if(o(s,-5.68,4.21,e,.034,.034,8.593333333333334),t!==3&&t!==5){let n=e+(t===4?-3.28:2.55);for(let e of[3.05,6.71])a(U,-5.91,e,n,1.26,.117,.12);a(U,-5.37,4.91,n,1.21,4.63,.244),o(s,-4.75,4.91,n,.041,4.53,.064),r.blade(t,n)}let c=e+3.96;a(U,-5.9,3.92,c,1.32,.109,.114),a(U,-5.95,3.65,c,.97,.093,.08,.49),a(K,-5.32,3.67,c,.082,.56,.083),g(-5.32,3.19,c),(t%2==0||t===3)&&(v(-6.15,e+3.44,0),v(-6.15,e+3.44,.57),v(-6.15,e+2.54,0))}function x(e,r){for(let t of[-3,0,3])a(U,-9.13,3.51,e+t,.027,1.29,.027),g(-9.13,2.91,e+t,.77);for(let t of[.99,1.61,2.23]){a(G,-11.42,t,e,.62,.087,8.34),o(r===1?jt:kt,-11.1,t-.057,e,.04,.033,8.1);for(let n=0;n<15;n++){let i=.17+.29*h();a([3755848,0x996546,2634050,8668979][(n+r)%4],-11.29,t+.04+i*.5,e-3.8+.544*n,.21,i,.22)}}for(let i of[-1,1]){let s=e+i*2.68;if(a(G,-7.67,.49,s,1.33,.98,2.86),a(U,-7.67,.993,s,1.49,.093,3.01),o(r===1?jt:At,-6.91,.953,s,.026,.032,2.93),r===2)for(let e of[-1,0,1]){let n=s+.87*e,r=[0xff4087,4782591,0xffb646][e+1];a(U,-7.6,1.66,n,.77,1.31,.78),o(r,-7.193,2.17,n,.06,.16,.69),a(H,-7.173,1.76,n,.1,.56,.67);for(let e=0;e<7;e++)o(r,-7.11,1.56+h()*.38,n+h()*.48-.24,.04,.048,.053);a(U,-7.12,1.363,n,.49,.13,.72),t.shape(u,G,-6.995,1.486,n+.15,.063,.065,.063)}else if(r===1)for(let e=-2;e<=2;e++){let t=.1+h()*.143;n.shape(u,[4053709,3570378,0xff9b69][(e+2)%3],-7.26,1.08+t,s+e*.49,t,t,t),a(K,-7.26,1.069,s+e*.49,.29,.08,.31)}else if(r===0||r===3||r===5)for(let e of[-1,0,1]){let n=s+e*.81;t.shape(f,W,-7.45,1.082,n,.354,.061,.354);for(let e=0;e<7;e++)t.shape(u,r===5?Ot:0xed6530,-7.45+h()*.39-.2,1.147+h()*.096,n+h()*.32-.16,.085,.074,.11)}else for(let e=-2;e<=2;e++){let n=s+e*.49;t.shape(d,G,-7.29,1.34,n,.161,.61,.161),o(e%2?jt:kt,-7.29,1.71,n,.21,.19,.21),t.shape(d,U,-7.29,1.883,n,.196,.18,.196)}for(let e of[-1,1]){let n=s+e*.73;a(U,-8.67,.37,n,.061,.74,.067),t.shape(f,Ot,-8.67,.74,n,.238,.09,.238)}}}for(let e=0;e<6;e++){let t=-12+(e+.5)*q;y(t,e),b(t,e),x(t,e)}for(let{x:e,z:t,cool:n}of wt){a(U,e,.012,t,.45,.026,.89),a(H,e,.026,t,.38,.01,.81),o(n?jt:At,e,.033,t,.053,.005,.76);for(let n=-5;n<=5;n++)a(W,e,.041,t+n*.075,.39,.024,.032)}let C=new ae(.186,.027,5,18).rotateX(Math.PI/2);function T(e,n){a(H,e,.064,n,.49,.128,.56),a(G,e,.128,n,.458,.042,.53);for(let t of[-.17,.17])for(let r of[-.21,.21])a(W,e+t,.158,n+r,.05,.037,.053);t.shape(f,G,e,.391,n,.177,.516,.177),t.shape(f,U,e,.638,n,.236,.145,.236),t.shape(d,G,e,.732,n,.224,.073,.224),t.shape(f,K,e,.757,n,.102,.038,.102)}function E(e,n,r,s,c=!1){let l=(n-e)/s,u=n-e;function d(t,i,o,s){let l=(n+e)/2;a(s,c?r:l,t,c?l:r,c?o:u,i,c?u:o)}d(.121,.15,.129,U),d(.187,.043,.147,W),d(.986,.061,.077,U),d(1.026,.032,.082,K);for(let n=0;n<=s;n++){let u=e+l*n,d=c?r:u,f=c?u:r;if(!c&&(f===-20.8&&Math.abs(d)>=6.5||f===37.13&&Math.abs(d)<4)||((n%2==0||n===s)&&T(d,f),a(H,d,.51,f,.083,1.021,.086),o(At,d,.902,f,.093,.045,.094)),n===s)break;let p=[0,.25,.5,.75,1].map(e=>new _(d+(c?0:l*e),.595-.545*e*(1-e),f+(c?l*e:0)));t.shape(new i(new S(p),8,.031,5),0xa38359,0,0,0)}}E(-20.8,43.4,6.84,18,!0),E(-20.8,-12.14,-6.52,3,!0),E(-6.52,-2.15,-20.8,2),E(2.15,6.84,-20.8,2),E(-6.45,-3.5,37.13,1),E(3.5,6.84,37.13,1);for(let e of[-1,1])E(37.13,43.72,e*3.5,2,!0);for(let e of[-14,0,14.35,28.6]){for(let n=0;n<4;n++)t.shape(C,0xa78860,6.655,.04+n*.049,e+.87+n*.02);a(G,6.84,1.127,e,.13,.284,.141),n.shape(f,kt,6.84,1.326,e,.086,.219,.086),t.shape(d,U,6.84,1.473,e,.147,.095,.147),r.halo(6.71,1.331,e,1.61,0xffb14a,.94),t.shape(p,0xda4525,6.639,.61,e-1.52);for(let t=0;t<4;t++){let n=t*Math.PI*.5;a(0xfcebc9,6.639,.61+.31*Math.cos(n),e-1.52+.31*Math.sin(n),.158,.154,.068,0,n)}a(W,6.714,.949,e-1.52,.297,.09,.076)}for(let e of[-1,1]){let t=.15+e*4.48;a(U,t,2.39,37.05,.36,4.78,.42),a(G,t,.52,37.05,.55,1.04,.56);for(let e of[.22,1.04,3.44,4.82])a(K,t,e,37.05,.59,.071,.56);a(W,t-e*.84,3.05,37.05,2.12,.18,.14,e*.62),a(U,t,3.57,36.64,.1,.13,.94),a(K,t,3.4,36.24,.061,.38,.062),g(t,3.03,36.24)}a(H,.15,4.11,37.01,8.81,1.23,.49),a(W,.15,4.79,37.01,9.65,.13,.86);for(let e=0;e<31;e++)o(kt,-4.05+e*.28,3.553,36.74,.092,.095,.068);Et(t.mesh(e).material),n.mesh(e,!0),r.finish(e);let D=new L;D.shape(u,8410179,0,1.57,0,.134,.179,.134),D.shape(f,U,0,1.706,0,.147,.103,.147),D.shape(u,2700612,0,1.147,0,.213,.38,.247);for(let e of[-1,1])D.shape(s,H,0,.48,e*.11,.089,.93,.089),D.shape(u,5848626,.171,1.26,e*.223,.242,.087,.074,-.43);let O=D.mesh(e);e.remove(O);let k=new c(O.geometry,O.material,3),ee=new te;e.add(k);function A(e){for(let t=0;t<3;t++){let n=e*(.44+.08*t)+t*2.41,r=1.81*Math.sin(n);ee.position.set(-9.785,.017*Math.sin(r*9),-12+(.5+t*2)*q+r),ee.rotation.y=-1.02*Math.cos(n),ee.updateMatrix(),k.setMatrixAt(t,ee.matrix)}k.instanceMatrix.needsUpdate=!0}return A(0),A}var H,U,W,G,Ot,K,kt,At,jt,q,Mt=e((()=>{j(),I(),Ee(),xt(),Tt(),H=1384748,U=2832707,W=6453127,G=9851182,Ot=0xa26239,K=0xd29654,kt=0xffe5a2,At=0xff9e3a,jt=6355711,q=53/6})),Nt,Pt=e((()=>{Nt=`uniform float seconds;
varying float kind;
varying vec3 local;
varying vec2 st;
varying float facing;

float lightLine(float a,float width){
  return 1.-smoothstep(width,width+max(.01,fwidth(a)),abs(a));
}
void main(){
  float rim=pow(max(0.,1.-facing),1.7);
  vec3 ice=vec3(.49,1.,1.);
  vec3 color=mix(vec3(.18,.14,.87),vec3(.01,.77,1.),smoothstep(-2.,3.,local.y));
  float x=local.x, y=local.y;
  if(kind<.5){
    if(!gl_FrontFacing)discard;
    // The jaw curves up towards the eye. Throat grooves follow the belly.
    float jaw=.57-1.35*smoothstep(-15.8,-11.,x)+.53*smoothstep(-10.,-8.4,x);
    float throat=(1.-smoothstep(-.2,.05,y-jaw))*(1.-smoothstep(-7.,1.,x));
    float pleat=lightLine(sin(52.*st.y+1.1*x),.22);
    color=mix(color,ice*(.56+.44*pleat),throat);
    color+=ice*lightLine(y-jaw,.085)*(1.-smoothstep(-9.,-8.,x));
    float eye=length(vec2(x+8.55,y+.04));
    color=mix(color,vec3(.013,.08,.22),1.-smoothstep(.29,.52,eye));
    color+=ice*(1.-smoothstep(.04,.19,eye));
    vec2 cell=vec2(x*1.35,st.y*25.);
    float seed=fract(sin(dot(floor(cell),vec2(23.7,78.1)))*317.23);
    color+=ice*step(.68,seed)*(1.-smoothstep(.045,.26,length(fract(cell)-.5)))*smoothstep(.2,1.7,y);
  }else{
    color+=ice*(.25+.67*smoothstep(.46,.98,st.x));
  }
  float scan=y*1.5-seconds*.8;
  float rows=cos(scan*6.283)*(1.-smoothstep(.15,.6,fwidth(scan)));
  float pulse=pow(.5+.5*cos(x*.35-seconds*1.2),14.);
  gl_FragColor=vec4(color*(.91+.145*rows)+ice*(.93*rim+.27*pulse),.63+.35*rim);
}
`}));function Ft(){let e=[];function t(t,n,r,i){let a=new Oe(i,n,r);a.setAttribute(`part`,new x(new Float32Array(a.attributes.position.count).fill(t),1)),e.push(a)}let n=new S([[-16,.04,.57],[-15.6,1.13,.38],[-14,2.1,0],[-11,2.95,-.3],[-7,3.37,-.29],[-3,3.34,.03],[1,2.95,.27],[5,2.13,.03],[9,1.24,-.52],[12,.65,-.69],[14,.58,-.66],[14.84,.12,-.68]].map(([e,t,n])=>new _(e,t,n))),r=new _;t(0,54,32,(e,t,i)=>{let{x:a,y:o,z:s}=n.getPoint(e,r);i.set(a,s+o*Math.cos(Lt*t),-.89*o*Math.sin(Lt*t))}),t(1,12,8,(e,t,n)=>{let r=1.68*(1-e)**2+.04;n.set(4.7+e*1.7+r*Math.cos(t*Lt),1.65+1.8*e,r*.25*Math.sin(t*Lt))});for(let e of[-1,1])t(2,32,10,(t,n,r)=>{let i=(1+.47*Math.sin(Math.PI*t))*(1-t**3)+.035;r.set(-8+6.1*t+2.45*t*t+i*Math.cos(Lt*n)+.12*Math.sin(49*t),-.66-4.7*t+.28*i*Math.sin(Lt*n),e*(1.91+6.6*t-1.04*t*t))}),t(3,24,10,(t,n,r)=>{let i=(1.18+.57*Math.sin(4.5*t))*(1-t**4)+.02;r.set(14.3+t*2.58+1.45*t**3+i*Math.cos(Lt*n),-.68+t*t*.79+.36*i*Math.sin(Lt*n),e*t*6.3)});let i=ge(e);return i.computeBoundingSphere(),i.boundingSphere.radius+=5,i}function It(e){let t=new g(0),n=new k(Ft(),new r({uniforms:{seconds:t},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      attribute float part;
      uniform float seconds;
      varying float kind;
      varying vec3 local;
      varying vec2 st;
      varying float facing;
      void main(){
        vec3 p=position;
        kind=part;
        st=uv;
        local=p;
        float wave=seconds*1.37-.235*p.x;
        float weight=smoothstep(-6.,15.,p.x);
        p.y+=weight*3.24*sin(wave);
        if(part>1.5 && part<2.5)p.y+=uv.x*1.22*cos(seconds*1.37+.57);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        vec3 n=normal;
        n.x+=weight*.76*cos(wave)*n.y;
        facing=abs(dot(normalize(normalMatrix*n),normalize(eye.xyz)));
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:Nt}));n.name=`Tideline humpback`;let i=new k(new P(10.5,1.28,14,48,1,!0),new r({uniforms:{seconds:t},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
    varying vec2 st;
    void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
    varying vec2 st;
    uniform float seconds;
    void main(){
      float ray=pow(.5+.5*cos(st.x*119.38+seconds*.8),22.);
      float ring=pow(.5+.5*cos(st.y*28.-seconds*3.),9.);
      float fade=(1.-smoothstep(.04,1.,st.y));
      gl_FragColor=vec4(.1,.83,1.,(.13+.34*ray+.12*ring)*fade*fade);
    }`}));return i.scale.x=1.42,i.position.y=20.55,e.add(i,n),e=>{t.value=e,n.position.set(1.55*Math.sin(e*.38),28.1+.72*Math.sin(e*.69),0),n.rotation.set(.48+.13*Math.cos(e*.69),.17*Math.sin(e*.38),-.17+.054*Math.cos(e*.67),`YZX`)}}var Lt,Rt=e((()=>{j(),De(),ye(),Pt(),Lt=Math.PI*2}));function zt(e){let n=[[27,9.1,9.75],[33,8.6,9.65],[38,6.9,8.85],[40.8,5.9,7.9],[42,5.2,6.5]],r=n.map(([e,t,n])=>[-e,t,n]).reverse().concat(n);function i(n,i,a,o){let c=[],l=[];for(let[e,[o,s,u]]of r.entries()){let r=e=>t.lerp(s,u,e/2.48)+a,d=e=>o-Math.sign(o)*Math.max(0,Math.abs(o)-37)*(2.48-e)*.16;for(let[e,t]of[[n,-1],[n,1],[i,1],[i,-1]])c.push(d(e),e,t*r(e));if(e!==0)for(let t=0;t<4;t++){let n=4*(e-1)+t,r=4*(e-1)+(t+1)%4;l.push(n,n+4,r+4,n,r+4,r)}}let u=c.length/3-4;l.push(0,1,2,0,2,3,u,u+2,u+1,u,u+3,u+2);let d=new D;d.setAttribute(`position`,new s(c,3)),d.setIndex(l),d.computeVertexNormals(),e.shape(d,o,0,0,0)}i(-.9,.32,0,7684154),i(.32,1.95,0,Yt),i(1.95,2.25,.19,2109240),i(2.25,2.48,0,4623236)}function Bt(e,t){e.box(Y,0,4.36,0,28,3.76,6);for(let n of[-1,1]){for(let t of[-1,1]){e.box(Jt,35*t,2.69,8.55*n,6.6,.45,.42);for(let r of[3.12,3.5])e.box(J,35*t,r,8.55*n,6.6,.09,.09);for(let r=32;r<=38;r+=2)e.box(Y,r*t,3.22,8.55*n,.12,.79,.12);e.box(Y,39.8*t,2.97,6.94*n,2.74,1.08,1.05),e.box(Xt,39.8*t,3.55,6.94*n,2.61,.14,1),e.box(J,31.2*t,4.32,8.76*n,2.4,3.86,1.08,-t*.32),e.box(Jt,23.9*t,4.32,9.12*n,3.7,3.86,.6);for(let r of[3.65,4.45,5.25])for(let i of[-1,1])e.box(Zt,23.9*t+i*.69,r,9.46*n,1.64,.26,.07,i*.46)}for(let r=-5;r<=5;r++){let i=r*5.2,a=[0xb64837,4551306,0xd5d4c1,1782332][(r+5)%4];e.box(a,i,2.96,6.3*n,4.46,.68,1.95);for(let t of[-1.35,1.35])e.box(Yt,i+t,2.67,6.3*n,.62,.38,1.97);e.box(1651001,i-.18,3.6,6.3*n,2.4,.73,1.8),e.box(0xd28a40,i-.18,3.99,6.3*n,2.54,.1,1.92),e.box(0xf89130,i,5.63,5.14*n,5.15,.92,.19),e.box(Zt,i,5.91,8.25*n,4.34,.21,.4),e.box(Y,i+2.6,4.3,9.22*n,.4,3.7,.42),t.add(i,5.67,9.48*n,0xff8b26,2,1.52)}e.box(Jt,0,2.84,9.52*n,62,.8,.34),e.box(J,0,3.27,9.52*n,62,.11,.4);for(let t=-5;t<=5;t++)e.box(Yt,t*5.2,1.8,9.69*n,.45,2.85,.46)}}function Vt(e,t,n,r,i){e.box(J,0,n,0,2*r,3.14,2*i),e.box(Jt,0,n-1.48,0,2*r+.6,.4,2*i+.54),e.box(Y,0,n+1.31,0,2*r+.3,.34,2*i+.34),e.box(J,0,n+1.55,0,2*r+.68,.18,2*i+.88);let a=[0xffcf6c,0xf78727,0xffeba8,0xffba48,0xffd578,0xa36c41,3429479,0xffb139,0xffdd87];for(let o of[-1,1]){let s=Math.floor((r-1)/2.15),c=(r-.68)/(2*s+1)*2;e.box(Y,0,n+.14,o*i,2*r-.5,1.95,.1);for(let r=-s;r<=s;r++){let l=r*c,u=a[(r+17+s)%a.length];e.box(u,l,n+.14,o*(i+.07),c-.26,1.44,.12),(r%4==1||r%5==-2)&&e.box(6899506,l-.32,n-.09,o*(i+.15),.26,.97,.05),r%2==0&&t.add(l,n+.21,o*(i+.29),0xf9731c,2.18,1.76)}e.box(0xffde8f,0,n+1.04,o*(i+.23),2*r-.7,.095,.13),e.box(Y,o*r,n+.14,0,.1,1.95,2*i-.35);for(let i=-4;i<=4;i++)e.box(a[i+4],o*(r+.09),n+.14,i*1.73,.13,1.45,1.46),i%3==0&&t.add(o*(r+.28),n+.17,i*1.73,0xff8322,2.3,1.32)}}function Ht(e,t,n){let r=23.4*n;e.box(Jt,r,12.93,0,10.8,.88,15),e.box(J,r,13.75,0,9.4,1.16,14.68),e.box(1125954,r,15.06,0,9.92,1.65,15.4),e.box(J,r,16.13,0,11.47,.56,16.64),e.box(Jt,r,16.48,0,10.6,.24,15.87);for(let i of[-1,1]){for(let t=-2;t<=2;t++)e.box(t===0?5735319:0xffd679,r+t*1.91,15.1,7.74*i,1.62,1.12,.22);for(let t=-4;t<=4;t++)e.box(t%3?0xffd97d:6661821,r+i*5.03,15.08,t*1.65,.28,1.1,1.41);e.box(Zt,r,15.89,i*8.28,10.74,.14,.18),t.add(r,15.38,i*8.04,0xffa12e,2.1,2.5),e.box(Y,r+n*1.47,18.01,i*5.9,.12,3.4,.12)}e.box(Y,r,17.12,0,3.6,1.26,3.7),e.box(4744826,r,20.16,0,.33,7.46,.34);for(let t of[19,21.2])e.box(Y,r,t,0,6,.22,.44),e.box(J,r+2.5*n,t+.28,0,1.59,.32,.45),e.box(Xt,r-2.9*n,t+.23,0,.38,.38,.47);e.box(Y,r-4*n,17.1,0,.115,Math.hypot(8,8.4),.115,-n*Math.atan2(8,8.4)),e.box(0xff3447,r,23.93,0,.46,.48,.48),t.add(r,24,0,0xff0b34,2.65)}function Ut(e){let t=new L,n=new he;zt(t),Bt(t,n),Vt(t,n,7.76,33.5,9.44),Vt(t,n,10.94,30,8.43);for(let e of[-1,1]){Ht(t,n,e);let r=e*6.1;t.box(Jt,r,14.82,0,4.8,4.74,5.07),t.box(J,r,15.24,0,4.88,.7,5.19),t.box(Yt,r,17.23,0,5.1,.46,5.32);for(let e=0;e<3;e++)t.box(Y,r+1.5*(e-1),17.71,0,1.12,.84,3.25);for(let n of[-1,1]){t.box(Y,12*e,13.04,7.32*n,7,.87,1.31),t.tube(0xec6518,12*e,13.47,7.4*n,.61,6.4,Math.PI/2);for(let r of[-2.11,2.11])t.box(J,12*e+r,13.48,7.39*n,.31,1.34,1.31)}}t.tube(Y,0,13,0,2.14,1),t.tube(6290431,0,13.52,0,1.92,.22),n.add(0,13.8,0,1368063,4.4,1.3);let r=t.mesh(e,!0);return r.name=`Elliott Bay ferry`,n.attach(r),r}function Wt(e){let t=new g(0),n=new g(1),i=new r({uniforms:{flow:t,speed:n,noiseMap:{value:we()}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),a=new k(new F(152,60),i);a.position.set(31,.09,0),a.rotation.x=-Math.PI/2;let o=new T;return o.add(a),e.add(o),(e,r)=>{o.rotation.y=r<0?Math.PI:0,n.value=Math.abs(r),t.value=e*4.4}}function Gt(e){let t=new T;t.name=`Ferry crossing`,e.add(t);let n=Ut(t),r=Wt(t),i=It(n);return e=>{t.position.set(qt(e),-2.2,-100),n.position.y=.066*Math.sin(.97*e),n.rotation.x=.008*Math.sin(.82*e),n.rotation.z=.0025*Math.sin(.66*e),i(e),r(e,Math.cos(Kt(e)))}}var Kt,qt,Jt,J,Y,Yt,Xt,Zt,Qt=e((()=>{j(),Rt(),I(),Ee(),ve(),Kt=e=>Math.asin(90/305)-e*Math.PI/375,qt=e=>305*Math.sin(Kt(e)),Jt=610634,J=0xa5c5c6,Y=2639192,Yt=660769,Xt=0xffb349,Zt=0xffefb5}));function $t(e,n){let r=5701,i=()=>((r=Math.imul(1664525,r)+0x3c6ef35f)>>>0)/4294967296,a=[],o=[],c=[];for(let[e,r]of[{radius:522,tint:2118250,haze:3175048,height:76},{radius:461,tint:1192263,haze:1855331,height:44},{radius:392,tint:597547,haze:1193284,height:19}].entries()){let s=1024,l=new Float32Array(1025);for(let e=64;e>=1;e/=2)for(let t=e;t<s;t+=2*e)l[t]=(l[t-e]+l[t+e])*.5+(i()-.42)*(e/64)**.64;let u=new w(r.tint),d=new w(r.haze),f=new w;for(let p=0;p<=s;p++){let m=(p/s-.5)*3.56,h=Math.sin(m),g=-Math.cos(m),_=Math.max(.23,.56+.16*Math.sin(7*m+e)+.64*l[p])*r.height,v=r.radius+12*l[p],y=a.length/3;a.push(h*v,-3,g*v,h*v,_,g*v);let b=(l[Math.max(0,p-2)]-l[p])*.65;if(f.copy(u).multiplyScalar(t.clamp(1+b,.72,1.38)),o.push(d.r,d.g,d.b,f.r,f.g,f.b),p&&c.push(y-2,y,y+1,y-2,y+1,y-1),e!==2)continue;let x=Math.sin(m*22)+Math.cos(m*13);if(i()<.45+x*.27)for(let e=0;e<(x>.6?3:1);e++){let e=v-15-i()*11,t=-.23+i()**3*(_*.71),r=i()<.78?0xffb46d:9231615;n.add(h*e+i()*2,t,g*e,r,1.4+i()*2.3)}}}let l=new D;l.setAttribute(`position`,new s(a,3)),l.setAttribute(`color`,new s(o,3)),l.setIndex(c);let u=new k(l,new M({vertexColors:!0,fog:!1}));u.name=`Olympic ridges`,e.add(u)}function en(e,t,n,r,i){let a=n+12+38*Math.cos(i),o=32+38*Math.sin(i);for(let i of[-1,1]){let s=r+5*i,c=i===1?rn:an;function l(t,n,r,i,a,o=c){e.box(o,(t+r)/2,(n+i)/2,s,Math.hypot(r-t,i-n),a,a,Math.atan2(i-n,r-t))}for(let r of[-1,1]){let i=n+r*12;e.box(X,i,2.08,s,6,2.3,2),l(i,2.6,n+r*9,32,1.45),l(i,13,n-r*9,31,.64,an),l(n+r*9,32,n+6,50,1.2),t.add(i,4,s,on,3.84)}l(n+6,50,n-21,32,.38,X),l(n-24,32,n+12,32,1.55),l(n+12,32,a,o,1.49),l(n+6,50,a,o,.41,X),l(n+6,50,(a+n+12)/2,(o+32)/2,.37,X),l(n+6,50,n+6,52,.54),l(n-13,14,n+13,14,1.14);for(let e of[n+5,n+10])l(e,31,e,19,.31,X);e.box(0xed343d,a,o,s,1.34,1.72,1.8),t.add(a,o+.89,s,0xff032c,6.1),t.add(n+6,52,s,0xff1234,4.6),t.add(n-23,33,s,0xff2135,4.4)}e.box(X,n-4,31.3,r,34,1.35,12),e.box(an,n+6,50,r,2,1.55,11),e.box(an,n+7.5,18.88,r,8,1,11),e.box(an,a,o,r,1.4,1.4,10.1),e.box(9909555,n-15,34.6,r,11,4.2,10.82),e.box(X,n-15,36.99,r,11.88,.76,11.4),e.box(on,n-15,35,r+5.48,7,.93,.14),e.box(X,n+3,29.6,r+5.6,4.34,3,2.7),e.box(0x98cee4,n+3,29.6,r+7,3.61,1.38,.26),t.add(n+3,28,r+7.2,0xffc672,5.73)}function tn(e,t){let n=new L;n.box(X,-216,-.7,-186,188,3.6,49),n.box(4478562,-216,.99,-186,188,.42,49.2);for(let e=0;e<24;e++){let r=-126-7.8*e;n.box(X,r,-1,-161.2,1.4,4,1.1),n.box(on,r,.7,-160.57,.81,.39,.37),t.add(r,.7,-160.3,on,2.62),e%3==0&&(n.box(X,r,7.5,-162,.41,13,.41),n.box(0xffda87,r,14,-162,2.5,.81,1),t.add(r,14,-161,0xffba5f,7));for(let t=0;t<1+e*11%3;t++){let i=[1065814,6959153,7876132,3891312][(e+t)%4];n.box(i,r,2.5+2.67*t,-183,7.68,2.56,3.3)}}en(n,t,-154,-171,1.12),en(n,t,-214,-170,.76),en(n,t,-277,-176,1.19);let r=n.mesh(e,!0);r.name=`South terminal`}function nn(e){let t=new T;t.name=`Elliott Bay`;let n=new he;$t(t,n),tn(t,n),n.attach(t);let r=Gt(t);return e.add(t),r(0),r}var X,rn,an,on,sn=e((()=>{j(),Qt(),ve(),I(),X=1057073,rn=0x9b342e,an=5318192,on=0xffc064}));function cn(e,t){return t.set(Z*Math.sin(e),un.y-Z*Math.cos(e),un.z)}function ln(){let e=0,n=0,r=-1,i=!1,a=new _,o=new _;function s(){e=n=0,r=-1,i=!1}function c(e,n,i){r>=0||(e.x=t.clamp(n,-5.7,6.25),e.z=t.clamp(i,-20,36))}function l(e){return r<0&&n===0&&Math.abs(e.x)<2.4&&e.z<-15.7}function u(e,t){return l(e)?(o.copy(e),r=t?mn/2:0,i=t,!0):!1}function d(e){r<0||(e.copy(o),r=-1,i=!1)}function f(t,o,s){let c=e*fn;if(r>=0){i=s,i||(r+=o);let e=r/mn;if(e>=1)d(t);else{let n=dn*hn(e,0,1);cn(n,a),t.copy(a),t.y-=1.06,t.z-=.55,c+=n}}else s?n=0:(n>0||t.z>-5)&&(n+=o/pn,n>=1&&(e=(e+1)%42,n=0)),c=(e+hn(n,0,1))*fn;return c}return{reset:s,constrain:c,board:u,leave:d,ready:l,advance:f,get aboard(){return r>=0},get moving(){return r>=0&&!i}}}var un,Z,dn,fn,pn,mn,hn,gn=e((()=>{j(),un=new _(0,27.2,-25),Z=24.6,dn=2*Math.PI,fn=dn/42,pn=4,mn=64,hn=t.smoothstep}));function _n(e,t,n,r,i,a=i){let o=n.clone().lerp(r,.5),s=r.clone().sub(n);e.box(t,o.x,o.y,o.z,i,s.length()+.035,a,Math.atan2(-s.x,s.y))}function vn(e){let t=[],n=[],i=[],a=new D,o=new r({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:{value:0}},vertexShader:`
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
        gl_FragColor=vec4(ink*(glow+core*.94)+vec3(1.,.83,.97)*core*(.22+.52*sweep),1.);
      }`}),c=new k(a,o);return c.name=`Wheel light ribbons`,e.add(c),{strip(e,r,a,o,s){let c=new _(e.y-r.y,r.x-e.x,0).normalize().multiplyScalar(a),l=new w(o);for(let a of[0,1,2,2,1,3]){let o=a%2?1:-1,u=(a<2?e:r).clone().addScaledVector(c,o);t.push(u.x,u.y,u.z),n.push(o,s),i.push(l.r,l.g,l.b)}},finish(){return a.setAttribute(`position`,new s(t,3)),a.setAttribute(`info`,new s(n,2)),a.setAttribute(`tint`,new s(i,3)),e=>o.uniforms.seconds.value=e}}}function yn(e){let t=new T;t.name=`Great Wheel rotor`,t.position.copy(un),e.add(t);let n=new L,r=new L,i=vn(t),a=(e,t,n)=>{let r=En*e/42;return new _(t*Math.sin(r),-t*Math.cos(r),n)};for(let e=0;e<42;e++){let t=En*e/42,o=a(e,Z,0);n.tube($,o.x,o.y,0,.095,3.76,0,Math.PI/2);for(let o of[-1,1]){let s=o*1.74,c=a(e,Z,s),l=a(e+1,Z,s),u=a(e+.5,Z-.44,s);_n(n,Q,c,l,.19),_n(n,Q,c,u,.09),_n(n,Q,l,u,.09),_n(n,Q,u,a(e+1.5,Z-.44,s),.11),_n(n,Q,a(e+.76,1.54,s),u,.095),_n(n,Q,a(e+.24,1.54,s),u,.095);let d=s+o*.13;i.strip(a(e,Z,d),a(e+1,Z,d),1.12,wn,t),e%2==0&&i.strip(a(e+.5,1.4,d),a(e+.5,Z-.44,d),.56,e%6?wn:0xff77d0,t),r.dot(Tn,c.x,c.y,s+.16*o,.27,.27,.18);for(let t=1;t<7;t++){let n=a(e+t/7,Z-.42,d);r.box(t%3==0?Cn:wn,n.x,n.y,n.z,.084,.084,.07)}}}for(let e of[-1,1])n.tube($,0,0,1.64*e,1.96,.5,0,Math.PI/2),r.tube(wn,0,0,1.91*e,1.78,.12,0,Math.PI/2);n.mesh(t),r.mesh(t,!0);let o=i.finish();return(e,n)=>{t.rotation.z=e,o(n)}}function bn(e){let t=new T;t.position.copy(un),e.add(t);let n=new L,r=new L,i=vn(t);n.tube(Q,0,0,0,.91,8.6,0,Math.PI/2);for(let e of[-1,1]){let t=e*3.7;for(let r of[-1,1]){let a=r*11.85;n.box($,a,-un.y-1.55,t,4.45,3.7,5.65),n.box(Q,a,-un.y+.2,t,3.9,.38,4.2),n.box($,a,-un.y+.59,t,2.3,.43,2.4);let o=new _(a,-un.y+.65,t),s=new _(0,0,t);_n(n,Q,o,s,1.08,1.12);for(let t of[-.41,.41]){let n=new _(t,0,e*.58);i.strip(o.clone().add(n),s.clone().add(n),.68,t*r<0?7793663:0xff6fab,0)}}n.tube($,0,0,t,1.7,1.24,0,Math.PI/2);for(let[n,i,a]of[[1.61,.68,wn],[1.42,.76,4723513],[1.25,.84,Tn],[1.15,.91,Cn]])r.tube(a,0,0,t+i*e,n,.1,0,Math.PI/2)}return n.mesh(t),r.mesh(t,!0),i.finish()}function xn(e){let t=new L,n=new L,r=new L;t.soft($,0,-2.59,0,2.64,.21,2.89),t.soft(Q,0,-2.45,0,2.52,.09,2.8),t.soft($,0,-.22,0,2.63,.21,2.94),t.tube(Q,0,-.08,0,.17,3.05,0,Math.PI/2),n.box(0xffd6a2,0,-.35,0,.53,.035,1.32);for(let e of[-1,1]){t.box(4204091,e*.94,-2.17,0,.53,.47,2.5),t.soft(9777989,e*.94,-1.9,0,.54,.11,2.5),t.box($,e*1.24,-1.88,0,.085,1.06,2.78),t.box(0xefaa73,e*1.18,-1.32,0,.06,.047,2.68),r.box(7593194,e*1.24,-.83,0,.02,1,2.71),n.box(wn,e*1.306,-2.55,0,.04,.078,2.83);for(let n of[-1,1])t.box(Q,e*1.21,-1.27,n*1.35,.082,2.32,.095),t.box($,e*1.18,-1.27,n*1.3,.058,2.32,.055);t.box($,0,-2.26,e*1.36,2.44,.35,.065),t.box(0xb96f4b,0,-2.085,e*1.36,2.42,.039,.077),r.box(7396588,0,-1.2,e*1.36,2.41,1.76,.02),n.box(wn,0,-2.55,e*1.43,2.6,.102,.041),n.box(0xff609f,0,-.23,e*1.48,2.54,.052,.03),n.box(Tn,0,-2.53,e*1.46,1.6,.038,.02)}let i=[t,n,r].map((t,n)=>{let r=t.mesh(new T,n!==0);n===2&&(r.material.transparent=!0,r.material.opacity=.045,r.material.depthWrite=!1);let i=new c(r.geometry,r.material,42);return i.name=[`Gondolas`,`Cabin lights`,`Windows`][n],i.frustumCulled=!1,e.add(i),i}),a=new _,o=new N;return e=>{for(let t=0;t<42;t++){cn(e+En*t/42,a),o.makeScale(.9,1,1).setPosition(a);for(let e of i)e.setMatrixAt(t,o)}for(let e of i)e.instanceMatrix.needsUpdate=!0}}function Sn(e){let t=yn(e),n=xn(e),r=bn(e);return(e,i)=>{t(e,i),n(e),r(i)}}var Q,Cn,$,wn,Tn,En,Dn=e((()=>{j(),I(),gn(),Q=7703713,Cn=0xf2ffff,$=1124410,wn=0xff2581,Tn=0xffbedf,En=Math.PI*2})),On,kn=e((()=>{On=`uniform float seconds;
varying vec3 local,n,eye;
varying vec2 st;
varying float kind;

float bead(vec2 p,float radius) {
  float d=length(p);
  float aa=.004+.42*fwidth(d);
  return 1.-smoothstep(radius-aa,radius+aa,d);
}

void main(){
  vec3 normal=normalize(n);
  float facing=abs(dot(normal,normalize(eye)));
  float rim=pow(1.-min(facing,1.),1.58);
  float lambert=.5+.5*dot(normal,normalize(vec3(-.52,.85,.18)));
  vec3 cream=vec3(1.,.92,.66);
  vec3 color;
  float alpha=.73+.25*rim;
  if(kind>19.){
    float s=abs(local.x)/11.9;
    vec3 violet=vec3(.22,.055,.69);
    vec3 lagoon=vec3(.09,.93,1.);
    color=mix(violet,lagoon,.04+.38*s+.27*abs(sin(st.y*6.283))+.06*local.z);
    float line=pow(abs(cos(6.283*st.y)),7.);
    float saddle=abs(abs(local.x)-2.4+local.y*.45);
    float shoulder=(1.-smoothstep(.23,1.5,saddle))*smoothstep(-.35,3.,local.y);
    vec2 cell=local.xy*vec2(.77,.88);
    cell.x+=.5*step(.5,fract(.5*cell.y));
    float stars=bead(fract(cell)-.5,.156);
    color=mix(color,cream,.65*line+.21*shoulder);
    color+=vec3(.75,.85,1.)*(.5*rim+stars*.83*smoothstep(.09,.31,s)+.5*shoulder);
    color+=vec3(.32,.81,.89)*pow(abs(cos(st.y*6.283)),2.);
    color+=vec3(.45,.16,.27)*exp(-1.1*abs(local.x));
    if(kind>20.5)color=mix(lagoon,cream,.28+.39*st.x+rim);
    alpha+=.11;
  }else if(kind>1.5 && kind<4.5){
    color=kind<2.5?mix(cream,vec3(1.,.4,.02),rim):kind<3.5?vec3(.07,.012,.125):vec3(1.);
    alpha=.99;
  }else{
    vec3 wine=vec3(.57,.025,.22);
    vec3 flame=vec3(1.,.195,.096);
    float mottling=.5+.23*sin(local.x*2.52+local.z*2.)+.25*cos(local.y*3.2-local.z*1.35);
    color=mix(wine,flame,.22+.83*lambert+.19*mottling);
    vec2 spots=local.xy*1.5;
    spots+=sin(spots.yx*1.655)*.19;
    float flecks=bead(fract(spots)-.5,.17)*smoothstep(.36,.72,mottling);
    color+=vec3(.41,.49,.116)*flecks;
    if(kind>4.5){
      float side=.64*sin(kind*6.92+st.x*6.7);
      vec2 p=vec2(fract(18.*st.x+5.*st.x*st.x)-.5,1.52*(abs(st.y-side)-.227));
      float cup=bead(p,.303)-.49*bead(p,.131);
      float underside=1.-smoothstep(.43,.64,abs(st.y-side));
      color=mix(color,vec3(1.,.39,.23),.64*underside);
      color=mix(color,cream,cup*.92);
      color+=vec3(.3,.07,.09)*st.x;
    }
    color+=rim*vec3(.57,.6,.53);
    color+=vec3(.27,.15,.07)*pow(max(0.,dot(normal,normalize(vec3(-.52,.68,.65)))),8.);
  }
  float line=local.y*3.2+.94*seconds;
  float scan=1.-(.17+.17*cos(6.283*line))*(1.-smoothstep(.17,.51,fwidth(line)));
  float shimmer=pow(max(0.,cos(6.283*(local.y*.139-.35*seconds))),52.);
  gl_FragColor=vec4(color*scan+vec3(.21,.18,.12)*shimmer,alpha);
}
`}));function An(e){let t=[];function n(e,n){let r=new Float32Array(n.attributes.position.count).fill(e);n.setAttribute(`part`,new x(r,1)),t.push(n)}function a(e,t,r,i=0){n(e,new l(1,e<2?32:14,e<2?20:10).scale(...r).rotateZ(i).translate(...t))}function o(e,t,r,a){let o=new S(t.map(e=>new _(...e))),s=new i(o,a,1,10),{position:c,normal:l,uv:u}=s.attributes,d=new _,f=new _;for(let e=0;e<=a;e++){let t=e/a;o.getPointAt(t,d);let n=r*(1-.977*t)**.77,i=o.getTangentAt(t);for(let t=0;t<=10;t++){let r=e*11+t;f.fromBufferAttribute(l,r).multiplyScalar(n).add(d),c.setXYZ(r,f.x,f.y,f.z),u.setY(r,l.getX(r)*i.y-l.getY(r)*i.x)}}n(e,s)}function s(n,i){let a=ge(t);a.computeBoundingSphere(),a.boundingSphere.radius+=4;let o=new r({transparent:!0,depthWrite:!0,uniforms:{seconds:e},vertexShader:`
        attribute float part;
        uniform float seconds;
        varying vec3 local,n,eye;
        varying float kind;
        varying vec2 st;
        void main(){
          vec3 p=position;
          local=p;
          st=uv;
          kind=part;
          if(part<.5){
            float breath=sin(1.59*seconds-.28*p.y);
            p.xz*=1.+.062*breath;
            p.y+=.24*breath;
          }else if(part>4.5 && part<18.){
            float phase=1.33*seconds-5.5*uv.x+part*2.39;
            float amount=smoothstep(.11,1.,uv.x);
            p+=amount*vec3(.78*sin(phase),.8*cos(phase),1.14*sin(phase*.97));
          }else if(part>19.){
            float wing=smoothstep(1.2,12.,abs(p.x));
            float phase=1.65*seconds-.21*abs(p.x)+.17*p.y;
            p.z+=3.57*wing*sin(phase);
            p.x*=1.-.115*wing*abs(sin(phase));
            if(part>21.5)p.x+=1.4*uv.x*uv.x*sin(1.31*seconds-5.*uv.x);
          }
          vec4 v=modelViewMatrix*vec4(p,1.);
          n=normalMatrix*normal;
          eye=-v.xyz;
          gl_Position=projectionMatrix*v;
        }`,fragmentShader:On}),s=new k(a,o);return s.name=i,n.add(s),s}return{add:n,oval:a,tendril:o,finish:s}}function jn(e,t){let{oval:n,tendril:r,finish:i}=An(t);[[[-1,1,-1],[-5,1,-.9],[-8.7,3.8,-1.1],[-8.1,7.9,0],[-6,8.7,.5],[-5,7,.9],[-6.1,6.1,1],[-6.9,7,1.2]],[[-2,.4,.1],[-5,-.9,.3],[-8.3,-1.2,1],[-12,1.2,.9],[-12.5,4.2,1.2],[-11.6,5.4,1.6],[-10.8,4.5,2]],[[-1,.2,1],[-4.7,-3,1.5],[-8.7,-4,1],[-11.2,-7.7,.1],[-9,-10.1,.7],[-7.1,-8.1,1.2],[-8.1,-6.8,2],[-9.1,-7.3,2.1]],[[-.47,.9,1.6],[-2.2,-4.2,2],[-4.45,-7.8,1.4],[-3.7,-11.6,1],[-1.4,-12.8,1.2],[.6,-11.4,2],[.1,-10.1,2.45],[-1.1,-10.2,2.7]],[[.54,.8,1.4],[.31,-3.6,2.3],[1.8,-6.2,3],[3.7,-9.3,2.4],[6.8,-11.2,1.8],[8.9,-9.9,1.1],[8.1,-8.3,.7],[7.1,-8.85,.4]],[[1.4,.1,.7],[3,-2.85,.8],[5.7,-5.2,.1],[10,-5.8,-.6],[12.4,-7.8,-.6],[12.7,-10.1,-1]],[[1.8,1.3,-1.1],[5,-.35,-1.7],[8,-1.85,-.6],[11.9,-.2,.35],[12.2,2.6,.98],[10.8,3.6,1.5],[9.5,2.2,1.5],[10.7,1.49,1.75]],[[1.7,1.5,-1.2],[5,1.7,-1.7],[7.3,4.3,-.2],[7.6,8.4,.1],[9.6,10.6,1],[11.6,10.4,1.5],[12,9,1.7],[10.9,8.4,2]]].forEach((e,t)=>r(5+t,e,1.52,42)),n(0,[.83,7,-.4],[4.14,5.73,3.42],-.23),n(1,[0,1.93,.31],[3.69,3.38,3.27]);for(let e of[-1,1])n(1,[2.64*e,2.61,2.18],[1.48,1.12,1.12],.19*e),n(2,[2.83*e,2.49,2.92],[1.01,.78,.7],.16*e),n(3,[2.84*e,2.5,3.46],[.81,.3,.2],.16*e),n(4,[2.83*e-.23,2.73,3.61],[.15,.15,.1]);let a=i(e,`Giant Pacific octopus`);return e=>{a.position.set(.25*Math.sin(e*.52),.72*Math.cos(e*.75),5.57),a.rotation.set(.04,.12*Math.sin(.51*e),.126+.054*Math.sin(e*.7),`YXZ`)}}function Mn(e,t){let{add:n,tendril:r,oval:i,finish:a}=An(t);n(20,new Oe((e,t,n)=>{let r=2*e-1,i=Math.abs(r),a=4.86-4.1*i**1.18-.78*Math.sin(i*3.142)**2,o=.75-3.69*(1-i)**1.38-2.27*Math.exp(-43*i*i),s=(a+o)*.5+(a-o)*.5*Math.cos(Nn*t),c=(.38+1.25*Math.exp(-28*i*i))*(1-i**5);n.set(11.9*r,s,-c*Math.sin(Nn*t)+.71*i*i)},54,20)),r(22,[[0,-3.9,0],[.34,-6.1,.55],[2.23,-9.4,.4],[2.41,-11.7,.74],[.71,-13,1.05]],.41,26);for(let e of[-1,1])r(21,[[1.53*e,3.73,.02],[1.99*e,4.97,.05],[1.83*e,6.19,-.15],[.98*e,6.54,-.21]],1.14,14),i(3,[2.63*e,3.79,.47],[.3,.25,.35]),i(4,[2.63*e,3.87,.79],[.1,.1,.08]);let o=a(e,`Pelagic manta ray`);return e=>{o.position.set(.48*Math.sin(.5*e),1.43+.7*Math.sin(.91*e),8.26),o.rotation.set(.08,-.47+.06*Math.sin(.78*e),-.61+.095*Math.cos(.61*e),`YXZ`)}}var Nn,Pn=e((()=>{j(),De(),ye(),kn(),Nn=2*Math.PI})),Fn,In=e((()=>{Fn=`uniform float seconds;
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
`}));function Ln(e,t){let n=[];for(let e=0;e<3;e++){let t=9-e*2;for(let r=0;r<t;r++){let i=2*Math.PI*(r/t+.043*e);n.push(new Oe((t,n,r)=>{let a=(10.6-2.6*e)*t,o=(n*2-1)*Math.sin(t*2.96)**.64*(3.15-e*.44),s=1.6+e*1.36+2.7*t+o**2*.18+Math.sin(3*t);r.set(Math.cos(i)*a-Math.sin(i)*o,Math.sin(i)*a+Math.cos(i)*o,s)},16,8))}}let i=new k(ge(n),new r({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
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
      }`}));i.name=`Puget Blooms petals`,e.add(i)}function Rn(e,t){let n=[],i=[[4,72,0,4847359],[6,46,1,0xff962e],[8,85,2,0xff4687],[10,52,0,5362175],[-4,65,2,0xfe4974],[-6,87,0,8360703],[-8,44,1,4521900],[-10,75,2,0xffae3f]];function a(e,t,r,a,o){let c=i.find(([t])=>t===e);if(!c)return o;let[,l,u,d]=c,f=Math.sign(e),p=t-f*a/2,m=new F(2,2,12,1),h=m.getAttribute(`position`),g=new w(d),_=[];for(let e=0;e<h.count;e++){let t=f*h.getX(e),n=h.getY(e),i=Math.min(1,Math.max(0,.5+1.5*t)),a=Math.max(0,-t-1/3)*18+3-4.5*Math.sin(i*Math.PI/2),o=Math.max(0,t-1/3)*18+3-4.5*Math.cos(i*Math.PI/2);h.setXYZ(e,p+f*a,l-22+20*n,r+o),_.push(g.r,g.g,g.b,u)}return m.setAttribute(`dye`,new s(_,4)),n.push(m),l}function o(){let i=new k(ge(n),new r({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
        attribute vec4 dye;
        varying vec4 ink;
        varying vec2 p;
        void main(){
          ink=dye;
          p=(uv*2.-1.)*vec2(1.,1.8);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:Fn}));i.name=`Outer waterfront lights`,e.add(i)}return{mount:a,finish:o}}var zn=e((()=>{j(),De(),ye(),In()})),Bn,Vn=e((()=>{Bn=`uniform float seconds;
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
`}));function Hn(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=1024,o.height=320;let s=o.getContext(`2d`);s.textAlign=`center`,s.shadowBlur=32,s.shadowColor=r,s.fillStyle=r,s.font=`900 154px Arial, sans-serif`,s.fillText(t,512,168,905),s.fillStyle=`#fff5ea`,s.font=`bold 60px monospace`,s.fillText(n,512,252,912);let c=new re(o);c.colorSpace=f;let l=new k(new F(a,a*320/1024),new M({map:c,transparent:!0,depthWrite:!1,blending:2,fog:!1}));l.position.set(0,i,.34),e.add(l)}function Un(e,t){e.name=`Offworld passage`;let n=we(),i=e=>new r({transparent:!0,depthWrite:e,blending:e?1:2,side:e?0:2,forceSinglePass:!0,uniforms:{seconds:t,grain:{value:n}},defines:e?{PLANET:1}:{},vertexShader:`
      varying vec3 local;
      varying float facing;
      void main(){
        local=position;
        vec4 p=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*normal),normalize(-p.xyz));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:Bn}),a=new k(new l(8.9,56,36),i(!0)),s=new k(new o(9,15,100),i(!1));s.renderOrder=1;let c=new T;c.position.z=8.3,c.scale.set(.92,.92,.54),c.rotation.z=.36,s.rotation.x=1.34,c.add(a,s),e.add(c),Hn(e,`OFFWORLD`,`F R E E   P A S S A G E`,`#ff7851`,-15,31);let u=new L;for(let e of[9.8,10.4])u.shape(new ae(e,.095,4,64),0xff733e,0,0,.25);for(let e=0;e<48;e++){let t=Math.PI*e/24;u.box(0xffbe8a,11.3*Math.sin(t),11.3*Math.cos(t),.25,.14,e%4?.39:1,.15,-t)}return u.mesh(e,!0),Wn(e,32,0xff5023),e=>{s.rotation.x=1.34+.11*Math.sin(e*.24)}}function Wn(e,t,n){let i=new k(new F(t,t),new r({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:new w(n)}},vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,.47*(1.-smoothstep(.09,1.,dot(p,p))));
      }`}));i.position.z=.18,e.add(i)}function Gn(e,t){let n=new T;n.name=`Reef projector`,n.position.set(-6.32,7.17,1.25),n.rotation.y=Math.PI/2,e.add(n);let r=new L,i=new L;r.box(2967380,0,0,.84,.32,.24,2.18),r.tube(1587785,0,.14,1.78,.68,.23),i.tube(7273727,0,.28,1.78,.59,.06);for(let e of[.78,1.07])i.shape(new ae(e,.024,4,48),0x9cfbff,0,.41,1.78,1,1,1,0,Math.PI/2);r.mesh(n),i.mesh(n,!0);let a=fe(t);return a.scale.setScalar(1.34),n.add(a),e=>{a.position.set(0,3.02+.16*Math.sin(e*1.24),1.78),a.rotation.y=e*.17}}function Kn(e,t){let n=Rn(e,t),r=[Gn(e,t)];function i(i,a,o,s,c,l){function u(t,n=1){let r=new T;return r.position.set(o,t,s),r.rotation.y=Math.PI,r.scale.setScalar(n),e.add(r),r}if(i===0&&Math.abs(a)===2){let e=a>0,n=u(e?49:47);n.name=e?`Puget Blooms`:`Manta`;let i=e?0xff2471:0xff8922;Wn(n,29,i);let o=new L;o.shape(new ae(10.9,.12,5,72),i,0,0,.34);for(let e of[-1,1])o.box(i,e*13,-1,.36,.19,30,.12);return o.mesh(n,!0),e?(Ln(n,t),Hn(n,`BLOOMS`,`P U G E T   S O U N D`,`#ff4c8a`,-15.4,24)):(r.push(Mn(n,t)),Hn(n,`MANTA`,`N I G H T   C L U B`,`#ffad4e`,-15.4,25)),{w:30,h:e?67:65}}if(i===1&&a===0){let e=u(46,1.27);return Wn(e,34,0xe92746),r.push(jn(e,t)),{w:36,h:77}}if(i===0&&a===1)return r.push(Un(u(34),t)),{w:33,h:57};if(i===0&&a===-1){let e=u(27,1.55);return e.position.z-=.65,r.push(oe(e,1.93)),Wn(e,19,2617087),{w:32,h:44}}if(i===1&&Math.abs(a)===2){let e=u(55),t=a>0;e.name=t?`Luna Hotel`:`Tideline Ferries`;let n=t?`#ff4579`:`#69e5ff`,r=new T;r.rotation.z=t?-Math.PI/2:Math.PI/2,e.add(r),Hn(r,t?`LUNA`:`TIDELINE`,t?`H O T E L`:`F E R R I E S`,n,0,38);let i=new L;for(let e of[-1,1])for(let n=-6;n<=6;n++)i.box(t?0xff3075:5692927,e*6.5,n*2.86,.33,.19,2.58,.12);i.mesh(e,!0);let o=new T;return o.scale.y=2.8,e.add(o),Wn(o,16,t?0xfc2367:2075903),{w:c,h:Math.max(l,83)}}return{w:c,h:i===0?n.mount(a,o,s,c,l):l}}return{tower:i,finish:n.finish,update(e,t){for(let n of r)n(e,t)}}}var qn=e((()=>{j(),le(),Pn(),zn(),de(),I(),Ee(),Vn()}));function Jn(e){return e<8?Math.floor(e/2)*384:1536+Math.floor((e-8)/2)*84}function Yn(){let e=document.createElement(`canvas`);e.width=1024,e.height=1792;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`;let n=72,r=()=>((n=Math.imul(n,1664525)+0x3c6ef35f)>>>0)/4294967296;Qn.forEach(([e,n],i)=>{t.save(),t.translate(i%2*512,Jn(i));let a=`#`+n.toString(16);if(t.fillStyle=`#131c28`,t.fillRect(0,0,512,84),t.strokeStyle=a,t.lineWidth=3,t.strokeRect(8,8,496,68),t.shadowColor=a,t.shadowBlur=13,t.font=i%3==0?`bold 51px Georgia`:`900 49px Arial`,t.fillStyle=`#fff2d4`,t.fillText(e,256,46,463),i>=8){t.restore();return}t.shadowBlur=0;let o=t.createLinearGradient(0,85,0,384);o.addColorStop(0,`#27192d`),o.addColorStop(.34,i%3==2?`#337e8b`:`#af643f`),o.addColorStop(1,`#281b25`),t.fillStyle=o,t.fillRect(0,86,512,298);for(let e=0;e<3;e++){let n=227+65*e;t.fillStyle=`#241626`,t.fillRect(0,n,512,9),t.fillStyle=a,t.fillRect(0,n+1,512,2);let o=[29,7,8,14][i%4];for(let e=0;e<o;e++){let s=(e+.5)*512/o,c=28+24*r();if(t.fillStyle=[`#332839`,`#663932`,`#2a4847`,`#b87a45`,`#211e2b`][Math.floor(5*r())],i%4==0)t.fillRect(s-7,n-c,14,c),t.fillStyle=`#d2a76c`,t.fillRect(s-6,n-c+9,12,3);else if(i%4==1){t.fillRect(s-14,n-29,28,29);for(let e=0;e<18;e++)t.fillStyle=e%2?a:`#2a5142`,t.beginPath(),t.arc(s+39*(r()-.5),n-24-26*r(),3+5*r(),0,2*Math.PI),t.fill()}else i%4==2?(t.fillRect(s-26,n-54,52,54),t.fillStyle=r()>.4?a:`#f48a48`,t.beginPath(),t.arc(s,n-27,17,0,2*Math.PI),t.fill(),t.fillStyle=`#172033`,t.fillRect(s-4,n-31,8,8)):(t.fillRect(s-13,n-c,26,c),t.fillStyle=`#df9756`,t.fillRect(s-9,n-c-6,18,6),t.fillRect(s-11,n-.69*c,22,c*.46))}}for(let e of[82,256,430])t.fillStyle=`#272737`,t.fillRect(e-2,86,4,47),t.fillRect(e-25,126,50,14),t.shadowColor=`#fdb262`,t.shadowBlur=25,t.fillStyle=`#fff1cc`,t.fillRect(e-19,140,38,7),t.shadowBlur=0;t.restore()});let i=new re(e);return i.colorSpace=f,i}function Xn(e,t,n){let r=t.box.bind(t),i=n.box.bind(n),a=[],o=[],c=[],l=1779504,u=0xb0744a,d=4609124;function f(e,t,n,r,i,s,l,u=!1){let d=a.length/3;for(let c of[-.5,.5])for(let d of[-.5,.5])a.push(t+s*d*Math.cos(i),n+l*c,r-s*d*Math.sin(i)),o.push((e%2*512+256+506*d)/1024,1-(Jn(u?e:e%8)+(u?42-79*c:235-290*c))/1792);c.push(d,d+1,d+3,d,d+3,d+2)}for(let e of[-1,1]){let t=e>0?[2,4,3,0,11,5,13]:[7,1,6,8,12,10,9];for(let n=0;n<7;n++){let a=t[n],o=Qn[a][1],s=57.5+7*n,c=[0,2,4,4,5.4,7,8][n],p=c+4.75+n%2*.38;r(n%2?4928561:3161417,e*13.46,p*.5-.03,s,6.53,p+.06,6.99),r(l,e*13.46,p+.16,s,6.7,.32,7),r(d,e*10.13,c+2.01,s,.28,4,6.75),r(l,e*10.04,c+1.93,s,.16,3.55,6.5),f(a,e*9.94,c+1.77,s,-e*Math.PI/2,5.93,2.54),f(a,e*9.5,c+3.65,s,-e*Math.PI/2,5.88,.88,!0),r(l,e*9.92,c+3.66,s,.76,1,6.08),r(u,e*9.84,c+4.21,s,1.06,.105,6.58),i(o,e*9.47,c+3.16,s,.085,.048,6.12),r(l,e*9.85,c+.43,s,.47,.125,6.4),r(u,e*9.81,c+1.21,s,.24,.066,6.1);for(let t=-3;t<=3;t++)r(l,e*9.89,c+1.81,s+t*.99,.15,2.85,.083);for(let t of[-1,1])r(u,e*9.88,c+1.74,s+t*3.15,.31,3.4,.137),r(l,e*9.81,c+1.74,s+t*.62,.22,3.29,.077);if(r(l,e*9.91,c+.3,s,.48,.44,1.2),n>0){r(d,e*9.66,c-.074,s,1.26,.188,6.98),r(u,e*9.09,c+.889,s,.079,.066,6.93),r(l,e*9.09,c+.46,s,.049,.045,6.93);for(let t=-3;t<=3;t++)r(l,e*9.09,c+.447,s+t*1.14,.047,.912,.046);for(let t of[-1,1])r(l,e*9.63,c+.889,s+t*3.42,1.1,.066,.078),r(d,e*9.99,c*.5,s+2.92*t,.071,c,.085),r(l,e*9.67,c-.605,s+t*2.789,.865,.915,.203);i(o,e*9.26,c-.19,s,.105,.062,4.72);for(let t=0;t<4;t++)r(d,e*10.06,c-.5-t*.186,s,.369,.05,4.05)}if(r(l,9.59*e,c+3.84,s+3.27,.98,.09,.12),r(l,9.14*e,c+3.53,s+3.27,.097,.64,.096),r(u,9.14*e,c+3.17,s+3.27,.275,.126,.31),i(0xffce8c,9.14*e,c+2.954,s+3.27,.179,.318,.195),r(l,9.14*e,c+2.78,s+3.27,.221,.057,.251),n===0){f(a,e*13.46,1.81,53.968,Math.PI,5.83,2.68),r(l,13.46*e,3.71,53.75,6.27,1.24,.59),f(a,13.46*e,3.71,53.44,Math.PI,5.95,1.02,!0),i(o,13.46*e,3.03,53.55,6.13,.056,.17);for(let t=-3;t<=3;t++)r(l,13.46*e+t*.976,1.6,53.924,.086,3.14,.131);r(u,13.46*e,1.34,53.88,6.07,.076,.119)}}}let p=new D;p.setAttribute(`position`,new s(a,3)),p.setAttribute(`uv`,new s(o,2)),p.setIndex(c);let m=new k(p,new M({map:Yn()}));m.name=`Hillclimb shop windows`,e.add(m)}function Zn(e){let t=new g(0);be(e,t);let n=[],i=Kn(e,t),a=new c(new ne,me(e,t),1600),o=new N,s=new w,l=0,u=57,m=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<7;e++)for(let t=-10;t<=10;t++){let r=e===0&&Math.abs(t)===1?4*t:0,c=t*39+m()*6-r,u=78+e*42+m()*8,d=19+m()*16,f=21+m()*14,p=12+e*11+(e>0?110:20)*m()**2,{w:h,h:g}=i.tower(e,t,c,u-f/2,d,p),v=m(),y=m();function b(e,t,n,r,i,d=0){a.setMatrixAt(l,o.makeScale(t,n,r).setPosition(c+d,e,u)),a.setColorAt(l++,s.setRGB(i,v,y))}if(e===0&&t===0)for(let e of[-1,1]){let t=13.56*e,r=g+e*1.4;b(r*.5,6.5,r,f,0,t-c),b(r+.2,6.65,.42,f+.11,1,t-c),b(r+1.35,4.03,2.41,f*.56,.5,t-c),b(r*.5,.22,r,f+.34,1,t-c-e*2.91),n.push(new _(t,r+3.5,u-f*.36))}else{if(e===0&&Math.abs(t)===2)for(let e of[-1,1])n.push(new _(c+h*.36*e,g+3.5,u-f*.34));b(g*.5,h,g,f,0),b(g+.2,h+.1,.42,f+.1,1),b(g+2,h*.54,3.7,f*.62,.5),t%3==0&&(b(g+6,.21,10,.21,.5),b(g+11,.69,.69,.69,1));for(let e of[-1,1])b(g*.73,.28,g*.54,f+.32,1,e*h*.48)}}i.finish(),a.count=l,a.name=`Downtown waterfront`,e.add(a);let h=new L,v=new L,y=2505802;for(let{x:e,y:t,z:r}of n){h.tube(y,e,t-1.7,r,.95,3.4);for(let n of[-.25,-1.05])v.tube(0xff945f,e,t+n,r,.99,.14)}St(e,t,n),Xn(e,h,v),h.box(y,-2.5,-.33,11.5,19,.65,65),h.box(1517109,0,-2.005,222,840,4,356);for(let e=-190;e<=190;e+=5)Math.abs(e)<9||(h.box(y,e,1.54,45,.13,3.2,.13),v.box(0xffb065,e,3.21,45,.4,.22,.4));for(let e=0;e<=13;e++)for(let t of[-11.8,6.8])h.tube(y,t,-2.08,-20.5+e*4.9,.29,3.48),h.tube(0xc9764a,t,-.87,-20.5+e*4.9,.317,.15);for(let e=-11;e<=6;e+=2)h.tube(y,e,-2.1,-20.71,.24,3.6);h.box(y,0,-.09,-22.21,3.76,.23,2.56);for(let e of[-1,1]){for(let t=0;t<4;t++)h.tube(y,e*1.78,.56,-20.95-t*.79,.06,1.12);v.box(0xff9a64,e*1.78,1.13,-22.12,.09,.056,2.52),h.box(y,e*1.67,1.57,-20.73,.2,3.14,.21),v.box(0xe74670,e*1.67,1.74,-20.6,.065,2.45,.042);for(let t=0;t<6;t++)v.box(0xffc88a,e*1.41,.018,-21.19-t*.403,.27,.012,.07)}h.box(y,0,3.1,-20.73,3.73,.66,.26);let b=document.createElement(`canvas`);b.width=1024,b.height=192;let x=b.getContext(`2d`);x.fillStyle=`#111b27`,x.fillRect(0,0,1024,192),x.textAlign=`center`,x.fillStyle=`#ffb390`,x.font=`bold 42px monospace`,x.fillText(`P I E R   5 7     /     B O A R D I N G`,512,53),x.shadowColor=`#ff2a94`,x.shadowBlur=19,x.fillStyle=`#fff8df`,x.font=`900 102px sans-serif`,x.fillText(`GREAT WHEEL`,512,159);let S=new re(b);S.colorSpace=f;let C=new k(new F(3.63,.66),new M({map:S}));C.position.set(0,3.1,-20.58),e.add(C),h.mesh(e),v.mesh(e,!0);let T=new p,E=new F;T.setIndex(E.index),T.setAttribute(`position`,E.getAttribute(`position`)),T.setAttribute(`seed`,new d(Float32Array.from({length:25600},m),4)),T.instanceCount=6400;let D=new k(T,new r({uniforms:{seconds:t,aboard:{value:!1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));return D.name=`rain`,D.frustumCulled=!1,e.add(D),(e,n,r)=>{i.update(e,r),t.value=e,D.material.uniforms.aboard.value=n}}var Qn,$n=e((()=>{j(),Tt(),qn(),I(),_e(),Qn=[[`SOUND BOOKS`,0xffad62],[`RAIN CITY BLOOMS`,0xff518c],[`HARBOR VINYL`,5436634],[`NIGHT BAKERY`,0xff7956],[`PIKE TEA CO.`,7791249],[`ORCHID LAB`,6019834],[`SONIC ARCHIVE`,0xd395f5],[`MOONLIGHT CAFÉ`,0xffb767],[`TIDE PRINT SHOP`,0xf1ae54],[`MOSS & FERN`,6677654],[`GLASS PLATE`,0xf09ac0],[`ORCHARD CELLARS`,0xe6a7fc],[`SALT & SPICE`,0xff8c55],[`SUNRISE FLORIST`,0xf8729a]]})),er,tr=e((()=>{er=`uniform sampler2D grain;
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
  vec3 pink = vec3(1.,.009,.214) * (.12*exp(-radius*.28)+1.4*exp(-radius*2.1));
  pink += vec3(.85,.47,.75)*exp(-radius*6.);
  pink *= smoothstep(0.,4.,wheelDepth);
  float shipDepth = point.z + 90.5;
  vec2 ship = point.xy + ray.xy * (shipDepth/forward) - vec2(ferry,7.15);
  float windows = exp(-.56*abs(abs(ship.y)-1.65)) * (1.-smoothstep(25.,32.,abs(ship.x)));
  vec3 amber = vec3(1.18,.5,.095) * windows * smoothstep(0.,6.,shipDepth);
  return (pink + amber) * visible;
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
  float film = field(p*vec2(3.1,1.85))+.25*(fleck-.5)+.14*(grit-.5);
  float wet = smoothstep(.22,.69,film);
  float ring = rain(p)*wet*(1.-smoothstep(3.,14.,distanceToEye));
  float grainLight = .44+.43*stain+.51*streak+.25*(grit-.5);
  vec2 rough = vec2(streak-.5, fleck-.5+.64*(grit-.5)+ring);
  rough *= vec2(.023,.083)*(1.07-.77*wet);
  rough.y += (stain-.5)*.009;
  vec3 light = reflected(rough,vec2(.0018,.006+.021*abs(grit-.5)));
  float gloss = (.28+.68*wet)*(1.-.69*eye.y);
  vec3 color = vec3(.029,.018,.015)*grainLight + vec3(.006,.012,.018)*(.85-.38*wet);
  color += light*gloss*(.63+.76*grit);
  float arcade = exp(-.78*abs(p.x+6.5))*smoothstep(-15.,-10.,p.y);
  color += vec3(.35,.103,.018)*arcade*(.49+fleck)*grainLight;
  color += vec3(.09,.003,.019)*exp(-.16*(p.y+21.))*(.45+wet);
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
`}));function nr(e){let t=e?128:176,n=new F(2,2,t,t),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=-r.getY(e);r.setXYZ(e,23*t+42*t**3+840*t**11,-2.2,11+48*n+29*n**3+840*n**13)}return n}function rr(e,n,i){let a=new A(1,1);i.addEventListener(`abort`,()=>a.dispose(),{once:!0});let o=new C,s=1.18,c={grain:{value:we()},mirror:{value:a.texture},seconds:{value:0},ferry:{value:qt(0)},framing:{value:new h(1/s,1)}};function l(t,n){let i=new r({uniforms:c,defines:n===`bay`?{SEA:1}:{},vertexShader:ir,fragmentShader:er}),a=new k(t,i);return a.name=n,e.add(a),a}let d=l(new F(19,65),`deck`);d.rotation.x=-Math.PI/2,d.position.set(-2.5,0,11.5);let f=l(nr(n),`bay`);f.renderOrder=1;let p=new y,m=new u,g=new u;function _(e){o.copy(e,!1),o.position.y*=-1,o.rotation.x*=-1,o.zoom/=s,o.updateMatrixWorld(),o.updateProjectionMatrix(),p.setComponents(0,1,0,-.004).applyMatrix4(o.matrixWorldInverse),m.set(p.normal.x,p.normal.y,p.normal.z,p.constant),g.set(Math.sign(m.x),Math.sign(m.y),1,1).applyMatrix4(o.projectionMatrixInverse),m.multiplyScalar(2/m.dot(g));let t=o.projectionMatrix.elements;t[2]=m.x,t[6]=m.y,t[10]=m.z+1,t[14]=m.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert()}let v=-1/0;return function(r,i,s,l,u=!0){if(c.seconds.value=s,c.ferry.value=qt(s),c.framing.value.y=1/i.aspect,!u)return;if(i.rotation.x>=t.degToRad(i.fov/2)){v=-1/0;return}if(!l&&s>=v&&s-v<.1)return;v=s;let{width:p,height:m}=r.domElement,h=Math.min(.78,(n?640:1024)/Math.max(p,m));a.setSize(Math.max(1,Math.round(p*h)),Math.max(1,Math.round(m*h))),_(i);let g=r.getRenderTarget(),y=e.getObjectByName(`rain`),b=y?.visible,x=d.visible,S=f.visible;y&&(y.visible=!1),d.visible=f.visible=!1;try{r.setRenderTarget(a),r.render(e,o)}finally{r.setRenderTarget(g),d.visible=x,f.visible=S,y&&(y.visible=!!b)}}}var ir,ar=e((()=>{j(),Qt(),Ee(),tr(),ir=`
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
`}));function or(e){let t=e.createBuffer(2,ur*5,ur);for(let e=0;e<2;e++){let n=t.getChannelData(e),r=0;for(let e=0;e<n.length;e++){let t=dr();r+=.045*(t-r),n[e]=.19*t+1.4*r}for(let e=0;e<520;e++){let e=Math.floor(Math.random()*n.length),t=.51*Math.random()**4;for(let r=0;r<410;r++)n[(e+r)%n.length]+=dr()*t*(1-r/410)**3}}return t}function sr(e){let t=e.createBuffer(1,ur*13,ur),n=t.getChannelData(0),r=0,i=0;for(let e=0;e<n.length;e++){let t=dr();r+=.036*(t-r),i+=.26*(t-i),n[e]=.68*r+.09*i}for(let e of[.2,2.5,5.6,7.1,10.5]){let t=.65+Math.random()*.55,a=ur*(1.7+Math.random()*1.6),o=Math.round(e*ur);for(let e=0;e<a;e++){let s=e/a,c=Math.min(1,s*7)*(1-s)**2*t,l=dr();r+=.05*(l-r),i+=.39*(l-i),n[(o+e)%n.length]+=c*(r*1.7+i*.48)}}return t}function cr(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=[];function r(t,r,i,a){let o=e.createGain();o.gain.value=0;let s=e.createBufferSource();return s.buffer=t,s.loop=!0,s.playbackRate.value=r,s.connect(o).connect(a),s.start(0,i),n.push(s),o.gain}function i(){let n=e.createStereoPanner();return n.connect(t),n}let a=sr(e),o=[-12,7].map((e,t)=>{let n=i();return{x:e,pan:n.pan,volume:r(a,t?1.07:.93,t*5.3,n)}}),s=e.createBiquadFilter();s.type=`lowpass`,s.connect(t);let c=r(or(e),1,0,s),l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=410,l.Q.value=.72,l.connect(t);let u=r(a,1.38,1.8,l),d=e.createOscillator();d.type=`triangle`,d.frequency.value=87;let f=e.createGain();f.gain.value=0,d.connect(f).connect(t),d.start();let p=new AbortController,m=[[-6.2,5.8,25],[1.67,3.1,-20.73]].map(([t,n,r])=>{let a=e.createGain();a.gain.value=0;let o=e.createBiquadFilter();o.type=`lowpass`;let s=i();return a.connect(o).connect(s),{x:t,y:n,z:r,gain:a,tone:o,pan:s}}),h=-1/0,g=pe(e,m.map(e=>e.gain),p.signal,()=>h),_=i(),v=e.createGain();v.connect(_);let y=new Set;function b(t,n,r,i,a,o=!1){let s=e.createOscillator(),c=e.createGain();return s.connect(c).connect(t),s.frequency.value=n,c.gain.setValueAtTime(0,r),o?c.gain.linearRampToValueAtTime(i,r+.007):(s.type=`triangle`,s.frequency.setValueAtTime(n*.974,r),s.frequency.linearRampToValueAtTime(n,r+.19),c.gain.linearRampToValueAtTime(i,r+.27),c.gain.linearRampToValueAtTime(i*.85,r+a*.62)),c.gain.exponentialRampToValueAtTime(1e-5,r+a),y.add(s),s.onended=()=>y.delete(s),s.start(r),s.stop(r+a),s}function x(t){t>g.next-4&&t<g.next+7&&(t=g.next+7),h=t,b(v,110,t,.062,2.9);let n=b(v,164.6,t+.076,.042,3.1);n.onended=()=>{y.delete(n)&&x(e.currentTime+49+Math.random()*17)}}function S(){for(let e of y)e.stop();y.clear(),h=-1/0}let C,w=NaN,T=NaN,E=NaN,D=NaN;function O(){S(),g.reset(),x(e.currentTime+11),C=void 0}function k(n,r,i){let{x:a,y:l,z:p}=n.position,h=n.rotation.y,g=e.currentTime,y=(e,t)=>(e*Math.cos(h)-t*Math.sin(h))/Math.max(1,Math.hypot(e,t)),x=(i===void 0?55:qt(i))-a,S=-100-p;if(_.pan.setTargetAtTime(.64*y(x,S),g,.1),v.gain.setTargetAtTime((r?.74:1)/(1+(Math.hypot(x,S)/230)**2),g,.22),C===r&&a===w&&l===T&&p===E&&h===D)return;w=a,T=l,E=p,D=h,C===!1&&r&&(b(t,698,g,.054,1.28,!0),b(t,1412,g,.023,.73,!0),b(t,1894,g,.01,.42,!0)),C=r;let O=Math.max(0,Math.min(1,(l-1.62)/49));for(let e of o){let t=Math.hypot(e.x-a,Math.min(0,p+21),l+2.2);e.pan.setTargetAtTime(.77*y(e.x-a,Math.max(0,-21-p)),g,.085),e.volume.setTargetAtTime((r?.36:.82)/(1+t/12),g,.25)}for(let e of m){let t=e.x-a,n=e.z-p,i=Math.hypot(t,e.y-l,n),o=1/(1+(i/53)**2),s=(t*Math.cos(h)-n*Math.sin(h))/Math.max(1,i);e.pan.pan.setTargetAtTime(.77*s,g,.085),e.gain.gain.setTargetAtTime((r?.31:.38)*o,g,.17),e.tone.frequency.setTargetAtTime((r?4300:8e3)*(.58+.42*o),g,.17)}s.frequency.setTargetAtTime(r?1650:7300,g,.2),c.setTargetAtTime(r?.17:.29,g,.18),u.setTargetAtTime(r?.32+.57*O:0,g,.54),f.gain.setTargetAtTime(r?.021:0,g,.36),d.frequency.setTargetAtTime(87+15*O,g,.45)}O(),t.gain.setTargetAtTime(.83,e.currentTime,.055);function ee(){if(!p.signal.aborted){t.disconnect(),p.abort(),g.reset(),S(),d.stop();for(let e of n)e.stop()}}return{update:k,reset:O,dispose:ee}}function lr(){return ke(cr)}var ur,dr,fr=e((()=>{ce(),Qt(),ur=24e3,dr=()=>Math.random()-.5}));async function pr(e,t,r){let i=new E;i.fog=new a(1266026,.0034);let o=new b(9820671,1.3);o.position.set(-4,10,6);let s=new ie(0xff267f,105,31);s.position.set(0,7,-21),i.add(o,s,new n(0xaadfff,7688824,1.7)),r.throwIfAborted();async function c(){await new Promise(requestAnimationFrame),r.throwIfAborted()}let l=Sn(i);await c();let u=nn(i);await c();let d=Zn(i);await c();let f=Dt(i),p=rr(i,e,r);await c();let m=Ye(i),h=ut(i),g=document.querySelector(`h1`);await c();let v=Me(i),y=We(i),x=Se(i,new _,[{x:-4.72,z:22,yaw:-1.4,height:1.02,coat:2572390,accent:0xf35944,gear:`umbrella`},{x:-4.43,z:20.21,yaw:-.94,height:.94,coat:0x9f4331,accent:0xffac45,gear:`pack`},{x:4.87,z:18.21,yaw:1.8,height:1.03,coat:4613498,accent:1154720,gear:`umbrella`},{x:5.07,z:16.42,yaw:1.81,height:.96,coat:0xd78737,accent:0xc24a32,gear:`phone`},{x:-2.64,z:7.25,yaw:-1.97,height:1.05,coat:3760222,accent:0xf09131,gear:`umbrella`,walk:[0,9.54,7.2]},{x:-4.76,z:9.04,yaw:-1.5,height:.98,coat:7881306,accent:0xace2e4,gear:`cap`},{x:3.67,z:-10,yaw:1.39,height:1,coat:8923462,accent:2666184,gear:`pack`,walk:[0,13,2]},{x:-4.32,z:-6.5,yaw:-2,height:1.01,coat:3302243,accent:0xd23569,gear:`umbrella`},{x:-4.62,z:-8.29,yaw:-.73,height:.93,coat:6769987,accent:0xe0a458,gear:`cap`},{x:-3.99,z:-17,yaw:2.85,height:1.01,coat:2311259,accent:0xc14b28,gear:`phone`},{x:4.96,z:-17.73,yaw:2.8,height:1,coat:9911606,accent:0xfc9d3b,gear:`umbrella`}]),S=new URLSearchParams(location.search).get(`omit`)!==`reflection`,C=ln(),w=lr(),T=matchMedia(`(prefers-reduced-motion: reduce)`);T.addEventListener(`change`,t,{signal:r});let D=document.querySelector(`#board`),O=document.querySelector(`#leave`),k=document.querySelector(`.place p`),ee=D.querySelector(`span`),te=new _,A,j=0,M=0,ne=0,N=!1,re=()=>document.body.classList.contains(`clean`);function P(){A&&!D.hidden&&!re()&&C.board(A.position,T.matches)&&(M=A.rotation.x,ne=A.rotation.y,A.rotation.set(T.matches?-.33:-.18,T.matches?-.43:0,0,`YXZ`),D.hidden=!0,t())}function F(){A&&C.aboard&&(C.leave(A.position),O.hidden=!0,t())}Ce(D,P,r),Ce(O,F,r),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.ctrlKey||e.metaKey||(e.code===`KeyE`&&!re()&&(C.aboard?F():P()),e.code===`Escape`&&F())},{signal:r});function ae(){C.reset(),j=0,N=!1,D.hidden=O.hidden=!0,w.reset()}function oe(e,t){A=e,T.matches||(j+=t),C.aboard||(e.position.y=1.62+Be(e.position.z));let n=C.advance(e.position,t,T.matches);N&&!C.aboard&&e.rotation.set(M,ne,0,`YXZ`),N=C.aboard,e.updateMatrixWorld(),te.set(0,1.56,-22).project(e);let r=C.ready(e.position)&&Math.abs(te.x)<.96&&Math.abs(te.y)<.96&&te.z>-1&&te.z<1;D.hidden===r&&(D.hidden=!r),O.hidden===N&&(O.hidden=!N);let i=T.matches?`View from the top`:`Ride the Great Wheel`;ee.textContent!==i&&(ee.textContent=i),document.body.classList.toggle(`counter`,r||N);let a=!N&&e.position.z>44,o=a?`Pike Hillclimb`:`Pier 57`;g.textContent!==o&&(g.textContent=o);let s=a?e.position.z>70?`23:54   /   WESTERN AVENUE`:`23:55   /   ALASKAN WAY`:e.position.z<0?`23:56   /   GREAT WHEEL`:`23:56   /   ELLIOTT BAY`;return k.textContent!==s&&(k.textContent=s),l(n,j),u(j),f(j),m(j),v(j),y(e,j,T.matches),h(j),x(j,0,e),d(j,N,T.matches),w.update(e,N,j),!T.matches||C.moving}return{scene:i,sound:w,update:oe,reset:ae,constrain(e,t,n){!C.aboard&&!Ve(e,t,n)&&C.constrain(e,t,n)},reflect(e,t,n){p(e,t,j,n,S)}}}e((()=>{ze(),Ge(),it(),Ue(),_t(),j(),Te(),Mt(),sn(),xe(),Dn(),$n(),ar(),gn(),fr()}))();export{pr as pier};