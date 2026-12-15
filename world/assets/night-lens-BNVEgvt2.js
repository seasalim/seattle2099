import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Ft as t,Nt as n,S as r,Xt as i,Yt as a,Zt as o,d as s,en as c,k as l,ot as u,r as d,u as f}from"./three-CaKheRYx.js";var p,m=e((()=>{p=`uniform sampler2D image;
uniform vec2 pixel;
varying vec2 st;
vec3 lightAt(vec2 shift){
  #ifdef EXTRACT
    vec3 c=texture2D(image,st+pixel*shift).rgb;
    // Red tubes and blue holograms stay a source even without much green.
    return c*smoothstep(.23,.95,max(c.r,max(c.g,c.b)));
  #else
    return texture2D(image,st+4.*pixel*shift).rgb;
  #endif
}
void main(){
  vec3 c=lightAt(vec2(1,1))+lightAt(vec2(-1,1))+
         lightAt(vec2(-1,-1))+lightAt(vec2(1,-1));
  gl_FragColor=vec4(c*.25,1.);
}\r
`})),h,g=e((()=>{h=`uniform sampler2D image;
uniform highp sampler2D depthMap;
uniform sampler2D closeGlow;
uniform sampler2D farGlow;
uniform vec2 pixel;
uniform vec3 view;
varying vec2 st;

float distanceAt(vec2 p){
  float d=texture2D(depthMap,p).r;
  return view.x*view.y/(view.y-d*(view.y-view.x));
}

// Opposite samples cancel on a plane. Only nearby surfaces that turn
// towards one another should collect shade. Discard distant silhouettes.
float horizon(vec2 delta,float z,float span){
  vec2 d=z-vec2(distanceAt(st+delta),distanceAt(st-delta));
  vec2 ratio=d*inversesqrt(d*d+span*span);
  float cavity=max(0.,ratio.x+ratio.y-.045);
  return cavity*(1.-smoothstep(.09,.58,max(abs(d.x),abs(d.y))));
}

float shade(float z){
  if(z>36.)return 0.;
  float r=clamp(.077*view.z/z,2.,18.);
  float m=r*z/view.z;
  vec2 p=pixel*r;
  float c=horizon(vec2(p.x,0.),z,m)+horizon(vec2(0.,p.y),z,m);
  #ifndef MOBILE
    c+=horizon(.35*p,z,m*.495)+horizon(.35*vec2(-p.x,p.y),z,m*.495);
    c*=.56;
  #endif
  return min(.42,.245*c)*(1.-smoothstep(17.,36.,z));
}

vec3 scatter(sampler2D plane,vec2 d){
  return .25*(texture2D(plane,st+d).rgb+texture2D(plane,st-d).rgb+
    texture2D(plane,st+vec2(d.x,-d.y)).rgb+texture2D(plane,st+vec2(-d.x,d.y)).rgb);
}

void main(){
  vec3 c=texture2D(image,st).rgb;
  float z=distanceAt(st);
  vec3 glow=scatter(closeGlow,pixel*2.65)*.19+scatter(farGlow,pixel*10.)*.34;
  float bright=max(c.r,max(c.g,c.b));
  c*=1.-shade(z)*(1.-smoothstep(.24,.88,bright));
  // Preserve detail in black steel and separate tungsten from cool sky fill.
  vec3 low=vec3(.82,.92,.99),high=vec3(1.15,1.062,1.015);
  c*=mix(low,high,smoothstep(.022,.49,bright));
  c+=glow*vec3(1.11,.985,.94)*(1.-clamp(c,0.,1.));
  vec2 edge=2.*st-1.;
  c*=1.-.15*smoothstep(.38,1.86,dot(edge,edge));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}\r
`}));function _(e,d){let m=new c(1,1,{colorSpace:n,depthTexture:new r(1,1,a),samples:d?0:Math.min(2,e.capabilities.maxSamples)}),g=new c(1,1,{depthBuffer:!1}),_=g.clone(),v=new i,y=new i,b=new o,x=new f;x.setAttribute(`position`,new l([-1,-1,0,3,-1,0,-1,3,0],3));let S=new s;function C(e,n,r=!1){let i=new t({name:`CityLens`,depthWrite:!1,depthTest:!1,uniforms:{image:{value:n},pixel:{value:y},view:{value:b},depthMap:{value:m.depthTexture},closeGlow:{value:g.texture},farGlow:{value:_.texture}},defines:{EXTRACT:r,MOBILE:d},vertexShader:`
        varying vec2 st;
        void main(){
          st = .5 + .5*position.xy;
          gl_Position = vec4(position.xy,0.,1.);
        }`,fragmentShader:e}),a=new u(x,i);return a.frustumCulled=!1,a}let w=C(p,m.texture,!0),T=C(p,g.texture),E=C(h,m.texture);return(t,n)=>{e.getDrawingBufferSize(v),(m.width!==v.x||m.height!==v.y)&&(m.setSize(v.x,v.y),g.setSize(Math.ceil(v.x/4),Math.ceil(v.y/4)),_.setSize(Math.ceil(v.x/16),Math.ceil(v.y/16)),y.set(1/v.x,1/v.y)),b.set(n.near,n.far,n.projectionMatrix.elements[5]*v.y*.5),e.setRenderTarget(m),e.render(t,n),e.setRenderTarget(g),e.render(w,S),e.setRenderTarget(_),e.render(T,S),e.setRenderTarget(null),e.render(E,S)}}e((()=>{d(),m(),g()}))();export{_ as nightLens};