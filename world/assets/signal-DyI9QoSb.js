import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n}from"./analytics-Dru8Rgx_.js";import{$ as r,$t as i,Bt as a,Et as o,F as s,Ft as c,Gt as l,Jt as u,M as d,Ot as f,Rt as p,S as m,V as h,Y as g,a as _,at as v,c as y,ct as b,et as x,f as S,k as C,lt as w,nn as ee,q as te,r as T,rn as ne,u as re,ut as ie,zt as E}from"./three-wF71lUfW.js";import{_ as ae,g as oe,i as se,m as ce,p as le,t as ue,v as de,y as fe}from"./lower-route-Bok8qn5L.js";var pe,me=e((()=>{pe=`// Shared by the districts, the air corridors and the view from the Needle.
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
  if (!flatPlan) {
    // Thin practicals on the ceiling, behind the desk and the front blind.
    float bar=stripCoverage(hit.y-.252,.012,covePixel)*stripCoverage(hit.x-offset,.159,aa.x);
    float trim=stripCoverage(hit.x+.324,.016,aa.x)*back;
    walls*=1.-.57*trim;
    walls+=mix(light,vec3(.85,.94,1.),.28)*bar*(1.7+1.8*suite);
  }

  // Furniture is nearer the glass than the doorway. Its outline crosses
  // the pool of light independently as the passenger moves past the bay.
  vec2 front = uv+(.29+.30*fract(7.1*room))*ray;
  float counter = 1.-smoothstep(-.19-aa.y,-.19+aa.y,front.y);
  float chair = stripCoverage(front.x+offset,.167,aa.x)*(1.-smoothstep(-.11-aa.y,-.11+aa.y,front.y));
  float occupied = step(.34,fract(3.91*room));
  vec3 inside = walls*(1.-.87*max(counter,chair*occupied));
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
    float workstation = step(.48,fract(7.*room));
    float screen = workstation*stripCoverage(x,.194,aa.x)*stripCoverage(front.y+.072,.059,aa.y);
    float stand = workstation*stripCoverage(x,.027,aa.x)*stripCoverage(front.y+.156,.039,aa.y);
    inside *= 1.-.91*max(screen,stand);
    inside += vec3(.017,.18,.29)*screen*step(.5,fract(4.7*suite));
    // A partitioned office, tall files or an empty meeting room. Vary
    // what breaks the light so a row of desks has several silhouettes.
    if(workstation<.5) {
      float glass=stripCoverage(x,.023,aa.x);
      float rack=stripCoverage(x,.123,aa.x)*stripCoverage(front.y+.067,.221,aa.y);
      float ledge=stripCoverage(front.y-.161,.008,aa.y);
      inside*=1.-.82*max(glass,max(rack*occupied,ledge));
      inside+=vec3(.011,.067,.091)*glass;
    }
  }
  // At a steep angle the floor or a side wall can hide the entire desk.
  float visible = stripCoverage(front.x,span.x,aa.x)*stripCoverage(front.y,span.y,aa.y);
  return mix(walls,inside,visible);
}

// Each sheet reflects a piece of the opposite street. Project the
// reflection onto a cylinder around the block. A slight bow in each pane
// pulls the image apart at the gaskets as the cab changes its bearing.
uniform sampler2D opposite,runoff;
vec3 acrossStreet(vec3 point, vec3 ray, float seed, vec2 uv, float room, float width, float water) {
  float angle=atan(ray.z,ray.x+.00001)*.15915494;
  vec2 bowed=uv*(.58+.5*room)+vec2(room-.5,fract(12.4*room)-.5);
  float y=point.y+ray.y*(62.+18.*seed);
  float sky=1.-smoothstep(127.,191.,abs(y));
  float parallax=dot(point.xz,vec2(-ray.z,ray.x));
  vec2 coord=vec2(angle+.00093*parallax+seed,abs(y)/187.);
  coord+=bowed*vec2(.0036,.013)+vec2(.0011,-.0036)*(water-.5);
  float mip=clamp(.33+log2(max(.88,3.2*width)),.20,4.);
  vec3 city=textureLod(opposite,coord,mip).rgb;
  return city*(.63+.41*water)*sky*mix(.34,1.,smoothstep(-9.,6.,y));
}

// The unglazed apron below a window gathers rain at the lap joints.
// Alternate folded pans and slim steel fins, with a dark return behind
// each fin. Footprints keep the lips narrower than a pixel in the distance.
vec3 cladding(vec3 wall, vec2 uv, vec2 p, vec2 pitch, vec2 pixel, float seed, float room,
              float water, vec3 glint, float incidence) {
  float width=max(pixel.x,pixel.y);
  float damp=textureLod(runoff,p*vec2(.009,.003)+seed,clamp(log2(2.3*width),0.,4.)).r;
  float x=(.5-abs(uv.x))*pitch.x;
  float y=(.5-abs(uv.y))*pitch.y;
  float fin=stripCoverage(x,.057,pixel.x);
  float lip=stripCoverage(x-.064,.013,pixel.x);
  float fold=stripCoverage(y-.097,.02,pixel.y);
  float recessed=stripCoverage(y,.078,pixel.y);
  float shadow=1.-smoothstep(.04,.19,x);
  float mineral=.44+.65*damp+.42*water+.25*(room-.5);
  wall*=min(1.3,mineral)*(.67+.26*incidence)*(1.-.56*shadow-.24*recessed);
  wall+=vec3(.025,.039,.047)*fin+vec3(.015,.028,.034)*fold;
  // Weep slots set into the sill and the lip at their base.
  float drain=stripCoverage(y-.21,.057,pixel.y)*stripCoverage(uv.x+.19,.178,pixel.x/pitch.x);
  float slots=stripCoverage(fract(p.x*11.)-.5,.26,11.*pixel.x);
  wall*=1.-.83*drain*slots;
  wall+=(vec3(.085,.106,.121)+glint*.46)*lip*(.57+.75*water);
  float run=stripCoverage(uv.y+.391,.029,pixel.y/pitch.y);
  wall+=glint*(.058+.26*run)*(.35+.81*damp);
  return wall;
}

// A mechanical floor behind louvres, with a few task lamps along the
// maintenance walk. Group the lamps instead of outlining the whole floor.
vec3 serviceLevel(vec3 wall, vec2 uv, vec2 aa, vec3 glow, float bank, float room) {
  float blade=stripCoverage(fract(uv.y*17.)-.5,.14,aa.y*17.);
  float slot=stripCoverage(uv.x,.416,aa.x)*stripCoverage(uv.y,.33,aa.y);
  float window=stripCoverage(uv.x,.36,aa.x)*stripCoverage(uv.y-.21,.063,aa.y);
  float brace=stripCoverage(uv.x-.14,.014,aa.x);
  vec3 grille=vec3(.003,.009,.015)+vec3(.026,.046,.057)*blade+wall*.23;
  float task=step(.64,bank)*(.21+.79*room);
  grille+=glow*task*(.023+.62*window)*(1.-.73*brace);
  return mix(wall,grille,slot);
}

// Individual lights inside an otherwise dark bay. The falloff is in
// metres, so on the far shore they collect into points, not solid rooms.
vec3 practicals(vec2 uv, vec2 aa, vec2 pitch, float room, float bank, float suite) {
  float selector=fract(32.71*room);
  float lit=smoothstep(.46,.56,.56*selector+.26*bank+.18*suite);
  vec2 center=vec2(sign(room-.5)*(.08+.11*fract(19.*room)),.121+.093*fract(13.*suite));
  vec2 delta=(uv-center)*pitch;
  vec2 pixel=aa*pitch;
  float style=fract(4.37*room);
  float paired=step(.82,style);
  float span=mix(.113,.035,smoothstep(.22,.48,style));
  float height=.017+.024*fract(6.2*suite);
  delta.x=mix(delta.x,abs(delta.x)-.116,paired);
  float glow=.059/(.039+dot(delta,delta)*2.);
  float bulb=stripCoverage(delta.x,span,pixel.x)*stripCoverage(delta.y,height,pixel.y);
  vec3 hue=mix(vec3(.46,.84,1.),vec3(1.,.56,.236),step(.61,fract(6.41*bank+suite)));
  float falloff=1.-smoothstep(.32,.62,max(aa.x,aa.y));
  return hue*lit*falloff*((2.4+2.*bank)*bulb+.13*glow);
}

// Recessed vertical tracks draw a long shadow behind the folded cap.
// Interrupt the tracks with bolted cover plates and dull copper piping.
vec3 mullions(vec2 cell, vec2 pitch, vec2 aa, vec3 night, float seed, float bank, float width) {
  float every=3.+floor(seed*5.);
  float x=(fract(cell.x/every+.5)-.5)*every*pitch.x;
  float y=(fract(cell.y)-.5)*pitch.y;
  vec2 pixel=aa*pitch;
  float radius=.136+.12*fract(4.62*seed);
  float well=stripCoverage(x,radius,pixel.x);
  float lip=stripCoverage(x+radius-.017,.024,pixel.x);
  float pipe=stripCoverage(x-.065,.042,pixel.x);
  float clampRing=stripCoverage(y-.16,.052,pixel.y);
  float fade=1.-smoothstep(.20,.67,width);
  float recess=stripCoverage(x-.078,radius+.11,pixel.x);
  vec3 finish=vec3(.002,.006,.01)+vec3(.095,.126,.136)*lip;
  finish+=vec3(.054,.037,.029)*pipe*(.6+.81*bank);
  finish+=vec3(.077,.086,.103)*clampRing*(1.-lip);
  return mix(night,mix(night*(1.-.48*recess),finish,well),fade);
}
`})),he,ge=e((()=>{he=`// Exterior surfaces shared by the district and observation deck passes.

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

// The taxi looks down into the roof condensers. Keep the rolled rims
// and grille distinct at arm's length, then resolve to a dark vent.
vec3 condensers(vec2 p, vec2 span, vec2 pixel, vec3 zinc) {
  vec2 q=abs(p-.5*span)-vec2(0.,.25*span.y);
  float r=length(q);
  float aa=max(.005,.72*length(pixel));
  float rim=stripCoverage(r-.811,.044,aa);
  float drain=stripCoverage(r-.875,.016,aa);
  float well=1.-smoothstep(.794-aa,.794+aa,r);
  float grille=stripCoverage(fract(r*10.)-.5,.081,aa*10.);
  float brace=stripCoverage(min(q.x,abs(q.y)),.018,aa);
  float blade=.5+.5*cos(7.*atan(q.y,q.x+.0001)-r*3.6);
  float hub=1.-smoothstep(.122-aa,.122+aa,r);
  vec3 fan=vec3(.013,.026,.038)*(.7+blade*(1.-smoothstep(.031,.13,aa)));
  fan+=vec3(.07,.089,.092)*(.52*grille+.52*brace+hub);
  vec3 c=mix(zinc,fan,well);
  c+=vec3(.09,.12,.14)*(rim-.11*drain)*(.63-.31*q.y);
  return mix(c,zinc, smoothstep(.23,.67,aa));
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
  normal=normalize(normal);
  float edge = min(p.x,span.x-p.x);
  float top = span.y-p.y;
  // Keep the old brick stock down by the piers and below the newer towers.
  // Short glazed spans high off the street are the enclosed footbridges.
  bool brick = !curved && span.y>6. && span.y<42. && point.y+top<47. && seed>.16 && seed<.54;
  bool bronze = !brick && !curved && span.y>5. && seed<.31;
  bool flats = !brick && !curved && span.y>5. && seed>.66;
  bool tower = !brick && span.y>12. && span.x>4.;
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
    float bank=hash(vec2(tile.y,seed*57.));
    if(tower) {
      float temp=hash(floor(tile/vec2(flats?1.:4.,1.))+seed*321.);
      lamp=mix(vec3(.32,.72,.92),vec3(1.,.5,.19),step(1.-warm*.86,temp));
      lamp=mix(lamp,vec3(.79,.86,.94),.54*fract(7.32*temp));
      occupancy*=.29+.71*smoothstep(.03,.51,bank);
    }
    vec2 extent = bronze ? vec2(.279,.323) : flats ? vec2(.353,.309) : vec2(.462,.354);
    if(tower && !flats) extent.y-=.062*step(.37,fract(seed*3.4));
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

    }

    vec3 reflected = reflect(gaze,normal);
    float grazing = 1.-abs(dot(gaze,normal));
    float sky = .5+.5*cos(17.*reflected.x+7.*reflected.z+seed*23.+point.y*.018);
    vec3 glass = vec3(.003,.013,.024)+vec3(.019,.092,.126)*sky*sky*(.29+.71*grazing);
    bool plant=tower && count.y>11. && mod(tile.y+floor(seed*14.),8.+floor(7.*seed))<1.;
    if(tower && detail>0.) {
      float wet=textureLod(runoff,p*vec2(.073,.004)+seed,clamp(log2(18.7*pixel.x),0.,5.)).r;
      vec3 street=acrossStreet(point,reflected,seed,uv,room,width,wet);
      vec3 pane=glass*(.26+.41*room)+street*(.48+.86*grazing);
      float border=min((extent.x-d.x)*pitch.x,(extent.y-d.y)*pitch.y);
      float key=stripCoverage(border-.037,.013,width);
      pane*=.46+.54*smoothstep(.018,.105,border);
      pane+=vec3(.043,.069,.081)*key*(.44+.93*wet);
      glass=mix(glass,pane,detail);
      wall=mix(wall,cladding(wall,uv,p,pitch,pixel,seed,room,wet,street,1.-grazing),detail);
    } else if(detail>0. && !curved){
      float reflection=sin(9.*reflected.x+12.*reflected.z+seed*26.+point.y*.05);
      float reflectedSign=exp(-abs(reflection)*6.)*smoothstep(.22,.62,grazing);
      glass+=accent*reflectedSign*(.049+.1*sky);
      float seal=stripCoverage(d.y-.3,.009,aa.y);
      glass+=vec3(.025,.043,.055)*seal;
    }
    vec3 lit = lamp*(.31+.61*room);
    if(tower) lit*=.47+.72*smoothstep(.18,.81,suite);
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
        if(tower) {
          // Exterior jambs occlude the far side of the lamp at a rake.
          vec2 reveal=(extent-abs(uv-ray*(.116/depth)))*pitch;
          inside*=.23+.77*smoothstep(-.04,.087,min(reveal.x,reveal.y));
          float slats=stripCoverage(fract(21.*uv.y)-.5,.15,21.*aa.y);
          inside*=1.-.66*shade*slats*(1.-smoothstep(.013,.061,aa.y));
        }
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
    if(tower) {
      glass+=practicals(uv,aa,pitch,room,bank,suite)*(1.-.81*occupancy);
      float sill=stripCoverage(uv.y+extent.y+.033,.008,aa.y);
      wall+=sill*lamp*occupancy*.154;
    }
    vec3 night = mix(wall,glass,window);
    if(plant) night=serviceLevel(wall,uv,aa,mix(accent,lamp,.68),suite,room);
    if(tower && detail>0. && width<.67)
      night=mix(night,mullions(cell,pitch,aa,night,seed,bank,width),detail);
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
uniform vec3 districtOrigin;
#endif

void main(){
  vec3 ray = world-cameraPosition;
  vec3 site=world;
  #ifdef MARKET_GLASS
    site-=districtOrigin;
  #endif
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
    if(abs(ink.r-.6)<.001)
      color=condensers(meters,size,pixel,color);
    if (ink.r>.75) {
      vec2 inset = min(meters,size-meters);
      float rim=min(inset.x,inset.y);
      float aa=max(pixel.x,pixel.y);
      color += accent*(.12*stripCoverage(rim,.12,aa)+.093*exp(-3.9*rim));
    }
  } else if (ink.r>.75) {
    float power=.75+.25*sin(seconds*1.7+ink.b*30.);
    if(size.x>2. && size.y<1.2 && abs(side.y)<.5){
      // Two recessed strips in a rain-dark metal channel. Integrate the
      // ribs back into a single soft band at street viewing distances.
      float edge=abs(meters.y/size.y-.5);
      float width=pixel.y/size.y;
      float joint=stripCoverage(fract(meters.x/2.45)-.5,.012,pixel.x/2.45);
      float strip=stripCoverage(edge-.093,.073,width);
      float emission=(.21+1.13*strip+.35*exp(-6.*edge))*(1.-.78*joint);
      color+=accent*power*mix(emission,.65,smoothstep(.27,1.45,width));
    }else color=accent*power;
  } else if (abs(side.y)<.5) {
    if (ink.r<.25)
      color = facade(site,side,ray/dist,meters,size,pixel,ink.b,curved,accent,color);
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
    float height=max(0.,site.y);
    low=exp(-height*.069)*smoothstep(20.,124.,dist);
    vec3 marine=mix(vec3(.002,.016,.032),vec3(.016,.115,.162),exp(-alt*3.2));
    color=mix(color,marine,mist*clamp(air*.61+low*.81+smoothstep(120.,270.,dist)*.52,0.,1.));
  #else
    float flight=smoothstep(39.,150.,cameraPosition.y);
    // At cruising height the lit, wet street layer is below the eye.
    // Carry the blue-black horizon across district boundaries and retain
    // the light from occupied rooms through the shallower air up here.
    vec3 horizon=mix(vec3(.007,.021,.036),vec3(.012,.043,.066),low);
    float upper=(1.-campus)*flight;
    float haze=air*.88+low*.7*(1.-air*.88);
    color=mix(color,mix(fog,horizon,upper),mist*haze*(1.-.85*campus*flight-.31*upper));
  #endif
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
#endif
`}));function _e(){let e=new Uint8Array(524288),t=2099;function n(){return t=Math.imul(1664525,t)+0x3c6ef35f>>>0,t/4294967296}function i(t,n,r,i){let a=(n*512+t)*4;e[a]=r*(i?1:.42),e[a+1]=r*(i?.58:.86),e[a+2]=r*(i?.28:1),e[a+3]=255}let a=0;for(;a<512;){let e=9+Math.floor(28*n()),t=8+Math.floor(42*n()),r=n()<.42,o=n()<.27;for(let s=0;s<t;s++){let t=s*5+1,c=n(),l=n()>.55;for(let s=0;s<e&&a+s<512;s++)if(o&&s===0)for(let e=0;e<5;e++)i(a,t+e,110+64*n(),r);else if(s%3!=0&&c+n()>1.12){let e=64+185*n();i(a+s,t,e*.61,l||r),i(a+s,t+1,e,l||r),n()<.52&&i(a+s,t+2,e*.43,l||r)}}let s=e*.24;for(let n=0;n<e&&a+n<512;n++)(n<s||n>e-s)&&i(a+n,t*5,177,r);a+=e+2+Math.floor(n()*6)}let o=new m(e,512,256);return o.wrapS=c,o.magFilter=r,o.minFilter=x,o.generateMipmaps=!0,o.needsUpdate=!0,o}function ve(){return ye??=_e(),{opposite:{value:ye.clone()},runoff:{value:le()}}}var D,ye,be=e((()=>{T(),ce(),me(),ge(),D=pe+`
`+he}));function xe(e,t){let n=new Set;function r(e){e instanceof u&&!e.isRenderTargetTexture&&n.add(e)}e.traverse(e=>{if(!t&&(e instanceof h||e instanceof _)&&n.add(e),e instanceof w||e instanceof f||e instanceof g){(t||!(e instanceof _))&&n.add(e.geometry);for(let t of[e.material].flat())if(!n.has(t)&&(n.add(t),Object.values(t).forEach(r),t instanceof E))for(let e of Object.values(t.uniforms))r(e.value)}});for(let e of n)e.dispose(),!t&&e instanceof S&&e.image instanceof HTMLCanvasElement&&(e.image.width=0,e.image.height=0)}function Se(e){xe(e,!0)}function Ce(e){xe(e,!1),e.clear()}function we(e){e.throwIfAborted();let t=new p;return e.addEventListener(`abort`,()=>Ce(t),{once:!0}),t}var Te=e((()=>{T()}));function Ee(e){let t=Math.floor(e+86400)%86400;return[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function De(e){return e<-124?`Before the signal`:e<-60?`Harbor signal`:e<-12?`Airspace closed`:e<0?`Final count`:e<22?`Liftoff`:e<60?`In the clouds`:`All clear`}function Oe(e){return e>=-120&&e<-117?`Three chimes sound across the harbor.`:e>=-117&&e<-110?`Attention, Seattle residents. Please direct your attention toward Elliott Bay.`:e>=-60&&e<-53?`City FM  /  All flights are holding over downtown.`:e>=-10&&e<-4?`City FM  /  Cascadia is cleared for departure.`:e>=60&&e<63?`Three chimes sound across the harbor.`:e>=63&&e<71?`Thank you for your cooperation. Those remaining on Earth may resume normal activities.`:``}function ke(e,t=!1,n=O,r=74){let i=e=>Number.isFinite(e)?k(e,n,r):-9,a=i(e),o=t&&a<r,s=performance.now();function c(e=performance.now()){if(!o)return a;let t=a+Math.max(0,e-s)/1e3;return t>=r?(a=r,o=!1,r):t}function l(e,t=!1){a=i(e),s=performance.now(),o=t&&a<r}return{time:c,seek:l,get playing(){return o},pause:()=>l(c()),resume:()=>l(a===r?-9:a,!0)}}var Ae,O,k,A,j=e((()=>{Ae=-720,O=-124,k=(e,t,n)=>Math.max(t,Math.min(n,e)),A=(e,t,n)=>{let r=k((n-e)/(t-e),0,1);return r*r*(3-2*r)}}));function je(e){let t=Math.max(e,0),n=7.8+.232*t**2+9e-4*t**3,r=A(-11,-1.25,e),i=A(-2.3,1.6,e);return{height:n,power:r,burn:i,drive:(.22*r+.78*i)*(1-A(25,37,e)),blackout:A(-60,-36,e)*(1-A(60,71,e)),light:(.13*r+.87*i)*(.68+.32*Math.exp(-(((e-3)*.25)**2)))*(1-A(18,43,e))}}var M,Me,Ne=e((()=>{j(),M={x:-94,y:0,z:-238,yaw:.31},Me=[[-42,-13],[-42,13],[42,-13],[42,13]]})),Pe,Fe=e((()=>{Pe=`varying vec3 p;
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
`}));function N(e,t,n,r,i,a,o,s=a,c=o){let l=[],u=[];for(let[e,[t,n]]of G.entries()){l.push(t*a,r,n*o,t*s,i,n*c);let d=e*2,f=(d+2)%(G.length*2);u.push(d,d+1,f+1,d,f+1,f),e>0&&f!==0&&u.push(0,d,f,1,f+1,d+1)}let f=new re;f.setAttribute(`position`,new d(l,3)),f.setIndex(u);let p=f.toNonIndexed();p.computeVertexNormals(),e.shape(p,t,n,0,0)}function Ie(e,t,n){let r=[7356708,0xffbd67,0xc36526,0xffedab,0xcf783d,0xffcd79,3429744,0xfdab47,3153175,0xed914b,0xffdda1],i=new o;function a(a,o,s,c,l=!1){N(e,F,a,o,o+2.9,s,c),N(e,R,a,o,o+.43,s+.45,c+.48),N(e,L,a,o+2.59,o+3.16,s+.91,c+.78,s+.64,c+.46),l&&N(t,V,a,o+2.68,o+2.96,s+.97,c+.81);for(let[e,[u,d]]of G.entries()){let[f,p]=G[(e+1)%G.length],m=(f-u)*s,h=(p-d)*c,g=Math.hypot(m,h),_=Math.max(1,Math.round(g/(l?3.75:2.64))),v=g/_,y=h/g,b=-m/g,x=i.clone().rotateY(Math.atan2(y,b));for(let i=0;i<_;i++){let f=Math.floor((e+7)*17+o*7+i*7.31),p=(i+.5)/_,g=a+u*s+p*m,S=d*c+p*h,C=l?[V,2253712,0xa7e9f3,H][f%4]:r[f%r.length],w=l?1.61:f%7==2?.92:1.46;t.shape(x,C,g+y*.081,o+2.24-w/2,S+b*.081,v*.83,w,v*.83),!l&&f%5==0&&t.shape(x,3484198,g+y*.113,o+1.17,S+b*.113,.34,.92,.34),i%4==1&&C!==3153175&&n.add(g+y*.27,o+1.64,S+b*.27,l?1607318:9518610,3.39,1.67)}}}a(0,11.8,55,16.6),a(0,14.96,52,15.9),a(0,18.12,37,13.2);for(let r of[-1,1]){let i=r*41;N(e,P,i,18.12,22.42,7.6,8.2,5.8,6.7),N(e,L,i,20.8,22.51,6.62,7.53,9.28,10.75),a(i,22.51,9.2,10.78,!0),N(e,P,i,25.67,26.72,8.93,10.2,6.5,7.18);for(let a of[-1,1])e.box(L,i,27.14,a*4.1,6,.86,1.5),e.tube(I,i-3*r,28.23,a*4.1,.21,2.11),t.box(B,i-3*r,29.42,a*4.1,.49,.4,.49),n.add(i-3*r,29.53,a*4.1,B,2.75);e.shape(new l(2.15,14,8),L,i+r*1.1,26.34,0,1,.92,1)}}function Le(e,t,n){N(e,P,0,2.18,4.19,45,9,59,16.3),N(e,I,0,4.19,6.72,59,16.3,66,20),N(e,F,0,6.72,7.47,66.56,20.41),N(e,R,0,7.47,8.52,66.12,20,67,20.65),N(t,2929848,0,8.52,8.79,67,20.65),N(e,P,0,8.79,11.17,47,13.92),N(e,I,0,11.17,11.8,56,17.1);for(let r of[-1,1]){for(let n=-7;n<=7;n++){let i=n*5.65;e.box(n%4==0?z:L,i,9.96,r*16.46,.61,2.87,1.06,-Math.sign(n)*.44),t.box(n%5==0?5913906:B,i,10.16,r*14,4.71,1.46,.24),e.box(I,i,6.17,r*19.4,4.98,.89,.97),n%2==0&&t.box(H,i,7.04,r*20.43,1.1,.38,.21),e.box(I,i,2.18,r*7,4.67,.73,3.49)}e.box(I,r*62,9.3,0,3.73,1.04,16.4),e.box(z,r*64,9.28,0,.54,1.09,17.24);for(let i of[-1,1]){e.box(L,r*57,10.21,11.4*i,7.1,3.14,2.42,.23*r),e.box(P,r*58,11.68,11.4*i,5.89,.67,2.89),t.box(B,r*58,12.14,11.4*i,4.57,.32,1.21);let a=r<0?V:0xff3921;t.box(a,r*66.71,8.24,7.02*i,.64,.62,1.46),n.add(r*67.1,8.29,7.02*i,a,4.9),e.box(P,r*27.4,6.63,i*19.92,9.6,3.3,1.62);for(let n of[-3.27,0,3.27])e.box(z,r*27.4+n,6.84,i*20.72,1.45,3.46,.59,r*.29),t.box(B,r*27.4+n,6.92,i*21.04,.52,1.91,.12,r*.29);for(let t of[-1.55,1.55])e.box(I,r*25+t,15.43,i*16.67,1.95,7.7,1.89,r*.24),e.box(L,r*25+t,15.46,i*17.68,.79,7.71,.23,r*.24)}e.box(I,0,3.21,r*13.05,62,2.16,3.8),e.box(z,0,2.68,r*14.69,60,.86,.86),t.box(B,0,2.03,r*13.12,51,.27,.39);for(let n=-5;n<=5;n++)e.box(P,n*5.3,3.09,r*13.58,.81,2.43,4.18),t.box(H,n*5.3,1.82,r*14.19,.48,.21,.51)}e.box(F,0,1.73,0,85,1.24,9.42);for(let n=-10;n<=10;n++)e.box(I,n*3.97,1.26,0,2.39,.75,8.18),t.box(n%4==0?V:3429475,n*3.97,.83,0,.45,.2,4.68)}function Re(e,t,n,r){N(e,I,0,21.26,22.5,29,8.8,25,7.2),N(e,F,0,22.5,23.02,24,6.2);for(let n=-7;n<=7;n++)e.box(R,n*3.1,23.09,0,2.86,.26,11.8),t.box(0xa36f4a,n*3.1,23.25,0,.36,.15,10.06);function i(t,n,r,i){let o=new a(i.map(([e,t])=>new ee(e,t))),s=new C(o,{depth:r,bevelEnabled:!1});e.shape(s,t,0,0,n-r*.5)}for(let n of[-1,1]){let a=n*8.24;e.box(I,9,21.97,a,24,1.65,4.9),i(P,a,3.87,[[-3,22.6],[7,26.7],[13.8,34.4],[19.3,34.4],[16.7,22.6]]),i(z,a,3.96,[[2,22.6],[15.2,34.5],[18.3,34.5],[10.1,22.6]]),i(L,a,3.81,[[18.27,22.6],[20.4,31.47],[22.1,30.86],[21,22.6]]),t.box(V,16.52,34.62,a,5.64,.47,3.98),t.box(H,12.76,28.55,a+n*2.07,.4,11.2,.22,-.6),r.add(16.5,34.93,a,3134709,4.26,1.55),e.box(P,-13,22.35,a,12,2.03,5.17);for(let t=0;t<5;t++)e.box(L,-17+t*2,23.63,a,.68,.76,4.14,-.28);for(let r=-4;r<=4;r++){let i=r*6.8;e.box(I,i,21.43,n*12.04,6.43,.39,1.59),t.box(B,i,21.69,n*12.04,1.72,.21,.64)}}e.tube(P,-16,25.49,0,2.13,4.75),e.tube(L,-16,31.2,0,.38,8.2),e.tube(I,-16,30.92,0,1.04,1.98),e.box(L,-16,32.03,0,8.43,.38,.69),e.box(I,-16,34.68,0,4.31,.43,.76),n.tube(16724e3,-16,35.73,0,.84,1.19)}function ze(e,t){function n(e){return new te(e.map(([e,t])=>new ee(e,t)),32)}let r=n([[6.61,1.07],[6.58,1.92],[7.63,3.61],[7.63,5.86],[6.7,7.48],[0,7.48]]),i=n([[4.57,.41],[5.24,0],[5.94,0],[6.61,.43],[6.61,1.07]]),a=n([[7.18,2.82],[7.58,3.38]]),o=n([[0,1.76],[3.37,1.76],[4.57,.41]]),s=n([[7.63,4.04],[7.89,4.3],[7.89,5.54],[7.63,5.81]]);for(let n of[-42,42])for(let c of[-13,13]){e.shape(r,P,n,0,c),e.shape(s,I,n,0,c),t.shape(i,0xffdb7a,n,0,c),t.shape(a,0xff7620,n,0,c),t.shape(o,0xff9742,n,0,c),t.tube(0xfff6c2,n,1.51,c,2.74,.52);for(let t=0;t<16;t++){let r=t*Math.PI/8,i=new y(.68,3.66,.74).rotateY(r);e.shape(i,t%4==1?z:L,n+Math.sin(r)*7.8,4.67,c+Math.cos(r)*7.8)}}}function Be(){let e=new s;e.name=`Midnight liner`;let t=new n,r=new n,a=new n,o=new n,c=new de;Le(t,r,c),Ie(t,r,c),Re(t,r,o,c),ze(t,a);let l=new i(0),u=new E({vertexColors:!0,uniforms:{thrust:l},vertexShader:`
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
      }`,fragmentShader:Pe});e.add(new w(t.geometry(),u));function d(t){let n=new ie({vertexColors:!0,fog:!1,toneMapped:!1});return n.polygonOffset=t===r,n.polygonOffsetUnits=-1,e.add(new w(t.geometry(),n)),n.color}d(r);let f=d(a),p=d(o);c.attach(e);function m(e,t){l.value=t,f.setRGB(.32+t*2.1,.082+t*1.46,.041+t);let n=e/2.8-Math.floor(e/2.8),r=Math.min(Math.abs(n-.1),Math.abs(n-.23));p.setScalar(.09+2.5*Math.exp(-r*r*1150))}return m(0,0),{root:e,update:m}}var P,F,I,L,R,z,B,V,H,U,W,G,Ve=e((()=>{T(),t(),fe(),Fe(),P=1585737,F=925229,I=4547706,L=0xa3bec8,R=1471351,z=0xde703a,B=0xffad46,V=6681599,H=0xffecb6,U=[[1,.41],[.947,.72],[.786,.958],[.636,1]],W=[...U,...U.map(([e,t])=>[-e,t]).reverse()],G=[...W,...W.map(([e,t])=>[-e,-t])]}));function He(e){let t=new n,r=new de,i=728101,a=2704209,o=4219507,c=0xffbe64;t.box(i,0,-.9,0,167,4.7,10);for(let e of[-1,1]){t.box(i,0,.1,e*25,173,5.9,9),t.box(o,0,3.3,e*25,173,.66,9.2),t.box(i,0,4,e*24,173,.91,2.2);for(let n=-14;n<=14;n++){let i=n*5.9;t.box(a,i,.3,e*29.6,1.14,5.8,.7),t.box(c,i,1.4,e*30,2.8,.3,.5),n%2==0&&r.add(i,1.38,e*30,c,2.8),n%4==0&&t.box(a,i,4.45,e*25,1.3,1.8,3.7)}t.box(i,e*74,.44,0,19,5.65,47);for(let n of[-1,1]){let s=e*78,l=n*22;for(let e of[-1,1])t.box(a,s+e*3.8,17,l,1.3,32,2.8);for(let e=0;e<6;e++){let n=5+e*4.7;t.box(o,s,n,l,9,.43,3.4),t.box(a,s,n+2.3,l,8.93,.73,1.8,e%2?.55:-.55),e%2==0&&t.box(8452863,s,n+.5,l+1.81,5,.38,.33)}t.box(i,s,33,l,11,3.2,5),t.box(c,s,33.5,l+2.53,8,.6,.4),t.tube(a,s,38,l,.44,8),r.add(s,42,l,0xff3025,6),r.add(s,33.1,l+3,c,4.9)}}for(let e=-3;e<=3;e++){let n=e*18;Math.abs(n)>23||t.box(a,n,1.1,0,6,3,49)}t.mesh(e,!0).material.fog=!1,r.attach(e);let l=[-1,1].map(t=>{let r=new n;r.box(9654850,10,0,0,22,1.5,3),r.box(i,16,1.2,0,13,1.1,2),r.box(o,21,0,0,2.2,3,5);for(let e=0;e<=6;e++)r.box(c,e*3,0,1.6,1.4,.32,.46);let a=new s;a.position.set(t*76,16,0),a.rotation.y=t===-1?0:Math.PI,e.add(a);let l=r.mesh(a,!0);return l.material.fog=!1,l});return e=>{for(let t of l)t.rotation.z=1.34*A(-27,-11,e)}}var Ue=e((()=>{T(),t(),fe(),j()})),We,Ge=e((()=>{We=`uniform sampler2D grain;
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
`})),Ke,qe=e((()=>{Ke=`// The local x coordinate is transverse to each nozzle as seen by this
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
`}));function Je(e){let t=new s;t.name=`Midnight departure`,t.position.set(M.x,M.y,M.z),t.rotation.y=M.yaw;let n=Be();n.root.name=`Cascadia`;let r=He(t);t.add(n.root);let i={grain:{value:ae()},seconds:{value:0},height:{value:0},light:{value:0},extent:{value:0},drive:{value:0},power:{value:0}},a=new h(new o(1,1),new E({uniforms:i,fragmentShader:Ke,vertexShader:`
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
    }`,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0}),4);a.name=`Lift engines`,a.frustumCulled=!1,a.renderOrder=2;let c=new b;Me.forEach(([e,t],n)=>a.setMatrixAt(n,c.makeTranslation(e,.46,t))),n.root.add(a);function l(n,r,a,o,s){let c=new ne(r,a,o),l=new y(r*2,a*2,o*2),u=new E({uniforms:{...i,bounds:{value:c}},defines:{STEPS:e?10:18,[s.toUpperCase()]:1},transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 point, eye;
    void main(){
      point=position;
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:We}),d=new w(l,u);return d.position.y=n,d.name=s===`ceiling`?`Storm shelf`:s===`trail`?`Exhaust trail`:`Steam over berth`,d.renderOrder=s===`ceiling`?5:s===`trail`?3:4,t.add(d),d}l(27,138,31,68,`steam`),l(186,245,74,156,`ceiling`);let u=l(94,124,86,54,`trail`);return{root:t,update(e,t){r(e),u.visible=e>10&&e<56;let{height:o,drive:s,power:c,light:l}=t;n.root.position.y=o,n.root.visible=e<35,n.update(e,s),i.height.value=o,i.drive.value=s,i.power.value=c*(1-A(16,37,e)),i.seconds.value=e,i.light.value=l,i.extent.value=2+s*Math.min(82,o+2),a.visible=s>.001}}}var Ye=e((()=>{T(),oe(),Ve(),Ue(),Ne(),Ge(),qe(),j()}));function Xe(e,t){if(e.transparent||e instanceof ie&&!e.fog){if(e instanceof E){if(!e.fragmentShader.includes(`gl_FragColor`))return;e.uniforms.service=t;let n=e.fragmentShader.lastIndexOf(`}`);e.fragmentShader=$e+e.fragmentShader.slice(0,n)+J+e.fragmentShader.slice(n)}else{let n=e.customProgramCacheKey(),r=e.onBeforeCompile;e.customProgramCacheKey=()=>n+` / departure`,e.onBeforeCompile=(n,i)=>{r.call(e,n,i),n.uniforms.service=t,n.fragmentShader=$e+n.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>`+J)}}e.needsUpdate=!0}}function Ze(){let e=new WeakSet,t=new WeakMap,n=new WeakMap,r=q.map(()=>new i(1));function a(i){let a=[];i.traverse(n=>{if(n.name===K||Qe.test(n.name)){let e=t.get(n)??n.position.clone();t.set(n,e),a.push({group:n,base:e})}let i=q.findIndex(e=>e.test(n.name));i<0||n.traverse(t=>{if(!(t instanceof w||t instanceof f))return;let n=t.material;n instanceof v&&!e.has(n)&&(e.add(n),Xe(n,r[i]))})});let o={fleets:a,children:i.children.length};return n.set(i,o),o}function o(e,t){let i=n.get(e);i&&i.children===e.children.length||(i=a(e));let o=A(-60,-38,t)*(1-A(60,74,t));for(let{group:e,base:n}of i.fleets){e.position.copy(n);let r=o;if(e.name===K){let n=36*A(-60,-53,t)*(1-A(70,74,t));e.position.z+=n,e.position.y-=2.4*Math.min(n/15,1),r=A(-53,-38,t)*(1-A(60,70,t))}e.position.y+=645*r,e.position.z+=2900*r**4}for(let[e,n]of r.entries()){let r=e*.38%.83;n.value=1-A(-56+r*22,-53+r*22,t)*(1-A(60+r*10,62+r*10,t))}}return Object.assign(o,{prepare:a})}var Qe,K,q,J,$e,et=e((()=>{T(),j(),Qe=/^(traffic|Waterfront air traffic|Seattle Center · upper air lanes|Upper air lanes)$/,K=`Sound Passage · Wenatchee`,q=[/^(Siren of Elliott Bay|Siren projection halo)/,/^(Veyra|VEYRA)/,/^(Somna|SOMNA|Starlight · Space Needle)/,/^(Puget Blooms|Outer waterfront lights)/,/^(Offworld passage|Luna Hotel|Tideline|TIDELINE)/,/^(Memora|MEMORA)/,/^(Helix · (selection|family planning)|HELIX|Civis|CIVIS)/,/^(Columbine|Anna · Westlake|Iridescent flight feathers|Moonglass wings)/,/^(Sunbreak ·|SUNBREAK ·)/,/^Science and arts ·/],J=`
if(service<.001)discard;gl_FragColor.rgb*=service;gl_FragColor.a*=service;
`,$e=`uniform float service;
`})),tt,nt=e((()=>{tt=`// Multiple paths of firelight across the dark troughs. Compare a broken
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
`}));function rt(){let e={value:new ne},t={value:0},n={value:0},r={value:0},i={uBerth:e,uGlow:t,uHeight:n,uDark:r},a=new WeakSet;function o(e,t){if(!e?.isShaderMaterial||a.has(e))return;let n=t(e.fragmentShader);n!==e.fragmentShader&&(a.add(e),Object.assign(e.uniforms,i),e.fragmentShader=`uniform vec3 uBerth;
uniform float uGlow,uHeight,uDark;
`+n,e.needsUpdate=!0)}function s(e){let n=t=>e.getObjectByName(t)?.material;o(n(`bay`),e=>e.replace(`vec3 harbor(`,tt+`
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
      color+=glints*`));let r=n(`rain`);r?.uniforms.uGlow&&(r.uniforms.uGlow=t),e.traverse(e=>{e instanceof w&&e.material.fragmentShader===D&&o(e.material,e=>e.replace(`gl_FragColor=vec4(color,1.);`,`
    float row=fract(dot(floor(world.xz*.037),vec2(.44,.31)));
    float outage=smoothstep(.05+.51*row,.48+.51*row,uDark);
    float facingBay=max(0.,dot(side,normalize(uBerth-world)));
    color=color*(1.-outage*.74)+vec3(.27,.089,.011)*facingBay*uGlow;
    gl_FragColor=vec4(color,1.);`))})}return{attach:s,update(i,a){e.value.copy(i),n.value=a.height,t.value=a.light,r.value=a.blackout}}}var it=e((()=>{be(),T(),nt()}));function at(e){return-ft*Math.max(0,Math.min(1,(e-4)/22))}function ot(e,t){return e===`hill`?139.4-t:-11-t}function st(e){return e===`hill`?ht:gt}function ct(e,t){return e===`hill`?30-t:t}function lt(e,t,n){return e?t:t>0||t<-4?-1/0:-Math.hypot(t,2.8*Math.max(0,Math.abs(n)-Y))}function ut(e,t){return e===`hill`?t.z>pt:t.z<mt}function dt(e,t,n,r,i){let a=e===`hill`,o=a?0:-7;return!t&&(ut(e,n)||!ut(e,{x:r,z:i})||n.x<o-1.46||n.x>o+1.46)?!1:(n.x=Math.max(o-Y,Math.min(o+Y,r)),n.z=a?Math.min(135.6,i):Math.max(-41+X,i),!0)}var ft,Y,X,pt,mt,ht,gt,_t=e((()=>{se(),ft=12-ue-8,Y=1.46,X=3.8,pt=102.3,mt=-10.44,ht=[0,8+ft,139.4],gt=[-7,-ue,-11]}));function vt(e){let t=e.createGain();t.connect(e.destination);let n=e.createGain();n.connect(t);let r=e.createGain();r.gain.value=0;let i=e.createBiquadFilter();i.type=`lowpass`,i.connect(r).connect(t);let a;function o(){let t=16e3,n=e.createBuffer(2,t*5,t);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let t=0;t<r.length;t++){let n=Math.random()-.5;i+=.016*(n-i),r[t]=(i*2.75+.21*n)*(.83+.17*Math.cos(2*Math.PI*t/r.length+e))}for(let e=0;e<28;e++){let e=Math.floor(Math.random()*r.length),n=(720+Math.random()*760)*2*Math.PI/t;for(let t=0;t<1100;t++)r[(e+t)%r.length]+=.11*Math.sin(t*n)*Math.exp(-t/194)}}let r=e.createBufferSource();return r.buffer=n,r.loop=!0,r.connect(i),r.start(),r}let s=0;function c(t=0){if(t=Math.max(0,Math.min(30,t)),t===s)return;s=t;let c=Math.min(1,t/X,(30-t)/X);c>0?a??=o():(a?.stop(),a=void 0),n.gain.setTargetAtTime(1-c,e.currentTime,.085),r.gain.setTargetAtTime(.4*c,e.currentTime,.085),i.frequency.setTargetAtTime(2440-1620*t/30,e.currentTime,.12)}function l(n){t.gain.setTargetAtTime(n?.04:1,e.currentTime,.14)}return{outside:n,update:c,headphones:l}}var yt=e((()=>{_t()}));function bt(e,t){let n=e.currentTime+.045;function r(t,r,i,a){let o=n+t;function s(t,n,i){let a=e.createOscillator(),s=e.createGain();a.frequency.value=r*t,s.gain.setValueAtTime(0,o),s.gain.linearRampToValueAtTime(n,o+.012),s.gain.exponentialRampToValueAtTime(1e-5,o+i),a.connect(s).connect(e.destination),a.start(o),a.stop(o+i),a.onended=()=>s.disconnect()}s(1,i,a),s(2.008,i*.16,a*.48),s(.5,i*.46,a*1.2)}r(0,587.33,.076,.64),r(.112,880,.06,.73),r(.246,1174.66,.051,1.04),t&&(r(.43,659.26,.054,1.1),r(.59,739.99,.048,1.24),r(.78,293.66,.066,1.82),r(.81,880,.044,1.52),r(.86,1174.66,.044,1.74))}e((()=>{}));function xt(e){let t;return{start(n,r=n.destination){t?.dispose(),t=void 0;let i=e(n,r);return t=i,{dispose(){t===i&&(t=void 0,i.dispose())}}},update(...e){t?.update(...e)},reset(){t?.reset()}}}function St(e,t){let n=document.querySelector(`#sound`),r,i,a,o;function s(e){t(e?i:void 0),n.setAttribute(`aria-pressed`,String(e)),n.title=e?`Mute sound`:`Enable sound`,n.setAttribute(`aria-label`,n.title)}n.hidden=!0,s(!1);let c=new AbortController;try{let e=new URLSearchParams(location.search).get(`from`),t=sessionStorage.getItem(`walkSound`);sessionStorage.removeItem(`walkSound`);let r=performance.getEntriesByType(`navigation`)[0];if(t&&t===e&&r?.type===`navigate`){let e={signal:c.signal,capture:!0},t=()=>{n.hidden||document.hidden||i||document.querySelector(`dialog[open]`)||n.click()};window.addEventListener(`pointerup`,e=>{e.isTrusted&&e.button===0&&e.target instanceof Element&&e.target.closest(`#scene, #stick`)&&t()},e),window.addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||e.isTrusted&&/^(Key[WASD]|Arrow(Up|Down|Right|Left))$/.test(e.code)&&t()},e)}}catch{}function l(){c.abort();let e=i;i=void 0,o?.update(),o=void 0,a?.dispose(),a=void 0,e&&e.state!==`closed`&&e.close(),s(!1)}return document.addEventListener(`visibilitychange`,()=>{document.hidden&&l()}),n.onclick=async()=>{if(c.abort(),i)return l();if(!r||document.hidden)return;let t;try{if(t=new AudioContext,i=t,await t.resume(),i!==t)return;o=vt(i),a=r(i,o.outside),s(!0),e()}catch{i===t&&l()}},{chime(e){i?.state===`running`&&a&&bt(i,e)},headphones(){let e=i&&o?o:void 0,t=e?i:new AudioContext;return{ctx:t,listen(t){e?.headphones(t)},release(){e?.headphones(!1),!e&&t.state!==`closed`&&t.close()}}},passage(e){o?.update(e)},attach(t){if(t!==r&&(r=t,n.hidden=typeof AudioContext>`u`,i&&a&&o)){a.dispose(),a=void 0;try{a=r(i,o.outside),e()}catch{l()}}}}}var Ct=e((()=>{yt()})),wt,Tt=e((()=>{wt=`/world/assets/departures-tcFvKQhC.mp3`}));function Et(e,t){Z.has(e)!==t&&(t?Z.add(e):Z.delete(e),Q.get(e)?.(t))}function Dt(e,t,n,r){let i=!!r,a=i?24:20,o,s,c=i,l=e.currentTime+a,u=0;function d(t){s=void 0,t>e.currentTime||(u=6-u,l=t+(u?90:100))}function f(){if(n.aborted||!o||s||Z.has(e))return;let i=c?Math.max(l,e.currentTime):e.currentTime;if(r){let e=r();i>e-7&&i<e+4&&(i=e+4)}let a=e.createBufferSource();a.buffer=o;let p=e.createGain();a.connect(p);for(let e of t)p.connect(e);s={source:a,gain:p.gain,when:i},a.onended=()=>{s?.source===a&&(d(i),c&&f())},a.start(i,u,5.6)}function p(){if(!s)return;let{source:t,gain:n,when:r}=s,i=e.currentTime;i>=r&&n.setTargetAtTime(0,i,.008),t.stop(i<r?i:i+.04),d(r)}function m(t){t?p():(l=e.currentTime+a,c&&f())}return Q.set(e,m),n.addEventListener(`abort`,()=>{Q.get(e)===m&&Q.delete(e)},{once:!0}),Ot(e,n,wt,e=>{o=e,c&&f()}),{get next(){return Z.has(e)?1/0:s?.when??l},update(t){if(c=t<0)return f();s&&(t<4||s.when>e.currentTime)&&p(),t>=4.1&&t<=4.3&&e.currentTime>=l-4&&f()},reset(){c=i,p(),l=e.currentTime+a,u=0,c&&f()}}}async function Ot(e,t,n,r){try{let i=await fetch(n,{signal:t});if(!i.ok)return;let a=await e.decodeAudioData(await i.arrayBuffer());!t.aborted&&e.state!==`closed`&&r(a)}catch{}}var Z,Q,kt=e((()=>{Tt(),Z=new WeakSet,Q=new WeakMap})),At,jt=e((()=>{At=`/world/assets/civic-Bk_M5DHC.mp3`}));function $(e,t,n,r,i){let a=i-r,o=0;for(;o+1<t.length&&t[o+1][0]<=a;)o++;let[s,c]=t[o],l=c;if(a>s&&o+1<t.length){let[e,n]=t[o+1];l+=(n-l)*((a-s)/(e-s))}for(e.setValueAtTime(l*n,Math.max(i,r+s)),o++;o<t.length;o++)e.linearRampToValueAtTime(t[o][1]*n,r+t[o][0])}function Mt(e){let t=e.createBuffer(1,23537,11025),n=t.getChannelData(0),r=2099;for(let e=0;e<n.length;e++)r=Math.imul(r,1664525)+0x3c6ef35f|0,n[e]=r/0x80000000;return t}function Nt(e,t,n,r,i){let a=e.currentTime,o=a-n,s=new Set,c=e.createGain();c.gain.value=0,c.gain.setTargetAtTime(1,a,.008),c.connect(t);let l=e.createBiquadFilter();l.type=`lowpass`,l.Q.value=-3,l.connect(c);let u,d,f=!1,p=!1;function m(e){s.add(e),e.onended=()=>{e.disconnect(),s.delete(e),p&&!s.size&&c.disconnect()}}function h(t,n,r,i,s,c){let u=o+s,d=u+r[r.length-1][0];if(d<=a)return;let f=e.createOscillator(),p=e.createGain(),h=e.createStereoPanner();h.pan.value=i,c?$(f.frequency,c,t,u,a):f.frequency.value=t,$(p.gain,r,n,u,a),f.connect(p).connect(h).connect(l),m(f),f.start(Math.max(a,u+r[0][0])),f.stop(d)}let g=i?.031:.054;for(let[e,t]of[[0,587.33],[.47,739.99],[1.02,880]])h(t,g,Rt,-.08,r+e),h(t*2.013,g*.23,zt,.14,r+e);if(i){let t=(e,t,n)=>h(e,t,Ft,n,0,It);t(1,.079,-.17),t(1.014,.035,.22),t(2.002,.045,-.04),t(2.997,.026,.31),t(5.006,.014,-.38);let r=e.createBufferSource();r.buffer=i,r.loop=!0;function s(t,n,i){let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=t,s.Q.value=n;let c=e.createGain();return $(c.gain,Lt,i,o,a),r.connect(s).connect(c),c}s(138,.76,.23).connect(l),s(624,1.12,.045).connect(l),u=e.createGain(),s(1246,28,.083).connect(u).connect(c),m(r),r.start(Math.max(a,o-34),Math.max(0,n+34)%i.duration),r.stop(o+52)}return{cue:r,midnight:o,update(t,n){let a=e.currentTime;if(d!==t&&(d=t,l.frequency.setTargetAtTime(d?1480:6900,a,.105),u?.gain.setTargetAtTime(+!!d,a,.09)),i||!n||f)return;f=!0;let s=o+r+3,p=Math.max(0,a-s),h=(r<0?0:7)+p,g=Math.min(6.65-p,n.duration-h);if(g<=0)return;let _=e.createBufferSource(),v=e.createGain();v.gain.value=0,v.gain.setTargetAtTime(.49,a,.009),_.buffer=n,_.connect(v).connect(c),m(_),_.start(Math.max(a,s),h,g)},stop(t=!1){p=!0;let n=e.currentTime;t||!s.size?c.disconnect():c.gain.setTargetAtTime(0,n,.003);for(let e of s)e.stop(t?n:n+.015)}}}function Pt(e){let t=new AbortController,n=e.createGain();n.connect(e.destination);let r,i,a,o=!1,s=-1/0;function c(){o=!0,Ot(e,t.signal,At,e=>{a=e})}return{update(l,u,d){if(t.signal.aborted)return;let f;u&&(!o&&(l>=-130&&l<-110||l>=50&&l<70)&&c(),l>=-121&&l<-110&&(f=-120),l>=-35&&l<52&&(f=-7),l>=59&&l<70&&(f=60));let p=e.currentTime-l;r&&(r.cue!==f||l<s||Math.abs(p-r.midnight)>.18)&&(r.stop(),r=void 0),s=l,f!==void 0&&(r||=(f===-7&&(i??=Mt(e)),Nt(e,n,l,f,f===-7?i:void 0)),r.update(d,a))},dispose(){t.signal.aborted||(t.abort(),n.disconnect(),r?.stop(!0),r=void 0,i=void 0,a=void 0)}}}var Ft,It,Lt,Rt,zt,Bt=e((()=>{kt(),jt(),Ft=[[-34,0],[-14,.14],[-4,.31],[-.7,.18],[1.6,.78],[6,1],[11,.79],[17,.89],[27,.48],[37,.14],[46,0],[52,0]],It=[[-34,36.71],[-5,43.6],[0,41.2],[3,49],[10,55.2],[17,61.7],[23,59.4],[31,49.2],[46,41.2],[52,41.2]],Lt=[[-34,0],[-1,.045],[1.8,.19],[3.3,1],[6,.54],[9,.8],[17,.45],[21,.63],[36,.25],[52,0]],Rt=[[0,0],[.023,1],[.14,.65],[.44,.24],[.96,.056],[1.85,0]],zt=[[0,0],[.012,1],[.08,.62],[.22,.19],[.66,0]]}));export{ke as A,Ce as B,Ze as C,je as D,M as E,j as F,ve as H,Ee as I,Oe as L,k as M,A as N,Ne as O,O as P,we as R,et as S,Je as T,be as U,Se as V,D as W,ut as _,Ot as a,it as b,Ct as c,lt as d,ct as f,dt as g,_t as h,kt as i,Ae as j,De as k,St as l,at as m,Pt as n,Et as o,X as p,Dt as r,xt as s,Bt as t,st as u,pt as v,Ye as w,rt as x,ot as y,Te as z};