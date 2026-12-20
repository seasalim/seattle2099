import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Gt as t,l as n,lt as r,r as i,u as a,zt as o}from"./three-wF71lUfW.js";import{_ as s,g as c}from"./lower-route-Bok8qn5L.js";import{H as l,U as u,W as d}from"./signal-DyI9QoSb.js";function f(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),o={},s={},c=e[0].morphTargetsRelative,l=new a;l.morphTargetsRelative=c;let u=0;for(let a=0;a<e.length;++a){let d=e[a],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. Make sure all geometries have the same number of attributes.`),null;if(c!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;s[t]===void 0&&(s[t]=[]),s[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,e,a),u+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}l.setIndex(n)}for(let e in o){let t=p(o[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;l.setAttribute(e,t)}for(let e in s){let t=s[e][0].length;if(t!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<s[e].length;++r)t.push(s[e][r][n]);let r=p(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;l.morphAttributes[e].push(r)}}}return l}function p(e){let t,r,i,a=-1,o=0;for(let n=0;n<e.length;++n){let s=e[n];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(r===void 0&&(r=s.itemSize),r!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(i===void 0&&(i=s.normalized),i!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(a===-1&&(a=s.gpuType),a!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=s.count*r}let s=new t(o),c=new n(s,r,i),l=0;for(let t=0;t<e.length;++t){let n=e[t];if(n.isInterleavedBufferAttribute){let e=l/r;for(let t=0,i=n.count;t<i;t++)for(let i=0;i<r;i++){let r=n.getComponent(t,i);c.setComponent(t+e,i,r)}}else s.set(n.array,l);l+=n.count*r}return a!==void 0&&(c.gpuType=a),c}function m(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var h=e((()=>{i()})),g,_=e((()=>{g=`uniform sampler2D grain;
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
  float pixel=570.*max(length(dFdx(d)),length(dFdy(d)));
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
    vec2 bearing=d.xz/max(length(d.xz),.0001);
    // Toward the water, the 3D Olympics and their harbor lights
    // already silhouette the far shore. Keep the backdrop in haze.
    float inland=smoothstep(-.62,.15,bearing.y);
    float ridge=clouds(bearing*vec2(5.6,7.3)+9.)*.105-.057;
    float nearRidge=clouds(bearing*14.+7.)*.060-.079;
    float height=clamp(cameraPosition.y,0.,260.);
    // Separate the distant range from wooded bluffs and shoreline.
    float highland=ridge+.018-height*.000063;
    float bluff=min(nearRidge-.00014*height,highland-.008);
    float water=-.047-height*.00041;
    float summit=smoothstep(-.005,.003,d.y-highland);
    vec3 rim=mix(mix(vec3(.030,.085,.119),vec3(.018,.060,.095),inland),vec3(.040,.116,.158),summit);
    float bank=smoothstep(-.002,.004,d.y-bluff);
    rim=mix(vec3(.008,.027,.044),rim,mix(1.,bank,inland));
    float sea=smoothstep(water-.026,water,d.y);
    rim*=.67+.33*sea;
    // Gaps between towns follow the headlands. The grid closes on
    // a full turn, so the street pattern meets across the view seam.
    float lit=texture2D(grain,(bearing*18.7+47.)/256.).r;
    float foot=(d.y-bluff)*28.;
    float district=smoothstep(.2,.73,lit+.135*sin(foot*4.+15.*ridge));
    float inset=clamp(.38+6.*ridge,.15,.77);
    float street=mix(bluff,water,inset);
    float width=max(.009,bluff-water);
    float slope=exp2(-abs(d.y-street)*1.55/width);
    float townMask=inland*sea*(1.-bank)*district*max(.15,slope);
    vec2 town=vec2(atan(d.z,d.x)*570.4113,(d.y-.28*nearRidge+.00031*height)*396.);
    float city=textureLod(grain,(floor(town)+.5)/256.,0.).r;
    float lights=smoothstep(.57,.94,city);
    float pin=1.-smoothstep(.10,.65,length(fract(town)-.5));
    vec3 glow=mix(vec3(.52,.32,.16),vec3(.62,.57,.38),smoothstep(.89,.99,city));
    // As individual lights shrink below a pixel, keep only the collective glow.
    float subpixel=smoothstep(.74,1.85,pixel);
    rim+=mix(glow*lights*pin,vec3(.046,.030,.014),subpixel)*townMask;
    rim+=vec3(.080,.032,.015)*exp2(-abs(d.y-street)*36.)*district*inland*(.39+.65*cloud);
    color=mix(color,rim,high*(1.-smoothstep(-.025,.145,d.y)));
  }
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`})),v,y=e((()=>{v=`varying vec3 world,side;
varying vec2 meters,size;
flat varying vec3 ink;
void main() {
  world=(instanceMatrix*vec4(position,1.)).xyz;
  ink=instanceColor;
  // Instances use rotation and scale without shear. Divide the columns
  // by squared scale for the inverse transpose, including oval drums.
  mat3 basis=mat3(instanceMatrix);
  vec3 squared=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
  side=normalize(basis*(normal/max(squared,vec3(1.e-8))));
  vec3 span=sqrt(squared);
  size=vec2(abs(normal.x)>.5?span.z:span.x,span.y);
  #ifdef ROUND
    bool curved=true;
  #elif defined(SUMMIT)
    bool curved=false;
  #else
    bool curved=ink.r>.05 && ink.r<.2;
  #endif
  if(abs(normal.y)>.5) size.y=span.z;
  // The U coordinate wraps around the whole cylinder. Use one length
  // for all its faces so the window columns meet through each turn.
  else if(curved) size.x=1.5707963*(span.x+span.z);
  meters=uv*size;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`}));function b(e,n){let i=new r(new t(1,32,16),new o({uniforms:{seconds:n,grain:{value:s()}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 fromEye;
      void main(){
        fromEye=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:g}));i.frustumCulled=!1,i.name=`Storm ceiling`,i.renderOrder=20,e.add(i)}function x(e,t,n=!1){return new o({uniforms:{...l(),seconds:t,campus:{value:+!!n},mist:{value:+!!e.fog}},vertexShader:v,fragmentShader:d})}var S=e((()=>{i(),c(),_(),u(),y()}));function C(e,t,n,r,i){let a=i*19%1<.5,o=i*13%1<.5?-1:1,s=.5;function c(n,i,s,c,l,u=0,d=0){let f=(n+i)/2;a?e(f,c*t,i-n,s*r,l,d*t,o*u*r):e(f,s*t,i-n,c*r,l,o*u*t,d*r)}let l=n;if(l<20||l<44&&i<.78){let e=l-4.12;c(0,e,.97,.97,0),c(e,e+.48,1,1,s),c(e+.48,l-1.14,.39,.73,0,-.12),c(l-1.14,l-.92,.43,.76,s,-.12),c(e+.48,l-2.55,.17,.44,s,.27,.13);for(let e of[.04,.23])c(l-2.55,l,.047,.048,s,.27,e)}else if(i<.31){let e=l*(.56+i*.43);c(0,e,1,1,0),c(e,.82*l,.79,.84,0),c(l*.82,l-4,.54,.69,0),c(l-4,l-3.46,.56,.71,1),c(l-3.46,l,.39,.44,s);for(let e of[-.23,.23])c(l-3.46,l-1.15,.047,.54,s,e)}else if(i<.52){let e=l*.24,t=l*(.55+i*.31);c(0,e,1,1,0),c(e,l-2.26,.57,.86,0,-.19,.04),c(e,t,.32,.65,0,.319,-.13),c(e,t-1.2,.07,.38,0,.127),c(t,t+.32,.33,.67,1,.319,-.13),c(l-2.26,l,.32,.51,s,-.19,.04),c(l-2.26,l-1.14,.12,.31,s,-.41,-.12)}else{let e=l*(.48+.29*i),t=i>.66?.67:.9,n=(1-t)*.42;c(0,e,1,1,0),c(e,e+1.85,.68,.68,0,.085),c(e+1.85,e+2.08,.97,.89,1),c(e+2.08,l-2.4,t,.85,0,n),c(l-2.4,l,.32,.59,s,n+.11);for(let e of[-.2,.16])c(l-2.4,l-1.24,.15,.2,s,n-.19,e)}}var w=e((()=>{}));export{x as a,h as c,b as i,f as l,C as n,y as o,S as r,v as s,w as t,m as u};