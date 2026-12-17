import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{n as t,t as n}from"./noise-9lf8yUU9.js";import{C as r,Et as i,L as a,Rt as o,Wt as s,Yt as c,b as l,ct as u,h as d,j as f,l as p,lt as m,r as h}from"./three-BBSJ8Kjo.js";import{d as g,p as _}from"./entrance-B5YnoIdS.js";import{o as ee,s as te}from"./tower-lots-DnUR5RMA.js";function ne(e,t,n,r,i){let a=[...t].map(e=>v[e]),o=a.reduce((e,[t])=>e+t+6,-6);e.save(),e.scale(Math.min(r/o,i/50),i/70),e.translate(-o/2,-35),e.fillStyle=n;for(let[t,n]of a)n&&e.fill(new Path2D(n),`evenodd`),e.translate(t+6,0);e.restore()}var v,y,re=e((()=>{v={" ":[26,``],B:[67,`M0 0H37Q59 0 59 17Q59 28 45 32Q65 35 65 49Q65 70 37 70H0L6 64V7ZM22 7V29Q44 30 43 17Q42 6 22 7ZM22 36V62Q48 65 48 49Q48 35 22 36Z`],W:[96,`M0 0H28L23 6L35 48L44 20L36 0H63L58 6L70 49L83 6L77 0H96L91 7L72 70H61L48 33L36 70H25L5 6Z`],M:[87,`M0 70L6 62V8L0 0H24L44 45L63 0H87L80 8V62L87 70H58L64 62V18L41 71L16 18V62L22 70Z`],A:[72,`M0 70Q11 58 30 8L24 0H50L46 6Q59 48 72 70H46L51 64L46 48Q26 47 18 59L17 65L22 70ZM24 45Q33 39 43 39L35 15Z`],C:[62,`M60 21Q52 7 39 7Q16 8 17 36Q18 63 40 63Q53 63 62 49L56 68Q22 78 7 55Q-6 33 11 12Q23 -3 44 1L59 0Z`],D:[73,`M1 70L7 64V8L0 1L32 0Q71 0 71 34Q71 70 33 70ZM23 62Q55 66 55 35Q55 5 23 7Z`],E:[58,`M0 0H54L57 17Q47 6 22 8V31L48 25V43Q41 36 22 39V62Q43 66 58 50L54 70H0L6 63V7Z`],F:[58,`M0 0H54L57 18Q48 6 22 8V31L48 25V44Q41 36 22 39V62L30 70H0L6 63V7Z`],H:[72,`M0 0H28L22 7V33L50 26V7L44 0H72L66 7V63L72 70H44L50 63V35L22 42V63L28 70H0L6 63V7Z`],G:[69,`M62 22Q49 3 33 8Q15 13 17 39Q19 66 48 63V44L31 35H69L63 42V67Q17 81 5 51Q-8 18 21 4Q32 -1 46 1L61 0Z`],I:[30,`M0 0H30L23 8V62L30 70H0L7 62V8Z`],J:[49,`M11 0H48L41 7V48Q41 75 4 70L0 51Q24 76 25 46V7Z`],K:[73,`M0 0H30L22 8V32L49 7L44 0H72L37 32L72 70H48L22 40V62L29 70H0L6 63V7Z`],L:[57,`M0 0H29L22 8V62Q40 64 57 49L53 70H0L6 63V7Z`],N:[71,`M0 0H23L55 45V7L48 0H71L65 8V70H54L16 18V62L23 70H0L6 62V7Z`],O:[71,`M1 36Q1 0 36 0Q70 0 70 34Q70 70 35 70Q1 70 1 36ZM17 36Q18 65 36 63Q56 62 54 32Q53 6 35 7Q16 8 17 36Z`],P:[62,`M0 0H35Q60 0 60 20Q60 41 22 44V63L29 70H0L6 63V7ZM22 7V36Q45 34 44 19Q44 5 22 7Z`],R:[70,`M0 0H36Q60 0 60 18Q60 31 41 37Q58 44 60 56L70 70H50Q47 53 22 42V63L29 70H0L6 63V7ZM22 7V35Q45 33 44 18Q44 5 22 7Z`],S:[62,`M55 0L58 20Q47 6 33 7Q9 9 23 21L48 31Q66 39 58 56Q49 74 20 69L4 70L1 48Q11 62 28 62Q51 63 43 49Q41 46 19 38Q0 31 4 15Q9 -2 35 1Z`],T:[67,`M3 0H63L67 18Q55 7 41 8V61L49 70H17L25 61V8Q12 7 0 18Z`]},y=e=>[...e].every(e=>Object.hasOwn(v,e))}));function ie(e,t,n,r,i,a,o=i){e.strokeStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(r,i),e.lineTo(a,o),e.stroke()}function ae(e,t,n,r,i){e.fillStyle=t,e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.fill()}function oe(e,t,n,r){e.save(),e.beginPath(),e.rect(0,0,t,n),e.clip(),e.shadowBlur=0,e.shadowColor=`transparent`,e.lineCap=`round`,e.lineJoin=`round`,r(),e.restore()}function se(e,t,n,r,i){let a=t.length*6-1;e.scale(Math.min(n/a,r*.18),r/7),e.beginPath();let o=-a/2;for(let n of t.toUpperCase()){if(n!==` `){let t=b[n];for(let n=0;n<7;n++)for(let r=0;r<5;r++)t[n]&16>>r&&e.rect(o+r,n-3.5,1,.96)}o+=6}e.fillStyle=i,e.fill()}function ce(e,t,n,r,i){let a=e=>e===`I`?5:e===` `?6:12,o=t.toUpperCase(),s=[...o].reduce((e,t)=>e+a(t),0)-4;e.scale(Math.min(n/(s+1.3),r*.108),r/11.3);let c=-s/2;e.strokeStyle=i,e.lineWidth=1.32,e.beginPath();for(let t of o){if(t!==` `)for(let n of pe[t]){let r=c-(t===`I`?3.5:0);e.moveTo(r+n[0],n[1]-5);for(let t=2;t<n.length;t+=2)e.lineTo(r+n[t],n[t+1]-5)}c+=a(t)}e.stroke()}function le(e,t,n,r,i,a,o,s,c=0){if(e.save(),e.translate(i,a),n!==`cut`||y(t)&&typeof Path2D<`u`||(n=`carved`),n===`arcade`&&/[^A-Z ]/i.test(t)&&(n=`press`),n===`tube`&&/[^A-Z &]/i.test(t)&&(n=`glass`),n===`tube`)ce(e,t,o,s,r);else if(n===`arcade`)se(e,t,o,s,r);else if(n===`cut`)ne(e,t,r,o,s);else{let[i,a]=fe[n];e.textAlign=`center`,e.textBaseline=`alphabetic`,e.font=i,e.letterSpacing=a+`px`;let l=e.measureText(t),u=l.actualBoundingBoxLeft??l.width/2,d=l.actualBoundingBoxRight??l.width/2,f=l.actualBoundingBoxAscent??72,p=l.actualBoundingBoxDescent??0,m=s/Math.max(1,f+p+c);e.scale(Math.min(m*1.45,o/Math.max(1,u+d+c)),m),e.translate((u-d)/2,(f-p)/2),c>0&&(e.lineWidth=c,e.strokeStyle=r,e.strokeText(t,0,0)),e.fillStyle=r,e.fillText(t,0,0)}e.restore()}var ue,de,fe,b,pe,me=e((()=>{re(),ue=`#fff1cd`,de=`#d6fff2`,fe={carved:[`900 100px Georgia,serif`,3],script:[`italic bold 100px "Times New Roman",serif`,0],print:[`bold 100px "Courier New",monospace`,1],press:[`bold 100px "Arial Black",Arial,sans-serif`,2],glass:[`100px "Trebuchet MS",sans-serif`,15],race:[`italic 900 100px Arial,sans-serif`,0],rail:[`bold 100px "Arial Narrow",Arial,sans-serif`,9],book:[`100px Palatino,"Palatino Linotype",Georgia,serif`,2],club:[`100px "Times New Roman",serif`,8],groove:[`bold 100px "Trebuchet MS",sans-serif`,-2]},b={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[15,16,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],J:[31,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31]},pe={"&":[[8,10,1,3,1,1,2,0,4,0,5,1,5,3,0,7,0,9,1,10,4,10,8,5]],A:[[0,10,0,3,3,0,5,0,8,3,8,10],[0,6,8,6]],B:[[0,10,0,0,6,0,8,2,8,3,6,5,1,5],[6,5,8,7,8,8,6,10,0,10]],C:[[8,1,7,0,2,0,0,2,0,8,2,10,7,10,8,9]],D:[[0,10,0,0,5,0,8,3,8,7,5,10,0,10]],E:[[8,0,0,0,0,10,8,10],[0,5,6,5]],F:[[8,0,0,0,0,10],[0,5,6,5]],G:[[8,1,7,0,2,0,0,2,0,8,2,10,7,10,8,9,8,5,5,5]],H:[[0,0,0,10],[8,0,8,10],[0,5,8,5]],I:[[4,0,4,10]],J:[[8,0,8,8,6,10,2,10,0,8,0,7]],K:[[0,0,0,10],[8,0,1,5,8,10]],L:[[0,0,0,10,8,10]],M:[[0,10,0,0,4,5,8,0,8,10]],N:[[0,10,0,0,8,10,8,0]],O:[[2,0,6,0,8,2,8,8,6,10,2,10,0,8,0,2,2,0]],P:[[0,10,0,0,6,0,8,2,8,4,6,6,1,6]],Q:[[2,0,6,0,8,2,8,8,6,10,2,10,0,8,0,2,2,0],[5,7,9,11]],R:[[0,10,0,0,6,0,8,2,8,4,6,6,1,6],[4,6,8,10]],S:[[8,0,2,0,0,2,0,3,2,5,6,5,8,7,8,8,6,10,0,10]],T:[[0,0,8,0],[4,0,4,10]],U:[[0,0,0,8,2,10,6,10,8,8,8,0]],V:[[0,0,4,10,8,0]],W:[[0,0,0,10,4,6,8,10,8,0]],X:[[0,0,8,10],[8,0,0,10]],Y:[[0,0,4,5,8,0],[4,5,4,10]],Z:[[0,0,8,0,0,10,8,10]]}})),he,ge=e((()=>{he=`uniform float uGlow;
#ifdef RAIN_POOLS
uniform vec4 lampCenter[RAIN_POOLS];
uniform vec3 lampColor[RAIN_POOLS],lampRadius[RAIN_POOLS];
#endif

// Per drop, using the same sources and exposure as the mist. A large
// streak crossing a shoplight takes its colour from the shop, even if
// the wall visible through the rain is dark.
vec4 wetLight(vec3 pos,vec3 sky,float brightness,vec3 flash){
  vec3 color=sky;
  #ifdef RAIN_POOLS
    vec3 light=vec3(0.);
    for(int i=0;i<RAIN_POOLS;i++){
      vec3 d=(pos-lampCenter[i].xyz)*lampRadius[i];
      float weight=max(0.,1.-.45*dot(d,d));
      light+=lampColor[i]*lampCenter[i].w*weight*weight;
    }
    float peak=max(light.r,max(light.g,light.b));
    color=sky*(.85-.68*smoothstep(.003,.132,peak))+light*8.;
  #endif
  return vec4(mix(color,flash,min(1.,uGlow*1.2)),brightness*(1.+.86*uGlow));
}
`}));function x(){return C.clone()}function S(e){for(let t of[`normal`,`color`,`room`]){let n=e.getAttribute(t);if(!n)continue;let{array:i,itemSize:a}=n,o=new f(i.length,a);for(let e=0;e<i.length;e++)o.array[e]=r.toHalfFloat(i[e]);e.setAttribute(t,o)}}var C,w=e((()=>{h(),n(),C=t()})),_e,ve=e((()=>{_e=`varying vec3 surfacePoint;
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
`}));function ye(e,t,n=1){let r=x(),i={timber:1,metal:0,concrete:-1,brick:2,stone:3}[t];e.addEventListener(`dispose`,()=>r.dispose()),e.customProgramCacheKey=()=>`weathered stock`,e.onBeforeCompile=e=>{e.uniforms.grain={value:r},e.uniforms.surfaceKind={value:i},e.uniforms.strength={value:n},e.vertexShader=`varying vec3 surfacePoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
        vec3 tilePoint=transformed;
        vec3 tileNormal=normal;
        #ifdef USE_INSTANCING
          tilePoint=(instanceMatrix*vec4(transformed,1.)).xyz;
          tileNormal=normalize(mat3(instanceMatrix)*normal);
        #endif
        vec2 side=abs(tileNormal.x)>.66 ? tilePoint.zy : tilePoint.xy;
        surfacePoint=vec3(abs(tileNormal.y)>.7 ? tilePoint.xz : side, tilePoint.y);
        #include <project_vertex>`),e.fragmentShader=_e+`
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        diffuseColor.rgb=weathered(diffuseColor.rgb);`)}}var be=e((()=>{w(),ve()})),xe,Se=e((()=>{xe=`uniform sampler2D grain;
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
`}));function Ce(e,t){let n=[],r=[];function i(e,t,i){let a=we();i(a);let{wood:o,metal:s,brick:c,light:l,ceramic:u,paint:d,pane:f}=a;for(let[i,a]of[o,s,c,l,u,d,f].entries()){let o=a.geometry(),s=o.getAttribute(`position`);if(!s.count)continue;let c=new Float32Array(s.count*4);for(let e=0;e<s.count;e++)c[e*4]=s.getX(e),c[e*4+1]=s.getY(e),c[e*4+2]=s.getZ(e),c[e*4+3]=i+.125+.75*t;o.setAttribute(`room`,new p(c,4)),o.applyMatrix4(e),(a===f?r:n).push(o)}}function a(e,t,n,r,a,o){i(new u().makeRotationY(r).setPosition(e,t,n),a,o)}function s(){let i=x();for(let a of[n,r]){if(!a.length)continue;let n=a===r,s=new o({vertexColors:!0,uniforms:{grain:{value:i}},defines:n?{WINDOW:1}:{},transparent:n,depthWrite:!n,vertexShader:Te,fragmentShader:xe}),c=te(a);a.length=0,S(c);let l=new m(c,s);l.name=t+(n?` · rain glass`:` · shop fittings`),n&&(l.renderOrder=3),e.add(l)}}return{fit:i,bay:a,finish:s}}function we(){let e=new g,t=new g,n=new g,r=new g,i=new g,a=new g,o=new g;function s(e,t,n,r,i,a=0,s=3692136){o.shape(Ee,s,e,t,n,r,i,1,0,a)}function c(e,n,i,a,o=j,s=P,c=3.1){t.box(T,e,(n+c)/2,i,.016,c-n,.016),t.shape(L,o,e,n+.36*a,i,a,a*.7,a),t.shape(R,M,e,n,i,a*1.04,a*.08,a*1.04),r.shape(R,s,e,n-.045*a,i,a*.97,a*.06,a*.97),r.shape(z,s,e,n-.12*a,i,a*.31,a*.36,a*.31)}function l(t,n,r,i,a,o,s=.065){for(let c of[-1,1])e.box(o,t+c*(i-s)/2,n,r,s,a,.106),e.box(o,t,n+c*(a-s)/2,r,i-2*s,s,.106)}function u(n,r,i,a,o,c=1){e.box(o,n,.222,r,i,.44,.108),l(n,a/2,r,i,a,o,.103),s(n,(a+.32)/2,r-.036,i-.16,a-.49),t.box(M,n,.439,r+.064,i-.18,.028,.051),t.box(j,n,1.24,r,i-.17,.088,.078);for(let e of[.96,1.51])t.box(M,n+c*(i/2-.155),e,r+.063,.036,.04,.13);t.box(M,n+c*(i/2-.155),1.235,r+.12,.04,.59,.04),t.box(N,n,.025,r+.02,i+.07,.05,.32)}return{wood:e,metal:t,brick:n,light:r,ceramic:i,paint:a,pane:o,window:s,pendant:c,panel:l,door:u}}var Te,T,E,D,O,k,A,j,M,N,P,F,I,Ee,L,R,z,B,V,De=e((()=>{h(),ee(),_(),w(),Se(),Te=`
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
}`,T=1513756,E=2107698,D=2444622,O=6306088,k=0x9d522c,A=0xcc8952,j=9655606,M=0xd8a461,N=8623520,P=0xf6d59c,F=0xffaa52,I=0xa1e0dd,Ee=new i,L=new l(.24,1,1,12,1,!0),R=new l(1,1,1,10),z=new s(1,8,5),B=new c(1,.088,4,18),V=Math.PI/2}));function Oe(e,t){return t<4.4&&e<G(t)?-2.15*W(t):0}function ke(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function Ae(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,G(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=ke(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var je,H,Me,Ne,Pe,U,Fe,W,G,Ie=e((()=>{je=2.15,H=4.4,Me=-6.1,Ne=-6.74,Pe=-5.08,U=-3.59,Fe=[[-26.52,7.06,-1],[-32.43,6.39,1],[-34.91,8.255,-1],[-37.975,3.698,1]],W=e=>Math.max(0,Math.min(1,(H-e)/10.5)),G=e=>U+-1.4900000000000002*W(e)}));function Le({wood:e,metal:t,paint:n},r,i,a,o,s){let c=o===`garden`,l=o===`orchids`,u=c?4948282:l?0xffcdde:o===`flowers`?0xff9b26:0xfd668a;for(let o of[-1,0,1]){let d=r+o*.45,f=.24+(s+o+3)%3*.084;t.shape(Q,l?P:o?D:j,d,i+f/2,a,.168,f,.168),t.shape(R,M,d,i+f-.027,a,.174,.028,.174);for(let t=0;t<(l?3:7);t++){let r=(t-3)*.16+(l?.37:0),s=(c||l?.62:.43)+Math.sin(t*6.53+o*1.7)*.122,p=-s*Math.sin(r),m=s*Math.cos(r),h=i+f-.033,g=a+Math.cos(t*2.515)*.088;if(e.box(Ve,d+p*.5,h+m*.5,g,.019,s,.018,r),n.shape(Z,t%2?6066509:2576693,d+p*.7-.046,h+m*.67,g,.055,c?.234:.11,.063,r+.69),c)continue;let _=l?.072:.095;for(let e=0;e<(l?3:1);e++){let r=d+p+e*.065;n.shape(Z,t%3==2?P:u,r,h+m-e*.05,g,_,_*.94,_*.9,.4),n.shape(Z,F,r,h+m-e*.05,g+_*.72,_*.47,_*.39,_*.32)}}}}function Re({wood:e,paint:t,metal:n,light:r},i,a,o,s){if(s)for(let n of[-1,0,1]){let s=i+n*.51;e.box(O,s,a+.142,o,.44,.279,.44);for(let e=0;e<5;e++)t.box(Y[(e+n+3)%7],s,a+.26,o-.147+e*.064,.37,.365,.037,-.036*e,.15);t.shape(X,T,s,a+.338,o+.155,.084,.084,1),r.box(P,s,a+.196,o+.229,.176,.071,.012)}e.box(E,i,a+(s?.483:.042),o,1.409,.084,.299);let c=a+(s?.87:.44);for(let e of[-1,1]){let a=i+e*.335;n.box(M,a,c-.153,o-.122,.04,.403,.093),t.box(e===1?J:q,a-.076,c,o-.082,.528,.617,.048,.11*e),t.shape(X,T,a,c,o,.313,.313,1),n.shape(B,N,a,c,o+.014,.262,.262,.082),r.shape(X,e<0?F:I,a,c,o+.022,.091,.091,1),n.shape(X,E,a,c,o+.028,.018,.018,1)}}function ze({wood:e,paint:t,metal:n},r,i,a,o){for(let t of[-1,1])e.box(O,r+t*.719,i+.47,a,.06,.94,.422);for(let s=0;s<3;s++){let c=i+.381*s;if(e.box(A,r,c+.028,a,1.43,.056,.399),s===2)for(let e of[-1,0,1]){let i=r+.397*e;t.box(Y[(e+3+o)%7],i,c+.233,a,.256,.36,.06,0,-.23),n.box(P,i,c+.301,a+.022,.175,.033,.013,0,-.23),n.box(M,i,c+.253,a+.032,.111,.012,.013,0,-.23),t.shape(X,E,i,c+.175,a+.049,.065,.065,1,0,-.23)}else for(let e=0;e<16;e++){let i=.209+(e*7+s*3+o)%5*.027,l=r-.628+.082*e,u=a+e%5*.011;t.box(Y[(e*5+s+o)%7],l,c+.057+i/2,u,.076,i,.247,e===15?-.092:0),n.box(e%3?P:$,l,c+.014+i,u+.126,.066,.02,.011)}}}function Be(e,t,n,r,i,a){let{wood:o,metal:s,paint:c,light:l}=e;switch(t){case`books`:case`press`:case`maps`:for(let e=-1;e<=1;e++){let t=n+e*.462,u=5+(e+1)*2;for(let n=0;n<u;n++){let s=.017*Math.cos(n*8);o.box(Y[(n+e+a+2)%7],t+s,r+n*.059+.03,i,.357,.058,.276),c.box(P,t+s,r+n*.059+.03,i+.126,.337,.031,.035)}e===0&&(s.box(j,t,r+.821,i,.069,.922,.17),c.box(J,t,r+.873,i+.071,.403,.579,.071),l.shape(X,F,t,r+.916,i+.112,.136,.136,1),l.box(P,t,r+.691,i+.115,.281,.031,.018))}return;case`coffee`:case`milk`:for(let e=-1;e<2;e++){let a=n+e*.427;s.shape(R,e===0?j:D,a,r+.231,i,.14,.462,.14),s.shape(Q,t===`milk`?[P,q,I][e+1]:O,a,r+.63,i,.183,.353,.183),s.shape(R,M,a,r+.826,i,.191,.044,.191),s.shape(R,N,a,r+.381,i+.104,.041,.201,.041,0,V),c.shape(Q,P,a,r+.091,i+.268,.094,.182,.094)}return;case`tea`:case`wine`:case`spice`:case`spirits`:for(let e of[-1,0,1]){let t=n+.448*e,a=e?.36:.57;o.box(O,t,r+a/2,i,.422,a,.386),s.box(M,t,r+a,i,.432,.048,.41),s.shape(z,e?j:M,t,r+a+.197,i,.188,.183,.17),s.shape(R,E,t,r+a+.363,i,.083,.086,.081),s.shape(B,M,t,r+a+.278,i,.182,.238,.136)}return;case`vinyl`:return K(e,`hifi`,n,r,i,a);case`hifi`:case`jazz`:return Re(e,n,r,i,!1);case`bread`:case`fruit`:s.box(D,n-.272,r+.128,i,.656,.234,.392),s.shape(R,j,n-.272,r+.522,i,.318,.199,.318,0,V),c.shape(X,P,n-.272,r+.522,i+.105,.268,.268,1),c.box(q,n-.219,r+.614,i+.125,.025,.223,.029,-.55),s.box(N,n-.272,r+.88,i,.715,.085,.442);for(let e=0;e<3;e++)c.box(e===1?P:A,n+.383,r+.113+e*.229,i,.434,.222,.353);break;case`glass`:case`optics`:case`gear`:case`fashion`:for(let e of[-1,0,1]){let t=n+.456*e,a=e?.42:.76;s.box(E,t,r+a/2,i,.384,a,.364),l.box(I,t,r+a,i,.413,.033,.403);for(let e=0;e<3;e++)s.shape(B,e===1?M:N,t,r+a+.227,i,.213,.213,.233,0,e*.73);c.shape(Z,e?j:I,t,r+a+.228,i,.105,.196,.098)}return;case`hotel`:for(let e=0;e<3;e++){let t=n+.079*e;o.box(e%2?O:k,t,r+.131+.277*e,i,1.066-.122*e,.272,.445);for(let n of[-1,1])s.box(j,t+n*.238,r+.131+.277*e,i,.04,.278,.46);s.box(M,t,r+.144+.277*e,i+.249,.167,.048,.046)}for(let e of[-1,1])s.box(M,n+.633*e,r+.579,i,.048,1.158,.047);s.box(M,n,r+1.15,i,1.31,.045,.047);return;case`garden`:case`orchids`:case`flowers`:case`flora`:return Le(e,n,r,i,t===`garden`?`orchids`:`garden`,a);default:K(e,t,n,r,i,a)}}function K(e,t,n,r,i,a=0){let{metal:o,wood:s,paint:c,light:l}=e;switch(t){case`books`:return ze(e,n,r,i,a);case`flora`:case`flowers`:case`garden`:case`orchids`:return Le(e,n,r,i,t,a);case`vinyl`:return Re(e,n,r,i,a%2==1);case`jazz`:case`hifi`:for(let e of[-1,1]){let t=n+e*.485;s.box(k,t,r+.522,i,.509,1.044,.462),o.box(T,t,r+.52,i+.236,.454,.978,.036);for(let[e,n]of[[.167,.315],[.074,.749]])o.shape(X,E,t,r+n,i+.257,e,e,1),o.shape(B,M,t,r+n,i+.262,e,e,e),o.shape(z,j,t,r+n,i+.277,e*.43,e*.43,e*.25)}o.box(N,n,r+.17,i,.417,.338,.396);for(let e of[-1,1])l.box(F,n+e*.094,r+.227,i+.203,.14,.08,.017);break;case`gear`:case`fashion`:for(let e of[-1,1]){let t=n+e*.34,a=e>0?D:J;o.box(M,t,r+.75,i,.045,1.49,.044),c.shape(Q,a,t,r+.819,i,.279,.675,.146,0,Math.PI);for(let e of[-1,1])c.shape(R,a,t+e*.237,r+.819,i,.084,.686,.089,.232*e);c.shape(R,E,t,r+1.201,i,.14,.128,.108),l.box(I,t,r+1,i+.147,.307,.022,.022),o.box(M,t,r+.843,i+.152,.011,.629,.017)}break;case`maps`:case`press`:for(let e of[-1,1]){let t=n+e*.51;o.box(D,t,r+.32,i,.116,.62,.46),o.box(M,t,r+.711,i-.31,.034,1.42,.044),c.box(P,n+e*.273,r+1.03,i-.302,.458,.653,.023,e*.063),c.shape(X,e>0?q:J,n+e*.273,r+1.102,i-.28,.152,.152,1);for(let t=0;t<3;t++)c.box(E,n+e*.272,r+.928-t*.06,i-.267,.273,.022,.029)}for(let e of[.27,.55])o.shape(R,e>.4?N:j,n,r+e,i,.136,1.37,.136,V);o.shape(B,M,n-.459,r+.354,i+.29,.281,.281,.33);break;case`coffee`:case`milk`:o.box(t===`coffee`?j:q,n,r+.44,i,1.257,.815,.418),o.box(N,n,r+.47,i+.185,1.141,.52,.11),o.box(T,n,r+.337,i+.253,.992,.341,.067);for(let e of[-1,0,1]){let a=n+e*.338;o.shape(R,T,a,r+.547,i+.289,.066,.086,.088),o.shape(X,P,a,r+.715,i+.243,.056,.056,1),o.box(M,a+.052,r+.517,i+.323,.178,.022,.062),c.shape(Q,P,a,r+.244,i+.347,.078,.143,.078),c.box(N,a,r+.158,i+.261,.276,.03,.343),c.shape(Q,t===`coffee`?P:I,a,r+.927,i,.091,.154,.091)}break;case`bread`:case`fruit`:case`catch`:for(let e=0;e<2;e++){let a=r+e*.413;s.box(k,n,a+.116,i,1.45,.173,.51);for(let e of[-1,1])s.box(A,n+e*.694,a+.221,i,.061,.442,.563);for(let e=0;e<6;e++){let r=n+(e-2.5)*.209,o=t===`catch`?N:t===`bread`?0xf6a745:e%3?q:8826444;if(c.shape(z,o,r,a+.275,i,.101,.107,t===`fruit`?.102:.205,.036,-.215),t===`bread`)for(let e of[-1,1])s.box(O,r,a+.368,i+e*.059,.105,.012,.026,0,-.215)}}break;case`optics`:case`glass`:for(let e=0;e<2;e++){let a=r+.48*e;o.box(M,n,a+.033,i,1.34,.05,.371);for(let e of[-1,1])o.box(E,n+e*.64,a+.246,i,.044,.501,.062);for(let r of[-1,0,1]){let s=n+r*.398;if(t===`glass`)o.shape(R,j,s,a+.103,i,.098,.101,.098),c.shape(z,[I,q,0xe2921d][(r+1+e)%3],s,a+.283,i,.127,.173,.128),o.shape(R,M,s,a+.417,i,.048,.075,.048),l.shape(Z,P,s+.048,a+.365,i+.103,.02,.034,.017);else{o.box(N,s,a+.152,i,.037,.233,.04);for(let e of[-1,1])o.shape(B,M,s+e*.087,a+.252,i+.04,.079,.06,.098);l.box(I,s,a+.283,i+.044,.05,.019,.019)}}}break;case`hotel`:s.box(O,n,r+.51,i,1.31,1.019,.31);for(let e of[-2,-1,0,1,2])for(let t of[.21,.49,.77])s.box(T,n+e*.241,r+t,i+.151,.199,.226,.043),(e+2)*t<2&&o.box(M,n+e*.241,r+t+.006,i+.188,.043,.144,.046);break;default:{let e=t===`wine`||t===`spirits`;for(let t=0;t<2;t++){let l=r+t*.427;s.box(A,n,l+.032,i,1.442,.06,.421);for(let e of[-1,1])o.box(j,n+e*.681,l+.212,i-.128,.052,.426,.052);for(let r=-2;r<=2;r++){let s=n+r*.256,u=e?r%2?1522990:q:Y[(r+3+t+a)%7],d=e?.074:.099;o.shape(R,u,s,l+.188,i,d,.252,d),c.shape(R,P,s,l+.19,i,d+.003,.076,d+.003),o.shape(R,M,s,l+.321,i,e?.041:.103,e?.127:.029,e?.041:.103)}}}}}var q,J,Ve,Y,X,Z,Q,$,He=e((()=>{h(),De(),q=0xb93537,J=3421525,Ve=5207614,Y=[0xe0923b,1996150,0x9d3830,6768742,1782599,0xac7e53,0x9a9d74],X=new d(1,20),Z=new a(1,0),Q=new l(1,.68,1,9),$=0xb47e41}));export{B as A,ge as B,Ce as C,E as D,De as E,be as F,ue as G,oe as H,ye as I,le as J,ie as K,x as L,z as M,N,D as O,O as P,w as R,R as S,I as T,ae as U,he as V,me as W,A as _,Oe as a,j as b,Me as c,Ne as d,W as f,F as g,Fe as h,je as i,L as j,V as k,H as l,G as m,K as n,Pe as o,U as p,de as q,He as r,Ie as s,Be as t,Ae as u,T as v,M as w,k as x,P as y,S as z};