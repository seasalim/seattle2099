import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{A as t,C as n,D as r,E as i,F as a,I as o,L as s,M as c,N as l,O as u,S as d,T as f,_ as p,b as m,c as h,d as g,f as _,h as v,j as y,k as b,l as x,m as S,o as C,p as w,v as T,w as ee,z as E}from"./bakery-site-B8ZyzW9n.js";import{t as D}from"./cab-departure-BayOuAaB.js";import{a as te,c as O,l as ne,n as re,o as ie,s as k,t as ae}from"./work-lights-BwrIeWV7.js";import{d as A,f as oe,v as se,y as j}from"./index-DtUQ4pY4.js";import{n as ce,t as le}from"./venues-Don-i4dn.js";import{Dt as ue,Et as de,Mt as fe,Pt as pe}from"./stock-CLaZyi0C.js";import{B as me,Bt as M,Ct as he,E as ge,Et as N,F as P,Gt as _e,H as ve,Ht as ye,I as be,Kt as xe,L as Se,Lt as Ce,M as we,N as Te,Ot as Ee,Qt as De,Rt as Oe,T as ke,U as Ae,V as je,Vt as Me,Zt as Ne,_ as Pe,b as F,bt as Fe,c as Ie,ct as Le,en as Re,f as ze,ft as Be,h as Ve,in as I,jt as He,k as Ue,l as We,lt as L,m as Ge,ot as Ke,q as qe,qt as Je,r as R,rn as z,sn as Ye,u as Xe,ut as Ze,wt as Qe,xt as $e,y as et,z as tt}from"./three-DD_OUfAr.js";import{A as nt,I as rt,L as it,M as at,N as ot,P as st,R as ct,h as lt,j as ut,m as dt,n as ft,t as pt,z as mt}from"./sound-session-BN9s7Bde.js";import{m as ht,p as B}from"./analytics-TFV36oj8.js";import{b as gt,c as _t,d as vt,f as yt,g as bt,h as xt,i as St,l as Ct,m as wt,n as Tt,p as Et,s as Dt,u as Ot,v as kt}from"./summit-port-Bl8-f6Y8.js";import{c as At,o as jt,s as Mt}from"./rail-path-DhxxbSmW.js";import{a as Nt,c as Pt,i as Ft,l as It,n as Lt,o as Rt,r as zt,s as Bt,t as Vt,u as Ht}from"./spire-BNwleCxT.js";import{a as Ut,c as Wt,i as Gt,l as Kt,n as qt,o as Jt,r as Yt,s as Xt}from"./tower-lots-BKhFt6jb.js";import{i as Zt,n as Qt,r as $t,t as en}from"./light-art-B1IoITde.js";import{n as tn,t as nn}from"./air-traffic-MbaV04LN.js";import{C as rn,S as an,T as on,b as sn,n as cn,t as ln,w as un,y as dn}from"./shoppers-DcoUV3q1.js";import{n as fn,t as pn}from"./transit-audio-DNxDlmsK.js";import{n as mn,t as hn}from"./paving-CR_ZnrNM.js";import{a as gn,i as _n,n as vn,o as yn,r as bn,s as xn,t as Sn}from"./lift-signs-tDReSqjh.js";import{n as Cn}from"./print-grain-BCKe49LH.js";var wn,Tn=e((()=>{wn=`uniform float sunlight;\r
\r
// The dial lights the centre first. Carry a bright leading edge out to the\r
// windows, followed by a sustained warm wash. Position is in campus metres.\r
vec2 lightWave(vec3 p) {\r
  float distanceFromCentre = abs(p.x - 6.) + .35 * abs(p.z + 67.);\r
  float front = 44. * sunlight - 4. - distanceFromCentre;\r
  return vec2(smoothstep(-2.3, 1.3, front), exp(-.39 * front * front));\r
}\r
`})),En,Dn=e((()=>{En=`varying vec3 tone,world,n;\r
varying vec4 strand;\r
\r
void main() {\r
  vec3 v = normalize(cameraPosition - world);\r
  vec3 side = normalize(n);\r
  vec3 mirror = reflect(-v, side);\r
  float grazing = 1. - abs(dot(side, v));\r
  float rim = grazing * grazing;\r
  float t = strand.x;\r
  float a = atan(strand.y, strand.z);\r
  float seed = strand.w;\r
  // Fine canes twist just below the surface. The ribs pick up the long\r
  // strip lights and the blue sky across the glass roof as the eye moves.\r
  float turn = 3. * a + 16. * t * (seed - .53) + seed * 6.;\r
  float thread = pow(.5 + .5 * cos(turn), 12.);\r
  float stria = .5 + .5 * sin(4. * turn + 1.5 * sin(t * 12.));\r
  float thick = (1. - .52 * t) * (1. - .65 * rim);\r
  float stain = .82 + .09 * stria - .21 * thread;\r
  float trans = .16 + .54 * abs(side.y) + .68 * rim + .39 * t;\r
  vec3 color = tone * vec3(1., 1. - .63 * thick, .62) * trans * stain;\r
  float sky = max(0., mirror.y);\r
  float lamps = pow(abs(mirror.z), 6.) * pow(.5 + .5 * cos(15. * mirror.y), 18.);\r
  float strip = pow(max(0., dot(mirror, normalize(vec3(-.11,.96,.35)))), 26.);\r
  float edge = smoothstep(.48, .94, grazing);\r
  color += vec3(.69,.87,1.) * (.22 * sky * rim + .51 * lamps + .82 * strip + .31 * edge);\r
  color += vec3(.66,.25,.045) * (thread * .25 + rim * .82);\r
  vec2 light = lightWave(world);\r
  vec3 amber = vec3(1.,.29 + .35 * seed,.062 + .21 * t);\r
  color += amber * ((.09 + .48 * thread + .14 * stria + .18 * rim) * light.x + (.84 + .61 * rim) * light.y);\r
  color += vec3(.8,.49,.21) * (light.x + light.y) * pow(.5 + .5 * cos(turn - 2.3), 26.);\r
  gl_FragColor = vec4(color, 1.);\r
  #include <colorspace_fragment>\r
}\r
`}));function On(e,t,n,r){let i=[],a=[],o=[],s=[],c=341;function l(){return((c=Math.imul(c,1664525)+0x3c6ef35f)>>>0)/4294967296}let u=e=>new I(e,5.87+1.02*Math.sin(e*.24),-67+1.86*Math.sin(e*.16)),d=[0xff7233,0xff9d27,0xff4521,0xffb33a,0xea240f,0xffdb44],f=Array.from({length:29},(e,t)=>u(-22+2*t));t.shape(new De(new Ge(f),56,.23,8,!1),kn,0,0,0),t.box(An,6,11.69,-67,64,.119,.125);for(let e=0;e<201;e++){let r=e>=134,c=-22+56*(r?(e-133.5)/67:e/134),f=u(c),p=e*2.39996,m=(r?.69:1)*(1.34+l()*2.23)*(.89+.17*Math.sin(c*.37)),h=(l()>.54?1:-1)*(2.6+l()*2.9),g=(l()-.5)*5.3,_=.12+l()*.17,v=new Pe(d[e%d.length]),y=[],b=r?8:11,x=r?18:26;for(let e=0;e<=x;e++){let t=e/x,n=p+h*t*t*.51,r=m*Math.sin(t*1.95),i=g*t+1.67*Math.sin(t*h),a=f.y+r*Math.sin(n);y.push(new I(Ke.clamp(f.x+i,-25.8,37.8),a<3.9?3.9-1.02*Math.tanh((3.9-a)/1.02):a,f.z+r*Math.cos(n)*1.13))}let S=new I,C=new I(0,0,1),w=new I,T=new I;for(let t=0;t<=x;t++){let n=t/x;S.subVectors(y[Math.min(x,t+1)],y[Math.max(0,t-1)]).normalize(),w.crossVectors(S,C).normalize(),C.crossVectors(w,S);let c=(r?.54:1)*_*(1-n*.996)**.62*(1+.46*Math.sin(n*8)),l=i.length/3;for(let r=0;r<b;r++){let u=r*Math.PI*2/b+1.8*n,d=c*(1+.09*Math.sin(u*4-7*n));if(T.copy(y[t]).addScaledVector(C,d*Math.sin(u)).addScaledVector(w,d*Math.cos(u)),i.push(T.x,T.y,T.z),o.push(v.r,v.g*(.61+n),v.b),s.push(n,Math.sin(u),Math.cos(u),e*.618%1),!t)continue;let f=l+r,p=l+(r+1)%b;a.push(f-b,f,p-b,p-b,f,p)}}!r&&e%9==0&&(t.tube(An,f.x,(11.6+f.y)/2,f.z,.024,11.6-f.y),t.box(An,f.x,11.65,(f.z-67)*.5,.069,.08,Math.abs(f.z+67)+.09),n.add(f.x,f.y,f.z,jn,3.5))}let p=new Xe;p.setAttribute(`position`,new we(i,3)),p.setAttribute(`color`,new we(o,3)),p.setAttribute(`vein`,new we(s,4)),p.setIndex(a),p.computeVertexNormals();let m=new M({vertexColors:!0,uniforms:{sunlight:r},vertexShader:`
      attribute vec4 vein;
      varying vec3 tone,world,n;
      varying vec4 strand;
      void main(){
        tone=color;
        strand=vein;
        world=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:wn+`
`+En}),h=new L(p,m);return h.name=`Solar braid`,e.add(h),h}var kn,An,jn,Mn=e((()=>{R(),Tn(),Dn(),kn=9720873,An=2440267,jn=0xff7735}));function Nn(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=d.front-1;for(let e=0;e<10;e++){let i=d.left+4.5+e*6+(e>=5?6:0),u=[1,2,0,3,4,2,1,4,0,3][e],f=new Pe(Fn[e]),p=new Je(Pn[u].map(([e,t])=>new z(e,t))),m=u===1||u===3,h=[9,5,12,6,8][u],g=m?.091:.022,_=(e%2==0?1:-1)*(m?1.63:2.75);for(let t=0;t<=28;t++){let n=t/28,r=p.getPoint(n),u=a.length/3;for(let d=0;d<48;d++){let p=d/48*2*Math.PI,v=Math.cos(h*(p+n*_*.32)),y=r.x*(1+v*(m?.136:.047)*n),b=r.y+g*n*n*n*(v+Math.sin(p+e)),x=(m?.105:.038)*n*n;if(a.push(i+Math.cos(p)*y+x,1+b,l+Math.sin(p)*y),s.push(f.r,f.g,f.b),c.push(Math.sin(p+_*n),Math.cos(p+_*n),n),!t)continue;let S=u+d,C=u+(d+1)%48;o.push(S-48,S,C-48,C-48,S,C)}}t.box(1188145,i,.475,l,.83,.95,.83),t.box(0xb1733b,i,.938,l,.89,.044,.89),t.box(2700600,i,.968,l,.84,.052,.84),t.box(0x9c673a,i,.83,l-.42,.32,.076,.017),n.tube(0xffe2a8,i,.99,l,.29,.02),n.box(0xffb569,i,.94,l,.894,.009,.894),r.add(i,1.124,l,Fn[e],.57)}let u=new Xe;u.setAttribute(`position`,new we(a,3)),u.setAttribute(`color`,new we(s,3)),u.setAttribute(`line`,new we(c,3)),u.setIndex(o),u.computeVertexNormals();let f=new M({vertexColors:!0,side:2,uniforms:{sunlight:i},vertexShader:`
      attribute vec3 line;
      varying vec3 point,tone,thread,n;
      void main(){
        point=position;
        tone=color;
        n=normal;
        thread=line;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:wn+`

      varying vec3 point,tone,thread,n;
      void main(){
        vec3 v=normalize(cameraPosition-point);
        vec3 side=normalize(n);
        vec3 ray=reflect(-v,side);
        float rim=pow(1.-abs(dot(side,v)),2.);
        float a=atan(thread.x,thread.y);
        float t=thread.z;
        float cane=pow(.5+.5*sin(13.*a+3.*t),10.);
        float glint=pow(.5+.5*cos(ray.x*17.),28.)*max(.0,ray.y);
        vec3 c=tone*(.26+.54*rim+.44*abs(side.y)+.68*exp(-t*6.));
        c+=vec3(.78,.92,1.)*(.34*rim+.85*glint);
        vec2 lamp=lightWave(point);
        c+=vec3(.84,.52,.22)*(.39*cane+.6*smoothstep(.94,1.,t)+.55*lamp.y+.18*lamp.x);
        if(!gl_FrontFacing)c*=.46;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),p=new L(u,f);p.name=`Window collection`,e.add(p)}var Pn,Fn,In=e((()=>{R(),n(),Tn(),Pn=[[[.11,0],[.12,.04],[.29,.24],[.28,.4],[.087,.73],[.081,1.04],[.17,1.1]],[[.082,0],[.123,.05],[.11,.15],[.26,.32],[.33,.67],[.3,.73]],[[.096,0],[.15,.06],[.32,.31],[.31,.47],[.21,.62],[.16,.63]],[[.11,0],[.17,.08],[.087,.39],[.105,.61],[.25,.84],[.308,.88]],[[.126,0],[.175,.045],[.25,.41],[.217,.7],[.066,.882],[.053,1.16],[.078,1.19]]],Fn=[0xd4412b,2007223,0xfa8a19,0xe65434,2534825,0xf47b28,4231129,0xb62639,0xe68736,3058608]})),Ln,Rn=e((()=>{Ln=`// Etched layers of the Sound behind an enamelled bronze bezel. The last\r
// arc of the sun clears the ridgeline as the wave reaches both ends.\r
varying vec2 face;\r
uniform float sunlight;\r
float ridge(float x) {\r
  return .12*sin(4.3*x)+.054*sin(11.*x+.4)+.026*sin(28.*x)+.013*sin(65.*x)-.1;\r
}\r
void main(){\r
  vec2 p=face;\r
  float dawn=smoothstep(.0,.92,sunlight);\r
  vec2 sun=p-vec2(.01,-.24+.6*dawn);\r
  float r=length(sun);\r
  float horizon=ridge(p.x);\r
  float cloud=.5+.5*cos(p.y*95.+sin(p.x*5.+p.y*7.)*.57);\r
  float line=pow(.5+.5*cos(67.*r),5.);\r
  vec3 c=mix(vec3(.01,.076,.109),vec3(.24,.049,.009),dawn);\r
  vec3 edge=vec3(.97,.41,.11);\r
  c+=edge*(.03+.6*dawn)*exp(-2.*r);\r
  c+=edge*line*(.08+.09*dawn);\r
  float sunEdge=1.-smoothstep(.307,.317,r);\r
  c=mix(c,vec3(1.,.26+.38*dawn,.048+.16*dawn),sunEdge);\r
  c+=edge*exp(-abs(r-.32)*21.)*.47;\r
  c*=.88+.12*cloud;\r
  // Each dark ridge carries one gold edge, like a cut sheet of metal.\r
  for(int i=0;i<3;i++){\r
    float f=float(i);\r
    float h=max(horizon-.088*f,-.43);\r
    c=mix(vec3(.012,.017,.026)*(.5+f*.39),c,smoothstep(h-.006,h+.006,p.y));\r
    c+=edge*exp(-abs(p.y-h)*90.)*(.3+.2*dawn);\r
    horizon=ridge(p.x+f+2.);\r
  }\r
  if(p.y<-.42){\r
    float ripple=pow(.5+.5*cos(p.y*126.),4.);\r
    float shaft=exp(-abs(p.x+.054*sin(p.y*39.))*5.);\r
    c=vec3(.009,.073,.098)*(.69+.35*cloud);\r
    c+=edge*ripple*(.092+shaft*(.35+.69*dawn));\r
  }\r
  float glass=1.-smoothstep(.866,1.,length(p));\r
  c*=.29+.71*glass;\r
  gl_FragColor=vec4(c,1.);\r
  #include <colorspace_fragment>\r
}\r
`}));function zn(e,t,n,r,i,a,o=!1){let s=document.createElement(`canvas`);s.width=1024,s.height=128;let c=s.getContext(`2d`);c.fillStyle=`#0b1620`,c.fillRect(0,0,1024,128),c.fillStyle=`#ffdea0`,c.textAlign=`center`,c.textBaseline=`middle`,c.font=`bold 73px Arial`,c.fillText(t,512,68,930);for(let e of[6,121])c.fillRect(0,e,1024,2);let l=new ze(s);l.colorSpace=Oe,l.anisotropy=4;let u=new L(new N(a,a/8),new Ze({map:l}));u.position.set(n,r,i),o&&(u.rotation.y=Math.PI),e.add(u)}function Bn(e,t,n,r){let{entry:i,front:a}=d,o=new Ge([new I(38.5,0,-39.66),new I(24,0,-44),new I(10.5,0,-47.6),new I(i,0,-50.4),new I(i,0,a+.51)]);for(let e of o.getSpacedPoints(35))n.tube(Gn,e.x,.012,e.z,.107,.017),r.tube(Yn,e.x,.023,e.z,.072,.009);let s=a-.24;n.box(Kn,i,3.13,s,6,.29,.37),n.box(qn,i,3.27,s,6,.03,.38),r.box(Jn,i,2.99,s,5.47,.037,.25),zn(e,`P L A Z A     /     E X I T`,i,3.33,a-.47,4.86,!0);for(let e of[-.28,-.11,.05])n.box(Gn,i,.009,a+e,5.66,.013,.046);let c=[],l=new N(2.76,2.9),u=new xe(.023,7,5);for(let o of[-1,1]){n.box(Kn,i+o*2.88,1.5,a,.24,3,.24),r.box(Yn,i+o*2.87,1.56,a,.048,2.75,.27);let d=new P;d.name=`Sliding glass door`;let f=new B,p=new L(l,t);p.position.set(o*1.38,1.51,0),d.add(p);for(let e of[.105,2.91])f.box(Gn,o*1.38,e,0,2.76,.18,.085);for(let e of[.026,2.72])f.box(qn,e*o,1.5,0,.052,2.94,.088);for(let e of[1.16,1.21])f.box(Wn,o*1.38,e,0,2.76,.015,.021);for(let e=0;e<23;e++)f.shape(u,Jn,o*(.139+.112*e),1.28,0);for(let e of[-1,1]){let t=new Ne(.46,.015,6,40,Math.PI-.16);t.rotateZ((o===1?-.5:.5)*Math.PI+.08),f.shape(t,qn,0,1.79,e*.023);for(let t=-6;t<=6;t++){let n=t*.224,r=t%3==0?.564:.53;f.box(qn,o*r*Math.cos(n),1.79+r*Math.sin(n),e*.023,t%3==0?.145:.07,.013,.01,o*n)}}f.mesh(d),d.position.set(i,0,s),e.add(d),c.push(d)}return e=>{c[0].position.x=i-2.79*e,c[1].position.x=i+2.79*e}}function Vn(e,t,n,r){let{x:i,z:a}=T,o=new qe([new z(0,0),new z(.43,.018),new z(.45,.06),new z(.39,.12),new z(.21,.23),new z(.16,.82),new z(.23,.94),new z(.41,1.012),new z(.43,1.12),new z(.389,1.154),new z(0,1.154)],48);t.shape(o,Kn,i,0,a);let s=(e,t,n,r,o)=>{o.shape(new Ne(e,t,7,52).rotateX(Math.PI/2),r,i,n,a)};s(.438,.012,.07,qn,t),s(.422,.018,1.111,Wn,t),s(.415,.012,1.056,Yn,n),s(.315,.008,1.16,Jn,n),s(.186,.013,1.16,qn,t);for(let e=0;e<48;e++){let r=e*Math.PI/24,o=e%6==0?.248:.265,s=new Ie(e%6==0?.093:.061,.007,.011).rotateY(-r);n.shape(s,e%6==0?Jn:Yn,i+o*Math.cos(r),1.16,a+o*Math.sin(r)),e%2==0&&t.tube(Wn,i+.196*Math.cos(r),.55,a+.196*Math.sin(r),.012,.72)}let c=new Ze({color:Yn}),l=new L(new xe(.16,32,16),c);l.name=`Solar braid light control`,l.scale.y=.75,l.position.set(i,1.164,a),e.add(l),r.add(i,1.24,a,Yn,.63);for(let e of[.81,.856,.98])s(e,.009,.02,e===.856?Jn:qn,e===.856?n:t);let u=new Pe(0xfff4bd),d=new Pe(Yn);return e=>c.color.copy(d).lerp(u,Math.min(1,e*6))}function Hn(e,t,n,r){let i=d.entry,a=4.58,o=d.back+.508;for(let[e,n]of[[1.79,.09],[1.96,.036],[2.19,.023]])t.shape(new Ne(e,n,9,96),qn,i,a,o);n.shape(new Ne(1.72,.016,6,96),Yn,i,a,o+.025);for(let e=0;e<72;e++){let n=e*Math.PI/36,r=e%6==0?2.05:2.032;t.box(qn,i+r*Math.cos(n),a+r*Math.sin(n),o,e%6==0?.252:.127,.023,.06,n)}let s=new L(new Ve(1.766,96),new M({uniforms:{sunlight:r},vertexShader:`varying vec2 face;
    void main(){
      face=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:Ln}));s.name=`Sunbreak over the Sound`,s.position.set(i,a,o),e.add(s)}function Un(e,t,n,r,i){let a=d.back;Hn(e,t,n,i);let o=new P;o.position.set(d.right-.097,3.41,-68),o.rotation.y=-Math.PI/2,e.add(o),zn(o,`G L A S S H O U S E`,0,0,0,11.89);for(let e of[-19,-7,19,31]){for(let n of[-2.63,2.63])t.box(Kn,e+n,.235,a+.83,.21,.47,.64);for(let n=0;n<9;n++)t.box(n%3?8865580:0xb26437,e,.47,a+.51+n*.077,6.32,.089,.064);n.box(Yn,e,.39,a+1.064,5.31,.035,.072)}for(let e=0;e<=10;e++){let i=-24+6*e;for(let e of[-1,1])t.box(Kn,i+e*2.57,4,a+.32,.24,8,.39),t.box(Gn,i+e*2.43,4,a+.49,.057,8,.09),n.box(Yn,i+e*2.48,3.81,a+.467,.03,6.79,.054);t.box(Gn,i,7.62,a+.38,5.21,.07,.31),n.box(Jn,i,7.57,a+.48,4.85,.032,.036),r.add(i,7.49,a+.49,Yn,1.26,2.61)}let s=new L(new N(65.82,7.42),new M({uniforms:{sunlight:i},vertexShader:`
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:wn+`

      varying vec3 world;
      void main(){
        float x=world.x-6.,y=world.y;
        float bay=abs(mod(x+3.,6.)-3.);
        float rib=.5+.5*cos(x*49.)*(1.-smoothstep(.018,.071,fwidth(x)));
        float gold=exp(-abs(2.53-bay)*4.)+.35*exp(-abs(7.56-y)*1.55);
        vec2 fire=lightWave(world);
        vec3 base=vec3(.013,.023,.031)*(.46+rib);
        base+=vec3(.264,.06,.014)*gold*(.35+.65*rib);
        float curve=sin(x*.36)*.93+.24*sin(x*.82);
        float band=y-3.98-curve;
        float line=abs(fract(band*4.3)-.5);
        float print=1.-smoothstep(.021,.054+min(.32,fwidth(band)*2.8),line);
        vec3 copper=vec3(.56,.193,.048)*(.4+.2*sin(x*.3)+.4*fire.x+fire.y);
        base+=copper*exp(-band*band*.64)*(.1+.7*print)*(.55+.45*rib);
        base+=copper*exp(-abs(band)*.81)*fire.x*.36;
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }`}));return s.position.set(6,3.91,a+.245),e.add(s),t.box(Gn,6,1.75,a+.304,4.65,.66,.15),zn(e,`S O L A R    B R A I D`,6,1.75,a+.397,4.56),Vn(e,t,n,r)}var Wn,Gn,Kn,qn,Jn,Yn,Xn=e((()=>{R(),ht(),n(),Tn(),Rn(),Wn=0xb36735,Gn=5846829,Kn=792612,qn=0xe5ac67,Jn=0xffe6b6,Yn=0xff7935})),Zn,Qn=e((()=>{Zn=`uniform sampler2D rain;\r
uniform float seconds;\r
varying vec3 world, n;\r
\r
// Round beads on an inclined surface, and narrow tails where drops merge.\r
vec2 beads(vec2 p, float t) {\r
  vec2 lane = floor(p);\r
  float seed = texture2D(rain, (lane+.5)/256.).r;\r
  float speed = .5 + texture2D(rain, vec2(lane.x+.5,24.5)/256.).r;\r
  vec2 q = p - vec2(0.,t * speed);\r
  vec2 offset = floor(q);\r
  float f = texture2D(rain,(offset+.5)/256.).r;\r
  vec2 local = fract(q) - .5;\r
  local.x += .19 * sin(offset.y*3.7+f*9.) + .06 * sin(q.y*4.);\r
  local.y += .09 * sin(f * 5.);\r
  float streak = (1.-smoothstep(.009,.053,abs(local.x))) * smoothstep(-.4,-.08,local.y) * (1.-smoothstep(.08,.18,local.y));\r
  float r = length(local*vec2(1.,2.46));\r
  float bead = 1.-smoothstep(.025,.104,r);\r
  return vec2(streak*.26+bead, bead*smoothstep(-.028,.019,local.y)) * smoothstep(.13,.92,f) + .01*seed;\r
}\r
void main(){\r
  vec3 dir = cameraPosition - world;\r
  vec3 eye = normalize(dir);\r
  vec3 normal = normalize(n);\r
  float rim = 1.-abs(dot(eye, normal));\r
  bool roof = abs(normal.y)>.15;\r
  vec2 p = roof ? vec2(world.x,abs(world.z+68.)) : vec2(world.x+world.z,-world.y);\r
  float sheet=texture2D(rain,p*vec2(.077,.0038)-vec2(0.,seconds*.003)).r;\r
  float grit=texture2D(rain,p*.43).r;\r
  float nearGlass = 1.-smoothstep(9.,30.,length(dir));\r
  vec2 drops=vec2(0.);\r
  vec2 uv=p*vec2(3.45,1.24);\r
  float fade=1.-smoothstep(.12,.54,fwidth(uv.x));\r
  if (nearGlass>.0){\r
    drops=beads(uv,seconds*.44)*.75 + beads(uv*2.25+13.,0.)*.88;\r
    drops*=nearGlass*fade;\r
  }\r
  vec3 reflectRay = reflect(-eye,normal);\r
  float strip = pow(max(0.,1.-abs(reflectRay.y+.35)*1.23),9.);\r
  vec2 light = lightWave(world);\r
  vec3 color = vec3(.015,.085,.15)*(.26+sheet+.9*rim);\r
  color += vec3(.16,.34,.54) * (smoothstep(.78,1.,grit) + strip*.24);\r
  float band=exp(-abs(world.y - 5.3 + reflectRay.y*3.)*.86);\r
  color += vec3(.94,.32,.062) * band * (.34+light.x+light.y) * sheet;\r
  color += vec3(.44,.75,.89)*drops.y + vec3(.16,.26,.34)*drops.x;\r
  float alpha=.095+.34*rim*rim+.033*sheet+.072*grit+.088*strip+.43*drops.x;\r
  gl_FragColor=vec4(color,clamp(alpha,.0,.74));\r
  #include <colorspace_fragment>\r
}\r
`}));function $n(e){let t=document.createElement(`canvas`);t.width=1024,t.height=128;let n=t.getContext(`2d`);le(n);let r=new ze(t);r.colorSpace=Oe,r.anisotropy=4;let i=new Ze({map:r});for(let t of[!1,!0]){let n=new L(new N(12,1.5),i);t?(n.rotation.y=Math.PI/2,n.position.set(lr+.32,3.41,-68)):n.position.set(6,4.15,H+1.48),e.add(n)}}function er(e,t,n){let r=[],i=[];function a(e,t,n,a,o=cr,s=lr){let c=r.length/3;r.push(o,e,t,s,e,t,s,n,a,o,n,a),i.push(c,c+1,c+2,c,c+2,c+3)}a(.42,H,8,H,cr,d.entry-3),a(.42,H,8,H,d.entry+3,lr),a(3.14,H,8,H,d.entry-3,d.entry+3);for(let e of[lr,cr]){let t=r.length/3;r.push(e,0,sr,e,0,H,e,8,H,e,8,sr),i.push(t,t+1,t+2,t,t+2,t+3);for(let t=0;t<6;t++){let n=r.length/3;r.push(e,8,-68,e,tr(t),H-3*t,e,tr(t+1),H-3*(t+1)),i.push(n,n+1,n+2)}}for(let e=0;e<6;e++)a(tr(e),H-3*e,tr(e+1),H-3*(e+1));let o=new Xe;o.setAttribute(`position`,new we(r,3)),o.setIndex(i),o.computeVertexNormals();let s=new M({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{rain:{value:it()},seconds:t,sunlight:n},vertexShader:`
     varying vec3 world,n;
     void main(){
       world=(modelMatrix*vec4(position,1.)).xyz;
       n=normal;
       gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
     }`,fragmentShader:wn+`
`+Zn}),c=new L(o,s);return c.name=`Winter garden glazing`,e.add(c),s}function tr(e){return 8+5*Math.sin(Math.PI*e/6)}function nr(e,t){let n=new Re(0),r=new B,i=new B,a=new ct,o=r.box.bind(r),s=i.box.bind(i);o(rr,6,4,sr,ur,8,.32);for(let e of[-12,24])o(V,e,.31,H,30,.62,.28),o(ir,e,.65,H,30,.06,.32),s(or,e,.48,H+.17,30,.04,.044);o(V,6,8,H,ur,.65,.37),s(ar,6,7.83,H+.19,ur,.052,.037);for(let e of[cr,lr]){o(V,e,.31,-68,.31,.62,18),o(V,e,8,-68,.31,.61,18);for(let t=1;t<6;t++){let n=tr(t);o(V,e,n/2,H-3*t,.15,n,.14)}for(let t of[2.4,5.4])o(V,e,t,-68,.12,.094,18)}for(let e=0;e<=6;e++){let t=H-3*e;o(V,6,tr(e),t,ur,.17,.2),e%2==1&&s(ar,6,tr(e)-.12,t,ur,.061,.052)}for(let e=0;e<=22;e++){let t=cr+3*e;e!==11&&o(V,t,4,H,.147,8,.23),o(V,t,4,sr+.21,.25,8,.29),e%2==0&&(o(ir,t,4,H+.135,.088,7.7,.061),s(ar,t,2.86,H+.193,.061,1.23,.051),a.add(t,2.87,H+.242,or,1.6));for(let n=0;n<6;n++){if(e===11&&n<2)continue;let r=tr(n),i=tr(n+1),a=H-3*n-1.5,s=Math.abs(e-11)===1&&n<2;o(V,t,(r+i)*.5,a,s?.256:.154,s?.43:.31,Math.hypot(i-r,3)+.055,0,Math.atan2(i-r,3))}e%3==0&&(o(V,t,7.94,-68,.12,.24,18),o(V,t,11.68,-68,.18,.15,9),s(or,t,3.8,sr+.42,.22,7.6,.09))}o(V,6,5.4,H,ur,.104,.14);for(let e of[-12,24])o(V,e,2.4,H,30,.104,.14);o(V,6,3.31,H+.57,12.25,.14,1.52),o(rr,6,4.15,H+1.29,12.41,1.68,.32),o(ir,6,4.31,H+.57,12.29,.12,1.17),o(V,lr+.136,3.41,-68,.28,1.69,12.36),s(ar,6,3.33,H+1.29,12.31,.046,.34);for(let e of[-1,1]){let t=6+e*6;o(V,t,1.68,H+1.22,.18,3.36,.25),s(or,t,1.58,H+1.36,.064,2.82,.058)}On(e,r,a,n),Nn(e,r,i,a,n);let c=Bn(e,er(e,t,n),r,i),l=Un(e,r,i,a,n);$n(e);let u=r.mesh(e);return u.name=`Glasshouse frame`,ue(u.material,`metal`,.64),i.mesh(e,!0).name=`Winter garden lights`,a.attach(e),{sunlight:n,openDoors:c,dial:l}}var V,rr,ir,ar,or,H,sr,cr,lr,ur,dr=e((()=>{ce(),de(),R(),mt(),rt(),ht(),n(),Mn(),In(),Xn(),Qn(),Tn(),V=2440267,rr=924712,ir=9720873,ar=0xffdfa1,or=0xff7735,{front:H,back:sr,left:cr,right:lr}=d,ur=lr-cr}));function fr(e,t,n,r){let{sunlight:i,openDoors:a,dial:o}=nr(e,t),c=m(),l=document.querySelector(`#braid`),u=l.querySelector(`span`);function d(){l.hidden||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`)||(c.toggle()&&s(`glass`),r())}return se(l,d,n),window.addEventListener(`keydown`,e=>{e.code!==`KeyE`||e.repeat||e.altKey||e.ctrlKey||e.metaKey||d()},{signal:n}),{sunlight:i,reset(){c.reset(),i.value=0,l.hidden=!0},update(e,t,n){let r=p(e.position,n);a(r.open);let{amount:s,lit:d,pulse:f}=c.advance(t,n);i.value=s,o(s),l.hidden=!r.near;let m=d?`Dim the glass`:`Light the glass`;return u.textContent!==m&&(u.textContent=m),l.getAttribute(`aria-pressed`)!==String(d)&&l.setAttribute(`aria-pressed`,String(d)),{...r,pulse:f}}}}var pr=e((()=>{E(),j(),n(),dr()}));function mr(e){let t=document.createElement(`canvas`);t.width=1536,t.height=1120;let n=t.getContext(`2d`),r=[],i=[],a=[];function o(e,n,o,s,c,l,u,d,f,p=Math.PI,m=0){let h=r.length/3;for(let a of[0,1])for(let h of[0,1])r.push(c+(h-.5)*d*Math.cos(p),l+(a-.5)*f*Math.cos(m),u-(h-.5)*d*Math.sin(p)+(a-.5)*f*Math.sin(m)),i.push((e+3+h*(o-6))/t.width,1-(n+3+(1-a)*(s-6))/t.height);a.push(h,h+1,h+3,h,h+3,h+2)}function s(e,t,r,i,a,o,s=`Arial`){n.fillStyle=o,n.font=`900 `+i+`px `+s+`, sans-serif`,n.textBaseline=`middle`,n.textAlign=`center`,n.fillText(e,t,r,a)}function c(e,t,r,i,a){n.fillStyle=a,n.fillRect(e,t,r,i)}let l=`#ff6e95`,u=`#ffefda`,d=`#66e1db`,f=`#0b121f`,p=`#ffc16c`;c(0,0,1536,1024,f);for(let e=0;e<3;e++){let t=e*512,n=[d,p,l][e];c(t,1024,512,96,f),s([`B A S S`,`D R U M S`,`G U I T A R`][e],t+256,1051,35,406,n);for(let n=0;n<8;n++){let r=t+n*64+32;s(String(1+n+e*8).padStart(2,`0`),r,1093,26,43,u,`monospace`)}o(t,1024,512,96,C.x+.994-.999*e,1.326,C.z+.417,.963,.066,Math.PI,.18)}n.save(),n.translate(768,96),n.transform(1,0,-.21,1,0,0);for(let e=0;e<3;e++)for(let t of[-1,1])c((591+e*43)*t-11,-48,24,88-e*12,[l,p,u][e]);n.shadowColor=`#e94164`,n.shadowBlur=18,s(`RAIN DELAY`,0,2,163,1120,u,`Arial Black`),n.restore(),s(`M o P O P     /     L I V E   R O O M     •     S E A T T L E     2 0 9 9`,768,203,32,1122,d),o(0,0,1536,240,65,4.08,59.3,8.55,1.33),s(`↑   M O N O R A I L   /   E X I T`,512,307,65,956,u),o(0,240,1024,136,65,3.72,44.74,6.41,.863,0),s(`M o P O P    ↑`,1280,302,59,483,u),s(`M O N O R A I L   ↑`,1280,421,48,475,p);for(let{x:e,z:t}of v)o(1024,240,512,136,e,1.62,t,2.56,.68),o(1024,376,512,94,e,1.62,t+.224,2.56,.47,0);s(`RAIN DELAY     /     MIX THE BAND`,512,423,55,974,l),o(0,376,1024,94,65,2.69,43.82,4.41,.382);for(let e=0;e<3;e++){let t=e*512,r=[d,l,p][e];n.save(),n.beginPath(),n.rect(t,472,512,552),n.clip(),c(t,472,512,552,r),c(t+14,486,484,524,f),n.translate(t+256,735),n.rotate([-.33,.17,-.11][e]);for(let t=0;t<26;t++){let i=154-t*5.8;n.strokeStyle=t%5==1?u:r,n.lineWidth=t%3==0?4:2,n.beginPath();for(let r=0;r<=120;r++){let a=r*Math.PI/60,o=i*(1+.09*Math.sin(a*(e+3)+t*.33));n.lineTo(o*Math.cos(a)*(1.02+e*.04),o*Math.sin(a))}n.stroke()}for(let t=0;t<21;t++){let n=9+82*Math.abs(Math.sin(t*5.3+e))*Math.sin(t*.158);c(-202+t*20,-n/2,6,n,u)}n.restore(),s([`SODO`,`BELLTOWN`,`PIKE PLACE`][e],t+256,540,61,438,r,`Arial Black`),s([`STATIC TIDE`,`NITE FERRY`,`SOUND LOSS`][e],t+256,936,47,426,u),s([`04   /   09    •    2087`,`11   /   23    •    2094`,`09   /   30    •    2098`][e],t+256,982,21,407,r),o(t,472,512,552,46.94+e*4.13,3.03,44.73,3.41,3.69,0)}return()=>{let n=new Xe;n.setAttribute(`position`,new we(r,3)),n.setAttribute(`uv`,new we(i,2)),n.setIndex(a);let o=new ze(t);o.anisotropy=4,o.colorSpace=Oe;let s=new L(n,new Ze({map:o}));s.name=`Rain Delay · screenprints and signs`,e.add(s)}}var hr=e((()=>{R(),h()}));function gr(e,t,n,r){let i=new Ne(.358,.026,6,36),a=new F(1,1,1,10),o=new Ve(.012,8).rotateY(Math.PI),s=new F(.369,.39,.155,36,1,!0);e.box(wr,n,1.517,r,1.132,2.078,.872);let c=n-Math.sign(n-65)*.389;Math.abs(n-65)<7&&(e.shape(a,Er,c,.659,57.604,.041,.075,.041,0,Math.PI/2),e.shape(a,wr,c,.659,57.521,.024,.133,.024,0,Math.PI/2));for(let t of[-1,1]){let i=n+t*.567;e.box(Cr,i,1.626,r,.021,.451,.291),e.box(461073,i+t*.014,1.624,r,.012,.377,.221),e.box(Tr,i+t*.026,1.639,r,.026,.05,.215);for(let i of[.516,2.501])e.box(Tr,n+.527*t,i,r-.418,.087,.091,.127)}for(let t=0;t<2;t++){let a=.986+t*1.014;e.box(1448230,n,a,r-.456,1.014,.987,.062),e.shape(s,wr,n,a,57.559,1,1,1,0,-Math.PI*.5),e.shape(i,Tr,n,a,Sr);for(let t=0;t<8;t++){let r=t*Math.PI/4+Math.PI/8;e.shape(o,0xaaa99e,n+.36*Math.sin(r),a+.36*Math.cos(r),57.452999999999996)}for(let t of[-1,1])e.box(Tr,n+.478*t,a,r-.489,.033,.93,.038)}e.box(Tr,n,2.68,r,1.08,.251,.71),e.box(wr,n,2.811,r,.857,.022,.46);for(let t of[-1,1])e.box(Cr,n+t*.182,2.845,r,.044,.073,.079);e.box(wr,n,2.88,r,.405,.043,.079),e.box(wr,n,2.68,r-.363,1.018,.177,.035);for(let t=0;t<9;t++)e.shape(a,Er,n-.365+t*.086,2.68,r-.412,.027,.066,.027,0,Math.PI*.5),e.box(0xffedc6,n-.365+t*.086,2.689,r-.447,.006,.019,.008,.741*Math.sin(t*4+n));t.box(0xff4266,n+.409,2.68,r-.389,.086,.059,.018)}function _r(e){let t=[[.356,0],[.339,.022],[.319,.025+.14*e],[.305,.007+.42*e],[.298,-.011+.72*e],[.286,-.014+e],[.273,-.013+e],[.26,-.022+e],[.222,-.043+e],[.217,-.038+e],[.212,-.048+e],[.16,-.076+e],[.14,-.082+e],[.133,-.067+e],[.125,-.067+e],[.116,-.079+e],[.099,-.051+e],[.067,-.031+e],[.035,-.021+e],[0,-.018+e]],n=new qe(t.map(([e,t])=>new z(e,t)),40).rotateX(-Math.PI/2),r=new Pe,i=new We(new Float32Array(n.attributes.position.count*3),3);for(let e=0;e<i.count;e++){let n=e%t.length;r.setHex(n<5?1580071:n<12?3753046:n<15?0xb97243:1779259),i.setXYZ(e,r.r,r.g,r.b)}return n.setAttribute(`color`,i),n}function vr(e,t){let n=_r(0),r=[_r(.057),_r(-.041)];n.morphAttributes.position=r.map(e=>e.attributes.position),n.morphAttributes.normal=r.map(e=>e.attributes.normal);let i=[0,1].map(r=>{let i=new je(n,t,xr.length);return i.name=r?`Rain Delay · upper cones`:`Rain Delay · woofers`,xr.forEach((e,t)=>i.setMatrixAt(t,new Le().makeTranslation(e,.986+r*1.014,Sr))),e.add(i),i}),a=new L(n,t);return(e,t)=>{for(let n=0;n<i.length;n++){let r=n?t:e;a.morphTargetInfluences[0]=Math.max(0,r),a.morphTargetInfluences[1]=Math.max(0,-r);let o=i[n];for(let e=0;e<xr.length;e++)o.setMorphAt(e,a);o.morphTexture.needsUpdate=!0}}}function yr(e,t,n){let r=e%10*6.4,i=0;for(let e=0;e<3;e++){if(!(t&1<<e))continue;let a=wt(r,e),o=(r%16-a)/6.4,s=n?.42:1;e===1?s=n?.31:.84:e===2?s=n?.49:.18:(a===4||a===12||a===13)&&(s=n?.91:.21),i+=s*Math.exp(-(e===1?6:10)*o)*Math.sin((n?69:47)*o)}return Ke.clamp(1.4*i,-1,1)}function br(e,t,n,r){for(let e of xr)gr(t,n,e,58.12);let i=vr(e,r);i(0,0);let a=!0;return(e,t)=>{(t||!a)&&(a=!t,i(yr(e,t,!1),yr(e,t,!0)))}}var xr,Sr,Cr,wr,Tr,Er,Dr=e((()=>{R(),xt(),xr=[57.45,58.65,71.35,72.55],Sr=57.48,Cr=2303537,wr=527897,Tr=5465210,Er=0xb5763c})),Or,kr=e((()=>{Or=`uniform vec3 channels;\r
uniform float beat;\r
varying vec2 screen;\r
\r
float stroke(float x,float w) {\r
  float a=.002+.6*fwidth(x);\r
  return 1.-smoothstep(w-a,w+a,abs(x));\r
}\r
\r
void main(){\r
  vec2 p=screen;\r
  float side=step(1.94,abs(p.x));\r
  float pos=sign(p.x)*side;\r
  float part=side>.5?(pos<0.?channels.y:channels.z):channels.x;\r
  vec3 hue=side>.5?(pos<0.?vec3(.04,.96,.88):vec3(1.,.029,.22)):vec3(1.,.38,.05);\r
  vec2 q=p-vec2(pos*3.735,-.41);\r
  float r=length(q);\r
  float a=atan(q.y,q.x);\r
  float t=floor((a+3.142)*18.);\r
  float cell=abs(fract((a+3.142)*18.)-.5);\r
  float arc=.27+.23*cos(11.*a+beat*.1)+.17*cos(6.*a-1.);\r
  float amp=part*(.65+.35*sin(t*.67+beat*4.));\r
  float rail=(stroke(r-1.51,.014)+.7*stroke(r-1.587,.01))*(.36+.73*arc);\r
  float teeth=step(.053,cell)*stroke(r-1.419,.034+.22*amp);\r
  float x=floor(p.x*7.);\r
  float bar=abs(fract(p.x*7.)-.5);\r
  float height=.13+part*(.73+.49*cos(.19*x+beat*1.7)+.55*sin(x*3.2+beat));\r
  float bars=step(.089,bar)*step(.08,abs(fract(p.y*11.)-.5))*step(abs(p.y+.27),height);\r
  float radius=exp(-2.3*r*r);\r
  float d=sin(.81*p.x+beat*2.)*.35+.16*sin(3.5*p.x-beat);\r
  float cable=stroke(p.y+.32-d*(.35+part),.013);\r
  float outer=smoothstep(5.6,6.32,abs(p.x));\r
  float power=(.19+part)*(rail+teeth+.43*radius+.71*exp(-6.*abs(r-1.4)))+.014;\r
  power*=smoothstep(0.,.23,abs(abs(p.x)-1.94));\r
  power=mix(power,.06+(.27+.67*part)*bars+cable*.68,outer);\r
  power+=.33*stroke(abs(p.y)-2.09,.011);\r
  // A modular LED wall. Average out the die grid before it becomes\r
  // subpixel and leave the larger joints between the physical tiles.\r
  vec2 dots=p*39.;\r
  vec2 aa=fwidth(dots);\r
  float close=1.-smoothstep(.32,.91,max(aa.x,aa.y));\r
  float emitter=1.-smoothstep(.27,.49,length(fract(dots)-.5));\r
  vec2 joint=abs(fract((p+vec2(.0,.41))*vec2(1.13,1.46)+.5)-.5);\r
  vec2 strip=smoothstep(vec2(.0),vec2(.007)+.011*aa,joint);\r
  float tile=.76+.24*strip.x*strip.y;\r
  float shade=1.-.57*smoothstep(1.11,1.48,p.y)*(1.-smoothstep(4.19,4.56,abs(p.x)));\r
  float diodes=1.+.52*close*(emitter-.46);\r
  vec3 panel=hue*power*diodes+vec3(.003,.006,.012);\r
  gl_FragColor=vec4(panel*tile*shade,1.);\r
  #include <colorspace_fragment>\r
}\r
`}));function Ar(e,t,n){let{x:r,z:i}=C,a=new F(1,1,1,8),o=new F(1,1,1,8,1,!0),s=new Ce(.032,.045,10).rotateX(-Math.PI/2),c=new N().rotateX(-Math.PI/2),l=new Me;l.moveTo(-.032,0),l.lineTo(.032,0),l.lineTo(.034,.039),l.lineTo(.027,.052),l.quadraticCurveTo(0,.039,-.027,.052),l.lineTo(-.034,.039),l.closePath();let u=new Ue(l,{depth:.091,bevelEnabled:!1,curveSegments:3}).rotateY(Math.PI/2);t.box(U,r,.456,i,3.06,.93,.792),t.box(Nr,r,.948,i,C.halfWidth*2,.16,C.halfDepth*2);for(let e of[-1,1]){t.box(8862753,r+1.71*e,1.018,i,.124,.227,1.311,0,-.043),t.box(W,r+e*1.27,.47,i,.114,.94,1.145),t.box(1448230,r+e*1.312,.711,i-.505,.517,.313,.047),t.box(Nr,r+e*1.312,.717,i-.539,.409,.184,.051),t.box(U,r+e*1.312,.717,i-.577,.342,.119,.043),t.box(0xa3b4c4,r+e*1.312,.738,i-.608,.346,.019,.025),t.box(Nr,r+e*1.557,1.081,i,.159,.118,1.107);for(let n of[-.488,-.367,.346,.474])t.shape(a,0xa3b4c4,r+e*1.554,1.14,i+n,.023,.009,.023);for(let n=0;n<9;n++)t.box(U,r+e*1.553,1.141,i-.261+.061*n,.113,.008,.026)}t.box(U,r,.77,i-.598,2.02,.442,.121);for(let e=-14;e<=14;e++)t.box(W,r+e*.063,.73,i-.665,.025,.233,.019);n.box(0xff7944,r,.957,i-.666,3.281,.021,.036),t.box(1185058,r,.827,i-.601,3.438,.177,.117),t.box(1448230,r,.982,i-.65,3.318,.033,.057),t.box(0xa3b4c4,r,1.024,i-.646,3.298,.013,.024);for(let e=0;e<24;e++){let l=r+1.442-e*.125;t.box(e%4==0?W:Nr,l,1.036,i,.108,.017,1.07),t.box(U,l,1.049,i-.293,.026,.012,.397),t.box(U,l,1.044,i-.556,.109,.037,.103);for(let r=0;r<3;r++){let c=i+r*.112+.02;t.shape(s,W,l,1.046,c),t.shape(a,U,l,1.087,c,.034,.064,.034),t.shape(o,r===2?0xb5763c:W,l,1.11,c,.035,.009,.035),n.box(r===2?Fr[Ir[Math.floor(e/8)]]:Pr,l+.015*Math.sin(e*3+r*7),1.121,c-.012,.008,.005,.021)}let d=i-.267+.126*Math.sin(e*3.7);t.box(U,l,1.057,d,.042,.023,.044),t.shape(u,e%8==0?0xc24621:0xe5d4ae,l-.0455,1.061,d),t.box(U,l,1.108,d,.092,.006,.007);for(let e=0;e<7;e++)t.shape(c,0xaaa99e,l+.039,1.047,i-.454+.056*e,e%3?.017:.032,1,.005)}let d=[];for(let n=0;n<3;n++){let a=new B,o=r+.994-Ir[n]*.999;t.box(U,o,1.184,i+.498,.987,.337,.193,0,.18),t.box(W,o,1.365,i+.507,.987,.023,.227,0,.18);for(let e of[-1,1])t.box(W,o+e*.489,1.194,i+.393,.016,.34,.037,0,.18);for(let e=0;e<8;e++){let n=o+(e-3.5)*.125;t.box(1185058,n,1.187,i+.397,.098,.231,.047,0,.18)}for(let e=-1;e<7;e++)for(let t=0;t<8;t++){let r=o+(t-3.5)*.125;e<0?a.box(Fr[n],r,1.068,i-.556,.078,.029,.071):a.box(Fr[n],r,1.087+e*.033,i+.348+e*.006,.071,.014,.018)}let s=a.mesh(e,!0);s.name=`Rain Delay · meter `+(n+1),d.push(s)}return d}function jr(e,t,n){let r=new F(.069,1.484,7.04,24,1,!0),i=new je(r,new M({uniforms:{channels:t,beat:n},transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`uniform vec3 channels;
     varying vec2 p; varying vec3 tint; varying float face;
     void main(){
      p=uv;vec4 v=instanceMatrix*vec4(position,1.);
      float live=channels[gl_InstanceID];
      tint=instanceColor*(.08+.26*live);
      face=abs(dot(normalize(mat3(instanceMatrix)*normal),normalize(cameraPosition-v.xyz)));
      gl_Position=projectionMatrix*viewMatrix*v;
     }`,fragmentShader:`varying vec3 tint; varying vec2 p;varying float face;
     uniform float beat;
     void main(){
       float shaft=smoothstep(0.,.27,p.y)*(1.-smoothstep(.93,1.,p.y));
       float dust=.85+.15*sin(7.*p.y+beat+sin(p.x*37.));
       gl_FragColor=vec4(tint,shaft*dust*pow(face,1.7)*.54);
     }`}),3);for(let[e,t]of Ht.entries())i.setMatrixAt(e,new Le().makeTranslation(t,4.01,57.97)),i.setColorAt(e,new Pe(Fr[e]));i.name=`Live room · three spotlights`,e.add(i)}function Mr(e,t,n,r,i,a,o){t.box(U,61.86,.223,58.415,34.28,.462,3.34);for(let e of[.052,.381])n.box(0xf6773a,61.86,e,56.727,34.28,.018,.031);for(let e=0;e<62;e++)t.box(e%2?3613232:4400178,45.09+e*.55,.463,58.42,.545,.02,3.338);let s=Ar(e,t,n),c=new L(new N(26.5,4.28),new M({uniforms:{channels:i,beat:a},vertexShader:`varying vec2 screen;
   void main(){screen=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Or}));c.position.set(65,2.617,59.661),c.rotation.y=Math.PI,c.name=`Live room · instrument wall`,e.add(c),t.box(U,65,4.084,59.38,8.738,1.43,.123);for(let e of[3.373,4.789])t.box(W,65,e,59.345,8.753,.043,.161),t.box(0xb5763c,65,e-.021,59.264,8.751,.017,.026);for(let e of[-1,1]){t.box(W,65+e*4.352,4.084,59.345,.047,1.414,.161);for(let n of[3.435,4.732])t.tube(0xa3b4c4,65+e*4.346,n,59.251,.019,.031,0,Math.PI/2)}for(let[e,i]of Ht.entries()){if(t.tube(Nr,i,.481,58.029,e?.893:1.86,.06),e){t.tube(W,i,.86,57.92,.045,.78);for(let e of[-1,1])t.tube(W,i+e*.111,1.049,57.782,.021,.383,0,Math.PI*.5),t.tube(U,i+e*.111,1.09,57.609,.028,.122),t.tube(Nr,i+e*.111,.98,57.92,.033,.34,-e*.771)}let a=new Ne(e?.887:1.85,.027,6,68);n.shape(a,Fr[e],i,.515,58.029,1,1,1,0,Math.PI/2),t.tube(Nr,i,7.729,57.97,.332,.494),t.tube(W,i,8.69,57.97,.062,1.881),t.tube(U,i,7.961,57.97,.287,.121),t.tube(0xb5763c,i,7.532,57.97,.343,.027),t.tube(U,i,7.506,57.97,.355,.042),t.box(W,i,8.107,57.97,.844,.074,.087);for(let e of[-1,1])t.box(W,i+e*.39,7.924,57.97,.051,.397,.087),t.tube(0xaaa99e,i+e*.368,7.751,57.97,.081,.126,Math.PI/2);n.tube(Fr[e],i,7.477,57.97,.296,.042),r.add(i,7.417,57.97,Fr[e],1.56);for(let t of[-1,1])r.add(i+.66*t,.57,57.18,Fr[e],.648)}let l=br(e,t,n,o);for(let e of[56.31,73.69]){for(let n of[-1,1])t.box(W,e+n*.439,2.582,57.66,.093,4.222,.126),t.box(U,e+n*.44,4.712,58.78,.116,.123,2.41);for(let r=0;r<6;r++){let i=1.04+.56*r;t.box(Nr,e,i,57.41,.978,.494,.67),t.box(1185058,e,i,57.063,.891,.392,.065),t.box(U,e-.06,i,57.026,.606,.053,.018),n.box(0xff692c,e+.274,i-.086,57.02,.127,.037,.041)}}t.tube(W,50.26,4.995,58.05,.218,9.14);for(let e=0;e<5;e++){let t=new Ne(1.8-.78*Math.sin(e*.785),.024,6,48);n.shape(t,Fr[(e+2)%3],50.26,.568+e*1.862,58.05,1,1,1,0,Math.PI/2)}return Bt(t,n),Pt(e,o,t),jr(e,i,a),(e,t,n)=>{l(t,n),s.forEach((t,n)=>{let r=e.getComponent(n);t.material.color.setScalar(.13+1.76*r),t.geometry.setDrawRange(0,288*(1+Math.round(7*r)))})}}var Nr,U,W,Pr,Fr,Ir,Lr=e((()=>{R(),ht(),Dr(),h(),It(),kr(),Nr=2303537,U=527897,W=5465210,Pr=0xffe0b6,Fr=[0xffa23c,2221017,0xff347a],Ir=[1,0,2]}));function Rr(e,t,n){let r=new Ze({color:7391962,transparent:!0,opacity:.13,depthWrite:!1,side:2,forceSinglePass:!0}),i=[];t.box(Ur,K,4.72,G,8.08,3.44,.24),t.box(Wr,K,2.698,G-.34,4.67,.496,.23),t.box(Wr,K,3.721,G+.253,6.6,.95,.32);for(let e of[3.252,4.19])n.box(Xr,K,e,G+.428,6.45,.029,.06);for(let a of[-1,1]){t.box(Kr,K+3.41*a,1.54,G,1.31,3.08,.229),t.box(qr,K+2.729*a,1.55,G,.18,3.1,.54),n.box(Jr,K+2.651*a,1.51,G,.047,3.02,.638);let o=new P;o.name=`MoPOP · foyer door`;let s=new L(new N(2.66,2.96),r);s.position.set(a*1.33,1.51,0),o.add(s);let c=new B;for(let e of[.033,2.623])c.box(qr,a*e,1.51,0,.066,3.02,.122);for(let e of[.07,2.96])c.box(Kr,a*1.33,e,0,2.658,.138,.11);for(let e=0;e<27;e++){let t=.042+.34*(.5+.5*Math.sin(4.16*e))*Math.sin(.119*e);c.box(e%5?Zr:Jr,(.1+.093*e)*a,1.316,0,.037,t,.026)}c.box(Yr,a*1.33,.126,0,2.59,.015,.125),c.mesh(o,!0),e.add(o),i.push(o)}for(let e of[G-.28,G-.1,G+.08])t.box(qr,K,.014,e,5.6,.028,.056);return e=>{i[0].position.set(K-2.69*e,0,G-.102),i[1].position.set(K+2.69*e,0,G-.102)}}function zr(e){let t=new B,n=new B,r=new Ge([new I(78,.02,-21),new I(70.4,.02,3),new I(65,.02,24.5),new I(K,.02,G-.5)]);for(let[e,i]of r.getSpacedPoints(58).entries())t.tube(qr,i.x,.009,i.z,.109,.018),n.tube(e%4?Jr:Zr,i.x,.022,i.z,.071,.015);for(let{x:e,z:r}of v){t.box(Ur,e,.976,r+.11,2.61,1.952,.21);for(let t of[1.258,1.987])n.box(Jr,e,t,r+.11,2.61,.042,.29);for(let t=0;t<12;t++)n.box(t%3?Jr:Yr,e-1.1+.2*t,.664,r,.064,.14+.62*Math.sin(t*5)**2,.046)}t.mesh(e),n.mesh(e,!0)}function Br(e,t){let n=new F(.748,.748,.076,48).rotateZ(-Math.PI/2),r=new Ve(.218,32).rotateY(Math.PI/2),i=[Jr,Xr,Zr,Yr,0xea3355];for(let a=0;a<7;a++){let o=45.71+a*1.937;e.box(4466224,44.668,3.11,o,.127,4.407,1.88);for(let s=0;s<2;s++){let c=2.214+s*1.914,l=i[(a*3+s)%i.length];e.box(1582645,44.751,c,o,.104,1.801,1.801),e.shape(n,592405,44.846,c,o),t.shape(r,l,44.89,c,o),e.shape(r,Wr,44.897,c,o,1,.113,.113),t.box(Zr,44.913,c-.072,o,.013,.023,.201),t.box(l,44.838,c-.818,o-.5,.018,.048,.463),e.box(qr,44.833,c-.817,o+.271,.018,.048,.891)}e.box(Wr,44.91,.929,o,.456,.118,1.879);for(let t=0;t<25;t++){let n=t%5?[Kr,Gr,qr,Ur][(t+a)%4]:i[(a+t)%5];e.box(n,44.92,1.119,o-.862+t*.071,.432,.28+.051*Math.sin(7*t+a),.061)}}for(let e of[1.362,5.278])t.box(Xr,44.808,e,51.521,.05,.034,13.55);for(let n=0;n<73;n++){let r=44.655+n*.184,i=.26+.125*Math.cos(n*1.814),a=1.04+2.62*(.51+.49*Math.cos(n*1.45))*Math.sin(n*.0436);e.box(n%3?6236464:qr,79.045,3.368,r,i,5,.156),t.box(n<24?Yr:n<49?Xr:Jr,79.023-i*.5,3.02,r,.051,a,.051)}}function Vr(e,t,n,r){let i=t.box.bind(t),a=n.box.bind(n),o=$r-Qr,s=(Qr+$r)/2;i(Wr,s,2.4,ei,o,4.8,.26),i(Kr,s,10.69,ei,o,.98,.26);for(let e of[Qr+.11,$r-.11]){i(Ur,e,3.15,52.23,.22,6.3,15.94);let n=new Me;n.moveTo(0,0),n.lineTo(0,4.8),n.lineTo(13.81,0),n.closePath();let r=new Ue(n,{depth:.18,bevelEnabled:!1}).rotateY(Math.PI/2);t.shape(r,Kr,e-.09,6.3,ei)}for(let[e,t]of[[Qr,K-4],[K+4,$r]])i(Gr,(e+t)/2,3.1,G+.16,t-e,6.2,.185);for(let e=0;e<37;e++){let t=69.36+e*.26,n=.24+3.03*Math.sin(e*.087)*(.55+.45*Math.cos(e*.97));i(e%2?Wr:Ur,t,3,G+.303,.227,5.83,.094),a(e%6?Xr:Jr,t,3,G+.365,.054,n,.051)}for(let e of[44.71,49.05,53.4,57.75,61.9,68.1,72.25,76.6,79.07])i(Kr,e,7.41,ei-.1,.152,5.48,.27),a(qr,e,7.41,ei-.25,.041,5.4,.031);for(let e of[4.8,10.18])i(qr,s,e,ei-.115,o,.18,.31),a(e>5?Jr:Xr,s,e,ei-.279,o,.043,.039);let c=new L(new N(o,5.31),new M({uniforms:{grain:{value:ot()}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;uniform sampler2D grain;
     void main(){
       vec3 v=normalize(cameraPosition-p);
       float grainy=texture2D(grain,p.xy*vec2(.693,.029)).r;
       float strip=pow(max(0.,cos(v.x*26.+p.x*.18+.12*grainy)),26.);
       vec3 shade=mix(vec3(.079,.23,.34),vec3(.98,.28,.08),strip);
       gl_FragColor=vec4(shade,.064+.105*strip+.074*grainy);
       #include <colorspace_fragment>
     }`}));c.name=`MoPOP · track window`,c.position.set(s,7.49,ei),e.add(c);let l=Math.atan2(4.8,13.81);for(let e=0;e<54;e++){let t=Qr+.34+e*.647;i(e%2?Gr:Ur,t,8.454,53.245,.612,.27,14.62,0,-l),i(qr,t+.271,8.28,53.245,.05,.106,14.62,0,-l),e%4==1&&a(e%12==1?Jr:Xr,t,8.297,53.245,.053,.046,14.55,0,-l)}i(Ur,s,6.17,45.31,o,.23,2.26);let u=new F(.179,.197,.4,12),d=new Ve(.148,12).rotateX(Math.PI/2);for(let e of[45.7,48.64,52.19,56.12,59.55]){let c=w(e)-.81;i(Wr,s,c,e,o,.34,.23),a(Jr,s,c-.13,e-.115,o,.052,.039);for(let i=0;i<11;i++){let a=46.1+3.07*i;t.shape(u,Kr,a,c-.29,e),n.shape(d,Zr,a,c-.492,e),i%2==1&&r.add(a,c-.55,e,Xr,.69)}}for(let e=0;e<26;e++){let t=44.81+e*1.348;i(e%2?Kr:Wr,t,2.34,ei-.24,.89,4.68,.19),a(e%3?Jr:Xr,t+.51,2.43,ei-.271,.064,4.56,.117)}for(let e of[Qr+.42,$r-.42])i(Wr,e,.43,52.24,.59,.86,15.82),a(Xr,e,.3,52.24,.618,.057,15.68);for(let e of[47.7,55.7,74.3])i(Kr,e,.184,45.01,4.75,.36,.67),i(qr,e,.4,45.01,4.84,.114,.746),a(Xr,e,.343,45.363,4.55,.044,.047)}function Hr(e,t,n){let r=new P;r.name=`MoPOP · Rain Delay`,e.add(r);let i=jt(),a=new B,o=new ct,s=Rr(r,i,a);zr(e),Vr(r,i,a,o),Br(i,a);let c=mr(e),l=At(t),u=Mr(r,i,a,o,t,n,l);c();let d=new L(i.geometry(),l);return r.add(d),d.name=`MoPOP · auditorium and stage`,a.mesh(r,!0),o.attach(r),(e,t,n,r)=>{s(e),u(t,n,r)}}var Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr,G,Qr,$r,ei,K,ti=e((()=>{R(),ht(),mt(),st(),Mt(),h(),hr(),Lr(),Ur=1185833,Wr=461589,Gr=3285301,Kr=5333624,qr=0xb77742,Jr=0xff336f,Yr=4515787,Xr=0xff9838,Zr=0xffe4bd,{front:G,left:Qr,right:$r,back:ei,entry:K}=S}));e((()=>{}));function ni(e,t,n,r){let i=e*6.4;for(let e=0;e<3;e++){let a=0;if(t&1<<e){let t=i%16-wt(i,e);a=n?.92:.38+.62*Math.exp(-1.26*t)}r.setComponent(e,a)}}function ri(e,t,n){let r=new Re(new I),i=new Re(0),a=Hr(e,r,i),o=new P;o.name=`MoPOP · gallery train`,e.add(o);let c=yt(o,!0),l=_(),u=document.querySelector(`#mixer`),d=Array.from(u.querySelectorAll(`[data-stem]`)),f=u.querySelector(`#transport`),p=f.querySelector(`span`),m=document.querySelector(`#sound`),h=u.querySelector(`#monitor`),v=()=>!u.hidden&&!document.body.classList.contains(`clean`)&&!document.querySelector(`dialog[open]`),y=-1,b=0;function S(e){v()&&(gt(l.toggle(e)),e&&s(`mix`),n())}for(let e of d)se(e,()=>S(Number(e.dataset.stem)),t);return se(f,()=>S(0),t),se(h,()=>{v()&&!m.hidden&&m.getAttribute(`aria-pressed`)===`false`&&m.click()},t),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||!v()||(e.code===`KeyE`&&S(0),/^(Digit|Numpad)[1-3]$/.test(e.code)&&S(Number(d[Number(e.code.slice(-1))-1].dataset.stem)))},{signal:t}),t.addEventListener(`abort`,()=>{u.hidden=!0},{once:!0}),{levels:r,reset(){l.reset(),u.hidden=!0,b=0,y=-1},update(e,t,n,s){let f=x(e.position,n),m=l.update(f,t);!n&&(b>0||e.position.z>29&&e.position.x>35)&&(b+=t);let{offset:h,back:_}=g(b,n),v=n?0:1-Ke.smoothstep(Math.abs(h+5),13,33);if(o.visible=!s,o.visible&&c(n?0:b,h,_),ni(m.time,m.mask,n,r.value),i.value=n||!m.mask?0:m.time*1.6,a(f.open,r.value,m.time,n||!m.level?0:m.mask),u.hidden===f.near&&(u.hidden=!f.near),y!==m.mask){y=m.mask,p.textContent=m.mask?`Stop`:`Play`;for(let e of d)e.setAttribute(`aria-pressed`,String(!!(m.mask&Number(e.dataset.stem))))}return{...f,music:{...m,train:v,sync:l.sync}}}}}var ii=e((()=>{E(),kt(),R(),j(),h(),xt(),Et(),ti()})),ai,oi=e((()=>{ai=`uniform float seconds;\r
const float tau=6.2831853;\r
const vec3 cyan=vec3(.014,.77,1.);\r
const vec3 violet=vec3(.56,.116,1.);\r
const vec3 amber=vec3(1.,.49,.068);\r
\r
#ifdef FLOW\r
// Sample the pump at launch, so a change in pressure travels along a\r
// stream. Both the ribbon and droplets follow the same ballistic path.\r
uniform float elapsed;\r
varying vec3 tint;\r
varying vec2 flow;\r
#ifdef DROPS\r
attribute float lip, seed;\r
#else\r
attribute vec4 port;\r
#endif\r
\r
float noise1d(float n){\r
  return fract(631.9*sin(n*1.313));\r
}\r
vec2 radial(float a){\r
  return vec2(cos(a),sin(a));\r
}\r
void main(){\r
  const float g=9.81;\r
  const float pool=.36;\r
  float breakup=0.;\r
  float gust=0.;\r
  float scatter=0.;\r
  bool impact=false;\r
  #ifdef DROPS\r
    vec4 nozzle=vec4(position,lip);\r
    float n=seed+nozzle.x;\r
    float age=3.2*fract(seconds/3.2+noise1d(n));\r
    gust=noise1d(n+37.)-.5;\r
    scatter=noise1d(n+189.);\r
    breakup=scatter*scatter*.097;\r
    impact=seed>=366.;\r
    if(impact)age=.42*fract(seconds/.42+noise1d(n));\r
  #else\r
    vec4 nozzle=port;\r
    float age=3.2*(position.y+.5);\r
  #endif\r
\r
  float a=nozzle.x;\r
  float tier=nozzle.y;\r
  float launch=elapsed-age;\r
  if(impact)launch-=tier<.5?1.24:(tier<1.5?1.9:2.61);\r
  float wave=.5+.5*sin(3.*a-2.*launch);\r
  float head, power, reach, sweep;\r
  if(tier<.5){\r
    float pressure=smoothstep(0.,2.,launch)*(1.-smoothstep(11.8,14.1,launch));\r
    head=.67+pressure*(1.65+1.62*wave);\r
    power=.57+.35*pressure;\r
    reach=8.35;\r
    sweep=.38;\r
    tint=mix(cyan,vec3(.29,.94,1.),wave*pressure);\r
  }else if(tier<1.5){\r
    power=smoothstep(4.,5.1,launch)*(1.-smoothstep(11.8,13.29,launch));\r
    head=1.76+power*(2.48+2.03*wave);\r
    reach=4.53;\r
    sweep=-.48;\r
    tint=mix(violet,vec3(.23,.34,1.),wave);\r
  }else{\r
    power=smoothstep(8.,9.1,launch)*(1.-smoothstep(11.6,12.86,launch));\r
    head=2.9+power*(3.58+1.16*wave);\r
    reach=5.85;\r
    sweep=.52;\r
    tint=mix(amber,vec3(1.,.79,.31),wave);\r
  }\r
  #ifdef DROPS\r
  if(power<.001){\r
    gl_Position=vec4(2.,2.,2.,1.);\r
    gl_PointSize=1.;\r
    flow=vec2(0.);\r
    return;\r
  }\r
  #endif\r
  vec2 start=nozzle.z*radial(a);\r
  vec2 end=reach*radial(a+sweep+gust*breakup*1.38);\r
  float h=nozzle.w;\r
  float speed=sqrt(2.*g*head)*(1.-breakup);\r
  if(impact){\r
    h=pool+.01;\r
    start=end;\r
    end+=.75*scatter*radial(54.*gust);\r
    speed=.41+1.52*scatter;\r
  }\r
  float duration=(speed+sqrt(speed*speed+2.*g*(h-pool)))/g;\r
  float t=min(age,duration);\r
  float u=t/duration;\r
  vec2 path=mix(start,end,u);\r
  float y=h+speed*t-.5*g*t*t;\r
  vec4 eye=modelViewMatrix*vec4(path.x,y,path.y,1.);\r
  float d=length(eye.xyz);\r
  float light=power*(1.-smoothstep(38.,123.,d));\r
  #ifdef DROPS\r
    // Larger, soft splashes collect where the falling sheet hits the pool.\r
    float fade=light*(1.-smoothstep(.88,1.,u));\r
    if(seed>465.||seed<14.){\r
      gl_PointSize=clamp((impact?498.:308.)/max(1.,d),2.,58.);\r
      flow=vec2(5.7,fade*(impact?.07:.039)*scatter);\r
    }else{\r
      gl_PointSize=clamp((16.+13.*scatter)/max(1.,d),1.1,3.7);\r
      flow=vec2(1.98,fade*(.21+.49*scatter));\r
    }\r
  #else\r
    vec2 rate=(end-start)/duration;\r
    vec3 v=mat3(modelViewMatrix)*vec3(rate.x,speed-g*t,rate.y);\r
    vec2 tangent=v.xy*eye.z-eye.xy*v.z;\r
    vec2 across=vec2(-tangent.y,tangent.x)/max(.001,length(tangent));\r
    eye.xy+=across*position.x*(.247+.32*u+.003*d);\r
    float turbulence=.74+.26*cos((seconds-age)*61.+a*11.);\r
    flow=vec2(position.x*2.,light*turbulence*(1.-.5*u)*(1.-smoothstep(.94,1.,u)));\r
  #endif\r
  gl_Position=projectionMatrix*eye;\r
}\r
\r
#else\r
uniform sampler2D grain;\r
uniform vec3 score;\r
varying vec3 point,up,sight;\r
\r
float band(float d,float width){\r
  float aa=.0008+fwidth(d)*.49;\r
  return 1.-smoothstep(width-aa,width+aa,abs(d));\r
}\r
float flutes(float theta,float count){\r
  return abs(fract(theta/tau*count+.5)-.5);\r
}\r
float grit(vec2 p){\r
  return texture2D(grain,p/256.).r;\r
}\r
float lamp(float radius,float angle,float target,float count){\r
  vec2 delta=vec2(radius-target,flutes(angle,count)*target*tau/count);\r
  return 1./(1.+dot(delta,delta)*2.86);\r
}\r
void main(){\r
  vec2 p=point.xz;\r
  float r=length(p);\r
  float a=atan(p.y,p.x+.000001);\r
  float y=point.y;\r
  vec3 eye=normalize(sight);\r
  vec3 n=normalize(up);\r
  vec3 rgb;\r
  vec3 hue=mix(mix(cyan,violet,score.y),amber,score.z);\r
  if(r>9.79){\r
    // Blue basalt, divided into sixty-four wedge-shaped capstones.\r
    float seam=flutes(a,64.);\r
    float grainy=grit((p+y*.73)*103.);\r
    float joint=band(seam,.008);\r
    float glow=exp(-27.*abs(y-.208));\r
    float edge=pow(1.-abs(dot(n,eye)),3.);\r
    rgb=vec3(.041,.086,.107)*(.53+.89*grainy+.25*grit(p*8.));\r
    rgb+=vec3(.05,.105,.17)*edge;\r
    rgb=mix(rgb,vec3(.27,.109,.042),band(r-10.33,.043));\r
    rgb*=1.-joint*.86;\r
    rgb+=hue*(.28+score.x*.43)*(glow+.68*band(r-9.89,.017));\r
    rgb+=amber*band(seam-.08,.018)*band(r-10.09,.087);\r
    rgb+=vec3(.83,.96,.97)*band(y-.208,.009);\r
  }else if(y>.6){\r
    // Swirling bands of illuminated glass under the copper ribs.\r
    vec3 reflection=reflect(-eye,n);\r
    float rim=1.-max(0.,dot(n,eye));\r
    float rings=flutes(asin(clamp(n.y,0.,1.)),39.);\r
    float flute=flutes(a-.47*sin(asin(clamp(n.y,0.,1.))-.43),12.);\r
    float streak=pow(.5+.5*cos(reflection.x*12.+reflection.z*4.),14.);\r
    float stripe=exp(-9.*abs(reflection.y-.11));\r
    rgb=vec3(.006,.052,.111)+vec3(.045,.094,.138)*reflection.y;\r
    rgb+=vec3(.23,.42,.57)*(streak*.53+stripe*.83);\r
    rgb+=(.115+.27*score.x)*hue*(.29+flute+rim);\r
    rgb+=cyan*band(rings,.023)*.5;\r
    rgb+=hue*(.47+score.x*.31)*exp(-13.*abs(flute-.34));\r
    rgb*=.47+.53*smoothstep(.04,.19,flute);\r
    rgb+=vec3(.48,.85,1.)*rim*rim;\r
  }else{\r
    // Break up the underwater lamps and the reflection of the dome\r
    // using two scales of ripples. Each colour has its own circle of pools.\r
    float swell=.5+.5*sin(22.*r-5.1*seconds+2.1*sin(7.*a));\r
    float ripple=grit(p*vec2(19.,41.)+seconds*.83);\r
    float lobe=grit(p*vec2(5.,2.1)-seconds*.62);\r
    float wobble=(ripple-.5)*.19+(lobe-.5)*.22+.06*swell;\r
    float d=r+wobble;\r
    float theta=a+wobble/r;\r
    float outer=lamp(d,theta-tau/24.-.38,8.35,12.);\r
    float middle=lamp(d,theta-tau/32.+.48,4.53,16.);\r
    float inner=lamp(d,theta-tau/16.-.52,5.85,8.);\r
    float mirror=length(p-eye.xz*dot(eye.xz,p))+wobble;\r
    float shine=1.-smoothstep(2.41,3.07,mirror);\r
    rgb=vec3(.009,.055,.096)*(.55+.78*lobe);\r
    rgb+=cyan*(.16+score.x*.84)*outer;\r
    rgb+=violet*(.07+score.y*.98)*middle;\r
    rgb+=amber*score.z*inner;\r
    rgb+=hue*(.14+.18*score.x)*shine;\r
    rgb+=cyan*.21*exp(-1.85*(9.81-r));\r
    rgb*=.59+.37*swell+.63*ripple;\r
    rgb+=vec3(.44,.67,.84)*smoothstep(.78,1.,ripple)*lobe;\r
  }\r
  gl_FragColor=vec4(mix(rgb,vec3(.018,.072,.105),smoothstep(34.,133.,length(sight))),1.);\r
  #include <colorspace_fragment>\r
}\r
#endif\r
`}));function si(e){let t=new B,n=new B,r=new ct,i=new F(.112,.154,.165,10),a=new F(.084,.084,.061,10),o=[];for(let[e,s]of _i.entries()){let{count:c,radius:l,height:u,start:d,lamp:f}=s;for(let s=0;s<c;s++){let p=d+s*fi/c,m=l*Math.cos(p),h=l*Math.sin(p);o.push(p,e,l,u),e===0&&(t.dot(mi,m*.962,u-.163,h*.962,.212,.162,.212),n.shape(a,0xc4ffff,m,u-.121,h,1.79,.43,1.79)),t.shape(i,mi,m,u-.087,h),n.shape(a,f,m,u-.016,h),r.add(m,u+.044,h,f,e===1?.48:.78)}}for(let e=0;e<12;e++){let r=[];for(let t=0;t<=12;t++){let n=t/12*1.309,i=e*fi/12+.47*Math.sin(n-.43),a=2.774*Math.cos(n);r.push(new I(a*Math.cos(i),.72+2.77*Math.sin(n),a*Math.sin(i)))}let i=new Ge(r);t.shape(new De(i,20,.078,6),mi,0,0,0),n.shape(new De(i,20,.019,4),gi,0,0,0,1.024,1.023,1.024)}function s(e,r,i,a,o=!1){let s=new Ne(e,i,6,96).rotateX(Math.PI/2);(o?n:t).shape(s,a,0,r,0)}return t.shape(new F(2.8,3.19,.486,72),hi,0,.54,0),s(3.052,.513,.047,4715775,!0),s(2.815,.735,.076,mi),s(.618,3.431,.068,mi),s(.55,3.462,.035,gi,!0),t.mesh(e).name=`Aurora · bronze ribs and nozzles`,n.mesh(e,!0).name=`Aurora · running lights`,r.attach(e),o}function ci(){let e=new qe([[10.23,0],[10.27,.094],[10.48,.146],[10.48,.356],[10.41,.443],[10.36,.45],[9.834,.45],[9.801,.389],[9.801,.31]].map(([e,t])=>new z(e,t)),160),t=new Ve(9.82,160).rotateX(-Math.PI/2).translate(0,.36,0),n=new xe(2.75,72,24,0,fi,0,Math.PI/2).translate(0,.72,0);return Kt([t,e,n])}function li(e){let t=[];for(let n=0;n<e.length;n+=4)for(let r=0;r<pi;r++)t.push(e[n],e[n+1],e[n+2],e[n+3],r);let n=new Xe,r=new ve(new Float32Array(t),5);return n.setAttribute(`position`,new Ae(r,3,0)),n.setAttribute(`lip`,new Ae(r,1,3)),n.setAttribute(`seed`,new Ae(r,1,4)),n}function ui(e){let t=new N(1,1,1,100),n=new me;return n.setIndex(t.index),n.setAttribute(`position`,t.attributes.position),n.setAttribute(`port`,new tt(new Float32Array(e),4)),n.instanceCount=e.length/4,n}function di(e){let t=new P;t.name=`Aurora`,t.position.set(ie.x,0,ie.z),e.add(t);let n=si(t),r=new Re(0),i=new Re(-1),a=new Re(new I),o=new M({uniforms:{grain:{value:it()},seconds:r,score:a},vertexShader:`
      varying vec3 point, up, sight;
      void main(){
        point=position;
        up=normal;
        sight=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:ai}),s=new L(ci(),o);s.name=`Aurora · water, dome and coping`,t.add(s);function c(e){return new M({uniforms:{seconds:r,elapsed:i},defines:e?{FLOW:1,DROPS:1}:{FLOW:1},vertexShader:ai,fragmentShader:`
        varying vec3 tint;
        varying vec2 flow;
        void main(){
          #ifdef DROPS
            vec2 xy=gl_PointCoord*2.-1.;
            float gain=exp(-flow.x*dot(xy,xy));
          #else
            float r=flow.x*flow.x;
            float gain=.88*exp(-41.*r)+.29*exp(-5.*r);
          #endif
          gl_FragColor=vec4(tint,gain*flow.y);
          #include <colorspace_fragment>
        }`,side:2,forceSinglePass:!0,blending:2,depthWrite:!1,transparent:!0})}let l=new L(ui(n),c(!1)),u=new Ee(li(n),c(!0));l.name=`Aurora · water arcs`,u.name=`Aurora · spray`;for(let e of[l,u])e.geometry.boundingSphere=new _e(new I(0,6,0),12),t.add(e);return(e,t,o)=>{l.visible=u.visible=!o,r.value=o?0:e,i.value=t;let s=Ke.smoothstep;if(o){let e=t<0||t>=16?-1:Math.floor(t/4);e===3?a.value.set(.46,.18,0):a.value.set(+(e>=0),+(e>=1),+(e===2))}else{let e=t<4?_i[0].count:t<8?_i[0].count+_i[1].count:n.length/4;l.geometry.instanceCount=e,u.geometry.setDrawRange(0,e*pi),a.value.set(s(t,0,1)*(1-s(t,13,16)),s(t,4,5)*(1-s(t,12,15)),s(t,8,9.5)*(1-s(t,11.5,14)))}}}var fi,pi,mi,hi,gi,_i,vi=e((()=>{R(),Wt(),k(),mt(),rt(),ht(),oi(),fi=2*Math.PI,pi=486,mi=9855040,hi=1190717,gi=0xffd289,_i=[{count:12,radius:2.662,height:1.85,start:fi/24,lamp:4584703},{count:16,radius:9.09,height:.56,start:fi/32,lamp:0xb693ff},{count:8,radius:.78,height:3.48,start:fi/16,lamp:gi}]}));function yi(e){e.dot(Ii,0,0,0,3.72,3.72,2.31);for(let t=-3;t<=3;t++){let n=t*.92;e.loop(t%2?q:Ri,0,n,0,Math.sqrt(14-n*n),.14,0,Math.PI/2)}e.loop(Li,0,0,0,5.71,.37,.42,1.23),e.loop(J,0,0,0,6.4,.09,.42,1.23),e.dot(Y,4.32,4.34,1,.87,.87,.87)}function bi(e){for(let t=0;t<=34;t++){let n=t/34*Math.PI*1.38,r=.04+1.21*Math.sin(t/34*Math.PI);e.dot(t<16?J:Li,4.35*Math.cos(n+1.65),4.35*Math.sin(n+1.65),0,r,r,.57*r)}e.flare(q,.2,1,0,2.47),e.flare(J,3.22,3.94,0,1.43),e.flare(Y,4.8,.27,0,.72)}function xi(e){for(let t=-5;t<=5;t++){let n=1+8*Math.sin(.8*t+1)**2;e.box([q,Ii,Ri,Y,Li][Math.floor((t+5)*.45)],t,0,0,.64,n,.85),e.box(J,t,n*.5+.51,0,.64,.29,.85)}}function Si(e){for(let t of[-1,1]){let n=[];for(let r=-16;r<=16;r++){let i=t*3.22*Math.sin(r*.27),a=t*3.22*Math.cos(r*.27);n.push([i,r*.55,a]),t===1&&r%2==0&&e.beam(J,.109,[i,r*.55,a],[-i,r*.55,-a])}e.beam(t===1?q:Y,.48,...n)}}function Ci(e){e.dot(0xff5934,0,0,0,3.2,3.2,2),e.loop(J,0,0,.1,3.7,.25);for(let t=0;t<16;t++){let n=Math.PI*t/8;e.shape(new $e,t%2?Y:Li,-4.96*Math.sin(n),4.96*Math.cos(n),0,.36,t%2?.7:1.28,.26,n)}}function wi(e){e.shape(new $e,q,0,2.51,0,3.8,4.52,1.5,-.32),e.beam(Y,.28,[-1.32,-1.66,0],[-.13,-3.48,0],[-2.25,-6.32,0],[.42,-8.42,0]);for(let t=0;t<3;t++)e.flare(J,2.5+t,-2*t,0,.62)}function Ti(e){let t=new xe(1,10,8);for(let n=0;n<8;n++){let r=Math.PI*n/4;e.shape(t,n%2?Y:Ri,-3.2*Math.sin(r),3.2*Math.cos(r),0,1.26,2.75,.85,r)}e.dot(J,0,0,1.1,1.93,1.93,1.35)}function Ei(e){for(let t=-2;t<=2;t++)e.box(J,t,1,0,.21,8.2,.21);e.beam(q,.55,[-4.7,6,0],[-3.42,4,0],[-4,-1,0],[0,-3,0],[4,-1,0],[3.42,4,0],[4.7,6,0]),e.box(Li,0,4.59,0,8,.42,.62),e.box(q,0,-4,0,1.32,2.1,1),e.box(Ii,0,-5,0,6,.76,1)}function Di(e){for(let t=0;t<4;t++){let n=[];for(let e=0;e<=18;e++){let r=Math.PI*e/18,i=5.9-t*1.38;n.push([Math.cos(r)*i,Math.sin(r)*i-2.8,t*.42])}e.beam([Y,Li,q,Ii][t],.52,...n)}e.flare(J,0,-4.68,1,1.67)}function Oi(e){for(let t=0;t<3;t++)e.beam([Y,Li,J][t],.32,[-2,-3,0],[t+.5,-1,0],[t+2,2,0],[t+3,t+4,0]);e.flare(J,-2,-3,.5,3.74),e.flare(q,-3,3,0,1.31)}function ki(e){for(let t=0;t<3;t++)e.loop([Ii,q,Y][t],0,0,0,5.73,.27,t*Math.PI/3,1.19);e.dot(J,0,0,0,1.33,1.33,1.33)}function Ai(e){for(let t=-5;t<=5;t++)e.box(t<0?Y:Li,0,t,0,Math.sqrt(31-t*t)*2,.79,.52);e.beam(q,.39,[-6,-4,1],[-3,-2,1],[-1,-3,1],[2,1,1],[6,-4,1])}function ji(e){let t=[[-4,8,0],[-2,5,0],[-2,2,1],[0,-1,1],[4,-2,0],[3,-7,-1],[-1,-6,0],[0,-1,1]];for(let n=1;n<t.length;n++)e.beam(Ii,.14,t[n-1],t[n]);for(let n of t.slice(0,-1))e.flare(J,...n,1.48)}function Mi(e){for(let t=-1;t<=1;t++){let n=t===0?2.48:-1.74,r=t*6.6;e.dot(t===0?Y:0xff5936,n,r,0,2.84,3.14,2.84);for(let t of[-1,1])e.box(J,n,r+t*2.7,0,3.45,.62,2);e.box(Li,n,r-3.59,0,.49,1.5,.64)}}function Ni(e){for(let t=-1;t<=1;t++){let n=new $e(1);e.shape(n,[Y,q,Ri][t+1],t*3.4,t?0:2,0,1.95,t?5:8,1.61,-.16*t)}}function Pi(e){e.beam(Li,.83,[3,8,0],[-3,0,0],[3,0,0],[-3,-8,0]);for(let t=-1;t<=1;t++)e.flare(q,t*3.34,-10,0,.89)}function Fi(e,t,n,r,i,a,o,s,c){let l=zi[r];if(!l)return;let u=new en;l(u);let d=u.project(e,t,`Science and arts · `+l.name),f=Math.abs(i-26)>Math.abs(a),p=f?Math.sign(26-i)*Math.PI/2:a>0?Math.PI:0;d.geometry.computeBoundingBox();let m=(f?s:c)/2,h=d.geometry.boundingBox,g=o*(r>=100?.75:.58),_=Math.min((f?c:s)/13,(o-g-.9)/h.max.y,(g-.9)/-h.min.y),v=m+.35+_*(.95-h.min.z);return n.add(i+Math.sin(p)*(m+.36),g,a+Math.cos(p)*(m+.36),[5147563,0x9d5161,6573466][r%3],_*11),d.rotation.y=p,d.scale.setScalar(_),d.position.set(i+Math.sin(p)*v,g,a+Math.cos(p)*v),e=>{d.rotation.y=p+.126*Math.sin(r+e*.57),d.position.y=g+.51*Math.sin(e*.85+r),(l===ki||l===Ci||l===Ti)&&(d.rotation.z=e*.18)}}var q,Ii,J,Y,Li,Ri,zi,Bi=e((()=>{R(),Qt(),q=5439474,Ii=3508991,J=0xffefac,Y=0xff438b,Li=0xff9933,Ri=0xb765ff,zi={2:Di,5:wi,7:xi,9:bi,12:Ai,14:Ei,16:Ci,18:Ti,21:Oi,111:Mi,113:yi,119:ki,217:ji,222:Si,224:Ni,227:Pi}}));function Vi(e){let t=new B,n=new Se(1),r=19,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(e,r,a,o){for(let s=0;s<11;s++){let c=2.4*s,l=s===0?0:1.38*i()**.4,u=s===0?1.34:.57+i()*.66,d=o?[0xaa3628,0xe66627,9713468,7815224]:[1399371,1993061,1128512,2585450];t.shape(n,d[s%4],e+l*Math.sin(c),r+.79-l+i(),a+l*Math.cos(c),u,u*.81,u,c,2*c)}}function o(){let n=t.mesh(e);n.name=`Copper maples and evergreen canopy`,Array.isArray(n.material)||n.material.dispose(),n.material=new M({uniforms:{leaves:{value:it()}},vertexColors:!0,vertexShader:`varying vec3 world,ink,surface;
 void main(){
 world=position;
 surface=normal;
 ink=color;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:`uniform sampler2D leaves;
 varying vec3 world,ink,surface;
 void main(){
 vec2 uv=world.xz+vec2(.74,-.84)*world.y;
 float blade=texture2D(leaves,uv*.079).r;
 float mass=texture2D(leaves,uv*.012).r;
 float vein=texture2D(leaves,uv*.27).r;
 float d=length(cameraPosition-world);
 float edge=1.-abs(dot(normalize(world-cameraPosition),surface));
 float cover=blade+.58*mass+.3*vein;
 if(cover<.53+.26*edge)discard;
 vec3 color=ink*(.17+.69*cover*cover)*(.72+.5*surface.y);
 color+=vec3(.01,.12,.13)*pow(edge,3.)*mass;
 color=mix(color,vec3(.007,.043,.061),smoothstep(20.,128.,d)*.72);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`})}return{cluster:a,finish:o}}var Hi=e((()=>{R(),rt(),ht()}));function Ui(e,t,n){let r=new je(new Ie,Ut(e,t,!0),1e3),i=new Le,a=new Pe,o=new ct,s=[],c=0;for(let l=0;l<3;l++){let u=23+l*11;for(let d=0;d<u;d++){let f=(d+n()*.36)*Math.PI*2/u,p=156+l*66+n()*15,m=26+p*Math.cos(f),h=p*Math.sin(f),g=19+(.24+.76*Math.max(0,Math.cos(f-2.59)))*(56+l*79)*n(),_=16+n()*14,v=15+n()*13,y=n(),b=n();if(.78*m+h<-300||m<0&&Math.abs(h-65)<31||m<0&&Math.abs(h+.32*m)<30&&g>85)continue;let x=l===1&&d===16?38:l===2&&d===24?81:g;function S(e,t,n,o,s,l=0,u=0){r.setMatrixAt(c,i.makeScale(t,n,o).setPosition(m+l,e,h+u)),r.setColorAt(c++,a.setRGB(s,y,b))}let C=Fi(e,t,o,l*100+d,m,h,x,_,v);if(!C&&x===g&&y<.81)qt(S,_,x,v,b);else if(S(x/2,_,x,v,0),C&&s.push(C),S(x+.44,_+.32,.88,v+.32,.5),S(x+.94,_+.36,.16,v+.36,1),S(x+3,_*.6,4.5,v*.7,0),x>65){S(x+8,.33,11,.33,1);for(let e of[-1,1])S(x*.58,.21,x*.7,.26,1,e*_/2,-Math.sign(h)*v/2)}}}return r.count=c,e.add(r),o.attach(e),()=>{for(let e of s)e(t.value)}}function Wi(){let e=[],t=[9778499,0xeb9441,1402221,8147577,1589625,3297614],n=[0xff9054,0xefa564,9240558,0xfc85ee,6215423];function r(r,i,a,o,s){let c=e.length;e.push({x:r,z:i,yaw:a,gear:o,height:.94+c*17%13*.01,coat:t[c%6],accent:n[c%5],walk:s})}for(let[e,t]of[.46,.61,1.74,2.28,2.98,3.21,4.56,4.77,5.4].entries()){let n=11.72+e%2*.4;r(48+n*Math.cos(t),-30+n*Math.sin(t),-Math.PI/2-t,e%2?`umbrella`:`phone`)}for(let e=0;e<15;e++){let t=e*2.4+(e===13?.19:0),n=23.86+e%3*.75;r(n*Math.cos(t),n*Math.sin(t),-Math.PI/2-t,e%3==0?`phone`:e%3==1?`pack`:`umbrella`)}return r(33,-14,-1,`umbrella`,[38,-9,9]),r(31,-6,1,`pack`,[47,-13,19]),r(35,-10,2.7,`cap`,[19,-6,2]),r(45,-46,-1.3,`umbrella`,[35,2,11]),r(46,-44,-1.4,`cap`,[30,1.5,15]),r(33,17,1.4,`umbrella`,[43,9,23]),r(-25,-38,1.5,`phone`,[34,-4,17]),r(78,-34,.2,`phone`),r(79,-33,-2.4,`umbrella`),r(76,-29,-1.7,`pack`,[5,18,14]),r(70,-32,-1.2,`umbrella`,[12,-1,6]),r(-12.7,-71.57,.17,`phone`),r(-14.2,-71.92,.69,`pack`),r(22.75,-62.7,-2.7,`phone`),r(-19.2,-64.5,2.91,`cap`),r(12,-73.75,1.55,`pack`,[16,0,22]),r(59.25,52.8,.51,`phone`),r(58.37,52.24,.83,`cap`),r(70.04,51.34,-.41,`pack`),r(71.21,52.15,-.79,`phone`),r(75.13,50.26,-.97,`cap`),r(51.32,49.14,-.4,`phone`),r(53.84,47.32,.71,`pack`,[5.4,0,9]),e}function Gi(e,t,n){let r=Ui(e,t,n),i=new P;i.position.set(67,35,4),e.add(i);let a=nn(i),o=ln(e,new I,Wi()),s=new B,c=new B,l=new ct,u=new et(1,1,8),d=new ge(1),f=1849667,p=0xb27543,m=0xffb658,h=6879487,g=new F(.83,1,.36,20);function _(e,t,r){let i=r%2?m:h;s.shape(g,f,e,.21,t),s.tube(p,e,.405,t,.91,.064),s.tube(f,e,2.58,t,.095,4.68);for(let n of[1,3.73,4.94])s.tube(p,e,n,t,.16,.16);c.tube(i,e,4.36,t,.128,1.02),l.add(e,4.37,t,i,1.18);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=.25+n()*.4;s.shape(u,r%2?2714454:4489318,e+.58*Math.cos(i),.43+a/2,t+.58*Math.sin(i),.17,a,.17,.35*Math.cos(i))}}O.forEach(({x:e,z:t},n)=>_(e,t,n));let v=Vi(e);function y(e,t,r){let i=6+n()*8;s.tube(4796711,e,2,t,.24,4);let a=r%4==1;for(let r=0;r<7;r++){let o=r*2.4,s=n()*2.2;v.cluster(e+s*Math.sin(o),i*.36+r*i*.065,t+s*Math.cos(o),a)}for(let r=0;r<18;r++){let o=r*1.22,s=2.36+n();c.tube(a?m:h,e+s*Math.cos(o),i*.47+Math.sin(o*1.86),t+s*Math.sin(o),.049,.124)}}function b(e,t,n,r){let i=n?1.8:r*6,a=n?r*6:1.8;s.box(f,e,.44,t,i,.88,a),s.box(p,e,.87,t,i+.24,.11,a+.24),c.box(m,e,.76,t,i+.06,.032,a+.06);for(let i=0;i<r;i++){let a=(i-(r-1)*.5)*6,o=n?e:e+a,c=n?t+a:t;y(o,c,i);for(let e=-2;e<3;e++)s.shape(d,3433564,n?o:o+e,1.03,n?c+e:c,.84,.55,.8)}}b(-34.2,-8,!0,16),b(66,-58.6,!1,7),b(4,42.38,!1,13),b(87,22,!0,6),s.box(f,111,4.5,30.2,17,9,57.6),s.box(p,102.86,8.996,30.2,1,.149,57.6);for(let e=0;e<18;e++){let t=3+e*3.2,r=e%6<3?15.4:13.4,i=e%6<3?2.68:2.03;if(e%3==1){s.box(f,111,9+i/2,t,r,i,9.36),s.box(5731974,111,9.12+i,t,r+.67,.24,9.54);for(let e of[-1,1])s.box(p,102.44,4.5,t+e*4.72,.18,9,.134)}for(let a=0;a<4;a++){let o=a===3?110.96-r/2:102.4,l=a===3?9+i/2:1.52+a*3,u=a===3?i-.31:2.75,d=(e*7+a*3)%10,m=t+(e%2?.47:-.47);if(s.box(f,o-.076,l,m,.166,u,.071),s.box(p,o-.107,l-u/2,t,.36,.12,3.06),d>4){let e=u*.15*(d-4);s.box(d===8?9132863:4216935,o-.068,l+(u-e)/2,t,.027,e,2.86),s.box(f,o-.079,l+u/2-e,t,.046,.042,2.864)}else if(d<3){s.box(f,o-.18,l-u*.263,t,.21,.086,2.92);for(let e of[-1,1])s.box(f,o-.18,l-u*.386,t+e*1.4,.2,u*.227,.064)}c.box([1194321,2184051,0xa67a53,6043204][Math.floor(n()*4)],o,l,t,.1,u,2.94)}}return v.finish(),ue(s.mesh(e).material,`metal`,.73),c.mesh(e,!0),l.attach(e),e=>{r(),a(t.value),o(t.value,0,e)}}var Ki=e((()=>{de(),Bi(),Hi(),R(),k(),ht(),mt(),tn(),Yt(),cn()}));function qi(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createBufferSource();n.buffer=fn(e),n.loop=!0;let r=e.createGain();r.gain.value=.23,n.connect(r).connect(t),n.start();let i=e.createStereoPanner(),a=e.createGain();a.gain.value=0,a.connect(i).connect(t);let o=e.createBiquadFilter();o.type=`bandpass`,o.Q.value=.5;let s=e.createGain();s.gain.value=.62,n.connect(o).connect(s).connect(a);let c=e.createGain();c.gain.value=0,n.connect(c);for(let[n,r]of[[820,2.4],[2180,4.5]]){let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=n,i.Q.value=r,c.connect(i).connect(t)}let l=new Set,u=new Set;function d(n){for(let[r,i,a]of[[783.99,.048,2.4],[786.2,.021,1.9],[2097,.016,.74],[3874,.006,.28]]){let o=e.createOscillator(),s=e.createGain();o.frequency.value=r,s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(i,n+.005),s.gain.exponentialRampToValueAtTime(1e-4,n+a),o.connect(s).connect(t),o.start(n),o.stop(n+a),u.add(o),o.onended=()=>u.delete(o)}}function f(t){for(let[n,r]of[1,1.5,2,2.51,3].entries()){let i=e.createOscillator();i.frequency.value=t*r;let o=e.createGain(),s=e.currentTime+.13*n;o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.086/(n+1),s+.046),o.gain.exponentialRampToValueAtTime(1e-4,s+3.48),i.connect(o).connect(a),i.start(s),i.stop(s+3.5),l.add(i),i.onended=()=>l.delete(i)}}function p(n){for(let[r,i]of(n?[587.33,880]:[880,587.33]).entries())for(let n of[1,2.012,3.008]){let a=e.createOscillator(),o=e.createGain(),s=e.currentTime+.217*r;a.frequency.value=i*n,o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.038/(n*n),s+.023),o.gain.exponentialRampToValueAtTime(1e-4,s+1.88/n),a.connect(o).connect(t),a.start(s),a.stop(s+1.9/n),l.add(a),a.onended=()=>l.delete(a)}}let m=e.createBiquadFilter();m.type=`bandpass`,m.Q.value=8;let h=e.createGain();h.gain.value=0,n.connect(m).connect(h).connect(t);let g,_=``,v,y,b;function x(e){for(let t of e)t.stop();e.clear()}function S(){v=-1,y=void 0,g=void 0,_=``,x(l),x(u),b?.update()}let C=e.createBiquadFilter();C.type=`lowpass`,C.Q.value=2.5;let w=e.createGain();w.gain.value=0,n.connect(C).connect(w).connect(t);function T(u,S,T=`plaza`,ee=0,E=0,D){let te=ie.x-u.position.x,O=ie.z-u.position.z,ne=Math.hypot(te,O),re=u.rotation.y,k=e.currentTime;i.pan.setTargetAtTime(.84*(te*Math.cos(re)-O*Math.sin(re))/Math.max(1,ne),k,.09);let ae=T===`deck`,A=u.position.y,oe=Math.min(1,A/160),se=T===`ascent`||T===`descent`;g!==void 0&&_===T&&(T===`ascent`&&g<159.81&&A>=159.81&&p(!0),T===`descent`&&g>9.61&&A<=9.61&&p(!1)),g=A,_=T;let j=se?Math.min(1,Math.max(0,Math.min(160.12-A,A-8.82)/7)):0;m.frequency.setTargetAtTime(81+52*j,k,.22),h.gain.setTargetAtTime(se?.9*j+.18:0,k,.16);let ce=T===`plaza`?D:void 0;ce&&(ce.inside||ce.level>0)&&(b??=bt(e,t,n)),b?.update(ce);let le=T===`plaza`?ce?.inside?.9:ee:0;r.gain.setTargetAtTime(T===`plaza`?.23-.19*le:ae?.15:.035,k,.23),c.gain.setTargetAtTime(ce?.inside?.06:.23*le,k,.18),C.frequency.setTargetAtTime((ae?510:175)+110*Math.sin(k*.81)+42*Math.sin(k*2.1),k,.38);let ue=T===`ascent`&&A>=160.11;w.gain.setTargetAtTime(T===`plaza`?0:ae||ue?.49:.2*oe,k,.24),a.gain.setTargetAtTime(T===`plaza`?(1-le)/(1+(ne/23)**2):0,k,.16),y!==void 0&&E>y&&d(k),y=E;let de=Math.floor(S/4);v===void 0&&(v=de),de!==v&&(de>=0?f([220,293.66,369.99,246.94][de]):x(l),v=de);let fe=S<0?0:Math.sin(Math.PI*S/16);o.frequency.setTargetAtTime(920+3300*fe,k,.19),s.gain.setTargetAtTime(.53+.55*fe,k,.17)}return t.gain.setTargetAtTime(.94,e.currentTime,.08),{reset:S,update:T,dispose(){t.disconnect(),S(),b=void 0,n.stop()}}}function Ji(){return pt(qi)}var Yi=e((()=>{ft(),pn(),k(),xt()}));function Xi(e,t,n,r,i){let a=r.clone().sub(n),o=n.clone().lerp(r,.5),s=na.clone().scale(i,a.length(),i);s.applyQuaternion(new He().setFromUnitVectors(ea,a.normalize())),e.shape(s,t,o.x,o.y,o.z)}function Zi(e,t,n){return new I(e*Math.cos(n),t,-e*Math.sin(n))}function X(e,t,n,r,i,a,o,s){let c=Zi(n,r,i);e.shape(ta.clone().scale(a,o,s).rotateY(i+Math.PI/2),t,c.x,r,c.z)}function Qi(e,t,n,r,i,a){e.shape(new F(n,n,a,144,1,!0),t,0,r,0),i<=0||(e.shape(new F(n-i,n-i,a,144,1,!0).scale(-1,1,1),t,0,r,0),e.shape(new Ce(n-i,n,144).rotateX(-Math.PI/2),t,0,r+a/2,0),e.shape(new Ce(n-i,n,144).rotateX(Math.PI/2),t,0,r-a/2,0))}function $i(e,t,n,r,i=`#9bfff5`,a=`#081b27`){let o=document.createElement(`canvas`);o.width=1024,o.height=256;let s=o.getContext(`2d`);s.fillStyle=a,s.fillRect(0,0,1024,256),s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=i,s.font=`bold 47px monospace`,s.fillText(t,512,53,940),s.fillStyle=`#fff3d9`,s.shadowColor=`#ff994c`,s.shadowBlur=13,s.font=`600 116px Space, sans-serif`,s.fillText(e,512,158,930);let c=new ze(o);return c.colorSpace=Oe,c.anisotropy=4,new L(new N(n,r),new Ze({map:c}))}var ea,ta,na,ra=e((()=>{R(),ea=new I(0,1,0),ta=new Ie,na=new F(1,1,1,8)}));function ia(e){let{skin:t,hair:n,scarf:r,act:i}=e,a=new B,o=i===`coffee`||i===`watch`,s=i===`photo`||i===`scope`||i===`watch`;a.dot(n,0,.033,-.026,.129,.148,.134),a.dot(t,0,-.008,.022,.107,.123,.106),a.shape(Q,t,0,-.018,.13,.014,.018,.013);for(let e of[-1,1]){let s=.044*e;a.shape(_a,t,.108*e,-.008,.012,.017,.037,.024),a.shape(_a,2694436,s,.006,.117,.012,.009,.006),a.shape(_a,ga,s-.003,.009,.123,.003,.003,.002),a.box(n,s,.035,.113,.041,.008,.008,e*-.112),a.box(8796215,e*.012,-.057,.12,.027,.005,.006,e*.187),a.shape(Q,n,.096*e,.065,-.012,.033,.083,.078),o&&(a.shape(new Ne(.036,.003,4,16),ha,s,.006,.132),a.box(Z,e*.089,.009,.074,.005,.006,.119)),(i===`point`||i===`map`)&&a.shape(_a,r,.118*e,-.053,.024,.01,.019,.01)}if(o&&a.box(ha,0,.008,.132,.021,.005,.005),s)a.dot(r,0,.108,-.014,.147,.097,.148),a.tube(r,0,.083,-.012,.147,.044),a.tube(Z,0,.077,-.012,.148,.011),i===`photo`&&a.shape(Q,r,0,.206,-.033,.044,.039,.044),i===`scope`&&a.shape(Q,r,0,.074,.12,.135,.012,.099);else{for(let e=-2;e<=2;e++)a.shape(Q,n,e*.036,.099-e*.008,.071,.048,.043,.041);i===`map`&&a.shape(Q,n,0,.129,-.124,.092,.096,.095),i===`point`&&(a.shape(Q,n,0,-.033,-.152,.075,.158,.079,0,.32),a.tube(r,0,.046,-.14,.079,.022))}let c=i===`point`?-.34:i===`coffee`?.29:0,l=da(e)?.255:i===`watch`?-.19:i===`photo`?.08:0;return a.mesh(new P,!0).geometry.rotateX(l).rotateY(c).translate(0,1.57,.048)}function aa(e,t,n){let{coat:r,scarf:i,skin:a,act:o}=t,s=o===`point`||o===`coffee`,c=o===`scope`?5587257:o===`map`?3623523:2568514;for(let t of[-1,1]){let n=t*(s?.112:.143),r=t*(o===`scope`?-.084:.054),i=$(n*.91,.475,r+.035);Xi(e,c,$(t*.099,.898,0),i,.094),e.shape(Q,c,i.x,i.y,i.z,.093,.093,.093),Xi(e,c,i,$(n,.143,r),.077),e.tube(pa,n,.141,r,.085,.122),e.tube(ha,n,.16,r,.087,.014),e.shape(Q,pa,n,.077,r+.045,.091,.066,.146),e.soft(ma,n,.025,r+.046,.162,.05,.262)}if(!n){let t=s?.717:.873,n=[[.242,t],[.247,t+.035],[.201,1.06],[.23,1.28],[.194,1.37],[.08,1.404]];e.shape(new qe(n.map(([e,t])=>new z(e,t)),14),r,0,0,0,1,1,.795),e.shape(Q,r,0,1.319,0,.254,.091,.164),e.box(ma,0,1.13,.18,.017,.48,.018),e.shape(Q,r,0,1.33,-.121,.196,.097,.099)}if(e.tube(a,0,1.442,.017,.072,.152),n||(e.shape(new F(.137,.153,.1,14),i,0,1.414,.012,1,1,.99,0,.073),e.box(i,-.086,1.286,.183,.075,.239,.028,-.15),e.box(ga,-.099,1.203,.198,.077,.011,.004,-.15)),o===`scope`||o===`photo`){for(let t of[-1,1])e.box(Z,t*.144,1.254,.132,.049,.265,.042,t*.125),e.box(Z,t*.128,1.285,-.134,.05,.208,.067);e.soft(Z,0,1.114,-.22,.327,.418,.16),e.box(ma,0,1.076,-.305,.241,.147,.038),e.box(i,0,1.11,-.327,.249,.017,.008),e.box(ha,.078,1.104,-.333,.015,.041,.008),e.box(ga,0,1.213,-.303,.04,.04,.008,Math.PI/4)}else e.box(Z,.018,1.156,.168,.042,.573,.037,.69),e.box(Z,.018,1.156,-.174,.042,.573,.037,.69),e.soft(o===`watch`?9654584:Z,.203,.926,.006,.117,.229,.314),e.box(ha,.265,.949,.014,.019,.041,.068)}function oa(e,t,n,r){e.box(Z,t,n,r,.186,.096,.014),e.box(8584948,t,n,r-.008,.174,.086,.004);for(let i=0;i<9;i++){let a=.016+.012*(i*7%4),o=t+i*.016-.071;e.box(1127755,o,n-.039+a*.5,r-.011,.014,a,.002),e.box(i%3?0xffb550:0xff4e96,o,n-.04+a,r-.012,.013,.004,.002)}e.shape(_a,ga,t+.069,n,r-.014,.011,.011,.003),e.shape(_a,ha,t-.067,n+.022,r+.008,.016,.016,.006),e.shape(_a,Z,t-.067,n+.022,r+.014,.011,.011,.003)}function sa(e,t,n,r,i){let{x:a,y:o,z:s}=i,c=t===`scope`,l=t===`coffee`,u=(e,t,n)=>$(a+r*e,o+t,s+n);e.dot(n,a,o,s,.034,.045,.031);for(let t=0;t<4;t++){let r=.032-t*.017,i=.057-.006*Math.abs(t-1),a=c?u(.014,.012,r):u(.018,r,.009),o=c?u(.002,.065,r):u(-.009,r+.006,l?.048:.035),s=c?u(-i+.017,.102,r):u(-i,r+.007,l?.061:.018);Xi(e,n,a,o,.009),Xi(e,n,o,s,.008),e.dot(n,o.x,o.y,o.z,.009,.009,.009),e.dot(n,s.x,s.y,s.z,.008,.008,.008)}let d=c?u(-.053,.004,-.017):u(-.059,.023,l?-.032:-.013);Xi(e,n,u(0,-.013,-.014),d,.012),e.dot(n,d.x,d.y,d.z,.012,.012,.012)}function ca(e,{act:t,coat:n,skin:r,scarf:i}){function a(a,o,s){let c=$(a*.202,1.314,.016),l=o.clone().lerp(s,.844);dn(e,n,c,o,.081),e.shape(Q,n,c.x,c.y,c.z,.082,.082,.084),e.shape(Q,n,o.x,o.y,o.z,.079,.079,.08),dn(e,n,o,l,.067),Xi(e,ma,o.clone().lerp(l,.783),l,.07),Xi(e,i,o.clone().lerp(l,.8),o.clone().lerp(l,.86),.071),t===`scope`||t===`photo`||t===`map`||t===`coffee`&&a<0?sa(e,t,r,a,s):(e.shape(Q,r,s.x,s.y,s.z,.043,.051,.048),e.shape(_a,r,s.x-a*.034,s.y+.025,s.z-.012,.021,.018,.03))}let o=e=>a(e,$(.266*e,1.097,-.042),$(.172*e,.987,.131));if(t===`photo`){oa(e,0,1.552,.427);for(let e of[-1,1])a(e,$(.228*e,1.277,.281),$(.124*e,1.526,.422))}else if(t===`point`)o(-1),a(1,$(.235,1.364,.271),$(.21,1.477,.461)),Xi(e,r,$(.19,1.503,.469),$(.167,1.547,.53),.014);else if(t===`scope`){for(let t of[-1,1]){let n=t*.055;a(t,$(t*.251,1.25,.242),$(t*.121,1.512,.283)),e.tube(Z,n,1.574,.26,.052,.191,0,Math.PI/2),e.tube(ha,n,1.574,.327,.055,.018,0,Math.PI/2),e.tube(2398639,n,1.574,.356,.044,.009,0,Math.PI/2),Xi(e,Z,$(t*.122,1.427,.086),$(t*.067,1.552,.226),.008)}e.box(Z,0,1.574,.281,.166,.028,.068)}else if(t===`map`)a(1,$(.287,1.092,.149),$(.223,1.264,.383)),oa(e,.131,1.278,.397),a(-1,$(-.201,1.098,.148),$(.004,1.261,.371));else if(t===`coffee`)o(1),a(-1,$(-.237,1.068,.064),$(-.165,1.195,.287)),e.shape(new F(.052,.04,.139,12),ga,-.109,1.209,.302),e.tube(Z,-.109,1.278,.302,.056,.016),e.tube(0xc76538,-.109,1.212,.302,.05,.063);else for(let e of[-1,1])a(e,$(.24*e,1.123,-.156),$(.032*e,.986,-.254))}function la(e){let t=new Re(0),n=on(e),r=[],i=new je(new N(1.12,.85).rotateX(-Math.PI/2),new M({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 q;
        void main(){
          q=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 q;
        void main(){
          gl_FragColor=vec4(.003,.009,.026,.81*(1.-smoothstep(.11,1.,dot(q,q))));
        }`}),fa.length);ua.forEach((a,o)=>{let s=[2,11,15,3,4,16][o],c=n?{...a,skin:rn(s),coat:A[(o*3+2)%A.length]}:a,l=new B;aa(l,c,!!n),ca(l,c);let u=l.mesh(e,!0);u.name=`Skywalk guest · `+c.act;let d=u.geometry;n||(u.geometry=Kt([d,ia(c)]));let f=new Float32Array(u.geometry.attributes.position.count);c.act!==`photo`&&c.act!==`scope`&&f.fill(1,d.attributes.position.count),u.geometry.setAttribute(`glance`,new We(f,1));let{x:p,z:m}=fa[o];if(u.position.set(p,0,m),u.scale.setScalar(c.size),u.rotation.y=c.a+Math.PI/2+c.turn,n){let e=new Fe,t=new Le,i=c.act===`photo`||c.act===`scope`,a=da(c)?.255:c.act===`watch`?-.19:c.act===`photo`?.08:0,l=c.act===`point`?-.34:c.act===`coffee`?.29:0;n.bind(`Guest`+s,t);let d=new Le,f=[`Dock`,`Platform`,`Overshirt`,`Bomber`,`Oilskin`,`Split`][o];n.bind(f,d,an(c.coat)),u.updateMatrix(),r.push(n=>{let r=Math.sin(n*1.57+p);e.rotation.set(a,l+(i?0:.21*Math.sin(.87*n+m)),0,`YXZ`),e.position.set(0,1.57+.008*r,.048+.006*r),e.updateMatrix(),t.multiplyMatrices(u.matrix,e.matrix),d.makeTranslation(0,.008*r,.006*r).premultiply(u.matrix)})}i.setMatrixAt(o,new Le().makeRotationY(u.rotation.y).setPosition(p,.006,m)),u.material.onBeforeCompile=e=>{e.uniforms.guestTime=t,e.vertexShader=`uniform float guestTime; attribute float glance;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        float scan=.21*glance*sin(.87*guestTime+modelMatrix[3].z);
        float c=cos(scan),s=sin(scan);
        transformed.xz=mat2(c,-s,s,c)*position.xz;
        float lift=sin(guestTime*1.57+modelMatrix[3].x)*smoothstep(.92,1.41,position.y);
        transformed.y+=lift*.008;
        transformed.z+=lift*.006;
        float key=.53+.39*max(0.,dot(normal,vec3(-.31,.71,.63)));
        vec3 rim=vec3(.022,.081,.13)*pow(max(0.,normal.x),3.);
        vec3 warm=vec3(.14,.05,.013)*max(0.,-normal.y+.25*normal.z)*smoothstep(.1,1.1,position.y);
        vColor.rgb=vColor.rgb*key+rim+warm;
      `)}});for(let e of r)e(0);return n?.update(0),i.name=`Skywalk · contact shadows`,e.add(i),(e,i)=>{t.value=i?0:e;for(let e of r)e(t.value);n?.update(t.value)}}var ua,da,fa,Z,pa,ma,ha,ga,Q,_a,$,va=e((()=>{R(),Wt(),un(),oe(),sn(),ht(),b(),ra(),ua=[{a:-1.61,turn:.12,size:1.015,coat:0xc64b38,scarf:0xffae58,skin:0xc78461,hair:2630186,act:`photo`},{a:-1.565,turn:-.27,size:.958,coat:2197402,scarf:0xa5fff3,skin:0xe8af7c,hair:7685173,act:`point`},{a:.09,turn:.17,size:1.067,coat:0xb77633,scarf:6803410,skin:8867642,hair:2892068,act:`scope`},{a:1.19,turn:.73,size:.984,coat:7618430,scarf:0xff989a,skin:0xaa6d4a,hair:2235689,act:`map`},{a:1.25,turn:-.97,size:1.034,coat:4223342,scarf:0xffbb64,skin:0xd89668,hair:0xb1a092,act:`coffee`},{a:2.3,turn:-.56,size:.99,coat:3757692,scarf:0xe95d38,skin:0xecaa79,hair:3482412,act:`watch`}],da=e=>e.act===`map`||e.act===`coffee`,fa=ua.map(e=>({...o(da(e)?15.99:21.48,e.a),r:da(e)?.72:.65})),Z=1516342,pa=1383464,ma=2307140,ha=0x997040,ga=0xffefcb,Q=new xe(1,8,6),_a=new xe(1,6,4),$=(e,t,n)=>new I(e,t,n)})),ya,ba=e((()=>{ya=`varying vec2 dialPoint;\r
varying vec3 sight;\r
uniform sampler2D dial;\r
uniform float feet;\r
uniform bool down;\r
\r
vec3 ink(vec2 p){\r
  return texture2D(dial,vec2(p.x/1536.,1.-p.y/1216.)).rgb;\r
}\r
void main(){\r
  vec2 p=dialPoint;\r
  vec2 d=abs(p-vec2(768.,380.));\r
  // The bezels, lettering, scales and individual numerals all live on\r
  // the same plate. The lamps change without repainting or uploading it.\r
  if(down && length(vec2(d.x-585.,d.y))<74.) p.y=760.-p.y;\r
  vec3 color=ink(p);\r
  if(abs(p.y-120.)<51.){\r
    color+=ink(p+vec2(0.,down ? 804. : 700.));\r
  }\r
  float drum=(p.x-328.)/220.;\r
  float index=floor(drum);\r
  float x=(fract(drum)-.5)*220.;\r
  if(index>=0. && index<3. && abs(x)<76. && d.y<119.){\r
    float number=floor(feet/(index==0. ? 100. : index==1. ? 10. : 1.));\r
    if(number>=1. || index==2.) color+=ink(vec2(84.+152.*mod(number,10.)+x,1096.+p.y-380.));\r
  }\r
  if(abs(p.x-768.)<663. && abs(p.y-621.)<24.){\r
    float tick=floor((p.x-118.)/25.+.5);\r
    if(10.*tick>feet) color*=.075;\r
  }\r
  // Two ceiling luminaires skim the smoked cover as the passenger turns.\r
  vec3 v=normalize(sight);\r
  float a=v.x+.29*v.y;\r
  color+=vec3(.051,.081,.094)*exp(-17.*abs(a-.34));\r
  color+=vec3(.077,.049,.027)*exp(-34.*abs(v.y+.057));\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
`}));function xa(e,t,n){e.save(),e.fillStyle=`#abd9d5`,e.shadowColor=`#0bd8ce`,e.shadowBlur=11,n?(bn(e,`SEATTLE`,532,t,393,63,19),bn(e,`CENTER`,982,t,349,63,19)):(bn(e,`OBSERVAT`,485,t,539,63,19),bn(e,`ION DECK`,1035,t,507,63,19)),e.restore()}function Sa(){let e=yn(1536,1216);e.fillStyle=`#000`,e.fillRect(0,768,1536,448);let t=e.createLinearGradient(0,0,0,768);t.addColorStop(0,`#040f18`),t.addColorStop(.23,`#11303a`),t.addColorStop(.3,`#091922`),t.addColorStop(.88,`#10242c`),t.addColorStop(1,`#020a0e`),e.fillStyle=t,e.fillRect(0,0,1536,768),e.fillStyle=Cn(e,!0),e.globalAlpha=.36,e.fillRect(0,0,1536,768),e.globalAlpha=1;for(let t of[32,1504])for(let n of[32,736])gn(e,t,n);for(let t of[52,188])e.fillStyle=Sn(e,91,t,1354,0),e.fillRect(91,t,1354,3),pe(e,`#986742`,1.5,112,t+(t<100?9:-7),1424);for(let t of[128,1408]){pe(e,`#fbc784`,3,t,90,t,149),pe(e,`#c59d6c`,3,t-37,120,t+37);for(let n of[-1,1])pe(e,`#be8e52`,2.3,t-15,120+n*15,t+15,120-n*15)}for(let t of[183,1353])xn(e,t,380,105);for(let t=0;t<3;t++){let n=438+220*t;_n(e,n-103,230,206,300,23);let r=e.createLinearGradient(0,246,0,513);r.addColorStop(0,`#051016`),r.addColorStop(.5,`#39291e`),r.addColorStop(1,`#0c1417`),e.fillStyle=r,e.fillRect(n-88,246,176,267)}e.fillStyle=`#ffe2ae`,bn(e,`FT`,1102,408,143,91);for(let t of[312,478])pe(e,`#c89a62`,3,1031,t,1174);_n(e,74,570,1388,137,35);for(let t=0;t<=52;t++){let n=118+t*25,r=t%5==0||t===52;e.fillStyle=r?`#a2fff1`:`#71e4d9`,e.fillRect(n-6,600,12,r?43:25),(t%10==0&&t<50||t===52)&&(e.fillStyle=`#c3b499`,bn(e,String(10*t),n,670,t?51:17,23))}pe(e,`#020709`,4,768,0,768,768),pe(e,`#88735c`,1,765,0,765,768),xa(e,820,!1),xa(e,924,!0),e.shadowBlur=12,e.shadowColor=`#ff822d`,e.fillStyle=`#ffdb9f`;for(let t=0;t<10;t++)bn(e,String(t),84+t*152,1096,t===1?75:124,193);let n=new ze(e.canvas);return n.colorSpace=Oe,n.anisotropy=4,n}function Ca(){let e=new Re(0),t=new Re(!1),n=new M({uniforms:{dial:{value:Sa()},feet:e,down:t},vertexShader:`varying vec2 dialPoint;
     varying vec3 sight;
     void main(){
       dialPoint=vec2(uv.x,1.-uv.y)*vec2(1536.,768.);
       vec4 eye=modelViewMatrix*vec4(position,1.);
       sight=(vec4(-eye.xyz,0.)*modelViewMatrix).xyz;
       gl_Position=projectionMatrix*eye;
     }`,fragmentShader:ya});return{mount(e,t){let r=new N(.79,.79),i=r.attributes.uv;for(let e=0;e<i.count;e++)i.setX(e,(i.getX(e)+ +(t>0))/2);let a=new L(r,n);a.name=`Helix · altimeter`,a.position.set(-t*.312,1.43,.117),e.add(a)},update(n,r){e.value=Math.round(n/.3048),t.value=r}}}var wa=e((()=>{R(),fe(),vn(),ba()})),Ta,Ea=e((()=>{Ta=`varying vec2 film;\r
uniform float height;\r
uniform sampler2D grain;\r
void main(){\r
  // Small beads catch the light while longer drops slip down the glass.\r
  vec2 uv=film*vec2(44.,39.);\r
  float slip=texture2D(grain,vec2(floor(uv.x)+.5,.5)/256.).r;\r
  uv.y+=height*.076*smoothstep(.82,.96,slip);\r
  vec2 off=vec2(texture2D(grain,(floor(uv)+.5)/256.).r,texture2D(grain,(floor(uv)+8.5)/256.).r);\r
  vec2 p=fract(uv)-.25-.46*off;\r
  p.y*=1.-.77*smoothstep(.82,.96,slip);\r
  float radius=.117*off.x;\r
  float edge=1.-smoothstep(.013,.051,abs(length(p)-radius));\r
  float light=.33+.55*smoothstep(-.023,.033,-p.y);\r
  float halo=exp(-23.*(min(film.x,1.-film.x)));\r
  gl_FragColor=vec4(.72,.94,1.,.018+.059*halo+.26*light*edge*smoothstep(.26,.78,off.x));\r
}\r
`}));function Da(e){let t=new P;t.name=`Helix · observation car`,e.add(t);let n=new B,r=new B;n.box(ja,0,-.12,0,3.05,.24,2.88),n.box(Oa,0,3.02,0,3.05,.14,2.88),n.box(ja,0,1.48,1.42,3.02,2.98,.13);let i=new B;for(let e of[-1,1]){let t=e*1.445;n.box(Oa,t,.145,0,.17,.29,2.85),n.box(Oa,t,1.42,.975,.17,2.95,.87),n.box(Oa,t,2.84,0,.17,.28,2.85),i.box(Oa,t,-1.47,0,.12,3.02,2.84);for(let i=0;i<8;i++)n.box(ka,t*.932,1.5,i*.101+.56,.094,2.7,.019),r.box(i%4==0?Na:3430502,e*1.296,1.53,i*.101+.56,.023,1.77,.012);n.box(Aa,t*.91,.81,0,.086,.076,2.71),r.box(Ma,t*.92,2.88,0,.1,.023,2.77),n.box(Oa,t*.96,1.42,-1.32,.117,2.94,.145),r.box(Na,t*.91,1.48,-1.26,.021,2.69,.021),r.box(Ma,t*.94,.17,0,.021,.043,2.76),n.box(Aa,t*.94,1.43,-1.208,.036,2.84,.035),r.box(Na,e*.81,1.44,1.344,.021,2.7,.018)}let a=i.mesh(t);a.position.y=2.94;for(let e=-8;e<=8;e++)n.box(ka,e*.158,.006,0,.008,.008,2.83),n.box(ka,e*.158,2.922,0,.068,.08,2.78);n.box(ja,0,2.87,-1.345,2.89,.22,.14),r.box(Ma,0,2.731,-1.276,2.63,.026,.038),n.mesh(t),r.mesh(t,!0);let o=new B;o.box(ja,0,.123,-1.345,2.89,.246,.14),o.box(Aa,0,.67,-1.255,2.62,.05,.07),o.box(Ma,0,.645,-1.236,2.61,.013,.025),o.box(Ma,0,.24,-1.247,2.6,.023,.027);let s=o.mesh(t,!0),c=new Re(0),l=new L(new Ie(2.85,2.64,2.76),new M({uniforms:{height:c,grain:{value:it()}},side:1,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 film;
   void main(){
     film=uv;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Ta}));l.position.y=1.53,t.add(l);let u=$i(`SPACE NEEDLE`,`S E A T T L E    •    1 9 6 2`,1.44,.37);u.position.set(0,1.67,1.32),u.rotation.y=Math.PI,t.add(u);let d=Ca(),f=[-1,1].map(e=>{let n=new P,r=new B,i=new B;r.box(1057840,0,1.49,0,1.414,2.98,.065);for(let e=0;e<16;e++){let t=(e-7.5)*.087;r.box(3233381,t,1.49,.033,.063,2.83,.014),r.box(5404034,t-.03,1.49,.04,.008,2.83,.007)}let a=-e*.285;r.box(ja,a,1.43,.073,.844,.922,.079);for(let t of[-1,1]){let n=t*.673;r.box(Aa,n,1.49,.049,.031,2.85,.018),i.box(t===e?Ma:Na,n,1.49,.061,.011,2.85,.012);let o=1.43+t*.412;r.box(Aa,a,o,.105,.843,.036,.041),r.tube(0xffcc93,a,o-t*.011,.126,.006,.84,Math.PI/2),i.box(Ma,a,o+t*.027,.113,.834,.006,.005),r.box(0xb7784f,a,o+t*.042,.108,.842,.007,.013)}return r.box(Aa,e*.101,1.43,.095,.037,.792,.06),r.tube(0xffcc93,e*.089,1.43,.125,.006,.789),r.box(0xb7784f,e*.129,1.43,.108,.007,.863,.013),Ft(r.mesh(n,!0).material),i.mesh(n,!0),d.mount(n,e),t.add(n),n.position.z=-1.384,n});return{cab:t,update(e,t,n,r){c.value=n,l.visible=e<1,s.position.y=-.74*Ke.smoothstep(e,.2,1),s.visible=e<1,a.visible=e>0,a.scale.y=Math.max(.001,e),e>0&&d.update(n,r);for(let n=0;n<2;n++)f[n].visible=e>0&&t<1,f[n].position.x=(n?1:-1)*(.707+1.49*(1-e+t))}}}var Oa,ka,Aa,ja,Ma,Na,Pa=e((()=>{R(),ht(),ra(),rt(),wa(),zt(),Ea(),Oa=665912,ka=5932947,Aa=0xe6a163,ja=463647,Ma=0xffc478,Na=7340010})),Fa,Ia=e((()=>{Fa=`varying vec4 screen;\r
varying vec3 p;\r
uniform sampler2D reflection,grain;\r
uniform float time;\r
float tex(vec2 q){return texture2D(grain,q/256.).r;}\r
float mark(float t,float s){\r
 float a=max(.0003,fwidth(t)*.61);\r
 return 1.-smoothstep(s-a,s+a,abs(t));\r
}\r
void main(){\r
 vec2 q=p.xz;\r
 float r=length(q);\r
 float angle=atan(q.y,q.x);\r
 float rotation=angle/6.283185307;\r
 vec2 block=vec2(rotation*128.,(r-16.)*2.);\r
 block.x+=.5*mod(floor(block.y),2.);\r
 float speck=tex(q*181.);\r
 float fleck=tex(q*6.2);\r
 float puddle=tex(q*.97)+.34*fleck;\r
 float exposed=smoothstep(17.8,19.,r);\r
 // The inner edge stays polished under cover. The outer courses catch\r
 // blown rain and the warm reflections of the recessed glass lights.\r
 float stone=tex(vec2(mod(floor(block.x),128.),floor(block.y))+.5);\r
 vec2 joints=abs(fract(block+.5)-.5)*vec2(r*.049087,.5);\r
 float cut=min(joints.x,joints.y)+.003*(fleck-.5);\r
 float seam=mark(cut,.004);\r
 float bevel=(1.-smoothstep(.004,.015,cut))*(1.-smoothstep(.005,.026,fwidth(cut)));\r
 float wet=.16+.84*smoothstep(.35,.85,puddle+.14*(.5-stone)+.09*bevel)*(.64+.36*exposed);\r
 vec3 rock=mix(vec3(.023,.057,.083),vec3(.055,.086,.107),stone);\r
 rock+=vec3(.052,.069,.08)*bevel;\r
 rock*= (.55+.8*speck)*(1.-.62*wet);\r
 vec2 rain=q*1.9;\r
 vec2 cell=floor(rain);\r
 float phase=tex(cell+.5);\r
 vec2 impact=fract(rain)-.5-.39*(fract(phase*vec2(37.,71.))-.5);\r
 float age=fract(time*.91+phase*23.4);\r
 float rings=mark(length(impact)-age*.71,.009)\r
   *max(0.,1.-age*2.44)*exposed*(.23+.67*wet);\r
 vec2 warp=vec2(tex(q*vec2(78.,178.)),tex(q*vec2(47.,91.)))-.5;\r
 warp+=(fleck-.5)*.25;\r
 vec2 uv=screen.xy/screen.w*vec2(.5,-.5)+.5;\r
 vec2 rough=(warp*(1.17-.93*wet)+1.28*impact*rings)*vec2(.022,.068);\r
 vec3 image=texture2D(reflection,uv+rough).rgb*.59;\r
 image+=texture2D(reflection,uv-rough*.8).rgb*.41;\r
 float fresnel=1.-normalize(cameraPosition-p).y;\r
 vec3 color=rock+image*(.14+wet*.63)*(.32+.73*fresnel);\r
 color*=1.-.69*seam;\r
 // Sunburst bearing scale, inlaid in the edge of the walking band.\r
 float minor=abs(fract(rotation*360.+.5)-.5);\r
 float major=abs(fract(rotation*36.+.5)-.5);\r
 float tick=mark(minor,.024)*mark(r-20.65,.09);\r
 tick+=mark(major,.009)*mark(r-20.56,.178);\r
 float inset=mark(r-20.8,.012)+mark(r-20.83,.004)+mark(r-16.32,.018);\r
 float compass=mark(fract(rotation*8.+.5)-.5,.0019)*mark(r-20.28,.105);\r
 color=mix(color,vec3(.44,.232,.097)*(.66+.39*speck),clamp(tick+inset,0.,1.));\r
 color+=vec3(.09,.71,.72)*compass;\r
 float edge=abs(21.98-r);\r
 float foot=abs(15.53-r);\r
 color+=vec3(.88,.345,.095)*(.82*exp(-4.5*edge)+.47*exp(-2.7*foot))*(.49+speck*.63+puddle*.29+wet*.19);\r
 color+=vec3(.062,.106,.147)*rings;\r
 gl_FragColor=vec4(color,1.);\r
 #include <colorspace_fragment>\r
}\r
`}));function La(){let e=12.2,t=1.59,n=Math.asin(t/e),r=new Me;r.absarc(0,0,22.12,0,2*Math.PI,!1);let i=new he;return i.absarc(0,0,e,n,2*Math.PI-n,!1),i.lineTo(15.5,-1.59),i.lineTo(15.5,t),i.closePath(),r.holes.push(i),new ye(r,80).rotateX(-Math.PI/2).rotateY(y)}function Ra(e,t,n,i){let a=new Ye(1,1);i.addEventListener(`abort`,()=>a.dispose(),{once:!0});let o=new Qe,s=new Re(0),c=new L(La(),new M({uniforms:{time:s,grain:{value:it()},reflection:{value:a.texture}},vertexShader:`
         varying vec4 screen;
         varying vec3 p;
         void main(){
           p=(modelMatrix*vec4(position,1.)).xyz;
           screen=projectionMatrix*viewMatrix*vec4(p,1.);
           gl_Position=screen;
         }`,fragmentShader:Fa}));c.name=`Rain on the brass compass`,t.add(c);let l=e.getObjectByName(`rain`),u=-1/0;function d(t,n,r){let i=t.getRenderTarget();try{return t.setRenderTarget(a),t.compileAsync(r,n,e)}finally{t.setRenderTarget(i)}}function f(t,i,d,f){if(s.value=f,i.rotation.x>=Ke.degToRad(i.fov*.5)){u=-1/0;return}if(!d&&f>=u&&f-u<.12)return;u=f;let{width:p,height:m}=t.domElement,h=Math.min(.64,(n?550:840)/Math.max(p,m));a.setSize(Math.max(1,Math.floor(p*h)),Math.max(1,Math.floor(m*h))),o.copy(i),o.position.y=2*r-i.position.y,o.rotation.x*=-1;let g=t.getRenderTarget(),_=l.visible;c.visible=l.visible=!1,t.setRenderTarget(a);try{t.render(e,o)}finally{t.setRenderTarget(g),c.visible=!0,l.visible=_}}return{prepare:d,reflect:f}}var za=e((()=>{R(),rt(),b(),Ia()}));function Ba(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.scale(.5,.5);let r=Ha.map((e,t)=>{let r=y+Va*e/32,i=t%2==1,a=i?`#ffc399`:`#70fff4`,o=t%4,s=Math.floor(t/4);n.save(),n.translate(o*512,s*1024),n.fillStyle=`#05131d`,n.fillRect(0,0,512,1024),n.textAlign=`center`,n.fillStyle=a,n.font=`600 26px Plex, monospace`,n.fillText(`S P A C E   N E E D L E`,256,79);let l=n.createRadialGradient(256,366,2,256,366,222);l.addColorStop(0,i?`#ce6440`:`#148e97`),l.addColorStop(.94,`#091c27`),n.fillStyle=l,n.beginPath(),n.arc(256,366,208,0,Va),n.fill(),n.save(),n.translate(256,366);for(let e=0;e<120;e++)n.rotate(Va/120),n.fillStyle=e%10?`#477080`:a,n.fillRect(-1.5,197,3,e%10?8:18);n.rotate(-r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-191),n.lineTo(13,-163),n.lineTo(-13,-163),n.fill(),n.restore();for(let e=0;e<22;e++){n.beginPath();let r=e/22;for(let i=0;i<333;i++){let a=(i-166)/166,o=401-145*(Math.max(0,1-Math.abs(a-.22*Math.sin(t))*(2.2-r))*(.88+.05*Math.sin(t*7+a*11)+.04*Math.sin(t+a*24)))*(1-r)+35*Math.sin(a*7+.71*t)*(1-r)**2;n.lineTo(90+i,o+4.6*e)}n.strokeStyle=a,n.lineWidth=1.8,n.globalAlpha=1-.64*r,n.stroke()}n.globalAlpha=1;let u=Math.round((-r*360/Va+360)%360),d=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`][Math.round(u/45)%8];n.fillStyle=`#fff2cf`,n.font=`bold 55px Space, sans-serif`,n.fillText(d+`   /   `+String(u).padStart(3,`0`)+`°`,256,677),n.fillStyle=a,n.fillRect(49,746,414,3),n.font=`bold 54px Space, sans-serif`,n.fillText(e<16?`←  Plaza lift`:`Plaza lift  →`,256,858,428),n.font=`600 32px Plex, monospace`,n.fillText(Math.round(Math.min(e,32-e)*Va*c/32)+` m`,256,940),n.restore();let f=new N(1.06,2.12),p=f.attributes.uv;for(let e=0;e<p.count;e++)p.setXY(e,(o+.01+p.getX(e)*.98)/4,1-(s+.01+(1-p.getY(e))*.98)/2);let m=Zi(15.32,1.99,r);return f.rotateY(r+Math.PI/2).translate(m.x,m.y,m.z)}),i=new ze(t);i.colorSpace=Oe,i.anisotropy=4;let a=new L(Kt(r),new Ze({map:i}));a.name=`View bearings and the shortest walk to the plaza lift`,e.add(a)}var Va,Ha,Ua=e((()=>{R(),Wt(),b(),ra(),Va=Math.PI*2,Ha=[2,6,10,14,18,22,26,30]}));function Wa(e){let t=new P;t.name=`Skywalk · 520 ft`,t.position.y=r,e.add(t);let n=new B,i=new B,a=new ct;Qi(n,qa,22.205,-.04,.16,.11),Qi(i,Ya,22.04,.039,.085,.036),Qi(n,Ka,22.08,.085,.17,.048);for(let e=0;e<52;e++){let t=y+Qa*(e+.5)/52,r=Zi(22.02,.095,t),o=Zi(22.75,2.18,t);Xi(n,Ja,r,o,.015),X(n,qa,22.02,.215,t,.11,.29,.14),X(i,Ya,21.93,.2,t,.054,.156,.024),X(n,Ka,22.25,.685,t,.096,.15,.146),X(i,Ya,22.166,.716,t,.04,.051,.02),X(n,qa,22.73,2.148,t,.06,.058,.067),X(n,Ja,22.714,2.157,t,.025,.024,.076),e%2==0&&a.add(r.x,.15,r.z,Za,.78)}Qi(n,Ka,22.28,.716,.108,.052),Qi(n,Ga,22.26,.684,.075,.019),Qi(i,Za,22.211,.678,.022,.011),Qi(i,0xd7ae7c,22.176,.734,.008,.007),Qi(n,4619917,22.75,2.177,.018,.007);let o=new L(new F(22.75,22.02,2.085,52,1,!0,y+Math.PI/2+Math.PI/52),new Be({color:6473706,transparent:!0,opacity:.062,side:2,depthWrite:!1,specular:0xd8fafc,shininess:44}));o.position.y=1.1375,t.add(o);let s=new B;X(s,qa,15.4,-.014,y,3.24,.04,.43);for(let e of[15.34,15.41,15.48])X(s,Ka,e,.008,y,3.14,.005,.016);let c=s.mesh(t),l=new P;t.add(l);let u=$i(`SKY LIFT`,`S P A C E    N E E D L E`,3.56,.86);u.position.copy(Zi(15.65,3.26,y)),u.rotation.y=y+Math.PI/2,t.add(u);let d=new B,f=new B,p=$i(`↓  Plaza`,`G R O U N D   L E V E L`,1.66,.424);p.position.copy(Zi(15.295,1.64,y)),p.rotation.y=y+Math.PI/2,l.add(p);for(let e of[-1,1]){X(d,qa,15.04,1.44,y+e*.051,1.6,2.88,.2);for(let t=0;t<12;t++)X(d,2311e3,15.166,1.47,y+e*(.007+t*.0077),.043,2.79,.046);X(f,Xa,15.209,1.41,y+e*.004,.013,2.74,.025),X(f,Ya,15.264,1.64+e*.222,y,1.72,.009,.018),X(d,Ga,15.23,.13,y+e*.049,1.52,.26,.1),X(f,Za,15.29,.132,y+e*.049,1.39,.024,.016),X(n,Ka,15.22,1.6,y+e*.112,.18,3.2,.63),X(i,Xa,15.58,1.54,y+e*.112,.073,3.08,.06)}X(d,Ka,15.2,1.64,y,1.79,.516,.118),d.mesh(l),f.mesh(l,!0),Ba(t);for(let e=0;e<32;e++){let t=y+(e+.5)*Qa/32;if(X(n,Ka,15.15,1.875,t,.17,3.75,.35),X(i,Za,15.345,2.05,t,.035,2.42,.03),e===0)continue;let r=t-Math.PI/32,o=Ha.includes(e);X(n,Ga,13.93,1.86,r,2.85,3.74,.14),X(n,qa,14.48,2,t,.2,2.91,1.32),X(i,e%3==1?1524565:6172702,14.02,1.87,r,2.64,2.94,.021),X(n,Ka,14.47,.706,r,2.89,.11,1.64);for(let t=0;t<10;t++){let a=r+(t-4.5)*.0176;X(n,5583909,14.11,1.96,a,.041,2.8,.097),t%2==0&&X(i,e%3==1?5088163:0xb86533,14.175,1.94,a,.012,2.8,.01)}o&&(X(n,Ka,15.21,1.99,r,1.16,2.23,.12),X(n,Ga,15.262,1.99,r,1.1,2.18,.093),X(n,qa,15.11,2,r,.24,2.9,.21));for(let t of[-1,1]){let o=r+t*.068,s=.68+.17*Math.cos(r*3+t),c=Zi(14.55,3.35,o);n.tube(Ka,c.x,3.35-s*.5,c.z,.028,s);let l=3.26-s;i.tube(e%3==1?7794145:0xffb264,c.x,l,c.z,.139,.396);for(let e of[-1,1])n.tube(Ka,c.x,l+e*.22,c.z,.154,.049);a.add(c.x,l,c.z,e%3==1?5688519:0xff9051,.59),X(n,qa,15.17,2.01,o,.043,2.65,.065)}X(n,qa,15.24,.718,r,3.015,.099,.371),X(i,Za,15.208,3.21,r,2.84,.022,.076),X(i,Ya,15.448,.681,r,2.93,.014,.016),X(n,Ga,15.23,.34,r,3.02,.68,.49),X(i,Ya,15.49,.185,r,2.46,.044,.04),X(n,Ka,15.23,3.53,r,3.02,.4,.49)}let m=new L(new F(15.09,15.09,2.63,62,1,!0,y+Math.PI/2+Math.PI/32,Qa-Qa/32),new Be({color:3037301,specular:5470852,shininess:28,opacity:.265,transparent:!0,depthWrite:!1}));m.position.y=2.009,t.add(m),Qi(n,qa,17.6,3.99,6,.39),Qi(i,Ya,17.615,3.93,.03,.043),Qi(i,Za,17.34,3.78,.14,.036),Qi(i,Xa,15.68,3.75,.045,.06);for(let e=0;e<144;e++){let t=e*Qa/144;X(n,Ka,16.45,3.731,t,.065,.098,1.89),e%6==0&&X(i,Ya,16.45,3.65,t,.046,.069,1.82)}return n.mesh(t),i.mesh(t,!0),a.attach(t),{deck:t,closed:l,threshold:c}}var Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a=e((()=>{R(),Ua(),ht(),mt(),b(),ra(),Ga=530984,Ka=0xb47b53,qa=4284532,Ja=0xafd0d0,Ya=0xffddaa,Xa=6026741,Za=0xff9d48,Qa=Math.PI*2}));e((()=>{}));function eo(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r),a=(n*e.x+r*e.z)/i,o=e.x**2+e.z**2-a**2;if(a<0&&o<15.6**2)return!1;let s=Math.sqrt(484-o)-a;return 1.62+(t.y-e.y)*s/i>.12}function to({train:e,boat:t,downtown:n},r,i){let a=document.querySelector(`#landmarks`),o=document.querySelector(`#sky-pins`),s=!1;function c(){!document.body.classList.contains(`on-deck`)||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`)||(s=!s,a.setAttribute(`aria-pressed`,String(s)),o.hidden=!s,r())}se(a,c,i),window.addEventListener(`keydown`,e=>{e.code!==`KeyL`||e.ctrlKey||e.altKey||e.metaKey||e.repeat||c()},{signal:i}),i.addEventListener(`abort`,()=>{a.setAttribute(`aria-pressed`,`false`),o.replaceChildren()},{once:!0});function l(e,t){let n=document.createElement(`span`);return n.textContent=e,n.hidden=!0,o.append(n),{label:n,anchor:t,halfWidth:Math.ceil(10+e.length*3.6)}}o.hidden=!0;let u=[l(`Great Wheel`,new I(-765,39,245)),l(`Downtown`,n),l(`Monorail`,e),l(`Mount Rainier`,new I(-1790,385,540)),l(`Elliott Bay ferry`,t),l(`MoPOP`,new I(80,25,63)),l(`Aurora Fountain`,new I(48,2,-30)),l(`Glasshouse`,new I(6,10,-68))],d=new I,f=[];return e=>{if(!s)return;f.length=0;let t=innerWidth,n=innerHeight,r=n<530?20:36;for(let{label:i,anchor:a,halfWidth:o}of u){let s=d.copy(a).project(e),c=Math.round((s.x+1)*.5*t),l=Math.round((1-s.y)*.5*n),u=s.z<1&&s.z>0&&c>o&&c<t-o&&l>r+94&&l<n-56&&(c>236||l>r+153)&&eo(e.position,a)&&!f.some(e=>Math.abs(e.x-c)<o+e.w&&Math.abs(e.y-l)<r+30);if(i.hidden===u&&(i.hidden=!u),!u)continue;f.push({x:c,y:l,w:o});let p=`translate3d(`+c+`px,`+l+`px,0) translate(-50%,-100%)`;i.style.transform!==p&&(i.style.transform=p)}}}var no=e((()=>{R(),j()}));function ro(e,t,n,r){let i=e=>n+e*r;function a(t,n,a,o,s,c,l){e.box(t,i((n+o)/2),(a+s)/2*r,c,l,Math.hypot(o-n,s-a)*r,l,Math.atan2(n-o,s-a))}for(let t of[-1,1]){let n=t*9,r=t>0?uo:lo;for(let t of[-1,1])e.box(lo,i(t*19),2,n,9,4,4),a(r,t*19,2,t*12,39,n,3.6);a(r,-18,17,18,17,n,2.4),a(r,-14,39,9,74,n,2.7),a(r,12,39,9,74,n,2.7),a(lo,-31,39,9,74,n,1.7),a(r,9,74,63,39,n,1.55),a(lo,9,74,37,39,n,1.35),a(r,-33,39,68,39,n,3.8);for(let e of[43,54])a(lo,e,39,e,18,n*.5,1.4)}e.box(lo,i(9),74*r,0,5,4,22),e.box(5847107,i(-24),43*r,0,15,9,18),e.box(0xb5714b,i(-24),44*r,9,12,2,1.5),e.box(uo,i(48.5),39*r,0,14,5,20),e.box(0xca7742,i(48.5),18*r,0,14,3,11);for(let n of[-15,4,23,42,61])e.box(0xff8642,i(n),39*r,11.5,12*r,1.5,1.5),t.add(i(n),39*r,13,0xb33420,4.8,1.7);t.add(i(9),74*r+2,12,ao,13),t.add(i(68),39*r,12,ao,8),t.add(i(-31),40*r,12,oo,7),t.add(i(48.5),36*r,11,oo,8)}function io(e){let t=new P;t.position.set(-1340,-13,0),t.rotation.y=Math.PI/2,e.add(t);let n=new B,r=new ct;n.box(co,358,-3,-156,432,6,272),n.box(2111305,350,-3,-348,296,6,112);for(let[e,t]of[[260,.93],[390,1.06],[490,.79]]){n.box(2241608,e-5,-3,0,75,6,40),ro(n,r,e,t),r.add(e,5,21,oo,11,1.5);for(let t of[-1,1])n.box(3426394,e+t*21,4,17,1.7,8,1.7),r.add(e+t*21,8,18,oo,7)}let i=[2642021,7683639,5857643,3421766];for(let e=0;e<24;e++){let t=162+17*e;for(let r=0;r<3;r++){let a=(1+(e*7+r*3)%4)*3;n.box(i[(e+r*3)%4],t,a/2,-38-14*r,15,a,11)}e%4==1&&(n.box(2309200,t,7,-138,60,14,77),n.box(9729113,t,9,-99,47,2.6,2),r.add(t,10,-96,oo,9,1.7)),e%3&&r.add(t,3,-18,e%5?oo:so,6.5)}for(let[e,t,i]of[[235,20,90],[447,-20,70]]){n.box(co,e,-.8,(i+t)/2,10,1.6,i-t);for(let a=i;a>t;a-=16)n.box(3492187,e,-1.7,a,4,8,4),r.add(e,3,a,a===i?so:oo,a===i?9:5)}let a=n.mesh(t,!0);a.name=`Elliott Bay · container terminal`,r.attach(t)}var ao,oo,so,co,lo,uo,fo=e((()=>{R(),mt(),ht(),ao=0xff3026,oo=0xffaa49,so=8709375,co=1453633,lo=7617862,uo=0xfd6543})),po,mo=e((()=>{po=`varying vec3 p;\r
varying vec3 face;\r
\r
float fleck(vec2 point){\r
  vec3 cell=fract(point.xyx*vec3(.1031,.103,.0973));\r
  cell+=dot(cell,cell.yzx+33.33);\r
  return fract((cell.x+cell.y)*cell.z);\r
}\r
\r
float drift(vec2 point){\r
  vec2 i=floor(point),f=fract(point);\r
  f=f*f*(3.-2.*f);\r
  return mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),\r
             mix(fleck(i+vec2(0.,1.)),fleck(i+vec2(1.)),f.x),f.y);\r
}\r
\r
void main(){\r
  // Stretch fine wind streaks down each face of the mountain.\r
  vec3 n=normalize(face);\r
  vec2 uv=vec2(atan(p.x,p.z+.0001)*31.,length(p.xz)*.028);\r
  float ice=drift(uv)+.45*drift(uv*2.2+4.)+.22*drift(uv*4.9);\r
  float cover=smoothstep(200.,380.,p.y);\r
  float slope=n.y+.44*cover+.62*(ice-.84);\r
  float snow=smoothstep(.6,.82,slope);\r
  float light=dot(n,normalize(vec3(1.,.52,-.20)));\r
  float glow=smoothstep(-.34,1.,light+.31*(ice-.84));\r
  vec3 rock=mix(vec3(.061,.16,.26),vec3(.2,.38,.55),glow);\r
  vec3 frost=mix(vec3(.19,.38,.59),vec3(.74,.90,1.),glow);\r
  vec3 rgb=mix(rock,frost,snow);\r
  rgb+=vec3(.195,.14,.09)*smoothstep(355.,384.,p.y)*(.37+.63*glow);\r
\r
  // Low banks of vapor pick up the horizon color. Vary their height\r
  // along the ridges so there is no straight edge below the snow line.\r
  vec2 bank=vec2(p.x*.009+p.z*.001,p.y*.071);\r
  float mist=drift(bank)+.4*drift(2.3*bank);\r
  float level=p.y-38.*(mist-.7);\r
  vec3 haze=vec3(.094,.259,.353);\r
  rgb=mix(haze,rgb,smoothstep(194.,372.,level));\r
  rgb+=vec3(.09,.16,.21)*smoothstep(.64,1.32,mist)*(1.-smoothstep(218.,275.,p.y));\r
  gl_FragColor=vec4(rgb,smoothstep(139.,190.,level));\r
}\r
`}));function ho(){let e=[0,385,0],t=[],{lerp:n,smoothstep:r}=Ke,{sin:i,cos:a}=Math,o=2099,s=1;for(let c=1;c<=112;c++){let l=426*c/112;for(;_o[s][0]<l;)s++;let u=_o[s-1],d=_o[s],f=(l-u[0])/(d[0]-u[0]),p=n(u[1],d[1],f),m=n(u[2],d[2],f),h=r(l,16,93)*(1-r(l,235,426)),g=e.length/3;for(let s=0;s<208;s++){let u=s*2*Math.PI/208,d=i(u),f=a(u),_=n(p,m,r(d,-.9,.9)),v=u+.15*i(3*u-l*.014)+.032*i(5*u+l*.042),y=1-Math.abs(i(10*v+.9*i(3*v)))**.7,b=12*a(6*v+1)+6*i(13*v-.02*l)+4*i(24*v+.035*l);o=Math.imul(o,1664525)+0x3c6ef35f>>>0;let x=2.7*(o/4294967296-.5),S=2.3*i(45*v+l*.17)+1.5*i(59*v-l*.3)+x,C=_+h*(.68*b+16*y-9+S);e.push(d*l,C,f*l);let w=g+s,T=g+(s+1)%208;c===1?t.push(0,w,T):t.push(w-208,w,T,T,T-208,w-208)}}let c=new Xe;return c.setAttribute(`position`,new we(e,3)),c.setIndex(t),c.computeVertexNormals(),c}function go(e){let t=new L(ho(),new M({transparent:!0,vertexShader:`
        varying vec3 p;
        varying vec3 face;
        void main(){
          p=position;
          face=normal;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:po}));t.name=`Mount Rainier`,t.position.set(-1790,0,540),t.rotation.y=Math.atan2(1790,-540),e.add(t)}var _o,vo=e((()=>{R(),mo(),_o=[[0,385,385],[14,379,383],[28,381,374],[44,371,370],[61,356,358],[75,343,351],[86,341,352],[104,328,345],[124,308,331],[139,305,310],[165,279,293],[191,267,273],[213,248,271],[228,250,263],[253,239,238],[287,217,231],[320,206,203],[352,185,201],[398,153,167],[426,70,70]]})),yo,bo=e((()=>{yo=`uniform float time;\r
varying vec3 world;\r
varying vec3 side;\r
varying vec2 size;\r
varying vec2 meters;\r
flat varying vec3 ink;\r
void main(){\r
 float style=ink.x;\r
 float seed=ink.z;\r
 float tone=ink.y;\r
 float distanceToEye=length(world-cameraPosition);\r
 float front=.5+.5*dot(side,vec3(-.22,.77,.53));\r
 vec3 neon=mix(vec3(.035,.64,.98),vec3(.11,1.,.84),step(.18,tone));\r
 if(tone>.41)neon=vec3(1.,.49,.14);\r
 if(tone>.66)neon=vec3(.97,.088,.16);\r
 if(tone>.76)neon=vec3(.42,.32,1.);\r
 if(tone>.87)neon=vec3(.77,.81,.92);\r
 vec3 color=mix(vec3(.001,.003,.009),vec3(.011,.033,.055),front);\r
 vec2 wall=meters;\r
 vec2 localUv=meters/max(size,vec2(.001));\r
 vec2 pixel = max(fwidth(wall),vec2(.002));\r
 #ifdef ROUND\r
   bool curved = true;\r
 #else\r
   bool curved = false;\r
 #endif\r
 if(style>.95){\r
    color=neon*(.79+.24*seed+.16*sin(time*.93+seed*140.));\r
 } else if(side.y>.75 && min(size.x,size.y)>2.) {\r
    color = roofFinish(wall,size,pixel,seed,neon,curved);\r
    if (seed>.89 && min(size.x,size.y)>17.) {\r
      color += neon*.18*stripCoverage(length(wall-.5*size)-4.1,.18,max(pixel.x,pixel.y));\r
    }\r
 } else if(side.y<-.5) {\r
    color*=.38;\r
 } else if(style<.5) {\r
    color = facade(world,side,normalize(world-cameraPosition),wall,size,pixel,seed,curved,neon,color);\r
    if(style>=.05) {\r
      // Keep the spines of the hand-placed landmarks over the same\r
      // windows seen from the aircraft. Subdue them below the cornice.\r
      float edge=min(wall.x,size.x-wall.x);\r
      float upper=size.y-wall.y;\r
      float cap=smoothstep(.61,.995,localUv.y);\r
      float crown=smoothstep(.29,.43,abs(localUv.x-.5))*cap;\r
      float rib=stripCoverage(edge-.48,.091,pixel.x);\r
      float belt=stripCoverage(fract(upper/29.5)-.5,.009,pixel.y/29.5);\r
      color+=neon*(.12*exp(-.79*edge)+.081*exp(-.76*upper));\r
      color+=neon*(.28*crown+.21*cap*rib+.29*belt);\r
    }\r
 } else color=plantRoom(wall,size,pixel,seed,color*.58);\r
 float fog=1.-exp(-distanceToEye*.00094);\r
 float base=exp(-max(0.,world.y)*.020);\r
 vec3 air=mix(vec3(.002,.014,.026),vec3(.006,.052,.086),base);\r
 color=mix(color,air,.50*fog+.11*base);\r
 color=mix(color,vec3(.007,.024,.041),smoothstep(1090.,1950.,distanceToEye)*.74);\r
 gl_FragColor=vec4(max(vec3(0.),color),1.);\r
 #include <colorspace_fragment>\r
}\r
`}));function xo(){let e=new So,t=21201,n=()=>((t=Math.imul(t,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let t=-35;t<37;t++)for(let r=-35;r<38;r++){let i=t*45+22.5,a=r*45-2.5,o=Math.hypot(i,a),s=i*.78+a+346;if(s<44||o>1640||Math.abs(i)<118&&Math.abs(a)<110||i<=105&&i>-462&&Math.abs(a-65)<32||o<350&&Math.abs(i)>120&&Math.abs(a)>120&&n()<.24)continue;let c=Math.max(0,1-Math.hypot(i+637,a-591)/653),l=Math.max(0,1-Math.hypot(i-10,a-550)/389),u=5+n()**1.6*(28+c*181+l*137+54*Math.max(0,1-o/800));s<84&&(u=Math.min(18,u)),i<0&&Math.abs(a+.32*i)<30&&(u=Math.min(u,Math.max(9,125-.16*o))),o>1150&&(u*=.43);let d=15+n()*17,f=14+n()*17,p=n(),m=n(),h=o<650&&m>.97;e.add(i,u/2,a,d,u,f,0,p,m,h),o<998&&(e.add(i,u+.8,a,d+.29,1.67,f+.25,.7,p,m,h),e.add(i+2,u+3,a,d*.38,3.2,f*.51,.7,p,m,h),(u>66||n()<.15)&&e.add(i,u+1.58,a,d+.42,.48,f+.41,1,p,m,h),u>92&&(e.add(i,u+8,a,.93,12,.93,.6,p,m),e.light(i,u+14,a,0xff1824,16)));for(let t=0;t<4;t++)e.light(i-20,4,a-21+t*11,t%3?0xff9950:0xffe5bd,4+n()*5),e.light(i+16-t*11,5,a-21,t%2?9956351:0xff6437,4+n()*5);if(!(u<80))for(let t=0;t<5;t++)e.light(i+d*(n()-.5),u+2,a-f/2,0xa3e5ff,6.5)}return e}var So,Co=e((()=>{R(),bo(),ut(),Jt(),So=class{windows=[];drums=[];points=[];colors=[];radii=[];tint=new Pe;add(e,t,n,r,i,a,o,s,c,l=!1){(l?this.drums:this.windows).push(e,t,n,r,i,a,o,s,c)}light(e,t,n,r,i){this.points.push(e,t,n),this.radii.push(i);let a=this.tint.setHex(r);this.colors.push(a.r,a.g,a.b)}finish(e,t){let n=new Le,r=new Pe,i=(i,a)=>{if(!i.length)return;let o=a?new F(.5,.5,1,24):new Ie,s=new M({uniforms:{time:t,...nt()},defines:a?{SUMMIT:1,ROUND:1}:{SUMMIT:1},vertexShader:Xt,fragmentShader:at+`
`+yo}),c=new je(o,s,i.length/9);for(let e=0;e<i.length;e+=9){let t=i;c.setMatrixAt(e/9,n.makeScale(t[e+3],t[e+4],t[e+5]).setPosition(t[e],t[e+1],t[e+2])),c.setColorAt(e/9,r.setRGB(t[e+6],t[e+7],t[e+8]))}c.name=a?`Skyline · drums`:`Skyline · stepped towers`,e.add(c)};if(i(this.windows,!1),i(this.drums,!0),!this.points.length)return;let a=new Xe;a.setAttribute(`position`,new we(this.points,3)),a.setAttribute(`tint`,new we(this.colors,3)),a.setAttribute(`radius`,new we(this.radii,1));let o=new Ee(a,new M({uniforms:{time:t},depthWrite:!1,transparent:!0,blending:2,vertexShader:`
        attribute float radius;
        attribute vec3 tint;
        varying vec3 color;
        uniform float time;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          float dist=length(p.xyz);
          color=tint*(1.-.76*smoothstep(440.,2100.,dist));
          if(tint.r>.82&&tint.g<.075)color*=.37+.63*pow(.5+.5*sin(time*4.1+position.z),4.);
          gl_Position=projectionMatrix*p;
          gl_PointSize=clamp(radius*730./max(1.,-p.z),1.5,54.);
        }`,fragmentShader:`
        varying vec3 color;
        void main(){
          vec2 p=gl_PointCoord-.5;
          float r=dot(p,p);
          gl_FragColor=vec4(color,exp(-160.*r)*1.72+.32*exp(-19.*r));
        }`}));o.name=`Skyline · copper streets and aviation lights`,e.add(o)}}})),wo,To=e((()=>{wo=`/world/assets/summit-districts-DuM9E8xr.json`}));function Eo(e,t){for(let[n,r,i,a,o,s]of t){let t=.5+.42*Math.cos(n*3),c=s===2;function l(i,a,s,l,u=0){e.add(n+u,i,r,a,s,a,l,o,t,c)}let u=i*(s===1?.61:.74);l(u/2,a,u,.1),l((i+u)/2,a*.84,i-u,0);for(let e of[u,i-.38,i-4]){let t=e===u?a:a*.84;l(e,t*1.053,2.9,.7),l(e+.6,t*1.08,.83,1)}l(i+5,a*.59,9.9,.6),l(i+10,a*.59,.63,1);let d=i>265?22:8;for(let s of[-1,1]){let f=s*.24*a;if(l(i+9+d*.46,.74,d,.7,f),l(i+7+d,.67,3,1,f),e.light(n+f,i+9+d,r,0xff1918,i>265?35:21),!c)for(let c of[-1,1]){let l=n+s*a*.42,d=r+c*a*.42;e.add(l,(i+u)/2,d,.98,i-u,.98,1,o,t),e.light(l,i,d,o<.43?6016511:0xff5856,12)}}for(let t=27;t<i-12;t+=29){let i=t<u?a:a*.84;l(t,i*1.055,3.71,.6),l(t-1,i*1.07,.43,1);for(let a=0;a<6;a++){let s=Math.PI*2*a/6;e.light(n+.54*i*Math.cos(s),t,r+.54*i*Math.sin(s),o<.43?9295871:0xffb768,8)}}if(s===1)for(let s of[-1,1]){let c=n+s*a*.63;e.add(c,i*.33,r,a*.35,i*.66,a*.63,.1,o,t),e.add(c,i*.66,r,a*.4,1.37,a*.66,1,o,t)}}}function Do(e){if(!Array.isArray(e)||e.length!==6||!e.every(Number.isFinite))return!1;let[t,n,r,i,a,o]=e;return Math.max(Math.abs(t),Math.abs(n))<2100&&r>0&&r<500&&i>0&&i<120&&a>=0&&a<=1&&[0,1,2].includes(o)}function Oo(e,t,n){let r=[-517,542,314,31,.71,0],i=xo();Eo(i,[r]),i.finish(e,t);let a,o=!1;return{downtown:new I(r[0],r[2],r[1]),start(){if(o||a)return;let r=a=new AbortController;fetch(wo,{signal:r.signal}).then(async i=>{if(!i.ok)return;let a=await i.json();if(r.signal.aborted||!Array.isArray(a)||!a.length||a.length>256||!a.every(Do))return;let s=new So;Eo(s,a),s.finish(e,t),o=!0,n()}).catch(()=>{}).finally(()=>{a===r&&(a=void 0)})},cancel(){a?.abort(),a=void 0}}}var ko=e((()=>{R(),Co(),To()})),Ao,jo=e((()=>{Ao=`uniform sampler2D grain;\r
uniform float time;\r
varying vec3 ray;\r
float field(vec2 p){\r
  float v=0.,a=.50;\r
  for(int i=0;i<6;i++) {\r
    vec2 u=fract(p);\r
    v+=a*texture2D(grain,(floor(p)+u*u*(3.-2.*u)+.5)/256.).r;\r
    p=mat2(1.79,-1.09,1.09,1.79)*p+vec2(11.3,18.4);\r
    a*=.51;\r
  }\r
  return v;\r
}\r
void main(){\r
  vec3 d=normalize(ray);\r
  vec2 bearing=normalize(d.xz);\r
  float low=exp(-abs(d.y)*4.3);\r
  vec3 horizon=vec3(.009,.063,.106);\r
  vec2 q= d.xz/(.095+max(d.y,0.)) + cameraPosition.xz*.0011;\r
  float n=field(q*vec2(4.2,5.8)+vec2(.022,-.008)*time);\r
  float wisps=field(q*vec2(8.2,10.)-vec2(.019,-.011)*time);\r
  vec3 moon=normalize(vec3(-1.,.24,.11));\r
  float dist=length(d-moon);\r
  float light=exp(-dist*4.8);\r
  float silver=smoothstep(.3,.67,n+wisps*.28);\r
  vec3 color=mix(vec3(.001,.004,.016),vec3(.006,.039,.078),low);\r
  color += vec3(.009,.082,.132)*silver*(.36+.41*n+.8*light);\r
  color+=vec3(.138,.029,.066)*pow(max(0.,dot(d,normalize(vec3(-1.,.32,1.33)))),10.)*wisps;\r
  color*=1.-.88*smoothstep(.445,.823,n);\r
  color+=vec3(.062,.183,.26)*light*(.3+silver*.75)*(1.-smoothstep(.38,.64,wisps));\r
  color+=vec3(.37,.47,.54)*exp(-dist*22.);\r
  float crater=field((d.yz-moon.yz)*215.);\r
  float disc=1.-smoothstep(.0155,.0178,dist);\r
  color+=vec3(.89,.93,1.)*disc*(.28+.84*crater)*(1.-.2*wisps);\r
  color+=vec3(.19,.32,.38)*exp(-177.*abs(dist-.0165))*disc;\r
  // Two deep layers of islands catch light from the shore.\r
  float ridge=field(bearing*vec2(8.2,13.));\r
  float fog=pow(low,4.);\r
  color=mix(color,horizon*vec3(.91,1.01,1.)+vec3(.078,.016,.029)*n,fog);\r
  float a=1.-smoothstep(-.0006,.002,d.y-(ridge-.29)*.091);\r
  color=mix(color,horizon*.66,a);\r
  float shore=field(5.83*bearing+42.);\r
  float b=1.-smoothstep(-.0005,.001,d.y-(shore-.54)*.086+.022);\r
  vec2 coord=vec2(atan(d.z,d.x)*635.,d.y*460.);\r
  float pin=texture2D(grain,(floor(coord)+.5)/256.).r;\r
  float towns=smoothstep(.73,.95,pin)*exp(-34.*abs(d.y+.032));\r
  vec3 land=vec3(.004,.019,.029)+towns*vec3(.53,.22,.092)*(1.-smoothstep(.23,.5,length(fract(coord)-.5)));\r
  color=mix(color,land,b);\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
`})),Mo,No=e((()=>{Mo=`uniform sampler2D grain;\r
uniform float time;\r
varying vec3 p;\r
\r
float noise(vec2 v){return texture2D(grain,v/256.).r;}\r
float pool(vec2 dst,vec2 axis,float width,float spread){\r
  vec2 l=dst-cameraPosition.xz;\r
  float ds=dot(l,axis);\r
  float lateral=abs(dot(l,vec2(-axis.y,axis.x)));\r
  return exp(-lateral/width)*exp(-abs(length(p.xz-cameraPosition.xz)-.87*ds)/spread)*smoothstep(0.,80.,ds);\r
}\r
void main(){\r
  vec3 ray=p-cameraPosition;\r
  float len=length(ray);\r
  vec2 dir=normalize(ray.xz);\r
  vec2 q=vec2(p.z,p.x);\r
  // From the Needle, meter-scale chop disappears into a single mip.\r
  // Let longer swells bend the light paths, then cut them up with chop.\r
  float a=noise(q*vec2(.16,.61)+time*vec2(.086,-.24));\r
  float b=noise(q*vec2(.041,.18)-time*vec2(.042,.099));\r
  float c=noise(q*vec2(.49,1.17)+time*.37);\r
  float waves=(a*.59+b*.41);\r
  float light=smoothstep(.33,.75,waves);\r
  vec3 color=mix(vec3(.0006,.005,.012),vec3(.005,.038,.062),waves*waves);\r
  vec2 ripple=normalize(dir+vec2(waves-.5,.68*a+.32*c-.5)*.16);\r
  float wheel=pool(vec2(-765.,245.),ripple,16.,173.);\r
  float ferry=pool(vec2(-790.,-220.-275.*sin(time*.014)),ripple,22.,116.);\r
  float silver=pow(max(0.,dot(ripple,normalize(vec2(-1.,.11)))),110.);\r
  vec3 glints=vec3(.016,.24,1.)*wheel+vec3(1.,.35,.036)*ferry+vec3(.052,.2,.23)*silver;\r
  glints+=(vec3(.65,.89,1.)*wheel*wheel+vec3(1.,.8,.46)*ferry*ferry)*light;\r
  glints+=vec3(.068,.31,.47)*pool(vec2(-928.,37.),ripple,32.,190.);\r
  glints+=vec3(.8,.22,.12)*pool(vec2(-1140.,-68.),ripple,23.,130.);\r
  glints+=vec3(.93,.32,.075)*(pool(vec2(-1319.,-260.),ripple,16.,106.)+pool(vec2(-1319.,-390.),ripple,18.,159.)+pool(vec2(-1319.,-490.),ripple,23.,112.));\r
  glints+=vec3(.05,.61,.85)*(pool(vec2(-1250.,-235.),ripple,15.,169.)+pool(vec2(-1270.,-447.),ripple,14.,128.));\r
  color+=glints*(.028+.23*light+1.32*smoothstep(.46,.76,a*.4+b*.33+c*.27));\r
  float streak=texture2D(grain,vec2(atan(ripple.x,ripple.y)*1.3,.39+.019*c)).r;\r
  vec3 glimmer=mix(vec3(.036,.31,.43),vec3(1.,.46,.22),step(.58,streak));\r
  color+=glimmer*pow(streak,5.)*(.06+.53*light)*smoothstep(640.,1590.,len);\r
  color+=vec3(.08,.13,.18)*pow(max(0.,waves),8.);\r
  color=mix(color,vec3(.004,.019,.029),smoothstep(1580.,2170.,len));\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
`})),Po,Fo=e((()=>{Po=`varying vec3 p;\r
uniform sampler2D grain;\r
uniform float time;\r
float line(float d,float w){return 1.-smoothstep(w,w+max(.05,fwidth(d)),abs(d));}\r
float pulse(float f){return smoothstep(.77,1.,sin(f))+.5*smoothstep(.69,.98,sin(f*.4+1.2));}\r
\r
void main(){\r
  float coast=dot(p.xz,vec2(.78,1.))+346.;\r
  if(coast<0.)discard;\r
  float dist=length(cameraPosition-p);\r
  vec2 block = (p.xz+vec2(0.,25.))/45.;\r
  vec2 tile=45.*(fract(block-.5)-.5);\r
  float edge=min(abs(tile.x),abs(tile.y));\r
  vec2 uv=abs(tile);\r
  float grainy=texture2D(grain,p.xz*.009).r;\r
  vec3 color=vec3(.005,.013,.024)*(.6+grainy);\r
  color+=vec3(.027,.04,.047)*line(edge-5.,.4);\r
  color+=vec3(.7,.38,.1)*line(edge-4.,.18)*smoothstep(.61,.7,fract((p.x+p.z)*.18));\r
  float lane=tile.x*tile.x<tile.y*tile.y?tile.x:tile.y;\r
  float t=(tile.x*tile.x<tile.y*tile.y?p.z:p.x);\r
  float taxi=pulse((t+time*sign(lane)*9.)*.34+floor(tile.x+tile.y));\r
  vec3 glare=lane>0.?vec3(.63,.83,.93):vec3(1.,.076,.009);\r
  color+=glare*line(edge-1.9,.62)*taxi*.6;\r
  color+=vec3(.107,.064,.029)*exp(-.23*edge);\r
  float pier=line(coast-16.,1.2);\r
  color+=vec3(.95,.35,.08)*(pier*.36+line(coast-1.,.5)+line(coast-5.,.2));\r
  color+=vec3(.1,.6,.76)*line(coast-20.,.42);\r
  color=mix(color,vec3(.004,.029,.051),smoothstep(150.,1230.,dist));\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
`}));function Io(e,t){let n=.78*e+t+346;return Math.max(-15,Math.min(-.05,(n-46)*.45))}function Lo(e,t){let n=new I,r=new I,i=_t(e,n),a=St(e,r),o=new Re(0),s=vt(e);go(e),io(e);let c={time:o,grain:{value:it()}};Ot(e,c);let l=new L(new xe(1,28,18),new M({uniforms:c,side:1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:Ao}));l.name=`High over Elliott Bay`,l.frustumCulled=!1,l.renderOrder=20,e.add(l);function u(t,n,r){let i=new L(n,new M({uniforms:c,vertexShader:`
       varying vec3 p;
       void main(){
         p=position;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:r}));i.name=t,e.add(i)}u(`Sound and moon path`,new N(4620,4620).rotateX(-Math.PI/2).translate(0,-18,0),Mo);let d=new N(4600,4600,1,4).rotateX(-Math.PI/2),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getX(e),n=[-6,13,46,1900,4300][Math.floor(e/2)]-.78*t-346;f.setXYZ(e,t,Io(t,n),n)}return u(`Waterfront and avenues`,d,Po),{train:n,boat:r,...Oo(e,o,t),update(e){o.value=e,i(e),a(e),s(e)}}}var Ro=e((()=>{R(),Ct(),fo(),vo(),ko(),Dt(),Tt(),rt(),jo(),No(),Fo()}));function zo(e,t,n,r){let a=e.getObjectByName(`Storm ceiling`),o=new P;o.visible=!1;let{cab:s,update:c}=Da(o),{deck:u,closed:d,threshold:f}=Wa(o),p=la(u),m=Ra(e,u,t,n),h=0,g=Lo(o,r),_=to(g,r,n);return e.add(o),n.addEventListener(`abort`,g.cancel,{once:!0}),{guests:fa,prepare:g.start,async warm(t,r){try{await t.compileAsync(o,r,e),n.aborted||await m.prepare(t,r,o)}catch{}},hide(){g.cancel(),o.visible=!1,a.visible=!0},update(e,t,n,r){h=t,o.visible=!0,a.visible=!1;let m=i(e);s.visible=e<20.18,d.visible=!s.visible,f.visible=m.doors>0,u.visible=m.y>=134;let _=l(m.y);s.position.set(_.x,m.y,_.z),s.rotation.y=m.angle-Math.PI/2,s.visible&&c(m.frost,m.doors,m.y,r),g.update(t),u.visible&&p(t,n)},reflect(e,t,n){u.visible&&m.reflect(e,t,n,h),s.visible||_(t)}}}var Bo=e((()=>{R(),va(),Pa(),b(),za(),$a(),no(),Ro()}));function Vo(e,n,o,c,l,d,p){let m=document.querySelector(`#lift-options`),h=m.querySelector(`#lift-note`),g=m.querySelector(`#ride-lift`),_=m.querySelector(`#still-lift`),v=document.querySelector(`#scene`),b=``,x=document.querySelector(`#lift`),S=x.querySelector(`span`),C=matchMedia(`(prefers-reduced-motion: reduce)`),w=e.fog,T=w.density,E,D=`plaza`,O,ne,re=0,ie=0,k=0,ae=0,A={x:0,z:0},oe=()=>D===`ascent`||D===`descent`;function j(){m.close()}function ce(){j(),D=`plaza`,E&&E.hide(),b&&=(v.setAttribute(`aria-label`,b),document.title=`Seattle Center · Seattle 2099`,``),w.density=T,d(-100),O&&ne&&(O.near=ne.near,O.far=ne.far,ne=void 0,O.updateProjectionMatrix()),document.body.classList.remove(`sky-trip`,`on-deck`),x.hidden=!0,x.dataset.stage=D}function le(e,n=!1){O&&(c(),document.body.classList.remove(`sky-trip`),e?(D=`deck`,s(`needle`),document.title=`Space Needle · Seattle 2099`,v.setAttribute(`aria-label`,`Space Needle observation deck. Walk around the ring, turn on Landmarks or return to the lift on the southeast side.`),O.position.set(t.x,r+1.62,t.z),n||O.rotation.set(-.18,y-Math.PI/2,0,`YXZ`),document.body.classList.add(`on-deck`)):(ce(),O.position.set(A.x,1.62,A.z),O.rotation.set(.06,u-Math.PI/2,0,`YXZ`)),l())}function ue(){try{return E??=zo(e,n,o,l)}catch{h.textContent=`Lift unavailable. Try again or stay here.`}}function de(e){if(!O||!m.open||document.hidden)return;let t=ue();if(!t)return;let n=D===`plaza`;if(n&&(t.prepare(),b=v.getAttribute(`aria-label`)??`Seattle Center plaza`,A={x:O.position.x,z:O.position.z},ae=0),j(),c(),!e||C.matches){le(n);return}D=n?`ascent`:`descent`,re=n?0:Ho;let r=i(re);ie=r.yaw,k=r.pitch,v.setAttribute(`aria-label`,n?`Riding to the Space Needle observation deck. Look around or skip the ride.`:`Riding to the plaza. Look around or skip the ride.`),O.rotation.set(k,ie,0,`YXZ`),document.body.classList.add(`sky-trip`),document.body.classList.remove(`on-deck`),l()}function fe(){if(!(x.hidden||document.hidden||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`))){if(oe())return le(D===`ascent`);c(),m.querySelector(`h2`).textContent=D===`deck`?`Seattle Center plaza`:`Observation deck`,h.textContent=D===`deck`?`Ground level · Seattle Center`:`520 ft above Seattle Center`,g.hidden=C.matches,m.showModal(),E||requestAnimationFrame(()=>requestAnimationFrame(pe))}}function pe(){!O||E||o.aborted||!m.open||document.hidden||D!==`plaza`||ue()?.warm(p,O)}for(let e of[x,g,_])e.addEventListener(`touchend`,e=>{e.cancelable&&e.preventDefault()},{passive:!1,signal:o});se(x,fe,o),se(g,()=>de(!0),o),se(_,()=>de(!1),o),m.addEventListener(`cancel`,j,{signal:o}),m.addEventListener(`submit`,j,{signal:o}),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.metaKey||e.ctrlKey||document.querySelector(`dialog[open]`)||(e.code===`KeyE`&&fe(),e.code===`Escape`&&oe()&&le(D===`ascent`))},{signal:o}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&j()},{signal:o}),C.addEventListener(`change`,()=>{g.hidden=C.matches,C.matches&&oe()&&le(D===`ascent`),l()},{signal:o}),o.addEventListener(`abort`,()=>{O&&ce()},{once:!0});function me(e,t){if(O=e,oe()&&C.matches&&le(D===`ascent`),oe()){let n=D===`ascent`;if(re+=n?t:-t,n&&re>=Ho||!n&&re<=0)le(n,!0);else{let t=i(re);e.position.set(t.x,t.y+1.62,t.z),e.rotation.y+=t.yaw-ie,e.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,e.rotation.x+t.pitch-k)),k=t.pitch,ie=t.yaw}}let n=D!==`plaza`;if(n?D===`deck`&&(e.position.y=r+1.62):e.position.y=1.62,n&&!ne&&(ne={near:e.near,far:e.far},e.near=.2,e.far=2600,e.updateProjectionMatrix()),e.updateMatrixWorld(),n&&E){let n=e.position.y-1.62;w.density=T-(T-82e-5)*Math.min(1,(n-7)/80),C.matches||(ae+=t),d(n),E.update(D===`deck`?Ho:re,C.matches?20:ae,C.matches,D===`descent`)}let a=oe()||(n?f(e.position,e.rotation.y):ee(e.position,e.rotation.y)),o=oe()?`Skip ride`:n?`Lift to plaza`:`Call the lift`;return S.textContent!==o&&(S.textContent=o),x.hidden===a&&(x.hidden=!a),x.dataset.stage!==D&&(x.dataset.stage=D),{high:n,riding:oe(),show:a,stage:D}}return{update:me,reset:ce,get high(){return D!==`plaza`},get riding(){return oe()},constrain(e,t,n){D===`plaza`?te(e,t,n):D===`deck`&&a(e,t,n,E?.guests)},reflect(e,t,n){D!==`plaza`&&E?.reflect(e,t,n)}}}var Ho,Uo=e((()=>{E(),j(),b(),k(),Bo(),Ho=20.18}));e((()=>{}));var Wo,Go=e((()=>{Wo=`uniform sampler2D mirror,grain;\r
uniform float seconds;\r
uniform vec3 channels;\r
varying vec3 point;\r
varying vec4 clip;\r
float noise(vec2 p){return texture2D(grain,p/256.).r;}\r
float line(float d,float w){\r
 float aa=.001+fwidth(d)*.56;\r
 return 1.-smoothstep(w-aa,w+aa,abs(d));\r
}\r
void main(){\r
 vec2 p=point.xz;\r
 float d=length(cameraPosition-point);\r
 float grit=noise(p*168.);\r
 float fleck=noise(p*6.7);\r
 float wetness=noise(p*1.35)+.32*(fleck-.5);\r
 float tower=length(p);\r
 float basin=length(p-vec2(48.,-30.));\r
 // The pavilion canopy and north arcade keep the granite out of direct rain.\r
 float arcade=step(-27.,p.x)*step(p.x,39.)*step(p.y,-58.);\r
 float exposed=smoothstep(20.,21.2,tower)*(1.-arcade);\r
 vec2 tile=vec2(p.x+p.y,p.x-p.y)*.577;\r
 vec2 seam=abs(fract(tile+.5)-.5);\r
 float stone=noise(floor(tile)+.5);\r
 float joint=min(seam.x,seam.y)+.004*(grit-.5);\r
 float bevel=(1.-smoothstep(.008,.023,joint))*(1.-smoothstep(.005,.031,fwidth(joint)));\r
 float film=.19+.81*smoothstep(.28,.69,wetness+.16*(.5-stone)+.08*bevel)*(.54+.46*exposed);\r
 vec3 base=mix(vec3(.031,.057,.08),vec3(.128,.147,.147),stone);\r
 base+=vec3(.072,.081,.09)*bevel*(.48+grit);\r
 base*=1.-.73*line(joint,.008);\r
 float radial=min(abs(tower-25.),abs(basin-13.5));\r
 float way=abs(p.y+p.x/3.);\r
 float path=1.-smoothstep(30.,40.,tower);\r
 float guide=line(way-2.4,.048)*step(0.,p.x)*(1.-path);\r
 base+=vec3(.59,.27,.085)*(guide+line(radial,.108)+line(radial-.28,.038));\r
 base+=vec3(.18,.37,.45)*line(radial-.48,.032);\r
 vec2 band=p*3.1;\r
 float seed=noise(floor(band)+.5);\r
 float age=fract(seconds*1.52+seed*79.);\r
 vec2 impact=fract(band)-.32-.36*fract(seed*vec2(61.,23.));\r
 float ring=line(length(impact)-age*.31,.023)*(1.-age)*exposed*film;\r
 ring*=step(.41,seed)*(1.-smoothstep(5.,15.,d));\r
 vec2 slope=vec2(noise(p*vec2(47.,96.)),noise(p*vec2(102.,38.)))-.5;\r
 slope+=.28*(noise(p*7.8)-.5);\r
 vec2 uv=clip.xy/clip.w*vec2(.5,-.5)+.5;\r
 vec2 scatter=(slope*(1.26-.99*film)+1.85*impact*ring)*vec2(.026,.065);\r
 vec3 sky=texture2D(mirror,uv+scatter).rgb;\r
 sky+=texture2D(mirror,uv-scatter*.44).rgb;\r
 float shine=1.-clamp((cameraPosition.y-point.y)/d,.0,1.);\r
 sky*=1.-smoothstep(3.,9.,cameraPosition.y);\r
 vec3 color=base*(.6+.51*grit)*(1.-film*.58);\r
 color+=sky*(.09+.38*film)*(.16+.84*shine)*(.73+.55*grit);\r
 color+=vec3(.07,.15,.24)*ring;\r
 color+=vec3(.038,.28,.32)*exp(-.46*abs(basin-10.4))*(.23+grit);\r
 color+=vec3(.62,.203,.041)*exp(-.61*abs(tower-22.))*(.18+.69*grit+.44*film);\r
 color+=vec3(.86,.32,.071)*guide*step(.67,fract(p.x*.5));\r
 // Polished black terrazzo shares the plaza's planar reflection. The\r
 // caustics follow the suspended glass, with the same wave in both passes.\r
 if (p.x > -27. && p.x < 39. && p.y < -59. && p.y > -77.) {\r
   vec2 lit=lightWave(point);\r
   vec2 slab=abs(fract((p-vec2(6.,-68.))/vec2(3.,1.5)+.5)-.5);\r
   float grout=min(slab.x*2.,slab.y);\r
   float brass=line(abs(p.y+68.)-5.85,.022)+line(abs(p.y+68.)-6.,.013);\r
   vec2 polish=slope*vec2(.0024,.0041);\r
   vec3 reflected=texture2D(mirror,uv+polish).rgb+texture2D(mirror,uv-polish).rgb;\r
   float spine=p.y+67.-1.86*sin(p.x*.16);\r
   vec2 q=p*vec2(2.14,1.26);\r
   float flow=seconds*.129;\r
   q+=.81*sin(q.yx*1.3+flow)+.46*sin(q*2.3+flow*.7);\r
   float caustic=abs(sin(q.x+sin(q.y))+.54*cos(q.y+sin(q.x)*2.));\r
   float pool=exp(-.069*spine*spine)*smoothstep(0.,6.,32.-abs(p.x-6.));\r
   float glimmer=exp(-caustic*9.)*.82+.21*exp(-caustic);\r
   color=vec3(.013,.023,.032)*(.57+.61*grit+.5*fleck);\r
   color+=reflected*(.057+.29*shine)*(.92+.17*grit);\r
   color+=vec3(.96,.32,.044)*pool*(.071+lit.x*.42+lit.y*.66)*(.12+glimmer);\r
   color+=vec3(.58,.25,.067)*brass*(.42+.48*grit);\r
   color*=.37+.63*smoothstep(.001,.008,grout);\r
   color*=.37+.63*smoothstep(.32,.8,distance(p,vec2(7.2,-66.)));\r
   color+=vec3(.37,.071,.009)*exp(-abs(p.y+76.1)*1.3);\r
 }\r
 // Long boards, brass inlay and brushed reflections under the sound desk.\r
 if(p.x>44.37 && p.x<79.33 && p.y>44.3 && p.y<60.15){\r
   vec2 q=p-vec2(65.,51.85);\r
   float row=floor(q.x*3.);\r
   vec2 joint=abs(fract(vec2(q.x*3.,q.y*.34+.27*row)+.5)-.5);\r
   float oak=noise(vec2(133.,1.11)*p+noise(p*8.));\r
   vec3 wood=mix(vec3(.015,.011,.022),vec3(.099,.038,.019),.7*oak+.3*noise(vec2(row*89.,p.y)));\r
   vec2 streak=slope*vec2(.003,.008);\r
   vec3 glaze=texture2D(mirror,uv+streak).rgb+texture2D(mirror,uv-streak).rgb;\r
   color=wood*(.43+.36*grit)+glaze*(.047+.34*shine)*(.74+.28*oak);\r
   color*=.34+.66*smoothstep(.0,.014,min(joint.x,joint.y*7.));\r
   float r=length(q*vec2(.75,1.));\r
   color+=vec3(.56,.22,.055)*(.4+.6*grit)*(line(r-2.6,.016)+line(r-2.72,.038));\r
   color*=.31+.69*smoothstep(.1,.69,length(max(vec2(0.),abs(q)-vec2(1.43,.37))));\r
   vec3 light=channels.x*vec3(.79,.24,.046)*exp(-abs(q.x)*.67);\r
   light+=channels.y*vec3(.035,.51,.61)*exp(-abs(q.x-3.04)*.67);\r
   light+=channels.z*vec3(.76,.032,.2)*exp(-abs(q.x+3.04)*.67);\r
   color+=light*exp(-.62*abs(q.y-4.7))*(.3+.31*grit);\r
 }\r
 gl_FragColor=vec4(mix(color,vec3(.014,.076,.111),smoothstep(54.,149.,d)),1.);\r
 #include <colorspace_fragment>\r
}\r
`}));async function Ko(e,t,n,r,i){let a=dt(n);a.fog=new Te(865864,.0034);let o=new ke(0xa1ddff,1.46);o.position.set(-5,9,-5),a.add(o,new be(0x9dd8ff,9794419,1.75));let c=new Re(0);Gt(a,c);let l=await Vt(a,n,c);n.throwIfAborted(),Nt(a,!0);let u=fr(a,c,n,S),d=ri(a,n,S),f=di(a),p=99,m=()=>((p=Math.imul(p,1664525)+0x3c6ef35f)>>>0)/4294967296;Zt(a,c,m,!0);let h=Gi(a,c,m),g=Ji(),_=ne(),v=mn(a,e,n,wn+`
`+Wo,{sunlight:u.sunlight,channels:d.levels}),y=matchMedia(`(prefers-reduced-motion: reduce)`),b=!0,x=-1;function S(){b=!0,t()}let C,w=0;function T(){C!==void 0&&(window.clearTimeout(C),C=void 0,_.advance(Math.min(_.untilCue,(performance.now()-w)/1e3),!0))}function ee(){if(C!==void 0||!_.playing||document.hidden||n.aborted)return;let e=_.untilCue;w=performance.now(),C=window.setTimeout(()=>{C=void 0,_.advance(e,!0),S()},e*1e3)}n.addEventListener(`abort`,T,{once:!0}),document.addEventListener(`visibilitychange`,T,{signal:n}),y.addEventListener(`change`,()=>{T(),S()},{signal:n}),re(a,`center`);let E=Vo(a,e,n,r,S,l,i),te=document.querySelector(`#aurora`),O=te.querySelector(`span`),k=document.querySelector(`h1`),ae=document.querySelector(`.place p`),A=new I;function oe(){if(te.hidden||document.body.classList.contains(`clean`))return;let e=_.playing;T(),e?_.stop():(_.start(),s(`fountain`)),S()}se(te,oe,n),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||(e.code===`KeyE`&&oe(),e.code===`Escape`&&_.playing&&(T(),_.stop(),S()))},{signal:n});let j=D(n);function ce(){j.clear(),T(),_.reset(),g.reset(),b=!0,te.hidden=!0,u.reset(),d.reset(),E.reset()}function le(e,t){let n=y.matches,{time:r,show:i}=_.advance(n?0:t,n);return n&&ee(),c.value=r,h(e),f(r,i,n),n&&x!==i&&(b=!0),x=i,i}let ue=!1;function de(e,t){let n=E.update(e,t),{x:r,z:i}=e.position,a=y.matches;j.update(t,a);let o=le(e,t),s=u.update(e,t,a),c=d.update(e,t,a,n.high);ue=s.inside||c.inside||n.riding,g.update(e,o,n.stage,s.shelter,s.pulse,c.music);let l=Math.hypot(r-ie.x,i-ie.z);A.set(ie.x,2,ie.z).project(e);let f=!n.high&&!n.show&&l<21&&Math.abs(A.x)<1&&Math.abs(A.y)<1&&Math.abs(A.z)<1;te.hidden=!f,document.body.classList.toggle(`counter`,c.near||s.near||f||n.show&&!n.riding);let p=_.playing?`Stop the fountain`:`Play the fountain`;O.textContent!==p&&(O.textContent=p);let m=o<0?`idle`:[`cyan`,`violet`,`gold`,`afterglow`][Math.floor(o/4)];te.dataset.cue!==m&&(te.dataset.cue=m);let h=n.high?`Space Needle`:s.inside?`Glasshouse`:c.inside?`MoPOP`:`Seattle Center`;k.textContent!==h&&(k.textContent=h);let v=n.riding?(n.stage===`ascent`?`ASCENDING`:`DESCENDING`)+`   /   `+Math.round((e.position.y-1.62)/.3048)+` FT`:n.high?`520 FT   /   OBSERVATION DECK`:s.inside?`SOLAR BRAID`:c.inside?`RAIN DELAY  /  LIVE ROOM`:r>70?`MONORAIL`:l<23?`AURORA FOUNTAIN`:Math.hypot(r,i)<34?`SPACE NEEDLE`:`CENTER GROUNDS`;return ae.textContent!==v&&(ae.textContent=v),n.riding||!a}return{scene:a,sendOff:j.sendOff,overCity:le,constrain:E.constrain,get high(){return E.high},get sheltered(){return ue},get inLift(){return E.riding},update:de,sound:g,reset:ce,async preparePlaza(e){try{if(await v.prepare(i,e),n.aborted)return;a.traverseVisible(e=>{e instanceof L&&e.material.map instanceof ze&&i.initTexture(e.material.map)})}catch{}},reflect(e,t,n){E.high?E.reflect(e,t,n||b):v(e,t,c.value,n||b),b=!1}}}e((()=>{E(),ae(),pr(),ii(),lt(),R(),vi(),Rt(),$t(),Ki(),Lt(),Yi(),Yt(),hn(),j(),Uo(),k(),Go(),Tn()}))();export{Ko as center};