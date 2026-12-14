import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$ as t,E as n,Yt as r,_t as i,jt as a,l as o,nt as s,r as c,yt as l}from"./three-Dly-fQ4E.js";import{i as u,r as d}from"./index-CJqsTYbY.js";import{S as f,b as p,g as m,v as h,w as g,x as _,y as v}from"./shoppers-C7Kkv9C_.js";var y=e((()=>{}));function b(){let e=[];function t(t,n,r,i,a=0,o=i,s=a){let c=[r,a,t],l=[i,a,t],u=[r,s,n],d=[o,s,n];e.push(...c,...u,...l,...l,...u,...d)}t(-70,-22.2,-60,90),t(-22.2,-11,-60,-16.6),t(-22.2,-11,2,90),t(-11,p,-60,-40),t(-11,p,-40,h,-m),t(-11,p,h,90),t(p,_,-60,f),t(p,_,f,h,-m,g,0),e.push(h,0,p,g,0,_,90,0,p,90,0,p,g,0,_,90,0,_),t(_,70,-60,90);let r=new o;return r.setAttribute(`position`,new n(e,3)),r}function x(e,n,o,c){let d=new r(1,1);o.addEventListener(`abort`,()=>d.dispose(),{once:!0});let f=new i,p={grain:{value:u()},mirror:{value:d.texture},seconds:{value:0}},m=new s(c?new l(220,220).rotateX(-Math.PI/2):b(),new a({uniforms:p,vertexShader:`
      varying vec3 point;
      varying vec4 clip;
      void main() {
        point = (modelMatrix * vec4(position,1.)).xyz;
        clip = projectionMatrix * viewMatrix * vec4(point,1.);
        gl_Position = clip;
      }`,fragmentShader:c??`uniform sampler2D grain;
uniform sampler2D mirror;
uniform float seconds;
varying vec3 point;
varying vec4 clip;

float noise(vec2 pos) { return texture2D(grain,pos).r; }

void main() {
  vec2 p = point.xz;
  // Follow the real turn from Pike Street onto Pike Place.
  float side = dot(p,vec2(.29436,.9557));
  float x = min(length(vec2(p.x,min(0.,p.y))),length(vec2(side,min(0.,dot(p,vec2(.9557,-.29436))))));
  x=mix(x,abs(p.y+9.4),smoothstep(28.,33.,p.x));
  bool lower = p.x < -5.08 && p.y < -6.09 && p.y >= -11.;
  if(lower) x=abs(p.y+8.55);
  float edge = smoothstep(2.75,2.79,x);
  float gravel = noise(p*.87);
  float low = noise(p*.013);
  float fleck = noise(p*.27);
  float puddle = smoothstep(.32,.68,low + (fleck-.5)*.26);
  float outdoor = max(smoothstep(-9.95,-6.5,p.y),smoothstep(4.,5.,p.x));
  if(lower) outdoor = .94;
  float kitchen = 1.-smoothstep(4.7,5.,abs(p.x-41.));
  outdoor*=1.-kitchen*smoothstep(-5.4,-4.95,p.y);
  float wet = (.15+.85*puddle)*(.24+.76*outdoor);
  vec2 uv = clip.xy/clip.w * vec2(.5,-.5)+.5;

  // Give each pool an offset impact and a different phase.
  vec2 grid = p * 4.;
  float seed = noise((floor(grid)+.5)/256.);
  float age = fract(seconds * 1.65 + seed * 8.);
  vec2 center = .34 + .32 * fract(vec2(27., 17.)*seed);
  float radius = length(fract(grid)-center);
  float ring = (1.-smoothstep(0.,.06,abs(radius - .34*age))) * (1.-age) * step(.66,seed) * max(lower ? 1. : step(-6.42,p.y), step(5.,p.x))*outdoor;
  float wave = noise(p*vec2(.13,.62)) - .5 + ring + .4*(fleck-.5);
  vec2 disturb = vec2(gravel-.5, wave) * vec2(.013,.085) * (1.28 - .84*wet);
  vec3 light = texture2D(mirror,uv+disturb).rgb;
  light += .6*texture2D(mirror,uv - disturb*.65).rgb;
  light += .5*texture2D(mirror,uv + disturb*2.).rgb;
  light /= 2.1;
  float facing = normalize(cameraPosition-point).y;
  float shine = (.2+.74*wet) * (.95-.64*facing);
  vec3 color = light * shine * (.65+gravel*.78);
  color += vec3(.009,.019,.027) * (.18+gravel) * (.76+edge*.72);
  color += mix(vec3(.053,.016,.009),vec3(.008,.012,.018),edge)*(.37+gravel);
  color += vec3(.31,.097,.022)*exp(-abs(10.+p.y)*.84)*exp(-max(0.,abs(p.x)-5.)) + vec3(.15,.05,.009)*exp(-abs(side+4.5)*.82)*smoothstep(4.,7.,p.x)*(.33+fleck);
  color += vec3(.07,.12,.16) * ring;
  // Stagger the wet brick courses. The granite apron runs under the stalls.
  vec2 scale = mix(vec2(.29,.145),vec2(.85,.65),edge);
  vec2 tile = mix(p,vec2(dot(p,vec2(.9557,-.29436)),side),step(4.,p.x-p.y*.45))/scale;
  tile.x += .5*mod(floor(tile.y),2.);
  float brick = noise((floor(tile)+.5)/256.);
  color *= .77+.44*brick;
  vec2 seam = abs(fract(tile+.5)-.5)*scale;
  float joint = min(seam.x,seam.y);
  color *= mix(mix(.3,.68,smoothstep(.004,.08,fwidth(joint))),1.,smoothstep(.001,.008,joint));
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
  float distanceFog = smoothstep(16.,39.,distance(cameraPosition,point));
  gl_FragColor = vec4(mix(color,vec3(.013,.064,.081),distanceFog),1.);
  #include <colorspace_fragment>
}
`}));e.add(m);let h=e.getObjectByName(`rain`),g=-1/0;return(r,i,a,o)=>{if(p.seconds.value=a,i.rotation.x>=t.degToRad(i.fov/2)){g=-1/0;return}if(!o&&a-g<.1)return;g=a;let s=r.domElement.width,c=r.domElement.height,l=Math.min(.65,(n?600:900)/Math.max(s,c));d.setSize(Math.max(1,Math.floor(s*l)),Math.max(1,Math.floor(c*l))),f.copy(i),f.position.y=i.position.y-3.24,f.rotation.x*=-1;let u=h?.visible;h&&(h.visible=!1),m.visible=!1,r.setRenderTarget(d),r.render(e,f),r.setRenderTarget(null),m.visible=!0,h&&(h.visible=!!u)}}var S=e((()=>{c(),d(),y(),v()}));export{x as n,S as t};