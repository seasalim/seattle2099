import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n}from"./analytics-TFV36oj8.js";import{B as r,Bt as i,Et as a,F as o,Gt as s,Kt as c,Lt as l,M as u,Qt as d,Rt as f,Tt as p,V as m,Zt as h,_ as g,an as _,b as v,c as y,ct as b,en as x,f as S,in as C,lt as w,m as ee,ot as T,r as E,rn as D,s as O,sn as k,u as A,ut as j,wt as te,z as ne}from"./three-DD_OUfAr.js";import{I as M,L as N,R as P,z as F}from"./sound-session-BN9s7Bde.js";import{n as I,t as re}from"./roof-beacon-ClKvv_rE.js";import{B as L,Dt as ie,Et as ae,H as oe,J as se,Ot as ce,R as le,V as ue,W as de,X as fe,kt as pe,q as me,tt as he,vt as ge,yt as _e}from"./stock-CLaZyi0C.js";import{n as ve,o as ye}from"./venues-Don-i4dn.js";import{a as be,c as xe,d as R,f as Se,i as Ce,l as we,n as Te,o as z,r as B,t as Ee,u as V}from"./tideline-CcDqe8Cc.js";import{a as De,i as Oe,n as ke,o as Ae,r as je}from"./ad-light-DEcF6dXD.js";import{n as Me,t as Ne}from"./ParametricGeometry-Dy4IMB1L.js";import{a as Pe,c as Fe,i as Ie,l as Le,n as Re,r as ze}from"./tower-lots-BKhFt6jb.js";import{a as Be,i as Ve,n as He,r as Ue}from"./plans-D3e1OSVM.js";import{d as We,f as Ge,i as Ke,p as qe,r as Je,u as Ye}from"./opening-DL85t1Xb.js";function Xe(e,t,n){let o=[],c=[];function l(e,t,n,r,i){for(let a=0;a<14;a++)o.push(e,t,n),c.push((a+.5)/14,r,+!!i,a*2.4+n)}for(let{x:e,y:t,z:r}of n)l(e,t,r,12,!0);for(let e of Ze)l(-10.97,10.06,e,6.8+Math.sin(e),!0);for(let{x:e,z:t,cool:n}of Qe)l(e,.055,t,2.7+.33*Math.cos(t),n);let u=new a,d=new r;d.setIndex(u.index),d.setAttribute(`position`,u.getAttribute(`position`)),d.setAttribute(`origin`,new ne(new Float32Array(o),3)),d.setAttribute(`profile`,new ne(new Float32Array(c),4)),d.instanceCount=o.length/3,d.boundingSphere=new O().setFromArray(o).expandByScalar(18).getBoundingSphere(new s);let f=new i({transparent:!0,depthWrite:!1,uniforms:{seconds:t,grain:{value:N()}},vertexShader:`
      uniform float seconds;
      attribute vec3 origin;
      attribute vec4 profile;
      varying vec2 disc;
      varying vec2 sampleAt;
      varying vec4 tint;

      void main(){
        bool roof = origin.y > 5.;
        float speed = (roof ? .19 : .29) + .024*sin(origin.z);
        float age = fract(profile.x + seconds*speed + origin.z*.13);
        float height = age*profile.y;
        float phase = profile.w;
        float eddy = origin.z + seconds*1.63 - age*7.;
        vec3 p = origin;
        p.y += height;
        p.x += height*(.16 + age*.29 + .12*sin(eddy) + .055*cos(phase));
        p.z += height*(age*.22 + .14*cos(eddy*.84)) + (roof ? .08 : .28)*sin(phase);
        vec4 eye = viewMatrix*vec4(p,1.);
        float width = (roof ? .48 : .30) + height*(.85 + .19*sin(phase));
        eye.xy += position.xy*width;
        gl_Position = projectionMatrix*eye;
        disc = position.xy*2.;
        sampleAt = vec2(phase,phase*.31-age*2.) + disc*(1.4+age*2.1);
        float life = smoothstep(0.,.09,age)*(1.-smoothstep(.24,1.,age));
        float fade = smoothstep(.24,.93,-eye.z);
        vec3 spill = mix(vec3(1.,.68,.40),vec3(.39,.91,1.),profile.z);
        vec3 color = mix(spill,vec3(.77,.88,.98),roof ? .72 : age);
        tint = vec4(color,life*fade*(roof ? .39 : .44));
      }
    `,fragmentShader:`
      uniform sampler2D grain;
      varying vec2 disc;
      varying vec2 sampleAt;
      varying vec4 tint;

      void main(){
        float a = texture2D(grain,sampleAt/256.).r;
        float b = texture2D(grain,(sampleAt.yx*3.3+a*1.5)/256.).r;
        float vapor = smoothstep(.18,.82,.68*a+.32*b);
        float edge = 1.-smoothstep(.0,1.,dot(disc,disc));
        gl_FragColor = vec4(tint.rgb,tint.a*edge*vapor);
      }
    `}),p=new w(d,f);p.name=`Pier steam`,e.add(p)}var Ze,Qe,$e=e((()=>{E(),M(),Ze=[-9,2,10,14,26,35],Qe=[{x:-5.97,z:-9.8,cool:!1},{x:-5.97,z:3.48,cool:!0},{x:-5.97,z:16.2,cool:!1},{x:-5.97,z:24.85,cool:!0},{x:-5.97,z:33.7,cool:!1}]})),et,tt=e((()=>{et=`varying vec2 st;\r
uniform float seconds;\r
uniform sampler2D artwork;\r
\r
void main(){\r
  vec3 rgb=texture2D(artwork,st).rgb;\r
  float t=mod(seconds,16.);\r
  float daylight=1.-smoothstep(14.35,15.,t);\r
  float column=st.x-.28*st.y;\r
  float warmth=1.-smoothstep(.02,.25,abs(column-.12-.021*t));\r
  float rim=1.-smoothstep(.68,.96,length((st-vec2(.49,.53))*vec2(1.86,2.02)));\r
  float seam=abs(fract(st.x*15.)-.5);\r
  float mullion=smoothstep(.466,.499,seam)*max(0.,1.-fwidth(st.x)*24.);\r
  float rows=st.y*119.;\r
  float scan=.07*(1.-smoothstep(.22,.58,fwidth(rows)))*sin(rows*6.283+seconds*2.);\r
  vec3 light=rgb*(rgb+.11)*vec3(1.63,1.52,1.46);\r
  light+=rgb*vec3(.63,.235,.06)*warmth*daylight;\r
  float visibility=smoothstep(.008,.29,rgb.r)*rim;\r
  gl_FragColor=vec4(light*(1.+scan-.36*mullion),visibility*(.49+.45*daylight));\r
}\r
`})),nt,rt=e((()=>{nt=`uniform float seconds;\r
varying vec2 st;\r
\r
float filament(float d,float radius){\r
  return 1.-smoothstep(radius,radius+max(.002,fwidth(d)),abs(d));\r
}\r
\r
void main(){\r
  vec2 p=mat2(.963,.27,-.27,.963)*st;\r
  p.x*=1.22;\r
  float edge=length(p*vec2(1.05,1.));\r
  // Bend a set of broken loops around a tilted arch. Vary both spacing\r
  // and the breaks so they remain distinct when seen from the wheel.\r
  vec2 q=p-vec2(.04,.06);\r
  q.x+=.066*cos(4.4*p.y)+.14*p.y;\r
  q.y+=.06*sin(p.x*4.6)+.031*cos(7.*p.y);\r
  float spine=clamp(q.y,-.22,.13);\r
  vec2 curl=q-vec2(.088*spine,spine);\r
  float r=length(curl)+.014*sin(q.x*17.+q.y*5.);\r
  float a=atan(q.y,q.x);\r
  float groove=r*72.;\r
  float ring=floor(groove/6.283+.5);\r
  float cut=cos(ring*2.39+a*2.6);\r
  float detail=smoothstep(-.999,-.91,cut)*smoothstep(.018,.065,r);\r
  detail*=smoothstep(-.68,-.41,p.y+.18*cos(ring*3.62));\r
  float ridge=.5+.5*cos(groove);\r
  float lines=mix(.48,smoothstep(.26,.81,ridge),1.-smoothstep(.029,.08,fwidth(r)));\r
  float front=.77*sin(seconds*.8+.4);\r
  float scan=exp(-13.*abs(st.y-front));\r
  float band=filament(st.y-front,.009)*(1.-smoothstep(.81,.99,abs(st.x)));\r
  float opacity=lines*(.025+.975*detail)*(1.-smoothstep(.68,.89,edge));\r
  vec3 color=mix(vec3(.021,.53,1.),vec3(.2,1.,.92),smoothstep(-.72,.46,st.y+scan));\r
  gl_FragColor=vec4(color+band+.34*scan,clamp(.94*opacity+.68*band,0.,1.));\r
}\r
`}));function it(e,t,r){e.name=`Sunbreak · weather service`;let s=new o,c=new n;s.position.set(0,1,.46),e.add(s);for(let e of[11.35,11.6])c.shape(new h(e,.064,4,68,Math.PI),0xff651a,0,0,0);for(let e of[-1,1]){c.box(0xff5726,11.62*e,-4,.04,.13,8,.12);for(let t=0;t<3;t++)c.box(0xe6391f,11.62*e,-8.5-t*.65,.05,.19,.35,.11)}je(s,c,t,.16);let l=new m(new y(.78,3.35,.38),new j({fog:!1}),15);l.name=`Sunbreak · complimentary seconds`;let u=new b;for(let e=0;e<15;e++){let t=(e-7)*Math.PI/15;l.setMatrixAt(e,u.makeRotationZ(t).setPosition(-Math.sin(t)*14,Math.cos(t)*14,.3))}s.add(l);let d=new a(29.6,44.4,38,52),f=d.getAttribute(`position`);for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getY(e),r=Math.max(0,1-((t+.85)/11.7)**2-((n-2.5)/11.8)**2),i=Math.exp(-(((t+7.8)/1.65)**2+((n-2.9)/2.2)**2)),a=Math.exp(-(((t+.5)/5.3)**2+((n+7)/5.8)**2));f.setZ(e,.94+r*2.65+i*1.38+a*.98)}let p=new w(d,new i({transparent:!0,depthWrite:!1,uniforms:{artwork:{value:r},seconds:t},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:et}));p.name=`Sunbreak · first light`,p.renderOrder=2,e.add(p),ke(e,35,0xe53018,.18),Ae(e,`SUNBREAK`,30.4,-13.8,1.25);let _=new g(0xff9431),v=new g(8070156),x=-1;return e=>{let t=15-Math.floor(e%16);if(t!==x){x=t;for(let e=0;e<15;e++)l.setColorAt(e,e<t?_:v);l.instanceColor.needsUpdate=!0}}}function at(e,t){e.name=`Civis · identity`;let r=new n,o=2743544;for(let e of[-1,1])for(let t of[-1,1])r.box(o,e*6.34,t*6.47,.41,2.22,.14,.19),r.box(o,e*7.4,t*5.41,.41,.14,2.23,.19),r.box(6525695,e*7.4,t*3.89,.41,.14,.36,.15);je(e,r,t,.15),ke(e,21,1554423,.18);let s=new w(new a(14.7,14.7,30,30),new i({transparent:!0,depthWrite:!1,uniforms:{seconds:t},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv*2.-1.;
        vec3 p=position;
        p.z+=2.15*max(0.,1.-dot(st,st));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:nt}));s.position.z=.6,s.renderOrder=1,s.name=`Civis · scan`,e.add(s),Ae(e,`CIVIS`,19.98,-8.75,.54)}function ot(e,t){e.name=`Helix · family planning`;let r=new n,i=new o;i.position.set(0,.57,6.43),i.rotation.z=-.46,e.add(i);let a=e=>e*Math.PI*3.15;for(let e of[-1,1]){let t=Array.from({length:52},(t,n)=>{let r=n/51;return new C(e*3.97*Math.cos(a(r)),(r-.5)*21.1,e*3.97*Math.sin(a(r)))}),n=new ee(t);r.shape(new d(n,90,.44,8,!1),e>0?4810751:0xd35bff,0,0,0);for(let t of[1,1.13])r.shape(new d(n,90,.105,5,!1),e>0?8775679:0xff9cbc,0,0,0,t,1,t)}for(let e=0;e<28;e++){let t=e/27,n=(t-.5)*21.1,i=new v(.124,.124,7.68,8).rotateZ(Math.PI/2).rotateY(-a(t));r.shape(i,e%3?5938175:0xa6deff,0,n,0);for(let e of[-1,1]){let i=a(t);r.dot(e===1?0xa4daff:0xf0adff,e*4*Math.cos(i),n,e*4*Math.sin(i),.49,.49,.49)}}let s=je(i,r,t,.16);return s.name=`Helix · selection`,Ae(e,`HELIX`,28.4,-14.41,.68),e=>{s.rotation.y=.39*e}}var st=e((()=>{E(),t(),De(),Oe(),tt(),rt()})),ct,lt=e((()=>{ct=`uniform float seconds;\r
varying vec4 ink;\r
varying vec2 p;\r
\r
float line(float d,float size) {\r
  float aa=max(.005,fwidth(d));\r
  return 1.-smoothstep(size,size+aa,abs(d));\r
}\r
\r
void main(){\r
  float t=seconds*.61;\r
  float r=length(p);\r
  float angle=atan(p.y,p.x);\r
  float rim=line(r-.73,.017);\r
  float rays=pow(.5+.5*cos(angle*12.-t),10.);\r
  float halo=exp(-2.*r*r);\r
  float glyph;\r
  if(ink.w<.5){\r
    // A tide dial with a sweeping hand and three wave crests.\r
    float water=p.y-.115*sin(p.x*6.+t*2.);\r
    float swell=line(water,.036)+line(water+.23,.021)+line(water-.23,.021);\r
    glyph=rim+.76*swell*(1.-smoothstep(.43,.63,r));\r
    glyph+=line(r-.85,.08)*rays;\r
  }else if(ink.w<1.5){\r
    // Nested chevrons climbing a vertical transit sign.\r
    float v=p.y+.54*abs(p.x);\r
    float pass=.5+.5*sin(v*4.-t*2.);\r
    glyph=(line(v-.9,.08)+line(v-.23,.08)+line(v+.44,.08))*(.55+.53*pass);\r
    glyph+=line(abs(p.x)-.82,.023)*(1.-smoothstep(1.,1.38,abs(p.y)));\r
  }else{\r
    // Radiating petals around the disk of a neon sun.\r
    float ray=.52+.17*sin(7.*angle+t);\r
    glyph=1.-smoothstep(.25,.32,r)+line(r-ray,.033)+rim*.61;\r
  }\r
  float border=abs(p.y);\r
  glyph+=line(border-1.23,.028)*(1.-smoothstep(.51,.84,abs(p.x)));\r
  glyph+=line(border-1.45,.06)*rays;\r
  float falloff=(1.-smoothstep(.86,1.,abs(p.x)))*(1.-smoothstep(1.5,1.8,border));\r
  vec3 color=ink.rgb*(.62*halo+.9*glyph)+vec3(.25,.25,.3)*glyph*glyph;\r
  gl_FragColor=vec4(color,falloff*(.87+.09*sin(p.y*14.-t*3.)));\r
}\r
`}));function ut(e,t){let n=[];for(let e=0;e<3;e++){let t=9-e*2;for(let r=0;r<t;r++){let i=2*Math.PI*(r/t+.043*e);n.push(new Ne((t,n,r)=>{let a=(10.6-2.6*e)*t,o=(n*2-1)*Math.sin(t*2.96)**.64*(3.15-e*.44),s=1.6+e*1.36+2.7*t+o**2*.18+Math.sin(3*t);r.set(Math.cos(i)*a-Math.sin(i)*o,Math.sin(i)*a+Math.cos(i)*o,s)},16,8))}}let r=new w(Le(n),new i({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
      varying vec2 st;
      uniform float seconds;
      void main(){
        st=uv;
        vec3 p=position;
        float pulse=sin(seconds*.76-length(p.xy)*.33);
        p.xy*=.95+.07*pulse;
        p.z+=1.37*uv.x*pulse;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 st;
      uniform float seconds;
      void main(){
        float vein=pow(.5+.5*cos(st.y*37.7),6.);
        float margin=min(1.-st.x,min(st.y,1.-st.y));
        float edge=1.-smoothstep(.01,.062+fwidth(margin),margin);
        float flash=pow(.5+.5*cos(st.x*5.-seconds*1.25),6.);
        vec3 dye=mix(vec3(1.,.59,.14),vec3(1.,.025,.38),smoothstep(.12,.76,st.x));
        dye+=vec3(.04,.28,.4)*edge;
        gl_FragColor=vec4(dye,.26+.65*edge+.15*vein+.13*flash);
      }`}));r.name=`Puget Blooms petals`,e.add(r)}function dt(e,t){let n=[],r=[[4,72,0,4847359],[6,46,1,0xff962e],[8,85,2,0xff4687],[10,52,0,5362175],[-4,65,2,0xfe4974],[-6,87,0,8360703],[-8,44,1,4521900],[-10,75,2,0xffae3f]];function o(e,t,i,o,s){let c=r.find(([t])=>t===e);if(!c)return s;let[,l,d,f]=c,p=Math.sign(e),m=t-p*o/2,h=new a(2,2,12,1),_=h.getAttribute(`position`),v=new g(f),y=[];for(let e=0;e<_.count;e++){let t=p*_.getX(e),n=_.getY(e),r=Math.min(1,Math.max(0,.5+1.5*t)),a=Math.max(0,-t-1/3)*18+3-4.5*Math.sin(r*Math.PI/2),o=Math.max(0,t-1/3)*18+3-4.5*Math.cos(r*Math.PI/2);_.setXYZ(e,m+p*a,l-22+20*n,i+o),y.push(v.r,v.g,v.b,d)}return h.setAttribute(`dye`,new u(y,4)),n.push(h),l}function s(){let r=new w(Le(n),new i({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
        attribute vec4 dye;
        varying vec4 ink;
        varying vec2 p;
        void main(){
          ink=dye;
          p=(uv*2.-1.)*vec2(1.,1.8);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:ct}));r.name=`Outer waterfront lights`,e.add(r)}return{mount:o,finish:s}}var ft=e((()=>{E(),Me(),Fe(),lt()})),pt,mt=e((()=>{pt=`uniform float seconds;\r
varying vec3 local;\r
varying float facing;\r
#ifdef PLANET\r
uniform sampler2D grain;\r
\r
float gas(vec2 p) {\r
  return texture2D(grain,p/256.).r;\r
}\r
#endif\r
\r
void main(){\r
  vec3 gold=vec3(1.,.72,.32);\r
  vec3 fire=vec3(1.,.12,.06);\r
#ifdef PLANET\r
  // A rotating atmosphere, with jet streams at different latitudes.\r
  vec3 n=normalize(local);\r
  vec2 flow=vec2(atan(n.x,n.z)*3.-seconds*.49,n.y*14.);\r
  flow.x+=sin(n.y*11.+.2*seconds);\r
  float curl=gas(flow*.56);\r
  float storm=gas(flow+curl)+.36*gas(3.*flow+curl);\r
  float bands=sin(n.y*39.+storm*3.);\r
  float light=smoothstep(-.74,.91,dot(n,vec3(-.86,.45,.28)));\r
  vec3 vapor=mix(fire,gold,smoothstep(.38,1.,storm+.17*bands));\r
  vec3 color=mix(vec3(.55,.04,.31),vapor,light);\r
  float rim=pow(1.-abs(clamp(facing,-1.,1.)),2.);\r
  float scan=local.y*2.5+seconds*.71;\r
  float lines=cos(6.283*scan)*(1.-smoothstep(.2,.55,fwidth(scan)));\r
  gl_FragColor=vec4(color*(.84+.12*lines)+rim*vec3(1.,.75,.52),.76+.24*rim);\r
#else\r
  // Thin, broken rings with a bright travelling head.\r
  float r=length(local.xy);\r
  float arc=atan(local.y,local.x);\r
  float sweep=pow(.5+.5*cos(arc-seconds*.63),14.);\r
  float falloff=1.-smoothstep(1.2,3.,abs(r-12.));\r
  float line=abs(r-12.);\r
  float filament=1.-smoothstep(.07,.14+fwidth(r),line);\r
  float dust=.32+.42*sin(r*15.)+.16*sin(arc*100.);\r
  float aura=exp(-2.1*line)+.55*exp(-3.*abs(line-1.47));\r
  gl_FragColor=vec4(mix(gold,vec3(1.,.95,.85),sweep),falloff*(filament+aura*(.74+.25*dust)+.76*sweep));\r
#endif\r
}\r
`}));function ht(e,t,n,r,i,o){let s=document.createElement(`canvas`);s.width=1024,s.height=320;let c=s.getContext(`2d`);c.textAlign=`center`,c.shadowBlur=32,c.shadowColor=r,c.fillStyle=r,c.font=`900 154px Arial, sans-serif`,c.fillText(t,512,168,905),c.fillStyle=`#fff5ea`,c.font=`bold 60px monospace`,c.fillText(n,512,252,912);let l=new S(s);l.colorSpace=f;let u=new w(new a(o,o*320/1024),new j({map:l,transparent:!0,depthWrite:!1,blending:2,fog:!1}));u.position.set(0,i,.34),e.add(u)}function gt(e,t){e.name=`Offworld passage`;let r=N(),a=e=>new i({transparent:!0,depthWrite:e,blending:e?1:2,side:e?0:2,forceSinglePass:!0,uniforms:{seconds:t,grain:{value:r}},defines:e?{PLANET:1}:{},vertexShader:`
      varying vec3 local;
      varying float facing;
      void main(){
        local=position;
        vec4 p=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*normal),normalize(-p.xyz));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:pt}),s=new w(new c(8.9,56,36),a(!0)),u=new w(new l(9,15,100),a(!1));u.renderOrder=1;let d=new o;d.position.z=8.3,d.scale.set(.92,.92,.54),d.rotation.z=.36,u.rotation.x=1.34,d.add(s,u),e.add(d),ht(e,`OFFWORLD`,`F R E E   P A S S A G E`,`#ff7851`,-15,31);let f=new n;for(let e of[9.8,10.4])f.shape(new h(e,.095,4,64),0xff733e,0,0,.25);for(let e=0;e<48;e++){let t=Math.PI*e/24;f.box(0xffbe8a,11.3*Math.sin(t),11.3*Math.cos(t),.25,.14,e%4?.39:1,.15,-t)}return f.mesh(e,!0),_t(e,32,0xff5023),e=>{u.rotation.x=1.34+.11*Math.sin(e*.24)}}function _t(e,t,n){let r=new w(new a(t,t),new i({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:new g(n)}},vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,.47*(1.-smoothstep(.09,1.,dot(p,p))));
      }`}));r.position.z=.18,e.add(r)}function vt(e,t,r){let i=dt(e,t),a=[Ve(e,t,`SOMNA`)];function s(s,c,l,u,d,f){function p(t,n=1){let r=new o;return r.position.set(l,t,u),r.rotation.y=Math.PI,r.scale.setScalar(n),e.add(r),r}if(s===0&&Math.abs(c)===2){let e=c>0,r=p(e?49:54);e&&(r.name=`Puget Blooms`);let i=e?0xff2471:4801509;_t(r,29,i);let o=new n;e&&o.shape(new h(10.9,.12,5,72),i,0,0,.34);for(let e of[-1,1])o.box(i,e*13,-1,.36,.19,30,.12);return o.mesh(r,!0),e?(ut(r,t),ht(r,`BLOOMS`,`P U G E T   S O U N D`,`#ff4c8a`,-15.4,24)):a.push(ot(r,t)),{w:30,h:e?67:72}}if(s===1&&c===0){let e=p(46,1.27);return a.push(it(e,t,r)),{w:36,h:77}}if(s===0&&c===1)return a.push(gt(p(34),t)),{w:33,h:57};if(s===0&&c===-1){let e=p(27,1.55);return e.position.z-=.65,at(e,t),{w:32,h:44}}if(s===1&&Math.abs(c)===2){let e=p(55),t=c>0;e.name=t?`Luna Hotel`:`Tideline Ferries`;let r=t?`#ff4579`:`#69e5ff`,i=new o;i.rotation.z=t?-Math.PI/2:Math.PI/2,e.add(i),ht(i,t?`LUNA`:`TIDELINE`,t?`H O T E L`:`F E R R I E S`,r,0,38);let a=new n;for(let e of[-1,1])for(let n=-6;n<=6;n++)a.box(t?0xff3075:5692927,e*6.5,n*2.86,.33,.19,2.58,.12);a.mesh(e,!0);let s=new o;return s.scale.y=2.8,e.add(s),_t(s,16,t?0xfc2367:2075903),{w:d,h:Math.max(f,83)}}return{w:d,h:s===0?i.mount(c,l,u,d,f):f}}return{tower:s,finish:i.finish,update(e,t){for(let n of a)n(e,t)}}}var yt=e((()=>{E(),st(),ft(),Be(),t(),M(),mt()}));function bt(e){return Math.floor(e/2)*256}function xt(){let e=document.createElement(`canvas`);e.width=1024,e.height=1792;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`,ge.forEach((e,n)=>{t.save(),t.translate(n%2*512,bt(n)),qe(t,e,512,84,He[n][2]/He[n][3]),t.translate(0,84),Ye(t,e,512,172),t.restore()});let n=new S(e);return n.colorSpace=f,n.anisotropy=4,n}function St(e,t,n,r){let i=de(e,`Hillclimb`,r),a=t.box.bind(t),o=n.box.bind(n),s=[],c=[],l=[],d=1779504,f=0xb0744a,p=4609124;function m(e,t,n,r,i,a,o,u=!1){let d=s.length/3;for(let l of[-.5,.5])for(let d of[-.5,.5])s.push(t+a*d*Math.cos(i),n+o*l,r-a*d*Math.sin(i)),c.push((e%2*512+256+506*d)/1024,1-(bt(e)+(u?42-79*l:170-166*l))/1792);l.push(d,d+1,d+3,d,d+3,d+2)}for(let e of[-1,1]){let t=e>0?[2,4,3,0,11,5,13]:[7,1,6,8,12,10,9];for(let n=0;n<7;n++){let r=t[n],s=Number.parseInt(ge[r].hue.slice(1),16),c=57.5+7*n,l=[0,2,4,4,5.4,7,8][n],[u,h,g,_]=He[r],v=-e*fe,y=l+[4.93,5.3,4.76,5.17,4.85,5.6,4.98][n],b=[6499875,9326897,7815729,3756628][r%4];if(a(d,e*14.34,y/2,c,4.81,y,6.994),a(p,e*13.435,y+.12,c,6.738,.209,7),a(d,e*10.53,l+3.68,c,1.975,1.1,6.98),m(r,e*11.876,l+1.61,c,v,6.54,3.131),m(r,e*9.5,l+3.65,c,v,g,_,!0),i.bay(e*9.95,l,c,v,[.23,.12,.61,.05,.3,.75,.56][r%7],e=>{if(Ke(e,ge[r],6.89,1.95,u,h,r),l>0){e.brick.box(b,0,-l/2,-.981,6.991,l,2.11);for(let t of[-1,1]){let n=t*2.18;e.metal.box(le,n,-1.142,.081,1.492,.758,.089);for(let t=0;t<6;t++)e.metal.box(p,n,-.875-.1*t,.162,1.332,.041,.129,0,.24);e.wood.box(he,t*3.265,-l*.5,.124,.252,l,.25),e.metal.shape(oe,L,t*3.019,-l*.5,.242,.065,l,.065)}}let t=y-l;e.brick.box(b,0,(t+4.18)/2,-.82,6.98,t-4.18,2.19),e.wood.box(u===`books`?ue:he,0,3.64,.299,6.97,1.062,.191),e.metal.box(le,0,3.65,.409,g+.166,_+.139,.058),e.metal.box(L,0,4.226,.344,6.92,.112,.37);for(let t of[-1,1])e.metal.box(L,t*(g/2+.12),3.66,.424,.041,_,.12);if(r%3==0)for(let n=-7;n<=7;n++)e.wood.box(ue,n*.431,t-.154,.292,.166,.26,.194);else{let n=r%4==1?4:7;for(let i=-Math.floor(n/2);i<Math.ceil(n/2);i++){let a=(i+(n===4?.5:0))*5.73/n,o=5.1/n,c=r%2?.368:.296;e.wood.box(se,a,t-.356,.296,o,c,.136),e.light.box((i+r)%3?2901329:s,a,t-.356,.37,o-.077,c-.082,.012),e.metal.box(le,a,t-.356,.391,.05,c,.042)}}if(r%4==1)e.brick.box(b,1.99,t+.92,-.655,.614,1.827,.643),e.metal.box(se,1.99,t+1.91,-.655,.817,.16,.77);else if(r%4==2)for(let n of[-1,1])e.metal.shape(oe,L,n*1.297,t+.672,-.929,.219,1.02,.219)}),n>0){a(p,e*9.66,l-.074,c,1.26,.188,6.98),a(f,e*9.09,l+.889,c,.079,.066,6.93),a(d,e*9.09,l+.46,c,.049,.045,6.93);for(let t=-3;t<=3;t++)a(d,e*9.09,l+.447,c+t*1.14,.047,.912,.046);for(let t of[-1,1])a(d,e*9.63,l+.889,c+t*3.42,1.1,.066,.078),a(p,e*9.99,l*.5,c+2.92*t,.071,l,.085),a(d,e*9.67,l-.605,c+t*2.789,.865,.915,.203);o(s,e*9.26,l-.19,c,.105,.062,4.72);for(let t=0;t<4;t++)a(p,e*10.06,l-.5-t*.186,c,.369,.05,4.05)}if(a(d,9.59*e,l+3.84,c+3.27,.98,.09,.12),a(d,9.14*e,l+3.53,c+3.27,.097,.64,.096),a(f,9.14*e,l+3.17,c+3.27,.275,.126,.31),o(0xffce8c,9.14*e,l+2.954,c+3.27,.179,.318,.195),a(d,9.14*e,l+2.78,c+3.27,.221,.057,.251),n===0){a(d,e*13.46,2,54.08,6.753,4,.176),m(r,e*13.46,1.81,53.968,Math.PI,5.83,2.68),i.bay(e*13.46,0,53.888,Math.PI,.25,e=>{e.window(0,1.81,.106,5.86,2.644);for(let t of[-2.17,0,2.17])e.pendant(t,2.595,.025,.177,L);e.brick.box(b,0,.216,0,6.8,.43,.28)}),a(d,13.46*e,3.71,53.75,6.27,1.24,.59),m(r,13.46*e,3.71,53.44,Math.PI,5.95,1.02,!0),o(s,13.46*e,3.03,53.55,6.13,.056,.17);for(let t=-3;t<=3;t++)a(d,13.46*e+t*.976,1.6,53.924,.086,3.14,.131);a(f,13.46*e,1.34,53.88,6.07,.076,.119)}}}i.finish();let h=new A;h.setAttribute(`position`,new u(s,3)),h.setAttribute(`uv`,new u(c,2)),h.setIndex(l);let g=new w(h,new j({map:xt()}));g.name=`Hillclimb shop windows`,e.add(g)}function Ct(e,t,o){let s=new x(0);Ie(e,s);let c=[],l=vt(e,s,t),u=new m(new y,Pe(e,s),1600),d=[],p=new re,h=new b,_=new g,v=0,ee=57,T=()=>(ee=Math.imul(ee,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<7;e++)for(let t=-10;t<=10;t++){let n=e===0&&Math.abs(t)===1?4*t:0,r=e===0&&t===-2?68:78,i=t*39+T()*6-n,a=r+e*42+T()*8,o=19+T()*16,s=21+T()*14,f=12+e*11+(e>0?110:20)*T()**2,{w:m,h:g}=l.tower(e,t,i,a-s/2,o,f),y=T(),b=T(),x=t>=3&&t<=6&&e>=1&&e<=4;function S(e,t,n,r,o,s=0,c=0){function l(){u.setMatrixAt(v,h.makeScale(t,n,r).setPosition(i+s,e,a+c)),u.setColorAt(v++,_.setRGB(o,y,b))}x?d.push(l):l()}if(e===0&&t===0)for(let e of[-1,1]){let t=14.51*e,n=g+e*1.4;S(n*.5,5.06,n,s,0,t-i),S(n+.2,5.31,.42,s+.11,1,t-i),S(n+1.35,4.03,2.41,s*.56,.5,t-i),S(n*.5,.22,n,s+.34,1,t-i-e*2.36),c.push(new C(t,n+3.5,a-s*.36))}else{if(e===0&&Math.abs(t)===2)for(let e of[-1,1])c.push(new C(i+m*.36*e,g+3.5,a-s*.34));if(e>1||e===1&&Math.abs(t)>2)Re(S,m,g,s,b);else{if(e===1&&t===0){S((g+13.5)/2,m,g-13.5,s,0);for(let e of[-1,1]){let t=m/2+e*i-2.15;S(6.75,t,13.5,s,0,e*(2.15+t/2)-i)}}else S(g*.5,m,g,s,0);S(g+.2,m+.1,.42,s+.1,1),S(g+2,m*.54,3.7,s*.62,.5),t%3==0&&!x&&p.add(i,g+3.84,a,g+11.19);for(let e of[-1,1])S(g*.73,.28,g*.54,s+.32,1,e*m*.48)}}}l.finish(),p.attach(u);let E=v;for(let e of d)e();u.count=v,u.name=`Downtown waterfront`,e.add(u);let D=new n,O=new n,k=2505802;for(let{x:e,y:t,z:n}of c){D.tube(k,e,t-1.7,n,.95,3.4);for(let r of[-.25,-1.05])O.tube(0xff945f,e,t+r,n,.99,.14)}Xe(e,s,c),St(e,D,O,o),D.box(k,-2.5,-.33,11.5,19,.65,65),D.box(1517109,0,-2.005,222,840,4,356);for(let e=-190;e<=190;e+=5)Math.abs(e)<9||(D.box(k,e,1.54,45,.13,3.2,.13),O.box(0xffb065,e,3.21,45,.4,.22,.4));for(let e=0;e<=13;e++)for(let t of[-11.8,6.8])D.tube(k,t,-2.08,-20.5+e*4.9,.29,3.48),D.tube(0xc9764a,t,-.87,-20.5+e*4.9,.317,.15);for(let e=-11;e<=6;e+=2)D.tube(k,e,-2.1,-20.71,.24,3.6);D.box(k,0,-.09,-22.21,3.76,.23,2.56);for(let e of[-1,1]){for(let t=0;t<4;t++)D.tube(k,e*1.78,.56,-20.95-t*.79,.06,1.12);O.box(0xff9a64,e*1.78,1.13,-22.12,.09,.056,2.52),D.box(k,e*1.67,1.57,-20.73,.2,3.14,.21),O.box(R,e*1.67,1.74,-20.6,.065,2.45,.042);for(let t=0;t<6;t++)O.box(0xffc88a,e*1.41,.018,-21.19-t*.403,.27,.012,.07)}D.box(k,0,3.1,-20.73,3.73,.66,.26);let A=document.createElement(`canvas`);A.width=1024,A.height=192;let te=A.getContext(`2d`);ye(te);let M=new S(A);M.colorSpace=f;let N=new w(new a(3.63,.66),new j({map:M}));N.position.set(0,3.1,-20.58),e.add(N),ie(D.mesh(e).material,`metal`),O.mesh(e,!0);let P=new r,F=new a;P.setIndex(F.index),P.setAttribute(`position`,F.getAttribute(`position`)),P.setAttribute(`seed`,new ne(Float32Array.from({length:25600},T),4)),P.instanceCount=6400;let I=new w(P,new i({uniforms:{seconds:s,aboard:{value:!1},uGlow:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:pe+`
    attribute vec4 seed;
    uniform float seconds;
    uniform bool aboard;
    varying vec4 tint;
    void main(){
      float speed=8.+seed.w*3.;
      vec3 span=vec3(40.,24.,40.);
      vec3 p=mod(seed.xyz*span+vec3(seconds*1.15,-speed*seconds,0.)-cameraPosition+.5*span,span)-.5*span;
      float d=length(p);
      float alpha=(.12+.26*seed.w)*smoothstep(aboard?1.9:.5,aboard?3.:1.9,d)*(1.-smoothstep(9.,18.,d));
      p+=cameraPosition;
      float wind=.029;
      #ifdef RAIN_POOLS
        float gust=1.16*seconds+.14*p.z;
        p.x+=.82*sin(gust);
        wind=.022+.018*cos(gust);
      #endif
      if(p.y<0.&&abs(p.x)<7.&&p.z>-21.)alpha=0.;
      if(p.y<10.8&&abs(p.x)<3.5&&p.z>99.4)alpha=0.;
      tint=wetLight(p,vec3(.47,.74,1.),alpha,vec3(1.,.68,.21));
      vec4 v=viewMatrix*vec4(p+position.y*vec3(-wind,.019*speed,0.),1.);
      v.x+=position.x*(.009+.0016*d);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    varying vec4 tint;
    void main(){gl_FragColor=tint;}
    `}));return I.name=`rain`,I.frustumCulled=!1,e.add(I),(e,t,n,r=!1)=>{u.count=r?E:v,l.update(e,n),s.value=e,I.material.uniforms.aboard.value=t}}var wt=e((()=>{E(),I(),ve(),ce(),ae(),we(),$e(),yt(),t(),ze(),_e(),Ge(),We(),me(),Ue(),Je()}));function H(e,t,n,r,i,a=i){let o=n.clone().lerp(r,.5),s=r.clone().sub(n);e.box(t,o.x,o.y,o.z,i,s.length()+.035,a,Math.atan2(-s.x,s.y))}function Tt(e){let t=[],n=[],r=[],a=new A,o=new i({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:{value:0}},vertexShader:`
      attribute vec2 info;
      attribute vec3 tint;
      varying vec2 st;
      varying vec3 ink;
      void main(){
        st=info;
        ink=tint;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 st;
      varying vec3 ink;
      uniform float seconds;
      void main(){
        float x=abs(st.x);
        float sweep=pow(.5+.5*cos(st.y-seconds*.83),9.);
        float glow=exp(-x*4.)*(.54+.24*sweep);
        float core=1.-smoothstep(.025,.075+min(.25,fwidth(st.x)),x);
        gl_FragColor=vec4(ink*(glow+core*.94)+vec3(.83,.98,1.)*core*(.11+.45*sweep),1.);
      }`}),s=new w(a,o);return s.name=`Wheel light ribbons`,e.add(s),{strip(e,i,a,o,s){let c=new C(e.y-i.y,i.x-e.x,0).normalize().multiplyScalar(a),l=new g(o);for(let a of[0,1,2,2,1,3]){let o=a%2?1:-1,u=(a<2?e:i).clone().addScaledVector(c,o);t.push(u.x,u.y,u.z),n.push(o,s),r.push(l.r,l.g,l.b)}},finish(){return a.setAttribute(`position`,new u(t,3)),a.setAttribute(`info`,new u(n,2)),a.setAttribute(`tint`,new u(r,3)),e=>o.uniforms.seconds.value=e}}}function Et(e){let t=new o;t.name=`Great Wheel rotor`,t.position.copy(B),e.add(t);let r=new n,i=new n,a=Tt(t),s=(e,t,n)=>{let r=G*e/42;return new C(t*Math.sin(r),-t*Math.cos(r),n)};for(let e=0;e<42;e++){let t=G*e/42,n=s(e,z,0);r.tube(W,n.x,n.y,0,.095,3.76,0,Math.PI/2);for(let n of[-1,1]){let o=n*1.74,c=s(e,z,o),l=s(e+1,z,o),u=s(e+.5,z-.44,o);H(r,U,c,l,.19),H(r,U,c,u,.09),H(r,U,l,u,.09),H(r,U,u,s(e+1.5,z-.44,o),.11),H(r,U,s(e+.76,1.54,o),u,.095),H(r,U,s(e+.24,1.54,o),u,.095);let d=o+n*.13;a.strip(s(e,z,d),s(e+1,z,d),1.12,R,t),e%2==0&&a.strip(s(e+.5,1.4,d),s(e+.5,z-.44,d),.56,Se(e),t),i.dot(V,c.x,c.y,o+.16*n,.27,.27,.18);for(let t=1;t<7;t++){let n=s(e+t/7,z-.42,d);i.box(t%3==0?V:R,n.x,n.y,n.z,.084,.084,.07)}}}for(let e of[-1,1])r.tube(W,0,0,1.64*e,1.96,.5,0,Math.PI/2),i.tube(R,0,0,1.91*e,1.78,.12,0,Math.PI/2);r.mesh(t),i.mesh(t,!0);let c=a.finish();return(e,n)=>{t.rotation.z=e,c(n)}}function Dt(e,t,n,r,i){let a=-B.y,o=r+i*2.85,s=726817,c=4347230;e.box(3492183,n,a+.22,r,4.59,.23,5.78),e.box(4215639,n,a-1.86,r,4.51,.85,5.71);for(let i of[-1.91,1.91]){e.box(s,n+i,a-1.15,o,.36,2.79,.36);for(let t of[-.22,-1.6])e.box(c,n+i,a+t,o,.49,.146,.45);e.box(0xe48e33,n+i,a+.2,o,.38,.161,.39),e.box(2439492,n+Math.sign(i)*2.22,a-.93,r,.21,2.66,1.48),e.tube(s,n+i,a+.42,o,.104,.28),t.tube(0xffab51,n+i,a+.564,o,.086,.076)}for(let t=-2;t<=2;t++)e.box(c,n+t*.68,a-.127,o,.56,.12,.096),e.box(s,n+t*.68,a-.32,o,.52,.155,.082);if(i<0){for(let t of[-.281,.281])e.tube(U,n+t,a-.67,o-.24,.036,3.19),e.tube(0xc68337,n+t,a+.91,o+.04,.047,.652,0,Math.PI/2),e.tube(0xc68337,n+t,a+.59,o+.337,.045,.715);for(let t=0;t<9;t++)e.box(8886164,n,a+.38-.29*t,o-.245,.55,.041,.066)}}function Ot(e){let t=new o;t.position.copy(B),e.add(t);let r=new n,i=new n,a=Tt(t);r.tube(U,0,0,0,.91,8.6,0,Math.PI/2);for(let e of[-1,1]){let t=e*3.7;for(let n of[-1,1]){let o=n*11.85;r.box(W,o,-B.y-1.55,t,4.45,3.7,5.65),Dt(r,i,o,t,e),r.box(U,o,-B.y+.2,t,3.9,.38,4.2),r.box(W,o,-B.y+.59,t,2.3,.43,2.4);let s=new C(o,-B.y+.65,t),c=new C(0,0,t);H(r,U,s,c,1.08,1.12);for(let t of[-.41,.41]){let r=new C(t,0,e*.58);a.strip(s.clone().add(r),c.clone().add(r),.68,t*n<0?xe:R,0)}}r.tube(W,0,0,t,1.7,1.24,0,Math.PI/2);for(let[n,r,a]of[[1.61,.68,R],[1.42,.76,W],[1.25,.84,xe],[1.15,.91,V]])i.tube(a,0,0,t+r*e,n,.1,0,Math.PI/2)}return r.mesh(t),i.mesh(t,!0).name=`Great Wheel · hub`,a.finish()}function kt(e){let t=new n,r=new n,i=new n;t.soft(W,0,-2.59,0,2.64,.21,2.89),t.soft(U,0,-2.45,0,2.52,.09,2.8),t.soft(W,0,-.22,0,2.63,.21,2.94),t.tube(U,0,-.08,0,.17,3.05,0,Math.PI/2),r.box(0xffd6a2,0,-.35,0,.53,.035,1.32);for(let e of[-1,1]){t.box(4204091,e*.94,-2.17,0,.53,.47,2.5),t.soft(9777989,e*.94,-1.9,0,.54,.11,2.5),t.box(W,e*1.24,-1.88,0,.085,1.06,2.78),t.box(0xefaa73,e*1.18,-1.32,0,.06,.047,2.68),i.box(7593194,e*1.24,-.83,0,.02,1,2.71),r.box(R,e*1.306,-2.55,0,.04,.078,2.83);for(let n of[-1,1])t.box(U,e*1.21,-1.27,n*1.35,.082,2.32,.095),t.box(W,e*1.18,-1.27,n*1.3,.058,2.32,.055);t.box(W,0,-2.26,e*1.36,2.44,.35,.065),t.box(0xb96f4b,0,-2.085,e*1.36,2.42,.039,.077),i.box(7396588,0,-1.2,e*1.36,2.41,1.76,.02),r.box(R,0,-2.55,e*1.43,2.6,.102,.041),r.box(xe,0,-.23,e*1.48,2.54,.052,.03),r.box(V,0,-2.53,e*1.46,1.6,.038,.02)}let a=[t,r,i].map((t,n)=>{let r=t.mesh(new o,n!==0);n===2&&(r.material.transparent=!0,r.material.opacity=.045,r.material.depthWrite=!1);let i=new m(r.geometry,r.material,42);return i.name=[`Gondolas`,`Cabin lights`,`Windows`][n],i.frustumCulled=!1,e.add(i),i}),s=new C,c=new b;return e=>{for(let t=0;t<42;t++){Ce(e+G*t/42,s),c.makeScale(.9,1,1).setPosition(s);for(let e of a)e.setMatrixAt(t,c)}for(let e of a)e.instanceMatrix.needsUpdate=!0}}function At(e){let t=Et(e),n=kt(e),r=Ot(e);return(e,i)=>{t(e,i),n(e),r(i)}}var U,W,G,jt=e((()=>{E(),t(),be(),we(),U=7703713,W=1124410,G=Math.PI*2}));function Mt(e){let t=[[27,9.1,9.75],[33,8.6,9.65],[38,6.9,8.85],[40.8,5.9,7.9],[42,5.2,6.5]],n=t.map(([e,t,n])=>[-e,t,n]).reverse().concat(t);function r(t,r,i,a){let o=[],s=[];for(let[e,[a,c,l]]of n.entries()){let n=e=>T.lerp(c,l,e/2.48)+i,u=e=>a-Math.sign(a)*Math.max(0,Math.abs(a)-37)*(2.48-e)*.16;for(let[e,i]of[[t,-1],[t,1],[r,1],[r,-1]])o.push(u(e),e,i*n(e));if(e!==0)for(let t=0;t<4;t++){let n=4*(e-1)+t,r=4*(e-1)+(t+1)%4;s.push(n,n+4,r+4,n,r+4,r)}}let c=o.length/3-4;s.push(0,1,2,0,2,3,c,c+2,c+1,c,c+3,c+2);let l=new A;l.setAttribute(`position`,new u(o,3)),l.setIndex(s),l.computeVertexNormals(),e.shape(l,a,0,0,0)}r(-.9,.32,0,7684154),r(.32,1.95,0,X),r(1.95,2.25,.19,2109240),r(2.25,2.48,0,4623236)}function Nt(e,t){e.box(Y,0,4.36,0,28,3.76,6);for(let n of[-1,1]){for(let t of[-1,1]){e.box(q,35*t,2.69,8.55*n,6.6,.45,.42);for(let r of[3.12,3.5])e.box(J,35*t,r,8.55*n,6.6,.09,.09);for(let r=32;r<=38;r+=2)e.box(Y,r*t,3.22,8.55*n,.12,.79,.12);e.box(Y,39.8*t,2.97,6.94*n,2.74,1.08,1.05),e.box(Bt,39.8*t,3.55,6.94*n,2.61,.14,1),e.box(J,31.2*t,4.32,8.76*n,2.4,3.86,1.08,-t*.32),e.box(q,23.9*t,4.32,9.12*n,3.7,3.86,.6);for(let r of[3.65,4.45,5.25])for(let i of[-1,1])e.box(Vt,23.9*t+i*.69,r,9.46*n,1.64,.26,.07,i*.46)}for(let r=-5;r<=5;r++){let i=r*5.2,a=[0xb64837,4551306,0xd5d4c1,1782332][(r+5)%4];e.box(a,i,2.96,6.3*n,4.46,.68,1.95);for(let t of[-1.35,1.35])e.box(X,i+t,2.67,6.3*n,.62,.38,1.97);e.box(1651001,i-.18,3.6,6.3*n,2.4,.73,1.8),e.box(0xd28a40,i-.18,3.99,6.3*n,2.54,.1,1.92),e.box(0xf89130,i,5.63,5.14*n,5.15,.92,.19),e.box(Vt,i,5.91,8.25*n,4.34,.21,.4),e.box(Y,i+2.6,4.3,9.22*n,.4,3.7,.42),t.add(i,5.67,9.48*n,0xff8b26,2,1.52)}e.box(q,0,2.84,9.52*n,62,.8,.34),e.box(J,0,3.27,9.52*n,62,.11,.4);for(let t=-5;t<=5;t++)e.box(X,t*5.2,1.8,9.69*n,.45,2.85,.46)}}function Pt(e,t,n,r,i){e.box(J,0,n,0,2*r,3.14,2*i),e.box(q,0,n-1.48,0,2*r+.6,.4,2*i+.54),e.box(Y,0,n+1.31,0,2*r+.3,.34,2*i+.34),e.box(J,0,n+1.55,0,2*r+.68,.18,2*i+.88);let a=[0xffcf6c,0xf78727,0xffeba8,0xffba48,0xffd578,0xa36c41,3429479,0xffb139,0xffdd87];for(let o of[-1,1]){let s=Math.floor((r-1)/2.15),c=(r-.68)/(2*s+1)*2;e.box(Y,0,n+.14,o*i,2*r-.5,1.95,.1);for(let r=-s;r<=s;r++){let l=r*c,u=a[(r+17+s)%a.length];e.box(u,l,n+.14,o*(i+.07),c-.26,1.44,.12),(r%4==1||r%5==-2)&&e.box(6899506,l-.32,n-.09,o*(i+.15),.26,.97,.05),r%2==0&&t.add(l,n+.21,o*(i+.29),0xf9731c,2.18,1.76)}e.box(0xffde8f,0,n+1.04,o*(i+.23),2*r-.7,.095,.13),e.box(Y,o*r,n+.14,0,.1,1.95,2*i-.35);for(let i=-4;i<=4;i++)e.box(a[i+4],o*(r+.09),n+.14,i*1.73,.13,1.45,1.46),i%3==0&&t.add(o*(r+.28),n+.17,i*1.73,0xff8322,2.3,1.32)}}function Ft(e,t,n){let r=23.4*n;e.box(q,r,12.93,0,10.8,.88,15),e.box(J,r,13.75,0,9.4,1.16,14.68),e.box(1125954,r,15.06,0,9.92,1.65,15.4),e.box(J,r,16.13,0,11.47,.56,16.64),e.box(q,r,16.48,0,10.6,.24,15.87);for(let i of[-1,1]){for(let t=-2;t<=2;t++)e.box(t===0?5735319:0xffd679,r+t*1.91,15.1,7.74*i,1.62,1.12,.22);for(let t=-4;t<=4;t++)e.box(t%3?0xffd97d:6661821,r+i*5.03,15.08,t*1.65,.28,1.1,1.41);e.box(Vt,r,15.89,i*8.28,10.74,.14,.18),t.add(r,15.38,i*8.04,0xffa12e,2.1,2.5),e.box(Y,r+n*1.47,18.01,i*5.9,.12,3.4,.12)}e.box(Y,r,17.12,0,3.6,1.26,3.7),e.box(4744826,r,20.16,0,.33,7.46,.34);for(let t of[19,21.2])e.box(Y,r,t,0,6,.22,.44),e.box(J,r+2.5*n,t+.28,0,1.59,.32,.45),e.box(Bt,r-2.9*n,t+.23,0,.38,.38,.47);e.box(Y,r-4*n,17.1,0,.115,Math.hypot(8,8.4),.115,-n*Math.atan2(8,8.4)),e.box(0xff3447,r,23.93,0,.46,.48,.48),t.add(r,24,0,0xff0b34,2.65)}function It(e){let t=new n,r=new P;Mt(t),Nt(t,r),Pt(t,r,7.76,33.5,9.44),Pt(t,r,10.94,30,8.43);for(let e of[-1,1]){Ft(t,r,e);let n=e*6.1;t.box(q,n,14.82,0,4.8,4.74,5.07),t.box(J,n,15.24,0,4.88,.7,5.19),t.box(X,n,17.23,0,5.1,.46,5.32);for(let e=0;e<3;e++)t.box(Y,n+1.5*(e-1),17.71,0,1.12,.84,3.25);for(let n of[-1,1]){t.box(Y,12*e,13.04,7.32*n,7,.87,1.31),t.tube(0xec6518,12*e,13.47,7.4*n,.61,6.4,Math.PI/2);for(let r of[-2.11,2.11])t.box(J,12*e+r,13.48,7.39*n,.31,1.34,1.31)}}t.tube(Y,0,13,0,2.14,1),t.tube(6290431,0,13.52,0,1.92,.22),r.add(0,13.8,0,1368063,4.4,1.3);let i=t.mesh(e,!0);return i.name=`Elliott Bay ferry`,r.attach(i),i}function Lt(e){let t=new x(0),n=new x(1),r=new i({uniforms:{flow:t,speed:n,noiseMap:{value:N()}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 local;
      void main(){
        local=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      uniform sampler2D noiseMap;
      uniform float flow, speed;
      varying vec2 local;
      void main(){
        float aft=local.x+73.;
        float beam=abs(local.y);
        float grain=texture2D(noiseMap,vec2(aft-flow,local.y)*.023).r;
        float swell=texture2D(noiseMap,vec2(aft-.8*flow,local.y)*.007).r;
        float line=6.+3.*smoothstep(-2.,10.,aft)+.106*aft;
        float crest=abs(beam-line+1.24*(swell-.5))/(1.+.028*max(aft,0.));
        float spray=(1.-smoothstep(.15,1.25,crest))*(1.-smoothstep(20.,132.,aft));
        float churn=smoothstep(76.,88.,aft)*(1.-smoothstep(88.,145.,aft));
        churn*=1.-smoothstep(3.,13.,beam-2.*swell);
        float foam=(.92*spray+.65*churn)*smoothstep(-2.,1.,aft);
        foam*=.26+.74*smoothstep(.14,.87,grain+.32*swell);
        gl_FragColor=vec4(.59,.88,1.,foam*speed);
      }
    `}),s=new w(new a(152,60),r);s.position.set(31,.09,0),s.rotation.x=-Math.PI/2;let c=new o;return c.add(s),e.add(c),(e,r)=>{c.rotation.y=r<0?Math.PI:0,n.value=Math.abs(r),t.value=e*4.4}}function Rt(e){let t=new o;t.name=`Ferry crossing`,e.add(t);let n=It(t),r=Lt(t),i=Te(n);return e=>{t.position.set(K(e),-2.2,-100),n.position.y=.066*Math.sin(.97*e),n.rotation.x=.008*Math.sin(.82*e),n.rotation.z=.0025*Math.sin(.66*e),i(e),r(e,Math.cos(zt(e)))}}var zt,K,q,J,Y,X,Bt,Vt,Ht=e((()=>{E(),Ee(),t(),M(),F(),zt=e=>Math.asin(90/305)-e*Math.PI/375,K=e=>305*Math.sin(zt(e)),q=610634,J=0xa5c5c6,Y=2639192,X=660769,Bt=0xffb349,Vt=0xffefb5}));function Ut(e,t){let n=5701,r=()=>((n=Math.imul(1664525,n)+0x3c6ef35f)>>>0)/4294967296,i=[],a=[],o=[];for(let[e,n]of[{radius:522,tint:2118250,haze:3175048,height:76},{radius:461,tint:1192263,haze:1855331,height:44},{radius:392,tint:597547,haze:1193284,height:19}].entries()){let s=1024,c=new Float32Array(1025);for(let e=64;e>=1;e/=2)for(let t=e;t<s;t+=2*e)c[t]=(c[t-e]+c[t+e])*.5+(r()-.42)*(e/64)**.64;let l=new g(n.tint),u=new g(n.haze),d=new g;for(let f=0;f<=s;f++){let p=(f/s-.5)*3.56,m=Math.sin(p),h=-Math.cos(p),g=Math.max(.23,.56+.16*Math.sin(7*p+e)+.64*c[f])*n.height,_=n.radius+12*c[f],v=i.length/3;i.push(m*_,-3,h*_,m*_,g,h*_);let y=(c[Math.max(0,f-2)]-c[f])*.65;if(d.copy(l).multiplyScalar(T.clamp(1+y,.72,1.38)),a.push(u.r,u.g,u.b,d.r,d.g,d.b),f&&o.push(v-2,v,v+1,v-2,v+1,v-1),e!==2)continue;let b=Math.sin(p*22)+Math.cos(p*13);if(r()<.45+b*.27)for(let e=0;e<(b>.6?3:1);e++){let e=_-15-r()*11,n=-.23+r()**3*(g*.71),i=r()<.78?0xffb46d:9231615;t.add(m*e+r()*2,n,h*e,i,1.4+r()*2.3)}}}let s=new A;s.setAttribute(`position`,new u(i,3)),s.setAttribute(`color`,new u(a,3)),s.setIndex(o);let c=new w(s,new j({vertexColors:!0,fog:!1}));c.name=`Olympic ridges`,e.add(c)}function Wt(e,t,n,r,i){let a=n+12+38*Math.cos(i),o=32+38*Math.sin(i);for(let i of[-1,1]){let s=r+5*i,c=i===1?qt:Q;function l(t,n,r,i,a,o=c){e.box(o,(t+r)/2,(n+i)/2,s,Math.hypot(r-t,i-n),a,a,Math.atan2(i-n,r-t))}for(let r of[-1,1]){let i=n+r*12;e.box(Z,i,2.08,s,6,2.3,2),l(i,2.6,n+r*9,32,1.45),l(i,13,n-r*9,31,.64,Q),l(n+r*9,32,n+6,50,1.2),t.add(i,4,s,$,3.84)}l(n+6,50,n-21,32,.38,Z),l(n-24,32,n+12,32,1.55),l(n+12,32,a,o,1.49),l(n+6,50,a,o,.41,Z),l(n+6,50,(a+n+12)/2,(o+32)/2,.37,Z),l(n+6,50,n+6,52,.54),l(n-13,14,n+13,14,1.14);for(let e of[n+5,n+10])l(e,31,e,19,.31,Z);e.box(0xed343d,a,o,s,1.34,1.72,1.8),t.add(a,o+.89,s,0xff032c,6.1),t.add(n+6,52,s,0xff1234,4.6),t.add(n-23,33,s,0xff2135,4.4)}e.box(Z,n-4,31.3,r,34,1.35,12),e.box(Q,n+6,50,r,2,1.55,11),e.box(Q,n+7.5,18.88,r,8,1,11),e.box(Q,a,o,r,1.4,1.4,10.1),e.box(9909555,n-15,34.6,r,11,4.2,10.82),e.box(Z,n-15,36.99,r,11.88,.76,11.4),e.box($,n-15,35,r+5.48,7,.93,.14),e.box(Z,n+3,29.6,r+5.6,4.34,3,2.7),e.box(0x98cee4,n+3,29.6,r+7,3.61,1.38,.26),t.add(n+3,28,r+7.2,0xffc672,5.73)}function Gt(e,t){let r=new n;r.box(Z,-216,-.7,-186,188,3.6,49),r.box(4478562,-216,.99,-186,188,.42,49.2);for(let e=0;e<24;e++){let n=-126-7.8*e;r.box(Z,n,-1,-161.2,1.4,4,1.1),r.box($,n,.7,-160.57,.81,.39,.37),t.add(n,.7,-160.3,$,2.62),e%3==0&&(r.box(Z,n,7.5,-162,.41,13,.41),r.box(0xffda87,n,14,-162,2.5,.81,1),t.add(n,14,-161,0xffba5f,7));for(let t=0;t<1+e*11%3;t++){let i=[1065814,6959153,7876132,3891312][(e+t)%4];r.box(i,n,2.5+2.67*t,-183,7.68,2.56,3.3)}}Wt(r,t,-154,-171,1.12),Wt(r,t,-214,-170,.76),Wt(r,t,-277,-176,1.19);let i=r.mesh(e,!0);i.name=`South terminal`}function Kt(e){let t=new o;t.name=`Elliott Bay`;let n=new P;Ut(t,n),Gt(t,n),n.attach(t);let r=Rt(t);return e.add(t),r(0),r}var Z,qt,Q,$,Jt=e((()=>{E(),Ht(),F(),t(),Z=1057073,qt=0x9b342e,Q=5318192,$=0xffc064})),Yt,Xt=e((()=>{Yt=`uniform sampler2D grain;\r
uniform sampler2D mirror;\r
uniform vec2 framing;\r
uniform float seconds;\r
varying vec3 point;\r
varying vec4 clip;\r
\r
float field(vec2 p) {\r
  return texture2D(grain,p/256.).r;\r
}\r
\r
// Three taps soften the low resolution mirror and break up thin points of light.\r
vec3 reflected(vec2 scatter, vec2 blur) {\r
  vec2 uv = .5 + (clip.xy / clip.w) * vec2(.5,-.5) * framing.x;\r
  uv += scatter * vec2(framing.y,1.);\r
  return texture2D(mirror,uv).rgb * .52\r
       + (texture2D(mirror,uv+blur).rgb + texture2D(mirror,uv-blur).rgb) * .24;\r
}\r
\r
#ifdef SEA\r
uniform float ferry;\r
varying vec2 slope;\r
\r
#ifdef CITY_BAY\r
uniform float watchTime;\r
uniform vec4 launch;\r
uniform vec4 wildlife[3];\r
uniform vec4 disturbance;\r
\r
vec2 local(vec2 delta,float radiansY) {\r
  vec2 dir=vec2(sin(radiansY),cos(radiansY));\r
  return vec2(dot(delta,vec2(dir.y,-dir.x)),dot(delta,dir));\r
}\r
\r
// Blue light lives in the churned water. Use the very same chop as the\r
// mirror and break up the edges with foam and tiny fast sparkles.\r
vec3 tide(vec3 color,vec2 p,float crest,float chop,float surface,float spray) {\r
  vec2 boat=local(p-launch.xy,launch.z);\r
  float side=abs(boat.x);\r
  float speed=smoothstep(.4,4.7,launch.w);\r
  float wake=abs(side-(1.65+.24*(boat.y+2.5)));\r
  float dirty=chop*.69+surface*.35+.2*(crest-.5);\r
  float streak=1.-smoothstep(.06,1.68+.03*boat.y,abs(wake+dirty));\r
  float jet=streak*smoothstep(-6.,1.,boat.y)*(1.-smoothstep(2.,20.,boat.y));\r
  float bow=length(vec2(boat.x,boat.y+4.4));\r
  jet+=.79*exp(-.47*bow*bow);\r
  float glimmer=.075*exp(-.68*abs(side-2.2))*(1.-smoothstep(2.,6.2,abs(boat.y)));\r
  float foam=jet*speed;\r
  if(watchTime>18. && watchTime<59.) {\r
    for(int i=0;i<3;i++) {\r
      vec4 at=wildlife[i];\r
      vec2 a=local(p-at.xy,at.z);\r
      float scale=i==0?1.14:i==1?2.05:1.;\r
      a*=scale;\r
      float dist=length(a*vec2(1.,.32));\r
      float water=1.-smoothstep(.12,3.65,abs(at.w));\r
      float surfaceHit=1.-smoothstep(.03,1.22,abs(at.w));\r
      float trace=exp(-.59*dist*dist)*water;\r
      glimmer+=trace*.43;\r
      color*=1.-.74*trace;\r
      float crossing=abs(a.x)-.5-.225*(a.y+1.);\r
      float trail=(1.-smoothstep(.14,.97,abs(crossing+.59*dirty)))*\r
        smoothstep(-3.6,-.7,a.y)*(1.-smoothstep(1.4,8.,a.y));\r
      foam+=trail*surfaceHit*.88;\r
      glimmer+=trail*water*.29;\r
    }\r
    for(int i=0;i<2;i++) {\r
      float age=watchTime-(i==0?42.07:43.72);\r
      if(age<0. || age>6.) continue;\r
      vec2 v=p-(i==0?disturbance.xy:disturbance.zw);\r
      float r=length(v)+dirty*.84;\r
      float ring=r-1.5-2.35*age;\r
      float energy=smoothstep(0.,.31,age)*(1.-smoothstep(.8,5.6,age))*(i==0?.52:1.);\r
      float rim=exp(-abs(ring)*2.43)+.41*exp(-abs(ring+1.67)*1.89);\r
      float f=exp(-r*r/(2.6+age*4.8))*min(1.,1.4/age);\r
      foam+=energy*(f*1.66+.68*rim);\r
      glimmer+=energy*(f*.31+rim*.38);\r
    }\r
  }\r
  float churn=clamp(.31+crest*.28+.91*chop+.4*spray-.51*surface,0.,1.);\r
  float flecks=smoothstep(.26,.64,spray+chop*.46+surface*.4);\r
  color+=vec3(.005,.75,.72)*(glimmer+.27*foam)*(.37+churn*.78+flecks*3.);\r
  return color+vec3(.57,.87,.94)*foam*(churn*churn*.72+flecks*.88);\r
}\r
#endif\r
\r
// Intersect the reflection ray with each light's plane. This keeps the hot cores\r
// of the LED rim and moving windows in place below the level of the deck.\r
vec3 glints(vec3 ray) {\r
  #ifdef CITY_BAY\r
  // Either face of the rim can meet the reflected ray. Suppress the\r
  // light when the ray runs parallel to the Wheel or away from it.\r
  float wheel = (-25.-point.z)*sign(ray.z);\r
  vec2 rim = point.xy + ray.xy * (wheel/max(.018,abs(ray.z))) - vec2(0.,27.2);\r
  float radius = abs(length(rim)-24.6);\r
  float hub = exp(-length(rim)*.16);\r
  vec3 blue = vec3(.016,.24,1.)*(.28*exp(-radius*.36)+1.08*exp(-radius*1.76)+.58*hub);\r
  blue += vec3(.65,.89,1.)*(exp(-radius*5.4)+.44*hub);\r
  blue *= smoothstep(0.,4.,wheel)*smoothstep(.018,.21,abs(ray.z));\r
\r
  // The two passenger decks wrap around both ends. Use the nearer\r
  // face of their footprint, including a bow seen from the taxi.\r
  vec2 ship = vec2(ferry,-100.)-point.xz;\r
  vec2 halfSize = vec2(33.5,9.5);\r
  vec2 entry = (ship*sign(ray.xz)-halfSize)/max(abs(ray.xz),vec2(.001));\r
  float boat = max(entry.x,entry.y);\r
  vec2 edge = abs(ray.xz*boat-ship)-halfSize;\r
  float lit = (1.-smoothstep(0.,2.,max(edge.x,edge.y)))*smoothstep(0.,6.,boat);\r
  float band = abs(abs(point.y+ray.y*boat-7.3)-1.59);\r
  vec3 gold = vec3(1.,.35,.036)*(.65*exp(-.39*band)+1.18*exp(-1.69*band));\r
  gold += vec3(1.,.8,.46)*exp(-4.1*band);\r
  return (blue+gold*lit)*smoothstep(-.024,.07,ray.y);\r
  #else\r
  float forward = max(.08,-ray.z);\r
  float wheelDepth = point.z + 25.;\r
  vec2 rim = point.xy + ray.xy * (wheelDepth/forward) - vec2(0.,27.2);\r
  float radius = abs(length(rim)-24.6);\r
  float visible = smoothstep(.07,.36,-ray.z)*smoothstep(-.08,.17,ray.y);\r
  vec3 blue = vec3(.021,.29,1.) * (.12*exp(-radius*.28)+1.4*exp(-radius*2.1));\r
  blue += vec3(.48,.76,.92)*exp(-radius*6.);\r
  blue *= smoothstep(0.,4.,wheelDepth);\r
  float shipDepth = point.z + 90.5;\r
  vec2 ship = point.xy + ray.xy * (shipDepth/forward) - vec2(ferry,7.15);\r
  float windows = exp(-.56*abs(abs(ship.y)-1.65)) * (1.-smoothstep(25.,32.,abs(ship.x)));\r
  vec3 amber = vec3(1.18,.5,.095) * windows * smoothstep(0.,6.,shipDepth);\r
  return (blue + amber) * visible;\r
  #endif\r
}\r
\r
vec3 harbor(vec3 eye, float distanceToEye) {\r
  vec2 p = point.xz;\r
  #ifdef CITY_BAY\r
  vec2 wind = seconds*vec2(-.44,.63);\r
  float roll = field((p-wind)*vec2(.93,2.43))-.5;\r
  float cut = field((p+wind.yx*.41)*vec2(3.83,7.31))-.5;\r
  float ripple = field((p-wind*.29)*vec2(11.,21.))-.5;\r
  float fine = field((p+wind*.21)*vec2(30.,48.))-.5;\r
  vec2 gradient = slope+vec2(.095*roll+.14*cut-.085*fine,.205*roll+.22*cut+.19*ripple+.16*fine);\r
  vec3 normal = normalize(vec3(-gradient.x,1.,-gradient.y));\r
  vec3 ray = reflect(-eye,normal);\r
  vec3 tilt = mat3(viewMatrix)*vec3(gradient.x,0.,gradient.y);\r
  vec2 shift = vec2(tilt.x*(.092+.34*eye.y),tilt.z*.81+tilt.y*.43);\r
  vec3 lights = reflected(shift,vec2(.001,.002+.014*abs(cut)));\r
  float grazing = pow(1.-clamp(dot(eye,normal),0.,1.),3.);\r
  float crest = smoothstep(-.24,.36,point.y+2.2);\r
  float facets = .85+.41*roll+.64*ripple+.51*fine;\r
  // Keep dark troughs between the lit facets. A wave facing away from\r
  // the sky picks up very little of the mirror.\r
  vec3 color = vec3(.001,.009,.014)*(.52+.73*roll+.36*cut+crest);\r
  color += lights*mix(.13,.67,grazing)*(.15+.85*smoothstep(-.16,.18,ray.y))*facets;\r
  color += glints(ray)*(.66+.34*crest)*facets;\r
  color += vec3(.018,.114,.145)*smoothstep(.245,.6,length(gradient))*crest;\r
  if(watchTime>=0. && distanceToEye<48.) color=tide(color,p,crest,cut,ripple,fine);\r
  #else\r
  // Crosswind chops the larger swells. The short ripples run faster than their\r
  // parent waves on screen, but cover less distance per second in world space.\r
  vec2 wind = seconds * vec2(.23,.51);\r
  float swell = field((p-wind)*vec2(1.7,3.9)) - .5;\r
  float chop = field((p+wind.yx*.68)*vec2(5.,9.)) - .5;\r
  float ripple = field((p-wind*.41)*vec2(13.,28.)) - .5;\r
  float fine = field((p+wind*.18)*vec2(38.,59.)) - .5;\r
  vec2 gradient = slope + vec2(.22*chop+.11*swell-.09*fine, .34*swell-.16*chop+.29*ripple+.17*fine);\r
  vec3 normal = normalize(vec3(-gradient.x,1.,-gradient.y));\r
  vec3 tilt = mat3(viewMatrix) * vec3(gradient.x,0.,gradient.y);\r
  vec2 shift = vec2(tilt.x*(.1+.21*eye.y),tilt.z*.32 + tilt.y*.21);\r
  vec3 lights = reflected(shift,vec2(.0012,.0045+abs(chop)*.023));\r
  float grazing = pow(1.-clamp(dot(eye,normal),0.,1.),3.);\r
  float crest = smoothstep(-.18,.26,point.y+2.2);\r
  vec3 color = mix(vec3(.001,.009,.015),vec3(.004,.056,.081),crest);\r
  color *= .56+.7*swell+.37*chop+.54*grazing;\r
  color += lights * (.33+.52*grazing) * (.91+.59*ripple);\r
  color += glints(reflect(-eye,normal)) * (.56+.35*crest+.66*fine);\r
  color += vec3(.055,.27,.34)*smoothstep(.29,.58,length(gradient))*crest;\r
  #endif\r
  float edge = max(max(-12.-p.x,p.x-7.),max(-21.-p.y,p.y-44.));\r
  color *= .41+.59*smoothstep(-.8,2.7,edge);\r
  return mix(color,vec3(.009,.073,.11),smoothstep(47.,260.,distanceToEye));\r
}\r
\r
#else\r
\r
float rain(vec2 p) {\r
  vec2 cell = p*3.2;\r
  float seed = field(floor(cell)+.5);\r
  float age = fract(seconds*1.52+seed*13.);\r
  vec2 center = .32+.36*fract(seed*vec2(33.,19.));\r
  float r = length(fract(cell)-center);\r
  float line = abs(r-.31*age);\r
  return (1.-smoothstep(.004,.049,line))*(1.-age)*step(.64,seed);\r
}\r
\r
vec3 timber(vec3 eye, float distanceToEye) {\r
  vec2 p = point.xz;\r
  // Quarter-metre timbers with staggered butt joints, worn edges and paired\r
  // fasteners. The wet areas run across the joints while grain follows the wood.\r
  vec2 board = p/vec2(.25,4.8);\r
  board.y += floor(field(vec2(floor(board.x),0.)+.5)*5.)*.2;\r
  float stain = field(floor(board)+.5);\r
  vec2 seam = abs(fract(board+.5)-.5)*vec2(.25,4.8);\r
  float joint = min(seam.x,seam.y);\r
  float jointWidth = .005 + .55*fwidth(joint);\r
  float gap = (1.-smoothstep(.001,jointWidth,joint))*min(1.,.008/jointWidth);\r
  float nail = distance(seam,vec2(.047,.068));\r
  float bolt = 1.-smoothstep(.004,.009+min(.005,fwidth(nail)),nail);\r
  float bend = field(p*vec2(14.,1.9))-.5;\r
  vec2 timberUV = vec2(p.x+.011*bend+stain,p.y);\r
  float streak = field(timberUV*vec2(129.,3.5));\r
  float grit = field(p*vec2(225.,82.));\r
  float fleck = field(p*vec2(38.,15.));\r
  // Water runs along the timber and catches in the trough of the grain.\r
  float film = field(p*vec2(1.95,1.14))+.18*(fleck-.5)+.15*(.5-streak);\r
  float wet = smoothstep(.26,.69,film+.16*(.5-stain)+.12*gap);\r
  float ring = rain(p)*wet*(1.-smoothstep(3.,14.,distanceToEye));\r
  float grainLight = .44+.43*stain+.51*streak+.25*(grit-.5);\r
  vec2 rough = vec2(streak-.5, fleck-.5+.64*(grit-.5));\r
  rough *= vec2(.023,.083)*(1.07-.85*wet);\r
  rough.y += .026*ring;\r
  rough.y += (stain-.5)*.009;\r
  vec3 light = reflected(rough,vec2(.0018,.004+.011*(1.-wet)+.012*abs(grit-.5)));\r
  float gloss = (.28+.68*wet)*(1.-.69*eye.y);\r
  vec3 color = vec3(.029,.018,.015)*grainLight + vec3(.006,.012,.018)*(.85-.38*wet);\r
  color += light*gloss*(1.01+(grit-.5)*(.76-.4*wet));\r
  float arcade = exp(-.78*abs(p.x+6.5))*smoothstep(-15.,-10.,p.y);\r
  color += vec3(.35,.103,.018)*arcade*(.32+fleck+.31*wet)*grainLight;\r
  color += vec3(.004,.023,.088)*exp(-.16*(p.y+21.))*(.45+wet);\r
  color += vec3(.09,.14,.17)*ring;\r
  color += vec3(.042,.057,.068)*(1.-smoothstep(0.,.011,joint))*wet;\r
  color *= (1.-.92*gap)*(1.-.81*bolt);\r
  color += vec3(.105,.12,.135)*bolt*step(.068,seam.y)*streak;\r
  float margin = min(min(7.-p.x,p.x+12.),min(44.-p.y,p.y+21.));\r
  color *= .41+.59*smoothstep(.01,.44,margin);\r
  return mix(color,vec3(.011,.047,.071),smoothstep(19.,75.,distanceToEye));\r
}\r
#endif\r
\r
void main() {\r
  vec3 eye = cameraPosition-point;\r
  float d = length(eye);\r
  #ifdef SEA\r
    vec3 color = harbor(eye/d,d);\r
  #else\r
    vec3 color = timber(eye/d,d);\r
  #endif\r
  gl_FragColor = vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
`})),Zt,Qt=e((()=>{Zt=`uniform float seconds;\r
uniform float ferry;\r
uniform float ferryMotion;\r
uniform float watchTime;\r
uniform vec4 disturbance;\r
varying vec3 point;\r
varying vec4 clip;\r
varying vec2 slope;\r
\r
void swell(vec2 k, float speed, float height, vec2 p) {\r
  float phase = dot(k,p) - seconds * speed;\r
  float drift = height * sin(phase);\r
  point.y += height * cos(phase);\r
  point.xz -= .65 * normalize(k) * drift;\r
  slope -= k * drift;\r
}\r
\r
void main() {\r
  point = (modelMatrix * vec4(position,1.)).xyz;\r
  vec2 p = point.xz;\r
  slope = vec2(0.);\r
  // Night Float's swells, with a shorter band of chop in the lee of\r
  // the pier. Fade displacement before the grid opens out at the horizon.\r
  float channel = smoothstep(5.,49.,abs(p.y+26.));\r
  float dense = (1.-smoothstep(43.,76.,abs(p.x))) * (1.-smoothstep(77.,93.,abs(p.y+46.)));\r
  swell(vec2(.12,.45),2.13,(.116+.095*channel)*dense,p);\r
  swell(vec2(-.51,.71),2.9,(.087+.048*channel)*dense,p);\r
  swell(vec2(.72,1.17),3.69,.054*dense,p);\r
  swell(vec2(-.63,1.58),4.1,.035*dense,p);\r
\r
  // Displacement and the luminous fringe in the fragment shader travel\r
  // together. Carry momentum away from each disturbance until it subsides.\r
  if(watchTime>=42.07 && watchTime<49.72) {\r
    for(int i=0;i<2;i++){\r
      float age=watchTime-(i==0?42.07:43.72);\r
      if(age<0. || age>6.)continue;\r
      vec2 d=p-(i==0?disturbance.xy:disturbance.zw);\r
      float r=length(d);\r
      float ring=r-1.5-2.35*age;\r
      float impulse=smoothstep(0.,.26,age)*(1.-smoothstep(.53,5.8,age));\r
      float ridge=(i==0?.29:.61)*impulse*exp(-.21*age-.58*ring*ring);\r
      point.y+=ridge;\r
      slope-=1.16*ring*ridge*d/max(.01,r);\r
    }\r
  }\r
\r
  // The boat has a working bow at either end. Start at the foam on that\r
  // bow, let the wave spread clear of the hull and die away astern.\r
  float direction = sign(ferryMotion);\r
  float aft = (p.x-ferry)*direction+42.;\r
  float beam = p.y+100.;\r
  float span = abs(beam)-6.-.26*aft;\r
  float weight = smoothstep(0.,21.,aft)*(1.-smoothstep(91.,175.,aft));\r
  float height = .22 * dense * smoothstep(0.,2.5,abs(ferryMotion)) * weight * exp(-.021*span*span);\r
  point.y += height*cos(1.56*span);\r
  slope -= height*1.56*vec2(-.26*direction,sign(beam))*sin(1.56*span);\r
  clip = projectionMatrix * viewMatrix * vec4(point,1.);\r
  gl_Position = clip;\r
}\r
`}));function $t(e,t){let n=e?128:176,r=t?new a(2,2,e?108:152,e?150:202):new a(2,2,n,n),i=r.getAttribute(`position`);for(let e=0;e<i.count;e++){let n=i.getX(e),r=-i.getY(e);t?i.setXYZ(e,49*n+26*n**3+840*n**25,-2.2,-46+103*r+870*r**35):i.setXYZ(e,23*n+42*n**3+840*n**11,-2.2,11+48*r+29*r**3+840*r**13)}return r}function en(e,t,n,r=!1){let o=new k(1,1);n.addEventListener(`abort`,()=>o.dispose(),{once:!0});let s=new te,c=1.18,l={grain:{value:N()},mirror:{value:o.texture},seconds:{value:0},ferry:{value:K(0)},ferryMotion:{value:0},watchTime:{value:-1},launch:{value:new _},wildlife:{value:[new _,new _,new _]},disturbance:{value:new _},framing:{value:new D(1/c,1)}};function u(t,n){let a=n===`bay`&&r,o=new i({uniforms:l,defines:n===`bay`?{SEA:1}:{},vertexShader:a?Zt:tn,fragmentShader:Yt});a&&(o.defines.CITY_BAY=1);let s=new w(t,o);return s.name=n,e.add(s),s}let d=u(new a(19,65),`deck`);d.rotation.x=-Math.PI/2,d.position.set(-2.5,0,11.5);let f=u($t(t,r),`bay`);f.renderOrder=1;let m=new p,h=new _,g=new _,v=0;function y(e){s.copy(e,!1),s.position.y=2*v-e.position.y,s.rotation.x*=-1,s.zoom/=c,s.updateMatrixWorld(),s.updateProjectionMatrix(),m.setComponents(0,1,0,-v-.004).applyMatrix4(s.matrixWorldInverse),h.set(m.normal.x,m.normal.y,m.normal.z,m.constant),g.set(Math.sign(h.x),Math.sign(h.y),1,1).applyMatrix4(s.projectionMatrixInverse),h.multiplyScalar(2/h.dot(g));let t=s.projectionMatrix.elements;t[2]=h.x,t[6]=h.y,t[10]=h.z+1,t[14]=h.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}function b(e){l.seconds.value=e,l.ferry.value=K(e),r&&(l.ferryMotion.value=K(e-.5)-K(e+.5))}let x=-1/0;function S(n,i,a,c,u=!0){if(l.seconds.value===a&&r||b(a),l.framing.value.y=1/i.aspect,!u)return;if(i.rotation.x>=T.degToRad(i.fov/2)){x=-1/0;return}if(!c&&a>=x&&a-x<.1)return;x=a;let{width:p,height:m}=n.domElement,h=Math.min(.78,(t?640:1024)/Math.max(p,m));o.setSize(Math.max(1,Math.round(p*h)),Math.max(1,Math.round(m*h))),y(i);let g=n.getRenderTarget(),_=e.getObjectByName(`rain`),v=_?.visible,S=d.visible,C=f.visible;_&&(_.visible=!1),d.visible=f.visible=!1;try{n.setRenderTarget(o),n.render(e,s)}finally{n.setRenderTarget(g),d.visible=S,f.visible=C,_&&(_.visible=!!v)}}function C(e,t){return l.watchTime.value=e,v=t,{launch:l.launch.value,wildlife:l.wildlife.value,disturbance:l.disturbance.value}}return Object.assign(S,{update:b,survey:C})}var tn,nn=e((()=>{E(),Ht(),M(),Xt(),Qt(),tn=`
  uniform float seconds;
  varying vec3 point;
  varying vec4 clip;
  #ifdef SEA
    varying vec2 slope;
    // A horizontal orbit sharpens each crest, with a longer trough behind.
    void swell(vec2 k, float speed, float height, vec2 p) {
      float phase = dot(k,p) - seconds * speed;
      float shift = height * sin(phase);
      point.y += height * cos(phase);
      point.xz -= .69 * normalize(k) * shift;
      slope -= k * shift;
    }
  #endif
  void main() {
    point = (modelMatrix * vec4(position,1.)).xyz;
    #ifdef SEA
      vec2 p = point.xz;
      float nearPier = 1. - smoothstep(34.,83.,length(p));
      slope = vec2(0.);
      swell(vec2(.16,.51),2.29,.04+.105*nearPier,p);
      swell(vec2(-.75,.56),3.03,.083*nearPier,p);
      swell(vec2(.91,1.31),3.96,.045*nearPier,p);
      swell(vec2(-1.61,1.77),4.85,.023*nearPier,p);
    #endif
    clip = projectionMatrix * viewMatrix * vec4(point,1.);
    gl_Position = clip;
  }
`})),rn,an=e((()=>{rn=`/world/assets/sunbreak-9XbrSkNT.webp`}));export{Kt as a,Ht as c,Ct as d,wt as f,$e as h,nn as i,At as l,Qe as m,rn as n,Jt as o,Ze as p,en as r,K as s,an as t,jt as u};