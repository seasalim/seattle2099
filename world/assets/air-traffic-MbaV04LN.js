import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as t,D as n,Et as r,M as i,V as a,_ as o,bt as s,ct as c,in as l,r as u,u as d,ut as f,z as p}from"./three-DD_OUfAr.js";import{B as m,V as h}from"./sound-session-BN9s7Bde.js";function g(e){let t=new r;return t.setAttribute(`optic`,new p(new Float32Array(e),1)),t}function _(e){return new t({defines:e?{BEAM:1}:{},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2,vertexShader:`
    varying vec2 local;
    varying vec3 tint;
    #ifndef BEAM
      attribute float optic;
      varying float ring;
    #endif
    void main(){
      mat4 m = modelViewMatrix * instanceMatrix;
      vec4 p=m[3];
      local=position.xy;
      tint=instanceColor;
      #ifdef BEAM
        float f=.5-local.y;
        vec3 direction=m[1].xyz;
        vec2 perpendicular=vec2(-direction.y,direction.x);
        vec2 edge=perpendicular/max(.001,length(perpendicular));
        p.xyz+=direction*f;
        p.xy+=edge*local.x*length(m[0].xyz)*(.135+f);
      #else
        float size=length(m[0].xyz);
        ring=optic-1.;
        if(optic<.5) {
          p.xy+=local*vec2(1.,.66)*size;
        } else {
          // The first basis vector follows the lamp. Dim it as its
          // axis turns away, including from the passenger's own seat.
          float d=max(.001,length(p.xyz));
          float facing=dot(m[0].xyz,-p.xyz)/(d*size);
          float headOn=smoothstep(.42,.98,facing);
          float strength=smoothstep(-.12,.67,facing)*(.17+.83*headOn);
          strength*=smoothstep(.85,2.2,d)*(1.-smoothstep(60.,165.,d));
          if(strength<.002){ gl_Position=vec4(2.,2.,2.,1.);return; }
          tint*=strength;
          p.xyz*=1.-min(.035,.12/d);
          // Compact near the lens, still a few pixels wide at altitude.
          p.xy+=local*min(.83*d,size+min(d*.048,3.));
        }
      #endif
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    varying vec2 local;
    varying vec3 tint;
    #ifndef BEAM
      varying float ring;
      ${h}
    #endif
    void main(){
      #ifdef BEAM
        float glow = (1.-smoothstep(.02,.5,abs(local.x)))*pow(max(0.,.5+local.y),2.)*.3;
        gl_FragColor=vec4(tint,glow);
      #else
        float radius=length(local);
        if(ring<-.5){
          float glow = max(0.,1.-2.*radius);
          gl_FragColor=vec4(tint,glow*glow);
          return;
        }
        gl_FragColor=vec4(lensHalo(local,tint,ring),1.);
      #endif
    }`})}function v(e){let t=[[0,2.233,-.675,0xffb373,4.17,2,Math.PI/2],[0,.686,-2.48,0xffcb91,1.76,1,Math.PI/2]];for(let e of[-1,1])t.push([e*1.187,.657,-2.155,0xffd6a3,1.57,1,Math.PI/2-e*.104],[e*1.624,.555,-1.54,0xffa456,.89,1,e<0?Math.PI:0],[e*1.624,.555,1.54,0xff3018,.83,1,e<0?Math.PI:0],[e*.655,.821,2.435,0xff2419,1.15,1,-Math.PI/2]);let n=new a(g(t.map(e=>e[5])),_(!1),t.length);n.name=`Elliott Air · optics`,n.frustumCulled=!1;let r=new c,i=new o,s=new l;t.forEach(([e,t,a,o,c,l,u],d)=>{n.setMatrixAt(d,r.makeRotationY(u).scale(s.setScalar(c)).setPosition(e,t,a)),n.setColorAt(d,i.setHex(o).multiplyScalar(l===2?1.1:.78))}),e.add(n)}var y=e((()=>{u(),m()}));function b(){let e=[],t=[],n=(n,r,i,a,s)=>{let c=new o(s);for(let o of[n,r,i,i,a,n])e.push(o.x,o.y,o.z),t.push(c.r,c.g,c.b)};function r(e,t,r,i,a=0){let o=new l(0,0,a),s;for(let[a,c,u,d]of e){let e=[new l(a,c,-d),new l(a,c,d),new l(a,u,d*.82),new l(a,u,-d*.82)].map(e=>e.add(o));if(!s)n(e[0],e[1],e[2],e[3],r);else for(let a=0;a<4;a++){let o=(a+1)%4;n(s[a],s[o],e[o],e[a],[i,r,t,r][a])}s=e}s&&n(s[0],s[3],s[2],s[1],t)}function a(e,t,n,i,a,o,s){r([[e-i/2,t,t+a,o/2],[e+i/2,t,t+a,o/2]],s,s,s,n)}function s(){let n=new d;return n.setAttribute(`position`,new i(e,3)),n.setAttribute(`color`,new i(t,3)),n}function c(e,t){function r(n,r,i){let a=n*Math.PI/5;return new l(e+r*Math.cos(a),i,t+r*Math.sin(a))}for(let e=0;e<10;e++){let t=(t,i,a,o,s)=>n(r(e,t,i),r(e+1,t,i),r(e+1,a,o),r(e,a,o),s);t(.278,-.146,.277,-.31,e%3?2506320:5400438),t(.277,-.31,.237,-.392,793126),t(.237,-.392,.17,-.41,O),t(.17,-.41,.003,-.384,w)}}return{shell:r,strip:a,fan:c,finish:s}}function x(){let{shell:e,strip:t,fan:n,finish:r}=b(),i=594458,a=6387587,o=0xffe7c3;e([[-2.36,-.09,.16,.78],[-1.74,-.31,.21,.98],[-.88,-.328,.096,.945],[.84,-.328,.096,.945],[1.44,-.31,.16,.96],[2.38,-.15,.02,.69]],E,w,i),e([[-1.92,.092,.18,.832],[-.93,.092,.67,.76],[.46,.092,.65,.78],[1.75,.092,.16,.85]],2177613,T,w),t(-.71,.658,0,.55,.129,.228,i),t(.397,.636,0,.172,.073,1.174,a),t(.426,.691,0,.156,.087,.21,o);for(let e=0;e<4;e++)t(-1.739+e*.183,.256+e*.091,0,.118,.043,1.22,w);t(-2.33,-.083,0,.14,.112,1.55,k),t(-2.332,-.108,0,.15,.17,.468,i),t(2.352,-.136,0,.112,.147,1.31,w),t(2.384,-.092,0,.046,.088,.774,o),t(-.11,-.354,0,2.375,.07,1.15,w);for(let e=0;e<5;e++)t(-.951+e*.427,-.367,0,.074,.024,1.07,3425625);for(let r of[-1,1]){t(-.719,.682,r*.115,.416,.086,.019,D),t(.438,.698,r*.372,.12,.039,.209,O),t(-.442,.144,r*.715,.113,.485,.114,w),t(-.143,.591,r*.673,1.26,.074,.089,E),t(-.021,-.107,r*.917,1.697,.239,.063,E),t(-.021,-.054,r*.95,1.534,.055,.026,w),t(-.2,-.34,r*.669,2.35,.026,.051,O),t(-.29,-.398,r*.527,2.612,.106,.114,i),t(-.29,-.403,r*.527,2.373,.032,.087,a),e([[-2.263,.023,.397,.036],[-2.087,.01,.349,.061],[-1.69,.015,.118,.085]],E,w,i,r*.823);for(let a of[-1.59,1.38]){let o=r*.88;e([[a-.617,-.224,.049,.164],[a,-.294,.126,.26],[a+.617,-.258,-.019,.158]],E,2572113,w,o),n(a,o),t(a,-.123,r*1.106,.526,.075,.043,i),t(a,-.088,r*1.13,.314,.039,.015,a>0?D:k)}e([[1.641,-.23,.075,.165],[2.21,-.219,.049,.19],[2.39,-.138,.01,.115]],a,w,i,r*.705),t(2.38,-.118,r*.67,.063,.113,.139,o)}return r()}function S(){let{shell:e,strip:t,finish:n}=b(),r=2856837,i=0xc3dfe1;e([[-5.1,-.15,.1,1],[-4,-.61,.19,1.48],[3,-.57,.15,1.5],[5.3,-.12,.02,.83]],i,r,w),e([[-4.5,.12,.23,1.19],[-3.64,.12,1.01,1.31],[2.8,.12,.98,1.28],[4.79,.11,.2,.77]],i,T,w),e([[-2.6,.96,1.1,.93],[-1.94,.96,1.47,.92],[1.61,.96,1.48,.88],[2.55,.96,1.02,.79]],r,T,w),t(-1.78,1.41,0,.08,.63,.08,i),t(-1.78,2,0,.16,.1,.16,k);for(let n of[-1,1]){for(let e=0;e<10;e++)t(e*.645-3.32,.31,n*1.193,.48,.414,.169,e%4==0?E:0xffd386);t(-.45,.88,n*1.068,6.52,.075,.12,i),t(-.42,.04,n*1.275,7.73,.07,.19,O),t(-.36,-.67,n*.72,6.1,.097,.14,r);for(let a of[-3.42,2.95])e([[a-.96,-.34,.12,.21],[a-.47,-.68,.22,.34],[a+.43,-.68,.19,.34],[a+.99,-.25,.02,.16]],i,T,r,n*1.32),t(a,-.72,n*1.32,1.01,.12,.37,O)}return t(5.21,-.11,0,.24,.103,1.28,0xe1ffff),t(-5.1,-.09,0,.13,.09,1.32,k),n()}function C(){let{shell:e,strip:t,finish:n}=b();e([[-.35,.016,.082,.105],[-.17,-.055,.173,.185],[.154,-.055,.151,.169],[.348,.019,.071,.091]],0xf8a040,9916982,w),t(0,-.25,0,.357,.22,.285,0xb38456),t(0,-.26,0,.054,.242,.31,w),t(.251,-.088,0,.091,.116,.107,w),t(.251,-.099,0,.067,.024,.065,O);for(let n of[-.185,.202]){t(n,.015,0,.063,.053,.735,T);for(let r of[-1,1]){let i=r*.328;e([[n-.162,.017,.076,.07],[n-.085,-.03,.099,.139],[n+.088,-.03,.099,.14],[n+.161,.017,.076,.069]],w,5472405,T,i),t(n,-.037,i,.172,.022,.215,O),t(n,.05,i+r*.128,.102,.029,.035,r>0?2621389:k)}}return n()}var w,T,E,D,O,k,A=e((()=>{u(),w=1057843,T=1523799,E=0xc87829,D=0xffc158,O=6353919,k=0xff2840}));function j(e,t={taxis:M,ferry:N,couriers:P},i){let u=[{geometry:x(),routes:t.taxis,lamps:R,trails:V},{geometry:S(),routes:[t.ferry],lamps:z,trails:H},{geometry:C(),routes:t.couriers,lamps:B,trails:U}];e.name||=`Upper air lanes`;let d=new f({vertexColors:!0,side:2,fog:!1});function p(t,r,i){let o=new a(t,r,i);return o.instanceMatrix.setUsage(n),o.frustumCulled=!1,e.add(o),o}let m=u.flatMap(e=>e.routes.flatMap(()=>e.lamps.map(e=>e[6]??0))),h=p(g(m),_(!1),m.length),v=p(new r,_(!0),u.reduce((e,t)=>e+t.trails.length*t.routes.length,0)),y=u.map(e=>p(e.geometry,d,e.routes.length)),b=new s,w=new c,T=new o,E=new l,D=-1;function O(t){if(t===D||D!==-1&&!e.visible)return;D=t;let n=0,r=0;for(let[e,a]of y.entries()){let{routes:o,lamps:s,trails:c}=u[e];for(let[e,l]of o.entries()){let{x:o,y:u,z:d,rx:f,rz:p,rate:m,phase:g,bank:_}=l,y=t*m+g,x=y*4+g,S=f*Math.cos(y)*m,C=p*Math.sin(y)*m,D=.56*m*Math.cos(x);b.position.set(o+f*Math.sin(y),u+.14*Math.sin(x),d-p*Math.cos(y)),b.rotation.set(Math.sign(m)*_*(.33+.67*Math.sin(y)**2),-Math.atan2(C,S),Math.atan2(D,Math.hypot(S,C)),`YZX`),b.updateMatrix(),a.setMatrixAt(e,b.matrix);let O=.22+.78*(.5+.5*Math.cos(4.93*t+g))**12;for(let[e,t,r,i,a,o]of s)w.makeScale(a,a,a).setPosition(e,t,r).premultiply(b.matrix),h.setMatrixAt(n,w),h.setColorAt(n++,T.setHex(i).multiplyScalar(o?O:.82));for(let[t,n,a,o,s,l,u]of c){if(w.makeRotationZ(u?Math.PI:Math.PI/2),w.scale(E.set(l,s,1)).setPosition(t,n,a).premultiply(b.matrix),v.setMatrixAt(r,w),u&&i?.[e]){let t=w.elements,n=t[4]/t[5],r=t[6]/t[5];i[e].set(t[12]-t[13]*n,t[14]-t[13]*r,n,r)}v.setColorAt(r++,T.setHex(o).multiplyScalar(u?.42:.87))}}a.instanceMatrix.needsUpdate=!0}for(let e of[h,v])e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}return O(0),O}var M,N,P,F,I,L,R,z,B,V,H,U,W=e((()=>{u(),y(),A(),M=[-.39,1.28,2.54,4.14].map(e=>({x:10.5,y:17,z:7.5,rx:35,rz:20.5,rate:.164,phase:e,bank:.095})),N={x:12.5,y:20.5,z:-.5,rx:42,rz:33,rate:-.11,phase:-1.14,bank:.054},P=[{x:3,y:4.47,z:-1,rx:7.6,rz:1.48,rate:.34,phase:.86,bank:.156},{x:23,y:4.84,z:-6.6,rx:5.73,rz:1.28,rate:-.43,phase:-.44,bank:.169}],F=7397119,I=0xff3030,L=4390843,R=[[.51,.71,0,0xffb572,4.16,!1,2]],z=[[-1.78,2.1,0,I,1.54,!0]],B=[[.251,-.122,0,F,.43]],V=[],H=[];for(let e of[-1,1]){let t=e>0?L:I;R.push([2.417,-.065,.67*e,0xffdaa6,2.14,!1,1],[-2.41,-.04,.75*e,I,1.41],[-1.59,-.42,.9*e,F,1.29],[1.38,-.42,.9*e,F,1.29],[-1.59,-.07,1.13*e,t,.88,!0]),V.push([-1.62,-.43,.9*e,F,3.27,.28]),z.push([5.33,-.08,.56*e,0xffe6be,3.48,!1,1],[-5.16,-.036,.62*e,I,2.12],[-3.42,-.74,1.32*e,F,2],[2.95,-.74,1.32*e,F,2],[-3.41,-.18,1.71*e,t,1.53,!0]),H.push([-3.5,-.72,1.32*e,F,5.6,.54]),B.push([-.185,.062,.463*e,t,.39,!0],[.2,-.03,.31*e,F,.34])}U=[[.251,-.12,0,F,2.7,.85,!0]]}));export{v as i,W as n,y as r,j as t};