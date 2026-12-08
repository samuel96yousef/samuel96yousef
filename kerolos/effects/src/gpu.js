const vertex = `attribute vec2 a_position; varying vec2 v_uv;
void main(){v_uv=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}`;

export function createSurface(host, fragment, readyClass, maxDensity = 1.5, maxWidth = 1600) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) throw new Error('WebGL unavailable');
  const shaders = [], uniforms = new Map();
  let program, buffer, texture, disposed = false, active = false, frame = 0, last = 0, elapsed = 0, update = () => {};
  function compile(type, source) {
    const shader = gl.createShader(type); shaders.push(shader);
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Material shader could not compile');
    return shader;
  }
  function release() {
    if (buffer) gl.deleteBuffer(buffer);
    if (texture) gl.deleteTexture(texture);
    shaders.forEach(shader => gl.deleteShader(shader));
    if (program) gl.deleteProgram(program);
  }
  try {
    program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Material shader could not link');
    gl.useProgram(program);
    buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
    const attribute = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(attribute); gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
    texture = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.uniform1i(gl.getUniformLocation(program, 'u_image'), 0);
  } catch (error) { release(); throw error; }
  host.append(canvas);
  function uniform(name, ...values) {
    if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(program, name));
    const location = uniforms.get(name);
    if (location !== null) gl[`uniform${values.length}f`](location, ...values);
  }
  function resize() {
    if (disposed) return;
    const { width, height } = host.getBoundingClientRect();
    const textureLimit = Math.min(maxWidth, gl.getParameter(gl.MAX_TEXTURE_SIZE) || maxWidth);
    const density = Math.min(window.devicePixelRatio || 1, maxDensity, textureLimit / Math.max(width, height, 1));
    canvas.width = Math.max(1, Math.round(width * density));
    canvas.height = Math.max(1, Math.round(height * density));
    gl.viewport(0, 0, canvas.width, canvas.height);
    uniform('u_size', width, height);
  }
  function render() {
    if (disposed || gl.isContextLost()) return;
    update(elapsed); gl.drawArrays(gl.TRIANGLES, 0, 6);
    host.classList.add(readyClass);
  }
  function tick(_, delta = 16.7) { elapsed += Math.min(delta, 64) / 1000; render(); }
  function raf(time) {
    if (!active) return;
    tick(0, last ? time - last : 16.7); last = time;
    frame = requestAnimationFrame(raf);
  }
  function stop() {
    active = false; last = 0;
    window.gsap?.ticker.remove(tick); cancelAnimationFrame(frame);
  }
  function contextLost() { stop(); host.classList.remove(readyClass); host.dataset.materialState = 'unavailable'; }
  canvas.addEventListener('webglcontextlost', contextLost);
  resize();
  return {
    canvas, uniform, resize, render,
    set update(callback) { update = callback; },
    image(source) {
      if (disposed) return;
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    },
    start() {
      if (active || disposed || gl.isContextLost()) return;
      active = true; render();
      if (window.gsap) window.gsap.ticker.add(tick); else frame = requestAnimationFrame(raf);
    },
    stop,
    dispose() {
      if (disposed) return;
      stop(); disposed = true;
      canvas.removeEventListener('webglcontextlost', contextLost);
      host.classList.remove(readyClass); canvas.remove(); release();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  };
}
