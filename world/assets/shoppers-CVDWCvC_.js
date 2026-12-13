import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{i as t,r as n}from"./index-BtPxAeXf.js";import{$ as r,At as i,C as a,E as o,F as s,Ft as c,Ht as l,O as u,S as d,Ut as f,V as p,Wt as m,at as h,c as g,et as _,h as v,it as y,k as b,l as x,nt as S,o as C,pt as w,r as T,rt as E,s as D,t as O,tt as k,v as A,vt as ee,zt as j}from"./three-pk1V99Yq.js";var M,te=e((()=>{T(),M=class{lamps=[];add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new i({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `}),n=new s(new ee(2,2),t,this.lamps.length),r=new k,a=new v;this.lamps.forEach(([e,t,i,o,s,c],l)=>{n.setMatrixAt(l,r.makeScale(s*c,s,1).setPosition(e,t,i)),n.setColorAt(l,a.setHex(o))}),e.add(n)}}}));function N(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;P.copy(t),P[r]=0,P.normalize();let l=.5*o/(o+s),u=1-P.angleTo(e)/c;return Math.sign(P[n])===1?u*l:s/(o+s)+l+l*(1-u)}var P,F,I=e((()=>{T(),P=new m,F=class e extends D{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new m,c=new m,l=new m(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,h=new m,g=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:h.set(1,0,0),f[a+0]=N(h,c,`z`,`y`,i,n),f[a+1]=1-N(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),f[a+0]=1-N(h,c,`z`,`y`,i,n),f[a+1]=1-N(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),f[a+0]=1-N(h,c,`x`,`z`,i,e),f[a+1]=N(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),f[a+0]=1-N(h,c,`x`,`z`,i,e),f[a+1]=1-N(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),f[a+0]=1-N(h,c,`x`,`y`,i,e),f[a+1]=1-N(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),f[a+0]=N(h,c,`x`,`y`,i,e),f[a+1]=1-N(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}}}));function L(e){let t=new H;t.shape(new p([[0,0],[.103,0],[.105,.022],[.152,.044],[.208,.106],[.237,.175],[.24,.201],[.225,.201],[.219,.17],[.155,.1],[0,.1]].map(([e,t])=>new f(e,t)),40),1922400,0,0,0),t.shape(new j(.232,.007,6,40),G,0,.161,0,1,1,1,0,Math.PI/2),t.shape(new j(.233,.009,8,40),U,0,.201,0,1,1,1,0,Math.PI/2),t.shape(new A(.225,.225,.009,40),0x9e3816,0,.19,0);let n=new j(.12,.005,5,20);for(let e=0;e<9;e++)t.shape(n,0xffbe57,Math.cos(e*2)*.06,.195+e*.001,Math.sin(e)*.04,1,.8,1,0,1.58);for(let e of[-.1,.085])t.dot(G,e,.218,.066,.076,.029,.055),t.dot(0xff8b0d,e,.244,.066,.036,.013,.034);for(let e=0;e<14;e++)t.tube(e%2?5484341:0xa8d562,.075*Math.cos(e*4),.203+e%3*.005,-.043+.05*Math.sin(e),.013,.015),t.dot(0xf78e32,.185*Math.cos(e*2),.195,.185*Math.sin(e*2),.01,.002,.008);for(let e of[-.124,-.065])t.box(1783841,e,.263,-.125,.081,.162,.006,e*3,.16);for(let e of[.194,.235])t.tube(0xe6a66a,e,.34,-.09,.008,.41,-e*2.65,-.21);return t.mesh(e)}function R(e){let t=new H;t.soft(G,0,1.1,-11.45,.62,.62,.47),t.soft(0xb1251a,0,1.1,-11.2,.44,.42,.07),t.tube(0xffdba1,0,1.188,-11.16,.071,.014,0,Math.PI/2);for(let e of[-.023,0,.023])t.box(0xc12715,e,1.188,-11.15,.014,.087,.01,-.42);t.tube(W,0,1.405,-11.45,.131,.2),t.tube(U,0,1.45,-11.45,.143,.035);for(let e of[-1,1])t.dot(W,.32*e,1.29,-11.42,.124,.124,.124),t.tube(U,.39*e,1.29,-11.41,.13,.075,1.57),t.box(0xdd3924,.19*e,1.327,-11.241,.07,.15,.06,-e*.22);t.mesh(e);let n=new H;n.soft(G,0,0,0,.72,.5,.52),n.soft(8735287,0,-.007,.163,.658,.418,.248),n.soft(529697,0,-.007,.177,.642,.394,.255),n.tube(W,0,.251,0,.212,.036),n.tube(0xd54324,0,.28,0,.245,.054),n.tube(0xffcf78,0,.273,0,.248,.009);for(let e=0;e<8;e++)n.dot(G,.172*Math.cos(e*.7854),.35,.172*Math.sin(e*.7854),.124,.1,.124);n.dot(G,0,.408,0,.197,.082,.192);let i=new H;for(let e of[-1,1]){n.tube(W,e*.36,0,0,.138,.061,1.57),n.tube(U,e*.398,0,0,.11,.06,1.57),n.tube(W,e*.43,0,0,.057,.007,1.57);for(let t=0;t<3;t++)i.box(0xff7345,e*(.168+t*.023),-.067,.303,.01,.033,.006,-.25);i.box(9431004,e*.021,-.064,.308,.05,.012,.006,e*.2)}let a=n.mesh(e);i.mesh(a,!0);let o=new H;for(let e of[-.108,.108])o.soft(7667695,e,0,0,.056,.114,.019);let s=o.mesh(a,!0);s.position.set(0,.022,.306);let c=new H;for(let e of[-1,1]){c.soft(W,e*.3,0,0,.142,.142,.194),c.soft(G,e*.32,.027,0,.136,.135,.194);for(let t of[-.057,.003,.063])c.soft(U,e*.269,-.01,t,.064,.072,.051)}let l=c.mesh(e),u=new H;for(let e of[-.337,.337])u.tube(4346457,e,0,0,.054,1,0,Math.PI/2);let d=u.mesh(e),f=L(e),p=r.smoothstep;return function(e,t){let n=p(t,.35,1.8),r=p(t,0,.52)-p(t,1.8,2.65),i=p(t,.1,.7)-p(t,1.55,2.5);return a.position.set(0,1.714+.014*Math.sin(e*1.97)-.08*i,-11.44+.1*i),a.rotation.set(.34*i,.09*Math.sin(e*.74),.055*Math.sin(e*1.34)+.1*i),s.scale.y=1-.92*p(Math.sin(e*1.53),.98,1),l.position.set(0,1.153+.084*(1-r),-11+r*(.02+.54*n)),d.position.set(0,(l.position.y+1.29)/2,(l.position.z-11.42)/2),d.scale.z=l.position.z+11.42,d.rotation.x=Math.atan2(1.29-l.position.y,d.scale.z),f.visible=t>=0,f.position.set(0,1.027+.05*(1-n),-10.95+.49*n),f}}var ne,re,ie,ae,oe,z,B,V,H,U,W,G,se=e((()=>{T(),I(),ne=new D,re=new F(1,1,1,2,.21),ie=new c(1,12,8),ae=new A(1,1,1,14),oe=new _,z=new k,B=new m,V=new v,H=class{vertices=[];normals=[];colors=[];indices=[];shape(e,t,n,r,i,o=1,s=1,c=1,l=0,u=0){let d=this.vertices.length/3,{position:f,normal:p}=e.attributes;z.makeRotationFromEuler(new a(u,0,l,`ZXY`)),z.scale(B.set(o,s,c)).setPosition(n,r,i),oe.getNormalMatrix(z),V.setHex(t);for(let e=0;e<f.count;e++)B.fromBufferAttribute(f,e).applyMatrix4(z),this.vertices.push(B.x,B.y,B.z),B.fromBufferAttribute(p,e).applyNormalMatrix(oe),this.normals.push(B.x,B.y,B.z),this.colors.push(V.r,V.g,V.b);let m=e.index;for(let e=0;e<(m?.count??f.count);e++)this.indices.push(d+(m?m.getX(e):e))}box(e,t,n,r,i,a,o,s=0,c=0){this.shape(ne,e,t,n,r,i,a,o,s,c)}soft(e,t,n,r,i,a,o,s=0){this.shape(re,e,t,n,r,i,a,o,s)}dot(e,t,n,r,i,a,o){this.shape(ie,e,t,n,r,i,a,o)}tube(e,t,n,r,i,a,o=0,s=0){this.shape(ae,e,t,n,r,i,a,i,o,s)}mesh(e,t=!1){let n=new x;n.setAttribute(`position`,new o(this.vertices,3)),n.setAttribute(`normal`,new o(this.normals,3)),n.setAttribute(`color`,new o(this.colors,3)),n.setIndex(this.indices);let r=t?new E({vertexColors:!0}):new h({vertexColors:!0,specular:2367772,shininess:36}),i=new S(n,r);return e.add(i),i}},U=0xdd7140,W=1319720,G=0xf9edcd}));function ce(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new x;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=le(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=le(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function le(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new g(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function ue(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var de=e((()=>{T()})),fe,pe=e((()=>{fe=`uniform sampler2D grain;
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
`})),me,he=e((()=>{me=`varying vec3 world;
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
`}));function ge(e,n){let r=new S(new c(1,32,16),new i({uniforms:{seconds:n,grain:{value:t()}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 fromEye;
      void main(){
        fromEye=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:fe}));r.frustumCulled=!1,r.name=`Storm ceiling`,r.renderOrder=20,e.add(r)}function _e(e,t){return new i({uniforms:{seconds:t,mist:{value:+!!e.fog}},vertexShader:`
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
      }`,fragmentShader:me})}var ve=e((()=>{T(),n(),pe(),he()}));function ye(e,t){return t<4.4&&e<ke(t)?-2.15*Oe(t):0}function be(e){let t=(t,n)=>Math.min(1,Math.max(0,1.35-Math.max(t-e,e-n)));return{min:-10.44+Math.max(1.29*t(-24.55,-22.48),.99*t(-34,-31)),max:-6.6499999999999995-.88*t(-29,-26)}}function xe(e,t,n){let r=4.930000000000001,i=-2.95;if(e.x>=i&&t>=i||e.x>=i&&(e.z<r||e.z>8.9)||e.z>=r&&(n=Math.min(n,8.9),n<r&&t>-4.05&&(n=r),t>=i))return!1;(e.z<r||n<r)&&(t=Math.min(t,ke(n)-.46));let a=-6.6499999999999995;e.x<-6.02&&t<-6.02&&(n=Math.min(n,a)),n>a&&(t=Math.max(-6.02,t)),t=Math.max(-39.06,t);let{min:o,max:s}=be(t);return e.x=t,e.z=Math.max(o,t<-6.02?Math.min(s,n):n),!0}var Se,Ce,we,Te,Ee,De,Oe,ke,Ae=e((()=>{Se=2.15,Ce=4.4,we=-6.1,Te=-6.74,Ee=-5.08,De=-3.59,Oe=e=>Math.max(0,Math.min(1,(Ce-e)/10.5)),ke=e=>De+-1.4900000000000002*Oe(e)})),je,Me,Ne,Pe,Fe,Ie,Le,Re,K,ze=e((()=>{je=.308,Me=[30.4,-9.4],Ne=[0,12],Pe=[0,-10],Fe=[1.42,-5.45],Ie=[41,.5],Le=[2.7,9.1,-8.65],Re=[{name:`Main Arcade`,base:4.14,roof:6.4,ring:[[-7,-5.2],[0,-7.1],[65,-27.12],[65,-38],[-7,-31]]},{name:`Economy Market`,base:0,roof:8,ring:[[-40,-5.9],[-7.1,-3.6],[-6.9,30.9],[-40,30.8]]},{name:`Corner Market`,base:0,roof:12,ring:[[15.8,4.8],[16.2,3.1],[17.4,1.9],[35,-3.55],[47,-3.55],[47,-6.61],[59.1,-11],[62.4,-8.5],[62.4,30.5],[17.8,30.8],[16.4,29.8],[15.8,28.1]]}],K={pikePlaceSlope:je,postAlley:Me,start:Ne,fish:Pe,pig:Fe,ramen:Ie,clockFrame:Le,buildings:Re}}));function Be(e,t,n){let[r,i]=K.pig,a=e=>e>r-1.32&&e<r+1.2;a(t)&&(e=>e>i-.99&&e<i+1.08)(n)&&(a(e.x)?n=e.z<i?i-.99:i+1.08:t=e.x<r?r-1.32:r+1.2),e.x=t,e.z=n}function Ve(e,t,n){if(xe(e,t,n))return;t=Math.max(-2.95,Math.min(J+4.75,t));let r=e=>4.55-q*e;if(t>14&&n>r(t)&&(e.x<=14?t=14:t<=X&&(n=r(t))),t>X){let r=Math.max(3.25,4.53-(t-X)*.65),i=Z+r,a=2.62,o=e.z>Z+3.25&&e.x>X+2;if(n>i&&(o||Math.abs(t-J)<=a)){n=Math.min(Y-.5,n);let r=Math.min(a,Math.max(.86,.86+(Y-1.55-n)*.82));e.x=Math.max(J-r,Math.min(J+r,t)),e.z=n;return}e.x=t,e.z=Math.min(i,Math.max(Z-Math.min(3.14,r),n));return}t>3.8&&n<-5.78&&e.x<=3.8&&e.z<-5.78&&(t=3.8);let i=t<=3.8?-6.05:Math.min(-5.78,-3.18-q*t);Be(e,t,Math.max(i,Math.min(16,n)))}function He(e,t){return e<-5?Math.max(0,Math.min(1,(-t-4.7)*1.5,(e+9)*1.6)):Math.max(0,Math.min(1,(-t-6)/1.2,(5-e)/.8),Math.min(1,(t-Y+5.87)/1.2,(5-Math.abs(e-J))/.9))}var q,Ue,J,Y,X,Z,We=e((()=>{Ae(),ze(),q=K.pikePlaceSlope,Ue=Math.atan(q),[J,Y]=K.ramen,[X,Z]=K.postAlley}));function Ge(e,t,n,i,a){if(a===`vendor`)return e.set(n,.2,i);let o=Math.hypot(n-t.x,i-t.z),s=(4.18-qe[a])*(1-r.smoothstep(o,.9,2.15));return e.set(n+s*Je,0,i-s*Ye)}function Q(e,t,n,r,i,a,o,s=`cap`){let c=o===`vendor`,l=qe[o],u=Ke(e)+t;return{x:$.x+Je*l+Ye*u,z:$.z-Ye*l+Je*u,yaw:$.yaw+(c?-Math.PI/2:Math.PI/2)+n,height:r,coat:i,accent:a,gear:s,activity:o}}var $,Ke,qe,Je,Ye,Xe,Ze=e((()=>{We(),T(),$={x:16,z:-4.7554,yaw:Ue+Math.PI/2},Ke=e=>-3.14+5.45*e,qe={vendor:6.68,choose:4.11,flowers:3.84,chat:3.48,browse:3.71},Je=Math.cos($.yaw),Ye=Math.sin($.yaw),Xe=[Q(0,-1.14,-.47,1.06,8404559,0xe6b56d,`browse`,`pack`),Q(0,-.25,.71,.97,3562355,0xcadab8,`browse`),Q(1,-1.74,-.64,1.02,1598841,0xf39a4e,`browse`,`pack`),Q(1,-.73,.75,1,9720881,0xdead68,`browse`,`umbrella`),Q(0,.62,-.14,1.02,3565940,0xf8c668,`choose`),Q(0,1.66,.83,.95,0xb34c37,0xc4e3d2,`chat`,`pack`),Q(0,.8,-.14,1.06,4937787,0xf7bd67,`vendor`),Q(1,.43,-.32,.98,7418708,0xfc9850,`flowers`),Q(1,1.49,.81,1.06,2314601,0xb6d9d1,`chat`,`pack`),Q(1,.07,.28,1.09,8992845,0xffd285,`vendor`),Q(2,-2.03,-.66,1.04,0xa74c2d,6471872,`chat`,`pack`),Q(2,-1.09,.19,.96,3689339,0xe49c48,`choose`),Q(2,.84,-.2,1.07,8873020,0xedd8ac,`choose`),Q(2,1.93,.74,.98,2323052,0xe67c61,`chat`,`pack`),Q(2,-.08,-.26,1.05,3692395,0xdddacf,`vendor`),Q(3,-1.89,-.12,1.03,2971744,0xffb659,`choose`),Q(3,-.42,-.9,.92,0xb04242,0xeee3ca,`flowers`),Q(3,.57,.83,1.03,4936041,9617856,`chat`,`pack`),Q(3,1.99,.25,1,8472672,0xf3aa52,`choose`),Q(3,.15,.24,1.09,6899250,0xff9864,`vendor`)]}));function Qe(e){let[t,n,i]=e.walk,a=Math.hypot(t,n),o=Math.atan2(t,n),s=a/1.03+1,c=s+3.4,l=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;return u=>{let d=(u+i)%(2*c),f=d>=c,p=d%c,m=s-p,h=Math.max(0,Math.min(1,p,m)),g=1.03*(p<1?p*p*.5:m>1?p-.5:s-1-.5*Math.max(0,m)**2),_=f?1-g/a:g/a,v=f?o+Math.PI:o,y=l(v,e.yaw,r.smoothstep(p,s-.36,s+.75)),b=l(y,v+Math.PI,r.smoothstep(p,c-1,c));return{x:e.x+_*t,z:e.z+_*n,yaw:b,pace:h,travel:g}}}function $e(e,t,n,r,i){if(!i)return;let a=.89,o=n-e.x,s=r-e.z,c=Math.hypot(o,s);if(c<=i&&Math.hypot(n-t.x,r-t.z)>=a){e.set(n,0,r);return}if(c>0){let t=Math.min(1,i/c);e.x+=o*t,e.z+=s*t}let l=e.x-t.x,u=e.z-t.z;if(Math.hypot(l,u)>=a)return;let d=Math.atan2(l,u),f=u*o-l*s,p=l*(n-t.x)+u*(r-t.z)<=0?Math.sign(f||1)*i/a:0;e.set(t.x+Math.sin(d+p)*a,0,t.z+Math.cos(d+p)*a)}var et,tt=e((()=>{T(),Ze(),et=[{x:-4.17,z:-8.61,yaw:1.98,height:.98,coat:8013659,accent:0xede3c1,gear:`cap`,watch:!0},{x:-3.59,z:-7.96,yaw:2.14,height:.93,coat:0xd18738,accent:2453128,gear:`pack`,watch:!0},{x:-4.26,z:-7.2,yaw:2.36,height:1.06,coat:2253427,accent:0xf89641,gear:`phone`,watch:!0},{x:-3.52,z:-6.66,yaw:2.56,height:1.01,coat:3754070,accent:0xc9d2a3,gear:`cap`,watch:!0},{x:3.42,z:-8.76,yaw:-2.67,height:.94,coat:4221030,accent:0xe4a240,gear:`pack`,watch:!0},{x:4.17,z:-8.25,yaw:-2.25,height:1.02,coat:8798528,accent:0xc4cbba,gear:`cap`,watch:!0},{x:3.23,z:-7.57,yaw:-2.34,height:.89,coat:0xc94b36,accent:3967130,gear:`phone`,watch:!0},{x:4.05,z:-7.07,yaw:-2.18,height:1.05,coat:2638936,accent:0xeab261,gear:`pack`,watch:!0},{x:-3.88,z:-5.37,yaw:2.28,height:.94,coat:0xa93a34,accent:0xf0b85f,gear:`phone`,watch:!0},{x:-2.1,z:4.5,yaw:1.3,height:1,coat:6057347,accent:8762529,gear:`pack`,walk:[0,4.36,3]},{x:-3.44,z:-4.32,yaw:1.32,height:1.08,coat:4479842,accent:0xd68f3e,gear:`umbrella`,watch:!0},{x:-2.33,z:-3.52,yaw:2.65,height:.99,coat:2394251,accent:0xea682c,gear:`pack`,walk:[-.12,4.68,14.1]},{x:-1.72,z:-4.54,yaw:2.96,height:.93,coat:6308697,accent:0xf1cb72,gear:`phone`,watch:!0},{x:3.59,z:-4.39,yaw:-2.47,height:1.06,coat:0xc88834,accent:7942450,gear:`phone`,watch:!0},{x:2.76,z:1.28,yaw:-2.68,height:.98,coat:8404026,accent:0xefe2c5,gear:`cap`,walk:[.03,-4.55,2.9]},{x:4.3,z:1.76,yaw:-2.7,height:1.02,coat:4543600,accent:0xda4b43,gear:`umbrella`,walk:[6.2,-1.88,1]},{x:4.74,z:3.01,yaw:-2.62,height:.95,coat:0xb24639,accent:0xe9bf6b,gear:`pack`,walk:[6.2,-1.88,1.23]},{x:5.65,z:-3.95,yaw:-2.2,height:.96,coat:3232849,accent:0xc0b061,gear:`cap`,walk:[5.82,-1.75,8.3]},...Xe]}));function nt(e){let t=0xb46c31,n=2109497,r=new j(.242,.017,5,20).rotateX(Math.PI/2),i=new j(.145,.008,5,20).rotateX(Math.PI/2),a=new A(.146,.073,.114,20),o=new j(.061,.007,4,14).rotateX(Math.PI/2);for(let[s,c]of it.entries()){let l=-9.36;e.tube(n,c,.032,l,.266,.063),e.tube(1187111,c,.345,l,.066,.64),e.tube(t,c,.105,l,.08,.1),e.shape(r,t,c,.245,l),e.box(n,c,.237,l,.474,.024,.026),e.box(n,c,.237,l,.026,.024,.474),e.tube(t,c,.623,l,.235,.057),e.tube(9841947,c,.677,l,.233,.069);let u=-10.16;e.box(2106151,c,1.018,u,.51,.012,.395),e.shape(a,s%2?2642011:0xefe1b8,c,1.085,u),e.shape(i,0xba4e27,c,1.143,u),e.tube(0x9e3816,c,1.145,u,.137,.008);for(let t=0;t<4;t++)e.shape(o,0xefad55,c+.046*Math.cos(t*2),1.149+.002*t,u+.036*Math.sin(t*2));for(let t of[-1,1])e.dot(0xf8e3bc,c+t*.063,1.157,-10.117,.044,.016,.034),e.dot(0xff8b0d,c+t*.063,1.17,-10.117,.02,.009,.018),e.box(1849389,c+t*.043,1.183,-10.255,.063,.11,.006,t*.18,.12)}}function rt(e,t){let{root:n,body:i,head:a,skin:o,coat:s,accent:c,cloth:l,round:u,box:d}=t;i.position.y=.814;let f=2175299,p=1252646,h=new m(0,1,0),g=new m;function _(e,t,n){e.position.lerpVectors(t,n,.5),g.subVectors(n,t),e.scale.y=g.length()+.009,e.quaternion.setFromUnitVectors(h,g.normalize())}for(let t of[-1,1]){let r=new m(.11*t,.79,0),i=new m(.14*t,.736,.354),o=new m(.121*t,.346,.153);_(l(n,f,0,0,0,.181,1,.18),i,r),_(l(n,f,0,0,0,.136,1,.15),o,i),u(n,p,o.x,.316,.186,.15,.149,.285),d(n,p,o.x,.257,.186,.15,.035,.28),e%3==1&&(u(a,p,t*.143,.023,.022,.069,.153,.14),u(a,c,t*.171,.023,.022,.024,.109,.092))}e%3==1?(d(i,c,0,.35,-.159,.285,.034,.045),d(i,c,0,.293,-.163,.195,.019,.035)):(u(i,s,0,.408,-.15,.402,.216,.195),d(i,c,0,.382,-.245,.147,.029,.012)),d(i,p,0,.178,-.172,.014,.254,.014);let v=[-1,1].map(e=>({side:e,upper:l(n,s,0,0,0,.153,1,.16),sleeve:l(n,s,0,0,0,.13,1,.137),hand:u(n,o,0,0,0,.107,.103,.13)})),y=[-1,1].map(()=>l(n,0xffcd83,0,0,0,.013,1,.013)),b=[-1,1].map(()=>l(n,0xffbc49,0,0,0,.009,1,.009)),x=new m,S=new m,C=new m,w=new m,T=r.smoothstep;return t=>{let n=(t*(.89+e*.042)+e*2.34)%7.4,r=T(n,.5,1.98)-T(n,2.54,3.8),o=T(n,4.1,5.1)-T(n,6,7.28),s=e%3==0?-1:e%3==2||e===1?1:-1,c=Math.sin(t*1.72+e);i.rotation.x=.275+.225*r-.18*o+.015*c,a.rotation.x=.19-.09*r-.29*o+.032*c,a.rotation.y=s*o*.98+.086*c,i.updateMatrix();for(let{side:e,upper:t,sleeve:n,hand:a}of v){x.set(e*.215,.45,0).applyMatrix4(i.matrix);let o=e===1?r:0;S.set(e*(.28+.053*o),1.033+.075*o,.362+.036*o),a.position.set(e*(.184-.038*o),1.108+(e===1?.122+.088*o:0),.667-.12*o),_(t,S,x),_(n,a.position,S)}let l=v[1].hand.position,u=T(n,.52,1.43)-T(n,1.6,2.11);for(let[e,t]of y.entries()){let n=e*2-1;C.set(.013+n*.008,1.153+.102*r,.796-.283*r),w.copy(l).sub(C).multiplyScalar(1.43).add(C),w.x+=n*.023,_(t,C,w),w.set(C.x+n*.009,C.y-.168*u,C.z+.057*u),_(b[e],C,w),b[e].scale.x=b[e].scale.z=Math.max(1e-4,.009*u)}}}var it,at,ot,st,ct=e((()=>{T(),it=[-3.44,-2.48,-1.54,1.54,2.48,3.44],at=.64,ot=[0xa44132,3166824,0xd48736,2450792,8732243,3887210],st=[0xeec061,0xd5e2cb,9649453,0xf0ad59,6927805,0xb14c33]}));function lt(){let e=[],t=[],n=[];for(let r=0;r<10;r++){let i=e.length/3,a=[0,.35,.72,.98,1],o=[0,.035,.5,.965,1];for(let[s,c]of a.entries())for(let[a,l]of o.entries()){let u=(r+l)*Math.PI*2/10,d=Math.abs(2*l-1),f=c*(1-.06*(1-d)*c);e.push(.63*f*Math.cos(u),-.26*c**1.9-.039*d*c,.63*f*Math.sin(u));let p=s===4?2.6:(1.25-c*.44)*(r%2?.83:1)*(d===1?.24:1);if(t.push(p),s&&a){let e=i+s*o.length+a;n.push(e-6,e,e-1,e-6,e-5,e)}}}let r=t.length;for(let i=0;i<10;i++){let a=i*Math.PI/5;for(let n of[-.815,-.076])e.push(.018*Math.cos(a),n,.018*Math.sin(a)),t.push(-1);let o=r+2*i,s=r+2*((i+1)%10);n.push(o,o+1,s,o+1,s+1,s)}let a=new x;return a.setAttribute(`position`,new o(e,3)),a.setAttribute(`cloth`,new o(t,1)),a.setIndex(n),[a,new i({side:2,fog:!0,uniforms:l.clone(O.fog),vertexShader:`
      #include <fog_pars_vertex>
      attribute float cloth;
      varying vec3 tint;
      varying vec3 bulb;
      varying vec3 local;
      varying float panel;
      ${dt}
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
    `})]}function ut(){let e=new i({transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 meters;
      varying vec3 bulb;
      ${dt}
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
    `});return[new ee(.38,1.09),e]}var dt,ft=e((()=>{T(),dt=`
  vec3 lightColor() {
    return instanceColor.r>.52 && instanceColor.g>.21
      ? vec3(1.,.48,.08) : vec3(.015,.64,1.);
  }
`}));function pt(e,t,n){let i=new b,a=new b;a.name=`shoppers`,e.add(a);function o(e,t,n,r){let i=new w;return i.position.set(t,n,r),e.add(i),i}let l=new C(new m(-8,-4,-17),new m(29,4,6)),f=new u,p=new k,h=!1,g=0,_=[],x=new y;function S(e,t=x){let n=[],r=[],i,c=0;return _.push(o=>{if(n.length){i||(i=new s(e,t,n.length),i.instanceMatrix.setUsage(d),i.frustumCulled=!1,r.forEach((e,t)=>i.setColorAt(t,e)),a.add(i)),i.count=o?n.length:c;for(let e=0;e<i.count;e++)i.setMatrixAt(e,n[e].matrixWorld);i.instanceMatrix.needsUpdate=!0}}),(e,t,i,a,s,l,u,d)=>{let f=o(e,i,a,s);return f.scale.set(l,u,d),n.push(f),h||c++,r.push(new v(t)),f}}let T=S(new A(.424,.5,1,10)),E=S(new c(.5,8,6)),O=S(new D),ee=S(...lt()),j=S(...ut()),M=1054497,te=2503489,N=0,P=[];function F(e,n,a,s,c,l,u,d=0,f,p){let m=f?.walk?Qe(f):void 0,_=f?.gear===`phone`,v=f?.activity,y=o(i,e,0,n);y.scale.setScalar(s);let b=o(y,0,.85,0),x=o(b,0,.677,.038),S=h?g++:P.length,C=S*2.24,w=S%2==1,D=[0xb97b58,0xeca580,8935484][S%3];T(b,c,0,.225,0,.465,.54,.36);let k=w&&p===void 0;if(T(b,c,0,k?-.025:.042,0,.528,k?.39:.235,.395),E(b,c,0,.46,0,.52,.215,.32),O(b,1384235,0,.16,.172,.025,.6,.022),T(b,l,0,.543,.018,.329,.099,.32),O(b,l,-.088,.405,.173,.076,.28,.049).rotation.z=-.13,(f||p!==void 0)&&!u){let e=[3086617,5977384,2104866,0x9b7553][S%4];E(x,e,0,.015,-.004,.28,.341,.291),w&&E(x,e,0,-.049,-.147,.177,.244,.184),E(x,l,0,.121,.022,.305,.17,.32),f?.gear===`cap`||p===0||p===4?O(x,l,0,.086,.173,.255,.023,.208):T(x,l,0,.085,.021,.314,.067,.341)}else E(x,c,0,.026,-.024,.321,.379,.367);E(x,1054755,0,.016,.09,.26,.292,.216),E(x,D,0,.007,.123,.186,.22,.173),E(x,D,0,-.006,.21,.043,.045,.04),u&&E(x,c,0,.105,.109,.271,.114,.293);for(let e of[-1,1])E(x,2103592,e*.043,.015,.202,.025,.015,.014),O(b,1055784,e*.193,.154,.082,.091,.11,.075).rotation.z=e*-.24;if(p!==void 0){P.push(rt(p,{root:y,body:b,head:x,skin:D,coat:c,accent:l,cloth:T,round:E,box:O}));return}let A=o(b,-.22,.457,.01);if(T(A,c,-.036,-.147,0,.14,.327,.159).rotation.z=-.17,T(A,c,-.064,-.414,.057,.12,.288,.14).rotation.x=-.43,E(A,M,-.064,-.555,.121,.092,.165,.119),v===`vendor`)O(b,0xeee1be,0,.17,.189,.35,.53,.046),O(b,l,0,.315,.218,.23,.083,.021);else if(f&&f.gear!==`cap`){for(let e of[-1,1])O(b,M,.142*e,.355,-.018,.052,.315,.351);O(b,M,0,.215,-.205,.357,.419,.178),E(b,c,0,.325,-.236,.373,.292,.216),O(b,l,0,.134,-.302,.307,.19,.09),O(b,M,0,.18,-.35,.289,.017,.009),O(b,0xfbe0ba,.075,.118,-.351,.075,.043,.008)}else{for(let e of[-.087,.087])O(A,l,-.065,-.63,.124+e,.018,.2,.014).rotation.x=e*4;if(O(A,w?0xb96934:3954273,-.065,-.85,.124,.163,.287,.3),O(A,l,-.151,-.856,.124,.009,.044,.268),v===`flowers`)for(let e=-1;e<=1;e++){let t=-.41+e*.051;O(A,6461764,-.132,t-.16,.126+e*.047,.025,.38,.025).rotation.x=e*.32,E(A,e?0xfe7784:0xffbe38,-.132,t,.126+e*.104,.121,.113,.12)}}let F=o(b,.154,.297,.285),I=o(b,.218,.456,0),L;if(u)T(b,c,.247,.3,.025,.151,.33,.155).rotation.z=.14,T(b,c,.218,.224,.163,.125,.306,.135).rotation.set(.99,0,.35),E(b,3359058,.154,.297,.285,.099,.146,.121),E(F,7837597,-.03,.03,.02,.051,.053,.085).rotation.x=-.4,T(F,M,0,-.017,0,.049,.238,.049),T(F,8032668,0,.091,0,.061,.023,.061),T(F,6190211,0,.868,0,.057,.088,.057),ee(F,u,0,.91,0,1,1,1),j(F,u,0,.4645,0,1,1,1),E(F,3691880,0,.932,0,.056,.06,.056);else if(T(I,c,.026,-.143,0,.146,.319,.155),L=o(I,.026,-.283,0),L.rotation.x=_?-1.03:-.42,T(L,c,0,-.134,0,.127,.291,.133),E(L,D,0,-.292,0,.1,.14,.113),_){let e=o(L,-.028,-.295,.06);e.rotation.x=2.35,O(e,1054755,0,0,0,.121,.216,.025),O(e,0xb8f5ff,0,.006,-.015,.109,.181,.009),O(e,2713223,0,.033,-.021,.099,.105,.006),E(e,2242387,.031,.072,.014,.035,.035,.016)}let R=[-1,1].map(e=>{let t=o(b,e*.105,0,0);T(t,te,0,-.192,0,.158,.427,.173);let n=o(t,0,-.394,0);T(n,te,0,-.168,0,.128,.353,.135),T(n,M,0,-.3,0,.147,.207,.15);let r=o(n,0,-.358,0);return E(r,M,0,-.026,.05,.147,.142,.288),O(r,1647917,0,-.079,.053,.144,.035,.248),{side:e,hip:t,knee:n,foot:r}});P.push((i,o,c)=>{let l=m?.(i),u=i*.4+C,p=d*Math.sin(u),h=l?.pace??(d?Math.cos(u):0),g=Math.abs(h),w=2*Math.PI*(l?.travel??p)/(1.25*s)+C,T=Math.sin(w)*h,E=Math.sin(i*1.58+C),D=l?.x??e,O=l?.z??n+p;if(y.rotation.y=l?.yaw??(d?Math.PI*(1-r.smoothstep(h,-.34,.34)):a),v?Ge(y.position,c,e,n,v):f&&Number.isFinite(N)?$e(y.position,c,D,O,N):y.position.set(D,0,O),b.position.y=.85-.047*T**2+E*.004,b.rotation.z=.023*T,b.rotation.y=.07*T,x.rotation.y=.22*Math.sin(i*.82+C),x.rotation.x=.065+.048*E,I.rotation.x=.31*T-.06,v&&L){let e=Math.sin(i*(.89+S%5*.087)+C),t=r.smoothstep(e,-.12,.94),n=v===`choose`;b.rotation.y=.14*e,x.rotation.x=n?.27+t*.18:.08+.09*Math.sin(i*2.4+C),I.rotation.x=n?-.16-.64*t:-.25-.35*t,L.rotation.x=n?-.78:-.85-t*1.04}if(f?.watch){let e=o-.085*Math.sin(C),n=r.smoothstep(e,.14,.91)*(1-r.smoothstep(e,2.43,3.81)),i=r.clamp(e-1,0,1),s=Math.atan2(t.x-y.position.x,t.z-y.position.z)-a,c=Math.atan2(Math.sin(s),Math.cos(s)),l=4*i*(1-i);b.rotation.y+=n*c*.48,x.rotation.y=r.lerp(x.rotation.y,c*.52,n),x.rotation.x-=l*.29,b.rotation.x=.03*E-.07*l,_&&(I.rotation.x=-.66-n*(.87+.24*l)-.05*E)}F.rotation.z=.07+.033*E,F.rotation.x=.06+.02*T,A.rotation.x=-.28*T+.065*Math.cos(u);for(let{side:e,hip:t,knee:n,foot:r}of R){let i=Math.max(0,Math.cos(w)*e)*g;t.rotation.x=-e*(.095*(1-g)+T*.358)-i*.34,n.rotation.x=.098+i*.66,r.rotation.x=-t.rotation.x-n.rotation.x+.22*i}})}function I(){F(-5.15,10.16,2.94,1.04,2506833,0xf09a44,0xd73646),F(-5.22,11.86,.41,.95,6499394,0xf3bb84,0xe99136),F(-5.02,13.5,-1.37,1.03,2504536,4770029,2072226),F(-5.12,15.1,2.71,.98,7881772,0xffad55,0xe56034),F(-5.17,17.25,.43,1.01,2311004,0xa1d4cd,8942527),F(-3.86,12.65,0,1.02,2254444,7659251,0xe14439,2.44),F(14.83,12.62,0,.99,2700884,0xfb9b53,2333386,2.4),F(14.93,5.39,-1.5,1.01,6828345,0xb34c3f,0xdd4241),F(14.71,7.1,-2.87,.97,3159364,0xe6bd76,0xf7ae36),F(25.4,-2.58,-1.6,.99,1585994,0xb69abe,0xed544a),F(23.8,-2.15,1.41,1.03,3548450,0xffc57a,0xfcab5f);for(let e=0;e<8;e++){let t=e<3?48.5+e*2.5:48+(e-3)*2.6;F(t,e<3?-10.45-e*.55:-t*.308-3.56,e%3?-1.3:1.9,.92+e%4*.047,[0x994235,4608611,2507098,5322838,3298378][e%5],e%2?9912369:0xacc9c8,[0xf94227,0xfcaf36,1417150][e%3],e<3?.37:.75)}g=P.length;for(let e of[{x:-3.05,z:-2.56,yaw:.41,coat:8664873,accent:0xe8ad56,height:.99,gear:`cap`},{x:-3.36,z:-3.68,yaw:.36,coat:2909292,accent:0xb55c40,height:1.06,gear:`pack`},{x:3.04,z:-2.34,yaw:-.63,coat:3494520,accent:0xd0b992,height:1.01,gear:`pack`}]){let t={...e,x:J+e.x,z:Y+e.z};F(t.x,t.z,t.yaw,e.height,e.coat,e.accent,0,0,t)}it.forEach((e,t)=>F(J-e,Y-at,0,1,ot[t],st[t],0,0,void 0,t))}n||I(),h=!n;for(let e of n??et){let{x:t,z:n,yaw:r,height:i,coat:a,accent:o,gear:s}=e;F(t,n,r,i,a,o,s===`umbrella`?o:0,0,e)}let L=-1,R=new m;function ne(e,t,n){let r=n?.position??new m(0,1.62,12);n&&f.setFromProjectionMatrix(p.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let a=!n||f.intersectsBox(l),o=Math.hypot(r.x-R.x,r.z-R.z);N=L<0||e<L||o>1?1/0:Math.max(1.75*(e-L),o),R.copy(r),L=e;for(let n of P)n(e,t,r);i.updateMatrixWorld();for(let e of _)e(a)}return ne(0,0),ne}var mt=e((()=>{tt(),ct(),We(),T(),ft(),Ze()}));export{_e as A,Ce as C,ke as D,De as E,R as F,se as I,M as L,ce as M,ue as N,ve as O,H as P,te as R,we as S,Oe as T,K as _,it as a,Ee as b,Ke as c,X as d,We as f,ze as g,He as h,ct as i,de as j,ge as k,Ue as l,Y as m,mt as n,$ as o,J as p,nt as r,Ze as s,pt as t,Ve as u,Se as v,Te as w,Ae as x,ye as y};