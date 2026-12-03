import React, { Component, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { useThree } from '@react-three/fiber';
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';

// The same clock as the photographic animations, stopped outside the viewport.
function ClockBridge({ control }) {
  const advance = useThree(state => state.advance);
  const setFrameloop = useThree(state => state.setFrameloop);
  useLayoutEffect(() => {
    setFrameloop('never');
    return control.attach(advance);
  }, [advance, setFrameloop, control]);
  return null;
}

class MaterialBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function mountGradient(host) {
  if (!host || !window.WebGL2RenderingContext) throw new Error('WebGL2 unavailable');
  let active = false, disposed = false, failed = false, advance = null;
  let elapsed = 0, frame = 0, last = 0;
  const root = createRoot(host);
  function tick(_, delta = 16.7) {
    if (!active || !advance || failed || disposed) return;
    elapsed += Math.min(delta, 64) / 1000;
    advance(elapsed, true);
  }
  function raf(time) {
    if (!active || failed || disposed) return;
    tick(0, last ? time - last : 16.7); last = time;
    frame = requestAnimationFrame(raf);
  }
  function connect() {
    if (!active || !advance || failed || disposed) return;
    if (window.gsap) window.gsap.ticker.add(tick);
    else if (!frame) frame = requestAnimationFrame(raf);
  }
  function stop() {
    active = false; last = 0;
    window.gsap?.ticker.remove(tick);
    cancelAnimationFrame(frame); frame = 0;
  }
  function failure() {
    failed = true; stop();
    host.style.visibility = 'hidden';
    host.dataset.materialState = 'unavailable';
  }
  const control = {
    attach(callback) {
      advance = callback; connect();
      return () => { advance = null; };
    },
    start() { if (active || failed || disposed) return; active = true; connect(); },
    stop,
    dispose() {
      if (disposed) return;
      stop(); disposed = true;
      host.removeEventListener('webglcontextlost', failure, true);
      root.unmount(); host.style.removeProperty('visibility');
    }
  };
  host.addEventListener('webglcontextlost', failure, true);
  root.render(
    <MaterialBoundary onFailure={failure}>
      <ShaderGradientCanvas pixelDensity={1} fov={45} lazyLoad={false}
        pointerEvents="none" powerPreference="low-power" preserveDrawingBuffer={false}>
        <ClockBridge control={control} />
        <ShaderGradient control="props" type="plane" shader="defaults"
          color1="#25251f" color2="#49483f" color3="#302f27"
          lightType="3d" brightness={1} grain="off" reflection={0}
          cAzimuthAngle={180} cPolarAngle={90} cDistance={3.6}
          positionX={-1.4} rotationY={10} rotationZ={50}
          uSpeed={0.12} uStrength={3} uDensity={1.3} uFrequency={5.5}
          animate="on" toggleAxis={false} enableTransition={false} />
      </ShaderGradientCanvas>
    </MaterialBoundary>
  );
  return control;
}
