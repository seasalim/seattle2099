import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Et as t,M as n,Rt as r,Zt as i,lt as a,ot as o,r as s,tn as c}from"./three-BBSJ8Kjo.js";import{a as l,i as u,o as d,t as f}from"./ad-light-gghnbFyy.js";import{o as p,s as m}from"./tower-lots-Dq0U6i4V.js";function h(e){return e%6?g:_}var g,_,v,y=e((()=>{g=2591743,_=7793663,v=0xd3f5ff}));function b(e,t){return t.set(C*Math.sin(e),S.y-C*Math.cos(e),S.z)}function x(){let e=0,t=0,n=-1,r=!1,i=new c,a=new c;function s(){e=t=0,n=-1,r=!1}function l(e,t,r){n>=0||(e.x=o.clamp(t,-5.7,6.25),e.z=o.clamp(r,-20,36))}function u(e){return n<0&&t===0&&Math.abs(e.x)<2.4&&e.z<-15.7}function d(e,t){return u(e)?(a.copy(e),n=t?D/2:0,r=t,!0):!1}function f(e){n<0||(e.copy(a),n=-1,r=!1)}function p(a,o,s){let c=e*T;if(n>=0){r=s,r||(n+=o);let e=n/D;if(e>=1)f(a);else{let t=w*O(e,0,1);b(t,i),a.copy(i),a.y-=1.06,a.z-=.55,c+=t}}else s?t=0:(t>0||a.z>-5)&&(t+=o/E,t>=1&&(e=(e+1)%42,t=0)),c=(e+O(t,0,1))*T;return c}return{reset:s,constrain:l,board:d,leave:f,ready:u,advance:p,get aboard(){return n>=0},get moving(){return n>=0&&!r}}}var S,C,w,T,E,D,O,k=e((()=>{s(),S=new c(0,27.2,-25),C=24.6,w=2*Math.PI,T=w/42,E=4,D=64,O=o.smoothstep}));function A(e){let o=new i(0),s=f(e,o,2681343,9.8,14);s.scale.x=1.65,s.position.y=20.55;let c=[];for(let e=0;e<3;e++){let r=new t(2,2,56,5),i=r.getAttribute(`position`);for(let t=0;t<i.count;t++){let n=i.getX(t),r=i.getY(t),a=1-n*n,o=n*2.2+e*.31,s=2.14*Math.sin(n*3.6)+1.84*n;i.setXYZ(t,13*n+e*.79+r*.67,3.8+s-e*2.1+r*.79*(.14+a),3.6*Math.cos(o)+r*1.3*Math.sin(o)-e*1.2)}r.setAttribute(`band`,new n(new Float32Array(i.count).fill(e),1)),c.push(r)}let l=new a(m(c),new r({uniforms:{seconds:o},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      attribute float band;
      uniform float seconds;
      varying vec2 st;
      varying float level;
      void main(){
        st=uv;
        level=band;
        vec3 p=position;
        float wave=seconds*.94+position.x*.33-band*.62;
        p.z+=1.04*sin(wave);
        p.y+=.48*cos(wave);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float level;
      varying vec2 st;
      uniform float seconds;
      void main(){
        float edge=smoothstep(.29,.48,abs(st.y-.5));
        float shine=pow(.5+.5*cos(7.*st.x+seconds*1.17-level*.78),8.);
        vec3 ink=mix(vec3(.15,1.,.92),vec3(.07,.21,.98),level*.47);
        gl_FragColor=vec4(ink+edge*.32+shine*.5,.88);
      }`}));return l.name=`Tideline · crest`,l.position.set(-.85,28.1,0),e.add(l),d(e,`TIDELINE`,35,22.08,0),e=>{o.value=e}}var j=e((()=>{s(),p(),l(),u()}));export{k as a,_ as c,g as d,h as f,b as i,y as l,A as n,C as o,S as r,x as s,j as t,v as u};