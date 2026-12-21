import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{$ as t,Ft as n,Lt as r,M as i,Pt as a,_ as o,ct as s,d as c,in as l,lt as u,nn as d,on as f,ot as p,r as m,rn as h,st as g,u as _,x as v,zt as y}from"./three-wF71lUfW.js";import{r as b,t as x}from"./search-Clv4d6Z_.js";import{n as S,t as C}from"./air-routes-Cxi52Orx.js";function w(){let e=new Uint8Array(64**3),r=57;for(let t=0;t<e.length;t++)r=Math.imul(r,1664525)+0x3c6ef35f|0,e[t]=r>>>24;let i=new v(e,64,64,64);return i.format=a,i.wrapS=i.wrapT=i.wrapR=n,i.minFilter=i.magFilter=t,i.needsUpdate=!0,i}var T=e((()=>{m()}));function E([e,t,n,r,i,a,s,c]){return{point:new h(e,t,n),reach:new h(1/r,1/i,1/a),tint:new o(s),power:c,score:0}}function D(e){let t=new Map,n=E([0,10,-100,26,12,16,0xff943c,.196]),r=Array.from({length:e},()=>new l),i=Array.from({length:e},()=>new h),a=Array.from({length:e},()=>new o),s=new h,c=new h,u=(e,t)=>t.score-e.score;return{uniforms:{lampCenter:{value:r},lampRadius:{value:i},lampColor:{value:a}},update(o,l,d){let f=o.high?`summit`:d?`street`:o.place;c.copy(l),d&&c.sub(d);let m=o.flight===void 0?1:p.smoothstep(Math.abs(o.flight),0,2),h=t.get(f);h||(h=j[f].map(E),f===`pier`&&h.push(n),t.set(f,h)),n.point.x=o.ferry;for(let e of h){let t=s.subVectors(e.point,c).length(),n=1/Math.min(e.reach.x,e.reach.y,e.reach.z);e.score=e.power/(.4+t/(9+n))}h.sort(u);let g=h[e]?.score??0;for(let t=0;t<e;t++){let e=h[t];if(!e){r[t].w=0;continue}let n=p.smoothstep(e.score,g,g*1.36+1e-4),c=e.point.y>13?1-o.blackout*.83:1-o.blackout*.09;s.copy(e.point),d&&s.add(d),r[t].set(s.x,s.y,s.z,n*e.power*c*m),i[t].copy(e.reach),a[t].copy(e.tint)}}}}var O,k,A,j,M=e((()=>{m(),O=0xff9b45,k=5431295,A=0xff4373,j={street:[[2.7,9.1,-8.65,7,6,5,0xff301d,.26],[-2.8,3,-7.75,2.8,1.26,1.95,0xffc184,.168],[2.45,3,-7.75,2.75,1.26,1.95,0xffc184,.16],[0,2.93,-11.73,4.85,1.35,2.2,0xffc58c,.148],[-7,4.3,-4.5,2.85,5,4.2,0xff3756,.187],[9.4,3.1,-9.7,4.2,3.5,4.5,A,.17],[18.8,3.2,-12.5,5.8,3.3,3.5,k,.166],[26.6,2.6,-1.8,4.8,2.9,4.1,0xffab50,.226],[32,3.2,-16,6,3.8,4.6,0xffca62,.15],[32.8,3.2,-3.1,4,3.3,3,0xff5991,.098],[13.1,4,2.48,6,4.8,3,6087407,.138],[-7.4,1.35,-10.52,2.65,3.1,2.7,O,.205],[-12.5,1.35,-6.52,3.1,3,2.7,O,.18],[-17.5,1.35,-10.52,3.3,3,3.1,0xf95c37,.215],[-23.55,.5,-9.7,4,2.8,2.3,0xff5826,.21],[-32,.66,-6.57,4.45,2.9,2.6,k,.13],[30,3,-8,4,3,3,5753341,.112],[41,2.4,.35,5.6,3,4,0xff531c,.248],[38.3,2.7,-1,1.9,2.6,2.8,O,.172],[0,3,20,7,5,8,k,.12],[68,36,-52.5,22,29,28,0xff9842,.084]],pier:[[0,23,-25,36,33,12,2588159,.151],[0,4.1,-19,6,4,4,7522559,.205],[3.1,3,36,5,3.2,4,O,.168],[-3.1,3,36,5,3.2,4,O,.156],...Array.from({length:6},(e,t)=>[-5.32,3.13,-8.04+(t+.5)*53/6,3.3,3.35,4,t===4?0xff6640:O,.218]),[0,10.8,100.8,4.4,3.6,4.8,O,.21],[0,17,103,7,6,6,0xff3932,.214],[3.1,7.6,75,4.6,4.2,7,4315647,.16],[-2,3.83,53,5.1,4.4,4.5,O,.137],[4,45,98,32,33,42,O,.117],[-32,24,64,23,22,37,k,.093],[80,47,64,27,26,38,A,.125],[-74,51,51,23,32,31,7492607,.109]],westlake:[[2,5.5,-3,7,6.4,8,O,.153],[5.65,3.7,-12.5,3.7,4,8,O,.212],[9.4,2.26,4.45,3.2,2.94,3.3,0xffd37b,.274],[-7,6,-13,8.3,7,5.4,1423615,.161],[-12,3,-6,3.9,4.6,4.1,O,.196],[7,4.4,14,4.2,5,4.2,O,.167],[19,4.4,14,4.2,5,4.2,O,.172],[13,10,10,10,8,15,5428479,.13],[1,20,-5,13,16,12,0xdb4efe,.078]],center:[[48,3.3,-30,14,4.6,14,4705023,.135],[0,4,-19,8,8,7,0xff802a,.145],[0,119,0,13,53,12,2939903,.113],[6,3.32,-57.7,8,4,4,O,.184],[65,4,44.6,9,6,5,0xef3e8e,.159],[86,3,-26,6.5,6,11,k,.169],...[28,44,60,76].map((e,t)=>[e,4.4,2,5,5.5,6,t%2?O:k,.179]),...[-51,31].flatMap(e=>Array.from({length:7},(t,n)=>[n*16-24,4.43,e,5.9,5.7,6,n%2?O:k,.19]))],rail:[[30,11,10,18,6,7,O,.164],[122,22,5,32,24,16,6871551,.135],[245,14,13,28,10,13,0xff4162,.127],[348,24,6,30,24,22,k,.14],[426,14,11,22,9,8,O,.139],[469,11,-1,21,8,22,0xff2980,.13],[496,11,-76,12,5,12,k,.154]],summit:[[-765,25,245,80,84,73,3644671,.136],[-1046,1,-121,156,36,249,0xff7436,.139]]}}));function N(e){let t=I[e],n=S(e),r=n.sample(t),i=n.sample(t+.08),a=n.sample(t-.08),s=new h(i.x-a.x,0,i.z-a.z).normalize(),{x:c,z:l}=s,u=e===`center`?.48:e===`pier`?.61:.74,d=new g().set(-l,0,c,0,1,0,-c*u,0,-l*u),f=new h(r.x,r.y-1.8,r.z),p=e===`pier`?new h(0,27,-25):e===`center`?new h(0,156,0):new h(8,12,5),m=f.clone().addScaledVector(s,-12);return m.y-=9,{at:t,axis:d,station:f,beacon:p,warm:m,origin:n.origin,cabin:n.cabin,color:new o(e===`westlake`?0xff8351:e===`center`?3464675:4430591)}}function P(){let e=new Map,t=Array.from({length:6},()=>new l),n=Array.from({length:6},()=>new h),r=Array.from({length:6},()=>new o),i=new h,a=new g,s=new h,c=new h,u=new o,f=new h,m=new d,_=``;return{uniforms:{origins:{value:t},radii:{value:n},shades:{value:r},bank:{value:i},axes:{value:a},lamp:{value:s},beacon:{value:c},tint:{value:u},lane:{value:m},departurePoint:{value:f}},update(o){let{place:l,flight:d}=o,h=o.high?`summit`:d!==void 0&&d<0?`street`:l;if(_!==h){for(let[e,i]of t.entries()){let t=F[h][e];if(!t){i.w=0;continue}let[a,o,s,c,l,u,d,f]=t;i.set(a,o,s,f),n[e].set(1/c,1/l,1/u),r[e].setHex(d)}_=h}if(m.set(0,0),d===void 0||l===`street`||l===`rail`)return 0;let g=e.get(l);g||(g=N(l),e.set(l,g)),f.copy(g.origin);let v=d-g.at,y=p.smoothstep(v,-8,-4.5)*(1-p.smoothstep(v,2.15,4.85)),b=l===`pier`?p.smoothstep(o.glow,.03,.56):0;return m.set(v+7.52,y*(1-b)),i.copy(g.station),i.x+=v*1.55,i.z-=v*.34,a.copy(g.axis),s.copy(g.warm),c.copy(g.beacon),u.copy(g.color).multiplyScalar(.42),g.cabin(d)}}}var F,I,L=e((()=>{m(),C(),F={street:[[-2,3.76,-5.84,12,3.3,4.2,0xff8363,.036],[7,19,-34,69,13,19,6412026,.045],[-17,-.55,-8.6,18,1.28,2.18,0x99cfe9,.069],[25,1.71,-8.7,26,2.08,6.7,6928873,.046],[42,2.25,-.54,4.6,1.88,2.3,0xff844b,.081],[2.4,2.05,7.1,13.9,2.8,12.3,6731239,.022]],pier:[[0,2.6,-29,98,6.8,15,4962814,.064],[1,1.65,-1,10,2.2,18,7585245,.017],[1,5,73,16,4.9,12,5421527,.033],[7,25,46,115,24,25,5621466,.022],[0,4,-134,160,10,63,5151679,.018],[0,2.1,-85,140,5.4,19,5613517,.023]],westlake:[[5,6,-1,9,6,26,0xff9e64,.026],[1,19,-22,40,15,14,5032937,.049],[31,6,10,18,8,28,5167094,.032],[-13,3,1.4,8,2.3,6.5,5750751,.034]],center:[[48,2.1,-30,16,4.7,16,8637183,.039],[-25,44,-10,61,21,81,4567777,.014],[17,2.4,-50,55,3.4,11,0xf5ae74,.021],[59,3,33,24,3.4,9,0xe475a8,.022],[0,3,11,19,5,26,5750236,.016]],rail:[[90,15,6,51,13,37,0xffae76,.011],[272,21,4,94,18,60,7263736,.012],[401,11,9,39,9,27,9627647,.014],[497,13,-64,32,8,24,8765430,.012]],summit:[[-342,51,138,165,45,388,5552857,.0021],[-975,8,100,308,30,934,4300239,.0019],[62,67,586,643,65,219,0xff9152,.0021],[304,83,-514,532,46,370,7915230,.0024]]},I={pier:22.5,westlake:20.5,center:27.5}})),R,z=e((()=>{R=`uniform highp sampler3D field;

float noiseAt(vec3 p){
  vec3 f=fract(p);
  return texture(field,(floor(p)+f*f*(3.-2.*f)+.5)/64.).r;
}

// Closest approach of this view ray to the searchlight axis. The beam
// widens along its length and ends on the first solid object in the view.
float shaft(vec3 ray,float end,vec3 origin,vec3 axis,float cone,float reach) {
  vec3 offset=eye-origin;
  float axial=dot(ray,axis);
  float k=(axial*dot(offset,axis)-dot(offset,ray))/max(.0001,1.-axial*axial);
  vec3 q=offset+k*ray;
  float s=dot(q,axis);
  if(s < 0. || s > reach || k < 0.) return 0.;
  float radius=.36+s*cone;
  float clearance=length(q-axis*s)/radius;
  if(clearance>1.75) return 0.;
  float smoke=noiseAt((origin+q)*.148+vec3(.66*t,-.23*t,0.));
  float contact=smoothstep(-radius,radius,end-k)*smoothstep(0.,radius,k);
  float energy=(1.-smoothstep(.12*reach,reach,s))/(1.+.038*s);
  return contact*energy*(.4+.9*smoke)*(.73*exp(-1.76*clearance*clearance)+.27*exp(-11.*clearance*clearance));
}

// Advect a broken three-dimensional bank in from the north. Intersect the
// bounding ellipsoid first. Rays missing the bank do no volume sampling.
vec4 crossBank(vec3 ray,float end,vec3 center,mat3 local,vec3 lamp,
               vec3 beacon,vec3 tint,float phase,float densityScale,int steps) {
  vec3 scale=vec3(1./110.,1./49.,1./23.);
  vec3 offset=(local*(eye-center)-vec3(27.,3.,0.))*scale;
  vec3 v=local*ray*scale;
  float a=dot(v,v);
  float b=dot(offset,v);
  float h=b*b-a*(dot(offset,offset)-1.);
  if(h<=0.) return vec4(0.,0.,0.,1.);
  float begin=max(0.,(-b-sqrt(h))/a);
  float finish=min(end,(-b+sqrt(h))/a);
  if(finish<=begin) return vec4(0.,0.,0.,1.);
  float stride=(finish-begin)/float(steps);
  float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
  float k=begin+stride*(.2+.6*seed);
  vec3 radiance=vec3(0.);
  float transmission=1.;
  for(int i=0;i<SAMPLES;i++,k+=stride) {
    if(i>=steps)break;
    vec3 p=eye+k*ray;
    vec3 u=(local*(p-center))*vec3(1./33.,1./17.,1./15.9);
    vec3 envelope=offset+k*v;
    vec3 q=(local*(p-center))*.129+vec3(4.2,-.17*phase,1.7);
    float macro=noiseAt(q);
    float roll=noiseAt(q*2.25+vec3(3.,phase*.23,1.));
    float wisp=noiseAt(q*5.44-vec3(.28*phase,1.,.07*phase));
    float fbm=.51*macro+.32*roll+.17*wisp;
    // The leading edge is torn up by wind, with a much longer trailing
    // edge running along the surface of the bay.
    float lift=clamp(.46*u.x,0.,1.);
    float edgeX=max(-u.x,u.x*.29);
    float top=(u.y-lift*.38)/(1.+lift);
    float shape=1.-edgeX*edgeX-top*top-u.z*u.z;
    float body=smoothstep(-.145,1.07,shape+2.38*(fbm-.56));
    float density=body*smoothstep(.0,.27,1.-dot(envelope,envelope));
    density*=densityScale*(.19+.81*smoothstep(4.5,7.46,phase));
    if(density>.002) {
      // A sample upwind towards the backlight shades the folds of the cloud.
      float edge=macro-noiseAt(q+vec3(-.18,.31,.15));
      float silver=clamp(.32+2.15*edge+.35*u.y+.48*(wisp-.5),.035,1.);
      vec3 source=mix(vec3(.001,.014,.026),vec3(.117,.39,.51),silver*silver);
      float warm=exp(-.061*length(p-lamp));
      warm*=smoothstep(4.6,6.75,phase)*(.4+silver);
      float rim=pow(max(0.,dot(ray,normalize(beacon-eye))),7.);
      source+=vec3(.66,.18,.022)*warm*(.07+.93*(1.-smoothstep(6.93,8.39,phase+.56*u.x)));
      source+=tint*(.16+silver)*rim*smoothstep(6.7,8.52,phase);
      float extinction=exp(-density*.375*stride);
      radiance+=transmission*(1.-extinction)*source;
      transmission*=extinction;
      if(transmission<.009) break;
    }
  }
  return vec4(radiance,transmission);
}
`})),B,V=e((()=>{B=`uniform highp sampler2D surface;
uniform vec2 clipRange;
uniform vec4 origins[6];
uniform vec3 radii[6],shades[6];
uniform vec3 lampRadius[LAMPS],lampColor[LAMPS];
uniform vec4 lampCenter[LAMPS];
uniform vec3 bank,beacon,lamp,tint,departurePoint;
uniform vec4 inspection[2];
uniform vec3 bearing[2];
uniform mat3 axes;
uniform vec2 lane,ferry;
uniform int site,detail,cloudSteps;
uniform float flash,outage,flight,shelter;
varying vec2 st;
varying vec3 direction;

float surfaceDepth(vec2 uv){
  float d=texture2D(surface,uv).r;
  return clipRange.x*clipRange.y/(clipRange.y-d*(clipRange.y-clipRange.x));
}

// Integrate only the segment inside the moving pocket and in front of
// opaque geometry. The small banks use finer noise than the skyline.
vec4 pocket(vec3 ray,float end,vec4 center,vec3 inverseRadius,vec3 ink){
  // Boarding translates the camera and all the market meshes into
  // route coordinates. Keep both the density and wind in street space.
  vec3 startEye=flight>=-3.&&flight<0.?eye-departurePoint:eye;
  vec3 offset=(startEye-center.xyz)*inverseRadius;
  vec3 v=ray*inverseRadius;
  float a=dot(v,v);
  float b=dot(offset,v);
  float h=b*b-a*(dot(offset,offset)-1.);
  if(h<=0.)return vec4(0.);
  float root=sqrt(h);
  float start=max(1.25,(-b-root)/a);
  float finish=min(end,(-b+root)/a);
  if(start>=finish)return vec4(0.);
  float stride=(finish-start)/float(detail);
  float k=start+.5*stride;
  float weight=0.,scatter=0.;
  float clock=t*.39;
  vec3 wind=vec3(-.54*clock,.053*clock,.26*clock);
  vec3 freq=clamp(inverseRadius*vec3(3.,1.25,3.),vec3(.018),vec3(.29,.56,.34));
  for(int j=0;j<8;j++,k+=stride){
    if(j>=detail)break;
    vec3 d=offset+v*k;
    vec3 p=(startEye+ray*k)*freq+wind;
    float n=noiseAt(p);
    n=.67*n+.33*noiseAt(2.42*p+vec3(.16*clock,-4.8,9.));
    float f=1.-dot(d,d);
    float local=f*f*smoothstep(.28,.79,n-.094*d.y)*smoothstep(1.25,6.2,k);
    weight+=local;
    scatter+=local*(.21+.67*n+.22*d.y);
  }
  float depth=weight*stride*center.w;
  // Warm pockets hold the lantern light. Cool spray opens up against
  // the dark water and loses its high lights as the signs go quiet.
  float billow=scatter/max(weight,.001);
  float silver=smoothstep(.42,.81,billow);
  vec3 hue=vec3(.002,.028,.046)+ink*(.072+.215*silver)*(1.-.37*outage);
  hue+=flash*vec3(.37,.082,.012)*(.5+.5*min(weight,1.));
  return vec4(depth*hue,depth);
}

// Spray lifts off the street and drifts across the line of shoppers.
// Integrate in short, fixed steps up to the first surface. A moving
// silhouette then uncovers the same plume as its neighbour.
vec4 streetSpray(vec3 ray,float end){
  // The district moves into flight coordinates before the doors close.
  bool boarding=flight>=-3. && flight<8.;
  vec3 start=boarding?eye-departurePoint:eye;
  if(site>3||start.y>=7.||start.y<=-.7||end<=.82)return vec4(0.);
  bool pike=site==0||boarding;
  float lift=(1.-smoothstep(3.,7.,start.y))*smoothstep(-.7,1.2,start.y);
  float sky=.58+.42*max(0.,dot(ray,vec3(-.78,.3,-.54)));
  float stride=detail<=3?4.:2.4;
  vec3 wind=vec3(-.257,.043,.109)*t;
  float depth=0.;
  float silver=0.;
  for(int i=0;i<5;i++){
    float near=.82+float(i)*stride;
    if(near>=min(12.82,end))break;
    vec3 p=start+ray*(near+.5*stride);
    // Fade at the curb, then rise in a ragged sheet under the arcades.
    float layer=1.-smoothstep(1.15,3.82,p.y);
    if(layer<=0.)continue;
    float cover=1.;
    if(pike){
      float alley=p.z+.308*max(0.,p.x-4.);
      cover=smoothstep(-9.6,-4.,alley)*smoothstep(-8.,-3.,p.x);
    }
    vec3 uv=p*vec3(.42,.83,.33)+wind;
    float vapor=noiseAt(uv);
    if(detail>3)vapor=.71*vapor+.29*noiseAt(uv*2.77+vec3(1.7,.074*t,-5.));
    float curl=smoothstep(.31,.718,vapor-.014*p.y);
    // The brightest opening is above the drain at the curb. A second
    // strip of sky reaches the fruit stalls from the other direction.
    float beam=pike?exp(-.23*min(abs(p.x+.15*p.z+3.45),abs(p.z+.308*p.x+2.1))):.43;
    float density=layer*(.096+curl)*(.31+.69*beam);
    density*=cover*min(stride,end-near)*(1.-smoothstep(7.,14.,near+.5*stride));
    depth+=density;
    silver+=density*beam*(.24+.76*curl);
  }
  float factor=lift*(pike?.159:.076);
  vec3 bounce=depth*vec3(.027,.105,.174)+silver*vec3(.052,.187,.268);
  return vec4(factor*sky*bounce*(1.-.84*outage),depth*factor);
}

float spot(vec3 p, vec3 scale) {
  vec3 q=p*scale;
  return max(0.,exp(-dot(q,q))-.005);
}

// Real sources on the clock, the warehouse lamps and the active displays.
// Integrate the warm air in front of the light separately from its footprint
// on the first visible surface. A wall can occlude either part.
vec3 lamps(vec3 ray,float end,vec3 point){
  vec3 bounce=vec3(0.);
  for(int i=0;i<LAMPS;i++){
    vec4 l=lampCenter[i];
    if(l.w<=.0005)continue;
    vec3 scale=lampRadius[i];
    vec3 off=(l.xyz-eye)*scale;
    vec3 v=ray*scale;
    float along=clamp(dot(v,off)/dot(v,v),0.,end);
    vec3 cone=off-v*along;
    float dist=dot(cone,cone);
    if(dist>4.)continue;
    float fog=exp(-dist*3.7)*.066*smoothstep(.5,3.,along);
    float pool=spot(point-l.xyz,scale);
    float warm=(.44+.56*smoothstep(.1,1.,end))*pool;
    bounce+=lampColor[i]*l.w*(.275*warm+fog);
  }
  return bounce;
}

// The two work lights sweep above the warehouses, and the vessel's
// forward lamp runs with its hull. All beams stop at the depth surface.
vec3 searches(vec3 ray,float end){
  vec3 c=vec3(0.);
  if(site==1){
    vec3 pole=normalize(vec3(-.5+.53*sin(.37*t),1.,-.36));
    vec3 ice=normalize(vec3(.25+.6*cos(.48*t),1.,-.39));
    c+=vec3(.19,.51,.82)*shaft(ray,end,vec3(52.,14.,44.),pole,.085,134.);
    c+=vec3(.18,.46,.91)*shaft(ray,end,vec3(-52.,17.,42.),ice,.061,112.);
    // A double-ended boat changes its working bow at each terminal.
    float along=ferry.y>0.?-1.:1.;
    float run=smoothstep(.1,1.6,abs(ferry.y));
    vec3 bow=normalize(vec3(along,.03+.11*cos(.87*t),.36+.28*sin(1.23*t)));
    vec3 blue=normalize(vec3(.08+.57*sin(.63*t+2.63),.1,-1.));
    c+=run*vec3(.82,.44,.12)*shaft(ray,end,vec3(ferry.x+along*29.,12.,-102.),bow,.08,84.);
    c+=vec3(.046,.373,.68)*shaft(ray,end,vec3(8.,6.,-21.),blue,.071,104.);
  }else if(site==0){
    // Fish hall pendants in the steam, then two warmer pools below.
    float lower=1.-smoothstep(-14.,-6.,eye.x);
    if(lower<1.){
      // The short cones fade above the exchange. Looking through one
      // from the visitor rail must leave the hands and catch legible.
      c+=vec3(.19,.09,.028)*shaft(ray,end,vec3(-2.11,3.02,-7.75),vec3(0.,-1.,0.),.31,1.49);
      c+=vec3(.16,.075,.02)*shaft(ray,end,vec3(2.11,3.02,-7.75),vec3(0.,-1.,0.),.31,1.49);
      c*=1.-lower;
    }
    if(lower>0.){
      c+=lower*vec3(.53,.135,.016)*shaft(ray,end,vec3(-17.5,1.34,-10.58),vec3(0.,-.96,.28),.34,3.7);
      c+=lower*vec3(.52,.15,.014)*shaft(ray,end,vec3(-12.5,1.34,-6.52),vec3(0.,-.96,-.28),.34,3.7);
    }
  }else if(site==2){
    c+=vec3(.52,.211,.04)*shaft(ray,end,vec3(2.,5.47,-3.),vec3(0.,-1.,0.),.38,5.6);
    c+=vec3(.07,.34,.69)*shaft(ray,end,vec3(5.656,3.725,-7.8),vec3(0.,-1.,0.),.38,3.9);
  }else if(site==3){
    // Two garden beams graze the mist above the fountain.
    vec3 north=normalize(vec3(.43*sin(.27*t),1.,-.47+.18*cos(.25*t)));
    vec3 south=normalize(vec3(.25+.51*cos(.35*t),1.,-.26));
    c+=vec3(.035,.227,.48)*shaft(ray,end,vec3(40.,1.22,-29.),north,.052,84.);
    c+=vec3(.24,.078,.38)*shaft(ray,end,vec3(56.,1.22,-29.),south,.063,73.);
  }
  return c*(1.-.79*outage);
}

// A moving column and its landing pool share the same axis in world
// metres. Resolve against depth so the cab and the arcade cut the beam.
vec3 patrol(vec3 ray,float end,vec3 point){
  vec3 scatter=vec3(0.);
  for(int i=0;i<2;i++){
    vec4 lampPos=inspection[i];
    if(lampPos.w<=0.)continue;
    vec3 offset=point-lampPos.xyz;
    float along=dot(offset,bearing[i]);
    float width=i==0?.051:.034;
    float beam=shaft(ray,end,lampPos.xyz,bearing[i],width,124.);
    vec3 tint=i==0?vec3(.67,.79,.86):vec3(.63,.81,1.);
    float pool=0.;
    if(along>1.&&along<108.){
      vec3 r=(offset-along*bearing[i])/(.36+width*along);
      pool=(1.-smoothstep(.15,1.12,dot(r,r)))*(1.-smoothstep(82.,108.,along));
    }
    scatter+=lampPos.w*tint*(.62*beam+.094*pool);
  }
  return scatter*(1.-.85*outage);
}

void main(){
  vec3 ray=normalize(direction);
  float end=surfaceDepth(st)*length(direction);
  vec3 point=eye+end*ray;
  vec4 fog=vec4(0.);
  if(shelter<.999){
    if(end>1.25){
      for(int i=0;i<6;i++){
        if(origins[i].w>0.)fog+=pocket(ray,end,origins[i],radii[i],shades[i]);
      }
    }
    fog*=smoothstep(0.,2.,abs(flight));
    // The spray starts closer to the lens than the banks above the street.
    fog+=streetSpray(ray,end);
    fog*=1.-shelter;
  }
  float transmit=exp(-fog.a);
  vec3 light=fog.rgb*(1.-transmit)/max(fog.a,.0001);
  if(shelter<.999)light+=searches(ray,end)*(1.-shelter);
  if(inspection[0].w>0.&&shelter<.999)light+=patrol(ray,end,point)*(1.-shelter);
  if(end>1.)light+=lamps(ray,end,point)*(1.-shelter*.77)*smoothstep(1.,2.4,end);
  if(site==1){
    vec3 hub=point-vec3(0.,27.2,-25.);
    float rim=abs(length(hub.xy)-24.6);
    light+=vec3(.003,.029,.139)*exp(-.175*rim-.096*abs(hub.z));
    // A layer of broken spray catches the blue spokes and the amber
    // window bands. Its colour fades out with the spray itself.
    vec3 spray=point-vec3(ferry.x,4.,-100.);
    float mist=1.-transmit;
    float low=exp(-.047*abs(hub.y+24.));
    light+=mist*low*vec3(.008,.172,.39)*exp(-.015*abs(hub.x)-.008*abs(hub.z));
    light+=mist*vec3(.51,.125,.012)*spot(spray,vec3(.033,.077,.025));
  }
  if(flight>=-3.){
    vec3 origin=point-departurePoint;
    float climb=smoothstep(-2.65,0.,flight);
    light+=climb*vec3(.076,.003,.001)*spot(origin-vec3(2.7,9.1,-8.65),vec3(.1,.14,.125));
    light+=climb*vec3(.012,.071,.12)*spot(origin-vec3(20.,6.,-13.),vec3(.076,.111,.083));
  }
  if(lane.y>0.){
    vec4 vapor=crossBank(ray,end,bank,axes,lamp,beacon,tint,lane.x,.73*lane.y,cloudSteps);
    // Deep marine shadow between the lit folds. The leading side of
    // the bank picks up the aircraft lights before the skyline breaks.
    vapor.rgb*=mix(vec3(.34,.62,.78),vec3(1.,.92,.96),smoothstep(.045,.34,vapor.r));
    transmit*=vapor.a;
    light=light*vapor.a+vapor.rgb+flash*(1.-vapor.a)*vec3(.26,.074,.012);
  }
  gl_FragColor=vec4(light,transmit);
  #include <colorspace_fragment>
}
`}));function H(e,t){let n=w(),a=new f(1,1,{depthBuffer:!1,colorSpace:r});a.texture.name=`Light through rain`;let o=t?6:9,l=D(o),m=b(),g=P(),v={...m.uniforms,...l.uniforms,...g.uniforms,field:{value:n},surface:{value:null},clipRange:{value:new d},eye:{value:new h},rotation:{value:new s},angle:{value:new d},site:{value:0},detail:{value:0},cloudSteps:{value:0},t:{value:0},flash:{value:0},outage:{value:0},flight:{value:-5},ferry:{value:new d},shelter:{value:0}},x=new h,S=new WeakSet,C=new _;C.setAttribute(`position`,new i([-1,-1,0,3,-1,0,-1,3,0],3));let T=new u(C,new y({name:`CityAtmosphere`,uniforms:v,vertexShader:W,fragmentShader:`uniform vec3 eye;
uniform float t;
`+R+`
`+B,depthTest:!1,depthWrite:!1,defines:{SAMPLES:t?13:24,LAMPS:o}}));T.frustumCulled=!1;let E=new c,O=-1,k=0,A=0;return e.prepareRain=e=>{if(S.has(e))return;S.add(e);let t=e.getObjectByName(`rain`);t instanceof u&&t.material instanceof y&&(Object.assign(t.material.uniforms,l.uniforms,m.uniforms),t.material.defines.RAIN_POOLS=o,t.material.needsUpdate=!0)},{uniforms:{weatherField:{value:a.texture},weatherLevels:{value:x}},compile(e){e.compile(T,E)},marketExposure(t){if(e.high)return 0;let{x:n,z:r}=t.position;if(e.flight!==void 0){if(e.flight>=0)return 0;n-=v.departurePoint.value.x,r-=v.departurePoint.value.z}else if(e.place!==`street`)return 0;return(1-p.smoothstep(Math.hypot(n,r),16,30))*p.smoothstep(n,-9,-5)*(1-Math.max(0,O))*(1-x.y)},prepare(t,n){m.update(t,e.flight!==void 0),A=g.update(e);let r=e.flight!==void 0&&e.flight<0;l.update(e,n.position,r?v.departurePoint.value:void 0),e.prepareRain?.(t)},draw(n,r,i,o){let s=t&&o,c=s?.21:t?.34:.47;a.setSize(Math.ceil(i.width*c),Math.ceil(i.height*c));let l=e.time-k,u=Number(e.sheltered);O=O<0||l===0?u:p.damp(O,u,7,l),k=e.time,v.t.value=e.time,v.shelter.value=O,v.site.value=e.high?5:U[e.place],v.flight.value=e.flight??-5,v.detail.value=s?3:t?5:8,v.cloudSteps.value=s?8:t?13:24,v.outage.value=e.blackout,v.flash.value=e.glow,v.ferry.value.set(e.ferry,e.ferryMotion),v.surface.value=i.depthTexture,v.eye.value.copy(r.position),v.rotation.value.copy(r.matrixWorld),v.angle.value.set(1/r.projectionMatrix.elements[0],1/r.projectionMatrix.elements[5]),v.clipRange.value.set(r.near,r.far),x.set(O,A,e.glow),n.setRenderTarget(a),n.render(T,E)}}}var U,W;e((()=>{m(),T(),x(),M(),L(),z(),V(),U={street:0,pier:1,westlake:2,center:3,rail:4},W=`
  varying vec2 st;
  varying vec3 direction;
  uniform mat4 rotation;
  uniform vec2 angle;
  void main(){
    st=.5+.5*position.xy;
    direction=mat3(rotation)*vec3(position.xy*angle,-1.);
    gl_Position=vec4(position.xy,0.,1.);
  }`}))();export{H as atmosphere};