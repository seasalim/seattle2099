import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Et as t,It as n,Rt as r,_ as i,b as a,f as o,lt as s,r as c}from"./three-BBSJ8Kjo.js";function l(e,i,a,c,l){let[d,f,p]=u[i],m=document.createElement(`canvas`);m.width=768,m.height=256;let h=m.getContext(`2d`),g=i===`VEYRA`||i===`HELIX`||i===`TIDELINE`;function _(){h.save(),h.translate(48,41);for(let e of p){h.beginPath();for(let t=0;t<e.length;t+=2)h.lineTo(e[t],e[t+1]);h.closePath(),h.fill()}if(i===`SUNBREAK`){h.translate(50,73),h.beginPath(),h.arc(0,0,29,Math.PI,Math.PI*2),h.fill(),h.fillRect(-48,5,96,6),h.fillRect(-31,16,62,4);for(let e=0;e<15;e++)h.fillRect(-55,-2,20,5),h.rotate(Math.PI/14)}h.restore(),h.font=`900 128px Arial, sans-serif`,h.textAlign=`center`,h.save(),h.translate(442,136);let e=h.measureText(i).width;h.transform(544/e,0,g?-.19:0,1,g?-10:0,0),h.fillText(i,0,0),h.restore(),h.font=`bold 47px Arial, sans-serif`,h.fillText(d.toUpperCase(),384,204,668)}h.shadowColor=f,h.fillStyle=f,h.shadowBlur=24,_(),h.shadowBlur=6,h.fillStyle=`#fff8f0`,h.globalAlpha=.4,_();let v=new o(m);v.colorSpace=n,v.anisotropy=4;let y=new s(new t(a,a/3),new r({uniforms:{ink:{value:v}},transparent:!0,depthWrite:!1,side:i===`TIDELINE`?2:0,forceSinglePass:!0,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        uniform sampler2D ink;
        void main(){
          vec2 p=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
          vec4 light=texture2D(ink,p);
          float aa=1.-smoothstep(.26,.6,fwidth(p.y)*68.);
          light.rgb*=.93+.09*aa*cos(p.y*427.);
          gl_FragColor=light;
        }`}));return y.name=i+` · `+d,y.position.set(0,c,l),y.renderOrder=3,e.add(y),y}var u,d=e((()=>{c(),u={MEMORA:[`Your past. Billed monthly.`,`#66ffe1`,[[1,27,50,5,99,27,50,49],[1,49,16,43,50,58,84,43,99,49,50,72],[1,71,16,65,50,81,84,65,99,71,50,94]]],VEYRA:[`Never forget a face.`,`#ffae43`,[[0,12,24,12,57,68,45,89],[40,12,100,12,56,89,44,68,66,31,51,31]]],SOMNA:[`Eight hours in one.`,`#ff6684`,[[0,37,27,10,100,10,79,31,34,31,27,38,78,38,97,54,48,54,16,54],[100,63,73,90,0,90,21,69,66,69,73,62,22,62,3,46,52,46,84,46]]],SUNBREAK:[`Your first 15 seconds free.`,`#ff7541`,[]],CIVIS:[`One ID. Every door.`,`#54f6ff`,[[93,6,74,26,39,26,23,42,23,60,39,76,74,76,93,96,29,96,2,69,2,33,29,6],[100,36,83,52,47,52,62,36],[83,60,67,74,38,59]]],HELIX:[`Better by birth.`,`#98a3ff`,[[9,5,36,5,72,95,45,95],[50,5,77,5,92,43,65,43],[0,55,27,55,40,95,13,95]]],TIDELINE:[`Home before curfew.`,`#5bf0ff`,[[0,14,100,14,87,33,60,33,43,91,18,91,35,33,0,33],[65,44,97,44,83,61,60,61]]]}}));function f(e,t,n,i){let a=t.mesh(e,!0);return a.material=new r({vertexColors:!0,transparent:!0,uniforms:{seconds:n,spacing:{value:i}},vertexShader:`
      varying vec3 ink;
      varying float rim;
      varying float height;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        ink=color;
        rim=1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-p.xyz)));
        height=(modelMatrix*vec4(position,1.)).y;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 ink;
      varying float rim;
      varying float height;
      uniform float seconds,spacing;
      void main(){
        float y=height/spacing;
        float aa=1.-smoothstep(.16,.51,fwidth(y));
        float bars=1.+.18*aa*cos(y*6.283+seconds*1.3);
        float pass=pow(.5+.5*cos(y*.13-seconds*1.81),26.);
        vec3 lamp=ink*(.85+.57*rim+.36*pass)+sqrt(ink)*(.11+.43*rim*rim);
        gl_FragColor=vec4(lamp*bars,.84+.12*rim);
      }`}),a}function p(e,n,a,o){let c=new s(new t(n,n),new r({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:new i(a)}},vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform vec3 tint;
      void main(){
        float falloff=1.-smoothstep(.04,1.,dot(p,p));
        gl_FragColor=vec4(tint,.34*falloff*falloff);
      }`}));return c.position.z=o,e.add(c),c}function m(e,t,n,o,c){let l=new s(new a(o,.16*o,c,40,1,!0),new r({uniforms:{seconds:t,tint:{value:new i(n)}},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`varying vec2 p;
        void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        varying vec2 p;
        uniform vec3 tint;
        uniform float seconds;
        void main(){
          float fan=pow(.5+.5*cos(p.x*119.38+seconds*.8),17.);
          float scan=pow(.5+.5*cos(p.y*28.-seconds*2.),10.);
          float fade=1.-smoothstep(0.,1.,p.y);
          gl_FragColor=vec4(tint,(.11+.27*fan+.12*scan)*fade*fade);
        }`}));return e.add(l),l}var h=e((()=>{c()}));export{d as a,h as i,p as n,l as o,f as r,m as t};