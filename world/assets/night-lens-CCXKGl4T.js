import{n as e,r as t}from"./rolldown-runtime-XkEPn9q7.js";import{$t as n,Lt as r,M as i,d as a,lt as o,nn as s,on as c,r as l,rn as u,tn as d,u as f,w as p,zt as m}from"./three-wF71lUfW.js";var h,g=e((()=>{h=`uniform sampler2D image;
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
`})),_,v=e((()=>{_=`uniform sampler2D image;
uniform highp sampler2D depthMap;
uniform sampler2D closeGlow;
uniform sampler2D farGlow;
uniform vec2 pixel;
uniform vec3 view;
uniform float market;
#ifdef CITY_AIR
  uniform sampler2D weatherField;
  uniform vec3 weatherLevels;
#endif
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
  vec4 frame=texture2D(image,st);
  float z=distanceAt(st);
  // Diffusion before exposure. Work in linear light so a fine lamp
  // blooms across a dark edge without a dark outline. Nearby faces
  // stay in focus and the HUD is composited after this pass.
  float focus=smoothstep(.72,3.4,z);
  float strength=.48+.52*focus;
  #ifdef CITY_AIR
    strength*=1.-.66*weatherLevels.x;
  #endif
  vec2 radius=pixel*clamp(.00094/pixel.y,.72,1.18);
  vec3 soft=scatter(image,radius);
  vec3 c=mix(frame.rgb,soft,.445*strength);
  vec3 glow=scatter(closeGlow,pixel*2.65)*.19+scatter(farGlow,pixel*10.)*.34;
  float bright=max(c.r,max(c.g,c.b));
  c*=1.-shade(z)*(1.-smoothstep(.24,.88,bright));
  // Preserve detail in black steel and separate tungsten from cool sky fill.
  vec3 low=vec3(.82,.92,.99),high=vec3(1.15,1.062,1.015);
  c*=mix(low,high,smoothstep(.022,.49,bright));
  #ifdef CITY_AIR
    vec4 air=texture2D(weatherField,st);
    float shelter=weatherLevels.x, cab=weatherLevels.y, flash=weatherLevels.z;
    // Carry the warmer exposure from the cab down to the occupied windows.
    // Keep faces and gallery lighting close to their original key.
    float ink=smoothstep(.009,.347,bright);
    float range=smoothstep(.5,5.,z);
    float distant=smoothstep(1.6,6.,z);
    float outside=(1.-shelter)*(1.-flash);
    float amount=(.57-.43*shelter+.24*max(cab,outside*(1.-market)*distant))*(.54+.46*range);
    vec3 grade=mix(vec3(.35,.55,.7),vec3(1.105,.91,.793),ink);
    c*=mix(vec3(1.),grade,amount);
    float sky=smoothstep(.6*view.y,.99*view.y,z);
    c*=1.-sky*vec3(.24,.132,.102)*(1.-flash);
    float exposure=smoothstep(.8+cab*.6,2.44+cab*.54,z);
    // Dense clouds are behind the glass. Keep the specular on the
    // foreground drops at full resolution even on a reduced fog buffer.
    float wet=cab*smoothstep(.085,.86,1.-frame.a);
    float transmit=mix(air.a,1.,wet);
    vec3 media=air.rgb*(.87+.42*min(bright,.44))*(1.-.84*wet);
    c=mix(c,c*transmit+media,exposure);
    glow*=mix(1.,transmit,.82*exposure);
  #endif
  if(market>0.) {
    // Wet steel, amber counters and a cool open sky share the frame.
    // Give the dark structure more weight and restrain flare around
    // overlapping lamps. Retain detail in the brighter shop windows.
    float key=max(c.r,max(c.g,c.b));
    float room=smoothstep(.039,.38,key);
    vec3 blue=vec3(.61,.72,.79);
    vec3 stock=mix(blue,vec3(1.34,1.06,.92),room);
    float warm=smoothstep(.0,.33,c.r-c.b);
    stock+=warm*vec3(.15,.04,.0);
    vec3 lit=c*stock;
    vec3 excess=max(lit-.66,vec3(0.));
    vec3 compressed=min(lit,vec3(.66))+excess/(1.+2.36*excess);
    c=mix(c,compressed,market);
    glow*=1.-market*.42;
  }
  // The red-sensitive layer carries warm highlights a little beyond
  // the bright tube. A cyan light keeps a cooler, shorter falloff.
  float ember=max(0.,glow.r-.62*glow.b);
  glow+=strength*(vec3(.38,.049,.027)*ember+.25*glow);
  c+=glow*vec3(1.11,.985,.94)*(1.-clamp(c,0.,1.));
  #ifdef CITY_AIR
    // Cool silver fog and tungsten highlights. Suppress the wash of cyan
    // over the roofline without bleaching the clock or the interior LEDs.
    float key=dot(c,vec3(.2126,.7152,.0722));
    float blue=smoothstep(.003,.059,c.b-c.r);
    float silver=blue*(1.-smoothstep(.14,.53,key));
    vec3 print=mix(c,vec3(key),.085+.29*silver);
    print*=mix(vec3(.76,.78,.81),vec3(1.15,1.13,1.08),smoothstep(.004,.109,key));
    print+=vec3(.014,.029,.034)*smoothstep(.31,.78,key);
    c=mix(c,print,outside*distant);
  #endif
  // Blue-black toe, muted middle greys, red-orange practicals. Roll
  // the very brightest tubes into ivory before the display conversion.
  float density=dot(c,vec3(.2126,.7152,.0722));
  float shadows=1.-smoothstep(.016,.245,density);
  float amber=smoothstep(.014,.34,c.r-c.b);
  float cool=smoothstep(-.084,.059,c.b-c.r);
  // Keep gold shop windows and white lamp cores distinct from red neon.
  float gold=smoothstep(.04,.42,c.g-c.b);
  float white=smoothstep(.31,.77,density);
  float red=amber*(1.-.73*gold)*(1.-.86*white);
  vec3 film=mix(c,vec3(density),.047+.118*shadows*cool);
  film*=vec3(.855+.28*amber+.14*white,.992-.193*red,1.066-.17*amber);
  film+=shadows*vec3(.0022,.0095,.018)*(.53+.64*cool);
  film+=vec3(.043,.006,.011)*amber;
  vec3 peak=max(film-.56,0.);
  film=min(film,vec3(.56))+peak/(1.+.72*peak);
  c=mix(c,film,strength);
  // In the rain reference, the shadows retain a blue cast but the
  // luminous signs and lit fabric approach silver. Take out more chroma
  // as the exposure rises, keeping the same luminance and lamp falloff.
  float luma=dot(c,vec3(.2126,.7152,.0722));
  float bleach=.078+.196*smoothstep(.065,.38,luma)+.055*amber;
  bleach+=.062*(1.-smoothstep(.006,.029,luma));
  // Bright blue projections need enough separation from the fog to
  // read through the Wheel's rear glass.
  bleach=mix(bleach,.083,smoothstep(.092,.296,c.b-c.r));
  c=mix(c,vec3(luma),bleach*(.58+.42*strength));
  vec2 edge=2.*st-1.;
  c*=1.-.15*smoothstep(.38,1.86,dot(edge,edge));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  // Fixed screen grain breaks up fog bands without shimmering at rest.
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  gl_FragColor.rgb+=(grain-.5)*.013*strength;
}\r
`})),y=t({nightLens:()=>b});function b(e,t,l){let g=new c(1,1,{colorSpace:r,depthTexture:new p(1,1,d),samples:t?0:Math.min(2,e.capabilities.maxSamples)}),v=new c(1,1,{depthBuffer:!1}),y=v.clone(),b=new s,x=new s,S=new u,C=new n(0),w=new f;w.setAttribute(`position`,new i([-1,-1,0,3,-1,0,-1,3,0],3));let T=new a;function E(e,n,r=!1){let i=new m({name:`CityLens`,depthWrite:!1,depthTest:!1,uniforms:{...l&&e===`uniform sampler2D image;
uniform highp sampler2D depthMap;
uniform sampler2D closeGlow;
uniform sampler2D farGlow;
uniform vec2 pixel;
uniform vec3 view;
uniform float market;
#ifdef CITY_AIR
  uniform sampler2D weatherField;
  uniform vec3 weatherLevels;
#endif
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
  vec4 frame=texture2D(image,st);
  float z=distanceAt(st);
  // Diffusion before exposure. Work in linear light so a fine lamp
  // blooms across a dark edge without a dark outline. Nearby faces
  // stay in focus and the HUD is composited after this pass.
  float focus=smoothstep(.72,3.4,z);
  float strength=.48+.52*focus;
  #ifdef CITY_AIR
    strength*=1.-.66*weatherLevels.x;
  #endif
  vec2 radius=pixel*clamp(.00094/pixel.y,.72,1.18);
  vec3 soft=scatter(image,radius);
  vec3 c=mix(frame.rgb,soft,.445*strength);
  vec3 glow=scatter(closeGlow,pixel*2.65)*.19+scatter(farGlow,pixel*10.)*.34;
  float bright=max(c.r,max(c.g,c.b));
  c*=1.-shade(z)*(1.-smoothstep(.24,.88,bright));
  // Preserve detail in black steel and separate tungsten from cool sky fill.
  vec3 low=vec3(.82,.92,.99),high=vec3(1.15,1.062,1.015);
  c*=mix(low,high,smoothstep(.022,.49,bright));
  #ifdef CITY_AIR
    vec4 air=texture2D(weatherField,st);
    float shelter=weatherLevels.x, cab=weatherLevels.y, flash=weatherLevels.z;
    // Carry the warmer exposure from the cab down to the occupied windows.
    // Keep faces and gallery lighting close to their original key.
    float ink=smoothstep(.009,.347,bright);
    float range=smoothstep(.5,5.,z);
    float distant=smoothstep(1.6,6.,z);
    float outside=(1.-shelter)*(1.-flash);
    float amount=(.57-.43*shelter+.24*max(cab,outside*(1.-market)*distant))*(.54+.46*range);
    vec3 grade=mix(vec3(.35,.55,.7),vec3(1.105,.91,.793),ink);
    c*=mix(vec3(1.),grade,amount);
    float sky=smoothstep(.6*view.y,.99*view.y,z);
    c*=1.-sky*vec3(.24,.132,.102)*(1.-flash);
    float exposure=smoothstep(.8+cab*.6,2.44+cab*.54,z);
    // Dense clouds are behind the glass. Keep the specular on the
    // foreground drops at full resolution even on a reduced fog buffer.
    float wet=cab*smoothstep(.085,.86,1.-frame.a);
    float transmit=mix(air.a,1.,wet);
    vec3 media=air.rgb*(.87+.42*min(bright,.44))*(1.-.84*wet);
    c=mix(c,c*transmit+media,exposure);
    glow*=mix(1.,transmit,.82*exposure);
  #endif
  if(market>0.) {
    // Wet steel, amber counters and a cool open sky share the frame.
    // Give the dark structure more weight and restrain flare around
    // overlapping lamps. Retain detail in the brighter shop windows.
    float key=max(c.r,max(c.g,c.b));
    float room=smoothstep(.039,.38,key);
    vec3 blue=vec3(.61,.72,.79);
    vec3 stock=mix(blue,vec3(1.34,1.06,.92),room);
    float warm=smoothstep(.0,.33,c.r-c.b);
    stock+=warm*vec3(.15,.04,.0);
    vec3 lit=c*stock;
    vec3 excess=max(lit-.66,vec3(0.));
    vec3 compressed=min(lit,vec3(.66))+excess/(1.+2.36*excess);
    c=mix(c,compressed,market);
    glow*=1.-market*.42;
  }
  // The red-sensitive layer carries warm highlights a little beyond
  // the bright tube. A cyan light keeps a cooler, shorter falloff.
  float ember=max(0.,glow.r-.62*glow.b);
  glow+=strength*(vec3(.38,.049,.027)*ember+.25*glow);
  c+=glow*vec3(1.11,.985,.94)*(1.-clamp(c,0.,1.));
  #ifdef CITY_AIR
    // Cool silver fog and tungsten highlights. Suppress the wash of cyan
    // over the roofline without bleaching the clock or the interior LEDs.
    float key=dot(c,vec3(.2126,.7152,.0722));
    float blue=smoothstep(.003,.059,c.b-c.r);
    float silver=blue*(1.-smoothstep(.14,.53,key));
    vec3 print=mix(c,vec3(key),.085+.29*silver);
    print*=mix(vec3(.76,.78,.81),vec3(1.15,1.13,1.08),smoothstep(.004,.109,key));
    print+=vec3(.014,.029,.034)*smoothstep(.31,.78,key);
    c=mix(c,print,outside*distant);
  #endif
  // Blue-black toe, muted middle greys, red-orange practicals. Roll
  // the very brightest tubes into ivory before the display conversion.
  float density=dot(c,vec3(.2126,.7152,.0722));
  float shadows=1.-smoothstep(.016,.245,density);
  float amber=smoothstep(.014,.34,c.r-c.b);
  float cool=smoothstep(-.084,.059,c.b-c.r);
  // Keep gold shop windows and white lamp cores distinct from red neon.
  float gold=smoothstep(.04,.42,c.g-c.b);
  float white=smoothstep(.31,.77,density);
  float red=amber*(1.-.73*gold)*(1.-.86*white);
  vec3 film=mix(c,vec3(density),.047+.118*shadows*cool);
  film*=vec3(.855+.28*amber+.14*white,.992-.193*red,1.066-.17*amber);
  film+=shadows*vec3(.0022,.0095,.018)*(.53+.64*cool);
  film+=vec3(.043,.006,.011)*amber;
  vec3 peak=max(film-.56,0.);
  film=min(film,vec3(.56))+peak/(1.+.72*peak);
  c=mix(c,film,strength);
  // In the rain reference, the shadows retain a blue cast but the
  // luminous signs and lit fabric approach silver. Take out more chroma
  // as the exposure rises, keeping the same luminance and lamp falloff.
  float luma=dot(c,vec3(.2126,.7152,.0722));
  float bleach=.078+.196*smoothstep(.065,.38,luma)+.055*amber;
  bleach+=.062*(1.-smoothstep(.006,.029,luma));
  // Bright blue projections need enough separation from the fog to
  // read through the Wheel's rear glass.
  bleach=mix(bleach,.083,smoothstep(.092,.296,c.b-c.r));
  c=mix(c,vec3(luma),bleach*(.58+.42*strength));
  vec2 edge=2.*st-1.;
  c*=1.-.15*smoothstep(.38,1.86,dot(edge,edge));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  // Fixed screen grain breaks up fog bands without shimmering at rest.
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  gl_FragColor.rgb+=(grain-.5)*.013*strength;
}\r
`?l.uniforms:{},image:{value:n},pixel:{value:x},view:{value:S},market:C,depthMap:{value:g.depthTexture},closeGlow:{value:v.texture},farGlow:{value:y.texture}},defines:{EXTRACT:r,MOBILE:t,CITY_AIR:!!l},vertexShader:`
        varying vec2 st;
        void main(){
          st = .5 + .5*position.xy;
          gl_Position = vec4(position.xy,0.,1.);
        }`,fragmentShader:e}),a=new o(w,i);return a.frustumCulled=!1,a}let D=E(h,g.texture,!0),O=E(h,v.texture),k=E(_,g.texture);if(t){let t=e.getRenderTarget();try{e.setRenderTarget(v),l?.compile(e),e.compile(D,T),e.compile(O,T),e.setRenderTarget(null),e.compile(k,T)}finally{e.setRenderTarget(t)}}return(t,n,r=!1,i=0)=>{e.getDrawingBufferSize(b),(g.width!==b.x||g.height!==b.y)&&(g.setSize(b.x,b.y),v.setSize(Math.ceil(b.x/4),Math.ceil(b.y/4)),y.setSize(Math.ceil(b.x/16),Math.ceil(b.y/16)),x.set(1/b.x,1/b.y)),S.set(n.near,n.far,n.projectionMatrix.elements[5]*b.y*.5),l?.prepare(t,n),e.setRenderTarget(g),e.render(t,n),e.setRenderTarget(v),e.render(D,T),e.setRenderTarget(y),e.render(O,T),l?.draw(e,n,g,r),C.value=l?.marketExposure(n)??i,e.setRenderTarget(null),e.render(k,T)}}var x=e((()=>{l(),g(),v()}));export{b as n,y as r,x as t};