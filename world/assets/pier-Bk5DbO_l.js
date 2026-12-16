import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$t as t,A as n,Bt as r,C as i,Ct as a,Ft as o,I as s,Jt as c,Kt as l,L as u,M as d,Mt as f,N as p,Nt as m,Pt as h,Qt as g,R as _,St as v,Vt as y,Zt as b,_ as x,_t as S,at as C,b as w,c as ee,f as T,k as E,l as D,m as te,ot as O,qt as ne,r as k,rt as A,s as j,st as M,tn as N,u as P,vt as re,wt as ie,xt as ae,y as oe}from"./three-DE54I65m.js";import{a as se,c as ce,i as le,l as ue,n as de,o as fe,r as pe,s as me}from"./holograms-k_laoZ2h.js";import{r as he,t as F}from"./stallProps-B-INZgEz.js";import{a as ge,c as _e,i as ve,n as ye,r as be,s as xe,t as Se}from"./skyline-CxFOESmK.js";import{a as Ce,i as we,o as Te,r as Ee}from"./index-BuJQHkBx.js";import{n as De,t as Oe}from"./shoppers-CF_oO62h.js";import{a as ke,i as Ae,n as je,o as I,r as Me,s as Ne,t as Pe}from"./ferry-whale-8tc88bwe.js";import{n as Fe,t as Ie}from"./work-lights-DPuunU0-.js";import{n as Le,t as Re}from"./ParametricGeometry-pk-dUI6i.js";import{c as ze}from"./journey-GDyw3mHu.js";function Be(e){let t=we();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.clay={value:t},e.vertexShader=`varying vec3 gate; varying float vertical;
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
    #include <opaque_fragment>`)}}function Ve(e){let t=document.createElement(`canvas`);t.width=1536,t.height=1024;let n=t.getContext(`2d`);n.fillStyle=`#0d1c26`,n.fillRect(0,0,1536,1024),n.textAlign=`center`,n.textBaseline=`middle`;let r=`#fff0c4`,i=`#50ffdd`,a=`#ff5a40`;function o(e,t,i,a,o,s=r){n.font=`900 `+a+`px Arial,sans-serif`,n.fillStyle=s,n.fillText(e,t,i,o)}function s(e,t,r,i){n.beginPath(),n.fillStyle=i,n.arc(e,t,r,0,Math.PI*2),n.fill()}n.save(),n.shadowColor=a,n.shadowBlur=24;for(let e=0;e<2;e++)o(`P O S T     A L L E Y`,768,103,156,1238);for(let e of[73,1463])s(e,96,40,a),s(e,96,32,`#21111e`),o(`↑`,e,93,66,66);n.restore(),n.fillStyle=`#faaf55`,n.fillRect(0,192,512,832),s(256,584,207,`#bd3826`);for(let e=0;e<17;e++)n.fillStyle=`#faaf55`,n.fillRect(34,602+e*13,444,1+e*.44);n.save(),n.translate(228,564),n.rotate(-.39),n.fillStyle=`#142637`,n.fill(new Path2D(`M-179 12 Q-152 -69 -28 -63 L24 -106 L43 -95 L45 -54 Q137 -29 159 -12 L242 -50 Q205 -2 235 49 L159 17 Q91 57 61 48 L15 80 L15 48 Q-96 72 -179 12`)),s(-129,-18,8,r);for(let e=-89;e<=107;e+=14)s(e,-37+Math.abs(e)*.187,3.6,`#76b3a0`);n.restore(),o(`WILD`,256,294,132,431,`#142637`),o(`KING SALMON`,256,846,72,456,`#142637`),o(`P I K E    P L A C E    F I S H`,256,941,30,430,`#822f21`),n.strokeStyle=`#b78455`,n.lineWidth=6,n.strokeRect(531,211,474,794),o(`H I L L C L I M B`,768,283,42,436),n.lineWidth=10,n.strokeStyle=i,n.beginPath(),n.moveTo(608,407),n.lineTo(608,648),n.lineTo(661,701),n.lineTo(661,864),n.stroke();for(let[e,t]of[`MARKET`,`POST ALLEY`,`LOOKOUT`,`PIER 57`].entries()){let n=408+e*152;s(e>1?661:608,n,23,e===1?a:i),s(e>1?661:608,n,12,`#122639`),o(t,835,n,42,252,e===1?`#ff916e`:r)}o(`P I K E   P L A C E`,1280,263,46,470,i),o(`MARKET`,1280,383,105,478),o(`←`,1280,538,203,456,r),n.fillStyle=`#8b2e1a`,n.fillRect(1024,663,512,361),o(`P O S T`,1280,738,92,463),o(`ALLEY`,1280,884,136,463),o(`M A R K E T   L E V E L`,1280,980,29,451);let c=new T(t);c.colorSpace=m,c.anisotropy=4;let l=[],u=[],d=[];function f(e,t,n,r,i,a,o,s,c){let f=l.length/3;for(let d of[-.5,.5])for(let f of[-.5,.5])l.push(e+f*r,t+d*i,n),u.push((a+s/2+f*(s-5))/1536,1-(o+c/2-d*(c-5))/1024);d.push(f,f+1,f+3,f,f+3,f+2)}f(0,3.267,3.591,5.91,.65,0,0,1536,192),f(-3.139,1.517,.101,1.092,1.764,0,192,512,832),f(3.139,1.517,.101,1.092,1.764,512,192,512,832),f(.687,1.262,-7.285,1.71,1.521,1024,192,512,466),f(-.602,2.647,-4.89,1.29,.89,1024,663,512,361);let p=new P;p.setAttribute(`position`,new E(l,3)),p.setAttribute(`uv`,new E(u,2)),p.setIndex(d),e.add(new O(p,new M({map:c})))}function He(e){let t=new d;t.name=`Post Alley passage`,t.position.set(0,8,103),t.rotation.y=Math.PI,e.add(t);let n=new h;me(n);let r=n.getObjectByName(`Public Market Center`);r.position.set(0,9.47,.14),r.rotation.y=0,t.add(r);let i=new F,a=new F,o=new F,s=new xe,c=i.box.bind(i,7616300),u=a.box.bind(a),f=o.box.bind(o),p=new w(.27,1,1,12),m=new w(1,1,1,10);function g(e,t,n,r){u(L,e,(r+t)/2,n,.027,r-t,.027),a.shape(p,L,e,t+.098,n,.209,.158,.209),a.shape(m,R,e,t+.012,n,.215,.034,.215),o.shape(m,Ke,e,t-.024,n,.152,.048,.152),o.shape(m,Ge,e,t-.086,n,.072,.117,.072),s.add(e,t-.126,n,0xf47a27,.788)}function _(e,t,n,r){u(L,e,t,.051,n,1.71,.102);let i=r?[0xffcd74,0x9d5033,0xba6227,7946295]:[2244954,1453113,1323070,1590358];for(let r=0;r<6;r++){let a=e+n*(r-2.5)/6;for(let o=0;o<3;o++){let s=i[(r*r+o+Math.floor(e*e))%4];f(s,a,t+(o-1)*.51,.112,n/6-.023,.485,.024)}r%2==0&&u(Ue,a+n/12,t,.126,.046,1.62,.07)}for(let r of[-1,1])u(We,e,t+r*.865,.113,n+.23,.091,.209)}function v(e){e>0?c(e*6.425,3.271,-4.6,9.15,6.542,9.2):(c(-6.425,3.271,-2.82,9.15,6.542,5.64),c(-6.425,5.082,-7.42,9.15,2.92,3.56),c(-6.425,1.811,-8.285,9.15,3.622,1.83));for(let t=0;t<3;t++)_(e*(4.93+t*2.37),5.21,2.126,t===+(e<0));_(e*1.669,5.21,2.93,!0);for(let t of[6.16,9.36])_(e*t,1.952,2.71,t<8);for(let t of[4.45,7.36,10.78]){u(L,e*t,3.25,.079,.127,6.5,.152);for(let n of[.38,2.79,4.04,6.31])u(R,e*t,n,.098,.161,.085,.195)}for(let t of[2.287,4.036]){a.shape(m,We,e*t,1.997,.094,.068,3.994,.068);for(let n of[.22,1.95,2.76,3.92])a.shape(m,R,e*t,n,.094,.084,.061,.084)}let t=4.036*e;a.shape(m,L,t,1.137,.168,.056,.097,.056,0,Math.PI/2),a.shape(new l(.112,.016,6,18),0xb42e25,t,1.137,.222);for(let e=0;e<3;e++)u(0xa62e19,t,1.137,.222,.224,.014,.017,e*Math.PI/3);u(L,e*3.139,1.517,.047,1.217,1.913,.094);for(let t of[-1,1])u(R,e*3.139+.578*t,1.517,.115,.038,1.85,.069);u(Ue,e*3.139,2.505,.113,1.28,.087,.224),f(Ge,e*3.139,2.458,.166,1.136,.025,.093),s.add(e*3.139,2.42,.169,0xb46024,.408,1.81),u(L,e*1.961,1.799,.074,.219,3.598,.148),f(qe,e*1.91,1.504,.154,.033,2.694,.019)}v(-1),v(1),u(Ue,0,-4.32,-4.59,22,8.602,9.19),c(0,5.082,-4.6,3.7,2.92,9.2),c(0,1.811,-8.285,3.7,3.622,1.83),u(L,0,6.579,-4.526,22.47,.198,9.64),u(We,0,6.706,-4.552,22.55,.093,9.771),u(L,0,4.157,.122,21.98,.109,.322),u(R,0,4.238,.099,22.1,.052,.257),c(0,-.032,-3.7,3.71,.064,7.4);for(let e=0;e<13;e++)u(L,0,.003,-.181-e*.027,3.46,.006,.013);for(let e of[-1,1]){let t=e<0?5.64:7.198;for(let n of[.141,1.065,3.087])u(We,1.793*e,n,-t/2,.092,.093,t);for(let t=0;t<(e<0?4:5);t++){let n=-.74-1.413*t;u(Ue,1.794*e,1.808,n,.112,3.616,.192),f(Ge,1.729*e,.247,n,.028,.212,.109),s.add(1.703*e,.246,n,0xd45a0b,.47),u(L,.922*e,3.478,n,1.854,.228,.198)}}for(let e of[-1.286,-3.536,-6.471])g(0,2.964,e,3.63);u(L,-.602,2.647,-4.96,1.358,.959,.135);for(let e of[-1,1])u(R,-.602+e*.465,3.31,-4.96,.03,.443,.03);u(Ue,.687,1.262,-7.336,1.838,1.653,.095),u(L,0,3.649,1.737,7.19,.133,3.733,0,.141);for(let e=-6;e<=6;e++)u(We,e*.578,3.718,1.737,.057,.09,3.721,0,.141);for(let e of[-1,1])u(Ue,e*3.558,3.624,1.743,.098,.233,3.669,0,.141),u(L,e*3.47,4.56,1.76,.051,.051,4.126,0,.526),u(R,e*3.47,5.574,.118,.224,.227,.187),g(e*2.54,2.951,2.215,3.621);u(L,0,3.268,3.465,7.241,.784,.244);for(let e of[2.898,3.651])u(R,0,e,3.501,7.277,.062,.244),f(Ge,0,e,3.63,7.158,.019,.019);let y=new F;for(let e of[-1,1])for(let t of[-1,1])y.box(qe,e*3.273+t*.117,3.271,3.607,.054,.354,.028,t*.741);let b=y.mesh(t,!0);return b.name=`Market passage indicators`,Be(i.mesh(t).material),a.mesh(t),o.mesh(t,!0),s.attach(t),Ve(t),e=>{b.material.color.setScalar(.69+.28*Math.cos(e*2.37))}}var L,Ue,R,We,Ge,Ke,qe,Je=e((()=>{k(),fe(),he(),_e(),Ee(),L=2175037,Ue=3232355,R=0xbb7946,We=8933431,Ge=0xffa74a,Ke=0xffecc5,qe=5832679}));function z(e){return 4*(A.clamp((e-53)/18,0,1)+A.clamp((e-78)/18,0,1))}function Ye(e,t,n){if(e.z<=35.85&&n<=35.85)return!1;let r=e=>e<=35.85?1/0:Xe.find(([,t])=>e<=t)[2];if(n=Math.min(n,102.3),Math.abs(e.x)>r(n)&&(n=e.z),n<=35.85)return e.z=n,e.x=A.clamp(t,-5.7,6.25),!0;let i=r(n);return e.x=A.clamp(t,-i,i),e.z=n,!0}var Xe,Ze=e((()=>{k(),Xe=[[35.85,44.8,2.94],[44.8,52.2,8],[52.2,71.55,3.45],[71.55,77.45,4.8],[77.45,96.55,3.45],[96.55,102.3,4.18]]}));function Qe(e){let t=new h,n=Oe(t,new g,[{x:-5.91,z:72.47,yaw:2.74,height:1.02,coat:2705270,accent:0xf24453,gear:`umbrella`},{x:-5.64,z:73.92,yaw:2.21,height:.96,coat:9917502,accent:0xffaf3d,gear:`phone`},{x:5.83,z:72.77,yaw:-2.87,height:.98,coat:1472374,accent:7663308,gear:`umbrella`},{x:5.72,z:74.44,yaw:-2.54,height:1.05,coat:0xbb6c31,accent:0xd33f55,gear:`pack`}]),i=t.getObjectByName(`shoppers`);i.position.y=4;for(let e of i.children)e instanceof _&&(e.frustumCulled=!0,e.boundingSphere=new r(new g(0,1,73.5),7.4));e.add(i);let a=new _(new ee(.14,.064,.52),new M,36),o=new x,s=new C().makeRotationX(-Math.atan2(4,18));for(let e=0;e<36;e++){let t=70.5-Math.floor(e/2);a.setMatrixAt(e,s.setPosition(e%2?3.88:-3.88,z(t)+1.1,t))}e.add(a);let c=-1,l=!1;return(e,t,r)=>{let i=e.position.z>=71&&e.position.z<=78;(t<c||!i)&&(c=-1),i&&!l&&(c=t),l=i,n(t,0,e);for(let e=0;e<36;e++){let n=c<0?0:(t-c)*7-Math.floor(e/2),i=r||c<0?.34:.22+.78*Math.exp(-n*n*.35);a.setColorAt(e,o.setHex(e%2?0xffbe47:6945535).multiplyScalar(i))}a.instanceColor.needsUpdate=!0}}var $e=e((()=>{k(),De(),Ze()})),et,tt=e((()=>{et=`uniform sampler2D grain;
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
`}));function nt(){let e=[],t=[],n=[];function r(r,i,a,o,s,c,l,u,d){let f=e.length/3;for(let n of[0,1])for(let f of[0,1])e.push(r+a*f+u*n,s+c*f+l*n,i+o*f),t.push(d,n);n.push(f,f+1,f+3,f,f+3,f+2)}function i(r,i,a){let o=new P;o.setAttribute(`position`,new E(e,3)),o.setAttribute(`details`,new E(t,2)),o.setIndex(n);let s=new O(o,a);s.name=i,r.add(s)}return{strip:r,mesh:i}}function rt(e){let t=nt(),n=nt(),r=new F,i=new F,a=new xe,s=new c(we()),l=new c(0),u=r.box.bind(r),d=i.box.bind(i),f=new w(.72,1,1,8),p=new re,m=new w(1,1,1,8),h=511,g=()=>((h=Math.imul(1664525,h)+0x3c6ef35f)>>>0)/4294967296;function _(e,t,n){u(at,e,t+.265,n,.332,.53,1.81),u(B,e,t+.055,n,.34,.11,1.84),u(B,e,t+.535,n,.298,.03,1.77);for(let r of[-1,1])u(it,e+r*.163,t+.535,n,.025,.055,1.83),d(ct,e+r*.168,t+.424,n,.011,.022,1.54);for(let i=0;i<9;i++)for(let a=0;a<7;a++){let o=.13+g()*.25,s=[7578178,3501131,4292450,6864519][(i+a)%4],c=(g()-.5)*.52;r.shape(p,s,e+.065*(g()-.5),t+.5+o*.85,n+.179*(i-4),.024,o,.043,c,(g()-.5)*1.42)}}function v(e,t,n,o){let s=o?2.96:1.46;r.shape(m,B,e,t+s*.5,n,.078,s,.078),r.shape(m,at,e,t+.13,n,.123,.26,.123);for(let i of[.26,s-.07,s-.38])r.shape(m,it,e,t+i,n,.094,.042,.094);let c=t+s+.156;i.shape(m,lt,e,c,n,.103,.372,.103);for(let t of[-1,1])u(B,e+t*.104,c,n,.017,.39,.024);r.shape(f,B,e,c+.21,n,.165,.067,.165),i.shape(m,ot,e,c+.174,n,.145,.021,.145),a.add(e,c,n,0xd8712c,.934)}function y(e,t,a,o,s){let c=a!==0,l=z(t),f=z(t+o)-l,p=Math.abs(a+o),m=Math.hypot(p,f),h=-Math.atan2(f,p),g=Math.ceil(p/1.96);n.strip(e,t,a,o,l+.205,f,.801,0,Number(c));for(let n=0;n<=g;n++){let r=n/g,i=e+a*r,c=l+f*r,p=t+o*r;u(B,i,c+.536,p,.084,1.072,.084),u(it,i,c+.186,p,.114,.192,.114),u(at,i,c+.961,p,.094,.062,.094),d(s,i,c+.843,p,.089,.093,.089)}let _=e+a/2,v=l+f/2,y=t+o/2;function b(e,t,n,r,i){e.box(t,_,v+n,y,c?m:r,i,c?r:m,0,h)}b(r,B,.047,.202,.29),b(r,it,.191,.175,.038),b(i,s,.12,.209,.028),b(r,at,1.046,.093,.074),b(i,s,1.007,.096,.021)}function b(e){let n=z(e),i=z(e+18)-n;t.strip(-4,e,0,18,n,i,0,5.6,1);let a=.75;for(let n=0;n<24;n++){let r=e+a*n,i=z(r+a*.5);t.strip(1.6,r,0,a,i,0,0,2.4,2),u(B,2.8,i-.194,r+a*.5,2.4,.364,a),u(at,2.8,i-.016,r-.004,2.4,.032,.008);for(let e of[1.93,3.56])d(ct,e,i-.056,r-.004,.39,.029,.012)}u(B,2.8,n+i-.134,e+18+.012,2.4,.26,.024);for(let t of[-1,1]){let a=-Math.atan2(i,18),o=Math.hypot(18,i);y(t*3.88,e,0,18,t>0?ct:st),u(B,t*3.805,n+i/2-.354,e+9,.326,.469,o,0,a);for(let n=0;n<3;n++){let i=e+4+n*6,a=z(i)-.35;r.shape(m,it,t*3.12,a*.5-.16,i,.28,a+.32,.28),u(B,t*3.12,a-.123,i,1.27,.41,.865)}}let o=-Math.atan2(i,18);u(B,0,n+i/2-.344,e+9,7.92,.456,Math.hypot(18,i),0,o),u(B,1.6,n+i/2-.122,e+9,.018,.222,Math.hypot(18,i),0,o)}function x(e,n){let r=z(e);t.strip(-n,e,0,7,r,0,0,n*2,0),u(B,0,r-.291,e+3.5,n*2,.558,7);for(let t of[-1,1]){let i=3.88*t,a=(n-.12)*t;y(a,e+.12,0,6.76,st),y(i,e+.12,a-i,0,ct),n===7&&y(i,e+6.88,a-i,0,ct),_(t*(n-.315),r,e+1.41),_(t*(n-.315),r,e+5.59),v(t*(n-.205),r,e+3.5,n===5)}}return b(53),x(71,7),b(78),x(96,5),t.mesh(e,`Wet hillclimb paving`,new o({uniforms:{grain:s,seconds:l},vertexShader:ut,fragmentShader:et})),n.mesh(e,`Lookout glazing`,new o({uniforms:{grain:s},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:ut,fragmentShader:dt})),r.mesh(e).name=`Hillclimb rails and planters`,i.mesh(e,!0).name=`Hillclimb path lights`,a.attach(e),e=>{l.value=e}}var B,it,at,ot,st,ct,lt,ut,dt,ft=e((()=>{k(),he(),_e(),Ee(),Ze(),tt(),B=2175035,it=7309459,at=0xb76b42,ot=0xf4a655,st=8388594,ct=0xffcd7d,lt=0xffe6b4,ut=`
 attribute vec2 details;
 varying vec2 surface;
 varying vec3 point;
 void main(){
   point=position;
   surface=details;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`,dt=`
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
`})),pt,mt=e((()=>{pt=`uniform sampler2D grain;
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
`}));function ht(e){let t=e.getObjectByName(`deck`);if(!(t instanceof O&&t.material instanceof o))throw Error(`Build the pier deck before the promenade`);let n=new O(new a(380,9),new o({uniforms:t.material.uniforms,vertexShader:`
      varying vec3 point;
      varying vec4 clip;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        clip=projectionMatrix*viewMatrix*vec4(point,1.);
        gl_Position=clip;
      }`,fragmentShader:pt}));n.name=`Alaskan Way paving`,n.position.set(2.5,-37,0),t.add(n)}function gt(e){let t=document.createElement(`canvas`);t.width=1536,t.height=768;let n=t.getContext(`2d`);n.fillStyle=`#0c1621`,n.fillRect(0,0,1536,768),n.textAlign=`center`,n.textBaseline=`middle`;function r(e,t,r,i,a,o){n.font=i,n.fillStyle=a,n.shadowBlur=21,n.shadowColor=o,n.fillText(e,t,r),n.shadowBlur=0}n.fillStyle=`#bb7846`;for(let e of[9,179])n.fillRect(18,e,1500,4);n.strokeStyle=`#ff5c88`,n.lineWidth=5;for(let e=0;e<20;e++){let t=e*Math.PI/10,r=620+71*Math.cos(t),i=96+71*Math.sin(t);n.beginPath(),n.moveTo(620,96),n.lineTo(r,i),n.stroke(),n.fillStyle=`#ffe2a3`,n.fillRect(r-5,i-5,10,10)}n.beginPath(),n.arc(620,96,66,0,2*Math.PI),n.stroke(),r(`PIER 57`,292,103,`900 118px Arial`,`#ffdc8a`,`#ff562c`),r(`GREAT WHEEL`,1101,103,`900 102px Arial`,`#fff0dc`,`#ff4d89`);for(let e=0;e<2;e++){let t=192+e*192,i=e===0?`#5affdd`:`#ffd692`;n.strokeStyle=i,n.lineWidth=5,n.strokeRect(12,t+12,902,168),n.lineWidth=12,n.beginPath(),n.moveTo(90,t+149),n.lineTo(90,t+45),n.moveTo(47,t+88),n.lineTo(90,t+45),n.lineTo(133,t+88),n.stroke(),r(e===0?`P I K E   S T R E E T   H I L L C L I M B`:`E L L I O T T   B A Y`,528,t+52,`bold 30px monospace`,i,i),r(e===0?`PIKE PLACE`:`PIER 57`,528,t+121,`bold 86px Arial`,`#ffeede`,i)}n.fillStyle=`#5affdd`,n.beginPath(),n.arc(1135,254,31,0,2*Math.PI),n.fill(),n.strokeStyle=`#5affdd`,n.shadowColor=`#36ffd1`,n.shadowBlur=13,n.lineWidth=30,n.lineCap=`round`,n.lineJoin=`round`,n.beginPath(),n.moveTo(1053,371),n.lineTo(1127,311),n.lineTo(1184,324),n.lineTo(1188,371),n.moveTo(1127,311),n.lineTo(1104,398),n.lineTo(1138,433),n.lineTo(1138,518),n.moveTo(1104,398),n.lineTo(1069,451),n.lineTo(1023,466),n.stroke(),r(`WALK`,1100,552,`bold 34px monospace`,`#e7fff3`,`#36ffd1`),n.strokeStyle=`#fb4663`,n.shadowColor=`#ff2c46`,n.lineWidth=13,n.beginPath();for(let e=0;e<=8;e++){let t=(e+.5)*Math.PI/4;n.lineTo(1380+137*Math.cos(t),374+137*Math.sin(t))}n.stroke(),r(`STOP`,1380,378,`bold 72px Arial`,`#fff0d7`,`#fb4663`),r(`W  A  T  E  R  F  R  O  N  T     /     2  0  9  9`,465,620,`bold 27px monospace`,`#ffb260`,`#de5942`),r(`ALASKAN WAY`,465,706,`bold 95px Arial`,`#e1fbff`,`#30c8ea`);for(let e=0;e<2;e++){let t=1110+e*268;n.fillStyle=`#166168`,n.fillRect(t-119,583,238,174),r(e?`S  /  02`:`N  /  01`,t,646,`bold 43px monospace`,`#e9ffff`,`#5dffc5`),r(`TERMINUS`,t,713,`bold 30px monospace`,`#82ffda`,`#399fa3`)}let i=new T(t);i.colorSpace=m;let a=[],o=[],s=[];function c(e,t,n,r,i,c,l,u,d,f){let p=a.length/3;for(let s of[-.5,.5])for(let p of[-.5,.5])a.push(e+r*p*Math.cos(c),t+i*s,n-r*p*Math.sin(c)),o.push((l+d/2+(d-4)*p)/1536,1-(u+f/2-(f-4)*s)/768);s.push(p,p+1,p+3,p,p+3,p+2)}c(.15,4.11,37.275,8.39,1.04,0,0,0,1536,192);for(let e of[-1,1]){let t=e>0,n=48.5-e*4.103,r=t?0:Math.PI;c(e*5.75,2.92,n,2.94,.612,r,0,t?384:192,926,192);let i=n-e*.274;c(e*5.75,2.92,i,2.94,.612,r+Math.PI,0,576,926,192);for(let e of[-1,1]){let a=e*(t?3.94:4.44);c(a,2.03,n,.504,.653,r,955,192,283,388),c(a,2.03,i,.504,.653,r+Math.PI,955,192,283,388)}c(e*8.676,1.77,48.5+e*2.05,.53,.53,e*Math.PI/2,1240,234,283,283),c(e*8.424,1.77,48.5+e*2.05,.576,.42,-e*Math.PI/2,t?988:1256,581,244,178)}let l=new P;l.setAttribute(`position`,new E(a,3)),l.setAttribute(`uv`,new E(o,2)),l.setIndex(s),e.add(new O(l,new M({map:i})))}function _t(e){let t=new F,n=1057585;t.soft(2325120,0,1.15,0,6.74,1.52,2.48),t.soft(n,0,1.83,0,6.62,1.82,2.54),t.soft(5545378,0,2.52,0,6.46,.54,2.5),t.box(V,0,2.82,0,4.19,.16,1.94);for(let e of[-1,1]){t.box(n,e*3.238,1.7,0,.22,1.22,2.05),t.box(3298664,e*3.384,1.75,0,.018,.94,1.86),t.box(n,e*3.394,1.75,0,.014,.957,.054),t.box(2503750,e*3.395,1.419,0,.014,.101,1.88),t.box(n,e*3.364,2.404,0,.018,.284,1.52);for(let n=0;n<12;n++){let r=[3,2,1,3,1,2,3,1,3,3,2,3][n];for(let i=0;i<r;i++)t.box(St,e*3.385,2.357+i*.052,(n-5.5)*.11,.014,.038,.081)}for(let n of[-1,1])t.box(8771281,e*3.394,2.164,n*.478,.014,.031,.835),t.box(2306627,e*3.394,1.621,n*.525,.014,.247,.29),t.box(1451577,e*3.394,1.808,n*.525,.014,.154,.153),t.box(0xefe3b2,e*3.417,1.04,n*.883,.023,.268,.173),t.box(xt,e*3.365,2.385,n*.893,.018,.036,.182);t.box(xt,0,.56,1.22*e,5.22,.059,.088),t.box(2316127,e*3.32,.66,0,.122,.41,1.97),t.box(xt,e*3.386,.724,0,.025,.078,1.85);for(let n of[-1,1])t.box(wt,e*3.388,.98,n*.855,.06,.127,.231),t.box(0xbb6747,e*3.36,1.34,n*1.11,.032,.62,.048),t.box(yt,e*2.14,.257,n*.78,1.71,.395,.44),t.box(4500911,e*2.14,.27,n*1.011,1.53,.043,.025);for(let n=0;n<6;n++){let r=(n-2.5)*.97;t.box(9461323,r,1.83,e*1.27,.89,1.01,.032),t.box(0xffdf9c,r,2.04,e*1.287,.87,.5,.017),t.box(0xf98d45,r,1.57,e*1.287,.87,.34,.017),n%3&&(t.box(2565178,r,1.53,e*1.308,.52,.44,.034),t.box(3617089,r+.065,1.862,e*1.308,.278,.273,.034))}}let i=t.mesh(new d,!0),a=new _(i.geometry,i.material,2);a.name=`Harbor shuttles`,a.boundingSphere=new r(new g(0,1.48,48.5),92),e.add(a);let o=new C;return e=>{for(let t=0;t<2;t++){let n=.5-.5*Math.cos((e+t*19)*Math.PI/23),r=13.9+71*A.smoothstep(n,.076,1);a.setMatrixAt(t,o.makeTranslation((t?1:-1)*r,0,48.5))}a.instanceMatrix.needsUpdate=!0}}function vt(e){ht(e),gt(e);let t=new F,n=new F,r=new xe,i=t.box.bind(t),a=n.box.bind(n),o=57,s=()=>((o=Math.imul(o,1664525)+0x3c6ef35f)>>>0)/4294967296,c=new oe(1,1,4);function l(e,r){i(V,e,.34,r,3.43,.68,.46),i(bt,e,.48,r,3.47,.035,.474),i(H,e,.68,r,3.49,.078,.496),i(1384482,e,.72,r,3.38,.021,.392),a(St,e,.138,r,3.38,.042,.483);for(let a=0;a<13;a++){let o=(a-6)*.249;i(yt,e+o,.317,r,.072,.606,.48);for(let n=0;n<10;n++){let i=.27+s()*.41,a=[2384458,4031579,0x9baf57,5547650][n%4];t.shape(c,a,e+o+s()*.17-.085,.66+i*.5,r+s()*.24-.12,.034,i,.046,s()-.5,.63*s()-.315)}for(let t=0;t<3;t++){let a=1.17+s()*.27,l=e+o+s()*.16-.08;i(6849346,l,(a+.72)*.5,r,.008,a-.72,.008),n.shape(c,t===0?0xd47cbd:9664181,l,a,r,.033,.227,.034)}}}for(let e=0;e<31;e++)a(wt,-4.05+e*.28,3.553,37.282,.092,.095,.068);for(let e of[-1,1]){for(let t of[-1,1]){let n=48.5+t*4.24,o=t===1?4:3.5,s=e*(o+.44),c=190-o,u=e*(190+o)/2;i(V,u,.059,n,c,.117,.418),i(H,u,.113,n,c,.033,.45),i(bt,e*99.25,1.088,n,181.5,.064,.092),i(V,e*99.25,.516,n,181.5,.071,.064),i(V,e*99.25,.809,n,181.5,.052,.049);for(let t=0;t<=60;t++){let r=e*(8.5+181.5*t/60);i(V,r,.59,n,.111,1.088,.108),a(St,r,.981,n,.115,.063,.112)}l(6.66*e,n),i(V,s,1.39,n,.148,2.78,.146),i(H,s,.46,n,.27,.92,.25),a(St,s,.82,n,.278,.077,.258),i(yt,s,2.03,n,.582,.75,.25),i(V,s,2.42,n,.68,.063,.461),a(xt,s,2.44,n,.56,.027,.463),r.add(s,2.03,n-t*.15,3927980,.51),e===t?i(H,s,2.737,n,.245,.085,.234):(i(V,e*5.75,2.92,n,3.059,.686,.25),i(H,e*5.75,3.29,n,3.139,.056,.41),i(V,e*7.015,1.71,n,.106,1.89,.117),i(V,s+e*.436,2.646,n,.92,.11,.144),a(wt,e*5.75,2.54,n,2.8,.038,.187))}let t=e*8.55;i(V,t,.528,48.5,.184,1.058,8.35),i(H,t,1.078,48.5,.237,.079,8.44),i(V,t,1.4,48.5+e*2.05,.17,.7,.173),i(yt,t,1.77,48.5+e*2.05,.216,.596,.6),a(St,t,2.044,48.5+e*2.05,.224,.024,.607);for(let n of[-1.28,1.28])i(yt,t,.61,48.5+n,.49,1.22,.336),a(Ct,t,1.148,48.5+n,.496,.078,.341),r.add(t-e*.258,1.148,48.5+n,Ct,.53);for(let e=-12;e<=12;e++){let n=48.5+e*.317;i(H,t,.523,n,.201,.83,.059),a(St,t,.903,n,.212,.043,.217)}for(let t of[45.08,51.92])i(H,99.25*e,.025,t,181.5,.05,.27),a(St,99.25*e,.053,t,181.5,.009,.051)}return t.mesh(e),n.mesh(e,!0),r.attach(e),_t(e)}var yt,V,H,bt,xt,St,Ct,wt,Tt=e((()=>{k(),he(),_e(),mt(),yt=1713713,V=2900563,H=6522519,bt=0xbb7743,xt=6158552,St=0xffae49,Ct=0xff364f,wt=0xffedd5}));function Et(){let e=document.createElement(`canvas`);e.width=2048,e.height=1536;let t=e.getContext(`2d`);t.textAlign=`center`,t.fillStyle=`#10171f`,t.fillRect(0,0,2048,1536);function n(e,n,r,i){t.save(),t.translate(0,e),t.strokeStyle=r,t.lineWidth=3,t.shadowBlur=11,t.shadowColor=r;for(let e of[10,118])t.beginPath(),t.moveTo(15,e),t.lineTo(1009,e),t.stroke();t.font=i,t.fillStyle=`#fff2ca`,t.fillText(n,512,87,972),t.shadowBlur=21,t.fillText(n,512,87,972),t.restore()}Ot.forEach(([e,r,i,...a],o)=>{n(o*128,r,i,o%2?`bold 71px Georgia,serif`:`900 72px Arial,sans-serif`),t.save(),t.translate(1024+o*170,0),t.lineWidth=4,t.strokeStyle=i,t.shadowBlur=15,t.shadowColor=i,t.strokeRect(12,12,146,742),t.strokeRect(12,12,146,742),t.font=`900 147px Arial,sans-serif`,t.lineWidth=5,t.fillStyle=`#fff8dd`;for(let n=0;n<4;n++){let r=166+151*n;t.strokeText(e[n],85,r,119),t.strokeText(e[n],85,r,119),t.strokeStyle=`#fff3d5`,t.lineWidth=2.3,t.strokeText(e[n],85,r,119),t.lineWidth=5,t.strokeStyle=i}t.font=`bold 86px Georgia,serif`,t.fillText(o===4?`57`:`✦`,85,714),t.shadowBlur=0,t.strokeStyle=`#bd8959`,t.lineWidth=6,t.strokeRect(6,774,158,244),t.font=`bold 17px monospace`,t.fillStyle=i,t.fillText(`P I E R   5 7`,85,806),t.font=`italic bold 27px Georgia,serif`,t.fillStyle=`#ffebbb`;for(let e=0;e<3;e++)t.fillText(a[e],85,849+43*e,133);t.fillStyle=i,t.fillText(`~ ✦ ~`,85,995),t.restore()}),n(768,`M I N E R S    L A N D I N G`,`#ffc059`,`bold 75px Georgia,serif`),n(896,`S E A T T L E      •      P I E R   5 7`,`#39d8ef`,`bold 70px Arial,sans-serif`);for(let e of[!1,!0]){t.save(),t.translate(e?1024:0,1024);for(let n=0;n<512;n+=16)for(let r=0;r<1024;r+=32)t.fillStyle=e?`#144854`:`#863f1b`,t.fillRect(r,n,31,15),t.fillStyle=`rgba(10,7,4,`+(.13+.18*Math.sin(r*12+n*45))+`)`,t.fillRect(r,n,31,15);t.globalCompositeOperation=`lighter`;for(let n of[160,512,864]){let r=t.createRadialGradient(n,194,0,n,194,230);r.addColorStop(0,e?`#3ccde6`:`#ffcc6d`),r.addColorStop(1,`#000000`),t.fillStyle=r,t.fillRect(0,0,1024,512)}t.restore()}let r=new T(e);return r.colorSpace=m,r.anisotropy=4,r}function Dt(){let e=[],t=[],n=[],r=[],i=[];function s(r,i,a,o,s,c,l,u,d,f){let p=e.length/3;for(let n of[-.5,.5])for(let p of[-.5,.5])e.push(r+o*p*Math.cos(c),i+s*n,a-o*p*Math.sin(c)),t.push((l+d*.5+(d-5)*p)/2048,1-(u+f*.5-(f-5)*n)/1536);n.push(p,p+1,p+3,p,p+3,p+2)}function c(e,t,n,a,o,s=1){r.push(new C().makeScale(a,a,a).setPosition(e,t,n)),i.push(new x(o).multiplyScalar(s))}function l(e,t){let n=Math.PI/2;return s(-6.215,3.68,t,7.95,.86,n,0,e*128,1024,128),s(-6.13,1.7,t+1.23,.54,.83,n,1024+170*e,768,170,256),s(-11.76,2.27,t,8.62,4.52,n,e===1?1024:0,1024,1024,512),Ot[e][2]}function u(e,t){for(let n of[-1,1]){s(-5.37,4.91,t+n*.131,1.12,4.51,n===1?0:Math.PI,1024+170*e,0,170,768);for(let r of[-1.45,0,1.45])c(-5.37,4.91+r,t+n*.2,3.24,Ot[e][2],.38)}}function d(c){s(-9.25,4.46,-12.16,5.14,.82,Math.PI,0,896,1024,128),s(.15,4.11,36.75,8.39,1.04,Math.PI,0,768,1024,128);let l=new P;l.setAttribute(`position`,new E(e,3)),l.setAttribute(`uv`,new E(t,2)),l.setIndex(n),c.add(new O(l,new M({map:Et()})));let u=new _(new a,new o({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      `}),r.length);r.forEach((e,t)=>{u.setMatrixAt(t,e),u.setColorAt(t,i[t])}),c.add(u)}return{shop:l,blade:u,halo:c,finish:d}}var Ot,kt=e((()=>{k(),Ot=[[`CRAB`,`SOUND  •  CRAB HOUSE`,`#ff6046`,`King crab`,`Garlic butter`,`Chowder`],[`REEF`,`GLASS  TIDE     /     CURIOS`,`#34e8ff`,`Sea glass`,`Glass floats`,`Pearls`],[`PLAY`,`STARFISH    ✦    ARCADE`,`#ff4297`,`Pinball`,`High score`,`42 570`],[`FISH`,`COPPER  KETTLE    •    FISH & CHIPS`,`#ff8642`,`Black cod`,`Halibut`,`Slaw`],[`PIER`,`57    /    MINERS  LANDING`,`#ff3c60`,`Pier 57`,`Great Wheel`,`Open late`],[`BREW`,`SALT  AIR     /     COFFEE`,`#65ebd4`,`Drip coffee`,`Sea salt`,`Mocha`]]}));function At(e,t,n){let i=[],c=[];function l(e,t,n,r,a){for(let o=0;o<14;o++)i.push(e,t,n),c.push((o+.5)/14,r,+!!a,o*2.4+n)}for(let{x:e,y:t,z:r}of n)l(e,t,r,12,!0);for(let e of jt)l(-10.97,10.06,e,6.8+Math.sin(e),!0);for(let{x:e,z:t,cool:n}of Mt)l(e,.055,t,2.7+.33*Math.cos(t),n);let d=new a,f=new u;f.setIndex(d.index),f.setAttribute(`position`,d.getAttribute(`position`)),f.setAttribute(`origin`,new s(new Float32Array(i),3)),f.setAttribute(`profile`,new s(new Float32Array(c),4)),f.instanceCount=i.length/3,f.boundingSphere=new j().setFromArray(i).expandByScalar(18).getBoundingSphere(new r);let p=new o({transparent:!0,depthWrite:!1,uniforms:{seconds:t,grain:{value:we()}},vertexShader:`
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
    `}),m=new O(f,p);m.name=`Pier steam`,e.add(m)}var jt,Mt,Nt=e((()=>{k(),Ee(),jt=[-9,2,10,14,26,35],Mt=[{x:-5.97,z:-9.8,cool:!1},{x:-5.97,z:3.48,cool:!0},{x:-5.97,z:16.2,cool:!1},{x:-5.97,z:24.85,cool:!0},{x:-5.97,z:33.7,cool:!1}]}));function Pt(e){e.specular.setHex(6378580);let t=we();e.addEventListener(`dispose`,()=>t.dispose()),e.onBeforeCompile=e=>{e.uniforms.patina={value:t},e.vertexShader=`varying vec3 point;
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
      `)}}function Ft(e){let t=new F,n=new F,r=Dt(),i=t.box.bind(t),a=n.box.bind(n),o=new w(1,1,1,8,1,!0),s=new y(1,7,4),c=new w(.31,1,1,12),u=new w(1,1,1,12),d=new l(.311,.074,6,24).rotateY(Math.PI/2),f=57,p=()=>((f=Math.imul(f,1664525)+0x3c6ef35f)>>>0)/4294967296;function m(e,i,a,o=1){t.shape(c,W,e,i+.14*o,a,.34*o,.24*o,.34*o),t.shape(u,q,e,i+.022,a,.35*o,.039,.35*o),n.shape(u,Rt,e,i,a,.31*o,.041,.31*o),n.shape(s,Lt,e,i-.036,a,.15*o,.139*o,.15*o),r.halo(e,i-.126,a,3.46*o,0xff923c,1.26)}function h(e,t,n){i(It,e,n+.282,t,.56,.56,.79);for(let r of[.06,.5]){i(K,e+.27,n+r,t,.069,.082,.82);for(let a of[-1,1])i(K,e,n+r,t+a*.395,.58,.082,.055)}for(let r of[-1,1]){let a=t+r*.31;i(W,e,n+.285,a,.63,.565,.049);for(let t of[.06,.5])i(q,e+.319,n+t,a,.016,.028,.027)}i(U,e+.285,n+.29,t,.022,.063,.23)}i(W,-11.89,3.56,14.5,.22,7.12,53),i(U,-9.25,4.19,14.5,5.5,.18,53),i(U,-9.25,7.03,14.5,5.5,.15,53);for(let e of[-1,1]){let t=-9.25+e*1.55;i(3295577,t,7.8,14.5,3.67,.17,53.74,-e*.435);for(let n=0;n<=24;n++)i(G,t,7.92,-12.2+n*2.22,3.7,.056,.064,-e*.435);let n=e<0?-12:41;i(4469035,-9.25,3.55,n,5.5,7.1,.16);for(let t=0;t<6;t++){let r=-11.48+t*.89,o=1.3-Math.abs(r+9.25)*.457;i(K,r,7.05+o*.5,n,.91,o,.18),i(W,r,3.52,n+e*.09,.075,7,.12);for(let o of[2.2,5.85])a(t%3?0xffaf61:0xc46532,r,o,n+e*.099,.8,1.75,.044),i(W,r,o+.2,n+e*.13,.84,.046,.071)}i(W,-9.25,4.46,n+e*.1,5.38,1.01,.11),i(K,-9.25,7.03,n+e*.13,5.7,.25,.26)}i(W,-9.25,8.83,14.5,1.65,1.18,53),i(G,-9.25,9.41,14.5,2.08,.16,53.62);for(let e=0;e<24;e++)a(e%4?0xd57b44:8736063,-8.417,8.86,-10.9+e*2.2,.04,.62,2.02);for(let e of jt){t.shape(u,G,-10.97,8.45,e,.29,2.5,.29),t.shape(c,W,-10.97,9.91,e,.48,.31,.48),i(W,-7.69,8.18,e,1.19,1.24,1.99);for(let t=0;t<5;t++)i(G,-7.07,8.28+.1*t,e,.065,.057,1.84)}function v(e,n){i(5059114,-6.66,5.58,e,.33,2.86,J);for(let t=-4;t<=4;t++){let r=e+t*.91,o=(n+t+6)%4;i(U,-6.47,5.58,r,.11,1.99,.89),a([3294028,0xffbc71,0xa24b23,5386025][o],-6.412,5.58,r,.025,1.83,.79),i(W,-6.379,5.77,r,.063,.051,.87),i(W,-6.38,5.58,r,.068,1.89,.038)}for(let t of[4.53,6.59,7.01])i(W,-6.38,t,e,.4,.129,J);i(G,-6.12,6.99,e,.56,.064,J);for(let t of[-3.95,3.95])i(W,-6.16,6.66,e+t,.14,.94,.13,-.99),i(W,-6.36,5.45,e+t,.23,2.63,.13);let r=e-J/2+.105;t.shape(o,K,-6.276,3.53,r,.076,7.06,.076);for(let e of[.33,2.85,4.97,6.7])t.shape(u,G,-6.276,e,r,.095,.085,.095)}function b(e,t){let n=e+J/2;i(4533799,-9.25,2.04,n-.08,5.42,4.08,.152),i(K,-6.54,.32,e,.28,.64,J),i(W,-6.48,.66,e,.48,.11,J),i(q,-6.35,.71,e,.25,.022,J);for(let t=-5;t<=5;t++){let n=e+.84*t;i(W,-6.46,1.91,n,.16,3.81,.073),i(G,-6.371,2.09,n,.021,2.74,.018)}for(let t of[2.4,3.14])i(W,-6.46,t,e,.15,.078,J);for(let t of[-1,1]){i(U,-6.496,1.17,e+t*.407,.09,2.34,.767),i(K,-6.426,1.52,e+t*.414,.099,1.62,.671);for(let n=0;n<5;n++)a(0xa35126,-6.373,1.03+n*.249,e+t*.414,.017,.213,.524);i(q,-6.28,1.11,e+t*.128,.081,.39,.044)}i(W,-6.33,.037,e,.58,.072,1.79),i(W,-6.4,3.68,e,.34,1.05,J),i(W,-6.28,1.7,e+1.23,.28,.94,.63),i(W,-6.17,4.24,e,.97,.125,J);let o=r.shop(t,e),s=new x(o).getHex();if(a(s,-5.68,4.21,e,.034,.034,8.593333333333334),t!==3&&t!==5){let n=e+(t===4?-3.28:2.55);for(let e of[3.05,6.71])i(W,-5.91,e,n,1.26,.117,.12);i(W,-5.37,4.91,n,1.21,4.63,.244),a(s,-4.75,4.91,n,.041,4.53,.064),r.blade(t,n)}let c=e+3.96;i(W,-5.9,3.92,c,1.32,.109,.114),i(W,-5.95,3.65,c,.97,.093,.08,.49),i(q,-5.32,3.67,c,.082,.56,.083),m(-5.32,3.19,c),(t%2==0||t===3)&&(h(-6.15,e+3.44,0),h(-6.15,e+3.44,.57),h(-6.15,e+2.54,0))}function C(e,r){for(let t of[-3,0,3])i(W,-9.13,3.51,e+t,.027,1.29,.027),m(-9.13,2.91,e+t,.77);for(let t of[.99,1.61,2.23]){i(K,-11.42,t,e,.62,.087,8.34),a(r===1?zt:Lt,-11.1,t-.057,e,.04,.033,8.1);for(let n=0;n<15;n++){let a=.17+.29*p();i([3755848,0x996546,2634050,8668979][(n+r)%4],-11.29,t+.04+a*.5,e-3.8+.544*n,.21,a,.22)}}for(let o of[-1,1]){let l=e+o*2.68;if(i(K,-7.67,.49,l,1.33,.98,2.86),i(W,-7.67,.993,l,1.49,.093,3.01),a(r===1?zt:Rt,-6.91,.953,l,.026,.032,2.93),r===2)for(let e of[-1,0,1]){let n=l+.87*e,r=[0xff4087,4782591,0xffb646][e+1];i(W,-7.6,1.66,n,.77,1.31,.78),a(r,-7.193,2.17,n,.06,.16,.69),i(U,-7.173,1.76,n,.1,.56,.67);for(let e=0;e<7;e++)a(r,-7.11,1.56+p()*.38,n+p()*.48-.24,.04,.048,.053);i(W,-7.12,1.363,n,.49,.13,.72),t.shape(s,K,-6.995,1.486,n+.15,.063,.065,.063)}else if(r===1)for(let e=-2;e<=2;e++){let t=.1+p()*.143;n.shape(s,[4053709,3570378,0xff9b69][(e+2)%3],-7.26,1.08+t,l+e*.49,t,t,t),i(q,-7.26,1.069,l+e*.49,.29,.08,.31)}else if(r===0||r===3||r===5)for(let e of[-1,0,1]){let n=l+e*.81;t.shape(u,G,-7.45,1.082,n,.354,.061,.354);for(let e=0;e<7;e++)t.shape(s,r===5?It:0xed6530,-7.45+p()*.39-.2,1.147+p()*.096,n+p()*.32-.16,.085,.074,.11)}else for(let e=-2;e<=2;e++){let n=l+e*.49;t.shape(c,K,-7.29,1.34,n,.161,.61,.161),a(e%2?zt:Lt,-7.29,1.71,n,.21,.19,.21),t.shape(c,W,-7.29,1.883,n,.196,.18,.196)}for(let e of[-1,1]){let n=l+e*.73;i(W,-8.67,.37,n,.061,.74,.067),t.shape(u,It,-8.67,.74,n,.238,.09,.238)}}}for(let e=0;e<6;e++){let t=-12+(e+.5)*J;v(t,e),b(t,e),C(t,e)}for(let{x:e,z:t,cool:n}of Mt){i(W,e,.012,t,.45,.026,.89),i(U,e,.026,t,.38,.01,.81),a(n?zt:Rt,e,.033,t,.053,.005,.76);for(let n=-5;n<=5;n++)i(G,e,.041,t+n*.075,.39,.024,.032)}let ee=new l(.186,.027,5,18).rotateX(Math.PI/2);function T(e,n){i(U,e,.064,n,.49,.128,.56),i(K,e,.128,n,.458,.042,.53);for(let t of[-.17,.17])for(let r of[-.21,.21])i(G,e+t,.158,n+r,.05,.037,.053);t.shape(u,K,e,.391,n,.177,.516,.177),t.shape(u,W,e,.638,n,.236,.145,.236),t.shape(c,K,e,.732,n,.224,.073,.224),t.shape(u,q,e,.757,n,.102,.038,.102)}function E(e,n,r,o,s=!1){let c=(n-e)/o,l=n-e;function u(t,a,o,c){let u=(n+e)/2;i(c,s?r:u,t,s?u:r,s?o:l,a,s?l:o)}u(.121,.15,.129,W),u(.187,.043,.147,G),u(.986,.061,.077,W),u(1.026,.032,.082,q);for(let n=0;n<=o;n++){let l=e+c*n,u=s?r:l,d=s?l:r;if(!s&&(d===-20.8&&Math.abs(u)>=6.5||d===37.13&&Math.abs(u)<4)||((n%2==0||n===o)&&T(u,d),i(U,u,.51,d,.083,1.021,.086),a(Rt,u,.902,d,.093,.045,.094)),n===o)break;let f=[0,.25,.5,.75,1].map(e=>new g(u+(s?0:c*e),.595-.545*e*(1-e),d+(s?c*e:0)));t.shape(new ne(new te(f),8,.031,5),0xa38359,0,0,0)}}E(-20.8,43.4,6.84,18,!0),E(-20.8,-12.14,-6.52,3,!0),E(-6.52,-2.15,-20.8,2),E(2.15,6.84,-20.8,2),E(-6.45,-3.5,37.13,1),E(3.5,6.84,37.13,1);for(let e of[-1,1])E(37.13,43.72,e*3.5,2,!0);for(let e of[-14,0,14.35,28.6]){for(let n=0;n<4;n++)t.shape(ee,0xa78860,6.655,.04+n*.049,e+.87+n*.02);i(K,6.84,1.127,e,.13,.284,.141),n.shape(u,Lt,6.84,1.326,e,.086,.219,.086),t.shape(c,W,6.84,1.473,e,.147,.095,.147),r.halo(6.71,1.331,e,1.61,0xffb14a,.94),t.shape(d,0xda4525,6.639,.61,e-1.52);for(let t=0;t<4;t++){let n=t*Math.PI*.5;i(0xfcebc9,6.639,.61+.31*Math.cos(n),e-1.52+.31*Math.sin(n),.158,.154,.068,0,n)}i(G,6.714,.949,e-1.52,.297,.09,.076)}for(let e of[-1,1]){let t=.15+e*4.48;i(W,t,2.39,37.05,.36,4.78,.42),i(K,t,.52,37.05,.55,1.04,.56);for(let e of[.22,1.04,3.44,4.82])i(q,t,e,37.05,.59,.071,.56);i(G,t-e*.84,3.05,37.05,2.12,.18,.14,e*.62),i(W,t,3.57,36.64,.1,.13,.94),i(q,t,3.4,36.24,.061,.38,.062),m(t,3.03,36.24)}i(U,.15,4.11,37.01,8.81,1.23,.49),i(G,.15,4.79,37.01,9.65,.13,.86);for(let e=0;e<31;e++)a(Lt,-4.05+e*.28,3.553,36.74,.092,.095,.068);Pt(t.mesh(e).material),n.mesh(e,!0),r.finish(e);let D=new F;D.shape(s,8410179,0,1.57,0,.134,.179,.134),D.shape(u,W,0,1.706,0,.147,.103,.147),D.shape(s,2700612,0,1.147,0,.213,.38,.247);for(let e of[-1,1])D.shape(o,U,0,.48,e*.11,.089,.93,.089),D.shape(s,5848626,.171,1.26,e*.223,.242,.087,.074,-.43);let O=D.mesh(e);e.remove(O);let k=new _(O.geometry,O.material,3),A=new S;e.add(k);function j(e){for(let t=0;t<3;t++){let n=e*(.44+.08*t)+t*2.41,r=1.81*Math.sin(n);A.position.set(-9.785,.017*Math.sin(r*9),-12+(.5+t*2)*J+r),A.rotation.y=-1.02*Math.cos(n),A.updateMatrix(),k.setMatrixAt(t,A.matrix)}k.instanceMatrix.needsUpdate=!0}return j(0),j}var U,W,G,K,It,q,Lt,Rt,zt,J,Bt=e((()=>{k(),he(),Ee(),kt(),Nt(),U=1384748,W=2832707,G=6453127,K=9851182,It=0xa26239,q=0xd29654,Lt=0xffe5a2,Rt=0xff9e3a,zt=6355711,J=53/6}));function Vt(e){let t=[[27,9.1,9.75],[33,8.6,9.65],[38,6.9,8.85],[40.8,5.9,7.9],[42,5.2,6.5]],n=t.map(([e,t,n])=>[-e,t,n]).reverse().concat(t);function r(t,r,i,a){let o=[],s=[];for(let[e,[a,c,l]]of n.entries()){let n=e=>A.lerp(c,l,e/2.48)+i,u=e=>a-Math.sign(a)*Math.max(0,Math.abs(a)-37)*(2.48-e)*.16;for(let[e,i]of[[t,-1],[t,1],[r,1],[r,-1]])o.push(u(e),e,i*n(e));if(e!==0)for(let t=0;t<4;t++){let n=4*(e-1)+t,r=4*(e-1)+(t+1)%4;s.push(n,n+4,r+4,n,r+4,r)}}let c=o.length/3-4;s.push(0,1,2,0,2,3,c,c+2,c+1,c,c+3,c+2);let l=new P;l.setAttribute(`position`,new E(o,3)),l.setIndex(s),l.computeVertexNormals(),e.shape(l,a,0,0,0)}r(-.9,.32,0,7684154),r(.32,1.95,0,Zt),r(1.95,2.25,.19,2109240),r(2.25,2.48,0,4623236)}function Ht(e,t){e.box(X,0,4.36,0,28,3.76,6);for(let n of[-1,1]){for(let t of[-1,1]){e.box(Xt,35*t,2.69,8.55*n,6.6,.45,.42);for(let r of[3.12,3.5])e.box(Y,35*t,r,8.55*n,6.6,.09,.09);for(let r=32;r<=38;r+=2)e.box(X,r*t,3.22,8.55*n,.12,.79,.12);e.box(X,39.8*t,2.97,6.94*n,2.74,1.08,1.05),e.box(Qt,39.8*t,3.55,6.94*n,2.61,.14,1),e.box(Y,31.2*t,4.32,8.76*n,2.4,3.86,1.08,-t*.32),e.box(Xt,23.9*t,4.32,9.12*n,3.7,3.86,.6);for(let r of[3.65,4.45,5.25])for(let i of[-1,1])e.box($t,23.9*t+i*.69,r,9.46*n,1.64,.26,.07,i*.46)}for(let r=-5;r<=5;r++){let i=r*5.2,a=[0xb64837,4551306,0xd5d4c1,1782332][(r+5)%4];e.box(a,i,2.96,6.3*n,4.46,.68,1.95);for(let t of[-1.35,1.35])e.box(Zt,i+t,2.67,6.3*n,.62,.38,1.97);e.box(1651001,i-.18,3.6,6.3*n,2.4,.73,1.8),e.box(0xd28a40,i-.18,3.99,6.3*n,2.54,.1,1.92),e.box(0xf89130,i,5.63,5.14*n,5.15,.92,.19),e.box($t,i,5.91,8.25*n,4.34,.21,.4),e.box(X,i+2.6,4.3,9.22*n,.4,3.7,.42),t.add(i,5.67,9.48*n,0xff8b26,2,1.52)}e.box(Xt,0,2.84,9.52*n,62,.8,.34),e.box(Y,0,3.27,9.52*n,62,.11,.4);for(let t=-5;t<=5;t++)e.box(Zt,t*5.2,1.8,9.69*n,.45,2.85,.46)}}function Ut(e,t,n,r,i){e.box(Y,0,n,0,2*r,3.14,2*i),e.box(Xt,0,n-1.48,0,2*r+.6,.4,2*i+.54),e.box(X,0,n+1.31,0,2*r+.3,.34,2*i+.34),e.box(Y,0,n+1.55,0,2*r+.68,.18,2*i+.88);let a=[0xffcf6c,0xf78727,0xffeba8,0xffba48,0xffd578,0xa36c41,3429479,0xffb139,0xffdd87];for(let o of[-1,1]){let s=Math.floor((r-1)/2.15),c=(r-.68)/(2*s+1)*2;e.box(X,0,n+.14,o*i,2*r-.5,1.95,.1);for(let r=-s;r<=s;r++){let l=r*c,u=a[(r+17+s)%a.length];e.box(u,l,n+.14,o*(i+.07),c-.26,1.44,.12),(r%4==1||r%5==-2)&&e.box(6899506,l-.32,n-.09,o*(i+.15),.26,.97,.05),r%2==0&&t.add(l,n+.21,o*(i+.29),0xf9731c,2.18,1.76)}e.box(0xffde8f,0,n+1.04,o*(i+.23),2*r-.7,.095,.13),e.box(X,o*r,n+.14,0,.1,1.95,2*i-.35);for(let i=-4;i<=4;i++)e.box(a[i+4],o*(r+.09),n+.14,i*1.73,.13,1.45,1.46),i%3==0&&t.add(o*(r+.28),n+.17,i*1.73,0xff8322,2.3,1.32)}}function Wt(e,t,n){let r=23.4*n;e.box(Xt,r,12.93,0,10.8,.88,15),e.box(Y,r,13.75,0,9.4,1.16,14.68),e.box(1125954,r,15.06,0,9.92,1.65,15.4),e.box(Y,r,16.13,0,11.47,.56,16.64),e.box(Xt,r,16.48,0,10.6,.24,15.87);for(let i of[-1,1]){for(let t=-2;t<=2;t++)e.box(t===0?5735319:0xffd679,r+t*1.91,15.1,7.74*i,1.62,1.12,.22);for(let t=-4;t<=4;t++)e.box(t%3?0xffd97d:6661821,r+i*5.03,15.08,t*1.65,.28,1.1,1.41);e.box($t,r,15.89,i*8.28,10.74,.14,.18),t.add(r,15.38,i*8.04,0xffa12e,2.1,2.5),e.box(X,r+n*1.47,18.01,i*5.9,.12,3.4,.12)}e.box(X,r,17.12,0,3.6,1.26,3.7),e.box(4744826,r,20.16,0,.33,7.46,.34);for(let t of[19,21.2])e.box(X,r,t,0,6,.22,.44),e.box(Y,r+2.5*n,t+.28,0,1.59,.32,.45),e.box(Qt,r-2.9*n,t+.23,0,.38,.38,.47);e.box(X,r-4*n,17.1,0,.115,Math.hypot(8,8.4),.115,-n*Math.atan2(8,8.4)),e.box(0xff3447,r,23.93,0,.46,.48,.48),t.add(r,24,0,0xff0b34,2.65)}function Gt(e){let t=new F,n=new xe;Vt(t),Ht(t,n),Ut(t,n,7.76,33.5,9.44),Ut(t,n,10.94,30,8.43);for(let e of[-1,1]){Wt(t,n,e);let r=e*6.1;t.box(Xt,r,14.82,0,4.8,4.74,5.07),t.box(Y,r,15.24,0,4.88,.7,5.19),t.box(Zt,r,17.23,0,5.1,.46,5.32);for(let e=0;e<3;e++)t.box(X,r+1.5*(e-1),17.71,0,1.12,.84,3.25);for(let n of[-1,1]){t.box(X,12*e,13.04,7.32*n,7,.87,1.31),t.tube(0xec6518,12*e,13.47,7.4*n,.61,6.4,Math.PI/2);for(let r of[-2.11,2.11])t.box(Y,12*e+r,13.48,7.39*n,.31,1.34,1.31)}}t.tube(X,0,13,0,2.14,1),t.tube(6290431,0,13.52,0,1.92,.22),n.add(0,13.8,0,1368063,4.4,1.3);let r=t.mesh(e,!0);return r.name=`Elliott Bay ferry`,n.attach(r),r}function Kt(e){let t=new c(0),n=new c(1),r=new o({uniforms:{flow:t,speed:n,noiseMap:{value:we()}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),i=new O(new a(152,60),r);i.position.set(31,.09,0),i.rotation.x=-Math.PI/2;let s=new d;return s.add(i),e.add(s),(e,r)=>{s.rotation.y=r<0?Math.PI:0,n.value=Math.abs(r),t.value=e*4.4}}function qt(e){let t=new d;t.name=`Ferry crossing`,e.add(t);let n=Gt(t),r=Kt(t),i=Pe(n);return e=>{t.position.set(Yt(e),-2.2,-100),n.position.y=.066*Math.sin(.97*e),n.rotation.x=.008*Math.sin(.82*e),n.rotation.z=.0025*Math.sin(.66*e),i(e),r(e,Math.cos(Jt(e)))}}var Jt,Yt,Xt,Y,X,Zt,Qt,$t,en=e((()=>{k(),je(),he(),Ee(),_e(),Jt=e=>Math.asin(90/305)-e*Math.PI/375,Yt=e=>305*Math.sin(Jt(e)),Xt=610634,Y=0xa5c5c6,X=2639192,Zt=660769,Qt=0xffb349,$t=0xffefb5}));function tn(e,t){let n=5701,r=()=>((n=Math.imul(1664525,n)+0x3c6ef35f)>>>0)/4294967296,i=[],a=[],o=[];for(let[e,n]of[{radius:522,tint:2118250,haze:3175048,height:76},{radius:461,tint:1192263,haze:1855331,height:44},{radius:392,tint:597547,haze:1193284,height:19}].entries()){let s=1024,c=new Float32Array(1025);for(let e=64;e>=1;e/=2)for(let t=e;t<s;t+=2*e)c[t]=(c[t-e]+c[t+e])*.5+(r()-.42)*(e/64)**.64;let l=new x(n.tint),u=new x(n.haze),d=new x;for(let f=0;f<=s;f++){let p=(f/s-.5)*3.56,m=Math.sin(p),h=-Math.cos(p),g=Math.max(.23,.56+.16*Math.sin(7*p+e)+.64*c[f])*n.height,_=n.radius+12*c[f],v=i.length/3;i.push(m*_,-3,h*_,m*_,g,h*_);let y=(c[Math.max(0,f-2)]-c[f])*.65;if(d.copy(l).multiplyScalar(A.clamp(1+y,.72,1.38)),a.push(u.r,u.g,u.b,d.r,d.g,d.b),f&&o.push(v-2,v,v+1,v-2,v+1,v-1),e!==2)continue;let b=Math.sin(p*22)+Math.cos(p*13);if(r()<.45+b*.27)for(let e=0;e<(b>.6?3:1);e++){let e=_-15-r()*11,n=-.23+r()**3*(g*.71),i=r()<.78?0xffb46d:9231615;t.add(m*e+r()*2,n,h*e,i,1.4+r()*2.3)}}}let s=new P;s.setAttribute(`position`,new E(i,3)),s.setAttribute(`color`,new E(a,3)),s.setIndex(o);let c=new O(s,new M({vertexColors:!0,fog:!1}));c.name=`Olympic ridges`,e.add(c)}function nn(e,t,n,r,i){let a=n+12+38*Math.cos(i),o=32+38*Math.sin(i);for(let i of[-1,1]){let s=r+5*i,c=i===1?on:sn;function l(t,n,r,i,a,o=c){e.box(o,(t+r)/2,(n+i)/2,s,Math.hypot(r-t,i-n),a,a,Math.atan2(i-n,r-t))}for(let r of[-1,1]){let i=n+r*12;e.box(Z,i,2.08,s,6,2.3,2),l(i,2.6,n+r*9,32,1.45),l(i,13,n-r*9,31,.64,sn),l(n+r*9,32,n+6,50,1.2),t.add(i,4,s,cn,3.84)}l(n+6,50,n-21,32,.38,Z),l(n-24,32,n+12,32,1.55),l(n+12,32,a,o,1.49),l(n+6,50,a,o,.41,Z),l(n+6,50,(a+n+12)/2,(o+32)/2,.37,Z),l(n+6,50,n+6,52,.54),l(n-13,14,n+13,14,1.14);for(let e of[n+5,n+10])l(e,31,e,19,.31,Z);e.box(0xed343d,a,o,s,1.34,1.72,1.8),t.add(a,o+.89,s,0xff032c,6.1),t.add(n+6,52,s,0xff1234,4.6),t.add(n-23,33,s,0xff2135,4.4)}e.box(Z,n-4,31.3,r,34,1.35,12),e.box(sn,n+6,50,r,2,1.55,11),e.box(sn,n+7.5,18.88,r,8,1,11),e.box(sn,a,o,r,1.4,1.4,10.1),e.box(9909555,n-15,34.6,r,11,4.2,10.82),e.box(Z,n-15,36.99,r,11.88,.76,11.4),e.box(cn,n-15,35,r+5.48,7,.93,.14),e.box(Z,n+3,29.6,r+5.6,4.34,3,2.7),e.box(0x98cee4,n+3,29.6,r+7,3.61,1.38,.26),t.add(n+3,28,r+7.2,0xffc672,5.73)}function rn(e,t){let n=new F;n.box(Z,-216,-.7,-186,188,3.6,49),n.box(4478562,-216,.99,-186,188,.42,49.2);for(let e=0;e<24;e++){let r=-126-7.8*e;n.box(Z,r,-1,-161.2,1.4,4,1.1),n.box(cn,r,.7,-160.57,.81,.39,.37),t.add(r,.7,-160.3,cn,2.62),e%3==0&&(n.box(Z,r,7.5,-162,.41,13,.41),n.box(0xffda87,r,14,-162,2.5,.81,1),t.add(r,14,-161,0xffba5f,7));for(let t=0;t<1+e*11%3;t++){let i=[1065814,6959153,7876132,3891312][(e+t)%4];n.box(i,r,2.5+2.67*t,-183,7.68,2.56,3.3)}}nn(n,t,-154,-171,1.12),nn(n,t,-214,-170,.76),nn(n,t,-277,-176,1.19);let r=n.mesh(e,!0);r.name=`South terminal`}function an(e){let t=new d;t.name=`Elliott Bay`;let n=new xe;tn(t,n),rn(t,n),n.attach(t);let r=qt(t);return e.add(t),r(0),r}var Z,on,sn,cn,ln=e((()=>{k(),en(),_e(),he(),Z=1057073,on=0x9b342e,sn=5318192,cn=0xffc064}));function un(e,t,n,r,i,a=i){let o=n.clone().lerp(r,.5),s=r.clone().sub(n);e.box(t,o.x,o.y,o.z,i,s.length()+.035,a,Math.atan2(-s.x,s.y))}function dn(e){let t=[],n=[],r=[],i=new P,a=new o({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:{value:0}},vertexShader:`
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
      }`}),s=new O(i,a);return s.name=`Wheel light ribbons`,e.add(s),{strip(e,i,a,o,s){let c=new g(e.y-i.y,i.x-e.x,0).normalize().multiplyScalar(a),l=new x(o);for(let a of[0,1,2,2,1,3]){let o=a%2?1:-1,u=(a<2?e:i).clone().addScaledVector(c,o);t.push(u.x,u.y,u.z),n.push(o,s),r.push(l.r,l.g,l.b)}},finish(){return i.setAttribute(`position`,new E(t,3)),i.setAttribute(`info`,new E(n,2)),i.setAttribute(`tint`,new E(r,3)),e=>a.uniforms.seconds.value=e}}}function fn(e){let t=new d;t.name=`Great Wheel rotor`,t.position.copy(Me),e.add(t);let n=new F,r=new F,i=dn(t),a=(e,t,n)=>{let r=yn*e/42;return new g(t*Math.sin(r),-t*Math.cos(r),n)};for(let e=0;e<42;e++){let t=yn*e/42,o=a(e,I,0);n.tube($,o.x,o.y,0,.095,3.76,0,Math.PI/2);for(let o of[-1,1]){let s=o*1.74,c=a(e,I,s),l=a(e+1,I,s),u=a(e+.5,I-.44,s);un(n,Q,c,l,.19),un(n,Q,c,u,.09),un(n,Q,l,u,.09),un(n,Q,u,a(e+1.5,I-.44,s),.11),un(n,Q,a(e+.76,1.54,s),u,.095),un(n,Q,a(e+.24,1.54,s),u,.095);let d=s+o*.13;i.strip(a(e,I,d),a(e+1,I,d),1.12,_n,t),e%2==0&&i.strip(a(e+.5,1.4,d),a(e+.5,I-.44,d),.56,e%6?_n:0xff77d0,t),r.dot(vn,c.x,c.y,s+.16*o,.27,.27,.18);for(let t=1;t<7;t++){let n=a(e+t/7,I-.42,d);r.box(t%3==0?gn:_n,n.x,n.y,n.z,.084,.084,.07)}}}for(let e of[-1,1])n.tube($,0,0,1.64*e,1.96,.5,0,Math.PI/2),r.tube(_n,0,0,1.91*e,1.78,.12,0,Math.PI/2);n.mesh(t),r.mesh(t,!0);let o=i.finish();return(e,n)=>{t.rotation.z=e,o(n)}}function pn(e){let t=new d;t.position.copy(Me),e.add(t);let n=new F,r=new F,i=dn(t);n.tube(Q,0,0,0,.91,8.6,0,Math.PI/2);for(let e of[-1,1]){let t=e*3.7;for(let r of[-1,1]){let a=r*11.85;n.box($,a,-Me.y-1.55,t,4.45,3.7,5.65),n.box(Q,a,-Me.y+.2,t,3.9,.38,4.2),n.box($,a,-Me.y+.59,t,2.3,.43,2.4);let o=new g(a,-Me.y+.65,t),s=new g(0,0,t);un(n,Q,o,s,1.08,1.12);for(let t of[-.41,.41]){let n=new g(t,0,e*.58);i.strip(o.clone().add(n),s.clone().add(n),.68,t*r<0?7793663:0xff6fab,0)}}n.tube($,0,0,t,1.7,1.24,0,Math.PI/2);for(let[n,i,a]of[[1.61,.68,_n],[1.42,.76,4723513],[1.25,.84,vn],[1.15,.91,gn]])r.tube(a,0,0,t+i*e,n,.1,0,Math.PI/2)}return n.mesh(t),r.mesh(t,!0),i.finish()}function mn(e){let t=new F,n=new F,r=new F;t.soft($,0,-2.59,0,2.64,.21,2.89),t.soft(Q,0,-2.45,0,2.52,.09,2.8),t.soft($,0,-.22,0,2.63,.21,2.94),t.tube(Q,0,-.08,0,.17,3.05,0,Math.PI/2),n.box(0xffd6a2,0,-.35,0,.53,.035,1.32);for(let e of[-1,1]){t.box(4204091,e*.94,-2.17,0,.53,.47,2.5),t.soft(9777989,e*.94,-1.9,0,.54,.11,2.5),t.box($,e*1.24,-1.88,0,.085,1.06,2.78),t.box(0xefaa73,e*1.18,-1.32,0,.06,.047,2.68),r.box(7593194,e*1.24,-.83,0,.02,1,2.71),n.box(_n,e*1.306,-2.55,0,.04,.078,2.83);for(let n of[-1,1])t.box(Q,e*1.21,-1.27,n*1.35,.082,2.32,.095),t.box($,e*1.18,-1.27,n*1.3,.058,2.32,.055);t.box($,0,-2.26,e*1.36,2.44,.35,.065),t.box(0xb96f4b,0,-2.085,e*1.36,2.42,.039,.077),r.box(7396588,0,-1.2,e*1.36,2.41,1.76,.02),n.box(_n,0,-2.55,e*1.43,2.6,.102,.041),n.box(0xff609f,0,-.23,e*1.48,2.54,.052,.03),n.box(vn,0,-2.53,e*1.46,1.6,.038,.02)}let i=[t,n,r].map((t,n)=>{let r=t.mesh(new d,n!==0);n===2&&(r.material.transparent=!0,r.material.opacity=.045,r.material.depthWrite=!1);let i=new _(r.geometry,r.material,42);return i.name=[`Gondolas`,`Cabin lights`,`Windows`][n],i.frustumCulled=!1,e.add(i),i}),a=new g,o=new C;return e=>{for(let t=0;t<42;t++){Ae(e+yn*t/42,a),o.makeScale(.9,1,1).setPosition(a);for(let e of i)e.setMatrixAt(t,o)}for(let e of i)e.instanceMatrix.needsUpdate=!0}}function hn(e){let t=fn(e),n=mn(e),r=pn(e);return(e,i)=>{t(e,i),n(e),r(i)}}var Q,gn,$,_n,vn,yn,bn=e((()=>{k(),he(),ke(),Q=7703713,gn=0xf2ffff,$=1124410,_n=0xff2581,vn=0xffbedf,yn=Math.PI*2})),xn,Sn=e((()=>{xn=`uniform float seconds;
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
    vec3 lagoon=vec3(.06,.79,1.);
    color=mix(violet,lagoon,.04+.38*s+.27*abs(sin(st.y*6.283))+.06*local.z);
    float line=pow(abs(cos(6.283*st.y)),7.);
    float saddle=abs(abs(local.x)-2.4+local.y*.45);
    float shoulder=(1.-smoothstep(.23,1.5,saddle))*smoothstep(-.35,3.,local.y);
    vec2 cell=local.xy*vec2(.77,.88);
    cell.x+=.5*step(.5,fract(.5*cell.y));
    float stars=bead(fract(cell)-.5,.156);
    color=mix(color,cream,.65*line+.21*shoulder);
    color+=vec3(.75,.85,1.)*(.5*rim+stars*.83*smoothstep(.09,.31,s)+.5*shoulder);
    color+=vec3(.27,.71,.89)*pow(abs(cos(st.y*6.283)),2.);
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
  // These projection palettes were painted in display space. Preserve the
  // deep blue of the ray and the red arms through the linear glow pass.
  gl_FragColor=sRGBTransferEOTF(vec4(color*scan+vec3(.21,.18,.12)*shimmer,alpha));
  #include <colorspace_fragment>
}
`}));function Cn(e){let t=[];function n(e,n){let r=new Float32Array(n.attributes.position.count).fill(e);n.setAttribute(`part`,new D(r,1)),t.push(n)}function r(e,t,r,i=0){n(e,new y(1,e<2?32:14,e<2?20:10).scale(...r).rotateZ(i).translate(...t))}function i(e,t,r,i){let a=new te(t.map(e=>new g(...e))),o=new ne(a,i,1,10),{position:s,normal:c,uv:l}=o.attributes,u=new g,d=new g;for(let e=0;e<=i;e++){let t=e/i;a.getPointAt(t,u);let n=r*(1-.977*t)**.77,o=a.getTangentAt(t);for(let t=0;t<=10;t++){let r=e*11+t;d.fromBufferAttribute(c,r).multiplyScalar(n).add(u),s.setXYZ(r,d.x,d.y,d.z),l.setY(r,c.getX(r)*o.y-c.getY(r)*o.x)}}n(e,o)}function a(n,r){let i=ge(t);i.computeBoundingSphere(),i.boundingSphere.radius+=4;let a=new o({transparent:!0,depthWrite:!0,uniforms:{seconds:e},vertexShader:`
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
        }`,fragmentShader:xn}),s=new O(i,a);return s.name=r,n.add(s),s}return{add:n,oval:r,tendril:i,finish:a}}function wn(e,t){let{oval:n,tendril:r,finish:i}=Cn(t);[[[-1,1,-1],[-5,1,-.9],[-8.7,3.8,-1.1],[-8.1,7.9,0],[-6,8.7,.5],[-5,7,.9],[-6.1,6.1,1],[-6.9,7,1.2]],[[-2,.4,.1],[-5,-.9,.3],[-8.3,-1.2,1],[-12,1.2,.9],[-12.5,4.2,1.2],[-11.6,5.4,1.6],[-10.8,4.5,2]],[[-1,.2,1],[-4.7,-3,1.5],[-8.7,-4,1],[-11.2,-7.7,.1],[-9,-10.1,.7],[-7.1,-8.1,1.2],[-8.1,-6.8,2],[-9.1,-7.3,2.1]],[[-.47,.9,1.6],[-2.2,-4.2,2],[-4.45,-7.8,1.4],[-3.7,-11.6,1],[-1.4,-12.8,1.2],[.6,-11.4,2],[.1,-10.1,2.45],[-1.1,-10.2,2.7]],[[.54,.8,1.4],[.31,-3.6,2.3],[1.8,-6.2,3],[3.7,-9.3,2.4],[6.8,-11.2,1.8],[8.9,-9.9,1.1],[8.1,-8.3,.7],[7.1,-8.85,.4]],[[1.4,.1,.7],[3,-2.85,.8],[5.7,-5.2,.1],[10,-5.8,-.6],[12.4,-7.8,-.6],[12.7,-10.1,-1]],[[1.8,1.3,-1.1],[5,-.35,-1.7],[8,-1.85,-.6],[11.9,-.2,.35],[12.2,2.6,.98],[10.8,3.6,1.5],[9.5,2.2,1.5],[10.7,1.49,1.75]],[[1.7,1.5,-1.2],[5,1.7,-1.7],[7.3,4.3,-.2],[7.6,8.4,.1],[9.6,10.6,1],[11.6,10.4,1.5],[12,9,1.7],[10.9,8.4,2]]].forEach((e,t)=>r(5+t,e,1.52,42)),n(0,[.83,7,-.4],[4.14,5.73,3.42],-.23),n(1,[0,1.93,.31],[3.69,3.38,3.27]);for(let e of[-1,1])n(1,[2.64*e,2.61,2.18],[1.48,1.12,1.12],.19*e),n(2,[2.83*e,2.49,2.92],[1.01,.78,.7],.16*e),n(3,[2.84*e,2.5,3.46],[.81,.3,.2],.16*e),n(4,[2.83*e-.23,2.73,3.61],[.15,.15,.1]);let a=i(e,`Giant Pacific octopus`);return e=>{a.position.set(.25*Math.sin(e*.52),.72*Math.cos(e*.75),5.57),a.rotation.set(.04,.12*Math.sin(.51*e),.126+.054*Math.sin(e*.7),`YXZ`)}}function Tn(e,t){let{add:n,tendril:r,oval:i,finish:a}=Cn(t);n(20,new Re((e,t,n)=>{let r=2*e-1,i=Math.abs(r),a=4.86-4.1*i**1.18-.78*Math.sin(i*3.142)**2,o=.75-3.69*(1-i)**1.38-2.27*Math.exp(-43*i*i),s=(a+o)*.5+(a-o)*.5*Math.cos(En*t),c=(.38+1.25*Math.exp(-28*i*i))*(1-i**5);n.set(11.9*r,s,-c*Math.sin(En*t)+.71*i*i)},54,20)),r(22,[[0,-3.9,0],[.34,-6.1,.55],[2.23,-9.4,.4],[2.41,-11.7,.74],[.71,-13,1.05]],.41,26);for(let e of[-1,1])r(21,[[1.53*e,3.73,.02],[1.99*e,4.97,.05],[1.83*e,6.19,-.15],[.98*e,6.54,-.21]],1.14,14),i(3,[2.63*e,3.79,.47],[.3,.25,.35]),i(4,[2.63*e,3.87,.79],[.1,.1,.08]);let o=a(e,`Pelagic manta ray`);return e=>{o.position.set(.48*Math.sin(.5*e),1.43+.7*Math.sin(.91*e),8.26),o.rotation.set(.08,-.47+.06*Math.sin(.78*e),-.61+.095*Math.cos(.61*e),`YXZ`)}}var En,Dn=e((()=>{k(),Le(),ve(),Sn(),En=2*Math.PI})),On,kn=e((()=>{On=`uniform float seconds;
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
`}));function An(e,t){let n=[];for(let e=0;e<3;e++){let t=9-e*2;for(let r=0;r<t;r++){let i=2*Math.PI*(r/t+.043*e);n.push(new Re((t,n,r)=>{let a=(10.6-2.6*e)*t,o=(n*2-1)*Math.sin(t*2.96)**.64*(3.15-e*.44),s=1.6+e*1.36+2.7*t+o**2*.18+Math.sin(3*t);r.set(Math.cos(i)*a-Math.sin(i)*o,Math.sin(i)*a+Math.cos(i)*o,s)},16,8))}}let r=new O(ge(n),new o({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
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
      }`}));r.name=`Puget Blooms petals`,e.add(r)}function jn(e,t){let n=[],r=[[4,72,0,4847359],[6,46,1,0xff962e],[8,85,2,0xff4687],[10,52,0,5362175],[-4,65,2,0xfe4974],[-6,87,0,8360703],[-8,44,1,4521900],[-10,75,2,0xffae3f]];function i(e,t,i,o,s){let c=r.find(([t])=>t===e);if(!c)return s;let[,l,u,d]=c,f=Math.sign(e),p=t-f*o/2,m=new a(2,2,12,1),h=m.getAttribute(`position`),g=new x(d),_=[];for(let e=0;e<h.count;e++){let t=f*h.getX(e),n=h.getY(e),r=Math.min(1,Math.max(0,.5+1.5*t)),a=Math.max(0,-t-1/3)*18+3-4.5*Math.sin(r*Math.PI/2),o=Math.max(0,t-1/3)*18+3-4.5*Math.cos(r*Math.PI/2);h.setXYZ(e,p+f*a,l-22+20*n,i+o),_.push(g.r,g.g,g.b,u)}return m.setAttribute(`dye`,new E(_,4)),n.push(m),l}function s(){let r=new O(ge(n),new o({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
        attribute vec4 dye;
        varying vec4 ink;
        varying vec2 p;
        void main(){
          ink=dye;
          p=(uv*2.-1.)*vec2(1.,1.8);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:On}));r.name=`Outer waterfront lights`,e.add(r)}return{mount:i,finish:s}}var Mn=e((()=>{k(),Le(),ve(),kn()})),Nn,Pn=e((()=>{Nn=`uniform float seconds;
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
`}));function Fn(e,t,n,r,i,o){let s=document.createElement(`canvas`);s.width=1024,s.height=320;let c=s.getContext(`2d`);c.textAlign=`center`,c.shadowBlur=32,c.shadowColor=r,c.fillStyle=r,c.font=`900 154px Arial, sans-serif`,c.fillText(t,512,168,905),c.fillStyle=`#fff5ea`,c.font=`bold 60px monospace`,c.fillText(n,512,252,912);let l=new T(s);l.colorSpace=m;let u=new O(new a(o,o*320/1024),new M({map:l,transparent:!0,depthWrite:!1,blending:2,fog:!1}));u.position.set(0,i,.34),e.add(u)}function In(e,t){e.name=`Offworld passage`;let n=we(),r=e=>new o({transparent:!0,depthWrite:e,blending:e?1:2,side:e?0:2,forceSinglePass:!0,uniforms:{seconds:t,grain:{value:n}},defines:e?{PLANET:1}:{},vertexShader:`
      varying vec3 local;
      varying float facing;
      void main(){
        local=position;
        vec4 p=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*normal),normalize(-p.xyz));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:Nn}),i=new O(new y(8.9,56,36),r(!0)),a=new O(new f(9,15,100),r(!1));a.renderOrder=1;let s=new d;s.position.z=8.3,s.scale.set(.92,.92,.54),s.rotation.z=.36,a.rotation.x=1.34,s.add(i,a),e.add(s),Fn(e,`OFFWORLD`,`F R E E   P A S S A G E`,`#ff7851`,-15,31);let c=new F;for(let e of[9.8,10.4])c.shape(new l(e,.095,4,64),0xff733e,0,0,.25);for(let e=0;e<48;e++){let t=Math.PI*e/24;c.box(0xffbe8a,11.3*Math.sin(t),11.3*Math.cos(t),.25,.14,e%4?.39:1,.15,-t)}return c.mesh(e,!0),Ln(e,32,0xff5023),e=>{a.rotation.x=1.34+.11*Math.sin(e*.24)}}function Ln(e,t,n){let r=new O(new a(t,t),new o({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:new x(n)}},vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,.47*(1.-smoothstep(.09,1.,dot(p,p))));
      }`}));r.position.z=.18,e.add(r)}function Rn(e,t){let n=new d;n.name=`Reef projector`,n.position.set(-6.32,7.17,1.25),n.rotation.y=Math.PI/2,e.add(n);let r=new F,i=new F;r.box(2967380,0,0,.84,.32,.24,2.18),r.tube(1587785,0,.14,1.78,.68,.23),i.tube(7273727,0,.28,1.78,.59,.06);for(let e of[.78,1.07])i.shape(new l(e,.024,4,48),0x9cfbff,0,.41,1.78,1,1,1,0,Math.PI/2);r.mesh(n),i.mesh(n,!0);let a=pe(t);return a.scale.setScalar(1.34),n.add(a),e=>{a.position.set(0,3.02+.16*Math.sin(e*1.24),1.78),a.rotation.y=e*.17}}function zn(e,t){let n=jn(e,t),r=[Rn(e,t)];function i(i,a,o,s,c,u){function f(t,n=1){let r=new d;return r.position.set(o,t,s),r.rotation.y=Math.PI,r.scale.setScalar(n),e.add(r),r}if(i===0&&Math.abs(a)===2){let e=a>0,n=f(e?49:47);n.name=e?`Puget Blooms`:`Manta`;let i=e?0xff2471:0xff8922;Ln(n,29,i);let o=new F;o.shape(new l(10.9,.12,5,72),i,0,0,.34);for(let e of[-1,1])o.box(i,e*13,-1,.36,.19,30,.12);return o.mesh(n,!0),e?(An(n,t),Fn(n,`BLOOMS`,`P U G E T   S O U N D`,`#ff4c8a`,-15.4,24)):(r.push(Tn(n,t)),Fn(n,`MANTA`,`N I G H T   C L U B`,`#ffad4e`,-15.4,25)),{w:30,h:e?67:65}}if(i===1&&a===0){let e=f(46,1.27);return Ln(e,34,0xe92746),r.push(wn(e,t)),{w:36,h:77}}if(i===0&&a===1)return r.push(In(f(34),t)),{w:33,h:57};if(i===0&&a===-1){let e=f(27,1.55);return e.position.z-=.65,r.push(se(e,1.93)),Ln(e,19,2617087),{w:32,h:44}}if(i===1&&Math.abs(a)===2){let e=f(55),t=a>0;e.name=t?`Luna Hotel`:`Tideline Ferries`;let n=t?`#ff4579`:`#69e5ff`,r=new d;r.rotation.z=t?-Math.PI/2:Math.PI/2,e.add(r),Fn(r,t?`LUNA`:`TIDELINE`,t?`H O T E L`:`F E R R I E S`,n,0,38);let i=new F;for(let e of[-1,1])for(let n=-6;n<=6;n++)i.box(t?0xff3075:5692927,e*6.5,n*2.86,.33,.19,2.58,.12);i.mesh(e,!0);let o=new d;return o.scale.y=2.8,e.add(o),Ln(o,16,t?0xfc2367:2075903),{w:c,h:Math.max(u,83)}}return{w:c,h:i===0?n.mount(a,o,s,c,u):u}}return{tower:i,finish:n.finish,update(e,t){for(let n of r)n(e,t)}}}var Bn=e((()=>{k(),le(),Dn(),Mn(),de(),he(),Ee(),Pn()}));function Vn(e){return e<8?Math.floor(e/2)*384:1536+Math.floor((e-8)/2)*84}function Hn(){let e=document.createElement(`canvas`);e.width=1024,e.height=1792;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`;let n=72,r=()=>((n=Math.imul(n,1664525)+0x3c6ef35f)>>>0)/4294967296;Gn.forEach(([e,n],i)=>{t.save(),t.translate(i%2*512,Vn(i));let a=`#`+n.toString(16);if(t.fillStyle=`#131c28`,t.fillRect(0,0,512,84),t.strokeStyle=a,t.lineWidth=3,t.strokeRect(8,8,496,68),t.shadowColor=a,t.shadowBlur=13,t.font=i%3==0?`bold 51px Georgia`:`900 49px Arial`,t.fillStyle=`#fff2d4`,t.fillText(e,256,46,463),i>=8){t.restore();return}t.shadowBlur=0;let o=t.createLinearGradient(0,85,0,384);o.addColorStop(0,`#27192d`),o.addColorStop(.34,i%3==2?`#337e8b`:`#af643f`),o.addColorStop(1,`#281b25`),t.fillStyle=o,t.fillRect(0,86,512,298);for(let e=0;e<3;e++){let n=227+65*e;t.fillStyle=`#241626`,t.fillRect(0,n,512,9),t.fillStyle=a,t.fillRect(0,n+1,512,2);let o=[29,7,8,14][i%4];for(let e=0;e<o;e++){let s=(e+.5)*512/o,c=28+24*r();if(t.fillStyle=[`#332839`,`#663932`,`#2a4847`,`#b87a45`,`#211e2b`][Math.floor(5*r())],i%4==0)t.fillRect(s-7,n-c,14,c),t.fillStyle=`#d2a76c`,t.fillRect(s-6,n-c+9,12,3);else if(i%4==1){t.fillRect(s-14,n-29,28,29);for(let e=0;e<18;e++)t.fillStyle=e%2?a:`#2a5142`,t.beginPath(),t.arc(s+39*(r()-.5),n-24-26*r(),3+5*r(),0,2*Math.PI),t.fill()}else i%4==2?(t.fillRect(s-26,n-54,52,54),t.fillStyle=r()>.4?a:`#f48a48`,t.beginPath(),t.arc(s,n-27,17,0,2*Math.PI),t.fill(),t.fillStyle=`#172033`,t.fillRect(s-4,n-31,8,8)):(t.fillRect(s-13,n-c,26,c),t.fillStyle=`#df9756`,t.fillRect(s-9,n-c-6,18,6),t.fillRect(s-11,n-.69*c,22,c*.46))}}for(let e of[82,256,430])t.fillStyle=`#272737`,t.fillRect(e-2,86,4,47),t.fillRect(e-25,126,50,14),t.shadowColor=`#fdb262`,t.shadowBlur=25,t.fillStyle=`#fff1cc`,t.fillRect(e-19,140,38,7),t.shadowBlur=0;t.restore()});let i=new T(e);return i.colorSpace=m,i}function Un(e,t,n){let r=t.box.bind(t),i=n.box.bind(n),a=[],o=[],s=[],c=1779504,l=0xb0744a,u=4609124;function d(e,t,n,r,i,c,l,u=!1){let d=a.length/3;for(let s of[-.5,.5])for(let d of[-.5,.5])a.push(t+c*d*Math.cos(i),n+l*s,r-c*d*Math.sin(i)),o.push((e%2*512+256+506*d)/1024,1-(Vn(u?e:e%8)+(u?42-79*s:235-290*s))/1792);s.push(d,d+1,d+3,d,d+3,d+2)}for(let e of[-1,1]){let t=e>0?[2,4,3,0,11,5,13]:[7,1,6,8,12,10,9];for(let n=0;n<7;n++){let a=t[n],o=Gn[a][1],s=57.5+7*n,f=[0,2,4,4,5.4,7,8][n],p=f+4.75+n%2*.38;r(n%2?4928561:3161417,e*13.46,p*.5-.03,s,6.53,p+.06,6.99),r(c,e*13.46,p+.16,s,6.7,.32,7),r(u,e*10.13,f+2.01,s,.28,4,6.75),r(c,e*10.04,f+1.93,s,.16,3.55,6.5),d(a,e*9.94,f+1.77,s,-e*Math.PI/2,5.93,2.54),d(a,e*9.5,f+3.65,s,-e*Math.PI/2,5.88,.88,!0),r(c,e*9.92,f+3.66,s,.76,1,6.08),r(l,e*9.84,f+4.21,s,1.06,.105,6.58),i(o,e*9.47,f+3.16,s,.085,.048,6.12),r(c,e*9.85,f+.43,s,.47,.125,6.4),r(l,e*9.81,f+1.21,s,.24,.066,6.1);for(let t=-3;t<=3;t++)r(c,e*9.89,f+1.81,s+t*.99,.15,2.85,.083);for(let t of[-1,1])r(l,e*9.88,f+1.74,s+t*3.15,.31,3.4,.137),r(c,e*9.81,f+1.74,s+t*.62,.22,3.29,.077);if(r(c,e*9.91,f+.3,s,.48,.44,1.2),n>0){r(u,e*9.66,f-.074,s,1.26,.188,6.98),r(l,e*9.09,f+.889,s,.079,.066,6.93),r(c,e*9.09,f+.46,s,.049,.045,6.93);for(let t=-3;t<=3;t++)r(c,e*9.09,f+.447,s+t*1.14,.047,.912,.046);for(let t of[-1,1])r(c,e*9.63,f+.889,s+t*3.42,1.1,.066,.078),r(u,e*9.99,f*.5,s+2.92*t,.071,f,.085),r(c,e*9.67,f-.605,s+t*2.789,.865,.915,.203);i(o,e*9.26,f-.19,s,.105,.062,4.72);for(let t=0;t<4;t++)r(u,e*10.06,f-.5-t*.186,s,.369,.05,4.05)}if(r(c,9.59*e,f+3.84,s+3.27,.98,.09,.12),r(c,9.14*e,f+3.53,s+3.27,.097,.64,.096),r(l,9.14*e,f+3.17,s+3.27,.275,.126,.31),i(0xffce8c,9.14*e,f+2.954,s+3.27,.179,.318,.195),r(c,9.14*e,f+2.78,s+3.27,.221,.057,.251),n===0){d(a,e*13.46,1.81,53.968,Math.PI,5.83,2.68),r(c,13.46*e,3.71,53.75,6.27,1.24,.59),d(a,13.46*e,3.71,53.44,Math.PI,5.95,1.02,!0),i(o,13.46*e,3.03,53.55,6.13,.056,.17);for(let t=-3;t<=3;t++)r(c,13.46*e+t*.976,1.6,53.924,.086,3.14,.131);r(l,13.46*e,1.34,53.88,6.07,.076,.119)}}}let f=new P;f.setAttribute(`position`,new E(a,3)),f.setAttribute(`uv`,new E(o,2)),f.setIndex(s);let p=new O(f,new M({map:Hn()}));p.name=`Hillclimb shop windows`,e.add(p)}function Wn(e){let t=new c(0);ye(e,t);let n=[],r=zn(e,t),i=new _(new ee,be(e,t),1600),l=[],d=new C,f=new x,p=0,h=57,v=()=>(h=Math.imul(h,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<7;e++)for(let t=-10;t<=10;t++){let a=e===0&&Math.abs(t)===1?4*t:0,o=t*39+v()*6-a,s=78+e*42+v()*8,c=19+v()*16,u=21+v()*14,m=12+e*11+(e>0?110:20)*v()**2,{w:h,h:_}=r.tower(e,t,o,s-u/2,c,m),y=v(),b=v();function x(n,r,a,c,u,m=0){function h(){i.setMatrixAt(p,d.makeScale(r,a,c).setPosition(o+m,n,s)),i.setColorAt(p++,f.setRGB(u,y,b))}t>=3&&t<=6&&e>=1&&e<=4?l.push(h):h()}if(e===0&&t===0)for(let e of[-1,1]){let t=13.56*e,r=_+e*1.4;x(r*.5,6.5,r,u,0,t-o),x(r+.2,6.65,.42,u+.11,1,t-o),x(r+1.35,4.03,2.41,u*.56,.5,t-o),x(r*.5,.22,r,u+.34,1,t-o-e*2.91),n.push(new g(t,r+3.5,s-u*.36))}else{if(e===0&&Math.abs(t)===2)for(let e of[-1,1])n.push(new g(o+h*.36*e,_+3.5,s-u*.34));x(_*.5,h,_,u,0),x(_+.2,h+.1,.42,u+.1,1),x(_+2,h*.54,3.7,u*.62,.5),t%3==0&&(x(_+6,.21,10,.21,.5),x(_+11,.69,.69,.69,1));for(let e of[-1,1])x(_*.73,.28,_*.54,u+.32,1,e*h*.48)}}r.finish();let y=p;for(let e of l)e();i.count=p,i.name=`Downtown waterfront`,e.add(i);let b=new F,S=new F,w=2505802;for(let{x:e,y:t,z:r}of n){b.tube(w,e,t-1.7,r,.95,3.4);for(let n of[-.25,-1.05])S.tube(0xff945f,e,t+n,r,.99,.14)}At(e,t,n),Un(e,b,S),b.box(w,-2.5,-.33,11.5,19,.65,65),b.box(1517109,0,-2.005,222,840,4,356);for(let e=-190;e<=190;e+=5)Math.abs(e)<9||(b.box(w,e,1.54,45,.13,3.2,.13),S.box(0xffb065,e,3.21,45,.4,.22,.4));for(let e=0;e<=13;e++)for(let t of[-11.8,6.8])b.tube(w,t,-2.08,-20.5+e*4.9,.29,3.48),b.tube(0xc9764a,t,-.87,-20.5+e*4.9,.317,.15);for(let e=-11;e<=6;e+=2)b.tube(w,e,-2.1,-20.71,.24,3.6);b.box(w,0,-.09,-22.21,3.76,.23,2.56);for(let e of[-1,1]){for(let t=0;t<4;t++)b.tube(w,e*1.78,.56,-20.95-t*.79,.06,1.12);S.box(0xff9a64,e*1.78,1.13,-22.12,.09,.056,2.52),b.box(w,e*1.67,1.57,-20.73,.2,3.14,.21),S.box(0xe74670,e*1.67,1.74,-20.6,.065,2.45,.042);for(let t=0;t<6;t++)S.box(0xffc88a,e*1.41,.018,-21.19-t*.403,.27,.012,.07)}b.box(w,0,3.1,-20.73,3.73,.66,.26);let E=document.createElement(`canvas`);E.width=1024,E.height=192;let D=E.getContext(`2d`);D.fillStyle=`#111b27`,D.fillRect(0,0,1024,192),D.textAlign=`center`,D.fillStyle=`#ffb390`,D.font=`bold 42px monospace`,D.fillText(`P I E R   5 7     /     B O A R D I N G`,512,53),D.shadowColor=`#ff2a94`,D.shadowBlur=19,D.fillStyle=`#fff8df`,D.font=`900 102px sans-serif`,D.fillText(`GREAT WHEEL`,512,159);let te=new T(E);te.colorSpace=m;let ne=new O(new a(3.63,.66),new M({map:te}));ne.position.set(0,3.1,-20.58),e.add(ne),b.mesh(e),S.mesh(e,!0);let k=new u,A=new a;k.setIndex(A.index),k.setAttribute(`position`,A.getAttribute(`position`)),k.setAttribute(`seed`,new s(Float32Array.from({length:25600},v),4)),k.instanceCount=6400;let j=new O(k,new o({uniforms:{seconds:t,aboard:{value:!1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));return j.name=`rain`,j.frustumCulled=!1,e.add(j),(e,n,a,o=!1)=>{i.count=o?y:p,r.update(e,a),t.value=e,j.material.uniforms.aboard.value=n}}var Gn,Kn=e((()=>{k(),Nt(),Bn(),he(),Se(),Gn=[[`SOUND BOOKS`,0xffad62],[`RAIN CITY BLOOMS`,0xff518c],[`HARBOR VINYL`,5436634],[`NIGHT BAKERY`,0xff7956],[`PIKE TEA CO.`,7791249],[`ORCHID LAB`,6019834],[`SONIC ARCHIVE`,0xd395f5],[`MOONLIGHT CAFÉ`,0xffb767],[`TIDE PRINT SHOP`,0xf1ae54],[`MOSS & FERN`,6677654],[`GLASS PLATE`,0xf09ac0],[`ORCHARD CELLARS`,0xe6a7fc],[`SALT & SPICE`,0xff8c55],[`SUNRISE FLORIST`,0xf8729a]]})),qn,Jn=e((()=>{qn=`uniform sampler2D grain;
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
`}));function Yn(e){let t=e?128:176,n=new a(2,2,t,t),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=-r.getY(e);r.setXYZ(e,23*t+42*t**3+840*t**11,-2.2,11+48*n+29*n**3+840*n**13)}return n}function Xn(e,n,r){let i=new N(1,1);r.addEventListener(`abort`,()=>i.dispose(),{once:!0});let s=new ae,c=1.18,l={grain:{value:we()},mirror:{value:i.texture},seconds:{value:0},ferry:{value:Yt(0)},framing:{value:new b(1/c,1)}};function u(t,n){let r=new o({uniforms:l,defines:n===`bay`?{SEA:1}:{},vertexShader:Zn,fragmentShader:qn}),i=new O(t,r);return i.name=n,e.add(i),i}let d=u(new a(19,65),`deck`);d.rotation.x=-Math.PI/2,d.position.set(-2.5,0,11.5);let f=u(Yn(n),`bay`);f.renderOrder=1;let p=new v,m=new t,h=new t;function g(e){s.copy(e,!1),s.position.y*=-1,s.rotation.x*=-1,s.zoom/=c,s.updateMatrixWorld(),s.updateProjectionMatrix(),p.setComponents(0,1,0,-.004).applyMatrix4(s.matrixWorldInverse),m.set(p.normal.x,p.normal.y,p.normal.z,p.constant),h.set(Math.sign(m.x),Math.sign(m.y),1,1).applyMatrix4(s.projectionMatrixInverse),m.multiplyScalar(2/m.dot(h));let t=s.projectionMatrix.elements;t[2]=m.x,t[6]=m.y,t[10]=m.z+1,t[14]=m.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}let _=-1/0;return function(t,r,a,o,c=!0){if(l.seconds.value=a,l.ferry.value=Yt(a),l.framing.value.y=1/r.aspect,!c)return;if(r.rotation.x>=A.degToRad(r.fov/2)){_=-1/0;return}if(!o&&a>=_&&a-_<.1)return;_=a;let{width:u,height:p}=t.domElement,m=Math.min(.78,(n?640:1024)/Math.max(u,p));i.setSize(Math.max(1,Math.round(u*m)),Math.max(1,Math.round(p*m))),g(r);let h=t.getRenderTarget(),v=e.getObjectByName(`rain`),y=v?.visible,b=d.visible,x=f.visible;v&&(v.visible=!1),d.visible=f.visible=!1;try{t.setRenderTarget(i),t.render(e,s)}finally{t.setRenderTarget(h),d.visible=b,f.visible=x,v&&(v.visible=!!y)}}}var Zn,Qn=e((()=>{k(),en(),Ee(),Jn(),Zn=`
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
`}));function $n(e){let t=e.createBuffer(2,rr*5,rr);for(let e=0;e<2;e++){let n=t.getChannelData(e),r=0;for(let e=0;e<n.length;e++){let t=ir();r+=.045*(t-r),n[e]=.19*t+1.4*r}for(let e=0;e<520;e++){let e=Math.floor(Math.random()*n.length),t=.51*Math.random()**4;for(let r=0;r<410;r++)n[(e+r)%n.length]+=ir()*t*(1-r/410)**3}}return t}function er(e){let t=e.createBuffer(1,rr*13,rr),n=t.getChannelData(0),r=0,i=0;for(let e=0;e<n.length;e++){let t=ir();r+=.036*(t-r),i+=.26*(t-i),n[e]=.68*r+.09*i}for(let e of[.2,2.5,5.6,7.1,10.5]){let t=.65+Math.random()*.55,a=rr*(1.7+Math.random()*1.6),o=Math.round(e*rr);for(let e=0;e<a;e++){let s=e/a,c=Math.min(1,s*7)*(1-s)**2*t,l=ir();r+=.05*(l-r),i+=.39*(l-i),n[(o+e)%n.length]+=c*(r*1.7+i*.48)}}return t}function tr(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=[];function r(t,r,i,a){let o=e.createGain();o.gain.value=0;let s=e.createBufferSource();return s.buffer=t,s.loop=!0,s.playbackRate.value=r,s.connect(o).connect(a),s.start(0,i),n.push(s),o.gain}function i(){let n=e.createStereoPanner();return n.connect(t),n}let a=er(e),o=[-12,7].map((e,t)=>{let n=i();return{x:e,pan:n.pan,volume:r(a,t?1.07:.93,t*5.3,n)}}),s=e.createBiquadFilter();s.type=`lowpass`,s.connect(t);let c=r($n(e),1,0,s),l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=410,l.Q.value=.72,l.connect(t);let u=r(a,1.38,1.8,l),d=e.createOscillator();d.type=`triangle`,d.frequency.value=87;let f=e.createGain();f.gain.value=0,d.connect(f).connect(t),d.start();let p=new AbortController,m=[[-6.2,5.8,25],[1.67,3.1,-20.73]].map(([t,n,r])=>{let a=e.createGain();a.gain.value=0;let o=e.createBiquadFilter();o.type=`lowpass`;let s=i();return a.connect(o).connect(s),{x:t,y:n,z:r,gain:a,tone:o,pan:s}}),h=-1/0,g=ce(e,m.map(e=>e.gain),p.signal,()=>h),_=i(),v=e.createGain();v.connect(_);let y=new Set;function b(t,n,r,i,a,o=!1){let s=e.createOscillator(),c=e.createGain();return s.connect(c).connect(t),s.frequency.value=n,c.gain.setValueAtTime(0,r),o?c.gain.linearRampToValueAtTime(i,r+.007):(s.type=`triangle`,s.frequency.setValueAtTime(n*.974,r),s.frequency.linearRampToValueAtTime(n,r+.19),c.gain.linearRampToValueAtTime(i,r+.27),c.gain.linearRampToValueAtTime(i*.85,r+a*.62)),c.gain.exponentialRampToValueAtTime(1e-5,r+a),y.add(s),s.onended=()=>y.delete(s),s.start(r),s.stop(r+a),s}function x(t){t>g.next-4&&t<g.next+7&&(t=g.next+7),h=t,b(v,110,t,.062,2.9);let n=b(v,164.6,t+.076,.042,3.1);n.onended=()=>{y.delete(n)&&x(e.currentTime+49+Math.random()*17)}}function S(){for(let e of y)e.stop();y.clear(),h=-1/0}let C,w=NaN,ee=NaN,T=NaN,E=NaN;function D(){S(),g.reset(),x(e.currentTime+11),C=void 0}function te(n,r,i){let{x:a,y:l,z:p}=n.position,h=n.rotation.y,g=e.currentTime,y=(e,t)=>(e*Math.cos(h)-t*Math.sin(h))/Math.max(1,Math.hypot(e,t)),x=(i===void 0?55:Yt(i))-a,S=-100-p;if(_.pan.setTargetAtTime(.64*y(x,S),g,.1),v.gain.setTargetAtTime((r?.74:1)/(1+(Math.hypot(x,S)/230)**2),g,.22),C===r&&a===w&&l===ee&&p===T&&h===E)return;w=a,ee=l,T=p,E=h,C===!1&&r&&(b(t,698,g,.054,1.28,!0),b(t,1412,g,.023,.73,!0),b(t,1894,g,.01,.42,!0)),C=r;let D=Math.max(0,Math.min(1,(l-1.62)/49));for(let e of o){let t=Math.hypot(e.x-a,Math.min(0,p+21),l+2.2);e.pan.setTargetAtTime(.77*y(e.x-a,Math.max(0,-21-p)),g,.085),e.volume.setTargetAtTime((r?.36:.82)/(1+t/12),g,.25)}for(let e of m){let t=e.x-a,n=e.z-p,i=Math.hypot(t,e.y-l,n),o=1/(1+(i/53)**2),s=(t*Math.cos(h)-n*Math.sin(h))/Math.max(1,i);e.pan.pan.setTargetAtTime(.77*s,g,.085),e.gain.gain.setTargetAtTime((r?.31:.38)*o,g,.17),e.tone.frequency.setTargetAtTime((r?4300:8e3)*(.58+.42*o),g,.17)}s.frequency.setTargetAtTime(r?1650:7300,g,.2),c.setTargetAtTime(r?.17:.29,g,.18),u.setTargetAtTime(r?.32+.57*D:0,g,.54),f.gain.setTargetAtTime(r?.021:0,g,.36),d.frequency.setTargetAtTime(87+15*D,g,.45)}D(),t.gain.setTargetAtTime(.83,e.currentTime,.055);function O(){if(!p.signal.aborted){t.disconnect(),p.abort(),g.reset(),S(),d.stop();for(let e of n)e.stop()}}return{update:te,reset:D,dispose:O}}function nr(){return ze(tr)}var rr,ir,ar=e((()=>{ue(),en(),rr=24e3,ir=()=>Math.random()-.5}));async function or(e,t,r){let a=new h;a.fog=new n(1266026,.0034);let o=new i(9820671,1.3);o.position.set(-4,10,6);let s=new ie(0xff267f,105,31);s.position.set(0,7,-21),a.add(o,s,new p(0xaadfff,7688824,1.7)),r.throwIfAborted();async function c(){await new Promise(requestAnimationFrame),r.throwIfAborted()}let l=hn(a);await c();let u=an(a);await c();let d=Wn(a);await c();let f=Ft(a),m=Xn(a,e,r);await c();let _=rt(a),v=vt(a),y=document.querySelector(`h1`);await c();let b=He(a),x=Qe(a),S=Oe(a,new g,[{x:-4.72,z:22,yaw:-1.4,height:1.02,coat:2572390,accent:0xf35944,gear:`umbrella`},{x:-4.43,z:20.21,yaw:-.94,height:.94,coat:0x9f4331,accent:0xffac45,gear:`pack`},{x:4.87,z:18.21,yaw:1.8,height:1.03,coat:4613498,accent:1154720,gear:`umbrella`},{x:5.07,z:16.42,yaw:1.81,height:.96,coat:0xd78737,accent:0xc24a32,gear:`phone`},{x:-2.64,z:7.25,yaw:-1.97,height:1.05,coat:3760222,accent:0xf09131,gear:`umbrella`,walk:[0,9.54,7.2]},{x:-4.76,z:9.04,yaw:-1.5,height:.98,coat:7881306,accent:0xace2e4,gear:`cap`},{x:3.67,z:-10,yaw:1.39,height:1,coat:8923462,accent:2666184,gear:`pack`,walk:[0,13,2]},{x:-4.32,z:-6.5,yaw:-2,height:1.01,coat:3302243,accent:0xd23569,gear:`umbrella`},{x:-4.62,z:-8.29,yaw:-.73,height:.93,coat:6769987,accent:0xe0a458,gear:`cap`},{x:-3.99,z:-17,yaw:2.85,height:1.01,coat:2311259,accent:0xc14b28,gear:`phone`},{x:4.96,z:-17.73,yaw:2.8,height:1,coat:9911606,accent:0xfc9d3b,gear:`umbrella`}]),C=new URLSearchParams(location.search).get(`omit`)!==`reflection`,w=Ne();Fe(a,`pier`);let ee=nr(),T=matchMedia(`(prefers-reduced-motion: reduce)`);T.addEventListener(`change`,t,{signal:r});let E=document.querySelector(`#board`),D=document.querySelector(`#leave`),te=document.querySelector(`.place p`),O=E.querySelector(`span`),ne=new g,k,A=0,j=0,M=0,N=!1,P;function re(){P?.dispose(),P=void 0}r.addEventListener(`abort`,re,{once:!0});let ae=()=>document.body.classList.contains(`clean`);function oe(){k&&!E.hidden&&!ae()&&w.board(k.position,T.matches)&&(j=k.rotation.x,M=k.rotation.y,k.rotation.set(T.matches?-.33:-.18,T.matches?-.43:0,0,`YXZ`),E.hidden=!0,t())}function se(){k&&w.aboard&&(w.leave(k.position),D.hidden=!0,t())}Ce(E,oe,r),Ce(D,se,r),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.ctrlKey||e.metaKey||(e.code===`KeyE`&&!ae()&&(w.aboard?se():oe()),e.code===`Escape`&&se())},{signal:r});function ce(){re(),w.reset(),A=0,N=!1,E.hidden=D.hidden=!0,ee.reset()}function le(e,t){P&&(T.matches||P.advance(t))&&re(),k=e,T.matches||(A+=t),w.aboard||(e.position.y=1.62+z(e.position.z));let n=w.advance(e.position,t,T.matches);N&&!w.aboard&&e.rotation.set(j,M,0,`YXZ`),N=w.aboard,e.updateMatrixWorld(),ne.set(0,1.56,-22).project(e);let r=w.ready(e.position)&&Math.abs(ne.x)<.96&&Math.abs(ne.y)<.96&&ne.z>-1&&ne.z<1;E.hidden===r&&(E.hidden=!r),D.hidden===N&&(D.hidden=!N);let i=T.matches?`View from the top`:`Ride the Great Wheel`;O.textContent!==i&&(O.textContent=i),document.body.classList.toggle(`counter`,r||N);let a=!N&&e.position.z>44,o=a?`Pike Hillclimb`:`Pier 57`;y.textContent!==o&&(y.textContent=o);let s=a?e.position.z>70?`23:54   /   WESTERN AVENUE`:`23:55   /   ALASKAN WAY`:e.position.z<0?`23:56   /   GREAT WHEEL`:`23:56   /   ELLIOTT BAY`;return te.textContent!==s&&(te.textContent=s),ue(e,n,!1),x(e,A,T.matches),ee.update(e,N,A),!T.matches||w.moving}function ue(e,t,n){l(t,A),u(A),f(A),_(A),b(A),v(A),S(A,0,e),d(A,N||n,T.matches,n)}let de=new g(0,0,-10);return{scene:a,sound:ee,sendOff(e){re(),P=e},overPier(e,t){A+=t,ue(e,w.advance(de,t,T.matches),!0)},update:le,reset:ce,constrain(e,t,n){!w.aboard&&!Ye(e,t,n)&&w.constrain(e,t,n)},reflect(e,t,n){m(e,t,A,n,C)}}}e((()=>{Je(),$e(),ft(),Ze(),Tt(),k(),Te(),Bt(),ln(),Ie(),De(),bn(),Kn(),Qn(),ke(),ar()}))();export{or as pier};