import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Kt as t,Pt as n,Xt as r,at as i,b as a,l as o,m as s,nt as c,r as l}from"./three-D0lyx8id.js";import{n as u,t as d}from"./ParametricGeometry-C1CptiqV.js";import{T as f,w as p}from"./shoppers-Du81EViz.js";function m(e,t){return t.set(_*Math.sin(e),g.y-_*Math.cos(e),g.z)}function h(){let e=0,t=0,n=-1,i=!1,a=new r,o=new r;function s(){e=t=0,n=-1,i=!1}function l(e,t,r){n>=0||(e.x=c.clamp(t,-5.7,6.25),e.z=c.clamp(r,-20,36))}function u(e){return n<0&&t===0&&Math.abs(e.x)<2.4&&e.z<-15.7}function d(e,t){return u(e)?(o.copy(e),n=t?x/2:0,i=t,!0):!1}function f(e){n<0||(e.copy(o),n=-1,i=!1)}function p(r,o,s){let c=e*y;if(n>=0){i=s,i||(n+=o);let e=n/x;if(e>=1)f(r);else{let t=v*S(e,0,1);m(t,a),r.copy(a),r.y-=1.06,r.z-=.55,c+=t}}else s?t=0:(t>0||r.z>-5)&&(t+=o/b,t>=1&&(e=(e+1)%42,t=0)),c=(e+S(t,0,1))*y;return c}return{reset:s,constrain:l,board:d,leave:f,ready:u,advance:p,get aboard(){return n>=0},get moving(){return n>=0&&!i}}}var g,_,v,y,b,x,S,C=e((()=>{l(),g=new r(0,27.2,-25),_=24.6,v=2*Math.PI,y=v/42,b=4,x=64,S=c.smoothstep})),w,T=e((()=>{w=`uniform float seconds;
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
`}));function E(){let e=[];function t(t,n,r,i){let a=new d(i,n,r);a.setAttribute(`part`,new o(new Float32Array(a.attributes.position.count).fill(t),1)),e.push(a)}let n=new s([[-16,.04,.57],[-15.6,1.13,.38],[-14,2.1,0],[-11,2.95,-.3],[-7,3.37,-.29],[-3,3.34,.03],[1,2.95,.27],[5,2.13,.03],[9,1.24,-.52],[12,.65,-.69],[14,.58,-.66],[14.84,.12,-.68]].map(([e,t,n])=>new r(e,t,n))),i=new r;t(0,54,32,(e,t,r)=>{let{x:a,y:o,z:s}=n.getPoint(e,i);r.set(a,s+o*Math.cos(O*t),-.89*o*Math.sin(O*t))}),t(1,12,8,(e,t,n)=>{let r=1.68*(1-e)**2+.04;n.set(4.7+e*1.7+r*Math.cos(t*O),1.65+1.8*e,r*.25*Math.sin(t*O))});for(let e of[-1,1])t(2,32,10,(t,n,r)=>{let i=(1+.47*Math.sin(Math.PI*t))*(1-t**3)+.035;r.set(-8+6.1*t+2.45*t*t+i*Math.cos(O*n)+.12*Math.sin(49*t),-.66-4.7*t+.28*i*Math.sin(O*n),e*(1.91+6.6*t-1.04*t*t))}),t(3,24,10,(t,n,r)=>{let i=(1.18+.57*Math.sin(4.5*t))*(1-t**4)+.02;r.set(14.3+t*2.58+1.45*t**3+i*Math.cos(O*n),-.68+t*t*.79+.36*i*Math.sin(O*n),e*t*6.3)});let a=f(e);return a.computeBoundingSphere(),a.boundingSphere.radius+=5,a}function D(e){let r=new t(0),o=new i(E(),new n({uniforms:{seconds:r},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
      }`,fragmentShader:w}));o.name=`Tideline humpback`;let s=new i(new a(10.5,1.28,14,48,1,!0),new n({uniforms:{seconds:r},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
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
    }`}));return s.scale.x=1.42,s.position.y=20.55,e.add(s,o),e=>{r.value=e,o.position.set(1.55*Math.sin(e*.38),28.1+.72*Math.sin(e*.69),0),o.rotation.set(.48+.13*Math.cos(e*.69),.17*Math.sin(e*.38),-.17+.054*Math.cos(e*.67),`YZX`)}}var O,k=e((()=>{l(),u(),p(),T(),O=Math.PI*2}));export{C as a,m as i,k as n,_ as o,g as r,h as s,D as t};