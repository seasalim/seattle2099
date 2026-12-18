import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{n as t,t as n}from"./noise-9lf8yUU9.js";import{Rt as r,Wt as i,l as a,lt as o,r as s,u as c}from"./three-BBSJ8Kjo.js";import{nt as l,rt as u}from"./signal-CqLvm_xp.js";function d(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,l=new c;l.morphTargetsRelative=s;let u=0;for(let c=0;c<e.length;++c){let d=e[c],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+c+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+c+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+c+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+c+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+c+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+c+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+c+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+c+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,e,c),u+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}l.setIndex(n)}for(let e in a){let t=f(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;l.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=f(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;l.morphAttributes[e].push(r)}}}return l}function f(e){let t,n,r,i=-1,o=0;for(let a=0;a<e.length;++a){let s=e[a];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=s.count*n}let s=new t(o),c=new a(s,n,r),l=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=l/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);c.setComponent(t+e,i,n)}}else s.set(r.array,l);l+=r.count*n}return i!==void 0&&(c.gpuType=i),c}function p(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var m=e((()=>{s()})),h,g=e((()=>{h=`uniform sampler2D grain;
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
`}));function _(e,n){let a=new o(new i(1,32,16),new r({uniforms:{seconds:n,grain:{value:t()}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 fromEye;
      void main(){
        fromEye=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:h}));a.frustumCulled=!1,a.name=`Storm ceiling`,a.renderOrder=20,e.add(a)}function v(e,t,n=!1){return new r({uniforms:{seconds:t,campus:{value:+!!n},mist:{value:+!!e.fog}},vertexShader:`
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
        if (normal.y>.5)
          size.y=length(instanceMatrix[2].xyz);
        else if (instanceColor.r>.05 && instanceColor.r<.2)
          size.x=1.5707963*(length(instanceMatrix[0].xyz)+length(instanceMatrix[2].xyz));
        meters=uv*size;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:u})}var y=e((()=>{s(),n(),g(),l()}));function b(e,t,n,r,i){let a=i*19%1<.5,o=i*13%1<.5?-1:1,s=.5;function c(n,i,s,c,l,u=0,d=0){let f=(n+i)/2;a?e(f,c*t,i-n,s*r,l,d*t,o*u*r):e(f,s*t,i-n,c*r,l,o*u*t,d*r)}let l=n;if(l<20||l<44&&i<.78){let e=l-4.12;c(0,e,.97,.97,0),c(e,e+.48,1,1,s),c(e+.48,l-1.14,.39,.73,0,-.12),c(l-1.14,l-.92,.43,.76,s,-.12),c(e+.48,l-2.55,.17,.44,s,.27,.13);for(let e of[.04,.23])c(l-2.55,l,.047,.048,s,.27,e)}else if(i<.31){let e=l*(.56+i*.43);c(0,e,1,1,0),c(e,.82*l,.79,.84,0),c(l*.82,l-4,.54,.69,0),c(l-4,l-3.46,.56,.71,1),c(l-3.46,l,.39,.44,s);for(let e of[-.23,.23])c(l-3.46,l-1.15,.047,.54,s,e)}else if(i<.52){let e=l*.24,t=l*(.55+i*.31);c(0,e,1,1,0),c(e,l-2.26,.57,.86,0,-.19,.04),c(e,t,.32,.65,0,.319,-.13),c(e,t-1.2,.07,.38,0,.127),c(t,t+.32,.33,.67,1,.319,-.13),c(l-2.26,l,.32,.51,s,-.19,.04),c(l-2.26,l-1.14,.12,.31,s,-.41,-.12)}else{let e=l*(.48+.29*i),t=i>.66?.67:.9,n=(1-t)*.42;c(0,e,1,1,0),c(e,e+1.85,.68,.68,0,.085),c(e+1.85,e+2.08,.97,.89,1),c(e+2.08,l-2.4,t,.85,0,n),c(l-2.4,l,.32,.59,s,n+.11);for(let e of[-.2,.16])c(l-2.4,l-1.24,.15,.2,s,n-.19,e)}}var x=e((()=>{}));export{v as a,p as c,_ as i,b as n,m as o,y as r,d as s,x as t};