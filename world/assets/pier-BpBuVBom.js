import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{$ as t,A as n,Bt as r,C as i,D as a,Dt as o,E as s,Et as c,Ft as l,Ht as u,It as d,Lt as f,M as p,Mt as m,Q as h,Rt as g,Tt as _,Vt as v,Wt as y,X as b,c as x,d as S,et as C,g as w,gt as T,ht as E,j as D,jt as O,l as k,m as A,mt as j,o as M,pt as ee,r as N,s as te,u as ne,ut as re,v as ie,w as ae,wt as oe}from"./three-CtLoLJUb.js";import{i as se,n as ce,r as le,t as ue}from"./index-DweHR1UL.js";import{$ as P,H as de,S as fe,T as pe,V as me,_ as he,a as ge,c as _e,g as ve,h as ye,i as be,l as xe,m as Se,n as Ce,o as we,p as Te,r as Ee,s as De,tt as F,u as Oe,v as ke,w as Ae,x as je,y as Me}from"./holograms-BiBEQp_u.js";function Ne(){let e=document.createElement(`canvas`);e.width=2048,e.height=1536;let t=e.getContext(`2d`);t.textAlign=`center`,t.fillStyle=`#10171f`,t.fillRect(0,0,2048,1536);function n(e,n,r,i){t.save(),t.translate(0,e),t.strokeStyle=r,t.lineWidth=3,t.shadowBlur=11,t.shadowColor=r;for(let e of[10,118])t.beginPath(),t.moveTo(15,e),t.lineTo(1009,e),t.stroke();t.font=i,t.fillStyle=`#fff2ca`,t.fillText(n,512,87,972),t.shadowBlur=21,t.fillText(n,512,87,972),t.restore()}Fe.forEach(([e,r,i,...a],o)=>{n(o*128,r,i,o%2?`bold 71px Georgia,serif`:`900 72px Arial,sans-serif`),t.save(),t.translate(1024+o*170,0),t.lineWidth=4,t.strokeStyle=i,t.shadowBlur=15,t.shadowColor=i,t.strokeRect(12,12,146,742),t.strokeRect(12,12,146,742),t.font=`900 147px Arial,sans-serif`,t.lineWidth=5,t.fillStyle=`#fff8dd`;for(let n=0;n<4;n++){let r=166+151*n;t.strokeText(e[n],85,r,119),t.strokeText(e[n],85,r,119),t.strokeStyle=`#fff3d5`,t.lineWidth=2.3,t.strokeText(e[n],85,r,119),t.lineWidth=5,t.strokeStyle=i}t.font=`bold 86px Georgia,serif`,t.fillText(o===4?`57`:`✦`,85,714),t.shadowBlur=0,t.strokeStyle=`#bd8959`,t.lineWidth=6,t.strokeRect(6,774,158,244),t.font=`bold 17px monospace`,t.fillStyle=i,t.fillText(`P I E R   5 7`,85,806),t.font=`italic bold 27px Georgia,serif`,t.fillStyle=`#ffebbb`;for(let e=0;e<3;e++)t.fillText(a[e],85,849+43*e,133);t.fillStyle=i,t.fillText(`~ ✦ ~`,85,995),t.restore()}),n(768,`M I N E R S    L A N D I N G`,`#ffc059`,`bold 75px Georgia,serif`),n(896,`S E A T T L E      •      P I E R   5 7`,`#39d8ef`,`bold 70px Arial,sans-serif`);for(let e of[!1,!0]){t.save(),t.translate(e?1024:0,1024);for(let n=0;n<512;n+=16)for(let r=0;r<1024;r+=32)t.fillStyle=e?`#144854`:`#863f1b`,t.fillRect(r,n,31,15),t.fillStyle=`rgba(10,7,4,`+(.13+.18*Math.sin(r*12+n*45))+`)`,t.fillRect(r,n,31,15);t.globalCompositeOperation=`lighter`;for(let n of[160,512,864]){let r=t.createRadialGradient(n,194,0,n,194,230);r.addColorStop(0,e?`#3ccde6`:`#ffcc6d`),r.addColorStop(1,`#000000`),t.fillStyle=r,t.fillRect(0,0,1024,512)}t.restore()}let r=new ne(e);return r.colorSpace=_,r.anisotropy=4,r}function Pe(){let e=[],n=[],r=[],a=[],s=[];function c(t,i,a,o,s,c,l,u,d,f){let p=e.length/3;for(let r of[-.5,.5])for(let p of[-.5,.5])e.push(t+o*p*Math.cos(c),i+s*r,a-o*p*Math.sin(c)),n.push((l+d*.5+(d-5)*p)/2048,1-(u+f*.5-(f-5)*r)/1536);r.push(p,p+1,p+3,p,p+3,p+2)}function l(e,t,n,r,i,o=1){a.push(new h().makeScale(r,r,r).setPosition(e,t,n)),s.push(new A(i).multiplyScalar(o))}function u(e,t){let n=Math.PI/2;return c(-6.215,3.68,t,7.95,.86,n,0,e*128,1024,128),c(-6.13,1.7,t+1.23,.54,.83,n,1024+170*e,768,170,256),c(-11.76,2.27,t,8.62,4.52,n,e===1?1024:0,1024,1024,512),Fe[e][2]}function d(e,t){for(let n of[-1,1]){c(-5.37,4.91,t+n*.131,1.12,4.51,n===1?0:Math.PI,1024+170*e,0,170,768);for(let r of[-1.45,0,1.45])l(-5.37,4.91+r,t+n*.2,3.24,Fe[e][2],.38)}}function f(l){c(-9.25,4.46,-12.16,5.14,.82,Math.PI,0,896,1024,128),c(.15,4.11,36.75,8.39,1.04,Math.PI,0,768,1024,128);let u=new k;u.setAttribute(`position`,new i(e,3)),u.setAttribute(`uv`,new i(n,2)),u.setIndex(r),l.add(new t(u,new C({map:Ne()})));let d=new p(new E,new o({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        varying vec2 local;
        varying vec3 tint;
        void main(){
          vec4 p=modelViewMatrix*instanceMatrix[3];
          local=position.xy;
          tint=instanceColor;
          p.xy+=position.xy*instanceMatrix[0].x;
          gl_Position=projectionMatrix*p;
        }
      `,fragmentShader:`
        varying vec2 local;
        varying vec3 tint;
        void main(){
          float falloff=max(0.,1.-2.*length(local));
          gl_FragColor=vec4(tint,falloff*falloff*falloff);
        }
      `}),a.length);a.forEach((e,t)=>{d.setMatrixAt(t,e),d.setColorAt(t,s[t])}),l.add(d)}return{shop:u,blade:d,halo:l,finish:f}}var Fe,Ie=e((()=>{N(),Fe=[[`CRAB`,`SOUND  •  CRAB HOUSE`,`#ff6046`,`King crab`,`Garlic butter`,`Chowder`],[`REEF`,`GLASS  TIDE     /     CURIOS`,`#34e8ff`,`Sea glass`,`Glass floats`,`Pearls`],[`PLAY`,`STARFISH    ✦    ARCADE`,`#ff4297`,`Pinball`,`High score`,`42 570`],[`FISH`,`COPPER  KETTLE    •    FISH & CHIPS`,`#ff8642`,`Black cod`,`Halibut`,`Slaw`],[`PIER`,`57    /    MINERS  LANDING`,`#ff3c60`,`Pier 57`,`Great Wheel`,`Open late`],[`BREW`,`SALT  AIR     /     COFFEE`,`#65ebd4`,`Drip coffee`,`Sea salt`,`Mocha`]]}));function Le(e,r,i){let a=[],s=[];function c(e,t,n,r,i){for(let o=0;o<14;o++)a.push(e,t,n),s.push((o+.5)/14,r,+!!i,o*2.4+n)}for(let{x:e,y:t,z:n}of i)c(e,t,n,12,!0);for(let e of Re)c(-10.97,10.06,e,6.8+Math.sin(e),!0);for(let{x:e,z:t,cool:n}of ze)c(e,.055,t,2.7+.33*Math.cos(t),n);let l=new E,u=new D;u.setIndex(l.index),u.setAttribute(`position`,l.getAttribute(`position`)),u.setAttribute(`origin`,new n(new Float32Array(a),3)),u.setAttribute(`profile`,new n(new Float32Array(s),4)),u.instanceCount=a.length/3,u.boundingSphere=new M().setFromArray(a).expandByScalar(18).getBoundingSphere(new O);let d=new o({transparent:!0,depthWrite:!1,uniforms:{seconds:r,grain:{value:ce()}},vertexShader:`
      uniform float seconds;
      attribute vec3 origin;
      attribute vec4 profile;
      varying vec2 disc;
      varying vec2 sampleAt;
      varying vec4 tint;

      void main(){
        bool roof = origin.y > 5.;
        float speed = (roof ? .19 : .29) + .024*sin(origin.z);
        float age = fract(profile.x + seconds*speed + origin.z*.13);
        float height = age*profile.y;
        float phase = profile.w;
        float eddy = origin.z + seconds*1.63 - age*7.;
        vec3 p = origin;
        p.y += height;
        p.x += height*(.16 + age*.29 + .12*sin(eddy) + .055*cos(phase));
        p.z += height*(age*.22 + .14*cos(eddy*.84)) + (roof ? .08 : .28)*sin(phase);
        vec4 eye = viewMatrix*vec4(p,1.);
        float width = (roof ? .48 : .30) + height*(.85 + .19*sin(phase));
        eye.xy += position.xy*width;
        gl_Position = projectionMatrix*eye;
        disc = position.xy*2.;
        sampleAt = vec2(phase,phase*.31-age*2.) + disc*(1.4+age*2.1);
        float life = smoothstep(0.,.09,age)*(1.-smoothstep(.24,1.,age));
        float fade = smoothstep(.24,.93,-eye.z);
        vec3 spill = mix(vec3(1.,.68,.40),vec3(.39,.91,1.),profile.z);
        vec3 color = mix(spill,vec3(.77,.88,.98),roof ? .72 : age);
        tint = vec4(color,life*fade*(roof ? .39 : .44));
      }
    `,fragmentShader:`
      uniform sampler2D grain;
      varying vec2 disc;
      varying vec2 sampleAt;
      varying vec4 tint;

      void main(){
        float a = texture2D(grain,sampleAt/256.).r;
        float b = texture2D(grain,(sampleAt.yx*3.3+a*1.5)/256.).r;
        float vapor = smoothstep(.18,.82,.68*a+.32*b);
        float edge = 1.-smoothstep(.0,1.,dot(disc,disc));
        gl_FragColor = vec4(tint.rgb,tint.a*edge*vapor);
      }
    `}),f=new t(u,d);f.name=`Pier steam`,e.add(f)}var Re,ze,Be=e((()=>{N(),ue(),Re=[-9,2,10,14,26,35],ze=[{x:-5.97,z:-9.8,cool:!1},{x:-5.97,z:3.48,cool:!0},{x:-5.97,z:16.2,cool:!1},{x:-5.97,z:24.85,cool:!0},{x:-5.97,z:33.7,cool:!1}]}));function Ve(e){e.specular.setHex(6378580);let t=ce();e.onBeforeCompile=e=>{e.uniforms.patina={value:t},e.vertexShader=`varying vec3 point;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      point=position;
    `),e.fragmentShader=`uniform sampler2D patina; varying vec3 point;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 grain=point.xz+point.y*vec2(.61,.75);
        float wear=texture2D(patina,grain*.093).r*.64+texture2D(patina,grain*.48).r*.36;
        diffuseColor.rgb*=.61+.71*wear;
        if (point.x>6.4 || point.z< -20.) {
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.073,.022),smoothstep(.58,.78,wear));
        }
      `).replace(`#include <opaque_fragment>`,`
        float warm=1.-smoothstep(-8.1,-6.25,point.x);
        float inside=warm*(1.-smoothstep(3.8,4.5,point.y));
        float bay=mod(point.z+12.,53./6.)-53./12.;
        float lamp=1.-smoothstep(.23,2.1,length(vec2(abs(bay)-4.,point.y-3.18)));
        lamp*=1.-smoothstep(.1,1.65,abs(point.x+6.35));
        vec3 fill=mix(vec3(1.8,.72,.24),vec3(.17,1.07,1.17),1.-step(4.41,abs(point.z-1.25)));
        outgoingLight+=diffuseColor.rgb*(inside*fill+lamp*vec3(1.2,.56,.2));
        outgoingLight+=vec3(.04,.09,.11)*pow(1.-max(0.,dot(normal,normalize(vViewPosition))),4.);
        #include <opaque_fragment>
      `)}}function He(e){let t=new P,n=new P,r=Pe(),i=t.box.bind(t),a=n.box.bind(n),o=new w(1,1,1,8,1,!0),s=new m(1,7,4),c=new w(.31,1,1,12),l=new w(1,1,1,12),u=new d(.311,.074,6,24).rotateY(Math.PI/2),h=57,g=()=>((h=Math.imul(h,1664525)+0x3c6ef35f)>>>0)/4294967296;function _(e,i,a,o=1){t.shape(c,L,e,i+.14*o,a,.34*o,.24*o,.34*o),t.shape(l,B,e,i+.022,a,.35*o,.039,.35*o),n.shape(l,Ge,e,i,a,.31*o,.041,.31*o),n.shape(s,We,e,i-.036,a,.15*o,.139*o,.15*o),r.halo(e,i-.126,a,3.46*o,0xff923c,1.26)}function y(e,t,n){i(Ue,e,n+.282,t,.56,.56,.79);for(let r of[.06,.5]){i(z,e+.27,n+r,t,.069,.082,.82);for(let a of[-1,1])i(z,e,n+r,t+a*.395,.58,.082,.055)}for(let r of[-1,1]){let a=t+r*.31;i(L,e,n+.285,a,.63,.565,.049);for(let t of[.06,.5])i(B,e+.319,n+t,a,.016,.028,.027)}i(I,e+.285,n+.29,t,.022,.063,.23)}i(L,-11.89,3.56,14.5,.22,7.12,53),i(I,-9.25,4.19,14.5,5.5,.18,53),i(I,-9.25,7.03,14.5,5.5,.15,53);for(let e of[-1,1]){let t=-9.25+e*1.55;i(3295577,t,7.8,14.5,3.67,.17,53.74,-e*.435);for(let n=0;n<=24;n++)i(R,t,7.92,-12.2+n*2.22,3.7,.056,.064,-e*.435);let n=e<0?-12:41;i(4469035,-9.25,3.55,n,5.5,7.1,.16);for(let t=0;t<6;t++){let r=-11.48+t*.89,o=1.3-Math.abs(r+9.25)*.457;i(z,r,7.05+o*.5,n,.91,o,.18),i(L,r,3.52,n+e*.09,.075,7,.12);for(let o of[2.2,5.85])a(t%3?0xffaf61:0xc46532,r,o,n+e*.099,.8,1.75,.044),i(L,r,o+.2,n+e*.13,.84,.046,.071)}i(L,-9.25,4.46,n+e*.1,5.38,1.01,.11),i(z,-9.25,7.03,n+e*.13,5.7,.25,.26)}i(L,-9.25,8.83,14.5,1.65,1.18,53),i(R,-9.25,9.41,14.5,2.08,.16,53.62);for(let e=0;e<24;e++)a(e%4?0xd57b44:8736063,-8.417,8.86,-10.9+e*2.2,.04,.62,2.02);for(let e of Re){t.shape(l,R,-10.97,8.45,e,.29,2.5,.29),t.shape(c,L,-10.97,9.91,e,.48,.31,.48),i(L,-7.69,8.18,e,1.19,1.24,1.99);for(let t=0;t<5;t++)i(R,-7.07,8.28+.1*t,e,.065,.057,1.84)}function b(e,n){i(5059114,-6.66,5.58,e,.33,2.86,V);for(let t=-4;t<=4;t++){let r=e+t*.91,o=(n+t+6)%4;i(I,-6.47,5.58,r,.11,1.99,.89),a([3294028,0xffbc71,0xa24b23,5386025][o],-6.412,5.58,r,.025,1.83,.79),i(L,-6.379,5.77,r,.063,.051,.87),i(L,-6.38,5.58,r,.068,1.89,.038)}for(let t of[4.53,6.59,7.01])i(L,-6.38,t,e,.4,.129,V);i(R,-6.12,6.99,e,.56,.064,V);for(let t of[-3.95,3.95])i(L,-6.16,6.66,e+t,.14,.94,.13,-.99),i(L,-6.36,5.45,e+t,.23,2.63,.13);let r=e-V/2+.105;t.shape(o,z,-6.276,3.53,r,.076,7.06,.076);for(let e of[.33,2.85,4.97,6.7])t.shape(l,R,-6.276,e,r,.095,.085,.095)}function x(e,t){let n=e+V/2;i(4533799,-9.25,2.04,n-.08,5.42,4.08,.152),i(z,-6.54,.32,e,.28,.64,V),i(L,-6.48,.66,e,.48,.11,V),i(B,-6.35,.71,e,.25,.022,V);for(let t=-5;t<=5;t++){let n=e+.84*t;i(L,-6.46,1.91,n,.16,3.81,.073),i(R,-6.371,2.09,n,.021,2.74,.018)}for(let t of[2.4,3.14])i(L,-6.46,t,e,.15,.078,V);for(let t of[-1,1]){i(I,-6.496,1.17,e+t*.407,.09,2.34,.767),i(z,-6.426,1.52,e+t*.414,.099,1.62,.671);for(let n=0;n<5;n++)a(0xa35126,-6.373,1.03+n*.249,e+t*.414,.017,.213,.524);i(B,-6.28,1.11,e+t*.128,.081,.39,.044)}i(L,-6.33,.037,e,.58,.072,1.79),i(L,-6.4,3.68,e,.34,1.05,V),i(L,-6.28,1.7,e+1.23,.28,.94,.63),i(L,-6.17,4.24,e,.97,.125,V);let o=r.shop(t,e),s=new A(o).getHex();if(a(s,-5.68,4.21,e,.034,.034,8.593333333333334),t!==3&&t!==5){let n=e+(t===4?-3.28:2.55);for(let e of[3.05,6.71])i(L,-5.91,e,n,1.26,.117,.12);i(L,-5.37,4.91,n,1.21,4.63,.244),a(s,-4.75,4.91,n,.041,4.53,.064),r.blade(t,n)}let c=e+3.96;i(L,-5.9,3.92,c,1.32,.109,.114),i(L,-5.95,3.65,c,.97,.093,.08,.49),i(B,-5.32,3.67,c,.082,.56,.083),_(-5.32,3.19,c),(t%2==0||t===3)&&(y(-6.15,e+3.44,0),y(-6.15,e+3.44,.57),y(-6.15,e+2.54,0))}function C(e,r){for(let t of[-3,0,3])i(L,-9.13,3.51,e+t,.027,1.29,.027),_(-9.13,2.91,e+t,.77);for(let t of[.99,1.61,2.23]){i(z,-11.42,t,e,.62,.087,8.34),a(r===1?Ke:We,-11.1,t-.057,e,.04,.033,8.1);for(let n=0;n<15;n++){let a=.17+.29*g();i([3755848,0x996546,2634050,8668979][(n+r)%4],-11.29,t+.04+a*.5,e-3.8+.544*n,.21,a,.22)}}for(let o of[-1,1]){let u=e+o*2.68;if(i(z,-7.67,.49,u,1.33,.98,2.86),i(L,-7.67,.993,u,1.49,.093,3.01),a(r===1?Ke:Ge,-6.91,.953,u,.026,.032,2.93),r===2)for(let e of[-1,0,1]){let n=u+.87*e,r=[0xff4087,4782591,0xffb646][e+1];i(L,-7.6,1.66,n,.77,1.31,.78),a(r,-7.193,2.17,n,.06,.16,.69),i(I,-7.173,1.76,n,.1,.56,.67);for(let e=0;e<7;e++)a(r,-7.11,1.56+g()*.38,n+g()*.48-.24,.04,.048,.053);i(L,-7.12,1.363,n,.49,.13,.72),t.shape(s,z,-6.995,1.486,n+.15,.063,.065,.063)}else if(r===1)for(let e=-2;e<=2;e++){let t=.1+g()*.143;n.shape(s,[4053709,3570378,0xff9b69][(e+2)%3],-7.26,1.08+t,u+e*.49,t,t,t),i(B,-7.26,1.069,u+e*.49,.29,.08,.31)}else if(r===0||r===3||r===5)for(let e of[-1,0,1]){let n=u+e*.81;t.shape(l,R,-7.45,1.082,n,.354,.061,.354);for(let e=0;e<7;e++)t.shape(s,r===5?Ue:0xed6530,-7.45+g()*.39-.2,1.147+g()*.096,n+g()*.32-.16,.085,.074,.11)}else for(let e=-2;e<=2;e++){let n=u+e*.49;t.shape(c,z,-7.29,1.34,n,.161,.61,.161),a(e%2?Ke:We,-7.29,1.71,n,.21,.19,.21),t.shape(c,L,-7.29,1.883,n,.196,.18,.196)}for(let e of[-1,1]){let n=u+e*.73;i(L,-8.67,.37,n,.061,.74,.067),t.shape(l,Ue,-8.67,.74,n,.238,.09,.238)}}}for(let e=0;e<6;e++){let t=-12+(e+.5)*V;b(t,e),x(t,e),C(t,e)}for(let{x:e,z:t,cool:n}of ze){i(L,e,.012,t,.45,.026,.89),i(I,e,.026,t,.38,.01,.81),a(n?Ke:Ge,e,.033,t,.053,.005,.76);for(let n=-5;n<=5;n++)i(R,e,.041,t+n*.075,.39,.024,.032)}let T=new d(.186,.027,5,18).rotateX(Math.PI/2);function E(e,n){i(I,e,.064,n,.49,.128,.56),i(z,e,.128,n,.458,.042,.53);for(let t of[-.17,.17])for(let r of[-.21,.21])i(R,e+t,.158,n+r,.05,.037,.053);t.shape(l,z,e,.391,n,.177,.516,.177),t.shape(l,L,e,.638,n,.236,.145,.236),t.shape(c,z,e,.732,n,.224,.073,.224),t.shape(l,B,e,.757,n,.102,.038,.102)}function D(e,n,r,o,s=!1){let c=(n-e)/o,l=n-e;function u(t,a,o,c){let u=(n+e)/2;i(c,s?r:u,t,s?u:r,s?o:l,a,s?l:o)}u(.121,.15,.129,L),u(.187,.043,.147,R),u(.986,.061,.077,L),u(1.026,.032,.082,B);for(let n=0;n<=o;n++){let l=e+c*n,u=s?r:l,d=s?l:r;if((s||d!==-20.8||Math.abs(u)<6.5)&&((n%2==0||n===o)&&E(u,d),i(I,u,.51,d,.083,1.021,.086),a(Ge,u,.902,d,.093,.045,.094)),n===o)break;let p=[0,.25,.5,.75,1].map(e=>new v(u+(s?0:c*e),.595-.545*e*(1-e),d+(s?c*e:0)));t.shape(new f(new S(p),8,.031,5),0xa38359,0,0,0)}}D(-20.8,43.4,6.84,18,!0),D(-20.8,-12.14,-6.52,3,!0),D(-6.52,-2.15,-20.8,2),D(2.15,6.84,-20.8,2),D(-6.45,6.84,37.13,5);for(let e of[-14,0,14.35,28.6]){for(let n=0;n<4;n++)t.shape(T,0xa78860,6.655,.04+n*.049,e+.87+n*.02);i(z,6.84,1.127,e,.13,.284,.141),n.shape(l,We,6.84,1.326,e,.086,.219,.086),t.shape(c,L,6.84,1.473,e,.147,.095,.147),r.halo(6.71,1.331,e,1.61,0xffb14a,.94),t.shape(u,0xda4525,6.639,.61,e-1.52);for(let t=0;t<4;t++){let n=t*Math.PI*.5;i(0xfcebc9,6.639,.61+.31*Math.cos(n),e-1.52+.31*Math.sin(n),.158,.154,.068,0,n)}i(R,6.714,.949,e-1.52,.297,.09,.076)}for(let e of[-1,1]){let t=.15+e*4.48;i(L,t,2.39,37.05,.36,4.78,.42),i(z,t,.52,37.05,.55,1.04,.56);for(let e of[.22,1.04,3.44,4.82])i(B,t,e,37.05,.59,.071,.56);i(R,t-e*.84,3.05,37.05,2.12,.18,.14,e*.62),i(L,t,3.57,36.64,.1,.13,.94),i(B,t,3.4,36.24,.061,.38,.062),_(t,3.03,36.24)}i(I,.15,4.11,37.01,8.81,1.23,.49),i(R,.15,4.79,37.01,9.65,.13,.86);for(let e=0;e<31;e++)a(We,-4.05+e*.28,3.553,36.74,.092,.095,.068);Ve(t.mesh(e).material),n.mesh(e,!0),r.finish(e);let O=new P;O.shape(s,8410179,0,1.57,0,.134,.179,.134),O.shape(l,L,0,1.706,0,.147,.103,.147),O.shape(s,2700612,0,1.147,0,.213,.38,.247);for(let e of[-1,1])O.shape(o,I,0,.48,e*.11,.089,.93,.089),O.shape(s,5848626,.171,1.26,e*.223,.242,.087,.074,-.43);let k=O.mesh(e);e.remove(k);let j=new p(k.geometry,k.material,3),M=new re;e.add(j);function ee(e){for(let t=0;t<3;t++){let n=e*(.44+.08*t)+t*2.41,r=1.81*Math.sin(n);M.position.set(-9.785,.017*Math.sin(r*9),-12+(.5+t*2)*V+r),M.rotation.y=-1.02*Math.cos(n),M.updateMatrix(),j.setMatrixAt(t,M.matrix)}j.instanceMatrix.needsUpdate=!0}return ee(0),ee}var I,L,R,z,Ue,B,We,Ge,Ke,V,qe=e((()=>{N(),F(),ue(),Ie(),Be(),I=1384748,L=2832707,R=6453127,z=9851182,Ue=0xa26239,B=0xd29654,We=0xffe5a2,Ge=0xff9e3a,Ke=6355711,V=53/6})),Je,Ye=e((()=>{Je=`uniform float seconds;
varying float kind;
varying vec3 local;
varying vec2 st;
varying float facing;

float lightLine(float a,float width){
  return 1.-smoothstep(width,width+max(.01,fwidth(a)),abs(a));
}
void main(){
  float rim=pow(max(0.,1.-facing),1.7);
  vec3 ice=vec3(.49,1.,1.);
  vec3 color=mix(vec3(.18,.14,.87),vec3(.01,.77,1.),smoothstep(-2.,3.,local.y));
  float x=local.x, y=local.y;
  if(kind<.5){
    if(!gl_FrontFacing)discard;
    // The jaw curves up towards the eye. Throat grooves follow the belly.
    float jaw=.57-1.35*smoothstep(-15.8,-11.,x)+.53*smoothstep(-10.,-8.4,x);
    float throat=(1.-smoothstep(-.2,.05,y-jaw))*(1.-smoothstep(-7.,1.,x));
    float pleat=lightLine(sin(52.*st.y+1.1*x),.22);
    color=mix(color,ice*(.56+.44*pleat),throat);
    color+=ice*lightLine(y-jaw,.085)*(1.-smoothstep(-9.,-8.,x));
    float eye=length(vec2(x+8.55,y+.04));
    color=mix(color,vec3(.013,.08,.22),1.-smoothstep(.29,.52,eye));
    color+=ice*(1.-smoothstep(.04,.19,eye));
    vec2 cell=vec2(x*1.35,st.y*25.);
    float seed=fract(sin(dot(floor(cell),vec2(23.7,78.1)))*317.23);
    color+=ice*step(.68,seed)*(1.-smoothstep(.045,.26,length(fract(cell)-.5)))*smoothstep(.2,1.7,y);
  }else{
    color+=ice*(.25+.67*smoothstep(.46,.98,st.x));
  }
  float scan=y*1.5-seconds*.8;
  float rows=cos(scan*6.283)*(1.-smoothstep(.15,.6,fwidth(scan)));
  float pulse=pow(.5+.5*cos(x*.35-seconds*1.2),14.);
  gl_FragColor=vec4(color*(.91+.145*rows)+ice*(.93*rim+.27*pulse),.63+.35*rim);
}
`}));function Xe(){let e=[];function t(t,n,r,i){let a=new xe(i,n,r);a.setAttribute(`part`,new x(new Float32Array(a.attributes.position.count).fill(t),1)),e.push(a)}let n=new S([[-16,.04,.57],[-15.6,1.13,.38],[-14,2.1,0],[-11,2.95,-.3],[-7,3.37,-.29],[-3,3.34,.03],[1,2.95,.27],[5,2.13,.03],[9,1.24,-.52],[12,.65,-.69],[14,.58,-.66],[14.84,.12,-.68]].map(([e,t,n])=>new v(e,t,n))),r=new v;t(0,54,32,(e,t,i)=>{let{x:a,y:o,z:s}=n.getPoint(e,r);i.set(a,s+o*Math.cos(H*t),-.89*o*Math.sin(H*t))}),t(1,12,8,(e,t,n)=>{let r=1.68*(1-e)**2+.04;n.set(4.7+e*1.7+r*Math.cos(t*H),1.65+1.8*e,r*.25*Math.sin(t*H))});for(let e of[-1,1])t(2,32,10,(t,n,r)=>{let i=(1+.47*Math.sin(Math.PI*t))*(1-t**3)+.035;r.set(-8+6.1*t+2.45*t*t+i*Math.cos(H*n)+.12*Math.sin(49*t),-.66-4.7*t+.28*i*Math.sin(H*n),e*(1.91+6.6*t-1.04*t*t))}),t(3,24,10,(t,n,r)=>{let i=(1.18+.57*Math.sin(4.5*t))*(1-t**4)+.02;r.set(14.3+t*2.58+1.45*t**3+i*Math.cos(H*n),-.68+t*t*.79+.36*i*Math.sin(H*n),e*t*6.3)});let i=fe(e);return i.computeBoundingSphere(),i.boundingSphere.radius+=5,i}function Ze(e){let n=new g(0),r=new t(Xe(),new o({uniforms:{seconds:n},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      attribute float part;
      uniform float seconds;
      varying float kind;
      varying vec3 local;
      varying vec2 st;
      varying float facing;
      void main(){
        vec3 p=position;
        kind=part;
        st=uv;
        local=p;
        float wave=seconds*1.37-.235*p.x;
        float weight=smoothstep(-6.,15.,p.x);
        p.y+=weight*3.24*sin(wave);
        if(part>1.5 && part<2.5)p.y+=uv.x*1.22*cos(seconds*1.37+.57);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        vec3 n=normal;
        n.x+=weight*.76*cos(wave)*n.y;
        facing=abs(dot(normalize(normalMatrix*n),normalize(eye.xyz)));
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:Je}));r.name=`Tideline humpback`;let i=new t(new w(10.5,1.28,14,48,1,!0),new o({uniforms:{seconds:n},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
    varying vec2 st;
    void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
    varying vec2 st;
    uniform float seconds;
    void main(){
      float ray=pow(.5+.5*cos(st.x*119.38+seconds*.8),22.);
      float ring=pow(.5+.5*cos(st.y*28.-seconds*3.),9.);
      float fade=(1.-smoothstep(.04,1.,st.y));
      gl_FragColor=vec4(.1,.83,1.,(.13+.34*ray+.12*ring)*fade*fade);
    }`}));return i.scale.x=1.42,i.position.y=20.55,e.add(i,r),e=>{n.value=e,r.position.set(1.55*Math.sin(e*.38),28.1+.72*Math.sin(e*.69),0),r.rotation.set(.48+.13*Math.cos(e*.69),.17*Math.sin(e*.38),-.17+.054*Math.cos(e*.67),`YZX`)}}var H,Qe=e((()=>{N(),Oe(),je(),Ye(),H=Math.PI*2}));function $e(e){let t=[[27,9.1,9.75],[33,8.6,9.65],[38,6.9,8.85],[40.8,5.9,7.9],[42,5.2,6.5]],n=t.map(([e,t,n])=>[-e,t,n]).reverse().concat(t);function r(t,r,a,o){let s=[],c=[];for(let[e,[i,o,l]]of n.entries()){let n=e=>b.lerp(o,l,e/2.48)+a,u=e=>i-Math.sign(i)*Math.max(0,Math.abs(i)-37)*(2.48-e)*.16;for(let[e,i]of[[t,-1],[t,1],[r,1],[r,-1]])s.push(u(e),e,i*n(e));if(e!==0)for(let t=0;t<4;t++){let n=4*(e-1)+t,r=4*(e-1)+(t+1)%4;c.push(n,n+4,r+4,n,r+4,r)}}let l=s.length/3-4;c.push(0,1,2,0,2,3,l,l+2,l+1,l,l+3,l+2);let u=new k;u.setAttribute(`position`,new i(s,3)),u.setIndex(c),u.computeVertexNormals(),e.shape(u,o,0,0,0)}r(-.9,.32,0,7684154),r(.32,1.95,0,ct),r(1.95,2.25,.19,2109240),r(2.25,2.48,0,4623236)}function et(e,t){e.box(G,0,4.36,0,28,3.76,6);for(let n of[-1,1]){for(let t of[-1,1]){e.box(U,35*t,2.69,8.55*n,6.6,.45,.42);for(let r of[3.12,3.5])e.box(W,35*t,r,8.55*n,6.6,.09,.09);for(let r=32;r<=38;r+=2)e.box(G,r*t,3.22,8.55*n,.12,.79,.12);e.box(G,39.8*t,2.97,6.94*n,2.74,1.08,1.05),e.box(lt,39.8*t,3.55,6.94*n,2.61,.14,1),e.box(W,31.2*t,4.32,8.76*n,2.4,3.86,1.08,-t*.32),e.box(U,23.9*t,4.32,9.12*n,3.7,3.86,.6);for(let r of[3.65,4.45,5.25])for(let i of[-1,1])e.box(ut,23.9*t+i*.69,r,9.46*n,1.64,.26,.07,i*.46)}for(let r=-5;r<=5;r++){let i=r*5.2,a=[0xb64837,4551306,0xd5d4c1,1782332][(r+5)%4];e.box(a,i,2.96,6.3*n,4.46,.68,1.95);for(let t of[-1.35,1.35])e.box(ct,i+t,2.67,6.3*n,.62,.38,1.97);e.box(1651001,i-.18,3.6,6.3*n,2.4,.73,1.8),e.box(0xd28a40,i-.18,3.99,6.3*n,2.54,.1,1.92),e.box(0xf89130,i,5.63,5.14*n,5.15,.92,.19),e.box(ut,i,5.91,8.25*n,4.34,.21,.4),e.box(G,i+2.6,4.3,9.22*n,.4,3.7,.42),t.add(i,5.67,9.48*n,0xff8b26,2,1.52)}e.box(U,0,2.84,9.52*n,62,.8,.34),e.box(W,0,3.27,9.52*n,62,.11,.4);for(let t=-5;t<=5;t++)e.box(ct,t*5.2,1.8,9.69*n,.45,2.85,.46)}}function tt(e,t,n,r,i){e.box(W,0,n,0,2*r,3.14,2*i),e.box(U,0,n-1.48,0,2*r+.6,.4,2*i+.54),e.box(G,0,n+1.31,0,2*r+.3,.34,2*i+.34),e.box(W,0,n+1.55,0,2*r+.68,.18,2*i+.88);let a=[0xffcf6c,0xf78727,0xffeba8,0xffba48,0xffd578,0xa36c41,3429479,0xffb139,0xffdd87];for(let o of[-1,1]){let s=Math.floor((r-1)/2.15),c=(r-.68)/(2*s+1)*2;e.box(G,0,n+.14,o*i,2*r-.5,1.95,.1);for(let r=-s;r<=s;r++){let l=r*c,u=a[(r+17+s)%a.length];e.box(u,l,n+.14,o*(i+.07),c-.26,1.44,.12),(r%4==1||r%5==-2)&&e.box(6899506,l-.32,n-.09,o*(i+.15),.26,.97,.05),r%2==0&&t.add(l,n+.21,o*(i+.29),0xf9731c,2.18,1.76)}e.box(0xffde8f,0,n+1.04,o*(i+.23),2*r-.7,.095,.13),e.box(G,o*r,n+.14,0,.1,1.95,2*i-.35);for(let i=-4;i<=4;i++)e.box(a[i+4],o*(r+.09),n+.14,i*1.73,.13,1.45,1.46),i%3==0&&t.add(o*(r+.28),n+.17,i*1.73,0xff8322,2.3,1.32)}}function nt(e,t,n){let r=23.4*n;e.box(U,r,12.93,0,10.8,.88,15),e.box(W,r,13.75,0,9.4,1.16,14.68),e.box(1125954,r,15.06,0,9.92,1.65,15.4),e.box(W,r,16.13,0,11.47,.56,16.64),e.box(U,r,16.48,0,10.6,.24,15.87);for(let i of[-1,1]){for(let t=-2;t<=2;t++)e.box(t===0?5735319:0xffd679,r+t*1.91,15.1,7.74*i,1.62,1.12,.22);for(let t=-4;t<=4;t++)e.box(t%3?0xffd97d:6661821,r+i*5.03,15.08,t*1.65,.28,1.1,1.41);e.box(ut,r,15.89,i*8.28,10.74,.14,.18),t.add(r,15.38,i*8.04,0xffa12e,2.1,2.5),e.box(G,r+n*1.47,18.01,i*5.9,.12,3.4,.12)}e.box(G,r,17.12,0,3.6,1.26,3.7),e.box(4744826,r,20.16,0,.33,7.46,.34);for(let t of[19,21.2])e.box(G,r,t,0,6,.22,.44),e.box(W,r+2.5*n,t+.28,0,1.59,.32,.45),e.box(lt,r-2.9*n,t+.23,0,.38,.38,.47);e.box(G,r-4*n,17.1,0,.115,Math.hypot(8,8.4),.115,-n*Math.atan2(8,8.4)),e.box(0xff3447,r,23.93,0,.46,.48,.48),t.add(r,24,0,0xff0b34,2.65)}function rt(e){let t=new P,n=new me;$e(t),et(t,n),tt(t,n,7.76,33.5,9.44),tt(t,n,10.94,30,8.43);for(let e of[-1,1]){nt(t,n,e);let r=e*6.1;t.box(U,r,14.82,0,4.8,4.74,5.07),t.box(W,r,15.24,0,4.88,.7,5.19),t.box(ct,r,17.23,0,5.1,.46,5.32);for(let e=0;e<3;e++)t.box(G,r+1.5*(e-1),17.71,0,1.12,.84,3.25);for(let n of[-1,1]){t.box(G,12*e,13.04,7.32*n,7,.87,1.31),t.tube(0xec6518,12*e,13.47,7.4*n,.61,6.4,Math.PI/2);for(let r of[-2.11,2.11])t.box(W,12*e+r,13.48,7.39*n,.31,1.34,1.31)}}t.tube(G,0,13,0,2.14,1),t.tube(6290431,0,13.52,0,1.92,.22),n.add(0,13.8,0,1368063,4.4,1.3);let r=t.mesh(e,!0);return r.name=`Elliott Bay ferry`,n.attach(r),r}function it(e){let n=new g(0),r=new g(1),i=new o({uniforms:{flow:n,speed:r,noiseMap:{value:ce()}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 local;
      void main(){
        local=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      uniform sampler2D noiseMap;
      uniform float flow, speed;
      varying vec2 local;
      void main(){
        float aft=local.x+73.;
        float beam=abs(local.y);
        float grain=texture2D(noiseMap,vec2(aft-flow,local.y)*.023).r;
        float swell=texture2D(noiseMap,vec2(aft-.8*flow,local.y)*.007).r;
        float line=6.+3.*smoothstep(-2.,10.,aft)+.106*aft;
        float crest=abs(beam-line+1.24*(swell-.5))/(1.+.028*max(aft,0.));
        float spray=(1.-smoothstep(.15,1.25,crest))*(1.-smoothstep(20.,132.,aft));
        float churn=smoothstep(76.,88.,aft)*(1.-smoothstep(88.,145.,aft));
        churn*=1.-smoothstep(3.,13.,beam-2.*swell);
        float foam=(.92*spray+.65*churn)*smoothstep(-2.,1.,aft);
        foam*=.26+.74*smoothstep(.14,.87,grain+.32*swell);
        gl_FragColor=vec4(.59,.88,1.,foam*speed);
      }
    `}),a=new t(new E(152,60),i);a.position.set(31,.09,0),a.rotation.x=-Math.PI/2;let c=new s;return c.add(a),e.add(c),(e,t)=>{c.rotation.y=t<0?Math.PI:0,r.value=Math.abs(t),n.value=e*4.4}}function at(e){let t=new s;t.name=`Ferry crossing`,e.add(t);let n=rt(t),r=it(t),i=Ze(n);return e=>{t.position.set(st(e),-2.2,-100),n.position.y=.066*Math.sin(.97*e),n.rotation.x=.008*Math.sin(.82*e),n.rotation.z=.0025*Math.sin(.66*e),i(e),r(e,Math.cos(ot(e)))}}var ot,st,U,W,G,ct,lt,ut,dt=e((()=>{N(),Qe(),F(),ue(),de(),ot=e=>Math.asin(90/305)-e*Math.PI/375,st=e=>305*Math.sin(ot(e)),U=610634,W=0xa5c5c6,G=2639192,ct=660769,lt=0xffb349,ut=0xffefb5}));function ft(e,n){let r=5701,a=()=>((r=Math.imul(1664525,r)+0x3c6ef35f)>>>0)/4294967296,o=[],s=[],c=[];for(let[e,t]of[{radius:522,tint:2118250,haze:3175048,height:76},{radius:461,tint:1192263,haze:1855331,height:44},{radius:392,tint:597547,haze:1193284,height:19}].entries()){let r=1024,i=new Float32Array(1025);for(let e=64;e>=1;e/=2)for(let t=e;t<r;t+=2*e)i[t]=(i[t-e]+i[t+e])*.5+(a()-.42)*(e/64)**.64;let l=new A(t.tint),u=new A(t.haze),d=new A;for(let f=0;f<=r;f++){let p=(f/r-.5)*3.56,m=Math.sin(p),h=-Math.cos(p),g=Math.max(.23,.56+.16*Math.sin(7*p+e)+.64*i[f])*t.height,_=t.radius+12*i[f],v=o.length/3;o.push(m*_,-3,h*_,m*_,g,h*_);let y=(i[Math.max(0,f-2)]-i[f])*.65;if(d.copy(l).multiplyScalar(b.clamp(1+y,.72,1.38)),s.push(u.r,u.g,u.b,d.r,d.g,d.b),f&&c.push(v-2,v,v+1,v-2,v+1,v-1),e!==2)continue;let x=Math.sin(p*22)+Math.cos(p*13);if(a()<.45+x*.27)for(let e=0;e<(x>.6?3:1);e++){let e=_-15-a()*11,t=-.23+a()**3*(g*.71),r=a()<.78?0xffb46d:9231615;n.add(m*e+a()*2,t,h*e,r,1.4+a()*2.3)}}}let l=new k;l.setAttribute(`position`,new i(o,3)),l.setAttribute(`color`,new i(s,3)),l.setIndex(c);let u=new t(l,new C({vertexColors:!0,fog:!1}));u.name=`Olympic ridges`,e.add(u)}function pt(e,t,n,r,i){let a=n+12+38*Math.cos(i),o=32+38*Math.sin(i);for(let i of[-1,1]){let s=r+5*i,c=i===1?gt:_t;function l(t,n,r,i,a,o=c){e.box(o,(t+r)/2,(n+i)/2,s,Math.hypot(r-t,i-n),a,a,Math.atan2(i-n,r-t))}for(let r of[-1,1]){let i=n+r*12;e.box(K,i,2.08,s,6,2.3,2),l(i,2.6,n+r*9,32,1.45),l(i,13,n-r*9,31,.64,_t),l(n+r*9,32,n+6,50,1.2),t.add(i,4,s,vt,3.84)}l(n+6,50,n-21,32,.38,K),l(n-24,32,n+12,32,1.55),l(n+12,32,a,o,1.49),l(n+6,50,a,o,.41,K),l(n+6,50,(a+n+12)/2,(o+32)/2,.37,K),l(n+6,50,n+6,52,.54),l(n-13,14,n+13,14,1.14);for(let e of[n+5,n+10])l(e,31,e,19,.31,K);e.box(0xed343d,a,o,s,1.34,1.72,1.8),t.add(a,o+.89,s,0xff032c,6.1),t.add(n+6,52,s,0xff1234,4.6),t.add(n-23,33,s,0xff2135,4.4)}e.box(K,n-4,31.3,r,34,1.35,12),e.box(_t,n+6,50,r,2,1.55,11),e.box(_t,n+7.5,18.88,r,8,1,11),e.box(_t,a,o,r,1.4,1.4,10.1),e.box(9909555,n-15,34.6,r,11,4.2,10.82),e.box(K,n-15,36.99,r,11.88,.76,11.4),e.box(vt,n-15,35,r+5.48,7,.93,.14),e.box(K,n+3,29.6,r+5.6,4.34,3,2.7),e.box(0x98cee4,n+3,29.6,r+7,3.61,1.38,.26),t.add(n+3,28,r+7.2,0xffc672,5.73)}function mt(e,t){let n=new P;n.box(K,-216,-.7,-186,188,3.6,49),n.box(4478562,-216,.99,-186,188,.42,49.2);for(let e=0;e<24;e++){let r=-126-7.8*e;n.box(K,r,-1,-161.2,1.4,4,1.1),n.box(vt,r,.7,-160.57,.81,.39,.37),t.add(r,.7,-160.3,vt,2.62),e%3==0&&(n.box(K,r,7.5,-162,.41,13,.41),n.box(0xffda87,r,14,-162,2.5,.81,1),t.add(r,14,-161,0xffba5f,7));for(let t=0;t<1+e*11%3;t++){let i=[1065814,6959153,7876132,3891312][(e+t)%4];n.box(i,r,2.5+2.67*t,-183,7.68,2.56,3.3)}}pt(n,t,-154,-171,1.12),pt(n,t,-214,-170,.76),pt(n,t,-277,-176,1.19);let r=n.mesh(e,!0);r.name=`South terminal`}function ht(e){let t=new s;t.name=`Elliott Bay`;let n=new me;ft(t,n),mt(t,n),n.attach(t);let r=at(t);return e.add(t),r(0),r}var K,gt,_t,vt,yt=e((()=>{N(),dt(),de(),F(),K=1057073,gt=0x9b342e,_t=5318192,vt=0xffc064}));function bt(e,t){return t.set(J*Math.sin(e),q.y-J*Math.cos(e),q.z)}function xt(){let e=0,t=0,n=-1,r=!1,i=new v,a=new v;function o(){e=t=0,n=-1,r=!1}function s(e,t,r){n>=0||(e.x=b.clamp(t,-5.7,6.25),e.z=b.clamp(r,-20,36))}function c(e){return n<0&&t===0&&Math.abs(e.x)<2.4&&e.z<-15.7}function l(e,t){return c(e)?(a.copy(e),n=t?Tt/2:0,r=t,!0):!1}function u(e){n<0||(e.copy(a),n=-1,r=!1)}function d(a,o,s){let c=e*Ct;if(n>=0){r=s,r||(n+=o);let e=n/Tt;if(e>=1)u(a);else{let t=St*Et(e,0,1);bt(t,i),a.copy(i),a.y-=1.06,a.z-=.55,c+=t}}else s?t=0:(t>0||a.z>-5)&&(t+=o/wt,t>=1&&(e=(e+1)%42,t=0)),c=(e+Et(t,0,1))*Ct;return c}return{reset:o,constrain:s,board:l,leave:u,ready:c,advance:d,get aboard(){return n>=0},get moving(){return n>=0&&!r}}}var q,J,St,Ct,wt,Tt,Et,Dt=e((()=>{N(),q=new v(0,27.2,-25),J=24.6,St=2*Math.PI,Ct=St/42,wt=4,Tt=64,Et=b.smoothstep}));function Y(e,t,n,r,i,a=i){let o=n.clone().lerp(r,.5),s=r.clone().sub(n);e.box(t,o.x,o.y,o.z,i,s.length()+.035,a,Math.atan2(-s.x,s.y))}function Ot(e){let n=[],r=[],a=[],s=new k,c=new o({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:{value:0}},vertexShader:`
      attribute vec2 info;
      attribute vec3 tint;
      varying vec2 st;
      varying vec3 ink;
      void main(){
        st=info;
        ink=tint;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 st;
      varying vec3 ink;
      uniform float seconds;
      void main(){
        float x=abs(st.x);
        float sweep=pow(.5+.5*cos(st.y-seconds*.83),9.);
        float glow=exp(-x*4.)*(.54+.24*sweep);
        float core=1.-smoothstep(.025,.075+min(.25,fwidth(st.x)),x);
        gl_FragColor=vec4(ink*(glow+core*.94)+vec3(1.,.83,.97)*core*(.22+.52*sweep),1.);
      }`}),l=new t(s,c);return l.name=`Wheel light ribbons`,e.add(l),{strip(e,t,i,o,s){let c=new v(e.y-t.y,t.x-e.x,0).normalize().multiplyScalar(i),l=new A(o);for(let i of[0,1,2,2,1,3]){let o=i%2?1:-1,u=(i<2?e:t).clone().addScaledVector(c,o);n.push(u.x,u.y,u.z),r.push(o,s),a.push(l.r,l.g,l.b)}},finish(){return s.setAttribute(`position`,new i(n,3)),s.setAttribute(`info`,new i(r,2)),s.setAttribute(`tint`,new i(a,3)),e=>c.uniforms.seconds.value=e}}}function kt(e){let t=new s;t.name=`Great Wheel rotor`,t.position.copy(q),e.add(t);let n=new P,r=new P,i=Ot(t),a=(e,t,n)=>{let r=Ft*e/42;return new v(t*Math.sin(r),-t*Math.cos(r),n)};for(let e=0;e<42;e++){let t=Ft*e/42,o=a(e,J,0);n.tube(Z,o.x,o.y,0,.095,3.76,0,Math.PI/2);for(let o of[-1,1]){let s=o*1.74,c=a(e,J,s),l=a(e+1,J,s),u=a(e+.5,J-.44,s);Y(n,X,c,l,.19),Y(n,X,c,u,.09),Y(n,X,l,u,.09),Y(n,X,u,a(e+1.5,J-.44,s),.11),Y(n,X,a(e+.76,1.54,s),u,.095),Y(n,X,a(e+.24,1.54,s),u,.095);let d=s+o*.13;i.strip(a(e,J,d),a(e+1,J,d),1.12,Q,t),e%2==0&&i.strip(a(e+.5,1.4,d),a(e+.5,J-.44,d),.56,e%6?Q:0xff77d0,t),r.dot(Pt,c.x,c.y,s+.16*o,.27,.27,.18);for(let t=1;t<7;t++){let n=a(e+t/7,J-.42,d);r.box(t%3==0?Nt:Q,n.x,n.y,n.z,.084,.084,.07)}}}for(let e of[-1,1])n.tube(Z,0,0,1.64*e,1.96,.5,0,Math.PI/2),r.tube(Q,0,0,1.91*e,1.78,.12,0,Math.PI/2);n.mesh(t),r.mesh(t,!0);let o=i.finish();return(e,n)=>{t.rotation.z=e,o(n)}}function At(e){let t=new s;t.position.copy(q),e.add(t);let n=new P,r=new P,i=Ot(t);n.tube(X,0,0,0,.91,8.6,0,Math.PI/2);for(let e of[-1,1]){let t=e*3.7;for(let r of[-1,1]){let a=r*11.85;n.box(Z,a,-q.y-1.55,t,4.45,3.7,5.65),n.box(X,a,-q.y+.2,t,3.9,.38,4.2),n.box(Z,a,-q.y+.59,t,2.3,.43,2.4);let o=new v(a,-q.y+.65,t),s=new v(0,0,t);Y(n,X,o,s,1.08,1.12);for(let t of[-.41,.41]){let n=new v(t,0,e*.58);i.strip(o.clone().add(n),s.clone().add(n),.68,t*r<0?7793663:0xff6fab,0)}}n.tube(Z,0,0,t,1.7,1.24,0,Math.PI/2);for(let[n,i,a]of[[1.61,.68,Q],[1.42,.76,4723513],[1.25,.84,Pt],[1.15,.91,Nt]])r.tube(a,0,0,t+i*e,n,.1,0,Math.PI/2)}return n.mesh(t),r.mesh(t,!0),i.finish()}function jt(e){let t=new P,n=new P,r=new P;t.soft(Z,0,-2.59,0,2.64,.21,2.89),t.soft(X,0,-2.45,0,2.52,.09,2.8),t.soft(Z,0,-.22,0,2.63,.21,2.94),t.tube(X,0,-.08,0,.17,3.05,0,Math.PI/2),n.box(0xffd6a2,0,-.35,0,.53,.035,1.32);for(let e of[-1,1]){t.box(4204091,e*.94,-2.17,0,.53,.47,2.5),t.soft(9777989,e*.94,-1.9,0,.54,.11,2.5),t.box(Z,e*1.24,-1.88,0,.085,1.06,2.78),t.box(0xefaa73,e*1.18,-1.32,0,.06,.047,2.68),r.box(7593194,e*1.24,-.83,0,.02,1,2.71),n.box(Q,e*1.306,-2.55,0,.04,.078,2.83);for(let n of[-1,1])t.box(X,e*1.21,-1.27,n*1.35,.082,2.32,.095),t.box(Z,e*1.18,-1.27,n*1.3,.058,2.32,.055);t.box(Z,0,-2.26,e*1.36,2.44,.35,.065),t.box(0xb96f4b,0,-2.085,e*1.36,2.42,.039,.077),r.box(7396588,0,-1.2,e*1.36,2.41,1.76,.02),n.box(Q,0,-2.55,e*1.43,2.6,.102,.041),n.box(0xff609f,0,-.23,e*1.48,2.54,.052,.03),n.box(Pt,0,-2.53,e*1.46,1.6,.038,.02)}let i=[t,n,r].map((t,n)=>{let r=t.mesh(new s,n!==0);n===2&&(r.material.transparent=!0,r.material.opacity=.045,r.material.depthWrite=!1);let i=new p(r.geometry,r.material,42);return i.name=[`Gondolas`,`Cabin lights`,`Windows`][n],i.frustumCulled=!1,e.add(i),i}),a=new v,o=new h;return e=>{for(let t=0;t<42;t++){bt(e+Ft*t/42,a),o.makeScale(.9,1,1).setPosition(a);for(let e of i)e.setMatrixAt(t,o)}for(let e of i)e.instanceMatrix.needsUpdate=!0}}function Mt(e){let t=kt(e),n=jt(e),r=At(e);return(e,i)=>{t(e,i),n(e),r(i)}}var X,Nt,Z,Q,Pt,Ft,It=e((()=>{N(),F(),Dt(),X=7703713,Nt=0xf2ffff,Z=1124410,Q=0xff2581,Pt=0xffbedf,Ft=Math.PI*2})),Lt,Rt=e((()=>{Lt=`uniform float seconds;
varying vec4 ink;
varying vec2 p;

float line(float d,float size) {
  float aa=max(.005,fwidth(d));
  return 1.-smoothstep(size,size+aa,abs(d));
}

void main(){
  float t=seconds*.61;
  float r=length(p);
  float angle=atan(p.y,p.x);
  float rim=line(r-.73,.017);
  float rays=pow(.5+.5*cos(angle*12.-t),10.);
  float halo=exp(-2.*r*r);
  float glyph;
  if(ink.w<.5){
    // A tide dial with a sweeping hand and three wave crests.
    float water=p.y-.115*sin(p.x*6.+t*2.);
    float swell=line(water,.036)+line(water+.23,.021)+line(water-.23,.021);
    glyph=rim+.76*swell*(1.-smoothstep(.43,.63,r));
    glyph+=line(r-.85,.08)*rays;
  }else if(ink.w<1.5){
    // Nested chevrons climbing a vertical transit sign.
    float v=p.y+.54*abs(p.x);
    float pass=.5+.5*sin(v*4.-t*2.);
    glyph=(line(v-.9,.08)+line(v-.23,.08)+line(v+.44,.08))*(.55+.53*pass);
    glyph+=line(abs(p.x)-.82,.023)*(1.-smoothstep(1.,1.38,abs(p.y)));
  }else{
    // Radiating petals around the disk of a neon sun.
    float ray=.52+.17*sin(7.*angle+t);
    glyph=1.-smoothstep(.25,.32,r)+line(r-ray,.033)+rim*.61;
  }
  float border=abs(p.y);
  glyph+=line(border-1.23,.028)*(1.-smoothstep(.51,.84,abs(p.x)));
  glyph+=line(border-1.45,.06)*rays;
  float falloff=(1.-smoothstep(.86,1.,abs(p.x)))*(1.-smoothstep(1.5,1.8,border));
  vec3 color=ink.rgb*(.62*halo+.9*glyph)+vec3(.25,.25,.3)*glyph*glyph;
  gl_FragColor=vec4(color,falloff*(.87+.09*sin(p.y*14.-t*3.)));
}
`}));function zt(e,n){let r=[];for(let e=0;e<3;e++){let t=9-e*2;for(let n=0;n<t;n++){let i=2*Math.PI*(n/t+.043*e);r.push(new xe((t,n,r)=>{let a=(10.6-2.6*e)*t,o=(n*2-1)*Math.sin(t*2.96)**.64*(3.15-e*.44),s=1.6+e*1.36+2.7*t+o**2*.18+Math.sin(3*t);r.set(Math.cos(i)*a-Math.sin(i)*o,Math.sin(i)*a+Math.cos(i)*o,s)},16,8))}}let i=new t(fe(r),new o({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:n},vertexShader:`
      varying vec2 st;
      uniform float seconds;
      void main(){
        st=uv;
        vec3 p=position;
        float pulse=sin(seconds*.76-length(p.xy)*.33);
        p.xy*=.95+.07*pulse;
        p.z+=1.37*uv.x*pulse;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 st;
      uniform float seconds;
      void main(){
        float vein=pow(.5+.5*cos(st.y*37.7),6.);
        float margin=min(1.-st.x,min(st.y,1.-st.y));
        float edge=1.-smoothstep(.01,.062+fwidth(margin),margin);
        float flash=pow(.5+.5*cos(st.x*5.-seconds*1.25),6.);
        vec3 dye=mix(vec3(1.,.59,.14),vec3(1.,.025,.38),smoothstep(.12,.76,st.x));
        dye+=vec3(.04,.28,.4)*edge;
        gl_FragColor=vec4(dye,.26+.65*edge+.15*vein+.13*flash);
      }`}));i.name=`Puget Blooms petals`,e.add(i)}function Bt(e,n){let r=[],a=[[4,72,0,4847359],[6,46,1,0xff962e],[8,85,2,0xff4687],[10,52,0,5362175],[-4,65,2,0xfe4974],[-6,87,0,8360703],[-8,44,1,4521900],[-10,75,2,0xffae3f]];function s(e,t,n,o,s){let c=a.find(([t])=>t===e);if(!c)return s;let[,l,u,d]=c,f=Math.sign(e),p=t-f*o/2,m=new E(2,2,12,1),h=m.getAttribute(`position`),g=new A(d),_=[];for(let e=0;e<h.count;e++){let t=f*h.getX(e),r=h.getY(e),i=Math.min(1,Math.max(0,.5+1.5*t)),a=Math.max(0,-t-1/3)*18+3-4.5*Math.sin(i*Math.PI/2),o=Math.max(0,t-1/3)*18+3-4.5*Math.cos(i*Math.PI/2);h.setXYZ(e,p+f*a,l-22+20*r,n+o),_.push(g.r,g.g,g.b,u)}return m.setAttribute(`dye`,new i(_,4)),r.push(m),l}function c(){let i=new t(fe(r),new o({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{seconds:n},vertexShader:`
        attribute vec4 dye;
        varying vec4 ink;
        varying vec2 p;
        void main(){
          ink=dye;
          p=(uv*2.-1.)*vec2(1.,1.8);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:Lt}));i.name=`Outer waterfront lights`,e.add(i)}return{mount:s,finish:c}}var Vt=e((()=>{N(),Oe(),je(),Rt()})),Ht,Ut=e((()=>{Ht=`uniform float seconds;
varying vec3 local;
varying float facing;
#ifdef PLANET
uniform sampler2D grain;

float gas(vec2 p) {
  return texture2D(grain,p/256.).r;
}
#endif

void main(){
  vec3 gold=vec3(1.,.72,.32);
  vec3 fire=vec3(1.,.12,.06);
#ifdef PLANET
  // A rotating atmosphere, with jet streams at different latitudes.
  vec3 n=normalize(local);
  vec2 flow=vec2(atan(n.x,n.z)*3.-seconds*.49,n.y*14.);
  flow.x+=sin(n.y*11.+.2*seconds);
  float curl=gas(flow*.56);
  float storm=gas(flow+curl)+.36*gas(3.*flow+curl);
  float bands=sin(n.y*39.+storm*3.);
  float light=smoothstep(-.74,.91,dot(n,vec3(-.86,.45,.28)));
  vec3 vapor=mix(fire,gold,smoothstep(.38,1.,storm+.17*bands));
  vec3 color=mix(vec3(.55,.04,.31),vapor,light);
  float rim=pow(1.-abs(clamp(facing,-1.,1.)),2.);
  float scan=local.y*2.5+seconds*.71;
  float lines=cos(6.283*scan)*(1.-smoothstep(.2,.55,fwidth(scan)));
  gl_FragColor=vec4(color*(.84+.12*lines)+rim*vec3(1.,.75,.52),.76+.24*rim);
#else
  // Thin, broken rings with a bright travelling head.
  float r=length(local.xy);
  float arc=atan(local.y,local.x);
  float sweep=pow(.5+.5*cos(arc-seconds*.63),14.);
  float falloff=1.-smoothstep(1.2,3.,abs(r-12.));
  float line=abs(r-12.);
  float filament=1.-smoothstep(.07,.14+fwidth(r),line);
  float dust=.32+.42*sin(r*15.)+.16*sin(arc*100.);
  float aura=exp(-2.1*line)+.55*exp(-3.*abs(line-1.47));
  gl_FragColor=vec4(mix(gold,vec3(1.,.95,.85),sweep),falloff*(filament+aura*(.74+.25*dust)+.76*sweep));
#endif
}
`}));function Wt(e,n,r,i,a,o){let s=document.createElement(`canvas`);s.width=1024,s.height=320;let c=s.getContext(`2d`);c.textAlign=`center`,c.shadowBlur=32,c.shadowColor=i,c.fillStyle=i,c.font=`900 154px Arial, sans-serif`,c.fillText(n,512,168,905),c.fillStyle=`#fff5ea`,c.font=`bold 60px monospace`,c.fillText(r,512,252,912);let l=new ne(s);l.colorSpace=_;let u=new t(new E(o,o*320/1024),new C({map:l,transparent:!0,depthWrite:!1,blending:2,fog:!1}));u.position.set(0,a,.34),e.add(u)}function Gt(e,n){e.name=`Offworld passage`;let r=ce(),i=e=>new o({transparent:!0,depthWrite:e,blending:e?1:2,side:e?0:2,forceSinglePass:!0,uniforms:{seconds:n,grain:{value:r}},defines:e?{PLANET:1}:{},vertexShader:`
      varying vec3 local;
      varying float facing;
      void main(){
        local=position;
        vec4 p=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*normal),normalize(-p.xyz));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:Ht}),a=new t(new m(8.9,56,36),i(!0)),c=new t(new oe(9,15,100),i(!1));c.renderOrder=1;let l=new s;l.position.z=8.3,l.scale.set(.92,.92,.54),l.rotation.z=.36,c.rotation.x=1.34,l.add(a,c),e.add(l),Wt(e,`OFFWORLD`,`F R E E   P A S S A G E`,`#ff7851`,-15,31);let u=new P;for(let e of[9.8,10.4])u.shape(new d(e,.095,4,64),0xff733e,0,0,.25);for(let e=0;e<48;e++){let t=Math.PI*e/24;u.box(0xffbe8a,11.3*Math.sin(t),11.3*Math.cos(t),.25,.14,e%4?.39:1,.15,-t)}return u.mesh(e,!0),Kt(e,32,0xff5023),e=>{c.rotation.x=1.34+.11*Math.sin(e*.24)}}function Kt(e,n,r){let i=new t(new E(n,n),new o({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:new A(r)}},vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,.47*(1.-smoothstep(.09,1.,dot(p,p))));
      }`}));i.position.z=.18,e.add(i)}function qt(e,t){let n=new s;n.name=`Reef projector`,n.position.set(-6.32,7.17,1.25),n.rotation.y=Math.PI/2,e.add(n);let r=new P,i=new P;r.box(2967380,0,0,.84,.32,.24,2.18),r.tube(1587785,0,.14,1.78,.68,.23),i.tube(7273727,0,.28,1.78,.59,.06);for(let e of[.78,1.07])i.shape(new d(e,.024,4,48),0x9cfbff,0,.41,1.78,1,1,1,0,Math.PI/2);r.mesh(n),i.mesh(n,!0);let a=Ee(t);return a.scale.setScalar(1.34),n.add(a),e=>{a.position.set(0,3.02+.16*Math.sin(e*1.24),1.78),a.rotation.y=e*.17}}function Jt(e,t,n){let r=Bt(e,t),i=[qt(e,t)];function a(a,o,c,l,u,f){function p(t,n=1){let r=new s;return r.position.set(c,t,l),r.rotation.y=Math.PI,r.scale.setScalar(n),e.add(r),r}if(a===0&&Math.abs(o)===2){let e=o>0,n=p(e?49:47);n.name=e?`Puget Blooms`:`Golden Koi`;let r=e?0xff2471:0xff8922;Kt(n,29,r);let a=new P;a.shape(new d(10.9,.12,5,72),r,0,0,.34);for(let e of[-1,1])a.box(r,e*13,-1,.36,.19,30,.12);if(a.mesh(n,!0),e)zt(n,t),Wt(n,`BLOOMS`,`P U G E T   S O U N D`,`#ff4c8a`,-15.4,24);else{let e=be(t);e.scale.setScalar(1.72),n.add(e),i.push(t=>{e.position.set(.42*Math.sin(.5*t),.68*Math.sin(.91*t),7.7),e.rotation.set(.14,-.34+.08*Math.sin(.92*t),-.38+.06*Math.cos(t),`YZX`)}),Wt(n,`GOLDEN KOI`,`N I G H T   C L U B`,`#ffad4e`,-15.4,25)}return{w:30,h:e?67:65}}if(a===1&&o===0)return i.push(we(p(46,1.27),n)),{w:36,h:77};if(a===0&&o===1)return i.push(Gt(p(34),t)),{w:33,h:57};if(a===0&&o===-1){let e=p(27,1.55);return e.position.z-=.65,i.push(_e(e,1.93)),Kt(e,19,2617087),{w:32,h:44}}if(a===1&&Math.abs(o)===2){let e=p(55),t=o>0;e.name=t?`Luna Hotel`:`Tideline Ferries`;let n=t?`#ff4579`:`#69e5ff`,r=new s;r.rotation.z=t?-Math.PI/2:Math.PI/2,e.add(r),Wt(r,t?`LUNA`:`TIDELINE`,t?`H O T E L`:`F E R R I E S`,n,0,38);let i=new P;for(let e of[-1,1])for(let n=-6;n<=6;n++)i.box(t?0xff3075:5692927,e*6.5,n*2.86,.33,.19,2.58,.12);i.mesh(e,!0);let a=new s;return a.scale.y=2.8,e.add(a),Kt(a,16,t?0xfc2367:2075903),{w:u,h:Math.max(f,83)}}return{w:u,h:a===0?r.mount(o,c,l,u,f):f}}return{tower:a,finish:r.finish,update(e,t){for(let n of i)n(e,t)}}}var Yt=e((()=>{N(),De(),ge(),Vt(),Ce(),F(),ue(),Ut()}));function Xt(e,r){let i=new g(0);Se(e,i);let a=[],s=Jt(e,i,r),c=new p(new te,ye(e,i),1600),l=new h,u=new A,d=0,f=57,m=()=>(f=Math.imul(f,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<7;e++)for(let t=-10;t<=10;t++){let n=e===0&&Math.abs(t)===1?4*t:0,r=t*39+m()*6-n,i=78+e*42+m()*8,o=19+m()*16,f=21+m()*14,p=12+e*11+(e>0?110:20)*m()**2,{w:h,h:g}=s.tower(e,t,r,i-f/2,o,p),_=m(),y=m();function b(e,t,n,a,o,s=0){c.setMatrixAt(d,l.makeScale(t,n,a).setPosition(r+s,e,i)),c.setColorAt(d++,u.setRGB(o,_,y))}if(e===0&&(t===0||Math.abs(t)===2))for(let e of[-1,1])a.push(new v(r+h*.36*e,g+3.5,i-f*.34));b(g*.5,h,g,f,0),b(g+.2,h+.1,.42,f+.1,1),b(g+2,h*.54,3.7,f*.62,.5),t%3==0&&(b(g+6,.21,10,.21,.5),b(g+11,.69,.69,.69,1));for(let e of[-1,1])b(g*.73,.28,g*.54,f+.32,1,e*h*.48)}s.finish(),c.count=d,c.name=`Downtown waterfront`,e.add(c);let y=new P,b=new P,x=2505802;for(let{x:e,y:t,z:n}of a){y.tube(x,e,t-1.7,n,.95,3.4);for(let r of[-.25,-1.05])b.tube(0xff945f,e,t+r,n,.99,.14)}Le(e,i,a),y.box(x,-2.5,-.33,11.5,19,.65,65),y.box(1517109,0,-1.9,222,840,4,356);for(let e=-190;e<=190;e+=5)y.box(x,e,1.54,45,.13,3.2,.13),b.box(0xffb065,e,3.21,45,.4,.22,.4);for(let e=0;e<=13;e++)for(let t of[-11.8,6.8])y.tube(x,t,-2.08,-20.5+e*4.9,.29,3.48),y.tube(0xc9764a,t,-.87,-20.5+e*4.9,.317,.15);for(let e=-11;e<=6;e+=2)y.tube(x,e,-2.1,-20.71,.24,3.6);y.box(x,0,-.09,-22.21,3.76,.23,2.56);for(let e of[-1,1]){for(let t=0;t<4;t++)y.tube(x,e*1.78,.56,-20.95-t*.79,.06,1.12);b.box(0xff9a64,e*1.78,1.13,-22.12,.09,.056,2.52),y.box(x,e*1.67,1.57,-20.73,.2,3.14,.21),b.box(0xe74670,e*1.67,1.74,-20.6,.065,2.45,.042);for(let t=0;t<6;t++)b.box(0xffc88a,e*1.41,.018,-21.19-t*.403,.27,.012,.07)}y.box(x,0,3.1,-20.73,3.73,.66,.26);let S=document.createElement(`canvas`);S.width=1024,S.height=192;let w=S.getContext(`2d`);w.fillStyle=`#111b27`,w.fillRect(0,0,1024,192),w.textAlign=`center`,w.fillStyle=`#ffb390`,w.font=`bold 42px monospace`,w.fillText(`P I E R   5 7     /     B O A R D I N G`,512,53),w.shadowColor=`#ff2a94`,w.shadowBlur=19,w.fillStyle=`#fff8df`,w.font=`900 102px sans-serif`,w.fillText(`GREAT WHEEL`,512,159);let T=new ne(S);T.colorSpace=_;let O=new t(new E(3.63,.66),new C({map:T}));O.position.set(0,3.1,-20.58),e.add(O),y.mesh(e),b.mesh(e,!0);let k=new D,j=new E;k.setIndex(j.index),k.setAttribute(`position`,j.getAttribute(`position`)),k.setAttribute(`seed`,new n(Float32Array.from({length:25600},m),4)),k.instanceCount=6400;let M=new t(k,new o({uniforms:{seconds:i,aboard:{value:!1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
    attribute vec4 seed;
    uniform float seconds;
    uniform bool aboard;
    varying float alpha;
    void main(){
      float speed=8.+seed.w*3.;
      vec3 span=vec3(40.,24.,40.);
      vec3 p=mod(seed.xyz*span+vec3(seconds*1.15,-speed*seconds,0.)-cameraPosition+.5*span,span)-.5*span;
      float d=length(p);
      alpha=(.12+.26*seed.w)*smoothstep(aboard?1.9:.5,aboard?3.:1.9,d)*(1.-smoothstep(9.,18.,d));
      p+=cameraPosition;
      if(p.y<0.&&abs(p.x)<7.&&p.z>-21.)alpha=0.;
      vec4 v=viewMatrix*vec4(p+position.y*vec3(-.029,.019*speed,0.),1.);
      v.x+=position.x*(.009+.0016*d);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    varying float alpha;
    void main(){gl_FragColor=vec4(.47,.74,1.,alpha);}
    `}));return M.name=`rain`,M.frustumCulled=!1,e.add(M),(e,t,n)=>{s.update(e,n),i.value=e,M.material.uniforms.aboard.value=t}}var Zt=e((()=>{N(),Be(),Yt(),F(),Te()})),Qt,$t=e((()=>{Qt=`uniform sampler2D grain;
uniform sampler2D mirror;
uniform vec2 framing;
uniform float seconds;
varying vec3 point;
varying vec4 clip;

float field(vec2 p) {
  return texture2D(grain,p/256.).r;
}

// Three taps soften the low resolution mirror and break up thin points of light.
vec3 reflected(vec2 scatter, vec2 blur) {
  vec2 uv = .5 + (clip.xy / clip.w) * vec2(.5,-.5) * framing.x;
  uv += scatter * vec2(framing.y,1.);
  return texture2D(mirror,uv).rgb * .52
       + (texture2D(mirror,uv+blur).rgb + texture2D(mirror,uv-blur).rgb) * .24;
}

#ifdef SEA
uniform float ferry;
varying vec2 slope;

// Intersect the reflection ray with each light's plane. This keeps the hot cores
// of the LED rim and moving windows in place below the level of the deck.
vec3 glints(vec3 ray) {
  float forward = max(.08,-ray.z);
  float wheelDepth = point.z + 25.;
  vec2 rim = point.xy + ray.xy * (wheelDepth/forward) - vec2(0.,27.2);
  float radius = abs(length(rim)-24.6);
  float visible = smoothstep(.07,.36,-ray.z)*smoothstep(-.08,.17,ray.y);
  vec3 pink = vec3(1.,.009,.214) * (.12*exp(-radius*.28)+1.4*exp(-radius*2.1));
  pink += vec3(.85,.47,.75)*exp(-radius*6.);
  pink *= smoothstep(0.,4.,wheelDepth);
  float shipDepth = point.z + 90.5;
  vec2 ship = point.xy + ray.xy * (shipDepth/forward) - vec2(ferry,7.15);
  float windows = exp(-.56*abs(abs(ship.y)-1.65)) * (1.-smoothstep(25.,32.,abs(ship.x)));
  vec3 amber = vec3(1.18,.5,.095) * windows * smoothstep(0.,6.,shipDepth);
  return (pink + amber) * visible;
}

vec3 harbor(vec3 eye, float distanceToEye) {
  vec2 p = point.xz;
  // Crosswind chops the larger swells. The short ripples run faster than their
  // parent waves on screen, but cover less distance per second in world space.
  vec2 wind = seconds * vec2(.23,.51);
  float swell = field((p-wind)*vec2(1.7,3.9)) - .5;
  float chop = field((p+wind.yx*.68)*vec2(5.,9.)) - .5;
  float ripple = field((p-wind*.41)*vec2(13.,28.)) - .5;
  float fine = field((p+wind*.18)*vec2(38.,59.)) - .5;
  vec2 gradient = slope + vec2(.22*chop+.11*swell-.09*fine, .34*swell-.16*chop+.29*ripple+.17*fine);
  vec3 normal = normalize(vec3(-gradient.x,1.,-gradient.y));
  vec3 tilt = mat3(viewMatrix) * vec3(gradient.x,0.,gradient.y);
  vec2 shift = vec2(tilt.x*(.1+.21*eye.y),tilt.z*.32 + tilt.y*.21);
  vec3 lights = reflected(shift,vec2(.0012,.0045+abs(chop)*.023));
  float grazing = pow(1.-clamp(dot(eye,normal),0.,1.),3.);
  float crest = smoothstep(-.18,.26,point.y+2.2);
  vec3 color = mix(vec3(.001,.009,.015),vec3(.004,.056,.081),crest);
  color *= .56+.7*swell+.37*chop+.54*grazing;
  color += lights * (.33+.52*grazing) * (.91+.59*ripple);
  color += glints(reflect(-eye,normal)) * (.56+.35*crest+.66*fine);
  color += vec3(.055,.27,.34)*smoothstep(.29,.58,length(gradient))*crest;
  float edge = max(max(-12.-p.x,p.x-7.),max(-21.-p.y,p.y-44.));
  color *= .41+.59*smoothstep(-.8,2.7,edge);
  return mix(color,vec3(.009,.073,.11),smoothstep(47.,260.,distanceToEye));
}

#else

float rain(vec2 p) {
  vec2 cell = p*3.2;
  float seed = field(floor(cell)+.5);
  float age = fract(seconds*1.52+seed*13.);
  vec2 center = .32+.36*fract(seed*vec2(33.,19.));
  float r = length(fract(cell)-center);
  float line = abs(r-.31*age);
  return (1.-smoothstep(.004,.049,line))*(1.-age)*step(.64,seed);
}

vec3 timber(vec3 eye, float distanceToEye) {
  vec2 p = point.xz;
  // Quarter-metre timbers with staggered butt joints, worn edges and paired
  // fasteners. The wet areas run across the joints while grain follows the wood.
  vec2 board = p/vec2(.25,4.8);
  board.y += floor(field(vec2(floor(board.x),0.)+.5)*5.)*.2;
  float stain = field(floor(board)+.5);
  vec2 seam = abs(fract(board+.5)-.5)*vec2(.25,4.8);
  float joint = min(seam.x,seam.y);
  float jointWidth = .005 + .55*fwidth(joint);
  float gap = (1.-smoothstep(.001,jointWidth,joint))*min(1.,.008/jointWidth);
  float nail = distance(seam,vec2(.047,.068));
  float bolt = 1.-smoothstep(.004,.009+min(.005,fwidth(nail)),nail);
  float bend = field(p*vec2(14.,1.9))-.5;
  vec2 timberUV = vec2(p.x+.011*bend+stain,p.y);
  float streak = field(timberUV*vec2(129.,3.5));
  float grit = field(p*vec2(225.,82.));
  float fleck = field(p*vec2(38.,15.));
  float film = field(p*vec2(3.1,1.85))+.25*(fleck-.5)+.14*(grit-.5);
  float wet = smoothstep(.22,.69,film);
  float ring = rain(p)*wet*(1.-smoothstep(3.,14.,distanceToEye));
  float grainLight = .44+.43*stain+.51*streak+.25*(grit-.5);
  vec2 rough = vec2(streak-.5, fleck-.5+.64*(grit-.5)+ring);
  rough *= vec2(.023,.083)*(1.07-.77*wet);
  rough.y += (stain-.5)*.009;
  vec3 light = reflected(rough,vec2(.0018,.006+.021*abs(grit-.5)));
  float gloss = (.28+.68*wet)*(1.-.69*eye.y);
  vec3 color = vec3(.029,.018,.015)*grainLight + vec3(.006,.012,.018)*(.85-.38*wet);
  color += light*gloss*(.63+.76*grit);
  float arcade = exp(-.78*abs(p.x+6.5))*smoothstep(-15.,-10.,p.y);
  color += vec3(.35,.103,.018)*arcade*(.49+fleck)*grainLight;
  color += vec3(.09,.003,.019)*exp(-.16*(p.y+21.))*(.45+wet);
  color += vec3(.09,.14,.17)*ring;
  color += vec3(.042,.057,.068)*(1.-smoothstep(0.,.011,joint))*wet;
  color *= (1.-.92*gap)*(1.-.81*bolt);
  color += vec3(.105,.12,.135)*bolt*step(.068,seam.y)*streak;
  float margin = min(min(7.-p.x,p.x+12.),min(44.-p.y,p.y+21.));
  color *= .41+.59*smoothstep(.01,.44,margin);
  return mix(color,vec3(.011,.047,.071),smoothstep(19.,75.,distanceToEye));
}
#endif

void main() {
  vec3 eye = cameraPosition-point;
  float d = length(eye);
  #ifdef SEA
    vec3 color = harbor(eye/d,d);
  #else
    vec3 color = timber(eye/d,d);
  #endif
  gl_FragColor = vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function en(e){let t=e?128:176,n=new E(2,2,t,t),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=-r.getY(e);r.setXYZ(e,23*t+42*t**3+840*t**11,-2.2,11+48*n+29*n**3+840*n**13)}return n}function tn(e,n){let i=new y(1,1),a=new ee,s=1.18,c={grain:{value:ce()},mirror:{value:i.texture},seconds:{value:0},ferry:{value:st(0)},framing:{value:new r(1/s,1)}};function l(n,r){let i=new o({uniforms:c,defines:r===`bay`?{SEA:1}:{},vertexShader:nn,fragmentShader:Qt}),a=new t(n,i);return a.name=r,e.add(a),a}let d=l(new E(19,65),`deck`);d.rotation.x=-Math.PI/2,d.position.set(-2.5,0,11.5);let f=l(en(n),`bay`);f.renderOrder=1;let p=new j,m=new u,h=new u;function g(e){a.copy(e,!1),a.position.y*=-1,a.rotation.x*=-1,a.zoom/=s,a.updateMatrixWorld(),a.updateProjectionMatrix(),p.setComponents(0,1,0,-.004).applyMatrix4(a.matrixWorldInverse),m.set(p.normal.x,p.normal.y,p.normal.z,p.constant),h.set(Math.sign(m.x),Math.sign(m.y),1,1).applyMatrix4(a.projectionMatrixInverse),m.multiplyScalar(2/m.dot(h));let t=a.projectionMatrix.elements;t[2]=m.x,t[6]=m.y,t[10]=m.z+1,t[14]=m.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert()}let _=-1/0;return function(t,r,o,s,l=!0){if(c.seconds.value=o,c.ferry.value=st(o),c.framing.value.y=1/r.aspect,!l)return;if(r.rotation.x>=b.degToRad(r.fov/2)){_=-1/0;return}if(!s&&o>=_&&o-_<.1)return;_=o;let{width:u,height:p}=t.domElement,m=Math.min(.78,(n?640:1024)/Math.max(u,p));i.setSize(Math.max(1,Math.round(u*m)),Math.max(1,Math.round(p*m))),g(r);let h=t.getRenderTarget(),v=e.getObjectByName(`rain`),y=v?.visible,x=d.visible,S=f.visible;v&&(v.visible=!1),d.visible=f.visible=!1;try{t.setRenderTarget(i),t.render(e,a)}finally{t.setRenderTarget(h),d.visible=x,f.visible=S,v&&(v.visible=!!y)}}}var nn,rn=e((()=>{N(),dt(),ue(),$t(),nn=`
  uniform float seconds;
  varying vec3 point;
  varying vec4 clip;
  #ifdef SEA
    varying vec2 slope;
    // A horizontal orbit sharpens each crest, with a longer trough behind.
    void swell(vec2 k, float speed, float height, vec2 p) {
      float phase = dot(k,p) - seconds * speed;
      float shift = height * sin(phase);
      point.y += height * cos(phase);
      point.xz -= .69 * normalize(k) * shift;
      slope -= k * shift;
    }
  #endif
  void main() {
    point = (modelMatrix * vec4(position,1.)).xyz;
    #ifdef SEA
      vec2 p = point.xz;
      float nearPier = 1. - smoothstep(34.,83.,length(p));
      slope = vec2(0.);
      swell(vec2(.16,.51),2.29,.04+.105*nearPier,p);
      swell(vec2(-.75,.56),3.03,.083*nearPier,p);
      swell(vec2(.91,1.31),3.96,.045*nearPier,p);
      swell(vec2(-1.61,1.77),4.85,.023*nearPier,p);
    #endif
    clip = projectionMatrix * viewMatrix * vec4(point,1.);
    gl_Position = clip;
  }
`}));function an(e){let t=e.createBuffer(2,$*5,$);for(let e=0;e<2;e++){let n=t.getChannelData(e),r=0;for(let e=0;e<n.length;e++){let t=ln();r+=.045*(t-r),n[e]=.19*t+1.4*r}for(let e=0;e<520;e++){let e=Math.floor(Math.random()*n.length),t=.51*Math.random()**4;for(let r=0;r<410;r++)n[(e+r)%n.length]+=ln()*t*(1-r/410)**3}}return t}function on(e){let t=e.createBuffer(1,$*13,$),n=t.getChannelData(0),r=0,i=0;for(let e=0;e<n.length;e++){let t=ln();r+=.036*(t-r),i+=.26*(t-i),n[e]=.68*r+.09*i}for(let e of[.2,2.5,5.6,7.1,10.5]){let t=.65+Math.random()*.55,a=$*(1.7+Math.random()*1.6),o=Math.round(e*$);for(let e=0;e<a;e++){let s=e/a,c=Math.min(1,s*7)*(1-s)**2*t,l=ln();r+=.05*(l-r),i+=.39*(l-i),n[(o+e)%n.length]+=c*(r*1.7+i*.48)}}return t}function sn(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);function n(t,n,r,i){let a=e.createGain();a.gain.value=0;let o=e.createBufferSource();return o.buffer=t,o.loop=!0,o.playbackRate.value=n,o.connect(a).connect(i),o.start(0,r),a.gain}function r(){let n=e.createStereoPanner();return n.connect(t),n}let i=on(e),a=[-12,7].map((e,t)=>{let a=r();return{x:e,pan:a.pan,volume:n(i,t?1.07:.93,t*5.3,a)}}),o=e.createBiquadFilter();o.type=`lowpass`,o.connect(t);let s=n(an(e),1,0,o),c=e.createBiquadFilter();c.type=`bandpass`,c.frequency.value=410,c.Q.value=.72,c.connect(t);let l=n(i,1.38,1.8,c),u=e.createOscillator();u.type=`triangle`,u.frequency.value=87;let d=e.createGain();d.gain.value=0,u.connect(d).connect(t),u.start();let f=new AbortController,p=[[-6.2,5.8,25],[1.67,3.1,-20.73]].map(([t,n,i])=>{let a=e.createGain();a.gain.value=0;let o=e.createBiquadFilter();o.type=`lowpass`;let s=r();return a.connect(o).connect(s),{x:t,y:n,z:i,gain:a,tone:o,pan:s}}),m=-1/0,h=ke(e,p.map(e=>e.gain),f.signal,()=>m),g=r(),_=e.createGain();_.connect(g);let v=new Set;function y(t,n,r,i,a,o=!1){let s=e.createOscillator(),c=e.createGain();return s.connect(c).connect(t),s.frequency.value=n,c.gain.setValueAtTime(0,r),o?c.gain.linearRampToValueAtTime(i,r+.007):(s.type=`triangle`,s.frequency.setValueAtTime(n*.974,r),s.frequency.linearRampToValueAtTime(n,r+.19),c.gain.linearRampToValueAtTime(i,r+.27),c.gain.linearRampToValueAtTime(i*.85,r+a*.62)),c.gain.exponentialRampToValueAtTime(1e-5,r+a),v.add(s),s.onended=()=>v.delete(s),s.start(r),s.stop(r+a),s}function b(t){t>h.next-4&&t<h.next+7&&(t=h.next+7),m=t,y(_,110,t,.062,2.9);let n=y(_,164.6,t+.076,.042,3.1);n.onended=()=>{v.delete(n)&&b(e.currentTime+49+Math.random()*17)}}function x(){for(let e of v)e.stop();v.clear(),m=-1/0}let S,C=NaN,w=NaN,T=NaN,E=NaN;function D(){x(),h.reset(),b(e.currentTime+11),S=void 0}function O(n,r,i){let{x:c,y:f,z:m}=n.position,h=n.rotation.y,v=e.currentTime,b=(e,t)=>(e*Math.cos(h)-t*Math.sin(h))/Math.max(1,Math.hypot(e,t)),x=(i===void 0?55:st(i))-c,D=-100-m;if(g.pan.setTargetAtTime(.64*b(x,D),v,.1),_.gain.setTargetAtTime((r?.74:1)/(1+(Math.hypot(x,D)/230)**2),v,.22),S===r&&c===C&&f===w&&m===T&&h===E)return;C=c,w=f,T=m,E=h,S===!1&&r&&(y(t,698,v,.054,1.28,!0),y(t,1412,v,.023,.73,!0),y(t,1894,v,.01,.42,!0)),S=r;let O=Math.max(0,Math.min(1,(f-1.62)/49));for(let e of a){let t=Math.hypot(e.x-c,Math.min(0,m+21),f+2.2);e.pan.setTargetAtTime(.77*b(e.x-c,Math.max(0,-21-m)),v,.085),e.volume.setTargetAtTime((r?.36:.82)/(1+t/12),v,.25)}for(let e of p){let t=e.x-c,n=e.z-m,i=Math.hypot(t,e.y-f,n),a=1/(1+(i/53)**2),o=(t*Math.cos(h)-n*Math.sin(h))/Math.max(1,i);e.pan.pan.setTargetAtTime(.77*o,v,.085),e.gain.gain.setTargetAtTime((r?.31:.38)*a,v,.17),e.tone.frequency.setTargetAtTime((r?4300:8e3)*(.58+.42*a),v,.17)}o.frequency.setTargetAtTime(r?1650:7300,v,.2),s.setTargetAtTime(r?.17:.29,v,.18),l.setTargetAtTime(r?.32+.57*O:0,v,.54),d.gain.setTargetAtTime(r?.021:0,v,.36),u.frequency.setTargetAtTime(87+15*O,v,.45)}D(),t.gain.setTargetAtTime(.83,e.currentTime,.055);function k(){f.abort(),h.reset(),t.gain.setTargetAtTime(0,e.currentTime,.009),setTimeout(()=>{x(),e.close()},80)}return{update:O,reset:D,mute:k}}function cn(e){let t=document.querySelector(`#sound`);t.hidden=typeof AudioContext>`u`;let n;function r(e){t.setAttribute(`aria-pressed`,String(e)),t.title=e?`Mute sound`:`Enable sound`,t.setAttribute(`aria-label`,t.title)}function i(){n?.mute(),n=void 0,r(!1)}return document.addEventListener(`visibilitychange`,()=>{document.hidden&&i()}),t.onclick=async()=>{if(n)return i();let t,a;try{if(t=new AudioContext,a=sn(t),n=a,await t.resume(),n!==a)return;r(!0),e()}catch{!a&&t&&t.close(),n===a&&i()}},{update(e,t,r){n?.update(e,t,r)},reset(){n?.reset()}}}var $,ln,un=e((()=>{Me(),dt(),$=24e3,ln=()=>Math.random()-.5}));async function dn(e,t){let n=new c;n.fog=new ae(1266026,.0034);let r=new ie(9820671,1.3);r.position.set(-4,10,6);let i=new T(0xff267f,105,31);i.position.set(0,7,-21),n.add(r,i,new a(0xaadfff,7688824,1.7));let o=await new l().loadAsync(he),s=Mt(n),u=ht(n),d=Xt(n,o),f=He(n),p=tn(n,e),m=Ae(n,new v,[{x:-4.72,z:22,yaw:-1.4,height:1.02,coat:2572390,accent:0xf35944,gear:`umbrella`},{x:-4.43,z:20.21,yaw:-.94,height:.94,coat:0x9f4331,accent:0xffac45,gear:`pack`},{x:4.87,z:18.21,yaw:1.8,height:1.03,coat:4613498,accent:1154720,gear:`umbrella`},{x:5.07,z:16.42,yaw:1.81,height:.96,coat:0xd78737,accent:0xc24a32,gear:`phone`},{x:-2.64,z:7.25,yaw:-1.97,height:1.05,coat:3760222,accent:0xf09131,gear:`umbrella`,walk:[0,9.54,7.2]},{x:-4.76,z:9.04,yaw:-1.5,height:.98,coat:7881306,accent:0xace2e4,gear:`cap`},{x:3.67,z:-10,yaw:1.39,height:1,coat:8923462,accent:2666184,gear:`pack`,walk:[0,13,2]},{x:-4.32,z:-6.5,yaw:-2,height:1.01,coat:3302243,accent:0xd23569,gear:`umbrella`},{x:-4.62,z:-8.29,yaw:-.73,height:.93,coat:6769987,accent:0xe0a458,gear:`cap`},{x:-3.99,z:-17,yaw:2.85,height:1.01,coat:2311259,accent:0xc14b28,gear:`phone`},{x:4.96,z:-17.73,yaw:2.8,height:1,coat:9911606,accent:0xfc9d3b,gear:`umbrella`}]),h=new URLSearchParams(location.search).get(`omit`)!==`reflection`,g=xt(),_=cn(t),y=matchMedia(`(prefers-reduced-motion: reduce)`);y.addEventListener(`change`,t);let b=document.querySelector(`#board`),x=document.querySelector(`#leave`),S=document.querySelector(`.place p`),C=b.querySelector(`span`),w=new v,E,D=0,O=0,k=0,A=!1,j=()=>document.body.classList.contains(`clean`);function M(){E&&!b.hidden&&!j()&&g.board(E.position,y.matches)&&(O=E.rotation.x,k=E.rotation.y,E.rotation.set(y.matches?-.33:-.18,y.matches?-.43:0,0,`YXZ`),b.hidden=!0,t())}function ee(){E&&g.aboard&&(g.leave(E.position),x.hidden=!0,t())}le(b,M),le(x,ee),window.addEventListener(`keydown`,e=>{e.repeat||e.altKey||e.ctrlKey||e.metaKey||(e.code===`KeyE`&&!j()&&(g.aboard?ee():M()),e.code===`Escape`&&ee())});function N(){g.reset(),D=0,A=!1,b.hidden=x.hidden=!0,_.reset()}function te(e,t){E=e,y.matches||(D+=t);let n=g.advance(e.position,t,y.matches);A&&!g.aboard&&e.rotation.set(O,k,0,`YXZ`),A=g.aboard,e.updateMatrixWorld(),w.set(0,1.56,-22).project(e);let r=g.ready(e.position)&&Math.abs(w.x)<.96&&Math.abs(w.y)<.96&&w.z>-1&&w.z<1;b.hidden===r&&(b.hidden=!r),x.hidden===A&&(x.hidden=!A);let i=y.matches?`View from the top`:`Ride the Great Wheel`;C.textContent!==i&&(C.textContent=i),document.body.classList.toggle(`counter`,r||A);let a=e.position.z<0?`23:56   /   GREAT WHEEL`:`23:56   /   ELLIOTT BAY`;return S.textContent!==a&&(S.textContent=a),s(n,D),u(D),f(D),m(D,0,e),d(D,A,y.matches),_.update(e,A,D),!y.matches||g.moving}return{scene:n,update:te,reset:N,constrain:g.constrain,reflect(e,t,n){p(e,t,D,n,h)}}}e((()=>{N(),se(),qe(),yt(),pe(),It(),Zt(),rn(),Dt(),un(),ve()}))();export{dn as pier};