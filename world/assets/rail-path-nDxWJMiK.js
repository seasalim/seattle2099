import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n}from"./analytics-Dru8Rgx_.js";import{Qt as r,r as i,zt as a}from"./three-wF71lUfW.js";import{F as o,N as s,P as c}from"./sound-session-QTkcp9eF.js";var l,u=e((()=>{l=`uniform sampler2D grain;
uniform vec3 channels;
varying vec3 p, axis, coat;
flat varying float part;

float noiseAt(vec2 uv){
  return texture2D(grain,uv/256.).r;
}

float sq(float x){return x*x;}

// Each instrument is lit from above and behind by its own display.
// Keep some reflected colour on the hardware during the short rests.
vec3 spill(float x){
  vec3 light=vec3(1.,.346,.052)*(.31+.69*channels.x)*exp2(-.64*sq(x));
  light+=vec3(.021,.81,.864)*(.31+.69*channels.y)*exp2(-.39*sq(x-3.04));
  light+=vec3(1.,.028,.198)*(.31+.69*channels.z)*exp2(-.39*sq(x+3.04));
  return light;
}

// Broad reflections of the clerestory, a line of recessed overhead strips
// and the warm work lights above the mix position. The lobe widens on steel.
vec3 studio(vec3 r,vec3 glow,float rough){
  float y=r.y+.042*r.x;
  float sky=smoothstep(.08,.62,y);
  float pane=exp2(-abs(y-.34)*mix(16.,7.,rough));
  float lamp=exp2(-abs(y-.69)*mix(72.,23.,rough));
  float strips=exp2(-abs(y-.798)*mix(164.,26.,rough));
  float floorLight=exp2(-abs(y+.318)*mix(47.,11.,rough));
  float vertical=exp2(-abs(r.x+.67+.09*r.z)*mix(49.,16.,rough));
  float jamb=exp2(-abs(r.x-.39+.06*r.y)*mix(44.,19.,rough));
  vec3 c=mix(vec3(.009,.012,.027),vec3(.13,.212,.337),sky);
  c+=vec3(.433,.693,.915)*pane*(.68+.32*r.z);
  c+=vec3(1.,.732,.481)*(lamp*1.64+strips*.78+vertical*1.43);
  c+=vec3(.55,.83,1.)*jamb*.9;
  c+=(vec3(.43,.123,.074)+glow)*floorLight;
  c+=glow*(.46+1.01*pane+.72*vertical)*smoothstep(-.83,.65,r.z);
  return c;
}

// A film of lacquer ties the boards together. The feet retain a separate
// contact shadow and the isolation pads stop the reflection below the kit.
vec3 decking(vec3 v,float grit,float oak){
  float dx=abs(p.x-65.);
  float board=floor((p.x-44.815)/.55);
  float plank=noiseAt(vec2(board*53.,p.z*.94));
  float rear=1.-smoothstep(57.85,59.68,p.z);
  float joint=abs(fract((p.x-44.815)/.55+.5)-.5);
  float bevel=smoothstep(.002,.031,joint);
  vec2 q=vec2(dx-6.954,p.z-58.09);
  float box=length(max(vec2(0.),abs(q)-vec2(1.13,.434)));
  float shadow=.14+.86*smoothstep(.0,.391,box);
  float kit=min(length(p.xz-vec2(65.,58.029))-1.86,length(vec2(dx-3.04,p.z-58.029))-.89);
  shadow*=.33+.67*smoothstep(.0,.24,kit);
  vec3 stain=mix(vec3(.028,.021,.025),vec3(.166,.057,.031),.37*plank+.58*oak);
  vec3 reflected=spill(p.x-65.-v.x*1.79);
  float gloss=1.-clamp(v.y,0.,1.);
  float streaks=.42+.48*oak+.18*grit;
  vec3 c=stain*(.69+.38*grit)+reflected*(.058+.31*gloss)*streaks;
  c+=vec3(.293,.047,.012)*exp2(-abs(p.z-56.75)*12.);
  c*=shadow*(.54+.46*bevel)*(.43+.57*rear);
  return c;
}

vec3 material(vec3 n,vec3 v){
  float dx=p.x-65.;
  float stage=smoothstep(54.6,57.12,p.z)*(1.-smoothstep(4.54,6.81,p.y));
  float desk=1.-smoothstep(.51,1.18,abs(p.z-51.85));
  vec3 wash=spill(dx)*stage;
  vec3 local=mix(vec3(.024,.427,.535),vec3(.948,.046,.173),step(dx,0.));
  vec3 bounce=wash+.23*local*stage+spill(dx*3.04)*desk;
  vec2 uv=p.xy+p.z*vec2(-.61,.52);
  float grit=noiseAt(uv*201.);
  float scratch=noiseAt(uv*vec2(3.1,147.));
  float oak=noiseAt(p.xz*vec2(146.,2.77)+noiseAt(p.xz*7.)+p.y*5.);
  bool metal=part==CHROME||part==BRASS||part==STEEL;
  float rough=metal?.12:.81;
  float polish=.035;
  vec3 base=coat;
  vec3 spec=vec3(1.);
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  if(metal){
    rough=part==STEEL?.66:.169;
    base*=.11+.11*scratch;
    spec=mix(vec3(.47),coat,.81);
    polish=part==STEEL?.351:.88;
    if(part==BRASS)spec=vec3(1.,.528,.173);
  }else if(part==LACQUER||part==DRUM){
    base*=.477+.13*grit;
    polish=.167;
    rough=.127;
  }else if(part==TIMBER){
    base*=.56+.69*oak+.28*scratch;
    polish=.091;
  }else if(part==WEAVE){
    vec2 mesh=uv*115.;
    float near=1.-smoothstep(.124,.61,max(fwidth(mesh.x),fwidth(mesh.y)));
    vec2 cell=abs(fract(mesh)-.5);
    base*=.747+.53*grit+.46*near*smoothstep(.25,.41,length(cell));
    polish=.02;
  }else if(part==DRIVER){
    base*=.74+.49*grit;
    polish=.052;
    rough=.49;
  }else if(part==VINYL){
    vec2 center=vec2(mod(p.z-45.71+.9685,1.937)-.9685,mod(p.y-2.214+.957,1.914)-.957);
    float radius=length(center);
    float gleam=pow(abs(dot(normalize(center),normalize(v.zy+vec2(.14,.57)))),9.);
    base+=vec3(.063,.114,.153)*gleam*(.82+.43*grit);
    base*=.77+.23*cos(radius*84.);
    float gap=min(min(abs(radius-.279),abs(radius-.402)),min(abs(radius-.577),abs(radius-.641)));
    float width=.001+fwidth(radius);
    base+=vec3(.102,.133,.175)*clamp(.5+(.0035-gap)/width,0.,1.);
    base+=vec3(.38,.134,.043)*clamp(.5+(.005-abs(radius-.729))/width,0.,1.);
    polish=.037;
  }
  vec3 r=reflect(-v,n);
  r.y+=(scratch-.5)*(.021+.087*rough);
  vec3 key=normalize(vec3(-.41,.792,-.465));
  float direct=max(0.,dot(n,key));
  float fill=max(0.,dot(n,vec3(.83,.49,-.26)));
  float top=.5+.5*n.y;
  vec3 light=vec3(.112,.156,.233)+top*vec3(.071,.132,.189);
  light+=vec3(.972,.719,.493)*direct*(.52+.516*stage);
  light+=vec3(.241,.389,.579)*fill;
  light+=bounce*(.148+.83*max(0.,n.z)+.51*edge);
  vec3 reflected=studio(r,bounce,rough);
  float sheen=polish+edge*(metal?.42:.23);
  vec3 c=base*light+spec*reflected*sheen*(.79+.26*grit);
  c+=bounce*(.014+.046*max(0.,n.x*sign(-dx))+.069*edge);
  if(part==PAPER){
    float radius=length(p.xy-vec2(65.,1.09));
    c*=.61+.44*grit;
    c+=vec3(.087,.035,.009)*exp2(-abs(radius-.525)*36.);
  }
  if(part==LACQUER){
    float band=exp2(-abs(r.x+.36+.26*r.y)*31.);
    c+=vec3(1.,.84,.71)*(.087+.38*edge)*band;
    c+=base*bounce*(.126+.31*edge);
  }
  if(part==DRUM){
    float band=exp2(-abs(r.x+.27)*24.);
    float soft=exp2(-abs(r.x-.43)*6.);
    c+=vec3(.72,.34,.29)*(.47*band+.108*soft);
    c*=.71+.31*smoothstep(-.007,.33,abs(r.x));
  }
  if(part==DRIVER){
    c*=.59+.41*smoothstep(57.262,57.607,p.z);
    c+=vec3(.165,.209,.246)*pow(max(0.,dot(r,key)),8.);
  }
  float feet=.38+.62*smoothstep(.446,.79,p.y);
  c*=mix(1.,feet,stage);
  if(desk>.01){
    float slat=exp2(-abs(p.y-.957)*37.);
    c+=vec3(1.,.214,.038)*slat*.139*desk;
    float level=exp2(-abs(p.y-1.098)*13.);
    c+=spill(dx*3.04)*desk*level*.071;
  }
  if(p.y>5.35){
    float seam=abs(fract((p.x-44.71)/.647+.5)-.5);
    float rail=abs(fract((p.z-48.65)/3.622+.5)-.5);
    float rib=exp2(-seam*14.);
    float warm=exp2(-rail*11.);
    c*=.64+.19*grit+.31*warm;
    c+=vec3(.29,.061,.017)*rib*.29+vec3(.34,.033,.049)*warm*.12;
  }
  return c;
}

void main(){
  vec3 n=normalize(axis);
  vec3 v=normalize(cameraPosition-p);
  vec3 c;
  if(part==DECK){
    float grit=noiseAt(p.xz*201.);
    float oak=noiseAt(p.xz*vec2(146.,2.77)+noiseAt(p.xz*7.));
    c=decking(v,grit,oak);
  }else c=material(n,v);
  float d=length(cameraPosition-p)*.0034;
  gl_FragColor=vec4(mix(vec3(.004,.036,.065),c,exp(-d*d)),1.);
  #include <colorspace_fragment>
}\r
`}));function d(e){return Object.fromEntries(Object.keys(e).map((e,t)=>[e,(t+1).toFixed(1)]))}function f(){return new m(h)}function p(e){return new a({vertexColors:!0,defines:d(h),uniforms:{grain:{value:s()},channels:e},vertexShader:`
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
      }`,fragmentShader:l})}var m,h,g=e((()=>{i(),t(),c(),u(),m=class extends n{tags=[];finish=new Map;constructor(e){super();for(let[t,n]of Object.values(e).entries())for(let e of n)this.finish.set(e,t+1)}shape(...e){super.shape(...e);let t=this.finish.get(e[1])??0;for(let n=0;n<e[0].attributes.position.count;n++)this.tags.push(t)}geometry(){let e=super.geometry();return e.setAttribute(`finish`,new r(this.tags,1)),o(e),e}},h={CHROME:[0xb4c1c4,0xa3b4c4,0xaaa99e],STEEL:[5333624,5465210,2303537],BRASS:[0xb77742,0xb5763c,0xf9ad45],DRUM:[6759222,0xb52442],LACQUER:[643012,0xf73762,0xffffff],TIMBER:[8862753,6236464,0xa96536],DECK:[3613232,4400178],WEAVE:[1448230,1185058],VINYL:[592405],PAPER:[1446427],DRIVER:[]}}));function _(e,t){let n=Math.min(S,Math.max(0,e-1)),r=t?n:S-n,i=C.find(e=>r<=e.until)??C[C.length-1],a=r-i.at,o=Math.max(0,i.speed+a*i.acceleration),s=i.start+a*(i.speed+o)/2,c=Math.max(0,Math.min(Math.PI/2,(s-v)/26));return{x:20.5+Math.min(v,s)+26*Math.sin(c),z:-16+26*Math.cos(c)-Math.max(0,s-y),yaw:(t?-1:1)*Math.PI/2+c,speed:o,remaining:t?b-s:s,inMuseum:s>424.5&&s<y+2}}var v,y,b,x,S,C,w,T=e((()=>{v=449.5,y=v+13*Math.PI,b=y+65,x=[[0,0],[81,18],[377.5,18],[v,6],[y,6],[y+21,10],[y+40,10],[b,0]],S=0,C=x.slice(1).map(([e,t],n)=>{let[r,i]=x[n],a=2*(e-r)/(i+t),o={at:S,until:S+a,start:r,speed:i,acceleration:(t-i)/a};return S+=a,o}),w=S+2}));export{m as a,p as c,w as i,d as l,b as n,f as o,_ as r,g as s,T as t};