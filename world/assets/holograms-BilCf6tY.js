import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{n as t,t as n}from"./index-jIEK2YJw.js";import{$ as r,Bt as i,C as a,Dt as o,E as s,It as c,M as l,Mt as u,Q as d,R as f,Rt as p,T as m,Tt as h,Vt as g,X as _,Z as v,b as y,c as b,d as x,et as S,g as C,ht as w,it as T,l as E,m as D,nt as O,o as k,r as A,s as j,t as ee,tt as te,u as M,ut as ne,y as N,zt as P}from"./three-CtLoLJUb.js";function F(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;I.copy(t),I[r]=0,I.normalize();let l=.5*o/(o+s),u=1-I.angleTo(e)/c;return Math.sign(I[n])===1?u*l:s/(o+s)+l+l*(1-u)}var I,L,re=e((()=>{A(),I=new g,L=class e extends j{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new g,c=new g,l=new g(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new g,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=F(m,c,`z`,`y`,i,n),f[a+1]=1-F(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-F(m,c,`z`,`y`,i,n),f[a+1]=1-F(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-F(m,c,`x`,`z`,i,e),f[a+1]=F(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-F(m,c,`x`,`z`,i,e),f[a+1]=1-F(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-F(m,c,`x`,`y`,i,e),f[a+1]=1-F(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=F(m,c,`x`,`y`,i,e),f[a+1]=1-F(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}}}));function ie(e){let t=new z;t.shape(new f([[0,0],[.103,0],[.105,.022],[.152,.044],[.208,.106],[.237,.175],[.24,.201],[.225,.201],[.219,.17],[.155,.1],[0,.1]].map(([e,t])=>new i(e,t)),40),1922400,0,0,0),t.shape(new c(.232,.007,6,40),H,0,.161,0,1,1,1,0,Math.PI/2),t.shape(new c(.233,.009,8,40),B,0,.201,0,1,1,1,0,Math.PI/2),t.shape(new C(.225,.225,.009,40),0x9e3816,0,.19,0);let n=new c(.12,.005,5,20);for(let e=0;e<9;e++)t.shape(n,0xffbe57,Math.cos(e*2)*.06,.195+e*.001,Math.sin(e)*.04,1,.8,1,0,1.58);for(let e of[-.1,.085])t.dot(H,e,.218,.066,.076,.029,.055),t.dot(0xff8b0d,e,.244,.066,.036,.013,.034);for(let e=0;e<14;e++)t.tube(e%2?5484341:0xa8d562,.075*Math.cos(e*4),.203+e%3*.005,-.043+.05*Math.sin(e),.013,.015),t.dot(0xf78e32,.185*Math.cos(e*2),.195,.185*Math.sin(e*2),.01,.002,.008);for(let e of[-.124,-.065])t.box(1783841,e,.263,-.125,.081,.162,.006,e*3,.16);for(let e of[.194,.235])t.tube(0xe6a66a,e,.34,-.09,.008,.41,-e*2.65,-.21);return t.mesh(e)}function ae(e){let t=new z;t.soft(H,0,1.1,-11.45,.62,.62,.47),t.soft(0xb1251a,0,1.1,-11.2,.44,.42,.07),t.tube(0xffdba1,0,1.188,-11.16,.071,.014,0,Math.PI/2);for(let e of[-.023,0,.023])t.box(0xc12715,e,1.188,-11.15,.014,.087,.01,-.42);t.tube(V,0,1.405,-11.45,.131,.2),t.tube(B,0,1.45,-11.45,.143,.035);for(let e of[-1,1])t.dot(V,.32*e,1.29,-11.42,.124,.124,.124),t.tube(B,.39*e,1.29,-11.41,.13,.075,1.57),t.box(0xdd3924,.19*e,1.327,-11.241,.07,.15,.06,-e*.22);t.mesh(e);let n=new z;n.soft(H,0,0,0,.72,.5,.52),n.soft(8735287,0,-.007,.163,.658,.418,.248),n.soft(529697,0,-.007,.177,.642,.394,.255),n.tube(V,0,.251,0,.212,.036),n.tube(0xd54324,0,.28,0,.245,.054),n.tube(0xffcf78,0,.273,0,.248,.009);for(let e=0;e<8;e++)n.dot(H,.172*Math.cos(e*.7854),.35,.172*Math.sin(e*.7854),.124,.1,.124);n.dot(H,0,.408,0,.197,.082,.192);let r=new z;for(let e of[-1,1]){n.tube(V,e*.36,0,0,.138,.061,1.57),n.tube(B,e*.398,0,0,.11,.06,1.57),n.tube(V,e*.43,0,0,.057,.007,1.57);for(let t=0;t<3;t++)r.box(0xff7345,e*(.168+t*.023),-.067,.303,.01,.033,.006,-.25);r.box(9431004,e*.021,-.064,.308,.05,.012,.006,e*.2)}let i=n.mesh(e);r.mesh(i,!0);let a=new z;for(let e of[-.108,.108])a.soft(7667695,e,0,0,.056,.114,.019);let o=a.mesh(i,!0);o.position.set(0,.022,.306);let s=new z;for(let e of[-1,1]){s.soft(V,e*.3,0,0,.142,.142,.194),s.soft(H,e*.32,.027,0,.136,.135,.194);for(let t of[-.057,.003,.063])s.soft(B,e*.269,-.01,t,.064,.072,.051)}let c=s.mesh(e),l=new z;for(let e of[-.337,.337])l.tube(4346457,e,0,0,.054,1,0,Math.PI/2);let u=l.mesh(e),d=ie(e),f=_.smoothstep;return function(e,t){let n=f(t,.35,1.8),r=f(t,0,.52)-f(t,1.8,2.65),a=f(t,.1,.7)-f(t,1.55,2.5);return i.position.set(0,1.714+.014*Math.sin(e*1.97)-.08*a,-11.44+.1*a),i.rotation.set(.34*a,.09*Math.sin(e*.74),.055*Math.sin(e*1.34)+.1*a),o.scale.y=1-.92*f(Math.sin(e*1.53),.98,1),c.position.set(0,1.153+.084*(1-r),-11+r*(.02+.54*n)),u.position.set(0,(c.position.y+1.29)/2,(c.position.z-11.42)/2),u.scale.z=c.position.z+11.42,u.rotation.x=Math.atan2(1.29-c.position.y,u.scale.z),d.visible=t>=0,d.position.set(0,1.027+.05*(1-n),-10.95+.49*n),d}}var oe,se,ce,le,ue,de,R,fe,z,B,V,H,pe=e((()=>{A(),re(),oe=new j,se=new L(1,1,1,2,.21),ce=new u(1,12,8),le=new C(1,1,1,14),ue=new v,de=new d,R=new g,fe=new D,z=class{vertices=[];normals=[];colors=[];indices=[];shape(e,t,n,r,i,a=1,o=1,s=1,c=0,l=0){let u=this.vertices.length/3,{position:d,normal:f}=e.attributes;de.makeRotationFromEuler(new y(l,0,c,`ZXY`)),de.scale(R.set(a,o,s)).setPosition(n,r,i),ue.getNormalMatrix(de),fe.setHex(t);for(let e=0;e<d.count;e++)R.fromBufferAttribute(d,e).applyMatrix4(de),this.vertices.push(R.x,R.y,R.z),R.fromBufferAttribute(f,e).applyNormalMatrix(ue),this.normals.push(R.x,R.y,R.z),this.colors.push(fe.r,fe.g,fe.b);let p=e.index;for(let e=0;e<(p?.count??d.count);e++)this.indices.push(u+(p?p.getX(e):e))}box(e,t,n,r,i,a,o,s=0,c=0){this.shape(oe,e,t,n,r,i,a,o,s,c)}soft(e,t,n,r,i,a,o,s=0){this.shape(se,e,t,n,r,i,a,o,s)}dot(e,t,n,r,i,a,o){this.shape(ce,e,t,n,r,i,a,o)}tube(e,t,n,r,i,a,o=0,s=0){this.shape(le,e,t,n,r,i,a,i,o,s)}mesh(e,t=!1){let n=new E;n.setAttribute(`position`,new a(this.vertices,3)),n.setAttribute(`normal`,new a(this.normals,3)),n.setAttribute(`color`,new a(this.colors,3)),n.setIndex(this.indices);let i=t?new S({vertexColors:!0}):new O({vertexColors:!0,specular:2367772,shininess:36}),o=new r(n,i);return e.add(o),o}},B=0xdd7140,V=1319720,H=0xf9edcd}));function me(e,t){return t<4.4&&e<we(t)?-2.15*Ce(t):0}function he(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function ge(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,we(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=he(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var _e,ve,ye,be,xe,Se,Ce,we,Te=e((()=>{_e=2.15,ve=4.4,ye=-6.1,be=-6.74,xe=-5.08,Se=-3.59,Ce=e=>Math.max(0,Math.min(1,(ve-e)/10.5)),we=e=>Se+-1.4900000000000002*Ce(e)})),Ee,De=e((()=>{A(),Ee=class{lamps=[];add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new o({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
        varying vec2 q;
        varying vec3 shade;
        void main(){
          q=position.xy;
          vec4 p=modelViewMatrix*instanceMatrix[3];
          p.xy+=q*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
          shade=instanceColor;
          gl_Position=projectionMatrix*p;
        }
      `,fragmentShader:`
        varying vec2 q;
        varying vec3 shade;
        void main(){
          float r=dot(q,q);
          float glow=.41*exp(-5.*r)+1.3*exp(-56.*r);
          gl_FragColor=vec4(shade,glow*(1.-smoothstep(.7,1.,r)));
        }
      `}),n=new l(new w(2,2),t,this.lamps.length),r=new d,i=new D;this.lamps.forEach(([e,t,a,o,s,c],l)=>{n.setMatrixAt(l,r.makeScale(s*c,s,1).setPosition(e,t,a)),n.setColorAt(l,i.setHex(o))}),e.add(n)}}})),Oe,ke,Ae,je,Me,Ne,Pe,Fe,U,Ie=e((()=>{Oe=.308,ke=[30.4,-9.4],Ae=[0,12],je=[0,-10],Me=[1.42,-5.45],Ne=[41,.5],Pe=[2.7,9.1,-8.65],Fe=[{name:`Main Arcade`,base:4.14,roof:6.4,ring:[[-7,-5.2],[0,-7.1],[65,-27.12],[65,-38],[-7,-31]]},{name:`Economy Market`,base:0,roof:8,ring:[[-40,-5.9],[-7.1,-3.6],[-6.9,30.9],[-40,30.8]]},{name:`Corner Market`,base:0,roof:12,ring:[[15.8,4.8],[16.2,3.1],[17.4,1.9],[35,-3.55],[47,-3.55],[47,-6.61],[59.1,-11],[62.4,-8.5],[62.4,30.5],[17.8,30.8],[16.4,29.8],[15.8,28.1]]}],U={pikePlaceSlope:Oe,postAlley:ke,start:Ae,fish:je,pig:Me,ramen:Ne,clockFrame:Pe,buildings:Fe}}));function Le(e,t,n){let[r,i]=U.pig,a=e=>e>r-1.32&&e<r+1.2;a(t)&&(e=>e>i-.99&&e<i+1.08)(n)&&(a(e.x)?n=e.z<i?i-.99:i+1.08:t=e.x<r?r-1.32:r+1.2),e.x=t,e.z=n}function Re(e,t,n){if(ge(e,t,n))return;t=Math.max(-2.95,Math.min(W+4.75,t));let r=e=>4.55-Be*e;if(t>14&&n>r(t)&&(e.x<=14?t=14:t<=K&&(n=r(t))),t>K){let r=Math.max(3.25,4.53-(t-K)*.65),i=He+r,a=2.62,o=e.z>He+3.25&&e.x>K+2;if(n>i&&(o||Math.abs(t-W)<=a)){n=Math.min(G-.5,n);let r=Math.min(a,Math.max(.86,.86+(G-1.55-n)*.82));e.x=Math.max(W-r,Math.min(W+r,t)),e.z=n;return}e.x=t,e.z=Math.min(i,Math.max(He-Math.min(3.14,r),n));return}t>3.8&&n<-5.78&&e.x<=3.8&&e.z<-5.78&&(t=3.8);let i=t<=3.8?-6.05:Math.min(-5.78,-3.18-Be*t);Le(e,t,Math.max(i,Math.min(16,n)))}function ze(e,t){return e<-5?Math.max(0,Math.min(1,(-t-4.7)*1.5,(e+9)*1.6)):Math.max(0,Math.min(1,(-t-6)/1.2,(5-e)/.8),Math.min(1,(t-G+5.87)/1.2,(5-Math.abs(e-W))/.9))}var Be,Ve,W,G,K,He,Ue=e((()=>{Te(),Ie(),Be=U.pikePlaceSlope,Ve=Math.atan(Be),[W,G]=U.ramen,[K,He]=U.postAlley}));function We(e,t,n,r,i){if(i===`vendor`)return e.set(n,.2,r);let a=Math.hypot(n-t.x,r-t.z),o=(4.18-Ke[i])*(1-_.smoothstep(a,.9,2.15));return e.set(n+o*qe,0,r-o*Je)}function q(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=Ke[o],u=Ge(e)+t;return{x:J.x+qe*l+Je*u,z:J.z-Je*l+qe*u,yaw:J.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var J,Ge,Ke,qe,Je,Ye,Xe=e((()=>{Ue(),A(),J={x:13.45,z:-3.97,yaw:Ve+Math.PI/2},Ge=e=>-3.14+5.45*e,Ke={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},qe=Math.cos(J.yaw),Je=Math.sin(J.yaw),Ye=[q(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),q(0,-.25,.71,.97,3562355,0xcadab8,`browse`),q(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),q(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),q(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),q(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),q(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),q(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),q(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),q(1,.07,.28,1.09,8992845,0xffd285,`vendor`),q(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),q(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),q(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),q(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),q(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),q(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),q(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),q(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),q(3,1.99,.25,1,8472672,0xf3aa52,`choose`),q(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function Ze(e){let[t,n,r]=e.walk,i=Math.hypot(t,n),a=Math.atan2(t,n),o=i/1.03+1,s=o+3.4,c=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return l=>{let u=(l+r)%(2*s),d=u>=s,f=u%s,p=o-f,m=Math.max(0,Math.min(1,f,p)),h=1.03*(f<1?f*f*.5:p>1?f-.5:o-1-.5*Math.max(0,p)**2),g=d?1-h/i:h/i,v=d?a+Math.PI:a,y=c(v,e.yaw,_.smoothstep(f,o-.36,o+.75)),b=c(y,v+Math.PI,_.smoothstep(f,s-1,s));return{x:e.x+g*t,z:e.z+g*n,yaw:b,pace:m,travel:h}}}function Qe(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var $e,et=e((()=>{A(),Xe(),$e=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.3,height:1,coat:6057347,accent:8762529,gear:`pack`,walk:[0,4.36,3]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...Ye]}));function tt(e){let t=0xb46c31,n=2109497,r=new c(.242,.017,5,20).rotateX(Math.PI/2),i=new c(.145,.008,5,20).rotateX(Math.PI/2),a=new C(.146,.073,.114,20),o=new c(.061,.007,4,14).rotateX(Math.PI/2);for(let[s,c]of rt.entries()){let l=-9.36;e.tube(n,c,.032,l,.266,.063),e.tube(1187111,c,.345,l,.066,.64),e.tube(t,c,.105,l,.08,.1),e.shape(r,t,c,.245,l),e.box(n,c,.237,l,.474,.024,.026),e.box(n,c,.237,l,.026,.024,.474),e.tube(t,c,.623,l,.235,.057),e.tube(9841947,c,.677,l,.233,.069);let u=-10.16;e.box(2106151,c,1.018,u,.51,.012,.395),e.shape(a,s%2?2642011:0xefe1b8,c,1.085,u),e.shape(i,0xba4e27,c,1.143,u),e.tube(0x9e3816,c,1.145,u,.137,.008);for(let t=0;t<4;t++)e.shape(o,0xefad55,c+.046*Math.cos(t*2),1.149+.002*t,u+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,c+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,c+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,c+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function nt(e,t){let{root:n,body:r,head:i,skin:a,coat:o,accent:s,cloth:c,round:l,box:u}=t;r.position.y=.814;let d=2175299,f=1252646,p=new g(0,1,0),m=new g;function h(e,t,n){e.position.lerpVectors(t,n,.5),m.subVectors(n,t),e.scale.y=m.length()+.009,e.quaternion.setFromUnitVectors(p,m.normalize())}for(let t of[-1,1]){let r=new g(.11*t,.79,0),a=new g(.14*t,.736,.354),o=new g(.121*t,.346,.153);h(c(n,d,0,0,0,.181,1,.18),a,r),h(c(n,d,0,0,0,.136,1,.15),o,a),l(n,f,o.x,.316,.186,.15,.149,.285),u(n,f,o.x,.257,.186,.15,.035,.28),e%3==1&&(l(i,f,t*.143,.023,.022,.069,.153,.14),l(i,s,t*.171,.023,.022,.024,.109,.092))}e%3==1?(u(r,s,0,.35,-.159,.285,.034,.045),u(r,s,0,.293,-.163,.195,.019,.035)):(l(r,o,0,.408,-.15,.402,.216,.195),u(r,s,0,.382,-.245,.147,.029,.012)),u(r,f,0,.178,-.172,.014,.254,.014);let v=[-1,1].map(e=>({side:e,upper:c(n,o,0,0,0,.153,1,.16),sleeve:c(n,o,0,0,0,.13,1,.137),hand:l(n,a,0,0,0,.107,.103,.13)})),y=[-1,1].map(()=>c(n,0xffcd83,0,0,0,.013,1,.013)),b=[-1,1].map(()=>c(n,0xffbc49,0,0,0,.009,1,.009)),x=new g,S=new g,C=new g,w=new g,T=_.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,a=T(n,.5,1.98)-T(n,2.54,3.8),o=T(n,4.1,5.1)-T(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);r.rotation.x=.275+.225*a-.18*o+.015*c,i.rotation.x=.19-.09*a-.29*o+.032*c,i.rotation.y=s*o*.98+.086*c,r.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:i}of v){x.set(e*.215,.45,0).applyMatrix4(r.matrix);let o=e===1?a:0;S.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),i.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),h(t,S,x),h(n,i.position,S)}let l=v[1].hand.position,u=T(n,.52,1.43)-T(n,1.6,2.11);for(let[e,t]of y.entries()){let n=e*2-1;C.set(.013+n*.008,1.153+.102*a,.796-.283*a),w.copy(l).sub(C).multiplyScalar(1.43).add(C),w.x+=n*.023,h(t,C,w),w.set(C.x+n*.009,C.y-.168*u,C.z+.057*u),h(b[e],C,w),b[e].scale.x=b[e].scale.z=Math.max(1e-4,.009*u)}}}var rt,it,at,ot,st=e((()=>{A(),rt=[-3.44,-2.48,-1.54,1.54,2.48,3.44],it=.64,at=[0xa44132,3166824,0xd48736,2450792,8732243,3887210],ot=[0xeec061,0xd5e2cb,9649453,0xf0ad59,6927805,0xb14c33]}));function ct(){let e=[],t=[],n=[];for(let r=0;r<10;r++){let i=e.length/3,a=[0,.35,.72,.98,1],o=[0,.035,.5,.965,1];for(let[s,c]of a.entries())for(let[a,l]of o.entries()){let u=(r+l)*Math.PI*2/10,d=Math.abs(2*l-1),f=c*(1-.06*(1-d)*c);e.push(.63*f*Math.cos(u),-.26*c**1.9-.039*d*c,.63*f*Math.sin(u));let p=s===4?2.6:(1.25-c*.44)*(r%2?.83:1)*(d===1?.24:1);if(t.push(p),s&&a){let e=i+s*o.length+a;n.push(e-6,e,e-1,e-6,e-5,e)}}}let r=t.length;for(let i=0;i<10;i++){let a=i*Math.PI/5;for(let n of[-.815,-.076])e.push(.018*Math.cos(a),n,.018*Math.sin(a)),t.push(-1);let o=r+2*i,s=r+2*((i+1)%10);n.push(o,o+1,s,o+1,s+1,s)}let i=new E;return i.setAttribute(`position`,new a(e,3)),i.setAttribute(`cloth`,new a(t,1)),i.setIndex(n),[i,new o({side:2,fog:!0,uniforms:P.clone(ee.fog),vertexShader:`
      #include <fog_pars_vertex>
      attribute float cloth;
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      ${ut}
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
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `})]}function lt(){let e=new o({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${ut}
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
    `});return[new w(.38,1.09),e]}var ut,dt=e((()=>{A(),ut=`
  vec3 lightColor() {
    return instanceColor.r>.52 && instanceColor.g>.21
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`}));function ft(e,t,n){let r=new s,i=new s;i.name=`shoppers`,e.add(i);function a(e,t,n,r){let i=new ne;return i.position.set(t,n,r),e.add(i),i}let o=new k(new g(-8,-4,-17),new g(29,4,6)),c=new m,f=new d,p=!1,h=0,v=[],y=new te;function b(e,t=y){let n=[],r=[],o,s=0;return v.push(a=>{if(n.length){o||(o=new l(e,t,n.length),o.instanceMatrix.setUsage(N),o.frustumCulled=!1,r.forEach((e,t)=>o.setColorAt(t,e)),i.add(o)),o.count=a?n.length:s;for(let e=0;e<o.count;e++)o.setMatrixAt(e,n[e].matrixWorld);o.instanceMatrix.needsUpdate=!0}}),(e,t,i,o,c,l,u,d)=>{let f=a(e,i,o,c);return f.scale.set(l,u,d),n.push(f),p||s++,r.push(new D(t)),f}}let x=b(new C(.424,.5,1,10)),S=b(new u(.5,8,6)),w=b(new j),T=b(...ct()),E=b(...lt()),O=1054497,A=2503489,ee=0,M=[];function P(e,n,i,o,s,c,l,u=0,d,f){let m=d?.walk?Ze(d):void 0,g=d?.gear===`phone`,v=d?.activity,y=a(r,e,0,n);y.scale.setScalar(o);let b=a(y,0,.85,0),C=a(b,0,.677,.038),D=p?h++:M.length,k=D*2.24,j=D%2==1,te=[0xb97b58,0xeca580,8935484][D%3];x(b,s,0,.225,0,.465,.54,.36);let ne=j&&f===void 0;if(x(b,s,0,ne?-.025:.042,0,.528,ne?.39:.235,.395),S(b,s,0,.46,0,.52,.215,.32),w(b,1384235,0,.16,.172,.025,.6,.022),x(b,c,0,.543,.018,.329,.099,.32),w(b,c,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(d||f!==void 0)&&!l){let e=[3086617,5977384,2104866,0x9b7553][D%4];S(C,e,0,.015,-.004,.28,.341,.291),j&&S(C,e,0,-.049,-.147,.177,.244,.184),S(C,c,0,.121,.022,.305,.17,.32),d?.gear===`cap`||f===0||f===4?w(C,c,0,.086,.173,.255,.023,.208):x(C,c,0,.085,.021,.314,.067,.341)}else S(C,s,0,.026,-.024,.321,.379,.367);S(C,1054755,0,.016,.09,.26,.292,.216),S(C,te,0,.007,.123,.186,.22,.173),S(C,te,0,-.006,.21,.043,.045,.04),l&&S(C,s,0,.105,.109,.271,.114,.293);for(let e of[-1,1])S(C,2103592,e*.043,.015,.202,.025,.015,.014),w(b,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24;if(f!==void 0){M.push(nt(f,{root:y,body:b,head:C,skin:te,coat:s,accent:c,cloth:x,round:S,box:w}));return}let N=a(b,-.22,.457,.01);if(x(N,s,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,x(N,s,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,S(N,O,-.064,-.555,.121,.092,.165,.119),v===`vendor`)w(b,0xeee1be,0,.17,.189,.35,.53,.046),w(b,c,0,.315,.218,.23,.083,.021);else if(d&&d.gear!==`cap`){for(let e of[-1,1])w(b,O,.142*e,.355,-.018,.052,.315,.351);w(b,O,0,.215,-.205,.357,.419,.178),S(b,s,0,.325,-.236,.373,.292,.216),w(b,c,0,.134,-.302,.307,.19,.09),w(b,O,0,.18,-.35,.289,.017,.009),w(b,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else{for(let e of[-.087,.087])w(N,c,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;if(w(N,j?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),w(N,c,-.151,-.856,.124,.009,.044,.268),v===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;w(N,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,S(N,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let P=a(b,.154,.297,.285),F=a(b,.218,.456,0),I;if(l)x(b,s,.247,.3,.025,.151,.33,.155).rotation.z=.14,x(b,s,.218,.224,.163,.125,.306,.135).rotation.set(.99,0,.35),S(b,3359058,.154,.297,.285,.099,.146,.121),S(P,7837597,-.03,.03,.02,.051,.053,.085).rotation.x=-.4,x(P,O,0,-.017,0,.049,.238,.049),x(P,8032668,0,.091,0,.061,.023,.061),x(P,6190211,0,.868,0,.057,.088,.057),T(P,l,0,.91,0,1,1,1),E(P,l,0,.4645,0,1,1,1),S(P,3691880,0,.932,0,.056,.06,.056);else if(x(F,s,.026,-.143,0,.146,.319,.155),I=a(F,.026,-.283,0),I.rotation.x=g?-1.03:-.42,x(I,s,0,-.134,0,.127,.291,.133),S(I,te,0,-.292,0,.1,.14,.113),g){let e=a(I,-.028,-.295,.06);e.rotation.x=2.35,w(e,1054755,0,0,0,.121,.216,.025),w(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),w(e,2713223,0,.033,-.021,.099,.105,.006),S(e,2242387,.031,.072,.014,.035,.035,.016)}let L=[-1,1].map(e=>{let t=a(b,e*.105,0,0);x(t,A,0,-.192,0,.158,.427,.173);let n=a(t,0,-.394,0);x(n,A,0,-.168,0,.128,.353,.135),x(n,O,0,-.3,0,.147,.207,.15);let r=a(n,0,-.358,0);return S(r,O,0,-.026,.05,.147,.142,.288),w(r,1647917,0,-.079,.053,.144,.035,.248),{side:e,hip:t,knee:n,foot:r}});M.push((r,a,s)=>{let c=m?.(r),l=r*.4+k,f=u*Math.sin(l),p=c?.pace??(u?Math.cos(l):0),h=Math.abs(p),x=2*Math.PI*(c?.travel??f)/(1.25*o)+k,S=Math.sin(x)*p,w=Math.sin(r*1.58+k),T=c?.x??e,E=c?.z??n+f;if(y.rotation.y=c?.yaw??(u?Math.PI*(1-_.smoothstep(p,-.34,.34)):i),v?We(y.position,s,e,n,v):d&&Number.isFinite(ee)?Qe(y.position,s,T,E,ee):y.position.set(T,0,E),b.position.y=.85-.047*S**2+w*.004,b.rotation.z=.023*S,b.rotation.y=.07*S,C.rotation.y=.22*Math.sin(r*.82+k),C.rotation.x=.065+.048*w,F.rotation.x=.31*S-.06,v&&I){let e=Math.sin(r*(.89+D%5*.087)+k),t=_.smoothstep(e,-.12,.94),n=v===`choose`;b.rotation.y=.14*e,C.rotation.x=n?.27+t*.18:.08+.09*Math.sin(r*2.4+k),F.rotation.x=n?-.16-.64*t:-.25-.35*t,I.rotation.x=n?-.78:-.85-t*1.04}if(d?.watch){let e=a-.085*Math.sin(k),n=_.smoothstep(e,.14,.91)*(1-_.smoothstep(e,2.43,3.81)),r=_.clamp(e-1,0,1),o=Math.atan2(t.x-y.position.x,t.z-y.position.z)-i,s=Math.atan2(Math.sin(o),Math.cos(o)),c=4*r*(1-r);b.rotation.y+=n*s*.48,C.rotation.y=_.lerp(C.rotation.y,s*.52,n),C.rotation.x-=c*.29,b.rotation.x=.03*w-.07*c,g&&(F.rotation.x=-.66-n*(.87+.24*c)-.05*w)}P.rotation.z=.07+.033*w,P.rotation.x=.06+.02*S,N.rotation.x=-.28*S+.065*Math.cos(l);for(let{side:e,hip:t,knee:n,foot:r}of L){let i=Math.max(0,Math.cos(x)*e)*h;t.rotation.x=-e*(.095*(1-h)+S*.358)-i*.34,n.rotation.x=.098+i*.66,r.rotation.x=-t.rotation.x-n.rotation.x+.22*i}})}function F(){P(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),P(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),P(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),P(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),P(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),P(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),P(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),P(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),P(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36),P(25.4,-2.58,-1.6,.99,1585994,0xb69abe,0xed544a),P(23.8,-2.15,1.41,1.03,3548450,0xffc57a,0xfcab5f);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;P(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}h=M.length;for(let e of[{x:-3.05,z:-2.56,yaw:.41,coat:8664873,accent:0xe8ad56,height:.99,gear:`cap`},{x:-3.36,z:-3.68,yaw:.36,coat:2909292,accent:0xb55c40,height:1.06,gear:`pack`},{x:3.04,z:-2.34,yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`}]){let t={...e,x:W+e.x,z:G+e.z};P(t.x,t.z,t.yaw,e.height,e.coat,e.accent,0,0,t)}rt.forEach((e,t)=>P(W-e,G-it,0,1,at[t],ot[t],0,0,void 0,t))}n||F(),p=!n;for(let e of n??$e){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;P(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let I=-1,L=new g;function re(e,t,n){let i=n?.position??new g(0,1.62,12);n&&c.setFromProjectionMatrix(f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let a=!n||c.intersectsBox(o),s=Math.hypot(i.x-L.x,i.z-L.z);ee=I<0||e<I||s>1?1/0:Math.max(1.75*(e-I),s),L.copy(i),I=e;for(let n of M)n(e,t,i);r.updateMatrixWorld();for(let e of v)e(a)}return re(0,0),re}var pt=e((()=>{et(),st(),Ue(),A(),dt(),Xe()}));function mt(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new E;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ht(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ht(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ht(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new b(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function gt(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var _t=e((()=>{A()})),vt,yt=e((()=>{vt=`/world/assets/departures-tcFvKQhC.mp3`}));function bt(e,t,n,r){let i=!!r,a=i?24:20,o,s,c=i,l=e.currentTime+a,u=0;function d(t){s=void 0,t>e.currentTime||(u=6-u,l=t+(u?90:100))}function f(){if(n.aborted||!o||s)return;let i=c?Math.max(l,e.currentTime):e.currentTime;if(r){let e=r();i>e-7&&i<e+4&&(i=e+4)}let a=e.createBufferSource();a.buffer=o;let p=e.createGain();a.connect(p);for(let e of t)p.connect(e);s={source:a,gain:p.gain,when:i},a.onended=()=>{s?.source===a&&(d(i),c&&f())},a.start(i,u,5.6)}function p(){if(!s)return;let{source:t,gain:n,when:r}=s,i=e.currentTime;i>=r&&n.setTargetAtTime(0,i,.008),t.stop(i<r?i:i+.04),d(r)}return xt(e,n,vt,e=>{o=e,c&&f()}),{get next(){return s?.when??l},update(t){if(c=t<0)return f();s&&(t<4||s.when>e.currentTime)&&p(),t>=4.1&&t<=4.3&&e.currentTime>=l-4&&f()},reset(){c=i,p(),l=e.currentTime+a,u=0,c&&f()}}}async function xt(e,t,n,r){try{let i=await fetch(n,{signal:t});if(!i.ok)return;let a=await e.decodeAudioData(await i.arrayBuffer());!t.aborted&&e.state!==`closed`&&r(a)}catch{}}var St=e((()=>{yt()})),Ct,wt=e((()=>{Ct=`/world/assets/siren-1qQBBAzO.webp`})),Tt,Et=e((()=>{Tt=`uniform sampler2D grain;
uniform float seconds;
varying vec3 fromEye;

float clouds(vec2 p) {
  float value = 0.;
  float a = .55;
  for (int i=0; i<6; i++) {
    vec2 f = fract(p);
    value += a*texture2D(grain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
    p = mat2(1.52,-1.37,1.37,1.52)*p+vec2(7.9,14.5);
    a *= .51;
  }
  return value;
}
void main(){
  vec3 d=normalize(fromEye);
  vec2 overhead = d.xz / (.21+max(d.y,0.)) + cameraPosition.xz*.0016;
  float haze=exp(-max(d.y,0.)*2.65);
  float cloud=clouds(overhead*vec2(2.7,3.8)+vec2(.032,.009)*seconds);
  float veil=clouds(overhead*vec2(6.,8.)-vec2(.022,.018)*seconds);
  vec3 color=mix(vec3(.001,.006,.018),vec3(.008,.107,.164),haze);
  float light = .32+.68*pow(max(0.,dot(d,normalize(vec3(-.42,.5,-1.)))),5.);
  color += vec3(.018,.167,.204)*light*(.23+cloud)*smoothstep(.27,.78,cloud+veil*.28);
  color *= 1.-.71*smoothstep(.42,.88,cloud);
  color += vec3(.12,.027,.061)*pow(max(0.,dot(d,normalize(vec3(.8,.45,.45)))),6.)*veil;
  color += vec3(.01,.056,.088)*smoothstep(.46,.69,veil)*smoothstep(.12,.68,d.y);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`})),Dt,Ot=e((()=>{Dt=`varying vec3 world;
varying vec3 side;
varying vec2 meters;
varying vec2 size;
flat varying vec3 ink;
uniform float seconds;
uniform float mist;

float hash(vec2 p) {
  vec3 v = fract(p.xyx*vec3(.1031,.103,.0973));
  v += dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
void main(){
  vec3 ray = world-cameraPosition;
  float dist = length(ray);
  float alt = max(0.,ray.y/dist);
  float facing = .5+.5*dot(side,vec3(-.84,.28,.46));
  vec3 accent = mix(vec3(.04,.64,.75),vec3(.96,.23,.06),step(.69,ink.y));
  if(ink.y<.24) accent=vec3(.52,.26,.84);
  if(ink.y>.87) accent=vec3(1.,.59,.21);
  // Ink.r is the use of the panel: offices, service metal or neon.
  vec3 color = vec3(.005,.014,.027)*(.35+1.25*facing);
  if (ink.r>.75) {
    color=accent*(.75+.25*sin(seconds*1.7+ink.b*30.));
  } else if(ink.r<.25 && abs(side.y)<.5) {
    vec2 count=max(vec2(1.),floor(size/vec2(1.46+ink.b,2.95)+.5));
    vec2 cell=meters/size*count;
    vec2 tile=floor(cell);
    vec2 stripes = abs(fract(cell)-.5);
    vec2 aa=clamp(fwidth(cell),.001,.3);
    vec2 opening=1.-smoothstep(vec2(.32,.235)-aa*.54,vec2(.32,.235)+aa*.54,stripes);
    float office=hash(floor(tile/vec2(3.,1.))+ink.b*82.);
    float room=hash(tile+ink.b*141.);
    float occupancy=smoothstep(.57,.84,office*.69+room*.31);
    float edge=min(meters.x,size.x-meters.x);
    float band=size.y-meters.y;
    float reflection=.5+.5*sin(7.5*side.x+world.x*.081+world.z*.07+ink.b*12.);
    vec3 glass=mix(vec3(.003,.012,.022),vec3(.015,.08,.107),reflection*facing);
    vec3 lights=mix(vec3(.18,.68,.82),vec3(1.,.56,.23),step(.53,hash(tile+ink.y)));
    color += glass*(.25+.75*opening.x*opening.y);
    float blind = smoothstep(.2,.28,fract(cell.y));
    float mullion = smoothstep(.015,.04+aa.x, stripes.x);
    float pane = mix(.52,1.,mullion)*(.68+stripes.y*1.25)*blind;
    color += lights*opening.x*opening.y*occupancy*(.25+.71*room)*pane;
    float belt=abs(fract(cell.y)-.05);
    color *= .69+.31*smoothstep(.0,.065,belt);
    color += accent*(.12*exp(-edge*1.2)+.6*(1.-smoothstep(.09,.32,edge)))*step(.4,ink.b);
    color += accent*(.8*exp(-4.*band)+.13*exp(-.27*band));
    // Transfer decks and service cores break up long glass faces.
    if (mod(tile.y,11.)<1. && count.y>13.) color=mix(color,accent*.1,.74);
    if (mod(tile.x,7.)<1. && ink.b<.4) color*=.43;
  }
  float air=1.-exp(-dist*.0029);
  float low=exp(-max(world.y,0.)*.023);
  vec3 fog=mix(vec3(.003,.012,.029),vec3(.014,.175,.227),exp(-alt*2.8));
  color=mix(color,fog,mist*(air*.88+low*.7*(1.-air*.88)));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function kt(e,n){let i=new r(new u(1,32,16),new o({uniforms:{seconds:n,grain:{value:t()}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 fromEye;
      void main(){
        fromEye=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:Tt}));i.frustumCulled=!1,i.name=`Storm ceiling`,i.renderOrder=20,e.add(i)}function At(e,t){return new o({uniforms:{seconds:t,mist:{value:+!!e.fog}},vertexShader:`
      varying vec3 world;
      varying vec3 side;
      varying vec2 meters;
      varying vec2 size;
      flat varying vec3 ink;
      void main() {
        world=(instanceMatrix*vec4(position,1.)).xyz;
        side=normalize(mat3(instanceMatrix)*normal);
        ink=instanceColor;
        size=vec2(length(instanceMatrix[abs(normal.x)>.5?2:0].xyz),length(instanceMatrix[1].xyz));
        // Cylinder UVs wrap the whole circumference.
        if (instanceColor.r>.05 && instanceColor.r<.2)
          size.x=1.5707963*(length(instanceMatrix[0].xyz)+length(instanceMatrix[2].xyz));
        meters=uv*size;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:Dt})}var jt=e((()=>{A(),n(),Et(),Ot()}));function Mt(){let e=[[-54,-19,18,22,93],[-53,12,17,17,58],[-54,40,19,16,112],[-28,44,19,16,46],[31,43,18,17,63],[53,48,16,20,91],[75,-20,16,17,39],[74,8,16,19,72],[-47,-57,15,19,58],[-29,-51,12,13,18],[-10,-49,12,14,13],[8,-53,13,15,18],[16,-70,22,18,92],It,Ft,[-81,-100,21,26,117],[-57,-110,14,22,48],[5,-116,17,18,41],[31,-95,19,25,83],[68,-91,22,17,124],[95,-67,19,21,137],[96,-33,19,20,55],[95,5,20,21,108],[-97,3,26,23,178],[-85,42,24,24,119],[-58,88,19,22,81],[-14,79,22,21,114],[18,87,23,21,67],[62,92,23,22,148]],t=919,n=()=>((t=Math.imul(t,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let t=-9;t<=9;t++)for(let r=-9;r<=9;r++){let i=Math.hypot(t,r);if(i<3.8||i>9.6||n()<.22)continue;let a=t*43+n()*7,o=r*43+n()*7,s=17+n()*15,c=16+n()*16,l=26+n()**1.65*184;if(o<0){let e=a/(12-o);if(e>-.56&&e<.19&&(l=Math.min(l,(12-o)*(.18+.17*n()))),e>-.49&&e<-.21&&o<-290)continue}e.push([a,o,s,c,l])}return e}function Nt(e,t,n,r){let i=new l(n,t,r.length);return r.forEach(({transform:e,ink:t},n)=>{i.setMatrixAt(n,e),i.setColorAt(n,t)}),i.computeBoundingSphere(),e.add(i),i}function Pt(e){let t=new p(0);kt(e,t);let n=new s;n.name=`Seattle skyline`,e.add(n);let r=new j,i=new C(.5,.5,1,24),a=[],o=At(e,t),c=new Map,l=[],u=[];function f(e,t,n,r,i,a,o,s,c,l=0){let f=new d().makeRotationY(l).scale(new g(r,i,a)).setPosition(e,t,n);u.push({transform:f,ink:new D(o,s,c)})}for(let[e,[t,i,s,d,p]]of Mt().entries()){let m=Math.floor((Math.atan2(i,t)+Math.PI)*4/Math.PI);c.has(m)||c.set(m,[]),u=c.get(m);let h=(.218+e*.618)%1,g=(.374+e*.379)%1,_=p*(e%3==0?.74:.91),v=Math.hypot(t,i),y=e%3==0?.62:.86;if([0,7,13,26].includes(e)||e>28&&e%7==0){let e=u;u=a,f(t,_/2,i,s,_,d,Lt,h,g),f(t,(p+_)/2,i,s*.76,p-_,d*.76,Lt,h,g);for(let e of[_*.63,_*.67,_])f(t,e,i,s+1,.83,d+1,Y,h,g),f(t,e+.45,i,s+1.1,.22,d+1.1,X,h,g);f(t,p,i,s*.84,.82,d*.84,X,h,g),f(t,p+1,i,s*.56,1.4,d*.56,Y,h,g),u=e;for(let e of[-1,1]){let n=s*.43*e;f(t+n,p*.52,i,s*.18,p*1.04,d*.26,Y,h,g),f(t+n,p*.88,i,s*.04,p*.31,d*.27,X,h,g)}}else{if(e%5==2)for(let e of[-1,1]){let n=p*(e>0?.69:.84);f(t+e*s*.46,n*.5,i,s*.27,n,d*.68,Rt,h,g*.74),f(t+e*s*.46,n,i,s*.29,.48,d*.7,X,h,g)}if(f(t,_/2,i,s,_,d,Rt,h,g),f(t,_+(p-_)/2,i,s*y,p-_,d*y,Rt,h,g),f(t,p+.23,i,s*y+.18,.46,d*y+.18,X,h,g),e%3!=2){let e=p*.15;f(t,p+e*.5,i,.46,e,.46,Y,h,g),f(t,p+e,i,.61,1.07,.61,X,.79,g)}v>155||l.push({x:t,z:i,create:()=>{u=[];for(let n of[-1,1]){for(let e of[-1,1]){let r=t+n*(s/2-.34),a=i+e*(d/2-.34);f(r,_*.51,a,1.18,_*1.02,1.18,Y,h,g),f(r,_*.88,a+e*.64,.29,_*.23,.1,X,h,g)}f(t+n*s*.21,p+1,i,2.32,2,3.8,Y,h,g),e%2==1&&(f(t+n*s*.29,p+3,i-d*.27,.65,6,.65,Y,h,g),f(t+n*s*.29,p+6,i-d*.27,.76,.41,.76,X,.78,g))}for(let e=10;e<_-4;e+=13)f(t,e,i,s+.8,.66,d+.8,Y,h,g);return Nt(n,o,r,u)}})}}u=[];for(let[e,t,n,r,i]of[[-54,-19,-53,12,31],[It[0],It[1],Ft[0],Ft[1],51],[75,-20,74,8,23],[-14,79,18,87,37],[31,43,53,48,41]]){let a=Math.atan2(t-r,n-e),o=Math.hypot(e-n,t-r),s=(i,s,c,l)=>f((e+n)/2,i,(t+r)/2,o,s,c,l,.29,.42,a);s(i,3.7,3.7,Rt),s(i-2.24,.83,4.15,Y),s(i-1.88,.17,4.29,X)}Nt(n,o,r,u),Nt(n,o,i,a);for(let e of c.values())Nt(n,o,r,e);return(e,r,i=!1)=>{t.value=e;for(let e of l){let t=Math.hypot(r.x-e.x,r.z-e.z);!e.mesh&&t<92&&(e.mesh=e.create()),e.mesh&&t>=(i?92:108)&&(n.remove(e.mesh),e.mesh.dispose(),e.mesh=void 0)}}}var Ft,It,Lt,Rt,Y,X,zt=e((()=>{A(),jt(),Ft=[68,-61,30,17,99],It=[43,-53,17,17,74],Lt=.1,Rt=0,Y=.5,X=1})),Bt,Vt=e((()=>{A(),Bt=class extends E{constructor(e=(e,t,n)=>n.set(e,t,Math.cos(e)*Math.sin(t)),t=8,n=8){super(),this.type=`ParametricGeometry`,this.parameters={func:e,slices:t,stacks:n};let r=[],i=[],o=[],s=[],c=1e-5,l=new g,u=new g,d=new g,f=new g,p=new g,m=t+1;for(let r=0;r<=n;r++){let a=r/n;for(let n=0;n<=t;n++){let r=n/t;e(r,a,u),i.push(u.x,u.y,u.z),r-c>=0?(e(r-c,a,d),f.subVectors(u,d)):(e(r+c,a,d),f.subVectors(d,u)),a-c>=0?(e(r,a-c,d),p.subVectors(u,d)):(e(r,a+c,d),p.subVectors(d,u)),l.crossVectors(f,p).normalize(),o.push(l.x,l.y,l.z),s.push(r,a)}}for(let e=0;e<n;e++)for(let n=0;n<t;n++){let t=e*m+n,i=e*m+n+1,a=(e+1)*m+n+1,o=(e+1)*m+n;r.push(t,i,o),r.push(i,a,o)}this.setIndex(r),this.setAttribute(`position`,new a(i,3)),this.setAttribute(`normal`,new a(o,3)),this.setAttribute(`uv`,new a(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}})),Ht,Ut=e((()=>{Ht=`uniform float seconds;
const vec3 ice=vec3(.3,.96,1.);
const vec3 aqua=vec3(.05,.68,.87);
const vec3 pearl=vec3(.92,.99,1.);

float line(float d,float width){
  return 1.-smoothstep(width,width+max(.008,fwidth(d)),abs(d));
}

#ifdef DIAL
varying vec2 axis;
uniform sampler2D letters;
void main(){
  float r=length(axis);
  float a=atan(axis.y,axis.x);
  float rim=exp(-2.1*abs(r-7.48));
  float lead=pow(max(0.,cos(2.*a-seconds*.77)),12.);
  float ticks=smoothstep(.36,.68,cos(a*40.));
  vec3 color=vec3(.009,.052,.14)+aqua*rim*.56;
  color+=ice*line(r-7.45,.048)+aqua*line(r-7.,.11)*ticks*(.39+.61*lead);
  color+=ice*lead*line(r-7.84,.085);
  // The aquarium tank is a stack of moving wave crests, interrupted for the mark.
  float water=0.;
  for(int i=0;i<4;i++){
    float h=float(i);
    float crest=axis.y+2.03-.64*h+.45*sin(.69*axis.x-.91*seconds+h*.71)
                +.23*cos(1.12*axis.x+.64*seconds+h);
    water+=line(crest,.039)*(.64-.11*h)+.14*exp(-2.*abs(crest));
  }
  color+=aqua*water*(1.-smoothstep(5.7,7.2,r));
  vec2 spray=axis+vec2(.31*sin(axis.y+.67*seconds),-.71*seconds);
  vec2 cell=floor(spray);
  float seed=fract(sin(dot(cell,vec2(34.35,74.81)))*1942.6);
  float bubble=line(length(fract(spray)-.5)-.11,.028);
  color+=bubble*ice*step(.79,seed)*(1.-smoothstep(4.2,6.9,r))*smoothstep(-2.,4.,axis.y);
  vec2 label=(axis-vec2(0.,-4.35))/vec2(10.8,3.375)+.5;
  color+=pearl*texture2D(letters,label).a;
  float alpha=.89*(1.-smoothstep(7.38,7.64,r))+rim+.66*lead*line(r-7.84,.085);
  gl_FragColor=vec4(color,min(1.,alpha));
}
#else
varying vec3 local;
varying vec3 n;
varying vec3 eye;
varying float appendage;
varying vec2 contour;
void main(){
  float x=local.x;
  float y=local.y;
  vec3 N=normalize(n);
  float angle=1.-min(1.,abs(dot(N,normalize(eye))));
  float rim=pow(angle,2.4);
  vec3 color=mix(vec3(.017,.042,.11),vec3(.05,.53,.65),smoothstep(.13,1.,N.y));
  color+=ice*.39*pow(angle,.77);
  if(appendage<.5){
    // White jaw, curved belly blaze and saddle behind the dorsal fin.
    float jaw=-.51-.74*smoothstep(-6.9,-3.32,x)+.69*smoothstep(-.6,2.,x);
    float blaze=length(vec2((x-1.)/1.76,(y+.85-.31*x)/.41));
    float belly=max(1.-smoothstep(jaw-.04,jaw+.04,y),1.-smoothstep(.96,1.06,blaze));
    vec2 patchUV=vec2((x+3.98)/1.12,(y-.52-.17*(x+3.98))/.42);
    float patchMask=1.-smoothstep(.95,1.05,length(patchUV));
    color=mix(color,pearl,max(belly,patchMask));
    float saddle=length(vec2((x-.97)/1.18,(y-1.49+.38*x)/.56));
    color=mix(color,ice,.64*(1.-smoothstep(.8,1.04,saddle)));
    color+=pearl*line(length(local.xy-vec2(-5.31,.08)),.085);
  } else {
    float edge=abs(cos(6.28318*contour.y));
    float outline=smoothstep(.74,.96,edge+.19*contour.x);
    color+=aqua*(.11+.68*outline);
  }
  float scan=local.y*2.8-seconds*.62;
  float ripple=cos(scan*6.28318)*(1.-smoothstep(.15,.55,fwidth(scan)));
  float sweep=pow(max(0.,cos(x*.53+seconds*1.12)),18.);
  gl_FragColor=vec4(color*(.93+.07*ripple)+ice*(rim+.095*sweep),1.);
}
#endif
`}));function Wt(){let e=[];function t(t,n,r){let i=new Bt(r,t,n),a=new Float32Array(i.attributes.position.count);e.length&&a.fill(1),i.setAttribute(`fin`,new b(a,1)),e.push(i)}let n=new x([[-6.95,.012,-.22],[-6.86,.38,-.16],[-6.52,.83,-.04],[-5.78,1.26,.05],[-4.56,1.57,.12],[-2.58,1.74,.12],[-.32,1.57,.15],[1.85,1.02,.24],[3.92,.52,.09],[5.61,.28,-.18],[6.16,.025,-.19]].map(([e,t,n])=>new g(e,t,n))),r=new g;t(42,20,(e,t,i)=>{let{x:a,y:o,z:s}=n.getPoint(e,r);i.set(a,s+o*Math.cos(t*Z),-.89*o*Math.sin(t*Z))}),t(13,10,(e,t,n)=>{let r=1.04*(1-e)**1.55+.035;n.set(-.25+1.14*e+r*Math.cos(Z*t),1.14+3.31*e,.19*r*Math.sin(Z*t))});for(let e of[-1,1])t(13,10,(t,n,r)=>{let i=.94*Math.sqrt(1-t*t);r.set(-3.54+t*1.58+i*Math.cos(Z*n),-.62-t*1.74+.24*i*Math.sin(Z*n)*e,e*(.8+t*2.35))}),t(15,10,(t,n,r)=>{let i=(.65+.22*Math.sin(Z*t*.62))*(1-t**3)+.012;r.set(5.69+t*t*1.59+i*Math.cos(Z*n),-.16+.33*t*t+(.29*i*Math.sin(Z*n)+1.29*t)*e,e*t*2.35)});let i=mt(e);return i.computeBoundingSphere(),i.boundingSphere.radius+=2,i}function Gt(){let e=document.createElement(`canvas`);e.width=512,e.height=160;let t=e.getContext(`2d`);return t.textAlign=`center`,t.fillStyle=`white`,t.font=`900 110px Arial, sans-serif`,t.fillText(`SALISH`,256,94),t.font=`bold 42px monospace`,t.fillText(`A Q U A R I U M`,256,146),new M(e)}function Kt(e){let t=new z,n=new c(7.65,.17,6,64);t.shape(n,3757153,0,0,-.16);for(let e=0;e<12;e++){let n=Z*e/12;if(e===2||e===10)continue;let r=7.56*Math.cos(n),i=r>1.46?4.61:1.57;t.box(2705496,-7.56*Math.sin(n),r,.165-i/2,1.18,.65,i,n)}t.mesh(e)}function qt(e){let t=new s;return t.position.set(65.88,27.4,-18.98),t.rotation.y=-Math.PI/2,e.add(t),Jt(t)}function Jt(e,t=0){e.name=`Salish Aquarium`,Kt(e);let n=new p(0),i=new r(new w(21,21),new o({uniforms:{seconds:n,letters:{value:Gt()}},defines:{DIAL:1},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 axis;
      void main(){
        axis=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Ht}));i.position.z=.21;let a=new r(Wt(),new o({uniforms:{seconds:n},side:2,vertexShader:`
      uniform float seconds;
      attribute float fin;
      varying vec3 local;
      varying vec3 n;
      varying vec3 eye;
      varying float appendage;
      varying vec2 contour;
      void main(){
        local=position;
        appendage=fin;
        contour=uv;
        vec3 p=position;
        // Cetaceans drive the horizontal flukes up and down, with the
        // largest displacement at the tail and a little counter-roll.
        float phase=seconds*1.92-.55*p.x;
        float flex=smoothstep(-2.,7.,p.x);
        p.y+=flex*1.37*sin(phase);
        p.z+=flex*.22*cos(phase);
        vec3 normalBent=normal;
        normalBent.x+=.75*flex*cos(phase)*normal.y;
        n=normalMatrix*normalBent;
        vec4 view=modelViewMatrix*vec4(p,1.);
        eye=-view.xyz;
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:Ht}));e.add(i,a);function s(e){n.value=e,a.position.set(.4*Math.sin(e*.67),t-.83+.36*Math.sin(e*.98),5.47+.38*Math.cos(e*.57)),a.rotation.set(.45+.12*Math.sin(e*.89),.13+.08*Math.cos(e*.67),-.22+.08*Math.cos(e*1.21),`YZX`)}return s(0),s}var Z,Yt=e((()=>{A(),Vt(),_t(),pe(),Ut(),Z=2*Math.PI})),Xt,Zt=e((()=>{Xt=JSON.parse(`[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,7,9,11,13,15,18,20,23,25,27,29,30,32,33,34,35,36,37,38,39,40,41,42,43,43,43,42,42,40,39,38,37,36,35,34,34,33,33,32,32,31,31,30,30,29,28,26,25,24,22,21,19,18,16,15,13,12,10,9,8,6,5,4,0],[0,10,15,20,25,31,36,41,46,51,55,59,62,65,68,70,72,74,76,79,81,83,85,86,87,88,88,87,85,83,80,78,75,73,71,69,68,67,66,65,64,64,63,62,60,59,56,54,51,48,45,41,38,35,32,29,26,23,20,17,14,11,9,6,0],[0,12,20,28,37,45,54,62,70,77,84,90,95,100,103,107,110,113,116,119,123,126,129,132,133,134,134,132,129,126,122,118,114,111,107,105,102,101,99,98,97,96,95,94,92,89,85,81,77,72,67,62,57,52,48,43,38,33,29,24,20,15,11,6,0],[0,12,24,36,48,59,71,83,94,104,113,121,128,134,139,144,148,152,156,160,164,169,173,177,179,181,180,178,173,168,163,157,152,147,143,139,136,134,132,130,129,128,127,125,122,119,114,108,102,95,89,82,76,69,63,56,50,43,37,31,25,18,12,7,0],[0,14,28,43,58,73,88,103,117,130,142,152,161,168,174,180,185,189,194,199,205,210,215,220,224,226,225,222,216,209,202,195,188,182,177,172,168,165,163,161,160,159,158,156,152,148,141,134,126,118,110,101,93,85,77,69,61,53,45,37,29,21,14,7,0],[0,15,32,49,67,86,104,122,139,155,169,182,192,201,208,214,219,225,230,236,242,249,255,261,266,268,268,263,256,247,239,230,222,215,209,203,199,195,192,190,189,187,186,184,180,175,167,158,149,139,129,119,110,100,90,81,71,62,52,43,33,24,15,7,0],[0,17,36,55,76,97,118,139,160,179,196,210,222,231,239,245,251,257,263,270,276,283,290,297,303,307,306,300,291,281,271,262,253,245,238,231,226,222,219,216,214,213,211,209,206,199,190,179,169,158,147,136,125,114,103,92,81,70,59,48,37,27,17,8,0],[0,19,39,61,84,108,132,155,178,200,220,236,249,259,267,274,280,286,293,299,306,313,321,327,333,337,336,329,320,310,300,289,280,271,263,256,251,246,242,239,237,235,233,230,226,218,208,197,186,174,162,150,138,126,114,102,89,77,65,53,41,29,19,9,0],[0,20,42,66,91,116,143,169,195,219,241,259,273,283,291,298,305,311,317,324,331,338,345,351,357,359,358,352,343,333,323,313,303,294,285,278,272,267,262,259,256,253,250,246,241,233,223,211,199,187,175,162,149,137,124,111,97,84,70,57,44,32,20,9,0],[0,21,44,69,96,124,151,180,207,233,258,278,292,302,311,318,325,331,338,344,351,358,364,370,374,375,373,368,361,351,341,331,321,312,304,296,290,284,279,275,271,267,263,258,252,244,234,222,210,198,185,172,159,146,132,118,104,90,75,61,47,34,21,10,0],[0,22,46,72,100,129,158,187,216,243,268,289,304,316,325,333,340,347,354,360,366,372,378,382,386,386,384,380,373,364,355,346,336,327,319,311,304,298,292,287,282,278,273,267,260,251,241,230,218,206,193,180,166,153,139,125,110,95,79,64,50,36,23,11,0],[0,23,48,74,103,132,162,191,220,248,273,294,311,324,334,343,351,358,365,371,377,383,387,391,393,394,392,387,381,374,365,356,347,338,330,322,315,309,302,297,291,285,279,273,265,256,246,235,223,211,198,185,172,159,144,130,114,98,82,67,51,37,23,11,0],[0,23,48,75,104,133,163,193,222,249,274,296,313,328,340,349,358,365,372,378,384,389,393,396,398,398,396,392,386,380,372,364,355,347,339,331,323,316,310,303,297,291,284,276,268,259,249,238,226,214,202,189,176,162,148,133,117,101,85,68,53,38,24,11,0],[0,23,48,75,104,134,163,193,222,249,273,295,313,329,341,352,361,369,376,382,387,392,395,398,399,399,397,394,389,383,376,368,360,352,344,337,329,322,315,308,301,294,286,278,269,260,250,239,227,215,203,190,177,164,150,135,119,102,85,69,53,38,24,11,0],[0,23,48,75,103,133,162,191,219,246,270,292,311,327,341,352,362,370,377,383,388,392,395,397,398,398,396,393,389,383,377,370,363,355,348,340,333,325,318,311,303,295,287,278,269,259,249,238,226,214,202,189,177,164,150,135,119,102,85,69,53,38,24,11,0],[0,23,47,74,102,131,160,189,216,242,267,288,307,324,338,350,360,368,375,381,386,390,393,395,396,395,394,391,387,382,377,371,364,357,350,342,335,327,320,312,304,295,287,277,268,257,247,235,224,212,199,187,174,161,147,132,116,100,83,67,52,37,23,11,0],[0,22,47,73,100,128,157,185,212,238,262,284,303,320,334,347,357,365,372,378,383,387,389,391,392,392,390,388,385,380,375,370,364,357,350,343,336,328,320,312,303,294,285,275,265,254,243,232,220,208,195,183,170,157,143,128,112,97,81,65,50,36,23,11,0],[0,22,46,71,98,126,154,181,208,234,258,279,298,315,330,342,353,361,368,374,378,382,384,386,387,387,386,384,381,378,373,368,363,357,350,343,336,328,320,312,302,293,283,273,262,251,239,228,215,203,190,178,164,151,137,123,108,92,77,62,48,34,22,10,0],[0,21,44,69,96,123,151,178,204,230,253,275,294,311,325,338,348,357,364,369,373,377,379,381,382,382,382,380,378,375,371,367,362,356,350,343,336,328,320,311,302,292,281,270,259,247,235,223,210,198,185,172,158,145,131,117,102,87,73,59,45,32,20,9,0],[0,21,43,68,94,120,147,174,201,226,249,270,290,307,321,334,344,352,359,364,368,372,374,376,377,378,378,377,375,373,370,366,361,356,350,344,337,329,321,311,301,291,279,268,256,243,231,218,205,192,178,165,151,138,124,110,96,82,68,55,42,30,19,9,0],[0,20,42,66,91,118,145,171,198,223,246,267,286,303,318,330,340,349,355,360,364,367,370,372,373,375,375,374,373,371,369,366,362,357,351,346,339,331,322,312,302,290,278,266,253,240,226,213,199,186,172,158,144,131,117,103,90,76,63,51,39,28,17,8,0],[0,19,41,64,89,115,142,169,195,220,244,265,284,301,315,328,338,346,352,357,361,364,366,369,371,373,373,373,373,372,370,367,364,359,354,349,342,334,325,315,304,292,279,265,251,237,223,209,194,180,166,151,137,124,110,96,83,70,58,46,35,25,16,7,0],[0,19,39,62,87,113,140,167,193,219,243,264,283,300,314,326,336,344,351,356,359,362,364,367,370,373,374,375,374,374,373,371,367,363,359,354,348,340,331,320,308,295,281,266,251,236,221,205,190,175,160,145,130,116,103,89,77,65,53,42,32,23,14,7,0],[0,18,38,60,85,111,138,166,193,219,243,265,284,301,315,327,337,345,351,356,360,363,366,369,372,375,377,378,379,378,378,376,373,370,366,362,356,348,339,327,315,301,286,269,253,236,220,203,187,170,154,139,124,109,96,83,70,59,48,38,28,20,12,6,0],[0,17,36,58,82,108,136,165,193,220,245,268,287,303,317,329,339,347,354,359,363,367,370,373,377,380,382,384,385,385,384,383,381,378,375,371,366,358,349,338,326,311,293,275,257,239,221,203,184,167,150,133,117,103,89,76,64,52,42,33,25,17,11,5,0],[0,16,34,55,79,106,135,165,195,224,250,272,291,308,322,333,343,351,358,364,368,373,376,380,383,386,389,391,392,393,393,392,390,388,385,382,377,370,362,351,339,323,305,284,264,244,224,203,183,164,145,128,111,96,82,69,57,46,37,28,21,14,9,4,0],[0,15,32,52,76,103,133,165,198,228,256,279,298,314,328,339,349,357,364,370,375,379,383,387,391,394,396,398,400,401,401,401,400,398,396,393,389,383,375,365,353,338,319,298,275,252,229,206,184,162,142,123,106,90,75,62,51,40,31,24,17,12,7,3,0],[0,13,29,48,71,99,131,166,202,235,264,288,307,322,335,347,356,364,371,377,382,387,391,395,398,401,404,406,408,409,410,410,409,408,406,403,399,394,387,379,368,354,335,313,288,262,236,210,185,161,139,118,100,83,69,55,44,34,26,19,13,9,5,2,0],[0,11,25,43,66,95,128,166,207,244,275,299,317,332,344,356,365,372,379,385,390,394,398,402,405,408,411,414,415,416,416,417,417,416,413,410,407,403,397,390,381,368,350,328,302,274,244,215,187,160,136,114,95,77,62,49,37,28,20,14,9,6,3,1,0],[0,9,21,38,60,89,125,167,213,255,288,312,330,343,355,365,374,381,387,393,397,401,404,407,411,414,417,419,420,420,419,419,420,419,416,412,410,406,401,395,388,378,363,342,316,285,253,221,190,160,134,110,89,71,55,42,30,21,14,9,5,2,1,0,0],[0,6,16,31,53,84,123,170,223,269,302,325,342,355,365,374,381,388,394,399,403,406,409,412,415,418,421,422,422,420,418,417,417,416,412,409,407,404,401,396,391,383,371,353,328,297,263,228,193,161,132,106,84,65,49,35,23,14,8,3,1,0,0,0,0],[0,4,11,23,45,79,124,180,239,285,316,336,351,363,373,380,385,391,397,403,406,409,412,414,417,420,422,422,420,416,412,409,407,406,405,403,401,399,397,393,389,382,373,358,335,306,272,235,197,162,131,103,79,58,41,27,15,7,1,0,0,0,0,0,0],[0,1,4,15,36,72,126,195,260,302,326,342,354,365,374,379,384,389,396,402,407,410,412,415,417,419,420,420,416,409,402,398,395,394,396,396,395,393,391,388,383,378,370,357,339,313,281,243,204,165,131,101,74,52,33,19,7,0,0,0,0,0,0,0,0],[0,0,0,5,24,61,120,200,273,313,331,343,352,360,367,372,376,381,388,396,403,407,411,414,416,417,416,413,407,398,390,387,386,388,390,391,390,388,385,382,377,371,364,354,339,318,288,252,213,173,134,100,70,45,26,10,0,0,0,0,0,0,0,0,0],[0,0,0,0,13,49,110,203,278,313,328,337,344,350,355,358,362,367,375,384,393,400,406,411,414,415,411,405,395,386,379,378,380,383,386,387,386,383,379,373,369,363,356,347,335,317,292,261,224,182,138,99,66,39,18,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,46,120,221,286,312,322,329,334,339,342,344,347,352,357,366,378,390,401,409,413,413,407,397,385,376,372,373,377,381,383,383,382,378,372,363,358,353,347,340,330,315,296,270,236,192,143,98,62,33,11,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,38,117,215,280,305,314,320,325,329,333,335,337,339,342,349,362,378,396,408,414,414,406,393,377,368,367,370,375,379,381,381,379,374,367,358,353,348,343,336,327,315,300,279,250,205,147,98,60,29,5,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,19,90,188,261,292,305,312,317,322,327,330,331,331,332,336,347,367,392,410,419,419,410,393,374,363,362,366,372,377,380,381,379,375,370,365,359,352,345,338,329,320,307,289,261,216,157,104,61,27,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,63,179,252,280,294,302,310,317,322,326,329,329,328,328,335,357,388,415,428,429,419,400,378,364,362,367,373,379,382,384,383,380,376,372,366,359,352,344,336,327,315,298,270,226,170,113,63,25,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,18,86,187,246,268,280,289,301,311,318,324,327,327,326,323,328,351,391,426,442,443,434,415,393,377,373,374,379,383,385,386,385,384,380,377,372,367,360,353,345,337,325,308,282,240,183,119,65,24,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,40,104,181,233,256,266,275,291,305,315,322,326,328,329,329,335,359,404,442,457,459,452,435,414,396,387,384,385,386,388,388,387,386,384,382,380,376,371,364,356,347,336,319,294,257,196,122,65,24,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,14,50,105,172,222,246,259,274,290,305,316,323,329,333,336,339,348,375,422,459,474,477,470,454,435,418,405,397,394,392,392,392,392,391,391,390,388,385,380,374,367,358,346,329,304,267,205,126,69,27,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,20,46,87,145,206,238,259,277,293,307,317,325,331,336,341,349,362,392,438,475,492,495,488,472,452,433,419,410,404,401,400,399,398,398,398,397,396,393,389,383,376,366,353,336,310,270,211,141,80,33,0,0,0,0,0,0,0,0,0,0,0],[0,1,4,11,24,41,58,85,176,234,264,282,297,309,319,326,333,340,347,358,376,407,452,490,509,513,507,492,471,448,429,418,412,410,408,407,406,405,405,404,403,400,395,390,382,372,359,340,314,275,221,154,91,40,3,0,0,0,0,0,0,0,0,0,0],[0,4,10,20,34,52,75,117,187,245,276,293,304,314,323,330,338,346,355,366,384,415,467,507,526,531,527,515,495,467,442,426,419,416,414,413,413,412,411,410,408,405,400,394,386,376,362,343,318,283,233,164,97,45,8,0,0,0,0,0,0,0,0,0,0],[0,7,16,30,48,75,113,165,212,251,283,301,313,322,330,336,344,353,363,370,387,429,488,525,540,544,542,534,518,492,464,439,427,421,419,419,419,418,417,415,412,408,403,397,389,379,365,346,321,289,241,167,98,50,13,0,0,0,0,0,0,0,0,0,0],[0,9,21,37,58,85,122,165,186,220,266,298,318,330,338,344,351,359,367,375,393,442,506,537,548,550,550,544,530,513,489,460,439,426,422,423,424,423,421,419,416,411,406,399,391,380,366,348,323,289,238,171,106,57,20,0,0,0,0,0,0,0,0,0,0],[0,10,23,40,59,79,93,75,83,168,240,290,320,338,347,352,358,364,371,382,406,460,512,540,550,552,551,546,533,518,500,477,446,426,422,424,426,426,424,422,418,414,408,401,392,381,366,348,324,289,241,180,119,68,28,0,0,0,0,0,0,0,0,0,0],[0,11,24,40,57,71,75,65,89,163,235,289,326,346,356,361,366,370,377,391,423,474,511,533,546,548,548,538,521,502,490,476,441,423,421,423,426,426,426,424,420,415,409,401,391,380,366,347,324,293,248,190,129,76,36,7,0,0,0,0,0,0,0,0,0],[0,11,24,39,56,74,92,118,158,199,246,296,334,354,364,369,372,375,379,390,420,465,487,504,527,537,536,519,493,473,467,462,442,427,424,425,426,427,426,424,421,415,408,400,390,378,364,346,325,296,256,196,132,81,42,14,0,0,0,0,0,0,0,0,0],[0,11,23,37,55,75,103,145,196,204,241,297,338,358,367,372,375,377,378,384,399,438,451,462,485,500,498,485,471,459,454,446,439,432,429,428,428,427,426,424,420,415,408,399,388,376,362,345,324,295,254,191,129,83,47,20,0,0,0,0,0,0,0,0,0],[0,9,20,33,49,67,87,104,97,132,210,283,332,356,365,370,374,376,379,384,397,419,430,440,457,467,469,469,467,460,453,447,442,437,434,432,430,428,426,423,419,414,406,397,386,373,359,342,321,291,247,188,131,88,53,26,7,0,0,0,0,0,0,0,0],[0,7,17,28,40,53,62,59,47,103,199,276,326,351,361,367,372,376,381,388,398,411,423,438,453,461,465,468,470,468,462,456,451,446,441,437,433,430,426,422,418,412,404,394,383,370,356,339,317,288,246,194,141,96,61,34,14,0,0,0,0,0,0,0,0],[0,5,13,22,32,44,55,67,95,157,228,287,328,349,359,365,371,377,384,392,403,415,428,443,458,466,471,475,478,477,473,467,461,455,448,442,436,431,426,421,416,409,401,391,379,366,352,335,315,289,250,199,147,103,68,41,21,6,0,0,0,0,0,0,0],[0,4,9,17,26,39,57,86,136,204,246,293,328,346,355,362,369,377,386,397,409,421,435,449,463,472,478,482,484,484,480,475,469,461,453,445,438,431,425,420,414,407,398,388,375,362,347,331,312,286,249,198,149,107,73,47,27,12,2,0,0,0,0,0,0],[0,2,6,12,21,33,52,81,122,156,199,268,316,338,349,358,367,376,387,400,413,426,439,453,465,474,480,484,485,484,482,477,471,464,455,445,437,430,423,417,411,404,396,385,373,358,343,327,306,275,234,187,144,107,76,51,32,17,7,0,0,0,0,0,0],[0,1,3,7,14,24,39,57,72,70,134,238,301,331,345,355,364,374,386,399,413,426,439,451,462,470,474,477,477,476,474,471,466,459,451,440,432,425,420,415,409,402,394,384,372,358,342,324,299,265,221,176,139,106,78,55,36,22,12,4,0,0,0,0,0],[0,0,0,2,6,14,26,39,54,81,165,249,301,330,345,354,362,370,382,394,407,419,432,444,452,456,458,461,462,461,459,456,450,445,439,429,423,420,416,412,406,400,392,382,371,357,342,323,296,258,215,173,137,107,81,58,40,26,16,8,3,0,0,0,0],[0,0,0,0,0,6,16,33,62,117,200,261,300,327,342,352,359,366,375,385,395,407,418,427,432,437,443,449,452,452,450,446,440,433,428,421,418,416,413,409,403,397,389,380,369,355,339,319,292,253,212,173,138,108,83,62,44,30,20,12,6,3,1,0,0],[0,0,0,0,0,0,9,28,61,113,176,231,279,312,333,345,353,360,367,375,381,388,397,403,414,427,438,445,449,451,451,448,445,442,436,428,421,416,412,406,400,394,386,377,365,351,333,311,281,245,207,171,139,110,86,65,48,34,23,15,9,5,2,1,0],[0,0,0,0,0,0,0,17,44,80,121,166,230,283,316,335,345,352,360,367,372,374,384,401,418,431,441,448,453,456,457,456,454,450,442,431,423,416,410,404,397,390,382,372,360,344,325,300,270,235,201,169,139,112,88,68,51,37,26,17,11,6,3,1,0],[0,0,0,0,0,0,0,3,21,43,65,96,180,255,301,326,339,347,356,365,372,379,395,416,429,439,447,453,457,459,460,459,455,448,439,430,422,415,408,401,394,386,377,366,353,337,316,290,260,228,196,166,138,113,90,70,54,40,29,20,13,8,4,2,0],[0,0,0,0,0,0,0,0,4,23,50,99,181,247,290,318,334,344,354,364,375,386,400,417,429,440,447,452,455,455,455,453,447,441,434,426,419,413,406,398,390,381,371,360,346,329,307,282,253,222,192,164,137,113,91,72,56,42,31,22,15,9,5,2,0],[0,0,0,0,0,0,0,0,0,18,55,116,193,238,278,308,327,339,350,362,374,386,399,411,422,431,438,442,443,443,442,439,436,432,427,422,416,411,403,395,387,377,366,353,338,320,298,273,245,216,188,161,135,112,91,73,57,44,33,23,16,10,6,3,0],[0,0,0,0,0,0,0,0,0,13,49,100,152,199,254,296,317,331,344,358,371,383,394,404,412,419,424,427,427,428,428,426,427,426,423,419,414,408,401,392,383,372,360,345,329,310,289,264,237,210,183,157,133,110,91,73,58,45,34,24,17,11,6,3,0],[0,0,0,0,0,0,0,0,0,5,34,69,106,149,227,278,304,321,337,352,366,378,388,397,405,410,414,417,419,420,422,423,424,424,422,418,413,407,400,390,380,367,353,337,319,299,277,253,228,202,176,152,129,108,89,72,57,45,34,25,18,12,7,3,0],[0,0,0,0,0,0,0,0,0,0,18,46,80,128,193,247,284,309,329,345,360,373,384,393,402,408,412,416,419,422,424,425,426,426,424,419,414,407,398,387,375,360,344,326,307,286,264,241,217,192,168,145,124,104,86,70,56,44,34,25,18,12,7,3,0],[0,0,0,0,0,0,0,0,0,0,7,32,66,110,164,215,258,291,316,336,354,368,381,392,402,409,414,419,423,426,428,429,429,429,426,421,414,406,395,381,366,349,332,313,293,272,251,228,205,182,159,138,118,99,82,68,54,43,33,25,18,12,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,22,54,94,140,186,229,265,296,323,344,362,378,391,402,410,417,422,426,429,430,431,432,430,426,420,411,401,387,371,354,336,317,298,278,257,236,214,192,170,149,129,110,93,78,64,52,41,32,24,18,12,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,14,43,78,118,160,200,236,269,300,326,350,372,387,399,409,417,422,426,428,430,430,429,428,422,413,402,390,375,357,339,320,301,281,261,240,219,198,178,157,138,119,102,87,73,60,49,39,30,23,17,12,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,6,32,63,99,136,173,208,241,272,300,329,355,374,389,403,411,415,419,422,423,422,420,417,410,400,388,374,358,340,322,302,283,263,243,223,202,182,163,144,126,109,94,79,67,55,45,36,29,22,16,11,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,0,21,49,80,114,148,182,214,244,273,302,328,350,369,385,395,400,404,407,407,406,403,399,391,381,369,355,339,321,302,283,264,244,224,205,185,166,148,130,114,99,85,72,61,50,41,34,27,21,15,11,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,0,11,35,64,94,126,158,189,218,247,274,299,321,342,358,369,377,382,385,385,385,383,378,370,360,348,334,318,301,282,263,244,224,205,186,167,150,132,116,101,88,75,64,54,46,38,31,25,19,15,10,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,23,49,77,107,136,166,194,221,247,271,293,312,328,341,351,358,361,363,363,361,357,349,339,327,313,297,280,261,243,224,205,186,168,150,133,117,103,89,77,66,57,48,41,34,28,23,18,14,10,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,13,36,62,90,118,146,172,198,222,244,265,283,299,313,325,333,338,341,342,341,336,329,319,307,293,277,259,241,223,205,186,168,151,134,118,103,89,77,67,58,50,43,37,31,26,22,18,14,10,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,5,27,51,77,103,129,153,177,199,220,238,256,272,287,300,310,317,321,323,322,318,311,301,288,274,257,240,222,204,187,169,152,135,118,103,89,77,66,58,50,44,38,34,29,25,21,17,14,10,7,3,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,2,22,44,67,91,115,138,160,180,198,215,232,248,264,278,289,298,303,305,305,301,294,284,272,257,240,223,205,188,171,154,137,121,105,90,77,66,57,50,44,39,35,32,28,25,21,18,14,11,7,4,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,3,20,40,61,83,105,126,146,165,182,197,212,228,245,260,272,281,288,291,290,287,280,271,258,243,226,209,191,174,158,142,126,109,94,80,67,57,49,43,39,36,34,31,29,26,23,19,16,12,8,4,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,5,21,39,58,78,98,118,136,154,170,185,200,216,232,246,259,268,275,279,279,276,270,261,248,233,216,198,181,165,149,134,118,102,86,72,59,50,43,39,37,35,34,32,31,28,25,21,18,13,9,4,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,9,24,40,57,76,94,113,130,147,163,178,193,208,223,237,249,259,266,270,270,268,263,254,242,228,211,193,176,161,146,130,114,98,82,67,54,46,41,38,37,37,37,36,34,32,29,25,20,15,10,5,0],[0,0,0,0,0,0,0,0,0,0,0,0,4,15,28,43,59,76,93,111,127,144,159,174,189,203,218,231,242,252,259,263,265,263,259,251,240,227,211,195,178,163,148,132,116,99,82,67,53,45,41,41,41,42,42,42,40,38,34,29,24,18,12,6,0],[0,0,0,0,0,0,0,0,0,0,0,1,10,21,33,47,62,78,94,111,127,143,158,173,187,202,215,227,238,248,255,259,261,261,257,251,242,230,217,201,186,170,154,138,121,104,87,72,58,50,48,48,49,50,51,50,48,45,40,35,28,21,14,7,0],[0,0,0,0,0,0,0,0,0,0,1,8,17,27,38,51,66,81,96,112,128,144,159,173,188,201,214,226,236,245,252,257,260,260,258,254,247,237,225,211,197,181,165,148,131,114,97,82,70,62,59,59,61,62,62,61,58,54,48,41,33,24,16,8,0],[0,0,0,0,0,0,0,0,0,3,8,15,23,33,44,56,70,84,99,115,130,145,160,175,189,202,214,225,234,243,250,255,259,261,260,258,253,245,235,223,210,194,178,161,144,126,110,96,85,78,74,74,75,75,75,73,69,64,56,48,38,28,18,9,0],[0,0,0,0,0,0,0,1,4,9,14,21,29,38,49,61,74,88,102,117,132,147,162,176,190,202,213,223,233,240,247,253,258,261,262,262,259,254,246,236,223,208,192,175,157,140,125,111,101,94,91,90,90,91,90,87,82,75,65,55,44,32,21,10,0],[0,0,0,0,0,1,3,5,9,14,20,27,34,43,54,65,77,90,104,119,134,149,163,177,190,202,212,221,230,237,244,250,255,260,263,265,265,262,257,248,237,222,205,188,170,153,138,126,116,110,107,106,106,106,105,101,94,85,74,62,49,36,23,11,0],[0,0,0,0,2,4,6,9,14,19,24,31,39,47,57,67,79,92,105,119,134,149,163,177,189,200,209,217,225,231,238,244,250,256,261,265,268,269,266,259,248,233,216,198,181,164,149,137,129,123,121,120,121,121,119,114,106,95,83,68,54,39,25,12,0],[0,0,1,2,4,6,9,13,17,22,28,35,42,50,59,68,79,91,104,118,132,147,161,174,186,196,204,211,217,223,228,235,241,248,255,262,268,271,271,266,256,241,224,205,187,170,156,145,137,132,130,131,132,133,131,126,116,104,89,73,57,41,26,13,0],[0,0,2,3,5,8,11,15,20,25,30,37,43,51,59,67,77,88,100,113,127,142,156,169,181,189,196,201,205,210,215,221,228,236,244,253,262,269,272,269,259,244,225,206,188,171,157,147,140,136,135,137,139,141,140,134,123,109,93,76,59,42,27,13,0],[0,1,2,4,7,10,13,17,21,26,31,37,43,49,56,64,73,83,94,106,119,133,147,160,171,179,183,186,189,192,197,202,209,217,227,238,248,258,265,265,255,239,219,199,181,165,152,143,136,133,133,136,139,143,144,137,125,109,92,75,58,42,26,12,0],[0,1,3,5,8,10,13,17,21,25,30,35,40,46,52,59,66,75,85,96,107,120,133,146,157,163,165,166,168,170,173,178,185,193,203,214,226,238,248,251,240,223,203,184,167,152,140,132,127,124,125,127,132,136,138,132,119,103,87,70,55,39,25,12,0],[0,2,4,6,8,10,13,16,19,23,27,31,36,40,45,51,57,64,72,81,91,102,114,125,134,139,140,140,141,142,145,149,154,162,171,181,193,205,215,219,210,194,176,159,144,132,122,114,110,108,109,111,115,118,119,114,104,90,76,62,48,35,23,12,0],[0,3,4,6,7,9,12,14,17,19,22,26,29,32,36,41,45,51,57,64,72,80,89,97,104,108,109,109,109,110,112,115,119,125,133,141,151,160,168,170,164,153,139,126,114,104,97,91,88,86,87,89,91,93,93,89,82,72,61,50,40,30,20,12,0],[0,3,4,5,6,7,9,11,12,14,16,18,21,23,26,28,32,35,39,44,49,55,60,66,70,73,73,74,74,74,76,78,81,85,90,96,102,108,113,114,111,104,95,86,79,72,67,63,61,60,60,61,63,64,63,60,56,49,42,35,28,22,16,10,0],[0,2,3,3,4,4,5,6,7,8,9,10,11,12,13,15,16,18,20,22,25,28,30,33,35,36,37,37,37,37,38,39,40,42,45,47,51,54,55,56,55,52,47,43,40,37,34,32,31,31,31,31,32,32,31,30,28,25,21,18,15,12,9,7,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]`)})),Qt,$t=e((()=>{Qt=`uniform float seconds;
varying vec2 coords;
#ifndef SPILL
uniform sampler2D artwork;
#endif

void main() {
  vec2 d=abs(coords*2.-1.);
#ifdef SPILL
  // Two diffuse pools of light from the warm cheek and the cool hair light.
  vec2 p=coords*2.-1.;
  float wash=1.-smoothstep(.18,1.,dot(p,p));
  vec3 neon=mix(vec3(1.,.17,.42),vec3(.05,.73,1.),smoothstep(-.4,.4,p.x));
  gl_FragColor=vec4(neon,.115*wash);
#else
  // The artwork and phosphors are both authored in display space.
  vec3 rgb=texture2D(artwork,coords).rgb;
  vec3 glow=texture2D(artwork,coords,3.).rgb;
  float roll=fract(seconds*.086);
  float band=1.-smoothstep(0.,.12,abs(coords.y-1.24*roll+.12));
  float rows=coords.y*118.;
  float raster=1.-smoothstep(.26,.72,fwidth(rows));
  float scan=cos(6.283185*rows+seconds*1.4)*raster;
  vec3 light=vec3(.015,.036,.093)+rgb*vec3(.98,1.01,1.04)+glow*.14;
  light+=vec3(.02,.056,.063)*band;
  // Only the illuminated contours register strongly on the glass. Fade
  // the hair and shoulders out completely before the edge of the mesh.
  float edge=1.-smoothstep(.62,1.,length(d*d));
  float emission=smoothstep(.02,.44,max(rgb.r,max(rgb.g,rgb.b)));
  float opacity=edge*(.055+.715*emission);
  gl_FragColor=vec4(light*(.985+.116*scan),opacity);
#endif
}
`}));function en(e){for(let t of on)if(!(e<=t[0][0]))for(let n=1;n<t.length;n++){let[r,i,a]=t[n-1],[o,s,c]=t[n];if(e>o)continue;let l=(e-r)/(o-r);return{upper:Q(i,s,l),lower:Q(a,c,l)}}}function tn(){let e=new w(1,1.5,64,96),{position:t,uv:n}=e.attributes,r=[];for(let e=0;e<=64;e++){let i=en(e*16);for(let a=0;a<=96;a++){let o=a*65+e,s=a;if(i&&a>32&&a<45){let e=i.upper/16,t=i.lower/16;s=a<=38?Q(32,e,(a-32)/6):Q(t,45,(a-39)/6)}let c=Math.min(95,Math.floor(s)),l=Q(Xt[c][e],Xt[c+1][e],s-c)*.001,u=.75-s/64;if(t.setXYZ(o,e/64-.5,u,l),n.setY(o,1-s/96),i&&a>32&&a<=38){let e=(i.lower-i.upper)/1024*an(a,32,38);r.push({index:o,y:u,travel:e,z:l})}}}let i=0;function a(e){let n=e%6.8,a=an(n,3.05,3.19)-an(n,3.24,3.45);if(a!==i){for(let{index:e,y:n,travel:i,z:o}of r)t.setY(e,n-i*a*.99),t.setZ(e,o+Math.sin(a*Math.PI)*i*.13);t.needsUpdate=!0,i=a}}return{shape:e,blink:a}}function nn(e,t){let n=new s,[r,i,,a]=Ft;return n.position.set(r,37,i+a/2),e.add(n),rn(n,t)}function rn(e,t){e.name=`Siren facade`;let n=new p(0);t.anisotropy=4;let i=new o({vertexShader:sn,fragmentShader:Qt,transparent:!0,depthWrite:!1,uniforms:{seconds:n,artwork:{value:t}}}),{shape:a,blink:c}=tn(),l=new r(a,i);l.name=`Siren of Elliott Bay`;let u=new r(new w(28,44),new o({vertexShader:sn,fragmentShader:Qt,defines:{SPILL:1},blending:2,transparent:!0,depthWrite:!1}));u.name=`Siren projection halo`,u.position.z=.53;let d=new s;d.position.z=.77,d.scale.set(21,21.6,1),d.add(l),e.add(d,u);function f(e,t=!1){n.value=e,c(t?0:e),l.rotation.set(.015*Math.cos(e*.62),-.018+.064*Math.sin(e*.46),0,`YXZ`)}return f(0),f}var Q,an,on,sn,cn=e((()=>{A(),zt(),Zt(),$t(),{lerp:Q,smoothstep:an}=_,on=[[[167,653,653],[181,639,663],[203,626,667],[229,622,666],[256,622,661],[284,627,651],[308,638,646],[316,644,644]],[[468,625,625],[487,591,621],[505,578,620],[531,570,617],[560,568,612],[592,570,605],[623,578,596],[651,584,584]]],sn=`
 varying vec2 coords;
 void main(){
   coords=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`})),ln,un=e((()=>{ln=`// Both sculptures and their projection cones share the display's scan oscillator.
// Inputs are in sculpture space, except for the horizontal bands in world metres.
uniform float seconds;
varying vec3 localPoint;
varying vec2 surface;
varying float elevation;
varying float facing;
varying float layer;

const float tau = 6.283185;
const vec3 ice = vec3(.20,.86,1.);
const vec3 indigo = vec3(.09,.28,1.);
const vec3 amber = vec3(1.,.31,.037);
const vec3 cream = vec3(1.,.94,.67);

float line(float d, float w) {
  return 1. - smoothstep(w, w + max(.001, fwidth(d)), abs(d));
}

void main() {
  float rim = pow(clamp(1. - abs(facing),0.,1.),2.);
  float scan = elevation * 4.6 + seconds * .82;
  float bands = .89 + .11 * cos(tau * scan) * (1. - smoothstep(.2,.5,fwidth(scan)));
  float sweep = pow(max(0., cos(tau * (elevation * .09 - seconds * .23))),72.);
  float pulse = .988 + .012 * sin(seconds*37.);
  vec3 color;
  float opacity;
  if (layer < .5) {
    // Render a single surface through the sky to keep the fine scales distinct.
    if (!gl_FrontFacing) discard;
    float x = localPoint.x;
    float y = localPoint.y;
    float shoulder = sin(x*2.1 + y*1.9) + sin(x*1.1 - 3.8*y);
    float fleck = smoothstep(.75,1.32,shoulder);
    vec3 pearl = mix(cream,ice,smoothstep(.3,1.2,y));
    color = mix(amber,pearl,.72 * fleck);
    color = mix(color,indigo,smoothstep(.76,2.24,y + .22 * shoulder));
    color = mix(color,cream,.89 * smoothstep(.42,1.54,-y));

    // Alternating curved edges on adjacent rows of scales.
    vec2 cell = vec2(x*2.7, surface.y*30.);
    cell.x += step(.5,fract(cell.y*.5))*.5;
    float fade = 1.-smoothstep(.35,.9, fwidth(cell.y));
    float curve = 2.*fract(cell.y)-1.;
    float scallop = fract(cell.x + .31 * curve*curve);
    float ridge = smoothstep(.71,.97,scallop);
    color += (.33*ridge - .10) * fade * smoothstep(-4.8,-3.6,x);
    color += rim * vec3(.20,.71,.83);
    opacity = .80 + .20*rim;

    // Paint both sides of the head with a gill arc, jaw crease and ringed eye.
    float gill = x + 3.96 + .38*y*y;
    color = mix(color,cream,line(gill,.04) * (1.-smoothstep(.85,1.36,abs(y))));
    float mouth = y + .23 - .13*(x+6.8);
    color = mix(color,vec3(.25,.045,.09),line(mouth,.04) * (1.-smoothstep(-6.7,-5.65,x)));
    vec2 pupil = localPoint.xy - vec2(-5.42,.32);
    float eye = length(pupil);
    color = mix(color,cream,1.-smoothstep(.285,.32,eye));
    color = mix(color,vec3(.02,.025,.10),1.-smoothstep(.18,.22,eye));
    color += vec3(1.-smoothstep(.05,.09,length(pupil+vec2(.06,-.06))));
  } else if (layer < 1.5) {
    // Fin rays brighten towards the translucent trailing edge.
    float ribs = pow(max(0., cos(tau * surface.x * 13.)),6.);
    float fringe = smoothstep(.79,.98,surface.y);
    color = mix(amber,indigo,smoothstep(.02,.54,surface.y));
    color = mix(color,ice,fringe + .44*ribs);
    color += vec3(.19,.23,.11) * ribs;
    opacity = .54 + .26*ribs + .20*fringe;
  } else if (layer < 2.5) {
    float flutes = pow(max(0.,cos(surface.x*tau*16.)),5.);
    float skirt = smoothstep(.77,.96,surface.y);
    color = mix(vec3(.46,.10,1.), ice, flutes*.4+.56*skirt+.36*rim);
    color += .42*skirt;
    opacity = .38+.42*rim+.19*flutes;
  } else if (layer < 3.5) {
    color = mix(ice,vec3(1.,.46,.98), surface.y);
    opacity = .78 * (1. - smoothstep(.63,1.,surface.y));
  } else if (layer < 4.5) {
    float ray = pow(max(0.,cos(tau*surface.x*19. + seconds*.69)),18.);
    color = mix(indigo,ice,.58 + .38*ray);
    opacity = (.22 + .22*ray) * pow(max(0.,1.-surface.y),2.);
  } else {
    float glow = max(0.,1.-length(surface*2.-1.));
    color = mix(ice, indigo,.51);
    opacity = glow * glow * .59;
  }

  // Colors are calibrated directly to display primaries like the neon glass.
  gl_FragColor = vec4(color * pulse * bands + .16*sweep,opacity * (.93+.07*bands));
}
`}));function dn(e){let t=[],n=[],i=[],o=[];function s(e,r,a,s){let c=t.length/3;for(let l=0;l<=a;l++)for(let u=0;u<=r;u++){let d=u/r,f=l/a;if(t.push(...s(d,f)),n.push(d,f),o.push(e),u===r||l===a)continue;let p=c+l*(r+1)+u,m=p+r+1;i.push(p,m,p+1,m,m+1,p+1)}}function c(){let s=new E;return s.setAttribute(`position`,new a(t,3)),s.setAttribute(`uv`,new a(n,2)),s.setAttribute(`part`,new a(o,1)),s.setIndex(i),s.computeVertexNormals(),s.computeBoundingSphere(),s.boundingSphere&&(s.boundingSphere.radius+=2),new r(s,e)}return{patch:s,finish:c}}function fn(e){let{patch:t,finish:n}=dn(e),r=new x([[-6.9,.02,-.15],[-6.6,.5,-.08],[-5.4,1.2,.05],[-3.6,1.68,.1],[-2.1,1.79,.09],[-.3,1.57,.03],[1.7,.95,.06],[3.7,.41,.2],[4.3,.44,.2]].map(([e,t,n])=>new g(e,t,n)));t(0,42,30,(e,t)=>{let{x:n,y:i,z:a}=r.getPoint(e);return[n,a+i*Math.cos(t*$),.67*i*Math.sin(t*$)]}),t(1,52,12,(e,t)=>{let n=e*2-1,r=t*(2.5+.52*Math.cos(Math.PI*n));return[3.94+(2.05+1.05*Math.abs(n)+.23*Math.sin(5*n))*t,.19+n*(.43+r),.12*Math.cos($*13*e)*t]}),t(1,28,7,(e,t)=>{let n=.17+1.32*(1-e)**.9+.24*Math.sin(5*e);return[-3+4.56*e+t*(1.3+e),1.67-1.03*e*e+t*n,.16*t*Math.sin(7*e)]});for(let e of[-1,1])t(1,28,9,(t,n)=>{let r=1.8+1.38*Math.sin(2.97*t);return[-3.67+.52*t+r*n,-.3-.76*t-n*(.18+1.19*t),e*(.98-.18*t+1.36*n)]}),t(1,18,6,(t,n)=>[.13+t+1.42*n,-1.26+.44*t-n*(1.18-.83*t),e*(.2+.69*n)]);return n()}function pn(e){let{patch:t,finish:n}=dn(e);t(2,64,15,(e,t)=>{let n=1.26*Math.sin(t*1.8);return[n*Math.cos($*e),.92*Math.cos(t*1.8)+.09*t*t*Math.sin(16*$*e),n*Math.sin($*e)]});for(let e=0;e<14;e++){let n=e*$/14,r=1.02+.73*Math.sin(e*1.9)**2;t(3,5,14,(t,i)=>{let a=n+i*.72,o=.48+.2*Math.sin(9*i+e);return[o*Math.cos(a)+.058*Math.sin($*t),-.08-r*i,o*Math.sin(a)+.058*Math.cos($*t)]})}return n()}function mn(e,t){let{patch:n,finish:i}=dn(t),a=[],o=[];for(let[e,t,r,i,s]of[[20,6.4,-21,10.1,5],[13,3.87,6,3.1,1.51]]){a.push(new C(.65,.77,.25,24).translate(e,t+.12,r)),o.push(new C(.57,.62,.084,24).translate(e,t+.28,r));for(let n of[.71,.97])o.push(new c(n,.022,4,40).rotateX(Math.PI/2).translate(e,t+.47,r));n(4,52,4,(n,a)=>{let o=.52+s*a;return[e+o*Math.cos(n*$),t+.3+i*a,r+o*Math.sin(n*$)]})}n(5,1,1,(e,t)=>[15.16,2+7*t,3+6*e]),n(5,1,1,(e,t)=>[17+6*e,6.43,-24+6*t]),a.push(new j(3,.27,.43).translate(14.42,3.75,6)),e.add(new r(mt(a),new T({color:2505801}))),e.add(new r(mt(o),new S({color:6615039}))),e.add(i())}function hn(){let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=e.getContext(`2d`);t.textAlign=`center`,t.fillStyle=`#ecffff`,t.shadowColor=`#13deff`,t.shadowBlur=20,t.font=`italic 900 151px Arial, sans-serif`,t.fillText(`TIDELINE`,512,137),t.font=`bold 56px monospace`,t.fillText(`F E R R I E S`,512,214);for(let e of[166,752])t.fillRect(e,193,106,5);let n=new M(e);n.colorSpace=h;let i=new S({map:n,transparent:!0,depthWrite:!1,fog:!1}),a=new r(new w(4,1),i);return a.position.set(11.84,4.95,6),a.rotation.y=-Math.PI/2,a}function gn(e){return new o({vertexShader:bn,fragmentShader:ln,uniforms:{seconds:e},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0})}function _n(e){return fn(gn(e))}function vn(e){return pn(gn(e))}function yn(e,t){let n=qt(e),r=nn(e,t),i={value:0},a=gn(i),o=fn(a),s=pn(a),c=hn();mn(e,a),e.add(o,s,c);function l(e,t=!1){r(e,t),n(e),i.value=e,o.position.set(20+.41*Math.sin(.36*e),16.5+.47*Math.sin(.89*e),-21),o.rotation.set(.28,-.52+.08*Math.sin(.64*e),-.072+.045*Math.cos(e),`YZX`),s.position.set(13,7+.18*Math.sin(e*1.31),6),s.rotation.y=e*.18}return l(0),l}var $,bn,xn=e((()=>{A(),Yt(),cn(),un(),_t(),$=Math.PI*2,bn=`
  attribute float part;
  uniform float seconds;
  varying vec3 localPoint;
  varying vec2 surface;
  varying float elevation;
  varying float facing;
  varying float layer;

  void main(){
    vec3 p = position;
    localPoint = p;
    surface = uv;
    layer = part;
    if (part < 1.5) {
      // A travelling wave builds toward the tail. The fins follow the spine.
      float bend = smoothstep(-4.,7.,p.x);
      float wave = seconds*1.85 - .59*p.x;
      p.z += (.08 + 1.42*bend) * sin(wave);
      p.y += .18*bend*cos(wave);
      if (part > .5) p.z += uv.y*.26*sin(wave*1.95 + p.y);
    } else if (part < 3.5) {
      float pulse = sin(2.*seconds - position.y);
      p.xz *= 1.+.092*pulse;
      if (part > 2.5) {
        p.x += .37*uv.y*pulse;
        p.z += .29*uv.y*cos(2.*seconds - position.y);
      }
    }
    vec4 view = modelViewMatrix * vec4(p,1.);
    elevation = (modelMatrix * vec4(p,1.)).y;
    facing = dot(normalMatrix*normal,normalize(-view.xyz));
    gl_Position = projectionMatrix * view;
  }`}));export{z as $,Xe as A,U as B,gt as C,st as D,tt as E,Ue as F,xe as G,De as H,W as I,ve as J,Te as K,G as L,Ve as M,Re as N,rt as O,K as P,we as Q,ze as R,mt as S,pt as T,_e as U,Ee as V,me as W,Ce as X,be as Y,Se as Z,Ct as _,cn as a,xt as b,Jt as c,Pt as d,ae as et,zt as f,wt as g,At as h,_n as i,Ge as j,J as k,Bt as l,kt as m,xn as n,rn as o,jt as p,ye as q,vn as r,Yt as s,yn as t,pe as tt,Vt as u,bt as v,ft as w,_t as x,St as y,Ie as z};