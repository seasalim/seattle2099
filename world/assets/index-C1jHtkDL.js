const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/journey-CenxK2tM.js","assets/rolldown-runtime-XkEPn9q7.js","assets/three-C7MuTKpE.js","assets/signal-DyhOYPdo.js","assets/noise-CiWhWWSK.js","assets/noise-sZ3VS8XX.css","assets/entrance-O9NkWdBu.js","assets/journey-ChaTXjgZ.css","assets/air-BJDjjtlV.js","assets/search-85w_0uuN.js","assets/air-routes-Drj1Qqk_.js","assets/night-lens-D1QiDBVm.js"])))=>i.map(i=>d[i]);
import{n as e,t}from"./rolldown-runtime-XkEPn9q7.js";import{c as n,i as r,l as i,n as a,o,s,t as c}from"./noise-CiWhWWSK.js";import{Et as l,Ft as u,Gt as d,I as f,Lt as p,Rt as m,T as h,V as g,Yt as _,_ as v,c as y,ct as b,lt as x,mt as S,n as C,nn as w,r as T,ut as E,wt as D,zt as O}from"./three-C7MuTKpE.js";var k,A=e((()=>{k=`/world/assets/market-y5UFJTdM.webp`})),j,M=e((()=>{j=`/world/assets/market-CryjDzsp.png`})),N,P=e((()=>{N=`uniform sampler2D city;
uniform sampler2D grain;
uniform float spacing;
uniform float depth;
varying vec3 point;

// Align the Needle and the market clock with the two sides of the terrace.
// Compress the lower edge of the plate so its original pavement stays out of view.
vec2 panorama(vec3 ray) {
  float a = atan(ray.x, -ray.z);
  float u = 1006. / 1774. + (a + .68 * sin(a)) / 6.283185;
  float el = asin(clamp(ray.y, -1., 1.));
  float v = el > 0. ? .52 * tanh(1.06 * el) : .09 * (exp(6. * el) - 1.);
  return vec2(u, .487 + v);
}

void main() {
  vec3 view = normalize(point - cameraPosition);
  #ifdef DECK
    vec2 p = point.xz;
    float grit = texture2D(grain, p * .88).r;
    float water = texture2D(grain, p * .013).r;
    float ripple = texture2D(grain, p * vec2(.12, .63)).r - .5;
    float wet = smoothstep(.26, .76, water + .3 * (grit - .5));
    vec2 uv = panorama(vec3(view.x, -.4 * view.y, view.z));
    uv.y -= .065;
    uv += vec2(.012, .095) * (ripple + .34 * (grit - .5)) * (1.25 - wet * .8);
    vec3 reflection = texture2D(city, uv, -1.5).rgb;
    vec3 color = vec3(.003, .009, .014) * (.45 + grit);
    color += reflection * (.09 + .6 * wet) * (.95 + view.y * .76);

    // Pools of light and elongated highlights below the lamps on both rails.
    vec2 lamp = vec2(mod(p.x, spacing) - spacing * .5, min(p.y, depth - p.y) - .2);
    float pool = exp(-2.8 * length(lamp));
    float line = lamp.x - lamp.y * view.x / max(.2, abs(view.z)) + .16 * ripple;
    float streak = exp(-12. * abs(line) - 1.5 * abs(lamp.y));
    color += vec3(1., .43, .105) * (pool * .55 + streak * wet) * (.24 + grit * 1.4);
    vec2 seam = abs(fract(p / vec2(1.5, 1.) + .5) - .5);
    color *= .15 + .85 * smoothstep(.001, .005, min(seam.x, seam.y));
    color *= smoothstep(.08, .28, min(p.y, depth - p.y));
    gl_FragColor = vec4(color, 1.);
  #else
    gl_FragColor = vec4(texture2D(city, panorama(view)).rgb, 1.);
  #endif
  #include <colorspace_fragment>
}
`}));async function F(e,t){let n=new m,r=t||e.capabilities.maxTextureSize<7096,i=await new _().loadAsync(r?j:k);i.colorSpace=p,i.wrapS=u;let o={city:{value:i},grain:{value:a()},spacing:{value:6},depth:{value:6}},s=new x(new d(65,32,16),new O({uniforms:o,vertexShader:L,fragmentShader:N,side:1})),c=new x(new l(24,6),new O({uniforms:o,vertexShader:L,fragmentShader:N,defines:{DECK:1}}));return c.rotation.x=-Math.PI/2,c.position.z=3,n.add(s,c),I(n),n}function I(e){let t=new f(0xb2eeff,3744040,1.15),n=new h(0xff9675,2.1);n.position.set(1,2,-2),e.add(t,n);let r=2506056,i=7376037,a=[];function o(e,t,n,r,i,o,s){a.push({matrix:new b().makeScale(r,i,o).setPosition(e,t,n),color:new v(s)})}let s=[];for(let e of[0,6]){let t=e===0?.2:-.2;o(0,.075,e,24,.15,.22,r),o(0,.16,e,24,.02,.23,i),o(0,1.06,e,24,.055,.085,r),o(0,1.09,e,24,.009,.09,i);for(let t of[.38,.59,.8])o(0,t,e,24,.012,.012,i);for(let n=-12;n<=12;n+=1.5){if(o(n,.57,e,.055,.96,.075,r),o(n,.22,e,.11,.1,.11,i),Math.abs(n%6)!==3)continue;let a=e+t;s.push(new w(n,.49,a)),o(n,.17,a,.24,.34,.24,r),o(n,.13,a,.25,.018,.25,i),o(n,.32,a,.25,.018,.25,i),o(n,.05,a,.32,.1,.3,i),o(n,.355,a,.25,.03,.26,i),o(n,.65,a,.26,.05,.26,r),o(n,.68,a,.27,.012,.27,i),o(n,.7,a,.22,.03,.22,r);for(let e of[.405,.58])o(n,e,a,.2,.012,.22,r);for(let e of[-.1,.1])o(n+e,.5,a,.03,.27,.23,r)}}for(let e of[-12,12]){o(e,.08,3,.22,.16,6,r),o(e,1.06,3,.085,.06,6,r);for(let t of[.38,.59,.8])o(e,t,3,.012,.012,6,i);for(let t of[1.5,3,4.5])o(e,.57,t,.055,.96,.075,r)}let c=new y,u=new g(c,new S({roughness:.4}),a.length);a.forEach(({matrix:e,color:t},n)=>{u.setMatrixAt(n,e),u.setColorAt(n,t)});let d=new g(c,new E({color:0xffe7a7}),s.length);s.forEach((e,t)=>d.setMatrixAt(t,new b().makeScale(.17,.26,.2).setPosition(e)));let p=new g(new l(1.8,1.8),new O({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 offset;
      void main() {
        offset = position.xy;
        vec4 center = modelViewMatrix * instanceMatrix[3];
        gl_Position = projectionMatrix * (center + vec4(offset, .19, 0.));
      }`,fragmentShader:`
      varying vec2 offset;
      void main() {
        float d = length(offset * vec2(1., .84));
        gl_FragColor = vec4(1., .48, .12, .73 * exp(-6. * d));
      }`}),s.length);s.forEach((e,t)=>p.setMatrixAt(t,new b().setPosition(e))),e.add(u,d,p)}var L,R=e((()=>{c(),T(),A(),M(),P(),L=`
  varying vec3 point;
  void main() {
    point = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.);
  }
`})),z,B,V,H,U,W,G,K=e((()=>{z=`modulepreload`,B=function(e){return`/world/`+e},V={},H={},U=function(e){return e.pathname.endsWith(`.css`)},W=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},G=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=B(t,n);let r=s(t),i=U(r);return W(V,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?H[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:z,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete H[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(H[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})}}));t((()=>{r(),T(),i(),R(),K();var e=document.querySelector(`#scene`),t=document.querySelector(`#status`),a=document.querySelector(`#report`),c=document.querySelector(`#stats`),l=document.querySelector(`#exit`),u=navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse), (hover: none)`).matches;document.body.classList.toggle(`touch`,u);async function d(){let r=new URLSearchParams(location.search),i=r.has(`center`),d=r.has(`westlake`),f=r.has(`hill`),p=r.has(`pier`)||f,m=r.has(`alley`)&&!p,h=r.has(`street`)||r.has(`arcade`)||r.has(`bakery`)||r.has(`taxi`)||m;i?(document.title=`Seattle Center · Seattle 2099`,t.textContent=`Loading Seattle Center…`,e.setAttribute(`aria-label`,r.has(`glasshouse`)?`Walk through the Glasshouse doors. Light the glass beside the brass dial and return through the same doors.`:r.has(`mopop`)?`Enter MoPOP. Mix drums, bass and guitar at the desk below the monorail windows.`:`Walk south to the Space Needle, west to the Glasshouse or east along the pink lights to MoPOP.`)):d?(document.title=`Westlake Plaza · Seattle 2099`,t.textContent=`Loading Westlake…`,e.setAttribute(`aria-label`,`Cross Pine Street to check departures below the monorail. Walk west for Pike Place.`)):f?(document.title=`Pike Hillclimb · Seattle 2099`,t.textContent=`Loading Pike Hillclimb…`,e.setAttribute(`aria-label`,`Walk downhill to the Great Wheel or turn back for Post Alley.`)):p?(document.title=`Pier 57 · Seattle 2099`,t.textContent=`Loading Pier 57…`,e.setAttribute(`aria-label`,`Walk along the waterfront toward the Great Wheel and board a gondola.`),document.querySelector(`h1`).textContent=`Pier 57`):m?(document.title=`Post Alley · Seattle 2099`,t.textContent=`Loading Post Alley…`,e.setAttribute(`aria-label`,`Walk down the ramp and turn left toward the Gum Wall and Market Theatre. Turn back to reach the market clock.`),document.querySelector(`h1`).textContent=`Post Alley`):h&&(document.title=`Pike Place After Dark · Seattle 2099`,t.textContent=`Loading Pike Place…`,e.setAttribute(`aria-label`,r.has(`taxi`)?o:r.has(`bakery`)?`Walk up to the Seattle Moon Pastry counter to buy a hom bow.`:`Visit the fish market and bronze pig under the clock. Explore the shops and side streets along the Main Arcade.`),document.querySelector(`h1`).textContent=`Pike Place After Dark`,document.querySelector(`.place p`).textContent=`PIKE PLACE FISH`);let g=i||d||p||h,_=g&&!r.get(`omit`)?.split(`,`).includes(`lens`),v=!u||!_,y=new C({canvas:e,antialias:v,depth:v});y.info.autoReset=!1;let x=new D(68,1,.04,g?650:100),S=!1,w=!1,T=!1,E=0,O=0,k=0;function A(){T=g,j()}function j(){!S||w||document.hidden||(w=!0,requestAnimationFrame(J))}let M=g?await(await G(async()=>{let{journey:e}=await import(`./journey-CenxK2tM.js`);return{journey:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]))).journey(i?`center`:d?`westlake`:f?`hill`:p?`pier`:m?`alley`:`street`,u,A,x,y):void 0,N=M?void 0:await F(y,Math.max(screen.width,screen.height)<960),P=M&&_&&!r.get(`omit`)?.split(`,`).includes(`weather`)?(await G(async()=>{let{atmosphere:e}=await import(`./air-BJDjjtlV.js`);return{atmosphere:e}},__vite__mapDeps([8,1,2,9,10,6]))).atmosphere(M.air,u):void 0,I=_?(await G(async()=>{let{nightLens:e}=await import(`./night-lens-D1QiDBVm.js`).then(e=>(e.t(),e.r));return{nightLens:e}},__vite__mapDeps([11,1,2]))).nightLens(y,u,P):void 0,L=M?.route??{startZ:4.2,pitch:.045,xLimit:11.5,minZ:.7,maxZ:5.3},R=n(e,x,A,L,M?.reset),z=new b,B=!0,V=!1,H=0,U=0;function W(e){u&&M&&!V&&(E?(H+=Math.min(250,e-E),U++,H<1800||(U*1e3/H<26&&(V=!0,document.body.classList.add(`compact`),O=0),H=U=0)):H=U=0)}function K(){return Math.min(96,Math.max(M?.wide?84:68,74/Math.sqrt(x.aspect/1.6)))}function q(){B=!0,H=U=O=0;let t=e.clientWidth,n=e.clientHeight;if(!S||!u||!M){let e=u?21e5:42e5;y.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(e/(t*n)))),y.setSize(t,n,!1),S=!0}x.aspect=t/n,x.fov=K(),x.updateProjectionMatrix(),A()}q(),window.addEventListener(`resize`,q),document.addEventListener(`visibilitychange`,()=>{E=O=0,A()}),s(c,()=>{a.hidden=!a.hidden,c.setAttribute(`aria-pressed`,String(!a.hidden)),a.textContent=`Measuring…`,O=0,A()}),e.addEventListener(`webglcontextrestored`,q);function J(n){w=!1;let r=T;T=!1,W(n);let i=E?Math.min(.1,(n-E)/1e3):0,o=R(i);E=n,y.info.reset();let s=M?.update(x,i),c=K();if(x.fov!==c&&(x.fov=c,x.updateProjectionMatrix(),B=!0),M&&(M.reflect(y,x,B||!z.equals(x.matrixWorld)),z.copy(x.matrixWorld),B=!1),I&&M?I(M.scene,x,V):y.render(M?.scene??N,x),t.hidden||(t.hidden=!0,l.hidden=!!M),!a.hidden&&!document.body.classList.contains(`clean`)){if(O?k++:(O=n,k=0),n-O>=750){let t=Math.round(k*1e3/(n-O)),{calls:r,triangles:i}=y.info.render;a.textContent=[t+` FPS   `+e.width+` × `+e.height,r+` draws   `+i+` triangles`,`X `+x.position.x.toFixed(2)+`   Z `+x.position.z.toFixed(2)+` m`,y.info.memory.geometries+` geometries   `+y.info.memory.textures+` textures`].join(`
`),O=0}j()}else o||s||r?j():E=O=0}}d().catch(e=>{console.error(e),t.textContent=`The scene could not load. Check WebGL 2 support and reload.`})}))();export{K as n,G as t};