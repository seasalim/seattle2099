import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$ as t,A as n,At as r,Bt as i,D as a,E as o,F as s,Ft as c,I as l,L as u,N as d,Ot as f,P as p,Pt as m,Ut as h,V as g,Vt as _,Wt as v,_ as y,b,bt as x,f as S,h as C,j as w,k as ee,kt as te,l as T,mt as E,nt as D,p as ne,r as O,rt as re,s as ie,tt as ae,u as oe,v as se,vt as ce,x as le,zt as ue}from"./three-pk1V99Yq.js";import{A as de,I as fe,L as k,M as pe,O as me,P as A,R as he,j as ge,k as _e,n as ve,t as ye}from"./shoppers-DX-GoAi1.js";import{a as be,i as xe,o as Se,r as Ce}from"./index-Drtss_Y4.js";import{i as we,n as Te,r as Ee,t as De}from"./spire-DgMLidl1.js";import{a as Oe,i as ke,n as Ae,o as je,s as Me,t as Ne}from"./transit-audio-kBczeGsT.js";import{n as Pe,t as Fe}from"./air-traffic-DqlWFIQg.js";import{t as Ie}from"./journey-DdXS2Xzp.js";import{n as Le,t as Re}from"./paving-nb9cl8_9.js";function ze(e,t,n){let a=[],s=[],c=[],l=341;function u(){return((l=Math.imul(l,1664525)+0x3c6ef35f)>>>0)/4294967296}let d=e=>new v(e,5.87+1.02*Math.sin(e*.24),-67+1.86*Math.sin(e*.16)),f=[0xff7233,0xff9d27,0xff4521,0xffb33a,0xea240f,0xffdb44],p=Array.from({length:29},(e,t)=>d(-22+2*t));t.shape(new i(new S(p),56,.23,8,!1),N,0,0,0),t.box(M,6,11.69,-67,64,.119,.125);for(let e=0;e<134;e++){let r=-22+56*e/134,i=d(r),o=e*2.39996,l=(1.34+u()*2.23)*(.89+.17*Math.sin(r*.37)),p=(u()>.54?1:-1)*(2.6+u()*2.9),m=(u()-.5)*5.3,h=.12+u()*.17,g=new C(f[e%f.length]),_=[];for(let e=0;e<=14;e++){let t=e/14,n=o+p*t*t*.51,r=l*Math.sin(t*1.95),a=m*t+1.67*Math.sin(t*p);_.push(i.clone().add(new v(a,r*Math.sin(n),r*Math.cos(n)*1.13)))}let y=new v,b=new v(0,0,1),x=new v,S=new v;for(let e=0;e<=14;e++){let t=e/14;y.subVectors(_[Math.min(14,e+1)],_[Math.max(0,e-1)]).normalize(),x.crossVectors(y,b).normalize(),b.crossVectors(x,y);let n=h*(1-t*.996)**.71*(1+.51*Math.sin(t*8)),r=a.length/3;for(let i=0;i<6;i++){let o=i*Math.PI*2/6;if(S.copy(_[e]).addScaledVector(b,n*Math.sin(o)).addScaledVector(x,n*Math.cos(o)),a.push(S.x,S.y,S.z),c.push(g.r,g.g*(.58+t),g.b),!e)continue;let l=r+i,u=r+(i+1)%6;s.push(l-6,l,u-6,u-6,l,u)}}e%9==0&&(t.tube(M,i.x,(11.6+i.y)/2,i.z,.024,11.6-i.y),t.box(M,i.x,11.65,(i.z-67)*.5,.069,.08,Math.abs(i.z+67)+.09),n.add(i.x,i.y,i.z,F,3.5))}let m=new T;m.setAttribute(`position`,new o(a,3)),m.setAttribute(`color`,new o(c,3)),m.setIndex(s),m.computeVertexNormals();let h=new r({vertexColors:!0,vertexShader:`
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
      }`}),g=new D(m,h);g.name=`Solar braid`,e.add(g)}function Be(e){let t=document.createElement(`canvas`);t.width=1024,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#112335`,n.fillRect(0,0,1024,128),n.strokeStyle=`#b47641`,n.lineWidth=4,n.strokeRect(7,7,1010,114),n.font=`bold 68px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.shadowBlur=19,n.shadowColor=`#ff5a12`,n.fillStyle=`#ffe3a8`,n.fillText(`G L A S S H O U S E`,512,65,801);for(let e of[58,966])n.beginPath(),n.ellipse(e,64,13,27,.46,0,2*Math.PI),n.strokeStyle=`#fff3bc`,n.stroke();let r=new oe(t);r.colorSpace=f,r.anisotropy=4;let i=new re({map:r});for(let t of[!1,!0]){let n=new D(new ce(12,1.5),i);t?(n.rotation.y=Math.PI/2,n.position.set(39.32,3.41,-68)):n.position.set(6,4.15,-57.52),e.add(n)}}function Ve(e){let t=[],n=[];function i(e,r,i,a){let o=t.length/3;t.push(L,e,r,R,e,r,R,i,a,L,i,a),n.push(o,o+1,o+2,o,o+2,o+3)}i(.42,I,8,I);for(let e of[R,L]){let r=t.length/3;t.push(e,0,We,e,0,I,e,8,I,e,8,We),n.push(r,r+1,r+2,r,r+2,r+3);for(let r=0;r<6;r++){let i=t.length/3;t.push(e,8,-68,e,j(r),I-3*r,e,j(r+1),I-3*(r+1)),n.push(i,i+1,i+2)}}for(let e=0;e<6;e++)i(j(e),I-3*e,j(e+1),I-3*(e+1));let a=new T;a.setAttribute(`position`,new o(t,3)),a.setIndex(n),a.computeVertexNormals();let s=new r({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{rain:{value:xe()}},vertexShader:`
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
     }`}),c=new D(a,s);c.name=`Winter garden glazing`,e.add(c)}function j(e){return 8+5*Math.sin(Math.PI*e/6)}function He(e){let t=new A,n=new A,r=new k,i=t.box.bind(t),a=n.box.bind(n),o=new g([new h(.103,0),new h(.26,.12),new h(.29,.31),new h(.116,.43),new h(.062,.83),new h(.19,1)],14);i(Ue,6,4,We,z,8,.32);for(let e of[-12,24])i(M,e,.31,I,30,.62,.28),i(N,e,.65,I,30,.06,.32),a(F,e,.48,-58.83,30,.04,.044);i(M,6,8,I,z,.65,.37),a(P,6,7.83,-58.81,z,.052,.037);for(let e of[L,R]){i(M,e,.31,-68,.31,.62,18),i(M,e,8,-68,.31,.61,18);for(let t=1;t<6;t++){let n=j(t);i(M,e,n/2,I-3*t,.15,n,.14)}for(let t of[2.4,5.4])i(M,e,t,-68,.12,.094,18)}for(let e=0;e<=6;e++){let t=I-3*e;i(M,6,j(e),t,z,.17,.2),e%2==1&&a(P,6,j(e)-.12,t,z,.061,.052)}for(let e=0;e<=22;e++){let t=L+3*e;if(i(M,t,4,I,.147,8,.23),i(M,t,4,-76.79,.25,8,.29),e%2==0)i(N,t,4,-58.865,.088,7.7,.061),a(P,t,2.86,-58.807,.061,1.23,.051),r.add(t,2.87,-58.758,F,1.6);else if(e!==11){let s=t+1.5;i(Ue,s,.47,-60,.83,.94,.83),i(N,s,.94,-60,.89,.06,.89),a(P,s,.983,-60,.84,.04,.84),n.shape(o,e%3?0xff7a3e:0xffc346,s,1,-60,1,.77+e%3*.18,1),r.add(s,1.35,-59.93,F,.94)}for(let e=0;e<6;e++){let n=j(e),r=j(e+1),a=I-3*e-1.5;i(M,t,(n+r)*.5,a,.154,.31,Math.hypot(r-n,3)+.055,0,Math.atan2(r-n,3))}e%3==0&&(i(M,t,7.94,-68,.12,.24,18),i(M,t,11.68,-68,.18,.15,9),a(F,t,3.8,-76.58,.22,7.6,.09))}for(let e of[2.4,5.4])i(M,6,e,I,z,.104,.14);i(Ue,6,4.15,-57.71,12.41,1.68,.32),i(N,6,4.31,-58.43,12.29,.12,1.17),i(M,39.136,3.41,-68,.28,1.69,12.36),a(P,6,3.33,-57.71,12.31,.046,.34);for(let e of[-1,1]){let t=6+e*6;i(M,t,1.68,-57.78,.18,3.36,.25),a(F,t,1.58,-57.64,.064,2.82,.058);let n=6+e*1.49;i(M,n,.136,-58.88,2.95,.27,.14),i(N,n,2.44,-58.87,2.95,.12,.14),i(M,n,1.25,-58.88,.064,2.3,.14);for(let e of[-.074,.074])i(N,n+e,1.19,-58.761,.04,.76,.051);a(P,n,2.49,-58.797,2.95,.022,.041)}ze(e,t,r),Ve(e),Be(e),t.mesh(e).name=`Glasshouse frame`,n.mesh(e,!0).name=`Winter garden lights`,r.attach(e)}var M,Ue,N,P,F,I,We,L,R,z,Ge=e((()=>{O(),he(),Ce(),fe(),M=2440267,Ue=924712,N=9720873,P=0xffdfa1,F=0xff7735,I=-59,We=-77,L=-27,R=39,z=66}));function Ke(e,t,n){t=Math.min(V.north,Math.max(V.south,t)),n=Math.min(V.east,Math.max(V.west,n));for(let e of Ye){let r=t-e.x,i=n-e.z,a=r*r+i*i;if(a>=e.r*e.r)continue;if(!a)return;let o=e.r/Math.sqrt(a);t=e.x+r*o,n=e.z+i*o}e.x=t,e.z=n}function qe(){let e=0,t=-1;return{start(){t<0&&(t=0)},stop(){t=-1},reset(){e=0,t=-1},advance(n,r){return r||(e+=n),t>=0&&(t=t+n>=16?-1:t+n),{time:e,show:r&&t>=0?4*Math.floor(t/4):t}},get untilCue(){return 4-t%4},get playing(){return t>=0}}}var B,Je,V,H,Ye,U=e((()=>{B={x:48,z:-30,r:11},Je={x:0,z:0,r:22.5},V={south:-32,north:85,west:-55,east:40},H=[];for(let e of[-51,31])for(let t=-24;t<80;t+=16)H.push({x:t,z:e,r:1.3});for(let e of[28,44,60,76])H.push({x:e,z:2,r:1.3});Ye=[Je,B,...H]})),Xe,Ze=e((()=>{Xe=`uniform float seconds;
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
`}));function Qe(e){let t=new A,n=new A,r=new k,a=new se(.112,.154,.165,10),o=new se(.084,.084,.061,10),s=[];for(let[e,i]of q.entries()){let{count:c,radius:l,height:u,start:d,lamp:f}=i;for(let i=0;i<c;i++){let p=d+i*W/c,m=l*Math.cos(p),h=l*Math.sin(p);s.push(p,e,l,u),e===0&&(t.dot(G,m*.962,u-.163,h*.962,.212,.162,.212),n.shape(o,0xc4ffff,m,u-.121,h,1.79,.43,1.79)),t.shape(a,G,m,u-.087,h),n.shape(o,f,m,u-.016,h),r.add(m,u+.044,h,f,e===1?.48:.78)}}for(let e=0;e<12;e++){let r=[];for(let t=0;t<=12;t++){let n=t/12*1.309,i=e*W/12+.47*Math.sin(n-.43),a=2.774*Math.cos(n);r.push(new v(a*Math.cos(i),.72+2.77*Math.sin(n),a*Math.sin(i)))}let a=new S(r);t.shape(new i(a,20,.078,6),G,0,0,0),n.shape(new i(a,20,.019,4),K,0,0,0,1.024,1.023,1.024)}function c(e,r,i,a,o=!1){let s=new ue(e,i,6,96).rotateX(Math.PI/2);(o?n:t).shape(s,a,0,r,0)}return t.shape(new se(2.8,3.19,.486,72),it,0,.54,0),c(3.052,.513,.047,4715775,!0),c(2.815,.735,.076,G),c(.618,3.431,.068,G),c(.55,3.462,.035,K,!0),t.mesh(e).name=`Aurora · bronze ribs and nozzles`,n.mesh(e,!0).name=`Aurora · running lights`,r.attach(e),s}function $e(){let e=new g([[10.23,0],[10.27,.094],[10.48,.146],[10.48,.356],[10.41,.443],[10.36,.45],[9.834,.45],[9.801,.389],[9.801,.31]].map(([e,t])=>new h(e,t)),160),t=new ne(9.82,160).rotateX(-Math.PI/2).translate(0,.36,0),n=new c(2.75,72,24,0,W,0,Math.PI/2).translate(0,.72,0);return pe([t,e,n])}function et(e){let t=[];for(let n=0;n<e.length;n+=4)for(let r=0;r<rt;r++)t.push(e[n],e[n+1],e[n+2],e[n+3],r);let n=new T,r=new l(new Float32Array(t),5);return n.setAttribute(`position`,new u(r,3,0)),n.setAttribute(`lip`,new u(r,1,3)),n.setAttribute(`seed`,new u(r,1,4)),n}function tt(e){let t=new ce(1,1,1,100),n=new p;return n.setIndex(t.index),n.setAttribute(`position`,t.attributes.position),n.setAttribute(`port`,new d(new Float32Array(e),4)),n.instanceCount=e.length/4,n}function nt(e){let n=new ee;n.name=`Aurora`,n.position.set(B.x,0,B.z),e.add(n);let i=Qe(n),a=new _(0),o=new _(-1),s=new _(new v),c=new r({uniforms:{grain:{value:xe()},seconds:a,score:s},vertexShader:`
      varying vec3 point, up, sight;
      void main(){
        point=position;
        up=normal;
        sight=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Xe}),l=new D($e(),c);l.name=`Aurora · water, dome and coping`,n.add(l);function u(e){return new r({uniforms:{seconds:a,elapsed:o},defines:e?{FLOW:1,DROPS:1}:{FLOW:1},vertexShader:Xe,fragmentShader:`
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
        }`,side:2,forceSinglePass:!0,blending:2,depthWrite:!1,transparent:!0})}let d=new D(tt(i),u(!1)),f=new x(et(i),u(!0));d.name=`Aurora · water arcs`,f.name=`Aurora · spray`;for(let e of[d,f])e.geometry.boundingSphere=new m(new v(0,6,0),12),n.add(e);return(e,n,r)=>{d.visible=f.visible=!r,a.value=r?0:e,o.value=n;let c=t.smoothstep;if(r){let e=n<0||n>=16?-1:Math.floor(n/4);e===3?s.value.set(.46,.18,0):s.value.set(+(e>=0),+(e>=1),+(e===2))}else{let e=n<4?q[0].count:n<8?q[0].count+q[1].count:i.length/4;d.geometry.instanceCount=e,f.geometry.setDrawRange(0,e*rt),s.value.set(c(n,0,1)*(1-c(n,13,16)),c(n,4,5)*(1-c(n,12,15)),c(n,8,9.5)*(1-c(n,11.5,14)))}}}var W,rt,G,it,K,q,at=e((()=>{O(),ge(),U(),he(),Ce(),fe(),Ze(),W=2*Math.PI,rt=486,G=9855040,it=1190717,K=0xffd289,q=[{count:12,radius:2.662,height:1.85,start:W/24,lamp:4584703},{count:16,radius:9.09,height:.56,start:W/32,lamp:0xb693ff},{count:8,radius:.78,height:3.48,start:W/16,lamp:K}]}));function ot(e){e.dot(Y,0,0,0,3.72,3.72,2.31);for(let t=-3;t<=3;t++){let n=t*.92;e.loop(t%2?J:$,0,n,0,Math.sqrt(14-n*n),.14,0,Math.PI/2)}e.loop(Q,0,0,0,5.71,.37,.42,1.23),e.loop(X,0,0,0,6.4,.09,.42,1.23),e.dot(Z,4.32,4.34,1,.87,.87,.87)}function st(e){for(let t=0;t<=34;t++){let n=t/34*Math.PI*1.38,r=.04+1.21*Math.sin(t/34*Math.PI);e.dot(t<16?X:Q,4.35*Math.cos(n+1.65),4.35*Math.sin(n+1.65),0,r,r,.57*r)}e.flare(J,.2,1,0,2.47),e.flare(X,3.22,3.94,0,1.43),e.flare(Z,4.8,.27,0,.72)}function ct(e){for(let t=-5;t<=5;t++){let n=1+8*Math.sin(.8*t+1)**2;e.box([J,Y,$,Z,Q][Math.floor((t+5)*.45)],t,0,0,.64,n,.85),e.box(X,t,n*.5+.51,0,.64,.29,.85)}}function lt(e){for(let t of[-1,1]){let n=[];for(let r=-16;r<=16;r++){let i=t*3.22*Math.sin(r*.27),a=t*3.22*Math.cos(r*.27);n.push([i,r*.55,a]),t===1&&r%2==0&&e.beam(X,.109,[i,r*.55,a],[-i,r*.55,-a])}e.beam(t===1?J:Z,.48,...n)}}function ut(e){e.dot(0xff5934,0,0,0,3.2,3.2,2),e.loop(X,0,0,.1,3.7,.25);for(let t=0;t<16;t++){let n=Math.PI*t/8;e.shape(new E,t%2?Z:Q,-4.96*Math.sin(n),4.96*Math.cos(n),0,.36,t%2?.7:1.28,.26,n)}}function dt(e){e.shape(new E,J,0,2.51,0,3.8,4.52,1.5,-.32),e.beam(Z,.28,[-1.32,-1.66,0],[-.13,-3.48,0],[-2.25,-6.32,0],[.42,-8.42,0]);for(let t=0;t<3;t++)e.flare(X,2.5+t,-2*t,0,.62)}function ft(e){let t=new c(1,10,8);for(let n=0;n<8;n++){let r=Math.PI*n/4;e.shape(t,n%2?Z:$,-3.2*Math.sin(r),3.2*Math.cos(r),0,1.26,2.75,.85,r)}e.dot(X,0,0,1.1,1.93,1.93,1.35)}function pt(e){for(let t=-2;t<=2;t++)e.box(X,t,1,0,.21,8.2,.21);e.beam(J,.55,[-4.7,6,0],[-3.42,4,0],[-4,-1,0],[0,-3,0],[4,-1,0],[3.42,4,0],[4.7,6,0]),e.box(Q,0,4.59,0,8,.42,.62),e.box(J,0,-4,0,1.32,2.1,1),e.box(Y,0,-5,0,6,.76,1)}function mt(e){for(let t=0;t<4;t++){let n=[];for(let e=0;e<=18;e++){let r=Math.PI*e/18,i=5.9-t*1.38;n.push([Math.cos(r)*i,Math.sin(r)*i-2.8,t*.42])}e.beam([Z,Q,J,Y][t],.52,...n)}e.flare(X,0,-4.68,1,1.67)}function ht(e){for(let t=0;t<3;t++)e.beam([Z,Q,X][t],.32,[-2,-3,0],[t+.5,-1,0],[t+2,2,0],[t+3,t+4,0]);e.flare(X,-2,-3,.5,3.74),e.flare(J,-3,3,0,1.31)}function gt(e){for(let t=0;t<3;t++)e.loop([Y,J,Z][t],0,0,0,5.73,.27,t*Math.PI/3,1.19);e.dot(X,0,0,0,1.33,1.33,1.33)}function _t(e){for(let t=-5;t<=5;t++)e.box(t<0?Z:Q,0,t,0,Math.sqrt(31-t*t)*2,.79,.52);e.beam(J,.39,[-6,-4,1],[-3,-2,1],[-1,-3,1],[2,1,1],[6,-4,1])}function vt(e){let t=[[-4,8,0],[-2,5,0],[-2,2,1],[0,-1,1],[4,-2,0],[3,-7,-1],[-1,-6,0],[0,-1,1]];for(let n=1;n<t.length;n++)e.beam(Y,.14,t[n-1],t[n]);for(let n of t.slice(0,-1))e.flare(X,...n,1.48)}function yt(e){for(let t=-1;t<=1;t++){let n=t===0?2.48:-1.74,r=t*6.6;e.dot(t===0?Z:0xff5936,n,r,0,2.84,3.14,2.84);for(let t of[-1,1])e.box(X,n,r+t*2.7,0,3.45,.62,2);e.box(Q,n,r-3.59,0,.49,1.5,.64)}}function bt(e){for(let t=-1;t<=1;t++){let n=new E(1);e.shape(n,[Z,J,$][t+1],t*3.4,t?0:2,0,1.95,t?5:8,1.61,-.16*t)}}function xt(e){e.beam(Q,.83,[3,8,0],[-3,0,0],[3,0,0],[-3,-8,0]);for(let t=-1;t<=1;t++)e.flare(J,t*3.34,-10,0,.89)}function St(e,t,n,r,i,a,o,s,c){let l=Ct[r];if(!l)return;let u=new ke;l(u);let d=u.project(e,t,`Science and arts · `+l.name),f=Math.abs(i-26)>Math.abs(a),p=f?Math.sign(26-i)*Math.PI/2:a>0?Math.PI:0;d.geometry.computeBoundingBox();let m=(f?s:c)/2,h=d.geometry.boundingBox,g=o*(r>=100?.75:.58),_=Math.min((f?c:s)/13,(o-g-.9)/h.max.y,(g-.9)/-h.min.y),v=m+.35+_*(.95-h.min.z);return n.add(i+Math.sin(p)*(m+.36),g,a+Math.cos(p)*(m+.36),[5147563,0x9d5161,6573466][r%3],_*11),d.rotation.y=p,d.scale.setScalar(_),d.position.set(i+Math.sin(p)*v,g,a+Math.cos(p)*v),e=>{d.rotation.y=p+.126*Math.sin(r+e*.57),d.position.y=g+.51*Math.sin(e*.85+r),(l===gt||l===ut||l===ft)&&(d.rotation.z=e*.18)}}var J,Y,X,Z,Q,$,Ct,wt=e((()=>{O(),Oe(),J=5439474,Y=3508991,X=0xffefac,Z=0xff438b,Q=0xff9933,$=0xb765ff,Ct={2:mt,5:dt,7:ct,9:st,12:_t,14:pt,16:ut,18:ft,21:ht,111:yt,113:ot,119:gt,217:vt,222:lt,224:bt,227:xt}}));function Tt(e){let t=new A,n=new w(1),i=19,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296;function o(e,r,i,o){for(let s=0;s<11;s++){let c=2.4*s,l=s===0?0:1.38*a()**.4,u=s===0?1.34:.57+a()*.66,d=o?[0xaa3628,0xe66627,9713468,7815224]:[1399371,1993061,1128512,2585450];t.shape(n,d[s%4],e+l*Math.sin(c),r+.79-l+a(),i+l*Math.cos(c),u,u*.81,u,c,2*c)}}function s(){let n=t.mesh(e);n.name=`Copper maples and evergreen canopy`,Array.isArray(n.material)||n.material.dispose(),n.material=new r({uniforms:{leaves:{value:xe()}},vertexColors:!0,vertexShader:`varying vec3 world,ink,surface;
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
 }`})}return{cluster:o,finish:s}}var Et=e((()=>{O(),Ce(),fe()}));function Dt(e,t,n){let r=new s(new ie,de(e,t),1e3),i=new ae,a=new C,o=new k,c=[],l=0;for(let s=0;s<3;s++){let u=23+s*11;for(let d=0;d<u;d++){let f=(d+n()*.36)*Math.PI*2/u,p=156+s*66+n()*15,m=26+p*Math.cos(f),h=p*Math.sin(f),g=19+(.24+.76*Math.max(0,Math.cos(f-2.59)))*(56+s*79)*n(),_=16+n()*14,v=15+n()*13,y=n(),b=n();function x(e,t,n,o,s,c=0,u=0){r.setMatrixAt(l,i.makeScale(t,n,o).setPosition(m+c,e,h+u)),r.setColorAt(l++,a.setRGB(s,y,b))}x(g/2,_,g,v,0);let S=St(e,t,o,s*100+d,m,h,g,_,v);if(S&&c.push(S),x(g+.44,_+.32,.88,v+.32,.5),x(g+.94,_+.36,.16,v+.36,1),x(g+3,_*.6,4.5,v*.7,0),g>65){x(g+8,.33,11,.33,1);for(let e of[-1,1])x(g*.58,.21,g*.7,.26,1,e*_/2,-Math.sign(h)*v/2)}}}return r.count=l,e.add(r),o.attach(e),()=>{for(let e of c)e(t.value)}}function Ot(){let e=[],t=[9778499,0xeb9441,1402221,8147577,1589625,3297614],n=[0xff9054,0xefa564,9240558,0xfc85ee,6215423];function r(r,i,a,o,s){let c=e.length;e.push({x:r,z:i,yaw:a,gear:o,height:.94+c*17%13*.01,coat:t[c%6],accent:n[c%5],walk:s})}for(let[e,t]of[.46,.61,1.74,2.28,2.98,3.21,4.56,4.77,5.4].entries()){let n=11.72+e%2*.4;r(48+n*Math.cos(t),-30+n*Math.sin(t),-Math.PI/2-t,e%2?`umbrella`:`phone`)}for(let e=0;e<15;e++){let t=e*2.4,n=23.86+e%3*.75;r(n*Math.cos(t),n*Math.sin(t),-Math.PI/2-t,e%3==0?`phone`:e%3==1?`pack`:`umbrella`)}return r(33,-14,-1,`umbrella`,[38,-9,9]),r(31,-6,1,`pack`,[47,-13,19]),r(35,-10,2.7,`cap`,[19,-6,2]),r(45,-46,-1.3,`umbrella`,[35,2,11]),r(46,-44,-1.4,`cap`,[30,1.5,15]),r(33,17,1.4,`umbrella`,[43,9,23]),r(-25,-38,1.5,`phone`,[34,-4,17]),r(78,-34,.2,`phone`),r(79,-33,-2.4,`umbrella`),r(76,-29,-1.7,`pack`,[5,18,14]),r(70,-32,-1.2,`umbrella`,[12,-1,6]),e}function kt(e,t,n){let r=Dt(e,t,n),i=new ee;i.position.set(46,35,4),e.add(i);let a=Fe(i),o=ye(e,new v,Ot()),s=new A,c=new A,l=new k,u=new y(1,1,8),d=new le(1),f=1849667,p=0xb27543,m=0xffb658,h=6879487,g=new se(.83,1,.36,20);function _(e,t,r){let i=r%2?m:h;s.shape(g,f,e,.21,t),s.tube(p,e,.405,t,.91,.064),s.tube(f,e,2.58,t,.095,4.68);for(let n of[1,3.73,4.94])s.tube(p,e,n,t,.16,.16);c.tube(i,e,4.36,t,.128,1.02),l.add(e,4.37,t,i,1.18);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=.25+n()*.4;s.shape(u,r%2?2714454:4489318,e+.58*Math.cos(i),.43+a/2,t+.58*Math.sin(i),.17,a,.17,.35*Math.cos(i))}}H.forEach(({x:e,z:t},n)=>_(e,t,n));let b=Tt(e);function x(e,t,r){let i=6+n()*8;s.tube(4796711,e,2,t,.24,4);let a=r%4==1;for(let r=0;r<7;r++){let o=r*2.4,s=n()*2.2;b.cluster(e+s*Math.sin(o),i*.36+r*i*.065,t+s*Math.cos(o),a)}for(let r=0;r<18;r++){let o=r*1.22,s=2.36+n();c.tube(a?m:h,e+s*Math.cos(o),i*.47+Math.sin(o*1.86),t+s*Math.sin(o),.049,.124)}}function S(e,t,n,r){let i=n?1.8:r*6,a=n?r*6:1.8;s.box(f,e,.44,t,i,.88,a),s.box(p,e,.87,t,i+.24,.11,a+.24),c.box(m,e,.76,t,i+.06,.032,a+.06);for(let i=0;i<r;i++){let a=(i-(r-1)*.5)*6,o=n?e:e+a,c=n?t+a:t;x(o,c,i);for(let e=-2;e<3;e++)s.shape(d,3433564,n?o:o+e,1.03,n?c+e:c,.84,.55,.8)}}S(-34.2,-8,!0,16),S(66,-58.6,!1,7),S(4,42.38,!1,13),S(87,22,!0,6);for(let e=0;e<18;e++){let t=3+e*3.2;s.box(f,111,6,t,17,12,3.26);for(let e=0;e<4;e++)c.box([1194321,2184051,0xa67a53,6043204][Math.floor(n()*4)],102.4,1.52+e*3,t,.1,2.75,2.94)}return b.finish(),s.mesh(e),c.mesh(e,!0),l.attach(e),e=>{r(),a(t.value),o(t.value,0,e)}}var At=e((()=>{wt(),Et(),O(),U(),fe(),he(),Pe(),me(),ve()}));function jt(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createBufferSource();n.buffer=Ae(e),n.loop=!0;let r=e.createGain();r.gain.value=.23,n.connect(r).connect(t),n.start();let i=e.createStereoPanner(),a=e.createGain();a.gain.value=0,a.connect(i).connect(t);let o=e.createBiquadFilter();o.type=`bandpass`,o.Q.value=.5;let s=e.createGain();s.gain.value=.62,n.connect(o).connect(s).connect(a);let c=new Set;function l(t){for(let[n,r]of[1,1.5,2,2.51,3].entries()){let i=e.createOscillator();i.frequency.value=t*r;let o=e.createGain(),s=e.currentTime+.13*n;o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.086/(n+1),s+.046),o.gain.exponentialRampToValueAtTime(1e-4,s+3.48),i.connect(o).connect(a),i.start(s),i.stop(s+3.5),c.add(i),i.onended=()=>c.delete(i)}}let u;function d(){u=-1;for(let e of c)e.stop();c.clear()}function f(t,n){let r=B.x-t.position.x,c=B.z-t.position.z,f=Math.hypot(r,c),p=t.rotation.y,m=e.currentTime;i.pan.setTargetAtTime(.84*(r*Math.cos(p)-c*Math.sin(p))/Math.max(1,f),m,.09),a.gain.setTargetAtTime(1/(1+(f/23)**2),m,.16);let h=Math.floor(n/4);u===void 0&&(u=h),h!==u&&(h>=0?l([220,293.66,369.99,246.94][h]):d(),u=h);let g=n<0?0:Math.sin(Math.PI*n/16);o.frequency.setTargetAtTime(920+3300*g,m,.19),s.gain.setTargetAtTime(.53+.55*g,m,.17)}return t.gain.setTargetAtTime(.94,e.currentTime,.08),{reset:d,update:f,dispose(){t.disconnect(),d(),n.stop()}}}function Mt(){return Ie(jt)}var Nt=e((()=>{Ne(),U()})),Pt,Ft=e((()=>{Pt=`uniform sampler2D mirror,grain;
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
 vec3 color=base*(.6+.51*grit)*(1.-film*.58);
 color+=sky*(.09+.38*film)*(.16+.84*shine)*(.73+.55*grit);
 color+=vec3(.07,.15,.24)*ring*film;
 color+=vec3(.038,.28,.32)*exp(-.46*abs(basin-10.4))*(.23+grit);
 color+=vec3(.62,.203,.041)*exp(-.61*abs(tower-22.))*(.28+grit);
 color+=vec3(.86,.32,.071)*guide*step(.67,fract(p.x*.5));
 gl_FragColor=vec4(mix(color,vec3(.014,.076,.111),smoothstep(54.,149.,d)),1.);
 #include <colorspace_fragment>
}\r
`}));async function It(e,t,r){let i=new te;i.fog=new a(865864,.0034);let o=new b(0xa1ddff,1.46);o.position.set(-5,9,-5),i.add(o,new n(0x9dd8ff,9794419,1.75));let s=new _(0);_e(i,s),await De(i,r,s),r.throwIfAborted(),Ee(i),He(i);let c=nt(i),l=99,u=()=>((l=Math.imul(l,1664525)+0x3c6ef35f)>>>0)/4294967296;Me(i,s,u,!0);let d=kt(i,s,u),f=Mt(),p=qe(),m=Le(i,e,r,Pt),h=matchMedia(`(prefers-reduced-motion: reduce)`),g=!0,y=-1;function x(){g=!0,t()}let S,C=0;function w(){S!==void 0&&(window.clearTimeout(S),S=void 0,p.advance(Math.min(p.untilCue,(performance.now()-C)/1e3),!0))}function ee(){if(S!==void 0||!p.playing||document.hidden||r.aborted)return;let e=p.untilCue;C=performance.now(),S=window.setTimeout(()=>{S=void 0,p.advance(e,!0),x()},e*1e3)}r.addEventListener(`abort`,w,{once:!0}),document.addEventListener(`visibilitychange`,w,{signal:r}),h.addEventListener(`change`,()=>{w(),x()},{signal:r});let T=document.querySelector(`#aurora`),E=T.querySelector(`span`),D=document.querySelector(`h1`),ne=document.querySelector(`.place p`),O=new v;function re(){if(T.hidden||document.body.classList.contains(`clean`))return;let e=p.playing;w(),e?p.stop():p.start(),x()}be(T,re,r),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||(e.code===`KeyE`&&re(),e.code===`Escape`&&p.playing&&(w(),p.stop(),x()))},{signal:r});function ie(){w(),p.reset(),f.reset(),g=!0,T.hidden=!0}function ae(e,t){let{x:n,z:r}=e.position;e.position.y=1.62,e.updateMatrixWorld();let i=h.matches,{time:a,show:o}=p.advance(i?0:t,i);i&&ee(),s.value=a,d(e),c(a,o,i),i&&y!==o&&(g=!0),y=o,f.update(e,o);let l=Math.hypot(n-B.x,r-B.z);O.set(B.x,2,B.z).project(e);let u=l<21&&Math.abs(O.x)<1&&Math.abs(O.y)<1&&Math.abs(O.z)<1;T.hidden=!u,document.body.classList.toggle(`counter`,u);let m=p.playing?`Stop the fountain`:`Play the fountain`;E.textContent!==m&&(E.textContent=m);let _=o<0?`idle`:[`cyan`,`violet`,`gold`,`afterglow`][Math.floor(o/4)];T.dataset.cue!==_&&(T.dataset.cue=_),D.textContent!==`Seattle Center`&&(D.textContent=`Seattle Center`);let v=`00:18   /   `+(n>70?`MONORAIL`:l<23?`AURORA FOUNTAIN`:Math.hypot(n,r)<34?`SPACE NEEDLE`:`CENTER GROUNDS`);return ne.textContent!==v&&(ne.textContent=v),!i}return{scene:i,constrain:Ke,update:ae,sound:f,reset:ie,reflect(e,t,n){m(e,t,s.value,n||g),g=!1}}}e((()=>{Ge(),O(),at(),we(),je(),At(),Te(),Nt(),me(),Re(),Se(),U(),Ft()}))();export{It as center};