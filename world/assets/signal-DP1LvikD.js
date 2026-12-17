import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{n as t,t as n}from"./noise-9lf8yUU9.js";import{Et as r,F as i,M as a,Ot as o,Rt as s,V as c,Wt as l,Y as u,Zt as d,_ as f,a as p,at as m,c as h,ct as g,en as _,f as v,k as y,lt as b,q as x,qt as S,r as C,tn as w,u as ee,ut as te,zt as ne}from"./three-BBSJ8Kjo.js";import{d as T,p as re}from"./entrance-B5YnoIdS.js";var ie,ae=e((()=>{ie=`// Shared by the districts, the air corridors and the view from the Needle.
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
    float warm = flats ? .83 : brick ? .74 : bronze ? .6 : .36;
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
      wall *= 1.-.46*stripCoverage(d.x-.452,.048,aa.x);
      sash -= .67*stripCoverage(uv.x-.12,.017,aa.x);
    } else {
      // Curtain wall. Group the glass into bays between deeper structural fins.
      float spine = stripCoverage(fract(cell.x*.25)-.5,.024,aa.x*.25);
      wall *= 1.-.63*spine;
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
    float lit = (.31+.61*room)*sash;
    if (detail>0.) {
      vec2 inset = uv+vec2(dot(gaze,vec3(normal.z,0.,-normal.x)),gaze.y)*vec2(.63,.82)/pitch;
      float jamb = smoothstep(.29,.4,abs(inset.x));
      float shade = smoothstep(.34-.45*room,.37-.45*room,uv.y)*step(.56,suite);
      if (flats) {
        float slat = stripCoverage(fract(18.*uv.y)-.5,.13,18.*aa.y);
        shade *= 1.-.44*slat*(1.-smoothstep(.012,.046,aa.y));
      }
      float ceiling = stripCoverage(inset.y-.17,.017,aa.y);
      float rail = stripCoverage(uv.x,.037/pitch.x,aa.x);
      float desk = 1.-smoothstep(-.17,-.085,inset.y);
      float curtain = flats ? smoothstep(.09+.21*room,.16+.21*room,abs(inset.x)) : 0.;
      lit *= 1.-detail*(.43*jamb+.26*desk+.25*curtain);
      lit *= 1.-detail*(.63*shade+.32*rail);
      lit += .26*ceiling*detail*(1.-shade);
      // Some rooms have a reading light or monitor and some are dark.
      // Move the inner silhouette against the frame as the train passes.
      if(footprint<.052 && room>.51) {
        vec2 lampPoint=inset-vec2(.242*sin(46.*room),-.079);
        vec2 size=room>.78?vec2(.066,.121):vec2(.129,.06);
        float nearDesk=1.-smoothstep(.99,1.26,max(abs(lampPoint.x/size.x),abs(lampPoint.y/size.y)));
        vec3 bulb=room>.78?vec3(.83,.41,.123):vec3(.026,.174,.246);
        glass+=bulb*nearDesk*(1.-shade)*(1.-smoothstep(.025,.052,footprint));
      }
      glass += vec3(.014,.018,.022)*shade*detail;
    }
    float transmission = brick ? .96 : bronze ? .86 : flats ? .82 : .54;
    glass += lamp*occupancy*lit*transmission;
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
  color=mix(color,fog,mist*(air*.88+low*.7*(1.-air*.88))*(1.-.85*campus*smoothstep(39.,150.,cameraPosition.y)));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
#endif
`})),E,D=e((()=>{C(),E=class{lamps=[];add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new s({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `}),n=new c(new r(2,2),t,this.lamps.length),i=new g,a=new f;this.lamps.forEach(([e,t,r,o,s,c],l)=>{n.setMatrixAt(l,i.makeScale(s*c,s,1).setPosition(e,t,r)),n.setColorAt(l,a.setHex(o))}),e.add(n)}}}));function oe(e,t){let n=new Set;function r(e){e instanceof S&&!e.isRenderTargetTexture&&n.add(e)}e.traverse(e=>{if(!t&&(e instanceof c||e instanceof p)&&n.add(e),e instanceof b||e instanceof o||e instanceof u){(t||!(e instanceof p))&&n.add(e.geometry);for(let t of[e.material].flat())if(!n.has(t)&&(n.add(t),Object.values(t).forEach(r),t instanceof s))for(let e of Object.values(t.uniforms))r(e.value)}});for(let e of n)e.dispose(),!t&&e instanceof v&&e.image instanceof HTMLCanvasElement&&(e.image.width=0,e.image.height=0)}function se(e){oe(e,!0)}function ce(e){oe(e,!1),e.clear()}var le=e((()=>{C()}));function ue(e){let t=Math.floor(e+86400)%86400;return[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function de(e){return e<-124?`Before the signal`:e<-60?`Harbor signal`:e<-12?`Airspace closed`:e<0?`Final count`:e<22?`Liftoff`:e<60?`In the clouds`:`All clear`}function fe(e){return e>=-120&&e<-117?`Three chimes sound across the harbor.`:e>=-117&&e<-110?`Attention, Seattle residents. Please direct your attention toward Elliott Bay.`:e>=-60&&e<-53?`City FM  /  All flights are holding over downtown.`:e>=-10&&e<-4?`City FM  /  Cascadia is cleared for departure.`:e>=60&&e<63?`Three chimes sound across the harbor.`:e>=63&&e<71?`Thank you for your cooperation. Those remaining on Earth may resume normal activities.`:``}function pe(e,t=!1,n=O,r=74){let i=e=>Number.isFinite(e)?k(e,n,r):-9,a=i(e),o=t&&a<r,s=performance.now();function c(e=performance.now()){if(!o)return a;let t=a+Math.max(0,e-s)/1e3;return t>=r?(a=r,o=!1,r):t}function l(e,t=!1){a=i(e),s=performance.now(),o=t&&a<r}return{time:c,seek:l,get playing(){return o},pause:()=>l(c()),resume:()=>l(a===r?-9:a,!0)}}var me,O,k,A,j=e((()=>{me=-720,O=-124,k=(e,t,n)=>Math.max(t,Math.min(n,e)),A=(e,t,n)=>{let r=k((n-e)/(t-e),0,1);return r*r*(3-2*r)}}));function he(e){let t=Math.max(e,0),n=7.8+.232*t**2+9e-4*t**3,r=A(-11,-1.25,e),i=A(-2.3,1.6,e);return{height:n,power:r,burn:i,drive:(.22*r+.78*i)*(1-A(25,37,e)),blackout:A(-60,-36,e)*(1-A(60,71,e)),light:(.13*r+.87*i)*(.68+.32*Math.exp(-(((e-3)*.25)**2)))*(1-A(18,43,e))}}var M,ge,_e=e((()=>{j(),M={x:-94,y:0,z:-238,yaw:.31},ge=[[-42,-13],[-42,13],[42,-13],[42,13]]})),ve,ye=e((()=>{ve=`varying vec3 p;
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
`}));function N(e,t,n,r,i,o,s,c=o,l=s){let u=[],d=[];for(let[e,[t,n]]of G.entries()){u.push(t*o,r,n*s,t*c,i,n*l);let a=e*2,f=(a+2)%(G.length*2);d.push(a,a+1,f+1,a,f+1,f),e>0&&f!==0&&d.push(0,a,f,1,f+1,a+1)}let f=new ee;f.setAttribute(`position`,new a(u,3)),f.setIndex(d);let p=f.toNonIndexed();p.computeVertexNormals(),e.shape(p,t,n,0,0)}function be(e,t,n){let i=[7356708,0xffbd67,0xc36526,0xffedab,0xcf783d,0xffcd79,3429744,0xfdab47,3153175,0xed914b,0xffdda1],a=new r;function o(r,o,s,c,l=!1){N(e,F,r,o,o+2.9,s,c),N(e,R,r,o,o+.43,s+.45,c+.48),N(e,L,r,o+2.59,o+3.16,s+.91,c+.78,s+.64,c+.46),l&&N(t,V,r,o+2.68,o+2.96,s+.97,c+.81);for(let[e,[u,d]]of G.entries()){let[f,p]=G[(e+1)%G.length],m=(f-u)*s,h=(p-d)*c,g=Math.hypot(m,h),_=Math.max(1,Math.round(g/(l?3.75:2.64))),v=g/_,y=h/g,b=-m/g,x=a.clone().rotateY(Math.atan2(y,b));for(let a=0;a<_;a++){let f=Math.floor((e+7)*17+o*7+a*7.31),p=(a+.5)/_,g=r+u*s+p*m,S=d*c+p*h,C=l?[V,2253712,0xa7e9f3,H][f%4]:i[f%i.length],w=l?1.61:f%7==2?.92:1.46;t.shape(x,C,g+y*.081,o+2.24-w/2,S+b*.081,v*.83,w,v*.83),!l&&f%5==0&&t.shape(x,3484198,g+y*.113,o+1.17,S+b*.113,.34,.92,.34),a%4==1&&C!==3153175&&n.add(g+y*.27,o+1.64,S+b*.27,l?1607318:9518610,3.39,1.67)}}}o(0,11.8,55,16.6),o(0,14.96,52,15.9),o(0,18.12,37,13.2);for(let r of[-1,1]){let i=r*41;N(e,P,i,18.12,22.42,7.6,8.2,5.8,6.7),N(e,L,i,20.8,22.51,6.62,7.53,9.28,10.75),o(i,22.51,9.2,10.78,!0),N(e,P,i,25.67,26.72,8.93,10.2,6.5,7.18);for(let a of[-1,1])e.box(L,i,27.14,a*4.1,6,.86,1.5),e.tube(I,i-3*r,28.23,a*4.1,.21,2.11),t.box(B,i-3*r,29.42,a*4.1,.49,.4,.49),n.add(i-3*r,29.53,a*4.1,B,2.75);e.shape(new l(2.15,14,8),L,i+r*1.1,26.34,0,1,.92,1)}}function xe(e,t,n){N(e,P,0,2.18,4.19,45,9,59,16.3),N(e,I,0,4.19,6.72,59,16.3,66,20),N(e,F,0,6.72,7.47,66.56,20.41),N(e,R,0,7.47,8.52,66.12,20,67,20.65),N(t,2929848,0,8.52,8.79,67,20.65),N(e,P,0,8.79,11.17,47,13.92),N(e,I,0,11.17,11.8,56,17.1);for(let r of[-1,1]){for(let n=-7;n<=7;n++){let i=n*5.65;e.box(n%4==0?z:L,i,9.96,r*16.46,.61,2.87,1.06,-Math.sign(n)*.44),t.box(n%5==0?5913906:B,i,10.16,r*14,4.71,1.46,.24),e.box(I,i,6.17,r*19.4,4.98,.89,.97),n%2==0&&t.box(H,i,7.04,r*20.43,1.1,.38,.21),e.box(I,i,2.18,r*7,4.67,.73,3.49)}e.box(I,r*62,9.3,0,3.73,1.04,16.4),e.box(z,r*64,9.28,0,.54,1.09,17.24);for(let i of[-1,1]){e.box(L,r*57,10.21,11.4*i,7.1,3.14,2.42,.23*r),e.box(P,r*58,11.68,11.4*i,5.89,.67,2.89),t.box(B,r*58,12.14,11.4*i,4.57,.32,1.21);let a=r<0?V:0xff3921;t.box(a,r*66.71,8.24,7.02*i,.64,.62,1.46),n.add(r*67.1,8.29,7.02*i,a,4.9),e.box(P,r*27.4,6.63,i*19.92,9.6,3.3,1.62);for(let n of[-3.27,0,3.27])e.box(z,r*27.4+n,6.84,i*20.72,1.45,3.46,.59,r*.29),t.box(B,r*27.4+n,6.92,i*21.04,.52,1.91,.12,r*.29);for(let t of[-1.55,1.55])e.box(I,r*25+t,15.43,i*16.67,1.95,7.7,1.89,r*.24),e.box(L,r*25+t,15.46,i*17.68,.79,7.71,.23,r*.24)}e.box(I,0,3.21,r*13.05,62,2.16,3.8),e.box(z,0,2.68,r*14.69,60,.86,.86),t.box(B,0,2.03,r*13.12,51,.27,.39);for(let n=-5;n<=5;n++)e.box(P,n*5.3,3.09,r*13.58,.81,2.43,4.18),t.box(H,n*5.3,1.82,r*14.19,.48,.21,.51)}e.box(F,0,1.73,0,85,1.24,9.42);for(let n=-10;n<=10;n++)e.box(I,n*3.97,1.26,0,2.39,.75,8.18),t.box(n%4==0?V:3429475,n*3.97,.83,0,.45,.2,4.68)}function Se(e,t,n,r){N(e,I,0,21.26,22.5,29,8.8,25,7.2),N(e,F,0,22.5,23.02,24,6.2);for(let n=-7;n<=7;n++)e.box(R,n*3.1,23.09,0,2.86,.26,11.8),t.box(0xa36f4a,n*3.1,23.25,0,.36,.15,10.06);function i(t,n,r,i){let a=new ne(i.map(([e,t])=>new _(e,t))),o=new y(a,{depth:r,bevelEnabled:!1});e.shape(o,t,0,0,n-r*.5)}for(let n of[-1,1]){let a=n*8.24;e.box(I,9,21.97,a,24,1.65,4.9),i(P,a,3.87,[[-3,22.6],[7,26.7],[13.8,34.4],[19.3,34.4],[16.7,22.6]]),i(z,a,3.96,[[2,22.6],[15.2,34.5],[18.3,34.5],[10.1,22.6]]),i(L,a,3.81,[[18.27,22.6],[20.4,31.47],[22.1,30.86],[21,22.6]]),t.box(V,16.52,34.62,a,5.64,.47,3.98),t.box(H,12.76,28.55,a+n*2.07,.4,11.2,.22,-.6),r.add(16.5,34.93,a,3134709,4.26,1.55),e.box(P,-13,22.35,a,12,2.03,5.17);for(let t=0;t<5;t++)e.box(L,-17+t*2,23.63,a,.68,.76,4.14,-.28);for(let r=-4;r<=4;r++){let i=r*6.8;e.box(I,i,21.43,n*12.04,6.43,.39,1.59),t.box(B,i,21.69,n*12.04,1.72,.21,.64)}}e.tube(P,-16,25.49,0,2.13,4.75),e.tube(L,-16,31.2,0,.38,8.2),e.tube(I,-16,30.92,0,1.04,1.98),e.box(L,-16,32.03,0,8.43,.38,.69),e.box(I,-16,34.68,0,4.31,.43,.76),n.tube(16724e3,-16,35.73,0,.84,1.19)}function Ce(e,t){function n(e){return new x(e.map(([e,t])=>new _(e,t)),32)}let r=n([[6.61,1.07],[6.58,1.92],[7.63,3.61],[7.63,5.86],[6.7,7.48],[0,7.48]]),i=n([[4.57,.41],[5.24,0],[5.94,0],[6.61,.43],[6.61,1.07]]),a=n([[7.18,2.82],[7.58,3.38]]),o=n([[0,1.76],[3.37,1.76],[4.57,.41]]),s=n([[7.63,4.04],[7.89,4.3],[7.89,5.54],[7.63,5.81]]);for(let n of[-42,42])for(let c of[-13,13]){e.shape(r,P,n,0,c),e.shape(s,I,n,0,c),t.shape(i,0xffdb7a,n,0,c),t.shape(a,0xff7620,n,0,c),t.shape(o,0xff9742,n,0,c),t.tube(0xfff6c2,n,1.51,c,2.74,.52);for(let t=0;t<16;t++){let r=t*Math.PI/8,i=new h(.68,3.66,.74).rotateY(r);e.shape(i,t%4==1?z:L,n+Math.sin(r)*7.8,4.67,c+Math.cos(r)*7.8)}}}function we(){let e=new i;e.name=`Midnight liner`;let t=new T,n=new T,r=new T,a=new T,o=new E;xe(t,n,o),be(t,n,o),Se(t,n,a,o),Ce(t,r);let c=new d(0),l=new s({vertexColors:!0,uniforms:{thrust:c},vertexShader:`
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
      }`,fragmentShader:ve});e.add(new b(t.geometry(),l));function u(t){let r=new te({vertexColors:!0,fog:!1,toneMapped:!1});return r.polygonOffset=t===n,r.polygonOffsetUnits=-1,e.add(new b(t.geometry(),r)),r.color}u(n);let f=u(r),p=u(a);o.attach(e);function m(e,t){c.value=t,f.setRGB(.32+t*2.1,.082+t*1.46,.041+t);let n=e/2.8-Math.floor(e/2.8),r=Math.min(Math.abs(n-.1),Math.abs(n-.23));p.setScalar(.09+2.5*Math.exp(-r*r*1150))}return m(0,0),{root:e,update:m}}var P,F,I,L,R,z,B,V,H,U,W,G,Te=e((()=>{C(),re(),D(),ye(),P=1585737,F=925229,I=4547706,L=0xa3bec8,R=1471351,z=0xde703a,B=0xffad46,V=6681599,H=0xffecb6,U=[[1,.41],[.947,.72],[.786,.958],[.636,1]],W=[...U,...U.map(([e,t])=>[-e,t]).reverse()],G=[...W,...W.map(([e,t])=>[-e,-t])]}));function Ee(e){let t=new T,n=new E,r=728101,a=2704209,o=4219507,s=0xffbe64;t.box(r,0,-.9,0,167,4.7,10);for(let e of[-1,1]){t.box(r,0,.1,e*25,173,5.9,9),t.box(o,0,3.3,e*25,173,.66,9.2),t.box(r,0,4,e*24,173,.91,2.2);for(let r=-14;r<=14;r++){let i=r*5.9;t.box(a,i,.3,e*29.6,1.14,5.8,.7),t.box(s,i,1.4,e*30,2.8,.3,.5),r%2==0&&n.add(i,1.38,e*30,s,2.8),r%4==0&&t.box(a,i,4.45,e*25,1.3,1.8,3.7)}t.box(r,e*74,.44,0,19,5.65,47);for(let i of[-1,1]){let c=e*78,l=i*22;for(let e of[-1,1])t.box(a,c+e*3.8,17,l,1.3,32,2.8);for(let e=0;e<6;e++){let n=5+e*4.7;t.box(o,c,n,l,9,.43,3.4),t.box(a,c,n+2.3,l,8.93,.73,1.8,e%2?.55:-.55),e%2==0&&t.box(8452863,c,n+.5,l+1.81,5,.38,.33)}t.box(r,c,33,l,11,3.2,5),t.box(s,c,33.5,l+2.53,8,.6,.4),t.tube(a,c,38,l,.44,8),n.add(c,42,l,0xff3025,6),n.add(c,33.1,l+3,s,4.9)}}for(let e=-3;e<=3;e++){let n=e*18;Math.abs(n)>23||t.box(a,n,1.1,0,6,3,49)}t.mesh(e,!0).material.fog=!1,n.attach(e);let c=[-1,1].map(t=>{let n=new T;n.box(9654850,10,0,0,22,1.5,3),n.box(r,16,1.2,0,13,1.1,2),n.box(o,21,0,0,2.2,3,5);for(let e=0;e<=6;e++)n.box(s,e*3,0,1.6,1.4,.32,.46);let a=new i;a.position.set(t*76,16,0),a.rotation.y=t===-1?0:Math.PI,e.add(a);let c=n.mesh(a,!0);return c.material.fog=!1,c});return e=>{for(let t of c)t.rotation.z=1.34*A(-27,-11,e)}}var De=e((()=>{C(),re(),D(),j()})),Oe,ke=e((()=>{Oe=`uniform sampler2D grain;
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
`})),Ae,je=e((()=>{Ae=`// The local x coordinate is transverse to each nozzle as seen by this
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
`}));function Me(e){let n=new i;n.name=`Midnight departure`,n.position.set(M.x,M.y,M.z),n.rotation.y=M.yaw;let a=we();a.root.name=`Cascadia`;let o=Ee(n);n.add(a.root);let l={grain:{value:t()},seconds:{value:0},height:{value:0},light:{value:0},extent:{value:0},drive:{value:0},power:{value:0}},u=new c(new r(1,1),new s({uniforms:l,fragmentShader:Ae,vertexShader:`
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
    }`,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0}),4);u.name=`Lift engines`,u.frustumCulled=!1,u.renderOrder=2;let d=new g;ge.forEach(([e,t],n)=>u.setMatrixAt(n,d.makeTranslation(e,.46,t))),a.root.add(u);function f(t,r,i,a,o){let c=new w(r,i,a),u=new h(r*2,i*2,a*2),d=new s({uniforms:{...l,bounds:{value:c}},defines:{STEPS:e?10:18,[o.toUpperCase()]:1},transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 point, eye;
    void main(){
      point=position;
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:Oe}),f=new b(u,d);return f.position.y=t,f.name=o===`ceiling`?`Storm shelf`:o===`trail`?`Exhaust trail`:`Steam over berth`,f.renderOrder=o===`ceiling`?5:o===`trail`?3:4,n.add(f),f}f(27,138,31,68,`steam`),f(186,245,74,156,`ceiling`);let p=f(94,124,86,54,`trail`);return{root:n,update(e,t){o(e),p.visible=e>10&&e<56;let{height:n,drive:r,power:i,light:s}=t;a.root.position.y=n,a.root.visible=e<35,a.update(e,r),l.height.value=n,l.drive.value=r,l.power.value=i*(1-A(16,37,e)),l.seconds.value=e,l.light.value=s,l.extent.value=2+r*Math.min(82,n+2),u.visible=r>.001}}}var Ne=e((()=>{C(),n(),Te(),De(),_e(),ke(),je(),j()}));function Pe(e,t){if(e.transparent||e instanceof te&&!e.fog){if(e instanceof s){if(!e.fragmentShader.includes(`gl_FragColor`))return;e.uniforms.service=t;let n=e.fragmentShader.lastIndexOf(`}`);e.fragmentShader=J+e.fragmentShader.slice(0,n)+q+e.fragmentShader.slice(n)}else{let n=e.customProgramCacheKey(),r=e.onBeforeCompile;e.customProgramCacheKey=()=>n+` / departure`,e.onBeforeCompile=(n,i)=>{r.call(e,n,i),n.uniforms.service=t,n.fragmentShader=J+n.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>`+q)}}e.needsUpdate=!0}}function Fe(){let e=new WeakSet,t=new WeakMap,n=new WeakMap,r=K.map(()=>new d(1));function i(i){let a=[];i.traverse(n=>{if(Ie.test(n.name)){let e=t.get(n)??n.position.clone();t.set(n,e),a.push({group:n,base:e})}let i=K.findIndex(e=>e.test(n.name));i<0||n.traverse(t=>{if(!(t instanceof b||t instanceof o))return;let n=t.material;n instanceof m&&!e.has(n)&&(e.add(n),Pe(n,r[i]))})});let s={fleets:a,children:i.children.length};return n.set(i,s),s}function a(e,t){let a=n.get(e);a&&a.children===e.children.length||(a=i(e));let o=A(-60,-38,t)*(1-A(60,74,t));for(let{group:e,base:t}of a.fleets)e.position.copy(t),e.position.y+=645*o,e.position.z+=2900*o**4;for(let[e,n]of r.entries()){let r=e*.38%.83;n.value=1-A(-56+r*22,-53+r*22,t)*(1-A(60+r*10,62+r*10,t))}}return Object.assign(a,{prepare:i})}var Ie,K,q,J,Le=e((()=>{C(),j(),Ie=/^(traffic|Waterfront air traffic|Seattle Center · upper air lanes|Upper air lanes)$/,K=[/^(Siren of Elliott Bay|Siren projection halo)/,/^(Veyra|VEYRA)/,/^(Somna|SOMNA|Starlight · Space Needle)/,/^(Puget Blooms|Outer waterfront lights)/,/^(Offworld passage|Luna Hotel|Tideline|TIDELINE)/,/^(Memora|MEMORA)/,/^(Helix · (selection|family planning)|HELIX|Civis|CIVIS)/,/^(Columbine|Anna · Westlake|Iridescent flight feathers|Moonglass wings)/,/^(Sunbreak ·|SUNBREAK ·)/,/^Science and arts ·/],q=`
if(service<.001)discard;gl_FragColor.rgb*=service;gl_FragColor.a*=service;
`,J=`uniform float service;
`})),Re,ze=e((()=>{Re=`// Multiple paths of firelight across the dark troughs. Compare a broken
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
`}));function Be(){let e={value:new w},t={value:0},n={value:0},r={value:0},i={uBerth:e,uGlow:t,uHeight:n,uDark:r},a=new WeakSet;function o(e,t){if(!e?.isShaderMaterial||a.has(e))return;let n=t(e.fragmentShader);n!==e.fragmentShader&&(a.add(e),Object.assign(e.uniforms,i),e.fragmentShader=`uniform vec3 uBerth;
uniform float uGlow,uHeight,uDark;
`+n,e.needsUpdate=!0)}function s(e){let n=t=>e.getObjectByName(t)?.material;o(n(`bay`),e=>e.replace(`vec3 harbor(`,Re+`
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
      color+=glints*`));let r=n(`rain`);r?.uniforms.uGlow&&(r.uniforms.uGlow=t),e.traverse(e=>{e instanceof b&&e.material.fragmentShader===`// Shared by the districts, the air corridors and the view from the Needle.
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
    float warm = flats ? .83 : brick ? .74 : bronze ? .6 : .36;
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
      wall *= 1.-.46*stripCoverage(d.x-.452,.048,aa.x);
      sash -= .67*stripCoverage(uv.x-.12,.017,aa.x);
    } else {
      // Curtain wall. Group the glass into bays between deeper structural fins.
      float spine = stripCoverage(fract(cell.x*.25)-.5,.024,aa.x*.25);
      wall *= 1.-.63*spine;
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
    float lit = (.31+.61*room)*sash;
    if (detail>0.) {
      vec2 inset = uv+vec2(dot(gaze,vec3(normal.z,0.,-normal.x)),gaze.y)*vec2(.63,.82)/pitch;
      float jamb = smoothstep(.29,.4,abs(inset.x));
      float shade = smoothstep(.34-.45*room,.37-.45*room,uv.y)*step(.56,suite);
      if (flats) {
        float slat = stripCoverage(fract(18.*uv.y)-.5,.13,18.*aa.y);
        shade *= 1.-.44*slat*(1.-smoothstep(.012,.046,aa.y));
      }
      float ceiling = stripCoverage(inset.y-.17,.017,aa.y);
      float rail = stripCoverage(uv.x,.037/pitch.x,aa.x);
      float desk = 1.-smoothstep(-.17,-.085,inset.y);
      float curtain = flats ? smoothstep(.09+.21*room,.16+.21*room,abs(inset.x)) : 0.;
      lit *= 1.-detail*(.43*jamb+.26*desk+.25*curtain);
      lit *= 1.-detail*(.63*shade+.32*rail);
      lit += .26*ceiling*detail*(1.-shade);
      // Some rooms have a reading light or monitor and some are dark.
      // Move the inner silhouette against the frame as the train passes.
      if(footprint<.052 && room>.51) {
        vec2 lampPoint=inset-vec2(.242*sin(46.*room),-.079);
        vec2 size=room>.78?vec2(.066,.121):vec2(.129,.06);
        float nearDesk=1.-smoothstep(.99,1.26,max(abs(lampPoint.x/size.x),abs(lampPoint.y/size.y)));
        vec3 bulb=room>.78?vec3(.83,.41,.123):vec3(.026,.174,.246);
        glass+=bulb*nearDesk*(1.-shade)*(1.-smoothstep(.025,.052,footprint));
      }
      glass += vec3(.014,.018,.022)*shade*detail;
    }
    float transmission = brick ? .96 : bronze ? .86 : flats ? .82 : .54;
    glass += lamp*occupancy*lit*transmission;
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
  color=mix(color,fog,mist*(air*.88+low*.7*(1.-air*.88))*(1.-.85*campus*smoothstep(39.,150.,cameraPosition.y)));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
#endif
`&&o(e.material,e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
    float row=fract(dot(floor(world.xz*.037),vec2(.44,.31)));
    float outage=smoothstep(.05+.51*row,.48+.51*row,uDark);
    float facingBay=max(0.,dot(side,normalize(uBerth-world)));
    color=color*(1.-outage*.74)+vec3(.27,.089,.011)*facingBay*uGlow;
    gl_FragColor=vec4(color,1.);`))})}return{attach:s,update(i,a){e.value.copy(i),n.value=a.height,t.value=a.light,r.value=a.blackout}}}var Ve=e((()=>{ae(),C(),ze()}));function He(e){let t;return{start(n){t?.dispose(),t=void 0;let r=e(n);return t=r,{dispose(){t===r&&(t=void 0,r.dispose())}}},update(...e){t?.update(...e)},reset(){t?.reset()}}}function Ue(e,t){let n=document.querySelector(`#sound`),r,i,a;function o(e){t(e?i:void 0),n.setAttribute(`aria-pressed`,String(e)),n.title=e?`Mute sound`:`Enable sound`,n.setAttribute(`aria-label`,n.title)}n.hidden=!0,o(!1);let s=new AbortController;try{let e=new URLSearchParams(location.search).get(`from`),t=sessionStorage.getItem(`walkSound`);sessionStorage.removeItem(`walkSound`);let r=performance.getEntriesByType(`navigation`)[0];if(t&&t===e&&r?.type===`navigate`){let e={signal:s.signal,capture:!0},t=()=>{n.hidden||document.hidden||i||document.querySelector(`dialog[open]`)||n.click()};window.addEventListener(`pointerup`,e=>{e.isTrusted&&e.button===0&&e.target instanceof Element&&e.target.closest(`#scene, #stick`)&&t()},e),window.addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||e.isTrusted&&/^(Key[WASD]|Arrow(Up|Down|Right|Left))$/.test(e.code)&&t()},e)}}catch{}function c(){s.abort();let e=i;i=void 0,a?.dispose(),a=void 0,e&&e.state!==`closed`&&e.close(),o(!1)}return document.addEventListener(`visibilitychange`,()=>{document.hidden&&c()}),n.onclick=async()=>{if(s.abort(),i)return c();if(!r||document.hidden)return;let t;try{if(t=new AudioContext,i=t,await t.resume(),i!==t)return;a=r(i),o(!0),e()}catch{i===t&&c()}},{attach(t){if(t!==r&&(r=t,n.hidden=typeof AudioContext>`u`,i&&a)){a.dispose(),a=void 0;try{a=r(i),e()}catch{c()}}}}}var We=e((()=>{})),Ge,Ke=e((()=>{Ge=`/world/assets/departures-tcFvKQhC.mp3`}));function qe(e,t){X.has(e)!==t&&(t?X.add(e):X.delete(e),Z.get(e)?.(t))}function Je(e,t,n,r){let i=!!r,a=i?24:20,o,s,c=i,l=e.currentTime+a,u=0;function d(t){s=void 0,t>e.currentTime||(u=6-u,l=t+(u?90:100))}function f(){if(n.aborted||!o||s||X.has(e))return;let i=c?Math.max(l,e.currentTime):e.currentTime;if(r){let e=r();i>e-7&&i<e+4&&(i=e+4)}let a=e.createBufferSource();a.buffer=o;let p=e.createGain();a.connect(p);for(let e of t)p.connect(e);s={source:a,gain:p.gain,when:i},a.onended=()=>{s?.source===a&&(d(i),c&&f())},a.start(i,u,5.6)}function p(){if(!s)return;let{source:t,gain:n,when:r}=s,i=e.currentTime;i>=r&&n.setTargetAtTime(0,i,.008),t.stop(i<r?i:i+.04),d(r)}function m(t){t?p():(l=e.currentTime+a,c&&f())}return Z.set(e,m),n.addEventListener(`abort`,()=>{Z.get(e)===m&&Z.delete(e)},{once:!0}),Y(e,n,Ge,e=>{o=e,c&&f()}),{get next(){return X.has(e)?1/0:s?.when??l},update(t){if(c=t<0)return f();s&&(t<4||s.when>e.currentTime)&&p(),t>=4.1&&t<=4.3&&e.currentTime>=l-4&&f()},reset(){c=i,p(),l=e.currentTime+a,u=0,c&&f()}}}async function Y(e,t,n,r){try{let i=await fetch(n,{signal:t});if(!i.ok)return;let a=await e.decodeAudioData(await i.arrayBuffer());!t.aborted&&e.state!==`closed`&&r(a)}catch{}}var X,Z,Ye=e((()=>{Ke(),X=new WeakSet,Z=new WeakMap})),Q,Xe=e((()=>{Q=`/world/assets/civic-Bk_M5DHC.mp3`}));function $(e,t,n,r,i){let a=i-r,o=0;for(;o+1<t.length&&t[o+1][0]<=a;)o++;let[s,c]=t[o],l=c;if(a>s&&o+1<t.length){let[e,n]=t[o+1];l+=(n-l)*((a-s)/(e-s))}for(e.setValueAtTime(l*n,Math.max(i,r+s)),o++;o<t.length;o++)e.linearRampToValueAtTime(t[o][1]*n,r+t[o][0])}function Ze(e){let t=e.createBuffer(1,23537,11025),n=t.getChannelData(0),r=2099;for(let e=0;e<n.length;e++)r=Math.imul(r,1664525)+0x3c6ef35f|0,n[e]=r/0x80000000;return t}function Qe(e,t,n,r,i){let a=e.currentTime,o=a-n,s=new Set,c=e.createGain();c.gain.value=0,c.gain.setTargetAtTime(1,a,.008),c.connect(t);let l=e.createBiquadFilter();l.type=`lowpass`,l.Q.value=-3,l.connect(c);let u,d,f=!1,p=!1;function m(e){s.add(e),e.onended=()=>{e.disconnect(),s.delete(e),p&&!s.size&&c.disconnect()}}function h(t,n,r,i,s,c){let u=o+s,d=u+r[r.length-1][0];if(d<=a)return;let f=e.createOscillator(),p=e.createGain(),h=e.createStereoPanner();h.pan.value=i,c?$(f.frequency,c,t,u,a):f.frequency.value=t,$(p.gain,r,n,u,a),f.connect(p).connect(h).connect(l),m(f),f.start(Math.max(a,u+r[0][0])),f.stop(d)}let g=i?.031:.054;for(let[e,t]of[[0,587.33],[.47,739.99],[1.02,880]])h(t,g,rt,-.08,r+e),h(t*2.013,g*.23,it,.14,r+e);if(i){let t=(e,t,n)=>h(e,t,et,n,0,tt);t(1,.079,-.17),t(1.014,.035,.22),t(2.002,.045,-.04),t(2.997,.026,.31),t(5.006,.014,-.38);let r=e.createBufferSource();r.buffer=i,r.loop=!0;function s(t,n,i){let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=t,s.Q.value=n;let c=e.createGain();return $(c.gain,nt,i,o,a),r.connect(s).connect(c),c}s(138,.76,.23).connect(l),s(624,1.12,.045).connect(l),u=e.createGain(),s(1246,28,.083).connect(u).connect(c),m(r),r.start(Math.max(a,o-34),Math.max(0,n+34)%i.duration),r.stop(o+52)}return{cue:r,midnight:o,update(t,n){let a=e.currentTime;if(d!==t&&(d=t,l.frequency.setTargetAtTime(d?1480:6900,a,.105),u?.gain.setTargetAtTime(+!!d,a,.09)),i||!n||f)return;f=!0;let s=o+r+3,p=Math.max(0,a-s),h=(r<0?0:7)+p,g=Math.min(6.65-p,n.duration-h);if(g<=0)return;let _=e.createBufferSource(),v=e.createGain();v.gain.value=0,v.gain.setTargetAtTime(.49,a,.009),_.buffer=n,_.connect(v).connect(c),m(_),_.start(Math.max(a,s),h,g)},stop(t=!1){p=!0;let n=e.currentTime;t||!s.size?c.disconnect():c.gain.setTargetAtTime(0,n,.003);for(let e of s)e.stop(t?n:n+.015)}}}function $e(e){let t=new AbortController,n=e.createGain();n.connect(e.destination);let r,i,a,o=!1,s=-1/0;function c(){o=!0,Y(e,t.signal,Q,e=>{a=e})}return{update(l,u,d){if(t.signal.aborted)return;let f;u&&(!o&&(l>=-130&&l<-110||l>=50&&l<70)&&c(),l>=-121&&l<-110&&(f=-120),l>=-35&&l<52&&(f=-7),l>=59&&l<70&&(f=60));let p=e.currentTime-l;r&&(r.cue!==f||l<s||Math.abs(p-r.midnight)>.18)&&(r.stop(),r=void 0),s=l,f!==void 0&&(r||=(f===-7&&(i??=Ze(e)),Qe(e,n,l,f,f===-7?i:void 0)),r.update(d,a))},dispose(){t.signal.aborted||(t.abort(),n.disconnect(),r?.stop(!0),r=void 0,i=void 0,a=void 0)}}}var et,tt,nt,rt,it,at=e((()=>{Ye(),Xe(),et=[[-34,0],[-14,.14],[-4,.31],[-.7,.18],[1.6,.78],[6,1],[11,.79],[17,.89],[27,.48],[37,.14],[46,0],[52,0]],tt=[[-34,36.71],[-5,43.6],[0,41.2],[3,49],[10,55.2],[17,61.7],[23,59.4],[31,49.2],[46,41.2],[52,41.2]],nt=[[-34,0],[-1,.045],[1.8,.19],[3.3,1],[6,.54],[9,.8],[17,.45],[21,.63],[36,.25],[52,0]],rt=[[0,0],[.023,1],[.14,.65],[.44,.24],[.96,.056],[1.85,0]],it=[[0,0],[.012,1],[.08,.62],[.22,.19],[.66,0]]}));export{se as A,A as C,fe as D,ue as E,D as M,ae as N,le as O,ie as P,k as S,j as T,he as _,Y as a,pe as b,We as c,Be as d,Le as f,M as g,Me as h,Ye as i,E as j,ce as k,Ue as l,Ne as m,$e as n,qe as o,Fe as p,Je as r,He as s,at as t,Ve as u,_e as v,O as w,me as x,de as y};