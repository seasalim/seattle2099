import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n}from"./analytics-TFV36oj8.js";import{B as r,Bt as i,Et as a,Qt as o,Zt as s,in as c,lt as l,m as u,r as d,xt as f,z as p}from"./three-DD_OUfAr.js";import{Ot as m,kt as h}from"./stock-CLaZyi0C.js";var g,_=e((()=>{g=`uniform float seconds;\r
attribute vec4 seed;\r
varying vec4 tint;\r
\r
bool sheltered(vec3 p, float d) {\r
  if (p.y < 0.) return true;\r
  #if defined(RAIL) || defined(WESTLAKE)\r
    if (p.x > 1. && p.x < 42. && p.z > 2. && p.z < 8. && p.y < 12.6) return true;\r
  #endif\r
  #ifdef RAIL\r
    // Keep rain off the front deck, under the station and inside MoPOP.\r
    return d < 1.8 ||\r
      (p.x > 488. && p.x < 504. && p.z > -106. && p.z < -51. && p.y < 14.) ||\r
      (p.x > 445. && p.x < 511. && p.z > -14. && p.z < 31. && p.y < 18.);\r
  #elif defined(CAMPUS)\r
    return (cameraPosition.y > 5. && (d < 2.7 || (p.y > 157. && length(p.xz) < 17.8))) ||\r
      (length(p.xz) < 20. && p.y < 6.) ||\r
      (p.x > 44.3 && p.x < 79.4 && p.z > 43.25 && p.z < 60.25 && p.y < 12.) ||\r
      (p.x > -27. && p.x < 39. && p.z < -59. && p.z > -77. && p.y < 13.2) ||\r
      (abs(p.x-6.) < 6. && p.z < -57.5 && p.z >= -59. && p.y < 3.45);\r
  #else\r
    return (p.y < 4.85 && p.x < -15. && p.z < 7.) ||\r
      (p.y < 5. && p.x > 2. && p.z < 1.9) ||\r
      (p.y < 8. && p.x > 1. && p.z > 1.9 && p.z < 11.7);\r
  #endif\r
}\r
\r
void main() {\r
  vec3 span = vec3(42., 21., 42.);\r
  vec3 q = mod(seed.xyz * span + vec3(.74, -9. - seed.w * 2., 0.) * seconds - cameraPosition + .5 * span, span) - .5 * span;\r
  vec3 p = q + cameraPosition;\r
  float gust = .91*seconds + .16*p.z;\r
  p.x += .58*sin(gust);\r
  float d = length(q);\r
  float light = (.13 + .19 * seed.w) * smoothstep(.64, 1.81, d) * (1. - smoothstep(9., 20., d));\r
  if (sheltered(p,d)) light = 0.;\r
  tint = wetLight(p,vec3(.45,.78,1.),light,vec3(1.,.65,.11));\r
  vec4 eye = viewMatrix * vec4(p + vec3(-.011-.008*cos(gust), .147, 0.) * position.y, 1.);\r
  eye.x += position.x * (.005 + .002 * d);\r
  gl_Position = projectionMatrix * eye;\r
}\r
`}));function v(e,t,n,o){let s=new r,c=new a;s.setIndex(c.index),s.setAttribute(`position`,c.attributes.position),s.setAttribute(`seed`,new p(Float32Array.from({length:32e3},n),4)),s.instanceCount=8e3;let u=new l(s,new i({uniforms:{seconds:t,uGlow:{value:0}},transparent:!0,depthWrite:!1,blending:2,defines:{[o===`rail`?`RAIL`:o?`CAMPUS`:`WESTLAKE`]:1},vertexShader:h+g,fragmentShader:`varying vec4 tint; void main(){gl_FragColor=tint;}`}));u.frustumCulled=!1,u.name=`rain`,e.add(u)}var y=e((()=>{_(),m(),d()})),b,x=e((()=>{d(),t(),b=class extends n{loop(e,t,n,r,i,a,o=0,c=0){this.shape(new s(i,a,6,48),e,t,n,r,1,1,1,o,c)}beam(e,t,...n){let r=new u(n.map(e=>new c(...e)));this.shape(new o(r,n.length*4,t,6,!1),e,0,0,0)}flare(e,t,n,r,i){for(let a of[0,Math.PI/2])this.shape(new f,e,t,n,r,.17*i,i,.17*i,a)}project(e,t,n){let r=this.mesh(e,!0);r.name=n;let i=r.material;return i.transparent=!0,i.fog=!1,i.onBeforeCompile=e=>{e.uniforms.seconds=t,e.vertexShader=`varying vec3 ray; varying vec3 facing; varying float height;
`+e.vertexShader.replace(`#include <project_vertex>`,`
        #include <project_vertex>
        ray = -mvPosition.xyz;
        height = (modelMatrix*vec4(transformed,1.)).y;
        facing = normalMatrix * normal;
      `),e.fragmentShader=`uniform float seconds; varying vec3 ray; varying vec3 facing; varying float height;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float rim=pow(max(0.,1.-abs(dot(normalize(ray),normalize(facing)))),2.);
        float band=sin(gl_FragCoord.y*2.0944-seconds*2.);
        float sweep=pow(max(0.,cos(height*.68-seconds*1.62)),18.);
        outgoingLight *= .81+.09*band+.42*rim;
        outgoingLight += (.24*rim+.12*sweep)*vec3(.59,.86,1.);
        diffuseColor.a=(.79+.12*rim+.08*band)*(1.-smoothstep(100.,460.,length(ray))*.65);
        #include <opaque_fragment>
      `)},r}}}));export{v as i,x as n,y as r,b as t};