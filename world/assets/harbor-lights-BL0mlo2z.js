import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Et as t,V as n,_ as r,ct as i,r as a,z as o,zt as s}from"./three-C7MuTKpE.js";var c,l=e((()=>{c=`// Soft scatter in wet air, a horizontal streak and an incomplete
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
`}));function u(e,t){return t<4.4&&e<x(t)?-2.15*b(t):0}function d(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function f(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,x(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=d(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var p,m,h,g,_,v,y,b,x,S=e((()=>{p=2.15,m=4.4,h=-6.1,g=-6.74,_=-5.08,v=-3.59,y=[[-26.52,7.06,-1],[-32.43,6.39,1],[-34.91,8.255,-1],[-37.975,3.698,1]],b=e=>Math.max(0,Math.min(1,(m-e)/10.5)),x=e=>v+-1.4900000000000002*b(e)})),C,w=e((()=>{a(),l(),C=class{lamps=[];directions=new Map;headlamp(e,t,n,r,i,a,o){this.directions.set(this.lamps.length,[a,o]),this.add(e,t,n,r,i)}add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let a=new s({transparent:!0,blending:2,depthWrite:!1,defines:{HEADLAMPS:this.directions.size>0},vertexShader:`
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
          ${c}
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
      `}),l=new t(2,2);if(this.directions.size){let e=new o(new Float32Array(2*this.lamps.length),2);this.directions.forEach(([t,n],r)=>e.setXY(r,t,n)),l.setAttribute(`axis`,e)}let u=new n(l,a,this.lamps.length),d=new i,f=new r;this.lamps.forEach(([e,t,n,r,i,a],o)=>{u.setMatrixAt(o,d.makeScale(i*a,i,1).setPosition(e,t,n)),u.setColorAt(o,f.setHex(r))}),e.add(u)}}}));export{_ as a,m as c,b as d,v as f,c as g,l as h,u as i,f as l,y as m,w as n,S as o,x as p,p as r,h as s,C as t,g as u};