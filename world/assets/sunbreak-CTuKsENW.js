import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{n as t,t as n}from"./noise-bSqovjBi.js";import{B as r,Et as i,F as a,Gt as o,It as s,Lt as c,M as l,Qt as u,Tt as d,V as f,Wt as p,Xt as m,Zt as h,_ as g,an as _,b as v,c as y,ct as b,f as x,lt as S,m as ee,nn as C,ot as w,r as T,rn as E,s as D,tn as te,u as O,ut as k,wt as ne,z as A,zt as j}from"./three-C7MuTKpE.js";import{B as M,Dt as re,Et as ie,H as N,J as ae,Mt as oe,R as se,V as ce,W as le,X as ue,jt as de,q as fe,tt as pe,vt as me,yt as he}from"./stock-DMP2Je8E.js";import{n as ge,o as _e}from"./venues-Upx_0pCb.js";import{a as ve,c as P,d as F,f as ye,i as be,l as xe,n as Se,o as I,r as L,t as Ce,u as R}from"./tideline-D2fh3Hb6.js";import{d as z,f as B}from"./entrance-O9NkWdBu.js";import{a as we,i as Te,n as Ee,o as De,r as Oe}from"./ad-light-CVeLIXZT.js";import{n as ke,t as Ae}from"./ParametricGeometry-CVM9-M8E.js";import{a as je,i as Me,n as Ne,o as Pe,r as Fe,s as Ie}from"./tower-lots-7w0NjWEI.js";import{a as Le,i as Re,n as ze,r as Be}from"./plans-DGp85Nou.js";import{H as Ve,U as He}from"./signal-m2jPFAUX.js";import{d as Ue,f as We,i as Ge,p as Ke,r as qe,u as Je}from"./opening-DSmV5Pub.js";function Ye(e,n,a){let o=[],s=[];function c(e,t,n,r,i){for(let a=0;a<14;a++)o.push(e,t,n),s.push((a+.5)/14,r,+!!i,a*2.4+n)}for(let{x:e,y:t,z:n}of a)c(e,t,n,12,!0);for(let e of Xe)c(-10.97,10.06,e,6.8+Math.sin(e),!0);for(let{x:e,z:t,cool:n}of Ze)c(e,.055,t,2.7+.33*Math.cos(t),n);let l=new i,u=new r;u.setIndex(l.index),u.setAttribute(`position`,l.getAttribute(`position`)),u.setAttribute(`origin`,new A(new Float32Array(o),3)),u.setAttribute(`profile`,new A(new Float32Array(s),4)),u.instanceCount=o.length/3,u.boundingSphere=new D().setFromArray(o).expandByScalar(18).getBoundingSphere(new p);let d=new j({transparent:!0,depthWrite:!1,uniforms:{seconds:n,grain:{value:t()}},vertexShader:`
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
    `}),f=new S(u,d);f.name=`Pier steam`,e.add(f)}var Xe,Ze,Qe=e((()=>{T(),n(),Xe=[-9,2,10,14,26,35],Ze=[{x:-5.97,z:-9.8,cool:!1},{x:-5.97,z:3.48,cool:!0},{x:-5.97,z:16.2,cool:!1},{x:-5.97,z:24.85,cool:!0},{x:-5.97,z:33.7,cool:!1}]})),$e,et=e((()=>{$e=`varying vec2 st;
uniform float seconds;
uniform sampler2D artwork;

void main(){
  vec3 rgb=texture2D(artwork,st).rgb;
  float t=mod(seconds,16.);
  float daylight=1.-smoothstep(14.35,15.,t);
  float column=st.x-.28*st.y;
  float warmth=1.-smoothstep(.02,.25,abs(column-.12-.021*t));
  float rim=1.-smoothstep(.68,.96,length((st-vec2(.49,.53))*vec2(1.86,2.02)));
  float seam=abs(fract(st.x*15.)-.5);
  float mullion=smoothstep(.466,.499,seam)*max(0.,1.-fwidth(st.x)*24.);
  float rows=st.y*119.;
  float scan=.07*(1.-smoothstep(.22,.58,fwidth(rows)))*sin(rows*6.283+seconds*2.);
  vec3 light=rgb*(rgb+.11)*vec3(1.63,1.52,1.46);
  light+=rgb*vec3(.63,.235,.06)*warmth*daylight;
  float visibility=smoothstep(.008,.29,rgb.r)*rim;
  gl_FragColor=vec4(light*(1.+scan-.36*mullion),visibility*(.49+.45*daylight));
}
`})),tt,nt=e((()=>{tt=`uniform float seconds;
varying vec2 st;

float filament(float d,float radius){
  return 1.-smoothstep(radius,radius+max(.002,fwidth(d)),abs(d));
}

void main(){
  vec2 p=mat2(.963,.27,-.27,.963)*st;
  p.x*=1.22;
  float edge=length(p*vec2(1.05,1.));
  // Bend a set of broken loops around a tilted arch. Vary both spacing
  // and the breaks so they remain distinct when seen from the wheel.
  vec2 q=p-vec2(.04,.06);
  q.x+=.066*cos(4.4*p.y)+.14*p.y;
  q.y+=.06*sin(p.x*4.6)+.031*cos(7.*p.y);
  float spine=clamp(q.y,-.22,.13);
  vec2 curl=q-vec2(.088*spine,spine);
  float r=length(curl)+.014*sin(q.x*17.+q.y*5.);
  float a=atan(q.y,q.x);
  float groove=r*72.;
  float ring=floor(groove/6.283+.5);
  float cut=cos(ring*2.39+a*2.6);
  float detail=smoothstep(-.999,-.91,cut)*smoothstep(.018,.065,r);
  detail*=smoothstep(-.68,-.41,p.y+.18*cos(ring*3.62));
  float ridge=.5+.5*cos(groove);
  float lines=mix(.48,smoothstep(.26,.81,ridge),1.-smoothstep(.029,.08,fwidth(r)));
  float front=.77*sin(seconds*.8+.4);
  float scan=exp(-13.*abs(st.y-front));
  float band=filament(st.y-front,.009)*(1.-smoothstep(.81,.99,abs(st.x)));
  float opacity=lines*(.025+.975*detail)*(1.-smoothstep(.68,.89,edge));
  vec3 color=mix(vec3(.021,.53,1.),vec3(.2,1.,.92),smoothstep(-.72,.46,st.y+scan));
  gl_FragColor=vec4(color+band+.34*scan,clamp(.94*opacity+.68*band,0.,1.));
}
`}));function rt(e,t,n){e.name=`Sunbreak · weather service`;let r=new a,o=new z;r.position.set(0,1,.46),e.add(r);for(let e of[11.35,11.6])o.shape(new m(e,.064,4,68,Math.PI),0xff651a,0,0,0);for(let e of[-1,1]){o.box(0xff5726,11.62*e,-4,.04,.13,8,.12);for(let t=0;t<3;t++)o.box(0xe6391f,11.62*e,-8.5-t*.65,.05,.19,.35,.11)}Oe(r,o,t,.16);let s=new f(new y(.78,3.35,.38),new k({fog:!1}),15);s.name=`Sunbreak · complimentary seconds`;let c=new b;for(let e=0;e<15;e++){let t=(e-7)*Math.PI/15;s.setMatrixAt(e,c.makeRotationZ(t).setPosition(-Math.sin(t)*14,Math.cos(t)*14,.3))}r.add(s);let l=new i(29.6,44.4,38,52),u=l.getAttribute(`position`);for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getY(e),r=Math.max(0,1-((t+.85)/11.7)**2-((n-2.5)/11.8)**2),i=Math.exp(-(((t+7.8)/1.65)**2+((n-2.9)/2.2)**2)),a=Math.exp(-(((t+.5)/5.3)**2+((n+7)/5.8)**2));u.setZ(e,.94+r*2.65+i*1.38+a*.98)}let d=new S(l,new j({transparent:!0,depthWrite:!1,uniforms:{artwork:{value:n},seconds:t},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:$e}));d.name=`Sunbreak · first light`,d.renderOrder=2,e.add(d),Ee(e,35,0xe53018,.18),De(e,`SUNBREAK`,30.4,-13.8,1.25);let p=new g(0xff9431),h=new g(8070156),_=-1;return e=>{let t=15-Math.floor(e%16);if(t!==_){_=t;for(let e=0;e<15;e++)s.setColorAt(e,e<t?p:h);s.instanceColor.needsUpdate=!0}}}function it(e,t){e.name=`Civis · identity`;let n=new z,r=2743544;for(let e of[-1,1])for(let t of[-1,1])n.box(r,e*6.34,t*6.47,.41,2.22,.14,.19),n.box(r,e*7.4,t*5.41,.41,.14,2.23,.19),n.box(6525695,e*7.4,t*3.89,.41,.14,.36,.15);Oe(e,n,t,.15),Ee(e,21,1554423,.18);let a=new S(new i(14.7,14.7,30,30),new j({transparent:!0,depthWrite:!1,uniforms:{seconds:t},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv*2.-1.;
        vec3 p=position;
        p.z+=2.15*max(0.,1.-dot(st,st));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:tt}));a.position.z=.6,a.renderOrder=1,a.name=`Civis · scan`,e.add(a),De(e,`CIVIS`,19.98,-8.75,.54)}function at(e,t){e.name=`Helix · family planning`;let n=new z,r=new a;r.position.set(0,.57,6.43),r.rotation.z=-.46,e.add(r);let i=e=>e*Math.PI*3.15;for(let e of[-1,1]){let t=Array.from({length:52},(t,n)=>{let r=n/51;return new C(e*3.97*Math.cos(i(r)),(r-.5)*21.1,e*3.97*Math.sin(i(r)))}),r=new ee(t);n.shape(new h(r,90,.44,8,!1),e>0?4810751:0xd35bff,0,0,0);for(let t of[1,1.13])n.shape(new h(r,90,.105,5,!1),e>0?8775679:0xff9cbc,0,0,0,t,1,t)}for(let e=0;e<28;e++){let t=e/27,r=(t-.5)*21.1,a=new v(.124,.124,7.68,8).rotateZ(Math.PI/2).rotateY(-i(t));n.shape(a,e%3?5938175:0xa6deff,0,r,0);for(let e of[-1,1]){let a=i(t);n.dot(e===1?0xa4daff:0xf0adff,e*4*Math.cos(a),r,e*4*Math.sin(a),.49,.49,.49)}}let o=Oe(r,n,t,.16);return o.name=`Helix · selection`,De(e,`HELIX`,28.4,-14.41,.68),e=>{o.rotation.y=.39*e}}var ot=e((()=>{T(),B(),we(),Te(),et(),nt()})),st,ct=e((()=>{st=`uniform float seconds;
varying vec4 ink;
varying vec2 p;

float line(float d,float size) {
  float aa=max(.005,fwidth(d));
  return 1.-smoothstep(size,size+aa,abs(d));
}

void main(){
  float t=seconds*.61;
  float r=length(p);
  float angle=atan(p.y,p.x);
  float rim=line(r-.73,.017);
  float rays=pow(.5+.5*cos(angle*12.-t),10.);
  float halo=exp(-2.*r*r);
  float glyph;
  if(ink.w<.5){
    // A tide dial with a sweeping hand and three wave crests.
    float water=p.y-.115*sin(p.x*6.+t*2.);
    float swell=line(water,.036)+line(water+.23,.021)+line(water-.23,.021);
    glyph=rim+.76*swell*(1.-smoothstep(.43,.63,r));
    glyph+=line(r-.85,.08)*rays;
  }else if(ink.w<1.5){
    // Nested chevrons climbing a vertical transit sign.
    float v=p.y+.54*abs(p.x);
    float pass=.5+.5*sin(v*4.-t*2.);
    glyph=(line(v-.9,.08)+line(v-.23,.08)+line(v+.44,.08))*(.55+.53*pass);
    glyph+=line(abs(p.x)-.82,.023)*(1.-smoothstep(1.,1.38,abs(p.y)));
  }else{
    // Radiating petals around the disk of a neon sun.
    float ray=.52+.17*sin(7.*angle+t);
    glyph=1.-smoothstep(.25,.32,r)+line(r-ray,.033)+rim*.61;
  }
  float border=abs(p.y);
  glyph+=line(border-1.23,.028)*(1.-smoothstep(.51,.84,abs(p.x)));
  glyph+=line(border-1.45,.06)*rays;
  float falloff=(1.-smoothstep(.86,1.,abs(p.x)))*(1.-smoothstep(1.5,1.8,border));
  vec3 color=ink.rgb*(.62*halo+.9*glyph)+vec3(.25,.25,.3)*glyph*glyph;
  gl_FragColor=vec4(color,falloff*(.87+.09*sin(p.y*14.-t*3.)));
}
`}));function lt(e,t){let n=[];for(let e=0;e<3;e++){let t=9-e*2;for(let r=0;r<t;r++){let i=2*Math.PI*(r/t+.043*e);n.push(new Ae((t,n,r)=>{let a=(10.6-2.6*e)*t,o=(n*2-1)*Math.sin(t*2.96)**.64*(3.15-e*.44),s=1.6+e*1.36+2.7*t+o**2*.18+Math.sin(3*t);r.set(Math.cos(i)*a-Math.sin(i)*o,Math.sin(i)*a+Math.cos(i)*o,s)},16,8))}}let r=new S(Ie(n),new j({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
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
      }`}));r.name=`Puget Blooms petals`,e.add(r)}function ut(e,t){let n=[],r=[[4,72,0,4847359],[6,46,1,0xff962e],[8,85,2,0xff4687],[10,52,0,5362175],[-4,65,2,0xfe4974],[-6,87,0,8360703],[-8,44,1,4521900],[-10,75,2,0xffae3f]];function a(e,t,a,o,s){let c=r.find(([t])=>t===e);if(!c)return s;let[,u,d,f]=c,p=Math.sign(e),m=t-p*o/2,h=new i(2,2,12,1),_=h.getAttribute(`position`),v=new g(f),y=[];for(let e=0;e<_.count;e++){let t=p*_.getX(e),n=_.getY(e),r=Math.min(1,Math.max(0,.5+1.5*t)),i=Math.max(0,-t-1/3)*18+3-4.5*Math.sin(r*Math.PI/2),o=Math.max(0,t-1/3)*18+3-4.5*Math.cos(r*Math.PI/2);_.setXYZ(e,m+p*i,u-22+20*n,a+o),y.push(v.r,v.g,v.b,d)}return h.setAttribute(`dye`,new l(y,4)),n.push(h),u}function o(){let r=new S(Ie(n),new j({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:t},vertexShader:`
        attribute vec4 dye;
        varying vec4 ink;
        varying vec2 p;
        void main(){
          ink=dye;
          p=(uv*2.-1.)*vec2(1.,1.8);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:st}));r.name=`Outer waterfront lights`,e.add(r)}return{mount:a,finish:o}}var dt=e((()=>{T(),ke(),Pe(),ct()})),ft,pt=e((()=>{ft=`uniform float seconds;
varying vec3 local;
varying float facing;
#ifdef PLANET
uniform sampler2D grain;

float gas(vec2 p) {
  return texture2D(grain,p/256.).r;
}
#endif

void main(){
  vec3 gold=vec3(1.,.72,.32);
  vec3 fire=vec3(1.,.12,.06);
#ifdef PLANET
  // A rotating atmosphere, with jet streams at different latitudes.
  vec3 n=normalize(local);
  vec2 flow=vec2(atan(n.x,n.z)*3.-seconds*.49,n.y*14.);
  flow.x+=sin(n.y*11.+.2*seconds);
  float curl=gas(flow*.56);
  float storm=gas(flow+curl)+.36*gas(3.*flow+curl);
  float bands=sin(n.y*39.+storm*3.);
  float light=smoothstep(-.74,.91,dot(n,vec3(-.86,.45,.28)));
  vec3 vapor=mix(fire,gold,smoothstep(.38,1.,storm+.17*bands));
  vec3 color=mix(vec3(.55,.04,.31),vapor,light);
  float rim=pow(1.-abs(clamp(facing,-1.,1.)),2.);
  float scan=local.y*2.5+seconds*.71;
  float lines=cos(6.283*scan)*(1.-smoothstep(.2,.55,fwidth(scan)));
  gl_FragColor=vec4(color*(.84+.12*lines)+rim*vec3(1.,.75,.52),.76+.24*rim);
#else
  // Thin, broken rings with a bright travelling head.
  float r=length(local.xy);
  float arc=atan(local.y,local.x);
  float sweep=pow(.5+.5*cos(arc-seconds*.63),14.);
  float falloff=1.-smoothstep(1.2,3.,abs(r-12.));
  float line=abs(r-12.);
  float filament=1.-smoothstep(.07,.14+fwidth(r),line);
  float dust=.32+.42*sin(r*15.)+.16*sin(arc*100.);
  float aura=exp(-2.1*line)+.55*exp(-3.*abs(line-1.47));
  gl_FragColor=vec4(mix(gold,vec3(1.,.95,.85),sweep),falloff*(filament+aura*(.74+.25*dust)+.76*sweep));
#endif
}
`}));function mt(e,t,n,r,a,o){let s=document.createElement(`canvas`);s.width=1024,s.height=320;let l=s.getContext(`2d`);l.textAlign=`center`,l.shadowBlur=32,l.shadowColor=r,l.fillStyle=r,l.font=`900 154px Arial, sans-serif`,l.fillText(t,512,168,905),l.fillStyle=`#fff5ea`,l.font=`bold 60px monospace`,l.fillText(n,512,252,912);let u=new x(s);u.colorSpace=c;let d=new S(new i(o,o*320/1024),new k({map:u,transparent:!0,depthWrite:!1,blending:2,fog:!1}));d.position.set(0,a,.34),e.add(d)}function ht(e,n){e.name=`Offworld passage`;let r=t(),i=e=>new j({transparent:!0,depthWrite:e,blending:e?1:2,side:e?0:2,forceSinglePass:!0,uniforms:{seconds:n,grain:{value:r}},defines:e?{PLANET:1}:{},vertexShader:`
      varying vec3 local;
      varying float facing;
      void main(){
        local=position;
        vec4 p=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*normal),normalize(-p.xyz));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:ft}),c=new S(new o(8.9,56,36),i(!0)),l=new S(new s(9,15,100),i(!1));l.renderOrder=1;let u=new a;u.position.z=8.3,u.scale.set(.92,.92,.54),u.rotation.z=.36,l.rotation.x=1.34,u.add(c,l),e.add(u),mt(e,`OFFWORLD`,`F R E E   P A S S A G E`,`#ff7851`,-15,31);let d=new z;for(let e of[9.8,10.4])d.shape(new m(e,.095,4,64),0xff733e,0,0,.25);for(let e=0;e<48;e++){let t=Math.PI*e/24;d.box(0xffbe8a,11.3*Math.sin(t),11.3*Math.cos(t),.25,.14,e%4?.39:1,.15,-t)}return d.mesh(e,!0),gt(e,32,0xff5023),e=>{l.rotation.x=1.34+.11*Math.sin(e*.24)}}function gt(e,t,n){let r=new S(new i(t,t),new j({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:new g(n)}},vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,.47*(1.-smoothstep(.09,1.,dot(p,p))));
      }`}));r.position.z=.18,e.add(r)}function _t(e,t,n){let r=ut(e,t),i=[Re(e,t,`SOMNA`)];function o(o,s,c,l,u,d){function f(t,n=1){let r=new a;return r.position.set(c,t,l),r.rotation.y=Math.PI,r.scale.setScalar(n),e.add(r),r}if(o===0&&Math.abs(s)===2){let e=s>0,n=f(e?49:54);e&&(n.name=`Puget Blooms`);let r=e?0xff2471:4801509;gt(n,29,r);let a=new z;e&&a.shape(new m(10.9,.12,5,72),r,0,0,.34);for(let e of[-1,1])a.box(r,e*13,-1,.36,.19,30,.12);return a.mesh(n,!0),e?(lt(n,t),mt(n,`BLOOMS`,`P U G E T   S O U N D`,`#ff4c8a`,-15.4,24)):i.push(at(n,t)),{w:30,h:e?67:72}}if(o===1&&s===0){let e=f(46,1.27);return i.push(rt(e,t,n)),{w:36,h:77}}if(o===0&&s===1)return i.push(ht(f(34),t)),{w:33,h:57};if(o===0&&s===-1){let e=f(27,1.55);return e.position.z-=.65,it(e,t),{w:32,h:44}}if(o===1&&Math.abs(s)===2){let e=f(55),t=s>0;e.name=t?`Luna Hotel`:`Tideline Ferries`;let n=t?`#ff4579`:`#69e5ff`,r=new a;r.rotation.z=t?-Math.PI/2:Math.PI/2,e.add(r),mt(r,t?`LUNA`:`TIDELINE`,t?`H O T E L`:`F E R R I E S`,n,0,38);let i=new z;for(let e of[-1,1])for(let n=-6;n<=6;n++)i.box(t?0xff3075:5692927,e*6.5,n*2.86,.33,.19,2.58,.12);i.mesh(e,!0);let o=new a;return o.scale.y=2.8,e.add(o),gt(o,16,t?0xfc2367:2075903),{w:u,h:Math.max(d,83)}}return{w:u,h:o===0?r.mount(s,c,l,u,d):d}}return{tower:o,finish:r.finish,update(e,t){for(let n of i)n(e,t)}}}var vt=e((()=>{T(),ot(),dt(),Le(),B(),n(),pt()}));function yt(e){return Math.floor(e/2)*256}function bt(){let e=document.createElement(`canvas`);e.width=1024,e.height=1792;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`,me.forEach((e,n)=>{t.save(),t.translate(n%2*512,yt(n)),Ke(t,e,512,84,ze[n][2]/ze[n][3]),t.translate(0,84),Je(t,e,512,172),t.restore()});let n=new x(e);return n.colorSpace=c,n.anisotropy=4,n}function xt(e,t,n,r){let i=le(e,`Hillclimb`,r),a=t.box.bind(t),o=n.box.bind(n),s=[],c=[],u=[],d=1779504,f=0xb0744a,p=4609124;function m(e,t,n,r,i,a,o,l=!1){let d=s.length/3;for(let u of[-.5,.5])for(let d of[-.5,.5])s.push(t+a*d*Math.cos(i),n+o*u,r-a*d*Math.sin(i)),c.push((e%2*512+256+506*d)/1024,1-(yt(e)+(l?42-79*u:170-166*u))/1792);u.push(d,d+1,d+3,d,d+3,d+2)}for(let e of[-1,1]){let t=e>0?[2,4,3,0,11,5,13]:[7,1,6,8,12,10,9];for(let n=0;n<7;n++){let r=t[n],s=Number.parseInt(me[r].hue.slice(1),16),c=57.5+7*n,l=[0,2,4,4,5.4,7,8][n],[u,h,g,_]=ze[r],v=-e*ue,y=l+[4.93,5.3,4.76,5.17,4.85,5.6,4.98][n],b=[6499875,9326897,7815729,3756628][r%4];if(a(d,e*14.34,y/2,c,4.81,y,6.994),a(p,e*13.435,y+.12,c,6.738,.209,7),a(d,e*10.53,l+3.68,c,1.975,1.1,6.98),m(r,e*11.876,l+1.61,c,v,6.54,3.131),m(r,e*9.5,l+3.65,c,v,g,_,!0),i.bay(e*9.95,l,c,v,[.23,.12,.61,.05,.3,.75,.56][r%7],e=>{if(Ge(e,me[r],6.89,1.95,u,h,r),l>0){e.brick.box(b,0,-l/2,-.981,6.991,l,2.11);for(let t of[-1,1]){let n=t*2.18;e.metal.box(se,n,-1.142,.081,1.492,.758,.089);for(let t=0;t<6;t++)e.metal.box(p,n,-.875-.1*t,.162,1.332,.041,.129,0,.24);e.wood.box(pe,t*3.265,-l*.5,.124,.252,l,.25),e.metal.shape(N,M,t*3.019,-l*.5,.242,.065,l,.065)}}let t=y-l;e.brick.box(b,0,(t+4.18)/2,-.82,6.98,t-4.18,2.19),e.wood.box(u===`books`?ce:pe,0,3.64,.299,6.97,1.062,.191),e.metal.box(se,0,3.65,.409,g+.166,_+.139,.058),e.metal.box(M,0,4.226,.344,6.92,.112,.37);for(let t of[-1,1])e.metal.box(M,t*(g/2+.12),3.66,.424,.041,_,.12);if(r%3==0)for(let n=-7;n<=7;n++)e.wood.box(ce,n*.431,t-.154,.292,.166,.26,.194);else{let n=r%4==1?4:7;for(let i=-Math.floor(n/2);i<Math.ceil(n/2);i++){let a=(i+(n===4?.5:0))*5.73/n,o=5.1/n,c=r%2?.368:.296;e.wood.box(ae,a,t-.356,.296,o,c,.136),e.light.box((i+r)%3?2901329:s,a,t-.356,.37,o-.077,c-.082,.012),e.metal.box(se,a,t-.356,.391,.05,c,.042)}}if(r%4==1)e.brick.box(b,1.99,t+.92,-.655,.614,1.827,.643),e.metal.box(ae,1.99,t+1.91,-.655,.817,.16,.77);else if(r%4==2)for(let n of[-1,1])e.metal.shape(N,M,n*1.297,t+.672,-.929,.219,1.02,.219)}),n>0){a(p,e*9.66,l-.074,c,1.26,.188,6.98),a(f,e*9.09,l+.889,c,.079,.066,6.93),a(d,e*9.09,l+.46,c,.049,.045,6.93);for(let t=-3;t<=3;t++)a(d,e*9.09,l+.447,c+t*1.14,.047,.912,.046);for(let t of[-1,1])a(d,e*9.63,l+.889,c+t*3.42,1.1,.066,.078),a(p,e*9.99,l*.5,c+2.92*t,.071,l,.085),a(d,e*9.67,l-.605,c+t*2.789,.865,.915,.203);o(s,e*9.26,l-.19,c,.105,.062,4.72);for(let t=0;t<4;t++)a(p,e*10.06,l-.5-t*.186,c,.369,.05,4.05)}if(a(d,9.59*e,l+3.84,c+3.27,.98,.09,.12),a(d,9.14*e,l+3.53,c+3.27,.097,.64,.096),a(f,9.14*e,l+3.17,c+3.27,.275,.126,.31),o(0xffce8c,9.14*e,l+2.954,c+3.27,.179,.318,.195),a(d,9.14*e,l+2.78,c+3.27,.221,.057,.251),n===0){a(d,e*13.46,2,54.08,6.753,4,.176),m(r,e*13.46,1.81,53.968,Math.PI,5.83,2.68),i.bay(e*13.46,0,53.888,Math.PI,.25,e=>{e.window(0,1.81,.106,5.86,2.644);for(let t of[-2.17,0,2.17])e.pendant(t,2.595,.025,.177,M);e.brick.box(b,0,.216,0,6.8,.43,.28)}),a(d,13.46*e,3.71,53.75,6.27,1.24,.59),m(r,13.46*e,3.71,53.44,Math.PI,5.95,1.02,!0),o(s,13.46*e,3.03,53.55,6.13,.056,.17);for(let t=-3;t<=3;t++)a(d,13.46*e+t*.976,1.6,53.924,.086,3.14,.131);a(f,13.46*e,1.34,53.88,6.07,.076,.119)}}}i.finish();let h=new O;h.setAttribute(`position`,new l(s,3)),h.setAttribute(`uv`,new l(c,2)),h.setIndex(u);let g=new S(h,new k({map:bt()}));g.name=`Hillclimb shop windows`,e.add(g)}function St(e,t,n){let a=new u(0);Me(e,a);let o=[],s=_t(e,a,t),l=new f(new y,je(e,a),1600),d=[],p=new b,m=new g,h=0,_=57,v=()=>(_=Math.imul(_,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<7;e++)for(let t=-10;t<=10;t++){let n=e===0&&Math.abs(t)===1?4*t:0,r=e===0&&t===-2?68:78,i=t*39+v()*6-n,a=r+e*42+v()*8,c=19+v()*16,u=21+v()*14,f=12+e*11+(e>0?110:20)*v()**2,{w:g,h:_}=s.tower(e,t,i,a-u/2,c,f),y=v(),b=v();function x(n,r,o,s,c,u=0,f=0){function g(){l.setMatrixAt(h,p.makeScale(r,o,s).setPosition(i+u,n,a+f)),l.setColorAt(h++,m.setRGB(c,y,b))}t>=3&&t<=6&&e>=1&&e<=4?d.push(g):g()}if(e===0&&t===0)for(let e of[-1,1]){let t=14.51*e,n=_+e*1.4;x(n*.5,5.06,n,u,0,t-i),x(n+.2,5.31,.42,u+.11,1,t-i),x(n+1.35,4.03,2.41,u*.56,.5,t-i),x(n*.5,.22,n,u+.34,1,t-i-e*2.36),o.push(new C(t,n+3.5,a-u*.36))}else{if(e===0&&Math.abs(t)===2)for(let e of[-1,1])o.push(new C(i+g*.36*e,_+3.5,a-u*.34));if(e>1||e===1&&Math.abs(t)>2)Ne(x,g,_,u,b);else{if(e===1&&t===0){x((_+13.5)/2,g,_-13.5,u,0);for(let e of[-1,1]){let t=g/2+e*i-2.15;x(6.75,t,13.5,u,0,e*(2.15+t/2)-i)}}else x(_*.5,g,_,u,0);x(_+.2,g+.1,.42,u+.1,1),x(_+2,g*.54,3.7,u*.62,.5),t%3==0&&(x(_+6,.21,10,.21,.5),x(_+11,.69,.69,.69,1));for(let e of[-1,1])x(_*.73,.28,_*.54,u+.32,1,e*g*.48)}}}s.finish();let ee=h;for(let e of d)e();l.count=h,l.name=`Downtown waterfront`,e.add(l);let w=new z,T=new z,E=2505802;for(let{x:e,y:t,z:n}of o){w.tube(E,e,t-1.7,n,.95,3.4);for(let r of[-.25,-1.05])T.tube(0xff945f,e,t+r,n,.99,.14)}Ye(e,a,o),xt(e,w,T,n),w.box(E,-2.5,-.33,11.5,19,.65,65),w.box(1517109,0,-2.005,222,840,4,356);for(let e=-190;e<=190;e+=5)Math.abs(e)<9||(w.box(E,e,1.54,45,.13,3.2,.13),T.box(0xffb065,e,3.21,45,.4,.22,.4));for(let e=0;e<=13;e++)for(let t of[-11.8,6.8])w.tube(E,t,-2.08,-20.5+e*4.9,.29,3.48),w.tube(0xc9764a,t,-.87,-20.5+e*4.9,.317,.15);for(let e=-11;e<=6;e+=2)w.tube(E,e,-2.1,-20.71,.24,3.6);w.box(E,0,-.09,-22.21,3.76,.23,2.56);for(let e of[-1,1]){for(let t=0;t<4;t++)w.tube(E,e*1.78,.56,-20.95-t*.79,.06,1.12);T.box(0xff9a64,e*1.78,1.13,-22.12,.09,.056,2.52),w.box(E,e*1.67,1.57,-20.73,.2,3.14,.21),T.box(F,e*1.67,1.74,-20.6,.065,2.45,.042);for(let t=0;t<6;t++)T.box(0xffc88a,e*1.41,.018,-21.19-t*.403,.27,.012,.07)}w.box(E,0,3.1,-20.73,3.73,.66,.26);let D=document.createElement(`canvas`);D.width=1024,D.height=192;let te=D.getContext(`2d`);_e(te);let O=new x(D);O.colorSpace=c;let ne=new S(new i(3.63,.66),new k({map:O}));ne.position.set(0,3.1,-20.58),e.add(ne),re(w.mesh(e).material,`metal`),T.mesh(e,!0);let M=new r,ie=new i;M.setIndex(ie.index),M.setAttribute(`position`,ie.getAttribute(`position`)),M.setAttribute(`seed`,new A(Float32Array.from({length:25600},v),4)),M.instanceCount=6400;let N=new S(M,new j({uniforms:{seconds:a,aboard:{value:!1},uGlow:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:oe+`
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
    `}));return N.name=`rain`,N.frustumCulled=!1,e.add(N),(e,t,n,r=!1)=>{l.count=r?ee:h,s.update(e,n),a.value=e,N.material.uniforms.aboard.value=t}}var Ct=e((()=>{T(),ge(),de(),ie(),xe(),Qe(),vt(),B(),Fe(),he(),We(),Ue(),fe(),Be(),qe()}));function V(e,t,n,r,i,a=i){let o=n.clone().lerp(r,.5),s=r.clone().sub(n);e.box(t,o.x,o.y,o.z,i,s.length()+.035,a,Math.atan2(-s.x,s.y))}function wt(e){let t=[],n=[],r=[],i=new O,a=new j({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:{value:0}},vertexShader:`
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
      }`}),o=new S(i,a);return o.name=`Wheel light ribbons`,e.add(o),{strip(e,i,a,o,s){let c=new C(e.y-i.y,i.x-e.x,0).normalize().multiplyScalar(a),l=new g(o);for(let a of[0,1,2,2,1,3]){let o=a%2?1:-1,u=(a<2?e:i).clone().addScaledVector(c,o);t.push(u.x,u.y,u.z),n.push(o,s),r.push(l.r,l.g,l.b)}},finish(){return i.setAttribute(`position`,new l(t,3)),i.setAttribute(`info`,new l(n,2)),i.setAttribute(`tint`,new l(r,3)),e=>a.uniforms.seconds.value=e}}}function Tt(e){let t=new a;t.name=`Great Wheel rotor`,t.position.copy(L),e.add(t);let n=new z,r=new z,i=wt(t),o=(e,t,n)=>{let r=W*e/42;return new C(t*Math.sin(r),-t*Math.cos(r),n)};for(let e=0;e<42;e++){let t=W*e/42,a=o(e,I,0);n.tube(U,a.x,a.y,0,.095,3.76,0,Math.PI/2);for(let a of[-1,1]){let s=a*1.74,c=o(e,I,s),l=o(e+1,I,s),u=o(e+.5,I-.44,s);V(n,H,c,l,.19),V(n,H,c,u,.09),V(n,H,l,u,.09),V(n,H,u,o(e+1.5,I-.44,s),.11),V(n,H,o(e+.76,1.54,s),u,.095),V(n,H,o(e+.24,1.54,s),u,.095);let d=s+a*.13;i.strip(o(e,I,d),o(e+1,I,d),1.12,F,t),e%2==0&&i.strip(o(e+.5,1.4,d),o(e+.5,I-.44,d),.56,ye(e),t),r.dot(R,c.x,c.y,s+.16*a,.27,.27,.18);for(let t=1;t<7;t++){let n=o(e+t/7,I-.42,d);r.box(t%3==0?R:F,n.x,n.y,n.z,.084,.084,.07)}}}for(let e of[-1,1])n.tube(U,0,0,1.64*e,1.96,.5,0,Math.PI/2),r.tube(F,0,0,1.91*e,1.78,.12,0,Math.PI/2);n.mesh(t),r.mesh(t,!0);let s=i.finish();return(e,n)=>{t.rotation.z=e,s(n)}}function Et(e){let t=new a;t.position.copy(L),e.add(t);let n=new z,r=new z,i=wt(t);n.tube(H,0,0,0,.91,8.6,0,Math.PI/2);for(let e of[-1,1]){let t=e*3.7;for(let r of[-1,1]){let a=r*11.85;n.box(U,a,-L.y-1.55,t,4.45,3.7,5.65),n.box(H,a,-L.y+.2,t,3.9,.38,4.2),n.box(U,a,-L.y+.59,t,2.3,.43,2.4);let o=new C(a,-L.y+.65,t),s=new C(0,0,t);V(n,H,o,s,1.08,1.12);for(let t of[-.41,.41]){let n=new C(t,0,e*.58);i.strip(o.clone().add(n),s.clone().add(n),.68,t*r<0?P:F,0)}}n.tube(U,0,0,t,1.7,1.24,0,Math.PI/2);for(let[n,i,a]of[[1.61,.68,F],[1.42,.76,U],[1.25,.84,P],[1.15,.91,R]])r.tube(a,0,0,t+i*e,n,.1,0,Math.PI/2)}return n.mesh(t),r.mesh(t,!0).name=`Great Wheel · hub`,i.finish()}function Dt(e){let t=new z,n=new z,r=new z;t.soft(U,0,-2.59,0,2.64,.21,2.89),t.soft(H,0,-2.45,0,2.52,.09,2.8),t.soft(U,0,-.22,0,2.63,.21,2.94),t.tube(H,0,-.08,0,.17,3.05,0,Math.PI/2),n.box(0xffd6a2,0,-.35,0,.53,.035,1.32);for(let e of[-1,1]){t.box(4204091,e*.94,-2.17,0,.53,.47,2.5),t.soft(9777989,e*.94,-1.9,0,.54,.11,2.5),t.box(U,e*1.24,-1.88,0,.085,1.06,2.78),t.box(0xefaa73,e*1.18,-1.32,0,.06,.047,2.68),r.box(7593194,e*1.24,-.83,0,.02,1,2.71),n.box(F,e*1.306,-2.55,0,.04,.078,2.83);for(let n of[-1,1])t.box(H,e*1.21,-1.27,n*1.35,.082,2.32,.095),t.box(U,e*1.18,-1.27,n*1.3,.058,2.32,.055);t.box(U,0,-2.26,e*1.36,2.44,.35,.065),t.box(0xb96f4b,0,-2.085,e*1.36,2.42,.039,.077),r.box(7396588,0,-1.2,e*1.36,2.41,1.76,.02),n.box(F,0,-2.55,e*1.43,2.6,.102,.041),n.box(P,0,-.23,e*1.48,2.54,.052,.03),n.box(R,0,-2.53,e*1.46,1.6,.038,.02)}let i=[t,n,r].map((t,n)=>{let r=t.mesh(new a,n!==0);n===2&&(r.material.transparent=!0,r.material.opacity=.045,r.material.depthWrite=!1);let i=new f(r.geometry,r.material,42);return i.name=[`Gondolas`,`Cabin lights`,`Windows`][n],i.frustumCulled=!1,e.add(i),i}),o=new C,s=new b;return e=>{for(let t=0;t<42;t++){be(e+W*t/42,o),s.makeScale(.9,1,1).setPosition(o);for(let e of i)e.setMatrixAt(t,s)}for(let e of i)e.instanceMatrix.needsUpdate=!0}}function Ot(e){let t=Tt(e),n=Dt(e),r=Et(e);return(e,i)=>{t(e,i),n(e),r(i)}}var H,U,W,kt=e((()=>{T(),B(),ve(),xe(),H=7703713,U=1124410,W=Math.PI*2}));function At(e){let t=[[27,9.1,9.75],[33,8.6,9.65],[38,6.9,8.85],[40.8,5.9,7.9],[42,5.2,6.5]],n=t.map(([e,t,n])=>[-e,t,n]).reverse().concat(t);function r(t,r,i,a){let o=[],s=[];for(let[e,[a,c,l]]of n.entries()){let n=e=>w.lerp(c,l,e/2.48)+i,u=e=>a-Math.sign(a)*Math.max(0,Math.abs(a)-37)*(2.48-e)*.16;for(let[e,i]of[[t,-1],[t,1],[r,1],[r,-1]])o.push(u(e),e,i*n(e));if(e!==0)for(let t=0;t<4;t++){let n=4*(e-1)+t,r=4*(e-1)+(t+1)%4;s.push(n,n+4,r+4,n,r+4,r)}}let c=o.length/3-4;s.push(0,1,2,0,2,3,c,c+2,c+1,c,c+3,c+2);let u=new O;u.setAttribute(`position`,new l(o,3)),u.setIndex(s),u.computeVertexNormals(),e.shape(u,a,0,0,0)}r(-.9,.32,0,7684154),r(.32,1.95,0,Y),r(1.95,2.25,.19,2109240),r(2.25,2.48,0,4623236)}function jt(e,t){e.box(J,0,4.36,0,28,3.76,6);for(let n of[-1,1]){for(let t of[-1,1]){e.box(K,35*t,2.69,8.55*n,6.6,.45,.42);for(let r of[3.12,3.5])e.box(q,35*t,r,8.55*n,6.6,.09,.09);for(let r=32;r<=38;r+=2)e.box(J,r*t,3.22,8.55*n,.12,.79,.12);e.box(J,39.8*t,2.97,6.94*n,2.74,1.08,1.05),e.box(Rt,39.8*t,3.55,6.94*n,2.61,.14,1),e.box(q,31.2*t,4.32,8.76*n,2.4,3.86,1.08,-t*.32),e.box(K,23.9*t,4.32,9.12*n,3.7,3.86,.6);for(let r of[3.65,4.45,5.25])for(let i of[-1,1])e.box(X,23.9*t+i*.69,r,9.46*n,1.64,.26,.07,i*.46)}for(let r=-5;r<=5;r++){let i=r*5.2,a=[0xb64837,4551306,0xd5d4c1,1782332][(r+5)%4];e.box(a,i,2.96,6.3*n,4.46,.68,1.95);for(let t of[-1.35,1.35])e.box(Y,i+t,2.67,6.3*n,.62,.38,1.97);e.box(1651001,i-.18,3.6,6.3*n,2.4,.73,1.8),e.box(0xd28a40,i-.18,3.99,6.3*n,2.54,.1,1.92),e.box(0xf89130,i,5.63,5.14*n,5.15,.92,.19),e.box(X,i,5.91,8.25*n,4.34,.21,.4),e.box(J,i+2.6,4.3,9.22*n,.4,3.7,.42),t.add(i,5.67,9.48*n,0xff8b26,2,1.52)}e.box(K,0,2.84,9.52*n,62,.8,.34),e.box(q,0,3.27,9.52*n,62,.11,.4);for(let t=-5;t<=5;t++)e.box(Y,t*5.2,1.8,9.69*n,.45,2.85,.46)}}function Mt(e,t,n,r,i){e.box(q,0,n,0,2*r,3.14,2*i),e.box(K,0,n-1.48,0,2*r+.6,.4,2*i+.54),e.box(J,0,n+1.31,0,2*r+.3,.34,2*i+.34),e.box(q,0,n+1.55,0,2*r+.68,.18,2*i+.88);let a=[0xffcf6c,0xf78727,0xffeba8,0xffba48,0xffd578,0xa36c41,3429479,0xffb139,0xffdd87];for(let o of[-1,1]){let s=Math.floor((r-1)/2.15),c=(r-.68)/(2*s+1)*2;e.box(J,0,n+.14,o*i,2*r-.5,1.95,.1);for(let r=-s;r<=s;r++){let l=r*c,u=a[(r+17+s)%a.length];e.box(u,l,n+.14,o*(i+.07),c-.26,1.44,.12),(r%4==1||r%5==-2)&&e.box(6899506,l-.32,n-.09,o*(i+.15),.26,.97,.05),r%2==0&&t.add(l,n+.21,o*(i+.29),0xf9731c,2.18,1.76)}e.box(0xffde8f,0,n+1.04,o*(i+.23),2*r-.7,.095,.13),e.box(J,o*r,n+.14,0,.1,1.95,2*i-.35);for(let i=-4;i<=4;i++)e.box(a[i+4],o*(r+.09),n+.14,i*1.73,.13,1.45,1.46),i%3==0&&t.add(o*(r+.28),n+.17,i*1.73,0xff8322,2.3,1.32)}}function Nt(e,t,n){let r=23.4*n;e.box(K,r,12.93,0,10.8,.88,15),e.box(q,r,13.75,0,9.4,1.16,14.68),e.box(1125954,r,15.06,0,9.92,1.65,15.4),e.box(q,r,16.13,0,11.47,.56,16.64),e.box(K,r,16.48,0,10.6,.24,15.87);for(let i of[-1,1]){for(let t=-2;t<=2;t++)e.box(t===0?5735319:0xffd679,r+t*1.91,15.1,7.74*i,1.62,1.12,.22);for(let t=-4;t<=4;t++)e.box(t%3?0xffd97d:6661821,r+i*5.03,15.08,t*1.65,.28,1.1,1.41);e.box(X,r,15.89,i*8.28,10.74,.14,.18),t.add(r,15.38,i*8.04,0xffa12e,2.1,2.5),e.box(J,r+n*1.47,18.01,i*5.9,.12,3.4,.12)}e.box(J,r,17.12,0,3.6,1.26,3.7),e.box(4744826,r,20.16,0,.33,7.46,.34);for(let t of[19,21.2])e.box(J,r,t,0,6,.22,.44),e.box(q,r+2.5*n,t+.28,0,1.59,.32,.45),e.box(Rt,r-2.9*n,t+.23,0,.38,.38,.47);e.box(J,r-4*n,17.1,0,.115,Math.hypot(8,8.4),.115,-n*Math.atan2(8,8.4)),e.box(0xff3447,r,23.93,0,.46,.48,.48),t.add(r,24,0,0xff0b34,2.65)}function Pt(e){let t=new z,n=new Ve;At(t),jt(t,n),Mt(t,n,7.76,33.5,9.44),Mt(t,n,10.94,30,8.43);for(let e of[-1,1]){Nt(t,n,e);let r=e*6.1;t.box(K,r,14.82,0,4.8,4.74,5.07),t.box(q,r,15.24,0,4.88,.7,5.19),t.box(Y,r,17.23,0,5.1,.46,5.32);for(let e=0;e<3;e++)t.box(J,r+1.5*(e-1),17.71,0,1.12,.84,3.25);for(let n of[-1,1]){t.box(J,12*e,13.04,7.32*n,7,.87,1.31),t.tube(0xec6518,12*e,13.47,7.4*n,.61,6.4,Math.PI/2);for(let r of[-2.11,2.11])t.box(q,12*e+r,13.48,7.39*n,.31,1.34,1.31)}}t.tube(J,0,13,0,2.14,1),t.tube(6290431,0,13.52,0,1.92,.22),n.add(0,13.8,0,1368063,4.4,1.3);let r=t.mesh(e,!0);return r.name=`Elliott Bay ferry`,n.attach(r),r}function Ft(e){let n=new u(0),r=new u(1),o=new j({uniforms:{flow:n,speed:r,noiseMap:{value:t()}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),s=new S(new i(152,60),o);s.position.set(31,.09,0),s.rotation.x=-Math.PI/2;let c=new a;return c.add(s),e.add(c),(e,t)=>{c.rotation.y=t<0?Math.PI:0,r.value=Math.abs(t),n.value=e*4.4}}function It(e){let t=new a;t.name=`Ferry crossing`,e.add(t);let n=Pt(t),r=Ft(t),i=Se(n);return e=>{t.position.set(G(e),-2.2,-100),n.position.y=.066*Math.sin(.97*e),n.rotation.x=.008*Math.sin(.82*e),n.rotation.z=.0025*Math.sin(.66*e),i(e),r(e,Math.cos(Lt(e)))}}var Lt,G,K,q,J,Y,Rt,X,zt=e((()=>{T(),Ce(),B(),n(),He(),Lt=e=>Math.asin(90/305)-e*Math.PI/375,G=e=>305*Math.sin(Lt(e)),K=610634,q=0xa5c5c6,J=2639192,Y=660769,Rt=0xffb349,X=0xffefb5}));function Bt(e,t){let n=5701,r=()=>((n=Math.imul(1664525,n)+0x3c6ef35f)>>>0)/4294967296,i=[],a=[],o=[];for(let[e,n]of[{radius:522,tint:2118250,haze:3175048,height:76},{radius:461,tint:1192263,haze:1855331,height:44},{radius:392,tint:597547,haze:1193284,height:19}].entries()){let s=1024,c=new Float32Array(1025);for(let e=64;e>=1;e/=2)for(let t=e;t<s;t+=2*e)c[t]=(c[t-e]+c[t+e])*.5+(r()-.42)*(e/64)**.64;let l=new g(n.tint),u=new g(n.haze),d=new g;for(let f=0;f<=s;f++){let p=(f/s-.5)*3.56,m=Math.sin(p),h=-Math.cos(p),g=Math.max(.23,.56+.16*Math.sin(7*p+e)+.64*c[f])*n.height,_=n.radius+12*c[f],v=i.length/3;i.push(m*_,-3,h*_,m*_,g,h*_);let y=(c[Math.max(0,f-2)]-c[f])*.65;if(d.copy(l).multiplyScalar(w.clamp(1+y,.72,1.38)),a.push(u.r,u.g,u.b,d.r,d.g,d.b),f&&o.push(v-2,v,v+1,v-2,v+1,v-1),e!==2)continue;let b=Math.sin(p*22)+Math.cos(p*13);if(r()<.45+b*.27)for(let e=0;e<(b>.6?3:1);e++){let e=_-15-r()*11,n=-.23+r()**3*(g*.71),i=r()<.78?0xffb46d:9231615;t.add(m*e+r()*2,n,h*e,i,1.4+r()*2.3)}}}let s=new O;s.setAttribute(`position`,new l(i,3)),s.setAttribute(`color`,new l(a,3)),s.setIndex(o);let c=new S(s,new k({vertexColors:!0,fog:!1}));c.name=`Olympic ridges`,e.add(c)}function Vt(e,t,n,r,i){let a=n+12+38*Math.cos(i),o=32+38*Math.sin(i);for(let i of[-1,1]){let s=r+5*i,c=i===1?Wt:Q;function l(t,n,r,i,a,o=c){e.box(o,(t+r)/2,(n+i)/2,s,Math.hypot(r-t,i-n),a,a,Math.atan2(i-n,r-t))}for(let r of[-1,1]){let i=n+r*12;e.box(Z,i,2.08,s,6,2.3,2),l(i,2.6,n+r*9,32,1.45),l(i,13,n-r*9,31,.64,Q),l(n+r*9,32,n+6,50,1.2),t.add(i,4,s,$,3.84)}l(n+6,50,n-21,32,.38,Z),l(n-24,32,n+12,32,1.55),l(n+12,32,a,o,1.49),l(n+6,50,a,o,.41,Z),l(n+6,50,(a+n+12)/2,(o+32)/2,.37,Z),l(n+6,50,n+6,52,.54),l(n-13,14,n+13,14,1.14);for(let e of[n+5,n+10])l(e,31,e,19,.31,Z);e.box(0xed343d,a,o,s,1.34,1.72,1.8),t.add(a,o+.89,s,0xff032c,6.1),t.add(n+6,52,s,0xff1234,4.6),t.add(n-23,33,s,0xff2135,4.4)}e.box(Z,n-4,31.3,r,34,1.35,12),e.box(Q,n+6,50,r,2,1.55,11),e.box(Q,n+7.5,18.88,r,8,1,11),e.box(Q,a,o,r,1.4,1.4,10.1),e.box(9909555,n-15,34.6,r,11,4.2,10.82),e.box(Z,n-15,36.99,r,11.88,.76,11.4),e.box($,n-15,35,r+5.48,7,.93,.14),e.box(Z,n+3,29.6,r+5.6,4.34,3,2.7),e.box(0x98cee4,n+3,29.6,r+7,3.61,1.38,.26),t.add(n+3,28,r+7.2,0xffc672,5.73)}function Ht(e,t){let n=new z;n.box(Z,-216,-.7,-186,188,3.6,49),n.box(4478562,-216,.99,-186,188,.42,49.2);for(let e=0;e<24;e++){let r=-126-7.8*e;n.box(Z,r,-1,-161.2,1.4,4,1.1),n.box($,r,.7,-160.57,.81,.39,.37),t.add(r,.7,-160.3,$,2.62),e%3==0&&(n.box(Z,r,7.5,-162,.41,13,.41),n.box(0xffda87,r,14,-162,2.5,.81,1),t.add(r,14,-161,0xffba5f,7));for(let t=0;t<1+e*11%3;t++){let i=[1065814,6959153,7876132,3891312][(e+t)%4];n.box(i,r,2.5+2.67*t,-183,7.68,2.56,3.3)}}Vt(n,t,-154,-171,1.12),Vt(n,t,-214,-170,.76),Vt(n,t,-277,-176,1.19);let r=n.mesh(e,!0);r.name=`South terminal`}function Ut(e){let t=new a;t.name=`Elliott Bay`;let n=new Ve;Bt(t,n),Ht(t,n),n.attach(t);let r=It(t);return e.add(t),r(0),r}var Z,Wt,Q,$,Gt=e((()=>{T(),zt(),He(),B(),Z=1057073,Wt=0x9b342e,Q=5318192,$=0xffc064})),Kt,qt=e((()=>{Kt=`uniform sampler2D grain;
uniform sampler2D mirror;
uniform vec2 framing;
uniform float seconds;
varying vec3 point;
varying vec4 clip;

float field(vec2 p) {
  return texture2D(grain,p/256.).r;
}

// Three taps soften the low resolution mirror and break up thin points of light.
vec3 reflected(vec2 scatter, vec2 blur) {
  vec2 uv = .5 + (clip.xy / clip.w) * vec2(.5,-.5) * framing.x;
  uv += scatter * vec2(framing.y,1.);
  return texture2D(mirror,uv).rgb * .52
       + (texture2D(mirror,uv+blur).rgb + texture2D(mirror,uv-blur).rgb) * .24;
}

#ifdef SEA
uniform float ferry;
varying vec2 slope;

// Intersect the reflection ray with each light's plane. This keeps the hot cores
// of the LED rim and moving windows in place below the level of the deck.
vec3 glints(vec3 ray) {
  #ifdef CITY_BAY
  // Either face of the rim can meet the reflected ray. Suppress the
  // light when the ray runs parallel to the Wheel or away from it.
  float wheel = (-25.-point.z)*sign(ray.z);
  vec2 rim = point.xy + ray.xy * (wheel/max(.018,abs(ray.z))) - vec2(0.,27.2);
  float radius = abs(length(rim)-24.6);
  float hub = exp(-length(rim)*.16);
  vec3 blue = vec3(.016,.24,1.)*(.28*exp(-radius*.36)+1.08*exp(-radius*1.76)+.58*hub);
  blue += vec3(.65,.89,1.)*(exp(-radius*5.4)+.44*hub);
  blue *= smoothstep(0.,4.,wheel)*smoothstep(.018,.21,abs(ray.z));

  // The two passenger decks wrap around both ends. Use the nearer
  // face of their footprint, including a bow seen from the taxi.
  vec2 ship = vec2(ferry,-100.)-point.xz;
  vec2 halfSize = vec2(33.5,9.5);
  vec2 entry = (ship*sign(ray.xz)-halfSize)/max(abs(ray.xz),vec2(.001));
  float boat = max(entry.x,entry.y);
  vec2 edge = abs(ray.xz*boat-ship)-halfSize;
  float lit = (1.-smoothstep(0.,2.,max(edge.x,edge.y)))*smoothstep(0.,6.,boat);
  float band = abs(abs(point.y+ray.y*boat-7.3)-1.59);
  vec3 gold = vec3(1.,.35,.036)*(.65*exp(-.39*band)+1.18*exp(-1.69*band));
  gold += vec3(1.,.8,.46)*exp(-4.1*band);
  return (blue+gold*lit)*smoothstep(-.024,.07,ray.y);
  #else
  float forward = max(.08,-ray.z);
  float wheelDepth = point.z + 25.;
  vec2 rim = point.xy + ray.xy * (wheelDepth/forward) - vec2(0.,27.2);
  float radius = abs(length(rim)-24.6);
  float visible = smoothstep(.07,.36,-ray.z)*smoothstep(-.08,.17,ray.y);
  vec3 blue = vec3(.021,.29,1.) * (.12*exp(-radius*.28)+1.4*exp(-radius*2.1));
  blue += vec3(.48,.76,.92)*exp(-radius*6.);
  blue *= smoothstep(0.,4.,wheelDepth);
  float shipDepth = point.z + 90.5;
  vec2 ship = point.xy + ray.xy * (shipDepth/forward) - vec2(ferry,7.15);
  float windows = exp(-.56*abs(abs(ship.y)-1.65)) * (1.-smoothstep(25.,32.,abs(ship.x)));
  vec3 amber = vec3(1.18,.5,.095) * windows * smoothstep(0.,6.,shipDepth);
  return (blue + amber) * visible;
  #endif
}

vec3 harbor(vec3 eye, float distanceToEye) {
  vec2 p = point.xz;
  #ifdef CITY_BAY
  vec2 wind = seconds*vec2(-.44,.63);
  float roll = field((p-wind)*vec2(.93,2.43))-.5;
  float cut = field((p+wind.yx*.41)*vec2(3.83,7.31))-.5;
  float ripple = field((p-wind*.29)*vec2(11.,21.))-.5;
  float fine = field((p+wind*.21)*vec2(30.,48.))-.5;
  vec2 gradient = slope+vec2(.095*roll+.14*cut-.085*fine,.205*roll+.22*cut+.19*ripple+.16*fine);
  vec3 normal = normalize(vec3(-gradient.x,1.,-gradient.y));
  vec3 ray = reflect(-eye,normal);
  vec3 tilt = mat3(viewMatrix)*vec3(gradient.x,0.,gradient.y);
  vec2 shift = vec2(tilt.x*(.092+.34*eye.y),tilt.z*.81+tilt.y*.43);
  vec3 lights = reflected(shift,vec2(.001,.002+.014*abs(cut)));
  float grazing = pow(1.-clamp(dot(eye,normal),0.,1.),3.);
  float crest = smoothstep(-.24,.36,point.y+2.2);
  float facets = .85+.41*roll+.64*ripple+.51*fine;
  // Keep dark troughs between the lit facets. A wave facing away from
  // the sky picks up very little of the mirror.
  vec3 color = vec3(.001,.009,.014)*(.52+.73*roll+.36*cut+crest);
  color += lights*mix(.13,.67,grazing)*(.15+.85*smoothstep(-.16,.18,ray.y))*facets;
  color += glints(ray)*(.66+.34*crest)*facets;
  color += vec3(.018,.114,.145)*smoothstep(.245,.6,length(gradient))*crest;
  #else
  // Crosswind chops the larger swells. The short ripples run faster than their
  // parent waves on screen, but cover less distance per second in world space.
  vec2 wind = seconds * vec2(.23,.51);
  float swell = field((p-wind)*vec2(1.7,3.9)) - .5;
  float chop = field((p+wind.yx*.68)*vec2(5.,9.)) - .5;
  float ripple = field((p-wind*.41)*vec2(13.,28.)) - .5;
  float fine = field((p+wind*.18)*vec2(38.,59.)) - .5;
  vec2 gradient = slope + vec2(.22*chop+.11*swell-.09*fine, .34*swell-.16*chop+.29*ripple+.17*fine);
  vec3 normal = normalize(vec3(-gradient.x,1.,-gradient.y));
  vec3 tilt = mat3(viewMatrix) * vec3(gradient.x,0.,gradient.y);
  vec2 shift = vec2(tilt.x*(.1+.21*eye.y),tilt.z*.32 + tilt.y*.21);
  vec3 lights = reflected(shift,vec2(.0012,.0045+abs(chop)*.023));
  float grazing = pow(1.-clamp(dot(eye,normal),0.,1.),3.);
  float crest = smoothstep(-.18,.26,point.y+2.2);
  vec3 color = mix(vec3(.001,.009,.015),vec3(.004,.056,.081),crest);
  color *= .56+.7*swell+.37*chop+.54*grazing;
  color += lights * (.33+.52*grazing) * (.91+.59*ripple);
  color += glints(reflect(-eye,normal)) * (.56+.35*crest+.66*fine);
  color += vec3(.055,.27,.34)*smoothstep(.29,.58,length(gradient))*crest;
  #endif
  float edge = max(max(-12.-p.x,p.x-7.),max(-21.-p.y,p.y-44.));
  color *= .41+.59*smoothstep(-.8,2.7,edge);
  return mix(color,vec3(.009,.073,.11),smoothstep(47.,260.,distanceToEye));
}

#else

float rain(vec2 p) {
  vec2 cell = p*3.2;
  float seed = field(floor(cell)+.5);
  float age = fract(seconds*1.52+seed*13.);
  vec2 center = .32+.36*fract(seed*vec2(33.,19.));
  float r = length(fract(cell)-center);
  float line = abs(r-.31*age);
  return (1.-smoothstep(.004,.049,line))*(1.-age)*step(.64,seed);
}

vec3 timber(vec3 eye, float distanceToEye) {
  vec2 p = point.xz;
  // Quarter-metre timbers with staggered butt joints, worn edges and paired
  // fasteners. The wet areas run across the joints while grain follows the wood.
  vec2 board = p/vec2(.25,4.8);
  board.y += floor(field(vec2(floor(board.x),0.)+.5)*5.)*.2;
  float stain = field(floor(board)+.5);
  vec2 seam = abs(fract(board+.5)-.5)*vec2(.25,4.8);
  float joint = min(seam.x,seam.y);
  float jointWidth = .005 + .55*fwidth(joint);
  float gap = (1.-smoothstep(.001,jointWidth,joint))*min(1.,.008/jointWidth);
  float nail = distance(seam,vec2(.047,.068));
  float bolt = 1.-smoothstep(.004,.009+min(.005,fwidth(nail)),nail);
  float bend = field(p*vec2(14.,1.9))-.5;
  vec2 timberUV = vec2(p.x+.011*bend+stain,p.y);
  float streak = field(timberUV*vec2(129.,3.5));
  float grit = field(p*vec2(225.,82.));
  float fleck = field(p*vec2(38.,15.));
  // Water runs along the timber and catches in the trough of the grain.
  float film = field(p*vec2(1.95,1.14))+.18*(fleck-.5)+.15*(.5-streak);
  float wet = smoothstep(.26,.69,film+.16*(.5-stain)+.12*gap);
  float ring = rain(p)*wet*(1.-smoothstep(3.,14.,distanceToEye));
  float grainLight = .44+.43*stain+.51*streak+.25*(grit-.5);
  vec2 rough = vec2(streak-.5, fleck-.5+.64*(grit-.5));
  rough *= vec2(.023,.083)*(1.07-.85*wet);
  rough.y += .026*ring;
  rough.y += (stain-.5)*.009;
  vec3 light = reflected(rough,vec2(.0018,.004+.011*(1.-wet)+.012*abs(grit-.5)));
  float gloss = (.28+.68*wet)*(1.-.69*eye.y);
  vec3 color = vec3(.029,.018,.015)*grainLight + vec3(.006,.012,.018)*(.85-.38*wet);
  color += light*gloss*(1.01+(grit-.5)*(.76-.4*wet));
  float arcade = exp(-.78*abs(p.x+6.5))*smoothstep(-15.,-10.,p.y);
  color += vec3(.35,.103,.018)*arcade*(.32+fleck+.31*wet)*grainLight;
  color += vec3(.004,.023,.088)*exp(-.16*(p.y+21.))*(.45+wet);
  color += vec3(.09,.14,.17)*ring;
  color += vec3(.042,.057,.068)*(1.-smoothstep(0.,.011,joint))*wet;
  color *= (1.-.92*gap)*(1.-.81*bolt);
  color += vec3(.105,.12,.135)*bolt*step(.068,seam.y)*streak;
  float margin = min(min(7.-p.x,p.x+12.),min(44.-p.y,p.y+21.));
  color *= .41+.59*smoothstep(.01,.44,margin);
  return mix(color,vec3(.011,.047,.071),smoothstep(19.,75.,distanceToEye));
}
#endif

void main() {
  vec3 eye = cameraPosition-point;
  float d = length(eye);
  #ifdef SEA
    vec3 color = harbor(eye/d,d);
  #else
    vec3 color = timber(eye/d,d);
  #endif
  gl_FragColor = vec4(color,1.);
  #include <colorspace_fragment>
}
`})),Jt,Yt=e((()=>{Jt=`uniform float seconds;
uniform float ferry;
uniform float ferryMotion;
varying vec3 point;
varying vec4 clip;
varying vec2 slope;

void swell(vec2 k, float speed, float height, vec2 p) {
  float phase = dot(k,p) - seconds * speed;
  float drift = height * sin(phase);
  point.y += height * cos(phase);
  point.xz -= .65 * normalize(k) * drift;
  slope -= k * drift;
}

void main() {
  point = (modelMatrix * vec4(position,1.)).xyz;
  vec2 p = point.xz;
  slope = vec2(0.);
  // Night Float's swells, with a shorter band of chop in the lee of
  // the pier. Fade displacement before the grid opens out at the horizon.
  float channel = smoothstep(5.,49.,abs(p.y+26.));
  float dense = (1.-smoothstep(43.,76.,abs(p.x))) * (1.-smoothstep(77.,93.,abs(p.y+46.)));
  swell(vec2(.12,.45),2.13,(.116+.095*channel)*dense,p);
  swell(vec2(-.51,.71),2.9,(.087+.048*channel)*dense,p);
  swell(vec2(.72,1.17),3.69,.054*dense,p);
  swell(vec2(-.63,1.58),4.1,.035*dense,p);

  // The boat has a working bow at either end. Start at the foam on that
  // bow, let the wave spread clear of the hull and die away astern.
  float direction = sign(ferryMotion);
  float aft = (p.x-ferry)*direction+42.;
  float beam = p.y+100.;
  float span = abs(beam)-6.-.26*aft;
  float weight = smoothstep(0.,21.,aft)*(1.-smoothstep(91.,175.,aft));
  float height = .22 * dense * smoothstep(0.,2.5,abs(ferryMotion)) * weight * exp(-.021*span*span);
  point.y += height*cos(1.56*span);
  slope -= height*1.56*vec2(-.26*direction,sign(beam))*sin(1.56*span);
  clip = projectionMatrix * viewMatrix * vec4(point,1.);
  gl_Position = clip;
}
`}));function Xt(e,t){let n=e?128:176,r=t?new i(2,2,e?108:152,e?150:202):new i(2,2,n,n),a=r.getAttribute(`position`);for(let e=0;e<a.count;e++){let n=a.getX(e),r=-a.getY(e);t?a.setXYZ(e,49*n+26*n**3+840*n**25,-2.2,-46+103*r+870*r**35):a.setXYZ(e,23*n+42*n**3+840*n**11,-2.2,11+48*r+29*r**3+840*r**13)}return r}function Zt(e,n,r,a=!1){let o=new _(1,1);r.addEventListener(`abort`,()=>o.dispose(),{once:!0});let s=new ne,c=1.18,l={grain:{value:t()},mirror:{value:o.texture},seconds:{value:0},ferry:{value:G(0)},ferryMotion:{value:0},framing:{value:new te(1/c,1)}};function u(t,n){let r=n===`bay`&&a,i=new j({uniforms:l,defines:n===`bay`?{SEA:1}:{},vertexShader:r?Jt:Qt,fragmentShader:Kt});r&&(i.defines.CITY_BAY=1);let o=new S(t,i);return o.name=n,e.add(o),o}let f=u(new i(19,65),`deck`);f.rotation.x=-Math.PI/2,f.position.set(-2.5,0,11.5);let p=u(Xt(n,a),`bay`);p.renderOrder=1;let m=new d,h=new E,g=new E;function v(e){s.copy(e,!1),s.position.y*=-1,s.rotation.x*=-1,s.zoom/=c,s.updateMatrixWorld(),s.updateProjectionMatrix(),m.setComponents(0,1,0,-.004).applyMatrix4(s.matrixWorldInverse),h.set(m.normal.x,m.normal.y,m.normal.z,m.constant),g.set(Math.sign(h.x),Math.sign(h.y),1,1).applyMatrix4(s.projectionMatrixInverse),h.multiplyScalar(2/h.dot(g));let t=s.projectionMatrix.elements;t[2]=h.x,t[6]=h.y,t[10]=h.z+1,t[14]=h.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}function y(e){l.seconds.value=e,l.ferry.value=G(e),a&&(l.ferryMotion.value=G(e-.5)-G(e+.5))}let b=-1/0;function x(t,r,i,c,u=!0){if(l.seconds.value===i&&a||y(i),l.framing.value.y=1/r.aspect,!u)return;if(r.rotation.x>=w.degToRad(r.fov/2)){b=-1/0;return}if(!c&&i>=b&&i-b<.1)return;b=i;let{width:d,height:m}=t.domElement,h=Math.min(.78,(n?640:1024)/Math.max(d,m));o.setSize(Math.max(1,Math.round(d*h)),Math.max(1,Math.round(m*h))),v(r);let g=t.getRenderTarget(),_=e.getObjectByName(`rain`),x=_?.visible,S=f.visible,ee=p.visible;_&&(_.visible=!1),f.visible=p.visible=!1;try{t.setRenderTarget(o),t.render(e,s)}finally{t.setRenderTarget(g),f.visible=S,p.visible=ee,_&&(_.visible=!!x)}}return Object.assign(x,{update:y})}var Qt,$t=e((()=>{T(),zt(),n(),qt(),Yt(),Qt=`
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
`})),en,tn=e((()=>{en=`/world/assets/sunbreak-9XbrSkNT.webp`}));export{Ut as a,zt as c,St as d,Ct as f,Qe as h,$t as i,Ot as l,Ze as m,en as n,Gt as o,Xe as p,Zt as r,G as s,tn as t,kt as u};