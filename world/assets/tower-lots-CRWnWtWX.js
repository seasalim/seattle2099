import{n as e}from"./rolldown-runtime-B8xr6ykz.js";import{i as t,r as n}from"./index-DMT08buP.js";import{B as r,Lt as i,Tt as a,Ut as o,_ as s,ct as c,l,r as u,st as d,u as f}from"./three-BftFOo3i.js";var p,m=e((()=>{u(),p=class{lamps=[];add(e,t,n,r,i,a=1){this.lamps.push([e,t,n,r,i,a])}attach(e){let t=new i({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `}),n=new r(new a(2,2),t,this.lamps.length),o=new d,c=new s;this.lamps.forEach(([e,t,r,i,a,s],l)=>{n.setMatrixAt(l,o.makeScale(a*s,a,1).setPosition(e,t,r)),n.setColorAt(l,c.setHex(i))}),e.add(n)}}}));function h(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new f;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new l(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function _(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var v=e((()=>{u()})),y,b=e((()=>{y=`uniform sampler2D grain;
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
`})),x,S=e((()=>{x=`// Shared by the districts, the air corridors and the view from the Needle.
// All dimensions are in metres unless expressed as fractions of a bay.
float hash(vec2 p) {
  vec3 v = fract(p.xyx*vec3(.1031,.103,.0973));
  v += dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}

// Estimate coverage of a thin strip instead of widening it in the distance.
float stripCoverage(float d, float radius, float pixel) {
  return clamp((radius-abs(d))/pixel+.5,0.,min(1.,2.*radius/pixel));
}

vec3 roofFinish(vec2 p, vec2 span, vec2 pixel, float seed, vec3 accent, bool roundPlan) {
  vec2 edge = min(p,span-p);
  float rim = min(edge.x,edge.y);
  if (roundPlan) rim = (.5-length(p/span-.5))*min(span.x,span.y);
  float width = max(pixel.x,pixel.y);
  float visible = 1.-smoothstep(.32,1.8,width);
  // Tar seams, patches of wet zinc and a clear path behind the parapet.
  vec2 sheet = p/vec2(1.35,5.2);
  float patchTone = hash(floor(sheet)+seed*114.);
  vec3 color = mix(vec3(.006,.015,.023),vec3(.023,.05,.067),seed);
  color *= .78+visible*(.48*patchTone-.2*stripCoverage(fract(sheet.x)-.5,.022,pixel.x/1.35));
  color += vec3(.046,.07,.079)*stripCoverage(rim-.47,.09,width);
  color += accent*(.083*exp(-2.*max(rim,0.)));
  if (width<1.8 && min(span.x,span.y)>8.) {
    vec2 hatch = abs(p-span*vec2(.33+.3*seed,.27));
    float frame = max(hatch.x-2.3,hatch.y-1.1);
    float vent = stripCoverage(fract(p.x/.46)-.5,.28,pixel.x/.46);
    color *= 1.-.76*visible*vent*(1.-smoothstep(-.2,.08,frame));
    color += vec3(.066,.088,.094)*visible*stripCoverage(frame,.08,width);
  }
  return color;
}

vec3 plantRoom(vec2 p, vec2 span, vec2 pixel, float seed, vec3 base) {
  float width=max(pixel.x,pixel.y);
  if (width>.8 || min(span.x,span.y)<.48) return base;
  float seam = stripCoverage(fract(p.x/1.6)-.5,.026,pixel.x/1.6);
  float vent = stripCoverage(fract(p.y/.24)-.5,.23,pixel.y/.24);
  float cap = stripCoverage(span.y-p.y-.09,.072,pixel.y);
  float stain = hash(vec2(floor(p.x*2.5),seed*67.));
  float ventPanel = step(1.2,span.y)*step(2.2,span.x);
  vec3 finish = base*(.84+.65*stain-.41*seam-.64*vent*ventPanel);
  finish += vec3(.059,.073,.077)*cap;
  return mix(finish,base,smoothstep(.19,.8,width));
}

vec3 facade(vec3 point, vec3 normal, vec3 gaze, vec2 p, vec2 span, vec2 pixel,
            float seed, bool curved, vec3 accent, vec3 base) {
  float edge = min(p.x,span.x-p.x);
  float top = span.y-p.y;
  // Keep the old brick stock down by the piers and below the newer towers.
  // Short glazed spans high off the street are the enclosed footbridges.
  bool brick = !curved && span.y>6. && span.y<42. && point.y+top<47. && seed>.16 && seed<.54;
  bool bronze = !brick && !curved && span.y>5. && seed<.31;
  bool flats = !brick && !curved && span.y>5. && seed>.66;
  vec2 bay = brick ? vec2(3.18,4.08) : bronze ? vec2(1.87,3.62) :
             flats ? vec2(3.24,3.02) : vec2(1.44+.27*seed,3.77);
  vec2 count = max(vec2(1.),floor(span/bay+.5));
  vec2 pitch = span/count;
  vec2 cell = p/pitch;
  vec2 tile = floor(cell);
  vec2 uv = fract(cell)-.5;
  vec2 d = abs(uv);
  vec2 aa = pixel/pitch;
  float footprint = max(aa.x,aa.y);
  float resolve = 1.-smoothstep(.24,.92,footprint);
  float detail = 1.-smoothstep(.053,.23,footprint);
  float width = max(pixel.x,pixel.y);

  vec3 color = base;
  if (brick) color += mix(vec3(.135,.035,.014),vec3(.139,.094,.064),smoothstep(.29,.5,seed));
  else if (bronze) color += vec3(.048,.026,.013);
  else if (flats) color += vec3(.021,.021,.024);
  else color += vec3(.002,.018,.032);

  // Occluded and sub-pixel rooms merge into a low, continuous glow.
  if (resolve>0.) {
    float room = hash(tile+seed*141.);
    float suite = hash(floor(tile/vec2(flats?1.:3.,1.))+seed*82.);
    float occupancy = smoothstep(.526,.815,.71*suite+.29*room);
    if(span.y<31.) occupancy=max(.075,smoothstep(.43,.81,.57*suite+.43*room));
    float warm = flats ? .83 : brick ? .74 : bronze ? .6 : .36;
    vec3 lamp = mix(vec3(.24,.64,.84),vec3(1.,.53,.19),step(1.-warm,hash(tile+seed*39.)));
    vec2 extent = bronze ? vec2(.279,.323) : flats ? vec2(.353,.309) : vec2(.462,.354);
    vec2 cut = 1.-smoothstep(extent-.53*aa,extent+.53*aa,d);
    float window = cut.x*cut.y;
    float sash = 1.;
    vec3 wall = color;
    if (brick) {
      // Deep paired jambs and a continuous round head, as at the Metropole.
      vec2 q = uv*pitch;
      float radius = min(.347*pitch.x,.32*pitch.y);
      float arch = max(length(vec2(q.x,max(q.y-.19,0.)))-radius,-q.y-.32*pitch.y);
      window = 1.-smoothstep(-.54*width,.54*width,arch);
      wall *= .68+.32*smoothstep(.015,.18,abs(arch));
      wall += vec3(.094,.044,.018)*stripCoverage(arch-.16,.062,width);
      wall += vec3(.071,.052,.036)*stripCoverage(q.y+.35*pitch.y,.09,pixel.y);
      sash -= .72*stripCoverage(q.y-.19,.051,pixel.y);
      if (width<.24) {
        vec2 course = p/vec2(.275,.104);
        course.x += .5*mod(floor(course.y),2.);
        float wear = hash(floor(course)+seed*69.);
        vec2 joint=abs(fract(course)-.5);
        float grout=max(stripCoverage(joint.x-.5,.023,pixel.x/.275),stripCoverage(joint.y-.5,.053,pixel.y/.104));
        float rain=hash(vec2(floor(p.x*8.),seed*9.));
        wall *= 1.+((wear-.5)*.61+(rain-.5)*.25)*(1.-smoothstep(.06,.24,width));
        wall += vec3(.093,.082,.065)*grout*(1.-smoothstep(.028,.134,width));
      }
    } else if (bronze) {
      // Warm fluted piers, with progressively shorter lamps at the setbacks.
      float flute = stripCoverage(d.x-.396,.048,aa.x);
      float height = 3.+2.3*min(5.,floor(edge/pitch.x));
      wall += vec3(.069,.034,.012)*flute;
      wall += vec3(.57,.22,.055)*flute*(1.-smoothstep(height-2.,height,top));
    } else if (flats) {
      float sill = stripCoverage(uv.y+.313,.032,aa.y);
      wall += vec3(.055,.068,.080)*sill;
      wall *= 1.-.46*stripCoverage(d.x-.452,.048,aa.x);
      sash -= .67*stripCoverage(uv.x-.12,.017,aa.x);
    } else {
      // Curtain wall. Group the glass into bays between deeper structural fins.
      float spine = stripCoverage(fract(cell.x*.25)-.5,.024,aa.x*.25);
      wall *= 1.-.63*spine;
      wall += vec3(.036,.092,.121)*stripCoverage(uv.y+.382,.022,aa.y);
      if (count.y>13. && mod(tile.y,10.)<1.) {
        occupancy *= .07;
        wall += vec3(.014,.017,.019);
      }
    }

    vec3 reflected = reflect(gaze,normal);
    float grazing = 1.-abs(dot(gaze,normal));
    float sky = .5+.5*cos(17.*reflected.x+7.*reflected.z+seed*23.+point.y*.018);
    vec3 glass = vec3(.003,.013,.024)+vec3(.019,.092,.126)*sky*sky*(.29+.71*grazing);
    if(detail>0. && !curved){
      float reflection=sin(9.*reflected.x+12.*reflected.z+seed*26.+point.y*.05);
      float reflectedSign=exp(-abs(reflection)*6.)*smoothstep(.22,.62,grazing);
      glass+=accent*reflectedSign*(.049+.1*sky);
      float seal=stripCoverage(d.y-.3,.009,aa.y);
      glass+=vec3(.025,.043,.055)*seal;
    }
    float lit = (.31+.61*room)*sash;
    if (detail>0.) {
      vec2 inset = uv+vec2(dot(gaze,vec3(normal.z,0.,-normal.x)),gaze.y)*vec2(.63,.82)/pitch;
      float jamb = smoothstep(.29,.4,abs(inset.x));
      float shade = smoothstep(.34-.45*room,.37-.45*room,uv.y)*step(.56,suite);
      if (flats) {
        float slat = stripCoverage(fract(18.*uv.y)-.5,.13,18.*aa.y);
        shade *= 1.-.44*slat*(1.-smoothstep(.012,.046,aa.y));
      }
      float ceiling = stripCoverage(inset.y-.17,.017,aa.y);
      float rail = stripCoverage(uv.x,.037/pitch.x,aa.x);
      float desk = 1.-smoothstep(-.17,-.085,inset.y);
      float curtain = flats ? smoothstep(.09+.21*room,.16+.21*room,abs(inset.x)) : 0.;
      lit *= 1.-detail*(.43*jamb+.26*desk+.25*curtain);
      lit *= 1.-detail*(.63*shade+.32*rail);
      lit += .26*ceiling*detail*(1.-shade);
      // Some rooms have a reading light or monitor and some are dark.
      // Move the inner silhouette against the frame as the train passes.
      if(footprint<.052 && room>.51) {
        vec2 lampPoint=inset-vec2(.242*sin(46.*room),-.079);
        vec2 size=room>.78?vec2(.066,.121):vec2(.129,.06);
        float nearDesk=1.-smoothstep(.99,1.26,max(abs(lampPoint.x/size.x),abs(lampPoint.y/size.y)));
        vec3 bulb=room>.78?vec3(.83,.41,.123):vec3(.026,.174,.246);
        glass+=bulb*nearDesk*(1.-shade)*(1.-smoothstep(.025,.052,footprint));
      }
      glass += vec3(.014,.018,.022)*shade*detail;
    }
    float transmission = brick ? .96 : bronze ? .86 : flats ? .82 : .54;
    glass += lamp*occupancy*lit*transmission;
    vec3 night = mix(wall,glass,window);
    color = mix(color+vec3(.026,.021,.017),night,resolve);
  } else color += vec3(.026,.021,.017);
  color += accent*(.52*exp(-3.3*top)+.077*exp(-.27*top));
  if (!brick && seed>.43)
    color += accent*(.09*exp(-edge*.91)+.27*stripCoverage(edge-.22,.12,pixel.x));
  return color;
}

#ifndef SUMMIT
varying vec3 world;
varying vec3 side;
varying vec2 meters;
varying vec2 size;
flat varying vec3 ink;
uniform float seconds;
uniform float mist;
uniform float campus;

void main(){
  vec3 ray = world-cameraPosition;
  float dist = length(ray);
  float alt = max(0.,ray.y/dist);
  float facing = .5+.5*dot(side,vec3(-.84,.28,.46));
  vec3 accent = mix(vec3(.04,.64,.75),vec3(.96,.23,.06),step(.69,ink.y));
  if(ink.y<.24) accent=vec3(.52,.26,.84);
  if(ink.y>.87) accent=vec3(1.,.59,.21);
  vec2 pixel = max(fwidth(meters),vec2(.002));
  vec3 color = vec3(.005,.014,.027)*(.35+1.25*facing);
  bool curved = ink.r>.05 && ink.r<.2;
  if (side.y>.75 && min(size.x,size.y)>2.) {
    color = roofFinish(meters,size,pixel,ink.b,accent,curved);
    if (ink.r>.75) {
      vec2 inset = min(meters,size-meters);
      color += accent*.42*stripCoverage(min(inset.x,inset.y),.24,max(pixel.x,pixel.y));
    }
  } else if (ink.r>.75) {
    color=accent*(.75+.25*sin(seconds*1.7+ink.b*30.));
  } else if (abs(side.y)<.5) {
    if (ink.r<.25)
      color = facade(world,side,ray/dist,meters,size,pixel,ink.b,curved,accent,color);
    else color = plantRoom(meters,size,pixel,ink.b,color);
  }
  float air=1.-exp(-dist*.0029);
  // Keep the depth cue behind the first row of buildings. At window
  // distance the visitor needs to see the brick, glass and occupied rooms.
  float low=exp(-max(world.y,0.)*.023)*smoothstep(6.,105.,dist);
  vec3 fog=mix(vec3(.003,.012,.029),vec3(.014,.175,.227),exp(-alt*2.8));
  if(campus>.5&&cameraPosition.y>45.)
    color=pow(max(vec3(0.),color),vec3(1.+.18*smoothstep(45.,148.,cameraPosition.y)));
  color=mix(color,fog,mist*(air*.88+low*.7*(1.-air*.88))*(1.-.85*campus*smoothstep(39.,150.,cameraPosition.y)));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
#endif
`}));function C(e,n){let r=new c(new o(1,32,16),new i({uniforms:{seconds:n,grain:{value:t()}},side:1,depthWrite:!1,vertexShader:`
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
        if (normal.y>.5)
          size.y=length(instanceMatrix[2].xyz);
        else if (instanceColor.r>.05 && instanceColor.r<.2)
          size.x=1.5707963*(length(instanceMatrix[0].xyz)+length(instanceMatrix[2].xyz));
        meters=uv*size;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:x})}var T=e((()=>{u(),n(),b(),S()}));function E(e,t,n,r,i){let a=i*19%1<.5,o=i*13%1<.5?-1:1,s=.5;function c(n,i,s,c,l,u=0,d=0){let f=(n+i)/2;a?e(f,c*t,i-n,s*r,l,d*t,o*u*r):e(f,s*t,i-n,c*r,l,o*u*t,d*r)}let l=n;if(l<20||l<44&&i<.78){let e=l-4.12;c(0,e,.97,.97,0),c(e,e+.48,1,1,s),c(e+.48,l-1.14,.39,.73,0,-.12),c(l-1.14,l-.92,.43,.76,s,-.12),c(e+.48,l-2.55,.17,.44,s,.27,.13);for(let e of[.04,.23])c(l-2.55,l,.047,.048,s,.27,e)}else if(i<.31){let e=l*(.56+i*.43);c(0,e,1,1,0),c(e,.82*l,.79,.84,0),c(l*.82,l-4,.54,.69,0),c(l-4,l-3.46,.56,.71,1),c(l-3.46,l,.39,.44,s);for(let e of[-.23,.23])c(l-3.46,l-1.15,.047,.54,s,e)}else if(i<.52){let e=l*.24,t=l*(.55+i*.31);c(0,e,1,1,0),c(e,l-2.26,.57,.86,0,-.19,.04),c(e,t,.32,.65,0,.319,-.13),c(e,t-1.2,.07,.38,0,.127),c(t,t+.32,.33,.67,1,.319,-.13),c(l-2.26,l,.32,.51,s,-.19,.04),c(l-2.26,l-1.14,.12,.31,s,-.41,-.12)}else{let e=l*(.48+.29*i),t=i>.66?.67:.9,n=(1-t)*.42;c(0,e,1,1,0),c(e,e+1.85,.68,.68,0,.085),c(e+1.85,e+2.08,.97,.89,1),c(e+2.08,l-2.4,t,.85,0,n),c(l-2.4,l,.32,.59,s,n+.11);for(let e of[-.2,.16])c(l-2.4,l-1.24,.15,.2,s,n-.19,e)}}var D=e((()=>{}));export{w as a,v as c,p as d,m as f,C as i,h as l,E as n,S as o,T as r,x as s,D as t,_ as u};