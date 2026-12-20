import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{$ as t,C as n,Et as r,Ft as i,Pt as a,S as o,V as s,_ as c,ct as l,et as u,j as d,r as f,z as p,zt as m}from"./three-wF71lUfW.js";var h,g=e((()=>{h=`// Soft scatter in wet air, a horizontal streak and an incomplete
// amber rim around the strongest approach lights. One unit across.
vec3 lensHalo(vec2 local, vec3 tint, float ring) {
  float r=length(local)*2.;
  float core=exp2(-r*r*170.);
  float mist=exp2(-r*6.)*(1.-smoothstep(.63,1.,r));
  float ray=exp2(-abs(local.y)*114.-abs(local.x)*8.)*(1.-smoothstep(.32,.5,abs(local.x)));
  float rim=abs(r-.565);
  float arc=ring*exp2(-rim*rim*327.)*(.64+.36*sin(8.*local.y-3.*local.x));
  vec3 warm=mix(tint,tint*vec3(1.,.39,.29),.67);
  vec3 flare=(.63*mist+(.09+.22*ring)*ray)*tint+(.157*arc+(.135+.31*ring)*mist)*warm;
  // The white core fades with the beam as a reflector turns away.
  float power=max(tint.r,max(tint.g,tint.b));
  flare+=core*(.54*tint+power*vec3(.34,.24,.16));
  return flare;
}
`})),_,v=e((()=>{f(),g(),_=class{lamps=[];directions=new Map;headlamp(e,t,n,r,i,a,o){this.directions.set(this.lamps.length,[a,o]),this.add(e,t,n,r,i)}add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new m({transparent:!0,blending:2,depthWrite:!1,defines:{HEADLAMPS:this.directions.size>0},vertexShader:`
        #ifdef HEADLAMPS
          attribute vec2 axis;
          varying float head;
        #endif
        varying vec2 q;
        varying vec3 shade;
        void main(){
          q=position.xy;
          vec4 p=modelViewMatrix*instanceMatrix[3];
          shade=instanceColor;
          #ifdef HEADLAMPS
            head=dot(axis,axis);
            if(head>.5){
              vec3 ray=mat3(modelViewMatrix)*vec3(axis.x,0.,axis.y);
              float f=dot(normalize(ray),-p.xyz/max(.001,length(p.xyz)));
              shade*=.15+.85*smoothstep(.15,.94,f);
            }
          #endif
          p.xy+=q*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
          gl_Position=projectionMatrix*p;
        }
      `,fragmentShader:`
        #ifdef HEADLAMPS
          varying float head;
          ${h}
        #endif
        varying vec2 q;
        varying vec3 shade;
        void main(){
          #ifdef HEADLAMPS
            if(head>.5){
              gl_FragColor=vec4(lensHalo(.5*q,shade,.42),1.);
              return;
            }
          #endif
          float r=dot(q,q);
          float glow=.41*exp(-5.*r)+1.3*exp(-56.*r);
          gl_FragColor=vec4(shade,glow*(1.-smoothstep(.7,1.,r)));
        }
      `}),n=new r(2,2);if(this.directions.size){let e=new p(new Float32Array(2*this.lamps.length),2);this.directions.forEach(([t,n],r)=>e.setXY(r,t,n)),n.setAttribute(`axis`,e)}let i=new s(n,t,this.lamps.length),a=new l,o=new c;return this.lamps.forEach(([e,t,n,r,s,c],l)=>{i.setMatrixAt(l,a.makeScale(s*c,s,1).setPosition(e,t,n)),i.setColorAt(l,o.setHex(r))}),e.add(i),i}}}));function y(){let e=2099,n=new Uint8Array(65536);for(let t=0;t<n.length;++t)e=Math.imul(1664525,e)+0x3c6ef35f|0,n[t]=e>>>24;let r=new o(n,256,256,a);return r.wrapS=r.wrapT=i,r.magFilter=t,r.minFilter=u,r.generateMipmaps=!0,r.needsUpdate=!0,r}var b=e((()=>{f()}));function x(){return C.clone()}function S(e){for(let t of[`normal`,`color`,`room`]){let r=e.getAttribute(t);if(!r)continue;let{array:i,itemSize:a}=r,o=new d(i.length,a);for(let e=0;e<i.length;e++)o.array[e]=n.toHalfFloat(i[e]);e.setAttribute(t,o)}}var C,w=e((()=>{f(),b(),C=y()}));function T(e,t){return t<4.4&&e<I(t)?-2.15*F(t):0}function E(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function D(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,I(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=E(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var O,k,A,j,M,N,P,F,I,L=e((()=>{O=2.15,k=4.4,A=-6.1,j=-6.74,M=-5.08,N=-3.59,P=[[-26.52,7.06,-1],[-32.43,6.39,1],[-34.91,8.255,-1],[-37.975,3.698,1]],F=e=>Math.max(0,Math.min(1,(k-e)/10.5)),I=e=>N+-1.4900000000000002*F(e)}));export{y as _,A as a,g as b,j as c,I as d,P as f,b as g,S as h,L as i,F as l,w as m,T as n,k as o,x as p,M as r,D as s,O as t,N as u,_ as v,h as x,v as y};