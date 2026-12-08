/*
 * Adapted from useLayouts "stack-scroll-reveal" — https://github.com/iurvish/uselayouts @ b33d88b
 * MIT License, (c) 2025 Urvish Mali. See LICENSE-uselayouts.
 * Kerolos changes:
 *  - Any number of cards (upstream is fixed at four and throws on a fifth); timing windows,
 *    rest offsets and track height are derived from the count.
 *  - No Lenis of its own: the site already runs one root Lenis (app.js). A second root broke scrolling.
 *  - The last card stays put instead of peeling off into empty space.
 *  - Cards are read from the existing <article> elements, which stay the no-script fallback.
 *  - Follows the site's own reduced-motion switch, not only the OS setting.
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from './reduced.js';

const PEEL_RX = 15;
const PEEK = 18;

function readCards(scope) {
  return [...scope.querySelectorAll('[data-stack-card]')].map((article, i) => ({
    index: String(i + 1).padStart(2, '0'),
    title: article.querySelector('h3')?.textContent.trim() ?? '',
    description: article.querySelector('p')?.textContent.trim() ?? '',
    image: article.dataset.image,
    alt: article.dataset.imageAlt ?? '',
  }));
}

// Card i (all but the last) peels during its own slice of the scroll, with a short pause between.
function windowFor(i, count) {
  const peels = Math.max(1, count - 1);
  const start = 0.06, span = 0.88 / peels;
  return [start + i * span, start + i * span + span * 0.8];
}

function StackCard({ card, index, count, progress, peelY, reduceMotion }) {
  const last = index === count - 1;
  // The last card never peels, so it gets a dummy window that stays inside [0, 1].
  const [from, to] = last ? [0.5, 0.6] : windowFor(index, count);
  // Before card i's turn it waits i steps back in the pile; it steps forward as the one before it leaves.
  const prev = index > 0 ? windowFor(index - 1, count) : [0, 0];
  const restY = index * PEEK, restScale = 1 - index * 0.035;
  const promote = index > 0 ? [prev[0], prev[1]] : [0, 0.0001];

  const wrapY = useTransform(progress, [0, promote[0], promote[1], 1], [restY, restY, 0, 0]);
  const wrapScale = useTransform(progress, [0, promote[0], promote[1], 1], [restScale, restScale, 1, 1]);
  const innerY = useTransform(progress, [0, from, to, 1], reduceMotion || last ? [0, 0, 0, 0] : [0, 0, peelY, peelY]);
  const innerRx = useTransform(progress, [0, from, to, 1], reduceMotion || last ? [0, 0, 0, 0] : [0, 0, PEEL_RX, PEEL_RX]);
  // Text on the cards waiting behind would peek out under the front card; it fades in as each steps forward.
  const textOpacity = useTransform(progress, [0, promote[0], promote[1], 1], index === 0 ? [1, 1, 1, 1] : [0, 0, 1, 1]);
  const opacity = useTransform(progress, [0, from, to, 1], reduceMotion && !last ? [1, 1, 0, 0] : [1, 1, 1, 1]);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 w-full" style={{ zIndex: count - index }}>
      <motion.div className="w-full will-change-transform" style={{ y: wrapY, scale: wrapScale, opacity, transformOrigin: '50% 100%' }}>
        <motion.article
          className="relative h-[min(68dvh,520px)] w-full overflow-hidden rounded-[24px] bg-[#171c18]"
          style={{ y: innerY, rotateX: innerRx, transformPerspective: 500, transformOrigin: '50% 100%' }}
        >
          {card.image && (
            <img src={card.image} alt={card.alt} width={1400} height={933} loading="lazy" decoding="async" draggable={false}
              className="pointer-events-none absolute inset-0 block size-full object-cover" />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-black/5" aria-hidden />
          <motion.div className="relative flex h-full flex-col justify-between p-7 text-[#faf9f5] md:p-10" style={{ opacity: textOpacity }}>
            <p className="m-0 text-[clamp(2.5rem,6vw,4.25rem)] font-light leading-none tabular-nums tracking-[-0.04em]" aria-hidden>
              {card.index}
            </p>
            <div className="flex max-w-[34rem] flex-col gap-3">
              <h3 className="m-0 font-[inherit] text-[clamp(1.5rem,3.2vw,2.35rem)] leading-[1.12] tracking-[-0.02em] text-balance text-[#faf9f5]">
                {card.title}
              </h3>
              <p className="m-0 text-[1rem] leading-relaxed text-pretty text-[#faf9f5]/80">{card.description}</p>
            </div>
          </motion.div>
        </motion.article>
      </motion.div>
    </div>
  );
}

export default function StackReveal({ host }) {
  const scope = host.closest('[data-island-scope]');
  const [cards] = useState(() => readCards(scope));
  const trackRef = useRef(null);
  const [peelY, setPeelY] = useState(-800);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });

  // Hide the static grid only once the stack is actually on the page.
  useLayoutEffect(() => {
    scope.classList.add('is-enhanced');
    const update = () => setPeelY(-Math.round(window.innerHeight * 0.95));
    update();
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('resize', update); scope.classList.remove('is-enhanced'); };
  }, [scope]);

  if (cards.length < 2) return null;
  // One screen to settle, then roughly one screen per card that has to leave.
  const track = `${100 + (cards.length - 1) * 110}vh`;

  return (
    // The real text stays in the hidden articles for assistive tech; this is a visual retelling.
    <div ref={trackRef} className="relative" style={{ height: track }} aria-hidden>
      <div className="sticky top-0 flex h-[100dvh] items-center justify-center [perspective:1200px]">
        <div className="relative w-full max-w-[1000px] [transform-style:preserve-3d]"
          style={{ height: `calc(min(68dvh, 520px) + ${PEEK * (cards.length - 1)}px)` }}>
          {cards.map((card, i) => (
            <StackCard key={card.index} card={card} index={i} count={cards.length}
              progress={scrollYProgress} peelY={peelY} reduceMotion={reduceMotion} />
          ))}
        </div>
      </div>
    </div>
  );
}
