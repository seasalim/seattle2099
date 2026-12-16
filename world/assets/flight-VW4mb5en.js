import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$t as t,B as n,Ct as r,Ft as i,It as a,Jt as o,Lt as s,M as c,P as l,Tt as u,Xt as d,_ as f,at as p,b as m,c as h,ct as g,en as _,f as v,j as y,lt as b,q as x,r as S,rn as ee,st as C,u as te}from"./three-BftFOo3i.js";import{r as ne,t as w}from"./stallProps-CFosH0XS.js";import{a as re,c as T,i as ie,o as E,r as D,s as O,u as ae}from"./journey-COv00c3o.js";import{i as k,l as oe,o as A,r as j,s as se,u as M}from"./index-DMT08buP.js";import{i as ce,n as N}from"./wheel-lights-BhFZepkk.js";import{a as P,d as F,f as I,r as le}from"./tower-lots-CRWnWtWX.js";import{_ as ue,a as de,c as fe,d as pe,h as me,l as he,n as ge,o as _e,r as ve,s as ye,t as be,v as xe,y as Se}from"./summit-port-DgcqyHdD.js";import{n as Ce,t as we}from"./city-CJeSihYa.js";import{n as Te,t as Ee}from"./air-traffic-Dcp21MPt.js";import{n as De,t as Oe}from"./transit-audio-WnUc5opI.js";function ke(e,t,n){if(t===0||t===e.length-1)return 0;let r=e[t-1],i=e[t],a=e[t+1],o=(i[n]-r[n])/(i[0]-r[0]),s=(a[n]-i[n])/(a[0]-i[0]);return o*s<=0?0:2*o*s/(o+s)}function Ae(e){return je(Ne,e)}function je(e,t){let n=0;for(;n<e.length-2&&e[n+1][0]<t;)n++;let r=e[n],i=e[n+1],a=i[0]-r[0],o=Math.max(0,Math.min(1,(t-r[0])/a));function s(t){let s=ke(e,n,t)*a,c=ke(e,n+1,t)*a;return r[t]+(i[t]-r[t])*o*o*(3-2*o)+o*(1-o)*((1-o)*s-o*c)}return{x:s(1),y:s(2),z:s(3),yaw:s(4),pitch:s(5)}}var L,R,Me,z,B,Ne,V=e((()=>{T(),L={x:155,y:12,z:211},R=1.54,Me=31.5,z=4.45,B=[L.x+O.x,L.y+R,L.z+O.z,O.yaw,.13],Ne=[[0,...B],[1.15,...B],[3.5,B[0],22.8,B[2],.23,-.04],[6.5,168,34,211,-.34,-.13],[10.5,183,46,193,-.86,.045],[13,188,54,177,-.41,-.03],[17,162,69,162,.97,-.19],[21,127,75,121,.46,-.31],[24.5,113,69,74,.61,-.43],[28,94,54,30,1.03,-.33],[31.5,61,40,6,1.13,-.21],[34.5,32,29,3,.87,-.14],[37,14,20,14,.43,-.065],[40,5.7,11,29,.06,.095],[41.5,z,7,30,0,.113],[44,z,R,30,0,.13]]}));function Pe(e,{seconds:t,destination:n,zone:r}){let a=se[n].toUpperCase(),o=document.createElement(`canvas`);o.width=1024,o.height=160;let s=o.getContext(`2d`),c=new v(o);c.colorSpace=i,c.anisotropy=4;let l=new g(new u(.938,.147),new b({map:c}));l.rotation.x=-.45,l.position.set(0,.922,-1.112),e.add(l);let d=``;return(e,n,i)=>{let o=Math.max(0,Math.round(n-R)),l=Math.round(i*3.6),u=Math.min(600,Math.floor(600*e/t)),f=[o,l,u].join(`-`);if(f===d)return;d=f,s.fillStyle=`#081520`,s.fillRect(0,0,1024,160);function p(e,t,n,r,i,a=`monospace`){s.fillStyle=i,s.font=`bold `+r+`px `+a,s.fillText(e,t,n,a===`Arial`?354:216)}let m=`#ffbc60`,h=`#87eee8`,g=`#f9ead6`;s.textAlign=`center`,p(`ALT  /  M`,96,42,24,h),p(String(o).padStart(2,`0`),96,125,o>99?69:82,g),p(`KM / H`,923,42,24,h),p(String(l).padStart(2,`0`),923,125,82,g),s.fillStyle=`#284553`,s.fillRect(185,22,3,116),s.fillRect(836,22,3,116),s.textAlign=`left`,p(a,214,89,Math.min(71,562/a.length),m,`Arial`),s.textAlign=`right`,p(e<1.1&&o===L.y?`STANDBY`:e>=t?`DOCKED`:e>t-6?`ARRIVING`:r(e),806,82,31,h),s.fillStyle=`#314756`,s.fillRect(212,117,600,6),s.fillStyle=m,s.fillRect(212,117,u,6),s.beginPath(),s.arc(212+u,120,10,0,Math.PI*2),s.fill(),c.needsUpdate=!0}}var Fe=e((()=>{S(),V(),A()}));function Ie({origin:e,destination:t}){let n=new _(e.x+68,e.y+37,e.z-52.5),r=t===`westlake`?new _(7,12,6):t===`center`?new _(0,158,0):new _(0,27,-25),i=new d(new _),a=new d(new f),o=t===`westlake`?0xff972d:t===`center`?5893887:ce,c=t===`center`?190:t===`pier`?91:38,l=new d(0),m=new d(0),h=new s({uniforms:{seconds:l,pace:m,incoming:i,glint:a},side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,vertexShader:`
    varying vec2 pane;
    varying vec3 direction, sight;
    void main(){
      pane=uv;
      vec4 v=modelViewMatrix*vec4(position,1.);
      direction=normalize(v.xyz);
      sight=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    uniform float seconds,pace;
    uniform vec3 incoming,glint;
    varying vec2 pane;
    varying vec3 direction, sight;
    float hash(vec2 p) {
      vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float bead(vec2 uv,float scale,float rate) {
      vec2 g=uv*scale;
      float lane=hash(vec2(floor(g.x),518.));
      g.y+=rate*seconds*(.3+lane)*.73;
      vec2 id=floor(g);
      float h=hash(id);
      vec2 d=fract(g)-.5;
      d-=.65*(vec2(hash(id+19.),hash(id+32.))-.5);
      d.x+=.02*sin(7.*uv.y+lane*42.);
      d.y*=.8-.47*rate;
      float r=mix(.02,.102,h);
      float a=length(d)/r;
      float bright=1.-smoothstep(.3,1.16,length((d+vec2(.3,.54)*r)/r)*2.);
      return (smoothstep(.4,1.,a)*(1.-smoothstep(.8,1.17,a))*.55+bright)
      *smoothstep(.36,.88,h)*(.68+.3*sin(1.3*seconds+h*74.));
    }
    void main(){
      vec2 uv=pane*vec2(1.55,1.);
      float edge=smoothstep(.24,.78,length(pane-.5));
      float b=bead(uv,28.,0.)*.82+bead(uv,18.,.83)*.74+bead(uv,52.,.14)*.38;
      float shine=pow(max(0.,1.-abs(direction.z)),2.);
      vec3 tint=mix(vec3(.12,.46,.59),vec3(.96,.53,.24),smoothstep(.64,1.,pane.y));
      vec3 rgb=mix(tint,vec3(.73,.93,1.),min(1.,b*2.));
      float mist=.008+edge*.108+.03*shine;
      vec3 ray=normalize(sight);
      float glow=pow(max(.0,dot(ray,incoming)),5.);
      float streak=exp(-19.*abs(ray.y-incoming.y))*glow;
      vec3 scattered=glint*(.12+.77*glow+.55*streak);
      float light=length(scattered);
      rgb=mix(rgb,scattered*1.62,min(1.,.96*light));
      gl_FragColor=vec4(rgb,mist+b*(.29+.32*edge+.1*pace+light*.32)+.057*light);
      #include <colorspace_fragment>
    }`});function v(e,t,n,r,i,a,o=0,s=0){let c=new g(new u(t,n),h);c.position.set(r,i,a),c.rotation.set(s,o,0,`YXZ`),c.renderOrder=25,e.add(c)}return{pane:v,material:h,update(e,t,s,u){let d=u<19;i.value.subVectors(d?n:r,s);let f=p.smoothstep(u,2,8)*(d?1-p.smoothstep(u,14,19):p.smoothstep(u,19,25)),h=i.value.length()/(d?58:c);a.value.setHex(d?0xff678b:o).multiplyScalar(f/(1+h**4)),i.value.normalize(),l.value=e,m.value=Math.min(1,t/14)}}}var Le=e((()=>{S(),N()}));function Re(e){let t=[],n=[];for(let[r,i,a,o]of e){let e=[[-i*.82,a],[i*.82,a],[i,a+(o-a)*.34],[i,o-(o-a)*.27],[i*.9,o],[-i*.9,o],[-i,o-(o-a)*.27],[-i,a+(o-a)*.34]].map(([e,t])=>new _(e,t,r));function s(e,n,r){for(let i of[e,n,r])t.push(i.x,i.y,i.z)}for(let t=0;t<e.length;t++){let r=(t+1)%e.length;n.length?(s(n[t],n[r],e[t]),s(n[r],e[r],e[t])):s(e[0],e[r],e[t])}n=e}for(let e=1;e<n.length-1;e++)t.push(...n[0].toArray(),...n[e].toArray(),...n[e+1].toArray());let r=new te;return r.setAttribute(`position`,new y(t,3)),r.computeVertexNormals(),r}function ze(e){let t=document.createElement(`canvas`);t.width=512,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#ffbf40`,n.fillRect(0,0,512,128),n.fillStyle=`#1a1820`,n.font=`900 108px Arial`,n.textAlign=`center`,n.fillText(`TAXI`,256,105);for(let e=0;e<4;e++)for(let t of[0,432])n.fillRect(t+8+e%2*28,8+e*28,28,28);let r=new v(t);r.colorSpace=i;let a=new b({map:r});for(let t of[-1,1]){let n=new g(new u(.84,.21),a);n.position.set(t*.145,2.31,1.265),n.rotation.y=t*X,e.add(n)}}function Be(e,t){e.soft(H,0,.784,-1.449,1.96,.415,.49),e.soft(K,0,.873,-1.343,1.89,.235,.29),e.soft(U,0,.923,-1.34,1.84,.21,.245),e.box(W,0,.92,-1.149,.985,.177,.047,0,-.45),e.box(U,0,.922,-1.125,.971,.166,.017,0,-.45),e.box(U,0,.777,-1.17,1.79,.071,.054),t.box(J,0,.795,-1.139,1.75,.005,.007);for(let n of[-1,1]){e.box(Ke,.695*n,.932,-1.159,.335,.146,.062,0,-.42);for(let t=0;t<14;t++)e.box(H,n*(.545+t*.012),.93,-1.124,.006,.113,.012,0,-.42);for(let r of[.061,.051,.044])(r===.051?t:e).tube(r===.051?J:r>.051?U:K,.79*n,.926,-1.124,r,.14-r*1.4,0,X-.42);t.box(q,.79*n,.935,-1.083,.004,.028,.006,.29,-.42);for(let e=0;e<7;e++)t.box(e<5?Y:3697520,(.57+e*.027)*n,.831,-1.16,.019,.008,.009);for(let t of[.51,.864])e.tube(K,t*n,.9,-1.186,.01,.016,0,X-.42)}}function Ve(e,t){for(let n of[-1,1]){let r=n*.467;e.soft(H,r,.749,1.106,.82,.256,.782),e.soft(Ke,r,1.266,1.448,.847,1.02,.31),e.soft(H,r,1.728,1.472,.52,.398,.339);for(let t=0;t<6;t++)e.soft(H,r,1.008+t*.087,1.291,.607,.07,.093);e.box(W,r,1.565,1.276,.567,.012,.025),e.soft(H,n*.44,.807,.048,.124,.148,.685),t.box(J,n*.44,.884,.047,.023,.006,.385)}e.soft(H,0,.667,.049,.83,.263,.927),e.soft(H,0,1.021,.434,.86,.72,.257),e.soft(Ke,0,1.165,.353,.694,.446,.107),e.soft(H,0,1.34,.327,.53,.058,.101),e.soft(W,0,1.359,.293,.42,.006,.051),t.box(J,0,1.364,.568,.648,.009,.009),e.soft(H,0,1.987,1.268,1.84,.125,.636);for(let n of[-1,1])e.box(G,.856*n,2.018,.231,.238,.169,1.544),e.box(U,.756*n,1.968,.23,.085,.066,1.533),e.box(W,.711*n,1.97,.23,.012,.041,1.544),e.box(K,n*.77,1.928,.39,.078,.038,2.072),t.box(q,n*.77,1.907,.39,.015,.01,2.066),e.soft(W,n*.624,1.917,.245,.044,.043,.43);for(let n of[-.55,.968])e.box(H,0,1.932,n,1.505,.076,.092),t.box(n>0?Y:J,0,1.891,n,1.44,.007,.014);for(let n of[-1,1]){for(let t of[.058,.432])e.tube(K,n*.624,1.953,t,.03,.103),e.tube(H,n*.624,1.9,t,.016,.011);e.tube(K,n*.45,1.924,1.167,.109,.035),e.tube(H,n*.45,1.9,1.167,.093,.025),t.tube(q,n*.45,1.882,1.167,.063,.014)}}function He(e,t){let n=new o(.393,.048,8,48),r=new m(1,1,1,48);for(let i of[-1,1])for(let a of[-1,1]){let o=i*1.128,s=a*1.546;e.shape(r,H,o,.503,s,.461,.363,.461),e.shape(r,G,o,.61,s,.474,.198,.474),e.shape(r,W,o,.693,s,.447,.076,.447);for(let t of[.54,.681])e.shape(r,H,o,t,s,.477,.012,.477);for(let t=0;t<32;t++){let n=Math.PI*t/16,r=Math.cos(n),i=Math.sin(n);e.box(H,o+.466*r,.584+t%2*.045,s+.466*i,.057,.045,.057),t%2==0&&e.tube(K,o+.407*r,.751,s+.407*i,.013,.013)}e.tube(U,o,.721,s,.382,.024),e.shape(n,K,o,.704,s,1,1,1,0,X),e.tube(K,o,.743,s,.118,.049);for(let t=-4;t<=4;t++)e.box(H,o,.768,s+.074*t,.712-t*t*.018,.015,.029);t.tube(Y,o,.346,s,.454,.052),e.tube(U,o,.315,s,.434,.028),t.tube(3593727,o,.301,s,.387,.035),t.shape(n,J,o,.467,s,1.095,1.095,.255,0,X),t.shape(r,Y,o,.374,s,.464,.028,.464),e.soft(H,o+i*.448,.436,s,.085,.132,.336);for(let e of[-.101,-.05,0,.05,.101])t.box(a<0?q:0xff6330,o+i*.493,.442,s+e,.011,.061,.02);t.box(a<0?q:0xff3627,o,.608,s+a*.457,.327,.056,.059)}}function Ue(e,t){e.onBeforeCompile=e=>{e.uniforms.sweep=t;let n=`varying vec3 panel;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      panel=position;
    `),e.fragmentShader=n+`uniform float sweep;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 finish=normalize(vViewPosition);
      float rim=pow(1.-max(0.,dot(normal,finish)),3.);
      vec3 r=reflect(-finish,normal);
      float highlight=pow(.5+.5*cos(12.*r.y+4.*r.z),18.);
      float moving=pow(.5+.5*cos(4.*panel.z-2.4*sweep+2.*r.x),14.);
      vec3 cold=vec3(.12,.51,.72);
      vec3 warm=vec3(.99,.39,.087);
      float noise=fract(sin(dot(floor((panel.xy+panel.z*vec2(-.16,.73))*513.),vec2(36.76,59.21)))*422.33);
      outgoingLight*=.94+.12*noise;
      outgoingLight+=diffuseColor.rgb*(.24+highlight*.21)*warm;
      outgoingLight+=(.16*rim+.027*highlight+.036*moving)*cold;
      outgoingLight+=warm*.069*exp(-abs(panel.y-.804)*16.);
      #include <opaque_fragment>
    `)}}function We(e){let t=new l;t.name=`Elliott Air · `+e.code;let n=new l;n.position.y=-R,t.add(n);let r=new w,i=new w,a=Ie(e),o=new d(0);r.shape(Re([[-2.42,.72,.518,.779],[-2.13,.986,.328,.884],[-1.34,1.047,.29,.943],[-.86,1.084,.28,.502],[.81,1.084,.28,.502],[1.31,1.076,.283,.938],[2.19,.976,.371,.98],[2.39,.859,.58,.89]]),H,0,0,0),r.shape(Re([[-2.423,.737,.699,.801],[-2.111,.983,.766,.919],[-1.611,1.031,.839,.985],[-1.38,1.033,.89,.986]]),G,0,0,0),r.shape(Re([[-.76,.873,1.942,2.008],[-.47,.967,1.934,2.106]]),G,0,0,0),r.shape(Re([[.918,.979,1.93,2.105],[1.124,.981,1.929,2.112],[1.682,.911,1.879,2.02],[2.222,.858,.923,1.05]]),G,0,0,0),a.pane(n,1.55,1.51,0,2.028,.223,0,X),r.soft(H,0,2.104,1.27,.143,.172,.57),r.soft(H,0,2.283,1.265,.282,.293,1.005),i.box(J,0,2.231,1.265,.296,.037,1.013),ze(n),He(r,i),Ve(r,i),Be(r,i),r.soft(G,0,1.019,1.92,1.921,.439,.698),i.box(0xff2542,0,.817,2.388,1.664,.074,.037),r.box(Ge,0,.617,-2.409,1.51,.134,.061),i.box(q,0,.754,-2.43,1.398,.037,.021);for(let e of[-1,1])r.box(H,e*.951,1.47,-1.143,.099,1.384,.104,0,.703),r.box(W,e*.905,1.47,-1.138,.017,1.378,.092,0,.703),i.box(J,e*.891,1.47,-1.101,.009,1.36,.032,0,.703),r.box(H,e*.961,1.462,1.653,.123,1.35,.172,0,-.51),r.box(G,e*1.002,1.46,1.735,.108,1.315,.153,0,-.51),r.box(H,e*.972,1.461,.948,.094,1.033,.103),r.soft(G,e*.991,.886,1.331,.128,.334,.713),r.soft(K,e*.978,.36,0,.279,.144,2.243),i.box(Y,e*1.122,.366,0,.018,.029,2.135),i.box(J,e*1.011,1.896,.442,.016,.023,2.117),a.pane(n,.591,1.027,e*.971,1.461,1.198,e*X);a.pane(n,1.891,1.363,0,1.465,-1.147,0,.703);let s=new te;s.setAttribute(`position`,new y([-.955,.931,-1.58,-.955,.931,-.705,-.955,1.995,-.705],3)),s.setAttribute(`uv`,new y([0,0,1,0,1,1],2));let c=new l;n.add(c);for(let e of[-1,1]){let t=e<0?c:new l;e>0&&n.add(t),t.position.set(e*.964,1.938,0);let r=new w,i=new w;r.soft(G,0,-1.21,.084,.179,.566,1.677),r.soft(H,-e*.084,-1.203,.084,.098,.496,1.62),r.box(H,0,-.911,.084,.157,.076,1.686),r.box(H,0,-.453,-.708,.071,.947,.082),r.box(H,0,-.453,.882,.071,.947,.076),r.box(W,0,-.049,.084,.125,.113,1.642);for(let t=0;t<17;t++)r.box(H,.091*e,-1.227+t%2*.083,-.607+t*.085,.011,.085,.085);i.box(J,.097*e,-1.369,.086,.013,.038,1.54),i.box(J,-e*.137,-1.072,.111,.008,.011,1.214),r.soft(K,.096*e,-1.029,.598,.065,.046,.261),Ue(r.mesh(t).material,o),i.mesh(t,!0),a.pane(t,1.593,.89,0,-.489,.087,e*X);let u=new g(s,a.material);u.scale.x=-e,n.add(u)}Ue(r.mesh(n).material,o),i.mesh(n,!0);let u=Pe(n,e);return{root:t,update(e,n,r,i,s){o.value=n,c.rotation.z=-1.97*e,u(n,r,i),a.update(s,i,t.position,n)}}}var H,U,W,G,Ge,K,Ke,q,J,Y,X,qe=e((()=>{S(),ne(),Fe(),Le(),V(),H=1056041,U=528407,W=0xcc8243,G=0xffa41d,Ge=0xe65819,K=6453385,Ke=2441297,q=0xffdfaa,J=0xffae3e,Y=8912127,X=Math.PI/2})),Je,Ye=e((()=>{Je=`uniform sampler2D grain;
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
`}));function Xe(e,t,r){let i=new F,a=new n(new h,P(e,t),1600);a.name=`Belltown and Denny Triangle`;let o=new C,s=new f,c=91,l=0,u=()=>((c=Math.imul(1664525,c)+0x3c6ef35f)>>>0)/4294967296;function d(e,t,n,r=!1){let c=16+u()*8,d=14+u()*9,f=u(),p=u();function m(n,r,i,c,u,d=0,m=0){a.setMatrixAt(l,o.makeScale(i,r,c).setPosition(e+d,n,t+m)),a.setColorAt(l++,s.setRGB(u,f,p))}let h=n*(p<.55?.64:.84);m(h/2,h,c,d,0),m(h,1,c+.55,d+.55,.51);let g=c*.69,_=(p<.5?-1:1)*c*.14,v=n-h;if(!r&&v>9&&f<.5){let e=Math.sign(_),t=_-e*g*.15;m(h+v/2,v,g*.7,d*.76,0,t),m(h+v*.32,v*.64,g*.3,d*.55,0,_+e*g*.35),m(n+.23,.46,g*.71,d*.77,1,t),m(n+1.43,1.94,g*.36,d*.54,.5,t)}else m((n+h)/2,v,g,d*.8,0,_),m(n+.25,.5,g+.27,d*.8+.27,f<.81?1:.5,_),m(n+1.48,1.96,g*.6,d*.64,.5,_);if(n>81&&(m(n+8,12,.38,.38,.5,_),m(n+14,.74,.68,.68,1,_),i.add(e+_,n+14,t,0xff5655,6.8)),r){for(let e of[-1,1])m(h*.5,h,1.26,1.18,.5,e*(c*.5-.3),-d*.5),m(h*.55,h*.87,.18,.12,1,e*(c*.5-.3),-d*.5-.61),m(n+1.1,2.1,1.9,d*.53,.5,_+e*g*.42);for(let e=12;e<h-4;e+=18)m(e,1.32,c+1.36,d+1.37,.5),m(e-.69,.2,c+1.28,d+1.29,1)}}for(let e=-20;e<=10;e++)for(let t=-11;t<=9;t++){let n=e*32,i=t*32;if(r){if(e<-11||Math.max(Math.abs(e),Math.abs(t))<7||i<-195&&n<4&&n>-201)continue}else if(n<-409&&i<-144||n<0&&Math.abs(i-65)<31||Math.hypot(n-26,i)<323)continue;if(u()<.29)continue;let a=r?i<-196&&Math.abs(n)<120:i<-100&&n>-420&&n<-112;d(n,i,a?17+u()**1.4*66:25+u()**1.6*126,a)}a.count=l,a.computeBoundingSphere(),e.add(a),i.attach(e)}function Ze(e,n,r){let i=new d(0),a=n.destination===`westlake`,o=new t(n.origin.x-155,n.origin.z-167),c=new g(new u(2400,2400).rotateX(-Math.PI/2),new s({uniforms:{seconds:i,grain:{value:r},pier:{value:o}},vertexShader:`
      varying vec3 p;
      void main(){
        p=position;
        p.xz+=vec2(-240.,-130.);
        p.y=-.56;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:Je}));c.name=`Avenues and Elliott Bay`,e.add(c),Xe(e,i,a);let f=new l;f.position.set(o.x,3.67,o.y),e.add(f),ve(f,!0);let p=be(f,new _(0,27,-64),1.12),m=new l,h;if(!a){m.rotation.y=Math.PI/2,m.position.set(225,17.44,o.y-942),e.add(m),h=_e(m,new _);let t=new l;t.position.set(o.x+620,3.67,o.y),e.add(t),ve(t,!1)}let v=new l;e.add(v);let y=a?void 0:fe(v,new _),b=a?void 0:pe(v);return e=>{i.value=e,p(e),h?.(e),y?.(e),b?.(e)}}var Qe=e((()=>{S(),le(),ge(),de(),he(),ye(),I(),Ye()})),$e,et=e((()=>{$e=`uniform sampler2D grain;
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
`}));function tt(e,t,r,i){let{x:a,z:o}=t.origin,c=[[a+7,36,o-39,32,9,19,5817051],[a+39,53,o-37,26,11,21,0xf5738a],[a+66,31,o+2,37,12,28,0xffa46d]];t.destination===`center`?c.push([-389,78,-252,79,19,38,6993123],[-307,48,-305,133,24,64,7260125],[-208,98,-282,72,27,53,9353431],[-121,73,-120,86,26,50,0xb27db2],[-75,50,-27,58,16,31,6469330],[44,58,-88,53,18,42,6470359],[112,72,50,79,34,49,0xd87999],[5,104,100,98,32,36,8373722]):t.destination===`westlake`?c.push([-33,69,-210,55,21,60,0xf48362],[-4,77,-148,57,16,46,5359310],[-47,78,-74,34,21,42,6536676],[27,57,-43,33,21,44,0xf38b8d],[-11,23,-11,23,8,17,6204099],[51,30,6,32,12,29,0xffad62]):c.push([109,41,131,46,14,29,6933723],[66,30,96,41,12,34,0xff9262],[123,28,13,39,9,38,7914210],[-14,22,-66,57,15,37,8493501]);let l=new d(0),u=new n(new h(2,2,2),new s({uniforms:{seconds:l,grain:{value:r}},defines:{STEPS:i?4:7},side:1,depthWrite:!1,transparent:!0,vertexShader:`
        varying vec3 point;
        flat varying vec3 center,extent,tint;
        void main(){
          center=instanceMatrix[3].xyz;
          extent=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
          tint=instanceColor;
          point=position*extent+center;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,fragmentShader:$e}),c.length),p=new C,m=new f;return c.forEach(([e,t,n,r,i,a,o],s)=>{u.setMatrixAt(s,p.makeScale(r,i,a).setPosition(e,t,n)),u.setColorAt(s,m.setHex(o))}),u.name=`Illuminated fog banks`,u.renderOrder=2,e.add(u),e=>{l.value=e}}var nt=e((()=>{S(),et()}));function rt(){return new s({vertexShader:`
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
    }`})}function it(e,t,n=ct){let r=[],i=new Map,a=rt();e.traverse(e=>{e instanceof g&&e.name.endsWith(`_coping`)&&(i.set(e,e.material),e.material=a)});let o=new Set([`Seattle skyline`,`Storm ceiling`,`traffic`,`rain`,`steam`,`Rain caught under the work lamps`]);for(let t of e.children)t.visible&&(o.has(t.name)||t instanceof x)&&(r.push(t),t.visible=!1);return e.position.copy(n),t.add(e),()=>{e.removeFromParent(),e.position.set(0,0,0),e.visible=!0;for(let e of r)e.visible=!0;for(let[e,t]of i)e.material=t;a.dispose()}}function at(e,t){let n=new l;n.position.copy(t),e.add(n);let r=new w,i=new w,a=new F,o=1518132,s=3426138,c=0xea8352;r.box(o,21,-6.07,-21,153,12.1,155);for(let e=0;e<5;e++)r.box(s,22,-7.1-e*1.22,-101-e*3.25,143,10,3.28),i.box(e%2?c:7137260,22,-2.07-e*1.22,-102.4-e*3.25,143,.063,.11);for(let e=-48;e<=93;e+=4){for(let t of[-1,1]){let n=-27+t*70;r.box(o,e,-.023,n,3.96,.14,21),i.box(0xa37642,e,.059,n,.092,.015,18)}r.box(s,e,-2.77,-98.7,2.77,1.14,.79),i.box(c,e,-2.76,-99.19,1.75,.53,.37)}for(let e of[-37,33,-79]){for(let t of[-1,1]){r.box(s,20,.128,e+t*5,140,.257,.33),i.box(t<0?0xf57c4d:5160919,20,.267,e+t*5,140,.035,.075);for(let n=-45;n<=89;n+=8)r.tube(s,n,1.8,e+t*5,.079,3.6),i.box(0xffc584,n,3.67,e+t*5,.44,.126,.42),a.add(n,3.63,e+t*5,0xffad62,3.67)}for(let t=-42;t<90;t+=5)i.box(0xbaa775,t,.01,e,2.24,.01,.12)}for(let[e,t,n,a,c]of[[-23,8.16,3,29,9],[32,12.16,8,27,9],[7,6.56,-20,23,9],[31,6.56,-26,21,9],[53,6.56,-31,17,7]]){r.box(o,e,t,n,a,.47,c);for(let c=2;c<a-2;c+=3.2){let l=e-a/2+c;r.box(s,l,t+.48,n+1,2.25,.54,3.16);for(let e=-2;e<=2;e++)i.box(0xffb268,l,t+.769,n+1+e*.541,1.93,.035,.42);r.box(o,l,t+.72,n-2.41,2.46,1.21,1.88);for(let e=-3;e<=3;e++)r.box(s,l+e*.275,t+1.36,n-2.41,.158,.137,1.74)}}r.mesh(n),i.mesh(n,!0),a.attach(n)}function ot(e){let t=new l;t.name=`Waterfront air traffic`,e.add(t);let n=[{x:157,y:41,z:197,rx:32,rz:13,rate:.32,bank:.13},{x:139,y:81,z:105,rx:33,rz:4.8,rate:-.31,bank:.083},{x:95,y:52,z:28,rx:72,rz:14,rate:.21,bank:.088},{x:35,y:33,z:-29,rx:69,rz:17,rate:-.17,bank:.095}].flatMap((e,t)=>[.54,2.58,4.7].map(n=>({...e,phase:n+t*1.12})));return Ee(t,{taxis:n,ferry:{x:0,y:20,z:-91,rx:148,rz:34,rate:.078,phase:-2.53,bank:.048},couriers:[.25,3.55].map(e=>({x:33,y:16,z:7,rx:21,rz:13,rate:-.51,phase:e,bank:.15}))})}function st(e,t,n=!1){let r=t?.origin??ct,i=we(e,r);at(e,r);let a=k(),o=t?tt(e,t,a,n):void 0,s;if(t&&t.destination!==`pier`)s=Ze(e,t,a);else{let t=new l;t.position.z=44,e.add(t),ve(t,!1),s=ot(e)}return(e,t)=>{i(e,t.position),o?.(e),s(e)}}var ct,lt=e((()=>{S(),j(),Qe(),nt(),V(),Ce(),ne(),I(),Te(),ge(),ct=new _(L.x,L.y,L.z)}));function ut(e){let t=16e3,n=16*t,r=e.createBuffer(2,n,t),i=r.getChannelData(0),a=r.getChannelData(1),o=Float32Array.from({length:4096},(e,t)=>Math.sin(t*Math.PI/2048));function s(e,r,s,c,l){let u=Math.round(e*t),d=Math.round(s*t),f=1802240*2**((r-69)/12)/t,p=l===`pad`?6500:123,m=l===`pad`?15200:2600,h=l===`bell`?.999865:l===`bass`?.99996:1,g=l===`bell`?620:140;for(let e=0;e<d;e++){let t=(u+e)%n,r=e*f,s=Math.min(1,e/p,(d-e)/m)*c,_=r+g*o[r*2&4095];i[t]+=o[_&4095]*s,a[t]+=o[_*(l===`pad`?1.0022:1)&4095]*s,c*=h,g*=.9997}}let c=2099;function l(e,r){let s=Math.round(e*t),l=r===0||r===5||r===9,u=r===3||r===10,d=u?.104:r%2==0?.055:.023,f=0,p=37,m=l?.16:0,h=0;for(let e=0;e<5500;e++){c=Math.imul(c,1664525)+0x3c6ef35f>>>0;let t=c/0x80000000-1;f+=.55*(t-f),h+=p,p+=.012*(13.2-p);let r=m*o[h&4095]+d*(t-f+(u?.48*o[e*55&4095]:0)),l=(s+e)%n;i[l]+=r,a[l]+=r,m*=.99895,d*=u?.9984:.995}}[{bass:33,pad:[52,55,60,71],hook:[76,79,83,74,72]},{bass:29,pad:[52,57,60,67],hook:[72,76,79,81,76]},{bass:36,pad:[50,55,59,64],hook:[79,76,71,74,67]},{bass:31,pad:[50,57,59,64],hook:[71,74,81,79,76]}].forEach(({bass:e,pad:t,hook:n},r)=>{let i=4*r;t.forEach(e=>s(i,e,4.8,.028,`pad`));for(let e=0;e<12;e++)l(i+e/3,e);s(i,e,1.59,.087,`bass`),s(i+5/3,e+7,.54,.068,`bass`),s(i+2.33,e,1.08,.076,`bass`),s(i+3.66,e+12,.32,.051,`bass`),n.forEach((e,t)=>s(i+[0,2,4,7,9][t]/3,e,1.85,[.062,.039,.06,.055,.052][t],`bell`))});let u=i.slice();for(let e=0;e<n;e++)i[e]+=u[(e+n-12667)%n]*.12,a[e]+=u[(e+n-8e3)%n]*.22;return r}e((()=>{}));var dt,ft=e((()=>{dt=`/world/assets/air-tower-NFUZ_dER.mp3`}));function pt({destination:e,code:t,seconds:n}){let r={pier:{slot:0,headline:`Ferries held for fog. Your fare clock will keep running.`,outbound:`Follow the shoreline.`,pad:`Pier pad`},westlake:{slot:1,headline:`Westlake monorail boards by credit score after midnight.`,outbound:`Direct Westlake.`,pad:`Westlake`},center:{slot:2,headline:`Solar Braid now remembers every hand that lights it.`,outbound:`Follow the bay.`,pad:`Center pad`}}[e];return{city:[{at:8,text:r.headline},{at:28,text:`Keep the air over Elliott Bay clear for a midnight departure.`}],tower:[{at:7,offset:r.slot*4,text:`Elliott ${t}, radar contact. ${r.outbound}`},{at:24,offset:12,text:`Cascade 9, hold east of the bay. Launch traffic.`},{at:n-8,offset:16+r.slot*4,text:`Elliott ${t}, ${r.pad}, cleared to land.`}]}}function mt(e,t,n,r){if(t===`off`||n<0)return{line:``};if(t===`mix`)return{line:`Rain Delay · `+gt.filter((e,t)=>_t(r)&1<<t).join(` + `)};let i=t===`city`?`Night Float`:`Seattle Tower`;for(let{at:r,text:a}of e[t]){if(n<r)return{line:i,change:r};if(n<r+4)return{line:a,change:r+4}}return{line:i}}function ht(e,t,n){let r=new Map,i=new Set,a,o,s,c=``,l=0,u=!1;function d(t,n,r,a,o,s){let c=e.createBufferSource();c.buffer=t,c.connect(n),i.add(c),c.onended=()=>{i.delete(c)&&s?.()},c.start(r,a,o)}function f(e,t,n){let i=r.get(e),a=i.duration,o=(n-l)%a,s=n+a-o;function c(){d(i,t,s,0,a,c),s+=a}d(i,t,n,o,a-o,c),c()}function p(t,r){let i=e.currentTime;for(let{at:e,offset:a}of n.tower)l+e>=i&&d(t,r,l+e,a,3.8)}async function m(t){let n=new AbortController;o=n;try{let r=await fetch(dt,{signal:n.signal});if(!r.ok||n.signal.aborted)return;let i=await e.decodeAudioData(await r.arrayBuffer());if(n.signal.aborted||e.state===`closed`)return;a=i,p(i,t)}catch{}}function h(){o?.abort(),o=void 0;let t=e.currentTime;s?.gain.setTargetAtTime(0,t,.002);for(let e of i)e.stop(t+.014);i.clear(),s=void 0,c=``}function g(i,o,d){if(u)return;if(o<0||i===`off`){s&&h();return}let g=i===`mix`?i+_t(d):i;if(c===g&&Math.abs(e.currentTime-l-o)<.35)return;h(),c=g,l=e.currentTime-o,s=e.createGain(),s.gain.value=0,s.connect(t);let _=1;if(i===`tower`)a?p(a,s):n.tower.some(e=>e.at>=o)&&m(s);else if(i===`city`)_=.73,r.has(0)||r.set(0,ut(e)),f(0,s,e.currentTime);else{_=.58;let t=[1,2,4].filter(e=>_t(d)&e);for(let n of t)r.has(n)||r.set(n,ue(e,n));let n=e.currentTime;for(let e of t)f(e,s,n)}s.gain.setTargetAtTime(_,e.currentTime,.012)}function _(){u=!0,h(),r.clear(),a=void 0}return{update:g,dispose:_}}var gt,_t,vt=e((()=>{me(),ft(),gt=[`Drums`,`Bass`,`Guitar`],_t=e=>e&7||7}));function yt(e,t,n){let r=e.createGain();r.gain.value=0,r.connect(e.destination);let i=ht(e,r,n),a=e.currentTime;r.gain.setTargetAtTime(.75,a,.11);let o=e.createBufferSource();o.buffer=De(e),o.loop=!0,o.start();function s(t,n){let i=e.createBiquadFilter();i.type=t,i.frequency.value=n,i.Q.value=.61;let a=e.createGain();return a.gain.value=0,o.connect(i).connect(a).connect(r),{hz:i.frequency,gain:a.gain}}let c=s(`lowpass`,3700),l=s(`bandpass`,610),u=s(`bandpass`,121),d=[1,1.013,2.006,3.008,5.008].map((t,n)=>{let i=e.createOscillator(),a=e.createGain(),o=e.createStereoPanner();return a.gain.value=0,o.pan.value=n%2?.48:-.48,i.connect(a).connect(o).connect(r),i.start(),{voice:i,gain:a.gain,ratio:t}}),f=new Set;function p(t,n){let i=e.currentTime+n,a=e.createOscillator(),o=e.createGain();a.frequency.value=t,o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.037,i+.025),o.gain.exponentialRampToValueAtTime(1e-5,i+1.53),a.connect(o).connect(r),f.add(a),a.onended=()=>f.delete(a),a.start(i),a.stop(i+1.58)}let m;function h(n,r,a,o,s,f){i.update(o,s,f);let h=e.currentTime,g=Math.min(1,r/14),_=(e,t)=>e.setTargetAtTime(t,h,.107);_(c.gain,.138+.128*a),_(c.hz,1550+4100*a),_(l.hz,512+750*g),_(l.gain,.05+.245*g*g),_(u.gain,.17+.4*g);let v=(57+47*g)*(1+.004*Math.sin(3*n));for(let[e,t]of d.entries())_(t.voice.frequency,v*t.ratio),_(t.gain,(.022+g*.027)*(e===1?.46:1)/t.ratio);m!==void 0&&m<0&&n>=0&&n<1&&(p(440,.24),p(659.25,.47),p(830.61,.69)),m!==void 0&&m<t-1&&n>=t-1&&(p(659.25,0),p(440,.24)),m=n}return{update:h,reset(){m=void 0},dispose(){i.dispose(),r.disconnect(),o.stop();for(let e of d)e.voice.stop();for(let e of f)e.stop()}}}var bt,xt=e((()=>{Oe(),vt(),bt=(e,t)=>ae(n=>yt(n,e,t))}));function St(e,t,n){let{scene:r,rooftops:i,lane:a}=e,o=a.visible;a.visible=!1,E(a);let s=new l,c=new l,u=new Set([`Storm ceiling`,`Downtown waterfront`,`rain`]);for(let e of[...t.children])e===r||e===n||e instanceof x||u.has(e.name)||s.add(e);return s.visible=!1,t.add(s),{update(e){if(e>=7&&r.visible){c.position.copy(r.position);for(let e of i)e.visible&&e.parent===r&&c.add(e);t.add(c),r.visible=!1,E(r)}e>=9&&(s.visible=!0)},restore(){c.children.length&&r.add(...c.children),c.removeFromParent(),r.visible=!0,a.visible=o,s.children.length&&t.add(...s.children),s.removeFromParent()}}}var Ct=e((()=>{S(),ie()}));function wt(e){let t=e===`pier`,n=e===`westlake`,r=t?new _(L.x,L.y,L.z):n?new _(-118,L.y,-266):new _(-518,L.y,-211),i=D(e),a=t?{x:z,z:30,yaw:0}:n?{x:-9.4,z:13.7,yaw:-.91}:{x:74.5,z:-22.3,yaw:i.yaw},o=a.yaw,s={x:a.x-z*Math.cos(o),z:a.z+z*Math.sin(o)},c=t?44:n?48:58,l=t?Me:n?44:42,u=[0,1.15,3.5,6.5,10.5].map(e=>{let t=Ae(e);return[e,t.x+r.x-L.x,t.y,t.z+r.z-L.z,t.yaw,t.pitch]}),d=n?[[14,-77,62,-281,-1.84,.04],[18,-62,88,-247,-2.48,-.12],[22,-40,113,-198,-2.86,-.27],[26,-17,105,-139,-2.93,-.34],[30,-13,88,-83,-3.07,-.45],[33,-12,72,-49,-2.95,-.56],[36,-10,52,-10,-2.45,-.74],[39,-12,33,11,-1.38,-.78],[42,-13,18,13,-1.12,-.36],[45,a.x,9,a.z,-1,.04]]:[[14,-470,57,-241,-1.28,-.01],[18,-450,77,-243,-1.32,-.08],[22,-407,103,-252,-1.16,-.23],[26,-349,129,-300,-.83,-.37],[30,-275,149,-336,-1.17,-.37],[34,-184,161,-304,-2.31,-.16],[38,-107,157,-212,-2.64,-.14],[42,-24,143,-124,-2.95,-.2],[46,47,108,-92,-3.65,-.15],[50,80,64,-52,-4.13,.14],[53,76,29,-28,o-2*Math.PI,.29],[55,a.x,11,a.z,o-2*Math.PI,.37]],f=[...u,...d,[c,a.x,R,a.z,o-(n?0:2*Math.PI),i.pitch-.18]];return{destination:e,origin:r,seconds:c,still:l,pad:a,stepOut:s,sample:t?Ae:e=>je(f,e),zone(e){return e<6?`PIKE PLACE`:e<23?`DOWNTOWN`:n?`PINE STREET`:t||e<34?`ELLIOTT BAY`:`BELLTOWN`},code:t?`57`:n?`05`:`62`}}var Tt=e((()=>{S(),V()}));function Et(e,t,n){let r=document.createElement(`div`);r.id=`radio`,r.hidden=!0,r.innerHTML=`
    <button id="tune" aria-keyshortcuts="T">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">
        <path d="M3 10v4m4-9v14m5-11v8m5-13v18m4-12v6"/>
      </svg><span></span><kbd>T</kbd>
    </button>
    <small role="status"></small>
    <button id="listen" hidden>Listen</button>`,document.body.append(r);let i=r.querySelector(`#tune`),a=i.querySelector(`span`),o=r.querySelector(`small`),s=r.querySelector(`#listen`),c=document.querySelector(`#sound`),l=Se(),u,d,f,p=()=>u===void 0?-1:((d??performance.now())-u)/1e3;function m(){window.clearTimeout(f);let t=p(),{line:n,change:r}=mt(e,Z,t,l);o.hidden=!n,o.textContent=n,a.textContent=Dt[Z],i.setAttribute(`aria-label`,Dt[Z]+` · Switch to `+Dt[Ot[Z]]),s.hidden=Z===`off`||c.hidden||c.getAttribute(`aria-pressed`)===`true`,r!==void 0&&!document.hidden&&(f=window.setTimeout(m,Math.ceil((r-t)*1e3)))}let h=new MutationObserver(m);h.observe(c,{attributes:!0,attributeFilter:[`aria-pressed`,`hidden`]});function g(){r.hidden||document.body.classList.contains(`clean`)||(Z=Ot[Z],m(),n())}return window.addEventListener(`keydown`,e=>{e.code!==`KeyT`||e.repeat||e.ctrlKey||e.metaKey||e.altKey||g()},{signal:t}),document.addEventListener(`visibilitychange`,()=>{document.hidden?d=performance.now():d!==void 0&&(u!==void 0&&(u+=performance.now()-d),d=void 0),m()},{signal:t}),i.addEventListener(`click`,g,{signal:t}),s.addEventListener(`click`,()=>{s.hidden||c.click()},{signal:t}),t.addEventListener(`abort`,()=>{h.disconnect(),window.clearTimeout(f),r.remove()},{once:!0}),{get channel(){return Z},mask:l,time(e){return u===void 0&&e>=0&&(u=performance.now(),r.hidden=!1,m()),p()}}}var Dt,Ot,Z,kt=e((()=>{vt(),xe(),Dt={city:`City FM`,tower:`Tower`,mix:`Rain Delay`,off:`Radio off`},Ot={city:`tower`,tower:`mix`,mix:`off`,off:`city`},Z=`city`}));async function At(e,t,n,r,i,o,s){let c=wt(s),l=new a;l.fog=t.fog,r.traverseVisible(e=>{e instanceof x&&e.parent!==r&&l.add(e.clone())});let u=new ee(1,1,{depthBuffer:!1});function d(r,i=t){let a=e.getRenderTarget();try{return e.setRenderTarget(u),e.compileAsync(i,n,r)}finally{e.setRenderTarget(a)}}try{let e=new a;e.fog=t.fog,t.add(e);let n=We(c),r=Pt();e.add(n.root,r),await d(t),i.throwIfAborted();let s=st(e,c,o);if(o){for(let e of t.children)e instanceof x&&l.add(e.clone());await d(l,e)}else await d(l);return{owned:e,cab:n,wash:r,animate:s,touch:o,route:c}}finally{u.dispose()}}function jt(e){let t=Math.max(0,e-2.63);return t*t*3.4/(1+.22*t)}function Mt(e,t,n,r,{pad:i,seconds:o,destination:s}){let c=new a;c.add(e.root,t),n.add(c);let l=Lt;return{advance(n){l+=n;let a=s===`pier`?Math.max(0,l-4.17):0,c=R+jt(l);return e.root.position.set(i.x+a*a*2.3,c,i.z-a*a*1.25),e.root.rotation.set(.095*Q(a,0,1),i.yaw-1.1*Q(a,0,2),-.07*Q(a,0,1),`YXZ`),e.update(0,o,c,0,r+l-Lt),t.material.uniforms.thrust.value=1-Q(c-R,0,4),l>16},dispose(){c.removeFromParent(),re(c)}}}function Nt(e,t){let n=e.position.clone().add(t.origin),r=e.rotation.y,i=e.rotation.x,a=Math.atan2(Math.sin(O.yaw-r),Math.cos(O.yaw-r)),o=new _(-2.1,0,0).applyAxisAngle(new _(0,1,0),O.yaw),s=t.sample(0);return e=>{let t=1+e/It,c=Q(t,0,.78),l=Q(t,.47,1),u=s.x+o.x,d=s.z+o.z;return{x:p.lerp(p.lerp(n.x,u,c),s.x,l),y:p.lerp(n.y,s.y,l)-.144*Math.sin(Math.PI*l),z:p.lerp(p.lerp(n.z,d,c),s.z,l),yaw:r+a*Q(t,.39,1),pitch:p.lerp(i,s.pitch,l)-.145*Math.sin(Math.PI*t)}}}function Pt(){let e=new g(new u(6,7).rotateX(-Math.PI/2),new s({transparent:!0,depthWrite:!1,uniforms:{thrust:new d(0)},vertexShader:`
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
    }`}));return e.position.set(O.x,.031,O.z),e.rotation.y=O.yaw,e}function Ft(e,t,n,i,a,o,s){let{owned:l,cab:u,wash:d,animate:f,route:m}=e,{origin:h,pad:g,seconds:_,destination:v,sample:y,stepOut:b}=m,x=se[v],S=pt(m),ee=bt(_,S),C=Et(S,a,s),te=document.querySelector(`h1`),ne=document.querySelector(`.place p`),w=document.querySelector(`#travel span`),T=document.createElement(`button`);T.id=`stay`,T.hidden=!0,T.textContent=`Stay here`,oe(T,o,a),w.parentElement.after(T);let ie=n.scene.fog,E=new c(1328214,.019),D=!0,ae=!1,k=0,A=0,j=0,M,ce,N=new r,P,F;a.addEventListener(`abort`,()=>{F?.restore(),P?.(),t.beacon.visible=!0,l.removeFromParent(),n.scene.fog=ie,ae||l.add(u.root,d),re(l),T.remove(),document.body.classList.remove(`in-taxi`)},{once:!0}),t.scene.add(u.root,d),t.beacon.visible=!1,document.body.classList.add(`in-taxi`);function I(r){return k<$?!1:(D=!1,T.hidden=!0,ce=Nt(r,m),d.position.x+=h.x,d.position.z+=h.z,d.position.y+=h.y,l.add(u.root,d),P=it(t.scene,n.scene,h),e.touch&&(F=St(t,n.scene,l)),n.scene.fog=E,A=i.matches?m.still:-2.65,!0)}function le(e,r){if(i.matches&&(r=0),j+=r,D){t.update(e,r),k=i.matches?$:Math.min($,k+r);let n=9*(1-Q(k,0,2.85)),a=Q(k,2.78,$),o=i.matches?0:.026*Math.sin(j*2.3);return u.root.position.set(O.x,R+n+o,O.z),u.root.rotation.set(.035*n,O.yaw,0,`YXZ`),u.update(a,0,R+h.y,0,j),d.material.uniforms.thrust.value=1-Q(n,0,4),ee.update(-1,Math.min(5,n),1,C.channel,-1,C.mask),T.hidden=k<$,w.textContent=T.hidden?`Cancel pickup`:`Board for `+x,ne.textContent=T.hidden?`AIR TAXI   /   INBOUND`:`AIR TAXI   /   READY TO BOARD`,!1}i.matches&&A<0&&(A=m.still,M=void 0),M&&(A+=r);let a=y(A),o=y(A+.05),s=i.matches?0:Math.hypot(o.x-a.x,o.y-a.y,o.z-a.z)/.05,c=A-_,l=Q(c,.83,Lt),v=A<0?ce(A):{...a,x:p.lerp(a.x,b.x,l),z:p.lerp(a.z,b.z,l),y:a.y+l*.08-.136*Math.sin(Math.PI*l),pitch:a.pitch+l*.18};M?(e.rotation.y+=v.yaw-M.yaw,e.rotation.x=p.clamp(e.rotation.x+v.pitch-M.pitch,-1.15,Math.PI/2)):e.rotation.set(v.pitch,v.yaw,0,`YXZ`),M=v,e.position.set(v.x,v.y,v.z),e.updateMatrixWorld();let S=Q(A,1.15,4)*(1-Q(A,_-4,_)),re=(o.yaw-a.yaw)*3.4,oe=i.matches?0:.009*Math.sin(1.47*A);u.root.position.set(a.x,a.y+jt(c),a.z),u.root.rotation.set((a.pitch*.79+oe)*S,a.yaw,(re+oe)*S,`YXZ`);let se=1-Q(A,.12,1.08)+Q(c,0,.85)-Q(c,2.08,2.96);u.update(se,Math.max(0,A),a.y,s,j),d.visible=A<3.5||A>_-3,A>_-3&&(d.position.set(g.x,.031,g.z),d.rotation.y=g.yaw),d.material.uniforms.thrust.value=1-Q(u.root.position.y-(A<3.5?h.y:0)-R,0,4);let P=Q(A,1,21);E.density=.019-.0156*P,E.color.setHex(1328214).lerp(ie.color,P),N.copy(e),N.position.sub(t.scene.position),N.updateMatrixWorld(),t.overMarket(A+It,N,e),F?.update(A),n.overCity(e,r),f(A,e),ee.update(A,s,se,C.channel,C.time(A),C.mask);let I=A>=_,le=I?x.toUpperCase():A<_-6?m.zone(A):`APPROACHING `+x.toUpperCase(),ue=I?`Step out`:i.matches?`Land at `+x:`Finish ride`;w.textContent!==ue&&(w.textContent=ue),te.textContent!==`Flying taxi`&&(te.textContent=`Flying taxi`);let de=`AIR `+m.code+`   /   `+le;return ne.textContent!==de&&(ne.textContent=de),l===1&&(n.sendOff(Mt(u,d,n.scene,j,m)),ae=!0),ae}return{update:le,board:I,destination:v,stepOut(){return A<_||i.matches?!1:(A=_+Lt,!0)},sound:ee,get scene(){return D?t.scene:n.scene},get pickup(){return D},reflect(e,r,i){if(D)return t.reflect(e,r,i);if(A<5)return t.reflectStreet(e,r,A+It,n.scene);if(!(A<(v===`pier`?14:_-10))){u.root.visible=!1;try{n.reflect(e,r,i)}finally{u.root.visible=!0}}}}}var Q,$,It,Lt;e((()=>{S(),qe(),lt(),M(),xt(),Ct(),ie(),V(),A(),Tt(),vt(),kt(),T(),Q=p.smoothstep,$=3.7,It=2.65,Lt=3.06}))();export{Ft as flight,At as prepareFlight};