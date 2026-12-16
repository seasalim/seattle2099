import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Ct as t,Ft as n,I as r,Kt as i,L as a,Qt as o,m as s,ot as c,qt as l,r as u,vt as d}from"./three-DE54I65m.js";import{r as f,t as p}from"./stallProps-B-INZgEz.js";var m,h=e((()=>{m=`uniform float seconds;
attribute vec4 seed;
varying float light;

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
  float d = length(q);
  light = (.13 + .19 * seed.w) * smoothstep(.64, 1.81, d) * (1. - smoothstep(9., 20., d));
  if (sheltered(p,d)) light = 0.;
  vec4 eye = viewMatrix * vec4(p + vec3(-.015, .147, 0.) * position.y, 1.);
  eye.x += position.x * (.005 + .002 * d);
  gl_Position = projectionMatrix * eye;
}
`}));function g(e,i,o,s){let l=new a,u=new t;l.setIndex(u.index),l.setAttribute(`position`,u.attributes.position),l.setAttribute(`seed`,new r(Float32Array.from({length:32e3},o),4)),l.instanceCount=8e3;let d=new c(l,new n({uniforms:{seconds:i},transparent:!0,depthWrite:!1,blending:2,defines:{[s===`rail`?`RAIL`:s?`CAMPUS`:`WESTLAKE`]:1},vertexShader:m,fragmentShader:`varying float light; void main(){gl_FragColor=vec4(.45,.78,1.,light);}`}));d.frustumCulled=!1,d.name=`rain`,e.add(d)}var _=e((()=>{h(),u()})),v,y=e((()=>{u(),f(),v=class extends p{loop(e,t,n,r,a,o,s=0,c=0){this.shape(new i(a,o,6,48),e,t,n,r,1,1,1,s,c)}beam(e,t,...n){let r=new s(n.map(e=>new o(...e)));this.shape(new l(r,n.length*4,t,6,!1),e,0,0,0)}flare(e,t,n,r,i){for(let a of[0,Math.PI/2])this.shape(new d,e,t,n,r,.17*i,i,.17*i,a)}project(e,t,n){let r=this.mesh(e,!0);r.name=n;let i=r.material;return i.transparent=!0,i.fog=!1,i.onBeforeCompile=e=>{e.uniforms.seconds=t,e.vertexShader=`varying vec3 ray; varying vec3 facing; varying float height;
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
      `)},r}}}));export{g as i,y as n,_ as r,v as t};