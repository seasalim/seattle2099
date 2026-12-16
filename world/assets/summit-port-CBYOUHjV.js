import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Bt as t,Ct as n,Ft as r,Jt as i,Kt as a,M as o,Qt as s,R as c,_ as l,at as u,k as d,ot as f,r as p,rt as m,u as h}from"./three-DE54I65m.js";import{r as g,t as _}from"./stallProps-B-INZgEz.js";import{c as v,s as y}from"./skyline-COXDZbSZ.js";import{n as ee,t as te}from"./air-traffic-CasgLcTR.js";import{i as ne,n as b,r as re,t as ie}from"./rail-path-CuylCSaj.js";import{a as ae,n as oe,o as x,t as se}from"./ferry-whale-IB6h3Uhb.js";function ce(e){e&&(S=e)}var S,C,le=e((()=>{S=7,C=()=>S}));function ue(e,t){let n=Math.floor(e/16)%4,r=e%16,i=0;for(let e of w[t])e<=r&&(i=e);if(t===0){let e=n===1?10:11;n<3&&r>=e&&(i=Math.max(i,e)),n===3&&r>=12&&(i=Math.floor(r))}return i}function de(){let e=2099;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/0x80000000-1)}function fe(e){let t=de();function n(n,r,i,a=!1){let o=0,s=a?120:184,c=1,l=1,u=0;for(let d=0;d<12e3;d++){o+=O*(i+s)/T,s*=a?.984:.9968;let f=t();u+=.45*(f-u);let p=Math.sin(o)+.32*Math.sin(o*1.86),m=a?.47*p*c+1.62*(f-u)*l:p*c+f*l*.42;e[(n+d)%D]+=m*r*Math.min(1,d/12),c*=a?.9991:.99947,l*=a?.99948:.986}}function r(n,r,i){let a=0,o=0;for(let s=0;r>1e-4;s++){let c=t();o=.67*o+c-a,e[(n+s)%D]+=(o-.65*c)*r,a=c,r*=i}}for(let e=0;e<4;e++){let t=16*e*E;for(let e of w[0])e===4||e===12?n(t+e*E+245,e===4?.19:.22,188,!0):n(t+e*E,e===6?.19:.27,54);e!==3&&n(t+(e===1?10:11)*E,.16,54),n(t+(e%2?7:3)*E+90,.045,201,!0);for(let n=0;n<16;n+=2){let i=n===14&&e!==3;r(t+n*E+(n%4?110:0),i?.12:n%4?.082:.055,i?.99961:.9986)}}r(0,.14,.99988),n(61*E,.12,182,!0),n(62*E,.18,128),n(63*E,.21,89)}function pe(e,t){let n=de();function r(r,i,a,o,s=0){let c=T/(440*2**((i-69)/12)),l=new Float32Array(Math.ceil(c*1.08)),u=t?.32:.17+.04*n();for(let e=0;e<l.length;e++){let t=e/l.length;l[e]=2*Math.min(t/u,(1-t)/(1-u))-1+.28*n()}let d=Math.round(a*E),f=0,p=s+.009,m=0;for(let n=0;n<d;n++){let i=t?0:.0034*Math.sin(n*.00138)*Math.min(1,n/7e3),a=m+l.length-c*(1+p+i)+.5,u=Math.floor(a),h=(1-a+u)*l[u%l.length]+(a-u)*l[(u+1)%l.length];l[m]=(h+f)*(t?.484:.497),f=h,m=(m+1)%l.length,p*=s?.9992:.996;let g=Math.min(1,n/39,(d-n)/690);e[(r+n)%D]+=h*g*o}}t?[[28,28,35,40,38,35],[31,31,38,43,40,37],[38,33,38,42,40,38],[33,40,33,45,43,30]].forEach((e,t)=>w[1].forEach((n,i)=>r((16*t+n)*E+80,e[i],[2.8,1.1,1.9,2.6,2.4,1.8][i],[1,.65,.83,1,.78,.72][i],i===3?.05:0))):[[[40,47,52,59],[47,52],[55,59,66],[64],[59,62],[59]],[[43,50,55,59],[50,55],[59,62,67],[66],[62,64],[59]],[[50,57,64,66],[50,57],[54,57,62],[64],[59,62],[57]],[[45,52,57,64],[52,57],[55,61,64],[67],[64],[62]]].forEach((e,t)=>w[2].forEach((n,i)=>{let a=(16*t+n)*E,o=[3.8,.82,2.7,2.95,1.55,2.15][i];e[i].forEach((e,t)=>r(a+t*151,e,o,[.57,.32,.55,.92,.68,.72][i],i===3?.058:0))}));let i=0,a=0,o=0;for(let n=-2400;n<D;n++){let r=e[(D+n)%D];i+=(t?.006:.024)*(r-i);let s=(r-i)*(t?1.3:3.4),c=s/(1+Math.abs(s));a+=(t?.32:.67)*(c-a),o+=.17*(a-o),n>=0&&(e[n]=t?.26*a:.116*(a+.9*(a-o)))}}function me(e,t){let n=e.createBuffer(t===4?2:1,D,T),r=n.getChannelData(0);t===1?fe(r):pe(r,t===2);let i=r.slice(),a=t===4?n.getChannelData(1):void 0;for(let e=0;e<D;e++)r[e]+=i[(e+D-943)%D]*.11+i[(e+D-1603)%D]*.07,a&&(a[e]=i[e]*.92+i[(e+D-E*3)%D]*.22+i[(e+D-619)%D]*.15);return n}function he(e,t,n){let r=new Map,i=new Map,a,o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=215,o.Q.value=6;let s=e.createGain();s.gain.value=0,n.connect(o).connect(s).connect(t);let c=0,l=0,u=0;function d(t){let n=i.get(t);n&&(n.gain.setTargetAtTime(0,e.currentTime,.003),n.source.stop(e.currentTime+.018),i.delete(t))}function f(n){let f=n?.inside?n.train:0;f!==c&&(s.gain.setTargetAtTime(.36*f,e.currentTime,.13),o.frequency.setTargetAtTime(145+120*f,e.currentTime,.18),c=f);let p=n&&n.level>0?n.mask:0,m=n&&p?n.level:0;if(a!==void 0&&p&&n?.sync?.(e.currentTime-a),l===p&&u===m)return;l=p,u=m;for(let e of i.keys())e&p||d(e);if(!p||!n){a=void 0;return}a??=e.currentTime-n.time;for(let t of[1,2,4])p&t&&!r.has(t)&&r.set(t,me(e,t));let h=e.currentTime;for(let o of[1,2,4]){if(!(p&o))continue;let s=i.get(o);if(!s){let n=e.createBufferSource();n.buffer=r.get(o),n.loop=!0;let c=e.createGain();c.gain.value=0,n.connect(c).connect(t),n.start(h,(h-a)%10),s={source:n,gain:c.gain},i.set(o,s)}s.gain.setTargetAtTime(n.level,h,.012)}}return{update:f}}var w,T,E,D,O,ge=e((()=>{w=[[0,4,6,8,12],[0,3,6,8,11,14],[0,3,6,9,12,14]],T=24e3,E=T*60/384,D=E*64,O=2*Math.PI}));function _e(e,t){let n=[[2.04,1.55,0,3.68],[2.68,1.55,.03,3.45],[3.57,1.42,.09,2.54],[4.29,1.04,.25,1.68],[4.62,.26,.62,1.27]];for(let r=0;r<3;r++){let i=[],a=[];for(let[e,[o,s,c,l]]of n.entries()){let n=[c,1.37-.11*(o-2.04),l-.22,l];for(let e of[0,1]){let a=r===2&&e?.73:1;for(let c of[-1,1])i.push(o*t,n[r+e],c*s*a)}if(e)for(let n of[0,2,1,3]){let r=4*e+n,i=4*e+[2,0,3,1][n];t>0?a.push(r-4,i-4,i,r-4,i,r):a.push(r-4,i,i-4,r-4,r,i)}}let o=new h;o.setAttribute(`position`,new d(i,3)),o.setIndex(a),o.computeVertexNormals(),e.shape(o,r===1?F:N,0,0,0)}for(let n of[-1,1])e.box(P,3.03*t,.85,n*1.48,1.87,.32,.11),e.dot(0xfff3cf,4.41*t,.94,n*.68,.206,.244,.28);e.box(A,4.61*t,.92,0,.074,.61,.5)}function ve(e,t,n,r,i){let a=new _,s=t===0?-1:+(t===3),c=s?6.33:8.54,l=-s*1.107;a.box(N,l,.74,0,c,1.48,3.08),a.box(F,l,2.29,0,c,1.7,3.07),a.box(N,l,3.32,0,c,.48,3.1),a.box(N,l,3.61,0,c,.16,2.49),a.box(A,l,-.247,0,c-.35,.502,1.07),a.box(j,l,3.694,0,c-.39,.052,1.81);let u=s?3:4;for(let e of[-1,1]){a.box(P,l,.854,1.55*e,c,.391,.078),a.box(0xffdb8c,l,3.53,1.343*e,c,.224,.29);for(let n=0;n<u;n++){let r=l+(n-(u-1)/2)*2.045;if(a.box((t+n)%3==0?8247036:0xffae4e,r,2.286,1.543*e,1.738,1.264,.063),i){let i=e*1.589;a.box(A,r,2.287,i,.064,1.264,.038),a.box(A,r,2.71,i,1.75,.055,.038),a.box(j,r,1.52,i,1.84,.09,.043);for(let e of[-1,1]){let o=r+.42*e,s=.08*Math.sin(6*(t*u+n)+e),c=(t*11+n*5+e)%4;c!==1&&(a.dot(3417653,o,2.03+s,i,.16,.18,.054),a.dot(c===2?3225937:6566967,o,1.73+s,i,.27,.21,.061))}a.box(j,r,.52,i,1.96,.045,.031),a.box(A,r,.22,i,1.88,.29,.033);for(let t=0;t<5;t++)a.box(M,r-.7+.35*t,.22,i+e*.015,.24,.132,.032)}a.box(0xffe4ac,r,3.723,.404*e,1.585,.043,.67)}}if(s&&_e(a,s),t<3){a.box(A,4.87,1.75,0,1.29,3.08,2.22);for(let e=-1;e<=1;e++)a.box(j,4.716+e*.24,1.74,0,.092,3.31,2.42)}let d=a.mesh(e,!0);if(d.name=`Monorail · car `+(t+1),d.material.onBeforeCompile=e=>{e.uniforms.clock=n,e.uniforms.direction=r,e.vertexShader=`uniform float clock, direction;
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
    `)},!s)return{body:d};let f=new o,p=new o;for(let e of[f,p]){let t=new y;for(let n of[-1,1])t.add(s*4.65,1.18,n*.81,e===f?0xffd795:0xff3822,e===f?3.54:1.87),t.add(s*4.77,1.26,n*.81,e===f?0xdffefe:0xff351b,.54,3.1);t.attach(e),d.add(e)}return{body:d,head:f,tail:p,end:s}}function k(e,t=!1){let n=new i(0),r=new i(1),a=Array.from({length:4},(i,a)=>ve(e,a,n,r,t));return(e,t,i=!1,o)=>{n.value=e,r.value=i?-1:1;for(let e=0;e<a.length;e++){let{body:n,head:i,tail:s,end:c}=a[e],l=t+(e-1.5)*9.25,u=m.clamp(l/26,0,Math.PI/2);n.position.set(70+Math.min(0,l)+26*Math.sin(u),8,39+26*Math.cos(u)-Math.max(0,l-13*Math.PI)),n.rotation.y=u,e===1&&o&&(o.copy(n.position).y+=3),i&&s&&c&&(i.visible=c*r.value<0,s.visible=!i.visible)}}}var A,j,M,N,P,F,I=e((()=>{p(),v(),g(),A=1121838,j=4612984,M=8824239,N=0xc8e2ed,P=0xff6424,F=1190723})),L,ye=e((()=>{L=`varying vec2 local;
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
`}));function be(e){let t=new o;return t.name=`Seattle Center · upper air lanes`,e.add(t),te(t,{taxis:[{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:.79,bank:.092},{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:3.68,bank:.092},{x:0,y:137,z:0,rx:85,rz:96,rate:-.171,phase:2.14,bank:.11}],ferry:{x:0,y:183,z:0,rx:108,rz:102,rate:-.087,phase:1.42,bank:.064},couriers:[{x:0,y:154,z:0,rx:56,rz:48,rate:-.123,phase:3.37,bank:.11},{x:0,y:151,z:0,rx:52,rz:46,rate:-.159,phase:.98,bank:.12}]})}function xe(e,t){let i=[[-170,52,96,146,49,4165801],[-194,93,132,116,44,9060959],[-270,78,244,305,72,2590874],[-310,49,291,211,56,0xc95b47],[-368,89,359,239,93,0xa94a49],[-573,142,267,266,92,3767452],[-500,61,248,327,99,3381657],[-295,52,2,209,61,2656940],[-460,69,84,231,77,2596279],[-587,56,161,184,48,0xaf4851],[-730,46,447,285,116,7098762],[-895,151,612,479,113,9976930],[-466,126,744,556,132,3702174],[-101,73,366,325,92,7422615],[-56,84,158,138,57,8549271],[-1307,193,335,882,148,5535894],[-1445,187,486,746,126,7357530],[-1530,153,255,1200,146,3561328],[-1320,32,-312,441,119,9852492],[-1044,53,-640,619,103,4951457],[-160,52,-208,186,46,3764621],[-65,45,-232,173,58,9979768],[156,56,-261,263,57,4100525],[172,64,-116,162,51,9065832],[258,32,154,187,91,4357288],[404,81,79,329,67,0xc24753],[369,53,-227,411,91,4750241],[649,65,-88,311,73,8469304],[227,67,372,391,93,3702428],[113,49,220,174,56,6699371],[106,61,387,281,77,0xb65155],[446,63,441,386,104,3176614],[322,54,-428,382,96,8412732]],a=new c(new n,new r({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`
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
     }`,fragmentShader:L}),i.length),o=new u,s=new l;i.forEach(([e,t,n,r,i,c],l)=>{a.setMatrixAt(l,o.makeScale(r,i,1).setPosition(e,t,n)),a.setColorAt(l,s.setHex(c))}),a.name=`Mist over the avenues`,e.add(a)}var Se=e((()=>{p(),ee(),ye()}));function Ce(e,t,n){for(let n of[65,69.8])e.box(B,-276,6.849,n,248,1.255,1),e.box(R,-276,7.423,n,248,.154,1.05),t.box(V,-276,6.691,n-.535,248,.058,.071),e.box(z,-399.5,8.38,n,1,1.8,2.7),t.box(0xff5733,-399.5,9.29,n,1,.14,2.7);for(let n=-151;n>=-403;n-=14){e.tube(z,n,3.008,67.4,.592,6.016),e.box(z,n,5.991,67.4,1.15,.468,6.97);for(let t of[-1,1])e.box(B,n,4.578,67.4+t*1.34,.623,.37,3.81,0,-t*.729);t.tube(H,n,1.223,67.4,.72,.085)}for(let r of[-1,1]){let i=67.4+r*6.9;e.box(z,-380,7.58,i,54,.84,5.15),t.box(V,-380,8.06,i-r*2.28,54,.12,.45);for(let t=0;t<11;t++)e.box(z,-404+t*5,6.45,i+r*1.68,.78,12.9,.77);let a=67.4+r*4.8;e.box(4426138,-380,14,a,55,.32,10,0,r*.26),t.box(H,-380,12.86,a+r*4.74,55,.29,.44);for(let e=0;e<12;e++)t.box(e%2?V:7320762,-407+e*4.91,14.22,a,.37,.24,10,0,r*.26),e%2&&n.add(-407+e*4.91,13.22,a+r*4.74,H,3.1)}t.box(0xffeeb9,-380,15.44,67.4,56,.44,1.2);for(let e=0;e<7;e++)n.add(-401+e*8,15.81,67.4,V,4.3);e.box(R,-423,10,65,31,20,29),e.box(z,-423,20,65,31.5,.54,29.5);for(let n=0;n<5;n++)t.box(n===4?H:0xbc7d3d,-423,4+n*3.7,65,31.2,.62,29.2),e.box(R,-433+n*5,21.3,66,3.7,2.2,12)}function we(e,i,a){for(let e of[-400,39]){i.box(z,e,3.25,67.4,10,.5,22.6),i.box(R,e,1.5,67.4,10,3,7.2);for(let t of[-1,1])i.box(R,e,1.5,67.4+t*11,10,3,.6),a.box(t<0?H:V,e,3.5,67.4+t*10.8,10,.16,.45)}let l=new _;l.box(9917254,0,.54,0,4.31,.68,1.97),l.box(1122866,-.22,1,0,3.19,.65,1.84),l.box(0xc98349,-.22,1.36,0,2.39,.17,1.79),l.box(0xffcb44,-.27,1.55,0,.43,.23,.95),l.box(0xff341c,-2.1,.81,0,.32,.25,1.83);for(let e of[-1,1])l.box(0xffe7ac,2.09,.81,e*.61,.4,.28,.59);let d=l.mesh(new o,!0),f=new c(d.geometry,d.material,20),p=new c(new n(16,4).rotateX(-Math.PI/2),new r({depthWrite:!1,blending:2,transparent:!0,vertexShader:`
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
      }`}),20);for(let n of[f,p])n.boundingSphere=new t(new s(-180,1,67.4),233),e.add(n);let m=new u;return e=>{for(let t=0;t<20;t++){let n=t%2?-1:1,r=(t*22+8*Math.cos(t*2.7)+(n>0?15:11)*e)%440;m.makeRotationY(n>0?0:Math.PI).setPosition(-180+(r-220)*n,.16,67.4+n*6),f.setMatrixAt(t,m),p.setMatrixAt(t,m)}f.instanceMatrix.needsUpdate=p.instanceMatrix.needsUpdate=!0}}function Te(e,t,a,o){for(let e of[-1,1]){let n=e<0?H:V;for(let r=0;r<31;r++){let i=24-14*r;if(r%4==0)continue;let s=67.4+11.5*e;t.box(z,i,2.45,s,.25,4.9,.28),t.box(B,i,4.95,s-e*1.1,.3,.18,2.51),a.box(n,i,5.02,s-e*1.8,.54,.25,1.25),o.add(i,5.21,s-e*1.8,n,2.7)}}let s=new i(0),c=new f(new n(451,29).rotateX(-Math.PI/2),new r({uniforms:{train:s},vertexShader:`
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
      }`}));return c.position.set(-181.5,.12,67.4),c.name=`Fifth Avenue · lamplight on wet asphalt`,e.add(c),s}function Ee(e,t){let n=new _,r=new _,i=new y;Ce(n,r,i);let a=we(e,n,r),o=Te(e,n,r,i);n.mesh(e).name=`Fifth Avenue · Westlake and twin guideways`,r.mesh(e,!0).name=`Fifth Avenue · running lights`,i.attach(e);let s=k(e),c=b-65-13*Math.PI,l=ne/1.8+7,u=-1;return e=>{if(e===u)return;u=e;let n=(e+5.2/1.8)%(l*2),r=n>=l,i=re(n%l*1.8,r),d=r?b-i.remaining:i.remaining;a(e),o.value=i.x-400,s(e,d-c,r,t)}}var R,z,B,V,H,De=e((()=>{p(),I(),v(),g(),ie(),R=1121838,z=4612984,B=8824239,V=0xff952f,H=6353133}));function Oe(e){let t=new _,n=new y;t.box(G,0,1,0,68,3.4,19.5),t.box(W,0,3,0,66,1,19.6),t.box(0xbd6722,0,4.9,0,62,3.1,17.5);for(let e=-5;e<=5;e++)t.box(q,e*6,5,0,1.1,3.5,19.2);for(let[e,r,i]of[[7.8,67,19],[11,60,17]]){t.box(W,0,e,0,r-1,3.3,i-1),t.box(q,0,e+1.5,0,r+1,.5,i+1);for(let a of[-1,1]){t.box(K,a*r/2,e,0,1,1.9,i-1);for(let o=-5;o<=5;o++){let s=r/11*o;t.box(o%3?0xffeb99:K,s,e,a*i/2,r/11-.6,2,1),n.add(s,e,a*(i/2+1.2),0xf7972d,4.6,1.45)}}}for(let e of[-1,1]){t.box(G,e*38,1,0,8,3.4,14),t.box(0xffc05a,e*38,2.7,0,8,.45,14.3);for(let n of[-1,1])t.box(W,e*36,2.9,n*7.5,5,1.5,1.2),t.box(0xff6c1c,e*12,13.6,n*7.2,6.6,1.75,1.8);let r=e*23.4;t.box(W,r,13.6,0,10.4,2.2,14),t.box(0xffe48e,r,15.2,0,10.6,1.6,15.5),t.box(q,r,16.4,0,11.5,.85,16.5),t.box(6193810,r,20.1,0,.78,7.6,.78),t.box(q,r,21.3,0,5.7,.5,.5),n.add(r,24,0,0xff5860,5.2),t.box(W,e*6,15,0,5,4.8,5),t.box(q,e*6,15.6,0,5.2,.8,5.2),t.box(G,e*6,17.8,0,5.2,.85,5.2)}n.add(0,14,0,2484223,9),t.mesh(e,!0).name=`Elliott Bay ferry`,n.attach(e)}function ke(e){let t=new i(0),a=new i(1),o=new f(new n(180,96),new r({uniforms:{flow:t,speed:a},transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        uniform float flow,speed;
        void main(){
          float aft=st.x*180.;
          float beam=abs(st.y-.5)*96.;
          float wave=sin(.48*aft-flow+beam*.61);
          float edge=abs(beam-6.-aft*.185-wave);
          float wash=1.-smoothstep(3.,14.+wave,beam);
          float spray=1.-smoothstep(.5,3.5+aft*.022,edge);
          float foam=max(spray,wash*smoothstep(77.,87.,aft));
          float trail=1.-smoothstep(74.,94.+86.*speed,aft);
          float shimmer=.7+.18*wave+.12*cos(aft*.81-flow*1.3-beam);
          gl_FragColor=vec4(.53,.86,1.,foam*trail*shimmer*speed*smoothstep(0.,5.,aft));
        }`}));return o.rotation.x=-Math.PI/2,o.position.set(48,.4,0),e.add(o),(e,n)=>{a.value=Math.abs(n),t.value=2.6*e}}function U(e,t){let n=new o;n.rotation.y=-Math.PI/2,e.add(n),Oe(n);let r=se(n),i=new o;n.add(i);let a=new y;a.add(-24,15.6,-8.7,3800969,7),a.add(-24,15.6,8.7,0xff243d,7),a.add(39,4.1,0,0xfff9cd,6),a.attach(i);let s=ke(i);return e=>{let a=e*.014,o=Math.cos(a);n.position.set(-790,-18,-220-275*Math.sin(a)),t.copy(n.position).y+=17,i.rotation.y=o<0?Math.PI:0,s(e,o),r(e)}}var W,G,K,q,Ae=e((()=>{p(),oe(),v(),g(),W=877652,G=1058101,K=0xffb133,q=0xabcdd1}));function je(e,n=$,r=1.7){let i=new o;i.position.copy(n),i.rotation.y=r,e.add(i);let l=new _,d=new _,f=new y;for(let e of[-1,1]){let t=e*3.7;for(let n of[-1,1]){let r=n*Math.atan2(12,27);l.box(6189701,n*6,-13.5,t,1.65,Math.hypot(12,27),1.6,r),l.box(e>0?Y:Z,n*6,-13.5,t+.85,.85,Math.hypot(12,27),.4,r),l.box(2373970,n*12,-26.4,t,4,1.2,4)}d.shape(new a(x,.59,5,42),e>0?Y:J,0,0,e*1.68)}l.tube(J,0,0,0,2.5,10.4,0,Math.PI/2),l.tube(0xfff6b5,0,0,5.55,1.5,.7,0,Math.PI/2),l.mesh(i,!0),f.add(0,0,6.4,J,13);for(let e=0;e<42;e++){let t=e*Q,n=Math.sin(t),r=-Math.cos(t);if(f.add(n*x,r*x,2.5,J,6),e%2==0){let i=x/2;d.box(e%6?J:Y,n*i,r*i,1.7,.87,x,.45,t);for(let e=7;e<x;e+=4)f.add(n*e,r*e,2.2,J,4.7)}}let p=d.mesh(i,!0);p.name=`Great Wheel · rim`,f.attach(p);let m=new _;m.box(1847368,0,-.22,0,2.35,.44,2.75),m.box(0xffd18c,0,-1.11,0,2.45,1.34,2.85),m.box(J,0,-2.06,0,2.4,.56,2.82);let h=m.mesh(new o,!0),g=new c(h.geometry,h.material,42);g.name=`Great Wheel · gondolas`,g.boundingSphere=new t(new s,x+4),i.add(g);let v=new u;return e=>{p.rotation.z=e*Math.PI/32;for(let e=0;e<42;e++){let t=p.rotation.z+e*Q;g.setMatrixAt(e,v.makeTranslation(x*Math.sin(t),-x*Math.cos(t),0))}g.instanceMatrix.needsUpdate=!0}}function Me(e){let t=new o;t.position.set($.x,-14,$.z),t.rotation.y=Math.atan(.78),e.add(t),Ne(t,!0)}function Ne(e,t){let n=new _,r=new y;n.box(3490384,-25,-2.2,8,620,4.4,14),n.box(0xffae58,-177.5,.5,2,315,.7,.9),n.box(0xffae58,152.5,.5,2,265,.7,.9);for(let e=-326;e<280;e+=16)Math.abs(e)<20||(n.box(5268597,e,2.4,2,.55,4.8,.55),r.add(e,4.9,2,e%3?X:Z,6.5));function i(e,t,i,a,o){let s=i/2,c=(1-t)/2;n.box(1781312,e,-2.7,c,i,3.6,t+1),n.box(5333107,e,-.45,c,i+.8,.9,t+1);let l=t-o-8,u=-o-l/2,d=s-7;n.box(2504776,e,4,u,d*2,8,l);for(let i of[-1,1]){n.box(i>0?5137267:2373703,e+i*d/2,9.5,u,Math.hypot(d,4)+2,1,l+2,-i*Math.atan2(4,d)),n.box(a,e+i*d,6.7,u,1.5,.78,l);for(let t=3;t<l-1;t+=5){let r=t%7==0?7357765:t%3?0xffdb8e:a;n.box(r,e+i*d,3.65,u+t-l/2,1.3,4,3.8)}for(let a=6;a<t;a+=12){let t=e+i*(s-1);n.box(3229269,t,1.75,-a,.7,3.5,.7),r.add(t,3.8,-a,a%5?X:Z,6)}r.add(e+i*s,1,-t,a,8)}n.box(a,e,12.3,u,1.2,.78,l);for(let t=7;t<l-5;t+=13){let r=u+t-l/2;n.box(2504775,e+d/2,10.1,r,6,1.8,8),n.box(a,e+d/2+.7,11.25,r,3,.65,6)}for(let r=3;r<2*d;r+=5)n.box(X,e-d+r,3.3,-t+8,3.9,4.7,.6)}i(-276,126,60,X,2),i(-189,94,52,Z,8),i(-97,75,44,X,4),t&&i(0,78,58,J,29),i(99,63,52,Z,8),i(208,103,68,X,4),n.mesh(e,!0).name=`Central waterfront`,r.attach(e)}function Pe(e,t){Me(e);let n=je(e),r=U(e,t),i;function a(e){e!==i&&(i=e,n(e),r(e))}return a(0),a}var J,Y,X,Z,Q,$,Fe=e((()=>{p(),v(),ae(),g(),Ae(),J=0xff2387,Y=0xffc5d8,X=0xffb342,Z=8973823,Q=2*Math.PI/42,$=new s(-765,13,245)}));export{me as _,Ae as a,ce as b,Ee as c,be as d,k as f,he as g,ge as h,Pe as i,Se as l,ue as m,Fe as n,U as o,I as p,Ne as r,De as s,je as t,xe as u,le as v,C as y};