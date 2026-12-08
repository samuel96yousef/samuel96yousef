import { createSurface } from './gpu.js';

// Edge sampling and the iterative liquid vector field adapt collidingScopes/liquid-logo
// by Alan Ang (MIT), with a bounded, achromatic palette and an unchanged text silhouette.
export const metalFragment=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_image;
uniform vec2 u_size,u_texel;
uniform float u_time;
void main(){
  float alpha=texture2D(u_image,v_uv).a;
  if(alpha<.003){gl_FragColor=vec4(0.);return;}
  float left=texture2D(u_image,v_uv-vec2(u_texel.x,0.)).a;
  float right=texture2D(u_image,v_uv+vec2(u_texel.x,0.)).a;
  float top=texture2D(u_image,v_uv+vec2(0.,u_texel.y)).a;
  float bottom=texture2D(u_image,v_uv-vec2(0.,u_texel.y)).a;
  float edge=smoothstep(0.,.7,abs(alpha-left)+abs(alpha-right)+abs(alpha-top)+abs(alpha-bottom));
  vec2 p=(v_uv-.5)*vec2(u_size.x/max(u_size.y,1.),1.);
  float time=u_time*.16;
  vec2 v=p*.72;
  v+=vec2(sin(edge*10.),cos(edge*8.))*edge*.055;
  for(float i=1.;i<=4.;i++){
    v+=cos(v.yx*i+vec2(0.,i)+time)/i+.22;
  }
  float flow=.5+.5*sin(v.x*2.2+v.y*1.4);
  float highlight=pow(flow,4.);
  vec3 silver=mix(vec3(.70,.71,.67),vec3(.99,.98,.94),.28+highlight*.72);
  silver+=vec3(.07)*edge;
  gl_FragColor=vec4(silver,alpha);
}`;

export async function createLiquidLogo(host) {
  await document.fonts.ready;
  const copy=host.querySelector('.footer-logo-copy');
  const surface=createSurface(host,metalFragment,'is-metal-ready',2,4096);
  const mask=document.createElement('canvas'),ctx=mask.getContext('2d');
  if(!ctx){surface.dispose();throw new Error('Text mask unavailable');}
  function measure(){
    surface.resize();
    mask.width=surface.canvas.width;mask.height=surface.canvas.height;
    const style=getComputedStyle(copy),rect=host.getBoundingClientRect();
    const density=mask.width/Math.max(rect.width,1),fontSize=parseFloat(style.fontSize)*density;
    ctx.font=`${style.fontStyle} ${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
    ctx.fillStyle='white';ctx.textBaseline='alphabetic';ctx.fontKerning='normal';
    const text=copy.textContent,spacing=(parseFloat(style.letterSpacing)||0)*density;
    const nativeSpacing='letterSpacing' in ctx;
    if(nativeSpacing)ctx.letterSpacing=`${spacing}px`;
    const metrics=ctx.measureText(text),ascent=metrics.actualBoundingBoxAscent??metrics.fontBoundingBoxAscent,descent=metrics.actualBoundingBoxDescent??metrics.fontBoundingBoxDescent;
    const baseline=(mask.height-ascent-descent)/2+ascent;
    const inkWidth=(metrics.actualBoundingBoxLeft+metrics.actualBoundingBoxRight)||metrics.width;
    const width=inkWidth+(nativeSpacing?0:spacing*Math.max(0,[...text].length-1));
    const left=(mask.width-width)/2+(metrics.actualBoundingBoxLeft||0);
    if(nativeSpacing)ctx.fillText(text,left,baseline);
    else [...text].forEach((char,index)=>ctx.fillText(char,left+ctx.measureText(text.slice(0,index)).width+spacing*index,baseline));
    surface.image(mask);surface.uniform('u_texel',1/mask.width,1/mask.height);
  }
  surface.update=time=>surface.uniform('u_time',time);
  const observer=new ResizeObserver(measure);observer.observe(host);measure();
  return {start:surface.start,stop:surface.stop,dispose(){observer.disconnect();surface.dispose();}};
}
