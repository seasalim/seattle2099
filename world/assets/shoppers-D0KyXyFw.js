import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{i as t,r as n}from"./index-DMT08buP.js";import{$t as r,A as i,At as a,B as o,E as s,I as c,Jt as l,K as u,Lt as d,N as f,P as p,S as m,Tt as h,Ut as g,Xt as _,Zt as v,_ as y,a as b,at as x,b as S,c as C,ct as w,dt as T,en as E,h as D,j as O,l as ee,r as k,s as te,st as A,t as ne,tn as re,u as j,ut as M,yt as N}from"./three-BftFOo3i.js";import{C as P,S as ie,_ as ae,b as F,f as I,m as oe,p as se,v as ce,w as le,y as ue}from"./journey-COv00c3o.js";import{r as L,t as R}from"./stallProps-CFosH0XS.js";import{c as de,l as fe}from"./tower-lots-CRWnWtWX.js";function z(e,t){return t<4.4&&e<Ce(t)?-2.15*Se(t):0}function pe(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function me(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,Ce(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=pe(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var he,ge,_e,ve,ye,be,xe,Se,Ce,we=e((()=>{he=2.15,ge=4.4,_e=-6.1,ve=-6.74,ye=-5.08,be=-3.59,xe=[[-26.52,7.06,-1],[-32.43,6.39,1],[-34.91,8.255,-1],[-37.975,3.698,1]],Se=e=>Math.max(0,Math.min(1,(ge-e)/10.5)),Ce=e=>be+-1.4900000000000002*Se(e)}));function Te(e,t,n){let[r,i]=le.pig,a=e=>e>r-1.32&&e<r+1.2;a(t)&&(e=>e>i-.99&&e<i+1.08)(n)&&(a(e.x)?n=e.z<i?i-.99:i+1.08:t=e.x<r?r-1.32:r+1.2),e.x=t,e.z=n}function Ee(e,t,n){if(me(e,t,n))return;t=Math.max(-2.95,Math.min(B+4.75,t));let r=e=>4.55-Oe*e;if(t>14&&n>r(t)&&(e.x<=14?t=14:t<=je&&(n=r(t))),t>je){let r=Math.max(3.25,4.53-(t-je)*.65),i=Me+r,a=2.62,o=e.z>Me+3.25&&e.x>je+2;if(n>i&&(o||Math.abs(t-B)<=a)){n=Math.min(Ae-.5,n);let r=Math.min(a,Math.max(.86,.86+(Ae-1.55-n)*.82));e.x=Math.max(B-r,Math.min(B+r,t)),e.z=n;return}e.x=t,e.z=Math.min(i,Math.max(Me-Math.min(3.14,r),n));return}t>3.8&&n<-5.78&&e.x<=3.8&&e.z<-5.78&&(t=3.8);let i=t<=3.8?-6.05:Math.min(-5.78,-3.18-Oe*t);Te(e,t,Math.max(i,Math.min(16,n)))}function De(e,t){return e<-5?Math.max(0,Math.min(1,(-t-4.7)*1.5,(e+9)*1.6)):Math.max(0,Math.min(1,(-t-6)/1.2,(5-e)/.8),Math.min(1,(t-Ae+5.87)/1.2,(5-Math.abs(e-B))/.9))}var Oe,ke,B,Ae,je,Me,Ne=e((()=>{we(),P(),Oe=le.pikePlaceSlope,ke=Math.atan(Oe),[B,Ae]=le.ramen,[je,Me]=le.postAlley}));function Pe(e,t,n,r,i){let a=[...t].map(e=>Fe[e]),o=a.reduce((e,[t])=>e+t+6,-6);e.save(),e.scale(Math.min(r/o,i/50),i/70),e.translate(-o/2,-35),e.fillStyle=n;for(let[t,n]of a)n&&e.fill(new Path2D(n),`evenodd`),e.translate(t+6,0);e.restore()}var Fe,Ie,Le=e((()=>{Fe={" ":[26,``],B:[67,`M0 0H37Q59 0 59 17Q59 28 45 32Q65 35 65 49Q65 70 37 70H0L6 64V7ZM22 7V29Q44 30 43 17Q42 6 22 7ZM22 36V62Q48 65 48 49Q48 35 22 36Z`],W:[96,`M0 0H28L23 6L35 48L44 20L36 0H63L58 6L70 49L83 6L77 0H96L91 7L72 70H61L48 33L36 70H25L5 6Z`],M:[87,`M0 70L6 62V8L0 0H24L44 45L63 0H87L80 8V62L87 70H58L64 62V18L41 71L16 18V62L22 70Z`],A:[72,`M0 70Q11 58 30 8L24 0H50L46 6Q59 48 72 70H46L51 64L46 48Q26 47 18 59L17 65L22 70ZM24 45Q33 39 43 39L35 15Z`],C:[62,`M60 21Q52 7 39 7Q16 8 17 36Q18 63 40 63Q53 63 62 49L56 68Q22 78 7 55Q-6 33 11 12Q23 -3 44 1L59 0Z`],D:[73,`M1 70L7 64V8L0 1L32 0Q71 0 71 34Q71 70 33 70ZM23 62Q55 66 55 35Q55 5 23 7Z`],E:[58,`M0 0H54L57 17Q47 6 22 8V31L48 25V43Q41 36 22 39V62Q43 66 58 50L54 70H0L6 63V7Z`],F:[58,`M0 0H54L57 18Q48 6 22 8V31L48 25V44Q41 36 22 39V62L30 70H0L6 63V7Z`],H:[72,`M0 0H28L22 7V33L50 26V7L44 0H72L66 7V63L72 70H44L50 63V35L22 42V63L28 70H0L6 63V7Z`],G:[69,`M62 22Q49 3 33 8Q15 13 17 39Q19 66 48 63V44L31 35H69L63 42V67Q17 81 5 51Q-8 18 21 4Q32 -1 46 1L61 0Z`],I:[30,`M0 0H30L23 8V62L30 70H0L7 62V8Z`],J:[49,`M11 0H48L41 7V48Q41 75 4 70L0 51Q24 76 25 46V7Z`],K:[73,`M0 0H30L22 8V32L49 7L44 0H72L37 32L72 70H48L22 40V62L29 70H0L6 63V7Z`],L:[57,`M0 0H29L22 8V62Q40 64 57 49L53 70H0L6 63V7Z`],N:[71,`M0 0H23L55 45V7L48 0H71L65 8V70H54L16 18V62L23 70H0L6 62V7Z`],O:[71,`M1 36Q1 0 36 0Q70 0 70 34Q70 70 35 70Q1 70 1 36ZM17 36Q18 65 36 63Q56 62 54 32Q53 6 35 7Q16 8 17 36Z`],P:[62,`M0 0H35Q60 0 60 20Q60 41 22 44V63L29 70H0L6 63V7ZM22 7V36Q45 34 44 19Q44 5 22 7Z`],R:[70,`M0 0H36Q60 0 60 18Q60 31 41 37Q58 44 60 56L70 70H50Q47 53 22 42V63L29 70H0L6 63V7ZM22 7V35Q45 33 44 18Q44 5 22 7Z`],S:[62,`M55 0L58 20Q47 6 33 7Q9 9 23 21L48 31Q66 39 58 56Q49 74 20 69L4 70L1 48Q11 62 28 62Q51 63 43 49Q41 46 19 38Q0 31 4 15Q9 -2 35 1Z`],T:[67,`M3 0H63L67 18Q55 7 41 8V61L49 70H17L25 61V8Q12 7 0 18Z`]},Ie=e=>[...e].every(e=>Object.hasOwn(Fe,e))}));function Re(e,t,n,r,i,a,o=i){e.strokeStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(r,i),e.lineTo(a,o),e.stroke()}function ze(e,t,n,r,i){e.fillStyle=t,e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.fill()}function Be(e,t,n,r){e.save(),e.beginPath(),e.rect(0,0,t,n),e.clip(),e.shadowBlur=0,e.shadowColor=`transparent`,e.lineCap=`round`,e.lineJoin=`round`,r(),e.restore()}function Ve(e,t,n,r,i){let a=t.length*6-1;e.scale(Math.min(n/a,r*.18),r/7),e.beginPath();let o=-a/2;for(let n of t.toUpperCase()){if(n!==` `){let t=qe[n];for(let n=0;n<7;n++)for(let r=0;r<5;r++)t[n]&16>>r&&e.rect(o+r,n-3.5,1,.96)}o+=6}e.fillStyle=i,e.fill()}function He(e,t,n,r,i){let a=e=>e===`I`?5:e===` `?6:12,o=t.toUpperCase(),s=[...o].reduce((e,t)=>e+a(t),0)-4;e.scale(Math.min(n/(s+1.3),r*.108),r/11.3);let c=-s/2;e.strokeStyle=i,e.lineWidth=1.32,e.beginPath();for(let t of o){if(t!==` `)for(let n of Je[t]){let r=c-(t===`I`?3.5:0);e.moveTo(r+n[0],n[1]-5);for(let t=2;t<n.length;t+=2)e.lineTo(r+n[t],n[t+1]-5)}c+=a(t)}e.stroke()}function Ue(e,t,n,r,i,a,o,s,c=0){if(e.save(),e.translate(i,a),n!==`cut`||Ie(t)&&typeof Path2D<`u`||(n=`carved`),n===`arcade`&&/[^A-Z ]/i.test(t)&&(n=`press`),n===`tube`&&/[^A-Z &]/i.test(t)&&(n=`glass`),n===`tube`)He(e,t,o,s,r);else if(n===`arcade`)Ve(e,t,o,s,r);else if(n===`cut`)Pe(e,t,r,o,s);else{let[i,a]=Ke[n];e.textAlign=`center`,e.textBaseline=`alphabetic`,e.font=i,e.letterSpacing=a+`px`;let l=e.measureText(t),u=l.actualBoundingBoxLeft??l.width/2,d=l.actualBoundingBoxRight??l.width/2,f=l.actualBoundingBoxAscent??72,p=l.actualBoundingBoxDescent??0,m=s/Math.max(1,f+p+c);e.scale(Math.min(m*1.45,o/Math.max(1,u+d+c)),m),e.translate((u-d)/2,(f-p)/2),c>0&&(e.lineWidth=c,e.strokeStyle=r,e.strokeText(t,0,0)),e.fillStyle=r,e.fillText(t,0,0)}e.restore()}var We,Ge,Ke,qe,Je,Ye=e((()=>{Le(),We=`#fff1cd`,Ge=`#d6fff2`,Ke={carved:[`900 100px Georgia,serif`,3],script:[`italic bold 100px "Times New Roman",serif`,0],print:[`bold 100px "Courier New",monospace`,1],press:[`bold 100px "Arial Black",Arial,sans-serif`,2],glass:[`100px "Trebuchet MS",sans-serif`,15],race:[`italic 900 100px Arial,sans-serif`,0],rail:[`bold 100px "Arial Narrow",Arial,sans-serif`,9],book:[`100px Palatino,"Palatino Linotype",Georgia,serif`,2],club:[`100px "Times New Roman",serif`,8],groove:[`bold 100px "Trebuchet MS",sans-serif`,-2]},qe={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[15,16,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],J:[31,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31]},Je={"&":[[8,10,1,3,1,1,2,0,4,0,5,1,5,3,0,7,0,9,1,10,4,10,8,5]],A:[[0,10,0,3,3,0,5,0,8,3,8,10],[0,6,8,6]],B:[[0,10,0,0,6,0,8,2,8,3,6,5,1,5],[6,5,8,7,8,8,6,10,0,10]],C:[[8,1,7,0,2,0,0,2,0,8,2,10,7,10,8,9]],D:[[0,10,0,0,5,0,8,3,8,7,5,10,0,10]],E:[[8,0,0,0,0,10,8,10],[0,5,6,5]],F:[[8,0,0,0,0,10],[0,5,6,5]],G:[[8,1,7,0,2,0,0,2,0,8,2,10,7,10,8,9,8,5,5,5]],H:[[0,0,0,10],[8,0,8,10],[0,5,8,5]],I:[[4,0,4,10]],J:[[8,0,8,8,6,10,2,10,0,8,0,7]],K:[[0,0,0,10],[8,0,1,5,8,10]],L:[[0,0,0,10,8,10]],M:[[0,10,0,0,4,5,8,0,8,10]],N:[[0,10,0,0,8,10,8,0]],O:[[2,0,6,0,8,2,8,8,6,10,2,10,0,8,0,2,2,0]],P:[[0,10,0,0,6,0,8,2,8,4,6,6,1,6]],Q:[[2,0,6,0,8,2,8,8,6,10,2,10,0,8,0,2,2,0],[5,7,9,11]],R:[[0,10,0,0,6,0,8,2,8,4,6,6,1,6],[4,6,8,10]],S:[[8,0,2,0,0,2,0,3,2,5,6,5,8,7,8,8,6,10,0,10]],T:[[0,0,8,0],[4,0,4,10]],U:[[0,0,0,8,2,10,6,10,8,8,8,0]],V:[[0,0,4,10,8,0]],W:[[0,0,0,10,4,6,8,10,8,0]],X:[[0,0,8,10],[8,0,0,10]],Y:[[0,0,4,5,8,0],[4,5,4,10]],Z:[[0,0,8,0,0,10,8,10]]}}));function Xe(){return Qe.clone()}function Ze(e){for(let t of[`normal`,`color`,`room`]){let n=e.getAttribute(t);if(!n)continue;let{array:r,itemSize:a}=n,o=new i(r.length,a);for(let e=0;e<r.length;e++)o.array[e]=m.toHalfFloat(r[e]);e.setAttribute(t,o)}}var Qe,$e=e((()=>{k(),n(),Qe=t()})),et,tt=e((()=>{et=`varying vec3 surfacePoint;
uniform sampler2D grain;
uniform float surfaceKind, strength;
float tooth(vec2 meter){ return texture2D(grain, meter / 256.).r; }
vec3 weathered(vec3 pigment) {
  vec2 uv=surfacePoint.xy;
  float grit=tooth(uv*182.);
  float streak=tooth(uv*vec2(21.,1.8));
  float bath=tooth(uv*vec2(3.1,1.2)+.37*streak);
  float foot=(1.-smoothstep(-.04,.45,surfacePoint.z-.12*streak));
  vec3 finish=pigment*(.42+.48*grit+.41*bath+.26*streak)*(1.-.39*foot);
  if(surfaceKind>1.5) {
    bool brick=surfaceKind<2.5;
    vec2 xy=uv/(brick?vec2(.224,.082):vec2(.986,.431));
    vec2 screen=clamp(fwidth(xy),.001,.75);
    xy.x+=.5*mod(floor(xy.y),2.);
    vec2 edge=.5-abs(fract(xy)-.5);
    vec2 gap=brick?vec2(.027,.067):vec2(.008,.012);
    vec2 fill=smoothstep(gap-.5*screen,gap+.5*screen,edge);
    float relief=1.-.28*smoothstep(.71,.94,fract(xy.y));
    float joint=(1.-fill.x*fill.y)*(1.-smoothstep(.26,.72,screen.y));
    float value=tooth(floor(xy)+.5);
    vec3 face=finish*(.71+.67*value)*mix(relief,1.,smoothstep(.14,.52,screen.y));
    finish=mix(face,brick?vec3(.25,.16,.118):pigment*.26,joint);
  } else if (surfaceKind>.5) {
    float saw=tooth(uv*vec2(3.7,95.)+.45*bath+.23*streak);
    finish*=.67+.66*saw;
    finish+=vec3(.022,.013,.007)*smoothstep(.54,.91,saw);
  } else if (surfaceKind<-.5) {
    // Formwork, tie holes and rain stains on cast panels.
    vec2 block=uv/vec2(2.4,1.2);
    float reach=1.-smoothstep(.012,.073,fwidth(block.y));
    float seam=max(abs(fract(block.x)-.5),abs(fract(block.y)-.5));
    vec2 hole=abs(fract(block)-.5)-vec2(.42,.355);
    float cavity=smoothstep(.485,.5,seam)+1.-smoothstep(.015,.021,length(hole*vec2(2.,1.)));
    finish*=.82+.36*tooth(floor(block)+.5)-.44*reach*cavity;
  } else {
    float oxide=smoothstep(.69,.89,.52*streak+.22*grit+.26*bath);
    finish=mix(finish,vec3(.14,.064,.032),.56*oxide);
    finish+=vec3(.008,.015,.025)*smoothstep(.51,.87,grit);
  }
  return mix(pigment,finish,strength);
}
`}));function nt(e,t,n=1){let r=Xe(),i={timber:1,metal:0,concrete:-1,brick:2,stone:3}[t];e.addEventListener(`dispose`,()=>r.dispose()),e.customProgramCacheKey=()=>`weathered stock`,e.onBeforeCompile=e=>{e.uniforms.grain={value:r},e.uniforms.surfaceKind={value:i},e.uniforms.strength={value:n},e.vertexShader=`varying vec3 surfacePoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
        vec3 tilePoint=transformed;
        vec3 tileNormal=normal;
        #ifdef USE_INSTANCING
          tilePoint=(instanceMatrix*vec4(transformed,1.)).xyz;
          tileNormal=normalize(mat3(instanceMatrix)*normal);
        #endif
        vec2 side=abs(tileNormal.x)>.66 ? tilePoint.zy : tilePoint.xy;
        surfacePoint=vec3(abs(tileNormal.y)>.7 ? tilePoint.xz : side, tilePoint.y);
        #include <project_vertex>`),e.fragmentShader=et+`
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        diffuseColor.rgb=weathered(diffuseColor.rgb);`)}}var rt=e((()=>{$e(),tt()})),it,at=e((()=>{it=`uniform sampler2D grain;
varying vec3 p, n, ink, eye;
varying vec4 detail;

float sampleAt(vec2 uv){return texture2D(grain,uv/256.).r;}

vec3 reflectStreet(vec3 ray,float wet,float angle){
  // A line of reflected windows and trolley wires with breaks where the
  // neighboring building runs out. View dependent, including in the puddles.
  float t=ray.z*.73+ray.x;
  float line=ray.y+.095+.012*wet;
  float city=sampleAt(vec2(38.*t,1.5));
  float broken=smoothstep(.27,.72,city);
  float header=exp(-abs(line)*13.)*broken;
  float wire=exp(-abs(line-.12)*180.)*broken;
  vec3 hot=mix(vec3(1.,.53,.22),vec3(.08,.62,.73),smoothstep(.45,.7,city));
  vec3 sky=vec3(.17,.39,.59)*(.22+angle)*(.38+.62*max(0.,ray.y));
  return sky+hot*(header*1.5+wire*.58);
}

// The stretcher bond follows the width of the wall. Limit the mortar
// contrast as the joint becomes smaller than one screen pixel.
vec3 masonry(vec2 uv,vec3 base,bool tile,float tone){
  vec2 xy=uv/(tile?vec2(.19,.12):vec2(.238,.086));
  vec2 aa=clamp(fwidth(xy),.002,.45);
  xy.x+=.5*mod(floor(xy.y),2.);
  vec2 joint=abs(fract(xy)-.5);
  vec2 inside=1.-smoothstep(vec2(.477,.45)-aa*.48,vec2(.477,.45)+aa*.48,joint);
  float brick=sampleAt(floor(xy)+.5);
  float f=1.-smoothstep(.12,.4,aa.y);
  float raised=1.-.31*f*smoothstep(.29,.48,joint.y)*step(.5,fract(xy.y));
  vec3 mortar=tile?base*.36:mix(base,vec3(.17,.144,.102),.74);
  vec3 block=base*(.64+.59*brick+.12*tone)*raised;
  return mix(block,mortar,(1.-inside.x*inside.y)*f);
}

void main(){
  float kind=floor(detail.w);
  float cool=(fract(detail.w)-.125)/.75;
  vec3 room=detail.xyz;
  vec3 N=normalize(n);
  vec3 V=normalize(eye);
  vec3 R=reflect(-V,N);
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  vec2 uv=abs(N.y)>.65?p.xz:abs(N.x)>.65?p.zy:p.xy;
  float exposed=smoothstep(-.89,.03,room.z);
  float damp=sampleAt(uv*2.4);
  float leak=sampleAt(uv*vec2(36.,2.7)+damp);
  float grit=sampleAt(uv*181.);
  float rain=exposed*smoothstep(.61,.96,leak*.65+grit*.35);
  vec3 bounce=reflectStreet(R,leak+rain,edge);
  vec3 color;
  float opacity=1.;
  #ifdef WINDOW
    float bead=smoothstep(.77,.92,grit)*exposed;
    vec3 light=bounce*(.72+edge*.45);
    color=light+ink*(.32+edge)+vec3(.28,.67,.82)*(.52*rain+.33*bead);
    opacity=clamp(.106+.34*edge+.32*rain+.16*bead+.21*max(light.r,light.b),.1,.69);
  #else
    float wood=1.-step(.5,kind);
    float steel=1.-step(.5,abs(kind-1.));
    float polished=1.-step(.5,abs(kind-4.));
    vec3 body=ink*(.56+.45*damp+.39*grit);
    if(wood>.5){
      float saw=sampleAt(uv*vec2(3.4,59.)+damp*.74+grit*.12);
      body*=.57+.93*saw;
    }
    if(kind==2.||kind==4.)body=masonry(uv,body,kind==4.,leak);
    float shoe=1.-smoothstep(-.12,.46,room.y+leak*.12);
    body*=1.-.37*shoe-.18*rain;
    body=mix(body,vec3(.145,.071,.034),.5*steel*smoothstep(.72,.92,damp*.46+leak*.54));
    // Pool light on the worktop with weaker spill across the aisle and a
    // cool, damp edge on surfaces facing out. Leave deep reveals in shade.
    vec3 lamp=mix(vec3(1.66,.74,.31),vec3(.28,1.29,1.27),cool);
    float service=1.-smoothstep(2.6,4.25,room.y);
    float counter=exp(-abs(room.y-1.35)*.68);
    float strips=.68+.32*cos(3.1*room.x+.35*room.z);
    float nearGlass=exp(-max(0.,room.z)*2.5);
    float down=.61+.39*max(0.,N.y);
    float reach=service*(.39+.56*strips+.46*counter)*nearGlass;
    float high=.48+.4*smoothstep(.22,.78,damp);
    vec3 ambient=mix(vec3(.245,.171,.157),vec3(.33,.49,.64),exposed)*(.57+.64*max(0.,N.y));
    color=body*(ambient+lamp*(reach+(1.-service)*high*.31))*down;
    float gloss=.028+.10*steel+.057*polished+.074*rain+.073*edge;
    color+=bounce*gloss*(.35+.65*exposed);
    float catchLight=pow(max(0.,dot(R,normalize(vec3(.33,.84,-.38)))),31.);
    color+=lamp*catchLight*gloss*2.7;
    if(kind==3.)color=ink;
  #endif
  gl_FragColor=vec4(color,opacity);
  #include <colorspace_fragment>
}
`}));function ot(e,t){let n=[],r=[];function i(e,t,i){let a=st();i(a);let{wood:o,metal:s,brick:c,light:l,ceramic:u,paint:d,pane:f}=a;for(let[i,a]of[o,s,c,l,u,d,f].entries()){let o=a.geometry(),s=o.getAttribute(`position`);if(!s.count)continue;let c=new Float32Array(s.count*4);for(let e=0;e<s.count;e++)c[e*4]=s.getX(e),c[e*4+1]=s.getY(e),c[e*4+2]=s.getZ(e),c[e*4+3]=i+.125+.75*t;o.setAttribute(`room`,new ee(c,4)),o.applyMatrix4(e),(a===f?r:n).push(o)}}function a(e,t,n,r,a,o){i(new A().makeRotationY(r).setPosition(e,t,n),a,o)}function o(){let i=Xe();for(let a of[n,r]){if(!a.length)continue;let n=a===r,o=new d({vertexColors:!0,uniforms:{grain:{value:i}},defines:n?{WINDOW:1}:{},transparent:n,depthWrite:!n,vertexShader:ct,fragmentShader:it}),s=fe(a);a.length=0,Ze(s);let c=new w(s,o);c.name=t+(n?` · rain glass`:` · shop fittings`),n&&(c.renderOrder=3),e.add(c)}}return{fit:i,bay:a,finish:o}}function st(){let e=new R,t=new R,n=new R,r=new R,i=new R,a=new R,o=new R;function s(e,t,n,r,i,a=0,s=3692136){o.shape(pt,s,e,t,n,r,i,1,0,a)}function c(e,n,i,a,o=W,s=q,c=3.1){t.box(V,e,(n+c)/2,i,.016,c-n,.016),t.shape(mt,o,e,n+.36*a,i,a,a*.7,a),t.shape(Y,G,e,n,i,a*1.04,a*.08,a*1.04),r.shape(Y,s,e,n-.045*a,i,a*.97,a*.06,a*.97),r.shape(ht,s,e,n-.12*a,i,a*.31,a*.36,a*.31)}function l(t,n,r,i,a,o,s=.065){for(let c of[-1,1])e.box(o,t+c*(i-s)/2,n,r,s,a,.106),e.box(o,t,n+c*(a-s)/2,r,i-2*s,s,.106)}function u(n,r,i,a,o,c=1){e.box(o,n,.222,r,i,.44,.108),l(n,a/2,r,i,a,o,.103),s(n,(a+.32)/2,r-.036,i-.16,a-.49),t.box(G,n,.439,r+.064,i-.18,.028,.051),t.box(W,n,1.24,r,i-.17,.088,.078);for(let e of[.96,1.51])t.box(G,n+c*(i/2-.155),e,r+.063,.036,.04,.13);t.box(G,n+c*(i/2-.155),1.235,r+.12,.04,.59,.04),t.box(K,n,.025,r+.02,i+.07,.05,.32)}return{wood:e,metal:t,brick:n,light:r,ceramic:i,paint:a,pane:o,window:s,pendant:c,panel:l,door:u}}var ct,V,H,lt,U,ut,dt,W,G,K,q,ft,J,pt,mt,Y,ht,gt,_t,vt=e((()=>{k(),de(),L(),$e(),at(),ct=`
attribute vec4 room;
varying vec3 p, n, ink, eye;
varying vec4 detail;
void main() {
  p=position;
  n=mat3(modelMatrix)*normal;
  ink=color;
  eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
  detail=room;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,V=1513756,H=2107698,lt=2444622,U=6306088,ut=0x9d522c,dt=0xcc8952,W=9655606,G=0xd8a461,K=8623520,q=0xf6d59c,ft=0xffaa52,J=0xa1e0dd,pt=new h,mt=new S(.24,1,1,12,1,!0),Y=new S(1,1,1,10),ht=new g(1,8,5),gt=new l(1,.088,4,18),_t=Math.PI/2}));function yt({wood:e,metal:t,paint:n},r,i,a,o,s){let c=o===`garden`,l=o===`orchids`,u=c?4948282:l?0xffcdde:o===`flowers`?0xff9b26:0xfd668a;for(let o of[-1,0,1]){let d=r+o*.45,f=.24+(s+o+3)%3*.084;t.shape(Ot,l?q:o?lt:W,d,i+f/2,a,.168,f,.168),t.shape(Y,G,d,i+f-.027,a,.174,.028,.174);for(let t=0;t<(l?3:7);t++){let r=(t-3)*.16+(l?.37:0),s=(c||l?.62:.43)+Math.sin(t*6.53+o*1.7)*.122,p=-s*Math.sin(r),m=s*Math.cos(r),h=i+f-.033,g=a+Math.cos(t*2.515)*.088;if(e.box(Tt,d+p*.5,h+m*.5,g,.019,s,.018,r),n.shape(Dt,t%2?6066509:2576693,d+p*.7-.046,h+m*.67,g,.055,c?.234:.11,.063,r+.69),c)continue;let _=l?.072:.095;for(let e=0;e<(l?3:1);e++){let r=d+p+e*.065;n.shape(Dt,t%3==2?q:u,r,h+m-e*.05,g,_,_*.94,_*.9,.4),n.shape(Dt,ft,r,h+m-e*.05,g+_*.72,_*.47,_*.39,_*.32)}}}}function bt({wood:e,paint:t,metal:n,light:r},i,a,o,s){if(s)for(let n of[-1,0,1]){let s=i+n*.51;e.box(U,s,a+.142,o,.44,.279,.44);for(let e=0;e<5;e++)t.box(Et[(e+n+3)%7],s,a+.26,o-.147+e*.064,.37,.365,.037,-.036*e,.15);t.shape(Z,V,s,a+.338,o+.155,.084,.084,1),r.box(q,s,a+.196,o+.229,.176,.071,.012)}e.box(H,i,a+(s?.483:.042),o,1.409,.084,.299);let c=a+(s?.87:.44);for(let e of[-1,1]){let a=i+e*.335;n.box(G,a,c-.153,o-.122,.04,.403,.093),t.box(e===1?wt:X,a-.076,c,o-.082,.528,.617,.048,.11*e),t.shape(Z,V,a,c,o,.313,.313,1),n.shape(gt,K,a,c,o+.014,.262,.262,.082),r.shape(Z,e<0?ft:J,a,c,o+.022,.091,.091,1),n.shape(Z,H,a,c,o+.028,.018,.018,1)}}function xt({wood:e,paint:t,metal:n},r,i,a,o){for(let t of[-1,1])e.box(U,r+t*.719,i+.47,a,.06,.94,.422);for(let s=0;s<3;s++){let c=i+.381*s;if(e.box(dt,r,c+.028,a,1.43,.056,.399),s===2)for(let e of[-1,0,1]){let i=r+.397*e;t.box(Et[(e+3+o)%7],i,c+.233,a,.256,.36,.06,0,-.23),n.box(q,i,c+.301,a+.022,.175,.033,.013,0,-.23),n.box(G,i,c+.253,a+.032,.111,.012,.013,0,-.23),t.shape(Z,H,i,c+.175,a+.049,.065,.065,1,0,-.23)}else for(let e=0;e<16;e++){let i=.209+(e*7+s*3+o)%5*.027,l=r-.628+.082*e,u=a+e%5*.011;t.box(Et[(e*5+s+o)%7],l,c+.057+i/2,u,.076,i,.247,e===15?-.092:0),n.box(e%3?q:kt,l,c+.014+i,u+.126,.066,.02,.011)}}}function St(e,t,n,r,i,a){let{wood:o,metal:s,paint:c,light:l}=e;switch(t){case`books`:case`press`:case`maps`:for(let e=-1;e<=1;e++){let t=n+e*.462,u=5+(e+1)*2;for(let n=0;n<u;n++){let s=.017*Math.cos(n*8);o.box(Et[(n+e+a+2)%7],t+s,r+n*.059+.03,i,.357,.058,.276),c.box(q,t+s,r+n*.059+.03,i+.126,.337,.031,.035)}e===0&&(s.box(W,t,r+.821,i,.069,.922,.17),c.box(wt,t,r+.873,i+.071,.403,.579,.071),l.shape(Z,ft,t,r+.916,i+.112,.136,.136,1),l.box(q,t,r+.691,i+.115,.281,.031,.018))}return;case`coffee`:case`milk`:for(let e=-1;e<2;e++){let a=n+e*.427;s.shape(Y,e===0?W:lt,a,r+.231,i,.14,.462,.14),s.shape(Ot,t===`milk`?[q,X,J][e+1]:U,a,r+.63,i,.183,.353,.183),s.shape(Y,G,a,r+.826,i,.191,.044,.191),s.shape(Y,K,a,r+.381,i+.104,.041,.201,.041,0,_t),c.shape(Ot,q,a,r+.091,i+.268,.094,.182,.094)}return;case`tea`:case`wine`:case`spice`:case`spirits`:for(let e of[-1,0,1]){let t=n+.448*e,a=e?.36:.57;o.box(U,t,r+a/2,i,.422,a,.386),s.box(G,t,r+a,i,.432,.048,.41),s.shape(ht,e?W:G,t,r+a+.197,i,.188,.183,.17),s.shape(Y,H,t,r+a+.363,i,.083,.086,.081),s.shape(gt,G,t,r+a+.278,i,.182,.238,.136)}return;case`vinyl`:return Ct(e,`hifi`,n,r,i,a);case`hifi`:case`jazz`:return bt(e,n,r,i,!1);case`bread`:case`fruit`:s.box(lt,n-.272,r+.128,i,.656,.234,.392),s.shape(Y,W,n-.272,r+.522,i,.318,.199,.318,0,_t),c.shape(Z,q,n-.272,r+.522,i+.105,.268,.268,1),c.box(X,n-.219,r+.614,i+.125,.025,.223,.029,-.55),s.box(K,n-.272,r+.88,i,.715,.085,.442);for(let e=0;e<3;e++)c.box(e===1?q:dt,n+.383,r+.113+e*.229,i,.434,.222,.353);break;case`glass`:case`optics`:case`gear`:case`fashion`:for(let e of[-1,0,1]){let t=n+.456*e,a=e?.42:.76;s.box(H,t,r+a/2,i,.384,a,.364),l.box(J,t,r+a,i,.413,.033,.403);for(let e=0;e<3;e++)s.shape(gt,e===1?G:K,t,r+a+.227,i,.213,.213,.233,0,e*.73);c.shape(Dt,e?W:J,t,r+a+.228,i,.105,.196,.098)}return;case`hotel`:for(let e=0;e<3;e++){let t=n+.079*e;o.box(e%2?U:ut,t,r+.131+.277*e,i,1.066-.122*e,.272,.445);for(let n of[-1,1])s.box(W,t+n*.238,r+.131+.277*e,i,.04,.278,.46);s.box(G,t,r+.144+.277*e,i+.249,.167,.048,.046)}for(let e of[-1,1])s.box(G,n+.633*e,r+.579,i,.048,1.158,.047);s.box(G,n,r+1.15,i,1.31,.045,.047);return;case`garden`:case`orchids`:case`flowers`:case`flora`:return yt(e,n,r,i,t===`garden`?`orchids`:`garden`,a);default:Ct(e,t,n,r,i,a)}}function Ct(e,t,n,r,i,a=0){let{metal:o,wood:s,paint:c,light:l}=e;switch(t){case`books`:return xt(e,n,r,i,a);case`flora`:case`flowers`:case`garden`:case`orchids`:return yt(e,n,r,i,t,a);case`vinyl`:return bt(e,n,r,i,a%2==1);case`jazz`:case`hifi`:for(let e of[-1,1]){let t=n+e*.485;s.box(ut,t,r+.522,i,.509,1.044,.462),o.box(V,t,r+.52,i+.236,.454,.978,.036);for(let[e,n]of[[.167,.315],[.074,.749]])o.shape(Z,H,t,r+n,i+.257,e,e,1),o.shape(gt,G,t,r+n,i+.262,e,e,e),o.shape(ht,W,t,r+n,i+.277,e*.43,e*.43,e*.25)}o.box(K,n,r+.17,i,.417,.338,.396);for(let e of[-1,1])l.box(ft,n+e*.094,r+.227,i+.203,.14,.08,.017);break;case`gear`:case`fashion`:for(let e of[-1,1]){let t=n+e*.34,a=e>0?lt:wt;o.box(G,t,r+.75,i,.045,1.49,.044),c.shape(Ot,a,t,r+.819,i,.279,.675,.146,0,Math.PI);for(let e of[-1,1])c.shape(Y,a,t+e*.237,r+.819,i,.084,.686,.089,.232*e);c.shape(Y,H,t,r+1.201,i,.14,.128,.108),l.box(J,t,r+1,i+.147,.307,.022,.022),o.box(G,t,r+.843,i+.152,.011,.629,.017)}break;case`maps`:case`press`:for(let e of[-1,1]){let t=n+e*.51;o.box(lt,t,r+.32,i,.116,.62,.46),o.box(G,t,r+.711,i-.31,.034,1.42,.044),c.box(q,n+e*.273,r+1.03,i-.302,.458,.653,.023,e*.063),c.shape(Z,e>0?X:wt,n+e*.273,r+1.102,i-.28,.152,.152,1);for(let t=0;t<3;t++)c.box(H,n+e*.272,r+.928-t*.06,i-.267,.273,.022,.029)}for(let e of[.27,.55])o.shape(Y,e>.4?K:W,n,r+e,i,.136,1.37,.136,_t);o.shape(gt,G,n-.459,r+.354,i+.29,.281,.281,.33);break;case`coffee`:case`milk`:o.box(t===`coffee`?W:X,n,r+.44,i,1.257,.815,.418),o.box(K,n,r+.47,i+.185,1.141,.52,.11),o.box(V,n,r+.337,i+.253,.992,.341,.067);for(let e of[-1,0,1]){let a=n+e*.338;o.shape(Y,V,a,r+.547,i+.289,.066,.086,.088),o.shape(Z,q,a,r+.715,i+.243,.056,.056,1),o.box(G,a+.052,r+.517,i+.323,.178,.022,.062),c.shape(Ot,q,a,r+.244,i+.347,.078,.143,.078),c.box(K,a,r+.158,i+.261,.276,.03,.343),c.shape(Ot,t===`coffee`?q:J,a,r+.927,i,.091,.154,.091)}break;case`bread`:case`fruit`:case`catch`:for(let e=0;e<2;e++){let a=r+e*.413;s.box(ut,n,a+.116,i,1.45,.173,.51);for(let e of[-1,1])s.box(dt,n+e*.694,a+.221,i,.061,.442,.563);for(let e=0;e<6;e++){let r=n+(e-2.5)*.209,o=t===`catch`?K:t===`bread`?0xf6a745:e%3?X:8826444;if(c.shape(ht,o,r,a+.275,i,.101,.107,t===`fruit`?.102:.205,.036,-.215),t===`bread`)for(let e of[-1,1])s.box(U,r,a+.368,i+e*.059,.105,.012,.026,0,-.215)}}break;case`optics`:case`glass`:for(let e=0;e<2;e++){let a=r+.48*e;o.box(G,n,a+.033,i,1.34,.05,.371);for(let e of[-1,1])o.box(H,n+e*.64,a+.246,i,.044,.501,.062);for(let r of[-1,0,1]){let s=n+r*.398;if(t===`glass`)o.shape(Y,W,s,a+.103,i,.098,.101,.098),c.shape(ht,[J,X,0xe2921d][(r+1+e)%3],s,a+.283,i,.127,.173,.128),o.shape(Y,G,s,a+.417,i,.048,.075,.048),l.shape(Dt,q,s+.048,a+.365,i+.103,.02,.034,.017);else{o.box(K,s,a+.152,i,.037,.233,.04);for(let e of[-1,1])o.shape(gt,G,s+e*.087,a+.252,i+.04,.079,.06,.098);l.box(J,s,a+.283,i+.044,.05,.019,.019)}}}break;case`hotel`:s.box(U,n,r+.51,i,1.31,1.019,.31);for(let e of[-2,-1,0,1,2])for(let t of[.21,.49,.77])s.box(V,n+e*.241,r+t,i+.151,.199,.226,.043),(e+2)*t<2&&o.box(G,n+e*.241,r+t+.006,i+.188,.043,.144,.046);break;default:{let e=t===`wine`||t===`spirits`;for(let t=0;t<2;t++){let l=r+t*.427;s.box(dt,n,l+.032,i,1.442,.06,.421);for(let e of[-1,1])o.box(W,n+e*.681,l+.212,i-.128,.052,.426,.052);for(let r=-2;r<=2;r++){let s=n+r*.256,u=e?r%2?1522990:X:Et[(r+3+t+a)%7],d=e?.074:.099;o.shape(Y,u,s,l+.188,i,d,.252,d),c.shape(Y,q,s,l+.19,i,d+.003,.076,d+.003),o.shape(Y,G,s,l+.321,i,e?.041:.103,e?.127:.029,e?.041:.103)}}}}}var X,wt,Tt,Et,Z,Dt,Ot,kt,At=e((()=>{k(),vt(),X=0xb93537,wt=3421525,Tt=5207614,Et=[0xe0923b,1996150,0x9d3830,6768742,1782599,0xac7e53,0x9a9d74],Z=new D(1,20),Dt=new c(1,0),Ot=new S(1,.68,1,9),kt=0xb47e41})),jt,Mt=e((()=>{jt=`#include <batching_pars_vertex>
#include <fog_pars_vertex>
attribute vec4 surface;
attribute vec4 detail;
uniform float seconds;
varying vec3 dye;
varying vec3 norm;
varying vec3 world;
varying vec3 fibre;
varying vec2 uvFace;
flat varying float finish;

void main(){
  #include <batching_vertex>
  float id=getIndirectIndex(gl_DrawID);
  vec4 paint=getBatchingColor(id);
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
  uvFace=detail.xy;
  mat4 item=modelMatrix*batchingMatrix;
  vec4 pos=item*vec4(local,1.);
  world=pos.xyz;
  norm=normalize(mat3(item)*axis);
  fibre=position;
  vec4 mvPosition=viewMatrix*pos;
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`})),Nt,Pt=e((()=>{Nt=`#include <fog_pars_fragment>
uniform sampler2D portraits;
uniform float seconds;
uniform float shop;
varying vec3 dye;
varying vec3 norm;
varying vec3 world;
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

void main(){
  vec3 n=normalize(norm);
  vec3 v=normalize(cameraPosition-world);
  vec3 cloth=dye;
  float wet=.13;
  bool skin=finish==1.;
  if(skin) {
    cloth=texture2D(portraits,uvFace).rgb;
    wet=.069;
  }
  if(finish==2.){cloth=eye();wet=.29;}
  if(finish==3.||finish==4.)wet=.031;
  if(finish==5.||finish==9.)wet=.36;
  if(finish==6.||finish==10.||finish==11.)wet=.56;
  // The garment reuses the facial U channel for its fabric response.
  float sheen=finish==12.?uvFace.x:1.;
  wet*=mix(.24,1.,sheen);
  if(finish==0.||finish==9.||finish==12.){
    // Textile grain follows each garment. Fade the weave before it aliases.
    vec2 weave=(fibre.xy+fibre.z*vec2(.4,.85))*1150.;
    float fade=1.-smoothstep(1.,3.,length(fwidth(weave)));
    cloth*=1.+.068*fade*sin(weave.x)*sin(weave.y);
  }
  vec3 key=normalize(vec3(.26,.81,.53));
  vec3 rim=normalize(vec3(-.74,.59,-.53));
  vec3 cold=vec3(.28,.56,.85);
  float wrap=skin?.38:.21;
  float light=max(0.,(dot(n,key)+wrap)/(1.+wrap));
  float side=max(0.,dot(n,rim));
  vec3 warm=vec3(1.,.635,.34);
  vec3 fill=mix(vec3(.175,.121,.129),vec3(.345,.484,.59),.5+.5*n.y);
  vec3 direct=warm*light*(1.03+shop*.58);
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 frost=cold*side*(.53+.81*edge);
  vec3 color=cloth*(fill+direct+frost);
  vec3 h=normalize(key+v);
  float spec=pow(max(dot(n,h),0.),skin?25.:mix(12.,47.,sheen));
  color+=wet*(warm*spec*.74+cold*edge*(.18+.49*side));
  if(finish==12.) {
    // The storm panel catches a cold strip of sky. A narrow reflected
    // shop window runs through the folds to the hem.
    vec3 r=reflect(-v,n);
    color*=mix(1.22,.91,sheen);
    float window=pow(max(0.,dot(r,normalize(vec3(-.86,.25,.41)))),14.);
    float sky=pow(max(0.,dot(r,normalize(vec3(.61,.56,-.55)))),11.);
    float grain=.8+.2*sin(32.*fibre.y+13.*sin(58.*fibre.x-9.*fibre.z));
    color+=grain*sheen*(.097*warm*window+.115*cold*sky+.022*cold*side);
  }
  if(finish==13.) color=2.95*dye+vec3(.018,.006,.001);
  if(skin) color+=cloth*vec3(.26,.118,.066)*(.8-.48*n.y);
  if(finish==7.)color=vec3(1.,.75,.27);
  if(finish==8.)color=mix(vec3(.14,.38,.48),vec3(.025,.095,.16),abs(n.y));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`}));function Ft(e,t,n,r,i=!1){let a=t.atlas.clone(),o=new _(0),s=new d({vertexShader:jt,fragmentShader:Nt,uniforms:{...v.clone(ne.fog),seconds:o,portraits:{value:a},shop:{value:+!!i}},side:2,fog:!0}),c=n.flatMap(e=>e.shapes),l=new b(r,c.reduce((e,t)=>e+t.getAttribute(`position`).count,0),c.reduce((e,t)=>e+t.index.count,0),s);l.name=i?`Flower seller and fish exchange`:`Raincoats and portraits`,l.frustumCulled=!1,l.sortObjects=!1;let u=new Map(n.map(e=>[e.name,e.shapes.map(e=>l.addGeometry(e))]));e.add(l);function f(e,t=new y(1,1,1)){let n=u.get(e),r=l.addInstance(n[0]),i=new re(t.r,t.g,t.b,0);l.setColorAt(r,i);let a=!1;return(e,t=!1,o=0)=>{i.w!==o&&(i.w=o,l.setColorAt(r,i)),a!==t&&n.length>1&&(a=t,l.setGeometryIdAt(r,n[Number(a)])),l.setMatrixAt(r,e)}}return{actor:f,seconds:o,mesh:l}}var It=e((()=>{k(),Mt(),Pt()}));function Lt(e){let t=ae();if(!t)return;let n=[];function r(e,t,r=new y){let i={name:e,matrix:t,tint:r,stride:0};return n.push(i),i}let i,a,o=new E,s=new E;function c(r,c){if(n.length){if(!i){let r=new Set(n.map(e=>e.name));i=Ft(e,t,t.roles.filter(e=>r.has(e.name)),n.length),a=n.map(e=>i.actor(e.name,e.tint))}i.seconds.value=r,c&&(e.updateWorldMatrix(!0,!1),o.copy(c.position),e.worldToLocal(o));for(let e=0;e<n.length;e++){let{matrix:t,stride:r}=n[e],i=c&&s.setFromMatrixPosition(t).distanceToSquared(o)>100;a[e](t,i,r)}}}return{bind:r,update:c}}function Rt(e){return Vt[e]}function zt(e){return new y(e).multiplyScalar(1.6)}function Bt(e,t){let n=new o(new h(1.24,.81).rotateX(-Math.PI/2),new d({depthWrite:!1,transparent:!0,vertexShader:`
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
        }`}),t.length);n.name=`Contact at the pavement`,n.frustumCulled=!1,e.add(n);let r=new A().makeTranslation(0,.011,0),i=new A;return()=>{for(let e=0;e<t.length;e++)i.multiplyMatrices(t[e].matrixWorld,r),n.setMatrixAt(e,i);n.instanceMatrix.needsUpdate=!0}}var Vt,Ht=e((()=>{k(),oe(),It(),Vt=[9525063,0xd29175,7948342,7882293,0xb4755d,6370855,0xc77d6c,8932917,8802878,0xa46953,8538425,0xc67d61,0xc17b6b,9459525,0xd69684,0xad7164,0xb77463]}));function Ut(){let e=new u([[.02,-.506],[.39,-.505],[.438,-.498],[.437,-.435],[.405,-.43],[.45,-.413],[.493,-.33],[.47,-.266],[.52,-.19],[.491,-.119],[.521,.12],[.57,.33],[.546,.41],[.551,.43],[.48,.516],[.32,.582],[.008,.621]].map(([e,t])=>new r(e,t)),12),t=e.getAttribute(`position`),n=new ee(new Float32Array(t.count*3),3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=Math.atan2(r,a),s=.02*Math.sin(3*o-i*12)+.018*Math.cos(6*o-i*7),c=1+s,l=i<-.43?.59:i<-.41?1.47:i>.42&&i<.5?.64:1.04+3.3*s;n.setXYZ(e,l*1.33,l*1.17,l),t.setXYZ(e,r*c,i+.025*Math.cos(o*2+i*6)+.11*r,a*c)}return e.setAttribute(`color`,n),e.computeVertexNormals(),e}function Wt(e,t,n,r,i){let o=n.clone().sub(r),s=n.clone().lerp(r,.5),c=Ut().scale(2*i,o.length(),2*i);c.applyQuaternion(new a().setFromUnitVectors(new E(0,1,0),o.normalize())),e.shape(c,t,s.x,s.y,s.z)}var Gt=e((()=>{k()}));function Q(e,t,n,r,i,a,o){let{yaw:s}=I;return{x:I.x+e*Math.cos(s)+t*Math.sin(s),z:I.z-e*Math.sin(s)+t*Math.cos(s),yaw:s-Math.PI/2+n,height:r,coat:i,accent:a,gear:o,queue:!0}}function Kt(e){let t=1.985;for(let[n,r]of[[1,5.95],[6.71,12.64]]){let i=(r-n)/3;for(let r=0;r<=3;r++){let a=n+i*r;e.tube(3153952,a,.035,t,.112,.07),e.tube(0xb48648,a,.508,t,.029,.98),e.tube(0xffd996,a,.941,t,.053,.1),e.dot(0xfdb45c,a,1.027,t,.062,.063,.062),r!==3&&(e.box(9183770,a+i*.5,.906,t,i,.082,.035),e.box(0xffb354,a+i*.5,.922,2.005,i,.013,.009))}}e.box(3743786,6.71,1.24,t,.038,.55,.038),e.box(6231825,6.71,1.523,t,1.06,.39,.058)}var qt,Jt=e((()=>{se(),qt=[Q(1.23,1.59,-.76,.96,2639443,0xf8a443,`cap`),Q(2.08,1.5,-.08,1.02,9519416,0xfbc591,`phone`),Q(2.94,1.64,-.45,.9,3763044,0xeeba6f,`pack`),Q(3.8,1.53,-.12,1.05,2571351,5689029,`cap`),Q(4.66,1.6,.3,.98,0xd48b36,8863794,`phone`),Q(5.53,1.51,-.27,.94,7291996,0xe5be91,`cap`),Q(7.4,1.4,.12,1.01,3233140,0xf14d39,`umbrella`),Q(8.38,1.25,-.32,.9,0xbe603f,7066312,`pack`),Q(9.28,1.39,.11,1.04,2503493,0xf1ac58,`phone`),Q(10.25,1.32,-.16,.94,7880787,0xfaa83b,`umbrella`),Q(11.25,1.47,.28,1.03,1860446,0xdef4cd,`cap`),Q(12.17,1.41,-.31,.98,3030371,3653324,`umbrella`)]}));function Yt(e,t,n,r,i){if(i===`vendor`)return e.set(n,.2,r);let a=Math.hypot(n-t.x,r-t.z),o=(4.18-Qt[i])*(1-x.smoothstep(a,.9,2.15));return e.set(n+o*$t,0,r-o*en)}function $(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=Qt[o],u=Zt(e)+t;return{x:Xt.x+$t*l+en*u,z:Xt.z-en*l+$t*u,yaw:Xt.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var Xt,Zt,Qt,$t,en,tn,nn=e((()=>{Ne(),k(),Xt={x:16,z:-4.7554,yaw:ke+Math.PI/2},Zt=e=>-3.14+5.45*e,Qt={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},$t=Math.cos(Xt.yaw),en=Math.sin(Xt.yaw),tn=[$(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),$(0,-.25,.71,.97,3562355,0xcadab8,`browse`),$(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),$(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),$(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),$(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),$(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),$(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),$(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),$(1,.07,.28,1.09,8992845,0xffd285,`vendor`),$(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),$(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),$(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),$(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),$(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),$(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),$(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),$(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),$(3,1.99,.25,1,8472672,0xf3aa52,`choose`),$(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function rn(e){let[t,n,r]=e.walk,i=Math.hypot(t,n),a=Math.atan2(t,n),o=i/1.03+1,s=o+3.4,c=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return l=>{let u=(l+r)%(2*s),d=u>=s,f=u%s,p=o-f,m=Math.max(0,Math.min(1,f,p)),h=1.03*(f<1?f*f*.5:p>1?f-.5:o-1-.5*Math.max(0,p)**2),g=d?1-h/i:h/i,_=d?a+Math.PI:a,v=c(_,e.yaw,x.smoothstep(f,o-.36,o+.75)),y=c(v,_+Math.PI,x.smoothstep(f,s-1,s));return{x:e.x+g*t,z:e.z+g*n,yaw:y,pace:m,travel:h}}}function an(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i),o=1.58-a;if(o<=0)return;let s=a?r/a:1,c=a?i/a:0,l=(n.x-e.x)*s+(n.z-e.z)*c,u=o*x.clamp(l/Math.max(a,1e-4),0,1);e.x-=s*u,e.z-=c*u,t.x+=s*(o-u),t.z+=c*(o-u)}function on(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var sn,cn=e((()=>{k(),nn(),sn=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.3,height:1,coat:6057347,accent:8762529,gear:`pack`,walk:[0,4.36,4.4]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...tn,{x:31.85,z:-11.21,yaw:2.72,height:1.025,coat:1317411,accent:8303557,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Shell`},{x:33.64,z:-10.36,yaw:2.47,height:.957,coat:1844532,accent:0xe8b579,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Split`}]}));function ln(e){let t=0xb46c31,n=2109497,r=new l(.242,.017,5,20).rotateX(Math.PI/2),i=new l(.145,.008,5,20).rotateX(Math.PI/2),a=new S(.146,.073,.114,20),o=new l(.061,.007,4,14).rotateX(Math.PI/2);for(let[s,c]of dn.entries()){let l=-9.36;e.tube(n,c,.032,l,.266,.063),e.tube(1187111,c,.345,l,.066,.64),e.tube(t,c,.105,l,.08,.1),e.shape(r,t,c,.245,l),e.box(n,c,.237,l,.474,.024,.026),e.box(n,c,.237,l,.026,.024,.474),e.tube(t,c,.623,l,.235,.057),e.tube(9841947,c,.677,l,.233,.069);let u=-10.16;e.box(2106151,c,1.018,u,.51,.012,.395),e.shape(a,s%2?2642011:0xefe1b8,c,1.085,u),e.shape(i,0xba4e27,c,1.143,u),e.tube(0x9e3816,c,1.145,u,.137,.008);for(let t=0;t<4;t++)e.shape(o,0xefad55,c+.046*Math.cos(t*2),1.149+.002*t,u+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,c+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,c+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,c+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function un(e,t){let{root:n,body:r,head:i,skin:a,coat:o,accent:s,cloth:c,round:l,box:u}=t;r.position.y=.814;let d=2175299,f=1252646,p=new E(0,1,0),m=new E;function h(e,t,n){e.position.lerpVectors(t,n,.5),m.subVectors(n,t),e.scale.y=m.length()+.009,e.quaternion.setFromUnitVectors(p,m.normalize())}for(let t of[-1,1]){let r=new E(.11*t,.79,0),a=new E(.14*t,.736,.354),o=new E(.121*t,.346,.153);h(c(n,d,0,0,0,.181,1,.18),a,r),h(c(n,d,0,0,0,.136,1,.15),o,a),l(n,f,o.x,.316,.186,.15,.149,.285),u(n,f,o.x,.257,.186,.15,.035,.28),e%3==1&&(l(i,f,t*.143,.023,.022,.069,.153,.14),l(i,s,t*.171,.023,.022,.024,.109,.092))}e%3==1?(u(r,s,0,.35,-.159,.285,.034,.045),u(r,s,0,.293,-.163,.195,.019,.035)):(l(r,o,0,.408,-.15,.402,.216,.195),u(r,s,0,.382,-.245,.147,.029,.012)),u(r,f,0,.178,-.172,.014,.254,.014);let g=[-1,1].map(e=>({side:e,upper:c(n,o,0,0,0,.153,1,.16),sleeve:c(n,o,0,0,0,.13,1,.137),hand:l(n,a,0,0,0,.107,.103,.13)})),_=[-1,1].map(()=>c(n,0xffcd83,0,0,0,.013,1,.013)),v=[-1,1].map(()=>c(n,0xffbc49,0,0,0,.009,1,.009)),y=new E,b=new E,S=new E,C=new E,w=x.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,a=w(n,.5,1.98)-w(n,2.54,3.8),o=w(n,4.1,5.1)-w(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);r.rotation.x=.275+.225*a-.18*o+.015*c,i.rotation.x=.19-.09*a-.29*o+.032*c,i.rotation.y=s*o*.98+.086*c,r.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:i}of g){y.set(e*.215,.45,0).applyMatrix4(r.matrix);let o=e===1?a:0;b.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),i.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),h(t,b,y),h(n,i.position,b)}let l=g[1].hand.position,u=w(n,.52,1.43)-w(n,1.6,2.11);for(let[e,t]of _.entries()){let n=e*2-1;S.set(.013+n*.008,1.153+.102*a,.796-.283*a),C.copy(l).sub(S).multiplyScalar(1.43).add(S),C.x+=n*.023,h(t,S,C),C.set(S.x+n*.009,S.y-.168*u,S.z+.057*u),h(v[e],S,C),v[e].scale.x=v[e].scale.z=Math.max(1e-4,.009*u)}}}var dn,fn,pn,mn,hn=e((()=>{k(),dn=[-3.44,-2.48,-1.54,1.54,2.48,3.44],fn=.64,pn=[0xa44132,3166824,0xd48736,2450792,8732243,3887210],mn=[0xeec061,0xd5e2cb,9649453,0xf0ad59,6927805,0xb14c33]}));function gn(){let e=[],t=[],n=[],r=[0,.35,.72,.98,1],i=[0,.035,.5,.965,1];for(let a=0;a<10;a++){let o=e.length/3;for(let s=0;s<r.length;s++){let c=r[s];for(let r=0;r<i.length;r++){let l=i[r],u=(a+l)*Math.PI*2/10,d=Math.abs(2*l-1),f=c*(1-.06*(1-d)*c);e.push(.63*f*Math.cos(u),-.26*c**1.9-.039*d*c,.63*f*Math.sin(u));let p=s===4?2.6:(1.25-c*.44)*(a%2?.83:1)*(d===1?.24:1);if(t.push(p),s&&r){let e=o+s*i.length+r;n.push(e-6,e,e-1,e-6,e-5,e)}}}}let a=t.length;for(let r=0;r<10;r++){let i=r*Math.PI/5;for(let n of[-.815,-.076])e.push(.018*Math.cos(i),n,.018*Math.sin(i)),t.push(-1);let o=a+2*r,s=a+2*((r+1)%10);n.push(o,o+1,s,o+1,s+1,s)}return{positions:e,cloth:t,indices:n}}function _n(e=!1){let t=new j;return t.setAttribute(`position`,new O(bn,3)),t.setAttribute(`cloth`,new O(xn,1)),t.setIndex(Sn),[t,new d({side:2,transparent:e,depthWrite:!e,forceSinglePass:!0,defines:e?{CLEAR_CANOPY:1}:{},fog:!0,uniforms:v.clone(ne.fog),vertexShader:`
      #include <fog_pars_vertex>
      attribute float cloth;
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      ${yn}
      void main(){
        bulb=lightColor();
        local=position;
        panel=cloth;
        tint=instanceColor;
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      void main(){
        vec3 color;
        if(panel<0.) {
          color=.73+.58*bulb;
        } else {
          float radius=length(local.xz);
          float spill=1./(1.+76.*radius*radius);
          float lining=gl_FrontFacing ? .83 : .44;
          color=tint*panel*lining;
          color+=bulb*spill*(gl_FrontFacing ? .07 : .86)*min(1.,panel);
          color+=vec3(.025,.062,.075)*smoothstep(1.12,1.69,panel);
        }
        #ifdef CLEAR_CANOPY
          // The ten clear panels catch narrow shop reflections at the
          // folds. Keep the stem, nearby signs and sky visible through them.
          float rim=smoothstep(.49,.63,length(local.xz));
          float fold=abs(fract(atan(local.z,local.x)*1.59155+.5)-.5);
          float seam=1.-smoothstep(.005,.026,fold);
          float strip=pow(abs(cos(8.*local.x+1.6*local.z)),18.);
          color+=vec3(.49,.41,.29)*strip+vec3(.25,.48,.67)*seam;
          float opacity=panel<0.?1.:clamp(.16+.24*rim+.46*seam+.21*strip,.15,.9);
          gl_FragColor=vec4(color,opacity);
        #else
          gl_FragColor=vec4(color,1.);
        #endif
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `})]}function vn(){let e=new d({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${yn}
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
        float bloom=.45*exp(-32.*d)+.25*exp(-13.*d);
        float collar=length(meters+vec2(0.,.383));
        bloom+=.095*exp(-19.*collar);
        float hot=1.-smoothstep(.015,.027,d);
        float fade=1.-smoothstep(.139,.19,d);
        gl_FragColor=vec4(bulb,fade*(bloom+.23*hot));
      }
    `});return[new h(.38,1.09),e]}var yn,bn,xn,Sn,Cn=e((()=>{k(),yn=`
  vec3 lightColor() {
    return instanceColor.r>.52 && instanceColor.g>.21
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`,{positions:bn,cloth:xn,indices:Sn}=gn()}));function wn(e,t,n){let r=new p,i=new p;i.name=`shoppers`,e.add(i);let a=Lt(i),c=ce(n?Math.abs(Math.floor(n[0]?.x??0)):0),l=new Set,u=0,d=0,m=[],h=[];function _(e,t,n,r){let i=new N;return i.position.set(t,n,r),e.add(i),i}let v=new te,b=new E(1.45,4,1.45),w=[],D=new f,O=new A,ee=!1,k=0,ne=[],re=new M;function j(e,t=re){let n=[],r=[],a,c=0;return ne.push(l=>{if(n.length){a||(a=new o(e,t,n.length),a.instanceMatrix.setUsage(s),a.frustumCulled=!1,r.forEach((e,t)=>a.setColorAt(t,e)),i.add(a)),a.count=l?n.length:c;for(let e=0;e<a.count;e++)a.setMatrixAt(e,n[e].matrixWorld);a.instanceMatrix.needsUpdate=!0}}),(e,t,i,a,o,s,l,u)=>{let d=_(e,i,a,o);return d.scale.set(s,l,u),n.push(d),ee||c++,r.push(new y(t)),d}}let P=j(new S(.424,.5,1,10)),ae=j(Ut(),new T({vertexColors:!0,specular:4346720,shininess:26})),F=j(new g(.5,8,6)),I=j(new C),oe=j(..._n()),se=n?oe:j(..._n(!0)),le=j(...vn()),L=1054497,R=2503489,de=0,fe=[];function z(e,n,i,o,s,f,p,g=0,v,b){let S=v?.walk?rn(v):void 0,C=v?.gear===`phone`,T=v?.activity,E=_(r,e,0,n);E.scale.setScalar(o),b===void 0&&m.push(E),ee&&w.push(E),v?.alleyCoat&&h.push(E.position);let D=_(E,0,.85,0),O=_(D,0,.677,.038),te=ee?k++:fe.length,A=te*2.24,ne=te%2==1,re=[0xb97b58,0xeca580,8935484][te%3],j;if(a){let r=c(e,n,v?.queue?l:void 0),o=fe.length;v?.alleyCoat||(s=ue[(o*3+Math.abs(Math.floor(n)))%ue.length]);let f=zt(s),m=v&&!S&&!T&&!p&&!C&&b===void 0;if(re=Rt(r),O.position.set(0,.732,.046),a.bind(`Guest`+r,O.matrixWorld),m){let r=v.gear===`pack`?[4,5][u++%2]:[0,3,7,6,1,2][d++%6];a.bind(`Customer `+r,E.matrixWorld,f),fe.push((r,a,o)=>{!v.queue&&Number.isFinite(de)?on(E.position,o,e,n,de):E.position.set(e,0,n);let s=Math.sin(.68*r+A),c=a-.08*Math.cos(A),l=v.watch?x.smoothstep(c,.14,.91)*(1-x.smoothstep(c,2.43,3.81)):0,u=Math.atan2(t.x-E.position.x,t.z-E.position.z)-i,d=Math.atan2(Math.sin(u),Math.cos(u))*l,f=4*x.clamp(c-1,0,1)*x.clamp(2-c,0,1);E.rotation.y=i+.42*d,O.rotation.y=.58*d+.25*s*(1-l),O.rotation.x=.046+.065*Math.sin(r*1.62+A)-.33*f*l,O.rotation.z=.046*s,O.position.y=.732+.004*Math.sin(r*1.6+A)});return}let h=_(D,0,-.85,0),g=b===void 0?T===`vendor`?`Oilskin`:v?.alleyCoat??ie(o,v?.gear===`pack`):`Bomber`;j=a.bind(g,h.matrixWorld,f)}else{P(D,s,0,.225,0,.465,.54,.36);let e=ne&&b===void 0;if(P(D,s,0,e?-.025:.042,0,.528,e?.39:.235,.395),F(D,s,0,.46,0,.52,.215,.32),I(D,1384235,0,.16,.172,.025,.6,.022),P(D,f,0,.543,.018,.329,.099,.32),I(D,f,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(v||b!==void 0)&&!p){let e=[3086617,5977384,2104866,0x9b7553][te%4];F(O,e,0,.015,-.004,.28,.341,.291),ne&&F(O,e,0,-.049,-.147,.177,.244,.184),F(O,f,0,.121,.022,.305,.17,.32),v?.gear===`cap`||b===0||b===4?I(O,f,0,.086,.173,.255,.023,.208):P(O,f,0,.085,.021,.314,.067,.341)}else F(O,s,0,.026,-.024,.321,.379,.367);F(O,1054755,0,.016,.09,.26,.292,.216),F(O,re,0,.007,.123,.186,.22,.173),F(O,re,0,-.006,.21,.043,.045,.04),p&&F(O,s,0,.105,.109,.271,.114,.293);for(let e of[-1,1])F(O,2103592,e*.043,.015,.202,.025,.015,.014),I(D,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24}if(b!==void 0){fe.push(un(b,{root:E,body:D,head:O,skin:re,coat:s,accent:f,cloth:P,round:F,box:I}));return}let M=_(D,-.22,.457,.01);if(ae(M,s,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,ae(M,s,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,F(M,L,-.064,-.558,.121,.09,.148,.107),F(M,L,-.036,-.548,.168,.046,.073,.059),T===`vendor`)I(D,0xeee1be,0,.17,.189,.35,.53,.046),I(D,f,0,.315,.218,.23,.083,.021);else if(v?.gear===`pack`||!a&&v&&v.gear!==`cap`){for(let e of[-1,1])I(D,L,.143*e,.398,-.014,.043,.204,.308).rotation.z=e*.12,I(D,L,.159*e,.248,.107,.046,.133,.077).rotation.x=.24,I(D,0x997955,.154*e,.305,.149,.051,.024,.014);I(D,L,0,.215,-.205,.357,.419,.178),F(D,s,0,.325,-.236,.373,.292,.216),I(D,f,0,.134,-.302,.307,.19,.09),I(D,L,0,.18,-.35,.289,.017,.009),I(D,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else if(!a||T===`flowers`||te%3==0&&!C){if(a){let e=_(M,.253,-1.305,.055);a.bind(`Canvas bag`,e.matrixWorld,new y(ne?0xedc69f:9480890))}else{for(let e of[-.087,.087])I(M,f,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;I(M,ne?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),I(M,f,-.151,-.856,.124,.009,.044,.268)}if(T===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;I(M,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,F(M,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let N=_(D,.154,.297,.285),ce=_(D,.218,.456,0),z;if(p){if(ae(D,s,.247,.3,.025,.151,.33,.155).rotation.z=.14,ae(D,s,.218,.224,.163,.125,.306,.135).rotation.set(.99,0,.35),F(D,2238767,.154,.297,.285,.093,.124,.095),a){for(let e=0;e<4;e++)F(N,3159610,.009,.03-.021*e,.038,.057,.026,.033);F(N,4405298,-.037,.004,.012,.032,.067,.033).rotation.x=.45}F(N,5724243,-.03,.03,.02,.051,.053,.085).rotation.x=-.4,P(N,L,0,-.017,0,.049,.238,.049),P(N,8032668,0,.091,0,.061,.023,.061),P(N,6190211,0,.868,0,.057,.088,.057),(v?.alleyCoat?se:oe)(N,p,0,.91,0,1,1,1),le(N,p,0,.4645,0,1,1,1),F(N,3691880,0,.932,0,.056,.06,.056)}else if(ae(ce,s,.026,-.143,0,.146,.319,.155),z=_(ce,.026,-.283,0),z.rotation.x=C?-1.03:-.42,ae(z,s,0,-.134,0,.127,.291,.133),F(z,C?re:L,0,-.292,0,.094,.14,.104),F(z,C?re:L,-.032,-.282,.046,.047,.075,.051),C){let e=_(z,-.028,-.295,.06);e.rotation.x=2.35,I(e,1054755,0,0,0,.121,.216,.025),I(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),I(e,2713223,0,.033,-.021,.099,.105,.006),F(e,2242387,.031,.072,.014,.035,.035,.016)}let pe=[-1,1].map(e=>{let t=_(D,e*.105,0,0);P(t,R,0,-.192,0,.158,.427,.173);let n=_(t,0,-.394,0);P(n,R,0,-.168,0,.128,.353,.135),P(n,L,0,-.3,0,.147,.207,.15);let r=_(n,0,-.358,0);return F(r,L,0,-.026,.05,.147,.142,.288),I(r,1647917,0,-.079,.053,.144,.035,.248),{side:e,hip:t,knee:n,foot:r}});fe.push((r,a,s)=>{let c=S?.(r),l=r*.4+A,u=g*Math.sin(l),d=c?.pace??(g?Math.cos(l):0),f=Math.abs(d),p=2*Math.PI*(c?.travel??u)/(1.25*o)+A,m=Math.sin(p)*d;j&&(j.stride=m);let h=Math.sin(r*1.58+A),_=c?.x??e,y=c?.z??n+u;if(E.rotation.y=c?.yaw??(g?Math.PI*(1-x.smoothstep(d,-.34,.34)):i),v?.queue?E.position.set(e,0,n):T?Yt(E.position,s,e,n,T):v&&Number.isFinite(de)?on(E.position,s,_,y,de):E.position.set(_,0,y),D.position.y=.85-.047*m**2+h*.004,D.rotation.z=.023*m,D.rotation.y=.07*m,O.rotation.y=.22*Math.sin(r*.82+A),O.rotation.x=.065+.048*h,ce.rotation.x=.31*m-.06,T&&z){let e=Math.sin(r*(.89+te%5*.087)+A),t=x.smoothstep(e,-.12,.94),n=T===`choose`;D.rotation.y=.14*e,O.rotation.x=n?.27+t*.18:.08+.09*Math.sin(r*2.4+A),ce.rotation.x=n?-.16-.64*t:-.25-.35*t,z.rotation.x=n?-.78:-.85-t*1.04}if(v?.queue){let e=x.smoothstep(Math.sin(.72*r+A),-.05,.94);D.rotation.y=.12*h,O.rotation.y-=.3*e,C&&z&&(O.rotation.x+=.37*e,ce.rotation.x=-.26-.37*e,z.rotation.x=-1.02-.62*e)}if(v?.watch){let e=a-.085*Math.sin(A),n=x.smoothstep(e,.14,.91)*(1-x.smoothstep(e,2.43,3.81)),r=x.clamp(e-1,0,1),o=Math.atan2(t.x-E.position.x,t.z-E.position.z)-i,s=Math.atan2(Math.sin(o),Math.cos(o)),c=4*r*(1-r);D.rotation.y+=n*s*.48,O.rotation.y=x.lerp(O.rotation.y,s*.52,n),O.rotation.x-=c*.29,D.rotation.x=.03*h-.07*c,C&&(ce.rotation.x=-.66-n*(.87+.24*c)-.05*h)}N.rotation.z=.07+.033*h,N.rotation.x=.06+.02*m,M.rotation.x=-.28*m+.065*Math.cos(l);for(let{side:e,hip:t,knee:n,foot:r}of pe){let i=Math.max(0,Math.cos(p)*e)*f;t.rotation.x=-e*(.095*(1-f)+m*.358)-i*.34,n.rotation.x=.098+i*.66,r.rotation.x=-t.rotation.x-n.rotation.x+.22*i}})}function pe(){z(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),z(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),z(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),z(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),z(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),z(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),z(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),z(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),z(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36);for(let e of qt.slice(0,2))z(e.x,e.z,e.yaw,e.height,e.coat,e.accent,0,0,e);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;z(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}k=fe.length;for(let e of[{x:-3.05,z:-2.56,yaw:.41,coat:8664873,accent:0xe8ad56,height:.99,gear:`cap`},{x:-3.36,z:-3.68,yaw:.36,coat:2909292,accent:0xb55c40,height:1.06,gear:`pack`},{x:3.04,z:-2.34,yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`}]){let t={...e,x:B+e.x,z:Ae+e.z};z(t.x,t.z,t.yaw,e.height,e.coat,e.accent,0,0,t)}dn.forEach((e,t)=>z(B-e,Ae-fn,0,1,pn[t],mn[t],0,0,void 0,t))}n||pe(),ee=!n;for(let e of n??[...sn,...qt.slice(2)]){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;z(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let me=Bt(i,m),he=-1,ge=new E;function _e(e,t,n,i=n){let o=n?.position??new E(0,1.62,12);n&&D.setFromProjectionMatrix(O.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let s=Math.hypot(o.x-ge.x,o.z-ge.z);de=he<0||e<he||s>1?1/0:Math.max(1.75*(e-he),s),ge.copy(o),he=e;for(let n of fe)n(e,t,o);h.length===2&&de&&an(h[0],h[1],o),v.makeEmpty();for(let e of w)v.expandByPoint(e.position);let c=!n||!w.length||D.intersectsBox(v.expandByVector(b));r.updateMatrixWorld(),a?.update(e,i),me();for(let e of ne)e(c)}return _e(0,0),_e}var Tn=e((()=>{Ht(),F(),Gt(),Jt(),cn(),hn(),Ne(),k(),Cn(),nn()}));export{Re as $,ut as A,mt as B,Ct as C,V as D,dt as E,vt as F,nt as G,K as H,H as I,Ze as J,Xe as K,lt as L,ot as M,G as N,q as O,J as P,We as Q,_t as R,St as S,ft as T,U,ht as V,rt as W,ze as X,Be as Y,Ye as Z,Rt as _,be as _t,ln as a,Ne as at,Ft as b,Xt as c,De as ct,Jt as d,ye as dt,Ge as et,Kt as f,we as ft,zt as g,Se as gt,Ut as h,ve as ht,vn as i,je as it,Y as j,W as k,nn as l,he as lt,Gt as m,ge as mt,Tn as n,ke as nt,hn as o,B as ot,Wt as p,_e as pt,$e as q,Cn as r,Ee as rt,dn as s,Ae as st,wn as t,Ue as tt,Zt as u,z as ut,Ht as v,Ce as vt,At as w,It as x,Lt as y,xe as yt,gt as z};