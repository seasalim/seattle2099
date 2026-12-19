import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{B as t,Et as n,Xt as r,Zt as i,lt as a,m as o,nn as s,r as c,xt as l,z as u,zt as d}from"./three-C7MuTKpE.js";import{Mt as f,jt as p}from"./stock-CbNweo1n.js";import{d as m,f as h}from"./entrance-O9NkWdBu.js";var g,_=e((()=>{g=`uniform float seconds;
attribute vec4 seed;
varying vec4 tint;

bool sheltered(vec3 p, float d) {
  if (p.y < 0.) return true;
  #if defined(RAIL) || defined(WESTLAKE)
    if (p.x > 1. && p.x < 42. && p.z > 2. && p.z < 8. && p.y < 12.6) return true;
  #endif
  #ifdef RAIL
    // Keep rain off the front deck, under the station and inside MoPOP.
    return d < 1.8 ||
      (p.x > 488. && p.x < 504. && p.z > -106. && p.z < -51. && p.y < 14.) ||
      (p.x > 445. && p.x < 511. && p.z > -14. && p.z < 31. && p.y < 18.);
  #elif defined(CAMPUS)
    return (cameraPosition.y > 5. && (d < 2.7 || (p.y > 157. && length(p.xz) < 17.8))) ||
      (length(p.xz) < 20. && p.y < 6.) ||
      (p.x > 44.3 && p.x < 79.4 && p.z > 43.25 && p.z < 60.25 && p.y < 12.) ||
      (p.x > -27. && p.x < 39. && p.z < -59. && p.z > -77. && p.y < 13.2) ||
      (abs(p.x-6.) < 6. && p.z < -57.5 && p.z >= -59. && p.y < 3.45);
  #else
    return (p.y < 4.85 && p.x < -15. && p.z < 7.) ||
      (p.y < 5. && p.x > 2. && p.z < 1.9) ||
      (p.y < 8. && p.x > 1. && p.z > 1.9 && p.z < 11.7);
  #endif
}

void main() {
  vec3 span = vec3(42., 21., 42.);
  vec3 q = mod(seed.xyz * span + vec3(.74, -9. - seed.w * 2., 0.) * seconds - cameraPosition + .5 * span, span) - .5 * span;
  vec3 p = q + cameraPosition;
  float gust = .91*seconds + .16*p.z;
  p.x += .58*sin(gust);
  float d = length(q);
  float light = (.13 + .19 * seed.w) * smoothstep(.64, 1.81, d) * (1. - smoothstep(9., 20., d));
  if (sheltered(p,d)) light = 0.;
  tint = wetLight(p,vec3(.45,.78,1.),light,vec3(1.,.65,.11));
  vec4 eye = viewMatrix * vec4(p + vec3(-.011-.008*cos(gust), .147, 0.) * position.y, 1.);
  eye.x += position.x * (.005 + .002 * d);
  gl_Position = projectionMatrix * eye;
}
`}));function v(e,r,i,o){let s=new t,c=new n;s.setIndex(c.index),s.setAttribute(`position`,c.attributes.position),s.setAttribute(`seed`,new u(Float32Array.from({length:32e3},i),4)),s.instanceCount=8e3;let l=new a(s,new d({uniforms:{seconds:r,uGlow:{value:0}},transparent:!0,depthWrite:!1,blending:2,defines:{[o===`rail`?`RAIL`:o?`CAMPUS`:`WESTLAKE`]:1},vertexShader:f+g,fragmentShader:`varying vec4 tint; void main(){gl_FragColor=tint;}`}));l.frustumCulled=!1,l.name=`rain`,e.add(l)}var y=e((()=>{_(),p(),c()})),b,x=e((()=>{c(),h(),b=class extends m{loop(e,t,n,i,a,o,s=0,c=0){this.shape(new r(a,o,6,48),e,t,n,i,1,1,1,s,c)}beam(e,t,...n){let r=new o(n.map(e=>new s(...e)));this.shape(new i(r,n.length*4,t,6,!1),e,0,0,0)}flare(e,t,n,r,i){for(let a of[0,Math.PI/2])this.shape(new l,e,t,n,r,.17*i,i,.17*i,a)}project(e,t,n){let r=this.mesh(e,!0);r.name=n;let i=r.material;return i.transparent=!0,i.fog=!1,i.onBeforeCompile=e=>{e.uniforms.seconds=t,e.vertexShader=`varying vec3 ray; varying vec3 facing; varying float height;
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