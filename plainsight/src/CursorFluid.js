import * as THREE from 'three';

// Two byte-texture buffers, one advection pass and one presentation pass.
export function createCursorFluid(host){
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
 renderer.setPixelRatio(1);renderer.setClearColor(0,0);
 const canvas=renderer.domElement;canvas.className='cursor-fluid';
 Object.assign(canvas.style,{position:'absolute',inset:'0',pointerEvents:'none',mixBlendMode:'screen',opacity:'.35'});host.append(canvas);
 const scene=new THREE.Scene(),camera=new THREE.Camera(),geometry=new THREE.PlaneGeometry(2,2);
 const uniforms={dye:{value:null},pointer:{value:new THREE.Vector2(-10,-10)},previous:{value:new THREE.Vector2(-10,-10)},velocity:{value:new THREE.Vector2()},aspect:{value:1},dt:{value:1/60},time:{value:0},ink:{value:0}};
 const vertexShader='varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
 const material=new THREE.ShaderMaterial({uniforms,vertexShader,depthTest:false,depthWrite:false,fragmentShader:`
 varying vec2 vUv;uniform sampler2D dye;uniform vec2 pointer,previous,velocity;uniform float aspect,dt,time,ink;
 void main(){
  vec2 p=vUv*vec2(aspect,1.);vec2 a=previous*vec2(aspect,1.);vec2 b=pointer*vec2(aspect,1.);
  vec2 ab=b-a;float along=clamp(dot(p-a,ab)/max(dot(ab,ab),.000001),0.,1.);
  float distanceToStroke=length(p-a-ab*along);
  // Curl of a time-varying scalar potential: divergence-free smoke swirl.
  vec2 curl=vec2(cos(p.y*29.+time*1.3)*sin(p.x*23.-time),-cos(p.x*23.-time)*sin(p.y*29.+time*1.3));
  vec2 flow=curl*.026+velocity*exp(-dot(p-b,p-b)*22.);
  vec2 source=vUv-flow*dt/vec2(aspect,1.);
  vec3 old=texture2D(dye,source).rgb*exp(-dt*4.6);
  vec3 color=mix(vec3(.57,.55,1.),vec3(.76,.94,.39),sin(time*1.7)*.5+.5);
  color=mix(color,vec3(1.,.52,.68),sin(time*2.3+2.)*.5+.5);
  float smoke=exp(-distanceToStroke*distanceToStroke/ .00065)*ink;
  gl_FragColor=vec4(min(old+color*smoke*.23,vec3(1.)),1.);
 }`});
 const display=new THREE.ShaderMaterial({uniforms:{dye:{value:null}},vertexShader,depthTest:false,depthWrite:false,fragmentShader:'varying vec2 vUv;uniform sampler2D dye;void main(){vec3 c=texture2D(dye,vUv).rgb;gl_FragColor=vec4(c,1.);}'});
 const quad=new THREE.Mesh(geometry,material);scene.add(quad);
 let read,write,pending=false,lastMove=0;
 function clear(){for(const target of [read,write])if(target){renderer.setRenderTarget(target);renderer.clear()}renderer.setRenderTarget(null);renderer.clear();pending=false;uniforms.velocity.value.set(0,0);uniforms.pointer.value.set(-10,-10);uniforms.previous.value.copy(uniforms.pointer.value)}
 return {
  resize(w,h){const scale=Math.min(.5,512/Math.max(w,h));const width=Math.max(1,Math.floor(w*scale)),height=Math.max(1,Math.floor(h*scale));renderer.setSize(width,height,false);read?.dispose();write?.dispose();const options={depthBuffer:false,stencilBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};read=new THREE.WebGLRenderTarget(width,height,options);write=read.clone();uniforms.aspect.value=w/Math.max(h,1);clear()},
  move(x,y){const now=performance.now(),p=uniforms.pointer.value;uniforms.previous.value.copy(p);if(p.x<0)uniforms.previous.value.set(x,y);const seconds=Math.max((now-lastMove)/1000,1/120);uniforms.velocity.value.set((x-uniforms.previous.value.x)*uniforms.aspect.value/seconds,(y-uniforms.previous.value.y)/seconds).clampLength(0,2);p.set(x,y);lastMove=now;pending=true},
  render(dt,time){if(!read)return;uniforms.dt.value=dt;uniforms.time.value=time;uniforms.ink.value=pending?1:0;uniforms.dye.value=read.texture;quad.material=material;renderer.setRenderTarget(write);renderer.render(scene,camera);renderer.setRenderTarget(null);display.uniforms.dye.value=write.texture;quad.material=display;renderer.render(scene,camera);[read,write]=[write,read];pending=false;uniforms.previous.value.copy(uniforms.pointer.value);uniforms.velocity.value.multiplyScalar(Math.exp(-dt*9))},
  clear,
  dispose(){read?.dispose();write?.dispose();geometry.dispose();material.dispose();display.dispose();renderer.dispose();canvas.remove()}
 };
}
