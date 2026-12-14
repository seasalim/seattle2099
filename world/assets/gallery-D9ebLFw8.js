import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$ as t,E as n,F as r,Gt as i,Kt as a,S as o,Ut as s,V as c,Vt as l,h as u,jt as d,k as f,kt as p,l as m,nt as h,r as g,rt as _,tt as v,u as y,v as b,wt as x,yt as S}from"./three-Dly-fQ4E.js";import{I as C,L as ee,P as w,R as te,g as T,y as E}from"./shoppers-BUJ0vQGT.js";import{i as D,r as O}from"./index-CJt2ZG4r.js";import{i as k,n as A,r as j,t as M}from"./night-lHbZIxuR.js";function N(e,t=!1){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`),i=17,a=()=>((i=Math.imul(i,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let e=0;e<(t?1030:1680);e++)r.fillStyle=t?e%2?`#1c091324`:`#fff4c015`:e%2?`#ffe79225`:`#03151d27`,r.fillRect(256*a(),256*a(),t?1+a()*8:3,t?1+a()*2:4);return e.createPattern(n,`repeat`)}e((()=>{}));function ne(e){let t=document.createElement(`canvas`);t.width=1024,t.height=1024;let r=t.getContext(`2d`);r.scale(t.width/1536,t.height/1536),r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=`#092230`,r.fillRect(0,0,1536,1536);function i(e,t,n,i){r.strokeStyle=i,r.lineWidth=2.5;for(let i=0;i<t;i++){let t=e+i*n*.48;for(let e=-1;e<1536/(2*n)+1;e++)for(let a=1;a<=6;a++)r.beginPath(),r.arc((2*e+i%2)*n,t,n*a/6,Math.PI*1.145,Math.PI*1.855),r.stroke()}}function a(e,t,n,i,a){r.lineWidth=3,r.strokeStyle=a,r.strokeRect(e+12,t+12,n-24,i-24),r.strokeRect(e+19,t+19,n-38,i-38)}i(274,3,68,`#227378`),a(0,0,1536,352,`#d3904b`),r.font=`bold 146px Georgia,serif`,r.shadowColor=`#f99842`,r.shadowBlur=17,r.fillStyle=`#fff2cb`,r.fillText(`PAPER  TIDES`,768,135,1213),r.shadowBlur=0,r.font=`bold 32px Arial`,r.fillStyle=`#ffcd80`,r.fillText(`H A N D  -  F O L D E D     L A N T E R N S`,768,252);for(let e of[111,1425]){r.fillStyle=`#d85a37`,r.beginPath(),r.arc(e,171,51,0,2*Math.PI),r.fill(),r.fillStyle=`#ffe1a0`,r.beginPath();for(let[t,n]of[[-39,-24],[0,2],[36,-36],[12,16],[-4,31],[-9,10]])r.lineTo(e+t,171+n);r.fill()}[[`CRANE`,`$18`],[`ORCA`,`$48`],[`KOI`,`$24`]].forEach(([e,t],n)=>{r.save(),r.translate(512*n,352),r.fillStyle=`#edce94`,r.fillRect(0,0,512,160),a(0,0,512,160,`#a94625`),r.font=`bold 63px Georgia,serif`,r.fillStyle=`#301622`,r.fillText(e,154,83,232),r.fillStyle=`#a42520`,r.fillText(t,381,83,163),r.restore()});let o=r.createLinearGradient(0,512,0,1536);o.addColorStop(0,`#092d3c`),o.addColorStop(.6,`#184856`),o.addColorStop(1,`#091e33`),r.fillStyle=o,r.fillRect(0,512,1536,1024),r.fillStyle=`#e07638`,r.beginPath(),r.arc(1145,901,188,0,Math.PI*2),r.fill(),r.fillStyle=`#ffc876`;for(let e=0;e<11;e++)r.fillRect(942+e*8,808+19*e,356-e*15,4);for(let e=0;e<88;e++){let t=768+735*Math.cos(e*3.738),n=820+280*Math.sin(e*5.78);r.fillRect(t,n,3+e%3,3+e%3)}i(1222,12,89,`#2b8990`),i(1379,8,74,`#c39244`),r.fillStyle=N(r,!0),r.fillRect(0,0,1536,1536);let s=[],c=[],l=[];function u(e,t,n,r,i,a,o,u,d){let f=s.length/3;for(let l of[0,1])for(let f of[0,1])s.push(e+(f-.5)*r,t+(l-.5)*i,n),c.push((a+3+(u-6)*f)/1536,1-(o+3+(d-6)*(1-l))/1536);l.push(f,f+1,f+3,f,f+3,f+2)}u(0,2.941,.811,2.806,.627,0,0,1536,352),u(0,1.651,.183,2.838,1.883,0,512,1536,1024);for(let e=0;e<3;e++)u([-.89,.16,1.13][e],.867,1.827,.351,.105,e*512,352,512,160);let d=new m;d.setAttribute(`position`,new n(s,3)),d.setAttribute(`uv`,new n(c,2)),d.setIndex(l);let f=new y(t);f.colorSpace=p,f.anisotropy=4;let g=new h(d,new _({map:f}));g.name=`Paper Tides · signs and waves`,e.add(g)}function re(){let e=[],t=[],r=[],i=new u,a=729662,o=1590625,s=1124676,c=0xffe4ad;function l(n,a,o,s){e.push(...a,...o,...s),i.setHex(n);for(let e=0;e<3;e++)t.push(i.r,i.g,i.b);r.push(1,0,0,0,1,0,0,0,1)}function d(e,t,n){for(let r=0;r<n.length;r++)l(e,t,n[r],n[(r+1)%n.length])}let f=[[-.548,-.011,.027,.027],[-.488,.008,.102,.071],[-.371,.024,.139,.116],[-.176,.027,.15,.143],[.018,.02,.14,.122],[.221,.004,.098,.084],[.368,-.004,.051,.044],[.455,.016,.027,.028]];for(let e of[-1,1]){let t=(t,n)=>{let[r,i,a,o]=f[t],s=n*Math.PI/5;return[r,i+a*Math.cos(s),e*o*Math.sin(s)]};for(let e=0;e<f.length-1;e++)for(let n=0;n<5;n++){let r=t(e,n),i=t(e+1,n),u=t(e+1,n+1),d=t(e,n+1),f=n===0?o:n<3?s:a;l(n===4||n===3&&e===0?c:f,r,i,u),l(n===4||n===3&&e<3?c:f,r,u,d)}d(c,[-.552,-.012,0],Array.from({length:6},(e,n)=>t(0,n))),d(a,[.464,.018,0],Array.from({length:6},(e,n)=>t(7,n))),d(c,[-.283,.073,e*.129],[[-.359,.058,e*.12],[-.332,.086,e*.119],[-.255,.112,e*.118],[-.213,.102,e*.123],[-.245,.062,e*.137],[-.307,.052,e*.133]]),d(c,[.136,-.059,e*.092],[[.033,-.088,e*.077],[.143,-.037,e*.101],[.195,.009,e*.098],[.201,-.02,e*.096],[.168,-.073,e*.081],[.101,-.094,e*.061]]),d(265753,[-.398,.009,e*.116],Array.from({length:7},(t,n)=>[-.398+.014*Math.cos(n*.899),.009+.013*Math.sin(n*.899),e*.113])),l(0xffcd6b,[-.404,.016,e*.117],[-.396,.017,e*.117],[-.402,.01,e*.118]),d(o,[.006,.236,e*.028],[[-.098,.151,0],[-.033,.262,0],[.027,.35,0],[.086,.365,0],[.047,.3,0],[.044,.222,0],[.111,.111,0],[.001,.139,e*.054]]);let n=[[-.256,-.036,e*.099],[-.212,-.137,e*.18],[-.111,-.222,e*.23],[-.034,-.218,e*.246],[-.061,-.149,e*.205],[-.125,-.061,e*.098]];d(s,[-.165,-.138,e*.217],n),d(a,[-.153,-.137,e*.151],n);let r=[[.388,.007,e*.025],[.462,.056,e*.139],[.581,.097,e*.241],[.563,.051,e*.128],[.519,.018,e*.034],[.489,.012,0],[.431,.037,0]];d(o,[.51,.069,e*.101],r),d(s,[.513,.018,e*.11],r)}let p=new m;return p.setAttribute(`position`,new n(e,3)),p.setAttribute(`color`,new n(t,3)),p.setAttribute(`crease`,new n(r,3)),p.computeVertexNormals(),p}function ie(e,t){let n=new S(2,2),i=new d({transparent:!0,depthWrite:!1,blending:2,uniforms:{brightness:t},vertexShader:`
      varying vec2 disc;
      varying float star;
      varying vec3 glow;
      void main(){
        disc=position.xy;
        star=step(2.,float(gl_InstanceID));
        glow=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
     uniform float brightness;
     varying vec2 disc;
     varying vec3 glow;
     varying float star;
     void main(){
       float r=dot(disc,disc);
       float spark=1.-smoothstep(.2,.52,abs(disc.x)+abs(disc.y));
       float beam=exp(-r*6.)*.55+star*spark*1.2;
       gl_FragColor=vec4(glow,beam*brightness);
     }`}),a=new r(n,i,30),s=new v,c=new u;for(let e=0;e<a.count;e++)a.setColorAt(e,c.setHex(e===0?1554661:e%3?0xffc34d:7274493));return a.instanceMatrix.setUsage(o),a.name=`Paper Tides · traces of lantern light`,e.add(a),(e,n)=>{a.visible=t.value>0,a.setMatrixAt(0,s.makeScale(.99,.598,1).setPosition(n.x,n.y,1.023)),a.setMatrixAt(1,s.makeScale(.548,.298,1).setPosition(n.x-.125,n.y-.089,1.203));for(let t=2;t<a.count;t++){let r=(t*.618+e*.57)%1,i=t*4.83+e*1.3,o=.16+(r*(.26+.22*Math.sin(t*5.32))+.074)*Math.sin(i),c=1.118+r*(n.y-1.136+.068*Math.sin(t*8)),l=1.396+Math.cos(i)*.216,u=(.011+.022*Math.sin(Math.PI*r))*(.8+.2*Math.cos(7*e+t));a.setMatrixAt(t,s.makeScale(u,u*1.417,1).setPosition(o,c,l))}a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere()}}function ae(e,n,r){let i=new s(0),a=new d({side:2,vertexColors:!0,uniforms:{brightness:n,clock:i,grain:{value:r}},vertexShader:`
   uniform float brightness,clock;
   attribute vec3 crease;
   varying vec3 paper,n,p,line;
   void main(){
    p=position;
    float sway=brightness*smoothstep(.04,.54,p.x);
    p.y+=.092*sway*sin(clock*3.8-5.*p.x);
    p.z+=.024*sway*sin(clock*1.8-3.*p.x);
    paper=color;
    n=normal;
    line=crease;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   uniform sampler2D grain;
   uniform float brightness;
   varying vec3 paper,n,p,line;
   void main(){
    float side=.32+.67*abs(dot(n,normalize(vec3(-.47,.88,.33))));
    float seam=min(line.x,min(line.y,line.z));
    float edge=1.-smoothstep(0.,max(.006,fwidth(seam)*1.04),seam);
    vec2 tex=p.xy+p.z*vec2(.32,.51);
    float fibre=texture2D(grain,tex*vec2(.76,3.12)).r;
    float wash=texture2D(grain,tex*.19).r;
    float paperLight=.68+.26*fibre+.22*wash;
    vec3 lantern=paper*(.52+side)+vec3(.001,.19,.28)*side*side;
    if(paper.r>.4)lantern=vec3(1.54,.83,.26)*(1.04+.29*side);
    vec3 c=mix(paper*vec3(.64,.46,.38)*(.6+side),lantern,brightness);
    float hinge=.1+.6*pow(abs(n.y),3.);
    c+=mix(vec3(.065,.052,.047),vec3(.52,.71,.49),brightness)*edge*hinge;
    gl_FragColor=vec4(c*paperLight,1.);
    #include <colorspace_fragment>
   }`}),o=new h(re(),a);o.name=`Paper Tides · folded orca`,e.add(o);let c=ie(e,n);return(e,r,a)=>{let s=a?0:e,l=r<0?0:a?1:t.smoothstep(r,0,.67),u=r<0?0:a?1:t.smoothstep(r,.14,1.94);n.value=l,i.value=s,o.scale.setScalar(.7+.31*u),o.position.set(.16+.127*u*Math.sin(s*1.18),1.26+u*(.604+.067*Math.sin(s*2.1)),1.4+u*.043*Math.cos(s*1.18)),o.rotation.set(-.184+.205*u*Math.sin(s*2.23),.255*u*Math.sin(s*1.18),-.3*Math.sin(Math.PI*u)+.084*u*Math.cos(s*2.1)),c(s,o.position)}}var oe=e((()=>{g()}));function P(e,t,n,r,i=!1){let a=e.mesh(t,!0);return a.material.customProgramCacheKey=()=>i?`paper shades`:`timber`,a.material.onBeforeCompile=e=>{e.uniforms.grain={value:r},e.uniforms.brightness=n,e.vertexShader=`varying vec3 local,axis;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    local=position;
    axis=normal;`),e.fragmentShader=`uniform sampler2D grain;uniform float brightness;varying vec3 local,axis;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      vec3 p=local;
      vec2 texturePoint=p.xy+p.z*vec2(.28,.82);
      float fleck=texture2D(grain,texturePoint*vec2(.83,1.26)).r;
      float grainLine=texture2D(grain,texturePoint*vec2(.054,.691)).r;
      float shade=.68+.34*fleck+.18*grainLine;
      float up=dot(axis,normalize(vec3(-.3,.84,.51)));
      float warm=exp(-2.5*length(vec3(abs(p.x)-1.33,p.y-2.04,p.z-1.24)));
      float glass=exp(-2.1*length(vec3(abs(p.x)-2.09,p.y-1.79,p.z-.76)));
      float pool=exp(-3.18*length(p-vec3(.16,1.24,1.414)));
      vec3 tint=diffuseColor.rgb;
      ${i?`
       float crease=.45+.49*abs(up)+.39*abs(axis.z);
       float rib=.86+.14*smoothstep(.11,.29,abs(fract(p.y*27.)-.5));
       tint*=1.37*crease*mix(1.,rib,smoothstep(1.,1.32,abs(p.x)));
       tint+=vec3(.046,.018,.004);
      `:`
       tint*=vec3(1.,.77,.61)*(.31+.54*max(up,0.)+.16*axis.z);
       tint+=vec3(1.,.45,.11)*(warm+glass*.72)*(.12+diffuseColor.rgb);
       if(abs(p.y-1.02)<.002){
        float pedestal=min(abs(p.x-.16),min(abs(p.x+.89),abs(p.x-1.13)));
        float shadow=length(vec2(pedestal,p.z-1.396));
        tint*=.19+.81*smoothstep(.225,.387,shadow);
       }
       if(p.z>1.653&&p.y<.825)tint*=.64+.36*smoothstep(.01,.23,.818-p.y);
      `}
      tint+=brightness*pool*vec3(.086,.39,.49);
      diffuseColor.rgb=tint*shade;
    `)},a.name=i?`Folded lanterns`:`Paper Tides · joinery`,a}function F(e,t,r,i,a,o,s){function c(o,s,c,l){let u=new m;u.setAttribute(`position`,new n([...s,...c,...l],3)),u.computeVertexNormals(),e.shape(u,o,t,r,i,a,a,a)}if(s){let e=[0,.16,0],t=[-.28,.36,0],n=[-.425,.295,0];for(let r of[-1,1]){let i=[-.21,0,0],a=[.125,.58,r*.49],s=[.493,.411,0],l=[-.031,.125,r*.159];c(o,i,l,a),c(G,l,[.195,.01,0],a),c(o,e,l,i),c(o,i,[.186,-.042,0],l),c(o,l,[.186,-.042,0],s),c(G,i,t,[-.165,.107,r*.052]),c(o,t,l,[-.165,.107,r*.052]),c(o,n,t,[-.245,.281,r*.021])}}else for(let n of[-1,1]){let s=[-.49,0,0],l=[-.113,0,n*.133],u=[.258,0,0];for(let e of[-1,1]){let t=[-.146,e*.222,0];c(o,s,t,l),c(e<0?G:o,l,t,u),c(o,u,[.543,e*.223,n*.032],[.456,0,n*.075])}c(G,[-.229,.025,n*.116],[-.156,.146,n*.064],[-.066,.062,n*.104]),c(U,[-.04,-.01,n*.122],[.082,-.149,n*.228],[.103,.023,n*.086]),e.dot(H,t-.304*a,r+.037*a,i+n*.073*a,.023*a,.023*a,.015*a)}}function I(e,t,n){let r=[];for(let e=0;e<=18;e++){let t=e/18;r.push(new i(.52+.48*Math.sin(t*Math.PI)+(e%2==0?-.029:.018),t-.5))}let a=new c(r,18);for(let r of[-1,1])for(let i=0;i<3;i++){let o=r*[1.18,1.695,2.49][i],s=[2.23,2.485,2.161][i],c=[1.147,1.335,1.366][i],l=[.169,.222,.184][i],u=[.448,.634,.512][i],d=3.338-s-u/2;e.tube(H,o,s+u*.5+d*.5,c,.008,d),t.shape(a,i%2?U:W,o,s,c,l,u,l);for(let n of[-1,1])e.tube(H,o,s+n*u*.5,c,l*.599,.044),t.tube(W,o,s+n*(u*.5-.031),c,l*.65,.018);e.tube(z,o,s-u*.5-.056,c,.012,.092),e.shape(new b(.017,.039,.148,8),U,o,s-u*.5-.171,c),n.add(o,s,c+l*.82,i===1?0xff4c15:0xffa739,i===2?.313:l*2.48)}}function L(e){let t=new w,n=new w,r=2431270,i=0xd99069,o=2118232,s=0x9d3528,c=-.783,u=.88;function d(e,t,r,i,o){let s=r.clone().sub(t),c=t.clone().lerp(r,.5),l=new b(o,i,s.length(),12);l.applyQuaternion(new x().setFromUnitVectors(new a(0,1,0),s.normalize())),n.shape(l,e,c.x,c.y,c.z)}let f=new l(.041,.003,6,24),p=new l(.021,.004,6,12);for(let e of[-1,1]){let l=.046*e;t.dot(i,.112*e,-.012,0,.024,.047,.026),t.dot(0xc67054,.058*e,-.028,.099,.034,.017,.009),t.dot(r,l,.006,.112,.014,.009,.006),t.dot(G,l+.004,.01,.118,.003,.003,.002),t.box(4269352,l,.043,.111,.045,.009,.01,-.19*e),t.shape(f,z,l,.008,.128),t.box(z,e*.094,.015,.069,.006,.005,.108),t.shape(p,z,.119*e,-.063,.021),t.dot(K,.119*e,-.086,.021,.008,.014,.008),t.dot(r,.096*e,.055,-.008,.034,.087,.079);let u=new a(c+e*.176,1.37,.909),m=new a(c+e*.239,1.104,1.017),h=new a(c+e*.099,1.147,1.2);d(o,u,m,.103,.081),n.dot(o,m.x,m.y,m.z,.085,.085,.085),d(o,m,h,.089,.067),d(s,m.clone().lerp(h,.62),h,.082,.074),d(z,m.clone().lerp(h,.846),m.clone().lerp(h,.875),.08,.079),n.dot(i,h.x-e*.023,1.148,h.z+.029,.059,.042,.048),n.dot(i,h.x-e*.044,1.181,h.z+.044,.029,.014,.028),n.box(s,c+.119*e,1.34,1.035,.043,.261,.024,.112*e),n.dot(z,c+.128*e,1.321,1.058,.015,.015,.01)}t.dot(r,0,.038,-.022,.131,.143,.138),t.dot(i,0,-.012,.013,.106,.125,.107),t.dot(i,0,-.023,.118,.014,.022,.013),t.box(z,0,.011,.126,.021,.004,.005);for(let e of[-1,1])t.box(7614251,e*.012,-.066,.111,.026,.005,.008,.21*e);t.dot(r,0,.16,-.049,.093,.082,.092),t.tube(s,0,.154,-.049,.094,.014),t.tube(z,0,.218,-.057,.006,.275,1.054),t.dot(U,-.117,.284,-.057,.018,.018,.018);for(let e=0;e<7;e++){let n=(e-3)/3;t.dot(r,.086*n,.108-.025*n,.077,.038,.043,.039)}n.tube(i,c,1.484,u,.066,.158),n.dot(o,c,1.358,u,.26,.133,.172),n.shape(new b(.205,.194,.51,16),o,c,1.12,u,1,1,.76),n.tube(s,c,1.465,u,.124,.063),n.box(H,c,1.145,1.044,.316,.344,.039),n.box(z,c,1.291,1.07,.293,.009,.015);for(let e=0;e<10;e++)n.box(G,-.909+e*.028,1.27,1.07,.014,.004,.004);n.shape(new l(.04,.003,5,20),z,c,1.22,1.07),n.box(W,c,1.22,1.076,.028,.028,.006,Math.PI/4);let m=n.mesh(e,!0);m.name=`Lantern maker`;let h=t.mesh(e,!0);h.name=`Lantern maker · brass spectacles`;for(let e of[m,h])e.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`
      #include <color_vertex>
      float facing=dot(normal,normalize(vec3(.55,.6,.84)));
      vColor.rgb*=.52+.54*max(0.,facing);
      vColor.rgb+=vec3(.079,.028,.008)*pow(max(0.,normal.x),3.);`)};return h.position.set(c,1.626,.924),(e,t)=>{h.rotation.set(.264-.34*t+.035*Math.sin(e*1.43),.207+.594*t+.037*Math.cos(e*.96),-.051)}}function R(e){let t=new w,n=new w,r=new ee,i=t.box.bind(t),a=n.box.bind(n),o=new s(0),c=D();i(V,0,1.727,.086,5.61,3.412,.118),i(H,0,2.941,.727,2.964,.752,.143),i(B,0,3.373,.859,5.618,.123,1.543);for(let e of[-1,1]){i(z,e*1.441,2.941,.806,.04,.712,.054),i(z,0,2.941+.343*e,.806,2.903,.038,.056),i(V,e*1.463,1.367,.389,.115,2.539,.542),i(B,e*2.738,1.674,.431,.123,3.321,.731),i(V,e*2.739,1.679,1.491,.12,3.333,.125),i(z,e*2.739,1.657,1.56,.041,3.297,.017);for(let n=0;n<4;n++){let r=.664+n*.642;if(i(B,e*2.102,r,.48,1.212,.071,.617),a(W,e*2.105,r-.028,.801,1.12,.019,.022),n<3)for(let i=0;i<6;i++){let a=e*(1.615+.179*i),o=.235+.215*(.5+.5*Math.cos(i*5+n));t.tube(q[(i+n)%6],a,r+.032+o*.5,.395,.075,o),t.tube(G,a,r+.056+o*.5,.395,.077,.048)}}for(let r=0;r<2;r++){let i=e*(.821+r*.29),a=2.298+.128*Math.cos(4*r+e);t.tube(z,i,(2.598+a)*.5,.493,.003,2.598-a),F(n,i,a,.495,.261,r===1?W:K,!1)}let r=e*2.018;F(n,r,2.006,.993,.614,e>0?U:G,!0),t.tube(z,r,2.726,.993,.004,1.266)}i(V,0,.482,1.426,5.484,.964,.554),i(B,0,.983,1.424,5.571,.074,.733),i(z,0,.993,1.798,5.517,.019,.026);for(let e=0;e<47;e++)i(B,-2.641+.115*e,.454,1.72,.086,.878,.062);i(H,0,.853,1.751,5.532,.163,.054);for(let e of[-.89,.16,1.13]){i(z,e,.867,1.807,.371,.128,.036),t.tube(V,e,1.048,1.396,.263,.057),t.tube(z,e,1.074,1.396,.267,.012),t.tube(H,e,1.089,1.396,.243,.023),t.shape(new l(.221,.004,4,32).rotateX(Math.PI/2),z,e,1.102,1.396);for(let n=0;n<12;n++){let r=n*Math.PI/6;t.box(z,e+.186*Math.cos(r),1.102,1.396+.186*Math.sin(r),.012,.006,.012)}}t.tube(z,.16,1.14,1.396,.011,.097),t.tube(z,.16,1.109,1.396,.081,.021),n.tube(W,.16,1.123,1.396,.052,.009),F(n,-.89,1.13,1.422,.387,U,!0),F(n,1.13,1.26,1.402,.443,W,!1),t.tube(z,1.13,1.159,1.399,.009,.132);for(let e of[-1,1]){for(let t=0;t<4;t++)i(q[t],1.684*e,1.046+.053*t,1.387,.463,.052,.362);F(n,e*1.68,1.247,1.393,.362,K,!0);for(let n=0;n<3;n++){let r=e*(2.058+n*.213),i=.338+.151*Math.sin(n*6+e);t.tube(q[5-n],r,1.016+i*.5,1.433,.091,i),t.tube(z,r,1.016+i*.72,1.433,.095,.038)}}F(n,-.773,1.185,1.239,.195,K,!1),I(t,n,r);let u=L(e);ne(e),P(t,e,o,c);let d=P(n,e,o,c,!0);d.material.side=2,r.attach(e);let f=ae(e,o,c);return(e,t,n)=>{f(e,t,n),u(n?0:e,o.value)}}var z,B,V,H,U,W,G,K,q,se=e((()=>{g(),te(),C(),O(),oe(),z=0xdd974a,B=0x9e4f32,V=6565154,H=1648181,U=0xd44226,W=0xffab43,G=0xffdea2,K=5754813,q=[0xe38630,3497321,0xf0bf80,0xc74429,2592137,7350839]})),J,ce=e((()=>{J=`varying vec3 p;
varying vec3 axis;
uniform sampler2D grain;
float seam(vec2 cell){
  vec2 d=abs(fract(cell)-.5);
  vec2 v=smoothstep(vec2(.456)-fwidth(cell),vec2(.48)+fwidth(cell),d);
  return max(v.x,v.y);
}
void main(){
  float slope=clamp((2.-p.x)/12.,0.,1.);
  float height=p.y+2.15*slope;
  bool hall=p.z<-17.7;
  vec2 st=abs(axis.y)>.8?p.xz:vec2(abs(axis.x)>.7?p.z:p.x,height);
  float noise=texture2D(grain,st*.29).r;
  float grain2=texture2D(grain,st*1.35).r;
  float mark=texture2D(grain,st*.052).r;
  vec3 amber=vec3(1.,.53,.17);
  vec3 mist=vec3(.12,.64,.8);
  float unit=hall?p.x+1.:p.z+1.;
  float mid=hall?p.z+19.75:(p.x>0.?p.x-6.2:p.x+13.2);
  float row=abs(fract(unit/3.)-.5)*3.;
  float edge=hall?2.1:1.23;
  float pool=exp(-.8*row*row-.46*mid*mid);
  float foot=exp(-3.3*abs(abs(mid)-edge));
  float day=(p.x>0.?smoothstep(-14.,-6.,p.z):smoothstep(-17.5,-10.,p.z));
  vec3 lit=vec3(.36,.34,.31)+amber*(pool+.33+foot*.25)+day*mist*1.2;
  vec3 c;
  if(axis.y>.8){
    vec2 q=st*2.5;
    float pattern=mod(floor(q.x)+floor(q.y),2.);
    float fleck=step(.66,grain2);
    c=mix(vec3(.066,.1,.103),vec3(.132,.167,.164),pattern);
    c+=fleck*.097;
    c*=1.-seam(q)*.72;
    float inlay=abs(abs(mid)-.77);
    if(inlay<.026 || abs(inlay-.091)<.01)c=vec3(.55,.305,.117);
    c*=lit*(.8+.53*noise);
    vec3 ray=reflect(normalize(p-cameraPosition),normalize(axis));
    vec3 hit=p+ray*(3.22/max(ray.y,.05));
    float center=hall?hit.z+19.75:(p.x>0.?hit.x-6.2:hit.x+13.2);
    float spot=abs(fract(((hall?hit.x:hit.z)+1.)/3.)-.5)*3.;
    float spec=exp(-pow(abs(center+noise*.32-.16),2.)*3.6-spot*spot*2.1);
    c+=amber*spec*(.06+.36*mark)*smoothstep(.06,.23,ray.y)+foot*amber*.051;
    c+=mist*day*.21*(.2+mark);
    c*=1.-foot*.51;
  }else if(axis.y<-.8){
    c=vec3(.108,.046,.025)*(.65+mark*.65)*(1.-.68*seam(st*vec2(1.,5.)));
    c+=amber*pool*.37;
  }else{
    vec2 q=st*vec2(3.,6.);
    q.x+=.5*mod(floor(q.y),2.);
    c=height<1.?vec3(.021,.106,.117):vec3(.45,.33,.192);
    if(height>2.8)c=vec3(.076,.032,.019);
    c*=1.-seam(q)*.58;
    c*=.5+.19*noise+.44*mark;
    c*=lit*(.55+1.11*smoothstep(.4,2.7,height));
    c+=amber*.21*exp(-4.*abs(height-1.03));
    c*=.42+.58*smoothstep(0.,.35,height);
  }
  c*=.94+.12*grain2;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}\r
`}));function le(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let r=t.getContext(`2d`);r.scale(t.width/2048,t.height/2048),r.textAlign=`center`,r.textBaseline=`middle`;let i=N(r),a=409,o=()=>((a=Math.imul(a,1664525)+0x3c6ef35f)>>>0)/4294967296;function s(e,t,n,i,a){r.fillStyle=e,r.fillRect(t,n,i,a)}let c=`#0a2329`,l=`#ffc06f`,u=`#fff0c4`;for(let[e,t]of[`←   LOWER MARKET`,`EXIT   /   POST ALLEY`,`←   POST ALLEY`,`EXIT   /   PIKE PLACE`,`←   PAPER TIDES`,`MAIN ARCADE   →`,`LOWER LEVEL   01`,`THE GUM WALL   ↑`].entries())r.save(),r.translate(e%2*1024,Math.floor(e/2)*192),s(e<2?`#9f3022`:c,0,0,1024,192),r.strokeStyle=l,r.lineWidth=5,r.strokeRect(11,11,1002,170),r.fillStyle=u,r.font=`bold 100px Space,sans-serif`,r.fillText(t,512,100,933),r.restore();for(let[e,t]of[`ELLIOTT BAY`,`THE SOUND`,`CASCADIA`,`NIGHT FERRY`].entries()){r.save(),r.translate(512*e,768),r.beginPath(),r.rect(0,0,512,1280),r.clip(),s([`#d05b35`,`#176774`,`#93877c`,`#321f46`][e],0,0,512,1280),r.fillStyle=e===2?`#e44520`:`#ffca64`,r.beginPath(),r.arc(e%2?342:151,354,150,0,Math.PI*2),r.fill();for(let e=0;e<30;e++)s(`#ffdfa833`,o()*490,90+o()*400,o()*411,2+o()*6);for(let t=0;t<4;t++){r.fillStyle=[`#7b5051`,`#384353`,`#20404b`,c][t],r.beginPath(),r.moveTo(0,800);for(let n=0;n<=520;n+=5)r.lineTo(n,464+t*65+111*Math.sin(4.8*t+n*.01+e)+o()*14);r.lineTo(520,800),r.fill()}s(`#175562`,0,730,512,550);for(let e=0;e<250;e++)s(e%3?`#0d3543`:`#ffcf8055`,o()*512,730+o()*410,o()*120,2+o()*6);if(e%2){r.fillStyle=c,r.beginPath(),r.moveTo(58,779),r.lineTo(455,779),r.lineTo(391,836),r.lineTo(120,836),r.fill();for(let e=0;e<3;e++){s(u,102+e*48,749-e*38,314-e*96,31);for(let t=0;t<11-e*3;t++)s(c,108+e*48+27*t,757-e*38,20,10)}s(l,249,609,9,79)}s(c,0,1030,512,250),r.fillStyle=u,r.font=`bold 79px Georgia`,r.fillText(t,256,1121,459),r.fillStyle=l,r.font=`bold 34px monospace`,r.fillText(`S E A T T L E  /  99`,256,1209),r.fillStyle=i,r.fillRect(0,0,512,1280),r.restore()}let d=new w,f=new w,g=[],v=[];function b(e,t,n,r,i,a,o=0){let s=Math.cos(o),c=Math.sin(o),l=e>7,u=l?(e-8)/4:e%2/2,p=l?.375:Math.floor(e/2)*192/2048,m=i+(l?.05:.035)*2,h=Math.abs(s)>.5;d.box(3677206,t,n,r,h?m:.094,a+.08,h?.094:m);for(let e of[-1,1])d.box(0xcf984b,t+c*.05,n+e*(a/2+.012),r+s*.05,h?m:.017,.027,h?.017:m);l&&f.box(0xffc27a,t+c*.08,n+a*.53,r+s*.08,h?i*.81:.055,.031,h?.055:i*.81);for(let e of[0,1,3,0,3,2]){let o=e%2,d=e>>1;g.push(t+(o-.5)*i*s+c*.052,n+(d-.5)*a,r-(o-.5)*i*c+s*.052),v.push(u+(.005+o*.99)*(l?.25:.5),1-p-(.005+(1-d)*.99)*(l?.625:.09375))}}let x=Math.PI/2;for(let[e,t]of[[k,3],[j,1]]){let n=M(e),r=e===6.2?-7.18:-11.36;b(t,e,n+3.058,r,2.16,.42,Math.PI),b(e===6.2?4:5,e,n+2.54,r-3.36,2.16,.414);for(let t of[-.87,.87])d.tube(0xaf8148,e+t,n+3.18,r-3.36,.018,.85);let i=e===6.2?3:1;for(let t=0;t<i;t++)for(let i of[-1,1])b(8+(t*2+ +(i===1))%4,e+i*1.125,n+1.94,r-2.82-t*3,.71,1.58,-i*x)}b(0,5.42,2.12,-22.13,3.42,.67),b(2,-16.53,2.28-T,-18.62,3.42,.67,x);for(let e=0;e<5;e++){let t=-8+e*3,n=M(t);e<4&&b(8+e%4,t,n+1.94,-22.13,.82,1.55),b(8+(e+2)%4,t,n+1.94,-17.88,.82,1.55,Math.PI)}b(6,-1,2.47+M(-1),-19.87,3.2,.62,x),b(3,-1.13,2.47+M(-1),-19.87,3.2,.62,-x);for(let e of[-21.13,-18.61])d.tube(0x996b4c,-1.08,3.12+M(-1),e,.022,1.14);b(7,j,2.67-T,-16.64,2.26,.434,Math.PI);for(let e of[-.86,.86])d.tube(0xa88045,j+e,3.35-T,-16.64,.02,1.04);d.mesh(e),f.mesh(e,!0);let S=new y(t);S.colorSpace=p,S.anisotropy=4;let C=new m;C.setAttribute(`position`,new n(g,3)),C.setAttribute(`uv`,new n(v,2)),e.add(new h(C,new _({map:S})))}var ue=e((()=>{g(),C(),A(),E()}));function de(e){let t=new w,n=new w,r=new w;function i(e,i,a,o){let s=M(e),c=(i+a)/2,l=a-i;t.box(0,e,s-.041,c,o,.1,l),t.box(0,e,s+3.96,c,o,.18,l);for(let i of[-1,1]){t.box(0,e+i*(o/2+.08),s+1.95,c,.16,3.92,l);for(let t of[.09,1.04,2.9,3.63])n.box(t===1.04?Z:X,e+i*(o/2-.03),s+t,c,.08,.11,l);r.box(0xff974c,e+i*(o/2-.08),s+1,c,.019,.015,l)}}i(k,-17.8,-6.85,2.38),i(j,-16.6,-11,2.5);for(let[e,i,a]of[[-16.6,-10,-16.6],[-10,2,-17.8],[2,7.39,-17.8]]){let o=(e+i)/2,s=M(o),c=Math.atan2(M(i)-M(e),i-e),l=(i-e)/Math.cos(c);((e,n)=>{for(let r of[-.041,3.93])t.box(0,o,s+r,(e+n)*.5,l,.1,n-e,c)})(-22.2,a);function u(e,i,a,o){let s=(i-e)/Math.cos(c),l=(e+i)*.5,u=M(l);t.box(0,l,u+1.94,a-o*.09,s+.02,4.5,.18,c);for(let e of[.09,1.02,2.81,3.66])n.box(e===1.02?Z:X,l,u+e,a+o*.04,s,.12,.12,c);if(r.box(0xffaa52,l,u+.974,a+o*.102,s,.025,.016,c),e===-10){n.tube(Z,l,u+1.03,a+o*.226,.047,s,c+Math.PI/2);for(let e=-9;e<=1;e+=2)n.box(Y,e,M(e)+.96,a+o*.13,.065,.15,.21)}}u(e,i,-22.2,1),e===-16.6?(u(e,j-1.25,a,-1),u(j+1.25,i,a,-1)):u(e,e===2?k-1.19:i,a,-1)}t.box(0,-16.67,1.95-T,-19.4,.14,3.91,5.6),t.box(0,7.46,1.95,-20,.14,3.91,4.4),t.box(0,-9.93,1.95-T,-17.2,.14,3.91,1.2);function a(e,t,i,a){let o=M(e),s=(i,s,c,l,u,d,f=!1)=>(f?r:n).box(i,e+(a?0:s),o+c,t+(a?s:0),a?d:l,u,a?l:d);s(X,0,3.68,i,.35,.19),s(Z,0,3.52,i,.04,.23);for(let t of[-1,1]){if(a&&e>5)continue;let n=t*(i/2-.098);s(Y,n,1.78,.155,3.55,.19);for(let e of[.18,1,2.7,3.44])s(Z,n,e,.19,.072,.25);for(let e=0;e<6;e++)s($,n-t*(e+1)*.075,2.96+.096*e,.08,.16,.14)}n.tube(Y,e,o+3.33,t,.034,.43),n.tube(Z,e,o+3.11,t,.264,.084),r.dot(Q,e,o+2.997,t,.46,.25,.46),n.tube(X,e,o+2.87,t,.062,.05);for(let r=0;r<9;r++){let i=2*Math.PI*r/9;n.tube(Y,e+.21*Math.cos(i),o+3.04,t+.21*Math.sin(i),.009,.16)}}for(let e of[-8.5,-11.5,-14.5])a(k,e,2.38,!1);for(let e of[-11.5,-14.5])a(j,e,2.5,!1);for(let e=0;e<6;e++)a(-9.5+e*3,-20,4.4,!0);for(let e=0;e<12;e++){let t=-6-e*.33,i=-22+e*.33*.45,a=M(t);n.tube(X,t,a+.48,i,.034,.96),n.box(Z,t,a+.97,i,.36,.061,.17,.177),r.box(0xffb45b,t,a+.916,i,.34,.02,.165,.177)}for(let e of[k,j]){let t=M(e),r=e===6.2?-6.84:-11;n.box(X,e,t+3.36,r-.18,2.5,1.23,.12);for(let i of[-1,1])n.box(Z,e+i*1.132,t+1.36,r-.176,.108,2.72,.14)}let o=t.mesh(e,!0),s=new h(o.geometry,new d({uniforms:{grain:{value:D()}},vertexShader:`varying vec3 p;
      varying vec3 axis;
      void main(){
        p=position;
        axis=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:J}));o.material.dispose(),e.remove(o),e.add(s),n.mesh(e),r.mesh(e,!0),le(e);let c=new f;return c.position.set(j,-T,-22.2),e.add(c),R(c)}var Y,X,Z,Q,$;e((()=>{se(),g(),C(),A(),E(),O(),ce(),ue(),Y=1847345,X=6630937,Z=0xd28e40,Q=0xffcf8b,$=1401436}))();export{de as gallery};