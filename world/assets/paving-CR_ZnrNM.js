import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as t,Et as n,M as r,lt as i,ot as a,r as o,sn as s,u as c,wt as l}from"./three-DD_OUfAr.js";import{C as u,D as d,N as f,P as p,S as m,T as h,b as g,v as _,x as v}from"./sound-session-BN9s7Bde.js";import{l as y}from"./shoppers-DcoUV3q1.js";var b=e((()=>{}));function x(){let e=[];function t(t,n,r,i,a=0,o=i,s=a){let c=[r,a,t],l=[i,a,t],u=[r,s,n],d=[o,s,n];e.push(...c,...u,...l,...l,...u,...d)}t(-70,-22.2,-60,90),t(-22.2,-11,-60,-16.6),t(-22.2,-11,2,90),t(-11,m,-60,-40),t(-11,m,-40,g,-_),t(-11,m,g,90),t(m,u,-60,h),t(m,u,h,g,-_,d,0),e.push(g,0,m,d,0,u,90,0,m,90,0,m,d,0,u,90,0,u),t(u,70,-60,90);let n=new c;return n.setAttribute(`position`,new r(e,3)),n}function S(e,r,o,c,u={}){let d=new s(1,1);o.addEventListener(`abort`,()=>d.dispose(),{once:!0});let p=new l,m={...u,grain:{value:f()},mirror:{value:d.texture},seconds:{value:0}},h=new i(c?new n(220,220).rotateX(-Math.PI/2):x(),new t({defines:{MARKET_TOUCH:r&&!c,SCANNERS:!!u.scanners,RELIEF:!!u.relief},uniforms:m,vertexShader:`
      varying vec3 point;
      varying vec2 streetPoint;
      varying vec4 clip;
      void main() {
        streetPoint = position.xz;
        point = (modelMatrix * vec4(position,1.)).xyz;
        clip = projectionMatrix * viewMatrix * vec4(point,1.);
        gl_Position = clip;
      }`,fragmentShader:c??(u.scanners?`// The scanner axis leans as the courier banks. Both positions are in\r
// market metres, with the axis anchored at the plane of the street.\r
uniform vec4 scanners[2];\r
float scanFalloff(vec3 p) {\r
  vec2 a = p.xz - (scanners[0].xy + p.y*scanners[0].zw);\r
  vec2 b = p.xz - (scanners[1].xy + p.y*scanners[1].zw);\r
  float r = max(.16,1.37-.26*p.y);\r
  float reach = max(0.,1.-min(dot(a,a),dot(b,b))/(r*r));\r
  return reach*reach*(1.-smoothstep(3.9,4.4,p.y));\r
}\r
uniform sampler2D grain;\r
uniform sampler2D mirror;\r
#ifdef RELIEF\r
uniform sampler2D relief;\r
#endif\r
uniform float seconds;\r
varying vec3 point;\r
varying vec2 streetPoint;\r
varying vec4 clip;\r
\r
float noise(vec2 pos) { return texture2D(grain,pos).r; }\r
\r
// Read a stable random value per cobble or rain cell. An implicit mip\r
// lookup would collapse to grey at every boundary between cells.\r
float cell(vec2 tile) {\r
  return texelFetch(grain,ivec2(floor(tile)) & 255,0).r;\r
}\r
\r
void main() {\r
  vec2 p = streetPoint;\r
  // Follow the real turn from Pike Street onto Pike Place.\r
  float side = dot(p,vec2(.29436,.9557));\r
  float x = min(length(vec2(p.x,min(0.,p.y))),length(vec2(side,min(0.,dot(p,vec2(.9557,-.29436))))));\r
  x=mix(x,abs(p.y+9.4),smoothstep(28.,33.,p.x));\r
  bool lower = p.x < -5.08 && p.y < -6.09 && p.y >= -11.;\r
  if(lower) x=abs(p.y+8.55);\r
  float edge = smoothstep(2.75,2.79,x);\r
  float gravel = noise(p*.87);\r
  float low = noise(p*vec2(.0028,.0041));\r
  float fleck = noise(p*.123);\r
  float distanceToEye = distance(cameraPosition,point);\r
\r
  // The brick courses hold water along their worn shoulders. Let the\r
  // mortar disappear when the camera can no longer resolve a joint.\r
  vec2 scale = mix(vec2(.29,.145),vec2(.85,.65),edge);\r
  float turn = step(4.,p.x-p.y*.45);\r
  vec2 course = mix(p,vec2(dot(p,vec2(.9557,-.29436)),side),turn);\r
  vec2 tile = course/scale;\r
  float footprint = max(fwidth(tile.x),fwidth(tile.y));\r
  tile.x += .5*mod(floor(tile.y),2.);\r
  float brick = mix(cell(tile),.5,smoothstep(.53,1.4,footprint));\r
  vec2 seam = abs(fract(tile+.5)-.5)*scale;\r
  float joint = min(seam.x,seam.y)-.006*(fleck-.5);\r
  float detail = 1.-smoothstep(.004,.038,fwidth(joint));\r
  float crown = smoothstep(.004,.023,joint);\r
  #ifdef RELIEF\r
    // Slopes from the worn clay and broken edges. Rotate with the street\r
    // around the bend. The sidewalk retains its larger concrete slabs.\r
    vec3 stone=texture2D(relief,vec2(-course.y,course.x)/1.92).rgb;\r
    vec2 slopeLocal=vec2(stone.b-.5,.5-stone.r);\r
    vec2 ridge=mix(slopeLocal,mat2(.9557,-.29436,.29436,.9557)*slopeLocal,turn);\r
    brick=mix(stone.g,brick,edge);\r
    crown=mix(smoothstep(.23,.54,stone.g),crown,edge);\r
    joint=mix(max(0.,.045*(stone.g-.21)),joint,edge);\r
    detail=mix(1.-smoothstep(.19,.84,footprint),detail,edge);\r
  #endif\r
  float pool = low + .083*(fleck-.5) + .12*(.5-brick) + .18*(1.-crown)*detail;\r
  float puddle = smoothstep(.32,.57,pool);\r
  float outdoor = max(smoothstep(-9.95,-6.5,p.y),smoothstep(4.,5.,p.x));\r
  if(lower) outdoor = .94;\r
  float kitchen = 1.-smoothstep(4.7,5.,abs(p.x-41.));\r
  outdoor*=1.-kitchen*smoothstep(-5.4,-4.95,p.y);\r
  float wet = (.32+.68*puddle)*(.24+.76*outdoor);\r
  vec2 uv = clip.xy/clip.w * vec2(.5,-.5)+.5;\r
\r
  // Give each pool an offset impact and a different phase.\r
  vec2 grid = p * 4.;\r
  float seed = cell(grid);\r
  float age = fract(seconds * 1.65 + seed * 8.);\r
  vec2 center = .34 + .32 * fract(vec2(27., 17.)*seed);\r
  float radius = length(fract(grid)-center);\r
  float ring = (1.-smoothstep(0.,.06,abs(radius - .34*age))) * (1.-age) * step(.66,seed) * max(lower ? 1. : step(-6.42,p.y), step(5.,p.x))*outdoor;\r
  ring *= (.2+.8*puddle)*(1.-smoothstep(4.,12.,distanceToEye));\r
  // Water joins the joints first. A raised brick has a rough, tilted\r
  // crown; a submerged one takes the smoother slope of the water.\r
  float wave = noise(p*vec2(.013,.027)) - .5;\r
  float rough = 1.-.91*wet;\r
  vec2 slope = vec2(wave,brick-.5)*vec2(.014,.067)*rough;\r
  #ifdef RELIEF\r
    vec3 V=normalize(cameraPosition-point);\r
    vec3 bend=(viewMatrix*vec4(ridge.x,0.,ridge.y,0.)).xyz;\r
    // Grazing light stretches across the vertical axis of the mirror.\r
    // Where water covers the clay the fine relief is submerged.\r
    vec2 facet=vec2(bend.x*max(.18,V.y),dot(V.xz,ridge));\r
    slope+=facet*(.046+.29*rough)*detail*(1.-edge);\r
  #endif\r
  slope += vec2(.079,.11)*ring*(fract(grid)-center);\r
  vec2 scatter = vec2(gravel-.5, wave+.29*(fleck-.5))*vec2(.008,.082)*(.24+.76*rough);\r
  vec3 light = texture2D(mirror,uv+slope+scatter).rgb;\r
  light += .76*texture2D(mirror,uv+slope-scatter*.79).rgb;\r
  #ifdef MARKET_TOUCH\r
    light /= 1.76;\r
  #else\r
    light += .48*texture2D(mirror,uv+slope+scatter*2.1).rgb;\r
    light /= 2.24;\r
  #endif\r
  float facing = normalize(cameraPosition-point).y;\r
  float shine = (.3+.76*wet) * (1.13-.81*facing);\r
  float glint = (.78+.22*fleck)+(.52-.47*wet)*(gravel-.5);\r
  #ifdef RELIEF\r
    glint*=1.+detail*(1.-edge)*(.86*(stone.g-.55)+.53*ridge.x);\r
  #endif\r
  vec3 color = light * shine * glint * (.78 + .51*max(light.r,light.b));\r
  color += vec3(.007,.013,.019) * (.18+gravel) * (.76+edge*.72);\r
  color += mix(vec3(.057,.018,.009),vec3(.009,.013,.016),edge)*(.24+fleck)*(1.-.5*wet);\r
  color += vec3(.31,.097,.022)*exp(-abs(10.+p.y)*.84)*exp(-max(0.,abs(p.x)-5.)) + vec3(.15,.05,.009)*exp(-abs(side+4.5)*.82)*smoothstep(4.,7.,p.x)*(.33+fleck);\r
  color += (vec3(.066,.11,.15)+light*.56)*ring;\r
  #ifdef SCANNERS\r
    float scan = scanFalloff(vec3(p.x,0.,p.y))*outdoor;\r
    color += vec3(.043,.276,.372)*scan*(glint+.5*ring)*(.43+.57*crown);\r
  #endif\r
  color *= .99+(.54-.42*wet)*(brick-.5);\r
  // A narrow lip catches the lamps. Soften the seam under standing\r
  // water and when it falls below a pixel.\r
  float lip = detail*(1.-crown)*smoothstep(.001,.009,joint);\r
  color += (.014+light*.58)*lip*(.22+fleck)*(.96-.68*wet);\r
  color *= 1.-detail*(.82-.69*wet)*(1.-smoothstep(.001,.009,joint));\r
  if (abs(x-2.75)<.098) {\r
    float slot = step(.48, fract(length(p)*15.))*step(abs(x-2.75),.073);\r
    color *= .65-.63*slot;\r
  }\r
  float contact = min(smoothstep(-6.8,-5.7,p.x), smoothstep(-10.02,-9.6,p.y)+step(5.,p.x));\r
  if (p.x>5.5 && p.x<28.) contact *= smoothstep(-4.6,-3.7,side);\r
  // Ground the casting and boots with soft contact shadows.\r
  vec2 pig=mat2(.921,.389,-.389,.921)*(p-vec2(1.42,-5.45));\r
  contact*=.36+.64*smoothstep(.1,.65,length(pig*vec2(.58,1.)));\r
  contact*=.14+.86*smoothstep(.055,.19,length(vec2(abs(pig.x-.04)-.45,abs(pig.y)-.19)));\r
  contact*=.18+.82*smoothstep(.21,.54,length((p-vec2(-2.9,-9.25))*vec2(.8,1.3)));\r
  color += vec3(.31,.107,.024)*kitchen*exp(-abs(.5-p.y)*.95)*(.33+fleck);\r
  if(lower) {\r
    contact=1.-smoothstep(1.4,2.44,x);\r
    color+=vec3(.12,.01,.008)*exp(-.5*abs(23.6+p.x))*(.2+wet);\r
  }\r
  color *= .16+.84*contact;\r
  color += vec3(.24,.064,.008)*kitchen*exp(-abs(p.y+3.4)*.74)*(.14+wet*.61);\r
  float distanceFog = smoothstep(16.,39.,distanceToEye);\r
  gl_FragColor = vec4(mix(color,vec3(.013,.064,.081),distanceFog),1.);\r
  #include <colorspace_fragment>\r
}\r
`:`uniform sampler2D grain;\r
uniform sampler2D mirror;\r
#ifdef RELIEF\r
uniform sampler2D relief;\r
#endif\r
uniform float seconds;\r
varying vec3 point;\r
varying vec2 streetPoint;\r
varying vec4 clip;\r
\r
float noise(vec2 pos) { return texture2D(grain,pos).r; }\r
\r
// Read a stable random value per cobble or rain cell. An implicit mip\r
// lookup would collapse to grey at every boundary between cells.\r
float cell(vec2 tile) {\r
  return texelFetch(grain,ivec2(floor(tile)) & 255,0).r;\r
}\r
\r
void main() {\r
  vec2 p = streetPoint;\r
  // Follow the real turn from Pike Street onto Pike Place.\r
  float side = dot(p,vec2(.29436,.9557));\r
  float x = min(length(vec2(p.x,min(0.,p.y))),length(vec2(side,min(0.,dot(p,vec2(.9557,-.29436))))));\r
  x=mix(x,abs(p.y+9.4),smoothstep(28.,33.,p.x));\r
  bool lower = p.x < -5.08 && p.y < -6.09 && p.y >= -11.;\r
  if(lower) x=abs(p.y+8.55);\r
  float edge = smoothstep(2.75,2.79,x);\r
  float gravel = noise(p*.87);\r
  float low = noise(p*vec2(.0028,.0041));\r
  float fleck = noise(p*.123);\r
  float distanceToEye = distance(cameraPosition,point);\r
\r
  // The brick courses hold water along their worn shoulders. Let the\r
  // mortar disappear when the camera can no longer resolve a joint.\r
  vec2 scale = mix(vec2(.29,.145),vec2(.85,.65),edge);\r
  float turn = step(4.,p.x-p.y*.45);\r
  vec2 course = mix(p,vec2(dot(p,vec2(.9557,-.29436)),side),turn);\r
  vec2 tile = course/scale;\r
  float footprint = max(fwidth(tile.x),fwidth(tile.y));\r
  tile.x += .5*mod(floor(tile.y),2.);\r
  float brick = mix(cell(tile),.5,smoothstep(.53,1.4,footprint));\r
  vec2 seam = abs(fract(tile+.5)-.5)*scale;\r
  float joint = min(seam.x,seam.y)-.006*(fleck-.5);\r
  float detail = 1.-smoothstep(.004,.038,fwidth(joint));\r
  float crown = smoothstep(.004,.023,joint);\r
  #ifdef RELIEF\r
    // Slopes from the worn clay and broken edges. Rotate with the street\r
    // around the bend. The sidewalk retains its larger concrete slabs.\r
    vec3 stone=texture2D(relief,vec2(-course.y,course.x)/1.92).rgb;\r
    vec2 slopeLocal=vec2(stone.b-.5,.5-stone.r);\r
    vec2 ridge=mix(slopeLocal,mat2(.9557,-.29436,.29436,.9557)*slopeLocal,turn);\r
    brick=mix(stone.g,brick,edge);\r
    crown=mix(smoothstep(.23,.54,stone.g),crown,edge);\r
    joint=mix(max(0.,.045*(stone.g-.21)),joint,edge);\r
    detail=mix(1.-smoothstep(.19,.84,footprint),detail,edge);\r
  #endif\r
  float pool = low + .083*(fleck-.5) + .12*(.5-brick) + .18*(1.-crown)*detail;\r
  float puddle = smoothstep(.32,.57,pool);\r
  float outdoor = max(smoothstep(-9.95,-6.5,p.y),smoothstep(4.,5.,p.x));\r
  if(lower) outdoor = .94;\r
  float kitchen = 1.-smoothstep(4.7,5.,abs(p.x-41.));\r
  outdoor*=1.-kitchen*smoothstep(-5.4,-4.95,p.y);\r
  float wet = (.32+.68*puddle)*(.24+.76*outdoor);\r
  vec2 uv = clip.xy/clip.w * vec2(.5,-.5)+.5;\r
\r
  // Give each pool an offset impact and a different phase.\r
  vec2 grid = p * 4.;\r
  float seed = cell(grid);\r
  float age = fract(seconds * 1.65 + seed * 8.);\r
  vec2 center = .34 + .32 * fract(vec2(27., 17.)*seed);\r
  float radius = length(fract(grid)-center);\r
  float ring = (1.-smoothstep(0.,.06,abs(radius - .34*age))) * (1.-age) * step(.66,seed) * max(lower ? 1. : step(-6.42,p.y), step(5.,p.x))*outdoor;\r
  ring *= (.2+.8*puddle)*(1.-smoothstep(4.,12.,distanceToEye));\r
  // Water joins the joints first. A raised brick has a rough, tilted\r
  // crown; a submerged one takes the smoother slope of the water.\r
  float wave = noise(p*vec2(.013,.027)) - .5;\r
  float rough = 1.-.91*wet;\r
  vec2 slope = vec2(wave,brick-.5)*vec2(.014,.067)*rough;\r
  #ifdef RELIEF\r
    vec3 V=normalize(cameraPosition-point);\r
    vec3 bend=(viewMatrix*vec4(ridge.x,0.,ridge.y,0.)).xyz;\r
    // Grazing light stretches across the vertical axis of the mirror.\r
    // Where water covers the clay the fine relief is submerged.\r
    vec2 facet=vec2(bend.x*max(.18,V.y),dot(V.xz,ridge));\r
    slope+=facet*(.046+.29*rough)*detail*(1.-edge);\r
  #endif\r
  slope += vec2(.079,.11)*ring*(fract(grid)-center);\r
  vec2 scatter = vec2(gravel-.5, wave+.29*(fleck-.5))*vec2(.008,.082)*(.24+.76*rough);\r
  vec3 light = texture2D(mirror,uv+slope+scatter).rgb;\r
  light += .76*texture2D(mirror,uv+slope-scatter*.79).rgb;\r
  #ifdef MARKET_TOUCH\r
    light /= 1.76;\r
  #else\r
    light += .48*texture2D(mirror,uv+slope+scatter*2.1).rgb;\r
    light /= 2.24;\r
  #endif\r
  float facing = normalize(cameraPosition-point).y;\r
  float shine = (.3+.76*wet) * (1.13-.81*facing);\r
  float glint = (.78+.22*fleck)+(.52-.47*wet)*(gravel-.5);\r
  #ifdef RELIEF\r
    glint*=1.+detail*(1.-edge)*(.86*(stone.g-.55)+.53*ridge.x);\r
  #endif\r
  vec3 color = light * shine * glint * (.78 + .51*max(light.r,light.b));\r
  color += vec3(.007,.013,.019) * (.18+gravel) * (.76+edge*.72);\r
  color += mix(vec3(.057,.018,.009),vec3(.009,.013,.016),edge)*(.24+fleck)*(1.-.5*wet);\r
  color += vec3(.31,.097,.022)*exp(-abs(10.+p.y)*.84)*exp(-max(0.,abs(p.x)-5.)) + vec3(.15,.05,.009)*exp(-abs(side+4.5)*.82)*smoothstep(4.,7.,p.x)*(.33+fleck);\r
  color += (vec3(.066,.11,.15)+light*.56)*ring;\r
  #ifdef SCANNERS\r
    float scan = scanFalloff(vec3(p.x,0.,p.y))*outdoor;\r
    color += vec3(.043,.276,.372)*scan*(glint+.5*ring)*(.43+.57*crown);\r
  #endif\r
  color *= .99+(.54-.42*wet)*(brick-.5);\r
  // A narrow lip catches the lamps. Soften the seam under standing\r
  // water and when it falls below a pixel.\r
  float lip = detail*(1.-crown)*smoothstep(.001,.009,joint);\r
  color += (.014+light*.58)*lip*(.22+fleck)*(.96-.68*wet);\r
  color *= 1.-detail*(.82-.69*wet)*(1.-smoothstep(.001,.009,joint));\r
  if (abs(x-2.75)<.098) {\r
    float slot = step(.48, fract(length(p)*15.))*step(abs(x-2.75),.073);\r
    color *= .65-.63*slot;\r
  }\r
  float contact = min(smoothstep(-6.8,-5.7,p.x), smoothstep(-10.02,-9.6,p.y)+step(5.,p.x));\r
  if (p.x>5.5 && p.x<28.) contact *= smoothstep(-4.6,-3.7,side);\r
  // Ground the casting and boots with soft contact shadows.\r
  vec2 pig=mat2(.921,.389,-.389,.921)*(p-vec2(1.42,-5.45));\r
  contact*=.36+.64*smoothstep(.1,.65,length(pig*vec2(.58,1.)));\r
  contact*=.14+.86*smoothstep(.055,.19,length(vec2(abs(pig.x-.04)-.45,abs(pig.y)-.19)));\r
  contact*=.18+.82*smoothstep(.21,.54,length((p-vec2(-2.9,-9.25))*vec2(.8,1.3)));\r
  color += vec3(.31,.107,.024)*kitchen*exp(-abs(.5-p.y)*.95)*(.33+fleck);\r
  if(lower) {\r
    contact=1.-smoothstep(1.4,2.44,x);\r
    color+=vec3(.12,.01,.008)*exp(-.5*abs(23.6+p.x))*(.2+wet);\r
  }\r
  color *= .16+.84*contact;\r
  color += vec3(.24,.064,.008)*kitchen*exp(-abs(p.y+3.4)*.74)*(.14+wet*.61);\r
  float distanceFog = smoothstep(16.,39.,distanceToEye);\r
  gl_FragColor = vec4(mix(color,vec3(.013,.064,.081),distanceFog),1.);\r
  #include <colorspace_fragment>\r
}\r
`)}));e.add(h);let g=e.getObjectByName(`rain`),_=-1/0;function v(t,n,i,o,s){if(m.seconds.value=i,n.rotation.x>=a.degToRad(n.fov/2)){_=-1/0;return}if(!o&&i-_<.1)return;_=i;let c=t.domElement.width,l=t.domElement.height,u=Math.min(.65,(r?600:900)/Math.max(c,l));d.setSize(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(l*u))),p.copy(n),p.position.y=s?2*e.position.y-n.position.y:n.position.y-3.24,p.rotation.x*=-1;let f=g?.visible;g&&(g.visible=!1),h.visible=!1;let v=t.getRenderTarget();try{t.setRenderTarget(d),t.render(s??e,p)}finally{t.setRenderTarget(v),h.visible=!0,g&&(g.visible=!!f)}}return v.prepare=(t,n)=>{let r=t.getRenderTarget();try{return t.setRenderTarget(d),t.compileAsync(e,n)}finally{t.setRenderTarget(r)}},v}var C=e((()=>{o(),p(),b(),y(),v()}));export{S as n,C as t};