import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as t,D as n,Et as r,F as i,Kt as a,M as o,P as s,V as c,Zt as l,_ as u,a as d,an as f,b as p,bt as m,c as h,ct as g,dt as _,en as v,ft as y,in as b,jt as x,l as S,ot as C,q as w,r as T,rn as ee,s as E,t as D,tn as O,u as k}from"./three-DD_OUfAr.js";import{d as te,f as A,l as ne,m as re,s as j,u as M}from"./index-DtUQ4pY4.js";import{N,P as ie,w as ae,x as P}from"./sound-session-BN9s7Bde.js";import{a as F,i as I,r as oe,t as L}from"./bakery-site-B8ZyzW9n.js";function R(e,t,n){let[r,i]=F.pig,a=e=>e>r-1.32&&e<r+1.2;a(t)&&(e=>e>i-.99&&e<i+1.08)(n)&&(a(e.x)?n=e.z<i?i-.99:i+1.08:t=e.x<r?r-1.32:r+1.2),e.x=t,e.z=n}function z(e,t,n){if(ae(e,t,n))return;t=Math.max(-2.95,Math.min(H+4.75,t));let r=e=>4.55-se*e;if(t>14&&n>r(t)&&(e.x<=14?t=14:t<=W&&(n=r(t))),t>W){let r=Math.max(3.25,4.53-(t-W)*.65),i=ce+r,a=2.62,o=e.z>ce+3.25&&e.x>W+2;if(n>i&&(o||Math.abs(t-H)<=a)){n=Math.min(U-.5,n);let r=Math.min(a,Math.max(.86,.86+(U-1.55-n)*.82));e.x=Math.max(H-r,Math.min(H+r,t)),e.z=n;return}e.x=t,e.z=Math.min(i,Math.max(ce-Math.min(3.14,r),n));return}t>3.8&&n<-5.78&&e.x<=3.8&&e.z<-5.78&&(t=3.8);let i=t<=3.8?-6.05:Math.min(-5.78,-3.18-se*t);R(e,t,Math.max(i,Math.min(16,n)))}function B(e,t){return e<-5?Math.max(0,Math.min(1,(-t-4.7)*1.5,(e+9)*1.6)):Math.max(0,Math.min(1,(-t-6)/1.2,(5-e)/.8),Math.min(1,(t-U+5.87)/1.2,(5-Math.abs(e-H))/.9))}var se,V,H,U,W,ce,le=e((()=>{P(),I(),se=F.pikePlaceSlope,V=Math.atan(se),[H,U]=F.ramen,[W,ce]=F.postAlley})),ue,de=e((()=>{ue=`#include <batching_pars_vertex>\r
#include <fog_pars_vertex>\r
attribute vec4 surface;\r
attribute vec4 detail;\r
uniform float seconds;\r
uniform bool marketCrew;\r
uniform mat4 stem;\r
varying vec3 dye;\r
varying vec3 norm;\r
varying vec3 venue,sight;\r
varying float stemLight;\r
#ifdef STREET_CAST\r
  varying vec4 tube;\r
#endif\r
varying vec3 fibre;\r
varying vec2 uvFace;\r
flat varying float finish;\r
\r
void main(){\r
  #include <batching_vertex>\r
  float id=getIndirectIndex(gl_DrawID);\r
  vec4 paint=getBatchingColor(id);\r
  #ifdef STREET_CAST\r
    tube=vec4(0.);\r
    if(paint.a>1.) {\r
      tube=paint;\r
      paint=vec4(1.,1.,1.,0.);\r
    }\r
  #endif\r
  finish=floor(surface.w*255.+.5);\r
  dye=surface.rgb*surface.rgb;\r
  if(finish==0.||finish==12.) dye*=paint.rgb;\r
  vec3 local=position;\r
  vec3 axis=normal;\r
  if((finish==12. || finish==5.) && local.y<.85 && paint.a!=0.) {\r
    // Move the hem and its metal snaps together over the thigh.\r
    float drop=.85-local.y;\r
    vec2 width=vec2(.29,.30);\r
    vec2 p=clamp((local.xz+vec2(.145,.13))/width,0.,1.);\r
    vec2 weight=p*p*(3.-2.*p);\r
    float turn=paint.a*(2.*weight.x-1.);\r
    float swing=.26*turn+.1*abs(paint.a)*weight.y;\r
    local.z+=swing*drop;\r
    local.y+=.054*drop*abs(turn);\r
    // Apply the inverse transpose of the same deformation to the normal.\r
    // A wet highlight must travel with the folds across the hip.\r
    vec2 slope=6.*p*(1.-p)/width;\r
    axis.z/=1.+.1*abs(paint.a)*drop*slope.y;\r
    axis.y=(axis.y+axis.z*swing)/(1.-.054*abs(turn));\r
    axis.x-=drop*2.*paint.a*slope.x*(.054*sign(turn)*axis.y+.26*axis.z);\r
  }\r
  if(finish==1.||finish==4.){\r
    float cycle=mod(seconds+2.08*id,3.91+fract(.171*id));\r
    float blink=smoothstep(.22,.288,cycle)*(1.-smoothstep(.314,.46,cycle));\r
    local.zy+=blink*detail.zw;\r
  }\r
  if(finish==1.) dye=vec3(1.);\r
  uvFace=detail.xy;\r
  // The taxi moves the district and some stalls turn the whole group.\r
  // Only the market fixtures live in the batch frame. The view and\r
  // surface normal for reflections must both include the parent pose.\r
  vec4 at=batchingMatrix*vec4(local,1.);\r
  #ifdef STREET_CAST\r
    if(tube.w>1.) {\r
      // Use the same coordinate system as the cheek, even on a head\r
      // turn. A horizontal slice sees the nearest part of the line.\r
      vec3 delta=tube.xyz-at.xyz;\r
      float halfLength=.37*length(batchingMatrix[1].xyz);\r
      delta.y-=clamp(delta.y,-halfLength,halfLength);\r
      tube.xyz=mat3(modelMatrix)*delta;\r
    }\r
  #endif\r
  vec4 pos=modelMatrix*at;\r
  venue=at.xyz;\r
  sight=cameraPosition-pos.xyz;\r
  vec3 localNormal=mat3(batchingMatrix)*axis;\r
  norm=normalize(mat3(modelMatrix)*localNormal);\r
  stemLight=0.;\r
  if(marketCrew && at.z>0.) {\r
    // Nearest point on the 74 cm luminous segment, including the tip\r
    // just above the seller's fingers, follows the original grip track.\r
    vec3 d=stem[3].xyz-at.xyz;\r
    vec3 dir=normalize(stem[1].xyz);\r
    d-=dir*clamp(dot(d,dir),-.37,.37);\r
    float falloff=.109/(.083+dot(d,d));\r
    stemLight=falloff*max(0.,.14+.86*dot(d,normalize(localNormal))*inversesqrt(.001+dot(d,d)));\r
  }\r
  fibre=position;\r
  vec4 mvPosition=viewMatrix*pos;\r
  gl_Position=projectionMatrix*mvPosition;\r
  #include <fog_vertex>\r
}\r
`})),G,fe=e((()=>{G=`#include <fog_pars_fragment>\r
uniform sampler2D portraits,grain;\r
uniform float seconds;\r
uniform float shop;\r
uniform bool marketCrew;\r
varying vec3 dye;\r
varying vec3 norm;\r
varying vec3 venue,sight;\r
varying float stemLight;\r
#ifdef STREET_CAST\r
  varying vec4 tube;\r
#endif\r
varying vec3 fibre;\r
varying vec2 uvFace;\r
flat varying float finish;\r
\r
vec3 eye(){\r
  vec2 p=uvFace*2.-1.-vec2(.026+.021*sin(seconds*1.4),-.132+.014*cos(seconds*2.));\r
  float r=length(p)*.91;\r
  float vein=sin(61.*atan(p.y,p.x)+r*12.);\r
  vec3 iris=mix(vec3(.007,.003,.002),vec3(.12,.052,.022),\r
    smoothstep(.13,.19,r)*(1.-smoothstep(.33,.414,r))*(.78+.19*vein));\r
  vec3 white=mix(iris,vec3(.37,.32,.29),smoothstep(.409,.44,r));\r
  return white*(1.-.66*smoothstep(.03,.42,p.y))+.39*(1.-smoothstep(.028,.097,length(p-vec2(-.114,.113))));\r
}\r
\r
// Metres in the throwing rig. The tail has its own pivot and flex track.\r
vec3 chinook(vec3 n,vec3 v,float fleck,float stain){\r
  bool tail=uvFace.x>2.5;\r
  vec3 p=fibre;\r
  float px=max(length(dFdx(p)),length(dFdy(p)));\r
  float aa=clamp(px*.6,.0003,.007);\r
  float fine=1.-smoothstep(.003,.011,px);\r
  float back=tail?1.:smoothstep(.014,.073,p.y)*smoothstep(-.34,-.23,p.x);\r
  // The authored spots follow the back. A second, sparse pattern catches\r
  // both tail lobes. Sample the existing filtered noise in place of gap.\r
  vec2 uv=p.xy*vec2(.32,.42)+p.z*vec2(.16,-.23);\r
  float spot=back*smoothstep(.72,.90,texture2D(grain,uv).r);\r
  float ink=smoothstep(.017,.064,dye.g)*(1.-.81*spot);\r
  vec3 albedo=dye*mix(vec3(1.),vec3(.69,1.12,1.02),back)*(1.-.73*spot);\r
  float scales=0.,glint=0.;\r
  if(!tail){\r
    // Follow the measured arc of the operculum and the rise of the lateral line.\r
    float plate=p.x+.246+5.35*(p.y+.003)*(p.y+.003);\r
    float seam=1.-smoothstep(.056,.080,abs(p.y));\r
    float lip=1.-smoothstep(.001,.003+aa,abs(plate+.006));\r
    float fold=1.-smoothstep(.001,.003+aa,abs(plate));\r
    albedo+=vec3(.11,.15,.13)*lip*seam*fine;\r
    albedo*=1.-.57*fold*seam*fine;\r
    float y=p.y-.009-.007*smoothstep(-.16,.10,p.x)+.013*smoothstep(.12,.39,p.x);\r
    float flank=smoothstep(.0,.021,plate)*(1.-smoothstep(.34,.40,p.x))*smoothstep(.019,.045,abs(p.z));\r
    float line=1.-smoothstep(.0006,.002+aa,abs(y));\r
    albedo*=1.-.34*line*flank*fine;\r
\r
    // Stagger the 8 mm scallops. Lose the rows before the Nyquist limit.\r
    float rows=y*(1.42-5.*abs(p.z))*135.;\r
    float d=fract(rows)-.5;\r
    float arc=cos(6.283*(125.*p.x+.5*floor(rows)+1.32*d*d))*(1.-4.*d*d);\r
    scales=arc*flank*(1.-smoothstep(.0013,.0037,px));\r
    // The tiny modeled catchlight is behind the cornea in profile.\r
    float eye=length(p.xy-vec2(-.363,.026));\r
    glint=(1.-smoothstep(.001,.0032+aa,eye))*smoothstep(.046,.055,abs(p.z))*fine;\r
  }\r
  // A soft silver skylight and a shorter warm reflection from the pendant.\r
  // Keep the wet coat thin over dark markings, the pupil and the fin rays.\r
  vec3 r=reflect(-v,n);\r
  float rim=1.-clamp(dot(n,v),0.,1.);\r
  float top=smoothstep(-.64,.95,n.y);\r
  vec3 color=albedo*mix(vec3(.28,.33,.39),vec3(.83,.88,.79),top);\r
  color*=.93+.14*stain+.055*scales;\r
  float sky=exp2(-14.*(r.y-.31)*(r.y-.31));\r
  vec2 lamp=vec2(1.8*(r.x+.16),6.3*(r.y-.61));\r
  vec3 coat=vec3(.13,.22,.26)*(sky+rim*rim)+vec3(.52,.36,.21)*exp2(-dot(lamp,lamp));\r
  return color+coat*(.15+.85*ink)*(.83+.34*fleck+.15*scales)+glint*vec3(1.,.94,.79);\r
}\r
\r
// Small, sharp highlights move with the goods as they leave the ice.\r
// The same lights read as broad, milky reflections inside crushed ice.\r
vec3 goods(vec3 n,vec3 v,float fleck,float stain){\r
  vec3 r=reflect(-v,n);\r
  float edge=1.-clamp(dot(v,n),0.,1.);\r
  float top=smoothstep(-.47,.97,n.y);\r
  float pendant=exp(-abs(r.y-.63)*13.);\r
  float strip=exp(-abs(r.y-.255)*16.);\r
  float gap=.38+.62*smoothstep(.25,.73,texture2D(grain,vec2(r.x*.056,.63)).r);\r
  float glint=gap*pendant+.69*strip;\r
  vec3 blue=vec3(.29,.69,1.);\r
  vec3 amber=vec3(1.,.73,.39);\r
  if(finish==10.) {\r
    // Keep the troughs between facets blue and shade the edges of the bins.\r
    float seam=abs(fract(venue.x/1.16)-.5);\r
    float well=1.-.54*smoothstep(.4,.5,seam);\r
    vec3 ice=mix(vec3(.012,.052,.076),dye*vec3(.48,.98,1.45),.32+.63*top);\r
    ice*=.42+.5*stain+.42*fleck;\r
    ice+=vec3(.51,.8,1.)*(.26*edge+.7*glint)*(.16+.84*fleck);\r
    return ice*well;\r
  }\r
  float flank=pow(edge,3.);\r
  float flake=smoothstep(.48,.9,fleck);\r
  float rust=smoothstep(.024,.32,dye.r-dye.b);\r
  vec3 foil=mix(vec3(.63,.83,.92),vec3(.86,.51,.32),rust);\r
  vec3 color=dye*(vec3(.22,.24,.28)+vec3(.59,.53,.39)*top);\r
  color*=.65+.39*stain+.31*fleck;\r
  color+=(foil*(.32*flank+.18*flake*top)+glint*(.1*blue+.55*amber))*(.26+.76*fleck);\r
  // A broad silver reflection travels across the side of the airborne\r
  // salmon. A narrow stripe follows the scales under the dorsal fin.\r
  float line=exp(-abs(r.y-.47)*6.3);\r
  float travel=exp(-abs(r.y-.11)*9.);\r
  color+=(1.-rust)*vec3(.39,.57,.64)*(line*.51+travel*.22)*(.57+.69*fleck);\r
  return color;\r
}\r
\r
void main(){\r
  vec3 n=normalize(norm);\r
  vec3 v=normalize(sight);\r
  // Coordinates stay on each moving piece, including cuffs and faces.\r
  // Mipmaps take out the fabric weave as the visitor steps away.\r
  vec2 uv=fibre.xy+fibre.z*vec2(.41,.83);\r
  vec2 crossGrain=fibre.zy+fibre.x*vec2(-.36,-.5);\r
  float fleck=texture2D(grain,uv*1.68).r;\r
  float stain=texture2D(grain,crossGrain*.134).r;\r
  bool skin=finish==1.;\r
  bool textile=finish==0.||finish==9.||finish==12.;\r
  float sheen=finish==12.?uvFace.x:1.;\r
  vec3 cloth=dye;\r
  float wet=.082;\r
  if(skin) {\r
    cloth=texture2D(portraits,uvFace).rgb*dye;\r
    wet=.073;\r
  }\r
  if(finish==2.){cloth=eye();wet=.22;}\r
  if(finish==3.||finish==4.)wet=.023;\r
  if(finish==5.||finish==9.)wet=.32;\r
  if(finish==11.)wet=.13;\r
  wet*=mix(.24,1.,sheen);\r
\r
  float fold=.5;\r
  if(textile){\r
    // Two oblique samples keep beads round along a turned shoulder.\r
    fleck=mix(fleck,texture2D(grain,crossGrain*1.43).r,.48);\r
    fold=texture2D(grain,uv*vec2(.097,.43)+stain*.012).r;\r
    cloth*=.69+.23*fleck+.25*stain+.13*fold;\r
    wet*=.17+.59*stain+.64*fold;\r
    n=normalize(n+vec3((fleck-.5)*.046,(fold-.5)*.113,(stain-.5)*.072));\r
  }\r
  bool hall=marketCrew&&venue.z<-7.;\r
  vec3 key=hall ? normalize(vec3(-.29*venue.x,.93,.89)) : normalize(vec3(.36,.78,.53));\r
  vec3 rim=normalize(vec3(-.74,.59,-.53));\r
  vec3 cold=vec3(.28,.62,.975);\r
  float wrap=skin?.32:.16;\r
  float light=max(0.,(dot(n,key)+wrap)/(1.+wrap));\r
  float side=max(0.,dot(n,rim));\r
  vec3 warm=vec3(1.,.695,.415);\r
  vec3 fill=mix(vec3(.118,.098,.114),vec3(.279,.421,.554),.5+.5*n.y);\r
  vec3 direct=warm*light*(1.04+shop*.29);\r
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);\r
  vec3 frost=cold*side*(.77+.85*edge);\r
  vec3 color=cloth*(fill+direct+frost);\r
  vec3 h=normalize(key+v);\r
  float spec=pow(max(dot(n,h),0.),skin?29.:mix(16.,59.,sheen));\r
  color+=wet*(warm*spec*.73+cold*edge*(.14+.4*side));\r
\r
  if(textile) {\r
    // Rain beads on a waxed surface catch a narrow line of window\r
    // light. Matte sleeves pick up a broader, softer glancing reflection.\r
    vec3 r=reflect(-v,n);\r
    float slick=finish==9.?.72:finish==12.?sheen:.17;\r
    float window=pow(max(0.,dot(r,normalize(vec3(-.86,.25,.41)))),16.);\r
    float sky=pow(max(0.,dot(r,normalize(vec3(.61,.56,-.55)))),12.);\r
    float worn=.26+.44*stain+.64*fold;\r
    float beads=smoothstep(.68,.88,fleck)*smoothstep(.46,.8,stain);\r
    float shoulder=smoothstep(-.06,.89,n.y);\r
    color*=finish==12.?mix(1.24,.85,sheen):1.;\r
    color+=(.165*warm*window+.195*cold*sky+.03*cold*side)*worn*slick;\r
    color+=cold*shoulder*(.025+.027*fold+.25*beads)*(.16+.84*slick);\r
    color+=warm*beads*spec*.38*slick;\r
    if(hall){\r
      // Brine darkens the rubber bib from the bottom up. Keep the\r
      // orange fabric below the glare on the steel edge and the gloves.\r
      float bib=smoothstep(.075,.27,cloth.r-cloth.g);\r
      float damp=1.-smoothstep(.34,.91,venue.y+.12*(stain-.5));\r
      color*=1.-bib*(.33+.32*damp+.21*(1.-fold));\r
      color+=cold*(.038*window+.023*side)*slick;\r
      color*=.41+.59*smoothstep(.018,.26,venue.y);\r
    }\r
  }\r
  if(skin) {\r
    // Warm reflected light under the brow, cool skylight on the planes\r
    // facing away from the stand and a soft, warm edge at the ear.\r
    float cheek=smoothstep(-.29,.06,fibre.y);\r
    float scatter=(1.-light)*max(0.,dot(v,n));\r
    color+=cloth*vec3(.27,.128,.09)*(.92-.45*n.y+.61*scatter);\r
    color*=cheek*.31+.69;\r
    color*=.94+.12*fleck;\r
    color+=vec3(.041,.028,.014)*side*edge;\r
    if(hall){\r
      float bounce=max(0.,dot(n,normalize(vec3(-sign(venue.x),-.44,.34))));\r
      color+=cloth*(.57*warm*light+.53*cold*bounce)+.068*warm*spec;\r
    }\r
  }\r
  if(finish==3.){\r
    float strands=texture2D(grain,uv*vec2(1.86,.23)).r;\r
    color+=cold*(.027*edge+.021*side)*(.12+strands);\r
  }\r
  #ifdef STREET_CAST\r
    // An awning or umbrella cuts the overhead key. Retain the softer\r
    // blue window from across the street on hair and shoulder edges.\r
    float wetRim=smoothstep(.3,.96,side)*(.09+.91*edge);\r
    if(finish>=1.&&finish<=4.) {\r
      bool shade=tube.w>1.;\r
      color*=shade?vec3(.143,.238,.323):vec3(.53,.731,.81);\r
      if(shade){\r
        // A narrow catchlight moves with the grip. The broader source\r
        // reaches the near cheek and falls away across the nose.\r
        float r2=dot(tube.xyz,tube.xyz);\r
        vec3 dir=tube.xyz*inversesqrt(max(.0001,r2));\r
        float wrapLamp=max(0.,.26+.74*dot(n,dir));\r
        float catchLight=pow(max(0.,dot(n,normalize(dir+v))),49.);\r
        vec3 lamp=tube.w<2.5?vec3(.68,.72,.64):vec3(.76,1.08,1.37);\r
        float skinGlow=smoothstep(.37,.91,cloth.r);\r
        color+=lamp*(.079/(.107+r2))*(cloth*wrapLamp*(1.-.23*skinGlow)+(finish==2.?.38:.087)*catchLight);\r
      }\r
      color+=cold*wetRim*(shade?.067:.116);\r
      if(finish==3.)color*=.57+.31*stain;\r
    }\r
    if(textile){\r
      color+=cold*(.019*side+.079*wetRim)*smoothstep(.33,1.35,venue.y)*(.34+.72*stain);\r
    }\r
  #endif\r
  if(marketCrew && !hall){\r
    if(skin)color*=vec3(.47,.62,.76);\r
    if(finish==11.)color*=.64;\r
    color+=stemLight*(vec3(1.,.58,.23)*cloth+vec3(.091,.058,.021)*(.3+edge));\r
  }\r
  if(finish==13.)color=2.95*dye+vec3(.018,.006,.001);\r
  if(finish==7.)color=vec3(1.,.75,.27);\r
  if(finish==8.)color=mix(vec3(.14,.38,.48),vec3(.025,.095,.16),abs(n.y));\r
  if(finish==6.||finish==10.){\r
    if(uvFace.x>1.5)color=chinook(n,v,fleck,stain);\r
    else color=goods(n,v,fleck,stain);\r
  }\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
  #include <fog_fragment>\r
}\r
`}));function pe(e,n,r,i,a){let o=n.atlas.clone(),s=new v(0),c=new v(new g),l=new t({vertexShader:ue,fragmentShader:G,defines:{STREET_CAST:a===`street`},uniforms:{...O.clone(D.fog),seconds:s,stem:c,grain:{value:N()},portraits:{value:o},marketCrew:{value:a===`market`},shop:{value:+(a===`market`||a===`pier`)}},side:2,fog:!0}),p=r.flatMap(e=>e.shapes),m=new d(i,p.reduce((e,t)=>e+t.getAttribute(`position`).count,0),p.reduce((e,t)=>e+t.index.count,0),l);m.name=a===`market`?`Flower seller and fish exchange`:`Raincoats and portraits`,m.frustumCulled=!1,m.sortObjects=!1;let h=new Map(r.map(e=>[e.name,e.shapes.map(e=>m.addGeometry(e))]));if(a===`market`){let e=m.geometry.getAttribute(`detail`);for(let[t,n]of[[`Chinook`,2],[`Chinook caudal fin`,3]])for(let r of h.get(t)??[]){let{vertexStart:t,vertexCount:i}=m.getGeometryRangeAt(r);for(let r=t;r<t+i;r++)e.setX(r,n)}}e.add(m);function _(e,t=new u(1,1,1),n){let r=h.get(e),i=m.addInstance(r[0]),a=new f(t.r,t.g,t.b,0);m.setColorAt(i,a);let o=!1;return(e,s=!1,c=0)=>{n?(a.set(0,.4645,0,1).applyMatrix4(n),a.w=t.r>t.b?2:3,m.setColorAt(i,a)):a.w!==c&&(a.w=c,m.setColorAt(i,a)),o!==s&&r.length>1&&(o=s,m.setGeometryIdAt(i,r[Number(o)])),m.setMatrixAt(i,e)}}return{actor:_,seconds:s,stem:c,mesh:m}}var me=e((()=>{T(),ie(),de(),fe()}));function he(e,t,n){let r=ne();if(!r)return;let i=[];function a(e,t,n=new u,r){let a={name:e,matrix:t,tint:n,stride:0,handle:r};return i.push(a),a}let o,s,c=new b,l=new b;function d(a,u){if(i.length){if(!o){let a=new Set(i.map(e=>e.name)),c=r.roles.filter(e=>a.has(e.name));o=pe(e,r,t?c.map(t):c,i.length,n),s=i.map(e=>o.actor(e.name,e.tint,e.handle))}o.seconds.value=a,u&&(e.updateWorldMatrix(!0,!1),c.copy(u.position),e.worldToLocal(c));for(let e=0;e<i.length;e++){let{matrix:t,stride:n}=i[e],r=u&&l.setFromMatrixPosition(t).distanceToSquared(c)>100;s[e](t,r,n)}}}return{bind:a,update:d}}function ge(e){return ye[e]}function _e(e){return new u(e).multiplyScalar(1.6)}function ve(e,n){let i=new c(new r(1.24,.81).rotateX(-Math.PI/2),new t({depthWrite:!1,transparent:!0,vertexShader:`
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
        }`}),n.length);i.name=`Contact at the pavement`,i.frustumCulled=!1,e.add(i);let a=new g().makeTranslation(0,.011,0),o=new g;return()=>{for(let e=0;e<n.length;e++)o.multiplyMatrices(n[e].matrixWorld,a),i.setMatrixAt(e,o);i.instanceMatrix.needsUpdate=!0}}var ye,be=e((()=>{T(),j(),me(),ye=[9525063,0xd29175,7948342,7882293,0xb4755d,6370855,0xc77d6c,8932917,8802878,0xa46953,8538425,0xc67d61,0xc17b6b,9459525,0xd69684,0xad7164,0xb77463]}));function xe(){let e=[],t=[],n=[],r=new u(3686987),i=new u(6521229),a=new u;function s(o){let s=e.length/3,c=o[0].length;for(let n of o)for(let[o,s,c,l]of n){e.push(.001*o,.001*s,.001*c);let n=C.smoothstep(s,-30,60)*(1-C.smoothstep(Math.hypot(o,c),32,72));a.copy(r).lerp(i,.39*n).multiplyScalar(l),t.push(a.r,a.g,a.b)}let l=s+(o.length-1)*c;for(let e=s;e<l;e+=c)for(let t=0;t<c;t++){let r=e+t,i=e+(t+1)%c;n.push(r,i,r+c,i,i+c,r+c)}for(let e=1;e<c-1;e++)n.push(s,s+e+1,s+e),n.push(l,l+e,l+e+1)}s([[-65,29,-32,24,32,.74],[-45,22,-20,24,33,.92],[-39,22,-16,23,35,.68],[-35,22,-13,25,37,1.32],[-26,28,-8,22,39,.91],[-16,34,-4,17,42,1.09],[1,36,-1,13.5,44,1.12],[16,33,1,14,38,.74]].map(([e,t,n,r,i,a])=>Array.from({length:8},(o,s)=>{let c=s*Math.PI/4,l=s%2?1.07:1,u=s===1?1.17:s===7?.7:1;return[t+r*l*Math.cos(c),n+i*l*Math.sin(c),e,a*u]})));let c=[[1,0,1.06],[.62,.89,1.23],[-.5,.96,.81],[-1,0,.71],[-.5,-.96,.68],[.62,-.89,.59]];function l(e){s(e.map(([e,t,n,r,i,a])=>{let o=e*Math.PI/180;return c.map(([e,s,c])=>{let l=C.lerp(n,r,.5+.5*e);return[l*Math.cos(o),t+i*s,l*Math.sin(o),c*a]})}))}for(let[e,t,n,r]of[[32,11.3,144,21.2],[10.6,11.8,155,21.9],[-10.5,11.2,149,22.1],[-30.1,10.1,125,22.2]]){let i=r+t*2+1.6;l([[3,e-1,r,i,t*.9,.78],[31,e+1,r,i+2,t,1.17],[56,e+1.1,r,i-1,t*.95,.77],[72,e+.3,r,i+1,t,1.08],[n-35,e-1.2,r,i-1,t,.93],[n-13,e-2,r,i-3,t*.93,1.11],[n,e-2.5,r+3,i-7,t*.56,.85]])}l([[-236,18,40,51,6.5,.93],[-224,24,36.5,59,11.5,1.16],[-211,33,34,57,13,.86],[-188,38,21,50,13,1.1],[-163,36,21,48,13,.91],[-135,29,21,49,14,1.09],[-105,14,24,54,20,.91],[-76,-5,24,58,25,.83]]);let d=new k;return d.name=`Umbrella glove`,d.setAttribute(`position`,new o(e,3)),d.setAttribute(`color`,new o(t,3)),d.setIndex(n),d.computeVertexNormals(),d}var K=e((()=>{T()}));function Se(){let e=new w([[.02,-.506],[.39,-.505],[.438,-.498],[.437,-.435],[.405,-.43],[.45,-.413],[.493,-.33],[.47,-.266],[.52,-.19],[.491,-.119],[.521,.12],[.57,.33],[.546,.41],[.551,.43],[.48,.516],[.32,.582],[.008,.621]].map(([e,t])=>new ee(e,t)),12),t=e.getAttribute(`position`),n=new S(new Float32Array(t.count*3),3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=Math.atan2(r,a),s=.02*Math.sin(3*o-i*12)+.018*Math.cos(6*o-i*7),c=1+s,l=i<-.43?.59:i<-.41?1.47:i>.42&&i<.5?.64:1.04+3.3*s;n.setXYZ(e,l*1.33,l*1.17,l),t.setXYZ(e,r*c,i+.025*Math.cos(o*2+i*6)+.11*r,a*c)}return e.setAttribute(`color`,n),e.computeVertexNormals(),e}function q(e,t,n,r,i){let a=n.clone().sub(r),o=n.clone().lerp(r,.5),s=Se().scale(2*i,a.length(),2*i);s.applyQuaternion(new x().setFromUnitVectors(new b(0,1,0),a.normalize())),e.shape(s,t,o.x,o.y,o.z)}var J=e((()=>{T()}));function Ce(e,t=!1){let n=[],r=[],i=[],a=e[0].length;function s(e){for(let[t,i,a,o]of e)n.push(t*.001,i*.001,a*.001),r.push(o,o,o)}e.forEach(s);for(let t=1;t<e.length;t++){let e=(t-1)*a;for(let t=0;t<a;t++){let n=e+t,r=e+(t+1)%a;i.push(n,n+a,r,r,n+a,r+a)}}if(t){let t=(e.length-1)*a;for(let e=0;e<a/2-1;e++){let n=a-1-e;i.push(e,e+1,n,n,e+1,n-1),i.push(t+e,t+n,t+e+1,t+n,t+n-1,t+e+1)}}else{let t=n.length/3;s(e[0]),s(e[e.length-1]);for(let e=1;e<a-1;e++)i.push(t,t+e,t+e+1),i.push(t+a,t+a+e+1,t+a+e)}let c=new k;return c.setAttribute(`position`,new o(n,3)),c.setAttribute(`color`,new o(r,3)),c.setIndex(i),c.computeVertexNormals(),c}function we(e,t){let n=Ce(e.map(([e,t,n,r,i,a,o,s=1],c)=>Array.from({length:8},(l,u)=>{let d=Math.PI/4*u,f=Math.sin(d),p=Math.cos(d),m=.041*Math.cos(3*d+c*1.8)+.022*Math.sin(2*d-c*.7),h=(1+m)*(u%2?s:1),g=u===2||u===6?.82:u===0?1.13:1;return[t*f*h,e+i*f+a*p,r+n*p*h,o*g*(1+4.7*m)]}))),{normal:r,position:i,color:a}=n.attributes,o=new b,s=new b;for(let e=0;e<i.count;e++){o.fromBufferAttribute(i,e),o.y-=t;let n=(t<0?o.y:-o.y)+Math.min(0,.58*o.z),c=1-C.smoothstep(n,.018,.072);if(!c)continue;o.normalize(),s.fromBufferAttribute(r,e).lerp(o,c).normalize(),r.setXYZ(e,s.x,s.y,s.z);let l=C.lerp(a.getX(e),.93+.13*o.z,c);a.setXYZ(e,l,l,l)}return n}function Te(){return Ce([[-76,18,-92,-69,-1],[-50,48,-98,-74,42],[-9,51,-98,-74,74],[36,46,-90,-70,53],[80,56,-98,-75,6],[131,61,-98,-76,-18],[170,52,-94,-72,-22],[196,15,-81,-62,-46]].map(([e,t,n,r,i])=>{let a=e>-50&&e<80,o=[[.89,n,.26],[1,n+4,.54],[1,r-3,1.63],[.93,r,.55],[.86,r+.57*(i-r),a?.57:1.06],[.42,i,i>10?.78:1.42]],s=o.map(([n,r,i])=>[-n*t,r,e,i]),c=o.reverse().map(([n,r,i])=>[n*t,r,e,i]);return[...s,...c]}),!0)}function Ee(){let e=we([[39,98,85,0,0,0,.36,.916],[-83,84,78,-2,-4,4,.76,.8],[-162,79,65,0,10,-7,1.16,.868],[-291,78,83,9,-26,16,1.13],[-341,67,69,12,11,8,.65],[-394,70,76,5,-3,0,1.12],[-444,46,49,4,0,0,.73]],-.394),t=we([[48,45,50,2,0,0,.76],[4,66,69,4,-3,0,.99],[-54,67,72,-2,-10,17,.8],[-135,71,80,-12,14,-3,1.12],[-224,57,66,-7,-17,9,.8],[-260,63,69,-1,12,-6,1.23],[-286,57,60,2,-7,-2,.59],[-310,62,68,2,4,8,1.2],[-333,59,65,3,3,4,.6]],0),n=Te();return e.name=`Trouser thigh`,t.name=`Trouser calf`,n.name=`Rain boot`,{thigh:e,calf:t,boot:n}}function De(e,t,n,r,i,a,o,s){let c=C.smoothstep,l=c(Math.abs(r),0,.55),u=s?1:l,d=Math.sin(n*2*Math.PI);e.position.x=.019*l*d;let f=.843+.002*i-.05*u*(1-d*d);for(let{side:r,hip:i,foot:l}of t){let t=n+(r<0?.5:0),d=t-Math.floor(t),p=s&&o<.25&&d>=.75,m=s&&o>=s-.2&&d>.55,h=c(d,p?.75:.55,m?.75:1),g=a*(.236-d+(p?.5:0)+(p||m?.5:1)*h),_=p?0:c(d,.36,.59)*(1-c(h,.1,.69)),v=m?0:1-c(d,0,.087)+c(h,.55,.988),y=u*(.585*_-.162*v),b=(p||m?.033:.057)*u*(4*h*(1-h)),x=y>ke,S=y>je,w=y<0?-.05:S?.196:x?.17:.131,T=S?.081:x?.094:.098,ee=Math.cos(y),E=Math.sin(y),D=x?.131+Ae+(S?Me:0):w,O=C.lerp(r*.052,g,u)+D-w*ee+T*E;l.position.set(r*(.098-.022*u),T*ee+w*E+b,Oe+O),l.rotation.x=y,i.position.set(e.position.x+r*.095,r*.095*e.rotation.z,Oe);let k=l.position.x-i.position.x,te=Math.sqrt(.75**2-k*k-O*O);f=Math.min(f,l.position.y+te-i.position.y)}e.position.y=f;for(let{hip:e,knee:n,foot:r}of t){e.position.y+=f;let t=r.position.x-e.position.x,i=e.position.y-r.position.y,a=r.position.z-Oe,o=t*t+i*i+a*a,s=Math.acos((o-Y*Y-X*X)/(2*Y*X)),c=Math.atan2(X*Math.sin(s),Y+X*Math.cos(s));e.rotation.set(-Math.atan2(a,Math.sqrt(t*t+i*i))-c,0,Math.atan2(t,i),`ZXY`),n.rotation.x=s}}var Y,X,Oe,ke,Ae,je,Me,Ne=e((()=>{T(),Y=.394,X=.358,Oe=-.027,ke=Math.atan2(.004,.039),Ae=Math.hypot(.039,.004),je=Math.atan2(.013,.026),Me=Math.hypot(.026,.013)}));function Z(e,t,n,r,i,a,o){let{yaw:s}=L;return{x:L.x+e*Math.cos(s)+t*Math.sin(s),z:L.z-e*Math.sin(s)+t*Math.cos(s),yaw:s-Math.PI/2+n,height:r,coat:i,accent:a,gear:o,queue:!0}}function Pe(e){let t=1.985;for(let[n,r]of[[1,5.95],[6.71,12.64]]){let i=(r-n)/3;for(let r=0;r<=3;r++){let a=n+i*r;e.tube(3153952,a,.035,t,.112,.07),e.tube(0xb48648,a,.508,t,.029,.98),e.tube(0xffd996,a,.941,t,.053,.1),e.dot(0xfdb45c,a,1.027,t,.062,.063,.062),r!==3&&(e.box(9183770,a+i*.5,.906,t,i,.082,.035),e.box(0xffb354,a+i*.5,.922,2.005,i,.013,.009))}}e.box(3743786,6.71,1.24,t,.038,.55,.038),e.box(6231825,6.71,1.523,t,1.06,.39,.058)}var Fe,Ie=e((()=>{oe(),Fe=[Z(1.23,1.59,-.76,.96,2639443,0xf8a443,`cap`),Z(2.08,1.5,-.08,1.02,9519416,0xfbc591,`phone`),Z(2.94,1.64,-.45,.9,3763044,0xeeba6f,`pack`),Z(3.8,1.53,-.12,1.05,2571351,5689029,`cap`),Z(4.66,1.6,.3,.98,0xd48b36,8863794,`phone`),Z(5.53,1.51,-.27,.94,7291996,0xe5be91,`cap`),Z(7.4,1.4,.12,1.01,3233140,0xf14d39,`umbrella`),Z(8.38,1.25,-.32,.9,0xbe603f,7066312,`pack`),Z(9.28,1.39,.11,1.04,2503493,0xf1ac58,`phone`),Z(10.25,1.32,-.16,.94,7880787,0xfaa83b,`umbrella`),Z(11.25,1.47,.28,1.03,1860446,0xdef4cd,`cap`),Z(12.17,1.41,-.31,.98,3030371,3653324,`umbrella`)]}));function Le(e,t,n,r,i){if(i===`vendor`)return e.set(n,.2,r);let a=Math.hypot(n-t.x,r-t.z),o=(4.18-ze[i])*(1-C.smoothstep(a,.9,2.15));return e.set(n+o*Be,0,r-o*Ve)}function Q(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=ze[o],u=Re(e)+t;return{x:$.x+Be*l+Ve*u,z:$.z-Ve*l+Be*u,yaw:$.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var $,Re,ze,Be,Ve,He,Ue=e((()=>{le(),T(),$={x:16,z:-4.7554,yaw:V+Math.PI/2},Re=e=>-3.14+5.45*e,ze={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},Be=Math.cos($.yaw),Ve=Math.sin($.yaw),He=[Q(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),Q(0,-.25,.71,.97,3562355,0xcadab8,`browse`),Q(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),Q(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),Q(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),Q(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),Q(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),Q(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),Q(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),Q(1,.07,.28,1.09,8992845,0xffd285,`vendor`),Q(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),Q(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),Q(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),Q(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),Q(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),Q(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),Q(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),Q(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),Q(3,1.99,.25,1,8472672,0xf3aa52,`choose`),Q(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function We(e){let[t,n,r]=e.walk,i=Math.hypot(t,n),a=Math.atan2(t,n),o=i/1.03+1,s=o+3.4,c=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return l=>{let u=(l+r)%(2*s),d=u>=s,f=u%s,p=o-f,m=Math.max(0,Math.min(1,f,p)),h=1.03*(f<1?f*f*.5:p>1?f-.5:o-1-.5*Math.max(0,p)**2),g=d?1-h/i:h/i,_=d?a+Math.PI:a,v=c(_,e.yaw,C.smoothstep(f,o-.36,o+.75)),y=c(v,_+Math.PI,C.smoothstep(f,s-1,s));return{x:e.x+g*t,z:e.z+g*n,yaw:y,pace:m,travel:h}}}function Ge(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i),o=1.58-a;if(o<=0)return;let s=a?r/a:1,c=a?i/a:0,l=(n.x-e.x)*s+(n.z-e.z)*c,u=o*C.clamp(l/Math.max(a,1e-4),0,1);e.x-=s*u,e.z-=c*u,t.x+=s*(o-u),t.z+=c*(o-u)}function Ke(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var qe,Je=e((()=>{T(),Ue(),qe=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.36,height:1,coat:6057347,accent:2642535,gear:`umbrella`,walk:[0,4.36,6.36]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...He,{x:31.85,z:-11.21,yaw:2.72,height:1.025,coat:1317411,accent:8303557,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Shell`},{x:33.64,z:-10.36,yaw:2.47,height:.957,coat:1844532,accent:0xe8b579,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Split`}]}));function Ye(e){let t=0xb46c31,n=2109497,r=new l(.242,.017,5,20).rotateX(Math.PI/2),i=new l(.145,.008,5,20).rotateX(Math.PI/2),a=new p(.146,.073,.114,20),o=new l(.061,.007,4,14).rotateX(Math.PI/2);for(let[s,c]of Ze.entries()){let l=-9.36;e.tube(n,c,.032,l,.266,.063),e.tube(1187111,c,.345,l,.066,.64),e.tube(t,c,.105,l,.08,.1),e.shape(r,t,c,.245,l),e.box(n,c,.237,l,.474,.024,.026),e.box(n,c,.237,l,.026,.024,.474),e.tube(t,c,.623,l,.235,.057),e.tube(9841947,c,.677,l,.233,.069);let u=-10.16;e.box(2106151,c,1.018,u,.51,.012,.395),e.shape(a,s%2?2642011:0xefe1b8,c,1.085,u),e.shape(i,0xba4e27,c,1.143,u),e.tube(0x9e3816,c,1.145,u,.137,.008);for(let t=0;t<4;t++)e.shape(o,0xefad55,c+.046*Math.cos(t*2),1.149+.002*t,u+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,c+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,c+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,c+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function Xe(e,t){let{root:n,body:r,head:i,skin:a,coat:o,accent:s,cloth:c,round:l,box:u}=t;r.position.y=.814;let d=2175299,f=1252646,p=new b(0,1,0),m=new b;function h(e,t,n){e.position.lerpVectors(t,n,.5),m.subVectors(n,t),e.scale.y=m.length()+.009,e.quaternion.setFromUnitVectors(p,m.normalize())}for(let t of[-1,1]){let r=new b(.11*t,.79,0),a=new b(.14*t,.736,.354),o=new b(.121*t,.346,.153);h(c(n,d,0,0,0,.181,1,.18),a,r),h(c(n,d,0,0,0,.136,1,.15),o,a),l(n,f,o.x,.316,.186,.15,.149,.285),u(n,f,o.x,.257,.186,.15,.035,.28),e%3==1&&(l(i,f,t*.143,.023,.022,.069,.153,.14),l(i,s,t*.171,.023,.022,.024,.109,.092))}e%3==1?(u(r,s,0,.35,-.159,.285,.034,.045),u(r,s,0,.293,-.163,.195,.019,.035)):(l(r,o,0,.408,-.15,.402,.216,.195),u(r,s,0,.382,-.245,.147,.029,.012)),u(r,f,0,.178,-.172,.014,.254,.014);let g=[-1,1].map(e=>({side:e,upper:c(n,o,0,0,0,.153,1,.16),sleeve:c(n,o,0,0,0,.13,1,.137),hand:l(n,a,0,0,0,.107,.103,.13)})),_=[-1,1].map(()=>c(n,0xffcd83,0,0,0,.013,1,.013)),v=[-1,1].map(()=>c(n,0xffbc49,0,0,0,.009,1,.009)),y=new b,x=new b,S=new b,w=new b,T=C.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,a=T(n,.5,1.98)-T(n,2.54,3.8),o=T(n,4.1,5.1)-T(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);r.rotation.x=.275+.225*a-.18*o+.015*c,i.rotation.x=.19-.09*a-.29*o+.032*c,i.rotation.y=s*o*.98+.086*c,r.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:i}of g){y.set(e*.215,.45,0).applyMatrix4(r.matrix);let o=e===1?a:0;x.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),i.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),h(t,x,y),h(n,i.position,x)}let l=g[1].hand.position,u=T(n,.52,1.43)-T(n,1.6,2.11);for(let[e,t]of _.entries()){let n=e*2-1;S.set(.013+n*.008,1.153+.102*a,.796-.283*a),w.copy(l).sub(S).multiplyScalar(1.43).add(S),w.x+=n*.023,h(t,S,w),w.set(S.x+n*.009,S.y-.168*u,S.z+.057*u),h(v[e],S,w),v[e].scale.x=v[e].scale.z=Math.max(1e-4,.009*u)}}}var Ze,Qe,$e,et,tt=e((()=>{T(),Ze=[-3.44,-2.48,-1.54,1.54,2.48,3.44],Qe=.64,$e=[0xa44132,3166824,0xd48736,2450792,8732243,3887210],et=[0xeec061,0xd5e2cb,9649453,0xf0ad59,6927805,0xb14c33]})),nt,rt=e((()=>{nt=`// The scanner axis leans as the courier banks. Both positions are in\r
// market metres, with the axis anchored at the plane of the street.\r
uniform vec4 scanners[2];\r
float scanFalloff(vec3 p) {\r
  vec2 a = p.xz - (scanners[0].xy + p.y*scanners[0].zw);\r
  vec2 b = p.xz - (scanners[1].xy + p.y*scanners[1].zw);\r
  float r = max(.16,1.37-.26*p.y);\r
  float reach = max(0.,1.-min(dot(a,a),dot(b,b))/(r*r));\r
  return reach*reach*(1.-smoothstep(3.9,4.4,p.y));\r
}\r
`})),it,at=e((()=>{it=`#include <fog_pars_fragment>\r
varying vec3 tint,bulb,local;\r
varying float panel;\r
#ifdef SCANNERS\r
  varying vec3 glint;\r
#endif\r
\r
varying vec3 sight,axis;\r
#ifdef HARDWARE\r
vec3 hardware(){\r
  float facing=abs(dot(normalize(axis),normalize(sight)));\r
  if(panel<-1.5){\r
    float shine=pow(facing,6.);\r
    return vec3(.007,.012,.018)+vec3(.08,.129,.16)*shine+.039*bulb;\r
  }\r
  // Opal sleeve around a bright core. Keep both lamp temperatures.\r
  vec3 milk=mix(vec3(.83,.9,.93),bulb,.21);\r
  return milk*(.57+.68*facing);\r
}\r
#else\r
uniform sampler2D grain;\r
varying vec3 across;\r
varying vec2 seam;\r
\r
// Integrate the binding across a pixel as the walker steps away.\r
float thread(float d,float width,float pixel){\r
  float w=max(.0002,.55*pixel);\r
  return (1.-smoothstep(width-w,width+w,abs(d)))*min(1.,width/w);\r
}\r
\r
vec3 lining(vec3 dye,float rib,float edge){\r
  float spill=1./(1.+135.*dot(local.xz,local.xz));\r
  vec3 light=bulb*spill;\r
  vec3 cloth=dye*.19+vec3(.002,.005,.009)+.29*light;\r
  #ifdef SCANNERS\r
    cloth+=.05*glint;\r
  #endif\r
  vec3 wire=vec3(.005,.009,.015)+.06*light;\r
  float pin=thread(seam.y-.50,.016,fwidth(seam.y));\r
  wire+=pin*(vec3(.047,.066,.082)+.34*light);\r
  return mix(cloth,wire,rib)*(1.-.52*edge);\r
}\r
\r
// Each wet facet rolls the sky, horizontal shop signs and narrow window\r
// returns through a different angle as the carrier leans or the eye moves.\r
vec3 reflections(vec3 ray){\r
  float sky=smoothstep(.26,.97,ray.y);\r
  float shop=smoothstep(.11,.89,-ray.x+.32*ray.z);\r
  float neon=exp2(-12.*abs(ray.y-.37+.14*ray.z));\r
  float ribbon=exp2(-22.*abs(ray.y-.66+.18*ray.z));\r
  float glass=exp2(-15.*abs(ray.z+.48))*smoothstep(.05,.83,ray.y);\r
  float sign=pow(max(0.,dot(ray,vec3(.18,.56,-.807))),14.);\r
  vec3 color=vec3(.037,.083,.146)*sky;\r
  color+=vec3(.29,.064,.042)*shop*(neon+.67*ribbon);\r
  color+=vec3(.12,.24,.31)*glass+vec3(.24,.117,.049)*sign;\r
  return color;\r
}\r
\r
vec4 canopy(){\r
  vec3 view=normalize(sight);\r
  vec3 n=normalize(axis);\r
  // Signed width and radial distance interpolate continuously right to\r
  // the crown. The two edges of each tapered panel meet at either rib.\r
  float gap=.198*(seam.y-abs(seam.x));\r
  float hem=.77*(1.-seam.y);\r
  float dx=fwidth(gap);\r
  float dy=fwidth(hem);\r
  float rib=thread(gap,.0036,dx);\r
  float edge=thread(hem,.008,dy);\r
  vec3 dye=(vec3(.003,.004,.009)+tint*vec3(.204,.207,.18))*panel;\r
  #ifndef CLEAR_CANOPY\r
    if(!gl_FrontFacing) return vec4(lining(dye,rib,edge),1.);\r
  #endif\r
\r
  // Long puckers are pulled out along the seams. Smaller patches of\r
  // damp and wax resist the water and break up the reflected strips.\r
  vec2 patchUV=local.xz+vec2(tint.r,tint.b);\r
  float damp=texture2D(grain,patchUV*.115).r;\r
  float crease=texture2D(grain,seam*vec2(.118,.032)+panel).r;\r
  float bead=texture2D(grain,patchUV*1.05).r;\r
  float detail=1.-smoothstep(.004,.02,dx);\r
  float pull=exp2(-gap*26.)*detail;\r
  float ripple=.062*sin(gap*274.+3.*crease)*pull*sign(seam.x);\r
  float tension=(crease-.5)*(.079+.21*pull)+ripple;\r
  n=normalize(n+across*tension+vec3(0.,(damp-.5)*.089,0.));\r
  vec3 ray=reflect(-view,n);\r
  float grazing=pow(1.-clamp(abs(dot(view,n)),0.,1.),3.);\r
  float footprint=max(fwidth(local.x),fwidth(local.z));\r
  float drops=smoothstep(.61,.91,bead)*smoothstep(.24,.69,damp)*(1.-smoothstep(.003,.012,footprint));\r
  #ifdef CLEAR_CANOPY\r
    // A dark wire is welded inside each seam. Keep the binding dyed\r
    // and let light pass through the sheet between the reflections.\r
    vec3 light=reflections(vec3(ray.x,abs(ray.y),ray.z));\r
    light*=.68+.58*crease+.82*grazing;\r
    // The sky traces the shoulder of the cover even against the pale\r
    // steam that often washes over the near side of the Market.\r
    light+=vec3(.047,.109,.152)*grazing;\r
    float flare=1./(1.+113.*dot(local.xz,local.xz));\r
    vec3 color=vec3(.016,.036,.052)+.39*dye+light;\r
    color+=bulb*(.25*flare+.09*drops);\r
    color+=drops*(vec3(.11,.16,.2)+light);\r
    float wire=thread(gap,.0034,dx);\r
    float tape=thread(hem,.019,dy);\r
    float stitch=thread(gap-.005,.002,dx);\r
    float piping=thread(hem-.019,.0045,dy);\r
    color=mix(color,vec3(.01,.015,.024)+.14*light,wire);\r
    color=mix(color,dye*(1.08+.71*damp)+.22*light,tape);\r
    color+=stitch*(vec3(.059,.086,.102)+.51*light);\r
    color+=piping*(vec3(.11,.16,.21)+.27*bulb+.48*light);\r
    #ifdef SCANNERS\r
      color+=glint*(.68+.32*damp);\r
    #endif\r
    float sheen=min(1.,2.*max(light.r,light.b));\r
    float alpha=.116+.051*damp+.25*grazing+.53*sheen+.34*drops+.22*flare;\r
    alpha=mix(alpha,.94,max(max(tape,piping),wire));\r
    return vec4(color,min(.96,alpha+.23*stitch));\r
  #else\r
    float gloss=(.22+.55*grazing)*(.38+.71*damp+.44*crease);\r
    vec3 light=reflections(ray);\r
    float key=smoothstep(-.36,.93,dot(n,vec3(.43,.61,.66)));\r
    vec3 color=dye*(.32+.49*key)*(.75+.3*damp+.18*bead);\r
    color+=light*gloss+vec3(.008,.019,.034)*grazing;\r
    color+=drops*(vec3(.019,.042,.06)+.36*light);\r
\r
    // Rolled tape shades the edge. The loose thread along its inside\r
    // catches a thin reflection without turning the hem into a lamp.\r
    color*=1.-.49*rib-.33*edge;\r
    float welt=thread(gap-.005,.0018,dx)+thread(hem-.009,.0016,dy);\r
    color+=welt*(vec3(.013,.025,.033)+.37*light);\r
    #ifdef SCANNERS\r
      color+=glint*(.57+.28*damp+.51*rib);\r
    #endif\r
    return vec4(color,1.);\r
  #endif\r
}\r
#endif\r
\r
void main(){\r
  #ifdef HARDWARE\r
    gl_FragColor=vec4(hardware(),1.);\r
  #else\r
    gl_FragColor=canopy();\r
  #endif\r
  #include <colorspace_fragment>\r
  #include <fog_fragment>\r
}\r
`}));function ot(e){let t=new u(e);return t.r>dt&&t.g>ft?t.setRGB(2.46,1.74,1.31):t.setRGB(1.21,2.54,3.31)}function st(e,t=!1){let n=e%5;return t||n===0||n===2||n===3?`vinyl`:`nylon`}function ct(e){let t=e===`frame`,n=[],r=[],i=[],a=[],o=[],s=2*Math.PI/10,c=[0,.24,.5,.76,1],l=[0,.25,.5,.75,1];function u(e){let t=Math.cos(e),a=Math.sin(e),s=r.length;for(let e of[0,1]){let o=e?.315:.022,s=e?-.26*.5**1.9-.0195:-.078;for(let e of[-1,0,1]){let c=e*.0035;n.push(t*o-a*c,s-(e?.005:0),a*o+t*c),i.push(a*e,-.6,-t*e),r.push(-2)}}for(let e=s;e<s+2;e++)o.push(e,e+1,e+3,e+3,e+1,e+4)}for(let d=0;d<10;d++){if(t){u(d*s);continue}let f=r.length;for(let t=0;t<c.length;t++){let u=c[t];for(let c=0;c<l.length;c++){if(!t&&c)continue;let p=(d+l[c])*s,m=Math.cos(p),h=Math.sin(p),g=2*l[c]-1,_=-.26*u**1.9,v=u*(1-g*g),y=e===`vinyl`?Math.max(0,u*2-1):0,b=.63*(1-.06*v)-.026*y*y,x=_-.039*u+.018*u*v-.083*y*y;n.push(m*u*b,x,h*u*b);let S=(.494*u**.9+.039-.036*v+.332*y)/(b-.0378*v-.104*u*y),C=(.036-.0756*S)*g*u/(b*.5*s);if(t?i.push(m*S-h*C,1,h*S+m*C):i.push(0,1,0),a.push(u*g,u),r.push(1+.07*Math.cos(3.7*d)),t&&c){let e=r.length-1;t===1?o.push(f,e,e-1):o.push(e-6,e,e-1,e-6,e-5,e)}}}}if(!t)return{positions:n,cloth:r,indices:o,normals:i,seams:a};let d=r.length;for(let e=0;e<10;e++){let t=e*Math.PI/5;for(let e of[-.815,-.076])n.push(.018*Math.cos(t),e,.018*Math.sin(t)),i.push(Math.cos(t),0,Math.sin(t)),r.push(-1);let a=d+2*e,s=d+2*((e+1)%10);o.push(a,a+1,s,a+1,s+1,s)}return{positions:n,cloth:r,indices:o,normals:i,seams:a}}function lt(e=`nylon`,n){let r=e===`vinyl`,i=e===`frame`,{positions:a,cloth:s,indices:c,normals:l,seams:u}=mt[e],d=new k;return d.setAttribute(`position`,new o(a,3)),d.setAttribute(`cloth`,new o(s,1)),d.setAttribute(`normal`,new o(l,3)),i||d.setAttribute(`uv`,new o(u,2)),d.setIndex(c),[d,new t({side:2,transparent:r,depthWrite:!r,forceSinglePass:!0,defines:{HARDWARE:i,CLEAR_CANOPY:r,SCANNERS:!!n},fog:!0,uniforms:{...O.clone(D.fog),...n&&{scanners:n},...!i&&{grain:{value:N()}}},vertexShader:(n?nt:``)+`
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
      ${pt}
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
    `,fragmentShader:it})]}function ut(){let e=new t({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${pt}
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
    `});return[new r(.38,1.09),e]}var dt,ft,pt,mt,ht=e((()=>{T(),rt(),ie(),at(),dt=.52,ft=.21,pt=`
  vec3 lightColor() {
    return instanceColor.r>${dt} && instanceColor.g>${ft}
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`,mt={frame:ct(`frame`),nylon:ct(`nylon`),vinyl:ct(`vinyl`)}}));function gt(e){if(e.name!==`Guest0`&&e.name!==`Guest7`)return e;let t=e.name===`Guest0`,n=e.shapes.map(e=>{let n=new k,r=e.getAttribute(`position`).clone(),i=e.getAttribute(`surface`);for(let e=0;e<r.count;e++){let n=r.getY(e),a=r.getZ(e);if(n>=-.116||a>=.06||Math.round(i.getW(e)*255)!==1)continue;let o=C.smoothstep(-n,.116,.144),s=r.getX(e),c=1-(t?.56:.23)*o,l=1-(t?.47:.19)*o;r.setXYZ(e,s*c,n-(t?.075:.045)*o,a*l)}for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setAttribute(`position`,r),n.setIndex(e.index)});return{...e,shapes:n}}function _t(e,t,n,r){e.rotation.x=.16+.1*Math.cos(2*Math.PI*t),e.rotation.y=.15+.33*Math.sin(t*.86),e.rotation.z=-.09*n,r&&e.position.copy(bt).applyQuaternion(e.quaternion).add(yt)}function vt(e,t,n,r){let i=new b(t,1.467,n+.017),a=new b(0,.133,.026);return e.scale.setScalar(r?1.052:.86),(t,n)=>{e.rotation.set(.264-.34*n+.035*Math.sin(t*1.43),.207+.594*n+.037*Math.cos(t*.96),-.051),e.position.copy(a).applyQuaternion(e.quaternion).add(i),e.updateMatrix()}}var yt,bt,xt=e((()=>{T(),yt=new b(0,.59,.008),bt=new b(0,.122,.015)}));function St(e,t,r,o){let l=new i,d=new i;d.name=`shoppers`,e.add(d);let f=he(d,gt,`street`),v=M(r?Math.abs(Math.floor(r[0]?.x??0)):0),x=new Set,S=new Set,w=0,T=0,ee=[],D=[];function O(e,t,n,r){let i=new m;return i.position.set(t,n,r),e.add(i),i}let k=new E,A=new b(1.45,4,1.45),ne=[],j=new s,N=new g,ie=!1,ae=0,P=new b,F=new b,I=[],oe=new _;function L(e,t=oe){let r=[],i=[],a=t.transparent&&t.blending===1,o=[],s=[],l=(e,t)=>s[t]-s[e],f,p=0;return I.push(u=>{if(r.length){if(f||(f=new c(e,t,r.length),f.instanceMatrix.setUsage(n),f.frustumCulled=!1,i.forEach((e,t)=>f.setColorAt(t,e)),d.add(f)),f.count=u?r.length:p,a){o.length=f.count;for(let e=0;e<o.length;e++)o[e]=e,s[e]=P.setFromMatrixPosition(r[e].matrixWorld).distanceToSquared(F);o.sort(l);for(let e=0;e<o.length;e++)f.setColorAt(e,i[o[e]]);f.instanceColor.needsUpdate=!0}for(let e=0;e<f.count;e++)f.setMatrixAt(e,r[a?o[e]:e].matrixWorld);f.instanceMatrix.needsUpdate=!0}}),(e,t,n,a,o,s,c,l)=>{let d=O(e,n,a,o);return d.scale.set(s,c,l),r.push(d),ie||p++,i.push(new u(t)),d}}let R=L(new p(.424,.5,1,10)),z=new y({vertexColors:!0,specular:4346720,shininess:26}),B=L(Se(),z),se=L(xe(),z),V=L(new a(.5,8,6)),W=L(new h),ce=L(...lt(`frame`)),le={nylon:L(...lt(`nylon`,o)),vinyl:L(...lt(`vinyl`,o))},ue=0,de=L(...ut()),G=1054497,fe=Ee(),pe=new y({vertexColors:!0,specular:2700348,shininess:22}),me=L(fe.thigh,pe),ye=L(fe.calf,pe),be=L(fe.boot,new y({vertexColors:!0,specular:4278865,shininess:36})),K=0,q=[];function J(e,n,r,i,a,o,s,c=0,d,p){let m=d?.walk?We(d):void 0,h=d?.walk?Math.hypot(d.walk[0],d.walk[1])/i:0,g=Math.ceil(h/1.25),_=g?h/g:1.25,y=d?.gear===`phone`,E=d?.activity,k=O(l,e,0,n);k.scale.setScalar(i),p===void 0&&ee.push(k),ie&&ne.push(k),d?.alleyCoat&&D.push(k.position);let A=O(k,0,.85,0),j=O(A,0,.677,.038),M=O(A,.154,.297,.285),N=ie?ae++:q.length,P=N*2.24,F=N%2==1,I=[0xb97b58,0xeca580,8935484][N%3],oe;if(f){let i=d?.queue?x:d?.watch?S:void 0,o=v(e,n,i,d?.walk,c),l=q.length;d?.alleyCoat||(a=te[(l*3+Math.abs(Math.floor(n)))%te.length]);let u=_e(a),h=d&&!m&&!E&&!s&&!y&&p===void 0;if(I=ge(o),j.position.set(0,.732,.046),f.bind(`Guest`+o,j.matrixWorld,s?ot(s):void 0,s?M.matrixWorld:void 0),h){let i=d.gear===`pack`?[4,5][w++%2]:[0,3,7,6,1,2][T++%6];f.bind(`Customer `+i,k.matrixWorld,u),q.push((i,a,o)=>{!d.queue&&Number.isFinite(K)?Ke(k.position,o,e,n,K):k.position.set(e,0,n);let s=Math.sin(.68*i+P),c=a-.08*Math.cos(P),l=d.watch?C.smoothstep(c,.14,.91)*(1-C.smoothstep(c,2.43,3.81)):0,u=Math.atan2(t.x-k.position.x,t.z-k.position.z)-r,f=Math.atan2(Math.sin(u),Math.cos(u))*l,p=4*C.clamp(c-1,0,1)*C.clamp(2-c,0,1);k.rotation.y=r+.42*f,j.rotation.y=.58*f+.25*s*(1-l),j.rotation.x=.046+.065*Math.sin(i*1.62+P)-.33*p*l,j.rotation.z=.046*s,j.position.y=.732+.004*Math.sin(i*1.6+P)});return}let g=O(A,0,-.85,0),_=p===void 0?E===`vendor`?`Oilskin`:d?.alleyCoat??re(l,d?.gear===`pack`):`Bomber`;oe=f.bind(_,g.matrixWorld,u)}else{R(A,a,0,.225,0,.465,.54,.36);let e=F&&p===void 0;if(R(A,a,0,e?.012:.042,0,.528,e?.3:.235,.395),V(A,a,0,.46,0,.52,.215,.32),W(A,1384235,0,.16,.172,.025,.6,.022),R(A,o,0,.543,.018,.329,.099,.32),W(A,o,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(d||p!==void 0)&&!s){let e=[3086617,5977384,2104866,0x9b7553][N%4];V(j,e,0,.015,-.004,.28,.341,.291),F&&V(j,e,0,-.049,-.147,.177,.244,.184),V(j,o,0,.121,.022,.305,.17,.32),d?.gear===`cap`||p===0||p===4?W(j,o,0,.086,.173,.255,.023,.208):R(j,o,0,.085,.021,.314,.067,.341)}else V(j,a,0,.026,-.024,.321,.379,.367);V(j,1054755,0,.016,.09,.26,.292,.216),V(j,I,0,.007,.123,.186,.22,.173),V(j,I,0,-.006,.21,.043,.045,.04),s&&V(j,a,0,.105,.109,.271,.114,.293);for(let e of[-1,1])V(j,2103592,e*.043,.015,.202,.025,.015,.014),W(A,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24}if(p!==void 0){q.push(Xe(p,{root:k,body:A,head:j,skin:I,coat:a,accent:o,cloth:R,round:V,box:W}));return}let L=O(A,-.22,.457,.01);if(B(L,a,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,B(L,a,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,V(L,G,-.064,-.558,.121,.09,.148,.107),V(L,G,-.036,-.548,.168,.046,.073,.059),E===`vendor`)W(A,0xeee1be,0,.17,.189,.35,.53,.046),W(A,o,0,.315,.218,.23,.083,.021);else if(d?.gear===`pack`||!f&&d&&d.gear!==`cap`){for(let e of[-1,1])W(A,G,.143*e,.398,-.014,.043,.204,.308).rotation.z=e*.12,W(A,G,.159*e,.248,.107,.046,.133,.077).rotation.x=.24,W(A,0x997955,.154*e,.305,.149,.051,.024,.014);W(A,G,0,.215,-.205,.357,.419,.178),V(A,a,0,.325,-.236,.373,.292,.216),W(A,o,0,.134,-.302,.307,.19,.09),W(A,G,0,.18,-.35,.289,.017,.009),W(A,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else if(!f||E===`flowers`||N%3==0&&!y){if(f){let e=O(L,.253,-1.305,.055);f.bind(`Canvas bag`,e.matrixWorld,new u(F?0xedc69f:9480890))}else{for(let e of[-.087,.087])W(L,o,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;W(L,F?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),W(L,o,-.151,-.856,.124,.009,.044,.268)}if(E===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;W(L,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,V(L,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let z=O(A,.218,.456,0),H;if(s){B(A,a,.247,.3,.025,.151,.33,.155).rotation.z=.14;let e=new b(.269,.144,.031),t=M.position.clone().add(new b(.026,-.021,-.053)),n=e.clone().lerp(t,.5),r=e.sub(t);B(A,a,n.x,n.y,n.z,.109,r.length(),.111).quaternion.setFromUnitVectors(new b(0,1,0),r.normalize());let i=ot(s).multiplyScalar(.15).addScalar(.5);se(M,i.getHex(),0,0,0,1,1,1),R(M,G,0,-.017,0,.049,.238,.049),R(M,8032668,0,.091,0,.061,.023,.061),R(M,6190211,0,.868,0,.057,.088,.057);let o=le[st(ue++,!!d?.alleyCoat)];ce(M,s,0,.91,0,1,1,1),o(M,s,0,.91,0,1,1,1),de(M,s,0,.4645,0,1,1,1),V(M,3691880,0,.932,0,.056,.06,.056)}else if(B(z,a,.026,-.143,0,.146,.319,.155),H=O(z,.026,-.283,0),H.rotation.x=y?-1.03:-.42,B(H,a,0,-.134,0,.127,.291,.133),V(H,y?I:G,0,-.292,0,.094,.14,.104),V(H,y?I:G,-.032,-.282,.046,.047,.075,.051),y){let e=O(H,-.028,-.295,.06);e.rotation.x=2.35,W(e,1054755,0,0,0,.121,.216,.025),W(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),W(e,2713223,0,.033,-.021,.099,.105,.006),V(e,2242387,.031,.072,.014,.035,.035,.016)}let U=[4214886,4999499,3624780,3358288][N%4],fe=[-1,1].map(e=>{let t=me(k,U,0,0,0,1,1,1);return{side:e,hip:t,knee:ye(t,U,0,-.394,0,1,1,1),foot:be(k,2963521,0,0,0,1,1,1)}});q.push((a,o,s)=>{let l=m?.(a),u=a*.4+P,f=c*Math.sin(u),p=l?.pace??(c?Math.cos(u):0),h=(l?.travel??f)/(i*_),v=l?h+.25+(F?.5:0):(p<0?-1:1)*(h+P/(2*Math.PI))-.235,b=Math.sin(2*Math.PI*(v+.235)),x=b*Math.abs(p);oe&&(oe.stride=b*C.smoothstep(Math.abs(p),0,.55));let S=Math.sin(a*1.58+P),w=l?.x??e,T=l?.z??n+f;if(k.rotation.y=l?.yaw??(c?Math.PI*(1-C.smoothstep(p,-.34,.34)):r),d?.queue?k.position.set(e,0,n):E?Le(k.position,s,e,n,E):d&&Number.isFinite(K)?Ke(k.position,s,w,T,K):k.position.set(w,0,T),A.rotation.z=.023*x,A.rotation.y=.07*x,De(A,fe,v,p,S,_,h,g),j.rotation.y=.22*Math.sin(a*.82+P),j.rotation.x=.065+.048*S,z.rotation.x=.31*x-.06,E&&H){let e=Math.sin(a*(.89+N%5*.087)+P),t=C.smoothstep(e,-.12,.94),n=E===`choose`;A.rotation.y=.14*e,j.rotation.x=n?.27+t*.18:.08+.09*Math.sin(a*2.4+P),z.rotation.x=n?-.16-.64*t:-.25-.35*t,H.rotation.x=n?-.78:-.85-t*1.04}if(d?.queue){let e=C.smoothstep(Math.sin(.72*a+P),-.05,.94);A.rotation.y=.12*S,j.rotation.y-=.3*e,y&&H&&(j.rotation.x+=.37*e,z.rotation.x=-.26-.37*e,H.rotation.x=-1.02-.62*e)}if(d?.watch){let e=o-.085*Math.sin(P),n=C.smoothstep(e,.14,.91)*(1-C.smoothstep(e,2.43,3.81)),i=C.clamp(e-1,0,1),a=Math.atan2(t.x-k.position.x,t.z-k.position.z)-r,s=Math.atan2(Math.sin(a),Math.cos(a)),c=4*i*(1-i);A.rotation.y+=n*s*.48,j.rotation.y=C.lerp(j.rotation.y,s*.52,n),j.rotation.x-=c*.29,A.rotation.x=.03*S-.07*c,y&&(z.rotation.x=-.66-n*(.87+.24*c)-.05*S)}M.rotation.z=.07+.033*S,M.rotation.x=.06+.02*x,L.rotation.x=-.28*x+.065*Math.cos(u)})}function Ce(){J(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),J(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),J(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),J(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),J(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),J(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),J(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),J(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),J(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36);for(let e of Fe.slice(0,2))J(e.x,e.z,e.yaw,e.height,e.coat,e.accent,0,0,e);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;J(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}ae=q.length;for(let e of[{x:-3.05,z:-2.56,yaw:.41,coat:8664873,accent:0xe8ad56,height:.99,gear:`cap`},{x:-3.36,z:-3.68,yaw:.36,coat:2909292,accent:0xb55c40,height:1.06,gear:`pack`},{x:3.04,z:-2.34,yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`}]){let t={...e,x:H+e.x,z:U+e.z};J(t.x,t.z,t.yaw,e.height,e.coat,e.accent,0,0,t)}Ze.forEach((e,t)=>J(H-e,U-Qe,0,1,$e[t],et[t],0,0,void 0,t))}r||Ce(),ie=!r;for(let e of r??[...qe,...Fe.slice(2)]){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;J(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let we=ve(d,ee),Te=-1,Y=new b;function X(e,t,n,r=n){let i=n?.position??new b(0,1.62,12);n&&j.setFromProjectionMatrix(N.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let a=Math.hypot(i.x-Y.x,i.z-Y.z);K=Te<0||e<Te||a>1?1/0:Math.max(1.75*(e-Te),a),Y.copy(i),Te=e;for(let n of q)n(e,t,i);D.length===2&&K&&Ge(D[0],D[1],i),k.makeEmpty();for(let e of ne)k.expandByPoint(e.position);let o=!n||!ne.length||j.intersectsBox(k.expandByVector(A));l.updateMatrixWorld(),F.copy(i),r&&r!==n&&d.worldToLocal(F.copy(r.position)),f?.update(e,r),we();for(let e of I)e(o)}return X(0,0),X}var Ct=e((()=>{be(),A(),K(),J(),Ne(),Ie(),Je(),tt(),le(),T(),ht(),Ue(),xt()}));export{W as A,ge as C,me as D,pe as E,H as M,U as N,V as O,B as P,_e as S,he as T,Ie as _,vt as a,J as b,ut as c,Ye as d,tt as f,Re as g,Ue as h,xt as i,le as j,z as k,rt as l,$ as m,Ct as n,_t as o,Ze as p,gt as r,ht as s,St as t,nt as u,Pe as v,be as w,Se as x,q as y};