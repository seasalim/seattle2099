import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{m as t,p as n}from"./analytics-TFV36oj8.js";import{Bt as r,Et as i,F as a,Gt as o,Kt as s,M as c,Rt as l,V as u,Zt as d,_ as f,ct as p,en as m,f as h,in as g,lt as _,ot as ee,q as te,r as v,rn as ne,u as y}from"./three-DD_OUfAr.js";import{N as re,P as ie,R as b,z as x}from"./sound-session-BN9s7Bde.js";import{n as ae,t as oe}from"./air-traffic-MbaV04LN.js";import{a as se,d as S,f as ce,l as le,n as ue,o as C,t as de,u as fe}from"./tideline-CcDqe8Cc.js";import{a as pe,i as me,l as he,n as ge,r as _e,s as ve,t as ye}from"./rail-path-DhxxbSmW.js";function be(e){e&&(w=e)}var w,xe,Se=e((()=>{w=7,xe=()=>w}));function Ce(e,t){let n=Math.floor(e/16)%4,r=e%16,i=0;for(let e of T[t])e<=r&&(i=e);if(t===0){let e=n===1?10:11;n<3&&r>=e&&(i=Math.max(i,e)),n===3&&r>=12&&(i=Math.floor(r))}return i}function we(){let e=2099;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/0x80000000-1)}function Te(e){let t=we();function n(n,r,i,a=!1){let o=0,s=a?120:184,c=1,l=1,u=0;for(let d=0;d<12e3;d++){o+=ke*(i+s)/E,s*=a?.984:.9968;let f=t();u+=.45*(f-u);let p=Math.sin(o)+.32*Math.sin(o*1.86),m=a?.47*p*c+1.62*(f-u)*l:p*c+f*l*.42;e[(n+d)%O]+=m*r*Math.min(1,d/12),c*=a?.9991:.99947,l*=a?.99948:.986}}function r(n,r,i){let a=0,o=0;for(let s=0;r>1e-4;s++){let c=t();o=.67*o+c-a,e[(n+s)%O]+=(o-.65*c)*r,a=c,r*=i}}for(let e=0;e<4;e++){let t=16*e*D;for(let e of T[0])e===4||e===12?n(t+e*D+245,e===4?.19:.22,188,!0):n(t+e*D,e===6?.19:.27,54);e!==3&&n(t+(e===1?10:11)*D,.16,54),n(t+(e%2?7:3)*D+90,.045,201,!0);for(let n=0;n<16;n+=2){let i=n===14&&e!==3;r(t+n*D+(n%4?110:0),i?.12:n%4?.082:.055,i?.99961:.9986)}}r(0,.14,.99988),n(61*D,.12,182,!0),n(62*D,.18,128),n(63*D,.21,89)}function Ee(e,t){let n=we();function r(r,i,a,o,s=0){let c=E/(440*2**((i-69)/12)),l=new Float32Array(Math.ceil(c*1.08)),u=t?.32:.17+.04*n();for(let e=0;e<l.length;e++){let t=e/l.length;l[e]=2*Math.min(t/u,(1-t)/(1-u))-1+.28*n()}let d=Math.round(a*D),f=0,p=s+.009,m=0;for(let n=0;n<d;n++){let i=t?0:.0034*Math.sin(n*.00138)*Math.min(1,n/7e3),a=m+l.length-c*(1+p+i)+.5,u=Math.floor(a),h=(1-a+u)*l[u%l.length]+(a-u)*l[(u+1)%l.length];l[m]=(h+f)*(t?.484:.497),f=h,m=(m+1)%l.length,p*=s?.9992:.996;let g=Math.min(1,n/39,(d-n)/690);e[(r+n)%O]+=h*g*o}}t?[[28,28,35,40,38,35],[31,31,38,43,40,37],[38,33,38,42,40,38],[33,40,33,45,43,30]].forEach((e,t)=>T[1].forEach((n,i)=>r((16*t+n)*D+80,e[i],[2.8,1.1,1.9,2.6,2.4,1.8][i],[1,.65,.83,1,.78,.72][i],i===3?.05:0))):[[[40,47,52,59],[47,52],[55,59,66],[64],[59,62],[59]],[[43,50,55,59],[50,55],[59,62,67],[66],[62,64],[59]],[[50,57,64,66],[50,57],[54,57,62],[64],[59,62],[57]],[[45,52,57,64],[52,57],[55,61,64],[67],[64],[62]]].forEach((e,t)=>T[2].forEach((n,i)=>{let a=(16*t+n)*D,o=[3.8,.82,2.7,2.95,1.55,2.15][i];e[i].forEach((e,t)=>r(a+t*151,e,o,[.57,.32,.55,.92,.68,.72][i],i===3?.058:0))}));let i=0,a=0,o=0;for(let n=-2400;n<O;n++){let r=e[(O+n)%O];i+=(t?.006:.024)*(r-i);let s=(r-i)*(t?1.3:3.4),c=s/(1+Math.abs(s));a+=(t?.32:.67)*(c-a),o+=.17*(a-o),n>=0&&(e[n]=t?.26*a:.116*(a+.9*(a-o)))}}function De(e,t){let n=e.createBuffer(t===4?2:1,O,E),r=n.getChannelData(0);t===1?Te(r):Ee(r,t===2);let i=r.slice(),a=t===4?n.getChannelData(1):void 0;for(let e=0;e<O;e++)r[e]+=i[(e+O-943)%O]*.11+i[(e+O-1603)%O]*.07,a&&(a[e]=i[e]*.92+i[(e+O-D*3)%O]*.22+i[(e+O-619)%O]*.15);return n}function Oe(e,t,n){let r=new Map,i=new Map,a,o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=215,o.Q.value=6;let s=e.createGain();s.gain.value=0,n.connect(o).connect(s).connect(t);let c=0,l=0,u=0;function d(t){let n=i.get(t);n&&(n.gain.setTargetAtTime(0,e.currentTime,.003),n.source.stop(e.currentTime+.018),i.delete(t))}function f(n){let f=n?.inside?n.train:0;f!==c&&(s.gain.setTargetAtTime(.36*f,e.currentTime,.13),o.frequency.setTargetAtTime(145+120*f,e.currentTime,.18),c=f);let p=n&&n.level>0?n.mask:0,m=n&&p?n.level:0;if(a!==void 0&&p&&n?.sync?.(e.currentTime-a),l===p&&u===m)return;l=p,u=m;for(let e of i.keys())e&p||d(e);if(!p||!n){a=void 0;return}a??=e.currentTime-n.time;for(let t of[1,2,4])p&t&&!r.has(t)&&r.set(t,De(e,t));let h=e.currentTime;for(let o of[1,2,4]){if(!(p&o))continue;let s=i.get(o);if(!s){let n=e.createBufferSource();n.buffer=r.get(o),n.loop=!0;let c=e.createGain();c.gain.value=0,n.connect(c).connect(t),n.start(h,(h-a)%10),s={source:n,gain:c.gain},i.set(o,s)}s.gain.setTargetAtTime(n.level,h,.012)}}return{update:f}}var T,E,D,O,ke,Ae=e((()=>{T=[[0,4,6,8,12],[0,3,6,8,11,14],[0,3,6,9,12,14]],E=24e3,D=E*60/384,O=D*64,ke=2*Math.PI})),k,je=e((()=>{k=`uniform sampler2D grain;\r
varying vec3 p, point, axis;\r
\r
float line(float d,float w,float pixel){\r
  return clamp(.5+(w-abs(d))/pixel,0.,1.);\r
}\r
\r
// The sky and lower edge of the copper wing are separated by the glazed\r
// gallery. Reflected mullions stay on the building as the cars go by.\r
vec3 skyline(vec3 at,vec3 ray,float blur){\r
  float x=at.x+4.6*ray.x;\r
  float column=abs(fract((x-61.9)*.239+.5)-.5);\r
  float window=smoothstep(.014,.047+blur*.08,column);\r
  float opening=smoothstep(41.,49.,x)*(1.-smoothstep(77.,85.,x));\r
  float lamp=exp2(-abs(ray.y+.29)*18.);\r
  float sky=smoothstep(-.16,.49,ray.y);\r
  float roof=exp2(-abs(ray.y-.46)*9.);\r
  float skyLight=exp2(-abs(ray.y-.078)*39.);\r
  vec3 c=mix(vec3(.023,.05,.083),vec3(.314,.56,.752),sky);\r
  c+=vec3(.48,.107,.085)*roof*(.38+.31*sin(x*.63));\r
  c+=vec3(.72,.9,1.)*skyLight;\r
  vec3 tubes=mix(vec3(.88,.103,.301),vec3(.058,.633,.59),smoothstep(62.,68.,x));\r
  c+=opening*(tubes*.24+lamp*vec3(1.46,.68,.255))*(.16+.84*window);\r
  c*=1.-.54*opening*(1.-window);\r
  return c;\r
}\r
\r
#ifdef GLAZING\r
void main(){\r
  vec3 v=normalize(cameraPosition-point);\r
  vec3 ray=reflect(-v,normalize(axis));\r
  float edge=pow(1.-clamp(dot(axis,v),0.,1.),3.);\r
  float streak=texture2D(grain,p.xy*vec2(.37,.021)).r;\r
  float rain=texture2D(grain,p.xy*vec2(.136,.145)).r;\r
  float water=smoothstep(.63,.931,streak)*rain;\r
  ray.y+=.04*(streak-.5)+.06*water;\r
  vec3 sky=skyline(point,ray,.03);\r
  float seal=smoothstep(.44,.757,abs(p.y));\r
  vec3 surface=sky*(.59+.67*edge)+vec3(.006,.022,.039);\r
  gl_FragColor=vec4(surface*(1.-.59*seal),.191+.31*edge+.237*seal+.19*water);\r
  #include <colorspace_fragment>\r
}\r
#else\r
uniform sampler2D display;\r
uniform float direction;\r
varying vec3 coat;\r
flat varying float part;\r
\r
vec3 cabin(vec3 n,vec3 v){\r
  vec3 light=coat;\r
  float up=max(0.,n.y*.88+n.x*.31-n.z*.29);\r
  if(part==CABIN){\r
    float panel=abs(fract(p.x*.97+.5)-.5);\r
    float falloff=exp2(-abs(p.y-2.84)*2.97);\r
    float fixture=exp2(-abs(p.y-2.974)*52.);\r
    light*=.17+.61*falloff+.69*fixture+.14*smoothstep(.02,.17,panel);\r
    light+=vec3(.56,.32,.11)*exp2(-abs(abs(p.z)-1.154)*13.)*step(2.9,p.y);\r
  }else{\r
    light*=vec3(.118,.126,.18)+vec3(1.,.64,.29)*(.29+.75*up);\r
    float back=max(0.,dot(n,normalize(vec3(.32,.86,.51))));\r
    float edge=1.-clamp(dot(n,normalize(cameraPosition-point)),0.,1.);\r
    light+=vec3(1.,.49,.124)*back*(.06+.56*edge*edge);\r
  }\r
  return .925*light;\r
}\r
\r
vec3 carriage(vec3 n,vec3 v,vec3 ray,float pixel){\r
  float flecks=texture2D(grain,p.xy*vec2(.127,.657)).r;\r
  float grime=texture2D(grain,p.xy*vec2(.306,.04)).r;\r
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);\r
  float section=abs(fract((abs(p.x)-.011)*.47847+.5)-.5)*2.09;\r
  vec3 base=coat;\r
  float key=clamp(.47+.5*n.y-.24*n.z-.19*n.x,.03,1.);\r
  float under=smoothstep(-.163,.236,p.y);\r
  ray.y+=.026*(grime-.5)+.019*(flecks-.5);\r
  vec3 environment=skyline(point,ray,.79);\r
  if(part==SILL) {\r
    float sweep=smoothstep(2.71,4.62,abs(p.x));\r
    float belt=p.y-.928+.126*sweep;\r
    float enamel=line(belt,.139,pixel)+line(belt+.202,.021,pixel);\r
    base=mix(base,vec3(.96,.109,.012),min(enamel,1.));\r
    float joint=line(section,.011,pixel);\r
    float vent=1.-smoothstep(.085,.111+pixel,abs(p.y-.399));\r
    vent*=smoothstep(.109,.161+pixel,section);\r
    float slots=abs(fract(14.*p.x)-.5);\r
    float rib=mix(smoothstep(.174,.396,slots),.38,smoothstep(.024,.075,pixel));\r
    base*=1.-.66*joint;\r
    vent*=1.-smoothstep(3.01,3.376,abs(p.x))*step(1.012,abs(n.x)+abs(n.y));\r
    float service=step(3.61,abs(p.x))*step(abs(p.z),1.394);\r
    float strip=line(belt,.081,pixel)*service;\r
    base=mix(base,vec3(.012,.027,.044),strip);\r
    base=mix(base,vec3(.018,.032,.049)+vec3(.144,.197,.248)*rib,vent);\r
    base*=.67+.33*smoothstep(.0,.27,1.439-p.y);\r
    base+=vec3(.221,.285,.342)*line(p.y-.518,.013,pixel);\r
    base*=.84+.16*grime;\r
  } else if(part==ROOF){\r
    base*=.69+.31*smoothstep(3.051,3.49,p.y);\r
    base*=1.-.49*line(section,.013,pixel);\r
  }\r
  float finish=part==SILL||part==ROOF?.285:.116;\r
  vec3 c=base*(vec3(.167,.217,.264)+vec3(.54,.555,.569)*key);\r
  c+=environment*(finish+.61*edge)*(.34+base*.82);\r
  c+=vec3(.329,.151,.057)*exp2(-abs(ray.y+.52)*24.)*under;\r
  c*=(.48+.52*under)*(.89+.21*flecks);\r
  return c;\r
}\r
void main(){\r
  vec3 n=normalize(axis);\r
  vec3 v=normalize(cameraPosition-point);\r
  vec3 ray=reflect(-v,n);\r
  float pixel=.002+max(fwidth(p.x),fwidth(p.y));\r
  vec3 color=vec3(0.);\r
  if(part==DESTINATION){\r
    vec2 uv=vec2(.5+sign(p.z)*(p.x-sign(p.x)*1.055)/1.972,\r
                 .5+(p.y-3.261)/.292);\r
    uv.y=.5*uv.y+step(0.,direction)*.5;\r
    color=texture2D(display,uv).rgb*1.49;\r
  }else if(part==OPTIC) {\r
    color=direction*p.x<0.?vec3(2.,2.,1.71):vec3(1.,.016,.004);\r
    if(p.y>2.)color=vec3(1.25,.772,.39);\r
  }else if(part==WINDSCREEN){\r
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);\r
    vec3 reflected=skyline(point,ray,.08);\r
    float glint=exp2(-abs(abs(p.x)-3.564)*30.);\r
    color=vec3(.005,.015,.024)+reflected*(.21+.54*edge)+vec3(.071,.147,.18)*glint;\r
  }else if(part==CABIN||part==FITTING||part==TRAVELLER) color=cabin(n,v);\r
  else color=carriage(n,v,ray,pixel);\r
  float depth=.00231*length(cameraPosition-point);\r
  gl_FragColor=vec4(mix(vec3(.004,.036,.065),color,exp(-depth*depth)),1.);\r
  #include <colorspace_fragment>\r
}\r
#endif\r
`}));function Me(e,t,n,r){let i=[n,r].map(e=>[e,1.57,0,1.43,3.04,3.69]);if(t)for(let[e,n,...r]of He.slice(1)){let a=[t*e,n,...r];t>0?i.push(a):i.unshift(a)}function a(t,n,r){let a=[],o=[],s=r.length;for(let e of z)for(let t=0;t<i.length;t++){let c=i[t],l=c[n],u=c[n+1];for(let n=0;n<s;n++){let[i,d]=r[n],f=a.length/3,p=f-s;a.push(c[0],l+i*(u-l),e*d*c[1]),t&&n&&(e<0?o.push(p-1,p,f,f,f-1,p-1):o.push(p-1,f,p,f,p-1,f-1))}}let l=new y;l.setAttribute(`position`,new c(a,3)),l.setIndex(o),l.computeVertexNormals(),e.shape(l,t,0,0,0)}a(A,2,Ue),a(0xb4cbd8,4,We),t&&(i.splice(t>0?0:i.length-1,1),a(P,3,[[0,.984],[.29,.994],[.73,.989],[1,.97]]))}function Ne(e){let t=[],n=[];for(let n=0;n<4;n++){let r=n===0||n===3?1:-1,i=n<2?1:-1;for(let a=0;a<=3;a++){let o=(n+a/3)*.5*Math.PI;for(let[n,a,s,c]of[[e/2,.828,0,1.528],[e/2-.078,.708,.153,1.566],[e/2-.102,.684,.129,1.489],[e/2-.102,.684,.129,1.397]]){let e=i*(a-s)+s*Math.sin(o);t.push(r*(n-s)+s*Math.cos(o),e,c-.017*e)}}}for(let e=0;e<64;e+=4){let t=(e+4)%64;for(let r=0;r<3;r++)n.push(e+r,t+r,t+r+1,e+r,t+r+1,e+r+1)}let r=new y;return r.setAttribute(`position`,new c(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function Pe(e,t,n,r){let i=r%3==1,a=r%2?1:-1,o=R[r%R.length],s=L[r%L.length],c=(i?.694:1.01)*n,l=(i?2.457:2.059)+Math.sin(r*3.7)*.065,u=i?.931:.572;e.shape(Ke,o,t,l-.147-u,c,.163,u,.24),e.shape(B,o,t-a*.057,l-.175,c,.123,.114,.163),e.shape(B,s,t+.031*a,l,c,.116,.15,.103,-.154*a),e.shape(Ge,r%4?2103584:o,t+.004*a,l+.011,c,.127,.155,.124,.243*a),e.box(s,t+a*.145,l-.028,c,.025,.035,.029,-a*.26),e.shape(B,o,t+.061*a,l-.417,c+.184*n,.089,.202,.087,.42*a),i||e.box(F,t-a*.202,1.539,c,.103,.536,.484,.13*a)}function Fe(e){return[e.clone().rotateY(Math.PI),e]}function Ie(e,t,n,r,i){e.box(0xffc587,n,2.21,0,r,1.93,.096),e.box(0xffedc9,n,3.125,0,r,.132,2.976);for(let a of z){e.box(5324344,n,3.049,1.267*a,r,.074,.121),e.box(0xffedc9,n,2.982,1.16*a,r,.113,.116),e.box(I,n,2.673,.644*a,r,.042,.042),e.box(M,n,1.412,1.548*a,r,.053,.075),e.box(j,n,3.05,1.51*a,r,.096,.103),e.box(N,n,3.356,1.507*a,r,.043,.05);for(let r=0;r<i;r++){let o=n+(r-.5*(i-1))*2.09,s=t*5+r+(a>0?21:0),c=r===(t%2?i-2:1);e.box(s%4?0xffc587:9881822,o,2.218,.107*a,1.92,1.356,.118),e.box(I,o+.635,2.196,.644*a,.037,1.697,.041);for(let t of z)e.box(5324344,o+t*.296,2.574,.643*a,.026,.193,.034),e.box(I,o+t*.296,2.471,.644*a,.092,.024,.039);if(c){for(let t of z)e.shape(Je[a<0?0:1],j,o+.5225*t,2.235,0),e.box(j,o+.919*t,.87,a*1.571,.029,1.078,.022),e.box(M,o+.068*t,2.223,a*1.554,.056,1.59,.068);e.box(j,o,.87,a*1.573,.043,1.09,.024),e.box(j,o,3.265,a*1.512,2.062,.327,.113),e.box(0xf59438,o,3.261,a*1.576,1.965,.285,.018),e.box(M,o,.411,a*1.504,1.908,.061,.121);for(let t of z)e.box(j,o+t*.758,1.233,a*1.567,.108,.196,.032)}else e.shape(qe[a<0?0:1],j,o,2.235,0),s%5!=2&&Pe(e,o-.389,a,s),s%3!=0&&Pe(e,o+.409,a,s+11);e.box(j,o-1.046,2.227,a*1.479,.143,1.657,.115),e.box(M,o-1.046,2.227,a*1.54,.048,1.671,.033)}}}function Le(e){return{lo:e<0?-2.14:-4.27,hi:e>0?2.14:4.27}}function Re(e,t,n){let r=new pe(Ve),{lo:i,hi:a}=Le(t),o=(i+a)/2,s=a-i;Me(r,t,i,a),Ie(r,e,o,s,t?3:4),r.box(j,o,-.042,0,s-.028,.141,2.09),r.box(M,o,3.697,0,s-.294,.054,1.621);for(let e of z){r.box(j,o+e*.31*s,-.246,0,2.31,.507,1.239),r.box(M,o+e*.31*s,-.261,0,1.84,.153,1.37);for(let t of z)for(let n of z)r.box(j,o+e*.31*s+t*.633,-.255,n*.69,.132,.313,.074);if(r.box(j,e>0?a:i,2.179,0,.12,1.823,3.016),t===e)for(let t of z)r.shape(B,j,e*4.391,.991,.724*t,.169,.177,.372),r.shape(B,N,e*4.507,.99,.72*t,.077,.091,.281);else r.box(M,e*4.252,1.716,0,.062,3.239,2.854)}if(e<3){r.box(j,4.67,1.665,0,1.09,3.09,2.387);for(let e=0;e<5;e++)r.box(3227724,4.326+e*.149,1.667,0,.069,3.208,2.613)}return new _(r.geometry(),n)}function ze(e){let t=document.createElement(`canvas`);t.width=512,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#070e14`,n.fillRect(0,0,512,128),n.fillStyle=`#ffb949`,n.font=`bold 51px monospace`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`01  WESTLAKE`,256,33),n.fillText(`01  SEATTLE CTR`,256,97);let i=new h(t);return i.colorSpace=l,new r({vertexColors:!0,defines:he(Ve),uniforms:{grain:{value:re()},display:{value:i},direction:e},vertexShader:`
      attribute float finish;
      varying vec3 p, point, coat, axis;
      flat varying float part;
      void main() {
        point=(modelMatrix*vec4(position,1.)).xyz;
        p=position;
        coat=color;
        axis=mat3(modelMatrix)*normal;

        part=finish;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:k})}function Be(e,t){let n=new u(new i(1,1.491),new r({uniforms:{grain:t.uniforms.grain},defines:{GLAZING:!0},depthWrite:!1,transparent:!0,vertexShader:`
        varying vec3 p, point, axis;
        void main(){
          p=vec3(position.x*length(instanceMatrix[0].xyz),position.y,0.);
          mat4 transform=modelMatrix*instanceMatrix;
          point=(transform*vec4(position,1.)).xyz;
          axis=mat3(transform)*normal;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,fragmentShader:k}),8);n.renderOrder=-1,n.name=`Monorail · laminated windows`,e.add(n);let a=new p,o=[-1,0,0,1].flatMap(e=>{let{lo:t,hi:n}=Le(e);return z.map(e=>new p().makeRotationY(e<0?Math.PI:0).scale(new g(n-t-.162,1,1)).setPosition((t+n)*.5,2.235,e*1.499))});return(e,t)=>{e.updateMatrix();for(let r=2*t;r<2*t+2;r++)n.setMatrixAt(r,a.multiplyMatrices(e.matrix,o[r]));t*2+2===n.count&&(n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere())}}var A,j,M,N,P,F,I,L,R,Ve,z,He,Ue,We,B,Ge,Ke,qe,Je,Ye=e((()=>{v(),ie(),ve(),je(),A=0xc8e2ed,j=594722,M=8164770,N=0xffeabe,P=1320505,F=2310999,I=0xc1863f,L=[0xc18458,8475195,0xd9a37a],R=[1394265,5582133,1382708,9130535,4661316],Ve={SILL:[A],ROOF:[0xb4cbd8],WINDSCREEN:[P],OPTIC:[N],CABIN:[0xffc587,9881822,0xffedc9],FITTING:[I,F,5324344],TRAVELLER:[...R,...L,2103584],DESTINATION:[0xf59438]},z=[-1,1],He=[[2.14,1.57,0,1.43,3.04,3.69],[2.62,1.557,.022,1.417,2.967,3.615],[3.03,1.517,.067,1.396,2.79,3.438],[3.49,1.436,.136,1.357,2.492,3.099],[3.87,1.329,.211,1.316,2.165,2.663],[4.166,1.181,.306,1.248,1.887,2.233],[4.396,.938,.398,1.173,1.664,1.871],[4.532,.649,.502,1.128,1.499,1.631],[4.605,.361,.597,1.094,1.368,1.462],[4.639,0,.669,1.076,1.293,1.352]],Ue=[[0,.32],[0,.69],[.025,.801],[.083,.889],[.182,.939],[.313,.979],[.483,.998],[.938,1],[.98,.998],[1,.984]],We=[[0,.97],[.1,.972],[.419,.958],[.621,.918],[.806,.844],[.944,.701],[1,.55],[1,0]],B=new s(1,7,5),Ge=new s(1,7,3,0,2*Math.PI,0,1.53),Ke=new te([[.94,0],[1,.69],[.87,.87],[.43,1],[.21,1]].map(([e,t])=>new ne(e,t)),7),qe=Fe(Ne(2.09)),Je=Fe(Ne(1.045))}));function Xe(e,t){let n=[[2.04,1.55,0,3.68],[2.68,1.55,.03,3.45],[3.57,1.42,.09,2.54],[4.29,1.04,.25,1.68],[4.62,.26,.62,1.27]];for(let r=0;r<3;r++){let i=[],a=[];for(let[e,[o,s,c,l]]of n.entries()){let n=[c,1.37-.11*(o-2.04),l-.22,l];for(let e of[0,1]){let a=r===2&&e?.73:1;for(let c of[-1,1])i.push(o*t,n[r+e],c*s*a)}if(e)for(let n of[0,2,1,3]){let r=4*e+n,i=4*e+[2,0,3,1][n];t>0?a.push(r-4,i-4,i,r-4,i,r):a.push(r-4,i,i-4,r-4,r,i)}}let o=new y;o.setAttribute(`position`,new c(i,3)),o.setIndex(a),o.computeVertexNormals(),e.shape(o,r===1?nt:H,0,0,0)}for(let n of[-1,1])e.box(tt,3.03*t,.85,n*1.48,1.87,.32,.11),e.dot(0xfff3cf,4.41*t,.94,n*.68,.206,.244,.28);e.box(V,4.61*t,.92,0,.074,.61,.5)}function Ze(e,t,r,i,a){let o=new n,s=r?6.33:8.54,c=-r*1.107;o.box(H,c,.74,0,s,1.48,3.08),o.box(nt,c,2.29,0,s,1.7,3.07),o.box(H,c,3.32,0,s,.48,3.1),o.box(H,c,3.61,0,s,.16,2.49),o.box(V,c,-.247,0,s-.35,.502,1.07),o.box(et,c,3.694,0,s-.39,.052,1.81);let l=r?3:4;for(let e of[-1,1]){o.box(tt,c,.854,1.55*e,s,.391,.078),o.box(0xffdb8c,c,3.53,1.343*e,s,.224,.29);for(let n=0;n<l;n++){let r=c+(n-(l-1)/2)*2.045;o.box((t+n)%3==0?8247036:0xffae4e,r,2.286,1.543*e,1.738,1.264,.063),o.box(0xffe4ac,r,3.723,.404*e,1.585,.043,.67)}}if(r&&Xe(o,r),t<3){o.box(V,4.87,1.75,0,1.29,3.08,2.22);for(let e=-1;e<=1;e++)o.box(et,4.716+e*.24,1.74,0,.092,3.31,2.42)}let u=o.mesh(e,!0);return u.material.onBeforeCompile=e=>{e.uniforms.clock=i,e.uniforms.direction=a,e.vertexShader=`uniform float clock, direction;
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
    `)},u}function Qe(e,t,n,r,i){let o=t===0?-1:+(t===3),s=i?Re(t,o,i):Ze(e,t,o,n,r);if(i&&e.add(s),s.name=`Monorail · car `+(t+1),!o)return{body:s};let c=new a,l=new a;for(let e of[c,l]){let t=new b;for(let n of[-1,1]){let r=i?.99:1.18,a=n*(i?.72:.81);t.add(o*4.65,r,a,e===c?0xffd795:0xff3822,e===c?3.54:1.87),t.add(o*4.77,r+.08,a,e===c?0xdffefe:0xff351b,.54,3.1)}t.attach(e),s.add(e)}return{body:s,head:c,tail:l,end:o}}function $e(e,t=!1){let n=new m(0),r=new m(1),i=t?ze(r):void 0,a=i?Be(e,i):void 0,o=Array.from({length:4},(t,a)=>Qe(e,a,n,r,i));return(e,t,i=!1,s)=>{n.value=e,r.value=i?-1:1;for(let e=0;e<o.length;e++){let{body:n,head:i,tail:c,end:l}=o[e],u=t+(e-1.5)*9.25,d=ee.clamp(u/26,0,Math.PI/2);n.position.set(70+Math.min(0,u)+26*Math.sin(d),8,39+26*Math.cos(d)-Math.max(0,u-13*Math.PI)),n.rotation.y=d,a?.(n,e),e===1&&s&&(s.copy(n.position).y+=3),i&&c&&l&&(i.visible=l*r.value<0,c.visible=!i.visible)}}}var V,et,H,tt,nt,rt=e((()=>{v(),x(),t(),Ye(),V=1121838,et=4612984,H=0xc8e2ed,tt=0xff6424,nt=1190723})),it,at=e((()=>{it=`varying vec2 local;\r
varying vec3 tint;\r
varying float seed;\r
uniform float time;\r
uniform sampler2D grain;\r
float field(vec2 v) {\r
  vec2 u=fract(v);\r
  return texture2D(grain,(floor(v)+u*u*(3.-2.*u)+.5)/256.).r;\r
}\r
void main(){\r
  float d=dot(local,local);\r
  float gate=1.-smoothstep(.012,.245,d);\r
  if(gate<.004)discard;\r
  vec2 v=local*vec2(5.,2.)+vec2(seed*.8,seed*3.);\r
  v.x-=time*(.024+.015*cos(seed));\r
  v.y+=time*.014;\r
  float a=field(v);\r
  vec2 v2=mat2(1.73,1.26,-1.26,1.73)*v+vec2(12.,4.);\r
  float b=field(v2+vec2(time*.021,0.));\r
  float c=field(v*5.58+b*1.57);\r
  float n=.48*a+.29*b+.16*c+.07*field(v2*6.4-a*2.2);\r
  float density=smoothstep(.31,.72,n);\r
  vec3 light=mix(tint,tint+vec3(.14,.16,.15),n*.76);\r
  gl_FragColor=vec4(light,gate*(.08+.75*density));\r
}\r
`}));function ot(e){let t=new a;return t.name=`Seattle Center · upper air lanes`,e.add(t),oe(t,{taxis:[{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:.79,bank:.092},{x:0,y:174,z:0,rx:96,rz:83,rate:.134,phase:3.68,bank:.092},{x:0,y:137,z:0,rx:85,rz:96,rate:-.171,phase:2.14,bank:.11}],ferry:{x:0,y:183,z:0,rx:108,rz:102,rate:-.087,phase:1.42,bank:.064},couriers:[{x:0,y:154,z:0,rx:56,rz:48,rate:-.123,phase:3.37,bank:.11},{x:0,y:151,z:0,rx:52,rz:46,rate:-.159,phase:.98,bank:.12}]})}function st(e,t){let n=[[-170,52,96,146,49,4165801],[-194,93,132,116,44,9060959],[-270,78,244,305,72,2590874],[-310,49,291,211,56,0xc95b47],[-368,89,359,239,93,0xa94a49],[-573,142,267,266,92,3767452],[-500,61,248,327,99,3381657],[-295,52,2,209,61,2656940],[-460,69,84,231,77,2596279],[-587,56,161,184,48,0xaf4851],[-730,46,447,285,116,7098762],[-895,151,612,479,113,9976930],[-466,126,744,556,132,3702174],[-101,73,366,325,92,7422615],[-56,84,158,138,57,8549271],[-1307,193,335,882,148,5535894],[-1445,187,486,746,126,7357530],[-1530,153,255,1200,146,3561328],[-1320,32,-312,441,119,9852492],[-1044,53,-640,619,103,4951457],[-160,52,-208,186,46,3764621],[-65,45,-232,173,58,9979768],[156,56,-261,263,57,4100525],[172,64,-116,162,51,9065832],[258,32,154,187,91,4357288],[404,81,79,329,67,0xc24753],[369,53,-227,411,91,4750241],[649,65,-88,311,73,8469304],[227,67,372,391,93,3702428],[113,49,220,174,56,6699371],[106,61,387,281,77,0xb65155],[446,63,441,386,104,3176614],[322,54,-428,382,96,8412732]],a=new u(new i,new r({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`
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
     }`,fragmentShader:it}),n.length),o=new p,s=new f;n.forEach(([e,t,n,r,i,c],l)=>{a.setMatrixAt(l,o.makeScale(r,i,1).setPosition(e,t,n)),a.setColorAt(l,s.setHex(c))}),a.name=`Mist over the avenues`,e.add(a)}var ct=e((()=>{v(),ae(),at()}));function lt(e,t,n){for(let n of[65,69.8])e.box(G,-276,6.849,n,248,1.255,1),e.box(U,-276,7.423,n,248,.154,1.05),t.box(K,-276,6.691,n-.535,248,.058,.071),e.box(W,-399.5,8.38,n,1,1.8,2.7),t.box(0xff5733,-399.5,9.29,n,1,.14,2.7);for(let n=-151;n>=-403;n-=14){e.tube(W,n,3.008,67.4,.592,6.016),e.box(W,n,5.991,67.4,1.15,.468,6.97);for(let t of[-1,1])e.box(G,n,4.578,67.4+t*1.34,.623,.37,3.81,0,-t*.729);t.tube(q,n,1.223,67.4,.72,.085)}for(let r of[-1,1]){let i=67.4+r*6.9;e.box(W,-380,7.58,i,54,.84,5.15),t.box(K,-380,8.06,i-r*2.28,54,.12,.45);for(let t=0;t<11;t++)e.box(W,-404+t*5,6.45,i+r*1.68,.78,12.9,.77);let a=67.4+r*4.8;e.box(4426138,-380,14,a,55,.32,10,0,r*.26),t.box(q,-380,12.86,a+r*4.74,55,.29,.44);for(let e=0;e<12;e++)t.box(e%2?K:7320762,-407+e*4.91,14.22,a,.37,.24,10,0,r*.26),e%2&&n.add(-407+e*4.91,13.22,a+r*4.74,q,3.1)}t.box(0xffeeb9,-380,15.44,67.4,56,.44,1.2);for(let e=0;e<7;e++)n.add(-401+e*8,15.81,67.4,K,4.3);e.box(U,-423,10,65,31,20,29),e.box(W,-423,20,65,31.5,.54,29.5);for(let n=0;n<5;n++)t.box(n===4?q:0xbc7d3d,-423,4+n*3.7,65,31.2,.62,29.2),e.box(U,-433+n*5,21.3,66,3.7,2.2,12)}function ut(e,t,s){for(let e of[-400,39]){t.box(W,e,3.25,67.4,10,.5,22.6),t.box(U,e,1.5,67.4,10,3,7.2);for(let n of[-1,1])t.box(U,e,1.5,67.4+n*11,10,3,.6),s.box(n<0?q:K,e,3.5,67.4+n*10.8,10,.16,.45)}let c=new n;c.box(9917254,0,.54,0,4.31,.68,1.97),c.box(1122866,-.22,1,0,3.19,.65,1.84),c.box(0xc98349,-.22,1.36,0,2.39,.17,1.79),c.box(0xffcb44,-.27,1.55,0,.43,.23,.95),c.box(0xff341c,-2.1,.81,0,.32,.25,1.83);for(let e of[-1,1])c.box(0xffe7ac,2.09,.81,e*.61,.4,.28,.59);let l=c.mesh(new a,!0),d=new u(l.geometry,l.material,20),f=new u(new i(16,4).rotateX(-Math.PI/2),new r({depthWrite:!1,blending:2,transparent:!0,vertexShader:`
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
      }`}),20);for(let t of[d,f])t.boundingSphere=new o(new g(-180,1,67.4),233),e.add(t);let m=new p;return e=>{for(let t=0;t<20;t++){let n=t%2?-1:1,r=(t*22+8*Math.cos(t*2.7)+(n>0?15:11)*e)%440;m.makeRotationY(n>0?0:Math.PI).setPosition(-180+(r-220)*n,.16,67.4+n*6),d.setMatrixAt(t,m),f.setMatrixAt(t,m)}d.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0}}function dt(e,t,n,a){for(let e of[-1,1]){let r=e<0?q:K;for(let i=0;i<31;i++){let o=24-14*i;if(i%4==0)continue;let s=67.4+11.5*e;t.box(W,o,2.45,s,.25,4.9,.28),t.box(G,o,4.95,s-e*1.1,.3,.18,2.51),n.box(r,o,5.02,s-e*1.8,.54,.25,1.25),a.add(o,5.21,s-e*1.8,r,2.7)}}let o=new m(0),s=new _(new i(451,29).rotateX(-Math.PI/2),new r({uniforms:{train:o},vertexShader:`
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
      }`}));return s.position.set(-181.5,.12,67.4),s.name=`Fifth Avenue · lamplight on wet asphalt`,e.add(s),o}function ft(e,t){let r=new n,i=new n,a=new b;lt(r,i,a);let o=ut(e,r,i),s=dt(e,r,i,a);r.mesh(e).name=`Fifth Avenue · Westlake and twin guideways`,i.mesh(e,!0).name=`Fifth Avenue · running lights`,a.attach(e);let c=$e(e),l=ge-65-13*Math.PI,u=me/1.8+7,d=-1;return e=>{if(e===d)return;d=e;let n=(e+5.2/1.8)%(u*2),r=n>=u,i=_e(n%u*1.8,r),a=r?ge-i.remaining:i.remaining;o(e),s.value=i.x-400,c(e,a-l,r,t)}}var U,W,G,K,q,pt=e((()=>{v(),rt(),x(),t(),ye(),U=1121838,W=4612984,G=8824239,K=0xff952f,q=6353133}));function mt(e){let t=new n,r=new b;t.box(Y,0,1,0,68,3.4,19.5),t.box(J,0,3,0,66,1,19.6),t.box(0xbd6722,0,4.9,0,62,3.1,17.5);for(let e=-5;e<=5;e++)t.box(X,e*6,5,0,1.1,3.5,19.2);for(let[e,n,i]of[[7.8,67,19],[11,60,17]]){t.box(J,0,e,0,n-1,3.3,i-1),t.box(X,0,e+1.5,0,n+1,.5,i+1);for(let a of[-1,1]){t.box(_t,a*n/2,e,0,1,1.9,i-1);for(let o=-5;o<=5;o++){let s=n/11*o;t.box(o%3?0xffeb99:_t,s,e,a*i/2,n/11-.6,2,1),r.add(s,e,a*(i/2+1.2),0xf7972d,4.6,1.45)}}}for(let e of[-1,1]){t.box(Y,e*38,1,0,8,3.4,14),t.box(0xffc05a,e*38,2.7,0,8,.45,14.3);for(let n of[-1,1])t.box(J,e*36,2.9,n*7.5,5,1.5,1.2),t.box(0xff6c1c,e*12,13.6,n*7.2,6.6,1.75,1.8);let n=e*23.4;t.box(J,n,13.6,0,10.4,2.2,14),t.box(0xffe48e,n,15.2,0,10.6,1.6,15.5),t.box(X,n,16.4,0,11.5,.85,16.5),t.box(6193810,n,20.1,0,.78,7.6,.78),t.box(X,n,21.3,0,5.7,.5,.5),r.add(n,24,0,0xff5860,5.2),t.box(J,e*6,15,0,5,4.8,5),t.box(X,e*6,15.6,0,5.2,.8,5.2),t.box(Y,e*6,17.8,0,5.2,.85,5.2)}r.add(0,14,0,2484223,9),t.mesh(e,!0).name=`Elliott Bay ferry`,r.attach(e)}function ht(e){let t=new m(0),n=new m(1),a=new _(new i(180,96),new r({uniforms:{flow:t,speed:n},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}));return a.rotation.x=-Math.PI/2,a.position.set(48,.4,0),e.add(a),(e,r)=>{n.value=Math.abs(r),t.value=2.6*e}}function gt(e,t){let n=new a;n.rotation.y=-Math.PI/2,e.add(n),mt(n);let r=ue(n),i=new a;n.add(i);let o=new b;o.add(-24,15.6,-8.7,3800969,7),o.add(-24,15.6,8.7,0xff243d,7),o.add(39,4.1,0,0xfff9cd,6),o.attach(i);let s=ht(i);return e=>{let a=e*.014,o=Math.cos(a);n.position.set(-790,-18,-220-275*Math.sin(a)),t.copy(n.position).y+=17,i.rotation.y=o<0?Math.PI:0,s(e,o),r(e)}}var J,Y,_t,X,vt=e((()=>{v(),de(),x(),t(),J=877652,Y=1058101,_t=0xffb133,X=0xabcdd1}));function yt(e,t=$,r=1.7){let i=new a;i.position.copy(t),i.rotation.y=r,e.add(i);let s=new n,c=new n,l=new b;for(let e of[-1,1]){let t=e*3.7;for(let n of[-1,1]){let r=n*Math.atan2(12,27);s.box(6189701,n*6,-13.5,t,1.65,Math.hypot(12,27),1.6,r),s.box(e>0?fe:Q,n*6,-13.5,t+.85,.85,Math.hypot(12,27),.4,r),s.box(2373970,n*12,-26.4,t,4,1.2,4)}c.shape(new d(C,.59,5,42),S,0,0,e*1.68)}s.tube(S,0,0,0,2.5,10.4,0,Math.PI/2),s.tube(fe,0,0,5.55,1.5,.7,0,Math.PI/2),s.mesh(i,!0).name=`Great Wheel · hub`,l.add(0,0,6.4,S,13);for(let e=0;e<42;e++){let t=e*Ct,n=Math.sin(t),r=-Math.cos(t);if(l.add(n*C,r*C,2.5,S,6),e%2==0){let i=C/2;c.box(ce(e),n*i,r*i,1.7,.87,C,.45,t);for(let t=7;t<C;t+=4)l.add(n*t,r*t,2.2,ce(e),4.7)}}let f=c.mesh(i,!0);f.name=`Great Wheel · rim`,l.attach(f);let m=new n;m.box(1847368,0,-.22,0,2.35,.44,2.75),m.box(0xffd18c,0,-1.11,0,2.45,1.34,2.85),m.box(S,0,-2.06,0,2.4,.56,2.82);let h=m.mesh(new a,!0),_=new u(h.geometry,h.material,42);_.name=`Great Wheel · gondolas`,_.boundingSphere=new o(new g,C+4),i.add(_);let ee=new p;return e=>{f.rotation.z=e*Math.PI/32;for(let e=0;e<42;e++){let t=f.rotation.z+e*Ct;_.setMatrixAt(e,ee.makeTranslation(C*Math.sin(t),-C*Math.cos(t),0))}_.instanceMatrix.needsUpdate=!0}}function bt(e){let t=new a;t.position.set($.x,-14,$.z),t.rotation.y=Math.atan(.78),e.add(t),xt(t,!0)}function xt(e,t){let r=new n,i=new b;r.box(3490384,-25,-2.2,8,620,4.4,14),r.box(0xffae58,-177.5,.5,2,315,.7,.9),r.box(0xffae58,152.5,.5,2,265,.7,.9);for(let e=-326;e<280;e+=16)Math.abs(e)<20||(r.box(5268597,e,2.4,2,.55,4.8,.55),i.add(e,4.9,2,e%3?Z:Q,6.5));function a(e,t,n,a,o){let s=n/2,c=(1-t)/2;r.box(1781312,e,-2.7,c,n,3.6,t+1),r.box(5333107,e,-.45,c,n+.8,.9,t+1);let l=t-o-8,u=-o-l/2,d=s-7;r.box(2504776,e,4,u,d*2,8,l);for(let n of[-1,1]){r.box(n>0?5137267:2373703,e+n*d/2,9.5,u,Math.hypot(d,4)+2,1,l+2,-n*Math.atan2(4,d)),r.box(a,e+n*d,6.7,u,1.5,.78,l);for(let t=3;t<l-1;t+=5){let i=t%7==0?7357765:t%3?0xffdb8e:a;r.box(i,e+n*d,3.65,u+t-l/2,1.3,4,3.8)}for(let a=6;a<t;a+=12){let t=e+n*(s-1);r.box(3229269,t,1.75,-a,.7,3.5,.7),i.add(t,3.8,-a,a%5?Z:Q,6)}i.add(e+n*s,1,-t,a,8)}r.box(a,e,12.3,u,1.2,.78,l);for(let t=7;t<l-5;t+=13){let n=u+t-l/2;r.box(2504775,e+d/2,10.1,n,6,1.8,8),r.box(a,e+d/2+.7,11.25,n,3,.65,6)}for(let n=3;n<2*d;n+=5)r.box(Z,e-d+n,3.3,-t+8,3.9,4.7,.6)}a(-276,126,60,Z,2),a(-189,94,52,Q,8),a(-97,75,44,Z,4),t&&a(0,78,58,S,29),a(99,63,52,Q,8),a(208,103,68,Z,4),r.mesh(e,!0).name=`Central waterfront`,i.attach(e)}function St(e,t){bt(e);let n=yt(e),r=gt(e,t),i;function a(e){e!==i&&(i=e,n(e),r(e))}return a(0),a}var Z,Q,Ct,$,wt=e((()=>{v(),x(),se(),t(),vt(),le(),Z=0xffb342,Q=8973823,Ct=2*Math.PI/42,$=new g(-765,13,245)}));export{De as _,vt as a,be as b,ft as c,ot as d,$e as f,Oe as g,Ae as h,St as i,ct as l,Ce as m,wt as n,gt as o,rt as p,xt as r,pt as s,yt as t,st as u,Se as v,xe as y};