import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Et as t,M as n,an as r,lt as i,ot as a,r as o,u as s,wt as c,zt as l}from"./three-C7MuTKpE.js";import{Ot as u,kt as d}from"./stock-BUNyc0cY.js";import{l as f}from"./shoppers-CteBXaFe.js";import{a as p,c as m,f as h,o as g,r as _,s as v,u as y}from"./harbor-lights-BL0mlo2z.js";var b=e((()=>{}));function x(){let e=[];function t(t,n,r,i,a=0,o=i,s=a){let c=[r,a,t],l=[i,a,t],u=[r,s,n],d=[o,s,n];e.push(...c,...u,...l,...l,...u,...d)}t(-70,-22.2,-60,90),t(-22.2,-11,-60,-16.6),t(-22.2,-11,2,90),t(-11,v,-60,-40),t(-11,v,-40,p,-_),t(-11,v,p,90),t(v,m,-60,y),t(v,m,y,p,-_,h,0),e.push(p,0,v,h,0,m,90,0,v,90,0,v,h,0,m,90,0,m),t(m,70,-60,90);let r=new s;return r.setAttribute(`position`,new n(e,3)),r}function S(e,n,o,s,d={}){let f=new r(1,1);o.addEventListener(`abort`,()=>f.dispose(),{once:!0});let p=new c,m={...d,grain:{value:u()},mirror:{value:f.texture},seconds:{value:0}},h=new i(s?new t(220,220).rotateX(-Math.PI/2):x(),new l({defines:{MARKET_TOUCH:n&&!s,SCANNERS:!!d.scanners,RELIEF:!!d.relief},uniforms:m,vertexShader:`
      varying vec3 point;
      varying vec2 streetPoint;
      varying vec4 clip;
      void main() {
        streetPoint = position.xz;
        point = (modelMatrix * vec4(position,1.)).xyz;
        clip = projectionMatrix * viewMatrix * vec4(point,1.);
        gl_Position = clip;
      }`,fragmentShader:s??(d.scanners?`// The scanner axis leans as the courier banks. Both positions are in
// market metres, with the axis anchored at the plane of the street.
uniform vec4 scanners[2];
float scanFalloff(vec3 p) {
  vec2 a = p.xz - (scanners[0].xy + p.y*scanners[0].zw);
  vec2 b = p.xz - (scanners[1].xy + p.y*scanners[1].zw);
  float r = max(.16,1.37-.26*p.y);
  float reach = max(0.,1.-min(dot(a,a),dot(b,b))/(r*r));
  return reach*reach*(1.-smoothstep(3.9,4.4,p.y));
}
uniform sampler2D grain;
uniform sampler2D mirror;
#ifdef RELIEF
uniform sampler2D relief;
#endif
uniform float seconds;
varying vec3 point;
varying vec2 streetPoint;
varying vec4 clip;

float noise(vec2 pos) { return texture2D(grain,pos).r; }

// Read a stable random value per cobble or rain cell. An implicit mip
// lookup would collapse to grey at every boundary between cells.
float cell(vec2 tile) {
  return texelFetch(grain,ivec2(floor(tile)) & 255,0).r;
}

void main() {
  vec2 p = streetPoint;
  // Follow the real turn from Pike Street onto Pike Place.
  float side = dot(p,vec2(.29436,.9557));
  float x = min(length(vec2(p.x,min(0.,p.y))),length(vec2(side,min(0.,dot(p,vec2(.9557,-.29436))))));
  x=mix(x,abs(p.y+9.4),smoothstep(28.,33.,p.x));
  bool lower = p.x < -5.08 && p.y < -6.09 && p.y >= -11.;
  if(lower) x=abs(p.y+8.55);
  float edge = smoothstep(2.75,2.79,x);
  float gravel = noise(p*.87);
  float low = noise(p*vec2(.0028,.0041));
  float fleck = noise(p*.123);
  float distanceToEye = distance(cameraPosition,point);

  // The brick courses hold water along their worn shoulders. Let the
  // mortar disappear when the camera can no longer resolve a joint.
  vec2 scale = mix(vec2(.29,.145),vec2(.85,.65),edge);
  float turn = step(4.,p.x-p.y*.45);
  vec2 course = mix(p,vec2(dot(p,vec2(.9557,-.29436)),side),turn);
  vec2 tile = course/scale;
  float footprint = max(fwidth(tile.x),fwidth(tile.y));
  tile.x += .5*mod(floor(tile.y),2.);
  float brick = mix(cell(tile),.5,smoothstep(.53,1.4,footprint));
  vec2 seam = abs(fract(tile+.5)-.5)*scale;
  float joint = min(seam.x,seam.y)-.006*(fleck-.5);
  float detail = 1.-smoothstep(.004,.038,fwidth(joint));
  float crown = smoothstep(.004,.023,joint);
  #ifdef RELIEF
    // Slopes from the worn clay and broken edges. Rotate with the street
    // around the bend. The sidewalk retains its larger concrete slabs.
    vec3 stone=texture2D(relief,vec2(-course.y,course.x)/1.92).rgb;
    vec2 slopeLocal=vec2(stone.b-.5,.5-stone.r);
    vec2 ridge=mix(slopeLocal,mat2(.9557,-.29436,.29436,.9557)*slopeLocal,turn);
    brick=mix(stone.g,brick,edge);
    crown=mix(smoothstep(.23,.54,stone.g),crown,edge);
    joint=mix(max(0.,.045*(stone.g-.21)),joint,edge);
    detail=mix(1.-smoothstep(.19,.84,footprint),detail,edge);
  #endif
  float pool = low + .083*(fleck-.5) + .12*(.5-brick) + .18*(1.-crown)*detail;
  float puddle = smoothstep(.32,.57,pool);
  float outdoor = max(smoothstep(-9.95,-6.5,p.y),smoothstep(4.,5.,p.x));
  if(lower) outdoor = .94;
  float kitchen = 1.-smoothstep(4.7,5.,abs(p.x-41.));
  outdoor*=1.-kitchen*smoothstep(-5.4,-4.95,p.y);
  float wet = (.32+.68*puddle)*(.24+.76*outdoor);
  vec2 uv = clip.xy/clip.w * vec2(.5,-.5)+.5;

  // Give each pool an offset impact and a different phase.
  vec2 grid = p * 4.;
  float seed = cell(grid);
  float age = fract(seconds * 1.65 + seed * 8.);
  vec2 center = .34 + .32 * fract(vec2(27., 17.)*seed);
  float radius = length(fract(grid)-center);
  float ring = (1.-smoothstep(0.,.06,abs(radius - .34*age))) * (1.-age) * step(.66,seed) * max(lower ? 1. : step(-6.42,p.y), step(5.,p.x))*outdoor;
  ring *= (.2+.8*puddle)*(1.-smoothstep(4.,12.,distanceToEye));
  // Water joins the joints first. A raised brick has a rough, tilted
  // crown; a submerged one takes the smoother slope of the water.
  float wave = noise(p*vec2(.013,.027)) - .5;
  float rough = 1.-.91*wet;
  vec2 slope = vec2(wave,brick-.5)*vec2(.014,.067)*rough;
  #ifdef RELIEF
    vec3 V=normalize(cameraPosition-point);
    vec3 bend=(viewMatrix*vec4(ridge.x,0.,ridge.y,0.)).xyz;
    // Grazing light stretches across the vertical axis of the mirror.
    // Where water covers the clay the fine relief is submerged.
    vec2 facet=vec2(bend.x*max(.18,V.y),dot(V.xz,ridge));
    slope+=facet*(.046+.29*rough)*detail*(1.-edge);
  #endif
  slope += vec2(.079,.11)*ring*(fract(grid)-center);
  vec2 scatter = vec2(gravel-.5, wave+.29*(fleck-.5))*vec2(.008,.082)*(.24+.76*rough);
  vec3 light = texture2D(mirror,uv+slope+scatter).rgb;
  light += .76*texture2D(mirror,uv+slope-scatter*.79).rgb;
  #ifdef MARKET_TOUCH
    light /= 1.76;
  #else
    light += .48*texture2D(mirror,uv+slope+scatter*2.1).rgb;
    light /= 2.24;
  #endif
  float facing = normalize(cameraPosition-point).y;
  float shine = (.3+.76*wet) * (1.13-.81*facing);
  float glint = (.78+.22*fleck)+(.52-.47*wet)*(gravel-.5);
  #ifdef RELIEF
    glint*=1.+detail*(1.-edge)*(.86*(stone.g-.55)+.53*ridge.x);
  #endif
  vec3 color = light * shine * glint * (.78 + .51*max(light.r,light.b));
  color += vec3(.007,.013,.019) * (.18+gravel) * (.76+edge*.72);
  color += mix(vec3(.057,.018,.009),vec3(.009,.013,.016),edge)*(.24+fleck)*(1.-.5*wet);
  color += vec3(.31,.097,.022)*exp(-abs(10.+p.y)*.84)*exp(-max(0.,abs(p.x)-5.)) + vec3(.15,.05,.009)*exp(-abs(side+4.5)*.82)*smoothstep(4.,7.,p.x)*(.33+fleck);
  color += (vec3(.066,.11,.15)+light*.56)*ring;
  #ifdef SCANNERS
    float scan = scanFalloff(vec3(p.x,0.,p.y))*outdoor;
    color += vec3(.043,.276,.372)*scan*(glint+.5*ring)*(.43+.57*crown);
  #endif
  color *= .99+(.54-.42*wet)*(brick-.5);
  // A narrow lip catches the lamps. Soften the seam under standing
  // water and when it falls below a pixel.
  float lip = detail*(1.-crown)*smoothstep(.001,.009,joint);
  color += (.014+light*.58)*lip*(.22+fleck)*(.96-.68*wet);
  color *= 1.-detail*(.82-.69*wet)*(1.-smoothstep(.001,.009,joint));
  if (abs(x-2.75)<.098) {
    float slot = step(.48, fract(length(p)*15.))*step(abs(x-2.75),.073);
    color *= .65-.63*slot;
  }
  float contact = min(smoothstep(-6.8,-5.7,p.x), smoothstep(-10.02,-9.6,p.y)+step(5.,p.x));
  if (p.x>5.5 && p.x<28.) contact *= smoothstep(-4.6,-3.7,side);
  // Ground the casting and boots with soft contact shadows.
  vec2 pig=mat2(.921,.389,-.389,.921)*(p-vec2(1.42,-5.45));
  contact*=.36+.64*smoothstep(.1,.65,length(pig*vec2(.58,1.)));
  contact*=.14+.86*smoothstep(.055,.19,length(vec2(abs(pig.x-.04)-.45,abs(pig.y)-.19)));
  contact*=.18+.82*smoothstep(.21,.54,length((p-vec2(-2.9,-9.25))*vec2(.8,1.3)));
  color += vec3(.31,.107,.024)*kitchen*exp(-abs(.5-p.y)*.95)*(.33+fleck);
  if(lower) {
    contact=1.-smoothstep(1.4,2.44,x);
    color+=vec3(.12,.01,.008)*exp(-.5*abs(23.6+p.x))*(.2+wet);
  }
  color *= .16+.84*contact;
  color += vec3(.24,.064,.008)*kitchen*exp(-abs(p.y+3.4)*.74)*(.14+wet*.61);
  float distanceFog = smoothstep(16.,39.,distanceToEye);
  gl_FragColor = vec4(mix(color,vec3(.013,.064,.081),distanceFog),1.);
  #include <colorspace_fragment>
}
`:`uniform sampler2D grain;
uniform sampler2D mirror;
#ifdef RELIEF
uniform sampler2D relief;
#endif
uniform float seconds;
varying vec3 point;
varying vec2 streetPoint;
varying vec4 clip;

float noise(vec2 pos) { return texture2D(grain,pos).r; }

// Read a stable random value per cobble or rain cell. An implicit mip
// lookup would collapse to grey at every boundary between cells.
float cell(vec2 tile) {
  return texelFetch(grain,ivec2(floor(tile)) & 255,0).r;
}

void main() {
  vec2 p = streetPoint;
  // Follow the real turn from Pike Street onto Pike Place.
  float side = dot(p,vec2(.29436,.9557));
  float x = min(length(vec2(p.x,min(0.,p.y))),length(vec2(side,min(0.,dot(p,vec2(.9557,-.29436))))));
  x=mix(x,abs(p.y+9.4),smoothstep(28.,33.,p.x));
  bool lower = p.x < -5.08 && p.y < -6.09 && p.y >= -11.;
  if(lower) x=abs(p.y+8.55);
  float edge = smoothstep(2.75,2.79,x);
  float gravel = noise(p*.87);
  float low = noise(p*vec2(.0028,.0041));
  float fleck = noise(p*.123);
  float distanceToEye = distance(cameraPosition,point);

  // The brick courses hold water along their worn shoulders. Let the
  // mortar disappear when the camera can no longer resolve a joint.
  vec2 scale = mix(vec2(.29,.145),vec2(.85,.65),edge);
  float turn = step(4.,p.x-p.y*.45);
  vec2 course = mix(p,vec2(dot(p,vec2(.9557,-.29436)),side),turn);
  vec2 tile = course/scale;
  float footprint = max(fwidth(tile.x),fwidth(tile.y));
  tile.x += .5*mod(floor(tile.y),2.);
  float brick = mix(cell(tile),.5,smoothstep(.53,1.4,footprint));
  vec2 seam = abs(fract(tile+.5)-.5)*scale;
  float joint = min(seam.x,seam.y)-.006*(fleck-.5);
  float detail = 1.-smoothstep(.004,.038,fwidth(joint));
  float crown = smoothstep(.004,.023,joint);
  #ifdef RELIEF
    // Slopes from the worn clay and broken edges. Rotate with the street
    // around the bend. The sidewalk retains its larger concrete slabs.
    vec3 stone=texture2D(relief,vec2(-course.y,course.x)/1.92).rgb;
    vec2 slopeLocal=vec2(stone.b-.5,.5-stone.r);
    vec2 ridge=mix(slopeLocal,mat2(.9557,-.29436,.29436,.9557)*slopeLocal,turn);
    brick=mix(stone.g,brick,edge);
    crown=mix(smoothstep(.23,.54,stone.g),crown,edge);
    joint=mix(max(0.,.045*(stone.g-.21)),joint,edge);
    detail=mix(1.-smoothstep(.19,.84,footprint),detail,edge);
  #endif
  float pool = low + .083*(fleck-.5) + .12*(.5-brick) + .18*(1.-crown)*detail;
  float puddle = smoothstep(.32,.57,pool);
  float outdoor = max(smoothstep(-9.95,-6.5,p.y),smoothstep(4.,5.,p.x));
  if(lower) outdoor = .94;
  float kitchen = 1.-smoothstep(4.7,5.,abs(p.x-41.));
  outdoor*=1.-kitchen*smoothstep(-5.4,-4.95,p.y);
  float wet = (.32+.68*puddle)*(.24+.76*outdoor);
  vec2 uv = clip.xy/clip.w * vec2(.5,-.5)+.5;

  // Give each pool an offset impact and a different phase.
  vec2 grid = p * 4.;
  float seed = cell(grid);
  float age = fract(seconds * 1.65 + seed * 8.);
  vec2 center = .34 + .32 * fract(vec2(27., 17.)*seed);
  float radius = length(fract(grid)-center);
  float ring = (1.-smoothstep(0.,.06,abs(radius - .34*age))) * (1.-age) * step(.66,seed) * max(lower ? 1. : step(-6.42,p.y), step(5.,p.x))*outdoor;
  ring *= (.2+.8*puddle)*(1.-smoothstep(4.,12.,distanceToEye));
  // Water joins the joints first. A raised brick has a rough, tilted
  // crown; a submerged one takes the smoother slope of the water.
  float wave = noise(p*vec2(.013,.027)) - .5;
  float rough = 1.-.91*wet;
  vec2 slope = vec2(wave,brick-.5)*vec2(.014,.067)*rough;
  #ifdef RELIEF
    vec3 V=normalize(cameraPosition-point);
    vec3 bend=(viewMatrix*vec4(ridge.x,0.,ridge.y,0.)).xyz;
    // Grazing light stretches across the vertical axis of the mirror.
    // Where water covers the clay the fine relief is submerged.
    vec2 facet=vec2(bend.x*max(.18,V.y),dot(V.xz,ridge));
    slope+=facet*(.046+.29*rough)*detail*(1.-edge);
  #endif
  slope += vec2(.079,.11)*ring*(fract(grid)-center);
  vec2 scatter = vec2(gravel-.5, wave+.29*(fleck-.5))*vec2(.008,.082)*(.24+.76*rough);
  vec3 light = texture2D(mirror,uv+slope+scatter).rgb;
  light += .76*texture2D(mirror,uv+slope-scatter*.79).rgb;
  #ifdef MARKET_TOUCH
    light /= 1.76;
  #else
    light += .48*texture2D(mirror,uv+slope+scatter*2.1).rgb;
    light /= 2.24;
  #endif
  float facing = normalize(cameraPosition-point).y;
  float shine = (.3+.76*wet) * (1.13-.81*facing);
  float glint = (.78+.22*fleck)+(.52-.47*wet)*(gravel-.5);
  #ifdef RELIEF
    glint*=1.+detail*(1.-edge)*(.86*(stone.g-.55)+.53*ridge.x);
  #endif
  vec3 color = light * shine * glint * (.78 + .51*max(light.r,light.b));
  color += vec3(.007,.013,.019) * (.18+gravel) * (.76+edge*.72);
  color += mix(vec3(.057,.018,.009),vec3(.009,.013,.016),edge)*(.24+fleck)*(1.-.5*wet);
  color += vec3(.31,.097,.022)*exp(-abs(10.+p.y)*.84)*exp(-max(0.,abs(p.x)-5.)) + vec3(.15,.05,.009)*exp(-abs(side+4.5)*.82)*smoothstep(4.,7.,p.x)*(.33+fleck);
  color += (vec3(.066,.11,.15)+light*.56)*ring;
  #ifdef SCANNERS
    float scan = scanFalloff(vec3(p.x,0.,p.y))*outdoor;
    color += vec3(.043,.276,.372)*scan*(glint+.5*ring)*(.43+.57*crown);
  #endif
  color *= .99+(.54-.42*wet)*(brick-.5);
  // A narrow lip catches the lamps. Soften the seam under standing
  // water and when it falls below a pixel.
  float lip = detail*(1.-crown)*smoothstep(.001,.009,joint);
  color += (.014+light*.58)*lip*(.22+fleck)*(.96-.68*wet);
  color *= 1.-detail*(.82-.69*wet)*(1.-smoothstep(.001,.009,joint));
  if (abs(x-2.75)<.098) {
    float slot = step(.48, fract(length(p)*15.))*step(abs(x-2.75),.073);
    color *= .65-.63*slot;
  }
  float contact = min(smoothstep(-6.8,-5.7,p.x), smoothstep(-10.02,-9.6,p.y)+step(5.,p.x));
  if (p.x>5.5 && p.x<28.) contact *= smoothstep(-4.6,-3.7,side);
  // Ground the casting and boots with soft contact shadows.
  vec2 pig=mat2(.921,.389,-.389,.921)*(p-vec2(1.42,-5.45));
  contact*=.36+.64*smoothstep(.1,.65,length(pig*vec2(.58,1.)));
  contact*=.14+.86*smoothstep(.055,.19,length(vec2(abs(pig.x-.04)-.45,abs(pig.y)-.19)));
  contact*=.18+.82*smoothstep(.21,.54,length((p-vec2(-2.9,-9.25))*vec2(.8,1.3)));
  color += vec3(.31,.107,.024)*kitchen*exp(-abs(.5-p.y)*.95)*(.33+fleck);
  if(lower) {
    contact=1.-smoothstep(1.4,2.44,x);
    color+=vec3(.12,.01,.008)*exp(-.5*abs(23.6+p.x))*(.2+wet);
  }
  color *= .16+.84*contact;
  color += vec3(.24,.064,.008)*kitchen*exp(-abs(p.y+3.4)*.74)*(.14+wet*.61);
  float distanceFog = smoothstep(16.,39.,distanceToEye);
  gl_FragColor = vec4(mix(color,vec3(.013,.064,.081),distanceFog),1.);
  #include <colorspace_fragment>
}
`)}));e.add(h);let g=e.getObjectByName(`rain`),_=-1/0;function v(t,r,i,o,s){if(m.seconds.value=i,r.rotation.x>=a.degToRad(r.fov/2)){_=-1/0;return}if(!o&&i-_<.1)return;_=i;let c=t.domElement.width,l=t.domElement.height,u=Math.min(.65,(n?600:900)/Math.max(c,l));f.setSize(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(l*u))),p.copy(r),p.position.y=s?2*e.position.y-r.position.y:r.position.y-3.24,p.rotation.x*=-1;let d=g?.visible;g&&(g.visible=!1),h.visible=!1;let v=t.getRenderTarget();try{t.setRenderTarget(f),t.render(s??e,p)}finally{t.setRenderTarget(v),h.visible=!0,g&&(g.visible=!!d)}}return v.prepare=(t,n)=>{let r=t.getRenderTarget();try{return t.setRenderTarget(f),t.compileAsync(e,n)}finally{t.setRenderTarget(r)}},v}var C=e((()=>{o(),d(),b(),f(),g()}));export{S as n,C as t};