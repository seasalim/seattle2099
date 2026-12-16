import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{i as t,r as n}from"./index-BWvYA5Px.js";import{Ct as r,Ft as i,R as a,Vt as o,_ as s,at as c,l,ot as u,r as d,u as f}from"./three-DE54I65m.js";var p,m=e((()=>{d(),p=class{lamps=[];add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new i({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `}),n=new a(new r(2,2),t,this.lamps.length),o=new c,l=new s;this.lamps.forEach(([e,t,r,i,a,s],c)=>{n.setMatrixAt(c,o.makeScale(a*s,a,1).setPosition(e,t,r)),n.setColorAt(c,l.setHex(i))}),e.add(n)}}}));function h(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new f;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new l(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function _(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var v=e((()=>{d()})),y,b=e((()=>{y=`uniform sampler2D grain;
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
  // Above the roofs, the underside of the sky sphere would stretch
  // the cloud texture down to the ground. Backlight the distant shore.
  float high=smoothstep(7.,58.,cameraPosition.y);
  if (high>0. && d.y<.15) {
    vec2 bearing=normalize(d.xz);
    float ridge=clouds(bearing*vec2(5.6,7.3)+9.)*.105-.057;
    float depth=d.y+.046-ridge;
    vec3 rim=mix(vec3(.013,.043,.075),vec3(.036,.122,.162),smoothstep(-.016,.011,depth));
    float nearRidge=clouds(bearing*14.+7.)*.052-.098;
    rim=mix(vec3(.009,.029,.049),rim,smoothstep(-.015,.025,d.y-nearRidge));
    vec2 town=vec2(atan(d.z,d.x)*562.,d.y*393.);
    float city=texture2D(grain,(floor(town)+.5)/256.).r;
    float lights=exp(-abs(d.y+.095)*94.)*smoothstep(.66,.95,city);
    rim+=vec3(.62,.29,.098)*lights*(1.-smoothstep(.14,.67,length(fract(town)-.5)));
    rim+=vec3(.052,.021,.011)*exp(-abs(d.y+.091)*39.)*cloud;
    color=mix(color,rim,high*(1.-smoothstep(-.025,.145,d.y)));
  }
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`})),x,S=e((()=>{x=`varying vec3 world;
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
`}));function C(e,n){let r=new u(new o(1,32,16),new i({uniforms:{seconds:n,grain:{value:t()}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 fromEye;
      void main(){
        fromEye=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:y}));r.frustumCulled=!1,r.name=`Storm ceiling`,r.renderOrder=20,e.add(r)}function w(e,t,n=!1){return new i({uniforms:{seconds:t,campus:{value:+!!n},mist:{value:+!!e.fog}},vertexShader:`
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
      }`,fragmentShader:x})}var T=e((()=>{d(),n(),b(),S()}));export{h as a,m as c,v as i,C as n,_ as o,w as r,p as s,T as t};