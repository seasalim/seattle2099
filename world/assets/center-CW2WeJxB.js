import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{a as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./work-lights-C_jDkO-w.js";import{a as c,i as l,o as u,r as d}from"./index-BVyyfbN3.js";import{A as f,B as p,C as m,D as h,E as g,G as _,H as v,I as y,J as b,K as x,L as S,N as C,O as w,P as T,R as E,T as ee,U as te,V as ne,W as D,X as O,Y as re,_ as ie,c as k,j as A,k as j,q as ae,v as oe,z as se}from"./journey-C_xrypv4.js";import{A as ce,B as le,Bt as ue,C as de,Ct as M,D as fe,Ft as N,Ht as pe,I as me,It as he,Jt as P,Kt as ge,L as _e,Lt as ve,M as F,Mt as ye,N as be,Nt as xe,Ot as Se,P as Ce,Pt as we,Qt as I,R as Te,Tt as Ee,Vt as De,W as Oe,Zt as L,_ as ke,_t as Ae,at as je,b as R,bt as Me,c as Ne,f as Pe,h as Fe,k as z,l as Ie,lt as Le,m as Re,ot as B,qt as ze,r as V,rt as Be,st as Ve,tn as He,u as Ue,vt as We,w as Ge,xt as Ke,y as qe,z as Je}from"./three-DE54I65m.js";import{a as Ye,c as Xe,i as Ze,n as Qe,r as $e,s as et,t as tt}from"./skyline-C5AsbEOQ.js";import{r as H,t as U}from"./stallProps-B-INZgEz.js";import{a as nt,c as rt,i as it,n as at,o as ot,r as st,s as ct,t as lt}from"./rail-path-DgKuhYww.js";import{i as ut,n as dt,r as ft,t as pt}from"./light-art-B8hHfKTQ.js";import{n as mt,t as ht}from"./air-traffic-CasgLcTR.js";import{_ as gt,g as _t,h as vt,m as yt,n as bt,p as xt,t as St,v as Ct}from"./shoppers-B2MX0p9c.js";import{n as wt,t as Tt}from"./transit-audio-D6yaLkud.js";import{n as Et,t as Dt}from"./paving-DcJo29BY.js";import{r as Ot,t as kt}from"./summit-port-CPlJirPe.js";var At,jt=e((()=>{At=`uniform float sunlight;

// The dial lights the centre first. Carry a bright leading edge out to the
// windows, followed by a sustained warm wash. Position is in campus metres.
vec2 lightWave(vec3 p) {
  float distanceFromCentre = abs(p.x - 6.) + .35 * abs(p.z + 67.);
  float front = 44. * sunlight - 4. - distanceFromCentre;
  return vec2(smoothstep(-2.3, 1.3, front), exp(-.39 * front * front));
}
`})),Mt,Nt=e((()=>{Mt=`varying vec3 tone,world,n;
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
`}));function Pt(e,t,n,r){let i=[],a=[],o=[],s=[],c=341;function l(){return((c=Math.imul(c,1664525)+0x3c6ef35f)>>>0)/4294967296}let u=e=>new I(e,5.87+1.02*Math.sin(e*.24),-67+1.86*Math.sin(e*.16)),d=[0xff7233,0xff9d27,0xff4521,0xffb33a,0xea240f,0xffdb44],f=Array.from({length:29},(e,t)=>u(-22+2*t));t.shape(new ze(new Re(f),56,.23,8,!1),Ft,0,0,0),t.box(It,6,11.69,-67,64,.119,.125);for(let e=0;e<201;e++){let r=e>=134,c=-22+56*(r?(e-133.5)/67:e/134),f=u(c),p=e*2.39996,m=(r?.69:1)*(1.34+l()*2.23)*(.89+.17*Math.sin(c*.37)),h=(l()>.54?1:-1)*(2.6+l()*2.9),g=(l()-.5)*5.3,_=.12+l()*.17,v=new ke(d[e%d.length]),y=[],b=r?8:11,x=r?18:26;for(let e=0;e<=x;e++){let t=e/x,n=p+h*t*t*.51,r=m*Math.sin(t*1.95),i=g*t+1.67*Math.sin(t*h),a=f.y+r*Math.sin(n);y.push(new I(Be.clamp(f.x+i,-25.8,37.8),a<3.9?3.9-1.02*Math.tanh((3.9-a)/1.02):a,f.z+r*Math.cos(n)*1.13))}let S=new I,C=new I(0,0,1),w=new I,T=new I;for(let t=0;t<=x;t++){let n=t/x;S.subVectors(y[Math.min(x,t+1)],y[Math.max(0,t-1)]).normalize(),w.crossVectors(S,C).normalize(),C.crossVectors(w,S);let c=(r?.54:1)*_*(1-n*.996)**.62*(1+.46*Math.sin(n*8)),l=i.length/3;for(let r=0;r<b;r++){let u=r*Math.PI*2/b+1.8*n,d=c*(1+.09*Math.sin(u*4-7*n));if(T.copy(y[t]).addScaledVector(C,d*Math.sin(u)).addScaledVector(w,d*Math.cos(u)),i.push(T.x,T.y,T.z),o.push(v.r,v.g*(.61+n),v.b),s.push(n,Math.sin(u),Math.cos(u),e*.618%1),!t)continue;let f=l+r,p=l+(r+1)%b;a.push(f-b,f,p-b,p-b,f,p)}}!r&&e%9==0&&(t.tube(It,f.x,(11.6+f.y)/2,f.z,.024,11.6-f.y),t.box(It,f.x,11.65,(f.z-67)*.5,.069,.08,Math.abs(f.z+67)+.09),n.add(f.x,f.y,f.z,Lt,3.5))}let p=new Ue;p.setAttribute(`position`,new z(i,3)),p.setAttribute(`color`,new z(o,3)),p.setAttribute(`vein`,new z(s,4)),p.setIndex(a),p.computeVertexNormals();let m=new N({vertexColors:!0,uniforms:{sunlight:r},vertexShader:`
      attribute vec4 vein;
      varying vec3 tone,world,n;
      varying vec4 strand;
      void main(){
        tone=color;
        strand=vein;
        world=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:At+`
`+Mt}),h=new B(p,m);return h.name=`Solar braid`,e.add(h),h}var Ft,It,Lt,Rt=e((()=>{V(),jt(),Nt(),Ft=9720873,It=2440267,Lt=0xff7735}));function zt(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=S.front-1;for(let e=0;e<10;e++){let i=S.left+4.5+e*6+(e>=5?6:0),u=[1,2,0,3,4,2,1,4,0,3][e],d=new ke(Vt[e]),f=new pe(Bt[u].map(([e,t])=>new L(e,t))),p=u===1||u===3,m=[9,5,12,6,8][u],h=p?.091:.022,g=(e%2==0?1:-1)*(p?1.63:2.75);for(let t=0;t<=28;t++){let n=t/28,r=f.getPoint(n),u=a.length/3;for(let f=0;f<48;f++){let _=f/48*2*Math.PI,v=Math.cos(m*(_+n*g*.32)),y=r.x*(1+v*(p?.136:.047)*n),b=r.y+h*n*n*n*(v+Math.sin(_+e)),x=(p?.105:.038)*n*n;if(a.push(i+Math.cos(_)*y+x,1+b,l+Math.sin(_)*y),s.push(d.r,d.g,d.b),c.push(Math.sin(_+g*n),Math.cos(_+g*n),n),!t)continue;let S=u+f,C=u+(f+1)%48;o.push(S-48,S,C-48,C-48,S,C)}}t.box(1188145,i,.475,l,.83,.95,.83),t.box(0xb1733b,i,.938,l,.89,.044,.89),t.box(2700600,i,.968,l,.84,.052,.84),t.box(0x9c673a,i,.83,l-.42,.32,.076,.017),n.tube(0xffe2a8,i,.99,l,.29,.02),n.box(0xffb569,i,.94,l,.894,.009,.894),r.add(i,1.124,l,Vt[e],.57)}let u=new Ue;u.setAttribute(`position`,new z(a,3)),u.setAttribute(`color`,new z(s,3)),u.setAttribute(`line`,new z(c,3)),u.setIndex(o),u.computeVertexNormals();let d=new N({vertexColors:!0,side:2,uniforms:{sunlight:i},vertexShader:`
      attribute vec3 line;
      varying vec3 point,tone,thread,n;
      void main(){
        point=position;
        tone=color;
        n=normal;
        thread=line;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:At+`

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
      }`}),f=new B(u,d);f.name=`Window collection`,e.add(f)}var Bt,Vt,Ht=e((()=>{V(),E(),jt(),Bt=[[[.11,0],[.12,.04],[.29,.24],[.28,.4],[.087,.73],[.081,1.04],[.17,1.1]],[[.082,0],[.123,.05],[.11,.15],[.26,.32],[.33,.67],[.3,.73]],[[.096,0],[.15,.06],[.32,.31],[.31,.47],[.21,.62],[.16,.63]],[[.11,0],[.17,.08],[.087,.39],[.105,.61],[.25,.84],[.308,.88]],[[.126,0],[.175,.045],[.25,.41],[.217,.7],[.066,.882],[.053,1.16],[.078,1.19]]],Vt=[0xd4412b,2007223,0xfa8a19,0xe65434,2534825,0xf47b28,4231129,0xb62639,0xe68736,3058608]})),Ut,Wt=e((()=>{Ut=`// Etched layers of the Sound behind an enamelled bronze bezel. The last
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
`}));function Gt(e,t,n,r,i,a,o=!1){let s=document.createElement(`canvas`);s.width=1024,s.height=128;let c=s.getContext(`2d`);c.fillStyle=`#0b1620`,c.fillRect(0,0,1024,128),c.fillStyle=`#ffdea0`,c.textAlign=`center`,c.textBaseline=`middle`,c.font=`bold 73px Arial`,c.fillText(t,512,68,930);for(let e of[6,121])c.fillRect(0,e,1024,2);let l=new Pe(s);l.colorSpace=xe,l.anisotropy=4;let u=new B(new M(a,a/8),new Ve({map:l}));u.position.set(n,r,i),o&&(u.rotation.y=Math.PI),e.add(u)}function Kt(e,t,n,r){let{entry:i,front:a}=S,o=new Re([new I(38.5,0,-39.66),new I(24,0,-44),new I(10.5,0,-47.6),new I(i,0,-50.4),new I(i,0,a+.51)]);for(let e of o.getSpacedPoints(35))n.tube(Zt,e.x,.012,e.z,.107,.017),r.tube(tn,e.x,.023,e.z,.072,.009);let s=a-.24;n.box(Qt,i,3.13,s,6,.29,.37),n.box($t,i,3.27,s,6,.03,.38),r.box(en,i,2.99,s,5.47,.037,.25),Gt(e,`P L A Z A     /     E X I T`,i,3.33,a-.47,4.86,!0);for(let e of[-.28,-.11,.05])n.box(Zt,i,.009,a+e,5.66,.013,.046);let c=[],l=new M(2.76,2.9),u=new De(.023,7,5);for(let o of[-1,1]){n.box(Qt,i+o*2.88,1.5,a,.24,3,.24),r.box(tn,i+o*2.87,1.56,a,.048,2.75,.27);let d=new F;d.name=`Sliding glass door`;let f=new U,p=new B(l,t);p.position.set(o*1.38,1.51,0),d.add(p);for(let e of[.105,2.91])f.box(Zt,o*1.38,e,0,2.76,.18,.085);for(let e of[.026,2.72])f.box($t,e*o,1.5,0,.052,2.94,.088);for(let e of[1.16,1.21])f.box(Xt,o*1.38,e,0,2.76,.015,.021);for(let e=0;e<23;e++)f.shape(u,en,o*(.139+.112*e),1.28,0);for(let e of[-1,1]){let t=new ge(.46,.015,6,40,Math.PI-.16);t.rotateZ((o===1?-.5:.5)*Math.PI+.08),f.shape(t,$t,0,1.79,e*.023);for(let t=-6;t<=6;t++){let n=t*.224,r=t%3==0?.564:.53;f.box($t,o*r*Math.cos(n),1.79+r*Math.sin(n),e*.023,t%3==0?.145:.07,.013,.01,o*n)}}f.mesh(d),d.position.set(i,0,s),e.add(d),c.push(d)}return e=>{c[0].position.x=i-2.79*e,c[1].position.x=i+2.79*e}}function qt(e,t,n,r){let{x:i,z:a}=T,o=new Oe([new L(0,0),new L(.43,.018),new L(.45,.06),new L(.39,.12),new L(.21,.23),new L(.16,.82),new L(.23,.94),new L(.41,1.012),new L(.43,1.12),new L(.389,1.154),new L(0,1.154)],48);t.shape(o,Qt,i,0,a);let s=(e,t,n,r,o)=>{o.shape(new ge(e,t,7,52).rotateX(Math.PI/2),r,i,n,a)};s(.438,.012,.07,$t,t),s(.422,.018,1.111,Xt,t),s(.415,.012,1.056,tn,n),s(.315,.008,1.16,en,n),s(.186,.013,1.16,$t,t);for(let e=0;e<48;e++){let r=e*Math.PI/24,o=e%6==0?.248:.265,s=new Ne(e%6==0?.093:.061,.007,.011).rotateY(-r);n.shape(s,e%6==0?en:tn,i+o*Math.cos(r),1.16,a+o*Math.sin(r)),e%2==0&&t.tube(Xt,i+.196*Math.cos(r),.55,a+.196*Math.sin(r),.012,.72)}let c=new Ve({color:tn}),l=new B(new De(.16,32,16),c);l.name=`Solar braid light control`,l.scale.y=.75,l.position.set(i,1.164,a),e.add(l),r.add(i,1.24,a,tn,.63);for(let e of[.81,.856,.98])s(e,.009,.02,e===.856?en:$t,e===.856?n:t);let u=new ke(0xfff4bd),d=new ke(tn);return e=>c.color.copy(d).lerp(u,Math.min(1,e*6))}function Jt(e,t,n,r){let i=S.entry,a=4.58,o=S.back+.508;for(let[e,n]of[[1.79,.09],[1.96,.036],[2.19,.023]])t.shape(new ge(e,n,9,96),$t,i,a,o);n.shape(new ge(1.72,.016,6,96),tn,i,a,o+.025);for(let e=0;e<72;e++){let n=e*Math.PI/36,r=e%6==0?2.05:2.032;t.box($t,i+r*Math.cos(n),a+r*Math.sin(n),o,e%6==0?.252:.127,.023,.06,n)}let s=new B(new Fe(1.766,96),new N({uniforms:{sunlight:r},vertexShader:`varying vec2 face;
    void main(){
      face=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:Ut}));s.name=`Sunbreak over the Sound`,s.position.set(i,a,o),e.add(s)}function Yt(e,t,n,r,i){let a=S.back;Jt(e,t,n,i);let o=new F;o.position.set(S.right-.097,3.41,-68),o.rotation.y=-Math.PI/2,e.add(o),Gt(o,`G L A S S H O U S E`,0,0,0,11.89);for(let e of[-19,-7,19,31]){for(let n of[-2.63,2.63])t.box(Qt,e+n,.235,a+.83,.21,.47,.64);for(let n=0;n<9;n++)t.box(n%3?8865580:0xb26437,e,.47,a+.51+n*.077,6.32,.089,.064);n.box(tn,e,.39,a+1.064,5.31,.035,.072)}for(let e=0;e<=10;e++){let i=-24+6*e;for(let e of[-1,1])t.box(Qt,i+e*2.57,4,a+.32,.24,8,.39),t.box(Zt,i+e*2.43,4,a+.49,.057,8,.09),n.box(tn,i+e*2.48,3.81,a+.467,.03,6.79,.054);t.box(Zt,i,7.62,a+.38,5.21,.07,.31),n.box(en,i,7.57,a+.48,4.85,.032,.036),r.add(i,7.49,a+.49,tn,1.26,2.61)}let s=new B(new M(65.82,7.42),new N({uniforms:{sunlight:i},vertexShader:`
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:At+`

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
      }`}));return s.position.set(6,3.91,a+.245),e.add(s),t.box(Zt,6,1.75,a+.304,4.65,.66,.15),Gt(e,`S O L A R    B R A I D`,6,1.75,a+.397,4.56),qt(e,t,n,r)}var Xt,Zt,Qt,$t,en,tn,nn=e((()=>{V(),H(),E(),jt(),Wt(),Xt=0xb36735,Zt=5846829,Qt=792612,$t=0xe5ac67,en=0xffe6b6,tn=0xff7935})),rn,an=e((()=>{rn=`uniform sampler2D rain;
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
`}));function on(e){let t=document.createElement(`canvas`);t.width=1024,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#112335`,n.fillRect(0,0,1024,128),n.strokeStyle=`#b47641`,n.lineWidth=4,n.strokeRect(7,7,1010,114),n.font=`bold 68px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.shadowBlur=19,n.shadowColor=`#ff5a12`,n.fillStyle=`#ffe3a8`,n.fillText(`G L A S S H O U S E`,512,65,801);for(let e of[58,966])n.beginPath(),n.ellipse(e,64,13,27,.46,0,2*Math.PI),n.strokeStyle=`#fff3bc`,n.stroke();let r=new Pe(t);r.colorSpace=xe,r.anisotropy=4;let i=new Ve({map:r});for(let t of[!1,!0]){let n=new B(new M(12,1.5),i);t?(n.rotation.y=Math.PI/2,n.position.set(gn+.32,3.41,-68)):n.position.set(6,4.15,G+1.48),e.add(n)}}function sn(e,t,n){let r=[],i=[];function a(e,t,n,a,o=hn,s=gn){let c=r.length/3;r.push(o,e,t,s,e,t,s,n,a,o,n,a),i.push(c,c+1,c+2,c,c+2,c+3)}a(.42,G,8,G,hn,S.entry-3),a(.42,G,8,G,S.entry+3,gn),a(3.14,G,8,G,S.entry-3,S.entry+3);for(let e of[gn,hn]){let t=r.length/3;r.push(e,0,mn,e,0,G,e,8,G,e,8,mn),i.push(t,t+1,t+2,t,t+2,t+3);for(let t=0;t<6;t++){let n=r.length/3;r.push(e,8,-68,e,cn(t),G-3*t,e,cn(t+1),G-3*(t+1)),i.push(n,n+1,n+2)}}for(let e=0;e<6;e++)a(cn(e),G-3*e,cn(e+1),G-3*(e+1));let o=new Ue;o.setAttribute(`position`,new z(r,3)),o.setIndex(i),o.computeVertexNormals();let s=new N({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{rain:{value:l()},seconds:t,sunlight:n},vertexShader:`
     varying vec3 world,n;
     void main(){
       world=(modelMatrix*vec4(position,1.)).xyz;
       n=normal;
       gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
     }`,fragmentShader:At+`
`+rn}),c=new B(o,s);return c.name=`Winter garden glazing`,e.add(c),s}function cn(e){return 8+5*Math.sin(Math.PI*e/6)}function ln(e,t){let n=new P(0),r=new U,i=new U,a=new et,o=r.box.bind(r),s=i.box.bind(i);o(un,6,4,mn,_n,8,.32);for(let e of[-12,24])o(W,e,.31,G,30,.62,.28),o(dn,e,.65,G,30,.06,.32),s(pn,e,.48,G+.17,30,.04,.044);o(W,6,8,G,_n,.65,.37),s(fn,6,7.83,G+.19,_n,.052,.037);for(let e of[hn,gn]){o(W,e,.31,-68,.31,.62,18),o(W,e,8,-68,.31,.61,18);for(let t=1;t<6;t++){let n=cn(t);o(W,e,n/2,G-3*t,.15,n,.14)}for(let t of[2.4,5.4])o(W,e,t,-68,.12,.094,18)}for(let e=0;e<=6;e++){let t=G-3*e;o(W,6,cn(e),t,_n,.17,.2),e%2==1&&s(fn,6,cn(e)-.12,t,_n,.061,.052)}for(let e=0;e<=22;e++){let t=hn+3*e;e!==11&&o(W,t,4,G,.147,8,.23),o(W,t,4,mn+.21,.25,8,.29),e%2==0&&(o(dn,t,4,G+.135,.088,7.7,.061),s(fn,t,2.86,G+.193,.061,1.23,.051),a.add(t,2.87,G+.242,pn,1.6));for(let n=0;n<6;n++){if(e===11&&n<2)continue;let r=cn(n),i=cn(n+1),a=G-3*n-1.5,s=Math.abs(e-11)===1&&n<2;o(W,t,(r+i)*.5,a,s?.256:.154,s?.43:.31,Math.hypot(i-r,3)+.055,0,Math.atan2(i-r,3))}e%3==0&&(o(W,t,7.94,-68,.12,.24,18),o(W,t,11.68,-68,.18,.15,9),s(pn,t,3.8,mn+.42,.22,7.6,.09))}o(W,6,5.4,G,_n,.104,.14);for(let e of[-12,24])o(W,e,2.4,G,30,.104,.14);o(W,6,3.31,G+.57,12.25,.14,1.52),o(un,6,4.15,G+1.29,12.41,1.68,.32),o(dn,6,4.31,G+.57,12.29,.12,1.17),o(W,gn+.136,3.41,-68,.28,1.69,12.36),s(fn,6,3.33,G+1.29,12.31,.046,.34);for(let e of[-1,1]){let t=6+e*6;o(W,t,1.68,G+1.22,.18,3.36,.25),s(pn,t,1.58,G+1.36,.064,2.82,.058)}Pt(e,r,a,n),zt(e,r,i,a,n);let c=Kt(e,sn(e,t,n),r,i),l=Yt(e,r,i,a,n);return on(e),r.mesh(e).name=`Glasshouse frame`,i.mesh(e,!0).name=`Winter garden lights`,a.attach(e),{sunlight:n,openDoors:c,dial:l}}var W,un,dn,fn,pn,G,mn,hn,gn,_n,vn=e((()=>{V(),Xe(),d(),H(),E(),Rt(),Ht(),nn(),an(),jt(),W=2440267,un=924712,dn=9720873,fn=0xffdfa1,pn=0xff7735,{front:G,back:mn,left:hn,right:gn}=S,_n=gn-hn}));function yn(e,t,n,r){let{sunlight:i,openDoors:a,dial:o}=ln(e,t),s=y(),l=document.querySelector(`#braid`),u=l.querySelector(`span`);function d(){l.hidden||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`)||(s.toggle(),r())}return c(l,d,n),window.addEventListener(`keydown`,e=>{e.code!==`KeyE`||e.repeat||e.altKey||e.ctrlKey||e.metaKey||d()},{signal:n}),{sunlight:i,reset(){s.reset(),i.value=0,l.hidden=!0},update(e,t,n){let r=C(e.position,n);a(r.open);let{amount:c,lit:d,pulse:f}=s.advance(t,n);i.value=c,o(c),l.hidden=!r.near;let p=d?`Dim the glass`:`Light the glass`;return u.textContent!==p&&(u.textContent=p),l.getAttribute(`aria-pressed`)!==String(d)&&l.setAttribute(`aria-pressed`,String(d)),{...r,pulse:f}}}}var bn=e((()=>{u(),E(),vn()}));function xn(e,t){let n=Math.floor(e/16)%4,r=e%16,i=0;for(let e of Dn[t])e<=r&&(i=e);if(t===0){let e=n===1?10:11;n<3&&r>=e&&(i=Math.max(i,e)),n===3&&r>=12&&(i=Math.floor(r))}return i}function Sn(){let e=2099;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/0x80000000-1)}function Cn(e){let t=Sn();function n(n,r,i,a=!1){let o=0,s=a?120:184,c=1,l=1,u=0;for(let d=0;d<12e3;d++){o+=kn*(i+s)/On,s*=a?.984:.9968;let f=t();u+=.45*(f-u);let p=Math.sin(o)+.32*Math.sin(o*1.86),m=a?.47*p*c+1.62*(f-u)*l:p*c+f*l*.42;e[(n+d)%q]+=m*r*Math.min(1,d/12),c*=a?.9991:.99947,l*=a?.99948:.986}}function r(n,r,i){let a=0,o=0;for(let s=0;r>1e-4;s++){let c=t();o=.67*o+c-a,e[(n+s)%q]+=(o-.65*c)*r,a=c,r*=i}}for(let e=0;e<4;e++){let t=16*e*K;for(let e of Dn[0])e===4||e===12?n(t+e*K+245,e===4?.19:.22,188,!0):n(t+e*K,e===6?.19:.27,54);e!==3&&n(t+(e===1?10:11)*K,.16,54),n(t+(e%2?7:3)*K+90,.045,201,!0);for(let n=0;n<16;n+=2){let i=n===14&&e!==3;r(t+n*K+(n%4?110:0),i?.12:n%4?.082:.055,i?.99961:.9986)}}r(0,.14,.99988),n(61*K,.12,182,!0),n(62*K,.18,128),n(63*K,.21,89)}function wn(e,t){let n=Sn();function r(r,i,a,o,s=0){let c=On/(440*2**((i-69)/12)),l=new Float32Array(Math.ceil(c*1.08)),u=t?.32:.17+.04*n();for(let e=0;e<l.length;e++){let t=e/l.length;l[e]=2*Math.min(t/u,(1-t)/(1-u))-1+.28*n()}let d=Math.round(a*K),f=0,p=s+.009,m=0;for(let n=0;n<d;n++){let i=t?0:.0034*Math.sin(n*.00138)*Math.min(1,n/7e3),a=m+l.length-c*(1+p+i)+.5,u=Math.floor(a),h=(1-a+u)*l[u%l.length]+(a-u)*l[(u+1)%l.length];l[m]=(h+f)*(t?.484:.497),f=h,m=(m+1)%l.length,p*=s?.9992:.996;let g=Math.min(1,n/39,(d-n)/690);e[(r+n)%q]+=h*g*o}}t?[[28,28,35,40,38,35],[31,31,38,43,40,37],[38,33,38,42,40,38],[33,40,33,45,43,30]].forEach((e,t)=>Dn[1].forEach((n,i)=>r((16*t+n)*K+80,e[i],[2.8,1.1,1.9,2.6,2.4,1.8][i],[1,.65,.83,1,.78,.72][i],i===3?.05:0))):[[[40,47,52,59],[47,52],[55,59,66],[64],[59,62],[59]],[[43,50,55,59],[50,55],[59,62,67],[66],[62,64],[59]],[[50,57,64,66],[50,57],[54,57,62],[64],[59,62],[57]],[[45,52,57,64],[52,57],[55,61,64],[67],[64],[62]]].forEach((e,t)=>Dn[2].forEach((n,i)=>{let a=(16*t+n)*K,o=[3.8,.82,2.7,2.95,1.55,2.15][i];e[i].forEach((e,t)=>r(a+t*151,e,o,[.57,.32,.55,.92,.68,.72][i],i===3?.058:0))}));let i=0,a=0,o=0;for(let n=-2400;n<q;n++){let r=e[(q+n)%q];i+=(t?.006:.024)*(r-i);let s=(r-i)*(t?1.3:3.4),c=s/(1+Math.abs(s));a+=(t?.32:.67)*(c-a),o+=.17*(a-o),n>=0&&(e[n]=t?.26*a:.116*(a+.9*(a-o)))}}function Tn(e,t){let n=e.createBuffer(t===4?2:1,q,On),r=n.getChannelData(0);t===1?Cn(r):wn(r,t===2);let i=r.slice(),a=t===4?n.getChannelData(1):void 0;for(let e=0;e<q;e++)r[e]+=i[(e+q-943)%q]*.11+i[(e+q-1603)%q]*.07,a&&(a[e]=i[e]*.92+i[(e+q-K*3)%q]*.22+i[(e+q-619)%q]*.15);return n}function En(e,t,n){let r=new Map,i=new Map,a,o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=215,o.Q.value=6;let s=e.createGain();s.gain.value=0,n.connect(o).connect(s).connect(t);let c=0,l=0,u=0;function d(t){let n=i.get(t);n&&(n.gain.setTargetAtTime(0,e.currentTime,.003),n.source.stop(e.currentTime+.018),i.delete(t))}function f(n){let f=n?.inside?n.train:0;f!==c&&(s.gain.setTargetAtTime(.36*f,e.currentTime,.13),o.frequency.setTargetAtTime(145+120*f,e.currentTime,.18),c=f);let p=n&&n.level>0?n.mask:0,m=n&&p?n.level:0;if(a!==void 0&&p&&n?.sync?.(e.currentTime-a),l===p&&u===m)return;l=p,u=m;for(let e of i.keys())e&p||d(e);if(!p||!n){a=void 0;return}a??=e.currentTime-n.time;for(let t of[1,2,4])p&t&&!r.has(t)&&r.set(t,Tn(e,t));let h=e.currentTime;for(let o of[1,2,4]){if(!(p&o))continue;let s=i.get(o);if(!s){let n=e.createBufferSource();n.buffer=r.get(o),n.loop=!0;let c=e.createGain();c.gain.value=0,n.connect(c).connect(t),n.start(h,(h-a)%10),s={source:n,gain:c.gain},i.set(o,s)}s.gain.setTargetAtTime(n.level,h,.012)}}return{update:f}}var Dn,On,K,q,kn,An=e((()=>{Dn=[[0,4,6,8,12],[0,3,6,8,11,14],[0,3,6,9,12,14]],On=24e3,K=On*60/384,q=K*64,kn=2*Math.PI}));function jn(e,t){let n=[[2.04,1.55,0,3.68],[2.68,1.55,.03,3.45],[3.57,1.42,.09,2.54],[4.29,1.04,.25,1.68],[4.62,.26,.62,1.27]];for(let r=0;r<3;r++){let i=[],a=[];for(let[e,[o,s,c,l]]of n.entries()){let n=[c,1.37-.11*(o-2.04),l-.22,l];for(let e of[0,1]){let a=r===2&&e?.73:1;for(let c of[-1,1])i.push(o*t,n[r+e],c*s*a)}if(e)for(let n of[0,2,1,3]){let r=4*e+n,i=4*e+[2,0,3,1][n];t>0?a.push(r-4,i-4,i,r-4,i,r):a.push(r-4,i,i-4,r-4,r,i)}}let o=new Ue;o.setAttribute(`position`,new z(i,3)),o.setIndex(a),o.computeVertexNormals(),e.shape(o,r===1?zn:Ln,0,0,0)}for(let n of[-1,1])e.box(Rn,3.03*t,.85,n*1.48,1.87,.32,.11),e.dot(0xfff3cf,4.41*t,.94,n*.68,.206,.244,.28);e.box(Pn,4.61*t,.92,0,.074,.61,.5)}function Mn(e,t,n,r,i){let a=new U,o=t===0?-1:+(t===3),s=o?6.33:8.54,c=-o*1.107;a.box(Ln,c,.74,0,s,1.48,3.08),a.box(zn,c,2.29,0,s,1.7,3.07),a.box(Ln,c,3.32,0,s,.48,3.1),a.box(Ln,c,3.61,0,s,.16,2.49),a.box(Pn,c,-.247,0,s-.35,.502,1.07),a.box(Fn,c,3.694,0,s-.39,.052,1.81);let l=o?3:4;for(let e of[-1,1]){a.box(Rn,c,.854,1.55*e,s,.391,.078),a.box(0xffdb8c,c,3.53,1.343*e,s,.224,.29);for(let n=0;n<l;n++){let r=c+(n-(l-1)/2)*2.045;if(a.box((t+n)%3==0?8247036:0xffae4e,r,2.286,1.543*e,1.738,1.264,.063),i){let i=e*1.589;a.box(Pn,r,2.287,i,.064,1.264,.038),a.box(Pn,r,2.71,i,1.75,.055,.038),a.box(Fn,r,1.52,i,1.84,.09,.043);for(let e of[-1,1]){let o=r+.42*e,s=.08*Math.sin(6*(t*l+n)+e),c=(t*11+n*5+e)%4;c!==1&&(a.dot(3417653,o,2.03+s,i,.16,.18,.054),a.dot(c===2?3225937:6566967,o,1.73+s,i,.27,.21,.061))}a.box(Fn,r,.52,i,1.96,.045,.031),a.box(Pn,r,.22,i,1.88,.29,.033);for(let t=0;t<5;t++)a.box(In,r-.7+.35*t,.22,i+e*.015,.24,.132,.032)}a.box(0xffe4ac,r,3.723,.404*e,1.585,.043,.67)}}if(o&&jn(a,o),t<3){a.box(Pn,4.87,1.75,0,1.29,3.08,2.22);for(let e=-1;e<=1;e++)a.box(Fn,4.716+e*.24,1.74,0,.092,3.31,2.42)}let u=a.mesh(e,!0);if(u.name=`Monorail · car `+(t+1),u.material.onBeforeCompile=e=>{e.uniforms.clock=n,e.uniforms.direction=r,e.vertexShader=`uniform float clock, direction;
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
    `)},!o)return{body:u};let d=new F,f=new F;for(let e of[d,f]){let t=new et;for(let n of[-1,1])t.add(o*4.65,1.18,n*.81,e===d?0xffd795:0xff3822,e===d?3.54:1.87),t.add(o*4.77,1.26,n*.81,e===d?0xdffefe:0xff351b,.54,3.1);t.attach(e),u.add(e)}return{body:u,head:d,tail:f,end:o}}function Nn(e,t=!1){let n=new P(0),r=new P(1),i=Array.from({length:4},(i,a)=>Mn(e,a,n,r,t));return(e,t,a=!1,o)=>{n.value=e,r.value=a?-1:1;for(let e=0;e<i.length;e++){let{body:n,head:a,tail:s,end:c}=i[e],l=t+(e-1.5)*9.25,u=Be.clamp(l/26,0,Math.PI/2);n.position.set(70+Math.min(0,l)+26*Math.sin(u),8,39+26*Math.cos(u)-Math.max(0,l-13*Math.PI)),n.rotation.y=u,e===1&&o&&(o.copy(n.position).y+=3),a&&s&&c&&(a.visible=c*r.value<0,s.visible=!a.visible)}}}var Pn,Fn,In,Ln,Rn,zn,Bn=e((()=>{V(),Xe(),H(),Pn=1121838,Fn=4612984,In=8824239,Ln=0xc8e2ed,Rn=0xff6424,zn=1190723}));function Vn(e){let t=document.createElement(`canvas`);t.width=1536,t.height=1024;let n=t.getContext(`2d`),r=[],i=[],a=[];function o(e,n,o,s,c,l,u,d,f,p=Math.PI){let m=r.length/3;for(let a of[0,1])for(let m of[0,1])r.push(c+(m-.5)*d*Math.cos(p),l+(a-.5)*f,u-(m-.5)*d*Math.sin(p)),i.push((e+3+m*(o-6))/t.width,1-(n+3+(1-a)*(s-6))/t.height);a.push(m,m+1,m+3,m,m+3,m+2)}function s(e,t,r,i,a,o,s=`Arial`){n.fillStyle=o,n.font=`900 `+i+`px `+s+`, sans-serif`,n.textBaseline=`middle`,n.textAlign=`center`,n.fillText(e,t,r,a)}function c(e,t,r,i,a){n.fillStyle=a,n.fillRect(e,t,r,i)}let l=`#ff6e95`,u=`#ffefda`,d=`#66e1db`,f=`#0b121f`,p=`#ffc16c`;c(0,0,1536,1024,f),n.save(),n.translate(768,96),n.transform(1,0,-.21,1,0,0);for(let e=0;e<3;e++)for(let t of[-1,1])c((591+e*43)*t-11,-48,24,88-e*12,[l,p,u][e]);n.shadowColor=`#e94164`,n.shadowBlur=18,s(`RAIN DELAY`,0,2,163,1120,u,`Arial Black`),n.restore(),s(`M o P O P     /     L I V E   R O O M     •     S E A T T L E     2 0 9 9`,768,203,32,1122,d),o(0,0,1536,240,65,4.08,59.3,8.55,1.33),s(`↑   M O N O R A I L   /   E X I T`,512,307,65,956,u),o(0,240,1024,136,65,3.72,44.74,6.41,.863,0),s(`M o P O P    ↑`,1280,302,59,483,u),s(`M O N O R A I L   ↑`,1280,421,48,475,p);for(let{x:e,z:t}of A)o(1024,240,512,136,e,1.62,t,2.56,.68),o(1024,376,512,94,e,1.62,t+.224,2.56,.47,0);s(`RAIN DELAY     /     MIX THE BAND`,512,423,55,974,l),o(0,376,1024,94,65,2.69,43.82,4.41,.382);for(let e=0;e<3;e++){let t=e*512,r=[d,l,p][e];n.save(),n.beginPath(),n.rect(t,472,512,552),n.clip(),c(t,472,512,552,r),c(t+14,486,484,524,f),n.translate(t+256,735),n.rotate([-.33,.17,-.11][e]);for(let t=0;t<26;t++){let i=154-t*5.8;n.strokeStyle=t%5==1?u:r,n.lineWidth=t%3==0?4:2,n.beginPath();for(let r=0;r<=120;r++){let a=r*Math.PI/60,o=i*(1+.09*Math.sin(a*(e+3)+t*.33));n.lineTo(o*Math.cos(a)*(1.02+e*.04),o*Math.sin(a))}n.stroke()}for(let t=0;t<21;t++){let n=9+82*Math.abs(Math.sin(t*5.3+e))*Math.sin(t*.158);c(-202+t*20,-n/2,6,n,u)}n.restore(),s([`SODO`,`BELLTOWN`,`PIKE PLACE`][e],t+256,540,61,438,r,`Arial Black`),s([`STATIC TIDE`,`NITE FERRY`,`SOUND LOSS`][e],t+256,936,47,426,u),s([`04   /   09    •    2087`,`11   /   23    •    2094`,`09   /   30    •    2098`][e],t+256,982,21,407,r),o(t,472,512,552,46.94+e*4.13,3.03,44.73,3.41,3.69,0)}return()=>{let n=new Ue;n.setAttribute(`position`,new z(r,3)),n.setAttribute(`uv`,new z(i,2)),n.setIndex(a);let o=new Pe(t);o.anisotropy=4,o.colorSpace=xe;let s=new B(n,new Ve({map:o}));s.name=`Rain Delay · screenprints and signs`,e.add(s)}}var Hn=e((()=>{V(),ee()}));function Un(e,t,n,r){let i=new ge(.358,.026,6,36);e.box(Xn,n,1.517,r,1.132,2.078,.872);for(let t=0;t<2;t++){let a=.986+t*1.014;e.box(1448230,n,a,r-.456,1.014,.987,.062),e.shape(i,Zn,n,a,Yn);for(let t of[-1,1])e.box(Zn,n+.478*t,a,r-.489,.033,.93,.038)}e.box(Zn,n,2.68,r,1.08,.251,.71),e.box(Xn,n,2.68,r-.363,1.018,.177,.035);for(let t=0;t<9;t++)e.tube(Qn,n-.365+t*.086,2.68,r-.412,.027,.066,0,Math.PI*.5);t.box(0xff4266,n+.409,2.68,r-.389,.086,.059,.018)}function Wn(e){let t=[[.356,0],[.339,.022],[.319,.025+.14*e],[.305,.007+.42*e],[.298,-.011+.72*e],[.286,-.014+e],[.273,-.013+e],[.26,-.022+e],[.222,-.043+e],[.217,-.038+e],[.212,-.048+e],[.16,-.076+e],[.14,-.082+e],[.133,-.067+e],[.125,-.067+e],[.116,-.079+e],[.099,-.051+e],[.067,-.031+e],[.035,-.021+e],[0,-.018+e]],n=new Oe(t.map(([e,t])=>new L(e,t)),40).rotateX(-Math.PI/2),r=new ke,i=new Ie(new Float32Array(n.attributes.position.count*3),3);for(let e=0;e<i.count;e++){let n=e%t.length;r.setHex(n<5?1580071:n<12?3753046:n<15?0xb97243:1779259),i.setXYZ(e,r.r,r.g,r.b)}return n.setAttribute(`color`,i),n}function Gn(e){let t=Wn(0),n=[Wn(.057),Wn(-.041)];t.morphAttributes.position=n.map(e=>e.attributes.position),t.morphAttributes.normal=n.map(e=>e.attributes.normal);let r=new Le({vertexColors:!0,shininess:21,specular:7567496}),i=[0,1].map(n=>{let i=new Te(t,r,Jn.length);return i.name=n?`Rain Delay · upper cones`:`Rain Delay · woofers`,Jn.forEach((e,t)=>i.setMatrixAt(t,new je().makeTranslation(e,.986+n*1.014,Yn))),e.add(i),i}),a=new B(t,r);return(e,t)=>{for(let n=0;n<i.length;n++){let r=n?t:e;a.morphTargetInfluences[0]=Math.max(0,r),a.morphTargetInfluences[1]=Math.max(0,-r);let o=i[n];for(let e=0;e<Jn.length;e++)o.setMorphAt(e,a);o.morphTexture.needsUpdate=!0}}}function Kn(e,t,n){let r=e%10*6.4,i=0;for(let e=0;e<3;e++){if(!(t&1<<e))continue;let a=xn(r,e),o=(r%16-a)/6.4,s=n?.42:1;e===1?s=n?.31:.84:e===2?s=n?.49:.18:(a===4||a===12||a===13)&&(s=n?.91:.21),i+=s*Math.exp(-(e===1?6:10)*o)*Math.sin((n?69:47)*o)}return Be.clamp(1.4*i,-1,1)}function qn(e,t,n){for(let e of Jn)Un(t,n,e,58.12);let r=Gn(e);r(0,0);let i=!0;return(e,t)=>{(t||!i)&&(i=!t,r(Kn(e,t,!1),Kn(e,t,!0)))}}var Jn,Yn,Xn,Zn,Qn,$n=e((()=>{V(),An(),Jn=[57.45,58.65,71.35,72.55],Yn=57.48,Xn=527897,Zn=5465210,Qn=0xb5763c}));function er(e,t,n){let r=new he;r.moveTo(-.099,.51),r.bezierCurveTo(-.266,.78,-.425,.678,-.314,.398),r.bezierCurveTo(-.175,.06,-.441,.07,-.43,-.239),r.bezierCurveTo(-.404,-.706,.44,-.611,.413,-.192),r.bezierCurveTo(.413,.01,.174,.146,.361,.525),r.bezierCurveTo(.417,.671,.24,.648,.083,.462),r.lineTo(-.099,.51);let i=new U;function a(e,t,r,a){let o=new fe(e,{depth:a,bevelEnabled:n,bevelSize:.019,bevelThickness:.012,bevelSegments:2,curveSegments:n?10:5});i.shape(o,t,0,0,r)}a(r,t,-.066,.132);let o=new he;o.moveTo(-.2,.404),o.bezierCurveTo(-.124,.196,-.14,-.06,-.244,-.186),o.bezierCurveTo(-.29,-.34,.049,-.273,.148,-.126),o.bezierCurveTo(.232,.03,.107,.32,.26,.51),o.lineTo(.057,.337),o.lineTo(-.2,.404),a(o,e?ir:or,-.094,.012);let s=e?1.24:1.05;i.box(0xa96536,0,.41+s/2,-.028,.169,s,.13),i.box(2692903,0,.41+s/2,-.096,.157,s,.036);let c=new he;c.moveTo(-.08,0),c.lineTo(-.133,.35),c.bezierCurveTo(-.21,.534,.186,.534,.137,.331),c.lineTo(.086,.17),c.lineTo(.08,0),c.closePath();let l=new fe(c,{depth:.091,bevelEnabled:!1,curveSegments:5});i.shape(l,ar,0,.405+s,-.096);for(let t of[.079,.268])i.box(e?rr:ir,0,t,-.122,.226,.069,.042);i.box(rr,0,-.162,-.108,.207,.046,.062);for(let t of[-1,1])for(let n=0;n<(e?2:3);n++){let r=.524+s+n*(e?.21:.127);i.box(rr,t*.118,r,-.055,.142,.027,.035),i.box(or,t*.19,r,-.054,.052,.059,.038)}if(n){for(let e=0;e<21;e++){let t=.417+s*(2**(e/21)-1);i.box(rr,0,t,-.117,.16,.008,.005),e%3==1&&i.dot(or,0,t+.034,-.122,.011,.011,.004)}for(let t=0;t<(e?4:6);t++)i.box(or,-.057+.114*t/(e?3:5),.134+s*.5,-.152,e?.004:.0028,s+.64,.003);for(let[e,t]of[[-.245,-.276],[-.184,-.361],[-.123,-.305]])i.tube(ar,e,t,-.109,.032,.052,0,Math.PI/2)}return i}function tr(e){for(let t of[!0,!1]){let n=er(t,t?643012:0xf73762,!0).mesh(e);n.name=t?`Rain Delay · bass`:`Rain Delay · guitar`,n.position.set(sr[t?1:2],1.47,57.76),n.rotation.set(-.12,t?-.3:.3,t?-.32:.36,`YXZ`);let r=n.material;r.shininess=42,r.specular.setHex(0xc09779)}let t=er(!1,0xffffff,!1).mesh(new F),n=new Te(t.geometry,t.material,27),r=new Ae,i=[0xfa3228,0xf1d372,4118764,0xdf4d88,0xf37e18,6544297,0xebd4b8];for(let e=0;e<n.count;e++){let t=e/(n.count-1),a=6.8*Math.PI*t,o=1.32-.65*Math.sin(t*3.14);r.position.set(50.26+o*Math.sin(a),1.15+6.73*t,58.05-o*Math.cos(a)),r.rotation.set(-.19,-a,.64+.37*Math.sin(e*1.93),`YXZ`),r.scale.setScalar(.73+.09*Math.sin(9*e)),r.updateMatrix(),n.setMatrixAt(e,r.matrix),n.setColorAt(e,new ke(i[e%i.length]))}n.name=`MoPOP · spiral guitar archive`,e.add(n)}function nr(e,t){let n=-Math.PI/2,r=new ge(1,.028,6,38),i=.49,a=(t,n,r)=>{e.tube(rr,t,(i+r)/2,n,.016,r-i);for(let r=0;r<3;r++){let i=r*2*Math.PI/3,a=new R(.014,.014,.41,6).rotateZ(.81).rotateY(i);e.shape(a,rr,t+Math.cos(i)*.14,.64,n-Math.sin(i)*.14)}};e.tube(6759222,65,1.09,57.95,.59,.91,0,n),e.tube(1446427,65,1.09,57.47,.561,.063,0,n),e.tube(65802,65.246,.904,57.429,.097,.015,0,n);for(let t of[57.47,58.409]){e.shape(r,ar,65,1.09,t,.59,.59,.59);for(let r=0;r<12;r++){let i=r*Math.PI/6;e.tube(rr,65+.581*Math.sin(i),1.09+.581*Math.cos(i),t+.021,.026,.137,0,n)}}for(let e=-6;e<=6;e++)t.box(or,65+e*.041,1.127,57.432,.02,.053+.14*Math.cos(e*.213)**2*Math.cos(e*8)**2,.011);for(let[t,n,r,i,o]of[[64.18,1.29,58.17,.39,.546],[65.73,1.29,57.935,.348,.321],[64.705,1.846,58.034,.274,.391],[65.32,1.81,58.012,.312,.446]]){a(t,r,n),e.tube(0xb52442,t,n,r,i,o);for(let a of[-1,1])e.tube(rr,t,n+a*o*.5,r,i+.02,.055);e.tube(0xead8b7,t,n+o*.5+.03,r,i-.029,.017);for(let a=0;a<9;a++)e.tube(rr,t+i*Math.sin(a*.698),n,r+i*Math.cos(a*.698),.013,o)}for(let[t,n,r,i,o]of[[63.86,2.22,57.99,.502,.157],[64.22,2.63,58.61,.416,-.166],[66.04,2.46,58.5,.546,-.174],[66.26,1.912,57.68,.325,.024]]){a(t,r,n+.13);let s=new Oe([[.021,.088],[.098,.067],[.164,.038],[i,0],[i,-.013],[.157,.025],[.092,.05],[.021,.072]].map(([e,t])=>new L(e,t)),42);e.shape(s,ar,t,n,r,1,1,1,o,-.11),n<2&&e.shape(s,ar,t,n-.037,r),e.tube(ir,t,n+.107,r,.034,.048)}}var rr,ir,ar,or,sr,cr=e((()=>{V(),H(),rr=0xb4c1c4,ir=1118236,ar=0xf9ad45,or=0xffedc6,sr=[65,68.04,61.96]})),lr,ur=e((()=>{lr=`uniform vec3 channels;
uniform float beat;
varying vec2 screen;

float stroke(float x,float w) {
  float a=.002+.6*fwidth(x);
  return 1.-smoothstep(w-a,w+a,abs(x));
}

void main(){
  vec2 p=screen;
  float side=step(1.94,abs(p.x));
  float pos=sign(p.x)*side;
  float part=side>.5?(pos<0.?channels.y:channels.z):channels.x;
  vec3 hue=side>.5?(pos<0.?vec3(.04,.96,.88):vec3(1.,.029,.22)):vec3(1.,.38,.05);
  vec2 q=p-vec2(pos*3.735,-.41);
  float r=length(q);
  float a=atan(q.y,q.x);
  float t=floor((a+3.142)*18.);
  float cell=abs(fract((a+3.142)*18.)-.5);
  float arc=.27+.23*cos(11.*a+beat*.1)+.17*cos(6.*a-1.);
  float amp=part*(.65+.35*sin(t*.67+beat*4.));
  float rail=(stroke(r-1.51,.014)+.7*stroke(r-1.587,.01))*(.36+.73*arc);
  float teeth=step(.053,cell)*stroke(r-1.419,.034+.22*amp);
  float x=floor(p.x*7.);
  float bar=abs(fract(p.x*7.)-.5);
  float height=.13+part*(.73+.49*cos(.19*x+beat*1.7)+.55*sin(x*3.2+beat));
  float bars=step(.089,bar)*step(.08,abs(fract(p.y*11.)-.5))*step(abs(p.y+.27),height);
  float radius=exp(-2.3*r*r);
  float d=sin(.81*p.x+beat*2.)*.35+.16*sin(3.5*p.x-beat);
  float cable=stroke(p.y+.32-d*(.35+part),.013);
  float outer=smoothstep(5.6,6.32,abs(p.x));
  float power=(.19+part)*(rail+teeth+.43*radius+.71*exp(-6.*abs(r-1.4)))+.014;
  power*=smoothstep(0.,.23,abs(abs(p.x)-1.94));
  power=mix(power,.06+(.27+.67*part)*bars+cable*.68,outer);
  power+=.33*stroke(abs(p.y)-2.09,.011);
  gl_FragColor=vec4(hue*power+vec3(.003,.006,.012),1.);
  #include <colorspace_fragment>
}
`}));function dr(e,t,n){let{x:r,z:i}=m;t.box(hr,r,.456,i,3.06,.93,.792),t.box(mr,r,.948,i,m.halfWidth*2,.16,m.halfDepth*2);for(let e of[-1,1])t.box(8862753,r+1.71*e,1.018,i,.124,.227,1.311,0,-.043),t.box(gr,r+e*1.27,.47,i,.114,.94,1.145);t.box(hr,r,.77,i-.598,2.02,.442,.121);for(let e=-14;e<=14;e++)t.box(gr,r+e*.063,.73,i-.665,.025,.233,.019);n.box(0xff7944,r,.957,i-.666,3.281,.021,.036);for(let e=0;e<24;e++){let a=r+1.442-e*.125;t.box(e%4==0?gr:mr,a,1.036,i,.108,.017,1.07),t.box(hr,a,1.055,i-.293,.032,.017,.397);for(let r=0;r<3;r++)t.tube(hr,a,1.078,i+r*.112+.02,.034,.08),n.box(r===2?vr[yr[Math.floor(e/8)]]:_r,a+.005,1.12,i+r*.112,.011,.009,.035);let o=i-.267+.126*Math.sin(e*3.7);t.box(e%8==0?0xc24621:0xe5d4ae,a,1.087,o,.091,.061,.058);for(let e=0;e<5;e++)t.box(gr,a+.039,1.056,i-.432+.074*e,.034,.012,.009)}let a=[];for(let n=0;n<3;n++){let o=new U,s=r+.994-yr[n]*.999;t.box(hr,s,1.184,i+.498,.987,.337,.193,0,.18);for(let e=-1;e<7;e++)for(let t=0;t<8;t++){let r=s+(t-3.5)*.125;e<0?o.box(vr[n],r,1.061,i-.556,.082,.044,.076):o.box(vr[n],r,1.087+e*.033,i+.348+e*.006,.074,.017,.018)}a.push(o.mesh(e,!0))}return a}function fr(e,t,n){let r=new R(.069,1.484,7.04,24,1,!0),i=new Te(r,new N({uniforms:{channels:t,beat:n},transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`uniform vec3 channels;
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
     }`}),3);for(let[e,t]of sr.entries())i.setMatrixAt(e,new je().makeTranslation(t,4.01,57.97)),i.setColorAt(e,new ke(vr[e]));i.name=`Live room · three spotlights`,e.add(i)}function pr(e,t,n,r,i,a){t.box(hr,61.86,.223,58.415,34.28,.462,3.34);for(let e of[.052,.381])n.box(0xf6773a,61.86,e,56.727,34.28,.018,.031);for(let e=0;e<62;e++)t.box(e%2?3613232:4400178,45.09+e*.55,.463,58.42,.545,.02,3.338);let o=dr(e,t,n),s=new B(new M(26.5,4.28),new N({uniforms:{channels:i,beat:a},vertexShader:`varying vec2 screen;
   void main(){screen=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:lr}));s.position.set(65,2.617,59.661),s.rotation.y=Math.PI,s.name=`Live room · instrument wall`,e.add(s),t.box(hr,65,4.084,59.38,8.738,1.43,.123);for(let[e,i]of sr.entries()){if(t.tube(mr,i,.481,58.029,e?.893:1.86,.06),e){t.tube(gr,i,.86,57.92,.045,.78);for(let e of[-1,1])t.tube(gr,i+e*.111,1.049,57.782,.021,.383,0,Math.PI*.5),t.tube(hr,i+e*.111,1.09,57.609,.028,.122),t.tube(mr,i+e*.111,.98,57.92,.033,.34,-e*.771)}let a=new ge(e?.887:1.85,.027,6,68);n.shape(a,vr[e],i,.515,58.029,1,1,1,0,Math.PI/2),t.tube(mr,i,7.729,57.97,.332,.494),t.tube(gr,i,8.69,57.97,.062,1.881),n.tube(vr[e],i,7.477,57.97,.296,.042),r.add(i,7.417,57.97,vr[e],1.56);for(let t of[-1,1])r.add(i+.66*t,.57,57.18,vr[e],.648)}let c=qn(e,t,n);for(let e of[56.31,73.69])for(let r=0;r<6;r++){let i=1.04+.56*r;t.box(mr,e,i,57.41,.978,.494,.67),t.box(hr,e,i,57.063,.891,.392,.065),n.box(0xff692c,e+.274,i-.086,57.02,.127,.037,.041)}t.tube(gr,50.26,4.995,58.05,.218,9.14);for(let e=0;e<5;e++){let t=new ge(1.8-.78*Math.sin(e*.785),.024,6,48);n.shape(t,vr[(e+2)%3],50.26,.568+e*1.862,58.05,1,1,1,0,Math.PI/2)}return nr(t,n),tr(e),fr(e,i,a),(e,t,n)=>{c(t,n),o.forEach((t,n)=>{let r=e.getComponent(n);t.material.color.setScalar(.13+1.76*r),t.geometry.setDrawRange(0,288*(1+Math.round(7*r)))})}}var mr,hr,gr,_r,vr,yr,br=e((()=>{V(),H(),$n(),ee(),cr(),ur(),mr=2303537,hr=527897,gr=5465210,_r=0xffe0b6,vr=[0xffa23c,2221017,0xff347a],yr=[1,0,2]}));function xr(e,t,n){let r=new Ve({color:7391962,transparent:!0,opacity:.13,depthWrite:!1,side:2,forceSinglePass:!0}),i=[];t.box(Er,Rr,4.72,J,8.08,3.44,.24),t.box(Dr,Rr,2.698,J-.34,4.67,.496,.23),t.box(Dr,Rr,3.721,J+.253,6.6,.95,.32);for(let e of[3.252,4.19])n.box(Nr,Rr,e,J+.428,6.45,.029,.06);for(let a of[-1,1]){t.box(kr,Rr+3.41*a,1.54,J,1.31,3.08,.229),t.box(Ar,Rr+2.729*a,1.55,J,.18,3.1,.54),n.box(jr,Rr+2.651*a,1.51,J,.047,3.02,.638);let o=new F;o.name=`MoPOP · foyer door`;let s=new B(new M(2.66,2.96),r);s.position.set(a*1.33,1.51,0),o.add(s);let c=new U;for(let e of[.033,2.623])c.box(Ar,a*e,1.51,0,.066,3.02,.122);for(let e of[.07,2.96])c.box(kr,a*1.33,e,0,2.658,.138,.11);for(let e=0;e<27;e++){let t=.042+.34*(.5+.5*Math.sin(4.16*e))*Math.sin(.119*e);c.box(e%5?Pr:jr,(.1+.093*e)*a,1.316,0,.037,t,.026)}c.box(Mr,a*1.33,.126,0,2.59,.015,.125),c.mesh(o,!0),e.add(o),i.push(o)}for(let e of[J-.28,J-.1,J+.08])t.box(Ar,Rr,.014,e,5.6,.028,.056);return e=>{i[0].position.set(Rr-2.69*e,0,J-.102),i[1].position.set(Rr+2.69*e,0,J-.102)}}function Sr(e){let t=new U,n=new U,r=new Re([new I(78,.02,-21),new I(70.4,.02,3),new I(65,.02,24.5),new I(Rr,.02,J-.5)]);for(let[e,i]of r.getSpacedPoints(58).entries())t.tube(Ar,i.x,.009,i.z,.109,.018),n.tube(e%4?jr:Pr,i.x,.022,i.z,.071,.015);for(let{x:e,z:r}of A){t.box(Er,e,.976,r+.11,2.61,1.952,.21);for(let t of[1.258,1.987])n.box(jr,e,t,r+.11,2.61,.042,.29);for(let t=0;t<12;t++)n.box(t%3?jr:Mr,e-1.1+.2*t,.664,r,.064,.14+.62*Math.sin(t*5)**2,.046)}t.mesh(e),n.mesh(e,!0)}function Cr(e,t){let n=new R(.748,.748,.076,48).rotateZ(-Math.PI/2),r=new Fe(.218,32).rotateY(Math.PI/2),i=new ye(.985,1,52).rotateY(Math.PI/2),a=[jr,Nr,Pr,Mr,0xea3355];for(let o=0;o<7;o++){let s=45.71+o*1.937;e.box(4466224,44.668,3.11,s,.127,4.407,1.88);for(let c=0;c<2;c++){let l=2.214+c*1.914,u=a[(o*3+c)%a.length];e.box(1582645,44.751,l,s,.104,1.801,1.801),e.shape(n,Dr,44.846,l,s);for(let t of[.279,.402,.577,.641,.729])e.shape(i,t>.7?Ar:kr,44.886,l,s,1,t,t);t.shape(r,u,44.89,l,s),e.shape(r,Dr,44.897,l,s,1,.113,.113),t.box(Pr,44.913,l-.072,s,.013,.023,.201),t.box(u,44.838,l-.818,s-.5,.018,.048,.463),e.box(Ar,44.833,l-.817,s+.271,.018,.048,.891)}e.box(Dr,44.91,.929,s,.456,.118,1.879);for(let t=0;t<25;t++){let n=t%5?[kr,Or,Ar,Er][(t+o)%4]:a[(o+t)%5];e.box(n,44.92,1.119,s-.862+t*.071,.432,.28+.051*Math.sin(7*t+o),.061)}}for(let e of[1.362,5.278])t.box(Nr,44.808,e,51.521,.05,.034,13.55);for(let n=0;n<73;n++){let r=44.655+n*.184,i=.26+.125*Math.cos(n*1.814),a=1.04+2.62*(.51+.49*Math.cos(n*1.45))*Math.sin(n*.0436);e.box(n%3?6236464:Ar,79.045,3.368,r,i,5,.156),t.box(n<24?Mr:n<49?Nr:jr,79.023-i*.5,3.02,r,.051,a,.051)}}function wr(e,t,n,r){let i=t.box.bind(t),a=n.box.bind(n),o=Ir-Fr,s=(Fr+Ir)/2;i(Dr,s,2.4,Lr,o,4.8,.26),i(kr,s,10.69,Lr,o,.98,.26);for(let e of[Fr+.11,Ir-.11]){i(Er,e,3.15,52.23,.22,6.3,15.94);let n=new he;n.moveTo(0,0),n.lineTo(0,4.8),n.lineTo(13.81,0),n.closePath();let r=new fe(n,{depth:.18,bevelEnabled:!1}).rotateY(Math.PI/2);t.shape(r,kr,e-.09,6.3,Lr)}for(let[e,t]of[[Fr,Rr-4],[Rr+4,Ir]])i(Or,(e+t)/2,3.1,J+.16,t-e,6.2,.185);for(let e=0;e<37;e++){let t=69.36+e*.26,n=.24+3.03*Math.sin(e*.087)*(.55+.45*Math.cos(e*.97));i(e%2?Dr:Er,t,3,J+.303,.227,5.83,.094),a(e%6?Nr:jr,t,3,J+.365,.054,n,.051)}for(let e of[44.71,49.05,53.4,57.75,61.9,68.1,72.25,76.6,79.07])i(kr,e,7.41,Lr-.1,.152,5.48,.27),a(Ar,e,7.41,Lr-.25,.041,5.4,.031);for(let e of[4.8,10.18])i(Ar,s,e,Lr-.115,o,.18,.31),a(e>5?jr:Nr,s,e,Lr-.279,o,.043,.039);let c=new B(new M(o,5.31),new N({uniforms:{grain:{value:l()}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;uniform sampler2D grain;
     void main(){
       vec3 v=normalize(cameraPosition-p);
       float grainy=texture2D(grain,p.xy*vec2(.693,.029)).r;
       float strip=pow(max(0.,cos(v.x*26.+p.x*.18+.12*grainy)),26.);
       vec3 shade=mix(vec3(.079,.23,.34),vec3(.98,.28,.08),strip);
       gl_FragColor=vec4(shade,.064+.105*strip+.074*grainy);
       #include <colorspace_fragment>
     }`}));c.name=`MoPOP · track window`,c.position.set(s,7.49,Lr),e.add(c);let u=Math.atan2(4.8,13.81);for(let e=0;e<54;e++){let t=Fr+.34+e*.647;i(e%2?Or:Er,t,8.454,53.245,.612,.27,14.62,0,-u),i(Ar,t+.271,8.28,53.245,.05,.106,14.62,0,-u),e%4==1&&a(e%12==1?jr:Nr,t,8.297,53.245,.053,.046,14.55,0,-u)}i(Er,s,6.17,45.31,o,.23,2.26);for(let e of[45.7,48.64,52.19,56.12,59.55]){let c=j(e)-.81;i(Dr,s,c,e,o,.34,.23),a(jr,s,c-.13,e-.115,o,.052,.039);for(let i=0;i<11;i++){let a=46.1+3.07*i;t.tube(kr,a,c-.29,e,.197,.4),n.tube(Pr,a,c-.509,e,.144,.036),i%2==1&&r.add(a,c-.55,e,Nr,.69)}}for(let e=0;e<26;e++){let t=44.81+e*1.348;i(e%2?kr:Dr,t,2.34,Lr-.24,.89,4.68,.19),a(e%3?jr:Nr,t+.51,2.43,Lr-.271,.064,4.56,.117)}for(let e of[Fr+.42,Ir-.42])i(Dr,e,.43,52.24,.59,.86,15.82),a(Nr,e,.3,52.24,.618,.057,15.68);for(let e of[47.7,55.7,74.3])i(kr,e,.184,45.01,4.75,.36,.67),i(Ar,e,.4,45.01,4.84,.114,.746),a(Nr,e,.343,45.363,4.55,.044,.047)}function Tr(e,t,n){let r=new F;r.name=`MoPOP · Rain Delay`,e.add(r);let i=new U,a=new U,o=new et,s=xr(r,i,a);Sr(e),wr(r,i,a,o),Cr(i,a);let c=Vn(e),l=pr(r,i,a,o,t,n);c();let u=i.mesh(r);u.name=`MoPOP · auditorium and stage`;let d=u.material;return d.specular.setHex(5523034),d.shininess=24,a.mesh(r,!0),o.attach(r),(e,t,n,r)=>{s(e),l(t,n,r)}}var Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,J,Fr,Ir,Lr,Rr,zr=e((()=>{V(),H(),Xe(),d(),ee(),Hn(),br(),Er=1185833,Dr=461589,Or=3285301,kr=5333624,Ar=0xb77742,jr=0xff336f,Mr=4515787,Nr=0xff9838,Pr=0xffe4bd,{front:J,left:Fr,right:Ir,back:Lr,entry:Rr}=f}));e((()=>{}));function Br(e,t,n,r){let i=e*6.4;for(let e=0;e<3;e++){let a=0;if(t&1<<e){let t=i%16-xn(i,e);a=n?.92:.38+.62*Math.exp(-1.26*t)}r.setComponent(e,a)}}function Vr(e,t,n){let r=new P(new I),i=new P(0),a=Tr(e,r,i),o=new F;o.name=`MoPOP · gallery train`,e.add(o);let s=Nn(o,!0),l=w(),u=document.querySelector(`#mixer`),d=Array.from(u.querySelectorAll(`[data-stem]`)),f=u.querySelector(`#transport`),p=f.querySelector(`span`),m=document.querySelector(`#sound`),_=u.querySelector(`#monitor`),v=()=>!u.hidden&&!document.body.classList.contains(`clean`)&&!document.querySelector(`dialog[open]`),y=-1,b=0;function x(e){v()&&(l.toggle(e),n())}for(let e of d)c(e,()=>x(Number(e.dataset.stem)),t);return c(f,()=>x(0),t),c(_,()=>{v()&&!m.hidden&&m.getAttribute(`aria-pressed`)===`false`&&m.click()},t),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||!v()||(e.code===`KeyE`&&x(0),/^(Digit|Numpad)[1-3]$/.test(e.code)&&x(Number(d[Number(e.code.slice(-1))-1].dataset.stem)))},{signal:t}),t.addEventListener(`abort`,()=>{u.hidden=!0},{once:!0}),{levels:r,reset(){l.reset(),u.hidden=!0,b=0,y=-1},update(e,t,n,c){let f=g(e.position,n),m=l.update(f,t);!n&&(b>0||e.position.z>29&&e.position.x>35)&&(b+=t);let{offset:_,back:v}=h(b,n),x=n?0:1-Be.smoothstep(Math.abs(_+5),13,33);if(o.visible=!c,o.visible&&s(n?0:b,_,v),Br(m.time,m.mask,n,r.value),i.value=n||!m.mask?0:m.time*1.6,a(f.open,r.value,m.time,n||!m.level?0:m.mask),u.hidden===f.near&&(u.hidden=!f.near),y!==m.mask){y=m.mask,p.textContent=m.mask?`Stop`:`Play`;for(let e of d)e.setAttribute(`aria-pressed`,String(!!(m.mask&Number(e.dataset.stem))))}return{...f,music:{...m,train:x,sync:l.sync}}}}}var Hr=e((()=>{V(),u(),ee(),An(),Bn(),zr()})),Ur,Wr=e((()=>{Ur=`uniform float seconds;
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
`}));function Gr(e){let t=new U,n=new U,r=new et,i=new R(.112,.154,.165,10),a=new R(.084,.084,.061,10),o=[];for(let[e,s]of ti.entries()){let{count:c,radius:l,height:u,start:d,lamp:f}=s;for(let s=0;s<c;s++){let p=d+s*Xr/c,m=l*Math.cos(p),h=l*Math.sin(p);o.push(p,e,l,u),e===0&&(t.dot(Qr,m*.962,u-.163,h*.962,.212,.162,.212),n.shape(a,0xc4ffff,m,u-.121,h,1.79,.43,1.79)),t.shape(i,Qr,m,u-.087,h),n.shape(a,f,m,u-.016,h),r.add(m,u+.044,h,f,e===1?.48:.78)}}for(let e=0;e<12;e++){let r=[];for(let t=0;t<=12;t++){let n=t/12*1.309,i=e*Xr/12+.47*Math.sin(n-.43),a=2.774*Math.cos(n);r.push(new I(a*Math.cos(i),.72+2.77*Math.sin(n),a*Math.sin(i)))}let i=new Re(r);t.shape(new ze(i,20,.078,6),Qr,0,0,0),n.shape(new ze(i,20,.019,4),ei,0,0,0,1.024,1.023,1.024)}function s(e,r,i,a,o=!1){let s=new ge(e,i,6,96).rotateX(Math.PI/2);(o?n:t).shape(s,a,0,r,0)}return t.shape(new R(2.8,3.19,.486,72),$r,0,.54,0),s(3.052,.513,.047,4715775,!0),s(2.815,.735,.076,Qr),s(.618,3.431,.068,Qr),s(.55,3.462,.035,ei,!0),t.mesh(e).name=`Aurora · bronze ribs and nozzles`,n.mesh(e,!0).name=`Aurora · running lights`,r.attach(e),o}function Kr(){let e=new Oe([[10.23,0],[10.27,.094],[10.48,.146],[10.48,.356],[10.41,.443],[10.36,.45],[9.834,.45],[9.801,.389],[9.801,.31]].map(([e,t])=>new L(e,t)),160),t=new Fe(9.82,160).rotateX(-Math.PI/2).translate(0,.36,0),n=new De(2.75,72,24,0,Xr,0,Math.PI/2).translate(0,.72,0);return Ye([t,e,n])}function qr(e){let t=[];for(let n=0;n<e.length;n+=4)for(let r=0;r<Zr;r++)t.push(e[n],e[n+1],e[n+2],e[n+3],r);let n=new Ue,r=new Je(new Float32Array(t),5);return n.setAttribute(`position`,new le(r,3,0)),n.setAttribute(`lip`,new le(r,1,3)),n.setAttribute(`seed`,new le(r,1,4)),n}function Jr(e){let t=new M(1,1,1,100),n=new _e;return n.setIndex(t.index),n.setAttribute(`position`,t.attributes.position),n.setAttribute(`port`,new me(new Float32Array(e),4)),n.instanceCount=e.length/4,n}function Yr(e){let t=new F;t.name=`Aurora`,t.position.set(n.x,0,n.z),e.add(t);let r=Gr(t),i=new P(0),a=new P(-1),o=new P(new I),s=new N({uniforms:{grain:{value:l()},seconds:i,score:o},vertexShader:`
      varying vec3 point, up, sight;
      void main(){
        point=position;
        up=normal;
        sight=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Ur}),c=new B(Kr(),s);c.name=`Aurora · water, dome and coping`,t.add(c);function u(e){return new N({uniforms:{seconds:i,elapsed:a},defines:e?{FLOW:1,DROPS:1}:{FLOW:1},vertexShader:Ur,fragmentShader:`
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
        }`,side:2,forceSinglePass:!0,blending:2,depthWrite:!1,transparent:!0})}let d=new B(Jr(r),u(!1)),f=new Ee(qr(r),u(!0));d.name=`Aurora · water arcs`,f.name=`Aurora · spray`;for(let e of[d,f])e.geometry.boundingSphere=new ue(new I(0,6,0),12),t.add(e);return(e,t,n)=>{d.visible=f.visible=!n,i.value=n?0:e,a.value=t;let s=Be.smoothstep;if(n){let e=t<0||t>=16?-1:Math.floor(t/4);e===3?o.value.set(.46,.18,0):o.value.set(+(e>=0),+(e>=1),+(e===2))}else{let e=t<4?ti[0].count:t<8?ti[0].count+ti[1].count:r.length/4;d.geometry.instanceCount=e,f.geometry.setDrawRange(0,e*Zr),o.value.set(s(t,0,1)*(1-s(t,13,16)),s(t,4,5)*(1-s(t,12,15)),s(t,8,9.5)*(1-s(t,11.5,14)))}}}var Xr,Zr,Qr,$r,ei,ti,ni=e((()=>{V(),Ze(),t(),Xe(),d(),H(),Wr(),Xr=2*Math.PI,Zr=486,Qr=9855040,$r=1190717,ei=0xffd289,ti=[{count:12,radius:2.662,height:1.85,start:Xr/24,lamp:4584703},{count:16,radius:9.09,height:.56,start:Xr/32,lamp:0xb693ff},{count:8,radius:.78,height:3.48,start:Xr/16,lamp:ei}]}));function ri(e){e.dot(xi,0,0,0,3.72,3.72,2.31);for(let t=-3;t<=3;t++){let n=t*.92;e.loop(t%2?bi:wi,0,n,0,Math.sqrt(14-n*n),.14,0,Math.PI/2)}e.loop(Ci,0,0,0,5.71,.37,.42,1.23),e.loop(Y,0,0,0,6.4,.09,.42,1.23),e.dot(Si,4.32,4.34,1,.87,.87,.87)}function ii(e){for(let t=0;t<=34;t++){let n=t/34*Math.PI*1.38,r=.04+1.21*Math.sin(t/34*Math.PI);e.dot(t<16?Y:Ci,4.35*Math.cos(n+1.65),4.35*Math.sin(n+1.65),0,r,r,.57*r)}e.flare(bi,.2,1,0,2.47),e.flare(Y,3.22,3.94,0,1.43),e.flare(Si,4.8,.27,0,.72)}function ai(e){for(let t=-5;t<=5;t++){let n=1+8*Math.sin(.8*t+1)**2;e.box([bi,xi,wi,Si,Ci][Math.floor((t+5)*.45)],t,0,0,.64,n,.85),e.box(Y,t,n*.5+.51,0,.64,.29,.85)}}function oi(e){for(let t of[-1,1]){let n=[];for(let r=-16;r<=16;r++){let i=t*3.22*Math.sin(r*.27),a=t*3.22*Math.cos(r*.27);n.push([i,r*.55,a]),t===1&&r%2==0&&e.beam(Y,.109,[i,r*.55,a],[-i,r*.55,-a])}e.beam(t===1?bi:Si,.48,...n)}}function si(e){e.dot(0xff5934,0,0,0,3.2,3.2,2),e.loop(Y,0,0,.1,3.7,.25);for(let t=0;t<16;t++){let n=Math.PI*t/8;e.shape(new We,t%2?Si:Ci,-4.96*Math.sin(n),4.96*Math.cos(n),0,.36,t%2?.7:1.28,.26,n)}}function ci(e){e.shape(new We,bi,0,2.51,0,3.8,4.52,1.5,-.32),e.beam(Si,.28,[-1.32,-1.66,0],[-.13,-3.48,0],[-2.25,-6.32,0],[.42,-8.42,0]);for(let t=0;t<3;t++)e.flare(Y,2.5+t,-2*t,0,.62)}function li(e){let t=new De(1,10,8);for(let n=0;n<8;n++){let r=Math.PI*n/4;e.shape(t,n%2?Si:wi,-3.2*Math.sin(r),3.2*Math.cos(r),0,1.26,2.75,.85,r)}e.dot(Y,0,0,1.1,1.93,1.93,1.35)}function ui(e){for(let t=-2;t<=2;t++)e.box(Y,t,1,0,.21,8.2,.21);e.beam(bi,.55,[-4.7,6,0],[-3.42,4,0],[-4,-1,0],[0,-3,0],[4,-1,0],[3.42,4,0],[4.7,6,0]),e.box(Ci,0,4.59,0,8,.42,.62),e.box(bi,0,-4,0,1.32,2.1,1),e.box(xi,0,-5,0,6,.76,1)}function di(e){for(let t=0;t<4;t++){let n=[];for(let e=0;e<=18;e++){let r=Math.PI*e/18,i=5.9-t*1.38;n.push([Math.cos(r)*i,Math.sin(r)*i-2.8,t*.42])}e.beam([Si,Ci,bi,xi][t],.52,...n)}e.flare(Y,0,-4.68,1,1.67)}function fi(e){for(let t=0;t<3;t++)e.beam([Si,Ci,Y][t],.32,[-2,-3,0],[t+.5,-1,0],[t+2,2,0],[t+3,t+4,0]);e.flare(Y,-2,-3,.5,3.74),e.flare(bi,-3,3,0,1.31)}function pi(e){for(let t=0;t<3;t++)e.loop([xi,bi,Si][t],0,0,0,5.73,.27,t*Math.PI/3,1.19);e.dot(Y,0,0,0,1.33,1.33,1.33)}function mi(e){for(let t=-5;t<=5;t++)e.box(t<0?Si:Ci,0,t,0,Math.sqrt(31-t*t)*2,.79,.52);e.beam(bi,.39,[-6,-4,1],[-3,-2,1],[-1,-3,1],[2,1,1],[6,-4,1])}function hi(e){let t=[[-4,8,0],[-2,5,0],[-2,2,1],[0,-1,1],[4,-2,0],[3,-7,-1],[-1,-6,0],[0,-1,1]];for(let n=1;n<t.length;n++)e.beam(xi,.14,t[n-1],t[n]);for(let n of t.slice(0,-1))e.flare(Y,...n,1.48)}function gi(e){for(let t=-1;t<=1;t++){let n=t===0?2.48:-1.74,r=t*6.6;e.dot(t===0?Si:0xff5936,n,r,0,2.84,3.14,2.84);for(let t of[-1,1])e.box(Y,n,r+t*2.7,0,3.45,.62,2);e.box(Ci,n,r-3.59,0,.49,1.5,.64)}}function _i(e){for(let t=-1;t<=1;t++){let n=new We(1);e.shape(n,[Si,bi,wi][t+1],t*3.4,t?0:2,0,1.95,t?5:8,1.61,-.16*t)}}function vi(e){e.beam(Ci,.83,[3,8,0],[-3,0,0],[3,0,0],[-3,-8,0]);for(let t=-1;t<=1;t++)e.flare(bi,t*3.34,-10,0,.89)}function yi(e,t,n,r,i,a,o,s,c){let l=Ti[r];if(!l)return;let u=new pt;l(u);let d=u.project(e,t,`Science and arts · `+l.name),f=Math.abs(i-26)>Math.abs(a),p=f?Math.sign(26-i)*Math.PI/2:a>0?Math.PI:0;d.geometry.computeBoundingBox();let m=(f?s:c)/2,h=d.geometry.boundingBox,g=o*(r>=100?.75:.58),_=Math.min((f?c:s)/13,(o-g-.9)/h.max.y,(g-.9)/-h.min.y),v=m+.35+_*(.95-h.min.z);return n.add(i+Math.sin(p)*(m+.36),g,a+Math.cos(p)*(m+.36),[5147563,0x9d5161,6573466][r%3],_*11),d.rotation.y=p,d.scale.setScalar(_),d.position.set(i+Math.sin(p)*v,g,a+Math.cos(p)*v),e=>{d.rotation.y=p+.126*Math.sin(r+e*.57),d.position.y=g+.51*Math.sin(e*.85+r),(l===pi||l===si||l===li)&&(d.rotation.z=e*.18)}}var bi,xi,Y,Si,Ci,wi,Ti,Ei=e((()=>{V(),dt(),bi=5439474,xi=3508991,Y=0xffefac,Si=0xff438b,Ci=0xff9933,wi=0xb765ff,Ti={2:di,5:ci,7:ai,9:ii,12:mi,14:ui,16:si,18:li,21:fi,111:gi,113:ri,119:pi,217:hi,222:oi,224:_i,227:vi}}));function Di(e){let t=new U,n=new Ce(1),r=19,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(e,r,a,o){for(let s=0;s<11;s++){let c=2.4*s,l=s===0?0:1.38*i()**.4,u=s===0?1.34:.57+i()*.66,d=o?[0xaa3628,0xe66627,9713468,7815224]:[1399371,1993061,1128512,2585450];t.shape(n,d[s%4],e+l*Math.sin(c),r+.79-l+i(),a+l*Math.cos(c),u,u*.81,u,c,2*c)}}function o(){let n=t.mesh(e);n.name=`Copper maples and evergreen canopy`,Array.isArray(n.material)||n.material.dispose(),n.material=new N({uniforms:{leaves:{value:l()}},vertexColors:!0,vertexShader:`varying vec3 world,ink,surface;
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
 }`})}return{cluster:a,finish:o}}var Oi=e((()=>{V(),d(),H()}));function ki(e,t,n){let r=new Te(new Ne,$e(e,t,!0),1e3),i=new je,a=new ke,o=new et,s=[],c=0;for(let l=0;l<3;l++){let u=23+l*11;for(let d=0;d<u;d++){let f=(d+n()*.36)*Math.PI*2/u,p=156+l*66+n()*15,m=26+p*Math.cos(f),h=p*Math.sin(f),g=19+(.24+.76*Math.max(0,Math.cos(f-2.59)))*(56+l*79)*n(),_=16+n()*14,v=15+n()*13,y=n(),b=n();if(.78*m+h<-300||m<0&&Math.abs(h-65)<31||m<0&&Math.abs(h+.32*m)<30&&g>85)continue;let x=l===1&&d===16?38:l===2&&d===24?81:g;function S(e,t,n,o,s,l=0,u=0){r.setMatrixAt(c,i.makeScale(t,n,o).setPosition(m+l,e,h+u)),r.setColorAt(c++,a.setRGB(s,y,b))}S(x/2,_,x,v,0);let C=yi(e,t,o,l*100+d,m,h,x,_,v);if(C&&s.push(C),S(x+.44,_+.32,.88,v+.32,.5),S(x+.94,_+.36,.16,v+.36,1),S(x+3,_*.6,4.5,v*.7,0),x>65){S(x+8,.33,11,.33,1);for(let e of[-1,1])S(x*.58,.21,x*.7,.26,1,e*_/2,-Math.sign(h)*v/2)}}}return r.count=c,e.add(r),o.attach(e),()=>{for(let e of s)e(t.value)}}function Ai(){let e=[],t=[9778499,0xeb9441,1402221,8147577,1589625,3297614],n=[0xff9054,0xefa564,9240558,0xfc85ee,6215423];function r(r,i,a,o,s){let c=e.length;e.push({x:r,z:i,yaw:a,gear:o,height:.94+c*17%13*.01,coat:t[c%6],accent:n[c%5],walk:s})}for(let[e,t]of[.46,.61,1.74,2.28,2.98,3.21,4.56,4.77,5.4].entries()){let n=11.72+e%2*.4;r(48+n*Math.cos(t),-30+n*Math.sin(t),-Math.PI/2-t,e%2?`umbrella`:`phone`)}for(let e=0;e<15;e++){let t=e*2.4+(e===13?.19:0),n=23.86+e%3*.75;r(n*Math.cos(t),n*Math.sin(t),-Math.PI/2-t,e%3==0?`phone`:e%3==1?`pack`:`umbrella`)}return r(33,-14,-1,`umbrella`,[38,-9,9]),r(31,-6,1,`pack`,[47,-13,19]),r(35,-10,2.7,`cap`,[19,-6,2]),r(45,-46,-1.3,`umbrella`,[35,2,11]),r(46,-44,-1.4,`cap`,[30,1.5,15]),r(33,17,1.4,`umbrella`,[43,9,23]),r(-25,-38,1.5,`phone`,[34,-4,17]),r(78,-34,.2,`phone`),r(79,-33,-2.4,`umbrella`),r(76,-29,-1.7,`pack`,[5,18,14]),r(70,-32,-1.2,`umbrella`,[12,-1,6]),r(-12.7,-71.57,.17,`phone`),r(-14.2,-71.92,.69,`pack`),r(22.75,-62.7,-2.7,`phone`),r(-19.2,-64.5,2.91,`cap`),r(12,-73.75,1.55,`pack`,[16,0,22]),r(59.25,52.8,.51,`phone`),r(58.37,52.24,.83,`cap`),r(70.04,51.34,-.41,`pack`),r(71.21,52.15,-.79,`phone`),r(75.13,50.26,-.97,`cap`),r(51.32,49.14,-.4,`phone`),r(53.84,47.32,.71,`pack`,[5.4,0,9]),e}function ji(e,t,n){let r=ki(e,t,n),a=new F;a.position.set(67,35,4),e.add(a);let o=ht(a),s=St(e,new I,Ai()),c=new U,l=new U,u=new et,d=new qe(1,1,8),f=new Ge(1),p=1849667,m=0xb27543,h=0xffb658,g=6879487,_=new R(.83,1,.36,20);function v(e,t,r){let i=r%2?h:g;c.shape(_,p,e,.21,t),c.tube(m,e,.405,t,.91,.064),c.tube(p,e,2.58,t,.095,4.68);for(let n of[1,3.73,4.94])c.tube(m,e,n,t,.16,.16);l.tube(i,e,4.36,t,.128,1.02),u.add(e,4.37,t,i,1.18);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=.25+n()*.4;c.shape(d,r%2?2714454:4489318,e+.58*Math.cos(i),.43+a/2,t+.58*Math.sin(i),.17,a,.17,.35*Math.cos(i))}}i.forEach(({x:e,z:t},n)=>v(e,t,n));let y=Di(e);function b(e,t,r){let i=6+n()*8;c.tube(4796711,e,2,t,.24,4);let a=r%4==1;for(let r=0;r<7;r++){let o=r*2.4,s=n()*2.2;y.cluster(e+s*Math.sin(o),i*.36+r*i*.065,t+s*Math.cos(o),a)}for(let r=0;r<18;r++){let o=r*1.22,s=2.36+n();l.tube(a?h:g,e+s*Math.cos(o),i*.47+Math.sin(o*1.86),t+s*Math.sin(o),.049,.124)}}function x(e,t,n,r){let i=n?1.8:r*6,a=n?r*6:1.8;c.box(p,e,.44,t,i,.88,a),c.box(m,e,.87,t,i+.24,.11,a+.24),l.box(h,e,.76,t,i+.06,.032,a+.06);for(let i=0;i<r;i++){let a=(i-(r-1)*.5)*6,o=n?e:e+a,s=n?t+a:t;b(o,s,i);for(let e=-2;e<3;e++)c.shape(f,3433564,n?o:o+e,1.03,n?s+e:s,.84,.55,.8)}}x(-34.2,-8,!0,16),x(66,-58.6,!1,7),x(4,42.38,!1,13),x(87,22,!0,6);for(let e=0;e<18;e++){let t=3+e*3.2;c.box(p,111,6,t,17,12,3.26);for(let e=0;e<4;e++)l.box([1194321,2184051,0xa67a53,6043204][Math.floor(n()*4)],102.4,1.52+e*3,t,.1,2.75,2.94)}return y.finish(),c.mesh(e),l.mesh(e,!0),u.attach(e),e=>{r(),o(t.value),s(t.value,0,e)}}var Mi=e((()=>{Ei(),Oi(),V(),t(),H(),Xe(),mt(),tt(),bt()}));function Ni(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let r=e.createBufferSource();r.buffer=wt(e),r.loop=!0;let i=e.createGain();i.gain.value=.23,r.connect(i).connect(t),r.start();let a=e.createStereoPanner(),o=e.createGain();o.gain.value=0,o.connect(a).connect(t);let s=e.createBiquadFilter();s.type=`bandpass`,s.Q.value=.5;let c=e.createGain();c.gain.value=.62,r.connect(s).connect(c).connect(o);let l=e.createGain();l.gain.value=0,r.connect(l);for(let[n,r]of[[820,2.4],[2180,4.5]]){let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=n,i.Q.value=r,l.connect(i).connect(t)}let u=new Set,d=new Set;function f(n){for(let[r,i,a]of[[783.99,.048,2.4],[786.2,.021,1.9],[2097,.016,.74],[3874,.006,.28]]){let o=e.createOscillator(),s=e.createGain();o.frequency.value=r,s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(i,n+.005),s.gain.exponentialRampToValueAtTime(1e-4,n+a),o.connect(s).connect(t),o.start(n),o.stop(n+a),d.add(o),o.onended=()=>d.delete(o)}}function p(t){for(let[n,r]of[1,1.5,2,2.51,3].entries()){let i=e.createOscillator();i.frequency.value=t*r;let a=e.createGain(),s=e.currentTime+.13*n;a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.086/(n+1),s+.046),a.gain.exponentialRampToValueAtTime(1e-4,s+3.48),i.connect(a).connect(o),i.start(s),i.stop(s+3.5),u.add(i),i.onended=()=>u.delete(i)}}function m(n){for(let[r,i]of(n?[587.33,880]:[880,587.33]).entries())for(let n of[1,2.012,3.008]){let a=e.createOscillator(),o=e.createGain(),s=e.currentTime+.217*r;a.frequency.value=i*n,o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.038/(n*n),s+.023),o.gain.exponentialRampToValueAtTime(1e-4,s+1.88/n),a.connect(o).connect(t),a.start(s),a.stop(s+1.9/n),u.add(a),a.onended=()=>u.delete(a)}}let h=e.createBiquadFilter();h.type=`bandpass`,h.Q.value=8;let g=e.createGain();g.gain.value=0,r.connect(h).connect(g).connect(t);let _,v=``,y,b,x;function S(e){for(let t of e)t.stop();e.clear()}function C(){y=-1,b=void 0,_=void 0,v=``,S(u),S(d),x?.update()}let w=e.createBiquadFilter();w.type=`lowpass`,w.Q.value=2.5;let T=e.createGain();T.gain.value=0,r.connect(w).connect(T).connect(t);function E(d,C,E=`plaza`,ee=0,te=0,ne){let D=n.x-d.position.x,O=n.z-d.position.z,re=Math.hypot(D,O),ie=d.rotation.y,k=e.currentTime;a.pan.setTargetAtTime(.84*(D*Math.cos(ie)-O*Math.sin(ie))/Math.max(1,re),k,.09);let A=E===`deck`,j=d.position.y,ae=Math.min(1,j/160),oe=E===`ascent`||E===`descent`;_!==void 0&&v===E&&(E===`ascent`&&_<159.81&&j>=159.81&&m(!0),E===`descent`&&_>9.61&&j<=9.61&&m(!1)),_=j,v=E;let se=oe?Math.min(1,Math.max(0,Math.min(160.12-j,j-8.82)/7)):0;h.frequency.setTargetAtTime(81+52*se,k,.22),g.gain.setTargetAtTime(oe?.9*se+.18:0,k,.16);let ce=E===`plaza`?ne:void 0;ce&&(ce.inside||ce.level>0)&&(x??=En(e,t,r)),x?.update(ce);let le=E===`plaza`?ce?.inside?.9:ee:0;i.gain.setTargetAtTime(E===`plaza`?.23-.19*le:A?.15:.035,k,.23),l.gain.setTargetAtTime(ce?.inside?.06:.23*le,k,.18),w.frequency.setTargetAtTime((A?510:175)+110*Math.sin(k*.81)+42*Math.sin(k*2.1),k,.38);let ue=E===`ascent`&&j>=160.11;T.gain.setTargetAtTime(E===`plaza`?0:A||ue?.49:.2*ae,k,.24),o.gain.setTargetAtTime(E===`plaza`?(1-le)/(1+(re/23)**2):0,k,.16),b!==void 0&&te>b&&f(k),b=te;let de=Math.floor(C/4);y===void 0&&(y=de),de!==y&&(de>=0?p([220,293.66,369.99,246.94][de]):S(u),y=de);let M=C<0?0:Math.sin(Math.PI*C/16);s.frequency.setTargetAtTime(920+3300*M,k,.19),c.gain.setTargetAtTime(.53+.55*M,k,.17)}return t.gain.setTargetAtTime(.94,e.currentTime,.08),{reset:C,update:E,dispose(){t.disconnect(),C(),x=void 0,r.stop()}}}function Pi(){return k(Ni)}var Fi=e((()=>{Tt(),t(),An()}));function Ii(e,t,n,r,i){let a=r.clone().sub(n),o=n.clone().lerp(r,.5),s=Hi.clone().scale(i,a.length(),i);s.applyQuaternion(new Se().setFromUnitVectors(Bi,a.normalize())),e.shape(s,t,o.x,o.y,o.z)}function Li(e,t,n){return new I(e*Math.cos(n),t,-e*Math.sin(n))}function X(e,t,n,r,i,a,o,s){let c=Li(n,r,i);e.shape(Vi.clone().scale(a,o,s).rotateY(i+Math.PI/2),t,c.x,r,c.z)}function Ri(e,t,n,r,i,a){e.shape(new R(n,n,a,144,1,!0),t,0,r,0),i<=0||(e.shape(new R(n-i,n-i,a,144,1,!0).scale(-1,1,1),t,0,r,0),e.shape(new ye(n-i,n,144).rotateX(-Math.PI/2),t,0,r+a/2,0),e.shape(new ye(n-i,n,144).rotateX(Math.PI/2),t,0,r-a/2,0))}function zi(e,t,n,r,i=`#9bfff5`,a=`#081b27`){let o=document.createElement(`canvas`);o.width=1024,o.height=256;let s=o.getContext(`2d`);s.fillStyle=a,s.fillRect(0,0,1024,256),s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=i,s.font=`bold 47px monospace`,s.fillText(t,512,53,940),s.fillStyle=`#fff3d9`,s.shadowColor=`#ff994c`,s.shadowBlur=13,s.font=`600 116px Space, sans-serif`,s.fillText(e,512,158,930);let c=new Pe(o);return c.colorSpace=xe,c.anisotropy=4,new B(new M(n,r),new Ve({map:c}))}var Bi,Vi,Hi,Ui=e((()=>{V(),Bi=new I(0,1,0),Vi=new Ne,Hi=new R(1,1,1,8)}));function Wi(e){let{skin:t,hair:n,scarf:r,act:i}=e,a=new U,o=i===`coffee`||i===`watch`,s=i===`photo`||i===`scope`||i===`watch`;a.dot(n,0,.033,-.026,.129,.148,.134),a.dot(t,0,-.008,.022,.107,.123,.106),a.shape(Q,t,0,-.018,.13,.014,.018,.013);for(let e of[-1,1]){let s=.044*e;a.shape(ra,t,.108*e,-.008,.012,.017,.037,.024),a.shape(ra,2694436,s,.006,.117,.012,.009,.006),a.shape(ra,na,s-.003,.009,.123,.003,.003,.002),a.box(n,s,.035,.113,.041,.008,.008,e*-.112),a.box(8796215,e*.012,-.057,.12,.027,.005,.006,e*.187),a.shape(Q,n,.096*e,.065,-.012,.033,.083,.078),o&&(a.shape(new ge(.036,.003,4,16),ta,s,.006,.132),a.box(Z,e*.089,.009,.074,.005,.006,.119)),(i===`point`||i===`map`)&&a.shape(ra,r,.118*e,-.053,.024,.01,.019,.01)}if(o&&a.box(ta,0,.008,.132,.021,.005,.005),s)a.dot(r,0,.108,-.014,.147,.097,.148),a.tube(r,0,.083,-.012,.147,.044),a.tube(Z,0,.077,-.012,.148,.011),i===`photo`&&a.shape(Q,r,0,.206,-.033,.044,.039,.044),i===`scope`&&a.shape(Q,r,0,.074,.12,.135,.012,.099);else{for(let e=-2;e<=2;e++)a.shape(Q,n,e*.036,.099-e*.008,.071,.048,.043,.041);i===`map`&&a.shape(Q,n,0,.129,-.124,.092,.096,.095),i===`point`&&(a.shape(Q,n,0,-.033,-.152,.075,.158,.079,0,.32),a.tube(r,0,.046,-.14,.079,.022))}let c=i===`point`?-.34:i===`coffee`?.29:0,l=Zi(e)?.255:i===`watch`?-.19:i===`photo`?.08:0;return a.mesh(new F,!0).geometry.rotateX(l).rotateY(c).translate(0,1.57,.048)}function Gi(e,t,n){let{coat:r,scarf:i,skin:a,act:o}=t,s=o===`point`||o===`coffee`,c=o===`scope`?5587257:o===`map`?3623523:2568514;for(let t of[-1,1]){let n=t*(s?.112:.143),r=t*(o===`scope`?-.084:.054),i=$(n*.91,.475,r+.035);Ii(e,c,$(t*.099,.898,0),i,.094),e.shape(Q,c,i.x,i.y,i.z,.093,.093,.093),Ii(e,c,i,$(n,.143,r),.077),e.tube($i,n,.141,r,.085,.122),e.tube(ta,n,.16,r,.087,.014),e.shape(Q,$i,n,.077,r+.045,.091,.066,.146),e.soft(ea,n,.025,r+.046,.162,.05,.262)}if(!n){let t=s?.717:.873,n=[[.242,t],[.247,t+.035],[.201,1.06],[.23,1.28],[.194,1.37],[.08,1.404]];e.shape(new Oe(n.map(([e,t])=>new L(e,t)),14),r,0,0,0,1,1,.795),e.shape(Q,r,0,1.319,0,.254,.091,.164),e.box(ea,0,1.13,.18,.017,.48,.018),e.shape(Q,r,0,1.33,-.121,.196,.097,.099)}if(e.tube(a,0,1.442,.017,.072,.152),n||(e.shape(new R(.137,.153,.1,14),i,0,1.414,.012,1,1,.99,0,.073),e.box(i,-.086,1.286,.183,.075,.239,.028,-.15),e.box(na,-.099,1.203,.198,.077,.011,.004,-.15)),o===`scope`||o===`photo`){for(let t of[-1,1])e.box(Z,t*.144,1.254,.132,.049,.265,.042,t*.125),e.box(Z,t*.128,1.285,-.134,.05,.208,.067);e.soft(Z,0,1.114,-.22,.327,.418,.16),e.box(ea,0,1.076,-.305,.241,.147,.038),e.box(i,0,1.11,-.327,.249,.017,.008),e.box(ta,.078,1.104,-.333,.015,.041,.008),e.box(na,0,1.213,-.303,.04,.04,.008,Math.PI/4)}else e.box(Z,.018,1.156,.168,.042,.573,.037,.69),e.box(Z,.018,1.156,-.174,.042,.573,.037,.69),e.soft(o===`watch`?9654584:Z,.203,.926,.006,.117,.229,.314),e.box(ta,.265,.949,.014,.019,.041,.068)}function Ki(e,t,n,r){e.box(Z,t,n,r,.186,.096,.014),e.box(8584948,t,n,r-.008,.174,.086,.004);for(let i=0;i<9;i++){let a=.016+.012*(i*7%4),o=t+i*.016-.071;e.box(1127755,o,n-.039+a*.5,r-.011,.014,a,.002),e.box(i%3?0xffb550:0xff4e96,o,n-.04+a,r-.012,.013,.004,.002)}e.shape(ra,na,t+.069,n,r-.014,.011,.011,.003),e.shape(ra,ta,t-.067,n+.022,r+.008,.016,.016,.006),e.shape(ra,Z,t-.067,n+.022,r+.014,.011,.011,.003)}function qi(e,t,n,r,i){let{x:a,y:o,z:s}=i,c=t===`scope`,l=t===`coffee`,u=(e,t,n)=>$(a+r*e,o+t,s+n);e.dot(n,a,o,s,.034,.045,.031);for(let t=0;t<4;t++){let r=.032-t*.017,i=.057-.006*Math.abs(t-1),a=c?u(.014,.012,r):u(.018,r,.009),o=c?u(.002,.065,r):u(-.009,r+.006,l?.048:.035),s=c?u(-i+.017,.102,r):u(-i,r+.007,l?.061:.018);Ii(e,n,a,o,.009),Ii(e,n,o,s,.008),e.dot(n,o.x,o.y,o.z,.009,.009,.009),e.dot(n,s.x,s.y,s.z,.008,.008,.008)}let d=c?u(-.053,.004,-.017):u(-.059,.023,l?-.032:-.013);Ii(e,n,u(0,-.013,-.014),d,.012),e.dot(n,d.x,d.y,d.z,.012,.012,.012)}function Ji(e,{act:t,coat:n,skin:r,scarf:i}){function a(a,o,s){let c=$(a*.202,1.314,.016),l=o.clone().lerp(s,.844);xt(e,n,c,o,.081),e.shape(Q,n,c.x,c.y,c.z,.082,.082,.084),e.shape(Q,n,o.x,o.y,o.z,.079,.079,.08),xt(e,n,o,l,.067),Ii(e,ea,o.clone().lerp(l,.783),l,.07),Ii(e,i,o.clone().lerp(l,.8),o.clone().lerp(l,.86),.071),t===`scope`||t===`photo`||t===`map`||t===`coffee`&&a<0?qi(e,t,r,a,s):(e.shape(Q,r,s.x,s.y,s.z,.043,.051,.048),e.shape(ra,r,s.x-a*.034,s.y+.025,s.z-.012,.021,.018,.03))}let o=e=>a(e,$(.266*e,1.097,-.042),$(.172*e,.987,.131));if(t===`photo`){Ki(e,0,1.552,.427);for(let e of[-1,1])a(e,$(.228*e,1.277,.281),$(.124*e,1.526,.422))}else if(t===`point`)o(-1),a(1,$(.235,1.364,.271),$(.21,1.477,.461)),Ii(e,r,$(.19,1.503,.469),$(.167,1.547,.53),.014);else if(t===`scope`){for(let t of[-1,1]){let n=t*.055;a(t,$(t*.251,1.25,.242),$(t*.121,1.512,.283)),e.tube(Z,n,1.574,.26,.052,.191,0,Math.PI/2),e.tube(ta,n,1.574,.327,.055,.018,0,Math.PI/2),e.tube(2398639,n,1.574,.356,.044,.009,0,Math.PI/2),Ii(e,Z,$(t*.122,1.427,.086),$(t*.067,1.552,.226),.008)}e.box(Z,0,1.574,.281,.166,.028,.068)}else if(t===`map`)a(1,$(.287,1.092,.149),$(.223,1.264,.383)),Ki(e,.131,1.278,.397),a(-1,$(-.201,1.098,.148),$(.004,1.261,.371));else if(t===`coffee`)o(1),a(-1,$(-.237,1.068,.064),$(-.165,1.195,.287)),e.shape(new R(.052,.04,.139,12),na,-.109,1.209,.302),e.tube(Z,-.109,1.278,.302,.056,.016),e.tube(0xc76538,-.109,1.212,.302,.05,.063);else for(let e of[-1,1])a(e,$(.24*e,1.123,-.156),$(.032*e,.986,-.254))}function Yi(e){let t=new P(0),n=Ct(e),r=[],i=new Te(new M(1.12,.85).rotateX(-Math.PI/2),new N({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 q;
        void main(){
          q=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 q;
        void main(){
          gl_FragColor=vec4(.003,.009,.026,.81*(1.-smoothstep(.11,1.,dot(q,q))));
        }`}),Qi.length);Xi.forEach((a,o)=>{let s=[2,11,15,3,4,16][o],c=n?{...a,skin:_t(s),coat:ie[(o*3+2)%ie.length]}:a,l=new U;Gi(l,c,!!n),Ji(l,c);let u=l.mesh(e,!0);u.name=`Skywalk guest · `+c.act;let d=u.geometry;n||(u.geometry=Ye([d,Wi(c)]));let f=new Float32Array(u.geometry.attributes.position.count);c.act!==`photo`&&c.act!==`scope`&&f.fill(1,d.attributes.position.count),u.geometry.setAttribute(`glance`,new Ie(f,1));let{x:p,z:m}=Qi[o];if(u.position.set(p,0,m),u.scale.setScalar(c.size),u.rotation.y=c.a+Math.PI/2+c.turn,n){let e=new Ae,t=new je,i=c.act===`photo`||c.act===`scope`,a=Zi(c)?.255:c.act===`watch`?-.19:c.act===`photo`?.08:0,l=c.act===`point`?-.34:c.act===`coffee`?.29:0;n.bind(`Guest`+s,t);let d=new je,f=[`Dock`,`Platform`,`Overshirt`,`Bomber`,`Oilskin`,`Split`][o];n.bind(f,d,vt(c.coat)),u.updateMatrix(),r.push(n=>{let r=Math.sin(n*1.57+p);e.rotation.set(a,l+(i?0:.21*Math.sin(.87*n+m)),0,`YXZ`),e.position.set(0,1.57+.008*r,.048+.006*r),e.updateMatrix(),t.multiplyMatrices(u.matrix,e.matrix),d.makeTranslation(0,.008*r,.006*r).premultiply(u.matrix)})}i.setMatrixAt(o,new je().makeRotationY(u.rotation.y).setPosition(p,.006,m)),u.material.onBeforeCompile=e=>{e.uniforms.guestTime=t,e.vertexShader=`uniform float guestTime; attribute float glance;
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
      `)}});for(let e of r)e(0);return n?.update(0),i.name=`Skywalk · contact shadows`,e.add(i),(e,i)=>{t.value=i?0:e;for(let e of r)e(t.value);n?.update(t.value)}}var Xi,Zi,Qi,Z,$i,ea,ta,na,Q,ra,$,ia=e((()=>{V(),Ze(),gt(),oe(),yt(),H(),D(),Ui(),Xi=[{a:-1.61,turn:.12,size:1.015,coat:0xc64b38,scarf:0xffae58,skin:0xc78461,hair:2630186,act:`photo`},{a:-1.565,turn:-.27,size:.958,coat:2197402,scarf:0xa5fff3,skin:0xe8af7c,hair:7685173,act:`point`},{a:.09,turn:.17,size:1.067,coat:0xb77633,scarf:6803410,skin:8867642,hair:2892068,act:`scope`},{a:1.19,turn:.73,size:.984,coat:7618430,scarf:0xff989a,skin:0xaa6d4a,hair:2235689,act:`map`},{a:1.25,turn:-.97,size:1.034,coat:4223342,scarf:0xffbb64,skin:0xd89668,hair:0xb1a092,act:`coffee`},{a:2.3,turn:-.56,size:.99,coat:3757692,scarf:0xe95d38,skin:0xecaa79,hair:3482412,act:`watch`}],Zi=e=>e.act===`map`||e.act===`coffee`,Qi=Xi.map(e=>({...O(Zi(e)?15.99:21.48,e.a),r:Zi(e)?.72:.65})),Z=1516342,$i=1383464,ea=2307140,ta=0x997040,na=0xffefcb,Q=new De(1,8,6),ra=new De(1,6,4),$=(e,t,n)=>new I(e,t,n)})),aa,oa=e((()=>{aa=`varying vec2 film;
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
`}));function sa(){let e=document.createElement(`canvas`);e.width=768,e.height=384;let t=e.getContext(`2d`),n=new Pe(e);n.colorSpace=xe;let r=new Ve({map:n}),i=-1,a=!1;return{mount(e,t){let n=new M(.79,.79),i=n.attributes.uv;for(let e=0;e<i.count;e++)i.setX(e,(i.getX(e)+ +(t>0))/2);let a=new B(n,r);a.position.set(-t*.313,1.43,.117),e.add(a)},update(e,r){let o=Math.round(e/.3048);if(i!==o||a!==r){i=o,a=r,t.fillStyle=`#061721`,t.fillRect(0,0,768,384),t.fillStyle=`#8ffff2`,t.font=`bold 26px monospace`,t.textAlign=`center`,t.fillText(r?`S E A T T L E   C E N T E R`:`O B S E R V A T I O N   D E C K`,384,60),t.fillStyle=`#ffdaad`,t.shadowColor=`#ff7a20`,t.shadowBlur=13,t.font=`bold 135px Space, sans-serif`,t.fillText(String(o),277,236,296),t.font=`bold 71px Space, sans-serif`,t.fillText(`FT`,502,235),t.shadowBlur=0,t.fillStyle=`#8efeee`;for(let e of[-1,1])t.font=`bold 113px sans-serif`,t.fillText(r?`↓`:`↑`,384+e*295,228);for(let e=0;e<=52;e++){let n=e%5==0?34:16;t.fillStyle=e*10>o?`#2b5363`:`#8effef`,t.fillRect(69+e*12,307-n*.5,6,n)}n.needsUpdate=!0}}}}function ca(e){let t=new F;t.name=`Helix · observation car`,e.add(t);let n=new U,r=new U;n.box(fa,0,-.12,0,3.05,.24,2.88),n.box(la,0,3.02,0,3.05,.14,2.88),n.box(fa,0,1.48,1.42,3.02,2.98,.13);let i=new U;for(let e of[-1,1]){let t=e*1.445;n.box(la,t,.145,0,.17,.29,2.85),n.box(la,t,1.42,.975,.17,2.95,.87),n.box(la,t,2.84,0,.17,.28,2.85),i.box(la,t,-1.47,0,.12,3.02,2.84);for(let i=0;i<8;i++)n.box(ua,t*.932,1.5,i*.101+.56,.094,2.7,.019),r.box(i%4==0?ma:3430502,e*1.296,1.53,i*.101+.56,.023,1.77,.012);n.box(da,t*.91,.81,0,.086,.076,2.71),r.box(pa,t*.92,2.88,0,.1,.023,2.77),n.box(la,t*.96,1.42,-1.32,.117,2.94,.145),r.box(ma,t*.91,1.48,-1.26,.021,2.69,.021),r.box(pa,t*.94,.17,0,.021,.043,2.76),n.box(da,t*.94,1.43,-1.208,.036,2.84,.035),r.box(ma,e*.81,1.44,1.344,.021,2.7,.018)}let a=i.mesh(t);a.position.y=2.94;for(let e=-8;e<=8;e++)n.box(ua,e*.158,.006,0,.008,.008,2.83),n.box(ua,e*.158,2.922,0,.068,.08,2.78);n.box(fa,0,2.87,-1.345,2.89,.22,.14),r.box(pa,0,2.731,-1.276,2.63,.026,.038),n.mesh(t),r.mesh(t,!0);let o=new U;o.box(fa,0,.123,-1.345,2.89,.246,.14),o.box(da,0,.67,-1.255,2.62,.05,.07),o.box(pa,0,.645,-1.236,2.61,.013,.025),o.box(pa,0,.24,-1.247,2.6,.023,.027);let s=o.mesh(t,!0),c=new P(0),u=new B(new Ne(2.85,2.64,2.76),new N({uniforms:{height:c,grain:{value:l()}},side:1,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 film;
   void main(){
     film=uv;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:aa}));u.position.y=1.53,t.add(u);let d=zi(`SPACE NEEDLE`,`S E A T T L E    •    1 9 6 2`,1.44,.37);d.position.set(0,1.67,1.32),d.rotation.y=Math.PI,t.add(d);let f=sa(),p=[-1,1].map(e=>{let n=new F,r=new U,i=new U;r.box(1653064,0,1.49,0,1.43,2.98,.065);for(let e=0;e<16;e++)r.box(3628138,(e-7.5)*.087,1.49,.041,.026,2.83,.017);for(let t of[-1,1]){i.box(t===e?pa:ma,t*.673,1.49,.066,.019,2.85,.046);let n=1.43+t*.41;r.box(da,-e*.297,n,.084,.816,.04,.06),i.box(pa,-e*.297,n,.118,.816,.009,.005)}return r.box(da,e*.093,1.43,.083,.036,.82,.073),r.mesh(n),i.mesh(n,!0),f.mount(n,e),t.add(n),n.position.z=-1.384,n});return{cab:t,update(e,t,n,r){c.value=n,u.visible=e<1,s.position.y=-.74*Be.smoothstep(e,.2,1),s.visible=e<1,a.visible=e>0,a.scale.y=Math.max(.001,e),e>0&&f.update(n,r);for(let n=0;n<2;n++)p[n].visible=e>0&&t<1,p[n].position.x=(n?1:-1)*(.707+1.49*(1-e+t))}}}var la,ua,da,fa,pa,ma,ha=e((()=>{V(),H(),Ui(),d(),oa(),la=665912,ua=5932947,da=0xe6a163,fa=463647,pa=0xffc478,ma=7340010})),ga,_a=e((()=>{ga=`varying vec4 screen;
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
`}));function va(){let e=12.2,t=1.59,n=Math.asin(t/e),r=new he;r.absarc(0,0,22.12,0,2*Math.PI,!1);let i=new Me;return i.absarc(0,0,e,n,2*Math.PI-n,!1),i.lineTo(15.5,-1.59),i.lineTo(15.5,t),i.closePath(),r.holes.push(i),new ve(r,80).rotateX(-Math.PI/2).rotateY(x)}function ya(e,t,n,r){let i=new He(1,1);r.addEventListener(`abort`,()=>i.dispose(),{once:!0});let a=new Ke,o=new P(0),s=new B(va(),new N({uniforms:{time:o,grain:{value:l()},reflection:{value:i.texture}},vertexShader:`
         varying vec4 screen;
         varying vec3 p;
         void main(){
           p=(modelMatrix*vec4(position,1.)).xyz;
           screen=projectionMatrix*viewMatrix*vec4(p,1.);
           gl_Position=screen;
         }`,fragmentShader:ga}));s.name=`Rain on the brass compass`,t.add(s);let c=e.getObjectByName(`rain`),u=-1/0;function d(t,n,r){let a=t.getRenderTarget();try{return t.setRenderTarget(i),t.compileAsync(r,n,e)}finally{t.setRenderTarget(a)}}function f(t,r,l,d){if(o.value=d,r.rotation.x>=Be.degToRad(r.fov*.5)){u=-1/0;return}if(!l&&d>=u&&d-u<.12)return;u=d;let{width:f,height:p}=t.domElement,m=Math.min(.64,(n?550:840)/Math.max(f,p));i.setSize(Math.max(1,Math.floor(f*m)),Math.max(1,Math.floor(p*m))),a.copy(r),a.position.y=2*v-r.position.y,a.rotation.x*=-1;let h=t.getRenderTarget(),g=c.visible;s.visible=c.visible=!1,t.setRenderTarget(i);try{t.render(e,a)}finally{t.setRenderTarget(h),s.visible=!0,c.visible=g}}return{prepare:d,reflect:f}}var ba=e((()=>{V(),d(),D(),_a()}));function xa(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.scale(.5,.5);let r=Ca.map((e,t)=>{let r=x+Sa*e/32,i=t%2==1,a=i?`#ffc399`:`#70fff4`,o=t%4,s=Math.floor(t/4);n.save(),n.translate(o*512,s*1024),n.fillStyle=`#05131d`,n.fillRect(0,0,512,1024),n.textAlign=`center`,n.fillStyle=a,n.font=`600 26px Plex, monospace`,n.fillText(`S P A C E   N E E D L E`,256,79);let c=n.createRadialGradient(256,366,2,256,366,222);c.addColorStop(0,i?`#ce6440`:`#148e97`),c.addColorStop(.94,`#091c27`),n.fillStyle=c,n.beginPath(),n.arc(256,366,208,0,Sa),n.fill(),n.save(),n.translate(256,366);for(let e=0;e<120;e++)n.rotate(Sa/120),n.fillStyle=e%10?`#477080`:a,n.fillRect(-1.5,197,3,e%10?8:18);n.rotate(-r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-191),n.lineTo(13,-163),n.lineTo(-13,-163),n.fill(),n.restore();for(let e=0;e<22;e++){n.beginPath();let r=e/22;for(let i=0;i<333;i++){let a=(i-166)/166,o=401-145*(Math.max(0,1-Math.abs(a-.22*Math.sin(t))*(2.2-r))*(.88+.05*Math.sin(t*7+a*11)+.04*Math.sin(t+a*24)))*(1-r)+35*Math.sin(a*7+.71*t)*(1-r)**2;n.lineTo(90+i,o+4.6*e)}n.strokeStyle=a,n.lineWidth=1.8,n.globalAlpha=1-.64*r,n.stroke()}n.globalAlpha=1;let l=Math.round((-r*360/Sa+360)%360),u=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`][Math.round(l/45)%8];n.fillStyle=`#fff2cf`,n.font=`bold 55px Space, sans-serif`,n.fillText(u+`   /   `+String(l).padStart(3,`0`)+`°`,256,677),n.fillStyle=a,n.fillRect(49,746,414,3),n.font=`bold 54px Space, sans-serif`,n.fillText(e<16?`←  Plaza lift`:`Plaza lift  →`,256,858,428),n.font=`600 32px Plex, monospace`,n.fillText(Math.round(Math.min(e,32-e)*Sa*ae/32)+` m`,256,940),n.restore();let d=new M(1.06,2.12),f=d.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,(o+.01+f.getX(e)*.98)/4,1-(s+.01+(1-f.getY(e))*.98)/2);let p=Li(15.32,1.99,r);return d.rotateY(r+Math.PI/2).translate(p.x,p.y,p.z)}),i=new Pe(t);i.colorSpace=xe,i.anisotropy=4;let a=new B(Ye(r),new Ve({map:i}));a.name=`View bearings and the shortest walk to the plaza lift`,e.add(a)}var Sa,Ca,wa=e((()=>{V(),Ze(),D(),Ui(),Sa=Math.PI*2,Ca=[2,6,10,14,18,22,26,30]}));function Ta(e){let t=new F;t.name=`Skywalk · 520 ft`,t.position.y=v,e.add(t);let n=new U,r=new U,i=new et;Ri(n,Oa,22.205,-.04,.16,.11),Ri(r,Aa,22.04,.039,.085,.036),Ri(n,Da,22.08,.085,.17,.048);for(let e=0;e<52;e++){let t=x+Na*(e+.5)/52,a=Li(22.02,.095,t),o=Li(22.75,2.18,t);Ii(n,ka,a,o,.015),X(n,Oa,22.02,.215,t,.11,.29,.14),X(r,Aa,21.93,.2,t,.054,.156,.024),X(n,Da,22.25,.685,t,.096,.15,.146),X(r,Aa,22.166,.716,t,.04,.051,.02),X(n,Oa,22.73,2.148,t,.06,.058,.067),X(n,ka,22.714,2.157,t,.025,.024,.076),e%2==0&&i.add(a.x,.15,a.z,Ma,.78)}Ri(n,Da,22.28,.716,.108,.052),Ri(n,Ea,22.26,.684,.075,.019),Ri(r,Ma,22.211,.678,.022,.011),Ri(r,0xd7ae7c,22.176,.734,.008,.007),Ri(n,4619917,22.75,2.177,.018,.007);let a=new B(new R(22.75,22.02,2.085,52,1,!0,x+Math.PI/2+Math.PI/52),new Le({color:6473706,transparent:!0,opacity:.062,side:2,depthWrite:!1,specular:0xd8fafc,shininess:44}));a.position.y=1.1375,t.add(a);let o=new U;X(o,Oa,15.4,-.014,x,3.24,.04,.43);for(let e of[15.34,15.41,15.48])X(o,Da,e,.008,x,3.14,.005,.016);let s=o.mesh(t),c=new F;t.add(c);let l=zi(`SKY LIFT`,`S P A C E    N E E D L E`,3.56,.86);l.position.copy(Li(15.65,3.26,x)),l.rotation.y=x+Math.PI/2,t.add(l);let u=new U,d=new U,f=zi(`↓  Plaza`,`G R O U N D   L E V E L`,1.66,.424);f.position.copy(Li(15.295,1.64,x)),f.rotation.y=x+Math.PI/2,c.add(f);for(let e of[-1,1]){X(u,Oa,15.04,1.44,x+e*.051,1.6,2.88,.2);for(let t=0;t<12;t++)X(u,2311e3,15.166,1.47,x+e*(.007+t*.0077),.043,2.79,.046);X(d,ja,15.209,1.41,x+e*.004,.013,2.74,.025),X(d,Aa,15.264,1.64+e*.222,x,1.72,.009,.018),X(u,Ea,15.23,.13,x+e*.049,1.52,.26,.1),X(d,Ma,15.29,.132,x+e*.049,1.39,.024,.016),X(n,Da,15.22,1.6,x+e*.112,.18,3.2,.63),X(r,ja,15.58,1.54,x+e*.112,.073,3.08,.06)}X(u,Da,15.2,1.64,x,1.79,.516,.118),u.mesh(c),d.mesh(c,!0),xa(t);for(let e=0;e<32;e++){let t=x+(e+.5)*Na/32;if(X(n,Da,15.15,1.875,t,.17,3.75,.35),X(r,Ma,15.345,2.05,t,.035,2.42,.03),e===0)continue;let a=t-Math.PI/32,o=Ca.includes(e);X(n,Ea,13.93,1.86,a,2.85,3.74,.14),X(n,Oa,14.48,2,t,.2,2.91,1.32),X(r,e%3==1?1524565:6172702,14.02,1.87,a,2.64,2.94,.021),X(n,Da,14.47,.706,a,2.89,.11,1.64);for(let t=0;t<10;t++){let i=a+(t-4.5)*.0176;X(n,5583909,14.11,1.96,i,.041,2.8,.097),t%2==0&&X(r,e%3==1?5088163:0xb86533,14.175,1.94,i,.012,2.8,.01)}o&&(X(n,Da,15.21,1.99,a,1.16,2.23,.12),X(n,Ea,15.262,1.99,a,1.1,2.18,.093),X(n,Oa,15.11,2,a,.24,2.9,.21));for(let t of[-1,1]){let o=a+t*.068,s=.68+.17*Math.cos(a*3+t),c=Li(14.55,3.35,o);n.tube(Da,c.x,3.35-s*.5,c.z,.028,s);let l=3.26-s;r.tube(e%3==1?7794145:0xffb264,c.x,l,c.z,.139,.396);for(let e of[-1,1])n.tube(Da,c.x,l+e*.22,c.z,.154,.049);i.add(c.x,l,c.z,e%3==1?5688519:0xff9051,.59),X(n,Oa,15.17,2.01,o,.043,2.65,.065)}X(n,Oa,15.24,.718,a,3.015,.099,.371),X(r,Ma,15.208,3.21,a,2.84,.022,.076),X(r,Aa,15.448,.681,a,2.93,.014,.016),X(n,Ea,15.23,.34,a,3.02,.68,.49),X(r,Aa,15.49,.185,a,2.46,.044,.04),X(n,Da,15.23,3.53,a,3.02,.4,.49)}let p=new B(new R(15.09,15.09,2.63,62,1,!0,x+Math.PI/2+Math.PI/32,Na-Na/32),new Le({color:3037301,specular:5470852,shininess:28,opacity:.265,transparent:!0,depthWrite:!1}));p.position.y=2.009,t.add(p),Ri(n,Oa,17.6,3.99,6,.39),Ri(r,Aa,17.615,3.93,.03,.043),Ri(r,Ma,17.34,3.78,.14,.036),Ri(r,ja,15.68,3.75,.045,.06);for(let e=0;e<144;e++){let t=e*Na/144;X(n,Da,16.45,3.731,t,.065,.098,1.89),e%6==0&&X(r,Aa,16.45,3.65,t,.046,.069,1.82)}return n.mesh(t),r.mesh(t,!0),i.attach(t),{deck:t,closed:c,threshold:s}}var Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa=e((()=>{V(),wa(),H(),Xe(),D(),Ui(),Ea=530984,Da=0xb47b53,Oa=4284532,ka=0xafd0d0,Aa=0xffddaa,ja=6026741,Ma=0xff9d48,Na=Math.PI*2}));e((()=>{}));function Fa(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r),a=(n*e.x+r*e.z)/i,o=e.x**2+e.z**2-a**2;if(a<0&&o<15.6**2)return!1;let s=Math.sqrt(484-o)-a;return 1.62+(t.y-e.y)*s/i>.12}function Ia({train:e,boat:t,downtown:n},r,i){let a=document.querySelector(`#landmarks`),o=document.querySelector(`#sky-pins`),s=!1;function l(){!document.body.classList.contains(`on-deck`)||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`)||(s=!s,a.setAttribute(`aria-pressed`,String(s)),o.hidden=!s,r())}c(a,l,i),window.addEventListener(`keydown`,e=>{e.code!==`KeyL`||e.ctrlKey||e.altKey||e.metaKey||e.repeat||l()},{signal:i}),i.addEventListener(`abort`,()=>{a.setAttribute(`aria-pressed`,`false`),o.replaceChildren()},{once:!0});function u(e,t){let n=document.createElement(`span`);return n.textContent=e,n.hidden=!0,o.append(n),{label:n,anchor:t,halfWidth:Math.ceil(10+e.length*3.6)}}o.hidden=!0;let d=[u(`Great Wheel`,new I(-765,39,245)),u(`Downtown`,n),u(`Monorail`,e),u(`Mount Rainier`,new I(-1790,385,540)),u(`Elliott Bay ferry`,t),u(`MoPOP`,new I(80,25,63)),u(`Aurora Fountain`,new I(48,2,-30)),u(`Glasshouse`,new I(6,10,-68))],f=new I,p=[];return e=>{if(!s)return;p.length=0;let t=innerWidth,n=innerHeight,r=n<530?20:36;for(let{label:i,anchor:a,halfWidth:o}of d){let s=f.copy(a).project(e),c=Math.round((s.x+1)*.5*t),l=Math.round((1-s.y)*.5*n),u=s.z<1&&s.z>0&&c>o&&c<t-o&&l>r+94&&l<n-56&&(c>236||l>r+153)&&Fa(e.position,a)&&!p.some(e=>Math.abs(e.x-c)<o+e.w&&Math.abs(e.y-l)<r+30);if(i.hidden===u&&(i.hidden=!u),!u)continue;p.push({x:c,y:l,w:o});let d=`translate3d(`+c+`px,`+l+`px,0) translate(-50%,-100%)`;i.style.transform!==d&&(i.style.transform=d)}}}var La=e((()=>{V(),u()})),Ra,za=e((()=>{Ra=`varying vec2 local;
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
`}));function Ba(e){let t=new F;return t.name=`Seattle Center · upper air lanes`,e.add(t),ht(t,{taxis:[{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:.79,bank:.092},{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:3.68,bank:.092},{x:0,y:137,z:0,rx:85,rz:96,rate:-.171,phase:2.14,bank:.11}],ferry:{x:0,y:183,z:0,rx:108,rz:102,rate:-.087,phase:1.42,bank:.064},couriers:[{x:0,y:154,z:0,rx:56,rz:48,rate:-.123,phase:3.37,bank:.11},{x:0,y:151,z:0,rx:52,rz:46,rate:-.159,phase:.98,bank:.12}]})}function Va(e,t){let n=[[-170,52,96,146,49,4165801],[-194,93,132,116,44,9060959],[-270,78,244,305,72,2590874],[-310,49,291,211,56,0xc95b47],[-368,89,359,239,93,0xa94a49],[-573,142,267,266,92,3767452],[-500,61,248,327,99,3381657],[-295,52,2,209,61,2656940],[-460,69,84,231,77,2596279],[-587,56,161,184,48,0xaf4851],[-730,46,447,285,116,7098762],[-895,151,612,479,113,9976930],[-466,126,744,556,132,3702174],[-101,73,366,325,92,7422615],[-56,84,158,138,57,8549271],[-1307,193,335,882,148,5535894],[-1445,187,486,746,126,7357530],[-1530,153,255,1200,146,3561328],[-1320,32,-312,441,119,9852492],[-1044,53,-640,619,103,4951457],[-160,52,-208,186,46,3764621],[-65,45,-232,173,58,9979768],[156,56,-261,263,57,4100525],[172,64,-116,162,51,9065832],[258,32,154,187,91,4357288],[404,81,79,329,67,0xc24753],[369,53,-227,411,91,4750241],[649,65,-88,311,73,8469304],[227,67,372,391,93,3702428],[113,49,220,174,56,6699371],[106,61,387,281,77,0xb65155],[446,63,441,386,104,3176614],[322,54,-428,382,96,8412732]],r=new Te(new M,new N({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`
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
     }`,fragmentShader:Ra}),n.length),i=new je,a=new ke;n.forEach(([e,t,n,o,s,c],l)=>{r.setMatrixAt(l,i.makeScale(o,s,1).setPosition(e,t,n)),r.setColorAt(l,a.setHex(c))}),r.name=`Mist over the avenues`,e.add(r)}var Ha=e((()=>{V(),mt(),za()}));function Ua(e,t,n,r){let i=e=>n+e*r;function a(t,n,a,o,s,c,l){e.box(t,i((n+o)/2),(a+s)/2*r,c,l,Math.hypot(o-n,s-a)*r,l,Math.atan2(n-o,s-a))}for(let t of[-1,1]){let n=t*9,r=t>0?Xa:Ya;for(let t of[-1,1])e.box(Ya,i(t*19),2,n,9,4,4),a(r,t*19,2,t*12,39,n,3.6);a(r,-18,17,18,17,n,2.4),a(r,-14,39,9,74,n,2.7),a(r,12,39,9,74,n,2.7),a(Ya,-31,39,9,74,n,1.7),a(r,9,74,63,39,n,1.55),a(Ya,9,74,37,39,n,1.35),a(r,-33,39,68,39,n,3.8);for(let e of[43,54])a(Ya,e,39,e,18,n*.5,1.4)}e.box(Ya,i(9),74*r,0,5,4,22),e.box(5847107,i(-24),43*r,0,15,9,18),e.box(0xb5714b,i(-24),44*r,9,12,2,1.5),e.box(Xa,i(48.5),39*r,0,14,5,20),e.box(0xca7742,i(48.5),18*r,0,14,3,11);for(let n of[-15,4,23,42,61])e.box(0xff8642,i(n),39*r,11.5,12*r,1.5,1.5),t.add(i(n),39*r,13,0xb33420,4.8,1.7);t.add(i(9),74*r+2,12,Ga,13),t.add(i(68),39*r,12,Ga,8),t.add(i(-31),40*r,12,Ka,7),t.add(i(48.5),36*r,11,Ka,8)}function Wa(e){let t=new F;t.position.set(-1340,-13,0),t.rotation.y=Math.PI/2,e.add(t);let n=new U,r=new et;n.box(Ja,358,-3,-156,432,6,272),n.box(2111305,350,-3,-348,296,6,112);for(let[e,t]of[[260,.93],[390,1.06],[490,.79]]){n.box(2241608,e-5,-3,0,75,6,40),Ua(n,r,e,t),r.add(e,5,21,Ka,11,1.5);for(let t of[-1,1])n.box(3426394,e+t*21,4,17,1.7,8,1.7),r.add(e+t*21,8,18,Ka,7)}let i=[2642021,7683639,5857643,3421766];for(let e=0;e<24;e++){let t=162+17*e;for(let r=0;r<3;r++){let a=(1+(e*7+r*3)%4)*3;n.box(i[(e+r*3)%4],t,a/2,-38-14*r,15,a,11)}e%4==1&&(n.box(2309200,t,7,-138,60,14,77),n.box(9729113,t,9,-99,47,2.6,2),r.add(t,10,-96,Ka,9,1.7)),e%3&&r.add(t,3,-18,e%5?Ka:qa,6.5)}for(let[e,t,i]of[[235,20,90],[447,-20,70]]){n.box(Ja,e,-.8,(i+t)/2,10,1.6,i-t);for(let a=i;a>t;a-=16)n.box(3492187,e,-1.7,a,4,8,4),r.add(e,3,a,a===i?qa:Ka,a===i?9:5)}let a=n.mesh(t,!0);a.name=`Elliott Bay · container terminal`,r.attach(t)}var Ga,Ka,qa,Ja,Ya,Xa,Za=e((()=>{V(),Xe(),H(),Ga=0xff3026,Ka=0xffaa49,qa=8709375,Ja=1453633,Ya=7617862,Xa=0xfd6543})),Qa,$a=e((()=>{Qa=`varying vec3 p;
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
`}));function eo(){let e=[0,385,0],t=[],{lerp:n,smoothstep:r}=Be,{sin:i,cos:a}=Math,o=2099,s=1;for(let c=1;c<=112;c++){let l=426*c/112;for(;no[s][0]<l;)s++;let u=no[s-1],d=no[s],f=(l-u[0])/(d[0]-u[0]),p=n(u[1],d[1],f),m=n(u[2],d[2],f),h=r(l,16,93)*(1-r(l,235,426)),g=e.length/3;for(let s=0;s<208;s++){let u=s*2*Math.PI/208,d=i(u),f=a(u),_=n(p,m,r(d,-.9,.9)),v=u+.15*i(3*u-l*.014)+.032*i(5*u+l*.042),y=1-Math.abs(i(10*v+.9*i(3*v)))**.7,b=12*a(6*v+1)+6*i(13*v-.02*l)+4*i(24*v+.035*l);o=Math.imul(o,1664525)+0x3c6ef35f>>>0;let x=2.7*(o/4294967296-.5),S=2.3*i(45*v+l*.17)+1.5*i(59*v-l*.3)+x,C=_+h*(.68*b+16*y-9+S);e.push(d*l,C,f*l);let w=g+s,T=g+(s+1)%208;c===1?t.push(0,w,T):t.push(w-208,w,T,T,T-208,w-208)}}let c=new Ue;return c.setAttribute(`position`,new z(e,3)),c.setIndex(t),c.computeVertexNormals(),c}function to(e){let t=new B(eo(),new N({transparent:!0,vertexShader:`
        varying vec3 p;
        varying vec3 face;
        void main(){
          p=position;
          face=normal;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:Qa}));t.name=`Mount Rainier`,t.position.set(-1790,0,540),t.rotation.y=Math.atan2(1790,-540),e.add(t)}var no,ro=e((()=>{V(),$a(),no=[[0,385,385],[14,379,383],[28,381,374],[44,371,370],[61,356,358],[75,343,351],[86,341,352],[104,328,345],[124,308,331],[139,305,310],[165,279,293],[191,267,273],[213,248,271],[228,250,263],[253,239,238],[287,217,231],[320,206,203],[352,185,201],[398,153,167],[426,70,70]]})),io,ao=e((()=>{io=`uniform float time;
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
`}));function oo(){let e=new so,t=21201,n=()=>((t=Math.imul(t,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let t=-35;t<37;t++)for(let r=-35;r<38;r++){let i=t*45+22.5,a=r*45-2.5,o=Math.hypot(i,a),s=i*.78+a+346;if(s<44||o>1640||Math.abs(i)<118&&Math.abs(a)<110||i<=105&&i>-462&&Math.abs(a-65)<32||o<350&&Math.abs(i)>120&&Math.abs(a)>120&&n()<.24)continue;let c=Math.max(0,1-Math.hypot(i+637,a-591)/653),l=Math.max(0,1-Math.hypot(i-10,a-550)/389),u=5+n()**1.6*(28+c*181+l*137+54*Math.max(0,1-o/800));s<84&&(u=Math.min(18,u)),i<0&&Math.abs(a+.32*i)<30&&(u=Math.min(u,Math.max(9,125-.16*o))),o>1150&&(u*=.43);let d=15+n()*17,f=14+n()*17,p=n(),m=n(),h=o<650&&m>.97;e.add(i,u/2,a,d,u,f,0,p,m,h),o<998&&(e.add(i,u+.8,a,d+.29,1.67,f+.25,.7,p,m,h),e.add(i+2,u+3,a,d*.38,3.2,f*.51,.7,p,m,h),(u>66||n()<.15)&&e.add(i,u+1.58,a,d+.42,.48,f+.41,1,p,m,h),u>92&&(e.add(i,u+8,a,.93,12,.93,.6,p,m),e.light(i,u+14,a,0xff1824,16)));for(let t=0;t<4;t++)e.light(i-20,4,a-21+t*11,t%3?0xff9950:0xffe5bd,4+n()*5),e.light(i+16-t*11,5,a-21,t%2?9956351:0xff6437,4+n()*5);if(!(u<80))for(let t=0;t<5;t++)e.light(i+d*(n()-.5),u+2,a-f/2,0xa3e5ff,6.5)}return e}var so,co=e((()=>{V(),ao(),so=class{windows=[];drums=[];points=[];colors=[];radii=[];tint=new ke;add(e,t,n,r,i,a,o,s,c,l=!1){(l?this.drums:this.windows).push(e,t,n,r,i,a,o,s,c)}light(e,t,n,r,i){this.points.push(e,t,n),this.radii.push(i);let a=this.tint.setHex(r);this.colors.push(a.r,a.g,a.b)}finish(e,t){let n=new je,r=new ke,i=(i,a)=>{if(!i.length)return;let o=a?new R(.5,.5,1,24):new Ne,s=new N({uniforms:{time:t},defines:a?{ROUND:1}:{},vertexShader:`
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
         }`,fragmentShader:io}),c=new Te(o,s,i.length/9);for(let e=0;e<i.length;e+=9){let t=i;c.setMatrixAt(e/9,n.makeScale(t[e+3],t[e+4],t[e+5]).setPosition(t[e],t[e+1],t[e+2])),c.setColorAt(e/9,r.setRGB(t[e+6],t[e+7],t[e+8]))}c.name=a?`Skyline · drums`:`Skyline · stepped towers`,e.add(c)};if(i(this.windows,!1),i(this.drums,!0),!this.points.length)return;let a=new Ue;a.setAttribute(`position`,new z(this.points,3)),a.setAttribute(`tint`,new z(this.colors,3)),a.setAttribute(`radius`,new z(this.radii,1));let o=new Ee(a,new N({uniforms:{time:t},depthWrite:!1,transparent:!0,blending:2,vertexShader:`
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
        }`}));o.name=`Skyline · copper streets and aviation lights`,e.add(o)}}})),lo,uo=e((()=>{lo=`/world/assets/summit-districts-CXBddSPy.json`}));function fo(e,t){for(let[n,r,i,a,o,s]of t){let t=.5+.42*Math.cos(n*3),c=s===2;function l(i,a,s,l,u=0){e.add(n+u,i,r,a,s,a,l,o,t,c)}let u=i*(s===1?.61:.74);l(u/2,a,u,.1),l((i+u)/2,a*.84,i-u,0);for(let e of[u,i-.38,i-4]){let t=e===u?a:a*.84;l(e,t*1.053,2.9,.7),l(e+.6,t*1.08,.83,1)}l(i+5,a*.59,9.9,.6),l(i+10,a*.59,.63,1);let d=i>265?22:8;for(let s of[-1,1]){let f=s*.24*a;if(l(i+9+d*.46,.74,d,.7,f),l(i+7+d,.67,3,1,f),e.light(n+f,i+9+d,r,0xff1918,i>265?35:21),!c)for(let c of[-1,1]){let l=n+s*a*.42,d=r+c*a*.42;e.add(l,(i+u)/2,d,.98,i-u,.98,1,o,t),e.light(l,i,d,o<.43?6016511:0xff5856,12)}}for(let t=27;t<i-12;t+=29){let i=t<u?a:a*.84;l(t,i*1.055,3.71,.6),l(t-1,i*1.07,.43,1);for(let a=0;a<6;a++){let s=Math.PI*2*a/6;e.light(n+.54*i*Math.cos(s),t,r+.54*i*Math.sin(s),o<.43?9295871:0xffb768,8)}}if(s===1)for(let s of[-1,1]){let c=n+s*a*.63;e.add(c,i*.33,r,a*.35,i*.66,a*.63,.1,o,t),e.add(c,i*.66,r,a*.4,1.37,a*.66,1,o,t)}}}function po(e){if(!Array.isArray(e)||e.length!==6||!e.every(Number.isFinite))return!1;let[t,n,r,i,a,o]=e;return Math.max(Math.abs(t),Math.abs(n))<2100&&r>0&&r<500&&i>0&&i<120&&a>=0&&a<=1&&[0,1,2].includes(o)}function mo(e,t,n){let r=[-517,542,314,31,.71,0],i=oo();fo(i,[r]),i.finish(e,t);let a,o=!1;return{downtown:new I(r[0],r[2],r[1]),start(){if(o||a)return;let r=a=new AbortController;fetch(lo,{signal:r.signal}).then(async i=>{if(!i.ok)return;let a=await i.json();if(r.signal.aborted||!Array.isArray(a)||!a.length||a.length>256||!a.every(po))return;let s=new so;fo(s,a),s.finish(e,t),o=!0,n()}).catch(()=>{}).finally(()=>{a===r&&(a=void 0)})},cancel(){a?.abort(),a=void 0}}}var ho=e((()=>{V(),co(),uo()}));function go(e,t,n){for(let n of[65,69.8])e.box(So,-276,6.849,n,248,1.255,1),e.box(bo,-276,7.423,n,248,.154,1.05),t.box(Co,-276,6.691,n-.535,248,.058,.071),e.box(xo,-399.5,8.38,n,1,1.8,2.7),t.box(0xff5733,-399.5,9.29,n,1,.14,2.7);for(let n=-151;n>=-403;n-=14){e.tube(xo,n,3.008,67.4,.592,6.016),e.box(xo,n,5.991,67.4,1.15,.468,6.97);for(let t of[-1,1])e.box(So,n,4.578,67.4+t*1.34,.623,.37,3.81,0,-t*.729);t.tube(wo,n,1.223,67.4,.72,.085)}for(let r of[-1,1]){let i=67.4+r*6.9;e.box(xo,-380,7.58,i,54,.84,5.15),t.box(Co,-380,8.06,i-r*2.28,54,.12,.45);for(let t=0;t<11;t++)e.box(xo,-404+t*5,6.45,i+r*1.68,.78,12.9,.77);let a=67.4+r*4.8;e.box(4426138,-380,14,a,55,.32,10,0,r*.26),t.box(wo,-380,12.86,a+r*4.74,55,.29,.44);for(let e=0;e<12;e++)t.box(e%2?Co:7320762,-407+e*4.91,14.22,a,.37,.24,10,0,r*.26),e%2&&n.add(-407+e*4.91,13.22,a+r*4.74,wo,3.1)}t.box(0xffeeb9,-380,15.44,67.4,56,.44,1.2);for(let e=0;e<7;e++)n.add(-401+e*8,15.81,67.4,Co,4.3);e.box(bo,-423,10,65,31,20,29),e.box(xo,-423,20,65,31.5,.54,29.5);for(let n=0;n<5;n++)t.box(n===4?wo:0xbc7d3d,-423,4+n*3.7,65,31.2,.62,29.2),e.box(bo,-433+n*5,21.3,66,3.7,2.2,12)}function _o(e,t,n){for(let e of[-400,39]){t.box(xo,e,3.25,67.4,10,.5,22.6),t.box(bo,e,1.5,67.4,10,3,7.2);for(let r of[-1,1])t.box(bo,e,1.5,67.4+r*11,10,3,.6),n.box(r<0?wo:Co,e,3.5,67.4+r*10.8,10,.16,.45)}let r=new U;r.box(9917254,0,.54,0,4.31,.68,1.97),r.box(1122866,-.22,1,0,3.19,.65,1.84),r.box(0xc98349,-.22,1.36,0,2.39,.17,1.79),r.box(0xffcb44,-.27,1.55,0,.43,.23,.95),r.box(0xff341c,-2.1,.81,0,.32,.25,1.83);for(let e of[-1,1])r.box(0xffe7ac,2.09,.81,e*.61,.4,.28,.59);let i=r.mesh(new F,!0),a=new Te(i.geometry,i.material,20),o=new Te(new M(16,4).rotateX(-Math.PI/2),new N({depthWrite:!1,blending:2,transparent:!0,vertexShader:`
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
      }`}),20);for(let t of[a,o])t.boundingSphere=new ue(new I(-180,1,67.4),233),e.add(t);let s=new je;return e=>{for(let t=0;t<20;t++){let n=t%2?-1:1,r=(t*22+8*Math.cos(t*2.7)+(n>0?15:11)*e)%440;s.makeRotationY(n>0?0:Math.PI).setPosition(-180+(r-220)*n,.16,67.4+n*6),a.setMatrixAt(t,s),o.setMatrixAt(t,s)}a.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0}}function vo(e,t,n,r){for(let e of[-1,1]){let i=e<0?wo:Co;for(let a=0;a<31;a++){let o=24-14*a;if(a%4==0)continue;let s=67.4+11.5*e;t.box(xo,o,2.45,s,.25,4.9,.28),t.box(So,o,4.95,s-e*1.1,.3,.18,2.51),n.box(i,o,5.02,s-e*1.8,.54,.25,1.25),r.add(o,5.21,s-e*1.8,i,2.7)}}let i=new P(0),a=new B(new M(451,29).rotateX(-Math.PI/2),new N({uniforms:{train:i},vertexShader:`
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
      }`}));return a.position.set(-181.5,.12,67.4),a.name=`Fifth Avenue · lamplight on wet asphalt`,e.add(a),i}function yo(e,t){let n=new U,r=new U,i=new et;go(n,r,i);let a=_o(e,n,r),o=vo(e,n,r,i);n.mesh(e).name=`Fifth Avenue · Westlake and twin guideways`,r.mesh(e,!0).name=`Fifth Avenue · running lights`,i.attach(e);let s=Nn(e),c=at-65-13*Math.PI,l=it/1.8+7,u=-1;return e=>{if(e===u)return;u=e;let n=(e+5.2/1.8)%(l*2),r=n>=l,i=st(n%l*1.8,r),d=r?at-i.remaining:i.remaining;a(e),o.value=i.x-400,s(e,d-c,r,t)}}var bo,xo,So,Co,wo,To=e((()=>{V(),Bn(),Xe(),H(),lt(),bo=1121838,xo=4612984,So=8824239,Co=0xff952f,wo=6353133})),Eo,Do=e((()=>{Eo=`uniform sampler2D grain;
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
`})),Oo,ko=e((()=>{Oo=`uniform sampler2D grain;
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
`})),Ao,jo=e((()=>{Ao=`varying vec3 p;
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
`}));function Mo(e,t){let n=.78*e+t+346;return Math.max(-15,Math.min(-.05,(n-46)*.45))}function No(e,t){let n=new I,r=new I,i=yo(e,n),a=Ot(e,r),o=new P(0),s=Ba(e);to(e),Wa(e);let c={time:o,grain:{value:l()}};Va(e,c);let u=new B(new De(1,28,18),new N({uniforms:c,side:1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:Eo}));u.name=`High over Elliott Bay`,u.frustumCulled=!1,u.renderOrder=20,e.add(u);function d(t,n,r){let i=new B(n,new N({uniforms:c,vertexShader:`
       varying vec3 p;
       void main(){
         p=position;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:r}));i.name=t,e.add(i)}d(`Sound and moon path`,new M(4620,4620).rotateX(-Math.PI/2).translate(0,-18,0),Oo);let f=new M(4600,4600,1,4).rotateX(-Math.PI/2),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e),n=[-6,13,46,1900,4300][Math.floor(e/2)]-.78*t-346;p.setXYZ(e,t,Mo(t,n),n)}return d(`Waterfront and avenues`,f,Ao),{train:n,boat:r,...mo(e,o,t),update(e){o.value=e,i(e),a(e),s(e)}}}var Po=e((()=>{V(),Ha(),Za(),ro(),ho(),To(),kt(),d(),Do(),ko(),jo()}));function Fo(e,t,n,r){let i=e.getObjectByName(`Storm ceiling`),a=new F;a.visible=!1;let{cab:o,update:s}=ca(a),{deck:c,closed:l,threshold:u}=Ta(a),d=Yi(c),f=ya(e,c,t,n),p=0,m=No(a,r),h=Ia(m,r,n);return e.add(a),n.addEventListener(`abort`,m.cancel,{once:!0}),{guests:Qi,prepare:m.start,async warm(t,r){try{await t.compileAsync(a,r,e),n.aborted||await f.prepare(t,r,a)}catch{}},hide(){m.cancel(),a.visible=!1,i.visible=!0},update(e,t,n,r){p=t,a.visible=!0,i.visible=!1;let f=ne(e);o.visible=e<20.18,l.visible=!o.visible,u.visible=f.doors>0,c.visible=f.y>=134;let h=b(f.y);o.position.set(h.x,f.y,h.z),o.rotation.y=f.angle-Math.PI/2,o.visible&&s(f.frost,f.doors,f.y,r),m.update(t),c.visible&&d(t,n)},reflect(e,t,n){c.visible&&f.reflect(e,t,n,p),o.visible||h(t)}}}var Io=e((()=>{V(),ia(),ha(),D(),ba(),Pa(),La(),Po()}));function Lo(e,t,n,r,i,o,s){let l=document.querySelector(`#lift-options`),u=l.querySelector(`#lift-note`),d=l.querySelector(`#ride-lift`),f=l.querySelector(`#still-lift`),m=document.querySelector(`#scene`),h=``,g=document.querySelector(`#lift`),y=g.querySelector(`span`),b=matchMedia(`(prefers-reduced-motion: reduce)`),S=e.fog,C=S.density,w,T=`plaza`,E,ee=0,D=0,O=0,ie=0,k={x:0,z:0},A=()=>T===`ascent`||T===`descent`;function j(){l.close()}function ae(){j(),T=`plaza`,w&&w.hide(),h&&=(m.setAttribute(`aria-label`,h),document.title=`Seattle Center · Seattle 2099`,``),S.density=C,o(-100),E&&E.far!==650&&(E.near=.04,E.far=650,E.updateProjectionMatrix()),document.body.classList.remove(`sky-trip`,`on-deck`),g.hidden=!0,g.dataset.stage=T}function oe(e,t=!1){E&&(r(),document.body.classList.remove(`sky-trip`),e?(T=`deck`,document.title=`Space Needle · Seattle 2099`,m.setAttribute(`aria-label`,`Space Needle observation deck. Walk around the ring, turn on Landmarks or return to the lift on the southeast side.`),E.position.set(_.x,v+1.62,_.z),t||E.rotation.set(-.18,x-Math.PI/2,0,`YXZ`),document.body.classList.add(`on-deck`)):(ae(),E.position.set(k.x,1.62,k.z),E.rotation.set(.06,te-Math.PI/2,0,`YXZ`)),i())}function ce(){try{return w??=Fo(e,t,n,i)}catch{u.textContent=`Lift unavailable. Try again or stay here.`}}function le(e){if(!E||!l.open||document.hidden)return;let t=ce();if(!t)return;let n=T===`plaza`;if(n&&(t.prepare(),h=m.getAttribute(`aria-label`)??`Seattle Center plaza`,k={x:E.position.x,z:E.position.z},ie=0),j(),r(),!e||b.matches){oe(n);return}T=n?`ascent`:`descent`,ee=n?0:Ro;let a=ne(ee);D=a.yaw,O=a.pitch,m.setAttribute(`aria-label`,n?`Riding to the Space Needle observation deck. Look around or skip the ride.`:`Riding to the plaza. Look around or skip the ride.`),E.rotation.set(O,D,0,`YXZ`),document.body.classList.add(`sky-trip`),document.body.classList.remove(`on-deck`),i()}function ue(){if(!(g.hidden||document.hidden||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`))){if(A())return oe(T===`ascent`);r(),l.querySelector(`h2`).textContent=T===`deck`?`Seattle Center plaza`:`Observation deck`,u.textContent=T===`deck`?`Ground level · Seattle Center`:`520 ft above Seattle Center`,d.hidden=b.matches,l.showModal(),w||requestAnimationFrame(()=>requestAnimationFrame(de))}}function de(){!E||w||n.aborted||!l.open||document.hidden||T!==`plaza`||ce()?.warm(s,E)}for(let e of[g,d,f])e.addEventListener(`touchend`,e=>{e.cancelable&&e.preventDefault()},{passive:!1,signal:n});c(g,ue,n),c(d,()=>le(!0),n),c(f,()=>le(!1),n),l.addEventListener(`cancel`,j,{signal:n}),l.addEventListener(`submit`,j,{signal:n}),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.metaKey||e.ctrlKey||document.querySelector(`dialog[open]`)||(e.code===`KeyE`&&ue(),e.code===`Escape`&&A()&&oe(T===`ascent`))},{signal:n}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&j()},{signal:n}),b.addEventListener(`change`,()=>{d.hidden=b.matches,b.matches&&A()&&oe(T===`ascent`),i()},{signal:n}),n.addEventListener(`abort`,()=>{E&&ae()},{once:!0});function M(e,t){if(E=e,A()&&b.matches&&oe(T===`ascent`),A()){let n=T===`ascent`;if(ee+=n?t:-t,n&&ee>=Ro||!n&&ee<=0)oe(n,!0);else{let t=ne(ee);e.position.set(t.x,t.y+1.62,t.z),e.rotation.y+=t.yaw-D,e.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,e.rotation.x+t.pitch-O)),O=t.pitch,D=t.yaw}}let n=T!==`plaza`;if(n?T===`deck`&&(e.position.y=v+1.62):e.position.y=1.62,n&&e.far!==2600&&(e.near=.2,e.far=2600,e.updateProjectionMatrix()),e.updateMatrixWorld(),n&&w){let n=e.position.y-1.62;S.density=C-(C-82e-5)*Math.min(1,(n-7)/80),b.matches||(ie+=t),o(n),w.update(T===`deck`?Ro:ee,b.matches?20:ie,b.matches,T===`descent`)}let r=A()||(n?p(e.position,e.rotation.y):se(e.position,e.rotation.y)),i=A()?`Skip ride`:n?`Lift to plaza`:`Call the lift`;return y.textContent!==i&&(y.textContent=i),g.hidden===r&&(g.hidden=!r),g.dataset.stage!==T&&(g.dataset.stage=T),{high:n,riding:A(),show:r,stage:T}}return{update:M,reset:ae,get high(){return T!==`plaza`},get riding(){return A()},constrain(e,t,n){T===`plaza`?a(e,t,n):T===`deck`&&re(e,t,n,w?.guests)},reflect(e,t,n){T!==`plaza`&&w?.reflect(e,t,n)}}}var Ro,zo=e((()=>{u(),D(),t(),Io(),Ro=20.18}));e((()=>{}));var Bo,Vo=e((()=>{Bo=`uniform sampler2D mirror,grain;
uniform float seconds;
uniform vec3 channels;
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
 // Long boards, brass inlay and brushed reflections under the sound desk.
 if(p.x>44.37 && p.x<79.33 && p.y>44.3 && p.y<60.15){
   vec2 q=p-vec2(65.,51.85);
   float row=floor(q.x*3.);
   vec2 joint=abs(fract(vec2(q.x*3.,q.y*.34+.27*row)+.5)-.5);
   float oak=noise(vec2(133.,1.11)*p+noise(p*8.));
   vec3 wood=mix(vec3(.015,.011,.022),vec3(.099,.038,.019),.7*oak+.3*noise(vec2(row*89.,p.y)));
   vec2 streak=slope*vec2(.003,.008);
   vec3 glaze=texture2D(mirror,uv+streak).rgb+texture2D(mirror,uv-streak).rgb;
   color=wood*(.43+.36*grit)+glaze*(.047+.34*shine)*(.74+.28*oak);
   color*=.34+.66*smoothstep(.0,.014,min(joint.x,joint.y*7.));
   float r=length(q*vec2(.75,1.));
   color+=vec3(.56,.22,.055)*(.4+.6*grit)*(line(r-2.6,.016)+line(r-2.72,.038));
   color*=.31+.69*smoothstep(.1,.69,length(max(vec2(0.),abs(q)-vec2(1.43,.37))));
   vec3 light=channels.x*vec3(.79,.24,.046)*exp(-abs(q.x)*.67);
   light+=channels.y*vec3(.035,.51,.61)*exp(-abs(q.x-3.04)*.67);
   light+=channels.z*vec3(.76,.032,.2)*exp(-abs(q.x+3.04)*.67);
   color+=light*exp(-.62*abs(q.y-4.7))*(.3+.31*grit);
 }
 gl_FragColor=vec4(mix(color,vec3(.014,.076,.111),smoothstep(54.,149.,d)),1.);
 #include <colorspace_fragment>
}
`}));async function Ho(e,t,i,a,s){let l=new we;l.fog=new ce(865864,.0034);let u=new de(0xa1ddff,1.46);u.position.set(-5,9,-5),l.add(u,new be(0x9dd8ff,9794419,1.75));let d=new P(0);Qe(l,d);let f=await nt(l,i,d);i.throwIfAborted(),ct(l,!0);let p=yn(l,d,i,T),m=Vr(l,i,T),h=Yr(l),g=99,_=()=>((g=Math.imul(g,1664525)+0x3c6ef35f)>>>0)/4294967296;ut(l,d,_,!0);let v=ji(l,d,_),y=Pi(),b=o(),x=Et(l,e,i,At+`
`+Bo,{sunlight:p.sunlight,channels:m.levels}),S=matchMedia(`(prefers-reduced-motion: reduce)`),C=!0,w=-1;function T(){C=!0,t()}let E,ee=0;function te(){E!==void 0&&(window.clearTimeout(E),E=void 0,b.advance(Math.min(b.untilCue,(performance.now()-ee)/1e3),!0))}function ne(){if(E!==void 0||!b.playing||document.hidden||i.aborted)return;let e=b.untilCue;ee=performance.now(),E=window.setTimeout(()=>{E=void 0,b.advance(e,!0),T()},e*1e3)}i.addEventListener(`abort`,te,{once:!0}),document.addEventListener(`visibilitychange`,te,{signal:i}),S.addEventListener(`change`,()=>{te(),T()},{signal:i}),r(l,`center`);let D=Lo(l,e,i,a,T,f,s),O=document.querySelector(`#aurora`),re=O.querySelector(`span`),ie=document.querySelector(`h1`),k=document.querySelector(`.place p`),A=new I;function j(){if(O.hidden||document.body.classList.contains(`clean`))return;let e=b.playing;te(),e?b.stop():b.start(),T()}c(O,j,i),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||(e.code===`KeyE`&&j(),e.code===`Escape`&&b.playing&&(te(),b.stop(),T()))},{signal:i});function ae(){te(),b.reset(),y.reset(),C=!0,O.hidden=!0,p.reset(),m.reset(),D.reset()}function oe(e,t){let r=D.update(e,t),{x:i,z:a}=e.position,o=S.matches,{time:s,show:c}=b.advance(o?0:t,o);o&&ne(),d.value=s,v(e),h(s,c,o),o&&w!==c&&(C=!0),w=c;let l=p.update(e,t,o),u=m.update(e,t,o,r.high);y.update(e,c,r.stage,l.shelter,l.pulse,u.music);let f=Math.hypot(i-n.x,a-n.z);A.set(n.x,2,n.z).project(e);let g=!r.high&&!r.show&&f<21&&Math.abs(A.x)<1&&Math.abs(A.y)<1&&Math.abs(A.z)<1;O.hidden=!g,document.body.classList.toggle(`counter`,u.near||l.near||g||r.show&&!r.riding);let _=b.playing?`Stop the fountain`:`Play the fountain`;re.textContent!==_&&(re.textContent=_);let x=c<0?`idle`:[`cyan`,`violet`,`gold`,`afterglow`][Math.floor(c/4)];O.dataset.cue!==x&&(O.dataset.cue=x);let T=r.high?`Space Needle`:l.inside?`Glasshouse`:u.inside?`MoPOP`:`Seattle Center`;ie.textContent!==T&&(ie.textContent=T);let E=r.riding?(r.stage===`ascent`?`ASCENDING`:`DESCENDING`)+`   /   `+Math.round((e.position.y-1.62)/.3048)+` FT`:r.high?`520 FT   /   OBSERVATION DECK`:`00:18   /   `+(l.inside?`SOLAR BRAID`:u.inside?`RAIN DELAY  /  LIVE ROOM`:i>70?`MONORAIL`:f<23?`AURORA FOUNTAIN`:Math.hypot(i,a)<34?`SPACE NEEDLE`:`CENTER GROUNDS`);return k.textContent!==E&&(k.textContent=E),r.riding||!o}return{scene:l,constrain:D.constrain,get high(){return D.high},get inLift(){return D.riding},update:oe,sound:y,reset:ae,async preparePlaza(e){try{if(await x.prepare(s,e),i.aborted)return;l.traverseVisible(e=>{e instanceof B&&e.material.map instanceof Pe&&s.initTexture(e.material.map)})}catch{}},reflect(e,t,n){D.high?D.reflect(e,t,n||C):x(e,t,d.value,n||C),C=!1}}}e((()=>{s(),bn(),Hr(),V(),ni(),rt(),ft(),Mi(),ot(),Fi(),tt(),Dt(),u(),zo(),t(),Vo(),jt()}))();export{Ho as center};