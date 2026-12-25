import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n,s as r,u as i}from"./analytics-TFV36oj8.js";import{Bt as a,Et as o,F as s,M as c,Rt as l,Zt as u,_ as d,b as f,en as p,f as m,in as h,l as g,lt as _,ot as v,r as y,u as b,ut as x}from"./three-DD_OUfAr.js";import{i as ee,r as te}from"./air-traffic-MbaV04LN.js";import{d as ne,l as re}from"./tideline-CcDqe8Cc.js";import{a as S,i as ie,r as C}from"./air-routes-CUig2QmG.js";function ae(e,{seconds:t,destination:n,zone:r}){let a=i[n].toUpperCase(),s=document.createElement(`canvas`);s.width=1024,s.height=160;let c=s.getContext(`2d`),u=new m(s);u.colorSpace=l,u.anisotropy=4;let d=new _(new o(.938,.147),new x({map:u}));d.rotation.x=-.45,d.position.set(0,.922,-1.112),e.add(d);let f=``;return(e,n,i)=>{let o=Math.max(0,Math.round(n-S)),s=Math.round(i*3.6),l=Math.min(600,Math.floor(600*e/t)),d=[o,s,l].join(`-`);if(d===f)return;f=d,c.fillStyle=`#081520`,c.fillRect(0,0,1024,160);function p(e,t,n,r,i,a=`monospace`){c.fillStyle=i,c.font=`bold `+r+`px `+a,c.fillText(e,t,n,a===`Arial`?354:216)}let m=`#ffbc60`,h=`#87eee8`,g=`#f9ead6`;c.textAlign=`center`,p(`ALT  /  M`,96,42,24,h),p(String(o).padStart(2,`0`),96,125,o>99?69:82,g),p(`KM / H`,923,42,24,h),p(String(s).padStart(2,`0`),923,125,82,g),c.fillStyle=`#284553`,c.fillRect(185,22,3,116),c.fillRect(836,22,3,116),c.textAlign=`left`,p(a,214,89,Math.min(71,562/a.length),m,`Arial`),c.textAlign=`right`,p(e<1.1&&o===ie.y?`STANDBY`:e>=t?`DOCKED`:e>t-6?`ARRIVING`:r(e),806,82,31,h),c.fillStyle=`#314756`,c.fillRect(212,117,600,6),c.fillStyle=m,c.fillRect(212,117,l,6),c.beginPath(),c.arc(212+l,120,10,0,Math.PI*2),c.fill(),u.needsUpdate=!0}}var oe=e((()=>{y(),C(),r()}));function se(e,t){let n=-Math.atan(.54/.97);function r(r,i,a,o,s,c,l,u=!1){let d=1.6+i*Math.cos(n)-a*Math.sin(n),f=1.916+i*Math.sin(n)+a*Math.cos(n);(u?t:e).box(l,r,d,f,o,s,c,0,n)}r(0,0,.006,1.584,.763,.035,w),r(0,0,.024,1.552,.737,.033,T),r(0,0,.042,1.46,.654,.027,1192510);for(let e=0;e<5;e++){let t=.234-e*.122;r(0,t,.074,1.456,.042,.067,1319723),r(0,t+.02,.111,1.44,.009,.008,8559008);for(let e of[-.513,0,.513])r(e,t-.012,.104,.023,.07,.017,728357)}for(let e of[-1,1])r(.738*e,0,.07,.013,.672,.018,9589543),r(.73*e,.131,.075,.009,.3,.015,0xffa341,!0);r(0,.357,.054,.785,.066,.072,T),r(0,.359,.094,.67,.023,.013,0xff2526,!0),r(0,-.376,.059,1.61,.051,.115,1058868),r(0,-.357,.121,1.59,.013,.012,w),e.box(T,0,1.058,2.267,.98,.22,.062);for(let n of[-1,1]){e.box(2110531,.686*n,1.03,2.276,.316,.11,.035);for(let e=0;e<5;e++)t.box(e<3?0xff411b:0xffaa49,n*(.566+e*.054),1.037,2.299,.039,.041,.012);e.box(w,.615*n,.653,2.383,.488,.025,.044),e.box(T,.614*n,.572,2.349,.535,.104,.147);for(let t=0;t<6;t++)e.box(w,(.413+t*.078)*n,.583,2.423,.011,.057,.016)}e.box(T,0,.815,2.412,.56,.085,.034),t.box(9236479,0,.811,2.432,.296,.014,.006);for(let n=-8;n<=8;n++)e.box(T,n*.096,.817,2.413,.012,.079,.011),Math.abs(n)>3&&t.box(0xffc377,n*.096-.047,.82,2.411,.062,.012,.004);e.box(1057842,0,.284,0,1.69,.158,2.6);for(let t=0;t<10;t++)e.box(2966860,0,.204,-1.08+t*.245,1.27,.048,.055);for(let n of[-1,1])e.box(T,n*.677,.21,.36,.18,.24,2.61),e.box(w,n*.674,.108,.363,.167,.098,2.546),e.box(T,n*.675,.058,.36,.135,.04,2.112),t.box(2869743,n*.773,.216,.747,.012,.017,1.377)}function ce(e,t){let n=document.createElement(`canvas`);n.width=768,n.height=384;let r=n.getContext(`2d`);r.textAlign=`center`,r.fillStyle=`#ffc154`,r.fillRect(0,0,768,176),r.fillStyle=`#101820`,r.font=`900 140px Arial`,r.fillText(`TAXI`,384,138);for(let e=0;e<4;e++)for(let t of[24,668])r.fillRect(t+e%2*38,12+e*38,38,38);r.translate(0,192),r.fillStyle=`#0b1922`,r.fillRect(0,-16,768,208),r.fillStyle=`#ffddac`,r.font=`900 84px Arial`,r.fillText(`ELLIOTT AIR`,289,113,499),r.fillStyle=`#ffb535`,r.fillRect(559,12,189,138),r.font=`900 133px Arial`,r.fillStyle=`#101c25`,r.fillText(t,652,129);let i=[],a=[],o=[];function s(e,t,n,r,s,c,l=!1){let u=i.length/3;for(let o of[-1,1])for(let u of[-1,1])i.push(e+(c?0:u*r/2),t+o*s/2,n-c*u*r/2),a.push(.5+u*.491,(l?.77:.29)+o*.21);o.push(u,u+1,u+2,u+2,u+1,u+3)}s(0,1.058,2.303,.901,.19,0);for(let e of[-1,1])s(.145*e,2.31,1.265,.84,.197,e,!0),s(1.077*e,.929,1.34,.63,.132,e);let u=new b;u.setAttribute(`position`,new c(i,3)),u.setAttribute(`uv`,new c(a,2)),u.setIndex(o);let d=new m(n);d.colorSpace=l,d.anisotropy=4,e.add(new _(u,new x({map:d})))}var w,T,le=e((()=>{y(),w=5600638,T=529437})),E,ue=e((()=>{E=`uniform float seconds, pace;\r
varying vec2 pane, sheet;\r
varying vec3 sight;\r
\r
vec3 waterSeed(vec2 p) {\r
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));\r
  q+=dot(q,q.yxz+33.33);\r
  return fract((q.xxy+q.yzz)*q.zyx);\r
}\r
\r
// xy carries the slope, z the fraction covered and w the strength of\r
// the meniscus. The footprint softens the smallest drops as we look away.\r
vec4 pinned(vec2 p,float density,float pixel) {\r
  vec2 cell=p*density;\r
  vec3 seed=waterSeed(floor(cell)+density);\r
  float radius=.025+.116*seed.z*seed.z*seed.z;\r
  vec2 d=fract(cell)-.5-(.85-2.27*radius)*(seed.xy-.5);\r
  if(dot(d,d)>radius*radius*4.) return vec4(0.);\r
  vec2 q=d/radius;\r
  q.x+=(seed.x-.5)*.55*q.y;\r
  q.x*=1.+.24*clamp(q.y,-.8,1.2)*seed.z;\r
  q.y*=.74+.47*seed.y;\r
  float blur=min(.83,.11+.56*pixel*density/radius);\r
  float cover=1.-smoothstep(1.-blur,1.+blur,length(q));\r
  float scale=smoothstep(.06,.82,radius/(pixel*density));\r
  return vec4(q,cover*scale,(1.-.72*blur)*(.47+.53*seed.x));\r
}\r
\r
// The path is fixed on the pane. The leading drop speeds up as it\r
// releases, leaving a narrowing film which breaks into smaller drops.\r
// Each lane advances a whole number of cells per 48-second loop.\r
vec4 runnel(vec2 p,float pixel) {\r
  float lane=floor(11.*p.x);\r
  vec3 flow=waterSeed(vec2(lane,78.25));\r
  float period=6.+floor(17.*flow.y);\r
  float slide=mod(seconds,48.)*(period/48.)+flow.x;\r
  float angle=6.283185*fract(slide);\r
  float release=.5-.5*cos(angle);\r
  // Randomise the spacing and the resting height independently of\r
  // the release phase, or the slow drops gather on horizontal lines.\r
  float courses=2.54+1.18*flow.x;\r
  float along=courses*p.y+flow.z+slide-.14*sin(angle);\r
  vec3 seed=waterSeed(vec2(lane,mod(floor(along),period))+4.78);\r
  float x=(fract(p.x*11.)-.5-.47*(seed.x-.5))/11.;\r
  float y=(fract(along)-.155-.14*seed.z)/courses;\r
  float tail=.038+.142*seed.y*seed.y*(.43+.57*release);\r
  if(seed.y<.21 || abs(x)>.024 || y<-.033 || y>tail) return vec4(0.);\r
  float phase=p.y*68.+flow.z*37.;\r
  x+=.0037*sin(phase*.62)+.0016*sin(phase*1.43);\r
  float radius=.0036+.0064*seed.z*seed.z;\r
  vec2 q=vec2(x,y)/radius;\r
  q.y/=1.06+.42*seed.y+release*(.43+.37*pace);\r
  q.x*=1.+(.25+.4*flow.z)*clamp(q.y,-.42,1.3);\r
  float blur=min(.74,.084+.57*pixel/radius);\r
  float head=1.-smoothstep(1.-blur,1.+blur,length(q));\r
\r
  float behind=max(0.,y/tail);\r
  float pulse=sin(phase*3.2+1.4*sin(phase*1.13));\r
  float width=radius*max(0.,.34+.46*pulse+.13*(1.-release))*(1.-behind);\r
  float thread=1.-smoothstep(max(0.,width-pixel),width+pixel,abs(x));\r
  thread*=smoothstep(.34,.95,q.y)*(1.-smoothstep(.59,1.,behind));\r
  thread*=min(1.,width/pixel)*(.58+.25*release+.15*pulse);\r
  vec2 slope=vec2(x/max(width,pixel),.23*pulse);\r
  return vec4(mix(slope,q,head),max(head,thread),mix(-.67,.96,head));\r
}\r
\r
vec4 water(float edge) {\r
  vec2 dx=dFdx(sheet);\r
  vec2 dy=dFdy(sheet);\r
  float pixel=max(.0001,max(length(dx),length(dy)));\r
  vec4 film=runnel(sheet,pixel);\r
  // Distort the patches of moisture, leaving the drainage paths alone.\r
  vec2 spots=sheet+.013*sin(sheet.yx*vec2(34.,21.));\r
  vec4 still=pinned(spots+2.171,23.,pixel);\r
  if(still.z>film.z) film=still;\r
  #ifndef COMPACT\r
    vec4 spray=pinned(sheet-8.3,57.,pixel);\r
    if(spray.z*.65>film.z) film=vec4(spray.xy,spray.z*.65,spray.w);\r
  #endif\r
  film.xy=vec2(dot(film.xy,normalize(dx)),dot(film.xy,normalize(dy)));\r
  film.z*=.55+.44*edge;\r
  return film;\r
}\r
\r
// Light converges just inside the lower lip of a drop. A smaller\r
// reflection on the convex side travels opposite the refracted image.\r
float meniscus(vec4 film,vec2 light) {\r
  vec2 q=film.xy;\r
  // A thin stream catches a narrow reflection on just one side.\r
  if(film.w<0.) return -film.w*.57*(1.-smoothstep(.05,.52,abs(q.x+.58)));\r
  float arc=1.-smoothstep(.035,.227,abs(length(q)-.77));\r
  float shoulder=smoothstep(.03,.84,-q.y+.37*q.x*light.x);\r
  vec2 pin=q-vec2(-.14,.61)+light*.34;\r
  return film.w*(.68*arc*shoulder+.85*exp(-31.*dot(pin,pin)));\r
}\r
`}));function de(e){let t=e.geometry;if(t.hasAttribute(`sheetPosition`))return;let n=t.getAttribute(`position`),r=n.getZ(0)!==0,i=r?.31:e.rotation.x>1.4?Math.PI:-.31*Math.sin(e.rotation.y),a=Math.cos(i),o=Math.sin(i),s=new g(new Float32Array(n.count*2),2);for(let t=0;t<n.count;t++){let i=r?n.getZ(t):n.getX(t),c=n.getY(t);s.setXY(t,a*i+o*c+e.position.x,a*c-o*i+e.position.z)}t.setAttribute(`sheetPosition`,s)}function fe(e){return E+`
`+e}function pe({origin:e,destination:t}){let n=new h(e.x+68,e.y+37,e.z-52.5),r=t===`westlake`?new h(7,12,6):t===`center`?new h(0,158,0):new h(0,27,-25),i=new p(new h),s=new p(new d),c=t===`westlake`?0xff972d:t===`center`?5893887:ne,l=t===`center`?190:t===`pier`?91:38,u=new p(0),f=new p(0),m=new a({uniforms:{seconds:u,pace:f,incoming:i,glint:s},side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,vertexShader:`
    attribute vec2 sheetPosition;
    varying vec2 pane, sheet;
    varying vec3 direction, sight;
    void main(){
      pane=uv;
      sheet=sheetPosition;
      vec4 v=modelViewMatrix*vec4(position,1.);
      direction=normalize(v.xyz);
      sight=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    uniform float seconds,pace;
    uniform vec3 incoming,glint;
    varying vec2 pane;
    varying vec3 direction, sight;
    float hash(vec2 p) {
      vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float bead(vec2 uv,float scale,float rate) {
      vec2 g=uv*scale;
      float lane=hash(vec2(floor(g.x),518.));
      g.y+=rate*seconds*(.3+lane)*.73;
      vec2 id=floor(g);
      float h=hash(id);
      vec2 d=fract(g)-.5;
      d-=.65*(vec2(hash(id+19.),hash(id+32.))-.5);
      d.x+=.02*sin(7.*uv.y+lane*42.);
      d.y*=.8-.47*rate;
      float r=mix(.02,.102,h);
      float a=length(d)/r;
      float bright=1.-smoothstep(.3,1.16,length((d+vec2(.3,.54)*r)/r)*2.);
      return (smoothstep(.4,1.,a)*(1.-smoothstep(.8,1.17,a))*.55+bright)
      *smoothstep(.36,.88,h)*(.68+.3*sin(1.3*seconds+h*74.));
    }
    void main(){
      vec2 uv=pane*vec2(1.55,1.);
      float edge=smoothstep(.24,.78,length(pane-.5));
      float b=bead(uv,28.,0.)*.82+bead(uv,18.,.83)*.74+bead(uv,52.,.14)*.38;
      float shine=pow(max(0.,1.-abs(direction.z)),2.);
      vec3 tint=mix(vec3(.12,.46,.59),vec3(.96,.53,.24),smoothstep(.64,1.,pane.y));
      vec3 rgb=mix(tint,vec3(.73,.93,1.),min(1.,b*2.));
      float mist=.008+edge*.108+.03*shine;
      vec3 ray=normalize(sight);
      float glow=pow(max(.0,dot(ray,incoming)),5.);
      float streak=exp(-19.*abs(ray.y-incoming.y))*glow;
      vec3 scattered=glint*(.12+.77*glow+.55*streak);
      float light=length(scattered);
      rgb=mix(rgb,scattered*1.62,min(1.,.96*light));
      gl_FragColor=vec4(rgb,mist+b*(.29+.32*edge+.1*pace+light*.32)+.057*light);
      #include <colorspace_fragment>
    }`});function g(e,t,n,r,i,a,s=0,c=0){let l=new _(new o(t,n),m);l.position.set(r,i,a),l.rotation.set(c,s,0,`YXZ`),l.renderOrder=25,e.add(l)}return{pane:g,material:m,update(e,t,a,o){let d=o<19;i.value.subVectors(d?n:r,a);let p=v.smoothstep(o,2,8)*(d?1-v.smoothstep(o,14,19):v.smoothstep(o,19,25)),m=i.value.length()/(d?58:l);s.value.setHex(d?0xff678b:c).multiplyScalar(p/(1+m**4)),i.value.normalize(),u.value=e,f.value=Math.min(1,t/14)}}}var D=e((()=>{y(),re(),ue()}));function O(e){let t=[],n=[];for(let[r,i,a,o]of e){let e=[[-i*.82,a],[i*.82,a],[i,a+(o-a)*.34],[i,o-(o-a)*.27],[i*.9,o],[-i*.9,o],[-i,o-(o-a)*.27],[-i,a+(o-a)*.34]].map(([e,t])=>new h(e,t,r));function s(e,n,r){for(let i of[e,n,r])t.push(i.x,i.y,i.z)}for(let t=0;t<e.length;t++){let r=(t+1)%e.length;n.length?(s(n[t],n[r],e[t]),s(n[r],e[r],e[t])):s(e[0],e[r],e[t])}n=e}for(let e=1;e<n.length-1;e++)t.push(...n[0].toArray(),...n[e].toArray(),...n[e+1].toArray());let r=new b;return r.setAttribute(`position`,new c(t,3)),r.computeVertexNormals(),r}function k(e,t){let n=new u(.386,.036,6,32),r=new f(1,1,1,32),i=O([[-2.109,.176,.493,.81],[-1.962,.291,.386,.892],[-1.811,.38,.419,.807],[-1.76,.412,.59,.737]]),a=O([[1.762,.406,.56,.727],[1.9,.33,.43,.895],[2.2,.265,.574,.963],[2.263,.208,.672,.869]]);for(let o of[-1,1]){let s=o*1.128;for(let i of[-1,1]){let a=i*1.546;function c(t,n,i,o,c=e){c.shape(r,t,s,n,a,i,o,i)}c(A,.512,.466,.356),c(j,.538,.481,.109),c(M,.58,.484,.039),c(P,.642,.477,.079),c(A,.695,.46,.051),c(M,.724,.411,.018),e.shape(n,j,s,.718,a,1,1,1,0,R),e.tube(j,s,.738,a,.095,.046),e.tube(A,s,.766,a,.061,.016);for(let t=-4;t<=4;t++)e.box(A,s,.763,a+t*.075,.713-.019*t*t,.024,.033,0,.43);for(let t=0;t<12;t++){let n=(t+.5)*Math.PI/6;e.tube(N,s+Math.cos(n)*.438,.722,a+Math.sin(n)*.438,.013,.016)}c(j,.394,.472,.04),c(L,.355,.46,.039,t),c(M,.314,.435,.046),c(3984877,.289,.384,.024,t),c(A,.271,.329,.035);for(let t of[-.334,.334])e.box(A,s+o*.351,.524,a+t,.092,.285,.104),e.box(j,s+o*.396,.532,a+t,.014,.122,.09);let l=s+o*.454;e.box(A,l,.532,a,.086,.234,.516),e.box(j,l+o*.042,.629,a,.016,.014,.435);for(let n=-3;n<=3;n++)t.box(i<0?I:0xff3620,l+o*.047,.556,a+n*.053,.012,.043,.038),e.box(M,l+o*.049,.479,a+n*.055,.015,.03,.034)}e.shape(i,A,s,0,0),e.shape(a,A,s,0,0),e.box(P,s,.877,-1.942,.479,.035,.188,0,.19),e.box(N,s,.926,2.069,.489,.033,.307,0,-.21),e.box(A,s,.786,2.252,.403,.14,.054);for(let e=0;e<4;e++)t.box(e<3?0xff3926:I,s+o*(e*.095-.14),.789,2.282,.072,.068,.012);let c=s+o*.059;e.tube(j,c,.657,-2.091,.146,.082,0,R),e.tube(M,c,.657,-2.13,.124,.028,0,R),t.tube(F,c,.657,-2.147,.099,.016,0,R);for(let t of[-.053,0,.053])e.box(N,c+t,.657,-2.157,.006,.173,.006);t.box(L,s-o*.157,.634,-2.111,.069,.03,.011)}}function me(e,t){k(e,t),e.shape(O([[-2.456,.775,.477,.78],[-2.259,.896,.374,.804],[-2.15,.952,.43,.812]]),A,0,0,0),e.box(j,0,.69,-2.459,.872,.164,.032),e.box(M,0,.69,-2.478,.841,.147,.018);for(let e=-4;e<=4;e++)t.box(F,e*.086,.685,-2.49,.079,.109,.009);e.box(N,0,.487,-2.445,1.393,.043,.035);for(let n of[-1,1]){for(let t=0;t<4;t++)e.box(j,n*.555,.541+t*.052,-2.466,.211,.013,.022,0,.42),e.box(A,n*.528,.988-t*.018,-1.668-t*.123,.321,.024,.076,0,-.105);t.box(I,n*.697,.631,-2.46,.033,.119,.017),e.box(j,n*.834,.948,-1.929,.066,.052,.695,0,-.145),e.box(A,n*.859,.946,-1.929,.024,.054,.719,0,-.145),e.box(A,n*1.031,.89,1.358,.082,.365,.758),e.box(j,n*1.063,1.048,1.347,.037,.029,.716),e.box(N,n*1.067,.822,1.347,.027,.017,.639),e.box(M,n*1.038,1.403,1.719,.108,.864,.267,0,-.51);for(let t=0;t<7;t++)e.box(j,n*1.095,1.117+t*.085,1.874-t*.047,.029,.042,.261,0,-.229);e.box(A,n*1.005,1.209,2.053,.127,.913,.139,0,.217),e.box(P,n*1.071,1.227,2.078,.029,.804,.066,0,.217),t.box(0xff3929,n*1.008,1.483,2.189,.091,.294,.022,0,.217),e.box(A,n*1.022,.455,0,.336,.077,1.937);for(let t=-6;t<=6;t++)e.box(j,n*1.102,.496,t*.136,.143,.01,.044);e.box(N,n*1.19,.462,0,.014,.025,1.816),t.box(I,n*1.198,.46,.056,.01,.011,.858),e.tube(j,n*.967,1.319,.864,.024,.504),e.tube(N,n*.967,1.319,.864,.03,.293);for(let t of[1.075,1.564])e.tube(A,n*.967,t,.897,.035,.097,0,R)}e.box(A,0,2.106,-.541,1.689,.091,.218),e.box(j,0,2.146,-.545,1.55,.032,.207),e.tube(A,0,2.235,-.536,.147,.188,0,R),e.tube(j,0,2.235,-.619,.125,.064,0,R),t.tube(F,0,2.235,-.659,.094,.018,0,R);for(let n of[-1,1]){e.box(A,n*.402,2.176,-.549,.438,.101,.172);for(let e of[.295,.497])t.box(e<.4?L:I,n*e,2.177,-.639,.165,.055,.016);e.tube(j,n*.79,2.112,.02,.029,1.28,0,R);for(let t of[-.314,.56])e.box(A,n*.788,2.102,t,.118,.091,.11)}}function he(e,t,n){let r=-n*.142;e.box(j,r,-1.228,.084,.025,.238,1.394),e.box(A,r-n*.014,-1.236,.084,.021,.195,1.357);for(let t of[-.505,.676])e.box(N,r-n*.037,-1.218,t,.058,.139,.049),e.tube(j,r-n*.065,-1.218,t,.029,.021,R);e.tube(j,r-n*.068,-1.217,.085,.025,.593,0,R),e.tube(N,r-n*.068,-1.217,.085,.033,.444,0,R);for(let t of[-.192,.362])e.box(A,r-n*.036,-1.219,t,.081,.096,.066);for(let i of[-.414,.571])e.box(j,r,-1.438,i,.027,.063,.321),t.box(F,r-n*.016,-1.436,i,.009,.031,.246)}var A,j,M,N,P,F,I,L,R,ge=e((()=>{y(),A=924712,j=6322568,M=330512,N=0xad7040,P=0xe78524,F=0xffebc7,I=0xff9e42,L=9038074,R=Math.PI/2}));function _e(e,t){e.soft(B,0,.784,-1.449,1.96,.415,.49),e.soft(W,0,.873,-1.343,1.89,.235,.29),e.soft(V,0,.923,-1.34,1.84,.21,.245),e.box(H,0,.92,-1.149,.985,.177,.047,0,-.45),e.box(V,0,.922,-1.125,.971,.166,.017,0,-.45),e.box(V,0,.777,-1.17,1.79,.071,.054),t.box(q,0,.795,-1.139,1.75,.005,.007);for(let n of[-1,1]){e.box(G,.695*n,.932,-1.159,.335,.146,.062,0,-.42);for(let t=0;t<14;t++)e.box(B,n*(.545+t*.012),.93,-1.124,.006,.113,.012,0,-.42);for(let r of[.061,.051,.044])(r===.051?t:e).tube(r===.051?q:r>.051?V:W,.79*n,.926,-1.124,r,.14-r*1.4,0,Y-.42);t.box(K,.79*n,.935,-1.083,.004,.028,.006,.29,-.42);for(let e=0;e<7;e++)t.box(e<5?J:3697520,(.57+e*.027)*n,.831,-1.16,.019,.008,.009);for(let t of[.51,.864])e.tube(W,t*n,.9,-1.186,.01,.016,0,Y-.42)}}function ve(e,t){for(let n of[-1,1]){let r=n*.467;e.soft(B,r,.749,1.106,.82,.256,.782),e.soft(G,r,1.266,1.448,.847,1.02,.31),e.soft(B,r,1.728,1.472,.52,.398,.339);for(let t=0;t<6;t++)e.soft(B,r,1.008+t*.087,1.291,.607,.07,.093);e.box(H,r,1.565,1.276,.567,.012,.025),e.soft(B,n*.44,.807,.048,.124,.148,.685),t.box(q,n*.44,.884,.047,.023,.006,.385)}e.soft(B,0,.667,.049,.83,.263,.927),e.soft(B,0,1.021,.434,.86,.72,.257),e.soft(G,0,1.165,.353,.694,.446,.107),e.soft(B,0,1.34,.327,.53,.058,.101),e.soft(H,0,1.359,.293,.42,.006,.051),t.box(q,0,1.364,.568,.648,.009,.009),e.soft(B,0,1.987,1.268,1.84,.125,.636);for(let n of[-1,1])e.box(U,.856*n,2.018,.231,.238,.169,1.544),e.box(V,.756*n,1.968,.23,.085,.066,1.533),e.box(H,.711*n,1.97,.23,.012,.041,1.544),e.box(W,n*.77,1.928,.39,.078,.038,2.072),t.box(K,n*.77,1.907,.39,.015,.01,2.066),e.soft(H,n*.624,1.917,.245,.044,.043,.43);for(let n of[-.55,.968])e.box(B,0,1.932,n,1.505,.076,.092),t.box(n>0?J:q,0,1.891,n,1.44,.007,.014);for(let n of[-1,1]){for(let t of[.058,.432])e.tube(W,n*.624,1.953,t,.03,.103),e.tube(B,n*.624,1.9,t,.016,.011);e.tube(W,n*.45,1.924,1.167,.109,.035),e.tube(B,n*.45,1.9,1.167,.093,.025),t.tube(K,n*.45,1.882,1.167,.063,.014)}}function z(e,t){e.onBeforeCompile=e=>{e.uniforms.sweep=t;let n=`varying vec3 panel;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      panel=position;
    `),e.fragmentShader=n+`uniform float sweep;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 finish=normalize(vViewPosition);
      float rim=pow(1.-max(0.,dot(normal,finish)),3.);
      vec3 r=reflect(-finish,normal);
      float highlight=pow(.5+.5*cos(12.*r.y+4.*r.z),18.);
      float moving=pow(.5+.5*cos(4.*panel.z-2.4*sweep+2.*r.x),14.);
      vec3 cold=vec3(.12,.51,.72);
      vec3 warm=vec3(.99,.39,.087);
      float noise=fract(sin(dot(floor((panel.xy+panel.z*vec2(-.16,.73))*513.),vec2(36.76,59.21)))*422.33);
      // Oil-dark seams between the pressings and cool reflected signs
      // on the upward faces. Keep the warmer instrument rail inside.
      float hood=smoothstep(1.59,1.7,-panel.z);
      float paint=smoothstep(.13,.54,diffuseColor.r-diffuseColor.b);
      float channel=abs(abs(panel.x)-(.27+.123*(panel.z+2.)));
      float joint=hood*(1.-smoothstep(.002,.009+fwidth(channel),channel));
      float wipe=pow(.5+.5*cos(panel.z*25.+r.y*13.+r.x*6.),12.);
      outgoingLight*=(.89+.17*noise)*(1.-.31*paint-.23*hood);
      outgoingLight+=diffuseColor.rgb*(.16+highlight*.21)*warm;
      outgoingLight+=cold*hood*(.022+.145*wipe)*(.43+.57*noise);
      outgoingLight*=1.-joint*.87;
      outgoingLight+=(.16*rim+.027*highlight+.036*moving)*cold;
      outgoingLight+=warm*.069*exp(-abs(panel.y-.804)*16.);
      #include <opaque_fragment>
    `)}}function ye(e){let t=new s;t.name=`Elliott Air · `+e.code;let r=new s;r.position.y=-S,t.add(r);let i=new n,a=new n,o=pe(e),l=new p(0);i.shape(O([[-2.42,.72,.518,.779],[-2.13,.986,.328,.884],[-1.34,1.047,.29,.943],[-.86,1.084,.28,.502],[.81,1.084,.28,.502],[1.31,1.076,.283,.938],[2.19,.976,.371,.98],[2.39,.859,.58,.89]]),B,0,0,0),i.shape(O([[-2.423,.737,.699,.801],[-2.111,.983,.766,.919],[-1.611,1.031,.839,.985],[-1.38,1.033,.89,.986]]),U,0,0,0),i.shape(O([[-.76,.873,1.942,2.008],[-.47,.967,1.934,2.106]]),U,0,0,0),i.shape(O([[.918,.979,1.93,2.105],[1.124,.981,1.929,2.112],[1.682,.911,1.879,2.02],[2.222,.858,.923,1.05]]),U,0,0,0),o.pane(r,1.55,1.51,0,2.028,.223,0,Y),i.soft(B,0,2.104,1.27,.143,.172,.57),i.soft(B,0,2.283,1.265,.282,.293,1.005),a.box(q,0,2.231,1.265,.296,.037,1.013),se(i,a),ce(r,e.code),ee(r),me(i,a),ve(i,a),_e(i,a),i.soft(U,0,1.019,1.92,1.921,.439,.698),a.box(0xff2542,0,.817,2.388,1.664,.074,.037);for(let e of[-1,1])i.box(B,e*.951,1.47,-1.143,.099,1.384,.104,0,.703),i.box(H,e*.905,1.47,-1.138,.017,1.378,.092,0,.703),a.box(q,e*.891,1.47,-1.101,.009,1.36,.032,0,.703),i.box(B,e*.961,1.462,1.653,.123,1.35,.172,0,-.51),i.box(U,e*1.002,1.46,1.735,.108,1.315,.153,0,-.51),i.box(B,e*.972,1.461,.948,.094,1.033,.103),i.soft(U,e*.991,.886,1.331,.128,.334,.713),i.soft(W,e*.978,.36,0,.279,.144,2.243),a.box(J,e*1.122,.366,0,.018,.029,2.135),a.box(q,e*1.011,1.896,.442,.016,.023,2.117),o.pane(r,.591,1.027,e*.971,1.461,1.198,e*Y);o.pane(r,1.891,1.363,0,1.465,-1.147,0,.703);let u=new b;u.setAttribute(`position`,new c([-.955,.931,-1.58,-.955,.931,-.705,-.955,1.995,-.705],3)),u.setAttribute(`uv`,new c([0,0,1,0,1,1],2));let d=new s;r.add(d);for(let e of[-1,1]){let t=e<0?d:new s;e>0&&r.add(t),t.position.set(e*.964,1.938,0);let i=new n,a=new n;i.soft(U,0,-1.21,.084,.179,.566,1.677),i.soft(B,-e*.084,-1.203,.084,.098,.496,1.62),i.box(B,0,-.911,.084,.157,.076,1.686),i.box(B,0,-.453,-.708,.071,.947,.082),i.box(B,0,-.453,.882,.071,.947,.076),i.box(H,0,-.049,.084,.125,.113,1.642),i.box(B,.091*e,-1.16,.084,.019,.256,1.583);for(let t=0;t<10;t++)i.box(U,.102*e,-1.184+t%2*.058,-.615+t*.059,.009,.059,.059);for(let t=0;t<5;t++)i.box(W,.103*e,-1.187,.535+t*.052,.016,.084,.017,0,-.46);i.box(H,.105*e,-1.283,.082,.007,.007,1.568),a.box(q,.097*e,-1.369,.086,.013,.038,1.54),a.box(q,-e*.137,-1.072,.111,.008,.011,1.214),i.soft(W,.096*e,-1.029,.598,.065,.046,.261),he(i,a,e),z(i.mesh(t).material,l),a.mesh(t,!0),o.pane(t,1.593,.89,0,-.489,.087,e*Y);let c=new _(u,o.material);c.scale.x=-e,r.add(c)}z(i.mesh(r).material,l),a.mesh(r,!0);let f=ae(r,e);return{root:t,update(e,n,r,i,a){l.value=n,d.rotation.z=-1.97*e,f(n,r,i),o.update(a,i,t.position,n)}}}var B,V,H,U,W,G,K,q,J,Y,X=e((()=>{y(),t(),oe(),le(),te(),D(),C(),ge(),B=1056041,V=528407,H=0xcc8243,U=0xea8e29,W=6453385,G=2441297,K=0xffdfaa,q=0xffae3e,J=8912127,Y=Math.PI/2}));function be(e,t){e.traverse(n=>{if(!(n instanceof _)||n.parent?.parent!==e)return;let r=n.material;r instanceof x&&r.vertexColors&&(r.onBeforeCompile=e=>{e.uniforms.dim=t;let n=`varying vec3 trim;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Z),e.fragmentShader=n+`uniform float dim;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,Q+`
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>`cabin-trim`)})}var Z,Q,xe=e((()=>{y(),Z=`
  trim=vec3(0.);
  vec2 d=position.yz-vec2(1.47,-1.101);
  vec2 axis=vec2(cos(.703),sin(.703));
  float lengthwise=dot(d,axis);
  float depth=dot(d,vec2(-axis.y,axis.x));
  float inset=abs(position.x)-.891;
  if(abs(inset)<.005 && abs(depth)<.017 && abs(lengthwise)<.681) {
    trim=vec3((depth+inset)/.0205,lengthwise,1.);
  }
  vec2 roof=position.yz-vec2(1.891,-.55);
  if(abs(roof.x)<.004 && abs(roof.y)<.008 && abs(position.x)<.721) {
    trim=vec3((roof.x+roof.y)/.0105,position.x,1.);
  }
`,Q=`
  float span=abs(trim.x);
  float along=abs(trim.y);
  float core=1.-smoothstep(.081,.29,span);
  float lens=1.-smoothstep(.22,.74,span);
  float lip=1.-smoothstep(.03,.16,abs(span-.824));
  float joint=abs(along-.408);
  float cover=smoothstep(.009,.014,joint)*(1.-smoothstep(.59,.64,along));
  float clip=1.-smoothstep(.0005,.0035,abs(joint-.008));
  float fibre=(.79*core+.157*lens)*cover;
  vec3 metal=vec3(.008,.017,.023)*(1.+1.7*lip+1.3*clip);
  vec3 lightGuide=metal+outgoingLight*(fibre+.014+.058*lip*cover);
  outgoingLight=mix(outgoingLight,lightGuide,trim.z*dim);
`})),$,Se=e((()=>{$=`// panel is measured from the floor in the shared cab enamel shader.\r
// The pillars and header continue behind the narrow light guides.\r
if(railAmount>0. && panel.y>.9 && panel.z<-.46){\r
  vec2 axis=vec2(cos(.703),sin(.703));\r
  vec2 offset=panel.yz-vec2(1.47,-1.138);\r
  float depth=dot(offset,vec2(-axis.y,axis.x));\r
  bool strut=abs(abs(panel.x)-.951)<.057 && abs(depth)<.058;\r
  bool header=panel.y>1.87 && panel.z>-.761 && panel.y<2.01;\r
  if(strut || header){\r
    // A narrow return turns towards the sky beside the glazing seal.\r
    float across=strut?depth+.046:panel.z+.76;\r
    float along=strut?dot(offset,axis)-.024:panel.x;\r
    float seal=strut?.011:.026;\r
    float reveal=strut?.052:.176;\r
    float ridge=exp(-abs(across-seal)*372.);\r
    float welt=exp(-abs(across-seal-.005)*320.);\r
    float bounce=exp(-abs(across-reveal)*(strut?58.:18.));\r
    float joint=abs(abs(along)-.408);\r
    float cover=smoothstep(.005,.013,joint)*(1.-smoothstep(.58,.68,abs(along)));\r
    float paint=smoothstep(.04,.43,diffuseColor.r-diffuseColor.b);\r
    vec3 metal=outgoingLight*mix(vec3(.58),vec3(.21,.28,.35),paint);\r
    vec3 brass=vec3(.091,.032,.008)*bounce*cover;\r
    metal+=brass*(.37+.63*paint)+vec3(.003,.007,.01);\r
    metal+=ridge*(railReflection*.21+vec3(.033,.043,.047));\r
    metal*=1.-.82*welt;\r
    outgoingLight=mix(outgoingLight,metal,railAmount);\r
  }\r
}\r
`}));export{ye as a,fe as c,xe as i,de as l,Se as n,X as o,be as r,D as s,$ as t};