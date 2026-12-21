import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n,s as r,u as i}from"./analytics-Dru8Rgx_.js";import{$t as a,Et as o,F as s,Lt as c,M as l,Xt as u,_ as d,b as f,f as p,l as m,lt as h,ot as g,r as _,rn as v,u as y,ut as b,zt as ee}from"./three-wF71lUfW.js";import{i as te,r as ne}from"./air-traffic-BB5mLfw0.js";import{d as re,l as ie}from"./tideline-CdFAb8E2.js";import{a as x,i as ae,r as S}from"./air-routes-Cxi52Orx.js";function oe(e,{seconds:t,destination:n,zone:r}){let a=i[n].toUpperCase(),s=document.createElement(`canvas`);s.width=1024,s.height=160;let l=s.getContext(`2d`),u=new p(s);u.colorSpace=c,u.anisotropy=4;let d=new h(new o(.938,.147),new b({map:u}));d.rotation.x=-.45,d.position.set(0,.922,-1.112),e.add(d);let f=``;return(e,n,i)=>{let o=Math.max(0,Math.round(n-x)),s=Math.round(i*3.6),c=Math.min(600,Math.floor(600*e/t)),d=[o,s,c].join(`-`);if(d===f)return;f=d,l.fillStyle=`#081520`,l.fillRect(0,0,1024,160);function p(e,t,n,r,i,a=`monospace`){l.fillStyle=i,l.font=`bold `+r+`px `+a,l.fillText(e,t,n,a===`Arial`?354:216)}let m=`#ffbc60`,h=`#87eee8`,g=`#f9ead6`;l.textAlign=`center`,p(`ALT  /  M`,96,42,24,h),p(String(o).padStart(2,`0`),96,125,o>99?69:82,g),p(`KM / H`,923,42,24,h),p(String(s).padStart(2,`0`),923,125,82,g),l.fillStyle=`#284553`,l.fillRect(185,22,3,116),l.fillRect(836,22,3,116),l.textAlign=`left`,p(a,214,89,Math.min(71,562/a.length),m,`Arial`),l.textAlign=`right`,p(e<1.1&&o===ae.y?`STANDBY`:e>=t?`DOCKED`:e>t-6?`ARRIVING`:r(e),806,82,31,h),l.fillStyle=`#314756`,l.fillRect(212,117,600,6),l.fillStyle=m,l.fillRect(212,117,c,6),l.beginPath(),l.arc(212+c,120,10,0,Math.PI*2),l.fill(),u.needsUpdate=!0}}var se=e((()=>{_(),S(),r()}));function C(e,t){let n=-Math.atan(.54/.97);function r(r,i,a,o,s,c,l,u=!1){let d=1.6+i*Math.cos(n)-a*Math.sin(n),f=1.916+i*Math.sin(n)+a*Math.cos(n);(u?t:e).box(l,r,d,f,o,s,c,0,n)}r(0,0,.006,1.584,.763,.035,w),r(0,0,.024,1.552,.737,.033,T),r(0,0,.042,1.46,.654,.027,1192510);for(let e=0;e<5;e++){let t=.234-e*.122;r(0,t,.074,1.456,.042,.067,1319723),r(0,t+.02,.111,1.44,.009,.008,8559008);for(let e of[-.513,0,.513])r(e,t-.012,.104,.023,.07,.017,728357)}for(let e of[-1,1])r(.738*e,0,.07,.013,.672,.018,9589543),r(.73*e,.131,.075,.009,.3,.015,0xffa341,!0);r(0,.357,.054,.785,.066,.072,T),r(0,.359,.094,.67,.023,.013,0xff2526,!0),r(0,-.376,.059,1.61,.051,.115,1058868),r(0,-.357,.121,1.59,.013,.012,w),e.box(T,0,1.058,2.267,.98,.22,.062);for(let n of[-1,1]){e.box(2110531,.686*n,1.03,2.276,.316,.11,.035);for(let e=0;e<5;e++)t.box(e<3?0xff411b:0xffaa49,n*(.566+e*.054),1.037,2.299,.039,.041,.012);e.box(w,.615*n,.653,2.383,.488,.025,.044),e.box(T,.614*n,.572,2.349,.535,.104,.147);for(let t=0;t<6;t++)e.box(w,(.413+t*.078)*n,.583,2.423,.011,.057,.016)}e.box(T,0,.815,2.412,.56,.085,.034),t.box(9236479,0,.811,2.432,.296,.014,.006);for(let n=-8;n<=8;n++)e.box(T,n*.096,.817,2.413,.012,.079,.011),Math.abs(n)>3&&t.box(0xffc377,n*.096-.047,.82,2.411,.062,.012,.004);e.box(1057842,0,.284,0,1.69,.158,2.6);for(let t=0;t<10;t++)e.box(2966860,0,.204,-1.08+t*.245,1.27,.048,.055);for(let n of[-1,1])e.box(T,n*.677,.21,.36,.18,.24,2.61),e.box(w,n*.674,.108,.363,.167,.098,2.546),e.box(T,n*.675,.058,.36,.135,.04,2.112),t.box(2869743,n*.773,.216,.747,.012,.017,1.377)}function ce(e,t){let n=document.createElement(`canvas`);n.width=768,n.height=384;let r=n.getContext(`2d`);r.textAlign=`center`,r.fillStyle=`#ffc154`,r.fillRect(0,0,768,176),r.fillStyle=`#101820`,r.font=`900 140px Arial`,r.fillText(`TAXI`,384,138);for(let e=0;e<4;e++)for(let t of[24,668])r.fillRect(t+e%2*38,12+e*38,38,38);r.translate(0,192),r.fillStyle=`#0b1922`,r.fillRect(0,-16,768,208),r.fillStyle=`#ffddac`,r.font=`900 84px Arial`,r.fillText(`ELLIOTT AIR`,289,113,499),r.fillStyle=`#ffb535`,r.fillRect(559,12,189,138),r.font=`900 133px Arial`,r.fillStyle=`#101c25`,r.fillText(t,652,129);let i=[],a=[],o=[];function s(e,t,n,r,s,c,l=!1){let u=i.length/3;for(let o of[-1,1])for(let u of[-1,1])i.push(e+(c?0:u*r/2),t+o*s/2,n-c*u*r/2),a.push(.5+u*.491,(l?.77:.29)+o*.21);o.push(u,u+1,u+2,u+2,u+1,u+3)}s(0,1.058,2.303,.901,.19,0);for(let e of[-1,1])s(.145*e,2.31,1.265,.84,.197,e,!0),s(1.077*e,.929,1.34,.63,.132,e);let u=new y;u.setAttribute(`position`,new l(i,3)),u.setAttribute(`uv`,new l(a,2)),u.setIndex(o);let d=new p(n);d.colorSpace=c,d.anisotropy=4,e.add(new h(u,new b({map:d})))}var w,T,le=e((()=>{_(),w=5600638,T=529437})),E,ue=e((()=>{E=`uniform float seconds, pace;
varying vec2 pane, sheet;
varying vec3 sight;

vec3 waterSeed(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yxz+33.33);
  return fract((q.xxy+q.yzz)*q.zyx);
}

// xy carries the slope, z the fraction covered and w the strength of
// the meniscus. The footprint softens the smallest drops as we look away.
vec4 pinned(vec2 p,float density,float pixel) {
  vec2 cell=p*density;
  vec3 seed=waterSeed(floor(cell)+density);
  float radius=.025+.116*seed.z*seed.z*seed.z;
  vec2 d=fract(cell)-.5-(.85-2.27*radius)*(seed.xy-.5);
  if(dot(d,d)>radius*radius*4.) return vec4(0.);
  vec2 q=d/radius;
  q.x+=(seed.x-.5)*.55*q.y;
  q.x*=1.+.24*clamp(q.y,-.8,1.2)*seed.z;
  q.y*=.74+.47*seed.y;
  float blur=min(.83,.11+.56*pixel*density/radius);
  float cover=1.-smoothstep(1.-blur,1.+blur,length(q));
  float scale=smoothstep(.06,.82,radius/(pixel*density));
  return vec4(q,cover*scale,(1.-.72*blur)*(.47+.53*seed.x));
}

// The path is fixed on the pane. The leading drop speeds up as it
// releases, leaving a narrowing film which breaks into smaller drops.
// Each lane advances a whole number of cells per 48-second loop.
vec4 runnel(vec2 p,float pixel) {
  float lane=floor(11.*p.x);
  vec3 flow=waterSeed(vec2(lane,78.25));
  float period=6.+floor(17.*flow.y);
  float slide=mod(seconds,48.)*(period/48.)+flow.x;
  float angle=6.283185*fract(slide);
  float release=.5-.5*cos(angle);
  // Randomise the spacing and the resting height independently of
  // the release phase, or the slow drops gather on horizontal lines.
  float courses=2.54+1.18*flow.x;
  float along=courses*p.y+flow.z+slide-.14*sin(angle);
  vec3 seed=waterSeed(vec2(lane,mod(floor(along),period))+4.78);
  float x=(fract(p.x*11.)-.5-.47*(seed.x-.5))/11.;
  float y=(fract(along)-.155-.14*seed.z)/courses;
  float tail=.038+.142*seed.y*seed.y*(.43+.57*release);
  if(seed.y<.21 || abs(x)>.024 || y<-.033 || y>tail) return vec4(0.);
  float phase=p.y*68.+flow.z*37.;
  x+=.0037*sin(phase*.62)+.0016*sin(phase*1.43);
  float radius=.0036+.0064*seed.z*seed.z;
  vec2 q=vec2(x,y)/radius;
  q.y/=1.06+.42*seed.y+release*(.43+.37*pace);
  q.x*=1.+(.25+.4*flow.z)*clamp(q.y,-.42,1.3);
  float blur=min(.74,.084+.57*pixel/radius);
  float head=1.-smoothstep(1.-blur,1.+blur,length(q));

  float behind=max(0.,y/tail);
  float pulse=sin(phase*3.2+1.4*sin(phase*1.13));
  float width=radius*max(0.,.34+.46*pulse+.13*(1.-release))*(1.-behind);
  float thread=1.-smoothstep(max(0.,width-pixel),width+pixel,abs(x));
  thread*=smoothstep(.34,.95,q.y)*(1.-smoothstep(.59,1.,behind));
  thread*=min(1.,width/pixel)*(.58+.25*release+.15*pulse);
  vec2 slope=vec2(x/max(width,pixel),.23*pulse);
  return vec4(mix(slope,q,head),max(head,thread),mix(-.67,.96,head));
}

vec4 water(float edge) {
  vec2 dx=dFdx(sheet);
  vec2 dy=dFdy(sheet);
  float pixel=max(.0001,max(length(dx),length(dy)));
  vec4 film=runnel(sheet,pixel);
  // Distort the patches of moisture, leaving the drainage paths alone.
  vec2 spots=sheet+.013*sin(sheet.yx*vec2(34.,21.));
  vec4 still=pinned(spots+2.171,23.,pixel);
  if(still.z>film.z) film=still;
  #ifndef COMPACT
    vec4 spray=pinned(sheet-8.3,57.,pixel);
    if(spray.z*.65>film.z) film=vec4(spray.xy,spray.z*.65,spray.w);
  #endif
  film.xy=vec2(dot(film.xy,normalize(dx)),dot(film.xy,normalize(dy)));
  film.z*=.55+.44*edge;
  return film;
}

// Light converges just inside the lower lip of a drop. A smaller
// reflection on the convex side travels opposite the refracted image.
float meniscus(vec4 film,vec2 light) {
  vec2 q=film.xy;
  // A thin stream catches a narrow reflection on just one side.
  if(film.w<0.) return -film.w*.57*(1.-smoothstep(.05,.52,abs(q.x+.58)));
  float arc=1.-smoothstep(.035,.227,abs(length(q)-.77));
  float shoulder=smoothstep(.03,.84,-q.y+.37*q.x*light.x);
  vec2 pin=q-vec2(-.14,.61)+light*.34;
  return film.w*(.68*arc*shoulder+.85*exp(-31.*dot(pin,pin)));
}
`}));function de(e){let t=e.geometry;if(t.hasAttribute(`sheetPosition`))return;let n=t.getAttribute(`position`),r=n.getZ(0)!==0,i=r?.31:e.rotation.x>1.4?Math.PI:-.31*Math.sin(e.rotation.y),a=Math.cos(i),o=Math.sin(i),s=new m(new Float32Array(n.count*2),2);for(let t=0;t<n.count;t++){let i=r?n.getZ(t):n.getX(t),c=n.getY(t);s.setXY(t,a*i+o*c+e.position.x,a*c-o*i+e.position.z)}t.setAttribute(`sheetPosition`,s)}function fe(e){return E+`
`+e}function D({origin:e,destination:t}){let n=new v(e.x+68,e.y+37,e.z-52.5),r=t===`westlake`?new v(7,12,6):t===`center`?new v(0,158,0):new v(0,27,-25),i=new a(new v),s=new a(new d),c=t===`westlake`?0xff972d:t===`center`?5893887:re,l=t===`center`?190:t===`pier`?91:38,u=new a(0),f=new a(0),p=new ee({uniforms:{seconds:u,pace:f,incoming:i,glint:s},side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});function m(e,t,n,r,i,a,s=0,c=0){let l=new h(new o(t,n),p);l.position.set(r,i,a),l.rotation.set(c,s,0,`YXZ`),l.renderOrder=25,e.add(l)}return{pane:m,material:p,update(e,t,a,o){let d=o<19;i.value.subVectors(d?n:r,a);let p=g.smoothstep(o,2,8)*(d?1-g.smoothstep(o,14,19):g.smoothstep(o,19,25)),m=i.value.length()/(d?58:l);s.value.setHex(d?0xff678b:c).multiplyScalar(p/(1+m**4)),i.value.normalize(),u.value=e,f.value=Math.min(1,t/14)}}}var O=e((()=>{_(),ie(),ue()}));function k(e){let t=[],n=[];for(let[r,i,a,o]of e){let e=[[-i*.82,a],[i*.82,a],[i,a+(o-a)*.34],[i,o-(o-a)*.27],[i*.9,o],[-i*.9,o],[-i,o-(o-a)*.27],[-i,a+(o-a)*.34]].map(([e,t])=>new v(e,t,r));function s(e,n,r){for(let i of[e,n,r])t.push(i.x,i.y,i.z)}for(let t=0;t<e.length;t++){let r=(t+1)%e.length;n.length?(s(n[t],n[r],e[t]),s(n[r],e[r],e[t])):s(e[0],e[r],e[t])}n=e}for(let e=1;e<n.length-1;e++)t.push(...n[0].toArray(),...n[e].toArray(),...n[e+1].toArray());let r=new y;return r.setAttribute(`position`,new l(t,3)),r.computeVertexNormals(),r}function pe(e,t){let n=new u(.386,.036,6,32),r=new f(1,1,1,32),i=k([[-2.109,.176,.493,.81],[-1.962,.291,.386,.892],[-1.811,.38,.419,.807],[-1.76,.412,.59,.737]]),a=k([[1.762,.406,.56,.727],[1.9,.33,.43,.895],[2.2,.265,.574,.963],[2.263,.208,.672,.869]]);for(let o of[-1,1]){let s=o*1.128;for(let i of[-1,1]){let a=i*1.546;function c(t,n,i,o,c=e){c.shape(r,t,s,n,a,i,o,i)}c(j,.512,.466,.356),c(M,.538,.481,.109),c(N,.58,.484,.039),c(F,.642,.477,.079),c(j,.695,.46,.051),c(N,.724,.411,.018),e.shape(n,M,s,.718,a,1,1,1,0,z),e.tube(M,s,.738,a,.095,.046),e.tube(j,s,.766,a,.061,.016);for(let t=-4;t<=4;t++)e.box(j,s,.763,a+t*.075,.713-.019*t*t,.024,.033,0,.43);for(let t=0;t<12;t++){let n=(t+.5)*Math.PI/6;e.tube(P,s+Math.cos(n)*.438,.722,a+Math.sin(n)*.438,.013,.016)}c(M,.394,.472,.04),c(R,.355,.46,.039,t),c(N,.314,.435,.046),c(3984877,.289,.384,.024,t),c(j,.271,.329,.035);for(let t of[-.334,.334])e.box(j,s+o*.351,.524,a+t,.092,.285,.104),e.box(M,s+o*.396,.532,a+t,.014,.122,.09);let l=s+o*.454;e.box(j,l,.532,a,.086,.234,.516),e.box(M,l+o*.042,.629,a,.016,.014,.435);for(let n=-3;n<=3;n++)t.box(i<0?L:0xff3620,l+o*.047,.556,a+n*.053,.012,.043,.038),e.box(N,l+o*.049,.479,a+n*.055,.015,.03,.034)}e.shape(i,j,s,0,0),e.shape(a,j,s,0,0),e.box(F,s,.877,-1.942,.479,.035,.188,0,.19),e.box(P,s,.926,2.069,.489,.033,.307,0,-.21),e.box(j,s,.786,2.252,.403,.14,.054);for(let e=0;e<4;e++)t.box(e<3?0xff3926:L,s+o*(e*.095-.14),.789,2.282,.072,.068,.012);let c=s+o*.059;e.tube(M,c,.657,-2.091,.146,.082,0,z),e.tube(N,c,.657,-2.13,.124,.028,0,z),t.tube(I,c,.657,-2.147,.099,.016,0,z);for(let t of[-.053,0,.053])e.box(P,c+t,.657,-2.157,.006,.173,.006);t.box(R,s-o*.157,.634,-2.111,.069,.03,.011)}}function me(e,t){pe(e,t),e.shape(k([[-2.456,.775,.477,.78],[-2.259,.896,.374,.804],[-2.15,.952,.43,.812]]),j,0,0,0),e.box(M,0,.69,-2.459,.872,.164,.032),e.box(N,0,.69,-2.478,.841,.147,.018);for(let e=-4;e<=4;e++)t.box(I,e*.086,.685,-2.49,.079,.109,.009);e.box(P,0,.487,-2.445,1.393,.043,.035);for(let n of[-1,1]){for(let t=0;t<4;t++)e.box(M,n*.555,.541+t*.052,-2.466,.211,.013,.022,0,.42),e.box(j,n*.528,.988-t*.018,-1.668-t*.123,.321,.024,.076,0,-.105);t.box(L,n*.697,.631,-2.46,.033,.119,.017),e.box(M,n*.834,.948,-1.929,.066,.052,.695,0,-.145),e.box(j,n*.859,.946,-1.929,.024,.054,.719,0,-.145),e.box(j,n*1.031,.89,1.358,.082,.365,.758),e.box(M,n*1.063,1.048,1.347,.037,.029,.716),e.box(P,n*1.067,.822,1.347,.027,.017,.639),e.box(N,n*1.038,1.403,1.719,.108,.864,.267,0,-.51);for(let t=0;t<7;t++)e.box(M,n*1.095,1.117+t*.085,1.874-t*.047,.029,.042,.261,0,-.229);e.box(j,n*1.005,1.209,2.053,.127,.913,.139,0,.217),e.box(F,n*1.071,1.227,2.078,.029,.804,.066,0,.217),t.box(0xff3929,n*1.008,1.483,2.189,.091,.294,.022,0,.217),e.box(j,n*1.022,.455,0,.336,.077,1.937);for(let t=-6;t<=6;t++)e.box(M,n*1.102,.496,t*.136,.143,.01,.044);e.box(P,n*1.19,.462,0,.014,.025,1.816),t.box(L,n*1.198,.46,.056,.01,.011,.858),e.tube(M,n*.967,1.319,.864,.024,.504),e.tube(P,n*.967,1.319,.864,.03,.293);for(let t of[1.075,1.564])e.tube(j,n*.967,t,.897,.035,.097,0,z)}e.box(j,0,2.106,-.541,1.689,.091,.218),e.box(M,0,2.146,-.545,1.55,.032,.207),e.tube(j,0,2.235,-.536,.147,.188,0,z),e.tube(M,0,2.235,-.619,.125,.064,0,z),t.tube(I,0,2.235,-.659,.094,.018,0,z);for(let n of[-1,1]){e.box(j,n*.402,2.176,-.549,.438,.101,.172);for(let e of[.295,.497])t.box(e<.4?R:L,n*e,2.177,-.639,.165,.055,.016);e.tube(M,n*.79,2.112,.02,.029,1.28,0,z);for(let t of[-.314,.56])e.box(j,n*.788,2.102,t,.118,.091,.11)}}function A(e,t,n){let r=-n*.142;e.box(M,r,-1.228,.084,.025,.238,1.394),e.box(j,r-n*.014,-1.236,.084,.021,.195,1.357);for(let t of[-.505,.676])e.box(P,r-n*.037,-1.218,t,.058,.139,.049),e.tube(M,r-n*.065,-1.218,t,.029,.021,z);e.tube(M,r-n*.068,-1.217,.085,.025,.593,0,z),e.tube(P,r-n*.068,-1.217,.085,.033,.444,0,z);for(let t of[-.192,.362])e.box(j,r-n*.036,-1.219,t,.081,.096,.066);for(let i of[-.414,.571])e.box(M,r,-1.438,i,.027,.063,.321),t.box(I,r-n*.016,-1.436,i,.009,.031,.246)}var j,M,N,P,F,I,L,R,z,he=e((()=>{_(),j=924712,M=6322568,N=330512,P=0xad7040,F=0xe78524,I=0xffebc7,L=0xff9e42,R=9038074,z=Math.PI/2}));function ge(e,t){e.soft(V,0,.784,-1.449,1.96,.415,.49),e.soft(G,0,.873,-1.343,1.89,.235,.29),e.soft(H,0,.923,-1.34,1.84,.21,.245),e.box(U,0,.92,-1.149,.985,.177,.047,0,-.45),e.box(H,0,.922,-1.125,.971,.166,.017,0,-.45),e.box(H,0,.777,-1.17,1.79,.071,.054),t.box(J,0,.795,-1.139,1.75,.005,.007);for(let n of[-1,1]){e.box(K,.695*n,.932,-1.159,.335,.146,.062,0,-.42);for(let t=0;t<14;t++)e.box(V,n*(.545+t*.012),.93,-1.124,.006,.113,.012,0,-.42);for(let r of[.061,.051,.044])(r===.051?t:e).tube(r===.051?J:r>.051?H:G,.79*n,.926,-1.124,r,.14-r*1.4,0,X-.42);t.box(q,.79*n,.935,-1.083,.004,.028,.006,.29,-.42);for(let e=0;e<7;e++)t.box(e<5?Y:3697520,(.57+e*.027)*n,.831,-1.16,.019,.008,.009);for(let t of[.51,.864])e.tube(G,t*n,.9,-1.186,.01,.016,0,X-.42)}}function _e(e,t){for(let n of[-1,1]){let r=n*.467;e.soft(V,r,.749,1.106,.82,.256,.782),e.soft(K,r,1.266,1.448,.847,1.02,.31),e.soft(V,r,1.728,1.472,.52,.398,.339);for(let t=0;t<6;t++)e.soft(V,r,1.008+t*.087,1.291,.607,.07,.093);e.box(U,r,1.565,1.276,.567,.012,.025),e.soft(V,n*.44,.807,.048,.124,.148,.685),t.box(J,n*.44,.884,.047,.023,.006,.385)}e.soft(V,0,.667,.049,.83,.263,.927),e.soft(V,0,1.021,.434,.86,.72,.257),e.soft(K,0,1.165,.353,.694,.446,.107),e.soft(V,0,1.34,.327,.53,.058,.101),e.soft(U,0,1.359,.293,.42,.006,.051),t.box(J,0,1.364,.568,.648,.009,.009),e.soft(V,0,1.987,1.268,1.84,.125,.636);for(let n of[-1,1])e.box(W,.856*n,2.018,.231,.238,.169,1.544),e.box(H,.756*n,1.968,.23,.085,.066,1.533),e.box(U,.711*n,1.97,.23,.012,.041,1.544),e.box(G,n*.77,1.928,.39,.078,.038,2.072),t.box(q,n*.77,1.907,.39,.015,.01,2.066),e.soft(U,n*.624,1.917,.245,.044,.043,.43);for(let n of[-.55,.968])e.box(V,0,1.932,n,1.505,.076,.092),t.box(n>0?Y:J,0,1.891,n,1.44,.007,.014);for(let n of[-1,1]){for(let t of[.058,.432])e.tube(G,n*.624,1.953,t,.03,.103),e.tube(V,n*.624,1.9,t,.016,.011);e.tube(G,n*.45,1.924,1.167,.109,.035),e.tube(V,n*.45,1.9,1.167,.093,.025),t.tube(q,n*.45,1.882,1.167,.063,.014)}}function B(e,t){e.onBeforeCompile=e=>{e.uniforms.sweep=t;let n=`varying vec3 panel;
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
    `)}}function ve(e){let t=new s;t.name=`Elliott Air · `+e.code;let r=new s;r.position.y=-x,t.add(r);let i=new n,o=new n,c=D(e),u=new a(0);i.shape(k([[-2.42,.72,.518,.779],[-2.13,.986,.328,.884],[-1.34,1.047,.29,.943],[-.86,1.084,.28,.502],[.81,1.084,.28,.502],[1.31,1.076,.283,.938],[2.19,.976,.371,.98],[2.39,.859,.58,.89]]),V,0,0,0),i.shape(k([[-2.423,.737,.699,.801],[-2.111,.983,.766,.919],[-1.611,1.031,.839,.985],[-1.38,1.033,.89,.986]]),W,0,0,0),i.shape(k([[-.76,.873,1.942,2.008],[-.47,.967,1.934,2.106]]),W,0,0,0),i.shape(k([[.918,.979,1.93,2.105],[1.124,.981,1.929,2.112],[1.682,.911,1.879,2.02],[2.222,.858,.923,1.05]]),W,0,0,0),c.pane(r,1.55,1.51,0,2.028,.223,0,X),i.soft(V,0,2.104,1.27,.143,.172,.57),i.soft(V,0,2.283,1.265,.282,.293,1.005),o.box(J,0,2.231,1.265,.296,.037,1.013),C(i,o),ce(r,e.code),te(r),me(i,o),_e(i,o),ge(i,o),i.soft(W,0,1.019,1.92,1.921,.439,.698),o.box(0xff2542,0,.817,2.388,1.664,.074,.037);for(let e of[-1,1])i.box(V,e*.951,1.47,-1.143,.099,1.384,.104,0,.703),i.box(U,e*.905,1.47,-1.138,.017,1.378,.092,0,.703),o.box(J,e*.891,1.47,-1.101,.009,1.36,.032,0,.703),i.box(V,e*.961,1.462,1.653,.123,1.35,.172,0,-.51),i.box(W,e*1.002,1.46,1.735,.108,1.315,.153,0,-.51),i.box(V,e*.972,1.461,.948,.094,1.033,.103),i.soft(W,e*.991,.886,1.331,.128,.334,.713),i.soft(G,e*.978,.36,0,.279,.144,2.243),o.box(Y,e*1.122,.366,0,.018,.029,2.135),o.box(J,e*1.011,1.896,.442,.016,.023,2.117),c.pane(r,.591,1.027,e*.971,1.461,1.198,e*X);c.pane(r,1.891,1.363,0,1.465,-1.147,0,.703);let d=new y;d.setAttribute(`position`,new l([-.955,.931,-1.58,-.955,.931,-.705,-.955,1.995,-.705],3)),d.setAttribute(`uv`,new l([0,0,1,0,1,1],2));let f=new s;r.add(f);for(let e of[-1,1]){let t=e<0?f:new s;e>0&&r.add(t),t.position.set(e*.964,1.938,0);let i=new n,a=new n;i.soft(W,0,-1.21,.084,.179,.566,1.677),i.soft(V,-e*.084,-1.203,.084,.098,.496,1.62),i.box(V,0,-.911,.084,.157,.076,1.686),i.box(V,0,-.453,-.708,.071,.947,.082),i.box(V,0,-.453,.882,.071,.947,.076),i.box(U,0,-.049,.084,.125,.113,1.642),i.box(V,.091*e,-1.16,.084,.019,.256,1.583);for(let t=0;t<10;t++)i.box(W,.102*e,-1.184+t%2*.058,-.615+t*.059,.009,.059,.059);for(let t=0;t<5;t++)i.box(G,.103*e,-1.187,.535+t*.052,.016,.084,.017,0,-.46);i.box(U,.105*e,-1.283,.082,.007,.007,1.568),a.box(J,.097*e,-1.369,.086,.013,.038,1.54),a.box(J,-e*.137,-1.072,.111,.008,.011,1.214),i.soft(G,.096*e,-1.029,.598,.065,.046,.261),A(i,a,e),B(i.mesh(t).material,u),a.mesh(t,!0),c.pane(t,1.593,.89,0,-.489,.087,e*X);let o=new h(d,c.material);o.scale.x=-e,r.add(o)}B(i.mesh(r).material,u),o.mesh(r,!0);let p=oe(r,e);return{root:t,update(e,n,r,i,a){u.value=n,f.rotation.z=-1.97*e,p(n,r,i),c.update(a,i,t.position,n)}}}var V,H,U,W,G,K,q,J,Y,X,ye=e((()=>{_(),t(),se(),le(),ne(),O(),S(),he(),V=1056041,H=528407,U=0xcc8243,W=0xea8e29,G=6453385,K=2441297,q=0xffdfaa,J=0xffae3e,Y=8912127,X=Math.PI/2}));function be(e,t){e.traverse(n=>{if(!(n instanceof h)||n.parent?.parent!==e)return;let r=n.material;r instanceof b&&r.vertexColors&&(r.onBeforeCompile=e=>{e.uniforms.dim=t;let n=`varying vec3 trim;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Z),e.fragmentShader=n+`uniform float dim;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,Q+`
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>`cabin-trim`)})}var Z,Q,xe=e((()=>{_(),Z=`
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
`})),$,Se=e((()=>{$=`// panel is measured from the floor in the shared cab enamel shader.
// The pillars and header continue behind the narrow light guides.
if(railAmount>0. && panel.y>.9 && panel.z<-.46){
  vec2 axis=vec2(cos(.703),sin(.703));
  vec2 offset=panel.yz-vec2(1.47,-1.138);
  float depth=dot(offset,vec2(-axis.y,axis.x));
  bool strut=abs(abs(panel.x)-.951)<.057 && abs(depth)<.058;
  bool header=panel.y>1.87 && panel.z>-.761 && panel.y<2.01;
  if(strut || header){
    // A narrow return turns towards the sky beside the glazing seal.
    float across=strut?depth+.046:panel.z+.76;
    float along=strut?dot(offset,axis)-.024:panel.x;
    float seal=strut?.011:.026;
    float reveal=strut?.052:.176;
    float ridge=exp(-abs(across-seal)*372.);
    float welt=exp(-abs(across-seal-.005)*320.);
    float bounce=exp(-abs(across-reveal)*(strut?58.:18.));
    float joint=abs(abs(along)-.408);
    float cover=smoothstep(.005,.013,joint)*(1.-smoothstep(.58,.68,abs(along)));
    float paint=smoothstep(.04,.43,diffuseColor.r-diffuseColor.b);
    vec3 metal=outgoingLight*mix(vec3(.58),vec3(.21,.28,.35),paint);
    vec3 brass=vec3(.091,.032,.008)*bounce*cover;
    metal+=brass*(.37+.63*paint)+vec3(.003,.007,.01);
    metal+=ridge*(railReflection*.21+vec3(.033,.043,.047));
    metal*=1.-.82*welt;
    outgoingLight=mix(outgoingLight,metal,railAmount);
  }
}
`}));export{ve as a,fe as c,xe as i,de as l,Se as n,ye as o,be as r,O as s,$ as t};