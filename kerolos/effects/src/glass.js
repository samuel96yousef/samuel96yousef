import { createSurface } from './gpu.js';

// Shape distance, edge/rim refraction adapted from dashersw/liquid-glass-js (MIT).
// Sample only the existing hero photograph; do not capture page or form contents.
export const glassFragment = `precision highp float;
varying vec2 v_uv;
uniform sampler2D u_image;
uniform vec2 u_size, u_pointer;
uniform vec4 u_rect, u_imageBox;
uniform float u_radius;
float roundedRectDistance(vec2 coord, vec2 size, float radius){
  radius=clamp(radius,0.,min(size.x,size.y)*.5);
  vec2 center=size*.5;
  vec2 toCorner=abs(coord*size-center)-(center-radius);
  return length(max(toCorner,0.))+min(max(toCorner.x,toCorner.y),0.)-radius;
}
void main(){
  float distance=max(-roundedRectDistance(v_uv,u_size,u_radius),0.);
  float edge=exp(-distance*.16),rim=exp(-distance*.7);
  vec2 normal=normalize(v_uv-.5+vec2(.0001));
  vec2 pixel=u_rect.xy+vec2(v_uv.x,1.-v_uv.y)*u_rect.zw;
  vec2 coord=(pixel-u_imageBox.xy)/u_imageBox.zw;
  coord+=normal*(edge*.024+rim*.012)*u_size/u_imageBox.zw;
  coord.y=1.-coord.y;
  vec2 texel=vec2(2.)/u_imageBox.zw;
  vec3 photo=texture2D(u_image,coord).rgb*.4;
  photo+=(texture2D(u_image,coord+texel).rgb+texture2D(u_image,coord-texel).rgb)*.15;
  photo+=(texture2D(u_image,coord+vec2(texel.x,-texel.y)).rgb+texture2D(u_image,coord+vec2(-texel.x,texel.y)).rgb)*.15;
  vec3 paper=vec3(.9804,.9725,.949);
  vec3 color=mix(photo*.75,paper,.88);
  float light=pow(max(0.,1.-length((v_uv-u_pointer)*vec2(.7,1.))),3.);
  color+=vec3(.075)*light+vec3(.12)*rim;
  gl_FragColor=vec4(clamp(color,0.,1.),1.);
}`;

export async function createGlass(host) {
  const photograph = document.querySelector('.hero-photo img');
  await photograph.decode();
  const surface = createSurface(host, glassFragment, 'is-glass-ready', 2);
  surface.image(photograph);
  let objectX=.58, objectY=.48;
  const current={x:.35,y:.75},target={...current};
  function measure() {
    surface.resize();
    const positions=getComputedStyle(photograph).objectPosition.split(' ').map(parseFloat);
    if (positions.every(Number.isFinite)) { objectX=positions[0]/100; objectY=positions[1]/100; }
    surface.uniform('u_radius',parseFloat(getComputedStyle(host).borderTopLeftRadius)||16);
  }
  surface.update = () => {
    const rect=host.getBoundingClientRect(),photo=photograph.getBoundingClientRect();
    const cover=Math.max(photo.width/photograph.naturalWidth,photo.height/photograph.naturalHeight);
    const width=photograph.naturalWidth*cover,height=photograph.naturalHeight*cover;
    surface.uniform('u_rect',rect.left,rect.top,rect.width,rect.height);
    surface.uniform('u_imageBox',photo.left+(photo.width-width)*objectX,photo.top+(photo.height-height)*objectY,width,height);
    current.x+=(target.x-current.x)*.13;current.y+=(target.y-current.y)*.13;
    surface.uniform('u_pointer',current.x,current.y);
  };
  function move(event){if(event.pointerType==='touch')return;const r=host.getBoundingClientRect();target.x=(event.clientX-r.left)/r.width;target.y=1-(event.clientY-r.top)/r.height;}
  function leave(){target.x=.35;target.y=.75;}
  host.addEventListener('pointermove',move,{passive:true});host.addEventListener('pointerleave',leave);
  const observer=new ResizeObserver(measure);observer.observe(host);observer.observe(photograph);measure();
  return { start:surface.start, stop:surface.stop, dispose(){observer.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);surface.dispose();} };
}
