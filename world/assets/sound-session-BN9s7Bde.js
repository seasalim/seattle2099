import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{$ as t,Bt as n,C as r,Et as i,Ft as a,It as o,Ot as s,S as c,V as l,Y as ee,Yt as te,_ as ne,a as u,ct as re,et as d,f,j as p,lt as ie,r as m,z as ae,zt as oe}from"./three-DD_OUfAr.js";var h,g=e((()=>{h=`// Soft scatter in wet air, a horizontal streak and an incomplete\r
// amber rim around the strongest approach lights. One unit across.\r
vec3 lensHalo(vec2 local, vec3 tint, float ring) {\r
  float r=length(local)*2.;\r
  float core=exp2(-r*r*170.);\r
  float mist=exp2(-r*6.)*(1.-smoothstep(.63,1.,r));\r
  float ray=exp2(-abs(local.y)*114.-abs(local.x)*8.)*(1.-smoothstep(.32,.5,abs(local.x)));\r
  float rim=abs(r-.565);\r
  float arc=ring*exp2(-rim*rim*327.)*(.64+.36*sin(8.*local.y-3.*local.x));\r
  vec3 warm=mix(tint,tint*vec3(1.,.39,.29),.67);\r
  vec3 flare=(.63*mist+(.09+.22*ring)*ray)*tint+(.157*arc+(.135+.31*ring)*mist)*warm;\r
  // The white core fades with the beam as a reflector turns away.\r
  float power=max(tint.r,max(tint.g,tint.b));\r
  flare+=core*(.54*tint+power*vec3(.34,.24,.16));\r
  return flare;\r
}\r
`})),_,v=e((()=>{m(),g(),_=class{lamps=[];directions=new Map;headlamp(e,t,n,r,i,a,o){this.directions.set(this.lamps.length,[a,o]),this.add(e,t,n,r,i)}add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new n({transparent:!0,blending:2,depthWrite:!1,defines:{HEADLAMPS:this.directions.size>0},vertexShader:`
        #ifdef HEADLAMPS
          attribute vec2 axis;
          varying float head;
        #endif
        varying vec2 q;
        varying vec3 shade;
        void main(){
          q=position.xy;
          vec4 p=modelViewMatrix*instanceMatrix[3];
          shade=instanceColor;
          #ifdef HEADLAMPS
            head=dot(axis,axis);
            if(head>.5){
              vec3 ray=mat3(modelViewMatrix)*vec3(axis.x,0.,axis.y);
              float f=dot(normalize(ray),-p.xyz/max(.001,length(p.xyz)));
              shade*=.15+.85*smoothstep(.15,.94,f);
            }
          #endif
          p.xy+=q*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
          gl_Position=projectionMatrix*p;
        }
      `,fragmentShader:`
        #ifdef HEADLAMPS
          varying float head;
          ${h}
        #endif
        varying vec2 q;
        varying vec3 shade;
        void main(){
          #ifdef HEADLAMPS
            if(head>.5){
              gl_FragColor=vec4(lensHalo(.5*q,shade,.42),1.);
              return;
            }
          #endif
          float r=dot(q,q);
          float glow=.41*exp(-5.*r)+1.3*exp(-56.*r);
          gl_FragColor=vec4(shade,glow*(1.-smoothstep(.7,1.,r)));
        }
      `}),r=new i(2,2);if(this.directions.size){let e=new ae(new Float32Array(2*this.lamps.length),2);this.directions.forEach(([t,n],r)=>e.setXY(r,t,n)),r.setAttribute(`axis`,e)}let a=new l(r,t,this.lamps.length),o=new re,s=new ne;return this.lamps.forEach(([e,t,n,r,i,c],l)=>{a.setMatrixAt(l,o.makeScale(i*c,i,1).setPosition(e,t,n)),a.setColorAt(l,s.setHex(r))}),e.add(a),a}}}));function y(){let e=2099,n=new Uint8Array(65536);for(let t=0;t<n.length;++t)e=Math.imul(1664525,e)+0x3c6ef35f|0,n[t]=e>>>24;let r=new c(n,256,256,a);return r.wrapS=r.wrapT=o,r.magFilter=t,r.minFilter=d,r.generateMipmaps=!0,r.needsUpdate=!0,r}var b=e((()=>{m()}));function x(){return S.clone()}function se(e){for(let t of[`normal`,`color`,`room`]){let n=e.getAttribute(t);if(!n)continue;let{array:i,itemSize:a}=n,o=new p(i.length,a);for(let e=0;e<i.length;e++)o.array[e]=r.toHalfFloat(i[e]);e.setAttribute(t,o)}}var S,C=e((()=>{m(),b(),S=y()})),w,T=e((()=>{w=`// Shared by the districts, the air corridors and the view from the Needle.\r
// All dimensions are in metres unless expressed as fractions of a bay.\r
float hash(vec2 p) {\r
  vec3 v = fract(p.xyx*vec3(.1031,.103,.0973));\r
  v += dot(v,v.yzx+33.33);\r
  return fract((v.x+v.y)*v.z);\r
}\r
\r
// Estimate coverage of a thin strip instead of widening it in the distance.\r
float stripCoverage(float d, float radius, float pixel) {\r
  return clamp((radius-abs(d))/pixel+.5,0.,min(1.,2.*radius/pixel));\r
}\r
\r
// Trace the eye ray from the pane to the first wall, floor or ceiling.\r
// Offsets use fractions of a bay, so the narrow office bays get less depth.\r
vec3 roomInterior(vec2 uv, vec2 ray, vec2 aa, vec3 light, float room, float suite, bool flatPlan) {\r
  vec2 span = vec2(.5,.395);\r
  vec2 inverseRay = 1./max(abs(ray),vec2(.0001));\r
  vec2 exitTime = (span-sign(ray)*uv)*inverseRay;\r
  float travel = clamp(min(exitTime.x,exitTime.y),0.,1.);\r
  vec2 hit = uv+ray*travel;\r
  vec2 rear = uv+ray;\r
  float back = stripCoverage(rear.x,span.x,aa.x)*stripCoverage(rear.y,span.y,aa.y);\r
\r
  // A pool of light falls across the back wall and fades towards the jamb.\r
  // Continue the cove around the corner when looking up from the pavement.\r
  float offset = (.11+.13*room)*sign(fract(5.7*room)-.5);\r
  vec2 falloff = (hit-vec2(offset,.15))*vec2(3.7,3.);\r
  float wash = 1./(1.+dot(falloff,falloff));\r
  float covePixel = aa.y+(1.-back)*aa.x*min(4.,abs(ray.y)*inverseRay.x);\r
  float cove = stripCoverage(hit.y-.277,.018,covePixel);\r
  float door = stripCoverage(rear.x+offset,.122,aa.x)*(1.-smoothstep(.147-aa.y,.147+aa.y,rear.y));\r
  float bounce = (.18+.82*back+.22*travel)*(.29+1.63*wash);\r
  bounce *= 1.-.63*door*back;\r
  bounce *= 1.-.74*smoothstep(.32,.39,-hit.y);\r
  bounce += .29*smoothstep(.095,.39,-hit.y);\r
  #ifndef MARKET_GLASS\r
    // Keep the side walls visible in the cooler districts beyond the market.\r
    bounce *= 1.+.82*(1.-back);\r
  #endif\r
  vec3 walls = light*(bounce+cove*(.43+1.06*wash));\r
  if (!flatPlan) {\r
    // Thin practicals on the ceiling, behind the desk and the front blind.\r
    float bar=stripCoverage(hit.y-.252,.012,covePixel)*stripCoverage(hit.x-offset,.159,aa.x);\r
    float trim=stripCoverage(hit.x+.324,.016,aa.x)*back;\r
    walls*=1.-.57*trim;\r
    walls+=mix(light,vec3(.85,.94,1.),.28)*bar*(1.7+1.8*suite);\r
  }\r
\r
  // Furniture is nearer the glass than the doorway. Its outline crosses\r
  // the pool of light independently as the passenger moves past the bay.\r
  vec2 front = uv+(.29+.30*fract(7.1*room))*ray;\r
  float counter = 1.-smoothstep(-.19-aa.y,-.19+aa.y,front.y);\r
  float chair = stripCoverage(front.x+offset,.167,aa.x)*(1.-smoothstep(-.11-aa.y,-.11+aa.y,front.y));\r
  float occupied = step(.34,fract(3.91*room));\r
  vec3 inside = walls*(1.-.87*max(counter,chair*occupied));\r
  float x = front.x-offset;\r
  if (flatPlan) {\r
    float plan = fract(5.17*room+3.4*suite);\r
    if (plan<.37) {\r
      // Pendant on a cord, or a reading lamp on the side table.\r
      float pendant = step(.19,plan);\r
      float y = front.y-mix(-.046,.103,pendant);\r
      float stem = stripCoverage(x,.009,aa.x)*smoothstep(-aa.y,aa.y,mix(-y,y,pendant));\r
      float shade = stripCoverage(x,clamp(.082-.49*y,.05,.114),aa.x)*stripCoverage(y,.057,aa.y);\r
      inside *= 1.-.78*stem;\r
      inside += vec3(1.13,.58,.24)*shade*(.84-3.*y);\r
    } else if (plan<.69) {\r
      // An uneven row of books on a low shelf, with a framed picture\r
      // farther back. Lose the individual spines before they alias.\r
      float frame = stripCoverage(rear.x-offset,.156,aa.x)*stripCoverage(rear.y-.1,.103,aa.y)*back;\r
      float spine = floor(25.*x);\r
      float height = .052+.077*fract(.413*spine+room);\r
      float fine = 1.-smoothstep(.009,.045,aa.x);\r
      float books = stripCoverage(x,.156,aa.x)*(1.-smoothstep(-.19-aa.y,-.19+aa.y,front.y-mix(.08,height,fine)));\r
      inside *= (1.-frame*.73)*(1.-.81*books);\r
      inside += light*books*fine*.19*fract(spine*.63);\r
    } else {\r
      // A pair of gathered curtains, open by different amounts per flat.\r
      float edge = abs(front.x+.09*offset)-(.097+.5*(plan-.69))+.43*front.y*front.y;\r
      float folds = cos(edge*92.)*(1.-smoothstep(.012,.059,aa.x));\r
      float fabric = smoothstep(-aa.x,aa.x,edge);\r
      inside = mix(inside,light*(.16+.06*folds+.12*wash),fabric);\r
    }\r
  } else {\r
    float workstation = step(.48,fract(7.*room));\r
    float screen = workstation*stripCoverage(x,.194,aa.x)*stripCoverage(front.y+.072,.059,aa.y);\r
    float stand = workstation*stripCoverage(x,.027,aa.x)*stripCoverage(front.y+.156,.039,aa.y);\r
    inside *= 1.-.91*max(screen,stand);\r
    inside += vec3(.017,.18,.29)*screen*step(.5,fract(4.7*suite));\r
    // A partitioned office, tall files or an empty meeting room. Vary\r
    // what breaks the light so a row of desks has several silhouettes.\r
    if(workstation<.5) {\r
      float glass=stripCoverage(x,.023,aa.x);\r
      float rack=stripCoverage(x,.123,aa.x)*stripCoverage(front.y+.067,.221,aa.y);\r
      float ledge=stripCoverage(front.y-.161,.008,aa.y);\r
      inside*=1.-.82*max(glass,max(rack*occupied,ledge));\r
      inside+=vec3(.011,.067,.091)*glass;\r
    }\r
  }\r
  // At a steep angle the floor or a side wall can hide the entire desk.\r
  float visible = stripCoverage(front.x,span.x,aa.x)*stripCoverage(front.y,span.y,aa.y);\r
  return mix(walls,inside,visible);\r
}\r
\r
// Each sheet reflects a piece of the opposite street. Project the\r
// reflection onto a cylinder around the block. A slight bow in each pane\r
// pulls the image apart at the gaskets as the cab changes its bearing.\r
uniform sampler2D opposite,runoff;\r
vec3 acrossStreet(vec3 point, vec3 ray, float seed, vec2 uv, float room, float width, float water) {\r
  float angle=atan(ray.z,ray.x+.00001)*.15915494;\r
  vec2 bowed=uv*(.58+.5*room)+vec2(room-.5,fract(12.4*room)-.5);\r
  float y=point.y+ray.y*(62.+18.*seed);\r
  float sky=1.-smoothstep(127.,191.,abs(y));\r
  float parallax=dot(point.xz,vec2(-ray.z,ray.x));\r
  vec2 coord=vec2(angle+.00093*parallax+seed,abs(y)/187.);\r
  coord+=bowed*vec2(.0036,.013)+vec2(.0011,-.0036)*(water-.5);\r
  float mip=clamp(.33+log2(max(.88,3.2*width)),.20,4.);\r
  vec3 city=textureLod(opposite,coord,mip).rgb;\r
  return city*(.63+.41*water)*sky*mix(.34,1.,smoothstep(-9.,6.,y));\r
}\r
\r
// The unglazed apron below a window gathers rain at the lap joints.\r
// Alternate folded pans and slim steel fins, with a dark return behind\r
// each fin. Footprints keep the lips narrower than a pixel in the distance.\r
vec3 cladding(vec3 wall, vec2 uv, vec2 p, vec2 pitch, vec2 pixel, float seed, float room,\r
              float water, vec3 glint, float incidence) {\r
  float width=max(pixel.x,pixel.y);\r
  float damp=textureLod(runoff,p*vec2(.009,.003)+seed,clamp(log2(2.3*width),0.,4.)).r;\r
  float x=(.5-abs(uv.x))*pitch.x;\r
  float y=(.5-abs(uv.y))*pitch.y;\r
  float fin=stripCoverage(x,.057,pixel.x);\r
  float lip=stripCoverage(x-.064,.013,pixel.x);\r
  float fold=stripCoverage(y-.097,.02,pixel.y);\r
  float recessed=stripCoverage(y,.078,pixel.y);\r
  float shadow=1.-smoothstep(.04,.19,x);\r
  float mineral=.44+.65*damp+.42*water+.25*(room-.5);\r
  wall*=min(1.3,mineral)*(.67+.26*incidence)*(1.-.56*shadow-.24*recessed);\r
  wall+=vec3(.025,.039,.047)*fin+vec3(.015,.028,.034)*fold;\r
  // Weep slots set into the sill and the lip at their base.\r
  float drain=stripCoverage(y-.21,.057,pixel.y)*stripCoverage(uv.x+.19,.178,pixel.x/pitch.x);\r
  float slots=stripCoverage(fract(p.x*11.)-.5,.26,11.*pixel.x);\r
  wall*=1.-.83*drain*slots;\r
  wall+=(vec3(.085,.106,.121)+glint*.46)*lip*(.57+.75*water);\r
  float run=stripCoverage(uv.y+.391,.029,pixel.y/pitch.y);\r
  wall+=glint*(.058+.26*run)*(.35+.81*damp);\r
  return wall;\r
}\r
\r
// A mechanical floor behind louvres, with a few task lamps along the\r
// maintenance walk. Group the lamps instead of outlining the whole floor.\r
vec3 serviceLevel(vec3 wall, vec2 uv, vec2 aa, vec3 glow, float bank, float room) {\r
  float blade=stripCoverage(fract(uv.y*17.)-.5,.14,aa.y*17.);\r
  float slot=stripCoverage(uv.x,.416,aa.x)*stripCoverage(uv.y,.33,aa.y);\r
  float window=stripCoverage(uv.x,.36,aa.x)*stripCoverage(uv.y-.21,.063,aa.y);\r
  float brace=stripCoverage(uv.x-.14,.014,aa.x);\r
  vec3 grille=vec3(.003,.009,.015)+vec3(.026,.046,.057)*blade+wall*.23;\r
  float task=step(.64,bank)*(.21+.79*room);\r
  grille+=glow*task*(.023+.62*window)*(1.-.73*brace);\r
  return mix(wall,grille,slot);\r
}\r
\r
// Individual lights inside an otherwise dark bay. The falloff is in\r
// metres, so on the far shore they collect into points, not solid rooms.\r
vec3 practicals(vec2 uv, vec2 aa, vec2 pitch, float room, float bank, float suite) {\r
  float selector=fract(32.71*room);\r
  float lit=smoothstep(.46,.56,.56*selector+.26*bank+.18*suite);\r
  vec2 center=vec2(sign(room-.5)*(.08+.11*fract(19.*room)),.121+.093*fract(13.*suite));\r
  vec2 delta=(uv-center)*pitch;\r
  vec2 pixel=aa*pitch;\r
  float style=fract(4.37*room);\r
  float paired=step(.82,style);\r
  float span=mix(.113,.035,smoothstep(.22,.48,style));\r
  float height=.017+.024*fract(6.2*suite);\r
  delta.x=mix(delta.x,abs(delta.x)-.116,paired);\r
  float glow=.059/(.039+dot(delta,delta)*2.);\r
  float bulb=stripCoverage(delta.x,span,pixel.x)*stripCoverage(delta.y,height,pixel.y);\r
  vec3 hue=mix(vec3(.46,.84,1.),vec3(1.,.56,.236),step(.61,fract(6.41*bank+suite)));\r
  float falloff=1.-smoothstep(.32,.62,max(aa.x,aa.y));\r
  return hue*lit*falloff*((2.4+2.*bank)*bulb+.13*glow);\r
}\r
\r
// Recessed vertical tracks draw a long shadow behind the folded cap.\r
// Interrupt the tracks with bolted cover plates and dull copper piping.\r
vec3 mullions(vec2 cell, vec2 pitch, vec2 aa, vec3 night, float seed, float bank, float width) {\r
  float every=3.+floor(seed*5.);\r
  float x=(fract(cell.x/every+.5)-.5)*every*pitch.x;\r
  float y=(fract(cell.y)-.5)*pitch.y;\r
  vec2 pixel=aa*pitch;\r
  float radius=.136+.12*fract(4.62*seed);\r
  float well=stripCoverage(x,radius,pixel.x);\r
  float lip=stripCoverage(x+radius-.017,.024,pixel.x);\r
  float pipe=stripCoverage(x-.065,.042,pixel.x);\r
  float clampRing=stripCoverage(y-.16,.052,pixel.y);\r
  float fade=1.-smoothstep(.20,.67,width);\r
  float recess=stripCoverage(x-.078,radius+.11,pixel.x);\r
  vec3 finish=vec3(.002,.006,.01)+vec3(.095,.126,.136)*lip;\r
  finish+=vec3(.054,.037,.029)*pipe*(.6+.81*bank);\r
  finish+=vec3(.077,.086,.103)*clampRing*(1.-lip);\r
  return mix(night,mix(night*(1.-.48*recess),finish,well),fade);\r
}\r
`})),E,ce=e((()=>{E=`// Exterior surfaces shared by the district and observation deck passes.\r
\r
vec3 roofFinish(vec2 p, vec2 span, vec2 pixel, float seed, vec3 accent, bool roundPlan) {\r
  vec2 edge = min(p,span-p);\r
  float rim = min(edge.x,edge.y);\r
  if (roundPlan) rim = (.5-length(p/span-.5))*min(span.x,span.y);\r
  float width = max(pixel.x,pixel.y);\r
  float visible = 1.-smoothstep(.32,1.8,width);\r
  // Tar seams, patches of wet zinc and a clear path behind the parapet.\r
  vec2 sheet = p/vec2(1.35,5.2);\r
  float patchTone = hash(floor(sheet)+seed*114.);\r
  vec3 color = mix(vec3(.006,.015,.023),vec3(.023,.05,.067),seed);\r
  color *= .78+visible*(.48*patchTone-.2*stripCoverage(fract(sheet.x)-.5,.022,pixel.x/1.35));\r
  color += vec3(.046,.07,.079)*stripCoverage(rim-.47,.09,width);\r
  color += accent*(.083*exp(-2.*max(rim,0.)));\r
  if (width<1.8 && min(span.x,span.y)>8.) {\r
    vec2 hatch = abs(p-span*vec2(.33+.3*seed,.27));\r
    float frame = max(hatch.x-2.3,hatch.y-1.1);\r
    float vent = stripCoverage(fract(p.x/.46)-.5,.28,pixel.x/.46);\r
    color *= 1.-.76*visible*vent*(1.-smoothstep(-.2,.08,frame));\r
    color += vec3(.066,.088,.094)*visible*stripCoverage(frame,.08,width);\r
  }\r
  return color;\r
}\r
\r
// The taxi looks down into the roof condensers. Keep the rolled rims\r
// and grille distinct at arm's length, then resolve to a dark vent.\r
vec3 condensers(vec2 p, vec2 span, vec2 pixel, vec3 zinc) {\r
  vec2 q=abs(p-.5*span)-vec2(0.,.25*span.y);\r
  float r=length(q);\r
  float aa=max(.005,.72*length(pixel));\r
  float rim=stripCoverage(r-.811,.044,aa);\r
  float drain=stripCoverage(r-.875,.016,aa);\r
  float well=1.-smoothstep(.794-aa,.794+aa,r);\r
  float grille=stripCoverage(fract(r*10.)-.5,.081,aa*10.);\r
  float brace=stripCoverage(min(q.x,abs(q.y)),.018,aa);\r
  float blade=.5+.5*cos(7.*atan(q.y,q.x+.0001)-r*3.6);\r
  float hub=1.-smoothstep(.122-aa,.122+aa,r);\r
  vec3 fan=vec3(.013,.026,.038)*(.7+blade*(1.-smoothstep(.031,.13,aa)));\r
  fan+=vec3(.07,.089,.092)*(.52*grille+.52*brace+hub);\r
  vec3 c=mix(zinc,fan,well);\r
  c+=vec3(.09,.12,.14)*(rim-.11*drain)*(.63-.31*q.y);\r
  return mix(c,zinc, smoothstep(.23,.67,aa));\r
}\r
\r
vec3 plantRoom(vec2 p, vec2 span, vec2 pixel, float seed, vec3 base) {\r
  float width=max(pixel.x,pixel.y);\r
  if (width>.8 || min(span.x,span.y)<.48) return base;\r
  float seam = stripCoverage(fract(p.x/1.6)-.5,.026,pixel.x/1.6);\r
  float vent = stripCoverage(fract(p.y/.24)-.5,.23,pixel.y/.24);\r
  float cap = stripCoverage(span.y-p.y-.09,.072,pixel.y);\r
  float stain = hash(vec2(floor(p.x*2.5),seed*67.));\r
  float ventPanel = step(1.2,span.y)*step(2.2,span.x);\r
  vec3 finish = base*(.84+.65*stain-.41*seam-.64*vent*ventPanel);\r
  finish += vec3(.059,.073,.077)*cap;\r
  return mix(finish,base,smoothstep(.19,.8,width));\r
}\r
\r
vec3 facade(vec3 point, vec3 normal, vec3 gaze, vec2 p, vec2 span, vec2 pixel,\r
            float seed, bool curved, vec3 accent, vec3 base) {\r
  normal=normalize(normal);\r
  float edge = min(p.x,span.x-p.x);\r
  float top = span.y-p.y;\r
  // Keep the old brick stock down by the piers and below the newer towers.\r
  // Short glazed spans high off the street are the enclosed footbridges.\r
  bool brick = !curved && span.y>6. && span.y<42. && point.y+top<47. && seed>.16 && seed<.54;\r
  bool bronze = !brick && !curved && span.y>5. && seed<.31;\r
  bool flats = !brick && !curved && span.y>5. && seed>.66;\r
  bool tower = !brick && span.y>12. && span.x>4.;\r
  vec2 bay = brick ? vec2(3.18,4.08) : bronze ? vec2(1.87,3.62) :\r
             flats ? vec2(3.24,3.02) : vec2(1.44+.27*seed,3.77);\r
  vec2 count = max(vec2(1.),floor(span/bay+.5));\r
  vec2 pitch = span/count;\r
  vec2 cell = p/pitch;\r
  vec2 tile = floor(cell);\r
  vec2 uv = fract(cell)-.5;\r
  vec2 d = abs(uv);\r
  vec2 aa = pixel/pitch;\r
  float footprint = max(aa.x,aa.y);\r
  float resolve = 1.-smoothstep(.24,.92,footprint);\r
  float detail = 1.-smoothstep(.053,.23,footprint);\r
  float width = max(pixel.x,pixel.y);\r
\r
  vec3 color = base;\r
  if (brick) color += mix(vec3(.135,.035,.014),vec3(.139,.094,.064),smoothstep(.29,.5,seed));\r
  else if (bronze) color += vec3(.048,.026,.013);\r
  else if (flats) color += vec3(.021,.021,.024);\r
  else color += vec3(.002,.018,.032);\r
\r
  // Occluded and sub-pixel rooms merge into a low, continuous glow.\r
  if (resolve>0.) {\r
    float room = hash(tile+seed*141.);\r
    float suite = hash(floor(tile/vec2(flats?1.:3.,1.))+seed*82.);\r
    float occupancy = smoothstep(.526,.815,.71*suite+.29*room);\r
    if(span.y<31.) occupancy=max(.075,smoothstep(.43,.81,.57*suite+.43*room));\r
    #ifdef MARKET_GLASS\r
      // Light whole office suites and leave dark storeys between shifts.\r
      float shift=hash(vec2(tile.y,seed*73.));\r
      float deskLight=.5*suite+.33*room+.17*shift;\r
      occupancy=mix(occupancy,smoothstep(.386,.74,deskLight),.9);\r
      float warm=(flats||brick) ? .894 : .74;\r
    #else\r
      float warm = flats ? .83 : brick ? .74 : bronze ? .6 : .36;\r
    #endif\r
    vec3 lamp = mix(vec3(.24,.64,.84),vec3(1.,.53,.19),step(1.-warm,hash(tile+seed*39.)));\r
    float bank=hash(vec2(tile.y,seed*57.));\r
    if(tower) {\r
      float temp=hash(floor(tile/vec2(flats?1.:4.,1.))+seed*321.);\r
      lamp=mix(vec3(.32,.72,.92),vec3(1.,.5,.19),step(1.-warm*.86,temp));\r
      lamp=mix(lamp,vec3(.79,.86,.94),.54*fract(7.32*temp));\r
      occupancy*=.29+.71*smoothstep(.03,.51,bank);\r
    }\r
    vec2 extent = bronze ? vec2(.279,.323) : flats ? vec2(.353,.309) : vec2(.462,.354);\r
    if(tower && !flats) extent.y-=.062*step(.37,fract(seed*3.4));\r
    vec2 cut = 1.-smoothstep(extent-.53*aa,extent+.53*aa,d);\r
    float window = cut.x*cut.y;\r
    float sash = 1.;\r
    vec3 wall = color;\r
    if (brick) {\r
      // Deep paired jambs and a continuous round head, as at the Metropole.\r
      vec2 q = uv*pitch;\r
      float radius = min(.347*pitch.x,.32*pitch.y);\r
      float arch = max(length(vec2(q.x,max(q.y-.19,0.)))-radius,-q.y-.32*pitch.y);\r
      window = 1.-smoothstep(-.54*width,.54*width,arch);\r
      wall *= .68+.32*smoothstep(.015,.18,abs(arch));\r
      wall += vec3(.094,.044,.018)*stripCoverage(arch-.16,.062,width);\r
      wall += vec3(.071,.052,.036)*stripCoverage(q.y+.35*pitch.y,.09,pixel.y);\r
      sash -= .72*stripCoverage(q.y-.19,.051,pixel.y);\r
      if (width<.24) {\r
        vec2 course = p/vec2(.275,.104);\r
        course.x += .5*mod(floor(course.y),2.);\r
        float wear = hash(floor(course)+seed*69.);\r
        vec2 joint=abs(fract(course)-.5);\r
        float grout=max(stripCoverage(joint.x-.5,.023,pixel.x/.275),stripCoverage(joint.y-.5,.053,pixel.y/.104));\r
        float rain=hash(vec2(floor(p.x*8.),seed*9.));\r
        wall *= 1.+((wear-.5)*.61+(rain-.5)*.25)*(1.-smoothstep(.06,.24,width));\r
        wall += vec3(.093,.082,.065)*grout*(1.-smoothstep(.028,.134,width));\r
      }\r
    } else if (bronze) {\r
      // Warm fluted piers, with progressively shorter lamps at the setbacks.\r
      float flute = stripCoverage(d.x-.396,.048,aa.x);\r
      float height = 3.+2.3*min(5.,floor(edge/pitch.x));\r
      wall += vec3(.069,.034,.012)*flute;\r
      wall += vec3(.57,.22,.055)*flute*(1.-smoothstep(height-2.,height,top));\r
    } else if (flats) {\r
      float sill = stripCoverage(uv.y+.313,.032,aa.y);\r
      wall += vec3(.055,.068,.080)*sill;\r
      if (detail>0.) {\r
        float drip = hash(vec2(floor(p.x*6.),tile.y+seed));\r
        float stain = smoothstep(.12,.49,-uv.y)*(.9+.21*drip);\r
        wall *= 1.-detail*(.52*stripCoverage(uv.y+.389,.046,aa.y)+.21*stain);\r
        wall += vec3(.031,.036,.043)*detail*stripCoverage(d.x-.394,.009,aa.x);\r
      }\r
      wall *= 1.-.46*stripCoverage(d.x-.452,.048,aa.x);\r
      sash -= .67*stripCoverage(uv.x-.12,.017,aa.x);\r
    } else {\r
      // Curtain wall. Group the glass into bays between deeper structural fins.\r
      float spine = stripCoverage(fract(cell.x*.25)-.5,.024,aa.x*.25);\r
      wall *= 1.-.63*spine;\r
      wall += vec3(.044,.087,.103)*detail*spine*stripCoverage(uv.x+.483,.016,aa.x);\r
      wall += vec3(.036,.092,.121)*stripCoverage(uv.y+.382,.022,aa.y);\r
\r
    }\r
\r
    vec3 reflected = reflect(gaze,normal);\r
    float grazing = 1.-abs(dot(gaze,normal));\r
    float sky = .5+.5*cos(17.*reflected.x+7.*reflected.z+seed*23.+point.y*.018);\r
    vec3 glass = vec3(.003,.013,.024)+vec3(.019,.092,.126)*sky*sky*(.29+.71*grazing);\r
    bool plant=tower && count.y>11. && mod(tile.y+floor(seed*14.),8.+floor(7.*seed))<1.;\r
    if(tower && detail>0.) {\r
      float wet=textureLod(runoff,p*vec2(.073,.004)+seed,clamp(log2(18.7*pixel.x),0.,5.)).r;\r
      vec3 street=acrossStreet(point,reflected,seed,uv,room,width,wet);\r
      vec3 pane=glass*(.26+.41*room)+street*(.48+.86*grazing);\r
      float border=min((extent.x-d.x)*pitch.x,(extent.y-d.y)*pitch.y);\r
      float key=stripCoverage(border-.037,.013,width);\r
      pane*=.46+.54*smoothstep(.018,.105,border);\r
      pane+=vec3(.043,.069,.081)*key*(.44+.93*wet);\r
      glass=mix(glass,pane,detail);\r
      wall=mix(wall,cladding(wall,uv,p,pitch,pixel,seed,room,wet,street,1.-grazing),detail);\r
    } else if(detail>0. && !curved){\r
      float reflection=sin(9.*reflected.x+12.*reflected.z+seed*26.+point.y*.05);\r
      float reflectedSign=exp(-abs(reflection)*6.)*smoothstep(.22,.62,grazing);\r
      glass+=accent*reflectedSign*(.049+.1*sky);\r
      float seal=stripCoverage(d.y-.3,.009,aa.y);\r
      glass+=vec3(.025,.043,.055)*seal;\r
    }\r
    vec3 lit = lamp*(.31+.61*room);\r
    if(tower) lit*=.47+.72*smoothstep(.18,.81,suite);\r
    if (detail>0.) {\r
      float shade = smoothstep(.34-.45*room-aa.y,.37-.45*room+aa.y,uv.y)*step(.56,suite);\r
      if (flats) {\r
        float slat = stripCoverage(fract(18.*uv.y)-.5,.13,18.*aa.y);\r
        shade *= 1.-.44*slat*(1.-smoothstep(.012,.046,aa.y));\r
      }\r
      if (occupancy>0. && window>0.) {\r
        vec2 tangent = vec2(dot(gaze,vec3(normal.z,0.,-normal.x)),gaze.y);\r
        float depth = min(1.95,.91*pitch.x);\r
        vec2 ray = tangent*depth/(pitch*max(.24,abs(dot(normal,gaze))));\r
        vec3 inside = roomInterior(uv,ray,aa,lit,room,suite,flats);\r
        float rail = stripCoverage(uv.x,.037/pitch.x,aa.x);\r
        inside *= (1.-.63*shade)*(1.-.32*rail);\r
        #ifdef MARKET_GLASS\r
          float transom = stripCoverage(uv.y-.24,.019,aa.y);\r
          float line = stripCoverage(uv.x+.129,.014,aa.x);\r
          inside *= (1.-.84*max(transom,line))*(1.21+.42*room);\r
        #endif\r
        if(tower) {\r
          // Exterior jambs occlude the far side of the lamp at a rake.\r
          vec2 reveal=(extent-abs(uv-ray*(.116/depth)))*pitch;\r
          inside*=.23+.77*smoothstep(-.04,.087,min(reveal.x,reveal.y));\r
          float slats=stripCoverage(fract(21.*uv.y)-.5,.15,21.*aa.y);\r
          inside*=1.-.66*shade*slats*(1.-smoothstep(.013,.061,aa.y));\r
        }\r
        lit = mix(lit,inside,detail);\r
      }\r
      glass += vec3(.014,.018,.022)*shade*detail;\r
    }\r
    float transmission = brick ? .96 : bronze ? .86 : flats ? .82 : .54;\r
    #ifdef MARKET_GLASS\r
      glass*=.53;\r
      wall*=.6;\r
      transmission*=.86;\r
    #endif\r
    glass += lit*occupancy*sash*transmission;\r
    if(tower) {\r
      glass+=practicals(uv,aa,pitch,room,bank,suite)*(1.-.81*occupancy);\r
      float sill=stripCoverage(uv.y+extent.y+.033,.008,aa.y);\r
      wall+=sill*lamp*occupancy*.154;\r
    }\r
    vec3 night = mix(wall,glass,window);\r
    if(plant) night=serviceLevel(wall,uv,aa,mix(accent,lamp,.68),suite,room);\r
    if(tower && detail>0. && width<.67)\r
      night=mix(night,mullions(cell,pitch,aa,night,seed,bank,width),detail);\r
    color = mix(color+vec3(.026,.021,.017),night,resolve);\r
  } else color += vec3(.026,.021,.017);\r
  color += accent*(.52*exp(-3.3*top)+.077*exp(-.27*top));\r
  if (!brick && seed>.43)\r
    color += accent*(.09*exp(-edge*.91)+.27*stripCoverage(edge-.22,.12,pixel.x));\r
  return color;\r
}\r
\r
#ifndef SUMMIT\r
varying vec3 world;\r
varying vec3 side;\r
varying vec2 meters;\r
varying vec2 size;\r
flat varying vec3 ink;\r
uniform float seconds;\r
uniform float mist;\r
uniform float campus;\r
#ifdef MARKET_GLASS\r
uniform vec3 districtOrigin;\r
#endif\r
\r
void main(){\r
  vec3 ray = world-cameraPosition;\r
  vec3 site=world;\r
  #ifdef MARKET_GLASS\r
    site-=districtOrigin;\r
  #endif\r
  float dist = length(ray);\r
  float alt = max(0.,ray.y/dist);\r
  float facing = .5+.5*dot(side,vec3(-.84,.28,.46));\r
  vec3 accent = mix(vec3(.04,.64,.75),vec3(.96,.23,.06),step(.69,ink.y));\r
  if(ink.y<.24) accent=vec3(.52,.26,.84);\r
  if(ink.y>.87) accent=vec3(1.,.59,.21);\r
  vec2 pixel = max(fwidth(meters),vec2(.002));\r
  vec3 color = vec3(.005,.014,.027)*(.35+1.25*facing);\r
  bool curved = ink.r>.05 && ink.r<.2;\r
  if (side.y>.75 && min(size.x,size.y)>2.) {\r
    color = roofFinish(meters,size,pixel,ink.b,accent,curved);\r
    if(abs(ink.r-.6)<.001)\r
      color=condensers(meters,size,pixel,color);\r
    if (ink.r>.75) {\r
      vec2 inset = min(meters,size-meters);\r
      float rim=min(inset.x,inset.y);\r
      float aa=max(pixel.x,pixel.y);\r
      color += accent*(.12*stripCoverage(rim,.12,aa)+.093*exp(-3.9*rim));\r
    }\r
  } else if (ink.r>.75) {\r
    float power=.75+.25*sin(seconds*1.7+ink.b*30.);\r
    if(size.x>2. && size.y<1.2 && abs(side.y)<.5){\r
      // Two recessed strips in a rain-dark metal channel. Integrate the\r
      // ribs back into a single soft band at street viewing distances.\r
      float edge=abs(meters.y/size.y-.5);\r
      float width=pixel.y/size.y;\r
      float joint=stripCoverage(fract(meters.x/2.45)-.5,.012,pixel.x/2.45);\r
      float strip=stripCoverage(edge-.093,.073,width);\r
      float emission=(.21+1.13*strip+.35*exp(-6.*edge))*(1.-.78*joint);\r
      color+=accent*power*mix(emission,.65,smoothstep(.27,1.45,width));\r
    }else color=accent*power;\r
  } else if (abs(side.y)<.5) {\r
    if (ink.r<.25)\r
      color = facade(site,side,ray/dist,meters,size,pixel,ink.b,curved,accent,color);\r
    else color = plantRoom(meters,size,pixel,ink.b,color);\r
  }\r
  float air=1.-exp(-dist*.0029);\r
  // Keep the depth cue behind the first row of buildings. At window\r
  // distance the visitor needs to see the brick, glass and occupied rooms.\r
  float low=exp(-max(world.y,0.)*.023)*smoothstep(6.,105.,dist);\r
  vec3 fog=mix(vec3(.003,.012,.029),vec3(.014,.175,.227),exp(-alt*2.8));\r
  if(campus>.5&&cameraPosition.y>45.)\r
    color=pow(max(vec3(0.),color),vec3(1.+.18*smoothstep(45.,148.,cameraPosition.y)));\r
  #ifdef MARKET_GLASS\r
    // Keep the nearby office faces in silhouette. Let the street mist\r
    // pool between buildings and the more distant towers disappear in it.\r
    float height=max(0.,site.y);\r
    low=exp(-height*.069)*smoothstep(20.,124.,dist);\r
    vec3 marine=mix(vec3(.002,.016,.032),vec3(.016,.115,.162),exp(-alt*3.2));\r
    color=mix(color,marine,mist*clamp(air*.61+low*.81+smoothstep(120.,270.,dist)*.52,0.,1.));\r
  #else\r
    float flight=smoothstep(39.,150.,cameraPosition.y);\r
    // At cruising height the lit, wet street layer is below the eye.\r
    // Carry the blue-black horizon across district boundaries and retain\r
    // the light from occupied rooms through the shallower air up here.\r
    vec3 horizon=mix(vec3(.007,.021,.036),vec3(.012,.043,.066),low);\r
    float upper=(1.-campus)*flight;\r
    float haze=air*.88+low*.7*(1.-air*.88);\r
    color=mix(color,mix(fog,horizon,upper),mist*haze*(1.-.85*campus*flight-.31*upper));\r
  #endif\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
#endif\r
`}));function D(){let e=new Uint8Array(524288),n=2099;function r(){return n=Math.imul(1664525,n)+0x3c6ef35f>>>0,n/4294967296}function i(t,n,r,i){let a=(n*512+t)*4;e[a]=r*(i?1:.42),e[a+1]=r*(i?.58:.86),e[a+2]=r*(i?.28:1),e[a+3]=255}let a=0;for(;a<512;){let e=9+Math.floor(28*r()),t=8+Math.floor(42*r()),n=r()<.42,o=r()<.27;for(let s=0;s<t;s++){let t=s*5+1,c=r(),l=r()>.55;for(let s=0;s<e&&a+s<512;s++)if(o&&s===0)for(let e=0;e<5;e++)i(a,t+e,110+64*r(),n);else if(s%3!=0&&c+r()>1.12){let e=64+185*r();i(a+s,t,e*.61,l||n),i(a+s,t+1,e,l||n),r()<.52&&i(a+s,t+2,e*.43,l||n)}}let s=e*.24;for(let r=0;r<e&&a+r<512;r++)(r<s||r>e-s)&&i(a+r,t*5,177,n);a+=e+2+Math.floor(r()*6)}let s=new c(e,512,256);return s.wrapS=o,s.magFilter=t,s.minFilter=d,s.generateMipmaps=!0,s.needsUpdate=!0,s}function O(){return A??=D(),{opposite:{value:A.clone()},runoff:{value:x()}}}var k,A,j=e((()=>{m(),C(),T(),ce(),k=w+`
`+E}));function le(e,t){return t<4.4&&e<B(t)?-2.15*z(t):0}function ue(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function de(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,B(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=ue(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var M,N,P,F,I,L,R,z,B,V=e((()=>{M=2.15,N=4.4,P=-6.1,F=-6.74,I=-5.08,L=-3.59,R=[[-26.52,7.06,-1],[-32.43,6.39,1],[-34.91,8.255,-1],[-37.975,3.698,1]],z=e=>Math.max(0,Math.min(1,(N-e)/10.5)),B=e=>L+-1.4900000000000002*z(e)}));function H(e,t){let r=new Set;function i(e){e instanceof te&&!e.isRenderTargetTexture&&r.add(e)}e.traverse(e=>{if(!t&&(e instanceof l||e instanceof u)&&r.add(e),e instanceof ie||e instanceof s||e instanceof ee){(t||!(e instanceof u))&&r.add(e.geometry);for(let t of[e.material].flat())if(!r.has(t)&&(r.add(t),Object.values(t).forEach(i),t instanceof n))for(let e of Object.values(t.uniforms))i(e.value)}});for(let e of r)e.dispose(),!t&&e instanceof f&&e.image instanceof HTMLCanvasElement&&(e.image.width=0,e.image.height=0)}function fe(e){H(e,!0)}function U(e){H(e,!1),e.clear()}function pe(e){e.throwIfAborted();let t=new oe;return e.addEventListener(`abort`,()=>U(t),{once:!0}),t}var me=e((()=>{m()}));function he(e){return-K*Math.max(0,Math.min(1,(e-4)/22))}function ge(e,t){return e===`hill`?139.4-t:-11-t}function _e(e){return e===`hill`?Z:Q}function W(e,t){return e===`hill`?30-t:t}function ve(e,t,n){return e?t:t>0||t<-4?-1/0:-Math.hypot(t,2.8*Math.max(0,Math.abs(n)-q))}function G(e,t){return e===`hill`?t.z>Y:t.z<X}function ye(e,t,n,r,i){let a=e===`hill`,o=a?0:-7;return!t&&(G(e,n)||!G(e,{x:r,z:i})||n.x<o-1.46||n.x>o+1.46)?!1:(n.x=Math.max(o-q,Math.min(o+q,r)),n.z=a?Math.min(135.6,i):Math.max(-41+J,i),!0)}var K,q,J,Y,X,Z,Q,$=e((()=>{V(),K=12-M-8,q=1.46,J=3.8,Y=102.3,X=-10.44,Z=[0,8+K,139.4],Q=[-7,-M,-11]}));function be(e){let t=e.createGain();t.connect(e.destination);let n=e.createGain();n.connect(t);let r=e.createGain();r.gain.value=0;let i=e.createBiquadFilter();i.type=`lowpass`,i.connect(r).connect(t);let a;function o(){let t=16e3,n=e.createBuffer(2,t*5,t);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let t=0;t<r.length;t++){let n=Math.random()-.5;i+=.016*(n-i),r[t]=(i*2.75+.21*n)*(.83+.17*Math.cos(2*Math.PI*t/r.length+e))}for(let e=0;e<28;e++){let e=Math.floor(Math.random()*r.length),n=(720+Math.random()*760)*2*Math.PI/t;for(let t=0;t<1100;t++)r[(e+t)%r.length]+=.11*Math.sin(t*n)*Math.exp(-t/194)}}let r=e.createBufferSource();return r.buffer=n,r.loop=!0,r.connect(i),r.start(),r}let s=0;function c(t=0){if(t=Math.max(0,Math.min(30,t)),t===s)return;s=t;let c=Math.min(1,t/J,(30-t)/J);c>0?a??=o():(a?.stop(),a=void 0),n.gain.setTargetAtTime(1-c,e.currentTime,.085),r.gain.setTargetAtTime(.4*c,e.currentTime,.085),i.frequency.setTargetAtTime(2440-1620*t/30,e.currentTime,.12)}function l(n){t.gain.setTargetAtTime(n?.04:1,e.currentTime,.14)}return{outside:n,update:c,headphones:l}}var xe=e((()=>{$()}));function Se(e,t){let n=e.currentTime+.045;function r(t,r,i,a){let o=n+t;function s(t,n,i){let a=e.createOscillator(),s=e.createGain();a.frequency.value=r*t,s.gain.setValueAtTime(0,o),s.gain.linearRampToValueAtTime(n,o+.012),s.gain.exponentialRampToValueAtTime(1e-5,o+i),a.connect(s).connect(e.destination),a.start(o),a.stop(o+i),a.onended=()=>s.disconnect()}s(1,i,a),s(2.008,i*.16,a*.48),s(.5,i*.46,a*1.2)}r(0,587.33,.076,.64),r(.112,880,.06,.73),r(.246,1174.66,.051,1.04),t&&(r(.43,659.26,.054,1.1),r(.59,739.99,.048,1.24),r(.78,293.66,.066,1.82),r(.81,880,.044,1.52),r(.86,1174.66,.044,1.74))}e((()=>{}));function Ce(e){let t;return{start(n,r=n.destination){t?.dispose(),t=void 0;let i=e(n,r);return t=i,{dispose(){t===i&&(t=void 0,i.dispose())}}},update(...e){t?.update(...e)},reset(){t?.reset()}}}function we(e,t){let n=document.querySelector(`#sound`),r,i,a,o;function s(e){t(e?i:void 0),n.setAttribute(`aria-pressed`,String(e)),n.title=e?`Mute sound`:`Enable sound`,n.setAttribute(`aria-label`,n.title)}n.hidden=!0,s(!1);let c=new AbortController;try{let e=new URLSearchParams(location.search).get(`from`),t=sessionStorage.getItem(`walkSound`);sessionStorage.removeItem(`walkSound`);let r=performance.getEntriesByType(`navigation`)[0];if(t&&t===e&&r?.type===`navigate`){let e={signal:c.signal,capture:!0},t=()=>{n.hidden||document.hidden||i||document.querySelector(`dialog[open]`)||n.click()};window.addEventListener(`pointerup`,e=>{e.isTrusted&&e.button===0&&e.target instanceof Element&&e.target.closest(`#scene, #stick`)&&t()},e),window.addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||e.isTrusted&&/^(Key[WASD]|Arrow(Up|Down|Right|Left))$/.test(e.code)&&t()},e)}}catch{}function l(){c.abort();let e=i;i=void 0,o?.update(),o=void 0,a?.dispose(),a=void 0,e&&e.state!==`closed`&&e.close(),s(!1)}return document.addEventListener(`visibilitychange`,()=>{document.hidden&&l()}),n.onclick=async()=>{if(c.abort(),i)return l();if(!r||document.hidden)return;let t;try{if(t=new AudioContext,i=t,await t.resume(),i!==t)return;o=be(i),a=r(i,o.outside),s(!0),e()}catch{i===t&&l()}},{chime(e){i?.state===`running`&&a&&Se(i,e)},headphones(){let e=i&&o?o:void 0,t=e?i:new AudioContext;return{ctx:t,listen(t){e?.headphones(t)},release(){e?.headphones(!1),!e&&t.state!==`closed`&&t.close()}}},passage(e){o?.update(e)},attach(t){if(t!==r&&(r=t,n.hidden=typeof AudioContext>`u`,i&&a&&o)){a.dispose(),a=void 0;try{a=r(i,o.outside),e()}catch{l()}}}}}var Te=e((()=>{xe()}));export{O as A,g as B,N as C,L as D,z as E,se as F,b as I,y as L,k as M,x as N,B as O,C as P,_ as R,P as S,F as T,h as V,fe as _,ve as a,I as b,he as c,G as d,Y as f,U as g,me as h,_e as i,j,R as k,$ as l,pe as m,Te as n,W as o,ge as p,we as r,J as s,Ce as t,ye as u,M as v,de as w,V as x,le as y,v as z};