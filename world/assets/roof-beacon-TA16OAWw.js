import{n as e}from"./rolldown-runtime-XkEPn9q7.js";import{M as t,V as n,ct as r,r as i,u as a,zt as o}from"./three-wF71lUfW.js";import{R as s,z as c}from"./sound-session-QTkcp9eF.js";function l(){let e=[[0,.31],[.1,.31],[.13,.174],[.48,.158],[.52,.17],[.56,.117],[1.14,.078],[1.17,.123],[1.24,.123],[1.27,.074],[1.6,.074],[1.65,.2],[1.7,.2],[1.72,.148,1],[1.9,.148,1],[1.92,.19],[1.96,.19],[2,0]],n=[],r=[],i=[];for(let[t,[a,o,s=0]]of e.entries()){let e=Number(a>1);for(let c=0;c<10;c++){let l=c*2*Math.PI/10,u=n.length/3,d=t*10+(c+1)%10;n.push(Math.sin(l)*o,e,Math.cos(l)*o),r.push(a-e*2,s),t&&(i.push(u-10,d-10,u),o&&i.push(u,d-10,d))}}let o=new a;return o.setAttribute(`position`,new t(n,3)),o.setAttribute(`trim`,new t(r,2)),o.setIndex(i),o}var u,d,f,p=e((()=>{i(),c(),u=`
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
  }`,f=class{stems=[];bloom=new s;add(e,t,n,i){this.stems.push(new r().makeScale(1,i-t,1).setPosition(e,t,n)),this.bloom.add(e,i-.19,n,0xce421d,1.76)}attach(e){let t=new n(l(),new o({vertexShader:u,fragmentShader:d}),this.stems.length);t.name=`Rooftop obstruction lamps`,this.stems.forEach((e,n)=>t.setMatrixAt(n,e)),e.add(t),this.bloom.attach(e)}}}));export{p as n,f as t};