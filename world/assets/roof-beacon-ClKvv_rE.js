import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{Bt as t,M as n,V as r,ct as i,r as a,u as o}from"./three-DD_OUfAr.js";import{R as s,z as c}from"./sound-session-BN9s7Bde.js";function l(){let e=[[0,.31],[.1,.31],[.13,.174],[.48,.158],[.52,.17],[.56,.117],[1.14,.078],[1.17,.123],[1.24,.123],[1.27,.074],[1.6,.074],[1.65,.2],[1.7,.2],[1.72,.148,1],[1.9,.148,1],[1.92,.19],[1.96,.19],[2,0]],t=[],r=[],i=[];for(let[n,[a,o,s=0]]of e.entries()){let e=Number(a>1);for(let c=0;c<10;c++){let l=c*2*Math.PI/10,u=t.length/3,d=n*10+(c+1)%10;t.push(Math.sin(l)*o,e,Math.cos(l)*o),r.push(a-e*2,s),n&&(i.push(u-10,d-10,u),o&&i.push(u,d-10,d))}}let a=new o;return a.setAttribute(`position`,new n(t,3)),a.setAttribute(`trim`,new n(r,2)),a.setIndex(i),a}var u,d,f,p=e((()=>{a(),c(),u=`
  attribute vec2 trim;
  varying vec3 lamp;
  varying float lens;
  void main(){
    vec4 p=instanceMatrix*vec4(position,1.);
    p.y+=trim.x;
    lamp=vec3(position.x, (position.y-1.)*instanceMatrix[1].y+trim.x+.19,position.z);
    lens=trim.y;
    gl_Position=projectionMatrix*modelViewMatrix*p;
  }`,d=`
  varying vec3 lamp;
  varying float lens;
  void main(){
    vec2 axis=lamp.xz/max(.001,length(lamp.xz));
    float fill=.5+.5*dot(axis,vec2(-.6,.8));
    float edge=pow(fill,9.);
    float y=abs(lamp.y);
    vec3 metal=vec3(.012,.022,.035)+vec3(.13,.18,.19)*edge;
    metal+=vec3(.61,.066,.018)*exp(-6.*y)*(.2+.8*fill);
    float pixel=max(fwidth(lamp.y),.0001);
    float bands=1.+.24*cos(190.*y)*(1.-smoothstep(.006,.025,pixel));
    vec3 red=mix(vec3(.81,.015,.006),vec3(2.,.39,.105),1.-smoothstep(.01,.084+pixel,y));
    vec3 c=mix(metal,red*bands,lens);
    // Lose the lamp gradually in sea air. The halo has the same centre.
    gl_FragColor=vec4(mix(vec3(.013,.061,.084),c,exp(-.004/gl_FragCoord.w)),1.);
    #include <colorspace_fragment>
  }`,f=class{stems=[];bloom=new s;add(e,t,n,r){this.stems.push(new i().makeScale(1,r-t,1).setPosition(e,t,n)),this.bloom.add(e,r-.19,n,0xce421d,1.76)}attach(e){let n=new r(l(),new t({vertexShader:u,fragmentShader:d}),this.stems.length);n.name=`Rooftop obstruction lamps`,this.stems.forEach((e,t)=>n.setMatrixAt(t,e)),e.add(n),this.bloom.attach(e)}}}));export{p as n,f as t};