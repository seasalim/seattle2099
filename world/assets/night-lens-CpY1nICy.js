import{n as e,r as t}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as n,M as r,Rt as i,d as a,en as o,in as s,lt as c,nn as l,r as u,rn as d,sn as f,u as p,w as m}from"./three-DD_OUfAr.js";var h,g=e((()=>{h=`uniform sampler2D image;\r
uniform vec2 pixel;\r
varying vec2 st;\r
vec3 lightAt(vec2 shift){\r
  #ifdef EXTRACT\r
    vec3 c=texture2D(image,st+pixel*shift).rgb;\r
    // Red tubes and blue holograms stay a source even without much green.\r
    return c*smoothstep(.23,.95,max(c.r,max(c.g,c.b)));\r
  #else\r
    return texture2D(image,st+4.*pixel*shift).rgb;\r
  #endif\r
}\r
void main(){\r
  vec3 c=lightAt(vec2(1,1))+lightAt(vec2(-1,1))+\r
         lightAt(vec2(-1,-1))+lightAt(vec2(1,-1));\r
  gl_FragColor=vec4(c*.25,1.);\r
}\r
`})),_,v=e((()=>{_=`uniform sampler2D image;\r
uniform highp sampler2D depthMap;\r
uniform sampler2D closeGlow;\r
uniform sampler2D farGlow;\r
uniform vec2 pixel;\r
uniform vec3 view;\r
uniform float market;\r
#ifdef CITY_AIR\r
  uniform sampler2D weatherField;\r
  uniform vec3 weatherLevels;\r
#endif\r
varying vec2 st;\r
\r
float distanceAt(vec2 p){\r
  float d=texture2D(depthMap,p).r;\r
  return view.x*view.y/(view.y-d*(view.y-view.x));\r
}\r
\r
// Opposite samples cancel on a plane. Only nearby surfaces that turn\r
// towards one another should collect shade. Discard distant silhouettes.\r
float horizon(vec2 delta,float z,float span){\r
  vec2 d=z-vec2(distanceAt(st+delta),distanceAt(st-delta));\r
  vec2 ratio=d*inversesqrt(d*d+span*span);\r
  float cavity=max(0.,ratio.x+ratio.y-.045);\r
  return cavity*(1.-smoothstep(.09,.58,max(abs(d.x),abs(d.y))));\r
}\r
\r
float shade(float z){\r
  if(z>36.)return 0.;\r
  float r=clamp(.077*view.z/z,2.,18.);\r
  float m=r*z/view.z;\r
  vec2 p=pixel*r;\r
  float c=horizon(vec2(p.x,0.),z,m)+horizon(vec2(0.,p.y),z,m);\r
  #ifndef MOBILE\r
    c+=horizon(.35*p,z,m*.495)+horizon(.35*vec2(-p.x,p.y),z,m*.495);\r
    c*=.56;\r
  #endif\r
  return min(.42,.245*c)*(1.-smoothstep(17.,36.,z));\r
}\r
\r
vec3 scatter(sampler2D plane,vec2 d){\r
  return .25*(texture2D(plane,st+d).rgb+texture2D(plane,st-d).rgb+\r
    texture2D(plane,st+vec2(d.x,-d.y)).rgb+texture2D(plane,st+vec2(-d.x,d.y)).rgb);\r
}\r
\r
void main(){\r
  vec4 frame=texture2D(image,st);\r
  float z=distanceAt(st);\r
  // Diffusion before exposure. Work in linear light so a fine lamp\r
  // blooms across a dark edge without a dark outline. Nearby faces\r
  // stay in focus and the HUD is composited after this pass.\r
  float focus=smoothstep(.72,3.4,z);\r
  float strength=.48+.52*focus;\r
  #ifdef CITY_AIR\r
    strength*=1.-.66*weatherLevels.x;\r
  #endif\r
  vec2 radius=pixel*clamp(.00094/pixel.y,.72,1.18);\r
  vec3 soft=scatter(image,radius);\r
  vec3 c=mix(frame.rgb,soft,.445*strength);\r
  vec3 glow=scatter(closeGlow,pixel*2.65)*.19+scatter(farGlow,pixel*10.)*.34;\r
  float bright=max(c.r,max(c.g,c.b));\r
  c*=1.-shade(z)*(1.-smoothstep(.24,.88,bright));\r
  // Preserve detail in black steel and separate tungsten from cool sky fill.\r
  vec3 low=vec3(.82,.92,.99),high=vec3(1.15,1.062,1.015);\r
  c*=mix(low,high,smoothstep(.022,.49,bright));\r
  #ifdef CITY_AIR\r
    vec4 air=texture2D(weatherField,st);\r
    float shelter=weatherLevels.x, cab=weatherLevels.y, flash=weatherLevels.z;\r
    // Carry the warmer exposure from the cab down to the occupied windows.\r
    // Keep faces and gallery lighting close to their original key.\r
    float ink=smoothstep(.009,.347,bright);\r
    float range=smoothstep(.5,5.,z);\r
    float distant=smoothstep(1.6,6.,z);\r
    float outside=(1.-shelter)*(1.-flash);\r
    float amount=(.57-.43*shelter+.24*max(cab,outside*(1.-market)*distant))*(.54+.46*range);\r
    vec3 grade=mix(vec3(.35,.55,.7),vec3(1.105,.91,.793),ink);\r
    c*=mix(vec3(1.),grade,amount);\r
    float sky=smoothstep(.6*view.y,.99*view.y,z);\r
    c*=1.-sky*vec3(.24,.132,.102)*(1.-flash);\r
    float exposure=smoothstep(.8+cab*.6,2.44+cab*.54,z);\r
    // Dense clouds are behind the glass. Keep the specular on the\r
    // foreground drops at full resolution even on a reduced fog buffer.\r
    float wet=cab*smoothstep(.085,.86,1.-frame.a);\r
    float transmit=mix(air.a,1.,wet);\r
    vec3 media=air.rgb*(.87+.42*min(bright,.44))*(1.-.84*wet);\r
    c=mix(c,c*transmit+media,exposure);\r
    glow*=mix(1.,transmit,.82*exposure);\r
  #endif\r
  if(market>0.) {\r
    // Wet steel, amber counters and a cool open sky share the frame.\r
    // Give the dark structure more weight and restrain flare around\r
    // overlapping lamps. Retain detail in the brighter shop windows.\r
    float key=max(c.r,max(c.g,c.b));\r
    float room=smoothstep(.039,.38,key);\r
    vec3 blue=vec3(.61,.72,.79);\r
    vec3 stock=mix(blue,vec3(1.34,1.06,.92),room);\r
    float warm=smoothstep(.0,.33,c.r-c.b);\r
    stock+=warm*vec3(.15,.04,.0);\r
    vec3 lit=c*stock;\r
    vec3 excess=max(lit-.66,vec3(0.));\r
    vec3 compressed=min(lit,vec3(.66))+excess/(1.+2.36*excess);\r
    c=mix(c,compressed,market);\r
    glow*=1.-market*.42;\r
  }\r
  // The red-sensitive layer carries warm highlights a little beyond\r
  // the bright tube. A cyan light keeps a cooler, shorter falloff.\r
  float ember=max(0.,glow.r-.62*glow.b);\r
  glow+=strength*(vec3(.38,.049,.027)*ember+.25*glow);\r
  c+=glow*vec3(1.11,.985,.94)*(1.-clamp(c,0.,1.));\r
  #ifdef CITY_AIR\r
    // Cool silver fog and tungsten highlights. Suppress the wash of cyan\r
    // over the roofline without bleaching the clock or the interior LEDs.\r
    float key=dot(c,vec3(.2126,.7152,.0722));\r
    float blue=smoothstep(.003,.059,c.b-c.r);\r
    float silver=blue*(1.-smoothstep(.14,.53,key));\r
    vec3 print=mix(c,vec3(key),.085+.29*silver);\r
    print*=mix(vec3(.76,.78,.81),vec3(1.15,1.13,1.08),smoothstep(.004,.109,key));\r
    print+=vec3(.014,.029,.034)*smoothstep(.31,.78,key);\r
    c=mix(c,print,outside*distant);\r
  #endif\r
  // Blue-black toe, muted middle greys, red-orange practicals. Roll\r
  // the very brightest tubes into ivory before the display conversion.\r
  float density=dot(c,vec3(.2126,.7152,.0722));\r
  float shadows=1.-smoothstep(.016,.245,density);\r
  float amber=smoothstep(.014,.34,c.r-c.b);\r
  float cool=smoothstep(-.084,.059,c.b-c.r);\r
  // Keep gold shop windows and white lamp cores distinct from red neon.\r
  float gold=smoothstep(.04,.42,c.g-c.b);\r
  float white=smoothstep(.31,.77,density);\r
  float red=amber*(1.-.73*gold)*(1.-.86*white);\r
  vec3 film=mix(c,vec3(density),.047+.118*shadows*cool);\r
  film*=vec3(.855+.28*amber+.14*white,.992-.193*red,1.066-.17*amber);\r
  film+=shadows*vec3(.0022,.0095,.018)*(.53+.64*cool);\r
  film+=vec3(.043,.006,.011)*amber;\r
  vec3 peak=max(film-.56,0.);\r
  film=min(film,vec3(.56))+peak/(1.+.72*peak);\r
  c=mix(c,film,strength);\r
  // In the rain reference, the shadows retain a blue cast but the\r
  // luminous signs and lit fabric approach silver. Take out more chroma\r
  // as the exposure rises, keeping the same luminance and lamp falloff.\r
  float luma=dot(c,vec3(.2126,.7152,.0722));\r
  float bleach=.078+.196*smoothstep(.065,.38,luma)+.055*amber;\r
  bleach+=.062*(1.-smoothstep(.006,.029,luma));\r
  // Bright blue projections need enough separation from the fog to\r
  // read through the Wheel's rear glass.\r
  bleach=mix(bleach,.083,smoothstep(.092,.296,c.b-c.r));\r
  c=mix(c,vec3(luma),bleach*(.58+.42*strength));\r
  vec2 edge=2.*st-1.;\r
  c*=1.-.15*smoothstep(.38,1.86,dot(edge,edge));\r
  gl_FragColor=vec4(c,1.);\r
  #include <colorspace_fragment>\r
  // Fixed screen grain breaks up fog bands without shimmering at rest.\r
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));\r
  gl_FragColor.rgb+=(grain-.5)*.013*strength;\r
}\r
`})),y=t({nightLens:()=>b});function b(e,t,u){let g=new f(1,1,{colorSpace:i,depthTexture:new m(1,1,l),samples:t?0:Math.min(2,e.capabilities.maxSamples)}),v=new f(1,1,{depthBuffer:!1}),y=v.clone(),b=new d,x=new d,S=new s,C=new o(0),w=new p;w.setAttribute(`position`,new r([-1,-1,0,3,-1,0,-1,3,0],3));let T=new a;function E(e,r,i=!1){let a=new n({name:`CityLens`,depthWrite:!1,depthTest:!1,uniforms:{...u&&e===`uniform sampler2D image;\r
uniform highp sampler2D depthMap;\r
uniform sampler2D closeGlow;\r
uniform sampler2D farGlow;\r
uniform vec2 pixel;\r
uniform vec3 view;\r
uniform float market;\r
#ifdef CITY_AIR\r
  uniform sampler2D weatherField;\r
  uniform vec3 weatherLevels;\r
#endif\r
varying vec2 st;\r
\r
float distanceAt(vec2 p){\r
  float d=texture2D(depthMap,p).r;\r
  return view.x*view.y/(view.y-d*(view.y-view.x));\r
}\r
\r
// Opposite samples cancel on a plane. Only nearby surfaces that turn\r
// towards one another should collect shade. Discard distant silhouettes.\r
float horizon(vec2 delta,float z,float span){\r
  vec2 d=z-vec2(distanceAt(st+delta),distanceAt(st-delta));\r
  vec2 ratio=d*inversesqrt(d*d+span*span);\r
  float cavity=max(0.,ratio.x+ratio.y-.045);\r
  return cavity*(1.-smoothstep(.09,.58,max(abs(d.x),abs(d.y))));\r
}\r
\r
float shade(float z){\r
  if(z>36.)return 0.;\r
  float r=clamp(.077*view.z/z,2.,18.);\r
  float m=r*z/view.z;\r
  vec2 p=pixel*r;\r
  float c=horizon(vec2(p.x,0.),z,m)+horizon(vec2(0.,p.y),z,m);\r
  #ifndef MOBILE\r
    c+=horizon(.35*p,z,m*.495)+horizon(.35*vec2(-p.x,p.y),z,m*.495);\r
    c*=.56;\r
  #endif\r
  return min(.42,.245*c)*(1.-smoothstep(17.,36.,z));\r
}\r
\r
vec3 scatter(sampler2D plane,vec2 d){\r
  return .25*(texture2D(plane,st+d).rgb+texture2D(plane,st-d).rgb+\r
    texture2D(plane,st+vec2(d.x,-d.y)).rgb+texture2D(plane,st+vec2(-d.x,d.y)).rgb);\r
}\r
\r
void main(){\r
  vec4 frame=texture2D(image,st);\r
  float z=distanceAt(st);\r
  // Diffusion before exposure. Work in linear light so a fine lamp\r
  // blooms across a dark edge without a dark outline. Nearby faces\r
  // stay in focus and the HUD is composited after this pass.\r
  float focus=smoothstep(.72,3.4,z);\r
  float strength=.48+.52*focus;\r
  #ifdef CITY_AIR\r
    strength*=1.-.66*weatherLevels.x;\r
  #endif\r
  vec2 radius=pixel*clamp(.00094/pixel.y,.72,1.18);\r
  vec3 soft=scatter(image,radius);\r
  vec3 c=mix(frame.rgb,soft,.445*strength);\r
  vec3 glow=scatter(closeGlow,pixel*2.65)*.19+scatter(farGlow,pixel*10.)*.34;\r
  float bright=max(c.r,max(c.g,c.b));\r
  c*=1.-shade(z)*(1.-smoothstep(.24,.88,bright));\r
  // Preserve detail in black steel and separate tungsten from cool sky fill.\r
  vec3 low=vec3(.82,.92,.99),high=vec3(1.15,1.062,1.015);\r
  c*=mix(low,high,smoothstep(.022,.49,bright));\r
  #ifdef CITY_AIR\r
    vec4 air=texture2D(weatherField,st);\r
    float shelter=weatherLevels.x, cab=weatherLevels.y, flash=weatherLevels.z;\r
    // Carry the warmer exposure from the cab down to the occupied windows.\r
    // Keep faces and gallery lighting close to their original key.\r
    float ink=smoothstep(.009,.347,bright);\r
    float range=smoothstep(.5,5.,z);\r
    float distant=smoothstep(1.6,6.,z);\r
    float outside=(1.-shelter)*(1.-flash);\r
    float amount=(.57-.43*shelter+.24*max(cab,outside*(1.-market)*distant))*(.54+.46*range);\r
    vec3 grade=mix(vec3(.35,.55,.7),vec3(1.105,.91,.793),ink);\r
    c*=mix(vec3(1.),grade,amount);\r
    float sky=smoothstep(.6*view.y,.99*view.y,z);\r
    c*=1.-sky*vec3(.24,.132,.102)*(1.-flash);\r
    float exposure=smoothstep(.8+cab*.6,2.44+cab*.54,z);\r
    // Dense clouds are behind the glass. Keep the specular on the\r
    // foreground drops at full resolution even on a reduced fog buffer.\r
    float wet=cab*smoothstep(.085,.86,1.-frame.a);\r
    float transmit=mix(air.a,1.,wet);\r
    vec3 media=air.rgb*(.87+.42*min(bright,.44))*(1.-.84*wet);\r
    c=mix(c,c*transmit+media,exposure);\r
    glow*=mix(1.,transmit,.82*exposure);\r
  #endif\r
  if(market>0.) {\r
    // Wet steel, amber counters and a cool open sky share the frame.\r
    // Give the dark structure more weight and restrain flare around\r
    // overlapping lamps. Retain detail in the brighter shop windows.\r
    float key=max(c.r,max(c.g,c.b));\r
    float room=smoothstep(.039,.38,key);\r
    vec3 blue=vec3(.61,.72,.79);\r
    vec3 stock=mix(blue,vec3(1.34,1.06,.92),room);\r
    float warm=smoothstep(.0,.33,c.r-c.b);\r
    stock+=warm*vec3(.15,.04,.0);\r
    vec3 lit=c*stock;\r
    vec3 excess=max(lit-.66,vec3(0.));\r
    vec3 compressed=min(lit,vec3(.66))+excess/(1.+2.36*excess);\r
    c=mix(c,compressed,market);\r
    glow*=1.-market*.42;\r
  }\r
  // The red-sensitive layer carries warm highlights a little beyond\r
  // the bright tube. A cyan light keeps a cooler, shorter falloff.\r
  float ember=max(0.,glow.r-.62*glow.b);\r
  glow+=strength*(vec3(.38,.049,.027)*ember+.25*glow);\r
  c+=glow*vec3(1.11,.985,.94)*(1.-clamp(c,0.,1.));\r
  #ifdef CITY_AIR\r
    // Cool silver fog and tungsten highlights. Suppress the wash of cyan\r
    // over the roofline without bleaching the clock or the interior LEDs.\r
    float key=dot(c,vec3(.2126,.7152,.0722));\r
    float blue=smoothstep(.003,.059,c.b-c.r);\r
    float silver=blue*(1.-smoothstep(.14,.53,key));\r
    vec3 print=mix(c,vec3(key),.085+.29*silver);\r
    print*=mix(vec3(.76,.78,.81),vec3(1.15,1.13,1.08),smoothstep(.004,.109,key));\r
    print+=vec3(.014,.029,.034)*smoothstep(.31,.78,key);\r
    c=mix(c,print,outside*distant);\r
  #endif\r
  // Blue-black toe, muted middle greys, red-orange practicals. Roll\r
  // the very brightest tubes into ivory before the display conversion.\r
  float density=dot(c,vec3(.2126,.7152,.0722));\r
  float shadows=1.-smoothstep(.016,.245,density);\r
  float amber=smoothstep(.014,.34,c.r-c.b);\r
  float cool=smoothstep(-.084,.059,c.b-c.r);\r
  // Keep gold shop windows and white lamp cores distinct from red neon.\r
  float gold=smoothstep(.04,.42,c.g-c.b);\r
  float white=smoothstep(.31,.77,density);\r
  float red=amber*(1.-.73*gold)*(1.-.86*white);\r
  vec3 film=mix(c,vec3(density),.047+.118*shadows*cool);\r
  film*=vec3(.855+.28*amber+.14*white,.992-.193*red,1.066-.17*amber);\r
  film+=shadows*vec3(.0022,.0095,.018)*(.53+.64*cool);\r
  film+=vec3(.043,.006,.011)*amber;\r
  vec3 peak=max(film-.56,0.);\r
  film=min(film,vec3(.56))+peak/(1.+.72*peak);\r
  c=mix(c,film,strength);\r
  // In the rain reference, the shadows retain a blue cast but the\r
  // luminous signs and lit fabric approach silver. Take out more chroma\r
  // as the exposure rises, keeping the same luminance and lamp falloff.\r
  float luma=dot(c,vec3(.2126,.7152,.0722));\r
  float bleach=.078+.196*smoothstep(.065,.38,luma)+.055*amber;\r
  bleach+=.062*(1.-smoothstep(.006,.029,luma));\r
  // Bright blue projections need enough separation from the fog to\r
  // read through the Wheel's rear glass.\r
  bleach=mix(bleach,.083,smoothstep(.092,.296,c.b-c.r));\r
  c=mix(c,vec3(luma),bleach*(.58+.42*strength));\r
  vec2 edge=2.*st-1.;\r
  c*=1.-.15*smoothstep(.38,1.86,dot(edge,edge));\r
  gl_FragColor=vec4(c,1.);\r
  #include <colorspace_fragment>\r
  // Fixed screen grain breaks up fog bands without shimmering at rest.\r
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));\r
  gl_FragColor.rgb+=(grain-.5)*.013*strength;\r
}\r
`?u.uniforms:{},image:{value:r},pixel:{value:x},view:{value:S},market:C,depthMap:{value:g.depthTexture},closeGlow:{value:v.texture},farGlow:{value:y.texture}},defines:{EXTRACT:i,MOBILE:t,CITY_AIR:!!u},vertexShader:`
        varying vec2 st;
        void main(){
          st = .5 + .5*position.xy;
          gl_Position = vec4(position.xy,0.,1.);
        }`,fragmentShader:e}),o=new c(w,a);return o.frustumCulled=!1,o}let D=E(h,g.texture,!0),O=E(h,v.texture),k=E(_,g.texture);if(t){let t=e.getRenderTarget();try{e.setRenderTarget(v),u?.compile(e),e.compile(D,T),e.compile(O,T),e.setRenderTarget(null),e.compile(k,T)}finally{e.setRenderTarget(t)}}return(t,n,r=!1,i=0)=>{e.getDrawingBufferSize(b),(g.width!==b.x||g.height!==b.y)&&(g.setSize(b.x,b.y),v.setSize(Math.ceil(b.x/4),Math.ceil(b.y/4)),y.setSize(Math.ceil(b.x/16),Math.ceil(b.y/16)),x.set(1/b.x,1/b.y)),S.set(n.near,n.far,n.projectionMatrix.elements[5]*b.y*.5),u?.prepare(t,n),e.setRenderTarget(g),e.render(t,n),e.setRenderTarget(v),e.render(D,T),e.setRenderTarget(y),e.render(O,T),u?.draw(e,n,g,r),C.value=u?.marketExposure(n)??i,e.setRenderTarget(null),e.render(k,T)}}var x=e((()=>{u(),g(),v()}));export{b as n,y as r,x as t};