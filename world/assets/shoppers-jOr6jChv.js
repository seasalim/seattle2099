import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{i as t,r as n}from"./index-Bp7HOqXs.js";import{Bt as r,Dt as i,E as a,Kt as o,M as s,Pt as c,R as l,St as u,T as d,W as f,Wt as p,Xt as m,Yt as h,Zt as g,_,a as v,at as y,b,c as x,ct as S,gt as C,it as w,j as T,k as E,l as ee,nt as D,ot as O,qt as k,r as A,rt as te,s as ne,st as re,t as j,u as M}from"./three-D0lyx8id.js";import{a as N,d as ie,f as P,g as F,h as I,i as L,l as ae,m as oe,o as se,u as R}from"./journey-BelCRx_F.js";function ce(e,t){return t<4.4&&e<fe(t)?-2.15*W(t):0}function z(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function le(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,fe(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=z(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var B,V,H,ue,de,U,W,fe,pe=e((()=>{B=2.15,V=4.4,H=-6.1,ue=-6.74,de=-5.08,U=-3.59,W=e=>Math.max(0,Math.min(1,(V-e)/10.5)),fe=e=>U+-1.4900000000000002*W(e)}));function me(e,t,n){let[r,i]=F.pig,a=e=>e>r-1.32&&e<r+1.2;a(t)&&(e=>e>i-.99&&e<i+1.08)(n)&&(a(e.x)?n=e.z<i?i-.99:i+1.08:t=e.x<r?r-1.32:r+1.2),e.x=t,e.z=n}function he(e,t,n){if(le(e,t,n))return;t=Math.max(-2.95,Math.min(G+4.75,t));let r=e=>4.55-_e*e;if(t>14&&n>r(t)&&(e.x<=14?t=14:t<=ye&&(n=r(t))),t>ye){let r=Math.max(3.25,4.53-(t-ye)*.65),i=be+r,a=2.62,o=e.z>be+3.25&&e.x>ye+2;if(n>i&&(o||Math.abs(t-G)<=a)){n=Math.min(K-.5,n);let r=Math.min(a,Math.max(.86,.86+(K-1.55-n)*.82));e.x=Math.max(G-r,Math.min(G+r,t)),e.z=n;return}e.x=t,e.z=Math.min(i,Math.max(be-Math.min(3.14,r),n));return}t>3.8&&n<-5.78&&e.x<=3.8&&e.z<-5.78&&(t=3.8);let i=t<=3.8?-6.05:Math.min(-5.78,-3.18-_e*t);me(e,t,Math.max(i,Math.min(16,n)))}function ge(e,t){return e<-5?Math.max(0,Math.min(1,(-t-4.7)*1.5,(e+9)*1.6)):Math.max(0,Math.min(1,(-t-6)/1.2,(5-e)/.8),Math.min(1,(t-K+5.87)/1.2,(5-Math.abs(e-G))/.9))}var _e,ve,G,K,ye,be,xe=e((()=>{pe(),I(),_e=F.pikePlaceSlope,ve=Math.atan(_e),[G,K]=F.ramen,[ye,be]=F.postAlley}));function q(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Se.copy(t),Se[r]=0,Se.normalize();let l=.5*o/(o+s),u=1-Se.angleTo(e)/c;return Math.sign(Se[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Se,Ce,we=e((()=>{A(),Se=new m,Ce=class e extends x{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new m,c=new m,l=new m(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,h=new m,g=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:h.set(1,0,0),f[a+0]=q(h,c,`z`,`y`,i,n),f[a+1]=1-q(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),f[a+0]=1-q(h,c,`z`,`y`,i,n),f[a+1]=1-q(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),f[a+0]=1-q(h,c,`x`,`z`,i,e),f[a+1]=q(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),f[a+0]=1-q(h,c,`x`,`z`,i,e),f[a+1]=1-q(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),f[a+0]=1-q(h,c,`x`,`y`,i,e),f[a+1]=1-q(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),f[a+0]=q(h,c,`x`,`y`,i,e),f[a+1]=1-q(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}}}));function Te(e){let t=new Y;t.shape(new f([[0,0],[.103,0],[.105,.022],[.152,.044],[.208,.106],[.237,.175],[.24,.201],[.225,.201],[.219,.17],[.155,.1],[0,.1]].map(([e,t])=>new h(e,t)),40),1922400,0,0,0),t.shape(new p(.232,.007,6,40),Z,0,.161,0,1,1,1,0,Math.PI/2),t.shape(new p(.233,.009,8,40),Pe,0,.201,0,1,1,1,0,Math.PI/2),t.shape(new b(.225,.225,.009,40),0x9e3816,0,.19,0);let n=new p(.12,.005,5,20);for(let e=0;e<9;e++)t.shape(n,0xffbe57,Math.cos(e*2)*.06,.195+e*.001,Math.sin(e)*.04,1,.8,1,0,1.58);for(let e of[-.1,.085])t.dot(Z,e,.218,.066,.076,.029,.055),t.dot(0xff8b0d,e,.244,.066,.036,.013,.034);for(let e=0;e<14;e++)t.tube(e%2?5484341:0xa8d562,.075*Math.cos(e*4),.203+e%3*.005,-.043+.05*Math.sin(e),.013,.015),t.dot(0xf78e32,.185*Math.cos(e*2),.195,.185*Math.sin(e*2),.01,.002,.008);for(let e of[-.124,-.065])t.box(1783841,e,.263,-.125,.081,.162,.006,e*3,.16);for(let e of[.194,.235])t.tube(0xe6a66a,e,.34,-.09,.008,.41,-e*2.65,-.21);return t.mesh(e)}function Ee(e){let t=new Y;t.soft(Z,0,1.1,-11.45,.62,.62,.47),t.soft(0xb1251a,0,1.1,-11.2,.44,.42,.07),t.tube(0xffdba1,0,1.188,-11.16,.071,.014,0,Math.PI/2);for(let e of[-.023,0,.023])t.box(0xc12715,e,1.188,-11.15,.014,.087,.01,-.42);t.tube(X,0,1.405,-11.45,.131,.2),t.tube(Pe,0,1.45,-11.45,.143,.035);for(let e of[-1,1])t.dot(X,.32*e,1.29,-11.42,.124,.124,.124),t.tube(Pe,.39*e,1.29,-11.41,.13,.075,1.57),t.box(0xdd3924,.19*e,1.327,-11.241,.07,.15,.06,-e*.22);t.mesh(e);let n=new Y;n.soft(Z,0,0,0,.72,.5,.52),n.soft(8735287,0,-.007,.163,.658,.418,.248),n.soft(529697,0,-.007,.177,.642,.394,.255),n.tube(X,0,.251,0,.212,.036),n.tube(0xd54324,0,.28,0,.245,.054),n.tube(0xffcf78,0,.273,0,.248,.009);for(let e=0;e<8;e++)n.dot(Z,.172*Math.cos(e*.7854),.35,.172*Math.sin(e*.7854),.124,.1,.124);n.dot(Z,0,.408,0,.197,.082,.192);let r=new Y;for(let e of[-1,1]){n.tube(X,e*.36,0,0,.138,.061,1.57),n.tube(Pe,e*.398,0,0,.11,.06,1.57),n.tube(X,e*.43,0,0,.057,.007,1.57);for(let t=0;t<3;t++)r.box(0xff7345,e*(.168+t*.023),-.067,.303,.01,.033,.006,-.25);r.box(9431004,e*.021,-.064,.308,.05,.012,.006,e*.2)}let i=n.mesh(e);r.mesh(i,!0);let a=new Y;for(let e of[-.108,.108])a.soft(7667695,e,0,0,.056,.114,.019);let o=a.mesh(i,!0);o.position.set(0,.022,.306);let s=new Y;for(let e of[-1,1]){s.soft(X,e*.3,0,0,.142,.142,.194),s.soft(Z,e*.32,.027,0,.136,.135,.194);for(let t of[-.057,.003,.063])s.soft(Pe,e*.269,-.01,t,.064,.072,.051)}let c=s.mesh(e),l=new Y;for(let e of[-.337,.337])l.tube(4346457,e,0,0,.054,1,0,Math.PI/2);let u=l.mesh(e),d=Te(e),f=D.smoothstep;return function(e,t){let n=f(t,.35,1.8),r=f(t,0,.52)-f(t,1.8,2.65),a=f(t,.1,.7)-f(t,1.55,2.5);return i.position.set(0,1.714+.014*Math.sin(e*1.97)-.08*a,-11.44+.1*a),i.rotation.set(.34*a,.09*Math.sin(e*.74),.055*Math.sin(e*1.34)+.1*a),o.scale.y=1-.92*f(Math.sin(e*1.53),.98,1),c.position.set(0,1.153+.084*(1-r),-11+r*(.02+.54*n)),u.position.set(0,(c.position.y+1.29)/2,(c.position.z-11.42)/2),u.scale.z=c.position.z+11.42,u.rotation.x=Math.atan2(1.29-c.position.y,u.scale.z),d.visible=t>=0,d.position.set(0,1.027+.05*(1-n),-10.95+.49*n),d}}var De,Oe,ke,Ae,je,Me,J,Ne,Y,Pe,X,Z,Fe=e((()=>{A(),we(),De=new x,Oe=new Ce(1,1,1,2,.21),ke=new r(1,12,8),Ae=new b(1,1,1,14),je=new te,Me=new w,J=new m,Ne=new _,Y=class{vertices=[];normals=[];colors=[];indices=[];shape(e,t,n,r,i,o=1,s=1,c=1,l=0,u=0){let d=this.vertices.length/3,{position:f,normal:p}=e.attributes;Me.makeRotationFromEuler(new a(u,0,l,`ZXY`)),Me.scale(J.set(o,s,c)).setPosition(n,r,i),je.getNormalMatrix(Me),Ne.setHex(t);for(let e=0;e<f.count;e++)J.fromBufferAttribute(f,e).applyMatrix4(Me),this.vertices.push(J.x,J.y,J.z),J.fromBufferAttribute(p,e).applyNormalMatrix(je),this.normals.push(J.x,J.y,J.z),this.colors.push(Ne.r,Ne.g,Ne.b);let m=e.index;for(let e=0;e<(m?.count??f.count);e++)this.indices.push(d+(m?m.getX(e):e))}box(e,t,n,r,i,a,o,s=0,c=0){this.shape(De,e,t,n,r,i,a,o,s,c)}soft(e,t,n,r,i,a,o,s=0){this.shape(Oe,e,t,n,r,i,a,o,s)}dot(e,t,n,r,i,a,o){this.shape(ke,e,t,n,r,i,a,o)}tube(e,t,n,r,i,a,o=0,s=0){this.shape(Ae,e,t,n,r,i,a,i,o,s)}mesh(e,t=!1){let n=new M;n.setAttribute(`position`,new E(this.vertices,3)),n.setAttribute(`normal`,new E(this.normals,3)),n.setAttribute(`color`,new E(this.colors,3)),n.setIndex(this.indices);let r=t?new O({vertexColors:!0}):new S({vertexColors:!0,specular:2367772,shininess:36}),i=new y(n,r);return e.add(i),i}},Pe=0xdd7140,X=1319720,Z=0xf9edcd})),Ie,Le=e((()=>{A(),Ie=class{lamps=[];add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new c({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `}),n=new l(new u(2,2),t,this.lamps.length),r=new w,i=new _;this.lamps.forEach(([e,t,a,o,s,c],l)=>{n.setMatrixAt(l,r.makeScale(s*c,s,1).setPosition(e,t,a)),n.setColorAt(l,i.setHex(o))}),e.add(n)}}}));function Re(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new M;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ze(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ze(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ze(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ee(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Be(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Ve=e((()=>{A()})),He,Ue=e((()=>{He=`uniform sampler2D grain;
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
  vec3 color=mix(vec3(.001,.005,.014),vec3(.012,.078,.108),haze);
  float light = .32+.68*pow(max(0.,dot(d,normalize(vec3(-.42,.5,-1.)))),5.);
  // Rake a cold backlight across the lower edge of the storm. The city
  // still lights the underside where there is a break in the high cloud.
  float bank=smoothstep(.27,.78,cloud+veil*.28);
  float rim=smoothstep(.57,.77,cloud)*(1.-smoothstep(.73,.91,cloud));
  color+=vec3(.056,.143,.176)*light*(.2+cloud)*bank;
  color+=vec3(.061,.109,.136)*light*rim*(1.-smoothstep(.28,.68,veil));
  color+=vec3(.068,.036,.017)*pow(haze,2.)*smoothstep(.26,.7,veil);
  color *= 1.-.71*smoothstep(.42,.88,cloud);
  color += vec3(.12,.027,.061)*pow(max(0.,dot(d,normalize(vec3(.8,.45,.45)))),6.)*veil;
  color += vec3(.018,.043,.061)*smoothstep(.46,.69,veil)*smoothstep(.12,.68,d.y);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`})),We,Ge=e((()=>{We=`varying vec3 world;
varying vec3 side;
varying vec2 meters;
varying vec2 size;
flat varying vec3 ink;
uniform float seconds;
uniform float mist;
uniform float campus;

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
    // A second surface behind the pane. Shelves, dividers and the edge of
    // the ceiling slide past the sash when the train takes the curve.
    vec3 gaze=ray/dist;
    float graze=1.-abs(dot(gaze,side));
    vec2 recess=fract(cell)-.5+vec2(dot(gaze,vec3(side.z,0.,-side.x)),gaze.y)*vec2(.26,.19);
    float detail=1.-smoothstep(.11,.44,max(aa.x,aa.y));
    float shade=smoothstep(.28,.32,abs(recess.x));
    float drape=smoothstep(room*.52-.08,room*.52-.018,abs(recess.x))*step(.73,office);
    float desk=1.-smoothstep(-.12,-.09,recess.y+room*.064);
    float fixture=1.-smoothstep(.012,.032+aa.y,abs(recess.y-.13));
    float volume=1.-detail*(.32*shade+.36*desk+.28*drape);
    float window=opening.x*opening.y;
    color+=lights*window*occupancy*(.25+.71*room)*(pane*volume+.36*fixture*detail);
    vec3 reflected=reflect(gaze,side);
    float bridge=.5+.5*cos(18.*reflected.x+7.*reflected.z+ink.b*23.+world.y*.017);
    color+=vec3(.02,.073,.10)*bridge*bridge*(.19+.81*graze)*window*(1.-occupancy);
    float drip=1.-smoothstep(.012,.034+aa.y,abs(fract(cell.y)-.208));
    color+=lights*(.018+.042*occupancy)*drip*detail;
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
  if(campus>.5&&cameraPosition.y>45.)
    color=pow(max(vec3(0.),color),vec3(1.+.18*smoothstep(45.,148.,cameraPosition.y)));
  color=mix(color,fog,mist*(air*.88+low*.7*(1.-air*.88))*(1.-.85*campus*smoothstep(39.,150.,cameraPosition.y)));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`}));function Ke(e,n){let i=new y(new r(1,32,16),new c({uniforms:{seconds:n,grain:{value:t()}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 fromEye;
      void main(){
        fromEye=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:He}));i.frustumCulled=!1,i.name=`Storm ceiling`,i.renderOrder=20,e.add(i)}function qe(e,t,n=!1){return new c({uniforms:{seconds:t,campus:{value:+!!n},mist:{value:+!!e.fog}},vertexShader:`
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
      }`,fragmentShader:We})}var Je=e((()=>{A(),n(),Ue(),Ge()})),Ye,Xe=e((()=>{Ye=`#include <batching_pars_vertex>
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
`})),Ze,Qe=e((()=>{Ze=`#include <fog_pars_fragment>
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
`}));function $e(e,t,n,r,i=!1){let a=t.atlas.clone(),s=new o(0),l=new c({vertexShader:Ye,fragmentShader:Ze,uniforms:{...k.clone(j.fog),seconds:s,portraits:{value:a},shop:{value:+!!i}},side:2,fog:!0}),u=n.flatMap(e=>e.shapes),d=new v(r,u.reduce((e,t)=>e+t.getAttribute(`position`).count,0),u.reduce((e,t)=>e+t.index.count,0),l);d.name=i?`Flower seller and fish exchange`:`Raincoats and portraits`,d.frustumCulled=!1,d.sortObjects=!1;let f=new Map(n.map(e=>[e.name,e.shapes.map(e=>d.addGeometry(e))]));e.add(d);function p(e,t=new _(1,1,1)){let n=f.get(e),r=d.addInstance(n[0]),i=new g(t.r,t.g,t.b,0);d.setColorAt(r,i);let a=!1;return(e,t=!1,o=0)=>{i.w!==o&&(i.w=o,d.setColorAt(r,i)),a!==t&&n.length>1&&(a=t,d.setGeometryIdAt(r,n[Number(a)])),d.setMatrixAt(r,e)}}return{actor:p,seconds:s,mesh:d}}var et=e((()=>{A(),Xe(),Qe()}));function tt(e){let t=ae();if(!t)return;let n=[];function r(e,t,r=new _){let i={name:e,matrix:t,tint:r,stride:0};return n.push(i),i}let i,a,o=new m,s=new m;function c(r,c){if(n.length){if(!i){let r=new Set(n.map(e=>e.name));i=$e(e,t,t.roles.filter(e=>r.has(e.name)),n.length),a=n.map(e=>i.actor(e.name,e.tint))}i.seconds.value=r,c&&(e.updateWorldMatrix(!0,!1),o.copy(c.position),e.worldToLocal(o));for(let e=0;e<n.length;e++){let{matrix:t,stride:r}=n[e],i=c&&s.setFromMatrixPosition(t).distanceToSquared(o)>100;a[e](t,i,r)}}}return{bind:r,update:c}}function nt(e){return at[e]}function rt(e){return new _(e).multiplyScalar(1.6)}function it(e,t){let n=new l(new u(1.24,.81).rotateX(-Math.PI/2),new c({depthWrite:!1,transparent:!0,vertexShader:`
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
        }`}),t.length);n.name=`Contact at the pavement`,n.frustumCulled=!1,e.add(n);let r=new w().makeTranslation(0,.011,0),i=new w;return()=>{for(let e=0;e<t.length;e++)i.multiplyMatrices(t[e].matrixWorld,r),n.setMatrixAt(e,i);n.instanceMatrix.needsUpdate=!0}}var at,ot=e((()=>{A(),se(),et(),at=[9525063,0xd29175,7948342,7882293,0xb4755d,6370855,0xc77d6c,8932917,8802878,0xa46953,8538425,0xc67d61,0xc17b6b,9459525,0xd69684,0xad7164,0xb77463]}));function st(){let e=new f([[.02,-.506],[.39,-.505],[.438,-.498],[.437,-.435],[.405,-.43],[.45,-.413],[.493,-.33],[.47,-.266],[.52,-.19],[.491,-.119],[.521,.12],[.57,.33],[.546,.41],[.551,.43],[.48,.516],[.32,.582],[.008,.621]].map(([e,t])=>new h(e,t)),12),t=e.getAttribute(`position`),n=new ee(new Float32Array(t.count*3),3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=Math.atan2(r,a),s=.02*Math.sin(3*o-i*12)+.018*Math.cos(6*o-i*7),c=1+s,l=i<-.43?.59:i<-.41?1.47:i>.42&&i<.5?.64:1.04+3.3*s;n.setXYZ(e,l*1.33,l*1.17,l),t.setXYZ(e,r*c,i+.025*Math.cos(o*2+i*6)+.11*r,a*c)}return e.setAttribute(`color`,n),e.computeVertexNormals(),e}function ct(e,t,n,r,a){let o=n.clone().sub(r),s=n.clone().lerp(r,.5),c=st().scale(2*a,o.length(),2*a);c.applyQuaternion(new i().setFromUnitVectors(new m(0,1,0),o.normalize())),e.shape(c,t,s.x,s.y,s.z)}var lt=e((()=>{A()}));function Q(e,t,n,r,i,a,o){let{yaw:s}=L;return{x:L.x+e*Math.cos(s)+t*Math.sin(s),z:L.z-e*Math.sin(s)+t*Math.cos(s),yaw:s-Math.PI/2+n,height:r,coat:i,accent:a,gear:o,queue:!0}}function ut(e){let t=1.985;for(let[n,r]of[[1,5.95],[6.71,12.64]]){let i=(r-n)/3;for(let r=0;r<=3;r++){let a=n+i*r;e.tube(3153952,a,.035,t,.112,.07),e.tube(0xb48648,a,.508,t,.029,.98),e.tube(0xffd996,a,.941,t,.053,.1),e.dot(0xfdb45c,a,1.027,t,.062,.063,.062),r!==3&&(e.box(9183770,a+i*.5,.906,t,i,.082,.035),e.box(0xffb354,a+i*.5,.922,2.005,i,.013,.009))}}e.box(3743786,6.71,1.24,t,.038,.55,.038),e.box(6231825,6.71,1.523,t,1.06,.39,.058)}var dt,ft=e((()=>{N(),dt=[Q(1.23,1.59,-.76,.96,2639443,0xf8a443,`cap`),Q(2.08,1.5,-.08,1.02,9519416,0xfbc591,`phone`),Q(2.94,1.64,-.45,.9,3763044,0xeeba6f,`pack`),Q(3.8,1.53,-.12,1.05,2571351,5689029,`cap`),Q(4.66,1.6,.3,.98,0xd48b36,8863794,`phone`),Q(5.53,1.51,-.27,.94,7291996,0xe5be91,`cap`),Q(7.4,1.4,.12,1.01,3233140,0xf14d39,`umbrella`),Q(8.38,1.25,-.32,.9,0xbe603f,7066312,`pack`),Q(9.28,1.39,.11,1.04,2503493,0xf1ac58,`phone`),Q(10.25,1.32,-.16,.94,7880787,0xfaa83b,`umbrella`),Q(11.25,1.47,.28,1.03,1860446,0xdef4cd,`cap`),Q(12.17,1.41,-.31,.98,3030371,3653324,`umbrella`)]}));function pt(e,t,n,r,i){if(i===`vendor`)return e.set(n,.2,r);let a=Math.hypot(n-t.x,r-t.z),o=(4.18-gt[i])*(1-D.smoothstep(a,.9,2.15));return e.set(n+o*_t,0,r-o*vt)}function $(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=gt[o],u=ht(e)+t;return{x:mt.x+_t*l+vt*u,z:mt.z-vt*l+_t*u,yaw:mt.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var mt,ht,gt,_t,vt,yt,bt=e((()=>{xe(),A(),mt={x:16,z:-4.7554,yaw:ve+Math.PI/2},ht=e=>-3.14+5.45*e,gt={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},_t=Math.cos(mt.yaw),vt=Math.sin(mt.yaw),yt=[$(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),$(0,-.25,.71,.97,3562355,0xcadab8,`browse`),$(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),$(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),$(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),$(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),$(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),$(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),$(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),$(1,.07,.28,1.09,8992845,0xffd285,`vendor`),$(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),$(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),$(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),$(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),$(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),$(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),$(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),$(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),$(3,1.99,.25,1,8472672,0xf3aa52,`choose`),$(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function xt(e){let[t,n,r]=e.walk,i=Math.hypot(t,n),a=Math.atan2(t,n),o=i/1.03+1,s=o+3.4,c=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return l=>{let u=(l+r)%(2*s),d=u>=s,f=u%s,p=o-f,m=Math.max(0,Math.min(1,f,p)),h=1.03*(f<1?f*f*.5:p>1?f-.5:o-1-.5*Math.max(0,p)**2),g=d?1-h/i:h/i,_=d?a+Math.PI:a,v=c(_,e.yaw,D.smoothstep(f,o-.36,o+.75)),y=c(v,_+Math.PI,D.smoothstep(f,s-1,s));return{x:e.x+g*t,z:e.z+g*n,yaw:y,pace:m,travel:h}}}function St(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i),o=1.58-a;if(o<=0)return;let s=a?r/a:1,c=a?i/a:0,l=(n.x-e.x)*s+(n.z-e.z)*c,u=o*D.clamp(l/Math.max(a,1e-4),0,1);e.x-=s*u,e.z-=c*u,t.x+=s*(o-u),t.z+=c*(o-u)}function Ct(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var wt,Tt=e((()=>{A(),bt(),wt=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.3,height:1,coat:6057347,accent:8762529,gear:`pack`,walk:[0,4.36,4.4]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...yt,{x:31.85,z:-11.21,yaw:2.72,height:1.025,coat:1317411,accent:8303557,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Shell`},{x:33.64,z:-10.36,yaw:2.47,height:.957,coat:1844532,accent:0xe8b579,gear:`umbrella`,walk:[10.58,0,3.3],alleyCoat:`Split`}]}));function Et(e){let t=0xb46c31,n=2109497,r=new p(.242,.017,5,20).rotateX(Math.PI/2),i=new p(.145,.008,5,20).rotateX(Math.PI/2),a=new b(.146,.073,.114,20),o=new p(.061,.007,4,14).rotateX(Math.PI/2);for(let[s,c]of Ot.entries()){let l=-9.36;e.tube(n,c,.032,l,.266,.063),e.tube(1187111,c,.345,l,.066,.64),e.tube(t,c,.105,l,.08,.1),e.shape(r,t,c,.245,l),e.box(n,c,.237,l,.474,.024,.026),e.box(n,c,.237,l,.026,.024,.474),e.tube(t,c,.623,l,.235,.057),e.tube(9841947,c,.677,l,.233,.069);let u=-10.16;e.box(2106151,c,1.018,u,.51,.012,.395),e.shape(a,s%2?2642011:0xefe1b8,c,1.085,u),e.shape(i,0xba4e27,c,1.143,u),e.tube(0x9e3816,c,1.145,u,.137,.008);for(let t=0;t<4;t++)e.shape(o,0xefad55,c+.046*Math.cos(t*2),1.149+.002*t,u+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,c+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,c+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,c+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function Dt(e,t){let{root:n,body:r,head:i,skin:a,coat:o,accent:s,cloth:c,round:l,box:u}=t;r.position.y=.814;let d=2175299,f=1252646,p=new m(0,1,0),h=new m;function g(e,t,n){e.position.lerpVectors(t,n,.5),h.subVectors(n,t),e.scale.y=h.length()+.009,e.quaternion.setFromUnitVectors(p,h.normalize())}for(let t of[-1,1]){let r=new m(.11*t,.79,0),a=new m(.14*t,.736,.354),o=new m(.121*t,.346,.153);g(c(n,d,0,0,0,.181,1,.18),a,r),g(c(n,d,0,0,0,.136,1,.15),o,a),l(n,f,o.x,.316,.186,.15,.149,.285),u(n,f,o.x,.257,.186,.15,.035,.28),e%3==1&&(l(i,f,t*.143,.023,.022,.069,.153,.14),l(i,s,t*.171,.023,.022,.024,.109,.092))}e%3==1?(u(r,s,0,.35,-.159,.285,.034,.045),u(r,s,0,.293,-.163,.195,.019,.035)):(l(r,o,0,.408,-.15,.402,.216,.195),u(r,s,0,.382,-.245,.147,.029,.012)),u(r,f,0,.178,-.172,.014,.254,.014);let _=[-1,1].map(e=>({side:e,upper:c(n,o,0,0,0,.153,1,.16),sleeve:c(n,o,0,0,0,.13,1,.137),hand:l(n,a,0,0,0,.107,.103,.13)})),v=[-1,1].map(()=>c(n,0xffcd83,0,0,0,.013,1,.013)),y=[-1,1].map(()=>c(n,0xffbc49,0,0,0,.009,1,.009)),b=new m,x=new m,S=new m,C=new m,w=D.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,a=w(n,.5,1.98)-w(n,2.54,3.8),o=w(n,4.1,5.1)-w(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);r.rotation.x=.275+.225*a-.18*o+.015*c,i.rotation.x=.19-.09*a-.29*o+.032*c,i.rotation.y=s*o*.98+.086*c,r.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:i}of _){b.set(e*.215,.45,0).applyMatrix4(r.matrix);let o=e===1?a:0;x.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),i.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),g(t,x,b),g(n,i.position,x)}let l=_[1].hand.position,u=w(n,.52,1.43)-w(n,1.6,2.11);for(let[e,t]of v.entries()){let n=e*2-1;S.set(.013+n*.008,1.153+.102*a,.796-.283*a),C.copy(l).sub(S).multiplyScalar(1.43).add(S),C.x+=n*.023,g(t,S,C),C.set(S.x+n*.009,S.y-.168*u,S.z+.057*u),g(y[e],S,C),y[e].scale.x=y[e].scale.z=Math.max(1e-4,.009*u)}}}var Ot,kt,At,jt,Mt=e((()=>{A(),Ot=[-3.44,-2.48,-1.54,1.54,2.48,3.44],kt=.64,At=[0xa44132,3166824,0xd48736,2450792,8732243,3887210],jt=[0xeec061,0xd5e2cb,9649453,0xf0ad59,6927805,0xb14c33]}));function Nt(){let e=[],t=[],n=[],r=[0,.35,.72,.98,1],i=[0,.035,.5,.965,1];for(let a=0;a<10;a++){let o=e.length/3;for(let s=0;s<r.length;s++){let c=r[s];for(let r=0;r<i.length;r++){let l=i[r],u=(a+l)*Math.PI*2/10,d=Math.abs(2*l-1),f=c*(1-.06*(1-d)*c);e.push(.63*f*Math.cos(u),-.26*c**1.9-.039*d*c,.63*f*Math.sin(u));let p=s===4?2.6:(1.25-c*.44)*(a%2?.83:1)*(d===1?.24:1);if(t.push(p),s&&r){let e=o+s*i.length+r;n.push(e-6,e,e-1,e-6,e-5,e)}}}}let a=t.length;for(let r=0;r<10;r++){let i=r*Math.PI/5;for(let n of[-.815,-.076])e.push(.018*Math.cos(i),n,.018*Math.sin(i)),t.push(-1);let o=a+2*r,s=a+2*((r+1)%10);n.push(o,o+1,s,o+1,s+1,s)}return{positions:e,cloth:t,indices:n}}function Pt(e=!1){let t=new M;return t.setAttribute(`position`,new E(Lt,3)),t.setAttribute(`cloth`,new E(Rt,1)),t.setIndex(zt),[t,new c({side:2,transparent:e,depthWrite:!e,forceSinglePass:!0,defines:e?{CLEAR_CANOPY:1}:{},fog:!0,uniforms:k.clone(j.fog),vertexShader:`
      #include <fog_pars_vertex>
      attribute float cloth;
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      ${It}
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
    `})]}function Ft(){let e=new c({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${It}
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
    `});return[new u(.38,1.09),e]}var It,Lt,Rt,zt,Bt=e((()=>{A(),It=`
  vec3 lightColor() {
    return instanceColor.r>.52 && instanceColor.g>.21
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`,{positions:Lt,cloth:Rt,indices:zt}=Nt()}));function Vt(e,t,n){let i=new s,a=new s;a.name=`shoppers`,e.add(a);let o=tt(a),c=R(n?Math.abs(Math.floor(n[0]?.x??0)):0),u=new Set,f=0,p=0,h=[],g=[];function v(e,t,n,r){let i=new C;return i.position.set(t,n,r),e.add(i),i}let y=new ne,E=new m(1.45,4,1.45),ee=[],O=new T,k=new w,A=!1,te=0,j=[],M=new re;function N(e,t=M){let n=[],r=[],i,o=0;return j.push(s=>{if(n.length){i||(i=new l(e,t,n.length),i.instanceMatrix.setUsage(d),i.frustumCulled=!1,r.forEach((e,t)=>i.setColorAt(t,e)),a.add(i)),i.count=s?n.length:o;for(let e=0;e<i.count;e++)i.setMatrixAt(e,n[e].matrixWorld);i.instanceMatrix.needsUpdate=!0}}),(e,t,i,a,s,c,l,u)=>{let d=v(e,i,a,s);return d.scale.set(c,l,u),n.push(d),A||o++,r.push(new _(t)),d}}let P=N(new b(.424,.5,1,10)),F=N(st(),new S({vertexColors:!0,specular:4346720,shininess:26})),I=N(new r(.5,8,6)),L=N(new x),ae=N(...Pt()),se=n?ae:N(...Pt(!0)),ce=N(...Ft()),z=1054497,le=2503489,B=0,V=[];function H(e,n,r,a,s,l,d,m=0,y,b){let x=y?.walk?xt(y):void 0,S=y?.gear===`phone`,C=y?.activity,w=v(i,e,0,n);w.scale.setScalar(a),b===void 0&&h.push(w),A&&ee.push(w),y?.alleyCoat&&g.push(w.position);let T=v(w,0,.85,0),E=v(T,0,.677,.038),O=A?te++:V.length,k=O*2.24,ne=O%2==1,re=[0xb97b58,0xeca580,8935484][O%3],j;if(o){let i=c(e,n,y?.queue?u:void 0),a=V.length;y?.alleyCoat||(s=ie[(a*3+Math.abs(Math.floor(n)))%ie.length]);let l=rt(s),m=y&&!x&&!C&&!d&&!S&&b===void 0;if(re=nt(i),E.position.set(0,.732,.046),o.bind(`Guest`+i,E.matrixWorld),m){let i=y.gear===`pack`?[4,5][f++%2]:[0,3,7,6,1,2][p++%6];o.bind(`Customer `+i,w.matrixWorld,l),V.push((i,a,o)=>{!y.queue&&Number.isFinite(B)?Ct(w.position,o,e,n,B):w.position.set(e,0,n);let s=Math.sin(.68*i+k),c=a-.08*Math.cos(k),l=y.watch?D.smoothstep(c,.14,.91)*(1-D.smoothstep(c,2.43,3.81)):0,u=Math.atan2(t.x-w.position.x,t.z-w.position.z)-r,d=Math.atan2(Math.sin(u),Math.cos(u))*l,f=4*D.clamp(c-1,0,1)*D.clamp(2-c,0,1);w.rotation.y=r+.42*d,E.rotation.y=.58*d+.25*s*(1-l),E.rotation.x=.046+.065*Math.sin(i*1.62+k)-.33*f*l,E.rotation.z=.046*s,E.position.y=.732+.004*Math.sin(i*1.6+k)});return}let h=v(T,0,-.85,0),g=b===void 0?C===`vendor`?`Oilskin`:y?.alleyCoat??oe(a,y?.gear===`pack`):`Bomber`;j=o.bind(g,h.matrixWorld,l)}else{P(T,s,0,.225,0,.465,.54,.36);let e=ne&&b===void 0;if(P(T,s,0,e?-.025:.042,0,.528,e?.39:.235,.395),I(T,s,0,.46,0,.52,.215,.32),L(T,1384235,0,.16,.172,.025,.6,.022),P(T,l,0,.543,.018,.329,.099,.32),L(T,l,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(y||b!==void 0)&&!d){let e=[3086617,5977384,2104866,0x9b7553][O%4];I(E,e,0,.015,-.004,.28,.341,.291),ne&&I(E,e,0,-.049,-.147,.177,.244,.184),I(E,l,0,.121,.022,.305,.17,.32),y?.gear===`cap`||b===0||b===4?L(E,l,0,.086,.173,.255,.023,.208):P(E,l,0,.085,.021,.314,.067,.341)}else I(E,s,0,.026,-.024,.321,.379,.367);I(E,1054755,0,.016,.09,.26,.292,.216),I(E,re,0,.007,.123,.186,.22,.173),I(E,re,0,-.006,.21,.043,.045,.04),d&&I(E,s,0,.105,.109,.271,.114,.293);for(let e of[-1,1])I(E,2103592,e*.043,.015,.202,.025,.015,.014),L(T,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24}if(b!==void 0){V.push(Dt(b,{root:w,body:T,head:E,skin:re,coat:s,accent:l,cloth:P,round:I,box:L}));return}let M=v(T,-.22,.457,.01);if(F(M,s,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,F(M,s,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,I(M,z,-.064,-.558,.121,.09,.148,.107),I(M,z,-.036,-.548,.168,.046,.073,.059),C===`vendor`)L(T,0xeee1be,0,.17,.189,.35,.53,.046),L(T,l,0,.315,.218,.23,.083,.021);else if(y?.gear===`pack`||!o&&y&&y.gear!==`cap`){for(let e of[-1,1])L(T,z,.143*e,.398,-.014,.043,.204,.308).rotation.z=e*.12,L(T,z,.159*e,.248,.107,.046,.133,.077).rotation.x=.24,L(T,0x997955,.154*e,.305,.149,.051,.024,.014);L(T,z,0,.215,-.205,.357,.419,.178),I(T,s,0,.325,-.236,.373,.292,.216),L(T,l,0,.134,-.302,.307,.19,.09),L(T,z,0,.18,-.35,.289,.017,.009),L(T,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else if(!o||C===`flowers`||O%3==0&&!S){if(o){let e=v(M,.253,-1.305,.055);o.bind(`Canvas bag`,e.matrixWorld,new _(ne?0xedc69f:9480890))}else{for(let e of[-.087,.087])L(M,l,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;L(M,ne?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),L(M,l,-.151,-.856,.124,.009,.044,.268)}if(C===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;L(M,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,I(M,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let N=v(T,.154,.297,.285),R=v(T,.218,.456,0),H;if(d){if(F(T,s,.247,.3,.025,.151,.33,.155).rotation.z=.14,F(T,s,.218,.224,.163,.125,.306,.135).rotation.set(.99,0,.35),I(T,2238767,.154,.297,.285,.093,.124,.095),o){for(let e=0;e<4;e++)I(N,3159610,.009,.03-.021*e,.038,.057,.026,.033);I(N,4405298,-.037,.004,.012,.032,.067,.033).rotation.x=.45}I(N,5724243,-.03,.03,.02,.051,.053,.085).rotation.x=-.4,P(N,z,0,-.017,0,.049,.238,.049),P(N,8032668,0,.091,0,.061,.023,.061),P(N,6190211,0,.868,0,.057,.088,.057),(y?.alleyCoat?se:ae)(N,d,0,.91,0,1,1,1),ce(N,d,0,.4645,0,1,1,1),I(N,3691880,0,.932,0,.056,.06,.056)}else if(F(R,s,.026,-.143,0,.146,.319,.155),H=v(R,.026,-.283,0),H.rotation.x=S?-1.03:-.42,F(H,s,0,-.134,0,.127,.291,.133),I(H,S?re:z,0,-.292,0,.094,.14,.104),I(H,S?re:z,-.032,-.282,.046,.047,.075,.051),S){let e=v(H,-.028,-.295,.06);e.rotation.x=2.35,L(e,1054755,0,0,0,.121,.216,.025),L(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),L(e,2713223,0,.033,-.021,.099,.105,.006),I(e,2242387,.031,.072,.014,.035,.035,.016)}let ue=[-1,1].map(e=>{let t=v(T,e*.105,0,0);P(t,le,0,-.192,0,.158,.427,.173);let n=v(t,0,-.394,0);P(n,le,0,-.168,0,.128,.353,.135),P(n,z,0,-.3,0,.147,.207,.15);let r=v(n,0,-.358,0);return I(r,z,0,-.026,.05,.147,.142,.288),L(r,1647917,0,-.079,.053,.144,.035,.248),{side:e,hip:t,knee:n,foot:r}});V.push((i,o,s)=>{let c=x?.(i),l=i*.4+k,u=m*Math.sin(l),d=c?.pace??(m?Math.cos(l):0),f=Math.abs(d),p=2*Math.PI*(c?.travel??u)/(1.25*a)+k,h=Math.sin(p)*d;j&&(j.stride=h);let g=Math.sin(i*1.58+k),_=c?.x??e,v=c?.z??n+u;if(w.rotation.y=c?.yaw??(m?Math.PI*(1-D.smoothstep(d,-.34,.34)):r),y?.queue?w.position.set(e,0,n):C?pt(w.position,s,e,n,C):y&&Number.isFinite(B)?Ct(w.position,s,_,v,B):w.position.set(_,0,v),T.position.y=.85-.047*h**2+g*.004,T.rotation.z=.023*h,T.rotation.y=.07*h,E.rotation.y=.22*Math.sin(i*.82+k),E.rotation.x=.065+.048*g,R.rotation.x=.31*h-.06,C&&H){let e=Math.sin(i*(.89+O%5*.087)+k),t=D.smoothstep(e,-.12,.94),n=C===`choose`;T.rotation.y=.14*e,E.rotation.x=n?.27+t*.18:.08+.09*Math.sin(i*2.4+k),R.rotation.x=n?-.16-.64*t:-.25-.35*t,H.rotation.x=n?-.78:-.85-t*1.04}if(y?.queue){let e=D.smoothstep(Math.sin(.72*i+k),-.05,.94);T.rotation.y=.12*g,E.rotation.y-=.3*e,S&&H&&(E.rotation.x+=.37*e,R.rotation.x=-.26-.37*e,H.rotation.x=-1.02-.62*e)}if(y?.watch){let e=o-.085*Math.sin(k),n=D.smoothstep(e,.14,.91)*(1-D.smoothstep(e,2.43,3.81)),i=D.clamp(e-1,0,1),a=Math.atan2(t.x-w.position.x,t.z-w.position.z)-r,s=Math.atan2(Math.sin(a),Math.cos(a)),c=4*i*(1-i);T.rotation.y+=n*s*.48,E.rotation.y=D.lerp(E.rotation.y,s*.52,n),E.rotation.x-=c*.29,T.rotation.x=.03*g-.07*c,S&&(R.rotation.x=-.66-n*(.87+.24*c)-.05*g)}N.rotation.z=.07+.033*g,N.rotation.x=.06+.02*h,M.rotation.x=-.28*h+.065*Math.cos(l);for(let{side:e,hip:t,knee:n,foot:r}of ue){let i=Math.max(0,Math.cos(p)*e)*f;t.rotation.x=-e*(.095*(1-f)+h*.358)-i*.34,n.rotation.x=.098+i*.66,r.rotation.x=-t.rotation.x-n.rotation.x+.22*i}})}function ue(){H(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),H(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),H(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),H(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),H(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),H(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),H(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),H(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),H(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36);for(let e of dt.slice(0,2))H(e.x,e.z,e.yaw,e.height,e.coat,e.accent,0,0,e);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;H(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}te=V.length;for(let e of[{x:-3.05,z:-2.56,yaw:.41,coat:8664873,accent:0xe8ad56,height:.99,gear:`cap`},{x:-3.36,z:-3.68,yaw:.36,coat:2909292,accent:0xb55c40,height:1.06,gear:`pack`},{x:3.04,z:-2.34,yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`}]){let t={...e,x:G+e.x,z:K+e.z};H(t.x,t.z,t.yaw,e.height,e.coat,e.accent,0,0,t)}Ot.forEach((e,t)=>H(G-e,K-kt,0,1,At[t],jt[t],0,0,void 0,t))}n||ue(),A=!n;for(let e of n??[...wt,...dt.slice(2)]){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;H(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let de=it(a,h),U=-1,W=new m;function fe(e,t,n){let r=n?.position??new m(0,1.62,12);n&&O.setFromProjectionMatrix(k.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let a=Math.hypot(r.x-W.x,r.z-W.z);B=U<0||e<U||a>1?1/0:Math.max(1.75*(e-U),a),W.copy(r),U=e;for(let n of V)n(e,t,r);g.length===2&&B&&St(g[0],g[1],r),y.makeEmpty();for(let e of ee)y.expandByPoint(e.position);let s=!n||!ee.length||O.intersectsBox(y.expandByVector(E));i.updateMatrixWorld(),o?.update(e,n),de();for(let e of j)e(s)}return fe(0,0),fe}var Ht=e((()=>{ot(),P(),lt(),ft(),Tt(),Mt(),xe(),A(),Bt(),bt()}));export{Ee as A,ce as B,qe as C,Ie as D,Be as E,xe as F,ue as G,pe as H,G as I,fe as J,W as K,K as L,ve as M,he as N,Le as O,ye as P,ge as R,Ke as S,Re as T,H as U,de as V,V as W,ot as _,Et as a,et as b,mt as c,ft as d,ut as f,nt as g,rt as h,Ft as i,Fe as j,Y as k,bt as l,lt as m,Ht as n,Mt as o,ct as p,U as q,Bt as r,Ot as s,Vt as t,ht as u,tt as v,Ve as w,Je as x,$e as y,B as z};