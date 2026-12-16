import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Lt as t,Tt as n,Xt as r,at as i,ct as a,en as o,j as s,r as c}from"./three-BftFOo3i.js";import{c as l,l as u}from"./tower-lots-CRWnWtWX.js";import{a as d,i as f,o as p,t as m}from"./ad-light-DSkuTZby.js";function h(e,t){return t.set(v*Math.sin(e),_.y-v*Math.cos(e),_.z)}function g(){let e=0,t=0,n=-1,r=!1,a=new o,s=new o;function c(){e=t=0,n=-1,r=!1}function l(e,t,r){n>=0||(e.x=i.clamp(t,-5.7,6.25),e.z=i.clamp(r,-20,36))}function u(e){return n<0&&t===0&&Math.abs(e.x)<2.4&&e.z<-15.7}function d(e,t){return u(e)?(s.copy(e),n=t?S/2:0,r=t,!0):!1}function f(e){n<0||(e.copy(s),n=-1,r=!1)}function p(i,o,s){let c=e*b;if(n>=0){r=s,r||(n+=o);let e=n/S;if(e>=1)f(i);else{let t=y*C(e,0,1);h(t,a),i.copy(a),i.y-=1.06,i.z-=.55,c+=t}}else s?t=0:(t>0||i.z>-5)&&(t+=o/x,t>=1&&(e=(e+1)%42,t=0)),c=(e+C(t,0,1))*b;return c}return{reset:c,constrain:l,board:d,leave:f,ready:u,advance:p,get aboard(){return n>=0},get moving(){return n>=0&&!r}}}var _,v,y,b,x,S,C,w=e((()=>{c(),_=new o(0,27.2,-25),v=24.6,y=2*Math.PI,b=y/42,x=4,S=64,C=i.smoothstep}));function T(e){let i=new r(0),o=m(e,i,2681343,9.8,14);o.scale.x=1.65,o.position.y=20.55;let c=[];for(let e=0;e<3;e++){let t=new n(2,2,56,5),r=t.getAttribute(`position`);for(let t=0;t<r.count;t++){let n=r.getX(t),i=r.getY(t),a=1-n*n,o=n*2.2+e*.31,s=2.14*Math.sin(n*3.6)+1.84*n;r.setXYZ(t,13*n+e*.79+i*.67,3.8+s-e*2.1+i*.79*(.14+a),3.6*Math.cos(o)+i*1.3*Math.sin(o)-e*1.2)}t.setAttribute(`band`,new s(new Float32Array(r.count).fill(e),1)),c.push(t)}let l=new a(u(c),new t({uniforms:{seconds:i},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
      }`}));return l.name=`Tideline · crest`,l.position.set(-.85,28.1,0),e.add(l),p(e,`TIDELINE`,35,22.08,0),e=>{i.value=e}}var E=e((()=>{c(),l(),d(),f()}));function D(e){return e%6?O:k}var O,k,A,j=e((()=>{O=2591743,k=7793663,A=0xd3f5ff}));export{D as a,_ as c,v as d,g as f,O as i,h as l,j as n,E as o,A as r,T as s,k as t,w as u};