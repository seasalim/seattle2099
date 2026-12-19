import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{n as t,t as n}from"./noise-CiWhWWSK.js";import{Bt as r,Et as i,F as a,Gt as o,Jt as s,M as c,Ot as l,Qt as u,Rt as d,V as f,Y as p,_ as m,a as h,at as g,c as _,ct as v,f as y,k as b,lt as x,nn as S,q as C,r as w,tn as ee,u as te,ut as ne,zt as T}from"./three-C7MuTKpE.js";import{d as E,f as re}from"./entrance-O9NkWdBu.js";var ie,ae=e((()=>{ie=`// Shared by the districts, the air corridors and the view from the Needle.
// All dimensions are in metres unless expressed as fractions of a bay.
float hash(vec2 p) {
  vec3 v = fract(p.xyx*vec3(.1031,.103,.0973));
  v += dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}

// Estimate coverage of a thin strip instead of widening it in the distance.
float stripCoverage(float d, float radius, float pixel) {
  return clamp((radius-abs(d))/pixel+.5,0.,min(1.,2.*radius/pixel));
}

vec3 roofFinish(vec2 p, vec2 span, vec2 pixel, float seed, vec3 accent, bool roundPlan) {
  vec2 edge = min(p,span-p);
  float rim = min(edge.x,edge.y);
  if (roundPlan) rim = (.5-length(p/span-.5))*min(span.x,span.y);
  float width = max(pixel.x,pixel.y);
  float visible = 1.-smoothstep(.32,1.8,width);
  // Tar seams, patches of wet zinc and a clear path behind the parapet.
  vec2 sheet = p/vec2(1.35,5.2);
  float patchTone = hash(floor(sheet)+seed*114.);
  vec3 color = mix(vec3(.006,.015,.023),vec3(.023,.05,.067),seed);
  color *= .78+visible*(.48*patchTone-.2*stripCoverage(fract(sheet.x)-.5,.022,pixel.x/1.35));
  color += vec3(.046,.07,.079)*stripCoverage(rim-.47,.09,width);
  color += accent*(.083*exp(-2.*max(rim,0.)));
  if (width<1.8 && min(span.x,span.y)>8.) {
    vec2 hatch = abs(p-span*vec2(.33+.3*seed,.27));
    float frame = max(hatch.x-2.3,hatch.y-1.1);
    float vent = stripCoverage(fract(p.x/.46)-.5,.28,pixel.x/.46);
    color *= 1.-.76*visible*vent*(1.-smoothstep(-.2,.08,frame));
    color += vec3(.066,.088,.094)*visible*stripCoverage(frame,.08,width);
  }
  return color;
}

vec3 plantRoom(vec2 p, vec2 span, vec2 pixel, float seed, vec3 base) {
  float width=max(pixel.x,pixel.y);
  if (width>.8 || min(span.x,span.y)<.48) return base;
  float seam = stripCoverage(fract(p.x/1.6)-.5,.026,pixel.x/1.6);
  float vent = stripCoverage(fract(p.y/.24)-.5,.23,pixel.y/.24);
  float cap = stripCoverage(span.y-p.y-.09,.072,pixel.y);
  float stain = hash(vec2(floor(p.x*2.5),seed*67.));
  float ventPanel = step(1.2,span.y)*step(2.2,span.x);
  vec3 finish = base*(.84+.65*stain-.41*seam-.64*vent*ventPanel);
  finish += vec3(.059,.073,.077)*cap;
  return mix(finish,base,smoothstep(.19,.8,width));
}

// Trace the eye ray from the pane to the first wall, floor or ceiling.
// Offsets use fractions of a bay, so the narrow office bays get less depth.
vec3 roomInterior(vec2 uv, vec2 ray, vec2 aa, vec3 light, float room, float suite, bool flatPlan) {
  vec2 span = vec2(.5,.395);
  vec2 inverseRay = 1./max(abs(ray),vec2(.0001));
  vec2 exitTime = (span-sign(ray)*uv)*inverseRay;
  float travel = clamp(min(exitTime.x,exitTime.y),0.,1.);
  vec2 hit = uv+ray*travel;
  vec2 rear = uv+ray;
  float back = stripCoverage(rear.x,span.x,aa.x)*stripCoverage(rear.y,span.y,aa.y);

  // A pool of light falls across the back wall and fades towards the jamb.
  // Continue the cove around the corner when looking up from the pavement.
  float offset = (.11+.13*room)*sign(fract(5.7*room)-.5);
  vec2 falloff = (hit-vec2(offset,.15))*vec2(3.7,3.);
  float wash = 1./(1.+dot(falloff,falloff));
  float covePixel = aa.y+(1.-back)*aa.x*min(4.,abs(ray.y)*inverseRay.x);
  float cove = stripCoverage(hit.y-.277,.018,covePixel);
  float door = stripCoverage(rear.x+offset,.122,aa.x)*(1.-smoothstep(.147-aa.y,.147+aa.y,rear.y));
  float bounce = (.18+.82*back+.22*travel)*(.29+1.63*wash);
  bounce *= 1.-.63*door*back;
  bounce *= 1.-.74*smoothstep(.32,.39,-hit.y);
  bounce += .29*smoothstep(.095,.39,-hit.y);
  #ifndef MARKET_GLASS
    // Keep the side walls visible in the cooler districts beyond the market.
    bounce *= 1.+.82*(1.-back);
  #endif
  vec3 walls = light*(bounce+cove*(.43+1.06*wash));

  // Furniture is nearer the glass than the doorway. Its outline crosses
  // the pool of light independently as the passenger moves past the bay.
  vec2 front = uv+.43*ray;
  float counter = 1.-smoothstep(-.19-aa.y,-.19+aa.y,front.y);
  float chair = stripCoverage(front.x+offset,.167,aa.x)*(1.-smoothstep(-.11-aa.y,-.11+aa.y,front.y));
  vec3 inside = walls*(1.-.87*max(counter,chair));
  float x = front.x-offset;
  if (flatPlan) {
    float plan = fract(5.17*room+3.4*suite);
    if (plan<.37) {
      // Pendant on a cord, or a reading lamp on the side table.
      float pendant = step(.19,plan);
      float y = front.y-mix(-.046,.103,pendant);
      float stem = stripCoverage(x,.009,aa.x)*smoothstep(-aa.y,aa.y,mix(-y,y,pendant));
      float shade = stripCoverage(x,clamp(.082-.49*y,.05,.114),aa.x)*stripCoverage(y,.057,aa.y);
      inside *= 1.-.78*stem;
      inside += vec3(1.13,.58,.24)*shade*(.84-3.*y);
    } else if (plan<.69) {
      // An uneven row of books on a low shelf, with a framed picture
      // farther back. Lose the individual spines before they alias.
      float frame = stripCoverage(rear.x-offset,.156,aa.x)*stripCoverage(rear.y-.1,.103,aa.y)*back;
      float spine = floor(25.*x);
      float height = .052+.077*fract(.413*spine+room);
      float fine = 1.-smoothstep(.009,.045,aa.x);
      float books = stripCoverage(x,.156,aa.x)*(1.-smoothstep(-.19-aa.y,-.19+aa.y,front.y-mix(.08,height,fine)));
      inside *= (1.-frame*.73)*(1.-.81*books);
      inside += light*books*fine*.19*fract(spine*.63);
    } else {
      // A pair of gathered curtains, open by different amounts per flat.
      float edge = abs(front.x+.09*offset)-(.097+.5*(plan-.69))+.43*front.y*front.y;
      float folds = cos(edge*92.)*(1.-smoothstep(.012,.059,aa.x));
      float fabric = smoothstep(-aa.x,aa.x,edge);
      inside = mix(inside,light*(.16+.06*folds+.12*wash),fabric);
    }
  } else {
    float workstation = step(.24,fract(7.*room));
    float screen = workstation*stripCoverage(x,.194,aa.x)*stripCoverage(front.y+.072,.059,aa.y);
    float stand = workstation*stripCoverage(x,.027,aa.x)*stripCoverage(front.y+.156,.039,aa.y);
    inside *= 1.-.91*max(screen,stand);
    inside += vec3(.017,.18,.29)*screen*step(.5,fract(4.7*suite));
  }
  // At a steep angle the floor or a side wall can hide the entire desk.
  float visible = stripCoverage(front.x,span.x,aa.x)*stripCoverage(front.y,span.y,aa.y);
  return mix(walls,inside,visible);
}

vec3 facade(vec3 point, vec3 normal, vec3 gaze, vec2 p, vec2 span, vec2 pixel,
            float seed, bool curved, vec3 accent, vec3 base) {
  float edge = min(p.x,span.x-p.x);
  float top = span.y-p.y;
  // Keep the old brick stock down by the piers and below the newer towers.
  // Short glazed spans high off the street are the enclosed footbridges.
  bool brick = !curved && span.y>6. && span.y<42. && point.y+top<47. && seed>.16 && seed<.54;
  bool bronze = !brick && !curved && span.y>5. && seed<.31;
  bool flats = !brick && !curved && span.y>5. && seed>.66;
  vec2 bay = brick ? vec2(3.18,4.08) : bronze ? vec2(1.87,3.62) :
             flats ? vec2(3.24,3.02) : vec2(1.44+.27*seed,3.77);
  vec2 count = max(vec2(1.),floor(span/bay+.5));
  vec2 pitch = span/count;
  vec2 cell = p/pitch;
  vec2 tile = floor(cell);
  vec2 uv = fract(cell)-.5;
  vec2 d = abs(uv);
  vec2 aa = pixel/pitch;
  float footprint = max(aa.x,aa.y);
  float resolve = 1.-smoothstep(.24,.92,footprint);
  float detail = 1.-smoothstep(.053,.23,footprint);
  float width = max(pixel.x,pixel.y);

  vec3 color = base;
  if (brick) color += mix(vec3(.135,.035,.014),vec3(.139,.094,.064),smoothstep(.29,.5,seed));
  else if (bronze) color += vec3(.048,.026,.013);
  else if (flats) color += vec3(.021,.021,.024);
  else color += vec3(.002,.018,.032);

  // Occluded and sub-pixel rooms merge into a low, continuous glow.
  if (resolve>0.) {
    float room = hash(tile+seed*141.);
    float suite = hash(floor(tile/vec2(flats?1.:3.,1.))+seed*82.);
    float occupancy = smoothstep(.526,.815,.71*suite+.29*room);
    if(span.y<31.) occupancy=max(.075,smoothstep(.43,.81,.57*suite+.43*room));
    #ifdef MARKET_GLASS
      // Light whole office suites and leave dark storeys between shifts.
      float shift=hash(vec2(tile.y,seed*73.));
      float deskLight=.5*suite+.33*room+.17*shift;
      occupancy=mix(occupancy,smoothstep(.386,.74,deskLight),.9);
      float warm=(flats||brick) ? .894 : .74;
    #else
      float warm = flats ? .83 : brick ? .74 : bronze ? .6 : .36;
    #endif
    vec3 lamp = mix(vec3(.24,.64,.84),vec3(1.,.53,.19),step(1.-warm,hash(tile+seed*39.)));
    vec2 extent = bronze ? vec2(.279,.323) : flats ? vec2(.353,.309) : vec2(.462,.354);
    vec2 cut = 1.-smoothstep(extent-.53*aa,extent+.53*aa,d);
    float window = cut.x*cut.y;
    float sash = 1.;
    vec3 wall = color;
    if (brick) {
      // Deep paired jambs and a continuous round head, as at the Metropole.
      vec2 q = uv*pitch;
      float radius = min(.347*pitch.x,.32*pitch.y);
      float arch = max(length(vec2(q.x,max(q.y-.19,0.)))-radius,-q.y-.32*pitch.y);
      window = 1.-smoothstep(-.54*width,.54*width,arch);
      wall *= .68+.32*smoothstep(.015,.18,abs(arch));
      wall += vec3(.094,.044,.018)*stripCoverage(arch-.16,.062,width);
      wall += vec3(.071,.052,.036)*stripCoverage(q.y+.35*pitch.y,.09,pixel.y);
      sash -= .72*stripCoverage(q.y-.19,.051,pixel.y);
      if (width<.24) {
        vec2 course = p/vec2(.275,.104);
        course.x += .5*mod(floor(course.y),2.);
        float wear = hash(floor(course)+seed*69.);
        vec2 joint=abs(fract(course)-.5);
        float grout=max(stripCoverage(joint.x-.5,.023,pixel.x/.275),stripCoverage(joint.y-.5,.053,pixel.y/.104));
        float rain=hash(vec2(floor(p.x*8.),seed*9.));
        wall *= 1.+((wear-.5)*.61+(rain-.5)*.25)*(1.-smoothstep(.06,.24,width));
        wall += vec3(.093,.082,.065)*grout*(1.-smoothstep(.028,.134,width));
      }
    } else if (bronze) {
      // Warm fluted piers, with progressively shorter lamps at the setbacks.
      float flute = stripCoverage(d.x-.396,.048,aa.x);
      float height = 3.+2.3*min(5.,floor(edge/pitch.x));
      wall += vec3(.069,.034,.012)*flute;
      wall += vec3(.57,.22,.055)*flute*(1.-smoothstep(height-2.,height,top));
    } else if (flats) {
      float sill = stripCoverage(uv.y+.313,.032,aa.y);
      wall += vec3(.055,.068,.080)*sill;
      if (detail>0.) {
        float drip = hash(vec2(floor(p.x*6.),tile.y+seed));
        float stain = smoothstep(.12,.49,-uv.y)*(.9+.21*drip);
        wall *= 1.-detail*(.52*stripCoverage(uv.y+.389,.046,aa.y)+.21*stain);
        wall += vec3(.031,.036,.043)*detail*stripCoverage(d.x-.394,.009,aa.x);
      }
      wall *= 1.-.46*stripCoverage(d.x-.452,.048,aa.x);
      sash -= .67*stripCoverage(uv.x-.12,.017,aa.x);
    } else {
      // Curtain wall. Group the glass into bays between deeper structural fins.
      float spine = stripCoverage(fract(cell.x*.25)-.5,.024,aa.x*.25);
      wall *= 1.-.63*spine;
      wall += vec3(.044,.087,.103)*detail*spine*stripCoverage(uv.x+.483,.016,aa.x);
      wall += vec3(.036,.092,.121)*stripCoverage(uv.y+.382,.022,aa.y);
      if (count.y>13. && mod(tile.y,10.)<1.) {
        occupancy *= .07;
        wall += vec3(.014,.017,.019);
      }
    }

    vec3 reflected = reflect(gaze,normal);
    float grazing = 1.-abs(dot(gaze,normal));
    float sky = .5+.5*cos(17.*reflected.x+7.*reflected.z+seed*23.+point.y*.018);
    vec3 glass = vec3(.003,.013,.024)+vec3(.019,.092,.126)*sky*sky*(.29+.71*grazing);
    if(detail>0. && !curved){
      float reflection=sin(9.*reflected.x+12.*reflected.z+seed*26.+point.y*.05);
      float reflectedSign=exp(-abs(reflection)*6.)*smoothstep(.22,.62,grazing);
      glass+=accent*reflectedSign*(.049+.1*sky);
      float seal=stripCoverage(d.y-.3,.009,aa.y);
      glass+=vec3(.025,.043,.055)*seal;
    }
    vec3 lit = lamp*(.31+.61*room);
    if (detail>0.) {
      float shade = smoothstep(.34-.45*room-aa.y,.37-.45*room+aa.y,uv.y)*step(.56,suite);
      if (flats) {
        float slat = stripCoverage(fract(18.*uv.y)-.5,.13,18.*aa.y);
        shade *= 1.-.44*slat*(1.-smoothstep(.012,.046,aa.y));
      }
      if (occupancy>0. && window>0.) {
        vec2 tangent = vec2(dot(gaze,vec3(normal.z,0.,-normal.x)),gaze.y);
        float depth = min(1.95,.91*pitch.x);
        vec2 ray = tangent*depth/(pitch*max(.24,abs(dot(normal,gaze))));
        vec3 inside = roomInterior(uv,ray,aa,lit,room,suite,flats);
        float rail = stripCoverage(uv.x,.037/pitch.x,aa.x);
        inside *= (1.-.63*shade)*(1.-.32*rail);
        #ifdef MARKET_GLASS
          float transom = stripCoverage(uv.y-.24,.019,aa.y);
          float line = stripCoverage(uv.x+.129,.014,aa.x);
          inside *= (1.-.84*max(transom,line))*(1.21+.42*room);
        #endif
        lit = mix(lit,inside,detail);
      }
      glass += vec3(.014,.018,.022)*shade*detail;
    }
    float transmission = brick ? .96 : bronze ? .86 : flats ? .82 : .54;
    #ifdef MARKET_GLASS
      glass*=.53;
      wall*=.6;
      transmission*=.86;
    #endif
    glass += lit*occupancy*sash*transmission;
    vec3 night = mix(wall,glass,window);
    color = mix(color+vec3(.026,.021,.017),night,resolve);
  } else color += vec3(.026,.021,.017);
  color += accent*(.52*exp(-3.3*top)+.077*exp(-.27*top));
  if (!brick && seed>.43)
    color += accent*(.09*exp(-edge*.91)+.27*stripCoverage(edge-.22,.12,pixel.x));
  return color;
}

#ifndef SUMMIT
varying vec3 world;
varying vec3 side;
varying vec2 meters;
varying vec2 size;
flat varying vec3 ink;
uniform float seconds;
uniform float mist;
uniform float campus;
#ifdef MARKET_GLASS
uniform float districtY;
#endif

void main(){
  vec3 ray = world-cameraPosition;
  float dist = length(ray);
  float alt = max(0.,ray.y/dist);
  float facing = .5+.5*dot(side,vec3(-.84,.28,.46));
  vec3 accent = mix(vec3(.04,.64,.75),vec3(.96,.23,.06),step(.69,ink.y));
  if(ink.y<.24) accent=vec3(.52,.26,.84);
  if(ink.y>.87) accent=vec3(1.,.59,.21);
  vec2 pixel = max(fwidth(meters),vec2(.002));
  vec3 color = vec3(.005,.014,.027)*(.35+1.25*facing);
  bool curved = ink.r>.05 && ink.r<.2;
  if (side.y>.75 && min(size.x,size.y)>2.) {
    color = roofFinish(meters,size,pixel,ink.b,accent,curved);
    if (ink.r>.75) {
      vec2 inset = min(meters,size-meters);
      color += accent*.42*stripCoverage(min(inset.x,inset.y),.24,max(pixel.x,pixel.y));
    }
  } else if (ink.r>.75) {
    color=accent*(.75+.25*sin(seconds*1.7+ink.b*30.));
  } else if (abs(side.y)<.5) {
    if (ink.r<.25)
      color = facade(world,side,ray/dist,meters,size,pixel,ink.b,curved,accent,color);
    else color = plantRoom(meters,size,pixel,ink.b,color);
  }
  float air=1.-exp(-dist*.0029);
  // Keep the depth cue behind the first row of buildings. At window
  // distance the visitor needs to see the brick, glass and occupied rooms.
  float low=exp(-max(world.y,0.)*.023)*smoothstep(6.,105.,dist);
  vec3 fog=mix(vec3(.003,.012,.029),vec3(.014,.175,.227),exp(-alt*2.8));
  if(campus>.5&&cameraPosition.y>45.)
    color=pow(max(vec3(0.),color),vec3(1.+.18*smoothstep(45.,148.,cameraPosition.y)));
  #ifdef MARKET_GLASS
    // Keep the nearby office faces in silhouette. Let the street mist
    // pool between buildings and the more distant towers disappear in it.
    float height=max(0.,world.y-districtY);
    low=exp(-height*.069)*smoothstep(20.,124.,dist);
    vec3 marine=mix(vec3(.002,.016,.032),vec3(.016,.115,.162),exp(-alt*3.2));
    color=mix(color,marine,mist*clamp(air*.61+low*.81+smoothstep(120.,270.,dist)*.52,0.,1.));
  #else
    color=mix(color,fog,mist*(air*.88+low*.7*(1.-air*.88))*(1.-.85*campus*smoothstep(39.,150.,cameraPosition.y)));
  #endif
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
#endif
`}));function oe(e,t){return t<4.4&&e<k(t)?-2.15*O(t):0}function se(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function ce(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,k(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=se(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var D,le,ue,de,fe,pe,me,O,k,he=e((()=>{D=2.15,le=4.4,ue=-6.1,de=-6.74,fe=-5.08,pe=-3.59,me=[[-26.52,7.06,-1],[-32.43,6.39,1],[-34.91,8.255,-1],[-37.975,3.698,1]],O=e=>Math.max(0,Math.min(1,(le-e)/10.5)),k=e=>pe+-1.4900000000000002*O(e)})),A,j=e((()=>{w(),A=class{lamps=[];add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new T({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
        varying vec2 q;
        varying vec3 shade;
        void main(){
          q=position.xy;
          vec4 p=modelViewMatrix*instanceMatrix[3];
          p.xy+=q*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
          shade=instanceColor;
          gl_Position=projectionMatrix*p;
        }
      `,fragmentShader:`
        varying vec2 q;
        varying vec3 shade;
        void main(){
          float r=dot(q,q);
          float glow=.41*exp(-5.*r)+1.3*exp(-56.*r);
          gl_FragColor=vec4(shade,glow*(1.-smoothstep(.7,1.,r)));
        }
      `}),n=new f(new i(2,2),t,this.lamps.length),r=new v,a=new m;this.lamps.forEach(([e,t,i,o,s,c],l)=>{n.setMatrixAt(l,r.makeScale(s*c,s,1).setPosition(e,t,i)),n.setColorAt(l,a.setHex(o))}),e.add(n)}}}));function ge(e,t){let n=new Set;function r(e){e instanceof s&&!e.isRenderTargetTexture&&n.add(e)}e.traverse(e=>{if(!t&&(e instanceof f||e instanceof h)&&n.add(e),e instanceof x||e instanceof l||e instanceof p){(t||!(e instanceof h))&&n.add(e.geometry);for(let t of[e.material].flat())if(!n.has(t)&&(n.add(t),Object.values(t).forEach(r),t instanceof T))for(let e of Object.values(t.uniforms))r(e.value)}});for(let e of n)e.dispose(),!t&&e instanceof y&&e.image instanceof HTMLCanvasElement&&(e.image.width=0,e.image.height=0)}function _e(e){ge(e,!0)}function ve(e){ge(e,!1),e.clear()}function ye(e){e.throwIfAborted();let t=new d;return e.addEventListener(`abort`,()=>ve(t),{once:!0}),t}var be=e((()=>{w()}));function xe(e){let t=Math.floor(e+86400)%86400;return[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function Se(e){return e<-124?`Before the signal`:e<-60?`Harbor signal`:e<-12?`Airspace closed`:e<0?`Final count`:e<22?`Liftoff`:e<60?`In the clouds`:`All clear`}function Ce(e){return e>=-120&&e<-117?`Three chimes sound across the harbor.`:e>=-117&&e<-110?`Attention, Seattle residents. Please direct your attention toward Elliott Bay.`:e>=-60&&e<-53?`City FM  /  All flights are holding over downtown.`:e>=-10&&e<-4?`City FM  /  Cascadia is cleared for departure.`:e>=60&&e<63?`Three chimes sound across the harbor.`:e>=63&&e<71?`Thank you for your cooperation. Those remaining on Earth may resume normal activities.`:``}function we(e,t=!1,n=M,r=74){let i=e=>Number.isFinite(e)?N(e,n,r):-9,a=i(e),o=t&&a<r,s=performance.now();function c(e=performance.now()){if(!o)return a;let t=a+Math.max(0,e-s)/1e3;return t>=r?(a=r,o=!1,r):t}function l(e,t=!1){a=i(e),s=performance.now(),o=t&&a<r}return{time:c,seek:l,get playing(){return o},pause:()=>l(c()),resume:()=>l(a===r?-9:a,!0)}}var Te,M,N,P,F=e((()=>{Te=-720,M=-124,N=(e,t,n)=>Math.max(t,Math.min(n,e)),P=(e,t,n)=>{let r=N((n-e)/(t-e),0,1);return r*r*(3-2*r)}}));function Ee(e){let t=Math.max(e,0),n=7.8+.232*t**2+9e-4*t**3,r=P(-11,-1.25,e),i=P(-2.3,1.6,e);return{height:n,power:r,burn:i,drive:(.22*r+.78*i)*(1-P(25,37,e)),blackout:P(-60,-36,e)*(1-P(60,71,e)),light:(.13*r+.87*i)*(.68+.32*Math.exp(-(((e-3)*.25)**2)))*(1-P(18,43,e))}}var I,De,Oe=e((()=>{F(),I={x:-94,y:0,z:-238,yaw:.31},De=[[-42,-13],[-42,13],[42,-13],[42,13]]})),ke,Ae=e((()=>{ke=`varying vec3 p;
varying vec3 paint;
varying vec3 facing;
varying vec3 view;
uniform float thrust;

float hash(vec2 cell) {
  vec3 q=fract(cell.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

void main() {
  vec3 n=normalize(facing);
  vec3 eye=normalize(view);
  vec3 r=reflect(-eye,n);
  float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);

  // Follow the rolled plate around the ends. Lose the brushed finish
  // before it starts to crawl, retaining the broad light on the chines.
  vec2 q=abs(n.y)>.7 ? p.xz : vec2(abs(n.x)>.7 ? p.z : p.x,p.y);
  vec2 pixel=max(fwidth(q),.001);
  float grain=hash(floor(q*vec2(.43,5.)))-.5;
  grain*=1.-smoothstep(.06,.33,pixel.y);
  vec2 tile=q/vec2(5.8,1.7);
  tile.x+=.5*mod(floor(tile.y),2.);
  float plate=hash(floor(tile))-.5;
  float detail=1.-smoothstep(.65,2.8,max(pixel.x,pixel.y));
  vec2 seam=abs(fract(tile+.5)-.5)*vec2(5.8,1.7);
  float joint=max(0.,.5-min(seam.x/pixel.x,seam.y/pixel.y));
  float cloud=exp(-abs(r.y-.42+grain*.14+plate*.045*detail)*6.);
  float shore=exp(-abs(r.y+.11)*12.)*(.67+.33*sin(14.*r.x+5.*r.z));
  float light=clamp(dot(n,vec3(-.41,.8,.39)),0.,1.);
  vec3 color=paint*vec3(.64,.83,1.)*(.26+.48*light+grain*.13+detail*(.13*plate-.23*joint));
  color+=vec3(.09,.23,.35)*(.21*cloud+.46*rim+.15*light*light);
  color+=vec3(.15,.083,.043)*shore*(.45+rim);

  // The inboard reflections move with the ship, including in a mirror pass.
  vec2 port=abs(p.xz)-vec2(42.,13.);
  float d=length(vec2(length(port)-5.5,p.y));
  float bounce=(.052+thrust)*exp(-.24*d)*(.63+.45*max(0.,-n.y));
  color+=vec3(1.,.292,.048)*bounce;
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function L(e,t,n,r,i,a,o,s=a,l=o){let u=[],d=[];for(let[e,[t,n]]of Y.entries()){u.push(t*a,r,n*o,t*s,i,n*l);let c=e*2,f=(c+2)%(Y.length*2);d.push(c,c+1,f+1,c,f+1,f),e>0&&f!==0&&d.push(0,c,f,1,f+1,c+1)}let f=new te;f.setAttribute(`position`,new c(u,3)),f.setIndex(d);let p=f.toNonIndexed();p.computeVertexNormals(),e.shape(p,t,n,0,0)}function je(e,t,n){let r=[7356708,0xffbd67,0xc36526,0xffedab,0xcf783d,0xffcd79,3429744,0xfdab47,3153175,0xed914b,0xffdda1],a=new i;function s(i,o,s,c,l=!1){L(e,z,i,o,o+2.9,s,c),L(e,H,i,o,o+.43,s+.45,c+.48),L(e,V,i,o+2.59,o+3.16,s+.91,c+.78,s+.64,c+.46),l&&L(t,G,i,o+2.68,o+2.96,s+.97,c+.81);for(let[e,[u,d]]of Y.entries()){let[f,p]=Y[(e+1)%Y.length],m=(f-u)*s,h=(p-d)*c,g=Math.hypot(m,h),_=Math.max(1,Math.round(g/(l?3.75:2.64))),v=g/_,y=h/g,b=-m/g,x=a.clone().rotateY(Math.atan2(y,b));for(let a=0;a<_;a++){let f=Math.floor((e+7)*17+o*7+a*7.31),p=(a+.5)/_,g=i+u*s+p*m,S=d*c+p*h,C=l?[G,2253712,0xa7e9f3,K][f%4]:r[f%r.length],w=l?1.61:f%7==2?.92:1.46;t.shape(x,C,g+y*.081,o+2.24-w/2,S+b*.081,v*.83,w,v*.83),!l&&f%5==0&&t.shape(x,3484198,g+y*.113,o+1.17,S+b*.113,.34,.92,.34),a%4==1&&C!==3153175&&n.add(g+y*.27,o+1.64,S+b*.27,l?1607318:9518610,3.39,1.67)}}}s(0,11.8,55,16.6),s(0,14.96,52,15.9),s(0,18.12,37,13.2);for(let r of[-1,1]){let i=r*41;L(e,R,i,18.12,22.42,7.6,8.2,5.8,6.7),L(e,V,i,20.8,22.51,6.62,7.53,9.28,10.75),s(i,22.51,9.2,10.78,!0),L(e,R,i,25.67,26.72,8.93,10.2,6.5,7.18);for(let a of[-1,1])e.box(V,i,27.14,a*4.1,6,.86,1.5),e.tube(B,i-3*r,28.23,a*4.1,.21,2.11),t.box(W,i-3*r,29.42,a*4.1,.49,.4,.49),n.add(i-3*r,29.53,a*4.1,W,2.75);e.shape(new o(2.15,14,8),V,i+r*1.1,26.34,0,1,.92,1)}}function Me(e,t,n){L(e,R,0,2.18,4.19,45,9,59,16.3),L(e,B,0,4.19,6.72,59,16.3,66,20),L(e,z,0,6.72,7.47,66.56,20.41),L(e,H,0,7.47,8.52,66.12,20,67,20.65),L(t,2929848,0,8.52,8.79,67,20.65),L(e,R,0,8.79,11.17,47,13.92),L(e,B,0,11.17,11.8,56,17.1);for(let r of[-1,1]){for(let n=-7;n<=7;n++){let i=n*5.65;e.box(n%4==0?U:V,i,9.96,r*16.46,.61,2.87,1.06,-Math.sign(n)*.44),t.box(n%5==0?5913906:W,i,10.16,r*14,4.71,1.46,.24),e.box(B,i,6.17,r*19.4,4.98,.89,.97),n%2==0&&t.box(K,i,7.04,r*20.43,1.1,.38,.21),e.box(B,i,2.18,r*7,4.67,.73,3.49)}e.box(B,r*62,9.3,0,3.73,1.04,16.4),e.box(U,r*64,9.28,0,.54,1.09,17.24);for(let i of[-1,1]){e.box(V,r*57,10.21,11.4*i,7.1,3.14,2.42,.23*r),e.box(R,r*58,11.68,11.4*i,5.89,.67,2.89),t.box(W,r*58,12.14,11.4*i,4.57,.32,1.21);let a=r<0?G:0xff3921;t.box(a,r*66.71,8.24,7.02*i,.64,.62,1.46),n.add(r*67.1,8.29,7.02*i,a,4.9),e.box(R,r*27.4,6.63,i*19.92,9.6,3.3,1.62);for(let n of[-3.27,0,3.27])e.box(U,r*27.4+n,6.84,i*20.72,1.45,3.46,.59,r*.29),t.box(W,r*27.4+n,6.92,i*21.04,.52,1.91,.12,r*.29);for(let t of[-1.55,1.55])e.box(B,r*25+t,15.43,i*16.67,1.95,7.7,1.89,r*.24),e.box(V,r*25+t,15.46,i*17.68,.79,7.71,.23,r*.24)}e.box(B,0,3.21,r*13.05,62,2.16,3.8),e.box(U,0,2.68,r*14.69,60,.86,.86),t.box(W,0,2.03,r*13.12,51,.27,.39);for(let n=-5;n<=5;n++)e.box(R,n*5.3,3.09,r*13.58,.81,2.43,4.18),t.box(K,n*5.3,1.82,r*14.19,.48,.21,.51)}e.box(z,0,1.73,0,85,1.24,9.42);for(let n=-10;n<=10;n++)e.box(B,n*3.97,1.26,0,2.39,.75,8.18),t.box(n%4==0?G:3429475,n*3.97,.83,0,.45,.2,4.68)}function Ne(e,t,n,i){L(e,B,0,21.26,22.5,29,8.8,25,7.2),L(e,z,0,22.5,23.02,24,6.2);for(let n=-7;n<=7;n++)e.box(H,n*3.1,23.09,0,2.86,.26,11.8),t.box(0xa36f4a,n*3.1,23.25,0,.36,.15,10.06);function a(t,n,i,a){let o=new r(a.map(([e,t])=>new ee(e,t))),s=new b(o,{depth:i,bevelEnabled:!1});e.shape(s,t,0,0,n-i*.5)}for(let n of[-1,1]){let r=n*8.24;e.box(B,9,21.97,r,24,1.65,4.9),a(R,r,3.87,[[-3,22.6],[7,26.7],[13.8,34.4],[19.3,34.4],[16.7,22.6]]),a(U,r,3.96,[[2,22.6],[15.2,34.5],[18.3,34.5],[10.1,22.6]]),a(V,r,3.81,[[18.27,22.6],[20.4,31.47],[22.1,30.86],[21,22.6]]),t.box(G,16.52,34.62,r,5.64,.47,3.98),t.box(K,12.76,28.55,r+n*2.07,.4,11.2,.22,-.6),i.add(16.5,34.93,r,3134709,4.26,1.55),e.box(R,-13,22.35,r,12,2.03,5.17);for(let t=0;t<5;t++)e.box(V,-17+t*2,23.63,r,.68,.76,4.14,-.28);for(let r=-4;r<=4;r++){let i=r*6.8;e.box(B,i,21.43,n*12.04,6.43,.39,1.59),t.box(W,i,21.69,n*12.04,1.72,.21,.64)}}e.tube(R,-16,25.49,0,2.13,4.75),e.tube(V,-16,31.2,0,.38,8.2),e.tube(B,-16,30.92,0,1.04,1.98),e.box(V,-16,32.03,0,8.43,.38,.69),e.box(B,-16,34.68,0,4.31,.43,.76),n.tube(16724e3,-16,35.73,0,.84,1.19)}function Pe(e,t){function n(e){return new C(e.map(([e,t])=>new ee(e,t)),32)}let r=n([[6.61,1.07],[6.58,1.92],[7.63,3.61],[7.63,5.86],[6.7,7.48],[0,7.48]]),i=n([[4.57,.41],[5.24,0],[5.94,0],[6.61,.43],[6.61,1.07]]),a=n([[7.18,2.82],[7.58,3.38]]),o=n([[0,1.76],[3.37,1.76],[4.57,.41]]),s=n([[7.63,4.04],[7.89,4.3],[7.89,5.54],[7.63,5.81]]);for(let n of[-42,42])for(let c of[-13,13]){e.shape(r,R,n,0,c),e.shape(s,B,n,0,c),t.shape(i,0xffdb7a,n,0,c),t.shape(a,0xff7620,n,0,c),t.shape(o,0xff9742,n,0,c),t.tube(0xfff6c2,n,1.51,c,2.74,.52);for(let t=0;t<16;t++){let r=t*Math.PI/8,i=new _(.68,3.66,.74).rotateY(r);e.shape(i,t%4==1?U:V,n+Math.sin(r)*7.8,4.67,c+Math.cos(r)*7.8)}}}function Fe(){let e=new a;e.name=`Midnight liner`;let t=new E,n=new E,r=new E,i=new E,o=new A;Me(t,n,o),je(t,n,o),Ne(t,n,i,o),Pe(t,r);let s=new u(0),c=new T({vertexColors:!0,uniforms:{thrust:s},vertexShader:`
      varying vec3 p;
      varying vec3 paint;
      varying vec3 facing;
      varying vec3 view;
      void main() {
        p=position;
        paint=color;
        facing=normal;
        vec4 eye=modelViewMatrix*vec4(position,1.);
        view=-eye.xyz*mat3(modelViewMatrix);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:ke});e.add(new x(t.geometry(),c));function l(t){let r=new ne({vertexColors:!0,fog:!1,toneMapped:!1});return r.polygonOffset=t===n,r.polygonOffsetUnits=-1,e.add(new x(t.geometry(),r)),r.color}l(n);let d=l(r),f=l(i);o.attach(e);function p(e,t){s.value=t,d.setRGB(.32+t*2.1,.082+t*1.46,.041+t);let n=e/2.8-Math.floor(e/2.8),r=Math.min(Math.abs(n-.1),Math.abs(n-.23));f.setScalar(.09+2.5*Math.exp(-r*r*1150))}return p(0,0),{root:e,update:p}}var R,z,B,V,H,U,W,G,K,q,J,Y,Ie=e((()=>{w(),re(),j(),Ae(),R=1585737,z=925229,B=4547706,V=0xa3bec8,H=1471351,U=0xde703a,W=0xffad46,G=6681599,K=0xffecb6,q=[[1,.41],[.947,.72],[.786,.958],[.636,1]],J=[...q,...q.map(([e,t])=>[-e,t]).reverse()],Y=[...J,...J.map(([e,t])=>[-e,-t])]}));function Le(e){let t=new E,n=new A,r=728101,i=2704209,o=4219507,s=0xffbe64;t.box(r,0,-.9,0,167,4.7,10);for(let e of[-1,1]){t.box(r,0,.1,e*25,173,5.9,9),t.box(o,0,3.3,e*25,173,.66,9.2),t.box(r,0,4,e*24,173,.91,2.2);for(let r=-14;r<=14;r++){let a=r*5.9;t.box(i,a,.3,e*29.6,1.14,5.8,.7),t.box(s,a,1.4,e*30,2.8,.3,.5),r%2==0&&n.add(a,1.38,e*30,s,2.8),r%4==0&&t.box(i,a,4.45,e*25,1.3,1.8,3.7)}t.box(r,e*74,.44,0,19,5.65,47);for(let a of[-1,1]){let c=e*78,l=a*22;for(let e of[-1,1])t.box(i,c+e*3.8,17,l,1.3,32,2.8);for(let e=0;e<6;e++){let n=5+e*4.7;t.box(o,c,n,l,9,.43,3.4),t.box(i,c,n+2.3,l,8.93,.73,1.8,e%2?.55:-.55),e%2==0&&t.box(8452863,c,n+.5,l+1.81,5,.38,.33)}t.box(r,c,33,l,11,3.2,5),t.box(s,c,33.5,l+2.53,8,.6,.4),t.tube(i,c,38,l,.44,8),n.add(c,42,l,0xff3025,6),n.add(c,33.1,l+3,s,4.9)}}for(let e=-3;e<=3;e++){let n=e*18;Math.abs(n)>23||t.box(i,n,1.1,0,6,3,49)}t.mesh(e,!0).material.fog=!1,n.attach(e);let c=[-1,1].map(t=>{let n=new E;n.box(9654850,10,0,0,22,1.5,3),n.box(r,16,1.2,0,13,1.1,2),n.box(o,21,0,0,2.2,3,5);for(let e=0;e<=6;e++)n.box(s,e*3,0,1.6,1.4,.32,.46);let i=new a;i.position.set(t*76,16,0),i.rotation.y=t===-1?0:Math.PI,e.add(i);let c=n.mesh(i,!0);return c.material.fog=!1,c});return e=>{for(let t of c)t.rotation.z=1.34*P(-27,-11,e)}}var Re=e((()=>{w(),re(),j(),F()})),ze,Be=e((()=>{ze=`uniform sampler2D grain;
uniform float seconds, height, light, power;
uniform vec3 bounds;
varying vec3 point, eye;
float noise(vec3 p){
  vec3 f=fract(p), cell=floor(p);
  f=f*f*(3.-2.*f);
  vec2 uv=cell.xy+vec2(37.,17.)*cell.z+f.xy+.5;
  return mix(texture2D(grain,uv/256.).r,texture2D(grain,(uv+vec2(37.,17.))/256.).r,f.z);
}
float fbm(vec3 q){
  return noise(q)*.58+.28*noise(q*2.07)+.14*noise(q*4.33);
}

// Intersect each sightline with the local steam or cloud volume. Keep
// the grain in world space so the two windows see the same billows.
void main(){
  vec3 ray=normalize(point-eye);
  vec3 inv=sign(ray)/max(abs(ray),vec3(.000001));
  vec3 a=(-bounds-eye)*inv;
  vec3 b=(bounds-eye)*inv;
  vec3 lo=min(a,b),hi=max(a,b);
  float enter=max(0.,max(lo.x,max(lo.y,lo.z)));
  float leave=min(hi.x,min(hi.y,hi.z));
  float stepLength=(leave-enter)/float(STEPS);
  float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 p=eye+(enter+stepLength*(.14+.72*dither))*ray;
  vec4 cloud=vec4(0.);
  for(int i=0;i<STEPS;i++){
    vec3 uv=p/bounds;
    #ifdef TRAIL
    float r=max(abs(uv.y),length(uv.xz));
    #else
    float r=length(uv);
    #endif
    if(r<1.) {
     #ifdef CEILING
      vec3 flow=p*vec3(.020,.038,.023)-vec3(seconds*.044,0.,seconds*.029);
      float n=fbm(flow+9.);
      float w=(1.-smoothstep(.34,1.,r))*(.041+smoothstep(.33,.69,n+.15-.24*r));
      float thick=1.-exp(-w*stepLength*.095);
      vec3 jet=vec3(abs(p.x)-40.,p.y+186.-height,p.z);
      float cliff=smoothstep(.13,.91,noise(flow*1.8+vec3(0.,-1.3,.3)));
      float hot=light*exp(-.000105*dot(jet,jet))*(.16+1.8*cliff*cliff+.46*n);
      float air=clamp(.5+(.5-n)*1.52-uv.y*.49,.08,1.);
      vec3 shade=mix(vec3(.004,.012,.018),vec3(.046,.137,.194),air*air);
      shade+=hot*mix(vec3(.24,.039,.009),vec3(1.39,.48,.061),air);
     #elif defined(TRAIL)
      // Age varies up the column. The lower wake breaks up first as
      // crosswind pushes it clear of the launch pad.
      float h=p.y+94.;
      float age=max(0.,seconds-2.*sqrt(max(0.,h-7.8)));
      float drift=age*(.61+.35*sin(h*.069+seconds*.056));
      float shift=noise(vec3(p.y*.041,p.z*.044,seconds*.084))-.5;
      vec2 pair=vec2(abs(p.x-drift+shift*(age+5.))-42.,p.z+age*.23);
      float radius=length(pair*vec2(1.,.69));
      float edge=6.+smoothstep(0.,25.,age)*21.;
      float core=1.-smoothstep(.24*edge,edge+8.,radius);
      if(core<.002||h>height-5.){p+=ray*stepLength;continue;}
      float n=fbm((p-vec3(drift,seconds*1.17,seconds*.21))*.067+17.);
      float haze=smoothstep(.31,.72,n+.14*core);
      float birth=smoothstep(h+5.,h+45.,height)*smoothstep(10.,17.,seconds);
      float fade=(1.-smoothstep(5.,33.,age))*(1.-smoothstep(39.,56.,seconds));
      float w=core*birth*fade*(1.-smoothstep(.76,1.,r))*haze;
      float thick=1.-exp(-w*stepLength*.061);
      float glow=light*(1.-smoothstep(3.,18.,age));
      vec3 shade=mix(vec3(.025,.086,.125),vec3(.15,.284,.354),n);
      shade+=vec3(1.35,.47,.12)*glow*(.29+n*n);
     #else
      float h=p.y+bounds.y;
      vec3 jet=vec3(abs(p.x)-42.,h,abs(p.z)-13.);
      float wake=smoothstep(-4.,3.,seconds)*(1.-smoothstep(14.,37.,seconds));
      float vent=1.-smoothstep(3.,28.,length(jet.xz));
      vec3 wind=vec3(-abs(p.x)+max(0.,seconds)*2.,h-seconds*1.7,p.z-seconds*.45)*.12;
      float n=fbm(wind+3.);
      float band=1.-smoothstep(3.,8.+wake*26.,h*(1.52-n));
      float w=(1.-smoothstep(.32,.99,r))*band*(.21+1.21*wake+.33*vent)*smoothstep(.23,.68,n);
      float thick=1.-exp(-w*stepLength*.078);
      float glare=exp(-.034*length(jet))*light;
      vec3 shade=vec3(.078,.19,.23)*(.2+n);
      shade+=vec3(1.82,.61,.075)*glare*(.24+n*1.62)+vec3(.23,.051,.004)*power*band;
     #endif
     cloud+=vec4(shade,1.)*(1.-cloud.a)*thick;
     if(cloud.a>.988)break;
    }
    p+=ray*stepLength;
  }
  gl_FragColor=vec4(cloud.rgb/max(cloud.a,.001),cloud.a);
  #include <colorspace_fragment>
}
`})),Ve,He=e((()=>{Ve=`// The local x coordinate is transverse to each nozzle as seen by this
// observer. Use separate sheets for all four ports even in the mirror.
uniform float drive, seconds, extent;
uniform sampler2D grain;
varying vec2 q;
varying float seed;

float noise(vec2 p) {
  vec2 f=fract(p);
  return texture2D(grain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
}
void main(){
  float d=q.y;
  float u=d/extent;
  vec2 p=vec2(q.x*.6,d*.17-seconds*10.)+seed;
  float wind=noise(p*.45)*.56+noise(p)*.27+noise(p*2.4)*.17;
  float width=3.91+.07*d+.59*cos(d*1.14)*exp(-.075*d);
  float r=abs(q.x+.015*d*sin(d*.29+seconds*3.+seed))/width;
  float glow=exp(-r*.96);
  float arc=1.-smoothstep(.19,.79,r);
  float tail=1.-smoothstep(.21,1.,u+(.5-wind)*.31);
  float hot=arc*(1.36-.81*u)*tail*(.7+.62*wind);
  float shock=pow(max(0.,cos(d*1.14+seed*.001)),5.)*arc*exp(-.067*d);
  vec3 flame=vec3(1.,.28,.035)*glow*1.58+vec3(1.,.67,.16)*hot;
  flame+=vec3(.47,.71,1.)*(hot*.87+shock)*exp(-.046*d);
  float opacity=tail*drive*(.58+.7*wind)*(1.-smoothstep(16.,25.,abs(q.x)));
  gl_FragColor=vec4(flame,opacity);
  #include <colorspace_fragment>
}
`}));function Ue(e){let n=new a;n.name=`Midnight departure`,n.position.set(I.x,I.y,I.z),n.rotation.y=I.yaw;let r=Fe();r.root.name=`Cascadia`;let o=Le(n);n.add(r.root);let s={grain:{value:t()},seconds:{value:0},height:{value:0},light:{value:0},extent:{value:0},drive:{value:0},power:{value:0}},c=new f(new i(1,1),new T({uniforms:s,fragmentShader:Ve,vertexShader:`
    uniform float extent;
    varying vec2 q;
    varying float seed;
    void main(){
      vec4 center=modelViewMatrix*instanceMatrix[3];
      vec3 up=normalize(modelViewMatrix[1].xyz);
      vec3 right=normalize(cross(up,-center.xyz));
      q=vec2(position.x*50.,(.5-position.y)*extent);
      seed=float(gl_InstanceID)*17.54;
      gl_Position=projectionMatrix*vec4(center.xyz+right*q.x-up*q.y,1.);
    }`,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0}),4);c.name=`Lift engines`,c.frustumCulled=!1,c.renderOrder=2;let l=new v;De.forEach(([e,t],n)=>c.setMatrixAt(n,l.makeTranslation(e,.46,t))),r.root.add(c);function u(t,r,i,a,o){let c=new S(r,i,a),l=new _(r*2,i*2,a*2),u=new T({uniforms:{...s,bounds:{value:c}},defines:{STEPS:e?10:18,[o.toUpperCase()]:1},transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 point, eye;
    void main(){
      point=position;
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:ze}),d=new x(l,u);return d.position.y=t,d.name=o===`ceiling`?`Storm shelf`:o===`trail`?`Exhaust trail`:`Steam over berth`,d.renderOrder=o===`ceiling`?5:o===`trail`?3:4,n.add(d),d}u(27,138,31,68,`steam`),u(186,245,74,156,`ceiling`);let d=u(94,124,86,54,`trail`);return{root:n,update(e,t){o(e),d.visible=e>10&&e<56;let{height:n,drive:i,power:a,light:l}=t;r.root.position.y=n,r.root.visible=e<35,r.update(e,i),s.height.value=n,s.drive.value=i,s.power.value=a*(1-P(16,37,e)),s.seconds.value=e,s.light.value=l,s.extent.value=2+i*Math.min(82,n+2),c.visible=i>.001}}}var We=e((()=>{w(),n(),Ie(),Re(),Oe(),Be(),He(),F()}));function Ge(e,t){if(e.transparent||e instanceof ne&&!e.fog){if(e instanceof T){if(!e.fragmentShader.includes(`gl_FragColor`))return;e.uniforms.service=t;let n=e.fragmentShader.lastIndexOf(`}`);e.fragmentShader=Ze+e.fragmentShader.slice(0,n)+Xe+e.fragmentShader.slice(n)}else{let n=e.customProgramCacheKey(),r=e.onBeforeCompile;e.customProgramCacheKey=()=>n+` / departure`,e.onBeforeCompile=(n,i)=>{r.call(e,n,i),n.uniforms.service=t,n.fragmentShader=Ze+n.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>`+Xe)}}e.needsUpdate=!0}}function Ke(){let e=new WeakSet,t=new WeakMap,n=new WeakMap,r=Ye.map(()=>new u(1));function i(i){let a=[];i.traverse(n=>{if(n.name===Je||qe.test(n.name)){let e=t.get(n)??n.position.clone();t.set(n,e),a.push({group:n,base:e})}let i=Ye.findIndex(e=>e.test(n.name));i<0||n.traverse(t=>{if(!(t instanceof x||t instanceof l))return;let n=t.material;n instanceof g&&!e.has(n)&&(e.add(n),Ge(n,r[i]))})});let o={fleets:a,children:i.children.length};return n.set(i,o),o}function a(e,t){let a=n.get(e);a&&a.children===e.children.length||(a=i(e));let o=P(-60,-38,t)*(1-P(60,74,t));for(let{group:e,base:n}of a.fleets){e.position.copy(n);let r=o;if(e.name===Je){let n=36*P(-60,-53,t)*(1-P(70,74,t));e.position.z+=n,e.position.y-=2.4*Math.min(n/15,1),r=P(-53,-38,t)*(1-P(60,70,t))}e.position.y+=645*r,e.position.z+=2900*r**4}for(let[e,n]of r.entries()){let r=e*.38%.83;n.value=1-P(-56+r*22,-53+r*22,t)*(1-P(60+r*10,62+r*10,t))}}return Object.assign(a,{prepare:i})}var qe,Je,Ye,Xe,Ze,Qe=e((()=>{w(),F(),qe=/^(traffic|Waterfront air traffic|Seattle Center · upper air lanes|Upper air lanes)$/,Je=`Sound Passage · Wenatchee`,Ye=[/^(Siren of Elliott Bay|Siren projection halo)/,/^(Veyra|VEYRA)/,/^(Somna|SOMNA|Starlight · Space Needle)/,/^(Puget Blooms|Outer waterfront lights)/,/^(Offworld passage|Luna Hotel|Tideline|TIDELINE)/,/^(Memora|MEMORA)/,/^(Helix · (selection|family planning)|HELIX|Civis|CIVIS)/,/^(Columbine|Anna · Westlake|Iridescent flight feathers|Moonglass wings)/,/^(Sunbreak ·|SUNBREAK ·)/,/^Science and arts ·/],Xe=`
if(service<.001)discard;gl_FragColor.rgb*=service;gl_FragColor.a*=service;
`,Ze=`uniform float service;
`})),$e,et=e((()=>{$e=`// Multiple paths of firelight across the dark troughs. Compare a broken
// normal with the half vector to each nozzle, not a vertical screen stripe.
vec3 launchWater(vec3 p,vec3 eye,vec2 waves,float crest){
  vec3 ship=uBerth+vec3(0.,uHeight,0.);
  float behind=dot(normalize(ship.xz-cameraPosition.xz),normalize(-eye.xz));
  if(behind<.46||uGlow<.001)return vec3(0.);
  float gold=0.;
  float fleck=.58+.42*crest;
  for(int i=0;i<2;++i) {
    vec3 v=ship+vec3(.952,0.,-.305)*(float(i)*84.-42.)-p;
    float facing=abs(dot(normalize(v.xz),normalize(vec2(eye.z,-eye.x))));
    float w=facing*.93+.136*waves.x+.062*waves.y;
    float path=exp(-w*w*33.)*.24+exp(-w*w*407.)*1.24;
    float h=normalize(normalize(v)+eye).y;
    gold+=path*(.16+pow(max(0.,h),5.));
  }
  return vec3(1.,.395,.055)*uGlow*gold*fleck*(.87+.77*waves.y);
}
`}));function tt(){let e={value:new S},t={value:0},n={value:0},r={value:0},i={uBerth:e,uGlow:t,uHeight:n,uDark:r},a=new WeakSet;function o(e,t){if(!e?.isShaderMaterial||a.has(e))return;let n=t(e.fragmentShader);n!==e.fragmentShader&&(a.add(e),Object.assign(e.uniforms,i),e.fragmentShader=`uniform vec3 uBerth;
uniform float uGlow,uHeight,uDark;
`+n,e.needsUpdate=!0)}function s(e){let n=t=>e.getObjectByName(t)?.material;o(n(`bay`),e=>e.replace(`vec3 harbor(`,$e+`
vec3 harbor(`).replace(`return mix(color,vec3(.009,.073,.11),smoothstep(47.,260.,distanceToEye));`,`return mix(color,vec3(.009,.073,.11),smoothstep(47.,260.,distanceToEye))+launchWater(point,eye,gradient,crest);`)),o(n(`Storm ceiling`),e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
    vec3 bearing=normalize(uBerth-cameraPosition+vec3(0.,uHeight,0.));
    float alignment=max(0.,dot(d,bearing));
    float aureole=pow(alignment,6.)*.23+pow(alignment,21.)*.73;
    float copper=uGlow*(.19+cloud*.9)*(.17+veil)*aureole;
    color*=1.-uDark*.26;
    color+=vec3(1.07,.417,.079)*copper;
    gl_FragColor=vec4(color,1.);`)),o(n(`High over Elliott Bay`),e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
      vec3 launchRay=normalize(uBerth+vec3(0.,max(83.,uHeight),0.)-cameraPosition);
      float skyPulse=pow(max(0.,dot(d,launchRay)),22.);
      color=color*(1.-.22*uDark)+vec3(.61,.23,.062)*skyPulse*uGlow*(.22+.75*wisps);
      gl_FragColor=vec4(color,1.);`)),o(n(`Sound and moon path`),e=>e.replace(`color+=glints*`,`
      glints+=vec3(2.5,.92,.205)*pool(uBerth.xz,ripple,44.,253.)*uGlow;
      color+=glints*`));let r=n(`rain`);r?.uniforms.uGlow&&(r.uniforms.uGlow=t),e.traverse(e=>{e instanceof x&&e.material.fragmentShader===`// Shared by the districts, the air corridors and the view from the Needle.
// All dimensions are in metres unless expressed as fractions of a bay.
float hash(vec2 p) {
  vec3 v = fract(p.xyx*vec3(.1031,.103,.0973));
  v += dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}

// Estimate coverage of a thin strip instead of widening it in the distance.
float stripCoverage(float d, float radius, float pixel) {
  return clamp((radius-abs(d))/pixel+.5,0.,min(1.,2.*radius/pixel));
}

vec3 roofFinish(vec2 p, vec2 span, vec2 pixel, float seed, vec3 accent, bool roundPlan) {
  vec2 edge = min(p,span-p);
  float rim = min(edge.x,edge.y);
  if (roundPlan) rim = (.5-length(p/span-.5))*min(span.x,span.y);
  float width = max(pixel.x,pixel.y);
  float visible = 1.-smoothstep(.32,1.8,width);
  // Tar seams, patches of wet zinc and a clear path behind the parapet.
  vec2 sheet = p/vec2(1.35,5.2);
  float patchTone = hash(floor(sheet)+seed*114.);
  vec3 color = mix(vec3(.006,.015,.023),vec3(.023,.05,.067),seed);
  color *= .78+visible*(.48*patchTone-.2*stripCoverage(fract(sheet.x)-.5,.022,pixel.x/1.35));
  color += vec3(.046,.07,.079)*stripCoverage(rim-.47,.09,width);
  color += accent*(.083*exp(-2.*max(rim,0.)));
  if (width<1.8 && min(span.x,span.y)>8.) {
    vec2 hatch = abs(p-span*vec2(.33+.3*seed,.27));
    float frame = max(hatch.x-2.3,hatch.y-1.1);
    float vent = stripCoverage(fract(p.x/.46)-.5,.28,pixel.x/.46);
    color *= 1.-.76*visible*vent*(1.-smoothstep(-.2,.08,frame));
    color += vec3(.066,.088,.094)*visible*stripCoverage(frame,.08,width);
  }
  return color;
}

vec3 plantRoom(vec2 p, vec2 span, vec2 pixel, float seed, vec3 base) {
  float width=max(pixel.x,pixel.y);
  if (width>.8 || min(span.x,span.y)<.48) return base;
  float seam = stripCoverage(fract(p.x/1.6)-.5,.026,pixel.x/1.6);
  float vent = stripCoverage(fract(p.y/.24)-.5,.23,pixel.y/.24);
  float cap = stripCoverage(span.y-p.y-.09,.072,pixel.y);
  float stain = hash(vec2(floor(p.x*2.5),seed*67.));
  float ventPanel = step(1.2,span.y)*step(2.2,span.x);
  vec3 finish = base*(.84+.65*stain-.41*seam-.64*vent*ventPanel);
  finish += vec3(.059,.073,.077)*cap;
  return mix(finish,base,smoothstep(.19,.8,width));
}

// Trace the eye ray from the pane to the first wall, floor or ceiling.
// Offsets use fractions of a bay, so the narrow office bays get less depth.
vec3 roomInterior(vec2 uv, vec2 ray, vec2 aa, vec3 light, float room, float suite, bool flatPlan) {
  vec2 span = vec2(.5,.395);
  vec2 inverseRay = 1./max(abs(ray),vec2(.0001));
  vec2 exitTime = (span-sign(ray)*uv)*inverseRay;
  float travel = clamp(min(exitTime.x,exitTime.y),0.,1.);
  vec2 hit = uv+ray*travel;
  vec2 rear = uv+ray;
  float back = stripCoverage(rear.x,span.x,aa.x)*stripCoverage(rear.y,span.y,aa.y);

  // A pool of light falls across the back wall and fades towards the jamb.
  // Continue the cove around the corner when looking up from the pavement.
  float offset = (.11+.13*room)*sign(fract(5.7*room)-.5);
  vec2 falloff = (hit-vec2(offset,.15))*vec2(3.7,3.);
  float wash = 1./(1.+dot(falloff,falloff));
  float covePixel = aa.y+(1.-back)*aa.x*min(4.,abs(ray.y)*inverseRay.x);
  float cove = stripCoverage(hit.y-.277,.018,covePixel);
  float door = stripCoverage(rear.x+offset,.122,aa.x)*(1.-smoothstep(.147-aa.y,.147+aa.y,rear.y));
  float bounce = (.18+.82*back+.22*travel)*(.29+1.63*wash);
  bounce *= 1.-.63*door*back;
  bounce *= 1.-.74*smoothstep(.32,.39,-hit.y);
  bounce += .29*smoothstep(.095,.39,-hit.y);
  #ifndef MARKET_GLASS
    // Keep the side walls visible in the cooler districts beyond the market.
    bounce *= 1.+.82*(1.-back);
  #endif
  vec3 walls = light*(bounce+cove*(.43+1.06*wash));

  // Furniture is nearer the glass than the doorway. Its outline crosses
  // the pool of light independently as the passenger moves past the bay.
  vec2 front = uv+.43*ray;
  float counter = 1.-smoothstep(-.19-aa.y,-.19+aa.y,front.y);
  float chair = stripCoverage(front.x+offset,.167,aa.x)*(1.-smoothstep(-.11-aa.y,-.11+aa.y,front.y));
  vec3 inside = walls*(1.-.87*max(counter,chair));
  float x = front.x-offset;
  if (flatPlan) {
    float plan = fract(5.17*room+3.4*suite);
    if (plan<.37) {
      // Pendant on a cord, or a reading lamp on the side table.
      float pendant = step(.19,plan);
      float y = front.y-mix(-.046,.103,pendant);
      float stem = stripCoverage(x,.009,aa.x)*smoothstep(-aa.y,aa.y,mix(-y,y,pendant));
      float shade = stripCoverage(x,clamp(.082-.49*y,.05,.114),aa.x)*stripCoverage(y,.057,aa.y);
      inside *= 1.-.78*stem;
      inside += vec3(1.13,.58,.24)*shade*(.84-3.*y);
    } else if (plan<.69) {
      // An uneven row of books on a low shelf, with a framed picture
      // farther back. Lose the individual spines before they alias.
      float frame = stripCoverage(rear.x-offset,.156,aa.x)*stripCoverage(rear.y-.1,.103,aa.y)*back;
      float spine = floor(25.*x);
      float height = .052+.077*fract(.413*spine+room);
      float fine = 1.-smoothstep(.009,.045,aa.x);
      float books = stripCoverage(x,.156,aa.x)*(1.-smoothstep(-.19-aa.y,-.19+aa.y,front.y-mix(.08,height,fine)));
      inside *= (1.-frame*.73)*(1.-.81*books);
      inside += light*books*fine*.19*fract(spine*.63);
    } else {
      // A pair of gathered curtains, open by different amounts per flat.
      float edge = abs(front.x+.09*offset)-(.097+.5*(plan-.69))+.43*front.y*front.y;
      float folds = cos(edge*92.)*(1.-smoothstep(.012,.059,aa.x));
      float fabric = smoothstep(-aa.x,aa.x,edge);
      inside = mix(inside,light*(.16+.06*folds+.12*wash),fabric);
    }
  } else {
    float workstation = step(.24,fract(7.*room));
    float screen = workstation*stripCoverage(x,.194,aa.x)*stripCoverage(front.y+.072,.059,aa.y);
    float stand = workstation*stripCoverage(x,.027,aa.x)*stripCoverage(front.y+.156,.039,aa.y);
    inside *= 1.-.91*max(screen,stand);
    inside += vec3(.017,.18,.29)*screen*step(.5,fract(4.7*suite));
  }
  // At a steep angle the floor or a side wall can hide the entire desk.
  float visible = stripCoverage(front.x,span.x,aa.x)*stripCoverage(front.y,span.y,aa.y);
  return mix(walls,inside,visible);
}

vec3 facade(vec3 point, vec3 normal, vec3 gaze, vec2 p, vec2 span, vec2 pixel,
            float seed, bool curved, vec3 accent, vec3 base) {
  float edge = min(p.x,span.x-p.x);
  float top = span.y-p.y;
  // Keep the old brick stock down by the piers and below the newer towers.
  // Short glazed spans high off the street are the enclosed footbridges.
  bool brick = !curved && span.y>6. && span.y<42. && point.y+top<47. && seed>.16 && seed<.54;
  bool bronze = !brick && !curved && span.y>5. && seed<.31;
  bool flats = !brick && !curved && span.y>5. && seed>.66;
  vec2 bay = brick ? vec2(3.18,4.08) : bronze ? vec2(1.87,3.62) :
             flats ? vec2(3.24,3.02) : vec2(1.44+.27*seed,3.77);
  vec2 count = max(vec2(1.),floor(span/bay+.5));
  vec2 pitch = span/count;
  vec2 cell = p/pitch;
  vec2 tile = floor(cell);
  vec2 uv = fract(cell)-.5;
  vec2 d = abs(uv);
  vec2 aa = pixel/pitch;
  float footprint = max(aa.x,aa.y);
  float resolve = 1.-smoothstep(.24,.92,footprint);
  float detail = 1.-smoothstep(.053,.23,footprint);
  float width = max(pixel.x,pixel.y);

  vec3 color = base;
  if (brick) color += mix(vec3(.135,.035,.014),vec3(.139,.094,.064),smoothstep(.29,.5,seed));
  else if (bronze) color += vec3(.048,.026,.013);
  else if (flats) color += vec3(.021,.021,.024);
  else color += vec3(.002,.018,.032);

  // Occluded and sub-pixel rooms merge into a low, continuous glow.
  if (resolve>0.) {
    float room = hash(tile+seed*141.);
    float suite = hash(floor(tile/vec2(flats?1.:3.,1.))+seed*82.);
    float occupancy = smoothstep(.526,.815,.71*suite+.29*room);
    if(span.y<31.) occupancy=max(.075,smoothstep(.43,.81,.57*suite+.43*room));
    #ifdef MARKET_GLASS
      // Light whole office suites and leave dark storeys between shifts.
      float shift=hash(vec2(tile.y,seed*73.));
      float deskLight=.5*suite+.33*room+.17*shift;
      occupancy=mix(occupancy,smoothstep(.386,.74,deskLight),.9);
      float warm=(flats||brick) ? .894 : .74;
    #else
      float warm = flats ? .83 : brick ? .74 : bronze ? .6 : .36;
    #endif
    vec3 lamp = mix(vec3(.24,.64,.84),vec3(1.,.53,.19),step(1.-warm,hash(tile+seed*39.)));
    vec2 extent = bronze ? vec2(.279,.323) : flats ? vec2(.353,.309) : vec2(.462,.354);
    vec2 cut = 1.-smoothstep(extent-.53*aa,extent+.53*aa,d);
    float window = cut.x*cut.y;
    float sash = 1.;
    vec3 wall = color;
    if (brick) {
      // Deep paired jambs and a continuous round head, as at the Metropole.
      vec2 q = uv*pitch;
      float radius = min(.347*pitch.x,.32*pitch.y);
      float arch = max(length(vec2(q.x,max(q.y-.19,0.)))-radius,-q.y-.32*pitch.y);
      window = 1.-smoothstep(-.54*width,.54*width,arch);
      wall *= .68+.32*smoothstep(.015,.18,abs(arch));
      wall += vec3(.094,.044,.018)*stripCoverage(arch-.16,.062,width);
      wall += vec3(.071,.052,.036)*stripCoverage(q.y+.35*pitch.y,.09,pixel.y);
      sash -= .72*stripCoverage(q.y-.19,.051,pixel.y);
      if (width<.24) {
        vec2 course = p/vec2(.275,.104);
        course.x += .5*mod(floor(course.y),2.);
        float wear = hash(floor(course)+seed*69.);
        vec2 joint=abs(fract(course)-.5);
        float grout=max(stripCoverage(joint.x-.5,.023,pixel.x/.275),stripCoverage(joint.y-.5,.053,pixel.y/.104));
        float rain=hash(vec2(floor(p.x*8.),seed*9.));
        wall *= 1.+((wear-.5)*.61+(rain-.5)*.25)*(1.-smoothstep(.06,.24,width));
        wall += vec3(.093,.082,.065)*grout*(1.-smoothstep(.028,.134,width));
      }
    } else if (bronze) {
      // Warm fluted piers, with progressively shorter lamps at the setbacks.
      float flute = stripCoverage(d.x-.396,.048,aa.x);
      float height = 3.+2.3*min(5.,floor(edge/pitch.x));
      wall += vec3(.069,.034,.012)*flute;
      wall += vec3(.57,.22,.055)*flute*(1.-smoothstep(height-2.,height,top));
    } else if (flats) {
      float sill = stripCoverage(uv.y+.313,.032,aa.y);
      wall += vec3(.055,.068,.080)*sill;
      if (detail>0.) {
        float drip = hash(vec2(floor(p.x*6.),tile.y+seed));
        float stain = smoothstep(.12,.49,-uv.y)*(.9+.21*drip);
        wall *= 1.-detail*(.52*stripCoverage(uv.y+.389,.046,aa.y)+.21*stain);
        wall += vec3(.031,.036,.043)*detail*stripCoverage(d.x-.394,.009,aa.x);
      }
      wall *= 1.-.46*stripCoverage(d.x-.452,.048,aa.x);
      sash -= .67*stripCoverage(uv.x-.12,.017,aa.x);
    } else {
      // Curtain wall. Group the glass into bays between deeper structural fins.
      float spine = stripCoverage(fract(cell.x*.25)-.5,.024,aa.x*.25);
      wall *= 1.-.63*spine;
      wall += vec3(.044,.087,.103)*detail*spine*stripCoverage(uv.x+.483,.016,aa.x);
      wall += vec3(.036,.092,.121)*stripCoverage(uv.y+.382,.022,aa.y);
      if (count.y>13. && mod(tile.y,10.)<1.) {
        occupancy *= .07;
        wall += vec3(.014,.017,.019);
      }
    }

    vec3 reflected = reflect(gaze,normal);
    float grazing = 1.-abs(dot(gaze,normal));
    float sky = .5+.5*cos(17.*reflected.x+7.*reflected.z+seed*23.+point.y*.018);
    vec3 glass = vec3(.003,.013,.024)+vec3(.019,.092,.126)*sky*sky*(.29+.71*grazing);
    if(detail>0. && !curved){
      float reflection=sin(9.*reflected.x+12.*reflected.z+seed*26.+point.y*.05);
      float reflectedSign=exp(-abs(reflection)*6.)*smoothstep(.22,.62,grazing);
      glass+=accent*reflectedSign*(.049+.1*sky);
      float seal=stripCoverage(d.y-.3,.009,aa.y);
      glass+=vec3(.025,.043,.055)*seal;
    }
    vec3 lit = lamp*(.31+.61*room);
    if (detail>0.) {
      float shade = smoothstep(.34-.45*room-aa.y,.37-.45*room+aa.y,uv.y)*step(.56,suite);
      if (flats) {
        float slat = stripCoverage(fract(18.*uv.y)-.5,.13,18.*aa.y);
        shade *= 1.-.44*slat*(1.-smoothstep(.012,.046,aa.y));
      }
      if (occupancy>0. && window>0.) {
        vec2 tangent = vec2(dot(gaze,vec3(normal.z,0.,-normal.x)),gaze.y);
        float depth = min(1.95,.91*pitch.x);
        vec2 ray = tangent*depth/(pitch*max(.24,abs(dot(normal,gaze))));
        vec3 inside = roomInterior(uv,ray,aa,lit,room,suite,flats);
        float rail = stripCoverage(uv.x,.037/pitch.x,aa.x);
        inside *= (1.-.63*shade)*(1.-.32*rail);
        #ifdef MARKET_GLASS
          float transom = stripCoverage(uv.y-.24,.019,aa.y);
          float line = stripCoverage(uv.x+.129,.014,aa.x);
          inside *= (1.-.84*max(transom,line))*(1.21+.42*room);
        #endif
        lit = mix(lit,inside,detail);
      }
      glass += vec3(.014,.018,.022)*shade*detail;
    }
    float transmission = brick ? .96 : bronze ? .86 : flats ? .82 : .54;
    #ifdef MARKET_GLASS
      glass*=.53;
      wall*=.6;
      transmission*=.86;
    #endif
    glass += lit*occupancy*sash*transmission;
    vec3 night = mix(wall,glass,window);
    color = mix(color+vec3(.026,.021,.017),night,resolve);
  } else color += vec3(.026,.021,.017);
  color += accent*(.52*exp(-3.3*top)+.077*exp(-.27*top));
  if (!brick && seed>.43)
    color += accent*(.09*exp(-edge*.91)+.27*stripCoverage(edge-.22,.12,pixel.x));
  return color;
}

#ifndef SUMMIT
varying vec3 world;
varying vec3 side;
varying vec2 meters;
varying vec2 size;
flat varying vec3 ink;
uniform float seconds;
uniform float mist;
uniform float campus;
#ifdef MARKET_GLASS
uniform float districtY;
#endif

void main(){
  vec3 ray = world-cameraPosition;
  float dist = length(ray);
  float alt = max(0.,ray.y/dist);
  float facing = .5+.5*dot(side,vec3(-.84,.28,.46));
  vec3 accent = mix(vec3(.04,.64,.75),vec3(.96,.23,.06),step(.69,ink.y));
  if(ink.y<.24) accent=vec3(.52,.26,.84);
  if(ink.y>.87) accent=vec3(1.,.59,.21);
  vec2 pixel = max(fwidth(meters),vec2(.002));
  vec3 color = vec3(.005,.014,.027)*(.35+1.25*facing);
  bool curved = ink.r>.05 && ink.r<.2;
  if (side.y>.75 && min(size.x,size.y)>2.) {
    color = roofFinish(meters,size,pixel,ink.b,accent,curved);
    if (ink.r>.75) {
      vec2 inset = min(meters,size-meters);
      color += accent*.42*stripCoverage(min(inset.x,inset.y),.24,max(pixel.x,pixel.y));
    }
  } else if (ink.r>.75) {
    color=accent*(.75+.25*sin(seconds*1.7+ink.b*30.));
  } else if (abs(side.y)<.5) {
    if (ink.r<.25)
      color = facade(world,side,ray/dist,meters,size,pixel,ink.b,curved,accent,color);
    else color = plantRoom(meters,size,pixel,ink.b,color);
  }
  float air=1.-exp(-dist*.0029);
  // Keep the depth cue behind the first row of buildings. At window
  // distance the visitor needs to see the brick, glass and occupied rooms.
  float low=exp(-max(world.y,0.)*.023)*smoothstep(6.,105.,dist);
  vec3 fog=mix(vec3(.003,.012,.029),vec3(.014,.175,.227),exp(-alt*2.8));
  if(campus>.5&&cameraPosition.y>45.)
    color=pow(max(vec3(0.),color),vec3(1.+.18*smoothstep(45.,148.,cameraPosition.y)));
  #ifdef MARKET_GLASS
    // Keep the nearby office faces in silhouette. Let the street mist
    // pool between buildings and the more distant towers disappear in it.
    float height=max(0.,world.y-districtY);
    low=exp(-height*.069)*smoothstep(20.,124.,dist);
    vec3 marine=mix(vec3(.002,.016,.032),vec3(.016,.115,.162),exp(-alt*3.2));
    color=mix(color,marine,mist*clamp(air*.61+low*.81+smoothstep(120.,270.,dist)*.52,0.,1.));
  #else
    color=mix(color,fog,mist*(air*.88+low*.7*(1.-air*.88))*(1.-.85*campus*smoothstep(39.,150.,cameraPosition.y)));
  #endif
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
#endif
`&&o(e.material,e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
    float row=fract(dot(floor(world.xz*.037),vec2(.44,.31)));
    float outage=smoothstep(.05+.51*row,.48+.51*row,uDark);
    float facingBay=max(0.,dot(side,normalize(uBerth-world)));
    color=color*(1.-outage*.74)+vec3(.27,.089,.011)*facingBay*uGlow;
    gl_FragColor=vec4(color,1.);`))})}return{attach:s,update(i,a){e.value.copy(i),n.value=a.height,t.value=a.light,r.value=a.blackout}}}var nt=e((()=>{ae(),w(),et()}));function rt(e){return-ut*Math.max(0,Math.min(1,(e-4)/22))}function it(e,t){return e===`hill`?139.4-t:-11-t}function at(e){return e===`hill`?pt:mt}function ot(e,t){return e===`hill`?30-t:t}function st(e,t,n){return e?t:t>0||t<-4?-1/0:-Math.hypot(t,2.8*Math.max(0,Math.abs(n)-X))}function ct(e,t){return e===`hill`?t.z>dt:t.z<ft}function lt(e,t,n,r,i){let a=e===`hill`,o=a?0:-7;return!t&&(ct(e,n)||!ct(e,{x:r,z:i})||n.x<o-1.46||n.x>o+1.46)?!1:(n.x=Math.max(o-X,Math.min(o+X,r)),n.z=a?Math.min(135.6,i):Math.max(-41+Z,i),!0)}var ut,X,Z,dt,ft,pt,mt,ht=e((()=>{he(),ut=12-D-8,X=1.46,Z=3.8,dt=102.3,ft=-10.44,pt=[0,8+ut,139.4],mt=[-7,-D,-11]}));function gt(e){let t=e.createGain();t.connect(e.destination);let n=e.createGain();n.gain.value=0;let r=e.createBiquadFilter();r.type=`lowpass`,r.connect(n).connect(e.destination);let i;function a(){let t=16e3,n=e.createBuffer(2,t*5,t);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let t=0;t<r.length;t++){let n=Math.random()-.5;i+=.016*(n-i),r[t]=(i*2.75+.21*n)*(.83+.17*Math.cos(2*Math.PI*t/r.length+e))}for(let e=0;e<28;e++){let e=Math.floor(Math.random()*r.length),n=(720+Math.random()*760)*2*Math.PI/t;for(let t=0;t<1100;t++)r[(e+t)%r.length]+=.11*Math.sin(t*n)*Math.exp(-t/194)}}let i=e.createBufferSource();return i.buffer=n,i.loop=!0,i.connect(r),i.start(),i}let o=0;function s(s=0){if(s=Math.max(0,Math.min(30,s)),s===o)return;o=s;let c=Math.min(1,s/Z,(30-s)/Z);c>0?i??=a():(i?.stop(),i=void 0),t.gain.setTargetAtTime(1-c,e.currentTime,.085),n.gain.setTargetAtTime(.4*c,e.currentTime,.085),r.frequency.setTargetAtTime(2440-1620*s/30,e.currentTime,.12)}return{outside:t,update:s}}var _t=e((()=>{ht()}));function vt(e){let t;return{start(n,r=n.destination){t?.dispose(),t=void 0;let i=e(n,r);return t=i,{dispose(){t===i&&(t=void 0,i.dispose())}}},update(...e){t?.update(...e)},reset(){t?.reset()}}}function yt(e,t){let n=document.querySelector(`#sound`),r,i,a,o;function s(e){t(e?i:void 0),n.setAttribute(`aria-pressed`,String(e)),n.title=e?`Mute sound`:`Enable sound`,n.setAttribute(`aria-label`,n.title)}n.hidden=!0,s(!1);let c=new AbortController;try{let e=new URLSearchParams(location.search).get(`from`),t=sessionStorage.getItem(`walkSound`);sessionStorage.removeItem(`walkSound`);let r=performance.getEntriesByType(`navigation`)[0];if(t&&t===e&&r?.type===`navigate`){let e={signal:c.signal,capture:!0},t=()=>{n.hidden||document.hidden||i||document.querySelector(`dialog[open]`)||n.click()};window.addEventListener(`pointerup`,e=>{e.isTrusted&&e.button===0&&e.target instanceof Element&&e.target.closest(`#scene, #stick`)&&t()},e),window.addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||e.isTrusted&&/^(Key[WASD]|Arrow(Up|Down|Right|Left))$/.test(e.code)&&t()},e)}}catch{}function l(){c.abort();let e=i;i=void 0,o?.update(),o=void 0,a?.dispose(),a=void 0,e&&e.state!==`closed`&&e.close(),s(!1)}return document.addEventListener(`visibilitychange`,()=>{document.hidden&&l()}),n.onclick=async()=>{if(c.abort(),i)return l();if(!r||document.hidden)return;let t;try{if(t=new AudioContext,i=t,await t.resume(),i!==t)return;o=gt(i),a=r(i,o.outside),s(!0),e()}catch{i===t&&l()}},{passage(e){o?.update(e)},attach(t){if(t!==r&&(r=t,n.hidden=typeof AudioContext>`u`,i&&a&&o)){a.dispose(),a=void 0;try{a=r(i,o.outside),e()}catch{l()}}}}}var bt=e((()=>{_t()})),xt,St=e((()=>{xt=`/world/assets/departures-tcFvKQhC.mp3`}));function Ct(e,t){Q.has(e)!==t&&(t?Q.add(e):Q.delete(e),$.get(e)?.(t))}function wt(e,t,n,r){let i=!!r,a=i?24:20,o,s,c=i,l=e.currentTime+a,u=0;function d(t){s=void 0,t>e.currentTime||(u=6-u,l=t+(u?90:100))}function f(){if(n.aborted||!o||s||Q.has(e))return;let i=c?Math.max(l,e.currentTime):e.currentTime;if(r){let e=r();i>e-7&&i<e+4&&(i=e+4)}let a=e.createBufferSource();a.buffer=o;let p=e.createGain();a.connect(p);for(let e of t)p.connect(e);s={source:a,gain:p.gain,when:i},a.onended=()=>{s?.source===a&&(d(i),c&&f())},a.start(i,u,5.6)}function p(){if(!s)return;let{source:t,gain:n,when:r}=s,i=e.currentTime;i>=r&&n.setTargetAtTime(0,i,.008),t.stop(i<r?i:i+.04),d(r)}function m(t){t?p():(l=e.currentTime+a,c&&f())}return $.set(e,m),n.addEventListener(`abort`,()=>{$.get(e)===m&&$.delete(e)},{once:!0}),Tt(e,n,xt,e=>{o=e,c&&f()}),{get next(){return Q.has(e)?1/0:s?.when??l},update(t){if(c=t<0)return f();s&&(t<4||s.when>e.currentTime)&&p(),t>=4.1&&t<=4.3&&e.currentTime>=l-4&&f()},reset(){c=i,p(),l=e.currentTime+a,u=0,c&&f()}}}async function Tt(e,t,n,r){try{let i=await fetch(n,{signal:t});if(!i.ok)return;let a=await e.decodeAudioData(await i.arrayBuffer());!t.aborted&&e.state!==`closed`&&r(a)}catch{}}var Q,$,Et=e((()=>{St(),Q=new WeakSet,$=new WeakMap})),Dt,Ot=e((()=>{Dt=`/world/assets/civic-Bk_M5DHC.mp3`}));function kt(e,t,n,r,i){let a=i-r,o=0;for(;o+1<t.length&&t[o+1][0]<=a;)o++;let[s,c]=t[o],l=c;if(a>s&&o+1<t.length){let[e,n]=t[o+1];l+=(n-l)*((a-s)/(e-s))}for(e.setValueAtTime(l*n,Math.max(i,r+s)),o++;o<t.length;o++)e.linearRampToValueAtTime(t[o][1]*n,r+t[o][0])}function At(e){let t=e.createBuffer(1,23537,11025),n=t.getChannelData(0),r=2099;for(let e=0;e<n.length;e++)r=Math.imul(r,1664525)+0x3c6ef35f|0,n[e]=r/0x80000000;return t}function jt(e,t,n,r,i){let a=e.currentTime,o=a-n,s=new Set,c=e.createGain();c.gain.value=0,c.gain.setTargetAtTime(1,a,.008),c.connect(t);let l=e.createBiquadFilter();l.type=`lowpass`,l.Q.value=-3,l.connect(c);let u,d,f=!1,p=!1;function m(e){s.add(e),e.onended=()=>{e.disconnect(),s.delete(e),p&&!s.size&&c.disconnect()}}function h(t,n,r,i,s,c){let u=o+s,d=u+r[r.length-1][0];if(d<=a)return;let f=e.createOscillator(),p=e.createGain(),h=e.createStereoPanner();h.pan.value=i,c?kt(f.frequency,c,t,u,a):f.frequency.value=t,kt(p.gain,r,n,u,a),f.connect(p).connect(h).connect(l),m(f),f.start(Math.max(a,u+r[0][0])),f.stop(d)}let g=i?.031:.054;for(let[e,t]of[[0,587.33],[.47,739.99],[1.02,880]])h(t,g,It,-.08,r+e),h(t*2.013,g*.23,Lt,.14,r+e);if(i){let t=(e,t,n)=>h(e,t,Nt,n,0,Pt);t(1,.079,-.17),t(1.014,.035,.22),t(2.002,.045,-.04),t(2.997,.026,.31),t(5.006,.014,-.38);let r=e.createBufferSource();r.buffer=i,r.loop=!0;function s(t,n,i){let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=t,s.Q.value=n;let c=e.createGain();return kt(c.gain,Ft,i,o,a),r.connect(s).connect(c),c}s(138,.76,.23).connect(l),s(624,1.12,.045).connect(l),u=e.createGain(),s(1246,28,.083).connect(u).connect(c),m(r),r.start(Math.max(a,o-34),Math.max(0,n+34)%i.duration),r.stop(o+52)}return{cue:r,midnight:o,update(t,n){let a=e.currentTime;if(d!==t&&(d=t,l.frequency.setTargetAtTime(d?1480:6900,a,.105),u?.gain.setTargetAtTime(+!!d,a,.09)),i||!n||f)return;f=!0;let s=o+r+3,p=Math.max(0,a-s),h=(r<0?0:7)+p,g=Math.min(6.65-p,n.duration-h);if(g<=0)return;let _=e.createBufferSource(),v=e.createGain();v.gain.value=0,v.gain.setTargetAtTime(.49,a,.009),_.buffer=n,_.connect(v).connect(c),m(_),_.start(Math.max(a,s),h,g)},stop(t=!1){p=!0;let n=e.currentTime;t||!s.size?c.disconnect():c.gain.setTargetAtTime(0,n,.003);for(let e of s)e.stop(t?n:n+.015)}}}function Mt(e){let t=new AbortController,n=e.createGain();n.connect(e.destination);let r,i,a,o=!1,s=-1/0;function c(){o=!0,Tt(e,t.signal,Dt,e=>{a=e})}return{update(l,u,d){if(t.signal.aborted)return;let f;u&&(!o&&(l>=-130&&l<-110||l>=50&&l<70)&&c(),l>=-121&&l<-110&&(f=-120),l>=-35&&l<52&&(f=-7),l>=59&&l<70&&(f=60));let p=e.currentTime-l;r&&(r.cue!==f||l<s||Math.abs(p-r.midnight)>.18)&&(r.stop(),r=void 0),s=l,f!==void 0&&(r||=(f===-7&&(i??=At(e)),jt(e,n,l,f,f===-7?i:void 0)),r.update(d,a))},dispose(){t.signal.aborted||(t.abort(),n.disconnect(),r?.stop(!0),r=void 0,i=void 0,a=void 0)}}}var Nt,Pt,Ft,It,Lt,Rt=e((()=>{Et(),Ot(),Nt=[[-34,0],[-14,.14],[-4,.31],[-.7,.18],[1.6,.78],[6,1],[11,.79],[17,.89],[27,.48],[37,.14],[46,0],[52,0]],Pt=[[-34,36.71],[-5,43.6],[0,41.2],[3,49],[10,55.2],[17,61.7],[23,59.4],[31,49.2],[46,41.2],[52,41.2]],Ft=[[-34,0],[-1,.045],[1.8,.19],[3.3,1],[6,.54],[9,.8],[17,.45],[21,.63],[36,.25],[52,0]],It=[[0,0],[.023,1],[.14,.65],[.44,.24],[.96,.056],[1.85,0]],Lt=[[0,0],[.012,1],[.08,.62],[.22,.19],[.66,0]]}));export{pe as $,we as A,ve as B,Ke as C,Ee as D,I as E,F,oe as G,A as H,xe as I,ue as J,fe as K,Ce as L,N as M,P as N,Oe as O,M as P,O as Q,ye as R,Qe as S,Ue as T,j as U,_e as V,D as W,ce as X,le as Y,de as Z,ct as _,Tt as a,nt as b,bt as c,st as d,k as et,ot as f,lt as g,ht as h,Et as i,Te as j,Se as k,yt as l,rt as m,Mt as n,ae as nt,Ct as o,Z as p,he as q,wt as r,ie as rt,vt as s,Rt as t,me as tt,at as u,dt as v,We as w,tt as x,it as y,be as z};