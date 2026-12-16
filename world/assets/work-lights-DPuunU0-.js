import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Ct as t,Ft as n,R as r,_ as i,at as a,b as o,lt as s,r as c}from"./three-DE54I65m.js";import{C as l,E as u,F as d,P as f,k as p}from"./journey-GDyw3mHu.js";import{E as m,M as h,O as g,T as _,j as v,w as y}from"./shoppers-CF_oO62h.js";import{r as b,t as x}from"./stallProps-B-INZgEz.js";function S(e,t,n){if(t=Math.min(E.north,Math.max(E.south,t)),n<E.west)return u(e,t,n);n=Math.min(E.east,n);for(let r of O){let i=t-r.x,a=n-r.z,o=i*i+a*a;if(o>=r.r*r.r)continue;if(!o)return;if(r===T){let r=t*k-n*A,i=t*A+n*k;if(r>=18.6&&Math.abs(i)<=2+Math.max(0,r-20)+1e-8)continue;if(Math.hypot(e.x,e.z)<T.r-1e-8){let a=Math.max(r,18.6),o=Math.min(2,Math.max(-2,i));if(e.x*k-e.z*A>=20){let e=Math.max(0,(r-20+Math.abs(i)-2)/2);a=20+e,o=Math.sign(i)*(2+e)}t=a*k+o*A,n=-a*A+o*k;continue}}let s=r.r/Math.sqrt(o);t=r.x+i*s,n=r.z+a*s}e.x=t,e.z=n}function C(){let e=0,t=-1;return{start(){t<0&&(t=0)},stop(){t=-1},reset(){e=0,t=-1},advance(n,r){return r||(e+=n),t>=0&&(t=t+n>=16?-1:t+n),{time:e,show:r&&t>=0?4*Math.floor(t/4):t}},get untilCue(){return 4-t%4},get playing(){return t>=0}}}var w,T,E,D,O,k,A,j=e((()=>{d(),p(),w={x:48,z:-30,r:11},T={x:0,z:0,r:22.5},E={south:-32,north:85,west:l,east:40},D=[];for(let e of[-51,31])for(let t=-24;t<80;t+=16)D.push({x:t,z:e,r:1.3});for(let e of[28,44,60,76])D.push({x:e,z:2,r:1.3});O=[T,w,...D],k=Math.cos(f),A=Math.sin(f)}));function M(e,o){let s=new n({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 q;
      varying vec3 glow;
      varying float beam;
      void main(){
        vec3 origin=instanceMatrix[3].xyz;
        vec2 span=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        vec3 eye=cameraPosition-origin;
        float distanceXZ=length(eye.xz);
        float kind=instanceMatrix[2].z;
        beam=1.-step(1.5,kind);
        q=position.xy;
        vec3 offset;
        float fade=1.-smoothstep(38.,68.,length(eye));
        if(beam>.5){
          // Keep the cone vertical and let its soft edge disappear directly
          // under the source. The reflection camera gets its own viewing ray.
          q.y=.5-.5*q.y;
          vec2 across=vec2(eye.z,-eye.x)/max(.001,distanceXZ);
          offset=vec3(across.x*q.x*span.x,-q.y*span.y,across.y*q.x*span.x);
          fade*=smoothstep(.14,1.05,distanceXZ);
        } else if(kind<2.5) {
          offset=vec3(q.x*span.x,0.,q.y*span.y);
          // Don't project a second copy up through the mirror plane.
          fade*=step(0.,eye.y);
        } else {
          offset=vec3(q*span,0.);
        }
        glow=instanceColor*fade;
        gl_Position=projectionMatrix*viewMatrix*vec4(origin+offset,1.);
      }`,fragmentShader:`
      varying vec2 q;
      varying vec3 glow;
      varying float beam;
      void main(){
        float power;
        if(beam>.5){
          float d=q.x/(.22+.78*q.y);
          float depth=1.-q.y;
          power=exp(-4.6*d*d)*depth*depth*smoothstep(0.,.068,q.y);
          power+=.48*exp(-13.*q.y-18.*q.x*q.x)*smoothstep(0.,.024,q.y);
        } else {
          float r=dot(q,q);
          power=exp(-3.15*r)*(1.-smoothstep(.56,1.,r));
        }
        gl_FragColor=vec4(glow,power);
      }`}),c=new r(new t(2,2),s,o.length),l=new a,u=new i;o.forEach(([e,t,n,r,i,a,o,s],d)=>{c.setMatrixAt(d,l.makeScale(i,a,e).setPosition(t,n,r)),c.setColorAt(d,u.setHex(o).multiplyScalar(s))}),c.name=`Rain caught under the work lamps`,e.add(c)}function N(e,t){let n=new x,r=[],i=new o(1,1,1,12,1,!0),a=new o(.34,1,1,16),c=new o(1,1,1,5,1,!0),l=(e,t,r,a,o,s)=>n.shape(i,e,t,r,a,o,s,o);function u(e,t,r,i,a,o,s=P){for(let l=0;l<o;l++){let u=l*2*Math.PI/o;n.shape(c,s,e+Math.cos(u)*i,t-a/2,r+Math.sin(u)*i,.011,a,.011)}l(I,e,t-a,r,i+.008,.025)}function d(e,t,n,i,a,o=L,s=.17){r.push([z,e,t,n,i,a,o,s])}function f(e,t,n,i,a=L,o=.088){r.push([B,e,t+.012,n,i,i,a,o])}if(t===`street`){for(let e of[-7.75,-11.73])for(let t=-4;t<=4;t++){let r=1.056*t,i=Math.abs(t)===4?2.69:3.087;n.shape(a,t%2?R:P,r,i+.093,e,.237,.146,.237),l(I,r,i+.021,e,.241,.027),l(F,r,i+.186,e,.056,.064),d(r,i-.104,e,.69,1.56,L,.123),e>-9&&t%2==0&&f(r,0,e,t===-4?.83:1.46,L,.084)}for(let e of[-1,1]){let t=e>0?-11:h;for(let n of[-7.5,-12.5,-17.5]){if(e<0&&n===-7.5)continue;let i=t+e*.42,a=3.5-g;u(n,a+.106,i,.133,.237,6,F),l(I,n,a+.128,i,.194,.023),d(n,a-.08,i,.78,1.88),r.push([V,n,a-.331,t+e*.018,.99,1.58,L,.162]),f(n,-g,i+e*.4,1.43)}}for(let e of[-25.8,-23.55,-21.3])d(e,2.615-g,-9.69,.97,1.76,0xff8957,.117),f(e,-g,-9.69,1.63,0xff7541,.105);for(let e of[-1,1])for(let[t,n]of[[1.21,2.52],[2.29,2.46],[3.81,2.53]]){let r=_+t*e,i=m+.01;for(let e of[-1,1])l(I,r,n+.248*e,i,.132,.02);d(r,n-.244,i,.66,1.52,0xff6026,.155)}}if(t===`pier`){function e(e,t,n){u(e,t-.015,n,.187,.194,8,F),l(F,e,t-.104,n,.191,.019),l(I,e,t+.276,n,.073,.051),d(e,t-.082,n,1.21,2.54,L,.207),f(e,0,n,1.88,L,.112)}for(let t=0;t<6;t++)e(-5.32,3.19,-12+(t+.5)*53/6+3.96);for(let t of[-1,1]){e(.15+t*4.48,3.03,36.24);let n=t*2.54,r=100.785;u(n,10.905,r,.12,.136,6),d(n,10.887,r,.94,2.17),f(n,8,r,1.61)}for(let e of[1.286,3.536,6.471])u(0,10.918,103+e,.12,.136,6),d(0,10.9,103+e,.92,2.24),f(0,8,103+e,1.55)}if(t===`westlake`){for(let e=0;e<4;e++){let t=-17.693+3.294*e;l(I,5.656,3.758,t,.224,.03),l(P,5.656,3.962,t,.069,.104),d(5.656,3.725,t,1.17,2.7),f(5.656,0,t,1.84)}for(let e of[8.19,9.41,10.73]){for(let t of[-1,1])n.box(F,e+t*.112,2.265,3.84,.029,.093,1.73);for(let t=-4;t<=4;t++)n.box(P,e,2.237,3.84+.19*t,.229,.022,.023);d(e,2.233,4.463,.692,1.21,L,.215)}for(let e=0;e<8;e++){let t=6.904+e*12.25,r=14.34;u(t,4.448,r,.213,.473,6),n.tube(I,t,4.592,r,.239,.048),d(t,4.025,r,1.48,2.82),f(t,0,r,2.47)}}if(t===`center`){D.forEach(({x:e,z:t},r)=>{let i=r%2?L:6938111;n.shape(a,P,e,5.05,t,.396,.212,.396),l(I,e,4.946,t,.4,.041),u(e,4.866,t,.149,1.07,4,F),d(e,4.321,t,1.32,3.18,i,.155),f(e,0,t,2.91,i,.119)});for(let e of[-1,1]){let t=-26+e*4.35;for(let e of[.36,4.67])n.box(I,87.927,e,t,.08,.062,.218);d(87.887,2.49,t,.59,2.18,8515071,.115),f(87.32,0,t,1.44,8515071)}for(let e of[1.5,4.5,7.5,10.5]){for(let t=-4;t<=4;t++)n.box(F,e+t*.317,3.292,-57.71,.034,.057,.353);d(e,3.28,-57.71,1.279,2.32,0xff9759),f(e,0,-57.71,1.92,0xff9759)}}let p=n.mesh(e);p.name=`Lamp guards and rolled brass edges`,p.material instanceof s&&(p.material.specular.setHex(9204066),p.material.shininess=48),M(e,r)}var P,F,I,L,R,z,B,V,H=e((()=>{c(),j(),v(),y(),b(),P=2504765,F=0x9a5935,I=0xe6a25a,L=0xffa252,R=1531994,z=1,B=2,V=3}));export{j as a,w as i,N as n,D as o,S as r,C as s,H as t};