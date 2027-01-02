import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as t,D as n,Et as r,F as i,Ht as a,Kt as o,M as s,P as c,V as l,Vt as u,Zt as d,_ as f,a as p,an as m,b as h,bt as g,c as _,ct as v,dt as y,en as b,ft as x,in as S,jt as C,l as w,ot as T,q as ee,r as E,rn as D,s as O,t as k,tn as A,u as j}from"./three-DD_OUfAr.js";import{d as te,f as M,l as N,m as ne,s as re,u as P}from"./index-C83nX7Lv.js";import{C as ie,w as F}from"./sound-session-CiElLqxq.js";import{r as I,t as L}from"./bakery-site-CEk_doJT.js";import{c as ae,l as R,r as z,s as B}from"./junction-CXv-08WN.js";var V,oe=e((()=>{V=`#include <batching_pars_vertex>
#include <fog_pars_vertex>
attribute vec4 surface;
attribute vec4 detail;
uniform float seconds;
uniform bool marketCrew;
uniform mat4 stem;
varying vec3 dye;
varying vec3 norm;
varying vec3 venue,sight;
varying float stemLight;
#ifdef STREET_CAST
  varying vec4 tube;
#endif
varying vec3 fibre;
varying vec2 uvFace;
flat varying float finish;

void main(){
  #include <batching_vertex>
  float id=getIndirectIndex(gl_DrawID);
  vec4 paint=getBatchingColor(id);
  #ifdef STREET_CAST
    tube=vec4(0.);
    if(paint.a>1.) {
      tube=paint;
      paint=vec4(1.,1.,1.,0.);
    }
  #endif
  finish=floor(surface.w*255.+.5);
  dye=surface.rgb*surface.rgb;
  if(finish==0.||finish==12.) dye*=paint.rgb;
  vec3 local=position;
  vec3 axis=normal;
  if((finish==12. || finish==5.) && local.y<.85 && paint.a!=0.) {
    // Move the hem and its metal snaps together over the thigh.
    float drop=.85-local.y;
    vec2 width=vec2(.29,.30);
    vec2 p=clamp((local.xz+vec2(.145,.13))/width,0.,1.);
    vec2 weight=p*p*(3.-2.*p);
    float turn=paint.a*(2.*weight.x-1.);
    float swing=.26*turn+.1*abs(paint.a)*weight.y;
    local.z+=swing*drop;
    local.y+=.054*drop*abs(turn);
    // Apply the inverse transpose of the same deformation to the normal.
    // A wet highlight must travel with the folds across the hip.
    vec2 slope=6.*p*(1.-p)/width;
    axis.z/=1.+.1*abs(paint.a)*drop*slope.y;
    axis.y=(axis.y+axis.z*swing)/(1.-.054*abs(turn));
    axis.x-=drop*2.*paint.a*slope.x*(.054*sign(turn)*axis.y+.26*axis.z);
  }
  if(finish==1.||finish==4.){
    float cycle=mod(seconds+2.08*id,3.91+fract(.171*id));
    float blink=smoothstep(.22,.288,cycle)*(1.-smoothstep(.314,.46,cycle));
    local.zy+=blink*detail.zw;
  }
  if(finish==1.) dye=vec3(1.);
  uvFace=detail.xy;
  // The taxi moves the district and some stalls turn the whole group.
  // Only the market fixtures live in the batch frame. The view and
  // surface normal for reflections must both include the parent pose.
  vec4 at=batchingMatrix*vec4(local,1.);
  #ifdef STREET_CAST
    if(tube.w>1.) {
      // Use the same coordinate system as the cheek, even on a head
      // turn. A horizontal slice sees the nearest part of the line.
      vec3 delta=tube.xyz-at.xyz;
      float halfLength=.37*length(batchingMatrix[1].xyz);
      delta.y-=clamp(delta.y,-halfLength,halfLength);
      tube.xyz=mat3(modelMatrix)*delta;
    }
  #endif
  vec4 pos=modelMatrix*at;
  venue=at.xyz;
  sight=cameraPosition-pos.xyz;
  vec3 localNormal=mat3(batchingMatrix)*axis;
  norm=normalize(mat3(modelMatrix)*localNormal);
  stemLight=0.;
  if(marketCrew && at.z>0.) {
    // Nearest point on the 74 cm luminous segment, including the tip
    // just above the seller's fingers, follows the original grip track.
    vec3 d=stem[3].xyz-at.xyz;
    vec3 dir=normalize(stem[1].xyz);
    d-=dir*clamp(dot(d,dir),-.37,.37);
    float falloff=.109/(.083+dot(d,d));
    stemLight=falloff*max(0.,.14+.86*dot(d,normalize(localNormal))*inversesqrt(.001+dot(d,d)));
  }
  fibre=position;
  vec4 mvPosition=viewMatrix*pos;
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`})),H,se=e((()=>{H=`#include <fog_pars_fragment>
uniform sampler2D portraits,grain;
uniform float seconds;
uniform float shop;
uniform bool marketCrew;
varying vec3 dye;
varying vec3 norm;
varying vec3 venue,sight;
varying float stemLight;
#ifdef STREET_CAST
  varying vec4 tube;
#endif
varying vec3 fibre;
varying vec2 uvFace;
flat varying float finish;

vec3 eye(){
  vec2 p=uvFace*2.-1.-vec2(.026+.021*sin(seconds*1.4),-.132+.014*cos(seconds*2.));
  float r=length(p)*.91;
  float vein=sin(61.*atan(p.y,p.x)+r*12.);
  vec3 iris=mix(vec3(.007,.003,.002),vec3(.12,.052,.022),
    smoothstep(.13,.19,r)*(1.-smoothstep(.33,.414,r))*(.78+.19*vein));
  vec3 white=mix(iris,vec3(.37,.32,.29),smoothstep(.409,.44,r));
  return white*(1.-.66*smoothstep(.03,.42,p.y))+.39*(1.-smoothstep(.028,.097,length(p-vec2(-.114,.113))));
}

// Metres in the throwing rig. The tail has its own pivot and flex track.
vec3 chinook(vec3 n,vec3 v,float fleck,float stain){
  bool tail=uvFace.x>2.5;
  vec3 p=fibre;
  float px=max(length(dFdx(p)),length(dFdy(p)));
  float aa=clamp(px*.6,.0003,.007);
  float fine=1.-smoothstep(.003,.011,px);
  float back=tail?1.:smoothstep(.014,.073,p.y)*smoothstep(-.34,-.23,p.x);
  // The authored spots follow the back. A second, sparse pattern catches
  // both tail lobes. Sample the existing filtered noise in place of gap.
  vec2 uv=p.xy*vec2(.32,.42)+p.z*vec2(.16,-.23);
  float spot=back*smoothstep(.72,.90,texture2D(grain,uv).r);
  float ink=smoothstep(.017,.064,dye.g)*(1.-.81*spot);
  vec3 albedo=dye*mix(vec3(1.),vec3(.69,1.12,1.02),back)*(1.-.73*spot);
  float scales=0.,glint=0.;
  if(!tail){
    // Follow the measured arc of the operculum and the rise of the lateral line.
    float plate=p.x+.246+5.35*(p.y+.003)*(p.y+.003);
    float seam=1.-smoothstep(.056,.080,abs(p.y));
    float lip=1.-smoothstep(.001,.003+aa,abs(plate+.006));
    float fold=1.-smoothstep(.001,.003+aa,abs(plate));
    albedo+=vec3(.11,.15,.13)*lip*seam*fine;
    albedo*=1.-.57*fold*seam*fine;
    float y=p.y-.009-.007*smoothstep(-.16,.10,p.x)+.013*smoothstep(.12,.39,p.x);
    float flank=smoothstep(.0,.021,plate)*(1.-smoothstep(.34,.40,p.x))*smoothstep(.019,.045,abs(p.z));
    float line=1.-smoothstep(.0006,.002+aa,abs(y));
    albedo*=1.-.34*line*flank*fine;

    // Stagger the 8 mm scallops. Lose the rows before the Nyquist limit.
    float rows=y*(1.42-5.*abs(p.z))*135.;
    float d=fract(rows)-.5;
    float arc=cos(6.283*(125.*p.x+.5*floor(rows)+1.32*d*d))*(1.-4.*d*d);
    scales=arc*flank*(1.-smoothstep(.0013,.0037,px));
    // The tiny modeled catchlight is behind the cornea in profile.
    float eye=length(p.xy-vec2(-.363,.026));
    glint=(1.-smoothstep(.001,.0032+aa,eye))*smoothstep(.046,.055,abs(p.z))*fine;
  }
  // A soft silver skylight and a shorter warm reflection from the pendant.
  // Keep the wet coat thin over dark markings, the pupil and the fin rays.
  vec3 r=reflect(-v,n);
  float rim=1.-clamp(dot(n,v),0.,1.);
  float top=smoothstep(-.64,.95,n.y);
  vec3 color=albedo*mix(vec3(.28,.33,.39),vec3(.83,.88,.79),top);
  color*=.93+.14*stain+.055*scales;
  float sky=exp2(-14.*(r.y-.31)*(r.y-.31));
  vec2 lamp=vec2(1.8*(r.x+.16),6.3*(r.y-.61));
  vec3 coat=vec3(.13,.22,.26)*(sky+rim*rim)+vec3(.52,.36,.21)*exp2(-dot(lamp,lamp));
  return color+coat*(.15+.85*ink)*(.83+.34*fleck+.15*scales)+glint*vec3(1.,.94,.79);
}

// Small, sharp highlights move with the goods as they leave the ice.
// The same lights read as broad, milky reflections inside crushed ice.
vec3 goods(vec3 n,vec3 v,float fleck,float stain){
  vec3 r=reflect(-v,n);
  float edge=1.-clamp(dot(v,n),0.,1.);
  float top=smoothstep(-.47,.97,n.y);
  float pendant=exp(-abs(r.y-.63)*13.);
  float strip=exp(-abs(r.y-.255)*16.);
  float gap=.38+.62*smoothstep(.25,.73,texture2D(grain,vec2(r.x*.056,.63)).r);
  float glint=gap*pendant+.69*strip;
  vec3 blue=vec3(.29,.69,1.);
  vec3 amber=vec3(1.,.73,.39);
  if(finish==10.) {
    // Keep the troughs between facets blue and shade the edges of the bins.
    float seam=abs(fract(venue.x/1.16)-.5);
    float well=1.-.54*smoothstep(.4,.5,seam);
    vec3 ice=mix(vec3(.012,.052,.076),dye*vec3(.48,.98,1.45),.32+.63*top);
    ice*=.42+.5*stain+.42*fleck;
    ice+=vec3(.51,.8,1.)*(.26*edge+.7*glint)*(.16+.84*fleck);
    return ice*well;
  }
  float flank=pow(edge,3.);
  float flake=smoothstep(.48,.9,fleck);
  float rust=smoothstep(.024,.32,dye.r-dye.b);
  vec3 foil=mix(vec3(.63,.83,.92),vec3(.86,.51,.32),rust);
  vec3 color=dye*(vec3(.22,.24,.28)+vec3(.59,.53,.39)*top);
  color*=.65+.39*stain+.31*fleck;
  color+=(foil*(.32*flank+.18*flake*top)+glint*(.1*blue+.55*amber))*(.26+.76*fleck);
  // A broad silver reflection travels across the side of the airborne
  // salmon. A narrow stripe follows the scales under the dorsal fin.
  float line=exp(-abs(r.y-.47)*6.3);
  float travel=exp(-abs(r.y-.11)*9.);
  color+=(1.-rust)*vec3(.39,.57,.64)*(line*.51+travel*.22)*(.57+.69*fleck);
  return color;
}

void main(){
  vec3 n=normalize(norm);
  vec3 v=normalize(sight);
  // Coordinates stay on each moving piece, including cuffs and faces.
  // Mipmaps take out the fabric weave as the visitor steps away.
  vec2 uv=fibre.xy+fibre.z*vec2(.41,.83);
  vec2 crossGrain=fibre.zy+fibre.x*vec2(-.36,-.5);
  float fleck=texture2D(grain,uv*1.68).r;
  float stain=texture2D(grain,crossGrain*.134).r;
  bool skin=finish==1.;
  bool textile=finish==0.||finish==9.||finish==12.;
  float sheen=finish==12.?uvFace.x:1.;
  vec3 cloth=dye;
  float wet=.082;
  if(skin) {
    cloth=texture2D(portraits,uvFace).rgb*dye;
    wet=.073;
  }
  if(finish==2.){cloth=eye();wet=.22;}
  if(finish==3.||finish==4.)wet=.023;
  if(finish==5.||finish==9.)wet=.32;
  if(finish==11.)wet=.13;
  wet*=mix(.24,1.,sheen);

  float fold=.5;
  if(textile){
    // Two oblique samples keep beads round along a turned shoulder.
    fleck=mix(fleck,texture2D(grain,crossGrain*1.43).r,.48);
    fold=texture2D(grain,uv*vec2(.097,.43)+stain*.012).r;
    cloth*=.69+.23*fleck+.25*stain+.13*fold;
    wet*=.17+.59*stain+.64*fold;
    n=normalize(n+vec3((fleck-.5)*.046,(fold-.5)*.113,(stain-.5)*.072));
  }
  bool hall=marketCrew&&venue.z<-7.;
  vec3 key=hall ? normalize(vec3(-.29*venue.x,.93,.89)) : normalize(vec3(.36,.78,.53));
  vec3 rim=normalize(vec3(-.74,.59,-.53));
  vec3 cold=vec3(.28,.62,.975);
  float wrap=skin?.32:.16;
  float light=max(0.,(dot(n,key)+wrap)/(1.+wrap));
  float side=max(0.,dot(n,rim));
  vec3 warm=vec3(1.,.695,.415);
  vec3 fill=mix(vec3(.118,.098,.114),vec3(.279,.421,.554),.5+.5*n.y);
  vec3 direct=warm*light*(1.04+shop*.29);
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 frost=cold*side*(.77+.85*edge);
  vec3 color=cloth*(fill+direct+frost);
  vec3 h=normalize(key+v);
  float spec=pow(max(dot(n,h),0.),skin?29.:mix(16.,59.,sheen));
  color+=wet*(warm*spec*.73+cold*edge*(.14+.4*side));

  if(textile) {
    // Rain beads on a waxed surface catch a narrow line of window
    // light. Matte sleeves pick up a broader, softer glancing reflection.
    vec3 r=reflect(-v,n);
    float slick=finish==9.?.72:finish==12.?sheen:.17;
    float window=pow(max(0.,dot(r,normalize(vec3(-.86,.25,.41)))),16.);
    float sky=pow(max(0.,dot(r,normalize(vec3(.61,.56,-.55)))),12.);
    float worn=.26+.44*stain+.64*fold;
    float beads=smoothstep(.68,.88,fleck)*smoothstep(.46,.8,stain);
    float shoulder=smoothstep(-.06,.89,n.y);
    color*=finish==12.?mix(1.24,.85,sheen):1.;
    color+=(.165*warm*window+.195*cold*sky+.03*cold*side)*worn*slick;
    color+=cold*shoulder*(.025+.027*fold+.25*beads)*(.16+.84*slick);
    color+=warm*beads*spec*.38*slick;
    if(hall){
      // Brine darkens the rubber bib from the bottom up. Keep the
      // orange fabric below the glare on the steel edge and the gloves.
      float bib=smoothstep(.075,.27,cloth.r-cloth.g);
      float damp=1.-smoothstep(.34,.91,venue.y+.12*(stain-.5));
      color*=1.-bib*(.33+.32*damp+.21*(1.-fold));
      color+=cold*(.038*window+.023*side)*slick;
      color*=.41+.59*smoothstep(.018,.26,venue.y);
    }
  }
  if(skin) {
    // Warm reflected light under the brow, cool skylight on the planes
    // facing away from the stand and a soft, warm edge at the ear.
    float cheek=smoothstep(-.29,.06,fibre.y);
    float scatter=(1.-light)*max(0.,dot(v,n));
    color+=cloth*vec3(.27,.128,.09)*(.92-.45*n.y+.61*scatter);
    color*=cheek*.31+.69;
    color*=.94+.12*fleck;
    color+=vec3(.041,.028,.014)*side*edge;
    if(hall){
      float bounce=max(0.,dot(n,normalize(vec3(-sign(venue.x),-.44,.34))));
      color+=cloth*(.57*warm*light+.53*cold*bounce)+.068*warm*spec;
    }
  }
  if(finish==3.){
    float strands=texture2D(grain,uv*vec2(1.86,.23)).r;
    color+=cold*(.027*edge+.021*side)*(.12+strands);
  }
  #ifdef STREET_CAST
    // An awning or umbrella cuts the overhead key. Retain the softer
    // blue window from across the street on hair and shoulder edges.
    float wetRim=smoothstep(.3,.96,side)*(.09+.91*edge);
    if(finish>=1.&&finish<=4.) {
      bool shade=tube.w>1.;
      color*=shade?vec3(.143,.238,.323):vec3(.53,.731,.81);
      if(shade){
        // A narrow catchlight moves with the grip. The broader source
        // reaches the near cheek and falls away across the nose.
        float r2=dot(tube.xyz,tube.xyz);
        vec3 dir=tube.xyz*inversesqrt(max(.0001,r2));
        float wrapLamp=max(0.,.26+.74*dot(n,dir));
        float catchLight=pow(max(0.,dot(n,normalize(dir+v))),49.);
        vec3 lamp=tube.w<2.5?vec3(.68,.72,.64):vec3(.76,1.08,1.37);
        float skinGlow=smoothstep(.37,.91,cloth.r);
        color+=lamp*(.079/(.107+r2))*(cloth*wrapLamp*(1.-.23*skinGlow)+(finish==2.?.38:.087)*catchLight);
      }
      color+=cold*wetRim*(shade?.067:.116);
      if(finish==3.)color*=.57+.31*stain;
    }
    if(textile){
      color+=cold*(.019*side+.079*wetRim)*smoothstep(.33,1.35,venue.y)*(.34+.72*stain);
    }
  #endif
  if(marketCrew && !hall){
    if(skin)color*=vec3(.47,.62,.76);
    if(finish==11.)color*=.64;
    color+=stemLight*(vec3(1.,.58,.23)*cloth+vec3(.091,.058,.021)*(.3+edge));
  }
  if(finish==13.)color=2.95*dye+vec3(.018,.006,.001);
  if(finish==7.)color=vec3(1.,.75,.27);
  if(finish==8.)color=mix(vec3(.14,.38,.48),vec3(.025,.095,.16),abs(n.y));
  if(finish==6.||finish==10.){
    if(uvFace.x>1.5)color=chinook(n,v,fleck,stain);
    else color=goods(n,v,fleck,stain);
  }
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`}));function U(e,n,r,i,a){let o=n.atlas.clone(),s=new b(0),c=new b(new v),l=new t({vertexShader:V,fragmentShader:H,defines:{STREET_CAST:a===`street`},uniforms:{...A.clone(k.fog),seconds:s,stem:c,grain:{value:ie()},portraits:{value:o},marketCrew:{value:a===`market`},shop:{value:+(a===`market`||a===`pier`)}},side:2,fog:!0}),u=r.flatMap(e=>e.shapes),d=new p(i,u.reduce((e,t)=>e+t.getAttribute(`position`).count,0),u.reduce((e,t)=>e+t.index.count,0),l);d.name=a===`market`?`Flower seller and fish exchange`:`Raincoats and portraits`,d.frustumCulled=!1,d.sortObjects=!1;let h=new Map(r.map(e=>[e.name,e.shapes.map(e=>d.addGeometry(e))]));if(a===`market`){let e=d.geometry.getAttribute(`detail`);for(let[t,n]of[[`Chinook`,2],[`Chinook caudal fin`,3]])for(let r of h.get(t)??[]){let{vertexStart:t,vertexCount:i}=d.getGeometryRangeAt(r);for(let r=t;r<t+i;r++)e.setX(r,n)}}e.add(d);function g(e,t=new f(1,1,1),n){let r=h.get(e),i=d.addInstance(r[0]),a=new m(t.r,t.g,t.b,0);d.setColorAt(i,a);let o=!1;return(e,s=!1,c=0)=>{n?(a.set(0,.4645,0,1).applyMatrix4(n),a.w=t.r>t.b?2:3,d.setColorAt(i,a)):a.w!==c&&(a.w=c,d.setColorAt(i,a)),o!==s&&r.length>1&&(o=s,d.setGeometryIdAt(i,r[Number(o)])),d.setMatrixAt(i,e)}}return{actor:g,seconds:s,stem:c,mesh:d}}var W=e((()=>{E(),F(),oe(),se()}));function ce(e,t,n){let r=N();if(!r)return;let i=[];function a(e,t,n=new f,r){let a={name:e,matrix:t,tint:n,stride:0,handle:r};return i.push(a),a}let o,s,c=new S,l=new S;function u(a,u){if(i.length){if(!o){let a=new Set(i.map(e=>e.name)),c=r.roles.filter(e=>a.has(e.name));o=U(e,r,t?c.map(t):c,i.length,n),s=i.map(e=>o.actor(e.name,e.tint,e.handle))}o.seconds.value=a,u&&(e.updateWorldMatrix(!0,!1),c.copy(u.position),e.worldToLocal(c));for(let e=0;e<i.length;e++){let{matrix:t,stride:n}=i[e],r=u&&l.setFromMatrixPosition(t).distanceToSquared(c)>100;s[e](t,r,n)}}}return{bind:a,update:u}}function le(e){return fe[e]}function ue(e){return new f(e).multiplyScalar(1.6)}function de(e,n){let i=new l(new r(1.24,.81).rotateX(-Math.PI/2),new t({depthWrite:!1,transparent:!0,vertexShader:`
        varying vec2 p;
        void main(){
          p=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 p;
        void main(){
          vec2 q=vec2(abs(p.x)-.18,p.y+.08);
          float a=.47*(1.-smoothstep(.02,1.,dot(p,p)))+.36*exp(-14.*dot(q,q));
          gl_FragColor=vec4(.003,.007,.013,a);
          #include <colorspace_fragment>
        }`}),n.length);i.name=`Contact at the pavement`,i.frustumCulled=!1,e.add(i);let a=new v().makeTranslation(0,.011,0),o=new v;return()=>{for(let e=0;e<n.length;e++)o.multiplyMatrices(n[e].matrixWorld,a),i.setMatrixAt(e,o);i.instanceMatrix.needsUpdate=!0}}var fe,pe=e((()=>{E(),re(),W(),fe=[9525063,0xd29175,7948342,7882293,0xb4755d,6370855,0xc77d6c,8932917,8802878,0xa46953,8538425,0xc67d61,0xc17b6b,9459525,0xd69684,0xad7164,0xb77463]}));function me(){let e=[],t=[],n=[],r=new f(3686987),i=new f(6521229),a=new f;function o(o){let s=e.length/3,c=o[0].length;for(let n of o)for(let[o,s,c,l]of n){e.push(.001*o,.001*s,.001*c);let n=T.smoothstep(s,-30,60)*(1-T.smoothstep(Math.hypot(o,c),32,72));a.copy(r).lerp(i,.39*n).multiplyScalar(l),t.push(a.r,a.g,a.b)}let l=s+(o.length-1)*c;for(let e=s;e<l;e+=c)for(let t=0;t<c;t++){let r=e+t,i=e+(t+1)%c;n.push(r,i,r+c,i,i+c,r+c)}for(let e=1;e<c-1;e++)n.push(s,s+e+1,s+e),n.push(l,l+e,l+e+1)}o([[-65,29,-32,24,32,.74],[-45,22,-20,24,33,.92],[-39,22,-16,23,35,.68],[-35,22,-13,25,37,1.32],[-26,28,-8,22,39,.91],[-16,34,-4,17,42,1.09],[1,36,-1,13.5,44,1.12],[16,33,1,14,38,.74]].map(([e,t,n,r,i,a])=>Array.from({length:8},(o,s)=>{let c=s*Math.PI/4,l=s%2?1.07:1,u=s===1?1.17:s===7?.7:1;return[t+r*l*Math.cos(c),n+i*l*Math.sin(c),e,a*u]})));let c=[[1,0,1.06],[.62,.89,1.23],[-.5,.96,.81],[-1,0,.71],[-.5,-.96,.68],[.62,-.89,.59]];function l(e){o(e.map(([e,t,n,r,i,a])=>{let o=e*Math.PI/180;return c.map(([e,s,c])=>{let l=T.lerp(n,r,.5+.5*e);return[l*Math.cos(o),t+i*s,l*Math.sin(o),c*a]})}))}for(let[e,t,n,r]of[[32,11.3,144,21.2],[10.6,11.8,155,21.9],[-10.5,11.2,149,22.1],[-30.1,10.1,125,22.2]]){let i=r+t*2+1.6;l([[3,e-1,r,i,t*.9,.78],[31,e+1,r,i+2,t,1.17],[56,e+1.1,r,i-1,t*.95,.77],[72,e+.3,r,i+1,t,1.08],[n-35,e-1.2,r,i-1,t,.93],[n-13,e-2,r,i-3,t*.93,1.11],[n,e-2.5,r+3,i-7,t*.56,.85]])}l([[-236,18,40,51,6.5,.93],[-224,24,36.5,59,11.5,1.16],[-211,33,34,57,13,.86],[-188,38,21,50,13,1.1],[-163,36,21,48,13,.91],[-135,29,21,49,14,1.09],[-105,14,24,54,20,.91],[-76,-5,24,58,25,.83]]);let u=new j;return u.name=`Umbrella glove`,u.setAttribute(`position`,new s(e,3)),u.setAttribute(`color`,new s(t,3)),u.setIndex(n),u.computeVertexNormals(),u}var he=e((()=>{E()}));function ge(){let e=new ee([[.02,-.506],[.39,-.505],[.438,-.498],[.437,-.435],[.405,-.43],[.45,-.413],[.493,-.33],[.47,-.266],[.52,-.19],[.491,-.119],[.521,.12],[.57,.33],[.546,.41],[.551,.43],[.48,.516],[.32,.582],[.008,.621]].map(([e,t])=>new D(e,t)),12),t=e.getAttribute(`position`),n=new w(new Float32Array(t.count*3),3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=Math.atan2(r,a),s=.02*Math.sin(3*o-i*12)+.018*Math.cos(6*o-i*7),c=1+s,l=i<-.43?.59:i<-.41?1.47:i>.42&&i<.5?.64:1.04+3.3*s;n.setXYZ(e,l*1.33,l*1.17,l),t.setXYZ(e,r*c,i+.025*Math.cos(o*2+i*6)+.11*r,a*c)}return e.setAttribute(`color`,n),e.computeVertexNormals(),e}function _e(e,t,n,r,i){let a=n.clone().sub(r),o=n.clone().lerp(r,.5),s=ge().scale(2*i,a.length(),2*i);s.applyQuaternion(new C().setFromUnitVectors(new S(0,1,0),a.normalize())),e.shape(s,t,o.x,o.y,o.z)}var G=e((()=>{E()}));function ve(e,t=!1){let n=[],r=[],i=[],a=e[0].length;function o(e){for(let[t,i,a,o]of e)n.push(t*.001,i*.001,a*.001),r.push(o,o,o)}e.forEach(o);for(let t=1;t<e.length;t++){let e=(t-1)*a;for(let t=0;t<a;t++){let n=e+t,r=e+(t+1)%a;i.push(n,n+a,r,r,n+a,r+a)}}if(t){let t=(e.length-1)*a;for(let e=0;e<a/2-1;e++){let n=a-1-e;i.push(e,e+1,n,n,e+1,n-1),i.push(t+e,t+n,t+e+1,t+n,t+n-1,t+e+1)}}else{let t=n.length/3;o(e[0]),o(e[e.length-1]);for(let e=1;e<a-1;e++)i.push(t,t+e,t+e+1),i.push(t+a,t+a+e+1,t+a+e)}let c=new j;return c.setAttribute(`position`,new s(n,3)),c.setAttribute(`color`,new s(r,3)),c.setIndex(i),c.computeVertexNormals(),c}function ye(e,t){let n=ve(e.map(([e,t,n,r,i,a,o,s=1],c)=>Array.from({length:8},(l,u)=>{let d=Math.PI/4*u,f=Math.sin(d),p=Math.cos(d),m=.041*Math.cos(3*d+c*1.8)+.022*Math.sin(2*d-c*.7),h=(1+m)*(u%2?s:1),g=u===2||u===6?.82:u===0?1.13:1;return[t*f*h,e+i*f+a*p,r+n*p*h,o*g*(1+4.7*m)]}))),{normal:r,position:i,color:a}=n.attributes,o=new S,s=new S;for(let e=0;e<i.count;e++){o.fromBufferAttribute(i,e),o.y-=t;let n=(t<0?o.y:-o.y)+Math.min(0,.58*o.z),c=1-T.smoothstep(n,.018,.072);if(!c)continue;o.normalize(),s.fromBufferAttribute(r,e).lerp(o,c).normalize(),r.setXYZ(e,s.x,s.y,s.z);let l=T.lerp(a.getX(e),.93+.13*o.z,c);a.setXYZ(e,l,l,l)}return n}function be(){return ve([[-76,18,-92,-69,-1],[-50,48,-98,-74,42],[-9,51,-98,-74,74],[36,46,-90,-70,53],[80,56,-98,-75,6],[131,61,-98,-76,-18],[170,52,-94,-72,-22],[196,15,-81,-62,-46]].map(([e,t,n,r,i])=>{let a=e>-50&&e<80,o=[[.89,n,.26],[1,n+4,.54],[1,r-3,1.63],[.93,r,.55],[.86,r+.57*(i-r),a?.57:1.06],[.42,i,i>10?.78:1.42]],s=o.map(([n,r,i])=>[-n*t,r,e,i]),c=o.reverse().map(([n,r,i])=>[n*t,r,e,i]);return[...s,...c]}),!0)}function xe(){let e=ye([[39,98,85,0,0,0,.36,.916],[-83,84,78,-2,-4,4,.76,.8],[-162,79,65,0,10,-7,1.16,.868],[-291,78,83,9,-26,16,1.13],[-341,67,69,12,11,8,.65],[-394,70,76,5,-3,0,1.12],[-444,46,49,4,0,0,.73]],-.394),t=ye([[48,45,50,2,0,0,.76],[4,66,69,4,-3,0,.99],[-54,67,72,-2,-10,17,.8],[-135,71,80,-12,14,-3,1.12],[-224,57,66,-7,-17,9,.8],[-260,63,69,-1,12,-6,1.23],[-286,57,60,2,-7,-2,.59],[-310,62,68,2,4,8,1.2],[-333,59,65,3,3,4,.6]],0),n=be();return e.name=`Trouser thigh`,t.name=`Trouser calf`,n.name=`Rain boot`,{thigh:e,calf:t,boot:n}}function Se(e,t,n,r,i,a,o,s){let c=T.smoothstep,l=c(Math.abs(r),0,.55),u=s?1:l,d=Math.sin(n*2*Math.PI);e.position.x=.019*l*d;let f=.843+.002*i-.05*u*(1-d*d);for(let{side:r,hip:i,foot:l}of t){let t=n+(r<0?.5:0),d=t-Math.floor(t),p=s&&o<.25&&d>=.75,m=s&&o>=s-.2&&d>.55,h=c(d,p?.75:.55,m?.75:1),g=a*(.236-d+(p?.5:0)+(p||m?.5:1)*h),_=p?0:c(d,.36,.59)*(1-c(h,.1,.69)),v=m?0:1-c(d,0,.087)+c(h,.55,.988),y=u*(.585*_-.162*v),b=(p||m?.033:.057)*u*(4*h*(1-h)),x=y>Y,S=y>Ce,C=y<0?-.05:S?.196:x?.17:.131,w=S?.081:x?.094:.098,ee=Math.cos(y),E=Math.sin(y),D=x?.131+X+(S?we:0):C,O=T.lerp(r*.052,g,u)+D-C*ee+w*E;l.position.set(r*(.098-.022*u),w*ee+C*E+b,J+O),l.rotation.x=y,i.position.set(e.position.x+r*.095,r*.095*e.rotation.z,J);let k=l.position.x-i.position.x,A=Math.sqrt(.75**2-k*k-O*O);f=Math.min(f,l.position.y+A-i.position.y)}e.position.y=f;for(let{hip:e,knee:n,foot:r}of t){e.position.y+=f;let t=r.position.x-e.position.x,i=e.position.y-r.position.y,a=r.position.z-J,o=t*t+i*i+a*a,s=Math.acos((o-K*K-q*q)/(2*K*q)),c=Math.atan2(q*Math.sin(s),K+q*Math.cos(s));e.rotation.set(-Math.atan2(a,Math.sqrt(t*t+i*i))-c,0,Math.atan2(t,i),`ZXY`),n.rotation.x=s}}var K,q,J,Y,X,Ce,we,Te=e((()=>{E(),K=.394,q=.358,J=-.027,Y=Math.atan2(.004,.039),X=Math.hypot(.039,.004),Ce=Math.atan2(.013,.026),we=Math.hypot(.026,.013)}));function Z(e,t,n,r,i,a,o){let{yaw:s}=L;return{x:L.x+e*Math.cos(s)+t*Math.sin(s),z:L.z-e*Math.sin(s)+t*Math.cos(s),yaw:s-Math.PI/2+n,height:r,coat:i,accent:a,gear:o,queue:!0}}function Ee(e){let t=1.985;for(let[n,r]of[[1,5.95],[6.71,12.64]]){let i=(r-n)/3;for(let r=0;r<=3;r++){let a=n+i*r;e.tube(3153952,a,.035,t,.112,.07),e.tube(0xb48648,a,.508,t,.029,.98),e.tube(0xffd996,a,.941,t,.053,.1),e.dot(0xfdb45c,a,1.027,t,.062,.063,.062),r!==3&&(e.box(9183770,a+i*.5,.906,t,i,.082,.035),e.box(0xffb354,a+i*.5,.922,2.005,i,.013,.009))}}e.box(3743786,6.71,1.24,t,.038,.55,.038),e.box(6231825,6.71,1.523,t,1.06,.39,.058)}var De,Oe=e((()=>{I(),De=[Z(1.23,1.59,-.76,.96,2639443,0xf8a443,`cap`),Z(2.08,1.5,-.08,1.02,9519416,0xfbc591,`phone`),Z(2.94,1.64,-.45,.9,3763044,0xeeba6f,`pack`),Z(3.8,1.53,-.12,1.05,2571351,5689029,`cap`),Z(4.66,1.6,.3,.98,0xd48b36,8863794,`phone`),Z(5.53,1.51,-.27,.94,7291996,0xe5be91,`cap`),Z(7.4,1.4,.12,1.01,3233140,0xf14d39,`umbrella`),Z(8.38,1.25,-.32,.9,0xbe603f,7066312,`pack`),Z(9.28,1.39,.11,1.04,2503493,0xf1ac58,`phone`),Z(10.25,1.32,-.16,.94,7880787,0xfaa83b,`umbrella`),Z(11.25,1.47,.28,1.03,1860446,0xdef4cd,`cap`),Z(12.17,1.41,-.31,.98,3030371,3653324,`umbrella`)]}));function ke(e,t,n,r,i){if(i===`vendor`)return e.set(n,.2,r);let a=Math.hypot(n-t.x,r-t.z),o=(4.18-je[i])*(1-T.smoothstep(a,.9,2.15));return e.set(n+o*Me,0,r-o*Ne)}function Q(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=je[o],u=Ae(e)+t;return{x:$.x+Me*l+Ne*u,z:$.z-Ne*l+Me*u,yaw:$.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var $,Ae,je,Me,Ne,Pe,Fe=e((()=>{B(),E(),$={x:16,z:-4.7554,yaw:z+Math.PI/2},Ae=e=>-3.14+5.45*e,je={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},Me=Math.cos($.yaw),Ne=Math.sin($.yaw),Pe=[Q(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),Q(0,-.25,.71,.97,3562355,0xcadab8,`browse`),Q(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),Q(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),Q(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),Q(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),Q(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),Q(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),Q(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),Q(1,.07,.28,1.09,8992845,0xffd285,`vendor`),Q(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),Q(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),Q(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),Q(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),Q(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),Q(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),Q(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),Q(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),Q(3,1.99,.25,1,8472672,0xf3aa52,`choose`),Q(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function Ie(e){let[t,n,r]=e.walk,i=Math.hypot(t,n),a=Math.atan2(t,n),o=i/1.03+1,s=o+3.4,c=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return l=>{let u=(l+r)%(2*s),d=u>=s,f=u%s,p=o-f,m=Math.max(0,Math.min(1,f,p)),h=1.03*(f<1?f*f*.5:p>1?f-.5:o-1-.5*Math.max(0,p)**2),g=d?1-h/i:h/i,_=d?a+Math.PI:a,v=c(_,e.yaw,T.smoothstep(f,o-.36,o+.75)),y=c(v,_+Math.PI,T.smoothstep(f,s-1,s));return{x:e.x+g*t,z:e.z+g*n,yaw:y,pace:m,travel:h}}}function Le(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i),o=1.58-a;if(o<=0)return;let s=a?r/a:1,c=a?i/a:0,l=(n.x-e.x)*s+(n.z-e.z)*c,u=o*T.clamp(l/Math.max(a,1e-4),0,1);e.x-=s*u,e.z-=c*u,t.x+=s*(o-u),t.z+=c*(o-u)}function Re(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var ze,Be=e((()=>{E(),Fe(),ze=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.36,height:1,coat:6057347,accent:2642535,gear:`umbrella`,walk:[0,4.36,6.36]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...Pe,{x:31.85,z:-11.21,yaw:2.72,height:1.025,coat:1317411,accent:8303557,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Shell`},{x:33.64,z:-10.36,yaw:2.47,height:.957,coat:1844532,accent:0xe8b579,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Split`}]}));function Ve(e){let t=0xb46c31,n=2109497,r=new d(.242,.017,5,20).rotateX(Math.PI/2),i=new d(.145,.008,5,20).rotateX(Math.PI/2),o=new h(.146,.073,.114,20),s=new d(.061,.007,4,14).rotateX(Math.PI/2),c=new u;for(let e=0;e<=12;e++){let t=-.19+.38*e/12,n=-.122-.012*Math.sin(e*2.3);e?c.lineTo(t,n):c.moveTo(t,n)}c.absarc(0,0,.225,-.57,-2.57,!0);let l=new a(c,12).rotateX(-Math.PI/2);for(let i of[...Ue,...We]){let a=-9.36;e.tube(n,i,.032,a,.266,.063),e.tube(1187111,i,.345,a,.066,.64),e.tube(t,i,.105,a,.08,.1),e.shape(r,t,i,.245,a),e.box(n,i,.237,a,.474,.024,.026),e.box(n,i,.237,a,.026,.024,.474),e.tube(t,i,.623,a,.235,.057),e.tube(8137247,i,.677,a,.233,.069),e.box(3753546,i-.07,.7125,-9.41,.052,.003,.17),e.shape(l,4725012,i,.7122,a);for(let t=0;t<9;t++)e.dot(9280668,i+.02*(t-4)+.01*Math.sin(t*5+i),.7128,-9.19+.03*Math.sin(t*9),.003,.001,.0016)}for(let[t,n]of Ue.entries()){let r=-10.16;e.box(2106151,n,1.018,r,.51,.012,.395),e.shape(o,t%2?2642011:0xefe1b8,n,1.085,r),e.shape(i,0xba4e27,n,1.143,r),e.tube(0x9e3816,n,1.145,r,.137,.008);for(let t=0;t<4;t++)e.shape(s,0xefad55,n+.046*Math.cos(t*2),1.149+.002*t,r+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,n+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,n+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,n+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function He(e,t){let{root:n,body:r,head:i,skin:a,coat:o,accent:s,cloth:c,round:l,box:u}=t;r.position.y=.814;let d=2175299,f=1252646,p=new S(0,1,0),m=new S;function h(e,t,n){e.position.lerpVectors(t,n,.5),m.subVectors(n,t),e.scale.y=m.length()+.009,e.quaternion.setFromUnitVectors(p,m.normalize())}for(let t of[-1,1]){let r=new S(.11*t,.79,0),a=new S(.14*t,.736,.354),o=new S(.121*t,.346,.153);h(c(n,d,0,0,0,.181,1,.18),a,r),h(c(n,d,0,0,0,.136,1,.15),o,a),l(n,f,o.x,.316,.186,.15,.149,.285),u(n,f,o.x,.257,.186,.15,.035,.28),e%3==1&&(l(i,f,t*.143,.023,.022,.069,.153,.14),l(i,s,t*.171,.023,.022,.024,.109,.092))}e%3==1?(u(r,s,0,.35,-.159,.285,.034,.045),u(r,s,0,.293,-.163,.195,.019,.035)):(l(r,o,0,.408,-.15,.402,.216,.195),u(r,s,0,.382,-.245,.147,.029,.012)),u(r,f,0,.178,-.172,.014,.254,.014);let g=[-1,1].map(e=>({side:e,upper:c(n,o,0,0,0,.153,1,.16),sleeve:c(n,o,0,0,0,.13,1,.137),hand:l(n,a,0,0,0,.107,.103,.13)})),_=[-1,1].map(()=>c(n,0xffcd83,0,0,0,.013,1,.013)),v=[-1,1].map(()=>c(n,0xffbc49,0,0,0,.009,1,.009)),y=new S,b=new S,x=new S,C=new S,w=T.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,a=w(n,.5,1.98)-w(n,2.54,3.8),o=w(n,4.1,5.1)-w(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);r.rotation.x=.275+.225*a-.18*o+.015*c,i.rotation.x=.19-.09*a-.29*o+.032*c,i.rotation.y=s*o*.98+.086*c,r.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:i}of g){y.set(e*.215,.45,0).applyMatrix4(r.matrix);let o=e===1?a:0;b.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),i.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),h(t,b,y),h(n,i.position,b)}let l=g[1].hand.position,u=w(n,.52,1.43)-w(n,1.6,2.11);for(let[e,t]of _.entries()){let n=e*2-1;x.set(.013+n*.008,1.153+.102*a,.796-.283*a),C.copy(l).sub(x).multiplyScalar(1.43).add(x),C.x+=n*.023,h(t,x,C),C.set(x.x+n*.009,x.y-.168*u,x.z+.057*u),h(v[e],x,C),v[e].scale.x=v[e].scale.z=Math.max(1e-4,.009*u)}}}var Ue,We,Ge,Ke,qe,Je=e((()=>{E(),Ue=[-1.92,-.96],We=[0,.96],Ge=.64,Ke=[0xa44132,3166824],qe=[0xeec061,0xd5e2cb]})),Ye,Xe=e((()=>{Ye=`// The scanner axis leans as the courier banks. Both positions are in
// market metres, with the axis anchored at the plane of the street.
uniform vec4 scanners[2];
float scanFalloff(vec3 p) {
  vec2 a = p.xz - (scanners[0].xy + p.y*scanners[0].zw);
  vec2 b = p.xz - (scanners[1].xy + p.y*scanners[1].zw);
  float r = max(.16,1.37-.26*p.y);
  float reach = max(0.,1.-min(dot(a,a),dot(b,b))/(r*r));
  return reach*reach*(1.-smoothstep(3.9,4.4,p.y));
}
`})),Ze,Qe=e((()=>{Ze=`#include <fog_pars_fragment>
varying vec3 tint,bulb,local;
varying float panel;
#ifdef SCANNERS
  varying vec3 glint;
#endif

varying vec3 sight,axis;
#ifdef HARDWARE
vec3 hardware(){
  float facing=abs(dot(normalize(axis),normalize(sight)));
  if(panel<-1.5){
    float shine=pow(facing,6.);
    return vec3(.007,.012,.018)+vec3(.08,.129,.16)*shine+.039*bulb;
  }
  // Opal sleeve around a bright core. Keep both lamp temperatures.
  vec3 milk=mix(vec3(.83,.9,.93),bulb,.21);
  return milk*(.57+.68*facing);
}
#else
uniform sampler2D grain;
varying vec3 across;
varying vec2 seam;

// Integrate the binding across a pixel as the walker steps away.
float thread(float d,float width,float pixel){
  float w=max(.0002,.55*pixel);
  return (1.-smoothstep(width-w,width+w,abs(d)))*min(1.,width/w);
}

vec3 lining(vec3 dye,float rib,float edge){
  float spill=1./(1.+135.*dot(local.xz,local.xz));
  vec3 light=bulb*spill;
  vec3 cloth=dye*.19+vec3(.002,.005,.009)+.29*light;
  #ifdef SCANNERS
    cloth+=.05*glint;
  #endif
  vec3 wire=vec3(.005,.009,.015)+.06*light;
  float pin=thread(seam.y-.50,.016,fwidth(seam.y));
  wire+=pin*(vec3(.047,.066,.082)+.34*light);
  return mix(cloth,wire,rib)*(1.-.52*edge);
}

// Each wet facet rolls the sky, horizontal shop signs and narrow window
// returns through a different angle as the carrier leans or the eye moves.
vec3 reflections(vec3 ray){
  float sky=smoothstep(.26,.97,ray.y);
  float shop=smoothstep(.11,.89,-ray.x+.32*ray.z);
  float neon=exp2(-12.*abs(ray.y-.37+.14*ray.z));
  float ribbon=exp2(-22.*abs(ray.y-.66+.18*ray.z));
  float glass=exp2(-15.*abs(ray.z+.48))*smoothstep(.05,.83,ray.y);
  float sign=pow(max(0.,dot(ray,vec3(.18,.56,-.807))),14.);
  vec3 color=vec3(.037,.083,.146)*sky;
  color+=vec3(.29,.064,.042)*shop*(neon+.67*ribbon);
  color+=vec3(.12,.24,.31)*glass+vec3(.24,.117,.049)*sign;
  return color;
}

vec4 canopy(){
  vec3 view=normalize(sight);
  vec3 n=normalize(axis);
  // Signed width and radial distance interpolate continuously right to
  // the crown. The two edges of each tapered panel meet at either rib.
  float gap=.198*(seam.y-abs(seam.x));
  float hem=.77*(1.-seam.y);
  float dx=fwidth(gap);
  float dy=fwidth(hem);
  float rib=thread(gap,.0036,dx);
  float edge=thread(hem,.008,dy);
  vec3 dye=(vec3(.003,.004,.009)+tint*vec3(.204,.207,.18))*panel;
  #ifndef CLEAR_CANOPY
    if(!gl_FrontFacing) return vec4(lining(dye,rib,edge),1.);
  #endif

  // Long puckers are pulled out along the seams. Smaller patches of
  // damp and wax resist the water and break up the reflected strips.
  vec2 patchUV=local.xz+vec2(tint.r,tint.b);
  float damp=texture2D(grain,patchUV*.115).r;
  float crease=texture2D(grain,seam*vec2(.118,.032)+panel).r;
  float bead=texture2D(grain,patchUV*1.05).r;
  float detail=1.-smoothstep(.004,.02,dx);
  float pull=exp2(-gap*26.)*detail;
  float ripple=.062*sin(gap*274.+3.*crease)*pull*sign(seam.x);
  float tension=(crease-.5)*(.079+.21*pull)+ripple;
  n=normalize(n+across*tension+vec3(0.,(damp-.5)*.089,0.));
  vec3 ray=reflect(-view,n);
  float grazing=pow(1.-clamp(abs(dot(view,n)),0.,1.),3.);
  float footprint=max(fwidth(local.x),fwidth(local.z));
  float drops=smoothstep(.61,.91,bead)*smoothstep(.24,.69,damp)*(1.-smoothstep(.003,.012,footprint));
  #ifdef CLEAR_CANOPY
    // A dark wire is welded inside each seam. Keep the binding dyed
    // and let light pass through the sheet between the reflections.
    vec3 light=reflections(vec3(ray.x,abs(ray.y),ray.z));
    light*=.68+.58*crease+.82*grazing;
    // The sky traces the shoulder of the cover even against the pale
    // steam that often washes over the near side of the Market.
    light+=vec3(.047,.109,.152)*grazing;
    float flare=1./(1.+113.*dot(local.xz,local.xz));
    vec3 color=vec3(.016,.036,.052)+.39*dye+light;
    color+=bulb*(.25*flare+.09*drops);
    color+=drops*(vec3(.11,.16,.2)+light);
    float wire=thread(gap,.0034,dx);
    float tape=thread(hem,.019,dy);
    float stitch=thread(gap-.005,.002,dx);
    float piping=thread(hem-.019,.0045,dy);
    color=mix(color,vec3(.01,.015,.024)+.14*light,wire);
    color=mix(color,dye*(1.08+.71*damp)+.22*light,tape);
    color+=stitch*(vec3(.059,.086,.102)+.51*light);
    color+=piping*(vec3(.11,.16,.21)+.27*bulb+.48*light);
    #ifdef SCANNERS
      color+=glint*(.68+.32*damp);
    #endif
    float sheen=min(1.,2.*max(light.r,light.b));
    float alpha=.116+.051*damp+.25*grazing+.53*sheen+.34*drops+.22*flare;
    alpha=mix(alpha,.94,max(max(tape,piping),wire));
    return vec4(color,min(.96,alpha+.23*stitch));
  #else
    float gloss=(.22+.55*grazing)*(.38+.71*damp+.44*crease);
    vec3 light=reflections(ray);
    float key=smoothstep(-.36,.93,dot(n,vec3(.43,.61,.66)));
    vec3 color=dye*(.32+.49*key)*(.75+.3*damp+.18*bead);
    color+=light*gloss+vec3(.008,.019,.034)*grazing;
    color+=drops*(vec3(.019,.042,.06)+.36*light);

    // Rolled tape shades the edge. The loose thread along its inside
    // catches a thin reflection without turning the hem into a lamp.
    color*=1.-.49*rib-.33*edge;
    float welt=thread(gap-.005,.0018,dx)+thread(hem-.009,.0016,dy);
    color+=welt*(vec3(.013,.025,.033)+.37*light);
    #ifdef SCANNERS
      color+=glint*(.57+.28*damp+.51*rib);
    #endif
    return vec4(color,1.);
  #endif
}
#endif

void main(){
  #ifdef HARDWARE
    gl_FragColor=vec4(hardware(),1.);
  #else
    gl_FragColor=canopy();
  #endif
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`}));function $e(e){let t=new f(e);return t.r>it&&t.g>at?t.setRGB(2.46,1.74,1.31):t.setRGB(1.21,2.54,3.31)}function et(e,t=!1){let n=e%5;return t||n===0||n===2||n===3?`vinyl`:`nylon`}function tt(e){let t=e===`frame`,n=[],r=[],i=[],a=[],o=[],s=2*Math.PI/10,c=[0,.24,.5,.76,1],l=[0,.25,.5,.75,1];function u(e){let t=Math.cos(e),a=Math.sin(e),s=r.length;for(let e of[0,1]){let o=e?.315:.022,s=e?-.26*.5**1.9-.0195:-.078;for(let e of[-1,0,1]){let c=e*.0035;n.push(t*o-a*c,s-(e?.005:0),a*o+t*c),i.push(a*e,-.6,-t*e),r.push(-2)}}for(let e=s;e<s+2;e++)o.push(e,e+1,e+3,e+3,e+1,e+4)}for(let d=0;d<10;d++){if(t){u(d*s);continue}let f=r.length;for(let t=0;t<c.length;t++){let u=c[t];for(let c=0;c<l.length;c++){if(!t&&c)continue;let p=(d+l[c])*s,m=Math.cos(p),h=Math.sin(p),g=2*l[c]-1,_=-.26*u**1.9,v=u*(1-g*g),y=e===`vinyl`?Math.max(0,u*2-1):0,b=.63*(1-.06*v)-.026*y*y,x=_-.039*u+.018*u*v-.083*y*y;n.push(m*u*b,x,h*u*b);let S=(.494*u**.9+.039-.036*v+.332*y)/(b-.0378*v-.104*u*y),C=(.036-.0756*S)*g*u/(b*.5*s);if(t?i.push(m*S-h*C,1,h*S+m*C):i.push(0,1,0),a.push(u*g,u),r.push(1+.07*Math.cos(3.7*d)),t&&c){let e=r.length-1;t===1?o.push(f,e,e-1):o.push(e-6,e,e-1,e-6,e-5,e)}}}}if(!t)return{positions:n,cloth:r,indices:o,normals:i,seams:a};let d=r.length;for(let e=0;e<10;e++){let t=e*Math.PI/5;for(let e of[-.815,-.076])n.push(.018*Math.cos(t),e,.018*Math.sin(t)),i.push(Math.cos(t),0,Math.sin(t)),r.push(-1);let a=d+2*e,s=d+2*((e+1)%10);o.push(a,a+1,s,a+1,s+1,s)}return{positions:n,cloth:r,indices:o,normals:i,seams:a}}function nt(e=`nylon`,n){let r=e===`vinyl`,i=e===`frame`,{positions:a,cloth:o,indices:c,normals:l,seams:u}=st[e],d=new j;return d.setAttribute(`position`,new s(a,3)),d.setAttribute(`cloth`,new s(o,1)),d.setAttribute(`normal`,new s(l,3)),i||d.setAttribute(`uv`,new s(u,2)),d.setIndex(c),[d,new t({side:2,transparent:r,depthWrite:!r,forceSinglePass:!0,defines:{HARDWARE:i,CLEAR_CANOPY:r,SCANNERS:!!n},fog:!0,uniforms:{...A.clone(k.fog),...n&&{scanners:n},...!i&&{grain:{value:ie()}}},vertexShader:(n?Ye:``)+`
      #include <fog_pars_vertex>
      attribute float cloth;
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      varying vec3 sight,axis;
      #ifndef HARDWARE
        varying vec3 across;
        varying vec2 seam;
      #endif
      #ifdef SCANNERS
        varying vec3 glint;
      #endif
      ${ot}
      void main(){
        bulb=lightColor();
        local=position;
        panel=cloth;
        tint=instanceColor;
        mat4 frame=modelMatrix*instanceMatrix;
        vec3 p=(frame*vec4(position,1.)).xyz;
        sight=cameraPosition-p;
        axis=mat3(frame)*normal;
        #ifndef HARDWARE
          across=mat3(frame)*vec3(-position.z,0.,position.x)/max(.02,length(position.xz));
          seam=uv;
        #endif
        #ifdef SCANNERS
          glint=vec3(.12,.49,.69)*scanFalloff(p);
        #endif
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:Ze})]}function rt(){let e=new t({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${ot}
      void main(){
        mat4 m=modelViewMatrix*instanceMatrix;
        vec3 axis=m[1].xyz;
        vec3 center=m[3].xyz;
        vec3 view=normalize(-center);
        vec3 across=cross(view,axis);
        vec3 right=across/max(.001,length(across));
        vec3 p=center+axis*position.y+right*length(axis)*position.x;
        // Lift the bottom edge in front of the glove, then taper to the hub.
        float offset=mix(.091,.032,step(0.,position.y));
        gl_Position=projectionMatrix*vec4(p+view*offset,1.);
        meters=position.xy;
        bulb=lightColor()*exp(-.00068*dot(center,center));
      }
    `,fragmentShader:`
      varying vec2 meters;
      varying vec3 bulb;
      void main(){
        float d=length(vec2(meters.x,max(abs(meters.y)-.36,0.)));
        float bloom=.33*exp(-29.*d)+.29*exp(-10.*d);
        float collar=length(meters+vec2(0.,.383));
        bloom+=.095*exp(-19.*collar);
        float hot=1.-smoothstep(.015,.027,d);
        float fade=1.-smoothstep(.139,.19,d);
        gl_FragColor=vec4(mix(bulb,vec3(.88,.97,1.),.23+.45*hot),fade*(bloom+.3*hot));
      }
    `});return[new r(.38,1.09),e]}var it,at,ot,st,ct=e((()=>{E(),Xe(),F(),Qe(),it=.52,at=.21,ot=`
  vec3 lightColor() {
    return instanceColor.r>${it} && instanceColor.g>${at}
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`,st={frame:tt(`frame`),nylon:tt(`nylon`),vinyl:tt(`vinyl`)}}));function lt(e){if(e.name!==`Guest0`&&e.name!==`Guest7`)return e;let t=e.name===`Guest0`,n=e.shapes.map(e=>{let n=new j,r=e.getAttribute(`position`).clone(),i=e.getAttribute(`surface`);for(let e=0;e<r.count;e++){let n=r.getY(e),a=r.getZ(e);if(n>=-.116||a>=.06||Math.round(i.getW(e)*255)!==1)continue;let o=T.smoothstep(-n,.116,.144),s=r.getX(e),c=1-(t?.56:.23)*o,l=1-(t?.47:.19)*o;r.setXYZ(e,s*c,n-(t?.075:.045)*o,a*l)}for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setAttribute(`position`,r),n.setIndex(e.index)});return{...e,shapes:n}}function ut(e,t,n,r){e.rotation.x=.16+.1*Math.cos(2*Math.PI*t),e.rotation.y=.15+.33*Math.sin(t*.86),e.rotation.z=-.09*n,r&&e.position.copy(pt).applyQuaternion(e.quaternion).add(ft)}function dt(e,t,n,r){let i=new S(t,1.467,n+.017),a=new S(0,.133,.026);return e.scale.setScalar(r?1.052:.86),(t,n)=>{e.rotation.set(.264-.34*n+.035*Math.sin(t*1.43),.207+.594*n+.037*Math.cos(t*.96),-.051),e.position.copy(a).applyQuaternion(e.quaternion).add(i),e.updateMatrix()}}var ft,pt,mt=e((()=>{E(),ft=new S(0,.59,.008),pt=new S(0,.122,.015)}));function ht(e,t,r,a){let s=new i,u=new i;u.name=`shoppers`,e.add(u);let d=ce(u,lt,`street`),p=P(r?Math.abs(Math.floor(r[0]?.x??0)):0),m=new Set,b=new Set,C=0,w=0,ee=[],E=[];function D(e,t,n,r){let i=new g;return i.position.set(t,n,r),e.add(i),i}let k=new O,A=new S(1.45,4,1.45),j=[],M=new c,N=new v,re=!1,ie=0,F=new S,I=new S,L=[],z=new y;function B(e,t=z){let r=[],i=[],a=t.transparent&&t.blending===1,o=[],s=[],c=(e,t)=>s[t]-s[e],d,p=0;return L.push(f=>{if(r.length){if(d||(d=new l(e,t,r.length),d.instanceMatrix.setUsage(n),d.frustumCulled=!1,i.forEach((e,t)=>d.setColorAt(t,e)),u.add(d)),d.count=f?r.length:p,a){o.length=d.count;for(let e=0;e<o.length;e++)o[e]=e,s[e]=F.setFromMatrixPosition(r[e].matrixWorld).distanceToSquared(I);o.sort(c);for(let e=0;e<o.length;e++)d.setColorAt(e,i[o[e]]);d.instanceColor.needsUpdate=!0}for(let e=0;e<d.count;e++)d.setMatrixAt(e,r[a?o[e]:e].matrixWorld);d.instanceMatrix.needsUpdate=!0}}),(e,t,n,a,o,s,c,l)=>{let u=D(e,n,a,o);return u.scale.set(s,c,l),r.push(u),re||p++,i.push(new f(t)),u}}let V=B(new h(.424,.5,1,10)),oe=new x({vertexColors:!0,specular:4346720,shininess:26}),H=B(ge(),oe),se=B(me(),oe),U=B(new o(.5,8,6)),W=B(new _),fe=B(...nt(`frame`)),pe={nylon:B(...nt(`nylon`,a)),vinyl:B(...nt(`vinyl`,a))},he=0,_e=B(...rt()),G=1054497,ve=xe(),ye=new x({vertexColors:!0,specular:2700348,shininess:22}),be=B(ve.thigh,ye),K=B(ve.calf,ye),q=B(ve.boot,new x({vertexColors:!0,specular:4278865,shininess:36})),J=0,Y=[];function X(e,n,r,i,a,o,c,l=0,u,h){let g=u?.walk?Ie(u):void 0,_=u?.walk?Math.hypot(u.walk[0],u.walk[1])/i:0,v=Math.ceil(_/1.25),y=v?_/v:1.25,x=u?.gear===`phone`,O=u?.activity,k=D(s,e,0,n);k.scale.setScalar(i),h===void 0&&ee.push(k),re&&j.push(k),u?.alleyCoat&&E.push(k.position);let A=D(k,0,.85,0),M=D(A,0,.677,.038),N=D(A,.154,.297,.285),P=re?ie++:Y.length,F=P*2.24,I=P%2==1,L=[0xb97b58,0xeca580,8935484][P%3],ae;if(d){let i=u?.queue?m:u?.watch?b:void 0,o=p(e,n,i,u?.walk,l),s=Y.length;u?.alleyCoat||(a=te[(s*3+Math.abs(Math.floor(n)))%te.length]);let f=ue(a),_=u&&!g&&!O&&!c&&!x&&h===void 0;if(L=le(o),M.position.set(0,.732,.046),d.bind(`Guest`+o,M.matrixWorld,c?$e(c):void 0,c?N.matrixWorld:void 0),_){let i=u.gear===`pack`?[4,5][C++%2]:[0,3,7,6,1,2][w++%6];d.bind(`Customer `+i,k.matrixWorld,f),Y.push((i,a,o)=>{!u.queue&&Number.isFinite(J)?Re(k.position,o,e,n,J):k.position.set(e,0,n);let s=Math.sin(.68*i+F),c=a-.08*Math.cos(F),l=u.watch?T.smoothstep(c,.14,.91)*(1-T.smoothstep(c,2.43,3.81)):0,d=Math.atan2(t.x-k.position.x,t.z-k.position.z)-r,f=Math.atan2(Math.sin(d),Math.cos(d))*l,p=4*T.clamp(c-1,0,1)*T.clamp(2-c,0,1);k.rotation.y=r+.42*f,M.rotation.y=.58*f+.25*s*(1-l),M.rotation.x=.046+.065*Math.sin(i*1.62+F)-.33*p*l,M.rotation.z=.046*s,M.position.y=.732+.004*Math.sin(i*1.6+F)});return}let v=D(A,0,-.85,0),y=h===void 0?O===`vendor`?`Oilskin`:u?.alleyCoat??ne(s,u?.gear===`pack`):`Bomber`;ae=d.bind(y,v.matrixWorld,f)}else{V(A,a,0,.225,0,.465,.54,.36);let e=I&&h===void 0;if(V(A,a,0,e?.012:.042,0,.528,e?.3:.235,.395),U(A,a,0,.46,0,.52,.215,.32),W(A,1384235,0,.16,.172,.025,.6,.022),V(A,o,0,.543,.018,.329,.099,.32),W(A,o,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(u||h!==void 0)&&!c){let e=[3086617,5977384,2104866,0x9b7553][P%4];U(M,e,0,.015,-.004,.28,.341,.291),I&&U(M,e,0,-.049,-.147,.177,.244,.184),U(M,o,0,.121,.022,.305,.17,.32),u?.gear===`cap`||h===0||h===4?W(M,o,0,.086,.173,.255,.023,.208):V(M,o,0,.085,.021,.314,.067,.341)}else U(M,a,0,.026,-.024,.321,.379,.367);U(M,1054755,0,.016,.09,.26,.292,.216),U(M,L,0,.007,.123,.186,.22,.173),U(M,L,0,-.006,.21,.043,.045,.04),c&&U(M,a,0,.105,.109,.271,.114,.293);for(let e of[-1,1])U(M,2103592,e*.043,.015,.202,.025,.015,.014),W(A,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24}if(h!==void 0){Y.push(He(h,{root:k,body:A,head:M,skin:L,coat:a,accent:o,cloth:V,round:U,box:W}));return}let R=D(A,-.22,.457,.01);if(H(R,a,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,H(R,a,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,U(R,G,-.064,-.558,.121,.09,.148,.107),U(R,G,-.036,-.548,.168,.046,.073,.059),O===`vendor`)W(A,0xeee1be,0,.17,.189,.35,.53,.046),W(A,o,0,.315,.218,.23,.083,.021);else if(u?.gear===`pack`||!d&&u&&u.gear!==`cap`){for(let e of[-1,1])W(A,G,.143*e,.398,-.014,.043,.204,.308).rotation.z=e*.12,W(A,G,.159*e,.248,.107,.046,.133,.077).rotation.x=.24,W(A,0x997955,.154*e,.305,.149,.051,.024,.014);W(A,G,0,.215,-.205,.357,.419,.178),U(A,a,0,.325,-.236,.373,.292,.216),W(A,o,0,.134,-.302,.307,.19,.09),W(A,G,0,.18,-.35,.289,.017,.009),W(A,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else if(!d||O===`flowers`||P%3==0&&!x){if(d){let e=D(R,.253,-1.305,.055);d.bind(`Canvas bag`,e.matrixWorld,new f(I?0xedc69f:9480890))}else{for(let e of[-.087,.087])W(R,o,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;W(R,I?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),W(R,o,-.151,-.856,.124,.009,.044,.268)}if(O===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;W(R,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,U(R,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let z=D(A,.218,.456,0),B;if(c){H(A,a,.247,.3,.025,.151,.33,.155).rotation.z=.14;let e=new S(.269,.144,.031),t=N.position.clone().add(new S(.026,-.021,-.053)),n=e.clone().lerp(t,.5),r=e.sub(t);H(A,a,n.x,n.y,n.z,.109,r.length(),.111).quaternion.setFromUnitVectors(new S(0,1,0),r.normalize());let i=$e(c).multiplyScalar(.15).addScalar(.5);se(N,i.getHex(),0,0,0,1,1,1),V(N,G,0,-.017,0,.049,.238,.049),V(N,8032668,0,.091,0,.061,.023,.061),V(N,6190211,0,.868,0,.057,.088,.057);let o=pe[et(he++,!!u?.alleyCoat)];fe(N,c,0,.91,0,1,1,1),o(N,c,0,.91,0,1,1,1),_e(N,c,0,.4645,0,1,1,1),U(N,3691880,0,.932,0,.056,.06,.056)}else if(H(z,a,.026,-.143,0,.146,.319,.155),B=D(z,.026,-.283,0),B.rotation.x=x?-1.03:-.42,H(B,a,0,-.134,0,.127,.291,.133),U(B,x?L:G,0,-.292,0,.094,.14,.104),U(B,x?L:G,-.032,-.282,.046,.047,.075,.051),x){let e=D(B,-.028,-.295,.06);e.rotation.x=2.35,W(e,1054755,0,0,0,.121,.216,.025),W(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),W(e,2713223,0,.033,-.021,.099,.105,.006),U(e,2242387,.031,.072,.014,.035,.035,.016)}let oe=[4214886,4999499,3624780,3358288][P%4],ce=[-1,1].map(e=>{let t=be(k,oe,0,0,0,1,1,1);return{side:e,hip:t,knee:K(t,oe,0,-.394,0,1,1,1),foot:q(k,2963521,0,0,0,1,1,1)}});Y.push((a,o,s)=>{let c=g?.(a),d=a*.4+F,f=l*Math.sin(d),p=c?.pace??(l?Math.cos(d):0),m=(c?.travel??f)/(i*y),h=c?m+.25+(I?.5:0):(p<0?-1:1)*(m+F/(2*Math.PI))-.235,_=Math.sin(2*Math.PI*(h+.235)),b=_*Math.abs(p);ae&&(ae.stride=_*T.smoothstep(Math.abs(p),0,.55));let S=Math.sin(a*1.58+F),C=c?.x??e,w=c?.z??n+f;if(k.rotation.y=c?.yaw??(l?Math.PI*(1-T.smoothstep(p,-.34,.34)):r),u?.queue?k.position.set(e,0,n):O?ke(k.position,s,e,n,O):u&&Number.isFinite(J)?Re(k.position,s,C,w,J):k.position.set(C,0,w),A.rotation.z=.023*b,A.rotation.y=.07*b,Se(A,ce,h,p,S,y,m,v),M.rotation.y=.22*Math.sin(a*.82+F),M.rotation.x=.065+.048*S,z.rotation.x=.31*b-.06,O&&B){let e=Math.sin(a*(.89+P%5*.087)+F),t=T.smoothstep(e,-.12,.94),n=O===`choose`;A.rotation.y=.14*e,M.rotation.x=n?.27+t*.18:.08+.09*Math.sin(a*2.4+F),z.rotation.x=n?-.16-.64*t:-.25-.35*t,B.rotation.x=n?-.78:-.85-t*1.04}if(u?.queue){let e=T.smoothstep(Math.sin(.72*a+F),-.05,.94);A.rotation.y=.12*S,M.rotation.y-=.3*e,x&&B&&(M.rotation.x+=.37*e,z.rotation.x=-.26-.37*e,B.rotation.x=-1.02-.62*e)}if(u?.watch){let e=o-.085*Math.sin(F),n=T.smoothstep(e,.14,.91)*(1-T.smoothstep(e,2.43,3.81)),i=T.clamp(e-1,0,1),a=Math.atan2(t.x-k.position.x,t.z-k.position.z)-r,s=Math.atan2(Math.sin(a),Math.cos(a)),c=4*i*(1-i);A.rotation.y+=n*s*.48,M.rotation.y=T.lerp(M.rotation.y,s*.52,n),M.rotation.x-=c*.29,A.rotation.x=.03*S-.07*c,x&&(z.rotation.x=-.66-n*(.87+.24*c)-.05*S)}N.rotation.z=.07+.033*S,N.rotation.x=.06+.02*b,R.rotation.x=-.28*b+.065*Math.cos(d)})}function Ce(){X(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),X(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),X(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),X(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),X(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),X(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),X(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),X(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),X(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36);for(let e of De.slice(0,2))X(e.x,e.z,e.yaw,e.height,e.coat,e.accent,0,0,e);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;X(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}ie=Y.length;let e={yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`,x:ae+3.5,z:R-1.7};X(e.x,e.z,e.yaw,e.height,e.coat,e.accent,0,0,e),Ue.forEach((e,t)=>X(ae-e,R-Ge,0,1,Ke[t],qe[t],0,0,void 0,t))}r||Ce(),re=!r;for(let e of r??[...ze,...De.slice(2)]){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;X(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let we=de(u,ee),Te=-1,Z=new S;function Ee(e,t,n,r=n){let i=n?.position??new S(0,1.62,12);n&&M.setFromProjectionMatrix(N.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let a=Math.hypot(i.x-Z.x,i.z-Z.z);J=Te<0||e<Te||a>1?1/0:Math.max(1.75*(e-Te),a),Z.copy(i),Te=e;for(let n of Y)n(e,t,i);E.length===2&&J&&Le(E[0],E[1],i),k.makeEmpty();for(let e of j)k.expandByPoint(e.position);let o=!n||!j.length||M.intersectsBox(k.expandByVector(A));s.updateMatrixWorld(),I.copy(i),r&&r!==n&&u.worldToLocal(I.copy(r.position)),d?.update(e,r),we();for(let e of L)e(o)}return Ee(0,0),Ee}var gt=e((()=>{pe(),M(),he(),G(),Te(),Oe(),Be(),Je(),B(),E(),ct(),Fe(),mt()}));export{ge as C,ce as D,pe as E,U as O,G as S,le as T,Fe as _,dt as a,Ee as b,rt as c,We as d,Ve as f,$ as g,Ge as h,mt as i,W as k,Xe as l,Ue as m,gt as n,ut as o,Je as p,lt as r,ct as s,ht as t,Ye as u,Ae as v,ue as w,_e as x,Oe as y};