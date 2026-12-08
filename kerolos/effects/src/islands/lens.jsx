/*
 * Adapted from Magic UI "Lens" — https://github.com/magicuidesign/magicui @ 2ef6969
 * MIT License, (c) Magic UI. See LICENSE-magicui.
 * Kerolos changes: instead of wrapping its children, the lens lays itself over the lightbox photo
 * that gallery.js already manages, and magnifies a copy of whatever photo is showing.
 * Pointer-only by design: it is a detail loupe on top of an already enlarged photo, so it is
 * hidden from assistive tech and has no tab stop. It is off on touch screens (no hover)
 * and while the photo is loading.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionTemplate } from 'motion/react';
import { useReducedMotion } from './reduced.js';

const ZOOM = 2.2;
const SIZE = 220;

function usePhoto(image) {
  const read = () => image?.currentSrc || image?.src || '';
  const [src, setSrc] = useState(read);
  useEffect(() => {
    if (!image) return;
    const sync = () => setSrc(read());
    const observer = new MutationObserver(sync);
    observer.observe(image, { attributes: true, attributeFilter: ['src', 'srcset'] });
    image.addEventListener('load', sync);
    return () => { observer.disconnect(); image.removeEventListener('load', sync); };
  }, [image]);
  return src;
}

export default function LightboxLens({ host }) {
  const visual = host.closest('.lightbox-visual');
  const image = visual?.querySelector('#lightbox-image');
  const src = usePhoto(image);
  const reduceMotion = useReducedMotion();
  const [fine] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const move = useCallback(event => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  }, []);

  // Close the loupe whenever the photo changes, so it never shows the previous one.
  useEffect(() => setHovering(false), [src]);

  const mask = useMotionTemplate`radial-gradient(circle ${SIZE / 2}px at ${pos.x}px ${pos.y}px, black 100%, transparent 100%)`;
  const busy = visual?.getAttribute('aria-busy') === 'true';

  const loupe = useMemo(() => (
    <motion.div
      key="loupe"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.12 }}
      className="absolute inset-0 overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask, transformOrigin: `${pos.x}px ${pos.y}px` }}
    >
      <img src={src} alt="" draggable={false} className="absolute inset-0 size-full object-contain"
        style={{ transform: `scale(${ZOOM})`, transformOrigin: `${pos.x}px ${pos.y}px` }} />
    </motion.div>
  ), [mask, pos, src, reduceMotion]);

  if (!fine || !visual || !image) return null;
  return (
    <div
      className="absolute inset-0 z-[5] cursor-zoom-in"
      aria-hidden
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovering(true); }}
      onPointerLeave={() => setHovering(false)}
      onPointerMove={move}
    >
      <AnimatePresence>{hovering && src && !busy && loupe}</AnimatePresence>
    </div>
  );
}
