import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{A as t,Ct as n,Ft as r,G as i,Jt as a,Kt as o,M as s,Nt as c,Pt as l,Qt as u,R as d,Zt as f,_ as p,at as m,b as h,c as g,f as _,k as v,ot as y,r as b,rt as x,st as S,tn as C,u as ee,xt as te}from"./three-DE54I65m.js";import{r as w,t as T}from"./stallProps-B-INZgEz.js";import{a as ne,c as E,i as re,o as D,r as O,s as k,u as ie}from"./journey-CEe9hcyF.js";import{i as A,l as ae,o as j,r as M,s as oe,u as N}from"./index-C7uOxJ8D.js";import{c as se,r as P,s as F,t as ce}from"./skyline-BuImbc-4.js";import{_ as le,a as ue,c as de,d as fe,h as pe,l as me,n as he,o as ge,r as _e,s as ve,t as ye,v as be,y as xe}from"./summit-port-C-rUN4gm.js";import{n as Se,t as Ce}from"./city-uU_yv4YV.js";import{n as we,t as Te}from"./air-traffic-CasgLcTR.js";import{n as Ee,t as De}from"./transit-audio-PVGA19iK.js";function Oe(e,t,n){if(t===0||t===e.length-1)return 0;let r=e[t-1],i=e[t],a=e[t+1],o=(i[n]-r[n])/(i[0]-r[0]),s=(a[n]-i[n])/(a[0]-i[0]);return o*s<=0?0:2*o*s/(o+s)}function ke(e){return Ae(Me,e)}function Ae(e,t){let n=0;for(;n<e.length-2&&e[n+1][0]<t;)n++;let r=e[n],i=e[n+1],a=i[0]-r[0],o=Math.max(0,Math.min(1,(t-r[0])/a));function s(t){let s=Oe(e,n,t)*a,c=Oe(e,n+1,t)*a;return r[t]+(i[t]-r[t])*o*o*(3-2*o)+o*(1-o)*((1-o)*s-o*c)}return{x:s(1),y:s(2),z:s(3),yaw:s(4),pitch:s(5)}}var I,L,je,R,z,Me,B=e((()=>{E(),I={x:155,y:12,z:211},L=1.54,je=31.5,R=4.45,z=[I.x+k.x,I.y+L,I.z+k.z,k.yaw,.13],Me=[[0,...z],[1.15,...z],[3.5,z[0],22.8,z[2],.23,-.04],[6.5,168,34,211,-.34,-.13],[10.5,183,46,193,-.86,.045],[13,188,54,177,-.41,-.03],[17,162,69,162,.97,-.19],[21,127,75,121,.46,-.31],[24.5,113,69,74,.61,-.43],[28,94,54,30,1.03,-.33],[31.5,61,40,6,1.13,-.21],[34.5,32,29,3,.87,-.14],[37,14,20,14,.43,-.065],[40,5.7,11,29,.06,.095],[41.5,R,7,30,0,.113],[44,R,L,30,0,.13]]}));function Ne(e,{seconds:t,destination:r,zone:i}){let a=oe[r].toUpperCase(),o=document.createElement(`canvas`);o.width=1024,o.height=160;let s=o.getContext(`2d`),l=new _(o);l.colorSpace=c,l.anisotropy=4;let u=new y(new n(.938,.147),new S({map:l}));u.rotation.x=-.45,u.position.set(0,.922,-1.112),e.add(u);let d=``;return(e,n,r)=>{let o=Math.max(0,Math.round(n-L)),c=Math.round(r*3.6),u=Math.min(600,Math.floor(600*e/t)),f=[o,c,u].join(`-`);if(f===d)return;d=f,s.fillStyle=`#081520`,s.fillRect(0,0,1024,160);function p(e,t,n,r,i,a=`monospace`){s.fillStyle=i,s.font=`bold `+r+`px `+a,s.fillText(e,t,n,a===`Arial`?354:216)}let m=`#ffbc60`,h=`#87eee8`,g=`#f9ead6`;s.textAlign=`center`,p(`ALT  /  M`,96,42,24,h),p(String(o).padStart(2,`0`),96,125,o>99?69:82,g),p(`KM / H`,923,42,24,h),p(String(c).padStart(2,`0`),923,125,82,g),s.fillStyle=`#284553`,s.fillRect(185,22,3,116),s.fillRect(836,22,3,116),s.textAlign=`left`,p(a,214,89,Math.min(71,562/a.length),m,`Arial`),s.textAlign=`right`,p(e<1.1&&o===I.y?`STANDBY`:e>=t?`DOCKED`:e>t-6?`ARRIVING`:i(e),806,82,31,h),s.fillStyle=`#314756`,s.fillRect(212,117,600,6),s.fillStyle=m,s.fillRect(212,117,u,6),s.beginPath(),s.arc(212+u,120,10,0,Math.PI*2),s.fill(),l.needsUpdate=!0}}var Pe=e((()=>{b(),B(),j()}));function Fe({origin:e,destination:t}){let i=new u(e.x+68,e.y+37,e.z-52.5),o=t===`westlake`?new u(7,12,6):t===`center`?new u(0,158,0):new u(0,27,-25),s=new a(new u),c=new a(new p),l=t===`westlake`?0xff972d:t===`center`?5893887:0xff3388,d=t===`center`?190:t===`pier`?91:38,f=new a(0),m=new a(0),h=new r({uniforms:{seconds:f,pace:m,incoming:s,glint:c},side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});function g(e,t,r,i,a,o,s=0,c=0){let l=new y(new n(t,r),h);l.position.set(i,a,o),l.rotation.set(c,s,0,`YXZ`),l.renderOrder=25,e.add(l)}return{pane:g,material:h,update(e,t,n,r){let a=r<19;s.value.subVectors(a?i:o,n);let u=x.smoothstep(r,2,8)*(a?1-x.smoothstep(r,14,19):x.smoothstep(r,19,25)),p=s.value.length()/(a?58:d);c.value.setHex(a?0xff678b:l).multiplyScalar(u/(1+p**4)),s.value.normalize(),f.value=e,m.value=Math.min(1,t/14)}}}var Ie=e((()=>{b()}));function Le(e){let t=[],n=[];for(let[r,i,a,o]of e){let e=[[-i*.82,a],[i*.82,a],[i,a+(o-a)*.34],[i,o-(o-a)*.27],[i*.9,o],[-i*.9,o],[-i,o-(o-a)*.27],[-i,a+(o-a)*.34]].map(([e,t])=>new u(e,t,r));function s(e,n,r){for(let i of[e,n,r])t.push(i.x,i.y,i.z)}for(let t=0;t<e.length;t++){let r=(t+1)%e.length;n.length?(s(n[t],n[r],e[t]),s(n[r],e[r],e[t])):s(e[0],e[r],e[t])}n=e}for(let e=1;e<n.length-1;e++)t.push(...n[0].toArray(),...n[e].toArray(),...n[e+1].toArray());let r=new ee;return r.setAttribute(`position`,new v(t,3)),r.computeVertexNormals(),r}function Re(e){let t=document.createElement(`canvas`);t.width=512,t.height=128;let r=t.getContext(`2d`);r.fillStyle=`#ffbf40`,r.fillRect(0,0,512,128),r.fillStyle=`#1a1820`,r.font=`900 108px Arial`,r.textAlign=`center`,r.fillText(`TAXI`,256,105);for(let e=0;e<4;e++)for(let t of[0,432])r.fillRect(t+8+e%2*28,8+e*28,28,28);let i=new _(t);i.colorSpace=c;let a=new S({map:i});for(let t of[-1,1]){let r=new y(new n(.84,.21),a);r.position.set(t*.145,2.31,1.265),r.rotation.y=t*Y,e.add(r)}}function ze(e,t){e.soft(V,0,.784,-1.449,1.96,.415,.49),e.soft(G,0,.873,-1.343,1.89,.235,.29),e.soft(H,0,.923,-1.34,1.84,.21,.245),e.box(U,0,.92,-1.149,.985,.177,.047,0,-.45),e.box(H,0,.922,-1.125,.971,.166,.017,0,-.45),e.box(H,0,.777,-1.17,1.79,.071,.054),t.box(q,0,.795,-1.139,1.75,.005,.007);for(let n of[-1,1]){e.box(Ge,.695*n,.932,-1.159,.335,.146,.062,0,-.42);for(let t=0;t<14;t++)e.box(V,n*(.545+t*.012),.93,-1.124,.006,.113,.012,0,-.42);for(let r of[.061,.051,.044])(r===.051?t:e).tube(r===.051?q:r>.051?H:G,.79*n,.926,-1.124,r,.14-r*1.4,0,Y-.42);t.box(K,.79*n,.935,-1.083,.004,.028,.006,.29,-.42);for(let e=0;e<7;e++)t.box(e<5?J:3697520,(.57+e*.027)*n,.831,-1.16,.019,.008,.009);for(let t of[.51,.864])e.tube(G,t*n,.9,-1.186,.01,.016,0,Y-.42)}}function Be(e,t){for(let n of[-1,1]){let r=n*.467;e.soft(V,r,.749,1.106,.82,.256,.782),e.soft(Ge,r,1.266,1.448,.847,1.02,.31),e.soft(V,r,1.728,1.472,.52,.398,.339);for(let t=0;t<6;t++)e.soft(V,r,1.008+t*.087,1.291,.607,.07,.093);e.box(U,r,1.565,1.276,.567,.012,.025),e.soft(V,n*.44,.807,.048,.124,.148,.685),t.box(q,n*.44,.884,.047,.023,.006,.385)}e.soft(V,0,.667,.049,.83,.263,.927),e.soft(V,0,1.021,.434,.86,.72,.257),e.soft(Ge,0,1.165,.353,.694,.446,.107),e.soft(V,0,1.34,.327,.53,.058,.101),e.soft(U,0,1.359,.293,.42,.006,.051),t.box(q,0,1.364,.568,.648,.009,.009),e.soft(V,0,1.987,1.268,1.84,.125,.636);for(let n of[-1,1])e.box(W,.856*n,2.018,.231,.238,.169,1.544),e.box(H,.756*n,1.968,.23,.085,.066,1.533),e.box(U,.711*n,1.97,.23,.012,.041,1.544),e.box(G,n*.77,1.928,.39,.078,.038,2.072),t.box(K,n*.77,1.907,.39,.015,.01,2.066),e.soft(U,n*.624,1.917,.245,.044,.043,.43);for(let n of[-.55,.968])e.box(V,0,1.932,n,1.505,.076,.092),t.box(n>0?J:q,0,1.891,n,1.44,.007,.014);for(let n of[-1,1]){for(let t of[.058,.432])e.tube(G,n*.624,1.953,t,.03,.103),e.tube(V,n*.624,1.9,t,.016,.011);e.tube(G,n*.45,1.924,1.167,.109,.035),e.tube(V,n*.45,1.9,1.167,.093,.025),t.tube(K,n*.45,1.882,1.167,.063,.014)}}function Ve(e,t){let n=new o(.393,.048,8,48),r=new h(1,1,1,48);for(let i of[-1,1])for(let a of[-1,1]){let o=i*1.128,s=a*1.546;e.shape(r,V,o,.503,s,.461,.363,.461),e.shape(r,W,o,.61,s,.474,.198,.474),e.shape(r,U,o,.693,s,.447,.076,.447);for(let t of[.54,.681])e.shape(r,V,o,t,s,.477,.012,.477);for(let t=0;t<32;t++){let n=Math.PI*t/16,r=Math.cos(n),i=Math.sin(n);e.box(V,o+.466*r,.584+t%2*.045,s+.466*i,.057,.045,.057),t%2==0&&e.tube(G,o+.407*r,.751,s+.407*i,.013,.013)}e.tube(H,o,.721,s,.382,.024),e.shape(n,G,o,.704,s,1,1,1,0,Y),e.tube(G,o,.743,s,.118,.049);for(let t=-4;t<=4;t++)e.box(V,o,.768,s+.074*t,.712-t*t*.018,.015,.029);t.tube(J,o,.346,s,.454,.052),e.tube(H,o,.315,s,.434,.028),t.tube(3593727,o,.301,s,.387,.035),t.shape(n,q,o,.467,s,1.095,1.095,.255,0,Y),t.shape(r,J,o,.374,s,.464,.028,.464),e.soft(V,o+i*.448,.436,s,.085,.132,.336);for(let e of[-.101,-.05,0,.05,.101])t.box(a<0?K:0xff6330,o+i*.493,.442,s+e,.011,.061,.02);t.box(a<0?K:0xff3627,o,.608,s+a*.457,.327,.056,.059)}}function He(e,t){e.onBeforeCompile=e=>{e.uniforms.sweep=t;let n=`varying vec3 panel;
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
    `)}}function Ue(e){let t=new s;t.name=`Elliott Air · `+e.code;let n=new s;n.position.y=-L,t.add(n);let r=new T,i=new T,o=Fe(e),c=new a(0);r.shape(Le([[-2.42,.72,.518,.779],[-2.13,.986,.328,.884],[-1.34,1.047,.29,.943],[-.86,1.084,.28,.502],[.81,1.084,.28,.502],[1.31,1.076,.283,.938],[2.19,.976,.371,.98],[2.39,.859,.58,.89]]),V,0,0,0),r.shape(Le([[-2.423,.737,.699,.801],[-2.111,.983,.766,.919],[-1.611,1.031,.839,.985],[-1.38,1.033,.89,.986]]),W,0,0,0),r.shape(Le([[-.76,.873,1.942,2.008],[-.47,.967,1.934,2.106]]),W,0,0,0),r.shape(Le([[.918,.979,1.93,2.105],[1.124,.981,1.929,2.112],[1.682,.911,1.879,2.02],[2.222,.858,.923,1.05]]),W,0,0,0),o.pane(n,1.55,1.51,0,2.028,.223,0,Y),r.soft(V,0,2.104,1.27,.143,.172,.57),r.soft(V,0,2.283,1.265,.282,.293,1.005),i.box(q,0,2.231,1.265,.296,.037,1.013),Re(n),Ve(r,i),Be(r,i),ze(r,i),r.soft(W,0,1.019,1.92,1.921,.439,.698),i.box(0xff2542,0,.817,2.388,1.664,.074,.037),r.box(We,0,.617,-2.409,1.51,.134,.061),i.box(K,0,.754,-2.43,1.398,.037,.021);for(let e of[-1,1])r.box(V,e*.951,1.47,-1.143,.099,1.384,.104,0,.703),r.box(U,e*.905,1.47,-1.138,.017,1.378,.092,0,.703),i.box(q,e*.891,1.47,-1.101,.009,1.36,.032,0,.703),r.box(V,e*.961,1.462,1.653,.123,1.35,.172,0,-.51),r.box(W,e*1.002,1.46,1.735,.108,1.315,.153,0,-.51),r.box(V,e*.972,1.461,.948,.094,1.033,.103),r.soft(W,e*.991,.886,1.331,.128,.334,.713),r.soft(G,e*.978,.36,0,.279,.144,2.243),i.box(J,e*1.122,.366,0,.018,.029,2.135),i.box(q,e*1.011,1.896,.442,.016,.023,2.117),o.pane(n,.591,1.027,e*.971,1.461,1.198,e*Y);o.pane(n,1.891,1.363,0,1.465,-1.147,0,.703);let l=new ee;l.setAttribute(`position`,new v([-.955,.931,-1.58,-.955,.931,-.705,-.955,1.995,-.705],3)),l.setAttribute(`uv`,new v([0,0,1,0,1,1],2));let u=new s;n.add(u);for(let e of[-1,1]){let t=e<0?u:new s;e>0&&n.add(t),t.position.set(e*.964,1.938,0);let r=new T,i=new T;r.soft(W,0,-1.21,.084,.179,.566,1.677),r.soft(V,-e*.084,-1.203,.084,.098,.496,1.62),r.box(V,0,-.911,.084,.157,.076,1.686),r.box(V,0,-.453,-.708,.071,.947,.082),r.box(V,0,-.453,.882,.071,.947,.076),r.box(U,0,-.049,.084,.125,.113,1.642);for(let t=0;t<17;t++)r.box(V,.091*e,-1.227+t%2*.083,-.607+t*.085,.011,.085,.085);i.box(q,.097*e,-1.369,.086,.013,.038,1.54),i.box(q,-e*.137,-1.072,.111,.008,.011,1.214),r.soft(G,.096*e,-1.029,.598,.065,.046,.261),He(r.mesh(t).material,c),i.mesh(t,!0),o.pane(t,1.593,.89,0,-.489,.087,e*Y);let a=new y(l,o.material);a.scale.x=-e,n.add(a)}He(r.mesh(n).material,c),i.mesh(n,!0);let d=Ne(n,e);return{root:t,update(e,n,r,i,a){c.value=n,u.rotation.z=-1.97*e,d(n,r,i),o.update(a,i,t.position,n)}}}var V,H,U,W,We,G,Ge,K,q,J,Y,Ke=e((()=>{b(),w(),Pe(),Ie(),B(),V=1056041,H=528407,U=0xcc8243,W=0xffa41d,We=0xe65819,G=6453385,Ge=2441297,K=0xffdfaa,q=0xffae3e,J=8912127,Y=Math.PI/2})),qe,Je=e((()=>{qe=`uniform sampler2D grain;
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
    vec3 pool=vec3(.96,.054,.26)*lamp(pier-vec2(0.,61.),dir,14.);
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
`}));function Ye(e,t,n){let r=new F,i=new d(new g,P(e,t),1600);i.name=`Belltown and Denny Triangle`;let a=new m,o=new p,s=91,c=0,l=()=>((s=Math.imul(1664525,s)+0x3c6ef35f)>>>0)/4294967296;function u(e,t,n,s=!1){let u=16+l()*8,d=14+l()*9,f=l(),p=l();function m(n,r,s,l,u,d=0,m=0){i.setMatrixAt(c,a.makeScale(s,r,l).setPosition(e+d,n,t+m)),i.setColorAt(c++,o.setRGB(u,f,p))}let h=n*(p<.55?.64:.84);m(h/2,h,u,d,0),m(h,1,u+.55,d+.55,.51);let g=u*.69,_=(p<.5?-1:1)*u*.14;if(m((n+h)/2,n-h,g,d*.8,0,_),m(n+.25,.5,g+.27,d*.8+.27,1,_),m(n+1.36,2.23,g*.6,d*.64,.5,_),n>81&&(m(n+8,12,.38,.38,.5,_),m(n+14,.74,.68,.68,1,_),r.add(e+_,n+14,t,0xff5655,6.8)),s){for(let e of[-1,1])m(h*.5,h,1.26,1.18,.5,e*(u*.5-.3),-d*.5),m(h*.55,h*.87,.18,.12,1,e*(u*.5-.3),-d*.5-.61),m(n+1.1,2.1,1.9,d*.53,.5,_+e*g*.42);for(let e=12;e<h-4;e+=18)m(e,1.32,u+1.36,d+1.37,.5),m(e-.69,.2,u+1.28,d+1.29,1)}}for(let e=-20;e<=10;e++)for(let t=-11;t<=9;t++){let r=e*32,i=t*32;if(n){if(e<-11||Math.max(Math.abs(e),Math.abs(t))<7||i<-195&&r<4&&r>-201)continue}else if(r<-409&&i<-144||r<0&&Math.abs(i-65)<31||Math.hypot(r-26,i)<323)continue;if(l()<.29)continue;let a=n?i<-196&&Math.abs(r)<120:i<-100&&r>-420&&r<-112;u(r,i,a?17+l()**1.4*66:25+l()**1.6*126,a)}i.count=c,i.computeBoundingSphere(),e.add(i),r.attach(e)}function Xe(e,t,i){let o=new a(0),c=t.destination===`westlake`,l=new f(t.origin.x-155,t.origin.z-167),d=new y(new n(2400,2400).rotateX(-Math.PI/2),new r({uniforms:{seconds:o,grain:{value:i},pier:{value:l}},vertexShader:`
      varying vec3 p;
      void main(){
        p=position;
        p.xz+=vec2(-240.,-130.);
        p.y=-.56;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:qe}));d.name=`Avenues and Elliott Bay`,e.add(d),Ye(e,o,c);let p=new s;p.position.set(l.x,3.67,l.y),e.add(p),_e(p,!0);let m=ye(p,new u(0,27,-64),1.12),h=new s,g;if(!c){h.rotation.y=Math.PI/2,h.position.set(225,17.44,l.y-942),e.add(h),g=ge(h,new u);let t=new s;t.position.set(l.x+620,3.67,l.y),e.add(t),_e(t,!1)}let _=new s;e.add(_);let v=c?void 0:de(_,new u),b=c?void 0:fe(_);return e=>{o.value=e,m(e),g?.(e),v?.(e),b?.(e)}}var Ze=e((()=>{b(),ce(),he(),ue(),me(),ve(),se(),Je()})),Qe,$e=e((()=>{Qe=`uniform sampler2D grain;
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
`}));function et(e,t,n,i){let{x:o,z:s}=t.origin,c=[[o+7,36,s-39,32,9,19,5817051],[o+39,53,s-37,26,11,21,0xf5738a],[o+66,31,s+2,37,12,28,0xffa46d]];t.destination===`center`?c.push([-389,78,-252,79,19,38,6993123],[-307,48,-305,133,24,64,7260125],[-208,98,-282,72,27,53,9353431],[-121,73,-120,86,26,50,0xb27db2],[-75,50,-27,58,16,31,6469330],[44,58,-88,53,18,42,6470359],[112,72,50,79,34,49,0xd87999],[5,104,100,98,32,36,8373722]):t.destination===`westlake`?c.push([-33,69,-210,55,21,60,0xf48362],[-4,77,-148,57,16,46,5359310],[-47,78,-74,34,21,42,6536676],[27,57,-43,33,21,44,0xf38b8d],[-11,23,-11,23,8,17,6204099],[51,30,6,32,12,29,0xffad62]):c.push([109,41,131,46,14,29,6933723],[66,30,96,41,12,34,0xff9262],[123,28,13,39,9,38,7914210],[-14,22,-66,57,15,37,8493501]);let l=new a(0),u=new d(new g(2,2,2),new r({uniforms:{seconds:l,grain:{value:n}},defines:{STEPS:i?4:7},side:1,depthWrite:!1,transparent:!0,vertexShader:`
        varying vec3 point;
        flat varying vec3 center,extent,tint;
        void main(){
          center=instanceMatrix[3].xyz;
          extent=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
          tint=instanceColor;
          point=position*extent+center;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,fragmentShader:Qe}),c.length),f=new m,h=new p;return c.forEach(([e,t,n,r,i,a,o],s)=>{u.setMatrixAt(s,f.makeScale(r,i,a).setPosition(e,t,n)),u.setColorAt(s,h.setHex(o))}),u.name=`Illuminated fog banks`,u.renderOrder=2,e.add(u),e=>{l.value=e}}var tt=e((()=>{b(),$e()}));function nt(){return new r({vertexShader:`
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
    }`})}function rt(e,t,n=st){let r=[],a=new Map,o=nt();e.traverse(e=>{e instanceof y&&e.name.endsWith(`_coping`)&&(a.set(e,e.material),e.material=o)});let s=new Set([`Seattle skyline`,`Storm ceiling`,`traffic`,`rain`,`steam`,`Rain caught under the work lamps`]);for(let t of e.children)t.visible&&(s.has(t.name)||t instanceof i)&&(r.push(t),t.visible=!1);return e.position.copy(n),t.add(e),()=>{e.removeFromParent(),e.position.set(0,0,0),e.visible=!0;for(let e of r)e.visible=!0;for(let[e,t]of a)e.material=t;o.dispose()}}function it(e,t){let n=new s;n.position.copy(t),e.add(n);let r=new T,i=new T,a=new F,o=1518132,c=3426138,l=0xea8352;r.box(o,21,-6.07,-21,153,12.1,155);for(let e=0;e<5;e++)r.box(c,22,-7.1-e*1.22,-101-e*3.25,143,10,3.28),i.box(e%2?l:7137260,22,-2.07-e*1.22,-102.4-e*3.25,143,.063,.11);for(let e=-48;e<=93;e+=4){for(let t of[-1,1]){let n=-27+t*70;r.box(o,e,-.023,n,3.96,.14,21),i.box(0xa37642,e,.059,n,.092,.015,18)}r.box(c,e,-2.77,-98.7,2.77,1.14,.79),i.box(l,e,-2.76,-99.19,1.75,.53,.37)}for(let e of[-37,33,-79]){for(let t of[-1,1]){r.box(c,20,.128,e+t*5,140,.257,.33),i.box(t<0?0xf57c4d:5160919,20,.267,e+t*5,140,.035,.075);for(let n=-45;n<=89;n+=8)r.tube(c,n,1.8,e+t*5,.079,3.6),i.box(0xffc584,n,3.67,e+t*5,.44,.126,.42),a.add(n,3.63,e+t*5,0xffad62,3.67)}for(let t=-42;t<90;t+=5)i.box(0xbaa775,t,.01,e,2.24,.01,.12)}for(let[e,t,n,a,s]of[[-23,8.16,3,29,9],[32,12.16,8,27,9],[7,6.56,-20,23,9],[31,6.56,-26,21,9],[53,6.56,-31,17,7]]){r.box(o,e,t,n,a,.47,s);for(let s=2;s<a-2;s+=3.2){let l=e-a/2+s;r.box(c,l,t+.48,n+1,2.25,.54,3.16);for(let e=-2;e<=2;e++)i.box(0xffb268,l,t+.769,n+1+e*.541,1.93,.035,.42);r.box(o,l,t+.72,n-2.41,2.46,1.21,1.88);for(let e=-3;e<=3;e++)r.box(c,l+e*.275,t+1.36,n-2.41,.158,.137,1.74)}}r.mesh(n),i.mesh(n,!0),a.attach(n)}function at(e){let t=new s;t.name=`Waterfront air traffic`,e.add(t);let n=[{x:157,y:41,z:197,rx:32,rz:13,rate:.32,bank:.13},{x:139,y:81,z:105,rx:33,rz:4.8,rate:-.31,bank:.083},{x:95,y:52,z:28,rx:72,rz:14,rate:.21,bank:.088},{x:35,y:33,z:-29,rx:69,rz:17,rate:-.17,bank:.095}].flatMap((e,t)=>[.54,2.58,4.7].map(n=>({...e,phase:n+t*1.12})));return Te(t,{taxis:n,ferry:{x:0,y:20,z:-91,rx:148,rz:34,rate:.078,phase:-2.53,bank:.048},couriers:[.25,3.55].map(e=>({x:33,y:16,z:7,rx:21,rz:13,rate:-.51,phase:e,bank:.15}))})}function ot(e,t,n=!1){let r=t?.origin??st,i=Ce(e,r);it(e,r);let a=A(),o=t?et(e,t,a,n):void 0,c;if(t&&t.destination!==`pier`)c=Xe(e,t,a);else{let t=new s;t.position.z=44,e.add(t),_e(t,!1),c=at(e)}return(e,t)=>{i(e,t.position),o?.(e),c(e)}}var st,ct=e((()=>{b(),M(),Ze(),tt(),B(),Se(),w(),se(),we(),he(),st=new u(I.x,I.y,I.z)}));function lt(e){let t=16e3,n=16*t,r=e.createBuffer(2,n,t),i=r.getChannelData(0),a=r.getChannelData(1),o=Float32Array.from({length:4096},(e,t)=>Math.sin(t*Math.PI/2048));function s(e,r,s,c,l){let u=Math.round(e*t),d=Math.round(s*t),f=1802240*2**((r-69)/12)/t,p=l===`pad`?6500:123,m=l===`pad`?15200:2600,h=l===`bell`?.999865:l===`bass`?.99996:1,g=l===`bell`?620:140;for(let e=0;e<d;e++){let t=(u+e)%n,r=e*f,s=Math.min(1,e/p,(d-e)/m)*c,_=r+g*o[r*2&4095];i[t]+=o[_&4095]*s,a[t]+=o[_*(l===`pad`?1.0022:1)&4095]*s,c*=h,g*=.9997}}let c=2099;function l(e,r){let s=Math.round(e*t),l=r===0||r===5||r===9,u=r===3||r===10,d=u?.104:r%2==0?.055:.023,f=0,p=37,m=l?.16:0,h=0;for(let e=0;e<5500;e++){c=Math.imul(c,1664525)+0x3c6ef35f>>>0;let t=c/0x80000000-1;f+=.55*(t-f),h+=p,p+=.012*(13.2-p);let r=m*o[h&4095]+d*(t-f+(u?.48*o[e*55&4095]:0)),l=(s+e)%n;i[l]+=r,a[l]+=r,m*=.99895,d*=u?.9984:.995}}[{bass:33,pad:[52,55,60,71],hook:[76,79,83,74,72]},{bass:29,pad:[52,57,60,67],hook:[72,76,79,81,76]},{bass:36,pad:[50,55,59,64],hook:[79,76,71,74,67]},{bass:31,pad:[50,57,59,64],hook:[71,74,81,79,76]}].forEach(({bass:e,pad:t,hook:n},r)=>{let i=4*r;t.forEach(e=>s(i,e,4.8,.028,`pad`));for(let e=0;e<12;e++)l(i+e/3,e);s(i,e,1.59,.087,`bass`),s(i+5/3,e+7,.54,.068,`bass`),s(i+2.33,e,1.08,.076,`bass`),s(i+3.66,e+12,.32,.051,`bass`),n.forEach((e,t)=>s(i+[0,2,4,7,9][t]/3,e,1.85,[.062,.039,.06,.055,.052][t],`bell`))});let u=i.slice();for(let e=0;e<n;e++)i[e]+=u[(e+n-12667)%n]*.12,a[e]+=u[(e+n-8e3)%n]*.22;return r}e((()=>{}));var ut,dt=e((()=>{ut=`/world/assets/air-tower-NFUZ_dER.mp3`}));function ft({destination:e,code:t,seconds:n}){let r={pier:{slot:0,headline:`Ferries held for fog. Your fare clock will keep running.`,outbound:`Follow the shoreline.`,pad:`Pier pad`},westlake:{slot:1,headline:`Westlake monorail boards by credit score after midnight.`,outbound:`Direct Westlake.`,pad:`Westlake`},center:{slot:2,headline:`Solar Braid now remembers every hand that lights it.`,outbound:`Follow the bay.`,pad:`Center pad`}}[e];return{city:[{at:8,text:r.headline},{at:28,text:`Keep the air over Elliott Bay clear for a midnight departure.`}],tower:[{at:7,offset:r.slot*4,text:`Elliott ${t}, radar contact. ${r.outbound}`},{at:24,offset:12,text:`Cascade 9, hold east of the bay. Launch traffic.`},{at:n-8,offset:16+r.slot*4,text:`Elliott ${t}, ${r.pad}, cleared to land.`}]}}function pt(e,t,n,r){if(t===`off`||n<0)return{line:``};if(t===`mix`)return{line:`Rain Delay · `+ht.filter((e,t)=>gt(r)&1<<t).join(` + `)};let i=t===`city`?`Night Float`:`Seattle Tower`;for(let{at:r,text:a}of e[t]){if(n<r)return{line:i,change:r};if(n<r+4)return{line:a,change:r+4}}return{line:i}}function mt(e,t,n){let r=new Map,i=new Set,a,o,s,c=``,l=0,u=!1;function d(t,n,r,a,o,s){let c=e.createBufferSource();c.buffer=t,c.connect(n),i.add(c),c.onended=()=>{i.delete(c)&&s?.()},c.start(r,a,o)}function f(e,t,n){let i=r.get(e),a=i.duration,o=(n-l)%a,s=n+a-o;function c(){d(i,t,s,0,a,c),s+=a}d(i,t,n,o,a-o,c),c()}function p(t,r){let i=e.currentTime;for(let{at:e,offset:a}of n.tower)l+e>=i&&d(t,r,l+e,a,3.8)}async function m(t){let n=new AbortController;o=n;try{let r=await fetch(ut,{signal:n.signal});if(!r.ok||n.signal.aborted)return;let i=await e.decodeAudioData(await r.arrayBuffer());if(n.signal.aborted||e.state===`closed`)return;a=i,p(i,t)}catch{}}function h(){o?.abort(),o=void 0;let t=e.currentTime;s?.gain.setTargetAtTime(0,t,.002);for(let e of i)e.stop(t+.014);i.clear(),s=void 0,c=``}function g(i,o,d){if(u)return;if(o<0||i===`off`){s&&h();return}let g=i===`mix`?i+gt(d):i;if(c===g&&Math.abs(e.currentTime-l-o)<.35)return;h(),c=g,l=e.currentTime-o,s=e.createGain(),s.gain.value=0,s.connect(t);let _=1;if(i===`tower`)a?p(a,s):n.tower.some(e=>e.at>=o)&&m(s);else if(i===`city`)_=.73,r.has(0)||r.set(0,lt(e)),f(0,s,e.currentTime);else{_=.58;let t=[1,2,4].filter(e=>gt(d)&e);for(let n of t)r.has(n)||r.set(n,le(e,n));let n=e.currentTime;for(let e of t)f(e,s,n)}s.gain.setTargetAtTime(_,e.currentTime,.012)}function _(){u=!0,h(),r.clear(),a=void 0}return{update:g,dispose:_}}var ht,gt,_t=e((()=>{pe(),dt(),ht=[`Drums`,`Bass`,`Guitar`],gt=e=>e&7||7}));function vt(e,t,n){let r=e.createGain();r.gain.value=0,r.connect(e.destination);let i=mt(e,r,n),a=e.currentTime;r.gain.setTargetAtTime(.75,a,.11);let o=e.createBufferSource();o.buffer=Ee(e),o.loop=!0,o.start();function s(t,n){let i=e.createBiquadFilter();i.type=t,i.frequency.value=n,i.Q.value=.61;let a=e.createGain();return a.gain.value=0,o.connect(i).connect(a).connect(r),{hz:i.frequency,gain:a.gain}}let c=s(`lowpass`,3700),l=s(`bandpass`,610),u=s(`bandpass`,121),d=[1,1.013,2.006,3.008,5.008].map((t,n)=>{let i=e.createOscillator(),a=e.createGain(),o=e.createStereoPanner();return a.gain.value=0,o.pan.value=n%2?.48:-.48,i.connect(a).connect(o).connect(r),i.start(),{voice:i,gain:a.gain,ratio:t}}),f=new Set;function p(t,n){let i=e.currentTime+n,a=e.createOscillator(),o=e.createGain();a.frequency.value=t,o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.037,i+.025),o.gain.exponentialRampToValueAtTime(1e-5,i+1.53),a.connect(o).connect(r),f.add(a),a.onended=()=>f.delete(a),a.start(i),a.stop(i+1.58)}let m;function h(n,r,a,o,s,f){i.update(o,s,f);let h=e.currentTime,g=Math.min(1,r/14),_=(e,t)=>e.setTargetAtTime(t,h,.107);_(c.gain,.138+.128*a),_(c.hz,1550+4100*a),_(l.hz,512+750*g),_(l.gain,.05+.245*g*g),_(u.gain,.17+.4*g);let v=(57+47*g)*(1+.004*Math.sin(3*n));for(let[e,t]of d.entries())_(t.voice.frequency,v*t.ratio),_(t.gain,(.022+g*.027)*(e===1?.46:1)/t.ratio);m!==void 0&&m<0&&n>=0&&n<1&&(p(440,.24),p(659.25,.47),p(830.61,.69)),m!==void 0&&m<t-1&&n>=t-1&&(p(659.25,0),p(440,.24)),m=n}return{update:h,reset(){m=void 0},dispose(){i.dispose(),r.disconnect(),o.stop();for(let e of d)e.voice.stop();for(let e of f)e.stop()}}}var yt,bt=e((()=>{De(),_t(),yt=(e,t)=>ie(n=>vt(n,e,t))}));function xt(e,t,n){let{scene:r,rooftops:a,lane:o}=e,c=o.visible;o.visible=!1,D(o);let l=new s,u=new s,d=new Set([`Storm ceiling`,`Downtown waterfront`,`rain`]);for(let e of[...t.children])e===r||e===n||e instanceof i||d.has(e.name)||l.add(e);return l.visible=!1,t.add(l),{update(e){if(e>=7&&r.visible){u.position.copy(r.position);for(let e of a)e.visible&&e.parent===r&&u.add(e);t.add(u),r.visible=!1,D(r)}e>=9&&(l.visible=!0)},restore(){u.children.length&&r.add(...u.children),u.removeFromParent(),r.visible=!0,o.visible=c,l.children.length&&t.add(...l.children),l.removeFromParent()}}}var St=e((()=>{b(),re()}));function Ct(e){let t=e===`pier`,n=e===`westlake`,r=t?new u(I.x,I.y,I.z):n?new u(-118,I.y,-266):new u(-518,I.y,-211),i=O(e),a=t?{x:R,z:30,yaw:0}:n?{x:-9.4,z:13.7,yaw:-.91}:{x:74.5,z:-22.3,yaw:i.yaw},o=a.yaw,s={x:a.x-R*Math.cos(o),z:a.z+R*Math.sin(o)},c=t?44:n?48:58,l=t?je:n?44:42,d=[0,1.15,3.5,6.5,10.5].map(e=>{let t=ke(e);return[e,t.x+r.x-I.x,t.y,t.z+r.z-I.z,t.yaw,t.pitch]}),f=n?[[14,-77,62,-281,-1.84,.04],[18,-62,88,-247,-2.48,-.12],[22,-40,113,-198,-2.86,-.27],[26,-17,105,-139,-2.93,-.34],[30,-13,88,-83,-3.07,-.45],[33,-12,72,-49,-2.95,-.56],[36,-10,52,-10,-2.45,-.74],[39,-12,33,11,-1.38,-.78],[42,-13,18,13,-1.12,-.36],[45,a.x,9,a.z,-1,.04]]:[[14,-470,57,-241,-1.28,-.01],[18,-450,77,-243,-1.32,-.08],[22,-407,103,-252,-1.16,-.23],[26,-349,129,-300,-.83,-.37],[30,-275,149,-336,-1.17,-.37],[34,-184,161,-304,-2.31,-.16],[38,-107,157,-212,-2.64,-.14],[42,-24,143,-124,-2.95,-.2],[46,47,108,-92,-3.65,-.15],[50,80,64,-52,-4.13,.14],[53,76,29,-28,o-2*Math.PI,.29],[55,a.x,11,a.z,o-2*Math.PI,.37]],p=[...d,...f,[c,a.x,L,a.z,o-(n?0:2*Math.PI),i.pitch-.18]];return{destination:e,origin:r,seconds:c,still:l,pad:a,stepOut:s,sample:t?ke:e=>Ae(p,e),zone(e){return e<6?`PIKE PLACE`:e<23?`DOWNTOWN`:n?`PINE STREET`:t||e<34?`ELLIOTT BAY`:`BELLTOWN`},code:t?`57`:n?`05`:`62`}}var wt=e((()=>{b(),B()}));function Tt(e,t,n){let r=document.createElement(`div`);r.id=`radio`,r.hidden=!0,r.innerHTML=`
    <button id="tune" aria-keyshortcuts="T">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">
        <path d="M3 10v4m4-9v14m5-11v8m5-13v18m4-12v6"/>
      </svg><span></span><kbd>T</kbd>
    </button>
    <small role="status"></small>
    <button id="listen" hidden>Listen</button>`,document.body.append(r);let i=r.querySelector(`#tune`),a=i.querySelector(`span`),o=r.querySelector(`small`),s=r.querySelector(`#listen`),c=document.querySelector(`#sound`),l=xe(),u,d,f,p=()=>u===void 0?-1:((d??performance.now())-u)/1e3;function m(){window.clearTimeout(f);let t=p(),{line:n,change:r}=pt(e,X,t,l);o.hidden=!n,o.textContent=n,a.textContent=Et[X],i.setAttribute(`aria-label`,Et[X]+` · Switch to `+Et[Dt[X]]),s.hidden=X===`off`||c.hidden||c.getAttribute(`aria-pressed`)===`true`,r!==void 0&&!document.hidden&&(f=window.setTimeout(m,Math.ceil((r-t)*1e3)))}let h=new MutationObserver(m);h.observe(c,{attributes:!0,attributeFilter:[`aria-pressed`,`hidden`]});function g(){r.hidden||document.body.classList.contains(`clean`)||(X=Dt[X],m(),n())}return window.addEventListener(`keydown`,e=>{e.code!==`KeyT`||e.repeat||e.ctrlKey||e.metaKey||e.altKey||g()},{signal:t}),document.addEventListener(`visibilitychange`,()=>{document.hidden?d=performance.now():d!==void 0&&(u!==void 0&&(u+=performance.now()-d),d=void 0),m()},{signal:t}),i.addEventListener(`click`,g,{signal:t}),s.addEventListener(`click`,()=>{s.hidden||c.click()},{signal:t}),t.addEventListener(`abort`,()=>{h.disconnect(),window.clearTimeout(f),r.remove()},{once:!0}),{get channel(){return X},mask:l,time(e){return u===void 0&&e>=0&&(u=performance.now(),r.hidden=!1,m()),p()}}}var Et,Dt,X,Ot=e((()=>{_t(),be(),Et={city:`City FM`,tower:`Tower`,mix:`Rain Delay`,off:`Radio off`},Dt={city:`tower`,tower:`mix`,mix:`off`,off:`city`},X=`city`}));async function kt(e,t,n,r,a,o,s){let c=Ct(s),u=new l;u.fog=t.fog,r.traverseVisible(e=>{e instanceof i&&e.parent!==r&&u.add(e.clone())});let d=new C(1,1,{depthBuffer:!1});function f(r,i=t){let a=e.getRenderTarget();try{return e.setRenderTarget(d),e.compileAsync(i,n,r)}finally{e.setRenderTarget(a)}}try{let e=new l;e.fog=t.fog,t.add(e);let n=Ue(c),r=Nt();e.add(n.root,r),await f(t),a.throwIfAborted();let s=ot(e,c,o);if(o){for(let e of t.children)e instanceof i&&u.add(e.clone());await f(u,e)}else await f(u);return{owned:e,cab:n,wash:r,animate:s,touch:o,route:c}}finally{d.dispose()}}function At(e){let t=Math.max(0,e-2.63);return t*t*3.4/(1+.22*t)}function jt(e,t,n,r,{pad:i,seconds:a,destination:o}){let s=new l;s.add(e.root,t),n.add(s);let c=$;return{advance(n){c+=n;let s=o===`pier`?Math.max(0,c-4.17):0,l=L+At(c);return e.root.position.set(i.x+s*s*2.3,l,i.z-s*s*1.25),e.root.rotation.set(.095*Z(s,0,1),i.yaw-1.1*Z(s,0,2),-.07*Z(s,0,1),`YXZ`),e.update(0,a,l,0,r+c-$),t.material.uniforms.thrust.value=1-Z(l-L,0,4),c>16},dispose(){s.removeFromParent(),ne(s)}}}function Mt(e,t){let n=e.position.clone().add(t.origin),r=e.rotation.y,i=e.rotation.x,a=Math.atan2(Math.sin(k.yaw-r),Math.cos(k.yaw-r)),o=new u(-2.1,0,0).applyAxisAngle(new u(0,1,0),k.yaw),s=t.sample(0);return e=>{let t=1+e/Ft,c=Z(t,0,.78),l=Z(t,.47,1),u=s.x+o.x,d=s.z+o.z;return{x:x.lerp(x.lerp(n.x,u,c),s.x,l),y:x.lerp(n.y,s.y,l)-.144*Math.sin(Math.PI*l),z:x.lerp(x.lerp(n.z,d,c),s.z,l),yaw:r+a*Z(t,.39,1),pitch:x.lerp(i,s.pitch,l)-.145*Math.sin(Math.PI*t)}}}function Nt(){let e=new y(new n(6,7).rotateX(-Math.PI/2),new r({transparent:!0,depthWrite:!1,uniforms:{thrust:new a(0)},vertexShader:`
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
    }`}));return e.position.set(k.x,.031,k.z),e.rotation.y=k.yaw,e}function Pt(e,n,r,i,a,o,s){let{owned:c,cab:l,wash:u,animate:d,route:f}=e,{origin:p,pad:m,seconds:h,destination:g,sample:_,stepOut:v}=f,y=oe[g],b=ft(f),S=yt(h,b),C=Tt(b,a,s),ee=document.querySelector(`h1`),w=document.querySelector(`.place p`),T=document.querySelector(`#travel span`),E=document.createElement(`button`);E.id=`stay`,E.hidden=!0,E.textContent=`Stay here`,ae(E,o,a),T.parentElement.after(E);let re=r.scene.fog,D=new t(1328214,.019),O=!0,ie=!1,A=0,j=0,M=0,N,se,P=new te,F,ce;a.addEventListener(`abort`,()=>{ce?.restore(),F?.(),n.beacon.visible=!0,c.removeFromParent(),r.scene.fog=re,ie||c.add(l.root,u),ne(c),E.remove(),document.body.classList.remove(`in-taxi`)},{once:!0}),n.scene.add(l.root,u),n.beacon.visible=!1,document.body.classList.add(`in-taxi`);function le(t){return A<Q?!1:(O=!1,E.hidden=!0,se=Mt(t,f),u.position.x+=p.x,u.position.z+=p.z,u.position.y+=p.y,c.add(l.root,u),F=rt(n.scene,r.scene,p),e.touch&&(ce=xt(n,r.scene,c)),r.scene.fog=D,j=i.matches?f.still:-2.65,!0)}function ue(e,t){if(i.matches&&(t=0),M+=t,O){n.update(e,t),A=i.matches?Q:Math.min(Q,A+t);let r=9*(1-Z(A,0,2.85)),a=Z(A,2.78,Q),o=i.matches?0:.026*Math.sin(M*2.3);return l.root.position.set(k.x,L+r+o,k.z),l.root.rotation.set(.035*r,k.yaw,0,`YXZ`),l.update(a,0,L+p.y,0,M),u.material.uniforms.thrust.value=1-Z(r,0,4),S.update(-1,Math.min(5,r),1,C.channel,-1,C.mask),E.hidden=A<Q,T.textContent=E.hidden?`Cancel pickup`:`Board for `+y,w.textContent=E.hidden?`AIR TAXI   /   INBOUND`:`AIR TAXI   /   READY TO BOARD`,!1}i.matches&&j<0&&(j=f.still,N=void 0),N&&(j+=t);let a=_(j),o=_(j+.05),s=i.matches?0:Math.hypot(o.x-a.x,o.y-a.y,o.z-a.z)/.05,c=j-h,g=Z(c,.83,$),b=j<0?se(j):{...a,x:x.lerp(a.x,v.x,g),z:x.lerp(a.z,v.z,g),y:a.y+g*.08-.136*Math.sin(Math.PI*g),pitch:a.pitch+g*.18};N?(e.rotation.y+=b.yaw-N.yaw,e.rotation.x=x.clamp(e.rotation.x+b.pitch-N.pitch,-1.15,Math.PI/2)):e.rotation.set(b.pitch,b.yaw,0,`YXZ`),N=b,e.position.set(b.x,b.y,b.z),e.updateMatrixWorld();let te=Z(j,1.15,4)*(1-Z(j,h-4,h)),ne=(o.yaw-a.yaw)*3.4,ae=i.matches?0:.009*Math.sin(1.47*j);l.root.position.set(a.x,a.y+At(c),a.z),l.root.rotation.set((a.pitch*.79+ae)*te,a.yaw,(ne+ae)*te,`YXZ`);let oe=1-Z(j,.12,1.08)+Z(c,0,.85)-Z(c,2.08,2.96);l.update(oe,Math.max(0,j),a.y,s,M),u.visible=j<3.5||j>h-3,j>h-3&&(u.position.set(m.x,.031,m.z),u.rotation.y=m.yaw),u.material.uniforms.thrust.value=1-Z(l.root.position.y-(j<3.5?p.y:0)-L,0,4);let F=Z(j,1,21);D.density=.019-.0156*F,D.color.setHex(1328214).lerp(re.color,F),P.copy(e),P.position.sub(n.scene.position),P.updateMatrixWorld(),n.overMarket(j+Ft,P,e),ce?.update(j),r.overCity(e,t),d(j,e),S.update(j,s,oe,C.channel,C.time(j),C.mask);let le=j>=h,ue=le?y.toUpperCase():j<h-6?f.zone(j):`APPROACHING `+y.toUpperCase(),de=le?`Step out`:i.matches?`Land at `+y:`Finish ride`;T.textContent!==de&&(T.textContent=de),ee.textContent!==`Flying taxi`&&(ee.textContent=`Flying taxi`);let fe=`AIR `+f.code+`   /   `+ue;return w.textContent!==fe&&(w.textContent=fe),g===1&&(r.sendOff(jt(l,u,r.scene,M,f)),ie=!0),ie}return{update:ue,board:le,destination:g,stepOut(){return j<h||i.matches?!1:(j=h+$,!0)},sound:S,get scene(){return O?n.scene:r.scene},get pickup(){return O},reflect(e,t,i){if(O)return n.reflect(e,t,i);if(j<5)return n.reflectStreet(e,t,j+Ft,r.scene);if(!(j<(g===`pier`?14:h-10))){l.root.visible=!1;try{r.reflect(e,t,i)}finally{l.root.visible=!0}}}}}var Z,Q,Ft,$;e((()=>{b(),Ke(),ct(),N(),bt(),St(),re(),B(),j(),wt(),_t(),Ot(),E(),Z=x.smoothstep,Q=3.7,Ft=2.65,$=3.06}))();export{Pt as flight,kt as prepareFlight};