import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{d as t,u as n}from"./taxi-stop-DF8pTXbC.js";import{$t as r,Et as i,F as a,M as o,V as s,Wt as c,Xt as l,_ as u,ct as d,lt as f,ot as p,r as m,rn as h,u as g,zt as _}from"./three-wF71lUfW.js";import{g as v,h as y}from"./lower-route-BtJwxuw2.js";import{n as ee,t as te}from"./air-traffic-BBsXaWCA.js";import{a as ne,d as b,f as x,l as re,n as ie,o as S,t as ae,u as C}from"./tideline-DvR0lvld.js";import{i as oe,n as w,r as se,t as ce}from"./rail-path-CHV7BkNH.js";function le(e){e&&(T=e)}var T,ue,de=e((()=>{T=7,ue=()=>T}));function fe(e,t){let n=Math.floor(e/16)%4,r=e%16,i=0;for(let e of E[t])e<=r&&(i=e);if(t===0){let e=n===1?10:11;n<3&&r>=e&&(i=Math.max(i,e)),n===3&&r>=12&&(i=Math.floor(r))}return i}function pe(){let e=2099;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/0x80000000-1)}function me(e){let t=pe();function n(n,r,i,a=!1){let o=0,s=a?120:184,c=1,l=1,u=0;for(let d=0;d<12e3;d++){o+=A*(i+s)/D,s*=a?.984:.9968;let f=t();u+=.45*(f-u);let p=Math.sin(o)+.32*Math.sin(o*1.86),m=a?.47*p*c+1.62*(f-u)*l:p*c+f*l*.42;e[(n+d)%k]+=m*r*Math.min(1,d/12),c*=a?.9991:.99947,l*=a?.99948:.986}}function r(n,r,i){let a=0,o=0;for(let s=0;r>1e-4;s++){let c=t();o=.67*o+c-a,e[(n+s)%k]+=(o-.65*c)*r,a=c,r*=i}}for(let e=0;e<4;e++){let t=16*e*O;for(let e of E[0])e===4||e===12?n(t+e*O+245,e===4?.19:.22,188,!0):n(t+e*O,e===6?.19:.27,54);e!==3&&n(t+(e===1?10:11)*O,.16,54),n(t+(e%2?7:3)*O+90,.045,201,!0);for(let n=0;n<16;n+=2){let i=n===14&&e!==3;r(t+n*O+(n%4?110:0),i?.12:n%4?.082:.055,i?.99961:.9986)}}r(0,.14,.99988),n(61*O,.12,182,!0),n(62*O,.18,128),n(63*O,.21,89)}function he(e,t){let n=pe();function r(r,i,a,o,s=0){let c=D/(440*2**((i-69)/12)),l=new Float32Array(Math.ceil(c*1.08)),u=t?.32:.17+.04*n();for(let e=0;e<l.length;e++){let t=e/l.length;l[e]=2*Math.min(t/u,(1-t)/(1-u))-1+.28*n()}let d=Math.round(a*O),f=0,p=s+.009,m=0;for(let n=0;n<d;n++){let i=t?0:.0034*Math.sin(n*.00138)*Math.min(1,n/7e3),a=m+l.length-c*(1+p+i)+.5,u=Math.floor(a),h=(1-a+u)*l[u%l.length]+(a-u)*l[(u+1)%l.length];l[m]=(h+f)*(t?.484:.497),f=h,m=(m+1)%l.length,p*=s?.9992:.996;let g=Math.min(1,n/39,(d-n)/690);e[(r+n)%k]+=h*g*o}}t?[[28,28,35,40,38,35],[31,31,38,43,40,37],[38,33,38,42,40,38],[33,40,33,45,43,30]].forEach((e,t)=>E[1].forEach((n,i)=>r((16*t+n)*O+80,e[i],[2.8,1.1,1.9,2.6,2.4,1.8][i],[1,.65,.83,1,.78,.72][i],i===3?.05:0))):[[[40,47,52,59],[47,52],[55,59,66],[64],[59,62],[59]],[[43,50,55,59],[50,55],[59,62,67],[66],[62,64],[59]],[[50,57,64,66],[50,57],[54,57,62],[64],[59,62],[57]],[[45,52,57,64],[52,57],[55,61,64],[67],[64],[62]]].forEach((e,t)=>E[2].forEach((n,i)=>{let a=(16*t+n)*O,o=[3.8,.82,2.7,2.95,1.55,2.15][i];e[i].forEach((e,t)=>r(a+t*151,e,o,[.57,.32,.55,.92,.68,.72][i],i===3?.058:0))}));let i=0,a=0,o=0;for(let n=-2400;n<k;n++){let r=e[(k+n)%k];i+=(t?.006:.024)*(r-i);let s=(r-i)*(t?1.3:3.4),c=s/(1+Math.abs(s));a+=(t?.32:.67)*(c-a),o+=.17*(a-o),n>=0&&(e[n]=t?.26*a:.116*(a+.9*(a-o)))}}function ge(e,t){let n=e.createBuffer(t===4?2:1,k,D),r=n.getChannelData(0);t===1?me(r):he(r,t===2);let i=r.slice(),a=t===4?n.getChannelData(1):void 0;for(let e=0;e<k;e++)r[e]+=i[(e+k-943)%k]*.11+i[(e+k-1603)%k]*.07,a&&(a[e]=i[e]*.92+i[(e+k-O*3)%k]*.22+i[(e+k-619)%k]*.15);return n}function _e(e,t,n){let r=new Map,i=new Map,a,o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=215,o.Q.value=6;let s=e.createGain();s.gain.value=0,n.connect(o).connect(s).connect(t);let c=0,l=0,u=0;function d(t){let n=i.get(t);n&&(n.gain.setTargetAtTime(0,e.currentTime,.003),n.source.stop(e.currentTime+.018),i.delete(t))}function f(n){let f=n?.inside?n.train:0;f!==c&&(s.gain.setTargetAtTime(.36*f,e.currentTime,.13),o.frequency.setTargetAtTime(145+120*f,e.currentTime,.18),c=f);let p=n&&n.level>0?n.mask:0,m=n&&p?n.level:0;if(a!==void 0&&p&&n?.sync?.(e.currentTime-a),l===p&&u===m)return;l=p,u=m;for(let e of i.keys())e&p||d(e);if(!p||!n){a=void 0;return}a??=e.currentTime-n.time;for(let t of[1,2,4])p&t&&!r.has(t)&&r.set(t,ge(e,t));let h=e.currentTime;for(let o of[1,2,4]){if(!(p&o))continue;let s=i.get(o);if(!s){let n=e.createBufferSource();n.buffer=r.get(o),n.loop=!0;let c=e.createGain();c.gain.value=0,n.connect(c).connect(t),n.start(h,(h-a)%10),s={source:n,gain:c.gain},i.set(o,s)}s.gain.setTargetAtTime(n.level,h,.012)}}return{update:f}}var E,D,O,k,A,ve=e((()=>{E=[[0,4,6,8,12],[0,3,6,8,11,14],[0,3,6,9,12,14]],D=24e3,O=D*60/384,k=O*64,A=2*Math.PI}));function ye(e,t){let n=[[2.04,1.55,0,3.68],[2.68,1.55,.03,3.45],[3.57,1.42,.09,2.54],[4.29,1.04,.25,1.68],[4.62,.26,.62,1.27]];for(let r=0;r<3;r++){let i=[],a=[];for(let[e,[o,s,c,l]]of n.entries()){let n=[c,1.37-.11*(o-2.04),l-.22,l];for(let e of[0,1]){let a=r===2&&e?.73:1;for(let c of[-1,1])i.push(o*t,n[r+e],c*s*a)}if(e)for(let n of[0,2,1,3]){let r=4*e+n,i=4*e+[2,0,3,1][n];t>0?a.push(r-4,i-4,i,r-4,i,r):a.push(r-4,i,i-4,r-4,r,i)}}let s=new g;s.setAttribute(`position`,new o(i,3)),s.setIndex(a),s.computeVertexNormals(),e.shape(s,r===1?L:F,0,0,0)}for(let n of[-1,1])e.box(I,3.03*t,.85,n*1.48,1.87,.32,.11),e.dot(0xfff3cf,4.41*t,.94,n*.68,.206,.244,.28);e.box(M,4.61*t,.92,0,.074,.61,.5)}function be(e,t,r,i,o){let s=new n,c=t===0?-1:+(t===3),l=c?6.33:8.54,u=-c*1.107;s.box(F,u,.74,0,l,1.48,3.08),s.box(L,u,2.29,0,l,1.7,3.07),s.box(F,u,3.32,0,l,.48,3.1),s.box(F,u,3.61,0,l,.16,2.49),s.box(M,u,-.247,0,l-.35,.502,1.07),s.box(N,u,3.694,0,l-.39,.052,1.81);let d=c?3:4;for(let e of[-1,1]){s.box(I,u,.854,1.55*e,l,.391,.078),s.box(0xffdb8c,u,3.53,1.343*e,l,.224,.29);for(let n=0;n<d;n++){let r=u+(n-(d-1)/2)*2.045;if(s.box((t+n)%3==0?8247036:0xffae4e,r,2.286,1.543*e,1.738,1.264,.063),o){let i=e*1.589;s.box(M,r,2.287,i,.064,1.264,.038),s.box(M,r,2.71,i,1.75,.055,.038),s.box(N,r,1.52,i,1.84,.09,.043);for(let e of[-1,1]){let a=r+.42*e,o=.08*Math.sin(6*(t*d+n)+e),c=(t*11+n*5+e)%4;c!==1&&(s.dot(3417653,a,2.03+o,i,.16,.18,.054),s.dot(c===2?3225937:6566967,a,1.73+o,i,.27,.21,.061))}s.box(N,r,.52,i,1.96,.045,.031),s.box(M,r,.22,i,1.88,.29,.033);for(let t=0;t<5;t++)s.box(P,r-.7+.35*t,.22,i+e*.015,.24,.132,.032)}s.box(0xffe4ac,r,3.723,.404*e,1.585,.043,.67)}}if(c&&ye(s,c),t<3){s.box(M,4.87,1.75,0,1.29,3.08,2.22);for(let e=-1;e<=1;e++)s.box(N,4.716+e*.24,1.74,0,.092,3.31,2.42)}let f=s.mesh(e,!0);if(f.name=`Monorail · car `+(t+1),f.material.onBeforeCompile=e=>{e.uniforms.clock=r,e.uniforms.direction=i,e.vertexShader=`uniform float clock, direction;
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
    `)},!c)return{body:f};let p=new a,m=new a;for(let e of[p,m]){let t=new y;for(let n of[-1,1])t.add(c*4.65,1.18,n*.81,e===p?0xffd795:0xff3822,e===p?3.54:1.87),t.add(c*4.77,1.26,n*.81,e===p?0xdffefe:0xff351b,.54,3.1);t.attach(e),f.add(e)}return{body:f,head:p,tail:m,end:c}}function j(e,t=!1){let n=new r(0),i=new r(1),a=Array.from({length:4},(r,a)=>be(e,a,n,i,t));return(e,t,r=!1,o)=>{n.value=e,i.value=r?-1:1;for(let e=0;e<a.length;e++){let{body:n,head:r,tail:s,end:c}=a[e],l=t+(e-1.5)*9.25,u=p.clamp(l/26,0,Math.PI/2);n.position.set(70+Math.min(0,l)+26*Math.sin(u),8,39+26*Math.cos(u)-Math.max(0,l-13*Math.PI)),n.rotation.y=u,e===1&&o&&(o.copy(n.position).y+=3),r&&s&&c&&(r.visible=c*i.value<0,s.visible=!r.visible)}}}var M,N,P,F,I,L,R=e((()=>{m(),v(),t(),M=1121838,N=4612984,P=8824239,F=0xc8e2ed,I=0xff6424,L=1190723})),z,xe=e((()=>{z=`varying vec2 local;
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
`}));function Se(e){let t=new a;return t.name=`Seattle Center · upper air lanes`,e.add(t),te(t,{taxis:[{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:.79,bank:.092},{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:3.68,bank:.092},{x:0,y:137,z:0,rx:85,rz:96,rate:-.171,phase:2.14,bank:.11}],ferry:{x:0,y:183,z:0,rx:108,rz:102,rate:-.087,phase:1.42,bank:.064},couriers:[{x:0,y:154,z:0,rx:56,rz:48,rate:-.123,phase:3.37,bank:.11},{x:0,y:151,z:0,rx:52,rz:46,rate:-.159,phase:.98,bank:.12}]})}function Ce(e,t){let n=[[-170,52,96,146,49,4165801],[-194,93,132,116,44,9060959],[-270,78,244,305,72,2590874],[-310,49,291,211,56,0xc95b47],[-368,89,359,239,93,0xa94a49],[-573,142,267,266,92,3767452],[-500,61,248,327,99,3381657],[-295,52,2,209,61,2656940],[-460,69,84,231,77,2596279],[-587,56,161,184,48,0xaf4851],[-730,46,447,285,116,7098762],[-895,151,612,479,113,9976930],[-466,126,744,556,132,3702174],[-101,73,366,325,92,7422615],[-56,84,158,138,57,8549271],[-1307,193,335,882,148,5535894],[-1445,187,486,746,126,7357530],[-1530,153,255,1200,146,3561328],[-1320,32,-312,441,119,9852492],[-1044,53,-640,619,103,4951457],[-160,52,-208,186,46,3764621],[-65,45,-232,173,58,9979768],[156,56,-261,263,57,4100525],[172,64,-116,162,51,9065832],[258,32,154,187,91,4357288],[404,81,79,329,67,0xc24753],[369,53,-227,411,91,4750241],[649,65,-88,311,73,8469304],[227,67,372,391,93,3702428],[113,49,220,174,56,6699371],[106,61,387,281,77,0xb65155],[446,63,441,386,104,3176614],[322,54,-428,382,96,8412732]],r=new s(new i,new _({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`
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
     }`,fragmentShader:z}),n.length),a=new d,o=new u;n.forEach(([e,t,n,i,s,c],l)=>{r.setMatrixAt(l,a.makeScale(i,s,1).setPosition(e,t,n)),r.setColorAt(l,o.setHex(c))}),r.name=`Mist over the avenues`,e.add(r)}var we=e((()=>{m(),ee(),xe()}));function Te(e,t,n){for(let n of[65,69.8])e.box(H,-276,6.849,n,248,1.255,1),e.box(B,-276,7.423,n,248,.154,1.05),t.box(U,-276,6.691,n-.535,248,.058,.071),e.box(V,-399.5,8.38,n,1,1.8,2.7),t.box(0xff5733,-399.5,9.29,n,1,.14,2.7);for(let n=-151;n>=-403;n-=14){e.tube(V,n,3.008,67.4,.592,6.016),e.box(V,n,5.991,67.4,1.15,.468,6.97);for(let t of[-1,1])e.box(H,n,4.578,67.4+t*1.34,.623,.37,3.81,0,-t*.729);t.tube(W,n,1.223,67.4,.72,.085)}for(let r of[-1,1]){let i=67.4+r*6.9;e.box(V,-380,7.58,i,54,.84,5.15),t.box(U,-380,8.06,i-r*2.28,54,.12,.45);for(let t=0;t<11;t++)e.box(V,-404+t*5,6.45,i+r*1.68,.78,12.9,.77);let a=67.4+r*4.8;e.box(4426138,-380,14,a,55,.32,10,0,r*.26),t.box(W,-380,12.86,a+r*4.74,55,.29,.44);for(let e=0;e<12;e++)t.box(e%2?U:7320762,-407+e*4.91,14.22,a,.37,.24,10,0,r*.26),e%2&&n.add(-407+e*4.91,13.22,a+r*4.74,W,3.1)}t.box(0xffeeb9,-380,15.44,67.4,56,.44,1.2);for(let e=0;e<7;e++)n.add(-401+e*8,15.81,67.4,U,4.3);e.box(B,-423,10,65,31,20,29),e.box(V,-423,20,65,31.5,.54,29.5);for(let n=0;n<5;n++)t.box(n===4?W:0xbc7d3d,-423,4+n*3.7,65,31.2,.62,29.2),e.box(B,-433+n*5,21.3,66,3.7,2.2,12)}function Ee(e,t,r){for(let e of[-400,39]){t.box(V,e,3.25,67.4,10,.5,22.6),t.box(B,e,1.5,67.4,10,3,7.2);for(let n of[-1,1])t.box(B,e,1.5,67.4+n*11,10,3,.6),r.box(n<0?W:U,e,3.5,67.4+n*10.8,10,.16,.45)}let o=new n;o.box(9917254,0,.54,0,4.31,.68,1.97),o.box(1122866,-.22,1,0,3.19,.65,1.84),o.box(0xc98349,-.22,1.36,0,2.39,.17,1.79),o.box(0xffcb44,-.27,1.55,0,.43,.23,.95),o.box(0xff341c,-2.1,.81,0,.32,.25,1.83);for(let e of[-1,1])o.box(0xffe7ac,2.09,.81,e*.61,.4,.28,.59);let l=o.mesh(new a,!0),u=new s(l.geometry,l.material,20),f=new s(new i(16,4).rotateX(-Math.PI/2),new _({depthWrite:!1,blending:2,transparent:!0,vertexShader:`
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
      }`}),20);for(let t of[u,f])t.boundingSphere=new c(new h(-180,1,67.4),233),e.add(t);let p=new d;return e=>{for(let t=0;t<20;t++){let n=t%2?-1:1,r=(t*22+8*Math.cos(t*2.7)+(n>0?15:11)*e)%440;p.makeRotationY(n>0?0:Math.PI).setPosition(-180+(r-220)*n,.16,67.4+n*6),u.setMatrixAt(t,p),f.setMatrixAt(t,p)}u.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0}}function De(e,t,n,a){for(let e of[-1,1]){let r=e<0?W:U;for(let i=0;i<31;i++){let o=24-14*i;if(i%4==0)continue;let s=67.4+11.5*e;t.box(V,o,2.45,s,.25,4.9,.28),t.box(H,o,4.95,s-e*1.1,.3,.18,2.51),n.box(r,o,5.02,s-e*1.8,.54,.25,1.25),a.add(o,5.21,s-e*1.8,r,2.7)}}let o=new r(0),s=new f(new i(451,29).rotateX(-Math.PI/2),new _({uniforms:{train:o},vertexShader:`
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
      }`}));return s.position.set(-181.5,.12,67.4),s.name=`Fifth Avenue · lamplight on wet asphalt`,e.add(s),o}function Oe(e,t){let r=new n,i=new n,a=new y;Te(r,i,a);let o=Ee(e,r,i),s=De(e,r,i,a);r.mesh(e).name=`Fifth Avenue · Westlake and twin guideways`,i.mesh(e,!0).name=`Fifth Avenue · running lights`,a.attach(e);let c=j(e),l=w-65-13*Math.PI,u=oe/1.8+7,d=-1;return e=>{if(e===d)return;d=e;let n=(e+5.2/1.8)%(u*2),r=n>=u,i=se(n%u*1.8,r),a=r?w-i.remaining:i.remaining;o(e),s.value=i.x-400,c(e,a-l,r,t)}}var B,V,H,U,W,ke=e((()=>{m(),R(),v(),t(),ce(),B=1121838,V=4612984,H=8824239,U=0xff952f,W=6353133}));function Ae(e){let t=new n,r=new y;t.box(q,0,1,0,68,3.4,19.5),t.box(K,0,3,0,66,1,19.6),t.box(0xbd6722,0,4.9,0,62,3.1,17.5);for(let e=-5;e<=5;e++)t.box(Y,e*6,5,0,1.1,3.5,19.2);for(let[e,n,i]of[[7.8,67,19],[11,60,17]]){t.box(K,0,e,0,n-1,3.3,i-1),t.box(Y,0,e+1.5,0,n+1,.5,i+1);for(let a of[-1,1]){t.box(J,a*n/2,e,0,1,1.9,i-1);for(let o=-5;o<=5;o++){let s=n/11*o;t.box(o%3?0xffeb99:J,s,e,a*i/2,n/11-.6,2,1),r.add(s,e,a*(i/2+1.2),0xf7972d,4.6,1.45)}}}for(let e of[-1,1]){t.box(q,e*38,1,0,8,3.4,14),t.box(0xffc05a,e*38,2.7,0,8,.45,14.3);for(let n of[-1,1])t.box(K,e*36,2.9,n*7.5,5,1.5,1.2),t.box(0xff6c1c,e*12,13.6,n*7.2,6.6,1.75,1.8);let n=e*23.4;t.box(K,n,13.6,0,10.4,2.2,14),t.box(0xffe48e,n,15.2,0,10.6,1.6,15.5),t.box(Y,n,16.4,0,11.5,.85,16.5),t.box(6193810,n,20.1,0,.78,7.6,.78),t.box(Y,n,21.3,0,5.7,.5,.5),r.add(n,24,0,0xff5860,5.2),t.box(K,e*6,15,0,5,4.8,5),t.box(Y,e*6,15.6,0,5.2,.8,5.2),t.box(q,e*6,17.8,0,5.2,.85,5.2)}r.add(0,14,0,2484223,9),t.mesh(e,!0).name=`Elliott Bay ferry`,r.attach(e)}function je(e){let t=new r(0),n=new r(1),a=new f(new i(180,96),new _({uniforms:{flow:t,speed:n},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}));return a.rotation.x=-Math.PI/2,a.position.set(48,.4,0),e.add(a),(e,r)=>{n.value=Math.abs(r),t.value=2.6*e}}function G(e,t){let n=new a;n.rotation.y=-Math.PI/2,e.add(n),Ae(n);let r=ie(n),i=new a;n.add(i);let o=new y;o.add(-24,15.6,-8.7,3800969,7),o.add(-24,15.6,8.7,0xff243d,7),o.add(39,4.1,0,0xfff9cd,6),o.attach(i);let s=je(i);return e=>{let a=e*.014,o=Math.cos(a);n.position.set(-790,-18,-220-275*Math.sin(a)),t.copy(n.position).y+=17,i.rotation.y=o<0?Math.PI:0,s(e,o),r(e)}}var K,q,J,Y,Me=e((()=>{m(),ae(),v(),t(),K=877652,q=1058101,J=0xffb133,Y=0xabcdd1}));function Ne(e,t=$,r=1.7){let i=new a;i.position.copy(t),i.rotation.y=r,e.add(i);let o=new n,u=new n,f=new y;for(let e of[-1,1]){let t=e*3.7;for(let n of[-1,1]){let r=n*Math.atan2(12,27);o.box(6189701,n*6,-13.5,t,1.65,Math.hypot(12,27),1.6,r),o.box(e>0?C:Z,n*6,-13.5,t+.85,.85,Math.hypot(12,27),.4,r),o.box(2373970,n*12,-26.4,t,4,1.2,4)}u.shape(new l(S,.59,5,42),b,0,0,e*1.68)}o.tube(b,0,0,0,2.5,10.4,0,Math.PI/2),o.tube(C,0,0,5.55,1.5,.7,0,Math.PI/2),o.mesh(i,!0).name=`Great Wheel · hub`,f.add(0,0,6.4,b,13);for(let e=0;e<42;e++){let t=e*Q,n=Math.sin(t),r=-Math.cos(t);if(f.add(n*S,r*S,2.5,b,6),e%2==0){let i=S/2;u.box(x(e),n*i,r*i,1.7,.87,S,.45,t);for(let t=7;t<S;t+=4)f.add(n*t,r*t,2.2,x(e),4.7)}}let p=u.mesh(i,!0);p.name=`Great Wheel · rim`,f.attach(p);let m=new n;m.box(1847368,0,-.22,0,2.35,.44,2.75),m.box(0xffd18c,0,-1.11,0,2.45,1.34,2.85),m.box(b,0,-2.06,0,2.4,.56,2.82);let g=m.mesh(new a,!0),_=new s(g.geometry,g.material,42);_.name=`Great Wheel · gondolas`,_.boundingSphere=new c(new h,S+4),i.add(_);let v=new d;return e=>{p.rotation.z=e*Math.PI/32;for(let e=0;e<42;e++){let t=p.rotation.z+e*Q;_.setMatrixAt(e,v.makeTranslation(S*Math.sin(t),-S*Math.cos(t),0))}_.instanceMatrix.needsUpdate=!0}}function Pe(e){let t=new a;t.position.set($.x,-14,$.z),t.rotation.y=Math.atan(.78),e.add(t),Fe(t,!0)}function Fe(e,t){let r=new n,i=new y;r.box(3490384,-25,-2.2,8,620,4.4,14),r.box(0xffae58,-177.5,.5,2,315,.7,.9),r.box(0xffae58,152.5,.5,2,265,.7,.9);for(let e=-326;e<280;e+=16)Math.abs(e)<20||(r.box(5268597,e,2.4,2,.55,4.8,.55),i.add(e,4.9,2,e%3?X:Z,6.5));function a(e,t,n,a,o){let s=n/2,c=(1-t)/2;r.box(1781312,e,-2.7,c,n,3.6,t+1),r.box(5333107,e,-.45,c,n+.8,.9,t+1);let l=t-o-8,u=-o-l/2,d=s-7;r.box(2504776,e,4,u,d*2,8,l);for(let n of[-1,1]){r.box(n>0?5137267:2373703,e+n*d/2,9.5,u,Math.hypot(d,4)+2,1,l+2,-n*Math.atan2(4,d)),r.box(a,e+n*d,6.7,u,1.5,.78,l);for(let t=3;t<l-1;t+=5){let i=t%7==0?7357765:t%3?0xffdb8e:a;r.box(i,e+n*d,3.65,u+t-l/2,1.3,4,3.8)}for(let a=6;a<t;a+=12){let t=e+n*(s-1);r.box(3229269,t,1.75,-a,.7,3.5,.7),i.add(t,3.8,-a,a%5?X:Z,6)}i.add(e+n*s,1,-t,a,8)}r.box(a,e,12.3,u,1.2,.78,l);for(let t=7;t<l-5;t+=13){let n=u+t-l/2;r.box(2504775,e+d/2,10.1,n,6,1.8,8),r.box(a,e+d/2+.7,11.25,n,3,.65,6)}for(let n=3;n<2*d;n+=5)r.box(X,e-d+n,3.3,-t+8,3.9,4.7,.6)}a(-276,126,60,X,2),a(-189,94,52,Z,8),a(-97,75,44,X,4),t&&a(0,78,58,b,29),a(99,63,52,Z,8),a(208,103,68,X,4),r.mesh(e,!0).name=`Central waterfront`,i.attach(e)}function Ie(e,t){Pe(e);let n=Ne(e),r=G(e,t),i;function a(e){e!==i&&(i=e,n(e),r(e))}return a(0),a}var X,Z,Q,$,Le=e((()=>{m(),v(),ne(),t(),Me(),re(),X=0xffb342,Z=8973823,Q=2*Math.PI/42,$=new h(-765,13,245)}));export{ge as _,Me as a,le as b,Oe as c,Se as d,j as f,_e as g,ve as h,Ie as i,we as l,fe as m,Le as n,G as o,R as p,Fe as r,ke as s,Ne as t,Ce as u,de as v,ue as y};