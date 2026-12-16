import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{G as t,W as n,_ as r,ft as i,g as a,lt as o,m as s,p as c,v as l,y as u}from"./shoppers-D0KyXyFw.js";import{$t as d,At as f,B as p,E as m,Ft as h,Jt as g,K as _,Lt as v,P as y,Tt as b,Xt as x,_ as S,at as C,b as w,ct as T,en as E,f as D,j as O,lt as ee,r as k,st as A,u as j}from"./three-BftFOo3i.js";import{d as te,f as ne}from"./tower-lots-CRWnWtWX.js";import{r as M,t as N}from"./stallProps-CFosH0XS.js";import{i as P,r as F}from"./index-DMT08buP.js";import{a as re,i as I,n as L,o as ie,r as R,t as z}from"./night-CuJ6cTB2.js";function ae(e,t=!1){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`),i=17,a=()=>((i=Math.imul(i,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let e=0;e<(t?1030:1680);e++)r.fillStyle=t?e%2?`#1c091324`:`#fff4c015`:e%2?`#ffe79225`:`#03151d27`,r.fillRect(256*a(),256*a(),t?1+a()*8:3,t?1+a()*2:4);return e.createPattern(n,`repeat`)}e((()=>{}));function oe(e){let t=document.createElement(`canvas`);t.width=1024,t.height=1024;let n=t.getContext(`2d`);n.scale(t.width/1536,t.height/1536);let{waves:r,frame:i}=ie(n);[[`CRANE`,`$18`],[`ORCA`,`$48`],[`KOI`,`$24`]].forEach(([e,t],r)=>{n.save(),n.translate(512*r,352),n.fillStyle=`#edce94`,n.fillRect(0,0,512,160),i(0,0,512,160,`#a94625`),n.font=`bold 63px Georgia,serif`,n.fillStyle=`#301622`,n.fillText(e,154,83,232),n.fillStyle=`#a42520`,n.fillText(t,381,83,163),n.restore()});let a=n.createLinearGradient(0,512,0,1536);a.addColorStop(0,`#092d3c`),a.addColorStop(.6,`#184856`),a.addColorStop(1,`#091e33`),n.fillStyle=a,n.fillRect(0,512,1536,1024),n.fillStyle=`#e07638`,n.beginPath(),n.arc(1145,901,188,0,Math.PI*2),n.fill(),n.fillStyle=`#ffc876`;for(let e=0;e<11;e++)n.fillRect(942+e*8,808+19*e,356-e*15,4);for(let e=0;e<88;e++){let t=768+735*Math.cos(e*3.738),r=820+280*Math.sin(e*5.78);n.fillRect(t,r,3+e%3,3+e%3)}r(1222,12,89,`#2b8990`),r(1379,8,74,`#c39244`),n.fillStyle=ae(n,!0),n.fillRect(0,0,1536,1536);let o=[],s=[],c=[];function l(e,t,n,r,i,a,l,u,d){let f=o.length/3;for(let c of[0,1])for(let f of[0,1])o.push(e+(f-.5)*r,t+(c-.5)*i,n),s.push((a+3+(u-6)*f)/1536,1-(l+3+(d-6)*(1-c))/1536);c.push(f,f+1,f+3,f,f+3,f+2)}l(0,2.941,.811,2.806,.627,0,0,1536,352),l(0,1.651,.183,2.838,1.883,0,512,1536,1024);for(let e=0;e<3;e++)l([-.89,.16,1.13][e],.867,1.827,.351,.105,e*512,352,512,160);let u=new j;u.setAttribute(`position`,new O(o,3)),u.setAttribute(`uv`,new O(s,2)),u.setIndex(c);let d=new D(t);d.colorSpace=h,d.anisotropy=4;let f=new T(u,new ee({map:d}));f.name=`Paper Tides · signs and waves`,e.add(f)}function se(){let e=[],t=[],n=[],r=new S,i=729662,a=1590625,o=1124676,s=0xffe4ad;function c(i,a,o,s){e.push(...a,...o,...s),r.setHex(i);for(let e=0;e<3;e++)t.push(r.r,r.g,r.b);n.push(1,0,0,0,1,0,0,0,1)}function l(e,t,n){for(let r=0;r<n.length;r++)c(e,t,n[r],n[(r+1)%n.length])}let u=[[-.548,-.011,.027,.027],[-.488,.008,.102,.071],[-.371,.024,.139,.116],[-.176,.027,.15,.143],[.018,.02,.14,.122],[.221,.004,.098,.084],[.368,-.004,.051,.044],[.455,.016,.027,.028]];for(let e of[-1,1]){let t=(t,n)=>{let[r,i,a,o]=u[t],s=n*Math.PI/5;return[r,i+a*Math.cos(s),e*o*Math.sin(s)]};for(let e=0;e<u.length-1;e++)for(let n=0;n<5;n++){let r=t(e,n),l=t(e+1,n),u=t(e+1,n+1),d=t(e,n+1),f=n===0?a:n<3?o:i;c(n===4||n===3&&e===0?s:f,r,l,u),c(n===4||n===3&&e<3?s:f,r,u,d)}l(s,[-.552,-.012,0],Array.from({length:6},(e,n)=>t(0,n))),l(i,[.464,.018,0],Array.from({length:6},(e,n)=>t(7,n))),l(s,[-.283,.073,e*.129],[[-.359,.058,e*.12],[-.332,.086,e*.119],[-.255,.112,e*.118],[-.213,.102,e*.123],[-.245,.062,e*.137],[-.307,.052,e*.133]]),l(s,[.136,-.059,e*.092],[[.033,-.088,e*.077],[.143,-.037,e*.101],[.195,.009,e*.098],[.201,-.02,e*.096],[.168,-.073,e*.081],[.101,-.094,e*.061]]),l(265753,[-.398,.009,e*.116],Array.from({length:7},(t,n)=>[-.398+.014*Math.cos(n*.899),.009+.013*Math.sin(n*.899),e*.113])),c(0xffcd6b,[-.404,.016,e*.117],[-.396,.017,e*.117],[-.402,.01,e*.118]),l(a,[.006,.236,e*.028],[[-.098,.151,0],[-.033,.262,0],[.027,.35,0],[.086,.365,0],[.047,.3,0],[.044,.222,0],[.111,.111,0],[.001,.139,e*.054]]);let n=[[-.256,-.036,e*.099],[-.212,-.137,e*.18],[-.111,-.222,e*.23],[-.034,-.218,e*.246],[-.061,-.149,e*.205],[-.125,-.061,e*.098]];l(o,[-.165,-.138,e*.217],n),l(i,[-.153,-.137,e*.151],n);let r=[[.388,.007,e*.025],[.462,.056,e*.139],[.581,.097,e*.241],[.563,.051,e*.128],[.519,.018,e*.034],[.489,.012,0],[.431,.037,0]];l(a,[.51,.069,e*.101],r),l(o,[.513,.018,e*.11],r)}let d=new j;return d.setAttribute(`position`,new O(e,3)),d.setAttribute(`color`,new O(t,3)),d.setAttribute(`crease`,new O(n,3)),d.computeVertexNormals(),d}function ce(e,t){let n=new b(2,2),r=new v({transparent:!0,depthWrite:!1,blending:2,uniforms:{brightness:t},vertexShader:`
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
     }`}),i=new p(n,r,30),a=new A,o=new S;for(let e=0;e<i.count;e++)i.setColorAt(e,o.setHex(e===0?1554661:e%3?0xffc34d:7274493));return i.instanceMatrix.setUsage(m),i.name=`Paper Tides · traces of lantern light`,e.add(i),(e,n)=>{i.visible=t.value>0,i.setMatrixAt(0,a.makeScale(.99,.598,1).setPosition(n.x,n.y,1.023)),i.setMatrixAt(1,a.makeScale(.548,.298,1).setPosition(n.x-.125,n.y-.089,1.203));for(let t=2;t<i.count;t++){let r=(t*.618+e*.57)%1,o=t*4.83+e*1.3,s=.16+(r*(.26+.22*Math.sin(t*5.32))+.074)*Math.sin(o),c=1.118+r*(n.y-1.136+.068*Math.sin(t*8)),l=1.396+Math.cos(o)*.216,u=(.011+.022*Math.sin(Math.PI*r))*(.8+.2*Math.cos(7*e+t));i.setMatrixAt(t,a.makeScale(u,u*1.417,1).setPosition(s,c,l))}i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere()}}function le(e,t,n){let r=new x(0),i=new v({side:2,vertexColors:!0,uniforms:{brightness:t,clock:r,grain:{value:n}},vertexShader:`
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
   }`}),a=new T(se(),i);a.name=`Paper Tides · folded orca`,e.add(a);let o=ce(e,t);return(e,n,i)=>{let s=i?0:e,c=n<0?0:i?1:C.smoothstep(n,0,.67),l=n<0?0:i?1:C.smoothstep(n,.14,1.94);t.value=c,r.value=s,a.scale.setScalar(.7+.31*l),a.position.set(.16+.127*l*Math.sin(s*1.18),1.26+l*(.604+.067*Math.sin(s*2.1)),1.4+l*.043*Math.cos(s*1.18)),a.rotation.set(-.184+.205*l*Math.sin(s*2.23),.255*l*Math.sin(s*1.18),-.3*Math.sin(Math.PI*l)+.084*l*Math.cos(s*2.1)),o(s,a.position)}}var ue=e((()=>{k(),re()}));function B(e,t,n,r,i=!1){let a=e.mesh(t,!0);return a.material.customProgramCacheKey=()=>i?`paper shades`:`timber`,a.material.onBeforeCompile=e=>{e.uniforms.grain={value:r},e.uniforms.brightness=n,e.vertexShader=`varying vec3 local,axis;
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
    `)},a.name=i?`Folded lanterns`:`Paper Tides · joinery`,a}function V(e,t,n,r,i,a,o){function s(a,o,s,c){let l=new j;l.setAttribute(`position`,new O([...o,...s,...c],3)),l.computeVertexNormals(),e.shape(l,a,t,n,r,i,i,i)}if(o){let e=[0,.16,0],t=[-.28,.36,0],n=[-.425,.295,0];for(let r of[-1,1]){let i=[-.21,0,0],o=[.125,.58,r*.49],c=[.493,.411,0],l=[-.031,.125,r*.159];s(a,i,l,o),s(J,l,[.195,.01,0],o),s(a,e,l,i),s(a,i,[.186,-.042,0],l),s(a,l,[.186,-.042,0],c),s(J,i,t,[-.165,.107,r*.052]),s(a,t,l,[-.165,.107,r*.052]),s(a,n,t,[-.245,.281,r*.021])}}else for(let o of[-1,1]){let c=[-.49,0,0],l=[-.113,0,o*.133],u=[.258,0,0];for(let e of[-1,1]){let t=[-.146,e*.222,0];s(a,c,t,l),s(e<0?J:a,l,t,u),s(a,u,[.543,e*.223,o*.032],[.456,0,o*.075])}s(J,[-.229,.025,o*.116],[-.156,.146,o*.064],[-.066,.062,o*.104]),s(K,[-.04,-.01,o*.122],[.082,-.149,o*.228],[.103,.023,o*.086]),e.dot(G,t-.304*i,n+.037*i,r+o*.073*i,.023*i,.023*i,.015*i)}}function de(e,t,n){let r=[];for(let e=0;e<=18;e++){let t=e/18;r.push(new d(.52+.48*Math.sin(t*Math.PI)+(e%2==0?-.029:.018),t-.5))}let i=new _(r,18);for(let r of[-1,1])for(let a=0;a<3;a++){let o=r*[1.18,1.695,2.49][a],s=[2.23,2.485,2.161][a],c=[1.147,1.335,1.366][a],l=[.169,.222,.184][a],u=[.448,.634,.512][a],d=3.338-s-u/2;e.tube(G,o,s+u*.5+d*.5,c,.008,d),t.shape(i,a%2?K:q,o,s,c,l,u,l);for(let n of[-1,1])e.tube(G,o,s+n*u*.5,c,l*.599,.044),t.tube(q,o,s+n*(u*.5-.031),c,l*.65,.018);e.tube(H,o,s-u*.5-.056,c,.012,.092),e.shape(new w(.017,.039,.148,8),K,o,s-u*.5-.171,c),n.add(o,s,c+l*.82,a===1?0xff4c15:0xffa739,a===2?.313:l*2.48)}}function fe(e){let t=u(e),n=new N,i=new N,o=2431270,s=t?r(7):0xd99069,l=2309182,d=0x9d3528,p=-.783,m=.88;function h(e,t,n,r,a){let o=n.clone().sub(t),s=t.clone().lerp(n,.5),c=new w(a,r,o.length(),12);c.applyQuaternion(new f().setFromUnitVectors(new E(0,1,0),o.normalize())),i.shape(c,e,s.x,s.y,s.z)}let _=new g(.041,.003,6,24),v=new g(.021,.004,6,12);for(let e of[-1,1]){let t=.046*e;n.dot(s,.112*e,-.012,0,.024,.047,.026),n.dot(0xc67054,.058*e,-.028,.099,.034,.017,.009),n.dot(o,t,.006,.112,.014,.009,.006),n.dot(J,t+.004,.01,.118,.003,.003,.002),n.box(4269352,t,.043,.111,.045,.009,.01,-.19*e),n.shape(_,H,t,.008,.128),n.box(H,e*.094,.015,.069,.006,.005,.108),n.shape(v,H,.119*e,-.063,.021),n.dot(Y,.119*e,-.086,.021,.008,.014,.008),n.dot(o,.096*e,.055,-.008,.034,.087,.079);let r=new E(p+e*.176,1.37,.909),a=new E(p+e*.239,1.104,1.017),u=new E(p+e*.099,1.147,1.2);c(i,l,r,a,.093),i.dot(l,a.x,a.y,a.z,.085,.085,.085),c(i,l,a,u,.083),h(d,a.clone().lerp(u,.62),u,.082,.074),h(H,a.clone().lerp(u,.846),a.clone().lerp(u,.875),.08,.079),i.dot(s,u.x-e*.023,1.148,u.z+.029,.059,.042,.048),i.dot(s,u.x-e*.044,1.181,u.z+.044,.029,.014,.028),i.box(d,p+.119*e,1.34,1.035,.043,.261,.024,.112*e),i.dot(H,p+.128*e,1.321,1.058,.015,.015,.01)}n.dot(o,0,.038,-.022,.131,.143,.138),n.dot(s,0,-.012,.013,.106,.125,.107),n.dot(s,0,-.023,.118,.014,.022,.013),n.box(H,0,.011,.126,.021,.004,.005);for(let e of[-1,1])n.box(7614251,e*.012,-.066,.111,.026,.005,.008,.21*e);n.dot(o,0,.16,-.049,.093,.082,.092),n.tube(d,0,.154,-.049,.094,.014),n.tube(H,0,.218,-.057,.006,.275,1.054),n.dot(K,-.117,.284,-.057,.018,.018,.018);for(let e=0;e<7;e++){let t=(e-3)/3;n.dot(o,.086*t,.108-.025*t,.077,.038,.043,.039)}if(i.tube(s,p,1.484,m,.066,.158),t){let e=new A().makeScale(.939,1.012,.83).setPosition(p,0,m);t.bind(`Oilskin`,e,a(l))}else i.dot(l,p,1.358,m,.26,.133,.172),i.shape(new w(.205,.194,.51,16),l,p,1.12,m,1,1,.76);t||i.tube(d,p,1.465,m,.124,.063),i.box(G,p,1.145,1.044,.316,.344,.039),i.box(H,p,1.291,1.07,.293,.009,.015);for(let e=0;e<10;e++)i.box(J,-.909+e*.028,1.27,1.07,.014,.004,.004);i.shape(new g(.04,.003,5,20),H,p,1.22,1.07),i.box(q,p,1.22,1.076,.028,.028,.006,Math.PI/4);let y=i.mesh(e,!0);y.name=`Lantern maker`;let b=new N;if(t){for(let e of[-1,1])b.shape(new g(.032,.0018,6,24),H,e*.036,-.006,.105),b.box(H,e*.072,-.001,.059,.004,.004,.098),b.dot(Y,e*.088,-.074,.004,.005,.011,.006);b.box(H,0,.002,.105,.011,.003,.003),b.tube(H,0,.081,-.073,.003,.23,1.054),b.dot(K,-.1,.136,-.073,.014,.014,.014)}let x=(t?b:n).mesh(e,!0);t?.bind(`Guest7`,x.matrix),x.name=`Lantern maker · brass spectacles`;for(let e of[y,x])e.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`
      #include <color_vertex>
      float facing=dot(normal,normalize(vec3(.55,.6,.84)));
      vColor.rgb*=.52+.54*max(0.,facing);
      vColor.rgb+=vec3(.079,.028,.008)*pow(max(0.,normal.x),3.);`)};return x.position.set(p,1.626,.924),(e,n)=>{x.rotation.set(.264-.34*n+.035*Math.sin(e*1.43),.207+.594*n+.037*Math.cos(e*.96),-.051),x.updateMatrix(),t?.update(e)}}function pe(e){let t=new N,n=new N,r=new te,i=t.box.bind(t),a=n.box.bind(n),o=new x(0),s=P();i(W,0,1.727,.086,5.61,3.412,.118),i(G,0,2.941,.727,2.964,.752,.143),i(U,0,3.373,.859,5.618,.123,1.543);for(let e of[-1,1]){i(H,e*1.441,2.941,.806,.04,.712,.054),i(H,0,2.941+.343*e,.806,2.903,.038,.056),i(W,e*1.463,1.367,.389,.115,2.539,.542),i(U,e*2.738,1.674,.431,.123,3.321,.731),i(W,e*2.739,1.679,1.491,.12,3.333,.125),i(H,e*2.739,1.657,1.56,.041,3.297,.017);for(let n=0;n<4;n++){let r=.664+n*.642;if(i(U,e*2.102,r,.48,1.212,.071,.617),a(q,e*2.105,r-.028,.801,1.12,.019,.022),n<3)for(let i=0;i<6;i++){let a=e*(1.615+.179*i),o=.235+.215*(.5+.5*Math.cos(i*5+n));t.tube(X[(i+n)%6],a,r+.032+o*.5,.395,.075,o),t.tube(J,a,r+.056+o*.5,.395,.077,.048)}}for(let r=0;r<2;r++){let i=e*(.821+r*.29),a=2.298+.128*Math.cos(4*r+e);t.tube(H,i,(2.598+a)*.5,.493,.003,2.598-a),V(n,i,a,.495,.261,r===1?q:Y,!1)}let r=e*2.018;V(n,r,2.006,.993,.614,e>0?K:J,!0),t.tube(H,r,2.726,.993,.004,1.266)}i(W,0,.482,1.426,5.484,.964,.554),i(U,0,.983,1.424,5.571,.074,.733),i(H,0,.993,1.798,5.517,.019,.026);for(let e=0;e<47;e++)i(U,-2.641+.115*e,.454,1.72,.086,.878,.062);i(G,0,.853,1.751,5.532,.163,.054);for(let e of[-.89,.16,1.13]){i(H,e,.867,1.807,.371,.128,.036),t.tube(W,e,1.048,1.396,.263,.057),t.tube(H,e,1.074,1.396,.267,.012),t.tube(G,e,1.089,1.396,.243,.023),t.shape(new g(.221,.004,4,32).rotateX(Math.PI/2),H,e,1.102,1.396);for(let n=0;n<12;n++){let r=n*Math.PI/6;t.box(H,e+.186*Math.cos(r),1.102,1.396+.186*Math.sin(r),.012,.006,.012)}}t.tube(H,.16,1.14,1.396,.011,.097),t.tube(H,.16,1.109,1.396,.081,.021),n.tube(q,.16,1.123,1.396,.052,.009),V(n,-.89,1.13,1.422,.387,K,!0),V(n,1.13,1.26,1.402,.443,q,!1),t.tube(H,1.13,1.159,1.399,.009,.132);for(let e of[-1,1]){for(let t=0;t<4;t++)i(X[t],1.684*e,1.046+.053*t,1.387,.463,.052,.362);V(n,e*1.68,1.247,1.393,.362,Y,!0);for(let n=0;n<3;n++){let r=e*(2.058+n*.213),i=.338+.151*Math.sin(n*6+e);t.tube(X[5-n],r,1.016+i*.5,1.433,.091,i),t.tube(H,r,1.016+i*.72,1.433,.095,.038)}}V(n,-.773,1.185,1.239,.195,Y,!1),de(t,n,r);let c=fe(e);oe(e),B(t,e,o,s);let l=B(n,e,o,s,!0);l.material.side=2,r.attach(e);let u=le(e,o,s);return(e,t,n)=>{u(e,t,n),c(n?0:e,o.value)}}var H,U,W,G,K,q,J,Y,X,me=e((()=>{k(),l(),s(),ne(),M(),F(),ue(),H=0xdd974a,U=0x9e4f32,W=6565154,G=1648181,K=0xd44226,q=0xffab43,J=0xffdea2,Y=5754813,X=[0xe38630,3497321,0xf0bf80,0xc74429,2592137,7350839]})),he,ge=e((()=>{he=`varying vec3 p;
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
`}));function _e(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.scale(t.width/2048,t.height/2048),n.textAlign=`center`,n.textBaseline=`middle`;let r=ae(n),i=409,a=()=>((i=Math.imul(i,1664525)+0x3c6ef35f)>>>0)/4294967296;function s(e,t,r,i,a){n.fillStyle=e,n.fillRect(t,r,i,a)}let c=`#0a2329`,l=`#ffc06f`,u=`#fff0c4`;for(let[e,t]of[`←   LOWER MARKET`,`EXIT   /   POST ALLEY`,`←   POST ALLEY`,`EXIT   /   PIKE PLACE`,`←   PAPER TIDES`,`MAIN ARCADE   →`,`LOWER LEVEL   01`,`THE GUM WALL   ↑`].entries())n.save(),n.translate(e%2*1024,Math.floor(e/2)*192),s(e<2?`#9f3022`:c,0,0,1024,192),n.strokeStyle=l,n.lineWidth=5,n.strokeRect(11,11,1002,170),n.fillStyle=u,n.font=`bold 100px Space,sans-serif`,n.fillText(t,512,100,933),n.restore();for(let[e,t]of[`ELLIOTT BAY`,`THE SOUND`,`CASCADIA`,`NIGHT FERRY`].entries()){n.save(),n.translate(512*e,768),n.beginPath(),n.rect(0,0,512,1280),n.clip(),s([`#d05b35`,`#176774`,`#93877c`,`#321f46`][e],0,0,512,1280),n.fillStyle=e===2?`#e44520`:`#ffca64`,n.beginPath(),n.arc(e%2?342:151,354,150,0,Math.PI*2),n.fill();for(let e=0;e<30;e++)s(`#ffdfa833`,a()*490,90+a()*400,a()*411,2+a()*6);for(let t=0;t<4;t++){n.fillStyle=[`#7b5051`,`#384353`,`#20404b`,c][t],n.beginPath(),n.moveTo(0,800);for(let r=0;r<=520;r+=5)n.lineTo(r,464+t*65+111*Math.sin(4.8*t+r*.01+e)+a()*14);n.lineTo(520,800),n.fill()}s(`#175562`,0,730,512,550);for(let e=0;e<250;e++)s(e%3?`#0d3543`:`#ffcf8055`,a()*512,730+a()*410,a()*120,2+a()*6);if(e%2){n.fillStyle=c,n.beginPath(),n.moveTo(58,779),n.lineTo(455,779),n.lineTo(391,836),n.lineTo(120,836),n.fill();for(let e=0;e<3;e++){s(u,102+e*48,749-e*38,314-e*96,31);for(let t=0;t<11-e*3;t++)s(c,108+e*48+27*t,757-e*38,20,10)}s(l,249,609,9,79)}s(c,0,1030,512,250),n.fillStyle=u,n.font=`bold 79px Georgia`,n.fillText(t,256,1121,459),n.fillStyle=l,n.font=`bold 34px monospace`,n.fillText(`S E A T T L E  /  99`,256,1209),n.fillStyle=r,n.fillRect(0,0,512,1280),n.restore()}let d=new N,f=new N,p=[],m=[];function g(e,t,n,r,i,a,o=0){let s=Math.cos(o),c=Math.sin(o),l=e>7,u=l?(e-8)/4:e%2/2,h=l?.375:Math.floor(e/2)*192/2048,g=i+(l?.05:.035)*2,_=Math.abs(s)>.5;d.box(3677206,t,n,r,_?g:.094,a+.08,_?.094:g);for(let e of[-1,1])d.box(0xcf984b,t+c*.05,n+e*(a/2+.012),r+s*.05,_?g:.017,.027,_?.017:g);l&&f.box(0xffc27a,t+c*.08,n+a*.53,r+s*.08,_?i*.81:.055,.031,_?.055:i*.81);for(let e of[0,1,3,0,3,2]){let o=e%2,d=e>>1;p.push(t+(o-.5)*i*s+c*.052,n+(d-.5)*a,r-(o-.5)*i*c+s*.052),m.push(u+(.005+o*.99)*(l?.25:.5),1-h-(.005+(1-d)*.99)*(l?.625:.09375))}}let _=Math.PI/2;for(let[e,t]of[[I,3],[R,1]]){let n=z(e),r=e===6.2?-7.18:-11.36;g(t,e,n+3.058,r,2.16,.42,Math.PI),g(e===6.2?4:5,e,n+2.54,r-3.36,2.16,.414);for(let t of[-.87,.87])d.tube(0xaf8148,e+t,n+3.18,r-3.36,.018,.85);let i=e===6.2?3:1;for(let t=0;t<i;t++)for(let i of[-1,1])g(8+(t*2+ +(i===1))%4,e+i*1.125,n+1.94,r-2.82-t*3,.71,1.58,-i*_)}g(0,5.42,2.12,-22.13,3.42,.67),g(2,-16.53,2.28-o,-18.62,3.42,.67,_);for(let e=0;e<5;e++){let t=-8+e*3,n=z(t);e<4&&g(8+e%4,t,n+1.94,-22.13,.82,1.55),g(8+(e+2)%4,t,n+1.94,-17.88,.82,1.55,Math.PI)}g(6,-1,2.47+z(-1),-19.87,3.2,.62,_),g(3,-1.13,2.47+z(-1),-19.87,3.2,.62,-_);for(let e of[-21.13,-18.61])d.tube(0x996b4c,-1.08,3.12+z(-1),e,.022,1.14);g(7,R,2.67-o,-16.64,2.26,.434,Math.PI);for(let e of[-.86,.86])d.tube(0xa88045,R+e,3.35-o,-16.64,.02,1.04);d.mesh(e),f.mesh(e,!0);let v=new D(t);v.colorSpace=h,v.anisotropy=4;let y=new j;y.setAttribute(`position`,new O(p,3)),y.setAttribute(`uv`,new O(m,2)),e.add(new T(y,new ee({map:v})))}var ve=e((()=>{k(),M(),L(),i()}));function ye(e){let n=new N,r=new N,i=new N;function a(e,t,a,o){let s=z(e),c=(t+a)/2,l=a-t;n.box(0,e,s-.041,c,o,.1,l),n.box(0,e,s+3.96,c,o,.18,l);for(let t of[-1,1]){n.box(0,e+t*(o/2+.08),s+1.95,c,.16,3.92,l);for(let n of[.09,1.04,2.9,3.63])r.box(n===1.04?$:Q,e+t*(o/2-.03),s+n,c,.08,.11,l);i.box(0xff974c,e+t*(o/2-.08),s+1,c,.019,.015,l)}}a(I,-17.8,-6.85,2.38),a(R,-16.6,-11,2.5);for(let[e,t,a]of[[-16.6,-10,-16.6],[-10,2,-17.8],[2,7.39,-17.8]]){let o=(e+t)/2,s=z(o),c=Math.atan2(z(t)-z(e),t-e),l=(t-e)/Math.cos(c);((e,t)=>{for(let r of[-.041,3.93])n.box(0,o,s+r,(e+t)*.5,l,.1,t-e,c)})(-22.2,a);function u(e,t,a,o){let s=(t-e)/Math.cos(c),l=(e+t)*.5,u=z(l);n.box(0,l,u+1.94,a-o*.09,s+.02,4.5,.18,c);for(let e of[.09,1.02,2.81,3.66])r.box(e===1.02?$:Q,l,u+e,a+o*.04,s,.12,.12,c);if(i.box(0xffaa52,l,u+.974,a+o*.102,s,.025,.016,c),e===-10){r.tube($,l,u+1.03,a+o*.226,.047,s,c+Math.PI/2);for(let e=-9;e<=1;e+=2)r.box(Z,e,z(e)+.96,a+o*.13,.065,.15,.21)}}u(e,t,-22.2,1),e===-16.6?(u(e,R-1.25,a,-1),u(R+1.25,t,a,-1)):u(e,e===2?I-1.19:t,a,-1)}n.box(0,-16.67,1.95-o,-19.4,.14,3.91,5.6),n.box(0,7.46,1.95,-20,.14,3.91,4.4),n.box(0,-9.93,1.95-o,-17.2,.14,3.91,1.2);function s(e,t,n,a){let o=z(e),s=(n,s,c,l,u,d,f=!1)=>(f?i:r).box(n,e+(a?0:s),o+c,t+(a?s:0),a?d:l,u,a?l:d);s(Q,0,3.68,n,.35,.19),s($,0,3.52,n,.04,.23);for(let t of[-1,1]){if(a&&e>5)continue;let r=t*(n/2-.098);s(Z,r,1.78,.155,3.55,.19);for(let e of[.18,1,2.7,3.44])s($,r,e,.19,.072,.25);for(let e=0;e<6;e++)s(xe,r-t*(e+1)*.075,2.96+.096*e,.08,.16,.14)}r.tube(Z,e,o+3.33,t,.034,.43),r.tube($,e,o+3.11,t,.264,.084),i.dot(be,e,o+2.997,t,.46,.25,.46),r.tube(Q,e,o+2.87,t,.062,.05);for(let n=0;n<9;n++){let i=2*Math.PI*n/9;r.tube(Z,e+.21*Math.cos(i),o+3.04,t+.21*Math.sin(i),.009,.16)}}for(let e of[-8.5,-11.5,-14.5])s(I,e,2.38,!1);for(let e of[-11.5,-14.5])s(R,e,2.5,!1);for(let e=0;e<6;e++)s(-9.5+e*3,-20,4.4,!0);for(let e=0;e<12;e++){let t=-6-e*.33,n=-22+e*.33*.45,a=z(t);r.tube(Q,t,a+.48,n,.034,.96),r.box($,t,a+.97,n,.36,.061,.17,.177),i.box(0xffb45b,t,a+.916,n,.34,.02,.165,.177)}for(let e of[I,R]){let t=z(e),n=e===6.2?-6.84:-11;r.box(Q,e,t+3.36,n-.18,2.5,1.23,.12);for(let i of[-1,1])r.box($,e+i*1.132,t+1.36,n-.176,.108,2.72,.14)}let c=n.mesh(e,!0),l=new T(c.geometry,new v({uniforms:{grain:{value:P()}},vertexShader:`varying vec3 p;
      varying vec3 axis;
      void main(){
        p=position;
        axis=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:he}));c.material.dispose(),e.remove(c),e.add(l),t(r.mesh(e).material,`timber`,.71),i.mesh(e,!0),_e(e);let u=new y;return u.position.set(R,-o,-22.2),e.add(u),pe(u)}var Z,Q,$,be,xe;e((()=>{n(),me(),k(),M(),L(),i(),F(),ge(),ve(),Z=1847345,Q=6630937,$=0xd28e40,be=0xffcf8b,xe=1401436}))();export{ye as gallery};