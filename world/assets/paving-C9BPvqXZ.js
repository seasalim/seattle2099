import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as t,Et as n,M as r,in as i,lt as a,ot as o,r as s,sn as c,u as l,wt as u}from"./three-DD_OUfAr.js";import{C as d,w as f}from"./sound-session-CiElLqxq.js";import{l as p}from"./shoppers-A-s92MQx.js";import{c as m,l as h,s as g,t as _}from"./junction-CXv-08WN.js";import{a as v,c as y,i as b,o as x,r as S,t as C,u as w}from"./lower-route-DstL2arG.js";var T=e((()=>{}));function E(){let e=[];function t(t,n,r,i,a=0,o=i,s=a){let c=[r,a,t],l=[i,a,t],u=[r,s,n],d=[o,s,n];e.push(...c,...u,...l,...l,...u,...d)}t(-70,-22.2,-60,90),t(-22.2,-11,-60,-16.6),t(-22.2,-11,2,90),t(-11,v,-60,-40),t(-11,v,-40,S,-C),t(-11,v,S,90),t(v,x,-60,y),t(v,x,y,S,-C,w,0),e.push(S,0,v,w,0,x,90,0,v,90,0,v,w,0,x,90,0,x),t(x,70,-60,90);let n=new l;return n.setAttribute(`position`,new r(e,3)),n}function D(e,r,s,l,f={}){let p=new c(1,1);s.addEventListener(`abort`,()=>p.dispose(),{once:!0});let g=new u,v={...f,grain:{value:d()},mirror:{value:p.texture},counter:{value:new i(m,h,_)},seconds:{value:0}},y=new a(l?new n(220,220).rotateX(-Math.PI/2):E(),new t({defines:{MARKET_TOUCH:r&&!l,SCANNERS:!!f.scanners,RELIEF:!!f.relief},uniforms:v,vertexShader:`
      varying vec3 point;
      varying vec2 streetPoint;
      varying vec4 clip;
      void main() {
        streetPoint = position.xz;
        point = (modelMatrix * vec4(position,1.)).xyz;
        clip = projectionMatrix * viewMatrix * vec4(point,1.);
        gl_Position = clip;
      }`,fragmentShader:l??(f.scanners?`// The scanner axis leans as the courier banks. Both positions are in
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
// The ramen counter and, last, the edge of its awning.
uniform vec3 counter;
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
  float kitchen = 1.-smoothstep(4.7,5.,abs(p.x-counter.x));
  outdoor*=1.-kitchen*smoothstep(counter.z-.1,counter.z+.35,p.y);
  float wet = (.32+.68*puddle)*(.24+.76*outdoor);
  vec2 uv = clip.xy/clip.w * vec2(.5,-.5)+.5;

  // Give each pool an offset impact and a different phase.
  vec2 grid = p * 4.;
  float seed = cell(grid);
  float age = fract(seconds * 1.65 + seed * 8.);
  vec2 center = .34 + .32 * fract(vec2(27., 17.)*seed);
  float radius = length(fract(grid)-center);
  float ring = (1.-smoothstep(0.,.06,abs(radius - .34*age))) * (1.-age) * step(.66,seed) * max(lower ? 1. : step(-6.42,p.y), step(5.,p.x))*outdoor;
  // No drop lands behind the edge of the awning.
  ring *= 1.-kitchen*step(counter.z,.25*(floor(grid.y)+center.y));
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
  color += vec3(.31,.107,.024)*kitchen*exp(-abs(counter.y-p.y)*.95)*(.33+fleck);
  if(lower) {
    contact=1.-smoothstep(1.4,2.44,x);
    color+=vec3(.12,.01,.008)*exp(-.5*abs(23.6+p.x))*(.2+wet);
  }
  color *= .16+.84*contact;
  color += vec3(.24,.064,.008)*kitchen*exp(-abs(p.y-counter.y+2.4)*.74)*(.14+wet*.61);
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
// The ramen counter and, last, the edge of its awning.
uniform vec3 counter;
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
  float kitchen = 1.-smoothstep(4.7,5.,abs(p.x-counter.x));
  outdoor*=1.-kitchen*smoothstep(counter.z-.1,counter.z+.35,p.y);
  float wet = (.32+.68*puddle)*(.24+.76*outdoor);
  vec2 uv = clip.xy/clip.w * vec2(.5,-.5)+.5;

  // Give each pool an offset impact and a different phase.
  vec2 grid = p * 4.;
  float seed = cell(grid);
  float age = fract(seconds * 1.65 + seed * 8.);
  vec2 center = .34 + .32 * fract(vec2(27., 17.)*seed);
  float radius = length(fract(grid)-center);
  float ring = (1.-smoothstep(0.,.06,abs(radius - .34*age))) * (1.-age) * step(.66,seed) * max(lower ? 1. : step(-6.42,p.y), step(5.,p.x))*outdoor;
  // No drop lands behind the edge of the awning.
  ring *= 1.-kitchen*step(counter.z,.25*(floor(grid.y)+center.y));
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
  color += vec3(.31,.107,.024)*kitchen*exp(-abs(counter.y-p.y)*.95)*(.33+fleck);
  if(lower) {
    contact=1.-smoothstep(1.4,2.44,x);
    color+=vec3(.12,.01,.008)*exp(-.5*abs(23.6+p.x))*(.2+wet);
  }
  color *= .16+.84*contact;
  color += vec3(.24,.064,.008)*kitchen*exp(-abs(p.y-counter.y+2.4)*.74)*(.14+wet*.61);
  float distanceFog = smoothstep(16.,39.,distanceToEye);
  gl_FragColor = vec4(mix(color,vec3(.013,.064,.081),distanceFog),1.);
  #include <colorspace_fragment>
}
`)}));e.add(y);let b=e.getObjectByName(`rain`),x=-1/0;function S(t,n,i,a,s){if(v.seconds.value=i,n.rotation.x>=o.degToRad(n.fov/2)){x=-1/0;return}if(!a&&i-x<.1)return;x=i;let c=t.domElement.width,l=t.domElement.height,u=Math.min(.65,(r?600:900)/Math.max(c,l));p.setSize(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(l*u))),g.copy(n),g.position.y=s?2*e.position.y-n.position.y:n.position.y-3.24,g.rotation.x*=-1;let d=b?.visible;b&&(b.visible=!1),y.visible=!1;let f=t.getRenderTarget();try{t.setRenderTarget(p),t.render(s??e,g)}finally{t.setRenderTarget(f),y.visible=!0,b&&(b.visible=!!d)}}return S.prepare=(t,n)=>{let r=t.getRenderTarget();try{return t.setRenderTarget(p),t.compileAsync(e,n)}finally{t.setRenderTarget(r)}},S}var O=e((()=>{s(),f(),T(),p(),g(),b()}));export{D as n,O as t};