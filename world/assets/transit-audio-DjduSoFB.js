import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Ht as t,Kt as n,N as r,P as i,Vt as a,f as o,jt as s,mt as c,nt as l,r as u,yt as d}from"./three-Dly-fQ4E.js";import{I as f,P as p}from"./shoppers-C1inLXHl.js";import{n as m}from"./journey-CxcPyNjR.js";var h,g=e((()=>{h=`uniform float seconds;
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
      (p.x > -27. && p.x < 39. && p.z < -58. && p.y < 10.);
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
`}));function _(e,t,n,a){let o=new i,c=new d;o.setIndex(c.index),o.setAttribute(`position`,c.attributes.position),o.setAttribute(`seed`,new r(Float32Array.from({length:32e3},n),4)),o.instanceCount=8e3;let u=new l(o,new s({uniforms:{seconds:t},transparent:!0,depthWrite:!1,blending:2,defines:{[a===`rail`?`RAIL`:a?`CAMPUS`:`WESTLAKE`]:1},vertexShader:h,fragmentShader:`varying float light; void main(){gl_FragColor=vec4(.45,.78,1.,light);}`}));u.frustumCulled=!1,u.name=`rain`,e.add(u)}var v=e((()=>{g(),u()})),y,b=e((()=>{u(),f(),y=class extends p{loop(e,t,n,r,i,o,s=0,c=0){this.shape(new a(i,o,6,48),e,t,n,r,1,1,1,s,c)}beam(e,r,...i){let a=new o(i.map(e=>new n(...e)));this.shape(new t(a,i.length*4,r,6,!1),e,0,0,0)}flare(e,t,n,r,i){for(let a of[0,Math.PI/2])this.shape(new c,e,t,n,r,.17*i,i,.17*i,a)}project(e,t,n){let r=this.mesh(e,!0);r.name=n;let i=r.material;return i.transparent=!0,i.fog=!1,i.onBeforeCompile=e=>{e.uniforms.seconds=t,e.vertexShader=`varying vec3 ray; varying vec3 facing; varying float height;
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
      `)},r}}}));function x(e){let t=24e3,n=e.createBuffer(2,5*t,t);for(let e=0;e<2;e++){let t=n.getChannelData(e),r=0;for(let e=0;e<t.length;e++){let n=Math.random()-.5;r+=.05*(n-r),t[e]=n*.19+r*1.3}for(let e=0;e<560;e++){let e=Math.floor(Math.random()*t.length),n=Math.random()**4*.55;for(let r=0;r<480;r++)t[(e+r)%t.length]+=(Math.random()-.5)*n*(1-r/480)**3}}return n}function S(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createBiquadFilter();n.type=`lowpass`,n.Q.value=.35;let r=e.createBufferSource();r.buffer=x(e),r.loop=!0;let i=e.createGain();i.gain.value=0,r.connect(n).connect(i).connect(t),r.start();let a=e.createStereoPanner(),o=e.createGain();o.gain.value=0,o.connect(a).connect(t);let s=e.createGain();s.gain.value=0,s.connect(o);let c=e.createOscillator();c.type=`triangle`,c.connect(s),c.start();let l=new Set;function u(t,n){let r=e.createOscillator();r.frequency.value=t;let i=e.createGain();i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.078,n+.01),i.gain.exponentialRampToValueAtTime(1e-4,n+.84),r.connect(i).connect(o),l.add(r),r.onended=()=>l.delete(r),r.start(n),r.stop(n+.84)}let d;function f(t,r,l){let f=e.currentTime;n.frequency.setTargetAtTime(l?1300:7100,f,.15),i.gain.setTargetAtTime(l?.17:.29,f,.15);let p=4+r.offset-t.position.x,m=10-t.position.z,h=Math.hypot(p,8.15-t.position.y,m),g=t.rotation.y,_=(p*Math.cos(g)-m*Math.sin(g))/Math.max(1,h),v=r.offset===136?0:Math.sqrt(r.offset/136);a.pan.setTargetAtTime(_*.8,f,.075),o.gain.setTargetAtTime(1/(1+(h/32)**2),f,.12),c.frequency.setTargetAtTime(83+v*495,f,.065),s.gain.setTargetAtTime(.004+v*.115,f,.12),d&&d!==r.phase&&(r.phase===`Boarding`?(u(659,f),u(988,f+.22)):r.phase===`Closing`&&(u(587,f),u(440,f+.22))),d=r.phase}function p(){d=void 0;for(let e of l)e.stop();l.clear(),o.gain.setTargetAtTime(0,e.currentTime,.025)}function m(){t.disconnect(),p(),r.stop(),c.stop()}return t.gain.setTargetAtTime(.84,e.currentTime,.055),{update:f,reset:p,dispose:m}}function C(){return m(S)}var w=e((()=>{}));export{b as a,y as i,x as n,v as o,C as r,_ as s,w as t};