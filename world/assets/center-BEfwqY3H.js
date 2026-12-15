import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{a as t,c as n,i as r,l as i,o as a,r as o,s}from"./ParametricGeometry-Cl9nuqiP.js";import{$t as c,A as l,B as u,Bt as d,C as f,Dt as p,Ft as m,Gt as h,I as g,It as _,Kt as v,L as y,M as b,Mt as x,N as S,Nt as C,P as w,Pt as T,R as E,St as D,W as O,Wt as ee,Xt as k,Yt as A,_ as te,_t as j,at as M,b as N,bt as ne,c as re,ct as ie,f as ae,gt as oe,h as se,it as ce,jt as le,k as ue,l as de,m as fe,nt as pe,ot as me,r as P,u as he,w as ge,wt as _e,y as ve,yt as ye,z as be,zt as xe}from"./three-D0lyx8id.js";import{C as Se,D as F,O as Ce,S as we,T as Te,_ as Ee,g as De,h as Oe,j as I,k as L,m as ke,n as Ae,p as je,t as Me,v as Ne,w as Pe,x as Fe}from"./shoppers-jOr6jChv.js";import{a as Ie,i as Le,o as Re,r as ze}from"./index-Bp7HOqXs.js";import{a as Be,c as Ve,i as He,n as Ue,o as We,r as Ge,s as Ke,t as qe}from"./rail-path-DoPwkgDK.js";import{a as Je,i as Ye,n as Xe,o as Ze,s as Qe,t as $e}from"./transit-audio-hXc3aBmF.js";import{n as et,t as tt}from"./air-traffic-Cs6rtw0d.js";import{C as nt,D as rt,E as it,O as at,S as ot,T as st,_ as ct,b as lt,d as ut,f as dt,n as ft,v as pt,w as R,x as mt,y as ht}from"./journey-BelCRx_F.js";import{n as gt,t as _t}from"./paving-B8kPAePJ.js";import{a as vt,n as yt,o as bt,t as xt}from"./ferry-whale-bVGbdS0Y.js";function St(e,t,n){let r=[],i=[],a=[],o=341;function s(){return((o=Math.imul(o,1664525)+0x3c6ef35f)>>>0)/4294967296}let c=e=>new k(e,5.87+1.02*Math.sin(e*.24),-67+1.86*Math.sin(e*.16)),l=[0xff7233,0xff9d27,0xff4521,0xffb33a,0xea240f,0xffdb44],u=Array.from({length:29},(e,t)=>c(-22+2*t));t.shape(new h(new fe(u),56,.23,8,!1),Ot,0,0,0),t.box(z,6,11.69,-67,64,.119,.125);for(let e=0;e<134;e++){let o=-22+56*e/134,u=c(o),d=e*2.39996,f=(1.34+s()*2.23)*(.89+.17*Math.sin(o*.37)),p=(s()>.54?1:-1)*(2.6+s()*2.9),m=(s()-.5)*5.3,h=.12+s()*.17,g=new te(l[e%l.length]),_=[];for(let e=0;e<=14;e++){let t=e/14,n=d+p*t*t*.51,r=f*Math.sin(t*1.95),i=m*t+1.67*Math.sin(t*p);_.push(u.clone().add(new k(i,r*Math.sin(n),r*Math.cos(n)*1.13)))}let v=new k,y=new k(0,0,1),b=new k,x=new k;for(let e=0;e<=14;e++){let t=e/14;v.subVectors(_[Math.min(14,e+1)],_[Math.max(0,e-1)]).normalize(),b.crossVectors(v,y).normalize(),y.crossVectors(b,v);let n=h*(1-t*.996)**.71*(1+.51*Math.sin(t*8)),o=r.length/3;for(let s=0;s<6;s++){let c=s*Math.PI*2/6;if(x.copy(_[e]).addScaledVector(y,n*Math.sin(c)).addScaledVector(b,n*Math.cos(c)),r.push(x.x,x.y,x.z),a.push(g.r,g.g*(.58+t),g.b),!e)continue;let l=o+s,u=o+(s+1)%6;i.push(l-6,l,u-6,u-6,l,u)}}e%9==0&&(t.tube(z,u.x,(11.6+u.y)/2,u.z,.024,11.6-u.y),t.box(z,u.x,11.65,(u.z-67)*.5,.069,.08,Math.abs(u.z+67)+.09),n.add(u.x,u.y,u.z,At,3.5))}let d=new he;d.setAttribute(`position`,new ue(r,3)),d.setAttribute(`color`,new ue(a,3)),d.setIndex(i),d.computeVertexNormals();let f=new T({vertexColors:!0,vertexShader:`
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
      }`}),p=new M(d,f);p.name=`Solar braid`,e.add(p)}function Ct(e){let t=document.createElement(`canvas`);t.width=1024,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#112335`,n.fillRect(0,0,1024,128),n.strokeStyle=`#b47641`,n.lineWidth=4,n.strokeRect(7,7,1010,114),n.font=`bold 68px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.shadowBlur=19,n.shadowColor=`#ff5a12`,n.fillStyle=`#ffe3a8`,n.fillText(`G L A S S H O U S E`,512,65,801);for(let e of[58,966])n.beginPath(),n.ellipse(e,64,13,27,.46,0,2*Math.PI),n.strokeStyle=`#fff3bc`,n.stroke();let r=new ae(t);r.colorSpace=x,r.anisotropy=4;let i=new me({map:r});for(let t of[!1,!0]){let n=new M(new D(12,1.5),i);t?(n.rotation.y=Math.PI/2,n.position.set(39.32,3.41,-68)):n.position.set(6,4.15,-57.52),e.add(n)}}function wt(e){let t=[],n=[];function r(e,r,i,a){let o=t.length/3;t.push(Mt,e,r,Nt,e,r,Nt,i,a,Mt,i,a),n.push(o,o+1,o+2,o,o+2,o+3)}r(.42,B,8,B);for(let e of[Nt,Mt]){let r=t.length/3;t.push(e,0,jt,e,0,B,e,8,B,e,8,jt),n.push(r,r+1,r+2,r,r+2,r+3);for(let r=0;r<6;r++){let i=t.length/3;t.push(e,8,-68,e,Tt(r),B-3*r,e,Tt(r+1),B-3*(r+1)),n.push(i,i+1,i+2)}}for(let e=0;e<6;e++)r(Tt(e),B-3*e,Tt(e+1),B-3*(e+1));let i=new he;i.setAttribute(`position`,new ue(t,3)),i.setIndex(n),i.computeVertexNormals();let a=new T({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{rain:{value:Le()}},vertexShader:`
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
     }`}),o=new M(i,a);o.name=`Winter garden glazing`,e.add(o)}function Tt(e){return 8+5*Math.sin(Math.PI*e/6)}function Et(e){let t=new L,n=new L,r=new F,i=t.box.bind(t),a=n.box.bind(n),o=new O([new A(.103,0),new A(.26,.12),new A(.29,.31),new A(.116,.43),new A(.062,.83),new A(.19,1)],14);i(Dt,6,4,jt,Pt,8,.32);for(let e of[-12,24])i(z,e,.31,B,30,.62,.28),i(Ot,e,.65,B,30,.06,.32),a(At,e,.48,-58.83,30,.04,.044);i(z,6,8,B,Pt,.65,.37),a(kt,6,7.83,-58.81,Pt,.052,.037);for(let e of[Mt,Nt]){i(z,e,.31,-68,.31,.62,18),i(z,e,8,-68,.31,.61,18);for(let t=1;t<6;t++){let n=Tt(t);i(z,e,n/2,B-3*t,.15,n,.14)}for(let t of[2.4,5.4])i(z,e,t,-68,.12,.094,18)}for(let e=0;e<=6;e++){let t=B-3*e;i(z,6,Tt(e),t,Pt,.17,.2),e%2==1&&a(kt,6,Tt(e)-.12,t,Pt,.061,.052)}for(let e=0;e<=22;e++){let t=Mt+3*e;if(i(z,t,4,B,.147,8,.23),i(z,t,4,-76.79,.25,8,.29),e%2==0)i(Ot,t,4,-58.865,.088,7.7,.061),a(kt,t,2.86,-58.807,.061,1.23,.051),r.add(t,2.87,-58.758,At,1.6);else if(e!==11){let s=t+1.5;i(Dt,s,.47,-60,.83,.94,.83),i(Ot,s,.94,-60,.89,.06,.89),a(kt,s,.983,-60,.84,.04,.84),n.shape(o,e%3?0xff7a3e:0xffc346,s,1,-60,1,.77+e%3*.18,1),r.add(s,1.35,-59.93,At,.94)}for(let e=0;e<6;e++){let n=Tt(e),r=Tt(e+1),a=B-3*e-1.5;i(z,t,(n+r)*.5,a,.154,.31,Math.hypot(r-n,3)+.055,0,Math.atan2(r-n,3))}e%3==0&&(i(z,t,7.94,-68,.12,.24,18),i(z,t,11.68,-68,.18,.15,9),a(At,t,3.8,-76.58,.22,7.6,.09))}for(let e of[2.4,5.4])i(z,6,e,B,Pt,.104,.14);i(Dt,6,4.15,-57.71,12.41,1.68,.32),i(Ot,6,4.31,-58.43,12.29,.12,1.17),i(z,39.136,3.41,-68,.28,1.69,12.36),a(kt,6,3.33,-57.71,12.31,.046,.34);for(let e of[-1,1]){let t=6+e*6;i(z,t,1.68,-57.78,.18,3.36,.25),a(At,t,1.58,-57.64,.064,2.82,.058);let n=6+e*1.49;i(z,n,.136,-58.88,2.95,.27,.14),i(Ot,n,2.44,-58.87,2.95,.12,.14),i(z,n,1.25,-58.88,.064,2.3,.14);for(let e of[-.074,.074])i(Ot,n+e,1.19,-58.761,.04,.76,.051);a(kt,n,2.49,-58.797,2.95,.022,.041)}St(e,t,r),wt(e),Ct(e),t.mesh(e).name=`Glasshouse frame`,n.mesh(e,!0).name=`Winter garden lights`,r.attach(e)}var z,Dt,Ot,kt,At,B,jt,Mt,Nt,Pt,Ft=e((()=>{P(),Ce(),ze(),I(),z=2440267,Dt=924712,Ot=9720873,kt=0xffdfa1,At=0xff7735,B=-59,jt=-77,Mt=-27,Nt=39,Pt=66})),It,Lt=e((()=>{It=`uniform float seconds;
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
`}));function Rt(e){let t=new L,n=new L,r=new F,i=new N(.112,.154,.165,10),a=new N(.084,.084,.061,10),o=[];for(let[e,s]of Jt.entries()){let{count:c,radius:l,height:u,start:d,lamp:f}=s;for(let s=0;s<c;s++){let p=d+s*Ut/c,m=l*Math.cos(p),h=l*Math.sin(p);o.push(p,e,l,u),e===0&&(t.dot(Gt,m*.962,u-.163,h*.962,.212,.162,.212),n.shape(a,0xc4ffff,m,u-.121,h,1.79,.43,1.79)),t.shape(i,Gt,m,u-.087,h),n.shape(a,f,m,u-.016,h),r.add(m,u+.044,h,f,e===1?.48:.78)}}for(let e=0;e<12;e++){let r=[];for(let t=0;t<=12;t++){let n=t/12*1.309,i=e*Ut/12+.47*Math.sin(n-.43),a=2.774*Math.cos(n);r.push(new k(a*Math.cos(i),.72+2.77*Math.sin(n),a*Math.sin(i)))}let i=new fe(r);t.shape(new h(i,20,.078,6),Gt,0,0,0),n.shape(new h(i,20,.019,4),qt,0,0,0,1.024,1.023,1.024)}function s(e,r,i,a,o=!1){let s=new ee(e,i,6,96).rotateX(Math.PI/2);(o?n:t).shape(s,a,0,r,0)}return t.shape(new N(2.8,3.19,.486,72),Kt,0,.54,0),s(3.052,.513,.047,4715775,!0),s(2.815,.735,.076,Gt),s(.618,3.431,.068,Gt),s(.55,3.462,.035,qt,!0),t.mesh(e).name=`Aurora · bronze ribs and nozzles`,n.mesh(e,!0).name=`Aurora · running lights`,r.attach(e),o}function zt(){let e=new O([[10.23,0],[10.27,.094],[10.48,.146],[10.48,.356],[10.41,.443],[10.36,.45],[9.834,.45],[9.801,.389],[9.801,.31]].map(([e,t])=>new A(e,t)),160),t=new se(9.82,160).rotateX(-Math.PI/2).translate(0,.36,0),n=new d(2.75,72,24,0,Ut,0,Math.PI/2).translate(0,.72,0);return Te([t,e,n])}function Bt(e){let t=[];for(let n=0;n<e.length;n+=4)for(let r=0;r<Wt;r++)t.push(e[n],e[n+1],e[n+2],e[n+3],r);let n=new he,r=new be(new Float32Array(t),5);return n.setAttribute(`position`,new u(r,3,0)),n.setAttribute(`lip`,new u(r,1,3)),n.setAttribute(`seed`,new u(r,1,4)),n}function Vt(e){let t=new D(1,1,1,100),n=new y;return n.setIndex(t.index),n.setAttribute(`position`,t.attributes.position),n.setAttribute(`port`,new g(new Float32Array(e),4)),n.instanceCount=e.length/4,n}function Ht(e){let t=new b;t.name=`Aurora`,t.position.set(a.x,0,a.z),e.add(t);let n=Rt(t),r=new v(0),i=new v(-1),o=new v(new k),s=new T({uniforms:{grain:{value:Le()},seconds:r,score:o},vertexShader:`
      varying vec3 point, up, sight;
      void main(){
        point=position;
        up=normal;
        sight=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:It}),c=new M(zt(),s);c.name=`Aurora · water, dome and coping`,t.add(c);function l(e){return new T({uniforms:{seconds:r,elapsed:i},defines:e?{FLOW:1,DROPS:1}:{FLOW:1},vertexShader:It,fragmentShader:`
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
        }`,side:2,forceSinglePass:!0,blending:2,depthWrite:!1,transparent:!0})}let u=new M(Vt(n),l(!1)),d=new _e(Bt(n),l(!0));u.name=`Aurora · water arcs`,d.name=`Aurora · spray`;for(let e of[u,d])e.geometry.boundingSphere=new xe(new k(0,6,0),12),t.add(e);return(e,t,a)=>{u.visible=d.visible=!a,r.value=a?0:e,i.value=t;let s=pe.smoothstep;if(a){let e=t<0||t>=16?-1:Math.floor(t/4);e===3?o.value.set(.46,.18,0):o.value.set(+(e>=0),+(e>=1),+(e===2))}else{let e=t<4?Jt[0].count:t<8?Jt[0].count+Jt[1].count:n.length/4;u.geometry.instanceCount=e,d.geometry.setDrawRange(0,e*Wt),o.value.set(s(t,0,1)*(1-s(t,13,16)),s(t,4,5)*(1-s(t,12,15)),s(t,8,9.5)*(1-s(t,11.5,14)))}}}var Ut,Wt,Gt,Kt,qt,Jt,Yt=e((()=>{P(),Pe(),s(),Ce(),ze(),I(),Lt(),Ut=2*Math.PI,Wt=486,Gt=9855040,Kt=1190717,qt=0xffd289,Jt=[{count:12,radius:2.662,height:1.85,start:Ut/24,lamp:4584703},{count:16,radius:9.09,height:.56,start:Ut/32,lamp:0xb693ff},{count:8,radius:.78,height:3.48,start:Ut/16,lamp:qt}]}));function Xt(e){e.dot(mn,0,0,0,3.72,3.72,2.31);for(let t=-3;t<=3;t++){let n=t*.92;e.loop(t%2?V:hn,0,n,0,Math.sqrt(14-n*n),.14,0,Math.PI/2)}e.loop(W,0,0,0,5.71,.37,.42,1.23),e.loop(H,0,0,0,6.4,.09,.42,1.23),e.dot(U,4.32,4.34,1,.87,.87,.87)}function Zt(e){for(let t=0;t<=34;t++){let n=t/34*Math.PI*1.38,r=.04+1.21*Math.sin(t/34*Math.PI);e.dot(t<16?H:W,4.35*Math.cos(n+1.65),4.35*Math.sin(n+1.65),0,r,r,.57*r)}e.flare(V,.2,1,0,2.47),e.flare(H,3.22,3.94,0,1.43),e.flare(U,4.8,.27,0,.72)}function Qt(e){for(let t=-5;t<=5;t++){let n=1+8*Math.sin(.8*t+1)**2;e.box([V,mn,hn,U,W][Math.floor((t+5)*.45)],t,0,0,.64,n,.85),e.box(H,t,n*.5+.51,0,.64,.29,.85)}}function $t(e){for(let t of[-1,1]){let n=[];for(let r=-16;r<=16;r++){let i=t*3.22*Math.sin(r*.27),a=t*3.22*Math.cos(r*.27);n.push([i,r*.55,a]),t===1&&r%2==0&&e.beam(H,.109,[i,r*.55,a],[-i,r*.55,-a])}e.beam(t===1?V:U,.48,...n)}}function en(e){e.dot(0xff5934,0,0,0,3.2,3.2,2),e.loop(H,0,0,.1,3.7,.25);for(let t=0;t<16;t++){let n=Math.PI*t/8;e.shape(new j,t%2?U:W,-4.96*Math.sin(n),4.96*Math.cos(n),0,.36,t%2?.7:1.28,.26,n)}}function tn(e){e.shape(new j,V,0,2.51,0,3.8,4.52,1.5,-.32),e.beam(U,.28,[-1.32,-1.66,0],[-.13,-3.48,0],[-2.25,-6.32,0],[.42,-8.42,0]);for(let t=0;t<3;t++)e.flare(H,2.5+t,-2*t,0,.62)}function nn(e){let t=new d(1,10,8);for(let n=0;n<8;n++){let r=Math.PI*n/4;e.shape(t,n%2?U:hn,-3.2*Math.sin(r),3.2*Math.cos(r),0,1.26,2.75,.85,r)}e.dot(H,0,0,1.1,1.93,1.93,1.35)}function rn(e){for(let t=-2;t<=2;t++)e.box(H,t,1,0,.21,8.2,.21);e.beam(V,.55,[-4.7,6,0],[-3.42,4,0],[-4,-1,0],[0,-3,0],[4,-1,0],[3.42,4,0],[4.7,6,0]),e.box(W,0,4.59,0,8,.42,.62),e.box(V,0,-4,0,1.32,2.1,1),e.box(mn,0,-5,0,6,.76,1)}function an(e){for(let t=0;t<4;t++){let n=[];for(let e=0;e<=18;e++){let r=Math.PI*e/18,i=5.9-t*1.38;n.push([Math.cos(r)*i,Math.sin(r)*i-2.8,t*.42])}e.beam([U,W,V,mn][t],.52,...n)}e.flare(H,0,-4.68,1,1.67)}function on(e){for(let t=0;t<3;t++)e.beam([U,W,H][t],.32,[-2,-3,0],[t+.5,-1,0],[t+2,2,0],[t+3,t+4,0]);e.flare(H,-2,-3,.5,3.74),e.flare(V,-3,3,0,1.31)}function sn(e){for(let t=0;t<3;t++)e.loop([mn,V,U][t],0,0,0,5.73,.27,t*Math.PI/3,1.19);e.dot(H,0,0,0,1.33,1.33,1.33)}function cn(e){for(let t=-5;t<=5;t++)e.box(t<0?U:W,0,t,0,Math.sqrt(31-t*t)*2,.79,.52);e.beam(V,.39,[-6,-4,1],[-3,-2,1],[-1,-3,1],[2,1,1],[6,-4,1])}function ln(e){let t=[[-4,8,0],[-2,5,0],[-2,2,1],[0,-1,1],[4,-2,0],[3,-7,-1],[-1,-6,0],[0,-1,1]];for(let n=1;n<t.length;n++)e.beam(mn,.14,t[n-1],t[n]);for(let n of t.slice(0,-1))e.flare(H,...n,1.48)}function un(e){for(let t=-1;t<=1;t++){let n=t===0?2.48:-1.74,r=t*6.6;e.dot(t===0?U:0xff5936,n,r,0,2.84,3.14,2.84);for(let t of[-1,1])e.box(H,n,r+t*2.7,0,3.45,.62,2);e.box(W,n,r-3.59,0,.49,1.5,.64)}}function dn(e){for(let t=-1;t<=1;t++){let n=new j(1);e.shape(n,[U,V,hn][t+1],t*3.4,t?0:2,0,1.95,t?5:8,1.61,-.16*t)}}function fn(e){e.beam(W,.83,[3,8,0],[-3,0,0],[3,0,0],[-3,-8,0]);for(let t=-1;t<=1;t++)e.flare(V,t*3.34,-10,0,.89)}function pn(e,t,n,r,i,a,o,s,c){let l=gn[r];if(!l)return;let u=new Ye;l(u);let d=u.project(e,t,`Science and arts · `+l.name),f=Math.abs(i-26)>Math.abs(a),p=f?Math.sign(26-i)*Math.PI/2:a>0?Math.PI:0;d.geometry.computeBoundingBox();let m=(f?s:c)/2,h=d.geometry.boundingBox,g=o*(r>=100?.75:.58),_=Math.min((f?c:s)/13,(o-g-.9)/h.max.y,(g-.9)/-h.min.y),v=m+.35+_*(.95-h.min.z);return n.add(i+Math.sin(p)*(m+.36),g,a+Math.cos(p)*(m+.36),[5147563,0x9d5161,6573466][r%3],_*11),d.rotation.y=p,d.scale.setScalar(_),d.position.set(i+Math.sin(p)*v,g,a+Math.cos(p)*v),e=>{d.rotation.y=p+.126*Math.sin(r+e*.57),d.position.y=g+.51*Math.sin(e*.85+r),(l===sn||l===en||l===nn)&&(d.rotation.z=e*.18)}}var V,mn,H,U,W,hn,gn,_n=e((()=>{P(),Je(),V=5439474,mn=3508991,H=0xffefac,U=0xff438b,W=0xff9933,hn=0xb765ff,gn={2:an,5:tn,7:Qt,9:Zt,12:cn,14:rn,16:en,18:nn,21:on,111:un,113:Xt,119:sn,217:ln,222:$t,224:dn,227:fn}}));function vn(e){let t=new L,n=new w(1),r=19,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(e,r,a,o){for(let s=0;s<11;s++){let c=2.4*s,l=s===0?0:1.38*i()**.4,u=s===0?1.34:.57+i()*.66,d=o?[0xaa3628,0xe66627,9713468,7815224]:[1399371,1993061,1128512,2585450];t.shape(n,d[s%4],e+l*Math.sin(c),r+.79-l+i(),a+l*Math.cos(c),u,u*.81,u,c,2*c)}}function o(){let n=t.mesh(e);n.name=`Copper maples and evergreen canopy`,Array.isArray(n.material)||n.material.dispose(),n.material=new T({uniforms:{leaves:{value:Le()}},vertexColors:!0,vertexShader:`varying vec3 world,ink,surface;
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
 }`})}return{cluster:a,finish:o}}var yn=e((()=>{P(),ze(),I()}));function bn(e,t,n){let r=new E(new re,Se(e,t,!0),1e3),i=new ce,a=new te,o=new F,s=[],c=0;for(let l=0;l<3;l++){let u=23+l*11;for(let d=0;d<u;d++){let f=(d+n()*.36)*Math.PI*2/u,p=156+l*66+n()*15,m=26+p*Math.cos(f),h=p*Math.sin(f),g=19+(.24+.76*Math.max(0,Math.cos(f-2.59)))*(56+l*79)*n(),_=16+n()*14,v=15+n()*13,y=n(),b=n();if(.78*m+h<-300||m<0&&Math.abs(h-65)<31||m<0&&Math.abs(h+.32*m)<30&&g>85)continue;let x=l===1&&d===16?38:l===2&&d===24?81:g;function S(e,t,n,o,s,l=0,u=0){r.setMatrixAt(c,i.makeScale(t,n,o).setPosition(m+l,e,h+u)),r.setColorAt(c++,a.setRGB(s,y,b))}S(x/2,_,x,v,0);let C=pn(e,t,o,l*100+d,m,h,x,_,v);if(C&&s.push(C),S(x+.44,_+.32,.88,v+.32,.5),S(x+.94,_+.36,.16,v+.36,1),S(x+3,_*.6,4.5,v*.7,0),x>65){S(x+8,.33,11,.33,1);for(let e of[-1,1])S(x*.58,.21,x*.7,.26,1,e*_/2,-Math.sign(h)*v/2)}}}return r.count=c,e.add(r),o.attach(e),()=>{for(let e of s)e(t.value)}}function xn(){let e=[],t=[9778499,0xeb9441,1402221,8147577,1589625,3297614],n=[0xff9054,0xefa564,9240558,0xfc85ee,6215423];function r(r,i,a,o,s){let c=e.length;e.push({x:r,z:i,yaw:a,gear:o,height:.94+c*17%13*.01,coat:t[c%6],accent:n[c%5],walk:s})}for(let[e,t]of[.46,.61,1.74,2.28,2.98,3.21,4.56,4.77,5.4].entries()){let n=11.72+e%2*.4;r(48+n*Math.cos(t),-30+n*Math.sin(t),-Math.PI/2-t,e%2?`umbrella`:`phone`)}for(let e=0;e<15;e++){let t=e*2.4+(e===13?.19:0),n=23.86+e%3*.75;r(n*Math.cos(t),n*Math.sin(t),-Math.PI/2-t,e%3==0?`phone`:e%3==1?`pack`:`umbrella`)}return r(33,-14,-1,`umbrella`,[38,-9,9]),r(31,-6,1,`pack`,[47,-13,19]),r(35,-10,2.7,`cap`,[19,-6,2]),r(45,-46,-1.3,`umbrella`,[35,2,11]),r(46,-44,-1.4,`cap`,[30,1.5,15]),r(33,17,1.4,`umbrella`,[43,9,23]),r(-25,-38,1.5,`phone`,[34,-4,17]),r(78,-34,.2,`phone`),r(79,-33,-2.4,`umbrella`),r(76,-29,-1.7,`pack`,[5,18,14]),r(70,-32,-1.2,`umbrella`,[12,-1,6]),e}function Sn(e,t,r){let i=bn(e,t,r),a=new b;a.position.set(67,35,4),e.add(a);let o=tt(a),s=Me(e,new k,xn()),c=new L,l=new L,u=new F,d=new ve(1,1,8),f=new ge(1),p=1849667,m=0xb27543,h=0xffb658,g=6879487,_=new N(.83,1,.36,20);function v(e,t,n){let i=n%2?h:g;c.shape(_,p,e,.21,t),c.tube(m,e,.405,t,.91,.064),c.tube(p,e,2.58,t,.095,4.68);for(let n of[1,3.73,4.94])c.tube(m,e,n,t,.16,.16);l.tube(i,e,4.36,t,.128,1.02),u.add(e,4.37,t,i,1.18);for(let n=0;n<16;n++){let i=n*Math.PI/8,a=.25+r()*.4;c.shape(d,n%2?2714454:4489318,e+.58*Math.cos(i),.43+a/2,t+.58*Math.sin(i),.17,a,.17,.35*Math.cos(i))}}n.forEach(({x:e,z:t},n)=>v(e,t,n));let y=vn(e);function x(e,t,n){let i=6+r()*8;c.tube(4796711,e,2,t,.24,4);let a=n%4==1;for(let n=0;n<7;n++){let o=n*2.4,s=r()*2.2;y.cluster(e+s*Math.sin(o),i*.36+n*i*.065,t+s*Math.cos(o),a)}for(let n=0;n<18;n++){let o=n*1.22,s=2.36+r();l.tube(a?h:g,e+s*Math.cos(o),i*.47+Math.sin(o*1.86),t+s*Math.sin(o),.049,.124)}}function S(e,t,n,r){let i=n?1.8:r*6,a=n?r*6:1.8;c.box(p,e,.44,t,i,.88,a),c.box(m,e,.87,t,i+.24,.11,a+.24),l.box(h,e,.76,t,i+.06,.032,a+.06);for(let i=0;i<r;i++){let a=(i-(r-1)*.5)*6,o=n?e:e+a,s=n?t+a:t;x(o,s,i);for(let e=-2;e<3;e++)c.shape(f,3433564,n?o:o+e,1.03,n?s+e:s,.84,.55,.8)}}S(-34.2,-8,!0,16),S(66,-58.6,!1,7),S(4,42.38,!1,13),S(87,22,!0,6);for(let e=0;e<18;e++){let t=3+e*3.2;c.box(p,111,6,t,17,12,3.26);for(let e=0;e<4;e++)l.box([1194321,2184051,0xa67a53,6043204][Math.floor(r()*4)],102.4,1.52+e*3,t,.1,2.75,2.94)}return y.finish(),c.mesh(e),l.mesh(e,!0),u.attach(e),e=>{i(),o(t.value),s(t.value,0,e)}}var Cn=e((()=>{_n(),yn(),P(),s(),I(),Ce(),et(),Fe(),Ae()}));function wn(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createBufferSource();n.buffer=Xe(e),n.loop=!0;let r=e.createGain();r.gain.value=.23,n.connect(r).connect(t),n.start();let i=e.createStereoPanner(),o=e.createGain();o.gain.value=0,o.connect(i).connect(t);let s=e.createBiquadFilter();s.type=`bandpass`,s.Q.value=.5;let c=e.createGain();c.gain.value=.62,n.connect(s).connect(c).connect(o);let l=new Set;function u(t){for(let[n,r]of[1,1.5,2,2.51,3].entries()){let i=e.createOscillator();i.frequency.value=t*r;let a=e.createGain(),s=e.currentTime+.13*n;a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.086/(n+1),s+.046),a.gain.exponentialRampToValueAtTime(1e-4,s+3.48),i.connect(a).connect(o),i.start(s),i.stop(s+3.5),l.add(i),i.onended=()=>l.delete(i)}}function d(n){for(let[r,i]of(n?[587.33,880]:[880,587.33]).entries())for(let n of[1,2.012,3.008]){let a=e.createOscillator(),o=e.createGain(),s=e.currentTime+.217*r;a.frequency.value=i*n,o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.038/(n*n),s+.023),o.gain.exponentialRampToValueAtTime(1e-4,s+1.88/n),a.connect(o).connect(t),a.start(s),a.stop(s+1.9/n),l.add(a),a.onended=()=>l.delete(a)}}let f=e.createBiquadFilter();f.type=`bandpass`,f.Q.value=8;let p=e.createGain();p.gain.value=0,n.connect(f).connect(p).connect(t);let m,h=``,g;function _(){g=-1,m=void 0,h=``;for(let e of l)e.stop();l.clear()}let v=e.createBiquadFilter();v.type=`lowpass`,v.Q.value=2.5;let y=e.createGain();y.gain.value=0,n.connect(v).connect(y).connect(t);function b(t,n,l=`plaza`){let b=a.x-t.position.x,x=a.z-t.position.z,S=Math.hypot(b,x),C=t.rotation.y,w=e.currentTime;i.pan.setTargetAtTime(.84*(b*Math.cos(C)-x*Math.sin(C))/Math.max(1,S),w,.09);let T=l===`deck`,E=t.position.y,D=Math.min(1,E/160),O=l===`ascent`||l===`descent`;m!==void 0&&h===l&&(l===`ascent`&&m<159.81&&E>=159.81&&d(!0),l===`descent`&&m>9.61&&E<=9.61&&d(!1)),m=E,h=l;let ee=O?Math.min(1,Math.max(0,Math.min(160.12-E,E-8.82)/7)):0;f.frequency.setTargetAtTime(81+52*ee,w,.22),p.gain.setTargetAtTime(O?.9*ee+.18:0,w,.16),r.gain.setTargetAtTime(l===`plaza`?.23:T?.15:.035,w,.23),v.frequency.setTargetAtTime((T?510:175)+110*Math.sin(w*.81)+42*Math.sin(w*2.1),w,.38);let k=l===`ascent`&&E>=160.11;y.gain.setTargetAtTime(l===`plaza`?0:T||k?.49:.2*D,w,.24),o.gain.setTargetAtTime(l===`plaza`?1/(1+(S/23)**2):0,w,.16);let A=Math.floor(n/4);g===void 0&&(g=A),A!==g&&(A>=0?u([220,293.66,369.99,246.94][A]):_(),g=A);let te=n<0?0:Math.sin(Math.PI*n/16);s.frequency.setTargetAtTime(920+3300*te,w,.19),c.gain.setTargetAtTime(.53+.55*te,w,.17)}return t.gain.setTargetAtTime(.94,e.currentTime,.08),{reset:_,update:b,dispose(){t.disconnect(),_(),n.stop()}}}function Tn(){return ft(wn)}var En=e((()=>{$e(),s()}));function G(e,t,n,r,i){let a=r.clone().sub(n),o=n.clone().lerp(r,.5),s=jn.clone().scale(i,a.length(),i);s.applyQuaternion(new p().setFromUnitVectors(kn,a.normalize())),e.shape(s,t,o.x,o.y,o.z)}function Dn(e,t,n){return new k(e*Math.cos(n),t,-e*Math.sin(n))}function K(e,t,n,r,i,a,o,s){let c=Dn(n,r,i);e.shape(An.clone().scale(a,o,s).rotateY(i+Math.PI/2),t,c.x,r,c.z)}function q(e,t,n,r,i,a){e.shape(new N(n,n,a,144,1,!0),t,0,r,0),i<=0||(e.shape(new N(n-i,n-i,a,144,1,!0).scale(-1,1,1),t,0,r,0),e.shape(new le(n-i,n,144).rotateX(-Math.PI/2),t,0,r+a/2,0),e.shape(new le(n-i,n,144).rotateX(Math.PI/2),t,0,r-a/2,0))}function On(e,t,n,r,i=`#9bfff5`,a=`#081b27`){let o=document.createElement(`canvas`);o.width=1024,o.height=256;let s=o.getContext(`2d`);s.fillStyle=a,s.fillRect(0,0,1024,256),s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=i,s.font=`bold 47px monospace`,s.fillText(t,512,53,940),s.fillStyle=`#fff3d9`,s.shadowColor=`#ff994c`,s.shadowBlur=13,s.font=`600 116px Space, sans-serif`,s.fillText(e,512,158,930);let c=new ae(o);return c.colorSpace=x,c.anisotropy=4,new M(new D(n,r),new me({map:c}))}var kn,An,jn,Mn=e((()=>{P(),kn=new k(0,1,0),An=new re,jn=new N(1,1,1,8)}));function Nn(e){let{skin:t,hair:n,scarf:r,act:i}=e,a=new L,o=i===`coffee`||i===`watch`,s=i===`photo`||i===`scope`||i===`watch`;a.dot(n,0,.033,-.026,.129,.148,.134),a.dot(t,0,-.008,.022,.107,.123,.106),a.shape(Y,t,0,-.018,.13,.014,.018,.013);for(let e of[-1,1]){let s=.044*e;a.shape(Kn,t,.108*e,-.008,.012,.017,.037,.024),a.shape(Kn,2694436,s,.006,.117,.012,.009,.006),a.shape(Kn,Gn,s-.003,.009,.123,.003,.003,.002),a.box(n,s,.035,.113,.041,.008,.008,e*-.112),a.box(8796215,e*.012,-.057,.12,.027,.005,.006,e*.187),a.shape(Y,n,.096*e,.065,-.012,.033,.083,.078),o&&(a.shape(new ee(.036,.003,4,16),Wn,s,.006,.132),a.box(J,e*.089,.009,.074,.005,.006,.119)),(i===`point`||i===`map`)&&a.shape(Kn,r,.118*e,-.053,.024,.01,.019,.01)}if(o&&a.box(Wn,0,.008,.132,.021,.005,.005),s)a.dot(r,0,.108,-.014,.147,.097,.148),a.tube(r,0,.083,-.012,.147,.044),a.tube(J,0,.077,-.012,.148,.011),i===`photo`&&a.shape(Y,r,0,.206,-.033,.044,.039,.044),i===`scope`&&a.shape(Y,r,0,.074,.12,.135,.012,.099);else{for(let e=-2;e<=2;e++)a.shape(Y,n,e*.036,.099-e*.008,.071,.048,.043,.041);i===`map`&&a.shape(Y,n,0,.129,-.124,.092,.096,.095),i===`point`&&(a.shape(Y,n,0,-.033,-.152,.075,.158,.079,0,.32),a.tube(r,0,.046,-.14,.079,.022))}let c=i===`point`?-.34:i===`coffee`?.29:0,l=Bn(e)?.255:i===`watch`?-.19:i===`photo`?.08:0;return a.mesh(new b,!0).geometry.rotateX(l).rotateY(c).translate(0,1.57,.048)}function Pn(e,t,n){let{coat:r,scarf:i,skin:a,act:o}=t,s=o===`point`||o===`coffee`,c=o===`scope`?5587257:o===`map`?3623523:2568514;for(let t of[-1,1]){let n=t*(s?.112:.143),r=t*(o===`scope`?-.084:.054),i=X(n*.91,.475,r+.035);G(e,c,X(t*.099,.898,0),i,.094),e.shape(Y,c,i.x,i.y,i.z,.093,.093,.093),G(e,c,i,X(n,.143,r),.077),e.tube(Hn,n,.141,r,.085,.122),e.tube(Wn,n,.16,r,.087,.014),e.shape(Y,Hn,n,.077,r+.045,.091,.066,.146),e.soft(Un,n,.025,r+.046,.162,.05,.262)}if(!n){let t=s?.717:.873,n=[[.242,t],[.247,t+.035],[.201,1.06],[.23,1.28],[.194,1.37],[.08,1.404]];e.shape(new O(n.map(([e,t])=>new A(e,t)),14),r,0,0,0,1,1,.795),e.shape(Y,r,0,1.319,0,.254,.091,.164),e.box(Un,0,1.13,.18,.017,.48,.018),e.shape(Y,r,0,1.33,-.121,.196,.097,.099)}if(e.tube(a,0,1.442,.017,.072,.152),n||(e.shape(new N(.137,.153,.1,14),i,0,1.414,.012,1,1,.99,0,.073),e.box(i,-.086,1.286,.183,.075,.239,.028,-.15),e.box(Gn,-.099,1.203,.198,.077,.011,.004,-.15)),o===`scope`||o===`photo`){for(let t of[-1,1])e.box(J,t*.144,1.254,.132,.049,.265,.042,t*.125),e.box(J,t*.128,1.285,-.134,.05,.208,.067);e.soft(J,0,1.114,-.22,.327,.418,.16),e.box(Un,0,1.076,-.305,.241,.147,.038),e.box(i,0,1.11,-.327,.249,.017,.008),e.box(Wn,.078,1.104,-.333,.015,.041,.008),e.box(Gn,0,1.213,-.303,.04,.04,.008,Math.PI/4)}else e.box(J,.018,1.156,.168,.042,.573,.037,.69),e.box(J,.018,1.156,-.174,.042,.573,.037,.69),e.soft(o===`watch`?9654584:J,.203,.926,.006,.117,.229,.314),e.box(Wn,.265,.949,.014,.019,.041,.068)}function Fn(e,t,n,r){e.box(J,t,n,r,.186,.096,.014),e.box(8584948,t,n,r-.008,.174,.086,.004);for(let i=0;i<9;i++){let a=.016+.012*(i*7%4),o=t+i*.016-.071;e.box(1127755,o,n-.039+a*.5,r-.011,.014,a,.002),e.box(i%3?0xffb550:0xff4e96,o,n-.04+a,r-.012,.013,.004,.002)}e.shape(Kn,Gn,t+.069,n,r-.014,.011,.011,.003),e.shape(Kn,Wn,t-.067,n+.022,r+.008,.016,.016,.006),e.shape(Kn,J,t-.067,n+.022,r+.014,.011,.011,.003)}function In(e,t,n,r,i){let{x:a,y:o,z:s}=i,c=t===`scope`,l=t===`coffee`,u=(e,t,n)=>X(a+r*e,o+t,s+n);e.dot(n,a,o,s,.034,.045,.031);for(let t=0;t<4;t++){let r=.032-t*.017,i=.057-.006*Math.abs(t-1),a=c?u(.014,.012,r):u(.018,r,.009),o=c?u(.002,.065,r):u(-.009,r+.006,l?.048:.035),s=c?u(-i+.017,.102,r):u(-i,r+.007,l?.061:.018);G(e,n,a,o,.009),G(e,n,o,s,.008),e.dot(n,o.x,o.y,o.z,.009,.009,.009),e.dot(n,s.x,s.y,s.z,.008,.008,.008)}let d=c?u(-.053,.004,-.017):u(-.059,.023,l?-.032:-.013);G(e,n,u(0,-.013,-.014),d,.012),e.dot(n,d.x,d.y,d.z,.012,.012,.012)}function Ln(e,{act:t,coat:n,skin:r,scarf:i}){function a(a,o,s){let c=X(a*.202,1.314,.016),l=o.clone().lerp(s,.844);je(e,n,c,o,.081),e.shape(Y,n,c.x,c.y,c.z,.082,.082,.084),e.shape(Y,n,o.x,o.y,o.z,.079,.079,.08),je(e,n,o,l,.067),G(e,Un,o.clone().lerp(l,.783),l,.07),G(e,i,o.clone().lerp(l,.8),o.clone().lerp(l,.86),.071),t===`scope`||t===`photo`||t===`map`||t===`coffee`&&a<0?In(e,t,r,a,s):(e.shape(Y,r,s.x,s.y,s.z,.043,.051,.048),e.shape(Kn,r,s.x-a*.034,s.y+.025,s.z-.012,.021,.018,.03))}let o=e=>a(e,X(.266*e,1.097,-.042),X(.172*e,.987,.131));if(t===`photo`){Fn(e,0,1.552,.427);for(let e of[-1,1])a(e,X(.228*e,1.277,.281),X(.124*e,1.526,.422))}else if(t===`point`)o(-1),a(1,X(.235,1.364,.271),X(.21,1.477,.461)),G(e,r,X(.19,1.503,.469),X(.167,1.547,.53),.014);else if(t===`scope`){for(let t of[-1,1]){let n=t*.055;a(t,X(t*.251,1.25,.242),X(t*.121,1.512,.283)),e.tube(J,n,1.574,.26,.052,.191,0,Math.PI/2),e.tube(Wn,n,1.574,.327,.055,.018,0,Math.PI/2),e.tube(2398639,n,1.574,.356,.044,.009,0,Math.PI/2),G(e,J,X(t*.122,1.427,.086),X(t*.067,1.552,.226),.008)}e.box(J,0,1.574,.281,.166,.028,.068)}else if(t===`map`)a(1,X(.287,1.092,.149),X(.223,1.264,.383)),Fn(e,.131,1.278,.397),a(-1,X(-.201,1.098,.148),X(.004,1.261,.371));else if(t===`coffee`)o(1),a(-1,X(-.237,1.068,.064),X(-.165,1.195,.287)),e.shape(new N(.052,.04,.139,12),Gn,-.109,1.209,.302),e.tube(J,-.109,1.278,.302,.056,.016),e.tube(0xc76538,-.109,1.212,.302,.05,.063);else for(let e of[-1,1])a(e,X(.24*e,1.123,-.156),X(.032*e,.986,-.254))}function Rn(e){let t=new v(0),n=Ne(e),r=[],i=new E(new D(1.12,.85).rotateX(-Math.PI/2),new T({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 q;
        void main(){
          q=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 q;
        void main(){
          gl_FragColor=vec4(.003,.009,.026,.81*(1.-smoothstep(.11,1.,dot(q,q))));
        }`}),Vn.length);zn.forEach((a,o)=>{let s=[2,11,15,3,4,16][o],c=n?{...a,skin:De(s),coat:ut[(o*3+2)%ut.length]}:a,l=new L;Pn(l,c,!!n),Ln(l,c);let u=l.mesh(e,!0);u.name=`Skywalk guest · `+c.act;let d=u.geometry;n||(u.geometry=Te([d,Nn(c)]));let f=new Float32Array(u.geometry.attributes.position.count);c.act!==`photo`&&c.act!==`scope`&&f.fill(1,d.attributes.position.count),u.geometry.setAttribute(`glance`,new de(f,1));let{x:p,z:m}=Vn[o];if(u.position.set(p,0,m),u.scale.setScalar(c.size),u.rotation.y=c.a+Math.PI/2+c.turn,n){let e=new oe,t=new ce,i=c.act===`photo`||c.act===`scope`,a=Bn(c)?.255:c.act===`watch`?-.19:c.act===`photo`?.08:0,l=c.act===`point`?-.34:c.act===`coffee`?.29:0;n.bind(`Guest`+s,t);let d=new ce,f=[`Dock`,`Platform`,`Overshirt`,`Bomber`,`Oilskin`,`Split`][o];n.bind(f,d,Oe(c.coat)),u.updateMatrix(),r.push(n=>{let r=Math.sin(n*1.57+p);e.rotation.set(a,l+(i?0:.21*Math.sin(.87*n+m)),0,`YXZ`),e.position.set(0,1.57+.008*r,.048+.006*r),e.updateMatrix(),t.multiplyMatrices(u.matrix,e.matrix),d.makeTranslation(0,.008*r,.006*r).premultiply(u.matrix)})}i.setMatrixAt(o,new ce().makeRotationY(u.rotation.y).setPosition(p,.006,m)),u.material.onBeforeCompile=e=>{e.uniforms.guestTime=t,e.vertexShader=`uniform float guestTime; attribute float glance;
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
      `)}});for(let e of r)e(0);return n?.update(0),i.name=`Skywalk · contact shadows`,e.add(i),(e,i)=>{t.value=i?0:e;for(let e of r)e(t.value);n?.update(t.value)}}var zn,Bn,Vn,J,Hn,Un,Wn,Gn,Y,Kn,X,qn=e((()=>{P(),Pe(),Ee(),dt(),ke(),I(),ot(),Mn(),zn=[{a:-1.61,turn:.12,size:1.015,coat:0xc64b38,scarf:0xffae58,skin:0xc78461,hair:2630186,act:`photo`},{a:-1.565,turn:-.27,size:.958,coat:2197402,scarf:0xa5fff3,skin:0xe8af7c,hair:7685173,act:`point`},{a:.09,turn:.17,size:1.067,coat:0xb77633,scarf:6803410,skin:8867642,hair:2892068,act:`scope`},{a:1.19,turn:.73,size:.984,coat:7618430,scarf:0xff989a,skin:0xaa6d4a,hair:2235689,act:`map`},{a:1.25,turn:-.97,size:1.034,coat:4223342,scarf:0xffbb64,skin:0xd89668,hair:0xb1a092,act:`coffee`},{a:2.3,turn:-.56,size:.99,coat:3757692,scarf:0xe95d38,skin:0xecaa79,hair:3482412,act:`watch`}],Bn=e=>e.act===`map`||e.act===`coffee`,Vn=zn.map(e=>({...at(Bn(e)?15.99:21.48,e.a),r:Bn(e)?.72:.65})),J=1516342,Hn=1383464,Un=2307140,Wn=0x997040,Gn=0xffefcb,Y=new d(1,8,6),Kn=new d(1,6,4),X=(e,t,n)=>new k(e,t,n)})),Jn,Yn=e((()=>{Jn=`varying vec2 film;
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
`}));function Xn(){let e=document.createElement(`canvas`);e.width=768,e.height=384;let t=e.getContext(`2d`),n=new ae(e);n.colorSpace=x;let r=new me({map:n}),i=-1,a=!1;return{mount(e,t){let n=new D(.79,.79),i=n.attributes.uv;for(let e=0;e<i.count;e++)i.setX(e,(i.getX(e)+ +(t>0))/2);let a=new M(n,r);a.position.set(-t*.313,1.43,.117),e.add(a)},update(e,r){let o=Math.round(e/.3048);if(i!==o||a!==r){i=o,a=r,t.fillStyle=`#061721`,t.fillRect(0,0,768,384),t.fillStyle=`#8ffff2`,t.font=`bold 26px monospace`,t.textAlign=`center`,t.fillText(r?`S E A T T L E   C E N T E R`:`O B S E R V A T I O N   D E C K`,384,60),t.fillStyle=`#ffdaad`,t.shadowColor=`#ff7a20`,t.shadowBlur=13,t.font=`bold 135px Space, sans-serif`,t.fillText(String(o),277,236,296),t.font=`bold 71px Space, sans-serif`,t.fillText(`FT`,502,235),t.shadowBlur=0,t.fillStyle=`#8efeee`;for(let e of[-1,1])t.font=`bold 113px sans-serif`,t.fillText(r?`↓`:`↑`,384+e*295,228);for(let e=0;e<=52;e++){let n=e%5==0?34:16;t.fillStyle=e*10>o?`#2b5363`:`#8effef`,t.fillRect(69+e*12,307-n*.5,6,n)}n.needsUpdate=!0}}}}function Zn(e){let t=new b;t.name=`Helix · observation car`,e.add(t);let n=new L,r=new L;n.box(tr,0,-.12,0,3.05,.24,2.88),n.box(Qn,0,3.02,0,3.05,.14,2.88),n.box(tr,0,1.48,1.42,3.02,2.98,.13);let i=new L;for(let e of[-1,1]){let t=e*1.445;n.box(Qn,t,.145,0,.17,.29,2.85),n.box(Qn,t,1.42,.975,.17,2.95,.87),n.box(Qn,t,2.84,0,.17,.28,2.85),i.box(Qn,t,-1.47,0,.12,3.02,2.84);for(let i=0;i<8;i++)n.box($n,t*.932,1.5,i*.101+.56,.094,2.7,.019),r.box(i%4==0?rr:3430502,e*1.296,1.53,i*.101+.56,.023,1.77,.012);n.box(er,t*.91,.81,0,.086,.076,2.71),r.box(nr,t*.92,2.88,0,.1,.023,2.77),n.box(Qn,t*.96,1.42,-1.32,.117,2.94,.145),r.box(rr,t*.91,1.48,-1.26,.021,2.69,.021),r.box(nr,t*.94,.17,0,.021,.043,2.76),n.box(er,t*.94,1.43,-1.208,.036,2.84,.035),r.box(rr,e*.81,1.44,1.344,.021,2.7,.018)}let a=i.mesh(t);a.position.y=2.94;for(let e=-8;e<=8;e++)n.box($n,e*.158,.006,0,.008,.008,2.83),n.box($n,e*.158,2.922,0,.068,.08,2.78);n.box(tr,0,2.87,-1.345,2.89,.22,.14),r.box(nr,0,2.731,-1.276,2.63,.026,.038),n.mesh(t),r.mesh(t,!0);let o=new L;o.box(tr,0,.123,-1.345,2.89,.246,.14),o.box(er,0,.67,-1.255,2.62,.05,.07),o.box(nr,0,.645,-1.236,2.61,.013,.025),o.box(nr,0,.24,-1.247,2.6,.023,.027);let s=o.mesh(t,!0),c=new v(0),l=new M(new re(2.85,2.64,2.76),new T({uniforms:{height:c,grain:{value:Le()}},side:1,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 film;
   void main(){
     film=uv;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Jn}));l.position.y=1.53,t.add(l);let u=On(`SPACE NEEDLE`,`S E A T T L E    •    1 9 6 2`,1.44,.37);u.position.set(0,1.67,1.32),u.rotation.y=Math.PI,t.add(u);let d=Xn(),f=[-1,1].map(e=>{let n=new b,r=new L,i=new L;r.box(1653064,0,1.49,0,1.43,2.98,.065);for(let e=0;e<16;e++)r.box(3628138,(e-7.5)*.087,1.49,.041,.026,2.83,.017);for(let t of[-1,1]){i.box(t===e?nr:rr,t*.673,1.49,.066,.019,2.85,.046);let n=1.43+t*.41;r.box(er,-e*.297,n,.084,.816,.04,.06),i.box(nr,-e*.297,n,.118,.816,.009,.005)}return r.box(er,e*.093,1.43,.083,.036,.82,.073),r.mesh(n),i.mesh(n,!0),d.mount(n,e),t.add(n),n.position.z=-1.384,n});return{cab:t,update(e,t,n,r){c.value=n,l.visible=e<1,s.position.y=-.74*pe.smoothstep(e,.2,1),s.visible=e<1,a.visible=e>0,a.scale.y=Math.max(.001,e),e>0&&d.update(n,r);for(let n=0;n<2;n++)f[n].visible=e>0&&t<1,f[n].position.x=(n?1:-1)*(.707+1.49*(1-e+t))}}}var Qn,$n,er,tr,nr,rr,ir=e((()=>{P(),I(),Mn(),ze(),Yn(),Qn=665912,$n=5932947,er=0xe6a163,tr=463647,nr=0xffc478,rr=7340010})),ar,or=e((()=>{ar=`varying vec4 screen;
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
 float fleck=tex(q*6.2);
 float puddle=tex(q*.97)+.34*fleck;
 float exposed=smoothstep(17.8,19.,r);
 // The inner edge stays polished under cover. The outer courses catch
 // blown rain and the warm reflections of the recessed glass lights.
 float stone=tex(vec2(mod(floor(block.x),128.),floor(block.y))+.5);
 vec2 joints=abs(fract(block+.5)-.5)*vec2(r*.049087,.5);
 float cut=min(joints.x,joints.y)+.003*(fleck-.5);
 float seam=mark(cut,.004);
 float bevel=(1.-smoothstep(.004,.015,cut))*(1.-smoothstep(.005,.026,fwidth(cut)));
 float wet=.16+.84*smoothstep(.35,.85,puddle+.14*(.5-stone)+.09*bevel)*(.64+.36*exposed);
 vec3 rock=mix(vec3(.023,.057,.083),vec3(.055,.086,.107),stone);
 rock+=vec3(.052,.069,.08)*bevel;
 rock*= (.55+.8*speck)*(1.-.62*wet);
 vec2 rain=q*1.9;
 vec2 cell=floor(rain);
 float phase=tex(cell+.5);
 vec2 impact=fract(rain)-.5-.39*(fract(phase*vec2(37.,71.))-.5);
 float age=fract(time*.91+phase*23.4);
 float rings=mark(length(impact)-age*.71,.009)
   *max(0.,1.-age*2.44)*exposed*(.23+.67*wet);
 vec2 warp=vec2(tex(q*vec2(78.,178.)),tex(q*vec2(47.,91.)))-.5;
 warp+=(fleck-.5)*.25;
 vec2 uv=screen.xy/screen.w*vec2(.5,-.5)+.5;
 vec2 rough=(warp*(1.17-.93*wet)+1.28*impact*rings)*vec2(.022,.068);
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
 color+=vec3(.88,.345,.095)*(.82*exp(-4.5*edge)+.47*exp(-2.7*foot))*(.49+speck*.63+puddle*.29+wet*.19);
 color+=vec3(.062,.106,.147)*rings;
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}
`}));function sr(){let e=12.2,t=1.59,n=Math.asin(t/e),r=new m;r.absarc(0,0,22.12,0,2*Math.PI,!1);let i=new ye;return i.absarc(0,0,e,n,2*Math.PI-n,!1),i.lineTo(15.5,-1.59),i.lineTo(15.5,t),i.closePath(),r.holes.push(i),new _(r,80).rotateX(-Math.PI/2).rotateY(R)}function cr(e,t,n,r){let i=new c(1,1);r.addEventListener(`abort`,()=>i.dispose(),{once:!0});let a=new ne,o=new v(0),s=new M(sr(),new T({uniforms:{time:o,grain:{value:Le()},reflection:{value:i.texture}},vertexShader:`
         varying vec4 screen;
         varying vec3 p;
         void main(){
           p=(modelMatrix*vec4(position,1.)).xyz;
           screen=projectionMatrix*viewMatrix*vec4(p,1.);
           gl_Position=screen;
         }`,fragmentShader:ar}));s.name=`Rain on the brass compass`,t.add(s);let l=e.getObjectByName(`rain`),u=-1/0;function d(t,n,r){let a=t.getRenderTarget();try{return t.setRenderTarget(i),t.compileAsync(r,n,e)}finally{t.setRenderTarget(a)}}function f(t,r,c,d){if(o.value=d,r.rotation.x>=pe.degToRad(r.fov*.5)){u=-1/0;return}if(!c&&d>=u&&d-u<.12)return;u=d;let{width:f,height:p}=t.domElement,m=Math.min(.64,(n?550:840)/Math.max(f,p));i.setSize(Math.max(1,Math.floor(f*m)),Math.max(1,Math.floor(p*m))),a.copy(r),a.position.y=2*lt-r.position.y,a.rotation.x*=-1;let h=t.getRenderTarget(),g=l.visible;s.visible=l.visible=!1,t.setRenderTarget(i);try{t.render(e,a)}finally{t.setRenderTarget(h),s.visible=!0,l.visible=g}}return{prepare:d,reflect:f}}var lr=e((()=>{P(),ze(),ot(),or()}));function ur(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.scale(.5,.5);let r=fr.map((e,t)=>{let r=R+dr*e/32,i=t%2==1,a=i?`#ffc399`:`#70fff4`,o=t%4,s=Math.floor(t/4);n.save(),n.translate(o*512,s*1024),n.fillStyle=`#05131d`,n.fillRect(0,0,512,1024),n.textAlign=`center`,n.fillStyle=a,n.font=`600 26px Plex, monospace`,n.fillText(`S P A C E   N E E D L E`,256,79);let c=n.createRadialGradient(256,366,2,256,366,222);c.addColorStop(0,i?`#ce6440`:`#148e97`),c.addColorStop(.94,`#091c27`),n.fillStyle=c,n.beginPath(),n.arc(256,366,208,0,dr),n.fill(),n.save(),n.translate(256,366);for(let e=0;e<120;e++)n.rotate(dr/120),n.fillStyle=e%10?`#477080`:a,n.fillRect(-1.5,197,3,e%10?8:18);n.rotate(-r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-191),n.lineTo(13,-163),n.lineTo(-13,-163),n.fill(),n.restore();for(let e=0;e<22;e++){n.beginPath();let r=e/22;for(let i=0;i<333;i++){let a=(i-166)/166,o=401-145*(Math.max(0,1-Math.abs(a-.22*Math.sin(t))*(2.2-r))*(.88+.05*Math.sin(t*7+a*11)+.04*Math.sin(t+a*24)))*(1-r)+35*Math.sin(a*7+.71*t)*(1-r)**2;n.lineTo(90+i,o+4.6*e)}n.strokeStyle=a,n.lineWidth=1.8,n.globalAlpha=1-.64*r,n.stroke()}n.globalAlpha=1;let l=Math.round((-r*360/dr+360)%360),u=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`][Math.round(l/45)%8];n.fillStyle=`#fff2cf`,n.font=`bold 55px Space, sans-serif`,n.fillText(u+`   /   `+String(l).padStart(3,`0`)+`°`,256,677),n.fillStyle=a,n.fillRect(49,746,414,3),n.font=`bold 54px Space, sans-serif`,n.fillText(e<16?`←  Plaza lift`:`Plaza lift  →`,256,858,428),n.font=`600 32px Plex, monospace`,n.fillText(Math.round(Math.min(e,32-e)*dr*st/32)+` m`,256,940),n.restore();let d=new D(1.06,2.12),f=d.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,(o+.01+f.getX(e)*.98)/4,1-(s+.01+(1-f.getY(e))*.98)/2);let p=Dn(15.32,1.99,r);return d.rotateY(r+Math.PI/2).translate(p.x,p.y,p.z)}),i=new ae(t);i.colorSpace=x,i.anisotropy=4;let a=new M(Te(r),new me({map:i}));a.name=`View bearings and the shortest walk to the plaza lift`,e.add(a)}var dr,fr,pr=e((()=>{P(),Pe(),ot(),Mn(),dr=Math.PI*2,fr=[2,6,10,14,18,22,26,30]}));function mr(e){let t=new b;t.name=`Skywalk · 520 ft`,t.position.y=lt,e.add(t);let n=new L,r=new L,i=new F;q(n,Q,22.205,-.04,.16,.11),q(r,_r,22.04,.039,.085,.036),q(n,Z,22.08,.085,.17,.048);for(let e=0;e<52;e++){let t=R+br*(e+.5)/52,a=Dn(22.02,.095,t),o=Dn(22.75,2.18,t);G(n,gr,a,o,.015),K(n,Q,22.02,.215,t,.11,.29,.14),K(r,_r,21.93,.2,t,.054,.156,.024),K(n,Z,22.25,.685,t,.096,.15,.146),K(r,_r,22.166,.716,t,.04,.051,.02),K(n,Q,22.73,2.148,t,.06,.058,.067),K(n,gr,22.714,2.157,t,.025,.024,.076),e%2==0&&i.add(a.x,.15,a.z,yr,.78)}q(n,Z,22.28,.716,.108,.052),q(n,hr,22.26,.684,.075,.019),q(r,yr,22.211,.678,.022,.011),q(r,0xd7ae7c,22.176,.734,.008,.007),q(n,4619917,22.75,2.177,.018,.007);let a=new M(new N(22.75,22.02,2.085,52,1,!0,R+Math.PI/2+Math.PI/52),new ie({color:6473706,transparent:!0,opacity:.062,side:2,depthWrite:!1,specular:0xd8fafc,shininess:44}));a.position.y=1.1375,t.add(a);let o=new L;K(o,Q,15.4,-.014,R,3.24,.04,.43);for(let e of[15.34,15.41,15.48])K(o,Z,e,.008,R,3.14,.005,.016);let s=o.mesh(t),c=new b;t.add(c);let l=On(`SKY LIFT`,`S P A C E    N E E D L E`,3.56,.86);l.position.copy(Dn(15.65,3.26,R)),l.rotation.y=R+Math.PI/2,t.add(l);let u=new L,d=new L,f=On(`↓  Plaza`,`G R O U N D   L E V E L`,1.66,.424);f.position.copy(Dn(15.295,1.64,R)),f.rotation.y=R+Math.PI/2,c.add(f);for(let e of[-1,1]){K(u,Q,15.04,1.44,R+e*.051,1.6,2.88,.2);for(let t=0;t<12;t++)K(u,2311e3,15.166,1.47,R+e*(.007+t*.0077),.043,2.79,.046);K(d,vr,15.209,1.41,R+e*.004,.013,2.74,.025),K(d,_r,15.264,1.64+e*.222,R,1.72,.009,.018),K(u,hr,15.23,.13,R+e*.049,1.52,.26,.1),K(d,yr,15.29,.132,R+e*.049,1.39,.024,.016),K(n,Z,15.22,1.6,R+e*.112,.18,3.2,.63),K(r,vr,15.58,1.54,R+e*.112,.073,3.08,.06)}K(u,Z,15.2,1.64,R,1.79,.516,.118),u.mesh(c),d.mesh(c,!0),ur(t);for(let e=0;e<32;e++){let t=R+(e+.5)*br/32;if(K(n,Z,15.15,1.875,t,.17,3.75,.35),K(r,yr,15.345,2.05,t,.035,2.42,.03),e===0)continue;let a=t-Math.PI/32,o=fr.includes(e);K(n,hr,13.93,1.86,a,2.85,3.74,.14),K(n,Q,14.48,2,t,.2,2.91,1.32),K(r,e%3==1?1524565:6172702,14.02,1.87,a,2.64,2.94,.021),K(n,Z,14.47,.706,a,2.89,.11,1.64);for(let t=0;t<10;t++){let i=a+(t-4.5)*.0176;K(n,5583909,14.11,1.96,i,.041,2.8,.097),t%2==0&&K(r,e%3==1?5088163:0xb86533,14.175,1.94,i,.012,2.8,.01)}o&&(K(n,Z,15.21,1.99,a,1.16,2.23,.12),K(n,hr,15.262,1.99,a,1.1,2.18,.093),K(n,Q,15.11,2,a,.24,2.9,.21));for(let t of[-1,1]){let o=a+t*.068,s=.68+.17*Math.cos(a*3+t),c=Dn(14.55,3.35,o);n.tube(Z,c.x,3.35-s*.5,c.z,.028,s);let l=3.26-s;r.tube(e%3==1?7794145:0xffb264,c.x,l,c.z,.139,.396);for(let e of[-1,1])n.tube(Z,c.x,l+e*.22,c.z,.154,.049);i.add(c.x,l,c.z,e%3==1?5688519:0xff9051,.59),K(n,Q,15.17,2.01,o,.043,2.65,.065)}K(n,Q,15.24,.718,a,3.015,.099,.371),K(r,yr,15.208,3.21,a,2.84,.022,.076),K(r,_r,15.448,.681,a,2.93,.014,.016),K(n,hr,15.23,.34,a,3.02,.68,.49),K(r,_r,15.49,.185,a,2.46,.044,.04),K(n,Z,15.23,3.53,a,3.02,.4,.49)}let p=new M(new N(15.09,15.09,2.63,62,1,!0,R+Math.PI/2+Math.PI/32,br-br/32),new ie({color:3037301,specular:5470852,shininess:28,opacity:.265,transparent:!0,depthWrite:!1}));p.position.y=2.009,t.add(p),q(n,Q,17.6,3.99,6,.39),q(r,_r,17.615,3.93,.03,.043),q(r,yr,17.34,3.78,.14,.036),q(r,vr,15.68,3.75,.045,.06);for(let e=0;e<144;e++){let t=e*br/144;K(n,Z,16.45,3.731,t,.065,.098,1.89),e%6==0&&K(r,_r,16.45,3.65,t,.046,.069,1.82)}return n.mesh(t),r.mesh(t,!0),i.attach(t),{deck:t,closed:c,threshold:s}}var hr,Z,Q,gr,_r,vr,yr,br,xr=e((()=>{P(),pr(),I(),Ce(),ot(),Mn(),hr=530984,Z=0xb47b53,Q=4284532,gr=0xafd0d0,_r=0xffddaa,vr=6026741,yr=0xff9d48,br=Math.PI*2}));e((()=>{}));function Sr(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r),a=(n*e.x+r*e.z)/i,o=e.x**2+e.z**2-a**2;if(a<0&&o<15.6**2)return!1;let s=Math.sqrt(484-o)-a;return 1.62+(t.y-e.y)*s/i>.12}function Cr({train:e,boat:t,downtown:n},r,i){let a=document.querySelector(`#landmarks`),o=document.querySelector(`#sky-pins`),s=!1;function c(){!document.body.classList.contains(`on-deck`)||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`)||(s=!s,a.setAttribute(`aria-pressed`,String(s)),o.hidden=!s,r())}Ie(a,c,i),window.addEventListener(`keydown`,e=>{e.code!==`KeyL`||e.ctrlKey||e.altKey||e.metaKey||e.repeat||c()},{signal:i}),i.addEventListener(`abort`,()=>{a.setAttribute(`aria-pressed`,`false`),o.replaceChildren()},{once:!0});function l(e,t){let n=document.createElement(`span`);return n.textContent=e,n.hidden=!0,o.append(n),{label:n,anchor:t,halfWidth:Math.ceil(10+e.length*3.6)}}o.hidden=!0;let u=[l(`Great Wheel`,new k(-765,39,245)),l(`Downtown`,n),l(`Monorail`,e),l(`Mount Rainier`,new k(-1790,385,540)),l(`Elliott Bay ferry`,t),l(`MoPOP`,new k(80,25,63)),l(`Aurora Fountain`,new k(48,2,-30)),l(`Glasshouse`,new k(6,10,-68))],d=new k,f=[];return e=>{if(!s)return;f.length=0;let t=innerWidth,n=innerHeight,r=n<530?20:36;for(let{label:i,anchor:a,halfWidth:o}of u){let s=d.copy(a).project(e),c=Math.round((s.x+1)*.5*t),l=Math.round((1-s.y)*.5*n),u=s.z<1&&s.z>0&&c>o&&c<t-o&&l>r+94&&l<n-56&&(c>236||l>r+153)&&Sr(e.position,a)&&!f.some(e=>Math.abs(e.x-c)<o+e.w&&Math.abs(e.y-l)<r+30);if(i.hidden===u&&(i.hidden=!u),!u)continue;f.push({x:c,y:l,w:o});let p=`translate3d(`+c+`px,`+l+`px,0) translate(-50%,-100%)`;i.style.transform!==p&&(i.style.transform=p)}}}var wr=e((()=>{P(),Re()})),Tr,Er=e((()=>{Tr=`varying vec2 local;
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
`}));function Dr(e){let t=new b;return t.name=`Seattle Center · upper air lanes`,e.add(t),tt(t,{taxis:[{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:.79,bank:.092},{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:3.68,bank:.092},{x:0,y:137,z:0,rx:85,rz:96,rate:-.171,phase:2.14,bank:.11}],ferry:{x:0,y:183,z:0,rx:108,rz:102,rate:-.087,phase:1.42,bank:.064},couriers:[{x:0,y:154,z:0,rx:56,rz:48,rate:-.123,phase:3.37,bank:.11},{x:0,y:151,z:0,rx:52,rz:46,rate:-.159,phase:.98,bank:.12}]})}function Or(e,t){let n=[[-170,52,96,146,49,4165801],[-194,93,132,116,44,9060959],[-270,78,244,305,72,2590874],[-310,49,291,211,56,0xc95b47],[-368,89,359,239,93,0xa94a49],[-573,142,267,266,92,3767452],[-500,61,248,327,99,3381657],[-295,52,2,209,61,2656940],[-460,69,84,231,77,2596279],[-587,56,161,184,48,0xaf4851],[-730,46,447,285,116,7098762],[-895,151,612,479,113,9976930],[-466,126,744,556,132,3702174],[-101,73,366,325,92,7422615],[-56,84,158,138,57,8549271],[-1307,193,335,882,148,5535894],[-1445,187,486,746,126,7357530],[-1530,153,255,1200,146,3561328],[-1320,32,-312,441,119,9852492],[-1044,53,-640,619,103,4951457],[-160,52,-208,186,46,3764621],[-65,45,-232,173,58,9979768],[156,56,-261,263,57,4100525],[172,64,-116,162,51,9065832],[258,32,154,187,91,4357288],[404,81,79,329,67,0xc24753],[369,53,-227,411,91,4750241],[649,65,-88,311,73,8469304],[227,67,372,391,93,3702428],[113,49,220,174,56,6699371],[106,61,387,281,77,0xb65155],[446,63,441,386,104,3176614],[322,54,-428,382,96,8412732]],r=new E(new D,new T({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`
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
     }`,fragmentShader:Tr}),n.length),i=new ce,a=new te;n.forEach(([e,t,n,o,s,c],l)=>{r.setMatrixAt(l,i.makeScale(o,s,1).setPosition(e,t,n)),r.setColorAt(l,a.setHex(c))}),r.name=`Mist over the avenues`,e.add(r)}var kr=e((()=>{P(),et(),Er()}));function Ar(e,t,n,r){let i=e=>n+e*r;function a(t,n,a,o,s,c,l){e.box(t,i((n+o)/2),(a+s)/2*r,c,l,Math.hypot(o-n,s-a)*r,l,Math.atan2(n-o,s-a))}for(let t of[-1,1]){let n=t*9,r=t>0?Lr:Ir;for(let t of[-1,1])e.box(Ir,i(t*19),2,n,9,4,4),a(r,t*19,2,t*12,39,n,3.6);a(r,-18,17,18,17,n,2.4),a(r,-14,39,9,74,n,2.7),a(r,12,39,9,74,n,2.7),a(Ir,-31,39,9,74,n,1.7),a(r,9,74,63,39,n,1.55),a(Ir,9,74,37,39,n,1.35),a(r,-33,39,68,39,n,3.8);for(let e of[43,54])a(Ir,e,39,e,18,n*.5,1.4)}e.box(Ir,i(9),74*r,0,5,4,22),e.box(5847107,i(-24),43*r,0,15,9,18),e.box(0xb5714b,i(-24),44*r,9,12,2,1.5),e.box(Lr,i(48.5),39*r,0,14,5,20),e.box(0xca7742,i(48.5),18*r,0,14,3,11);for(let n of[-15,4,23,42,61])e.box(0xff8642,i(n),39*r,11.5,12*r,1.5,1.5),t.add(i(n),39*r,13,0xb33420,4.8,1.7);t.add(i(9),74*r+2,12,Mr,13),t.add(i(68),39*r,12,Mr,8),t.add(i(-31),40*r,12,Nr,7),t.add(i(48.5),36*r,11,Nr,8)}function jr(e){let t=new b;t.position.set(-1340,-13,0),t.rotation.y=Math.PI/2,e.add(t);let n=new L,r=new F;n.box(Fr,358,-3,-156,432,6,272),n.box(2111305,350,-3,-348,296,6,112);for(let[e,t]of[[260,.93],[390,1.06],[490,.79]]){n.box(2241608,e-5,-3,0,75,6,40),Ar(n,r,e,t),r.add(e,5,21,Nr,11,1.5);for(let t of[-1,1])n.box(3426394,e+t*21,4,17,1.7,8,1.7),r.add(e+t*21,8,18,Nr,7)}let i=[2642021,7683639,5857643,3421766];for(let e=0;e<24;e++){let t=162+17*e;for(let r=0;r<3;r++){let a=(1+(e*7+r*3)%4)*3;n.box(i[(e+r*3)%4],t,a/2,-38-14*r,15,a,11)}e%4==1&&(n.box(2309200,t,7,-138,60,14,77),n.box(9729113,t,9,-99,47,2.6,2),r.add(t,10,-96,Nr,9,1.7)),e%3&&r.add(t,3,-18,e%5?Nr:Pr,6.5)}for(let[e,t,i]of[[235,20,90],[447,-20,70]]){n.box(Fr,e,-.8,(i+t)/2,10,1.6,i-t);for(let a=i;a>t;a-=16)n.box(3492187,e,-1.7,a,4,8,4),r.add(e,3,a,a===i?Pr:Nr,a===i?9:5)}let a=n.mesh(t,!0);a.name=`Elliott Bay · container terminal`,r.attach(t)}var Mr,Nr,Pr,Fr,Ir,Lr,Rr=e((()=>{P(),Ce(),I(),Mr=0xff3026,Nr=0xffaa49,Pr=8709375,Fr=1453633,Ir=7617862,Lr=0xfd6543})),zr,Br=e((()=>{zr=`varying vec3 p;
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
`}));function Vr(){let e=[0,385,0],t=[],{lerp:n,smoothstep:r}=pe,{sin:i,cos:a}=Math,o=2099,s=1;for(let c=1;c<=112;c++){let l=426*c/112;for(;Ur[s][0]<l;)s++;let u=Ur[s-1],d=Ur[s],f=(l-u[0])/(d[0]-u[0]),p=n(u[1],d[1],f),m=n(u[2],d[2],f),h=r(l,16,93)*(1-r(l,235,426)),g=e.length/3;for(let s=0;s<208;s++){let u=s*2*Math.PI/208,d=i(u),f=a(u),_=n(p,m,r(d,-.9,.9)),v=u+.15*i(3*u-l*.014)+.032*i(5*u+l*.042),y=1-Math.abs(i(10*v+.9*i(3*v)))**.7,b=12*a(6*v+1)+6*i(13*v-.02*l)+4*i(24*v+.035*l);o=Math.imul(o,1664525)+0x3c6ef35f>>>0;let x=2.7*(o/4294967296-.5),S=2.3*i(45*v+l*.17)+1.5*i(59*v-l*.3)+x,C=_+h*(.68*b+16*y-9+S);e.push(d*l,C,f*l);let w=g+s,T=g+(s+1)%208;c===1?t.push(0,w,T):t.push(w-208,w,T,T,T-208,w-208)}}let c=new he;return c.setAttribute(`position`,new ue(e,3)),c.setIndex(t),c.computeVertexNormals(),c}function Hr(e){let t=new M(Vr(),new T({transparent:!0,vertexShader:`
        varying vec3 p;
        varying vec3 face;
        void main(){
          p=position;
          face=normal;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:zr}));t.name=`Mount Rainier`,t.position.set(-1790,0,540),t.rotation.y=Math.atan2(1790,-540),e.add(t)}var Ur,Wr=e((()=>{P(),Br(),Ur=[[0,385,385],[14,379,383],[28,381,374],[44,371,370],[61,356,358],[75,343,351],[86,341,352],[104,328,345],[124,308,331],[139,305,310],[165,279,293],[191,267,273],[213,248,271],[228,250,263],[253,239,238],[287,217,231],[320,206,203],[352,185,201],[398,153,167],[426,70,70]]})),Gr,Kr=e((()=>{Gr=`uniform float time;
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
    vec3 view=normalize(world-cameraPosition);
    vec2 behind=fract(st)+.21*vec2(dot(view,vec3(normalSide.z,0.,-normalSide.x)),view.y);
    float roomDepth=1.-smoothstep(.18,.61,max(aa.x,aa.y));
    float blind=(1.-smoothstep(.21,.26,abs(behind.x-.5)))*smoothstep(.3,.4,behind.y);
    float ceiling=1.-smoothstep(.019,.043+aa.y,abs(behind.y-.666));
    window*=1.+roomDepth*(.39*ceiling+.29*blind-.32);
    color+=shade*(.027+1.16*window)*on*(.53+seed);
    vec3 reflected=reflect(view,normalSide);
    float shine=pow(.5+.5*sin(reflected.x*24.+reflected.z*8.+seed*5.),4.);
    color+=vec3(.004,.026,.037)*shine*lit.x*lit.y*(1.-on);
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
`}));function qr(){let e=new Jr,t=21201,n=()=>((t=Math.imul(t,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let t=-35;t<37;t++)for(let r=-35;r<38;r++){let i=t*45+22.5,a=r*45-2.5,o=Math.hypot(i,a),s=i*.78+a+346;if(s<44||o>1640||Math.abs(i)<118&&Math.abs(a)<110||i<=105&&i>-462&&Math.abs(a-65)<32||o<350&&Math.abs(i)>120&&Math.abs(a)>120&&n()<.24)continue;let c=Math.max(0,1-Math.hypot(i+637,a-591)/653),l=Math.max(0,1-Math.hypot(i-10,a-550)/389),u=5+n()**1.6*(28+c*181+l*137+54*Math.max(0,1-o/800));s<84&&(u=Math.min(18,u)),i<0&&Math.abs(a+.32*i)<30&&(u=Math.min(u,Math.max(9,125-.16*o))),o>1150&&(u*=.43);let d=15+n()*17,f=14+n()*17,p=n(),m=n(),h=o<650&&m>.97;e.add(i,u/2,a,d,u,f,0,p,m,h),o<998&&(e.add(i,u+.8,a,d+.29,1.67,f+.25,.7,p,m,h),e.add(i+2,u+3,a,d*.38,3.2,f*.51,.7,p,m,h),(u>66||n()<.15)&&e.add(i,u+1.58,a,d+.42,.48,f+.41,1,p,m,h),u>92&&(e.add(i,u+8,a,.93,12,.93,.6,p,m),e.light(i,u+14,a,0xff1824,16)));for(let t=0;t<4;t++)e.light(i-20,4,a-21+t*11,t%3?0xff9950:0xffe5bd,4+n()*5),e.light(i+16-t*11,5,a-21,t%2?9956351:0xff6437,4+n()*5);if(!(u<80))for(let t=0;t<5;t++)e.light(i+d*(n()-.5),u+2,a-f/2,0xa3e5ff,6.5)}return e}var Jr,Yr=e((()=>{P(),Kr(),Jr=class{windows=[];drums=[];points=[];colors=[];radii=[];tint=new te;add(e,t,n,r,i,a,o,s,c,l=!1){(l?this.drums:this.windows).push(e,t,n,r,i,a,o,s,c)}light(e,t,n,r,i){this.points.push(e,t,n),this.radii.push(i);let a=this.tint.setHex(r);this.colors.push(a.r,a.g,a.b)}finish(e,t){let n=new ce,r=new te,i=(i,a)=>{if(!i.length)return;let o=a?new N(.5,.5,1,24):new re,s=new T({uniforms:{time:t},defines:a?{ROUND:1}:{},vertexShader:`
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
         }`,fragmentShader:Gr}),c=new E(o,s,i.length/9);for(let e=0;e<i.length;e+=9){let t=i;c.setMatrixAt(e/9,n.makeScale(t[e+3],t[e+4],t[e+5]).setPosition(t[e],t[e+1],t[e+2])),c.setColorAt(e/9,r.setRGB(t[e+6],t[e+7],t[e+8]))}c.name=a?`Skyline · drums`:`Skyline · stepped towers`,e.add(c)};if(i(this.windows,!1),i(this.drums,!0),!this.points.length)return;let a=new he;a.setAttribute(`position`,new ue(this.points,3)),a.setAttribute(`tint`,new ue(this.colors,3)),a.setAttribute(`radius`,new ue(this.radii,1));let o=new _e(a,new T({uniforms:{time:t},depthWrite:!1,transparent:!0,blending:2,vertexShader:`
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
        }`}));o.name=`Skyline · copper streets and aviation lights`,e.add(o)}}})),Xr,Zr=e((()=>{Xr=`/world/assets/summit-districts-CXBddSPy.json`}));function Qr(e,t){for(let[n,r,i,a,o,s]of t){let t=.5+.42*Math.cos(n*3),c=s===2;function l(i,a,s,l,u=0){e.add(n+u,i,r,a,s,a,l,o,t,c)}let u=i*(s===1?.61:.74);l(u/2,a,u,.1),l((i+u)/2,a*.84,i-u,0);for(let e of[u,i-.38,i-4]){let t=e===u?a:a*.84;l(e,t*1.053,2.9,.7),l(e+.6,t*1.08,.83,1)}l(i+5,a*.59,9.9,.6),l(i+10,a*.59,.63,1);let d=i>265?22:8;for(let s of[-1,1]){let f=s*.24*a;if(l(i+9+d*.46,.74,d,.7,f),l(i+7+d,.67,3,1,f),e.light(n+f,i+9+d,r,0xff1918,i>265?35:21),!c)for(let c of[-1,1]){let l=n+s*a*.42,d=r+c*a*.42;e.add(l,(i+u)/2,d,.98,i-u,.98,1,o,t),e.light(l,i,d,o<.43?6016511:0xff5856,12)}}for(let t=27;t<i-12;t+=29){let i=t<u?a:a*.84;l(t,i*1.055,3.71,.6),l(t-1,i*1.07,.43,1);for(let a=0;a<6;a++){let s=Math.PI*2*a/6;e.light(n+.54*i*Math.cos(s),t,r+.54*i*Math.sin(s),o<.43?9295871:0xffb768,8)}}if(s===1)for(let s of[-1,1]){let c=n+s*a*.63;e.add(c,i*.33,r,a*.35,i*.66,a*.63,.1,o,t),e.add(c,i*.66,r,a*.4,1.37,a*.66,1,o,t)}}}function $r(e){if(!Array.isArray(e)||e.length!==6||!e.every(Number.isFinite))return!1;let[t,n,r,i,a,o]=e;return Math.max(Math.abs(t),Math.abs(n))<2100&&r>0&&r<500&&i>0&&i<120&&a>=0&&a<=1&&[0,1,2].includes(o)}function ei(e,t,n){let r=[-517,542,314,31,.71,0],i=qr();Qr(i,[r]),i.finish(e,t);let a,o=!1;return{downtown:new k(r[0],r[2],r[1]),start(){if(o||a)return;let r=a=new AbortController;fetch(Xr,{signal:r.signal}).then(async i=>{if(!i.ok)return;let a=await i.json();if(r.signal.aborted||!Array.isArray(a)||!a.length||a.length>256||!a.every($r))return;let s=new Jr;Qr(s,a),s.finish(e,t),o=!0,n()}).catch(()=>{}).finally(()=>{a===r&&(a=void 0)})},cancel(){a?.abort(),a=void 0}}}var ti=e((()=>{P(),Yr(),Zr()}));function ni(e,t,n){for(let n of[65,69.8])e.box(li,-276,6.849,n,248,1.255,1),e.box(ci,-276,7.423,n,248,.154,1.05),t.box(ui,-276,6.691,n-.535,248,.058,.071),e.box($,-399.5,8.38,n,1,1.8,2.7),t.box(0xff5733,-399.5,9.29,n,1,.14,2.7);for(let n=-151;n>=-403;n-=14){e.tube($,n,3.008,67.4,.592,6.016),e.box($,n,5.991,67.4,1.15,.468,6.97);for(let t of[-1,1])e.box(li,n,4.578,67.4+t*1.34,.623,.37,3.81,0,-t*.729);t.tube(di,n,1.223,67.4,.72,.085)}for(let r of[-1,1]){let i=67.4+r*6.9;e.box($,-380,7.58,i,54,.84,5.15),t.box(ui,-380,8.06,i-r*2.28,54,.12,.45);for(let t=0;t<11;t++)e.box($,-404+t*5,6.45,i+r*1.68,.78,12.9,.77);let a=67.4+r*4.8;e.box(4426138,-380,14,a,55,.32,10,0,r*.26),t.box(di,-380,12.86,a+r*4.74,55,.29,.44);for(let e=0;e<12;e++)t.box(e%2?ui:7320762,-407+e*4.91,14.22,a,.37,.24,10,0,r*.26),e%2&&n.add(-407+e*4.91,13.22,a+r*4.74,di,3.1)}t.box(0xffeeb9,-380,15.44,67.4,56,.44,1.2);for(let e=0;e<7;e++)n.add(-401+e*8,15.81,67.4,ui,4.3);e.box(ci,-423,10,65,31,20,29),e.box($,-423,20,65,31.5,.54,29.5);for(let n=0;n<5;n++)t.box(n===4?di:0xbc7d3d,-423,4+n*3.7,65,31.2,.62,29.2),e.box(ci,-433+n*5,21.3,66,3.7,2.2,12)}function ri(e,t,n){for(let e of[-400,39]){t.box($,e,3.25,67.4,10,.5,22.6),t.box(ci,e,1.5,67.4,10,3,7.2);for(let r of[-1,1])t.box(ci,e,1.5,67.4+r*11,10,3,.6),n.box(r<0?di:ui,e,3.5,67.4+r*10.8,10,.16,.45)}let r=new L;r.box(9917254,0,.54,0,4.31,.68,1.97),r.box(1122866,-.22,1,0,3.19,.65,1.84),r.box(0xc98349,-.22,1.36,0,2.39,.17,1.79),r.box(0xffcb44,-.27,1.55,0,.43,.23,.95),r.box(0xff341c,-2.1,.81,0,.32,.25,1.83);for(let e of[-1,1])r.box(0xffe7ac,2.09,.81,e*.61,.4,.28,.59);let i=r.mesh(new b,!0),a=new E(i.geometry,i.material,20),o=new E(new D(16,4).rotateX(-Math.PI/2),new T({depthWrite:!1,blending:2,transparent:!0,vertexShader:`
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
      }`}),20);for(let t of[a,o])t.boundingSphere=new xe(new k(-180,1,67.4),233),e.add(t);let s=new ce;return e=>{for(let t=0;t<20;t++){let n=t%2?-1:1,r=(t*22+8*Math.cos(t*2.7)+(n>0?15:11)*e)%440;s.makeRotationY(n>0?0:Math.PI).setPosition(-180+(r-220)*n,.16,67.4+n*6),a.setMatrixAt(t,s),o.setMatrixAt(t,s)}a.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0}}function ii(e,t,n,r){for(let e of[-1,1]){let i=e<0?di:ui;for(let a=0;a<31;a++){let o=24-14*a;if(a%4==0)continue;let s=67.4+11.5*e;t.box($,o,2.45,s,.25,4.9,.28),t.box(li,o,4.95,s-e*1.1,.3,.18,2.51),n.box(i,o,5.02,s-e*1.8,.54,.25,1.25),r.add(o,5.21,s-e*1.8,i,2.7)}}let i=new v(0),a=new M(new D(451,29).rotateX(-Math.PI/2),new T({uniforms:{train:i},vertexShader:`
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
      }`}));return a.position.set(-181.5,.12,67.4),a.name=`Fifth Avenue · lamplight on wet asphalt`,e.add(a),i}function ai(e,t){let n=[[2.04,1.55,0,3.68],[2.68,1.55,.03,3.45],[3.57,1.42,.09,2.54],[4.29,1.04,.25,1.68],[4.62,.26,.62,1.27]];for(let r=0;r<3;r++){let i=[],a=[];for(let[e,[o,s,c,l]]of n.entries()){let n=[c,1.37-.11*(o-2.04),l-.22,l];for(let e of[0,1]){let a=r===2&&e?.73:1;for(let c of[-1,1])i.push(o*t,n[r+e],c*s*a)}if(e)for(let n of[0,2,1,3]){let r=4*e+n,i=4*e+[2,0,3,1][n];t>0?a.push(r-4,i-4,i,r-4,i,r):a.push(r-4,i,i-4,r-4,r,i)}}let o=new he;o.setAttribute(`position`,new ue(i,3)),o.setIndex(a),o.computeVertexNormals(),e.shape(o,r===1?mi:fi,0,0,0)}for(let n of[-1,1])e.box(pi,3.03*t,.85,n*1.48,1.87,.32,.11),e.dot(0xfff3cf,4.41*t,.94,n*.68,.206,.244,.28);e.box(ci,4.61*t,.92,0,.074,.61,.5)}function oi(e,t,n,r){let i=new L,a=t===0?-1:+(t===3),o=a?6.33:8.54,s=-a*1.107;i.box(fi,s,.74,0,o,1.48,3.08),i.box(mi,s,2.29,0,o,1.7,3.07),i.box(fi,s,3.32,0,o,.48,3.1),i.box(fi,s,3.61,0,o,.16,2.49),i.box(ci,s,-.247,0,o-.35,.502,1.07),i.box($,s,3.694,0,o-.39,.052,1.81);let c=a?3:4;for(let e of[-1,1]){i.box(pi,s,.854,1.55*e,o,.391,.078),i.box(0xffdb8c,s,3.53,1.343*e,o,.224,.29);for(let n=0;n<c;n++){let r=s+(n-(c-1)/2)*2.045;i.box((t+n)%3==0?8247036:0xffae4e,r,2.286,1.543*e,1.738,1.264,.063),i.box(0xffe4ac,r,3.723,.404*e,1.585,.043,.67)}}if(a&&ai(i,a),t<3){i.box(ci,4.87,1.75,0,1.29,3.08,2.22);for(let e=-1;e<=1;e++)i.box($,4.716+e*.24,1.74,0,.092,3.31,2.42)}let l=i.mesh(e,!0);if(l.name=`Monorail · car `+(t+1),l.material.onBeforeCompile=e=>{e.uniforms.clock=n,e.uniforms.direction=r,e.vertexShader=`uniform float clock, direction;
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
    `)},!a)return{body:l};let u=new b,d=new b;for(let e of[u,d]){let t=new F;for(let n of[-1,1])t.add(a*4.65,1.18,n*.81,e===u?0xffd795:0xff3822,e===u?3.54:1.87),t.add(a*4.77,1.26,n*.81,e===u?0xdffefe:0xff351b,.54,3.1);t.attach(e),l.add(e)}return{body:l,head:u,tail:d,end:a}}function si(e,t){let n=new L,r=new L,i=new F;ni(n,r,i);let a=ri(e,n,r),o=ii(e,n,r,i);n.mesh(e).name=`Fifth Avenue · Westlake and twin guideways`,r.mesh(e,!0).name=`Fifth Avenue · running lights`,i.attach(e);let s=new v(0),c=new v(1),l=Array.from({length:4},(t,n)=>oi(e,n,s,c)),u=Ue-65-13*Math.PI,d=He/1.8+7,f=-1;return e=>{if(e===f)return;f=e;let n=(e+5.2/1.8)%(d*2),r=n>=d,i=Ge(n%d*1.8,r),p=r?Ue-i.remaining:i.remaining;s.value=e,a(e),c.value=r?-1:1,o.value=i.x-400;for(let e=0;e<l.length;e++){let{body:n,head:r,tail:i,end:a}=l[e],o=p+(e-1.5)*9.25-u,s=pe.clamp(o/26,0,Math.PI/2);n.position.set(70+Math.min(0,o)+26*Math.sin(s),8,39+26*Math.cos(s)-Math.max(0,o-13*Math.PI)),n.rotation.y=s,e===1&&(t.copy(n.position).y+=3),r&&i&&a&&(r.visible=a*c.value<0,i.visible=!r.visible)}}}var ci,$,li,ui,di,fi,pi,mi,hi=e((()=>{P(),Ce(),I(),qe(),ci=1121838,$=4612984,li=8824239,ui=0xff952f,di=6353133,fi=0xc8e2ed,pi=0xff6424,mi=1190723}));function gi(e){let t=new L,n=new F;t.box(bi,0,1,0,68,3.4,19.5),t.box(yi,0,3,0,66,1,19.6),t.box(0xbd6722,0,4.9,0,62,3.1,17.5);for(let e=-5;e<=5;e++)t.box(Si,e*6,5,0,1.1,3.5,19.2);for(let[e,r,i]of[[7.8,67,19],[11,60,17]]){t.box(yi,0,e,0,r-1,3.3,i-1),t.box(Si,0,e+1.5,0,r+1,.5,i+1);for(let a of[-1,1]){t.box(xi,a*r/2,e,0,1,1.9,i-1);for(let o=-5;o<=5;o++){let s=r/11*o;t.box(o%3?0xffeb99:xi,s,e,a*i/2,r/11-.6,2,1),n.add(s,e,a*(i/2+1.2),0xf7972d,4.6,1.45)}}}for(let e of[-1,1]){t.box(bi,e*38,1,0,8,3.4,14),t.box(0xffc05a,e*38,2.7,0,8,.45,14.3);for(let n of[-1,1])t.box(yi,e*36,2.9,n*7.5,5,1.5,1.2),t.box(0xff6c1c,e*12,13.6,n*7.2,6.6,1.75,1.8);let r=e*23.4;t.box(yi,r,13.6,0,10.4,2.2,14),t.box(0xffe48e,r,15.2,0,10.6,1.6,15.5),t.box(Si,r,16.4,0,11.5,.85,16.5),t.box(6193810,r,20.1,0,.78,7.6,.78),t.box(Si,r,21.3,0,5.7,.5,.5),n.add(r,24,0,0xff5860,5.2),t.box(yi,e*6,15,0,5,4.8,5),t.box(Si,e*6,15.6,0,5.2,.8,5.2),t.box(bi,e*6,17.8,0,5.2,.85,5.2)}n.add(0,14,0,2484223,9),t.mesh(e,!0).name=`Elliott Bay ferry`,n.attach(e)}function _i(e){let t=new v(0),n=new v(1),r=new M(new D(180,96),new T({uniforms:{flow:t,speed:n},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}));return r.rotation.x=-Math.PI/2,r.position.set(48,.4,0),e.add(r),(e,r)=>{n.value=Math.abs(r),t.value=2.6*e}}function vi(e,t){let n=new b;n.rotation.y=-Math.PI/2,e.add(n),gi(n);let r=xt(n),i=new b;n.add(i);let a=new F;a.add(-24,15.6,-8.7,3800969,7),a.add(-24,15.6,8.7,0xff243d,7),a.add(39,4.1,0,0xfff9cd,6),a.attach(i);let o=_i(i);return e=>{let a=e*.014,s=Math.cos(a);n.position.set(-790,-18,-220-275*Math.sin(a)),t.copy(n.position).y+=17,i.rotation.y=s<0?Math.PI:0,o(e,s),r(e)}}var yi,bi,xi,Si,Ci=e((()=>{P(),yt(),Ce(),I(),yi=877652,bi=1058101,xi=0xffb133,Si=0xabcdd1}));function wi(e){let t=new b;t.position.copy(Mi),t.rotation.y=1.7,e.add(t);let n=new L,r=new L,i=new F;for(let e of[-1,1]){let t=e*3.7;for(let r of[-1,1]){let i=r*Math.atan2(12,27);n.box(6189701,r*6,-13.5,t,1.65,Math.hypot(12,27),1.6,i),n.box(e>0?Oi:Ai,r*6,-13.5,t+.85,.85,Math.hypot(12,27),.4,i),n.box(2373970,r*12,-26.4,t,4,1.2,4)}r.shape(new ee(bt,.59,5,42),e>0?Oi:Di,0,0,e*1.68)}n.tube(Di,0,0,0,2.5,10.4,0,Math.PI/2),n.tube(0xfff6b5,0,0,5.55,1.5,.7,0,Math.PI/2),n.mesh(t,!0),i.add(0,0,6.4,Di,13);for(let e=0;e<42;e++){let t=e*ji,n=Math.sin(t),a=-Math.cos(t);if(i.add(n*bt,a*bt,2.5,Di,6),e%2==0){let o=bt/2;r.box(e%6?Di:Oi,n*o,a*o,1.7,.87,bt,.45,t);for(let e=7;e<bt;e+=4)i.add(n*e,a*e,2.2,Di,4.7)}}let a=r.mesh(t,!0);a.name=`Great Wheel · rim`,i.attach(a);let o=new L;o.box(1847368,0,-.22,0,2.35,.44,2.75),o.box(0xffd18c,0,-1.11,0,2.45,1.34,2.85),o.box(Di,0,-2.06,0,2.4,.56,2.82);let s=o.mesh(new b,!0),c=new E(s.geometry,s.material,42);c.name=`Great Wheel · gondolas`,c.boundingSphere=new xe(new k,bt+4),t.add(c);let l=new ce;return e=>{a.rotation.z=e*Math.PI/32;for(let e=0;e<42;e++){let t=a.rotation.z+e*ji;c.setMatrixAt(e,l.makeTranslation(bt*Math.sin(t),-bt*Math.cos(t),0))}c.instanceMatrix.needsUpdate=!0}}function Ti(e){let t=new b;t.position.set(Mi.x,-14,Mi.z),t.rotation.y=Math.atan(.78),e.add(t);let n=new L,r=new F;n.box(3490384,-25,-2.2,8,620,4.4,14),n.box(0xffae58,-177.5,.5,2,315,.7,.9),n.box(0xffae58,152.5,.5,2,265,.7,.9);for(let e=-326;e<280;e+=16)Math.abs(e)<20||(n.box(5268597,e,2.4,2,.55,4.8,.55),r.add(e,4.9,2,e%3?ki:Ai,6.5));function i(e,t,i,a,o){let s=i/2,c=(1-t)/2;n.box(1781312,e,-2.7,c,i,3.6,t+1),n.box(5333107,e,-.45,c,i+.8,.9,t+1);let l=t-o-8,u=-o-l/2,d=s-7;n.box(2504776,e,4,u,d*2,8,l);for(let i of[-1,1]){n.box(i>0?5137267:2373703,e+i*d/2,9.5,u,Math.hypot(d,4)+2,1,l+2,-i*Math.atan2(4,d)),n.box(a,e+i*d,6.7,u,1.5,.78,l);for(let t=3;t<l-1;t+=5){let r=t%7==0?7357765:t%3?0xffdb8e:a;n.box(r,e+i*d,3.65,u+t-l/2,1.3,4,3.8)}for(let a=6;a<t;a+=12){let t=e+i*(s-1);n.box(3229269,t,1.75,-a,.7,3.5,.7),r.add(t,3.8,-a,a%5?ki:Ai,6)}r.add(e+i*s,1,-t,a,8)}n.box(a,e,12.3,u,1.2,.78,l);for(let t=7;t<l-5;t+=13){let r=u+t-l/2;n.box(2504775,e+d/2,10.1,r,6,1.8,8),n.box(a,e+d/2+.7,11.25,r,3,.65,6)}for(let r=3;r<2*d;r+=5)n.box(ki,e-d+r,3.3,-t+8,3.9,4.7,.6)}i(-276,126,60,ki,2),i(-189,94,52,Ai,8),i(-97,75,44,ki,4),i(0,78,58,Di,29),i(99,63,52,Ai,8),i(208,103,68,ki,4),n.mesh(t,!0).name=`Central waterfront`,r.attach(t)}function Ei(e,t){Ti(e);let n=wi(e),r=vi(e,t),i;function a(e){e!==i&&(i=e,n(e),r(e))}return a(0),a}var Di,Oi,ki,Ai,ji,Mi,Ni=e((()=>{P(),Ce(),vt(),I(),Ci(),Di=0xff2387,Oi=0xffc5d8,ki=0xffb342,Ai=8973823,ji=2*Math.PI/42,Mi=new k(-765,13,245)})),Pi,Fi=e((()=>{Pi=`uniform sampler2D grain;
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
`})),Ii,Li=e((()=>{Ii=`uniform sampler2D grain;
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
`})),Ri,zi=e((()=>{Ri=`varying vec3 p;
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
`}));function Bi(e,t){let n=.78*e+t+346;return Math.max(-15,Math.min(-.05,(n-46)*.45))}function Vi(e,t){let n=new k,r=new k,i=si(e,n),a=Ei(e,r),o=new v(0),s=Dr(e);Hr(e),jr(e);let c={time:o,grain:{value:Le()}};Or(e,c);let l=new M(new d(1,28,18),new T({uniforms:c,side:1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:Pi}));l.name=`High over Elliott Bay`,l.frustumCulled=!1,l.renderOrder=20,e.add(l);function u(t,n,r){let i=new M(n,new T({uniforms:c,vertexShader:`
       varying vec3 p;
       void main(){
         p=position;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:r}));i.name=t,e.add(i)}u(`Sound and moon path`,new D(4620,4620).rotateX(-Math.PI/2).translate(0,-18,0),Ii);let f=new D(4600,4600,1,4).rotateX(-Math.PI/2),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e),n=[-6,13,46,1900,4300][Math.floor(e/2)]-.78*t-346;p.setXYZ(e,t,Bi(t,n),n)}return u(`Waterfront and avenues`,f,Ri),{train:n,boat:r,...ei(e,o,t),update(e){o.value=e,i(e),a(e),s(e)}}}var Hi=e((()=>{P(),kr(),Rr(),Wr(),ti(),hi(),Ni(),ze(),Fi(),Li(),zi()}));function Ui(e,t,n,r){let i=e.getObjectByName(`Storm ceiling`),a=new b;a.visible=!1;let{cab:o,update:s}=Zn(a),{deck:c,closed:l,threshold:u}=mr(a),d=Rn(c),f=cr(e,c,t,n),p=0,m=Vi(a,r),h=Cr(m,r,n);return e.add(a),n.addEventListener(`abort`,m.cancel,{once:!0}),{guests:Vn,prepare:m.start,async warm(t,r){try{await t.compileAsync(a,r,e),n.aborted||await f.prepare(t,r,a)}catch{}},hide(){m.cancel(),a.visible=!1,i.visible=!0},update(e,t,n,r){p=t,a.visible=!0,i.visible=!1;let f=ht(e);o.visible=e<20.18,l.visible=!o.visible,u.visible=f.doors>0,c.visible=f.y>=134;let h=it(f.y);o.position.set(h.x,f.y,h.z),o.rotation.y=f.angle-Math.PI/2,o.visible&&s(f.frost,f.doors,f.y,r),m.update(t),c.visible&&d(t,n)},reflect(e,t,n){c.visible&&f.reflect(e,t,n,p),o.visible||h(t)}}}var Wi=e((()=>{P(),qn(),ir(),ot(),lr(),xr(),wr(),Hi()}));function Gi(e,n,r,i,a,o,s){let c=document.querySelector(`#lift-options`),l=c.querySelector(`#lift-note`),u=c.querySelector(`#ride-lift`),d=c.querySelector(`#still-lift`),f=document.querySelector(`#scene`),p=``,m=document.querySelector(`#lift`),h=m.querySelector(`span`),g=matchMedia(`(prefers-reduced-motion: reduce)`),_=e.fog,v=_.density,y,b=`plaza`,x,S=0,C=0,w=0,T=0,E={x:0,z:0},D=()=>b===`ascent`||b===`descent`;function O(){c.close()}function ee(){O(),b=`plaza`,y&&y.hide(),p&&=(f.setAttribute(`aria-label`,p),document.title=`Seattle Center · Seattle 2099`,``),_.density=v,o(-100),x&&x.far!==650&&(x.near=.04,x.far=650,x.updateProjectionMatrix()),document.body.classList.remove(`sky-trip`,`on-deck`),m.hidden=!0,m.dataset.stage=b}function k(e,t=!1){x&&(i(),document.body.classList.remove(`sky-trip`),e?(b=`deck`,document.title=`Space Needle · Seattle 2099`,f.setAttribute(`aria-label`,`Space Needle observation deck. Walk around the ring, turn on Landmarks or return to the lift on the southeast side.`),x.position.set(nt.x,lt+1.62,nt.z),t||x.rotation.set(-.18,R-Math.PI/2,0,`YXZ`),document.body.classList.add(`on-deck`)):(ee(),x.position.set(E.x,1.62,E.z),x.rotation.set(.06,mt-Math.PI/2,0,`YXZ`)),a())}function A(){try{return y??=Ui(e,n,r,a)}catch{l.textContent=`Lift unavailable. Try again or stay here.`}}function te(e){if(!x||!c.open||document.hidden)return;let t=A();if(!t)return;let n=b===`plaza`;if(n&&(t.prepare(),p=f.getAttribute(`aria-label`)??`Seattle Center plaza`,E={x:x.position.x,z:x.position.z},T=0),O(),i(),!e||g.matches){k(n);return}b=n?`ascent`:`descent`,S=n?0:Ki;let r=ht(S);C=r.yaw,w=r.pitch,f.setAttribute(`aria-label`,n?`Riding to the Space Needle observation deck. Look around or skip the ride.`:`Riding to the plaza. Look around or skip the ride.`),x.rotation.set(w,C,0,`YXZ`),document.body.classList.add(`sky-trip`),document.body.classList.remove(`on-deck`),a()}function j(){if(!(m.hidden||document.hidden||document.body.classList.contains(`clean`)||document.querySelector(`dialog[open]`))){if(D())return k(b===`ascent`);i(),c.querySelector(`h2`).textContent=b===`deck`?`Seattle Center plaza`:`Observation deck`,l.textContent=b===`deck`?`Ground level · Seattle Center`:`520 ft above Seattle Center`,u.hidden=g.matches,c.showModal(),y||requestAnimationFrame(()=>requestAnimationFrame(M))}}function M(){!x||y||r.aborted||!c.open||document.hidden||b!==`plaza`||A()?.warm(s,x)}for(let e of[m,u,d])e.addEventListener(`touchend`,e=>{e.cancelable&&e.preventDefault()},{passive:!1,signal:r});Ie(m,j,r),Ie(u,()=>te(!0),r),Ie(d,()=>te(!1),r),c.addEventListener(`cancel`,O,{signal:r}),c.addEventListener(`submit`,O,{signal:r}),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.metaKey||e.ctrlKey||document.querySelector(`dialog[open]`)||(e.code===`KeyE`&&j(),e.code===`Escape`&&D()&&k(b===`ascent`))},{signal:r}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&O()},{signal:r}),g.addEventListener(`change`,()=>{u.hidden=g.matches,g.matches&&D()&&k(b===`ascent`),a()},{signal:r}),r.addEventListener(`abort`,()=>{x&&ee()},{once:!0});function N(e,t){if(x=e,D()&&g.matches&&k(b===`ascent`),D()){let n=b===`ascent`;if(S+=n?t:-t,n&&S>=Ki||!n&&S<=0)k(n,!0);else{let t=ht(S);e.position.set(t.x,t.y+1.62,t.z),e.rotation.y+=t.yaw-C,e.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,e.rotation.x+t.pitch-w)),w=t.pitch,C=t.yaw}}let n=b!==`plaza`;if(n?b===`deck`&&(e.position.y=lt+1.62):e.position.y=1.62,n&&e.far!==2600&&(e.near=.2,e.far=2600,e.updateProjectionMatrix()),e.updateMatrixWorld(),n&&y){let n=e.position.y-1.62;_.density=v-(v-82e-5)*Math.min(1,(n-7)/80),g.matches||(T+=t),o(n),y.update(b===`deck`?Ki:S,g.matches?20:T,g.matches,b===`descent`)}let r=D()||(n?pt(e.position,e.rotation.y):ct(e.position,e.rotation.y)),i=D()?`Skip ride`:n?`Lift to plaza`:`Call the lift`;return h.textContent!==i&&(h.textContent=i),m.hidden===r&&(m.hidden=!r),m.dataset.stage!==b&&(m.dataset.stage=b),{high:n,riding:D(),show:r,stage:b}}return{update:N,reset:ee,get high(){return b!==`plaza`},get riding(){return D()},constrain(e,n,r){b===`plaza`?t(e,n,r):b===`deck`&&rt(e,n,r,y?.guests)},reflect(e,t,n){b!==`plaza`&&y?.reflect(e,t,n)}}}var Ki,qi=e((()=>{Re(),ot(),s(),Wi(),Ki=20.18}));e((()=>{}));var Ji,Yi=e((()=>{Ji=`uniform sampler2D mirror,grain;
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
 float fleck=noise(p*6.7);
 float wetness=noise(p*1.35)+.32*(fleck-.5);
 float tower=length(p);
 float basin=length(p-vec2(48.,-30.));
 // The pavilion canopy and north arcade keep the granite out of direct rain.
 float arcade=step(-27.,p.x)*step(p.x,39.)*step(p.y,-58.);
 float exposed=smoothstep(20.,21.2,tower)*(1.-arcade);
 vec2 tile=vec2(p.x+p.y,p.x-p.y)*.577;
 vec2 seam=abs(fract(tile+.5)-.5);
 float stone=noise(floor(tile)+.5);
 float joint=min(seam.x,seam.y)+.004*(grit-.5);
 float bevel=(1.-smoothstep(.008,.023,joint))*(1.-smoothstep(.005,.031,fwidth(joint)));
 float film=.19+.81*smoothstep(.28,.69,wetness+.16*(.5-stone)+.08*bevel)*(.54+.46*exposed);
 vec3 base=mix(vec3(.031,.057,.08),vec3(.128,.147,.147),stone);
 base+=vec3(.072,.081,.09)*bevel*(.48+grit);
 base*=1.-.73*line(joint,.008);
 float radial=min(abs(tower-25.),abs(basin-13.5));
 float way=abs(p.y+p.x/3.);
 float path=1.-smoothstep(30.,40.,tower);
 float guide=line(way-2.4,.048)*step(0.,p.x)*(1.-path);
 base+=vec3(.59,.27,.085)*(guide+line(radial,.108)+line(radial-.28,.038));
 base+=vec3(.18,.37,.45)*line(radial-.48,.032);
 vec2 band=p*3.1;
 float seed=noise(floor(band)+.5);
 float age=fract(seconds*1.52+seed*79.);
 vec2 impact=fract(band)-.32-.36*fract(seed*vec2(61.,23.));
 float ring=line(length(impact)-age*.31,.023)*(1.-age)*exposed*film;
 ring*=step(.41,seed)*(1.-smoothstep(5.,15.,d));
 vec2 slope=vec2(noise(p*vec2(47.,96.)),noise(p*vec2(102.,38.)))-.5;
 slope+=.28*(noise(p*7.8)-.5);
 vec2 uv=clip.xy/clip.w*vec2(.5,-.5)+.5;
 vec2 scatter=(slope*(1.26-.99*film)+1.85*impact*ring)*vec2(.026,.065);
 vec3 sky=texture2D(mirror,uv+scatter).rgb;
 sky+=texture2D(mirror,uv-scatter*.44).rgb;
 float shine=1.-clamp((cameraPosition.y-point.y)/d,.0,1.);
 sky*=1.-smoothstep(3.,9.,cameraPosition.y);
 vec3 color=base*(.6+.51*grit)*(1.-film*.58);
 color+=sky*(.09+.38*film)*(.16+.84*shine)*(.73+.55*grit);
 color+=vec3(.07,.15,.24)*ring;
 color+=vec3(.038,.28,.32)*exp(-.46*abs(basin-10.4))*(.23+grit);
 color+=vec3(.62,.203,.041)*exp(-.61*abs(tower-22.))*(.18+.69*grit+.44*film);
 color+=vec3(.86,.32,.071)*guide*step(.67,fract(p.x*.5));
 gl_FragColor=vec4(mix(color,vec3(.014,.076,.111),smoothstep(54.,149.,d)),1.);
 #include <colorspace_fragment>
}
`}));async function Xi(e,t,n,o,s){let c=new C;c.fog=new l(865864,.0034);let u=new f(0xa1ddff,1.46);u.position.set(-5,9,-5),c.add(u,new S(0x9dd8ff,9794419,1.75));let d=new v(0);we(c,d);let p=await Be(c,n,d);n.throwIfAborted(),Ke(c),Et(c);let m=Ht(c),h=99,g=()=>((h=Math.imul(h,1664525)+0x3c6ef35f)>>>0)/4294967296;Qe(c,d,g,!0);let _=Sn(c,d,g),y=Tn(),b=i(),x=gt(c,e,n,Ji),w=matchMedia(`(prefers-reduced-motion: reduce)`),T=!0,E=-1;function D(){T=!0,t()}let O,ee=0;function A(){O!==void 0&&(window.clearTimeout(O),O=void 0,b.advance(Math.min(b.untilCue,(performance.now()-ee)/1e3),!0))}function te(){if(O!==void 0||!b.playing||document.hidden||n.aborted)return;let e=b.untilCue;ee=performance.now(),O=window.setTimeout(()=>{O=void 0,b.advance(e,!0),D()},e*1e3)}n.addEventListener(`abort`,A,{once:!0}),document.addEventListener(`visibilitychange`,A,{signal:n}),w.addEventListener(`change`,()=>{A(),D()},{signal:n}),r(c,`center`);let j=Gi(c,e,n,o,D,p,s),M=document.querySelector(`#aurora`),N=M.querySelector(`span`),ne=document.querySelector(`h1`),re=document.querySelector(`.place p`),ie=new k;function ae(){if(M.hidden||document.body.classList.contains(`clean`))return;let e=b.playing;A(),e?b.stop():b.start(),D()}Ie(M,ae,n),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||(e.code===`KeyE`&&ae(),e.code===`Escape`&&b.playing&&(A(),b.stop(),D()))},{signal:n});function oe(){A(),b.reset(),y.reset(),T=!0,M.hidden=!0,j.reset()}function se(e,t){let n=j.update(e,t),{x:r,z:i}=e.position,o=w.matches,{time:s,show:c}=b.advance(o?0:t,o);o&&te(),d.value=s,_(e),m(s,c,o),o&&E!==c&&(T=!0),E=c,y.update(e,c,n.stage);let l=Math.hypot(r-a.x,i-a.z);ie.set(a.x,2,a.z).project(e);let u=!n.high&&!n.show&&l<21&&Math.abs(ie.x)<1&&Math.abs(ie.y)<1&&Math.abs(ie.z)<1;M.hidden=!u,document.body.classList.toggle(`counter`,u||n.show&&!n.riding);let f=b.playing?`Stop the fountain`:`Play the fountain`;N.textContent!==f&&(N.textContent=f);let p=c<0?`idle`:[`cyan`,`violet`,`gold`,`afterglow`][Math.floor(c/4)];M.dataset.cue!==p&&(M.dataset.cue=p);let h=n.high?`Space Needle`:`Seattle Center`;ne.textContent!==h&&(ne.textContent=h);let g=n.riding?(n.stage===`ascent`?`ASCENDING`:`DESCENDING`)+`   /   `+Math.round((e.position.y-1.62)/.3048)+` FT`:n.high?`520 FT   /   OBSERVATION DECK`:`00:18   /   `+(r>70?`MONORAIL`:l<23?`AURORA FOUNTAIN`:Math.hypot(r,i)<34?`SPACE NEEDLE`:`CENTER GROUNDS`);return re.textContent!==g&&(re.textContent=g),n.riding||!o}return{scene:c,constrain:j.constrain,get high(){return j.high},get inLift(){return j.riding},update:se,sound:y,reset:oe,reflect(e,t,n){j.high?j.reflect(e,t,n||T):x(e,t,d.value,n||T),T=!1}}}e((()=>{o(),Ft(),P(),Yt(),Ve(),Ze(),Cn(),We(),En(),Fe(),_t(),Re(),qi(),s(),Yi()}))();export{Xi as center};