import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Et as t,F as n,Lt as r,M as i,Qt as a,Xt as o,_ as s,b as c,f as l,lt as u,nn as d,ot as f,r as p,u as m,ut as h,zt as g}from"./three-C7MuTKpE.js";import{d as _,f as v}from"./entrance-O9NkWdBu.js";import{a as y,i as b,r as x}from"./air-routes-Drj1Qqk_.js";import{a as S,i as C}from"./noise-CiWhWWSK.js";import{d as w,l as T}from"./tideline-D6Nd2GYD.js";function E(e,{seconds:n,destination:i,zone:a}){let o=S[i].toUpperCase(),s=document.createElement(`canvas`);s.width=1024,s.height=160;let c=s.getContext(`2d`),d=new l(s);d.colorSpace=r,d.anisotropy=4;let f=new u(new t(.938,.147),new h({map:d}));f.rotation.x=-.45,f.position.set(0,.922,-1.112),e.add(f);let p=``;return(e,t,r)=>{let i=Math.max(0,Math.round(t-y)),s=Math.round(r*3.6),l=Math.min(600,Math.floor(600*e/n)),u=[i,s,l].join(`-`);if(u===p)return;p=u,c.fillStyle=`#081520`,c.fillRect(0,0,1024,160);function f(e,t,n,r,i,a=`monospace`){c.fillStyle=i,c.font=`bold `+r+`px `+a,c.fillText(e,t,n,a===`Arial`?354:216)}let m=`#ffbc60`,h=`#87eee8`,g=`#f9ead6`;c.textAlign=`center`,f(`ALT  /  M`,96,42,24,h),f(String(i).padStart(2,`0`),96,125,i>99?69:82,g),f(`KM / H`,923,42,24,h),f(String(s).padStart(2,`0`),923,125,82,g),c.fillStyle=`#284553`,c.fillRect(185,22,3,116),c.fillRect(836,22,3,116),c.textAlign=`left`,f(o,214,89,Math.min(71,562/o.length),m,`Arial`),c.textAlign=`right`,f(e<1.1&&i===b.y?`STANDBY`:e>=n?`DOCKED`:e>n-6?`ARRIVING`:a(e),806,82,31,h),c.fillStyle=`#314756`,c.fillRect(212,117,600,6),c.fillStyle=m,c.fillRect(212,117,l,6),c.beginPath(),c.arc(212+l,120,10,0,Math.PI*2),c.fill(),d.needsUpdate=!0}}var D=e((()=>{p(),x(),C()}));function O({origin:e,destination:n}){let r=new d(e.x+68,e.y+37,e.z-52.5),i=n===`westlake`?new d(7,12,6):n===`center`?new d(0,158,0):new d(0,27,-25),o=new a(new d),c=new a(new s),l=n===`westlake`?0xff972d:n===`center`?5893887:w,p=n===`center`?190:n===`pier`?91:38,m=new a(0),h=new a(0),_=new g({uniforms:{seconds:m,pace:h,incoming:o,glint:c},side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});function v(e,n,r,i,a,o,s=0,c=0){let l=new u(new t(n,r),_);l.position.set(i,a,o),l.rotation.set(c,s,0,`YXZ`),l.renderOrder=25,e.add(l)}return{pane:v,material:_,update(e,t,n,a){let s=a<19;o.value.subVectors(s?r:i,n);let u=f.smoothstep(a,2,8)*(s?1-f.smoothstep(a,14,19):f.smoothstep(a,19,25)),d=o.value.length()/(s?58:p);c.value.setHex(s?0xff678b:l).multiplyScalar(u/(1+d**4)),o.value.normalize(),m.value=e,h.value=Math.min(1,t/14)}}}var k=e((()=>{p(),T()}));function A(e){let t=[],n=[];for(let[r,i,a,o]of e){let e=[[-i*.82,a],[i*.82,a],[i,a+(o-a)*.34],[i,o-(o-a)*.27],[i*.9,o],[-i*.9,o],[-i,o-(o-a)*.27],[-i,a+(o-a)*.34]].map(([e,t])=>new d(e,t,r));function s(e,n,r){for(let i of[e,n,r])t.push(i.x,i.y,i.z)}for(let t=0;t<e.length;t++){let r=(t+1)%e.length;n.length?(s(n[t],n[r],e[t]),s(n[r],e[r],e[t])):s(e[0],e[r],e[t])}n=e}for(let e=1;e<n.length-1;e++)t.push(...n[0].toArray(),...n[e].toArray(),...n[e+1].toArray());let r=new m;return r.setAttribute(`position`,new i(t,3)),r.computeVertexNormals(),r}function j(e){let n=document.createElement(`canvas`);n.width=512,n.height=128;let i=n.getContext(`2d`);i.fillStyle=`#ffbf40`,i.fillRect(0,0,512,128),i.fillStyle=`#1a1820`,i.font=`900 108px Arial`,i.textAlign=`center`,i.fillText(`TAXI`,256,105);for(let e=0;e<4;e++)for(let t of[0,432])i.fillRect(t+8+e%2*28,8+e*28,28,28);let a=new l(n);a.colorSpace=r;let o=new h({map:a});for(let n of[-1,1]){let r=new u(new t(.84,.21),o);r.position.set(n*.145,2.31,1.265),r.rotation.y=n*q,e.add(r)}}function M(e,t){e.soft(L,0,.784,-1.449,1.96,.415,.49),e.soft(H,0,.873,-1.343,1.89,.235,.29),e.soft(R,0,.923,-1.34,1.84,.21,.245),e.box(z,0,.92,-1.149,.985,.177,.047,0,-.45),e.box(R,0,.922,-1.125,.971,.166,.017,0,-.45),e.box(R,0,.777,-1.17,1.79,.071,.054),t.box(G,0,.795,-1.139,1.75,.005,.007);for(let n of[-1,1]){e.box(U,.695*n,.932,-1.159,.335,.146,.062,0,-.42);for(let t=0;t<14;t++)e.box(L,n*(.545+t*.012),.93,-1.124,.006,.113,.012,0,-.42);for(let r of[.061,.051,.044])(r===.051?t:e).tube(r===.051?G:r>.051?R:H,.79*n,.926,-1.124,r,.14-r*1.4,0,q-.42);t.box(W,.79*n,.935,-1.083,.004,.028,.006,.29,-.42);for(let e=0;e<7;e++)t.box(e<5?K:3697520,(.57+e*.027)*n,.831,-1.16,.019,.008,.009);for(let t of[.51,.864])e.tube(H,t*n,.9,-1.186,.01,.016,0,q-.42)}}function N(e,t){for(let n of[-1,1]){let r=n*.467;e.soft(L,r,.749,1.106,.82,.256,.782),e.soft(U,r,1.266,1.448,.847,1.02,.31),e.soft(L,r,1.728,1.472,.52,.398,.339);for(let t=0;t<6;t++)e.soft(L,r,1.008+t*.087,1.291,.607,.07,.093);e.box(z,r,1.565,1.276,.567,.012,.025),e.soft(L,n*.44,.807,.048,.124,.148,.685),t.box(G,n*.44,.884,.047,.023,.006,.385)}e.soft(L,0,.667,.049,.83,.263,.927),e.soft(L,0,1.021,.434,.86,.72,.257),e.soft(U,0,1.165,.353,.694,.446,.107),e.soft(L,0,1.34,.327,.53,.058,.101),e.soft(z,0,1.359,.293,.42,.006,.051),t.box(G,0,1.364,.568,.648,.009,.009),e.soft(L,0,1.987,1.268,1.84,.125,.636);for(let n of[-1,1])e.box(B,.856*n,2.018,.231,.238,.169,1.544),e.box(R,.756*n,1.968,.23,.085,.066,1.533),e.box(z,.711*n,1.97,.23,.012,.041,1.544),e.box(H,n*.77,1.928,.39,.078,.038,2.072),t.box(W,n*.77,1.907,.39,.015,.01,2.066),e.soft(z,n*.624,1.917,.245,.044,.043,.43);for(let n of[-.55,.968])e.box(L,0,1.932,n,1.505,.076,.092),t.box(n>0?K:G,0,1.891,n,1.44,.007,.014);for(let n of[-1,1]){for(let t of[.058,.432])e.tube(H,n*.624,1.953,t,.03,.103),e.tube(L,n*.624,1.9,t,.016,.011);e.tube(H,n*.45,1.924,1.167,.109,.035),e.tube(L,n*.45,1.9,1.167,.093,.025),t.tube(W,n*.45,1.882,1.167,.063,.014)}}function P(e,t){let n=new o(.393,.048,8,48),r=new c(1,1,1,48);for(let i of[-1,1])for(let a of[-1,1]){let o=i*1.128,s=a*1.546;e.shape(r,L,o,.503,s,.461,.363,.461),e.shape(r,B,o,.61,s,.474,.198,.474),e.shape(r,z,o,.693,s,.447,.076,.447);for(let t of[.54,.681])e.shape(r,L,o,t,s,.477,.012,.477);for(let t=0;t<32;t++){let n=Math.PI*t/16,r=Math.cos(n),i=Math.sin(n);e.box(L,o+.466*r,.584+t%2*.045,s+.466*i,.057,.045,.057),t%2==0&&e.tube(H,o+.407*r,.751,s+.407*i,.013,.013)}e.tube(R,o,.721,s,.382,.024),e.shape(n,H,o,.704,s,1,1,1,0,q),e.tube(H,o,.743,s,.118,.049);for(let t=-4;t<=4;t++)e.box(L,o,.768,s+.074*t,.712-t*t*.018,.015,.029);t.tube(K,o,.346,s,.454,.052),e.tube(R,o,.315,s,.434,.028),t.tube(3593727,o,.301,s,.387,.035),t.shape(n,G,o,.467,s,1.095,1.095,.255,0,q),t.shape(r,K,o,.374,s,.464,.028,.464),e.soft(L,o+i*.448,.436,s,.085,.132,.336);for(let e of[-.101,-.05,0,.05,.101])t.box(a<0?W:0xff6330,o+i*.493,.442,s+e,.011,.061,.02);t.box(a<0?W:0xff3627,o,.608,s+a*.457,.327,.056,.059)}}function F(e,t){e.onBeforeCompile=e=>{e.uniforms.sweep=t;let n=`varying vec3 panel;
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
    `)}}function I(e){let t=new n;t.name=`Elliott Air · `+e.code;let r=new n;r.position.y=-y,t.add(r);let o=new _,s=new _,c=O(e),l=new a(0);o.shape(A([[-2.42,.72,.518,.779],[-2.13,.986,.328,.884],[-1.34,1.047,.29,.943],[-.86,1.084,.28,.502],[.81,1.084,.28,.502],[1.31,1.076,.283,.938],[2.19,.976,.371,.98],[2.39,.859,.58,.89]]),L,0,0,0),o.shape(A([[-2.423,.737,.699,.801],[-2.111,.983,.766,.919],[-1.611,1.031,.839,.985],[-1.38,1.033,.89,.986]]),B,0,0,0),o.shape(A([[-.76,.873,1.942,2.008],[-.47,.967,1.934,2.106]]),B,0,0,0),o.shape(A([[.918,.979,1.93,2.105],[1.124,.981,1.929,2.112],[1.682,.911,1.879,2.02],[2.222,.858,.923,1.05]]),B,0,0,0),c.pane(r,1.55,1.51,0,2.028,.223,0,q),o.soft(L,0,2.104,1.27,.143,.172,.57),o.soft(L,0,2.283,1.265,.282,.293,1.005),s.box(G,0,2.231,1.265,.296,.037,1.013),j(r),P(o,s),N(o,s),M(o,s),o.soft(B,0,1.019,1.92,1.921,.439,.698),s.box(0xff2542,0,.817,2.388,1.664,.074,.037),o.box(V,0,.617,-2.409,1.51,.134,.061),s.box(W,0,.754,-2.43,1.398,.037,.021);for(let e of[-1,1])o.box(L,e*.951,1.47,-1.143,.099,1.384,.104,0,.703),o.box(z,e*.905,1.47,-1.138,.017,1.378,.092,0,.703),s.box(G,e*.891,1.47,-1.101,.009,1.36,.032,0,.703),o.box(L,e*.961,1.462,1.653,.123,1.35,.172,0,-.51),o.box(B,e*1.002,1.46,1.735,.108,1.315,.153,0,-.51),o.box(L,e*.972,1.461,.948,.094,1.033,.103),o.soft(B,e*.991,.886,1.331,.128,.334,.713),o.soft(H,e*.978,.36,0,.279,.144,2.243),s.box(K,e*1.122,.366,0,.018,.029,2.135),s.box(G,e*1.011,1.896,.442,.016,.023,2.117),c.pane(r,.591,1.027,e*.971,1.461,1.198,e*q);c.pane(r,1.891,1.363,0,1.465,-1.147,0,.703);let d=new m;d.setAttribute(`position`,new i([-.955,.931,-1.58,-.955,.931,-.705,-.955,1.995,-.705],3)),d.setAttribute(`uv`,new i([0,0,1,0,1,1],2));let f=new n;r.add(f);for(let e of[-1,1]){let t=e<0?f:new n;e>0&&r.add(t),t.position.set(e*.964,1.938,0);let i=new _,a=new _;i.soft(B,0,-1.21,.084,.179,.566,1.677),i.soft(L,-e*.084,-1.203,.084,.098,.496,1.62),i.box(L,0,-.911,.084,.157,.076,1.686),i.box(L,0,-.453,-.708,.071,.947,.082),i.box(L,0,-.453,.882,.071,.947,.076),i.box(z,0,-.049,.084,.125,.113,1.642);for(let t=0;t<17;t++)i.box(L,.091*e,-1.227+t%2*.083,-.607+t*.085,.011,.085,.085);a.box(G,.097*e,-1.369,.086,.013,.038,1.54),a.box(G,-e*.137,-1.072,.111,.008,.011,1.214),i.soft(H,.096*e,-1.029,.598,.065,.046,.261),F(i.mesh(t).material,l),a.mesh(t,!0),c.pane(t,1.593,.89,0,-.489,.087,e*q);let o=new u(d,c.material);o.scale.x=-e,r.add(o)}F(o.mesh(r).material,l),s.mesh(r,!0);let p=E(r,e);return{root:t,update(e,n,r,i,a){l.value=n,f.rotation.z=-1.97*e,p(n,r,i),c.update(a,i,t.position,n)}}}var L,R,z,B,V,H,U,W,G,K,q,J=e((()=>{p(),v(),D(),k(),x(),L=1056041,R=528407,z=0xcc8243,B=0xffa41d,V=0xe65819,H=6453385,U=2441297,W=0xffdfaa,G=0xffae3e,K=8912127,q=Math.PI/2}));export{J as n,I as t};