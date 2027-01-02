import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{B as t,Bt as n,D as r,F as i,M as a,_ as o,an as s,ct as c,in as l,lt as u,r as d,z as f}from"./three-DD_OUfAr.js";import{a as p,i as m}from"./sound-session-CiElLqxq.js";import{d as h,l as g}from"./signal-CAFJpIOO.js";function _(e){let t=24e3,n=e.createBuffer(1,t*2,t),r=n.getChannelData(0),i=2099,a=0,o=0,s=0;for(let e=0;e<r.length;e++){i=Math.imul(1664525,i)+0x3c6ef35f|0;let n=e/t,c=i/0x80000000;a+=.067*(c-a),o+=.035*(a-o);let l=(c*.57+a*1.6)*Math.exp(-48*n),u=Math.sin(Math.PI*2*(49*n+1.38*(1-Math.exp(-39*n))))*.5*Math.exp(-14*n),d=(a+o*3.3)*Math.exp(-3.3*n),f=(e>=3869?.24*r[e-3869]:0)+(e>=9941?.115*r[e-9941]:0),p=(l+u+d)*(1-Math.exp(-730*n));r[e]=(p+f)*Math.min(1,(r.length-1-e)/(t*.14)),s=Math.max(s,Math.abs(r[e]))}for(let e=0;e<r.length;e++)r[e]/=s;return n}function v(e){let t=_(e),n=new c,r=new l,i=new Set,a=new Set,o=e.createGain();o.connect(p(e));let s=-1/0,u=!1;function d(n,r,i,s,c,l){let d=e.createBufferSource(),f=e.createBiquadFilter(),p=e.createStereoPanner(),m=e.createGain();d.buffer=t,d.playbackRate.value=.85+(Math.imul(n,0x9e3779b1)>>>0)/4294967296*.33,f.type=`lowpass`,f.frequency.value=(l?900:2200)*Math.min(1,425/s),p.pan.value=c,m.gain.value=.28*Math.min(1,360/s)*(l?.62:1)*(Math.abs(r)<.5?.61:1),d.connect(f).connect(p).connect(m).connect(o),a.add(d),d.onended=()=>{a.delete(d),d.disconnect(),f.disconnect(),p.disconnect(),m.disconnect(),u&&!a.size&&o.disconnect()},d.start(e.currentTime+Math.max(0,i))}return{ctx:e,update(t,a,o,c,l){if(e.state===`running`){t<s&&i.clear(),s=t,n.multiplyMatrices(c.matrixWorldInverse,o);for(let{id:e,at:o,point:s}of a){if(o>t||i.has(e))continue;r.copy(s).applyMatrix4(n);let a=Math.max(1,r.length()),c=o-t+a/343;c>.11||(i.add(e),c<-.1||d(e,o,c,a,.87*r.x/a,l))}}},stop(){if(u=!0,!a.size||e.state===`closed`)return o.disconnect();let t=e.currentTime;o.gain.setTargetAtTime(0,t,.004);for(let e of a)e.stop(t+.024)}}}var y=e((()=>{m(),d()}));function b(e,t){let n=Math.max(-600,e-C),r=Math.min(595.7,e+S),i=Math.floor(r/12);for(let e=i-1;e<=i;e++){if(e===-1||e===0)continue;let i=(e%5+5)%5,a=w[(e%w.length+w.length)%w.length];for(let[o,[s,c,l]]of a.entries()){let a=e*12+s;a<n||a>r||t({id:e*32+o,at:a,station:c,kind:l,palette:(i+o)%5,high:o%3==0})}}let a=Math.floor(r/3);for(let e=a-2;e<=a;e++){let i=e*3;if(i<n||i>r)continue;let a=Math.abs(e)%2;t({id:4e3+e,at:i,station:3+a,kind:[1,0,2,0][Math.abs(e)%4],palette:Math.abs(e)%5,high:!0}),e===0&&t({id:4500,at:0,station:4,kind:0,palette:3,high:!0})}if(r>=-10&&n<=10.53)for(let[e,[i,a,o]]of T.entries())i<n||i>r||t({id:e,at:i,station:a,kind:o,palette:Math.abs(i)<.5?a<0?1:a>0?2:0:e%4+1,high:a===0||Math.abs(i)<.5})}function x(e,t,n){let{id:r,at:i,kind:a,palette:o,station:s,high:c}=e,l=(Math.imul(r,0x41c64e6d)^0x72ea4b59)>>>0,u=()=>(l=Math.imul(1664525,l)+0x3c6ef35f>>>0)/4294967296,d=s>2,f=d?s===3?46:119:s*91,p=f+(u()-.5)*(d?16:40),m=d?-125-u()*18:-343-37*Math.cos(s*1.2)-u()*57,h=d?(s===3?277:303)+u()*16:(c?128:91)+19*u()-Math.abs(s)*13,[g,_]=O[o],v=a===1,y=a===2,b=a===3,x=(d?1.05:c?1.11:.87)*(.91+.18*u()),C=(u()-.5)*22,w=S-.23*u();n(f,2,m+C,i-w,(p-f)/w,(h-2)/w+12*w*.5,-C/w,0,D,1.15,w,.59,u(),1),n(p,h,m,i,0,0,0,0,g,x*77,2.22,0,u(),2),n(p,h,m,i,0,0,0,0,D,x*22,.29,0,u(),2);let T=u()*k,j=Math.floor((b?24:y?90:v?114:137)*(t?.62:1)),M=u()*.5-.25;for(let e=0;e<j;e++){let t=1-(e+.5)*2/j,r=T+(y||b?k*e/j:e*A),a=Math.sqrt(1-t*t),o=y?Math.sin(r):b?.06+.82*u():t,s=y?Math.cos(r):(b?.8:a)*Math.cos(r),c=y?M*Math.sin(r)+.16*Math.cos(r):(b?.8:a)*Math.sin(r),l=x*(v?52:b?54:49)*(y?.99+.024*u():.76+.32*u()),d=(v?3.35:b?2.45:1.68)+u()*(v?.87:.71),f=v?e%5?E:g:(y?e%11<8:u()<.78)?g:_;n(p,h,m,i+u()*.045,s*l,o*l,c*l,v?.52:.69,f,(b?1.48:v?.84:.97)*(.77+.5*u()),d,v?1.64:b?1.29:.48+.34*u(),u(),v?4:0)}let N=t?16:29;for(let e=0;e<N;e++){let t=1-(e+.5)*2/N,r=e*A+T,a=x*(14+10*u()),o=a*Math.sqrt(1-t*t);n(p,h,m,i+.11,o*Math.cos(r),a*t,o*Math.sin(r),.83,_,.75,.71+.83*u(),.27,u(),0)}return{x:p,y:h,z:m}}var S,C,w,T,E,D,O,k,A,j=e((()=>{S=2.05,C=4.3,w=[[[0,0,0],[1.75,-1,2],[3.13,1,0],[4.92,0,1],[6.17,-2,3],[6.52,2,3],[8.42,-1,0],[9.15,1,2],[10.78,0,1]],[[0,-1,2],[.28,1,2],[2.1,0,3],[3.73,2,0],[4.47,1,0],[5.31,0,0],[6.07,-1,0],[6.81,-2,0],[8.7,0,1],[10.36,1,2]],[[0,0,3],[1.38,-1,1],[1.67,1,1],[3.72,0,2],[5.05,-2,3],[5.39,2,3],[7.15,-1,0],[7.71,1,0],[9.95,0,1]],[[0,1,0],[1.45,-1,1],[2.93,0,2],[4.17,-1,3],[4.36,1,3],[6.29,0,0],[7.75,-2,2],[8.14,2,2],[10.02,0,3]]],T=[[-10,-2,0],[-9,-1,0],[-8,0,0],[-7,1,0],[-6,2,0],[-5,-1,1],[-5,1,1],[-3.3,-2,2],[-3.3,2,2],[-2.2,0,3],[0,0,1],[0,-1,0],[0,1,0],[.19,-2,1],[.19,2,1],[1.53,0,2],[2.52,1,3],[2.52,-1,3],[3.34,-2,0],[3.34,2,0],[4.64,0,1],[6.1,-1,2],[6.41,1,2],[7.79,-2,1],[7.99,2,1],[8.32,0,1],[10.53,0,0]],E=0xffc359,D=0xffefcb,O=[[E,D],[0xff4365,E],[4516331,D],[0xab76ff,0xff95c9],[5084671,E]],k=Math.PI*2,A=Math.PI*(3-Math.sqrt(5))})),M,N=e((()=>{M=`// Each instance carries an incandescent head and its own tapered tail.
// Project the velocity into the view before spreading the ribbon. This
// works for the main camera, the plane mirror and the view from the deck.
attribute vec4 origin;
attribute vec4 velocity;
attribute vec4 dye;
attribute vec4 shape;
uniform float seconds;
uniform float pixels;
varying vec2 mark;
varying vec3 shade;
varying float intensity;
varying float kind;

void main(){
  float life=shape.x, seed=shape.z, mode=shape.w;
  float age=seconds-origin.w;
  bool head=position.z>.5;
  bool smoke=mode==2.;
  if(age<0.||age>=life||(smoke&&!head)){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  float u=head?0.:position.y;
  float past=max(0.,age-u*shape.y);
  float drag=velocity.w;
  float arc=drag>.01?(1.-exp(-drag*past))/drag:past;
  float fall=drag>.01?(past-arc)/drag:.5*past*past;
  vec3 gravity=smoke?vec3(1.8,1.2,0.):vec3(drag>0.?2.05:0.,-12.,0.);
  vec3 location=origin.xyz+velocity.xyz*arc+gravity*fall;
  vec3 tangent=velocity.xyz*exp(-past*drag)+gravity*arc;
  vec4 p=modelViewMatrix*vec4(location,1.);
  float depth=max(.02,-p.z);
  float pixel=depth/pixels;
  float distanceFade=1.-.41*smoothstep(420.,1150.,depth);
  float energy=1.-smoothstep(life*(mode==1.?.965:.54),life,age);
  float flutter=.94+.06*sin(past*21.+seed*89.);
  if(mode==4.)flutter*=.77+.23*sin(13.*past+seed*293.);
  // Below the waterline the small pier mirror would undersample a
  // thin trail. Let it catch a wider glint before the waves scatter it.
  float mirror=step(cameraPosition.y,-1.);
  float weight=dye.w*(1.+1.3*mirror);
  vec2 xy=position.xy;
  shade=dye.rgb;
  kind=0.;
  intensity=energy*distanceFade*flutter;
  if(smoke){
    kind=2.;
    float a=age/life;
    p.xy+=xy*dye.w*(.51+.64*a);
    intensity=(dye.w<35.?.97:.33)*pow(1.-a,2.)*distanceFade*(1.+3.*mirror);
  }else if(head){
    kind=1.;
    float extent=max(4.1*weight,3.5*pixel);
    p.xy+=xy*extent;
    float hot=1.-smoothstep(.08,.52,age);
    shade=mix(shade,vec3(1.,.91,.72),.18+.41*hot);
    intensity*=1.45;
  }else{
    vec3 dir=mat3(modelViewMatrix)*tangent;
    vec2 projected=dir.xy+dir.z*p.xy/depth;
    vec2 side=normalize(vec2(-projected.y,projected.x)+vec2(.00001,0.));
    float taper=1.-.8*u;
    p.xy+=xy.x*side*max(1.05*weight*taper,1.12*pixel);
    float glint=mode==4.?.83+.17*sin(past*34.+seed*32.):1.;
    intensity*=(1.-smoothstep(.015,1.,u))*(1.-.43*u)*glint;
    intensity*=mix(1.12,.63,smoothstep(.8,2.,pixel));
    shade*=mix(.84,1.25,seed);
  }
  intensity*=1.-smoothstep(-2.,0.,-location.y);
  mark=xy;
  gl_Position=projectionMatrix*p;
}
`})),P,F=e((()=>{P=`varying vec2 mark;
varying vec3 shade;
varying float intensity;
varying float kind;
void main(){
  float r=kind>.5?dot(mark,mark):mark.x*mark.x;
  float light;
  if(kind>1.5)light=exp(-4.7*r)*(1.-smoothstep(.65,1.,r));
  else if(kind>.5)light=exp(-51.*r)+.21*exp(-6.*r);
  else light=.98*exp(-4.8*r);
  gl_FragColor=vec4(shade,clamp(intensity*light,0.,1.));
  #include <colorspace_fragment>
}
`}));function I(e){let n=[],r=[];for(let t=0;t<=e;t++){let r=t/e;n.push(-1,r,0,1,r,0)}n.push(-1,-1,1,1,-1,1,-1,1,1,1,1,1);for(let t=0;t<=e;t++){let n=t===e?2*(e+1):t*2;r.push(n,n+1,n+2,n+2,n+1,n+3)}let i=new t;return i.setAttribute(`position`,new a(n,3)),i.setIndex(r),i}function L(e){let t=new i;t.name=`New Year over Elliott Bay`,t.renderOrder=-2;let a=I(e?5:9);a.instanceCount=0;let c=e?2048:3072;function d(e){let t=new f(new Float32Array(c*4),4);return t.setUsage(r),a.setAttribute(e,t),t}let p=d(`origin`),m=d(`velocity`),h=d(`dye`),_=d(`shape`),y={value:0},S={value:600},C=new n({vertexShader:M,fragmentShader:P,uniforms:{seconds:y,pixels:S},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2}),w=new u(a,C);w.name=`Bay comets and starbursts`,w.frustumCulled=!1;let T=new s;w.onBeforeRender=(e,t,n)=>{e.getCurrentViewport(T),S.value=Math.max(1,T.w*.5*n.projectionMatrix.elements[5]),C.uniformsNeedUpdate=!0},t.add(w);let E=new o,D=0,O=(e,t,n,r,i,a,o,s,l,u,d,f,v,y)=>{D>=c||(E.setHex(l),p.setXYZW(D,e-g.x,t,n-g.z,r),m.setXYZW(D,i,a,o,s),h.setXYZW(D,E.r,E.g,E.b,u),_.setXYZW(D,d,f,v,y),D++)},k=[],A=e=>k.push(e),j,N,F=[];function L(t){y.value=t,k.length=0,b(t,A),k.sort((e,t)=>e.at-t.at||e.id-t.id);let n=k[0]?.id,r=k.at(-1)?.id;if(n!==j||r!==N){j=n,N=r,D=0,F.length=0;for(let t of k){let{x:n,y:r,z:i}=x(t,e,O);F.push({id:t.id,at:t.at,point:new l(n-g.x,r,i-g.z)})}if(a.instanceCount=D,D)for(let e of[p,m,h,_])e.clearUpdateRanges(),e.addUpdateRange(0,D*4),e.needsUpdate=!0}}let R;function z(){R?.stop(),R=void 0}function B(e,n,r,i){R&&(R.ctx!==i||e<y.value||e-y.value>1)&&z(),L(e),i?.state===`running`&&(R??=v(i),t.updateWorldMatrix(!0,!1),R.update(e,F,t.matrixWorld,n,r))}return{group:t,update:B,silence:z}}e((()=>{d(),y(),h(),j(),N(),F()}))();export{L as fireworks};