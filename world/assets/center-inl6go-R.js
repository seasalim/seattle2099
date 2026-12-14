import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$ as t,A as n,At as r,D as i,E as a,F as o,Gt as s,Ht as c,I as l,It as u,Kt as d,L as f,Lt as p,Mt as m,N as h,Nt as g,Ot as _,P as v,Ut as y,V as b,Vt as x,Yt as S,_ as C,_t as w,at as T,b as E,c as ee,f as D,gt as te,h as O,j as k,jt as A,k as j,kt as ne,l as re,mt as ie,nt as M,p as ae,r as N,rt as oe,s as se,tt as ce,u as le,v as P,wt as ue,x as de,xt as fe,yt as F}from"./three-Dly-fQ4E.js";import{A as pe,I,L,M as me,O as he,P as R,R as ge,j as _e,k as ve,n as ye,t as be}from"./shoppers-C7Kkv9C_.js";import{a as xe,i as Se,o as Ce,r as we}from"./index-CJqsTYbY.js";import{_ as Te,c as Ee,d as De,f as Oe,g as ke,h as z,l as Ae,m as je,n as Me,p as Ne,u as Pe,v as Fe,y as Ie}from"./journey-YkMsew5z.js";import{a as Le,c as Re,i as ze,n as Be,o as Ve,r as He,s as Ue,t as We}from"./rail-path-BjF1yooD.js";import{a as Ge,i as Ke,n as qe,o as Je,s as Ye,t as Xe}from"./transit-audio-5ziI16C1.js";import{n as Ze,t as Qe}from"./air-traffic-DuzAG2GX.js";import{n as $e,t as et}from"./paving-BE085j0Q.js";import{a as tt,n as nt,o as rt,t as it}from"./ferry-whale-Dii9Z28L.js";function at(e,t,n){let r=[],i=[],o=[],s=341;function l(){return((s=Math.imul(s,1664525)+0x3c6ef35f)>>>0)/4294967296}let u=e=>new d(e,5.87+1.02*Math.sin(e*.24),-67+1.86*Math.sin(e*.16)),f=[0xff7233,0xff9d27,0xff4521,0xffb33a,0xea240f,0xffdb44],p=Array.from({length:29},(e,t)=>u(-22+2*t));t.shape(new c(new D(p),56,.23,8,!1),dt,0,0,0),t.box(B,6,11.69,-67,64,.119,.125);for(let e=0;e<134;e++){let a=-22+56*e/134,s=u(a),c=e*2.39996,p=(1.34+l()*2.23)*(.89+.17*Math.sin(a*.37)),m=(l()>.54?1:-1)*(2.6+l()*2.9),h=(l()-.5)*5.3,g=.12+l()*.17,_=new O(f[e%f.length]),v=[];for(let e=0;e<=14;e++){let t=e/14,n=c+m*t*t*.51,r=p*Math.sin(t*1.95),i=h*t+1.67*Math.sin(t*m);v.push(s.clone().add(new d(i,r*Math.sin(n),r*Math.cos(n)*1.13)))}let y=new d,b=new d(0,0,1),x=new d,S=new d;for(let e=0;e<=14;e++){let t=e/14;y.subVectors(v[Math.min(14,e+1)],v[Math.max(0,e-1)]).normalize(),x.crossVectors(y,b).normalize(),b.crossVectors(x,y);let n=g*(1-t*.996)**.71*(1+.51*Math.sin(t*8)),a=r.length/3;for(let s=0;s<6;s++){let c=s*Math.PI*2/6;if(S.copy(v[e]).addScaledVector(b,n*Math.sin(c)).addScaledVector(x,n*Math.cos(c)),r.push(S.x,S.y,S.z),o.push(_.r,_.g*(.58+t),_.b),!e)continue;let l=a+s,u=a+(s+1)%6;i.push(l-6,l,u-6,u-6,l,u)}}e%9==0&&(t.tube(B,s.x,(11.6+s.y)/2,s.z,.024,11.6-s.y),t.box(B,s.x,11.65,(s.z-67)*.5,.069,.08,Math.abs(s.z+67)+.09),n.add(s.x,s.y,s.z,pt,3.5))}let m=new re;m.setAttribute(`position`,new a(r,3)),m.setAttribute(`color`,new a(o,3)),m.setIndex(i),m.computeVertexNormals();let h=new A({vertexColors:!0,vertexShader:`
      varying vec3 tone,eye,n;
      void main(){
        tone=color;
        vec4 p=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 tone,eye,n;
      void main(){
        vec3 v=normalize(eye);
        vec3 side=normalize(n);
        vec3 mirror=reflect(-v,side);
        float rim=pow(1.-abs(dot(side,v)),2.);
        float glint=pow(max(0.,dot(mirror,normalize(vec3(-.24,.92,.47)))),10.);
        vec3 fire=tone*(.38+.55*abs(side.y)+.82*rim);
        fire+=tone*vec3(1.4,.73,.35)*(1.-smoothstep(.03,.81,abs(side.x)));
        fire+=vec3(.93,.88,.72)*(glint+.64*rim);
        gl_FragColor=vec4(fire,1.);
        #include <colorspace_fragment>
      }`}),g=new M(m,h);g.name=`Solar braid`,e.add(g)}function ot(e){let t=document.createElement(`canvas`);t.width=1024,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#112335`,n.fillRect(0,0,1024,128),n.strokeStyle=`#b47641`,n.lineWidth=4,n.strokeRect(7,7,1010,114),n.font=`bold 68px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.shadowBlur=19,n.shadowColor=`#ff5a12`,n.fillStyle=`#ffe3a8`,n.fillText(`G L A S S H O U S E`,512,65,801);for(let e of[58,966])n.beginPath(),n.ellipse(e,64,13,27,.46,0,2*Math.PI),n.strokeStyle=`#fff3bc`,n.stroke();let r=new le(t);r.colorSpace=ne,r.anisotropy=4;let i=new oe({map:r});for(let t of[!1,!0]){let n=new M(new F(12,1.5),i);t?(n.rotation.y=Math.PI/2,n.position.set(39.32,3.41,-68)):n.position.set(6,4.15,-57.52),e.add(n)}}function st(e){let t=[],n=[];function r(e,r,i,a){let o=t.length/3;t.push(ht,e,r,gt,e,r,gt,i,a,ht,i,a),n.push(o,o+1,o+2,o,o+2,o+3)}r(.42,V,8,V);for(let e of[gt,ht]){let r=t.length/3;t.push(e,0,mt,e,0,V,e,8,V,e,8,mt),n.push(r,r+1,r+2,r,r+2,r+3);for(let r=0;r<6;r++){let i=t.length/3;t.push(e,8,-68,e,ct(r),V-3*r,e,ct(r+1),V-3*(r+1)),n.push(i,i+1,i+2)}}for(let e=0;e<6;e++)r(ct(e),V-3*e,ct(e+1),V-3*(e+1));let i=new re;i.setAttribute(`position`,new a(t,3)),i.setIndex(n),i.computeVertexNormals();let o=new A({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{rain:{value:Se()}},vertexShader:`
     varying vec3 world,n;
     void main(){
       world=position;
       n=normal;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,fragmentShader:`
     varying vec3 world,n;
     uniform sampler2D rain;
     void main(){
       vec3 eye=normalize(cameraPosition-world);
       vec2 p=world.xy+world.z*vec2(.71,.1);
       float streak=texture2D(rain,p*vec2(.26,.014)).r;
       float beads=texture2D(rain,p*.67).r;
       float rim=pow(1.-abs(dot(eye,normalize(n))),2.);
       vec3 tint=vec3(.026,.138,.22)*(.44+rim+streak);
       tint+=vec3(.96,.47,.11)*exp(-abs(world.y-4.25)*1.92)*streak;
       tint+=vec3(.21,.49,.54)*smoothstep(.72,.98,beads);
       gl_FragColor=vec4(tint,.18+.3*rim+.087*beads);
       #include <colorspace_fragment>
     }`}),s=new M(i,o);s.name=`Winter garden glazing`,e.add(s)}function ct(e){return 8+5*Math.sin(Math.PI*e/6)}function lt(e){let t=new R,n=new R,r=new L,i=t.box.bind(t),a=n.box.bind(n),o=new b([new s(.103,0),new s(.26,.12),new s(.29,.31),new s(.116,.43),new s(.062,.83),new s(.19,1)],14);i(ut,6,4,mt,_t,8,.32);for(let e of[-12,24])i(B,e,.31,V,30,.62,.28),i(dt,e,.65,V,30,.06,.32),a(pt,e,.48,-58.83,30,.04,.044);i(B,6,8,V,_t,.65,.37),a(ft,6,7.83,-58.81,_t,.052,.037);for(let e of[ht,gt]){i(B,e,.31,-68,.31,.62,18),i(B,e,8,-68,.31,.61,18);for(let t=1;t<6;t++){let n=ct(t);i(B,e,n/2,V-3*t,.15,n,.14)}for(let t of[2.4,5.4])i(B,e,t,-68,.12,.094,18)}for(let e=0;e<=6;e++){let t=V-3*e;i(B,6,ct(e),t,_t,.17,.2),e%2==1&&a(ft,6,ct(e)-.12,t,_t,.061,.052)}for(let e=0;e<=22;e++){let t=ht+3*e;if(i(B,t,4,V,.147,8,.23),i(B,t,4,-76.79,.25,8,.29),e%2==0)i(dt,t,4,-58.865,.088,7.7,.061),a(ft,t,2.86,-58.807,.061,1.23,.051),r.add(t,2.87,-58.758,pt,1.6);else if(e!==11){let s=t+1.5;i(ut,s,.47,-60,.83,.94,.83),i(dt,s,.94,-60,.89,.06,.89),a(ft,s,.983,-60,.84,.04,.84),n.shape(o,e%3?0xff7a3e:0xffc346,s,1,-60,1,.77+e%3*.18,1),r.add(s,1.35,-59.93,pt,.94)}for(let e=0;e<6;e++){let n=ct(e),r=ct(e+1),a=V-3*e-1.5;i(B,t,(n+r)*.5,a,.154,.31,Math.hypot(r-n,3)+.055,0,Math.atan2(r-n,3))}e%3==0&&(i(B,t,7.94,-68,.12,.24,18),i(B,t,11.68,-68,.18,.15,9),a(pt,t,3.8,-76.58,.22,7.6,.09))}for(let e of[2.4,5.4])i(B,6,e,V,_t,.104,.14);i(ut,6,4.15,-57.71,12.41,1.68,.32),i(dt,6,4.31,-58.43,12.29,.12,1.17),i(B,39.136,3.41,-68,.28,1.69,12.36),a(ft,6,3.33,-57.71,12.31,.046,.34);for(let e of[-1,1]){let t=6+e*6;i(B,t,1.68,-57.78,.18,3.36,.25),a(pt,t,1.58,-57.64,.064,2.82,.058);let n=6+e*1.49;i(B,n,.136,-58.88,2.95,.27,.14),i(dt,n,2.44,-58.87,2.95,.12,.14),i(B,n,1.25,-58.88,.064,2.3,.14);for(let e of[-.074,.074])i(dt,n+e,1.19,-58.761,.04,.76,.051);a(ft,n,2.49,-58.797,2.95,.022,.041)}at(e,t,r),st(e),ot(e),t.mesh(e).name=`Glasshouse frame`,n.mesh(e,!0).name=`Winter garden lights`,r.attach(e)}var B,ut,dt,ft,pt,V,mt,ht,gt,_t,vt=e((()=>{N(),ge(),we(),I(),B=2440267,ut=924712,dt=9720873,ft=0xffdfa1,pt=0xff7735,V=-59,mt=-77,ht=-27,gt=39,_t=66}));function yt(e,t,n){t=Math.min(Ct.north,Math.max(Ct.south,t)),n=Math.min(Ct.east,Math.max(Ct.west,n));for(let r of Tt){let i=t-r.x,a=n-r.z,o=i*i+a*a;if(o>=r.r*r.r)continue;if(!o)return;if(r===St){let r=t*Et-n*Dt,i=t*Dt+n*Et;if(r>=18.6&&Math.abs(i)<=2+Math.max(0,r-20)+1e-8)continue;if(Math.hypot(e.x,e.z)<St.r-1e-8){let a=Math.max(r,18.6),o=Math.min(2,Math.max(-2,i));if(e.x*Et-e.z*Dt>=20){let e=Math.max(0,(r-20+Math.abs(i)-2)/2);a=20+e,o=Math.sign(i)*(2+e)}t=a*Et+o*Dt,n=-a*Dt+o*Et;continue}}let s=r.r/Math.sqrt(o);t=r.x+i*s,n=r.z+a*s}e.x=t,e.z=n}function bt(){let e=0,t=-1;return{start(){t<0&&(t=0)},stop(){t=-1},reset(){e=0,t=-1},advance(n,r){return r||(e+=n),t>=0&&(t=t+n>=16?-1:t+n),{time:e,show:r&&t>=0?4*Math.floor(t/4):t}},get untilCue(){return 4-t%4},get playing(){return t>=0}}}var xt,St,Ct,wt,Tt,Et,Dt,Ot=e((()=>{Ne(),xt={x:48,z:-30,r:11},St={x:0,z:0,r:22.5},Ct={south:-32,north:85,west:-55,east:40},wt=[];for(let e of[-51,31])for(let t=-24;t<80;t+=16)wt.push({x:t,z:e,r:1.3});for(let e of[28,44,60,76])wt.push({x:e,z:2,r:1.3});Tt=[St,xt,...wt],Et=Math.cos(Oe),Dt=Math.sin(Oe)})),kt,At=e((()=>{kt=`uniform float seconds;
const float tau=6.2831853;
const vec3 cyan=vec3(.014,.77,1.);
const vec3 violet=vec3(.56,.116,1.);
const vec3 amber=vec3(1.,.49,.068);

#ifdef FLOW
// Sample the pump at launch, so a change in pressure travels along a
// stream. Both the ribbon and droplets follow the same ballistic path.
uniform float elapsed;
varying vec3 tint;
varying vec2 flow;
#ifdef DROPS
attribute float lip, seed;
#else
attribute vec4 port;
#endif

float noise1d(float n){
  return fract(631.9*sin(n*1.313));
}
vec2 radial(float a){
  return vec2(cos(a),sin(a));
}
void main(){
  const float g=9.81;
  const float pool=.36;
  float breakup=0.;
  float gust=0.;
  float scatter=0.;
  bool impact=false;
  #ifdef DROPS
    vec4 nozzle=vec4(position,lip);
    float n=seed+nozzle.x;
    float age=3.2*fract(seconds/3.2+noise1d(n));
    gust=noise1d(n+37.)-.5;
    scatter=noise1d(n+189.);
    breakup=scatter*scatter*.097;
    impact=seed>=366.;
    if(impact)age=.42*fract(seconds/.42+noise1d(n));
  #else
    vec4 nozzle=port;
    float age=3.2*(position.y+.5);
  #endif

  float a=nozzle.x;
  float tier=nozzle.y;
  float launch=elapsed-age;
  if(impact)launch-=tier<.5?1.24:(tier<1.5?1.9:2.61);
  float wave=.5+.5*sin(3.*a-2.*launch);
  float head, power, reach, sweep;
  if(tier<.5){
    float pressure=smoothstep(0.,2.,launch)*(1.-smoothstep(11.8,14.1,launch));
    head=.67+pressure*(1.65+1.62*wave);
    power=.57+.35*pressure;
    reach=8.35;
    sweep=.38;
    tint=mix(cyan,vec3(.29,.94,1.),wave*pressure);
  }else if(tier<1.5){
    power=smoothstep(4.,5.1,launch)*(1.-smoothstep(11.8,13.29,launch));
    head=1.76+power*(2.48+2.03*wave);
    reach=4.53;
    sweep=-.48;
    tint=mix(violet,vec3(.23,.34,1.),wave);
  }else{
    power=smoothstep(8.,9.1,launch)*(1.-smoothstep(11.6,12.86,launch));
    head=2.9+power*(3.58+1.16*wave);
    reach=5.85;
    sweep=.52;
    tint=mix(amber,vec3(1.,.79,.31),wave);
  }
  #ifdef DROPS
  if(power<.001){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    flow=vec2(0.);
    return;
  }
  #endif
  vec2 start=nozzle.z*radial(a);
  vec2 end=reach*radial(a+sweep+gust*breakup*1.38);
  float h=nozzle.w;
  float speed=sqrt(2.*g*head)*(1.-breakup);
  if(impact){
    h=pool+.01;
    start=end;
    end+=.75*scatter*radial(54.*gust);
    speed=.41+1.52*scatter;
  }
  float duration=(speed+sqrt(speed*speed+2.*g*(h-pool)))/g;
  float t=min(age,duration);
  float u=t/duration;
  vec2 path=mix(start,end,u);
  float y=h+speed*t-.5*g*t*t;
  vec4 eye=modelViewMatrix*vec4(path.x,y,path.y,1.);
  float d=length(eye.xyz);
  float light=power*(1.-smoothstep(38.,123.,d));
  #ifdef DROPS
    // Larger, soft splashes collect where the falling sheet hits the pool.
    float fade=light*(1.-smoothstep(.88,1.,u));
    if(seed>465.||seed<14.){
      gl_PointSize=clamp((impact?498.:308.)/max(1.,d),2.,58.);
      flow=vec2(5.7,fade*(impact?.07:.039)*scatter);
    }else{
      gl_PointSize=clamp((16.+13.*scatter)/max(1.,d),1.1,3.7);
      flow=vec2(1.98,fade*(.21+.49*scatter));
    }
  #else
    vec2 rate=(end-start)/duration;
    vec3 v=mat3(modelViewMatrix)*vec3(rate.x,speed-g*t,rate.y);
    vec2 tangent=v.xy*eye.z-eye.xy*v.z;
    vec2 across=vec2(-tangent.y,tangent.x)/max(.001,length(tangent));
    eye.xy+=across*position.x*(.247+.32*u+.003*d);
    float turbulence=.74+.26*cos((seconds-age)*61.+a*11.);
    flow=vec2(position.x*2.,light*turbulence*(1.-.5*u)*(1.-smoothstep(.94,1.,u)));
  #endif
  gl_Position=projectionMatrix*eye;
}

#else
uniform sampler2D grain;
uniform vec3 score;
varying vec3 point,up,sight;

float band(float d,float width){
  float aa=.0008+fwidth(d)*.49;
  return 1.-smoothstep(width-aa,width+aa,abs(d));
}
float flutes(float theta,float count){
  return abs(fract(theta/tau*count+.5)-.5);
}
float grit(vec2 p){
  return texture2D(grain,p/256.).r;
}
float lamp(float radius,float angle,float target,float count){
  vec2 delta=vec2(radius-target,flutes(angle,count)*target*tau/count);
  return 1./(1.+dot(delta,delta)*2.86);
}
void main(){
  vec2 p=point.xz;
  float r=length(p);
  float a=atan(p.y,p.x+.000001);
  float y=point.y;
  vec3 eye=normalize(sight);
  vec3 n=normalize(up);
  vec3 rgb;
  vec3 hue=mix(mix(cyan,violet,score.y),amber,score.z);
  if(r>9.79){
    // Blue basalt, divided into sixty-four wedge-shaped capstones.
    float seam=flutes(a,64.);
    float grainy=grit((p+y*.73)*103.);
    float joint=band(seam,.008);
    float glow=exp(-27.*abs(y-.208));
    float edge=pow(1.-abs(dot(n,eye)),3.);
    rgb=vec3(.041,.086,.107)*(.53+.89*grainy+.25*grit(p*8.));
    rgb+=vec3(.05,.105,.17)*edge;
    rgb=mix(rgb,vec3(.27,.109,.042),band(r-10.33,.043));
    rgb*=1.-joint*.86;
    rgb+=hue*(.28+score.x*.43)*(glow+.68*band(r-9.89,.017));
    rgb+=amber*band(seam-.08,.018)*band(r-10.09,.087);
    rgb+=vec3(.83,.96,.97)*band(y-.208,.009);
  }else if(y>.6){
    // Swirling bands of illuminated glass under the copper ribs.
    vec3 reflection=reflect(-eye,n);
    float rim=1.-max(0.,dot(n,eye));
    float rings=flutes(asin(clamp(n.y,0.,1.)),39.);
    float flute=flutes(a-.47*sin(asin(clamp(n.y,0.,1.))-.43),12.);
    float streak=pow(.5+.5*cos(reflection.x*12.+reflection.z*4.),14.);
    float stripe=exp(-9.*abs(reflection.y-.11));
    rgb=vec3(.006,.052,.111)+vec3(.045,.094,.138)*reflection.y;
    rgb+=vec3(.23,.42,.57)*(streak*.53+stripe*.83);
    rgb+=(.115+.27*score.x)*hue*(.29+flute+rim);
    rgb+=cyan*band(rings,.023)*.5;
    rgb+=hue*(.47+score.x*.31)*exp(-13.*abs(flute-.34));
    rgb*=.47+.53*smoothstep(.04,.19,flute);
    rgb+=vec3(.48,.85,1.)*rim*rim;
  }else{
    // Break up the underwater lamps and the reflection of the dome
    // using two scales of ripples. Each colour has its own circle of pools.
    float swell=.5+.5*sin(22.*r-5.1*seconds+2.1*sin(7.*a));
    float ripple=grit(p*vec2(19.,41.)+seconds*.83);
    float lobe=grit(p*vec2(5.,2.1)-seconds*.62);
    float wobble=(ripple-.5)*.19+(lobe-.5)*.22+.06*swell;
    float d=r+wobble;
    float theta=a+wobble/r;
    float outer=lamp(d,theta-tau/24.-.38,8.35,12.);
    float middle=lamp(d,theta-tau/32.+.48,4.53,16.);
    float inner=lamp(d,theta-tau/16.-.52,5.85,8.);
    float mirror=length(p-eye.xz*dot(eye.xz,p))+wobble;
    float shine=1.-smoothstep(2.41,3.07,mirror);
    rgb=vec3(.009,.055,.096)*(.55+.78*lobe);
    rgb+=cyan*(.16+score.x*.84)*outer;
    rgb+=violet*(.07+score.y*.98)*middle;
    rgb+=amber*score.z*inner;
    rgb+=hue*(.14+.18*score.x)*shine;
    rgb+=cyan*.21*exp(-1.85*(9.81-r));
    rgb*=.59+.37*swell+.63*ripple;
    rgb+=vec3(.44,.67,.84)*smoothstep(.78,1.,ripple)*lobe;
  }
  gl_FragColor=vec4(mix(rgb,vec3(.018,.072,.105),smoothstep(34.,133.,length(sight))),1.);
  #include <colorspace_fragment>
}
#endif
`}));function jt(e){let t=new R,n=new R,r=new L,i=new P(.112,.154,.165,10),a=new P(.084,.084,.061,10),o=[];for(let[e,s]of Vt.entries()){let{count:c,radius:l,height:u,start:d,lamp:f}=s;for(let s=0;s<c;s++){let p=d+s*It/c,m=l*Math.cos(p),h=l*Math.sin(p);o.push(p,e,l,u),e===0&&(t.dot(Rt,m*.962,u-.163,h*.962,.212,.162,.212),n.shape(a,0xc4ffff,m,u-.121,h,1.79,.43,1.79)),t.shape(i,Rt,m,u-.087,h),n.shape(a,f,m,u-.016,h),r.add(m,u+.044,h,f,e===1?.48:.78)}}for(let e=0;e<12;e++){let r=[];for(let t=0;t<=12;t++){let n=t/12*1.309,i=e*It/12+.47*Math.sin(n-.43),a=2.774*Math.cos(n);r.push(new d(a*Math.cos(i),.72+2.77*Math.sin(n),a*Math.sin(i)))}let i=new D(r);t.shape(new c(i,20,.078,6),Rt,0,0,0),n.shape(new c(i,20,.019,4),Bt,0,0,0,1.024,1.023,1.024)}function s(e,r,i,a,o=!1){let s=new x(e,i,6,96).rotateX(Math.PI/2);(o?n:t).shape(s,a,0,r,0)}return t.shape(new P(2.8,3.19,.486,72),zt,0,.54,0),s(3.052,.513,.047,4715775,!0),s(2.815,.735,.076,Rt),s(.618,3.431,.068,Rt),s(.55,3.462,.035,Bt,!0),t.mesh(e).name=`Aurora · bronze ribs and nozzles`,n.mesh(e,!0).name=`Aurora · running lights`,r.attach(e),o}function Mt(){let e=new b([[10.23,0],[10.27,.094],[10.48,.146],[10.48,.356],[10.41,.443],[10.36,.45],[9.834,.45],[9.801,.389],[9.801,.31]].map(([e,t])=>new s(e,t)),160),t=new ae(9.82,160).rotateX(-Math.PI/2).translate(0,.36,0),n=new p(2.75,72,24,0,It,0,Math.PI/2).translate(0,.72,0);return me([t,e,n])}function Nt(e){let t=[];for(let n=0;n<e.length;n+=4)for(let r=0;r<Lt;r++)t.push(e[n],e[n+1],e[n+2],e[n+3],r);let n=new re,r=new l(new Float32Array(t),5);return n.setAttribute(`position`,new f(r,3,0)),n.setAttribute(`lip`,new f(r,1,3)),n.setAttribute(`seed`,new f(r,1,4)),n}function Pt(e){let t=new F(1,1,1,100),n=new v;return n.setIndex(t.index),n.setAttribute(`position`,t.attributes.position),n.setAttribute(`port`,new h(new Float32Array(e),4)),n.instanceCount=e.length/4,n}function Ft(e){let n=new j;n.name=`Aurora`,n.position.set(xt.x,0,xt.z),e.add(n);let r=jt(n),i=new y(0),a=new y(-1),o=new y(new d),s=new A({uniforms:{grain:{value:Se()},seconds:i,score:o},vertexShader:`
      varying vec3 point, up, sight;
      void main(){
        point=position;
        up=normal;
        sight=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:kt}),c=new M(Mt(),s);c.name=`Aurora · water, dome and coping`,n.add(c);function l(e){return new A({uniforms:{seconds:i,elapsed:a},defines:e?{FLOW:1,DROPS:1}:{FLOW:1},vertexShader:kt,fragmentShader:`
        varying vec3 tint;
        varying vec2 flow;
        void main(){
          #ifdef DROPS
            vec2 xy=gl_PointCoord*2.-1.;
            float gain=exp(-flow.x*dot(xy,xy));
          #else
            float r=flow.x*flow.x;
            float gain=.88*exp(-41.*r)+.29*exp(-5.*r);
          #endif
          gl_FragColor=vec4(tint,gain*flow.y);
          #include <colorspace_fragment>
        }`,side:2,forceSinglePass:!0,blending:2,depthWrite:!1,transparent:!0})}let f=new M(Pt(r),l(!1)),p=new fe(Nt(r),l(!0));f.name=`Aurora · water arcs`,p.name=`Aurora · spray`;for(let e of[f,p])e.geometry.boundingSphere=new u(new d(0,6,0),12),n.add(e);return(e,n,s)=>{f.visible=p.visible=!s,i.value=s?0:e,a.value=n;let c=t.smoothstep;if(s){let e=n<0||n>=16?-1:Math.floor(n/4);e===3?o.value.set(.46,.18,0):o.value.set(+(e>=0),+(e>=1),+(e===2))}else{let e=n<4?Vt[0].count:n<8?Vt[0].count+Vt[1].count:r.length/4;f.geometry.instanceCount=e,p.geometry.setDrawRange(0,e*Lt),o.value.set(c(n,0,1)*(1-c(n,13,16)),c(n,4,5)*(1-c(n,12,15)),c(n,8,9.5)*(1-c(n,11.5,14)))}}}var It,Lt,Rt,zt,Bt,Vt,Ht=e((()=>{N(),_e(),Ot(),ge(),we(),I(),At(),It=2*Math.PI,Lt=486,Rt=9855040,zt=1190717,Bt=0xffd289,Vt=[{count:12,radius:2.662,height:1.85,start:It/24,lamp:4584703},{count:16,radius:9.09,height:.56,start:It/32,lamp:0xb693ff},{count:8,radius:.78,height:3.48,start:It/16,lamp:Bt}]}));function Ut(e){e.dot(sn,0,0,0,3.72,3.72,2.31);for(let t=-3;t<=3;t++){let n=t*.92;e.loop(t%2?H:cn,0,n,0,Math.sqrt(14-n*n),.14,0,Math.PI/2)}e.loop(G,0,0,0,5.71,.37,.42,1.23),e.loop(U,0,0,0,6.4,.09,.42,1.23),e.dot(W,4.32,4.34,1,.87,.87,.87)}function Wt(e){for(let t=0;t<=34;t++){let n=t/34*Math.PI*1.38,r=.04+1.21*Math.sin(t/34*Math.PI);e.dot(t<16?U:G,4.35*Math.cos(n+1.65),4.35*Math.sin(n+1.65),0,r,r,.57*r)}e.flare(H,.2,1,0,2.47),e.flare(U,3.22,3.94,0,1.43),e.flare(W,4.8,.27,0,.72)}function Gt(e){for(let t=-5;t<=5;t++){let n=1+8*Math.sin(.8*t+1)**2;e.box([H,sn,cn,W,G][Math.floor((t+5)*.45)],t,0,0,.64,n,.85),e.box(U,t,n*.5+.51,0,.64,.29,.85)}}function Kt(e){for(let t of[-1,1]){let n=[];for(let r=-16;r<=16;r++){let i=t*3.22*Math.sin(r*.27),a=t*3.22*Math.cos(r*.27);n.push([i,r*.55,a]),t===1&&r%2==0&&e.beam(U,.109,[i,r*.55,a],[-i,r*.55,-a])}e.beam(t===1?H:W,.48,...n)}}function qt(e){e.dot(0xff5934,0,0,0,3.2,3.2,2),e.loop(U,0,0,.1,3.7,.25);for(let t=0;t<16;t++){let n=Math.PI*t/8;e.shape(new ie,t%2?W:G,-4.96*Math.sin(n),4.96*Math.cos(n),0,.36,t%2?.7:1.28,.26,n)}}function Jt(e){e.shape(new ie,H,0,2.51,0,3.8,4.52,1.5,-.32),e.beam(W,.28,[-1.32,-1.66,0],[-.13,-3.48,0],[-2.25,-6.32,0],[.42,-8.42,0]);for(let t=0;t<3;t++)e.flare(U,2.5+t,-2*t,0,.62)}function Yt(e){let t=new p(1,10,8);for(let n=0;n<8;n++){let r=Math.PI*n/4;e.shape(t,n%2?W:cn,-3.2*Math.sin(r),3.2*Math.cos(r),0,1.26,2.75,.85,r)}e.dot(U,0,0,1.1,1.93,1.93,1.35)}function Xt(e){for(let t=-2;t<=2;t++)e.box(U,t,1,0,.21,8.2,.21);e.beam(H,.55,[-4.7,6,0],[-3.42,4,0],[-4,-1,0],[0,-3,0],[4,-1,0],[3.42,4,0],[4.7,6,0]),e.box(G,0,4.59,0,8,.42,.62),e.box(H,0,-4,0,1.32,2.1,1),e.box(sn,0,-5,0,6,.76,1)}function Zt(e){for(let t=0;t<4;t++){let n=[];for(let e=0;e<=18;e++){let r=Math.PI*e/18,i=5.9-t*1.38;n.push([Math.cos(r)*i,Math.sin(r)*i-2.8,t*.42])}e.beam([W,G,H,sn][t],.52,...n)}e.flare(U,0,-4.68,1,1.67)}function Qt(e){for(let t=0;t<3;t++)e.beam([W,G,U][t],.32,[-2,-3,0],[t+.5,-1,0],[t+2,2,0],[t+3,t+4,0]);e.flare(U,-2,-3,.5,3.74),e.flare(H,-3,3,0,1.31)}function $t(e){for(let t=0;t<3;t++)e.loop([sn,H,W][t],0,0,0,5.73,.27,t*Math.PI/3,1.19);e.dot(U,0,0,0,1.33,1.33,1.33)}function en(e){for(let t=-5;t<=5;t++)e.box(t<0?W:G,0,t,0,Math.sqrt(31-t*t)*2,.79,.52);e.beam(H,.39,[-6,-4,1],[-3,-2,1],[-1,-3,1],[2,1,1],[6,-4,1])}function tn(e){let t=[[-4,8,0],[-2,5,0],[-2,2,1],[0,-1,1],[4,-2,0],[3,-7,-1],[-1,-6,0],[0,-1,1]];for(let n=1;n<t.length;n++)e.beam(sn,.14,t[n-1],t[n]);for(let n of t.slice(0,-1))e.flare(U,...n,1.48)}function nn(e){for(let t=-1;t<=1;t++){let n=t===0?2.48:-1.74,r=t*6.6;e.dot(t===0?W:0xff5936,n,r,0,2.84,3.14,2.84);for(let t of[-1,1])e.box(U,n,r+t*2.7,0,3.45,.62,2);e.box(G,n,r-3.59,0,.49,1.5,.64)}}function rn(e){for(let t=-1;t<=1;t++){let n=new ie(1);e.shape(n,[W,H,cn][t+1],t*3.4,t?0:2,0,1.95,t?5:8,1.61,-.16*t)}}function an(e){e.beam(G,.83,[3,8,0],[-3,0,0],[3,0,0],[-3,-8,0]);for(let t=-1;t<=1;t++)e.flare(H,t*3.34,-10,0,.89)}function on(e,t,n,r,i,a,o,s,c){let l=ln[r];if(!l)return;let u=new Ke;l(u);let d=u.project(e,t,`Science and arts · `+l.name),f=Math.abs(i-26)>Math.abs(a),p=f?Math.sign(26-i)*Math.PI/2:a>0?Math.PI:0;d.geometry.computeBoundingBox();let m=(f?s:c)/2,h=d.geometry.boundingBox,g=o*(r>=100?.75:.58),_=Math.min((f?c:s)/13,(o-g-.9)/h.max.y,(g-.9)/-h.min.y),v=m+.35+_*(.95-h.min.z);return n.add(i+Math.sin(p)*(m+.36),g,a+Math.cos(p)*(m+.36),[5147563,0x9d5161,6573466][r%3],_*11),d.rotation.y=p,d.scale.setScalar(_),d.position.set(i+Math.sin(p)*v,g,a+Math.cos(p)*v),e=>{d.rotation.y=p+.126*Math.sin(r+e*.57),d.position.y=g+.51*Math.sin(e*.85+r),(l===$t||l===qt||l===Yt)&&(d.rotation.z=e*.18)}}var H,sn,U,W,G,cn,ln,un=e((()=>{N(),Ge(),H=5439474,sn=3508991,U=0xffefac,W=0xff438b,G=0xff9933,cn=0xb765ff,ln={2:Zt,5:Jt,7:Gt,9:Wt,12:en,14:Xt,16:qt,18:Yt,21:Qt,111:nn,113:Ut,119:$t,217:tn,222:Kt,224:rn,227:an}}));function dn(e){let t=new R,n=new k(1),r=19,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(e,r,a,o){for(let s=0;s<11;s++){let c=2.4*s,l=s===0?0:1.38*i()**.4,u=s===0?1.34:.57+i()*.66,d=o?[0xaa3628,0xe66627,9713468,7815224]:[1399371,1993061,1128512,2585450];t.shape(n,d[s%4],e+l*Math.sin(c),r+.79-l+i(),a+l*Math.cos(c),u,u*.81,u,c,2*c)}}function o(){let n=t.mesh(e);n.name=`Copper maples and evergreen canopy`,Array.isArray(n.material)||n.material.dispose(),n.material=new A({uniforms:{leaves:{value:Se()}},vertexColors:!0,vertexShader:`varying vec3 world,ink,surface;
 void main(){
 world=position;
 surface=normal;
 ink=color;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:`uniform sampler2D leaves;
 varying vec3 world,ink,surface;
 void main(){
 vec2 uv=world.xz+vec2(.74,-.84)*world.y;
 float blade=texture2D(leaves,uv*.079).r;
 float mass=texture2D(leaves,uv*.012).r;
 float vein=texture2D(leaves,uv*.27).r;
 float d=length(cameraPosition-world);
 float edge=1.-abs(dot(normalize(world-cameraPosition),surface));
 float cover=blade+.58*mass+.3*vein;
 if(cover<.53+.26*edge)discard;
 vec3 color=ink*(.17+.69*cover*cover)*(.72+.5*surface.y);
 color+=vec3(.01,.12,.13)*pow(edge,3.)*mass;
 color=mix(color,vec3(.007,.043,.061),smoothstep(20.,128.,d)*.72);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`})}return{cluster:a,finish:o}}var fn=e((()=>{N(),we(),I()}));function pn(e,t,n){let r=new o(new se,pe(e,t,!0),1e3),i=new ce,a=new O,s=new L,c=[],l=0;for(let o=0;o<3;o++){let u=23+o*11;for(let d=0;d<u;d++){let f=(d+n()*.36)*Math.PI*2/u,p=156+o*66+n()*15,m=26+p*Math.cos(f),h=p*Math.sin(f),g=19+(.24+.76*Math.max(0,Math.cos(f-2.59)))*(56+o*79)*n(),_=16+n()*14,v=15+n()*13,y=n(),b=n();if(.78*m+h<-300||m<0&&Math.abs(h-65)<31||m<0&&Math.abs(h+.32*m)<30&&g>85)continue;let x=o===1&&d===16?38:o===2&&d===24?81:g;function S(e,t,n,o,s,c=0,u=0){r.setMatrixAt(l,i.makeScale(t,n,o).setPosition(m+c,e,h+u)),r.setColorAt(l++,a.setRGB(s,y,b))}S(x/2,_,x,v,0);let C=on(e,t,s,o*100+d,m,h,x,_,v);if(C&&c.push(C),S(x+.44,_+.32,.88,v+.32,.5),S(x+.94,_+.36,.16,v+.36,1),S(x+3,_*.6,4.5,v*.7,0),x>65){S(x+8,.33,11,.33,1);for(let e of[-1,1])S(x*.58,.21,x*.7,.26,1,e*_/2,-Math.sign(h)*v/2)}}}return r.count=l,e.add(r),s.attach(e),()=>{for(let e of c)e(t.value)}}function mn(){let e=[],t=[9778499,0xeb9441,1402221,8147577,1589625,3297614],n=[0xff9054,0xefa564,9240558,0xfc85ee,6215423];function r(r,i,a,o,s){let c=e.length;e.push({x:r,z:i,yaw:a,gear:o,height:.94+c*17%13*.01,coat:t[c%6],accent:n[c%5],walk:s})}for(let[e,t]of[.46,.61,1.74,2.28,2.98,3.21,4.56,4.77,5.4].entries()){let n=11.72+e%2*.4;r(48+n*Math.cos(t),-30+n*Math.sin(t),-Math.PI/2-t,e%2?`umbrella`:`phone`)}for(let e=0;e<15;e++){let t=e*2.4+(e===13?.19:0),n=23.86+e%3*.75;r(n*Math.cos(t),n*Math.sin(t),-Math.PI/2-t,e%3==0?`phone`:e%3==1?`pack`:`umbrella`)}return r(33,-14,-1,`umbrella`,[38,-9,9]),r(31,-6,1,`pack`,[47,-13,19]),r(35,-10,2.7,`cap`,[19,-6,2]),r(45,-46,-1.3,`umbrella`,[35,2,11]),r(46,-44,-1.4,`cap`,[30,1.5,15]),r(33,17,1.4,`umbrella`,[43,9,23]),r(-25,-38,1.5,`phone`,[34,-4,17]),r(78,-34,.2,`phone`),r(79,-33,-2.4,`umbrella`),r(76,-29,-1.7,`pack`,[5,18,14]),r(70,-32,-1.2,`umbrella`,[12,-1,6]),e}function hn(e,t,n){let r=pn(e,t,n),i=new j;i.position.set(67,35,4),e.add(i);let a=Qe(i),o=be(e,new d,mn()),s=new R,c=new R,l=new L,u=new C(1,1,8),f=new de(1),p=1849667,m=0xb27543,h=0xffb658,g=6879487,_=new P(.83,1,.36,20);function v(e,t,r){let i=r%2?h:g;s.shape(_,p,e,.21,t),s.tube(m,e,.405,t,.91,.064),s.tube(p,e,2.58,t,.095,4.68);for(let n of[1,3.73,4.94])s.tube(m,e,n,t,.16,.16);c.tube(i,e,4.36,t,.128,1.02),l.add(e,4.37,t,i,1.18);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=.25+n()*.4;s.shape(u,r%2?2714454:4489318,e+.58*Math.cos(i),.43+a/2,t+.58*Math.sin(i),.17,a,.17,.35*Math.cos(i))}}wt.forEach(({x:e,z:t},n)=>v(e,t,n));let y=dn(e);function b(e,t,r){let i=6+n()*8;s.tube(4796711,e,2,t,.24,4);let a=r%4==1;for(let r=0;r<7;r++){let o=r*2.4,s=n()*2.2;y.cluster(e+s*Math.sin(o),i*.36+r*i*.065,t+s*Math.cos(o),a)}for(let r=0;r<18;r++){let o=r*1.22,s=2.36+n();c.tube(a?h:g,e+s*Math.cos(o),i*.47+Math.sin(o*1.86),t+s*Math.sin(o),.049,.124)}}function x(e,t,n,r){let i=n?1.8:r*6,a=n?r*6:1.8;s.box(p,e,.44,t,i,.88,a),s.box(m,e,.87,t,i+.24,.11,a+.24),c.box(h,e,.76,t,i+.06,.032,a+.06);for(let i=0;i<r;i++){let a=(i-(r-1)*.5)*6,o=n?e:e+a,c=n?t+a:t;b(o,c,i);for(let e=-2;e<3;e++)s.shape(f,3433564,n?o:o+e,1.03,n?c+e:c,.84,.55,.8)}}x(-34.2,-8,!0,16),x(66,-58.6,!1,7),x(4,42.38,!1,13),x(87,22,!0,6);for(let e=0;e<18;e++){let t=3+e*3.2;s.box(p,111,6,t,17,12,3.26);for(let e=0;e<4;e++)c.box([1194321,2184051,0xa67a53,6043204][Math.floor(n()*4)],102.4,1.52+e*3,t,.1,2.75,2.94)}return y.finish(),s.mesh(e),c.mesh(e,!0),l.attach(e),e=>{r(),a(t.value),o(t.value,0,e)}}var gn=e((()=>{un(),fn(),N(),Ot(),I(),ge(),Ze(),he(),ye()}));function _n(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createBufferSource();n.buffer=qe(e),n.loop=!0;let r=e.createGain();r.gain.value=.23,n.connect(r).connect(t),n.start();let i=e.createStereoPanner(),a=e.createGain();a.gain.value=0,a.connect(i).connect(t);let o=e.createBiquadFilter();o.type=`bandpass`,o.Q.value=.5;let s=e.createGain();s.gain.value=.62,n.connect(o).connect(s).connect(a);let c=new Set;function l(t){for(let[n,r]of[1,1.5,2,2.51,3].entries()){let i=e.createOscillator();i.frequency.value=t*r;let o=e.createGain(),s=e.currentTime+.13*n;o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.086/(n+1),s+.046),o.gain.exponentialRampToValueAtTime(1e-4,s+3.48),i.connect(o).connect(a),i.start(s),i.stop(s+3.5),c.add(i),i.onended=()=>c.delete(i)}}function u(n){for(let[r,i]of(n?[587.33,880]:[880,587.33]).entries())for(let n of[1,2.012,3.008]){let a=e.createOscillator(),o=e.createGain(),s=e.currentTime+.217*r;a.frequency.value=i*n,o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.038/(n*n),s+.023),o.gain.exponentialRampToValueAtTime(1e-4,s+1.88/n),a.connect(o).connect(t),a.start(s),a.stop(s+1.9/n),c.add(a),a.onended=()=>c.delete(a)}}let d=e.createBiquadFilter();d.type=`bandpass`,d.Q.value=8;let f=e.createGain();f.gain.value=0,n.connect(d).connect(f).connect(t);let p,m=``,h;function g(){h=-1,p=void 0,m=``;for(let e of c)e.stop();c.clear()}let _=e.createBiquadFilter();_.type=`lowpass`,_.Q.value=2.5;let v=e.createGain();v.gain.value=0,n.connect(_).connect(v).connect(t);function y(t,n,c=`plaza`){let y=xt.x-t.position.x,b=xt.z-t.position.z,x=Math.hypot(y,b),S=t.rotation.y,C=e.currentTime;i.pan.setTargetAtTime(.84*(y*Math.cos(S)-b*Math.sin(S))/Math.max(1,x),C,.09);let w=c===`deck`,T=t.position.y,E=Math.min(1,T/160),ee=c===`ascent`||c===`descent`;p!==void 0&&m===c&&(c===`ascent`&&p<159.81&&T>=159.81&&u(!0),c===`descent`&&p>9.61&&T<=9.61&&u(!1)),p=T,m=c;let D=ee?Math.min(1,Math.max(0,Math.min(160.12-T,T-8.82)/7)):0;d.frequency.setTargetAtTime(81+52*D,C,.22),f.gain.setTargetAtTime(ee?.9*D+.18:0,C,.16),r.gain.setTargetAtTime(c===`plaza`?.23:w?.15:.035,C,.23),_.frequency.setTargetAtTime((w?510:175)+110*Math.sin(C*.81)+42*Math.sin(C*2.1),C,.38);let te=c===`ascent`&&T>=160.11;v.gain.setTargetAtTime(c===`plaza`?0:w||te?.49:.2*E,C,.24),a.gain.setTargetAtTime(c===`plaza`?1/(1+(x/23)**2):0,C,.16);let O=Math.floor(n/4);h===void 0&&(h=O),O!==h&&(O>=0?l([220,293.66,369.99,246.94][O]):g(),h=O);let k=n<0?0:Math.sin(Math.PI*n/16);o.frequency.setTargetAtTime(920+3300*k,C,.19),s.gain.setTargetAtTime(.53+.55*k,C,.17)}return t.gain.setTargetAtTime(.94,e.currentTime,.08),{reset:g,update:y,dispose(){t.disconnect(),g(),n.stop()}}}function vn(){return Me(_n)}var yn=e((()=>{Xe(),Ot()}));function bn(e,t,n,r,i){let a=r.clone().sub(n),o=n.clone().lerp(r,.5),s=Tn.clone().scale(i,a.length(),i);s.applyQuaternion(new ue().setFromUnitVectors(Cn,a.normalize())),e.shape(s,t,o.x,o.y,o.z)}function xn(e,t,n){return new d(e*Math.cos(n),t,-e*Math.sin(n))}function K(e,t,n,r,i,a,o,s){let c=xn(n,r,i);e.shape(wn.clone().scale(a,o,s).rotateY(i+Math.PI/2),t,c.x,r,c.z)}function q(e,t,n,r,i,a){e.shape(new P(n,n,a,144,1,!0),t,0,r,0),i<=0||(e.shape(new P(n-i,n-i,a,144,1,!0).scale(-1,1,1),t,0,r,0),e.shape(new _(n-i,n,144).rotateX(-Math.PI/2),t,0,r+a/2,0),e.shape(new _(n-i,n,144).rotateX(Math.PI/2),t,0,r-a/2,0))}function Sn(e,t,n,r,i=`#9bfff5`,a=`#081b27`){let o=document.createElement(`canvas`);o.width=1024,o.height=256;let s=o.getContext(`2d`);s.fillStyle=a,s.fillRect(0,0,1024,256),s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=i,s.font=`bold 47px monospace`,s.fillText(t,512,53,940),s.fillStyle=`#fff3d9`,s.shadowColor=`#ff994c`,s.shadowBlur=13,s.font=`600 116px Space, sans-serif`,s.fillText(e,512,158,930);let c=new le(o);return c.colorSpace=ne,c.anisotropy=4,new M(new F(n,r),new oe({map:c}))}var Cn,wn,Tn,En=e((()=>{N(),Cn=new d(0,1,0),wn=new se,Tn=new P(1,1,1,8)}));function Dn(e){let{skin:t,hair:n,scarf:r,act:i}=e,a=new R,o=i===`coffee`||i===`watch`,s=i===`photo`||i===`scope`||i===`watch`;a.dot(n,0,.033,-.026,.129,.148,.134),a.dot(t,0,-.008,.022,.107,.123,.106),a.shape(Y,t,0,-.018,.13,.014,.018,.013);for(let e of[-1,1]){let s=.044*e;a.shape(zn,t,.108*e,-.008,.012,.017,.037,.024),a.shape(zn,2694436,s,.006,.117,.012,.009,.006),a.shape(zn,Rn,s-.003,.009,.123,.003,.003,.002),a.box(n,s,.035,.113,.041,.008,.008,e*-.112),a.box(8796215,e*.012,-.057,.12,.027,.005,.006,e*.187),a.shape(Y,n,.096*e,.065,-.012,.033,.083,.078),o&&(a.shape(new x(.036,.003,4,16),Ln,s,.006,.132),a.box(J,e*.089,.009,.074,.005,.006,.119)),(i===`point`||i===`map`)&&a.shape(zn,r,.118*e,-.053,.024,.01,.019,.01)}if(o&&a.box(Ln,0,.008,.132,.021,.005,.005),s)a.dot(r,0,.108,-.014,.147,.097,.148),a.tube(r,0,.083,-.012,.147,.044),a.tube(J,0,.077,-.012,.148,.011),i===`photo`&&a.shape(Y,r,0,.206,-.033,.044,.039,.044),i===`scope`&&a.shape(Y,r,0,.074,.12,.135,.012,.099);else{for(let e=-2;e<=2;e++)a.shape(Y,n,e*.036,.099-e*.008,.071,.048,.043,.041);i===`map`&&a.shape(Y,n,0,.129,-.124,.092,.096,.095),i===`point`&&(a.shape(Y,n,0,-.033,-.152,.075,.158,.079,0,.32),a.tube(r,0,.046,-.14,.079,.022))}let c=i===`point`?-.34:i===`coffee`?.29:0,l=Nn(e)?.255:i===`watch`?-.19:i===`photo`?.08:0;return a.mesh(new j,!0).geometry.rotateX(l).rotateY(c).translate(0,1.57,.048)}function On(e,t){let{coat:n,scarf:r,skin:i,act:a}=t,o=a===`point`||a===`coffee`,c=a===`scope`?5587257:a===`map`?3623523:2568514;for(let t of[-1,1]){let n=t*(o?.112:.143),r=t*(a===`scope`?-.084:.054),i=X(n*.91,.475,r+.035);bn(e,c,X(t*.099,.898,0),i,.094),e.shape(Y,c,i.x,i.y,i.z,.093,.093,.093),bn(e,c,i,X(n,.143,r),.077),e.tube(Fn,n,.141,r,.085,.122),e.tube(Ln,n,.16,r,.087,.014),e.shape(Y,Fn,n,.077,r+.045,.091,.066,.146),e.box(In,n,.025,r+.046,.16,.05,.255)}let l=o?.717:.873,u=[[.242,l],[.247,l+.035],[.201,1.06],[.23,1.28],[.194,1.37],[.08,1.404]];if(e.shape(new b(u.map(([e,t])=>new s(e,t)),14),n,0,0,0,1,1,.795),e.shape(Y,n,0,1.319,0,.254,.091,.164),e.tube(i,0,1.442,.017,.072,.152),e.box(In,0,1.13,.18,.017,.48,.018),e.shape(new P(.137,.153,.1,14),r,0,1.414,.012,1,1,.99,0,.073),e.box(r,-.086,1.286,.183,.075,.239,.028,-.15),e.box(Rn,-.099,1.203,.198,.077,.011,.004,-.15),e.shape(Y,n,0,1.33,-.121,.196,.097,.099),a===`scope`||a===`photo`){for(let t of[-1,1])e.box(J,t*.144,1.254,.132,.049,.265,.042,t*.125),e.box(J,t*.128,1.285,-.134,.05,.208,.067);e.soft(J,0,1.114,-.22,.327,.418,.16),e.box(In,0,1.076,-.305,.241,.147,.038),e.box(r,0,1.11,-.327,.249,.017,.008),e.box(Ln,.078,1.104,-.333,.015,.041,.008),e.box(Rn,0,1.213,-.303,.04,.04,.008,Math.PI/4)}else e.box(J,.018,1.156,.168,.042,.573,.037,.69),e.box(J,.018,1.156,-.174,.042,.573,.037,.69),e.soft(a===`watch`?9654584:J,.203,.926,.006,.117,.229,.314),e.box(Ln,.265,.949,.014,.019,.041,.068)}function kn(e,t,n,r){e.box(J,t,n,r,.186,.096,.014),e.box(8584948,t,n,r-.008,.174,.086,.004);for(let i=0;i<9;i++){let a=.016+.012*(i*7%4),o=t+i*.016-.071;e.box(1127755,o,n-.039+a*.5,r-.011,.014,a,.002),e.box(i%3?0xffb550:0xff4e96,o,n-.04+a,r-.012,.013,.004,.002)}e.shape(zn,Rn,t+.069,n,r-.014,.011,.011,.003),e.shape(zn,Ln,t-.067,n+.022,r+.008,.016,.016,.006),e.shape(zn,J,t-.067,n+.022,r+.014,.011,.011,.003)}function An(e,{act:t,coat:n,skin:r,scarf:i}){function a(t,a,o){let s=X(t*.202,1.314,.016),c=a.clone().lerp(o,.844);bn(e,n,s,a,.079),e.shape(Y,n,s.x,s.y,s.z,.082,.082,.084),e.shape(Y,n,a.x,a.y,a.z,.079,.079,.08),bn(e,n,a,c,.069),bn(e,In,a.clone().lerp(c,.783),c,.07),bn(e,i,a.clone().lerp(c,.8),a.clone().lerp(c,.86),.071),e.shape(Y,r,o.x,o.y,o.z,.047,.056,.052),e.shape(zn,r,o.x-t*.034,o.y+.025,o.z-.012,.021,.018,.03)}let o=e=>a(e,X(.266*e,1.097,-.042),X(.172*e,.987,.131));if(t===`photo`){kn(e,0,1.552,.427);for(let e of[-1,1])a(e,X(.228*e,1.277,.281),X(.124*e,1.526,.422))}else if(t===`point`)o(-1),a(1,X(.235,1.364,.271),X(.21,1.477,.461)),bn(e,r,X(.19,1.503,.469),X(.167,1.547,.53),.014);else if(t===`scope`){for(let t of[-1,1]){let n=t*.055;a(t,X(t*.251,1.25,.242),X(t*.121,1.512,.283)),e.tube(J,n,1.574,.26,.052,.191,0,Math.PI/2),e.tube(Ln,n,1.574,.327,.055,.018,0,Math.PI/2),e.tube(2398639,n,1.574,.356,.044,.009,0,Math.PI/2),bn(e,J,X(t*.122,1.427,.086),X(t*.067,1.552,.226),.008)}e.box(J,0,1.574,.281,.166,.028,.068)}else if(t===`map`)a(1,X(.287,1.092,.149),X(.223,1.264,.383)),kn(e,.131,1.278,.397),a(-1,X(-.201,1.098,.148),X(.004,1.261,.371));else if(t===`coffee`)o(1),a(-1,X(-.237,1.068,.064),X(-.165,1.195,.287)),e.shape(new P(.052,.04,.139,12),Rn,-.109,1.209,.302),e.tube(J,-.109,1.278,.302,.056,.016),e.tube(0xc76538,-.109,1.212,.302,.05,.063);else for(let e of[-1,1])a(e,X(.24*e,1.123,-.156),X(.032*e,.986,-.254))}function jn(e){let t=new y(0),n=new o(new F(1.12,.85).rotateX(-Math.PI/2),new A({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 q;
        void main(){
          q=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 q;
        void main(){
          gl_FragColor=vec4(.003,.009,.026,.81*(1.-smoothstep(.11,1.,dot(q,q))));
        }`}),Pn.length);return Mn.forEach((r,i)=>{let a=new R;On(a,r),An(a,r);let o=a.mesh(e,!0);o.name=`Skywalk guest · `+r.act;let s=o.geometry;o.geometry=me([s,Dn(r)]);let c=new Float32Array(o.geometry.attributes.position.count);r.act!==`photo`&&r.act!==`scope`&&c.fill(1,s.attributes.position.count),o.geometry.setAttribute(`glance`,new ee(c,1));let{x:l,z:u}=Pn[i];o.position.set(l,0,u),o.scale.setScalar(r.size),o.rotation.y=r.a+Math.PI/2+r.turn,n.setMatrixAt(i,new ce().makeRotationY(o.rotation.y).setPosition(l,.006,u)),o.material.onBeforeCompile=e=>{e.uniforms.guestTime=t,e.vertexShader=`uniform float guestTime; attribute float glance;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        float scan=.21*glance*sin(.87*guestTime+modelMatrix[3].z);
        float c=cos(scan),s=sin(scan);
        transformed.xz=mat2(c,-s,s,c)*position.xz;
        float lift=sin(guestTime*1.57+modelMatrix[3].x)*smoothstep(.92,1.41,position.y);
        transformed.y+=lift*.008;
        transformed.z+=lift*.006;
        float key=.53+.39*max(0.,dot(normal,vec3(-.31,.71,.63)));
        vec3 rim=vec3(.022,.081,.13)*pow(max(0.,normal.x),3.);
        vec3 warm=vec3(.14,.05,.013)*max(0.,-normal.y+.25*normal.z)*smoothstep(.1,1.1,position.y);
        vColor.rgb=vColor.rgb*key+rim+warm;
      `)}}),n.name=`Skywalk · contact shadows`,e.add(n),(e,n)=>{t.value=n?0:e}}var Mn,Nn,Pn,J,Fn,In,Ln,Rn,Y,zn,X,Bn=e((()=>{N(),_e(),I(),Ne(),En(),Mn=[{a:-1.61,turn:.12,size:1.015,coat:0xc64b38,scarf:0xffae58,skin:0xc78461,hair:2630186,act:`photo`},{a:-1.565,turn:-.27,size:.958,coat:2197402,scarf:0xa5fff3,skin:0xe8af7c,hair:7685173,act:`point`},{a:.09,turn:.17,size:1.067,coat:0xb77633,scarf:6803410,skin:8867642,hair:2892068,act:`scope`},{a:1.19,turn:.73,size:.984,coat:7618430,scarf:0xff989a,skin:0xaa6d4a,hair:2235689,act:`map`},{a:1.25,turn:-.97,size:1.034,coat:4223342,scarf:0xffbb64,skin:0xd89668,hair:0xb1a092,act:`coffee`},{a:2.3,turn:-.56,size:.99,coat:3757692,scarf:0xe95d38,skin:0xecaa79,hair:3482412,act:`watch`}],Nn=e=>e.act===`map`||e.act===`coffee`,Pn=Mn.map(e=>({...Ie(Nn(e)?15.99:21.48,e.a),r:Nn(e)?.72:.65})),J=1516342,Fn=1383464,In=2307140,Ln=0x997040,Rn=0xffefcb,Y=new p(1,8,6),zn=new p(1,6,4),X=(e,t,n)=>new d(e,t,n)})),Vn,Hn=e((()=>{Vn=`varying vec2 film;
uniform float height;
uniform sampler2D grain;
void main(){
  // Small beads catch the light while longer drops slip down the glass.
  vec2 uv=film*vec2(44.,39.);
  float slip=texture2D(grain,vec2(floor(uv.x)+.5,.5)/256.).r;
  uv.y+=height*.076*smoothstep(.82,.96,slip);
  vec2 off=vec2(texture2D(grain,(floor(uv)+.5)/256.).r,texture2D(grain,(floor(uv)+8.5)/256.).r);
  vec2 p=fract(uv)-.25-.46*off;
  p.y*=1.-.77*smoothstep(.82,.96,slip);
  float radius=.117*off.x;
  float edge=1.-smoothstep(.013,.051,abs(length(p)-radius));
  float light=.33+.55*smoothstep(-.023,.033,-p.y);
  float halo=exp(-23.*(min(film.x,1.-film.x)));
  gl_FragColor=vec4(.72,.94,1.,.018+.059*halo+.26*light*edge*smoothstep(.26,.78,off.x));
}
`}));function Un(){let e=document.createElement(`canvas`);e.width=768,e.height=384;let t=e.getContext(`2d`),n=new le(e);n.colorSpace=ne;let r=new oe({map:n}),i=-1,a=!1;return{mount(e,t){let n=new F(.79,.79),i=n.attributes.uv;for(let e=0;e<i.count;e++)i.setX(e,(i.getX(e)+ +(t>0))/2);let a=new M(n,r);a.position.set(-t*.313,1.43,.117),e.add(a)},update(e,r){let o=Math.round(e/.3048);if(i!==o||a!==r){i=o,a=r,t.fillStyle=`#061721`,t.fillRect(0,0,768,384),t.fillStyle=`#8ffff2`,t.font=`bold 26px monospace`,t.textAlign=`center`,t.fillText(r?`S E A T T L E   C E N T E R`:`O B S E R V A T I O N   D E C K`,384,60),t.fillStyle=`#ffdaad`,t.shadowColor=`#ff7a20`,t.shadowBlur=13,t.font=`bold 135px Space, sans-serif`,t.fillText(String(o),277,236,296),t.font=`bold 71px Space, sans-serif`,t.fillText(`FT`,502,235),t.shadowBlur=0,t.fillStyle=`#8efeee`;for(let e of[-1,1])t.font=`bold 113px sans-serif`,t.fillText(r?`↓`:`↑`,384+e*295,228);for(let e=0;e<=52;e++){let n=e%5==0?34:16;t.fillStyle=e*10>o?`#2b5363`:`#8effef`,t.fillRect(69+e*12,307-n*.5,6,n)}n.needsUpdate=!0}}}}function Wn(e){let n=new j;n.name=`Helix · observation car`,e.add(n);let r=new R,i=new R;r.box(Jn,0,-.12,0,3.05,.24,2.88),r.box(Gn,0,3.02,0,3.05,.14,2.88),r.box(Jn,0,1.48,1.42,3.02,2.98,.13);let a=new R;for(let e of[-1,1]){let t=e*1.445;r.box(Gn,t,.145,0,.17,.29,2.85),r.box(Gn,t,1.42,.975,.17,2.95,.87),r.box(Gn,t,2.84,0,.17,.28,2.85),a.box(Gn,t,-1.47,0,.12,3.02,2.84);for(let n=0;n<8;n++)r.box(Kn,t*.932,1.5,n*.101+.56,.094,2.7,.019),i.box(n%4==0?Xn:3430502,e*1.296,1.53,n*.101+.56,.023,1.77,.012);r.box(qn,t*.91,.81,0,.086,.076,2.71),i.box(Yn,t*.92,2.88,0,.1,.023,2.77),r.box(Gn,t*.96,1.42,-1.32,.117,2.94,.145),i.box(Xn,t*.91,1.48,-1.26,.021,2.69,.021),i.box(Yn,t*.94,.17,0,.021,.043,2.76),r.box(qn,t*.94,1.43,-1.208,.036,2.84,.035),i.box(Xn,e*.81,1.44,1.344,.021,2.7,.018)}let o=a.mesh(n);o.position.y=2.94;for(let e=-8;e<=8;e++)r.box(Kn,e*.158,.006,0,.008,.008,2.83),r.box(Kn,e*.158,2.922,0,.068,.08,2.78);r.box(Jn,0,2.87,-1.345,2.89,.22,.14),i.box(Yn,0,2.731,-1.276,2.63,.026,.038),r.mesh(n),i.mesh(n,!0);let s=new R;s.box(Jn,0,.123,-1.345,2.89,.246,.14),s.box(qn,0,.67,-1.255,2.62,.05,.07),s.box(Yn,0,.645,-1.236,2.61,.013,.025),s.box(Yn,0,.24,-1.247,2.6,.023,.027);let c=s.mesh(n,!0),l=new y(0),u=new M(new se(2.85,2.64,2.76),new A({uniforms:{height:l,grain:{value:Se()}},side:1,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 film;
   void main(){
     film=uv;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Vn}));u.position.y=1.53,n.add(u);let d=Sn(`SPACE NEEDLE`,`S E A T T L E    •    1 9 6 2`,1.44,.37);d.position.set(0,1.67,1.32),d.rotation.y=Math.PI,n.add(d);let f=Un(),p=[-1,1].map(e=>{let t=new j,r=new R,i=new R;r.box(1653064,0,1.49,0,1.43,2.98,.065);for(let e=0;e<16;e++)r.box(3628138,(e-7.5)*.087,1.49,.041,.026,2.83,.017);for(let t of[-1,1]){i.box(t===e?Yn:Xn,t*.673,1.49,.066,.019,2.85,.046);let n=1.43+t*.41;r.box(qn,-e*.297,n,.084,.816,.04,.06),i.box(Yn,-e*.297,n,.118,.816,.009,.005)}return r.box(qn,e*.093,1.43,.083,.036,.82,.073),r.mesh(t),i.mesh(t,!0),f.mount(t,e),n.add(t),t.position.z=-1.384,t});return{cab:n,update(e,n,r,i){l.value=r,u.visible=e<1,c.position.y=-.74*t.smoothstep(e,.2,1),c.visible=e<1,o.visible=e>0,o.scale.y=Math.max(.001,e),e>0&&f.update(r,i);for(let t=0;t<2;t++)p[t].visible=e>0&&n<1,p[t].position.x=(t?1:-1)*(.707+1.49*(1-e+n))}}}var Gn,Kn,qn,Jn,Yn,Xn,Zn=e((()=>{N(),I(),En(),we(),Hn(),Gn=665912,Kn=5932947,qn=0xe6a163,Jn=463647,Yn=0xffc478,Xn=7340010})),Qn,$n=e((()=>{Qn=`varying vec4 screen;
varying vec3 p;
uniform sampler2D reflection,grain;
uniform float time;
float tex(vec2 q){return texture2D(grain,q/256.).r;}
float mark(float t,float s){
 float a=max(.0003,fwidth(t)*.61);
 return 1.-smoothstep(s-a,s+a,abs(t));
}
void main(){
 vec2 q=p.xz;
 float r=length(q);
 float angle=atan(q.y,q.x);
 float rotation=angle/6.283185307;
 vec2 block=vec2(rotation*128.,(r-16.)*2.);
 block.x+=.5*mod(floor(block.y),2.);
 float speck=tex(q*181.);
 float puddle=tex(q*.97)+.34*tex(q*6.2);
 float wet=smoothstep(.13,.84,puddle);
 float seam=max(mark(abs(fract(block.x)-.5)-.5,.006),mark(abs(fract(block.y)-.5)-.5,.007));
 vec3 rock=mix(vec3(.023,.057,.083),vec3(.055,.086,.107),tex(floor(block)+.5));
 rock*= (.55+.8*speck)*(1.-.62*wet);
 vec2 rain=q*1.9;
 vec2 cell=floor(rain);
 float phase=tex(cell+.5);
 vec2 shift=vec2(tex(cell-.5),tex(cell+11.5))-.5;
 float age=fract(time*.91+phase*23.4);
 float rings=mark(length(fract(rain)-.5-shift*.39)-age*.71,.009)
   *max(0.,1.-age*2.44)*smoothstep(17.6,19.,r)*(.23+.67*wet);
 vec2 warp=vec2(tex(q*vec2(78.,178.)),tex(q*vec2(47.,91.)))-.5;
 warp+=(tex(q*6.8)-.5)*.25+rings*.34;
 vec2 uv=screen.xy/screen.w*vec2(.5,-.5)+.5;
 vec2 rough=warp*vec2(.022,.068)*(1.33-wet);
 vec3 image=texture2D(reflection,uv+rough).rgb*.59;
 image+=texture2D(reflection,uv-rough*.8).rgb*.41;
 float fresnel=1.-normalize(cameraPosition-p).y;
 vec3 color=rock+image*(.14+wet*.63)*(.32+.73*fresnel);
 color*=1.-.69*seam;
 // Sunburst bearing scale, inlaid in the edge of the walking band.
 float minor=abs(fract(rotation*360.+.5)-.5);
 float major=abs(fract(rotation*36.+.5)-.5);
 float tick=mark(minor,.024)*mark(r-20.65,.09);
 tick+=mark(major,.009)*mark(r-20.56,.178);
 float inset=mark(r-20.8,.012)+mark(r-20.83,.004)+mark(r-16.32,.018);
 float compass=mark(fract(rotation*8.+.5)-.5,.0019)*mark(r-20.28,.105);
 color=mix(color,vec3(.44,.232,.097)*(.66+.39*speck),clamp(tick+inset,0.,1.));
 color+=vec3(.09,.71,.72)*compass;
 float edge=abs(21.98-r);
 float foot=abs(15.53-r);
 color+=vec3(.88,.345,.095)*(.82*exp(-4.5*edge)+.47*exp(-2.7*foot))*(.53+speck*.8+puddle*.32);
 color+=vec3(.062,.106,.147)*rings;
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}
`}));function er(){let e=12.2,t=1.59,n=Math.asin(t/e),r=new m;r.absarc(0,0,22.12,0,2*Math.PI,!1);let i=new te;return i.absarc(0,0,e,n,2*Math.PI-n,!1),i.lineTo(15.5,-1.59),i.lineTo(15.5,t),i.closePath(),r.holes.push(i),new g(r,80).rotateX(-Math.PI/2).rotateY(z)}function tr(e,n,r,i){let a=new S(1,1);i.addEventListener(`abort`,()=>a.dispose(),{once:!0});let o=new w,s=new y(0),c=new M(er(),new A({uniforms:{time:s,grain:{value:Se()},reflection:{value:a.texture}},vertexShader:`
         varying vec4 screen;
         varying vec3 p;
         void main(){
           p=(modelMatrix*vec4(position,1.)).xyz;
           screen=projectionMatrix*viewMatrix*vec4(p,1.);
           gl_Position=screen;
         }`,fragmentShader:Qn}));c.name=`Rain on the brass compass`,n.add(c);let l=e.getObjectByName(`rain`),u=-1/0;function d(t,n,r){let i=t.getRenderTarget();try{return t.setRenderTarget(a),t.compileAsync(r,n,e)}finally{t.setRenderTarget(i)}}function f(n,i,d,f){if(s.value=f,i.rotation.x>=t.degToRad(i.fov*.5)){u=-1/0;return}if(!d&&f>=u&&f-u<.12)return;u=f;let{width:p,height:m}=n.domElement,h=Math.min(.64,(r?550:840)/Math.max(p,m));a.setSize(Math.max(1,Math.floor(p*h)),Math.max(1,Math.floor(m*h))),o.copy(i),o.position.y=2*De-i.position.y,o.rotation.x*=-1;let g=n.getRenderTarget(),_=l.visible;c.visible=l.visible=!1,n.setRenderTarget(a);try{n.render(e,o)}finally{n.setRenderTarget(g),c.visible=!0,l.visible=_}}return{prepare:d,reflect:f}}var nr=e((()=>{N(),we(),Ne(),$n()}));function rr(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.scale(.5,.5);let r=ar.map((e,t)=>{let r=z+ir*e/32,i=t%2==1,a=i?`#ffc399`:`#70fff4`,o=t%4,s=Math.floor(t/4);n.save(),n.translate(o*512,s*1024),n.fillStyle=`#05131d`,n.fillRect(0,0,512,1024),n.textAlign=`center`,n.fillStyle=a,n.font=`600 26px Plex, monospace`,n.fillText(`S P A C E   N E E D L E`,256,79);let c=n.createRadialGradient(256,366,2,256,366,222);c.addColorStop(0,i?`#ce6440`:`#148e97`),c.addColorStop(.94,`#091c27`),n.fillStyle=c,n.beginPath(),n.arc(256,366,208,0,ir),n.fill(),n.save(),n.translate(256,366);for(let e=0;e<120;e++)n.rotate(ir/120),n.fillStyle=e%10?`#477080`:a,n.fillRect(-1.5,197,3,e%10?8:18);n.rotate(-r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-191),n.lineTo(13,-163),n.lineTo(-13,-163),n.fill(),n.restore();for(let e=0;e<22;e++){n.beginPath();let r=e/22;for(let i=0;i<333;i++){let a=(i-166)/166,o=401-145*(Math.max(0,1-Math.abs(a-.22*Math.sin(t))*(2.2-r))*(.88+.05*Math.sin(t*7+a*11)+.04*Math.sin(t+a*24)))*(1-r)+35*Math.sin(a*7+.71*t)*(1-r)**2;n.lineTo(90+i,o+4.6*e)}n.strokeStyle=a,n.lineWidth=1.8,n.globalAlpha=1-.64*r,n.stroke()}n.globalAlpha=1;let l=Math.round((-r*360/ir+360)%360),u=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`][Math.round(l/45)%8];n.fillStyle=`#fff2cf`,n.font=`bold 55px Space, sans-serif`,n.fillText(u+`   /   `+String(l).padStart(3,`0`)+`°`,256,677),n.fillStyle=a,n.fillRect(49,746,414,3),n.font=`bold 54px Space, sans-serif`,n.fillText(e<16?`←  Plaza lift`:`Plaza lift  →`,256,858,428),n.font=`600 32px Plex, monospace`,n.fillText(Math.round(Math.min(e,32-e)*ir*ke/32)+` m`,256,940),n.restore();let d=new F(1.06,2.12),f=d.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,(o+.01+f.getX(e)*.98)/4,1-(s+.01+(1-f.getY(e))*.98)/2);let p=xn(15.32,1.99,r);return d.rotateY(r+Math.PI/2).translate(p.x,p.y,p.z)}),i=new le(t);i.colorSpace=ne,i.anisotropy=4;let a=new M(me(r),new oe({map:i}));a.name=`View bearings and the shortest walk to the plaza lift`,e.add(a)}var ir,ar,or=e((()=>{N(),_e(),Ne(),En(),ir=Math.PI*2,ar=[2,6,10,14,18,22,26,30]}));function sr(e){let t=new j;t.name=`Skywalk · 520 ft`,t.position.y=De,e.add(t);let n=new R,r=new R,i=new L;q(n,Q,22.205,-.04,.16,.11),q(r,ur,22.04,.039,.085,.036),q(n,Z,22.08,.085,.17,.048);for(let e=0;e<52;e++){let t=z+pr*(e+.5)/52,a=xn(22.02,.095,t),o=xn(22.75,2.18,t);bn(n,lr,a,o,.015),K(n,Q,22.02,.215,t,.11,.29,.14),K(r,ur,21.93,.2,t,.054,.156,.024),K(n,Z,22.25,.685,t,.096,.15,.146),K(r,ur,22.166,.716,t,.04,.051,.02),K(n,Q,22.73,2.148,t,.06,.058,.067),K(n,lr,22.714,2.157,t,.025,.024,.076),e%2==0&&i.add(a.x,.15,a.z,fr,.78)}q(n,Z,22.28,.716,.108,.052),q(n,cr,22.26,.684,.075,.019),q(r,fr,22.211,.678,.022,.011),q(r,0xd7ae7c,22.176,.734,.008,.007),q(n,4619917,22.75,2.177,.018,.007);let a=new M(new P(22.75,22.02,2.085,52,1,!0,z+Math.PI/2+Math.PI/52),new T({color:6473706,transparent:!0,opacity:.062,side:2,depthWrite:!1,specular:0xd8fafc,shininess:44}));a.position.y=1.1375,t.add(a);let o=new R;K(o,Q,15.4,-.014,z,3.24,.04,.43);for(let e of[15.34,15.41,15.48])K(o,Z,e,.008,z,3.14,.005,.016);let s=o.mesh(t),c=new j;t.add(c);let l=Sn(`SKY LIFT`,`S P A C E    N E E D L E`,3.56,.86);l.position.copy(xn(15.65,3.26,z)),l.rotation.y=z+Math.PI/2,t.add(l);let u=new R,d=new R,f=Sn(`↓  Plaza`,`G R O U N D   L E V E L`,1.66,.424);f.position.copy(xn(15.295,1.64,z)),f.rotation.y=z+Math.PI/2,c.add(f);for(let e of[-1,1]){K(u,Q,15.04,1.44,z+e*.051,1.6,2.88,.2);for(let t=0;t<12;t++)K(u,2311e3,15.166,1.47,z+e*(.007+t*.0077),.043,2.79,.046);K(d,dr,15.209,1.41,z+e*.004,.013,2.74,.025),K(d,ur,15.264,1.64+e*.222,z,1.72,.009,.018),K(u,cr,15.23,.13,z+e*.049,1.52,.26,.1),K(d,fr,15.29,.132,z+e*.049,1.39,.024,.016),K(n,Z,15.22,1.6,z+e*.112,.18,3.2,.63),K(r,dr,15.58,1.54,z+e*.112,.073,3.08,.06)}K(u,Z,15.2,1.64,z,1.79,.516,.118),u.mesh(c),d.mesh(c,!0),rr(t);for(let e=0;e<32;e++){let t=z+(e+.5)*pr/32;if(K(n,Z,15.15,1.875,t,.17,3.75,.35),K(r,fr,15.345,2.05,t,.035,2.42,.03),e===0)continue;let a=t-Math.PI/32,o=ar.includes(e);K(n,cr,13.93,1.86,a,2.85,3.74,.14),K(n,Q,14.48,2,t,.2,2.91,1.32),K(r,e%3==1?1524565:6172702,14.02,1.87,a,2.64,2.94,.021),K(n,Z,14.47,.706,a,2.89,.11,1.64);for(let t=0;t<10;t++){let i=a+(t-4.5)*.0176;K(n,5583909,14.11,1.96,i,.041,2.8,.097),t%2==0&&K(r,e%3==1?5088163:0xb86533,14.175,1.94,i,.012,2.8,.01)}o&&(K(n,Z,15.21,1.99,a,1.16,2.23,.12),K(n,cr,15.262,1.99,a,1.1,2.18,.093),K(n,Q,15.11,2,a,.24,2.9,.21));for(let t of[-1,1]){let o=a+t*.068,s=.68+.17*Math.cos(a*3+t),c=xn(14.55,3.35,o);n.tube(Z,c.x,3.35-s*.5,c.z,.028,s);let l=3.26-s;r.tube(e%3==1?7794145:0xffb264,c.x,l,c.z,.139,.396);for(let e of[-1,1])n.tube(Z,c.x,l+e*.22,c.z,.154,.049);i.add(c.x,l,c.z,e%3==1?5688519:0xff9051,.59),K(n,Q,15.17,2.01,o,.043,2.65,.065)}K(n,Q,15.24,.718,a,3.015,.099,.371),K(r,fr,15.208,3.21,a,2.84,.022,.076),K(r,ur,15.448,.681,a,2.93,.014,.016),K(n,cr,15.23,.34,a,3.02,.68,.49),K(r,ur,15.49,.185,a,2.46,.044,.04),K(n,Z,15.23,3.53,a,3.02,.4,.49)}let p=new M(new P(15.09,15.09,2.63,62,1,!0,z+Math.PI/2+Math.PI/32,pr-pr/32),new T({color:3037301,specular:5470852,shininess:28,opacity:.265,transparent:!0,depthWrite:!1}));p.position.y=2.009,t.add(p),q(n,Q,17.6,3.99,6,.39),q(r,ur,17.615,3.93,.03,.043),q(r,fr,17.34,3.78,.14,.036),q(r,dr,15.68,3.75,.045,.06);for(let e=0;e<144;e++){let t=e*pr/144;K(n,Z,16.45,3.731,t,.065,.098,1.89),e%6==0&&K(r,ur,16.45,3.65,t,.046,.069,1.82)}return n.mesh(t),r.mesh(t,!0),i.attach(t),{deck:t,closed:c,threshold:s}}var cr,Z,Q,lr,ur,dr,fr,pr,mr=e((()=>{N(),or(),I(),ge(),Ne(),En(),cr=530984,Z=0xb47b53,Q=4284532,lr=0xafd0d0,ur=0xffddaa,dr=6026741,fr=0xff9d48,pr=Math.PI*2}));e((()=>{}));function hr(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r),a=(n*e.x+r*e.z)/i,o=e.x**2+e.z**2-a**2;if(a<0&&o<15.6**2)return!1;let s=Math.sqrt(484-o)-a;return 1.62+(t.y-e.y)*s/i>.12}function gr({train:e,boat:t,downtown:n},r,i){let a=document.querySelector(`#landmarks`),o=document.querySelector(`#sky-pins`),s=!1;function c(){!document.body.classList.contains(`on-deck`)||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`)||(s=!s,a.setAttribute(`aria-pressed`,String(s)),o.hidden=!s,r())}xe(a,c,i),window.addEventListener(`keydown`,e=>{e.code!==`KeyL`||e.ctrlKey||e.altKey||e.metaKey||e.repeat||c()},{signal:i}),i.addEventListener(`abort`,()=>{a.setAttribute(`aria-pressed`,`false`),o.replaceChildren()},{once:!0});function l(e,t){let n=document.createElement(`span`);return n.textContent=e,n.hidden=!0,o.append(n),{label:n,anchor:t,halfWidth:Math.ceil(10+e.length*3.6)}}o.hidden=!0;let u=[l(`Great Wheel`,new d(-765,39,245)),l(`Downtown`,n),l(`Monorail`,e),l(`Mount Rainier`,new d(-1790,385,540)),l(`Elliott Bay ferry`,t),l(`MoPOP`,new d(80,25,63)),l(`Aurora Fountain`,new d(48,2,-30)),l(`Glasshouse`,new d(6,10,-68))],f=new d,p=[];return e=>{if(!s)return;p.length=0;let t=innerWidth,n=innerHeight,r=n<530?20:36;for(let{label:i,anchor:a,halfWidth:o}of u){let s=f.copy(a).project(e),c=Math.round((s.x+1)*.5*t),l=Math.round((1-s.y)*.5*n),u=s.z<1&&s.z>0&&c>o&&c<t-o&&l>r+94&&l<n-56&&(c>236||l>r+153)&&hr(e.position,a)&&!p.some(e=>Math.abs(e.x-c)<o+e.w&&Math.abs(e.y-l)<r+30);if(i.hidden===u&&(i.hidden=!u),!u)continue;p.push({x:c,y:l,w:o});let d=`translate3d(`+c+`px,`+l+`px,0) translate(-50%,-100%)`;i.style.transform!==d&&(i.style.transform=d)}}}var _r=e((()=>{N(),Ce()})),vr,yr=e((()=>{vr=`varying vec2 local;
varying vec3 tint;
varying float seed;
uniform float time;
uniform sampler2D grain;
float field(vec2 v) {
  vec2 u=fract(v);
  return texture2D(grain,(floor(v)+u*u*(3.-2.*u)+.5)/256.).r;
}
void main(){
  float d=dot(local,local);
  float gate=1.-smoothstep(.012,.245,d);
  if(gate<.004)discard;
  vec2 v=local*vec2(5.,2.)+vec2(seed*.8,seed*3.);
  v.x-=time*(.024+.015*cos(seed));
  v.y+=time*.014;
  float a=field(v);
  vec2 v2=mat2(1.73,1.26,-1.26,1.73)*v+vec2(12.,4.);
  float b=field(v2+vec2(time*.021,0.));
  float c=field(v*5.58+b*1.57);
  float n=.48*a+.29*b+.16*c+.07*field(v2*6.4-a*2.2);
  float density=smoothstep(.31,.72,n);
  vec3 light=mix(tint,tint+vec3(.14,.16,.15),n*.76);
  gl_FragColor=vec4(light,gate*(.08+.75*density));
}
`}));function br(e){let t=new j;return t.name=`Seattle Center · upper air lanes`,e.add(t),Qe(t,{taxis:[{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:.79,bank:.092},{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:3.68,bank:.092},{x:0,y:137,z:0,rx:85,rz:96,rate:-.171,phase:2.14,bank:.11}],ferry:{x:0,y:183,z:0,rx:108,rz:102,rate:-.087,phase:1.42,bank:.064},couriers:[{x:0,y:154,z:0,rx:56,rz:48,rate:-.123,phase:3.37,bank:.11},{x:0,y:151,z:0,rx:52,rz:46,rate:-.159,phase:.98,bank:.12}]})}function xr(e,t){let n=[[-170,52,96,146,49,4165801],[-194,93,132,116,44,9060959],[-270,78,244,305,72,2590874],[-310,49,291,211,56,0xc95b47],[-368,89,359,239,93,0xa94a49],[-573,142,267,266,92,3767452],[-500,61,248,327,99,3381657],[-295,52,2,209,61,2656940],[-460,69,84,231,77,2596279],[-587,56,161,184,48,0xaf4851],[-730,46,447,285,116,7098762],[-895,151,612,479,113,9976930],[-466,126,744,556,132,3702174],[-101,73,366,325,92,7422615],[-56,84,158,138,57,8549271],[-1307,193,335,882,148,5535894],[-1445,187,486,746,126,7357530],[-1530,153,255,1200,146,3561328],[-1320,32,-312,441,119,9852492],[-1044,53,-640,619,103,4951457],[-160,52,-208,186,46,3764621],[-65,45,-232,173,58,9979768],[156,56,-261,263,57,4100525],[172,64,-116,162,51,9065832],[258,32,154,187,91,4357288],[404,81,79,329,67,0xc24753],[369,53,-227,411,91,4750241],[649,65,-88,311,73,8469304],[227,67,372,391,93,3702428],[113,49,220,174,56,6699371],[106,61,387,281,77,0xb65155],[446,63,441,386,104,3176614],[322,54,-428,382,96,8412732]],r=new o(new F,new A({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`
     varying vec2 local;
     varying vec3 tint;
     varying float seed;
     void main(){
       vec4 center=instanceMatrix[3];
       vec2 size=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
       vec4 pos=modelViewMatrix*center;
       pos.xy+=size*position.xy;
       local=position.xy;
       seed=dot(center.xyz,vec3(.03,.014,.071));
       tint=instanceColor;
       gl_Position=projectionMatrix*pos;
     }`,fragmentShader:vr}),n.length),i=new ce,a=new O;n.forEach(([e,t,n,o,s,c],l)=>{r.setMatrixAt(l,i.makeScale(o,s,1).setPosition(e,t,n)),r.setColorAt(l,a.setHex(c))}),r.name=`Mist over the avenues`,e.add(r)}var Sr=e((()=>{N(),Ze(),yr()}));function Cr(e,t,n,r){let i=e=>n+e*r;function a(t,n,a,o,s,c,l){e.box(t,i((n+o)/2),(a+s)/2*r,c,l,Math.hypot(o-n,s-a)*r,l,Math.atan2(n-o,s-a))}for(let t of[-1,1]){let n=t*9,r=t>0?Ar:kr;for(let t of[-1,1])e.box(kr,i(t*19),2,n,9,4,4),a(r,t*19,2,t*12,39,n,3.6);a(r,-18,17,18,17,n,2.4),a(r,-14,39,9,74,n,2.7),a(r,12,39,9,74,n,2.7),a(kr,-31,39,9,74,n,1.7),a(r,9,74,63,39,n,1.55),a(kr,9,74,37,39,n,1.35),a(r,-33,39,68,39,n,3.8);for(let e of[43,54])a(kr,e,39,e,18,n*.5,1.4)}e.box(kr,i(9),74*r,0,5,4,22),e.box(5847107,i(-24),43*r,0,15,9,18),e.box(0xb5714b,i(-24),44*r,9,12,2,1.5),e.box(Ar,i(48.5),39*r,0,14,5,20),e.box(0xca7742,i(48.5),18*r,0,14,3,11);for(let n of[-15,4,23,42,61])e.box(0xff8642,i(n),39*r,11.5,12*r,1.5,1.5),t.add(i(n),39*r,13,0xb33420,4.8,1.7);t.add(i(9),74*r+2,12,Tr,13),t.add(i(68),39*r,12,Tr,8),t.add(i(-31),40*r,12,Er,7),t.add(i(48.5),36*r,11,Er,8)}function wr(e){let t=new j;t.position.set(-1340,-13,0),t.rotation.y=Math.PI/2,e.add(t);let n=new R,r=new L;n.box(Or,358,-3,-156,432,6,272),n.box(2111305,350,-3,-348,296,6,112);for(let[e,t]of[[260,.93],[390,1.06],[490,.79]]){n.box(2241608,e-5,-3,0,75,6,40),Cr(n,r,e,t),r.add(e,5,21,Er,11,1.5);for(let t of[-1,1])n.box(3426394,e+t*21,4,17,1.7,8,1.7),r.add(e+t*21,8,18,Er,7)}let i=[2642021,7683639,5857643,3421766];for(let e=0;e<24;e++){let t=162+17*e;for(let r=0;r<3;r++){let a=(1+(e*7+r*3)%4)*3;n.box(i[(e+r*3)%4],t,a/2,-38-14*r,15,a,11)}e%4==1&&(n.box(2309200,t,7,-138,60,14,77),n.box(9729113,t,9,-99,47,2.6,2),r.add(t,10,-96,Er,9,1.7)),e%3&&r.add(t,3,-18,e%5?Er:Dr,6.5)}for(let[e,t,i]of[[235,20,90],[447,-20,70]]){n.box(Or,e,-.8,(i+t)/2,10,1.6,i-t);for(let a=i;a>t;a-=16)n.box(3492187,e,-1.7,a,4,8,4),r.add(e,3,a,a===i?Dr:Er,a===i?9:5)}let a=n.mesh(t,!0);a.name=`Elliott Bay · container terminal`,r.attach(t)}var Tr,Er,Dr,Or,kr,Ar,jr=e((()=>{N(),ge(),I(),Tr=0xff3026,Er=0xffaa49,Dr=8709375,Or=1453633,kr=7617862,Ar=0xfd6543})),Mr,Nr=e((()=>{Mr=`varying vec3 p;
varying vec3 face;

float fleck(vec2 point){
  vec3 cell=fract(point.xyx*vec3(.1031,.103,.0973));
  cell+=dot(cell,cell.yzx+33.33);
  return fract((cell.x+cell.y)*cell.z);
}

float drift(vec2 point){
  vec2 i=floor(point),f=fract(point);
  f=f*f*(3.-2.*f);
  return mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),
             mix(fleck(i+vec2(0.,1.)),fleck(i+vec2(1.)),f.x),f.y);
}

void main(){
  // Stretch fine wind streaks down each face of the mountain.
  vec3 n=normalize(face);
  vec2 uv=vec2(atan(p.x,p.z+.0001)*31.,length(p.xz)*.028);
  float ice=drift(uv)+.45*drift(uv*2.2+4.)+.22*drift(uv*4.9);
  float cover=smoothstep(200.,380.,p.y);
  float slope=n.y+.44*cover+.62*(ice-.84);
  float snow=smoothstep(.6,.82,slope);
  float light=dot(n,normalize(vec3(1.,.52,-.20)));
  float glow=smoothstep(-.34,1.,light+.31*(ice-.84));
  vec3 rock=mix(vec3(.061,.16,.26),vec3(.2,.38,.55),glow);
  vec3 frost=mix(vec3(.19,.38,.59),vec3(.74,.90,1.),glow);
  vec3 rgb=mix(rock,frost,snow);
  rgb+=vec3(.195,.14,.09)*smoothstep(355.,384.,p.y)*(.37+.63*glow);

  // Low banks of vapor pick up the horizon color. Vary their height
  // along the ridges so there is no straight edge below the snow line.
  vec2 bank=vec2(p.x*.009+p.z*.001,p.y*.071);
  float mist=drift(bank)+.4*drift(2.3*bank);
  float level=p.y-38.*(mist-.7);
  vec3 haze=vec3(.094,.259,.353);
  rgb=mix(haze,rgb,smoothstep(194.,372.,level));
  rgb+=vec3(.09,.16,.21)*smoothstep(.64,1.32,mist)*(1.-smoothstep(218.,275.,p.y));
  gl_FragColor=vec4(rgb,smoothstep(139.,190.,level));
}
`}));function Pr(){let e=[0,385,0],n=[],{lerp:r,smoothstep:i}=t,{sin:o,cos:s}=Math,c=2099,l=1;for(let t=1;t<=112;t++){let a=426*t/112;for(;Ir[l][0]<a;)l++;let u=Ir[l-1],d=Ir[l],f=(a-u[0])/(d[0]-u[0]),p=r(u[1],d[1],f),m=r(u[2],d[2],f),h=i(a,16,93)*(1-i(a,235,426)),g=e.length/3;for(let l=0;l<208;l++){let u=l*2*Math.PI/208,d=o(u),f=s(u),_=r(p,m,i(d,-.9,.9)),v=u+.15*o(3*u-a*.014)+.032*o(5*u+a*.042),y=1-Math.abs(o(10*v+.9*o(3*v)))**.7,b=12*s(6*v+1)+6*o(13*v-.02*a)+4*o(24*v+.035*a);c=Math.imul(c,1664525)+0x3c6ef35f>>>0;let x=2.7*(c/4294967296-.5),S=2.3*o(45*v+a*.17)+1.5*o(59*v-a*.3)+x,C=_+h*(.68*b+16*y-9+S);e.push(d*a,C,f*a);let w=g+l,T=g+(l+1)%208;t===1?n.push(0,w,T):n.push(w-208,w,T,T,T-208,w-208)}}let u=new re;return u.setAttribute(`position`,new a(e,3)),u.setIndex(n),u.computeVertexNormals(),u}function Fr(e){let t=new M(Pr(),new A({transparent:!0,vertexShader:`
        varying vec3 p;
        varying vec3 face;
        void main(){
          p=position;
          face=normal;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:Mr}));t.name=`Mount Rainier`,t.position.set(-1790,0,540),t.rotation.y=Math.atan2(1790,-540),e.add(t)}var Ir,Lr=e((()=>{N(),Nr(),Ir=[[0,385,385],[14,379,383],[28,381,374],[44,371,370],[61,356,358],[75,343,351],[86,341,352],[104,328,345],[124,308,331],[139,305,310],[165,279,293],[191,267,273],[213,248,271],[228,250,263],[253,239,238],[287,217,231],[320,206,203],[352,185,201],[398,153,167],[426,70,70]]})),Rr,zr=e((()=>{Rr=`uniform float time;
varying vec3 world;
varying vec3 normalSide;
varying vec2 dim;
varying vec2 localUv;
flat varying vec3 palette;
float random(vec2 p){
 vec3 n=fract(p.xyx*vec3(.1423,.1937,.097));
 n+=dot(n,n.yzx+22.4);
 return fract((n.x+n.y)*n.z);
}
float band(float d,float r){
 float aa=max(fwidth(d)*.45,.002);
 return 1.-smoothstep(r-aa,r+aa,abs(d));
}
void main(){
 float style=palette.x;
 float seed=palette.z;
 float tone=palette.y;
 float distanceToEye=length(world-cameraPosition);
 float front=.5+.5*dot(normalSide,vec3(-.22,.77,.53));
 vec3 neon=mix(vec3(.035,.64,.98),vec3(.11,1.,.84),step(.18,tone));
 if(tone>.41)neon=vec3(1.,.49,.14);
 if(tone>.66)neon=vec3(.97,.088,.16);
 if(tone>.76)neon=vec3(.42,.32,1.);
 if(tone>.87)neon=vec3(.77,.81,.92);
 vec3 color=mix(vec3(.001,.003,.009),vec3(.011,.033,.055),front);
 vec2 wall=localUv*dim;
 if(style>.95){
    color=neon*(.79+.24*seed+.16*sin(time*.93+seed*140.));
 } else if(normalSide.y > .75){
    // Rooftop ventilation, parapet and landing pads.
    vec2 edge=min(wall,dim-wall);
    color*=.53+.32*seed;
    float tile=random(floor(wall/vec2(1.,4.))+seed*37.);
    color+=vec3(.004,.011,.019)*tile;
    color+=neon*(.15*band(min(edge.x,edge.y)-1.,.17)+.078*band(length(wall-.5*dim)-4.1,.17));
 }else if(style<.5){
    vec2 count=max(vec2(1.),floor(dim/vec2(1.44+.83*seed,2.76+seed*.59)));
    vec2 st=localUv*count;
    vec2 cell=floor(st);
    vec2 uv=abs(fract(st)-.5);
    vec2 aa=clamp(fwidth(st),.012,.9);
    float row=random(vec2(cell.y,seed*355.));
    float office=random(floor(cell/vec2(4.,1.))+seed*369.);
    float room=random(cell+seed*304.);
    float on=smoothstep(.50,.71,.28*row+.56*office+.16*room);
    float edge=min(wall.x,dim.x-wall.x);
    float upper=dim.y-wall.y;
    vec2 lit=1.-smoothstep(vec2(.321,.228)-aa*.55,vec2(.321,.228)+aa*.55,uv);
    vec3 shade=mix(vec3(.21,.65,.97),vec3(1.,.61,.29),step(.41,random(floor(cell/vec2(6.,1.))+seed*811.)));
    float strip=.43+.57*smoothstep(.05,.26,uv.x);
    float window=lit.x*lit.y*(.43+.74*room)*strip;
    color+=vec3(.004,.023,.044)*sin(world.y*.17+world.z*.074+seed*41.)*.27;
    color+=shade*(.027+1.16*window)*on*(.53+seed);
    color+=neon*(.15*exp(-edge*.49)+.26*exp(-upper*.76));
    color+=neon*.33*step(.51,seed)*band(edge-.52,.16);
    if(style>.05){
      float ribs=band(fract(st.x*.25)-.5,.03);
      color*=.47+.53*sin(st.y*.27)*sin(st.y*.27);
      float spine=smoothstep(.2,.42,abs(localUv.x-.5))*smoothstep(.61,.99,localUv.y);
      color+=neon*(spine*.82+.09*exp(-.085*edge));
      color+=neon*(.22*ribs+.52*band(fract(st.y*.125)-.5,.037));
    }
 } else color*=.38;
 float fog=1.-exp(-distanceToEye*.00094);
 float base=exp(-max(0.,world.y)*.020);
 vec3 air=mix(vec3(.002,.014,.026),vec3(.006,.052,.086),base);
 color=mix(color,air,.50*fog+.11*base);
 color=mix(color,vec3(.007,.024,.041),smoothstep(1090.,1950.,distanceToEye)*.74);
 gl_FragColor=vec4(max(vec3(0.),color),1.);
 #include <colorspace_fragment>
}
`}));function Br(){let e=new Vr,t=21201,n=()=>((t=Math.imul(t,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let t=-35;t<37;t++)for(let r=-35;r<38;r++){let i=t*45+22.5,a=r*45-2.5,o=Math.hypot(i,a),s=i*.78+a+346;if(s<44||o>1640||Math.abs(i)<118&&Math.abs(a)<110||i<=105&&i>-462&&Math.abs(a-65)<32||o<350&&Math.abs(i)>120&&Math.abs(a)>120&&n()<.24)continue;let c=Math.max(0,1-Math.hypot(i+637,a-591)/653),l=Math.max(0,1-Math.hypot(i-10,a-550)/389),u=5+n()**1.6*(28+c*181+l*137+54*Math.max(0,1-o/800));s<84&&(u=Math.min(18,u)),i<0&&Math.abs(a+.32*i)<30&&(u=Math.min(u,Math.max(9,125-.16*o))),o>1150&&(u*=.43);let d=15+n()*17,f=14+n()*17,p=n(),m=n(),h=o<650&&m>.97;e.add(i,u/2,a,d,u,f,0,p,m,h),o<998&&(e.add(i,u+.8,a,d+.29,1.67,f+.25,.7,p,m,h),e.add(i+2,u+3,a,d*.38,3.2,f*.51,.7,p,m,h),(u>66||n()<.15)&&e.add(i,u+1.58,a,d+.42,.48,f+.41,1,p,m,h),u>92&&(e.add(i,u+8,a,.93,12,.93,.6,p,m),e.light(i,u+14,a,0xff1824,16)));for(let t=0;t<4;t++)e.light(i-20,4,a-21+t*11,t%3?0xff9950:0xffe5bd,4+n()*5),e.light(i+16-t*11,5,a-21,t%2?9956351:0xff6437,4+n()*5);if(!(u<80))for(let t=0;t<5;t++)e.light(i+d*(n()-.5),u+2,a-f/2,0xa3e5ff,6.5)}return e}var Vr,Hr=e((()=>{N(),zr(),Vr=class{windows=[];drums=[];points=[];colors=[];radii=[];tint=new O;add(e,t,n,r,i,a,o,s,c,l=!1){(l?this.drums:this.windows).push(e,t,n,r,i,a,o,s,c)}light(e,t,n,r,i){this.points.push(e,t,n),this.radii.push(i);let a=this.tint.setHex(r);this.colors.push(a.r,a.g,a.b)}finish(e,t){let n=new ce,r=new O,i=(i,a)=>{if(!i.length)return;let s=a?new P(.5,.5,1,24):new se,c=new A({uniforms:{time:t},defines:a?{ROUND:1}:{},vertexShader:`
         varying vec3 world;
         varying vec3 normalSide;
         varying vec2 dim;
         varying vec2 localUv;
         flat varying vec3 palette;
         void main(){
          world=(instanceMatrix*vec4(position,1.)).xyz;
          normalSide=normal;
          localUv=uv;
          dim=vec2(length(instanceMatrix[abs(normal.x)>.5?2:0].xyz),length(instanceMatrix[1].xyz));
          if(normal.y>.5)dim.y=length(instanceMatrix[2].xyz);
          #ifdef ROUND
          if(abs(normal.y)<.5)dim.x*=3.14159;
          #endif
          palette=instanceColor;
          gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
         }`,fragmentShader:Rr}),l=new o(s,c,i.length/9);for(let e=0;e<i.length;e+=9){let t=i;l.setMatrixAt(e/9,n.makeScale(t[e+3],t[e+4],t[e+5]).setPosition(t[e],t[e+1],t[e+2])),l.setColorAt(e/9,r.setRGB(t[e+6],t[e+7],t[e+8]))}l.name=a?`Skyline · drums`:`Skyline · stepped towers`,e.add(l)};if(i(this.windows,!1),i(this.drums,!0),!this.points.length)return;let s=new re;s.setAttribute(`position`,new a(this.points,3)),s.setAttribute(`tint`,new a(this.colors,3)),s.setAttribute(`radius`,new a(this.radii,1));let c=new fe(s,new A({uniforms:{time:t},depthWrite:!1,transparent:!0,blending:2,vertexShader:`
        attribute float radius;
        attribute vec3 tint;
        varying vec3 color;
        uniform float time;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          float dist=length(p.xyz);
          color=tint*(1.-.76*smoothstep(440.,2100.,dist));
          if(tint.r>.82&&tint.g<.075)color*=.37+.63*pow(.5+.5*sin(time*4.1+position.z),4.);
          gl_Position=projectionMatrix*p;
          gl_PointSize=clamp(radius*730./max(1.,-p.z),1.5,54.);
        }`,fragmentShader:`
        varying vec3 color;
        void main(){
          vec2 p=gl_PointCoord-.5;
          float r=dot(p,p);
          gl_FragColor=vec4(color,exp(-160.*r)*1.72+.32*exp(-19.*r));
        }`}));c.name=`Skyline · copper streets and aviation lights`,e.add(c)}}})),Ur,Wr=e((()=>{Ur=`/world/assets/summit-districts-CXBddSPy.json`}));function Gr(e,t){for(let[n,r,i,a,o,s]of t){let t=.5+.42*Math.cos(n*3),c=s===2;function l(i,a,s,l,u=0){e.add(n+u,i,r,a,s,a,l,o,t,c)}let u=i*(s===1?.61:.74);l(u/2,a,u,.1),l((i+u)/2,a*.84,i-u,0);for(let e of[u,i-.38,i-4]){let t=e===u?a:a*.84;l(e,t*1.053,2.9,.7),l(e+.6,t*1.08,.83,1)}l(i+5,a*.59,9.9,.6),l(i+10,a*.59,.63,1);let d=i>265?22:8;for(let s of[-1,1]){let f=s*.24*a;if(l(i+9+d*.46,.74,d,.7,f),l(i+7+d,.67,3,1,f),e.light(n+f,i+9+d,r,0xff1918,i>265?35:21),!c)for(let c of[-1,1]){let l=n+s*a*.42,d=r+c*a*.42;e.add(l,(i+u)/2,d,.98,i-u,.98,1,o,t),e.light(l,i,d,o<.43?6016511:0xff5856,12)}}for(let t=27;t<i-12;t+=29){let i=t<u?a:a*.84;l(t,i*1.055,3.71,.6),l(t-1,i*1.07,.43,1);for(let a=0;a<6;a++){let s=Math.PI*2*a/6;e.light(n+.54*i*Math.cos(s),t,r+.54*i*Math.sin(s),o<.43?9295871:0xffb768,8)}}if(s===1)for(let s of[-1,1]){let c=n+s*a*.63;e.add(c,i*.33,r,a*.35,i*.66,a*.63,.1,o,t),e.add(c,i*.66,r,a*.4,1.37,a*.66,1,o,t)}}}function Kr(e){if(!Array.isArray(e)||e.length!==6||!e.every(Number.isFinite))return!1;let[t,n,r,i,a,o]=e;return Math.max(Math.abs(t),Math.abs(n))<2100&&r>0&&r<500&&i>0&&i<120&&a>=0&&a<=1&&[0,1,2].includes(o)}function qr(e,t,n){let r=[-517,542,314,31,.71,0],i=Br();Gr(i,[r]),i.finish(e,t);let a,o=!1;return{downtown:new d(r[0],r[2],r[1]),start(){if(o||a)return;let r=a=new AbortController;fetch(Ur,{signal:r.signal}).then(async i=>{if(!i.ok)return;let a=await i.json();if(r.signal.aborted||!Array.isArray(a)||!a.length||a.length>256||!a.every(Kr))return;let s=new Vr;Gr(s,a),s.finish(e,t),o=!0,n()}).catch(()=>{}).finally(()=>{a===r&&(a=void 0)})},cancel(){a?.abort(),a=void 0}}}var Jr=e((()=>{N(),Hr(),Wr()}));function Yr(e,t,n){for(let n of[65,69.8])e.box(ni,-276,6.849,n,248,1.255,1),e.box(ti,-276,7.423,n,248,.154,1.05),t.box(ri,-276,6.691,n-.535,248,.058,.071),e.box($,-399.5,8.38,n,1,1.8,2.7),t.box(0xff5733,-399.5,9.29,n,1,.14,2.7);for(let n=-151;n>=-403;n-=14){e.tube($,n,3.008,67.4,.592,6.016),e.box($,n,5.991,67.4,1.15,.468,6.97);for(let t of[-1,1])e.box(ni,n,4.578,67.4+t*1.34,.623,.37,3.81,0,-t*.729);t.tube(ii,n,1.223,67.4,.72,.085)}for(let r of[-1,1]){let i=67.4+r*6.9;e.box($,-380,7.58,i,54,.84,5.15),t.box(ri,-380,8.06,i-r*2.28,54,.12,.45);for(let t=0;t<11;t++)e.box($,-404+t*5,6.45,i+r*1.68,.78,12.9,.77);let a=67.4+r*4.8;e.box(4426138,-380,14,a,55,.32,10,0,r*.26),t.box(ii,-380,12.86,a+r*4.74,55,.29,.44);for(let e=0;e<12;e++)t.box(e%2?ri:7320762,-407+e*4.91,14.22,a,.37,.24,10,0,r*.26),e%2&&n.add(-407+e*4.91,13.22,a+r*4.74,ii,3.1)}t.box(0xffeeb9,-380,15.44,67.4,56,.44,1.2);for(let e=0;e<7;e++)n.add(-401+e*8,15.81,67.4,ri,4.3);e.box(ti,-423,10,65,31,20,29),e.box($,-423,20,65,31.5,.54,29.5);for(let n=0;n<5;n++)t.box(n===4?ii:0xbc7d3d,-423,4+n*3.7,65,31.2,.62,29.2),e.box(ti,-433+n*5,21.3,66,3.7,2.2,12)}function Xr(e,t,n){for(let e of[-400,39]){t.box($,e,3.25,67.4,10,.5,22.6),t.box(ti,e,1.5,67.4,10,3,7.2);for(let r of[-1,1])t.box(ti,e,1.5,67.4+r*11,10,3,.6),n.box(r<0?ii:ri,e,3.5,67.4+r*10.8,10,.16,.45)}let r=new R;r.box(9917254,0,.54,0,4.31,.68,1.97),r.box(1122866,-.22,1,0,3.19,.65,1.84),r.box(0xc98349,-.22,1.36,0,2.39,.17,1.79),r.box(0xffcb44,-.27,1.55,0,.43,.23,.95),r.box(0xff341c,-2.1,.81,0,.32,.25,1.83);for(let e of[-1,1])r.box(0xffe7ac,2.09,.81,e*.61,.4,.28,.59);let i=r.mesh(new j,!0),a=new o(i.geometry,i.material,20),s=new o(new F(16,4).rotateX(-Math.PI/2),new A({depthWrite:!1,blending:2,transparent:!0,vertexShader:`
      varying vec2 uvLamp;
      void main(){
        uvLamp=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 uvLamp;
      void main(){
        vec2 d=vec2((abs(uvLamp.x)-2.3)*.52,uvLamp.y);
        vec3 color=uvLamp.x>0.?vec3(.94,.9,.67):vec3(1.,.16,.07);
        gl_FragColor=vec4(color,.67*exp(-dot(d,d)));
      }`}),20);for(let t of[a,s])t.boundingSphere=new u(new d(-180,1,67.4),233),e.add(t);let c=new ce;return e=>{for(let t=0;t<20;t++){let n=t%2?-1:1,r=(t*22+8*Math.cos(t*2.7)+(n>0?15:11)*e)%440;c.makeRotationY(n>0?0:Math.PI).setPosition(-180+(r-220)*n,.16,67.4+n*6),a.setMatrixAt(t,c),s.setMatrixAt(t,c)}a.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0}}function Zr(e,t,n,r){for(let e of[-1,1]){let i=e<0?ii:ri;for(let a=0;a<31;a++){let o=24-14*a;if(a%4==0)continue;let s=67.4+11.5*e;t.box($,o,2.45,s,.25,4.9,.28),t.box(ni,o,4.95,s-e*1.1,.3,.18,2.51),n.box(i,o,5.02,s-e*1.8,.54,.25,1.25),r.add(o,5.21,s-e*1.8,i,2.7)}}let i=new y(0),a=new M(new F(451,29).rotateX(-Math.PI/2),new A({uniforms:{train:i},vertexShader:`
      varying vec2 road;
      void main(){
        road=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 road;
      uniform float train;
      void main(){
        float x=road.x-181.5;
        float z=abs(road.y);
        float dx=abs(mod(x+4.,56.)-28.);
        float post=abs(mod(x-17.,14.)-7.);
        vec3 tint=road.y<0.?vec3(.09,.56,.69):vec3(.89,.36,.09);
        float track=1.-smoothstep(.09,.48,abs(z-3.8));
        float curb=1.-smoothstep(.09,.58,abs(z-11.2));
        float dashed=step(2.6,mod(x,5.3))*(1.-smoothstep(.07,.34,abs(z-7.6)));
        float walk=step(.67,mod(z,1.45))*(1.-smoothstep(.86,1.12,abs(dx-5.7)));
        float stripe=step(6.86,dx)*(track+curb*1.35+dashed*.48)+walk;
        vec3 lit=tint*stripe*.27;
        vec2 d=vec2(post,z-9.7);
        lit+=tint*5.1/(dot(d,d)+6.)*smoothstep(2.,10.,dx);
        vec2 gap=vec2(max(0.,abs(x-train)-15.),road.y+2.4);
        lit+=vec3(.95,.29,.06)*3.5/(dot(gap,gap)+10.);
        vec3 base=vec3(.009,.022,.038)*(1.+step(11.4,z)*.9);
        float fog=smoothstep(50.,530.,abs(x));
        gl_FragColor=vec4(mix(base+lit,vec3(.006,.034,.06),fog*.74),1.);
        #include <colorspace_fragment>
      }`}));return a.position.set(-181.5,.12,67.4),a.name=`Fifth Avenue · lamplight on wet asphalt`,e.add(a),i}function Qr(e,t){let n=[[2.04,1.55,0,3.68],[2.68,1.55,.03,3.45],[3.57,1.42,.09,2.54],[4.29,1.04,.25,1.68],[4.62,.26,.62,1.27]];for(let r=0;r<3;r++){let i=[],o=[];for(let[e,[a,s,c,l]]of n.entries()){let n=[c,1.37-.11*(a-2.04),l-.22,l];for(let e of[0,1]){let o=r===2&&e?.73:1;for(let c of[-1,1])i.push(a*t,n[r+e],c*s*o)}if(e)for(let n of[0,2,1,3]){let r=4*e+n,i=4*e+[2,0,3,1][n];t>0?o.push(r-4,i-4,i,r-4,i,r):o.push(r-4,i,i-4,r-4,r,i)}}let s=new re;s.setAttribute(`position`,new a(i,3)),s.setIndex(o),s.computeVertexNormals(),e.shape(s,r===1?si:ai,0,0,0)}for(let n of[-1,1])e.box(oi,3.03*t,.85,n*1.48,1.87,.32,.11),e.dot(0xfff3cf,4.41*t,.94,n*.68,.206,.244,.28);e.box(ti,4.61*t,.92,0,.074,.61,.5)}function $r(e,t,n,r){let i=new R,a=t===0?-1:+(t===3),o=a?6.33:8.54,s=-a*1.107;i.box(ai,s,.74,0,o,1.48,3.08),i.box(si,s,2.29,0,o,1.7,3.07),i.box(ai,s,3.32,0,o,.48,3.1),i.box(ai,s,3.61,0,o,.16,2.49),i.box(ti,s,-.247,0,o-.35,.502,1.07),i.box($,s,3.694,0,o-.39,.052,1.81);let c=a?3:4;for(let e of[-1,1]){i.box(oi,s,.854,1.55*e,o,.391,.078),i.box(0xffdb8c,s,3.53,1.343*e,o,.224,.29);for(let n=0;n<c;n++){let r=s+(n-(c-1)/2)*2.045;i.box((t+n)%3==0?8247036:0xffae4e,r,2.286,1.543*e,1.738,1.264,.063),i.box(0xffe4ac,r,3.723,.404*e,1.585,.043,.67)}}if(a&&Qr(i,a),t<3){i.box(ti,4.87,1.75,0,1.29,3.08,2.22);for(let e=-1;e<=1;e++)i.box($,4.716+e*.24,1.74,0,.092,3.31,2.42)}let l=i.mesh(e,!0);if(l.name=`Monorail · car `+(t+1),l.material.onBeforeCompile=e=>{e.uniforms.clock=n,e.uniforms.direction=r,e.vertexShader=`uniform float clock, direction;
`+e.vertexShader.replace(`#include <color_vertex>`,`
      #include <color_vertex>
      if((position.y>1.57 && abs(position.z)>1.55) || position.y>3.727){
        float gleam=.5+.5*sin(1.44*position.x-3.8*clock+modelMatrix[3].x*.24);
        vColor.rgb*=.48+.92*gleam;
      }
      if(abs(position.x)>4.2 && position.y<1.2 && color.g>.8){
        vColor.rgb=position.x*direction>0.?vec3(1.,.02,.006):vec3(2.,2.,1.63);
      }
    `),e.vertexShader=e.vertexShader.replace(`#include <fog_vertex>`,`
      #include <fog_vertex>
      #ifdef USE_FOG
        vFogDepth *= .68;
      #endif
    `)},!a)return{body:l};let u=new j,d=new j;for(let e of[u,d]){let t=new L;for(let n of[-1,1])t.add(a*4.65,1.18,n*.81,e===u?0xffd795:0xff3822,e===u?3.54:1.87),t.add(a*4.77,1.26,n*.81,e===u?0xdffefe:0xff351b,.54,3.1);t.attach(e),l.add(e)}return{body:l,head:u,tail:d,end:a}}function ei(e,n){let r=new R,i=new R,a=new L;Yr(r,i,a);let o=Xr(e,r,i),s=Zr(e,r,i,a);r.mesh(e).name=`Fifth Avenue · Westlake and twin guideways`,i.mesh(e,!0).name=`Fifth Avenue · running lights`,a.attach(e);let c=new y(0),l=new y(1),u=Array.from({length:4},(t,n)=>$r(e,n,c,l)),d=Be-65-13*Math.PI,f=ze/1.8+7,p=-1;return e=>{if(e===p)return;p=e;let r=(e+5.2/1.8)%(f*2),i=r>=f,a=He(r%f*1.8,i),m=i?Be-a.remaining:a.remaining;c.value=e,o(e),l.value=i?-1:1,s.value=a.x-400;for(let e=0;e<u.length;e++){let{body:r,head:i,tail:a,end:o}=u[e],s=m+(e-1.5)*9.25-d,c=t.clamp(s/26,0,Math.PI/2);r.position.set(70+Math.min(0,s)+26*Math.sin(c),8,39+26*Math.cos(c)-Math.max(0,s-13*Math.PI)),r.rotation.y=c,e===1&&(n.copy(r.position).y+=3),i&&a&&o&&(i.visible=o*l.value<0,a.visible=!i.visible)}}}var ti,$,ni,ri,ii,ai,oi,si,ci=e((()=>{N(),ge(),I(),We(),ti=1121838,$=4612984,ni=8824239,ri=0xff952f,ii=6353133,ai=0xc8e2ed,oi=0xff6424,si=1190723}));function li(e){let t=new R,n=new L;t.box(pi,0,1,0,68,3.4,19.5),t.box(fi,0,3,0,66,1,19.6),t.box(0xbd6722,0,4.9,0,62,3.1,17.5);for(let e=-5;e<=5;e++)t.box(hi,e*6,5,0,1.1,3.5,19.2);for(let[e,r,i]of[[7.8,67,19],[11,60,17]]){t.box(fi,0,e,0,r-1,3.3,i-1),t.box(hi,0,e+1.5,0,r+1,.5,i+1);for(let a of[-1,1]){t.box(mi,a*r/2,e,0,1,1.9,i-1);for(let o=-5;o<=5;o++){let s=r/11*o;t.box(o%3?0xffeb99:mi,s,e,a*i/2,r/11-.6,2,1),n.add(s,e,a*(i/2+1.2),0xf7972d,4.6,1.45)}}}for(let e of[-1,1]){t.box(pi,e*38,1,0,8,3.4,14),t.box(0xffc05a,e*38,2.7,0,8,.45,14.3);for(let n of[-1,1])t.box(fi,e*36,2.9,n*7.5,5,1.5,1.2),t.box(0xff6c1c,e*12,13.6,n*7.2,6.6,1.75,1.8);let r=e*23.4;t.box(fi,r,13.6,0,10.4,2.2,14),t.box(0xffe48e,r,15.2,0,10.6,1.6,15.5),t.box(hi,r,16.4,0,11.5,.85,16.5),t.box(6193810,r,20.1,0,.78,7.6,.78),t.box(hi,r,21.3,0,5.7,.5,.5),n.add(r,24,0,0xff5860,5.2),t.box(fi,e*6,15,0,5,4.8,5),t.box(hi,e*6,15.6,0,5.2,.8,5.2),t.box(pi,e*6,17.8,0,5.2,.85,5.2)}n.add(0,14,0,2484223,9),t.mesh(e,!0).name=`Elliott Bay ferry`,n.attach(e)}function ui(e){let t=new y(0),n=new y(1),r=new M(new F(180,96),new A({uniforms:{flow:t,speed:n},transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        uniform float flow,speed;
        void main(){
          float aft=st.x*180.;
          float beam=abs(st.y-.5)*96.;
          float wave=sin(.48*aft-flow+beam*.61);
          float edge=abs(beam-6.-aft*.185-wave);
          float wash=1.-smoothstep(3.,14.+wave,beam);
          float spray=1.-smoothstep(.5,3.5+aft*.022,edge);
          float foam=max(spray,wash*smoothstep(77.,87.,aft));
          float trail=1.-smoothstep(74.,94.+86.*speed,aft);
          float shimmer=.7+.18*wave+.12*cos(aft*.81-flow*1.3-beam);
          gl_FragColor=vec4(.53,.86,1.,foam*trail*shimmer*speed*smoothstep(0.,5.,aft));
        }`}));return r.rotation.x=-Math.PI/2,r.position.set(48,.4,0),e.add(r),(e,r)=>{n.value=Math.abs(r),t.value=2.6*e}}function di(e,t){let n=new j;n.rotation.y=-Math.PI/2,e.add(n),li(n);let r=it(n),i=new j;n.add(i);let a=new L;a.add(-24,15.6,-8.7,3800969,7),a.add(-24,15.6,8.7,0xff243d,7),a.add(39,4.1,0,0xfff9cd,6),a.attach(i);let o=ui(i);return e=>{let a=e*.014,s=Math.cos(a);n.position.set(-790,-18,-220-275*Math.sin(a)),t.copy(n.position).y+=17,i.rotation.y=s<0?Math.PI:0,o(e,s),r(e)}}var fi,pi,mi,hi,gi=e((()=>{N(),nt(),ge(),I(),fi=877652,pi=1058101,mi=0xffb133,hi=0xabcdd1}));function _i(e){let t=new j;t.position.copy(Ti),t.rotation.y=1.7,e.add(t);let n=new R,r=new R,i=new L;for(let e of[-1,1]){let t=e*3.7;for(let r of[-1,1]){let i=r*Math.atan2(12,27);n.box(6189701,r*6,-13.5,t,1.65,Math.hypot(12,27),1.6,i),n.box(e>0?xi:Ci,r*6,-13.5,t+.85,.85,Math.hypot(12,27),.4,i),n.box(2373970,r*12,-26.4,t,4,1.2,4)}r.shape(new x(rt,.59,5,42),e>0?xi:bi,0,0,e*1.68)}n.tube(bi,0,0,0,2.5,10.4,0,Math.PI/2),n.tube(0xfff6b5,0,0,5.55,1.5,.7,0,Math.PI/2),n.mesh(t,!0),i.add(0,0,6.4,bi,13);for(let e=0;e<42;e++){let t=e*wi,n=Math.sin(t),a=-Math.cos(t);if(i.add(n*rt,a*rt,2.5,bi,6),e%2==0){let o=rt/2;r.box(e%6?bi:xi,n*o,a*o,1.7,.87,rt,.45,t);for(let e=7;e<rt;e+=4)i.add(n*e,a*e,2.2,bi,4.7)}}let a=r.mesh(t,!0);a.name=`Great Wheel · rim`,i.attach(a);let s=new R;s.box(1847368,0,-.22,0,2.35,.44,2.75),s.box(0xffd18c,0,-1.11,0,2.45,1.34,2.85),s.box(bi,0,-2.06,0,2.4,.56,2.82);let c=s.mesh(new j,!0),l=new o(c.geometry,c.material,42);l.name=`Great Wheel · gondolas`,l.boundingSphere=new u(new d,rt+4),t.add(l);let f=new ce;return e=>{a.rotation.z=e*Math.PI/32;for(let e=0;e<42;e++){let t=a.rotation.z+e*wi;l.setMatrixAt(e,f.makeTranslation(rt*Math.sin(t),-rt*Math.cos(t),0))}l.instanceMatrix.needsUpdate=!0}}function vi(e){let t=new j;t.position.set(Ti.x,-14,Ti.z),t.rotation.y=Math.atan(.78),e.add(t);let n=new R,r=new L;n.box(3490384,-25,-2.2,8,620,4.4,14),n.box(0xffae58,-177.5,.5,2,315,.7,.9),n.box(0xffae58,152.5,.5,2,265,.7,.9);for(let e=-326;e<280;e+=16)Math.abs(e)<20||(n.box(5268597,e,2.4,2,.55,4.8,.55),r.add(e,4.9,2,e%3?Si:Ci,6.5));function i(e,t,i,a,o){let s=i/2,c=(1-t)/2;n.box(1781312,e,-2.7,c,i,3.6,t+1),n.box(5333107,e,-.45,c,i+.8,.9,t+1);let l=t-o-8,u=-o-l/2,d=s-7;n.box(2504776,e,4,u,d*2,8,l);for(let i of[-1,1]){n.box(i>0?5137267:2373703,e+i*d/2,9.5,u,Math.hypot(d,4)+2,1,l+2,-i*Math.atan2(4,d)),n.box(a,e+i*d,6.7,u,1.5,.78,l);for(let t=3;t<l-1;t+=5){let r=t%7==0?7357765:t%3?0xffdb8e:a;n.box(r,e+i*d,3.65,u+t-l/2,1.3,4,3.8)}for(let a=6;a<t;a+=12){let t=e+i*(s-1);n.box(3229269,t,1.75,-a,.7,3.5,.7),r.add(t,3.8,-a,a%5?Si:Ci,6)}r.add(e+i*s,1,-t,a,8)}n.box(a,e,12.3,u,1.2,.78,l);for(let t=7;t<l-5;t+=13){let r=u+t-l/2;n.box(2504775,e+d/2,10.1,r,6,1.8,8),n.box(a,e+d/2+.7,11.25,r,3,.65,6)}for(let r=3;r<2*d;r+=5)n.box(Si,e-d+r,3.3,-t+8,3.9,4.7,.6)}i(-276,126,60,Si,2),i(-189,94,52,Ci,8),i(-97,75,44,Si,4),i(0,78,58,bi,29),i(99,63,52,Ci,8),i(208,103,68,Si,4),n.mesh(t,!0).name=`Central waterfront`,r.attach(t)}function yi(e,t){vi(e);let n=_i(e),r=di(e,t),i;function a(e){e!==i&&(i=e,n(e),r(e))}return a(0),a}var bi,xi,Si,Ci,wi,Ti,Ei=e((()=>{N(),ge(),tt(),I(),gi(),bi=0xff2387,xi=0xffc5d8,Si=0xffb342,Ci=8973823,wi=2*Math.PI/42,Ti=new d(-765,13,245)})),Di,Oi=e((()=>{Di=`uniform sampler2D grain;
uniform float time;
varying vec3 ray;
float field(vec2 p){
  float v=0.,a=.50;
  for(int i=0;i<6;i++) {
    vec2 u=fract(p);
    v+=a*texture2D(grain,(floor(p)+u*u*(3.-2.*u)+.5)/256.).r;
    p=mat2(1.79,-1.09,1.09,1.79)*p+vec2(11.3,18.4);
    a*=.51;
  }
  return v;
}
void main(){
  vec3 d=normalize(ray);
  vec2 bearing=normalize(d.xz);
  float low=exp(-abs(d.y)*4.3);
  vec3 horizon=vec3(.009,.063,.106);
  vec2 q= d.xz/(.095+max(d.y,0.)) + cameraPosition.xz*.0011;
  float n=field(q*vec2(4.2,5.8)+vec2(.022,-.008)*time);
  float wisps=field(q*vec2(8.2,10.)-vec2(.019,-.011)*time);
  vec3 moon=normalize(vec3(-1.,.24,.11));
  float dist=length(d-moon);
  float light=exp(-dist*4.8);
  float silver=smoothstep(.3,.67,n+wisps*.28);
  vec3 color=mix(vec3(.001,.004,.016),vec3(.006,.039,.078),low);
  color += vec3(.009,.082,.132)*silver*(.36+.41*n+.8*light);
  color+=vec3(.138,.029,.066)*pow(max(0.,dot(d,normalize(vec3(-1.,.32,1.33)))),10.)*wisps;
  color*=1.-.88*smoothstep(.445,.823,n);
  color+=vec3(.062,.183,.26)*light*(.3+silver*.75)*(1.-smoothstep(.38,.64,wisps));
  color+=vec3(.37,.47,.54)*exp(-dist*22.);
  float crater=field((d.yz-moon.yz)*215.);
  float disc=1.-smoothstep(.0155,.0178,dist);
  color+=vec3(.89,.93,1.)*disc*(.28+.84*crater)*(1.-.2*wisps);
  color+=vec3(.19,.32,.38)*exp(-177.*abs(dist-.0165))*disc;
  // Two deep layers of islands catch light from the shore.
  float ridge=field(bearing*vec2(8.2,13.));
  float fog=pow(low,4.);
  color=mix(color,horizon*vec3(.91,1.01,1.)+vec3(.078,.016,.029)*n,fog);
  float a=1.-smoothstep(-.0006,.002,d.y-(ridge-.29)*.091);
  color=mix(color,horizon*.66,a);
  float shore=field(5.83*bearing+42.);
  float b=1.-smoothstep(-.0005,.001,d.y-(shore-.54)*.086+.022);
  vec2 coord=vec2(atan(d.z,d.x)*635.,d.y*460.);
  float pin=texture2D(grain,(floor(coord)+.5)/256.).r;
  float towns=smoothstep(.73,.95,pin)*exp(-34.*abs(d.y+.032));
  vec3 land=vec3(.004,.019,.029)+towns*vec3(.53,.22,.092)*(1.-smoothstep(.23,.5,length(fract(coord)-.5)));
  color=mix(color,land,b);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`})),ki,Ai=e((()=>{ki=`uniform sampler2D grain;
uniform float time;
varying vec3 p;

float noise(vec2 v){return texture2D(grain,v/256.).r;}
float pool(vec2 dst,vec2 axis,float width,float spread){
  vec2 l=dst-cameraPosition.xz;
  float ds=dot(l,axis);
  float lateral=abs(dot(l,vec2(-axis.y,axis.x)));
  return exp(-lateral/width)*exp(-abs(length(p.xz-cameraPosition.xz)-.87*ds)/spread)*smoothstep(0.,80.,ds);
}
void main(){
  vec3 ray=p-cameraPosition;
  float len=length(ray);
  vec2 dir=normalize(ray.xz);
  vec2 q=vec2(p.z,p.x);
  float a=noise(q*vec2(.35,1.67)+time*vec2(.15,-.29));
  float b=noise(q*vec2(.055,.31)-time*vec2(.05,.12));
  float c=noise(q*vec2(.85,2.45)+time*.44);
  float waves=(a*.59+b*.41);
  float light=smoothstep(.33,.75,waves);
  vec3 color=mix(vec3(.0006,.005,.012),vec3(.005,.038,.062),waves*waves);
  vec2 ripple=normalize(dir+vec2(waves-.55,c-.48)*.074);
  float wheel=pool(vec2(-765.,245.),ripple,16.,173.);
  float ferry=pool(vec2(-790.,-220.-275.*sin(time*.014)),ripple,22.,116.);
  float silver=pow(max(0.,dot(ripple,normalize(vec2(-1.,.11)))),110.);
  vec3 glints=vec3(.96,.083,.29)*wheel + vec3(.99,.61,.26)*ferry+vec3(.052,.2,.23)*silver;
  glints+=vec3(.068,.31,.47)*pool(vec2(-928.,37.),ripple,32.,190.);
  glints+=vec3(.8,.22,.12)*pool(vec2(-1140.,-68.),ripple,23.,130.);
  glints+=vec3(.93,.32,.075)*(pool(vec2(-1319.,-260.),ripple,16.,106.)+pool(vec2(-1319.,-390.),ripple,18.,159.)+pool(vec2(-1319.,-490.),ripple,23.,112.));
  glints+=vec3(.05,.61,.85)*(pool(vec2(-1250.,-235.),ripple,15.,169.)+pool(vec2(-1270.,-447.),ripple,14.,128.));
  color+=glints*(.066+.265*light+1.18*smoothstep(.45,.78,a*.4+b*.33+c*.27));
  float streak=texture2D(grain,vec2(atan(ripple.x,ripple.y)*1.3,.39+.019*c)).r;
  vec3 glimmer=mix(vec3(.036,.31,.43),vec3(1.,.46,.22),step(.58,streak));
  color+=glimmer*pow(streak,5.)*(.06+.53*light)*smoothstep(640.,1590.,len);
  color+=vec3(.08,.13,.18)*pow(max(0.,waves),8.);
  color=mix(color,vec3(.004,.019,.029),smoothstep(1580.,2170.,len));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`})),ji,Mi=e((()=>{ji=`varying vec3 p;
uniform sampler2D grain;
uniform float time;
float line(float d,float w){return 1.-smoothstep(w,w+max(.05,fwidth(d)),abs(d));}
float pulse(float f){return smoothstep(.77,1.,sin(f))+.5*smoothstep(.69,.98,sin(f*.4+1.2));}

void main(){
  float coast=dot(p.xz,vec2(.78,1.))+346.;
  if(coast<0.)discard;
  float dist=length(cameraPosition-p);
  vec2 block = (p.xz+vec2(0.,25.))/45.;
  vec2 tile=45.*(fract(block-.5)-.5);
  float edge=min(abs(tile.x),abs(tile.y));
  vec2 uv=abs(tile);
  float grainy=texture2D(grain,p.xz*.009).r;
  vec3 color=vec3(.005,.013,.024)*(.6+grainy);
  color+=vec3(.027,.04,.047)*line(edge-5.,.4);
  color+=vec3(.7,.38,.1)*line(edge-4.,.18)*smoothstep(.61,.7,fract((p.x+p.z)*.18));
  float lane=tile.x*tile.x<tile.y*tile.y?tile.x:tile.y;
  float t=(tile.x*tile.x<tile.y*tile.y?p.z:p.x);
  float taxi=pulse((t+time*sign(lane)*9.)*.34+floor(tile.x+tile.y));
  vec3 glare=lane>0.?vec3(.63,.83,.93):vec3(1.,.076,.009);
  color+=glare*line(edge-1.9,.62)*taxi*.6;
  color+=vec3(.107,.064,.029)*exp(-.23*edge);
  float pier=line(coast-16.,1.2);
  color+=vec3(.95,.35,.08)*(pier*.36+line(coast-1.,.5)+line(coast-5.,.2));
  color+=vec3(.1,.6,.76)*line(coast-20.,.42);
  color=mix(color,vec3(.004,.029,.051),smoothstep(150.,1230.,dist));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function Ni(e,t){let n=.78*e+t+346;return Math.max(-15,Math.min(-.05,(n-46)*.45))}function Pi(e,t){let n=new d,r=new d,i=ei(e,n),a=yi(e,r),o=new y(0),s=br(e);Fr(e),wr(e);let c={time:o,grain:{value:Se()}};xr(e,c);let l=new M(new p(1,28,18),new A({uniforms:c,side:1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:Di}));l.name=`High over Elliott Bay`,l.frustumCulled=!1,l.renderOrder=20,e.add(l);function u(t,n,r){let i=new M(n,new A({uniforms:c,vertexShader:`
       varying vec3 p;
       void main(){
         p=position;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:r}));i.name=t,e.add(i)}u(`Sound and moon path`,new F(4620,4620).rotateX(-Math.PI/2).translate(0,-18,0),ki);let f=new F(4600,4600,1,4).rotateX(-Math.PI/2),m=f.attributes.position;for(let e=0;e<m.count;e++){let t=m.getX(e),n=[-6,13,46,1900,4300][Math.floor(e/2)]-.78*t-346;m.setXYZ(e,t,Ni(t,n),n)}return u(`Waterfront and avenues`,f,ji),{train:n,boat:r,...qr(e,o,t),update(e){o.value=e,i(e),a(e),s(e)}}}var Fi=e((()=>{N(),Sr(),jr(),Lr(),Jr(),ci(),Ei(),we(),Oi(),Ai(),Mi()}));function Ii(e,t,n,r){let i=e.getObjectByName(`Storm ceiling`),a=new j;a.visible=!1;let{cab:o,update:s}=Wn(a),{deck:c,closed:l,threshold:u}=sr(a),d=jn(c),f=tr(e,c,t,n),p=0,m=Pi(a,r),h=gr(m,r,n);return e.add(a),n.addEventListener(`abort`,m.cancel,{once:!0}),{guests:Pn,prepare:m.start,async warm(t,r){try{await t.compileAsync(a,r,e),n.aborted||await f.prepare(t,r,a)}catch{}},hide(){m.cancel(),a.visible=!1,i.visible=!0},update(e,t,n,r){p=t,a.visible=!0,i.visible=!1;let f=Pe(e);o.visible=e<20.18,l.visible=!o.visible,u.visible=f.doors>0,c.visible=f.y>=134;let h=Te(f.y);o.position.set(h.x,f.y,h.z),o.rotation.y=f.angle-Math.PI/2,o.visible&&s(f.frost,f.doors,f.y,r),m.update(t),c.visible&&d(t,n)},reflect(e,t,n){c.visible&&f.reflect(e,t,n,p),o.visible||h(t)}}}var Li=e((()=>{N(),Bn(),Zn(),Ne(),nr(),mr(),_r(),Fi()}));function Ri(e,t,n,r,i,a,o){let s=document.querySelector(`#lift-options`),c=s.querySelector(`#lift-note`),l=s.querySelector(`#ride-lift`),u=s.querySelector(`#still-lift`),d=document.querySelector(`#scene`),f=``,p=document.querySelector(`#lift`),m=p.querySelector(`span`),h=matchMedia(`(prefers-reduced-motion: reduce)`),g=e.fog,_=g.density,v,y=`plaza`,b,x=0,S=0,C=0,w=0,T={x:0,z:0},E=()=>y===`ascent`||y===`descent`;function ee(){s.close()}function D(){ee(),y=`plaza`,v&&v.hide(),f&&=(d.setAttribute(`aria-label`,f),document.title=`Seattle Center · Seattle 2099`,``),g.density=_,a(-100),b&&b.far!==650&&(b.near=.04,b.far=650,b.updateProjectionMatrix()),document.body.classList.remove(`sky-trip`,`on-deck`),p.hidden=!0,p.dataset.stage=y}function te(e,t=!1){b&&(r(),document.body.classList.remove(`sky-trip`),e?(y=`deck`,document.title=`Space Needle · Seattle 2099`,d.setAttribute(`aria-label`,`Space Needle observation deck. Walk around the ring, turn on Landmarks or return to the lift on the southeast side.`),b.position.set(je.x,De+1.62,je.z),t||b.rotation.set(-.18,z-Math.PI/2,0,`YXZ`),document.body.classList.add(`on-deck`)):(D(),b.position.set(T.x,1.62,T.z),b.rotation.set(.06,Oe-Math.PI/2,0,`YXZ`)),i())}function O(){try{return v??=Ii(e,t,n,i)}catch{c.textContent=`Lift unavailable. Try again or stay here.`}}function k(e){if(!b||!s.open||document.hidden)return;let t=O();if(!t)return;let n=y===`plaza`;if(n&&(t.prepare(),f=d.getAttribute(`aria-label`)??`Seattle Center plaza`,T={x:b.position.x,z:b.position.z},w=0),ee(),r(),!e||h.matches){te(n);return}y=n?`ascent`:`descent`,x=n?0:zi;let a=Pe(x);S=a.yaw,C=a.pitch,d.setAttribute(`aria-label`,n?`Riding to the Space Needle observation deck. Look around or skip the ride.`:`Riding to the plaza. Look around or skip the ride.`),b.rotation.set(C,S,0,`YXZ`),document.body.classList.add(`sky-trip`),document.body.classList.remove(`on-deck`),i()}function A(){if(!(p.hidden||document.hidden||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`))){if(E())return te(y===`ascent`);r(),s.querySelector(`h2`).textContent=y===`deck`?`Seattle Center plaza`:`Observation deck`,c.textContent=y===`deck`?`Ground level · Seattle Center`:`520 ft above Seattle Center`,l.hidden=h.matches,s.showModal(),v||requestAnimationFrame(()=>requestAnimationFrame(j))}}function j(){!b||v||n.aborted||!s.open||document.hidden||y!==`plaza`||O()?.warm(o,b)}for(let e of[p,l,u])e.addEventListener(`touchend`,e=>{e.cancelable&&e.preventDefault()},{passive:!1,signal:n});xe(p,A,n),xe(l,()=>k(!0),n),xe(u,()=>k(!1),n),s.addEventListener(`cancel`,ee,{signal:n}),s.addEventListener(`submit`,ee,{signal:n}),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.metaKey||e.ctrlKey||document.querySelector(`dialog[open]`)||(e.code===`KeyE`&&A(),e.code===`Escape`&&E()&&te(y===`ascent`))},{signal:n}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&ee()},{signal:n}),h.addEventListener(`change`,()=>{l.hidden=h.matches,h.matches&&E()&&te(y===`ascent`),i()},{signal:n}),n.addEventListener(`abort`,()=>{b&&D()},{once:!0});function ne(e,t){if(b=e,E()&&h.matches&&te(y===`ascent`),E()){let n=y===`ascent`;if(x+=n?t:-t,n&&x>=zi||!n&&x<=0)te(n,!0);else{let t=Pe(x);e.position.set(t.x,t.y+1.62,t.z),e.rotation.y+=t.yaw-S,e.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,e.rotation.x+t.pitch-C)),C=t.pitch,S=t.yaw}}let n=y!==`plaza`;if(n?y===`deck`&&(e.position.y=De+1.62):e.position.y=1.62,n&&e.far!==2600&&(e.near=.2,e.far=2600,e.updateProjectionMatrix()),e.updateMatrixWorld(),n&&v){let n=e.position.y-1.62;g.density=_-(_-82e-5)*Math.min(1,(n-7)/80),h.matches||(w+=t),a(n),v.update(y===`deck`?zi:x,h.matches?20:w,h.matches,y===`descent`)}let r=E()||(n?Ae(e.position,e.rotation.y):Ee(e.position,e.rotation.y)),i=E()?`Skip ride`:n?`Lift to plaza`:`Call the lift`;return m.textContent!==i&&(m.textContent=i),p.hidden===r&&(p.hidden=!r),p.dataset.stage!==y&&(p.dataset.stage=y),{high:n,riding:E(),show:r,stage:y}}return{update:ne,reset:D,get high(){return y!==`plaza`},get riding(){return E()},constrain(e,t,n){y===`plaza`?yt(e,t,n):y===`deck`&&Fe(e,t,n,v?.guests)},reflect(e,t,n){y!==`plaza`&&v?.reflect(e,t,n)}}}var zi,Bi=e((()=>{Ce(),Ne(),Ot(),Li(),zi=20.18}));e((()=>{}));var Vi,Hi=e((()=>{Vi=`uniform sampler2D mirror,grain;
uniform float seconds;
varying vec3 point;
varying vec4 clip;
float noise(vec2 p){return texture2D(grain,p/256.).r;}
float line(float d,float w){
 float aa=.001+fwidth(d)*.56;
 return 1.-smoothstep(w-aa,w+aa,abs(d));
}
void main(){
 vec2 p=point.xz;
 float d=length(cameraPosition-point);
 float grit=noise(p*168.);
 float wetness=noise(p*1.35)+.24*noise(p*6.7);
 float dry=0.;
 float film=.26+.74*smoothstep(.29,.8,wetness);
 float tower=length(p);
 float basin=length(p-vec2(48.,-30.));
 vec2 tile=vec2(p.x+p.y,p.x-p.y)*.577;
 vec2 seam=abs(fract(tile+.5)-.5);
 vec3 base=mix(vec3(.031,.057,.08),vec3(.128,.147,.147),noise(floor(tile)+.5));
 base*=1.-.71*line(min(seam.x,seam.y),.009);
 float radial=min(abs(tower-25.),abs(basin-13.5));
 float way=abs(p.y+p.x/3.);
 float path=1.-smoothstep(30.,40.,tower);
 float guide=line(way-2.4,.048)*step(0.,p.x)*(1.-path);
 base+=vec3(.59,.27,.085)*(guide+line(radial,.108)+line(radial-.28,.038));
 base+=vec3(.18,.37,.45)*line(radial-.48,.032);
 vec2 band=p*3.1;
 float age=fract(seconds*1.52+noise(floor(band)+.5)*79.);
 float ring=line(length(fract(band)-.5)-age*.36,.018)*(1.-age)*(1.-dry);
 vec2 slope=vec2(noise(p*vec2(47.,96.)),noise(p*vec2(102.,38.)))-.5;
 slope+=.28*(noise(p*7.8)-.5)+.48*ring;
 vec2 uv=clip.xy/clip.w*vec2(.5,-.5)+.5;
 vec2 scatter=slope*vec2(.026,.065)*(1.42-film);
 vec3 sky=texture2D(mirror,uv+scatter).rgb;
 sky+=texture2D(mirror,uv-scatter*.44).rgb;
 float shine=1.-clamp((cameraPosition.y-point.y)/d,.0,1.);
 sky*=1.-smoothstep(3.,9.,cameraPosition.y);
 vec3 color=base*(.6+.51*grit)*(1.-film*.58);
 color+=sky*(.09+.38*film)*(.16+.84*shine)*(.73+.55*grit);
 color+=vec3(.07,.15,.24)*ring*film;
 color+=vec3(.038,.28,.32)*exp(-.46*abs(basin-10.4))*(.23+grit);
 color+=vec3(.62,.203,.041)*exp(-.61*abs(tower-22.))*(.28+grit);
 color+=vec3(.86,.32,.071)*guide*step(.67,fract(p.x*.5));
 gl_FragColor=vec4(mix(color,vec3(.014,.076,.111),smoothstep(54.,149.,d)),1.);
 #include <colorspace_fragment>
}
`}));async function Ui(e,t,a,o,s){let c=new r;c.fog=new i(865864,.0034);let l=new E(0xa1ddff,1.46);l.position.set(-5,9,-5),c.add(l,new n(0x9dd8ff,9794419,1.75));let u=new y(0);ve(c,u);let f=await Le(c,a,u);a.throwIfAborted(),Ue(c),lt(c);let p=Ft(c),m=99,h=()=>((m=Math.imul(m,1664525)+0x3c6ef35f)>>>0)/4294967296;Ye(c,u,h,!0);let g=hn(c,u,h),_=vn(),v=bt(),b=$e(c,e,a,Vi),x=matchMedia(`(prefers-reduced-motion: reduce)`),S=!0,C=-1;function w(){S=!0,t()}let T,ee=0;function D(){T!==void 0&&(window.clearTimeout(T),T=void 0,v.advance(Math.min(v.untilCue,(performance.now()-ee)/1e3),!0))}function te(){if(T!==void 0||!v.playing||document.hidden||a.aborted)return;let e=v.untilCue;ee=performance.now(),T=window.setTimeout(()=>{T=void 0,v.advance(e,!0),w()},e*1e3)}a.addEventListener(`abort`,D,{once:!0}),document.addEventListener(`visibilitychange`,D,{signal:a}),x.addEventListener(`change`,()=>{D(),w()},{signal:a});let O=Ri(c,e,a,o,w,f,s),k=document.querySelector(`#aurora`),A=k.querySelector(`span`),j=document.querySelector(`h1`),ne=document.querySelector(`.place p`),re=new d;function ie(){if(k.hidden||document.body.classList.contains(`clean`))return;let e=v.playing;D(),e?v.stop():v.start(),w()}xe(k,ie,a),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||(e.code===`KeyE`&&ie(),e.code===`Escape`&&v.playing&&(D(),v.stop(),w()))},{signal:a});function M(){D(),v.reset(),_.reset(),S=!0,k.hidden=!0,O.reset()}function ae(e,t){let n=O.update(e,t),{x:r,z:i}=e.position,a=x.matches,{time:o,show:s}=v.advance(a?0:t,a);a&&te(),u.value=o,g(e),p(o,s,a),a&&C!==s&&(S=!0),C=s,_.update(e,s,n.stage);let c=Math.hypot(r-xt.x,i-xt.z);re.set(xt.x,2,xt.z).project(e);let l=!n.high&&!n.show&&c<21&&Math.abs(re.x)<1&&Math.abs(re.y)<1&&Math.abs(re.z)<1;k.hidden=!l,document.body.classList.toggle(`counter`,l||n.show&&!n.riding);let d=v.playing?`Stop the fountain`:`Play the fountain`;A.textContent!==d&&(A.textContent=d);let f=s<0?`idle`:[`cyan`,`violet`,`gold`,`afterglow`][Math.floor(s/4)];k.dataset.cue!==f&&(k.dataset.cue=f);let m=n.high?`Space Needle`:`Seattle Center`;j.textContent!==m&&(j.textContent=m);let h=n.riding?(n.stage===`ascent`?`ASCENDING`:`DESCENDING`)+`   /   `+Math.round((e.position.y-1.62)/.3048)+` FT`:n.high?`520 FT   /   OBSERVATION DECK`:`00:18   /   `+(r>70?`MONORAIL`:c<23?`AURORA FOUNTAIN`:Math.hypot(r,i)<34?`SPACE NEEDLE`:`CENTER GROUNDS`);return ne.textContent!==h&&(ne.textContent=h),n.riding||!a}return{scene:c,constrain:O.constrain,get high(){return O.high},get inLift(){return O.riding},update:ae,sound:_,reset:M,reflect(e,t,n){O.high?O.reflect(e,t,n||S):b(e,t,u.value,n||S),S=!1}}}e((()=>{vt(),N(),Ht(),Re(),Je(),gn(),Ve(),yn(),he(),et(),Ce(),Bi(),Ot(),Hi()}))();export{Ui as center};