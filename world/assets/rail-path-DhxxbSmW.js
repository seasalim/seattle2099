import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n}from"./analytics-TFV36oj8.js";import{$t as r,Bt as i,r as a}from"./three-DD_OUfAr.js";import{F as o,N as s,P as c}from"./sound-session-BN9s7Bde.js";var l,u=e((()=>{l=`uniform sampler2D grain;\r
uniform vec3 channels;\r
varying vec3 p, axis, coat;\r
flat varying float part;\r
\r
float noiseAt(vec2 uv){\r
  return texture2D(grain,uv/256.).r;\r
}\r
\r
float sq(float x){return x*x;}\r
\r
// Each instrument is lit from above and behind by its own display.\r
// Keep some reflected colour on the hardware during the short rests.\r
vec3 spill(float x){\r
  vec3 light=vec3(1.,.346,.052)*(.31+.69*channels.x)*exp2(-.64*sq(x));\r
  light+=vec3(.021,.81,.864)*(.31+.69*channels.y)*exp2(-.39*sq(x-3.04));\r
  light+=vec3(1.,.028,.198)*(.31+.69*channels.z)*exp2(-.39*sq(x+3.04));\r
  return light;\r
}\r
\r
// Broad reflections of the clerestory, a line of recessed overhead strips\r
// and the warm work lights above the mix position. The lobe widens on steel.\r
vec3 studio(vec3 r,vec3 glow,float rough){\r
  float y=r.y+.042*r.x;\r
  float sky=smoothstep(.08,.62,y);\r
  float pane=exp2(-abs(y-.34)*mix(16.,7.,rough));\r
  float lamp=exp2(-abs(y-.69)*mix(72.,23.,rough));\r
  float strips=exp2(-abs(y-.798)*mix(164.,26.,rough));\r
  float floorLight=exp2(-abs(y+.318)*mix(47.,11.,rough));\r
  float vertical=exp2(-abs(r.x+.67+.09*r.z)*mix(49.,16.,rough));\r
  float jamb=exp2(-abs(r.x-.39+.06*r.y)*mix(44.,19.,rough));\r
  vec3 c=mix(vec3(.009,.012,.027),vec3(.13,.212,.337),sky);\r
  c+=vec3(.433,.693,.915)*pane*(.68+.32*r.z);\r
  c+=vec3(1.,.732,.481)*(lamp*1.64+strips*.78+vertical*1.43);\r
  c+=vec3(.55,.83,1.)*jamb*.9;\r
  c+=(vec3(.43,.123,.074)+glow)*floorLight;\r
  c+=glow*(.46+1.01*pane+.72*vertical)*smoothstep(-.83,.65,r.z);\r
  return c;\r
}\r
\r
// A film of lacquer ties the boards together. The feet retain a separate\r
// contact shadow and the isolation pads stop the reflection below the kit.\r
vec3 decking(vec3 v,float grit,float oak){\r
  float dx=abs(p.x-65.);\r
  float board=floor((p.x-44.815)/.55);\r
  float plank=noiseAt(vec2(board*53.,p.z*.94));\r
  float rear=1.-smoothstep(57.85,59.68,p.z);\r
  float joint=abs(fract((p.x-44.815)/.55+.5)-.5);\r
  float bevel=smoothstep(.002,.031,joint);\r
  vec2 q=vec2(dx-6.954,p.z-58.09);\r
  float box=length(max(vec2(0.),abs(q)-vec2(1.13,.434)));\r
  float shadow=.14+.86*smoothstep(.0,.391,box);\r
  float kit=min(length(p.xz-vec2(65.,58.029))-1.86,length(vec2(dx-3.04,p.z-58.029))-.89);\r
  shadow*=.33+.67*smoothstep(.0,.24,kit);\r
  vec3 stain=mix(vec3(.028,.021,.025),vec3(.166,.057,.031),.37*plank+.58*oak);\r
  vec3 reflected=spill(p.x-65.-v.x*1.79);\r
  float gloss=1.-clamp(v.y,0.,1.);\r
  float streaks=.42+.48*oak+.18*grit;\r
  vec3 c=stain*(.69+.38*grit)+reflected*(.058+.31*gloss)*streaks;\r
  c+=vec3(.293,.047,.012)*exp2(-abs(p.z-56.75)*12.);\r
  c*=shadow*(.54+.46*bevel)*(.43+.57*rear);\r
  return c;\r
}\r
\r
vec3 material(vec3 n,vec3 v){\r
  float dx=p.x-65.;\r
  float stage=smoothstep(54.6,57.12,p.z)*(1.-smoothstep(4.54,6.81,p.y));\r
  float desk=1.-smoothstep(.51,1.18,abs(p.z-51.85));\r
  vec3 wash=spill(dx)*stage;\r
  vec3 local=mix(vec3(.024,.427,.535),vec3(.948,.046,.173),step(dx,0.));\r
  vec3 bounce=wash+.23*local*stage+spill(dx*3.04)*desk;\r
  vec2 uv=p.xy+p.z*vec2(-.61,.52);\r
  float grit=noiseAt(uv*201.);\r
  float scratch=noiseAt(uv*vec2(3.1,147.));\r
  float oak=noiseAt(p.xz*vec2(146.,2.77)+noiseAt(p.xz*7.)+p.y*5.);\r
  bool metal=part==CHROME||part==BRASS||part==STEEL;\r
  float rough=metal?.12:.81;\r
  float polish=.035;\r
  vec3 base=coat;\r
  vec3 spec=vec3(1.);\r
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);\r
  if(metal){\r
    rough=part==STEEL?.66:.169;\r
    base*=.11+.11*scratch;\r
    spec=mix(vec3(.47),coat,.81);\r
    polish=part==STEEL?.351:.88;\r
    if(part==BRASS)spec=vec3(1.,.528,.173);\r
  }else if(part==LACQUER||part==DRUM){\r
    base*=.477+.13*grit;\r
    polish=.167;\r
    rough=.127;\r
  }else if(part==TIMBER){\r
    base*=.56+.69*oak+.28*scratch;\r
    polish=.091;\r
  }else if(part==WEAVE){\r
    vec2 mesh=uv*115.;\r
    float near=1.-smoothstep(.124,.61,max(fwidth(mesh.x),fwidth(mesh.y)));\r
    vec2 cell=abs(fract(mesh)-.5);\r
    base*=.747+.53*grit+.46*near*smoothstep(.25,.41,length(cell));\r
    polish=.02;\r
  }else if(part==DRIVER){\r
    base*=.74+.49*grit;\r
    polish=.052;\r
    rough=.49;\r
  }else if(part==VINYL){\r
    vec2 center=vec2(mod(p.z-45.71+.9685,1.937)-.9685,mod(p.y-2.214+.957,1.914)-.957);\r
    float radius=length(center);\r
    float gleam=pow(abs(dot(normalize(center),normalize(v.zy+vec2(.14,.57)))),9.);\r
    base+=vec3(.063,.114,.153)*gleam*(.82+.43*grit);\r
    base*=.77+.23*cos(radius*84.);\r
    float gap=min(min(abs(radius-.279),abs(radius-.402)),min(abs(radius-.577),abs(radius-.641)));\r
    float width=.001+fwidth(radius);\r
    base+=vec3(.102,.133,.175)*clamp(.5+(.0035-gap)/width,0.,1.);\r
    base+=vec3(.38,.134,.043)*clamp(.5+(.005-abs(radius-.729))/width,0.,1.);\r
    polish=.037;\r
  }\r
  vec3 r=reflect(-v,n);\r
  r.y+=(scratch-.5)*(.021+.087*rough);\r
  vec3 key=normalize(vec3(-.41,.792,-.465));\r
  float direct=max(0.,dot(n,key));\r
  float fill=max(0.,dot(n,vec3(.83,.49,-.26)));\r
  float top=.5+.5*n.y;\r
  vec3 light=vec3(.112,.156,.233)+top*vec3(.071,.132,.189);\r
  light+=vec3(.972,.719,.493)*direct*(.52+.516*stage);\r
  light+=vec3(.241,.389,.579)*fill;\r
  light+=bounce*(.148+.83*max(0.,n.z)+.51*edge);\r
  vec3 reflected=studio(r,bounce,rough);\r
  float sheen=polish+edge*(metal?.42:.23);\r
  vec3 c=base*light+spec*reflected*sheen*(.79+.26*grit);\r
  c+=bounce*(.014+.046*max(0.,n.x*sign(-dx))+.069*edge);\r
  if(part==PAPER){\r
    float radius=length(p.xy-vec2(65.,1.09));\r
    c*=.61+.44*grit;\r
    c+=vec3(.087,.035,.009)*exp2(-abs(radius-.525)*36.);\r
  }\r
  if(part==LACQUER){\r
    float band=exp2(-abs(r.x+.36+.26*r.y)*31.);\r
    c+=vec3(1.,.84,.71)*(.087+.38*edge)*band;\r
    c+=base*bounce*(.126+.31*edge);\r
  }\r
  if(part==DRUM){\r
    float band=exp2(-abs(r.x+.27)*24.);\r
    float soft=exp2(-abs(r.x-.43)*6.);\r
    c+=vec3(.72,.34,.29)*(.47*band+.108*soft);\r
    c*=.71+.31*smoothstep(-.007,.33,abs(r.x));\r
  }\r
  if(part==DRIVER){\r
    c*=.59+.41*smoothstep(57.262,57.607,p.z);\r
    c+=vec3(.165,.209,.246)*pow(max(0.,dot(r,key)),8.);\r
  }\r
  float feet=.38+.62*smoothstep(.446,.79,p.y);\r
  c*=mix(1.,feet,stage);\r
  if(desk>.01){\r
    float slat=exp2(-abs(p.y-.957)*37.);\r
    c+=vec3(1.,.214,.038)*slat*.139*desk;\r
    float level=exp2(-abs(p.y-1.098)*13.);\r
    c+=spill(dx*3.04)*desk*level*.071;\r
  }\r
  if(p.y>5.35){\r
    float seam=abs(fract((p.x-44.71)/.647+.5)-.5);\r
    float rail=abs(fract((p.z-48.65)/3.622+.5)-.5);\r
    float rib=exp2(-seam*14.);\r
    float warm=exp2(-rail*11.);\r
    c*=.64+.19*grit+.31*warm;\r
    c+=vec3(.29,.061,.017)*rib*.29+vec3(.34,.033,.049)*warm*.12;\r
  }\r
  return c;\r
}\r
\r
void main(){\r
  vec3 n=normalize(axis);\r
  vec3 v=normalize(cameraPosition-p);\r
  vec3 c;\r
  if(part==DECK){\r
    float grit=noiseAt(p.xz*201.);\r
    float oak=noiseAt(p.xz*vec2(146.,2.77)+noiseAt(p.xz*7.));\r
    c=decking(v,grit,oak);\r
  }else c=material(n,v);\r
  float d=length(cameraPosition-p)*.0034;\r
  gl_FragColor=vec4(mix(vec3(.004,.036,.065),c,exp(-d*d)),1.);\r
  #include <colorspace_fragment>\r
}\r
`}));function d(e){return Object.fromEntries(Object.keys(e).map((e,t)=>[e,(t+1).toFixed(1)]))}function f(){return new m(h)}function p(e){return new i({vertexColors:!0,defines:d(h),uniforms:{grain:{value:s()},channels:e},vertexShader:`
      #include <common>
      #include <morphtarget_pars_vertex>
      attribute float finish;
      varying vec3 p, axis, coat;
      flat varying float part;
      void main(){
        #include <beginnormal_vertex>
        #include <morphinstance_vertex>
        #include <morphnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <morphtarget_vertex>
        vec4 at=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          at=instanceMatrix*at;
        #endif
        axis=transformedNormal*mat3(viewMatrix);
        p=(modelMatrix*at).xyz;
        coat=color;
        #ifdef USE_INSTANCING_COLOR
          coat*=instanceColor;
        #endif
        #ifdef USE_INSTANCING_MORPH
          part=DRIVER;
        #else
          part=finish;
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*at;
      }`,fragmentShader:l})}var m,h,g=e((()=>{a(),t(),c(),u(),m=class extends n{tags=[];finish=new Map;constructor(e){super();for(let[t,n]of Object.values(e).entries())for(let e of n)this.finish.set(e,t+1)}shape(...e){super.shape(...e);let t=this.finish.get(e[1])??0;for(let n=0;n<e[0].attributes.position.count;n++)this.tags.push(t)}geometry(){let e=super.geometry();return e.setAttribute(`finish`,new r(this.tags,1)),o(e),e}},h={CHROME:[0xb4c1c4,0xa3b4c4,0xaaa99e],STEEL:[5333624,5465210,2303537],BRASS:[0xb77742,0xb5763c,0xf9ad45],DRUM:[6759222,0xb52442],LACQUER:[643012,0xf73762,0xffffff],TIMBER:[8862753,6236464,0xa96536],DECK:[3613232,4400178],WEAVE:[1448230,1185058],VINYL:[592405],PAPER:[1446427],DRIVER:[]}}));function _(e,t){let n=Math.min(S,Math.max(0,e-1)),r=t?n:S-n,i=C.find(e=>r<=e.until)??C[C.length-1],a=r-i.at,o=Math.max(0,i.speed+a*i.acceleration),s=i.start+a*(i.speed+o)/2,c=Math.max(0,Math.min(Math.PI/2,(s-v)/26));return{x:20.5+Math.min(v,s)+26*Math.sin(c),z:-16+26*Math.cos(c)-Math.max(0,s-y),yaw:(t?-1:1)*Math.PI/2+c,speed:o,remaining:t?b-s:s,inMuseum:s>424.5&&s<y+2}}var v,y,b,x,S,C,w,T=e((()=>{v=449.5,y=v+13*Math.PI,b=y+65,x=[[0,0],[81,18],[377.5,18],[v,6],[y,6],[y+21,10],[y+40,10],[b,0]],S=0,C=x.slice(1).map(([e,t],n)=>{let[r,i]=x[n],a=2*(e-r)/(i+t),o={at:S,until:S+a,start:r,speed:i,acceleration:(t-i)/a};return S+=a,o}),w=S+2}));export{m as a,p as c,w as i,d as l,b as n,f as o,_ as r,g as s,T as t};