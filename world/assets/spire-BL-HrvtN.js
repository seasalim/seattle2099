import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{d as t,u as n}from"./taxi-stop-DF8pTXbC.js";import{$t as r,Bt as i,Et as a,F as o,Lt as s,M as c,V as l,Xt as u,Zt as d,_ as f,b as p,bt as m,c as h,ct as g,f as _,ft as ee,jt as te,k as ne,lt as v,m as re,nn as ie,ot as y,q as ae,r as b,rn as x,u as oe,ut as se,zt as ce}from"./three-wF71lUfW.js";import{_ as le,g as ue,m as de,p as fe,v as pe,y as me}from"./lower-route-Bok8qn5L.js";import{At as he,B as ge,G as _e,H as ve,J as S,Mt as ye,Pt as C,R as be,W as xe,X as Se,Z as Ce,et as we,jt as w,n as Te,q as Ee,t as De,z as Oe}from"./stock-DDVjexZV.js";import{i as ke,n as Ae,r as je}from"./venues-DFZ0dM2L.js";import{c as Me,l as Ne}from"./tower-lots-KBWhacF9.js";import{F as T,I as Pe,S as E,_ as Fe,x as Ie}from"./journey-CQZi7Tk5.js";import{o as Le,s as Re}from"./rail-path-cl3ab-9L.js";import{n as ze,t as Be}from"./GLTFLoader-CrxVuUTe.js";import{n as Ve}from"./print-grain-BCKe49LH.js";function He(e,t,r,a=new n){let o=new i;o.moveTo(-.099,.51),o.bezierCurveTo(-.266,.78,-.425,.678,-.314,.398),o.bezierCurveTo(-.175,.06,-.441,.07,-.43,-.239),o.bezierCurveTo(-.404,-.706,.44,-.611,.413,-.192),o.bezierCurveTo(.413,.01,.174,.146,.361,.525),o.bezierCurveTo(.417,.671,.24,.648,.083,.462),o.lineTo(-.099,.51);function s(e,t,n,i){let o=new ne(e,{depth:i,bevelEnabled:r,bevelSize:.019,bevelThickness:.012,bevelSegments:2,curveSegments:r?10:5});a.shape(o,t,0,0,n)}s(o,t,-.066,.132);let c=new i;c.moveTo(-.2,.404),c.bezierCurveTo(-.124,.196,-.14,-.06,-.244,-.186),c.bezierCurveTo(-.29,-.34,.049,-.273,.148,-.126),c.bezierCurveTo(.232,.03,.107,.32,.26,.51),c.lineTo(.057,.337),c.lineTo(-.2,.404),s(c,e?O:A,-.094,.012);let l=e?1.24:1.05;a.box(0xa96536,0,.41+l/2,-.028,.169,l,.13),a.box(2692903,0,.41+l/2,-.096,.157,l,.036);let u=new i;u.moveTo(-.08,0),u.lineTo(-.133,.35),u.bezierCurveTo(-.21,.534,.186,.534,.137,.331),u.lineTo(.086,.17),u.lineTo(.08,0),u.closePath();let d=new ne(u,{depth:.091,bevelEnabled:!1,curveSegments:5});a.shape(d,k,0,.405+l,-.096);for(let t of[.079,.268])a.box(e?D:O,0,t,-.122,.226,.069,.042);a.box(D,0,-.162,-.108,.207,.046,.062);for(let t of[-1,1])for(let n=0;n<(e?2:3);n++){let r=.524+l+n*(e?.21:.127);a.box(D,t*.118,r,-.055,.142,.027,.035),a.box(A,t*.19,r,-.054,.052,.059,.038)}if(r){let t=new p(1,1,1,7);for(let n of[.079,.268]){for(let r=0;r<(e?4:6);r++){let i=-.057+.114*r/(e?3:5);a.shape(t,e?O:D,i,n,-.145,.008,.009,.008,0,Math.PI/2)}for(let e of[-1,1])a.shape(t,D,e*.096,n,-.144,.009,.01,.009,0,Math.PI/2)}a.box(D,0,.417+l,-.122,.159,.019,.026),a.box(O,0,-.215,-.101,.214,.041,.051);for(let e=0;e<21;e++){let t=.417+l*(2**(e/21)-1);a.box(D,0,t,-.117,.16,.008,.005),e%3==1&&a.dot(A,0,t+.034,-.122,.011,.011,.004)}for(let t=0;t<(e?4:6);t++)a.box(A,-.057+.114*t/(e?3:5),.134+l*.5,-.152,e?.004:.0028,l+.64,.003);for(let[e,t]of[[-.245,-.276],[-.184,-.361],[-.123,-.305]])a.tube(k,e,t,-.109,.032,.052,0,Math.PI/2),a.tube(O,e,t,-.137,.023,.006,0,Math.PI/2),a.box(A,e-.009,t,-.141,.019,.004,.004)}return a}function Ue(e,t,n){let r=t.position.x;t.updateMatrix();let i=new x(n*.259,-.378,-.137).applyMatrix4(t.matrix);e.tube(D,i.x,i.y,i.z,.027,.143,0,Math.PI/2),e.tube(O,i.x,i.y,i.z-.09,.018,.073,0,Math.PI/2);let a=new re([new x(i.x,i.y,i.z-.123),new x(i.x+.094*n,i.y-.084,i.z-.22),new x(r+.441*n,.617,57.272),new x(r+.618*n,.531,57.487),new x(r+.903*n,.555,57.819),new x(r+1.302*n,.488,57.719),new x(r+1.755*n,.487,57.272),new x(r+2.393*n,.487,57.163),new x(r+2.786*n,.511,57.233),new x(r+2.921*n,.642,57.382),new x(r+2.921*n,.659,57.466)]);e.shape(new d(a,46,.012,5,!1),O,0,0,0)}function We(e,t,n){for(let r of[!0,!1]){let i=new v(He(r,r?643012:0xf73762,!0,Le()).geometry(),t);e.add(i),i.name=r?`Rain Delay · bass`:`Rain Delay · guitar`,i.position.set(Ke[r?1:2],1.47,57.76),i.rotation.set(-.12,r?-.3:.3,r?-.32:.36,`YXZ`),Ue(n,i,r?1:-1)}let r=He(!1,0xffffff,!1,Le()).geometry(),i=new l(r,t,27),a=new m,o=[0xfa3228,0xf1d372,4118764,0xdf4d88,0xf37e18,6544297,0xebd4b8];for(let e=0;e<i.count;e++){let t=e/(i.count-1),n=6.8*Math.PI*t,r=1.32-.65*Math.sin(t*3.14);a.position.set(50.26+r*Math.sin(n),1.15+6.73*t,58.05-r*Math.cos(n)),a.rotation.set(-.19,-n,.64+.37*Math.sin(e*1.93),`YXZ`),a.scale.setScalar(.73+.09*Math.sin(9*e)),a.updateMatrix(),i.setMatrixAt(e,a.matrix),i.setColorAt(e,new f(o[e%o.length]))}i.name=`MoPOP · spiral guitar archive`,e.add(i)}function Ge(e,t){let n=-Math.PI/2,r=new u(1,.028,6,38),i=new p(1,1,1,36),a=new p(1,1,1,7),o=.511,s=(t,n,r)=>{e.tube(D,t,(o+r)/2,n,.016,r-o);for(let r of[.805,1.041])e.shape(a,O,t,r,n,.028,.059,.028),e.shape(a,D,t,r+.029,n,.03,.018,.03),e.box(D,t+.03,r,n,.071,.019,.024);for(let r=0;r<3;r++){let i=r*2*Math.PI/3,o=new p(.014,.014,.41,6).rotateZ(.81).rotateY(i);e.shape(o,D,t+Math.cos(i)*.14,.661,n-Math.sin(i)*.14),e.shape(a,O,t+Math.cos(i)*.286,.525,n-Math.sin(i)*.286,.026,.036,.026)}};e.shape(i,6759222,65,1.09,57.95,.59,.91,.59,0,n),e.shape(i,1446427,65,1.09,57.47,.576,.063,.576,0,n),e.shape(i,65802,65.246,.904,57.429,.097,.015,.097,0,n),e.shape(r,D,65.246,.904,57.418,.097,.097,.097),e.shape(r,O,65,1.09,57.44,.561,.561,.561);for(let t of[-1,1])e.tube(D,65+t*.604,.706,57.614,.019,.414,t*.415),e.shape(a,O,65+t*.687,.527,57.614,.038,.053,.038);for(let t of[57.47,58.409]){e.shape(r,k,65,1.09,t,.59,.59,.59);for(let r=0;r<12;r++){let i=r*Math.PI/6,o=65+.589*Math.sin(i),s=1.09+.589*Math.cos(i);e.shape(a,D,o,s,t+.021,.024,.141,.024,0,n),e.shape(a,O,o,s,t-.051,.012,.009,.012,0,n),e.box(D,o,s,t,.048,.084,.078,-i)}}for(let e=-6;e<=6;e++)t.box(A,65+e*.041,1.127,57.432,.02,.053+.14*Math.cos(e*.213)**2*Math.cos(e*8)**2,.011);for(let[t,n,r,o,c]of[[64.18,1.29,58.17,.39,.546],[65.73,1.29,57.935,.348,.321],[64.705,1.846,58.034,.274,.391],[65.32,1.81,58.012,.312,.446]]){s(t,r,n),e.shape(i,0xb52442,t,n,r,o,c,o);for(let a of[-1,1])e.shape(i,D,t,n+a*c*.5,r,o+.019,.035,o+.019),e.shape(i,O,t,n+a*(.5*c-.026),r,o+.004,.011,o+.004);e.shape(i,0xead8b7,t,n+c*.5+.016,r,o-.018,.008,o-.018);for(let i=0;i<9;i++){let s=t+(o+.018)*Math.sin(i*.698),l=r+(o+.018)*Math.cos(i*.698);e.shape(a,D,s,n,l,.008,c+.053,.008);for(let t of[-1,1])e.shape(a,D,s,n+t*c*.21,l,.022,.097,.022)}}for(let[t,n,r,i,o]of[[63.86,2.22,57.99,.502,.157],[64.22,2.63,58.61,.416,-.166],[66.04,2.46,58.5,.546,-.174],[66.26,1.912,57.68,.325,.024]]){s(t,r,n+.13);let c=new ae([[.021,.088],[.098,.067],[.164,.038],[i,0],[i,-.013],[.157,.025],[.092,.05],[.021,.072]].map(([e,t])=>new ie(e,t)),42);e.shape(c,k,t,n,r,1,1,1,o,-.11),n<2&&e.shape(c,k,t,n-.037,r),e.tube(O,t,n+.107,r,.034,.048),e.shape(a,D,t,n+.142,r,.024,.031,.024),e.box(D,t,n+.151,r,.091,.014,.019,-o)}}var D,O,k,A,Ke,qe=e((()=>{b(),t(),Re(),D=0xb4c1c4,O=1118236,k=0xf9ad45,A=0xffedc6,Ke=[65,68.04,61.96]}));function Je({metal:e,light:t,paint:n},r){for(let i of[0,1]){let a=(i===0?.174:-.174)*(r%2?-1:1),o=1.081+i*.876,s=$e[(r+i*3)%$e.length],c=0xf1dcae,l=a>0?-.231:.231;n.shape(ve,be,l,o,-.442,.377,.047,.377,0,Se);for(let t of[.29,.358])e.shape(Ce,S,l,o,-.417,t,t,.117);e.shape(ve,_e,l,o,-.411,.132,.018,.132,0,Se),n.box(s,a,o,-.369,.744,.748,.04);for(let t=0;t<7;t++){let n=a+Math.cos(t*.737+r)*.125;e.shape(Ce,t%3?c:S,n,o+.05,-.34,.134+t*.009,.213,.092,.54*t)}t.box(c,a-.106,o-.25,-.339,.411,.021,.012),n.box(S,a+.037,o-.292,-.342,.492,.028,.012),e.box(we,0,o-.395,-.47,1.284,.04,.339)}}function Ye({metal:e,light:t,paint:n}){for(let t of[-.64,.64])e.box(_e,t,.946,-.357,.036,.939,.041);for(let r of[1.098,1.55]){n.box(be,0,r,-.337,1.496,.32,.229);for(let e=0;e<22;e++){let i=(e-10.5)*.063;n.box(Oe,i,r-.031,-.181,.059,.196,.114,0,.46),[2,6].includes(e%7)||n.box(S,i+.03,r+.02,-.113,.038,.124,.072,0,.46),e%3==0&&t.box(r>1.4?0xff3f72:6612973,i,r+.12,-.211,.032,.018,.023)}for(let t of[-1,1])e.box(ge,.733*t,r,-.274,.041,.337,.369)}}function Xe(e){let t=xe(e,`MoPOP · exhibition windows`),n=[0,1,5,7,12,13,16];for(let e=0;e<17;e++){if(e>=8&&e<=11)continue;let r=Ze(e),i=n.indexOf(e),a=e%3==0?.68:e<4?.078:.374;if(t.bay(r,0,Qe,Math.PI,a,t=>{let{wood:n,paint:r,metal:a,light:o}=t;n.box(S,0,.28,-.33,1.988,.558,.797),a.box(ge,0,.57,-.337,1.971,.067,.794),a.box(S,0,2.79,-.337,2.009,.196,.899),o.box(e%3?Oe:7795711,.06,2.681,-.36,1.711,.032,.073);for(let e of[-1,1])a.box(S,e*.963,1.618,-.329,.069,2.238,.766);r.box(e%2?2758188:1319988,0,1.621,-.649,1.936,2.163,.09);for(let t=-7;t<=7;t++){let n=1.62+.106*Math.sin(e+t*.7),r=.53+.251*Math.cos(e*.83+.71*t),s=t*.111;a.box(S,s,1.634,-.572,.034,2.06,.082),i>=0&&o.box(e%2?0xb14b18:1202559,s,n,-.521,.019,r,.044)}t.window(0,1.642,.018,1.86,2.069),i>=0?(a.box(we,0,1.37,-.462,.21,.055,.397),a.box(_e,0,.963,-.466,.34,.059,.331)):e===3||e===15?Ye(t):e===4||e===14?De(t,`vinyl`,0,.608,-.324,e):Je(t,e),a.box(be,.623,.673,-.153,.278,.128,.05),r.box(Oe,.623,.683,-.123,.232,.09,.014)}),i<0)continue;let o=[0xff411b,3454381,0xe3ae39,9923295,0xefebe0,2996133,0xd7492c][i],s=.266*(e%2?1:-1),c=new g().makeRotationZ(s).scale(new x(.73,.73,.73));c.setPosition(r+.071*Math.sign(s),1.046,43.605999999999995),t.fit(c,a,t=>{He(e===1||e===13,o,!1,t.paint)})}t.finish()}var Ze,Qe,$e,et=e((()=>{b(),qe(),Ee(),Te(),Ze=e=>45.817+e*2.009,Qe=43.312,$e=[0xf3734c,0xa5294a,2320521,2116673,0xb4935d]}));function tt(e){let t=[],n=[],r=[],i=[];function a(e,a,o,s){let c=new f(e),l=t.length/3;for(let e=0;e<=64;e++)for(let u=0;u<=24;u++){let d=e/64,f=u/24,[p,m,h]=a(d,f*Math.PI*2),g=y.smoothstep(p,E.left-3,E.left+.5)*(1-y.smoothstep(p,E.right,E.right+3)),_=Ie(h)+.34+Math.max(0,m-1.6)*.24;if(t.push(p,h<63?m+g*Math.max(0,_-m):m,h),n.push(d*o,f*s),r.push(c.r,c.g,c.b),e&&u){let t=l+e*25+u,n=t-24-1;i.push(n-1,n,t,t,t-1,n-1)}}}function o(e,t,n){let r=Math.min(Math.PI/2,e/26);return[70+t*Math.cos(r)-Math.max(0,e-13*Math.PI),n,39+t*Math.sin(r)]}for(let e of[!0,!1])a(e?0xf67837:0xdb146e,(t,n)=>{let r=Math.sin(Math.PI*t)**.39,i=(e?18:5)*(1-t)+65*t,a=e?15+4*Math.cos(9*t+1)+2*Math.sin(16*t):24+5*Math.cos(7*t-1)+4*Math.sin(18*t),s=e?5.72:3.39,c=Math.sin(n+1.19*Math.sin(n)*Math.cos(9*t)),l=(e?15.85:36.86)+r*(s*c+.48*Math.sin(14*t+2*n));return o(i+(e?4.6:6.5)*Math.cos(6*t+n)*r,l,1.6+r*a*(.5+.5*Math.cos(n)))},e?47:61,e?32:45);a(0xaabed4,(e,t)=>{let n=Math.sin(Math.PI*e),r=14+23*e,i=n**.38;return o(28+5*e+i*Math.sin(t)*(3+5*n),r,5.3+7.51*(y.smoothstep(r,14,23)*(1-y.smoothstep(r,33,37)))+1.86*n+i*(.5+.5*Math.cos(t))*(4+5*n))},26,29),a(3627438,(e,t)=>{let n=Math.sin(Math.PI*e)**.35,r=48+57*e,i=85+8*n*Math.sin(t)+4*Math.sin(7*e+Math.cos(t));return[r,1.1+n*(.5+.5*Math.cos(t))*(22+12*e+7*Math.cos(14*e)),i]},60,46);let s=new oe;s.setAttribute(`position`,new c(t,3)),s.setAttribute(`uv`,new c(n,2)),s.setAttribute(`color`,new c(r,3)),s.setIndex(i),s.computeVertexNormals();let l=new ce({side:2,vertexColors:!0,uniforms:{grain:{value:le()}},vertexShader:`
   varying vec3 tint,p,n;
   varying vec2 panel;
   void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=normal;
    tint=color;
    panel=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform sampler2D grain;
   varying vec3 tint,p,n;
   varying vec2 panel;
   void main(){
    vec3 normal=normalize(n);
    vec3 v=normalize(cameraPosition-p);
    vec3 r=reflect(-v,normal);
    float rim=pow(max(0.,1.-abs(dot(v,normal))),3.);
    // Offset the sheet ends between courses. Small differences in the
    // pressed edges pick up a broken line of light along each curve.
    vec2 tile=panel*vec2(.53,1.15);
    vec2 aa=max(fwidth(tile),vec2(.001));
    tile.x+=.5*mod(floor(tile.y),2.);
    float close=1.-smoothstep(.18,.87,max(aa.x,aa.y));
    float tone=mix(.5,texture2D(grain,(floor(tile)+.5)/256.).r,close);
    float ripple=texture2D(grain,panel*vec2(.14,.015)).r;
    vec2 edge=fract(tile)-.5;
    float press=dot(edge,edge)*close;
    float angle=r.y+.052*(ripple-.45)+.066*(tone-.5)+.11*press;
    float horizon=exp(-abs(angle+.14)*11.);
    float cloud=exp(-abs(angle-.68)*6.);
    float gold=pow(max(0.,cos(r.x*17.+r.z*6.)),18.)*exp(-abs(angle+.22)*5.);
    vec3 light=vec3(.17,.38,.53)*(rim+.86*cloud+.52*horizon);
    light+=vec3(1.,.413,.102)*gold;
    vec3 finish=tint*(.15+.2*tone+.16*normal.y+.74*horizon+.09*ripple);
    vec2 joint=.5-abs(edge);
    vec2 seal=clamp((vec2(.006,.014)-joint)/aa+.5,0.,1.);
    float fold=1.-smoothstep(.003,.043+aa.y,abs(edge.y-.456));
    vec3 c=(finish+light)*(.99-.52*max(seal.x,seal.y)*close);
    c+=vec3(.117,.182,.213)*fold*close*(rim+horizon+.34*tone);
    gl_FragColor=vec4(mix(c,vec3(.011,.074,.125),.83*smoothstep(47.,168.,distance(p,cameraPosition))),1.);
    #include <colorspace_fragment>
   }`}),u=new v(s,l);u.name=`MoPOP · folded metal skins`,e.add(u)}function nt(e,t,n,r,i){tt(e),i&&Xe(e);function a(e,r,i,a,o,s,c,l=!1){(l?n:t).box(c,i+26,r,88-e,s,o,a)}let o=1319989,s=6391204,c=0xffecba,l=0xff49b7;i||a(61.85,3.275,52.26,34.96,6.55,15.89,o),a(74,1.403,82.28,53,2.806,17.25,o);for(let e=0;e<17;e++){if(i&&e>=8&&e<=11)continue;let t=45.817+e*2.009;for(let n=0;n<2;n++)a(t,1.431+2.949*n,44.287,1.912,2.826,.122,[1068402,1519703,6104391,1195602,9126202][(e*3+n)%5],!0);if(a(t-.974,3,44.142,.064,6,.31,s),a(t,2.89,44.107,1.981,.086,.32,o),e%3==1&&a(t,3.109,44.012,1.715,.091,.161,c,!0),a(t,.228,44.135,1.95,.456,.188,o),e>=8&&e<=11){a(t,1.45,44.043,.084,2.85,.28,s);for(let e of[-1,1])a(t+.145*e,1.217,43.893,.067,.711,.194,c,!0)}else{if(a(t,1.03,44.125,1.923,.147,.184,o),a(t-.79,4.69,44.107,.065,1.906,.063,l,!0),Math.abs(t-E.entry)>7.2){let n=.34+.32*Math.cos(e*1.41),r=1.6+1.23*n;a(t-.7,5.87-r/2,44.06-n/2,.145,r,n+.1,0xb9714b),a(t-.7,5.87-r/2,43.985-n,.062,r-.13,.066,c,!0)}a(t,2.964,43.96,1.997,.086,.49,s)}}for(let e=0;e<8;e++){let t=45.461+e*1.92;a(44.243,2.873,t,.28,5.636,1.78,e%2?1591656:6696275,!0),a(44.123,2.83,t-.95,.294,5.66,.088,s),a(44.095,2.799,t,.147,.066,1.786,c,!0)}a(61.85,6.43,44.79,35.16,.317,3.1,s);let u=Math.atan2(4.8,13.81),d=new h(Math.hypot(4.8,13.81),.31,35.16).rotateZ(u);t.shape(d,s,79.245,8.83,26.15);for(let e=0;e<9;e++){let r=42.18-e*4.018;if(t.box(o,79.245,9.041,r,14.53,.091,.139,u),e%3==1){t.box(o,79.245,9.025,r-2,10.16,.068,2.64,u);for(let e=-2;e<=2;e++){let t=e*1.995;n.box(e%2?1659755:1459547,79.245+t*Math.cos(u),9.074+t*Math.sin(u),r-2,1.87,.048,2.42,u)}}}if(!i){a(61.85,8.4,60.1,34.96,5.2,.22,o);for(let e=0;e<17;e++){let t=45.817+e*2.009;a(t,7.53,60.225,1.9,5.22,.051,[2573397,3810874,3942470][e%3],!0),a(t-.96,7.53,60.318,.105,5.29,.161,s);for(let e of[5,9.91])a(t,e,60.257,1.95,.038,.026,e<6?c:l,!0)}}a(61.85,6.276,43.239,35.17,.106,.079,l,!0),a(44.263,6.321,52,.127,.087,17.55,l,!0);for(let e of[!1,!0]){let t=e?44.018:65,n=e?52.267:43.812;a(t,4.53,n,e?.172:12.534,2.901,e?12.534:.172,o),r(5,n+26-(e?0:.098),4.53,88-t+(e?.098:0),12.28,2.722,e?0:-Math.PI/2)}}var rt=e((()=>{b(),et(),ue(),Fe()}));function it(){let e=document.createElement(`canvas`);e.width=2048,e.height=1792;let t=e.getContext(`2d`),n=[];function r(e,r,i,a,o=1){let s=n.reduce((e,t)=>e+t[1],0);n.push([s,a]),t.save(),t.translate(1024,s+a/2),t.fillStyle=`#0b1520`,t.fillRect(-1024,-a/2,2048,a),t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold `+r+`px Arial, sans-serif`,t.fillStyle=i,t.shadowColor=i,t.scale(o,1);for(let n of[27,12,4])t.shadowBlur=n,t.fillText(e,0,8,1944/o);t.shadowBlur=0,t.fillStyle=`#fff1c9`,t.fillText(e,0,8,1944/o),t.restore()}r(`M O N O R A I L`,244,`#ff6923`,312,1.12),r(`W E S T L A K E`,196,`#ff9623`,260,1.12),r(`S E A T T L E   C E N T E R`,118,`#61eaf2`,166,1.15),r(`T I C K E T S`,152,`#63e8ec`,211,1.54),r(`L I F T   ↑`,161,`#63e8ec`,209,1.78);let i=n.reduce((e,t)=>e+t[1],0);n.push([i,374]),t.save(),t.translate(0,i),je(t),t.restore(),r(`←  PLATFORM   01`,161,`#ffaf52`,235,1.25);let a=[],o=[],l=[];function u(t,r,i,s,c,u,d=0){let[f,p]=n[t],m=a.length/3;for(let t of[0,1])for(let n of[0,1]){let l=(n-.5)*c;a.push(r+l*Math.cos(d),i+(t-.5)*u,s-l*Math.sin(d)),o.push(.003+n*.994,1-(f+4+(1-t)*(p-8))/e.height)}l.push(m,m+1,m+3,m,m+3,m+2)}function d(t){let n=new _(e);n.colorSpace=s,n.anisotropy=4;let r=new oe;r.setAttribute(`position`,new c(a,3)),r.setAttribute(`uv`,new c(o,2)),r.setIndex(l);let i=new v(r,new se({map:n}));i.name=`Monorail and museum lettering`,t.add(i)}return{panel:u,attach:d}}function at(e,t){let n=le();e.addEventListener(`dispose`,()=>n.dispose()),e.onBeforeCompile=e=>{e.uniforms.grain={value:n},e.vertexShader=`varying vec3 stationPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    stationPoint=(modelMatrix*vec4(position,1.)).xyz;
  `),e.fragmentShader=`varying vec3 stationPoint; uniform sampler2D grain;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 p=stationPoint;
      float lateral=p.z+p.x;
      vec2 coords=vec2(lateral,p.y);
      float rain=texture2D(grain,coords*vec2(.39,.024)).r;
      float surfaceNoise=texture2D(grain,coords*.29).r;
      float accent=exp(-.73*abs(p.y-5.1)-.17*abs(p.z+26.)-.13*abs(p.x-88.));
      outgoingLight*=.8+surfaceNoise*.19+rain*.21;
      outgoingLight+=vec3(.87,.38,.09)*diffuseColor.rgb*accent;
      #ifdef SILL
        float glazing=1.-smoothstep(.55,.78,max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b));
        vec3 eye=normalize(cameraPosition-p);
        float glint=pow(.5+.5*cos(2.4*lateral+14.*eye.x+rain*.26),11.);
        float frame=pow(max(0.,cos(2.3*lateral-9.*eye.z)),8.);
        outgoingLight+=glazing*(vec3(.21,.47,.74)*.36*glint+vec3(.54,.19,.07)*.39*frame);
      #endif
      #include <opaque_fragment>
    `),t&&(e.fragmentShader=`#define SILL
`+e.fragmentShader)}}function ot(e,t){function n(e,t){let n=y.clamp(t,0,Math.PI/2);return{x:65+e*Math.sin(n)+Math.min(t,0)*26,z:18-e*Math.cos(n)+Math.max(t-Math.PI/2,0)*26,a:n}}function r(e,t,r,i,a,o,s,c){let l=n(r,s),u=n(r,c),d=Math.hypot(u.x-l.x,u.z-l.z)+Math.abs(u.a-l.a)*a*.51,f=new h(d,o,a).rotateY(-(u.a+l.a)*.5);e.shape(f,t,(l.x+u.x)*.5,i,(l.z+u.z)*.5)}let i=Math.PI/2,a=[-88/26,0,...Array.from({length:24},(e,t)=>i*(t+1)/24),i+222/26];for(let n=1;n<a.length;n++)for(let i of[26,30.8])r(e,N,i,6.849,1,1.255,a[n-1],a[n]),r(e,j,i,7.423,1.05,.154,a[n-1],a[n]),r(t,F,i-.535,6.691,.071,.058,a[n-1],a[n]);function o(r){let{x:i,z:a,a:o}=n(28.4,r);e.tube(M,i,3.008,a,.592,6.016),e.tube(j,i,.615,a,.715,1.23),t.tube(L,i,1.223,a,.72,.085);let s=new h(1.15,.468,6.97).rotateY(-o);e.shape(s,M,i,5.991,a);for(let t of[-1,1]){let n=new h(.623,.37,3.81).rotateX(-t*.729).rotateY(-o);e.shape(n,N,i-t*1.34*Math.sin(o),4.578,a+t*1.34*Math.cos(o))}}for(let e=0;e<7;e++)o((-84+e*13.4)/26);for(let e=0;e<4;e++)o(.23+e*.462);for(let e=0;e<15;e++)o(i+(11+e*14)/26)}function st(e,t=!1){let r=new o;r.position.set(88,0,-26),r.rotation.y=-Math.PI/2,r.name=`Seattle Center terminal`,e.add(r);let i=new n,a=new n,s=new pe,c=it(),l=i.box.bind(i),u=a.box.bind(a),d=new p(1,1,1,24).rotateX(Math.PI/2);function f(e,t,n,r,i,a){l(j,t,n,r-.101,i+.32,a+.24,.186),c.panel(e,t,n,r,i,a);for(let e of[-1,1])l(P,t,n+e*(a*.5+.073),r,i+.41,.083,.121)}function m(){let e=e=>12.93+.0049*(e-2.5)**2+.84*Math.cos(.139*e);for(let t=0;t<22;t++){let n=-25+t*2.5,r=e(n),o=e(n+2.5)-r,s=Math.hypot(2.5,o),c=Math.atan2(o,2.5),d=(e,t,i,a,l,u)=>e.box(t,n+1.25,r+o*.5+i,a,s+.012,l,u,c);if(d(i,M,0,-7.99,.21,15.96),t%4!=0)for(let e of[-4.15,-11.76])d(i,j,.165,e,.104,4.84),d(a,t%3==1?8803124:2639954,.236,e,.051,4.51),d(i,N,.286,e,.076,.069);if(d(i,j,-.19,-.251,.436,.484),d(a,F,-.215,-.026,.089,.081),d(a,L,.108,-.194,.048,.279),t%2&&d(a,I,-.13,-2.724,.078,4.136),l(P,n+.049,r-.152,-7.95,.095,.35,15.882),t%2==0){let i=r-8.11;if(l(M,n+.21,8+i*.5,-.643,.26,i,.269),Math.abs(n)>9&&l(N,n+.21,4,-.643,.49,8,.489),u(F,n+.21,10.04,-.502,.085,3.58,.036),l(M,n+.21,8+i*.5,-15.68,.26,i,.326),l(M,n+.21,4,-15.68,.447,8,.441),t<20&&(n+5<-11.5||n>11.5)){let t=n+2.71,r=e(t)-.35,i=r-9.54;l(j,t,9.49,-.617,5,.15,.19);for(let e of[-1,1])l(N,t+e*1.25,9.54+i/2,-.614,Math.hypot(2.5,i),.172,.181,-e*Math.atan2(i,2.5)),l(P,t+e*2.5,9.54,-.472,.39,.43,.14);l(P,t,r,-.589,.58,.54,.38)}for(let e of[1.32,3.89])u(6963245,n+e,10.147,-15.71,2.22,4.292,.126),l(j,n+e,8.61,-15.57,2.23,1.21,.134)}}l(M,2.5,7.589,-3.234,55,.822,5.734),l(j,2.5,7.275,-.293,54.949,.451,.323),u(F,2.5,7.278,-.123,54.96,.099,.037),u(I,2.5,8.01,-5.924,54.87,.023,.271);for(let e of[8.17,8.674,9.179])l(P,2.5,e,-.348,54.991,.053,.06);for(let e=0;e<=54;e++)l(M,e-24.69,8.56,-.331,.065,1.137,.093);for(let e=0;e<11;e++){let t=-22.36+e*5;l(P,t,8.525,-1.629,2.77,.138,.667),l(j,t,8.269,-1.564,1.88,.539,.413),l(j,t,6.8,-2.891,.107,.971,5.617),u(I,t,6.285,-2.657,.468,.052,4.687),s.add(t,6.213,-1.175,0xff943a,.893,1.34)}f(0,0,10.82,.173,22.562,3.15),f(2,0,8.491,.153,15.767,1.098)}function h(){l(j,0,3.106,-7.066,11,6.212,.318),l(M,0,1.521,-6.13,8.32,3.043,1.57),f(6,0,4.87,-6.779,5.8,.87);for(let e of[3.35,5.936])u(F,0,e,-6.87,8.185,.054,.108);for(let e=0;e<29;e++)l(P,e*.278-3.892,3.847,-6.825,.041,1.006,.055);for(let e=0;e<17;e++){let t=(e+1)*.179,n=-.166-e*.316;l(M,0,t/2,n,8.29,t,.319),u(I,0,t-.053,n+.161,8.153,.029,.026)}for(let e of[-4.084,-.168,.168,4.084]){l(P,e,2.562,-2.768,.081,.084,6.11,0,.516);for(let t=0;t<6;t++)l(N,e,.718+t*.537,-.254-t*.948,.055,1.066,.055)}for(let e of[-1,1]){let t=e*4.35;l(M,t,3.158,-3.539,.316,6.316,6.993),l(j,t,2.482,-.017,.444,4.964,.123),u(L,t,2.54,.053,.102,4.522,.027);for(let t=0;t<4;t++)l(P,e*4.132,3.328,-.87-1.55*t,.123,5.806,.116),u(F,e*4.031,4.067,-.87-1.55*t,.071,2.862,.092);u(I,e*2.17,6.287,-3.34,.147,.091,6.627),s.add(e*2.17,6.165,-4.107,0xff8031,1.413)}l(j,0,5.756,-.268,18.38,2.16,.549),f(1,0,5.634,.086,13.54,1.762);for(let e of[-7.812,7.812])s.add(e,5.621,.327,3402990,.803);for(let e of[-1,1]){let t=e*7.803;i.shape(d,P,t,5.634,.067,.874,.874,.133),i.shape(d,j,t,5.634,.123,.815,.815,.111),a.shape(d,L,t,5.634,.201,.639,.639,.055),i.shape(d,j,t,5.634,.229,.572,.572,.067);for(let e of[-1,1])u(ct,t+e*.151,5.714,.277,.077,.482,.05,e*.711);u(ct,t,5.448,.277,.081,.516,.051)}}function g(){for(let e of[-1,1]){let t=6.76*e;l(j,t,2.318,-2.67,4.43,4.636,4.097);for(let n of[-1,1]){let r=t+n*2.066;if(l(M,r,2.341,-.346,.243,4.682,.658),l(P,r,2.321,-.041,.086,4.516,.148),e>0)l(N,t+n*.724,1.573,-.521,1.427,3.146,.233),l(j,t+n*.736,2.102,-.396,.883,.437,.037),u(L,t+n*.74,2.154,-.368,.717,.029,.03);else{let e=t+n*.873;l(M,e,1.123,-.364,1.426,2.246,.487),l(j,e,1.413,-.118,1.216,1.444,.083),u(1336183,e,1.56,-.064,1.07,.813,.03);for(let t=0;t<4;t++)u(t?L:I,e-.06,1.821-t*.156,-.04,.77,.056,.024);l(N,e,.891,-.164,1.187,.102,.474),u(F,e,.696,-.067,.658,.055,.026)}}f(e>0?4:3,t,3.728,-.109,3.884,.731),u(I,t,3.147,-.279,3.47,.062,.07);for(let n=0;n<3;n++){let r=t+e*(4.926+n*4.996);l(j,r,3.281,-3.024,4.94,6.562,3.628);for(let e=0;e<3;e++){let t=r-1.521+e*1.524;for(let r=0;r<3;r++)u([3496038,2375249,0xbd7342,8736825,3492181][(e+r*2+n)%5],t,1.468+r*1.314,-1.186,1.416,1.235,.081);l(P,t-.746,2.879,-1.084,.077,4.68,.138)}l(M,r,5.125,-.731,4.917,.422,1.371),u(L,r,4.895,-.078,4.742,.049,.056),l(j,r,.377,-.899,4.58,.755,.72),l(P,r,.753,-.827,4.69,.108,.885)}}l(M,26.943,3.377,-4.28,5.918,6.754,5.94);for(let e=0;e<12;e++)l(j,26.936,1.511+.271*e,-1.307,4.642,.226,.32)}m(),h(),g(),ot(i,a),nt(e,i,a,c.panel,t);let _=i.mesh(r),ee=a.mesh(r,!0);_.name=`Seattle Center platform and curved guideway`,ee.name=`Monorail running lights`,at(_.material,!1),at(ee.material,!0),c.attach(r),s.attach(r)}var j,M,N,P,F,I,L,ct,lt=e((()=>{b(),t(),me(),ue(),Ae(),rt(),j=1121838,M=4612984,N=8824239,P=0xbe8056,F=0xff952f,I=0xffcf82,L=6353133,ct=0xffefd2})),ut,dt=e((()=>{ut=`/world/assets/needle-CzHrOxvk.glb`}));function ft(e,t){let n=navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse), (hover: none)`).matches?.75:1,r=document.createElement(`canvas`);r.width=e*n,r.height=t*n;let i=r.getContext(`2d`);return i.scale(n,n),i}function R(e,t,n,r,i){let a=e.createLinearGradient(t,n,t+r,n+i),o=[`#874b26`,`#ffd598`,`#815234`,`#aa7552`,`#ffe1a3`,`#835736`,`#694127`];return o.forEach((e,t)=>a.addColorStop(t/(o.length-1),e)),a}function pt(e,t,n,r,i,a){for(let[o,s]of[[0,`#02090c`],[2,R(e,t,n,r,i*.35)],[5,`#4a291c`],[7,`#121418`],[11,R(e,t+r,n+i,-r,-i*.35)],[13,`#000a11`]])e.fillStyle=s,e.beginPath(),e.roundRect(t+o,n+o,r-2*o,i-2*o,a-o),e.fill()}function mt(e,t,n){w(e,`#040a0e`,t,n+1,8),w(e,`#ffdea1`,t,n-1,6),w(e,`#bc8454`,t,n,6);let r=Math.sin(t*20+n)*1.9,i=Math.cos(r)*5,a=Math.sin(r)*5;C(e,`#44281b`,2.4,t-i,n-a,t+i,n+a)}function z(e,t,n,r,i,a,o=8){e.save(),e.font=`bold 100px Space, Arial, sans-serif`,e.letterSpacing=o+`px`,e.textAlign=`left`,e.textBaseline=`alphabetic`;let s=e.measureText(t);e.translate(n,r),e.scale(i/(s.actualBoundingBoxRight+s.actualBoundingBoxLeft),a/(s.actualBoundingBoxAscent+s.actualBoundingBoxDescent)),e.fillText(t,(s.actualBoundingBoxLeft-s.actualBoundingBoxRight)/2,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2),e.restore()}function ht(e,t,n,r){e.save(),e.translate(t,n),e.scale(r/100,r/100),w(e,`#030b12`,0,3,102),e.fillStyle=R(e,-60,-84,120,168),e.beginPath(),e.arc(0,0,99,0,2*Math.PI),e.fill(),w(e,`#070f12`,0,0,92),w(e,`#123c45`,0,0,81),w(e,`#071e27`,0,0,79);for(let t=0;t<60;t++)e.rotate(Math.PI/30),C(e,t%5?`#775e49`:`#ffd7a5`,2,0,-90,0,t%5?-86:-82);e.lineCap=`round`,e.lineJoin=`round`,e.shadowBlur=r*.15,e.shadowColor=`#23e7df`,e.strokeStyle=`#abfff3`,e.lineWidth=13,e.beginPath(),e.moveTo(-41,-7),e.lineTo(0,-50),e.lineTo(41,-7),e.moveTo(0,-45),e.lineTo(0,48),e.stroke(),e.restore()}var gt=e((()=>{ye()}));function _t(e){let t=1962,n=()=>((t=Math.imul(t,1664525)+0x3c6ef35f)>>>0)/4294967296,r=e.createLinearGradient(0,0,0,720);r.addColorStop(0,`#201b26`),r.addColorStop(.18,`#78492d`),r.addColorStop(.36,`#ffbb6d`),r.addColorStop(.55,`#ffd794`),r.addColorStop(.78,`#b5572d`),r.addColorStop(1,`#361d20`),e.fillStyle=r,e.fillRect(0,0,2048,720);for(let t of[456,1554]){w(e,`#fff2be`,t,292,141);for(let n=0;n<69;n++){let r=n/69*2*Math.PI;C(e,`#ffd28782`,1.7,t+149*Math.cos(r),292+149*Math.sin(r),t+362*Math.cos(r),292+362*Math.sin(r))}}for(let t=0;t<3;t++){let r=321+48*t;e.beginPath(),e.moveTo(0,720);for(let i=0;i<=2048;i+=8){let a=Math.max(0,137-Math.abs(i-454-t*41)*.57);e.lineTo(i,r-a*(1-.25*t)+19*Math.sin(i*.022+t*5)+8*Math.sin(i*.09)+5*n())}e.lineTo(2048,720),e.fillStyle=[`#cd7743`,`#a65738`,`#724137`][t],e.fill()}for(let t=0;t<2;t++)for(let r=0;r<2048;){let i=Math.floor(2+n()*5)*11,a=85*Math.sin(r*.006)**8,o=514+t*37-Math.floor(n()*(121+a));e.fillStyle=t?`#14202a`:`#432c2b`,e.fillRect(r,o,i,594-o),e.fillRect(r+6,o-5,i-12,6),n()>.7&&e.fillRect(r+11,o-36,2,37),e.fillStyle=`#ce9357`;for(let t=r+5;t<r+i-6;t+=8)for(let r=o+7;r<575;r+=11)n()>.61&&e.fillRect(t,r,4,7);r+=i+3}e.fillStyle=`#13222c`,e.fillRect(0,582,2048,138);for(let t=0;t<1880;t++)e.fillStyle=n()>.46?`#ce945955`:`#749fa240`,e.fillRect(2048*n(),587+n()*79,5+30*n(),.8+n()*2);for(let t=0;t<128;t++)C(e,`#41191937`,1.65,16*t,0,16*t,720);for(let t=0;t<2048;t+=256)C(e,`#542916`,4,t,0,t,720),C(e,`#edb46f`,2,t+2,0,t+2,720);for(let t of[0,2048]){e.fillStyle=`#10202c`,e.fillRect(t-105,115,210,381),e.strokeStyle=`#d79d5e`,e.lineWidth=2,e.strokeRect(t-98,124,196,363);for(let n=0;n<6;n++)e.beginPath(),e.ellipse(t,253,73,27+n*5,n*.47,0,Math.PI*2),e.stroke();e.fillStyle=`#ffe6b1`,z(e,`CENTURY`,t,356,159,21,16),z(e,`22`,t,404,76,52),e.fillStyle=`#81f0e5`,z(e,`NIGHT FAIR`,t,458,134,16,18)}}function vt(e){let t=e.createLinearGradient(0,0,0,480);t.addColorStop(0,`#ffc98e`),t.addColorStop(.16,`#b1774a`),t.addColorStop(.63,`#323039`),t.addColorStop(1,`#131e27`),e.fillStyle=t,e.fillRect(0,0,480,480);for(let t=4;t<480;t+=12)C(e,`#0b1c2b66`,3,t,0,t,480),C(e,`#ffcc864f`,1.6,t+2,0,t+2,480);for(let t of[0,480]){let n=e.createLinearGradient(t,0,t===0?102:378,0);n.addColorStop(0,`#040714`),n.addColorStop(1,`#07142200`),e.fillStyle=n,e.fillRect(0,0,480,480)}e.save(),e.translate(240,214),e.scale(1.12,1),w(e,`#111c23`,0,0,122);let n=R(e,-100,-84,210,145);e.strokeStyle=n;for(let t of[112,119])e.lineWidth=t===119?5:1.8,e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.stroke();e.lineWidth=3;for(let t of[-1,1])e.beginPath(),e.moveTo(t*57,81),e.quadraticCurveTo(t*12,-23,t*39,-35),e.lineTo(t*22,-35),e.quadraticCurveTo(t*12,-8,t*44,81),e.stroke();e.fillStyle=n,e.beginPath(),e.ellipse(0,-42,68,11,0,0,Math.PI*2),e.fill(),e.fillRect(-41,-57,82,11),e.fillRect(-5,-98,10,42),e.fillRect(-5,-33,10,102),C(e,`#ffebad`,3,-66,-43,66),C(e,`#ffebad`,2.5,-60,81,60),e.restore()}var yt=e((()=>{ye(),gt()})),bt,xt=e((()=>{bt=`varying vec3 point;
varying vec2 pane;
uniform sampler2D grain;

float noise(vec2 p){return texture2D(grain,p/256.).r;}

void main(){
  vec3 v=normalize(cameraPosition-point);
  // Each of the 48 flat lites reflects a slightly different part of
  // the plaza. The reflected facade is an approximation, never a new pass.
  vec3 n=normalize(cross(dFdx(point),dFdy(point)));
  float edge=1.-abs(dot(n,v));
  vec3 ray=reflect(-v,n);
  vec3 facade=point+ray*32.;
  vec2 town=vec2(atan(facade.z,facade.x)*28.,facade.y*.34);
  float building=floor(town.x*.27);
  float height=1.+9.*noise(vec2(building,11.5));
  float grid=step(.19,fract(town.x))*step(.36,fract(town.y));
  float lamp=grid*smoothstep(.48,.85,noise(floor(town)+.5));
  float tower=step(town.y,height)*step(.4,town.y);
  float wet=exp(-abs(town.y)*.55);
  vec3 sky=vec3(.023,.11,.16);
  vec3 gold=vec3(1.,.57,.24);
  vec3 light=sky*(.24+.52*wet+.5*noise(town*.32));
  light+=tower*lamp*mix(sky,gold,noise(vec2(building,.5)))*.34;
  // The broad skirt shields the glazing. Only fine spray and wiped
  // streaks catch the glow from the trim and the recessed lamps.
  vec2 q=vec2(pane.x*1.94,point.y);
  float strip=abs(fract(pane.x+.5)-.5);
  float haze=noise(q*vec2(77.,1.7))*.25+noise(q*2.1)*.53;
  float streak=noise(q*vec2(157.,9.7));
  float shine=exp(-16.*strip);
  float overhead=exp(-6.*abs(point.y-2.66))*smoothstep(.16,.45,strip);
  light+=vec3(.15,.55,.61)*shine*(.46+streak);
  light+=gold*overhead*(.57+.17*streak);
  float reflection=abs(ray.x+.53*ray.z);
  float rail=exp(-23.*abs(reflection-.64))+.34*exp(-80.*abs(reflection-.73));
  light+=sky*(.21*haze+rail*(1.15+.63*haze));
  // Thin accumulations of water at the exposed edges of each pane.
  vec2 beads=q*57.;
  float seed=noise(floor(beads)+.5);
  vec2 spot=fract(beads)-.22-.52*fract(seed*vec2(15.,21.));
  float drop=1.-smoothstep(.02,.089,abs(length(spot)-.165));
  float spray=drop*step(.8,seed)*(.24+.76*shine);
  light+=vec3(.51,.82,.95)*spray*smoothstep(-.09,.15,-spot.y);
  // Two interrupted rows of small safety marks on clear doors.
  float waist=abs(point.y-1.318);
  float etch=(1.-smoothstep(.009,.014,waist))*step(.21,fract(15.*pane.x));
  etch+=.62*(1.-smoothstep(.002,.009,abs(waist-.036)));
  float alpha=.19+.41*edge*edge+.13*shine+.19*overhead+.13*haze+.29*spray;
  light+=vec3(.42,.55,.52)*etch;
  gl_FragColor=vec4(light,min(.88,alpha+.34*etch));
  #include <colorspace_fragment>
}
`}));function St(e){for(let t=0;t<256;t++)e.fillStyle=t%4==0?`#957243`:`#516674`,e.fillRect(t*8,15,1,t%4==0?66:34);e.save(),e.translate(599,0),ke(e),e.restore();for(let t of[320,1728])e.fillStyle=`#0a1823`,e.fillRect(t-154,0,308,96),e.fillStyle=`#8affe9`,z(e,`SEATTLE   •   1962`,t,49,290,22,23)}function Ct(e){pt(e,0,0,1536,224,29);let t=e.createLinearGradient(0,0,0,224);t.addColorStop(0,`#03121c`),t.addColorStop(.32,`#12333d`),t.addColorStop(.6,`#071e28`),t.addColorStop(1,`#2b2321`),e.fillStyle=t,e.fillRect(15,15,1506,194);for(let t of[39,1497])for(let n of[38,186])mt(e,t,n);for(let t of[37,187])e.fillStyle=R(e,66,38,1404,0),e.fillRect(66,t,1219,2),C(e,`#97724c`,1,79,t===37?44:180,1273);for(let[t,n]of[[8,`#000a0f`],[5,`#8a5130`],[0,`#ffe6b6`]])e.fillStyle=n,e.shadowBlur=t===0?12:0,e.shadowColor=`#f07b1d`,z(e,`SKY LIFT`,450,109+t,660,92,15),z(e,`520 FT`,1084,109+t,337,67,11);e.shadowBlur=0,C(e,`#fbc987`,4,851,66,851,158),C(e,`#aa8762`,2,861,66,861,158),ht(e,1383,112,80)}function wt(){let e=ft(B,Et);e.fillStyle=`#091f2a`,e.fillRect(0,0,B,Et);function t(t,n,r,i,a){e.save(),e.translate(t,n),he(e,r,i,()=>a(e)),e.restore()}t(0,0,2048,96,St),t(0,112,2048,720,_t),t(0,848,1536,224,Ct),t(1552,848,480,480,vt);for(let[e,n]of[`←   SKY LIFT   /   NORTH`,`NORTH   /   SKY LIFT   →`].entries())t(e*768,1088,752,112,e=>{e.fillStyle=`#ffdfa7`,z(e,n,376,56,635,47)});e.globalAlpha=.42,e.fillStyle=Ve(e,!0),e.fillRect(0,0,B,Et);let n=new _(e.canvas);return n.colorSpace=s,n.anisotropy=4,n}function Tt(e,t){let n=wt(),r=[],i=2*Math.PI/3,o=t+Math.PI/2;function s(e,t,n,i,a){let o=e.getAttribute(`uv`);for(let e=0;e<o.count;e++)o.setXY(e,(t+o.getX(e)*i)/B,1-(n+(1-o.getY(e))*a)/Et);r.push(e)}for(let e=0;e<3;e++){let t=o+i*e;s(new p(19.96,19.96,1.051,80,1,!0,t-i/2,i).translate(0,5.583,0),0,0,2048,96);for(let e of[t-i/4,t+i/4])s(new p(11.64,11.64,4.54,40,1,!0,e,i/2).translate(0,2.35,0),0,112,2048,720);let n=new a(4.098,.606).translate(0,3.22,15.518).rotateY(t);e===0?s(n,0,848,1536,224):s(n,(e-1)*768,1088,752,112),s(new a(2.454,2.879).translate(0,1.715,11.658).rotateY(t),1552,848,480,480)}let c=new v(Ne(r),new se({map:n}));c.name=`Sky Lift · enamel and copper`,e.add(c);let l=new v(new p(14.84,14.84,4.17,48,1,!0,o),new ce({uniforms:{grain:{value:fe()}},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 point;
        varying vec2 pane;
        void main(){
          point=(modelMatrix*vec4(position,1.)).xyz;
          pane=uv*vec2(48.,1.);
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,fragmentShader:bt}));l.position.y=2.32,l.name=`Sky Lift · entrance glass`,e.add(l)}var B,Et,Dt=e((()=>{b(),Me(),Ae(),ye(),gt(),yt(),de(),xt(),B=2048,Et=1344})),Ot,kt=e((()=>{Ot=`vec3 view=normalize(sight);
vec3 n=normalize(bevel);
vec3 r=reflect(-view,n);
vec3 metal=diffuseColor.rgb;
float edge=1.-min(abs(dot(n,view)),1.);
float strip=abs(r.x+.23*r.y);
float reflection=.17*exp(-11.*abs(strip-.42))+.58*exp(-88.*abs(strip-.39));
float cap=abs(r.y+.29);
vec3 copper=vec3(1.,.65,.29);
vec3 sky=vec3(.31,.79,.98);
vec3 lamp=sky*reflection+copper*(.86*exp(-13.*cap)+.17*exp(-2.*cap));
// Amber ceiling, blue-black floor and the warm label over the doors.
float light=exp(-abs(plate.y-2.85)*1.7);
vec3 base=vec3(.19,.28,.34)+copper*(light*.69+.11)+sky*(.15+.11*r.y);
float gloss=metal.r>metal.b ? .6 : .14;
// Narrow room reflections track the turned collars and rounded grips.
if(metal.r>metal.b){
  float dark=exp(-5.*abs(r.y-.08));
  base*=.81-.49*dark;
  float side=abs(r.x);
  lamp+=vec3(.9,.82,.65)*(1.5*exp(-19.*abs(side-.74))+.4*exp(-31.*abs(side-.18)));
  lamp+=copper*.43*exp(-7.*abs(r.y-.45));
}
vec3 grain=fract(floor(plate*vec3(66.,921.,74.))*vec3(.11369,.13787,.12343));
float scratch=fract(dot(grain,grain.yzx+6.27)*35.13);
float brush=1.+.19*(scratch-.5)*(1.-smoothstep(1.,6.,length(sight)));
diffuseColor.rgb=(metal*base+lamp*(metal*.67+gloss*.18)+sky*.21*edge*edge)*brush;
`}));function At(e){e.onBeforeCompile=e=>{let t=`varying vec3 plate, bevel, sight;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      mat4 frame=modelViewMatrix;
      #ifdef USE_INSTANCING
        frame*=instanceMatrix;
      #endif
      vec3 eye=(frame*vec4(position,1.)).xyz;
      sight=(vec4(-eye,0.)*frame).xyz;
      bevel=normal;
      plate=position;`),e.fragmentShader=t+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+Ot)}}var jt=e((()=>{kt()}));function Mt(e,t){let r=new n,i=new n,a=Math.PI/2;r.box(U,0,3.22,15.1,4.24,.77,.82),r.box(W,0,2.836,15.115,4.13,.039,.74),r.box(U,0,2.812,15.16,4.03,.012,.54);for(let e of[14.91,15.39])r.box(H,0,2.802,e,4,.009,.018),i.box(G,0,2.806,e-.038,3.94,.01,.014);for(let e of[-1.57,-.79,0,.79,1.57])r.tube(V,e,2.797,15.14,.122,.029),r.tube(U,e,2.78,15.14,.105,.015),i.tube(G,e,2.769,15.14,.083,.011);for(let e of[-1,1]){let t=e*1.89,n=3.22+e*.333;r.box(V,0,n,15.507,4.22,.064,.064),r.tube(H,0,n+e*.019,15.539,.012,4.195,a),r.box(H,e*2.075,3.22,15.515,.051,.608,.056),r.box(W,t,4.041,15.17,.118,.94,.18),r.box(H,t,3.65,15.17,.174,.09,.23),r.box(Nt,t,1.58,14.88,.278,2.56,.39),r.box(V,t,1.58,15.083,.244,2.54,.031),r.box(U,t,1.58,15.118,.172,2.51,.049),i.box(Pt,t,1.58,15.143,.031,2.39,.021);for(let e of[.44,2.71])r.box(W,t,e,14.956,.297,.22,.414),r.box(H,t,e,15.162,.307,.129,.016),r.tube(U,t,e,15.173,.027,.018,0,a);let o=e*.909;r.box(U,o,.424,14.833,1.75,.25,.257),r.box(V,o,.435,14.965,1.713,.135,.022),r.box(U,o,2.752,14.838,1.75,.161,.269),r.box(V,o,2.687,14.979,1.75,.024,.019),r.box(U,e*.042,1.592,14.85,.071,2.58,.145),r.box(H,e*.022,1.592,14.927,.018,2.58,.017);for(let t of[.77,2.46])r.box(V,e*1.649,t,14.825,.24,.094,.25),r.tube(H,e*1.737,t,14.96,.045,.18);let s=e*.247;r.tube(V,s,1.57,15.053,.025,1.043),r.tube(4468520,s,1.57,15.053,.028,.481);for(let e of[1.321,1.819])r.tube(H,s,e,15.053,.03,.022);for(let e of[-1,1]){let t=1.57+e*.478;r.tube(U,s,t,14.844,.066,.062,0,a),r.tube(H,s,t,14.884,.055,.045,0,a),r.tube(V,s,t,14.975,.026,.165,0,a),r.tube(H,s,t,15.053,.033,.1),r.tube(W,s,t-e*.081,15.053,.028,.022)}let c=e*2.53;for(let e of[15.32,17.36,19.48]){let t=Math.max(0,.27-(Math.hypot(e,c)-15.09)*(.28/3.51));r.tube(U,c,.59,e,.054,1.18),r.tube(W,c,t+.014,e,.142,.072),r.tube(V,c,t+.063,e,.089,.041);for(let t of[.65,1.14])r.tube(V,c,t,e,.071,.134);i.tube(G,c,1.225,e,.069,.042),r.tube(H,c,1.253,e,.079,.021)}r.tube(V,c,1.15,17.4,.045,4.16,0,a),r.tube(Nt,c,.65,17.4,.032,4.16,0,a);let l=e*1.331;r.box(W,l,1.87,11.86,.27,3.17,.81),r.box(H,l,1.84,12.27,.207,3.12,.025),r.box(U,l,1.79,12.289,.144,2.91,.029),i.box(G,l,1.82,12.306,.036,2.65,.01),r.box(U,e*.012,1.779,11.664,.025,2.97,.142)}r.box(U,0,3.338,11.856,3.086,.41,.896),r.box(V,0,3.46,12.312,3.094,.083,.025),i.box(G,0,3.106,12.056,2.47,.061,.246);for(let e of[14.96,15.046])r.box(H,0,.301,e,3.78,.01,.027);for(let n of[r,i]){let i=new se({vertexColors:!0});n===r&&At(i);let o=new l(n.geometry(),i,3);o.name=n===r?`Sky Lift · doors`:`Sky Lift · lamps`;for(let e=0;e<3;e++)o.setMatrixAt(e,new g().makeRotationY(t+a+e*2*Math.PI/3));e.add(o)}}var V,H,U,W,Nt,G,Pt,Ft=e((()=>{b(),t(),jt(),V=0xba824e,H=0xe2ae72,U=1057584,W=7291692,Nt=3626340,G=0xffd396,Pt=8579807})),It,Lt=e((()=>{It=`// The radial fins meet a ribbed copper soffit. The brass joints and
// pools of light follow the actual 48 luminaires under the pavilion.
if(beam.y<4.53 && fade>.0){
  float r=length(beam.xz);
  if(r>11.45 && r<19.56){
    float bay=(atan(-beam.z,beam.x)-entranceBearing)*(48./6.28318531);
    float arc=abs(fract(bay+.5)-.5);
    float strip=abs(fract(bay*2.+.5)-.5);
    vec3 bronze=vec3(.19,.078,.035);
    vec3 light=vec3(1.,.51,.17);
    vec3 eye=normalize(cameraPosition-beam);
    if(beam.y>4.505){
      float slat=abs(fract(10.*bay+.5)-.5);
      float gap=smoothstep(.016,.06,slat);
      float section=abs(fract((r-15.14)*.9+.5)-.5);
      float seam=smoothstep(.002,.014,section);
      float beamLight=exp(-arc*10.)*smoothstep(14.1,15.7,r);
      float glow=exp(-17.*abs(r-14.85));
      float polish=.13*exp(-8.*abs(eye.y+.65));
      float lamp=exp(-2.*abs(r-12.24))*(.14+.72*exp(-7.*arc));
      vec3 panel=bronze*(.45+.6*slat+.32*fleck+polish);
      panel+=light*(.29*beamLight+.38*glow+lamp);
      panel*=.18+.82*seam*gap*smoothstep(.016,.155,strip);
      panel+=light*.14*(1.-smoothstep(.002,.023,abs(section-.019)));
      outgoingLight=mix(outgoingLight,panel,fade);
    } else if(beam.y<.311 && r<18.62){
      // Honed stone under cover. Brass inlays pick up the light from
      // above, interrupted by the radial joints between the pavers.
      float row=(r-15.1)*1.14;
      float ridge=abs(fract(row+.5)-.5);
      float slab=fract(sin(floor(bay*2.)*53.+floor(row)*31.)*373.2);
      vec3 stone=mix(vec3(.008,.018,.028),vec3(.064,.088,.098),slab);
      stone*=.6+.66*fleck;
      stone+=light*(.24*exp(-5.*abs(r-15.01))+.06*exp(-8.*arc));
      float ring=min(abs(r-15.41),abs(r-18.23));
      stone+=light*(.26+.32*fleck)*(1.-smoothstep(.017,.032,ring));
      stone+=vec3(.06,.14,.18)*exp(-5.*abs(arc-.25))*.25;
      float angle=abs(fract(bay/16.+.5)-.5)*2.0943951;
      if(angle<.32){
        vec2 q=r*vec2(cos(angle),sin(angle));
        float post=min(abs(q.x-15.32),abs(q.x-17.36));
        float foot=length(vec2(post,q.y-2.53));
        stone*=.13+.87*smoothstep(.08,.42,foot);
        stone*=.56+.44*smoothstep(0.,.37,abs(q.y-2.53));
        stone+=light*exp(-abs(q.x-15.7)*1.4)*(.052+.045*fleck);
        stone*=.44+.56*smoothstep(.0,.35,abs(r-14.86));
      }
      stone*=.29+.71*smoothstep(.003,.015,min(ridge,strip));
      outgoingLight=mix(outgoingLight,stone,fade);
    }
  }
}
`}));function Rt(e,t){let n=new ae([[13.6,35],[11.52,55],[7.66,92],[7.66,108],[9.17,122],[11,128]].map(([e,t])=>new ie(e,t)),96),i=new r(-100),a=new v(n,new ce({uniforms:{seconds:t,height:i},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
   varying vec2 arc;
   void main(){
     arc=vec2(uv.x*6.2831853,position.y);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform float seconds, height;
   varying vec2 arc;
   void main(){
     float y=arc.y;
     float fade=smoothstep(35.,48.,y)*(1.-smoothstep(115.,128.,y));
     float phase=y*.103-seconds*.36;
     float a=arc.x*3.+phase;
     float d=sin(a*.5);
     float w=max(.025,fwidth(d));
     vec3 mint=vec3(.07,.94,.91), violet=vec3(.57,.23,1.);
     vec3 ink=mix(mint,violet,.5+.5*sin(y*.076+seconds*.3));
     float core=1.-smoothstep(.022,.022+w,abs(d));
     float veil=exp(-5.*abs(d))*(.55+.45*sin(7.5*sin(a)+.3*y-seconds));
     vec3 light=ink*(.82*core+.85*veil);
     float echo=abs(sin((a+.7*sin(y*.135-seconds*.38))*.5));
     light+=mint*.52*(1.-smoothstep(.012,.012+w,echo));
     // Two small gold guide stars and a string of bright rising beads.
     float stream=y-3.49*seconds+11.;
     float bead=length(vec2(5.*d,mod(stream,4.)-2.));
     light+=vec3(.8,.99,1.)*.9*(1.-smoothstep(.12,.34+w,bead));
     vec2 p=abs(vec2(d*4.1,mod(stream,44.)-22.));
     float star=p.x*.41+p.y*.17+.91*p.x*p.y;
     light+=vec3(1.,.66,.19)*(1.-smoothstep(.68,1.,star)+.82*exp(-length(p)));
     light+=vec3(1.,.42,.065)*exp(-.08*abs(y-height))*(core+veil);
     gl_FragColor=vec4(light,fade*.88);
   }`}));return a.name=`Starlight · Space Needle`,e.add(a),i}var zt=e((()=>{b()}));function K(e,t,n){return new x(e*Math.cos(n),t,-e*Math.sin(n))}function Bt(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 beam;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 beam=position;`),e.fragmentShader=`varying vec3 beam;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    float sheen=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    float crown=smoothstep(34.,139.,beam.y);
    float uplight=exp(-abs(beam.y-4.6)*.45);
    float fade=1.-smoothstep(2.,18.,length(vViewPosition));
    vec3 grain=fract(beam*vec3(31.18,139.91,29.375));
    float fleck=fract(dot(grain,grain.yzx+11.7)*138.);
    outgoingLight+=diffuseColor.rgb*(vec3(.19,.31,.38)+vec3(.5,.42,.26)*crown+vec3(1.4,.52,.08)*uplight);
    outgoingLight+=sheen*vec3(.072,.172,.22);
    outgoingLight*=1.+.15*fade*(fleck-.5);
    const float entranceBearing=${T};
    ${It}
    #include <opaque_fragment>`)}}async function Vt(e,t,n){let r=await new Be().loadAsync(ut);t.throwIfAborted();let i=r.scene;i.traverse(e=>{e instanceof v&&(e.geometry.computeVertexNormals(),e.material.dispose(),e.material=new ee({vertexColors:!0,specular:6518138,shininess:46}),Bt(e.material))}),e.add(i);let a=new Ut;a.crown(),a.liftShaft(),a.lobby();let o=a.metal.mesh(i);o.name=`Spire structure`,Bt(o.material);let s=a.glow.mesh(i,!0);s.name=`Spire lighting`,s.material.fog=!1,a.halos.attach(i),Tt(i,T),Mt(i,T);let c=Rt(i,n);return e=>{c.value=e,i.visible=e<134}}var q,J,Y,Ht,X,Z,Q,$,Ut,Wt=e((()=>{b(),ze(),t(),me(),dt(),Dt(),Ft(),Lt(),zt(),Pe(),q=2*Math.PI,J=1057847,Y=3761011,Ht=0xafcecb,X=0xb37945,Z=6619117,Q=0xffe7ae,$=0xffa84b,Ut=class{metal=new n;glow=new n;halos=new pe;up=new x(0,1,0);direction=new x;align=new te;box=new h;pipe=new p(1,1,1,8);frame=new g;ring(e,t,n,r,i,a){e.shape(new p(i,n,a,96),t,0,r,0)}panel(e,t,n,r,i,a,o,s){let c=K(n,r,i);this.frame.makeRotationY(i+Math.PI/2).scale(this.direction.set(a,o,s));let l=this.box.clone().applyMatrix4(this.frame);e.shape(l,t,c.x,r,c.z)}pipeBetween(e,t,n,r,i){let a=this.direction.subVectors(r,n),o=a.length();this.align.setFromUnitVectors(this.up,a.normalize());let s=this.pipe.clone().scale(i,o,i).applyQuaternion(this.align);e.shape(s,t,(n.x+r.x)/2,(n.y+r.y)/2,(n.z+r.z)/2)}lamp(e,t,n,r,i){let a=K(e,t,n);this.halos.add(a.x,a.y,a.z,r,i,1.35)}brace(e,t){let n=[[0,19,.38],[55,10,.32],[92,6,.18],[108,6,.16],[122,7.5,.16],[135,11.6,.24],[146,17,.26]],r=n.map(([n,r,i])=>K(r,n,e+t*i)),i=r[0],a=e+t*.38;for(let[e,t,n,r]of[[2.32,.24,.48,J],[2.2,.54,.12,X],[2.04,.89,.6,Y],[2.07,1.21,.04,X]])this.metal.tube(r,i.x,t,i.z,e,n);this.glow.tube($,i.x,.43,i.z,2.33,.06);for(let e=0;e<14;e++){let t=K(1.84,1.28,e*q/14).add(i);this.metal.tube(X,t.x,t.y,t.z,.094,.21)}let o=i.clone().lerp(r[1],.046);this.pipeBetween(this.metal,J,i,o,1.45),this.pipeBetween(this.glow,$,o,i.clone().lerp(r[1],.047),1.49);for(let e of[1.53,2.19,2.73,7.23,7.98,14.5,27.61,32.15]){let t=i.clone().lerp(r[1],e/55),n=i.clone().lerp(r[1],(e+.131)/55);this.pipeBetween(this.metal,e<3?X:Y,t,n,e<3?1.54:1.4)}for(let i=1;i<r.length;i++){let o=r[i-1],s=r[i],c=s.clone().sub(o).normalize(),l=o.clone().addScaledVector(c,-.27),u=o.clone().addScaledVector(c,.27);i>1&&(this.pipeBetween(this.metal,Y,l,u,1.51),this.pipeBetween(this.glow,Z,l,o,1.53));let d=r=>K(n[r][1]+1.34,n[r][0],e+t*n[r][2]);if(this.pipeBetween(this.glow,Z,d(i-1),d(i),.075),i===1)for(let e of[-1,1]){let t=K(19.3,1.1,a+e*.092);this.pipeBetween(this.metal,X,t,o.clone().lerp(s,.083),.17),this.pipeBetween(this.metal,Ht,o.clone().lerp(s,.24),K(9,28,a+e*.15),.36)}}}crown(){for(let e=0;e<3;e++){let t=T+e*q/3;for(let e of[-1,1])this.brace(t,e)}this.ring(this.metal,Y,6.8,27.65,11.2,1.8),this.ring(this.glow,Q,11.22,28.66,11.22,.23),this.ring(this.glow,6174249,10.67,30.1,11.4,2.7),this.ring(this.metal,J,12.1,31.61,11.8,.42),this.ring(this.glow,Z,12.12,31.52,12.12,.16);for(let e=0;e<48;e++){let t=e*q/48;e%2==0&&this.pipeBetween(this.metal,Y,K(4,25,t),K(11,28.46,t),.19),this.pipeBetween(this.metal,J,K(10.65,28.67,t),K(11.42,31.6,t),.12),e%3&&this.panel(this.glow,e%2?0xf9c986:0xe99b68,11,29.85,t,1.13,1.81,.62),this.pipeBetween(this.metal,Ht,K(3.12,135,t),K(18.96,145,t),.19),this.pipeBetween(this.glow,Q,K(12,141.7,t),K(19,144.98,t),.12),e%2==0&&this.lamp(19,145,t,Z,3.35)}this.ring(this.glow,Q,19.35,145.12,19.35,.41),this.ring(this.glow,Z,21.46,156.83,21.46,.47),this.ring(this.glow,0xff4825,.66,183.41,.66,1.82),this.lamp(0,184,0,0xff5525,6)}liftShaft(){for(let e=0;e<3;e++){let t=T+q/3*e;for(let e of[-1,1]){let n=t+e*.204;this.panel(this.metal,J,3.71,72.5,n,.27,132,.54),this.panel(this.glow,Q,3.99,72.5,n,.085,132,.051)}for(let e=8;e<134;e+=4)this.panel(this.metal,Y,4.06,e,t,1.84,.15,.33)}}lobby(){let{metal:e,glow:t}=this;this.ring(e,J,15.1,.15,15.1,.3),this.ring(e,Y,18.6,.13,15.09,.28),this.ring(t,$,15.12,.26,15.12,.044),this.ring(e,4532511,19.56,4.78,19.87,.53),this.ring(e,J,19.87,5.58,19.87,1.14),this.ring(e,Y,19.87,6.42,14,.59),this.ring(t,Q,19.93,5.02,19.93,.08),this.ring(t,Z,19.93,6.17,19.93,.096);for(let n=0;n<96;n++){let r=T+q*n/96;this.panel(e,2694169,17.32,4.41,r,.093,.213,4.13),n%2==0&&(this.panel(t,n%4?$:Q,17.32,4.302,r,.041,.026,3.91),this.lamp(19.31,4.28,r,$,.76))}for(let n=0;n<48;n++){let r=T+q*n/48;n%16!=0&&(this.panel(e,J,14.84,2.36,r,.11,4.3,.26),this.panel(e,X,14.99,2.36,r,.047,4.3,.047)),n%16!=0&&n%16!=15&&(this.panel(e,Y,14.84,3.25,r+q/96,1.99,.115,.22),this.panel(e,X,14.9,1.16,r+q/96,1.99,.045,.094)),n%16>2&&n%16<14&&(this.panel(e,Y,13.48,.74,r,1.02,.98,.55),this.panel(e,J,13.51,1.28,r,1.17,.09,.61),this.panel(t,$,13.82,1.16,r,.93,.057,.044),n%3==0&&this.panel(t,Q,13.52,2.88,r,.33,.67,.33))}}}}));export{Ke as _,R as a,pt as c,ht as d,st as f,qe as g,We as h,At as i,mt as l,Ge as m,Wt as n,gt as o,lt as p,jt as r,z as s,Vt as t,ft as u};