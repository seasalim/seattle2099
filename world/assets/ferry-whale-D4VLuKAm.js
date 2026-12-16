import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Ft as t,Zt as n,b as r,l as i,m as a,ot as o,qt as s,r as c,rt as l}from"./three-CaKheRYx.js";import{a as u,i as d}from"./skyline-DCDSe35D.js";import{n as f,t as p}from"./ParametricGeometry-IiIIVbeW.js";function m(e,t){return t.set(_*Math.sin(e),g.y-_*Math.cos(e),g.z)}function h(){let e=0,t=0,r=-1,i=!1,a=new n,o=new n;function s(){e=t=0,r=-1,i=!1}function c(e,t,n){r>=0||(e.x=l.clamp(t,-5.7,6.25),e.z=l.clamp(n,-20,36))}function u(e){return r<0&&t===0&&Math.abs(e.x)<2.4&&e.z<-15.7}function d(e,t){return u(e)?(o.copy(e),r=t?x/2:0,i=t,!0):!1}function f(e){r<0||(e.copy(o),r=-1,i=!1)}function p(n,o,s){let c=e*y;if(r>=0){i=s,i||(r+=o);let e=r/x;if(e>=1)f(n);else{let t=v*S(e,0,1);m(t,a),n.copy(a),n.y-=1.06,n.z-=.55,c+=t}}else s?t=0:(t>0||n.z>-5)&&(t+=o/b,t>=1&&(e=(e+1)%42,t=0)),c=(e+S(t,0,1))*y;return c}return{reset:s,constrain:c,board:d,leave:f,ready:u,advance:p,get aboard(){return r>=0},get moving(){return r>=0&&!i}}}var g,_,v,y,b,x,S,C=e((()=>{c(),g=new n(0,27.2,-25),_=24.6,v=2*Math.PI,y=v/42,b=4,x=64,S=l.smoothstep})),w,T=e((()=>{w=`uniform float seconds;
varying float kind;
varying vec3 local;
varying vec2 st;
varying float facing;

float lightLine(float a,float width){
  return 1.-smoothstep(width,width+max(.01,fwidth(a)),abs(a));
}
void main(){
  float rim=pow(max(0.,1.-facing),1.7);
  vec3 ice=vec3(.49,1.,1.);
  vec3 color=mix(vec3(.18,.14,.87),vec3(.01,.77,1.),smoothstep(-2.,3.,local.y));
  float x=local.x, y=local.y;
  if(kind<.5){
    if(!gl_FrontFacing)discard;
    // The jaw curves up towards the eye. Throat grooves follow the belly.
    float jaw=.57-1.35*smoothstep(-15.8,-11.,x)+.53*smoothstep(-10.,-8.4,x);
    float throat=(1.-smoothstep(-.2,.05,y-jaw))*(1.-smoothstep(-7.,1.,x));
    float pleat=lightLine(sin(52.*st.y+1.1*x),.22);
    color=mix(color,ice*(.56+.44*pleat),throat);
    color+=ice*lightLine(y-jaw,.085)*(1.-smoothstep(-9.,-8.,x));
    float eye=length(vec2(x+8.55,y+.04));
    color=mix(color,vec3(.013,.08,.22),1.-smoothstep(.29,.52,eye));
    color+=ice*(1.-smoothstep(.04,.19,eye));
    vec2 cell=vec2(x*1.35,st.y*25.);
    float seed=fract(sin(dot(floor(cell),vec2(23.7,78.1)))*317.23);
    color+=ice*step(.68,seed)*(1.-smoothstep(.045,.26,length(fract(cell)-.5)))*smoothstep(.2,1.7,y);
  }else{
    color+=ice*(.25+.67*smoothstep(.46,.98,st.x));
  }
  float scan=y*1.5-seconds*.8;
  float rows=cos(scan*6.283)*(1.-smoothstep(.15,.6,fwidth(scan)));
  float pulse=pow(.5+.5*cos(x*.35-seconds*1.2),14.);
  gl_FragColor=vec4(color*(.91+.145*rows)+ice*(.93*rim+.27*pulse),.63+.35*rim);
}
`}));function E(){let e=[];function t(t,n,r,a){let o=new p(a,n,r);o.setAttribute(`part`,new i(new Float32Array(o.attributes.position.count).fill(t),1)),e.push(o)}let r=new a([[-16,.04,.57],[-15.6,1.13,.38],[-14,2.1,0],[-11,2.95,-.3],[-7,3.37,-.29],[-3,3.34,.03],[1,2.95,.27],[5,2.13,.03],[9,1.24,-.52],[12,.65,-.69],[14,.58,-.66],[14.84,.12,-.68]].map(([e,t,r])=>new n(e,t,r))),o=new n;t(0,54,32,(e,t,n)=>{let{x:i,y:a,z:s}=r.getPoint(e,o);n.set(i,s+a*Math.cos(O*t),-.89*a*Math.sin(O*t))}),t(1,12,8,(e,t,n)=>{let r=1.68*(1-e)**2+.04;n.set(4.7+e*1.7+r*Math.cos(t*O),1.65+1.8*e,r*.25*Math.sin(t*O))});for(let e of[-1,1])t(2,32,10,(t,n,r)=>{let i=(1+.47*Math.sin(Math.PI*t))*(1-t**3)+.035;r.set(-8+6.1*t+2.45*t*t+i*Math.cos(O*n)+.12*Math.sin(49*t),-.66-4.7*t+.28*i*Math.sin(O*n),e*(1.91+6.6*t-1.04*t*t))}),t(3,24,10,(t,n,r)=>{let i=(1.18+.57*Math.sin(4.5*t))*(1-t**4)+.02;r.set(14.3+t*2.58+1.45*t**3+i*Math.cos(O*n),-.68+t*t*.79+.36*i*Math.sin(O*n),e*t*6.3)});let s=u(e);return s.computeBoundingSphere(),s.boundingSphere.radius+=5,s}function D(e){let n=new s(0),i=new o(E(),new t({uniforms:{seconds:n},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      attribute float part;
      uniform float seconds;
      varying float kind;
      varying vec3 local;
      varying vec2 st;
      varying float facing;
      void main(){
        vec3 p=position;
        kind=part;
        st=uv;
        local=p;
        float wave=seconds*1.37-.235*p.x;
        float weight=smoothstep(-6.,15.,p.x);
        p.y+=weight*3.24*sin(wave);
        if(part>1.5 && part<2.5)p.y+=uv.x*1.22*cos(seconds*1.37+.57);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        vec3 n=normal;
        n.x+=weight*.76*cos(wave)*n.y;
        facing=abs(dot(normalize(normalMatrix*n),normalize(eye.xyz)));
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:w}));i.name=`Tideline humpback`;let a=new o(new r(10.5,1.28,14,48,1,!0),new t({uniforms:{seconds:n},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
    varying vec2 st;
    void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
    varying vec2 st;
    uniform float seconds;
    void main(){
      float ray=pow(.5+.5*cos(st.x*119.38+seconds*.8),22.);
      float ring=pow(.5+.5*cos(st.y*28.-seconds*3.),9.);
      float fade=(1.-smoothstep(.04,1.,st.y));
      gl_FragColor=vec4(.1,.83,1.,(.13+.34*ray+.12*ring)*fade*fade);
    }`}));return a.scale.x=1.42,a.position.y=20.55,e.add(a,i),e=>{n.value=e,i.position.set(1.55*Math.sin(e*.38),28.1+.72*Math.sin(e*.69),0),i.rotation.set(.48+.13*Math.cos(e*.69),.17*Math.sin(e*.38),-.17+.054*Math.cos(e*.67),`YZX`)}}var O,k=e((()=>{c(),f(),d(),T(),O=Math.PI*2}));export{C as a,m as i,k as n,_ as o,g as r,h as s,D as t};