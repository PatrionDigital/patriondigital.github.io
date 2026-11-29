import { useState } from 'react';
import { AnimatePresence, motion, useIsPresent } from 'framer-motion';
import { useSwipeable } from 'react-swipeable';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import Pager from './Pager';

const MotionDiv = motion.div;

const SPRING = { type: 'spring', stiffness: 300, damping: 28, mass: 0.8 };
const FADE = { duration: 0.2, ease: 'easeOut' };
const SLIDE_PX = 80;

const slide = {
  enter: (dir) => ({ x: dir * SLIDE_PX, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: -dir * SLIDE_PX, opacity: 0 }),
};
const fade = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

function wrapIndex(index, total) {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

// A leaving tile stays mounted while it animates out; hide it from assistive
// tech and pointer/keyboard input so only the current tile is reachable.
function Slide({ dir, reducedMotion, children }) {
  const isPresent = useIsPresent();
  return (
    <MotionDiv
      custom={dir}
      variants={reducedMotion ? fade : slide}
      initial="enter"
      animate="center"
      exit="exit"
      transition={
        reducedMotion ? FADE : { x: SPRING, opacity: { duration: 0.26, ease: 'easeOut' } }
      }
      aria-hidden={isPresent ? undefined : true}
      inert={!isPresent}
      className="absolute inset-0 flex"
    >
      {children}
    </MotionDiv>
  );
}

// One item visible at a time, looping at both ends. Swipe, the pager arrows or
// ArrowLeft/ArrowRight (while the carousel has focus) move between items.
export default function Carousel({
  ref,
  label,
  items,
  renderItem,
  index,
  onIndexChange,
  getKey = (_, i) => i,
}) {
  const reducedMotion = useReducedMotion();
  const [dir, setDir] = useState(1);
  const total = items.length;
  const current = wrapIndex(index, total);

  const go = (delta) => {
    if (total < 2) return;
    setDir(delta);
    onIndexChange(wrapIndex(current + delta, total));
  };

  const { ref: swipeRef } = useSwipeable({
    onSwipedLeft: () => go(1),
    onSwipedRight: () => go(-1),
    trackMouse: false,
    preventScrollOnSwipe: true,
    delta: 40,
  });

  const setRef = (el) => {
    swipeRef(el);
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };

  const onKeyDown = (event) => {
    const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    // Pressed from inside a tile: that tile is about to unmount, so keep
    // focus on the carousel rather than letting it fall to <body>.
    if (event.target !== event.currentTarget) event.currentTarget.focus({ preventScroll: true });
    go(delta);
  };

  if (total === 0) return null;
  const item = items[current];

  return (
    <div className="flex min-h-0 flex-auto flex-col">
      <section
        ref={setRef}
        aria-label={label}
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="relative min-h-0 flex-auto touch-pan-y overflow-hidden rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <AnimatePresence initial={false} custom={dir}>
          <Slide key={getKey(item, current)} dir={dir} reducedMotion={reducedMotion}>
            {renderItem(item, current)}
          </Slide>
        </AnimatePresence>
      </section>
      <Pager index={current} total={total} onPrev={() => go(-1)} onNext={() => go(1)} />
    </div>
  );
}
