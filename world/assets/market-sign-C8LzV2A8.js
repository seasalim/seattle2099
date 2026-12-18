import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{n as t,t as n}from"./noise-9lf8yUU9.js";import{B as r,Et as i,F as a,It as o,Rt as s,Ut as c,V as l,Zt as u,b as d,c as f,ct as p,f as m,jt as h,lt as g,mt as _,r as v,tn as y,ut as b,z as x}from"./three-BBSJ8Kjo.js";import{m as S,p as C}from"./journey-Cfy38cC3.js";import{D as w,w as T}from"./shoppers-CFJSF5Mu.js";function E(e,n){let a=[],o=[];function l(e,t,n,r,i,s,c){for(let l=0;l<c;l++){let u=o.length*.63,d=2*(l+.5)/c-1;a.push(e+r*d,t,n+r*.45*Math.sin(u)),o.push(i,s,u,.85+.13*Math.cos(u))}}for(let e of[-1,1])l(e*1.42,1.638,-12.62,.22,1.04,.86,7);for(let e of n)l(e,1.15,-10.16,.094,.68,.62,4);let d=a.length/3;l(0,.202,0,.146,.58,.56,5);let f=new i(1,1,1,16),p=new r;p.setAttribute(`position`,f.getAttribute(`position`)),p.setIndex(f.index),p.setAttribute(`origin`,new x(new Float32Array(a),3)),p.setAttribute(`profile`,new x(new Float32Array(o),4)),p.instanceCount=d,p.boundingSphere=new c(new y(0,1.7,-11.35),5.6);let m=new u(0),h=new u(new y),_=new s({transparent:!0,depthWrite:!1,uniforms:{seconds:m,serving:h,grain:{value:t()}},defines:{FIXED_STRANDS:d},vertexShader:`
      uniform float seconds;
      uniform vec3 serving;
      attribute vec3 origin;
      attribute vec4 profile;
      varying vec2 local;
      varying vec2 drift;
      varying float opacity;

      void main(){
        float height = position.y + .5;
        float phase = profile.z;
        float age = height - seconds * (.38 + .12 * profile.w);
        float wave = age * 7. + phase;
        float swell = .5 + .5 * sin(wave);
        vec3 p = origin;
        if (gl_InstanceID >= FIXED_STRANDS) p += serving;
        p.y += height * profile.x * profile.w;
        p.xz += profile.x * height * vec2(
          .16 * sin(wave + sin(phase)) + .088 * cos(age * 3.),
          .109 * cos(wave * .84 - phase)
        );
        vec4 eye = modelViewMatrix * vec4(p,1.);
        float width = profile.x * (.255 + .67 * height + .13 * swell);
        eye.x += position.x * width;
        gl_Position = projectionMatrix * eye;
        local = vec2(position.x * 2., height);
        drift = vec2(phase * 23. + local.x * 1.7, age * 7.);
        opacity = profile.y * (.64 + .36 * swell);
      }
    `,fragmentShader:`
      uniform sampler2D grain;
      varying vec2 local;
      varying vec2 drift;
      varying float opacity;

      void main(){
        float grainA = texture2D(grain, drift / 256.).r;
        float grainB = texture2D(grain, (drift.yx * 2.61 + grainA) / 256.).r;
        float density = .69 * grainA + .31 * grainB;
        float curl = local.x + (grainA - .5) * .48;
        float edge = 1. - smoothstep(.0,.84,abs(curl));
        float rise = smoothstep(.0,.09,local.y) * (1. - smoothstep(.45,1.,local.y));
        float alpha = opacity * rise * edge * (.16+.84*smoothstep(.18,.77,density));
        vec3 light = mix(vec3(1.,.84,.69),vec3(1.,.995,.94),density);
        gl_FragColor = vec4(light,alpha);
      }
    `}),v=new g(p,_);return v.name=`kitchen-steam`,e.add(v),(e,t)=>{m.value=e,h.value.copy(t.position),p.instanceCount=t.visible?a.length/3:d}}var D=e((()=>{v(),n()}));function O(e,t=!1){let n=new a;n.name=`Public Market Center`,n.position.fromArray(S.clockFrame),n.rotation.y=T,e.add(n);let r=[],s=[],c=new y(0,1,0);function u(e,t,n,i,a,o=-.24,l=!1){let u=new y(n-e,i-t,0),d=new y(a,u.length()+a*.42,a),f=new h().setFromUnitVectors(c,u.normalize()),m=new y((e+n)/2,(t+i)/2,o);(l?s:r).push(new p().compose(m,f,d))}for(let e=0;e<=8;e++){let t=(e-4)*1.16;if(u(t,-3.05,t,2.28,.074),e===8)break;for(let e of[-2.2,-.72,.76])u(t,e,t+1.16,e+1.48,.036),u(t,e+1.48,t+1.16,e,.036)}for(let e of[-2.2,-.72,.76,2.24])u(-4.7,e,4.7,e,.09);let v=document.createElement(`canvas`);v.width=1536,v.height=768;let x=v.getContext(`2d`);x.translate(768,384),x.scale(128,-128),x.lineJoin=x.lineCap=`round`,x.beginPath();function C(e,t,n,r,i=.072){u(e,t,n,r,i,0,!0),x.moveTo(e,t),x.lineTo(n,r)}for(let[e,t]of[`PUBLIC`,`MARKET`,`CENTER`].entries()){let n=2.02-e*1.48;for(let[e,r]of[...t].entries()){let t=-4.48+e*1.02-(r===`I`?.14:0);for(let e of k[r])for(let r=2;r<e.length;r+=2)C(t+e[r-2]*.108,n-e[r-1]*.11,t+e[r]*.108,n-e[r+1]*.11)}}let w=3.06,E=new g(new d(1.55,1.55,.17,64),new b({color:2690581}));E.rotation.x=Math.PI/2,E.position.set(w,0,-.12),n.add(E);for(let e=0;e<60;e++){let t=e*Math.PI/30,n=(e+1)*Math.PI/30,r=(e,t)=>w+Math.sin(e)*t,i=(e,t)=>Math.cos(e)*t;C(r(t,1.51),i(t,1.51),r(n,1.51),i(n,1.51),.047),e%5&&C(r(t,1.35),i(t,1.35),r(t,1.4),i(t,1.4),.025)}if(t)for(let e of[.78,1.06]){let t=new g(new f(.072,e,.053).translate(0,e/2,0),new b({color:0xffcd86,fog:!1}));t.name=e<1?`Market hours`:`Market minutes`,t.position.set(w,0,.023),n.add(t)}else for(let[e,t]of[[-.105,.78],[-1.257,1.06]])C(w,0,w+t*Math.sin(e),t*Math.cos(e));function D(e,t){let r=new l(new f,t,e.length);e.forEach((e,t)=>r.setMatrixAt(t,e)),n.add(r)}D(r,new _({color:4465961,roughness:.52})),D(s,new b({color:0xff4b2c,fog:!1}));for(let[e,t]of[[.2,58],[.065,21],[.04,7]])x.shadowColor=`#ff0b01`,x.shadowBlur=t,x.strokeStyle=`#ff1706`,x.lineWidth=e,x.stroke();x.shadowBlur=0,x.lineWidth=.032,x.strokeStyle=`#fff6cc`,x.stroke(),x.scale(1,-1),x.shadowBlur=10,x.fillStyle=`#ffce94`,x.font=`bold .32px Arial`,x.textBaseline=`middle`,x.textAlign=`center`;for(let e=1;e<=12;e++){let t=e*Math.PI/6;x.fillText(String(e),w+Math.sin(t)*1.22,-Math.cos(t)*1.22)}let O=new m(v);O.colorSpace=o;let A=new g(new i(12,6),new b({map:O,fog:!1,transparent:!0,depthWrite:!1,blending:2}));A.position.z=.05,n.add(A)}var k,A=e((()=>{C(),w(),v(),k={P:[[0,10,0,0,4,0,5.5,.7,6,2,6,3,5.5,4.3,4,5,0,5]],U:[[0,0,0,8,.6,9.3,2,10,4,10,5.4,9.3,6,8,6,0]],B:[[0,10,0,0,4,0,5.5,.7,6,2.5,5.5,4,4,4.8,0,4.8],[4,4.8,5.6,5.7,6,7.2,5.7,9,4,10,0,10]],L:[[0,0,0,10,6,10]],I:[[3,0,3,10]],C:[[6,1,5,0,2,0,.6,.7,0,2.4,0,7.6,.6,9.3,2,10,5,10,6,9]],M:[[0,10,0,0,3,5.8,6,0,6,10]],A:[[0,10,2.6,0,3.4,0,6,10],[1.1,6.6,4.9,6.6]],R:[[0,10,0,0,4,0,5.5,.7,6,2,6,3,5.5,4.3,4,5,0,5],[3,5,6,10]],K:[[0,0,0,10],[6,0,0,6],[2,4,6,10]],E:[[6,0,0,0,0,10,6,10],[0,4.8,5,4.8]],T:[[0,0,6,0],[3,0,3,10]],N:[[0,10,0,0,6,10,6,0]]}}));export{E as i,O as n,D as r,A as t};