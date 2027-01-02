import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as t,Et as n,M as r,en as i,in as a,lt as o,ot as s,r as c}from"./three-DD_OUfAr.js";import{a as l,i as u,o as d,t as f}from"./ad-light-DEcF6dXD.js";import{c as p,l as m}from"./tower-lots-YiQ355TR.js";function h(e){return e%6?g:_}var g,_,v,y=e((()=>{g=2591743,_=7793663,v=0xd3f5ff}));function b(e,t){return t.set(C*Math.sin(e),S.y-C*Math.cos(e),S.z)}function x(e){let t=0,n=0,r=-1,i=!1,o=new a,c=new a,l=new a(0,-1.06,-.55),u=new a,d=!1;function f(){t=n=0,r=-1,i=!1}function p(e,t,n){r>=0||(e.x=s.clamp(t,-5.7,6.25),e.z=s.clamp(n,-20,36))}function m(e){return r<0&&n===0&&Math.abs(e.x)<2.4&&e.z<-15.7}function h(t,n,a){return m(t)?(c.copy(t),u.copy(a??l),d=!!a,r=n?D/2:0,i=n,i&&e?.(),!0):!1}function g(e){r<0||(e.copy(c),r=-1,i=!1)}function _(a,s,c,l=!1){let f=t*T;if(r>=0){if(i=c,!i){let t=r<D/2;r+=s,t&&r>=D/2&&e?.()}l&&(r%=D);let t=r/D;if(t>=1||i&&d&&!l)g(a);else{let e=w*O(t,0,1);b(e,o),a.addVectors(o,u),f+=e}}else c?n=0:(n>0||a.z>-5)&&(n+=s/E,n>=1&&(t=(t+1)%42,n=0)),f=(t+O(n,0,1))*T;return f}return{reset:f,constrain:p,board:h,leave:g,ready:m,advance:_,get aboard(){return r>=0},get moving(){return r>=0&&!i},get cabin(){return r<0?void 0:o}}}var S,C,w,T,E,D,O,k=e((()=>{c(),S=new a(0,27.2,-25),C=24.6,w=2*Math.PI,T=w/42,E=4,D=64,O=s.smoothstep}));function A(e){let a=new i(0),s=f(e,a,2681343,9.8,14);s.scale.x=1.65,s.position.y=20.55;let c=[];for(let e=0;e<3;e++){let t=new n(2,2,56,5),i=t.getAttribute(`position`);for(let t=0;t<i.count;t++){let n=i.getX(t),r=i.getY(t),a=1-n*n,o=n*2.2+e*.31,s=2.14*Math.sin(n*3.6)+1.84*n;i.setXYZ(t,13*n+e*.79+r*.67,3.8+s-e*2.1+r*.79*(.14+a),3.6*Math.cos(o)+r*1.3*Math.sin(o)-e*1.2)}t.setAttribute(`band`,new r(new Float32Array(i.count).fill(e),1)),c.push(t)}let l=new o(m(c),new t({uniforms:{seconds:a},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
      }`}));return l.name=`Tideline · crest`,l.position.set(-.85,28.1,0),e.add(l),d(e,`TIDELINE`,35,22.08,0),e=>{a.value=e}}var j=e((()=>{c(),p(),l(),u()}));export{k as a,_ as c,g as d,h as f,b as i,y as l,A as n,C as o,S as r,x as s,j as t,v as u};