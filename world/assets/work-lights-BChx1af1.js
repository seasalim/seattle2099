import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as t,Et as n,V as r,_ as i,b as a,ct as o,ft as s,r as c}from"./three-DD_OUfAr.js";import{D as l,E as u,_ as d,a as f,m as p,o as m,p as h,x as g}from"./bakery-site-CEk_doJT.js";import{a as _,i as v,t as y}from"./lower-route-DstL2arG.js";import{c as b,l as x,s as S}from"./junction-CXv-08WN.js";import{m as C,p as w}from"./analytics-DroZpjwM.js";function T(e,t,n){if(t=Math.min(k.north,Math.max(k.south,t)),n<k.west)return d(e,t,n);if(n>k.east)return f(e,t,n);for(let r of j){let i=t-r.x,a=n-r.z,o=i*i+a*a;if(o>=r.r*r.r)continue;if(!o)return;if(r===O){let r=t*M-n*N,i=t*N+n*M;if(r>=18.6&&Math.abs(i)<=2+Math.max(0,r-20)+1e-8)continue;if(Math.hypot(e.x,e.z)<O.r-1e-8){let a=Math.max(r,18.6),o=Math.min(2,Math.max(-2,i));if(e.x*M-e.z*N>=20){let e=Math.max(0,(r-20+Math.abs(i)-2)/2);a=20+e,o=Math.sign(i)*(2+e)}t=a*M+o*N,n=-a*N+o*M;continue}}let s=r.r/Math.sqrt(o);t=r.x+i*s,n=r.z+a*s}e.x=t,e.z=n}function E(){let e=0,t=-1;return{start(){t<0&&(t=0)},stop(){t=-1},reset(){e=0,t=-1},advance(n,r){return r||(e+=n),t>=0&&(t=t+n>=16?-1:t+n),{time:e,show:r&&t>=0?4*Math.floor(t/4):t}},get untilCue(){return 4-t%4},get playing(){return t>=0}}}var D,O,k,A,j,M,N,P=e((()=>{l(),g(),m(),D={x:48,z:-30,r:11},O={x:0,z:0,r:22.5},k={south:-32,north:85,west:p,east:40},A=[];for(let e of[-51,31])for(let t=-24;t<80;t+=16)A.push({x:t,z:e,r:1.3});for(let e of[28,44,60,76])A.push({x:e,z:2,r:1.3});j=[O,D,...A,...h],M=Math.cos(u),N=Math.sin(u)})),F,I=e((()=>{F=[-7.75,-11.73].flatMap((e,t)=>Array.from({length:9},(n,r)=>{let i=r-4,a=t===0&&Math.abs(i)===4?2.69:3.087+.045*Math.sin(r*11+t);return{j:i,x:i*1.056,y:a,z:e}}))}));function L(e,a){let s=new t({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
      }`}),c=new r(new n(2,2),s,a.length),l=new o,u=new i;a.forEach(([e,t,n,r,i,a,o,s],d)=>{c.setMatrixAt(d,l.makeScale(i,a,e).setPosition(t,n,r)),c.setColorAt(d,u.setHex(o).multiplyScalar(s))}),c.name=`Rain caught under the work lamps`,e.add(c)}function R(e,t){let n=new w,r=[],i=new a(1,1,1,12,1,!0),o=new a(.34,1,1,16),c=new a(1,1,1,5,1,!0),l=(e,t,r,a,o,s)=>n.shape(i,e,t,r,a,o,s,o);function u(e,t,r,i,a,o,s=z){for(let l=0;l<o;l++){let u=l*2*Math.PI/o;n.shape(c,s,e+Math.cos(u)*i,t-a/2,r+Math.sin(u)*i,.011,a,.011)}l(V,e,t-a,r,i+.008,.025)}function d(e,t,n,i,a,o=H,s=.17){r.push([W,e,t,n,i,a,o,s])}function f(e,t,n,i,a=H,o=.088){r.push([G,e,t+.012,n,i,i,a,o])}if(t===`street`){for(let{j:e,x:t,y:r,z:i}of F)n.shape(o,e%2?U:z,t,r+.093,i,.237,.146,.237),l(V,t,r+.021,i,.241,.027),l(B,t,r+.186,i,.056,.064),d(t,r-.104,i,.69,1.56,H,.123),i>-9&&e%2==0&&f(t,0,i,e===-4?.83:1.46,H,.084);for(let e of[-1,1]){let t=e>0?-11:_;for(let n of[-7.5,-12.5,-17.5]){if(e<0&&n===-7.5)continue;let i=t+e*.42,a=3.5-y;u(n,a+.106,i,.133,.237,6,B),l(V,n,a+.128,i,.194,.023),d(n,a-.08,i,.78,1.88),r.push([K,n,a-.331,t+e*.018,.99,1.58,H,.162]),f(n,-y,i+e*.4,1.43)}}for(let e of[-25.8,-23.55,-21.3])d(e,2.615-y,-9.69,.97,1.76,0xff8957,.117),f(e,-y,-9.69,1.63,0xff7541,.105);for(let e of[-1,1])for(let[t,n]of[[1.21,2.42],[2.29,2.36],[3.81,2.43]]){let r=b+t*e,i=x+.01;for(let e of[-1,1])l(V,r,n+.248*e,i,.132,.02);d(r,n-.244,i,.66,1.52,0xff6026,.155)}}if(t===`pier`){function e(e,t,n){u(e,t-.015,n,.187,.194,8,B),l(B,e,t-.104,n,.191,.019),l(V,e,t+.276,n,.073,.051),d(e,t-.082,n,1.21,2.54,H,.207),f(e,0,n,1.88,H,.112)}for(let t=0;t<6;t++)e(-5.32,3.19,-12+(t+.5)*53/6+3.96);for(let t of[-1,1]){e(.15+t*4.48,3.03,36.24);let n=t*2.54,r=100.785;u(n,10.905,r,.12,.136,6),d(n,10.887,r,.94,2.17),f(n,8,r,1.61)}for(let e of[1.286,3.536,6.471])u(0,10.918,103+e,.12,.136,6),d(0,10.9,103+e,.92,2.24),f(0,8,103+e,1.55)}if(t===`westlake`){for(let e=0;e<4;e++){let t=-17.693+3.294*e;l(V,5.656,3.758,t,.224,.03),l(z,5.656,3.962,t,.069,.104),d(5.656,3.725,t,1.17,2.7),f(5.656,0,t,1.84)}for(let e of[8.19,9.41,10.73]){for(let t of[-1,1])n.box(B,e+t*.112,2.265,3.84,.029,.093,1.73);for(let t=-4;t<=4;t++)n.box(z,e,2.237,3.84+.19*t,.229,.022,.023);d(e,2.233,4.463,.692,1.21,H,.215)}for(let e=0;e<8;e++){let t=6.904+e*12.25,r=14.34;u(t,4.448,r,.213,.473,6),n.tube(V,t,4.592,r,.239,.048),d(t,4.025,r,1.48,2.82),f(t,0,r,2.47)}}if(t===`center`){A.forEach(({x:e,z:t},r)=>{let i=r%2?H:6938111;n.shape(o,z,e,5.05,t,.396,.212,.396),l(V,e,4.946,t,.4,.041),u(e,4.866,t,.149,1.07,4,B),d(e,4.321,t,1.32,3.18,i,.155),f(e,0,t,2.91,i,.119)});for(let e of[-1,1]){let t=-26+e*4.35;for(let e of[.36,4.67])n.box(V,87.927,e,t,.08,.062,.218);d(87.887,2.49,t,.59,2.18,8515071,.115),f(87.32,0,t,1.44,8515071)}for(let e of[1.5,4.5,7.5,10.5]){for(let t=-4;t<=4;t++)n.box(B,e+t*.317,3.292,-57.71,.034,.057,.353);d(e,3.28,-57.71,1.279,2.32,0xff9759),f(e,0,-57.71,1.92,0xff9759)}}let p=n.mesh(e);p.name=`Lamp guards and rolled brass edges`,p.material instanceof s&&(p.material.specular.setHex(9204066),p.material.shininess=48),L(e,r)}var z,B,V,H,U,W,G,K,q=e((()=>{c(),P(),v(),S(),C(),I(),z=2504765,B=0x9a5935,V=0xe6a25a,H=0xffa252,U=1531994,W=1,G=2,K=3}));export{T as a,A as c,I as i,E as l,R as n,D as o,F as r,P as s,q as t};