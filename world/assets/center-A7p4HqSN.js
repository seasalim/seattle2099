import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{a as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./work-lights-DPuunU0-.js";import{a as c,i as l,o as u,r as d}from"./index-BuJQHkBx.js";import{A as f,B as p,D as m,F as h,I as g,L as _,M as v,N as y,O as b,P as x,R as S,T as C,V as w,_ as T,c as ee,j as te,k as E,v as D,w as O,z as k}from"./journey-GDyw3mHu.js";import{A,B as ne,Bt as re,C as ie,Ct as j,Ft as M,Ht as ae,I as oe,It as se,Jt as N,Kt as ce,L as le,Lt as ue,M as P,Mt as de,N as fe,Nt as pe,Ot as me,P as he,Pt as ge,Qt as F,R as _e,Tt as ve,Vt as ye,W as be,Zt as I,_ as xe,_t as Se,at as Ce,b as L,bt as we,c as Te,f as Ee,h as De,k as R,l as Oe,lt as ke,m as Ae,ot as z,qt as je,r as B,rt as Me,st as Ne,tn as Pe,u as Fe,vt as Ie,w as Le,xt as Re,y as ze,z as Be}from"./three-DE54I65m.js";import{a as Ve,c as He,i as Ue,n as We,r as Ge,s as Ke,t as qe}from"./skyline-CxFOESmK.js";import{r as Je,t as V}from"./stallProps-B-INZgEz.js";import{a as Ye,c as Xe,i as Ze,n as Qe,o as $e,r as et,s as tt,t as nt}from"./rail-path-D_XHRjXp.js";import{i as rt,n as it,r as at,t as ot}from"./light-art-C5eCwSgB.js";import{n as st,t as ct}from"./air-traffic-CasgLcTR.js";import{_ as lt,g as ut,h as dt,m as ft,n as pt,p as mt,t as ht,v as gt}from"./shoppers-CF_oO62h.js";import{n as _t,t as vt}from"./transit-audio-DfS-e8IO.js";import{n as yt,t as bt}from"./paving-BlIOzP_T.js";import{r as xt,t as St}from"./summit-port-BcU36lPI.js";var Ct,wt=e((()=>{Ct=`uniform float sunlight;

// The dial lights the centre first. Carry a bright leading edge out to the
// windows, followed by a sustained warm wash. Position is in campus metres.
vec2 lightWave(vec3 p) {
  float distanceFromCentre = abs(p.x - 6.) + .35 * abs(p.z + 67.);
  float front = 44. * sunlight - 4. - distanceFromCentre;
  return vec2(smoothstep(-2.3, 1.3, front), exp(-.39 * front * front));
}
`})),Tt,Et=e((()=>{Tt=`varying vec3 tone,world,n;
varying vec4 strand;

void main() {
  vec3 v = normalize(cameraPosition - world);
  vec3 side = normalize(n);
  vec3 mirror = reflect(-v, side);
  float grazing = 1. - abs(dot(side, v));
  float rim = grazing * grazing;
  float t = strand.x;
  float a = atan(strand.y, strand.z);
  float seed = strand.w;
  // Fine canes twist just below the surface. The ribs pick up the long
  // strip lights and the blue sky across the glass roof as the eye moves.
  float turn = 3. * a + 16. * t * (seed - .53) + seed * 6.;
  float thread = pow(.5 + .5 * cos(turn), 12.);
  float stria = .5 + .5 * sin(4. * turn + 1.5 * sin(t * 12.));
  float thick = (1. - .52 * t) * (1. - .65 * rim);
  float stain = .82 + .09 * stria - .21 * thread;
  float trans = .16 + .54 * abs(side.y) + .68 * rim + .39 * t;
  vec3 color = tone * vec3(1., 1. - .63 * thick, .62) * trans * stain;
  float sky = max(0., mirror.y);
  float lamps = pow(abs(mirror.z), 6.) * pow(.5 + .5 * cos(15. * mirror.y), 18.);
  float strip = pow(max(0., dot(mirror, normalize(vec3(-.11,.96,.35)))), 26.);
  float edge = smoothstep(.48, .94, grazing);
  color += vec3(.69,.87,1.) * (.22 * sky * rim + .51 * lamps + .82 * strip + .31 * edge);
  color += vec3(.66,.25,.045) * (thread * .25 + rim * .82);
  vec2 light = lightWave(world);
  vec3 amber = vec3(1.,.29 + .35 * seed,.062 + .21 * t);
  color += amber * ((.09 + .48 * thread + .14 * stria + .18 * rim) * light.x + (.84 + .61 * rim) * light.y);
  color += vec3(.8,.49,.21) * (light.x + light.y) * pow(.5 + .5 * cos(turn - 2.3), 26.);
  gl_FragColor = vec4(color, 1.);
  #include <colorspace_fragment>
}
`}));function Dt(e,t,n,r){let i=[],a=[],o=[],s=[],c=341;function l(){return((c=Math.imul(c,1664525)+0x3c6ef35f)>>>0)/4294967296}let u=e=>new F(e,5.87+1.02*Math.sin(e*.24),-67+1.86*Math.sin(e*.16)),d=[0xff7233,0xff9d27,0xff4521,0xffb33a,0xea240f,0xffdb44],f=Array.from({length:29},(e,t)=>u(-22+2*t));t.shape(new je(new Ae(f),56,.23,8,!1),Ot,0,0,0),t.box(kt,6,11.69,-67,64,.119,.125);for(let e=0;e<201;e++){let r=e>=134,c=-22+56*(r?(e-133.5)/67:e/134),f=u(c),p=e*2.39996,m=(r?.69:1)*(1.34+l()*2.23)*(.89+.17*Math.sin(c*.37)),h=(l()>.54?1:-1)*(2.6+l()*2.9),g=(l()-.5)*5.3,_=.12+l()*.17,v=new xe(d[e%d.length]),y=[],b=r?8:11,x=r?18:26;for(let e=0;e<=x;e++){let t=e/x,n=p+h*t*t*.51,r=m*Math.sin(t*1.95),i=g*t+1.67*Math.sin(t*h),a=f.y+r*Math.sin(n);y.push(new F(Me.clamp(f.x+i,-25.8,37.8),a<3.9?3.9-1.02*Math.tanh((3.9-a)/1.02):a,f.z+r*Math.cos(n)*1.13))}let S=new F,C=new F(0,0,1),w=new F,T=new F;for(let t=0;t<=x;t++){let n=t/x;S.subVectors(y[Math.min(x,t+1)],y[Math.max(0,t-1)]).normalize(),w.crossVectors(S,C).normalize(),C.crossVectors(w,S);let c=(r?.54:1)*_*(1-n*.996)**.62*(1+.46*Math.sin(n*8)),l=i.length/3;for(let r=0;r<b;r++){let u=r*Math.PI*2/b+1.8*n,d=c*(1+.09*Math.sin(u*4-7*n));if(T.copy(y[t]).addScaledVector(C,d*Math.sin(u)).addScaledVector(w,d*Math.cos(u)),i.push(T.x,T.y,T.z),o.push(v.r,v.g*(.61+n),v.b),s.push(n,Math.sin(u),Math.cos(u),e*.618%1),!t)continue;let f=l+r,p=l+(r+1)%b;a.push(f-b,f,p-b,p-b,f,p)}}!r&&e%9==0&&(t.tube(kt,f.x,(11.6+f.y)/2,f.z,.024,11.6-f.y),t.box(kt,f.x,11.65,(f.z-67)*.5,.069,.08,Math.abs(f.z+67)+.09),n.add(f.x,f.y,f.z,At,3.5))}let p=new Fe;p.setAttribute(`position`,new R(i,3)),p.setAttribute(`color`,new R(o,3)),p.setAttribute(`vein`,new R(s,4)),p.setIndex(a),p.computeVertexNormals();let m=new M({vertexColors:!0,uniforms:{sunlight:r},vertexShader:`
      attribute vec4 vein;
      varying vec3 tone,world,n;
      varying vec4 strand;
      void main(){
        tone=color;
        strand=vein;
        world=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Ct+`
`+Tt}),h=new z(p,m);return h.name=`Solar braid`,e.add(h),h}var Ot,kt,At,jt=e((()=>{B(),wt(),Et(),Ot=9720873,kt=2440267,At=0xff7735}));function Mt(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=b.front-1;for(let e=0;e<10;e++){let i=b.left+4.5+e*6+(e>=5?6:0),u=[1,2,0,3,4,2,1,4,0,3][e],d=new xe(Pt[e]),f=new ae(Nt[u].map(([e,t])=>new I(e,t))),p=u===1||u===3,m=[9,5,12,6,8][u],h=p?.091:.022,g=(e%2==0?1:-1)*(p?1.63:2.75);for(let t=0;t<=28;t++){let n=t/28,r=f.getPoint(n),u=a.length/3;for(let f=0;f<48;f++){let _=f/48*2*Math.PI,v=Math.cos(m*(_+n*g*.32)),y=r.x*(1+v*(p?.136:.047)*n),b=r.y+h*n*n*n*(v+Math.sin(_+e)),x=(p?.105:.038)*n*n;if(a.push(i+Math.cos(_)*y+x,1+b,l+Math.sin(_)*y),s.push(d.r,d.g,d.b),c.push(Math.sin(_+g*n),Math.cos(_+g*n),n),!t)continue;let S=u+f,C=u+(f+1)%48;o.push(S-48,S,C-48,C-48,S,C)}}t.box(1188145,i,.475,l,.83,.95,.83),t.box(0xb1733b,i,.938,l,.89,.044,.89),t.box(2700600,i,.968,l,.84,.052,.84),t.box(0x9c673a,i,.83,l-.42,.32,.076,.017),n.tube(0xffe2a8,i,.99,l,.29,.02),n.box(0xffb569,i,.94,l,.894,.009,.894),r.add(i,1.124,l,Pt[e],.57)}let u=new Fe;u.setAttribute(`position`,new R(a,3)),u.setAttribute(`color`,new R(s,3)),u.setAttribute(`line`,new R(c,3)),u.setIndex(o),u.computeVertexNormals();let d=new M({vertexColors:!0,side:2,uniforms:{sunlight:i},vertexShader:`
      attribute vec3 line;
      varying vec3 point,tone,thread,n;
      void main(){
        point=position;
        tone=color;
        n=normal;
        thread=line;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Ct+`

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
      }`}),f=new z(u,d);f.name=`Window collection`,e.add(f)}var Nt,Pt,Ft=e((()=>{B(),E(),wt(),Nt=[[[.11,0],[.12,.04],[.29,.24],[.28,.4],[.087,.73],[.081,1.04],[.17,1.1]],[[.082,0],[.123,.05],[.11,.15],[.26,.32],[.33,.67],[.3,.73]],[[.096,0],[.15,.06],[.32,.31],[.31,.47],[.21,.62],[.16,.63]],[[.11,0],[.17,.08],[.087,.39],[.105,.61],[.25,.84],[.308,.88]],[[.126,0],[.175,.045],[.25,.41],[.217,.7],[.066,.882],[.053,1.16],[.078,1.19]]],Pt=[0xd4412b,2007223,0xfa8a19,0xe65434,2534825,0xf47b28,4231129,0xb62639,0xe68736,3058608]})),It,Lt=e((()=>{It=`// Etched layers of the Sound behind an enamelled bronze bezel. The last
// arc of the sun clears the ridgeline as the wave reaches both ends.
varying vec2 face;
uniform float sunlight;
float ridge(float x) {
  return .12*sin(4.3*x)+.054*sin(11.*x+.4)+.026*sin(28.*x)+.013*sin(65.*x)-.1;
}
void main(){
  vec2 p=face;
  float dawn=smoothstep(.0,.92,sunlight);
  vec2 sun=p-vec2(.01,-.24+.6*dawn);
  float r=length(sun);
  float horizon=ridge(p.x);
  float cloud=.5+.5*cos(p.y*95.+sin(p.x*5.+p.y*7.)*.57);
  float line=pow(.5+.5*cos(67.*r),5.);
  vec3 c=mix(vec3(.01,.076,.109),vec3(.24,.049,.009),dawn);
  vec3 edge=vec3(.97,.41,.11);
  c+=edge*(.03+.6*dawn)*exp(-2.*r);
  c+=edge*line*(.08+.09*dawn);
  float sunEdge=1.-smoothstep(.307,.317,r);
  c=mix(c,vec3(1.,.26+.38*dawn,.048+.16*dawn),sunEdge);
  c+=edge*exp(-abs(r-.32)*21.)*.47;
  c*=.88+.12*cloud;
  // Each dark ridge carries one gold edge, like a cut sheet of metal.
  for(int i=0;i<3;i++){
    float f=float(i);
    float h=max(horizon-.088*f,-.43);
    c=mix(vec3(.012,.017,.026)*(.5+f*.39),c,smoothstep(h-.006,h+.006,p.y));
    c+=edge*exp(-abs(p.y-h)*90.)*(.3+.2*dawn);
    horizon=ridge(p.x+f+2.);
  }
  if(p.y<-.42){
    float ripple=pow(.5+.5*cos(p.y*126.),4.);
    float shaft=exp(-abs(p.x+.054*sin(p.y*39.))*5.);
    c=vec3(.009,.073,.098)*(.69+.35*cloud);
    c+=edge*ripple*(.092+shaft*(.35+.69*dawn));
  }
  float glass=1.-smoothstep(.866,1.,length(p));
  c*=.29+.71*glass;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}
`}));function Rt(e,t,n,r,i,a,o=!1){let s=document.createElement(`canvas`);s.width=1024,s.height=128;let c=s.getContext(`2d`);c.fillStyle=`#0b1620`,c.fillRect(0,0,1024,128),c.fillStyle=`#ffdea0`,c.textAlign=`center`,c.textBaseline=`middle`,c.font=`bold 73px Arial`,c.fillText(t,512,68,930);for(let e of[6,121])c.fillRect(0,e,1024,2);let l=new Ee(s);l.colorSpace=pe,l.anisotropy=4;let u=new z(new j(a,a/8),new Ne({map:l}));u.position.set(n,r,i),o&&(u.rotation.y=Math.PI),e.add(u)}function zt(e,t,n,r){let{entry:i,front:a}=b,o=new Ae([new F(38.5,0,-39.66),new F(24,0,-44),new F(10.5,0,-47.6),new F(i,0,-50.4),new F(i,0,a+.51)]);for(let e of o.getSpacedPoints(35))n.tube(Wt,e.x,.012,e.z,.107,.017),r.tube(H,e.x,.023,e.z,.072,.009);let s=a-.24;n.box(Gt,i,3.13,s,6,.29,.37),n.box(Kt,i,3.27,s,6,.03,.38),r.box(qt,i,2.99,s,5.47,.037,.25),Rt(e,`P L A Z A     /     E X I T`,i,3.33,a-.47,4.86,!0);for(let e of[-.28,-.11,.05])n.box(Wt,i,.009,a+e,5.66,.013,.046);let c=[],l=new j(2.76,2.9),u=new ye(.023,7,5);for(let o of[-1,1]){n.box(Gt,i+o*2.88,1.5,a,.24,3,.24),r.box(H,i+o*2.87,1.56,a,.048,2.75,.27);let d=new P;d.name=`Sliding glass door`;let f=new V,p=new z(l,t);p.position.set(o*1.38,1.51,0),d.add(p);for(let e of[.105,2.91])f.box(Wt,o*1.38,e,0,2.76,.18,.085);for(let e of[.026,2.72])f.box(Kt,e*o,1.5,0,.052,2.94,.088);for(let e of[1.16,1.21])f.box(Ut,o*1.38,e,0,2.76,.015,.021);for(let e=0;e<23;e++)f.shape(u,qt,o*(.139+.112*e),1.28,0);for(let e of[-1,1]){let t=new ce(.46,.015,6,40,Math.PI-.16);t.rotateZ((o===1?-.5:.5)*Math.PI+.08),f.shape(t,Kt,0,1.79,e*.023);for(let t=-6;t<=6;t++){let n=t*.224,r=t%3==0?.564:.53;f.box(Kt,o*r*Math.cos(n),1.79+r*Math.sin(n),e*.023,t%3==0?.145:.07,.013,.01,o*n)}}f.mesh(d),d.position.set(i,0,s),e.add(d),c.push(d)}return e=>{c[0].position.x=i-2.79*e,c[1].position.x=i+2.79*e}}function Bt(e,t,n,r){let{x:i,z:a}=C,o=new be([new I(0,0),new I(.43,.018),new I(.45,.06),new I(.39,.12),new I(.21,.23),new I(.16,.82),new I(.23,.94),new I(.41,1.012),new I(.43,1.12),new I(.389,1.154),new I(0,1.154)],48);t.shape(o,Gt,i,0,a);let s=(e,t,n,r,o)=>{o.shape(new ce(e,t,7,52).rotateX(Math.PI/2),r,i,n,a)};s(.438,.012,.07,Kt,t),s(.422,.018,1.111,Ut,t),s(.415,.012,1.056,H,n),s(.315,.008,1.16,qt,n),s(.186,.013,1.16,Kt,t);for(let e=0;e<48;e++){let r=e*Math.PI/24,o=e%6==0?.248:.265,s=new Te(e%6==0?.093:.061,.007,.011).rotateY(-r);n.shape(s,e%6==0?qt:H,i+o*Math.cos(r),1.16,a+o*Math.sin(r)),e%2==0&&t.tube(Ut,i+.196*Math.cos(r),.55,a+.196*Math.sin(r),.012,.72)}let c=new Ne({color:H}),l=new z(new ye(.16,32,16),c);l.name=`Solar braid light control`,l.scale.y=.75,l.position.set(i,1.164,a),e.add(l),r.add(i,1.24,a,H,.63);for(let e of[.81,.856,.98])s(e,.009,.02,e===.856?qt:Kt,e===.856?n:t);let u=new xe(0xfff4bd),d=new xe(H);return e=>c.color.copy(d).lerp(u,Math.min(1,e*6))}function Vt(e,t,n,r){let i=b.entry,a=4.58,o=b.back+.508;for(let[e,n]of[[1.79,.09],[1.96,.036],[2.19,.023]])t.shape(new ce(e,n,9,96),Kt,i,a,o);n.shape(new ce(1.72,.016,6,96),H,i,a,o+.025);for(let e=0;e<72;e++){let n=e*Math.PI/36,r=e%6==0?2.05:2.032;t.box(Kt,i+r*Math.cos(n),a+r*Math.sin(n),o,e%6==0?.252:.127,.023,.06,n)}let s=new z(new De(1.766,96),new M({uniforms:{sunlight:r},vertexShader:`varying vec2 face;
    void main(){
      face=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:It}));s.name=`Sunbreak over the Sound`,s.position.set(i,a,o),e.add(s)}function Ht(e,t,n,r,i){let a=b.back;Vt(e,t,n,i);let o=new P;o.position.set(b.right-.097,3.41,-68),o.rotation.y=-Math.PI/2,e.add(o),Rt(o,`G L A S S H O U S E`,0,0,0,11.89);for(let e of[-19,-7,19,31]){for(let n of[-2.63,2.63])t.box(Gt,e+n,.235,a+.83,.21,.47,.64);for(let n=0;n<9;n++)t.box(n%3?8865580:0xb26437,e,.47,a+.51+n*.077,6.32,.089,.064);n.box(H,e,.39,a+1.064,5.31,.035,.072)}for(let e=0;e<=10;e++){let i=-24+6*e;for(let e of[-1,1])t.box(Gt,i+e*2.57,4,a+.32,.24,8,.39),t.box(Wt,i+e*2.43,4,a+.49,.057,8,.09),n.box(H,i+e*2.48,3.81,a+.467,.03,6.79,.054);t.box(Wt,i,7.62,a+.38,5.21,.07,.31),n.box(qt,i,7.57,a+.48,4.85,.032,.036),r.add(i,7.49,a+.49,H,1.26,2.61)}let s=new z(new j(65.82,7.42),new M({uniforms:{sunlight:i},vertexShader:`
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:Ct+`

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
      }`}));return s.position.set(6,3.91,a+.245),e.add(s),t.box(Wt,6,1.75,a+.304,4.65,.66,.15),Rt(e,`S O L A R    B R A I D`,6,1.75,a+.397,4.56),Bt(e,t,n,r)}var Ut,Wt,Gt,Kt,qt,H,Jt=e((()=>{B(),Je(),E(),wt(),Lt(),Ut=0xb36735,Wt=5846829,Gt=792612,Kt=0xe5ac67,qt=0xffe6b6,H=0xff7935})),Yt,Xt=e((()=>{Yt=`uniform sampler2D rain;
uniform float seconds;
varying vec3 world, n;

// Round beads on an inclined surface, and narrow tails where drops merge.
vec2 beads(vec2 p, float t) {
  vec2 lane = floor(p);
  float seed = texture2D(rain, (lane+.5)/256.).r;
  float speed = .5 + texture2D(rain, vec2(lane.x+.5,24.5)/256.).r;
  vec2 q = p - vec2(0.,t * speed);
  vec2 offset = floor(q);
  float f = texture2D(rain,(offset+.5)/256.).r;
  vec2 local = fract(q) - .5;
  local.x += .19 * sin(offset.y*3.7+f*9.) + .06 * sin(q.y*4.);
  local.y += .09 * sin(f * 5.);
  float streak = (1.-smoothstep(.009,.053,abs(local.x))) * smoothstep(-.4,-.08,local.y) * (1.-smoothstep(.08,.18,local.y));
  float r = length(local*vec2(1.,2.46));
  float bead = 1.-smoothstep(.025,.104,r);
  return vec2(streak*.26+bead, bead*smoothstep(-.028,.019,local.y)) * smoothstep(.13,.92,f) + .01*seed;
}
void main(){
  vec3 dir = cameraPosition - world;
  vec3 eye = normalize(dir);
  vec3 normal = normalize(n);
  float rim = 1.-abs(dot(eye, normal));
  bool roof = abs(normal.y)>.15;
  vec2 p = roof ? vec2(world.x,abs(world.z+68.)) : vec2(world.x+world.z,-world.y);
  float sheet=texture2D(rain,p*vec2(.077,.0038)-vec2(0.,seconds*.003)).r;
  float grit=texture2D(rain,p*.43).r;
  float nearGlass = 1.-smoothstep(9.,30.,length(dir));
  vec2 drops=vec2(0.);
  vec2 uv=p*vec2(3.45,1.24);
  float fade=1.-smoothstep(.12,.54,fwidth(uv.x));
  if (nearGlass>.0){
    drops=beads(uv,seconds*.44)*.75 + beads(uv*2.25+13.,0.)*.88;
    drops*=nearGlass*fade;
  }
  vec3 reflectRay = reflect(-eye,normal);
  float strip = pow(max(0.,1.-abs(reflectRay.y+.35)*1.23),9.);
  vec2 light = lightWave(world);
  vec3 color = vec3(.015,.085,.15)*(.26+sheet+.9*rim);
  color += vec3(.16,.34,.54) * (smoothstep(.78,1.,grit) + strip*.24);
  float band=exp(-abs(world.y - 5.3 + reflectRay.y*3.)*.86);
  color += vec3(.94,.32,.062) * band * (.34+light.x+light.y) * sheet;
  color += vec3(.44,.75,.89)*drops.y + vec3(.16,.26,.34)*drops.x;
  float alpha=.095+.34*rim*rim+.033*sheet+.072*grit+.088*strip+.43*drops.x;
  gl_FragColor=vec4(color,clamp(alpha,.0,.74));
  #include <colorspace_fragment>
}
`}));function Zt(e){let t=document.createElement(`canvas`);t.width=1024,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#112335`,n.fillRect(0,0,1024,128),n.strokeStyle=`#b47641`,n.lineWidth=4,n.strokeRect(7,7,1010,114),n.font=`bold 68px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.shadowBlur=19,n.shadowColor=`#ff5a12`,n.fillStyle=`#ffe3a8`,n.fillText(`G L A S S H O U S E`,512,65,801);for(let e of[58,966])n.beginPath(),n.ellipse(e,64,13,27,.46,0,2*Math.PI),n.strokeStyle=`#fff3bc`,n.stroke();let r=new Ee(t);r.colorSpace=pe,r.anisotropy=4;let i=new Ne({map:r});for(let t of[!1,!0]){let n=new z(new j(12,1.5),i);t?(n.rotation.y=Math.PI/2,n.position.set(cn+.32,3.41,-68)):n.position.set(6,4.15,W+1.48),e.add(n)}}function Qt(e,t,n){let r=[],i=[];function a(e,t,n,a,o=sn,s=cn){let c=r.length/3;r.push(o,e,t,s,e,t,s,n,a,o,n,a),i.push(c,c+1,c+2,c,c+2,c+3)}a(.42,W,8,W,sn,b.entry-3),a(.42,W,8,W,b.entry+3,cn),a(3.14,W,8,W,b.entry-3,b.entry+3);for(let e of[cn,sn]){let t=r.length/3;r.push(e,0,on,e,0,W,e,8,W,e,8,on),i.push(t,t+1,t+2,t,t+2,t+3);for(let t=0;t<6;t++){let n=r.length/3;r.push(e,8,-68,e,$t(t),W-3*t,e,$t(t+1),W-3*(t+1)),i.push(n,n+1,n+2)}}for(let e=0;e<6;e++)a($t(e),W-3*e,$t(e+1),W-3*(e+1));let o=new Fe;o.setAttribute(`position`,new R(r,3)),o.setIndex(i),o.computeVertexNormals();let s=new M({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{rain:{value:l()},seconds:t,sunlight:n},vertexShader:`
     varying vec3 world,n;
     void main(){
       world=(modelMatrix*vec4(position,1.)).xyz;
       n=normal;
       gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
     }`,fragmentShader:Ct+`
`+Yt}),c=new z(o,s);return c.name=`Winter garden glazing`,e.add(c),s}function $t(e){return 8+5*Math.sin(Math.PI*e/6)}function en(e,t){let n=new N(0),r=new V,i=new V,a=new Ke,o=r.box.bind(r),s=i.box.bind(i);o(tn,6,4,on,ln,8,.32);for(let e of[-12,24])o(U,e,.31,W,30,.62,.28),o(nn,e,.65,W,30,.06,.32),s(an,e,.48,W+.17,30,.04,.044);o(U,6,8,W,ln,.65,.37),s(rn,6,7.83,W+.19,ln,.052,.037);for(let e of[sn,cn]){o(U,e,.31,-68,.31,.62,18),o(U,e,8,-68,.31,.61,18);for(let t=1;t<6;t++){let n=$t(t);o(U,e,n/2,W-3*t,.15,n,.14)}for(let t of[2.4,5.4])o(U,e,t,-68,.12,.094,18)}for(let e=0;e<=6;e++){let t=W-3*e;o(U,6,$t(e),t,ln,.17,.2),e%2==1&&s(rn,6,$t(e)-.12,t,ln,.061,.052)}for(let e=0;e<=22;e++){let t=sn+3*e;e!==11&&o(U,t,4,W,.147,8,.23),o(U,t,4,on+.21,.25,8,.29),e%2==0&&(o(nn,t,4,W+.135,.088,7.7,.061),s(rn,t,2.86,W+.193,.061,1.23,.051),a.add(t,2.87,W+.242,an,1.6));for(let n=0;n<6;n++){if(e===11&&n<2)continue;let r=$t(n),i=$t(n+1),a=W-3*n-1.5,s=Math.abs(e-11)===1&&n<2;o(U,t,(r+i)*.5,a,s?.256:.154,s?.43:.31,Math.hypot(i-r,3)+.055,0,Math.atan2(i-r,3))}e%3==0&&(o(U,t,7.94,-68,.12,.24,18),o(U,t,11.68,-68,.18,.15,9),s(an,t,3.8,on+.42,.22,7.6,.09))}o(U,6,5.4,W,ln,.104,.14);for(let e of[-12,24])o(U,e,2.4,W,30,.104,.14);o(U,6,3.31,W+.57,12.25,.14,1.52),o(tn,6,4.15,W+1.29,12.41,1.68,.32),o(nn,6,4.31,W+.57,12.29,.12,1.17),o(U,cn+.136,3.41,-68,.28,1.69,12.36),s(rn,6,3.33,W+1.29,12.31,.046,.34);for(let e of[-1,1]){let t=6+e*6;o(U,t,1.68,W+1.22,.18,3.36,.25),s(an,t,1.58,W+1.36,.064,2.82,.058)}Dt(e,r,a,n),Mt(e,r,i,a,n);let c=zt(e,Qt(e,t,n),r,i),l=Ht(e,r,i,a,n);return Zt(e),r.mesh(e).name=`Glasshouse frame`,i.mesh(e,!0).name=`Winter garden lights`,a.attach(e),{sunlight:n,openDoors:c,dial:l}}var U,tn,nn,rn,an,W,on,sn,cn,ln,un=e((()=>{B(),He(),d(),Je(),E(),jt(),Ft(),Jt(),Xt(),wt(),U=2440267,tn=924712,nn=9720873,rn=0xffdfa1,an=0xff7735,{front:W,back:on,left:sn,right:cn}=b,ln=cn-sn}));function dn(e,t,n,r){let{sunlight:i,openDoors:a,dial:o}=en(e,t),s=m(),l=document.querySelector(`#braid`),u=l.querySelector(`span`);function d(){l.hidden||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`)||(s.toggle(),r())}return c(l,d,n),window.addEventListener(`keydown`,e=>{e.code!==`KeyE`||e.repeat||e.altKey||e.ctrlKey||e.metaKey||d()},{signal:n}),{sunlight:i,reset(){s.reset(),i.value=0,l.hidden=!0},update(e,t,n){let r=O(e.position,n);a(r.open);let{amount:c,lit:d,pulse:f}=s.advance(t,n);i.value=c,o(c),l.hidden=!r.near;let p=d?`Dim the glass`:`Light the glass`;return u.textContent!==p&&(u.textContent=p),l.getAttribute(`aria-pressed`)!==String(d)&&l.setAttribute(`aria-pressed`,String(d)),{...r,pulse:f}}}}var fn=e((()=>{u(),E(),un()})),pn,mn=e((()=>{pn=`uniform float seconds;
const float tau=6.2831853;
const vec3 cyan=vec3(.014,.77,1.);
const vec3 violet=vec3(.56,.116,1.);
const vec3 amber=vec3(1.,.49,.068);

#ifdef FLOW
// Sample the pump at launch, so a change in pressure travels along a
// stream. Both the ribbon and droplets follow the same ballistic path.
uniform float elapsed;
varying vec3 tint;
varying vec2 flow;
#ifdef DROPS
attribute float lip, seed;
#else
attribute vec4 port;
#endif

float noise1d(float n){
  return fract(631.9*sin(n*1.313));
}
vec2 radial(float a){
  return vec2(cos(a),sin(a));
}
void main(){
  const float g=9.81;
  const float pool=.36;
  float breakup=0.;
  float gust=0.;
  float scatter=0.;
  bool impact=false;
  #ifdef DROPS
    vec4 nozzle=vec4(position,lip);
    float n=seed+nozzle.x;
    float age=3.2*fract(seconds/3.2+noise1d(n));
    gust=noise1d(n+37.)-.5;
    scatter=noise1d(n+189.);
    breakup=scatter*scatter*.097;
    impact=seed>=366.;
    if(impact)age=.42*fract(seconds/.42+noise1d(n));
  #else
    vec4 nozzle=port;
    float age=3.2*(position.y+.5);
  #endif

  float a=nozzle.x;
  float tier=nozzle.y;
  float launch=elapsed-age;
  if(impact)launch-=tier<.5?1.24:(tier<1.5?1.9:2.61);
  float wave=.5+.5*sin(3.*a-2.*launch);
  float head, power, reach, sweep;
  if(tier<.5){
    float pressure=smoothstep(0.,2.,launch)*(1.-smoothstep(11.8,14.1,launch));
    head=.67+pressure*(1.65+1.62*wave);
    power=.57+.35*pressure;
    reach=8.35;
    sweep=.38;
    tint=mix(cyan,vec3(.29,.94,1.),wave*pressure);
  }else if(tier<1.5){
    power=smoothstep(4.,5.1,launch)*(1.-smoothstep(11.8,13.29,launch));
    head=1.76+power*(2.48+2.03*wave);
    reach=4.53;
    sweep=-.48;
    tint=mix(violet,vec3(.23,.34,1.),wave);
  }else{
    power=smoothstep(8.,9.1,launch)*(1.-smoothstep(11.6,12.86,launch));
    head=2.9+power*(3.58+1.16*wave);
    reach=5.85;
    sweep=.52;
    tint=mix(amber,vec3(1.,.79,.31),wave);
  }
  #ifdef DROPS
  if(power<.001){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    flow=vec2(0.);
    return;
  }
  #endif
  vec2 start=nozzle.z*radial(a);
  vec2 end=reach*radial(a+sweep+gust*breakup*1.38);
  float h=nozzle.w;
  float speed=sqrt(2.*g*head)*(1.-breakup);
  if(impact){
    h=pool+.01;
    start=end;
    end+=.75*scatter*radial(54.*gust);
    speed=.41+1.52*scatter;
  }
  float duration=(speed+sqrt(speed*speed+2.*g*(h-pool)))/g;
  float t=min(age,duration);
  float u=t/duration;
  vec2 path=mix(start,end,u);
  float y=h+speed*t-.5*g*t*t;
  vec4 eye=modelViewMatrix*vec4(path.x,y,path.y,1.);
  float d=length(eye.xyz);
  float light=power*(1.-smoothstep(38.,123.,d));
  #ifdef DROPS
    // Larger, soft splashes collect where the falling sheet hits the pool.
    float fade=light*(1.-smoothstep(.88,1.,u));
    if(seed>465.||seed<14.){
      gl_PointSize=clamp((impact?498.:308.)/max(1.,d),2.,58.);
      flow=vec2(5.7,fade*(impact?.07:.039)*scatter);
    }else{
      gl_PointSize=clamp((16.+13.*scatter)/max(1.,d),1.1,3.7);
      flow=vec2(1.98,fade*(.21+.49*scatter));
    }
  #else
    vec2 rate=(end-start)/duration;
    vec3 v=mat3(modelViewMatrix)*vec3(rate.x,speed-g*t,rate.y);
    vec2 tangent=v.xy*eye.z-eye.xy*v.z;
    vec2 across=vec2(-tangent.y,tangent.x)/max(.001,length(tangent));
    eye.xy+=across*position.x*(.247+.32*u+.003*d);
    float turbulence=.74+.26*cos((seconds-age)*61.+a*11.);
    flow=vec2(position.x*2.,light*turbulence*(1.-.5*u)*(1.-smoothstep(.94,1.,u)));
  #endif
  gl_Position=projectionMatrix*eye;
}

#else
uniform sampler2D grain;
uniform vec3 score;
varying vec3 point,up,sight;

float band(float d,float width){
  float aa=.0008+fwidth(d)*.49;
  return 1.-smoothstep(width-aa,width+aa,abs(d));
}
float flutes(float theta,float count){
  return abs(fract(theta/tau*count+.5)-.5);
}
float grit(vec2 p){
  return texture2D(grain,p/256.).r;
}
float lamp(float radius,float angle,float target,float count){
  vec2 delta=vec2(radius-target,flutes(angle,count)*target*tau/count);
  return 1./(1.+dot(delta,delta)*2.86);
}
void main(){
  vec2 p=point.xz;
  float r=length(p);
  float a=atan(p.y,p.x+.000001);
  float y=point.y;
  vec3 eye=normalize(sight);
  vec3 n=normalize(up);
  vec3 rgb;
  vec3 hue=mix(mix(cyan,violet,score.y),amber,score.z);
  if(r>9.79){
    // Blue basalt, divided into sixty-four wedge-shaped capstones.
    float seam=flutes(a,64.);
    float grainy=grit((p+y*.73)*103.);
    float joint=band(seam,.008);
    float glow=exp(-27.*abs(y-.208));
    float edge=pow(1.-abs(dot(n,eye)),3.);
    rgb=vec3(.041,.086,.107)*(.53+.89*grainy+.25*grit(p*8.));
    rgb+=vec3(.05,.105,.17)*edge;
    rgb=mix(rgb,vec3(.27,.109,.042),band(r-10.33,.043));
    rgb*=1.-joint*.86;
    rgb+=hue*(.28+score.x*.43)*(glow+.68*band(r-9.89,.017));
    rgb+=amber*band(seam-.08,.018)*band(r-10.09,.087);
    rgb+=vec3(.83,.96,.97)*band(y-.208,.009);
  }else if(y>.6){
    // Swirling bands of illuminated glass under the copper ribs.
    vec3 reflection=reflect(-eye,n);
    float rim=1.-max(0.,dot(n,eye));
    float rings=flutes(asin(clamp(n.y,0.,1.)),39.);
    float flute=flutes(a-.47*sin(asin(clamp(n.y,0.,1.))-.43),12.);
    float streak=pow(.5+.5*cos(reflection.x*12.+reflection.z*4.),14.);
    float stripe=exp(-9.*abs(reflection.y-.11));
    rgb=vec3(.006,.052,.111)+vec3(.045,.094,.138)*reflection.y;
    rgb+=vec3(.23,.42,.57)*(streak*.53+stripe*.83);
    rgb+=(.115+.27*score.x)*hue*(.29+flute+rim);
    rgb+=cyan*band(rings,.023)*.5;
    rgb+=hue*(.47+score.x*.31)*exp(-13.*abs(flute-.34));
    rgb*=.47+.53*smoothstep(.04,.19,flute);
    rgb+=vec3(.48,.85,1.)*rim*rim;
  }else{
    // Break up the underwater lamps and the reflection of the dome
    // using two scales of ripples. Each colour has its own circle of pools.
    float swell=.5+.5*sin(22.*r-5.1*seconds+2.1*sin(7.*a));
    float ripple=grit(p*vec2(19.,41.)+seconds*.83);
    float lobe=grit(p*vec2(5.,2.1)-seconds*.62);
    float wobble=(ripple-.5)*.19+(lobe-.5)*.22+.06*swell;
    float d=r+wobble;
    float theta=a+wobble/r;
    float outer=lamp(d,theta-tau/24.-.38,8.35,12.);
    float middle=lamp(d,theta-tau/32.+.48,4.53,16.);
    float inner=lamp(d,theta-tau/16.-.52,5.85,8.);
    float mirror=length(p-eye.xz*dot(eye.xz,p))+wobble;
    float shine=1.-smoothstep(2.41,3.07,mirror);
    rgb=vec3(.009,.055,.096)*(.55+.78*lobe);
    rgb+=cyan*(.16+score.x*.84)*outer;
    rgb+=violet*(.07+score.y*.98)*middle;
    rgb+=amber*score.z*inner;
    rgb+=hue*(.14+.18*score.x)*shine;
    rgb+=cyan*.21*exp(-1.85*(9.81-r));
    rgb*=.59+.37*swell+.63*ripple;
    rgb+=vec3(.44,.67,.84)*smoothstep(.78,1.,ripple)*lobe;
  }
  gl_FragColor=vec4(mix(rgb,vec3(.018,.072,.105),smoothstep(34.,133.,length(sight))),1.);
  #include <colorspace_fragment>
}
#endif
`}));function hn(e){let t=new V,n=new V,r=new Ke,i=new L(.112,.154,.165,10),a=new L(.084,.084,.061,10),o=[];for(let[e,s]of Tn.entries()){let{count:c,radius:l,height:u,start:d,lamp:f}=s;for(let s=0;s<c;s++){let p=d+s*bn/c,m=l*Math.cos(p),h=l*Math.sin(p);o.push(p,e,l,u),e===0&&(t.dot(Sn,m*.962,u-.163,h*.962,.212,.162,.212),n.shape(a,0xc4ffff,m,u-.121,h,1.79,.43,1.79)),t.shape(i,Sn,m,u-.087,h),n.shape(a,f,m,u-.016,h),r.add(m,u+.044,h,f,e===1?.48:.78)}}for(let e=0;e<12;e++){let r=[];for(let t=0;t<=12;t++){let n=t/12*1.309,i=e*bn/12+.47*Math.sin(n-.43),a=2.774*Math.cos(n);r.push(new F(a*Math.cos(i),.72+2.77*Math.sin(n),a*Math.sin(i)))}let i=new Ae(r);t.shape(new je(i,20,.078,6),Sn,0,0,0),n.shape(new je(i,20,.019,4),wn,0,0,0,1.024,1.023,1.024)}function s(e,r,i,a,o=!1){let s=new ce(e,i,6,96).rotateX(Math.PI/2);(o?n:t).shape(s,a,0,r,0)}return t.shape(new L(2.8,3.19,.486,72),Cn,0,.54,0),s(3.052,.513,.047,4715775,!0),s(2.815,.735,.076,Sn),s(.618,3.431,.068,Sn),s(.55,3.462,.035,wn,!0),t.mesh(e).name=`Aurora · bronze ribs and nozzles`,n.mesh(e,!0).name=`Aurora · running lights`,r.attach(e),o}function gn(){let e=new be([[10.23,0],[10.27,.094],[10.48,.146],[10.48,.356],[10.41,.443],[10.36,.45],[9.834,.45],[9.801,.389],[9.801,.31]].map(([e,t])=>new I(e,t)),160),t=new De(9.82,160).rotateX(-Math.PI/2).translate(0,.36,0),n=new ye(2.75,72,24,0,bn,0,Math.PI/2).translate(0,.72,0);return Ve([t,e,n])}function _n(e){let t=[];for(let n=0;n<e.length;n+=4)for(let r=0;r<xn;r++)t.push(e[n],e[n+1],e[n+2],e[n+3],r);let n=new Fe,r=new Be(new Float32Array(t),5);return n.setAttribute(`position`,new ne(r,3,0)),n.setAttribute(`lip`,new ne(r,1,3)),n.setAttribute(`seed`,new ne(r,1,4)),n}function vn(e){let t=new j(1,1,1,100),n=new le;return n.setIndex(t.index),n.setAttribute(`position`,t.attributes.position),n.setAttribute(`port`,new oe(new Float32Array(e),4)),n.instanceCount=e.length/4,n}function yn(e){let t=new P;t.name=`Aurora`,t.position.set(n.x,0,n.z),e.add(t);let r=hn(t),i=new N(0),a=new N(-1),o=new N(new F),s=new M({uniforms:{grain:{value:l()},seconds:i,score:o},vertexShader:`
      varying vec3 point, up, sight;
      void main(){
        point=position;
        up=normal;
        sight=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:pn}),c=new z(gn(),s);c.name=`Aurora · water, dome and coping`,t.add(c);function u(e){return new M({uniforms:{seconds:i,elapsed:a},defines:e?{FLOW:1,DROPS:1}:{FLOW:1},vertexShader:pn,fragmentShader:`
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
        }`,side:2,forceSinglePass:!0,blending:2,depthWrite:!1,transparent:!0})}let d=new z(vn(r),u(!1)),f=new ve(_n(r),u(!0));d.name=`Aurora · water arcs`,f.name=`Aurora · spray`;for(let e of[d,f])e.geometry.boundingSphere=new re(new F(0,6,0),12),t.add(e);return(e,t,n)=>{d.visible=f.visible=!n,i.value=n?0:e,a.value=t;let s=Me.smoothstep;if(n){let e=t<0||t>=16?-1:Math.floor(t/4);e===3?o.value.set(.46,.18,0):o.value.set(+(e>=0),+(e>=1),+(e===2))}else{let e=t<4?Tn[0].count:t<8?Tn[0].count+Tn[1].count:r.length/4;d.geometry.instanceCount=e,f.geometry.setDrawRange(0,e*xn),o.value.set(s(t,0,1)*(1-s(t,13,16)),s(t,4,5)*(1-s(t,12,15)),s(t,8,9.5)*(1-s(t,11.5,14)))}}}var bn,xn,Sn,Cn,wn,Tn,En=e((()=>{B(),Ue(),t(),He(),d(),Je(),mn(),bn=2*Math.PI,xn=486,Sn=9855040,Cn=1190717,wn=0xffd289,Tn=[{count:12,radius:2.662,height:1.85,start:bn/24,lamp:4584703},{count:16,radius:9.09,height:.56,start:bn/32,lamp:0xb693ff},{count:8,radius:.78,height:3.48,start:bn/16,lamp:wn}]}));function Dn(e){e.dot(Wn,0,0,0,3.72,3.72,2.31);for(let t=-3;t<=3;t++){let n=t*.92;e.loop(t%2?G:Kn,0,n,0,Math.sqrt(14-n*n),.14,0,Math.PI/2)}e.loop(Gn,0,0,0,5.71,.37,.42,1.23),e.loop(K,0,0,0,6.4,.09,.42,1.23),e.dot(q,4.32,4.34,1,.87,.87,.87)}function On(e){for(let t=0;t<=34;t++){let n=t/34*Math.PI*1.38,r=.04+1.21*Math.sin(t/34*Math.PI);e.dot(t<16?K:Gn,4.35*Math.cos(n+1.65),4.35*Math.sin(n+1.65),0,r,r,.57*r)}e.flare(G,.2,1,0,2.47),e.flare(K,3.22,3.94,0,1.43),e.flare(q,4.8,.27,0,.72)}function kn(e){for(let t=-5;t<=5;t++){let n=1+8*Math.sin(.8*t+1)**2;e.box([G,Wn,Kn,q,Gn][Math.floor((t+5)*.45)],t,0,0,.64,n,.85),e.box(K,t,n*.5+.51,0,.64,.29,.85)}}function An(e){for(let t of[-1,1]){let n=[];for(let r=-16;r<=16;r++){let i=t*3.22*Math.sin(r*.27),a=t*3.22*Math.cos(r*.27);n.push([i,r*.55,a]),t===1&&r%2==0&&e.beam(K,.109,[i,r*.55,a],[-i,r*.55,-a])}e.beam(t===1?G:q,.48,...n)}}function jn(e){e.dot(0xff5934,0,0,0,3.2,3.2,2),e.loop(K,0,0,.1,3.7,.25);for(let t=0;t<16;t++){let n=Math.PI*t/8;e.shape(new Ie,t%2?q:Gn,-4.96*Math.sin(n),4.96*Math.cos(n),0,.36,t%2?.7:1.28,.26,n)}}function Mn(e){e.shape(new Ie,G,0,2.51,0,3.8,4.52,1.5,-.32),e.beam(q,.28,[-1.32,-1.66,0],[-.13,-3.48,0],[-2.25,-6.32,0],[.42,-8.42,0]);for(let t=0;t<3;t++)e.flare(K,2.5+t,-2*t,0,.62)}function Nn(e){let t=new ye(1,10,8);for(let n=0;n<8;n++){let r=Math.PI*n/4;e.shape(t,n%2?q:Kn,-3.2*Math.sin(r),3.2*Math.cos(r),0,1.26,2.75,.85,r)}e.dot(K,0,0,1.1,1.93,1.93,1.35)}function Pn(e){for(let t=-2;t<=2;t++)e.box(K,t,1,0,.21,8.2,.21);e.beam(G,.55,[-4.7,6,0],[-3.42,4,0],[-4,-1,0],[0,-3,0],[4,-1,0],[3.42,4,0],[4.7,6,0]),e.box(Gn,0,4.59,0,8,.42,.62),e.box(G,0,-4,0,1.32,2.1,1),e.box(Wn,0,-5,0,6,.76,1)}function Fn(e){for(let t=0;t<4;t++){let n=[];for(let e=0;e<=18;e++){let r=Math.PI*e/18,i=5.9-t*1.38;n.push([Math.cos(r)*i,Math.sin(r)*i-2.8,t*.42])}e.beam([q,Gn,G,Wn][t],.52,...n)}e.flare(K,0,-4.68,1,1.67)}function In(e){for(let t=0;t<3;t++)e.beam([q,Gn,K][t],.32,[-2,-3,0],[t+.5,-1,0],[t+2,2,0],[t+3,t+4,0]);e.flare(K,-2,-3,.5,3.74),e.flare(G,-3,3,0,1.31)}function Ln(e){for(let t=0;t<3;t++)e.loop([Wn,G,q][t],0,0,0,5.73,.27,t*Math.PI/3,1.19);e.dot(K,0,0,0,1.33,1.33,1.33)}function Rn(e){for(let t=-5;t<=5;t++)e.box(t<0?q:Gn,0,t,0,Math.sqrt(31-t*t)*2,.79,.52);e.beam(G,.39,[-6,-4,1],[-3,-2,1],[-1,-3,1],[2,1,1],[6,-4,1])}function zn(e){let t=[[-4,8,0],[-2,5,0],[-2,2,1],[0,-1,1],[4,-2,0],[3,-7,-1],[-1,-6,0],[0,-1,1]];for(let n=1;n<t.length;n++)e.beam(Wn,.14,t[n-1],t[n]);for(let n of t.slice(0,-1))e.flare(K,...n,1.48)}function Bn(e){for(let t=-1;t<=1;t++){let n=t===0?2.48:-1.74,r=t*6.6;e.dot(t===0?q:0xff5936,n,r,0,2.84,3.14,2.84);for(let t of[-1,1])e.box(K,n,r+t*2.7,0,3.45,.62,2);e.box(Gn,n,r-3.59,0,.49,1.5,.64)}}function Vn(e){for(let t=-1;t<=1;t++){let n=new Ie(1);e.shape(n,[q,G,Kn][t+1],t*3.4,t?0:2,0,1.95,t?5:8,1.61,-.16*t)}}function Hn(e){e.beam(Gn,.83,[3,8,0],[-3,0,0],[3,0,0],[-3,-8,0]);for(let t=-1;t<=1;t++)e.flare(G,t*3.34,-10,0,.89)}function Un(e,t,n,r,i,a,o,s,c){let l=qn[r];if(!l)return;let u=new ot;l(u);let d=u.project(e,t,`Science and arts · `+l.name),f=Math.abs(i-26)>Math.abs(a),p=f?Math.sign(26-i)*Math.PI/2:a>0?Math.PI:0;d.geometry.computeBoundingBox();let m=(f?s:c)/2,h=d.geometry.boundingBox,g=o*(r>=100?.75:.58),_=Math.min((f?c:s)/13,(o-g-.9)/h.max.y,(g-.9)/-h.min.y),v=m+.35+_*(.95-h.min.z);return n.add(i+Math.sin(p)*(m+.36),g,a+Math.cos(p)*(m+.36),[5147563,0x9d5161,6573466][r%3],_*11),d.rotation.y=p,d.scale.setScalar(_),d.position.set(i+Math.sin(p)*v,g,a+Math.cos(p)*v),e=>{d.rotation.y=p+.126*Math.sin(r+e*.57),d.position.y=g+.51*Math.sin(e*.85+r),(l===Ln||l===jn||l===Nn)&&(d.rotation.z=e*.18)}}var G,Wn,K,q,Gn,Kn,qn,Jn=e((()=>{B(),it(),G=5439474,Wn=3508991,K=0xffefac,q=0xff438b,Gn=0xff9933,Kn=0xb765ff,qn={2:Fn,5:Mn,7:kn,9:On,12:Rn,14:Pn,16:jn,18:Nn,21:In,111:Bn,113:Dn,119:Ln,217:zn,222:An,224:Vn,227:Hn}}));function Yn(e){let t=new V,n=new he(1),r=19,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(e,r,a,o){for(let s=0;s<11;s++){let c=2.4*s,l=s===0?0:1.38*i()**.4,u=s===0?1.34:.57+i()*.66,d=o?[0xaa3628,0xe66627,9713468,7815224]:[1399371,1993061,1128512,2585450];t.shape(n,d[s%4],e+l*Math.sin(c),r+.79-l+i(),a+l*Math.cos(c),u,u*.81,u,c,2*c)}}function o(){let n=t.mesh(e);n.name=`Copper maples and evergreen canopy`,Array.isArray(n.material)||n.material.dispose(),n.material=new M({uniforms:{leaves:{value:l()}},vertexColors:!0,vertexShader:`varying vec3 world,ink,surface;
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
 }`})}return{cluster:a,finish:o}}var Xn=e((()=>{B(),d(),Je()}));function Zn(e,t,n){let r=new _e(new Te,Ge(e,t,!0),1e3),i=new Ce,a=new xe,o=new Ke,s=[],c=0;for(let l=0;l<3;l++){let u=23+l*11;for(let d=0;d<u;d++){let f=(d+n()*.36)*Math.PI*2/u,p=156+l*66+n()*15,m=26+p*Math.cos(f),h=p*Math.sin(f),g=19+(.24+.76*Math.max(0,Math.cos(f-2.59)))*(56+l*79)*n(),_=16+n()*14,v=15+n()*13,y=n(),b=n();if(.78*m+h<-300||m<0&&Math.abs(h-65)<31||m<0&&Math.abs(h+.32*m)<30&&g>85)continue;let x=l===1&&d===16?38:l===2&&d===24?81:g;function S(e,t,n,o,s,l=0,u=0){r.setMatrixAt(c,i.makeScale(t,n,o).setPosition(m+l,e,h+u)),r.setColorAt(c++,a.setRGB(s,y,b))}S(x/2,_,x,v,0);let C=Un(e,t,o,l*100+d,m,h,x,_,v);if(C&&s.push(C),S(x+.44,_+.32,.88,v+.32,.5),S(x+.94,_+.36,.16,v+.36,1),S(x+3,_*.6,4.5,v*.7,0),x>65){S(x+8,.33,11,.33,1);for(let e of[-1,1])S(x*.58,.21,x*.7,.26,1,e*_/2,-Math.sign(h)*v/2)}}}return r.count=c,e.add(r),o.attach(e),()=>{for(let e of s)e(t.value)}}function Qn(){let e=[],t=[9778499,0xeb9441,1402221,8147577,1589625,3297614],n=[0xff9054,0xefa564,9240558,0xfc85ee,6215423];function r(r,i,a,o,s){let c=e.length;e.push({x:r,z:i,yaw:a,gear:o,height:.94+c*17%13*.01,coat:t[c%6],accent:n[c%5],walk:s})}for(let[e,t]of[.46,.61,1.74,2.28,2.98,3.21,4.56,4.77,5.4].entries()){let n=11.72+e%2*.4;r(48+n*Math.cos(t),-30+n*Math.sin(t),-Math.PI/2-t,e%2?`umbrella`:`phone`)}for(let e=0;e<15;e++){let t=e*2.4+(e===13?.19:0),n=23.86+e%3*.75;r(n*Math.cos(t),n*Math.sin(t),-Math.PI/2-t,e%3==0?`phone`:e%3==1?`pack`:`umbrella`)}return r(33,-14,-1,`umbrella`,[38,-9,9]),r(31,-6,1,`pack`,[47,-13,19]),r(35,-10,2.7,`cap`,[19,-6,2]),r(45,-46,-1.3,`umbrella`,[35,2,11]),r(46,-44,-1.4,`cap`,[30,1.5,15]),r(33,17,1.4,`umbrella`,[43,9,23]),r(-25,-38,1.5,`phone`,[34,-4,17]),r(78,-34,.2,`phone`),r(79,-33,-2.4,`umbrella`),r(76,-29,-1.7,`pack`,[5,18,14]),r(70,-32,-1.2,`umbrella`,[12,-1,6]),r(-12.7,-71.57,.17,`phone`),r(-14.2,-71.92,.69,`pack`),r(22.75,-62.7,-2.7,`phone`),r(-19.2,-64.5,2.91,`cap`),r(12,-73.75,1.55,`pack`,[16,0,22]),e}function $n(e,t,n){let r=Zn(e,t,n),a=new P;a.position.set(67,35,4),e.add(a);let o=ct(a),s=ht(e,new F,Qn()),c=new V,l=new V,u=new Ke,d=new ze(1,1,8),f=new Le(1),p=1849667,m=0xb27543,h=0xffb658,g=6879487,_=new L(.83,1,.36,20);function v(e,t,r){let i=r%2?h:g;c.shape(_,p,e,.21,t),c.tube(m,e,.405,t,.91,.064),c.tube(p,e,2.58,t,.095,4.68);for(let n of[1,3.73,4.94])c.tube(m,e,n,t,.16,.16);l.tube(i,e,4.36,t,.128,1.02),u.add(e,4.37,t,i,1.18);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=.25+n()*.4;c.shape(d,r%2?2714454:4489318,e+.58*Math.cos(i),.43+a/2,t+.58*Math.sin(i),.17,a,.17,.35*Math.cos(i))}}i.forEach(({x:e,z:t},n)=>v(e,t,n));let y=Yn(e);function b(e,t,r){let i=6+n()*8;c.tube(4796711,e,2,t,.24,4);let a=r%4==1;for(let r=0;r<7;r++){let o=r*2.4,s=n()*2.2;y.cluster(e+s*Math.sin(o),i*.36+r*i*.065,t+s*Math.cos(o),a)}for(let r=0;r<18;r++){let o=r*1.22,s=2.36+n();l.tube(a?h:g,e+s*Math.cos(o),i*.47+Math.sin(o*1.86),t+s*Math.sin(o),.049,.124)}}function x(e,t,n,r){let i=n?1.8:r*6,a=n?r*6:1.8;c.box(p,e,.44,t,i,.88,a),c.box(m,e,.87,t,i+.24,.11,a+.24),l.box(h,e,.76,t,i+.06,.032,a+.06);for(let i=0;i<r;i++){let a=(i-(r-1)*.5)*6,o=n?e:e+a,s=n?t+a:t;b(o,s,i);for(let e=-2;e<3;e++)c.shape(f,3433564,n?o:o+e,1.03,n?s+e:s,.84,.55,.8)}}x(-34.2,-8,!0,16),x(66,-58.6,!1,7),x(4,42.38,!1,13),x(87,22,!0,6);for(let e=0;e<18;e++){let t=3+e*3.2;c.box(p,111,6,t,17,12,3.26);for(let e=0;e<4;e++)l.box([1194321,2184051,0xa67a53,6043204][Math.floor(n()*4)],102.4,1.52+e*3,t,.1,2.75,2.94)}return y.finish(),c.mesh(e),l.mesh(e,!0),u.attach(e),e=>{r(),o(t.value),s(t.value,0,e)}}var er=e((()=>{Jn(),Xn(),B(),t(),Je(),He(),st(),qe(),pt()}));function tr(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let r=e.createBufferSource();r.buffer=_t(e),r.loop=!0;let i=e.createGain();i.gain.value=.23,r.connect(i).connect(t),r.start();let a=e.createStereoPanner(),o=e.createGain();o.gain.value=0,o.connect(a).connect(t);let s=e.createBiquadFilter();s.type=`bandpass`,s.Q.value=.5;let c=e.createGain();c.gain.value=.62,r.connect(s).connect(c).connect(o);let l=e.createGain();l.gain.value=0,r.connect(l);for(let[n,r]of[[820,2.4],[2180,4.5]]){let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=n,i.Q.value=r,l.connect(i).connect(t)}let u=new Set,d=new Set;function f(n){for(let[r,i,a]of[[783.99,.048,2.4],[786.2,.021,1.9],[2097,.016,.74],[3874,.006,.28]]){let o=e.createOscillator(),s=e.createGain();o.frequency.value=r,s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(i,n+.005),s.gain.exponentialRampToValueAtTime(1e-4,n+a),o.connect(s).connect(t),o.start(n),o.stop(n+a),d.add(o),o.onended=()=>d.delete(o)}}function p(t){for(let[n,r]of[1,1.5,2,2.51,3].entries()){let i=e.createOscillator();i.frequency.value=t*r;let a=e.createGain(),s=e.currentTime+.13*n;a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.086/(n+1),s+.046),a.gain.exponentialRampToValueAtTime(1e-4,s+3.48),i.connect(a).connect(o),i.start(s),i.stop(s+3.5),u.add(i),i.onended=()=>u.delete(i)}}function m(n){for(let[r,i]of(n?[587.33,880]:[880,587.33]).entries())for(let n of[1,2.012,3.008]){let a=e.createOscillator(),o=e.createGain(),s=e.currentTime+.217*r;a.frequency.value=i*n,o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.038/(n*n),s+.023),o.gain.exponentialRampToValueAtTime(1e-4,s+1.88/n),a.connect(o).connect(t),a.start(s),a.stop(s+1.9/n),u.add(a),a.onended=()=>u.delete(a)}}let h=e.createBiquadFilter();h.type=`bandpass`,h.Q.value=8;let g=e.createGain();g.gain.value=0,r.connect(h).connect(g).connect(t);let _,v=``,y,b;function x(e){for(let t of e)t.stop();e.clear()}function S(){y=-1,b=void 0,_=void 0,v=``,x(u),x(d)}let C=e.createBiquadFilter();C.type=`lowpass`,C.Q.value=2.5;let w=e.createGain();w.gain.value=0,r.connect(C).connect(w).connect(t);function T(t,r,d=`plaza`,S=0,T=0){let ee=n.x-t.position.x,te=n.z-t.position.z,E=Math.hypot(ee,te),D=t.rotation.y,O=e.currentTime;a.pan.setTargetAtTime(.84*(ee*Math.cos(D)-te*Math.sin(D))/Math.max(1,E),O,.09);let k=d===`deck`,A=t.position.y,ne=Math.min(1,A/160),re=d===`ascent`||d===`descent`;_!==void 0&&v===d&&(d===`ascent`&&_<159.81&&A>=159.81&&m(!0),d===`descent`&&_>9.61&&A<=9.61&&m(!1)),_=A,v=d;let ie=re?Math.min(1,Math.max(0,Math.min(160.12-A,A-8.82)/7)):0;h.frequency.setTargetAtTime(81+52*ie,O,.22),g.gain.setTargetAtTime(re?.9*ie+.18:0,O,.16);let j=d===`plaza`?S:0;i.gain.setTargetAtTime(d===`plaza`?.23-.19*j:k?.15:.035,O,.23),l.gain.setTargetAtTime(.23*j,O,.18),C.frequency.setTargetAtTime((k?510:175)+110*Math.sin(O*.81)+42*Math.sin(O*2.1),O,.38);let M=d===`ascent`&&A>=160.11;w.gain.setTargetAtTime(d===`plaza`?0:k||M?.49:.2*ne,O,.24),o.gain.setTargetAtTime(d===`plaza`?(1-j)/(1+(E/23)**2):0,O,.16),b!==void 0&&T>b&&f(O),b=T;let ae=Math.floor(r/4);y===void 0&&(y=ae),ae!==y&&(ae>=0?p([220,293.66,369.99,246.94][ae]):x(u),y=ae);let oe=r<0?0:Math.sin(Math.PI*r/16);s.frequency.setTargetAtTime(920+3300*oe,O,.19),c.gain.setTargetAtTime(.53+.55*oe,O,.17)}return t.gain.setTargetAtTime(.94,e.currentTime,.08),{reset:S,update:T,dispose(){t.disconnect(),S(),r.stop()}}}function nr(){return ee(tr)}var rr=e((()=>{vt(),t()}));function ir(e,t,n,r,i){let a=r.clone().sub(n),o=n.clone().lerp(r,.5),s=lr.clone().scale(i,a.length(),i);s.applyQuaternion(new me().setFromUnitVectors(sr,a.normalize())),e.shape(s,t,o.x,o.y,o.z)}function ar(e,t,n){return new F(e*Math.cos(n),t,-e*Math.sin(n))}function J(e,t,n,r,i,a,o,s){let c=ar(n,r,i);e.shape(cr.clone().scale(a,o,s).rotateY(i+Math.PI/2),t,c.x,r,c.z)}function Y(e,t,n,r,i,a){e.shape(new L(n,n,a,144,1,!0),t,0,r,0),i<=0||(e.shape(new L(n-i,n-i,a,144,1,!0).scale(-1,1,1),t,0,r,0),e.shape(new de(n-i,n,144).rotateX(-Math.PI/2),t,0,r+a/2,0),e.shape(new de(n-i,n,144).rotateX(Math.PI/2),t,0,r-a/2,0))}function or(e,t,n,r,i=`#9bfff5`,a=`#081b27`){let o=document.createElement(`canvas`);o.width=1024,o.height=256;let s=o.getContext(`2d`);s.fillStyle=a,s.fillRect(0,0,1024,256),s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=i,s.font=`bold 47px monospace`,s.fillText(t,512,53,940),s.fillStyle=`#fff3d9`,s.shadowColor=`#ff994c`,s.shadowBlur=13,s.font=`600 116px Space, sans-serif`,s.fillText(e,512,158,930);let c=new Ee(o);return c.colorSpace=pe,c.anisotropy=4,new z(new j(n,r),new Ne({map:c}))}var sr,cr,lr,ur=e((()=>{B(),sr=new F(0,1,0),cr=new Te,lr=new L(1,1,1,8)}));function dr(e){let{skin:t,hair:n,scarf:r,act:i}=e,a=new V,o=i===`coffee`||i===`watch`,s=i===`photo`||i===`scope`||i===`watch`;a.dot(n,0,.033,-.026,.129,.148,.134),a.dot(t,0,-.008,.022,.107,.123,.106),a.shape(Z,t,0,-.018,.13,.014,.018,.013);for(let e of[-1,1]){let s=.044*e;a.shape(wr,t,.108*e,-.008,.012,.017,.037,.024),a.shape(wr,2694436,s,.006,.117,.012,.009,.006),a.shape(wr,Cr,s-.003,.009,.123,.003,.003,.002),a.box(n,s,.035,.113,.041,.008,.008,e*-.112),a.box(8796215,e*.012,-.057,.12,.027,.005,.006,e*.187),a.shape(Z,n,.096*e,.065,-.012,.033,.083,.078),o&&(a.shape(new ce(.036,.003,4,16),Sr,s,.006,.132),a.box(X,e*.089,.009,.074,.005,.006,.119)),(i===`point`||i===`map`)&&a.shape(wr,r,.118*e,-.053,.024,.01,.019,.01)}if(o&&a.box(Sr,0,.008,.132,.021,.005,.005),s)a.dot(r,0,.108,-.014,.147,.097,.148),a.tube(r,0,.083,-.012,.147,.044),a.tube(X,0,.077,-.012,.148,.011),i===`photo`&&a.shape(Z,r,0,.206,-.033,.044,.039,.044),i===`scope`&&a.shape(Z,r,0,.074,.12,.135,.012,.099);else{for(let e=-2;e<=2;e++)a.shape(Z,n,e*.036,.099-e*.008,.071,.048,.043,.041);i===`map`&&a.shape(Z,n,0,.129,-.124,.092,.096,.095),i===`point`&&(a.shape(Z,n,0,-.033,-.152,.075,.158,.079,0,.32),a.tube(r,0,.046,-.14,.079,.022))}let c=i===`point`?-.34:i===`coffee`?.29:0,l=vr(e)?.255:i===`watch`?-.19:i===`photo`?.08:0;return a.mesh(new P,!0).geometry.rotateX(l).rotateY(c).translate(0,1.57,.048)}function fr(e,t,n){let{coat:r,scarf:i,skin:a,act:o}=t,s=o===`point`||o===`coffee`,c=o===`scope`?5587257:o===`map`?3623523:2568514;for(let t of[-1,1]){let n=t*(s?.112:.143),r=t*(o===`scope`?-.084:.054),i=Q(n*.91,.475,r+.035);ir(e,c,Q(t*.099,.898,0),i,.094),e.shape(Z,c,i.x,i.y,i.z,.093,.093,.093),ir(e,c,i,Q(n,.143,r),.077),e.tube(br,n,.141,r,.085,.122),e.tube(Sr,n,.16,r,.087,.014),e.shape(Z,br,n,.077,r+.045,.091,.066,.146),e.soft(xr,n,.025,r+.046,.162,.05,.262)}if(!n){let t=s?.717:.873,n=[[.242,t],[.247,t+.035],[.201,1.06],[.23,1.28],[.194,1.37],[.08,1.404]];e.shape(new be(n.map(([e,t])=>new I(e,t)),14),r,0,0,0,1,1,.795),e.shape(Z,r,0,1.319,0,.254,.091,.164),e.box(xr,0,1.13,.18,.017,.48,.018),e.shape(Z,r,0,1.33,-.121,.196,.097,.099)}if(e.tube(a,0,1.442,.017,.072,.152),n||(e.shape(new L(.137,.153,.1,14),i,0,1.414,.012,1,1,.99,0,.073),e.box(i,-.086,1.286,.183,.075,.239,.028,-.15),e.box(Cr,-.099,1.203,.198,.077,.011,.004,-.15)),o===`scope`||o===`photo`){for(let t of[-1,1])e.box(X,t*.144,1.254,.132,.049,.265,.042,t*.125),e.box(X,t*.128,1.285,-.134,.05,.208,.067);e.soft(X,0,1.114,-.22,.327,.418,.16),e.box(xr,0,1.076,-.305,.241,.147,.038),e.box(i,0,1.11,-.327,.249,.017,.008),e.box(Sr,.078,1.104,-.333,.015,.041,.008),e.box(Cr,0,1.213,-.303,.04,.04,.008,Math.PI/4)}else e.box(X,.018,1.156,.168,.042,.573,.037,.69),e.box(X,.018,1.156,-.174,.042,.573,.037,.69),e.soft(o===`watch`?9654584:X,.203,.926,.006,.117,.229,.314),e.box(Sr,.265,.949,.014,.019,.041,.068)}function pr(e,t,n,r){e.box(X,t,n,r,.186,.096,.014),e.box(8584948,t,n,r-.008,.174,.086,.004);for(let i=0;i<9;i++){let a=.016+.012*(i*7%4),o=t+i*.016-.071;e.box(1127755,o,n-.039+a*.5,r-.011,.014,a,.002),e.box(i%3?0xffb550:0xff4e96,o,n-.04+a,r-.012,.013,.004,.002)}e.shape(wr,Cr,t+.069,n,r-.014,.011,.011,.003),e.shape(wr,Sr,t-.067,n+.022,r+.008,.016,.016,.006),e.shape(wr,X,t-.067,n+.022,r+.014,.011,.011,.003)}function mr(e,t,n,r,i){let{x:a,y:o,z:s}=i,c=t===`scope`,l=t===`coffee`,u=(e,t,n)=>Q(a+r*e,o+t,s+n);e.dot(n,a,o,s,.034,.045,.031);for(let t=0;t<4;t++){let r=.032-t*.017,i=.057-.006*Math.abs(t-1),a=c?u(.014,.012,r):u(.018,r,.009),o=c?u(.002,.065,r):u(-.009,r+.006,l?.048:.035),s=c?u(-i+.017,.102,r):u(-i,r+.007,l?.061:.018);ir(e,n,a,o,.009),ir(e,n,o,s,.008),e.dot(n,o.x,o.y,o.z,.009,.009,.009),e.dot(n,s.x,s.y,s.z,.008,.008,.008)}let d=c?u(-.053,.004,-.017):u(-.059,.023,l?-.032:-.013);ir(e,n,u(0,-.013,-.014),d,.012),e.dot(n,d.x,d.y,d.z,.012,.012,.012)}function hr(e,{act:t,coat:n,skin:r,scarf:i}){function a(a,o,s){let c=Q(a*.202,1.314,.016),l=o.clone().lerp(s,.844);mt(e,n,c,o,.081),e.shape(Z,n,c.x,c.y,c.z,.082,.082,.084),e.shape(Z,n,o.x,o.y,o.z,.079,.079,.08),mt(e,n,o,l,.067),ir(e,xr,o.clone().lerp(l,.783),l,.07),ir(e,i,o.clone().lerp(l,.8),o.clone().lerp(l,.86),.071),t===`scope`||t===`photo`||t===`map`||t===`coffee`&&a<0?mr(e,t,r,a,s):(e.shape(Z,r,s.x,s.y,s.z,.043,.051,.048),e.shape(wr,r,s.x-a*.034,s.y+.025,s.z-.012,.021,.018,.03))}let o=e=>a(e,Q(.266*e,1.097,-.042),Q(.172*e,.987,.131));if(t===`photo`){pr(e,0,1.552,.427);for(let e of[-1,1])a(e,Q(.228*e,1.277,.281),Q(.124*e,1.526,.422))}else if(t===`point`)o(-1),a(1,Q(.235,1.364,.271),Q(.21,1.477,.461)),ir(e,r,Q(.19,1.503,.469),Q(.167,1.547,.53),.014);else if(t===`scope`){for(let t of[-1,1]){let n=t*.055;a(t,Q(t*.251,1.25,.242),Q(t*.121,1.512,.283)),e.tube(X,n,1.574,.26,.052,.191,0,Math.PI/2),e.tube(Sr,n,1.574,.327,.055,.018,0,Math.PI/2),e.tube(2398639,n,1.574,.356,.044,.009,0,Math.PI/2),ir(e,X,Q(t*.122,1.427,.086),Q(t*.067,1.552,.226),.008)}e.box(X,0,1.574,.281,.166,.028,.068)}else if(t===`map`)a(1,Q(.287,1.092,.149),Q(.223,1.264,.383)),pr(e,.131,1.278,.397),a(-1,Q(-.201,1.098,.148),Q(.004,1.261,.371));else if(t===`coffee`)o(1),a(-1,Q(-.237,1.068,.064),Q(-.165,1.195,.287)),e.shape(new L(.052,.04,.139,12),Cr,-.109,1.209,.302),e.tube(X,-.109,1.278,.302,.056,.016),e.tube(0xc76538,-.109,1.212,.302,.05,.063);else for(let e of[-1,1])a(e,Q(.24*e,1.123,-.156),Q(.032*e,.986,-.254))}function gr(e){let t=new N(0),n=gt(e),r=[],i=new _e(new j(1.12,.85).rotateX(-Math.PI/2),new M({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 q;
        void main(){
          q=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 q;
        void main(){
          gl_FragColor=vec4(.003,.009,.026,.81*(1.-smoothstep(.11,1.,dot(q,q))));
        }`}),yr.length);_r.forEach((a,o)=>{let s=[2,11,15,3,4,16][o],c=n?{...a,skin:ut(s),coat:T[(o*3+2)%T.length]}:a,l=new V;fr(l,c,!!n),hr(l,c);let u=l.mesh(e,!0);u.name=`Skywalk guest · `+c.act;let d=u.geometry;n||(u.geometry=Ve([d,dr(c)]));let f=new Float32Array(u.geometry.attributes.position.count);c.act!==`photo`&&c.act!==`scope`&&f.fill(1,d.attributes.position.count),u.geometry.setAttribute(`glance`,new Oe(f,1));let{x:p,z:m}=yr[o];if(u.position.set(p,0,m),u.scale.setScalar(c.size),u.rotation.y=c.a+Math.PI/2+c.turn,n){let e=new Se,t=new Ce,i=c.act===`photo`||c.act===`scope`,a=vr(c)?.255:c.act===`watch`?-.19:c.act===`photo`?.08:0,l=c.act===`point`?-.34:c.act===`coffee`?.29:0;n.bind(`Guest`+s,t);let d=new Ce,f=[`Dock`,`Platform`,`Overshirt`,`Bomber`,`Oilskin`,`Split`][o];n.bind(f,d,dt(c.coat)),u.updateMatrix(),r.push(n=>{let r=Math.sin(n*1.57+p);e.rotation.set(a,l+(i?0:.21*Math.sin(.87*n+m)),0,`YXZ`),e.position.set(0,1.57+.008*r,.048+.006*r),e.updateMatrix(),t.multiplyMatrices(u.matrix,e.matrix),d.makeTranslation(0,.008*r,.006*r).premultiply(u.matrix)})}i.setMatrixAt(o,new Ce().makeRotationY(u.rotation.y).setPosition(p,.006,m)),u.material.onBeforeCompile=e=>{e.uniforms.guestTime=t,e.vertexShader=`uniform float guestTime; attribute float glance;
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
      `)}});for(let e of r)e(0);return n?.update(0),i.name=`Skywalk · contact shadows`,e.add(i),(e,i)=>{t.value=i?0:e;for(let e of r)e(t.value);n?.update(t.value)}}var _r,vr,yr,X,br,xr,Sr,Cr,Z,wr,Q,Tr=e((()=>{B(),Ue(),lt(),D(),ft(),Je(),h(),ur(),_r=[{a:-1.61,turn:.12,size:1.015,coat:0xc64b38,scarf:0xffae58,skin:0xc78461,hair:2630186,act:`photo`},{a:-1.565,turn:-.27,size:.958,coat:2197402,scarf:0xa5fff3,skin:0xe8af7c,hair:7685173,act:`point`},{a:.09,turn:.17,size:1.067,coat:0xb77633,scarf:6803410,skin:8867642,hair:2892068,act:`scope`},{a:1.19,turn:.73,size:.984,coat:7618430,scarf:0xff989a,skin:0xaa6d4a,hair:2235689,act:`map`},{a:1.25,turn:-.97,size:1.034,coat:4223342,scarf:0xffbb64,skin:0xd89668,hair:0xb1a092,act:`coffee`},{a:2.3,turn:-.56,size:.99,coat:3757692,scarf:0xe95d38,skin:0xecaa79,hair:3482412,act:`watch`}],vr=e=>e.act===`map`||e.act===`coffee`,yr=_r.map(e=>({...w(vr(e)?15.99:21.48,e.a),r:vr(e)?.72:.65})),X=1516342,br=1383464,xr=2307140,Sr=0x997040,Cr=0xffefcb,Z=new ye(1,8,6),wr=new ye(1,6,4),Q=(e,t,n)=>new F(e,t,n)})),Er,Dr=e((()=>{Er=`varying vec2 film;
uniform float height;
uniform sampler2D grain;
void main(){
  // Small beads catch the light while longer drops slip down the glass.
  vec2 uv=film*vec2(44.,39.);
  float slip=texture2D(grain,vec2(floor(uv.x)+.5,.5)/256.).r;
  uv.y+=height*.076*smoothstep(.82,.96,slip);
  vec2 off=vec2(texture2D(grain,(floor(uv)+.5)/256.).r,texture2D(grain,(floor(uv)+8.5)/256.).r);
  vec2 p=fract(uv)-.25-.46*off;
  p.y*=1.-.77*smoothstep(.82,.96,slip);
  float radius=.117*off.x;
  float edge=1.-smoothstep(.013,.051,abs(length(p)-radius));
  float light=.33+.55*smoothstep(-.023,.033,-p.y);
  float halo=exp(-23.*(min(film.x,1.-film.x)));
  gl_FragColor=vec4(.72,.94,1.,.018+.059*halo+.26*light*edge*smoothstep(.26,.78,off.x));
}
`}));function Or(){let e=document.createElement(`canvas`);e.width=768,e.height=384;let t=e.getContext(`2d`),n=new Ee(e);n.colorSpace=pe;let r=new Ne({map:n}),i=-1,a=!1;return{mount(e,t){let n=new j(.79,.79),i=n.attributes.uv;for(let e=0;e<i.count;e++)i.setX(e,(i.getX(e)+ +(t>0))/2);let a=new z(n,r);a.position.set(-t*.313,1.43,.117),e.add(a)},update(e,r){let o=Math.round(e/.3048);if(i!==o||a!==r){i=o,a=r,t.fillStyle=`#061721`,t.fillRect(0,0,768,384),t.fillStyle=`#8ffff2`,t.font=`bold 26px monospace`,t.textAlign=`center`,t.fillText(r?`S E A T T L E   C E N T E R`:`O B S E R V A T I O N   D E C K`,384,60),t.fillStyle=`#ffdaad`,t.shadowColor=`#ff7a20`,t.shadowBlur=13,t.font=`bold 135px Space, sans-serif`,t.fillText(String(o),277,236,296),t.font=`bold 71px Space, sans-serif`,t.fillText(`FT`,502,235),t.shadowBlur=0,t.fillStyle=`#8efeee`;for(let e of[-1,1])t.font=`bold 113px sans-serif`,t.fillText(r?`↓`:`↑`,384+e*295,228);for(let e=0;e<=52;e++){let n=e%5==0?34:16;t.fillStyle=e*10>o?`#2b5363`:`#8effef`,t.fillRect(69+e*12,307-n*.5,6,n)}n.needsUpdate=!0}}}}function kr(e){let t=new P;t.name=`Helix · observation car`,e.add(t);let n=new V,r=new V;n.box(Nr,0,-.12,0,3.05,.24,2.88),n.box(Ar,0,3.02,0,3.05,.14,2.88),n.box(Nr,0,1.48,1.42,3.02,2.98,.13);let i=new V;for(let e of[-1,1]){let t=e*1.445;n.box(Ar,t,.145,0,.17,.29,2.85),n.box(Ar,t,1.42,.975,.17,2.95,.87),n.box(Ar,t,2.84,0,.17,.28,2.85),i.box(Ar,t,-1.47,0,.12,3.02,2.84);for(let i=0;i<8;i++)n.box(jr,t*.932,1.5,i*.101+.56,.094,2.7,.019),r.box(i%4==0?Fr:3430502,e*1.296,1.53,i*.101+.56,.023,1.77,.012);n.box(Mr,t*.91,.81,0,.086,.076,2.71),r.box(Pr,t*.92,2.88,0,.1,.023,2.77),n.box(Ar,t*.96,1.42,-1.32,.117,2.94,.145),r.box(Fr,t*.91,1.48,-1.26,.021,2.69,.021),r.box(Pr,t*.94,.17,0,.021,.043,2.76),n.box(Mr,t*.94,1.43,-1.208,.036,2.84,.035),r.box(Fr,e*.81,1.44,1.344,.021,2.7,.018)}let a=i.mesh(t);a.position.y=2.94;for(let e=-8;e<=8;e++)n.box(jr,e*.158,.006,0,.008,.008,2.83),n.box(jr,e*.158,2.922,0,.068,.08,2.78);n.box(Nr,0,2.87,-1.345,2.89,.22,.14),r.box(Pr,0,2.731,-1.276,2.63,.026,.038),n.mesh(t),r.mesh(t,!0);let o=new V;o.box(Nr,0,.123,-1.345,2.89,.246,.14),o.box(Mr,0,.67,-1.255,2.62,.05,.07),o.box(Pr,0,.645,-1.236,2.61,.013,.025),o.box(Pr,0,.24,-1.247,2.6,.023,.027);let s=o.mesh(t,!0),c=new N(0),u=new z(new Te(2.85,2.64,2.76),new M({uniforms:{height:c,grain:{value:l()}},side:1,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 film;
   void main(){
     film=uv;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Er}));u.position.y=1.53,t.add(u);let d=or(`SPACE NEEDLE`,`S E A T T L E    •    1 9 6 2`,1.44,.37);d.position.set(0,1.67,1.32),d.rotation.y=Math.PI,t.add(d);let f=Or(),p=[-1,1].map(e=>{let n=new P,r=new V,i=new V;r.box(1653064,0,1.49,0,1.43,2.98,.065);for(let e=0;e<16;e++)r.box(3628138,(e-7.5)*.087,1.49,.041,.026,2.83,.017);for(let t of[-1,1]){i.box(t===e?Pr:Fr,t*.673,1.49,.066,.019,2.85,.046);let n=1.43+t*.41;r.box(Mr,-e*.297,n,.084,.816,.04,.06),i.box(Pr,-e*.297,n,.118,.816,.009,.005)}return r.box(Mr,e*.093,1.43,.083,.036,.82,.073),r.mesh(n),i.mesh(n,!0),f.mount(n,e),t.add(n),n.position.z=-1.384,n});return{cab:t,update(e,t,n,r){c.value=n,u.visible=e<1,s.position.y=-.74*Me.smoothstep(e,.2,1),s.visible=e<1,a.visible=e>0,a.scale.y=Math.max(.001,e),e>0&&f.update(n,r);for(let n=0;n<2;n++)p[n].visible=e>0&&t<1,p[n].position.x=(n?1:-1)*(.707+1.49*(1-e+t))}}}var Ar,jr,Mr,Nr,Pr,Fr,Ir=e((()=>{B(),Je(),ur(),d(),Dr(),Ar=665912,jr=5932947,Mr=0xe6a163,Nr=463647,Pr=0xffc478,Fr=7340010})),Lr,Rr=e((()=>{Lr=`varying vec4 screen;
varying vec3 p;
uniform sampler2D reflection,grain;
uniform float time;
float tex(vec2 q){return texture2D(grain,q/256.).r;}
float mark(float t,float s){
 float a=max(.0003,fwidth(t)*.61);
 return 1.-smoothstep(s-a,s+a,abs(t));
}
void main(){
 vec2 q=p.xz;
 float r=length(q);
 float angle=atan(q.y,q.x);
 float rotation=angle/6.283185307;
 vec2 block=vec2(rotation*128.,(r-16.)*2.);
 block.x+=.5*mod(floor(block.y),2.);
 float speck=tex(q*181.);
 float fleck=tex(q*6.2);
 float puddle=tex(q*.97)+.34*fleck;
 float exposed=smoothstep(17.8,19.,r);
 // The inner edge stays polished under cover. The outer courses catch
 // blown rain and the warm reflections of the recessed glass lights.
 float stone=tex(vec2(mod(floor(block.x),128.),floor(block.y))+.5);
 vec2 joints=abs(fract(block+.5)-.5)*vec2(r*.049087,.5);
 float cut=min(joints.x,joints.y)+.003*(fleck-.5);
 float seam=mark(cut,.004);
 float bevel=(1.-smoothstep(.004,.015,cut))*(1.-smoothstep(.005,.026,fwidth(cut)));
 float wet=.16+.84*smoothstep(.35,.85,puddle+.14*(.5-stone)+.09*bevel)*(.64+.36*exposed);
 vec3 rock=mix(vec3(.023,.057,.083),vec3(.055,.086,.107),stone);
 rock+=vec3(.052,.069,.08)*bevel;
 rock*= (.55+.8*speck)*(1.-.62*wet);
 vec2 rain=q*1.9;
 vec2 cell=floor(rain);
 float phase=tex(cell+.5);
 vec2 impact=fract(rain)-.5-.39*(fract(phase*vec2(37.,71.))-.5);
 float age=fract(time*.91+phase*23.4);
 float rings=mark(length(impact)-age*.71,.009)
   *max(0.,1.-age*2.44)*exposed*(.23+.67*wet);
 vec2 warp=vec2(tex(q*vec2(78.,178.)),tex(q*vec2(47.,91.)))-.5;
 warp+=(fleck-.5)*.25;
 vec2 uv=screen.xy/screen.w*vec2(.5,-.5)+.5;
 vec2 rough=(warp*(1.17-.93*wet)+1.28*impact*rings)*vec2(.022,.068);
 vec3 image=texture2D(reflection,uv+rough).rgb*.59;
 image+=texture2D(reflection,uv-rough*.8).rgb*.41;
 float fresnel=1.-normalize(cameraPosition-p).y;
 vec3 color=rock+image*(.14+wet*.63)*(.32+.73*fresnel);
 color*=1.-.69*seam;
 // Sunburst bearing scale, inlaid in the edge of the walking band.
 float minor=abs(fract(rotation*360.+.5)-.5);
 float major=abs(fract(rotation*36.+.5)-.5);
 float tick=mark(minor,.024)*mark(r-20.65,.09);
 tick+=mark(major,.009)*mark(r-20.56,.178);
 float inset=mark(r-20.8,.012)+mark(r-20.83,.004)+mark(r-16.32,.018);
 float compass=mark(fract(rotation*8.+.5)-.5,.0019)*mark(r-20.28,.105);
 color=mix(color,vec3(.44,.232,.097)*(.66+.39*speck),clamp(tick+inset,0.,1.));
 color+=vec3(.09,.71,.72)*compass;
 float edge=abs(21.98-r);
 float foot=abs(15.53-r);
 color+=vec3(.88,.345,.095)*(.82*exp(-4.5*edge)+.47*exp(-2.7*foot))*(.49+speck*.63+puddle*.29+wet*.19);
 color+=vec3(.062,.106,.147)*rings;
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}
`}));function zr(){let e=12.2,t=1.59,n=Math.asin(t/e),r=new se;r.absarc(0,0,22.12,0,2*Math.PI,!1);let i=new we;return i.absarc(0,0,e,n,2*Math.PI-n,!1),i.lineTo(15.5,-1.59),i.lineTo(15.5,t),i.closePath(),r.holes.push(i),new ue(r,80).rotateX(-Math.PI/2).rotateY(_)}function Br(e,t,n,r){let i=new Pe(1,1);r.addEventListener(`abort`,()=>i.dispose(),{once:!0});let a=new Re,o=new N(0),s=new z(zr(),new M({uniforms:{time:o,grain:{value:l()},reflection:{value:i.texture}},vertexShader:`
         varying vec4 screen;
         varying vec3 p;
         void main(){
           p=(modelMatrix*vec4(position,1.)).xyz;
           screen=projectionMatrix*viewMatrix*vec4(p,1.);
           gl_Position=screen;
         }`,fragmentShader:Lr}));s.name=`Rain on the brass compass`,t.add(s);let c=e.getObjectByName(`rain`),u=-1/0;function d(t,n,r){let a=t.getRenderTarget();try{return t.setRenderTarget(i),t.compileAsync(r,n,e)}finally{t.setRenderTarget(a)}}function f(t,r,l,d){if(o.value=d,r.rotation.x>=Me.degToRad(r.fov*.5)){u=-1/0;return}if(!l&&d>=u&&d-u<.12)return;u=d;let{width:f,height:p}=t.domElement,m=Math.min(.64,(n?550:840)/Math.max(f,p));i.setSize(Math.max(1,Math.floor(f*m)),Math.max(1,Math.floor(p*m))),a.copy(r),a.position.y=2*y-r.position.y,a.rotation.x*=-1;let h=t.getRenderTarget(),g=c.visible;s.visible=c.visible=!1,t.setRenderTarget(i);try{t.render(e,a)}finally{t.setRenderTarget(h),s.visible=!0,c.visible=g}}return{prepare:d,reflect:f}}var Vr=e((()=>{B(),d(),h(),Rr()}));function Hr(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.scale(.5,.5);let r=Wr.map((e,t)=>{let r=_+Ur*e/32,i=t%2==1,a=i?`#ffc399`:`#70fff4`,o=t%4,s=Math.floor(t/4);n.save(),n.translate(o*512,s*1024),n.fillStyle=`#05131d`,n.fillRect(0,0,512,1024),n.textAlign=`center`,n.fillStyle=a,n.font=`600 26px Plex, monospace`,n.fillText(`S P A C E   N E E D L E`,256,79);let c=n.createRadialGradient(256,366,2,256,366,222);c.addColorStop(0,i?`#ce6440`:`#148e97`),c.addColorStop(.94,`#091c27`),n.fillStyle=c,n.beginPath(),n.arc(256,366,208,0,Ur),n.fill(),n.save(),n.translate(256,366);for(let e=0;e<120;e++)n.rotate(Ur/120),n.fillStyle=e%10?`#477080`:a,n.fillRect(-1.5,197,3,e%10?8:18);n.rotate(-r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-191),n.lineTo(13,-163),n.lineTo(-13,-163),n.fill(),n.restore();for(let e=0;e<22;e++){n.beginPath();let r=e/22;for(let i=0;i<333;i++){let a=(i-166)/166,o=401-145*(Math.max(0,1-Math.abs(a-.22*Math.sin(t))*(2.2-r))*(.88+.05*Math.sin(t*7+a*11)+.04*Math.sin(t+a*24)))*(1-r)+35*Math.sin(a*7+.71*t)*(1-r)**2;n.lineTo(90+i,o+4.6*e)}n.strokeStyle=a,n.lineWidth=1.8,n.globalAlpha=1-.64*r,n.stroke()}n.globalAlpha=1;let l=Math.round((-r*360/Ur+360)%360),u=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`][Math.round(l/45)%8];n.fillStyle=`#fff2cf`,n.font=`bold 55px Space, sans-serif`,n.fillText(u+`   /   `+String(l).padStart(3,`0`)+`°`,256,677),n.fillStyle=a,n.fillRect(49,746,414,3),n.font=`bold 54px Space, sans-serif`,n.fillText(e<16?`←  Plaza lift`:`Plaza lift  →`,256,858,428),n.font=`600 32px Plex, monospace`,n.fillText(Math.round(Math.min(e,32-e)*Ur*S/32)+` m`,256,940),n.restore();let d=new j(1.06,2.12),f=d.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,(o+.01+f.getX(e)*.98)/4,1-(s+.01+(1-f.getY(e))*.98)/2);let p=ar(15.32,1.99,r);return d.rotateY(r+Math.PI/2).translate(p.x,p.y,p.z)}),i=new Ee(t);i.colorSpace=pe,i.anisotropy=4;let a=new z(Ve(r),new Ne({map:i}));a.name=`View bearings and the shortest walk to the plaza lift`,e.add(a)}var Ur,Wr,Gr=e((()=>{B(),Ue(),h(),ur(),Ur=Math.PI*2,Wr=[2,6,10,14,18,22,26,30]}));function Kr(e){let t=new P;t.name=`Skywalk · 520 ft`,t.position.y=y,e.add(t);let n=new V,r=new V,i=new Ke;Y(n,Jr,22.205,-.04,.16,.11),Y(r,Xr,22.04,.039,.085,.036),Y(n,$,22.08,.085,.17,.048);for(let e=0;e<52;e++){let t=_+$r*(e+.5)/52,a=ar(22.02,.095,t),o=ar(22.75,2.18,t);ir(n,Yr,a,o,.015),J(n,Jr,22.02,.215,t,.11,.29,.14),J(r,Xr,21.93,.2,t,.054,.156,.024),J(n,$,22.25,.685,t,.096,.15,.146),J(r,Xr,22.166,.716,t,.04,.051,.02),J(n,Jr,22.73,2.148,t,.06,.058,.067),J(n,Yr,22.714,2.157,t,.025,.024,.076),e%2==0&&i.add(a.x,.15,a.z,Qr,.78)}Y(n,$,22.28,.716,.108,.052),Y(n,qr,22.26,.684,.075,.019),Y(r,Qr,22.211,.678,.022,.011),Y(r,0xd7ae7c,22.176,.734,.008,.007),Y(n,4619917,22.75,2.177,.018,.007);let a=new z(new L(22.75,22.02,2.085,52,1,!0,_+Math.PI/2+Math.PI/52),new ke({color:6473706,transparent:!0,opacity:.062,side:2,depthWrite:!1,specular:0xd8fafc,shininess:44}));a.position.y=1.1375,t.add(a);let o=new V;J(o,Jr,15.4,-.014,_,3.24,.04,.43);for(let e of[15.34,15.41,15.48])J(o,$,e,.008,_,3.14,.005,.016);let s=o.mesh(t),c=new P;t.add(c);let l=or(`SKY LIFT`,`S P A C E    N E E D L E`,3.56,.86);l.position.copy(ar(15.65,3.26,_)),l.rotation.y=_+Math.PI/2,t.add(l);let u=new V,d=new V,f=or(`↓  Plaza`,`G R O U N D   L E V E L`,1.66,.424);f.position.copy(ar(15.295,1.64,_)),f.rotation.y=_+Math.PI/2,c.add(f);for(let e of[-1,1]){J(u,Jr,15.04,1.44,_+e*.051,1.6,2.88,.2);for(let t=0;t<12;t++)J(u,2311e3,15.166,1.47,_+e*(.007+t*.0077),.043,2.79,.046);J(d,Zr,15.209,1.41,_+e*.004,.013,2.74,.025),J(d,Xr,15.264,1.64+e*.222,_,1.72,.009,.018),J(u,qr,15.23,.13,_+e*.049,1.52,.26,.1),J(d,Qr,15.29,.132,_+e*.049,1.39,.024,.016),J(n,$,15.22,1.6,_+e*.112,.18,3.2,.63),J(r,Zr,15.58,1.54,_+e*.112,.073,3.08,.06)}J(u,$,15.2,1.64,_,1.79,.516,.118),u.mesh(c),d.mesh(c,!0),Hr(t);for(let e=0;e<32;e++){let t=_+(e+.5)*$r/32;if(J(n,$,15.15,1.875,t,.17,3.75,.35),J(r,Qr,15.345,2.05,t,.035,2.42,.03),e===0)continue;let a=t-Math.PI/32,o=Wr.includes(e);J(n,qr,13.93,1.86,a,2.85,3.74,.14),J(n,Jr,14.48,2,t,.2,2.91,1.32),J(r,e%3==1?1524565:6172702,14.02,1.87,a,2.64,2.94,.021),J(n,$,14.47,.706,a,2.89,.11,1.64);for(let t=0;t<10;t++){let i=a+(t-4.5)*.0176;J(n,5583909,14.11,1.96,i,.041,2.8,.097),t%2==0&&J(r,e%3==1?5088163:0xb86533,14.175,1.94,i,.012,2.8,.01)}o&&(J(n,$,15.21,1.99,a,1.16,2.23,.12),J(n,qr,15.262,1.99,a,1.1,2.18,.093),J(n,Jr,15.11,2,a,.24,2.9,.21));for(let t of[-1,1]){let o=a+t*.068,s=.68+.17*Math.cos(a*3+t),c=ar(14.55,3.35,o);n.tube($,c.x,3.35-s*.5,c.z,.028,s);let l=3.26-s;r.tube(e%3==1?7794145:0xffb264,c.x,l,c.z,.139,.396);for(let e of[-1,1])n.tube($,c.x,l+e*.22,c.z,.154,.049);i.add(c.x,l,c.z,e%3==1?5688519:0xff9051,.59),J(n,Jr,15.17,2.01,o,.043,2.65,.065)}J(n,Jr,15.24,.718,a,3.015,.099,.371),J(r,Qr,15.208,3.21,a,2.84,.022,.076),J(r,Xr,15.448,.681,a,2.93,.014,.016),J(n,qr,15.23,.34,a,3.02,.68,.49),J(r,Xr,15.49,.185,a,2.46,.044,.04),J(n,$,15.23,3.53,a,3.02,.4,.49)}let p=new z(new L(15.09,15.09,2.63,62,1,!0,_+Math.PI/2+Math.PI/32,$r-$r/32),new ke({color:3037301,specular:5470852,shininess:28,opacity:.265,transparent:!0,depthWrite:!1}));p.position.y=2.009,t.add(p),Y(n,Jr,17.6,3.99,6,.39),Y(r,Xr,17.615,3.93,.03,.043),Y(r,Qr,17.34,3.78,.14,.036),Y(r,Zr,15.68,3.75,.045,.06);for(let e=0;e<144;e++){let t=e*$r/144;J(n,$,16.45,3.731,t,.065,.098,1.89),e%6==0&&J(r,Xr,16.45,3.65,t,.046,.069,1.82)}return n.mesh(t),r.mesh(t,!0),i.attach(t),{deck:t,closed:c,threshold:s}}var qr,$,Jr,Yr,Xr,Zr,Qr,$r,ei=e((()=>{B(),Gr(),Je(),He(),h(),ur(),qr=530984,$=0xb47b53,Jr=4284532,Yr=0xafd0d0,Xr=0xffddaa,Zr=6026741,Qr=0xff9d48,$r=Math.PI*2}));e((()=>{}));function ti(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r),a=(n*e.x+r*e.z)/i,o=e.x**2+e.z**2-a**2;if(a<0&&o<15.6**2)return!1;let s=Math.sqrt(484-o)-a;return 1.62+(t.y-e.y)*s/i>.12}function ni({train:e,boat:t,downtown:n},r,i){let a=document.querySelector(`#landmarks`),o=document.querySelector(`#sky-pins`),s=!1;function l(){!document.body.classList.contains(`on-deck`)||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`)||(s=!s,a.setAttribute(`aria-pressed`,String(s)),o.hidden=!s,r())}c(a,l,i),window.addEventListener(`keydown`,e=>{e.code!==`KeyL`||e.ctrlKey||e.altKey||e.metaKey||e.repeat||l()},{signal:i}),i.addEventListener(`abort`,()=>{a.setAttribute(`aria-pressed`,`false`),o.replaceChildren()},{once:!0});function u(e,t){let n=document.createElement(`span`);return n.textContent=e,n.hidden=!0,o.append(n),{label:n,anchor:t,halfWidth:Math.ceil(10+e.length*3.6)}}o.hidden=!0;let d=[u(`Great Wheel`,new F(-765,39,245)),u(`Downtown`,n),u(`Monorail`,e),u(`Mount Rainier`,new F(-1790,385,540)),u(`Elliott Bay ferry`,t),u(`MoPOP`,new F(80,25,63)),u(`Aurora Fountain`,new F(48,2,-30)),u(`Glasshouse`,new F(6,10,-68))],f=new F,p=[];return e=>{if(!s)return;p.length=0;let t=innerWidth,n=innerHeight,r=n<530?20:36;for(let{label:i,anchor:a,halfWidth:o}of d){let s=f.copy(a).project(e),c=Math.round((s.x+1)*.5*t),l=Math.round((1-s.y)*.5*n),u=s.z<1&&s.z>0&&c>o&&c<t-o&&l>r+94&&l<n-56&&(c>236||l>r+153)&&ti(e.position,a)&&!p.some(e=>Math.abs(e.x-c)<o+e.w&&Math.abs(e.y-l)<r+30);if(i.hidden===u&&(i.hidden=!u),!u)continue;p.push({x:c,y:l,w:o});let d=`translate3d(`+c+`px,`+l+`px,0) translate(-50%,-100%)`;i.style.transform!==d&&(i.style.transform=d)}}}var ri=e((()=>{B(),u()})),ii,ai=e((()=>{ii=`varying vec2 local;
varying vec3 tint;
varying float seed;
uniform float time;
uniform sampler2D grain;
float field(vec2 v) {
  vec2 u=fract(v);
  return texture2D(grain,(floor(v)+u*u*(3.-2.*u)+.5)/256.).r;
}
void main(){
  float d=dot(local,local);
  float gate=1.-smoothstep(.012,.245,d);
  if(gate<.004)discard;
  vec2 v=local*vec2(5.,2.)+vec2(seed*.8,seed*3.);
  v.x-=time*(.024+.015*cos(seed));
  v.y+=time*.014;
  float a=field(v);
  vec2 v2=mat2(1.73,1.26,-1.26,1.73)*v+vec2(12.,4.);
  float b=field(v2+vec2(time*.021,0.));
  float c=field(v*5.58+b*1.57);
  float n=.48*a+.29*b+.16*c+.07*field(v2*6.4-a*2.2);
  float density=smoothstep(.31,.72,n);
  vec3 light=mix(tint,tint+vec3(.14,.16,.15),n*.76);
  gl_FragColor=vec4(light,gate*(.08+.75*density));
}
`}));function oi(e){let t=new P;return t.name=`Seattle Center · upper air lanes`,e.add(t),ct(t,{taxis:[{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:.79,bank:.092},{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:3.68,bank:.092},{x:0,y:137,z:0,rx:85,rz:96,rate:-.171,phase:2.14,bank:.11}],ferry:{x:0,y:183,z:0,rx:108,rz:102,rate:-.087,phase:1.42,bank:.064},couriers:[{x:0,y:154,z:0,rx:56,rz:48,rate:-.123,phase:3.37,bank:.11},{x:0,y:151,z:0,rx:52,rz:46,rate:-.159,phase:.98,bank:.12}]})}function si(e,t){let n=[[-170,52,96,146,49,4165801],[-194,93,132,116,44,9060959],[-270,78,244,305,72,2590874],[-310,49,291,211,56,0xc95b47],[-368,89,359,239,93,0xa94a49],[-573,142,267,266,92,3767452],[-500,61,248,327,99,3381657],[-295,52,2,209,61,2656940],[-460,69,84,231,77,2596279],[-587,56,161,184,48,0xaf4851],[-730,46,447,285,116,7098762],[-895,151,612,479,113,9976930],[-466,126,744,556,132,3702174],[-101,73,366,325,92,7422615],[-56,84,158,138,57,8549271],[-1307,193,335,882,148,5535894],[-1445,187,486,746,126,7357530],[-1530,153,255,1200,146,3561328],[-1320,32,-312,441,119,9852492],[-1044,53,-640,619,103,4951457],[-160,52,-208,186,46,3764621],[-65,45,-232,173,58,9979768],[156,56,-261,263,57,4100525],[172,64,-116,162,51,9065832],[258,32,154,187,91,4357288],[404,81,79,329,67,0xc24753],[369,53,-227,411,91,4750241],[649,65,-88,311,73,8469304],[227,67,372,391,93,3702428],[113,49,220,174,56,6699371],[106,61,387,281,77,0xb65155],[446,63,441,386,104,3176614],[322,54,-428,382,96,8412732]],r=new _e(new j,new M({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`
     varying vec2 local;
     varying vec3 tint;
     varying float seed;
     void main(){
       vec4 center=instanceMatrix[3];
       vec2 size=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
       vec4 pos=modelViewMatrix*center;
       pos.xy+=size*position.xy;
       local=position.xy;
       seed=dot(center.xyz,vec3(.03,.014,.071));
       tint=instanceColor;
       gl_Position=projectionMatrix*pos;
     }`,fragmentShader:ii}),n.length),i=new Ce,a=new xe;n.forEach(([e,t,n,o,s,c],l)=>{r.setMatrixAt(l,i.makeScale(o,s,1).setPosition(e,t,n)),r.setColorAt(l,a.setHex(c))}),r.name=`Mist over the avenues`,e.add(r)}var ci=e((()=>{B(),st(),ai()}));function li(e,t,n,r){let i=e=>n+e*r;function a(t,n,a,o,s,c,l){e.box(t,i((n+o)/2),(a+s)/2*r,c,l,Math.hypot(o-n,s-a)*r,l,Math.atan2(n-o,s-a))}for(let t of[-1,1]){let n=t*9,r=t>0?gi:hi;for(let t of[-1,1])e.box(hi,i(t*19),2,n,9,4,4),a(r,t*19,2,t*12,39,n,3.6);a(r,-18,17,18,17,n,2.4),a(r,-14,39,9,74,n,2.7),a(r,12,39,9,74,n,2.7),a(hi,-31,39,9,74,n,1.7),a(r,9,74,63,39,n,1.55),a(hi,9,74,37,39,n,1.35),a(r,-33,39,68,39,n,3.8);for(let e of[43,54])a(hi,e,39,e,18,n*.5,1.4)}e.box(hi,i(9),74*r,0,5,4,22),e.box(5847107,i(-24),43*r,0,15,9,18),e.box(0xb5714b,i(-24),44*r,9,12,2,1.5),e.box(gi,i(48.5),39*r,0,14,5,20),e.box(0xca7742,i(48.5),18*r,0,14,3,11);for(let n of[-15,4,23,42,61])e.box(0xff8642,i(n),39*r,11.5,12*r,1.5,1.5),t.add(i(n),39*r,13,0xb33420,4.8,1.7);t.add(i(9),74*r+2,12,di,13),t.add(i(68),39*r,12,di,8),t.add(i(-31),40*r,12,fi,7),t.add(i(48.5),36*r,11,fi,8)}function ui(e){let t=new P;t.position.set(-1340,-13,0),t.rotation.y=Math.PI/2,e.add(t);let n=new V,r=new Ke;n.box(mi,358,-3,-156,432,6,272),n.box(2111305,350,-3,-348,296,6,112);for(let[e,t]of[[260,.93],[390,1.06],[490,.79]]){n.box(2241608,e-5,-3,0,75,6,40),li(n,r,e,t),r.add(e,5,21,fi,11,1.5);for(let t of[-1,1])n.box(3426394,e+t*21,4,17,1.7,8,1.7),r.add(e+t*21,8,18,fi,7)}let i=[2642021,7683639,5857643,3421766];for(let e=0;e<24;e++){let t=162+17*e;for(let r=0;r<3;r++){let a=(1+(e*7+r*3)%4)*3;n.box(i[(e+r*3)%4],t,a/2,-38-14*r,15,a,11)}e%4==1&&(n.box(2309200,t,7,-138,60,14,77),n.box(9729113,t,9,-99,47,2.6,2),r.add(t,10,-96,fi,9,1.7)),e%3&&r.add(t,3,-18,e%5?fi:pi,6.5)}for(let[e,t,i]of[[235,20,90],[447,-20,70]]){n.box(mi,e,-.8,(i+t)/2,10,1.6,i-t);for(let a=i;a>t;a-=16)n.box(3492187,e,-1.7,a,4,8,4),r.add(e,3,a,a===i?pi:fi,a===i?9:5)}let a=n.mesh(t,!0);a.name=`Elliott Bay · container terminal`,r.attach(t)}var di,fi,pi,mi,hi,gi,_i=e((()=>{B(),He(),Je(),di=0xff3026,fi=0xffaa49,pi=8709375,mi=1453633,hi=7617862,gi=0xfd6543})),vi,yi=e((()=>{vi=`varying vec3 p;
varying vec3 face;

float fleck(vec2 point){
  vec3 cell=fract(point.xyx*vec3(.1031,.103,.0973));
  cell+=dot(cell,cell.yzx+33.33);
  return fract((cell.x+cell.y)*cell.z);
}

float drift(vec2 point){
  vec2 i=floor(point),f=fract(point);
  f=f*f*(3.-2.*f);
  return mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),
             mix(fleck(i+vec2(0.,1.)),fleck(i+vec2(1.)),f.x),f.y);
}

void main(){
  // Stretch fine wind streaks down each face of the mountain.
  vec3 n=normalize(face);
  vec2 uv=vec2(atan(p.x,p.z+.0001)*31.,length(p.xz)*.028);
  float ice=drift(uv)+.45*drift(uv*2.2+4.)+.22*drift(uv*4.9);
  float cover=smoothstep(200.,380.,p.y);
  float slope=n.y+.44*cover+.62*(ice-.84);
  float snow=smoothstep(.6,.82,slope);
  float light=dot(n,normalize(vec3(1.,.52,-.20)));
  float glow=smoothstep(-.34,1.,light+.31*(ice-.84));
  vec3 rock=mix(vec3(.061,.16,.26),vec3(.2,.38,.55),glow);
  vec3 frost=mix(vec3(.19,.38,.59),vec3(.74,.90,1.),glow);
  vec3 rgb=mix(rock,frost,snow);
  rgb+=vec3(.195,.14,.09)*smoothstep(355.,384.,p.y)*(.37+.63*glow);

  // Low banks of vapor pick up the horizon color. Vary their height
  // along the ridges so there is no straight edge below the snow line.
  vec2 bank=vec2(p.x*.009+p.z*.001,p.y*.071);
  float mist=drift(bank)+.4*drift(2.3*bank);
  float level=p.y-38.*(mist-.7);
  vec3 haze=vec3(.094,.259,.353);
  rgb=mix(haze,rgb,smoothstep(194.,372.,level));
  rgb+=vec3(.09,.16,.21)*smoothstep(.64,1.32,mist)*(1.-smoothstep(218.,275.,p.y));
  gl_FragColor=vec4(rgb,smoothstep(139.,190.,level));
}
`}));function bi(){let e=[0,385,0],t=[],{lerp:n,smoothstep:r}=Me,{sin:i,cos:a}=Math,o=2099,s=1;for(let c=1;c<=112;c++){let l=426*c/112;for(;Si[s][0]<l;)s++;let u=Si[s-1],d=Si[s],f=(l-u[0])/(d[0]-u[0]),p=n(u[1],d[1],f),m=n(u[2],d[2],f),h=r(l,16,93)*(1-r(l,235,426)),g=e.length/3;for(let s=0;s<208;s++){let u=s*2*Math.PI/208,d=i(u),f=a(u),_=n(p,m,r(d,-.9,.9)),v=u+.15*i(3*u-l*.014)+.032*i(5*u+l*.042),y=1-Math.abs(i(10*v+.9*i(3*v)))**.7,b=12*a(6*v+1)+6*i(13*v-.02*l)+4*i(24*v+.035*l);o=Math.imul(o,1664525)+0x3c6ef35f>>>0;let x=2.7*(o/4294967296-.5),S=2.3*i(45*v+l*.17)+1.5*i(59*v-l*.3)+x,C=_+h*(.68*b+16*y-9+S);e.push(d*l,C,f*l);let w=g+s,T=g+(s+1)%208;c===1?t.push(0,w,T):t.push(w-208,w,T,T,T-208,w-208)}}let c=new Fe;return c.setAttribute(`position`,new R(e,3)),c.setIndex(t),c.computeVertexNormals(),c}function xi(e){let t=new z(bi(),new M({transparent:!0,vertexShader:`
        varying vec3 p;
        varying vec3 face;
        void main(){
          p=position;
          face=normal;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:vi}));t.name=`Mount Rainier`,t.position.set(-1790,0,540),t.rotation.y=Math.atan2(1790,-540),e.add(t)}var Si,Ci=e((()=>{B(),yi(),Si=[[0,385,385],[14,379,383],[28,381,374],[44,371,370],[61,356,358],[75,343,351],[86,341,352],[104,328,345],[124,308,331],[139,305,310],[165,279,293],[191,267,273],[213,248,271],[228,250,263],[253,239,238],[287,217,231],[320,206,203],[352,185,201],[398,153,167],[426,70,70]]})),wi,Ti=e((()=>{wi=`uniform float time;
varying vec3 world;
varying vec3 normalSide;
varying vec2 dim;
varying vec2 localUv;
flat varying vec3 palette;
float random(vec2 p){
 vec3 n=fract(p.xyx*vec3(.1423,.1937,.097));
 n+=dot(n,n.yzx+22.4);
 return fract((n.x+n.y)*n.z);
}
float band(float d,float r){
 float aa=max(fwidth(d)*.45,.002);
 return 1.-smoothstep(r-aa,r+aa,abs(d));
}
void main(){
 float style=palette.x;
 float seed=palette.z;
 float tone=palette.y;
 float distanceToEye=length(world-cameraPosition);
 float front=.5+.5*dot(normalSide,vec3(-.22,.77,.53));
 vec3 neon=mix(vec3(.035,.64,.98),vec3(.11,1.,.84),step(.18,tone));
 if(tone>.41)neon=vec3(1.,.49,.14);
 if(tone>.66)neon=vec3(.97,.088,.16);
 if(tone>.76)neon=vec3(.42,.32,1.);
 if(tone>.87)neon=vec3(.77,.81,.92);
 vec3 color=mix(vec3(.001,.003,.009),vec3(.011,.033,.055),front);
 vec2 wall=localUv*dim;
 if(style>.95){
    color=neon*(.79+.24*seed+.16*sin(time*.93+seed*140.));
 } else if(normalSide.y > .75){
    // Rooftop ventilation, parapet and landing pads.
    vec2 edge=min(wall,dim-wall);
    color*=.53+.32*seed;
    float tile=random(floor(wall/vec2(1.,4.))+seed*37.);
    color+=vec3(.004,.011,.019)*tile;
    color+=neon*(.15*band(min(edge.x,edge.y)-1.,.17)+.078*band(length(wall-.5*dim)-4.1,.17));
 }else if(style<.5){
    vec2 count=max(vec2(1.),floor(dim/vec2(1.44+.83*seed,2.76+seed*.59)));
    vec2 st=localUv*count;
    vec2 cell=floor(st);
    vec2 uv=abs(fract(st)-.5);
    vec2 aa=clamp(fwidth(st),.012,.9);
    float row=random(vec2(cell.y,seed*355.));
    float office=random(floor(cell/vec2(4.,1.))+seed*369.);
    float room=random(cell+seed*304.);
    float on=smoothstep(.50,.71,.28*row+.56*office+.16*room);
    float edge=min(wall.x,dim.x-wall.x);
    float upper=dim.y-wall.y;
    vec2 lit=1.-smoothstep(vec2(.321,.228)-aa*.55,vec2(.321,.228)+aa*.55,uv);
    vec3 shade=mix(vec3(.21,.65,.97),vec3(1.,.61,.29),step(.41,random(floor(cell/vec2(6.,1.))+seed*811.)));
    float strip=.43+.57*smoothstep(.05,.26,uv.x);
    float window=lit.x*lit.y*(.43+.74*room)*strip;
    color+=vec3(.004,.023,.044)*sin(world.y*.17+world.z*.074+seed*41.)*.27;
    vec3 view=normalize(world-cameraPosition);
    vec2 behind=fract(st)+.21*vec2(dot(view,vec3(normalSide.z,0.,-normalSide.x)),view.y);
    float roomDepth=1.-smoothstep(.18,.61,max(aa.x,aa.y));
    float blind=(1.-smoothstep(.21,.26,abs(behind.x-.5)))*smoothstep(.3,.4,behind.y);
    float ceiling=1.-smoothstep(.019,.043+aa.y,abs(behind.y-.666));
    window*=1.+roomDepth*(.39*ceiling+.29*blind-.32);
    color+=shade*(.027+1.16*window)*on*(.53+seed);
    vec3 reflected=reflect(view,normalSide);
    float shine=pow(.5+.5*sin(reflected.x*24.+reflected.z*8.+seed*5.),4.);
    color+=vec3(.004,.026,.037)*shine*lit.x*lit.y*(1.-on);
    color+=neon*(.15*exp(-edge*.49)+.26*exp(-upper*.76));
    color+=neon*.33*step(.51,seed)*band(edge-.52,.16);
    if(style>.05){
      float ribs=band(fract(st.x*.25)-.5,.03);
      color*=.47+.53*sin(st.y*.27)*sin(st.y*.27);
      float spine=smoothstep(.2,.42,abs(localUv.x-.5))*smoothstep(.61,.99,localUv.y);
      color+=neon*(spine*.82+.09*exp(-.085*edge));
      color+=neon*(.22*ribs+.52*band(fract(st.y*.125)-.5,.037));
    }
 } else color*=.38;
 float fog=1.-exp(-distanceToEye*.00094);
 float base=exp(-max(0.,world.y)*.020);
 vec3 air=mix(vec3(.002,.014,.026),vec3(.006,.052,.086),base);
 color=mix(color,air,.50*fog+.11*base);
 color=mix(color,vec3(.007,.024,.041),smoothstep(1090.,1950.,distanceToEye)*.74);
 gl_FragColor=vec4(max(vec3(0.),color),1.);
 #include <colorspace_fragment>
}
`}));function Ei(){let e=new Di,t=21201,n=()=>((t=Math.imul(t,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let t=-35;t<37;t++)for(let r=-35;r<38;r++){let i=t*45+22.5,a=r*45-2.5,o=Math.hypot(i,a),s=i*.78+a+346;if(s<44||o>1640||Math.abs(i)<118&&Math.abs(a)<110||i<=105&&i>-462&&Math.abs(a-65)<32||o<350&&Math.abs(i)>120&&Math.abs(a)>120&&n()<.24)continue;let c=Math.max(0,1-Math.hypot(i+637,a-591)/653),l=Math.max(0,1-Math.hypot(i-10,a-550)/389),u=5+n()**1.6*(28+c*181+l*137+54*Math.max(0,1-o/800));s<84&&(u=Math.min(18,u)),i<0&&Math.abs(a+.32*i)<30&&(u=Math.min(u,Math.max(9,125-.16*o))),o>1150&&(u*=.43);let d=15+n()*17,f=14+n()*17,p=n(),m=n(),h=o<650&&m>.97;e.add(i,u/2,a,d,u,f,0,p,m,h),o<998&&(e.add(i,u+.8,a,d+.29,1.67,f+.25,.7,p,m,h),e.add(i+2,u+3,a,d*.38,3.2,f*.51,.7,p,m,h),(u>66||n()<.15)&&e.add(i,u+1.58,a,d+.42,.48,f+.41,1,p,m,h),u>92&&(e.add(i,u+8,a,.93,12,.93,.6,p,m),e.light(i,u+14,a,0xff1824,16)));for(let t=0;t<4;t++)e.light(i-20,4,a-21+t*11,t%3?0xff9950:0xffe5bd,4+n()*5),e.light(i+16-t*11,5,a-21,t%2?9956351:0xff6437,4+n()*5);if(!(u<80))for(let t=0;t<5;t++)e.light(i+d*(n()-.5),u+2,a-f/2,0xa3e5ff,6.5)}return e}var Di,Oi=e((()=>{B(),Ti(),Di=class{windows=[];drums=[];points=[];colors=[];radii=[];tint=new xe;add(e,t,n,r,i,a,o,s,c,l=!1){(l?this.drums:this.windows).push(e,t,n,r,i,a,o,s,c)}light(e,t,n,r,i){this.points.push(e,t,n),this.radii.push(i);let a=this.tint.setHex(r);this.colors.push(a.r,a.g,a.b)}finish(e,t){let n=new Ce,r=new xe,i=(i,a)=>{if(!i.length)return;let o=a?new L(.5,.5,1,24):new Te,s=new M({uniforms:{time:t},defines:a?{ROUND:1}:{},vertexShader:`
         varying vec3 world;
         varying vec3 normalSide;
         varying vec2 dim;
         varying vec2 localUv;
         flat varying vec3 palette;
         void main(){
          world=(instanceMatrix*vec4(position,1.)).xyz;
          normalSide=normal;
          localUv=uv;
          dim=vec2(length(instanceMatrix[abs(normal.x)>.5?2:0].xyz),length(instanceMatrix[1].xyz));
          if(normal.y>.5)dim.y=length(instanceMatrix[2].xyz);
          #ifdef ROUND
          if(abs(normal.y)<.5)dim.x*=3.14159;
          #endif
          palette=instanceColor;
          gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
         }`,fragmentShader:wi}),c=new _e(o,s,i.length/9);for(let e=0;e<i.length;e+=9){let t=i;c.setMatrixAt(e/9,n.makeScale(t[e+3],t[e+4],t[e+5]).setPosition(t[e],t[e+1],t[e+2])),c.setColorAt(e/9,r.setRGB(t[e+6],t[e+7],t[e+8]))}c.name=a?`Skyline · drums`:`Skyline · stepped towers`,e.add(c)};if(i(this.windows,!1),i(this.drums,!0),!this.points.length)return;let a=new Fe;a.setAttribute(`position`,new R(this.points,3)),a.setAttribute(`tint`,new R(this.colors,3)),a.setAttribute(`radius`,new R(this.radii,1));let o=new ve(a,new M({uniforms:{time:t},depthWrite:!1,transparent:!0,blending:2,vertexShader:`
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
        }`}));o.name=`Skyline · copper streets and aviation lights`,e.add(o)}}})),ki,Ai=e((()=>{ki=`/world/assets/summit-districts-CXBddSPy.json`}));function ji(e,t){for(let[n,r,i,a,o,s]of t){let t=.5+.42*Math.cos(n*3),c=s===2;function l(i,a,s,l,u=0){e.add(n+u,i,r,a,s,a,l,o,t,c)}let u=i*(s===1?.61:.74);l(u/2,a,u,.1),l((i+u)/2,a*.84,i-u,0);for(let e of[u,i-.38,i-4]){let t=e===u?a:a*.84;l(e,t*1.053,2.9,.7),l(e+.6,t*1.08,.83,1)}l(i+5,a*.59,9.9,.6),l(i+10,a*.59,.63,1);let d=i>265?22:8;for(let s of[-1,1]){let f=s*.24*a;if(l(i+9+d*.46,.74,d,.7,f),l(i+7+d,.67,3,1,f),e.light(n+f,i+9+d,r,0xff1918,i>265?35:21),!c)for(let c of[-1,1]){let l=n+s*a*.42,d=r+c*a*.42;e.add(l,(i+u)/2,d,.98,i-u,.98,1,o,t),e.light(l,i,d,o<.43?6016511:0xff5856,12)}}for(let t=27;t<i-12;t+=29){let i=t<u?a:a*.84;l(t,i*1.055,3.71,.6),l(t-1,i*1.07,.43,1);for(let a=0;a<6;a++){let s=Math.PI*2*a/6;e.light(n+.54*i*Math.cos(s),t,r+.54*i*Math.sin(s),o<.43?9295871:0xffb768,8)}}if(s===1)for(let s of[-1,1]){let c=n+s*a*.63;e.add(c,i*.33,r,a*.35,i*.66,a*.63,.1,o,t),e.add(c,i*.66,r,a*.4,1.37,a*.66,1,o,t)}}}function Mi(e){if(!Array.isArray(e)||e.length!==6||!e.every(Number.isFinite))return!1;let[t,n,r,i,a,o]=e;return Math.max(Math.abs(t),Math.abs(n))<2100&&r>0&&r<500&&i>0&&i<120&&a>=0&&a<=1&&[0,1,2].includes(o)}function Ni(e,t,n){let r=[-517,542,314,31,.71,0],i=Ei();ji(i,[r]),i.finish(e,t);let a,o=!1;return{downtown:new F(r[0],r[2],r[1]),start(){if(o||a)return;let r=a=new AbortController;fetch(ki,{signal:r.signal}).then(async i=>{if(!i.ok)return;let a=await i.json();if(r.signal.aborted||!Array.isArray(a)||!a.length||a.length>256||!a.every(Mi))return;let s=new Di;ji(s,a),s.finish(e,t),o=!0,n()}).catch(()=>{}).finally(()=>{a===r&&(a=void 0)})},cancel(){a?.abort(),a=void 0}}}var Pi=e((()=>{B(),Oi(),Ai()}));function Fi(e,t,n){for(let n of[65,69.8])e.box(Ui,-276,6.849,n,248,1.255,1),e.box(Vi,-276,7.423,n,248,.154,1.05),t.box(Wi,-276,6.691,n-.535,248,.058,.071),e.box(Hi,-399.5,8.38,n,1,1.8,2.7),t.box(0xff5733,-399.5,9.29,n,1,.14,2.7);for(let n=-151;n>=-403;n-=14){e.tube(Hi,n,3.008,67.4,.592,6.016),e.box(Hi,n,5.991,67.4,1.15,.468,6.97);for(let t of[-1,1])e.box(Ui,n,4.578,67.4+t*1.34,.623,.37,3.81,0,-t*.729);t.tube(Gi,n,1.223,67.4,.72,.085)}for(let r of[-1,1]){let i=67.4+r*6.9;e.box(Hi,-380,7.58,i,54,.84,5.15),t.box(Wi,-380,8.06,i-r*2.28,54,.12,.45);for(let t=0;t<11;t++)e.box(Hi,-404+t*5,6.45,i+r*1.68,.78,12.9,.77);let a=67.4+r*4.8;e.box(4426138,-380,14,a,55,.32,10,0,r*.26),t.box(Gi,-380,12.86,a+r*4.74,55,.29,.44);for(let e=0;e<12;e++)t.box(e%2?Wi:7320762,-407+e*4.91,14.22,a,.37,.24,10,0,r*.26),e%2&&n.add(-407+e*4.91,13.22,a+r*4.74,Gi,3.1)}t.box(0xffeeb9,-380,15.44,67.4,56,.44,1.2);for(let e=0;e<7;e++)n.add(-401+e*8,15.81,67.4,Wi,4.3);e.box(Vi,-423,10,65,31,20,29),e.box(Hi,-423,20,65,31.5,.54,29.5);for(let n=0;n<5;n++)t.box(n===4?Gi:0xbc7d3d,-423,4+n*3.7,65,31.2,.62,29.2),e.box(Vi,-433+n*5,21.3,66,3.7,2.2,12)}function Ii(e,t,n){for(let e of[-400,39]){t.box(Hi,e,3.25,67.4,10,.5,22.6),t.box(Vi,e,1.5,67.4,10,3,7.2);for(let r of[-1,1])t.box(Vi,e,1.5,67.4+r*11,10,3,.6),n.box(r<0?Gi:Wi,e,3.5,67.4+r*10.8,10,.16,.45)}let r=new V;r.box(9917254,0,.54,0,4.31,.68,1.97),r.box(1122866,-.22,1,0,3.19,.65,1.84),r.box(0xc98349,-.22,1.36,0,2.39,.17,1.79),r.box(0xffcb44,-.27,1.55,0,.43,.23,.95),r.box(0xff341c,-2.1,.81,0,.32,.25,1.83);for(let e of[-1,1])r.box(0xffe7ac,2.09,.81,e*.61,.4,.28,.59);let i=r.mesh(new P,!0),a=new _e(i.geometry,i.material,20),o=new _e(new j(16,4).rotateX(-Math.PI/2),new M({depthWrite:!1,blending:2,transparent:!0,vertexShader:`
      varying vec2 uvLamp;
      void main(){
        uvLamp=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 uvLamp;
      void main(){
        vec2 d=vec2((abs(uvLamp.x)-2.3)*.52,uvLamp.y);
        vec3 color=uvLamp.x>0.?vec3(.94,.9,.67):vec3(1.,.16,.07);
        gl_FragColor=vec4(color,.67*exp(-dot(d,d)));
      }`}),20);for(let t of[a,o])t.boundingSphere=new re(new F(-180,1,67.4),233),e.add(t);let s=new Ce;return e=>{for(let t=0;t<20;t++){let n=t%2?-1:1,r=(t*22+8*Math.cos(t*2.7)+(n>0?15:11)*e)%440;s.makeRotationY(n>0?0:Math.PI).setPosition(-180+(r-220)*n,.16,67.4+n*6),a.setMatrixAt(t,s),o.setMatrixAt(t,s)}a.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0}}function Li(e,t,n,r){for(let e of[-1,1]){let i=e<0?Gi:Wi;for(let a=0;a<31;a++){let o=24-14*a;if(a%4==0)continue;let s=67.4+11.5*e;t.box(Hi,o,2.45,s,.25,4.9,.28),t.box(Ui,o,4.95,s-e*1.1,.3,.18,2.51),n.box(i,o,5.02,s-e*1.8,.54,.25,1.25),r.add(o,5.21,s-e*1.8,i,2.7)}}let i=new N(0),a=new z(new j(451,29).rotateX(-Math.PI/2),new M({uniforms:{train:i},vertexShader:`
      varying vec2 road;
      void main(){
        road=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 road;
      uniform float train;
      void main(){
        float x=road.x-181.5;
        float z=abs(road.y);
        float dx=abs(mod(x+4.,56.)-28.);
        float post=abs(mod(x-17.,14.)-7.);
        vec3 tint=road.y<0.?vec3(.09,.56,.69):vec3(.89,.36,.09);
        float track=1.-smoothstep(.09,.48,abs(z-3.8));
        float curb=1.-smoothstep(.09,.58,abs(z-11.2));
        float dashed=step(2.6,mod(x,5.3))*(1.-smoothstep(.07,.34,abs(z-7.6)));
        float walk=step(.67,mod(z,1.45))*(1.-smoothstep(.86,1.12,abs(dx-5.7)));
        float stripe=step(6.86,dx)*(track+curb*1.35+dashed*.48)+walk;
        vec3 lit=tint*stripe*.27;
        vec2 d=vec2(post,z-9.7);
        lit+=tint*5.1/(dot(d,d)+6.)*smoothstep(2.,10.,dx);
        vec2 gap=vec2(max(0.,abs(x-train)-15.),road.y+2.4);
        lit+=vec3(.95,.29,.06)*3.5/(dot(gap,gap)+10.);
        vec3 base=vec3(.009,.022,.038)*(1.+step(11.4,z)*.9);
        float fog=smoothstep(50.,530.,abs(x));
        gl_FragColor=vec4(mix(base+lit,vec3(.006,.034,.06),fog*.74),1.);
        #include <colorspace_fragment>
      }`}));return a.position.set(-181.5,.12,67.4),a.name=`Fifth Avenue · lamplight on wet asphalt`,e.add(a),i}function Ri(e,t){let n=[[2.04,1.55,0,3.68],[2.68,1.55,.03,3.45],[3.57,1.42,.09,2.54],[4.29,1.04,.25,1.68],[4.62,.26,.62,1.27]];for(let r=0;r<3;r++){let i=[],a=[];for(let[e,[o,s,c,l]]of n.entries()){let n=[c,1.37-.11*(o-2.04),l-.22,l];for(let e of[0,1]){let a=r===2&&e?.73:1;for(let c of[-1,1])i.push(o*t,n[r+e],c*s*a)}if(e)for(let n of[0,2,1,3]){let r=4*e+n,i=4*e+[2,0,3,1][n];t>0?a.push(r-4,i-4,i,r-4,i,r):a.push(r-4,i,i-4,r-4,r,i)}}let o=new Fe;o.setAttribute(`position`,new R(i,3)),o.setIndex(a),o.computeVertexNormals(),e.shape(o,r===1?Ji:Ki,0,0,0)}for(let n of[-1,1])e.box(qi,3.03*t,.85,n*1.48,1.87,.32,.11),e.dot(0xfff3cf,4.41*t,.94,n*.68,.206,.244,.28);e.box(Vi,4.61*t,.92,0,.074,.61,.5)}function zi(e,t,n,r){let i=new V,a=t===0?-1:+(t===3),o=a?6.33:8.54,s=-a*1.107;i.box(Ki,s,.74,0,o,1.48,3.08),i.box(Ji,s,2.29,0,o,1.7,3.07),i.box(Ki,s,3.32,0,o,.48,3.1),i.box(Ki,s,3.61,0,o,.16,2.49),i.box(Vi,s,-.247,0,o-.35,.502,1.07),i.box(Hi,s,3.694,0,o-.39,.052,1.81);let c=a?3:4;for(let e of[-1,1]){i.box(qi,s,.854,1.55*e,o,.391,.078),i.box(0xffdb8c,s,3.53,1.343*e,o,.224,.29);for(let n=0;n<c;n++){let r=s+(n-(c-1)/2)*2.045;i.box((t+n)%3==0?8247036:0xffae4e,r,2.286,1.543*e,1.738,1.264,.063),i.box(0xffe4ac,r,3.723,.404*e,1.585,.043,.67)}}if(a&&Ri(i,a),t<3){i.box(Vi,4.87,1.75,0,1.29,3.08,2.22);for(let e=-1;e<=1;e++)i.box(Hi,4.716+e*.24,1.74,0,.092,3.31,2.42)}let l=i.mesh(e,!0);if(l.name=`Monorail · car `+(t+1),l.material.onBeforeCompile=e=>{e.uniforms.clock=n,e.uniforms.direction=r,e.vertexShader=`uniform float clock, direction;
`+e.vertexShader.replace(`#include <color_vertex>`,`
      #include <color_vertex>
      if((position.y>1.57 && abs(position.z)>1.55) || position.y>3.727){
        float gleam=.5+.5*sin(1.44*position.x-3.8*clock+modelMatrix[3].x*.24);
        vColor.rgb*=.48+.92*gleam;
      }
      if(abs(position.x)>4.2 && position.y<1.2 && color.g>.8){
        vColor.rgb=position.x*direction>0.?vec3(1.,.02,.006):vec3(2.,2.,1.63);
      }
    `),e.vertexShader=e.vertexShader.replace(`#include <fog_vertex>`,`
      #include <fog_vertex>
      #ifdef USE_FOG
        vFogDepth *= .68;
      #endif
    `)},!a)return{body:l};let u=new P,d=new P;for(let e of[u,d]){let t=new Ke;for(let n of[-1,1])t.add(a*4.65,1.18,n*.81,e===u?0xffd795:0xff3822,e===u?3.54:1.87),t.add(a*4.77,1.26,n*.81,e===u?0xdffefe:0xff351b,.54,3.1);t.attach(e),l.add(e)}return{body:l,head:u,tail:d,end:a}}function Bi(e,t){let n=new V,r=new V,i=new Ke;Fi(n,r,i);let a=Ii(e,n,r),o=Li(e,n,r,i);n.mesh(e).name=`Fifth Avenue · Westlake and twin guideways`,r.mesh(e,!0).name=`Fifth Avenue · running lights`,i.attach(e);let s=new N(0),c=new N(1),l=Array.from({length:4},(t,n)=>zi(e,n,s,c)),u=Qe-65-13*Math.PI,d=Ze/1.8+7,f=-1;return e=>{if(e===f)return;f=e;let n=(e+5.2/1.8)%(d*2),r=n>=d,i=et(n%d*1.8,r),p=r?Qe-i.remaining:i.remaining;s.value=e,a(e),c.value=r?-1:1,o.value=i.x-400;for(let e=0;e<l.length;e++){let{body:n,head:r,tail:i,end:a}=l[e],o=p+(e-1.5)*9.25-u,s=Me.clamp(o/26,0,Math.PI/2);n.position.set(70+Math.min(0,o)+26*Math.sin(s),8,39+26*Math.cos(s)-Math.max(0,o-13*Math.PI)),n.rotation.y=s,e===1&&(t.copy(n.position).y+=3),r&&i&&a&&(r.visible=a*c.value<0,i.visible=!r.visible)}}}var Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi=e((()=>{B(),He(),Je(),nt(),Vi=1121838,Hi=4612984,Ui=8824239,Wi=0xff952f,Gi=6353133,Ki=0xc8e2ed,qi=0xff6424,Ji=1190723})),Xi,Zi=e((()=>{Xi=`uniform sampler2D grain;
uniform float time;
varying vec3 ray;
float field(vec2 p){
  float v=0.,a=.50;
  for(int i=0;i<6;i++) {
    vec2 u=fract(p);
    v+=a*texture2D(grain,(floor(p)+u*u*(3.-2.*u)+.5)/256.).r;
    p=mat2(1.79,-1.09,1.09,1.79)*p+vec2(11.3,18.4);
    a*=.51;
  }
  return v;
}
void main(){
  vec3 d=normalize(ray);
  vec2 bearing=normalize(d.xz);
  float low=exp(-abs(d.y)*4.3);
  vec3 horizon=vec3(.009,.063,.106);
  vec2 q= d.xz/(.095+max(d.y,0.)) + cameraPosition.xz*.0011;
  float n=field(q*vec2(4.2,5.8)+vec2(.022,-.008)*time);
  float wisps=field(q*vec2(8.2,10.)-vec2(.019,-.011)*time);
  vec3 moon=normalize(vec3(-1.,.24,.11));
  float dist=length(d-moon);
  float light=exp(-dist*4.8);
  float silver=smoothstep(.3,.67,n+wisps*.28);
  vec3 color=mix(vec3(.001,.004,.016),vec3(.006,.039,.078),low);
  color += vec3(.009,.082,.132)*silver*(.36+.41*n+.8*light);
  color+=vec3(.138,.029,.066)*pow(max(0.,dot(d,normalize(vec3(-1.,.32,1.33)))),10.)*wisps;
  color*=1.-.88*smoothstep(.445,.823,n);
  color+=vec3(.062,.183,.26)*light*(.3+silver*.75)*(1.-smoothstep(.38,.64,wisps));
  color+=vec3(.37,.47,.54)*exp(-dist*22.);
  float crater=field((d.yz-moon.yz)*215.);
  float disc=1.-smoothstep(.0155,.0178,dist);
  color+=vec3(.89,.93,1.)*disc*(.28+.84*crater)*(1.-.2*wisps);
  color+=vec3(.19,.32,.38)*exp(-177.*abs(dist-.0165))*disc;
  // Two deep layers of islands catch light from the shore.
  float ridge=field(bearing*vec2(8.2,13.));
  float fog=pow(low,4.);
  color=mix(color,horizon*vec3(.91,1.01,1.)+vec3(.078,.016,.029)*n,fog);
  float a=1.-smoothstep(-.0006,.002,d.y-(ridge-.29)*.091);
  color=mix(color,horizon*.66,a);
  float shore=field(5.83*bearing+42.);
  float b=1.-smoothstep(-.0005,.001,d.y-(shore-.54)*.086+.022);
  vec2 coord=vec2(atan(d.z,d.x)*635.,d.y*460.);
  float pin=texture2D(grain,(floor(coord)+.5)/256.).r;
  float towns=smoothstep(.73,.95,pin)*exp(-34.*abs(d.y+.032));
  vec3 land=vec3(.004,.019,.029)+towns*vec3(.53,.22,.092)*(1.-smoothstep(.23,.5,length(fract(coord)-.5)));
  color=mix(color,land,b);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`})),Qi,$i=e((()=>{Qi=`uniform sampler2D grain;
uniform float time;
varying vec3 p;

float noise(vec2 v){return texture2D(grain,v/256.).r;}
float pool(vec2 dst,vec2 axis,float width,float spread){
  vec2 l=dst-cameraPosition.xz;
  float ds=dot(l,axis);
  float lateral=abs(dot(l,vec2(-axis.y,axis.x)));
  return exp(-lateral/width)*exp(-abs(length(p.xz-cameraPosition.xz)-.87*ds)/spread)*smoothstep(0.,80.,ds);
}
void main(){
  vec3 ray=p-cameraPosition;
  float len=length(ray);
  vec2 dir=normalize(ray.xz);
  vec2 q=vec2(p.z,p.x);
  float a=noise(q*vec2(.35,1.67)+time*vec2(.15,-.29));
  float b=noise(q*vec2(.055,.31)-time*vec2(.05,.12));
  float c=noise(q*vec2(.85,2.45)+time*.44);
  float waves=(a*.59+b*.41);
  float light=smoothstep(.33,.75,waves);
  vec3 color=mix(vec3(.0006,.005,.012),vec3(.005,.038,.062),waves*waves);
  vec2 ripple=normalize(dir+vec2(waves-.55,c-.48)*.074);
  float wheel=pool(vec2(-765.,245.),ripple,16.,173.);
  float ferry=pool(vec2(-790.,-220.-275.*sin(time*.014)),ripple,22.,116.);
  float silver=pow(max(0.,dot(ripple,normalize(vec2(-1.,.11)))),110.);
  vec3 glints=vec3(.96,.083,.29)*wheel + vec3(.99,.61,.26)*ferry+vec3(.052,.2,.23)*silver;
  glints+=vec3(.068,.31,.47)*pool(vec2(-928.,37.),ripple,32.,190.);
  glints+=vec3(.8,.22,.12)*pool(vec2(-1140.,-68.),ripple,23.,130.);
  glints+=vec3(.93,.32,.075)*(pool(vec2(-1319.,-260.),ripple,16.,106.)+pool(vec2(-1319.,-390.),ripple,18.,159.)+pool(vec2(-1319.,-490.),ripple,23.,112.));
  glints+=vec3(.05,.61,.85)*(pool(vec2(-1250.,-235.),ripple,15.,169.)+pool(vec2(-1270.,-447.),ripple,14.,128.));
  color+=glints*(.066+.265*light+1.18*smoothstep(.45,.78,a*.4+b*.33+c*.27));
  float streak=texture2D(grain,vec2(atan(ripple.x,ripple.y)*1.3,.39+.019*c)).r;
  vec3 glimmer=mix(vec3(.036,.31,.43),vec3(1.,.46,.22),step(.58,streak));
  color+=glimmer*pow(streak,5.)*(.06+.53*light)*smoothstep(640.,1590.,len);
  color+=vec3(.08,.13,.18)*pow(max(0.,waves),8.);
  color=mix(color,vec3(.004,.019,.029),smoothstep(1580.,2170.,len));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`})),ea,ta=e((()=>{ea=`varying vec3 p;
uniform sampler2D grain;
uniform float time;
float line(float d,float w){return 1.-smoothstep(w,w+max(.05,fwidth(d)),abs(d));}
float pulse(float f){return smoothstep(.77,1.,sin(f))+.5*smoothstep(.69,.98,sin(f*.4+1.2));}

void main(){
  float coast=dot(p.xz,vec2(.78,1.))+346.;
  if(coast<0.)discard;
  float dist=length(cameraPosition-p);
  vec2 block = (p.xz+vec2(0.,25.))/45.;
  vec2 tile=45.*(fract(block-.5)-.5);
  float edge=min(abs(tile.x),abs(tile.y));
  vec2 uv=abs(tile);
  float grainy=texture2D(grain,p.xz*.009).r;
  vec3 color=vec3(.005,.013,.024)*(.6+grainy);
  color+=vec3(.027,.04,.047)*line(edge-5.,.4);
  color+=vec3(.7,.38,.1)*line(edge-4.,.18)*smoothstep(.61,.7,fract((p.x+p.z)*.18));
  float lane=tile.x*tile.x<tile.y*tile.y?tile.x:tile.y;
  float t=(tile.x*tile.x<tile.y*tile.y?p.z:p.x);
  float taxi=pulse((t+time*sign(lane)*9.)*.34+floor(tile.x+tile.y));
  vec3 glare=lane>0.?vec3(.63,.83,.93):vec3(1.,.076,.009);
  color+=glare*line(edge-1.9,.62)*taxi*.6;
  color+=vec3(.107,.064,.029)*exp(-.23*edge);
  float pier=line(coast-16.,1.2);
  color+=vec3(.95,.35,.08)*(pier*.36+line(coast-1.,.5)+line(coast-5.,.2));
  color+=vec3(.1,.6,.76)*line(coast-20.,.42);
  color=mix(color,vec3(.004,.029,.051),smoothstep(150.,1230.,dist));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function na(e,t){let n=.78*e+t+346;return Math.max(-15,Math.min(-.05,(n-46)*.45))}function ra(e,t){let n=new F,r=new F,i=Bi(e,n),a=xt(e,r),o=new N(0),s=oi(e);xi(e),ui(e);let c={time:o,grain:{value:l()}};si(e,c);let u=new z(new ye(1,28,18),new M({uniforms:c,side:1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:Xi}));u.name=`High over Elliott Bay`,u.frustumCulled=!1,u.renderOrder=20,e.add(u);function d(t,n,r){let i=new z(n,new M({uniforms:c,vertexShader:`
       varying vec3 p;
       void main(){
         p=position;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:r}));i.name=t,e.add(i)}d(`Sound and moon path`,new j(4620,4620).rotateX(-Math.PI/2).translate(0,-18,0),Qi);let f=new j(4600,4600,1,4).rotateX(-Math.PI/2),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e),n=[-6,13,46,1900,4300][Math.floor(e/2)]-.78*t-346;p.setXYZ(e,t,na(t,n),n)}return d(`Waterfront and avenues`,f,ea),{train:n,boat:r,...Ni(e,o,t),update(e){o.value=e,i(e),a(e),s(e)}}}var ia=e((()=>{B(),ci(),_i(),Ci(),Pi(),Yi(),St(),d(),Zi(),$i(),ta()}));function aa(e,t,n,r){let i=e.getObjectByName(`Storm ceiling`),a=new P;a.visible=!1;let{cab:o,update:s}=kr(a),{deck:c,closed:l,threshold:u}=Kr(a),d=gr(c),f=Br(e,c,t,n),p=0,m=ra(a,r),h=ni(m,r,n);return e.add(a),n.addEventListener(`abort`,m.cancel,{once:!0}),{guests:yr,prepare:m.start,async warm(t,r){try{await t.compileAsync(a,r,e),n.aborted||await f.prepare(t,r,a)}catch{}},hide(){m.cancel(),a.visible=!1,i.visible=!0},update(e,t,n,r){p=t,a.visible=!0,i.visible=!1;let f=v(e);o.visible=e<20.18,l.visible=!o.visible,u.visible=f.doors>0,c.visible=f.y>=134;let h=k(f.y);o.position.set(h.x,f.y,h.z),o.rotation.y=f.angle-Math.PI/2,o.visible&&s(f.frost,f.doors,f.y,r),m.update(t),c.visible&&d(t,n)},reflect(e,t,n){c.visible&&f.reflect(e,t,n,p),o.visible||h(t)}}}var oa=e((()=>{B(),Tr(),Ir(),h(),Vr(),ei(),ri(),ia()}));function sa(e,t,n,r,i,o,s){let l=document.querySelector(`#lift-options`),u=l.querySelector(`#lift-note`),d=l.querySelector(`#ride-lift`),m=l.querySelector(`#still-lift`),h=document.querySelector(`#scene`),b=``,S=document.querySelector(`#lift`),C=S.querySelector(`span`),w=matchMedia(`(prefers-reduced-motion: reduce)`),T=e.fog,ee=T.density,E,D=`plaza`,O,k=0,A=0,ne=0,re=0,ie={x:0,z:0},j=()=>D===`ascent`||D===`descent`;function M(){l.close()}function ae(){M(),D=`plaza`,E&&E.hide(),b&&=(h.setAttribute(`aria-label`,b),document.title=`Seattle Center · Seattle 2099`,``),T.density=ee,o(-100),O&&O.far!==650&&(O.near=.04,O.far=650,O.updateProjectionMatrix()),document.body.classList.remove(`sky-trip`,`on-deck`),S.hidden=!0,S.dataset.stage=D}function oe(e,t=!1){O&&(r(),document.body.classList.remove(`sky-trip`),e?(D=`deck`,document.title=`Space Needle · Seattle 2099`,h.setAttribute(`aria-label`,`Space Needle observation deck. Walk around the ring, turn on Landmarks or return to the lift on the southeast side.`),O.position.set(g.x,y+1.62,g.z),t||O.rotation.set(-.18,_-Math.PI/2,0,`YXZ`),document.body.classList.add(`on-deck`)):(ae(),O.position.set(ie.x,1.62,ie.z),O.rotation.set(.06,x-Math.PI/2,0,`YXZ`)),i())}function se(){try{return E??=aa(e,t,n,i)}catch{u.textContent=`Lift unavailable. Try again or stay here.`}}function N(e){if(!O||!l.open||document.hidden)return;let t=se();if(!t)return;let n=D===`plaza`;if(n&&(t.prepare(),b=h.getAttribute(`aria-label`)??`Seattle Center plaza`,ie={x:O.position.x,z:O.position.z},re=0),M(),r(),!e||w.matches){oe(n);return}D=n?`ascent`:`descent`,k=n?0:ca;let a=v(k);A=a.yaw,ne=a.pitch,h.setAttribute(`aria-label`,n?`Riding to the Space Needle observation deck. Look around or skip the ride.`:`Riding to the plaza. Look around or skip the ride.`),O.rotation.set(ne,A,0,`YXZ`),document.body.classList.add(`sky-trip`),document.body.classList.remove(`on-deck`),i()}function ce(){if(!(S.hidden||document.hidden||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`))){if(j())return oe(D===`ascent`);r(),l.querySelector(`h2`).textContent=D===`deck`?`Seattle Center plaza`:`Observation deck`,u.textContent=D===`deck`?`Ground level · Seattle Center`:`520 ft above Seattle Center`,d.hidden=w.matches,l.showModal(),E||requestAnimationFrame(()=>requestAnimationFrame(le))}}function le(){!O||E||n.aborted||!l.open||document.hidden||D!==`plaza`||se()?.warm(s,O)}for(let e of[S,d,m])e.addEventListener(`touchend`,e=>{e.cancelable&&e.preventDefault()},{passive:!1,signal:n});c(S,ce,n),c(d,()=>N(!0),n),c(m,()=>N(!1),n),l.addEventListener(`cancel`,M,{signal:n}),l.addEventListener(`submit`,M,{signal:n}),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.metaKey||e.ctrlKey||document.querySelector(`dialog[open]`)||(e.code===`KeyE`&&ce(),e.code===`Escape`&&j()&&oe(D===`ascent`))},{signal:n}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&M()},{signal:n}),w.addEventListener(`change`,()=>{d.hidden=w.matches,w.matches&&j()&&oe(D===`ascent`),i()},{signal:n}),n.addEventListener(`abort`,()=>{O&&ae()},{once:!0});function ue(e,t){if(O=e,j()&&w.matches&&oe(D===`ascent`),j()){let n=D===`ascent`;if(k+=n?t:-t,n&&k>=ca||!n&&k<=0)oe(n,!0);else{let t=v(k);e.position.set(t.x,t.y+1.62,t.z),e.rotation.y+=t.yaw-A,e.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,e.rotation.x+t.pitch-ne)),ne=t.pitch,A=t.yaw}}let n=D!==`plaza`;if(n?D===`deck`&&(e.position.y=y+1.62):e.position.y=1.62,n&&e.far!==2600&&(e.near=.2,e.far=2600,e.updateProjectionMatrix()),e.updateMatrixWorld(),n&&E){let n=e.position.y-1.62;T.density=ee-(ee-82e-5)*Math.min(1,(n-7)/80),w.matches||(re+=t),o(n),E.update(D===`deck`?ca:k,w.matches?20:re,w.matches,D===`descent`)}let r=j()||(n?te(e.position,e.rotation.y):f(e.position,e.rotation.y)),i=j()?`Skip ride`:n?`Lift to plaza`:`Call the lift`;return C.textContent!==i&&(C.textContent=i),S.hidden===r&&(S.hidden=!r),S.dataset.stage!==D&&(S.dataset.stage=D),{high:n,riding:j(),show:r,stage:D}}return{update:ue,reset:ae,get high(){return D!==`plaza`},get riding(){return j()},constrain(e,t,n){D===`plaza`?a(e,t,n):D===`deck`&&p(e,t,n,E?.guests)},reflect(e,t,n){D!==`plaza`&&E?.reflect(e,t,n)}}}var ca,la=e((()=>{u(),h(),t(),oa(),ca=20.18}));e((()=>{}));var ua,da=e((()=>{ua=`uniform sampler2D mirror,grain;
uniform float seconds;
varying vec3 point;
varying vec4 clip;
float noise(vec2 p){return texture2D(grain,p/256.).r;}
float line(float d,float w){
 float aa=.001+fwidth(d)*.56;
 return 1.-smoothstep(w-aa,w+aa,abs(d));
}
void main(){
 vec2 p=point.xz;
 float d=length(cameraPosition-point);
 float grit=noise(p*168.);
 float fleck=noise(p*6.7);
 float wetness=noise(p*1.35)+.32*(fleck-.5);
 float tower=length(p);
 float basin=length(p-vec2(48.,-30.));
 // The pavilion canopy and north arcade keep the granite out of direct rain.
 float arcade=step(-27.,p.x)*step(p.x,39.)*step(p.y,-58.);
 float exposed=smoothstep(20.,21.2,tower)*(1.-arcade);
 vec2 tile=vec2(p.x+p.y,p.x-p.y)*.577;
 vec2 seam=abs(fract(tile+.5)-.5);
 float stone=noise(floor(tile)+.5);
 float joint=min(seam.x,seam.y)+.004*(grit-.5);
 float bevel=(1.-smoothstep(.008,.023,joint))*(1.-smoothstep(.005,.031,fwidth(joint)));
 float film=.19+.81*smoothstep(.28,.69,wetness+.16*(.5-stone)+.08*bevel)*(.54+.46*exposed);
 vec3 base=mix(vec3(.031,.057,.08),vec3(.128,.147,.147),stone);
 base+=vec3(.072,.081,.09)*bevel*(.48+grit);
 base*=1.-.73*line(joint,.008);
 float radial=min(abs(tower-25.),abs(basin-13.5));
 float way=abs(p.y+p.x/3.);
 float path=1.-smoothstep(30.,40.,tower);
 float guide=line(way-2.4,.048)*step(0.,p.x)*(1.-path);
 base+=vec3(.59,.27,.085)*(guide+line(radial,.108)+line(radial-.28,.038));
 base+=vec3(.18,.37,.45)*line(radial-.48,.032);
 vec2 band=p*3.1;
 float seed=noise(floor(band)+.5);
 float age=fract(seconds*1.52+seed*79.);
 vec2 impact=fract(band)-.32-.36*fract(seed*vec2(61.,23.));
 float ring=line(length(impact)-age*.31,.023)*(1.-age)*exposed*film;
 ring*=step(.41,seed)*(1.-smoothstep(5.,15.,d));
 vec2 slope=vec2(noise(p*vec2(47.,96.)),noise(p*vec2(102.,38.)))-.5;
 slope+=.28*(noise(p*7.8)-.5);
 vec2 uv=clip.xy/clip.w*vec2(.5,-.5)+.5;
 vec2 scatter=(slope*(1.26-.99*film)+1.85*impact*ring)*vec2(.026,.065);
 vec3 sky=texture2D(mirror,uv+scatter).rgb;
 sky+=texture2D(mirror,uv-scatter*.44).rgb;
 float shine=1.-clamp((cameraPosition.y-point.y)/d,.0,1.);
 sky*=1.-smoothstep(3.,9.,cameraPosition.y);
 vec3 color=base*(.6+.51*grit)*(1.-film*.58);
 color+=sky*(.09+.38*film)*(.16+.84*shine)*(.73+.55*grit);
 color+=vec3(.07,.15,.24)*ring;
 color+=vec3(.038,.28,.32)*exp(-.46*abs(basin-10.4))*(.23+grit);
 color+=vec3(.62,.203,.041)*exp(-.61*abs(tower-22.))*(.18+.69*grit+.44*film);
 color+=vec3(.86,.32,.071)*guide*step(.67,fract(p.x*.5));
 // Polished black terrazzo shares the plaza's planar reflection. The
 // caustics follow the suspended glass, with the same wave in both passes.
 if (p.x > -27. && p.x < 39. && p.y < -59. && p.y > -77.) {
   vec2 lit=lightWave(point);
   vec2 slab=abs(fract((p-vec2(6.,-68.))/vec2(3.,1.5)+.5)-.5);
   float grout=min(slab.x*2.,slab.y);
   float brass=line(abs(p.y+68.)-5.85,.022)+line(abs(p.y+68.)-6.,.013);
   vec2 polish=slope*vec2(.0024,.0041);
   vec3 reflected=texture2D(mirror,uv+polish).rgb+texture2D(mirror,uv-polish).rgb;
   float spine=p.y+67.-1.86*sin(p.x*.16);
   vec2 q=p*vec2(2.14,1.26);
   float flow=seconds*.129;
   q+=.81*sin(q.yx*1.3+flow)+.46*sin(q*2.3+flow*.7);
   float caustic=abs(sin(q.x+sin(q.y))+.54*cos(q.y+sin(q.x)*2.));
   float pool=exp(-.069*spine*spine)*smoothstep(0.,6.,32.-abs(p.x-6.));
   float glimmer=exp(-caustic*9.)*.82+.21*exp(-caustic);
   color=vec3(.013,.023,.032)*(.57+.61*grit+.5*fleck);
   color+=reflected*(.057+.29*shine)*(.92+.17*grit);
   color+=vec3(.96,.32,.044)*pool*(.071+lit.x*.42+lit.y*.66)*(.12+glimmer);
   color+=vec3(.58,.25,.067)*brass*(.42+.48*grit);
   color*=.37+.63*smoothstep(.001,.008,grout);
   color*=.37+.63*smoothstep(.32,.8,distance(p,vec2(7.2,-66.)));
   color+=vec3(.37,.071,.009)*exp(-abs(p.y+76.1)*1.3);
 }
 gl_FragColor=vec4(mix(color,vec3(.014,.076,.111),smoothstep(54.,149.,d)),1.);
 #include <colorspace_fragment>
}
`}));async function fa(e,t,i,a,s){let l=new ge;l.fog=new A(865864,.0034);let u=new ie(0xa1ddff,1.46);u.position.set(-5,9,-5),l.add(u,new fe(0x9dd8ff,9794419,1.75));let d=new N(0);We(l,d);let f=await Ye(l,i,d);i.throwIfAborted(),tt(l);let p=dn(l,d,i,w),m=yn(l),h=99,g=()=>((h=Math.imul(h,1664525)+0x3c6ef35f)>>>0)/4294967296;rt(l,d,g,!0);let _=$n(l,d,g),v=nr(),y=o(),b=yt(l,e,i,Ct+`
`+ua,{sunlight:p.sunlight}),x=matchMedia(`(prefers-reduced-motion: reduce)`),S=!0,C=-1;function w(){S=!0,t()}let T,ee=0;function te(){T!==void 0&&(window.clearTimeout(T),T=void 0,y.advance(Math.min(y.untilCue,(performance.now()-ee)/1e3),!0))}function E(){if(T!==void 0||!y.playing||document.hidden||i.aborted)return;let e=y.untilCue;ee=performance.now(),T=window.setTimeout(()=>{T=void 0,y.advance(e,!0),w()},e*1e3)}i.addEventListener(`abort`,te,{once:!0}),document.addEventListener(`visibilitychange`,te,{signal:i}),x.addEventListener(`change`,()=>{te(),w()},{signal:i}),r(l,`center`);let D=sa(l,e,i,a,w,f,s),O=document.querySelector(`#aurora`),k=O.querySelector(`span`),ne=document.querySelector(`h1`),re=document.querySelector(`.place p`),j=new F;function M(){if(O.hidden||document.body.classList.contains(`clean`))return;let e=y.playing;te(),e?y.stop():y.start(),w()}c(O,M,i),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||(e.code===`KeyE`&&M(),e.code===`Escape`&&y.playing&&(te(),y.stop(),w()))},{signal:i});function ae(){te(),y.reset(),v.reset(),S=!0,O.hidden=!0,p.reset(),D.reset()}function oe(e,t){let r=D.update(e,t),{x:i,z:a}=e.position,o=x.matches,{time:s,show:c}=y.advance(o?0:t,o);o&&E(),d.value=s,_(e),m(s,c,o),o&&C!==c&&(S=!0),C=c;let l=p.update(e,t,o);v.update(e,c,r.stage,l.shelter,l.pulse);let u=Math.hypot(i-n.x,a-n.z);j.set(n.x,2,n.z).project(e);let f=!r.high&&!r.show&&u<21&&Math.abs(j.x)<1&&Math.abs(j.y)<1&&Math.abs(j.z)<1;O.hidden=!f,document.body.classList.toggle(`counter`,l.near||f||r.show&&!r.riding);let h=y.playing?`Stop the fountain`:`Play the fountain`;k.textContent!==h&&(k.textContent=h);let g=c<0?`idle`:[`cyan`,`violet`,`gold`,`afterglow`][Math.floor(c/4)];O.dataset.cue!==g&&(O.dataset.cue=g);let b=r.high?`Space Needle`:l.inside?`Glasshouse`:`Seattle Center`;ne.textContent!==b&&(ne.textContent=b);let w=r.riding?(r.stage===`ascent`?`ASCENDING`:`DESCENDING`)+`   /   `+Math.round((e.position.y-1.62)/.3048)+` FT`:r.high?`520 FT   /   OBSERVATION DECK`:`00:18   /   `+(l.inside?`SOLAR BRAID`:i>70?`MONORAIL`:u<23?`AURORA FOUNTAIN`:Math.hypot(i,a)<34?`SPACE NEEDLE`:`CENTER GROUNDS`);return re.textContent!==w&&(re.textContent=w),r.riding||!o}return{scene:l,constrain:D.constrain,get high(){return D.high},get inLift(){return D.riding},update:oe,sound:v,reset:ae,async prepareGlasshouse(e){try{if(await b.prepare(s,e),i.aborted)return;l.traverseVisible(e=>{e instanceof z&&e.material.map instanceof Ee&&s.initTexture(e.material.map)})}catch{}},reflect(e,t,n){D.high?D.reflect(e,t,n||S):b(e,t,d.value,n||S),S=!1}}}e((()=>{s(),fn(),B(),En(),Xe(),at(),er(),$e(),rr(),qe(),bt(),u(),la(),t(),da(),wt()}))();export{fa as center};