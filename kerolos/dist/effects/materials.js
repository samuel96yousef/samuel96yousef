import"./chunk-5TBO732O.js";function R(o,u){let t=window.matchMedia("(prefers-reduced-motion: reduce)"),l=!1,i=null,r=!1,e=!1,f=!1,g=()=>t.matches||document.documentElement.classList.contains("reduced-motion"),d=()=>document.hidden||!!document.querySelector("dialog[open]")||document.getElementById("mobile-menu")?.hidden===!1;async function s(){if(!f){if(g()||navigator.connection?.saveData){i?.dispose(),i=null,o.dataset.materialState="fallback";return}if(!l||d()){i?.stop(),i&&(o.dataset.materialState="paused");return}if(i){i.start(),o.dataset.materialState="ready";return}if(!(r||e)){r=!0,o.dataset.materialState="loading";try{let m=await u();if(r=!1,f||g()||navigator.connection?.saveData){m.dispose();return}i=m,s()}catch{r=!1,e=!0,f||(o.dataset.materialState="unavailable")}}}}let a=new IntersectionObserver(m=>{l=m.some(v=>v.isIntersecting&&v.intersectionRatio>0),s()},{threshold:[0,.01]});a.observe(o);let n=new MutationObserver(s);return document.querySelectorAll("dialog, #mobile-menu").forEach(m=>n.observe(m,{attributes:!0,attributeFilter:["open","hidden"]})),document.addEventListener("visibilitychange",s),document.addEventListener("kerolos:motion",s),t.addEventListener("change",s),{refresh:s,destroy(){f=!0,a.disconnect(),n.disconnect(),document.removeEventListener("visibilitychange",s),document.removeEventListener("kerolos:motion",s),t.removeEventListener("change",s),i?.dispose(),i=null}}}var P=`attribute vec2 a_position; varying vec2 v_uv;
void main(){v_uv=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}`;function L(o,u,t,l=1.5,i=1600){let r=document.createElement("canvas");r.setAttribute("aria-hidden","true");let e=r.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"low-power"});if(!e)throw new Error("WebGL unavailable");let f=[],g=new Map,d,s,a,n=!1,m=!1,v=0,p=0,b=0,E=()=>{};function S(c,h){let x=e.createShader(c);if(f.push(x),e.shaderSource(x,h),e.compileShader(x),!e.getShaderParameter(x,e.COMPILE_STATUS))throw new Error("Material shader could not compile");return x}function y(){s&&e.deleteBuffer(s),a&&e.deleteTexture(a),f.forEach(c=>e.deleteShader(c)),d&&e.deleteProgram(d)}try{if(d=e.createProgram(),e.attachShader(d,S(e.VERTEX_SHADER,P)),e.attachShader(d,S(e.FRAGMENT_SHADER,u)),e.linkProgram(d),!e.getProgramParameter(d,e.LINK_STATUS))throw new Error("Material shader could not link");e.useProgram(d),s=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);let c=e.getAttribLocation(d,"a_position");e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0),a=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.uniform1i(e.getUniformLocation(d,"u_image"),0)}catch(c){throw y(),c}o.append(r);function w(c,...h){g.has(c)||g.set(c,e.getUniformLocation(d,c));let x=g.get(c);x!==null&&e[`uniform${h.length}f`](x,...h)}function T(){if(n)return;let{width:c,height:h}=o.getBoundingClientRect(),x=Math.min(i,e.getParameter(e.MAX_TEXTURE_SIZE)||i),C=Math.min(window.devicePixelRatio||1,l,x/Math.max(c,h,1));r.width=Math.max(1,Math.round(c*C)),r.height=Math.max(1,Math.round(h*C)),e.viewport(0,0,r.width,r.height),w("u_size",c,h)}function _(){n||e.isContextLost()||(E(b),e.drawArrays(e.TRIANGLES,0,6),o.classList.add(t))}function B(c,h=16.7){b+=Math.min(h,64)/1e3,_()}function D(c){m&&(B(0,p?c-p:16.7),p=c,v=requestAnimationFrame(D))}function A(){m=!1,p=0,window.gsap?.ticker.remove(B),cancelAnimationFrame(v)}function z(){A(),o.classList.remove(t),o.dataset.materialState="unavailable"}return r.addEventListener("webglcontextlost",z),T(),{canvas:r,uniform:w,resize:T,render:_,set update(c){E=c},image(c){n||(e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,c))},start(){m||n||e.isContextLost()||(m=!0,_(),window.gsap?window.gsap.ticker.add(B):v=requestAnimationFrame(D))},stop:A,dispose(){n||(A(),n=!0,r.removeEventListener("webglcontextlost",z),o.classList.remove(t),r.remove(),y(),e.getExtension("WEBGL_lose_context")?.loseContext())}}}var U=`precision highp float;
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
}`;async function F(o){let u=document.querySelector(".hero-photo img");await u.decode();let t=L(o,U,"is-glass-ready",2);t.image(u);let l=.58,i=.48,r={x:.35,y:.75},e={...r};function f(){t.resize();let a=getComputedStyle(u).objectPosition.split(" ").map(parseFloat);a.every(Number.isFinite)&&(l=a[0]/100,i=a[1]/100),t.uniform("u_radius",parseFloat(getComputedStyle(o).borderTopLeftRadius)||16)}t.update=()=>{let a=o.getBoundingClientRect(),n=u.getBoundingClientRect(),m=Math.max(n.width/u.naturalWidth,n.height/u.naturalHeight),v=u.naturalWidth*m,p=u.naturalHeight*m;t.uniform("u_rect",a.left,a.top,a.width,a.height),t.uniform("u_imageBox",n.left+(n.width-v)*l,n.top+(n.height-p)*i,v,p),r.x+=(e.x-r.x)*.13,r.y+=(e.y-r.y)*.13,t.uniform("u_pointer",r.x,r.y)};function g(a){if(a.pointerType==="touch")return;let n=o.getBoundingClientRect();e.x=(a.clientX-n.left)/n.width,e.y=1-(a.clientY-n.top)/n.height}function d(){e.x=.35,e.y=.75}o.addEventListener("pointermove",g,{passive:!0}),o.addEventListener("pointerleave",d);let s=new ResizeObserver(f);return s.observe(o),s.observe(u),f(),{start:t.start,stop:t.stop,dispose(){s.disconnect(),o.removeEventListener("pointermove",g),o.removeEventListener("pointerleave",d),t.dispose()}}}var I=`precision highp float;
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
}`;async function M(o){await document.fonts.ready;let u=o.querySelector(".footer-logo-copy"),t=L(o,I,"is-metal-ready",2,4096),l=document.createElement("canvas"),i=l.getContext("2d");if(!i)throw t.dispose(),new Error("Text mask unavailable");function r(){t.resize(),l.width=t.canvas.width,l.height=t.canvas.height;let f=getComputedStyle(u),g=o.getBoundingClientRect(),d=l.width/Math.max(g.width,1),s=parseFloat(f.fontSize)*d;i.font=`${f.fontStyle} ${f.fontWeight} ${s}px ${f.fontFamily}`,i.fillStyle="white",i.textBaseline="alphabetic",i.fontKerning="normal";let a=u.textContent,n=(parseFloat(f.letterSpacing)||0)*d,m="letterSpacing"in i;m&&(i.letterSpacing=`${n}px`);let v=i.measureText(a),p=v.actualBoundingBoxAscent??v.fontBoundingBoxAscent,b=v.actualBoundingBoxDescent??v.fontBoundingBoxDescent,E=(l.height-p-b)/2+p,y=(v.actualBoundingBoxLeft+v.actualBoundingBoxRight||v.width)+(m?0:n*Math.max(0,[...a].length-1)),w=(l.width-y)/2+(v.actualBoundingBoxLeft||0);m?i.fillText(a,w,E):[...a].forEach((T,_)=>i.fillText(T,w+i.measureText(a.slice(0,_)).width+n*_,E)),t.image(l),t.uniform("u_texel",1/l.width,1/l.height)}t.update=f=>t.uniform("u_time",f);let e=new ResizeObserver(r);return e.observe(o),r(),{start:t.start,stop:t.stop,dispose(){e.disconnect(),t.dispose()}}}if("IntersectionObserver"in window&&"ResizeObserver"in window&&"WebGLRenderingContext"in window){let o=[],u=document.getElementById("hero-cta"),t=document.querySelector(".footer-logo"),l=document.querySelector(".footer");u?.classList.contains("glass-cta")&&o.push(R(u,()=>F(u))),t&&o.push(R(t,()=>M(t))),l&&document.getElementById("footer-ambient")&&o.push(R(l,async()=>{let{mountGradient:i}=await import("./footer-gradient-5DXX6DQK.js");return i(document.getElementById("footer-ambient"))})),window.addEventListener("pagehide",i=>{i.persisted||o.forEach(r=>r.destroy())})}
