import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{Ct as t,Lt as n,Tt as r,at as i,ct as a,j as o,r as s,rn as c,u as l}from"./three-BftFOo3i.js";import{i as u,r as d}from"./index-DMT08buP.js";import{_t as f,dt as p,ft as m,ht as h,lt as g,mt as _,pt as v}from"./shoppers-D0KyXyFw.js";var y=e((()=>{}));function b(){let e=[];function t(t,n,r,i,a=0,o=i,s=a){let c=[r,a,t],l=[i,a,t],u=[r,s,n],d=[o,s,n];e.push(...c,...u,...l,...l,...u,...d)}t(-70,-22.2,-60,90),t(-22.2,-11,-60,-16.6),t(-22.2,-11,2,90),t(-11,v,-60,-40),t(-11,v,-40,p,-g),t(-11,v,p,90),t(v,_,-60,h),t(v,_,h,p,-g,f,0),e.push(p,0,v,f,0,_,90,0,v,90,0,v,f,0,_,90,0,_),t(_,70,-60,90);let n=new l;return n.setAttribute(`position`,new o(e,3)),n}function x(e,o,s,l,d={}){let f=new c(1,1);s.addEventListener(`abort`,()=>f.dispose(),{once:!0});let p=new t,m={...d,grain:{value:u()},mirror:{value:f.texture},seconds:{value:0}},h=new a(l?new r(220,220).rotateX(-Math.PI/2):b(),new n({uniforms:m,vertexShader:`
      varying vec3 point;
      varying vec2 streetPoint;
      varying vec4 clip;
      void main() {
        streetPoint = position.xz;
        point = (modelMatrix * vec4(position,1.)).xyz;
        clip = projectionMatrix * viewMatrix * vec4(point,1.);
        gl_Position = clip;
      }`,fragmentShader:l??`uniform sampler2D grain;
uniform sampler2D mirror;
uniform float seconds;
varying vec3 point;
varying vec2 streetPoint;
varying vec4 clip;

float noise(vec2 pos) { return texture2D(grain,pos).r; }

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
  float low = noise(p*vec2(.0054,.0079));
  float fleck = noise(p*.27);
  float distanceToEye = distance(cameraPosition,point);

  // The brick courses hold water along their worn shoulders. Let the
  // mortar disappear when the camera can no longer resolve a joint.
  vec2 scale = mix(vec2(.29,.145),vec2(.85,.65),edge);
  vec2 tile = mix(p,vec2(dot(p,vec2(.9557,-.29436)),side),step(4.,p.x-p.y*.45))/scale;
  tile.x += .5*mod(floor(tile.y),2.);
  float brick = noise((floor(tile)+.5)/256.);
  vec2 seam = abs(fract(tile+.5)-.5)*scale;
  float joint = min(seam.x,seam.y)-.006*(fleck-.5);
  float detail = 1.-smoothstep(.004,.038,fwidth(joint));
  float crown = smoothstep(.004,.023,joint);
  float puddle = smoothstep(.33,.69,low + .18*(fleck-.5) + .16*(.5-brick) + .12*(1.-crown)*detail);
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
  ring *= (.2+.8*puddle)*(1.-smoothstep(4.,12.,distanceToEye));
  float wave = noise(p*vec2(.13,.62)) - .5 + .4*(fleck-.5);
  vec2 disturb = vec2(gravel-.5, wave) * vec2(.013,.085) * (1.18 - .96*wet);
  disturb += vec2(.004,.013)*(brick-.5)*(1.-wet)+.073*ring*(fract(grid)-center);
  vec3 light = texture2D(mirror,uv+disturb).rgb;
  light += .6*texture2D(mirror,uv - disturb*.65).rgb;
  light += .5*texture2D(mirror,uv + disturb*2.).rgb;
  light /= 2.1;
  float facing = normalize(cameraPosition-point).y;
  float shine = (.2+.74*wet) * (.95-.64*facing);
  vec3 color = light * shine * (1.04+(gravel-.5)*(.78-.42*wet));
  color += vec3(.009,.019,.027) * (.18+gravel) * (.76+edge*.72);
  color += mix(vec3(.061,.019,.011),vec3(.008,.012,.018),edge)*(.37+gravel)*(1.-.27*wet);
  color += vec3(.31,.097,.022)*exp(-abs(10.+p.y)*.84)*exp(-max(0.,abs(p.x)-5.)) + vec3(.15,.05,.009)*exp(-abs(side+4.5)*.82)*smoothstep(4.,7.,p.x)*(.33+fleck);
  color += vec3(.07,.12,.16) * ring;
  color *= .99+(.48-.23*wet)*(brick-.5);
  color += vec3(.056,.044,.036)*detail*(1.-crown)*(.32+gravel)*(.4+wet);
  color *= 1.-(.28+.49*detail)*(1.-smoothstep(.001,.008,joint));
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
`}));e.add(h);let g=e.getObjectByName(`rain`),_=-1/0;function v(t,n,r,a,s){if(m.seconds.value=r,n.rotation.x>=i.degToRad(n.fov/2)){_=-1/0;return}if(!a&&r-_<.1)return;_=r;let c=t.domElement.width,l=t.domElement.height,u=Math.min(.65,(o?600:900)/Math.max(c,l));f.setSize(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(l*u))),p.copy(n),p.position.y=s?2*e.position.y-n.position.y:n.position.y-3.24,p.rotation.x*=-1;let d=g?.visible;g&&(g.visible=!1),h.visible=!1;let v=t.getRenderTarget();try{t.setRenderTarget(f),t.render(s??e,p)}finally{t.setRenderTarget(v),h.visible=!0,g&&(g.visible=!!d)}}return v.prepare=(t,n)=>{let r=t.getRenderTarget();try{return t.setRenderTarget(f),t.compileAsync(e,n)}finally{t.setRenderTarget(r)}},v}var S=e((()=>{s(),d(),y(),m()}));export{x as n,S as t};